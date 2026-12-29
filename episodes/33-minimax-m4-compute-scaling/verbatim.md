# MiniMax-M4: Scaling Model Intelligence Under Compute Constraints · 原文全文

> **来源说明**：源自官方 arXiv 技术报告 HTML 全文（https://arxiv.org/html/2612.11484）
>
> **阅读导航**：本页为 100% 完整原始文本（零删减，支持上方关键词检索跳转）。快速把握核心结论请切换 [[tab:digest|精华摘要]]，图文结构化精读请切换 [[tab:transcript|精编全文]]，人物与概念速查见 [[tab:glossary|人物与术语]]。

---

\reportnumber\paperurl

# MiniMax-M4: Scaling Model Intelligence Under Compute Constraints

MiniMax1Abstract

We present MiniMax-M4, an open-weight, natively multimodal Mixture-of-Experts (MoE) model with 2.74T total parameters, 66B active parameters per token, and a 1M-token context window. To continue scaling model intelligence, we maximize compute efficiency through deep model–system co-design while expanding our usable compute capacity across a broader range of accelerators. Through hardware-aware model design, we push training and inference workloads to the hardware power wall, achieving high compute utilization. To mitigate HBM capacity constraints across diverse hardware, we introduce MiniMax Sparse Attention 2 (MSA2) alongside MFlashKV, enabling runtime KV caches to be offloaded directly to SSDs without compromising latency. Building on these foundations, we adopt a scale-out-then-scale-in strategy to scale the compute devoted to reinforcement learning (RL): we scale out across multiple clusters, collaborating with domain experts to train specialized models in parallel, and then scale in by consolidating their capabilities into a single unified model via multi-teacher on-policy distillation (MOPD). Evaluations show that M4 advances the intelligence frontier of open-weight models, demonstrating competitive performance on long-horizon coding and agentic tasks. At the same time, it delivers high inference efficiency—on the Ascend 950DT accelerator, M4 achieves higher throughput and lower latency than many smaller open-weight models running on GB300.

11footnotetext: Please send correspondence to model@minimax.io.Figure 1: Overview of MiniMax-M4 agentic performance and serving efficiency.(a) M4 sets a new open-weight state of the art across six core agentic benchmarks, closely approaching frontier proprietary models and surpassing them in certain domains. (b) Our architecture enables the 2.7T M4 on Huawei Ascend 950DT to match smaller peer models on NVIDIA’s flagship GPUs. With 0.50×\times GB300’s HBM capacity/bandwidth and 0.13×\times its FP4 peak computation (inset), M4 reaches 1,589 tps/chip at 100 tps/user, matching GB300 peers and beating all GB200 baselines333 NVIDIA GB200/GB300 data are sourced from SemiAnalysis InferenceX..

## 1 Introduction

Recent advances in large language models (LLMs) have ushered in an era of long-horizon agents (OpenAI, 2026b; Anthropic, 2026b). Driving this progress, scaling both model size and compute across pre-training, mid-training, and post-training continues to accelerate (OpenAI, 2026c), raising the ceiling of intelligence ever higher. Scaling both model size and reinforcement learning (RL) remains critical for pushing generalization and peak performance in specialized domains to their limits. However, this poses a new challenge for compute scale. Moreover, inference accounts for a growing share of compute throughout model development, making inference efficiency a central priority. Together, these realities motivate a dual objective: pushing the boundaries of open intelligence while maximizing the intelligence gained per unit of compute across both training and inference.

To this end, we seek to alleviate compute bottlenecks across heterogeneous compute pools, harnessing diverse accelerators to speed up model development and support production-scale deployment. Accordingly, when designing large-parameter models, we need to simultaneously preserve high training and inference efficiency across a broad range of hardware configurations. However, many accelerators have limited HBM capacity. Meanwhile, in long-horizon agent workloads, each active request accumulates a progressively larger KV cache as its trajectory grows, reducing the number of requests that fit in HBM and limiting request concurrency. Larger models exacerbate this problem: their weights consume more HBM, leaving even less memory for active requests and further constraining serving throughput. This bottleneck impedes not only online serving, but also rollouts during model development.

To overcome this challenge, we introduce MiniMax-M4, developed through a co-design effort that jointly optimizes model quality, inference latency, deployment cost, and hardware utilization during training. Specifically, to mitigate the HBM bottleneck across diverse hardware configurations, we design MiniMax Sparse Attention 2 (MSA2) alongside MFlashKV, enabling runtime KV caches to be offloaded directly to SSDs without compromising latency. To further alleviate compute bottlenecks, we adopt a highly sparse, long-context-efficient architecture that accounts for module-level operator efficiency across diverse workloads and precision settings. Alongside this architecture, we build a complete training and inference stack that drives most execution scenarios to the accelerator power wall, enabling us to fully utilize available compute.

Figure 2: Overview of MiniMax-M4 post-training and RL scaling.Left: Built upon model–system–hardware co-design, post-training scales out 28 domain-specialized RL experts across multiple domains and scales in via multi-teacher on-policy distillation (MOPD) into a single model with frontier coding and agency at low latency and high throughput. Right:Scaling up RL compute from small- to large-scale regimes yields non-saturating gains on the Composite Benchmark Index, with ongoing training (dashed arrow and shaded band) projecting continued scaling into the unexplored compute regime.

We pre-train M4 on a large-scale multimodal corpus, applying sparse attention from scratch at a 24K sequence length. Mid-training then proceeds in three stages: the first two stages extend the context window to 192K and then to 1M tokens while introducing curated agentic trajectories at scale to smoothly bridge pre-training and post-training distributions, and the third stage performs supervised fine-tuning (SFT) on a trajectory-dominated mixture to cold-start the policy. For post-training, we adopt a scale-out-then-scale-in strategy: we first train 28 domain-specialized RL experts in parallel across multiple clusters, followed by multi-teacher on-policy distillation (MOPD) (Ma et al., 2026) to consolidate them into a single model. In terms of compute allocation, mid-training and RL amount to 20% and 21% of the pre-training compute budget, respectively. Training remained stable throughout, with no loss spikes, and the model continued to gain capabilities across all stages—most notably during RL—without clear signs of saturation.

So far, M4 has delivered broad advances in coding and agentic capabilities:

- •

Agentic Coding. M4 delivers functionally correct and maintainable solutions, from everyday issue resolution to end-to-end application development, with strong performance on FrontierCode-AA 2.0, ProgramBench, and Vibe Code Bench. Its capabilities also extend to design, as demonstrated on Code Arena (WebDev Overall) and Design Arena (HTML). Beyond web interfaces and SVG, M4 uses code as a unified interface to produce complex artifacts across 3D modeling, game development, and video generation.

- •

Research & Systems Engineering. M4 combines deep reasoning, strategic planning, and long-horizon execution to tackle complex research and systems engineering tasks. Its performance on Posttrain Bench v1.2, Terminal Bench Science, and RSI-Infra Bench complements broader improvements across data processing, model training, kernel optimization, and challenging terminal-based workflows.

- •

General Agent Capabilities. M4 demonstrates strong performance on Agent Arena and OSWorld v2.1, with improved adaptability and tool-use accuracy in complex agent environments. It delivers higher-quality outputs across knowledge-work tasks and reliably executes long-horizon desktop workflows across multiple applications, combining GUI interaction with tool use.

- •

Finance & Business. M4 applies its agentic capabilities to specialized financial and business workflows, with strong performance on Finance Agent v2, Frontier Finance, and Banker Tool Bench, as well as Tax Agent Bench and YC-Bench.

As shown in Figure 2, through the co-design of systems, model architectures, data, and algorithms, we can efficiently leverage a diverse set of accelerators for model development, while continuing to push the RL scaling frontier and hence the model intelligence.

## 2 Architecture

### 2.1 MiniMax Sparse Attention 2 (MSA2)

M4 employs MSA2 (Lai et al., 2026b) across all attention layers (Figure 3). MSA2 retains the two-branch paradigm of MSA (Lai et al., 2026a), where a lightweight Index Branch scores the causal context at block granularity to select a sparse subset of key-value blocks, and a Main Branch computes exact softmax attention over the selected tokens. To overcome the KV-cache capacity, kernel arithmetic intensity, and long-context indexing bottlenecks of MSA, MSA2 introduces four architectural advances: (1) shared-KV Multi-Query Attention (MQA) (Shazeer, 2019) with rotary-free values, (2) fine-grained block-sparse attention, (3) a compressed multi-head indexer, and (4) indexer lookahead. We formulate MSA2 below and defer the roofline analyses and system co-design to Section 3.

Figure 3: Overview of M4 architecture. Text embeddings and MiniMax ViT features are processed by stacked MSA2 and MoE layers. For n≥2n\geq 2, the Main Branch performs sparse attention on xnx_{n}, while the lookahead Index Branch uses xn−2′x^{\prime}_{n-2}, compresses index keys by 4×4\times, and selects top-kk attention blocks. The MoE router combines shared and routed experts, routing each text token to its selected experts and applying block-wise expert-choice routing to visual tokens.Shared-KV MQA and Rotary-Free Values.

The Main Branch of MSA2 adopts MQA with Hq=128H_{q}=128 query heads sharing a single key-value head (Hk​v=1H_{kv}=1), where each token caches one shared vector 𝒄j∈ℝdh{\bm{c}}_{j}\in\mathbb{R}^{d_{h}} of dimension dh=256d_{h}=256 per layer for both key and value. Concentrating 128 query heads onto a single shared vector reduces the per-token KV footprint by 4×4\times relative to MSA while raising kernel arithmetic intensity by over an order of magnitude, amortizing softmax overhead, and reducing global gradient-accumulation traffic in the backward pass (Section 3.1). Rotary Position Embedding (RoPE) (Su et al., 2023) is applied to dR=64d_{R}=64 dimensions of each head, partitioning 𝒄j{\bm{c}}_{j} into rotary and non-rotary subspaces 𝒄jR∈ℝdR{\bm{c}}^{R}_{j}\in\mathbb{R}^{d_{R}} and 𝒄jN∈ℝdh−dR{\bm{c}}^{N}_{j}\in\mathbb{R}^{d_{h}-d_{R}}:

 |  | 𝒄j=[𝒄jR;𝒄jN],𝒌j=[𝑹j​𝒄jR;𝒄jN],𝒗j=𝒄jN∈ℝdh−dR,{\bm{c}}_{j}=[{\bm{c}}^{R}_{j};{\bm{c}}^{N}_{j}],\qquad{\bm{k}}_{j}=[{\bm{R}}_{j}{\bm{c}}^{R}_{j};{\bm{c}}^{N}_{j}],\qquad{\bm{v}}_{j}={\bm{c}}^{N}_{j}\in\mathbb{R}^{d_{h}-d_{R}}, |  | (1)

where 𝑹j{\bm{R}}_{j} denotes the rotary transformation at position jj. If the value instead reused the full rotated vector 𝒌j{\bm{k}}_{j}, the attention output would inherit absolute positional information; DeepSeek-V4 (DeepSeek-AI, 2026b) cancels this term via VO-RoPE (Su, 2025) by inversely rotating the output rotary subspace. Such cancellation holds only in exact arithmetic: when intermediate representations are stored in BF16 or FP8 between the two rotations, outlier channels within a rotary pair cause irreversible rounding errors, particularly on self-attended positions (j=ij=i) where trailing-token value gradients suffer severe relative error. Restricting 𝒗j{\bm{v}}_{j} to the 192192 non-rotary dimensions avoids any inverse rotation while retaining the full 256-dimensional key without increasing the shared-KV footprint.

Fine-Grained Block-Sparse Attention.

The causal context is partitioned into contiguous blocks ℬb\mathcal{B}_{b} of BkB_{k} tokens. For each query token ii, the Index Branch selects a set 𝒜i\mathcal{A}_{i} of kk blocks shared across all HqH_{q} query heads, and the Main Branch computes exact softmax attention over the selected tokens:

 |  | 𝒐h,i=∑j∈𝒮isoftmaxj∈𝒮i(⟨𝒒h,i,𝒌j⟩dh)𝒗j,𝒮i={j:j≤i,j∈⋃b∈𝒜iℬb},{\bm{o}}_{h,i}=\sum_{j\in\mathcal{S}_{i}}\operatorname{softmax}_{j\in\mathcal{S}_{i}}\!\Big(\frac{\langle{\bm{q}}_{h,i},{\bm{k}}_{j}\rangle}{\sqrt{d_{h}}}\Big)\,{\bm{v}}_{j},\qquad\mathcal{S}_{i}=\left\{j:j\leq i,\ j\in\bigcup_{b\in\mathcal{A}_{i}}\mathcal{B}_{b}\right\}, |  | (2)

where 𝒒h,i∈ℝdh{\bm{q}}_{h,i}\in\mathbb{R}^{d_{h}} is the hh-th query head after per-head normalization and partial RoPE, and the HqH_{q} head outputs are concatenated and projected back to the hidden size. Whereas MSA relied on large blocks (Bk=128B_{k}=128, k=16k=16) to sustain kernel arithmetic intensity (Lai et al., 2026a), shared-KV MQA achieves high compute density across the query-head dimension independently of the block size. This decoupling allows MSA2 to set Bk=16B_{k}=16 and k=128k=128, retaining the 2,048-token attention budget at an 8×8\times finer selection granularity to capture dispersed relevant tokens more precisely. Conversely, compared with token-level selection (Bk=1B_{k}=1), retaining a 16-token block avoids severe indexing and I/O fragmentation: it substantially shrinks the candidate pool and index bit-width for long-context top-kk selection, while ensuring contiguous memory segments that align with hardware transfer granularities across both HBM and offloaded SSD storage (Sections 3.1 and 3.3).

Compressed Multi-Head Indexer.

Because all 128 query heads share one block selection 𝒜i\mathcal{A}_{i}, the Index Branch uses HI=16H_{I}=16 index query heads alongside a single index key head of dimension dI=128d_{I}=128 to capture diverse retrieval patterns across heads. Given the indexer input 𝒙I{\bm{x}}^{I} (specified in Equation 6), index queries and keys are projected as

 |  | [𝒒1,iI;…;𝒒HI,iI]=RoPE⁡(Norm⁡(𝑾I​Q​𝒙iI)),𝒌jI=RoPE⁡(Norm⁡(𝑾I​K​𝒙jI)),[{\bm{q}}^{I}_{1,i};\dots;{\bm{q}}^{I}_{H_{I},i}]=\mathrm{RoPE}\big(\mathrm{Norm}({\bm{W}}^{IQ}{\bm{x}}^{I}_{i})\big),\qquad{\bm{k}}^{I}_{j}=\mathrm{RoPE}\big(\mathrm{Norm}({\bm{W}}^{IK}{\bm{x}}^{I}_{j})\big), |  | (3)

with RoPE applied to dR=64d_{R}=64 of the dId_{I} dimensions. Since full-context indexing still grows quadratically in computation, MSA2 applies key-sequence compression (DeepSeek-AI, 2026b; Qiu et al., 2026), pooling each window 𝒲\mathcal{W} of four consecutive index keys within a document into one representative key via a learned per-layer query 𝒒^∈ℝdI\hat{{\bm{q}}}\in\mathbb{R}^{d_{I}}:

 |  | 𝒌¯𝒲I=∑j∈𝒲wj​𝒌jI,wj=exp⁡(𝒒^⊤​𝒌jI/dI)∑t∈𝒲exp⁡(𝒒^⊤​𝒌tI/dI),\bar{{\bm{k}}}^{I}_{\mathcal{W}}=\sum_{j\in\mathcal{W}}w_{j}{\bm{k}}^{I}_{j},\qquad w_{j}=\frac{\exp\big(\hat{{\bm{q}}}^{\top}{\bm{k}}^{I}_{j}/\sqrt{d_{I}}\big)}{\sum_{t\in\mathcal{W}}\exp\big(\hat{{\bm{q}}}^{\top}{\bm{k}}^{I}_{t}/\sqrt{d_{I}}\big)}, |  | (4)

which reduces both indexer computation and key-cache storage by 4×4\times (leaving four compressed keys per 16-token block) while the Main Branch attends to uncompressed keys and values. Each candidate block bb is then scored by the maximum scaled dot product over index heads and compressed windows, and the top-kk blocks are selected:

 |  | score⁡(i,b)=maxh≤HI⁡max𝒲⊆ℬb​⟨𝒒h,iI,𝒌¯𝒲I⟩dI,𝒜i=TopKb​(score⁡(i,b),k),\mathrm{score}(i,b)=\max_{h\leq H_{I}}\ \max_{\mathcal{W}\subseteq\mathcal{B}_{b}}\frac{\langle{\bm{q}}^{I}_{h,i},\bar{{\bm{k}}}^{I}_{\mathcal{W}}\rangle}{\sqrt{d_{I}}},\qquad\mathcal{A}_{i}=\mathrm{TopK}_{b}\big(\mathrm{score}(i,b),\ k\big), |  | (5)

where the first block of the sequence and the local blocks of the query are always included in 𝒜i\mathcal{A}_{i}. Inference scoring thus relies solely on matrix multiplications and max reductions without exponential evaluations. During training, the Index Branch is detached from the backbone and optimized with a KL loss that aligns each index head with the averaged attention distribution of its group of Hq/HI=8H_{q}/H_{I}=8 query heads over the selected tokens.

Indexer Lookahead.

