# 人物与术语

## 关键人物与机构

| 人物 / 机构 | 身份背景 | 本期角色 |
| :--- | :--- | :--- |
| **MiniMax 研发团队** | 中国前沿通用大模型与多模态研发机构，代表成果包括 MiniMax-M1/M2/M3/M4 与音视频模型 MiniMax-H3 | 本技术报告作者（附录 A 列出百余位按姓氏排序的研发与基础设施贡献者），发布 2.74T 开源多模态旗舰 MiniMax-M4 |
| **华为昇腾（Ascend 950DT）与真武（Zhenwu M890）** | 两款高速片间互联国产 AI 加速超节点平台 | M4 硬件协同推理的核心实测平台：2.74T M4 在 Ascend 950DT 上以 `0.50×` GB300 HBM 与 `0.13×` FP4 算力跑出 `1,589 tps/chip`（@100 tps/user） |
| **NVIDIA（GB200 / GB300）与 SemiAnalysis** | 全球主流旗舰 GPU 平台及独立芯片/推理基准评测机构（InferenceX、GDPx） | 提供 GB200/GB300 同级模型吞吐对照基准（InferenceX）及 GDPx v1.0 通用智能体评测 |
| **DeepSeek（DeepSeek-V4 / V4.1-Flash）** | 深度求索前沿开源模型家族，提出 CSA 稀疏注意力、EPLB 与推理力度惩罚配方 | 既是 Table 2 开源核心对照（DeepSeek-V4.1-Flash-1017）与内核吞吐对手，亦在 DSpark 梯度阻断与力度系数上提供参考 |
| **Moonshot AI（Kimi K3.1 Pro）与智谱 AI（GLM-5.3）** | 中国两大开源智能体旗舰研发团队 | Table 2 中与 M4 正面竞争开源第一梯队的核心同代模型（Kimi K3.1 Pro 在 Terminal Bench 4.1 与 PMPP-Hard 保持领先） |
| **Anthropic（Claude Opus 5.5 / Fable 5.2 / Claude Code）** | 前沿闭源大模型实验室及终端编程智能体标杆 | Table 2 核心闭源参照系；Claude Code 也是 M4 中期/RL 训练、仓库审计与多项评测的标准 Harness |
| **OpenAI（GPT-6.2 Sol / Codex CLI）** | 前沿闭源大模型实验室及命令行编程智能体 | Table 2 核心闭源参照（M4 在 Razavi-Bench、Frontier Finance、RSI-Infra 等多项基准正面超越 GPT-6.2 Sol）；Codex 纳入多 Harness 训练 |
| **Google DeepMind（Gemini 4 Neon / Antigravity CLI）** | 谷歌前沿多模态与推理模型家族及终端智能体工具 | Table 2 顶级闭源参照标杆（在金融、科学终端与 SWE-SWEEP 等维度居前沿） |
| **中科院计算所 ChipGPT 团队与华大九天（Empyrean）** | 中国科学院计算技术研究所芯片智能团队与国产商业 EDA 工具链厂商（PyAether/Aether/ALPS 及 Hima 七工具数字全栈） | 与 MiniMax 合作验证 M4 自主完成 200 个模拟电路迁移及 ASAP7 7nm 百万门级 MSA 硬件加速器至 FPGA 实机跑活 MiniMax-H3 |
| **Harbor / OpenCode / Pi / WorkBuddy** | 智能体容器化评测标准与外部主流编码/办公智能体框架 | Harbor 为 MSynth 统一任务封装格式 `(Query, World, Verifier)`；其余外部框架经 AFlow 零侵入网关直接参与 M4 训练 |
| **Artificial Analysis / Arena / Vals AI / DesignArena** | 全球独立大模型性能、网页设计与金融垂直基准评测平台 | 提供 FrontierCode-AA 2.0、Code/Design/Agent Arena、Vals Index/Finance、Vibe Code Bench 等独立第三方评分 |

## 核心技术与概念

