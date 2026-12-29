# 人物与术语

## 关键人物与机构

| 人物 / 机构 / 系统 | 身份与定位 | 本期核心角色 |
| :--- | :--- | :--- |
| **DeepSeek-AI 作者团队** | 本文研发与署名主体（15 位作者按名首字母排序） | 通讯作者 Yuqing Wang、Liyue Zhang 与 Wenfeng Liang、Chenggang Zhao、Chengqi Deng、Chong Ruan、Damai Dai、Huazuo Gao 等共同署名，以体系结构视角复盘 DeepSeek-V3/R1 软硬件协同实战 |
| **ISCA ’25** | 第 52 届国际计算机体系结构大会（2025 年 6 月，东京） | 计算机体系结构领域顶级国际学术会议；本文正式发表平台（DOI: `10.1145/3695053.3731412`，arXiv 于 2025-05-14 公开） |
| **DeepSeek-V2 / V3 / R1** | DeepSeek 连续迭代的稀疏架构大模型与推理模型家族 | V2（236B/21B）验证 MLA 与 DeepSeekMoE；V3（671B/37B）仅凭 2,048 张 H800 训出前沿基座并首创开源 FP8 训练；R1 进一步凸显测试时推理吞吐的决定性地位 |
| **Fire-Flyer AI-HPC 与 3FS** | DeepSeek 自研的高性价比智算架构与分布式文件系统 | 延续萤火（Fire-Flyer）软硬协同降本传统；DeepSeek-V3 每台节点另配独立 400Gbps RoCE 网卡接入存储平面，专门高速访问 3FS 文件系统 |
| **DeepGEMM / DeepEP / DualPipe** | DeepSeek 开源的三大底层训练与推理核心基础设施库 | 分别对应细粒度 FP8 矩阵乘内核（DeepGEMM）、高效 EP 跨机通信库（DeepEP，在 MPFT 上实测稳超 40 GB/s）与双向流水线计算通信重叠算法（DualPipe） |
| **NVIDIA Hopper H800 SXM** | DeepSeek-V3 2,048 卡训练集群采用的合规版 GPU 节点 | 因出口合规限制，FP64 性能与机内 NVLink 带宽被缩减（NVLink 从 H100 的 900 GB/s 降至 400 GB/s），且存在 FP8 累加截断至 FP22 的底层硬件局限 |
| **NVIDIA Blackwell / GB200 NVL72** | 新一代 GPU 架构与 72 卡高带宽 Scale-Up 整机柜系统 | Blackwell 原生支持 Microscaling（MX）微缩放组量化；GB200 NVL72 凭借 900 GB/s 单向互联，将 V3 解码理论极限推至 `0.82 ms` TPOT（约 `1,200 TPS`） |
| **InfiniBand ConnectX-7 / ConnectX-8** | NVIDIA 高性能 RDMA 网络适配器代际产品 | DeepSeek-V3 每台节点配齐 8 张 400G CX7 网卡；论文构想的理想多平面架构则呼唤多口绑定与网卡原生乱序放置（如原生支持四平面的 CX8） |
| **UEC / UALink / Unified Bus（UB）** | 行业新兴的开放 Scale-Out 与 Scale-Up 互联标准与架构 | 论文重点关注超以太网联盟（UEC）、超加速器互联（UALink）与统一总线（UB-Mesh），呼吁在编程框架层彻底打通机内与跨机语义割裂 |
| **HPE Slingshot 与 Broadcom AIFH** | 面向 AI 与超算优化的低延迟以太网交换方案代表 | 论文在探讨改造 RoCE 时引用二者，证明剥离冗余传统以太网功能、引入 AI 转发头（AIFH）可让低成本以太网逼近 InfiniBand 的延迟表现 |
| **KTransformers 与 AI SoC 平台** | 面向个人与低成本服务器的开源推理引擎及端侧芯片 | KTransformers 可在约 $10,000 配备消费级 GPU 的服务器上以近 20 TPS 运行完整 671B V3；Apple M4 Pro/Max、DGX Spark、AMD Ryzen AI Max+ Pro 395 可流畅运行 V2 |
| **SeDRAM 与 Cerebras SoW** | 前沿 3D 堆叠内存加速器与晶圆级集成系统代表 | 论文在 §6.6 推荐的两大内存中心封装方向：SeDRAM 将多层 DRAM 垂直键合在逻辑芯片之上，Cerebras SoW 则通过整片晶圆集成最大化算力与访存密度 |

## 核心技术与概念

