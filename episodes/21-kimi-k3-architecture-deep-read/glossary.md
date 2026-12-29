# 人物与术语

> 本页汇总《张小珺 Jùn｜商业访谈录》第 152 期“领读 Kimi K3 技术报告”中提及的关键人物、研究机构与核心架构/算法/基建术语，便于对照 [[tab:digest|精华摘要]]、[[tab:transcript|精编文稿]] 与 [[tab:verbatim|完整逐字稿]] 查阅。

## 关键人物与机构

| 人物 / 机构 | 身份背景 | 本期角色 |
| :--- | :--- | :--- |
| **孙宇涛** | 清华大学计算机系博士候选人、上海创智学院 Pre-Career 学者，RetNet / YOCO / Universal YOCO 核心作者 | 本期两小时论文领读嘉宾，串联十余篇经典论文还原 Kimi K3 的架构谱系、软硬协同与行业终局判断。 |
| **张小珺** | 《张小珺 Jùn｜商业访谈录》主理人、科技商业访谈主持人 | 本期主持人，围绕 K3 架构取舍、MLA 存废、Kimi 团队氛围及大模型演进上限展开深度追问。 |
| **月之暗面（Moonshot AI / Kimi）** | 中国前沿通用大模型公司，Kimi 系列模型研发方 | Kimi K3（2.8T 总参 / 104B 激活 / 1M 原生上下文全量开源 MoE）研发团队；以“模型内科”科学化预训练风格著称。 |
| **苏剑林** | 知名机器学习学者、月之暗面核心研究员（科学空间博客作者） | 提出 Quantile Balancing（分位数均衡）并力主从模型架构而非优化器根治激活异常值；孙宇涛在节目中预设了与他关于 Muon Outlier 的经典观点对照。 |
| **杨植麟** | 月之暗面创始人兼 CEO | 节目尾声被提及作为团队文化锚点——“大家都不怕杨植麟，谁有道理谁说了算”，体现不依赖个人英雄主义的集体协作氛围。 |
| **DeepSeek（深度求索）** | 中国前沿开源大模型公司（V2 / V3 / V3.2 / V4 等模型研发方） | 本期核心技术参照系：从 MLA、Loss-Free、DualPipe、原生 FP8/W4A8 到 V4 弃用 MLA 转大号 MQA 与 1.2T/Flash 性价比路线，与 K3 形成全方位对照。 |
| **杨松琳（Songlin Yang）** | 线性注意力与高效算子领域知名青年研究者（DeltaNet / FLA 核心作者） | 将 DeltaNet 攻克并转化为 GPU 可并行的 Chunkwise Recurrent 形式，是 Kimi Delta Attention（KDA）演进谱系中的关键一环。 |
| **董力 / 顾宇轩（微软亚研院）** | 微软亚洲研究院研究员董力及清华特奖得主顾宇轩 | 提出基于反向 KL 的白盒蒸馏经典工作 **MiniLLM**，即当下全行业盛行的 OPD（策略内蒸馏）的学术源头。 |
| **Qwen（千问）团队** | 阿里巴巴通义千问大模型研发团队 | 最早提出并验证 **Gated Attention**（在 Qwen-Next、Qwen 3.5/3.6 全面应用），被 Kimi K3 正交叠加至 MLA 形成 Gated MLA。 |
| **罗福莉** | 大模型技术专家（曾推动 MTP 等推理架构落地） | 节目引用其核心观点：MLA 推理计算冗余偏高，在 Agent 时代与 MTP（多 Token 预测）收益互相缓冲，并非永恒共识。 |
| **英伟达（NVIDIA）** | 全球领先的 AI 算力芯片与研究机构 | 其研究团队于年初提出 **Latent MoE** 架构大幅削减 EP 通信，被 K3 直接采纳；Blackwell 新硬件特性也成为解释 K3 暂不上 Sparse Attention 的关键依据。 |
| **字节跳动 Seed 团队** | 字节跳动前沿基础模型研究团队 | 较早提出 **Hyper-Connections（HC）** 扩充残差分支容量，被孙宇涛评为残差连接赛道上原创性最强的先驱之一。 |
| **Cohere 团队** | 北美前沿企业级大模型公司与研究团队 | 最早揭示混合注意力下全注意力层可撤除 RoPE 改用 **NoPE** 以实现无参长文外推，被 Kimi K3 采纳支撑 1M 上下文。 |
| **何恺明 / 黄高** | 深度学习计算机视觉与网络架构先驱（ResNet / DenseNet 作者） | 孙宇涛在溯源 Block Attention Residual 时，分别回溯了何恺明在 ResNet 两版论文中对 Pre-LN/Post-LN 的讨论与黄高老师的 DenseNet 跨层聚合思想。 |
| **Thinking Machines Lab** | 前沿 AI 研究实验室 | 将源自 MiniLLM 的反向 KL 白盒蒸馏范式重新命名为 **On-Policy Distillation（OPD）** 并推动其在行业广泛普及。 |
| **小米 / TileRT / 陈简** | 小米大模型团队、算子融合团队 TileRT 与 D-Flash 作者陈简 | 凭借 TileRT 算子融合叠加陈简团队的块级扩散草稿模型 **D-Flash** 将大模型推至 **1000 TPS**，成为孙宇涛点评 K3 投机解码潜力的标杆案例。 |

