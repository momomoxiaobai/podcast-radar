# 59 · 字节 Seed1.8：单模型打通检索、编码与跨端 GUI，把真实世界智能体推向“AI 下半场”

> ByteDance Seed 官方技术报告《Seed1.8 Model Card: Towards Generalized Real-World Agency》深度精编：单模型融合感知推理行动、全平台 GUI 与深度检索登顶、32K 长视频压缩、VideoCut 变帧慢放与“AI 下半场”评测体系。

![ByteDance Seed1.8 通用真实世界智能体封面图](./assets/cover.svg)

- **阅读导航**：[精华摘要（digest.md）](./digest.md) · [精编全文（transcript.md）](./transcript.md) · [原文全文（verbatim.md）](./verbatim.md) · [人物与术语（glossary.md）](./glossary.md)
- **原始出处**：[Seed1.8 Model Card: Towards Generalized Real-World Agency](https://arxiv.org/abs/2603.20633)（ByteDance Seed，arXiv:2603.20633）
- **原发布**：2026-03-21 · **收录更新**：2026-12-29

## 核心速览

2026 年 3 月 21 日，字节跳动 Seed 团队发布 **Seed1.8 Model Card**，提出在大模型迈入“AI 下半场”的背景下，摒弃碎片化的任务专用 Agent 流水线，以**单一原生多模态基础模型融合感知、推理与多步执行**，将深度检索、科学软件工程、跨端 GUI 操控与动态视频工具纳入统一接口。在全栈评测中，Seed1.8 在 **BrowseComp-zh（81.3）**、**BrowseComp-en（67.6）**、**MM-BrowseComp（46.3）**、**Online-Mind2web（85.9）**、**AndroidWorld（70.7）** 与 **VLMsAreBiased（62.0）** 等核心榜单大幅领跑国际旗舰，并展现惊人的推理与视觉压缩效率——长视频仅用 **32K token** 即全面压倒前代 Seed1.5-VL 的 80K 满配，多模态基准 EMMA 的 `NoThink` 零思考模式即反超前代 Seed1.6 的 `High` 档满血成绩。

## 核心亮点与关键指标

| 技术支柱 | 核心机制 | 关键量化指标 |
| :--- | :--- | :--- |
| **深度与多模态检索** | 原生图文/视频感知赋能多跳网页探索、步数高效收敛 | BrowseComp-zh **81.3**、BrowseComp-en **67.6**、GAIA **87.4**、MM-BrowseComp **46.3**；低/中档 <50 步达 45.0/55.0，150 步稳步扩展至 67.6 |
| **跨端 GUI 与视觉定位** | 无 API 直接操控电脑、浏览器与手机；支持 `crop-box` 局部放大与主动求助 | Online-Mind2web **85.9**（#1）、Realbench **49.1**（#1）、AndroidWorld **70.7**（#1）、OSWorld **61.9**；ScreenSpot-Pro **73.1**（w/ crop-box）；122 步跨 3 个电商 App 比价 |
| **效率与测试时扩展** | `no_think / low / medium / high` 四档预算 + 视觉编码压缩 + 并行多路思考 | 视频 **32K 预算全线超越 Seed1.5-VL 80K**；EMMA `NoThink` 50.1 > Seed1.6 `High` 48.1；并行思考下 AIME-25 **97.3**、HMMT25 **96.7** |
| **动态视频双引擎** | 离线 `VideoCut` 1–5 FPS 变帧慢放 + 1FPS 实时流式三态切换及新帧抢占续写 | VideoCut 推升 ZeroVideo **6.9 → 18.8**、LVBench **73.0 → 78.9**、CGBench **62.4 → 65.9**；StreamingBench 主动交互 **84.4**（+16.4） |
| **科研编程与经济价值** | 面向“AI 下半场”构建 9 项高经济价值基准与 13 项自研/开源基准 | Education **60.8**（#1）、Customer Support **69.0**（#1）、WorldTravel 多模态 **47.2**（并列 #1）；AInstein-SWE-Bench **36.7**（7 步从零重建广义相对论 `BrillLindquist.c`） |

## 目录资产

- **原创结构化 SVG 信息图（4 张）**：`assets/cover.svg`（封面罗盘）、`assets/fig-1.svg`（单模型统一行动闭环架构）、`assets/fig-2.svg`（核心智能体与视觉基准对比哑铃图）、`assets/fig-3.svg`（VideoCut 变帧回放 × 1FPS 流式抢占恢复双引擎）
- **论文原版实证图表（4 张）**：`assets/orig-1.png`（文本推理思考效率 Figure 1）、`assets/orig-2.png`（多模态推理思考效率 Figure 2）、`assets/orig-3.png`（长视频 32K–80K 视觉 Token 效率 Figure 3）、`assets/orig-4.png`（BrowseComp 执行步数扩展曲线 Figure 4）
