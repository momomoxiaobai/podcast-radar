# 45 · 在线蒸馏：以 1/10 至 1/30 算力复现推理，从单题泛化到破解持续学习遗忘

> **原文**：[On-Policy Distillation](https://thinkingmachines.ai/blog/on-policy-distillation/) · Thinking Machines Lab: Connectionism（DOI：`10.64434/tml.20251026`）  
> **作者**：Kevin Lu、Thinking Machines Lab  
> **原发布**：2025-10-27 · **更新时间**：2026-12-29  
> **快速导航**：[精华摘要](./digest.md) · [精编全文](./transcript.md) · [原文全文](./verbatim.md) · [人物与术语](./glossary.md)

![Thinking Machines Lab 在线蒸馏封面图](assets/cover.svg)

## 一句话导读

传统后训练长期困于“离线 SFT 有密集信号却误差累积、在线 RL 能在轨纠偏却反馈稀疏”的两难。Kevin Lu 与 Thinking Machines Lab 系统验证了**在线蒸馏（On-Policy Distillation）**——让学生自行采样轨迹，再由教师单次前向逐 token 计算反向 KL 作为负优势值（在 KL 正则化 RL 中仅需一行代码替换）。它不仅在 AIME'24（`60% → 70%`）上仅用 `150` 步即可省下 **`9–30×` FLOPs**（实际 GPU 小时约 `18×`），在同构受控实验里凭 `O(N)` 比特反馈提速 **`50–100×`**、甚至只靠 **`1` 道微积分极限题**逼近教师 AIME'24 成绩，还以“旧版自己当固定教师”破解企业内部助手中训遗忘（`Internal QA 41%`、`IF-eval 83%`），并一针见血揭示了连 `KL = 0` 自采样 SFT 也会因有限批次方差漂移而持续退化的持续学习悖论。

## 核心内容导航

| 章节 | 对应原文小节 | 核心看点 | 关键配图 |
| :--- | :--- | :--- | :--- |
| **第一章** | Introduction / On-policy distillation | 三阶段训练栈、离线 SFT 复合误差与风格空壳、RL 稀疏反馈、国际象棋引擎类比与学术谱系 | `cover.svg`、`fig-1.svg` |
| **第二章** | Implementation | 逐 token 反向 KL 公式（`γ = 0`）、SimpleBench 煎锅冰块“分叉 token”重罚诊断、Tinker 四步一行代码实现、前向 KL 扩支撑前提 | `fig-1.svg` |
| **第三章** | Distillation for reasoning | `Qwen3-8B-Base` 在 OpenThoughts-3 的 `400K → 2M` 对数线性曲线、Qwen3 表 21（`17,920h` vs `1,800h`）、`150` 步省算 `9–30×` 账单与 LoRA 差距收窄（`13% → 6%`） | `fig-2.svg` |
| **第四章** | Distillation for personalization | `Qwen3-8B` 内部文档助手中训遗忘（`IF-eval 85% → 45%`）、`Tulu3` 自采样混训与 LoRA 局限、原版自我教师在线蒸馏实现 `41% / 83%` 双向正迁移 | `fig-3.svg` |
| **第五章** | Discussion（1–3 节） | DeepMath `LoRA r=128` 同构受控实验（`<10` 步 vs `70` 步，省算 `50–100×`）、单道极限题 `20` 步复现 AIME'24、“科研 vs 体育”语义策略搜索洞见 | `fig-2.svg` |
| **第六章** | Discussion（4 节）/ Conclusion | `Qwen3-32B` `T = 1.0` `KL = 0` 自采样 SFT 仍退化的有限批次漂移机理、固定教师在线蒸馏的两阶段持续学习飞轮与未来方向 | `fig-3.svg` |

## 文档结构

- [`digest.md`](./digest.md) — **Tab 1 · 精华摘要**：凝练四大核心结论、推理算力与内部助手双对比表及全部 4 张紫调原创信息图
- [`transcript.md`](./transcript.md) — **Tab 2 · 精编全文**：6 章完整中文技术精编，完整保留反向 KL 公式、Tinker 四步伪代码、三张全景数据表与章节直达锚点
- [`verbatim.md`](./verbatim.md) — **Tab 3 · 原文全文**：100% 完整保留 Thinking Machines Lab 官方英文原版博客
- [`glossary.md`](./glossary.md) — **Tab 4 · 人物与术语**：12 组关键学者/团队与 15 项核心技术概念速查表
- `meta.json` — 结构化元数据与精确字数、图表统计
