# 131 · 奇怪的不是我，是冻结权重的 AI 行业：Rich Sutton 与 Khurram Javed 深度拆解大世界假说、治愈灾难性遗忘与 Oak Lab 20 瓦蓝图

> **原节目**：[Sequoia Training Data — Rich Sutton and Khurram Javed: Why AI Models Stop Learning, and How to Start It Again](https://www.youtube.com/watch?v=xH7U7w9Qzlo)（YouTube 原视频，全长 `53 分钟`）  
> **嘉宾**：Rich Sutton（图灵奖得主、强化学习之父、Oak Lab 联合创始人）& Khurram Javed（Oak Lab 联合创始人、阿尔伯塔大学前博士生）｜**主持**：Sonya Huang & Alfred Lin（红杉资本合伙人）  
> **原发布**：2026-08-18 ｜ **更新时间**：2026-12-31  
> **快速导航**：[精华摘要](./digest.md) · [精编文稿](./transcript.md) · [完整逐字稿](./verbatim.md) · [人物与术语](./glossary.md)

![Sequoia Training Data 演播室现场：Rich Sutton](assets/cover.jpg)

## 一句话导读

图灵奖得主、强化学习之父 **Rich Sutton** 携前博士生兼 **Oak Lab** 联合创始人 **Khurram Javed** 做客红杉资本 *Training Data* 播客，在 53 分钟的高密度交锋中直面硅谷关于大语言模型与合成数据的集体共识：**“所有学习本质上都是持续的，怪异的不是我，而是部署即冻结权重的 AI 行业。”** 从 2003 年癌症死里逃生扎根阿尔伯塔、用 26 词重述《苦涩的教训》并指出 LLM 既是正例也是反例（流畅语言仅占完整智能的 **20%–25%**），到以**大世界假说**与蝙蝠回声无人机反例痛批合成数据、以人类丧失**本体感觉** 2–3 年靠视觉重学行走驳斥“上下文即学习”，再到剖析 AlphaGo / Lean 与开放世界**自发现抽象世界模型**的根本鸿沟，两位创始人系统揭晓了破解灾难性遗忘的双引擎算法——**逐权重元学习步长 × 持续反向传播（*Nature*）**——以及跳出巨头“局部极小值”陷阱、十年内借摩尔定律从 2,000 瓦迈向**百亿参数、20 瓦“单一设计，万千心智”**的完整科研与创业蓝图。

## 核心章节一览

| 章节 | 核心议题与结论 | 原视频时间轴 | 关键配图 |
| :--- | :--- | :--- | :--- |
| **第一章** | 冷开场宣言“所有学习皆持续”、2003 年癌症幸存赴阿尔伯塔往事、富兰克林“习惯 vs 虚荣”及 David Silver / Khurram 结缘始末 | [00:00](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=0s) – [07:08](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=428s) | `cover.jpg` |
| **第二章** | 26 词重述《苦涩的教训》、LLM 为何既是正例又是反例、大世界假说、痛批合成数据与蝙蝠回声无人机反例、自动驾驶自建仿真器论战 | [07:09](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=429s) – [18:00](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=1080s) | `fig-1.svg` |
| **第三章** | 先验知识与学习的和解、炮轰“冻结权重号称博士水准”、网络路由与个人助手、Cursor 十万人批次更新局限与失本体感觉重学行走 | [18:00](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=1080s) – [26:07](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=1567s) | `studio-1.jpg` |
| **第四章** | “无动物靠监督学习”与发声肌肉反例、松鼠攻破喂鸟器与莫拉维克悖论、Alfred 追问造火箭想象力及 AlphaGo/Lean 已知模型边界 | [26:08](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=1568s) – [36:41](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2201s) | `fig-2.svg` |
| **第五章** | 2022 阿尔伯塔 12 步计划、顶尖运动员专属微抽象、治愈灾难性遗忘双引擎（逐权重元步长 + *Nature* 持续反传）与自洽演化心智 | [36:41](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2201s) – [45:26](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2726s) | `studio-2.jpg` |
| **第六章** | 摩尔定律推演 2,000W→20W 百亿参数目标、大厂产品锁定“局部极小值”、LLM 仅占智能 20%–25%、“单一设计，万千心智”与极小对齐团队 | [45:26](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2726s) – [53:11](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=3191s) | `fig-3.svg` |

## 文档结构

- [`digest.md`](./digest.md) — **Tab 1 · 精华摘要**：高密度结构化提炼、核心判断、静态范式 vs 持续体验对比表、演播室现场照与 3 张原创 `#faf9f6` 紫色系机制图解
- [`transcript.md`](./transcript.md) — **Tab 2 · 精编文稿**：六章全维度图文深编，完整穿插 3 张演播室实景照、3 张原创机制 SVG 与全程精确可点击 YouTube 时间轴
- [`verbatim.md`](./verbatim.md) — **Tab 3 · 完整逐字稿**：100% 完整保留 692 条带时间戳英文原声实录，用于逐句回查核对
- [`glossary.md`](./glossary.md) — **Tab 4 · 人物与术语**：9 位关键人物、15 项核心算法/理论与机构专有名词及 10 条精选双语原声金句速查
- `meta.json` — 结构化元数据与精确字数、图表统计
