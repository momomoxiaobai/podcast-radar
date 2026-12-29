# 人物与术语

## 关键人物与机构

| 人物 / 机构 | 身份背景 | 本期角色 |
| :--- | :--- | :--- |
| **杨松琳** | MIT CSAIL 博士在读、上海科技大学 NLP 硕士，开源库 Flash Linear Attention（FLA）核心发起者之一，GLA、DeltaNet 并行化及 Gated DeltaNet 核心作者 | 本期受访嘉宾，被社区称为“Linear Attention 之母”；以 Kimi Linear 论文合作者身份拆解 KDA 算法与线性注意力五代考古脉络 |
| **张小珺** | 《张小珺 Jùn｜商业访谈录》主理人、「语言即世界」工作室创始人 | 本期主持人，围绕 2025 年底注意力机制竞速、各家路线分叉、算法考古与硬件亲和法则展开 103 分钟深度追问 |
| **张宇** | Flash Linear Attention（FLA）另一位核心作者，国内博士毕业后加入月之暗面（Kimi） | Kimi Linear 混合注意力项目的核心主导者，完成大量 Scaling Ladder 消融实验并将细粒度衰减与 KDA Triton Kernel 落地 |
| **Hazy Research（Tri Dao & Albert Gu）** | 斯坦福大学知名高效序列建模研究组，FlashAttention 与 Mamba / S4 系列的摇篮 | 杨松琳入坑线性注意力的思想启蒙来源，其系列技术博客激发了她深耕高效序列架构的志趣 |
| **Jürgen Schmidhuber（LSTM 之父）团队** | 深度学习先驱团队，2021 年提出基于快速权重与 Delta Rule 的 DeltaNet | 杨松琳读博前半年“考古”发掘的关键历史源头；其 2021 年论文因缺硬件并行一度沉睡，经杨松琳分块并行化后重焕生机 |
| **君贤老师** | 大模型领域学者，曾主持 MiniMax 技术圆桌讨论 | 半年前圆桌上向杨松琳抛出“线性注意力最大瓶颈是什么”，引出“不是算法而是 Infra 生态没跟上”的经典判断 |
| **月之暗面（Kimi）** | 中国前沿大模型公司，推出 Kimi k1.5、Kimi Linear 与 MoBA 等代表性工作 | 本期核心案例之一：在长思维链解码压力下押注 3:1 混合线性注意力（KDA + NoPE），也是国内最早尝鲜 Muon 优化器的厂商之一 |
| **DeepSeek** | 中国前沿大模型与系统协同代表机构，推出 DeepSeek-R1、DeepSeek MoE、NSA、DSA 与 OCR 论文 | 以细粒度 MoE 树立架构共识，在注意力上坚定推进动态稀疏（DSA），被杨松琳评为软硬协同与 Infra 话语权最极致的厂商 |
| **MiniMax** | 中国前沿大模型公司，推出 M1（超大规模混合线性）与 M2（回归全局注意力） | 行业先驱与坦诚复盘样本：M1 采用 7:1 混 Lightning Attention 因多跳推理掉点，在 M2 暂退回 Full Attention 并持续探索 |
| **通义千问（Qwen）** | 阿里巴巴大模型团队，推出 Qwen3-Next 混合注意力模型 | 与 Kimi 共同印证 3:1 混合路线（采用 3:1 混 Gated DeltaNet + 25% Partial RoPE），杨松琳曾与其训练同学做学术答疑交流 |
| **字节跳动（ByteDance）** | 大模型基础架构活跃研究团队，发表 3:1 混合比例消融论文与 DeltaFormer | 通过大规模从零预训练实验独立证实“3:1 比例最优、GDN 模块最强”；亦探索将 Delta Rule 引入 Softmax 的 DeltaFormer |
| **OpenAI & Meta** | 硅谷前沿大模型代表机构 | OpenAI 自 GPT-3 至开源模型持续深耕“全局＋滑动窗口”混合方案，硅谷整体更重优化器投入；Meta 则曾探索非主流的三次方注意力 |

## 核心技术与概念

