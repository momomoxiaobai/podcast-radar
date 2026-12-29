# 2026 大模型全景判断：Scaling 未死、RLVR 接棒，中美开闭源进入轮流领跑期

> **原视频**：[State of AI in 2026: LLMs, Coding, Scaling Laws, China, Agents, GPUs, AGI | Lex Fridman Podcast #490](https://www.youtube.com/watch?v=EV7WhVT270Q)（2026 年 1 月 31 日，全长 4 小时 25 分钟；[官方逐字稿](https://lexfridman.com/ai-sota-2026-transcript/)）
> **嘉宾**：Nathan Lambert（Allen Institute for AI 后训练负责人、Interconnects 作者）、Sebastian Raschka（《从零构建大语言模型》与《从零构建推理模型》作者、Ahead of AI 作者）｜**主持**：Lex Fridman
> **阅读说明**：这里是精华摘要，完整 6 章对话实录与逐段时间戳见 [[tab:transcript|精编文稿]]，关键完整实录见 [[tab:verbatim|完整逐字稿]]，人物与术语见 [[tab:glossary|人物与术语]]。

<figure>
![Lex Fridman Podcast #490 封面：Nathan Lambert 与 Sebastian Raschka 探讨 2026 年 AI 前沿格局](assets/cover.jpg)
<figcaption>图 0：Lex Fridman Podcast #490 封面，嘉宾为一线开源与后训练研究者 Nathan Lambert（左）与 Sebastian Raschka（右）。</figcaption>
</figure>

2025 年 1 月，中国开源模型 DeepSeek R1 以极低训练成本逼近闭源前沿，引爆了整年的研究与产品军备竞赛。整整一年后，Lex Fridman 邀请两位深耕一线的技术研究者——负责全开源模型 OLMo 3 后训练的 Nathan Lambert，以及从零复现过数十个主流大模型架构的 Sebastian Raschka——进行了长达 4 小时 25 分钟的年度复盘。

两位实践者从代码库、算力账单与研究日常出发，给出三项冷静判断：**第一，2026 年不存在任何实验室独占的“秘密算法”**，顶尖模型底层仍延续 2019 年 GPT-2 的自回归 Transformer 谱系，拉开差距的是数据提纯、系统吞吐与组织专注度；**第二，Scaling Laws（缩放定律）远未终结**，只是边际回报最高的主战场已切换为“预训练 + 可验证奖励强化学习（RLVR）+ 推理时计算”的三轴接力；**第三，AI 能力呈显著的“锯齿状”**——软件工程借由 Claude Code 与沙盒验证率先迈入工业化飞轮，而通往通用远程员工与具身智能的道路，仍被集群建站周期、持续学习难题与实体近零容错牢牢锁住。

## Scaling 未死，但算力红利已从预训练转向三轴接力

外界常争论“预训练撞墙”，在两位嘉宾看来这只是研发兴奋点转移后的误读。Nathan 指出，严格意义上的 Scaling Law 描述的是算力、数据量与留出集预测精度间的幂律关系，**这条规律跨越 13 个数量级后依然成立**[^1]。真正迫使实验室重配算力的，是冷酷的经济账。

训练一次顶尖基础模型的成本其实可控：DeepSeek-V3 云端折算预训练约 500 万美元，AI2 租用集群训完 OLMo 3（含排障与多随机种子）也仅约 200 万美元。但**面向数亿用户部署推理的持续账单高达数十亿美元**——租 1,000 张 GPU 每天要花 10 万美元，而巨头手握百万卡。正因如此，业界传闻 GPT-4 一代触及万亿参数后，新一代模型反而在压低激活参数并引入路由器（如 GPT-5 用路由把简单请求导向低成本快模型）以控制推理成本。

与此同时，OpenAI o1 与 DeepSeek R1 跑通了两条更陡峭的新轴线：**后训练 RLVR** 与 **推理时计算（Test-Time Compute）**。Sebastian 点明了两者的财务差异：预训练是一次性固定投入，模型训成便永久保有知识；推理扩展则是按次计费，若模型半年就迭代淘汰，与其多砸上亿美元延长预训练，不如在难题上动态追加推理算力[^2]。

<figure>
![三轴扩展：预训练、RLVR 后训练与推理时计算的能力增益曲线](assets/fig-1.svg)
<figcaption>图 1：2026 年大模型缩放进入三轴接力阶段。RLHF 因偏好均值化存在过优化上限，而 RLVR 与推理时计算重新拉陡了能力增益曲线。</figcaption>
</figure>

现代训练流程已清晰拆分为**预训练（吸收通识）、中期训练（Mid-training，注入长上下文与推理轨迹）和后训练（RLVR 技能解锁 + RLHF 风格收尾）**三大阶段：

- **数据混配已是精密科学**：用 OCR 抽取海量开放科研 PDF（如 DeepSeek OCR、OLMo OCR）已成标配，Qwen 公开语料达 50 万亿 token，闭源实验室传闻触及 100 万亿。团队先用小模型测试不同来源配比，再借线性回归拟合目标评测集。
- **RLVR 与 RLHF 的缩放本质截然不同**：RLVR 这一术语由 Nathan 所在的 Tulu 3 团队提出，经 DeepSeek R1 规模化验证。在数学、代码等可客观判分领域，**RLVR 呈“对数增加算力、分数线性提升”的扩展曲线**；而 RLHF 只是学习平均风格，其奠基论文讨论的反而是奖励模型过优化，堆百倍算力毫无意义。
- **数据污染与 RLVR 2.0**：Sebastian 仅用 50 步 RLVR 就把 Qwen 3 基座的 MATH-500 准确率从 15% 拉到 50%，印证 RL 是在“解锁”而非灌输知识；但 Nathan 提醒，多篇论文指出 Qwen 基座存在数学题污染嫌疑，唯一公正评测只能靠模型发布后的新榜单。2026 年前沿正从只看结果的 RLVR 1.0，迈向**过程奖励模型（PRM）、价值函数与基于评分细则（Rubrics / LLM-as-a-judge）的科学开放题**。

> “RLHF 从未出现过‘对数增加算力、性能线性提升’的缩放定律，它的经典论文讨论的反而是奖励模型过优化；而 RLVR 让你可以把最优实验再放大 10 倍并持续收获涨分——这正是定义整个时代的分野。”
> —— Nathan Lambert（[01:56:22](https://www.youtube.com/watch?v=EV7WhVT270Q&t=6982s)）

## 底层架构仍在 GPT-2 谱系内，中美开闭源进入“轮流领跑”格局

剥去营销噪音，过去七年底层架构变化其实极小。Sebastian 直言：**前沿 SOTA 模型仍是 2019 年 GPT-2 确立的纯解码器自回归 Transformer**。他总能从 1.24 亿参数的 GPT-2 代码出发，叠加 **MoE（混合专家）**、**GQA**、**MLA（多头潜在注意力）**、**滑动窗口**与 RMSNorm 等增量微调，拼出 DeepSeek-V3、OLMo 3 或 gpt-oss-120b[^3]。2025 年底的架构演进主要瞄准压缩 KV Cache 显存（如 DeepSeek-V3.2 的轻量稀疏索引器、Qwen3-Next 的门控 DeltaNet 与 Nemotron 3 的注意力/Mamba 混搭）；底层系统则靠 FP8/FP4 将单卡吞吐从每秒 10K token 提至 13K。

正因算法高度透明、研究员频繁跨厂流动，两位嘉宾一致认为 **2026 年不会出现“赢家通吃”，而是持续的交替蛙跳（Leapfrogging）**——永远是最新发布的模型略胜一筹。真正决定分化的是硬件成本结构、组织聚焦度与开源协议：

| 阵营与代表模型 | 核心优势与机制 | 现实约束与短板 | 2026 年关键变量 |
| :--- | :--- | :--- | :--- |
| **美国闭源旗舰**<br>Claude Opus 4.5 / GPT-5.2 / Gemini 3 / Grok 4 Heavy | 边际智能最高；云端工具深整合；Google 坐拥免英伟达溢价的自研 TPU | 推理算力昂贵；OpenAI 节奏偏乱；私有定制门槛高 | Gemini 凭全栈规模逼近 ChatGPT；Anthropic 借 Claude Code 稳守代码与企业端 |
| **中国开源 MoE 群雄**<br>DeepSeek V3.2 / Qwen 3 / Kimi K2 Thinking / GLM / MiniMax | 宽松无附加条款协议；大型稀疏 MoE 紧逼闭源；技术报告透明 | 欧美企业因安全顾虑不愿直连中国 API；部分托管延迟偏高 | DeepSeek 光环被群雄分流；MiniMax 与 Z.ai 启动 IPO，争夺海外开发者心智 |
| **欧美开源反攻阵营**<br>OLMo 3 / gpt-oss-120b / Mistral Large 3 / Nemotron 3 | AI2 坚持数据代码全透明；gpt-oss 原生强化工具调用；补齐大型 MoE | 此前偏重小尺寸模型；Llama 4 因刷榜与内耗触发“RIP LLaMA” | ATOM 倡议、NSF 1 亿美元资助与 Reflection AI 20 亿美元融资能否重建本土生态 |

<figure>
![2026 模型格局：美国闭源旗舰、中国开源 MoE 与欧美全开源阵营象限图](assets/fig-2.svg)
<figcaption>图 2：2026 年大模型竞争象限。闭源旗舰领跑边际智能与云端工具集成，中国开源 MoE 以 0.5–1 代追赶窗口和宽松协议重塑全球开发者生态。</figcaption>
</figure>

中国公司之所以坚定开源且放弃像 Llama 那样设置用户数上限，源于极度务实的现实判断：**美国企业不愿把数据发给中国云端 API，却乐于在本地机房或 Perplexity、OpenRouter 等美国托管平台上跑中国开源权重**。眼看 2025 年 7 月已有四五款 DeepSeek 级中国开源旗舰而美国交白卷，Nathan 发起 **ATOM 项目（American Truly Open Models）**；AI2 拿下 NSF 史上最大的四年 1 亿美元计算机科学资助，OpenAI 亦借 gpt-oss-120b “用用户的 GPU 换取分发”，推动欧美开源阵营在 2026 年初展开反攻[^4]。

## 软件工程率先进入“飞轮自举”，但通往 AGI 仍横亘三道硬瓶颈

2025 年底至 2026 年初体感最剧烈的跃迁，是 **Coding Agent 从辅助补全跃升为生产主力**。Lex 如今一半用 Cursor、一半用 Claude Code 练习“用英语宏观编程”；Anthropic 内部已在用 Claude Code 开发 Claude Code；Cursor 更披露其基于中国开源 MoE 微调的 Composer 模型**每 90 分钟根据用户反馈更新一次权重**[^5]。一项覆盖 791 名十年以上经验开发者的调研显示，过半受访者上线代码中的 AI 占比已超 50%，**资深工程师交付 AI 代码的比例远高于初级工程师**，约 80% 认为工作更愉快。但 Sebastian 随即抛出隐忧：专家之所以用得好，是因为具备审查与架构判断力；如果年轻人跳过排错与推导，未来谁来成长为专家？

> “资深工程师用 AI 交付的代码反而比初级工程师更多，因为专家知道怎么审代码、何时能信任它。未来社会面临一个尖锐难题：如果你从未亲自挣扎过，你该如何成为一名专家？”
> —— Sebastian Raschka（[01:35:33](https://www.youtube.com/watch?v=EV7WhVT270Q&t=5733s)）

谈及 **AGI 时间表**，两人异常冷静。《AI 2027》报告原本预测“超人程序员”与“超人 AI 研究员”将在 2027–2028 年爆发，如今已将均值推迟至 2031 年。Nathan 认为 AI 能力天生呈**锯齿状（Jagged）**：它在前端和单元测试沙盒里接近超人，却在缺少公开语料的大规模分布式训练调试与社会化科研协作上频频受挫。他判断，**资本砸出下一个 1,000 亿美元的速度将远快于“全自动 AI 研究员”诞生**；“单一云端超级大脑”的旧式 AGI 梦想正在退场，取而代之的是面向湿实验室、Lean 数学证明（如 Harmonic）与行业私有数据的专职模型与多 Agent 协作网络。

<figure>
![软件飞轮与开放世界三道硬瓶颈的分化结构图](assets/fig-3.svg)
<figcaption>图 3：AI 能力的锯齿状分化。软件代码域凭借可验证沙盒形成高频试错飞轮，而算力能源、持续学习与实体安全构成通往通用智能的三道硬瓶颈。</figcaption>
</figure>

代码之外，三道硬瓶颈横亘在前：
1. **千兆瓦算力与能源周期**：2026 年上线的 Blackwell 千兆瓦集群（xAI 计划年内由 1 GW 冲向 2 GW）早在两三年前便签下电力合同，十万卡级运行更面临常态化单卡故障与容错难题。
2. **持续学习与长程记忆成本**：为单个用户在线更新权重在当前算力下完全不可行，LoRA 亦逃不过“学得多忘得多”的灾难性遗忘权衡；业界只能依赖百万至五百万 token 上下文、RL 自主上下文压缩（Compaction）与递归拆解（Recursive Language Models）迂回推进。
3. **桌面操控与实体安全**：2025 年的通用屏幕操控（Operator、Claude Computer Use）整体仍不成熟；家用机器人更在亿万次真实交互中面临**近乎零容错**的物理安全红线，因此 Nathan 强烈看空家用通用学习机器人，转而看好自动驾驶与亚马逊“机器人优先”仓储自动化[^6]。

## 芯片护城河、商业变现与 996 代价：AI 狂奔背后的现实底账

芯片端，NVIDIA 的壁垒不只是硬件，更是**近二十年沉淀的 CUDA 生态与量产确定性**。面对推理占比攀升，NVIDIA 在 Vera Rubin 架构推出少 HBM、专攻预填充（Prefill）的芯片压低单 FLOP 成本，并以约 200 亿美元估值涉足 Groq 推理赛道。Nathan 点破规律：**只要算法仍在剧烈演变，NVIDIA 的灵活性就无可替代；唯有范式停滞，Google TPU 与定制 ASIC 才真正迎来反超窗口。**

商业端，当今的廉价体验背后是巨额补贴。重度推理工作流可能在 2026 年催生 **2,000 美元/月**的专业订阅，而免费层的广告化只是“谁先承受声誉冲击”的时间问题——手握现成广告供给的 Google 最具优势。同时，行业并购加速（Scale AI 估值近 300 亿美元、Manus 成立 8 个月即以 20 亿美元退出），但大厂规避反垄断的“技术授权挖高管”模式正破坏硅谷普通工程师靠期权分享红利的创业契约。

繁华之下，人的代价同样尖锐：**源自中国的 996（每周 72 小时以上）已成硅谷实验室常态**，旧金山弥漫着“最后半年错过便跌入永久底层”的焦虑泡沫；Anthropic 因盗版种子书背上 15 亿美元版权赔款；RLHF 则在磨平人类写作的锋芒“声音”。面对日益泛滥的 AI 垃圾内容（AI Slop），三位对谈者给出共同解药：**刻意保留不依赖 AI 的离线“挣扎时间”**，把 AI 当作放大主体性（Agency）的工具，而非交出方向盘的替代品。

## 节目里还聊到

- **文本扩散模型（Text Diffusion）的细分红利**：Google 推出 Gemini Diffusion，代码初创公司开始用并行去噪高速生成大段 Diff 以减少等待流失；但因难以在中途调用外部工具，短期只会充当低价快模型（[02:28:46](https://www.youtube.com/watch?v=EV7WhVT270Q&t=8926s)）。
- **新手与无算力学者的破局法**：Sebastian 建议单卡手写 GPT-2 并加载 OLMo 3 官方权重反向校验；Nathan 建议高校学生切入“前沿评测基准设计”与“性格训练（Character Training）”，只要评测被大厂写入发布博客便能撬动职业跃升（[01:58:11](https://www.youtube.com/watch?v=EV7WhVT270Q&t=7091s)）。
- **曼哈顿计划迷思与百年后的信任溢价**：两人均不认为中美会在未来两三年把 AI 收编为军工机密，因为百万至上亿美元级训练知识已无法封堵；百年之后历史或许只记住“计算”与“深度学习”，而在合成内容泛滥时代，**硬件端“人类原生水印”与线下实体连接的溢价将空前高涨**（[03:58:25](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14305s)）。

---

*来源：Lex Fridman Podcast #490《State of AI in 2026: LLMs, Coding, Scaling Laws, China, Agents, GPUs, AGI》（2026-01-31），结合官方逐字稿核校整理。*

[^1]: 缩放定律在 13 个数量级上仍成立及预训练与部署成本对比，见 [00:48:05](https://www.youtube.com/watch?v=EV7WhVT270Q&t=2885s)–[00:55:53](https://www.youtube.com/watch?v=EV7WhVT270Q&t=3353s)。
[^2]: 预训练固定成本与推理扩展按次计费的经济账权衡，见 [01:02:08](https://www.youtube.com/watch?v=EV7WhVT270Q&t=3728s)–[01:04:12](https://www.youtube.com/watch?v=EV7WhVT270Q&t=3852s)。
[^3]: GPT-2 到 MoE、MLA、GQA、滑动窗口及 FP8/FP4 系统优化的演进，见 [00:37:21](https://www.youtube.com/watch?v=EV7WhVT270Q&t=2241s)–[00:48:05](https://www.youtube.com/watch?v=EV7WhVT270Q&t=2885s)。
[^4]: 中美开源对比、Llama 4 复盘、ATOM 倡议与 NSF 1 亿美元资助，见 [00:28:29](https://www.youtube.com/watch?v=EV7WhVT270Q&t=1709s)–[00:37:14](https://www.youtube.com/watch?v=EV7WhVT270Q&t=2234s) 及 [03:43:27](https://www.youtube.com/watch?v=EV7WhVT270Q&t=13407s)–[03:53:35](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14015s)。
[^5]: Claude Code、Cursor Composer 每 90 分钟更新权重及 791 名开发者调研，见 [00:21:38](https://www.youtube.com/watch?v=EV7WhVT270Q&t=1298s)、[01:30:43](https://www.youtube.com/watch?v=EV7WhVT270Q&t=5443s) 及 [03:39:02](https://www.youtube.com/watch?v=EV7WhVT270Q&t=13142s)。
[^6]: 持续学习、长上下文、家用机器人安全红线与《AI 2027》推迟至 2031 年，见 [02:38:44](https://www.youtube.com/watch?v=EV7WhVT270Q&t=9524s)–[03:06:47](https://www.youtube.com/watch?v=EV7WhVT270Q&t=11207s)。
