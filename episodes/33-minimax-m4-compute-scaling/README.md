# #33 · MiniMax-M4：2.74T 稀疏多模态与软硬协同，如何在算力约束下逼近闭源前沿

> MiniMax 开源权重、原生多模态 2.74T-A66B MoE 旗舰技术报告（arXiv:2612.11484）四标签深度精编：MSA2 硬件对齐稀疏注意力、MFlashKV 4 KiB 页直卸 SSD、国产超节点功耗墙编程、MSynth/Mill 造题与 28 专家先扩后聚 MOPD。

![MiniMax-M4 核心架构参数、Ascend 950DT 推理吞吐、27/30 榜单成绩与算力配比总览](./assets/cover.svg)

## 阅读导航

- **[精华摘要（digest.md）](./digest.md)** — 核心论断、五大能力板块对比表、3 张原创结构化 SVG 信息图与代表性官方图表（约 3,400 字）。
- **[精编全文（transcript.md）](./transcript.md)** — 六章完整中文精编，还原 MSA2 屋顶线与反向访存推导、功耗墙编程、AFD/Fast MegaEngine、MSynth+Mill、28 专家表、MOPD 动量动力学、30 项前沿基准全表、五大真实世界硬核交付与 8 条坦诚局限（约 8,300 字）。
- **[原文全文（verbatim.md）](./verbatim.md)** — 100% 完整保留官方 arXiv 英文技术报告全文，便于逐句核对与专业检索。
- **[人物与术语（glossary.md）](./glossary.md)** — 核心研发/合作机构、对标前沿模型、国产超节点与 17 个硬核系统/算法术语速查。

- **原始出处**：[MiniMax-M4: Scaling Model Intelligence Under Compute Constraints](https://arxiv.org/abs/2612.11484)（MiniMax）
- **原发布**：2026-12-07 · **更新时间**：2026-12-29

## 核心看点一览

| 技术支柱 | 核心工程与算法突破 | 关键量化指标 |
| :--- | :--- | :--- |
| **MSA2 + MFlashKV 硬件对齐底座** | `2.74T` 总参（`66B` 激活）、`128Q:1KV` 共享 MQA（`192` 维免旋转 V）、`16-token × 256维 × 8bit = 4 KiB` 精确对齐 SSD 页、`4×` 压缩索引器与两层前瞻无轮询 GPU 异步预取 | 相对 MSA 吞吐达 **3.98×**（BF16 前向）/ **4.48×**（FP8 预填充）/ **8.00×**（FP8 解码）；KV 占用降 **4×**、选择粒度细 **8×** |
| **功耗墙编程与全栈异构推理** | 真武 M890 / 昇腾 950DT 投机在线 Softmax、前瞻索引器剥离、TP GEMM 融合；功耗感知能耗调优；AFD + EP16；Fast MegaEngine 136 个链式常驻巨核 | Ascend 950DT（`0.50×` HBM / `0.13×` FP4 vs GB300）跑出 **1,589 tps/chip**（@100 tps/user）；输出投影降能耗提频降延迟近 **6%** |
| **MSynth/Mill 与 28 专家先扩后聚** | Harbor 三元组标准 + 三靶向管线 + Mill 隔离精炼；28 专家并行 FP4 CISPO + 联合长度/轮次惩罚；MOPD `Muon β=0.80` + 分阶段地平线扩窗；Forge 闭环预测调度 + `1%–10%` 增量权重热切 | 中期/RL 仅各占预训练 **20% / 21%**；联合惩罚省 **~20%** token 且全挡提分；分阶段 MOPD 不足 **40%** 预算追平/微超专家；预测式 P/D 热切吞吐 **+51%**、P99 陈旧度 **−68%** |
| **30 项前沿基准与五大真实交付** | 覆盖编程、研究系统、通用智能体、芯片与金融商业 30 项标准榜单，外加 3D/游戏/Code2Video、密码分析、10 仓审计、`Finance-Last-Exam` 与 7nm EDA/FPGA 实机跑活 MiniMax-H3 | **27/30 开源第一**；金融 **7/7** 全胜（Frontier Finance **64.1** 反超 Opus 5.5）；OSWorld **80.0**；Razavi **94.3**；精算包 **20,815** 零错公式；FPGA **100 MHz / 4,920 万**逐比特向量实机驱动 **33.1B** 视频模型 |

## 目录资产

- **原创结构化 SVG 信息图（4 张）**：`assets/cover.svg`（MiniMax-M4 封面总览）、`assets/fig-1.svg`（MSA2 两层前瞻与 MFlashKV 异步流水线及核吞吐倍率）、`assets/fig-2.svg`（先扩后聚 28 专家并行 RL 与 MOPD 分阶段扩窗收敛）、`assets/fig-3.svg`（六大前沿基准开源跃升哑铃图与 Forge 系统增益）
- **官方实证图表（4 张）**：`assets/orig-1.png`（arXiv Fig 14：MSynth 任务合成体系）、`assets/orig-2.png`（arXiv Fig 15：Mill 四阶段精炼环）、`assets/orig-3.png`（arXiv Fig 29：石拱桥与 200 钩提花机 3D 制品）、`assets/orig-4.png`（arXiv Fig 30：Grey Tide 港口游戏与勃朗峰滑雪高程残差）
