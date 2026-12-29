# 人物与术语

## 关键人物与机构

| 人物 / 机构 / 产品 | 身份背景 | 本期角色 |
| :--- | :--- | :--- |
| **Varun Mohan** | 长期深耕开发者工具构建，现于 Google DeepMind 担任 **Google Antigravity** 负责人 | 本期专访核心受访人，分享自用 Antigravity 的元自举实践、多模型编排架构、可验证代码库方法论与十万 Googler 实战经验 |
| **Google DeepMind** | Google 旗下核心前沿人工智能研究与工程机构 | Google Antigravity 与 Gemini 4 系列模型所属研发组织 |
| **Google Antigravity** | Google DeepMind 打造的智能体优先（agent-first）软件工程平台，提供桌面应用、CLI 与 IDE 扩展三大统一入口 | 全文核心载体，集成 Gemini 4 三模型、Orchestrator、`/swarm`、Remote Agents 与 Plugin Marketplace |
| **News from Google Team** | Google 官方博客（blog.google）编辑与新闻发布团队 | 本篇官方专访的采编与发布方（2026 年 11 月 30 日发布） |
| **100,000+ Googlers（内部工程试金石）** | 每天在海量生产代码库上使用 Antigravity 与 Gemini 4 进行实际构建的 Google 内部工程师群体 | Antigravity 最核心的实战验证场，通过 5 周多包迁移与跨子系统排障测试直接塑形了 Swarm UI、双向重规划与思考层级控制 |
| **Gemini 4 Carbon** | Gemini 4 家族中定位最重度推理与深度校验的前沿模型 | 在 Orchestrator 中负责架构测绘、方案规划与遇阻回切重规划；在 `/swarm` 中领衔架构设计与 Diff 校验 |
| **Gemini 4 Neon** | Gemini 4 家族中面向广泛代码库的日常主力模型（everyday workhorse） | 覆盖日常广谱仓库开发任务的核心均衡型主力模型 |
| **Gemini 4 Hydrogen** | Gemini 4 家族中主打高速代码执行、支持 **4 档可调思考层级** 的模型 | 在 Orchestrator 中承接写代码、更新依赖包与跑测试；在 `/swarm` 中以高速吞吐并行常规编辑 |
| **Antigravity Plugin Marketplace** | Antigravity 内置的跨工具链扩展与插件生态市场 | 连通 **50 多种开发者工具、云服务与 MCP 服务器**，让智能体直接跨栈拉取实时上下文 |
| **Terminal-Bench 4.0** | 面向终端与软件工程长程任务的公开评测基准 | 原文披露 Orchestrator 量化性能的核心基准：成功率逼近纯 Carbon，任务完成快 **19%**，配额省 **24%** |

## 核心技术与概念

| 术语 | 通俗解释 |
| :--- | :--- |
| **Orchestrator（任务内动态编排器）** | Antigravity 的单任务多模型调度机制：在一次长程任务内部动态切换 Carbon（规划/校验）与 Hydrogen（快速编码/改包/跑测），打破首轮静态路由的锁定局限。 |
| **静态模型路由器（Static Model Router）** | 许多工具采用的捷径方案：仅在用户提示第 1 轮（turn one）猜测任务难度并把整场会话锁死在单一模型上；一旦长任务中途浮现新依赖导致复杂度跃升，该机制就会失灵。 |
| **双向重规划（Bidirectional Re-planning）** | Orchestrator 经十万级日常开发反馈打磨出的核心能力：不仅支持 Carbon 向 Hydrogen 下发计划执行，当 Hydrogen 遭遇意外阻滞时，Carbon 会主动重新切入修正架构方案后再交回执行。 |
| **四档可调思考层级（Adjustable Thinking Levels）** | Gemini 4 Hydrogen 提供的细粒度推理深度控制选项（granular thinking-level controls），允许按步骤复杂度灵活平衡执行速度与思考深度。 |
| **`/swarm`（隔离并行多智能体指令）** | 当任务超出单次会话容量（如横跨数十个文件的大规模迁移或跨子系统根因排查）时，调度一支多智能体团队并行协作的指令体系。 |
| **隔离工作区（Isolated Workspaces）** | `/swarm` 为每个并行执行智能体分配的独立沙箱作业环境，确保多路并发代码修改在执行期间互不干扰、永不碰撞。 |
| **校验智能体（Verifier Agents）** | `/swarm` 中与编辑智能体职责分离的独立把关角色，通常可由 Carbon 担任，负责运行测试套件并主动质询每一处代码 Diff，守住交付质量。 |
| **Swarm UI（白盒多智能体控制面）** | 源自 Google 内部 5 周实战“拒绝黑盒”诉求而内置的可观测干预界面，由**实时留言板（live message board）**、**智能体名册（agent roster）**与**交互式轨迹图（interactive trajectory graph）**三部分组成，支持随时检视并引导任一智能体。 |
| **Remote Agents（远程智能体）** | 独立运行在**云端虚拟机（cloud VMs）**中的异步智能体：工程师发起重构或功能构建后即可离开电脑，通过手机或桌面浏览器异步追踪进展，回来直接验收测试已通过的待审 PR。 |
| **执行框架与自举插桩（Agent Harness & Self-Instrumentation）** | Harness 是包裹在大模型之外的上下文、工具、调度与验证系统；Antigravity 团队通过插桩使平台能够运行并监控自身，实现用 Antigravity 直接迭代其自身 harness 与产品体验的元闭环。 |
| **模型上下文协议（MCP Servers）** | 连接编程智能体与外部研发工具、云服务及数据源的标准化协议接口；Antigravity 插件市场已打通 50+ 工具、云服务与 MCP 服务器。 |
| **任务级思考（Task-Level Thinking）** | 相比早期工具局限在单文件内逐行补全（line by line）并由人工缝合步骤，自主智能体时代工程师将心智上移至整块跨仓库目标的拆解、托管与结果评审。 |
| **可验证代码库与工程卫生（Verifiable Codebases & Hygiene）** | 从“面向人类工程手感（human ergonomics）”转向“面向智能体自纠反馈闭环”的仓库设计理念，核心包含快且确定性的测试、干净的编译与 Lint 信号、隔离测试环境以及清晰仓库上下文，避免 45 分钟慢测试或脆弱本地环境阻断自纠。 |
| **可复用技能与活规范（Reusable Skills & Living Specs）** | 沉淀在代码仓库内部的结构化上下文资产：前者封装常见工程操作范式，后者持续随系统演进同步最新设计约束，助力智能体在人审 Diff 前自主捕获回归。 |
| **生产仓隐式契约与欠定义需求（Implicit Contracts & Underspecified Requirements）** | 区分真实生产代码库与孤立评测基准的核心特征——真实仓库充满当前 Diff 之外的隐含接口约定、跨服务依赖、规模化性能权衡以及需要主动识别并澄清的模糊需求。 |
| **大胆提示心法（Prompting Very Ambitiously）** | Varun Mohan 给智能体优先工具初试者的经验法则：不要只派发零碎小任务，而应围绕大型组件并配以清晰验证手段去尝试“直觉认为智能体不可能完成的事”，借此快速摸清模型能力边界。 |
