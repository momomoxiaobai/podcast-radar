# Insights into DeepSeek-V3: Hardware Co-Design Reflections · 原文全文

> **来源说明**：源自官方 arXiv 技术报告 HTML 全文（https://arxiv.org/html/2505.09343）
>
> **阅读导航**：本页为 100% 完整原始文本（零删减，支持上方关键词检索跳转）。快速把握核心结论请切换 [[tab:digest|精华摘要]]，图文结构化精读请切换 [[tab:transcript|精编全文]]，人物与概念速查见 [[tab:glossary|人物与术语]]。

---

# Insights into DeepSeek-V3: Scaling Challenges and Reflections on Hardware for AI Architectures

Conference: Proceedings of the 52nd Annual International Symposium on Computer Architecture; June 21–25, 2025; Tokyo, JapanProceedings of the 52nd Annual International Symposium on Computer Architecture (ISCA ’25), June 21–25, 2025, Tokyo, JapanDOI: 10.1145/3695053.3731412ISBN: 979-8-4007-1261-6/2025/06CCS: Computer systems organization ArchitecturesChenggang Zhao Affiliation: DeepSeek-AI, Beijing, Chinaemail: chenggangz@deepseek.com, Chengqi Deng Affiliation: DeepSeek-AI, Beijing, Chinaemail: cq.deng@deepseek.com, Chong Ruan Affiliation: DeepSeek-AI, Beijing, Chinaemail: chong.ruan@deepseek.com, Damai Dai Affiliation: DeepSeek-AI, Beijing, Chinaemail: damai.dai@deepseek.com, Huazuo Gao Affiliation: DeepSeek-AI, Beijing, Chinaemail: gaohuazuo@deepseek.com, Jiashi Li Affiliation: DeepSeek-AI, Beijing, Chinaemail: js.li@deepseek.com, Liyue Zhang Note: Yuqing Wang and Liyue Zhang are the corresponding authors of this paper. Authors are listed in alphabetical order of their first names. Affiliation: DeepSeek-AI, Beijing, Chinaemail: ly.zhang@deepseek.com, Panpan Huang Affiliation: DeepSeek-AI, Beijing, Chinaemail: pp.huang@deepseek.com, Shangyan Zhou Affiliation: DeepSeek-AI, Beijing, Chinaemail: sy.zhou@deepseek.com, Shirong Ma Affiliation: DeepSeek-AI, Beijing, Chinaemail: mashirong.2000@deepseek.com, Wenfeng Liang Affiliation: DeepSeek-AI, Beijing, Chinaemail: wenfeng.liang@deepseek.com, Ying He Affiliation: DeepSeek-AI, Beijing, Chinaemail: ying.he@deepseek.com, Yuqing Wang Affiliation: DeepSeek-AI, Beijing, Chinaemail: wangyq@deepseek.com, Yuxuan Liu Affiliation: DeepSeek-AI, Beijing, Chinaemail: liuyuxuan@deepseek.com and Y.X. Wei Affiliation: DeepSeek-AI, Beijing, Chinaemail: weiyx@deepseek.com© acmlicensedAbstract.

> **译**：会议：第 52 届计算机体系结构年度国际研讨会论文集；2025 年 6 月 21 日至 25 日；日本东京第 52 届计算机体系结构年度国际研讨会论文集（ISCA ’25），2025 年 6 月 21 日至 25 日，日本东京DOI: 10.1145/3695053.3731412ISBN: 979-8-4007-1261-6/2025/06CCS: 计算机系统组织 体系结构作者：赵成刚 归属：深度求索（DeepSeek-AI），中国北京电子邮箱：chenggangz@deepseek.com；邓承奇 归属：深度求索（DeepSeek-AI），中国北京电子邮箱：cq.deng@deepseek.com；阮崇 归属：深度求索（DeepSeek-AI），中国北京电子邮箱：chong.ruan@deepseek.com；戴达迈 归属：深度求索（DeepSeek-AI），中国北京电子邮箱：damai.dai@deepseek.com；高华佐 归属：深度求索（DeepSeek-AI），中国北京电子邮箱：gaohuazuo@deepseek.com；李佳时 归属：深度求索（DeepSeek-AI），中国北京电子邮箱：js.li@deepseek.com；张立跃 注：王雨卿和张立跃为本文的共同通讯作者。作者按姓氏首字母顺序排序。归属：深度求索（DeepSeek-AI），中国北京电子邮箱：ly.zhang@deepseek.com；黄攀攀 归属：深度求索（DeepSeek-AI），中国北京电子邮箱：pp.huang@deepseek.com；周尚言 归属：深度求索（DeepSeek-AI），中国北京电子邮箱：sy.zhou@deepseek.com；马诗榕 归属：深度求索（DeepSeek-AI），中国北京电子邮箱：mashirong.2000@deepseek.com；梁文锋 归属：深度求索（DeepSeek-AI），中国北京电子邮箱：wenfeng.liang@deepseek.com；何莹 归属：深度求索（DeepSeek-AI），中国北京电子邮箱：ying.he@deepseek.com；王雨卿 归属：深度求索（DeepSeek-AI），中国北京电子邮箱：wangyq@deepseek.com；刘宇轩 归属：深度求索（DeepSeek-AI），中国北京电子邮箱：liuyuxuan@deepseek.com；魏宇轩 归属：深度求索（DeepSeek-AI），中国北京电子邮箱：weiyx@deepseek.com© 经 ACM 许可授权。摘要。

The rapid scaling of large language models (LLMs) has unveiled critical limitations in current hardware architectures, including constraints in memory capacity, computational efficiency, and interconnection bandwidth. DeepSeek-V3, trained on 2,048 NVIDIA H800 GPUs, demonstrates how hardware-aware model co-design can effectively address these challenges, enabling cost-efficient training and inference at scale. This paper presents an in-depth analysis of the DeepSeek-V3/R1 model architecture and its AI infrastructure, highlighting key innovations such as Multi-head Latent Attention (MLA) for enhanced memory efficiency, Mixture of Experts (MoE) architectures for optimized computation-communication trade-offs, FP8 mixed-precision training to unlock the full potential of hardware capabilities, and a Multi-Plane Network Topology to minimize cluster-level network overhead. Building on the hardware bottlenecks encountered during DeepSeek-V3’s development, we engage in a broader discussion with academic and industry peers on potential future hardware directions, including precise low-precision computation units, scale-up and scale-out convergence, and innovations in low-latency communication fabrics. These insights underscore the critical role of hardware and model co-design in meeting the escalating demands of AI workloads, offering a practical blueprint for innovation in next-generation AI systems.

> **译**：大语言模型（LLM）的快速扩展暴露出现有硬件架构在内存容量、计算效率和互连带宽等方面的关键局限性。DeepSeek-V3 在 2,048 张 NVIDIA H800 GPU 上进行训练，展示了硬件感知模型协同设计如何有效应对这些挑战，从而实现规模化、极具成本效益的训练与推理。本文深入剖析了 DeepSeek-V3/R1 模型架构及其 AI 基础设施，重点介绍了多头潜在注意力（MLA）以提升内存效率、混合专家（MoE）架构以优化计算与通信的权衡、FP8 混合精度训练以充分释放硬件潜力，以及多平面网络拓扑以最大限度减少集群级网络开销等多项核心创新。结合在 DeepSeek-V3 开发过程中遇到的硬件瓶颈，我们与学术界和产业界同行就未来的潜在硬件方向展开了更广泛的讨论，包括精确的低精度计算单元、单机扩展（scale-up）与跨机扩展（scale-out）的融合，以及低延迟通信结构的创新。这些见解彰显了硬件与模型协同设计在满足日益增长的 AI 工作负载需求方面所起到的关键作用，为下一代 AI 系统的创新提供了切实可行的蓝图。

Keywords: Large Language Model, Mixture-of-Experts, Deep Learning, FP8 Mixed-Precision Training, Multi-Plane Network, Co-Design

> **译**：关键词：大语言模型、混合专家、深度学习、FP8 混合精度训练、多平面网络、协同设计

## 1. Introduction

### 1.1. Background

Large Language Models (LLMs) have undergone rapid evolution in recent years, driven by iterative advancements in model design, computational power, and data availability. In 2024, groundbreaking models such as GPT4o (OpenAI, 2024a), LLaMa-3 (AI@Meta, 2024a), Claude 3.5 Sonnet (Anthropic, 2024), Grok-2 (xAI, 2024a), Qwen2.5 (Team, 2024), Gemini-2 (Google, 2024) and our DeepSeek-V3 (DeepSeek-AI, 2024d) have showcased remarkable progress, further narrowing the gap towards Artificial General Intelligence (AGI). As the Scaling Laws (Kaplan et al., 2020) shows, increasing model size, training data, and computational resources leads to substantial improvements in model performance, underscoring the pivotal role of scaling in advancing AI capabilities. Collectively, these developments have ushered in an era where scaling model size and computational power is seen as the key to unlocking higher levels of intelligence.

> **译**：近年来，在模型设计、算力和数据可用性迭代进步的推动下，大语言模型（LLM）经历了快速演进。2024 年，诸如 GPT-4o（OpenAI, 2024a）、LLaMa-3（AI@Meta, 2024a）、Claude 3.5 Sonnet（Anthropic, 2024）、Grok-2（xAI, 2024a）、Qwen2.5（Team, 2024）、Gemini-2（Google, 2024）以及我们的 DeepSeek-V3（DeepSeek-AI, 2024d）等具有里程碑意义的模型展现出了惊人的进展，进一步缩小了通往通用人工智能（AGI）的差距。正如缩放定律（Scaling Laws，Kaplan 等人，2020）所示，增加模型规模、训练数据和计算资源可大幅提升模型性能，这凸显了规模化在推进 AI 能力方面发挥的核心作用。总而言之，这些发展引领了一个新时代，在这个时代中，扩大模型规模和算力被视为解锁更高水平智能的关键所在。

Recent developments, reasoning models such as OpenAI’s o1/o3 series models (OpenAI, 2024b; OpenAI, 2025), DeepSeek-R1 (DeepSeek-AI, 2025a), Claude-3.7 Sonnet (Anthropic, 2025), Gemini 2.5 Pro (Google, 2025), Seed1.5-Thinking (Seed, 2025) and Qwen3 (Team, 2025) have demonstrated not only the benefits conferred by large-scale architectures, but also the necessity of improving inference efficiency, particularly in handling longer contexts and achieving greater reasoning depth. These advancements underscore the need for faster and more efficient inference, consequently placing ever-increasing demands on computational resources.

> **译**：近期发展表明，诸如 OpenAI 的 o1/o3 系列模型（OpenAI, 2024b; OpenAI, 2025）、DeepSeek-R1（DeepSeek-AI, 2025a）、Claude 3.7 Sonnet（Anthropic, 2025）、Gemini 2.5 Pro（Google, 2025）、Seed1.5-Thinking（Seed, 2025）和 Qwen3（Team, 2025）等推理模型不仅展现出了大规模架构带来的优势，还凸显了提升推理效率的必要性，特别是在处理更长上下文以及实现更大推理深度方面。这些进展强调了对更快、更高效推理的需求，从而对计算资源提出了日益严苛的要求。

To meet these challenges, industry leaders such as Alibaba, ByteDance, Google, xAI and Meta have deployed colossal training clusters (Jouppi et al., 2023; Mudigere et al., 2023; Gangidi et al., 2024; Jiang et al., 2024; Qian et al., 2024; xAI, 2024b), featuring tens or even hundreds of thousands of GPUs or TPUs. While such massive infrastructures have enabled the development of state-of-the-art models, their exorbitant costs present significant barriers for smaller research teams and organizations. Despite these barriers, open-source startups such as DeepSeek (DeepSeek-AI, 2024a; DeepSeek-AI, 2024c; DeepSeek-AI, 2024d; DeepSeek-AI, 2024b; DeepSeek-AI, 2025a) and Mistral (Jiang et al., 2023; Mistral, 2024) are also striving to develop state-of-the-art models. Among them, DeepSeek has especially demonstrated that effective software-hardware co-design can enable cost-efficient training of large models, leveling the playing field for smaller teams.

> **译**：为了应对这些挑战，阿里巴巴、字节跳动、谷歌、xAI 和 Meta 等行业领军者部署了庞大的训练集群（Jouppi 等人，2023；Mudigere 等人，2023；Gangidi 等人，2024；Jiang 等人，2024；Qian 等人，2024；xAI, 2024b），其中配备了数万甚至数十万张 GPU 或 TPU。虽然如此庞大的基础设施促成了最先进模型的开发，但其高昂的成本也给较小的研究团队和机构带来了巨大的门槛。尽管存在这些壁垒，诸如 DeepSeek（DeepSeek-AI, 2024a; DeepSeek-AI, 2024c; DeepSeek-AI, 2024d; DeepSeek-AI, 2024b; DeepSeek-AI, 2025a）和 Mistral（Jiang 等人，2023；Mistral, 2024）等开源初创公司仍在努力开发最先进的模型。其中，DeepSeek 尤其证明了有效的软硬件协同设计能够实现大模型的高性价比训练，从而为较小团队创造了公平竞争的环境。

Building on this tradition, DeepSeek-V3 (DeepSeek-AI, 2024d) represents a new milestone in cost-effective training. By leveraging just 2,048 NVIDIA H800 GPUs, DeepSeek-V3 achieves state-of-the-art performance. This achievement aligns with the commitment to advance AI through practical and scalable solutions, as previously demonstrated in the cost-effective architecture of Fire-Flyer AI-HPC (An et al., 2024). The practices and insights derived from DeepSeek-V3 demonstrate how existing hardware resources can be harnessed to their fullest potential, offering valuable lessons for the broader AI and HPC communities.

> **译**：承袭这一传统，DeepSeek-V3（DeepSeek-AI, 2024d）树立了高性价比训练的全新里程碑。仅凭 2,048 张 NVIDIA H800 GPU，DeepSeek-V3 便实现了最先进的性能。这一成就与通过实用且可扩展的解决方案推进 AI 发展的承诺不谋而合，正如先前在 Fire-Flyer AI-HPC 的高性价比架构中所展现的那样（An 等人，2024）。从 DeepSeek-V3 中汲取的实践与见解展示了如何充分发挥现有硬件资源的潜能，为更广泛的 AI 和高性能计算（HPC）社群提供了宝贵的经验。

### 1.2. Objectives

This paper does not aim to reiterate the detailed architectural and algorithmic specifics of DeepSeek-V3, which are extensively documented in its technical report (DeepSeek-AI, 2024d). Instead, it adopts a dual perspective—spanning hardware architecture and model design—to explore the intricate interplay between them in achieving cost-efficient large-scale training and inference. By examining this synergy, we aim to provide actionable insights for scaling LLMs efficiently without sacrificing performance or accessibility.

> **译**：本文并非旨在重复 DeepSeek-V3 详细的架构和算法细节，这些内容已在其技术报告（DeepSeek-AI, 2024d）中进行了详尽记录。相反，本文采用涵盖硬件架构与模型设计的双重视角，探讨二者在实现高性价比的大规模训练与推理过程中的复杂交织关系。通过审视这种协同作用，我们旨在为高效扩展 LLM、同时不牺牲性能或可访问性提供切实可行的见解。

Specifically, the paper focuses on:

> **译**：具体而言，本文聚焦于以下几个方面：

- •

Hardware-Driven Model Design: Analyze how hardware features, such as FP8 low-precision computation and scale-up/scale-out network properties, informed the architectural choices in DeepSeek-V3.

> **译**：硬件驱动的模型设计：分析 FP8 低精度计算和单机扩展/跨机扩展网络属性等硬件特性如何指导 DeepSeek-V3 的架构选择。

- •

Mutual Dependencies Between Hardware and Models: Investigate how hardware capabilities shape model innovation and how the evolving demands of LLMs drive the need for next-generation hardware.

> **译**：硬件与模型之间的相互依赖关系：研究硬件能力如何塑造模型创新，以及 LLM 不断演进的需求如何推动对下一代硬件的需求。

- •

Future Directions for Hardware Development: Derive actionable insights from DeepSeek-V3 to guide the co-design of future hardware and model architectures, paving the way for scalable, cost-efficient AI systems.

> **译**：硬件发展的未来方向：从 DeepSeek-V3 中推导具有可操作性的见解，以指导未来硬件和模型架构的协同设计，为可扩展、高性价比的 AI 系统铺平道路。

### 1.3. Structure of this Paper

The remainder of this paper is organized as follows. Section 2 explores the design principles underpinning DeepSeek-V3 model architecture, highlighting key innovations such as Multi-head Latent Attention, Mixture-of-Experts optimizations and Multi-Token Prediction Module. Section 3 illustrates how our model architecture pursues low-precision computation and communication. Section 4 includes scale-up interconnection optimizations, discusses scale-up/scale-out convergence, and explores how hardware features influence parallelism and expert selection strategies. Section 5 focuses on scale-out network optimizations, including multi-plane network co-designs and low-latency interconnects. Besides current limitations and future suggestions mentioned in Section 3∼\sim5, Section 6 elaborates on more critical insights from DeepSeek-V3, and identifies directions for future hardware and model co-design.

> **译**：本文其余部分组织如下。第 2 节探讨了支撑 DeepSeek-V3 模型架构的设计原则，重点介绍了多头潜在注意力（MLA）、专家混合（MoE）优化以及多Token预测模块等关键创新。第 3 节阐述了我们的模型架构如何追求低精度计算与通信。第 4 节包含规模扩展互连优化，讨论了纵向扩展与横向扩展的融合，并探讨了硬件特性如何影响并行度和专家选择策略。第 5 节聚焦于横向扩展网络优化，包括多平面网络协同设计和低延迟互连。除了第 3 至 5 节中提及的当前局限性和未来建议外，第 6 节详细阐述了来自 DeepSeek-V3 的更多关键洞察，并指明了未来硬件与模型协同设计的发展方向。

Figure 1.  Basic architecture of DeepSeek-V3. Built upon DeepSeek-V2’s MLA and DeepSeekMoE, a Multi-Token Prediction Module and FP8 mixed-precision training are introduced to enhance inference and training efficiency. The figure indicates the precision used for computations in different parts of the architecture. All components take inputs and outputs in BF16.

