# 02 · 2026 大模型全景判断：Scaling 未死、RLVR 接棒，中美开闭源进入轮流领跑期

> **原视频**：[State of AI in 2026: LLMs, Coding, Scaling Laws, China, Agents, GPUs, AGI | Lex Fridman Podcast #490](https://www.youtube.com/watch?v=EV7WhVT270Q)（2026-01-31，4 小时 25 分钟）  
> **嘉宾**：Nathan Lambert（AI2 后训练负责人）、Sebastian Raschka（《从零构建大语言模型》作者）｜**主持**：Lex Fridman

![封面图](assets/cover.jpg)

## 快速导航

- 📄 **[精华摘要 (`digest.md`)](./digest.md)** — 3,500+ 字高密度核心结论、三张原创结构图与阵营对比表
- 🎙️ **[精编文稿 (`transcript.md`)](./transcript.md)** — 完整 6 章对话实录（覆盖原视频全部 26 个分章与可点击 YouTube 时间戳）
- 📚 **[人物与术语 (`verbatim.md` · `glossary.md`)](./glossary.md)** — 14 组关键人物/机构与 17 项核心技术术语索引

## 一句话看点

DeepSeek R1 发布一周年之际，两位深耕一线的开源与后训练研究者用四个半小时剥离硅谷噪音：底层架构七年仍在 GPT-2 谱系内，Scaling Laws 未死而是切换为“预训练 + RLVR + 推理时计算”三轴接力；中国宽松协议的大型开源 MoE 正重塑全球生态，而 Coding Agent 率先跑出软件飞轮的同时，能源、持续学习与实体安全仍把通用 AGI 挡在数年甚至十年之外。

## 核心亮点速览

| 维度 | 节目核心判断 | 关键案例与数据 |
| :--- | :--- | :--- |
| **缩放定律与训练配方** | 预训练跨越 13 个数量级仍有效，但边际红利已转向 RLVR 试错与推理时计算；RLHF 易过优化饱和，RLVR 可对数算力换线性涨分 | DeepSeek-V3 预训练约 500 万美元、OLMo 3 约 200 万美元，但部署服务高达数十亿美元；Qwen 语料达 50T token |
| **中美开闭源格局** | 不存在独占“秘密算法”，竞争进入交替蛙跳；美国闭源守边际智能，中国开源靠宽松协议的大型 MoE 抢占全球开发者心智 | DeepSeek V3.2 / Qwen 3 / Kimi K2 Thinking / GLM / MiniMax 群雄并起；Llama 4 失速催生美国 ATOM 倡议与 NSF 1 亿美元资助 |
| **Coding Agent 与 AGI** | AI 能力呈“锯齿状”：代码沙盒率先工业化，但桌面操控、持续学习与家用机器人容错率构成硬瓶颈 | 791 名资深开发者调研过半用 AI 交付超 50% 代码；Cursor Composer 每 90 分钟更新权重；《AI 2027》均值推迟至 2031 年 |
| **算力、商业与社会** | 只要范式仍在高速变化，NVIDIA 的 CUDA 护城河与灵活性便难撼动；补贴退潮后广告化与 2,000 美元/月专业订阅将至 | Groq 估值 200 亿美元、Scale AI 近 300 亿美元、Anthropic 盗版书赔付 15 亿美元；硅谷进入 996 常态，离线“挣扎学习”愈发珍贵 |
