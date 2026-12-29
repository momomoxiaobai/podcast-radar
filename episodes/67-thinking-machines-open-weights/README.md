# 67 · 通往安全开源权重之路：模型源头解耦、Tinker 微调缓冲与分阶段生态防御

> **原文**：[A Safe Path to Open Weights](https://thinkingmachines.ai/blog/a-safe-path-to-open-weights/) · Thinking Machines Lab（约 15 分钟阅读）  
> **作者**：Thinking Machines Lab  
> **原发布**：2026-07-31 · **收录更新**：2026-12-29  
> **快速导航**：[精华摘要](./digest.md) · [精编全文](./transcript.md) · [原文全文](./verbatim.md) · [人物与术语](./glossary.md)

![通往安全开源权重之路封面图：模型安全解耦与生态纵深防御双维协同](assets/cover.svg)

## 一句话导读

安全的开源权重模型是让训练假设可检视、防止能力垄断的公共品，但其释放不可逆，一旦落入恶意者手中将在网安与 CBRN 领域引发真实滥用风险。Thinking Machines Lab 在开源 **Inkling** 与 **Inkling-Small** 后系统公布开源安全路线图：**以“模型本身安全 × 外部生态就绪”为双维坐标，实战复盘三轨评测、四机构外部红队与破防微调的增量风险核验，提出通过预训练文档级过滤从源头解耦危险知识与通用智能，并借 Tinker 托管微调中间层与分阶段渐进发布先武装生态、再依证据决定是否开源。**

## 核心内容导航

| 章节 | 对应原文主题 | 核心看点 | 配套图解 |
| :--- | :--- | :--- | :--- |
| **第一章** | Abstract / Open-weight models carry misuse risks | 开源权重的三大公共品价值、不可逆滥用风险、Anthropic Claude Mythos Preview 零日漏洞与攻防天平不确定性 | `cover.svg` |
| **第二章** | A safe path to open-weight models | “模型安全 × 生态纵深防御”双维坐标、接触与滥用张力、证据驱动的迭代开放与可逆暂缓原则 | — |
| **第三章** | How we assessed Inkling | 增量风险判准、内部三轨（含 17 语成对多模态）、Scale AI / Handshake AI / FAR.AI / Apollo 四机构红队与 Helpful-Only 破防微调 | `fig-1.svg` |
| **第四章** | Decoupling dangerous capabilities from general intelligence | 反思网安靶场刷榜文化、生物学实证细节可剥离假说、O'Brien（2025）《Deep Ignorance》文档级过滤与两大未解科学考题 | `fig-2.svg` |
| **第五章** | Supporting the safety ecosystem with staged releases | Tinker 托管微调中间层（自定义训练循环 vs 监控吊销）、Project GlassWing / AIxCC / `gpt-oss-safeguard` / 白盒碰撞测试、四大待定治理标准 | `fig-3.svg` |
| **第六章** | Building the safety ecosystem together | 防御增速须追平能力增速、跨机构生态致谢、Tinker 安全研究资助计划（Tinker safety grants）与安全团队招募 | — |

## 文档结构

- [`digest.md`](./digest.md) — **Tab 1 · 精华摘要**：四大核心判断、Inkling 三轨评测表与分阶段开放分工表、两段原句摘录及 4 幅靛蓝主题原创矢量信息图
- [`transcript.md`](./transcript.md) — **Tab 2 · 精编全文**：6 章完整中文技术精编，保留全部评估细则、文献脉络、行业案例、待解治理考题与章节直达锚点
- [`verbatim.md`](./verbatim.md) — **Tab 3 · 原文全文**：100% 完整保留 Thinking Machines Lab 官方原版英文全文（零删减）
- [`glossary.md`](./glossary.md) — **Tab 4 · 人物与术语**：15 组关键机构/论文作者与 14 项核心开源安全概念速查表
- `meta.json` — 结构化元数据与精确字数、图表统计
