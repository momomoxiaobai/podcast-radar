# Kimi K2.5：15 万亿原生多模态与百智能体蜂群，如何重绘开源 Agentic AI 边界

> **原文**：[Kimi K2.5: Visual Agentic Intelligence](https://www.kimi.com/blog/kimi-k2-5.html)（Kimi Official Technical Blog，2026 年 1 月 27 日）
> **作者**：Moonshot AI（月之暗面 Kimi 团队）
> **阅读说明**：这里是精华摘要，完整技术拆解、45 项全栈基准与评测方法论见 [[tab:transcript|精编全文]]，关键机构与核心术语见 [[tab:verbatim|原文全文]]，人物与术语见 [[tab:glossary|人物与术语]]。

<figure>
![Kimi K2.5 与 GPT-5.2 xhigh 在三大 Agentic 基准上的成本与表现对比](assets/kimi-cost-perf.webp)
<figcaption>图 1：Kimi K2.5 与 GPT-5.2（xhigh）在 SWE-Bench Verified、BrowseComp 与 HLE 三大智能体基准上的性能与成本对比——分别节省 5.1 倍、21.1 倍与 10.1 倍成本（来源：Kimi 官方技术博客）。</figcaption>
</figure>

2026 年 1 月 27 日，月之暗面发布开源原生多模态智能体模型 **Kimi K2.5**。如果说过去一年大模型竞争的主轴是把单条思维链拉得更长（Scaling Up），那么 K2.5 的核心转向在于**把智能体能力横向铺开（Scaling Out）——同时把“视觉理解”直接焊进代码生成与工具执行的闭环之中**[^1]。在 Kimi K2 底座之上，团队继续投入约 **15 万亿（15T）视觉与文本混合 token** 进行原生多模态预训练，打破了行业长期默认存在的“多模态与纯文本能力此消彼长”的魔咒。

更关键的架构突破落在多智能体协作范式上。面对高复杂度、长周期的真实任务，Kimi K2.5 不依赖人工预设角色或硬编码工作流，而是通过**并行智能体强化学习（PARL）**学会自我编排：由一个可训练的编排器动态创建最多 **100 个专业化子智能体**，在最高 **1,500 次工具调用**的规模上并发推进，将端到端执行耗时最高缩减 **4.5 倍（降低 80%）**。在 HLE-Full（带工具，50.2）、BrowseComp（Agent Swarm 模式，78.4）与 WideSearch（79.0）等高难度智能体基准上，K2.5 不仅刷新开源上限，更在多条战线上超越 GPT-5.2（xhigh）、Claude Opus 4.5 与 Gemini 3 Pro，同时把调用成本压低至后者的 **1/5 至 1/21**。

## 1. 不再只纵向拉长单链，Agent Swarm 用自组织蜂群把耗时压低 4.5 倍

长久以来，单智能体在处理广域信息检索或大规模文件产出时存在天然天花板：每一步检索、浏览、解析与核查都必须串行排队，上下文迅速膨胀，等待时间呈线性乃至超线性恶化。Kimi K2.5 以研究预览形式推出 **Agent Swarm（智能体蜂群）**，将范式从“单链深度思考”拓展为“自组织并发协作”[^2]。

这套机制的精髓在于**去除了预设子智能体与手工工作流（No predefined subagents or workflow）**。K2.5 内置的编排器（Orchestrator）在运行时根据任务结构即时调用 `create_subagent` 与 `assign_task` 等原语，按需实例化“AI 研究员”“物理研究员”“事实核查员”“网页开发者”等最多 **100 个临时角色**，将复杂目标拆解为可并行的子任务流，并在最高 **1,500 步协调调用**后由主智能体汇总交付。在 WideSearch 等广域搜索场景中，Agent Swarm 将达成目标分数所需的最小关键步数压缩了 **3×–4.5×**，且任务目标越严苛、复杂度越高，相对单智能体的提速幅度越大。

<figure>
![单智能体串行执行与 Kimi K2.5 Agent Swarm 并行编排对比](assets/fig-1.svg)
<figcaption>图 2：单智能体串行长链与 Kimi K2.5 Agent Swarm 自组织并发蜂群的执行路径与端到端耗时对比。</figcaption>
</figure>

并行带来的不只是速度红利，还有显著的准确率跃迁。**当复杂研究任务拆分为专注单一子域的独立上下文时，单链长上下文中的注意力稀释与信息串扰大幅缓解**：在 BrowseComp 上，K2.5 单智能体裸跑为 60.6，引入上下文管理后升至 74.9，而开启 Agent Swarm 后一举冲至 **78.4**；在 WideSearch（item-f1）上从单智能体的 72.7 提升至 **79.0**，反超 Claude Opus 4.5（76.2）；在月之暗面内部高难度基准 In-house Bench 上，更是从 41.6 跃升至 **58.3**（提升 16.7 个百分点）。

<figure>
![Kimi K2.5 Agent Swarm 与单智能体及 Claude Opus 4.5 在三大检索基准上的对比](assets/kimi-swarm-bench.webp)
<figcaption>图 3：Agent Swarm 在 BrowseComp（78.4）、WideSearch（79.0）与 In-house Bench（58.3）上均大幅领先单智能体 K2.5 与 Claude Opus 4.5（来源：Kimi 官方技术博客）。</figcaption>
</figure>

> “Scaling Out, Not Just Up. We release K2.5 Agent Swarm as a research preview, marking a shift from single-agent scaling to self-directed, coordinated swarm-like execution.”
> —— Moonshot AI，《Kimi K2.5: Visual Agentic Intelligence》第 2 节

## 2. PARL 破解“串行坍缩”与“虚假并行”，用关键路径指标逼出 14 倍并发

让大模型学会“自己带团队”在强化学习中远比听起来困难。编排器面对的是多个独立运行的冻结子智能体（frozen subagents），环境反馈既延迟、又稀疏，还高度非平稳。Kimi 团队明确指出，直接用端到端结果奖励训练并行编排器，极易陷入**串行坍缩（Serial Collapse）**——模型发现把任务拆给子智能体风险太高、信用分配太难，于是退回到单智能体一步步自己干的局部最优解[^3]。

为破解这一死结，团队提出 **PARL（Parallel-Agent Reinforcement Learning，并行智能体强化学习）**，把训练目标拆解为带有退火调度的三项复合奖励：`r_PARL(x, y) = λ₁ · r_parallel + λ₂ · r_finish + r_perf(x, y)`。其中，**`r_parallel`（实例化奖励）在训练初期强力鼓励编排器创建子智能体，把策略推离串行坍缩区**；但光有实例化奖励又会诱发另一种奖励黑客行为——**虚假并行（Spurious Parallelism）**，即编排器疯狂生成一堆空转子智能体刷指标却不做有效拆解。为此，团队引入 **`r_finish`（子智能体完成率奖励）**，只对真正跑通并交付结果的子任务给分，倒逼拆解方案具备可执行性。随着训练推进，超参数 **`λ₁` 与 `λ₂` 逐步退火归零**，最终完全交棒给端到端任务质量 `r_perf(x, y)`。

<figure>
![PARL 并行智能体强化学习的分阶段奖励退火与并行度演化机制](assets/fig-2.svg)
<figcaption>图 4：PARL 分阶段奖励退火机制——前期以 λ₁·r_parallel 和 λ₂·r_finish 分别压制串行坍缩与虚假并行，后期归零并由 r_perf 与 CriticalSteps 主导并发涌现。</figcaption>
</figure>

除了奖励塑形，PARL 还设置了一道精巧的计算瓶颈：**用源自并行计算关键路径思想的 `CriticalSteps` 替代总步数作为效率约束**。公式定义为 `CriticalSteps = Σ_t (S_main^(t) + max_i S_sub,i^(t))`，其中 `S_main^(t)` 记录主智能体的调度开销，`max_i S_sub,i^(t)` 只计入同一阶段跑得最慢的那个子智能体步数。在这一约束下，**“为了并行而并行”毫无意义——只有当拆解真正缩短了关键路径，模型才能获得效率收益**。训练监控曲线直观印证了这套设计：随着 RL 算力投入增加，任务准确率从约 36% 平滑攀升至约 65%，而平均并行度在经历前期探索后一路拉升至约 **14 倍**。

<figure>
![PARL 训练准确率与平均并行度随 RL 算力步数的演化曲线](assets/kimi-fig-4.webp)
<figcaption>图 5：PARL 训练过程中的任务准确率（左）与平均并行度（右）演化——准确率稳步爬升的同时，平均并行度突破至约 14×（来源：Kimi 官方技术博客）。</figcaption>
</figure>

## 3. 15 万亿视文混合预训练消解模态权衡，打通“视觉编程—渲染自检”闭环

在开源多模态模型演进史中，一个反复出现的痛点是“外挂视觉编码器”或小规模后融合往往会拖累基座的纯文本推理与代码能力。月之暗面在 K2.5 上给出了相反的实证结论：**当在约 15 万亿混合视觉与文本 token 上执行大规模原生联合预训练时，视觉与文本之间的权衡会彻底消失，二者呈现同步提升的共振效应**[^4]。

这种原生多模态底座最先在软件工程尤其是前端开发领域引爆质变。K2.5 不仅能通过单条对话生成含复杂交互布局和滚动触发动效（scroll-triggered effects）的完整前端界面，更把用户的需求表达门槛从“精确写清 CSS 和交互说明”降维到了“直接丢一张图或一段录屏”。在官方演示中，K2.5 能够直接观看一段网站操作视频并完整复刻出可运行网页；面对一张 `1503×3003`（约 450 万像素）的高密度迷宫图，它能自主编写 Python 脚本做灰度二值化、自动定位最近黑像素起终点 `(7, 3)` 与 `(1495, 2999)`、用 BFS 求出精确的 **113,557 步**最短路径并验证每一步的 4 邻域连通性，随后**自己查看渲染出来的路径图，发现红线过细不易辨认，再主动改写代码换用渐变粗线并生成局部放大校验图**。

<figure>
![15T 原生多模态联合预训练驱动视觉编程与自主调试闭环](assets/fig-3.svg)
<figcaption>图 6：15T 视文原生联合预训练如何支撑“视觉意图输入 → 代码生成 → 渲染截图自检 → 查文档迭代修复”的自主视觉调试闭环。</figcaption>
</figure>

月之暗面将这一突破概括为**自主视觉调试（Autonomous Visual Debugging）**，并同步开源了终端编程产品 **Kimi Code**。Kimi Code 可直接集成到 VSCode、Cursor、Zed 等主流 IDE，原生接收图像与视频输入，并自动扫描迁移开发者本地已有的 Skills 与 MCP 工具链。在“将马蒂斯名画《舞蹈》（*La Danse*）的美学风格迁移至 Kimi App 界面”的实测中，K2.5 通过读取视觉参考与查阅文档，反复“盯着”自己渲染出的页面截图自主修图调参，端到端完成了艺术化网页交付。在覆盖构建、调试、重构、测试与脚本编写的内部综合编码评测 **Kimi Code Bench** 上，K2.5 拿到 **57.4 ± 1.9**，较 K2 Thinking（43.7 ± 3.6）大涨 13.7 分，较 K2 0905（39.6 ± 3.1）高出 17.8 分。

<figure>
![Kimi Code Bench 上 K2.5、K2 Thinking 与 K2 0905 的得分对比](assets/kimi-code-bench.webp)
<figcaption>图 7：内部端到端编程基准 Kimi Code Bench 评测结果——K2.5 以 57.4 ± 1.9 大幅拉开与 K2 Thinking（43.7 ± 3.6）及 K2 0905（39.6 ± 3.1）的差距（来源：Kimi 官方技术博客）。</figcaption>
</figure>

## 4. 从聊天框走进办公生产流：全栈基准逼近并多点反超闭源旗舰

Kimi K2.5 的第三根支柱是把智能体能力直接交付到高频知识工作中。K2.5 Agent 能够直接通过自然语言对话完成 Word 行内批注、带数据透视表（Pivot Tables）的财务建模、含 LaTeX 公式的学术 PDF 排版，乃至 **10,000 字长论文**或 **100 页级长文档**的端到端产出。在月之暗面设计的两项真实专家生产力基准上，K2.5 相比前代 K2 Thinking 实现了大幅净胜率跨越：**在 AI Office Benchmark 上以 71.2% 对 11.9% 取得 59.3% 的净优势（另有 16.9% 持平）；在通用多步生产流 General Agent Benchmark 上以 39.0% 对 14.7% 取得 24.3% 的净优势（46.3% 持平）**[^5]。

<figure>
![Kimi K2.5 对比 K2 Thinking 在 AI Office Bench 与 General-Agent Bench 上的胜率分布](assets/kimi-office-bench.webp)
<figcaption>图 8：内部专家生产力评测——K2.5 在 AI Office Bench 与 General-Agent Bench 上分别较 K2 Thinking 取得 +59.3% 与 +24.3% 的净胜率提升（来源：Kimi 官方技术博客）。</figcaption>
</figure>

放眼完整附录披露的 **45 项横跨推理、视觉、视频、编程、长上下文、智能体检索与计算机操控的公开基准**，Kimi K2.5（默认 256k 上下文）展现出极罕见的“开源全能旗舰”画像——在工具增强推理、多模态文档与长视频理解、广域 Agentic 检索上直接领跑全场，在软件工程与桌面操控上紧咬 Claude Opus 4.5 与 GPT-5.2：

| 核心评测维度 | 代表基准 | Kimi K2.5 | GPT-5.2 (xhigh) | Claude Opus 4.5 | Gemini 3 Pro |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **工具增强推理** | HLE-Full (w/ tools) | **50.2** | 45.5 | 43.2 | 45.8 |
| **数学与科学推理** | AIME 2025 / GPQA-D | 96.1 / 87.6 | **100** / **92.4** | 92.8 / 87.0 | 95.0 / 91.9 |
| **多模态文档与视频** | OCRBench / LongVideoBench | **92.3** / **79.8** | 80.7* / 76.5 | 86.5* / 67.2 | 90.3* / 77.7* |
| **真实软件工程** | SWE-Bench Verified / Multilingual | 76.8 / 73.0 | 80.0 / 72.0 | **80.9** / **77.5** | 76.2 / 65.0 |
| **广域智能体检索** | BrowseComp (Swarm) / WideSearch (Swarm) | **78.4** / **79.0** | 65.8 / - | 57.8 / 76.2* | 59.2 / 57.0 |
| **桌面与网页操控** | OSWorld-Verified / WebArena | 63.3 / 58.9 | 8.6* / - | **66.3** / **63.4*** | 20.7* / - |

*注：表中带 `*` 为 Kimi 团队在统一评测条件下复测结果；BrowseComp 栏中竞品成绩对应带上下文管理配置，K2.5 带上下文管理单智能体成绩为 74.9、Agent Swarm 成绩为 78.4。*

## 原文还探讨了

- **产品形态与四模式切换**：Kimi.com 与 Kimi App 同步上线 **K2.5 Instant、K2.5 Thinking、K2.5 Agent 与 K2.5 Agent Swarm（Beta）** 四种运行模式，API 与开源客户端 Kimi Code 同步开放，高阶付费用户获赠 Agent Swarm 免费试用额度。
- **第三方 API 精度校验与视觉世界知识评测**：团队在附录中特别提醒开发者可通过开源工具 **Kimi Vendor Verifier（KVV）** 检验第三方托管商的推理精度，避免量化或实现偏差导致基准掉点；同时公开了自建原子视觉世界知识基准 **WorldVQA**（K2.5 得分 46.3，大幅领先 GPT-5.2 的 28.0 与 Claude Opus 4.5 的 36.8）。
- **思考模式与最小工具框架的工程细节**：附录如实披露了评测中的工程取舍——在 Terminal-Bench 2.0（Terminus-2 框架）上因思考模式的上下文管理暂不兼容而采用非思考模式评测；在 SWE-Bench 系列基准上使用仅含 6 个极简原语（`bash / createfile / insert / view / strreplace / submit`）的内部框架，且最高分同样出现在非思考模式下。

---

*来源：Moonshot AI 官方技术博客《[Kimi K2.5: Visual Agentic Intelligence](https://www.kimi.com/blog/kimi-k2-5.html)》（2026-01-27）。*

[^1]: 见原文开篇引言（Introduction）及《Cost vs Performance》成本性能对比图。
[^2]: 见原文第 2 节《2. Agent Swarm》及《Execution Time to Solve Tasks of Different Complexity》复杂度耗时曲线。
[^3]: 见原文第 2 节中 PARL 奖励公式 `r_PARL(x, y)`、`CriticalSteps` 定义与训练监控曲线。
[^4]: 见原文第 1 节《1. Coding with Vision》中 15T 联合预训练结论、迷宫最短路径实测与 Kimi Code 介绍。
[^5]: 见原文第 3 节《3. Office Productivity》及附录《Benchmark table》与 7 条评测方法论脚注。
