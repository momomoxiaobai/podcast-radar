# 人物与术语

## 关键人物与机构

| 人物 / 机构 | 身份背景 | 本期角色 |
| :--- | :--- | :--- |
| **游凯超** | 清华大学本博毕业，Inferact 联合创始人兼首席科学家，开源大模型推理引擎 vLLM 核心维护者 | 本期受访嘉宾，深度复盘从迁移学习转向系统工程、vLLM 演化与创业博弈、四层 Co-design 及开源终局判断 |
| **张小珺** | 《张小珺 Jùn｜商业访谈录》主理人、「语言即世界」工作室创始人 | 本期主持人，围绕个人经历、开源治理商业化与 AI Infra 技术前沿展开 3 小时深度追问 |
| **Inferact** | 2025 年底由 vLLM 核心团队创立的 AI 推理商业公司，取意 *Bring Inference into Action* | 负责 vLLM 的全职运维、集群研发与商业化探索（Endpoint Service / BYOC / 生态合作），设新加坡与美国双 Base |
| **vLLM** | 起源于 UC Berkeley Sky Lab 的开源大模型推理引擎，现为 PyTorch 基金会旗下顶级项目 | 2025 年 GitHub 贡献者活跃度排名第一的开源项目，支持两三百种模型架构，定位为“AI 推理领域的 Linux” |
| **Ion Stoica** | UC Berkeley 教授、AMPLab / RISE Lab / Sky Lab 掌舵者，Databricks 与 LM Arena 联合创始人 | 游凯超转向系统工程的引路人（“好软件总会有人用”），vLLM 指导教授及 Inferact 联合创始人兼战略顾问 |
| **Michael Jordan** | UC Berkeley 机器学习泰斗，曾任 RISE Lab 理论方向领衔教授 | 游凯超 2019 年伯克利暑研导师，2024 年底力劝其从长期视角坚守 vLLM |
| **David Patterson** | 计算机体系结构泰斗、图灵奖得主、RISC-V 等项目推动者 | 本期两次援引其经典洞见：研究中心“五年周期共振论”及“后摩尔时代 AI 上限取决于系统而非算法” |
| **Woosuk（Woosuk Kwon）** | PagedAttention 论文第一作者，vLLM 联合发起人，现任 Inferact CTO | 曾获 xAI 与 Thinking Machines Lab 高薪邀约并兼职 Google DeepMind，被“十年后 vLLM 失败是否开心”拷问打动归队 |
| **Simon（Simon Mo）** | vLLM 第三位核心维护者，曾辍学参与 Anyscale 创业后返校读博，现任 Inferact CEO | 曾在 Character AI 亲试借大厂资源反哺 vLLM 失败，与游凯超最早坚定独立创业路线 |
| **李卓汉（Zhuohan Li）** | PagedAttention 论文核心作者，vLLM 联合发起人，2024 年毕业后先后任职 OpenAI 与 Meta TBD | 游凯超 2019 年在伯克利结识的师兄与长期战友，因较早入职大厂未加入创业公司，保持高层技术交流 |
| **翁家翌（青苹果）** | 游凯超清华本科同学，OpenAI 核心研究员（ChatGPT 训练师） | 2020 年与游凯超合写强化学习开源库“天授”，ChatGPT 发布后向其点明系统研究可在实验室小规模起步 |
| **张祥宇** | ResNet 共同作者、时任旷视首席科学家 | 2022 年 WOWS 大会与游凯超长谈一小时，剖析特化硬件多级缓存与 CUDA 算子痛点，促使其下决心转战系统 |
| **何恺明** | 计算机视觉领军学者、ResNet 作者 | 游凯超心中算法天花板，其大规模实验能力令小实验室反思“螺蛳壳里做道场”的局限 |
| **季逸超（Peak）** | Manus 联合创始人 | 本次访谈的牵线人（2025 年 12 月 Manus 被 Meta 收购前）；其关于 Infra 友好 Harness 的博客被重点引用 |
| **Edward Yang** | PyTorch 核心维护者 | 撰文指出 Coding Agent 时代审查外部 PR 的成本高于自己重写，佐证开源协作模式剧变 |
| **PyTorch 基金会** | 独立非营利开源治理法人实体 | 2024 年底接收 vLLM 捐赠并持有其商标，不干预技术治理，充当“确保项目永不闭源的法律保险杠” |
| **DeepSeek（深度求索）** | 源自幻方量化的中国前沿大模型实验室 | 被游凯超评为全球模型与 Infra Co-design 标杆：早期基于 vLLM 自研并反哺，凭 FP8、NSA、DeepEP、DeepGEMM 与 D-Spark 引领工程极限 |
| **Red Hat** | 全球知名企业级开源软件公司，Linux 商业化推广核心推手 | 深度参与 vLLM 治理并将其打包进企业级 Linux 发行版，将 vLLM 视为 AI 时代的“下一个 Linux” |
| **智谱 / 月之暗面（Kimi）** | 中国一线开源大模型厂商 | 智谱 GLM-5.2 被点赞验证了 Coding Agent 数据飞轮；月之暗面工程师戏称整点缓存雪崩为“小龙虾攻打月球” |
| **OpenClaw** | 尝试全 AI 自治治理的开源社区案例 | 被用作对比参照，说明纯 AI 提 PR/审代码/合并背后，“所有软件都很容易写”实为假象 |

