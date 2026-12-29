# 人物与术语

## 关键人物与机构

| 人物 / 机构 | 身份背景 | 本期角色 |
| :--- | :--- | :--- |
| **苏煜（Yu Su）** | 俄亥俄州立大学（OSU）计算机系教授、OSU NLP Group 创始人、2025 年斯隆研究奖得主；清华计算机本科（湖南高考前十），2025 年赴硅谷创立 Neocognition | 本期受访嘉宾，长期见证并参与从语义解析到 Language Agent 的演进，代表作含 Mind2Web、SeeAct、UGround、MMMU，系统拆解 Agent 技术史、OpenClaw 时刻与持续学习 |
| **张小珺** | 《张小珺 Jùn｜商业访谈录》（语言即世界工作室）主理人兼主持人 | 本期主持人，继数据与世界模型专题后推出“Agent 的综述”，层层追问技术演化、Coding 边界、中美温差、创业融资与社会辐射 |
| **Neocognition** | 苏煜于 2025 年七八月在硅谷创立的 Agent Research Lab，名字取自大脑新皮层（Neocortex）；2026 年 3 月完成 4,000 万美元种子轮 | 核心押注“以广义世界模型实现专业化持续学习”，探索如何把通用 Agent 通过真实部署转化为各领域专家级 Agent |
| **Stuart Russell & Peter Norvig** | AI 领域殿堂级学者，1995 年首版经典教材《*Artificial Intelligence: A Modern Approach*》（AIMA）作者 | 苏煜的 AI 启蒙教材作者；Stuart Russell 曾亲口向其强调，AIMA 本质是一本讲 Intelligent Agent 的书，第一章就在定义 Agent |
| **Luke Zettlemoyer & Percy Liang** | 分别为华盛顿大学教授（在 Meta 领导 RoBERTa、在 AI2 做出启发 GPT 的 ELMo，并领衔 Toolformer）与斯坦福教授（原声作 Percedale） | 苏煜列举的“语义解析出身却深刻影响 LLM 与 Agent 时代”的代表学者，同脉络还包括港大 Tao Yu 与 OSU 孙欢老师 |
| **姚顺宇（Shunyu Yao）& Diyi Yang** | 前沿 Agent 研究者（ReAct 作者）与斯坦福学者 | 2024 年与苏煜、Tao Yu 共同主讲专门 tutorial，系统定义“Language Agent”及其脚手架范式 |
| **Dario Amodei / Anthropic** | Anthropic CEO 及其前沿 AI 实验室，推出 Claude Computer Use、Claude Code、Opus 4.5 等产品 | 苏煜高度认可 Dario 对 Coding 作为数字世界底层织物的精准把握，并指出 Anthropic 凭借生产力与编码产品正为全行业“打样” |
| **OpenClaw** | 2025 年 11 月诞生、2026 年 2 月爆火的开源个人 Agent 项目 | 苏煜将其历史意义对标 ChatGPT Moment，认为其通过 IM 交互、24 小时常驻与开源全权“YOLO”引爆了高度自动化个人 Agent 范式 |
| **Eric Schmidt / 黄仁勋** | 分别为 Google 前 CEO 与英伟达 CEO | 节目援引 Eric Schmidt 关于中国应用层行动极快的洞察，以及黄仁勋在 OpenClaw 爆火后提出的“每家企业都要有 Claw Strategy” |
| **xAI（Macrohard）& Project Prometheus** | 马斯克旗下 xAI 针对软件知识工作设立的团队（原声作 MicroHard）与贝佐斯出任联席 CEO 的低调新公司（融资约 60–70 亿美元） | 苏煜点名的两大异类豪赌：前者或仿 Tesla FSD 走纯视觉端到端小模型，后者将 Computer Use Agent 切入制造、物流与基建 |
| **字节跳动 & 智谱（唐杰）** | 国内前沿多模态与 Agent 布局代表，产品涵盖 UI-TARS、豆包手机（点名秦宇佳团队）与 AutoGLM | 苏煜肯定国内团队的早期探索，并回顾 2023 年夏赴清华讲完 Mind2Web 后与唐杰团队合作推出早期基准 AgentBench 的渊源 |
| **Chris Manning & Terence Deacon** | 分别为斯坦福 NLP 泰斗与《*The Symbolic Species*》作者 | 苏煜用以论证“语言与符号和人脑协同演化、缔造人类文明”的学术坐标，回应关于世界模型是否需要语言的争论 |
| **Jeff Hawkins & Max Bennett** | 分别为《*A Thousand Brains*（千脑智能）》与《*A Brief History of Intelligence*》作者 | 苏煜快问快答力推的两本必读书作者：前者以 15 万皮质柱世界模型启发 Neocognition，后者直接启发其论文 *LLMs in the Imaginarium* |