| 术语 | 通俗解释 |
| :--- | :--- |
| **Linear Attention（线性注意力）** | 去掉传统 Softmax 算子后可改写为类 RNN 递推形式的注意力机制：每步推理复杂度从平方级 $O(L^2)$ 降至 $O(1)$，处理长度 $L$ 序列总复杂度为 $O(L)$，极大压缩 KV Cache |
| **Flash Linear Attention（FLA）** | 杨松琳与张宇等发起维护的开源 Triton Kernel 算法库，为各类线性注意力变种提供硬件高效且开箱即用的实现，成为产学界复现与探索的底层基座 |
| **Kimi Delta Attention（KDA）** | Kimi Linear 提出的新一代线性注意力模块，命名巧妙对标 DeepSeek 的 DSA；它在 Gated DeltaNet 基础上将“头级粗衰减”升级为“通道级细衰减”，让每个维度独立更新记忆 |
| **Hebbian Rule 与 Delta Rule** | 原始线性注意力采用 Hebbian Rule（仅做 Key 与 Value 外积的纯加法累加，极易写爆）；Delta Rule 则先按 Key 读出旧值、以系数 $\beta$ 混合输入新值，再靶向减去旧外积、写入新外积，实现定点擦写 |
| **Gated DeltaNet（GDN）与 Comba** | GDN 由杨松琳将 Mamba2 动态门控与 DeltaNet 结合而成，早期受效率限制仅用头级标量衰减；Comba 论文减少了 GDN 分块并行中的一次矩阵求逆，启发杨松琳推导出 KDA 的高效并行算法 |
| **RetNet 与输入无关 / 相关衰减** | 微软亚研院提出的 RetNet 首次在线性注意力中加入固定遗忘率（如每步乘 `0.99`）的输入无关衰减；GLA 与 Mamba2 随后将其升级为随当前 Token 动态切换（记牢设 `1`、清空设 `0`）的输入相关门控 |
| **3:1 混合注意力架构（Hybrid）** | 鉴于纯线性受限于恒定状态容量必然在长文本掉点，字节、Qwen3-Next 与 Kimi Linear 不约而同收敛至“每 3 层线性＋1 层全局注意力”，兼顾显存压缩、吞吐翻倍与长文下限 |
| **DeepSeek Sparse Attention（DSA）与动态稀疏** | 区别于 Longformer / BigBird 等固定模板静态稀疏，DSA 与 Kimi MoBA 按内容动态挑块；DSA 通过蒸馏全注意力模型训练 FP8 Indexer 选 Top-k Token，省计算但不省 KV Cache |
| **Sliding Window Attention（SWA）与 State Size** | OpenAI GPT-3 及开源模型采用的局部滑动窗口注意力，窗口上限决定其 KV 上限（等价于 State Size）；因解码属 Memory Bound，对齐 State Size 是滑窗与线性公平对比的基准 |
| **RoPE / Partial RoPE / NoPE** | 混合架构中传统旋转位置编码（RoPE）会阻碍长度外推，业界纷纷“砍 RoPE”：Qwen3-Next 砍 75%（25% Partial RoPE），Kimi Linear 在全局层砍 100%（纯 NoPE） |
| **Context Wall（上下文墙）与 FlashAttention** | 每次序列长度触及显存或计算极限即形成 Context Wall：2020 年 8K 显存墙被 FlashAttention 击穿；2025 年万字长思维链解码墙则再次把线性与稀疏注意力推上舞台中央 |
| **Scaling Ladder（扩展天梯）** | Kimi 内部验证新架构的逐级闯关机制：先在小规模与 Full Attention 对照验证，过关后再逐级升至更大模型规模，避免仅在小规模有效的伪方案浪费大算力 |
| **细粒度 MoE 与类脑双组件映射** | 杨松琳将 FFN 比作存长期世界知识的“海马体”、Attention 比作即时处理上下文的“工作记忆”；细粒度 MoE 在同 FLOPs 下扩总参数量已成共识，下一棒轮到注意力扩窗口 |
| **多跳推理（Multi-hop Reasoning）** | 需要跨越超长上下文串联多处离散线索的复杂推理（在 Coding 与 Agent 任务中极其关键），是目前混合注意力仅存的主要短板，也是 MiniMax M1 暴露掉点、M2 暂退全局的主因 |
| **硬件亲和与 Blackwell / FA4 `exp` 瓶颈** | GPU 正沿着 Tensor Core、TMA 与 Blackwell 专用矩阵内存一路狂飙，使矩阵乘快到连 FA4 里 Softmax 的 `exp` 都成瓶颈；架构必须顺应内存层级与矩阵乘，而非空等硬件迁就 |
| **Triton Kernel、CUDA 与 SGLang 生态** | 研发验证期用 Triton 写算子足以快速迭代，定型后再精雕 CUDA；而 SGLang 等主流推理引擎逐步原生支持混合架构，标志着线性注意力正跨越最大的 Infra 落地瓶颈 |
