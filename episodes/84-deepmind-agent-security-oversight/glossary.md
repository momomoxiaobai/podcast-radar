# 人物与术语

## 关键人物与机构

| 实体 / 人物 | 身份与定位 | 本期核心角色 |
| :--- | :--- | :--- |
| **Google DeepMind** | 谷歌旗下核心前沿人工智能研究实验室 | 本次内置「实时安全监督智能体」与配套技术白皮书的研发与发布主体，负责在 AI Control Roadmap 指引下推进智能体纵深安全防御 |
| **Pushmeet Kohli** | Google DeepMind 安全与科研领军者（本文作者） | 联名撰写本篇技术博文，并作为项目发起人与顾问（sponsor and advisor）推动实时安全监督智能体从研究走向内部与产品规模化落地 |
| **Raluca Ada Popa** | 本文联名作者，系统安全研究领军学者 | 联名撰写本篇技术博文，并共同担任本项目发起人与顾问，参与指导融合经典安全规则、生态工具与选择性 AI 推理的混合执行期架构 |
| **Four Flynn** | 本项目共同发起人与顾问 | 与 Pushmeet Kohli、Raluca Ada Popa 共同为安全监督智能体项目提供顶层资助与顾问指导 |
| **Laurent Simon、Krishnamurthy (Dj) Dvijotham、Kamalika Chaudhuri** | 项目三位联合牵头人（Co-Leads） | 共同统筹领导安全监督智能体的核心研究、端到端对抗评测设计与工程落地路线 |
| **核心安全监督智能体研发团队（7 人）** | Niklas Lauffer、Shuo Li、Julien Piet、Mayank Rathee、Francesco Pinto、Pramod Kaushik Mudrakarta、Ruben Brunk | 承担实时安全监督智能体核心引擎研发、规则与选择性 AI 协同架构搭建及端到端安全测试的一线核心研发阵容 |
| **关键贡献者与产品工程伙伴（8 人）** | 关键贡献者：Jen Ozmen、Lesly Miculicich、Long T Le、Patrick Kon；产品与工程伙伴：Michael Li、Rahul Sridhar、Nihal Balani、Youssef Khalil | 分别在关键技术模块研发以及向谷歌内部工作流、Google Antigravity 与 Gemini 应用的工程集成灰度中提供核心支持 |
| **Gray Swan AI** | 外部独立 AI 安全红队与评测机构 | 承担第三方独立评估：在基于 Gemini 3.8 Flash 的智能体上验证叠加安全监督智能体后，成功提示词注入攻击比仅靠既有防护减少近 3 倍 |
| **Google Antigravity（Auto 模式）** | 谷歌面向开发者的智能体开发环境 | 本次安全监督智能体面向个人用户的首批外部灰度落地阵地之一，率先覆盖 Auto 模式下运行命令与访问网页链接两类关键高危动作 |
| **Gemini App 与 Gemini 3.8 Flash** | 谷歌核心 AI 消费级应用与前沿高效模型 | Gemini 应用代码执行功能成为首批外部灰度落地场景；Gemini 3.8 Flash 则作为 Gray Swan AI 第三方安全评测中的基准智能体模型 |
| **Open Source Insights** | 谷歌持续更新的开源安全生态与依赖情报工具 | 在安全监督智能体执行前核查链路中按需实时调用，用于在已知恶意代码或恶意开源组件真正运行之前将其精准阻断 |

## 核心技术与概念

| 术语 | 通俗解释 |
| :--- | :--- |
| **实时安全监督智能体（Security Oversight Agent）** | Google DeepMind 推出的内置执行期主动防御机制，与既有模型级和系统级防护协同工作，在自主智能体执行命令、访问链接或操作文件之前实时拦截与治理高风险行为 |
| **执行期主动防御（Execution-Time Active Defense）** | 区别于传统只核查输入提示词与输出文本的被动过滤，直接切入多步工作流中每个真实工具动作的「执行前瞬间（before it acts）」，对动作意图与风险进行主动审查与处置 |
| **间接提示词注入（Indirect Prompt Injection）** | 攻击者将恶意指令隐藏在智能体日常接触的普通外部载体（如网页、文档或代码仓库）中，诱骗智能体滥用自身合法权限，进而窃取敏感数据或执行未经授权的代码 |
| **选择性 AI 调用（Selective AI Invocation）** | 本次架构的核心技术突破：不把端到端裁决全权交给单一 AI 监控器，而是仅在面对开放模糊的定向子任务时按需唤醒 AI 推理，兼顾语义灵活度与系统稳健性 |
| **代码主导安全判定（Code-First Security Decisioning）** | 将绝大多数安全决策留在确定性规则代码中完成，避免纯概率模型波动，从架构根源上让决策更可靠（more reliable）且更难被攻击者绕过（harder to evade） |
| **独立单体式 AI 监控器（Standalone / Monolithic AI Monitor）** | 用单个大模型端到端审核所有智能体行为的纯 AI 防御方案；虽具灵活推理能力，但易犯错、在长任务中易丢失上下文，且自身同样会被隐藏指令欺骗误导 |
| **静态 / 固定安全规则（Static / Fixed Security Rules）** | 传统基于硬编码条件与固定策略表的安全校验；处理边界清晰的风险时明确可靠，但在面对自主智能体的开放式多步任务与复杂动作时力不从心 |
| **会话级数据与文件溯源（Session-Level Provenance）** | 在同一工作会话内持续追踪文件与外部数据的真实来源轨迹，专门用于识破把恶意载荷拆分隐藏在多个连续步骤中的链式潜伏攻击 |
| **三级动作处置分流（Three-Tier Action Governance）** | 监督智能体面向真实工作流的精细化处置机制：常规工作静默放行（内部实测近 99% 无打断）、已检出威胁自动阻断、高风险动作暂停等待人工审批或直接中止 |
| **日常误操作防呆护栏（Everyday Mistake Guardrails）** | 除拦截恶意黑客攻击外，执行前校验同样能兜底高频人机协作中的非恶意高破坏失误，例如意外删除项目文件、删除未保存工作或运行难以撤销的命令 |
| **多智能体协同自动化红队（Automated Multi-Agent Red-Teaming）** | 基于 DeepMind 近期红队研究的自动化攻防评估方法，由多组 AI 智能体协作构造隐蔽的间接提示词注入攻击；引入安全监督智能体后，此类成功攻击直接减半 |
| **外部开源攻击框架直击测试** | 使用外部开源对抗攻击框架驱动对抗智能体直接打击防御系统自身的鲁棒性测试；该混合架构的攻击穿透频率仅为纯 AI 监控器的四分之一（低 4 倍） |
| **AI Control Roadmap 与纵深防御栈（Defense-in-Depth）** | 谷歌系统化推进智能体安全控制的顶层路线图，整合模型级防护、多层 AI 监控、隔离与沙箱、数据防泄漏策略（DLP）以及身份与访问控制五大防线，按各产品架构量身协同 |
| **数据防泄漏（DLP）与沙箱隔离（Sandboxing）** | 纵深防御栈中的外围系统级安全层：沙箱通过运行环境隔离限制异常动作的爆炸半径，DLP 则从策略层防止敏感数据被外发至陌生外部站点 |
