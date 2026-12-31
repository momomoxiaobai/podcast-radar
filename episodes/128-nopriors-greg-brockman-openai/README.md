# 128 · 安全支出终将反超软件支出：Greg Brockman 深度拆解数学 400 题突破、新药研发管线、无 UI 主动代理与网安物理学剧变

> **原节目**：[No Priors — The Changing Physics of Cybersecurity and Drug Development with OpenAI President Greg Brockman](https://www.youtube.com/watch?v=AwuTTOJGEi0)（YouTube 原视频，全长 `39 分钟`）  
> **嘉宾**：Greg Brockman（OpenAI 联合创始人兼总裁）｜**主持**：Sarah Guo、Elad Gil  
> **原发布**：2026-10-15 ｜ **更新时间**：2026-12-31  
> **快速导航**：[精华摘要](./digest.md) · [精编文稿](./transcript.md) · [完整逐字稿](./verbatim.md) · [人物与术语](./glossary.md)

![No Priors 访谈封面：OpenAI 总裁 Greg Brockman](assets/cover.jpg)

## 一句话导读

OpenAI 联合创始人兼总裁 **Greg Brockman** 在将 **GPT-6** 推向全球超 **10 亿**用户并公开近 **400 道**数学开放题突破之际做客 *No Priors*，在 39 分钟高密度对谈中系统拆解后 AGI 时代的四大新物理学：以自然语言证明攻克百年数学难题并依托**辩论与迭代放大**守住人类监督；将**新药研发**（15 年 / 15 亿美元管线）列为头号科学战线，凭借神经网络破译生物语言、压缩监管文档耗时并规模化匹配 **N-of-1 罕见病**；借全天候主动代理 **Dots**（一只统筹总裁日程的“小猫头鹰”）与 GPT-6 动态生成微应用走向**“无 UI”**且打通消费级与企业级；更在网络安全领域抛出重磅判断——趁前沿防御领先公开扩散攻击的**“防御者窗口期”**，通过 **Daybreak 计划**、**10 亿美元承诺**、内部 **25% 生产工程师**停工饱和排雷与**软件形式化验证**清偿数十年互联网技术债，迎来**安全支出大幅反超软件支出**的新时代，而人类终须秉持乔布斯初代 **iMac 提手**精神稳坐 AGI 驾驶座。

## 核心章节一览

| 章节 | 核心议题与结论 | 原视频时间轴 | 关键配图 |
| :--- | :--- | :--- | :--- |
| **第一章** | GPT-6 推送超 10 亿人、“骑得更快”名言、近 400 道数学开放题终结“新知识”争议、告别四色定理暴力穷举、心智理论与辩论/迭代放大 | [00:00](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=0s) – [08:41](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=521s) | `cover.jpg` · `studio-1.jpg` |
| **第二章** | 深度学习基础公式（算力+数据+算法）、数据瓶颈区分数学与生物、15 年 15 亿美元新药管线、破译生物语言、N-of-1 罕见病与自动驾驶式监管变革 | [08:41](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=521s) – [18:23](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1103s) | `fig-1.svg` |
| **第三章** | Astra 后时代的全天候云电脑代理 Dots（总裁的“小猫头鹰”）、消费与企业双端融合、创业者文艺复兴、“最好的 UI 是没有 UI”与 GPT-6 实时生成微应用 | [18:23](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1103s) – [27:02](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1622s) | `fig-2.svg` |
| **第四章** | 防御者窗口期与韩国银行前兆、Daybreak 计划与 10 亿美元承诺、XKCD 与 Heartbleed 历史技术债、内部 25% 工程师饱和突击、形式化验证及安全支出反超软件支出 | [27:02](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=1622s) – [36:44](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=2204s) | `studio-2.jpg` · `fig-3.svg` |
| **第五章** | OpenAI 以人为本初心、参差智能（GPT-4 已超个体）、史蒂夫·乔布斯的初代 iMac 提手隐喻、人类即 CEO / 董事会与技术托举文明 | [36:44](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=2204s) – [39:13](https://www.youtube.com/watch?v=AwuTTOJGEi0&t=2353s) | — |

## 文档结构

- [`digest.md`](./digest.md) — **Tab 1 · 精华摘要**：约 4,200 字高密度结构化提炼、网安新旧范式对比表、演播室主视觉图与 3 张原创珊瑚色主题机制图解
- [`transcript.md`](./transcript.md) — **Tab 2 · 精编文稿**：约 9,400 字五章全维度图文深编，完整穿插 3 张演播室实景照、3 张原创 `#faf9f6` 信息图 SVG 与全程可点击 YouTube 时间轴
- [`verbatim.md`](./verbatim.md) — **Tab 3 · 完整逐字稿**：100% 完整保留 413 条带时间戳英文原声实录，便于逐句回查核对
- [`glossary.md`](./glossary.md) — **Tab 4 · 人物与术语**：10 组关键人物、15 项核心概念/产品/机制专有名词及 10 条精选原声双语金句速查
- `meta.json` — 结构化元数据与精确字数、图表统计
