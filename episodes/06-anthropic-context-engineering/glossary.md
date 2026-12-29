# 人物与术语

## 关键人物与机构

| 人物 / 机构 | 身份背景 | 本期角色 |
| :--- | :--- | :--- |
| **Anthropic** | 总部位于旧金山的前沿 AI 研究与安全公司（公益公司 PBC），Claude 系列大模型的研发方 | 本文发布方，基于 `Claude Code` 与多智能体研究实践提出官方上下文工程心智模型 |
| **Anthropic Applied AI Team（应用 AI 团队）** | Anthropic 负责与企业客户联合落地大模型与智能体工程最佳实践的核心团队 | 全文作者团队，总结提炼了一线生产环境中的上下文策展与长程架构方法论 |
| **Prithvi Rajasekaran** | Anthropic 应用 AI 团队成员 | 本文共同第一作者之一 |
| **Ethan Dixon** | Anthropic 应用 AI 团队成员 | 本文共同作者之一 |
| **Carly Ryan** | Anthropic 应用 AI 团队成员 | 本文共同作者之一 |
| **Jeremy Hadfield** | Anthropic 应用 AI 团队成员 | 本文共同作者之一 |
| **Rafi Ayub、Hannah Moran、Cal Rueb、Connor Jennings** | Anthropic 应用 AI 团队成员 | 原文致谢名单中的核心贡献成员 |
| **Molly Vorwerck、Stuart Ritchie、Maggie Vo** | Anthropic 内部协作与内容支持团队成员 | 原文特别鸣谢的支持人员 |
| **Claude Code** | Anthropic 推出的自主智能体编程工具 | 全文核心工程样本，示范了 `CLAUDE.md` + `glob`/`grep` 混合检索、Bash `head`/`tail` 数据检视以及“压缩摘要 + 最近 5 文件”的长程实践 |
| **Claude Developer Platform & Sonnet 4.5** | Anthropic 面向开发者的 API 平台与 2025 年秋季推出的旗舰模型版本 | 上线了原生工具结果清理（Tool Result Clearing）、公测版基于文件系统的记忆工具（Memory Tool）与官方实践手册（Cookbook） |

## 核心术语与概念

| 术语 | 通俗解释 |
| :--- | :--- |
| **上下文工程（Context Engineering）** | 提示词工程向多轮智能体时代的自然演进：在每一轮推理前，从指令、工具、外部数据与历史消息构成的庞大信息池里持续策展并维护最优 Token 集合的系统方法。 |
| **上下文腐化（Context Rot）** | “大海捞针”类基准揭示的普遍现象：随着上下文窗口内 Token 数量攀升，大模型准确召回细节与进行长距离推理的精度会出现梯度下降。 |
| **注意力预算（Attention Budget）** | 类比人类有限工作记忆的概念——受 Transformer `n²` 两两注意力配对与训练序列分布限制，每增加一个 Token 都会消耗模型的有限注意力资源，边际收益递减。 |
| **位置编码插值（Position Encoding Interpolation）** | 将原本在较短上下文长度上训练的模型外推适配到超长窗口的技术手段，虽扩展了容量，但会带来一定程度的位置感知精度折损。 |
| **恰当抽象海拔 / 黄金区（Right Altitude / Goldilocks Zone）** | 编写系统提示词的最佳平衡点：介于“过度具体”（硬编码脆弱 `if-else` 逻辑）与“过于空泛”（假定共享语境、缺乏具体信号）之间，既能给出清晰边界又保留启发式弹性。 |
| **模型上下文协议（Model Context Protocol，MCP）** | 连接大模型智能体与外部数据源、工具和上下文状态的开放协议，也是多轮智能体上下文配置的重要组成部分。 |
| **少样本提示（Few-shot Prompting）** | 在提示词中附上示例以引导模型输出风格与行为的做法；Anthropic 建议精选少量多样化的经典范例，而非堆砌冗长的边缘特例清单。 |
| **即时按需检索（Just-in-Time Context Retrieval）** | 区别于推理前把全部切片预灌入窗口的静态 RAG，仅在上下文中维护文件路径、查询语句、链接等轻量标识符，运行时再由智能体调用工具按需加载数据。 |
| **渐进式披露（Progressive Disclosure）** | 智能体依托目录结构、文件命名、大小与时间戳等元数据，通过逐轮交互层层缩小范围并增量构建认知的探索方式，避免工作记忆被无关信息淹没。 |
| **混合检索策略（Hybrid Strategy）** | 结合预加载与即时检索的务实折中：如 `Claude Code` 启动时直接预加载 `CLAUDE.md` 保证速度，运行时用 `glob` 与 `grep` 按需搜索以避开索引陈旧问题。 |
| **上下文压缩（Compaction）** | 当对话逼近上下文窗口上限时，由模型高保真提炼架构决策、未解问题与关键实现为摘要，并重启一个洁净窗口继续执行的长程策略；调优须先保召回率再提精准率。 |
| **工具结果清理（Tool Result Clearing）** | 最安全、最轻量的压缩起步手法：将消息历史深处已被模型消化完毕的原始工具调用返回值清除，释放大量无效 Token 占用。 |
| **结构化笔记 / 智能体记忆（Structured Note-Taking / Agentic Memory）** | 智能体在上下文窗口之外持久化读写 `NOTES.md`、待办清单或文件记忆库，在窗口重置后主动回读以延续数小时长程目标（如 `Claude` 玩《宝可梦》跨数千步记账）。 |
| **子智能体架构（Sub-Agent Architectures）** | 主控智能体负责顶层规划与综合，多个专业子智能体在隔离洁净的窗口内各自消耗数万 Token 深度探索，仅回传 `1,000–2,000 Token` 浓缩摘要以实现关注点分离。 |
| **CLAUDE.md / NOTES.md** | 两种代表性外部上下文文件：`CLAUDE.md` 常用于项目启动时预加载全局规范，而 `NOTES.md` 常由智能体在运行过程中动态写入以充当跨重置的外部持久记忆。 |
