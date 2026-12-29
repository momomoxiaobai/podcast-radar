# 04 · 走出“缸中之脑”：杨植麟复盘 Kimi K2、通用 Agent 泛化与无限攀登

> **节目**：《张小珺 Jùn｜商业访谈录》第 113 期（2025-08-27 · 100 分钟，录制于 2025 年 7 月）
> **嘉宾**：杨植麟（月之暗面 Moonshot AI 创始人兼 CEO）｜**主持**：张小珺
> **原视频**：[YouTube 完整版](https://www.youtube.com/watch?v=ouG6jrkECrc) · [B 站完整版](https://www.bilibili.com/video/BV1hFe1zSEXp/)

![对话杨植麟访谈封面](assets/opening.jpg)

时隔一年多，杨植麟带着刚开源的万亿参数模型 Kimi K2 再度对话张小珺。在 100 分钟的深聊中，他用《无穷的开始》串联起过去一年的技术演进与组织反思：大模型正从封闭苦思的“缸中之脑”走向与世界多轮交互的 Agentic 范式；面对高质量语料“数据墙”，K2 凭 MuonClip、1T 高稀疏 MoE 与数据改写把 Token 效率推高约 2 倍；而在通用 Agent 卡在评测失真与艰难泛化的当下，破局的钥匙竟是“用 L4 解决 L3”以及用强化学习思维驾驭研究团队。

## 阅读导航

- [精华摘要（digest.md）](./digest.md) — 4 大核心结论、1 张范式对比表、3 张原创架构与思维模型图解
- [精编文稿（transcript.md）](./transcript.md) — 按原视频时间轴完整整理为 6 大章节，附全部可点击 YouTube 跳转链接
- [人物与术语（glossary.md）](./glossary.md) — 12 组关键人物/机构与 19 个核心技术及管理概念速查

## 核心看点一览

| 主题 | 核心结论 | 对应图解 |
| :--- | :--- | :--- |
| **Test-Time Scaling 双轴** | 纯长思考推理是“缸中之脑”，多轮工具调用是连接世界的 Agentic 交互；二者是两条正交轴，终局必将合二为一 | [图 1：双维度对比](assets/fig-1.svg) |
| **Kimi K2 破局数据墙** | 提升训练速度不能抬高智能上限，核心是提升 Token 效率；Muon + MuonClip 在万亿规模稳控 max logit 爆炸，把 30T 语料用出 60T 效果 | [图 2：三大预训练支柱](assets/fig-2.svg) |
| **用 L4 解决 L3 泛化难题** | RL 依然受限于分布（种瓜得瓜），SWE-bench 等评测面临过拟合与饱和；需让 AI 参与训练、对齐与评估 AI，跳出人类存量任务束缚 | [图 3：RL 管理与跨阶跃迁](assets/fig-3.svg) |
| **CEO 的 RL 管理平衡术** | 管理研究团队要以 RL 放权激发创新、辅以少量 SFT 先验防跑偏，并靠深入细节与多维观测堵死 Reward Hacking | [图 3：RL 管理与跨阶跃迁](assets/fig-3.svg) |
