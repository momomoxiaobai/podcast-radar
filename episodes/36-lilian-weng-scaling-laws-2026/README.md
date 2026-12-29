# 36 · 谨慎拟合缩放律：从算力配比演进、数据墙惩罚到对数外推的毫级陷阱

> **原文**：[Scaling Laws, Carefully](https://lilianweng.github.io/posts/2026-06-24-scaling-laws/) · Lil'Log（约 25 分钟阅读）  
> **作者**：Lilian Weng（翁丽莲，知名技术博客 Lil'Log 作者）  
> **原发布**：2026-06-24 · **收录更新**：2026-12-29  
> **快速导航**：[精华摘要](./digest.md) · [精编全文](./transcript.md) · [原文全文](./verbatim.md) · [人物与术语](./glossary.md)

![谨慎拟合缩放律封面图：IsoFLOP 抛物线、算力最优前沿与拟合误差放大](assets/cover.svg)

## 一句话导读

缩放律的核心是在有限算力下最优分配参数量 `N` 与数据量 `D`，但其优雅的幂律外表下暗藏诸多拟合陷阱。Lilian Weng 这篇 2026 年综述横跨 15 篇里程碑论文，系统串起**从 Amari（1992）到 Kaplan 与 Chinchilla 的 0.73 vs 0.50 分歧与嵌入层和解、流形维度与技能量化两大幂律成因假说、撞上数据墙后的指数折现与 2026 容量比显式过拟合惩罚（及强权重衰减解药），以及 L-BFGS 平均代替求和、两位小数截断与 `0.001` 毫级噪声如何在对数外推中撕裂预测**。

## 核心内容导航

| 章节 | 对应原文主题 | 核心看点 | 配套图解 |
| :--- | :--- | :--- | :--- |
| **第一章** | Early days: ML loss predictability | 六项核心符号、Amari 四类曲线、Hestness 四领域与三阶段规律、Rosenfeld 五参数联合曲面、VC 维旁注 | `cover.svg` |
| **第二章** | Kaplan & Chinchilla Scaling Laws | Kaplan `N_opt ∝ C^0.73` 与 `C ≈ 6ND` 完整推导、Chinchilla 三大拟合方法与 `70B/1.4T` 击败 Gopher `280B/300B` | — |
| **第三章** | Reconciling & Why power law? | Pearce & Song `N = N_\E + ω·N_\E^(1/3)` 和解局部斜率漂移；流形维度 `N^(-1/d)` 与离散技能量化模型 | `fig-1.svg` |
| **第四章** | Data-Limited Region (Part 1) | 数据墙与七步预训练清洗管线、Hernandez 重复数据双下降、Muennighoff `D'/N'` 折现与 `44` epoch 局限 | — |
| **第五章** | Data-Limited Region (Part 2) | Lovelace（2026）容量比显式过拟合惩罚 `+ P · R_D^δ · (N/U_D)^κ` 与强权重衰减缓解效应 | `fig-2.svg` |
| **第六章** | Trickiness & Toy simulation | 控制变量前提、Besiroglu 复现 Chinchilla 图 4 揪出 L-BFGS 早停与两位舍入、ChatGPT 三滑块毫级噪声仿真 | `fig-3.svg` |

## 文档结构

- [`digest.md`](./digest.md) — **Tab 1 · 精华摘要**：四大核心判断、五代缩放律里程碑对比表、两段原句摘录与 4 幅原创矢量信息图
- [`transcript.md`](./transcript.md) — **Tab 2 · 精编全文**：6 章完整中文技术精编，保留全部数学推导、实证规模、4 幅图解与章节直达锚点
- [`verbatim.md`](./verbatim.md) — **Tab 3 · 原文全文**：100% 保留 Lil'Log 官方原始英文全文（含 15 篇参考文献），零删减供核对检索
- [`glossary.md`](./glossary.md) — **Tab 4 · 人物与术语**：12 组关键研究者/里程碑团队与 16 项核心技术概念速查表
- `meta.json` — 结构化元数据与精确字数、图表统计