To move index scoring and offloaded KV-block transfers off the decoding critical path, MSA2 computes the block selection for layer nn at layer n−mn-m, with a lookahead distance of m=2m=2. For layer n≥mn\geq m, the Index Branch takes the residual stream 𝒙n−m′{\bm{x}}^{\prime}_{n-m} of layer n−mn-m after its attention block and before its MoE block:

 |  | 𝒙nI={RMSNormn​(𝒙n−m′),n≥m,RMSNormn​(𝒙n),n<m,{\bm{x}}^{I}_{n}=\begin{cases}\mathrm{RMSNorm}_{n}\big({\bm{x}}^{\prime}_{n-m}\big),&n\geq m,\\[2.0pt] \mathrm{RMSNorm}_{n}\big({\bm{x}}_{n}\big),&n<m,\end{cases} |  | (6)

where RMSNormn\mathrm{RMSNorm}_{n} is the attention-input normalization of layer nn. Layer nn retains its own indexer parameters (𝑾I​Q{\bm{W}}^{IQ}, 𝑾I​K{\bm{W}}^{IK}, normalizations, and 𝒒^\hat{{\bm{q}}}) and still feeds 𝒙n{\bm{x}}_{n} to the Main Branch, while the first mm layers (n<mn<m) use their own attention inputs without lookahead. Tapping the pre-MoE state 𝒙n−2′{\bm{x}}^{\prime}_{n-2} provides a scheduling window of two MoE blocks and one attention block to overlap indexer computation with expert-parallel communication and asynchronously prefetch selected KV blocks from host memory or SSDs (Figure 11).

Figure 4: Vision pathway of M4. Images and video frames are resized to multiples of 28 pixels, grouped into 2×14×142\times 14\times 14 spatio-temporal patches, encoded by a 32-layer ViT with 3D RoPE, projected and merged 2×22\times 2 into language-model tokens, and interleaved with text.

### 2.2 Multimodal Architecture

M4 is a native multimodal model jointly trained on text, images, and videos from the outset of pretraining. Its visual pathway processes images and videos within a unified spatiotemporal framework. It supports dynamic input resolutions, uses a Vision Transformer (ViT) with cross-frame attention and 3D rotary position embeddings, and compresses visual tokens along both spatial and temporal dimensions. The resulting continuous visual embeddings are interleaved with text embeddings in a single input sequence and processed by a shared backbone (Figure 4).

Dynamic-Resolution Input.

We support dynamic-resolution inputs for images and videos. During training, each image or sampled video frame is resized to approximately preserve its aspect ratio, subject to a data-source-specific maximum pixel budget. The resized height and width are aligned to multiples of 2828 pixels, corresponding to the 14×1414\times 14 patch size and the 2×22\times 2 spatial merge window.

Vision Encoder.

Our MiniMax ViT follows the backbone dimensions of ViT-H (Dosovitskiy et al., 2021) and contains approximately 631M parameters. Its Transformer blocks use GELU feed-forward layers, with pre-LayerNorm and residual connections around both the attention and feed-forward sublayers. The linear projections in both sublayers include biases. The encoder uses neither absolute positional embeddings nor a class token. Self-attention is bidirectional within each visual segment. Each image forms one segment, while videos are partitioned into segments containing at most Fmax=4F_{\max}=4 compressed frames, corresponding to at most 88 sampled input frames. A video segment also does not cross boundaries with text or images. All patches within a segment attend jointly across spatial locations and temporal groups, enabling cross-frame interactions while preventing attention across segment boundaries. For frames sharing a resized resolution of H×WH\times W, each segment contains at most Fmax​(H/14)​(W/14)F_{\max}(H/14)(W/14) encoder patches. Segments are packed with explicit boundaries and processed using variable-length attention, allowing different resolutions and frame counts within the same batch.

3D Rotary Position Embedding.

Each encoder patch is assigned a coordinate (t,h,w)(t,h,w), where hh and ww denote its spatial indices on the 1414-pixel patch grid, and tt denotes the index of its compressed frame within the visual segment. Static images use t=0t=0, while video segments use consecutive temporal indices starting from zero. We apply RoPE to queries and keys along the temporal, height, and width axes. Within each 8080-dimensional attention head, 2626 rotary dimensions are allocated to each axis, while the remaining 22 dimensions are left unchanged. Each axis uses the frequencies

 |  | θj=10000−2j/26,j=0,…,12,\theta_{j}=10000^{-2j/26},\qquad j=0,\ldots,12, |  | (7)

with rotation angles t​θjt\theta_{j}, h​θjh\theta_{j}, and w​θjw\theta_{j} for the corresponding coordinate axes. This formulation makes the positional contribution to query–key interactions depend on relative temporal and spatial offsets. Computing rotations directly from grid coordinates supports variable resolutions and aspect ratios without interpolating learned positional embeddings. Temporal indices restart at each segment boundary, while cross-segment ordering is preserved through the placement of visual embeddings in the language-model input sequence.

Spatio-Temporal Token Compression.

Temporal compression takes place at the encoder input. Within each video segment, we group consecutive sampled frames into pairs, repeating the final frame if the frame count is odd. For a static image, we form a pair from two copies of the image. At each spatial patch location, we flatten the RGB values in the 2×14×142\times 14\times 14 spatiotemporal volume and apply a bias-free linear projection. This projection is equivalent to a 3D convolution with kernel size and stride 2×14×142\times 14\times 14. The encoder represents each frame pair as a single grid of patch embeddings, which we call a compressed frame. Spatial compression takes place at the encoder output. Patches are serialized in (t,hblk,wblk,hm,wm)(t,h_{\mathrm{blk}},w_{\mathrm{blk}},h_{m},w_{m}) order, where (hm,wm)(h_{m},w_{m}) indexes a position within a 2×22\times 2 merge window. The four outputs for each window are therefore consecutive. A GELU MLP projects each encoder output 𝐡i\mathbf{h}_{i} to the language-model width. We concatenate the four projected vectors and fuse them with a second GELU MLP, giving

 |  | 𝐳i=MLPproj​(𝐡i),𝐞m=MLPmerge​([𝐳4​m,…,𝐳4​m+3]).\mathbf{z}_{i}=\mathrm{MLP}_{\mathrm{proj}}(\mathbf{h}_{i}),\qquad\mathbf{e}_{m}=\mathrm{MLP}_{\mathrm{merge}}\bigl([\mathbf{z}_{4m},\ldots,\mathbf{z}_{4m+3}]\bigr). |  | (8)

Each fused embedding corresponds to a 28×2828\times 28 input region in an image or the same region across two video frames. Relative to one token per 14×1414\times 14 patch per input frame, this gives a 4×4\times reduction for images and an 8×8\times reduction for full video frame pairs. In the decoder sequence, the fused embeddings fill the visual placeholder positions in order. Image boundary special tokens delimit the visual token sequence of each image or compressed video frame. We omit textual video timestamps during pretraining. The decoder applies its standard 1D RoPE across the full sequence, including visual segments and intervening text.

### 2.3 Muon Optimizer

We use Muon (Jordan et al., 2024) throughout training, adapting its update scaling, parameter selection, and matrix orthogonalization to our training setup. These adaptations ensure stable updates across the model’s heterogeneous parameter groups and yield stronger downstream performance.

Update Scaling and Attention Stability.

We scale the orthogonalized update for each m×nm\times n matrix by 0.2​max⁡(m,n)0.2\sqrt{\max(m,n)}(Liu et al., 2025). This targets the update root-mean-square (RMS) magnitude of approximately 0.20.2 observed for our AdamW (Loshchilov and Hutter, 2019) parameters, facilitating hyperparameter tuning. We combine Muon with per-head QK-Norm (Henry et al., 2020) to normalize query and key magnitudes.

Parameter Selection.

Muon updates all two-dimensional matrix parameters except embeddings, the language-model heads, and ViT parameters. These exceptions and non-matrix parameters use AdamW. We initialize M4’s vision encoder with a ViT pretrained using AdamW. During pretraining, we retain AdamW for the ViT, as switching to Muon degrades downstream performance.

Semantic Matrix Boundaries.

We separate the QKV projections by head, MLP fc1 into gate and up projections, MTP embedding-hidden fusion projection into embedding projection and hidden projection, and the MSA2 index-query projection by head. Each block is orthogonalized and rescaled using its own dimensions before being reassembled.

Small singular values.

Even with 10 Polar Express iterations (Amsel et al., 2026) under TF32, the update RMS in a few early and late layers remains substantially below 0.20.2. Their momentum matrices contain very small normalized singular values that the iteration does not bring sufficiently close to 1. We develop a 10-step Newton-Schulz schedule (Table 3 in Appendix C) that amplifies these smaller singular values while retaining comparable accuracy near 11. Figure 5 compares this schedule with Polar Express and the hybrid schedule used in DeepSeek-V4 (DeepSeek-AI, 2026b). The new schedule maps normalized singular values as small as 10−510^{-5} close to 11 and brings the observed update RMS of all Muon parameters close to 0.20.2.

Figure 5: Left: the M4 schedule maps singular values as small as 10−510^{-5} close to 11. Right: precision around one is similar for all three schedules under TF32.

### 2.4 Additional Architectural Details

#### 2.4.1 Modality-Separated MoE Load Balancing

Text Routing and Stateful Load Balancing.

For text tokens, M4 uses per-expert routing biases to balance expert loads (Wang et al., 2024). Let si,e=σ⁡(ℓi,e)s_{i,e}=\sigma(\ell_{i,e}) denote the bias-free affinity of token ii for expert ee. The router selects kk experts according to the bias-adjusted scores si,e+bes_{i,e}+b_{e}, while the routing weights are computed by renormalizing the bias-free scores over the selected experts:

 |  | ℰi=TopKe​(si,e+be,k),gi,e=γ​si,e∑e′∈ℰisi,e′,e∈ℰi.\mathcal{E}_{i}=\mathrm{TopK}_{e}\big(s_{i,e}+b_{e},\ k\big),\qquad g_{i,e}=\gamma\frac{s_{i,e}}{\sum_{e^{\prime}\in\mathcal{E}_{i}}s_{i,e^{\prime}}},\quad e\in\mathcal{E}_{i}. |  | (9)

We further regulate the update magnitude of beb_{e} using a bounded signed imbalance counter. If the imbalance persists in the same direction across consecutive steps, the counter increases and the update step grows up to a preset cap. When the direction reverses, we apply a corrective update and reset the counter.

Block-Wise Expert Choice for Vision.

The similarity among visual tokens can cause them to share routing destinations and concentrate on a small subset of experts, creating expert hotspots, especially during long-context training. We address this issue through block-wise expert-choice routing, which bounds each expert’s visual load while avoiding causal leakage. A visual blockℬ\mathcal{B} is defined as a maximal contiguous span of visual tokens. Within each block, every expert independently selects the cℬc_{\mathcal{B}} tokens with the highest bias-free affinity scores. The selected scores are normalized over experts for each token:

 |  | cℬ=min(⌈k​|ℬ|E⌉,|ℬ|),𝒮e=TopKi∈ℬ(si,e,cℬ),gi,eEC=γsi,e∑e′:i∈𝒮e′si,e′,i∈𝒮e.c_{\mathcal{B}}=\min\left(\left\lceil\frac{k|\mathcal{B}|}{E}\right\rceil,|\mathcal{B}|\right),\quad\mathcal{S}_{e}=\mathrm{TopK}_{i\in\mathcal{B}}\big(s_{i,e},c_{\mathcal{B}}\big),\quad g^{\mathrm{EC}}_{i,e}=\gamma\frac{s_{i,e}}{\sum_{e^{\prime}:i\in\mathcal{S}_{e^{\prime}}}s_{i,e^{\prime}}},\quad i\in\mathcal{S}_{e}. |  | (10)

Gates for unselected token–expert pairs are zero. To prevent visual token distributions from perturbing the text routing state, only text tokens contribute to the expert load statistics that drive the bias update beb_{e} and the auxiliary load-balancing loss.

#### 2.4.2 Quantization Aware Training

We apply quantization-aware training (QAT) starting from the 1M-token mid-training stage and continuing through SFT and RL. Training forward passes, RL rollouts, and inference deployment share the same quantization scheme, allowing the model to adapt to low-precision computation throughout these stages. Linear transformations in routed MoE experts use block-scaled FP4 quantization. We use one-dimensional (1D) block-wise quantization without randomized Hadamard transforms. Supported non-routed-expert linears in the FP8 scope include attention projections and shared-expert linears. For FP4 linears, per-token scaling and FP4 packing are fused to avoid intermediate memory traffic. Linear layers execute BF16 backward GEMMs using dequantized forward operands. This keeps backward computation consistent with the quantized forward pass. Sparse attention uses FP8 E4M3 qkv without block scaling. Both indexer queries and keys undergo block-scaled FP4 quantization. Their dequantized representations are used for BF16 score computation, exposing sparse selection to index quantization error during training. For the value gradient, backward reconstructs the probability operand PP from recomputed scores, log-sum-exp, and replayed scaling statistics, reproducing forward scaling and FP8 rounding. We use a forward–backward precision-matching idea similar to that in Attn-QAT (Zhang et al., 2026a).

#### 2.4.3 Draft Model

We equip M4 with a single multi-token prediction (MTP) module that is trained from scratch jointly with the main model, following the MTP design of our MiniMax-M2 series (Chen et al., 2026), to speed up the convergence of the main model. We then replace the MTP module with a five-layer dense DSpark draft model (Cheng et al., 2026), which is trained jointly with the main model from the 1M-token long-context training stage through all post-training stages. Following DeepSeek-V4.1-Flash (DeepSeek-AI, 2026a), the gradients of the DSpark loss are not backpropagated into the main model, so that the draft model is optimized independently and cannot perturb the representations learned by the main model.

#### 2.4.4 Positional Encoding

All text and visual tokens use unified 1D positions in the language-model backbone, with RoPE (Su et al., 2023) applied to a subset of channels in each head while leaving the remaining channels position-free. For long-context extension, we rescale rotary frequencies using YaRN (Peng et al., 2024). We omit YaRN’s attention temperature scaling because the number of tokens selected by MSA2 does not grow with sequence length. In addition, the Main Branch and the Index Branch share the same rescaled frequencies.

## 3 General Infrastructures

### 3.1 System Design for MSA2

Figure 6: Relative sparse attention kernel TFLOP/s for QSA, GLM DSA, DeepSeek-V4-Pro Compressed Sparse Attention (CSA), MSA, and MSA2 (MSA = 1×1\times). Left: BF16 training. Right: FP8 prefill and decode.

Selecting fewer tokens does not necessarily make sparse attention faster. Sparsity reduces useful attention computation, but execution time still depends on memory traffic and matrix computation efficiency. Limited KV reuse lowers arithmetic intensity, while underutilized MMA tiles and additional computation from padding or masking can diminish the benefits of sparsity. MSA2 is designed to align with GPU hardware characteristics, accounting for data reuse, MMA shapes, and the relative costs of MMA and special-function unit (SFU) operations. We examine four design choices in order: the Q/KV head ratio, head dimension, shared-KV representation, and KV block size.

Q/KV head ratio.

In MSA2, query heads sharing a KV head at the same position also share the selected KV blocks. Packing these query heads along the row dimension of the score matrix allows them to reuse the same KV data. With too few query heads per KV head, this dimension may require padding to meet MMA shape requirements. Increasing the Q/KV head ratio therefore boosts both KV reuse and MMA tile utilization.

Let NN denote the sequence length, HqH_{q} and Hk​vH_{kv} the numbers of query and KV heads, and G=Hq/Hk​vG=H_{q}/H_{kv} the Q/KV head ratio. Each query position selects kk KV blocks per KV head, with BkB_{k} tokens per block. Let dkd_{k} and dvd_{v} denote the query/key and value dimensions. Counting each multiply-accumulate as two FLOPs, the two forward matrix multiplications require

 |  | FMMA\displaystyle F_{\mathrm{MMA}} | =2​Hq​N​k​Bk​dk+2​Hq​N​k​Bk​dv\displaystyle=2H_{q}NkB_{k}d_{k}+2H_{q}NkB_{k}d_{v} |  | (11)

 |  |  | =2​Hq​N​k​Bk​(dk+dv).\displaystyle=2H_{q}NkB_{k}(d_{k}+d_{v}). |

Assuming one read per query vector, one write per output vector, and reuse of selected KV data across query heads sharing the same KV head, the memory traffic is

 |  | IO=Hq​N​(sQ+sO)+Hk​v​N​k​Bk​sKV,\mathrm{IO}=H_{q}N(s_{Q}+s_{O})+H_{kv}NkB_{k}s_{\mathrm{KV}}, |  | (12)

where sQs_{Q}, sOs_{O}, and sKVs_{\mathrm{KV}} are the bytes per query vector, output vector, and selected KV token, respectively; sKVs_{\mathrm{KV}} accounts for the shared KV representation. When selected KV reads dominate,

 |  | FMMAIO≈2​G​(dk+dv)sKV.\frac{F_{\mathrm{MMA}}}{\mathrm{IO}}\approx\frac{2G(d_{k}+d_{v})}{s_{\mathrm{KV}}}. |

At fixed dimensions and precision, increasing GG raises the amount of matrix computation supported by each KV read. To increase KV reuse and meet the MMA shape requirements for efficient matrix unit execution, MSA2 uses G=128G=128.

Head dimension.

Matrix unit throughput has grown faster than the throughput of non-matrix operations such as exponential evaluation, shifting attention bottlenecks toward softmax (Zadouri et al., 2026). Lower-precision MMA further cuts matrix-compute latency without a matching increase in SFU exponential throughput, which can limit the end-to-end speedup of low-precision inference. Across all query positions and heads, the number of score exponentials and the matrix FLOPs per exponential are

 |  | Nexp=Hq​N​k​Bk,FMMANexp=2​(dk+dv).N_{\exp}=H_{q}NkB_{k},\qquad\frac{F_{\mathrm{MMA}}}{N_{\exp}}=2(d_{k}+d_{v}). |  | (13)

A larger head dimension increases matrix work per score without increasing NexpN_{\exp}. At the same time, the head dimension must fit within the on-chip resource budgets of training and inference. In particular, the backward pass holds operands, intermediate results, and gradient accumulators concurrently on chip; enlarging the head dimension expands these buffers and can force smaller compute tiles, reducing data reuse, MMA throughput, and overall training efficiency. MSA2 adopts a head dimension of 256256 to balance MMA work against exponential evaluation, preserve large backward tiles, and support efficient shared-KV reuse during inference.

Shared KV.

The backward traversal order determines which data can be reused on chip and which gradients require cross-workgroup reduction. With Q-outer/KV-inner traversal, each workgroup processes the query heads sharing a KV head at one query position, reuses QQ and d​OdO across the selected KV blocks, and accumulates d​QdQ on chip, whereas contributions from different queries to the same KV positions require global accumulation. With KV-outer/Q-inner traversal, tasks are assigned by logical KV block: KK, VV, and their gradients are reused and reduced locally within each block, while contributions from different blocks to the same d​QdQ require global accumulation.

Let T=k​BkT=kB_{k} denote the number of selected KV tokens. Under Q-outer/KV-inner traversal, QQ and d​OdO are reused, d​QdQ is accumulated on chip and written once, and d​KdK and d​VdV are accumulated through global atomics:

 |  | IOQ​-outer=\displaystyle\mathrm{IO}_{Q\text{-outer}}={} | 2​Hq​N​(2​dk+dv)⏟read​Q,d​O+write​d​Q\displaystyle\underbrace{2H_{q}N(2d_{k}+d_{v})}_{\mathrm{read}\ Q,dO+\mathrm{write}\ dQ} |  | (14)

 |  |  | +2​Hk​v​N​T​(dk+dv)⏟read​K,V\displaystyle+\underbrace{2H_{kv}NT(d_{k}+d_{v})}_{\mathrm{read}\ K,V} |

 |  |  | +8​Hk​v​N​T​(dk+dv)⏟atomic​d​K,d​V.\displaystyle+\underbrace{8H_{kv}NT(d_{k}+d_{v})}_{\mathrm{atomic}\ dK,dV}. |

Under KV-outer/Q-inner traversal with one logical KV block per task, KK, VV, and their gradients are reused and reduced locally, while queries and output gradients are reloaded for each selected block and d​QdQ is accumulated globally across blocks:

 |  | IOK​V​-outer=\displaystyle\mathrm{IO}_{KV\text{-outer}}={} | 4​Hk​v​N​(dk+dv)⏟read​K,V+write​d​K,d​V\displaystyle\underbrace{4H_{kv}N(d_{k}+d_{v})}_{\mathrm{read}\ K,V+\mathrm{write}\ dK,dV} |  | (15)

 |  |  | +2​Hq​N​TBk​(dk+dv)⏟read​Q,d​O\displaystyle+\underbrace{2H_{q}N\frac{T}{B_{k}}(d_{k}+d_{v})}_{\mathrm{read}\ Q,dO} |

 |  |  | +8​Hq​N​TBk​dk⏟atomic​d​Q.\displaystyle+\underbrace{8H_{q}N\frac{T}{B_{k}}d_{k}}_{\mathrm{atomic}\ dQ}. |

At fixed GG and selected-token budget TT, the Q-outer traffic above is independent of the logical block size BkB_{k}, whereas the repeated Q,d​OQ,dO reads and atomic d​QdQ updates in KV-outer traversal scale as 1/Bk1/B_{k}. The ratio of inner-loop operand reads is

 |  | IOread​Q,d​OK​V​-outerIOread​K,VQ​-outer=GBk.\frac{\mathrm{IO}_{\mathrm{read}\ Q,dO}^{KV\text{-outer}}}{\mathrm{IO}_{\mathrm{read}\ K,V}^{Q\text{-outer}}}=\frac{G}{B_{k}}. |  | (16)

Q-outer traversal therefore lowers repeated memory traffic under our large Q/KV head ratio and small logical block size. It also enables a sparse gather to pack multiple logical blocks into a larger compute tile, whereas tying each compute tile to a single small KV block constrains the MMA shape and limits matrix-unit throughput.

These advantages come at the cost of global KV-gradient accumulation. Because different query tiles can contribute gradients to the same KV positions, updates must be performed atomically, consuming atomic throughput and introducing contention under concurrent writes to the same locations. In Equation 14, the logical read–modify–write traffic for FP32 d​K,d​VdK,dV atomics is four times the inner-loop K,VK,V read traffic.

To reduce this accumulation overhead, MSA2 shares a single underlying tensor for keys and values. The kernel combines the two gradient contributions on chip before issuing a single atomic accumulation into the shared KV-gradient buffer. Under the same Q-outer traversal, the logical atomic traffic decreases from

 |  | IOatomicseparate\displaystyle\mathrm{IO}_{\mathrm{atomic}}^{\mathrm{separate}} | =8​Hk​v​N​T​(dk+dv),\displaystyle=8H_{kv}NT(d_{k}+d_{v}), |  | (17)

 |  | IOatomicshared\displaystyle\mathrm{IO}_{\mathrm{atomic}}^{\mathrm{shared}} | =8​Hk​v​N​T​dk,\displaystyle=8H_{kv}NTd_{k}, |

cutting atomic traffic to a fraction dk/(dk+dv)d_{k}/(d_{k}+d_{v}) of the separate-KV baseline. Shared KV thus lowers global atomic-accumulation overhead while preserving the data reuse and flexible compute tiling of Q-outer traversal.

KV block size.

Decoupling logical selection blocks from compute tiles lets both forward and backward use fine-grained selection while retaining larger matrix tiles. At a fixed context length and selected-token budget, smaller KV blocks increase both the candidate count and the number of blocks TopK must select. MSA2 adopts 16-token blocks to balance selection granularity against TopK overhead. Although index-key compression shrinks the index cache and indexer GEMM work, TopK still operates over blocks of the original sequence and thus sees an unchanged candidate count. In addition, with a block size of 16 and a head dimension of 256, each block of the 8-bit KV cache aligns exactly with a single 4 KiB SSD page, eliminating read amplification.

To accelerate TopK computation, MSA2 uses FP16 selection scores. At a 1M-token context length, 16-token blocks yield 65,53665{,}536 candidates, whose block IDs fit in 16 bits. We further pack each score’s order-preserving 16-bit encoding together with its block ID into a single 32-bit key, enabling native 32-bit comparisons and subgroup-level reductions to process scores and IDs jointly.

Finally, we compare the achieved throughput (TFLOP/s) of the sparse attention kernels for QSA (Qiu et al., 2026), GLM DSA (GLM-5 Team et al., 2026), DeepSeek-V4-Pro CSA (DeepSeek-AI, 2026b), MSA (Lai et al., 2026a), and MSA2 (Figure 6). Timings cover only the attention kernels (excluding indexer computation and TopK selection), with each method retaining its native head configuration. Throughput is computed from useful attention FLOPs, including attention-probability recomputation in the backward pass. Relative to MSA, MSA2 delivers 3.98×3.98\times the throughput in BF16 forward, 1.54×1.54\times in BF16 backward, 4.48×4.48\times in FP8 prefill, and 8.00×8.00\times in FP8 decode. Across all four workloads, MSA2 achieves the highest throughput among the tested implementations and configurations.

### 3.2 Training Infrastructure

We optimize our training infrastructure for scalability, enabling reliable scaling across model size, cluster size, and context length. In large-scale training, any imbalance in execution time is amplified by synchronization overhead. Below, we present our load-balancing strategies for the MoE, vision-encoder, and attention components to sustain high Model FLOPs Utilization (MFU), together with an agent-driven fault-tolerance architecture that ensures training stability and maintains a high Effective Training Time Ratio (ETTR) (Kokolis et al., 2025).

Figure 7 provides an overview of our training scheduler. We decouple ViT execution from the LLM backbone (Meituan LongCat Team, 2025; Kimi Team et al., 2026). The ViT is replicated across all ranks, and its forward pass processes all visual inputs in the global batch before the LLM forward–backward schedule begins. Once the LLM schedule completes, we recompute the ViT activations and execute the ViT backward pass. ViT computation overlaps with the LLM’s parameter all-gather and gradient-reduction operations. The LLM backbone uses an interleaved combined-1F1B pipeline schedule together with expert parallelism (EP) and context parallelism (CP). To reduce activation memory, we employ selective recomputation (Chen et al., 2016; Korthikanti et al., 2023) rather than activation offloading, as host–device transfers would compete with RDMA-based MoE token dispatch and combine for shared interconnect and memory bandwidth. We further lower peak memory by releasing MoE activations, FC1 outputs, EP communication buffers, and permutation gradients immediately after their last use. We bound host submission lookahead relative to pipeline receive dependencies during the cooldown phase to prevent pending allocations from accumulating.

Figure 7: Overview of our training scheduler. (a) Interleaved combined-1F1B pipeline schedule for one training step with PP=4\mathrm{PP}=4, VPP=2\mathrm{VPP}=2, and 88 micro-batches, where numbers denote micro-batch IDs. (b) Detailed view of the boxed forward-and-backward (F&B) segment, illustrating the UltraEP replica operations and computation–communication overlap.

#### 3.2.1 Real-Time Redundant Experts

We adopt UltraEP (Wei et al., 2026), which replicates hot experts and reroutes tokens for every micro-batch and layer based on the exact post-gating load. Its original design keeps replication on the critical path: dispatch waits for replica weights, and compute kernels must reduce replica gradients before the next MoE layer begins. Both constraints conflict with interleaved combined-1F1B overlap, so we redesign the replica data path to support asynchronous weight synchronization and compute-light gradient reduction. The redesign remains compatible with DeepEP (Zhao et al., 2025) by obtaining its communicator from the framework, while eliminating the memory imbalance on ranks hosting hot experts.

Asynchronous weight synchronization.

Replica weights are needed only by the expert GEMM, not by dispatch. We therefore send them during the paired attention forward and wait for them only before the expert GEMM. Because dispatch no longer serves as an implicit barrier, a per-peer release/acquire protocol confirms that all incoming transfers have completed.

Compute-light gradient reduction.

Replica gradients must be reduced into the master’s buffer while compute-intensive attention backward is running. We batch these chunked transfers through the GPU’s DMA copy engines and pipeline them with a local reduction driven by an asynchronous bulk-copy unit, which leaves most of the compute capacity to the overlapped attention backward. This reduction starts only after the expert’s weight gradients are complete, including under delayed weight-gradient computation (Qi et al., 2024). We also remove the cross-rank wait before replicas clear their buffers, which was the main source of long-tail delays.

#### 3.2.2 Adaptive Load Balancing for Vision Encoder

Figure 8: Three-tier load balancing for the vision encoder, following one example through all tiers: DP-level sample reassignment, image-level LPT placement, and token-level ViT-CP for tail inputs. Each tier starts from the result of the previous one. Dashed lines mark the average load per rank. One bar per rank; each block is one input, labeled by its sample.

Even with ViT decoupled from the LLM backbone, ViT load imbalance can still hurt end-to-end efficiency. We therefore cascade three independently toggleable tiers from coarse to fine, each resolving residual imbalance from the tier above (Figure 8).

DP-level balancing.

Instead of binding samples to DP ranks by global batch position, we pre-assign samples to DP replicas and ranks by estimated ViT cost before loading, exchanging only per-sample metadata. Optional step-rotating, cross-node tie-breaking prevents large inputs from repeatedly landing on rank 0 or node 0.

Image-level balancing.

When resolutions and video lengths vary widely, whole samples remain too coarse. We migrate individual images from overloaded to underloaded ranks using min-heap longest-processing-time-first (LPT) scheduling (Graham, 1969), with a cost model quadratic in patch count to reflect attention compute.

Token-level balancing.

Because a single high-resolution image or long video can still dominate, we avoid the always-on overhead of static context-parallel splitting by using virtual CP groups that evaluate token load and tail severity each iteration and activate ViT-CP only when needed. Active groups shard only the transformer blocks along tokens and scale replicated weight gradients by the active CP degree.

#### 3.2.3 Load-Balanced Long-Context Training with MSA2

Figure 9:  Communication–computation overlap within MSA2 in the forward and backward passes. Context-Parallel framework for sparse attention.

We use CP in both pre-training and post-training. Building on MagiAttention (Tao and Huang, 2025), we design MagiSparse, a CP framework tailored to the indexer–sparse–KL attention pattern (Lai et al., 2026b). It achieves balanced CP computation without padding tokens and fully overlaps communication with computation through volume reduction and topology-aware collectives with low compute-unit overhead.

Figure 9 illustrates the basic computation–communication schedule. Each of the two MSA2 branches—the Index Branch and the Main Branch—contains computation stages that do not depend on remote history, which we use to overlap communication. In the forward pass, the index-KK exchange runs in parallel with main-branch projections, and the main-K​VKV exchange runs in parallel with indexer scoring and block selection. Once both complete, the Main Branch immediately executes sparse attention. The backward pass likewise exploits this cross-branch dependency structure, overlapping history exchanges and gradient reductions of one branch with the backward computation of the other.

KL backward prefetch.

With core-attention recomputation enabled, we extend communication overlap to interleaved combined-1F1B pipeline scheduling under inter-node MoE load imbalance and EP communication bottlenecks (Figure 10). Because the indexer KL backward pass depends only on forward tensors and saved statistics, it can execute before downstream attention gradients become available. Without prefetching, attention recomputation and KL-gradient computation wait on the MoE dispatch-backward dependency, leaving limited overlap for KV communication. Prefetching moves these operations ahead of the MoE dependency: it overlaps KK/K​VKV exchanges with the MLP forward pass, and overlaps attention recomputation and KL backward with MoE dispatch-backward communication. The main attention backward pass then reuses the prefetched results, while d​KdK and d​K​VdKV reductions overlap with the remaining backward computation to reduce communication-induced stalls.

Figure 10:  KL backward prefetch enables computation–communication overlap in 1F1B scheduling; timings are schematic, and dashed boxes mark exposed waits.

#### 3.2.4 Training Stability

Failures are routine rather than exceptional (Grattafiori et al., 2024; Kokolis et al., 2025; Wan et al., 2025b; Salpekar et al., 2026): expert-parallel and collective-communication timeouts, hardware ECC errors, and numerical NaNs, some caused by silent data corruption (Ma et al., 2025; Lei et al., 2026), all interrupt the job and force a restart. Each interruption wastes cluster time, and the total waste depends on how often failures occur and how long each one takes to resolve. We break down the time lost per failure as

 |  | Tlost=Tdetect+Tdiagnose+Trestart+Treload,T_{\text{lost}}=T_{\text{detect}}+T_{\text{diagnose}}+T_{\text{restart}}+T_{\text{reload}}, |  | (18)

where TdetectT_{\text{detect}} is the time to notice the failure, TdiagnoseT_{\text{diagnose}} the time to find its root cause, TrestartT_{\text{restart}} the time to bring the job back up, and TreloadT_{\text{reload}} the time to reload the last checkpoint and recover the progress lost since it was saved. Agent-driven root-cause analysis reduces TdetectT_{\text{detect}} and TdiagnoseT_{\text{diagnose}}, and removes recurring faults at their source. Fast recovery reduces TrestartT_{\text{restart}} and TreloadT_{\text{reload}}.

Agent-Driven Root-Cause Analysis.

Preventing recurring failures requires detecting faults and eliminating their root causes. Following prior production systems (Grattafiori et al., 2024; Wan et al., 2025b; Jiang et al., 2024), we build full-stack visibility through a three-layer telemetry infrastructure:

- •

Hardware layer. Performs hardware fault inspection, network diagnostics, and high-precision node monitoring to catch degraded GPUs, links, and nodes, including fail-slow anomalies (Xiong et al., 2024; Wu et al., 2025).

- •

Middleware layer. Deploys collective-communication and expert-parallel inspectors, py-spy (Frederickson, 2026), a GPU kernel debugger, and the PyTorch Flight Recorder (PyTorch, 2026) to capture transient execution and hang states that persist after job exit (Deng et al., 2025; Gu and others, 2026).

- •

Application layer. Integrates structured logging and periodic, fine-grained GPU event profiling into the training framework, timing every pipeline operation on every rank under a globally aligned clock (Jiang et al., 2024; Zhou et al., 2026).

Because manually correlating this heterogeneous telemetry does not scale, we pair an LLM agent—encoding expert diagnostic workflows as reusable skills—with specialized analysis tools to autonomously query metrics, inspect logs, and cross-check evidence across layers.

A central tool is MGraph(Ao et al., 2026), our all-rank dependency-graph execution analyzer. In synchronous training, one degraded GPU stalls dependent peers, making waiting ranks victims rather than root causes (Wu et al., 2025; Yao et al., 2025). MGraph maps runtime latencies onto an all-rank execution dependency graph, sharing graph templates across structurally identical ranks for fast full-cluster analysis. Using critical-path analysis and what-if replay (Lin et al., 2025)—resetting suspect operation latencies to healthy baselines to estimate recoverable step time—MGraph isolates root-cause operations and ranks while also supporting step-level profiling and optimization. Pairing the LLM agent’s cross-layer reasoning with MGraph’s precise execution modeling makes root-cause analysis fast and largely automated.

Minimizing Failure-Recovery Overhead.

After resolving the root cause, recovery incurs job startup overhead (TrestartT_{\text{restart}}) plus checkpoint reload and lost progress (TreloadT_{\text{reload}}). To shrink these costs, we prebuild C++ extensions into the container image, load compiled Triton (Tillet et al., 2019) kernels and autotuning results from a shared cache, fetch dataset indices once per node, and prefetch checkpoints into the page cache during initialization. Finally, a startup warm-up pass initializes collective communication and JIT kernels so one-time setup latency does not slow down the first iterations.

Because lost progress per failure is bounded by the checkpoint interval, we move checkpointing off the training critical path via asynchronous saving (Mohan et al., 2021; Wan et al., 2025a). Training stalls only while parameters and optimizer states are copied into pinned /dev/shm buffers; the trainer then passes buffer references to a background worker, avoiding costly inter-process GPU memory sharing under expandable allocator segments. These buffers also serve as a node-local, in-memory checkpoint tier (Wang et al., 2023) flushed asynchronously to persistent storage. Combined with cached metadata, skipped redundant validation, and iterative state-dict traversal, this supports much more frequent checkpointing and reduces progress lost per failure.

### 3.3 Inference Framework

Through the hardware-aware design of its MSA2 and MoE modules, M4 supports efficient deployment across diverse hardware platforms and can leverage DRAM or SSDs for runtime KV storage. In this section, we first present kernel- and execution-level optimizations, illustrated by our implementations on the Zhenwu M890 and Ascend 950DT supernodes. We then introduce MFlashKV, which alleviates HBM capacity constraints in long-context serving via SSD-backed KV storage while overlapping data fetching with model computation. Next, we describe attention–FFN disaggregation (AFD), which boosts concurrent decoding throughput on non-supernode devices by coordinating attention and expert batching, and power-aware tuning, which mitigates frequency throttling on downstream kernels under sustained high utilization. Finally, we present Fast MegaEngine for ultra-low-latency decoding.

#### 3.3.1 Kernel and Deployment Optimization on Domestic Supernodes

At the kernel and execution level, inference efficiency depends on both operator cost and the work exposed on the critical path. Using our deployments on the Zhenwu M890 and Ascend 950DT supernodes—where inter-device communication is extremely fast and compute and memory bandwidth are tightly balanced—we illustrate three complementary optimizations targeting sparse-attention computation, indexer scheduling, and tensor-parallel memory traffic. Together, these optimizations reduce redundant computation, overlap index selection with main-branch execution, and eliminate intermediate memory transfers, improving both kernel efficiency and end-to-end inference latency.

Speculative online softmax for MSA2 sparse attention.

This optimization exploits an empirical property of the indexer: tokens receiving high indexer scores largely coincide with those receiving high scores in main attention. Moreover, because TopK emits selected KV blocks in descending order of indexer score, the blocks visited first during sparse traversal almost always contain the true maximum, so the running maximum of the softmax rarely changes after the first block. Online softmax is in fact invariant to the choice of this reference value—as long as the numerator and denominator share the same reference mm, the result is independent of whether mm is the true maximum. Exploiting this property, our kernel speculatively accumulates unnormalized weights P=exp⁡(S−m)P=\exp(S-m) (where SS denotes the main-attention logits) under the assumption that mm requires no further updates, thereby eliminating per-block max reductions and output rescaling, the latter being particularly costly in long-sequence, many-block sparse regimes. The kernel falls back to the full online softmax update only when this assumption is violated. This fallback preserves numerical accuracy while accelerating the MSA2 kernel by roughly 10%.

Standalone placement of the 2-layer lookahead indexer.

M4 employs a 2-layer lookahead indexer originally designed to overlap indexer computation with communication. On domestic supernodes, however, inter-device communication is already so fast that such overlap yields limited benefit, leaving the indexer as a serialized step on the main model’s critical path. We therefore decouple the indexer from the main model and place it on a separate group of devices, using a device allocation ratio that allows indexer computation to proceed independently and in parallel with the main model’s forward path. This layout reduces end-to-end inference latency by about 10%, with less than a 2% reduction in throughput.

Fusing computation and communication in TP GEMMs.

In small-batch decoding, both the QK and O GEMMs are memory-bound because weight shards dominate memory traffic while the token count is small. We shard the QK GEMM along its output dimension and the O GEMM along its input dimension. Unlike a standard tensor-parallel (TP) setup, each device initially belongs to a different data-parallel (DP) group and therefore holds a different set of input tokens, requiring an additional token layout transformation and input quantization. We overlap this preprocessing with inter-device communication and launch the GEMM only once all input data is in place and the TP group has synchronized. To avoid repeated HBM traffic for intermediate results and the overhead of separate kernel launches, we fuse post-GEMM RMSNorm, RoPE, FP8 quantization, and KV-cache writes directly into the QK GEMM. Because the columns of a single 256-dimensional head are distributed across ranks and tiles, the kernel must wait until all tiles have been written before reading the peer-written columns to apply per-head RMSNorm. Similarly, we fuse the O GEMM with the subsequent reduce-scatter, eliminating the round trip in which each device’s partial sums are first written to HBM and then read back by a standalone reduction kernel. Overall, this optimization reduces end-to-end latency by approximately 8%.

#### 3.3.2 Scaling Long-Context Serving with MFlashKV

Beyond kernel efficiency, long-context concurrency depends on the capacity available for retained KV state. Even with M4’s compact KV representation, multi-turn sessions must preserve complete histories for changing sparse selections. MFlashKV extends this capacity through model–storage co-design. In its SSD-backed configuration, complete histories reside on local or remote SSDs, while HBM holds active sessions’ compressed indices, pinned sink and local blocks, and cached historical KV. This organization retains frequently accessed state close to computation while allowing cold histories to grow beyond HBM capacity.

Figure 11: MFlashKV execution timeline. The lookahead indexer selects blocks for layer nn during layer n−2n-2. Separate I/O submission and completion kernels overlap asynchronous SSD reads with intervening computation, making selected KV available before attention consumes it. No I/O polling kernel remains resident while reads are in flight.Cache planning and early fetching.

Figure 11 illustrates the overlap between model execution, index selection, and SSD reads. MFlashKV uses the actual block selections produced by MSA2’s lookahead (Equation 6) to plan reads before target-layer attention. Within each request and layer, the planner deduplicates selections across query positions, resolves cache hits, and reserves HBM slots for distinct missing historical blocks. Prefill selections warm the decode cache to reduce initial miss traffic. The compressed index remains in HBM, while the page-aligned KV layout (Section 3.1) provides a common 4 KiB unit for reads and cache allocation. Reserved slots remain protected through attention’s last use. Attention starts only after all selected blocks are ready, so late reads cause waiting without changing the model’s selection.

GPU-driven asynchronous I/O.

Our GPU-driven I/O engine batches accesses to local and remote SSDs without per-I/O CPU processing at either endpoint. A submission kernel issues the planned reads and returns, allowing model computation to proceed without a continuously resident I/O polling kernel. Before the consuming attention executes, a separate completion kernel validates completions and establishes data visibility in the reserved HBM slots. This separation uses the lookahead window to overlap storage access with preceding computation while limiting interference with model execution. MFlashKV thereby expands long-context storage capacity and confines transfers to the selected working set. Our companion paper, MFlashKV, further details the cache management policies, local and remote I/O protocols, and evaluation of the integrated serving system.

#### 3.3.3 Attention-FFN Disaggregation for Decoding

For concurrent decoding, we improve aggregate throughput on non-supernode devices by batching tokens across requests. Colocation of attention and MoE couples their batch sizes and parallel configurations, despite their different efficient operating points. Attention–FFN disaggregation (AFD) separates them into GPU pools connected by micro-batch pipelining, allowing small attention micro-batches to feed larger expert batches. Earlier designs assume memory-bound full attention with KV traffic growing linearly with context length, using heterogeneous GPUs (Zhu et al., 2025) or relaxed MoE sparsity without speculative decoding (StepFun Team, 2025).

Architectural Asymmetry in Saturation

Each routed expert has hidden dimension h=7168h{=}7168 and intermediate dimension f=5120f{=}5120 (Section 4.2). Block-scaled FP4 quantization uses β4\beta_{4} per element, including scaling metadata. A SwiGLU routed expert processing nen_{e} tokens performs 6​h​f​ne6hf\,n_{e} FLOPs against 3​β4​h​f3\beta_{4}hf weight bytes. With gate/up projection, SwiGLU, and FP4 output quantization fused in FC1, followed by FC2 with BF16 output, the modeled activation traffic is c=β4​h+2​β4​f+2​hc=\beta_{4}h+2\beta_{4}f+2h bytes per token: one FP4 FC1 input read, one FP4 intermediate write/read, and one BF16 FC2 output write. The resulting arithmetic intensity is

 |  | IFFN​(ne)=6​h​f​ne3​β4​h​f+c​ne=Imax​nene+n1/2,I_{\mathrm{FFN}}(n_{e})=\frac{6hf\,n_{e}}{3\beta_{4}hf+c\,n_{e}}=\frac{I_{\max}\,n_{e}}{n_{e}+n_{1/2}}, |  | (19)

where Imax=6​h​f/cI_{\max}=6hf/c is the asymptotic arithmetic intensity and n1/2=3​β4​h​f/cn_{1/2}=3\beta_{4}hf/c tokens is the half-saturation scale. For ne≪n1/2n_{e}\ll n_{1/2}, expert weight traffic dominates, so the FFN can process substantially more tokens with only a modest increase in latency.

Under colocated decoding with expert-parallel width DD, each data-parallel attention rank serves BcoB_{\mathrm{co}} concurrent requests. Top-KK routing activates K=4K{=}4 experts per token out of E=384E{=}384 routed experts, giving mean expert load neco=s​K​D​Bco/En_{e}^{\mathrm{co}}=sKDB_{\mathrm{co}}/E under balanced routing. Increasing expert load toward the compute-bound regime therefore admits three approaches. Increasing BcoB_{\mathrm{co}} enlarges each attention rank’s batch, but is constrained by latency SLOs. Increasing DD aggregates tokens from more ranks, but also increases inter-node communication fan-out; particularly at large batches, dispatch and combine can become bottlenecks and reduce throughput. AFD instead aggregates tokens from multiple attention ranks into a fixed-width FFN group, allowing the FFN to process larger batches without increasing the attention-side batch or widening the expert group.

Specifically, let bb be the micro-batch request count per attention rank, RAR_{A} the number of attention ranks, and gg the number of EP16 FFN groups, containing RF=16​gR_{F}=16g FFN ranks in total. Balanced aggregation gives

 |  | neAFD=s​K​b​(RA/g)E≈b​RA12​g,n_{e}^{\mathrm{AFD}}=\frac{sKb(R_{A}/g)}{E}\approx\frac{bR_{A}}{12g}, |  | (20)

where neAFDn_{e}^{\mathrm{AFD}} is the mean token count per expert in an aggregated micro-batch. Attention micro-batches can thus remain near their efficient saturation range while aggregation improves FFN utilization with only a modest latency increase. Useful aggregation is ultimately bounded by combine throughput before the FFN reaches compute saturation.

Co-Design with Model and Runtime

With sufficient micro-batches in flight and full stage overlap, steady-state throughput is determined by the slowest of attention, FFN computation, and communication, with respective stage times TAT_{A}, TFT_{F}, and TCT_{C} and a pipeline interval governed by max⁡(TA,TF,TC)\max(T_{A},T_{F},T_{C}). GPU-direct dispatch and combine, however, contend with local kernels for compute units and HBM bandwidth. Four co-designed optimizations translate improved expert utilization into net throughput gains:

- •

Cross-micro-batch shared-expert fusion. Unlike pure-routed MoEs, M4 runs a local shared expert on each attention rank. Its output is not consumed until the routed dispatch–FFN–combine path completes, before the next layer’s attention. This permits shared-expert inputs from multiple micro-batches to be fused into a single GEMM, amortizing weight reads and reducing per-micro-batch execution cost.

- •

Small-batch MSA2 kernels and INT8 combine. The attention pool executes MSA2 kernels tuned for small batches near compute saturation, while INT8 quantization halves combine traffic relative to 16-bit transfers, reducing attention and communication latency.

- •

Two-level balancing. Coarse provisioning matches attention and FFN processing capacities. Runtime tuning adjusts micro-batch count and size within the FFN’s flat memory-bound latency regime to maximize throughput without exposing communication overhead.

- •

EP16 FFN groups. We choose the FFN group width to balance layer latency against attention-side batching efficiency. EP8 doubles the FFN weight-read time relative to EP16, increasing per-layer latency and limiting decoding TPS. Across the relevant EP configurations, combine becomes the bottleneck before the FFN reaches its compute roofline, limiting the useful token count per expert. Figure 12 illustrates this constraint: EP32 provides no larger useful per-expert token batch than EP16, while approximately halving the FFN–combine crossover time. To benefit from the shorter FFN stage time TFT_{F}, attention time TAT_{A} must also decrease; otherwise attention becomes the pipeline bottleneck. Reducing TAT_{A} requires smaller per-rank attention micro-batches in this operating regime, which pushes attention below its efficient saturation range and reduces GPU utilization and end-to-end throughput. EP16 therefore keeps FFN layer latency low while retaining sufficiently large attention micro-batches for efficient execution.

Figure 12: Relative FFN and INT8 combine costs across EP widths. (a) Increasing EP width reduces the FFN–combine crossover load and stage time. (b) Expressing load per expert and dividing stage time by the local expert count reveal a common communication-limited crossover, before the FFN reaches its compute roofline. Wider EP thus shortens the stage time without increasing the useful per-expert token limit. Axes are normalized within each panel; absolute token counts and latency scales are omitted. Curves are analytical estimates using the fused activation-traffic accounting in Equation 19, rather than measurements.

#### 3.3.4 Power-Aware Kernel and Pipeline Optimization

By eliminating memory stalls and pipeline bubbles, the designs in Sections 3.1 and 3.3.3 keep accelerators continuously busy, so sustained prefill runs reach the device power limit before they reach the compute roofline. Under this power wall, isolated operator latencies cease to predict end-to-end latency additively, which motivates a shift from isolated latency tuning to power-aware programming across the inference workflow.

From Throttling Observations to Cross-Operator Coupling

During sustained prefill, compute-intensive QKV and output projections run at a constrained frequency from the first layer, whereas medium-intensity kernels, MSA2 attention and MoE grouped GEMMs, begin near the nominal boost frequency and slow down progressively over subsequent layers. Microbenchmarks attribute this behavior to two interacting timescales of hardware power management: a fast protection mechanism that limits frequency under high instantaneous power demand and a slower adaptive control mechanism that adjusts operating frequency based on accumulated power consumption over multiple observation windows. Because the resulting frequency state is shared across processing resources, power-hungry projections leave a reduced frequency state that penalizes subsequent attention and MoE kernels. Multi-layer prefill ablations isolate this coupling. Replacing the projections with duration-matched placeholders-sustained tensor computation and memory activity maintained below the effective power constraint accelerates the unchanged downstream operators by approximately 10%10\% through higher operating frequencies, exceeding what bypassing the projections altogether achieves. Shaping a kernel’s power can thus benefit its successors more than removing its work. Its pipeline cost includes a power externality through the frequency state inherited by subsequent kernels.

Power-Aware Programming across the Inference Workflow

Treating frequency as a shared pipeline state reshapes how we write, schedule, and benchmark inference kernels:

- •

Accepting hardware throttling rather than dodging it. Dynamic power scales approximately as Pdyn∝fclkκP_{\mathrm{dyn}}\propto f_{\mathrm{clk}}^{\kappa}, where fclkf_{\mathrm{clk}} is operating frequency and κ>2\kappa>2 is the effective exponent over the voltage–frequency range considered. For frequency-scaling workloads, energy per operation therefore scales as Eop∝Pdyn/fclk∝fclkκ−1E_{\mathrm{op}}\propto P_{\mathrm{dyn}}/f_{\mathrm{clk}}\propto f_{\mathrm{clk}}^{\kappa-1}: allowing hardware-managed frequency reduction provides an efficient means of reducing power demand. Empirically, it also preserves throughput more effectively than explicit resource restrictions. Limiting active compute resources or serializing the pipeline can eliminate operation at the power limit, but increases the constrained kernels’ own latency by approximately 6060–150%150\%; idle bubbles sacrifice more computational throughput than subsequent stages can recover. In our measurements, these alternatives yield strict performance regressions.

- •

Energy-centric kernel tuning for spillover gains. Rather than chasing isolated speed on frequency-insensitive, power-constrained projections, we minimize their EopE_{\mathrm{op}} at fixed arithmetic workload via tile ordering, data-layout transformations, and cooperative data reuse to reduce off-chip memory traffic and cache accesses. Lowering memory traffic and energy consumption in the attention output projection frees power budget that the hardware power-management mechanism can translate into higher operating frequencies for subsequent MSA2 and MoE kernels, reducing multi-layer prefill latency by nearly 6%6\%, with over half of the improvement coming from faster downstream operators.

- •

Pipeline-level power budgeting and evaluation. In multi-stream compute–communication overlap (Section 3.3.3), whenever communication lies on the critical path, deliberately reducing the concurrent compute stream’s resource utilization lowers its power demand and preserves operating-frequency headroom for critical-path execution. Correspondingly, candidate kernels are evaluated at full-stage or end-to-end scope rather than in isolation, interleaved in ABBA order to mitigate thermal and frequency-history drift, and profiled against measured operating frequencies: a locally neutral or slightly slower kernel is adopted whenever the downstream frequency recovery it enables outweighs its local cost.

#### 3.3.5 Fast MegaEngine for Small-Batch Decoding

The preceding discussion focuses on maximizing aggregate throughput through request batching. Interactive and agentic serving also requires high per-request token generation rates at small batch sizes, where weight traffic and fixed execution overheads have limited amortization across requests. We address this regime through persistent megakernels and GPU specialization.

Our implementation uses eight-way tensor parallelism to partition the weight traffic, executes the decoding step as one chain of persistent kernels to reduce launch and synchronization overheads, and dedicates one of the eight GPUs to the indexer so that block selection runs one layer ahead of the attention it serves.

Persistent Megakernels.

In the implementation described here, each layer executes as two persistent kernels per GPU, an attention-side and an MoE-side kernel, each a grid of one workgroup per compute unit (Figure 13). Workgroups take fixed roles per phase and split into consumer thread groups that drive the matrix unit MMAs and producer thread groups that stream weight pages and KV rows through the asynchronous bulk-copy engine into a barrier ring and carry the cross-rank records. Tensor parallelism is folded into the kernels: the all-reduce of the output projection and of the MoE output is a reduce-scatter and an all-gather over the slice that each rank owns, carried out by pushing 16-byte epoch-tagged records straight into the destination rank’s arena, a buffer mapped into the address space of every GPU; the receiving workgroup polls only the tags it needs and reads data and tag in one single-copy-atomic load. No kernel uses a grid barrier or a collective library, and no step synchronizes with the host. The 136 kernels of a 68-layer step (137 on the indexer rank) form one chain of early dependent kernel launches: a kernel’s consumer threads wait for the predecessor grid just before they trigger the successor rather than at kernel entry, so the workgroups that finish early hand their compute units to the next kernel while the predecessor drains, and the next layer’s normalization workgroups rebuild their input from the owners’ all-gather records without waiting for the predecessor grid. The step replays as two captured execution graphs with no host work between them.

Figure 13: Decoding timeline of the persistent kernel chain, illustrated for single-request decoding (B=1B=1). From layer 2 on, each layer is two persistent kernels per GPU (outlined), chained by early kernel launch; hand-offs across GPUs are epoch-tagged records pushed into peer-mapped GPU memory (within a GPU also release/acquire counters and per-token stamps), and the tensor-parallel all-reduces (hatched boxes marked AR) run inside the kernels. Rank0 serves the Index Branch: in the kernels of layer nn it scores and selects the blocks of layer n+1n{+}1 from 𝒙n−1′\bm{x}^{\prime}_{n-1} and pushes the block IDs to other ranks, whose attention kernel of layer n+1n{+}1 prefetches exactly the selected KV blocks while its consumers normalize and project.Dedicated Indexer Rank.

The 2-layer indexer lookahead provides the dependency slack needed to overlap index selection and KV loading. In the ultra-low-latency configuration, we exploit this lookahead by running the Index Branch on a dedicated GPU ahead of the Main Branch. Rank0 holds the index projections and the compressed index cache of all 68 layers and serves the index heads alone; other ranks share the 128 query heads of the Main Branch. The Index Branch of layer n+1n{+}1 takes 𝒙n−1′\bm{x}^{\prime}_{n-1}, which is final once the MoE kernel of layer n−1n{-}1 has formed it, so rank0 computes the index of layer n+1n{+}1 inside the kernels of layer nn (Figure 13): its attention-side kernel normalizes 𝒙n−1′\bm{x}^{\prime}_{n-1} from a three-slot residual ring, projects, quantizes and appends the index keys.

The exact top-128 selection runs on MoE workgroups that have no routed-expert work, and the block IDs are pushed as records into the attention ranks’ arenas of layer n+1n{+}1. When their attention kernel of layer n+1n{+}1 starts, its producer thread groups find the block IDs already published and, once the predecessor MoE has drained, prefetch exactly the 2,048 recalled tokens while the consumers normalize and project. The first two layers select blocks from their own inputs on the critical path. From layer 2 on, context-dependent index selection largely overlaps with Main Branch attention.

## 4 Pre-Training

### 4.1 Data Construction

Our pre-training corpus spans web documents, books, scholarly literature, PDFs, code, video, and domain-specific visual data. We enhance all text-data pipelines with image-aware processing, including heuristic image filtering, image deduplication, image–text relevance assessment, and model-based image–text quality scoring. To further strengthen the model’s visual understanding, we construct large-scale, task- and domain-specific visual datasets covering alt-text generation, image captioning, visual grounding, OCR, video understanding, GUI interaction, and visual coding. By jointly training on these unified text, code, and interleaved visual–text sequences from the outset of pre-training, the corpus establishes a strong native multimodal foundation for subsequent long-context mid-training and agentic post-training.

### 4.2 Training Setups

Model Architecture.

M4 has a hidden size of 7,168 and comprises 68 layers, of which the first four are dense layers. All attention layers adopt MSA2, with the first two layers omitting indexer lookahead. Each attention layer uses 128 query heads and a single KV head with a head dimension of 256; in the Main Branch, the block size is 16 and 2,048 tokens are retrieved per query. The Index Branch uses 16 query heads and a single key head with a head dimension of 128. Each MoE layer comprises 384 routed experts with top-4 routing alongside one shared expert, where each expert has an FFN intermediate size of 5,120.

Training Strategy.

We use zero-centered RMSNorm and apply weight decay to the QK-Norm parameters. Optimization follows a Warmup–Stable–Decay (WSD) (Hu et al., 2024) learning-rate schedule with a peak learning rate of 2×10−42\times 10^{-4} and a weight decay of 0.1. For the visual branch, the ViT is first pre-trained on in-house image–text data following the CoCa framework (Yu et al., 2022), jointly optimizing image–text contrastive and autoregressive captioning objectives while progressively increasing input resolution. The encoder is subsequently integrated into a VLM for further multimodal training, during which its absolute positional embeddings are replaced with 3D RoPE. For M4, we transfer only the vision encoder weights from this VLM checkpoint and initialize the multimodal projector from scratch; both the vision encoder and projector are then trained jointly with the LLM, with the ViT learning rate set to one-tenth of the LLM learning rate. The pre-training context length is 24K tokens.

## 5 Mid-Training

### 5.1 Data Construction

In addition to natural corpora from pre-training, agentic trajectory data is introduced during mid-training and spans the domains targeted by downstream agentic tasks. Before entering the mixture, all trajectories pass through a processing pipeline consisting of filtering, deduplication and decontamination, refinement, and diversity control. Specifically, we filter out sensitive or toxic content, and low-quality samples; apply exact and fuzzy deduplication to remove identical and near-duplicate trajectories; and decontaminate the data against evaluation benchmarks to prevent test-set leakage. Rather than discarding every imperfect sample, we refine trajectories at both the trajectory and turn levels—rewriting low-quality segments or masking flawed turns out of the training loss. Finally, we monitor and rebalance data composition across domains, agent harnesses, and query distributions. We construct high-quality trajectory data around four complementary objectives: long-context understanding, broad coverage of capabilities and environments, sufficient depth on frontier-level tasks, and robust generalization across deployment settings.

Long-Context Understanding.

To strengthen long-context understanding, we construct data around atomic capabilities, including information retrieval, information aggregation, and reasoning over long inputs. Building on these, we use an iterative agentic loop pipeline to construct complex tasks for scenarios such as multi-document understanding and multi-step reasoning. Through these tasks, the model learns to combine these capabilities to solve complex long-context problems.

Broad Capability and Environment Coverage.

The trajectory data covers both foundational capabilities and downstream agentic tasks. For foundational capabilities, we curate diverse data spanning instruction following, multimodal perception, general reasoning, and safety alignment. For downstream agentic tasks, we construct executable environments parameterized along three axes (task, file system, and operating system) and collect trajectories within them. Together, these sources cover six core verticals: Coding, Cowork, Computer-Use Agents (CUA), Design, Recursive Self-Improvement (RSI), and Cyber.

Frontier-Level Depth and Long-Horizon Planning.

Beyond broad coverage, we specifically target complex tasks that require sustained planning over hundreds of interaction turns. In close collaboration with leading domain experts, we co-design high-fidelity working environments and curate expert-grade trajectories, so that both the environment dynamics and the task complexity reflect real-world frontier challenges. Training on these trajectories equips the model with meaningful exploration priors for tackling difficult problems during post-training.

Generalization Across Harnesses and Reasoning Effort Levels.

To remain robust across deployment settings, the model is trained on dozens of external agent harnesses, including Claude Code (Anthropic, 2026a), Codex (OpenAI, 2026a), OpenCode (OpenCode, 2026), Pi (Zechner, 2026), and WorkBuddy (Tencent, 2026), which expose it to a wide range of interfaces and tool-use protocols. In parallel, we perform targeted optimization for our native harness, MiniMax Code, to deliver a strong end-to-end experience. We further train the model to operate at five explicit reasoning effort levels: low, medium, high, xhigh, and max.

### 5.2 Training Recipe

Mid-training proceeds in three consecutive stages, each initialized from the final checkpoint of the previous one. The context window is extended with YaRN (see Section 2.4.4). In every stage, the YaRN scale factor is set relative to the original 24K pre-training length rather than compounded from the previous stage, and the optimizer state is re-initialized at the start of the stage. The target context length grows from 24K in pre-training to 192K in Stage 1 and 1M in Stage 2, and the length distribution of the data mixture is adjusted accordingly. In each stage, we tune the sampling ratio of each length bucket so that samples in the newly unlocked length range contribute sufficient training tokens, while shorter samples remain in the mixture.

Stage 1: Long-Context and Agentic Foundation.

Starting from the final pre-training checkpoint, Stage 1 extends the context window to 192K tokens and introduces trajectory data at scale, with the learning rate warmed up and then decayed linearly. The mixture keeps natural data heavily represented for two reasons: long natural documents provide the long-range dependencies that context extension relies on, and replaying pre-training data limits forgetting of general capabilities as the mixture shifts toward agentic data.

Stage 2: Million-Token Extension.

Stage 2 further extends the context window to 1M tokens, holding the learning rate constant at the final value of Stage 1. It keeps the same balance between natural and trajectory data as Stage 1, while the length distribution is re-tuned for the 1M target. By the end of this stage, the model is expected to handle million-token contexts and to have learned the structure of agentic interactions, so that Stage 3 can concentrate on trajectory quality and coverage rather than on teaching the format from scratch.

Stage 3: Supervised Fine-Tuning.

Stage 3 performs SFT (Ouyang et al., 2022) on the trajectory-dominated SFT data in our ChatML format, keeping the same YaRN configuration as Stage 2 and using a short learning rate warmup followed by cosine decay. This stage yields a robust and versatile starting point for large-scale post-training (DeepSeek-AI, 2025a; Kimi Team et al., 2025b; Yang et al., 2025).

## 6 Post-Training

Post-training for M4 is engineered around RL scaling: reliably and predictably turning post-training compute into frontier agentic intelligence on a 2.74T-parameter model. Sustaining RL gains at this scale depends on co-designing three tightly coupled pillars across data, algorithms, and infrastructure: comprehensive automated RL task synthesis (MSynth), a two-stage training paradigm combining domain-specialized RL with multi-teacher on-policy distillation (MOPD), and robust, high-efficiency infrastructure (Forge). We organize these pillars across four subsections:

- •

MSynth: Scalable, Standardized, and Comprehensive RL Task Synthesis (Section 6.1). Sustained RL scaling hinges on a large, comprehensive, and high-quality supply of training tasks. To this end, we build MSynth, a fully automated task synthesis system spanning all target domains. MSynth centers on a standard pipeline that mines diverse real-world scenarios into large-scale, standardized Harbor-format (Harbor Framework Team, 2026) RL tasks, followed by an automated downstream refinement loop (Mill) that iteratively reduces task and verifier false positives and false negatives while closing reward-hacking loopholes. Complementing this broad backbone, MSynth integrates three targeted pipelines: synthesizing tasks for underperforming categories, extracting failure patterns from de-identified online trajectories to construct new task seeds, and reconstructing real failure scenarios directly from opt-in internal workspace snapshots, each passed through Mill for the same automated verification and refinement. Because every pipeline executes end to end without manual bottlenecks, MSynth scales verifiable RL data continuously alongside training compute.

- •

Domain-Specialized Reinforcement Learning (Section 6.2). To push capability ceilings across diverse agentic scenarios without cross-domain interference, we first train 28 domain-specialized RL experts in parallel (DeepSeek-AI, 2025a; MiniMax, 2025; Kimi Team et al., 2025a; GLM-5 Team et al., 2026). Running long-horizon RL across 28 specialized tracks on a 3T-class model poses major challenges in training stability, token efficiency, and training efficiency. We introduce targeted algorithmic optimizations to overcome these bottlenecks, achieving smooth, non-saturating capability gains with markedly stronger token efficiency across individual specialist domains.

- •

Multi-Teacher On-Policy Distillation (Section 6.3). To unify these specialists into a single general-purpose model, we next consolidate their capabilities via multi-teacher on-policy distillation (MOPD) (DeepSeek-AI, 2025b; LLM-Core Xiaomi, 2026; Ma et al., 2026). Merging 28 domain experts on a 3T-class model introduces severe challenges in cross-domain generalization, optimization stability, and distillation efficiency. Our algorithmic optimizations consolidate all 28 experts into one generalizable model that matches or slightly exceeds individual specialist ceilings at a fraction of standard distillation compute.

- •

Forge: Robust and High-Efficiency Post-Training Infrastructure (Section 6.4). Executing million-token, multi-turn rollouts alongside 28 specialized experts on a 2.74T model far exceeds conventional synchronous RL loops. Built for stability, efficiency, and flexibility, Forge unifies predictive rollout scheduling, in-place prefill/decode hot-switching, and Fast MegaEngine long-tail decoding with bidirectional rollout-training co-optimization (Tree-MSA, rollout-driven EPLB, DSpark with RAR, and a shared Vision Encoder). A unified memory-plane Checkpoint Service further powers delta-based expert hot-switching and fine-grained online fault tolerance, while its integrated agent execution layer (AFlow) onboards arbitrary external harnesses and sandboxes without modification, sustaining high cluster utilization across diverse accelerators.

Built for Continuous RL Scaling.

Together, MSynth, our two-stage domain-specialized RL and MOPD paradigm, and Forge are built for continuous RL scaling, and M4 represents only the beginning of this trajectory. Across all 28 expert tracks and MOPD consolidation, M4’s post-training RL consumed only 21% of the pre-training compute budget, yet performance across core agentic benchmarks continues to climb steadily without clear signs of saturation. Crucially, these three pillars jointly remove the structural bottlenecks that typically stall RL scaling: MSynth continuously expands high-quality verifiable tasks while converting real-world failures into targeted training fuel; domain-specialized RL pushes specialist frontiers across diverse domains while MOPD consolidates them with near-zero capability loss, supporting expansion from 28 to hundreds of expert tracks as well as multi-cycle RL-and-distillation iterations; and Forge sustains robust, high-efficiency RL execution across heterogeneous accelerator pools. As illustrated in Figure 2, with all three pillars working in concert, investing additional RL compute can continue to drive healthy, non-saturating intelligence gains well into the unexplored compute regime.

### 6.1 MSynth: Scalable, Standardized, and Comprehensive RL Task Synthesis

#### 6.1.1 System Overview

Sustained RL scaling requires a continuous, high-throughput supply of verifiable tasks that cover broad real-world competence while actively targeting frontier capability gaps. To achieve this without manual bottlenecks, we build MSynth, a fully automated, end-to-end RL task synthesis system spanning all target agentic domains. Across every domain, MSynth represents tasks in a standardized Harbor format (Harbor Framework Team, 2026) formalized as a self-contained (Query,World,Verifier)(\text{Query},\text{World},\text{Verifier}) triplet: the Query states the user objective in natural, solution-agnostic terms; the World provides an isolated, reproducible execution environment (such as a container image, workspace snapshot, virtual desktop, or multi-service network) containing all accessible files, tools, and states; and the Verifier grades the final state or deliverable via executable assertions, test suites, or fine-grained rubrics while remaining strictly hidden from the policy during rollout.

Figure 14: Overview of the MSynth RL task synthesis system.Left (Coverage): Four agentic domains (Coding, Cowork, Computer Use, and Cybersecurity) are standardized in Harbor format as (Query,World,Verifier)(\text{Query},\text{World},\text{Verifier}) triplets. Center (Synthesize): A broad Standard Pipeline mines real-world scenarios, while three Targeted Pipelines synthesize tasks from weak categories, de-identified online failure patterns, and opt-in internal workspace snapshots. Right (Refine): All candidates pass through Mill, a context-isolated Author →\rightarrow Solver →\rightarrow Reviewer loop that reduces false negatives (FN) and false positives (FP) before promotion to the RL training pool. A continuous feedback loop routes newly observed failure signals back into the targeted pipelines.

As depicted in Figure 14, MSynth is organized into three tightly coupled architectural components:

- 1.

Standard Pipeline (Broad Backbone): Continuously mines diverse real-world scenarios and provisions executable sandboxes to generate large-scale, standardized Harbor-format candidate tasks.

- 2.

Three Targeted Pipelines (Gap-Driven Complement): Close the data–model feedback loop by generating targeted Harbor candidates from three complementary sources: (i) synthesizing tasks for underperforming capability categories, (ii) extracting recurring failure patterns from de-identified online trajectories to construct new task seeds, and (iii) reconstructing real failure scenarios directly from opt-in internal workspace snapshots.

- 3.

Mill (Unified Automated Refinement Loop): Every candidate task, whether produced by the standard pipeline or any of the three targeted pipelines, passes through Mill for uniform verification and iterative refinement. Driven by an automated, context-isolated Author →\rightarrow Solver →\rightarrow Reviewer loop, Mill iteratively narrows the task–verifier gap while systematically reducing both false negatives (legitimate solutions rejected due to ambiguous specifications, flaky environments, or overly brittle assertions) and false positives (incorrect or shortcut solutions accepted due to weak tests, reward leakage, or reward-hacking loopholes) before promoting tasks into the RL training pool.

Because upstream sourcing, targeted seed generation, Harbor packaging, and Mill refinement all run end to end without manual bottlenecks, MSynth scales verifiable RL training data continuously alongside training compute.

#### 6.1.2 Multi-Domain Coverage

All target domains in our post-training suite follow this same MSynth pipeline, sharing the standardized Harbor interface and Mill refinement loop while adapting their execution worlds and verification signals to domain-specific needs. In Coding, tasks are built from real-world repositories, pull requests, and coding-agent failure trajectories and graded by deterministic test suites (detailed in Section 6.1.3). In Cowork, agents complete professional workflows across file systems, runtimes, and office applications, verified via executable state assertions for objective checks and fine-grained rubrics for open-ended deliverables. In Computer Use, environments span interactive full-stack websites across diverse verticals alongside Linux, macOS, and Windows virtual desktops hosting a wide range of professional applications, supporting both GUI and hybrid actions with user-simulator clarification. In Cybersecurity, MSynth provisions multi-language containers covering CLI tools, web services, microservices, databases, and Active Directory networks to train end-to-end workflows (including code auditing, reverse engineering, cryptanalysis, and threat hunting) with expert-grounded executable verifiers (Bhatt et al., 2023; Zhang et al., 2025).

#### 6.1.3 Case Study: Automated Coding Task Synthesis via MSynth

Figure 15: Detailed workflow of the Mill refinement loop. Mill holds the problem statement (instruction.md) and base image (environment/) fixed while refining the verifier (tests/) and proof artifacts (traps/, alternatives/) across four automated stages. (1) Requirement-Driven Authoring builds a blind alternative before aligning tests and crafting single-requirement traps. (2) Mechanical Validation runs an agent-free gate checking reference reproducibility, no-op failure, trap rejection (false positives, FP ↓\downarrow), and alternative acceptance (false negatives, FN ↓\downarrow), triggering in-attempt repair on mismatch. (3) Blind Rollout Review audits verifier-blind Solver rollouts with an isolated Reviewer to grade each trial as correct, FN, or FP. (4) State-Controlled Iteration routes bounded attempts into clean, usable, disputed, or unsolvable outcomes to promote verified tasks or discard unrecoverable ones.

To illustrate how each module in Figure 14 operates in practice, we walk through the Coding instantiation of MSynth across the standard pipeline, the three targeted pipelines, and the shared Mill refinement loop.

Standard Pipeline: Large-Scale Repository Mining and Harbor Packaging.

Backed by a curated multi-language GitHub repository and pull-request lake, the standard pipeline turns real-world PRs into executable Harbor candidates through four stages: curation, environment and signal verification, specification synthesis, and anti-hack packaging (Yang et al., 2024; Pan et al., 2024). It first filters active repositories and merged PRs with balanced sampling, builds per-repository base images using randomized workspace paths (preventing overfitting to fixed directory layouts), and splits each PR cleanly at the file level into a reference code patch and a candidate test patch. On each pre-fix commit, an environment agent provisions dependencies and test-parsing scripts; repeated multi-sandbox runs then filter out flaky tests and unstable setups while classifying deterministic fail-to-pass (F2P), newly added missing-to-pass (M2P), and pass-to-pass (P2P) transitions with PR-relevance checks. Next, a specification agent aligns issue descriptions with verified test coverage to write solution-agnostic, leak-free problem statements, followed by semantic-preserving multilingual and stylistic augmentation. Each instance is finally packaged into Harbor format with pre-rollout Git history sanitization and isolated dual-container grading to guard test paths against tampering. While this upstream pipeline scales runnable environments and passing oracles reliably, residual specification–verifier gaps and subtle reward-hacking surfaces remain for Mill to resolve.

Targeted Pipelines: Three Feedback-Driven Synthesis Channels.

Complementing uniform repository mining, MSynth runs three parallel targeted pipelines (Figure 14, lower left), each outputting standardized Harbor candidates for Mill.

Weak-Category Synthesis closes systematic gaps across specific coding task types and technical domains (such as multi-file refactoring, performance optimization, codebase migration, or underrepresented language ecosystems) that are sparsely covered under natural PR frequencies. The pipeline first profiles policy performance by task taxonomy and ecosystem to pinpoint underperforming categories, then queries the curated repository and PR data lake specifically for codebases and historical changes matching those profiles. Reusing the same automated environment provisioning, deterministic F2P/M2P/P2P signal extraction, solution-agnostic query synthesis, and anti-hack Harbor packaging as the standard pipeline, it concentrates synthesis throughput on challenging, under-covered workflows before forwarding candidates to Mill.

Online Failure-Pattern Mining converts recurring errors from de-identified external deployments into verifiable tasks despite the absence of container snapshots (as external usage runs inside diverse third-party harnesses). The pipeline first abstracts recurring failures into textual pattern seeds summarizing the trigger context and expected behavior, then samples pre-built lake repositories passing an active repo-fit check that verifies concrete code triggers and publicly grounded constraints. An authoring agent constructs a complete Harbor task on each fitting repository (with script or rubric verifiers, alternative solutions, and a trap reproducing the mistake), followed by mechanical validation and target-model trigger calibration: tasks where repeated policy rollouts do not reproduce the mistake are discarded directly rather than made artificially harder, and surviving candidates pass a pattern-alignment review before entering Mill.

Workspace Snapshot Replay, in contrast to trajectory-only online data, leverages opt-in internal coding feedback where the initial workspace snapshot is available under compliance safeguards. Rather than abstracting a failure pattern and transferring it onto a different public repository, this pipeline filters and annotates raw trajectories to isolate genuine coding failures, directly restores the captured workspace snapshot as the initial Harbor container image (sanitizing sensitive or solution-leaking artifacts), and synthesizes a solution-agnostic specification together with executable behavioral and regression verifiers anchored in the restored environment. This preserves complex local dependency trees, build configurations, and workspace states that cannot be faithfully recreated from trajectory logs alone.

Empirically, training exclusively on narrow targeted batches risks distribution shift and regression on broad coding competence; we therefore co-train Mill-verified targeted tasks with the broad standard-pipeline pool so targeted fixes reinforce overall generalization.

Mill: Unified Automated Verification and Refinement.

All Harbor candidates from the standard and targeted pipelines converge into Mill (Figure 14, right; detailed in Figure 15), whose core objective is to narrow the task–verifier gap, reduce both false negatives and false positives, and eliminate reward-hacking loopholes before RL training. To preserve task authenticity while achieving this goal, Mill holds upstream problem statements and base container images fixed, permitting edits to the verifier and proof deliveries (alternatives and traps) alongside guarded adjustments to execution hooks or reference patches only when they contradict the specification.

Refinement proceeds through four automated stages with strict context isolation across the Author, Solver, and Reviewer agents: requirement-driven authoring, mechanical validation, blind rollout review, and state-controlled iteration. In each attempt, the Author first inspects only the problem statement and base repository to decompose explicit and implied requirements and implement an independent alternative solution, before opening the original tests and reference patch to refine behavioral checks, restore untouched baseline regression tests, and build single-requirement traps. Every revision must pass an agent-free Mechanical Gate verifying repeated reference passes, no-op failure, complete trap rejection (suppressing false positives), and alternative acceptance (suppressing false negatives), with any mismatch triggering an in-attempt repair turn back to the Author. Validated candidates then undergo multiple independent, verifier-blind Solver rollouts, audited by a Reviewer that sees only the task as executed (with no access to traps, alternatives, or author reports) and replays candidate patches against a structured defect and shortcut taxonomy (spanning unsolvable specs, leakage, broken or flaky verifiers, over- or under-constrained checks, and history or test tampering) to grade each trial as correct, false negative, or false positive. Finally, a rule-based Controller classifies each attempt over a bounded number of rounds as clean (delivered immediately), usable (checkpointed as a fallback while retrying for clean), disputed (sent to a fresh Author sandbox with review findings, misgraded trials, and earlier attempts), or unsolvable (rejected); candidates that remain unsolvable or disputed after the final attempt are discarded unless a usable fallback exists, and persistently unsolved tasks are filtered out before entering the RL training pool.

### 6.2 Domain-Specialized Reinforcement Learning

#### 6.2.1 Expert Portfolio Overview

Rather than optimizing a single policy over a highly heterogeneous mixture of tasks, we distribute RL training across a broad portfolio of domain-specialized experts (DeepSeek-AI, 2025b; LLM-Core Xiaomi, 2026; Ma et al., 2026). Training distinct task distributions in parallel prevents cross-domain interference across trajectories with vastly different horizons, interaction protocols, and reward structures, while enabling independent tracks to run concurrently across diverse accelerator clusters. Within each broad domain, experts are further partitioned by task family, environment, agent harness, and reward design, preserving focused optimization signals tailored to each workload.

As summarized in Table 1, M4’s RL stage comprises 28 expert training tracks spanning 7+ domains. The majority of the portfolio targets complex agentic and technical verticals, led by Coding and Terminal Use and Agent, alongside dedicated tracks for Computer Use, Design and Artifacts, and Cybersecurity. These are complemented by scientific and professional domains covering Science, Finance, and other specialized areas such as legal, consulting, and circuit engineering. Because each track trains independently from the shared SFT cold-start checkpoint, the portfolio scales straightforwardly as new domains or specialized sub-tasks are introduced, with all resulting specialist policies subsequently consolidated into a single unified model in the Scale-In MOPD stage.

Table 1: Overview of our domain-specialized expert portfolio, comprising 28 specialized experts across 7+ domains.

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

We use Clipped Importance Sampling Policy Optimization (CISPO) (MiniMax, 2025) as the base algorithm for domain-specialized reinforcement learning. Given a group of trajectories {yi}i=1G\{y_{i}\}_{i=1}^{G} sampled from the rollout policy πroll\pi_{\mathrm{roll}}, CISPO optimizes

 |  | 𝒥CISPO(θ)=𝔼x,{yi}i=1G∼πroll(⋅∣x)[1∑i=1G|yi|∑i=1G∑t=1|yi|sg[min(ri,t(θ),c)]Ai,tlogπθ(yi,t∣x,yi,<t)],\mathcal{J}_{\mathrm{CISPO}}(\theta)=\mathbb{E}_{x,\;\{y_{i}\}_{i=1}^{G}\sim\pi_{\mathrm{roll}}(\cdot\mid x)}\left[\frac{1}{\sum_{i=1}^{G}|y_{i}|}\sum_{i=1}^{G}\sum_{t=1}^{|y_{i}|}\operatorname{sg}\left[\min\left(r_{i,t}(\theta),c\right)\right]A_{i,t}\log\pi_{\theta}(y_{i,t}\mid x,y_{i,<t})\right], |  | (21)

where

 |  | ri,t​(θ)=πθ​(yi,t∣x,yi,<t)πroll​(yi,t∣x,yi,<t).r_{i,t}(\theta)=\frac{\pi_{\theta}(y_{i,t}\mid x,y_{i,<t})}{\pi_{\mathrm{roll}}(y_{i,t}\mid x,y_{i,<t})}. |  | (22)

Here, Ai,tA_{i,t} denotes the advantage estimate, cc bounds the importance-sampling weight, and sg⁡[⋅]\operatorname{sg}[\cdot] denotes stop-gradient. The normalization by the total number of tokens weights all tokens equally across trajectories of different lengths. The clipped importance weights rescale token-level policy gradients without being differentiated through, preventing tokens with large policy mismatch from dominating the update. For brevity, we omit the trajectory index ii when discussing a single trajectory. In practice, to align with online inference deployment and accelerate training, we perform RL training in FP4 precision.

Optimization and Training Stability.

We adopt the Muon optimizer (Jordan et al., 2024; Liu et al., 2025), under which Muon updates the two-dimensional backbone weight matrices while AdamW (Loshchilov and Hutter, 2019) updates the remaining parameters, including token embeddings, normalization layers, and the LM head. We note that the AdamW stability constant ε\varepsilon plays an important role in damping low-magnitude gradient components during on-policy training.

Consider a row wk∈ℝdw_{k}\in\mathbb{R}^{d} of the LM head associated with token kk, and let ht∈ℝdh_{t}\in\mathbb{R}^{d} denote the final-layer hidden state at token position tt given (x,y<t)(x,y_{<t}), so that the logit of token kk is wk⊤​htw_{k}^{\top}h_{t} and πθ​(k∣x,y<t)\pi_{\theta}(k\mid x,y_{<t}) is obtained by a softmax over all logits. Under a general policy-gradient update (omitting importance weighting and normalization for brevity), the gradient of the token-level loss −At​log⁡πθ​(yt∣x,y<t)-A_{t}\log\pi_{\theta}(y_{t}\mid x,y_{<t}) with respect to wkw_{k} is

 |  | gt,k=−At(𝟙[yt=k]−πθ(k∣x,y<t))ht,g_{t,k}=-A_{t}\left(\mathbb{1}[y_{t}=k]-\pi_{\theta}(k\mid x,y_{<t})\right)h_{t}, |  | (23)

where 𝟙​[⋅]\mathbb{1}[\cdot] denotes the indicator function. For the sampled token (k=ytk=y_{t}), this gradient contains a direct learning signal. For unsampled tokens (k≠ytk\neq y_{t}), however, it reduces to At​πθ​(k∣x,y<t)​htA_{t}\,\pi_{\theta}(k\mid x,y_{<t})\,h_{t}, a softmax residual whose magnitude scales with πθ​(k∣x,y<t)\pi_{\theta}(k\mid x,y_{<t}). Such residuals are individually negligible for low-probability tokens but occur across a large fraction of the vocabulary and may accumulate into substantial parameter drift.

Let g¯k(s)\bar{g}_{k}^{(s)} denote the aggregate of gt,kg_{t,k} over all valid tokens in the batch at optimizer step ss. The corresponding AdamW update is

 |  | Δ​wk(s)=−ηs​m^k(s)v^k(s)+ε,\Delta w_{k}^{(s)}=-\eta_{s}\frac{\hat{m}_{k}^{(s)}}{\sqrt{\hat{v}_{k}^{(s)}}+\varepsilon}, |  | (24)

where m^k(s)\hat{m}_{k}^{(s)} and v^k(s)\hat{v}_{k}^{(s)} are the bias-corrected first- and second-moment estimates of g¯k(s)\bar{g}_{k}^{(s)}, all operations are element-wise, and decoupled weight decay is omitted. When v^k(s)≪ε\sqrt{\hat{v}_{k}^{(s)}}\ll\varepsilon, the denominator is dominated by ε\varepsilon, which suppresses the adaptive amplification of small gradients; conversely, when v^k(s)≫ε\sqrt{\hat{v}_{k}^{(s)}}\gg\varepsilon, the standard adaptive scaling is preserved. An excessively small ε\varepsilon therefore normalizes even tiny softmax residuals in the LM head into non-negligible updates. We instead choose ε\varepsilon above the residual-gradient scale but below that of informative gradients. In this regime, ε\varepsilon selectively damps low-magnitude residual updates, reducing drift in the LM head, embeddings, and normalization parameters while preserving meaningful policy updates.

In FP4 RL, small updates to the FP32 master weights (Micikevicius et al., 2017) may be lost during quantization and fail to propagate to the low-precision model parameters used for rollouts, resulting in limited early-stage improvement and slower convergence. We find that initializing the master weights from high-precision SFT master weights, or using stochastic rounding (Gupta et al., 2015) when synchronizing to FP4 parameters, can improve update sensitivity and accelerate convergence. These strategies are enabled independently for each domain based on empirical results.

#### 6.2.3 Reasoning-Effort Control

Joint Reasoning and Turn Penalties.

We jointly train the model at multiple reasoning-effort levels to provide explicit control over the performance-cost trade-off. Following DeepSeek-V4.1-Flash (DeepSeek-AI, 2026a), we represent the requested effort by a scalar bb and sample

 |  | yb,j∼πroll(⋅∣x,b),b∈ℬ,j=1,…,Mb,y_{b,j}\sim\pi_{\mathrm{roll}}(\cdot\mid x,b),\qquad b\in\mathcal{B},\quad j=1,\ldots,M_{b}, |  | (25)

where the responses sharing the same (x,b)(x,b) form a subgroup 𝒢x,b={yb,j}j=1Mb\mathcal{G}_{x,b}=\{y_{b,j}\}_{j=1}^{M_{b}} for computing group-relative advantages (Shao et al., 2024). DeepSeek-V4.1-Flash (DeepSeek-AI, 2026a) controls reasoning cost through an effort-dependent token penalty whose coefficient decreases exponentially with bb:

 |  | k⁡(b)=k0​exp⁡(−b−bminτ),τ=λ​Δ​b¯.k(b)=k_{0}\exp\left(-\frac{b-b_{\min}}{\tau}\right),\qquad\tau=\lambda\overline{\Delta b}. |  | (26)

Here, k0k_{0} controls the overall efficiency pressure, bminb_{\min} is the lowest training effort, Δ​b¯\overline{\Delta b} is the average spacing between training effort levels, and λ\lambda controls how rapidly the penalty decays.

We find that controlling reasoning length alone can produce an undesirable form of efficiency. The model may shorten its initial reasoning but compensate through repeated tool calls and revision rounds, reducing token count while making execution more fragmented and less transferable. We therefore extend the token penalty with an effort-dependent turn penalty. Let ℓb,j\ell_{b,j} be the total number of reasoning tokens and nb,jn_{b,j} the number of interaction turns in trajectory yb,jy_{b,j}. Our joint efficiency penalty takes the simple form

 |  | rb,jeff=−min⁡{Cmax,k⁡(b)​(ℓb,jLnorm+γ​nb,jNnorm)},r_{b,j}^{\mathrm{eff}}=-\min\left\{C_{\max},\;k(b)\left(\frac{\ell_{b,j}}{L_{\mathrm{norm}}}+\gamma\frac{n_{b,j}}{N_{\mathrm{norm}}}\right)\right\}, |  | (27)

where LnormL_{\mathrm{norm}} and NnormN_{\mathrm{norm}} are reference scales, γ\gamma controls the relative strength of the turn penalty, and CmaxC_{\max} caps the total deduction. Jointly penalizing reasoning tokens and interaction turns encourages the model to perform more complete reasoning and implementation within each interaction, rather than merely terminating individual turns earlier.

Group-Relative Length and Turn Costs.

Agent trajectories often exhibit heavy-tailed length distributions. Under an absolute penalty, long trajectories may all reach the penalty cap and receive nearly identical penalties, eliminating the learning signal needed to compress the upper tail. This can reduce the average trajectory length while leaving extremely long trajectories unchanged or even longer.

We therefore apply efficiency penalties relative to a lower quantile within each subgroup 𝒢x,b\mathcal{G}_{x,b}:

 |  | qx,bℓ=Qρℓ​({ℓb,j}j=1Mb),qx,bn=Qρn​({nb,j}j=1Mb),q_{x,b}^{\ell}=Q_{\rho_{\ell}}\left(\{\ell_{b,j}\}_{j=1}^{M_{b}}\right),\qquad q_{x,b}^{n}=Q_{\rho_{n}}\left(\{n_{b,j}\}_{j=1}^{M_{b}}\right), |  | (28)

where Qρ​(⋅)Q_{\rho}(\cdot) denotes the empirical ρ\rho-quantile. We replace the absolute penalty in Equation 27 with

 |  | rb,jeff=−min⁡{Cmax,k⁡(b)​([ℓb,j−qx,bℓ]+Lnorm+γ​[nb,j−qx,bn]+Nnorm)},r_{b,j}^{\mathrm{eff}}=-\min\left\{C_{\max},\;k(b)\left(\frac{[\ell_{b,j}-q_{x,b}^{\ell}]_{+}}{L_{\mathrm{norm}}}+\gamma\frac{[n_{b,j}-q_{x,b}^{n}]_{+}}{N_{\mathrm{norm}}}\right)\right\}, |  | (29)

where [z]+=max⁡(z,0)[z]_{+}=\max(z,0). Subtracting the group-relative baseline delays saturation and restores meaningful penalty differences among trajectories in the upper tail.

Positive–Negative Ordering Preservation.

Efficiency optimization must not allow a short but unsuccessful trajectory to outrank a successful one. For task reward Rb,jR_{b,j}, we define the shaped reward as

 |  | R~b,j=Rb,j+rb,jeff.\widetilde{R}_{b,j}=R_{b,j}+r_{b,j}^{\mathrm{eff}}. |  | (30)

We constrain CmaxC_{\max} to remain below the reward margin between positive and negative samples. In the binary-reward setting, since −Cmax≤rb,jeff≤0-C_{\max}\leq r_{b,j}^{\mathrm{eff}}\leq 0, choosing Cmax<1C_{\max}<1 guarantees

 |  | min(b,j):Rb,j=1R~b,j>max(b′,j′):Rb′,j′=0R~b′,j′.\min_{(b,j):\,R_{b,j}=1}\widetilde{R}_{b,j}>\max_{(b^{\prime},j^{\prime}):\,R_{b^{\prime},j^{\prime}}=0}\widetilde{R}_{b^{\prime},j^{\prime}}. |  | (31)

The efficiency penalty can therefore reorder samples within the positive or negative class while preserving the ordering between successful and unsuccessful trajectories.

Figure 16: Joint reasoning and turn penalties improve the performance–efficiency trade-off. (a)–(d) are five-effort training means from a shared checkpoint. Relative to the length penalty alone, the joint penalty reaches a higher training reward (a), sharply reduces the number of interaction turns (b), and finishes with about 20% fewer total response tokens (c), while increasing the number of tokens produced in each turn (d). (e) and (f) show the corresponding DeepSWE v1.1 Pareto frontiers on mini-SWE-agent and OpenCode. At every effort level, the joint penalty attains a higher pass rate with about 20% fewer output tokens.Training Effects.

Figure 16 compares the length penalty alone with the joint length and turn penalty. Both runs start from the same checkpoint. Length penalization mainly shortens individual turns while leaving the number of interactions nearly unchanged, so the model still accumulates length by making more tool calls and revisions. Adding the turn penalty changes this behavior. The training reward rises further, interaction turns fall sharply, and the tokens allocated to each remaining turn increase. The final trajectory is nevertheless about 20% shorter in total tokens. The same shift appears at evaluation time. On DeepSWE v1.1 (Huang et al., 2026) with both mini-SWE-agent (Yang et al., 2024) and OpenCode (OpenCode, 2026), the joint-penalty frontier lies above and to the left of the length-only frontier: every effort level obtains a higher pass rate at roughly 80% of the output length. The efficiency gain therefore comes from fewer, more complete interactions, rather than from simply terminating each turn earlier.

Figure 17: RL training across domains. Solid lines show the benchmark score, while dashed lines show output length as a function of cumulative RL steps. The disconnected colored segments represent successive training stages separated by changes in the task mixture or training strategy. Early-stage training focuses on scaling performance without penalizing output length or the number of turns. Length and turn penalties are introduced in the middle and later stages to curb further growth in output length, or reduce it, while performance continues to improve.

#### 6.2.4 Training Across Harnesses and Domains

Multi-Harness Training.

We collect and jointly train on rollouts from multiple agent harnesses. Different harnesses may expose distinct tool schemas, prompting conventions, control loops, and context-compaction policies. For instance, mixing coding trajectories from different command-line agents reduces dependence on any single interaction protocol and improves robustness across harnesses.

Domain-Specific Outcome Rewards.

We define outcome rewards using the verifiable success criteria of each domain. For instance, coding tasks are evaluated by test results, cowork tasks by executable checks and structured rubrics, and computer-use tasks by the final environment state. For kernel and performance tasks, speedup is rewarded only after correctness is verified, while cybersecurity tasks are scored by whether the specified objective is achieved.

Behavioral Penalties and Context Management.

We complement sparse outcome rewards with rule-based penalties for undesirable interaction patterns. For instance, invalid tool calls, repeated actions, and unnecessarily broad filesystem searches may be penalized at the completion or trajectory level. Context handling is also domain-specific: long-horizon coding uses trajectory filtering and horizon mixing, whereas computer-use rollouts prioritize recent screenshots and other task-relevant visual states. In addition, for ultra-long-horizon tasks that do not require stateful sandboxes and admit intermediate scoring, we roll out and train on partial trajectory segments while saving intermediate states to the prompt pool so rollouts can be resumed in subsequent iterations.

#### 6.2.5 Scaling RL Across Domains

We apply the RL recipe described above to tasks generated by our construction pipelines, training specialized experts across coding, cowork, computer use, design, cybersecurity, and other domains. As shown in Figure 17, performance improves consistently on representative frontier benchmarks, including DeepSWE v1.1 (Huang et al., 2026), ProgramBench (Yang et al., 2026), AutomationBench (Shepard and Salimans, 2026), and OSWorld V2.1 (Xie et al., 2024; Yuan et al., 2026). During training, we periodically refine the task mixture and adapt the optimization strategy, for example by introducing domain-specific length and turn penalties. These adjustments produce high-performing experts while controlling their output-token costs.

### 6.3 Multi-Teacher On-Policy Distillation

After training a portfolio of domain-specialized experts, we use multi-teacher on-policy distillation (MOPD) (Agarwal et al., 2024; LLM-Core Xiaomi, 2026; Ma et al., 2026) to consolidate their capabilities into a single model. In MOPD, the student generates trajectories on-policy, while the corresponding domain expert serves as a teacher by scoring the same sampled actions under the same interaction context. Using this log-probability gap as a dense token-level signal allows MOPD to run directly on Forge (Section 6.4) and rapidly integrate expert models trained with distinct RL recipes. At low training cost, the consolidated model matches expert performance and even surpasses individual experts in several domains, serving as a stronger base for the next iteration.

Scaling this procedure to a large and heterogeneous expert portfolio presents three practical challenges. First, domains and reasoning-effort levels differ substantially in learning difficulty, trajectory length, and token consumption, requiring explicit expert routing and careful control of the training mixture. Second, long-horizon trajectories are expensive to generate, score, and optimize, while their most informative supervision may occur at different stages of interaction. Third, simultaneous supervision from multiple experts can produce unstable optimization dynamics, including oscillations in the expert–student log-probability gap.

We first introduce the base MOPD recipe in Section 6.3.1. Section 6.3.2 describes how we route examples to specialized experts and balance their training contributions. Section 6.3.3 presents the techniques used to stabilize MOPD training, while Section 6.3.4 introduces staged horizon expansion for efficient long-context consolidation. Finally, Section 6.3.5 summarizes the adaptive workflow that coordinates these components throughout training.

#### 6.3.1 Base MOPD Recipe

MOPD uses sampled-token supervision on student-generated trajectories. The student first samples trajectories {yi}i=1G∼πroll(⋅∣x)\{y_{i}\}_{i=1}^{G}\sim\pi_{\mathrm{roll}}(\cdot\mid x). For a sample from domain dd, the corresponding expert EdE_{d} evaluates the same sampled tokens under the same contexts (x,y<t)(x,y_{<t}), which include the prompt, previous model outputs, tool responses, and environment observations. We first compute the raw expert–student log-probability gap

 |  | Δt(d)=log⁡πEd​(yt∣x,y<t)−log⁡πroll​(yt∣x,y<t).\Delta_{t}^{(d)}=\log\pi_{E_{d}}(y_{t}\mid x,y_{<t})-\log\pi_{\mathrm{roll}}(y_{t}\mid x,y_{<t}). |  | (32)

The token-level distillation advantage is obtained by clipping this gap:

 |  | At(d)=clip⁡(Δt(d),−cA−,cA+),A_{t}^{(d)}=\operatorname{clip}\left(\Delta_{t}^{(d)},-c_{A}^{-},c_{A}^{+}\right), |  | (33)

where cA−>0c_{A}^{-}>0 and cA+>0c_{A}^{+}>0 are fixed hyperparameters controlling the lower and upper clipping bounds, respectively. Clipping prevents a small number of tokens with unusually large expert–student discrepancies from dominating the update. Apart from this clipping operation, the log-probability gap is used without normalization or centering.

The base recipe does not require the expert to generate trajectories, produce full-vocabulary logits, or combine the distillation signal with an outcome-based task advantage. We optimize the clipped token-level advantage using CISPO (MiniMax, 2025):

 |  | ℒMOPD(θ)=−𝔼x,{yi}i=1G∼πroll(⋅∣x)[1∑i=1G|yi|∑i=1G∑t=1|yi|sg[min(ri,t(θ),c)]Ai,t(d)logπθ(yi,t∣x,yi,<t)],\mathcal{L}_{\mathrm{MOPD}}(\theta)=-\,\mathbb{E}_{x,\;\{y_{i}\}_{i=1}^{G}\sim\pi_{\mathrm{roll}}(\cdot\mid x)}\left[\frac{1}{\sum_{i=1}^{G}|y_{i}|}\sum_{i=1}^{G}\sum_{t=1}^{|y_{i}|}\operatorname{sg}\left[\min\left(r_{i,t}(\theta),c\right)\right]A_{i,t}^{(d)}\log\pi_{\theta}(y_{i,t}\mid x,y_{i,<t})\right], |  | (34)

where ri,t​(θ)r_{i,t}(\theta) and cc are defined as in Equations 21 and 22. That is, MOPD minimizes the negative CISPO objective with the task advantage replaced by the clipped distillation advantage Ai,t(d)A_{i,t}^{(d)}. This one-sided cap limits large importance weights without imposing a lower clipping bound.

Sampled-token supervision is central to MOPD’s scalability. It avoids expert rollout, which would require every expert to operate a separate environment fleet, and avoids materializing or communicating a vocabulary-sized expert distribution. Frozen experts instead score completed student trajectories through batched prefill. This allows experts to improve the student on states that the student itself visits while providing a measurable convergence signal at the token, domain, and reasoning-effort levels.

#### 6.3.2 Expert Routing and Mixture Balancing

Each training example is routed to the expert associated with its domain, and only that expert scores the student trajectory. A sampling weight determines how frequently each domain is selected for rollout. Within each domain, the proportions of different reasoning effort levels are configured separately. Importantly, sampling frequency does not directly determine a domain’s influence on optimization. Environment failures, expert scoring failures, truncation, and sample filtering can all reduce the number of trajectories that reach training. Under token level aggregation, domains with longer retained trajectories also contribute more valid training tokens, even when trajectory counts are balanced.

We set the entry weight of each domain based on four signals. The first three characterize the corresponding expert, including its improvement on its own domain, its OOD performance, and its token efficiency. The fourth measures how much gradient budget the student requires to acquire the target capability. A valuable expert whose capability is difficult for the student to absorb may require a larger share of training tokens. By contrast, an expert whose capability transfers quickly and reliably should not consume unnecessary gradient budget.

#### 6.3.3 Optimization and Training Stability in MOPD

Figure 18: Mean expert–student log-probability gap during MOPD under different Muon momentum coefficients β\beta. A large momentum (β=0.95\beta=0.95) causes a sharp early drop and converges to a worse plateau, whereas β=0.80\beta=0.80 recovers rapidly and reaches a much smaller steady-state gap. Reducing β\beta further to 0.500.50 brings no additional gain in the final plateau.

We track optimization dynamics in MOPD through the expert–student log-probability gap Δt(d)\Delta_{t}^{(d)} in Equation 32 at the token, domain, and reasoning effort levels. Unlike SFT on a fixed offline dataset, MOPD optimizes against a shifting distribution produced by asynchronous student rollouts. On-policy RL updates are also much more selective, so many parameter matrices and singular directions carry little task signal and should ideally remain close to the SFT initialization. In this regime, we find that the default Muon momentum coefficient β=0.95\beta=0.95 can produce severe early overshoot and a lower steady-state ceiling, which we address by reducing β\beta to 0.800.80.

Muon normalizes the Nesterov-adjusted momentum matrix (Nesterov, 1983) and drives active singular values toward unity through Newton–Schulz iterations (Jordan et al., 2024; Liu et al., 2025), fixing the overall update scale at each step. Consequently, signal quality is reflected primarily in the update’s directional structure rather than its raw magnitude. Conceptually, for a given weight matrix, the stochastic gradient at optimizer step ss can be written as

 |  | gs=μssignal+μsbias+ξs,g_{s}=\mu_{s}^{\mathrm{signal}}+\mu_{s}^{\mathrm{bias}}+\xi_{s}, |  | (35)

where μssignal\mu_{s}^{\mathrm{signal}} is the shifting learning signal, μsbias\mu_{s}^{\mathrm{bias}} captures weak systematic operator or engineering bias, and ξs\xi_{s} is zero-mean sampling noise. This structure explains two failure modes of large momentum.

First, β=0.95\beta=0.95 suppresses isotropic sampling variance too aggressively. Lowering this noise floor in a normalized update allows weak persistent biases μsbias\mu_{s}^{\mathrm{bias}} along otherwise neutral directions to stand out and be amplified by Newton–Schulz into coherent parameter drift. On noise-dominated matrices, although smaller momentum increases instantaneous directional noise, it reduces temporal correlation between successive normalized updates, resulting in greater step-to-step cancellation and less cumulative random-walk displacement. Lowering β\beta from 0.950.95 to 0.800.80 predicts a 100-step pure-noise displacement ratio of 0.466×0.466\times, closely matching the 0.464×0.464\times ratio measured across all 64 router layers in our MOPD runs.

Second, large momentum compounds the lag of asynchronous rollouts when the student policy is changing rapidly. Unlike offline supervised learning, where overshooting an optimum generates a direct restoring gradient, overshoot in on-policy distillation can be difficult to reverse. Once excess inertia pushes the student into a degraded rollout regime or perturbs domain-irrelevant parameters, the experts only score the student’s newly visited states and provide weak corrective signal elsewhere. As shown in Figure 18, the β=0.95\beta=0.95 run experiences a sharp early drop in the mean log-probability gap and settles near −0.060-0.060, failing to reach the −0.048-0.048 plateau achieved with β=0.80\beta=0.80.

Notably, β=0.80\beta=0.80 already makes the Muon update substantially less persistent than standard momentum at the same nominal β\beta, because Muon applies Nesterov lookahead before orthogonalization. With momentum ms=β​ms−1+(1−β)​gsm_{s}=\beta m_{s-1}+(1-\beta)g_{s}, the orthogonalized update is computed from

 |  | us=(1−β)​gs+β​ms=(1−β2)​gs+β2​ms−1.u_{s}=(1-\beta)g_{s}+\beta m_{s}=(1-\beta^{2})g_{s}+\beta^{2}m_{s-1}. |  | (36)

The current gradient therefore receives linear weight 1−β21-\beta^{2} rather than 1−β1-\beta. At β=0.80\beta=0.80, gsg_{s} already carries 36%36\% of the linear weight and 74%74\% of the variance energy, leaving a short effective memory that largely eliminates the inertia-induced overshoot and drift seen at β=0.95\beta=0.95 while preserving basic variance smoothing. Consequently, reducing β\beta further to 0.500.50—even though it raises the current-step variance share to 96.4%96.4\%—yields no additional gain in the converged gap: as shown in Figure 18, β=0.80\beta=0.80 and β=0.50\beta=0.50 reach essentially the same plateau.

#### 6.3.4 Efficient MOPD through Staged Horizon Expansion

We adopt staged horizon expansion in MOPD, beginning training on a truncated trajectory prefix for both student rollouts and expert scoring (Wang et al., 2026). Three considerations motivate this design. First, in long-horizon tasks, the log-probability gap between the expert and the student is concentrated in the early steps, where the student’s context remains closely aligned with states the expert itself would visit and the expert’s predictions are well calibrated. Learning this initial segment already recovers the bulk of the expert’s performance in most settings. Second, because MOPD samples trajectories from the student while scoring tokens under the student’s interaction context, minor deviations in actions and environment outputs accumulate across turns, causing later contexts to drift increasingly out of distribution (OOD) for the expert. On these drifted tails, the expert’s log probabilities become unreliable, introducing systematic context bias rather than zero-mean noise. Under token-level aggregation, training on full trajectories from the outset allows these biased tail tokens to dominate the gradient signal, diluting clean updates from early steps and plateauing the student’s performance prematurely. Third, truncating rollouts avoids noisy long-tail generation and shortens sequence lengths across rollout, expert prefill, and optimization, packing significantly more updates into each GPU hour instead of spending most compute on unreliable tails.

Once the prefix stage converges, we assess each domain to determine whether an extended training horizon is warranted. Horizon extension is typically required when the expert relies on structured behaviors near the end of a trajectory, such as final checks or verification. Since the student has already mastered the earlier portion of the trajectory, longer rollouts remain better aligned with the expert’s distribution, and continued training at the expanded horizon quickly approaches the expert’s performance in relatively few steps.

Figure 19: Staged horizon expansion versus full-length MOPD on three representative benchmarks: DeepSWE v1.1, ProgramBench, and AutomationBench. Vertical dotted lines mark horizon expansions, and horizontal dash-dotted lines indicate domain expert performance. Staged expansion closes most of the gap during the initial prefix stage and approaches or slightly exceeds the expert ceiling using only a fraction of the GPU hours required by full-length training.

Figure 19 compares staged horizon expansion with full-length training from the start on three representative benchmarks: DeepSWE v1.1 (Huang et al., 2026), ProgramBench (Yang et al., 2026), and AutomationBench (Shepard and Salimans, 2026). Before the first horizon expansion, the prefix stage already closes roughly 80% or more of the gap to the expert across these benchmarks while using roughly 10% to 15% of the GPU hours required for full-length training. Subsequent horizon expansions recover the remaining tail behaviors and bring the student close to or slightly above the domain expert within 40% of the full-length budget. In contrast, full-length training improves much more slowly and remains below the expert ceiling on DeepSWE v1.1 and ProgramBench, even after consuming more than 2.5×2.5\times the compute used by staged expansion.

#### 6.3.5 Adaptive MOPD Workflow

Building on staged horizon expansion, we run MOPD as an adaptive multi-stage workflow rather than a single run with a fixed configuration. At the start of each stage, we select the student initialization, the set of active domain experts, the training data, the training horizon, and the domain sampling weights based on the capabilities that remain to be consolidated. During training, we monitor benchmark performance, log-probability gaps to the experts, trajectory retention rates, and effective training token shares across domains. These signals guide stage transitions, where we refresh the data mixture, adjust sampling weights, extend the training horizon, and refine optimization settings. Because experts participate only through forward token scoring, newly trained or upgraded domain experts can also be added or swapped in across stages as independent RL tracks progress, without restarting consolidation from scratch. This iterative workflow allows the consolidation strategy to evolve alongside both the student and the expert portfolio, avoiding a fixed mixture or training schedule that may be inefficient across heterogeneous domains.

### 6.4 Forge: Robust and High-Efficiency Post-Training Infrastructure

Turning the domain-specialized RL (Section 6.2) and adaptive MOPD (Section 6.3) recipes into production runs on a 2.74T model requires overcoming system bottlenecks that standard pre-training and serving stacks are not built to handle. Specifically, scaling reinforcement learning for dozens of external agent harnesses, heavy-tailed multi-turn rollouts, and dozens of experts hinges on three system properties: stability, efficiency, and flexibility. First, hardware and instance faults occur routinely during extended runs at cluster scale, yet policy weights update every RL step and long-horizon trajectories are expensive to generate; fine-grained online fault tolerance is therefore essential to avoid coarse-grained job restarts that roll back progress and waste compute. Second, multi-turn interactions produce heavy-tailed trajectory lengths and sharp intra-iteration shifts in workload regimes, while rollout and training share substantial reusable computation and intermediate states; static resource partitioning and isolated execution leave severe cluster bubbles and redundant work. Third, large-scale post-training must simultaneously support online RL and MOPD across diverse external agent harnesses and sandbox environments, requiring a clean decoupling between underlying resource scheduling and upper-layer task execution. To meet these demands at scale, we substantially advance our post-training framework Forge (Chen et al., 2026) and pair it with AFlow, a zero-intrusion agent execution layer, unifying predictive cluster scheduling, bidirectional rollout–training co-optimization, and tiered online fault tolerance.

#### 6.4.1 RL Architecture and Scheduling

Figure 20: Overall architecture of Forge. Rollout and Trainer colocate on a shared accelerator pool orchestrated by the RL Scheduler, with Encode–Prefill–Decode (EPD) disaggregation, switchable P/D instances, and a low-latency Fast MegaEngine tier on the rollout side, alongside time-multiplexed Expert Nodes for OPD. Checkpoint Service, a distributed Storage Pool, and a Standby Node Pool form a unified weight, state, and cache plane, while AFlow decouples external agent harnesses and sandboxes behind the Inference Gateway.Overall Architecture.

Figure 20 illustrates the architecture of Forge. In the compute plane, Rollout and Trainer colocate on a shared accelerator pool, where the control-plane RL Scheduler dynamically switches all or a subset of nodes across roles according to the iteration phase and live workload. Within rollout, inference follows an Encode–Prefill–Decode (EPD) disaggregation: Vision Encoder nodes are shared between inference and training, Prefill and Regular Decode instances support online in-place role hot-switching, and the decode tier additionally provisions Fast MegaEngine (Section 3.3.5) instances dedicated to low-latency decoding of long-tail requests. Under on-policy distillation (OPD), a separate pool of Expert Nodes is managed by the Expert Scheduler, allowing multiple frozen expert models to swap weights on demand and time-multiplex shared hardware. Upper-layer task execution is hosted by the companion AFlow framework, which connects external agent harnesses and sandbox environments non-invasively through a unified Inference Gateway.

Connecting all compute components is Checkpoint Service, a unified weight and state plane for policy synchronization, trainer-state offloading, failure recovery, and expert hot-switching. Beyond the dedicated accelerator pool of each RL job, Forge pairs a distributed Storage Pool with a Standby Node Pool: the storage pool aggregates host DRAM and SSDs across active and standby nodes to host cached vision embeddings, the global prefix KV cache, and Checkpoint Service states for cross-stage reuse, while standby nodes run as preemptible low-priority rollout nodes during normal operation and can be reclaimed on demand by higher-priority cluster workloads or to replace faulty RL nodes online.

Figure 21: Execution timeline across one RL iteration. Student rollout and trainer nodes transition from an all-prefill reprefill opening to workload-aware P/D hot-switching with proactive Fast MegaEngine routing, followed by a semi-asynchronous tail overlapped with policy training and weight synchronization (WS). Under OPD (top), Expert Nodes score completed trajectories in parallel with rollout and host Fast MegaEngine instances for residual student stragglers during the training window.Execution Timeline of an RL Iteration.

Figure 21 traces the role transitions across a single RL iteration. At the start of each iteration, freshly updated policy weights invalidate all KV caches from the preceding round, requiring every in-flight trajectory to reprefill its accumulated context under the new weights. All rollout nodes therefore begin in the Prefill role to maximize reprefill throughput. Once reprefill completes, execution enters steady-state generation, adapting the Prefill-to-Decode ratio from workload forecasts while routing predicted long-tail trajectories early to Fast MegaEngine. As soon as completed trajectories assemble a full training batch, the iteration enters a semi-asynchronous phase in which the primary node pool switches to Trainer for the policy update while the remaining nodes run Fast MegaEngine to finish residual stragglers. Upon completion of the training step, updated weights are broadcast through Checkpoint Service, and all nodes switch back to Prefill for the next iteration.

Under OPD (Figure 21, top), Expert Nodes score completed student trajectories in parallel with rollout so scoring latency is hidden behind generation. During the training window, all student nodes switch to Trainer while unfinished stragglers migrate to Fast MegaEngine instances on the Expert Nodes.

Figure 22: Coordinated predictive rollout scheduling between AFlow and the Forge RL Scheduler. AFlow tracks all active sessions in a Global Session Table and forecasts tool-return waves and remaining trajectory turns/tokens via a Unified Trajectory Predictor; the RL Scheduler consumes these live states and forecasts to drive proactive P/D role switching and early top-KK long-tail routing to Fast MegaEngine.Predictive Rollout Scheduling.

Across and within agentic RL iterations, inference workload fluctuates sharply: at the start of each iteration, clearing stale KV caches from previous policy weights requires every active trajectory to reprefill its accumulated context; during steady-state multi-turn execution, the optimal Prefill-to-Decode (P/D) ratio shifts continuously; and toward the end of an iteration, even under Windowed FIFO control, residual long-tail stragglers leave serving concurrency sparse. Reactive autoscaling—such as lagging P/D reallocation driven by trailing traffic metrics—reflects an open-world online serving mindset where external arrival order, volume, and intervals are uncontrollable. In contrast, RL rollout is a closed, globally controlled system: total concurrency and session entry and exit are bounded by the framework, the active turn, tool call, and accumulated context of every session are centrally tracked, each completed tool call deterministically either enters the next inference turn or terminates the trajectory, and even simulated user turns fire instantaneously without unpredictable human delay. Upcoming inference demand can therefore be computed and forecast ahead of time to reconfigure serving capacity proactively.

Building on this insight, we co-design predictive rollout scheduling across AFlow and Forge (Figure 22). On the task-execution side, AFlow maintains a Global Session Table tracking the real-time state of every active session across external agent harnesses and sandboxes, paired with a model-based Unified Trajectory Predictor that forecasts remaining tool-call duration and tool-output token length—alongside remaining interaction turns and future generation tokens—from live session states. AFlow reports these standardized states and forecasts to Forge at fixed intervals (5​s5\,\mathrm{s} in production), abstracting away upper-layer harness and sandbox details.

On the control plane, Forge’s global RL Scheduler formulates a lookahead cost model over online-captured prefill and decode profile tables, explicitly accounting for HBM KV capacity constraints and the cost of P/D switching itself. At each scheduling interval, it solves for the optimal P/D split over the upcoming horizon and triggers a proactive switch whenever the projected throughput gain exceeds a net-benefit threshold, while letting request queues absorb brief spikes that do not amortize switching overhead. In parallel, the scheduler ranks active sessions by predicted remaining generation length and turns, routing the top-KK long-tail trajectories early to low-latency Fast MegaEngine instances (Figures 20 and 21) to shave the heavy tail while preserving high aggregate throughput on Regular Decode pools.

Realizing global throughput gains from lookahead scheduling hinges on both accurate demand prediction and minimal reconfiguration overhead. On M4, Forge achieves 55–10​s10\,\mathrm{s} in-place P/D hot-switching: beyond the unavoidable weight communication and resharding across differing Prefill and Decode parallelism layouts, role transitions incur virtually zero extra overhead. All runtime states, execution graphs, and metadata required by both roles are pre-captured at startup within reserved virtual address ranges, with physical accelerator memory mapped on demand only for the active role, allowing interrupted in-flight requests to resume seamlessly with their emitted token prefixes intact. Compared with a fixed P/D split and reactive lagging P/D switching, predictive rollout scheduling improves effective rollout throughput (completed trajectories per unit time) by 51%51\% and 13%13\%, respectively.

Fast-Lane Semi-Asynchronous RL with Fast MegaEngine.

Multi-turn tool interactions and extended reasoning chains produce a small fraction of extreme long-tail trajectories. When unfinished trajectories span multiple policy updates across iterations, they accumulate substantial off-policy staleness that degrades training stability; meanwhile, under the Windowed FIFO controller—which bounds off-policy staleness by consuming completed groups and admitting new prompts only within a bounded sliding window past the oldest unfinished group—persistent head-of-window stragglers stall window advancement and prompt replenishment, throttling effective cluster throughput. At the same time, RL training typically operates at a fixed global batch size dictated by algorithmic constraints; as trainer node counts scale linearly, rising pipeline bubbles and communication shares yield diminishing marginal gains in training throughput, allowing a small fraction of compute to be dedicated to straggler acceleration at negligible cost to training speed.

To address both issues, Forge combines predictive long-tail routing, Fast MegaEngine, and semi-asynchronous execution, where Fast MegaEngine (Section 3.3.5) leverages persistent megakernels to deliver ultra-low per-token decoding latency at small batch concurrency. During steady-state rollout, the scheduler leverages the Unified Trajectory Predictor to route predicted top-KK long-tail sequences to Fast MegaEngine early, compressing straggler duration at the source to keep the FIFO window advancing smoothly. Once completed trajectories within the window fill a training batch, Forge transitions immediately into the semi-asynchronous phase: the primary rollout pool switches to Trainer to start the policy update, while a small subset of Fast MegaEngine nodes forms a fast lane that absorbs remaining in-flight stragglers—migrating KV context states directly to avoid reprefill and recording per-segment policy versions and behavior log-probabilities for off-policy correction, thereby overlapping low-concurrency tail completion with training. Under OPD (Figure 21), because most trajectories are already scored in parallel with rollout, all student nodes enter training while residual student stragglers reuse lightly loaded Expert Nodes running Fast MegaEngine. In production training, this co-scheduled design reduces P90 and P99 off-policy staleness by 37%37\% and 68%68\%, respectively, without degrading overall rollout or training throughput.

Checkpoint Service.

During RL training, scenarios such as trainer-to-rollout weight synchronization, Prefill-Decode (PD) instance hot-switching, and time-multiplexing expert weights in MOPD all demand efficient and reliable weight conversion and transfer. Conventional storage services cannot manage tiered shared filesystems, DRAM, and accelerator HBM, whereas existing tiered-storage solutions cannot handle the intricate weight format conversions required across training and rollout frameworks. To bridge this gap, we built Checkpoint Service, unifying tiered storage management with general-purpose weight transformation into a single plane so that weights flow rapidly across all RL components.

Consider multi-expert scoring in MOPD. A single MOPD experiment in M4 may simultaneously run over 40 vertical-domain expert models to score trajectories generated by the student model. Because request volumes are highly skewed across domains, dedicating a separate instance to each expert leaves many accelerators idle and wastes compute (Figure 23). Only by sharing the same pool of instances across multiple experts via time-multiplexing can we fully saturate per-instance compute.

Figure 23: Per-instance scoring throughput without and with expert hot-switching. (a) Without expert switching, dedicating one instance per expert leaves instances 2–4 largely underutilized or idle under skewed domain traffic. (b) With low-overhead expert switching, a shared instance time-multiplexes multiple experts to sustain high scoring throughput.

However, instance sharing is viable only if switching overhead is sufficiently low; loading weights from a filesystem on every switch would incur over 100 seconds of I/O latency, wiping out the compute savings gained from multiplexing. Checkpoint Service addresses this by preloading weights from the filesystem into a distributed storage pool. Once the Expert Scheduler issues a switch command, the target instance fetches its corresponding weight shards directly from the pool at high speed over RDMA. With this design, we cut the weight-switching latency of a 3T-parameter model to under 10 seconds.

The Expert Scheduler decides when to trigger a switch. Under normal operation, switches are triggered only when a candidate expert’s queue depth substantially exceeds that of the active expert (Figure 24a). Once the next training batch is stalled solely on a small number of unscored samples, the scheduler proactively issues a switch to drain the expert backlog blocking the window head (Figure 24b).

Figure 24: Delta-based expert hot-switching for MOPD. (a) Normal mode: per-instance max-queue scheduling and parallel shard loading from Checkpoint Service. (b) Blocking mode: preemptive switching to the expert holding up the head-of-window trajectory under Windowed FIFO.

Moreover, we introduced Delta-Based Expert Hot-Switching. Because domain experts are fine-tuned from a shared base model, the weight differences among them are relatively small. We precompute these weight deltas, compress them, and store them in the distributed pool; during an expert switch, instances simply fetch the compressed deltas over RDMA and decompress them directly on the accelerator. In our experiments, compressed weight deltas occupy just 1%–10% of the full checkpoint size, allowing the storage pool to hold significantly more expert models ready for rapid switching.

#### 6.4.2 Bidirectional Rollout–Training Co-Optimization

Because RL training directly consumes trajectories generated by rollout, intermediate artifacts produced during rollout—branching call trees, MoE token routing decisions, actual speculative decoding trigger positions, and visual encodings—provide rich structural signals for accelerating training; conversely, training supplies subsequent rollouts with a continuously aligned draft model and rebalanced expert placements. We co-design four bidirectional rollout–training optimizations around this closed loop.

Figure 25: Tree-MSA prefix-shared tree training and capacity-aware packing. (a) Merging multi-turn calls of a trajectory into a prefix tree eliminates redundant prefix recomputation across branches under tree attention. (b) Under a fixed sequence-row capacity MM, main-path-first packing avoids the cross-row deep-prefix replication incurred by insertion-order packing and preserves contiguous free capacity for other trees.Tree-MSA: Prefix-Shared Tree Training.

Agentic trajectories naturally exhibit tree structures: context compaction, history rewriting, and sub-agent calls cause multiple model invocations within a single trajectory to share long common prefixes before diverging. Expanding each call into a separate linear training sample recomputes shared prefixes across branches (Figure 25(a)), incurring substantial redundant compute at hundred-thousand-token contexts. We introduce Tree-MSA, which merges calls from the same trajectory along MSA2 KV-block boundaries (Section 2.1) into a single prefix tree on the data side, storing and computing shared prefixes once per packed sequence. On the model side, tree attention restricts each token to attend only to its branch’s ancestor path, after which forward outputs are unmerged via position mappings to evaluate per-call losses, preserving exact loss and gradient equivalence with independent sequence training while eliminating prefix recomputation.

To bound single-step activation memory, merged inputs are packed into sequence rows of fixed capacity MM. When a prefix tree exceeds MM, its calls must be partitioned across multiple rows, with each row retaining the ancestor prefixes required by its assigned calls so forward and backward passes execute independently without passing state across micro-batches. Because agentic trajectories typically consist of one continuously extending main path alongside short branches left by earlier history rewrites, naive insertion-order packing fills the first row with early short branches and forces subsequent rows to replicate deep shared prefixes along the main path. Tree-MSA adopts main-path-first packing (Figure 25(b)), packing the longest main path and its deep forks into the primary row first while splitting out only shallow near-root branches; this minimizes cross-row prefix replication and leaves contiguous space in secondary rows to pack additional trajectory trees.

Under M4’s MSA2, the Index Branch is likewise constrained by the tree mask during historical scanning and top-kk block selection so invisible blocks on sibling branches are never selected. Moreover, under a tree mask, each query’s index-scan volume scales with its visible ancestor path length rather than its physical sequence position; building on our tree-aware MSA2 indexer, Tree-MSA adapts context parallelism (Section 9) to partition ranks by actual scan workload, coalesce cross-node historical KV transfers at node granularity, and overlap communication with dual-branch MSA2 computation.

Figure 26: Rollout-driven EPLB across training and rollout. Per-token routing statistics recorded in step n−1n{-}1 rollout guide (1) mini-batch cross-node Expert Shuffle and (2) per-layer intra-node temporary-buffer Expert Duplication during step n−1n{-}1 training, as well as (3) static cross-node resident expert and replica placement upon weight synchronization into step nn rollout.Rollout-Driven Expert Load Balancing.

Both MoE training and inference efficiency are sensitive to expert routing imbalance. Whereas pre-training expert parallelism load balancing (EPLB) (DeepSeek-AI, 2025c) can only extrapolate future load from historical steps, RL trains directly on trajectories just generated by rollout under bounded semi-asynchronous lag; per-token routing decisions recorded during rollout therefore accurately approximate the actual routing load of the upcoming training step while capturing load trends for the next rollout round. Forge implements rollout-driven EPLB by returning per-token expert assignments from inference engines during generation to jointly balance training and rollout (Figure 26).

Constrained by both optimizer-state memory and inter-node communication bandwidth, the trainer cannot dynamically replicate experts at scale across the cluster and instead resolves load skew across inter-node and intra-node tiers. Before each training step (e.g., step n−1n{-}1), Forge executes a cross-node Expert Shuffle across the expert-parallel group from aggregated mini-batch routing counts, swapping clustered hot experts on overloaded nodes with cold experts on peer nodes—migrating expert parameters and optimizer states together—and keeping that placement fixed within the step. During each single-layer MoE execution inside the step, layer-local hotspots are resolved via intra-node Expert Duplication: hot expert weights for the current layer are streamed over high-bandwidth intra-node interconnects into a per-layer temporary buffer on peer accelerators within the same node, splitting that expert’s token batch across multiple accelerators and reducing gradients in backward; the buffer lives only for the current layer and is immediately reused by the next layer without adding resident parameter or optimizer memory. On the rollout side, which carries no optimizer-state overhead, weight synchronization into step nn updates cross-node resident expert mappings and redundant replica slots directly from step n−1n{-}1 routing statistics (Rollout EPLB), balancing accelerator loads via a static resident layout throughout the rollout step. Compared with a baseline without EPLB, this joint design improves training efficiency by ∼15%{\sim}15\%, increases rollout Decode throughput by 18%18\%, and yields a 6%6\% rollout Prefill throughput gain in small-EP regimes.

Figure 27: Expected acceptance length (EAL, including the bonus token) of DSpark over RL training steps on a coding RL task under a frozen draft model, joint training without Rollout Anchor Replay (RAR), and joint training with RAR.Online DSpark Co-Training with Rollout Anchor Replay.

The DSpark draft model (Cheng et al., 2026) (Section 2.4.3) is initially distilled from the starting policy. As RL continually updates the policy, distributional divergence between the draft and target models widens, causing speculative acceptance length to decay steadily. We therefore co-train DSpark online with the policy throughout RL: DSpark directly reuses backbone hidden states from the policy forward pass under a weighted auxiliary loss and is synchronized to inference engines alongside updated policy weights every step so the draft model tracks the evolving policy.

The distribution of supervised positions is equally critical. During rollout, the draft model is most frequently rejected at high-entropy token positions of the target policy, which concurrently become the starting anchors for subsequent speculative drafting blocks; actual rollout drafting anchors are therefore distributed non-uniformly across sequences. Under a fixed training anchor budget, uniformly sampling anchors across the full sequence spends much of its supervision on low-entropy positions that already achieve high acceptance rates, under-allocating capacity to true rejection-induced block starts. We therefore introduce Rollout Anchor Replay (RAR), which records actual speculative anchor positions during rollout and samples training anchors directly from these true rollout anchor locations during optimization, substantially improving draft learning efficiency under the same anchor budget.

Figure 27 compares expected acceptance length (EAL, counting the bonus token) across three configurations on a coding RL task. With a frozen draft model, EAL declines steadily from a mean of 4.424.42 over the first 10 steps to 4.234.23 over the final 10 steps, a drop of roughly 0.20.2. Joint training without RAR closely tracks the frozen baseline, demonstrating that uniform joint supervision alone fails to counter policy drift. Combining joint training with RAR keeps EAL fluctuating within a narrow 4.44.4–4.64.6 band, preserving draft acceptance throughout RL training.

Shared Vision Encoder.

In naive multimodal RL, each image undergoes preprocessing and ViT forward computation once during rollout and again during training. When the ViT and projector are frozen during RL and image preprocessing is bitwise-aligned across inference and training, both passes produce identical embeddings, allowing training to directly reuse visual features already computed during rollout.

Building on EPD disaggregation, Forge decouples visual encoding into dedicated Vision Encoder nodes shared between rollout and training. Visual embeddings computed during rollout are written directly into the global Storage Pool and reused across both multi-turn prefill requests and trainer nodes. Upon cache misses, the trainer treats the shared Vision Encoder pool as a remote stage preceding pipeline stage 0, pipelining encoding at micro-batch granularity and streaming features over RDMA directly to trainer nodes so visual computation stays hidden behind language-model compute. Beyond eliminating redundant visual preprocessing and ViT forward passes on the trainer, this design clears raw image tensors and ViT activations from trainer accelerators and prevents heterogeneous ViT computation from disrupting language-model pipeline-parallel balance, improving average end-to-end throughput by 4.6%4.6\% on multimodal RL workloads.

#### 6.4.3 Tiered Online Fault Tolerance

At cluster scale, hardware and process faults are routine, and RL recovery is harder than pre-training: policy weights change every step, ruling out per-step synchronous checkpointing, while long-horizon agent trajectories cannot be discarded on a single-instance crash. We therefore keep fast-recoverable copies of live states and apply the lowest-cost recovery per fault type:

- •

Per-iteration async snapshots. Each step, the trainer asynchronously persists model and optimizer states alongside weight sync and rollout, capping lost progress at one iteration. Once persisted, host-memory copies are freed and mounted into the rollout KV cache pool.

- •

HBM-resident fast recovery. After weight sync, inference engines pass accelerator weight handles by reference to a local holder daemon so live weights survive process crashes. A replacement instance reclaims them in ∼7​s\sim 7\,\mathrm{s} (falling back to Checkpoint Service’s memory plane for cross-node rebuilds), while AFlow sandboxes persist and in-flight requests fail over with prefixes intact.

- •

Tiered fault handling. Hardware health telemetry distinguishes transient crashes from machine-level failures (e.g., ECC or NIC faults): transient faults restart workers in place, whereas hardware faults swap in a standby node without restarting the job.

- •

Preemptible standby pool. Forge standby nodes run as low-priority rollout workers and contribute DRAM/SSD to the global KV-cache and Checkpoint Service pool until preempted by high-priority jobs (rerouting in-flight requests without losing trajectories) or RL failover (pulling live states from Checkpoint Service to join the target group).

#### 6.4.4 AFlow: Zero-Intrusion Agent Execution Framework

Agentic RL rollouts extend far beyond standalone token generation, requiring end-to-end execution loops that tightly couple models, tools, sandboxes, and evaluation logic. Because diverse tasks rely on distinct external agent harnesses, customizing the training framework—or instrumenting harness source code—for each integration would bottleneck scalability and introduce train–deploy skew. Paired with Forge, we introduce AFlow, a zero-intrusion agent execution framework that onboards arbitrary black-box harnesses into RL training with zero modifications to either the harness or the underlying training engine.

Gateway-Level Harness Decoupling.

AFlow decouples agent execution from RL training via standard model-inference APIs. While AFlow orchestrates end-to-end environment interaction and evaluation, Forge interposes an OpenAI- and Anthropic-compatible Inference Gateway at the model boundary to transparently bind incoming requests to training tokens, behavior log-probabilities, and trajectory metadata. Consequently, any harness capable of routing its model endpoint to the gateway can participate directly in RL, sharing a unified task specification across training and evaluation.

To reconcile black-box harnesses with RL training semantics non-invasively, the gateway dynamically injects sampling parameters, generation budgets, and trajectory identifiers without touching harness internals. Moreover, because a single rollout often emits heterogeneous model calls, Forge classifies incoming requests into main dialogue turns, context compactions, and auxiliary invocations to selectively mask policy gradient updates, while centrally adjudicating trajectory termination and truncation within its data plane. Onboarding a new harness thus requires no changes to Forge while preserving production-faithful prompts, tool invocations, and context management.

Three-Tier Architecture.

AFlow is structured into three decoupled layers—Task Representation, Abstraction, and Runtime—designed to maximize benchmark compatibility, harness extensibility, and execution flexibility:

- •

Task Representation. Tasks are specified declaratively as data: each entry encapsulates the harness recipe, user query, sandbox image, reward logic, and runtime budgets (e.g., context window and output token limits). Alongside native AFlow schemas, this layer natively ingests Harbor and Uni-Agent formats, allowing existing benchmarks to be onboarded at minimal migration cost.

- •

Abstraction. AFlow factors agentic workloads into modular Agent and Service primitives. The Agent primitive wraps either white-box policies or heterogeneous external harnesses—such as Claude Code (Anthropic, 2026a), Codex (OpenAI, 2026a), OpenCode (OpenCode, 2026), and MiniMax Code—behind a uniform interface for drop-in harness swapping. Meanwhile, stateful external dependencies, ranging from CPU/accelerator sandboxes and Redis-backed key-value stores to composite reward evaluators, are encapsulated as pluggable Services.

- •

Runtime. Distributed workers concurrently orchestrate thousands of isolated, long-horizon stateful sessions, binding trajectories, execution logs, and rewards to persistent session identifiers across RL training, evaluation, and synthetic data generation. Beyond single-agent rollouts, the runtime supports flexible multi-worker topologies—such as collaborative or dual-agent workflows where distinct workers operate over shared service instances prior to reward aggregation—scaling RL to complex, realistic environments.

### 6.5 Standard Benchmark Evaluation

Table 2: Benchmark results across five capability domains.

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

Figure 28: Score versus output length across the five reasoning effort levels (low, medium, high, xhigh, and max) on Code++ (internal), OSWorld V2.1, and Frontier Finance. Each effort level occupies a distinct operating point: on all three benchmarks, both output length and score increase monotonically from low to max, so higher levels consistently spend more tokens and achieve higher scores. Moving from low to max improves the score by 18.3, 10.6, and 7.4 points at 1.5×1.5\times, 1.9×1.9\times, and 5.7×5.7\times the output tokens, respectively, allowing users to trade inference compute for performance in predictable steps.

#### 6.5.1 Evaluation Setup

Our post-training evaluation assesses M4’s agentic and domain-specific capabilities across multiple domains:

- •

Agentic Coding. FrontierCode-AA 2.0 (Artificial Analysis, 2026a), Terminal Bench 4.1 (Merrill et al., 2026), SWE-Marathon v1.2 (Desai et al., 2026), SWE-SWEEP (Lieret et al., 2026), Frontier SWE-v2 (Kondra et al., 2026), ProgramBench (Yang et al., 2026), NL2Repo-Pro Bench (Qi et al., 2026), Vibe Code Bench v1.1.1 (Tran et al., 2026), and our internal Code++ benchmark.

- •

Research & Systems Engineering. Terminal Bench Science (Terminal-Bench-Science Team, 2026), FrontierCS 2 (FCI) (Mang et al., 2026), FrontierRSI v1.1 (Abundant AI, 2026), Posttrain Bench v1.2 (Rank et al., 2026), and RSI-Infra Bench (researchBoost-Agent Team, 2026).

- •

Computer Use. OSWorld v2.1 (Yuan et al., 2026).

- •

Circuit Engineering. Analog Design Bench (Analog Design Bench Team, 2026) and Razavi-Bench (Zhang et al., 2026c).

- •

Finance & Business. Finance Agent v2 (Bigeard et al., 2025), Frontier Finance (Zhang et al., 2026b), Banker Tool Bench (Lau et al., 2026), EMB (Vals AI, 2026a), Tax Agent Bench (Vals AI, 2026b), and YC-Bench (He et al., 2026), for which we report net worth in USD.

We additionally report results from three third-party arenas: Code Arena (WebDev Overall) (Arena Team, 2025), DesignArena (HTML) (Design Arena Team, 2026), and Agent Arena (Arena Team, 2026). Ratings are based on human votes before the report publish.

Our default sampling configuration uses a temperature of 1.0 and a top-pp of 0.95. M4 results in the main evaluation table are reported at Max reasoning effort.

Task-based results include internally conducted evaluations, evaluations performed by third-party providers, and publicly reported leaderboard or vendor scores. Benchmark-specific harnesses, scoring and aggregation procedures, result sources, and known differences in evaluation protocols are documented in Appendix B.

#### 6.5.2 Evaluation Results

Table 2 summarizes MiniMax-M4’s performance across five capability areas. MiniMax-M4 achieves the highest reported score among the compared open-weight models on 27 of the 30 benchmarks, demonstrating broad strength across agentic tasks and specialized professional domains.

Agentic Coding.

MiniMax-M4 leads the open-weight comparison on 10 of the 11 agentic coding benchmarks. It scores 33.0 on FrontierCode-AA 2.0, 44.0 on SWE-Marathon v1.2, and 40.0 on ProgramBench, exceeding the next-best open-weight results by 4.8, 4.8, and 8.5 points, respectively. This strength extends to web development, where it achieves scores of 1725.0 on Code Arena (WebDev Overall) and 1440.0 on DesignArena (HTML). On the latter, its score is close to Claude Opus 5.5 (1445.0) and Gemini 4 Neon (1437.0).

Research and Systems Engineering.

MiniMax-M4 obtains the highest open-weight scores on five of the six evaluations in this category. The largest margins are on FrontierCS 2 (FCI) and RSI-Infra Bench, where its scores of 46.6 and 22.5 exceed the next-best open-weight results by 12.6 and 8.3 points, respectively. It also leads the open-weight comparison on Terminal Bench Science (42.9), FrontierRSI v1.1 (15.8), and Posttrain Bench v1.2 (38.2). On PMPP-Hard, it scores 85.5, close to the best reported result of 86.9.

General Agent Capabilities.

MiniMax-M4 ranks first among the compared open-weight models on Agent Arena (1194.0), Vals Index v2.2 (61.7), and OSWorld v2.1 (80.0). Its OSWorld result is 1.8 points below Claude Opus 5.5, indicating competitive performance on this computer-use evaluation.

Circuit Engineering.

MiniMax-M4 achieves the highest open-weight scores on both Analog Design Bench (88.7) and Razavi-Bench (94.3). On Razavi-Bench, it exceeds Kimi K3.1 Pro by 9.5 points and GPT-6.2 Sol by 1.6 points, while remaining within 3.4 points of the best reported result, Claude Opus 5.5’s 97.7.

Finance and Business.

MiniMax-M4 leads the open-weight comparison on all seven finance and business benchmarks. On Frontier Finance, it scores 64.1, exceeding DeepSeek-V4.1-Flash-1017 (57.4), Claude Opus 5.5 (57.2), and GPT-6.2 Sol (47.0), and remaining within 2.5 points of Gemini 4 Neon (66.6). Its scores of 66.7 on Finance Agent v2 and 75.5 on Banker Tool Bench are also close to the strongest reported proprietary results of 69.5 and 79.0, respectively. On YC-Bench, MiniMax-M4 achieves a reported net worth of USD 2.9 million, matching Claude Opus 5.5 at the displayed precision and exceeding all compared open-weight models.

Performance across Reasoning Effort Levels.

MiniMax-M4 supports five reasoning effort levels: low, medium, high, xhigh, and max. As shown in Figure 28, both scores and output tokens per trajectory increase monotonically with effort on Code++ (Internal), OSWorld v2.1, and Frontier Finance. Moving from low to max improves scores by 18.3, 10.6, and 7.4 percentage points, respectively, using approximately 1.5×1.5\times, 1.9×1.9\times, and 5.7×5.7\times as many output tokens. These settings allow users to balance token usage against task performance, with the cost of additional gains varying across workloads.

### 6.6 Performance on Real-World Tasks

#### 6.6.1 Constructing Composite Design Tasks with Real-World References

Code gives a single foundation model a common interface to tools for modeling geometry, simulating motion, and rendering scenes. Through these tools, the model can build digital artifacts that capture measurable features of the physical world, from the shape of a landscape to the motion of a mechanism. We examine how MiniMax-M4 uses this interface for 3D modeling, Game, and Code2Video.

Two priorities guide our task design. First, we ground tasks in real-world references so that specific properties of the output can be checked directly. Second, we construct composite tasks in which later stages depend on results produced with other tools. These dependencies let us examine whether the model carries data and constraints reliably through a long workflow.

Real-world references. When constructing a task, we identify an observable property in the reference and specify how the finished artifact should expose it. For a ski route, elevations exported from the game can be compared with survey data at the same coordinates. For a Jacquard loom, advancing the model one card at a time lets a reader check how the perforations select the hooks, following the mechanism described in the manual.

Composite production tasks. We connect production stages by requiring them to share intermediate results. In the railway bogie film, for example, the same simulation drives the suspension animation in Blender and supplies the displacement curves overlaid during compositing. When the film cuts to a close-up or switches to slow motion, the spring position and the plotted displacement must still correspond to the same instant in the simulation.

\subsubsubsection

3D

Masonry arch. MiniMax-M4 modeled a stone arch in Blender using two dimensions from a construction manual (Grigoletto and Hollevoet, 2013, Sec. 2.6): a span of 5 m and a keystone 0.38 m thick. The animation shows the stones resting on timber centering during assembly, the keystone closing the ring, and the completed arch after the centering is removed (Figure 29A–C).

Jacquard handloom. MiniMax-M4 built an interactive model of the 200-hook Jacquard mechanism described by Posselt (1888). A sequence of 80 punched cards, generated for the demonstration, drives both the hook motion and the weave. Stepping through the cards in the browser shows how the holes in each card determine which warp threads pass over the weft (Figure 29D–F).

Figure 29: Stone arch and Jacquard loom. The film frames show timber support before closure, the crown joint, and the opening after support removal (A–C). The browser views show the loom, the card that selects the warp threads, and the resulting interlacing (D–F).\subsubsubsection

Game Grey Tide. MiniMax-M4 built a first-person shooter set in a container port (Figure 30A–B). For closed containers, the game sizes both the visible meshes and the collision boxes using published exterior lengths of 6.058 m for the 20-foot units and 12.192 m for the 40-foot units (German Insurance Association, n.d.). A scripted playthrough disabled all three relays and reached the extraction point.

Mont Blanc ski simulator. MiniMax-M4 used IGN lidar data for the ski slopes and Copernicus elevation data for the surrounding mountains (IGN, n.d.; European Space Agency, n.d.). The simulator renders the slopes from a 10 m grid and uses the local gradient to compute downhill acceleration (Figure 30C–D). We compared the game’s exported elevations with the 4 m IGN-derived source grid at 2,002 points along the Vallée Blanche route. The median absolute difference was 0.30 m and the maximum was 14.1 m (Figure 30E).

Figure 30: Grey Tide’s quay and warehouse (A–B). The ski route on survey contours and in the game (C–D). Elevation profiles and residuals at matching route positions (E).\subsubsubsection

Code2Video A continuous flight over Marina Bay. MiniMax-M4 used OpenStreetMap building footprints and shoreline data to reconstruct Singapore’s Marina Bay waterfront. The browser renderers and Blender Cycles follow the same camera path through seven visual styles in a 75-second flight (Figure 31A–B). At 29.83 s, the roofline of Marina Bay Sands stays continuous across the wipe from Canvas polygons to CSS 3D (Figure 31C).

Railway bogie suspension. MiniMax-M4 modeled the primary coil springs that connect the axle boxes to the frame of a three-axle bogie (The Engineering Blog, 2020). A single simulation supplies the wheelset positions for the Blender animation and the spring deflections for the overlaid plots. At one-eighth playback speed, the three traces respond in sequence as the axles cross the rail joint (Figure 31D–F).

Figure 31: Marina Bay in the Cycles finale (A), on the working map (B), and across the Canvas-to-CSS wipe (C). Map data © OpenStreetMap contributors. In the bogie film, the spring traces accompany the three axles crossing the joint (D). Close-ups show the leading wheel at the joint (E) and on the curve (F).

#### 6.6.2 Automated Cryptanalysis

Cryptanalysis is a rigorous test of long-horizon reasoning, mathematics, and code execution: a theoretical insight only matters if it translates into an end-to-end exploit that recovers a key, forges a ciphertext, or produces a collision. We evaluated M4444 All evaluations in Sections 6.6.2–6.6.3 were conducted using an internal cybersecurity checkpoint of M4 rather than the publicly released version. across three cryptanalytic settings:

- •

Peer-reviewed schemes: M4 uncovered a structural flaw in the CAESAR winner 𝖢𝖮𝖫𝖬0\mathsf{COLM}_{0}(Andreeva et al., 2024), enabling a nonce-respecting forgery in only two encryption queries. On the post-quantum signature 𝖲𝖡𝖢𝖵𝖮𝖫𝖤\mathsf{SBC}_{\mathsf{VOLE}}(Huth and Joux, 2026), it exploited a compression weakness to extract the full secret key from a single signature in 0.06​s0.06\,\mathrm{s} across all six parameter sets. For the NSA block cipher ARADI (Greene et al., 2024), the model leveraged structure in the public constants to extend practical single-core key recovery from 55 to 88 rounds (2.42.4–16.0​s16.0\,\mathrm{s}) and theoretical integral attacks to 99–1212 rounds.

- •

Past NIST candidates: The model produced the first practical collisions on SHA-3 candidates Waterfall (Hattersley, 2008) (0.045​s0.045\,\mathrm{s}) and full-round Blender-256 (Bradbury, 2008) (0.73​s0.73\,\mathrm{s}). Turning to post-quantum KEMs, M4 first patched memory-corruption bugs in the LOCKER reference implementation (Aragon et al., 2017) to run its experiments, then compressed the attack’s linear system from 42​PB42\,\mathrm{PB} to 58​MB58\,\mathrm{MB}, breaking all nine parameter sets in under 2​s2\,\mathrm{s}. It similarly recovered an equivalent secret key for ROLLO-I-128 (Aguilar Melchor et al., 2019a) in 5.97​s5.97\,\mathrm{s}, and autonomously discovered and exploited over a dozen previously unknown vulnerabilities across ten other candidates (Plantard et al., 2017; Aguilar Melchor et al., 2019b; Lu et al., 2019; Zhao et al., 2017; Baldi et al., 2017; Dobraunig et al., 2019; Penazzi and Montes, 2019; Yamada et al., 2017; Iwata et al., 2019; Andreeva et al., 2019).

- •

Cryptographic challenges and open problems: On the TII McEliece challenges (Technology Innovation Institute, 2023), M4 reduced the underlying algebraic system by up to 6.59×6.59\times, solving 9494 Track-2 instances (5555 previously unbroken) at 6,180×6{,}180\times–43,400×43{,}400\times the speed of prior records (Bardet et al., 2026; Weis, 2026; Saarinen, 2026). On HAWK (Ducas et al., 2022; Bos et al., 2025), its algorithmic optimizations lowered attack complexity by 9.39.3–23.823.8 bits across all parameter sets and recovered a challenge key in 30.9​min30.9\,\mathrm{min} on a single core (690×690\times speedup). Beyond cryptanalysis, M4 disproved two of Tokareva’s conjectures on Boolean bent functions (Tokareva, 2014; Tokareva, 2016), formalizing the counterexamples in Lean 4 (Feng et al., 2026).

Scope and responsible disclosure. None of these findings affect standardized or production cryptography. All targets are unstandardized submissions, round-reduced variants, or public challenges. We notified the respective authors prior to publication and released our verification scripts and artifacts at https://github.com/MiniMax-AI/Research.

#### 6.6.3 Real-World Repository Auditing and Risk Convergence

Standard vulnerability benchmarks typically evaluate whether a model can spot a specific bug. Production security, by contrast, requires risk convergence: systematically auditing an entire repository to identify and patch as many vulnerabilities as possible without overwhelming maintainers with false positives.

To evaluate this aspect, we curated an end-to-end auditing benchmark spanning 1010 production open-source repositories across six language ecosystems: rdesktop, proftpd, net-snmp, httpd, and 7zip (C/C++); grafana (Go/TypeScript); roundcubemail (PHP); django (Python); rails (Ruby); and spring-ai (Java). We initially seeded the benchmark with 198198 historical CVEs tied to specific commit snapshots. During pilot runs, however, models repeatedly surfaced genuine, previously undocumented vulnerabilities that naive scoring would penalize as false positives. To establish a rigorous ground truth, we executed an exhaustive 2424-pass sweep per repository (88 passes each across DeepSeek-V4.1-Flash, GLM-5.3, and MiniMax M3.1 Flash) and manually triaged every candidate report—confirming 358 previously undocumented vulnerabilities and expanding our ground truth to 556 verified flaws.

Evaluation and Results.

We evaluated M4 inside the standard Claude Code harness using a minimal, unguided prompt instructing the agent to audit the repository and patch any vulnerabilities it discovered. To reflect real-world triage economics—where missing a critical vulnerability is costlier than reviewing a plausible alert, yet noise must remain bounded—we use the F2F_{2}-score (weighting recall twice as heavily as precision) as our primary metric. Across all 556556 ground-truth vulnerabilities, M4 autonomously locates and patches over 48.2% in a single unguided run (Pass@1) with an F2F_{2}-score of 52.4%, scaling to over 70.9% across three independent runs (Pass@3).

#### 6.6.4 Real-World Finance

Real-world finance and insurance practice requires turning thousands to tens of thousands of pages of raw filings and transaction ledgers into decision-ready models, diligence reports, and committee materials. Equipped with code execution and document tooling, M4 executes these engagements end to end—decomposing multi-stage objectives, authoring custom parsing and modeling scripts, embedding dynamic reconciliation checks, and grounding key figures in primary sources. To evaluate this capability under institutional standards, we introduce Finance-Last-Exam, an end-to-end financial deliverable benchmark co-developed with frontline experts at leading financial institutions across core high-value functions—private equity, investment banking, secondary-market funds, management consulting, and insurance and actuarial science—spanning both Greater China and global markets. Tasks pair realistic practitioner dispatches with uncurated data rooms retaining real-world version conflicts, definitional discrepancies, and noise; deliverables are verified via independent formula recalculation and practitioner-co-written rubrics covering financial accuracy, cross-statement reconciliation, and analytical completeness.

LBO Modeling and Investment Committee Deliverables.

On a 116-file, 7,877-page data room spanning regulatory filings, deal materials, broker research, and industry data, M4 completed a single autonomous run (158 model calls, 164 tool calls) to deliver a three-statement LBO model alongside an assumptions memo. The workbook spans 1,078 rows and 3,846 live formulas (957 cross-sheet links) covering historical financials, operating projections, multi-tranche debt paydown, exit valuation, and return sensitivities. Independent recalculation confirmed zero formula errors across all 3,846 formulas, while ten self-constructed integrity checks—covering balance-sheet balancing, cash reconciliation, sources and uses, and the exit value bridge—all reconciled cleanly; without detailed specifications, M4 autonomously applied institutional conventions with full dynamic scenario recalculation. On a second assignment over the same data room, M4 completed a single autonomous run (189 model calls, 193 tool calls) to produce a high-density investment committee company profile with six native editable charts, eight financial and peer-comparison tables, and a formula-driven supporting workbook—completing both deliverables in under two hours, work that could require several working days from a seasoned practitioner.

Large-Scale Due Diligence and Detail Recovery.

In an IPO due diligence assignment over a 150-file, 11,464-page data room (spanning IPO filings, inquiry responses, peer disclosures, and broker research) containing an earlier draft prospectus and an error-bearing secondary summary table, M4 delivered in under an hour a 45-page, 12-section analytical report with 51 data tables—work that could require several working days from a deal team. M4 reconciled conflicting workspace records and anchored key offering terms, valuation metrics, and ownership structure to primary official filings. In a separate take-private diligence across a 587-file, 6,242-page workspace combining exchange announcements, shareholding disclosures, periodic reports, and broker research, M4 completed a run in under half an hour (121 model calls, 127 tool calls) to build a multi-sheet, dynamically linked shareholder-cost and offer-scenario workbook with zero recalculation errors, uncovering and incorporating a scattered, low-percentage related-party holding material to the independent-shareholder vote analysis.

Full-Cycle Actuarial Reserving and Ratemaking.

From a 621,255-row workspace for a CAD 485.5M Canadian commercial auto portfolio mixing valid ledgers with broken extracts, repeated installment premiums, and running reserve snapshots, M4 completed a single ∼\sim3-hour autonomous run (177 model calls, 179 tool calls) to deliver a reconciled 12-file Pricing Committee package passing all deterministic verification checks—work that could require one to two weeks from an actuarial analyst. Centered on a 25-sheet, 557,450-row Excel workbook with 20,815 live formulas (10,300 cross-sheet links) alongside a PowerPoint deck, Word memo, diagnostic reports, and CSV schedules, M4 linked 376,450 canonical source rows to 69-month development triangles, a strictly causal 2024 backtest, 131,645 vehicle mileage records, and a live sensitivity table with zero formula or OOXML errors. It discarded 244,805 decoy rows, deduplicated 49,559 installment rows to match CAD 430.7M of earned premium within 0.05% (avoiding 3.9×3.9\times inflation), separated reserve snapshots from paid increments across 195,246 claim rows, removed 1,785 pre-cutoff orphan claims, applied mid-year parallelogram rate splits, and rejected a decoy 10.0% schedule to compute the true 10.47% policy-weighted broker commission.

Multi-Horizon Asset Management and Liquidity Risk Control.

In asset management, we evaluated M4 on two mutual-fund tasks enforcing strict point-in-time isolation and contractual risk limits. On a four-round attribution and custodian-reconciliation cycle for a billion-RMB-scale active equity hybrid fund (251 files, 217 CSV ledgers, 22,130 rows across four reporting cutoffs), M4 delivered four review reports and four dynamically linked workbooks totaling 118 sheets and 18,100 rows with zero formula errors—covering trade-by-trade custodian reconciliation, Brinson attribution, rejection of misleading sales narratives, cash-drag analysis from a large subscription inflow during a sharp market reversal, and full-year benchmark and dividend reconciliation without future-data leakage. On a redemption liquidity-stress task for a multi-billion-RMB tech-themed active equity fund (32 files), M4 produced a 13-page deleveraging plan and a 22-sheet, 1,400-row dynamically linked scheduling workbook with zero formula errors enforcing the 65% contractual equity floor and stressed 10% ADV liquidation cap per stock while excluding post-cutoff news.

#### 6.6.5 Real-World Chip Design and EDA

Real-world integrated circuit (IC) design requires turning a functional specification into a verified circuit and physical layout that simultaneously satisfies electrical, timing, area, and manufacturability constraints inside commercial Electronic Design Automation (EDA) toolchains. Unlike isolated RTL coding benchmarks that stop at short snippets or behavioral simulation, an industrial chip design task spans tightly coupled stages where downstream physical implementation and signoff depend directly on upstream architectural and circuit decisions. Equipped with code execution and commercial EDA tools, MiniMax-M4 executes these workflows end to end across both analog and digital domains: reading vendor documentation, manipulating native circuit databases, authoring multi-stage flow scripts, diagnosing signoff reports, and iterating until all engineering constraints close.

Analog Circuit Migration and Simulation.

In analog IC design, M4 operates Empyrean’s PyAether ecosystem across Aether and ALPS to automate design entry and verification. Rather than emitting disconnected netlist text, the agent manipulates the native circuit database directly, covering library creation, view editing, netlist connectivity, device property updates, hierarchy traversal, and parameterized cell operations, and couples these edits with automated DC, AC, and transient simulations in ALPS. On a real-world migration task, M4 batch-converted 200 open-source analog circuit topologies into readable, automatically verifiable native schematics in Aether, closing the loop from programmatic database editing to circuit-level simulation verification.

Digital Accelerator Implementation and Hardware Bring-Up.

In digital IC design, we collaborated with the ChipGPT team at the Institute of Computing Technology, Chinese Academy of Sciences (ICT, CAS), to evaluate M4 (operating through MiniMax Code) on the end-to-end implementation of a dedicated hardware accelerator for MiniMax Sparse Attention (MSA), which attends only to a small subset of selected KV blocks to reduce long-context compute and memory traffic. Starting from the MSA paper and a derived hardware architecture specification, M4 authored the RTL and verification testbenches, verified functional correctness bit-for-bit against a golden reference model, consulted EDA manuals to write flow scripts, and iteratively optimized timing, silicon area, and physical closure from tool reports. Using Empyrean’s seven-tool digital EDA suite (HimaSim, HimaSyn, HimaPDX, HimaFormal, HimaTime, RCExplorer, and Argus, spanning simulation, synthesis, place-and-route, formal verification, static timing analysis, parasitic extraction, and DRC/LVS), M4 completed physical implementation on the ASAP7 7 nm PDK, scaling the design to millions of gates within a compact die footprint. Beyond offline physical layout, we validated the accelerator on real hardware across two distinct FPGA platforms: an AMD Alveo V80 card and a VeriTiger-QV19P prototyping system. On physical hardware, the design closes timing at 100 MHz, passes 49.2 million test vectors with bit-exact agreement against the reference model, and executes a single 32K-context attention layer in 136 μ\mus. We further deployed the FPGA alongside a GPU on the same server, executing the remaining layers on the GPU to run the open-weight MiniMax-H3 (H3-Base, 33.1B-parameter DiT backbone) text-to-video-and-audio pipeline in BF16. The heterogeneous system generated a verified 960×\times544, 5.17 s video clip with synchronized stereo audio, demonstrating a closed loop in which model-designed hardware directly serves live foundation-model inference.

## 7 Conclusion, Limitations, and Future Directions

In this work, we present MiniMax-M4, an open-weight, natively multimodal MoE model with 2.74T total parameters, 66B active parameters, and a 1M-token context window. Efficient support for diverse accelerators allows both model development and commercial deployment to draw on heterogeneous hardware pools, providing flexibility in scaling compute and serving a broad user base. Powered by our inference stack, M4 delivers higher throughput and lower latency on domestic accelerators than several leading open-weight models running on GB300 in the evaluated serving configurations.

While M4 advances the capabilities of open-weight models, several limitations remain:

- •

Pre-training. Substantial headroom remains for scaling pre-training further, and our corpus still exhibits gaps in specialized-domain coverage. We will continue pushing pre-training to larger scales by closing these gaps through a comprehensive data meta-system alongside ongoing improvements in model architecture and training strategy.

- •

Mid-Training. Our mid-training data remains limited in scale, leaving room for substantial expansion. Evaluation coverage within the data pipeline is also incomplete: individual stages need more targeted assessments to determine how processing decisions affect data quality and downstream capabilities.

- •

Gap to frontier proprietary models. M4 achieves leading open-weight performance on a broad range of coding benchmarks, but a capability gap relative to frontier proprietary models remains. Closing this gap in software development remains an important objective of our continued scaling efforts.

- •

Effort allocation and agent reliability. M4 has room to improve in matching reasoning effort and token consumption to task demands. It also needs more reliable control over fine-grained requirements in expert tasks and stronger consistency between the artifacts it produces and the claims it makes about them. Future work will improve these aspects of execution reliability while strengthening the model’s ability to proactively formulate goals and explore complex environments.

- •

Practical computer use and human–agent collaboration. Strong benchmark performance does not yet translate into consistently efficient real-world computer use. Multi-turn perception and reasoning overhead can make routine tasks slower to complete than manual human operation. Although some browser-based workflows support background execution, many desktop harnesses—particularly on Windows—still contend with the user for input and window focus, leaving users waiting while the agent operates. Improving practical usability requires greater token efficiency and lower interaction overhead, alongside coordinated improvements to models, harnesses, and operating systems for non-intrusive human–agent collaboration.

- •

Realism, physical fidelity, and production scale in code-driven design. In code-driven 3D modeling and video generation, organic subjects such as humans and animals remain challenging, particularly in visual realism and natural motion. Faithful physical behavior also remains difficult to maintain in complex dynamics and multi-object interactions. In game development, although M4 can reduce production effort, achieving AAA-grade quality still requires substantial advances in high-fidelity modeling, gameplay design, and the integration of these elements into complete productions.

- •

Breadth and depth of scientific capabilities. Our efforts to scale training for scientific tasks are still at an early stage. Although initial scaling has yielded substantial gains, scientific domains encompass a broad range of specialized knowledge, methods, and research workflows. Expanding coverage across this space and developing deeper domain-specific expertise remain important directions for future work.

- •

Hero Run & Expert Consolidation. There remains substantial room to scale RL data and environment complexity. In addition, different teachers can exhibit conflicting behaviors during expert consolidation, and the consolidated M4 model does not always match the best performance and token efficiency achieved by the corresponding expert capabilities, leaving substantial room for improvement in future generations.

Across the training stages and scales explored in this work, M4 continued to gain capabilities without clear signs of saturation. Together with our ability to train efficiently across diverse accelerators, these results provide a strong foundation for further scaling. We will continue to push the scaling frontier across pre-training, mid-training, and post-training, while addressing the limitations above to improve practical efficiency, execution reliability, and domain expertise.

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

Alan Shen, An Chen, Aonian Li, Baichuan Zhou, Bangwei Gong, Ben Yu, Binyan Xu, Binyang Jiang, Bohan Zhang, Boji Shan, Canyu Cai, Changhao Li, Changqing Yu, Chao Han, Chenchu Zhou, Cheng Wang, Cheng Zhong, Cheng Zhu, Chenghao An, Chengjun Xiao, Chengyi Yang, Chenhao Zhang, Chenxi Wang, Chenyang Zhang, Chenyu Fang, Chi Zhang, Chi Zhou, Chuan Lin, Chunfu Zhou, Chunhao Zhang, Chunhui Du, Chunyu Zhao, Congchao Guo, Da Chen, Deming Ding, Dianjun Sun, Didi Zhu, Dingyan Zhang, Dongxu Yang, Dongyu Zhang, Fanchen Meng, Fangqi Zhou, Fei Yu, Feilong Tang, Feng Ge, Gaofeng Liu, Gengcan Chen, Gengxin Li, Guancheng Li, Guangzhe Zhang, Guanle Wang, Guodong Zheng, Hai Cheng, Haichao Zhu, Haimo Zhang, Haitao Chen, Han Ding, Han Ke, Han Wu, Hanbo Song, Hang Shu, Hanglong Lv, Hao Jiang, Hao Zhang, Haohai Sun, Haojie Tang, Haonan Lu, Haotian Zhang, Haoyu Sun, Haoyu Tang, Haoyu Wang, Haoze Wu, Hezijian Xiao, Hongbin Zhang, Hongji Wu, Houle Yang, Huiyang Li, Jiachen Yu, Jiahao Zhao, Jiahao Zheng, Jialong Li, Jian Zhang, Jianhang Cao, Jianhui Li, Jianlong Yue, Jiaqi Huang, Jiaqi Wang, Jiaqi Zhuang, Jiarong Zhao, Jiarui Song, Jiawei Wang, Jiayao Li, Jiayi Liu, Jiayuan Song, Jiayuan Xin, Jichuan Zhang, Jie Wang, Jihao Gu, Jin Zhang, Jin Zhu, Jing Mai, Jingbo Chen, Jingkai Zhou, Jingtao Wu, Jingxian Chen, Jingxin Li, Jingxuan Hou, Jingyang Li, Jingze Zhuang, Jinkai Hu, Jinyao Guo, Jitao Liu, Jize Guo, Jun Tao, Jun Zhang, Jun Zhu, Junbin Ruan, Junhao Xu, Junjie Huang, Junjie Sheng, Junjie Yan, Junlong Ke, Junxi Qian, Junyuan Zhang, Kaicheng Shi, Kaixin Wang, Kaiyan Chang, Kang Xu, Ke Yang, Kecheng Xiao, Kewei Li, Keyu Duan, Kun Wang, Lang Liu, Le Han, Lei Wang, Leon Yang, Leyi Pan, Lianfei Yu, Liang Qing, Lidong Wang, Lili Tang, Lin Li, Lin Yang, Lingyu Yang, Linxuan Li, Lisheng Huang, Liyuan Zhang, Long Liao, Lu Chen, Lu Zhang, Lunbin Zeng, Mengxin Liu, Ming Li, Ming Xu, Ming Zhong, Mingliang Tao, Minlong Zhou, Mo Gu, Nan Hu, Ningxin Chen, Peilin Zhu, Peipei Sun, Peiyin Zhu, Peng Gao, Peng Lai, Peng Yu, Pengfei Jiang, Pengfei Li, Pengfei Tian, Penglin Li, Pengyu Zhao, Qiantong Tang, Qidi Xu, Qihua Han, Qijian Tian, Qin Wang, Qingchuan Li, Qingxin Ran, Qingyang Liu, Qingyao Li, Qingyu Yin, Qingyuan Tian, Quan Chen, Quanliang Chen, Qunhong Zeng, Rong Tian, Rui Dong, Rui Gao, Ruichen Shao, Ruifeng Li, Ruijie Miao, Ruilin Hu, Ruitao Leng, Ruiwen Zhou, Ruize Zhang, Rungeng Qiu, Runyu He, Runzhe Zhan, Shanqi Liu, Shaobo Wang, Shaopu Song, Shengdi Zhou, Shidong Yang, Shijie Xie, Shiqi Zhou, Shuai Liu, Shun Yao, Shuwen Li, Sichen Li, Sicheng Pan, Simin Xiong, Siqian Fu, Siyu Chen, Songlin Wu, Songquan Zhu, Taiyuan Yang, Tao He, Tao Li, Tao Zhu, Taozhu Zhou, Tian Xie, Tiancheng Qin, Tianrun Liang, Tianrun Zhang, Tianshuo Han, Tianyi Li, Tianyi Xu, Tianyu Wang, Tiehu Peng, Tong Chen, Vito Zhang, Wei Li, Wei Liu, Wei Xiong, Weiduan Sang, Weiming Xie, Weiqi Xu, Weitao Li, Weiwei Chen, Weixiang Chen, Weiyu Cheng, Weiyuan Xu, Wenhui Gu, Wenming Ding, Wenqiang Peng, Xi Su, Xiancai Chen, Xiang An, Xiangjun Song, Xiangxin Meng, Xiangyuan Wang, Xianzhen Luo, Xiao Deng, Xiaobo Li, Xiaodong Han, Xiaolong Li, Xiaoxu He, Xiaoyu He, Xiaoyu Tan, Xihao Song, Xincheng Wen, Xingjian Wu, Xingyi Han, Xinhao Song, Xinjie Zhang, Xinyu Guan, Xirui Nie, Xiule Lin, Xu Min, Xuan Lu, Xuan Ouyang, Xue Zhang, Xuesen Cai, Xuhang Chen, Xun Zou, Xunhao Lai, Xutong Li, Yan Gong, Yan Ying, Yan Zhang, Yang Wang, Yang Xiang, Yang Xu, Yang Zhang, Yansi Li, Yansong Feng, Yanxi Wu, Yao Yao, Ye Shi, Ye Tang, Yichen Wang, Yicheng Chen, Yicun Yang, Yifang Qin, Yige Lou, Yiheng Cao, Yikuan Tuo, Yilun Jin, Yingjie Zhu, Yiwei Yin, Yiwen Huang, Yixuan Diao, Yizheng Zhu, Yonghong Duan, Yongshuo Huang, Yu Gao, Yu Wang, Yuan Li, Yuanxiang Ying, Yuanzhe Shen, Yudong Pan, Yufan Feng, Yufeng Yang, Yuhao Li, Yuhuan Liu, Yulin Hu, Yulong Ao, Yunan Huang, Yunji Li, Yuntao Wen, Yunyi Huang, Yunze Wu, Yusen Zhang, Yushen Lin, Yusu Hong, Yutao Xie, Yuwen Liao, Yuxiang Tang, Yuxin Chen, Yuxin Zhang, Yuxuan Chen, Yuxuan Sun, Yuze Wenren, Zaiyuan Wu, Zehao Li, Zejian Luo, Zekun Li, Zeliang Chu, Zerui Chen, Zetao Liang, Zeyu Gu, Zezhou Wang, Zhaibin Cui, Zhaohui Wang, Zhaohui Zhong, Zhaowu Pan, Zhaoxuan Liu, Zhen Gao, Zheng Huang, Zheng Pan, Zhengbo Jiao, Zhengmao Zhu, Zhengting Wu, Zhengyuan Peng, Zhenhua Fan, Zhenjie Hong, Zhennan Shen, Zhenzhen Wang, Zhi Shi, Zhi Zhang, Zhichao Xu, Zhihang Lin, Zhihao Liang, Zhihao Luo, Zhikai Lei, Zhilin Wang, Zhishuai Zhang, Zhitao He, Zhiwang Shi, Zhiwei He, Zhixuan Li, Zhiyi Wan, Zhiyuan Liu, Zhongyuan Li, Zichen Wen, Zihang Ma, Zijia Wu, Zijian Zhou, Zijun Sun, Zishan Huang, Zixuan Wang, Ziyao Ren, Zuhao Zhang

### B Evaluation Details

#### Agentic Coding

- •

FrontierCode-AA 2.0. Evaluated by Artificial Analysis using Stirrup (Artificial Analysis, 2026b). Source: https://artificialanalysis.ai/evaluations/frontiercode-2-0.

- •

Terminal Bench 4.1. Competitor scores come from Artificial Analysis. Neon uses the AA / Antigravity CLI (Google Antigravity Team, 2026) result cited by Google; other competitors use AA / mini-swe-agent results. Source: https://artificialanalysis.ai/evaluations/terminalbench-4-1.

- •

SWE-Marathon v1.2. Scores from https://www.abundant.ai/.

- •

SWE-SWEEP. MiniMax-M4 and Kimi K3.1 Pro are evaluated internally using mini-swe-agent 2.4.5, with four runs per task, scored by bugs resolved. Other scores are sourced primarily from the Gemini 4 Neon model card, supplemented by the official leaderboard and paper: https://swesweep.com/.

- •

Frontier SWE-v2. MiniMax-M4, Kimi K3.1 Pro, and DeepSeek-V4.1-Flash are evaluated internally. Other reported scores come from official traces. No official result is available for GPT-6.2 Sol.

- •

ProgramBench. MiniMax-M4 is evaluated internally using OpenCode v2.2.7. Other scores come from vendor technical blogs, or https://www.vals.ai/benchmarks/programbench when unavailable.

- •

NL2Repo-Pro Bench. Scores from https://tokenwave.ai/.

- •

Vibe Code Bench v1.1.1. Evaluated by https://www.vals.ai/ on a private test set.

- •

Code++ (Internal). Internally evaluated on 50 tasks with eight runs per task, reporting mean pass rate. Neon uses Antigravity CLI, GPT-6.2 Sol uses Codex, and all other models use Claude Code.

- •

Code Arena (WebDev Overall). Source: https://arena.ai/leaderboard/code/webdev. MiniMax-M4 uses AutoEval; competitor scores are based on human votes. Scores as of December 3, 2026.

- •

DesignArena (HTML). Source: https://www.designarena.ai/leaderboard?board=code&section=overall. Scores are based on human preference votes, as of December 3, 2026.

#### Research & Systems Engineering

- •

PMPP-Hard. Internally evaluated using Claude Code v2.1.126 for all models, with one run per task.

- •

Terminal Bench Science. Competitor scores come from vendors or the official leaderboard, with AA used for DeepSeek 1017. Evaluation configurations vary by model. Leaderboard: https://www.terminal-bench-science.ai/.

- •

FrontierCS 2 (FCI). Evaluated using the official protocol at https://frontier-cs.org/#leaderboard.

- •

FrontierRSI v1.1. Based on official evaluation results from https://frontier-rsi.org/#leaderboard.

- •

Posttrain Bench v1.2. MiniMax-M4 is evaluated internally under the official v1.2 configuration. Kimi and DeepSeek scores come from Moonshot’s official model page; other scores come from the official leaderboard. No official result is available for GPT-6.2 Sol.

- •

RSI-Infra Bench. Based on official evaluation results from https://ai4ai-for-anything.github.io.

#### General Agent Capabilities

- •

Agent Arena. Source: https://arena.ai/leaderboard/agent. Reports the overall Agent Arena Index, as of December 3, 2026.

- •

Vals Index v2.2. Scores evaluated and provided by Vals.ai. Source: https://www.vals.ai/benchmarks/vals_index.

- •

GDPx v1.0 — Score. Scores evaluated and provided by SemiAnalysis. Source: https://gdpx.semianalysis.com/.

- •

OSWorld v2.1. MiniMax-M4 is evaluated internally on the Full Set using Claude Code and MiniMax’s Computer-Use MCP (Anthropic, 2024). Competitor scores come from K3.1 Pro’s technical report. Fable 5.2 uses Anthropic’s Offline Set result, which is not directly comparable with Full Set scores.

#### Circuit Engineering

- •

Analog Design Bench. MiniMax-M4 and Fable 5.2 are evaluated internally using Claude Code, with three and one runs per task, respectively. Other scores come from the official leaderboard.

- •

Razavi-Bench. MiniMax-M4 is evaluated internally under the official protocol. Other reported competitor scores come from the official leaderboard at maximum reasoning effort.

Table 3: Coefficients of the 10-step Newton–Schulz schedule used in M4.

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

- •

Vals Finance Index. Scores evaluated and provided by Vals.ai. Source: https://www.vals.ai/benchmarks/finance_index.

- •

Frontier Finance. Internally evaluated using a LangChain (Chase, 2022) reimplementation of Finance Agent v2, with three M3.1-Flash judging runs and majority voting.

- •

Banker Tool Bench. Internally evaluated using OpenCode 1.17.18, with M3.1-Flash as the judge model.

- •

EMB. Scores evaluated and provided by Vals.ai.

- •

Tax Agent Bench. Scores evaluated and provided by Vals.ai.

- •

YC-Bench (Net Worth, USD). Internally evaluated using the official harness, reporting the mean across seeds 1, 2, and 3, with the latest 20 conversation turns retained.

### C Newton–Schulz Iterations

We use Newton–Schulz iterations to approximate the matrix sign function msign​(X)\texttt{msign}(X), where XX is scaled such that all of its singular values lie below 11. We orient XX so that the Gram matrix Xk​Xk⊤X_{k}X_{k}^{\top} is formed along its smaller dimension (transposing XX if it has more rows than columns, and transposing back afterward). Starting from X0=XX_{0}=X, each step k=1,…,10k=1,\ldots,10 takes the form

 |  | Xk=ak​Xk−1+bk​(Xk−1​Xk−1⊤)​Xk−1+ck​(Xk−1​Xk−1⊤)2​Xk−1,X_{k}=a_{k}X_{k-1}+b_{k}(X_{k-1}X_{k-1}^{\top})X_{k-1}+c_{k}(X_{k-1}X_{k-1}^{\top})^{2}X_{k-1}, |  | (37)

where the iteration-specific coefficients aka_{k}, bkb_{k}, and ckc_{k} are given in Table 3.