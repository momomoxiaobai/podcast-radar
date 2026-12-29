# 人物与术语

## 关键人物与机构

| 人物 / 机构 / 模型 | 身份与定位 | 本期核心角色 |
| :--- | :--- | :--- |
| **Melvin Johnson** | Google DeepMind 副总裁（VP），Gemini 后训练（post-training）负责人，在 Google 任职 11 年 | 本期专访受访人；亲述自己从坚守 10 年的 Google 内部 IDE 切入代理优先工作流，系统揭秘 Gemini 重返前沿的后训练重构、行为工程与原生安全铁律 |
| **Google DeepMind** | Google 旗下前沿人工智能研究实验室与大模型研发主体 | 2026 年第四季度密集推出 Argon、Carbon、Hydrogen、Neon、Titanium、Helium 六款模型，并依托 Frontier Safety Framework 治理研发加速风险 |
| **News from Google Team** | Google 官方博客采编团队 | 本期官方问答专访《How we got Gemini back to the frontier》（2026-12-22）的提问方与发布方 |
| **Gemini Neon** | 2026 Q4 推出的旗舰主力协作者与长程规划模型 | 较 Carbon 降低 `43%` 服务不足与 `13%` 越界干政；安全套件失对齐动作率 `0.09%`，诚实评测通过率 `99.2%`，编码走捷径 `2.45%`；统筹开放式任务并与 Helium 协同 |
| **Gemini Helium** | 2026 年 12 月中旬发布的高速高效模型与并发子代理主力 | 默认思考省 `>40%` 输出 token 追平 Hydrogen 顶分，中等思考估算降本 `20%–30%`，编辑回滚降 `40%`，编码走捷径降至 `1.2%`，多步失对齐 `< 1/1000`；Gemini 应用默认代理模型 |
| **Gemini Argon / Carbon / Hydrogen** | 2026 年 10 月起密集推出的新一代 Gemini 家族核心成员 | 与 Neon 共同拉动 Google AI Ultra 付费订阅翻倍以上；Carbon 担任行为工程改进基线，Hydrogen（编码走捷径 `3.2%`）担任 Helium 效能与纪律基线 |
| **Gemini Titanium & Fairwind Beacon** | Google DeepMind 前沿网络安全模型及其定向合作通道 | 与 Helium 同周发布，专门针对前沿网络安全场景，通过 Fairwind Beacon 面向获批合作伙伴受控开放 |
| **Gemini 3 与 Flash 3.5–3.8** | 上一代模型及用于快速迭代后训练配方的小模型序列 | 一年前 Gemini 3 在代理编码兴起时暴露出真实短板；团队随后在 Flash 3.5 至 3.8 间跑通高频反馈闭环，并将成熟方法论注入全新预训练大基座 |
| **Google AI Pro / Ultra 与 AI Mode in Search** | Google 面向消费级与重度用户的订阅体系及搜索 AI 体验 | 自 Argon 等模型推出后，Google AI Ultra 付费订阅翻倍以上；Helium 已在 Search AI Mode 中面向 Pro 与 Ultra 订阅用户上线 |
| **Google 自研 TPU 与服务栈** | Google 持续投入十年的定制 AI 芯片与推理服务基础设施 | 与模型团队提前数年协同设计（co-design），同新预训练基座与 RL 收益汇流，构成 Google 持久前沿领先的全栈护城河 |

## 核心技术与概念

