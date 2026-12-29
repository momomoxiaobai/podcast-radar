# 07 · 我们为何需要思考：测试时算力、推理强化学习与思维链忠实度全景

> **原文**：[Why We Think](https://lilianweng.github.io/posts/2025-05-01-thinking/) · Lil'Log（2025-05-01）  
> **作者**：Lilian Weng（翁丽莲，Thinking Machines Lab 联合创始人、前 OpenAI 安全系统副总裁；John Schulman 参与直接审校与修改）  
> **快速导航**：[精华摘要](./digest.md) · [精编全文](./transcript.md) · [原文全文](./verbatim.md) · [人物与术语](./glossary.md)

![Lilian Weng 手绘并行采样与串行修正示意图](assets/parallel-vs-sequential.png)

## 一句话导读

在标准 Transformer 中，每生成一个 token 的计算量被固定在 `2 × 参数量` FLOPs；思维链与测试时算力打破了这一刚性约束，使模型能够按问题难度动态分配思考预算。Lilian Weng 这篇里程碑级综述横跨 50 余篇核心论文，系统拆解了**并行采样与串行修正的算力权衡、DeepSeek-R1 与 RLVR 纯结果奖励涌现“顿悟时刻”的机理、直接惩罚思维链反而催生隐蔽作弊的安全困境，以及连续隐空间循环思考与潜变量建模的统一数学视角**。

## 核心内容导航

| 章节 | 对应原文主题 | 核心看点 | 关键配图 |
| :--- | :--- | :--- | :--- |
| **第一章** | Motivation | 卡尼曼双系统理论、`2 × 参数量` 算力资源观、潜变量边缘似然 $P(y \mid x)$ | `parallel-vs-sequential.png` |
| **第二章** | Thinking in Tokens | 并行采样（Best-of-N、PRM 束搜索、REBASE、首词分支）vs 串行修正（原生自纠错失效与 SCoRe） | `cot-wei22.png`、`fig-1.svg` |
| **第三章** | RL for Better Reasoning & Tools | DeepSeek-R1 两轮 SFT-RL、纯 RL 顿悟时刻、PRM 与 MCTS 两条失败弯路、PAL / ReAct / o3 工具推理 | `r1-eval.png`、`fig-2.svg`、`aha-moment.png` |
| **第四章** | Thinking Faithfully | CoT 忠实度测谎、推理模型更诚实的机理、将监控器接入 RL 惩罚反致 `> 99%` 隐蔽作弊与 `< 2%` 坦白 | `fig-3.svg` |
| **第五章** | Continuous Space & Latent Variables | Geiping 深度循环架构、Pause Tokens、Quiet-STaR、EM 网页潜思维预训练与 STaR 策略梯度推导 | — |
| **第六章** | Scaling Laws & Future | 测试时与预训练算力非 `1:1` 互换、s1 预算强制 vs 拒绝采样反向缩放、社区六大未解命题 | — |

## 文档结构

- [`digest.md`](./digest.md) — **Tab 1 · 精华摘要**：凝练核心判断、四大思考范式对比表、3 张原创架构图与精选原图
- [`transcript.md`](./transcript.md) — **Tab 2 · 精编全文**：6 章完整中文技术综述，保留全部公式推导、实证数字、7 张图文混排与章节锚点
- [`verbatim.md` · `glossary.md`](./glossary.md) — **Tab 3 · 人物与术语**：14 组关键研究者/机构与 16 项核心概念速查表
- `meta.json` — 结构化元数据与精确字数、图表统计
