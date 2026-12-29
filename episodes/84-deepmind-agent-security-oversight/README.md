# 84 · DeepMind 实时安全监督智能体：把 AI 防御从「查对话」推进到「动作执行前」

> Google DeepMind《Bringing real-time security oversight to AI agents》深度精编：当自主 AI 智能体开始执行命令、读取网页与操作本地文件，为什么「纯静态规则」与「纯 AI 监控器」双双失灵？Pushmeet Kohli 与 Raluca Ada Popa 详解「代码决策主导 × 选择性 AI 推理 × Open Source Insights × 会话数据溯源」执行前混合防线、四维实证评估、AI Control 五层纵深栈，以及谷歌数千万次内部动作与 Google Antigravity / Gemini App 灰度落地。

![Google DeepMind 实时安全监督智能体封面图：执行前混合拦截与三大评估成果](./assets/cover.svg)

- **阅读导航**：[精华摘要（digest.md）](./digest.md) · [精编全文（transcript.md）](./transcript.md) · [原文全文（verbatim.md）](./verbatim.md) · [人物与术语（glossary.md）](./glossary.md)
- **原始出处**：[Bringing real-time security oversight to AI agents](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/security-oversight-ai-agents/)（Google 官方博客 · [Google DeepMind 完整技术博文](https://deepmind.google/blog/bringing-real-time-security-oversight-to-ai-agents/)）
- **作者**：Pushmeet Kohli、Raluca Ada Popa（Google DeepMind）
- **原发布**：2026-12-22 ｜ **更新时间**：2026-12-29

## 核心速览

2026 年 12 月 21 日至 22 日，Google DeepMind 公开内置**实时安全监督智能体（built-in security oversight agent）**的早期评估报告及配套技术白皮书。区别于只核查对话输入与输出的传统护栏，这套系统在自主智能体执行命令、访问链接或访问文件**之前**介入核查，坚持将绝大多数决策留在确定性代码中，仅按需调用选择性 AI 推理，并实时联动 **Open Source Insights** 与**会话级数据来源追踪**，在压降间接提示词注入攻击的同时守护日常高频工作流的顺畅体验。

## 核心亮点与关键指标

| 维度 | 核心机制 / 评估场景 | 关键事实与量化指标 |
| :--- | :--- | :--- |
| **架构核心突破** | **选择性 AI 调用 + 代码规则主判** | 绝大多数安全决策在确定性代码中完成，仅对定向子任务按需唤醒 AI，并联动 **Open Source Insights** 与**会话级数据溯源** |
| **三级动作处置** | 执行前主动分流（Active Execution-Time Defense） | **常规操作静默放行**、**已识别威胁自动阻断**、**高风险操作**（外发陌生站点 / 删未保存文件）**暂停审批或直接中止** |
| **对比纯 AI 监控器** | 外部开源攻击框架对抗智能体直击 | 攻击穿透频率比纯 AI 监控器低 **4 倍（4x fewer attacks）** |
| **第三方独立测评** | **Gray Swan AI**（**Gemini 3.8 Flash** 智能体） | 与既有防护协同后，成功提示词注入攻击减少**近 3 倍（nearly 3x fewer）** |
| **自动化多智能体红队** | 协同 AI 智能体集群构造间接提示词注入 | 成功攻击数量**直接减半（cut in half）** |
| **线上实战与灰度** | 谷歌内部工作流 & 外部个人用户首批上线 | 守护谷歌内部**数千万次**开发者动作，**近 99% 无打断放行**；已率先灰度 **Google Antigravity Auto 模式**（命令与链接）及 **Gemini App 代码执行** |

## 目录资产

- **原创结构化 SVG 封面与信息图（4 张，Coral 主题，0 QA 警告）**：
  - `assets/cover.svg`：执行前混合拦截闸门、三级处置分流与三大核心成果封面图（760×420）
  - `assets/fig-1.svg`：固定安全规则、独立 AI 监控器与 DeepMind 选择性混合监督的二维能力象限图（760×418）
  - `assets/fig-2.svg`：执行前四重混合核查棱镜、三级分流通道与会话级数据血缘闭环图（760×420）
  - `assets/fig-3.svg`：四维官方与 Gray Swan AI 实证评估对比 × 谷歌 AI Control 五层纵深防御同心栈双视图（760×420）
