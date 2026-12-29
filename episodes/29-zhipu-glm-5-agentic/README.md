# #29 · GLM-5：从“氛围编程”迈向智能体工程，744B 稀疏底座与异步 RL 如何重绘开源边界

> 智谱 AI 与清华大学开源旗舰大模型 GLM-5 官方技术报告（arXiv:2602.15763）四标签深度精编：744B-A40B 稀疏 MoE、20B 低成本无损 DSA 续训、`slime` 全异步智能体 RL、万级可执行沙盒与首日七大国产芯片全栈适配。

![GLM-5 与前沿模型在 8 项 ARC 基准上的官方评测对比](./assets/orig-1.png)

## 阅读导航

- **[精华摘要（digest.md）](./digest.md)** — 核心论断、10 项前沿对决表、3 张原创结构化 SVG 信息图与关键官方实证图表（约 3,800 字）。
- **[精编全文（transcript.md）](./transcript.md)** — 六章完整中文精编译读，还原全量架构超参表、高效注意力消融、IcePop/异步双边裁剪/跨阶段蒸馏数学公式、21 项 ARC 全表、CC-Bench-V2 与国产芯片三层优化栈（约 8,400 字）。
- **[原文全文（verbatim.md）](./verbatim.md)** — 100% 完整保留官方 arXiv 英文技术报告全文，便于逐句核对与专业检索。
- **[人物与术语（glossary.md）](./glossary.md)** — 智谱/清华核心团队、对标前沿模型、七大国产芯片生态与 18 个核心技术概念速查。

- **原始出处**：[GLM-5: from Vibe Coding to Agentic Engineering](https://arxiv.org/abs/2602.15763)（智谱 AI & 清华大学，2026-02-17）

## 核心看点一览

| 技术支柱 | 核心工程与算法突破 | 关键量化指标 |
| :--- | :--- | :--- |
| **744B-A40B 稀疏底座 + DSA** | 256+1 专家（激活 8）、80 层架构、MLA-256 + Muon Split、3 层参数共享 MTP、DSA 仅 1,000 步预热 + 20B 稀疏续训、28.5T 语料与三阶段 200K 扩窗 | 长文注意力算力降 **1.5–2×**；MTP 接收长度 **2.76**（超 DeepSeek-V3.2 的 2.55）；128K MQ-NIAH **100.0**、SQuAD **86.0** |
| **`slime` 全异步解耦 RL** | Rollout 与 Trainer GPU 物理分离、PD 分离、FP8+MTP、DP 感知一致哈希路由、TITO 网关、直接双边裁剪、确定性 `torch.topk` + 冻结索引器、跨阶段在线蒸馏 | 支持 **1,000+ 并发轨迹**；分层上下文管理将 BrowseComp 从 `55.3%` 推至 **`75.9%`**；幻灯片 16:9 合规率 `40% → 92%` |
| **万级沙盒与真实工程评测** | 超 10,000 个 9 语种 RepoLaunch SWE 沙盒、Harbor 终端合成（Docker 构建率 > 90%）、200 万网页知识图谱、CC-Bench-V2 与 Playwright Agent-as-a-Judge | Intelligence Index v4.0 首个开源 **50 分**；SWE-Verified **77.8**；Vending-Bench 2 **$4,432**；前端 BSR **98.0%**、大仓探索 **65.6%** |
| **七大国产芯片首日全栈适配** | 覆盖昇腾、摩尔线程、海光、寒武纪、昆仑芯、沐曦、燧原；昇腾 Atlas 800T A3 落地 W4A8/W8A8（QuaRot）、MLAPO 13 合 1 融合算子与异步调度 + FlashComm | **单机承载 744B 旗舰**，性能比肩国际双卡集群，**长序列部署成本直降 50%**；OpenRouter“Pony Alpha”盲测 25% 被误认为 Claude Sonnet 5 |

## 目录资产

- **原创结构化 SVG 信息图（3 张）**：`assets/fig-1.svg`（范式双轨与稀疏压缩漏斗）、`assets/fig-2.svg`（`slime` 异步解耦双环引擎）、`assets/fig-3.svg`（六维前沿能力雷达与国产芯片全栈优化阶梯）
- **官方实证图表（6 张）**：`assets/orig-1.png`（8 项 ARC 基准对比）、`assets/orig-aa.png`（Intelligence Index v4.0 排名）、`assets/orig-2.png`（CC-Bench-V2 评测）、`assets/orig-3.jpeg`（Vending-Bench 2 365 天余额曲线）、`assets/orig-4.jpeg`（LMArena Code Arena 榜单）、`assets/orig-judge.png`（Agent-as-a-Judge 流水线）
