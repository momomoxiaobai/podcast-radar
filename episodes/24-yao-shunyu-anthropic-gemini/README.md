# EP 24 · 冲浪者与浪：姚顺宇复盘在 Anthropic 与 Gemini 训模型、实验科学及英雄主义退潮

> 《张小珺 Jùn｜商业访谈录》第 140 期（2026-05-11 发布，2026 年 3 月录制，3 小时 50 分钟）完整精编：跨 Anthropic 与 Google DeepMind 两大前沿实验室的一线视角，拆解联创集中豪赌 vs 大厂双轨全栈、破除 Scaling 撞墙假象、ML Coding 与 Long Horizon 双主线，以及个人英雄主义退潮后的集体系统战。

![冲浪者与浪：姚顺宇四小时访谈封面图](./assets/cover.svg)

## 文档导航

- **[精华摘要（digest.md）](./digest.md)** — 4,100+ 字高密度核心提炼，含 4 张原研信息图与三强实验室组织对照表。
- **[精编文稿（transcript.md）](./transcript.md)** — 11,100+ 字六章完整精编实录，保留 `[HH:MM:SS]` 时间坐标、关键交锋与冷幽默。
- **[完整逐字稿（verbatim.md）](./verbatim.md)** — 56,600+ 字零删节校读实录全文。
- **[人物与术语（glossary.md）](./glossary.md)** — 13 组关键人物/机构（含“姚顺宇 vs 姚顺雨”辨析）与 17 项核心技术及组织术语速查。
- **原始节目**：[小宇宙第 140 期](https://www.xiaoyuzhoufm.com/episode/6a00aa051b7bd50295dfe41d) · [文字实录归档](https://github.com/learner20230724/zhangxiaojun-transcripts)

## 一句话导读

先后在 Anthropic（参与 Claude 3.7、4.5）与 Google DeepMind（参与 Gemini 3、3 DeepThink、3.1 Pro）一线训模型的姚顺宇，在这场近四小时对谈中给出了极度清醒的祛魅判断：**对于语言模型来说，个人英雄主义的时代已经过去了——每个人都是冲浪的人，本质上是那个浪，而不是冲浪的人。** 跨过算法相变点后，决定上限的不再是单点天才，而是靠系统化 Ablation 查出隐藏 Bug、把简单的事做得最干净，以及在组织与算力系统中保持反人性的“靠谱”。

## 核心看点速览

| 议题模块 | 核心结论与一手细节 | 对应章节 |
| :--- | :--- | :--- |
| **榜单噪声与壳的生路** | 三强已不再担心追不上，SWE-bench 80% 附近 1–2% 差距多为噪声；套壳仅剩两条活路——跑出**逃逸速度**自研模型（Cursor 苦战 Claude Code），或切入巨头懒得碰的小利基（Midjourney）。 | [第一章](./transcript.md#ch-1) |
| **反“撞墙”与编程悖论** | 预训练仍在变强、未来 4 个月未见尽头；多数“撞墙”实为未查出的隐藏 Bug；**90%+ 代码由 AI 写反而让工时变长**；理性难题先陷落，好产品经理最难训练。 | [第二章](./transcript.md#ch-2) |
| **物理跨界与 18 世纪热力学** | 从清华非厄米系统数值排错，到斯坦福高能物理因缺乏实验沦为**“伺候老灯”**而转身；AI 像 18 世纪热力学，能做实验就能持续推进。 | [第三章](./transcript.md#ch-3) |
| **Anthropic 组织密码** | **技术联创（Jared Kaplan / Sam）兼决策人 + 联创零离职**造就强 Top-Down 豪赌；算法与基建强耦合（Sampler–Trainer 偏差），照抄友商 RL 技巧只会误导自己。 | [第四章](./transcript.md#ch-4) |
| **Gemini 双轨与 T 字押注** | 预训练工程化可控 + 后训练 Bottom-Up；押注 **ML Coding（6–12 个月自主科研闭环）**与 **Long Horizon（有限训、无限用）**；指出**预训练与 SFT 本质也是 RL 子集**。 | [第五章](./transcript.md#ch-5) |
| **英雄退潮与 24 小时面试** | 语言模型已过相变点、纯 LLM 末班车已发车；**TPU 三维 Torus vs GPU NVLink Pod**；以 **24 小时从 0 到 1 RL 面试题 + 1 小时深复盘**筛选“靠谱”同行者。 | [第六章](./transcript.md#ch-6) |
