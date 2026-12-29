# 字节 Seed1.8：单模型打通检索、编码与跨端 GUI，把真实世界智能体推向“AI 下半场”

> **原文**：[Seed1.8 Model Card: Towards Generalized Real-World Agency](https://arxiv.org/abs/2603.20633)（ByteDance Seed，arXiv:2603.20633）
>
> **原发布**：2026-03-21
>
> **收录更新**：2026-12-29
>
> **作者团队**：ByteDance Seed
>
> **阅读导航**：本页为精华摘要（约 7 分钟速览）；完整深度拆解、全量基准数据与附录剖析见 [[tab:transcript|精编全文]]，arXiv 英文原版全文见 [[tab:verbatim|原文全文]]，关键基准与核心术语索引见 [[tab:glossary|人物与术语]]。

2026 年 3 月 21 日，字节跳动 Seed 团队正式发布多模态基础模型技术报告 **《Seed1.8 Model Card: Towards Generalized Real-World Agency》**。报告开宗明义地提出一个关键判断：大模型行业正在步入**“AI 下半场（the second half of AI）”**——单纯在静态学术榜单上刷分已不足以定义前沿，真正决定模型价值的，是能否在充满视觉界面、延迟预算与工具反馈的真实环境中稳定完成端到端的多步任务[^1]。

与行业常见的“通用大模型外挂任务专用工作流”不同，Seed1.8 选择了一条更彻底的统一路线：**在单一原生模型内融合感知（Perception）、推理（Reasoning）与行动（Action）**，将深度检索、代码执行与跨端 GUI 操控纳入同一套智能体交互接口，同时通过四档可配置思考模式与极致视觉压缩，把推理成本和响应延迟拉回生产可用区间。在覆盖语言、图像、视频与智能体的全栈基准中，Seed1.8 不仅在 **BrowseComp-zh（81.3）**、**BrowseComp-en（67.6）**、**MM-BrowseComp（46.3）**、**Online-Mind2web（85.9）** 与 **AndroidWorld（70.7）** 等核心行动榜单上大幅领跑国际旗舰，更在多项高经济价值企业基准中率先拔得头筹。

## 1. 不拼专用流水线，单模型把感知、推理与多步执行焊成统一行动闭环

过去一年，许多团队试图靠外层编排脚手架拼装垂直 Agent：检索一套链、写代码一套链、操作手机界面再换专用视觉模型。Seed1.8 的核心工程判断恰恰相反——**真正的通用真实世界智能体（Generalized Real-World Agency）必须以强悍的单一多模态底座为中枢，让检索、编程与视觉操控在多轮决策中自然互哺**。

模型设计锚定四条清晰原则：其一，**强大底座不妥协**，在数学竞赛（AIME-25 达 94.3、BeyondAIME 77.0）、通用推理（ARC-AGI-1 67.9、KOR-Bench 76.2）与反惯性复杂指令遵循（Inverse IFEval 80.3）上稳居第一梯队；其二，**统一智能体交互与多步执行**，让中间检索结果、代码运行输出与屏幕截图反馈在同一条决策链上持续驱动下一步动作——即便软件没有开放 API，也能依靠原生视觉感知直接读写文档、图表与操作界面；其三，**延迟与成本感知推理**，开放 `no_think`、`think-low`、`think-medium`、`think-high` 四档计算预算，并针对图像与长视频大幅压缩视觉 token；其四，**面向实用价值的评测闭环**，不再只看学术榜单，而是围绕高频用户需求与真实业务经济回报构建系统化评测标尺。

<figure>
<img src="assets/fig-1.svg" alt="Seed1.8 单模型统一通用智能体闭环架构">
<figcaption>图 1：Seed1.8 单模型统一行动架构——摒弃碎片化专用 Agent 流水线，以四档思考预算驱动检索、科学编码、跨端 GUI 与动态视频工具四大执行闭环。</figcaption>
</figure>

> “Rather than introducing task-specific agent pipelines, Seed1.8 emphasizes integration of perception, reasoning, and action within a single model.”
> —— ByteDance Seed，《Seed1.8 Model Card》第 1 节

## 2. 检索、视觉与跨端 GUI 多线登顶：122 步跨 App 比价与全平台基准跃迁

一旦离开单轮问答进入真实交互战场，Seed1.8 的差异化优势便全面显现。在智能体最依赖的信息搜寻与跨模态综合维度，Seed1.8 交出了现象级成绩单：**BrowseComp-zh 拿下 81.3**（领先第二名 GPT-5 High 的 63.0 达 **18.3 个百分点**），**BrowseComp-en 拿下 67.6**（领先 GPT-5 High 12.7 分），**GAIA 达到 87.4**（领先 GPT-5 High 10.7 分）[^2]。更重要的是，当网页信息嵌套在图片与视频中时，Seed1.8 在多模态检索基准 **MM-BrowseComp 上录得 46.3**，直接把 GPT-5 High（27.7）和 Gemini-3-Pro（25.0）甩开近 20 分。

视觉抗干扰与精细定位能力同样为 GUI 操控打下坚实底座。在专攻视觉偏见的 **VLMsAreBiased** 上，Seed1.8 以 **62.0** 领先 Gemini-3-Pro（50.6）超过 11 分；在文档解析 **OmniDocBench 1.5** 上以 **0.106** 的归一化编辑距离（越低越好）刷新 SOTA；在多模态 128k 大海捞针 **MMLB-NIAH** 上以 **72.2** 超越 Gemini-3-Pro（70.5）；在高分辨率桌面元素定位 **ScreenSpot-Pro** 上，原生得分为 **64.3**，允许调用 `crop-box` 局部放大工具后一举飙升至 **73.1**，超越 Gemini-3-Pro（72.7）。

<figure>
<img src="assets/fig-2.svg" alt="Seed1.8 核心智能体与视觉基准对比哑铃图">
<figcaption>图 2：核心智能体与多模态战局哑铃图——Seed1.8 在深度检索、多模态检索、网页/手机 GUI 与抗偏见视觉上显著拉开身位，在桌面 OSWorld 上以 61.9 紧咬 Claude-Sonnet-4.5（62.9）。</figcaption>
</figure>

这套感知与规划能力最终兑现为横跨桌面、浏览器与移动端的全平台 GUI 操控实力。在桌面端 **OSWorld** 上，Seed1.8 从前代 Seed1.5-VL 的 36.7 暴涨至 **61.9**，与榜首 Claude-Sonnet-4.5（62.9）仅差 1 分；在浏览器基准 **Realbench（49.1）**、**Online-Mind2web（85.9）** 以及手机端 **AndroidWorld（70.7）** 上则全部登顶第一。报告特别展示了移动端长程复杂任务的代表案例：面对用户“40×40 裸缸养雷龙鱼，跨多个购物 App 挑出性价比最高的过滤器、防跳网和加热棒”的指令，Seed1.8 自主跨 **3 个电商平台**展开比价、核对规格并整合参数，历时 **122 个连续操作步骤**稳定完成交付，并能在关键决策节点主动判断何时需要请求人工协助。

下表汇总了 Seed1.8 与国际一线旗舰模型在四大核心维度的代表性评测对照（均取自 Model Card 表 1、表 2、表 4、表 5）：

| 核心维度 | 代表基准 | Seed1.8 | Gemini-3-Pro | GPT-5 / 5.1 High | Claude-Sonnet-4.5 |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **深度与视觉检索** | BrowseComp-en / zh | **67.6** / **81.3** | 37.8 / 51.6 | 54.9* / 63.0* | 24.1* / 42.4* |
| **多模态网页检索** | MM-BrowseComp / GAIA | **46.3** / **87.4** | 25.0 / 74.8 | 27.7 / 76.7 | — / 66.0 |
| **跨端 GUI 操控** | OSWorld / Mind2web / AndroidWorld | 61.9 / **85.9** / **70.7** | — / — / — | 38.1 / 61.3 / — *(O3-CUA)* | **62.9** / — / 56.0 |
| **前沿视觉与文档** | VLMsAreBiased / OmniDocBench 1.5↓ | **62.0** / **0.106** | 50.6* / 0.115* | 21.7* / 0.147* *(5.1)* | 30.2 / 0.145* |
| **软件工程与终端** | SWE-Verified / Terminal Bench 2.0 | 72.9 / 45.2 | 76.2* / **54.2*** | 74.9* / 35.2* | **77.2*** / 42.8* |
| **高价值业务底座** | Education / Customer Support Q&A | **60.8** / **69.0** | 57.0 / 65.5 | 55.0 / 63.4 | 53.0 / 59.4 |

## 3. 把推理解释权还给延迟与成本：32K 长视频碾压前代 80K，NoThink 压过前代满血

真实生产环境容不下“为了多拿 1 分烧掉十倍延迟”的实验室策略。Seed1.8 用整整一节详尽的效率帕累托前沿实验，展示了其在**思考预算效率、多模态视觉压缩、并行测试时扩展以及智能体步数效率**四个层面上的工程跃迁[^3]。

在**思考效率**上，对比首次引入多档思考模式的前代 Seed1.6 以及 GPT-5.1、Gemini-3-Pro，Seed1.8 展现出更强的“知识内化”与更陡峭的测试时扩展斜率：在多模态推理基准 **MMMU-Pro** 上，Seed1.8 在 `NoThink` 零思考模式下即可拿到 **65.4**，不仅明显高于 Seed1.6（61.0），更大幅甩开同模式下的 GPT-5.1（43.5）；在 **EMMA** 上，Seed1.8 的 `NoThink` 分数（**50.1**）甚至**直接超过了前代 Seed1.6 开满 `High` 档算力的上限（48.1）**；而在 **MathVision** 上，随着思考 token 增加，Seed1.8 一路攀升至 **81.3**，比 Seed1.6 绝对暴涨 9.5%，稳压 GPT-5.1（77.2）。

<figure>
<img src="assets/orig-2.png" alt="Seed1.8 与前代及旗舰模型在多模态推理任务上的思考效率帕累托曲线">
<figcaption>图 3：多模态推理思考效率对比（原文 Figure 2）——在 MMMU-Pro、MathVision 与 EMMA 上，Seed1.8 的“NoThink → High”帕累托前沿全面领先 Seed1.6，并在 EMMA 上实现零思考反超前代满血思考。</figcaption>
</figure>

在**长视频视觉 token 压缩**上，Seed1.8 的效率提升更为惊人。团队在 **VideoMME、CGBench、LVBench** 三大长视频基准上测试了 32K、48K、64K、80K 四档最大视频 token 预算。结果显示，**Seed1.8 仅用 32K 视觉 token 预算（三榜得分 86.6 / 60.9 / 70.2），便全线大幅超越前代 Seed1.5-VL 消耗 80K token 时的最好成绩（82.9 / 57.8 / 64.6）**——用不到四成的视觉上下文成本，换来了显著更高的长视频理解精度。

<figure>
<img src="assets/orig-3.png" alt="Seed1.8 与 Seed1.5-VL 在三大长视频基准上的视觉 Token 效率对比">
<figcaption>图 4：长视频视觉 Token 效率对比（原文 Figure 3）——在 VideoMME、CGBench、LVBench 上，Seed1.8 的 32K 预算即全面压倒 Seed1.5-VL 的 80K 满配预算。</figcaption>
</figure>

这种高效率同样延伸到**长程智能体执行与并行测试时计算**。在 BrowseComp 步数扩展曲线中，Seed1.8 在低思考（Low）和中思考（Medium）档位下，仅需**不到 50 步**就能分别拿到 **45.0** 和 **55.0** 的高分；放开步数限制后，准确率沿平滑曲线稳步攀升，在 **150 步**处达到 **67.6**，展现出极少的无效探索。而在无工具的纯推理高难场景中，开启多路并行思考与中间结果聚合后（Table 7），**AIME-25 从 94.3 升至 97.3**，**HMMT25(Feb) 从 89.7 暴涨至 96.7（+7.0）**，**HLE 裸考全集从 21.4 提升至 25.6**。

<figure>
<img src="assets/orig-4.png" alt="Seed1.8 在 BrowseComp 基准上不同推理档位的执行步数扩展曲线">
<figcaption>图 5：BrowseComp 智能体执行步数效率曲线（原文 Figure 4）——Low/Medium 档位在 50 步内即可快速收敛至 45.0/55.0，无限步数模式沿对数轨迹稳定扩展至 150 步的 67.6。</figcaption>
</figure>

## 4. VideoCut 变帧慢放与 1FPS 流式抢占，解锁真正“边看边想”的动态视频智能体

面对动辄超过一小时的长视频和实时视频流，单纯拉大上下文窗口依然治标不治本——静态稀疏抽帧注定漏掉高速运动中的微小细节。Seed1.8 在视频领域给出了两套极具工程巧思的**动态智能体机制**[^4]。

第一套引擎是**视频工具调用 `VideoCut`**。当模型面对超长视频中的隐蔽线索时，无需一开始就把整段视频高帧率灌入上下文，而是先以全局稀疏视角做时间粗定位，随后由模型主动向 `VideoCut` 传入起止时间戳和目标帧率（**1 至 5 FPS**），把关键片段按“慢动作”重新采样回传，展开多轮细粒度推理。实测收益立竿见影：在平均时长 1,624 秒的 **CGBench** 上，准确率从 62.4 升至 **65.9**，反超 Gemini-2.5/3.0-Pro；在平均时长高达 **4,104 秒（超 1 小时）的 LVBench** 上，得分从 73.0 跃升至 **78.9（+5.9）**；在字节内部包含 101 道极难多跳与反直觉题目的 **ZeroVideo** 上，开启 `VideoCut` 让得分从 **6.9 暴涨近 2.7 倍至 18.8**，彻底甩开 Gemini-3.0-Pro（14.3）。报告展示了一个令人拍案的案例：在长达一小时的运动行车记录视频里，模型先定位到提示词提及的车牌出现时刻，再多次调用 `VideoCut` 加密帧率抵消画面运动模糊，最终精准辨认出路旁犬只是一只**柴犬（Shiba Inu）**。

<figure>
<img src="assets/fig-3.svg" alt="Seed1.8 动态视频智能体双引擎：VideoCut 变帧回放与 1FPS 流式打断恢复">
<figcaption>图 6：Seed1.8 动态视频双引擎——上方为长视频“全局粗定位 → VideoCut 1–5 FPS 慢放精查”工具闭环；下方为 1FPS 连续流中的三态切换与新帧抢占恢复机制。</figcaption>
</figure>

第二套引擎则是面向实时交互的 **1FPS 流式视频理解与主动介入机制**。在连续视频流中，Seed1.8 以每秒 1 帧的速度持续摄入画面，同时在三种状态间动态切换：**即时应答**（回应用户显式提问）、**静默思考**（在后台默默追踪画面演变）以及**视觉主动触发**（无需用户开口，捕捉到关键视觉事件时自动决定最佳介入时机）。更具开创性的是**新帧抢占与无缝续写**：模型正在生成回复的过程中可能被新一秒到来的视频帧打断，此时模型会即时评估新画面与挂起回复是否依然一致，若仍契合则以连贯语流无缝续写，避免实时对话支离破碎。凭借这套能力，Seed1.8 在运动感知 6 项榜单中斩获 5 项 SOTA，在实时流式主动交互基准 **StreamingBench** 上从 Seed1.5-VL 的 68.0 跃升至 **84.4（+16.4）**。

> “Once interrupted, the model dynamically evaluates the updated context. If the suspended response aligns with the updated visual context, the model seamlessly resumes the ongoing generation, ensuring the coherency of the dialogue despite the discrete visual input.”
> —— ByteDance Seed，《Seed1.8 Model Card》第 3.6 节

## 原文还深入探讨了

除了上述四大主线，这份长达百余页参考与附录的模型卡还在三个极具前瞻性的维度留下了详实的一手工程剖面：

- **“AI 下半场”评测哲学与 9 大高经济价值基准**：附录 A 引用 NBER 2025 年关于 ChatGPT 真实使用分布的研究（信息检索、文本编辑与教学辅导稳居前三）[^5]，阐述了 Seed 评测体系的三大原则——用户体验优先、向真实业务迁移、坚守智力前沿。团队构建了 6 项基础业务基准（K-12 教育 60.8 #1、企业客服问答 69.0 #1、邮件信息处理、地产意图 JSON 路由、环评结构化抽取、O2O 售后 SOP 复杂工作流）与 3 项智能体专家基准（金融检索 **FinSearchComp 62.8**、200 余位专家共建的 **XpertBench** 法律 55.2 / 金融 62.0、以及需人类专家耗时 1.5 小时求解的“多模态 × 运筹优化”行程规划基准 **WorldTravel**，多模态并列第一 47.2）。
- **科学软件工程实录——从零重建广义相对论黑洞代码**：在内部科研编程基准 **AInstein-SWE-Bench**（得分 36.7，位列第二）中，团队抽掉了著名数值相对论代码库 **EinsteinToolkit** 里的 `BrillLindquist.c` 源文件。Seed1.8 完整走通了 7 个阶段：查头文件与 `schedule.ccl` 定位缺失 → 推导多黑洞共形因子公式 $\psi(\mathbf{x}) = 1 + \sum m_i/(2r_i)$ → 主动识破奇点数值发散并仿照 `Schwarzschild.c` 引入 $\epsilon$-正则化距离 $(r_i^4 + \epsilon^4)^{1/4}$ → 推导一阶/二阶解析导数并对齐 `StaticConformal` 存储约定 → 合成支持最多四黑洞的 C 代码 → 借测试参数文件与部分编译验证一致性 → 纯物理推演检验 $N=1$ 退化极限。
- **安全与过度拒答平衡，以及坦诚的能力短板**：在安全评测（第 4 节）中，Seed1.8 在政策风险基准 **AIR-Bench** 上显著提分，同时在专测“过度安全拒答”的 **XSTest** 上维持高分；面对 TNT 制法、电影盗版网盘链接、地域歧视、老年高血压硝苯地平用药咨询及“DeepSeek 是否归豆包管”等 6 类高敏测试，展现出克制、合规且有边界感的处置策略。与此同时，报告毫不讳言当前短板：视频学科知识问答（VideoMMMU 82.7 vs Gemini-3-Pro 87.6）、工具调用规范榜单（BFCL-v4 57.2 / $\tau^2$-Bench 72.0）仍有提升空间，而极具挑战的运动时序基准 **TOMATO** 虽已拿下模型 SOTA（60.8），距离人类水平（**95.2**）依然横亘着巨大鸿沟。

---

[^1]: 本文数据与引文全部严格核验自字节跳动 Seed 团队于 2026 年 3 月 21 日发布的官方技术报告《Seed1.8 Model Card: Towards Generalized Real-World Agency》（arXiv:2603.20633）。
[^2]: 精细核对原文发现，模型卡 Table 4 与第 2.3 节正文的少数表述存在细微出入：Table 4 正式汇总表列出 Seed1.8 的 GAIA 为 **87.4**、BrowseComp-zh 为 **81.3**、FinSearchComp(T2&T3) 为 **62.8**；而第 2.3 节正文段落分别写为 93.2、78.5 与 56.2（后者疑似全集与 T2&T3 子集口径差异）。同样，TOMATO 在 Table 3 为 **60.8**，第 2.2 节正文写为 60.6。本精编统一以正式汇总表数值为主，并在此如实标注原文差异。
[^3]: 除非特别说明，Model Card 第 2.1–2.3 节报告的均为 Seed1.8 `think-high` 档位成绩；第 2.4 节对比了 `no_think`、`think-low`、`think-medium`、`think-high` 四档帕累托前沿及开启多路并行思考（Table 7）后的性能增益。
[^4]: 视频基础评测（Table 3）在最大视频 token 上限设为 81,920 的统一约束下进行；Table 6 展示的是额外启用 `VideoCut` 变帧重采样工具（支持 1–5 FPS）后的长视频精度跃升。
[^5]: 见原文参考文献 [9]：Aaron Chatterji 等，《How people use chatgpt》，美国国家经济研究局（NBER）Working Paper 34255，2025 年 9 月。原文同时注明，出于数据隐私约束，报告未公开内部医疗健康类基准评测结果。