## 核心术语与概念

| 术语 | 通俗解释 |
| :--- | :--- |
| **Kimi Delta Attention（KDA）** | Kimi K3 采用的线性注意力核心模块，在 Gated DeltaNet 基础上将 Head 级标量衰减升级为 Channel-wise 通道级细粒度衰减，表达上限严格更强。 |
| **Lower-Bounded Decay（下界约束衰减）** | KDA 的典型软硬协同设计：在 16 个 Token 的 Tile 窗口内从数学上给衰减幅度设下界，确保利用类 RoPE 的倒数放缩技巧时不超出 BF16 数值动态范围。 |
| **Chunkwise Recurrent（块递归）** | RetNet 率先提出的线性注意力标准计算范式：块间串行递归保线性复杂度，块内矩阵并行吃满 GPU Tensor Core 算力。 |
| **Hybrid Attention（3:1 混合注意力）** | 以 3 层线性注意力搭配 1 层全注意力的交错架构；在实验上近乎无损地保留全注意力长文能力，同时换取最高约 4 倍理论推理加速。 |
| **YOCO / Universal YOCO** | 孙宇涛团队提出的高效架构：YOCO（You Only Cache Once）让所有层共享一份 KV Cache 且 Prefill 跳过全注意力；Universal YOCO 仅对前段线性层做循环迭代，以极小缓存增量换取性能倍增。 |
| **Gated MLA** | 将 MLA（多头潜在注意力）与 Qwen 团队的 Gated Attention 正交结合；不破坏 MLA 推理性质的同时显著提升大规模预训练稳定性。 |
| **NoPE 与 RoPE 近因偏置** | RoPE（旋转位置编码）本质只提供短程的近因偏置（Recency Bias），反而损害长文外推；在混合架构中由线性层提供位置后，全注意力层改用 NoPE（无位置编码）即可零调参丝滑扩展至 1M 上下文。 |
| **Sparse Attention 与 Index Cache** | 仅挑选部分关键 Token 计算注意力的稀疏机制；在 Blackwell 等高算力卡上逐层求 Index 开销大，需靠跨层 Index Cache 复用摊薄，但在 3:1 交错混合架构中跨层复用有效性受限。 |
| **Block Attention Residual 与 Hyper-Connections** | 残差连接演进家族：Hyper-Connections 扩大残差通道容量，Block Attention Residual 将 DenseNet 跨层聚合轻量化为块级 Attention 并解耦深度，核心卖点是推理阶段几乎免费。 |
| **Latent MoE** | 先将待分发的 Hidden State 投影压缩 2–4 倍再执行 All-to-All 通信，同时通过增宽 FFN 或切碎专家补回容量；因推理通信位于关键路径上，其推理收益远超训练。 |
| **SiTU-GLU** | K3 为防范 MLP 中间激活爆炸设计的有界激活单元：用平滑的 tanh 软裁剪替代 GPT-OSS 的硬裁剪，把 SwiGLU 所有无界分支锁死在严格上下界内。 |
| **Quantile Balancing（QB，分位数均衡）** | 苏剑林提出的无超参 MoE 负载均衡方案，一步推导出均衡偏置（留至下一步生效防泄露），彻底解决 Loss-Free 底层失效问题；K3 通过值域切桶 Histogram 直方图实现常数存储的分布式落地。 |
| **Muon 与 MuonClip** | 基于矩阵正交化（Newton-Schulz 迭代）的前沿优化器；Moonlight 补上 Weight Decay，K2 为适配 MLA 加入 QK-Clip，K3 叠加 SiTU-GLU 封死 MLP 侧异常值，并针对矩阵完整计算做了专门分布式切分。 |
| **Cosine Decay vs WSD** | 两种主流学习率衰减策略：WSD（Warmup-Stable-Decay）虽便于 Cooldown 灌入好数据，但最优学习率仍与总 Token 数强耦合且多一个衰减比例超参；K3 逆潮流回归变量更少、更易锁参的 Cosine Decay。 |
| **OPD（On-Policy Distillation，多教师策略内蒸馏）** | 源自 MiniLLM 反向 KL 的白盒蒸馏范式：“学生自己写推理过程、教师逐步纠错”。如今演变为将数学、偏好、代码等异构专项 RL 转化为同构多教师池再合版为旗舰单模型的标准流水线。 |
| **D-Flash 与 MTP** | 前沿投机推理技术：MTP（多 Token 预测）利用主干隐藏状态预猜多步，D-Flash 则借块级扩散模型专攻小 Batch 单用户极速草稿生成，与 TileRT 联手将大模型推上 1000 TPS。 |
| **MoonEP 与 FP8 Activation Offloading** | K3 分布式训练核心基建：MoonEP 借少量动态冗余专家与在线规划在不丢 Token 下实现卡级绝对均衡；FP8 激活卸载把 CPU–GPU 带宽减半，从而被计算完全掩盖。 |
| **“忒修斯之船”与“模型内科”** | 孙宇涛对 2026 年前沿大模型的两大精准注脚：Transformer 零件已全栈换新却仍沿旧名，恰如“忒修斯之船”；而月之暗面力求预训练异常可追踪、可归因的科研方法论被称为“模型内科”。 |
