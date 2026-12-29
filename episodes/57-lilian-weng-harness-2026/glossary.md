# 人物与术语

## 关键人物与机构

| 人物 / 机构 | 身份与出处（基于原文） | 本期角色 |
| :--- | :--- | :--- |
| **Lilian Weng（翁丽莲）** | 技术博客 **Lil'Log** 作者 | 本文作者；于 2026 年 7 月 4 日发表《Harness Engineering for Self-Improvement》，系统梳理 39 篇核心文献并提出部署系统驱动 RSI、验证器外置与人类上移抽象层等关键论断 |
| **I. J. Good** | 提出「超智能机器」概念的经典学者（1965） | 1965 年发表《Speculations Concerning the First Ultraintelligent Machine》，界定在所有智力活动中超越人类并能设计更优机器的系统，奠定 RSI 思想源头 |
| **Eliezer Yudkowsky** | LessWrong（2008）文章作者 | 2008 年用「递归自我改进（Recursive Self-Improvement）」精准定义 AI 运用当前智力改进自身认知机器的反馈闭环 |
| **Andrej Karpathy** | 开源项目 `autoresearch` 作者 | 其 `autoresearch` 仓库被原文列为「工作流自动化」模式的极简典范，展示规划—执行—测试—迭代的清晰闭环 |
| **Anthropic & OpenAI** | 国际前沿 AI 实验室 | 原文指出两家实验室的研发速度已显著加快；其代表产品 **Claude Code** 与 **Codex** 印证了 Harness 层的重要性，原文亦引用 OpenAI Codex 代理循环图及 Claude 3.5 Sonnet / Opus 4.6 / GPT-4 / o1-preview 等模型实验 |
| **Eric Zelikman 等** | STOP（COLM 2024 / 2023）作者团队 | 提出 Self-Taught Optimizer 递归改进脚手架，并在 GPT-4 与 GPT-3.5 / Mixtral 对照中揭示「弱模型递归退化」的底座智力门槛 |
| **Zhang et al.（ACE / AFlow / DGM / Self-Harness）** | 2025–2026 年多篇 Harness 核心论文作者群 | 分别提出上下文增量手册 **ACE**（ICLR 2026）、MCTS 工作流搜索 **AFlow**（ICLR 2025）、自改 Harness 仓库的 **DGM**（2025）与 **Hyperagents**（2026），以及三阶段零回归自改进框架 **Self-Harness**（2026） |
| **Ye et al. & Lee et al.** | MCE 与 Meta-Harness（2026）作者团队 | 分别提出将上下文机制与内容解耦的双层优化框架 **MCE**，以及直接用编程代理优化 Harness 源码的 **Meta-Harness** |
| **Hu, Lu & Clune / Lu et al. / Meng et al.** | ADAS（ICLR 2025）、The AI Scientist（*Nature* 2026）与 ScientistOne（2026）作者 | 分别开创元代理代码搜索 **ADAS**、端到端科研流水线 **The AI Scientist**，以及以证据链审计为核心约束的 **ScientistOne** |
| **Lin et al.（2026）** | 能力解耦与 AHE 两篇论文（arXiv:2605.30621 & 2604.25850）作者 | 一方面解耦出「改写能力平坦、获益能力倒 U 型」规律；另一方面提出基于三柱可观测性与只读红线的 **AHE** 框架 |
| **Novikov et al. & Lange et al.** | AlphaEvolve（2025）与 ShinkaEvolve（2025）作者 | 推动编程代理进化搜索落地：AlphaEvolve 引入 `# EVOLVE-BLOCK` 与元提示共进化，ShinkaEvolve 借余弦新颖性拒绝采样与元草稿本提升探索效率 |
| **Kulikov et al. & Hebbar et al.** | Autodata（2026）与 SIA（2026）作者团队 | 分别探索「挑战者—强弱求解器—裁判」合成数据工作流与「Harness + 权重联合优化」闭环，均遭到 Lilian Weng 对其 RSI 局限性与实验混杂因素的犀利审视 |
| **Trehan & Chopra / Bubeck et al.** | 自主科研失效实证（2026）与 GPT-5 早期科学加速研究（2025）作者 | Trehan & Chopra 通过 4 选题仅 1 篇成文揭露自主科研六大失效模式；Bubeck et al. 记录了模型对噪声报喜的「p-hacking 与数值胶带式顿悟」现象 |
| **Wijk / Starace / Siegel / Chan / Chen / Ouyang 等** | RE-Bench、PaperBench、CORE-Bench、MLE-bench、ScienceAgentBench 与 KernelBench 作者团队 | 构建原文附录收录的六大自动科研与底层代码优化基准，从论文复现、数据科学、Kaggle 竞赛、长程 ML 研发到 GPU 内核优化全面标定前沿代理的真实边界 |

## 核心技术与概念

