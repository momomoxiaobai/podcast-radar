# 125 · 为什么博弈论没能通向通用智能：OpenAI 推理核心 Noam Brown 复盘信仰危机、测试时算力与人马时代

> **原节目**：[Sequoia Training Data — OpenAI’s Noam Brown: Why Game Theory Didn’t Lead to General Intelligence](https://www.youtube.com/watch?v=tRaFbDFBl_A)（YouTube 原视频，红杉 *No Limit* 扑克机器人大赛总决赛现场实录，全长 `30 分钟`）  
> **嘉宾**：Noam Brown（OpenAI 推理研究核心负责人）｜**主持**：Alfred Lin（红杉资本合伙人）  
> **原发布**：2026-11-24 ｜ **更新时间**：2026-12-31  
> **快速导航**：[精华摘要](./digest.md) · [精编文稿](./transcript.md) · [完整逐字稿](./verbatim.md) · [人物与术语](./glossary.md)

![Sequoia Training Data 现场访谈：Noam Brown 与 Alfred Lin](assets/cover.jpg)

## 一句话导读

在红杉资本 *No Limit* 扑克机器人大赛总决赛现场，OpenAI 推理研究核心负责人 **Noam Brown** 与红杉合伙人 **Alfred Lin** 展开 30 分钟高密度炉边对谈，首次深度复盘自己从 2012 年研究扑克 AI（MIT Pokerbots 两连冠、Libratus）、2019 年攻坚《外交》（*Diplomacy*）到 2022 年遭遇职业“信仰危机”并加入 OpenAI 打造 **o1** 的三次范式跃迁：经典计算博弈论因依赖“全员完全理性”假设而在人类谈判博弈中失效，唯有以海量人类数据构建模仿模型方能破局；面对“仅靠扩大预训练下好围棋需多出 6 个数量级算力”的现实瓶颈，**强化学习 × 思维链**解锁了跨领域通用的**测试时算力**，让 **GPT-6 Astra** 已可直接在线上扑克中盈利；但他同时指出前沿模型仍呈现**锯齿状智能**（能单条提示词写出极佳河牌求解器，却会花数小时死磕毫无必要的 CFR 数值精度），当下最强形态是**人马时代**的人机协同；尾声他拆解了**递归自我改进（RSI）**的历史本质与算力/长尾两大瓶颈，抛出“有潜力的学生现在就该辍学加入实验室”的争议忠告，并给出单个 AI 5 年内征战 **WSOP** 约 **20%** 夺冠概率的冷静测算。

## 核心章节一览

| 章节 | 核心议题与结论 | 原视频时间轴 | 关键配图 |
| :--- | :--- | :--- | :--- |
| **第一章** | 2012 年读博入局扑克 AI、2014–2015 MIT Pokerbots 两连冠、60 分钟造 Bot（k-means 低精度 GTO vs 多人桌剥削策略）与 GPT-6 Astra 线上扑克盈利 | [00:00](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=0s) – [04:37](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=277s) | `cover.jpg` |
| **第二章** | 2019 年瞄准“最难游戏”《外交》、最后通牒博弈击穿“完全理性”公理、人类模仿模型与卡尼曼《思考，快与慢》、2022 年职业“信仰危机” | [04:37](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=277s) – [11:36](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=696s) | `fig-2.svg` |
| **第三章** | 2022 年“唯预训练论”与 6 个数量级围棋算力墙、加入 OpenAI 参与打造 o1、先思考再行动与 RL × 思维链解锁通用测试时算力 | [11:36](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=696s) – [15:00](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=900s) | `studio-1.jpg` · `fig-1.svg` |
| **第四章** | 人马时代、Libratus 职业牌手曾打《反恐精英》的跨界元技能、“写扑克 Bot”私家评测（5.5/5.6 提效 10–20×、Astra 河牌求解器与 CFR 数值死磕）、锯齿状智能及 JEPA/世界模型之辩 | [15:00](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=900s) – [23:41](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1421s) | `studio-2.jpg` |
| **第五章** | Hyperbolic Jasper 追问 RSI（人类科技史自举闭环与算力/长尾瓶颈）、最争议呼吁“学生现在就该辍学进实验室”、快问快答（通用 LLM 玩游戏评测、Doug Polk 与 WSOP 20% 胜算） | [23:41](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1421s) – [30:36](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1836s) | `fig-3.svg` |

## 文档结构

- [`digest.md`](./digest.md) — **Tab 1 · 精华摘要**：约 3,700 字高密度结构化提炼、人马协作对比表、现场封面照与 3 张原创机制 SVG
- [`transcript.md`](./transcript.md) — **Tab 2 · 精编文稿**：约 10,400 字五章全维度图文精编，完整收录 3 张演播室实景照、3 张原创 `#faf9f6` 机制 SVG 与全程可点击 YouTube 时间轴
- [`verbatim.md`](./verbatim.md) — **Tab 3 · 完整逐字稿**：100% 完整保留 341 条带时间戳英文原声实录与现场实拍，用于逐句回查核对
- [`glossary.md`](./glossary.md) — **Tab 4 · 人物与术语**：9 组关键人物、14 项核心算法/模型/赛事专有名词及 9 条原声双语金句速查
- `meta.json` — 结构化元数据与精确字数、图表统计