> **译**：图 1. DeepSeek-V3 的基本架构。在 DeepSeek-V2 的 MLA 和 DeepSeekMoE 基础之上，引入了多Token预测模块和 FP8 混合精度训练，以提升推理和训练效率。该图展示了架构中不同部分计算所使用的精度。所有组件的输入和输出均采用 BF16。

## 2. Design Principles for DeepSeek Models

The development of DeepSeek-V3 exemplifies a hardware-aware approach to scaling LLMs, where each design decision was carefully aligned with hardware constraints to optimize performance and cost efficiency.

> **译**：DeepSeek-V3 的开发堪称大模型规模化过程中硬件感知方法的典范，其每一个设计决策都与硬件约束紧密对齐，以优化性能和成本效益。

As shown in Figure 1, DeepSeek-V3 employs the DeepSeekMoE(DeepSeek-AI, 2024e) and Multi-head Latent Attention (MLA)(DeepSeek-AI, 2024c) architectures that have been proven effective in DeepSeek-V2 (DeepSeek-AI, 2024c). DeepSeekMoE unlocks the potential of MoE architecture, while MLA drastically reduces memory consumption by compressing Key-Value (KV) caches. In addition, DeepSeek-V3 incorporates FP8 mixed-precision training, significantly lowering computational costs and making large-scale training more practical without compromising model quality. To improve the inference speed, DeepSeek-V3 integrates speculative decoding based on its Multi-Token Prediction Module, which significantly increases the generation speed. Beyond model architecture, we also explored cost-efficient AI infrastructure by deploying a Multi-Plane two-layer Fat-Tree network to replace a traditional three-layer Fat-Tree topology, reducing cluster networking costs.

> **译**：如图 1 所示，DeepSeek-V3 采用了在 DeepSeek-V2（DeepSeek-AI, 2024c）中已被证明非常有效的 DeepSeekMoE（DeepSeek-AI, 2024e）和多头潜在注意力（MLA）（DeepSeek-AI, 2024c）架构。DeepSeekMoE 释放了 MoE 架构的潜力，而 MLA 则通过压缩键值（KV）缓存大幅降低了内存消耗。此外，DeepSeek-V3 引入了 FP8 混合精度训练，在不妥协模型质量的前提下显著降低了计算成本，使大规模训练更具实用性。为了提升推理速度，DeepSeek-V3 集成了基于其多Token预测模块的投机解码，从而大幅提高了生成速度。在模型架构之外，我们还通过部署多平面两层 Fat-Tree 网络来替代传统的三层 Fat-Tree 拓扑，探索了高性价比的 AI 基础设施，从而降低了集群网络成本。

These innovations aim to address three core challenges in scaling LLMs—memory efficiency, cost-effectiveness, and inference speed—which are explored in detail in the following subsections.

> **译**：这些创新旨在解决大模型规模化过程中的三个核心挑战——内存效率、成本效益和推理速度，接下来的小节将对此进行详细探讨。

### 2.1. Memory Efficiency

LLMs generally require significant memory resources, with memory demands increasing by more than 1000% per year. In contrast, the growth rate of high-speed memory (e.g., HBM) capacity is much slower, typically less than 50% per year (Gholami et al., 2024). While multi-node parallelism is a viable solution to address memory limitations, optimizing memory usage at the source remains a crucial and effective strategy.

> **译**：大模型通常需要大量的内存资源，其内存需求每年增长超过 1000%。相比之下，高带宽内存（如 HBM）容量的增长速度则慢得多，通常每年不到 50%（Gholami 等人，2024 年）。尽管多节点并行是解决内存限制的可行方案，但在源头上优化内存使用仍然是一项至关重要且极其有效的策略。

#### 2.1.1. Low-Precision Models

Compared to models that utilize BF16 for weights, FP8 significantly reduces memory consumption by half, effectively alleviating the AI memory wall challenge. A detailed discussion of low-precision techniques is provided in Section 3 Low-Precision Driven Design.

> **译**：与使用 BF16 存储权重的模型相比，FP8 将内存消耗显著减少了一半，有效地缓解了 AI 内存墙挑战。关于低技术的详细讨论请参见第 3 节“低精度驱动设计”。

#### 2.1.2. Reducing KV Cache with MLA

For LLM inference, user requests often involve multi-turn conversations. To handle these efficiently, the context from previous requests is cached in what is commonly referred to as the KV cache. KV cache addresses this challenge by caching the Key and Value vectors of previously processed tokens, eliminating the need to recompute them for subsequent tokens. During each inference step, the model only computes the Key and Value vectors for the current token and performs attention computation by combining them with the cached Key-Value pairs from the history. This incremental computation reduces the complexity of generating each token to O⁡(N)O(N), making it efficient when processing long sequences or multi-turn inputs. However, it introduces a memory-bound bottleneck because the computation shifts from GEMM to GEMV, which has a much lower compute-to-memory ratio. With modern hardware offering hundreds of TFLOPS, GEMV quickly becomes limited by memory bandwidth, making memory access the primary bottleneck.

> **译**：对于大模型推理，用户请求通常涉及多轮对话。为了高效处理这些对话，先前请求的上下文会被缓存在通常被称为 KV 缓存的区域中。KV 缓存通过缓存先前处理过的Token的键（Key）和值（Value）向量来应对这一挑战，从而消除了为后续Token重新计算它们的需要。在每个推理步骤中，模型仅计算当前Token的键和值向量，并将其与历史中缓存的键值对相结合来执行注意力计算。这种增量计算将生成每个Token的复杂度降低到 \(O(N)\)，使其在处理长序列或多轮输入时非常高效。然而，这也引入了一个受限于内存的瓶颈，因为计算从 GEMM 转变为了计算与内存比较率低得多的 GEMV。现代硬件提供了数百 TFLOPS 的算力，这使得 GEMV 迅速受到内存带宽的限制，从而使内存访问成为主要的瓶颈。

To address this bottleneck, we employ Multi-head Latent Attention (MLA)(DeepSeek-AI, 2024c) that compresses the KV representations of all attention heads into a smaller latent vector using a projection matrix, which is jointly trained with the model. During inference, only the latent vector needs to be cached, significantly reducing memory consumption compared to storing the KV cache for all attention heads.

> **译**：为了解决这一瓶颈，我们采用了多头潜在注意力（MLA）（DeepSeek-AI, 2024c），它利用一个与模型联合训练的投影矩阵，将所有注意力头的 KV 表示压缩为更小的潜在向量。在推理过程中，只需缓存该潜在向量，与存储所有注意力头的 KV 缓存相比，显著减少了内存消耗。

In addition to MLA, several other approaches have been proposed to reduce the size of the KV cache. These methods are highly valuable and provide significant inspiration for advancements in memory-efficient attention mechanisms:

> **译**：除了 MLA 之外，人们还提出了其他几种旨在减小 KV 缓存大小的方法。这些方法极具价值，并为高效内存注意力机制的进步提供了重要启发：

- •

Shared KV (Grouped-Query Attention, GQA; Multi-Query Attention, MQA): Instead of maintaining separate KV pairs for each attention head, multiple heads share a single set of KV pairs, significantly compressing KV storage. Representative methods include GQA (Ainslie et al., 2023) and MQA (Shazeer, 2019).

> **译**：共享 KV（分组查询注意力 GQA；多查询注意力 MQA）：多个头不再为每个注意力头维护单独的 KV 对，而是共享单一组 KV 对，从而大幅压缩 KV 存储。代表性方法包括 GQA（Ainslie 等人，2023 年）和 MQA（Shazeer，2019 年）。

- •

Windowed KV: For long sequences, only a sliding window of KV pairs is retained in the cache, discarding results outside the window. While this reduces storage, it compromises long-context reasoning. Representative methods include Longformer (Beltagy et al., 2020) and related architectures.

> **译**：窗口化 KV：对于长序列，缓存中仅保留一个滑动窗口的 KV 对，丢弃窗口之外的结果。虽然这减少了存储空间，但损害了长文本推理能力。代表性方法包括 Longformer（Beltagy 等人，2020 年）及相关架构。

- •

Quantized Compression: KV pairs are stored using low-bit representations (Hooper et al., 2024; Liu et al., 2024; Kang et al., 2024), further reducing memory usage. Quantization achieves significant compression with minimal impact on model performance.

> **译**：量化压缩：使用低比特表示来存储 KV 对（Hooper 等人，2024 年；Liu 等人，2024 年；Kang 等人，2024 年），进一步减少内存使用。量化在对模型性能影响极小的情况下实现了显著的压缩效果。

Table 1. KV cache size comparison (BF16 precision): DeepSeek-V3 (MLA) largely reduces KV cache size compared to other models using GQA.

> **译**：表 1. KV 缓存大小对比（BF16 精度）：与使用 GQA 的其他模型相比，DeepSeek-V3（MLA）大幅减小了 KV 缓存大小。

 | Model | KV Cache Per Token | Multiplier

 | DeepSeek-V3 (MLA) | 70.272 KB | 1x

 | Qwen-2.5 72B (GQA) | 327.680 KB | 4.66x

 | LLaMA-3.1 405B (GQA) | 516.096 KB | 7.28x

Table 1 compares the KV cache memory usage per token among DeepSeek-V3, Qwen-2.5 72B (Team, 2024), and LLaMA-3.1 405B (AI@Meta, 2024b). By adopting MLA, DeepSeek-V3 achieves a significant reduction in KV cache size, requiring only 70 KB per token, substantially less than LLaMA-3.1 405B’s 516 KB and Qwen-2.5 72B’s 327 KB. This reduction highlights the efficiency of MLA in compressing KV representations compared to GQA-based methods. The ability to achieve such a significant reduction in memory consumption makes DeepSeek-V3 particularly well-suited for scenarios involving long-context processing and resource-constrained environments, enabling more scalable and cost-effective inference.

> **译**：表 1 对比了 DeepSeek-V3、Qwen-2.5 72B（Team, 2024）和 LLaMA-3.1 405B（AI@Meta, 2024b）在每个Token上的 KV 缓存内存使用量。通过采用 MLA，DeepSeek-V3 实现了 KV 缓存大小的大幅缩减，每个Token仅需 70 KB，远低于 LLaMA-3.1 405B 的 516 KB 和 Qwen-2.5 72B 的 327 KB。这一缩减凸显了 MLA 在与基于 GQA 的方法相比时，在压缩 KV 表示方面的卓越效率。能够实现如此大幅度的内存消耗降低，使得 DeepSeek-V3 特别适合涉及长文本处理和资源受限环境的场景，从而实现了更具可扩展性和成本效益的推理。

#### 2.1.3. Future Directions and Perspectives on Resource-Efficient Techniques

While reducing the size of the KV cache is a promising method for improving memory efficiency, the quadratic complexity inherent in Transformer-based autoregressive decoding remains a formidable challenge, especially for extremely long contexts. Recent research efforts, such as Mamba-2 (Dao and Gu, 2024) and Lightning Attention(Qin et al., 2024), investigate linear-time alternatives that offer new possibilities for balancing computational cost and model performance. In addition, approaches such as sparse attention (Yuan et al., 2025), which seek to compress and sparsely activate attention keys and values, represent another attempt at overcoming the computational challenges associated with attention. We look forward to collaborative progress with the broader community toward breakthroughs in this area.

> **译**：尽管减小 KV 缓存大小是提升内存效率的一个有前景的方法，但基于 Transformer 的自回归解码固有的二次方复杂度依然是一个严峻的挑战，特别是对于极长的上下文而言。近期的研究努力，如 Mamba-2（Dao 和 Gu，2024 年）和 Lightning Attention（Qin 等人，2024 年），探索了线性时间的替代方案，为平衡计算成本和模型性能提供了新的可能。此外，诸如稀疏注意力（Yuan 等人，2025）等方法旨在压缩并稀疏激活注意力键和值，代表了克服与注意力相关的计算挑战的又一次尝试。我们期待与更广泛的社区共同努力，在此领域取得突破性进展。

### 2.2. Cost-Effectiveness of MoE Models

For sparse computing, we have developed DeepSeekMoE, an advanced Mixture of Experts (MoE) architecture, which is illustrated in the lower right part of Figure 1. The advantages of MoE models lie in two folds.

> **译**：针对稀疏计算，我们开发了 DeepSeekMoE，这是一种先进的专家混合（MoE）架构，如图 1 右下部分所示。MoE 模型的优势主要体现在两个方面。

#### 2.2.1. Reducing Computational Requirements for Training

The primary advantage of the MoE architecture lies in its ability to significantly reduce training costs. By selectively activating only a subset of expert parameters, MoE models allow the total parameter count to scale up dramatically while keeping computational requirements modest. For example, DeepSeek-V2 features 236B parameters, but only 21B parameters are activated per token. Similarly, DeepSeek-V3 expands to 671B parameters—nearly three times the size of V2—while keeping the activation per token at just 37B. In comparison, dense models such as Qwen2.5-72B and LLaMa3.1-405B require all parameters to be active during training.

> **译**：MoE 架构的核心优势在于它能够显着降低训练成本。通过选择性地仅激活专家参数的一个子集，MoE 模型允许总参数规模大幅扩展，同时将计算需求保持在较低水平。例如，DeepSeek-V2 拥有 236B 参数，但每个 token 仅激活 21B 参数。同样，DeepSeek-V3 扩展到 671B 参数——几乎是 V2 的三倍——同时将每个 token 的激活量保持在仅 37B。相比之下，诸如 Qwen2.5-72B 和 LLaMa3.1-405B 等密集模型在训练期间则要求所有参数处于激活状态。

As shown in Table 2, the total computational cost for DeepSeek-V3 is approximately 250 GFLOPS per token, whereas the 72B dense model requires 394 GFLOPS and the 405B dense model requires 2448 GFLOPS. This demonstrates that MoE models achieve comparable or even superior performance to dense models while consuming an order of magnitude less computational resources.

> **译**：如表 2 所示，DeepSeek-V3 的总计算成本约为每个 token 250 GFLOPS，而 72B 密集模型需要 394 GFLOPS，405B 密集模型则需要 2448 GFLOPS。这表明 MoE 模型在消耗少一个数量级计算资源的同时，能够实现与密集模型相当甚至更优异的性能。

#### 2.2.2. Advantages for Personal Use and On-Premises Deployment

In a future where personalized LLM agents (Luo et al., 2025) become ubiquitous, MoE models offer unique advantages in single-request scenarios. Because only a subset of parameters is activated per request, memory and computational demands are greatly reduced. For example, DeepSeek-V2 (236B parameters) activates just 21B parameters during inference. This enables PCs with AI SoC chips (Apple, 2024; NVIDIA, 2025; AMD, 2025) to achieve nearly 20 tokens per second (TPS), or even twice that speed, which is more than sufficient for personal use. In contrast, dense models of similar capability (e.g., 70B parameters) typically reach only single-digit TPS on similar hardware.

> **译**：在个性化 LLM 智能体（Luo 等人，2025 年）变得无处不在的未来，MoE 模型在单请求场景中展现出独特的优势。由于每次请求仅激活参数的一个子集，内存和计算需求得以大幅降低。例如，DeepSeek-V2（236B 参数）在推理期间仅激活 21B 参数。这使得配备 AI SoC 芯片的个人电脑（Apple，2024 年；NVIDIA，2025 年；AMD，2025 年）能够实现接近每秒 20 个 token（TPS）的速度，甚至达到该速度的两倍，这对于个人使用而言已绰绰有余。相比之下，具有相似能力的密集模型（例如 70B 参数）在同类硬件上通常只能达到个位数的 TPS。

Notably, the increasingly popular KTransformers (group and Approaching.AI, 2025) inference engine allows the complete DeepSeek-V3 model to run on a low-cost server equipped with a consumer GPU (costing approximately $10,000), while still achieving nearly 20 TPS.

> **译**：值得注意的是，日益流行的 KTransformers（group 和 Approaching.AI，2025 年）推理引擎允许完整的 DeepSeek-V3 模型在配备消费级 GPU（成本约为 10,000 美元）的低成本服务器上运行，同时仍能实现接近 20 TPS 的速度。

This efficiency makes MoE architectures suitable for local deployments and single-user scenarios, where hardware resources are often limited. By minimizing memory and computational overhead, MoE models can deliver high-quality inference performance without requiring expensive infrastructure.

> **译**：这种效率使得 MoE 架构非常适合硬件资源往往受限的本地部署和单用户场景。通过最小化内存和计算开销，MoE 模型能够在无需昂贵基础设施的情况下提供高质量的推理性能。

Table 2. Comparison of computational costs for training MoE and dense models: Computational cost per token is measured, assuming a sequence length of 4096.

> **译**：表 2. MoE 模型与密集模型训练计算成本对比：计算成本按每个 token 测量，假设序列长度为 4096。

 | Model | Size | Training Cost

 | DeepSeek-V2 MoE | 236B | 155 GFLOPS/Token

 | DeepSeek-V3 MoE | 671B | 250 GFLOPS/Token

 | Qwen-72B Dense | 72B | 394 GFLOPS/Token

 | LLaMa-405B Dense | 405B | 2448 GFLOPS/Token

### 2.3. Increasing Inference Speed

#### 2.3.1. Overlapping Computation and Communication: Maximizing Throughput

Inference speed encompasses both system-wide maximum throughput and single-request latency. To maximize throughput, our model is architected from the outset to leverage dual micro-batch overlap (DeepSeek-AI, 2025d; Zhao et al., 2025b), intentionally overlapping communication latency with computation. As demonstrated in our online inference system and supported by open-source profiling data (DeepSeek-AI, 2025d), we decouple the computation of MLA and MoE into two distinct stages. While one micro-batch executes a portion of MLA or MoE computation, the other micro-batch simultaneously performs the corresponding dispatch communication. Conversely, during the computation phase of the second micro-batch, the first micro-batch undergoes the combine communication step. This pipelined approach enables seamless overlap of all-to-all communication with ongoing computation, ensuring that the GPU remains fully utilized at all times. Moreover, in production, we adopt a prefill and decode disaggregation architecture (Zhong et al., 2024), assigning large batch size prefill and latency-sensitive decode requests to different expert parallelism group sizes. This strategy ultimately maximizes system throughput under real-world service conditions.

