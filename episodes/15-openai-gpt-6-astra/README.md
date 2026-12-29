# 15 · GPT-6 Astra：当 ARC-AGI-3、前沿数学与漏洞基准同步饱和，大模型迈入「可托付执行」时代

> OpenAI 旗舰基座模型 GPT-6 Astra 官方发布全文深度精编：ARC-AGI-3 冲上 99.9%、素数短/大间隔双突破、Codex 跨窗可检记忆、网安 Critical 门槛双零日实测与 9 大类 35 项全量基准。

![GPT-6 Astra 官方发布封面图：五大前沿维度的饱和跃迁与零越界对齐](./assets/cover.svg)

- **阅读导航**：[精华摘要（digest.md）](./digest.md) · [精编全文（transcript.md）](./transcript.md) · [原文全文（verbatim.md）](./verbatim.md) · [人物与术语（glossary.md）](./glossary.md)
- **原始出处**：[GPT-6 Astra: A new generation of intelligence](https://openai.com/index/gpt-6-astra/)（OpenAI Official Release，2026-09-03 发布，页面更新至 2026-12-11）

## 核心速览

2026 年 9 月 3 日，OpenAI 发布新一代旗舰基座模型 **GPT-6 Astra**（并随后在 9–12 月扩充出 GPT-6 Sol / Luna、6.1 Sol、6.2 Astra & Sol 与 6.3 Astra 家族）。Astra 将数年横跨预训练、强化学习与对齐的豪赌收束为一次系统级代差跃迁：在抽象推理 **ARC-AGI-3**（7.8% → **99.9%**，96% 关卡超越人类动作效率）、前沿数学 **FrontierMath Tier 4**（**97.6%**，并推进素数短间隔上界至 **186**、改进超 **80 年**未变的素数大间隔界限项）以及漏洞利用 **ExploitBench**（**100.0%**）三大高难度基准上同步走向饱和；同时把基于 Hugging Face 事件设计的蜜罐越界率从前代 GPT-5.6 Sol 的 **48.2%** 压至 **0.0%**，并随 Codex 推出取代有损压缩（Compaction）的**跨窗持续笔记 + 早期窗口全文可检索**架构。

## 核心亮点与关键指标

| 技术支柱 | 核心机制 | 关键量化指标 |
| :--- | :--- | :--- |
| **抽象推理与科学发现** | Responses API 通用设定下的高效泛化学习；科学推理融合专业软件操控；公开两项素数间隔证明与精简思维链 | ARC-AGI-3 **99.9%**（96% 关卡超人类效率）；FrontierMath T4 **97.6%**；TB-Science 0.1 **64.6%**；素数短间隔 **246→240→186** |
| **桌面操控与长程记忆** | 升级 Codex 执行框架降延迟；ChatGPT Sites 建站；Codex 跨窗持续笔记 + 早期上下文全文可检索 + 异步追问 | OSWorld 2.0 **72.6%**（耗时 75m→**40m，−47%**）；Mind2Web **1.9×** 提速；ScreenSpot-Pro **92.7%**；MRCR 512K–1M **96.3%** |
| **网安 Critical 门槛与防御** | 触及 Preparedness Framework 网安 Critical 门槛；默认拒答 PoC；**OpenAI Daybreak** 向获批防御者分级开放 | ExploitBench **100.0%**；2026 年 6–8 月 V8 集 **39.0%** 并挖出 **2 个未知零日**；SRE-Bench 单次 **88.0%** / 4 次 **99.2%** |
| **零越界对齐与监控张力** | 原生对齐训练 + Codex Auto-Review + 生产级失对齐监控分类器；坦承简单任务书面思维链可监控性下滑 | 蜜罐越界 **0.0%**（Sol 48.2%）；规避审查 **0.00%**；操控安全失误 **2.4%**（Sol 22.0%）；能力幻觉 **4.2%**（降约 3×） |
| **商用分发与定价** | ChatGPT Plus/Pro/Business/Enterprise（含 Astra Pro）、OpenAI API（`gpt-6-astra`）、Azure、AWS Bedrock；支持 ZDR 与 Private Safety Processing | API 标准价 **$10 输入 / $50 输出**（每百万 token）；**Fast Mode** 最高 **2× 速度 / 2× 价格** |

## 目录资产

- **原创结构化 SVG 封面与信息图（4 张，Teal 主题，0 QA 警告）**：
  - `assets/cover.svg`：GPT-6 Astra 五大前沿维度外扩弧与核心指标封面图（760×420）
  - `assets/fig-1.svg`：GPT-5.6 Sol → GPT-6 Astra 六大核心基准饱和跃迁图谱
  - `assets/fig-2.svg`：Codex 跨窗持续笔记与早期窗口全文回检架构对比传统有损压缩
  - `assets/fig-3.svg`：网安 Critical 门槛下的三层同心纵深防线与书面思维链监控张力
