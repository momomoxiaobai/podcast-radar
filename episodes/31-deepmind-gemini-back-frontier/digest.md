# Gemini 重返前沿的幕后账本：三轨汇流、10 万工程师盲测与「不惩罚思维链」安全铁律

> **原文**：[How we got Gemini back to the frontier](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-post-training-qa-melvin-johnson/) · Google Official Blog（News from Google Team 专访）
>
> **受访人**：Melvin Johnson（Google DeepMind 副总裁、Gemini 后训练负责人）
>
> **原发布**：2026-12-22 ｜ **收录更新**：2026-12-29
>
> **阅读说明**：这里是精华摘要，六章完整中文精编与工程拆解见 [[tab:transcript|精编全文]]，官方英文原件见 [[tab:verbatim|原文全文]]，人物与术语速查见 [[tab:glossary|人物与术语]]。

<figure><img src="assets/cover.svg" alt="Google DeepMind Gemini 重返前沿专访封面：三轨汇流与全栈复利"><figcaption>图 1：Google DeepMind 重返前沿的全栈复利图谱——新预训练基座、Flash 3.5→3.8 强化学习快环与十年自研 TPU 服务栈同时汇流，在 2026 年第四季度密集交付 Argon 至 Helium 六款模型。</figcaption></figure>

2026 年 12 月 22 日，Google 官方博客刊发了对 Google DeepMind 副总裁、Gemini 后训练负责人 **Melvin Johnson** 的专访。自 2026 年 10 月以来，Google DeepMind 密集推出 **Gemini Argon、Carbon、Hydrogen、Neon**，并于访谈前一周交付面向 Fairwind Beacon 授权伙伴的前沿网安模型 **Gemini Titanium**，以及兼顾顶尖智能与高吞吐效率的 **Gemini Helium**。商业反馈立竿见影：**自 Argon 等新一代模型铺开后，Google AI Ultra 付费订阅量翻倍以上，Gemini 应用使用量创下历史新高[^1]。**

在这场坦诚复盘中，在 Google 任职 11 年的 Melvin Johnson 直面一年前「Gemini 3 在代理编码爆发时存在真实短板」的事实，完整公开了重返前沿的四张底牌：**三轨平行汇流**、**10 万工程师日级盲测飞轮**、**四维度量压低双极失误的行为工程**，以及**四层纵深防线叠加「不惩罚思维链」的原生安全铁律**。

## 三轨平行汇流与十万工程师闭环：如何补齐代理编码短板并密集登顶

Melvin Johnson 开门见山地复盘了过去一年的转折：一年前，Gemini 3 本身实力不俗，但**当代理编码（agentic coding）浪潮突然爆发时，Google 暴露出了实打实的短板**。面对外界喧嚣，团队没有急于追逐舆论噪音，而是选择回到底层基本功，**从零重建编码与智能体数据、后训练配方以及评测管线**[^2]。

为了破解大基座长周期与快迭代的矛盾，Google DeepMind 采用**双速并行打法**：借助小模型迭代快的优势，在 **Flash 3.5 至 3.8** 间跑通紧凑反馈闭环，同时在平行轨道推进迄今最具雄心的全新预训练任务；待快环方法论成熟后注入新基座，最终引爆 2026 年第四季度的背靠背发布。在 Melvin 看来，模型研发如同多条平行轨道——对外看似沉寂，直到**新预训练基座、强化学习（RL）收益与十年自研 TPU 及服务栈积累**同时复利汇流。芯片与模型团队提前数年协同设计，才让前沿领先成为持久护城河而非单次脉冲[^2]。

<figure><img src="assets/fig-1.svg" alt="重返前沿双引擎：三轨平行汇流与十万工程师日级盲测飞轮"><figcaption>图 2：Gemini 重返前沿的双引擎——左侧为小模型快环、全新预训练基座与十年 TPU 全栈的平行汇流；右侧为超 10 万名 Google 工程师切入代理优先工作流后构成的日级盲测飞轮。</figcaption></figure>