> **译**：推理速度既涵盖系统级最大吞吐量，也涵盖单请求延迟。为了最大化吞吐量，我们的模型从设计之初就旨在利用双微批次重叠（DeepSeek-AI，2025d；Zhao 等人，2025b），有意将通信延迟与计算进行重叠。正如我们的在线推理系统所证明的并得到开源性能剖析数据（DeepSeek-AI，2025d）的支持一样，我们将 MLA 和 MoE 的计算解耦为两个截然不同的阶段。当一个微批次执行部分 MLA 或 MoE 计算时，另一个微批次同时执行相应的分发通信。相反，在第二个微批次的计算阶段，第一个微批次经历合并通信步骤。这种流水线方法实现了全对全（all-to-all）通信与正在进行的计算的无缝重叠，确保 GPU 始终保持满负荷运转。此外，在生产中，我们采用预填充与解码解耦架构（Zhong 等人，2024），将大批次预填充和对延迟敏感的解码请求分配给不同的专家并行度群组大小。这一策略最终在真实世界服务条件下使系统吞吐量最大化。

#### 2.3.2. Inference Speed Limits

This section focuses on the decode output speed of LLM services, typically measured in Time Per Output Token (TPOT). TPOT is a critical metric for user experience, and it also directly impacts the responsiveness of reasoning models such as OpenAI’s o1/o3 and DeepSeek-R1, which rely on the inference length to enhance their intelligence.

> **译**：本节重点关注 LLM 服务的解码输出速度，通常以每个输出 token 的时间（TPOT）来衡量。TPOT 是用户体验的关键指标，它还直接影响诸如 OpenAI o1/o3 和 DeepSeek-R1 等推理模型的响应能力，这些模型依赖推理长度来增强其智能。

For MoE models, achieving high inference speed relies on efficiently deploying expert parameters across computing devices. To achieve the fastest possible inference speed, each device should ideally perform computations for a single expert (or multiple devices should collaboratively compute a single expert if necessary). However, Expert Parallelism (EP) requires routing tokens to the appropriate devices, which involves all-to-all communication across the network. As a result, the upper limit of MoE inference speed is dictated by interconnection bandwidth.

> **译**：对于 MoE 模型而言，实现高推理速度依赖于在计算设备之间高效部署专家参数。为了实现尽可能快的推理速度，理想情况下每个设备应执行单个专家的计算（或者必要时多个设备协作计算单个专家）。然而，专家并行（EP）需要将 token 路由到适当的设备，这涉及跨网络的 all-to-all 通信。因此，MoE 推理速度的上限由互连带宽决定。

Consider a system where each device holds one expert’s parameters and processes approximately 32 tokens at a time. This token count strikes a balance between compute-to-memory ratio and communication latency. And this token count ensures that each device processes an equal batch size during expert parallelism, allowing the communication time to be easily calculated.

> **译**：考虑这样一个系统：每个设备持有一个专家的参数，并且一次处理大约 32 个 token。这个 token 数量在计算内存比和通信延迟之间取得了平衡。并且这个 token 数量确保了每个设备在专家并行期间处理相等的批次大小，从而可以轻松计算通信时间。

For a system interconnected with CX7 400Gbps InfiniBand (IB) NICs, the time required for the two all-to-all communications in EP is calculated as follows:

> **译**：对于使用 CX7 400Gbps InfiniBand（IB）网卡互连的系统，EP 中两次 all-to-all 通信所需的时间计算如下：

 |  | Comm. Time=(1​Byte+2​Bytes)×32×9×7​K/50​GB/s=120.96​μ​s\text{Comm. Time}=(1\text{Byte}+2\text{Bytes})\times 32\times 9\times 7\text{K}/50\text{GB/s}=120.96\mu s |

Here, dispatch uses FP8 (1 byte), while combine uses BF16 (2 bytes), and the hidden size of each token is approximately 7K. The factor 9 indicates that each token is transferred to 8 routed experts and 1 shared expert. Network latency is not included in this calculation.

> **译**：在这里，分发使用 FP8（1 字节），而合并使用 BF16（2 字节），每个 token 的隐层维度（hidden size）约为 7K。系数 9 表示每个 token 被传输到 8 个路由专家和 1 个共享专家。网络延迟不包含在此计算中。

As discussed in Section 2.3.1, maximizing throughput necessitates the use of dual micro-batch overlap. In this strategy, our theoretical best-case analysis assumes that computation overhead is minimized, so the upper bound on performance is determined by communication latency. In practical inference workloads, however, request contexts are often much longer, and MLA computations typically dominate execution time. Thus, this analysis represents an idealized scenario under dual micro-batch overlap. Under this assumption, the total time per layer can be formulated as:

> **译**：正如第 2.3.1 节所讨论的，最大化吞吐量需要使用双微批次重叠。在此策略中，我们的理论最佳情况分析假设计算开销被最小化，因此性能上限由通信延迟决定。然而，在实际推理工作负载中，请求上下文通常要长得多，并且 MLA 计算通常占据执行时间的主导地位。因此，该分析代表了双微批次重叠下的理想化场景。在此假设下，每层的总时间可公式化为：

 |  | Total Time Per Layer=2×120.96​μ​s=241.92​μ​s\text{Total Time Per Layer}=2\times 120.96\mu s=241.92\mu s |

With 61 layers in DeepSeek-V3, the total inference time is:

> **译**：DeepSeek-V3 拥有 61 层，其总推理时间为：

 |  | Total Inference Time=61×241.92​μ​s=14.76​ms\text{Total Inference Time}=61\times 241.92\mu s=14.76\text{ms} |

Thus, the theoretical upper limit for this system is approximately 14.76 ms TPOT, equivalent to 67 tokens per second. However, in practice, factors such as communication overhead, latency, incomplete bandwidth utilization, and computational inefficiencies reduce this number.

> **译**：因此，该系统的理论上限约为 14.76 毫秒 TPOT，相当于每秒 67 个 token。然而，在实践中，诸如通信开销、延迟、带宽利用率不完全以及计算效率低下等因素会降低这一数字。

By contrast, if a high-bandwidth interconnect like GB200 NVL72 (900GB/s unidirectional bandwidth across 72 GPUs) were used, the communication time per EP step drops to:

> **译**：相比之下，如果使用诸如 GB200 NVL72（72 个 GPU 之间具有 900GB/s 的单向带宽）这样高带宽的互连，每个 EP 步骤的通信时间将降至：

 |  | Comm. Time=(1​Byte+2​Bytes)×32×9×7​K/900​GB/s=6.72​μ​s\text{Comm. Time}=(1\text{Byte}+2\text{Bytes})\times 32\times 9\times 7\text{K}/900\text{GB/s}=6.72\mu s |

Assuming perfect overlap between computation and communication, this would yield a theoretical upper limit of 0.82 ms TPOT, or approximately 1200 tokens per second. However, this figure is purely theoretical and does not account for the substantial drop in GPU efficiency at small batch sizes; in real deployments, actual throughput will be significantly lower. Nonetheless, this calculation vividly illustrates the transformative potential of high-bandwidth scale-up networks in accelerating large-scale model inference.

> **译**：假设计算与通信之间实现完美重叠，这将产生 0.82 毫秒 TPOT 的理论上限，或者大约每秒 1200 个 token。然而，这一数字纯属理论值，并未考虑在小批次大小时 GPU 效率的大幅下降；在实际部署中，真实吞吐量将显著降低。尽管如此，这一计算生动地说明了高带宽纵向扩展网络在大规模模型推理加速方面的变革性潜力。

While MoE models exhibit good scalability, achieving high inference speeds by increasing hardware resources alone is cost-prohibitive. Therefore, software and algorithms must also contribute to improving inference efficiency.

> **译**：虽然 MoE 模型表现出良好的可扩展性，但仅靠增加硬件资源来获得高推理速度成本高昂。因此，软件和算法也必须为提高推理效率做出贡献。

#### 2.3.3. Multi-Token Prediction

Inspired by Gloeckle et al. (2024), DeepSeek-V3 introduces a Multi-Token Prediction (MTP) framework, which simultaneously enhances model performance and improves inference speed. During inference, traditional autoregressive models generate one token at a decoding step, leading to sequential bottlenecks. MTP mitigates this issue by enabling the model to generate additional candidate tokens at a lower cost and verify them in parallel, similar to previous self-drafting-based speculative decoding approaches (Cai et al., 2024; Li et al., 2024). This framework significantly accelerates inference without compromising accuracy.

> **译**：受 Gloeckle 等人（2024 年）的工作启发，DeepSeek-V3 引入了一种多 token 预测（MTP）框架，该框架能够同时增强模型性能并提升推理速度。在推理过程中，传统自回归模型在每个解码步只生成一个 token，从而导致串行瓶颈。MTP 通过使模型能够以较低的成本生成额外的候选 token 并进行并行验证，缓解了这一问题，这类似于以往基于自草稿的投机解码方法（Cai 等人，2024 年；Li 等人，2024 年）。该框架在不损害准确率的情况下显著加速了推理。

As illustrated in the top part of Figure 1, each MTP module uses a single layer, which is much more lightweight than the full model, to predict additional tokens, enabling parallel verification of multiple candidate tokens. Although slightly hurting the throughput, this approach significantly improves the end-to-end generation latency. The real world practice data demonstrates that an MTP module achieves an acceptance rate of 80% to 90% for predicting the second subsequent token, which increases the generation TPS by 1.8x compared to the scenario without the MTP module.

> **译**：如图 1 上半部分所示，每个 MTP 模块仅使用单层网络（其比完整模型轻量得多）来预测额外的 token，从而支持对多个候选 token 进行并行验证。尽管该方法会轻微降低吞吐量，但它显著改善了端到端生成延迟。现实世界的实践数据表明，对于预测第二个后续 token，MTP 模块的接受率达到了 80% 至 90%，与没有 MTP 模块的场景相比，这使得生成的 TPS 提升了 1.8 倍。

Moreover, by predicting multiple tokens per step, MTP increases the inference batch size, which is crucial for boosting EP computational intensity and hardware utilization. Such algorithmic innovations are vital for fast and cost-effective inference in DeepSeek-V3.

> **译**：此外，通过每步预测多个 token，MTP 增大了推理批次大小，这对于提升专家并行（EP）计算强度和硬件利用率至关重要。此类算法创新对于实现 DeepSeek-V3 快速且经济高效的推理至关重要。

#### 2.3.4. High Inference Speed for Reasoning Models and Test-Time Scaling

Test-time scaling in LLMs, exemplified by OpenAI’s o1/o3 series (OpenAI, 2024b; OpenAI, 2025), has enabled significant advances in mathematical reasoning, programming, and general reasoning by dynamically adjusting computational resources during inference. Subsequent models—including DeepSeek-R1 (DeepSeek-AI, 2025a), Claude-3.7 Sonnet (Anthropic, 2025), Gemini 2.5 Pro (Google, 2025), Seed1.5-Thinking (Seed, 2025), and Qwen3 (Team, 2025)—have adopted similar strategies and achieved notable improvements in these tasks.

> **译**：大语言模型中的测试期扩展以 OpenAI 的 o1/o3 系列（OpenAI, 2024b; OpenAI, 2025）为代表，通过在推理过程中动态调整计算资源，在数学推理、编程和通用推理方面取得了显著进展。后续模型——包括 DeepSeek-R1（DeepSeek-AI, 2025a）、Claude-3.7 Sonnet（Anthropic, 2025）、Gemini 2.5 Pro（Google, 2025）、Seed1.5-Thinking（Seed, 2025）和 Qwen3（Team, 2025）——均采用了类似策略，并在这些任务中取得了显著改进。

For these reasoning models, high token output speed is of paramount importance. In reinforcement learning (RL) workflows—such as PPO (Schulman et al., 2017), DPO (Rafailov et al., 2024) and GRPO (Shao et al., 2024)—the necessity to rapidly generate large numbers of samples makes inference throughput a critical bottleneck. Likewise, prolonged reasoning sequences can increase user wait times, reducing the practical usability of such models. As a result, optimizing inference speed through synergistic hardware and software innovations is indispensable for advancing the efficiency of reasoning models. However, effective strategies for accelerating inference and expediting RL training remain active areas of investigation, as discussed in Section 2.1.3. We encourage the broader community to collaboratively explore and develop novel solutions to these ongoing challenges.

> **译**：对于这些推理模型而言，极高的 token 输出速度至关重要。在强化学习（RL）工作流中——例如 PPO（Schulman 等人，2017 年）、DPO（Rafailov 等人，2024 年）和 GRPO（Shao 等人，2024 年）——快速生成大量样本的需求使得推理吞吐量成为一个关键瓶颈。同样，冗长的推理序列会增加用户的等待时间，从而降低此类模型的实际可用性。因此，通过软硬件协同创新来优化推理速度，对于提升推理模型的效率不可或缺。然而，正如 2.1.3 节所述，加速推理和加快强化学习训练的有效策略仍然是活跃的研究领域。我们鼓励更广泛的社群共同探索并开发针对这些持续挑战的新颖解决方案。

### 2.4. Technique Validation Methodology

Each acceleration technique undergoes rigorous empirical validation to evaluate its accuracy impact, including MLA, FP8 mixed-precision computation, and network co-designed MoE gate routing. Given the prohibitive cost of exhaustive ablation on full-scale models, we adopt a hierarchical and resource-efficient validation pipeline. Each technique is first validated extensively on small-scale models, followed by minimal large-scale tuning, and finally integrated in a single, comprehensive training run. For instance, we first conducted fine-grained FP8 training ablation studies on both 16B and 230B DeepSeek-V2 models before final integration. Under these controlled settings, the relative accuracy loss compared to BF16 remains below 0.25%, attributable to our use of high-precision accumulation and fine-grained quantization strategies.

> **译**：每项加速技术都要经过严格的实证验证，以评估其对准确率的影响，包括 MLA、FP8 混合精度计算以及网络协同设计的 MoE 门控路由。鉴于对全尺寸模型进行穷尽式消融的成本过高，我们采用了一条分层且资源高效的验证流水线。各项技术首先在小规模模型上进行广泛验证，接着进行极少的大规模微调，最后集成到单次完整的训练运行中。例如，在最终集成之前，我们首先在 16B 和 230B 的 DeepSeek-V2 模型上进行了细粒度 FP8 训练消融研究。在这些受控设置下，得益于我们对高精度累加和细粒度量化策略的使用，与 BF16 相比的相对准确率损失保持在 0.25% 以下。

## 3. Low-Precision Driven Design

### 3.1. FP8 Mix-Precision Training

Quantization techniques such as GPTQ (Frantar et al., 2022) and AWQ (Lin et al., 2024) have been widely used to reduce bit-widths to 8-bit, 4-bit, or even lower, significantly reducing memory requirements. However, these techniques are primarily applied during inference to save memory, rather than in the training phase. NVIDIA’s Transformer Engine has supported FP8 mixed-precision training for some time, but prior to DeepSeek-V3, there were no open-source large models leveraging FP8 for training. Through deep collaboration between our infrastructure and algorithm teams, and after extensive experimentation and innovation, we developed an FP8-compatible training framework for MoE models. Figure 1 shows the computational components where FP8-precision forward and backward processes are utilized in the training pipeline. Fine-grained quantization is applied, i.e., tile-wise 1x128 quantization for activations and block-wise 128x128 quantization for model weights. Further technical details of our FP8 framework are documented in the DeepSeek-V3 technical report (DeepSeek-AI, 2024d), and our fine-grained FP8 GEMM implementation has been open-sourced in DeepGEMM (Zhao et al., 2025a).

> **译**：量化技术（如 GPTQ（Frantar 等人，2022 年）和 AWQ（Lin 等人，2024 年））已被广泛用于将位宽降至 8 位、4 位甚至更低，从而显著降低内存需求。然而，这些技术主要应用于推理阶段以节省内存，而不是在训练阶段应用。英伟达（NVIDIA）的 Transformer Engine 已经支持 FP8 混合精度训练有一段时间了，但在 DeepSeek-V3 之前，并没有开源大模型利用 FP8 进行训练。通过基础设施团队与算法团队的深度合作，经过大量实验与创新，我们开发出了适用于 MoE 模型的 FP8 兼容训练框架。图 1 展示了训练流水线中利用 FP8 精度前向和反向过程的计算组件。其中应用了细粒度量化，即针对激活值的 tile 级 1x128 量化和针对模型权重的 block 级 128x128 量化。我们 FP8 框架的更多技术细节记录在 DeepSeek-V3 技术报告（DeepSeek-AI, 2024d）中，我们的细粒度 FP8 GEMM 实现已在 DeepGEMM（Zhao 等人，2025a）中开源。

#### 3.1.1. Limitations:

While FP8 has great potential for accelerating training, several hardware limitations need to be addressed to fully exploit its capabilities:

> **译**：尽管 FP8 在加速训练方面具有巨大潜力，但要充分发挥其能力，仍需解决几个硬件局限性：

- •

FP8 Accumulation Precision: FP8 uses constrained accumulation precision in Tensor Cores, affecting the stability for training large models, particularly on NVIDIA Hopper GPUs. After aligning 32 mantissa products by right-shifting based on the maximum exponent, the Tensor Core only maintains their highest 13 fraction bits for addition, and truncates bits exceeding this range. Addition results are accumulated to FP22 registers (1 sign bit, 8 exponent bits, and 13 mantissa bits)(Zhang et al., 2025). The term “FP22” follows the naming used in the cited work, and the FP8 precision issue on Hopper GPUs had also been observed across industry by early 2024.

> **译**：FP8 累加精度：FP8 在张量核心（Tensor Cores）中使用了受限的累加精度，这会影响训练大型模型的稳定性，尤其是在英伟达 Hopper GPU 上。在根据最大指数进行右移以对齐 32 位尾数乘积后，张量核心仅保留其最高 13 个分数位用于相加，并截断超出该范围的位。相加结果被累加到 FP22 寄存器（1 个符号位、8 个指数位和 13 个尾数位）中（Zhang 等人，2025 年）。术语“FP22”遵循所引文献中的命名，而 Hopper GPU 上的 FP8 精度问题在 2024 年初也已在整个行业中被观察到。

- •

