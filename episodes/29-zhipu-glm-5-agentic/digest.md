# GLM-5：从“氛围编程”迈向智能体工程，744B 稀疏底座与异步 RL 如何重绘开源边界

> **原文**：[GLM-5: from Vibe Coding to Agentic Engineering](https://arxiv.org/abs/2602.15763)（智谱 AI · 清华大学技术报告，2026 年 2 月 17 日）
>
> **作者**：Zhipu AI / GLM-5 Team（唐杰、董昱晓、曾奥涵、吕鑫、侯振宇、杜政晓等）
>
> **阅读说明**：这里是精华摘要，完整六章精编、全量架构表与算法公式见 [[tab:transcript|精编全文]]，完整英文技术报告见 [[tab:verbatim|原文全文]]，关键机构与核心概念速查见 [[tab:glossary|人物与术语]]。

<figure>
![GLM-5 与前沿模型在 8 项 ARC 基准上的官方评测对比](assets/orig-1.png)
<figcaption>GLM-5 与 DeepSeek-V3.2、Claude Opus 4.5、Gemini 3 Pro、GPT-5.2（xhigh）在 8 项智能体、推理与编程（ARC）核心基准上的官方对比（来源：arXiv:2602.15763 Figure 1）。</figcaption>
</figure>

2026 年 2 月，智谱 AI 联合清华大学发布开源旗舰模型 **GLM-5**，将技术报告主题直指软件工程的核心拐点：**从“氛围编程（Vibe Coding）”迈向“智能体工程（Agentic Engineering）”**[^1]。在氛围编程阶段，人类仍是主驾驶，靠写提示词让 AI 输出局部片段并亲自排错；而在智能体工程时代，AI 必须独立完成长程规划、跨文件编码、沙盒验证与多轮自纠，交付端到端工程结果。

跨越这道门槛不能只靠堆参数，真正的瓶颈在于长上下文算力成本、长程强化学习的同步空等，以及静态刷榜与真实开发之间的鸿沟。**GLM-5 将参数量翻倍至 744B（激活 40B）并完成 28.5 万亿 Token 预训练，同时借助 DeepSeek 稀疏注意力（DSA）、`slime` 全异步智能体 RL 引擎，以及首日覆盖七大国产芯片的全栈优化给出系统级解法。** 实测显示，GLM-5 较 `GLM-4.7` 综合提升约 **20%**，成为**首个在 Artificial Analysis Intelligence Index v4.0 突破 50 分的开源权重模型**（较前代 42 分大涨 8 分），在 LMArena Text 与 Code Arena 双双夺得开源第一，并在模拟全年经商的 Vending-Bench 2 中以 **4,432 美元**余额刷新开源长程规划纪录。

更具说服力的检验来自发布前的匿名盲测：团队以代号 **“Pony Alpha”** 将 GLM-5 放上 OpenRouter 平台。脱掉品牌光环后，它在复杂编程与智能体任务上的表现迅速刷屏社区——统计显示 **25% 的用户猜这是 Claude Sonnet 5，20% 猜 DeepSeek，10% 猜 Grok**，直到揭晓谜底，全球开发者才惊觉这是一款以 MIT 协议开放的中国开源旗舰。

## 1. 744B-A40B 稀疏底座叠加 DSA 索引器：仅用 200 亿 Token 续训换来长文算力减半

从 `GLM-4.5`（总参 355B、激活 32B、160 专家）演进到 `GLM-5`，团队把专家总数扩至 **256 个路由专家 + 1 个共享专家**（单次激活 8 个路由专家，总参 **744B**、激活 **40B**），同时将总层数精简至 **80 层**（含 3 层稠密、75 层 MoE 与共享参数 MTP 模块）以压缩跨节点专家并行通信开销[^2]。底座训练先在 **27 万亿 Token** 语料上完成通用、代码与推理预训练（代码去重唯一 Token 扩容 28%，数学与科学文档严格剔除模板化与合成数据），随后经三阶段中期训练将上下文逐级拉长至 **32K（1T）→ 128K（500B）→ 200K（50B）**，累计消耗 **28.5 万亿 Token**，其中仅真实仓库级的 Issue–PR 上下文语料便高达 **1,000 万对、160B 唯一 Token**。

真正让 200K 超长上下文跑得起、用得起的，是三项环环相扣的底层架构微调：

- **MLA-256 叠加 Muon Split，填平精度与解码双坑**：576 维潜在 KV 的 MLA 虽然省显存，但搭配 Muon 优化器时精度落后于 `GQA-8`（HumanEval 33.5 vs 38.5）。团队提出 **Muon Split**——将多头投影矩阵按注意力头拆分后分别做正交化，不仅让 MLA 追平 `GQA-8`（MMLU 62.5、BBH 51.8），更在免裁剪下稳住了全周期注意力 Logits。同时，团队将 `V` 头维度扩至 **256**、注意力头减三分之一至 **64 头**，训练算量不变却省掉三分之一解码计算。
- **3 层参数共享 MTP，抬高投机解码收益**：GLM-5 在训练阶段对 **3 层 MTP 共享同一套权重**，既让草稿模型显存与 `DeepSeek-V3` 持平，又在 4 步投机设定下将平均接收长度推至 **2.76**，超越 `DeepSeek-V3.2` 的 **2.55**。
- **DSA 无损稀疏注意力：20B Token 续训即追平稠密 MLA**：团队在 GLM-9B 上对比 SWA 交替窗口、束搜索层选及线性注意力 `GDN` / `SimpleGDN`，证实固定窗口或线性近似在 128K 细粒度检索上必然掉点（RULER@128K 最高跌 30.35 分，RepoQA@128K 至少跌 7.33 分）。唯独 **DSA** 靠闪电索引器动态筛取 `Top-K = 2048` 关键 Token，剔除约 **90%** 冗余且理论上无损。GLM-5 仅以 **1,000 步稠密预热 + 20B Token 稀疏适配**（远低于 `DeepSeek-V3.2` 的 943.7B），便在 128K 长文评测（MQ-NIAH `100.0`、MV-NIAH `97.0`、SQuAD `86.0`）与 SFT 损失曲线上追平 MLA，**将长序列注意力算力压低 1.5–2 倍**。

<figure>
![从氛围编程到智能体工程与 GLM-5 稀疏架构压缩示意图](assets/fig-1.svg)
<figcaption>图 1：从单轮人工兜底的“氛围编程”转向自主规划与沙盒自纠的“智能体工程”，底层依托 744B-A40B MoE、DSA 稀疏索引漏斗、MLA-256 与 3 层共享 MTP 协同压低长文算力成本。</figcaption>
</figure>

## 2. `slime` 全异步解耦 RL 与万级沙盒：打破长尾气泡，稳住长程策略迭代

把 744B 基座锻造成真正的软件工程师，靠的是五阶段后训练流水线：**多任务 SFT → 推理 RL → 智能体 RL → 通用 RL → 在线跨阶段蒸馏**[^3]。SFT 阶段将上下文推至 **202,752 Token**，并引入三类思考范式——每轮行动前先思后行的**交错思考（Interleaved Thinking）**、跨轮完整保留思考块避免反复重推的**保留思考（Preserved Thinking）**，以及按任务轻重灵活开关的**轮次级思考（Turn-level Thinking）**；对长程轨迹中的错误片段，团队选择**保留上下文但屏蔽其损失梯度**，让模型学会纠错而非强化错误动作。

进入强化学习后，长程智能体面临的最大工程死结是**极端的长尾效应**：在传统同步 RL 中，哪怕 99% 的短轨迹已经跑完，只要有一条复杂代码调试轨迹卡在沙盒里，整片训练 GPU 都只能干等。GLM-5 基于统一后训练框架 **`slime`** 构建了彻底解耦的**全异步智能体 RL 引擎**，用一连串硬核工程与算法组合拳把集群吞吐与训练稳定性同时拉满[^4]：

- **生成与训练物理分离，多维压低长尾延迟**：`slime` 将 Rollout 与 Trainer 拆至独立 GPU 节点，推理侧持续采样、满批即训，每 `K` 步同步权重并**重置优化器**。推理侧结合 **PD 分离**（防长前缀 Prefill 打断 Decode）、**FP8 + MTP**（专治小批量慢轨迹）、**DP 感知一致哈希路由**（锁死同实例 KV 复用）与**心跳容错**；多任务编排器以微服务支撑 **1,000+ 并发轨迹**。
- **五大稳定性护栏，防离策略与稀疏注意力崩塌**：**TITO 网关**直接透传原始 Token ID 流消除重分词错位；**直接双边重要性裁剪**复用采样对数概率，把越出 `[1-ε_l, 1+ε_h]` 的 Token 梯度归零，免去历史策略追踪；按 `w' - w_0 > τ` 剔除过期轨迹并过滤沙盒崩溃样本（组内有效过半则补齐，否则丢弃）。在 DSA 推理 RL 中，团队更发现非确定性 CUDA / TileLang `top-k` 会在数步内引发熵崩塌，**改用确定性 `torch.topk` 并默认冻结索引器参数后，大规模 RL 立即恢复稳定攀升**。
- **跨阶段在线蒸馏与万级可验证沙盒**：终局采用**在线跨阶段蒸馏**（以推理 RL 与通用 RL 终版为教师，用对数概率差作优势，`G = 1`、`batch = 1024` 高吞吐防遗忘）。环境端依托 `RepoLaunch` 建成覆盖 **9 语种、超 10,000 个真实 SWE 沙盒**；依托 `Harbor` 合成 Docker 构建准确率超 **90%** 的终端环境；基于 **200 万网页知识图谱**合成多跳检索题（配套“保留近 5 轮 + 超 32K 重置”的分层上下文管理，将 BrowseComp 从 `55.3%` 提至 `62.0%` 再冲至 **`75.9%`**）；并以三级 DOM 与视觉奖励治理 HTML 幻灯片作弊（16:9 合规率 `40% → 92%`）。

<figure>
![slime 异步智能体强化学习双环解耦架构图](assets/fig-2.svg)
<figcaption>图 2：GLM-5 基于 slime 的异步解耦 RL 双环引擎。左侧 Rollout 集群依托 PD 分离、DP 路由与心跳容错高并发采样，经 TITO 网关直传 Token 流；右侧 Trainer 集群借助双边裁剪、确定性 torch.topk 与跨阶段蒸馏持续更新并周期性同步权重。</figcaption>
</figure>

> “在氛围编程中，人类通过提示词让 AI 写代码；而在智能体工程中，AI 智能体自己写代码——它们自主规划、落地实现并持续迭代。”
> —— Zhipu AI / GLM-5 Team，《GLM-5: from Vibe Coding to Agentic Engineering》第 4 节

## 3. ARC 全面刷新开源上限，CC-Bench-V2 坦诚拆解与闭源旗舰的最后差距

在覆盖推理、编程与智能体的 21 项主流基准（Table 7）上，**GLM-5 横扫开源阵营，并在多项核心智能体指标上反超闭源旗舰**[^5]。下表汇总了最具代表性的 10 项前沿对决成绩：

| 评测基准 | GLM-5（开源） | GLM-4.7（前代） | DeepSeek-V3.2（开源） | Claude Opus 4.5（闭源） |
| :--- | :---: | :---: | :---: | :---: |
| **HLE（带工具）** | **50.4** | 42.8 | 40.8 | 43.4* |
| **SWE-bench Verified** | **77.8** | 73.8 | 73.1 | 80.9 |
| **SWE-bench Multilingual** | **73.3** | 66.7 | 70.2 | 77.5 |
| **Terminal-Bench 2.0（Terminus-2）** | **56.2 / 60.7†** | 41.0 | 39.3 | 59.3 |
| **CyberGym（安全编程）** | **43.2** | 23.5 | 17.3 | 50.6 |
| **BrowseComp（含上下文管理）** | **75.9** | 67.5 | 67.6 | 57.8 |
| **τ²-Bench（双控工具对话）** | **89.7** | 87.4 | 85.3 | 91.6 |
| **MCP-Atlas（公开集 500 题）** | **67.8** | 52.0 | 62.2 | 65.2 |
| **Vending-Bench 2（全年经营余额）** | **$4,432** | $2,377 | $1,034 | $4,967 |
| **GDPval-AA Elo（经济价值任务）** | **1,409** | 1,198 | 1,195 | 1,400 |

*注：标 `*` 为 HLE 全集结果；标 `†` 为修正指令歧义后的 Terminal-Bench 2.0 Verified 结果。GLM-5 亦在 SWE-bench Multilingual（73.3）与 Vending-Bench 2（$4,432）上超过 GPT-5.2 xhigh（72.0 / $3,591），在 SWE-bench Verified（77.8）与 GDPval-AA（1,409）上超过 Gemini 3 Pro（76.2 / 1,201）。*

更难能可贵的是，智谱团队并没有停留在静态榜单上自嗨。针对 `SWE-bench Verified` 发布超两年、仅考孤立单次提交的局限，团队不仅在持续抓取新 Issue 的防污染基准 **SWE-rebench（2026 年 1 月期）** 上给出 `42.1%`（紧贴 Claude Opus 4.5 的 `43.8%`，高于 Kimi K2.5 的 `37.9%`），更自建了全自动内部套件 **CC-Bench-V2** 来检验真实开发体验：

- **前端全自动评测（Agent-as-a-Judge）**：覆盖 7 大应用场景、220 个任务与 HTML/React/Vue/Svelte/Next.js 技术栈。项目先在 Docker 内静态构建，随后由装备 Playwright MCP 的多模态评审智能体实机点击、截图、看终端逐项核验——该评审员与人类专家的逐项一致率达 **94%**，跨模型排名 Spearman 相关性达 **85.7%**。GLM-5 的前端构建成功率（BSR）飙至 **98.0%**（React/Vue/Svelte 均 100%，超 Claude Opus 4.5 的 93.0%），细粒度检查项通过率（CSR 均值 `74.8%`）亦几乎打平 Opus 4.5（`75.7%`）；但团队也坦诚指出，**整题全通率（ISR）在三大技术栈上仍落后 Opus 4.5**（如 React `34.6%` vs `39.7%`），说明“做对大部分需求”与“端到端零瑕疵交付”之间仍有最后一公里。
- **后端与长程链式开发**：在 85 道涵盖 6 种后端语言的严苛全单测任务上，GLM-5（`25.8%`）已与 Claude Opus 4.5（`26.9%`）不相上下；在数万文件级仓库中不给文件名、按业务语义反查深层代码的**大型代码库探索**任务中，GLM-5 更以 **`65.6%`** 反超 Opus 4.5（`64.5%`）。但在由真实 PR 多提交聚类而成的**多步链式开发任务**里，GLM-5（`52.3%`）与 Opus 4.5（`61.6%`）仍有 9.3 个百分点差距——原因在于长链上的微小失误会在后续提交中级联放大，这正是智谱将“长程上下文一致性与长周期自纠”列为下一代攻坚焦点的直接依据。

<figure>
![CC-Bench-V2 真实智能体工程体验官方评测图](assets/orig-2.png)
<figcaption>CC-Bench-V2 官方评测结果：GLM-5 在前端构建成功率（98.0%）与大型仓库探索（65.6%）上超越 Claude Opus 4.5，后端工程（25.8%）基本持平，但在多步链式开发（52.3% vs 61.6%）上仍存追赶空间（来源：arXiv:2602.15763 Figure 4 右）。</figcaption>
</figure>

<figure>
![Vending-Bench 2 全年 365 天模拟经营资金曲线](assets/orig-3.jpeg)
<figcaption>Vending-Bench 2 365 天模拟经营余额曲线（Andon Labs 独立评测）：GLM-5（洋红粗线）全年稳步复利收官 4,432 美元，稳居开源第一并逼近 Claude Opus 4.5，显著领先 GPT-5.2 与 GLM-4.7（来源：arXiv:2602.15763 Figure 4 左）。</figcaption>
</figure>

## 4. 首日全栈打通七大国产算力，单机昇腾将长序列部署成本砍半

相比许多仅停留在 CUDA 生态的开源权重，GLM-5 的另一项标志性工程贡献在于**发布首日即完成对七大主流国产芯片平台的全栈深度适配**：华为昇腾（Ascend）、摩尔线程（Moore Threads）、海光（Hygon）、寒武纪（Cambricon）、昆仑芯（Kunlunxin）、沐曦（MetaX）与燧原（Enflame）[^6]。

报告以华为昇腾 **Atlas 800T A3** 为样本，公开了将 744B 巨型稀疏模型压进**单台国产服务器**且跑出商业级吞吐的三层协同方案：

1. **混合精度极致量化（W4A8 + W8A8）**：借助 `msModelSlim` 工具按模块敏感度分级压缩——核心 Attention 与稠密 MLP 保留 **W8A8（INT8）** 稳住数值精度，占显存大头的 256 个 MoE 专家则下探至 **W4A8（INT4）**，同时叠加 `QuaRot` 离群值旋转抑制与 `Flex_AWQ_SSZ` 缩放校准，把 744B 模型无损塞进单机显存。
2. **NPU 定制融合算子**：针对稀疏注意力在 NPU 上的访存瓶颈，团队手写三大融合内核——将打分、ReLU 与 Top-K 合而为一的 **Lightning Indexer**（重叠计算与访存）；并行完成 KV 筛选与稀疏注意力的 **Sparse Flash Attention**；以及将 **13 个细碎预处理小算子融合成单个超级算子的 MLAPO**，充分压榨 NPU 内部 Vector 与 Cube 单元的硬件级并行。
3. **推理引擎深度调度**：在 `vLLM-Ascend` 与 `SGLang` 上同时落地**异步调度**（让 D2H 采样拷贝与下一步解码准备重叠以消除调度气泡）、**RadixCache 与 Prefix Cache**（将 KV 缓存延伸至主机内存以强化长前缀复用）、**Attention DP + MoE EP 混合并行叠加 FlashComm**（切分 AllReduce 把通信隐藏在计算之后），以及 **MTP 多 Token 生成**拉高计算密度。

这套软硬协同直接改写了国产算力的经济账：**GLM-5 在单台国产节点上即可跑出比肩国际双 GPU 集群的推理性能，同时将长序列生产部署成本直降 50%。**

<figure>
![GLM-5 六维前沿能力雷达与国产芯片全栈优化阶梯](assets/fig-3.svg)
<figcaption>图 3：左图为 GLM-5 在六大核心 ARC 基准上对 GLM-4.7 与 Claude Opus 4.5 的全面对标；右图为首日适配七大国产芯片并以昇腾 Atlas 800T A3 实现单机承载与长文降本 50% 的三层软硬协同栈。</figcaption>
</figure>

> “Pony Alpha（GLM-5）的成功不只关乎冰冷的榜单分数，它标志着我们的重心彻底转向工程级可靠性。这次匿名发布让我们跨越了地缘与品牌偏见——社区拥抱这个模型，纯粹是因为它真的好用。”
> —— Zhipu AI / GLM-5 Team，《GLM-5: from Vibe Coding to Agentic Engineering》第 8 节

## 原文还探讨了

报告还公开了三组极具实操价值的工程细节：在**大规模预训练基础设施**（2.4 节）上，披露了柔性 MTP 放置、双缓冲 Pipeline ZeRO2 梯度分片、零冗余分布式 Muon、逐层激活卸载与序列分块输出投影，并在 SFT 引入位级一致的 **INT4 QAT**；在**真实通用能力评测**（6.3 节）上，以 `ZMultiTransBench`（1,220 句七语种）、`MENT-SNS`（753 句涉梗与诗词）、`ZMultiDialBench`、`IF-Badcase`（450 例）与 `ToolCall-Badcase`（200 例）五套混合基准证实 GLM-5 在日常通用维度全面优于 `GLM-4.7`；此外，结尾致谢了 **Hugging Face、SGLang、vLLM、MLX、Amazon Bedrock、Vertex AI、Cerebras、OpenRouter、TRAE、Cline** 等数十家全球生态伙伴。

---

*来源：智谱 AI 与清华大学 GLM-5 Team 官方技术报告《[GLM-5: from Vibe Coding to Agentic Engineering](https://arxiv.org/abs/2602.15763)》（arXiv:2602.15763，2026 年 2 月 17 日发布），全文所有架构参数、算法公式、基准得分、消融数据与国产芯片适配细节均严格核验自原始论文及官方配图。*

[^1]: 原文 Abstract、Section 1（Introduction）及 Section 8（Easter Eggs）：阐述从 Vibe Coding 向 Agentic Engineering 的范式切换，给出 Artificial Analysis Intelligence Index v4.0 首个开源 50 分、LMArena 双开源第一、Vending-Bench 2 余额 4,432 美元及 OpenRouter 匿名实验“Pony Alpha”统计数据。
[^2]: 原文 Section 2（Pre-Training，2.1–2.3 节）及 Appendix A（Table 10）：完整披露 744B/40B、256+1 专家、MLA-256、Muon Split、3 层参数共享 MTP（Accept Length 2.76 vs DeepSeek-V3.2 的 2.55）、DSA 两阶段续训（1,000 步预热 + 20B Token 稀疏适配）、SWA/GDN/SimpleGDN 消融及 28.5T 语料与三阶段 200K 中期训练。
[^3]: 原文 Section 3（Post-Training，3.1–3.6 节）：涵盖 202,752 长度 SFT 与三种思考模式、无 KL 的 GRPO+IcePop 目标、DSA RL 中 `torch.topk` 确定性与冻结索引器发现、三维混合奖励通用 RL、在线跨阶段蒸馏（`G=1, batch=1024`）及 `slime` 框架的 PD 分离、FP8+MTP 与心跳容错。
[^4]: 原文 Section 4（Agentic Engineering，4.1–4.2 节）：详解异步解耦 RL、多任务微服务编排器（1,000+ 并发）、TITO 网关、直接双边重要性裁剪、版本过期过滤（`w'-w_0 > τ`）、DP 感知一致哈希路由，以及 10,000+ RepoLaunch SWE 沙盒、Harbor 终端合成、200 万网页知识图谱检索、分层上下文管理（BrowseComp 75.9%）与三级 HTML 幻灯片 RL。
[^5]: 原文 Section 6（Evaluation，6.1–6.3 节）及 Appendix B（B.1–B.4）：包含 Table 7（21 项 ARC 基准全表）、CC-Bench-V2（Table 8，含 Agent-as-a-Judge 94% 逐项一致率与 85.7% Spearman 相关性、85 题后端、仓库探索与 6 步链式开发管线）、Table 9（SWE-rebench 2026 年 1 月期）及五类真实通用能力评测。
[^6]: 原文 Section 5（Adapting GLM-5 to Chinese Chip Infrastructure）：详述首日适配华为昇腾、摩尔线程、海光、寒武纪、昆仑芯、沐曦、燧原七大国产芯片平台，并以昇腾 Atlas 800T A3 展示 `msModelSlim` W4A8/W8A8 量化、Lightning Indexer / Sparse Flash Attention / MLAPO 13 合 1 算子融合与 vLLM-Ascend / SGLang 调度优化。
