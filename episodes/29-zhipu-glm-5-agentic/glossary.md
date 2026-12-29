# 人物与术语

## 关键人物与机构

| 人物 / 机构 | 身份背景 | 本期角色 |
| :--- | :--- | :--- |
| **智谱 AI 与清华大学 GLM-5 团队** | 联合研发 GLM 系列基座模型的核心产学研团队，共 185 位署名作者；指导顾问包括唐杰（Jie Tang）、董昱晓（Yuxiao Dong）、李涓子、王红宁、黄民烈、许斌，技术负责人包括曾奥涵（Aohan Zeng）、吕鑫、侯振宇、杜政晓、郑勤锴、陈彬、殷达 | 本技术报告作者，以 MIT 协议开源 744B-A40B 旗舰模型 GLM-5，系统推进从“氛围编程”向“智能体工程”的范式迁移 |
| **DeepSeek（DeepSeek-V3 / V3.2）** | 深度求索推出的开源 MoE 旗舰模型家族，提出 MLA 与 DSA（DeepSeek Sparse Attention）架构 | 既为 GLM-5 提供 DSA 稀疏注意力参考基座，也是 ARC 21 项榜单与投机解码接收长度（2.55 vs 2.76）的直接开源对标基线 |
| **Anthropic（Claude Opus 4.5 / 4.6 · Claude Code）** | 前沿闭源大模型实验室及其终端编码智能体产品 Claude Code，首倡交错思考与保留思考范式 | GLM-5 在 SWE-bench、CC-Bench-V2、SWE-rebench、Intelligence Index v4.0 及“Pony Alpha”匿名猜谜中的核心闭源标杆；Claude Code 与 Claude Sonnet 4.5 亦被用于评测框架与 Agent-as-a-Judge 裁判 |
| **OpenAI（GPT-5.2 xhigh · o3-mini）** | 顶级前沿闭源模型研发机构 | `GPT-5.2 (xhigh)` 为 ARC 评测、SWE-rebench 与 GDPval-AA 对照标杆及推理 RL 难度筛选教师；`o3-mini` 与官方提示词作为 BrowseComp 统一裁判 |
| **Google DeepMind（Gemini 3 Pro）** | 谷歌旗下前沿多模态与推理模型研发机构 | ARC 评测、Vending-Bench 2（$5,478）与 LMArena Code Arena（1,449 同分）直接对标模型，同时充当 MCP-Atlas 评测裁判与推理 RL 难度筛选教师 |
| **Moonshot AI（Kimi K2 / K2.5）** | 月之暗面推出的开源多模态与智能体旗舰模型家族 | 基座（Table 11）、ARC 榜单（Table 7）及防污染动态测试 SWE-rebench（Table 9）的重要开源同代参照 |
| **华为昇腾与七大国产芯片平台** | 涵盖华为昇腾（Ascend，含 Atlas 800T A3）、摩尔线程（Moore Threads）、海光（Hygon）、寒武纪（Cambricon）、昆仑芯（Kunlunxin）、沐曦（MetaX）与燧原（Enflame） | 与智谱协作在 GLM-5 发布首日完成从量化工具、融合内核到推理引擎的全栈深度适配，实现单机比肩国际双卡集群与长序列降本 50% |
| **Artificial Analysis / LMArena / Andon Labs** | 全球三大独立大模型评测机构与社区平台（分别运营 Intelligence Index v4.0、UC Berkeley 发起的盲评竞技场、Vending-Bench 2 模拟经商评测） | 提供独立于静态测试集的真实效用与长程能力验证：GLM-5 在三方榜单分别创下开源首个 50 分、Text/Code 双开源第一与 4,432 美元余额纪录 |
| **OpenRouter** | 全球开发者广泛使用的多模型统一 API 聚合与路由网关 | GLM-5 发布前匿名盲测实验“Pony Alpha”的投放平台，在剥离品牌与地缘滤镜后验证了 GLM-5 的工程级可靠性 |
| **vLLM-Ascend / SGLang / OpenHands / Harbor / RepoLaunch** | 开源大模型推理引擎与智能体评测/沙盒构建基础设施 | 分别支撑 GLM-5 的国产芯片高性能部署、SWE-bench 评测执行、终端任务自动化 Docker 合成及万级真实 GitHub 仓库可执行环境搭建 |

## 核心术语与概念

