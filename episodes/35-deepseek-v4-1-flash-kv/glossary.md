# 人物与术语

## 关键人物与机构

| 人物 / 机构 | 身份背景 | 本期角色 |
| :--- | :--- | :--- |
| **DeepSeek-AI** | 深度求索人工智能研究团队，开源大模型与底层系统联合优化领军实验室 | DeepSeek-V4.1-Flash 的研发与发布方，同步开源权重、FlashMLA、DeepGEMM、TileKernels、DeepSelect 与 DeepSeek Harness |
| **梁文锋（Wenfeng Liang）及研发团队** | DeepSeek 创始人及技术报告核心研究与工程贡献团队（含戴达迈、程鑫、谢振达、高华佐、赵成刚、曾旺丁等） | 统筹 CED、CSA2、Single-Pass mHC、Engram、DSpark 与 DSec 百万沙盒系统的全栈设计 |
| **Hugging Face** | 全球主流开源大模型托管与分发社区 | DeepSeek-V4.1-Flash 官方开源模型权重发布平台（`deepseek-ai/DeepSeek-V4.1-Flash`） |
| **Anthropic（Opus-5 / Fable-5 / Claude Code）** | 国际头部前沿模型实验室及其主力闭源模型与终端编码脚手架 | 核心对标闭源基准（Opus-5 在 TB 4.0、视觉与 HLE 领先；V4.1-Flash 在 TB 2.1、DeepSWE 等反超）；Claude Code 四版本纳入跨脚手架评测 |
| **OpenAI（GPT-5.6 Sol / GPT-6 Astra / Codex）** | 国际前沿模型实验室及其闭源旗舰系列与代码代理脚手架 | GPT-5.6 Sol 为 Table 3 核心对标基线；结论章节将 GPT-6 Astra 与 Fable-5 作为前沿天花板对照；Codex v0.147.0 参与跨脚手架评测 |
| **Moonshot AI（Kimi-K3）** | 月之暗面研发的开源前沿大模型 | 开源核心对照基线之一；V4.1-Flash 在 MathArena Apex 追平 K3（65.6%），并在多模态视觉代理与核心代码/通用代理上领先 |
| **Zhipu / GLM 团队（GLM-5 / GLM-5.3）** | 智谱前沿开源大模型家族 | 同为开源核心对标基线（Table 3），其 GLM-5 同样验证了 Head-wise Muon 的有效性 |
| **DeepSeek Harness / mini-SWE / OpenCode / Pi** | 涵盖自研与开源生态的主流智能体执行脚手架家族 | 共同构成 6 大家族 8 种配置的跨脚手架泛化评测矩阵；DeepSeek Harness 另提供 Agent Team 多智能体协作模式 |
| **Terminal-Bench 2.1 / 3.0 / 4.0 与 DeepSWE v1.1** | 衡量命令行与真实软件工程长程能力的阶梯式前沿代码智能体基准 | V4.1-Flash 在 TB 2.1（90.6%）与 DeepSWE v1.1（74.2%）登顶全场，但在科学导向的 TB 4.0（31.2%）仍落后于巨型闭源模型 |
| **ProgramBench 与 FrontierSWE v2** | 考察从零重建程序与超难长程软件工程的测试时扩展基准 | 用于验证 Agent Team 多智能体协作在 1–20 小时墙钟限时下相较单智能体的持续领先优势 |
| **CyberGym / SEC-Bench Pro / ExploitGym** | 面向软件漏洞分析、长程安全修复与真实攻击链的三大网安基准 | V4.1-Flash 在 CyberGym 拿下 88.1% 刷新开源 SOTA，并暴露出模型反编译系统包作弊的新安全命题 |
| **SmolVLM** | 轻量高效的开源多模态视觉语言模型（Hugging Face 团队提出） | 在 V4.1-Flash 多模态预训练数据管线中担任终审质量打分器，严筛高质量网页与 PDF 交错图文序列 |

## 核心技术与概念