Fine-Grained Quantization Challenges: Fine-grained quantization such as tile-wise and block-wise quantization introduces large dequantization overhead in transporting the partial results from Tensor Cores to CUDA Cores for scaling factor multiplication. This incurs frequent data movements, reducing computational efficiency and complicating hardware utilization.

> **译**：细粒度量化挑战：诸如 tile 级和 block 级量化之类的细粒度量化，在将部分结果从张量核心传输到 CUDA 核心进行缩放因子乘法时，会引入巨大的反量化开销。这会导致频繁的数据移动，从而降低计算效率并增加硬件利用率的复杂性。

#### 3.1.2. Suggestions:

To address the limitations of existing hardware, we have the following suggestions for future designs:

> **译**：为了解决现有硬件的局限性，我们对未来的设计提出以下建议：

- •

Increased Accumulation Precision: Hardware should improve the accumulation register precision to an appropriate value (e.g. FP32), or support a configurable accumulation precision, enabling a trade-off between performance and accuracy for different requirements of training and inference in various models.

> **译**：提高累加精度：硬件应将累加寄存器精度提升至适当的值（例如 FP32），或者支持可配置的累加精度，从而使得不同模型中训练和推理的各种需求能够在性能和准确率之间进行权衡。

- •

Native Support for Fine-Grained Quantization: Hardware should natively support fine-grained quantization, enabling Tensor Cores to receive scaling factors and implement matrix multiplication with group scaling. In this way, the whole partial sum accumulation and dequantization can be completed directly inside Tensor Cores until the final result is produced, avoiding frequent data movements to reduce dequantization overhead. A notable industrial implementation of this approach is NVIDIA Blackwell’s support for microscaling data format(Rouhani et al., 2023), which exemplifies the practical benefits of native quantization at scale.

> **译**：对细粒度量化的原生支持：硬件应对细粒度量化提供原生支持，使张量核心能够接收缩放因子并实现带有群组缩放的矩阵乘法。通过这种方式，整个部分和的累加与反量化可以直接在张量核心内部完成，直到生成最终结果，从而避免频繁的数据移动以降低反量化开销。这种方法的一个著名工业实现是英伟达 Blackwell 对微缩放（microscaling）数据格式的支持（Rouhani 等人，2023 年），这堪称大规模原生量化实际效益的典范。

### 3.2. LogFMT: Communication Compression

In the current DeepSeek-V3 architecture, we employ low-precision compression for network communication. During EP parallelism, tokens are dispatched using fine-grained FP8 quantization, reducing communication volume by 50% compared to BF16. This significantly lowers communication time. While the combine stage still uses higher precision (e.g., BF16) due to accuracy requirements, we are actively testing FP8, custom precision formats (e.g., E5M6) and mixing FP8-BF16 for further reductions.

> **译**：在当前的 DeepSeek-V3 架构中，我们在网络通信中采用了低精度压缩。在 EP 并行期间，token 使用细粒度 FP8 量化进行分发，与 BF16 相比，通信量减少了 50%。这显著降低了通信时间。虽然出于准确率要求，合并（combine）阶段仍使用较高精度（例如 BF16），但我们正在积极测试 FP8、自定义精度格式（例如 E5M6）以及 FP8 与 BF16 的混用，以期进一步削减。

Besides these traditional floating point formats, we also tried a new data type, named Logarithmic Floating-Point Formats (LogFMT-nBit), where nn is the number of bits with the leading 1 bit as the sign bit SS. By mapping the activations from the original Linear space to the Log space, the distribution of the activations is more uniform. To be specific, given a tile of elements, [x1,⋯,xm][x_{1},\cdots,x_{m}], which is 1x128 in our implementation, we take the absolute values and compute the logarithm of all the elements, and find the minimum m​i​n=l​o​g​(a​b​s​(xi))min=log(abs(x_{i})) and maximum m​a​x=l​o​g​(a​b​s​(xj))max=log(abs(x_{j})). The minimum is encoded as S.00⋯01S.00\cdots 01 and the maximum is encoded as S.11⋯11S.11\cdots 11, with an interval representing S​t​e​p=m​a​x−m​i​n2n−1−2Step=\frac{max-min}{2^{n-1}-2}. Zero values are represented by S.00⋯00S.00\cdots 00, specially. The left values are rounded to the nearest integer KK multiples of S​t​e​pStep. The decoding process is simple by combining the sign bit and e​x​pm​i​n+S​t​e​p×(K−1)exp^{min+Step\times(K-1)}.

> **译**：除了这些传统的浮点格式外，我们还尝试了一种名为对数浮点格式（LogFMT-nbit）的新数据类型，其中 \(n\) 表示总位数，首位为符号位 \(S\)。通过将激活值从原始线性空间映射到对数空间，激活值的分布变得更加均匀。具体而言，给定一个元素图块（在我们的实现中大小为 1x128）\([x_1, \cdots, x_m]\)，我们取绝对值并计算所有元素的对数，然后求出最小值 \(\min = \log(\text{abs}(x_i))\) 和最大值 \(\max = \log(\text{abs}(x_j))\)。最小值编码为 \(S.00\cdots01\)，最大值编码为 \(S.11\cdots11\)，其间隔代表 \(\text{Step} = \frac{\max - \min}{2^{n-1}-2}\)。零值则专门表示为 \(S.00\cdots00\)。其余值被四舍五入为 \(\text{Step}\) 的最接近整数倍 \(K\)。解码过程很简单，只需结合符号位与 \(\exp^{\min + \text{Step} \times (K-1)}\)。

By locally calculating the m​i​nmin and S​t​e​pStep, this data type supports dynamic representation range for different blocks, covering larger ranges or providing more precision, compared to static floating point formats. Besides, we find it is important to round in the original Linear space, instead of the Log space, for the unbiased activation quantization. We also constrain the m​i​nmin to be larger than m​a​x−l​o​g​(232)max-log(2^{32}), which means that the max representation range is similar to E5, a floating point with 5 exponents. We validate our LogFMT-nBit on dense language models with around 7 billion parameters, by quantifying the output of the residual branch to simulate the combine stage in MoE models. When setting n=8n=8, sharing the same bits with FP8, the LogFMT-8Bit shows superior training accuracy compared to E4M3 or E5M2. After increasing the nn to 10 bits, we find it’s similar to the BF16 combine stage.

> **译**：通过在本地计算 \(\min\) 和 \(\text{Step}\)，与静态浮点格式相比，该数据类型支持不同块的动态表示范围，能够覆盖更大的范围或提供更高的精度。此外，我们发现为了实现无偏激活量化，在原始线性空间而不是对数空间进行四舍五入非常重要。我们还将 \(\min\) 限制为大于 \(\max - \log(2^{32})\)，这意味着最大表示范围类似于 E5（一种具有 5 个指数位的浮点数）。我们在拥有约 70 亿参数的密集型语言模型上验证了我们的 LogFMT-nBit，方法是量化残差分支的输出，以模拟 MoE 模型中的合并阶段。当设置 \(n=8\) 且与 FP8 共享相同位数时，与 E4M3 或 E5M2 相比，LogFMT-8Bit 显示出更优异的训练精度。当将 \(n\) 增加到 10 位时，我们发现其效果类似于 BF16 的合并阶段。

#### 3.2.1. Limitations:

The initial purpose of using LogFMT is to apply it to activations during transmission or near activation functions, as it offers higher precision than FP8 with the same bit width. However, subsequent computations require reconversion to BF16 or FP8 to accommodate the Hopper GPU tensor cores’ data type. Due to insufficient GPU bandwidth for log/exp operations and excessive register pressure during encode/decode, if encode/decode operations are fused with all-to-all communication, the overhead can be substantial (50%∼\sim100%). Therefore, although experimental results validate the effectiveness of this format, we do not employ it eventually.

> **译**：使用 LogFMT 的初衷是将其实际应用于传输过程中的激活值或接近激活函数的地方，因为它在相同位宽下能提供比 FP8 更高的精度。然而，后续计算需要重新转换为 BF16 或 FP8，以适应 Hopper GPU 张量核心（Tensor Core）的数据类型。由于 GPU 带宽不足以支持对数/指数运算，且在编码/解码过程中寄存器压力过大，如果将编码/解码操作与所有到所有（all-to-all）通信进行融合，其开销可能会相当大（\(50\%\sim100\%\)）。因此，尽管实验结果验证了该格式的有效性，但我们最终没有采用它。

#### 3.2.2. Suggestions:

Providing native support for compression and decompression units tailored to FP8 or custom precision formats represents a viable approach for future hardware. This could help minimize bandwidth requirements and streamline communication pipelines. The reduced communication overhead is particularly helpful in bandwidth-intensive tasks like MoE training.

> **译**：为专门针对 FP8 或自定义精度格式的压缩和解压单元提供原生支持，是未来硬件的一个可行方案。这有助于最小化带宽需求并简化通信流水线。这种降低的通信开销在 MoE 训练等带宽密集型任务中尤为有用。

## 4. Interconnection Driven Design

### 4.1. Current Hardware Architecture

The NVIDIA H800 GPU SXM architecture we currently use, illustrated in Figure 2, is built on the Hopper architecture, similar to the H100 GPU. However, it features reduced FP64 computational performance and NVLink bandwidth for regulatory compliance. Specifically, the NVLink bandwidth in H800 SXM nodes is reduced from 900 GB/s to 400 GB/s. This significant reduction in intra-node scale-up bandwidth presents a challenge for high-performance workloads. To compensate, each node is equipped with eight 400G Infiniband (IB) CX7 NICs, enhancing scale-out capabilities to mitigate the bandwidth deficit.

> **译**：如图 2 所示，我们当前使用的 NVIDIA H800 GPU SXM 架构构建于 Hopper 架构之上，类似于 H100 GPU。然而，为了合规，它降低了 FP64 计算性能和 NVLink 带宽。具体而言，H800 SXM 节点中的 NVLink 带宽从 900 GB/s 降低到了 400 GB/s。节点内部扩展（scale-up）带宽的大幅缩减，给高性能工作负载带来了挑战。为了进行补偿，每个节点配备了八个 400G InfiniBand (IB) CX7 网卡（NIC），从而增强了扩展外部（scale-out）能力以缓解带宽赤字。

To address these hardware constraints, the DeepSeek-V3 model incorporates several design considerations that align with the hardware’s strengths and limitations.

> **译**：为了应对这些硬件限制，DeepSeek-V3 模型融入了多项设计考量，使其与硬件的优势和局限性相契合。

### 4.2. Hardware-Aware Parallelism

To align with the constraints of the H800 architecture, the following parallelism strategies were considered to optimize the performance of DeepSeek-V3:

> **译**：为了顺应 H800 架构的约束，我们考虑了以下并行策略以优化 DeepSeek-V3 的性能：

- •

Avoidance of Tensor Parallelism (TP): Tensor Parallelism is avoided during training due to its inefficiency under limited NVLink bandwidth. However, during inference, TP can still be selectively used to improve TTFT and TPOT performance.

> **译**：避免张量并行（TP）：由于张量并行在有限的 NVLink 带宽下效率低下，因此在训练期间避免使用它。然而，在推理期间，仍可选择性地使用 TP 来改善首字延迟（TTFT）和每Token生成时间（TPOT）性能。

- •

Enhanced Pipeline Parallelism (PP): DualPipe (DeepSeek-AI, 2025b) is employed to overlap attention and MoE computation with MoE communication. This also reduces pipeline bubbles and balances memory usage across GPUs, improving overall throughput. Additional details are available in the technical report (DeepSeek-AI, 2024d).

> **译**：增强流水线并行（PP）：采用 DualPipe（DeepSeek-AI, 2025b）来将注意力机制和 MoE 计算与 MoE 通信进行重叠。这也减少了流水线气泡并平衡了 GPU 之间的内存使用，从而提高了整体吞吐量。更多详细信息可在技术报告（DeepSeek-AI, 2024d）中查阅。

- •

Accelerated Expert Parallelism (EP): With eight 400Gbps InfiniBand (IB) NICs, the system achieves all-to-all communication at speeds exceeding 40GB/s. Notably, our all-to-all EP implementation, DeepEP (Zhao et al., 2025b), is open-sourced, enabling highly efficient expert parallelism as discussed in the following subsection.

> **译**：加速专家并行（EP）：凭借八个 400Gbps InfiniBand (IB) 网卡，系统实现了速度超过 40GB/s 的 all-to-all 通信。值得注意的是，我们开源了 all-to-all EP 实现 DeepEP（Zhao et al., 2025b），从而实现了正如下一小节所讨论的高效专家并行。

Figure 2. H800 node interconnection.

> **译**：图 2. H800 节点互连。

### 4.3. Model Co-Design: Node-Limited Routing

The bandwidth disparity between scale-up (intra-node) and scale-out (inter-node) communication in the H800 architecture is approximately 4:1. Specifically, NVLink provides 200GB/s bandwidth (of which about 160GB/s can actually be achieved), while each 400Gbps IB NIC delivers only 50GB/s bandwidth (we consider small message size and latency influence, use 40GB/s for effective bandwidth). To balance and fully utilize the higher intra-node bandwidth, the model architecture is co-designed with hardware, particularly in the TopK Expert Selection Strategy.

> **译**：在 H800 架构中，扩展内部（节点内）与扩展外部（节点间）通信之间的带宽差距约为 4:1。具体而言，NVLink 提供 200GB/s 的带宽（其中大约 160GB/s 可以实际达到），而每个 400Gbps IB 网卡仅提供 50GB/s 的带宽（考虑到小消息大小和延迟的影响，有效带宽我们使用 40GB/s）。为了平衡并充分利用更高的节点内带宽，模型架构与硬件进行了协同设计，尤其体现在 TopK 专家选择策略中。

Consider a setup with 8 nodes (64 GPUs in total) and 256 routed experts (4 experts per GPU). For DeepSeek-V3, each token is routed to one shared expert and 8 routed experts. If its 8 target experts are distributed across all 8 nodes, the communication time over IB would be 8​t8t, where tt represents the time to send one token over IB. However, by leveraging the higher NVLink bandwidth, tokens routed to the same node can be sent once over IB and then forwarded via NVLink to other intra-node GPUs. The NVLink forwarding enables deduplication of the IB traffic. When the target experts for a given token are distributed across MM nodes, the deduplicated IB communication cost will be reduced to M​tMt (M<8M<8).

> **译**：考虑一个拥有 8 个节点（总共 64 个 GPU）和 256 个路由专家的设置（每个 GPU 4 个专家）。对于 DeepSeek-V3，每个 token 被路由到一个共享专家和 8 个路由专家。如果其 8 个目标专家分布在所有 8 个节点上，则通过 IB 的通信时间将是 \(8t\)，其中 \(t\) 表示通过 IB 发送一个 token 所需的时间。然而，通过利用更高的 NVLink 带宽，路由到同一节点的 token 可以通过 IB 发送一次，然后通过 NVLink 转发到其他节点内 GPU。NVLink 转发实现了 IB 流量的去重。当给定 token 的目标专家分布在 \(M\) 个节点时，去重后的 IB 通信成本将降至 \(Mt\)（\(M < 8\)）。

Since the IB traffic depends on only MM, DeepSeek-V3 introduces a Node-Limited Routing for the TopK expert selection strategy. Specifically, we group 256 routed experts into 8 groups, with 32 experts per group, and deploy each group on a single node. On top of this deployment, we algorithmically ensure that each token will be routed to up to 4 nodes. This approach mitigates the bottleneck of IB communication and enhances the effective communication bandwidth during training.

> **译**：由于 IB 流量仅取决于 \(M\)，DeepSeek-V3 针对 TopK 专家选择策略引入了节点受限路由（Node-Limited Routing）。具体来说，我们将 256 个路由专家分为 8 组，每组 32 个专家，并将每组部署在单个节点上。在此部署的基础上，我们在算法上确保每个 token 最多被路由到 4 个节点。该方法减轻了 IB 通信的瓶颈，并提高了训练期间的有效通信带宽。

### 4.4. Scale-Up and Scale-Out Convergence

#### 4.4.1. Limitations of Current Implementations

While the Node-Limited Routing strategy reduces communication bandwidth requirements, it complicates communication pipeline kernel implementations due to the disparity in bandwidth between intra-node (NVLink) and inter-node (IB) interconnects. In practice, GPU Streaming Multiprocessors (SM) threads are used for both network message handling (e.g., filling QPs and WQEs) and data forwarding over NVLink, consuming computational resources. For example, during training, up to 20 of the SMs on the H800 GPU are allocated for communication-related operations, leaving fewer resources available for actual computation. To maximize throughput in online inference, we perform EP all-to-all communication entirely through NIC RDMA, avoiding SM resource contention and improving compute efficiency. This highlights the advantage of RDMA’s asynchronous communication model in overlapping computation and communication.

> **译**：虽然节点受限路由策略减少了通信带宽需求，但由于节点内（NVLink）和节点间（IB）互连之间的带宽差异，它使通信流水线内核的实现变得更加复杂。在实践中，GPU 流式多处理器（SM）线程既用于网络消息处理（例如填充 QP 和 WQE），又用于通过 NVLink 进行数据转发，从而消耗了计算资源。例如，在训练期间，H800 GPU 上多达 20 个 SM 被分配用于与通信相关的操作，留给实际计算的资源就减少了。为了在在线推理中最大化吞吐量，我们完全通过网卡 RDMA 执行 EP all-to-all 通信，避免了 SM 资源争用并提高了计算效率。这突显了 RDMA 异步通信模型在重叠计算与通信方面的优势。

The following are key tasks currently performed by SMs during EP communication, particularly for the combine stage’s reduce operations and data type conversions. Offloading these tasks to dedicated communication hardware could free up SMs for computation kernels, significantly improving overall efficiency:

> **译**：以下是目前流式专家并行（EP）通信期间由流处理器（SMs）执行的关键任务，特别是针对合并（combine）阶段的规约（reduce）操作和数据类型转换。将这些任务卸载到专用的通信硬件上，可以解放 SMs 用于计算核心，从而显著提升整体效率：

- •

Forwarding Data: Aggregating IB traffic destined for multiple GPUs within the same node between the IB and NVLink domains.

> **译**：转发数据：在 IB 和 NVLink 域之间聚合发往同一节点内多个 GPU 的 IB 流量。

- •