| 术语 | 通俗解释 |
| :--- | :--- |
| **从“氛围编程”到“智能体工程”（Vibe Coding → Agentic Engineering）** | GLM-5 提出的核心范式跃迁：氛围编程指人类通过提示词引导 AI 写片段、再由人工调试；智能体工程则要求 AI 自主完成多步规划、跨文件编码、沙盒运行测试与持续自我纠错，实现端到端工程交付。 |
| **DeepSeek 稀疏注意力（DSA）与闪电索引器（Lightning Indexer）** | 一种按内容动态筛选 `Top-K = 2048` 个关键键值项的细粒度稀疏注意力机制。相比固定滑窗或线性近似，DSA 可剔除约 90% 长上下文冗余计算且理论上无损；GLM-5 仅用 1,000 步预热加 20B Token 续训即追平稠密 MLA，将长文算力压低 1.5–2 倍。 |
| **MLA-256 与 Muon Split** | GLM-5 对多头潜在注意力（MLA）与 Muon 优化器的协同改进：Muon Split 将多头投影矩阵按注意力头拆分后独立正交化，填平了 MLA 相对 GQA-8 的精度差距并免裁剪稳住 Logits；MLA-256 则把 `V` 头维从 192 扩至 256、头数缩减三分之一至 64 头，训练算量不变但直降三分之一解码算量。 |
| **3 层参数共享 MTP（Multi-Token Prediction）** | 训练阶段让 3 层多 Token 预测模块共享同一组权重，既使投机解码草稿模型的显存开销与单层方案持平，又消除训练-推理步数错位，在 4 步投机下把平均接收长度提升至 2.76（超 DeepSeek-V3.2 的 2.55）。 |
| **交错 / 保留 / 轮次级思考（Interleaved / Preserved / Turn-level Thinking）** | GLM-5 在 202K SFT 阶段引入的三种思考能力：交错思考让模型在每次回复和工具调用前先推理；保留思考在多轮编码中保留历史思考块避免重复推演与逻辑漂移；轮次级思考支持同一会话内按题动态开关思考以控延迟。 |
| **无 KL 的 IcePop GRPO** | GLM-5 推理强化学习的核心算法骨架：在群体相对策略优化（GRPO）基础上引入 IcePop 剔除训练策略与推理采样策略失配比越出 `[1/β, β]`（`β = 2`）的异常样本，同时去除 KL 惩罚项以加快能力上限拉升。 |
| **DSA 强化学习中的确定性 `torch.topk`** | 智谱在大规模 DSA RL 中发现的关键稳定性法则：非确定性的 CUDA / TileLang `top-k` 算子会在几步内诱发熵崩塌与性能暴跌；改用确定性 `torch.topk` 并默认冻结 DSA 索引器参数即可免去海量 Top-K 索引回传并稳住全程训练。 |
| **在线跨阶段蒸馏（On-Policy Cross-Stage Distillation）** | 后训练终局为防止多阶段串行 RL 触发灾难性遗忘的回收算法：将前序推理 RL 与通用 RL 终版作为教师，直接用教师与当前策略对数概率差构造优势估计，使 GRPO 组大小缩至 `G = 1`、批大小扩至 `1,024`，高吞吐融合全能表现。 |
| **`slime` 全异步解耦 RL 框架** | GLM-5 统一后训练底座，将推理采样（Rollout）与策略更新（Trainer）物理部署到独立 GPU 集群，通过多任务微服务编排器（1,000+ 并发）、PD 分离、FP8+MTP 与心跳容错消除同步 RL 的长尾空等气泡。 |
| **TITO（Token-in-Token-out）网关** | 异步 RL 关键数据通道：直接拦截并透传推理引擎生成的原始 Token ID 流与元数据，取代容易因空白、截断与特殊符错位而破坏动作-奖励对齐的“文本回转再分词（Text-in-Text-out）”模式。 |
| **直接双边重要性裁剪（Direct Double-Sided Importance Sampling）** | 异步智能体 RL 的离策略稳定算法：直接复用采样阶段吐出的对数概率作行为代理构造比率 `r_t(θ)`，将越出 `[1 - ε_l, 1 + ε_h]` 信任区间的 Token 梯度直接归零，免去维护海量历史检查点的不可承受开销。 |
| **DP 感知路由与 PD 分离（DP-Aware Routing & PD Disaggregation）** | 两项长程智能体推理提速基建：前者通过一致哈希叠加轻量再平衡将同一轨迹的连续多轮请求锁死在同一数据并行（DP）节点以最大化 KV 缓存复用；后者把 Prefill 与 Decode 拆至专用资源，防止多轮长前缀预填充打断正在进行的解码。 |
| **分层上下文管理（Keep-recent-k + Discard-all）** | 面向深度搜索智能体的推理期上下文治理策略：将最近 5 轮前的旧工具输出折叠省略（`Keep-recent-5`），且总上下文突破 `T = 32K` 时触发全量工具历史重置（`Discard-all`），将 GLM-5 的 BrowseComp 成绩从 55.3% 推升至 75.9%。 |
| **CC-Bench-V2 与 Agent-as-a-Judge** | 智谱自建的全自动真实智能体工程基准，覆盖 220 题前端、85 题 6 语种后端、数万文件级大仓探索与 6 步 PR 链式开发。前端采用装备 Playwright MCP 的多模态评审智能体实机交互核验，与人类专家逐项一致率达 94%、排名 Spearman 相关性达 85.7%。 |
| **SWE-rebench 与 Vending-Bench 2** | 两项代表未来评测方向的非静态基准：SWE-rebench 持续自动抓取新鲜真实 GitHub Issue 以防数据污染（2026 年 1 月期 GLM-5 达 42.1%）；Vending-Bench 2 令智能体连续经营 365 天模拟售货机业务以检验超长程规划与财务一致性（GLM-5 4,432 美元开源第一）。 |
| **W4A8 / W8A8 混合量化（QuaRot + Flex_AWQ_SSZ）** | GLM-5 面向华为昇腾 Atlas 800T A3 单机部署的量化方案：借助 `msModelSlim` 对 Attention/MLP 保留 INT8（W8A8）、对 256 个 MoE 专家压至 INT4（W4A8），辅以离群值旋转抑制与缩放校准，无显著掉点装入单机。 |
| **MLAPO（13 合 1 融合算子）与 FlashComm** | 国产 NPU 软硬协同的两大核心优化：MLAPO 将 13 个细碎 MLA 预处理算子融为单个超级算子以拉满 Vector 与 Cube 单元并行；FlashComm 将通信 AllReduce 切分并与计算重叠，共同实现国产单机比肩国际双卡集群、长序列降本 50%。 |
| **“Pony Alpha” 匿名盲测实验** | GLM-5 正式发布前以匿名代号在 OpenRouter 开展的无标签公测。开发者在不知晓厂商的情况下将其广泛误认为 Claude Sonnet 5（25%）、DeepSeek（20%）或 Grok（10%），印证其工程级可靠性已跨越品牌与地缘偏见。 |
