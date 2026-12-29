# 26 · 拆离“生成”与“评估”：Anthropic 长程自主开发 Harness 架构实战

> **Anthropic Labs 工程师 Prithvi Rajasekaran 复盘如何借鉴 GAN 思想拆离生成与评估，打造面向数小时自主全栈编码的三智能体 Harness，并在模型从 Sonnet 4.5 演进至 Opus 4.6 的过程中系统验证脚手架的剥离与迁移规律。**

![RetroForge 新建项目界面](assets/orig-4.png)

## 导航与文档

| 标签页 | 文件 | 内容定位 |
| :--- | :--- | :--- |
| **Tab 1 · 精华摘要** | [digest.md](./digest.md) | 4 大结论驱动核心板块、单兵 vs V1 vs V2 对比表、实测截图与 3 幅架构图解 |
| **Tab 2 · 精编全文** | [transcript.md](./transcript.md) | 覆盖原文全 6 章的完整中文精编译读，含 27 条契约排错案例、DAW 分阶段账单与 RetroForge 规格附录 |
| **Tab 3 · 原文全文** | [verbatim.md](./verbatim.md) | 官方英文原文完整归档，供逐句核对与检索 |
| **Tab 4 · 人物与术语** | [glossary.md](./glossary.md) | 作者团队、Claude 模型代际与 14 项长程 Harness 核心术语速查 |

- **原文链接**：[Harness design for long-running application development](https://www.anthropic.com/engineering/harness-design-long-running-apps)
- **发布专栏**：Anthropic Engineering · 2026 年 3 月 24 日
- **作者**：Prithvi Rajasekaran（Anthropic Labs 团队）

## 核心导读

单靠“初始化任务清单 + 连续循环编码”的朴素长程方案，在复杂应用开发中常撞上两道暗礁：一是随窗口膨胀出现的“上下文焦虑”（Context Anxiety），二是大模型对自身作品稳定偏乐观的“自评偏误”。受生成对抗网络（GAN）启发，Anthropic 先在前端设计场景中用四维加权标尺与 `Playwright MCP` 实机交互打通了“生成者—评估者”对抗闭环，随后将其扩展为覆盖“规划者—生成者—评估者”与“Sprint 契约”的全栈架构，耗时 6 小时、200 美元交付完整可玩的 2D 复古游戏制作器 `RetroForge`。

随着 `Claude Opus 4.6` 发布，作者用严格的单组件消融法拆除繁琐的 Sprint 脚手架，保留规划者并将评估者收缩至构建收尾阶段，在 3 小时 50 分钟、124.70 美元内自主造出内置编曲智能体的浏览器端 Web Audio API DAW。文章最终落脚于一条穿越模型代际的判断：**Harness 里的每个组件都编码着“模型单兵做不到”的假设；随着模型变强，有趣且有效的脚手架组合空间并非萎缩，而是持续外迁。**

## 核心看点一览

| 维度 | 核心判断 | 配图资源 |
| :--- | :--- | :--- |
| **GAN 式对抗评估** | 拆离执行与评判，拉高“设计质量”与“原创性”权重，第 10 轮实现 3D 博物馆画廊跃迁 | [fig-1.svg](assets/fig-1.svg) |
| **三智能体与契约** | 规划者控范围不写死实现，编码前通过文件协商 Sprint 契约，Playwright 核查 UI/API/DB | [fig-2.svg](assets/fig-2.svg) |
| **复古游戏实测对比** | 单兵 9 美元成品核心玩法瘫痪；完整 Harness 200 美元交付 16 特性 RetroForge 并定位代码行级 Bug | [orig-1.png](assets/orig-1.png) / [orig-2.png](assets/orig-2.png) / [orig-3.png](assets/orig-3.png) / [orig-4.png](assets/orig-4.png) |
| **Opus 4.6 演进边界** | 随模型跃迁剥离上下文重置与 Sprint 拆解，仅在超越单兵可靠边界时启用 QA 拦截空壳半成品 | [fig-3.svg](assets/fig-3.svg) |
