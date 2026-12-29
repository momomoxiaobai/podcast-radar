# #41 · Step 3.5 Flash：11B 激活参数打平闭源旗舰，阶跃星辰如何用 S3F1 门控、MTP-3 与 MIS-PO 重绘 Agent 效率边界

> 阶跃星辰（StepFun Team）开源高密度稀疏旗舰 **Step 3.5 Flash** 官方技术报告（arXiv:2602.10604）四标签深度精编：196B-A11B 稀疏 MoE、3:1 增头门控滑窗（S3F1+Head）、MTP-3 投机解码、4,096 卡三类隐性 MoE 失稳破案、MIS-PO 离策略 RL 与 +52.0% 搜索工具增益。

![Step 3.5 Flash 与前沿开源及闭源模型在七项推理与智能体基准上的官方对比](./assets/orig-1.png)

## 阅读导航

- **[精华摘要（digest.md）](./digest.md)** — 核心论断、10 项前沿对决表、官方实证图表与 3 张原创结构化 SVG 信息图。
- **[精编全文（transcript.md）](./transcript.md)** — 六章完整中文精编，详尽还原架构超参、数学推导、Steptron/StepRPC 基建、三类 MoE 失稳根因、MIS-PO 与 FullyAsync RL、5 万代码沙盒、PaCoRe 扩展及三项真实商业实战评测。
- **[原文全文（verbatim.md）](./verbatim.md)** — 100% 完整保留官方 arXiv 英文技术报告全文（含附录 A–E），便于逐句核对与检索。
- **[人物与术语（glossary.md）](./glossary.md)** — 阶跃星辰团队、对标模型与 16 个核心架构/系统/RL 术语速查。

- **原发布**：2026-02-11 · [Step 3.5 Flash: Open Frontier-Level Intelligence with 11B Active Parameters](https://arxiv.org/abs/2602.10604)（StepFun Team）
- **收录更新**：2026-12-29

## 核心看点一览

| 技术支柱 | 核心工程与算法突破 | 关键量化指标 |
| :--- | :--- | :--- |
| **196B-A11B 低时延协同架构** | 45 层骨干（首层 Full + 11 组 `S3F1`）、SWA 增至 96 头 + 头级门控（等价数据相关 Sink）、GQA-8 算力余量、EP 组均衡与克隆式 MTP-3 | 适配 **128GB 工作站**；OpenRouter 首周 Hopper 实测 **~170 tok/s**；256K 算量仅全注意 **~1/2.3（解码）/~1/3（预填充）**；头级门控 100B 均分 **+1.97** |
| **4,096 卡稳定性与 Steptron 基建** | Muon ZeRO-1 整参数重分片、分面料通信调度、StepRPC 异步指标服务器；根治 Polar Express BF16 尖峰、隐性死专家与第 45 层局部激活爆炸 | 17.6T 预训练 **仅 1 次瞬态尖峰**；600 万遥测/步开销压至 **~100ms**；Muon 重分片与通信调度各省 **~5%** 迭代时间；Base SimpleQA **31.6** 越级超 DeepSeek-V3.2-Exp（27.0） |
| **MIS-PO 与 10× 异步智能体 RL** | 双粒度离散二值掩码（Token `[0.5,2]` / 轨迹 `[0.996,1.001]`）、截断值自举、路由置信度 `Σ_k`、GenRM+MetaRM、FullyAsync + 粘性调度、50k 代码沙盒 | 抗 **20% 高截断率**；MetaRM 全榜再提 **0.5%–3%**；搜索 RL 容忍 20 步延迟提速 **~10×**；环境构建成功率 **40%** 沉淀 **50k** 沙盒 |
| **越级前沿表现与端云实战** | PaCoRe（`K = [4, 4, 4, 4]`）测试时扩展、Python 工具推理、`Δ_tool` 工具增益、商业数据分析 / 真实咨询 / Step-GUI 端云协同 | IMO **85.4 / 88.8**、LiveCode **86.4 / 88.9**、τ² **88.2**、GAIA **84.5**、ResearchRubrics **65.3**（超商用旗舰）；`Δ_tool` **`+52.0%`** 行业第一；端云 Step-GUI **`40% → 57%`** |

## 目录资产

- **官方实证图表（1 张）**：`assets/orig-1.png`（7 项推理与智能体核心基准官方对比图，同时作为封面）
- **原创结构化 SVG 信息图（3 张）**：`assets/fig-1.svg`（196B-A11B 架构压缩、S3F1 门控脉动与 MTP-3 投机扇面）、`assets/fig-2.svg`（预训练第 45 层激活爆炸诊断与 MIS-PO 双粒度信任域过滤）、`assets/fig-3.svg`（PaCoRe/上下文管理哑铃跃迁与 `Δ_tool` 工具增益排名）