| 术语 | 通俗解释 |
| :--- | :--- |
| **MSA2（MiniMax Sparse Attention 2）** | M4 全 68 层采用的硬件对齐稀疏注意力：以 `128Q:1KV` 共享 MQA（`d_h=256`，仅前 64 维施 RoPE，后 192 维作免旋转 Value）、`16-token × 128` 细粒度块、`4×` 键压缩 16 头索引器与两层前瞻，将 FP8 解码核推至初代 MSA 的 `8.00×`。 |
| **MFlashKV** | 与 MSA2 协同的 SSD 级 KV 卸载引擎：利用 `16×256×8bit = 4 KiB` 精确页对齐消除读放大，依托两层前瞻由 GPU 独立“提交核”与“完成核”异步批量读取冷 KV，飞行期间零常驻轮询核占用算力。 |
| **投机在线 Softmax（Speculative Online Softmax）** | 国产超节点上的 MSA2 核优化：因 TopK 按索引分降序输出、首块大概率含真最大值，且在线 Softmax 对公共参考值不变，内核跳过逐块最大值规约与输出重缩放（违背时回退），零误差提速约 `10%`。 |
| **功耗感知内核与流水线编程（Power-Aware Programming）** | 针对持续 Prefill 撞上芯片功耗墙后上游投影降频“传染”下游算子的系统范式：接受自然降频并压低高耗电算子能耗 `E_op`，让下游 MSA2/MoE 获更高主频，仅改输出投影即降 Prefill 延迟近 `6%`。 |
| **注意力—FFN 分离（AFD）与 EP16** | 将注意力与路由专家解耦至独立 GPU 池微批流水化以打破共置批大小冲突；配合跨微批共享专家融合与 INT8 Combine，理论与实测锁定 **EP16** 为兼顾低延迟与高利用率的最优宽度。 |
| **Fast MegaEngine** | 面向极低延迟小批量解码的常驻巨核引擎：将 68 层解码铸成 136 个早依赖链式巨核，核内通过 16 字节纪元标签直推完成无集合库、无主机同步 All-Reduce，Rank0 专司前瞻索引。 |
| **Muon 10 步定制 Newton–Schulz 调度** | M4 面向 Muon 优化器设计的 10 步矩阵符号迭代系数表，解决 TF32 下 Polar Express 难以拉齐极小奇异值的痛点，把低至 `10⁻⁵` 的奇异值拉近 `1` 令全层更新 RMS 稳于 `0.2`。 |
| **块级专家选择路由（Block-Wise Expert Choice）** | M4 专治多模态 MoE 视觉热点的方法：文本沿用偏置 Token-Choice，视觉连续块改由各专家反选固定配额词元且不计入文本负载统计，防热点又杜绝因果泄露。 |
| **MSynth 与 Mill** | 零人工瓶颈的 RL 造题与防作弊精炼体系：MSynth 以标准管线 + 三条靶向反馈管线生成 Harbor 三元组，全部汇入上下文化隔离的 **Mill**（Author → 机械闸门 → 盲测 Solver/Reviewer → 状态机）同步压低 FN 与 FP。 |
| **CISPO 与联合长度/轮次惩罚** | M4 领域 RL 基座算法：在 FP4 下用停止梯度单边裁切重要性采样权重优化策略，并引入相对组内低分位数的“思考词元 + 交互轮次”联合惩罚（`C_max < 1` 严保正负序），全挡位提分同时省约 `20%` token。 |
| **MOPD 与分阶段地平线扩窗** | **先扩后聚**的“聚”阶段核心：学生自采样、28 位冻结专家批量 Prefill 算对数概率差更新；借 Muon `β=0.80` 抑制漂移，先训截断前缀以 `10%–15%` GPU 时收复 `≥80%` 差距，不足 `40%` 算力即追平甚至微超专家。 |
| **Forge 预测式调度与增量专家热切** | 面向 2.74T 后训练的闭环引擎：借 AFlow 预测每 5 秒驱动 `5–10s` 原地 P/D 热切（吞吐 `+51%`）与 Fast MegaEngine 长尾快车道（P99 陈旧度 `-68%`）；Checkpoint Service 将 3T 权重差分压缩至 `1%–10%` 实现 `<10s` 热切。 |
| **Tree-MSA 与 Rollout 驱动 EPLB** | 两项双向 Rollout–Training 协同优化：Tree-MSA 沿块边界合并多轮共享前缀并主路径优先打包消重算；Rollout 驱动 EPLB 复用实时路由统计驱动跨节点洗牌与节点内临时分摊，训练提效 `~15%`、Decode `+18%`。 |
| **DSpark + Rollout 锚点重放（RAR）** | 5 层稠密草稿模型在线协同机制：记录 Rollout 阶段草稿真正被拒的高熵锚点定向监督，解决策略漂移导致的接收长度衰减，将 EAL 牢牢稳在 `4.4–4.6`。 |
| **AFlow 零侵入框架与 MGraph** | AFlow 借 OpenAI/Anthropic 兼容网关免改源码接入黑盒外部 Harness；MGraph 为万卡训练全秩依赖图分析器，与 LLM 智能体配合以反事实重放自动定位慢卡真凶。 |
| **MagiSparse 与 KL 反向预取** | 面向 MSA2“索引—稀疏—KL”双分支定制的无填充上下文并行框架：前向交错隐藏索引 K 与主 KV 交换，反向借 KL 反向仅依赖前向张量的特性抢在 MoE Dispatch 前执行，在 1F1B 流水线内隐藏长上下文通信等待。 |
| **Finance-Last-Exam 与实机 EDA 闭环** | M4 在高壁垒专业场景的两项代表实测：前者联合一线金融与精算专家构建千页未清洗数据室交付评测（含 621,255 行加拿大车险精算包 20,815 个零错活公式）；后者借华大九天 7 工具与中科院 ChipGPT 团队在 ASAP7 7nm 与 FPGA 真机（100 MHz、4,920 万条测试向量）上用模型设计的 MSA 加速器实机跑活 33.1B MiniMax-H3 视频生成。 |
