# EP 52 · 最优美的算法最干净：精读 DeepSeek-R1、Kimi K1.5 与 OpenAI o1，揭秘强化学习推理拐点

> 《张小珺 Jùn｜商业访谈录》第 89 期（2025-02-18 · 2 小时 50 分钟 · 嘉宾：UC Berkeley 博士生、TinyZero 作者潘嘉宜）完整精编：逐句对照拆解 OpenAI o1、DeepSeek-R1-Zero / R1 与 Kimi K1.5 三篇里程碑技术报告，涵盖 GRPO 删 Critic、规则奖励与 Aha Moment、80 万双专家蒸馏、98.5% 精度 CoT 奖励模型与中美算力组织护城河。

![最优美的算法最干净：精读 DeepSeek-R1、Kimi K1.5 与 OpenAI o1 封面图](./assets/cover.svg)

- **原发布**：2025-02-18（2025 年春节后录制）
- **收录更新**：2026-12-29
- **原始来源**：[小宇宙单集](https://www.xiaoyuzhoufm.com/episode/67a1b697247d51713c868367) · [GitHub 完整校读归档](https://github.com/learner20230724/zhangxiaojun-transcripts/tree/main/%E5%BC%A0%E5%B0%8F%E7%8F%BA%E5%95%86%E4%B8%9A%E8%AE%BF%E8%B0%88%E5%BD%95/89.%20%E9%80%90%E5%8F%A5%E8%AE%B2%E8%A7%A3DeepSeek-R1%E3%80%81Kimi%20K1.5%E3%80%81OpenAI%20o1%E6%8A%80%E6%9C%AF%E6%8A%A5%E5%91%8A%E2%80%94%E2%80%94%E2%80%9C%E6%9C%80%E4%BC%98%E7%BE%8E%E7%9A%84%E7%AE%97%E6%B3%95%E6%9C%80%E5%B9%B2%E5%87%80%E2%80%9D)

## 文档导航

- **[精华摘要（digest.md）](./digest.md)** — 3,500+ 字高密度核心提炼，含三篇报告全景对照表与 4 张原研信息图。
- **[精编文稿（transcript.md）](./transcript.md)** — 10,300+ 字完整六章深度领读与问答交锋，保留原音频 20 分钟段位时间坐标。
- **[完整逐字稿（verbatim.md）](./verbatim.md)** — 零删节原始校读全文（65,000+ 字）。
- **[人物与术语（glossary.md）](./glossary.md)** — 12 组关键人物/机构与 16 项核心强化学习与工程术语速查。

## 核心看点速览

| 议题模块 | 核心结论与一手数字 | 对应章节 |
| --- | --- | --- |
| **春节拐点与开源震荡** | 潘嘉宜一晚用通用 24 点在 **3B** 模型跑通 **TinyZero**；R1 开源倒逼 Sam Altman 在 o3-mini AMA 承认“站在历史的错误一边”；ChatGPT **20 美元订阅**护城河远胜同质化 API。 | [第一章](./transcript.md#ch-1) |
| **预训练墙与 o1/o3 谜题** | GPT-4 约 **50M**、GPT-5 预期 **200M+**，V3 传统后训练仅 **0.01M（<0.2%）**；o1 靠对数级 RL/推理算力将 AIME 从 **20%–30%** 拉近 **80%**；o3 将 ARC-AGI 推至 **70%–80%**、FrontierMath 推至 **20%**。 | [第二章](./transcript.md#ch-2) |
| **R1-Zero 极简美学** | 呼应 *Don't teach, incentivize*；**GRPO** 删掉价值模型，纯规则奖励杜绝 Reward Hacking；8000 步思维链暴涨 **20 倍至 ~1 万 token**，自发涌现 **Aha Moment** 反思纠错。 | [第三章](./transcript.md#ch-3) |
| **R1 商用、蒸馏与算账** | 四阶段工程化 + **60 万推理 + 20 万通用 = 80 万**双专家拒绝采样；**1.5B** 蒸馏即超 GPT-4o 10–20 个点，且蒸馏完胜 32B 纯 RL（再接 RL 可继续提分 **43.8→49→52**）；信封估算 R1 强化学习成本 **10 万–100 万美元**。 | [第四章](./transcript.md#ch-4) |
| **Kimi K1.5 工程宝库** | **思维链奖励模型（CoT RM）**将数学判对精度从 **84.4% 飙至 98.5%**（错误率降 10 倍）；证实**负梯度**对 ReST（+3–4% vs +10–20%+）的决定性作用；披露 **Long-to-Short RL** 与 **Partial Rollouts** 基建。 | [第五章](./transcript.md#ch-5) |
| **标注战争与中美组织** | OpenAI 以 **100–200 美元/时**雇博士生当“AI 教练”，Noam Brown 押注多智能体自博弈；梁文锋视野获高评，但 OpenAI 仍具 **1–2 数量级算力鸿沟**与未官僚化高效组织（对比内耗的 Meta GenAI）。 | [第六章](./transcript.md#ch-6) |