## 核心技术与概念

| 术语 | 通俗解释 |
| :--- | :--- |
| **Agent 三要素** | 苏煜给出的第一性定义：① 有边界的实体（Entity）；② 置于特定环境（Environment）中运行；③ 开展有目的性的活动（Goal-directed activities） |
| **广义 Memory × 广义 Autonomy** | 衡量一切智能体（含人类）的一体两面框架：广义 Memory 涵盖语义、日常与过程性知识压缩；广义 Autonomy 涵盖感知、推理、决策与行动，Memory 是 Autonomy 的根基 |
| **Logical / Neural / Language Agent** | Agent 六十年三代谱系：逻辑派受困知识获取瓶颈；神经 Deep RL 做深却算力固定、样本效率低，语义解析做广却缺强先验；语言派以 LLM 为脚手架引爆压缩演进 |
| **语言脚手架（Language as Scaffold）** | 苏煜定义 Language Agent 的核心机制：语言（含编程语言与图表）贯穿感知、弹性推理、工具行动与知识压缩，既是人类文明加速器，也是 AI 演化引擎 |
| **弹性自适应推理（Adaptive Computing）** | 借由 Chain-of-Thought，模型面对复杂任务可多生成 token（每次生成即一次 forward pass），打破传统神经网络“单次前向传播固定算力”的限制 |
| **Mind2Web / SeeAct / UGround** | 苏煜组三大里程碑：Mind2Web（2022–2023）为首个 LLM 通用网页 Agent；SeeAct（2023）开启多模态视觉网页 Agent；UGround（2024）确立“视觉感知 + 像素动作”拟人用电脑范式 |
| **Universal Digital Agent（边界消弭）** | Web、Desktop、Mobile 与 GUI、CLI、API 划分正迅速瓦解，在 Coding 底层织物主导下汇聚为能在数字世界完成一切任务的通用数字智能体 |
| **OpenClaw Moment** | 媲美 ChatGPT Moment 的交互范式拐点：底层能力已就绪，凭借即时通讯入口、24 小时常驻环境与开源无锁权限（YOLO），引爆大众与企业对个人 Agent 的认知重塑 |
| **SaaSpocalypse（软件末日论）** | 市场对 Agent 冲击传统软件估值逻辑的概括；苏煜认为软件不会被全部重写，但利润率被剧烈压缩，正被迫从卖 Tool（工具）转型为交付结果的 Labor（AI 员工市场） |
| **广义世界模型（Generalized World Model）** | 超越视频预测或 3D 重建的更宽广概念：对特定公司/岗位“小世界”的综合建模，包含显性与隐性组织架构、软件因果、工作流与人际心智模型（Theory of Mind） |
| **专业化持续学习（Continual Learning）** | 苏煜认为 Memory、Self-learning、World Model 与 Specialization 本质一体——通过真实部署持续学习小世界模型，使 Agent 从 60%–70% 试探跃升至接近 100% 可靠的老师傅 |
| **非参数化学习（Non-parametric Learning）** | 不改动模型权重，而是通过 `SOUL.md`、`SKILL.md` 等外部文档乃至 **MetaHarness / AutoHarness** 自动改写框架来实现学习；有价值但单独存在天花板 |
| **新皮层与皮质柱（Neocortex / Cortical Column）** | 新皮层占人脑约 70%，由约 15 万个结构高度相似的皮质柱重复构成；《千脑智能》假说认为每个皮质柱都在学习广义世界模型，是 Neocognition 命名与技术灵感的源头 |
| **构念效度 / 生态效度（Construct / Ecological Validity）** | 苏煜设计 MMMU、Mind2Web 等高影响力基准的核心信条：评测所衡量的能力必须与 AI 产生真实世界价值的目标高度正相关，GPT-5.4 采纳的 20 余个基准中有 3 个出自其组 |
| **GUI 永不消亡论** | 针对“CLI / MCP 将取代 GUI”的反驳：人类大脑天生视觉驱动且需 GUI 校验审计，99% 存量软件 GUI 编码了业务逻辑与 2D 信息密度，且社会经济惯性（如银行仍在跑 COBOL）决定其不可取代 |
| **前沿能力民主化（Democratization）** | 面对 Agent 触发大规模知识工作失业的隐忧，苏煜呼吁大幅降低专家级 Agent 构建门槛，让拥有独特洞察的普通人都能把想法变成工具，防止红利被少数巨头垄断 |