| 术语 | 通俗解释与本期语境 |
| :--- | :--- |
| **多头潜在注意力（MLA）** | Multi-head Latent Attention；利用与模型联合训练的低秩投影矩阵，将全部注意力头的 KV 压缩为极小潜在向量，推理仅需缓存潜在向量与解耦 RoPE 键，将 V3 单 token KV 缓存压至 `70.272 KB`（仅为 LLaMA-3.1 405B 的 1/7.28） |
| **DeepSeekMoE** | 细粒度混合专家稀疏架构；V3 将总参数扩至 671B 却仅对每个 token 激活 37B（1 个共享专家 + 8 个路由专家），将单 token 训练计算量压低至 `250 GFLOPS`（接近 LLaMA-405B 稠密模型的十分之一），同时惠及端侧单请求推理 |
| **多 Token 预测（MTP）** | Multi-Token Prediction；在主干外挂单层轻量预测模块实现自起草投机解码与并行验证；线上实测第二 token 接受率达 `80%–90%`，端到端生成速度提升 `1.8×`，同时放大推理批大小以提升 EP 计算强度 |
| **双微批重叠与 PD 分离** | Dual Micro-Batch Overlap & Prefill-Decode Disaggregation；让两个微批的 MLA/MoE 计算与 Dispatch/Combine 跨机通信无缝交错以榨干 GPU，并将大批量预填充与低延迟解码拆分到不同 EP 规模上独立服务 |
| **分级验证方法论与测试时扩展** | 鉴于全量模型消融成本极高，团队先在 16B 与 230B DeepSeek-V2 上跑通细粒度 FP8 消融（相对 BF16 损失低于 `0.25%`）再单次全量集成；同时指出在 PPO/DPO/GRPO 强化学习与推理模型时代，推理采样吞吐已成为核心瓶颈 |
| **线性与稀疏注意力演进** | 论文指出 MLA 虽大幅缩减 KV 缓存，但 Transformer 自回归解码固有的二次方复杂度在超长上下文下仍难彻底消除，点名 **Mamba-2、Lightning Attention** 与 **Native Sparse Attention（NSA）** 作为社区协同突破方向 |
| **细粒度 FP8 量化与 Hopper FP22 截断** | 对激活执行 `1×128` 分片、权重执行 `128×128` 分块量化；因 Hopper Tensor Core 对齐 32 路尾数积后仅保留 13 位尾数累加到 FP22，且必须频繁搬回 CUDA Core 乘缩放因子反量化，团队强烈建议未来支持 FP32 累加与原生组缩放 |
| **对数浮点格式（LogFMT-nBit）** | DeepSeek 自研的块级动态对数通信压缩格式（在线性空间做无偏舍入）；在 7B 模型验证中 8Bit 精度完胜 E4M3/E5M2，10Bit 逼近 BF16，但因 GPU 缺 `log/exp` 带宽与寄存器压力，软编解码开销高达 `50%–100%` 而暂未上线 |
| **节点限流路由（Node-Limited Routing）** | 针对 H800 机内 NVLink（160 GB/s）与跨机 IB（40 GB/s）精准形成的 `4:1` 有效带宽比，将 256 个路由专家分成 8 组绑机，强制每个 token 至多发往 `4` 个节点，借机内高速扇出转发对 IB 流量去重减半 |
| **Scale-Up / Scale-Out 融合与 I/O Die** | 为解放训练期被迫用于转发、缓冲拷贝、Combine 归约与精度转换的多达 `20 个 SM`，呼吁由统一网络适配器与类 TMA 专用通信协处理器（I/O Die 芯粒合封）原生接管跨域多播、归约与硬件同步 |
| **八平面两层 Fat-Tree（MPFT）与 NCCL PXN** | 每机 8 对 GPU-NIC 分接 8 张独立二层平面，以 `$4.39k/卡` 理论支撑 16,384 端点，较 FT3 降本 `41%`；依托 NVIDIA NCCL PXN 的机内转发优化，2,048 卡实测 MFU 达 `43.73%`，与单平面多轨胖树（MRFT）几乎零损耗 |
| **IBGDA（InfiniBand GPUDirect Async）** | 允许 GPU 并行线程直接填充 RDMA 工作请求（WR）并写入网卡 MMIO 门铃地址，彻底绕开传统 CPU 代理线程，消除海量小包发送时的控制面延迟与吞吐瓶颈，已在 DeepEP 中验证 |
| **自适应路由（AR）vs. ECMP** | 传统以太网默认 ECMP 在规律性强的大模型 DP 与集体通信中极易哈希碰撞引发链路拥堵；AR 依据实时网络负载动态喷包选路，是大规模 All-to-All 通信实现高带宽与可扩展性的关键 |
| **VOQ / RTTCC / PCC 与 PCIe TC** | 解决混合流量争抢的隔离与流控组合：网络侧用每 QP 独立虚拟输出队列（VOQ）或 RTTCC/PCC 压制 All-to-All Incast 风暴；机内侧向用户态开放 PCIe 流量类别（TC），防止 CPU-GPU KV Cache 卸载拖垮 EP 通信 |
| **静默数据损坏（SDC）与诊断套件** | Silent Data Corruption；指传统 ECC 无法察觉的多比特翻转或计算偏差，在长周期万亿训练中暗中污染权重；团队呼吁升级硬件校验机制并由芯片厂商标配全生命周期诊断工具包 |
| **区域获取/释放（RAR）硬件保序** | Region-based Acquire/Release；由 NIC 或 I/O Die 接收端维护轻量位图或区域计数器按地址段追踪状态，在硬件层保障内存语义通信与喷包 RDMA 原子操作的顺序性，免除发送端显式 fence 带来的 RTT 停顿 |
| **共封装光学（CPO）与在网计算** | CPO 依托硅光封装突破超大规模集群的带宽与能效天花板；在网计算则将 EP Dispatch 小规模多播、Combine 小规模归约与 LogFMT 硬件编解码直接下沉至网络交换与网卡流水线 |
| **3D 堆叠 DRAM 与晶圆级系统（SoW）** | 应对内存需求年增超 `1000%` 而 HBM 增速不足 `50%` 的封装革新：3D 堆叠（如 SeDRAM）以极致带宽与超低延迟赋能超高速 MoE 推理，晶圆级集成（SoW）则将片上计算与存储密度推向物理上限 |
