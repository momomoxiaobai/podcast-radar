# #82 · Meta FAIR V-JEPA 2：用 100 万小时视频与 62 小时无标注交互，跑通物理世界的理解、预测与零样本规划

> Meta FAIR 自监督视频世界模型里程碑技术报告（arXiv:2506.09985，开源代码 [facebookresearch/vjepa2](https://github.com/facebookresearch/vjepa2)）四标签深度精编：100 万小时视频与 VM22M 聚类清洗、3D-RoPE 与 `8.4×` 渐进降温提速、仅用 62 小时无标注 DROID 的 V-JEPA 2-AC 零样本双实验室机械臂规划（较 Cosmos 快 15 倍）、EK100 动作预判 `+44%` 跃升，以及打破「必须用语言预训练」铁律的 8B 视频问答五项 SOTA。

![Meta FAIR V-JEPA 2 世界模型全景封面图](./assets/cover.svg)

## 阅读导航

- **[精华摘要（digest.md）](./digest.md)** — 核心结论提炼、零样本机械臂三方对决总表、4 张原创 Violet 主题信息图与官方总览架构图。
- **[精编全文（transcript.md）](./transcript.md)** — 六章系统中文精编，覆盖公式 1–5 推导、VM22M 清洗管线、300M 块因果预测器、全部真机/分类/预判/VidQA 实测表、相机旋转自校准与未来分层世界模型路线图。
- **[原文全文（verbatim.md）](./verbatim.md)** — 100% 原貌保留官方英文技术报告正文（Section 1–9）及全部附录（Appendix A–E），便于逐句核对与深度检索。
- **[人物与术语（glossary.md）](./glossary.md)** — Meta FAIR 核心主创、对标模型与数据集及 16 个核心潜空间世界模型术语速查。

- **原发布**：2025-06-11 · [V-JEPA 2: Self-Supervised Video Models Enable Understanding, Prediction and Planning](https://arxiv.org/abs/2506.09985)（Meta FAIR）
- **更新时间**：2026-12-29

## 核心看点一览

| 技术维度 | 核心机制与突破 | 关键实证指标 |
| :--- | :--- | :--- |
| **百万小时自监督预训练** | 潜空间掩码去噪 + EMA/Stop-Grad + 3D-RoPE；YT1B 3.16 亿场景聚类筛留 1.15 亿；前 240K 步 `16f·256px` + 末 12K 步 `64f·384px` 渐进降温 | 六任务分类均分 `+4.0` 至 **`88.2%`**；渐进降温节省 **`8.4×`** GPU 算力（避开 ~60 GPU-年） |
| **V-JEPA 2-AC 零样本规划** | 冻结 1B ViT-g + 300M 块因果预测器；仅用不足 **62 小时**无奖励/无标签 DROID；Teacher Forcing + 2 步 Rollout 损失 + CEM 能量最小化 | 双未见实验室 Franka 零样本抓放水杯 **`80%`** / 方盒 **`65%`**（Octo `15%/10%`）；单步 **`16 秒`**，比 Cosmos 7B（`4 分钟`）**快 15 倍** |
| **视觉理解与动作预判** | 冻结骨干 + 4 层注意力探针（Diving-48/Jester 融合 4 层特征）；EK100 拼接编码器与未来 1 秒预测器特征配 3 查询 Token + Focal Loss | SSv2 **`77.3%`**、Diving-48 **`90.2%`**、Jester **`97.8%`**；EK100 Recall@5 **`39.7`**，相对前 SOTA（8B PlausiVL `27.6`）跃升 **`+44%`** |
| **纯视频 8B 视频问答 SOTA** | 业内首个无语言预训练视频编码器对接 LLM（非分词早融合 + Dynamic $S^2$ 切片）；18M 受控对齐 Qwen2-7B，88.5M 全量对齐 Llama 3.1 8B | 受控均分 **`52.3`** 完胜 PE-G（`49.1`）/ SigLIP2（`48.1`）/ DINOv2（`45.7`）；8B 全量均分 **`59.5`**，PerceptionTest **`84.0`**、MVP **`44.5`**、TempCompass **`76.9`**、TemporalBench **`36.7`**、TOMATO **`40.3`** 五榜夺冠 |

## 目录资产

- **原创结构化 SVG 信息图（4 张，Violet 主题，0 QA 警告）**：`assets/cover.svg`（两阶段潜空间世界模型全景封面）、`assets/fig-1.svg`（四大缩放瀑布台阶与 `8.4×` 渐进降温提速）、`assets/fig-2.svg`（平滑局部凸能量谷、三阶段子目标闭环与真机操控哑铃/耗时对比）、`assets/fig-3.svg`（外观 vs 运动二维象限、EK100 线性预测缩放与 8B VidQA 五项净增益）
- **官方原版论文图表（4 张）**：`assets/orig-1.png`（Figure 1 两阶段训练与三大下游能力总览）、`assets/orig-2.png`（Figure 2 Left V-JEPA 2 掩码去噪架构）、`assets/orig-3.png`（Figure 2 Right V-JEPA 2-AC 动作条件后训练架构）、`assets/orig-4.png`（Figure 6 Left V-JEPA 2-AC Teacher Forcing 损失与时间因果注意力机制）
