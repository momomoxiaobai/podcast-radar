# 35 · DeepSeek-V4.1-Flash：把 KV 缓存压缩推向极限，8B/16B 轻量激活多线反超闭源旗舰

> DeepSeek-AI 百万上下文多模态 MoE 技术报告深度精编：CED 因果编解码砍半预填充、CSA2 + FP4 把全局 KV 压至 890 B/token（降 437×）、SWA 有界重放将 SSD 持久化压缩至 1/8，以及 45T 预训练与百万沙盒 RL 的全栈工程剖析。

![DeepSeek-V4.1-Flash 封面图：KV 缓存三级压缩与 8B/16B 编解码架构](./assets/cover.svg)

- **阅读导航**：[精华摘要（digest.md）](./digest.md) · [精编全文（transcript.md）](./transcript.md) · [原文全文（verbatim.md）](./verbatim.md) · [人物与术语（glossary.md）](./glossary.md)
- **原始出处**：[DeepSeek-V4.1-Flash: Pushing the Limits of KV Cache Compression](https://arxiv.org/abs/2609.19969)（DeepSeek-AI · arXiv:2609.19969）
- **原发布**：2026-09-17 · **更新时间**：2026-12-29

## 核心速览

2026 年 9 月 17 日，DeepSeek-AI 发布原生多模态混合专家模型 **DeepSeek-V4.1-Flash**（552B 骨干参数 + 196B Engram 参数，支持 1M 上下文）并开源模型权重。针对长程智能体负载高度重输入、KV 缓存全面挤压 HBM 与 SSD 容量带宽的现实瓶颈，团队在架构、精度与系统部署三个层面同步推进极限压缩：通过 **CED** 实现预填充仅激活 **8B**（解码 **16B**）；通过 **CSA2**（40 层仅 4 层生成全局 KV）叠加 **FP4 主 KV 量化**将全局缓存压至 **890 B/token**（较 V4-Flash 降 4×、较 V1 降 437×）；通过 **10% 宿主 DRAM 短 TTL 池 + 128-token SWA 有界重放**将持久化 SSD 足迹压至 V4-Flash 的 **1/8**。配合 45T 原生多模态预训练、数据与环境工厂及 DSec 百万沙盒异步 RL，模型在 Terminal-Bench 2.1（**90.6%**）、DeepSWE v1.1（**74.2%**）、Automation-Bench（**54.8%**）、HLE 带工具（**63.9%**）与 CyberGym（**88.1%**）上多线领跑，胜任超 95% 的真实日常任务。

## 核心亮点与关键指标

| 技术支柱 | 核心机制 | 关键量化指标 |
| :--- | :--- | :--- |
| **极限 KV 压缩与算子融合** | CED（20+20 层）+ 纯 CSA2（4 Full / 4 Reindex / 30 Reuse）+ 分层索引器 + FP4 QAT + SWA 有界重放 | 全局 KV **890 B/token**（1/4× V4-Flash · 1/437× V1）；持久化 SSD **1/8×**；4K→1M 解码 FLOPs **仅 +1/4**；Reuse 层 **15 预填充 / 11 解码 kernel** |
| **高效架构与优化器扩展** | Single-Pass mHC（Mega-mHC）+ 196B Engram + DSpark 5 草稿投机解码 + Head-wise Muon + Sinkhorn 均衡 | Mega-mHC 激活显存流量 **减半至 (2n+2)d**；Sinkhorn 单动量缓冲替代 Adam；DeepSeek-ViT 3×3 降采样 **9×** 支持 1344² |
| **45T 预训练与基座效率** | 7:1 文本/原生多模态语料 + 64K 原生稀疏起训（34T 扩 1M）+ 零训练不稳定 | 以 **1/3 总参、1/4 激活参**追平 V4-Pro-Base；内部研发留出集 BPB 领先 **5%–10%**；MMLU-Pro **74.1** · HumanEval **79.4** |
| **后训练工厂与 DSec 沙盒** | 零算法创新（SFT→RL→40+ 异构教师 OPD）+ 自动化任务工厂 + DSec 松弛一致性调度 + 标量努力度 1–100 | DSec 单节点 **2,500+ 活跃容器**（原 ~1,000）；努力度 **60–80 甜区**不到半价拿回绝大部分精度；API 预设 **50 / 75 / 100** |
| **全栈智能体与多智能体协作** | 6 大家族 8 种脚手架泛化验证 + DeepSeek Harness Agent Team（DAG 关键路径延迟惩罚） | TB 2.1 **90.6%** · DeepSWE v1.1 **74.2%** · Automation-Bench **54.8%** · CyberGym **88.1%**；多智能体把 ProgramBench 从 **20.39% → 30.04%** |

## 目录资产

- **原创结构化 SVG 封面与信息图（4 张，Indigo 主题，0 QA 警告）**：
  - `assets/cover.svg`：DeepSeek-V4.1-Flash 代际 KV 压缩漏斗与三大支柱封面图（760×420）
  - `assets/fig-1.svg`：CED + CSA2 40 层联合拓扑与解码器分层稀疏索引器（16,384 固定候选池）
  - `assets/fig-2.svg`：架构 × 精度 × 部署三级乘法压缩流水（HBM 1/4× 与 SSD 持久化 1/8×）
  - `assets/fig-3.svg`：五大核心智能体基准哑铃图与标量推理努力度（25→100）性价比甜区前沿
