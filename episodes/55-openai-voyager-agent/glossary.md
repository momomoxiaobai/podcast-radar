# 人物与术语

## 关键人物与机构

| 人物 / 机构 | 身份背景 | 本期角色 |
| :--- | :--- | :--- |
| **OpenAI** | 国际前沿人工智能研究实验室与产品公司 | OpenAI Voyager 计划发起方与首发前沿模型 GPT-Ada、开源 JS 引擎 `jillclimb` 的研发与发布方 |
| **Ada Lovelace** | 19 世纪英国数学家（文中附 Margaret Sarah Carpenter 于 1836 年所绘肖像） | GPT-Ada 的命名致敬对象；她曾预言用于算术的机器终有一天也能谱曲，象征模型跨界探索精神 |
| **Alex Starr（AMD）** | AMD 应用 AI 领域企业院士（Corporate Fellow Applied AI） | Voyager 首批芯片设计合作证言方，称 GPT-Ada 在复杂硅片设计上实现前代不可能的任务，AI 驱动芯片设计拐点提前到来 |
| **Tom Pritchard（Shopify）** | Shopify 资深工程师（Staff Engineer） | 连续两周实测 GPT-Ada 攻坚最难工程问题，称其为所见最大代际跳跃，两小时进度超越前代模型数天 |
| **Axultan Alimkulov（Higgsfield）** | AI 影视与创意平台 Higgsfield 产品负责人 | 指出 GPT-Ada 是首个让创作者变得「更有野心」的模型，单名导演即可统筹 3D 建模、仿真、灯光与合成；Higgsfield 亦发布代码生视频基准 Arena 1.0 |
| **Daniel Vogel（Epic Games）** | Epic Games 首席运营官（COO） | 评价与 GPT-Ada 共事带来「先缓慢、后骤变」的游戏开发变革，极大拓展团队可实际验证的创意数量 |
| **Davide Asnaghi（Diode Computers）** | 硬件电路 AI 初创公司 Diode Computers 首席执行官 | 肯定 GPT-Ada 在高速混合信号与强功耗约束 PCB 布局布线中的速度与 token 效率；旗下 PCB Gym 基准中 GPT-Ada 以 62.6 分翻倍领先竞品 |
| **SemiAnalysis** | 知名半导体与 AI 算力基础设施独立研究机构 | 主导芯片设计基准 GDPx（GPT-Ada 得 37.1%），并独立验证 GPT-Ada 在 Kimi K3.1-Pro 内核优化中将 1 亿美元硬件账单压低至 2,800 万美元 |
| **Moonshot AI（月之暗面）** | 开源前沿大模型研发机构 | 旗下 2.8T 参数模型 **Kimi K3.1-Pro** 在 AgentX 1.0 基准中被用作验证 GPT-Ada GPU 内核与调度优化极限的公开强基线 |
| **Mazda（马自达）** | 日本汽车制造商 | OpenAI 物理工程合作方；Voyager 候选模型通过并行仿真迭代为马自达 CX-5 找到仿真风阻直降 9.3% 的气动设计 |
| **CRITTERZ（Amersia）** | 动画电影制作团队 | 与 OpenAI 小团队短周期协作，借 GPT-Ada 在 Unreal Engine 中将电影世界观转化为可下载游玩的 CRITTERZ Island 游戏演示 |
| **Huawei Noah EAI / Intellifusion / Xiaomi Robotics** | 华为诺亚方舟具身智能团队、云天励飞、小米机器人团队 | BEHAVIOR-1K 2026 仿真家务基准上的核心外部对标方（The North Star 48.2%、IF1001 41.2%、Cyber 39.6%），GPT-Ada 以 60.8% 位列榜首 |
| **HexaShell** | 机器人仿真评测参赛团队 | 在 RoboColiseum II 中围绕 GPT-6.2 Astra 搭建定制框架并借赛前练习轮获 54.1 分；GPT-Ada 零练习以 58.4 分胜出 |
| **Anthropic（Claude Fable 5.2 / Opus 5.5）** | 国际前沿模型实验室及其 2026 年主力旗舰模型 | 本文多组公开基准的核心竞品基线：GDPx 芯片设计（15.6%）、Higgsfield Arena（991 / 913）、PCB Gym（24.5）及 RoboColiseum II（18.3 / 11.8） |
| **Google（Gemini 4 Neon）** | Google 旗下新一代前沿多模态与推理模型 | 本文仿真机器人（Open-RUA 39.5、RoboColiseum II 24.4）、代码生视频（844）及高难 PCB 布局布线（11.0）的重要外部参照基线 |

## 核心技术与概念