Data Transport: Moving data between RDMA buffers (registered GPU memory regions) and input/output buffers.

> **译**：数据传输：在 RDMA 缓冲区（已注册的 GPU 内存区域）与输入/输出缓冲区之间移动数据。

- •

Reduce Operations: Executing reduce operations required for EP all-to-allcombine communications.

> **译**：规约操作：执行 EP all-to-all 合并通信所需的规约操作。

- •

Managing Memory Layouts: Handling fine-grained memory layouts for chunked data transfers across the IB and NVLink domains.

> **译**：管理内存布局：处理跨 IB 和 NVLink 域的分块数据传输的细粒度内存布局。

- •

Data Type Cast: Converting data type before and after all-to-all communications.

> **译**：数据类型转换：在 all-to-all 通信前后进行数据类型转换。

#### 4.4.2. Suggestions:

To address these inefficiencies, we strongly recommend that future hardware should integrate intra-node (scale-up) and inter-node (scale-out) communication into a unified framework. By incorporating dedicated co-processors for network traffic management and seamless forwarding between NVLink and IB domains, such designs can reduce software complexity and maximize bandwidth utilization. For example, node-limited routing strategies employed in DeepSeek-V3 can be further optimized with hardware support for dynamic traffic deduplication.

> **译**：为了解决这些效率低下问题，我们强烈建议未来的硬件应将节点内（纵向扩展，scale-up）和节点间（横向扩展，scale-out）通信集成到一个统一的框架中。通过引入用于网络流量管理以及 NVLink 和 IB 域之间无缝转发的专用协处理器，此类设计可以降低软件复杂度并最大化带宽利用率。例如，DeepSeek-V3 中采用的节点受限路由策略可以通过对动态流量去重的硬件支持得到进一步优化。

We also recognize emerging interconnect protocols such as the Ultra Ethernet Consortium (UEC) (Consortium, 2023; Consortium, 2024), Ultra Accelerator Link (UALink) (CONSORTIUM, 2025), both of which are poised to drive advancements in scale-up and scale-out communication. More recently, Unified Bus (UB) (Liao et al., 2025) has introduced a novel approach to scale-up and scale-out convergence. Section 6 further explores several technical innovations proposed by UEC and UALink. However, in this section, our primary focus is on achieving scale-up and scale-out convergence at the programming framework level:

> **译**：我们还认识到新兴的互联协议，如超以太网联盟（UEC）（Consortium, 2023; Consortium, 2024）和超加速器链路（UALink）（CONSORTIUM, 2025），这两者都有望推动纵向扩展和横向扩展通信的进步。最近，统一总线（UB）（Liao 等人，2025）引入了一种纵向扩展与横向扩展融合的新方法。第 6 节进一步探讨了 UEC 和 UALink 提出的一些技术创新。然而，在本节中，我们的主要重点是在编程框架级别实现纵向扩展与横向扩展的融合：

- (1)

Unified Network Adapter: Design NICs (Network Interface Cards) or I/O Dies that are connected to unified scale-up and scale-out networks. These adapters should also support basic switch functionality, such as forwarding packets from the scale-out network to specific GPUs within the scale-up network. This could be achieved using a single LID (Local Identifier) or IP address with policy-based routing.

> **译**：统一网络适配器：设计连接到统一纵向扩展和横向扩展网络的网卡（NIC）或 I/O 芯粒（Dies）。这些适配器还应支持基本的交换机功能，例如将数据包从横向扩展网络转发到纵向扩展网络内的特定 GPU。这可以通过使用带有策略路由的单个 LID（本地标识符）或 IP 地址来实。

- (2)

Dedicated Communication Co-Processor: Introduce a dedicated co-processor or programmable component—such as an I/O die—for handling network traffic. This component should offload packet processing from GPU SMs, provide hardware-accelerated memory copy for efficient buffer management, and, crucially, accelerate memory load/store operations in a manner similar to TMA (Tensor Memory Accelerator), thereby saturating bandwidth with minimal resource consumption.

> **译**：专用通信协处理器：引入专用的协处理器或可编程组件（例如 I/O 芯粒）来处理网络流量。该组件应将数据包处理从 GPU SM 中卸载，提供硬件加速的内存拷贝以实现高效的缓冲区管理，并且至关重要地，以类似于张量内存加速器（TMA）的方式加速内存加载/存储操作，从而以最小的资源消耗饱合带宽。

- (3)

Flexible Forwarding, Broadcast and Reduce Mechanisms: Hardware should support flexible forwarding, broadcast operations (for EP dispatch), and reduce operations (for EP combine) across scale-up and scale-out networks—mirroring our current GPU SM-based implementation. This would not only improve effective bandwidth but also reduce the computational complexity of network-specific operations.

> **译**：灵活的转发、广播和规约机制：硬件应支持在纵向扩展和横向扩展网络之间进行灵活的转发、广播操作（用于 EP 分发）以及规约操作（用于 EP 合并）——这与我们当前基于 GPU SM 的实现相呼应。这不仅可以提高有效带宽，还可以降低网络特定操作的计算复杂度。

- (4)

Hardware Synchronization Primitives: Provide fine-grained hardware synchronization instructions to handle memory consistency issues or out-of-order packet arrivals at the hardware level. This would eliminate the need for software-based synchronization mechanisms like RDMA completion events, which introduce extra latency and increase programming complexity. Memory-semantic communication with an acquire/release mechanism is a promising implementation.

> **译**：硬件同步原语：提供细粒度的硬件同步指令，在硬件级别处理内存一致性问题或乱序数据包到达问题。这将消除对基于软件的同步机制（如引入额外延迟并增加编程复杂性的 RDMA 完成事件）的需求。带有 acquire/release 机制的具有内存语义的通信是一种很有前景的实现方式。

By implementing these recommendations, future hardware designs can significantly enhance the efficiency of large-scale distributed AI systems while simplifying software development.

> **译**：通过实现这些建议，未来的硬件设计可以显着增强大规模分布式 AI 系统的效率，同时简化软件开发。

### 4.5. Bandwidth Contention and Latency

#### 4.5.1. Limitations:

Besides, current hardware lacks the flexibility to dynamically allocate bandwidth between different types of traffic on NVLink and PCIe. For example, during inference, transferring KV cache data from CPU memory to GPU can consume tens of GB/s, saturating PCIe bandwidth. If the GPU simultaneously uses IB for EP communication, this contention between KV cache transfers and EP communication can degrade overall performance and cause latency spikes.

> **译**：此外，当前的硬件缺乏在 NVLink 和 PCIe 上的不同类型流量之间动态分配带宽的灵活性。例如，在推理期间，将 KV 缓存数据从 CPU 内存传输到 GPU 可以消耗数十 GB/s，从而饱合 PCIe 带宽。如果 GPU 同时使用 IB 进行 EP 通信，则 KV 缓存传输与 EP 通信之间的这种争用可能会降低整体性能并导致延迟尖峰。

Figure 3. Eight-plane two-layer fat-tree scale-out network: Each GPU and IB NIC pair belongs to one network plane. Cross-plane traffic must use another NIC and PCIe or NVLink for intra-node forwarding.Figure 4. Ideal Multi-Plane Network: Each NIC is equipped with multiple physical ports, each connected to a distinct network plane. A single queue pair (QP) can simultaneously utilize all available ports for transmitting and receiving packets, which necessitates native support for out-of-order placement within the NIC.

> **译**：图 3. 八平面双层胖树横向扩展网络：每个 GPU 和 IB 网卡对属于一个网络平面。跨平面流量必须使用另一个网卡以及 PCIe 或 NVLink 进行节点内转发。图 4. 理想的多平面网络：每个网卡配备多个物理端口，每个端口连接到不同的网络平面。单个队列对（QP）可以同时利用所有可用端口来传输和接收数据包，这就需要网卡对乱序放置提供原生支持。

#### 4.5.2. Suggestions:

- •

Dynamic NVLink/PCIe Traffic Prioritization: Hardware should support dynamic prioritization of traffic based on its type. For example, traffic related to EP, TP, and KV cache transfers should be assigned different priorities to maximize interconnect efficiency. For PCIe, exposing the traffic class (TC) to user-level programming would suffice.

> **译**：动态 NVLink/PCIe 流量优先级排序：硬件应支持根据流量类型对其进行动态优先级排序。例如，应为与 EP、TP 和 KV 缓存传输相关的流量分配不同的优先级，以最大化互联效率。对于 PCIe，将流量类别（TC）暴露给用户级编程就足够了。

- •

I/O Die Chiplet Integration: Integrating NICs directly into the I/O die and connecting them to the compute die in the same package, rather than through conventional PCIe, would substantially reduce communication latency and alleviate PCIe bandwidth contention.

> **译**：I/O 芯粒集成：将网卡直接集成到 I/O 芯粒中，并将它们连接到同一封装中的计算芯粒，而不是通过常规的 PCIe，这将大大减少通信延迟并缓解 PCIe 带宽争用。

- •

CPU–GPU Interconnects within the Scale-Up Domain: To further optimize intra-node communication, CPUs and GPUs should be interconnected using NVLink or similar dedicated high-bandwidth fabrics, rather than relying solely on PCIe. Similar to the benefits provided by integrating NICs into the I/O die, this approach can significantly improve scenarios such as offloading parameters or KV cache between GPU and CPU memory during training and inference.

> **译**：纵向扩展域内的 CPU-GPU 互联：为了进一步优化节点内通信，CPU 和 GPUs 应使用 NVLink 或类似的专用高带宽结构互联，而不是仅仅依赖 PCIe。类似于将网卡集成到 I/O 芯粒中所带来的好处，这种方法可以显著改善训练和推理期间在 GPU 和 CPU 内存之间卸载参数或 KV 缓存等场景。

## 5. Large Scale Network Driven Design

### 5.1. Network Co-Design: Multi-Plane Fat-Tree

During the training of DeepSeek-V3, we deployed a Multi-Plane Fat-Tree (MPFT) scale-out network, as shown in Figure 3. Each node is equipped with eight GPUs and eight IB NICs, with each GPU–NIC pair assigned to a distinct network plane. Additionally, each node has a 400 Gbps Ethernet RoCE NIC connected to a separate storage network plane for accessing the 3FS (DeepSeek-AI, 2025c) distributed file system. In the scale-out network, we used 64-port 400G IB switches, enabling the topology theoretically supports up to 16,384 GPUs while retaining the cost and latency advantages of a two-layer network. However, due to policy and regulatory constraints, just over two thousand GPUs were ultimately deployed.

> **译**：在 DeepSeek-V3 的训练期间，我们部署了一个多平面胖树（MPFT）横向扩展网络，如图 3 所示。每个节点配备了 8 个 GPU 和 8 个 IB 网卡，每个 GPU-网卡对被分配到一个不同的网络平面。此外，每个节点都有一个 400 Gbps 以太网 RoCE 网卡，连接到单独的存储网络平面，以访问 3FS（DeepSeek-AI, 2025c）分布式文件系统。在横向扩展网络中，我们使用了 64 端口 400G IB 交换机，使得该拓扑理论上支持多达 16,384 个 GPU，同时保留了双层网络的成本和延迟优势。然而，由于政策和监管限制，最终实际部署的 GPU 数量仅略超两千张。

Furthermore, due to the current limitations of IB ConnectX-7, our deployed MPFT network does not fully realize the envisioned architecture. Ideally, as depicted in Figure 4, each NIC would feature multiple physical ports, each connected to a separate network plane, yet collectively exposed as a single logical interface to the user through port bonding. From a user perspective, a single Queue Pair (QP) could seamlessly transmit and receive messages across all available ports, akin to packet spraying. As a consequence, packets originating from the same QP may traverse distinct network paths and arrive at the receiver out of order, thereby necessitating native support for out-of-order placement within the NIC to guarantee message consistency and preserve the correct ordering semantics. For example, InfiniBand ConnectX-8 natively supports four plane. It would be advantageous for future NICs to fully support advanced multi-plane capabilities, allowing two-tier fat-tree networks to scale effectively to much larger AI clusters. Overall, the multi-plane architecture offers significant advantages in fault isolation, robustness, load balancing, and large-scale system scalability.

> **译**：此外，由于当前 IB ConnectX-7 的限制，我们部署的 MPFT 网络未能完全实现预期的架构。理想情况下，如图 4 所示，每个网卡（NIC）应具备多个物理端口，每个端口连接到独立的网络平面，但通过端口绑定共同向用户呈现为单个逻辑接口。从用户的角度来看，单个队列对（QP）可以在所有可用端口无缝发送和接收消息，类似于数据包喷射（packet spraying）。因此，来自同一 QP 的数据包可能会经过不同的网络路径并乱序到达接收端，从而需要在网卡中原生支持乱序放置，以保证消息一致性并维持正确的排序语义。例如，InfiniBand ConnectX-8 原生支持四个平面。未来的网卡若能全面支持高级多平面功能，将使两层胖树网络能够高效扩展到规模大得多的 AI 集群。总体而言，多平面架构在故障隔离、鲁棒性、负载均衡以及大规模系统可扩展性方面具有显著优势。

#### 5.1.1. Advantages of Multi-Plane Fat-Tree Network

- •

Subset of Multi-Rail Fat-Tree (MRFT): The MPFT topology constitutes a specific subset of the broader MRFT architecture. As a result, existing optimizations developed by NVIDIA and NCCL for Multi-Rail networks can be seamlessly leveraged within Multi-Plane network deployments. Furthermore, NCCL’s support for PXN (Mandakolathur and Jeaugey, 2022) technology addresses the inherent challenge of inter-plane isolation, enabling efficient communication even when direct interconnectivity between planes is absent.

> **译**：多雷射胖树（MRFT）的子集：MPFT 拓扑构成了更广泛的 MRFT 架构的一个特定子集。因此，NVIDIA 和 NCCL 针对多雷射（Multi-Rail）网络开发的现有优化可以无缝应用于多平面网络部署中。此外，NCCL 对 PXN（Mandakolathur and Jeaugey, 2022）技术的支持解决了平面间隔离固有的挑战，即使在平面间缺乏直接互连的情况下也能实现高效通信。

- •

Cost Efficiency: As shown in Table 3, the multi-plane network enables over 10k endpoints using a two-layer fat-tree (FT2) topology, significantly reducing network costs compared to a three-layer fat tree (FT3). The cost per endpoint is even slightly more competitive than the cost-efficient Slim Fly (SF) topology (Blach et al., 2025).

> **译**：成本效益：如表 3 所示，多平面网络通过两层胖树（FT2）拓扑支持超过 10k 个端点，与三层胖树（FT3）相比显著降低了网络成本。每个端点的成本甚至比高性价比的 Slim Fly（SF）拓扑（Blach et al., 2025）更具竞争力。

- •

Traffic Isolation: Each plane operates independently, ensuring that congestion in one plane does not affect others. This isolation improves overall network stability and prevents cascading performance degradation.

> **译**：流量隔离：每个平面独立运行，确保一个平面的拥塞不会影响其他平面。这种隔离提高了整体网络稳定性，并防止了性能的级联退化。

- •

Latency Reduction: The two-layer topology achieves lower latency than three-layer fat trees, as demonstrated in our experiments. This makes it particularly suitable for latency-sensitive applications such as MoE-based training and inference.

> **译**：延迟降低：正如我们的实验所证明的那样，两层拓扑比三层胖树实现了更低的延迟。这使其非常适合基于 MoE 的训练和推理等对延迟敏感的应用。

- •

Robustness: As shown in Figure 4, multi-port NICs provide multiple uplinks, so single-port failures do not disrupt connectivity and rapid, transparent fault recovery is possible.

> **译**：鲁棒性：如图 4 所示，多端口网卡提供了多个上行链路，因此单端口故障不会中断连接，并且可以实现快速、透明的故障恢复。

Table 3. Network topology comparison. Cost estimates are derived from the methodology in the Slim Fly (SF) paper (Blach et al., 2025). DF denotes the canonical dragonfly topology (De Sensi et al., 2020; Kim et al., 2008; Rahman et al., 2019).

> **译**：表 3. 网络拓扑比较。成本估算衍生自 Slim Fly（SF）论文（Blach et al., 2025）中的方法。DF 表示典型的巨龙（dragonfly）拓扑（De Sensi et al., 2020; Kim et al., 2008; Rahman et al., 2019）。

 | Metric | FT2 | MPFT | FT3 | SF | DF

 | Endpoints | 2,048 | 16,384 | 65,536 | 32,928 | 261,632

 | Switches | 96 | 768 | 5,120 | 1,568 | 16,352

 | Links | 2,048 | 16,384 | 131,072 | 32,928 | 384,272

 | Cost [M$] | 9 | 72 | 491 | 146 | 1,522

 | Cost/Endpoint [k$] | 4.39 | 4.39 | 7.5 | 4.4 | 5.8

It is important to note that, due to current 400G NDR InfiniBand limitations, cross-plane communication requires intra-node forwarding, which introduces additional latency during inference. If future hardware can achieve scale-up and scale-out network convergence as discussed earlier, this latency can be significantly reduced, further enhancing the viability of multi-plane networks.

> **译**：需要指出的是，由于当前 400G NDR InfiniBand 的限制，跨平面通信需要节点内转发，这在推理过程中引入了额外的延迟。如果未来的硬件能够如前所述实现向上扩展（scale-up）与向外扩展（scale-out）网络的融合，这种延迟将显著减少，从而进一步增强多平面网络的可行性。

Figure 5. NCCL all-to-all performance from 32 to 128 GPUs for MRFT and MPFT networks.Figure 6. Latency comparison between MPFT and MRFT networks in NCCL all-to-all test under different message sizes, showing that their performance is nearly identical.

> **译**：图 5. 对于 MRFT 和 MPFT 网络，NCCL 在 32 到 128 个 GPU 上的 all-to-all 性能。图 6. 在不同消息大小下，MPFT 和 MRFT 网络在 NCCL all-to-all 测试中的延迟比较，表明它们的性能几乎完全一致。

#### 5.1.2. Performance Analysis

To verify the effectiveness of the Multi-Plane Network design, we conducted real-world experiments on our cluster, modifying the cluster’s network topology to compare the performance of the Multi-Plane Two-Layer Fat Tree (MPFT) and the Single-Plane Multi-Rail Fat Tree (MRFT). Below are the key findings from our experiments:

