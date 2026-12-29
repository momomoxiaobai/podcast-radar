# 人物与术语

## 关键人物与机构

| 人物 / 机构 | 身份背景 | 本期角色 |
| :--- | :--- | :--- |
| **DeepSeek-AI 团队** | 深度求索基础模型研发与系统工程团队（报告 Appendix A 按名首字母署名，涵括梁文锋、代达迈、赵成刚、曾旺丁、解振达、邵智宏、胡升丁、马世荣、邓成奇等百余位研发及合规成员） | 本技术报告作者，开源推出支持 1M 上下文的 DeepSeek-V4-Pro 与 DeepSeek-V4-Flash 预览版，以及混合注意力推理参考代码与 MegaMoE 融合核 |
| **DeepSeek-V4-Pro 与 V4-Flash** | DeepSeek-V4 系列双旗舰 MoE 模型：Pro 为 1.6T 总参 / 49B 激活（61 层，33T 预训练），Flash 为 284B 总参 / 13B 激活（43 层，32T 预训练） | 本期核心主角；在 1M 语境下分别仅需 DeepSeek-V3.2 单 Token 算力的 27% / 10% 与 KV 缓存的 10% / 7% |
| **DeepSeek-V3.2** | DeepSeek 上一代高效稀疏注意力开源旗舰（671B 总参 / 37B 激活，首创 DSA 闪电索引器） | V4 架构演进起点、1M 效率计算基线（100% 参照系）以及基座与搜索问答对比基准 |
| **Anthropic（Claude 4.5 / 4.6）** | 前沿闭源大模型实验室，旗下含 Haiku 4.5、Sonnet 4.5、Opus 4.5 与 Opus 4.6 | V4 在 1M 长文（MRCR / CorpusQA）、真实中文白领任务、复杂多轮写作与内部研发代码基准中的核心闭源标杆 |
| **OpenAI（GPT-5.4）** | 前沿闭源推理与代码模型研发机构 | V4 在前沿推理（HMMT / IMOAnswerBench / Apex）、Codeforces（3168 vs 3206）、Terminal Bench 2.0 与 Toolathlon 上的核心对标模型 |
| **Google DeepMind（Gemini-3.1-Pro）** | 谷歌前沿大模型团队，在广域事实知识与学科难题上领先 | V4 在世界知识（SimpleQA-Verified 75.6 vs 57.9）、1M 长文学术基准及中文写作盲测中的核心外部对照 |
| **Moonshot AI（Kimi-K2.6）与智谱 AI（GLM-5.1）** | 国内开源大模型核心阵营 | V4-Pro-Max 在 22 项公开基准中的主要开源同代参照模型 |
| **TileLang 社区与 TVM-FFI** | 面向现代神经网络内核编程的开源领域特定语言（DSL）与紧凑零拷贝跨语言接口框架 | DeepSeek-V4 融合算子主力开发栈，辅以 Host Codegen 将 Python 侧校验延迟压至不足 1 微秒 |
| **Z3 SMT 求解器与 TorchFX** | 微软研究院开源的形式化约束求解器，以及 PyTorch 原生计算图追踪变换框架 | Z3 接入 TileLang 代数系统赋能非线性整数优化分析；TorchFX 驱动 V4 零拷贝张量级自动激活检查点与共享存储去重 |
| **NVIDIA GPU 与华为昇腾（Ascend）NPU** | 国内外主流 AI 训练与推理加速硬件平台 | MegaMoE 单核波次融合方案在两大异构硬件平台上均完成实测验证（通用提速 1.50–1.73×、RL 最高 1.96×） |
| **Codeforces / MRCR 1M / CorpusQA 1M / MCPAtlas** | 国际顶级算法竞赛、百万 Token 多针检索、千万级语料真实问答与大规模真实 MCP 工具生态基准 | 全面检验 V4 极限推理、百万上下文保真度与跨框架工具泛化能力的核心外部试金石 |
| **Lean 4 / LeanExplore / Seed-Prover / Aristotle** | 形式化定理证明语言与自动定理证明评测生态 | DeepSeek-V4 在 Lean v4.28.0-rc1 上搭配开源检索工具 LeanExplore 与严格校验器 Comparator 评测，超越 Seed-Prover 与 Aristotle 并在 Putnam-2025 拿下 120/120 满分 |

## 核心技术与概念