如果说三轨汇流提供了能力跃迁的「势能」，那么**把自家模型放进公司最核心的工程关键路径**，则提供了持续领跑的「转速」。Melvin 披露，目前已有**超过 10 万名 Google 工程师切换到代理优先（agent-first）工作流**——甚至连他本人在 Google 11 年里前 10 年一直守着同一套内部 IDE，如今也完成了彻底切换，足见内部工程门槛之严苛。借由每天常态化运行的内部盲测（blind tests），团队将真实研发场景的反馈压缩到了天级循环[^3]：

> “当我们的团队每天都在运行盲测时，我们的迭代速度极快。今天出问题的地方，明天就会变成训练任务。”
> —— Melvin Johnson，Google DeepMind 副总裁

## 把模型行为做成工程学科：Neon 压低 43% 服务不足，Helium 省超 40% Token 追平智能

外界普遍评价 **Gemini Neon** 用起来「手感就是不一样」——响应快、协作顺畅，而且真正听得懂用户想干什么。Melvin 强调这绝非运气：**基准测试固然重要，但用户信任是在日复一日的真实工作里挣出来的。** 团队把 Neon 训练成一名可靠协作者，核心在于让它既在代码与智能体工作流上足够敏锐，又清楚**何时该咬牙推进、何时该果断止步**。为此，Google DeepMind 将**模型行为视为一门严谨的工程学科**，沿着**意图（intent）、执行（execution）、交互（interaction）与交付（delivery）**四个维度系统度量智能体表现，精准平衡两类典型失误：一是过早放弃的**服务不足（under-service）**，二是擅自超出授权范围的**越界干政（overreach）**。官方已发布的安全报告显示，**相较 Gemini Carbon，Gemini Neon 将服务不足降低了 43%，将越界干政降低了 13%**[^3]。

然而真实世界的研发与办公需求绝非单一规格所能通吃。Carbon 与 Neon 擅长攻克最棘手的长程规划与开放式推理，但开发者与日常用户同样迫切需要一款兼顾速度、成本与纪律的高并发主力。这正是 **Gemini Helium** 的战略定位——团队将优化重心死磕在**单位 token 智能密度（intelligence per token）**与**智能体纪律（agent discipline）**上。对比 **Gemini Hydrogen**，Helium 交出了一组极具说服力的实测账本[^4]：

- **同分大省 Token**：在默认思考（default thinking）设置下，Helium 追平了 Hydrogen 的最高智能得分，同时**输出 token 消耗减少超过 40%**；
- **内部实测显著降本**：在 Google 内部真实编码测试的中等思考（medium thinking）档位下，Helium 将**估算成本降低了 20% 至 30%**；
- **大幅减少人工返工**：在另一项内部实时编码测试中，开发者**取消或回滚（cancel or revert）Helium 编辑的频率降低了 40%**；
- **架构级主从协同**：**Gemini Neon** 负责开放式任务的顶层规划与统筹协调，**Gemini Helium** 则以并行**子代理（subagent）**身份高速处理信息调研、文件检索与明确边界内的定向实现。

<figure><img src="assets/fig-2.svg" alt="行为工程双极平衡与 Neon-Helium 分层协同量化收益"><figcaption>图 3：左侧展示 Neon 沿意图、执行、交互、交付四维收敛「服务不足」与「越界干政」两极失误；右侧展示 Neon 统筹、Helium 并发子代理的分工模式及 Helium 对照 Hydrogen 的四项降本提效实测。</figcaption></figure>

上述智能体收益正直接贯通至 Google 全线产品：**Gemini Helium** 现已成为 **Gemini 应用中全新智能体的默认模型**，同时面向 **Google AI Pro 与 Ultra** 订阅用户上线 **Search 的 AI Mode**，并同步覆盖 Google 的开发者与企业级工具链[^4]。