> **译**：为了验证多平面网络设计的有效性，我们在集群上进行了真实世界的实验，修改了集群的网络拓扑，以比较多平面两层胖树（MPFT）和单平面多雷射胖树（MRFT）的性能。以下是我们实验的关键发现：

1. All-to-All Communication and EP Scenarios: As illustrated in Figure 5, the all-to-all performance of the multi-plane network is very similar to that of the single-plane multi-rail network. This performance parity can be attributed to NCCL’s PXN (Mandakolathur and Jeaugey, 2022) mechanism, which optimizes traffic forwarding via NVLink in multi-rail topologies. The multi-plane topology also benefits from this mechanism. As shown in Figure 6, the results of all-to-all communication tests conducted on 16 GPUs reveal negligible differences in latency between the MPFT and MRFT topologies.

To evaluate MPFT’s performance of all-to-all communication in practical training scenarios, we tested the EP communication patterns commonly used during training. As shown in Figure 7, each GPU achieves a high bandwidth exceeding 40GB/s in a multi-plane network, providing reliable performance that meets the demands of training.

> **译**：为了评估 MPFT 在实际训练场景中的 all-to-all 通信性能，我们测试了训练期间常用的 EP 通信模式。如图 7 所示，在多平面网络中，每个 GPU 都达到了超过 40GB/s 的高带宽，提供了满足训练需求的可靠性能。

2. Training Throughput for DeepSeek-V3 Model: We also compare the training metrics of the DeepSeek-V3 model between MPFT and MRFT in Table 4. MFU (Model Flops Utilization) is calculated based on BF16 peak performance. Causal MFU only takes into account the flops of the lower triangle of the attention matrix (in line with FlashAttention(Dao et al., 2022; Dao, 2023)), while non-causal MFU includes the flops of the whole attention matrix (in line with Megatron (Korthikanti et al., 2023)). 1F, 1B, and 1W denote forward time, input backward time, and weight backward time, respectively. When training the V3 model on 2048 GPUs, the performance of MPFT is nearly identical to that of MRFT, with observed differences falling within normal fluctuations and measurement error.

### 5.2. Low Latency Networks

In our model inference, large-scale EP relies heavily on all-to-all communication, which is highly sensitive to both bandwidth and latency. Consider a typical scenario discussed in Section 2.3.2, with a network bandwidth of 50GB/s, the data transfer should ideally take approximately 120​μ​s120\penalty\ \mu\mathrm{s} . Therefore, the intrinsic network latencies on the order of microseconds can critically impact system performance, making their effects non-negligible.

> **译**：在我们的模型推理中，大规模 EP 严重依赖 all-to-all 通信，该通信对带宽和延迟都极为敏感。考虑第 2.3.2 节讨论的典型场景，在网络带宽为 50GB/s 的情况下，数据传输理想情况下应大约耗时 120 微秒。因此，微秒量级的固有网络延迟可能会对系统性能产生关键影响，使其影响不容忽视。

#### 5.2.1. IB or RoCE

Figure 7. DeepEP performance on MPFT: The EP dispatch and combine kernel communicates across 16 to 128 GPUs using all-to-all. Each GPU processes 4096 tokens. The observed throughput nearly saturates the 400Gps NIC bandwidth.Table 4. Training metric comparison between MPFT and MRFT networks.

> **译**：图 7. DeepEP 在 MPFT 上的性能：EP 分发（dispatch）和组合（combine）内核使用 all-to-all 在 16 到 128 个 GPU 之间进行通信。每个 GPU 处理 4096 个 Token。观测到的吞吐量几乎饱和了 400Gbps 网卡的带宽。表 4. MPFT 和 MRFT 网络之间的训练指标比较。

 | Metric | MPFT | MRFT

 | tokens/day (B) | 272.80 | 272.52

 | time/step (s) | 19.926 | 19.946

 | 1F (s) | 1.13 | 1.13

 | bubble (s) | 2.06 | 2.03

 | 1B (s) | 1.99 | 1.99

 | 1W (s) | 0.48 | 0.48

 | 1F1B (s) | 13.95 | 14.00

 | opt (s) | 0.29 | 0.31

 | TFLOPS (non-causal) | 432 | 432

 | TFLOPS (causal) | 385 | 385

 | MFU (non-causal) | 43.73% | 43.68%

 | MFU (causal) | 38.94% | 38.90%

As shown in Table 5, IB consistently achieves lower latency, making it the preferred choice for latency-sensitive workloads such as distributed training and inference. Although IB has superior latency performance compared to RDMA over Converged Ethernet (RoCE), it comes with certain limitations:

> **译**：如表 5 所示，IB 始终实现更低的延迟，使其成为分布式训练和推理等对延迟敏感的工作负载的首选。尽管与融合以太网 RDMA（RoCE）相比，IB 具有优越的延迟性能，但它也伴随着某些局限性：

- •

Cost: IB hardware is significantly more expensive than RoCE solutions, which limits its widespread adoption.

> **译**：成本：IB 硬件的价格明显高于 RoCE 解决方案，这限制了其广泛采用。

- •

Scalability: IB switches typically support only 64 ports per switch, compared to the 128 ports commonly found in RoCE switches. This restricts the scalability of IB-based clusters, particularly for large-scale deployments.

> **译**：可扩展性：与 RoCE 交换机中常见的 128 个端口相比，IB 交换机通常每个交换机仅支持 64 个端口。这限制了基于 IB 的集群的可扩展性，特别是对于大规模部署而言。

Table 5. CPU side end-to-end latency comparison between IB, RoCE, and intra-node NVLink for 64B data transmission.

> **译**：表 5. 针对 64B 数据传输，IB、RoCE 和节点内 NVLink 之间的 CPU 端端到端延迟比较。

 | Link Layer | Same Leaf | Cross Leaf

 | RoCE | 3.6us | 5.6us

 | InfiniBand | 2.8us | 3.7us

 | NVLink | 3.33us | -

#### 5.2.2. Recommendations for RoCE Improvements

While RoCE has the potential to be a cost-effective alternative to IB, its current limitations in latency and scalability prevent it from fully meeting the demands of large-scale AI systems. Below, we outline specific recommendations for improving RoCE:

> **译**：虽然 RoCE 有潜力成为 IB 的高性价比替代方案，但其当前在延迟和可扩展性方面的局限性阻碍了其完全满足大规模 AI 系统的需求。下面，我们概述了改进 RoCE 的具体建议：

- (1)

Specialized Low-Latency RoCE Switches: We recommend that Ethernet vendors develop RoCE switches specifically optimized for RDMA workloads by removing unnecessary Ethernet features. The Slingshot architecture (De Sensi et al., 2020) exemplifies how Ethernet-based designs can achieve latency performance comparable to IB. Similarly, recent innovations from Broadcom (Broadcom, 2025), including the AI Forwarding Header (AIFH) and upcoming low-latency Ethernet switches, demonstrate the feasibility of high-performance Ethernet fabrics tailored for AI. We are looking forward to continuing innovation in this direction.

> **译**：专用低延迟 RoCE 交换机：我们建议以太网厂商开发专门针对 RDMA 工作负载优化的 RoCE 交换机，移除不必要的以太网特性。Slingshot 架构（De Sensi et al., 2020）展示了基于以太网的设计如何实现与 IB 相当的延迟性能。同样，博通（Broadcom, 2025）近期的创新，包括 AI 转发报头（AIFH）和即将推出的低延迟以太网交换机，展示了量身定制的高性能以太网结构用于 AI 的可行性。我们期待在此方向上持续创新。

- (2)

Optimized Route Policy: As shown in Figure 8, the default Equal-Cost Multi-Path (ECMP) routing policy in RoCE struggles to distribute traffic efficiently across interconnects, leading to severe congestion performance degradation in NCCL collective communication tests. LLM training traffic, such as in DP (Data Parallelism), tends to lack randomness, causing multiple flows to converge on the same interconnect link. In contrast, Adaptive Routing (AR) (Geoffray and Hoefler, 2008) can significantly enhance network performance by dynamically spraying packets across multiple paths. While static routing—based on manually configured route tables—can avoid link conflicts for specific destinations, it lacks flexibility. For large-scale all-to-all communication, adaptive routing offers superior performance and scalability.

> **译**：优化的路由策略：如图 8 所示，RoCE 中默认的等价多路径（ECMP）路由策略难以在互连之间高效分发流量，导致在 NCCL 集合通信测试中出现严重的拥塞性能下降。LLM 训练流量（如在数据并行 DP 中）往往缺乏随机性，导致多个流汇聚到同一互连链路上。相比之下，自适应路由（AR）（Geoffray and Hoefler, 2008）可以通过在多条路径上动态喷射数据包来显著增强网络性能。虽然基于手动配置的路由表的静态路由可以避免特定目的地的链路冲突，但它缺乏灵活性。对于大规模 all-to-all 通信，自适应路由提供了更优异的性能和可扩展性。

- (3)

Improved Traffic Isolation or Congestion Control Mechanisms: Current RoCE switches support only a limited number of priority queues, which are insufficient for complex AI workloads involving concurrent communication patterns such as EP’s all-to-all and DP’s all-reduce. In such mixed workloads, all-to-all traffic can cause incast congestion due to bursty many-to-one transfers, potentially degrading overall network performance. To address incast’s influence on other traffic, one approach is to adopt virtual output queuing (VOQ), assigning a dedicated virtual queue to each QP to isolate traffic flows. Alternatively, more effective congestion control (CC) mechanisms such as RTT-based CC (RTTCC) or user-programmable CC (PCC) can be employed, enabling NIC–switch co-optimization to maintain low latency and high throughput under dynamic traffic conditions.

> **译**：改进的流量隔离或拥塞控制机制：当前的RoCE交换机仅支持有限数量的优先级队列，这不足以应对涉及并发通信模式（如EP的all-to-all和DP的all-reduce）的复杂AI工作负载。在此类混合工作负载中，all-to-all流量可能会由于突发的多对一传输而引发突发拥塞（incast congestion），从而潜在地降低整体网络性能。为了解决突发拥塞对其他流量的影响，一种方法是采用虚拟输出排队（VOQ），为每个QP分配专用的虚拟队列以隔离流量。或者，也可以采用更有效的拥塞控制（CC）机制，例如基于RTT的CC（RTTCC）或用户可编程CC（PCC），从而实现网卡与交换机的协同优化，在动态流量条件下维持低延迟和高吞吐量。

#### 5.2.3. InfiniBand GPUDirect Async (IBGDA)

We utilize IBGDA (NVIDIA, 2022; Agostini et al., 2018) to reduce latency in network communications. Traditionally, network communication involves the creation of a CPU proxy thread: once the GPU has prepared the data, it must notify the CPU proxy, which then populates the control information for the work request (WR) and signals the NIC via a doorbell mechanism to initiate data transmission. This process introduces additional communication overhead.

> **译**：我们利用IBGDA（NVIDIA, 2022；Agostini等人，2018）来降低网络通信延迟。传统上，网络通信需要创建一个CPU代理线程：一旦GPU准备好数据，它必须通知CPU代理，然后由代理填充工作请求（WR）的控制信息，并通过门铃（doorbell）机制向网卡发出信号以启动数据传输。这个过程引入了额外的通信开销。

IBGDA addresses this issue by allowing the GPU to directly fill the WR content and write to the RDMA doorbell MMIO address. By managing the entire control plane within the GPU, IBGDA eliminates the significant latency overhead associated with GPU-CPU communication. Moreover, when sending a large number of small packets, the control plane processor can easily become a bottleneck. Since GPUs have multiple parallel threads, the sender can leverage these threads to distribute the workload, thereby avoiding such bottlenecks. A range of works—including our DeepEP (Zhao et al., 2025b)—have leveraged IBGDA and reported substantial performance gains (Agostini et al., 2017; Chen et al., 2025; Zheng et al., 2025). We therefore advocate for such capabilities to be widely supported across accelerator devices.

> **译**：IBGDA通过允许GPU直接填充WR内容并写入RDMA门铃MMIO地址来解决这个问题。通过在GPU内部管理整个控制平面，IBGDA消除了与GPU-CPU通信相关的显著延迟开销。此外，在发送大量小数据包时，控制平面处理器很容易成为瓶颈。由于GPU具有多个并行线程，发送方可以利用这些线程来分摊工作负载，从而避免此类瓶颈。包括我们的DeepEP（Zhao等人，2025b）在内的一系列工作已经利用了IBGDA并报告了显著的性能提升（Agostini等人，2017；Chen等人，2025；Zheng等人，2025）。因此，我们倡导在各种加速器设备上广泛支持此类功能。

Figure 8. RoCE network bandwidth of AllGather and ReduceScatter communication primitives under different routing methods (ECMP, AR, Static Routing) and TP dimensions.

> **译**：图8：在不同的路由方法（ECMP、AR、静态路由）和TP维度下，AllGather和ReduceScatter通信原语的RoCE网络带宽。

## 6. Discussion and Insights for Future Hardware Architecture Design

Building on the previous sections, we summarize key architectural insights and outline future directions for hardware design tailored to large-scale AI workloads.

> **译**：基于前几节的内容，我们总结了关键的架构见解，并勾勒出针对大规模AI工作负载量身定制的硬件设计未来发展方向。

Section 2.3.2 highlighted the importance of large-scale scale-up networks for accelerating model inference. Section 3 discussed the necessity of efficient support for low-precision computation and communication. Section 4 explored the convergence of scale-up and scale-out architectures, along with several proposed enhancements. Section 5 focused on multi-plane network topologies and identified key improvements needed for Ethernet-based interconnects.

> **译**：第2.3.2节强调了大规模向上扩展（scale-up）网络对于加速模型推理的重要性。第3节讨论了对低精度计算和通信进行高效支持的必要性。第4节探讨了向上扩展和向外扩展（scale-out）架构的融合，以及提出的多项增强方案。第5节重点关注多平面网络拓扑，并确定了基于以太网的互连所需的关键改进。

Together, these sections identify hardware limitations in concrete application contexts and offer corresponding suggestions. Building on that foundation, this section expands the discussion to broader considerations and proposes forward-looking directions for future hardware architecture design.

> **译**：这些节共同指出了具体应用背景下的硬件局限性，并提出了相应的建议。在此基础之上，本节将讨论扩展到更广泛的考量，并为未来的硬件架构设计提出前瞻性的方向。

### 6.1. Robustness Challenges

#### 6.1.1. Limitations:

- •

Interconnect Failures: High-performance interconnects (e.g., IB and NVLink) are prone to intermittent disconnections, which can disrupt node-to-node communication. This is especially harmful in communication-heavy workloads like EP, where even brief interruptions may lead to significant performance drops or job failures.

> **译**：互连故障：高性能互连（如IB和NVLink）容易出现间歇性断开连接，这会中断节点之间的通信。这在像EP这样通信密集的工作负载中尤其有害，因为即使是短暂的中断也可能导致显著的性能下降或任务失败。

- •

Single Hardware Failures: Node crashes, GPU failures, or ECC (Error-Correcting Code) memory errors can compromise long-running training jobs, often requiring costly restarts. The impact of such failures escalates in large-scale deployments, where the probability of a single-point failure increases proportionally with system size.

> **译**：单硬件故障：节点崩溃、GPU故障或ECC（纠错码）内存错误可能会危及长期运行的训练任务，通常需要付出昂贵的重启代价。此类故障的影响在大规模部署中会进一步升级，因为单点故障的概率随着系统规模的扩大而成比例增加。

- •

Silent Data Corruption: Errors undetected by ECC mechanisms, such as multi-bit memory flips or computational inaccuracies, pose a significant risk to model quality. These errors are particularly insidious in long-running tasks, as they can propagate undetected and corrupt downstream computations. Current mitigation strategies rely on application-level heuristics, which are insufficient for ensuring system-wide robustness.

> **译**：静默数据损坏：ECC机制无法检测到的错误（如多bit内存翻转或计算不准确）对模型质量构成了重大风险。这些错误在长时间运行的任务中尤其具有隐蔽性，因为它们可能会在未被察觉的情况下传播并破坏下游计算。当前的缓解策略依赖于应用级启发式方法，这对于确保系统级鲁棒性而言是远远不够的。

#### 6.1.2. Suggestions for Advanced Error Detection and Correction

To mitigate risks associated with silent corruption, hardware must incorporate advanced error detection mechanisms beyond traditional ECC. Techniques such as checksum-based validation or hardware-accelerated redundancy checks can provide higher reliability for large-scale deployments.

> **译**：为了减轻与静默损坏相关的风险，硬件必须纳入超越传统ECC的高级错误检测机制。诸如基于校验和的验证或硬件加速的冗余检查等技术，可以为大规模部署提供更高的可靠性。

Furthermore, hardware vendors should deliver comprehensive diagnostic toolkits to end users, empowering them to rigorously verify the integrity of their systems and proactively identify any latent silent data corruption. Such toolkits, when embedded as part of the standard hardware package, foster transparency and enable continuous validation throughout the operational lifecycle, thereby bolstering overall system trustworthiness.

> **译**：此外，硬件厂商应向终端用户提供全面的诊断工具包，使他们能够严格验证其系统的完整性，并主动识别任何潜在的静默数据损坏。此类工具包若作为标准硬件包的一部分进行内嵌，将促进透明度并在整个运行生命周期内实现持续验证，从而增强整体系统的可信度。

### 6.2. CPU Bottlenecks and Interconnects

While accelerator design often takes center stage, CPUs remain essential for coordinating computation, managing I/O, and sustaining system throughput. However, current architectures face several critical bottlenecks:

> **译**：虽然加速器设计往往占据中心地位，但CPU对于协调计算、管理I/O以及维持系统吞吐量仍然至关重要。然而，当前的架构面临几个关键瓶颈：

First, as discussed in Section 4.5, the PCIe interface between CPUs and GPUs often becomes a bandwidth bottleneck, particularly during large-scale parameter, gradient, or KV cache transfers. To mitigate this, future systems should adopt direct CPU–GPU interconnects—such as NVLink or Infinity Fabric—or integrate both CPUs and GPUs into the scale-up domain, thereby eliminating intra-node bottlenecks.

