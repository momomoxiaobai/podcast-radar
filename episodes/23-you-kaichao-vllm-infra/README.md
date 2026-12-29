# 23 · 系统决定 AI 上限：游凯超复盘 vLLM 开源之路、模型与 Infra 的 Co-design 及开源终局

> **节目**：《张小珺 Jùn｜商业访谈录》第 148 期（2026-07-28 · 3 小时 00 分 26 秒）
> **嘉宾**：游凯超（Inferact 联合创始人兼首席科学家、vLLM 核心维护者）｜**主持**：张小珺
> **来源**：[小宇宙音频原址](https://www.xiaoyuzhoufm.com/episode/6a66ed17a3fec224d5a3f744) · [文字校读归档](https://github.com/learner20230724/zhangxiaojun-transcripts)

![游凯超 3 小时深谈封面图：开源 Infra、Co-design 与 vLLM 之路](assets/cover.svg)

从擦线考入清华、告别“礼乐崩坏”的算法投稿游戏，到赴伯克利 Sky Lab 成为 vLLM 第四位全职核心维护者，再到婉拒大厂每人 2,000 万美元年薪邀约、创办中立商业公司 Inferact——在 3 小时深度对话中，游凯超完整复盘了全球最活跃开源 AI 推理项目（2025 年 GitHub 活跃度第一）的成长与治理暗面，并系统拆解了后摩尔时代的“系统彩票”、模型×硬件×引擎×Harness 四层 Co-design、万亿稀疏 MoE 与前缀缓存硬仗，以及为何“Token 带着模型的烙印”注定让开源模型赢得终局。

## 阅读导航

- [精华摘要（digest.md）](./digest.md) — 4 大核心结论、1 张推理前沿硬仗对比表、4 张原创架构与推演图解
- [精编文稿（transcript.md）](./transcript.md) — 按时间轴与议题结构化整理为 6 大章节，保留完整工程案例、数据与幽默细节
- [完整逐字稿（verbatim.md）](./verbatim.md) — 47,000+ 字零删节校读全文实录，支持全文检索回溯
- [人物与术语（glossary.md）](./glossary.md) — 20 组关键人物/机构与 20 个核心 AI Infra 概念速查

## 核心看点一览

| 主题 | 核心结论 | 对应图解 |
| :--- | :--- | :--- |
| **vLLM 商业化与治理博弈** | PagedAttention 论文曾以低分过线，却借伯克利五年周期长成推理底座；捐给 PyTorch 基金会保开源，再立中立公司 Inferact 破 NDA 与集群算力困局 | [封面：vLLM 能量导管全景](assets/cover.svg) |
| **四层全栈 Co-design** | 训练推理开销已达 1:1 且硬件高度特化；模型结构定效率上界，Transformer、RoPE、DeepSeek FP8 抽中后摩尔“系统彩票”，硬件不友好设计惨遭淘汰 | [图 1：四层飞轮与系统彩票](assets/fig-1.svg) |
| **推理引擎三场前沿硬仗** | 贯通多轮 Agent 前缀缓存、D-Flash/D-Spark 投机解码（破 1,000 Token/s）、PagedAttention 分页状态管理及万亿稀疏 MoE（DeepEP/DeepGEMM）集群扩缩 | [图 2：vLLM V1 架构与集群](assets/fig-2.svg) |
| **押注开源模型终将胜利** | 核电可调制为 220V 而黑盒垄断，但 Token 带着模型烙印；Coding Agent 约 1 个月即转起自训数据飞轮，模型终将商品化，vLLM 成推理界的 Linux | [图 3：生态四象限与终局推演](assets/fig-3.svg) |