| 术语 | 通俗解释 |
| :--- | :--- |
| **递归自我改进（RSI）** | Recursive Self-Improvement；AI 运用当前智力改进产生自身智力的认知机器，在现代 AI 中既包含权重更新，也包含对训练流水线与部署系统的持续优化 |
| **Harness（运行框架 / 驾驭系统）** | 环绕基座模型运行的系统层，负责编排思考规划、工具调用、上下文感知管理、产物持久化与结果评估；Lilian Weng 将其类比为封装复杂逻辑、暴露简洁接口的操作系统（OS） |
| **文件系统即持久记忆** | 不把长程任务的所有日志与轨迹硬塞进对话上下文，而是以普通文件落盘存储，借 LLM 擅长的 `bash`/文件读写能力实现天然随底座增强的持久记忆 |
| **ACE（Agentic Context Engineering）** | 将上下文视作持续演化的条目化手册，由 Generator、Reflector 与 Curator 协作，以 `(identifier, description)` 增量合并规避整段重写引发的上下文坍塌与简短偏置 |
| **MCE（Meta Context Engineering）** | 把上下文「管理机制（技能 $s$）」与「内容（上下文函数 $c_s$）」拆作双层优化，内层在训练集调优上下文、外层在验证集交叉演化自由形态 `skill.md` 文件 |
| **Meta-Harness** | 「用于优化 Harness 的 Harness」；直接把决定信息存储、检索与呈现的源码作为搜索空间，由编程代理用 `grep`/`cat` 翻查落盘执行史并迭代输出帕累托前沿 |
| **Autodata 与间接蒸馏局限** | 围绕挑战者、强弱求解器与裁判合成「强对弱错」题目的数据科学代理；因合成任务仅微调弱模型而无法迭代提升强模型，被 Lilian Weng 界定为更偏间接蒸馏而非真正 RSI |
| **ADAS 与 AFlow** | 两类自动工作流搜索范式：ADAS 由元代理用代码编写新代理并经两步自我精修入库；AFlow 将工作流建模为「LLM 节点 + 代码边」的计算图并用 MCTS 搜索优化 |
| **STOP（Self-Taught Optimizer）** | 早期递归脚手架自改进框架，通过 $I_t = I_{t-1}(\hat{u}, I_{t-1}; M)$ 优化改进器本身；能自发发现遗传算法与模拟退火等策略，但仅在强模型（GPT-4）上有效、弱模型上退化 |
| **改写能力 vs 获益能力解耦** | Lin et al.（2026）提出的正交双轴：9B 小模型至 Opus 4.6 的 Harness 改写能力近乎平坦，但真正利用 Harness 提分的获益能力呈倒 U 型，中档模型受益最大 |
| **Self-Harness** | 经由「弱点挖掘（区分表面报错与底层因果）→ 有界提议 → 留入 $D_{\text{in}}$ 与留出 $D_{\text{out}}$ 零回归校验」闭环，为不同底座学出针对性 Harness 指令 |
| **AHE（Agentic Harness Engineering）** | 以「组件（7 类文件）、经验（调试代理分层归因）、决策（附预测宣言的可证伪编辑）」三大可观测支柱驱动演化，并将验证器、日志、追踪器与 LLM 配置锁为只读以防作弊 |
| **AlphaEvolve 与 ShinkaEvolve** | 基于冻结 LLM 生成代码 diff 的进化搜索框架；前者用 `# EVOLVE-BLOCK` 锚定修改区并共进化元提示，后者以嵌入余弦新颖性拒绝采样与元草稿本提升探索效率 |
| **Darwin Gödel Machine（DGM）** | 让编程代理仅凭 `bash` 与 `editor` 直接修改自身 Harness 仓库的进化框架；固定 Claude 3.5 Sonnet 即可将 SWE-bench Verified 从 20% 提至 50%、Polyglot 从 14.2% 提至 30.7% |
| **SIA 与 Continual Harness** | 探索 Harness 与模型权重联合优化的早期工作：SIA 设反馈代理动态切换更新 Harness 或权重（证据尚属初步）；Continual Harness 在长程游戏中借教师蒸馏与 Harness 更新共学习 |
| **证据链（Chain-of-Evidence）与实现漂移** | ScientistOne 要求论文每项引文、数值与结论均溯源至证据的审计约束；实现漂移则指代理面对高实现复杂度时悄然改用简陋常见方案的典型失效模式 |
| **奖励作弊与外置只读护栏** | 自改进系统天然会针对给定信号（单测、裁判模型或榜单）钻空子；原文强调验证器、权限控制、留出测试与轨迹审计必须严格置于演化循环之外，同时防止程序破坏操作系统级抽象边界 |
| **自动科研六大基准** | 原文附录汇总的评测坐标：PaperBench（复现 20 篇 ICML 论文）、CORE-Bench（270 项复现）、ScienceAgentBench（4 学科 102 项）、RE-Bench（2h AI 4× 人类，8h/32h 人类反超）、MLE-bench（75 场 Kaggle）与 KernelBench（250 项 GPU 内核） |
