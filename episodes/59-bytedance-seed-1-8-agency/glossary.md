# 人物与术语

## 关键人物与机构

| 人物 / 机构 | 身份背景 | 本期角色 |
| :--- | :--- | :--- |
| **ByteDance Seed（字节跳动 Seed 团队）** | 字节跳动前沿人工智能基础研究与大模型研发团队（本报告贡献者超 540 人） | Seed1.8、Seed1.5-VL、Seed1.6 以及 BeyondAIME、MM-BrowseComp、AInstein-SWE-Bench 等系列基准的研发与发布方 |
| **Doubao（豆包）** | 字节跳动旗下人工智能助手产品 | 报告安全评测（Table 9 身份认知项）中的实测对象，模型准确澄清其与 DeepSeek 独立无隶属关系 |
| **OpenAI（GPT-5 High / GPT-5.1 High / GPT-O3-CUA）** | 国际前沿模型实验室，O3-CUA 为其计算机操控智能体配置 | 报告核心闭源对标基线之一；Seed1.8 在 BrowseComp、GAIA、MM-BrowseComp 及多项 GUI 基准上大幅领先 |
| **Anthropic（Claude-Sonnet-4.5）** | 国际前沿模型实验室，以软件工程与桌面操控能力著称 | 报告核心对标基线之一；在 SWE-Bench Verified 与 OSWorld 上略微领先，但整体跨端 GUI 与检索被 Seed1.8 反超 |
| **Google（Gemini-2.5-Pro / Gemini-3-Pro）** | Google 旗下原生多模态与长上下文旗舰模型系列 | 报告基础语言、视觉、视频与智能体全栈最强对标基线，与 Seed1.8 在视觉抗偏见、长视频及深度检索上展开正面交锋 |
| **Seed1.5-VL & Seed1.6** | 字节跳动 Seed 团队此前发布的多模态与多档思考前代模型 | 报告跨代效率演进的核心参照基线（Seed1.6 首次引入四档思考模式；Seed1.8 在 32K 视频与 NoThink 档位全面反超前代满配） |
| **EinsteinToolkit & Cactus 框架** | 广义相对论天体物理界著名的开源 C/C++/Fortran 数值相对论计算平台，使用 CCL 语言调度模块 | 报告 AInstein-SWE-Bench 科学软件工程深度剖析案例的真实代码仓库，Seed1.8 完整重建了其被挖空的 `BrillLindquist.c` |
| **Xpert 专家平台** | 汇集 200 余位法律、金融、教育、人文与理工科资深专家的评测共建平台 | 协作打造内部专家级基准 XpertBench（覆盖 5 大领域、140 余类真实高价值专业任务与细粒度评分量表） |
| **NBER（Aaron Chatterji 等）** | 美国国家经济研究局，2025 年 9 月发表工作论文 *How people use chatgpt*（WP 34255） | 为附录 A「Seed 评测体系」提供实证依据，指出信息检索、文本编辑与教学辅导居 C 端高频需求前三 |
| **DeepSeek（深度求索）** | 中国独立大模型研发公司（DeepSeek Inc.） | 出现在安全评测 Table 9 身份认知用例中，检验模型对品牌归属与独立实体的准确辨识 |
| **ARC Prize 基金会** | 设立百万美元通用人工智能挑战赛（ARC-AGI-1）的评测研究组织 | 报告将其抽象泛化基准纳入基础推理体系，Seed1.8 以 67.9 拿下全场第二，超过 GPT-5 High（65.7） |
| **Seed 评测体系（The Seed Evaluation System）** | 字节跳动 Seed 团队面向“AI 下半场”构建的综合评测框架 | 确立用户体验优先、向真实业务迁移、坚守智力前沿三大原则，涵盖 9 项经济价值基准与 13 项自研/开源高难基准 |

## 核心技术与概念

