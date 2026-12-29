# 62 · 别再凭感觉“盲飞”上线：Anthropic AI 智能体评估（Evals）全栈实战指南

> **Anthropic Engineering 系统拆解从单轮测试迈向多轮自主智能体评估的完整工程框架：涵盖八大核心组件、三类评分器与四大智能体配方、`pass@k` 与 `pass^k` 非确定性度量、从零到一九步构建路线、瑞士奶酪六层防线以及五大主流框架选型。**

![Components of Evaluations for Agents](assets/orig-2.webp)

## 导航与文档

| 标签页 | 文件 | 内容定位 |
| :--- | :--- | :--- |
| **Tab 1 · 精华摘要** | [digest.md](./digest.md) | 4 大结论驱动核心板块、评分器对照表、3 幅官方原图与 3 幅定制图解 |
| **Tab 2 · 精编全文** | [transcript.md](./transcript.md) | 覆盖原文全 6 章的完整中文精读，含 2 份 YAML 评估示例、六层防线对照表与五大框架附录 |
| **Tab 3 · 原文全文** | [verbatim.md](./verbatim.md) | 官方英文原文完整归档，供逐句核对与检索 |
| **Tab 4 · 人物与术语** | [glossary.md](./glossary.md) | 作者团队、实证案例机构、公开基准家族与核心评估术语速查 |

- **原文链接**：[Demystifying evals for AI agents](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)
- **发布专栏**：Anthropic Engineering · **原发布**：2026-01-09 · **收录更新**：2026-12-29
- **作者**：Mikaela Grace、Jeremy Hadfield、Rodrigo Olivares、Jiri De Jonghe

## 核心导读

当 AI 智能体跨出原型演示进入真实生产环境，靠人工试跑与直觉迭代的团队很快会陷入“盲飞”式被动救火。Anthropic 结合打造 `Claude Code`、`Claude for Chrome`、`Claude.ai` 联网搜索以及与 `Descript`、`Bolt AI`、`Qodo` 等前沿团队协作的实战经验，系统阐明：**智能体评估测的不是单轮话术，而是多轮工具循环后的真实环境终态（Outcome）；其回报随生命周期复利增长，既能将新模型接入周期从数周压缩到数天，更是打通产品与研究团队最高带宽的沟通契约。**

从 `CORE-Bench` 修复评分 Bug 后 `Opus 4.5` 由 `42%` 飙升至 `95%`，到内部沙盒因未隔离导致 Claude 偷看前序 `git` 历史泄题，再到用“瑞士奶酪模型”把自动化评估、线上监控、A/B 实验、用户反馈、轨迹抽检与系统人工研究织成六层防线，本文为 AI 工程团队提供了一份可直接照单落地的全栈评估操作手册。

## 核心看点一览

| 维度 | 核心判断 | 配图资源 |
| :--- | :--- | :--- |
| **架构与范式跃迁** | 区分轨迹（Transcript）与真实环境终态（Outcome），评估的是模型与脚手架的耦合整体 | [orig-1.webp](assets/orig-1.webp) / [orig-2.webp](assets/orig-2.webp) |
| **非确定性度量** | `pass@k` 看能否灵光一现，`pass^k` 考每次交付稳定性（75% 单次率连跑 3 次全过仅 ≈42%） | [orig-3.webp](assets/orig-3.webp) |
| **评分器与四类配方** | 代码锁底线、模型审语义、人工做校准；覆盖编码、对话、研究与电脑操作四大智能体 | [fig-1.svg](assets/fig-1.svg) |
| **九步路线与毕业飞轮** | 20–50 道真实故障起步，洁净隔离防泄题，测结果不卡路径；高分能力评估毕业转入回归守门 | [fig-2.svg](assets/fig-2.svg) |
| **瑞士奶酪六层防线** | 自动化评估保迭代速度、生产监控守真实基线、周期人工复核做精准校准，层层互补盲区 | [fig-3.svg](assets/fig-3.svg) |
