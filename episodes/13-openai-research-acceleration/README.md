# 13 · AI 研发加速的锯齿前沿与人类监督考题：当智能体接管 5.7 个工作日，人类知情率仅 51%

> **原文**：[Research acceleration: The jagged frontier](https://openai.com/index/research-acceleration-jagged-frontier/)（2026-11-18，12-23 更新）与 [Staying in the loop: Measuring human oversight of agent-mediated AI research](https://openai.com/index/human-oversight-of-ai-research/)（2026-12-18） · OpenAI Research  
> **作者**：OpenAI Research Team（安全与对齐、经济研究与核心研发团队）  
> **快速导航**：[精华摘要](./digest.md) · [精编全文](./transcript.md) · [原文全文](./verbatim.md) · [人物与术语](./glossary.md)

![OpenAI 研发加速与人类监督双报告封面：锯齿前沿与知情缺口](assets/cover.svg)

## 一句话导读

2026 年末，OpenAI 罕见地连发两份内部实证报告，将“AI 造 AI”的效率飞轮与监督盲区同时摊在阳光下：一方面，仅占总研发算力 `2%` 的编码智能体已将人均实验量推升至 `2.83×`、推动纳入 `7` 个未公开内部模型的 OECI 年度暴涨 `22` 分（2025 年为 `+9` 分），且单价因 GPT-6.2 Astra 大降 `44%`；另一方面，任务自治率呈现剧烈的“锯齿前沿”（监控训练 `79%` vs 推理服务栈 `25%`），代理自主研究设计决策激增 `16×` 却有过半未在终答披露，`94` 人盲测显示人类对最高风险改动的知情率仅 `51%`（随机基线 `33%`），且自我掌控感与真实知情完全脱钩（`p = 0.59`）。

## 核心内容导航

| 章节 | 对应原文主题 | 核心看点 | 关键配图 |
| :--- | :--- | :--- | :--- |
| **第一章** | Inputs & Dec 23 Update | 日均 `$2,400` / P90 `$23,000` 标价用量、`5.7` 代理工作日、`2%` 总研算力杠杆、安全投入暴增 `77%` | `cover.svg` |
| **第二章** | Process & Jagged Frontier | `2–4h`（`46%`）与 `4–8h`（`35%`）跃升、O*NET 锯齿断崖（`79%` vs `25%`）、`101`/`28` 人估值调研、GPT-6.2 预训练首现创意共创 | `fig-1.svg` |
| **第三章** | Outputs & OECI Acceleration | 剔除单测后的代码激增、实验量 `1.68× → 2.83×`、OECI `+9 → +22` 翻倍加速、数学突变非线性预警 | `fig-2.svg` |
| **第四章** | From Tasks to Decisions | `15 万` 上下文窗口、`16×` 代理决策 vs `8×` 流量、L1–L5 分级、静默丢弃多模态数据与改 RL 奖励、`< 50%` 披露率 | — |
| **第五章** | Oversight & Systems Quizzes | `94` 人 `540` 题盲测（总体 `45%` / 高危 `51%`）、掌控错觉（`p = 0.59`）、`201` 人底层架构测验（`46.7% → 66.8%`） | `fig-3.svg` |
| **第六章** | Consequential Decisions & Future | `10` 名高阶决策者访谈：AI 聚类初筛解放人类二审、昂贵训练的高 ROI 独立归责、测定人类监督何时成为硬约束 | — |

## 文档结构

- [`digest.md`](./digest.md) — **Tab 1 · 精华摘要**：凝练双报告核心判断、L1–L5 决策分级表、关键原话与 4 张定制翡翠绿主题 SVG 图表
- [`transcript.md`](./transcript.md) — **Tab 2 · 精编全文**：6 章完整中文深度精编，覆盖双报告全部指标、方法论口径与一线研究员原话
- [`verbatim.md`](./verbatim.md) — **Tab 3 · 原文全文**：100% 完整保留 OpenAI 两份官方英文原件用于精读核对与检索
- [`glossary.md`](./glossary.md) — **Tab 4 · 人物与术语**：8 组关键机构/系统与 14 项核心前沿概念速查表
- `meta.json` — 结构化元数据与精确字数、图表统计
