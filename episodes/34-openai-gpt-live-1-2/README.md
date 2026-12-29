# 34 · GPT-Live-1.2：原生全双工视频落地，当 AI 首次在真实噪声中同时听、说、看

> OpenAI 实时多模态模型 GPT-Live-1.2 官方发布全文深度精编：原生全双工视频与 GPT-6.3 Astra 动态委派、视听 10 项全量基准双线 4/5 领跑、API `speech_eagerness` 节奏控制与四大企业实测、Be My Eyes 无障碍赋权及安全边界。

![GPT-Live-1.2 官方发布封面图：原生全双工听、说、看三轨协同与视听双线基准领跑](./assets/cover.svg)

- **阅读导航**：[精华摘要（digest.md）](./digest.md) · [精编全文（transcript.md）](./transcript.md) · [原文全文（verbatim.md）](./verbatim.md) · [人物与术语（glossary.md）](./glossary.md)
- **原始出处**：[Introducing GPT-Live-1.2 with full-duplex video](https://openai.com/index/introducing-gpt-live-1-2/)（OpenAI Official Release）
- **原发布**：2026-12-18 ｜ **更新时间**：2026-12-29

## 核心速览

2026 年 12 月 18 日，OpenAI 发布新一代全双工语音与实时视频模型 **GPT-Live-1.2**（复杂推理后台委派 **GPT-6.3 Astra**）及面向 Free/Go 用户的普惠版 **GPT-Live-1.2 Quip**，正式接替本月早些时候退役的 **Advanced Voice**。新模型首次将全双工架构延伸至实时摄像头与手机共享屏幕，在 **5 项视频基准中有 4 项领先或并列第一**、**5 项语音基准中有 4 项夺得第一**，并将噪声与旁白干扰下的对话表现从前代 `60.0%` 推升至 **94.0%**，多语言关键实体全通率 `τ-Entity (pass³)` 从 `34.0%` 跃升至 **60.8%**。

## 核心亮点与关键指标

| 维度 | 核心机制 / 落地产品 | 关键量化指标 |
| :--- | :--- | :--- |
| **原生全双工视听架构** | 连续并行处理语音流与相机/共享屏视频帧，动态决定插话时机并按需委派 `GPT-6.3 Astra` | 覆盖 ChatGPT Plus/Pro/Business/Enterprise、Codex、Dots 与 API；Free/Go 默认切至 `Quip` |
| **视频与语音 10 项基准** | 涵盖 `AV-SpeakerBench`、`ProactiveVideoQA`、`RepCount-A`、`τ-Voice 2.0`、`τ-Entity`、`Full-Duplex-Bench 1.5` | 视频 **4/5** 领跑（AV-Speaker **80.0%**）；语音 **4/5** 第一（抗噪 **94.0%** +34pp、τ-Entity **60.8%** +26.8pp） |
| **音色扩容与 API 代理** | 新增 `speech_eagerness` 调节响应快慢；支持硬件视觉排障与共享屏看板向导 | ChatGPT **41 款**音色（11 语种，+15）；API **40 款**音色（+10） |
| **四大企业实测战绩** | Fin Voice、HubSpot Breeze、Sable Aidan 虚拟点击器、noon Mike 语音导购 | 幻觉降 **1 个数量级** & 可靠性 **+20%**；CRM 委派 **79/80（98.8%）**；点击时机 **94%** |
| **无障碍与视听安全** | 衔接 Skydive，携手 Be My Eyes 赋能盲人/低视力独立生活；实拍 + 合成影像视频安全评测 | 音频安全优于 `1.1`（含青少年场景），视频安全优于退役 `Advanced Voice`；坦承快动作/小字/跳步三类局限 |

## 目录资产

- **原创结构化 SVG 封面与信息图（4 张，Emerald 主题，0 QA 警告）**：
  - `assets/cover.svg`：GPT-Live-1.2 听/说/看全双工三环封面与核心指标（760×420）
  - `assets/fig-1.svg`：用户连续输入、GPT-Live-1.2 全双工主轨与 GPT-6.3 Astra 复杂委派三轨并发流
  - `assets/fig-2.svg`：视频 5 项与语音 5 项官方基准全量哑铃对比图
  - `assets/fig-3.svg`：消费视觉辅助、无障碍、API 音视频代理与企业语音自动化四象限及安全边界
