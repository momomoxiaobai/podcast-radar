# DeepSeek-V4：百万上下文算力直降 73%、KV 压缩至一成，如何重塑开源长文与推理边界

> **原文**：[DeepSeek-V4: Towards Highly Efficient Million-Token Context Intelligence](https://arxiv.org/abs/2606.19348)（DeepSeek-AI 技术报告 · Report 001）
>
> **作者**：DeepSeek-AI 研究与工程团队（梁文锋、代达迈、赵成刚、曾旺丁、解振达等）
>
> **原发布**：2026-04-26（arXiv:2606.19348）
>
> **收录更新**：2026-12-29
>
> **模型权重**：[huggingface.co/collections/deepseek-ai/deepseek-v4](https://huggingface.co/collections/deepseek-ai/deepseek-v4)
>
> **阅读导航**：本页为精华摘要；六章全量公式、基础设施与实测精编见 [[tab:transcript|精编全文]]，完整英文技术报告见 [[tab:verbatim|原文全文]]，人物机构与核心术语速查见 [[tab:glossary|人物与术语]]。

<figure><img src="assets/cover.svg" alt="DeepSeek-V4 封面图：百万上下文单 Token 算力与 KV 缓存开销对比"><figcaption>图 1：在 1M-Token 上下文设定下，以已高度优化的 DeepSeek-V3.2 为 100% 基准，DeepSeek-V4-Pro 虽激活参数更大（49B vs 37B），却将单 Token 推理算力压至 27%、KV 缓存压至 10%；DeepSeek-V4-Flash 进一步压至 10% 算力与 7% KV 缓存。</figcaption></figure>

推理模型确立了“测试时扩展（Test-Time Scaling）”的新范式，长程智能体与海量跨文档分析也让超长上下文成为下一代大模型的刚需。但标准注意力的二次方复杂度横亘在二者之间——当序列拉长到百万 Token 级别，算力与显存开销迅速失控，既卡死了推理链的继续拉长，也封死了长周期任务与在线学习的探索空间[^1]。

2026 年 4 月 26 日，DeepSeek-AI 发布 **DeepSeek-V4** 系列预览版技术报告，一次性推出两款原生支持 **100 万 Token（1M）上下文**的 MoE 模型：旗舰版 **DeepSeek-V4-Pro**（总参 **1.6T**、激活 **49B**，预训练 **33T** Token）与轻量高性价比版 **DeepSeek-V4-Flash**（总参 **284B**、激活 **13B**，预训练 **32T** Token）。核心目标不是单点刷榜，而是从模型架构、优化器、融合算子到后训练全链路，彻底击穿百万上下文的效率天花板。

实测数字给出了直观答案：在 1M 上下文场景下，相对标准 `BF16 GQA8` 基线，DeepSeek-V4 系列将 KV 缓存体量压缩至仅约 **2%**；即便相对本就极其高效的 **DeepSeek-V3.2**，激活参数更大的 **V4-Pro** 也只需其 **27%** 的单 Token 等效 FP8 FLOPs 与 **10%** 的 KV 缓存，**V4-Flash** 更是只需 **10%** 的算力与 **7%** 的 KV 缓存。与此同时，**DeepSeek-V4-Pro-Max** 刷新开源模型在世界知识、竞赛编程、形式化数学与 1M 长文上的多项上限——在 Codeforces 达到 **3206 Elo**（人类选手第 23 名），在 Putnam-2025 拿下 **120/120** 满分证明，在 SimpleQA-Verified 领先现有开源模型约 **20 个百分点**，并在 1M 长文基准 MRCR 与 CorpusQA 上超越 Gemini-3.1-Pro。

## 1. CSA 与 HCA 混合注意力叠加 mHC 流形残差：把百万上下文成本砍掉九成

DeepSeek-V4 延续了 DeepSeekMoE 与深度为 1 的多 Token 预测（MTP）骨架，但在注意力、残差连接、MoE 路由与优化器四个底层模块做了大刀阔斧的重构[^2]。

- **双通道压缩混合注意力（CSA + HCA）**：除前两层（Flash 为纯滑窗、Pro 为 HCA）外，全网交替排布两种压缩注意力。**CSA（压缩稀疏注意力）** 先以跨块重叠加权把每 `m = 4` 个 Token 压缩为 1 条 KV（每个压缩项融合 `2m` 个相邻输入但总长降为 `1/4`），再由 64 头 **FP4 闪电索引器**动态筛出 `Top-k` 条（Flash 为 512、Pro 为 1024）进入共享 KV 的 MQA 核心计算；**HCA（重度压缩注意力）** 则以 `m' = 128` 做非重叠极限压缩并保留稠密检索。由于压缩仅面向历史已完成块，两类层均叠加一条无压缩的 **128-Token 局部滑窗分支（SWA）** 保住块内细粒度依赖。
- **精细化数值与显存协同**：核心注意力前对 Q 与单一 KV 头做独立 **RMSNorm** 防止 logits 爆炸；仅对最后 **64 维**施加部分 RoPE，并对注意力输出施加 `-i` 逆旋转以还原相对位置编码；引入可学习 **Attention Sink** 允许头权重总和趋近于 0；采用 **8 组（Flash）/ 16 组（Pro）分组输出投影**压低宽多头投影成本；KV 存储采用 **RoPE 维 BF16 + 主体维 FP8** 混合精度，显存再省近半。
- **mHC 流形约束超连接与 Muon 优化器**：传统超连接（HC）把残差流扩宽 `n_hc = 4` 倍以增容，但深层堆叠极易数值失稳。DeepSeek-V4 引入 **mHC**，通过 **20 步 Sinkhorn-Knopp 迭代**将残差映射矩阵 `B_l` 投影至双随机矩阵流形（Birkhoff 多面体），把谱范数严格锁在 `‖B_l‖₂ ≤ 1` 且满足乘法封闭性。同时，前 3 层稠密 FFN 改用 **Hash 路由 MoE**，门控亲和度改为 `Sqrt(Softplus)`；除 Embedding、输出头、mHC 静态偏置/门控与 RMSNorm 沿用 AdamW 外，主体矩阵全面采用**混合 Newton-Schulz Muon 优化器**（前 8 步加速收敛、后 2 步精准锚定奇异值于 1），得益于 QK RMSNorm 已根治 logits 爆炸，全程无需 QK-Clip。

<figure><img src="assets/fig-1.svg" alt="DeepSeek-V4 混合注意力双通道压缩与 mHC 流形残差架构图"><figcaption>图 2：DeepSeek-V4 核心架构协同机制——CSA（4× 重叠压缩 + FP4 闪电索引）与 HCA（128× 极限压缩）交替消解百万长度开销，SWA 128 窗补足局部因果依赖，外层由 mHC 双随机流形（Sinkhorn-Knopp 20 步）保障深层数值稳定。</figcaption></figure>

> “By employing hybrid CSA and HCA, along with precision optimizations on computation and storage, DeepSeek-V4-Pro attains only 27% of the single-token FLOPs and 10% of the KV cache size relative to DeepSeek-V3.2 in the 1M-token context setting.”
> —— DeepSeek-AI，《DeepSeek-V4》第 1 节

## 2. MegaMoE 波次融合与全栈确定性算子：把通信藏进计算，向芯片厂亮出算通比底牌

复杂架构若直接落成数百个零散 PyTorch ATen 算子，理论省下的算力很快就会被通信墙、CPU 调度开销与碎片显存吃干抹净。DeepSeek 团队在训练与推理基建上同步祭出五套硬核系统设计[^3]：

- **MegaMoE 单核波次融合与 `6144 FLOPs/Byte` 硬件定律**：团队剖析发现单个 MoE 层内 Dispatch + Combine 总通信耗时小于 Linear-1 + Linear-2 计算耗时，于是将专家切分为细粒度“波次（Waves）”，把计算、访存与跨节点通信熔进单一融合核（已以 `MegaMoE` 开源至 DeepGEMM）。在 NVIDIA GPU 与华为昇腾 NPU 上，通用推理提速 **1.50–1.73×**，RL Rollout 等小批量长尾场景提速高达 **1.96×**。团队进一步推导出 V4-Pro 通信完全隐藏的平衡点 `C/B ≤ 2d = 6144 FLOPs/Byte`——**每 1 GB/s 互联带宽足以隐藏 6.1 TFLOP/s 算力**，直指芯片厂商与其无止境堆带宽，不如围绕平衡点设计，并留足全并发功耗余量、低延迟跨卡 Push 原语及无指数/除法的低成本激活函数。
- **TileLang + Z3 形式化编译与全链路位级确定性**：借助 TileLang DSL 开发主力融合核，团队引入基于 TVM-FFI 的 **Host Codegen** 把 Python 侧参数校验压到 **1 微秒以内**，并将 **Z3 SMT 求解器（QF_NIA）**接入编译期做非线性整数分析。更关键的是，为根治训练尖峰排障与训推一致性难题，团队打造了全链路**批不变且确定性算子库**：用“单 SM + 簇内分布式共享内存多 SM”双核解码绕开破坏批不变的 split-KV，用 **DeepGEMM** 全面替代 cuBLAS 并抛弃非批不变 split-k，在稀疏注意力、MoE 与 24 维 mHC 反向中彻底消除 `atomicAdd` 非确定累加。
- **面向新架构的训推协同改造**：训练端为 Muon 设计背包均衡的混合 ZeRO 与 BF16 随机舍入梯度同步（经 All-to-All 后本地 FP32 累加）；靠融合核、选择性重算与 DualPipe 调整把 mHC 端到端墙钟开销压在 **6.7%**；用两阶段上下文并行（CP）解决跨卡压缩边界；基于 **TorchFX** 实现零拷贝张量级激活检查点。推理端将传统 PagedAttention 拆分为“固定池化的 SWA/未满块**状态缓存**”与“按 `lcm(m, m')` 对齐的**经典压缩 KV 块**”，并针对体积大 8 倍的 SWA 缓存提供全缓存、周期检查点与零缓存（仅需重算尾部 `n_win · L` 个 Token）三种 SSD 落盘策略。

<figure><img src="assets/fig-2.svg" alt="DeepSeek-V4 MegaMoE 波次重叠流水线与 6144 FLOPs/Byte 算通比平衡图"><figcaption>图 3：MegaMoE 波次流水线将 Dispatch、Linear-1/2 与 Combine 拆波并流，较非融合基线最高提速 1.96×；下方汇总 V4-Pro 的 `6144 FLOPs/Byte` 软硬协同平衡点及四大系统基石。</figcaption></figure>

## 3. 32T 预训练稳态攻坚与全词表多师 OPD：告别混合 RL，筑牢百万级弹性基建

在 **32T（Flash）与 33T（Pro）** 的海量语料预训练中，序列从 `4K → 16K → 64K → 1M` 渐进拉长，并在 64K 阶段经两阶段预热切入稀疏注意力。面对万亿级 MoE 反复爆发的 Loss Spike，团队发现根源在于 MoE 离群值与路由机制间的正反馈恶性循环，公开了两项实战利器：**预期路由（Anticipatory Routing）**——仅在检测到尖峰回滚时动态开启，提前用历史权重 `θ_{t-Δt}` 预计算路由索引打破同步耦合（额外耗时约 20%，常态关闭几乎零开销）；以及全程生效的 **SwiGLU 钳位（Clamping）**——把线性分支限幅于 `[-10, 10]`、门控上限封顶于 `10`[^4]。

进入后训练，DeepSeek-V4 做出一项关键方法论替代：**彻底放弃容易产生能力折损的混合 RL，改用“10+ 领域专家独立 SFT+GRPO 培养 → 全词表多师在线蒸馏（OPD）”两阶段范式**。在专家培养阶段，团队摒弃传统标量奖励模型，改用由策略网络自身兼任、接受 RL 直接优化的**生成式奖励模型（GRM）**攻克难验证任务；同时推出三档思考模式（`Non-Think / High / Max`）、防转义出错的 **`|DSML|` XML 工具协议**、工具调用场景跨用户轮次**全程保留思考链**的新交错思考机制，以及复用既有 KV 缓存免去额外小模型预填充的 6 个 **Quick Instruction 快捷指令符**。

为让 10 余个万亿级教师在超 10 万词表上执行低方差的**全词表逆 KL 蒸馏**，后训练基建攻克了四道难关：前向仅缓存教师末层隐态并在训练时按教师排序分批重构 Logits（显存至多驻留一个输出头），配合 TileLang 专用 KL 核；对 MoE 权重与索引器 QK 路径实施 **MXFP4 量化感知训练（QAT）**（利用 FP8 E4M3 额外 2 位指数实现 FP4→FP8 无损反量化，并将索引分数压至 BF16，换取 Top-k **2× 提速与 99.7% 召回**）；以 **Token 级预写日志（WAL）**支撑抢占式集群断点续推，规避中断重采带来的数学**长度偏差**；最后依托自研 Rust 沙盒平台 **DSec**（构建于 3FS 之上，单集群承接数十万并发实例，一接口统管 Function Call / EROFS 容器 / Firecracker microVM / QEMU fullVM）支撑大规模智能体 RL 与确定性轨迹回放。

<figure><img src="assets/fig-3.svg" alt="DeepSeek-V4 三档思考预算能力跃迁哑铃图与全词表多师在线蒸馏底座"><figcaption>图 4：从 Non-Think 经 High 到 Max，测试时算力让 V4-Pro 在竞赛数学、编程、1M 检索与前沿推理上大幅跃升；284B Flash 借思考预算在推理与代码上逼近 1.6T Pro，而 1.6T 的参数容积在 SimpleQA-Verified 世界知识上拉开代差。</figcaption></figure>

> “Importantly, it is mathematically incorrect to regenerate unfinished requests from scratch, as this introduces length bias. Because shorter responses are more likely to survive interruption, regenerating from scratch makes the model more prone to producing shorter sequences.”
> —— DeepSeek-AI，《DeepSeek-V4》第 5.2.3 节

## 4. 开源多线刷榜但直言仍有 3–6 个月代差：公开基准与真实场景的立体答卷

下表汇集了原文 Table 6 中 **DeepSeek-V4-Pro-Max** 与全球顶尖闭源、开源旗舰的核心对决成绩（完整 22 项基准及 Flash/Pro 三档全表见 [[tab:transcript|精编全文]]）[^5]：

| 评测维度 | 核心基准 | DS-V4-Pro (Max) | Opus-4.6 (Max) | GPT-5.4 (xHigh) | Gemini-3.1-Pro | K2.6 (Thinking) | GLM-5.1 (Thinking) |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **世界知识** | SimpleQA-Verified / 中文 | **57.9** / **84.4** | 46.2 / 76.4 | 45.3 / 76.8 | **75.6** / **85.9** | 36.9 / 75.9 | 38.1 / 75.0 |
| **竞赛代码** | LiveCodeBench / Codeforces | **93.5** / **3206** | 88.8 / - | - / 3168 | 91.7 / 3052 | 89.6 / - | - / - |
| **数学推理** | IMOAnswerBench / Apex Shortlist | 89.8 / **90.2** | 75.3 / 85.9 | **91.4** / 78.1 | 81.0 / 89.1 | 86.0 / 75.5 | 83.8 / 72.4 |
| **前沿难题** | GPQA Diamond / HLE | 90.1 / 37.7 | 91.3 / 40.0 | 93.0 / 39.8 | **94.3** / **44.4** | 90.5 / 36.4 | 86.2 / 34.7 |
| **1M 长文** | MRCR 1M / CorpusQA 1M | 83.5 / 62.0 | **92.9** / **71.7** | - / - | 76.3 / 53.8 | - / - | - / - |
| **代码 Agent** | SWE Verified / Terminal Bench 2.0 | 80.6 / 67.9 | **80.8** / 65.4 | - / **75.1** | 80.6 / 68.5 | 80.2 / 66.7 | - / 63.5 |
| **工具生态** | MCPAtlas / Toolathlon / GDPval-AA | 73.6 / 51.8 / 1554 | **73.8** / 47.2 / 1619 | 67.2 / **54.6** / **1674** | 69.2 / 48.8 / 1314 | 66.6 / 50.0 / 1482 | 71.8 / 40.7 / 1535 |

数据呈现出一幅异常清醒的实力版图：
1. **竞赛代码、形式化数学与开源知识全面破纪录**：V4-Pro-Max 成为首个在竞赛编程上追平并小幅反超闭源旗舰（Codeforces **3206 Elo**，人类第 23 名；LiveCodeBench **93.5**）的开源模型；在 Lean 4 形式化数学基准 Putnam-2025 上，结合非形式探索与形式验证拿下 **120/120 满分**；SimpleQA-Verified 达 **57.9**，领先现有开源基线约 20 分，1M 检索与长语料分析（MRCR **83.5**、CorpusQA **62.0**）双双胜过 Gemini-3.1-Pro。
2. **真实中文与研发工作流优势显著**：在 3,170 条中文实用写作中以 **62.7% vs 34.1%** 胜过 Gemini-3.1-Pro，2,837 条创意写作质量胜率高达 **77.5%**；在覆盖 13 个行业的 30 项高阶中文白领任务中对 Opus-4.6-Max 取得 **63% 不败率**；在 50 余位内部工程师真实 PyTorch/CUDA/Rust/C++ 研发题上通过率达 **67%**（大幅领先 Sonnet 4.5 的 47%，迫近 Opus 4.5 的 70%），85 位内部研发问卷中 **52%** 愿将其设为主力默认编程模型，**39%** 倾向同意，反对者不足 **9%**。
3. **坦诚披露短板与代差**：DeepSeek 毫不回避不足——标准前沿推理（GPQA / HLE / Apex）仍略逊于 GPT-5.4 与 Gemini-3.1-Pro，团队坦承**“发展轨迹仍落后最顶尖闭源模型约 3 至 6 个月”**；面对高约束复杂指令与多轮写作，以 **45.9% vs 52.0%** 败给 Claude Opus 4.5；在长文提炼精简、幻灯片视觉排版以及偶发审题偏差和过度思考上仍有明显打磨空间。

## 原文还深入探讨了

- **基座效率跃迁（Table 1）**：仅 284B/13B 激活的 **DeepSeek-V4-Flash-Base** 已在大多数基座基准上反超 671B/37B 激活的 DeepSeek-V3.2-Base（如 LongBench-V2 `44.7 vs 40.2`、FACTS Parametric `33.9 vs 27.1`、HumanEval `69.5 vs 62.8`）；而 1.6T 的 **V4-Pro-Base** 更是把 FACTS Parametric 推到 **62.6**、SimpleQA-Verified 推到 **55.2**、LongBench-V2 推到 **51.5**。
- **Agentic Search 的极高性价比（Appendix B）**：在 869 道真实搜索问答上，思考模式驱动的 Agentic Search 对传统 RAG 取得 **61.7% vs 18.3%** 压倒性胜率（高难主观题更达 **68.5%**），而由于绝大多数工具调用并行完成（均值 16.2 次），平均 Prefill 与输出仅从 `10,453 / 1,308` 微升至 `13,649 / 1,526` Token。
- **面向未来的“做减法”与新稀疏维度（Section 6）**：团队自省 V4 预览版为控风险保留了较多工程技巧、架构偏复杂，未来将把设计提炼得更简洁优雅；同时系统研究稳定性的底层理论，探索**稀疏嵌入 / 条件查表记忆（Conditional Memory）**等新稀疏维度、低延迟长文推理、多轮长程智能体以及原生多模态能力。

---

*来源：DeepSeek-AI 技术报告《[DeepSeek-V4: Towards Highly Efficient Million-Token Context Intelligence](https://arxiv.org/abs/2606.19348)》（2026-04-26）。*

[^1]: 见原文 Abstract 与 Section 1（Introduction），包括 V4-Pro / V4-Flash 参数配置及 1M 上下文单 Token FLOPs 与 KV 缓存开销对比。
[^2]: 见原文 Section 2（Architecture），包含 2.1 MoE/MTP、2.2 mHC 公式 (1)–(8)、2.3 CSA/HCA 公式 (9)–(27) 与 2.4 Muon 算法及公式 (28)。
[^3]: 见原文 Section 3（General Infrastructures），包含 3.1 MegaMoE 与硬件协同平衡点、3.2 TileLang + Z3、3.3 批不变与确定性算子、3.4 训练框架与 3.5 异构 KV 及落盘策略。
[^4]: 见原文 Section 4（Pre-Training）与 Section 5.1–5.2（Post-Training Pipeline & Infrastructures），涵盖 32T–33T 预训练配置、Anticipatory Routing、SwiGLU Clamping、OPD 公式 (29)、FP4 QAT、WAL 容错与 DSec 沙盒。
[^5]: 见原文 Section 5.3–5.4（Standard & Real-World Evaluations）、Section 6 及 Appendix B（Tables 6–14）。
