# EP01 · 软件 3.0 时代：把大模型当 1960 年代的操作系统，为人类造“钢铁侠战衣”

> Andrej Karpathy 在 Y Combinator 首届 AI Startup School 的 39 分钟完整主题演讲（2025-06-17）：从软件 1.0→3.0 的底层范式吞噬，到大模型的“操作系统 + 人类幽灵”本质，再到部分自主应用、生成—验证飞轮与“为智能体建基建”的系统工程路线图。

![Andrej Karpathy: Software in the era of AI](assets/cover.jpg)

## 阅读导航

- **[精华摘要（digest.md）](./digest.md)** — 3,600+ 字高密度核心判断、结构对比表与三张原创机制图解。
- **[精编文稿（transcript.md）](./transcript.md)** — 10,500+ 字全六章结构化精编实录，附可点击 YouTube 精确时间轴与全套现场幻灯片。
- **[人物与术语（glossary.md）](./glossary.md)** — 12 位关键人物/机构背景与 17 个核心技术概念通俗释义。
- **原视频**：[Andrej Karpathy: Software Is Changing (Again) — YouTube](https://www.youtube.com/watch?v=LCEmiRjPEtQ)

## 核心看点一览

| 议题模块 | 核心结论 | 原视频时间轴 |
| :--- | :--- | :--- |
| **软件 1.0 → 2.0 → 3.0** | 提示词成为自然语言程序，软件 3.0 正重演 Autopilot 吞噬 C++ 的历史；工程师需精通三者并流畅切换 | [00:00](https://www.youtube.com/watch?v=LCEmiRjPEtQ&t=0s) – [06:00](https://www.youtube.com/watch?v=LCEmiRjPEtQ&t=360s) |
| **1960s 新操作系统** | LLM 兼具电网与晶圆厂属性，本质更像云端分时阶段的新操作系统，且首次出现“先消费者后政企”的逆向扩散 | [06:00](https://www.youtube.com/watch?v=LCEmiRjPEtQ&t=360s) – [14:30](https://www.youtube.com/watch?v=LCEmiRjPEtQ&t=870s) |
| **“人类幽灵”心理学** | 自回归 Transformer 涌现出《雨人》式超人记忆，但同时伴生幻觉、锯齿智能、顺行性遗忘与提示词注入风险 | [14:30](https://www.youtube.com/watch?v=LCEmiRjPEtQ&t=870s) – [18:00](https://www.youtube.com/watch?v=LCEmiRjPEtQ&t=1080s) |
| **部分自主与钢铁侠战衣** | 压低人类验证摩擦（GUI 视觉高速公路）并拴紧 AI 缰绳；从 2013 Waymo 教训看，这是“智能体的黄金十年” | [18:00](https://www.youtube.com/watch?v=LCEmiRjPEtQ&t=1080s) – [29:00](https://www.youtube.com/watch?v=LCEmiRjPEtQ&t=1740s) |
| **Vibe Coding 与智能体基建** | MenuGen 写代码数小时、上线点鼠标耗一周；互联网基建需转向 `llms.txt`、Markdown、`curl` 与 MCP | [29:00](https://www.youtube.com/watch?v=LCEmiRjPEtQ&t=1740s) – [39:30](https://www.youtube.com/watch?v=LCEmiRjPEtQ&t=2370s) |

## 原创图解资产

- `assets/fig-1.svg` — 软件 1.0 → 2.0 → 3.0：新范式如何逐层吞噬技术栈
- `assets/fig-2.svg` — 大模型是 1960 年代的“新操作系统”：内核架构与自主度滑块
- `assets/fig-3.svg` — 把验证做快，拴紧缰绳：做“钢铁侠战衣”，而非失控机器人
