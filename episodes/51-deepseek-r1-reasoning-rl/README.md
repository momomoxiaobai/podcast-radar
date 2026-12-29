# #51 · DeepSeek-R1：仅靠纯强化学习唤醒长思维链，29.4 万美元如何改写推理模型格局

> DeepSeek-AI 里程碑式推理大模型技术报告（arXiv:2501.12948，MIT 开源协议）四标签深度精编：跳过人工示范的 R1-Zero 与 GRPO 无 Critic 演化、“顿悟时刻”、四阶段后训练与 `$294K` 成本账单、800K 轨迹蒸馏降维打击、PRM/MCTS 失败复盘与 50 语种/越狱安全全景。

![DeepSeek-R1 纯强化学习唤醒长思维链封面图](./assets/cover.svg)

## 阅读导航

- **[精华摘要（digest.md）](./digest.md)** — 核心结论提炼、21 项主流基准核心对决表、4 张原创 Emerald 主题信息图与 3 张官方实证图表。
- **[精编全文（transcript.md）](./transcript.md)** — 六章完整中文精编，覆盖 GRPO 公式与消融、四阶段配方与 Table 3/5/7/8/15/16 全量数据、测试时算力缩放、失败路线复盘与全维度安全评测。
- **[原文全文（verbatim.md）](./verbatim.md)** — 100% 原貌保留官方英文技术报告及全部附录（Appendix A–J），便于逐句核对与深度检索。
- **[人物与术语（glossary.md）](./glossary.md)** — 核心贡献团队职责分工、对标模型机构与 16 个核心 RL 推理概念速查。

- **原发布**：2025-01-22 · [DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning](https://arxiv.org/abs/2501.12948)（DeepSeek-AI）
- **更新时间**：2026-12-29

## 核心看点一览

| 技术维度 | 核心机制与突破 | 关键实证指标 |
| :--- | :--- | :--- |
| **R1-Zero 与 GRPO 纯 RL** | 零 SFT 直接从 671B V3-Base 起步；GRPO 省去等大 Critic 模型并以无偏 KL 入 Loss；纯规则奖励（正确性+格式）跑 10,400 步 | AIME 2024 Pass@1 `15.6% → 77.9%`（Cons@16 `86.7%`）；MATH Level 5 `0.55 → 0.90`；8.2K 步扩窗至 65K，反思词激增 **5–7×** |
| **R1 四阶段流水线与账单** | 冷启动 SFT → 推理 RL（80K 题、`ε = 10`、语言一致）→ 804,745 条全量 SFT → 全场景 RL（仅末 400 步开偏好 RM 防作弊） | 后训练总耗 **147K H800 GPU 小时（$294K）**；AlpacaEval 2.0 冲至 **`87.6%`**、ArenaHard **`92.3%`**、Codeforces **`2,029`（96.3%）** |
| **全球对标与防污染泛化** | 仅数学语料即执行 10-gram 过滤删 600 万条；盲考全新未见 AIME 2025 与 Chatbot Arena 双盲评测 | AIME 2024 **`79.8%`**、MATH-500 **`97.3%`**、LiveCodeBench **`65.9%`**；USAMO 指数 **`256.7`** 过线；Chatbot Arena 风格控制 **并列 #1** |
| **800K 蒸馏与复现教训** | 纯 SFT 蒸馏 Qwen/Llama 六款 1.5B–70B 稠密小模型；公开 32B 同底座对照、基座容量门槛、PRM/MCTS 失败及 2,232 越狱压测 | **1.5B 数学反超 GPT-4o & Claude-3.5**；32B 蒸馏（`72.6%`）完胜万步纯 RL（`47.0%`）；裸权重越狱不安全率 `85.9%` → 加风控降至 **`4.3%`** |

## 目录资产

- **原创结构化 SVG 信息图（4 张，Emerald 主题，0 QA 警告）**：`assets/cover.svg`（封面全景）、`assets/fig-1.svg`（PPO vs GRPO 结构对比与 R1-Zero 涌现曲线）、`assets/fig-2.svg`（R1 四阶段流水线与五检查点曲线）、`assets/fig-3.svg`（蒸馏尺寸效率前沿与 32B 蒸馏 vs 纯 RL 哑铃对比）
- **官方实证图表（3 张）**：`assets/orig-1.png`（PPO vs GRPO MATH 消融曲线）、`assets/orig-2.png`（Chatbot Arena 风格控制榜首快照）、`assets/orig-3.png`（Chatbot Arena 分任务八项第一总览）