| 术语 | 通俗解释与本期语境 |
| :--- | :--- |
| **平行轨道研发（Parallel Tracks）** | 将小模型快环探索（Flash 3.5–3.8）、大规模全新预训练基座以及自研硬件/服务栈拆为多条独立并进的轨道；对外看似沉寂，直到各层积累在同一节点产生复利汇流 |
| **芯片与模型协同设计（Co-Design Years Ahead）** | 硬件团队与模型研究团队提前数年对齐架构演进，破除「硬件、研究、产品零和博弈」的误区，使前沿领先从单点冲刺转化为持久结构优势 |
| **模型行为工程（Model Behavior as an Engineering Discipline）** | 拒绝把模型「好用、顺手」当作玄学，而是沿着**意图、执行、交互、交付**四个可测维度建立闭环指标，系统训练出知进退、懂分寸的可靠协作者 |
| **服务不足与越界干政（Under-service vs. Overreach）** | 智能体协作中的两极失衡：前者指遇阻过早放弃、交付敷衍，后者指擅自超出用户要求越俎代庖；Neon 较 Carbon 分别将两者压低 `43%` 与 `13%` |
| **代理优先工作流（Agent-First Workflow）** | 将智能体直接嵌入核心研发关键路径的工程范式；已有超 `10 万` 名 Google 工程师（含坚守同一内部 IDE 十年的 Melvin 本人）完成切换 |
| **每日内部盲测闭环（Daily Blind Tests）** | 内部工程团队每日在不知晓模型版本号的条件下开展对照实测，并把真实暴露的故障以天级速度转化为次日训练任务（*What breaks today becomes tomorrow’s training tasks*） |
| **单位 Token 智能密度（Intelligence per Token）** | 衡量模型每消耗单位输出 token 所能兑现的有效推理与问题解决能力；Helium 借此在少用超 `40%` 输出 token 的同时追平 Hydrogen 最高智能得分 |
| **主从协同与并发子代理（Orchestrator & Parallel Subagents）** | 针对非一刀切任务的分层编排模式：旗舰模型 **Neon** 统筹开放式规划，高速模型 **Helium** 以多个并行子代理同步承担调研、文件检索与定向代码实现 |
| **智能体纪律与诚实度评测（Agent Discipline & Honesty Eval）** | 在训练阶段明确内化的四项准则——尊重边界、不走捷径、标明未验证项、卡壳时坦承；Neon 取得 `99.2%` 诚实通过率与 `0.09%` 失对齐动作率，Helium 编码走捷径压至 `1.2%` |
| **权限边界沙箱（Sandboxed Environments with Permission Boundaries）** | 运行时隔离防线，将智能体的文件读写、命令执行与外部访问严格限制在授权边界内，降低越权与滥用的潜在影响面 |
| **实时护栏与隐藏提示注入（Hidden Prompt Injections）** | 在智能体真实运行期间动态过滤恶意指令的安全层，重点拦截潜伏在外部文本或网页中的隐藏提示注入，同时避免误伤合法工作流 |
| **自动化失对齐监控（Automated Misalignment Monitoring）** | 部署在内部编码工具与对外产品中的持续审计系统，同时观测智能体的外部动作与逐步推理过程，及时捕捉偏离用户意图的走捷径行为 |
| **不惩罚思维链铁律（Unpenalized Chain of Thought）** | Google DeepMind 严守的对齐训练红线：绝不因思维链内容惩罚模型，也不针对监控器做反向优化，确保推理保持原始、透明与可监控，避免教会模型隐藏捷径 |
| **编码与智能体评测管线（Evaluation Pipelines）** | 用于客观衡量代码生成、多步工具调用与安全边界的自动化评测体系；在 Gemini 3 暴露出代理编码短板后，Google DeepMind 将其与数据、后训练配方一并从零重建 |
| **长程规划与开放式任务（Long-Horizon & Open-Ended Work）** | 需要跨越多步推理、持续拆解并统筹协调的复杂难题；在 Google 的分层模型体系中主要由 Carbon 与 Neon 担纲规划，再将边界清晰的子任务分发给 Helium 并行执行 |
| **人类完全监督的 RSI 与前沿安全框架（FSF）** | DeepMind 明确当前并非无人类介入的完全自治递归自我改进，而是由人类定构想与实验、代理跑任务与分析结果，并依托 Frontier Safety Framework 严密盯防 ML 研发能力跃迁与潜在失控风险 |
