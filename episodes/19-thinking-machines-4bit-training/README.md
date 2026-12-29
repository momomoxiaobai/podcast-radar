# 19 · 端到端 4-Bit 训练成真：Thinking Machines 如何用原生 NVFP4 把预训练到 RL 提速 20%

> **原文**：[End-to-End 4-Bit Training](https://thinkingmachines.ai/blog/end-to-end-4-bit-training/) · Thinking Machines Lab: Connectionism · 2026 年 11 月 13 日
>
> **作者**：Jack Cook & Thinking Machines Lab
>
> **导航**：[精华摘要](./digest.md) · [精编全文](./transcript.md) · [原文全文](./verbatim.md) · [人物与术语](./glossary.md)

![端到端 4-Bit 训练：Thinking Machines Lab 技术封面](assets/cover.svg)

## 一句话核心判断

**原生 4-Bit 训练正式跨过工业级门槛：Thinking Machines Lab 在 NVIDIA GB300 NVL72 上为大模型 Inkling 2 Small 打造了一套从预训练第一步贯通至 RL 最终采样的统一 4-Bit 配方，靠“前向 NVFP4 + 反向硬件随机舍入 MXFP8 + 32D RHT/S2F6 量化通信 + BBBK 融合内核”四重协同，仅用 68 小时完成预训练，并在最大规模作业中斩获预训练 +8% 与 RL +20% 墙钟提速，同时免去交付后校准。**

## 文档导航

| 标签页 | 文件 | 内容定位 |
| :--- | :--- | :--- |
| **Tab 1 · 精华摘要** | [digest.md](./digest.md) | 4 大核心技术支柱、格式对比表、原句摘录与 4 幅矢量图解（约 3,960 字） |
| **Tab 2 · 精编全文** | [transcript.md](./transcript.md) | 完整覆盖原文全 6 章的深度中文精编译读，含比特公式、算例与 PTX 汇编（约 9,060 字） |
| **Tab 3 · 原文全文** | [verbatim.md](./verbatim.md) | 100% 保留官方原始英文全文，供精读核对与检索 |
| **Tab 4 · 人物与术语** | [glossary.md](./glossary.md) | 作者机构、关联论文（DeepSeek-V4 / TetraJet-v2 / Quartet II / Composer 2）与 12 项核心术语速查 |

## 核心看点一览

| 技术维度 | 关键破局 | 配套图解 |
| :--- | :--- | :--- |
| **格式与阶段切分** | GB300 上 NVFP4（4.5 bit / 15 PFLOPS）较 BF16 省 3.6× 位宽、快 6×；按四阶段误差/偏差风险精准配比 | [fig-1.svg](assets/fig-1.svg) |
| **无偏反向矩阵乘** | 放弃 `16×16` 位级相等执念，通过高精转置 + 硬件随机舍入守住期望相等 `E[w_q] = E[(w_q^T)^T]` 并切至 MXFP8 | [fig-2.svg](assets/fig-2.svg) |
| **突破通信墙** | 直面 `16,000 FLOPs/B` NVLink 屋顶线：NVFP4 Dispatch + 32D RHT + 块缩放 S2F6 Combine（PTX 融合，带宽省半且零掉点） | [fig-2.svg](assets/fig-2.svg) |
| **BBBK 与端到端收益** | `2SM UMMA (K=96)` + 6+7 级流水 + ALU 融合同步打满全管线；68 小时预训练、RL +20% 奖励无损、零校准交付 | [fig-3.svg](assets/fig-3.svg) |
