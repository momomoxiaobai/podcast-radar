# 人物与术语

## 关键人物与机构

| 人物 / 机构 | 身份背景 | 本期角色 |
| :--- | :--- | :--- |
| **John Schulman & Thinking Machines Lab** | 强化学习先驱（PPO 等核心作者）与前沿 AI 研究实验室，专栏为 *Connectionism* | 本文作者与发布方；系统开展跨 SFT 与 RL 的 LoRA 实证研究，界定“低遗憾区间”并给出全层挂载、Rank-1 RL 与 `10×` 学习率等工程准则 |
| **Edward J. Hu 等（Hu et al., 2021）** | LoRA 原论文 *LoRA: Low-Rank Adaptation of Large Language Models* 作者团队 | 提出低秩适配核心公式 `W' = W + (α/r)BA` 及标准初始化方案；原论文推荐仅挂载注意力层，本文实证修正了这一默认习惯 |
| **Dan Alexander Biderman 等（2024）** | *LoRA Learns Less and Forgets Less* 论文作者；兼本文致谢评审专家 | 先前证实 LoRA 在类预训练超大数据上落后、采样评测下存在 `10×` 学习率比且仅挂 Attention 无增量增益；同时为本文初稿提供审校建议 |
| **Sadhika Malladi 等（2022）** | *A Kernel-Based View of Language Model Fine-Tuning* 作者；兼本文致谢评审专家 | 提出用经验神经正切核（eNTK）刻画大模型微调动力学，直接支撑本文对“为何小数据下也必须挂载 MLP/MoE 层”的理论解释 |
| **Weizhu Chen & Daniel Han** | 分别是 LoRA 创始合著者之一与 Unsloth 联合创始人 | 本文文末致谢的两位领域专家（与 Biderman、Malladi 并列）；Unsloth 的高秩放大 `α` 指南亦在文中被纳入二维超参基统一阐释 |
| **Chen, Ye, et al.（2023，Punica）** | *Punica: Multi-Tenant LoRA Serving* 论文作者团队 | 奠定单推理服务器常驻多组 LoRA 适配器并批处理并发采样的系统架构，现已被 **vLLM** 与 **SGLang** 广泛实现 |
| **Soufiane Hayou 等（2024，LoRA+）** | *LoRA+: Efficient Low Rank Adaptation of Large Models* 论文作者 | 提出为矩阵 `B` 设置高于矩阵 `A` 的学习率；本文证明其在 Adam 不变性二维坐标系下等价于拉大时标参数 `init_A / LR_A` |
| **Zeyuan Allen-Zhu & Yuanzhi Li（2024）** | *Physics of Language Models: Part 3.3, Knowledge Capacity Scaling Laws* 作者 | 通过合成数据集测得神经网络在长程记忆极限下约存储 `2 bits / 参数`，为本文讨论模型知识容量提供重要参照坐标 |
| **Maxim Raginsky & Alexander Rakhlin（2009）** | 统计学习与信息复杂度理论学者 | 发表黑盒凸优化反馈信息论经典工作，本文用数据加工不等式界定策略梯度 `O(1)` 比特/回合的分析思路与之直接呼应 |
| **Meta Llama 3 & Qwen3 团队** | 两大主流开源基础模型家族研发方（Dubey et al., 2024；Qwen Team, 2024/2025） | 本文全部实验的底座提供方，涵盖 `Llama-3.1-8B`、`1B` 模型、`Qwen3-8b-base`、`Qwen3-30B-A3B-Base`（稀疏 MoE）及 `14` 模型学习率标度律扫描 |
| **Tulu3 / OpenThoughts3 / DeepMath-103K 团队** | 开源后训练与推理数据集构建团队（Ivison et al., 2024；Guha et al., 2025；He et al., 2025） | 分别提供指令遵循 SFT、推理 SFT 与高难可验证数学 RL 核心实验基准，支撑本文跨领域、跨任务范式的通用实证结论 |
| **DeepSeekMath / DeepSeek-R1-Zero 团队** | DeepSeek 数学推理与纯强化学习研发团队（Shao et al., 2024） | 其组内中心化 GRPO 方案被本文 RL 实验采纳；作者按 `5.3M` 回合测算其比特预算，预测 DeepSeek-R1-Zero 成果可用低秩 LoRA 复现 |

## 核心技术与概念

