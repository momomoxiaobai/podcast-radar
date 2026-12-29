# 无悔使用 LoRA：John Schulman 团队用 SFT 与 RL 实证划出媲美全量微调的黄金边界

> **原文**：[LoRA Without Regret](https://thinkingmachines.ai/blog/lora/) · Thinking Machines Lab: Connectionism
>
> **作者**：John Schulman & Thinking Machines Lab
>
> **原发布**：2025-09-29（原文约 18 分钟阅读）
>
> **收录更新**：2026-12-29
>
> **阅读说明**：这里是精华摘要，完整中文技术精编见 [[tab:transcript|精编全文]]，官方英文原版实录见 [[tab:verbatim|原文全文]]，人物与术语速查见 [[tab:glossary|人物与术语]]。

<figure>
<img src="assets/cover.svg" alt="无悔使用 LoRA：Thinking Machines Lab 技术实证封面图">
<figcaption>图 1：John Schulman 与 Thinking Machines Lab 提出的“无悔使用 LoRA”实证总览——只要覆盖全层 MLP/MoE、容量不溢出并采用约 10× 学习率，LoRA 即可在 SFT 与 RL 中与全量微调同效收敛，且单步 FLOPs 仅为全量的略超 2/3。</figcaption>
</figure>

当代前沿语言模型动辄坐拥万亿级参数、吞吐数十万亿 token 的预训练语料，以此编码人类书面知识的宏大图谱；但进入后训练（post-training）阶段后，数据集骤然收窄，行为目标也远比预训练集中。**用万亿比特级权重去承载兆比特或吉比特级后训练更新，在直觉上天然显得浪费。**低秩适配（LoRA）正是基于这一直觉，将原权重矩阵 `W` 改写为冻结底座与低秩更新之和 `W' = W + γBA`，并凭借多租户并行推理（如 Punica、vLLM、SGLang）、接近推理布局的极小显存拓扑以及极速权重传输，成为最主流的参数高效微调（PEFT）方案[^1]。

然而自 2021 年问世以来，学界始终悬着一个核心疑问：**除了部署便利之外，LoRA 在样本效率与最终性能上究竟能不能追平全量微调（FullFT）？**Biderman 等人（2024）已确认 LoRA 在类预训练超大数据上会落后，但常规后训练场景的边界条件一直语焉不详。2025 年 9 月 29 日，**John Schulman 领衔 Thinking Machines Lab** 发表《LoRA Without Regret》，放弃受采样噪声干扰的单任务评测，在 **Llama 3 与 Qwen3（含 MoE）** 上横跨 **`r = 1` 至 `512`** 逐条件扫描恒定学习率，SFT 直接度量**对数损失（log loss）**，RL 严控数学正确性奖励，最终划定覆盖绝大多数后训练场景的**“低遗憾区间（low-regret regime）”**：做对挂载层、容量、批次与学习率四个细节，LoRA 即可在步效上追平 FullFT，按 FLOPs 计甚至全面反超。

## 铁律一与铁律二：容量不溢出且必须挂载 MLP / MoE，仅训 Attention 注定掉队

在 **Tulu3**（指令遵循）与 **OpenThoughts3**（推理）单轮次 SFT 中，团队取每步跨学习率的最小对数损失绘出标度律曲线：FullFT 与高秩 LoRA 重合在**随步数对数线性下降**的最优包络线上，中低秩则在与秩相关的步数阈值处脱轨。关键在于，**容量耗尽不会撞上死地板，而是表现为训练效率随“容量 / 数据规模”之比放缓[^2]。**此外，在 `10,000` 条 OpenThoughts3 子集上，LoRA 暴露出一处软肋：**对大 batch size 容忍度不如 FullFT**——批次越大损失缺口越宽，且提秩无法消除（小批次如 `32` 时差距极小并收敛），根源在于乘积参数化 `BA` 相对原矩阵 `W` 的优化动力学差异；但二者都在小批次下最优，工程中往往可自然规避。

更具颠覆性的结论来自**挂载层选择**。2021 年原论文建议仅对注意力矩阵（Attention）挂 LoRA，导致大量后续实践沿袭此法；但 Thinking Machines 在稠密模型 **`Llama-3.1-8B`** 与稀疏专家模型 **`Qwen3-30B-A3B-Base`** 上的系统消融发现：**仅挂 Attention 不仅在 SFT 与数学 RL 上大幅落后，即便靠翻倍秩来补齐可训练参数量依然惨败**，而仅挂 MLP 的表现则与全层（MLP + Attention）几乎难分伯仲[^3]：

| Llama-3.1-8B LoRA 配置 | 可训练参数量 | 实证表现判定 | 关键启示 |
| :--- | :---: | :--- | :--- |
| `all, rank=256` | `0.70B` | 最优（与 FullFT 持平） | 工程默认推荐，稳妥覆盖全网梯度 |
| `mlp, rank=256` | `0.49B` | 与 `all` 几乎完全持平 | 注意力层叠加 LoRA 未带来额外收益 |
| **`mlp, rank=128`** | **`0.24B`** | **显著击败 `attn, rank=256`** | 参数更少却更强，证伪“纯参数量假说” |
| **`attn, rank=256`** | **`0.25B`** | **显著落后（含小数据与 RL）** | 仅训注意力矩阵会破坏底层核对齐 |

对于稀疏 MoE，团队给每个专家配独立 LoRA，令**单专家秩 = 总秩 / 激活专家数**（Qwen3 MoE 激活 `8` 个即除以 `8`），保持与稠密层一致的参数占比。为何非 MLP / MoE 不可？作者引入 Malladi 等人（2022）的**经验神经正切核（eNTK）**：小幅微调由梯度内积 `K(i, j) = g_i · g_j` 主导，参数占比最高的 MLP / MoE 决定内积主体——唯有覆盖这些大参数层，`eNTK(LoRA) ≈ eNTK(FullFT)` 才成立，从而从第一步起复现 FullFT 轨迹。

<figure>
<img src="assets/fig-1.svg" alt="无悔区间的两大铁律：容量边界曲线与挂载层参数对照">
<figcaption>图 2：左图展示 SFT 阶段低秩适配器在容量耗尽后斜率放缓（而非触及硬下界）的演化规律；右图对比 Llama-3.1-8B 四种挂载配置，揭示仅训 Attention 在等参数下依然显著落后的 eNTK 机理。</figcaption>
</figure>

## 为何 Rank-1 足以在强化学习中匹敌全量微调：一笔硬核的信息论账本

如果说 SFT 还需要根据数据体量谨慎选秩，那么强化学习（RL）的结果则令人拍案叫绝：**采用带重要性采样修正与 GRPO 组内中心化的策略梯度算法后，即便把秩压到极致的 `rank = 1`，LoRA 在数学推理 RL 上的收敛轨线与峰值精度依然与 FullFT 难分伯仲，且展现出更宽的近优学习率平台[^4]。**

团队先用未在预训练阶段额外堆砌数学语料的 **`Llama-3.1-8B` 基座**在 **GSM8K** 与 **MATH** 上排除预训练混杂因素，随后在更具挑战性的 **DeepMath-103K** 上用 **`Qwen3-8b-base`**（训练与评测长度上限 `8,192` token）展开大规模验证：不同秩的 LoRA 与 FullFT 不仅训练曲线高度重合，在留出集 **AIME 2024 / AIME 2025** 上得分持平，连**回溯（backtracking）、自我验证（self-verification）与上下文探索**等高阶推理行为及思维链拉长趋势也如出一辙。

> “监督学习每回合大致提供 `O(token 数)` 比特的信息；而在策略梯度方法中，学习由优势函数驱动，每回合仅提供 `O(1)` 比特。当每回合包含数千 token 时，RL 每 token 吸收的信息量比监督学习少约 1000 倍。”
> —— John Schulman & Thinking Machines Lab，Reinforcement learning 节

作者进一步用**数据加工不等式（Data Processing Inequality）**把这笔直觉严格化：在 REINFORCE 梯度估计 `G = S · Adv` 中，对数似然梯度 `S = ∇ log p_θ(τ)` 在给定策略与历史时独立于未知奖励函数 `R`，唯一携带 `R` 信息的只有标量优势 `Adv`，故互信息满足 `I(G; R | history) ≤ I(Adv; R | S, history) ≤ H(Adv) ≲ log(B) = O(1)`，且与模型规模无关。落到实证数字上更是触目惊心：**MATH 实验**共 `~10,000` 题 × `32` 采样 ≈ `320,000` 比特，而 `Llama-3.1-8B` 的 **`rank = 1` LoRA 已坐拥 `300 万` 参数**，容量富余近 `10` 倍；即便是大名鼎鼎的 **DeepSeek-R1-Zero**（`10,400` 步 × `32` 题 × `16` 采样 = `530 万` 回合 ≈ `5.3M` 比特），其信息总量仍低于常规低秩 LoRA 的参数规模，作者据此明确预测其结果完全可用 LoRA 复现（当然，该 `1 bit/回合` 论证仅限策略梯度，不含预测观测、构建世界模型的 Model-based RL）。

<figure>
<img src="assets/fig-2.svg" alt="强化学习为何 Rank-1 即可匹敌全量微调：信息论容量账本">
<figcaption>图 3：SFT 与策略梯度 RL 的信息带宽落差（约 1000 倍），以及数据加工不等式界定的标量优势瓶颈；下方以 MATH 与 DeepSeek-R1-Zero 为例直观对账信息需求与低秩参数池。</figcaption>
</figure>

## 拆解超参迷雾：Adam 对称性塌缩至 2 维，以及跨 14 模型的 10× 学习率法则

阻碍团队改用 LoRA 的另一道心理门槛是超参迁移。标准写法 `W' = W + (α/r) BA`（本文固定 `α = 32`）表面牵涉 `α`、`init_A`、`LR_A`、`LR_B` 四个旋钮，但作者用两步漂亮的分析大幅削平了调参难度[^5]：

- **`1/r` 前置因子带来起点完全一致的秩不变性**：把乘积拆成 `r` 个秩一外积之和 `BA = Σ b_i a_i^T`，各分项初始化独立于 `r`，第一步更新的期望值完全相同，因此 `(1/r) Σ Δ_i` 只是同均值样本平均——**训练最早期不同秩的学习曲线近乎完全重合**（团队一度怀疑代码里 `rank` 参数没生效！），长程训练下 `r = 4` 到 `r = 512` 的最优学习率变化也不足 `2` 倍（仅 `r = 1` 偏低）。
- **四维超参塌缩为二维有效空间**：在 Adam（`ε = 0`，且可推广至按 `1/q` 缩放的 `ε > 0`）下，任意正数变换 `α → α/(pq)`、`init_A → p·init_A`、`LR_A → p·LR_A`、`LR_B → q·LR_B` 保持训练轨迹严格不变。剔除两个冗余自由度后，真正起作用的仅剩**初始更新步幅 `α · init_A · LR_B`**（因 `B = 0` 初始化，第一步与 `LR_A` 无关）与**矩阵 `A` 的演化时标 `init_A / LR_A`**。在此坐标系下，**LoRA+**（调高 `LR_B / LR_A`）与 **Unsloth 指南**（高秩时放大 `α` 迫使整体降学习率）竟殊途同归——本质都是在拉大 `init_A / LR_A`、延缓 `A` 偏离初值的节奏！但在团队实验中，经典 Hugging Face `peft` 默认配方（`A` 均匀分布 `1/√d_in`、`B = 0`、`LR_A = LR_B`、`α = 32`）始终未能被超越。
- **跨模型尺寸的 `10×` 黄金乘数与短程 `15×` 隐式调度**：在 SFT 与 RL 的每一条 U 型曲线上，LoRA 最优学习率都稳定落在 FullFT 的约 **`10` 倍**处。团队对 **`14` 个 Llama 与 Qwen 模型**在 Tulu3 上拟合标度律 `LR = M_LoRA · (2000 / hidden_size)^(model_pow + LoRA_pow)`，优化得到 **`M_LoRA = 9.8`** 且 **`LoRA_pow = 0`**——意味着 LoRA 与 FullFT 对模型隐藏维度的依赖指数完全相同！此外，由于 `B` 从零起步、随训练逐步长大（全程结束后 `B` 的谱范数大于 `A`），`A` 的更新贡献由弱变强，天然形成一条**隐式递增的有效学习率调度**；因此在 **约 `100` 步以内的短程训练**中，最佳倍率会抬升至约 **`15×`**，长程再回归 **`10×`**。

<figure>
<img src="assets/fig-3.svg" alt="LoRA 超参规律与计算效率：10倍学习率法则、二维不变量与三分之二算力拆解">
<figcaption>图 4：左栏呈现 14 个模型验证的 9.8× 学习率偏移（短程约 15×）与 Adam 不变性导出的二维超参基；右栏拆解单权重矩阵前反向 FLOPs，说明省去全矩阵权重梯度如何让 LoRA 按总算力反超全量微调。</figcaption>
</figure>

## 算力效率反超的硬账：省去全矩阵权重梯度，单步仅耗略超 2/3 FLOPs

文章最后算清了最令工程负责人心动的**算力总账**[^6]。对任意 `N × N` 权重矩阵 `W`，全量微调每步需执行三次同等量级的矩阵运算：前向 `y = Wx`（`N²`）、反向求激活梯度 `x̄ = W^T ȳ`（`N²`）以及求全矩阵权重梯度 `W̄ += x ȳ^T`（`N²`），合计 **`3N²` 次乘加**（推理的 `3` 倍）。而改用 `W + BA`（`R ≪ N`）后，冻结的 `W` 仍需前向与激活反向共 `2N²`，但昂贵的 `W̄` 梯度彻底消失，取而代之的仅为 `A`、`B` 两个极窄矩阵的前反向总计 `6NR`，总开销落至 **`2N² + 6NR`**——**仅略高于 FullFT 的 `2/3`**（注：该估算未计入长上下文下占比上升的注意力本身 FLOPs）。

> “如果把横轴从训练步数换成 FLOPs 来绘制性能曲线，LoRA 将展现出对全量微调清晰无误的优势。”
> —— John Schulman & Thinking Machines Lab，Compute efficiency advantage of LoRA 节

这意味着在“低遗憾区间”内，LoRA 并非“用精度换便宜”的妥协替代品：**它在步效上追平全量微调、在单步 FLOPs 上节省近三分之一、在显存拓扑上将训练集群压缩至接近采样推理规模、在服务层支持多租户热切换。**当样本效率相等乘以单步算力七折，按每单位计算量换取的模型能力计，LoRA 实为正面胜出。

## 原文还深入探讨了

除了上述实证规律，作者也坦诚列出了四道尚未完全闭合的前沿研究命题：其一，如何建立精确的定量预测模型，直接从 token 数或 RL 回合数反推出恰好不掉队的最小 LoRA 容量（Allen-Zhu & Li 2024 的“每参数 `2` 比特”刻画的是合成数据的极限记忆容量，而首轮总对数损失约 `1 bit / token` 仍高估了泛化所需容量）；其二，为何朴素满秩类比给出的学习率倍率 `hidden_size / (2α)` 与实测恒定 `~10×` 相悖，尚缺完整动力学理论解释；其三，像 **PiSSA**（主奇异值分解初始化，Meng et al., 2024）这类变体在同样严格的 log-loss 与全学习率扫描范式下究竟表现几何；其四，在超大规模稀疏 **MoE** 上，不同专家挂载策略如何与**张量并行（TP）**和**专家并行（EP）**高效兼容。文末同时致谢了 Dan Alexander Biderman、Weizhu Chen、Daniel Han 与 Sadhika Malladi 对初稿的宝贵意见。

---

*来源：John Schulman & Thinking Machines Lab，《LoRA Without Regret》，Thinking Machines Lab: Connectionism，2025-09-29，https://thinkingmachines.ai/blog/lora/（DOI: `10.64434/tml.20250929`）。*

[^1]: 原文导言节：阐述预训练与后训练的数据规模落差，以及多租户推理（引 Punica / Chen, Ye, et al., 2023；vLLM、SGLang）、显存训练布局与权重传输三大工程优势，并界定相对 Biderman et al.（2024）的后训练核心问题。
[^2]: 原文 What matters for LoRA、LoRA rank 与 Batch size effects 节：详述跨 `r = 1..512` 恒定学习率扫描、Tulu3 / OpenThoughts3 对数损失包络线，以及 `10,000` 样本子集上大 batch size 的秩无关损失缺口。
[^3]: 原文 Layers Where LoRA Is Applied 与 Discussion · Why LoRA might be needed on all layers 节：给出 `Llama-3.1-8B` 四组精确参数对照与 `Qwen3-30B-A3B-Base` 专家分秩配方，并引入 Malladi et al.（2022）eNTK 理论加以解释。
[^4]: 原文 Reinforcement learning 与 Discussion · Capacity 节：覆盖 GSM8K / MATH（`Llama-3.1-8B`）与 DeepMath-103K / AIME 2024–2025（`Qwen3-8b-base`，`8,192` token）实验，以及数据加工不等式证明与 DeepSeek-R1-Zero 比特预算测算。
[^5]: 原文 Setting LoRA hyperparameters 节：推导 `1/r` 首位更新期望不变性、Adam 4D→2D 不变性（统一 LoRA+ 与 Unsloth）、`14` 模型 `9.8×` 幂律拟合（`LoRA_pow = 0`）及短程 `15×` 隐式调度。
[^6]: 原文 Discussion · Compute efficiency advantage of LoRA 与 Open questions 节：推导单矩阵 `3N²` vs `2N² + 6NR`（≈ `2/3`）FLOPs 拆解，并提出容量预测、`10×` 理论、PiSSA 基准及 MoE 并行四大开放问题。
