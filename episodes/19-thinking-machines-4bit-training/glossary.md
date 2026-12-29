# 人物与术语

## 关键人物与机构

| 人物 / 机构 | 身份背景 | 本期角色 |
| :--- | :--- | :--- |
| **Thinking Machines Lab** | 前沿人工智能研究与系统工程实验室，旗下设有技术博客专栏 *Connectionism* | 本文发布方与 **Inkling 2 Small** 研发方，系统公开了从预训练至 RL 全程统一的端到端 4-Bit 训练体系 |
| **Jack Cook** | Thinking Machines Lab 研究员，*Four Over Six*（4/6 自适应块缩放）论文第一作者 | 本文第一作者，主导阐述 Inkling 2 Small 的端到端 NVFP4 数值配方、随机舍入反向、量化通信与 BBBK 内核栈 |
| **Inkling 2 Small** | Thinking Machines Lab 研发的大规模混合架构 MoE 语言模型（MoE 层后接短卷积） | 本期核心验证模型：在 GB300 NVL72 机架上仅用 68 小时完成预训练，是目前公开已知规模最大的原生 4-Bit 前向端到端训练模型，且独立绘制了原文全部技术图示 |
| **NVIDIA（Grace Blackwell Ultra / GB300 NVL72）** | 本期低精度训练所依托的 GPU 硬件架构与 72 卡整机柜互联系统 | 提供 15 PFLOPS 的 NVFP4 峰值算力、900 GB/s 单向 NVLink 带宽、硬件随机舍入、PTX 原生 S2F6 转换指令与 GB300 独有 `2SM UMMA (K=96)` 指令 |
| **Vera Rubin** | NVIDIA 面向未来的下一代 AI 计算硬件平台 | 文末提及的下一阶段适配目标，Thinking Machines Lab 正探索低精度配方如何向其演进 |
| **DeepSeek-AI（DeepSeek-V3 / DeepSeek-V4）** | 前沿开源大模型研究团队 | `DeepSeek-V3`（2024）的 FP8 分块思路与 NVIDIA 方形瓦片方案并列讨论；`DeepSeek-V4`（2026）的细粒度计算通信重叠与专家波次（Expert Waves）架构启发了本文 MoE 通信排布 |
| **TetraJet-v2（Chen et al., 2025） & Quartet II（Panferov et al., 2026）** | 聚焦 NVFP4 精准训练与无偏梯度估计的代表性前沿论文 | 启发本文采用“前向保存量化张量 → 反向重缩放 + 随机舍入”及 WGRAD 复用量化激活的设计 |
| **Cursor（Composer 2，2026）** | AI 编程模型与工程团队 | 其《Composer 2 Technical Report》启发了本文“权重按专家、激活按 Token”的外层 FP32 缩放策略，保障批次不变性与零因果泄露 |
| **Ziang Li** | 社区技术作者 | 原文在介绍 Four Over Six（4/6）自适应块缩放时特别推荐的深度解析作者 |

## 核心术语与概念

| 术语 | 通俗解释 |
| :--- | :--- |
| **NVFP4** | NVIDIA Blackwell 推出的 4-Bit 块缩放浮点格式：每 16 个 E2M1（可表达 `±{0, 0.5, 1, 1.5, 2, 3, 4, 6}`）元素共享 1 个 8-Bit E4M3 缩放因子（有效位宽 4.5 bit），再配外层 FP32 缩放；GB300 峰值算力达 15 PFLOPS，为 BF16 的 6 倍。 |
| **MXFP8 / MXFP4（微缩放格式，OCP MX）** | 开放计算项目（OCP）定义的微缩放浮点标准：每 32 个元素共享 1 个纯指数 E8M0 缩放因子（MXFP8 有效位宽 8.25 bit、GB300 峰值 5 PFLOPS）。动态范围极宽，但块缩放粒度与精度不如 NVFP4 的 E4M3。 |
| **双级缩放（Two-Level Scaling）** | NVFP4 在生产中的标准用法：内层 FP4 乘以每 16 值共享的 FP8（E4M3）块缩放因子覆盖 `[2⁻¹⁰, 2688]`，外层再乘 FP32 缩放因子将可表达幅值区间整体上下平移，写作 `x_i^{FP4} × x_{i//16}^{FP8} × x^{FP32}`。 |
| **计算效率（Compute Efficiency，CE）** | 借鉴缩放定律的指标，衡量引入某项数值或架构改动后，模型达到相同训练/评测损失所需 FLOPs 的等效变化。Inkling 2 Small 预训练付出约 2% CE 代价换取 8% 墙钟提速。 |
| **量化误差 vs. 量化偏差（Error vs. Bias）** | 量化误差是单次舍入引入的差值，随机分布的误差会在反向大批次平均中被稀释；量化偏差则是数值持续偏上或偏下舍入形成的系统偏移，会跨层跨步复利放大，是反向传播的头号天敌。 |
| **块缩放转置失配（Block-Scaled Transpose Mismatch）** | 前向 `1×16` 行块到了反向转置成 `16×1` 列块时，每个元素被迫与 15 个陌生邻居共用缩放因子，极易导致大批小值被大值行挤爆下溢归零（原文算例 221/256 归零）。 |
| **随机舍入（Stochastic Rounding，SR）** | 与确定性就近舍入（RTN）相对的概率取整方法：按当前值到上下最近邻的距离反比决定向上或向下取整，使前反向张量满足数学期望相等 `E[w_q] = E[(w_q^T)^T]`，从而根除反向梯度偏差；Blackwell 提供原生硬件加速。 |
| **32 维随机哈达玛变换（32D RHT）** | 一种能量守恒的正交矩阵旋转，能将 MoE Combine 激活中的极端离群尖峰均匀摊平至 32 个维度，大幅降低量化缩放因子，且接收端可精确求逆零失真复原。 |
| **S2F6 定点格式** | 具备 2 位有符号整数与 6 位小数的 8-Bit 线性定点格式（等距覆盖 `-128/64` 至 `127/64`），每 32 值配 1 个 E8M0 缩放因子（8.25 bit）。经 RHT 平滑后精度优于 MXFP8，且获 Blackwell 原生 PTX 指令 `cvt...s2f6x2` 加速。 |
| **BBBK（Big Beautiful Blackwell Kernel）** | Thinking Machines Lab 自研的完全确定性 MoE 融合内核栈：调用 GB300 独有 `2SM UMMA (K=96)` 与 6+7 级深流水线，结合激进 Epilogue 融合、ALU 向量化、寄存器打包与投机巨内核调度，同步打满 Tensor Core、ALU 与 NVLink。 |
| **四选六（Four Over Six，4/6）自适应缩放** | 由 Jack Cook 等人提出的 NVFP4 块缩放改进技术：量化时在将块最大值映射到刻度 `4` 或 `6` 两套缩放因子间择优以压低误差；Inkling 2 Small 仅对激活启用、权重跳过。 |
| **批次不变性与因果泄露（Batch-Invariance & Causality Leakage）** | 通过对外层 FP32 缩放采用“权重按专家、激活按 Token”的细粒度划分，确保单个 Token 的数值缩放不依赖同批次其他 Token，既维持批大小无关的一致性，又杜绝未来 Token 信息泄露。 |
