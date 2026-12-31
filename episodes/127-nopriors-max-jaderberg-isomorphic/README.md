# 127 · 走出湿实验物理时钟：Isomorphic Labs 总裁 Max Jaderberg 拆解 AI 制药复利引擎、30% 大鼠魔咒与多药向量疗法

> **原节目**：[No Priors — Powering AI-Driven Drug Discovery with President of Isomorphic Labs Max Jaderberg](https://www.youtube.com/watch?v=IiKf3BgBezE)（YouTube 原视频，全长 `39 分钟`）  
> **嘉宾**：Max Jaderberg（Isomorphic Labs 总裁兼创始团队成员）｜**主持**：Elad Gil（*No Priors* 联合主持人）  
> **原发布**：2026-11-12 ｜ **更新时间**：2026-12-31  
> **快速导航**：[精华摘要](./digest.md) · [精编文稿](./transcript.md) · [完整逐字稿](./verbatim.md) · [人物与术语](./glossary.md)

![No Priors 访谈封面：Isomorphic Labs 总裁 Max Jaderberg](assets/cover.jpg)

## 一句话导读

由 Alphabet 支持的 AI 制药旗舰 **Isomorphic Labs** 总裁 **Max Jaderberg** 做客 *No Priors*，在 39 分钟高密度对话中，直面生物学博士出身的主持人 **Elad Gil** 关于成本黑洞与湿实验闭环的连环拷问：从 2014 年牛津 ImageNet 冠军被 **Demis Hassabis** 招入 DeepMind“解决 AGI”、借 **AlphaFold** 火种创立 Isomorphic，到揭示传统制药陷入 **15 年 / 15 亿美元**“反摩尔定律”的病根在于经验试错与知识零复用；他罕见披露公司内部的 **“1:5”跨学科攻坚配比**、排行榜上的**“实验精度虚线”**以及主动生成无偏数据触发的 **Data Scaling Laws**，直言自动化湿实验终究撞上化学反应与细胞培养的物理时钟，北极星必须是**“去现实世界只为验证，而非试错”**；并全面剖析打破大鼠仅 **~30%** 人体毒性预测魔咒、坚持**“不卖 Token”双轨管线**、瞄准 **RAS** 等“根节点”靶点、用 AI 精密去毒解锁**多药向量鸡尾酒疗法**，以及未来 **5 年** 底层工具阶跃与延展人类**健康寿命（Healthspan）**的长期蓝图。

## 核心章节一览

| 章节 | 核心议题与结论 | 原视频时间轴 | 关键配图 |
| :--- | :--- | :--- | :--- |
| **第一章** | AlphaGo/AlphaStar 后的使命拷问、AlphaFold 泛化火种催生 2021 年 Isomorphic Labs、牛津 AlexNet 与 Yann LeCun 往事、2014 年找 Demis 融资却被招揽“解决 AGI” | [00:44](https://www.youtube.com/watch?v=IiKf3BgBezE&t=44s) – [05:21](https://www.youtube.com/watch?v=IiKf3BgBezE&t=321s) | `cover.jpg` |
| **第二章** | 论文数据暴涨 10–20× 但单药成本飙至 15 亿美元/15 年、阿司匹林与经验试错摘尽低垂果实、近 40 年难出新 500 亿美元级药企与 AI 跨靶点研发复利 | [05:23](https://www.youtube.com/watch?v=IiKf3BgBezE&t=323s) – [11:38](https://www.youtube.com/watch?v=IiKf3BgBezE&t=698s) | `fig-1.svg` |
| **第三章** | 市场不存在现成 AI 制药大师、两端顶尖招聘与“1:5”跨学科攻坚配比、杜绝“虚假指标”、AlphaFold++ 模拟与推理双线、北极星“走出物理世界”与“实验精度虚线” | [11:49](https://www.youtube.com/watch?v=IiKf3BgBezE&t=709s) – [17:13](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1033s) | `studio-1.jpg` |
| **第四章** | 拆解 14.5 亿美元临床失败黑洞、主动生成数据触发 Scaling Laws、戳破大鼠 ~30% 人体毒性预测魔咒、类器官/器官芯片融合、对比 Anthropic 湿实验与物理定律上限 | [17:19](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1039s) – [26:13](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1573s) | `fig-2.svg` |
| **第五章** | “不卖模型、不卖 Token”双轨商业模式（自研肿瘤/免疫/炎症管线＋药企 10–20 年硬骨头合作）、RAS 根节点与 daraxonrasib 启示、AI 精密去毒解锁多靶点向量鸡尾酒疗法 | [26:21](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1581s) – [31:03](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1863s) | `studio-2.jpg` · `fig-3.svg` |
| **第六章** | Paul Janssen 与二战丘吉尔 9 个月青霉素监管之辩、统计学证据重塑 FDA 审批、组建临床团队备战首项试验、5 年阶跃之约与同步延长健康寿命及直击衰老根因 | [31:19](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1879s) – [38:53](https://www.youtube.com/watch?v=IiKf3BgBezE&t=2333s) | — |

## 文档结构

- [`digest.md`](./digest.md) — **Tab 1 · 精华摘要**：高密度结构化提炼、五条核心判断、路线对比表、访谈封面与 3 张原创机制 SVG 图解
- [`transcript.md`](./transcript.md) — **Tab 2 · 精编文稿**：六章全维度图文精编，完整嵌入 3 张演播室实景照、3 张原创 `#faf9f6` 机制图解与精确可点击 YouTube 时间轴
- [`verbatim.md`](./verbatim.md) — **Tab 3 · 完整逐字稿**：100% 保留 406 条带时间戳英文原声实录与演播室现场图，便于逐句回查核对
- [`glossary.md`](./glossary.md) — **Tab 4 · 人物与术语**：8 位关键人物、14 项核心概念/机构/专有名词及 10 条精选原声双语金句速查
- `meta.json` — 结构化元数据与精确字数、图表统计
