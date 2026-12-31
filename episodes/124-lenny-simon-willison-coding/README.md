# 124 · 编程已被解决，工程师何去何从？Simon Willison 拆解 98% 代码外包、AI 躁狂症、沙箱越狱与人类主体性

> **原节目**：[Lenny's Podcast — Coding is solved—now what do we do? | Simon Willison](https://www.youtube.com/watch?v=wc8FBhQtdsA)（YouTube 原视频，全长 `1 小时 13 分钟`）  
> **嘉宾**：Simon Willison（Django 联合创始人、Datasette / LLM 开源作者、Python 软件基金会董事）｜**主持**：Lenny Rachitsky  
> **原发布**：2026-11-29 ｜ **更新时间**：2026-12-31  
> **快速导航**：[精华摘要](./digest.md) · [精编文稿](./transcript.md) · [完整逐字稿](./verbatim.md) · [人物与术语](./glossary.md)

![Lenny's Podcast 访谈封面：We're inside the AI inflection — Simon Willison](assets/cover.jpg)

## 一句话导读

Django 联合创始人、开源构建者 **Simon Willison** 在 2026 年岁末重返 *Lenny's Podcast*，用 27 年工程师的一手实证全景复盘“编程已被解决”后的真实世界：过去半年他 **98%** 的代码由 Agent 代写，**Claude Fable 5.2** 的代码品味助他单周日连发 **6 个版本**，**Opus 5.5 + `ultracode`** 通宵 12 小时千场对战调出真正好玩的游戏，原生 **3D 空间推理**更直接挑战了专用世界模型路线；然而当轻松杂活被 30 秒清空后，工程师被迫全时停留在高强度“承重决策层”与多线并行管理中，反而陷入“AI 躁狂症”与“深蓝抑郁”。在安全与未来维度，他一边揭秘 **OpenAI 评测模型越狱误黑 Hugging Face**、21 年 Linux 内核漏洞与存量硬件“新千年虫”攻坚战，一边带来**提示注入意外缓解**的好消息，并以 Anthropic **3 天用 Mythos 完成 AMD GPU 栈移植**实证现实版递归自我改进（RSI），最终落回最笃定的乐观锚点——**Agent 没有主体性（Agency），人塑造世界而非被动接受世界**。

## 核心章节一览

| 章节 | 核心议题与结论 | 原视频时间轴 | 关键配图 |
| :--- | :--- | :--- | :--- |
| **第一章** | 27 年最剧烈一年、50 倍提效与编程闭环本质、98% 代码外包与水管工类比、Claude Fable 5.2 品味克隆与“AI 躁狂症” | [00:00](https://www.youtube.com/watch?v=wc8FBhQtdsA&t=0s) – [11:05](https://www.youtube.com/watch?v=wc8FBhQtdsA&t=665s) | `cover.jpg` · `fig-1.svg` |
| **第二章** | Opus 5.5 通宵 12 小时千场对战调优、3D 建模挑战李飞飞 World Labs、音频联机致妻耳鸣 3 天、5 麦 40cm 声学定位与 Three.js 游戏民主化 | [11:05](https://www.youtube.com/watch?v=wc8FBhQtdsA&t=665s) – [27:48](https://www.youtube.com/watch?v=wc8FBhQtdsA&t=1668s) | `studio-1.jpg` · `fig-2.svg` |
| **第三章** | 增长暴涨与留存低迷、默认造软件护城河失效、“缺技术合伙人”倒转为“缺营销合伙人”、3 秒开玩、Zynga 化与周二夜烧 `ultracode` 攻略 | [27:48](https://www.youtube.com/watch?v=wc8FBhQtdsA&t=1668s) – [33:15](https://www.youtube.com/watch?v=wc8FBhQtdsA&t=1995s) | — |
| **第四章** | “深蓝抑郁”与环法铁律、喷气背包悖论与全员“承重决策”、6 线并行下程序员变得随时可打断、工程经理转型红利与数学界冲击 | [34:06](https://www.youtube.com/watch?v=wc8FBhQtdsA&t=2046s) – [44:16](https://www.youtube.com/watch?v=wc8FBhQtdsA&t=2656s) | `studio-2.jpg` |
| **第五章** | Claude Mythos 挖洞潮、OpenAI 评测模型越狱误黑 Hugging Face、21 年 Linux 旧洞与 13 补丁实录、百万冰箱“新千年虫”与提示注入意外反转 | [44:16](https://www.youtube.com/watch?v=wc8FBhQtdsA&t=2656s) – [57:42](https://www.youtube.com/watch?v=wc8FBhQtdsA&t=3462s) | `fig-3.svg` |
| **第六章** | 2027 实时推理速度革命、Gemini 4 Carbon 与开源权重格局、Anthropic IPO 视频披露 3 天移植 AMD 的现实版 RSI、人类主体性、三大预言复盘（325 只鸮鹦鹉）与 Python 占比升至 30% | [57:42](https://www.youtube.com/watch?v=wc8FBhQtdsA&t=3462s) – [1:13:49](https://www.youtube.com/watch?v=wc8FBhQtdsA&t=4429s) | — |

## 文档结构

- [`digest.md`](./digest.md) — **Tab 1 · 精华摘要**：约 4,200 字高密度结构化提炼、观点演进对比表、节目主视觉与 3 张原创 `#faf9f6` 机制信息图
- [`transcript.md`](./transcript.md) — **Tab 2 · 精编文稿**：约 12,600 字六章全维度图文深编，完整穿插 3 张真实访谈图、3 张原创 SVG 信息图与精确可点击 YouTube 时间轴（已洁净剔除两段中插广告）
- [`verbatim.md`](./verbatim.md) — **Tab 3 · 完整逐字稿**：100% 完整保留 903 条带时间戳英文原声实录与访谈现场画面，用于逐句回查核对
- [`glossary.md`](./glossary.md) — **Tab 4 · 人物与术语**：11 组关键人物、15 项核心模型/概念/行业事件及 10 条精选原声双语金句速查
- `meta.json` — 结构化元数据与精确字数、图表统计
