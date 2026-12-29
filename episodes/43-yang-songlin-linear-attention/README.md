# 43 · 线性注意力考古与未来架构推演：杨松琳拆解 Kimi Linear、MiniMax M2 与软硬协同法则

> **节目**：《张小珺 Jùn｜商业访谈录》第 119 期（1 小时 43 分钟）
>
> **原发布**：2025-11-08｜**收录更新**：2026-12-29
>
> **嘉宾**：杨松琳（MIT CSAIL 博士在读、Flash Linear Attention 核心作者、Kimi Linear 论文作者之一）｜**主持**：张小珺
>
> **来源**：[小宇宙原单集](https://www.xiaoyuzhoufm.com/episode/6908b9c80ceab2a71c48668c) · [GitHub 校读归档](https://github.com/learner20230724/zhangxiaojun-transcripts/tree/main/%E5%BC%A0%E5%B0%8F%E7%8F%BA%E5%95%86%E4%B8%9A%E8%AE%BF%E8%B0%88%E5%BD%95/119.%20Kimi%20Linear%E3%80%81Minimax%20M2%EF%BC%9F%E5%92%8C%E6%9D%A8%E6%9D%BE%E7%90%B3%E8%80%83%E5%8F%A4%E7%AE%97%E6%B3%95%E5%8F%98%E7%A7%8D%E5%8F%B2%EF%BC%8C%E5%B9%B6%E9%A2%84%E6%BC%94%E6%9C%AA%E6%9D%A5%E6%9E%B6%E6%9E%84%E6%94%B9%E8%BF%9B%E6%96%B9%E6%A1%88)

![线性注意力考古与未来架构推演封面图](assets/cover.svg)

在高质量文本渐近“数据墙”、长思维链解码成本飙升的 2025 年底，大模型架构战火从细粒度 MoE 全面烧向注意力机制。被社区称为“Linear Attention 之母”的 MIT CSAIL 博士在读、开源库 Flash Linear Attention（FLA）核心作者杨松琳返场对话张小珺，系统还原了线性注意力从 2020 年 Hebbian 纯加法到 2025 年 Kimi Delta Attention（KDA）通道级衰减的五代“考古史”，冷静复盘了 MiniMax M1→M2 折返、Qwen3-Next 与 Kimi Linear 的 3:1 混合新共识、DeepSeek 动态稀疏与 FP8 软硬协同，并预演了“用动态稀疏取代混合架构中全局注意力层”的未来终局。

## 阅读导航

- [精华摘要（digest.md）](./digest.md) — 4 大核心结论、1 张主流注意力范式对比表、3 张原创架构演进与推演图解
- [精编文稿（transcript.md）](./transcript.md) — 按原音频时间轴完整整理为 6 大章节，校订全部语音转写人名与专业术语
- [完整逐字稿（verbatim.md）](./verbatim.md) — 100% 零删节原始校读文本实录
- [人物与术语（glossary.md）](./glossary.md) — 12 组关键人物/机构与 16 个核心架构及硬件概念速查

## 核心看点一览

| 主题 | 核心结论 | 对应图解 |
| :--- | :--- | :--- |
| **线性注意力五代考古** | 两次 Context Wall 倒逼下，记忆机制从 Hebbian 纯加法历经 RetNet 固定衰减、GLA/Mamba2 输入门控与 DeltaNet 靶向擦写，汇流成通道级细衰减 KDA | [图 1：五代考古曲线](assets/fig-1.svg) |
| **3:1 共识与终局融合** | 纯线性早被证伪，字节、Qwen3-Next 与 Kimi 收敛于 3:1 混合并砍 RoPE；终局并非零和博弈，而是用选得准的动态稀疏取代混合层中剩余的全局层 | [图 2：路线象限与融合](assets/fig-2.svg) |
| **类脑接力与软硬协同** | FFN（海马体）已雕成细粒度 MoE，Attention（工作记忆）接棒扩窗口；硬件正把矩阵乘推向极致，DeepSeek 凭 FP8 Indexer 领跑软硬协同，开源模型与 SGLang 补齐 Infra 正循环 | [图 3：接力与生态飞轮](assets/fig-3.svg) |
| **缺卡倒逼与考古哲学** | 国内算力受限倒逼架构创新领先，硅谷则重投入优化器；科研最大难题是知道做什么，唯有“数学合理＋矩阵乘亲和＋好用开源库”才能让好思想流传 | [封面全景](assets/cover.svg) |
