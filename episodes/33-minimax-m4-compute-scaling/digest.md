# MiniMax-M4：2.74T 稀疏多模态与软硬协同，如何在算力约束下逼近闭源前沿

> **原文**：[MiniMax-M4: Scaling Model Intelligence Under Compute Constraints](https://arxiv.org/abs/2612.11484)（MiniMax 官方技术报告，arXiv:2612.11484）
>
> **作者**：MiniMax（核心模型、基础设施与后训练研发团队）
>
> **原发布**：2026-12-07
>
> **收录更新**：2026-12-29
>
> **阅读说明**：这里是精华摘要，完整六章技术拆解、公式推演、30 项基准全表与真实交付实测见 [[tab:transcript|精编全文]]，100% 完整英文技术报告见 [[tab:verbatim|原文全文]]，核心架构与术语速查见 [[tab:glossary|人物与术语]]。

<figure>
<img src="assets/cover.svg" alt="MiniMax-M4 核心架构参数、Ascend 950DT 推理吞吐、27/30 榜单成绩与算力配比总览">
<figcaption>MiniMax-M4 核心画像：2.74T 总参（66B 激活）+ 1M 上下文原生多模态底座，在国产超节点实现追平 GB300 同级模型的吞吐效率，并以“28 专家先扩后聚”斩获 27/30 项开源智能体第一。</figcaption>
</figure>

当大模型进入长程智能体时代，参数规模、百万上下文与大规模强化学习（RL）正在同步撞击显存容量（HBM）与推理吞吐的双重天花板。2026 年 12 月 7 日，MiniMax 发布开源权重、原生多模态 MoE 旗舰 **MiniMax-M4**——总参 **2.74T**、激活 **66B**、上下文 **1M**[^1]。整篇报告锚定一个直击工程现实的核心命题：**如何在异构且受限的算力池下，借“模型—系统—硬件”深度协同，把每一张加速卡压榨出前沿智能体智能？**

结果颇具颠覆性：在华为昇腾 **Ascend 950DT** 上（HBM 容量与带宽仅为 NVIDIA GB300 的 **0.50×**，FP4 峰值算力仅 **0.13×**），2.74T 体量的 M4 在 **100 tps/user** 低延迟下跑出 **1,589 tps/chip**，超越全部 GB200 基线并追平运行于 GB300 的较小开源模型。能力侧，M4 在五大领域 **30 项前沿基准中夺得 27 项开源第一**；中期训练与 RL 仅各消耗预训练算力的 **20%** 与 **21%**，全程零 Loss Spike 且曲线远未饱和。

## 1. MSA2 硬件对齐稀疏注意力与 MFlashKV：4 KiB 整页直卸 SSD，FP8 解码提速 8 倍

论文点破一条反直觉规律：**“选更少的 token 并不天然等于稀疏注意力更快”**——若 KV 复用不足或矩阵单元（MMA）填不满，稀疏化反而拖垮算术强度[^2]。MiniMax 在全层部署 **MSA2（MiniMax Sparse Attention 2）**，通过四项硬件对齐设计打通算力与存储瓶颈：

- **128Q : 1KV 共享 MQA 与 192 维免旋转 Value**：`128` 个查询头共享 `1` 个 `256` 维 KV 向量，单 token KV 占用较初代 MSA 压低 **4×**，算术强度跃升一个数量级。针对 VO-RoPE 逆旋转在 BF16/FP8 下因离群通道产生不可逆舍入误差、损伤自注意梯度的隐患，MSA2 仅对前 `64` 维施 RoPE，令 Value 直取后 `192` 维非旋转子空间，彻底消除逆旋转代价。
- **16-token 块精确对齐 4 KiB SSD 物理页**：高 Q/KV 比值已喂饱 MMA 单元，使块大小可由 `128` 缩至 `16`、`k = 128`（保持 `2,048` token 预算但粒度细化 **8×**）。恰好 `16 × 256 × 8-bit = 4 KiB`，与 SSD 页严丝合缝零读放大；1M 上下文共 `65,536` 块，索引器将 FP16 分数与 16-bit 块 ID 打包为单个 32-bit 键做原生规约，叠加 `4×` 键压缩同降索引算量与缓存四倍。
- **两层前瞻 + MFlashKV 无轮询异步预取**：第 `n` 层索引分支提前消费第 `n−2` 层注意力后的残差流 `x'_{n-2}`，赢得横跨两个 MoE 块与一个注意力块的掩蔽窗。配套 **MFlashKV** 把冷 KV 卸载至本地或远端 SSD，仅在 HBM 保留压缩索引与热块；GPU 拆分独立“提交核”与“完成核”异步读写，飞行期间零常驻轮询核。

<figure>
<img src="assets/fig-1.svg" alt="MSA2 硬件对齐稀疏注意力与 MFlashKV 两层前瞻异步预取流水线">
<figcaption>图 1：MSA2 以第 n−2 层残差流触发两层前瞻索引与 MFlashKV 4 KiB 整页异步 SSD 预取，配合 Q-外层遍历与共享 KV 原子合并，FP8 解码内核相对初代 MSA 实现 8.00× 吞吐跃升。</figcaption>
</figure>

反向传播采用 **Q-外层 / KV-内层**遍历并在片上先合并 `dK` 与 `dV` 再单次原子写回，按 `d_k / (d_k + d_v)` 削减全局原子冲突。相对初代 MSA（`1.0×`），MSA2 在 **BF16 前向、BF16 反向、FP8 预填充与 FP8 解码**分别录得 **3.98×、1.54×、4.48× 与 8.00×** 的有用吞吐，横扫全部对比稀疏注意力内核。

> “Selecting fewer tokens does not necessarily make sparse attention faster... MSA2 is designed to align with GPU hardware characteristics, accounting for data reuse, MMA shapes, and the relative costs of MMA and special-function unit (SFU) operations.”
> —— MiniMax-M4 技术报告，第 3.1 节

## 2. 把训练和推理推向“功耗墙”：超节点融合、预测式调度与 Forge 闭环

扫除访存停顿与气泡后，持续 Prefill 会先于算力屋顶线撞上**硬件功耗墙（Power Wall）**[^3]。高耗电的 QKV 与输出投影触发双时间尺度限频，并将低频状态“传染”给下游 MSA2 与 MoE，令孤立算子延迟失效。团队推导出 `P_dyn ∝ f_clk^κ (κ > 2)` 与单操作能耗 `E_op ∝ f_clk^(κ-1)`：强行限核躲避限频反会令受限核慢 **60%–150%**；反之，接受硬件降频并优化输出投影的数据复用压低能耗，可为下游腾出功耗预算——多层 Prefill 延迟实降近 **6%**，且**过半收益来自下游未改动算子的频率回升**。

围绕这套硬件直觉，M4 构建了覆盖超节点部署与集群后训练的全栈引擎：

- **国产超节点三板斧（真武 M890 / 昇腾 950DT）**：借 TopK 降序输出、首块多含真实最大值的特性设计**投机在线 Softmax**（异常回退保精度，MSA2 核提速 **~10%**）；将两层前瞻索引器剥离至独立设备并行运行（端到端延迟降 **~10%**，吞吐损失 **<2%**）；把 RMSNorm/RoPE/FP8/KV 写入与 Reduce-Scatter 融进 QK 和 O 的 TP GEMM（再降延迟 **~8%**）。
- **双轨解码加速**：非超节点高并发采用**注意力—FFN 分离（AFD）**配 **EP16 FFN 组**、跨微批共享专家融合与 INT8 Combine；超低延迟小批量推出 **Fast MegaEngine**，以 136 个早依赖链式常驻巨核（Rank0 专司前瞻索引）配合 16 字节纪元标签跨卡直推，实现无集合通信库、无主机同步的极速解码。
- **Forge + AFlow 后训练闭环**：利用 RL 属于“全局可控闭环系统”的特性，AFlow 每 `5 秒` 向 Forge 上报全量会话表与轨迹预测，触发 **5–10 秒原地 P/D 角色热切**（有效吞吐较固定切分 **+51%**、较响应式 **+13%**），并将预测长尾提前导流至 Fast MegaEngine（P90/P99 离策略陈旧度直降 **37% / 68%**）。叠加 **Checkpoint Service**（3T 切权 **<10 秒**，专家差分仅占全量 **1%–10%**）、**Tree-MSA**、**Rollout 驱动 EPLB**（训练 **+15%** / Decode **+18%**）、**DSpark + RAR**（稳住接收长度 `4.4–4.6`）、**共享 ViT**（`+4.6%`）与 **~7 秒 HBM 热恢复**，撑起万亿参数长程 RL。

## 3. 先扩后聚（Scale-Out → Scale-In）：MSynth 造题、28 专家 RL 与 MOPD 低耗合体

在 2.74T 单模型上直接混训跨度悬殊的智能体任务会引发严重负迁移。M4 采用**“先扩后聚”**策略：由自动化系统 **MSynth** 持续供题，跨异构集群并行训出 **28 个领域专精 RL 专家**（编码 9、终端与智能体 6、电脑操控 4、设计/科学/金融/其他各 2、网安 1），再借**多教师在策略蒸馏（MOPD）**收束为单一旗舰[^4]。

<figure>
<img src="assets/orig-1.png" alt="MiniMax-M4 官方 Figure 14：MSynth 全自动强化学习任务合成与 Mill 精炼系统架构">
<figcaption>图 2：MSynth 强化学习任务合成闭环——以 Harbor 三元组 (Query, World, Verifier) 统一封装四大领域，由标准管线与三条反馈靶向管线造题，经上下文化隔离的 Mill（Author → Solver → Reviewer）循环压低假阴性与假阳性（来源：arXiv:2612.11484 Figure 14）。</figcaption>
</figure>

支撑这一范式高效运转的核心突破有四项：

1. **MSynth + Mill 封堵奖励黑客**：除真实 GitHub PR 标准管线外，三条靶向管线专补弱项、脱敏线上失败模式与内部工作区快照回放；所有候选任务必经 **Mill** 四阶段精炼（Author 盲写替代解并构造单需求陷阱 → 无智能体机械闸门双检 FN/FP → 盲测 Solver 与独立 Reviewer 复核作弊捷径），确保入池样本纯净可验证。
2. **CISPO FP4 与联合长度/轮次惩罚**：领域 RL 采用 FP4 **CISPO**，配 **10 步定制 Newton–Schulz 调度** Muon（拉齐低至 `10⁻⁵` 的小奇异值）与精细定标 AdamW `ε`（阻尼未采样 token 的 Softmax 残余漂移）。团队发现**单罚 token 长度会诱使模型“少想多调工具”**，改为分位数相对的**“长度 + 交互轮次”联合惩罚**（且 `C_max < 1` 严保正负序）后，DeepSWE v1.1 全五挡位通过率全线提升且总 token 反省约 **20%**。
3. **MOPD 动量降至 `β = 0.80` 破除惯性过冲**：在策略蒸馏面对移动分布与稀疏信号，默认 `β = 0.95` 会放微弱系统偏置为参数漂移并放大异步滞后。下调至 **`β = 0.80`** 后，64 层路由器 100 步噪声位移实测降为 `0.464×`（吻合理论 `0.466×`），平均对数概率差由 `-0.060` 收窄至 **`-0.048`**。
4. **分阶段地平线扩窗省下超 60% 蒸馏算力**：长轨迹尾部易因学生误差累积偏离专家分布（OOD），在 token 级汇总下淹没早期干净信号。先训截断前缀仅耗全长训练 **10%–15% GPU 时**即可收复 **≥80%** 差距；逐级放开视界后，**不足 40% 算力即追平并局部反超专家**，而直接全长训练烧掉 **2.5× 以上算力**仍落后专家上限。

<figure>
<img src="assets/fig-2.svg" alt="先扩后聚强化学习范式：28 个领域专家并行演进与 MOPD 分阶段蒸馏收敛">
<figcaption>图 3：“先扩后聚”后训练全貌——28 位专家跨多集群并行演进消除领域干扰，再经 MOPD 光学透镜（Muon β=0.80 + 增量权重热切）与分阶段地平线扩窗，以不足 40% 算力收敛为统一旗舰 MiniMax-M4。</figcaption>
</figure>

> “Across all 28 expert tracks and MOPD consolidation, M4’s post-training RL consumed only 21% of the pre-training compute budget, yet performance across core agentic benchmarks continues to climb steadily without clear signs of saturation.”
> —— MiniMax-M4 技术报告，第 6 节

## 4. 27/30 项前沿基准开源领跑，从千页金融数据室到 7nm 芯片实机验证

在覆盖五大板块的 **30 项标准评测**中，MiniMax-M4（Max 挡位）夺得 **27 项开源第一**，在金融、电路与桌面操控等高壁垒赛道正面逼近乃至反超闭源旗舰[^5]：

| 能力板块 | 代表基准 | MiniMax-M4 | 次优开源（Kimi K3.1 Pro / DeepSeek-V4.1-Flash / GLM-5.3） | 前沿闭源参考（Claude Opus 5.5 / Gemini 4 Neon / GPT-6.2 Sol） |
| :--- | :--- | :---: | :---: | :---: |
| **智能体编程** | FrontierCode-AA 2.0 / SWE-Marathon v1.2 | **33.0** / **44.0** | 28.2（DS）/ 39.2（Kimi） | 46.9 / 72.5（Opus 5.5）；44.4 / 58.3（Neon） |
| **智能体编程** | ProgramBench / DesignArena (HTML) | **40.0** / **1440.0** | 31.5 / 1402.0（Kimi） | 65.0 / 1445.0（Opus 5.5）；— / 1437.0（Neon） |
| **研究与系统工程** | FrontierCS 2 (FCI) / RSI-Infra Bench | **46.6** / **22.5** | 34.0（GLM）/ 14.2（DS） | 53.0 / 40.0（Opus 5.5）；52.5 / 22.2（GPT-6.2 Sol） |
| **通用智能体** | Agent Arena / OSWorld v2.1 | **1194.0** / **80.0** | 1146.0 / 79.6（Kimi） | 1350.0 / 81.8（Opus 5.5）；1313.0 / —（Neon） |
| **芯片与电路工程** | Analog Design Bench / Razavi-Bench | **88.7** / **94.3** | 88.0 / 84.8（Kimi） | 97.3 / 97.7（Opus 5.5）；100.0 / 92.7（GPT-6.2 Sol） |
| **金融与商业** | Frontier Finance / Finance Agent v2 | **64.1** / **66.7** | 57.4（DS）/ 65.0（GLM） | 57.2 / 67.9（Opus 5.5）；66.6 / 68.6（Neon） |
| **金融与商业** | Tax Agent Bench / YC-Bench（净值） | **44.5** / **$2.9M** | 44.4（DS）/ $2.4M（Kimi） | 44.5 / $2.9M（Opus 5.5）；54.9 / $3.4M（Neon） |

<figure>
<img src="assets/fig-3.svg" alt="MiniMax-M4 六大前沿基准开源跃升哑铃图与 Forge 系统优化增益">
<figcaption>图 4：左为 MiniMax-M4 六大代表基准相对次优开源的跃升及与闭源标杆的距离（Frontier Finance 64.1 超 Opus 5.5，Razavi-Bench 94.3 超 GPT-6.2 Sol）；右为 Forge 与推理栈实测收益。</figcaption>
</figure>

同时，M4 支持 `low → max` **五级单调可控推理力度**（Code++ `+18.3` 分仅耗 `1.5×` token，OSWorld `+10.6` 分耗 `1.9×`，Frontier Finance `+7.4` 分耗 `5.7×`），并在第 6.6 节以五大真实世界重型交付自证实力[^6]：

- **代码驱动物理参照制品**：在 Blender 复现 5 米石拱桥合龙拆架与 80 张穿孔卡驱动的 200 钩提花机交互模型；以真实 IGN 激光雷达打造的勃朗峰滑雪模拟器 2,002 点高程中位误差仅 **0.30 米**；用 OpenStreetMap 生成新加坡滨海湾 75 秒七风格连续转场与三轴转向架弹簧仿真视频。
- **机构级金融与精算（Finance-Last-Exam）**：从 **116 份、7,877 页**未清洗数据室 2 小时交付含 **3,846 个零报错活公式**的三表 LBO 模型；在 **621,255 行**、**4.855 亿加元**加拿大商用车险精算包中，约 3 小时剔除 244,805 条诱饵行、规避 **3.9×** 保费通胀并识破假佣金表算出真实 **10.47%** 费率，产出 **20,815 个零误差活公式**的 25 表交付件。
- **自动化密码分析与仓库审计（内部网安检查点）**：严格面向非生产标准目标与公开挑战，2 查询伪造 `COLM₀`、0.06 秒攻破 `SBC_VOLE`、将 LOCKER 线性系统从 **42 PB 压至 58 MB**（`<2 秒`破全 9 组）、攻克 **94 个** TII McEliece Track-2（55 个首破，提速 **6,180×–43,400×**）并在 Lean 4 证伪两条 Tokareva 猜想；对 10 个主流开源库 **556 个**漏洞无引导审计，Pass@1 修复超 **48.2%**（Pass@3 超 **70.9%**）。
- **AI 设计芯片反哺大模型推理**：联手中科院计算所 ChipGPT 团队，驾驭华大九天七工具数字 EDA 在 **ASAP7 7nm PDK** 完成百万门级 MSA 加速器物理实现，并在 AMD Alveo V80 / VeriTiger-QV19P FPGA 真机以 **100 MHz** 跑通 **4,920 万条**逐比特测试向量（单层 32K 耗时 **136 μs**），与 GPU 混跑 **33.1B MiniMax-H3** 实机生成 **960×544、5.17 秒**音画同步视频。

<figure>
<img src="assets/orig-3.png" alt="MiniMax-M4 官方 Figure 29：以代码驱动的 Blender 石拱桥动画与 200 钩提花机网页交互模型">
<figcaption>图 5：MiniMax-M4 以代码作统一工具接口生成的物理参照制品——上排（A–C）为 Blender 5 米石拱桥合龙与拆架；下排（D–F）为 80 张穿孔卡驱动的 200 钩提花机交互模型（来源：arXiv:2612.11484 Figure 29）。</figcaption>
</figure>

## 原文还深入探讨了

- **原生多模态与模态隔离 MoE 均衡**：631M 32 层 3D-RoPE ViT 经 `2×14×14` 时空块与 `2×2` 合并实现静态图 `4×`、视频 `8×` 压缩；文本用有状态偏置路由，视觉连续块独家采用**块级专家选择路由（Block-Wise Expert Choice）**防专家热点且不污染文本路由状态。
- **三层视觉均衡、MagiSparse 与 MGraph 自愈运维**：训练端以“DP 重排 → 图像级 LPT → 按需虚拟 ViT-CP”消除视觉长尾，用 **MagiSparse** 与 **KL 反向预取**隐藏稀疏 CP 通信，并以三层遥测 + LLM 智能体 + **MGraph** 反事实慢卡归因加异步 `/dev/shm` 快照保障高有效训练时间比（ETTR）。
- **三阶段 1M 扩窗与全流程 FP4/FP8 QAT**：预训练始于 `24K` 原生稀疏注意力，借免温度缩放 YaRN 扩至 `192K → 1M` 再接 ChatML SFT；自 `1M` 阶段全程贯通 1D 块缩放 FP4（路由专家）与 FP8（注意力/共享专家）QAT，严格对齐训推精度。
- **AFlow 零侵入黑盒 Harness 网关**：以 OpenAI/Anthropic 兼容网关零改动挂载 **Claude Code、Codex、OpenCode、Pi、WorkBuddy 与 MiniMax Code**，透明绑定行为对数概率并选择性屏蔽辅助调用梯度。
- **八条坦诚局限**：第 7 节直言预训练与中期语料仍待扩容、复杂编码距前沿闭源仍有差距、推理力度分配与产物自洽性待提升、Windows 桌面操控争抢焦点仍慢于人类、有机体三维/视频距 AAA 尚远，且 MOPD 仍存在多教师行为冲突损耗。

[^1]: 模型规格与算力占比见原报告摘要、§1 与 §4.2：68 层（4 稠密 + 64 MoE）、隐藏维 7,168、384 路由专家（Top-4）+ 1 共享专家（中间维 5,120）；中期训练与 RL 分别占预训练算力的 20% 与 21%。
[^2]: MSA2 屋顶线分析、Q-外层与 KV-外层反向访存对比及与 QSA/GLM DSA/DeepSeek-V4-Pro CSA/MSA 内核吞吐实测见 §2.1 与 §3.1（Figure 6）。
[^3]: 功耗墙双时间尺度机制、占位核消融（下游提速 ~10%）与 ABBA 交错评测见 §3.3.4；国产超节点（Zhenwu M890 / Ascend 950DT）与 Fast MegaEngine 见 §3.3.1 与 §3.3.5。
[^4]: MSynth + Mill 四阶段流程、28 专家表（Table 1）、联合惩罚公式（式 25–31）、MOPD 动量分析（式 35–36）与分阶段地平线扩窗见 §6.1–6.3。
[^5]: 30 项标准基准全表、竞技场截止日期（2026-12-03）、默认采样参数（`T=1.0, top-p=0.95`, Max 挡位）及评测协议见 §6.5（Table 2）与附录 B。
[^6]: 五类真实世界案例及负责任披露声明（密码学与仓库审计用内部网安检查点，均不涉生产标准密码，验证脚本公开于 `github.com/MiniMax-AI/Research`）见 §6.6。
