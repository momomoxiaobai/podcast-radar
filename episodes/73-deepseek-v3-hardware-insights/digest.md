# 2,048 张 H800 训出前沿基座：DeepSeek-V3 软硬件协同账本与下一代 AI 芯片路线图

> **原文**：[Insights into DeepSeek-V3: Scaling Challenges and Reflections on Hardware for AI Architectures](https://arxiv.org/abs/2505.09343) · 第 52 届国际计算机体系结构大会（ISCA ’25，日本东京，DOI: `10.1145/3695053.3731412`）
>
> **作者**：DeepSeek-AI 团队（Yuqing Wang、Liyue Zhang 为通讯作者，Wenfeng Liang、Chenggang Zhao、Chengqi Deng、Chong Ruan、Damai Dai 等 15 位作者按名首字母排序）
>
> **原发布**：2025-05-14 ｜ **收录更新**：2026-12-29
>
> **阅读说明**：这里是精华摘要，六章完整中文精编与公式拆解见 [[tab:transcript|精编全文]]，官方英文论文全文见 [[tab:verbatim|原文全文]]，人物与术语速查见 [[tab:glossary|人物与术语]]。

<figure><img src="assets/cover.svg" alt="DeepSeek-V3 软硬件协同设计封面：从模型算法到集群硬件的三环同心架构"><figcaption>图 1：DeepSeek-V3 软硬件协同设计全景——仅用 2,048 张 H800 GPU，通过内环模型创新（MLA/MoE/MTP）、中环精度与互联适配（FP8/4:1 节点限流/DualPipe）与外环八平面组网及未来硬件反思，打破算力军备竞赛壁垒。</figcaption></figure>

2025 年 5 月 14 日，DeepSeek-AI 团队在 arXiv 公开了被顶级计算机体系结构会议 **ISCA ’25** 接收的重磅论文《洞察 DeepSeek-V3：扩展挑战与面向 AI 架构的硬件反思》。当行业巨头纷纷投入数万乃至数十万张 GPU/TPU 构建巨型集群之际，DeepSeek 团队仅凭 **2,048 张 NVIDIA H800 GPU** 就训出了比肩闭源前沿的 671B 参数模型 **DeepSeek-V3**，并进一步衍生出推理模型 **DeepSeek-R1**[^1]。

与此前侧重算法细节的技术报告不同，这篇论文首次站在**「硬件架构 ↔ 模型设计」双向协同（co-design）**的视角，完整摊开了三本账：DeepSeek-V3 如何针对显存墙、算力墙与带宽墙做源头瘦身；团队在 H800 上踩过哪些真实的底层硬件硬伤（如 Hopper FP8 累加截断至 FP22、训练牺牲 20 个 SM 做通信、LogFMT 软编解码开销翻倍）；以及从一线万亿级训练与推理实战中提炼出的**下一代 AI 芯片与网络路线图**。

## 突破显存、算力与带宽三堵墙：MLA 压低 7.3 倍缓存，互联带宽决定解码天花板

大模型的硬件瓶颈首先体现在**显存墙**的急剧撕裂：论文引用研究指出，LLM 的内存需求每年增长超过 **1000%**，而高带宽内存（HBM）容量年增速却不足 **50%**[^2]。在多轮对话与长上下文推理中，KV Cache 虽将单 token 计算复杂度降至 `O(N)`，却把计算从算力密集的 GEMM 推向访存受限的 GEMV。DeepSeek-V3 延续了 **多头潜在注意力（MLA）** 与 **FP8 权重量化** 双重源头压缩：FP8 直接让权重显存减半，而 MLA 通过联合训练的投影矩阵将所有注意力头的 KV 压缩进极小的潜在向量，推理时只需缓存潜在向量。实测在 BF16 精度下，DeepSeek-V3 每 token KV 缓存仅占 **70.272 KB**，仅为 **Qwen-2.5 72B（327.680 KB，4.66×）** 的约五分之一、**LLaMA-3.1 405B（516.096 KB，7.28×）** 的约七分之一[^2]。

在**算力墙**上，**DeepSeekMoE** 将总参数量推高至 **671B**（接近 DeepSeek-V2 236B 的三倍），却把单 token 激活参数牢牢锁在 **37B**。在 4096 序列长度下，DeepSeek-V3 每 token 训练计算量仅需 **250 GFLOPS**，不仅显著低于 **Qwen-72B 稠密模型（394 GFLOPS）**，更是只有 **LLaMA-405B 稠密模型（2448 GFLOPS）** 的约十分之一。稀疏激活红利还外溢至端侧与本地部署：仅激活 21B 参数的 DeepSeek-V2 在 AI SoC 个人电脑（如 Apple M4 Pro/Max、NVIDIA DGX Spark、AMD Ryzen AI Max+ Pro 395）上即可跑出接近 **20 TPS** 乃至两倍的速度（同等 70B 稠密模型仅个位数 TPS）；借助 **KTransformers**，完整版 671B DeepSeek-V3 在配备消费级 GPU 的约 **1 万美元**低成本服务器上也能跑出近 **20 TPS**[^2]。

<figure><img src="assets/orig-1.png" alt="论文原图 Figure 1：DeepSeek-V3 基础架构与混合精度计算分布图"><figcaption>图 2（论文原图 Fig. 1）：DeepSeek-V3 全景架构——上方展示主干模型与三层轻量级 MTP 投机预测模块，下方展开 Transformer 块、仅缓存潜在向量与 RoPE 键的 MLA 机制，以及采用 FP8 Dispatch 与 BF16/LogFMT Combine 的 DeepSeekMoE，清晰标注各模块 FP8/BF16/FP32 精度边界。</figcaption></figure>

而在决定推理模型（o1/o3、DeepSeek-R1）强化学习采样吞吐与用户体验的**解码速度（TPOT）**上，论文给出了一个极具震撼力的通信极限定量推演：在双微批重叠（Dual Micro-Batch Overlap）与预填充/解码分离（PD Disaggregation）架构下，若每张卡放 1 个专家、每次处理 32 个 token（隐藏维度约 7K、每 token 发往 8 个路由专家 + 1 个共享专家、Dispatch 用 1 字节 FP8、Combine 用 2 字节 BF16），**400Gbps CX7 InfiniBand（50 GB/s）** 的单次 EP 通信耗时 **120.96 μs**，61 层理论极限为 **14.76 ms TPOT（67 TPS）**；但若换成单向带宽高达 **900 GB/s** 的 **GB200 NVL72**，单次通信骤降至 **6.72 μs**，理论天花板一跃升至 **0.82 ms TPOT（约 1,200 TPS）**！算法侧再叠加轻量级单层 **多 Token 预测（MTP）** 模块，实测第二 token 接受率达 **80%–90%**，将实际生成速度直接拉高 **1.8 倍**[^2]。

<figure><img src="assets/fig-1.svg" alt="DeepSeek-V3 突破内存、算力与带宽三座效率高墙的实测对比"><figcaption>图 3：三座效率高墙的量化对比——MLA 将单 Token KV 缓存压低至 LLaMA-3.1 405B 的 1/7.3；MoE 将训练算力削至近 1/10；高带宽 Scale-Up 互联（NVL72）则将解码理论极速推高 18 倍，并由 MTP 再添 1.8× 加速。</figcaption></figure>

> “虽然该推演纯属理论值，尚未计入小批量下 GPU 效率的大幅下滑，但它生动揭示了高带宽 Scale-Up 互联在加速大规模模型推理上的变革潜力。”
> —— DeepSeek-AI 团队，ISCA ’25 原文 §2.3.2

## 直击 H800 两大硬件硬伤：FP8 截断至 FP22 的坑，与 4:1 带宽剪刀差下的节点限流

DeepSeek-V3 是全球首个在超大规模训练中成功落地 **FP8 混合精度**的开源模型，并通过分层小模型消融验证（先在 16B 与 230B DeepSeek-V2 上验证）将相对 BF16 的精度损失压在 **0.25%** 以内，其核心内核已开源为 **DeepGEMM**。但论文坦诚揭露了 NVIDIA Hopper 架构的两大硬伤：第一是**受限的累加精度**——Tensor Core 将 32 路尾数积右移对齐后仅保留最高 **13 位尾数**相加并截断余位，实际只累加到 **FP22**（1 位符号 + 8 位指数 + 13 位尾数），直接威胁大模型训练稳定性；第二是**细粒度量化（激活 `1×128` 块、权重 `128×128` 块）的高昂搬运成本**——必须频繁将部分和从 Tensor Core 搬往 CUDA Core 乘以缩放因子反量化。因此团队强烈呼吁未来芯片支持 **FP32 或可配置累加精度**，并在 Tensor Core 内部原生集成组缩放（如 NVIDIA Blackwell 的 **Microscaling / MX** 格式）[^3]。

在通信压缩上，团队甚至自研了 **对数浮点格式 LogFMT-nBit**（1 位符号 + 对数空间均匀映射 + 原始线性空间无偏舍入）。在 7B 稠密模型模拟 MoE Combine 残差分支的测试中，**LogFMT-8Bit** 精度完胜 E4M3/E5M2，**LogFMT-10Bit** 更是逼近 BF16。然而团队最终忍痛放弃了上线：Hopper Tensor Core 不认该格式，GPU 缺乏 `log/exp` 带宽且寄存器压力巨大，将编解码与 All-to-All 融合会带来 **50%–100%** 的额外开销——这反过来印证了**在网络硬件中原生内置压缩/解压单元**的紧迫性[^3]。

<figure><img src="assets/fig-2.svg" alt="Hopper FP8 硬件精度瓶颈与 H800 4:1 带宽下的节点限流路由机制"><figcaption>图 4：左侧解剖 Hopper FP8 截断至 FP22 及反量化搬运瓶颈，并指向 FP32 累加与原生组缩放；右侧呈现 H800 机内 160 GB/s 与跨机 40 GB/s 的 4:1 带宽差，以及「每 token 至多跨 4 节点」如何靠机内 NVLink 对 IB 流量去重。</figcaption></figure>

更大的结构性约束来自合规版 **H800 SXM**：其机内 NVLink 带宽被从 H100 的 900 GB/s 砍至 **400 GB/s**（单向有效约 **160 GB/s**），团队只好为每台 8 卡节点配满 **8 张 400Gbps IB CX7 网卡**（有效约 **40 GB/s**），由此形成 **4:1** 的机内/跨机带宽剪刀差。为此 DeepSeek-V3 果断做了三层协同适配：训练期**弃用张量并行（TP）**；启用 **DualPipe** 双向流水并行重叠计算与通信；并在开源 **DeepEP** 之上提出**节点限流路由（Node-Limited Routing）**——将 256 个路由专家分为 8 组（每组 32 个绑定单节点），强制每个 token 至多发往 **4 个节点**。原本需跨越 8 节点的 `8t` 跨机 IB 流量，经目标节点内高速 NVLink 扇出转发去重后降至 `Mt`（`M ≤ 4`），精准吃满 4:1 带宽红利。但代价同样刺眼：为了在 IB 与 NVLink 间手动转发、填充 QP/WQE、转换精度与执行 Combine 归约，训练时竟要**牺牲多达 20 个 GPU SM**！因此团队呼吁下一代硬件彻底打通 **Scale-Up 与 Scale-Out 融合**，通过统一网络适配器、类似 TMA 的 **I/O Die 专用通信协处理器**、硬件多播/归约以及**硬件同步原语**，把宝贵的 SM 全部还给算力[^4]。

## 八平面两层 Fat-Tree 省下 41% 组网成本，实测 MFU 与单平面几乎无差

在集群级 Scale-Out 网络设计上，DeepSeek-V3 部署了极具想象力的 **八平面两层 Fat-Tree（MPFT）** 拓扑：每台服务器的 8 张 GPU 与 8 张 400G IB 网卡一一配对，各自接入 8 张彼此独立的二层交换平面（另配 1 张 400Gbps 以太网 RoCE 网卡接入独立存储平面，专门访问 **3FS** 分布式文件系统）。依托 64 端口 400G IB 交换机，两层 MPFT 理论可支撑高达 **16,384 张 GPU**（受监管约束实际部署略超 2,000 张）[^5]。

<figure><img src="assets/orig-2.png" alt="论文原图 Figure 3：八平面两层 Fat-Tree 集群 Scale-Out 网络拓扑图"><figcaption>图 5（论文原图 Fig. 3）：DeepSeek-V3 实战部署的八平面两层 Fat-Tree（MPFT）——8 组独立的 Spine/Leaf 两层网络平面分别对接各节点的 GPU 0–7 与 NIC 0–7（另配 NIC 8 连接 3FS 存储），跨平面流量经机内 NVLink/PCIe 转发，在省去三层核心交换机的同时实现天然故障隔离。</figcaption></figure>

经济性与性能账本堪称惊艳：按 Slim Fly 论文方法估算，MPFT 支撑 16,384 端点的单卡组网成本仅 **$4.39k**，不仅比传统三层 Fat-Tree（FT3，65,536 端点、**$7.5k/卡**）直降 **41%**，甚至略优于高性价比的 Slim Fly（**$4.4k/卡**）与 Dragonfly（**$5.8k/卡**）。而在 2,048 卡真实训练对照实验中，得益于 **NCCL PXN** 的机内 NVLink 转发优化，MPFT 与昂贵的单平面多轨 Fat-Tree（MRFT）几乎完全打平：**日吞吐 272.80B vs 272.52B tokens、单步耗时 19.926s vs 19.946s、非因果 MFU 43.73% vs 43.68%（432 TFLOPS）、因果 MFU 38.94% vs 38.90%（385 TFLOPS）**，DeepEP 实测单卡带宽稳超 **40 GB/s** 逼近 400G 线速。团队进一步勾勒出**理想多平面网络**：单张多口网卡（如原生支持四平面的 **ConnectX-8**）绑定为单一逻辑接口，单一 QP 跨平面喷洒数据包并由网卡原生支持乱序放置[^5]。

| 评估维度 | DeepSeek-V3 方案 / 实测值 | 行业基线 / 对照方案 | 核心量化结论（源自论文表 1–5） |
| :--- | :--- | :--- | :--- |
| **单 Token KV 缓存（BF16）** | DeepSeek-V3（MLA）：**70.272 KB** | Qwen-2.5 72B（327.68 KB）/ LLaMA-3.1 405B（516.10 KB） | MLA 显存仅为对照模型的 **1/4.66** 与 **1/7.28** |
| **单 Token 训练算力（4K 序列）** | DeepSeek-V3 MoE（671B/37B）：**250 GFLOPS** | Qwen-72B（394）/ LLaMA-405B（2448 GFLOPS） | MoE 较 405B 稠密模型削减近 **1 个数量级**算力 |
| **解码 TPOT 理论上限（61 层）** | 400G IB：**14.76 ms（67 TPS）** | GB200 NVL72：**0.82 ms（~1,200 TPS）** | 18× Scale-Up 带宽带来质变；MTP 再提速 **1.8×** |
| **集群组网单端点成本** | MPFT（16,384 卡）：**$4.39k/卡**（$72M） | FT3（65,536 卡）：**$7.5k/卡**（$491M） | 两层八平面较三层 Fat-Tree 省 **41%** 单卡成本 |
| **2,048 卡训练 MFU（BF16 峰值）** | MPFT：**43.73%** 非因果 / **38.94%** 因果 | MRFT：**43.68%** 非因果 / **38.90%** 因果 | 性能误差级持平，单步耗时 **19.926s ≈ 19.946s** |
| **CPU 侧 64B 端到端延迟** | InfiniBand：**2.8 μs** 同叶 / **3.7 μs** 跨叶 | RoCE：**3.6 μs** 同叶 / **5.6 μs** 跨叶 | IB 延迟占优但仅 64 口且贵；RoCE 需专用交换机与 AR |

面向低延迟网络生态，论文对比了 IB 与以太网 RoCE（表 5 显示 IB 跨叶延迟比 RoCE 低 1.9 μs，但 RoCE 交换机支持 128 端口且更便宜），开出三剂改造 RoCE 的药方：**裁剪冗余以太网功能的专用低延迟交换机**（如 Slingshot、Broadcom AIFH）、用**自适应路由（AR）**取代极易在集体通信中撞车的默认 ECMP、以及引入每 QP 独立**虚拟输出队列（VOQ）**或 **RTTCC/PCC** 拥塞控制来隔绝 All-to-All Incast 风暴。同时，团队大力推广已在 DeepEP 中验证的 **IBGDA（InfiniBand GPUDirect Async）**，让 GPU 并行线程直接写 WR 并敲响网卡 MMIO 门铃，彻底甩掉 CPU 代理线程的控制面瓶颈[^5]。

## 写给未来芯片厂商的六大蓝图：抗静默错误、RAR 硬件保序与 3D 堆叠内存

在论文第六章，DeepSeek 团队跳出单代集群局限，向芯片、网络与系统厂商递交了一份直击未来十年 AI 基础设施命门的六大演进清单[^6]：

<figure><img src="assets/fig-3.svg" alt="网络拓扑成本规模象限与下一代 AI 硬件六维演进蓝图"><figcaption>图 6：左侧以对数规模与单卡成本绘出五种网络拓扑的帕累托前沿，凸显 MPFT 的 $4.39k 甜区优势；右侧以六辐辐射轮凝练 DeepSeek 团队对下一代 AI 硬件的六大系统级演进建议。</figcaption></figure>

- **终结静默数据损坏（SDC）黑箱**：除 IB/NVLink 闪断与单点硬件故障外，无法被传统 ECC 捕获的多比特翻转与计算误差极具隐蔽性。厂商须引入超越 ECC 的硬件校验机制，并**将完整的硬件完整性诊断工具包作为标配交付给用户**，实现全生命周期持续自检。
- **破除 CPU 与 PCIe 隐性瓶颈**：推理期 CPU 向 GPU 卸载/加载 KV Cache 动辄吃掉数十 GB/s PCIe 带宽并与 IB EP 通信剧烈争抢。团队呼吁开放 PCIe 流量类别（TC）优先级、把网卡集成进同封装 **I/O Die**、将 CPU 与 GPU 通过 NVLink/Infinity Fabric 纳入统一 Scale-Up 域，同时警告喂饱 160 条 PCIe 5.0 通道（超 640 GB/s）需每节点约 **1 TB/s** 主机内存带宽，且发射内核与控制面需要 **4 GHz 以上**高单核主频与充足 CPU 核心。
- **迈向智能光网络**：结合 **共封装光学（CPO）** 硅光互联突破带宽与能耗墙，用**基于信用的流控（CBFC）+ 端侧拥塞控制**防队头阻塞，标准化自适应路由（喷包）与链路层重传自愈协议，并在训推混合集群中动态隔离推理与训练流量。
- **硬件原生保序的内存语义通信**：针对远程加载/存储与喷包原子操作必须插入显式栅栏（fence）导致额外 RTT 停顿的顽疾，建议在 NIC 或 I/O Die 接收端实现 **PSN 原子缓冲**或**基于区域的获取/释放（RAR）**机制（用轻量位图/区域计数器跟踪地址段状态），彻底免除发送端栅栏等待。
- **在网计算与在网压缩**：把 EP Dispatch 的小规模多播、Combine 的小规模归约以及 **LogFMT** 压缩/解压直接下沉进网络硬件，在路由途中提升信息熵密度。
- **以内存为中心的封装革命**：面对 HBM 带宽增速远落后于模型膨胀的现实，押注将 DRAM 垂直键合在逻辑芯片之上的 **3D 堆叠加速器**（如 **SeDRAM**，为超高速 MoE 推理提供极致带宽与超低延迟）以及 **晶圆级系统（SoW，如 Cerebras）**。

> “通过直面现有硬件架构的局限并给出可落地的工程建议，DeepSeek-V3 展现了软硬件协同设计在推进大规模 AI 系统可扩展性、效率与鲁棒性上的变革力量。”
> —— DeepSeek-AI 团队，ISCA ’25 原文 §7

## 原文还深入探讨了

除了上述四大主线，论文还透露了三项极易被忽略的工程细节：其一，**分级验证方法论**——全尺寸模型消融成本高不可攀，DeepSeek 坚持「小模型深度验证 → 极少量大模型调参 → 一次性全量合入训练」的漏斗，例如仅在 16B 与 230B DeepSeek-V2 上先跑通细粒度 FP8 消融，才敢在 671B 上一举压阵[^2]；其二，**推理模型的系统性范式迁移**——在 PPO、DPO、GRPO 等强化学习工作流中，海量轨迹采样使**推理吞吐而非预训练算力**日益成为新瓶颈，未来仍需与社区共同探索 **Mamba-2、Lightning Attention** 线性注意力及 **Native Sparse Attention（NSA）** 稀疏注意力[^2]；其三，**拥抱开放互联标准**——论文明确点名 **UEC（超以太网联盟）**、**UALink** 与 **Unified Bus（UB-Mesh）**，认为打破封闭私有壁垒、在编程框架层实现 Scale-Up 与 Scale-Out 语义大一统，才是释放万卡乃至十万卡 MoE 集群潜能的终极钥匙[^4]。

---

[^1]: 原文 §1.1 交代研究背景：面对阿里、字节、Google、xAI、Meta 等部署数万至数十万张 GPU/TPU 的巨型集群，DeepSeek 延续萤火（Fire-Flyer AI-HPC）性价比传统，仅凭 2,048 张 NVIDIA H800 GPU 训出前沿模型 DeepSeek-V3，并支撑了推理模型 DeepSeek-R1。
[^2]: 原文 §2.1–§2.4 及表 1、表 2：给出内存需求年增超 1000% vs HBM 不足 50% 的剪刀差、MLA 70.272 KB KV 缓存对比、MoE 250 GFLOPS/Token 训练成本、AI SoC/KTransformers 万元服务器近 20 TPS、400G IB（14.76 ms / 67 TPS）与 GB200 NVL72（0.82 ms / ~1,200 TPS）TPOT 公式、MTP 80%–90% 接受率（1.8× 提速），以及 16B/230B 相对精度损失低于 0.25% 的分层验证流程。
[^3]: 原文 §3.1–§3.2：详解 DeepSeek-V3 成为首个 FP8 训练开源大模型（1×128 激活、128×128 权重，开源为 DeepGEMM）、Hopper Tensor Core 仅保留 13 位尾数截断至 FP22 的硬件缺陷、CUDA Core 反量化搬运代价、Blackwell MX 组缩放参考，以及自研 LogFMT-8Bit/10Bit 精度表现与因 50%–100% 软编解码开销暂未部署的原因。
[^4]: 原文 §4.1–§4.5：剖析 H800 NVLink 缩水至 400 GB/s 后与 8×400G IB 形成的 4:1 带宽差、弃用训练 TP、DualPipe 与 DeepEP、256 专家分 8 组限流 ≤4 节点的去重逻辑、训练期多达 20 个 SM 用于通信转发的痛点，以及面向 UEC/UALink/UB 的四大融合编程架构建议与 PCIe 带宽争抢解法。
[^5]: 原文 §5.1–§5.2 及表 3–5：展示八平面两层 Fat-Tree（MPFT）+ 3FS 独立 400G RoCE 存储平面的架构、16,384 端点 $4.39k 单卡成本较 FT3 降 41%、2,048 卡训练 MPFT vs MRFT 的 MFU 误差级持平数据、IB vs RoCE 64B 延迟实测、改造 RoCE 的三项建议（Slingshot/AIFH、AR 替代 ECMP、VOQ/RTTCC/PCC）及 IBGDA 实践。
[^6]: 原文 §6.1–§6.6 及 §7：系统提出抗静默数据损坏与厂商诊断工具包、CPU 超 4 GHz 主频与 1 TB/s 节点内存带宽需求、CPO 硅光与智能无损网络、PSN 缓冲与区域获取/释放（RAR）硬件保序、在网多播/归约与 LogFMT 硬件压缩，以及 SeDRAM 3D 堆叠与 Cerebras SoW 晶圆级封装方向。
