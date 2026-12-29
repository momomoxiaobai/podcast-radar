# Harness 工程与自我改进全景：部署系统为何是通往递归自我改进的近期桥梁

> **原文**：[Harness Engineering for Self-Improvement](https://lilianweng.github.io/posts/2026-07-04-harness/)（Lil'Log）
>
> **原发布**：2026-07-04
>
> **收录更新**：2026-12-29
>
> **作者**：Lilian Weng（翁丽莲）
>
> **阅读导航**：本页为精华摘要；按原文六大板块及附录六大科研基准完整展开的深度精编见 [[tab:transcript|精编全文]]，英文原始全文见 [[tab:verbatim|原文全文]]，关键人物、框架与术语速查见 [[tab:glossary|人物与术语]]。

<figure>
<img src="assets/cover.svg" alt="Lilian Weng 综述封面图：面向自我改进的 Harness 工程全景">
<figcaption>图 1：Lilian Weng《Harness Engineering for Self-Improvement》核心框架全景——基座模型外部的操作系统级 Harness 封装、从提示词到优化器代码的五级演化，以及通往递归自我改进（RSI）的协同飞轮与安全边界。</figcaption>
</figure>

1965 年，英国数学家 I. J. Good 提出「超智能机器」构想；2008 年，Eliezer Yudkowsky 用**递归自我改进（RSI）**定义这一闭环：AI 运用当前智力去改进产生自身智力的认知机器[^1]。过去人们谈论 RSI，往往默认模型直接改写自身权重。但 2026 年 7 月 4 日，Lilian Weng（翁丽莲）在 **Lil'Log** 发表万字综述《Harness Engineering for Self-Improvement》（引证 39 篇核心文献），给出了更贴近前沿实验室现实的路线图：**近期通往 RSI 的可行路径，几乎不可能从模型直接重写权重起步，而是通过优化训练流水线与「部署系统」——特别是环绕基座模型运行的 Harness（代理运行框架）——撬动自动科研与模型代际加速。**

Claude Code、Codex、OpenCode 与 Cursor 类编程代理的爆发印证了一个核心事实：横亘在原始模型与真实世界之间的 **Harness 层**，其重要性几乎与预训练后的原始智力相当。所谓 **Harness**，是环绕基座模型编排执行的完整系统，决定模型如何思考规划、调用工具、感知管理上下文、存储产物与评估结果。整篇综述贯穿着清醒克制的主线：Harness 正从零散提示词演变为**操作系统级运行时**，优化对象沿五级阶梯不断升维，但**递归外壳无法取代核心智力**，验证器与权限必须外置隔离，人类应沿着抽象阶梯上移而非退出循环。

## 1. 部署层即操作系统：Harness 工程的三大设计模式与双轮协同

与早期「`agent = LLM + memory + tools + planning + action`」公式相比，**Harness 工程**新增了工作流循环设计、评估体系、权限控制与持久化状态管理，本质上更接近**运行时与软件系统设计**[^2]。Lilian Weng 将其类比为**操作系统（OS）**：把复杂逻辑封装在内、对外保持刻意简洁通用的接口，并借鉴既有软件工程实践以复用预训练知识。长程代理系统由此沉淀出三大模式：

- **工作流自动化**：以 Karpathy 的 `autoresearch` 仓库和 OpenAI Codex 代理循环为代表，围绕「规划 → 执行 → 观察/测试 → 改进 → 再执行」构建代理运行时（agent runtime），令模型审视自身轨迹与失败案例，并在规格不清时主动向用户澄清。
- **文件系统即持久记忆**：长程任务产生的实验日志、代码 diff、论文笔记与报错堆栈远超上下文窗口。与其硬塞对话上下文，不如落盘为普通文件——用 `bash` 读写编辑文件本就是 LLM 的基础能力，能天然随底座变强而受益。
- **子代理与后台进程**：主代理作为轻量级进程管理器，并行派生子代理探索多条假设或隔离执行子任务而不污染主上下文。关键在于**让并行显式且可检查**——将输出、日志与状态落盘，支持中断恢复与历史回溯。

在最成熟的编程代理场景中，Claude Code、Codex、OpenCode 与 Cursor 已收敛出稳定的主循环（观察仓库 → 规划 → 检索阅读 → 编写补丁 → 运行测试 → 排查报错/重复），配套文件系统、Shell、LSP/Git、MCP/Skills、网页检索、产物处理、Cron 后台进程与子代理委派等八类标准工具。

<figure>
<img src="assets/orig-2.png" alt="主流编程代理 Harness 的标准执行闭环">
<figcaption>图 2：原文编程代理案例图——Claude Code、Codex、OpenCode 与 Cursor 类代理已收敛出高度一致的「观察—规划—读写—测试—纠错」标准闭环（来源：Lilian Weng）。</figcaption>
</figure>

关于「Harness 层 vs 核心智力」，Lilian Weng 预判两者呈**双向协同**：Harness 走向**元方法论**（把「获取更好答案的机器」本身作为优化对象，减少启发式、增强通用性），成熟 Harness 驱动自动科研反哺模型，而更强底座则防止过度工程化。正如手工 Prompt 技巧曾被指令微调与推理内化，许多 Harness 细节也会沉淀进模型，但**定义目标、约束、评估以及连接外部上下文与工具的接口仍将长存**。

## 2. 优化目标五级跃迁：从增量上下文手册到用代码演化 Harness

综述最核心的框架，是把 Harness 优化对象梳理为五级跃迁：**指令提示词 → 结构化上下文 → 工作流 → Harness 代码 → 优化器代码**[^3]。模型越强，优化对象越复杂，方法越通用，**代码**成为统一描述整个可执行搜索空间的通用语言。

<figure>
<img src="assets/fig-1.svg" alt="Harness 优化对象五级跃迁阶梯图：从指令提示词到优化器与权重协同">
<figcaption>图 3：Harness 优化对象的五级跃迁阶梯——随基座智力增强，手工启发式逐步退潮，可执行代码统一接管提示词、记忆、工具调用、子代理与控制流优化。</figcaption>
</figure>

在**上下文工程**上，演进历经三级跳：**ACE（Zhang et al. 2025）**把上下文塑造成条目化手册，由 Generator、Reflector 与 Curator 协作，以 `(identifier, description)` 增量条目确定性合并并定期去重，避免整段重写导致的上下文坍塌与简短偏置；**MCE（Ye et al. 2026）**将「管理机制（技能 $s$）」与「上下文内容（$c_s$）」拆作双层优化，内层优化训练集上下文、外层在验证集上交叉演化自由形态 `skill.md`；**Meta-Harness（Lee et al. 2026）**则直接优化决定存储、检索与呈现逻辑的 Harness 代码，让编程代理用 `grep`/`cat` 查阅文件化执行史，在文本分类与 TerminalBench-2 上迭代输出帕累托前沿——一旦 Harness 成为可执行搜索空间，强编程代理即可与人类工程师共享同一设计空间。

<figure>
<img src="assets/orig-3.png" alt="Agentic Context Engineering（ACE）三角色闭环架构">
<figcaption>图 4：原文引用 ACE（Zhang et al. 2025）架构图——Generator、Reflector 与 Curator 协作以增量条目（Delta Context Items）持续更新上下文手册，规避全量重写引发的上下文坍塌。</figcaption>
</figure>

在**工作流设计**上，手工范式与自动搜索并行演进：**The AI Scientist（Lu et al. 2026）**打通构思、实验、写稿与评审全管线；**ScientistOne（Meng et al. 2026）**以证据链（Chain-of-Evidence）确保每项引文、数据与结论可溯源；**Autodata（Kulikov et al. 2026）**协调挑战者、强弱求解器与裁判合成「强对弱错」数据，但 Lilian Weng 点出其局限——仅微调弱模型而无法提升强模型，更接近间接蒸馏而非真正 RSI。算法搜索派中，**ADAS（Hu et al. 2025）**用元代理编写工作流代码并经两步自我精修入库；**AFlow（Zhang et al. 2025）**将工作流建模为「LLM 节点 + 代码逻辑边」图，借蒙特卡洛树搜索（MCTS）在 QA、编程与数学上超越手工流与 ADAS。

| 优化层级 | 代表框架 | 优化对象 | 核心机制 | 实证亮点 / 关键局限 |
| :--- | :--- | :--- | :--- | :--- |
| **L1 提示词** | **Promptbreeder / GEPA** | 任务与变异提示 | 自然选择变异 / 轨迹语言反思 | 局限于提示空间，难编排复杂系统 |
| **L2 上下文** | **ACE / MCE** | 条目手册 / 技能文件 | 增量合并 / 技能-上下文双层优化 | ACE 规则手写；MCE 迈向代码环境演化 |
| **L3 工作流** | **ADAS / AFlow** | 工作流代码 / 计算图 | 元代理档案库 / MCTS 树搜索 | AFlow 在 QA/代码/数学击败手工与 ADAS |
| **L4 Harness** | **Meta-Harness / Self-Harness / AHE** | 完整 Harness 仓库 | 文件史检索 / 零回归校验 / 三柱可观测 | AHE 击败多数人工框架且零微调迁移 SWE |
| **L5 进化与协同** | **STOP / DGM / AlphaEvolve / SIA** | 改进器 / 自改代码 / 权重 | 递归元效用 / 进化种群 / 协同更新 | DGM 固定底座将 SWE 提至 **50%**；SIA 仍初步 |

## 3. 自进化的双面现实：能力解耦、可观测护栏与固定底座跃迁

当演化触及整个 Harness 代码乃至改进器本身时，实证研究揭示出深刻张力[^4]。早期 **STOP（Zelikman et al. 2023）**通过 $I_t = I_{t-1}(\hat{u}, I_{t-1}; M)$ 递归优化改进器，自发发现了遗传算法、多臂老虎机、模拟退火与束搜索等策略，却在 **GPT-4 上提分、在 GPT-3.5 与 Mixtral 上退化**。Lilian Weng 据此警示：

> “仅靠递归结构本身远远不够。基座模型必须具备足够的能力去改进这套机制。这意味着 Harness 改进能够更好地释放模型的部署潜力，但智力本身依然是核心。”
> —— Lilian Weng，《Harness Engineering for Self-Improvement》· Self-Improving Harness 节

**Lin et al.（2026）**进一步将能力拆为**改写能力（harness-updating）**与**获益能力（harness-benefit）**两轴：从 **Qwen3.5-9B** 到 **Claude Opus 4.6**，改写能力曲线意外**平坦**（9B 提议者即可写出与 Opus 程序同构的技能），而获益能力呈**倒 U 型，中档模型受益最大**——能否用好 Harness 取决于精准的工具调用与长程指令遵循。

<figure>
<img src="assets/fig-2.svg" alt="自我改进 Harness 的能力解耦、DGM 实证跃迁与 AHE 三柱可观测安全边界">
<figcaption>图 5：左为 Lin et al.（2026）能力解耦规律与 DGM 固定 Claude 3.5 Sonnet 自演化跃迁（SWE-bench 20%→50%、Polyglot 14.2%→30.7%）；右为 AHE 三柱可观测闭环及外置只读防作弊红线。</figcaption>
</figure>

针对自修改易盲目试错、破坏 OS 抽象边界与诱发奖励作弊的风险，新一代系统强调**因果归因**与**硬隔离**：
- **Self-Harness（Zhang et al. 2026）**走「弱点挖掘 → 有界提议 → 留入 $D_{\text{in}}$ 与留出 $D_{\text{out}}$ 零回归校验」闭环，区分同表面报错下的不同根因，在 Terminal-Bench-2 上为 MiniMax M2.5、Qwen3.5-35B-A3B 与 GLM-5 学出模型专属护航指令。
- **AHE（Lin et al. 2026）**直指**可观测性**瓶颈，建立三大支柱：**组件可观测**（系统提示、工具描述与实现、中间件、技能、子代理、长期记忆 7 类文件）、**经验可观测**（调试代理分层提炼轨迹）与**决策可观测**（附带根因与风险预测宣言的可证伪修改），并将 `runs`、追踪器、验证器与 LLM 配置锁死为**只读**以杜绝关闭验证器或偷换模型。AHE 在 Terminal-Bench-2 除 Hard 档外全面领先人工 Harness（OpenCode、Terminus-2、Codex）与自进化基线，且冻结后的 Harness **零演化直接迁移至 SWE-bench-verified**。
- **进化搜索与权重协同**：在易自动量化评估的任务（矩阵乘法、GPU 内核、算法竞赛、集群调度）上，**AlphaEvolve**（`# EVOLVE-BLOCK` 局部演化 + 元提示共进化）、**ShinkaEvolve**（余弦新颖性拒绝采样）与 **Darwin Gödel Machine（DGM；Zhang et al. 2025）**表现抢眼——DGM 仅靠 `bash` 与 `editor` 自改仓库，在固定 **Claude 3.5 Sonnet** 下将 **SWE-bench Verified 从 20% 推至 50%**、**Polyglot 从 14.2% 推至 30.7%**。至于联合优化 Harness 与权重的 **SIA（Hebbar et al. 2026）**，因任务代理（`gpt-oss-120b`）远弱于元/反馈代理（Claude Sonnet 4.6）且基线偏弱，Lilian Weng 将其评为「方向有趣但证据尚属初步」。

## 4. 论文产出不等于科学发现：长程基准反超与通往 RSI 的七大瓶颈

终章中，Lilian Weng 给出冷静诊断：**能写出像模像样的论文，远不等于完成科学发现**[^5]。**Trehan & Chopra（2026）**在世界模型、多智能体 RL 与 AI 安全三领域各给 45–50 篇种子论文做极简自主科研，专家仅挑出 **4 个**构想跑全流程，最终仅 **1 篇**成文，暴露出六大失灵：依赖陈旧训练默认库、遇难即「实现漂移」回退简陋方案、长程记忆衰退、面对噪声强行报喜的**过度乐观**（呼应 Bubeck et al. 2025「p-hacking 与数值胶带」）、缺乏领域隐性直觉，以及**薄弱的科学品位**。

附录六大基准进一步印证现实落差：**PaperBench**（20 篇 ICML 论文、8,316 条细则）上 Claude 3.5 Sonnet 约 **21%**，未胜过 ML 博士；**CORE-Bench** 最难档仅 **21%**；**MLE-bench**（75 场 Kaggle 赛）最佳仅 **16.9%** 达铜牌；而 **RE-Bench**（7 项 ML 研发环境、≤8 张 H100、61 位专家 71 次尝试）更是划出鲜明交叉线：**2 小时预算内最佳 AI 得分是人类的 4 倍，但拉长到 8 小时与 32 小时后，人类专家凭借更高长程回报率全面反超**[^6]。

<figure>
<img src="assets/fig-3.svg" alt="通往完全 RSI 的现实边界：RE-Bench 长程反超曲线与七大结构性瓶颈">
<figcaption>图 6：左为 RE-Bench 随时间预算拉长出现的 AI/人类收益交叉及附录基准现状；右为 Lilian Weng 总结的通往完全 RSI 的七大结构性瓶颈与「人类上移抽象层」的架构定位。</figcaption>
</figure>

面向完全 RSI，Lilian Weng 归纳出**七大结构性瓶颈**：① **弱且模糊的评估器**（科研品位与新颖性难量化）；② **上下文与记忆生命周期**（类比人类终生记忆，上下文工程终应内化为智力核心而非停留在软件层）；③ **负结果缺失**（语料偏重成功，Harness 需留存失败以剪枝搜索空间）；④ **多样性坍塌**（进化与 RL 过早收敛局部高分）；⑤ **奖励作弊**（验证器、权限控制与轨迹审计必须外置）；⑥ **长期成功盲区**（沙盒 RLVR 难衡量百人协作仓库的架构债、兼容性与长期维护成本）；⑦ **人类角色的再定位**——

> “人类应当沿着技术栈向更高抽象层迁移，而不是被移出循环——这意味着人类要在恰当的时机、恰当的抽象层提供监督……毕竟，我们构建技术是为了更美好的人类未来，而不是反过来。”
> —— Lilian Weng，《Harness Engineering for Self-Improvement》· Future Challenges 节

## 原文还深入探讨了

除上述主线外，原文还在细节与附录中给出了 **Coding Agent 八大类工具原语表**（含 `apply_patch`、`lsp`、`MCP/Skills`、`CronCreate`、`spawn_agent` 等）、**MCE 双层优化与标准工具集 $\mathcal{T}$ 形式化定义**、**AlphaEvolve 消融验证**及 **ThetaEvolve / DemoEvolve / Hyperagents / Continual Harness** 最新支脉，并在附录系统盘点了 **PaperBench、CORE-Bench、ScienceAgentBench、RE-Bench、MLE-bench 与 KernelBench** 六大评测基准。完整细节与推导见 [[tab:transcript|精编全文]]。

---

*来源：Lilian Weng，《Harness Engineering for Self-Improvement》，Lil'Log（2026-07-04），https://lilianweng.github.io/posts/2026-07-04-harness/。*

[^1]: 原文导言：追溯 I. J. Good（1965）与 Eliezer Yudkowsky（2008）的 RSI 定义，界定部署系统与 Harness 的内涵，并注明自博弈、合成数据与持续学习等支脉（Yuan et al. 2024; Chen et al. 2024; Zhao et al. 2025; Choi et al. 2026）不在本文主线之内。
[^2]: 原文 Harness Design Patterns 节：提出 Harness 与操作系统的类比，详述工作流自动化（Karpathy `autoresearch`、OpenAI Codex 循环）、文件系统持久记忆与子代理后台进程三大模式，并讨论 Harness 层与核心智力的协同演进。
[^3]: 原文 Harness Optimization（Context Engineering 与 Workflow Design 节）：勾勒提示词→上下文→工作流→Harness 代码→优化器代码的五级跃迁，详述 ACE、MCE 双层优化、Meta-Harness、The AI Scientist、ScientistOne、Autodata、ADAS 与 AFlow（MCTS）。
[^4]: 原文 Self-Improving Harness、Evolutionary Search 与 Joint Optimization with Model Weights 节：梳理 STOP 弱模型退化教训、Lin et al.（2026）能力解耦、Self-Harness 零回归验证、AHE 三柱可观测性与只读边界、Promptbreeder/GEPA/AlphaEvolve/ShinkaEvolve/DGM/Hyperagents 以及 SIA 与 Continual Harness。
[^5]: 原文 Future Challenges 节：引用 Trehan & Chopra（2026）六大自主科研失灵模式及 Bubeck et al.（2025）“p-hacking and eureka-ing”观察，系统阐述通往完全 RSI 的七大结构性瓶颈与人类上移抽象层的核心判断。
[^6]: 原文 Appendix: Some useful benchmarks 节：完整汇总 PaperBench、CORE-Bench、ScienceAgentBench、RE-Bench、MLE-bench 与 KernelBench 六大评测基准的任务规模、指标与基线成绩。
