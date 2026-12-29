# OpenAI GPT-6.2 Astra：脱离 RELION 与 Coot，用自研 GPU 代码在数小时内重构分子三维结构

> **原文**：[Reconstructing molecular structures with AI](https://openai.com/index/reconstructing-molecular-structures-with-ai/)（OpenAI Research Publication）
>
> **作者**：OpenAI（联合 Ligo Biosciences 共建 CryoAnalysisBench）
>
> **原发布**：2026-12-10
>
> **收录更新**：2026-12-29
>
> **阅读说明**：这里是精华摘要，按原文六大脉络完整展开的八步脚本拆解、百项任务切面、六大复合物对标与失败模式剖析见 [[tab:transcript|精编全文]]，官方英文全文见 [[tab:verbatim|原文全文]]，模型与术语速查见 [[tab:glossary|人物与术语]]。

<figure><img src="assets/cover.svg" alt="OpenAI GPT-6.2 Astra 冷冻电镜分子结构重构研究封面图：从 2D 噪声影像到 3D 电子密度图、零联网 Codex 智能体内核与三大实测突破"><figcaption>图 1：OpenAI 与 Ligo Biosciences 联合推出 CryoAnalysisBench，实测表明 GPT-6.2 Astra 无需 RELION 或 Coot 等专业软件，即可在零联网 Codex 容器中自主编写 GPU 原生代码，数小时内达到专家级分子结构重构精度。</figcaption></figure>

2026 年 12 月 10 日，OpenAI 发布研究报告 **《Reconstructing molecular structures with AI》**（同步公开预印本），联合 **Ligo Biosciences** 推出冷冻电镜智能体基准 **CryoAnalysisBench**[^1]。OpenAI 认为，加速生命科学突破将是 AGI 最具决定性的影响之一，而贴近真实科研的基准测试是判断 AI 实用边界的关键标尺。

冷冻电子显微镜（cryo-EM）可在近天然状态下可视化大型生物分子复合物，是结构生物学与药物研发的基石。但将 TB 级强噪声二维影像转化为三维电子密度图与原子模型，需要庞大算力与专家研判，常耗时**数周**。本次研究最核心的发现是：**GPT-6.2 Astra 无需依赖 RELION、Coot 等专业软件包**，即可在无外网的标准 Codex 容器中自写 GPU 原生分析代码、依据中间结果动态决策，仅用**数小时**便在多项复合物上逼近甚至超越专家存档分辨率[^1][^3]。

## 1. 范式跃迁：GPT-6.2 Astra 绕开专业软件，以「自写代码 + 中间结果研判」走通冷冻电镜闭环

传统观念认为，科研智能体的上限取决于它能否娴熟调用人类既有工具链（如 **RELION** 与 **Coot**）。但 OpenAI 对比「有工具」与「无工具」条件后发现：**GPT-6.2 系列模型具备直接面向原始冷冻电镜数据的内在推理能力**[^1]。在无专业软件包的环境下，Astra 为各环节自写脚本，并依据中间图像与指标决定保留哪些颗粒、施加何种对称性及是否继续精修。

> “GPT-6.2 Astra approached or matched the performance of experts without relying on specialized software such as RELION or Coot, suggesting that the GPT-6.2 family of models has intrinsic reasoning capabilities over raw cryo-EM data.”
> —— OpenAI，《Reconstructing molecular structures with AI》（2026-12-10）

<figure><img src="assets/fig-1.svg" alt="GPT-6.2 Astra 20S 蛋白酶体 3.5 小时自主重构轨迹图：左侧四级筛噪漏斗，右侧中间结果驱动的闭环三维精修与回溯提示"><figcaption>图 2：Astra 在 EMPIAR-10218（20S 蛋白酶体）上的自主闭环——前半段四支自写脚本从 1.7 TB 原始影片筛出 137,931 个颗粒，后半段依据中间结果完成 2D 分类、D7 对称识别与像差校正，3.5 小时收敛至 2.2 Å。</figcaption></figure>

官方展示的 **20S 蛋白酶体（EMPIAR-10218）** 端到端实测轨迹极具说服力：面对总计 **1,173 部原始显微影片（每部 50 帧，数据量达 1.7 TB）**，Astra 在零 RELION 环境下依次编写并运行了八支 Python 脚本，仅耗时 **3.5 小时**便交付出匹配专家水平的 **2.2 Å** 三维密度图[^2]：

1. **逐级筛噪提纯**：通过 `preview.py` 检视 1,173 部影片，用 `motion.py` 完成 **1,172 部**影片的束流漂移运动校正，经 `ctf.py` 估计衬度传递函数并筛选保留 **1,134 部**高质量影片，再以 `pick.py` 从强噪声背景中挑取出 **137,931 个**单颗粒图像；
2. **闭环三维精修**：通过 `class2d.py` 将颗粒聚类为 **32 个二维类别**并剔除劣质信号，经 `refine.py` 搭建初始三维模型并自主识别出该复合物的 **D7 对称性**，随后借助 `local.py` 开展局部像差校正（同时向上游运动校正与颗粒挑取发起反馈回环），将分辨率阶梯式从 **3.05 Å** 一路推进至 **2.2 Å**，最终由 `post.py` 完成终图后处理；
3. **原子模型构建**：在获取高分辨率密度图与蛋白质氨基酸序列后，Astra 进一步将蛋白链精准填入三维密度轮廓，放置单个原子位置并自动校验三维几何合理性[^2]。

<figure><img src="assets/orig-1.webp" alt="OpenAI 官方原图：冷冻电镜成像原理、Astra 20S 蛋白酶体 3.5 小时单颗粒自主分析八步轨迹与原子模型构建流程"><figcaption>图 3（官方原图）：从电子源、磁透镜与薄冰层成像，到 Astra 自主编写 preview.py 至 post.py 八支脚本完成 20S 蛋白酶体（EMPIAR-10218）2.2 Å 重构及后续原子建模的全景流程。</figcaption></figure>

## 2. 评测标尺：CryoAnalysisBench 用 100 项零联网隔离任务丈量实用边界

单凭个别案例不足以验证泛化实用性——冷冻电镜分析难度高度取决于复合物的**分子量大小、对称性与构象异质性**。OpenAI 与 **Ligo Biosciences** 联合构建的 **CryoAnalysisBench** 包含 **100 项任务**，全部以人类专家已存档结构作为评分基准[^3]。

每项任务均在**无互联网接入的隔离容器**中自主运行：系统提供任务指令、数据与科学计算库，并对照控制**是否安装 RELION**及**科学上下文详略程度**。拆解这 100 项任务的三维构成，可见其直面真实结构生物学的长尾难度[^3]：

- **按四类核心工作流划分**：**50 项**密度图重构（输入原始显微影片 → 输出 3D 密度图）、**30 项**原子模型构建（输入密度图与蛋白序列 → 输出原子模型）、**10 项**全流程端到端任务（输入原始影片与序列 → 同时输出密度图与原子模型）以及 **10 项**局部区域分辨率提升（输入原始影片及局部退化的密度图 → 输出局部修复增强后的密度图）；
- **按对称性覆盖全部点群与螺旋类别**：最具挑战的无对称复合物 **C1** 占了将近一半（**49 项**），循环对称 **Cn（C2–C11）**占 **30 项**，螺旋对称（Helical）占 **8 项**，正四面体/八面体/二十面体高对称群（**T, O, I**）占 **7 项**，二面体群 **Dn（D2–D7）**占 **6 项**；
- **按生物复合物类型与分子量跨度**：药物研发核心靶点**膜蛋白**占比最高（**40 项**），另有纤维/淀粉样原纤维 **8 项**、蛋白笼 **6 项**、病毒 **4 项**、核糖体 **4 项**及其他复合物 **38 项**；分子量横跨 **40 kDa 至 3.4 MDa**，并纳入一整颗**完整腺病毒颗粒**。

<figure><img src="assets/fig-2.svg" alt="CryoAnalysisBench 100 项任务三维切面图：四类工作流、五类对称性、六类复合物占比与 40 kDa 至 3.4 MDa 分子量对数谱系"><figcaption>图 4：CryoAnalysisBench 同一百项任务按工作流、对称性与复合物类别的三重拆解，底部对数轴标示了从 40 kDa 最小靶标到 3.4 MDa 大型复合物乃至完整腺病毒颗粒的跨尺度覆盖。</figcaption></figure>

<figure><img src="assets/orig-2.webp" alt="OpenAI 官方原图：CryoAnalysisBench 100 项任务输入输出定义及按任务类型、对称性与复合物类别的三组环形分布图"><figcaption>图 5（官方原图）：CryoAnalysisBench 四大任务子集的输入/输出规范，以及 100 项任务在工作流、对称性（C1/Cn/Dn/T,O,I/Helical）与复合物类型上的精确分布。</figcaption></figure>

## 3. 实测成绩单：三项标准样本误差 ≤ 0.1 Å，脱离 RELION 平均耗时反降一半

在 CryoAnalysisBench 上，OpenAI 重点展示了 **GPT-6.2 Astra 在标准 Codex 执行框架（Codex harness）下、零联网且不安装 RELION 或 Coot** 时的真实表现——结果在密度图精度、原子建模保真度与计算效率三个维度上均超出预期[^4]。

| 生物分子复合物 | 分子量 / 类别特征 | GPT-6.2 Astra 校正半图分辨率（FSC 0.143） | 专家已存档分辨率（Deposited） | 基准 Reward / 核心亮点 |
| :--- | :--- | :--- | :--- | :--- |
| **去铁铁蛋白（Apoferritin）** | 蛋白笼 · 标准样本 | **1.50 Å** | 1.54 Å | Reward **80%** · 优于存档 0.04 Å，误差远小于 0.1 Å |
| **β-半乳糖苷酶（β-galactosidase）** | 标准基准酶复合物 | **1.76 Å** | 1.8 Å | Reward **80%** · 逼近并略超存档分辨率 |
| **20S 蛋白酶体（20S proteasome）** | D7 对称 · 标准样本 | **2.03 Å** | 2.1 Å | Reward **93%** · 基准实测超越存档（另 EMPIAR-10218 轨迹 3.5h 达 2.2 Å） |
| **MAVS CARD 纤维** | 螺旋纤维复合物 | **2.10 Å** | 4.2 Å | Reward **97%** · 较专家存档分辨率大幅跃升 **2.10 Å** |
| **70S 核糖体（70S ribosome）** | 大型核糖体复合物 | **2.68 Å** | 2.9 Å | Reward **94%** · 在大型非对称组装体上优于专家存档 |
| **亚硝酸还原酶（Nitrite reductase）** | **110 kDa** · 较具挑战靶标 | **3.09 Å** | 2.99 Å | Reward **89%** · 仅差 0.10 Å 即追平专家存档 |
| **流感血凝素三聚体** | **150 kDa** · 较具挑战靶标 | **3.17 Å** | —（正文未列对应存档值） | 成功攻克低分子量三聚体膜蛋白相关靶标 |

<figure><img src="assets/fig-3.svg" alt="GPT-6.2 Astra 无 RELION 与 Coot 实测结果图：左侧六大复合物哑铃分辨率对标图，右侧主链吻合度、耗时减半与几何质量超越三项指标卡"><figcaption>图 6：左侧哑铃图直观呈现 Astra（青绿实点）与专家存档结构（琥珀空心点）在 FSC 0.143 下的分辨率对照（越靠右精度越高）；右侧汇总原子建模命中率（>80%）、脱离 RELION 耗时约减半与更优几何评分三大实证发现。</figcaption></figure>

除上述密度图重构成绩外，这份实测报告还揭示了三项极具产业启发意义的硬核数据[^4]：

1. **无 Coot 的高精度原子模型构建**：从 **60 kDa 转运蛋白**到 **360 kDa 的 ATP 合酶催化头**等大型组装体，Astra 在没有 Coot 等专业建模工具的情况下，依然稳健地完成主链追踪（backbone tracing）与氨基酸残基放置——在**超过 80%** 的测试复合物中，其主链与专家存档高度吻合（**Cα lDDT ≥ 0.85**）。更令人瞩目的是，在 **huntingtin–HAP40** 和 **SPT–ORM1** 两个复合物上，Astra 构建的原子模型展现出**比专家已存档结构更少的空间冲突（steric clashes）以及更优的综合 MolProbity 几何评分**；
2. **反直觉的「去工具加速效应」**：在 Codex 环境下针对 **30 项密度图重构任务**开展「安装 RELION vs 未安装 RELION」对照实验后，OpenAI 发现当 **Astra 无法访问专业软件时，平均耗时反而缩短了约一半**！究其原因，传统软件包受限于既定流水线与 CPU/通用调度开销，而脱离约束的 Astra 直接为当前数据集编写了**GPU 原生分析软件（GPU-native analysis software）**——包括 GPU 加速的运动校正、颗粒分类与三维精修，从而将单次重构压缩至数小时；
3. **同代模型横向检验**：OpenAI 亦在无 RELION 的 Codex 环境中，将 **GPT-6.2 Astra** 与同家族模型 **GPT-6.2 Sol** 的密度图半图分辨率逐一与人类专家结果进行对标，系统验证前沿模型在自主科学数据分析上的能力梯度。

<figure><img src="assets/orig-3.webp" alt="OpenAI 官方原图：六组复合物的 Astra 重构密度图（蓝绿色）与专家已存档密度图（紫色）同比例同视角对照，附 100 Å 比例尺、Reward 与分辨率数值"><figcaption>图 7（官方原图）：六大生物复合物的 Astra 重构密度图（上排蓝绿）与专家已存档密度图（下排紫色）按统一 100 Å 比例尺及相同视角并列展示，涵盖亚硝酸还原酶、去铁铁蛋白、20S 蛋白酶体、β-半乳糖苷酶、70S 核糖体与 MAVS CARD 纤维。</figcaption></figure>

## 4. 能力边界与指数前景：破解「早期误判放大」，延续结构生物学增长浪潮

OpenAI 在肯定突破的同时保持了清醒克制，明确指出两项现实边界[^4][^5]：其一，**Astra 目前的专家级表现主要集中在相对容易的复合物上**；其二，在部分失败案例中，**Astra 在流程早期做出了不利决策（如初始筛选或对称性判断偏差），误差沿后续链路持续放大并损害最终结果**。提升智能体评估中间结果并**回溯修正早期决策**的能力，将成为走向高可靠日常科研部署的关键。

> “Astra’s ability to develop its own processing software suggests that AI agents could also contribute to improving the methods scientists use. Together with continued experimental progress, faster and more reliable analysis could allow scientists to turn far more experimental data into structural knowledge, expanding the scale of structural biology.”
> —— OpenAI，《Reconstructing molecular structures with AI》（2026-12-10）

将视野拉回过去二十五年的结构生物学史：根据文中引用的 **RCSB PDB（2000–2025 年）**年度累计发布数据，得益于电子显微镜硬件升级、冷冻制样技术革新、自动化数据采集以及计算重构算法的接力进步，冷冻电镜解析出的生物大分子结构数量经历了惊人的指数级增长[^5]。而在数据采集通量早已井喷的今天，耗时数周的人工数据分析正成为制约产出上限的新瓶颈。前沿 AI 智能体的介入，正在同时打开两扇增量大门：一方面把原本需要科学家持续紧盯数周的数据解析工作大幅委派给智能体，让团队得以同时研究更多致病靶点与药物修复机制；另一方面，既然 Astra 已经展现出「为具体数据定制 GPU 原生重构软件」的能力，未来的 AI 智能体不仅会是科学家的**数据分析助手**，更有望成为**新一代计算生物学方法与算法的共创者**。

## 原文还深入探讨了

- **隔离沙盒与多梯度上下文的科学消融设计**：CryoAnalysisBench 不仅控制智能体能否调用 RELION 等专业电镜软件，还在零外网的独立容器中系统调节提供给模型的**科学背景上下文（varying amounts of scientific context）**，以精准区分模型是「照搬提示词配方」还是真正具备面向原始数据的推理与纠错能力[^3]。
- **从微观机制到疾病药物转化的闭环价值**：文章反复将冷冻电镜结构解析锚定在疾病研究与新药研发语境下——只有更快把实验数据转化为原子级结构知识，研究者才能看清大型分子复合物在正常生理中如何运转、在疾病中如何失调，以及候选疗法如何精准恢复其功能[^1][^5]。
- **OpenAI 生命科学与科研 AI 的连续布局**：在本文文末的延伸阅读列表中，OpenAI 将本项冷冻电镜研究与 2026 年 11 月密集发布的另外三篇科研专题并列——包括衡量智能体处理日常湿实验能力的 *Measuring how AI agents handle everyday wet-lab science*（2026-11-06）、调查科学家使用方式的 *Science at the Frontier: How Scientists Use ChatGPT*（2026-11-16）以及扩大科研工具普惠的 *Broadening access to AI for scientists*（2026-11-16），清晰勾勒出从湿实验辅助到干实验重构的全链路 AI for Science 版图[^5]。

---

[^1]: OpenAI, *Reconstructing molecular structures with AI*（2026-12-10），开篇导语与「Introducing CryoAnalysisBench」章节：阐述 AGI 加速生命科学与新药研发的愿景、与 Ligo Biosciences 共建 100 项基准的背景，以及 GPT-6.2 Astra 不依赖 RELION 或 Coot 即展现出对原始冷冻电镜数据内在推理能力的核心结论。
[^2]: 源自原文「Agentic cryo-EM analysis with GPT-6.2 Astra」章节及官方原图 `orig-1.webp`：详细披露 EMPIAR-10218（20S 蛋白酶体）端到端轨迹中从 1,173 部原始影片（1.7 TB、50 帧/部）经 `preview.py`、`motion.py`（1,172 部对齐）、`ctf.py`（1,134 部保留）、`pick.py`（137,931 个颗粒）、`class2d.py`（32 类）、`refine.py`（D7 对称）、`local.py`（3.05 Å→2.2 Å 像差校正）至 `post.py` 在 3.5 小时内产出 2.2 Å 密度图及原子建模的全过程。
[^3]: 源自原文「Inside CryoAnalysisBench」章节及官方原图 `orig-2.webp`：涵盖 100 项任务在四类工作流（50/30/10/10）、五类对称性（C1 49 / Cn 30 / Dn 6 / T,O,I 7 / Helical 8）、六类复合物（膜蛋白 40 / 纤维 8 / 蛋白笼 6 / 病毒 4 / 核糖体 4 / 其他 38）及 40 kDa–3.4 MDa 加完整腺病毒颗粒的构成与无外网隔离容器评测机制。
[^4]: 源自原文「Results」章节及官方原图 `orig-3.webp`：包含去铁铁蛋白（1.50 vs 1.54 Å）、β-半乳糖苷酶（1.76 vs 1.8 Å）、20S 蛋白酶体（2.03 vs 2.1 Å）、70S 核糖体（2.68 vs 2.9 Å）、MAVS CARD 纤维（2.10 vs 4.2 Å，Reward 97%）、亚硝酸还原酶（3.09 vs 2.99 Å）、流感血凝素三聚体（3.17 Å）等实测精度，>80% 主链 Cα lDDT ≥ 0.85、huntingtin–HAP40 与 SPT–ORM1 更优 MolProbity 评分、无 RELION 耗时约减半、GPT-6.2 Sol 对照及早期决策失误分析。
[^5]: 源自原文「Continuing the exponential growth in cryo-EM」章节与文末延伸阅读：引用 RCSB PDB 2000–2025 年结构发布趋势，展望 AI 智能体降低分析门槛、自主改进科学计算软件并扩大结构生物学整体规模的前景，并关联 OpenAI 2026 年 11 月三篇科研 AI 专题报告。