| 术语 | 通俗解释 |
| :--- | :--- |
| **OpenAI Voyager** | OpenAI 于 2026 年 12 月 21 日推出的定向邀请制前沿合作计划，向精选企业与科研机构开放新兴前沿能力并联合定制高难课题方案，践行「迭代部署」原则 |
| **GPT-Ada** | 通过 OpenAI Voyager 率先开放的首款前沿推理与多代理编排模型，支持在 Codex、OpenAI API 及合作平台调用，在芯片、内核、具身、物理工程与底层软件领域均拉开代差 |
| **64 位乱序 RISC-V（RV64GC）与 Spike** | 本期芯片设计评测任务：仅凭文字规格书在固定面积内从零设计支持标准 RV64GC 的 64 位高性能乱序处理器核、编写 RTL 并经 EDA 工具与参考模拟器 **Spike** 验证；GPT-Ada 达标率 90%、平均吞吐 5.0× 且可在仿真中启动 Linux |
| **Jalapeño** | OpenAI 首款自研定制推理芯片；此前 OpenAI 模型曾协助优化其设计，为本期从零设计复杂芯片的拐点奠定基础 |
| **GDPx（Chip Design）** | 由 SemiAnalysis 构建的芯片设计基准，评估 AI 发现电路缺陷、在功耗面积边界内提效及优化物理版图的能力；GPT-Ada 持久模式获 37.1%，超 Claude Fable 5.2（15.6%）两倍 |
| **AgentX 1.0 与 GPU 内核跨代反超** | 用于对比 Kimi K3.1-Pro 公开最优推理实现的评测框架；GPT-Ada 编排代理重写内核与跨卡调度，使 AMD MI355X 性价比超越公开 GB300，GB300 在 >300 tok/s 时超越公开 Vera Rubin，同等流量硬件账单可由 1 亿美元压至 2,800 万美元 |
| **NVIDIA GB300 NVL72 / Vera Rubin NVL72 与 AMD MI355X / MI455X** | 本期内核优化涉及的两代顶级 AI 算力平台：GB300 NVL72 为单机架 72 卡配置、MI355X 为单服务器 8 卡配置；GPT-Ada 编写的软件代码令旧一代硬件在单位美元产出上反超下一代公开基线，OpenAI 同时已启动面向 MI455X 与 Vera Rubin 的下一代内核模型训练 |
| **持久化推理模式（Persistent Mode）与最高推理努力（Max Reasoning）** | GDPx 与 RISC-V 芯片设计评测中使用的长程深度推理档位；GPT-Ada 与 GPT-6.3 Astra 在 GDPx 采用 Persistent Mode（分别获 37.1% 与 29.4%），而 Claude Fable 5.2 与 GPT-6.2 Astra 采用 Max Reasoning（15.6% 与 15.3%） |
| **Higgsfield Arena 1.0（Code to Video）** | 衡量模型通过代码构建创意 3D 场景与视频工作流的基准；GPT-Ada 得 1,325 分，大幅领先 Claude Fable 5.2（991）、Opus 5.5（913）与 Gemini 4 Neon（844） |
| **BEHAVIOR-1K 2026 与 RoboColiseum II** | 两大具身机器人仿真基准：BEHAVIOR-1K 评测 100 项日常家务（GPT-Ada 60.8% 居首）；RoboColiseum II 评测 50 项精细操作及跨机器人本体泛化（GPT-Ada 零练习得 58.4 分） |
| **Open-RUA 与 Agent2Act** | 机器人仿真评测所用的两类控制软件框架（harness）；GPT-Ada 在 Open-RUA 通用框架下取得 69.1（内部仿真 50 任务）与 58.4（RoboColiseum II），在 OpenAI 内部框架下进一步升至 83.1 |
| **Diode PCB Gym** | Diode 推出的电路板元器件摆放与布线高难评测集（0–100 分）；GPT-Ada 取得 62.6 分，超过前代 GPT-6.3 Astra（33.1）与竞品 Claude Fable 5.2（24.5）两倍 |
| **ForecastBench 与 Brier Score** | ForecastBench 为严格避免知识泄漏的概率预测基准，本期回测覆盖 9 轮共 824 题且搜索锁定截止前归档页；Brier Score 为对自信误判施加更重惩罚的误差指标，Voyager 候选内部模型误差较市场共识直降 14.5% |
| **Programmatic Tool Calling（Code Mode）** | 允许模型直接编写 JavaScript 调用工具的执行范式，自 2026 年 3 月上线、GPT-5.6 起设为默认；线上等待态与活跃态程序比例约 100:1，催生了对可快照安全 JS 引擎的需求 |
| **jillclimb 与 Test262** | OpenAI 1 名工程师在两天内驱动约 70 个并发 GPT-Ada 代理、耗 3,000+ 代理小时打造的开源无依赖 Safe Rust（`no_std`）JavaScript 引擎，代码与测试逾 37.5 万行，面向官方 ECMAScript 一致性套件 **Test262** 两天达成 98% 以上通过率（最终 100%）且红队审计零沙箱逃逸 |
| **AGENTS.md** | 放置在 `jillclimb` 仓库根目录的代理行为与架构约束文件，用来向多代理舰队传达构建系统难以静态检查的高层设计性质，是维持系统架构不腐化的关键闸门 |
| **Preparedness Framework（Critical / High）** | OpenAI 评估前沿模型高危能力的应急准备框架；GPT-Ada 触及网络安全 **Critical** 门槛，以及生物化学与 AI 自我改进 **High** 门槛，与 GPT-6.3 Astra 处于同级高风险档位 |
| **Iterative Deployment（迭代部署）** | OpenAI 通过 Voyager 践行的新一代部署哲学：先向精选伙伴按场景开放高阶能力、在真实高危环境中检验风险与加固护栏，再安全地将能力规模化回流至大众模型 |
