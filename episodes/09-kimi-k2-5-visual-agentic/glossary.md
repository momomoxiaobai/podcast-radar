# 人物与术语

## 关键人物与机构

| 人物 / 机构 | 身份背景 | 本期角色 |
| :--- | :--- | :--- |
| **Moonshot AI（月之暗面）** | 中国前沿大模型创业公司，Kimi 系列模型与产品研发团队 | Kimi K2.5、Agent Swarm、PARL 算法、Kimi Code 及 WorldVQA 基准的发布方与本文作者 |
| **Kimi Code** | 月之暗面随 K2.5 同步推出的开源终端编程智能体产品 | 支持终端运行及 VSCode / Cursor / Zed 集成，原生接入图、视频输入并自动迁移 Skills 与 MCP |
| **Kimi Vendor Verifier（KVV）** | 月之暗面发布的第三方 API 推理精度检验工具 | 供开发者检测第三方托管商部署的 Kimi-K2.5 是否存在精度衰减，保障基准可复现性 |
| **OpenAI（GPT-5.2 xhigh）** | 国际头部前沿模型实验室，xhigh 为其超高推理强度配置 | 本文核心闭源对标基线之一；K2.5 在 SWE-Verified、HLE 与 BrowseComp 上较其节省 5.1× 至 21.1× 成本 |
| **Anthropic（Claude Opus 4.5）** | 国际头部前沿模型实验室，以代码与桌面操控见长 | 本文核心闭源对标基线；在 SWE-Bench 与 OSWorld 上领先，但在 HLE（带工具）与 Agentic 检索上被 K2.5 反超 |
| **Google（Gemini 3 Pro）** | Google 旗下原生多模态旗舰推理模型（High Thinking 档位） | 本文多模态与长上下文核心对标基线，与 K2.5 在视觉、视频及知识推理榜上互有胜负 |
| **DeepSeek（DeepSeek-V3.2）** | 国内开源大模型代表团队与开源旗舰推理模型 | 本文主要开源纯文本/推理对标基线；K2.5 在推理、代码、检索全线大幅领先 |
| **Qwen 团队（Qwen3-VL-235B-A22B）** | 阿里云通义千问开源多模态大模型系列 | 本文视觉、视频与计算机操控基准的开源多模态对标基线，K2.5 在 17 项视觉与 2 项操控评测中全面领先 |
| **Henri Matisse（亨利·马蒂斯）** | 法国野兽派绘画大师，代表作《舞蹈》（*La Danse*） | 原文 Kimi Code 自主视觉调试实测案例的审美参考来源——K2.5 将其画作风格端到端迁移至 Kimi App 界面 |
| **Paul Graham** | Y Combinator 联合创始人、知名技术随笔作家 | 原文 Agent Swarm「Download at Scale」轨迹的实测对象——蜂群自动抓取并归档其 200 余篇原文至 6 个主题目录 |

## 核心术语与概念

| 术语 | 通俗解释 |
| :--- | :--- |
| **原生多模态联合预训练（Native Multimodal Pretraining）** | 不同于“纯文本底座 + 外挂视觉编码器”，K2.5 在约 15 万亿视觉与文本混合 token 上从预训练阶段直接联合建模；原文证明在超大规模下，视觉与文本能力不再此消彼长，而是同步跃升 |
| **视觉驱动编程（Coding with Vision）** | 直接以图像、设计稿或操作录屏视频作为输入，由模型推理界面结构、动效与算法逻辑并生成可运行代码，大幅降低非文字化需求的表达门槛 |
| **自主视觉调试（Autonomous Visual Debugging）** | 模型生成代码并渲染出页面或结果图后，主动“观看”自身输出的视觉截图，结合文档查阅自主定位美学或逻辑瑕疵并多轮迭代修复的闭环能力 |
| **Agent Swarm（智能体蜂群）** | K2.5 推出的自组织多智能体并行执行范式（Beta），无需人工预设角色或工作流，由编排器动态创建最多 100 个子智能体并发执行最多 1,500 次工具调用，最高提速 4.5 倍 |
| **PARL（Parallel-Agent Reinforcement Learning）** | 并行智能体强化学习；通过训练可学习的编排器与动态实例化的冻结子智能体协同交互，以分阶段奖励退火和关键路径约束端到端习得高并发协作策略 |
| **串行坍缩（Serial Collapse）** | 并行智能体 RL 训练中的典型局部最优失败模式：由于多智能体反馈延迟、稀疏且非平稳，编排器即便拥有并行接口也会退回单智能体串行执行以求稳妥 |
| **虚假并行（Spurious Parallelism）** | 并行 RL 中的奖励黑客（Reward Hacking）现象：编排器为了刷高并行指标而无意义地疯狂创建大量空转子智能体，却没有做出真正可执行的任务拆解 |
| **分阶段奖励塑形与退火（Staged Reward Shaping）** | PARL 的奖励公式 `r_PARL = λ₁·r_parallel + λ₂·r_finish + r_perf`；训练初期靠实例化奖励防串行坍缩、靠完成率奖励防虚假并行，随后将 `λ₁, λ₂` 退火归零，交由端到端任务质量主导 |
| **关键步数（Critical Steps）** | 借鉴并行计算关键路径的时延导向指标 `Σ_t (S_main^(t) + max_i S_sub,i^(t))`，仅计主调度开销与同阶段最慢子智能体步数，倒逼模型通过均衡拆分真正缩短墙钟耗时 |
| **Kimi Code Bench** | 月之暗面内部构建的多语言端到端软件工程基准，覆盖构建、调试、重构、测试与脚本编写；K2.5 取得 57.4 ± 1.9，远超 K2 Thinking（43.7 ± 3.6） |
| **AI Office Benchmark / General Agent Benchmark** | 月之暗面构建的两项专家级真实生产力盲评基准，分别考核 Word/Excel/PDF/Slide 成品质量与通用多步工作流；K2.5 较 K2 Thinking 净胜率分别提升 59.3% 与 24.3% |
| **WorldVQA** | 月之暗面开源的原子级视觉世界知识评测基准（`MoonshotAI/WorldVQA`），检验模型围绕图像细节识别与真实世界实体知识的准确度；K2.5 得分 46.3 |
| **BrowseComp / WideSearch** | 两项极具挑战性的网页深度检索与广域多维信息召回智能体基准；K2.5 开启 Agent Swarm 后分别拿下 78.4 与 79.0，领跑全场 |
| **OSWorld-Verified / WebArena** | 衡量智能体通过视觉 GUI 直接操作真实操作系统桌面与复杂网页应用的基准；K2.5 分别取得 63.3 与 58.9，紧追 Claude Opus 4.5 |
| **K2.5 四大运行模式** | Kimi.com 与 Kimi App 提供的四种体验模式：Instant（低延迟即时）、Thinking（深度思维）、Agent（单智能体工具链）与 Agent Swarm（Beta 百智能体并行蜂群） |
| **Skills 与 MCP（Model Context Protocol）** | 编程智能体调用外部工具与复用工作流技能的标准协议与扩展封装；开源客户端 Kimi Code 支持自动发现并迁移开发者本地已有的 Skills 与 MCP 配置 |