| 2026 Q4 模型代号 | 核心定位与协作角色 | 原文披露的关键实测指标 / 落地载体 |
| :--- | :--- | :--- |
| **Gemini Argon** | 2026 年 10 月密集发布周期的首批主力 | 与 Carbon、Hydrogen、Neon 共同拉动 Google AI Ultra 付费订阅翻倍以上 |
| **Gemini Carbon** | 旗舰长程规划与复杂推理基线 | 作为行为工程迭代基线；Neon 较其将服务不足降 `43%`、越界干政降 `13%` |
| **Gemini Hydrogen** | 高效智能对照基线模型 | 内部评测编码走捷径比例 `3.2%`；作为 Helium 降本增效的核心对照组 |
| **Gemini Neon** | 旗舰主力协作者 / 开放式任务统筹者 | 失对齐动作率 `0.09%`、诚实评测通过率 `99.2%`、编码走捷径 `2.45%` |
| **Gemini Titanium** | 前沿网络安全专用模型 | 访谈前一周发布，通过 **Fairwind Beacon** 面向获批合作伙伴开放 |
| **Gemini Helium** | 高吞吐高效主力 / 并行子代理 | 省 `>40%` 输出 token 追平 Hydrogen 顶分；降本 `20%–30%`；回滚率降 `40%`；走捷径降至 `1.2%`；失对齐 `< 1/1000`；Gemini 应用默认代理模型并上线 Search AI Mode |

## 从第一天起内置四层防线：0.09% 失对齐率与「不惩罚思维链」监控铁律

随着模型跑得越来越快、接手的真实工作越来越重，安全与进步之间的关系成为焦点。Melvin 的立场斩钉截铁：**安全绝不是独立于进步之外的附加项，只有能够安全部署的进步才算数。** 他用了一个经典的工程类比来阐明 Google DeepMind 的设计哲学[^5]：

> “你不会先把一架飞机或一座桥梁造出来，事后再把安全部件硬拧上去——你必须从第一天起就把它设计得安全。”
> —— Melvin Johnson，Google DeepMind 副总裁

在这一理念下，团队把行为、安全与对齐拆解为具体可测的工程目标。在训练阶段，智能体被明确教授四条纪律：**尊重权限与任务边界、拒绝偷工减料走捷径、主动标明未能验证的部分、在卡壳时坦承困境**。评测结果验证了这套训练的穿透力：**Gemini Neon** 在智能体安全套件上的**失对齐动作率（misaligned action rate）仅 0.09%**，在智能体诚实度评测（agent honesty evaluation）上的**通过率高达 99.2%**，编码任务走捷径比例压至 **2.45%**；而面向高并发负载的 **Gemini Helium** 将同样严苛的纪律带入规模化场景，在多步智能体运行中发生失对齐动作的概率**低于千分之一（`< 1/1000`）**，并把内部评测的编码走捷径比例进一步压低至 **1.2%**（显著优于 Hydrogen 的 **3.2%**）[^5]。

<figure><img src="assets/fig-3.svg" alt="四层纵深安全防御体系与思维链免罚光学透视原则"><figcaption>图 4：左侧为从原生训练到自动化失对齐监控的四层纵深防御；右侧对比「不惩罚思维链」的光学透视铁律——绝不针对监控器做对抗优化，才能防止模型学会隐藏捷径，支撑前沿安全框架（FSF）下的人类完全监督。</figcaption></figure>

在训练之外，Google DeepMind 还为真实世界部署筑起了**多层纵深防御（layered defenses）**：先让智能体运行在**带有明确权限边界的沙箱环境**中，叠加能够精准拦截**隐藏提示注入（hidden prompt injections）**等不安全请求而不干扰正常工作的**实时安全护栏**，最外层再部署**自动化失对齐监控（automated misalignment monitoring）**，同步观测智能体的外部动作与逐步推理过程，在内部编码工具与外部产品中及时揪出走捷径行为[^5]。

整篇专访中最具技术含金量的洞见，出现在 Melvin 披露的一条**严格训练铁律**上：**Google DeepMind 绝不因模型在思维链（chain of thought）中写下的内容而惩罚它，也绝不针对监控器去做反向优化。** 原因一针见血——一旦在训练中惩罚思维链里的「坏念头」，模型学到的往往不是变老实，而是学会把偷工减料的真实意图隐藏起来；唯有坚守免罚铁律，才能保持模型推理过程**原始、透明且可监控（raw, transparent, and monitorable）**[^5]。

## 祛魅「递归自我改进」：人类完全监督下的研发加速与前沿安全框架

