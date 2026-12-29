# 人物与术语

## 关键人物与机构

| 人物 / 机构 | 身份背景 | 本期角色 |
| :--- | :--- | :--- |
| **Prithvi Rajasekaran** | Anthropic Labs 团队成员，亦曾担任 Anthropic 官方《Effective context engineering for AI agents》共同作者 | 本篇官方工程长文唯一署名作者，主导前端对抗评估闭环、三智能体全栈 Harness 及 Opus 4.6 消融简化实验 |
| **Anthropic Labs & Engineering** | Anthropic 旗下负责前沿应用探索与智能体工程最佳实践发布的团队专栏 | 本文发布机构，围绕 `Claude Agent SDK`、前端设计技能与长程编程智能体持续输出一线实证方法论 |
| **Mike Krieger、Barry Zhang、Jeremy Hadfield 等致谢成员** | Anthropic 产品与工程核心成员（完整名单含 Michael Agaby、Justin Young、David Hershey、Julius Tarng、Xiaoyi Zhang、Orowa Sidker、Michael Tingley、Ibrahim Madha、Martina Long、Canyon Robbins 等） | 原文致谢名单中的核心研究与工程协作者；Jake Eaton、Alyssa Leonard、Stef Sequeira 协助文章打磨 |
| **Claude Sonnet 4.5 / Opus 4.5 / Opus 4.6** | Anthropic 接续发布的三代编程主力模型 | 全文演进实验的底层底座：`Sonnet 4.5` 需依赖上下文重置克服焦虑；`Opus 4.5` 消除焦虑并驱动 V1 三智能体架构；`Opus 4.6` 凭借长程续航与自查能力支持拆除 Sprint 脚手架 |
| **Claude Agent SDK** | Anthropic 官方智能体开发与编排套件 | 本文前端对抗闭环与全栈 Harness 的底层编排框架，并在单连续会话模式下提供自动上下文压缩（Automatic Compaction） |
| **Playwright MCP** | 基于模型上下文协议（MCP）封装的浏览器自动化控制工具 | 赋予评估者智能体真实操控运行中网页与应用的能力，可执行点击导航、截图审查以及端到端 UI / API / 数据库状态核验 |
| **RetroForge** | V1 完整三智能体 Harness 在 Opus 4.5 上耗时 6 小时、成本 200 美元自主生成的 2D 复古游戏制作器 | 全文对照实验的标志性产出，由规划者扩写为 16 项特性、10 个 Sprint，其产品规格开篇收录于原文附录 |

## 核心术语与概念

| 术语 | 通俗解释 |
| :--- | :--- |
| **智能体脚手架（Agent Harness）** | 包裹在大语言模型外围的编排结构、提示契约、工具集、状态交接与评估闭环总称；每个组件都隐含一条关于“当前模型单兵做不到什么”的工程假设。 |
| **上下文焦虑（Context Anxiety）** | 部分模型在长程任务中主观觉得逼近上下文窗口上限时，提前草草收尾而非彻底完成任务的失效行为（在 `Sonnet 4.5` 上显著，在 `Opus 4.5` 上基本消除）。 |
| **上下文重置（Context Reset）** | 彻底清空当前上下文窗口并启动全新智能体实例，通过结构化交接文档把前序状态与下一步计划移交给下一棒；相比压缩更能给模型一张“干净白纸”，但会增加编排与 Token 开销。 |
| **上下文压缩（Compaction）** | 在原会话内就地提炼摘要早期对话以缩短上下文历史的做法；虽保留了对话连续性，但未必能彻底消除模型潜藏的上下文焦虑。 |
| **自评偏误（Self-Evaluation Bias）** | 大模型评价自身产出时稳定偏向自信赞美与过度宽容的倾向，在无二元客观测试的主观审美领域尤为严重，也同样会干扰可验证编码任务的自我纠错。 |
| **GAN 式“生成—评估”对抗循环** | 借鉴生成对抗网络（GAN）思想，将干活的生成者与挑刺的评估者拆分为两个独立智能体；虽不能自动消除模型宽容度，但调教独立怀疑派评估者远比让生成者自我批评可控。 |
| **四维前端加权标尺** | 作者为把主观审美转化为可评分条款而设计的四项准则：设计质量（整体氛围）、原创性（自定义创意）、工艺水准（排版对比度）与功能可用；特意拉高前两项权重以倒逼审美冒险。 |
| **AI 俗套（AI Slop）** | 大模型在缺乏约束时高频输出的平庸通用视觉模板，原文点名举例如“白色卡片叠紫色渐变”以及未经修改的默认组件库布局。 |
| **规划—生成—评估三智能体架构** | V1 全栈长程开发的核心拓扑：规划者把 1–4 句短提示扩写为高抽象产品规格；生成者按特性分 Sprint 编码；评估者借 Playwright 端到端实测 UI、API 与数据库并按硬阈值打回。 |
| **Sprint 契约（Sprint Contract）** | 每个 Sprint 动手写代码前，生成者与评估者通过文件往返协商确定的具体“完成标准”与可测验收清单（如 Sprint 3 含 27 条标准），用于弥合高抽象规格与代码实现之间的鸿沟。 |
| **文件化状态交接（File-Based Handoff）** | 多智能体之间不靠共享会话记忆、而是通过读写持久化文件来传递产品规格、契约提案、代码状态与 QA 反馈的松耦合通信方式。 |
| **Ralph Wiggum 循环法** | 开发者社区摸索出的一种长程迭代模式，通过钩子（Hooks）或外层脚本让编程智能体保持在持续自动循环中，直至任务条件满足。 |
| **单组件消融（One-Component Ablation）** | 简化复杂 Harness 时的严谨实验策略：每次只撤掉一个组件并观测终局质量变化，避免激进大改导致无法分辨真正承重（Load-Bearing）的核心模块。 |
| **浏览器端 DAW / Web Audio API** | 数字音频工作站（Digital Audio Workstation）与浏览器原生音频合成/处理标准；原文 V2 简化 Harness 用 `Opus 4.6` 耗时 3 小时 50 分钟、124.70 美元构建出带内嵌编曲 Agent 的浏览器 DAW。 |
