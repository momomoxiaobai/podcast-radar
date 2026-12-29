# 37 · DeepSeek-V4：百万上下文算力直降 73%、KV 压缩至一成，如何重塑开源长文与推理边界

> DeepSeek-V4 官方技术报告深度精编：CSA + HCA 混合注意力、mHC 流形残差、混合 Newton-Schulz Muon、MegaMoE 波次融合与全词表多师在线蒸馏（OPD）。

![DeepSeek-V4 百万上下文推理算力与 KV 缓存开销对比封面图](./assets/cover.svg)

- **阅读导航**：[精华摘要（digest.md）](./digest.md) · [精编全文（transcript.md）](./transcript.md) · [原文全文（verbatim.md）](./verbatim.md) · [人物与术语（glossary.md）](./glossary.md)
- **原始出处**：[DeepSeek-V4: Towards Highly Efficient Million-Token Context Intelligence](https://arxiv.org/abs/2606.19348)（DeepSeek-AI，arXiv:2606.19348）
- **原发布**：2026-04-26 ｜ **更新时间**：2026-12-29

## 核心速览

2026 年 4 月 26 日，DeepSeek-AI 发布 **DeepSeek-V4** 系列预览版，包含两款原生支持 **100 万 Token（1M）上下文**的 MoE 开源模型：**DeepSeek-V4-Pro**（1.6T 总参 / 49B 激活，33T 预训练）与 **DeepSeek-V4-Flash**（284B 总参 / 13B 激活，32T 预训练）。通过交替排布的 **CSA + HCA 混合注意力**、**mHC 流形约束超连接**与 **Muon 优化器**，叠加 **MegaMoE 单核波次融合**、**TileLang + Z3 形式化编译**、**全链路确定性算子**与**全词表多师在线蒸馏（OPD）**，V4-Pro 在 1M 上下文下仅需 DeepSeek-V3.2 单 Token 推理算力的 **27%** 与 KV 缓存的 **10%**（相对 BF16 GQA8 基线 KV 仅约 **2%**），并刷新开源模型在世界知识、竞赛编程、形式化数学与 1M 长文上的多项上限。

## 核心亮点与关键指标

| 技术支柱 | 核心机制 | 关键量化指标 |
| :--- | :--- | :--- |
| **混合注意力与 mHC 架构** | CSA（`m=4` 重叠压缩 + FP4 闪电索引 Top-k 512/1024）与 HCA（`m'=128` 稠密压缩）交替 + 128 窗 SWA + `-i` 逆 RoPE + mHC 双随机流形（Sinkhorn 20 步）+ 混合 8+2 Muon | 1M 语境相对 V3.2：Pro **27% FLOPs / 10% KV**，Flash **10% FLOPs / 7% KV**；相对 BF16 GQA8 KV 仅约 **2%**；mHC 墙钟开销仅 **6.7%** |
| **全栈软硬协同基建** | MegaMoE 波次融合核、TileLang Host Codegen + Z3 QF_NIA 求解、批不变双核解码 + DeepGEMM、混合 ZeRO-Muon、TorchFX 零拷贝检查点与异构 KV 三级落盘 | GPU & 昇腾 NPU 通用提速 **1.50–1.73×**、RL 最高 **1.96×**；算通比平衡点 **`C/B ≤ 6144 FLOPs/Byte`**；CPU 校验 **低于 1μs** |
| **稳态预训练与全词表 OPD** | 32T–33T 预训练叠加预期路由与 SwiGLU 钳位；10+ 领域专家（GRPO + 自审 GRM）经末层隐态重构执行全词表逆 KL 蒸馏；MXFP4 QAT + WAL 容错 + Rust DSec 沙盒 | 索引分 BF16 换 Top-k **2× 提速 / 99.7% 召回**；DSec 单集群承载**数十万沙盒**；6 个 Quick Instruction 复用 KV 降 TTFT |
| **22 项基准与真实业务盲测** | 覆盖世界知识、竞赛编程、Lean 4 形式化数学、1M 长文检索、工具 Agent 及中文写作/白领/内部 R&D 实测 | Codeforces **3206 Elo**（人类 23 名）；Putnam-2025 **120/120**；SimpleQA-V **57.9**；MRCR 1M **83.5**；中文写作胜率 **62.7% / 77.5%**；内部 R&D 通过率 **67%** |

## 目录资产

- **原创封面与结构化 SVG 信息图（4 张）**：`assets/cover.svg`（1M 上下文单 Token 算力与 KV 效率跨越）、`assets/fig-1.svg`（CSA/HCA 双通道压缩与 mHC 流形残差架构）、`assets/fig-2.svg`（MegaMoE 波次重叠流水线与 `6144 FLOPs/Byte` 算通比平衡点）、`assets/fig-3.svg`（三档思考预算能力跃迁哑铃图与全词表多师 OPD 底座）
