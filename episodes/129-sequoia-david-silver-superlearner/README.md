# 129 · 放弃人类语料，重启经验时代：David Silver 与 Lasse Espeholt 揭秘 Ineffable 超级学习者、仿真坩埚与三年超级智能赌注

> **原节目**：[Sequoia Training Data — David Silver and Lasse Espeholt of Ineffable Intelligence: A Superlearner for the Age of Experience](https://www.youtube.com/watch?v=L4SWQebqhek)（YouTube 原视频，全长 `1 小时 8 分钟`）  
> **嘉宾**：David Silver（Ineffable Intelligence 联合创始人）& Lasse Espeholt（Ineffable Intelligence 联合创始人）｜**主持**：Sonya Huang（Sequoia Capital 合伙人）  
> **原发布**：2026-10-13 ｜ **更新时间**：2026-12-31  
> **快速导航**：[精华摘要](./digest.md) · [精编文稿](./transcript.md) · [完整逐字稿](./verbatim.md) · [人物与术语](./glossary.md)

![Sequoia Training Data 演播室访谈现场：David Silver](assets/cover.jpg)

## 一句话导读

AlphaGo 与 AlphaZero 首席架构师 **David Silver** 携大规模强化学习先驱 **Lasse Espeholt** 做客红杉资本 *Training Data*，首次全面揭秘新创实验室 **Ineffable Intelligence** 如何跳出“十万研究者共挤 LLM 语料赛道”的拥挤灯圈：主动放弃互联网万亿人类数据与“面包屑式 RL”，将零先验**超级学习者（Superlearner）**投入容纳百万物理对象与百万博弈主体的开放仿真世界**“坩埚（Crucibles）”**，凭极简目标引爆从协作、算术到未知新学科的自主涌现；回应 Rich Sutton 仿真之辩并提出**“仿真 10×–100× 全速建立超级智能科学 + 实证门控现实部署”**的双轨安全范式；更重磅披露成为 **GCP 最大 NVIDIA Rubin 集群首批客户**、以 **20 人**超高人均算力“研究避风港”直面非平稳缩放律，并立下**“1 年拿强证据、3 年与超级智能首次接触”**的超级预测。

## 核心章节一览

| 章节 | 核心议题与结论 | 原视频时间轴 | 关键配图 |
| :--- | :--- | :--- | :--- |
| **第一章** | 百期前第一封冷邮件、2009 围棋博士与规模微调启示、不做第 100,001 名 LLM 研究员、“Ineffable”双重含义与 Lasse 两度辞别 DeepMind | [00:00](https://www.youtube.com/watch?v=L4SWQebqhek&t=0s) – [09:36](https://www.youtube.com/watch?v=L4SWQebqhek&t=576s) | `cover.jpg` |
| **第二章** | 超级学习者的“深度×广度”、首次接触的魔法感、拒绝“面包屑式 RL”、自然与文明的涌现阶梯、百万主体“坩埚”光谱与 19×19 无尽复杂性洋葱 | [09:36](https://www.youtube.com/watch?v=L4SWQebqhek&t=576s) – [25:40](https://www.youtube.com/watch?v=L4SWQebqhek&t=1540s) | `studio-1.jpg` · `fig-1.svg` |
| **第三章** | 打破语言中心主义与“四体液说”牢笼、刀锋 50-50 哲学、AlphaGo 2 年 vs AlphaZero 4 小时奇迹、不预设冯·诺依曼机与较 Hide & Seek 高 100,000× 算力窗口 | [25:40](https://www.youtube.com/watch?v=L4SWQebqhek&t=1540s) – [38:12](https://www.youtube.com/watch?v=L4SWQebqhek&t=2292s) | `studio-2.jpg` |
| **第四章** | 回应 Rich Sutton 与 MetNet 误差反思、图灵完备仿真快 10×–100×、英文 CoT 监控失效、神经语与影子动作/超级智能监测器、仿真全速×现实控速 | [38:13](https://www.youtube.com/watch?v=L4SWQebqhek&t=2293s) – [53:03](https://www.youtube.com/watch?v=L4SWQebqhek&t=3183s) | `fig-2.svg` |
| **第五章** | 全球首发 GCP 最大 NVIDIA Rubin 集群、整机架“单台巨机”超高带宽、全 GPU 仿真栈告别 CPU 沙盒、非平稳 RL 缩放律与 IMPALA / SEED RL 十年传承 | [53:03](https://www.youtube.com/watch?v=L4SWQebqhek&t=3183s) – [1:01:03](https://www.youtube.com/watch?v=L4SWQebqhek&t=3663s) | `fig-3.svg` |
| **第六章** | 20 人精锐队与极高人均算力、4 位 AlphaStar 班底 + 3 位创业老将、四条选人铁律、抵御“V17.1 焦虑”的研究避风港与“1 年强证据 / 3 年首次接触”预测 | [1:01:03](https://www.youtube.com/watch?v=L4SWQebqhek&t=3663s) – [1:07:29](https://www.youtube.com/watch?v=L4SWQebqhek&t=4049s) | — |

## 文档结构

- [`digest.md`](./digest.md) — **Tab 1 · 精华摘要**：高密度结构化提炼、五条核心判断、五大焦点对比表、演播室封面照与 3 张原创 `#faf9f6` 机制图解
- [`transcript.md`](./transcript.md) — **Tab 2 · 精编文稿**：六章全维度深度精编，完整穿插 3 张高清演播室照片、3 张原创机制 SVG 与全程可点击 YouTube 时间轴
- [`verbatim.md`](./verbatim.md) — **Tab 3 · 完整逐字稿**：100% 完整保留 608 条带时间戳英文原声实录，用于逐句回查核对
- [`glossary.md`](./glossary.md) — **Tab 4 · 人物与术语**：13 位关键人物、14 项核心概念/架构与专有名词及 10 条原声双语金句速查
- `meta.json` — 结构化元数据与精确字数、图表统计
