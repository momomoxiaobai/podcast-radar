# 48 · Karpathy 2025 LLM 年度复盘：RLVR 吞噬预训练算力，我们在召唤「锯齿幽灵」而非饲养动物

> **原文**：[2025 LLM Year in Review](https://karpathy.bearblog.dev/year-in-review-2025/)（Andrej Karpathy Personal Blog · 约 10 分钟阅读）
>
> **作者**：Andrej Karpathy
>
> **原发布**：2025-12-19 ｜ **更新时间**：2026-12-29
>
> **导航**：[精华摘要](./digest.md) · [精编全文](./transcript.md) · [原文全文](./verbatim.md) · [人物与术语](./glossary.md)

![Andrej Karpathy 2025 LLM 年度复盘六大范式跃迁封面图](assets/cover.svg)

## 一句话核心判断

2025 年大模型的底层跃迁由六股力量交织而成：**RLVR 以极高「能力/美元」吸走预训练算力并打开测试时「思考时间」新旋钮，同时也把大模型塑造成刷穿基准却未抵达 AGI 的「锯齿状幽灵」；应用层 Cursor 与本地常驻幽灵 Claude Code 确立了新软件分层，Vibe Coding 把代码变成用完即弃的耗材，而 Gemini Nano Banana 则亮出了从 1980 年代纯文本终端迈向多模态 LLM GUI 的第一道曙光——即便仅凭现有能力，行业兑现出的潜能也远不及 `10%`。**

## 本篇看点速览

| 核心议题 | 关键论点 | 对应位置 |
| :--- | :--- | :--- |
| **RLVR 成为第四大阶段** | 客观难钻空子的自动奖励支持超长程优化，吸走原计划用于预训练的算力，并以 o1 演示、o3 拐点开启测试时「思考时间」缩放定律 | [精华摘要](./digest.md) / [精编全文 第一章](./transcript.md#ch-1) |
| **召唤幽灵与基准失信** | 人类优化于丛林生存，大模型优化于文本/数学奖励/Arena 点赞；RLVR 催生博学天才与糊涂小学生并存的锯齿智能，刷榜沦为定点长出锯齿的新艺术 | [精华摘要](./digest.md) / [精编全文 第二章](./transcript.md#ch-2) |
| **Cursor 与应用层厚度** | 承担上下文工程、多模型 DAG 编排、专用 GUI 与自主权滑块；实验室培养通用「大学毕业生」，应用层用私有数据与反馈闭环组建行业专家团队 | [精华摘要](./digest.md) / [精编全文 第三章](./transcript.md#ch-3) |
| **Claude Code 本机优先** | 首个令人信服的循环工具+推理 Agent；胜在复用本机环境/密钥/低延迟交互而非云端容器，以极简 CLI 化作「住进电脑里的小幽灵」 | [精华摘要](./digest.md) / [精编全文 第四章](./transcript.md#ch-4) |
| **Vibe Coding 与代码耗材化** | 仅靠英语编程、反转技术扩散剧本；Karpathy 亲手 Vibe 写出 `nanochat` Rust BPE 分词器与一次性排障应用，代码变得免费、短暂、可塑且用完即弃 | [精华摘要](./digest.md) / [精编全文 第五章](./transcript.md#ch-5) |
| **Nano Banana 与 LLM GUI** | 纯文本聊天如 1980 年代命令行终端，人类偏爱视觉空间信息；Nano Banana 以文本、图像与世界知识在权重中深度纠缠，指明 LLM GUI 方向 | [精华摘要](./digest.md) / [精编全文 第六章](./transcript.md#ch-6) |

## 收录图表清单

- **原创封面与精编信息图（4 张）**：
  - `assets/cover.svg`（Andrej Karpathy 2025 LLM 年度复盘六大范式跃迁封面图）
  - `assets/fig-1.svg`（RLVR 重写大模型训练栈：算力大迁徙与「思考时间」新旋钮）
  - `assets/fig-2.svg`（召唤幽灵而非饲养动物：锯齿状智能极坐标轮廓与刷榜失真图）
  - `assets/fig-3.svg`（重演 1980s 计算革命：大模型生态四层剖面与三条范式位移）