| 术语 | 通俗解释 |
| :--- | :--- |
| **CSA（压缩稀疏注意力，Compressed Sparse Attention）** | DeepSeek-V4 混合注意力的两大支柱之一：先以跨块重叠加权把每 `m = 4` 个 Token 压缩成 1 条共享 KV（总长缩至 `1/4`），再由 64 头 FP4 闪电索引器按内容动态筛出 `Top-k` 条（Flash 512 / Pro 1024）送入共享 KV 的 MQA 计算。 |
| **HCA（重度压缩注意力，Heavily Compressed Attention）** | 混合注意力的另一支柱：以 `m' = 128` 做非重叠极限压缩，将百万序列直接压至约 7.8K 条 KV 后执行全量稠密 MQA，与 CSA 交替排布，显著摊薄超长序列的全局算力与显存开销。 |
| **部分 RoPE 与 `-i` 逆旋转** | 因 CSA/HCA 的压缩条目同时充当 Key 与 Value，常规加权和会令输出混入绝对位置偏置；V4 仅对最后 64 维施加 RoPE，并在核心注意力输出上反向施加位置为 `-i` 的 RoPE，从而精准还原相对位置编码。 |
| **分组输出投影与浅层 Hash 路由 MoE** | 因宽 MQA 输出维 `c·n_h` 极大（Pro 达 65,536），V4 将多头切分 8/16 组先降维至 1024 再拼接投影；同时摒弃 V3 前几层稠密 FFN，改用按输入 Token ID 预定义哈希定专家的前 3 层 Hash 路由 MoE，门控亲和度换用 `Sqrt(Softplus)`。 |
| **SWA 局部滑窗与 Attention Sink** | 为弥补压缩分支严格因果性下无法读取当前块内紧邻 Token 的缺口，每层并联一条无压缩的最近 128 Token 滑窗分支；同时在 Softmax 分母加入头级可学习常数 `Exp(z'_h)`，让注意力权重总和可趋近于 0。 |
| **mHC（流形约束超连接）与 Birkhoff 多面体** | 将残差流扩宽 4 倍（`n_hc = 4`）以增强表达力，并通过 20 步 Sinkhorn-Knopp 迭代把残差变换矩阵 `B_l` 约束至双随机矩阵流形（谱范数 `≤ 1` 且乘法封闭），根治深层标准超连接的数值爆炸问题，借助融合核与 DualPipe 仅增 6.7% 墙钟开销。 |
| **混合 Newton-Schulz Muon 优化器** | 用于 V4 主体权重矩阵的二阶正交化优化器：采用“前 8 步急速收敛 + 后 2 步精准锚定奇异值于 1”的 10 步混合迭代，结合 QK RMSNorm 无需 QK-Clip；训练端辅以背包均衡混合 ZeRO 与 BF16 随机舍入梯度同步。 |
| **MegaMoE 波次融合与 `6144 FLOPs/Byte` 平衡点** | 将 MoE 的 Dispatch、Linear-1/2 与 Combine 拆成细粒度专家波次并熔进单融合核（开源于 DeepGEMM），使通信完全隐藏于计算之下。对 V4-Pro 推导出算通比阈值 `C/B ≤ 2d = 6144 FLOPs/Byte`（每 1 GB/s 互联带宽可藏 6.1 TFLOP/s 算力）。 |
| **批不变与确定性算子库** | 确保同一 Token 在不同批位置产出位级完全一致且反向无随机浮点偏差：通过“单 SM + 簇内分布式共享内存多 SM”双核解码绕开 split-KV，用无 split-k 的 DeepGEMM 替代 cuBLAS，并用 SM 独立缓冲隔离消除反向 `atomicAdd`。 |
| **Z3 SMT 形式化编译（QF_NIA）** | 将 TileLang 的复杂张量索引表达式翻译为 Z3 求解器的无量词非线性整数算术，在数秒编译开销内赋能动态形状向量化、内存冒险校验与代码化简。 |
| **两阶段上下文并行（Two-Stage CP）与 TorchFX 检查点** | 面向压缩注意力的跨卡序列并行方案：先将每卡末尾 `m` 个未压缩 KV 传给邻卡补齐边界，再经全卡 All-Gather 与融合 select-and-pad 重排；训练显存则借助 TorchFX 自动追踪最小重算子图，实现零 GPU 拷贝的张量级激活检查点。 |
| **异构 KV 缓存与三级 SWA 落盘策略** | 推理端把显存分为固定池化的 SWA/未满块“状态缓存”与按 `lcm(m, m')` 对齐的“经典压缩块”；针对体积大 8 倍的 SWA 缓存，提供全量缓存、周期检查点与零缓存（仅重算尾部 `n_win · L` Token）三种 SSD 落盘权衡方案。 |
| **预期路由（Anticipatory Routing）与 SwiGLU 钳位** | 万亿 MoE 训练防尖峰双保险：尖峰回滚时动态开启预期路由，预取下步数据并用历史参数 `θ_{t-Δt}` 计算路由索引打破正反馈耦合（额外耗时约 20%，常态零开销）；全程将 SwiGLU 线性项钳制在 `[-10, 10]`、门控封顶于 `10`。 |
| **全词表多师在线蒸馏（OPD）** | 取代混合 RL 的统一模型融合范式：让单一学生在自身采样轨迹上同时向 10 余个领域专家优化全词表（`>100k`）精确逆 KL 散度；工程上仅缓存教师末层隐态、按教师排序分批重构 Logits 并配专用 TileLang KL 核，以极低方差实现无损融合。 |
| **自审生成式奖励模型（GRM）** | 取代传统海量人工标注标量 RM 的难验证任务对齐方案：由策略网络自身直接充当基于评分细则的生成式裁判，并对裁判能力同步施加 RL 优化，使推理与评判能力共振。 |
| **MXFP4 量化感知训练（QAT）** | 后训练阶段对 MoE 专家权重与 CSA 索引器 QK 路径实施 FP4 QAT：借 FP8（E4M3）更宽动态范围实现 FP4→FP8 无损反量化并直接复用 FP8 训练框架，RL 采样改用原生 FP4；索引分压至 BF16 实现 Top-k 2× 提速与 99.7% 召回。 |
| **Token 级 WAL 预写日志与长度偏差** | 面向抢占式 GPU 集群的容错 Rollout 机制：每吐一个 Token 即写入预写日志，中断恢复可无缝续推而非从头重采，从数学上杜绝“短序列更易存活”引发的策略长度偏差。 |
| **DSec 弹性计算沙盒与快捷指令（Quick Instruction）** | DSec 是基于 Rust 与 3FS 的生产级智能体沙盒平台，单集群承接数十万实例，单一 SDK 切换 Function Call / EROFS 容器 / Firecracker microVM / QEMU fullVM 并支持轨迹快进重放；快捷指令则用 6 个尾部特殊符复用主模型 KV 缓存并行完成联网判定与查询改写等辅助任务。 |
