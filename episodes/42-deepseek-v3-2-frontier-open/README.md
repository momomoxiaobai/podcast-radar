# #42 · DeepSeek-V3.2：用稀疏注意力、超 10% 算力 RL 与 8.5 万合成环境，把开源拉回闭源前沿

> **原文**：[DeepSeek-V3.2: Pushing the Frontier of Open Large Language Models](https://arxiv.org/abs/2512.02556) · DeepSeek-AI 官方技术报告（arXiv:2512.02556）
>
> **作者**：DeepSeek-AI（Research & Engineering 190 余人）
>
> **原发布**：2025-12-02 · **更新时间**：2026-12-29

![DeepSeek-V3.2 技术报告封面图：三大引擎重塑开源前沿](assets/cover.svg)

## 导航

- **[精华摘要（digest.md）](./digest.md)** — 核心论断、三大技术引擎拆解、前沿模型基准对比表与 4 张原创矢量信息图。
- **[精编全文（transcript.md）](./transcript.md)** — 六章完整中文精编译读，系统还原原文全部核心公式、两阶段续训、GRPO 四重护栏、19 项主基准全表、四金奥赛协议及消融实验。
- **[原文全文（verbatim.md）](./verbatim.md)** — 官方 arXiv HTML 完整英文技术报告（零删减）。
- **[人物与术语（glossary.md）](./glossary.md)** — 关键机构、参照模型与 14 个核心架构/强化学习概念速查。

## 核心看点一览

2025 年 12 月 2 日，DeepSeek-AI 发布 **DeepSeek-V3.2** 及其高算力实验版 **DeepSeek-V3.2-Speciale** 技术报告，直面开源模型在原生注意力效率、后训练算力投入与智能体泛化上的三大结构性短板，用一套环环相扣的系统工程将开源重新推回闭源前沿。

| 维度 | 核心数据与工程亮点 |
| :--- | :--- |
| **DSA 稀疏注意力** | 在 MLA（MQA 模式）下引入 FP8 ReLU 闪电索引器与 `Top-k = 2048` 细粒度筛选，主注意力由 $O(L^2)$ 降至 $O(Lk)$；经 `2.1B` 稠密预热 + `943.7B` 梯度解耦稀疏续训，Elo 持平且 `AA-LCR` 反升 4 分 |
| **超 10% 算力混合 RL** | 后训练算力突破预训练总成本 10%；6 大专精领域蒸馏合入单阶段混合 GRPO，依托**无偏 KL 估计、离策略序列掩码、Keep Routing 与 Keep Sampling Mask** 四大护栏保障稳态缩放 |
| **工具思考与 8.5 万合成任务** | 重写工具调用思考持久化协议（仅新用户消息清空 `<think>`），构造覆盖搜索（50,275）、八语言代码沙盒（24,667）、代码解释器（5,908）与 **1,827 个合成环境（4,417）** 的 **85,267** 条训练任务 |
| **追平 GPT-5 与国际四金** | 主力版 `DeepSeek-V3.2` 推理追平 `GPT-5 High`，`SWE Multilingual`（70.2%）与 `BrowseCompZh`（65.0%）登顶；`V3.2-Speciale` 放宽长度后在 **IMO / CMO / IOI（第 10）/ ICPC WF（第 2）** 连夺四金 |
| **测试时缩放与三大自省** | `BrowseComp` 借助 `Discard-all` 上下文重置由 `51.4` 跃升至 **`67.6`**；团队亦坦承与 `Gemini-3.0-Pro` 相比仍在世界知识广度、推理智能密度（Token 效率）与极复杂任务上限存在差距 |