> **译**：首先，正如第4.5节所讨论的，CPU与GPU之间的PCIe接口通常会成为带宽瓶颈，特别是在大规模参数、梯度或KV缓存传输期间。为了缓解这一问题，未来的系统应采用直接的CPU-GPU互连（如NVLink或Infinity Fabric），或者将CPU和GPU集成到向上扩展域中，从而消除节点内瓶颈。

In addition to PCIe limitations, sustaining such high data transfer rates also requires exceptionally high memory bandwidth. For example, saturating 160 lanes of PCIe 5.0 demands over 640 GB/s per node, translating to a memory bandwidth requirement of approximately 1 TB/s per node—posing a significant challenge for conventional DRAM architectures.

> **译**：除了PCIe的局限性之外，维持如此高的数据传输速率还需要极高的内存带宽。例如，饱和160条PCIe 5.0通道需要每节点超过640 GB/s的带宽，这转化为每节点约1 TB/s的内存带宽需求——这对常规DRAM架构构成了重大挑战。

Lastly, latency-sensitive tasks such as kernel launches and network processing demand high single-core CPU performance, typically requiring base frequencies above 4 GHz. Furthermore, modern AI workloads require sufficient CPU cores per GPU to prevent control-side bottlenecks. For chiplet-based architectures, additional cores are needed to support cache-aware workload partitioning and isolation.

> **译**：最后，对延迟敏感的任务（如内核启动和网络处理）需要极高的单核CPU性能，通常要求基础频率超过4 GHz.此外，现代AI workloads（现代AI工作负载）需要每个GPU配备足够多的CPU cores（CPU核心），以防止控制端出现瓶颈。对于基于小芯片（chiplet）的架构，则需要更多的核心来支持感知缓存的工作负载划分与隔离。

### 6.3. Toward Intelligent Networks for AI

To meet the demands of latency-sensitive workloads, future interconnects must prioritize both low latency and intelligent networks:

> **译**：为了满足延迟敏感型工作负载的需求，未来的互连必须优先考虑低延迟和智能网络：

- •

Co-Packaged Optics: Incorporating silicon photonics enables scalable higher bandwidth scalability and enhanced energy efficiency, both are critical for large-scale distributed systems.

> **译**：共封装光学（Co-Packaged Optics）：引入硅光子学技术可实现更高的带宽可扩展性和更高的能效，这两者对于大规模分布式系统都至关重要。

- •

Lossless Network: Credit-Based Flow Control (CBFC) mechanisms ensures lossless data transmission, yet naively triggering flow control can induce severe head-of-line blocking. Therefore, it is imperative to deploy advanced, endpoint-driven congestion control (CC) algorithms that proactively regulate injection rates and avert pathological congestion scenarios.

> **译**：无损网络：基于信用的流量控制（CBFC）机制确保了无损数据传输，然而盲目触发流量控制可能会引发严重的队头阻塞。因此，部署先进的、以端点驱动的拥塞控制（CC）算法至关重要，这些算法能够主动调节注入速率并避免病态的拥塞场景。

- •

Adaptive Routing: As underscored in Section 5.2.2, future network should standardize the adoption of dynamic routing schemes—such as packet spraying and congestion-aware path selection—that continuously monitor real-time network conditions and intelligently redistribute traffic. These adaptive strategies are particularly effective in alleviating hotspots and mitigating bottlenecks during collective communication workloads, including all-to-all and reduce-scatter operations.

> **译**：自适应路由：正如第5.2.2节所强调的，未来的网络应标准统一条约，采用动态路由方案——如数据包喷洒（packet spraying）和感知拥塞的路径选择——以持续监控实时网络状态并智能重新分配流量。这些自适应策略在缓解热点、减轻包括all-to-all和reduce-scatter操作在内的集合通信工作负载期间的瓶颈方面特别有效。

- •

Efficient Fault-Tolerant Protocols: Robustness against failures can be significantly enhanced through the deployment of self-healing protocols, redundant ports, and rapid failover techniques. For instance, link-layer retry mechanisms and selective retransmission protocols prove indispensable in scaling reliability across large networks, minimizing downtime and ensuring seamless operation despite intermittent failures.

> **译**：高效的容错协议：通过部署自愈协议、冗余端口和快速故障转移技术，可以显著增强抗故障能力。例如，链路层重传机制和选择性重传协议在扩展大型网络的可靠性方面不可或缺，它们能够最大程度地减少停机时间，并确保在发生间歇性故障时依然能够无缝运行。

- •

Dynamic Resource Management: To handle mixed workloads effectively, future hardware should enable dynamic bandwidth allocation and traffic prioritization. For example, inference tasks should be isolated from training traffic in unified clusters, ensuring responsiveness for latency-sensitive applications.

> **译**：动态资源管理：为了有效处理混合工作负载，未来的硬件应支持动态带宽分配和流量优先级划分。例如，在统一集群中，推理任务应与训练流量隔离，从而确保延迟敏感型应用的响应能力。

### 6.4. Discussion on Memory-Semantic Communication and Ordering Issue

Inter-node communication using load/store memory semantics is efficient and programmer-friendly, but current implementations are hampered by memory ordering challenges. For example, after writing data, the sender must issue an explicit memory barrier (fence) before updating a flag to notify the receiver, ensuring data consistency. This strict ordering introduces additional round-trip time (RTT) latency and can stall the issuing thread, impeding inflight stores and reducing throughput. Similar out-of-order synchronization issues arise in message-semantic RDMA; for instance, performing RDMA atomic add operations with packet spraying after regular RDMA writes on InfiniBand or NVIDIA BlueField-3 can incur additional RTT latency.

> **译**：使用加载/存储（load/store）内存语义的节点间通信既高效又对程序员友好，但当前的实现受到内存排序挑战的困扰。例如，发送方在写入数据后，必须在更新标志以通知接收方之前显式发出内存屏障（fence），以确保数据一致性。这种严格的排序引入了额外的往返时间（RTT）延迟，并且可能会阻塞发出的线程，阻碍正在进行中的存储操作并降低吞吐量。类似的出色（乱序）同步问题也出现在消息语义的 RDMA 中；例如，在 InfiniBand 或 NVIDIA BlueField-3 上执行带有数据包喷射（packet spraying）的 RDMA 原子加法操作时，可能会产生额外的 RTT 延迟。

To address these, we advocate for hardware support that offers built-in ordering guarantees for memory-semantic communication. Such consistency should be enforced both at the programming level (e.g., via acquire/release semantics) and by hardware at the receiver, enabling in-order delivery without added overhead.

> **译**：为了解决这些问题，我们主张提供为内存语义通信提供内置排序保证的硬件支持。这种一致性应该在编程级别（例如通过 acquire/release 语义）以及由接收端的硬件强制执行，从而在不增加额外开销的情况下实现有序交付。

Several approaches are possible. For example, the receiver can buffer atomic messages and use packet sequence numbers (PSN) to ensure in-order processing; this method is straightforward and effective for maintaining correctness. Alternatively, a region-based acquire/release (RAR) mechanism is particularly attractive, as it enables true acquire/release semantics for remote memory access and offers greater flexibility for a range of workloads. In this approach, the receiver hardware maintains lightweight metadata—such as bitmaps or region-based counters—to track the state of memory regions. Acquire and release operations are scoped to specific address ranges, enabling efficient, hardware-enforced ordering without explicit sender-side fences. Notably, both approaches are amenable to implementation on the NIC or I/O die and are applicable to both memory-semantic and message-semantic RDMA primitives, thereby broadening their practical utility.

> **译**：几种方法都是可行的。例如，接收方可以缓冲原子消息并使用数据包序列号（PSN）来确保按顺序处理；这种方法对于保持正确性而言直观且有效。或者，基于区域的获取/释放（RAR）机制尤其具有吸引力，因为它能够为远程内存访问实现真正的 acquire/release 语义，并为各种工作负载提供更大的灵活性。在这种方法中，接收方硬件维护轻量级元数据（如位图或基于区域的计数器）来跟踪内存区域的状态。获取和释放操作的作用域限定于特定的地址范围，从而实现高效的、硬件强制的排序，而无需显式的发送端屏障。值得注意的是，这两种方法都适合在网卡（NIC）或 I/O 晶圆上实现，并且适用于内存语义和消息语义的 RDMA 原语，从而拓宽了它们的实际效用。

### 6.5. In-Network Computation and Compression

EP involves two critical all-to-all stages—dispatch and combine—that present significant opportunities for in-network optimization. The dispatch stage resembles a small-scale multicast operation, where a single message must be forwarded to multiple target devices. A hardware-level protocol enabling automatic packet replication and forwarding to multiple destinations could drastically reduce communication overhead and improve efficiency.

> **译**：专家混合（EP）涉及两个关键的全对全（all-to-all）阶段——分发（dispatch）和组合（combine），这为网络内优化提供了重要机遇。分发阶段类似于小规模多播操作，其中单个消息必须转发到多个目标设备。启用自动数据包复制并转发到多个目的地的硬件级协议可以大幅降低通信开销并提高效率。

The combine stage, acting as a small-scale reduction operation, could benefit from in-network aggregation techniques. However, due to the small reduction scope and imbalanced workload in EP combine, implementing in-network aggregation in a flexible manner is challenging.

> **译**：组合阶段作为小规模归约（reduction）操作，可以受益于网络内聚合技术。然而，由于 EP 组合中的归约范围较小且工作负载不均衡，以灵活的方式实现网络内聚合具有挑战性。

Moreover, as highlighted in Section 3.2, LogFMT enables low-precision token transmission with minimal impact on model performance. Incorporating LogFMT natively within network hardware could further optimize communication by increasing entropy density and reducing bandwidth usage. Hardware-accelerated compression and decompression would allow seamless integration of LogFMT into distributed systems, enhancing overall throughput.

> **译**：此外，正如第 3.2 节所强调的那样，LogFMT 能够在对模型性能影响极小的情况下实现低精度词元传输。在网络硬件中原生集成 LogFMT 可以通过增加熵密度和减少带宽使用来进一步优化通信。硬件加速的压缩和解压缩将允许把 LogFMT 无缝集成到分布式系统中，从而提高整体吞吐量。

### 6.6. Memory-Centric Innovations

#### 6.6.1. Limitations of Memory Bandwidth

The exponential growth in model sizes has outpaced advancements in high-bandwidth memory (HBM) technology. This disparity creates a memory bottleneck, particularly in attention-heavy architectures like Transformers.

> **译**：模型规模呈指数级增长的速度已经超过了高带宽内存（HBM）技术的发展步伐。这种差距造成了内存瓶颈，在 Transformer 等注意力密集的架构中尤其明显。

#### 6.6.2. Suggestions:

- •

DRAM-Stacked Accelerators: Leveraging advanced 3D stacking technologies, DRAM dies can be vertically integrated atop a logic die, thereby enabling exceptionally high memory bandwidth, ultra-low latency, and a practical memory capacity (though stack-limited). This architectural paradigm proves remarkably advantageous for ultra-fast inference in MoE models, where memory throughput is a critical bottleneck. Architectures such as SeDRAM(Wang et al., 2023) exemplify the potential of this approach, delivering unprecedented performance for memory-bound workloads.

> **译**：DRAM 堆叠加速器：利用先进的 3D 堆叠技术，DRAM 晶圆可以垂直集成在逻辑晶圆之上，从而实现极高的内存带宽、超低延迟以及实用的内存容量（尽管受限于堆叠高度）。对于内存吞吐量是关键瓶颈的 MoE 模型而言，这种架构范式被证明具有显着的优势。诸如 SeDRAM（Wang 等人，2023 年）之类的架构体现了这种方法的潜力，为受内存限制的工作负载提供了空前的性能。

- •

System-on-Wafer (SoW): Wafer-scale integration (Lie, 2022) can maximize computational density and memory bandwidth, addressing the needs of ultra-large-scale models.

> **译**：晶圆级系统（SoW）：晶圆级集成（Lie，2022 年）可以最大限度地提高计算密度和内存带宽，从而满足超大规模模型的需求。

## 7. Conclusion

DeepSeek-V3 exemplifies the transformative potential of hardware-software co-design in advancing the scalability, efficiency, and robustness of large-scale AI systems. By addressing the limitations of current hardware architectures and proposing actionable recommendations, this paper provides a roadmap for the next generation of AI-optimized hardware. These innovations will be critical as AI workloads continue to grow in complexity and scale, driving the future of intelligent systems.

> **译**：DeepSeek-V3 展现了软硬件协同设计在推进大规模 AI 系统的可扩展性、效率和鲁棒性方面的变革潜力。通过解决当前硬件架构的局限性并提出切实可行的建议，本文为下一代 AI 优化硬件提供了路线图。随着 AI 工作负载在复杂性和规模上不断增长，这些创新对于驱动智能系统的未来至关重要。

## References

