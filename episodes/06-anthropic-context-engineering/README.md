# 06 · 上下文工程才是智能体成败的分水岭：Anthropic 官方实战指南

> **Anthropic 应用 AI 团队系统阐述从单轮提示词工程迈向多轮智能体上下文工程的范式迁徙，围绕“最小高信号 Token 集合”给出静态校准、即时按需检索与长程任务三大管理范式的完整落地框架。**

![Prompt engineering vs. context engineering](assets/prompt-vs-context.png)

## 导航与文档

| 标签页 | 文件 | 内容定位 |
| :--- | :--- | :--- |
| **Tab 1 · 精华摘要** | [digest.md](./digest.md) | 4 大结论驱动核心板块、对比表、原图与 3 幅架构图解（约 3,600 字） |
| **Tab 2 · 精编全文** | [transcript.md](./transcript.md) | 覆盖原文全 6 章的完整中文精编译读与官方图示详解（约 8,800 字） |
| **Tab 3 · 人物与术语** | [glossary.md](./glossary.md) | 作者团队、代表系统（`Claude Code` / `Sonnet 4.5`）与 15 项核心概念速查 |

- **原文链接**：[Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
- **发布专栏**：Anthropic Engineering Blog · 2025 年 9 月 29 日
- **作者团队**：Anthropic 应用 AI 团队（Prithvi Rajasekaran、Ethan Dixon、Carly Ryan、Jeremy Hadfield 等）

## 核心导读

当大语言模型从单轮分类与文本生成演进为“在循环中自主使用工具的智能体”时，工程成败的决定性因素不再是某段巧妙措辞的系统提示，而是每一轮推理前对整个上下文状态（系统指令、工具契约、MCP、外部数据、记忆文件与历史消息）的动态策展。

由于 Transformer 架构存在 `n²` 级两两注意力交互、训练分布偏短序列以及位置编码插值折损，所有大模型都会随着上下文拉长出现“上下文腐化”（Context Rot）。因此，上下文必须被当作边际收益递减的有限“注意力预算”来经营——一切工程手法都指向同一条第一性原理：**寻找能最大化目标行为概率的最小高信号 Token 集合。**

## 核心看点一览

| 维度 | 核心判断 | 配图资源 |
| :--- | :--- | :--- |
| **范式定义** | 提示词工程是一次性写作，上下文工程是贯穿多轮工具循环的持续策展 | [prompt-vs-context.png](assets/prompt-vs-context.png) |
| **底层约束** | 上下文腐化呈现性能梯度下降而非断崖失效，冗余 Token 持续稀释有限注意力预算 | [fig-1.svg](assets/fig-1.svg) |
| **静态解剖** | 系统提示词需落在“恰当海拔”黄金区，工具集追求零重叠极简契约，少样本贵在经典多样 | [calibrating-prompt.png](assets/calibrating-prompt.png) |
| **动态检索** | 告别盲目全量预灌，用轻量标识符 + 元数据实现渐进式披露；`Claude Code` 跑通混合检索 | [fig-2.svg](assets/fig-2.svg) |
| **长程任务** | 不能坐等更大窗口，应按场景组合上下文压缩、外部结构化笔记与子智能体隔离 | [fig-3.svg](assets/fig-3.svg) |