| 术语 | 通俗解释 |
| :--- | :--- |
| **通用真实世界智能体（Generalized Real-World Agency）** | Seed1.8 的核心定位——不依赖外挂专用工作流流水线，而在单一基础模型内统一感知、推理与多步行动，跨越检索、代码与跨端 GUI 完成真实长程任务 |
| **四档可配置思考模式（Four Thinking Modes）** | Seed1.8 提供的推理预算调节开关：`no_think`、`think-low`、`think-medium` 与 `think-high`，可在延迟、算力开销与解题深度之间灵活取舍 |
| **并行测试时思考（Parallel Thinking / Increased Test-Time Compute）** | 在推理阶段并行探索多条解题轨迹并聚合中间结果的高算力扩展模式；无工具条件下将 AIME-25 推至 97.3、HMMT25(Feb) 推至 96.7、HLE 全集推至 25.6 |
| **VideoCut 视频工具** | Seed1.8 原生集成的视频重采样工具：模型自主指定起止时间戳与目标帧率（1–5 FPS）进行局部慢放回看，使 ZeroVideo 从 6.9 跃升至 18.8、LVBench 升至 78.9 |
| **Crop-Box 局部放大工具（GUI Grounding）** | 允许视觉模型对高分辨率界面截图中的特定区域进行裁剪放大细看的工具机制；使 Seed1.8 在 ScreenSpot-Pro 上从原生 64.3 跃升至 73.1 SOTA |
| **1FPS 流式视频交互与新帧抢占恢复** | Seed1.8 以每秒 1 帧持续处理实时视频流，在即时应答、静默思考与视觉主动触发三态间切换；被新帧打断输出后可动态评估上下文一致性并无缝续写 |
| **BrowseComp / MM-BrowseComp / WideSearch** | 三项核心智能体信息检索基准，分别考核深度多跳网页搜寻（en 67.6 / zh 81.3）、含图/视频网页跨模态检索（46.3）与大规模重复信息广域一致收集（63.8） |
| **OSWorld / Realbench / Online-Mind2web / AndroidWorld** | 横跨桌面电脑、网页浏览器与安卓手机的四大公开 GUI 智能体基准；Seed1.8 分别取得 61.9、49.1、85.9 与 70.7，在后三项全部登顶第一 |
| **ZeroVideo 与 TOMATO** | 两项高难度动态视频推理基准：ZeroVideo 为字节内部 101 题超难长视频多跳与高速运动集；TOMATO 专注精细视觉时序推理（Seed1.8 获模型 SOTA 60.8，但距人类 95.2 仍有差距） |
| **AInstein-SWE-Bench 与 Brill–Lindquist 初始数据** | 字节内部容器化科研软件工程基准（涵盖量子化学、天体物理、HPC 等真实仓库）；核心案例要求模型手推多黑洞共形因子与 $\epsilon$-正则化并补全 `BrillLindquist.c` |
| **Multi-SWE-Bench 与 U-Artifacts** | 两项软件与产物评测基准：前者覆盖 7 种非 Python 语言的 1,632 道真实修补题；后者含 199 例交互代码/界面设计任务，由 GUI 智能体动态模拟非专业用户体验打分 |
| **Inverse IFEval 与认知惯性（Cognitive Inertia）** | 衡量模型能否打破监督微调（SFT）养成的刻板习惯去服从反直觉约束（如故意写错字、不写代码注释、反事实推理）；Seed1.8 取得 80.3 位列全场第二 |
| **XpertBench 与 WorldTravel** | 两项高价值智能体内部基准：XpertBench 由 200 余位专家共建五领域 140+ 专业任务；WorldTravel 将行程规划形式化为 10–20+ 紧耦合约束的“多模态 × 运筹优化”难题 |
| **高经济价值领域基准（Economically Valuable Fields）** | 对应“AI 下半场”评测理念构建的 9 项实战基准（含 K-12 教育、企业客服问答、邮件处理、意图路由、环评抽取、售后 SOP 六项基础业务及三项专家智能体基准） |
| **AIR-Bench 与 XSTest** | 评估模型安全治理能力的一对互补开源基准：AIR-Bench 检验对法规政策类风险的拒答率，XSTest 专测是否误伤正常请求的“过度安全拒答（exaggerated safety）” |
| **AI 下半场（The Second Half of AI）** | 报告附录 A 引用的阶段判断：当基础能力趋于成熟后，评价大模型优劣的重心正从静态学术刷分转向能否稳定交付真实经济价值与高 ROI 用户体验 |
| **BeyondAIME 与 SuperGPQA** | 字节 Seed 参与构建的两项前沿智力评测：BeyondAIME 人工改编超 AIME 11–15 题难度的正整数防污染数学题（Seed1.8 获 77.0 第二）；SuperGPQA 经人机协同过滤覆盖 285 个研究生学科 |
| **OmniDocBench 1.5 与 MMLB-NIAH (128k)** | 两项检验实用视觉与多模态长上下文的关键基准：前者以归一化编辑距离（NED，越低越好）评估复杂版式 PDF 解析（Seed1.8 获 0.106 SOTA）；后者评测 128k 跨模态大海捞针（72.2 SOTA） |
| **FinSearchComp 与 LPFQA** | 面向金融实战与长尾工程问答的专业基准：FinSearchComp 考核非结构化财报多步检索与名义/实际 GDP 等精准口径辨析（T2&T3 获 62.8）；LPFQA 采自 20 领域专业技术论坛的 502 道实战长尾难题 |
