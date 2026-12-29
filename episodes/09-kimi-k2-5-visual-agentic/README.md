# 09 · Kimi K2.5：15 万亿原生多模态与百智能体蜂群，如何重绘开源 Agentic AI 边界

> 开源原生多模态智能体模型 Kimi K2.5 官方技术博客深度精编：15T 视文联合预训练、自主视觉调试、PARL 并行强化学习与 45 项全栈基准。

![PARL 训练准确率与平均并行度演化曲线](./assets/kimi-fig-4.webp)

- **阅读导航**：[精华摘要（digest.md）](./digest.md) · [精编全文（transcript.md）](./transcript.md) · [人物与术语（glossary.md）](./glossary.md)
- **原始出处**：[Kimi K2.5: Visual Agentic Intelligence](https://www.kimi.com/blog/kimi-k2-5.html)（Moonshot AI，2026-01-27）

## 核心速览

2026 年 1 月 27 日，Moonshot AI（月之暗面）发布开源原生多模态智能体模型 **Kimi K2.5**。在 Kimi K2 基础上，团队投入约 **15 万亿（15T）混合视觉与文本 token** 持续预训练，验证了“大规模视文联合预训练下模态权衡消失、二者同步增益”的规律；同时推出无需预设角色与手工工作流的 **Agent Swarm（智能体蜂群）**，通过 **PARL（并行智能体强化学习）** 动态调度最多 **100 个子智能体**与 **1,500 次工具调用**，将端到端耗时最高缩减 **4.5 倍（−80%）**，并在 HLE（带工具）、BrowseComp 与 WideSearch 等多项智能体基准上反超闭源旗舰，API 成本仅为 GPT-5.2（xhigh）的 1/5 至 1/21。

## 核心亮点与关键指标

| 技术支柱 | 核心机制 | 关键量化指标 |
| :--- | :--- | :--- |
| **Agent Swarm 与 PARL** | 可训练编排器 + 冻结子智能体；分阶段奖励退火（`λ₁, λ₂ → 0`）破除串行坍缩与虚假并行；`CriticalSteps` 关键路径瓶颈约束 | 最高 **100 子智能体 / 1,500 次调用**；平均并行度攀升至 **~14×**；端到端提速 **3×–4.5×（最高降 80%）**；BrowseComp **78.4**、WideSearch **79.0** |
| **视觉驱动编程与自主调试** | 15T 原生视文联合预训练；图像/视频直出前端与算法代码；渲染截图自检 + 查文档迭代修复；开源终端产品 **Kimi Code** | Kimi Code Bench **57.4 ± 1.9**（较 K2 Thinking 升 13.7 分）；1503×3003 迷宫自动二值化 + BFS 求出 **113,557 步**最优解并自主迭代可视化 |
| **Office 知识工作生产流** | 直接通过对话产出 Word 行内批注、数据透视表财务模型、LaTeX PDF、100 页级深度报告与批量加密文档 | AI Office Benchmark 较 K2 Thinking 净胜率 **+59.3%**（71.2% vs 11.9%）；General Agent Benchmark 净胜率 **+24.3%** |
| **45 项全栈基准与性价比** | 默认 256k 上下文，覆盖推理、17 项视觉视频、9 项软件工程、长上下文、智能体检索与 GUI 桌面操控 | HLE-Full（带工具）**50.2**（省 10.1× 成本）；BrowseComp **74.9**（省 21.1×）；SWE-Verified **76.8**（省 5.1×）；OSWorld **63.3**；OCRBench **92.3** |

## 目录资产

- **原创结构化 SVG 信息图（3 张）**：`assets/fig-1.svg`（串行长链 vs 蜂群并行）、`assets/fig-2.svg`（PARL 奖励退火与关键路径演化）、`assets/fig-3.svg`（15T 原生多模态驱动自主视觉调试闭环）
- **官方实证图表（8 张）**：`kimi-cost-perf.webp`、`kimi-code-bench.webp`、`kimi-fig-3.webp`、`kimi-fig-4.webp`、`kimi-swarm-bench.webp`、`kimi-exec-time.webp`、`kimi-office-bench.webp`、`kimi-fig-10.webp`（另保留原始迷宫输入 `kimi-fig-9.webp`）
