# 08 · AI 进入下半场：当通用 RL 配方把「解题」工业化，评测与定义问题成为胜负手

> **原文**：[The Second Half](https://ysymyth.github.io/The-Second-Half/)（Shunyu Yao 个人博客 · 2025 年 4 月 10 日）  
> **作者**：Shunyu Yao（姚顺雨，ReAct / Tree of Thoughts / SWE-bench / τ-bench 核心作者，成文时任 OpenAI 研究员）  
> **导航**：[精华摘要](./digest.md) · [精编全文](./transcript.md) · [原文全文](./verbatim.md) · [人物与术语](./glossary.md)

![AI 上半场方法与评测的引用失衡天平](assets/first-half-scale.png)

## 一句话核心判断

**强化学习终于真正泛化了（RL finally generalizes）。** 当「语言预训练先验 + 规模化 + 推理即动作」这套通用配方把刷高固定基准变成标准化工业流程之后，AI 的下半场将彻底从「如何训出模型解旧题」转向「该训 AI 做什么，以及如何打破自动单轮与 i.i.d. 等陈旧评测前提、直击真实世界的效用悖论」。

## 本篇看点速览

| 核心议题 | 关键论点 | 对应位置 |
| :--- | :--- | :--- |
| **上半场赢家规律** | 反向传播、AlexNet、DQN、Transformer、GPT-3 等方法论文在引用量上全面压倒 ImageNet、ALE、WMT'14、SuperGLUE 等基准 | [精华摘要](./digest.md) / [精编全文 第二章](./transcript.md#ch-2) |
| **RL 优先级彻底倒置** | 从 Sutton & Barto 的算法中心、OpenAI 早期 Gym/Universe 环境路线，到 GPT 先验与 CALM/ReAct 推理扩容，实际权重变为「先验 > 推理环境 > 算法」 | [精华摘要](./digest.md) / [精编全文 第三章](./transcript.md#ch-3) |
| **效用悖论与两大旧假设** | AI 已拿下 IMO/IOI 金牌，宏观经济效用却滞后；根源在于「全自动单轮」与「独立同分布（i.i.d.）」前提脱离现实人机协同与长期记忆 | [精华摘要](./digest.md) / [精编全文 第四章](./transcript.md#ch-4) |
| **下半场新循环与洗牌** | 通用配方会直接碾压旧前提下的增量微调；唯有重构评测假设、定义真实问题，才能诞生一流研究与万亿美元级产品 | [精华摘要](./digest.md) / [精编全文 第五章](./transcript.md#ch-5) |

## 收录图表清单

- **原文关键配图（3 张）**：`assets/first-half-scale.png`（上半场方法 vs 评测引用天平）、`assets/reasoning-shift.png`（推理作为增广动作交互轨迹）、`assets/tau-bench.png`（τ-bench 多轮人机交互架构与航空改签轨迹）。
- **原创精编信息图（3 张）**：`assets/fig-1.svg`（AI 上半场与下半场重心翻转）、`assets/fig-2.svg`（通用配方三要素汇聚与 RL 优先级倒置）、`assets/fig-3.svg`（效用悖论：基准冲顶与真实效用落差）。
