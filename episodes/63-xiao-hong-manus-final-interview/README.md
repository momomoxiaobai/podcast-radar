# #63 · 心与手的奇幻漂流：季逸超复盘 Manus 破 1 亿 ARR、纯血派 Agent 与全球牌桌

> 《张小珺 Jùn｜商业访谈录》第 128 期（3 小时 31 分钟，录制于 2025 年 12 月 1 日，Meta 宣布全资收购 Manus 当日凌晨释出）四标签深度精编：Manus 联合创始人兼首席科学家季逸超（Peak）全面复盘从猛犸浏览器、Magi 到痛砍 AI 浏览器、借 Monica 盈利画布孵化 AirBnB 云端沙盒，以及突破 1 亿美金 ARR 后首次回应 3 月邀请码风波、物理搬卡、纯血派 Agent 架构与全球 AI 牌桌博弈。

![心与手的奇幻漂流：Manus 出售前最后访谈封面图](./assets/cover.svg)

## 阅读导航

- **[精华摘要（digest.md）](./digest.md)** — 4 大核心结论提炼、Chatbot vs 垂直工具 vs 纯血通用 Agent 对比表、4 张原创 Teal 主题信息图与关键引述。
- **[精编文稿（transcript.md）](./transcript.md)** — 按原录音完整整理为 6 大章节（`[00:00:00]`–`[03:31:16]`），忠实还原全部定量数据、技术争锋与彩蛋问答。
- **[完整逐字稿（verbatim.md）](./verbatim.md)** — 100% 零删节保留原访谈完整校读实录，便于精准核对与全文检索。
- **[人物与术语（glossary.md）](./glossary.md)** — 13 组关键人物/机构脉络与 16 个核心 Agent 架构及商业概念速查。

- **原发布**：2026-01-30（录制于 2025-12-01）· [《张小珺 Jùn｜商业访谈录》第 128 期小宇宙单集](https://www.xiaoyuzhoufm.com/episode/695331cb2db086f897b50ea9) / [校读文本归档](https://github.com/learner20230724/zhangxiaojun-transcripts/tree/main/%E5%BC%A0%E5%B0%8F%E7%8F%BA%E5%95%86%E4%B8%9A%E8%AE%BF%E8%B0%88%E5%BD%95/128.%20Manus%E5%86%B3%E5%AE%9A%E5%87%BA%E5%94%AE%E5%89%8D%E6%9C%80%E5%90%8E%E7%9A%84%E8%AE%BF%E8%B0%88%EF%BC%9A%E5%95%8A%EF%BC%8C%E8%BF%99%E5%A5%87%E5%B9%BB%E7%9A%842025%E5%B9%B4%E6%BC%82%E6%B5%81%E5%95%8A%E2%80%A6)
- **更新时间**：2026-12-29

## 核心看点一览

| 主题维度 | 核心结论与一手数据 | 对应章节 / 图解 |
| :--- | :--- | :--- |
| **三次“不做什么”与止损** | 2024 年 9 月果断砍掉 AI 浏览器（Arc 停更点醒）；靠 Monica **1200 万美元盈利 ARR** 托底，偷师 Cursor 顿悟“编程即媒介”，以 AirBnB 云端沙盒立项并压住 1.5 个月对齐 **Claude 3.7** 发版。 | [第一章](./transcript.md#ch-1) · [第二章](./transcript.md#ch-2) · [封面图](./assets/cover.svg) |
| **地壳级三元云沙盒** | 反击“套壳论”：Monica 像生鱼片，Manus 像四川水煮鱼；弃 Docker 选 **Firecracker** 全虚拟化兼容 Linux/Windows，**Wide Research** 并行拉起 100+ 沙盒，Token 输入输出比达 **100:1–1000:1**。 | [第三章](./transcript.md#ch-3) · [图 1](./assets/fig-1.svg) |
| **破 1 亿 ARR 与 3 月真相** | 严口径 MRR×12 早已破 **1 亿美金 ARR** 且毛利将打正；邀请码源于全球算力未接住百倍 Prefill 负载、工程师物理搬卡救火；零付费营销发重誓；爆款黑屏文案竟因保洁阿姨入镜乌龙诞生。 | [第四章](./transcript.md#ch-4) |
| **纯血派与反塑模型巨头** | 信仰 The Bitter Lesson，用“看图自修”取代护栏、反对人格化分工，以 **Weak-to-Strong** 消融吃满基座红利；凭 **Top 2–5** Token 消耗反推 Gemini 并行调用，点破四大工况错配并正面反驳“逆向工程说”。 | [第五章](./transcript.md#ch-5) · [第六章](./transcript.md#ch-6) · [图 2](./assets/fig-2.svg) · [图 3](./assets/fig-3.svg) |

## 目录资产

- **原创结构化 SVG 信息图（4 张，Teal 主题，0 QA 警告）**：`assets/cover.svg`（Manus 2025 漂流航迹与止损分叉全景）、`assets/fig-1.svg`（二元浅壳生鱼片 vs 三元云沙盒厚壳与百倍 Token 负载对比）、`assets/fig-2.svg`（纯血派 Agent 象限与星形三级降级生态拓扑）、`assets/fig-3.svg`（Agentic 模型四大错配哑铃图与“外包训模型”双飞轮）。
