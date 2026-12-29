# 89 · OpenAI GPT-6.2 Astra：脱离 RELION 与 Coot，用自研 GPU 代码在数小时内重构分子三维结构

> OpenAI 生命科学前沿研究出版物《Reconstructing molecular structures with AI》深度精编：与 Ligo Biosciences 联合推出 100 项冷冻电镜基准 CryoAnalysisBench，实测 GPT-6.2 Astra 在零联网、无 RELION 与 Coot 的标准 Codex 容器中，通过自主编写 GPU 原生分析代码与中间结果研判，在数小时内重构出逼近乃至超越专家存档分辨率的分子三维密度图与原子模型。

![OpenAI GPT-6.2 Astra 冷冻电镜分子结构重构研究封面图](./assets/cover.svg)

- **阅读导航**：[精华摘要（digest.md）](./digest.md) · [精编全文（transcript.md）](./transcript.md) · [原文全文（verbatim.md）](./verbatim.md) · [人物与术语（glossary.md）](./glossary.md)
- **原始出处**：[Reconstructing molecular structures with AI](https://openai.com/index/reconstructing-molecular-structures-with-ai/)（OpenAI Research Publication）
- **原发布**：2026-12-10 ｜ **更新时间**：2026-12-29

## 核心速览

2026 年 12 月 10 日，OpenAI 联合 **Ligo Biosciences** 发布冷冻电镜智能体评测基准 **CryoAnalysisBench**（共 100 项任务），系统评估前沿模型 **GPT-6.2 Astra** 在分子结构解析这一药物研发核心环节中的真实效用。出乎意料的是，Astra 无需依赖 RELION 或 Coot 等专业结构生物学软件，仅凭在断网隔离 Codex 沙盒中自行编写 GPU 原生代码并持续审视中间结果，即可将传统耗时数周的冷冻电镜分析压缩至数小时，且在标准及多项进阶复合物上追平甚至超越专家存档精度。

## 核心亮点与关键指标

| 维度 | 核心机制 / 评测切片 | 关键事实与量化指标 |
| :--- | :--- | :--- |
| **端到端自主轨迹** | **20S 蛋白酶体（EMPIAR-10218）** | 从 **1,173 部影片（1.7 TB）**自写 8 支脚本（`preview.py`→`post.py`），筛出 **137,931 个颗粒**、识别 **D7 对称**，**3.5 小时**收敛至 **2.2 Å** |
| **百项评测基准** | **CryoAnalysisBench**（零联网隔离容器） | **50** 密度图重构 + **30** 原子建模 + **10** 端到端 + **10** 局部提分；覆盖 **49** 项 C1 无对称、**40** 项膜蛋白，跨越 **40 kDa–3.4 MDa** 及完整腺病毒颗粒 |
| **密度图分辨率对标** | **标准样本与进阶复合物（FSC 0.143）** | 去铁铁蛋白 **1.50 vs 1.54 Å**、β-半乳糖苷酶 **1.76 vs 1.8 Å**、20S 蛋白酶体 **2.03 vs 2.1 Å**、70S 核糖体 **2.68 vs 2.9 Å**、MAVS CARD 纤维 **2.10 vs 4.2 Å**（Reward 97%）、亚硝酸还原酶 **3.09 vs 2.99 Å**、流感血凝素三聚体 **3.17 Å** |
| **原子模型构建** | **无 Coot 独立主链追踪与几何校验** | 覆盖 **60 kDa–360 kDa** 靶标，**>80%** 复合物主链达 **Cα lDDT ≥ 0.85**；**huntingtin–HAP40** 与 **SPT–ORM1** 空间冲突更少、**MolProbity** 评分优于专家存档 |
| **去工具加速与局限** | **30 项重构 RELION 消融对照** | 脱离 RELION 自写 **GPU 原生代码**使平均耗时**缩短约一半**；但当前强项仍集中于较易复合物，**早期决策误判**的级联效应亟待回溯机制破解 |

## 目录资产

- **原创结构化 SVG 封面与信息图（4 张，Teal 主题，0 QA 警告）**：
  - `assets/cover.svg`：GPT-6.2 Astra 2D 噪声影像到 3D 电子密度封面、零联网 Codex 内核与三大核心成果（760×420）
  - `assets/fig-1.svg`：20S 蛋白酶体 3.5 小时重构轨迹图——四级筛噪漏斗、中间结果闭环精修与传统数周耗时对照
  - `assets/fig-2.svg`：CryoAnalysisBench 100 项任务三维比例切面带与 40 kDa–3.4 MDa 分子量对数谱系轴
  - `assets/fig-3.svg`：无 RELION/Coot 实测六大复合物哑铃分辨率对标图与主链吻合/耗时减半/几何更优三维度仪表盘
- **官方原始科学图表（3 张，经逐张核验保留）**：
  - `assets/orig-1.webp`：冷冻电镜成像原理、Astra 20S 蛋白酶体（EMPIAR-10218）八步自主轨迹与原子模型构建官方原图
  - `assets/orig-2.webp`：CryoAnalysisBench 四类任务输入输出规范与三组环形分布官方原图
  - `assets/orig-3.webp`：六大生物复合物 Astra 重构密度图（蓝绿）与专家已存档密度图（紫色）同比例对标官方原图