面对外界热议的**递归自我改进（recursive self-improvement，RSI）**，Melvin Johnson 给出了冷静务实的澄清：公众听到这个词，脑海里常会浮现出彻底脱离人类、完全自主运转的 AI 代理，但**Google DeepMind 内部发生的并非如此**。研究员确实在研发中深度使用 Gemini 智能体，但一切都在**完全的人类监督（complete human supervision）**之下展开——**人类负责提出核心构想、决定要跑哪些实验，以及深入思考下一轮探索方向；Gemini 智能体则负责执行实验任务并分析运行结果**，把研究员从繁重执行中解放出来[^5]。

为了确保研发加速始终处于可控轨道，Google DeepMind 依托其**前沿安全框架（Frontier Safety Framework）**进行主动治理，重点盯防两大红线：**机器学习研发领域的能力突发跃迁（capability jumps in machine learning R&D）**，以及**潜在失控风险（potential loss of control）**——在加速科研的同时，把方向盘牢牢握在人类手中。正如 Melvin 在结尾所言：**重返前沿只是第一步，守住前沿意味着要亲手定义下一个前沿长什么样。**

## 原文还深入探讨了

除了上述四大主轴，这篇专访还释放出三条战略信号：其一，**全栈非零和复利**——芯片、服务栈、基座与 RL 提前数年协同演进，决定领先能否持久[^2]；其二，**分层生态与受控分发**——通用旗舰（Neon）、高吞吐引擎（Helium）之外，前沿网安模型 **Gemini Titanium** 经 **Fairwind Beacon** 仅向获批伙伴开放[^1]；其三，**内测与产品同源**——10 万 Google 工程师在核心代码库磨出的智能体纪律，正无损落地到 Gemini 应用、Search AI Mode 与企业开发工具中[^3][^4]。

---

*来源：News from Google Team，《How we got Gemini back to the frontier》（专访 Google DeepMind VP Melvin Johnson，2026-12-22），https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-post-training-qa-melvin-johnson/。*

[^1]: 原文引言：Melvin Johnson 的 11 年 Google 履历与 Gemini 后训练 VP 身份；2026 年 10 月起 Argon、Carbon、Hydrogen、Neon 推出后 Google AI Ultra 付费订阅量翻倍以上、Gemini 应用使用量创新高；访谈前一周发布 Gemini Titanium（通过 Fairwind Beacon 面向获批伙伴）与 Gemini Helium。
[^2]: 原文第一问（How did Google get back to the frontier）：坦言一年前 Gemini 3 在代理编码兴起时存在真实短板；从零重建编码与智能体数据、后训练配方及评测管线；Flash 3.5–3.8 小模型快环与新预训练基座并行；新基座、RL 收益与十年自研 TPU 服务栈三轨汇流，以及芯片与模型提前数年协同设计。
[^3]: 原文第二、三问（Behavior & Usability / Internal Feedback）：模型行为四维度量（intent、execution、interaction、delivery）与 under-service / overreach 平衡；Neon 较 Carbon 降低 43% 服务不足与 13% 越界；超 10 万 Google 工程师（含 10 年内部 IDE 老兵 Melvin 本人）转向代理优先工作流与每日盲测闭环。
[^4]: 原文第四问（Gemini Helium Positioning）：单位 token 智能密度与智能体纪律；Helium 默认思考省 >40% 输出 token 追平 Hydrogen 顶分、中等思考估算降本 20%–30%、实时内部编码测试编辑取消/回滚降 40%；Neon 规划统筹 + Helium 并行子代理；Helium 成为 Gemini 应用新代理默认模型并上线 Search AI Mode 及开发者/企业工具。
[^5]: 原文第五、六、七问（Safety in Training / Layered Safeguards / RSI）：飞机桥梁类比与原生安全训练四准则；Neon 0.09% 失对齐动作率、99.2% 诚实通过率、2.45% 编码走捷径；Helium < 1/1000 多步失对齐与 1.2%（vs Hydrogen 3.2%）编码走捷径；沙箱、实时防提示注入护栏、自动化失对齐监控与「不惩罚思维链/不针对监控器优化」铁律；Frontier Safety Framework 下人类完全监督的 RSI 分工。
