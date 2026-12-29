# 65 · 多智能体凭什么胜单兵 90.2%：Anthropic Research 架构、提示词与生产工程实战

> **Anthropic 工程团队首次全景复盘 Claude Research 多智能体系统从原型到生产的真实工程实战：揭秘 Token 消耗独自解释 BrowseComp 80% 方差的底层规律、编排器—执行器架构、八条一线提示词心法、20 题快启混合评测，以及彩虹部署与防“传话游戏”落盘架构。**

![Anthropic 高级研究多智能体系统高层架构图](assets/orig-1.webp)

## 导航与文档

| 标签页 | 文件 | 内容定位 |
| :--- | :--- | :--- |
| **Tab 1 · 精华摘要** | [digest.md](./digest.md) | 4 大结论驱动核心板块、提示词实践对照表、3 幅官方原图与 3 幅定制图解 |
| **Tab 2 · 精编全文** | [transcript.md](./transcript.md) | 覆盖原文正文与附录全部 6 章的系统中文精编译读，还原全部量化数据、失败教训与架构模式 |
| **Tab 3 · 原文全文** | [verbatim.md](./verbatim.md) | Anthropic 官方英文博客完整原文归档，供逐句核对与检索 |
| **Tab 4 · 人物与术语** | [glossary.md](./glossary.md) | 6 位作者与相关机构、以及 16 项多智能体架构与生产工程核心概念速查 |

- **原文链接**：[How we built our multi-agent research system](https://www.anthropic.com/engineering/multi-agent-research-system)
- **发布专栏**：Anthropic Engineering
- **作者**：Jeremy Hadfield、Barry Zhang、Kenneth、Florian Scholz、Jeremy Fox、Daniel Ford
- **原发布**：2025-06-13
- **更新时间**：2026-12-29

## 核心导读

把多智能体研究原型变成可靠生产服务究竟有多难？Anthropic 用一线硬数据给出了穿透表象的答案：**搜索的本质是压缩**，多智能体之所以以 `Claude Opus 4` 主代理 + `Claude Sonnet 4` 子代理组合在内部研究评测上超越单兵 `Opus 4` 高达 **`90.2%`**，核心在于通过多个独立上下文窗口合法扩展了有效 Token 容量——在 **BrowseComp** 上，仅 Token 消耗量就独自解释了 **`80%`** 的性能方差（叠加工具调用与模型选择共解释 `95%`）。与此同时，多智能体高达普通对话 **`15×`** 的 Token 消耗也划清了其经济与场景边界。

围绕“编排器—执行器”动态检索闭环（200K 上下文外存计划 + 独立 `CitationAgent` 溯源），文章毫无保留地拆解了八条提示词实战法则（按复杂度三级缩放防早期狂派 50 子代理、Claude 4 工具测试代理重写 MCP 描述降耗 `40%`、双层并行扇出砍掉 `90%` 耗时）、非确定性混合评测体系（20 题快启 + 五维单调用 LLM 裁判 + 人工揪出 SEO 内容农场），以及跨越“最后一公里”的彩虹部署、脱敏追踪与防“传话游戏”外部文件系统落盘模式。

## 核心看点一览

| 维度 | 核心判断 | 配图资源 |
| :--- | :--- | :--- |
| **收益机制与代价边界** | BrowseComp 95% 方差归因（Token 占 80%）；15× Token 换广度研究 +90.2%，高耦合编码暂非甜区 | [fig-1.svg](assets/fig-1.svg) |
| **编排器—执行器闭环** | 告别静态 RAG，主代理先存计划入 Memory 防 200K 截断，子代理交错思考过滤，CitationAgent 溯源 | [orig-1.webp](assets/orig-1.webp) / [orig-2.webp](assets/orig-2.webp) |
| **八大提示词工程法则** | 三级复杂度投入配额 + 四要素派单 + MCP 自测试降耗 40% + 双层并行直降 90% 研究耗时 | [fig-2.svg](assets/fig-2.svg) |
| **生产运维与附录模式** | 20 题快启 + 5 维单调用裁判 + 人工排雷 + 彩虹部署 + 外部文件系统直写终结“传话游戏” | [fig-3.svg](assets/fig-3.svg) / [orig-3.webp](assets/orig-3.webp) |
