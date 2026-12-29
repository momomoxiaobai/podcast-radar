# OpenAI Voyager 与 GPT-Ada：从芯片设计到自造 JS 引擎，前沿代理进入产业深水区

> **原文**：[Introducing OpenAI Voyager](https://openai.com/index/voyager/)（OpenAI Official Release）
>
> **原发布**：2026-12-21
>
> **收录更新**：2026-12-29
>
> **主要发声方**：OpenAI；早期合作伙伴 AMD（Alex Starr）、Shopify（Tom Pritchard）、Higgsfield（Axultan Alimkulov）、Epic Games（Daniel Vogel）、Diode Computers（Davide Asnaghi）
>
> **阅读导航**：本页为精华摘要；按七大能力板块与 11 项官方基准完整展开的深度精编见 [[tab:transcript|精编全文]]，官方英文原始记录见 [[tab:verbatim|原文全文]]，关键人物、机构与技术术语索引见 [[tab:glossary|人物与术语]]。

<figure>
<img src="assets/cover.svg" alt="OpenAI Voyager 与 GPT-Ada 封面图：七大前沿领域突破与核心量化跃迁">
<figcaption>图 1：OpenAI Voyager 与首发前沿模型 GPT-Ada 横跨芯片设计、GPU 内核优化、3D 与游戏、具身机器人、物理工程、概率预测与软件架构七大领域的产业深水区跃迁。</figcaption>
</figure>

2026 年 12 月 21 日，OpenAI 正式推出面向企业与研究机构的定向前沿合作计划 **OpenAI Voyager**，并同步发布该计划的首款前沿模型 **GPT-Ada**（致敬 19 世纪预言算术机亦可谱曲的数学家 Ada Lovelace）[^1]。与面向大众的通用发布不同，Voyager 延续 OpenAI 一贯的**迭代部署（Iterative Deployment）**路线：先将尚未全面铺开的下一代高阶能力按具体课题定向开放给头部工业与科研伙伴，联合打磨真实场景与安全护栏，再把实战验证过的能力与防护机制逐步回流至大众模型。

贯穿整篇官方发布的核心信号高度一致——**前沿模型已经越过「把已知工作做快」的辅助阶段，开始在极高门槛的硬科技与底层系统领域展现端到端的自主架构能力与工程品位**。无论是从零编写可启动 Linux 的 64 位乱序 RISC-V 处理器核（吞吐量达参考核的 **5.0×**）、用软件内核改写把 1 亿美元算力账单压低至 **2,800 万美元**、在真机钢琴课上 20 分钟内将漏弹 12 音练至 59 音全对，还是 1 名工程师仅靠 **2,130 个英文词**驱动约 **70 个并发代理**在两天内写出 **37.5 万行 Safe Rust JavaScript 引擎 `jillclimb`**，GPT-Ada 证明当模型具备长期规划、并行实验与自我验证的闭环能力时，「软件改写硬件代际」与「从零定制核心基础设施」正同时成为现实。

## 1. 算力底层双拐点：从零造出 5.0× 吞吐芯片，软件内核反超下一代硬件

最能改写 AI 自身演进速度的杠杆在芯片与算力软件层。继此前协助优化 OpenAI 首款自研推理芯片 **Jalapeño** 以及 AMD 旗舰 GPU/CPU 设计后，GPT-Ada 在芯片设计与 GPU 内核优化两条战线同步跨越拐点[^2]。

在芯片设计评测中，OpenAI 将任务难度从过去的简单 32 位核心大幅升级：仅提供文字规格书，要求模型在固定芯片面积上限内，**从零设计支持标准 RV64GC 指令集与系统数据共享规范的 64 位高性能乱序 RISC-V 处理器核**，微架构完全交由模型自定并输出寄存器传输级（RTL）代码，随后经电子设计自动化（EDA）工具综合估算性能，并与参考模拟器 **Spike** 比对验证。最高推理强度下，GPT-Ada 有 **90%** 的设计同时满足全部三项硬性标准，在每一项留出工作负载上击败参考核，并在仿真中成功启动 Linux、通过内存测试；按「单周期指令数 × 估算最高主频」折算，达标方案平均吞吐量高达参考核的 **5.0×**，远超前代 **GPT-6.3 Astra（2.1×）** 与 **GPT-6.2 Astra（1.6×）**。在 SemiAnalysis 主导的 **GDPx 芯片设计基准**中，GPT-Ada 于持久模式（Persistent mode）斩获 **37.1%**，不仅是 **Claude Fable 5.2（15.6%）** 的两倍有余，也较同模式的 GPT-6.3 Astra（29.4%）拉开近 8 个百分点。

GPU 内核优化则交出更具商业冲击力的成绩单。在 OpenAI 内部，一组由 GPT-Ada 驱动的代理团队在延迟相当的前提下，将 Codex 中 GPT-6.3 Astra 的推理吞吐量提升了 **30% 以上**。为验证对外部顶尖公开基线的加速极限，工程师仅向 Codex 开放 GPU 访问权限并给出一条简洁提速指令，让 GPT-Ada 自主编排多代理并行改写 GPU 内核与跨卡调度，直接优化月之暗面（Moonshot AI）**Kimi K3.1-Pro（2.8T）** 在 **NVIDIA GB300 NVL72**（单机架 72 卡）和 **AMD Instinct MI355X**（单机 8 卡）上的 **AgentX 1.0** 推理代码。经 **SemiAnalysis** 独立验证，这套软件优化可让同等流量下的 **1 亿美元硬件采购账单骤降至最低 2,800 万美元（降幅最高 72%）**，更首次出现**软件优化跨越整整一代硬件**的奇观：GPT-Ada 编写的 AMD MI355X 代码在单位美元性价比上击败了外部最佳公开 GB300 NVL72 实现；而当单用户生成速度高于 **300 tok/s** 时，GPT-Ada 优化的 GB300 NVL72 甚至在单位美元产出上反超外部最佳公开 **NVIDIA Vera Rubin NVL72**（例如约 725–746 tok/s 区间，GB300+Ada 每美元产出 **1,550 万 token**，约为公开 Vera Rubin 的 **4.8 倍**）。

<figure>
<img src="assets/fig-1.svg" alt="GPT-Ada 芯片设计与 GPU 内核优化双曲线：RISC-V 5.0 倍吞吐与软件反超下代硬件">
<figcaption>图 2：左为 64 位乱序 RISC-V 核估算吞吐随加权推理 token 的跃升轨迹（GPT-Ada 达 5.0×）；右为 SemiAnalysis 验证的 Kimi K3.1-Pro 算力性价比前沿，超过 300 tok/s/user 后 GB300+GPT-Ada 反超下一代 Vera Rubin 公开实现。</figcaption>
</figure>

## 2. 物理世界破局：从 480Hz 拟真 3D 与真机弹琴，到硬核 PCB 与整车气动

GPT-Ada 的另一大质变，是把代码、空间几何、物理规律与反馈试错真正打通，向物理世界与创意生产深水区延展[^3]。

在**具身机器人**领域，长期横亘在行业面前的「专精性能 vs 任务泛化」权衡首次被显著打破。在涵盖开挂锁、传送带分拣等 50 项家居与工厂任务的内部真机基准上，GPT-Ada 仅用 **1.37 万生成 token** 就把平均奖励推至 **0.785**，不仅大幅领先前代 GPT-6.3 Astra（0.513）与 GPT-6.2 Astra（0.582），而且 token 效率成倍提升；在仿真端 **BEHAVIOR-1K 2026**（100 项日常家务）上拿下 **60.8%** 完整任务成功率，领先华为诺亚方舟具身团队的 The North Star（48.2%）与云天励飞 IF1001（41.2%）；在测试跨构型泛化的 **RoboColiseum II** 中，GPT-Ada 零练习直接取得 **58.4**，超过拥有专门练习轮与定制框架的 HexaShell\*（54.1），更是无练习竞品 Gemini 4 Neon（24.4）的 **2.4 倍**。两段实机演示极具说服力：一次操作 3D 打印机取出花瓶时，模型察觉瓶身歪斜，竟主动抬起另一只空手借用**腕部摄像头获取侧视视角**，反向引导抓手摆正花瓶；另一次练习柴可夫斯基《糖梅仙子之舞》时，模型在每次真机试弹间隙先在仿真中推演指法，**不到 20 分钟便将 59 个音符中的 12 处漏弹修正为 59 音全中**。

在**物理工程与 3D 创作**战线，这种将仿真验证嵌入代理循环的能力同样立竿见影。与**马自达（Mazda）** 合作的汽车气动研究中，Voyager 候选模型并行推演数十轮迭代，找到了使 **CX-5 仿真风阻直降 9.3%** 的设计；在 Diode 推出的高难电路板布局布线基准 **PCB Gym** 中，GPT-Ada 拿下 **62.6 分**，达到竞品前沿模型（Claude Fable 5.2 为 24.5、Gemini 4 Neon 为 11.0）的两倍以上，还能从零整合主板、电池、散热与机身完成整台笔记本电脑的 3D 设计与可制造性（DFM）校验。而在动画与游戏领域，候选模型仅凭文字描述在 Blender 中构建湿滑林道拉力赛场景，编写了每秒检测轮胎路面 **480 次**的物理脚本并用纯代码合成全部 **12 条音轨**（雨滴拍窗声与雨刷刮落的每一滴雨精准对应），同时全场景保持可编辑；OpenAI 小团队还与动画电影 **CRITTERZ** 团队短周期协作，让 GPT-Ada 在 Unreal Engine 中生成除音乐外的全部角色、动画、场景与玩法，打造出可供 Mac 与 Windows 下载游玩的完整演示，并在 **Higgsfield Arena 1.0 代码生视频基准**拿到 **1,325 分**（领先第二名 Claude Fable 5.2 的 991 分达 334 分）。

> “Until now, AI made us faster at what we already knew how to do. GPT-Ada is the first that’s made us more ambitious. A single filmmaker can now direct work that once took a team of specialists in 3D modeling, simulation, lighting, and compositing.”
> —— Axultan Alimkulov，Higgsfield 产品负责人

<figure>
<img src="assets/fig-2.svg" alt="GPT-Ada 在六大硬核基准上的跨代领先幅度哑铃图">
<figcaption>图 3：横跨芯片设计、高难 PCB 布线、真机与仿真机器人以及代码生视频六大基准，GPT-Ada 相对前代 GPT-6.3 Astra 与公开最佳外部基线的全线领跑幅度。</figcaption>
</figure>

| 能力板块 | 核心评测 / 基准 | GPT-Ada 成绩 | 前代 / 内部对照 | 公开外部基线参考 |
| :--- | :--- | :---: | :---: | :---: |
| **芯片设计** | 64 位乱序 RISC-V 吞吐 / 达标率 | **5.0×** / **90%** | 6.3 Astra 2.1×；6.2 Astra 1.6× | 参考核基线 1.0× |
| **芯片设计** | SemiAnalysis GDPx（芯片设计） | **37.1%** | 6.3 Astra 29.4%；6.2 Astra 15.3% | Claude Fable 5.2：**15.6%** |
| **内核优化** | Kimi K3.1-Pro（AgentX 1.0） | **$100M→$28M** | 内部 Codex 6.3 Astra 吞吐 **+30%+** | GB300+Ada >300 tok/s 反超 Vera Rubin |
| **3D 与视频** | Higgsfield Arena 1.0（代码生视频） | **1,325** | — | Fable 5.2：991；Opus 5.5：913；Gemini 4：844 |
| **具身控制** | 内部真机 50 任务（平均奖励） | **0.785**（13.7k tok） | 6.3 Astra 0.513；6.2 Astra 0.582 | — |
| **具身控制** | BEHAVIOR-1K 2026（100 家务仿真） | **60.8%** | 6.3 Astra 40.4% | 华为 North Star：48.2%；IF1001：41.2% |
| **具身控制** | RoboColiseum II（50 任务跨构型） | **58.4**（零练习） | HexaShell\*（6.2 Astra+练习）：54.1 | Gemini 4 Neon：24.4；Fable 5.2：18.3 |
| **物理工程** | Diode PCB Gym（高难布局布线） | **62.6** | 6.3 Astra 33.1；6.2 Astra 30.6 | Fable 5.2：24.5；Gemini 4 Neon：11.0 |
| **概率预测** | ForecastBench 824 题误差降幅 | **7.8%**（候选内部版 **14.5%**） | 6.3 Astra 6.6%；6.2 Astra 4.3% | 预测市场与预测社区共识基线（0%） |

## 3. 软件工程范式跃迁：`jillclimb` 证明「1 人硬约束 + 70 代理」可从零重造底层引擎

在软件工程板块，OpenAI 用一个极其硬核的内部生产案例回答了「多代理究竟能独自建多复杂的系统」[^4]。自 2026 年 3 月推出、GPT-5.6 起默认启用的**程序化工具调用（Programmatic Tool Calling / Code Mode）**允许模型编写 JavaScript 调用工具，但 OpenAI 现有的 **V8** 运行时暴露出两大基础设施瓶颈：一是线上每有 1 个活跃执行的 JS 程序，就有约 **100 个处于等待态的程序**，而 V8 无法在任意暂停点对运行时状态做快照与恢复，系统维护时只能丢弃实例并让模型重构；二是即便已关闭 JIT 编译器，OpenAI 用前沿模型红队测试时仍不断在内存不安全的 V8 中挖出实质性高危漏洞，被迫堆叠从进程内隔离到全量 Hypervisor 与网络隔离的多层沙箱。

为此，Codex 团队的一名工程师决定从零打造专用引擎 **`jillclimb`**，只定下两条业务目标（安全的进程内执行 + 任意暂停点细粒度版本化状态快照）与三条死约束：**100% Safe Rust、不依赖标准库（`no_std`）、零第三方外部依赖**。仓库起手仅接入了包含 ECMAScript 官方标准集 **Test262** 在内的测试框架、提交了一个普通的 `"Hello, World!"` 初始文件、配置了静态构建校验，并写了一份约束动态性质的初始 **`AGENTS.md`**。

随后两天里，一支平均约 **70 个并发 GPT-Ada 代理**组成的舰队协同消耗 **3,000+ 代理小时**（平均占用 ~270 CPU、超 1 TiB 内存；累计消耗超 12,000 vCPU 小时与近 50,000 RAM-GiB 小时），把通过率从 **57 分钟的 8%**、**2.5 小时的 41%**、**3 小时的 59%** 猛拉至 **9.5 小时的 97%** 与 **45.5 小时的 98%**（后续结合多模型工作达到 100%）。整个过程中，工程师只用了 **88 条消息、2,130 个英文词**就将引擎推过 98% 标准一致性大关（涵盖全部产物共 178 条消息、4,157 词），代理累计产出逾 **37.5 万行非空代码与测试**，折合**每输入 1 个提示词产出约 90 行经充分测试的代码**。更令工程团队震惊的并非速度，而是代理在代码规模膨胀时展现出的**可持续软件架构品位（software design taste）**——系统在不断演化中并未出现架构腐化或脆弱补丁层；前沿网安模型红队审计虽发现若干问题，但**未出现任何沙箱逃逸案例**，OpenAI 现已将 `jillclimb` 代码与威胁模型一并开源。

> “For teams that spend months adapting existing, critical software to their needs, this model shows that building from scratch may now be practical in many more cases.”
> —— OpenAI，《Introducing OpenAI Voyager》「How we built jillclimb」技术附注

<figure>
<img src="assets/fig-3.svg" alt="jillclimb 两天自治构建流水线、Test262 收敛曲线与 Voyager 风险治理双轨">
<figcaption>图 4：上为 1 位工程师以 Safe Rust 硬约束与 Test262 驱动约 70 个并发 GPT-Ada 代理在两天内收敛出 37.5 万行 JS 引擎 jillclimb；下为 Voyager 面对网安 Critical 及生化/自我改进 High 门槛所采用的分级迭代部署闭环。</figcaption>
</figure>

## 4. 风险门槛与迭代治理：当网安达 Critical、AI 自我改进达 High，为何选 Voyager 先行？

如此跨步的能力必然伴随高能级双刃剑风险，这也是 OpenAI 选择以定向邀请制 **Voyager** 作为首发载体、而非直接无差别全量放开的根本原因[^5]。

官方披露，GPT-Ada 已完成包括独立第三方评估机构在内的全套安全、安保与对齐测试，并同步公开了系统卡（System Card）。在 OpenAI 的《应急准备框架（Preparedness Framework）》下，与前代 GPT-6.3 Astra 相同，GPT-Ada 触及了**网络安全（Cybersecurity）Critical（极高）门槛**，并在**生物化学（Biological & Chemical）**与 **AI 自我改进（AI Self-Improvement）**两项上达到 **High（高）门槛**。原文点明了这一格局的现实张力：一方面，芯片设计与 GPU 内核优化的跃升可直接加速下一代 AI 系统的研发与自我迭代；另一方面，具身机器人与物理工程走向真实世界，对安全性、可靠性与权限边界的要求远高于纯软件屏幕环境。

因此，Voyager 将按合作伙伴的具体课题**分场景授予能力权限**，并提供两种灵活协同模式：部分机构直接通过 **Codex**、**OpenAI API** 或合作平台调用 GPT-Ada；另一些机构则由 OpenAI 研究人员代表其运行仍处于内部研发阶段的下一代前沿模型。所有实战中暴露的新风险与验证过的新护栏，都会反哺至大众版模型的安全对齐体系。

## 原文还深入探讨了

- **超越人类与市场共识的概率预测能力**：在严格防记忆泄漏的 **ForecastBench** 824 题回测中（题目横跨 9 轮、全部晚于 5 个参测模型的知识截止日期，网页搜索严格锁定在每题截止前的归档页面，采用重罚盲目自信的 **Brier Score** 评分），Voyager 候选内部模型将预测误差相对「预测市场与预测社区共识」压低了 **14.5%**，GPT-Ada 本身也实现 **7.8%** 误差降幅（优于 6.3 Astra 的 6.6%、6.2 Astra 的 4.3% 与 GPT-6 Astra 的 1.2%）[^6]。
- **五家首发伙伴的真实体感与下一代硬件布局**：AMD 称 AI 驱动复杂芯片设计的拐点比预期来得更快；Shopify 资深工程师实测两周后表示 GPT-Ada 两小时推进的进度超过旧模型数天；Epic Games COO 感叹游戏研发迎来「先缓慢、后骤变」时刻；Diode CEO 认可其在高速混合信号与严苛功耗约束下的联合布局布线能力。同时 OpenAI 透露，已在训练面向 **AMD MI455X** 与 **NVIDIA Vera Rubin** 平台的下一代内核编写模型。

---

*来源：OpenAI 官方博客《[Introducing OpenAI Voyager](https://openai.com/index/voyager/)》（2026-12-21 发布，含原文嵌入的 11 组官方基准图表数据及 `jillclimb` 展开技术说明）。*

[^1]: 见原文开篇引言、Availability 章节及结尾关于 Ada Lovelace（配 1836 年 Margaret Sarah Carpenter 肖像画）命名渊源说明。
[^2]: 见原文「Chip design」与「Kernel optimization」章节及原始页面嵌入的 RISC-V 吞吐量对数曲线、SemiAnalysis GDPx 与 Kimi K3.1-Pro（AgentX 1.0）性价比前沿数据。
[^3]: 见原文「Animation and game development」「Robotics」「Physical engineering」章节及 Higgsfield Arena 1.0、内部真机/仿真 50 任务、BEHAVIOR-1K 2026、RoboColiseum II、Diode PCB Gym 与内部五项物理工程子基准数据。
[^4]: 见原文「Software engineering」章节、`jillclimb` 48 小时通过率曲线及官方页面内置的「How we built jillclimb」技术展开说明（含 Test262、初始 `AGENTS.md` 及红队安全审计结论）。
[^5]: 见原文「Safety」与「Availability」章节及 GPT-Ada System Card（`deploymentsafety.openai.com/gpt-ada`）披露的《应急准备框架》风险分级。
[^6]: 见原文「Forecasting」章节及 ForecastBench 824 题跨五代模型误差降幅柱状图与开篇五家合作伙伴评价。