## 核心术语与概念

| 术语 | 通俗解释 |
| :--- | :--- |
| **PagedAttention** | 借鉴操作系统虚拟内存分页机制管理大模型推理中间状态（KV Cache）的算法，可大幅减少显存碎片；原论文中稿 SOSP 2023，是 vLLM 项目的起点 |
| **KV Cache（键值缓存）** | 大模型自回归逐词生成时保存的历史注意力中间状态；管理 KV Cache 的分配、复用与驱逐是推理引擎最核心的底座职责 |
| **Continuous Batching（连续批处理）** | 允许新请求随时动态插入正在执行的推理批次、已完成请求随时退出的调度机制，与 PagedAttention 共同构成现代 LLM 推理高吞吐基石 |
| **V0 → V1 重构** | vLLM 在 2024 年底启动的架构级大重构，将实验原型升级为可屏蔽复杂模型与硬件耦合的生产级底座，游凯超将其比作电力系统“从火电切向新能源” |
| **Model–Infra Co-design（联合设计）** | 模型结构、特化芯片、推理引擎与 Agent Harness 四层协同设计；后摩尔时代算力高度特化，单点算法不再有效，必须共同贴合硬件特性压榨能效 |
| **系统彩票（System Lottery）** | 后摩尔定律时代的架构筛选规律：只有能够被底层硬件与软件系统高效实现的算法（如 Transformer、RoPE、Chunk Parallel）才能留存并主宰时代 |
| **RoPE 与 ALiBi** | 两种代表性位置编码方案；ALiBi 需侵入修改 Attention Kernel 而在 FlashAttention 普及后受挫，RoPE 独立注入 Q/K、解耦于 Kernel 之外而成为主流 |
| **FlashAttention** | IO 感知的精确注意力计算算子，证明精确 Softmax Attention 可在 GPU 上高效执行，瞬间令此前大量近似高效注意力论文失去实用价值 |
| **Prefill（预填充）与 Decode（解码）** | 自回归推理的两阶段：Prefill 并行处理用户全部输入提示词（计算密集），Decode 逐个自回归生成输出 Token（访存受限、速度较慢） |
| **投机解码（Speculative Decoding）** | 先一次性猜测后续多个草稿 Token，再用主模型通过类似小段 Prefill 的方式并行验证的加速技术；从早期 EAGLE / MTP（猜 3–5 词）演进至 D-Flash（猜 16 词、破 1,000 Token/s）及按置信度剪枝验证的 D-Spark / DCart / Domino |
| **细粒度 MoE 与 DeepEP / DeepGEMM** | 将混合专家模型切分为更细粒度、总参达万亿却仅激活几十分之一的架构；引发低维矩阵、动态路由与高密度专家并行（EP+DP）三大挑战，DeepSeek 以开源的 DeepEP（通信）和 DeepGEMM（计算）树立行业解法 |
| **Expert Choice** | 一种由专家反选 Token 以强行实现硬件负载均衡的 MoE 路由策略；游凯超举其为“Infra 过度主导反伤算法效果”的警示反例 |
| **Linear Attention 与 Chunk Parallel** | 线性注意力将计算复杂度降至线性，但每步状态大且需原地修改（区别于 Full Attention 的小状态只增不改）；借助 Mamba2 / Flash Linear Attention 的分段并行（Chunk Parallel）算法才在系统层跑通效率 |
| **FP8 分块量化与向量单元累加** | DeepSeek 在英伟达 Hopper（H100）上跑通大规模 FP8 训练的硬件协同方案：权重分块（Block-wise）+ 激活逐通道（Channel-wise）量化，并利用芯片向量单元与矩阵单元并行执行完成高精度累加 |
| **Test-Time Scaling 三代演进** | 测试时投入更多算力换取更强智能的演化：第一代 Ensemble（扩尝试次数）→ 第二代 o1 长思考（单次输出几十万 Token）→ 第三代 Coding Agent 多轮短交互（高度依赖前缀缓存） |
| **Prefix Caching（前缀缓存）** | 推理引擎复用多轮请求中相同历史前缀的 KV Cache 以避免重复计算的技术；动态修改前端工具定义或将秒级时间戳写入 System Prompt 会直接击穿缓存（即“小龙虾整点攻打月球”） |
| **CUDA Core Dump** | 英伟达 GPU 驱动提供的底层崩溃现场转储机制；游凯超从第一性原理出发追问英伟达团队将其挖出并推广，大幅降低 GPU 非法内存访问（Illegal Memory Access）调试门槛 |
| **仁慈的独裁者（BDFL）** | 开源社区经典治理模式：日常民主讨论，关键路线与减法决策由核心维护者强硬拍板（如游凯超顶住压力删除过时的 Beam Search 功能） |
| **Token 带着模型的烙印** | 游凯超对比电力与 Token 的核心洞见：电力可经变压器调制统一为 220V，但不同模型产出的 Token 不可互转且携带着模型分布信息；大规模民用后用户约 1 个月即可积累自训数据，打破闭源垄断 |
| **Endpoint Service 与 BYOC** | Inferact 探索的两大核心商业模式：前者由公司提供算力与引擎直接售卖 Token，后者为 Bring Your Own Cloud/Cluster——客户自带算力，Inferact 部署推理软件在客户内部生产 Token |