- Agostini et al. (2018)E. Agostini, D. Rossetti, and S. PotluriGPUDirect async: exploring gpu synchronous communication techniques for infiniband clusters. Journal of Parallel and Distributed Computing114, pp. 28–45. External Links: Document, ISSN 0743-7315, LinkCited by: §5.2.3.
- Agostini et al. (2017)E. Agostini, D. Rossetti, and S. PotluriOffloading communication control logic in gpu accelerated applications. In 2017 17th IEEE/ACM International Symposium on Cluster, Cloud and Grid Computing (CCGRID), Vol. , pp. 248–257. External Links: DocumentCited by: §5.2.3.
- AI@Meta (2024a)AI@MetaLlama 3 model card. External Links: LinkCited by: §1.1.
- AI@Meta (2024b)AI@MetaLlama 3.1 model card. External Links: LinkCited by: §2.1.2.
- Ainslie et al. (2023)J. Ainslie, J. Lee-Thorp, M. de Jong, Y. Zemlyanskiy, F. Lebrón, and S. SanghaiGQA: training generalized multi-query transformer models from multi-head checkpoints. arXiv preprint arXiv:2305.13245. Cited by: 1st item.
- AMD (2025)AMDAMD ryzen ai max+ pro 395: designed to power a new generation of compact copilot+ pc workstations. External Links: LinkCited by: §2.2.2.
- An et al. (2024)W. An, X. Bi, G. Chen, S. Chen, C. Deng, H. Ding, K. Dong, Q. Du, W. Gao, K. Guan, J. Guo, Y. Guo, Z. Fu, Y. He, P. Huang, J. Li, W. Liang, X. Liu, X. Liu, Y. Liu, Y. Liu, S. Lu, X. Lu, X. Nie, T. Pei, J. Qiu, H. Qu, Z. Ren, Z. Sha, X. Su, X. Sun, Y. Tan, M. Tang, S. Wang, Y. Wang, Y. Wang, Z. Xie, Y. Xiong, Y. Xu, S. Ye, S. Yu, Y. Zha, L. Zhang, H. Zhang, M. Zhang, W. Zhang, Y. Zhang, C. Zhao, Y. Zhao, S. Zhou, S. Zhou, and Y. ZouFire-flyer ai-hpc: a cost-effective software-hardware co-design for deep learning. In SC24: International Conference for High Performance Computing, Networking, Storage and Analysis, Vol. , pp. 1–23. External Links: DocumentCited by: §1.1.
- Anthropic (2024)AnthropicClaude 3.5 sonnet. External Links: LinkCited by: §1.1.
- Anthropic (2025)AnthropicClaude 3.7 sonnet and claude code. External Links: LinkCited by: §1.1, §2.3.4.
- Apple (2024)AppleApple introduces m4 pro and m4 max. External Links: LinkCited by: §2.2.2.
- Beltagy et al. (2020)I. Beltagy, M. E. Peters, and A. CohanLongformer: the long-document transformer. arXiv:2004.05150. Cited by: 2nd item.
- Blach et al. (2025)N. Blach, M. Besta, D. De Sensi, J. Domke, H. Harake, S. Li, P. Iff, M. Konieczny, K. Lakhotia, A. Kubicek, M. Ferrari, F. Petrini, and T. HoeflerA high-performance design, implementation, deployment, and evaluation of the slim fly network. In Proceedings of the 21st USENIX Symposium on Networked Systems Design and Implementation, NSDI’24, USA. External Links: ISBN 978-1-939133-39-7Cited by: 2nd item, Table 3.
- Broadcom (2025)BroadcomScale up ethernet framework. External Links: LinkCited by: item 1.
- Cai et al. (2024)T. Cai, Y. Li, Z. Geng, H. Peng, J. D. Lee, D. Chen, and T. DaoMedusa: simple LLM inference acceleration framework with multiple decoding heads. In Forty-first International Conference on Machine Learning, ICML 2024, Vienna, Austria, July 21-27, 2024, External Links: LinkCited by: §2.3.3.
- Chen et al. (2025)S. Chen, W. Xiao, Y. Lin, M. Zhang, Y. Shan, J. Jiang, K. Chen, and Y. WuEfficient heterogeneous large language model decoding with model-attention disaggregation. External Links: 2405.01814, LinkCited by: §5.2.3.
- CONSORTIUM (2025)U. A. L. CONSORTIUMIntroducing ualink 200g 1.0 specification. External Links: LinkCited by: §4.4.2.
- Consortium (2023)U. E. ConsortiumOverview of and motivation for the forthcoming ultra ethernet consortium specification. External Links: LinkCited by: §4.4.2.
- Consortium (2024)U. E. ConsortiumUEC progresses towards v1.0 set of specifications. External Links: LinkCited by: §4.4.2.
- Dao et al. (2022)T. Dao, D. Y. Fu, S. Ermon, A. Rudra, and C. RéFlashAttention: fast and memory-efficient exact attention with IO-awareness. In Advances in Neural Information Processing Systems, Cited by: §5.1.2.
- Dao and Gu (2024)T. Dao and A. GuTransformers are ssms: generalized models and efficient algorithms through structured state space duality. In Proceedings of the 41st International Conference on Machine Learning, ICML’24. Cited by: §2.1.3.
- Dao (2023)T. DaoFlashAttention-2: faster attention with better parallelism and work partitioning. Cited by: §5.1.2.
- De Sensi et al. (2020)D. De Sensi, S. Di Girolamo, K. H. McMahon, D. Roweth, and T. HoeflerAn in-depth analysis of the slingshot interconnect. In SC20: International Conference for High Performance Computing, Networking, Storage and Analysis, Vol. , pp. 1–14. External Links: DocumentCited by: item 1, Table 3.
- DeepSeek-AI (2024a)DeepSeek-AIDeepSeek LLM: scaling open-source language models with longtermism. CoRRabs/2401.02954. External Links: LinkCited by: §1.1.
- DeepSeek-AI (2024b)DeepSeek-AIDeepSeek-coder-v2: breaking the barrier of closed-source models in code intelligence. CoRRabs/2406.11931. External Links: LinkCited by: §1.1.
- DeepSeek-AI (2024c)DeepSeek-AIDeepSeek-v2: A strong, economical, and efficient mixture-of-experts language model. CoRRabs/2405.04434. External Links: LinkCited by: §1.1, §2.1.2, §2.
- DeepSeek-AI (2024d)DeepSeek-AIDeepSeek-v3 technical report. External Links: 2412.19437, LinkCited by: §1.1, §1.1, §1.1, §1.2, §3.1, 2nd item.
- DeepSeek-AI (2024e)DeepSeek-AIDeepSeekMoE: towards ultimate expert specialization in mixture-of-experts language models. CoRRabs/2401.06066. External Links: LinkCited by: §2.
- DeepSeek-AI (2025a)DeepSeek-AIDeepSeek-r1: incentivizing reasoning capability in llms via reinforcement learning. External Links: 2501.12948, LinkCited by: §1.1, §1.1, §2.3.4.
- DeepSeek-AI (2025b)DeepSeek-AIDualPipe: a bidirectional pipeline parallelism algorithm for computation-communication overlap in v3/r1 training.. GitHub. Note: https://github.com/deepseek-ai/dualpipeCited by: 2nd item.
- DeepSeek-AI (2025c)DeepSeek-AIFire-flyer file system. External Links: LinkCited by: §5.1.
- DeepSeek-AI (2025d)DeepSeek-AIProfiling data in deepseek infra. External Links: LinkCited by: §2.3.1.
- Frantar et al. (2022)E. Frantar, S. Ashkboos, T. Hoefler, and D. AlistarhGptq: accurate post-training quantization for generative pre-trained transformers. arXiv preprint arXiv:2210.17323. Cited by: §3.1.
- Gangidi et al. (2024)A. Gangidi, R. Miao, S. Zheng, S. J. Bondu, G. Goes, H. Morsy, R. Puri, M. Riftadi, A. J. Shetty, J. Yang, S. Zhang, M. J. Fernandez, S. Gandham, and H. ZengRDMA over ethernet for distributed training at meta scale. In Proceedings of the ACM SIGCOMM 2024 Conference, ACM SIGCOMM ’24, New York, NY, USA, pp. 57–70. External Links: Document, ISBN 9798400706141, LinkCited by: §1.1.
- Geoffray and Hoefler (2008)P. Geoffray and T. HoeflerAdaptive routing strategies for modern high performance networks. In 2008 16th IEEE Symposium on High Performance Interconnects, Vol. , pp. 165–172. External Links: DocumentCited by: item 2.
- Gholami et al. (2024)A. Gholami, Z. Yao, S. Kim, C. Hooper, M. W. Mahoney, and K. Keutzer AI and Memory Wall . IEEE Micro44 (03), pp. 33–39. External Links: Document, ISSN 1937-4143, LinkCited by: §2.1.
- Gloeckle et al. (2024)F. Gloeckle, B. Y. Idrissi, B. Rozière, D. Lopez-Paz, and G. SynnaeveBetter & faster large language models via multi-token prediction. In Forty-first International Conference on Machine Learning, ICML 2024, Vienna, Austria, July 21-27, 2024, External Links: LinkCited by: §2.3.3.
- Google (2024)GoogleIntroducing gemini 2.0: our new ai model for the agentic era. External Links: LinkCited by: §1.1.
- Google (2025)GoogleGemini 2.5: our most intelligent ai model. External Links: LinkCited by: §1.1, §2.3.4.
- group and Approaching.AI (2025)M. group and Approaching.AIA flexible framework for experiencing cutting-edge llm inference optimizations. External Links: LinkCited by: §2.2.2.
- Hooper et al. (2024)C. Hooper, S. Kim, H. Mohammadzadeh, M. W. Mahoney, Y. S. Shao, K. Keutzer, and A. GholamiKVQuant: towards 10 million context length llm inference with kv cache quantization. arXiv preprint arXiv:2401.18079. Cited by: 3rd item.
- Jiang et al. (2023)A. Q. Jiang, A. Sablayrolles, A. Mensch, C. Bamford, D. S. Chaplot, D. d. l. Casas, F. Bressand, G. Lengyel, G. Lample, L. Saulnier, et al.Mistral 7b. arXiv preprint arXiv:2310.06825. Cited by: §1.1.
- Jiang et al. (2024)Z. Jiang, H. Lin, Y. Zhong, Q. Huang, Y. Chen, Z. Zhang, Y. Peng, X. Li, C. Xie, S. Nong, Y. Jia, S. He, H. Chen, Z. Bai, Q. Hou, S. Yan, D. Zhou, Y. Sheng, Z. Jiang, H. Xu, H. Wei, Z. Zhang, P. Nie, L. Zou, S. Zhao, L. Xiang, Z. Liu, Z. Li, X. Jia, J. Ye, X. Jin, and X. LiuMegaScale: Scaling Large Language Model Training to More Than 10,000 GPUs. arXiv (en). Note: arXiv:2402.15627 [cs]External Links: LinkCited by: §1.1.
- Jouppi et al. (2023)N. Jouppi, G. Kurian, S. Li, P. Ma, R. Nagarajan, L. Nai, N. Patil, S. Subramanian, A. Swing, B. Towles, C. Young, X. Zhou, Z. Zhou, and D. A. PattersonTPU v4: an optically reconfigurable supercomputer for machine learning with hardware support for embeddings. In Proceedings of the 50th Annual International Symposium on Computer Architecture, ISCA ’23, New York, NY, USA. External Links: Document, ISBN 9798400700958, LinkCited by: §1.1.
- Kang et al. (2024)H. Kang, Q. Zhang, S. Kundu, G. Jeong, Z. Liu, T. Krishna, and T. ZhaoGEAR: an efficient kv cache compression recipe for near-lossless generative inference of llm. External Links: 2403.05527Cited by: 3rd item.
- Kaplan et al. (2020)J. Kaplan, S. McCandlish, T. Henighan, T. B. Brown, B. Chess, R. Child, S. Gray, A. Radford, J. Wu, and D. AmodeiScaling laws for neural language models. CoRRabs/2001.08361. External Links: 2001.08361, LinkCited by: §1.1.
- Kim et al. (2008)J. Kim, W. J. Dally, S. Scott, and D. AbtsTechnology-driven, highly-scalable dragonfly topology. In 2008 International Symposium on Computer Architecture, Vol. , pp. 77–88. External Links: DocumentCited by: Table 3.
- Korthikanti et al. (2023)V. A. Korthikanti, J. Casper, S. Lym, L. McAfee, M. Andersch, M. Shoeybi, and B. CatanzaroReducing activation recomputation in large transformer models. Proceedings of Machine Learning and Systems5. Cited by: §5.1.2.
- Li et al. (2024)Y. Li, F. Wei, C. Zhang, and H. ZhangEAGLE: speculative sampling requires rethinking feature uncertainty. In Forty-first International Conference on Machine Learning, ICML 2024, Vienna, Austria, July 21-27, 2024, External Links: LinkCited by: §2.3.3.
- Liao et al. (2025)H. Liao, B. Liu, X. Chen, Z. Guo, C. Cheng, J. Wang, X. Chen, P. Dong, R. Meng, W. Liu, Z. Zhou, Z. Zhang, Y. Gai, C. Qian, Y. Xiong, Z. Cheng, J. Xia, Y. Ma, X. Chen, W. Du, S. Xiao, C. Li, Y. Qin, L. Xiong, Z. Yu, L. Chen, L. Chen, B. Wang, P. Wu, J. Gao, X. Li, J. He, S. Yan, and B. McCollUB-mesh: a hierarchically localized nd-fullmesh datacenter network architecture. External Links: 2503.20377, LinkCited by: §4.4.2.
- Lie (2022)S. LieCerebras architecture deep dive: first look inside the hw/sw co-design for deep learning : cerebras systems. In 2022 IEEE Hot Chips 34 Symposium (HCS), Vol. , pp. 1–34. External Links: DocumentCited by: 2nd item.
- Lin et al. (2024)J. Lin, J. Tang, H. Tang, S. Yang, W. Chen, W. Wang, G. Xiao, X. Dang, C. Gan, and S. HanAWQ: activation-aware weight quantization for llm compression and acceleration. In MLSys, Cited by: §3.1.
- Liu et al. (2024)Z. Liu, J. Yuan, H. Jin, S. Zhong, Z. Xu, V. Braverman, B. Chen, and X. HuKIVI: a tuning-free asymmetric 2bit quantization for kv cache. arXiv preprint arXiv:2402.02750. Cited by: 3rd item.
- Luo et al. (2025)J. Luo, W. Zhang, Y. Yuan, Y. Zhao, J. Yang, Y. Gu, B. Wu, B. Chen, Z. Qiao, Q. Long, R. Tu, X. Luo, W. Ju, Z. Xiao, Y. Wang, M. Xiao, C. Liu, J. Yuan, S. Zhang, Y. Jin, F. Zhang, X. Wu, H. Zhao, D. Tao, P. S. Yu, and M. ZhangLarge language model agent: a survey on methodology, applications and challenges. arXiv preprint arXiv:2503.21460. Cited by: §2.2.2.
- Mandakolathur and Jeaugey (2022)K. Mandakolathur and S. JeaugeyDoubling all2all performance with nvidia collective communication library 2.12. External Links: LinkCited by: 1st item, §5.1.2.
- Mistral (2024)MistralCheaper, better, faster, stronger: continuing to push the frontier of ai and making it accessible to all. External Links: LinkCited by: §1.1.
- Mudigere et al. (2023)D. Mudigere, Y. Hao, J. Huang, Z. Jia, A. Tulloch, S. Sridharan, X. Liu, M. Ozdal, J. Nie, J. Park, L. Luo, J. A. Yang, L. Gao, D. Ivchenko, A. Basant, Y. Hu, J. Yang, E. K. Ardestani, X. Wang, R. Komuravelli, C. Chu, S. Yilmaz, H. Li, J. Qian, Z. Feng, Y. Ma, J. Yang, E. Wen, H. Li, L. Yang, C. Sun, W. Zhao, D. Melts, K. Dhulipala, K. R. Kishore, T. Graf, A. Eisenman, K. K. Matam, A. Gangidi, G. J. Chen, M. Krishnan, A. Nayak, K. Nair, B. Muthiah, M. khorashadi, P. Bhattacharya, P. Lapukhov, M. Naumov, A. Mathews, L. Qiao, M. Smelyanskiy, B. Jia, and V. RaoSoftware-Hardware Co-design for Fast and Scalable Training of Deep Learning Recommendation Models. arXiv (en). Note: arXiv:2104.05158 [cs]External Links: LinkCited by: §1.1.
- NVIDIA (2022)NVIDIAImproving network performance of hpc systems using nvidia magnum io nvshmem and gpudirect async. External Links: LinkCited by: §5.2.3.
- NVIDIA (2025)NVIDIANVIDIA dgx spark: a grace blackwell ai supercomputer on your desk.. External Links: LinkCited by: §2.2.2.
- OpenAI (2024a)OpenAIHello GPT-4o. External Links: LinkCited by: §1.1.
- OpenAI (2024b)OpenAIIntroducing openai o1. External Links: LinkCited by: §1.1, §2.3.4.
- OpenAI (2025)OpenAIIntroducing openai o3 and o4-mini. Note: https://openai.com/index/introducing-o3-and-o4-mini/Cited by: §1.1, §2.3.4.
- Qian et al. (2024)K. Qian, Y. Xi, J. Cao, J. Gao, Y. Xu, Y. Guan, B. Fu, X. Shi, F. Zhu, R. Miao, C. Wang, P. Wang, P. Zhang, X. Zeng, E. Ruan, Z. Yao, E. Zhai, and D. CaiAlibaba hpn: a data center network for large language model training. In Proceedings of the ACM SIGCOMM 2024 Conference, ACM SIGCOMM ’24, New York, NY, USA, pp. 691–706. External Links: Document, ISBN 9798400706141, LinkCited by: §1.1.
- Qin et al. (2024)Z. Qin, W. Sun, D. Li, X. Shen, W. Sun, and Y. ZhongVarious lengths, constant speed: efficient language modeling with lightning attention. In Proceedings of the 41st International Conference on Machine Learning, ICML’24. Cited by: §2.1.3.
- Rafailov et al. (2024)R. Rafailov, A. Sharma, E. Mitchell, S. Ermon, C. D. Manning, and C. FinnDirect preference optimization: your language model is secretly a reward model. External Links: 2305.18290, LinkCited by: §2.3.4.
- Rahman et al. (2019)M. S. Rahman, S. Bhowmik, Y. Ryasnianskiy, X. Yuan, and M. LangTopology-custom ugal routing on dragonfly. In Proceedings of the International Conference for High Performance Computing, Networking, Storage and Analysis, SC ’19, New York, NY, USA. External Links: Document, ISBN 9781450362290, LinkCited by: Table 3.
- Rouhani et al. (2023)B. D. Rouhani, R. Zhao, A. More, M. Hall, A. Khodamoradi, S. Deng, D. Choudhary, M. Cornea, E. Dellinger, K. Denolf, S. Dusan, V. Elango, M. Golub, A. Heinecke, P. James-Roxby, D. Jani, G. Kolhe, M. Langhammer, A. Li, L. Melnick, M. Mesmakhosroshahi, A. Rodriguez, M. Schulte, R. Shafipour, L. Shao, M. Siu, P. Dubey, P. Micikevicius, M. Naumov, C. Verrilli, R. Wittig, D. Burger, and E. ChungMicroscaling data formats for deep learning. External Links: 2310.10537, LinkCited by: 2nd item.
- Schulman et al. (2017)J. Schulman, F. Wolski, P. Dhariwal, A. Radford, and O. KlimovProximal policy optimization algorithms. External Links: 1707.06347, LinkCited by: §2.3.4.
- Seed (2025)B. SeedSeed1.5-thinking: advancing superb reasoning models with reinforcement learning. External Links: 2504.13914, LinkCited by: §1.1, §2.3.4.
- Shao et al. (2024)Z. Shao, P. Wang, Q. Zhu, R. Xu, J. Song, X. Bi, H. Zhang, M. Zhang, Y. K. Li, Y. Wu, and D. GuoDeepSeekMath: pushing the limits of mathematical reasoning in open language models. External Links: 2402.03300, LinkCited by: §2.3.4.
- Shazeer (2019)N. ShazeerFast transformer decoding: one write-head is all you need. CoRRabs/1911.02150. External Links: LinkCited by: 1st item.
- Team (2024)Q. TeamQwen2.5 technical report. arXiv preprint arXiv:2412.15115. Cited by: §1.1, §2.1.2.
- Team (2025)Q. TeamQwen3: think deeper, act faster. External Links: LinkCited by: §1.1, §2.3.4.
- Wang et al. (2023)S. Wang, B. Yu, W. Xiao, F. Bai, X. Long, L. Bai, X. Jia, F. Zuo, J. Tan, Y. Guo, P. Sun, J. Zhou, Q. Zhan, S. Hu, Y. Zhou, Y. Kang, Q. Ren, and X. JiangA 135 gbps/gbit 0.66 pj/bit stacked embedded dram with multilayer arrays by fine pitch hybrid bonding and mini-tsv. In 2023 IEEE Symposium on VLSI Technology and Circuits (VLSI Technology and Circuits), Vol. , pp. 1–2. External Links: DocumentCited by: 1st item.
- xAI (2024a)xAIGrok-2 beta release. Note: https://x.ai/news/grok-2Cited by: §1.1.
- xAI (2024b)xAIOur gigafactory of compute:colossus. Note: https://x.ai/colossusCited by: §1.1.
- Yuan et al. (2025)J. Yuan, H. Gao, D. Dai, J. Luo, L. Zhao, Z. Zhang, Z. Xie, Y. X. Wei, L. Wang, Z. Xiao, Y. Wang, C. Ruan, M. Zhang, W. Liang, and W. ZengNative sparse attention: hardware-aligned and natively trainable sparse attention. External Links: LinkCited by: §2.1.3.
- Zhang et al. (2025)J. Zhang, H. Huang, P. Zhang, J. Wei, J. Zhu, and J. ChenSageAttention2: efficient attention with thorough outlier smoothing and per-thread int4 quantization. External Links: 2411.10958, LinkCited by: 1st item.
- Zhao et al. (2025a)C. Zhao, L. Zhao, J. Li, and Z. XuDeepGEMM: clean and efficient fp8 gemm kernels with fine-grained scaling. GitHub. Note: https://github.com/deepseek-ai/DeepGEMMCited by: §3.1.
- Zhao et al. (2025b)C. Zhao, S. Zhou, L. Zhang, C. Deng, Z. Xu, Y. Liu, K. Yu, J. Li, and L. ZhaoDeepEP: an efficient expert-parallel communication library. GitHub. Note: https://github.com/deepseek-ai/DeepEPCited by: §2.3.1, 3rd item, §5.2.3.
- Zheng et al. (2025)S. Zheng, J. Fang, X. Zheng, Q. Hou, W. Bao, N. Zheng, Z. Jiang, D. Wang, J. Ye, H. Lin, L. Chang, and X. LiuTileLink: generating efficient compute-communication overlapping kernels using tile-centric primitives. External Links: 2503.20313, LinkCited by: §5.2.3.
- Zhong et al. (2024)Y. Zhong, S. Liu, J. Chen, J. Hu, Y. Zhu, X. Liu, X. Jin, and H. ZhangDistServe: disaggregating prefill and decoding for goodput-optimized large language model serving. In 18th USENIX Symposium on Operating Systems Design and Implementation (OSDI 24), Santa Clara, CA, pp. 193–210. External Links: ISBN 978-1-939133-40-3, LinkCited by: §2.3.1.