| 术语 | 通俗解释 |
| :--- | :--- |
| **低秩适配（LoRA）** | 将冻结原权重 `W` 改写为 `W' = W + (α/r) BA` 的参数高效微调方法，仅训练极小低秩矩阵 `A`（`r × d_in`）与 `B`（`d_out × r`），兼得低显存布局与快速迁移优势 |
| **低遗憾区间（Low-Regret Regime）** | 本文界定的 LoRA 黄金工作区：在满足“全层挂载（含 MLP/MoE）”且“可训练参数量大于待吸收数据信息量”时，LoRA 样本效率与最终性能全面追平 FullFT |
| **全量微调（Full Fine-Tuning，FullFT）** | 后训练期间放开模型全部权重参数并保存全套梯度与高精度（常为 `float32`）优化器状态，通常需要比同模型推理采样多出一个数量级的加速器集群 |
| **多租户 LoRA 服务（Multi-Tenant Serving）** | 利用基座权重共享的特性，在 vLLM 或 SGLang 单机显存中同时加载多套适配器并对不同请求批处理并发采样，是 LoRA 的核心线上工程优势 |
| **对数损失标度律（Log-Loss Scaling）** | 本文在 SFT 评测中用对数损失取代高噪声采样基准的方法论选择：全量与高秩 LoRA 的损失随步数对数呈线性下降，低秩溢出后则呈斜率放缓而非撞上硬地板 |
| **大 Batch Size 损失缺口** | LoRA 在某些数据分布下对大批次不如 FullFT 耐受、且调高秩也无法消除的固有现象，源自乘积参数化 `BA` 相对直接优化 `W` 的动力学差异；小批次（如 `32`）下差距显著收窄 |
| **MLP / MoE 全层挂载与专家分秩** | 实证表明 `All ≈ MLP >> Attention`（`Llama-3.1-8B` 上 `0.24B` 的 `mlp, r=128` 击败 `0.25B` 的 `attn, r=256`）；在稀疏 MoE 上按“单专家秩 = 总秩 / 激活专家数（如 ÷8）”为每个专家单独挂 LoRA |
| **经验神经正切核（eNTK）** | 用样本对数概率梯度内积 `K(i, j) = g_i · g_j` 近似小幅微调动力学；因参数最多的 MLP/MoE 层主导梯度点积，仅覆盖这些层时 `eNTK(LoRA) ≈ eNTK(FullFT)` 才成立 |
| **策略梯度与 GRPO 组内中心化** | 本文 RL 采用重要性采样修正目标 `Σ (p_learner / p_sampler) · Adv_t`，每题多路采样并减去组内平均奖励作为优势，成功在 `rank = 1` 下复现回溯与自我验证等推理涌现 |
| **数据加工不等式（DPI）信息界** | 证明 REINFORCE 梯度 `G = S · Adv` 相对未知奖励函数 `R` 的条件互信息受限于 `I(G; R | history) ≤ H(Adv) ≲ log(B) = O(1)`，从第一性原理阐明纯策略梯度每回合仅含 `O(1)` 比特 |
| **首步期望秩不变性（`1/r` 缩放）** | 把 `BA` 拆为 `r` 个独立初始化的秩一外积之和，`(1/r) Σ Δ_i` 构成同均值样本平均，使训练起跑期不同秩的学习曲线精准重合、长程 `r = 4..512` 最优学习率变化不足 `2` 倍 |
| **Adam 4D→2D 参数不变性** | 在 Adam（`ε = 0` 或按 `1/q` 缩放）下，双参变换将 `(α, init_A, LR_A, LR_B)` 四维空间塌缩为“初始更新步幅 `α·init_A·LR_B`”与“演化时标 `init_A / LR_A`”二维空间，一举统一 LoRA+ 与 Unsloth 指南 |
| **`10×` 最优学习率律与短程 `15×` 隐式调度** | 跨 `14` 个 Llama/Qwen 模型拟合出 LoRA 相对 FullFT 的最优学习率倍率为 `9.8×` 且 `LoRA_pow = 0`（宽度依赖完全相同）；因 `B = 0` 起步带来有效学习率递增，`<100` 步短程最佳倍率抬升至约 `15×` |
| **单步 `2/3` FLOPs 算力优势** | 对 `N × N` 权重矩阵，FullFT 前反向需 `3N²` 乘加，而 LoRA 省去全矩阵权重梯度 `W̄` 后仅需 `2N² + 6NR`（略超 `2/3`）；叠加同等步效后按累计 FLOPs 清晰反超 FullFT |
| **PiSSA（主奇异值与奇异向量适配）** | Meng, Wang & Zhang（2024）提出的基于权重矩阵主奇异值分解初始化的 LoRA 变体，被本文列为未来亟待在恒定 LR 全扫描与 log-loss 标尺下严苛复测的开放课题 |
