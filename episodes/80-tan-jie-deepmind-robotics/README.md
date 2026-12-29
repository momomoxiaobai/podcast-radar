# EP 80 · 光靠真实数据解决不了机器人：DeepMind 谭捷深谈 Gemini Robotics 1.5、跨本体与世界模型

> 《张小珺 Jùn｜商业访谈录》第 121 期（2025-11-28 · 2 小时 06 分钟 · 嘉宾：Google DeepMind 机器人团队高级研究科学家、技术负责人谭捷）完整精编：从 2018 年四足机器人 Sim-to-Real 强化学习浪潮，到 Gemini Robotics 1.5 的快慢思考双环与跨本体迁移（Motion Transfer），再深入四层数据金字塔、世界模型（VLV → VLVA）、触觉两次认知反转、DeepMind 150 人集团军作战与中美机器人竞合。

![光靠真实数据解决不了机器人：DeepMind 谭捷深谈 Gemini Robotics 1.5 封面图](./assets/cover.svg)

- **原发布**：2025-11-28
- **收录更新**：2026-12-29
- **原始来源**：[小宇宙单集](https://www.xiaoyuzhoufm.com/episode/692965c0ba2292550f3551f7) · [GitHub 完整校读归档](https://github.com/learner20230724/zhangxiaojun-transcripts/tree/main/%E5%BC%A0%E5%B0%8F%E7%8F%BA%E5%95%86%E4%B8%9A%E8%AE%BF%E8%B0%88%E5%BD%95/121.%20%E5%AF%B9DeepMind%E8%B0%AD%E6%8D%B7%E7%9A%84%E8%AE%BF%E8%B0%88%EF%BC%9A%E6%9C%BA%E5%99%A8%E4%BA%BA%E3%80%81%E8%B7%A8%E6%9C%AC%E4%BD%93%E3%80%81%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E3%80%81Gemini%20Robotics%201.5%E5%92%8CGoogle)

## 文档导航

- **[精华摘要（digest.md）](./digest.md)** — 3,600+ 字高密度核心提炼，含四层数据金字塔全景表与 4 张原研信息图。
- **[精编文稿（transcript.md）](./transcript.md)** — 8,800+ 字完整六章深度对话整理，保留原音频每 20 分钟段位时间坐标与问答交锋。
- **[完整逐字稿（verbatim.md）](./verbatim.md)** — 零删节原始校读全文（48,000+ 字）。
- **[人物与术语（glossary.md）](./glossary.md)** — 12 组关键人物/机构与 16 项核心机器人与世界模型术语速查。

## 核心看点速览

| 议题模块 | 核心结论与一手数字 | 对应章节 |
| --- | --- | --- |
| **十年两次范式跃迁** | 从图形学与 Pixar 跨界切入，2018 年四足 **Sim-to-Real + PPO** 打破波士顿动力 MPC 垄断；LLM/VLM 赋予大脑与常识；距 GPT-3/4 时刻尚需 **2–3 年**、落地再加 **5–10 年**。 | [第一章](./transcript.md#ch-1) |
| **Gemini Robotics 1.5 双突破** | 大脑拆分 **ER 慢思考**（20s 预算，调 Search / Map / 日历 / 代码）与 **VLA 快执行**（0.5s 短思考，5–10 Hz 动作）；机密技术 **Motion Transfer** 让纯桌面 **Aloha** 借 **Bi-arm Franka** 数据零样本完成 3D 书橱取书。 | [第二章](./transcript.md#ch-2) |
| **合成数据与世界模型** | 一万台遥操 ≈ **10 亿硬件 + 数亿/月运维**，纯遥操注定撞上玻璃天花板；严格区分静态视频生成（Veo / Sora 2）与动作可控的**世界模型（Genie）**，展望 **VLV → VLVA** 与“算力换精度”。 | [第三章](./transcript.md#ch-3) |
| **触觉反转与视觉红利** | 被 **ALOHA** 纯视觉抽信用卡打脸后曾信夹爪视觉占 **95%**，直至遥操**五指灵巧手用剪刀**才顿悟触觉必备；依托 Gemini 超强 Vision Encoder，**视觉泛化免费获得**。 | [第四章](./transcript.md#ch-4) |
| **DeepMind 集团军与抢人战** | 团队 9 年从 **10 人扩至 150 人**（华人占 **50%–60%**），1.5 版作者 **160–180 人**；“What 自上而下，How 自下而上”；谭捷**每周 70–80 小时**硬刚大公司病，凭主驾使命打赢 Meta 亿元挖角。 | [第五章](./transcript.md#ch-5) |
| **能力失衡与现实清醒剂** | **CoRL** 现场 MSR 研究员自带未见机关盒出 **25 题过 10 题**；但步态超成人、拉拉链仅 **30%–40%**、灵巧手近荒漠；划定五阶段演进与 AI 安全红线，终极押注 **Synthetic Data**。 | [第六章](./transcript.md#ch-6) |