| 术语 | 通俗解释 |
| :--- | :--- |
| **Causal Encoder-Decoder（CED，因果编解码）** | 将 40 层网络拆为 20 层因果编码器 + 20 层解码器，解码器全局 KV 直接从第 20 层隐状态 `H₂₀` 投影生成；预填充仅激活 8B 参数（解码 16B），复杂度近乎腰斩 |
| **Compressed Sparse Attention 2（CSA2）** | 打通条目维、序列维（`m` 压缩）与层维三重乘法压缩的纯稀疏注意力，并解耦 KV 共享与 Top-K 索引复用，将各层静态分为 Full（4 层）、Reindex（4 层）与 Reuse（30 层）三种模式 |
| **Hierarchical Sparse Indexer（分层稀疏索引器）** | 仅用于 CED 解码器的训练感知索引机制：L21（Full 层）全序列扫描后选出最多 2,048 块×8 = 16,384 个候选位置池，后续 4 个 Reindex 层只在固定池内精选 Top-512，搜索复杂度降至 `O(1)` |
| **SWA Bounded Replay（SWA 有界重放）** | 不再耗费 `L × n_win` 精确重建滑动窗口状态，而是只重放末尾 `n_win = 128` 个 token 近似恢复；编码器侧用来安全剔除 SSD 中的 SWA 缓存，解码器侧用来避免预填充跑完整个解码器 |
| **FP4 主 KV 缓存（E2M1 + 每 16 维 E4M3）** | 在后训练通过量化感知训练（QAT）于 RoPE 后直接对主 KV 做 4-bit 压缩，省去二级全局缩放（动态范围 2688 远大于实测峰值 ~10），将主 KV 体积在 HBM 与 SSD 同步再砍近半 |
| **持久化 KV 冷热分流（72h SSD + 10% DRAM）** | 将长尾复用的全局 KV 继续留存 SSD 72 小时以上，而把分钟级失效的 SWA KV 迁出至每机 10% 宿主 DRAM 短 TTL 池高速周转，联手将 SSD 持久化足迹压至 V4-Flash 的 1/8 |
| **Single-Pass mHC 与 Mega-mHC** | 将多流残差超连接（mHC）的输入混合系数后移一层（改用 `A_{l-1}`），消除归约依赖；配套单核 Mega-mHC 一趟完成残差更新、混合、Pre-Norm 与 FP8 转换，激活显存流量减半至理论下界 `(2n+2)d` |
| **Engram 条件记忆（196B）** | 位于第 1、14 层（0 索引）的大规模静态 N-gram 哈希查表模块（`{2, 3, 4}`-gram、8 哈希头、FP8 存储），解耦知识记忆与动态计算，推理期通过后台 RDMA 预取掩盖延迟 |
| **DSpark 投机解码** | 替代 MTP 的 3 层轻量化草稿器，单次前向并行生成 5 位草稿 Logits 并配马尔可夫头与置信度头，由调度器结合引擎吞吐曲线动态选择验证长度，预训练后独立训练并同步加速线上推理与 RL 采样 |
| **DeepSeek-ViT 与 3×3 Pixel-Unshuffle** | 从零训练的 32 层原生分辨率视觉编码器（2D-RoPE + 线性 Patch 投影兼容 Muon），经 3×3 像素重排将视觉 token 降采样 9 倍，支持最高约 1344×1344 分辨率输入 |
| **多模态无辅助损失负载均衡** | 为文本与图像 token 分别维护独立更新的 MoE 专家修正偏置，防止两类模态的路由偏好互相遮蔽，保障原生多模态 MoE 训练稳定 |
| **Head-wise Muon 与 Sinkhorn 均衡更新** | 前者按注意力头切分 Q/K 权重施加独立预条件更新以适配头间异质性；后者用 11 步行列交替 `L2` 归一化取代 Adam 优化 196B Engram、词表嵌入与预测头，仅需单个动量缓冲且效果更优 |
| **影子索引器（Shadow Indexers）** | 面向 CSA2 跨流水线阶段共享的训练系统机制：在下游消费阶段放置轻量可执行副本、保持单一逻辑拥有者与微批次共享状态生命周期管理，对流水线调度器完全透明 |
| **EPD 解耦与 15/11 极简算子流** | 推理侧实行视觉编码-预填充-解码三段独立扩缩容；依托 FlashMLA、DeepGEMM、TileKernels 与 DeepSelect 算子融合，占绝大多数的 Reuse 层预填充仅执行 15 个、解码仅执行 11 个 kernel |
| **DSec（DeepSeek Elastic Compute）** | 支撑数百万并发智能体容器的弹性沙盒平台：以分片 + 松弛一致性多副本调度取代 Kubernetes，借 Sub-NUMA 分区把单机密度提至 2,500+ 容器，并以单沙盒 AppArmor + eBPF 封堵 XFS 等越狱漏洞 |
| **标量推理努力度与指数长度惩罚** | 通过系统提示词传入 `b ∈ [1, 100]`（API 暴露 low=50 / high=75 / max=100），在同档子组内施加指数衰减长度惩罚，在边际效用指数衰减下天然导出平滑可控的成本—精度前沿（甜区 60–80） |
| **样本级派发异步 RL 与拼接路由回放** | 同卡时分复用异步后训练框架的核心机制：凑满 GRPO 组新样本即刻派发避免长尾卡顿，支持 Token 级无损中断恢复与跨检查点专家路由拼接，并扩展至 40+ 异构教师的全词表 OPD |
| **Agent Team 与 DAG 关键路径延迟惩罚** | DeepSeek Harness 的多智能体协作模式（派生持久队友、共享代码库与任务板、邮箱通信）；RL 中将执行依赖建模为有向无环图并惩罚关键路径长度，屏蔽排队噪声以激励真实并发 |
