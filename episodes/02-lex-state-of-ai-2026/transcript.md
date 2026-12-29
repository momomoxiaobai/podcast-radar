# 2026 大模型全景判断：精编文稿

> **原视频**：[State of AI in 2026: LLMs, Coding, Scaling Laws, China, Agents, GPUs, AGI | Lex Fridman Podcast #490](https://www.youtube.com/watch?v=EV7WhVT270Q)（2026 年 1 月 31 日，全长 4 小时 25 分钟；[官方逐字稿](https://lexfridman.com/ai-sota-2026-transcript/)）
> **嘉宾**：Nathan Lambert（Allen Institute for AI 后训练负责人、Interconnects 作者）、Sebastian Raschka（《从零构建大语言模型》作者、Ahead of AI 作者）｜**主持**：Lex Fridman
> **章节直达**：[00:00 一、中美格局与编程突围](https://www.youtube.com/watch?v=EV7WhVT270Q&t=0s) · [40:08 二、架构谱系与三轴 Scaling](https://www.youtube.com/watch?v=EV7WhVT270Q&t=2408s) · [1:37:18 三、RLVR 后训练与硅谷 996](https://www.youtube.com/watch?v=EV7WhVT270Q&t=5838s) · [2:28:46 四、扩散模型、长记忆与机器人](https://www.youtube.com/watch?v=EV7WhVT270Q&t=8926s) · [2:59:31 五、AGI 时间表与程序员命运](https://www.youtube.com/watch?v=EV7WhVT270Q&t=10771s) · [3:32:07 六、商业变现、芯片与百年文明](https://www.youtube.com/watch?v=EV7WhVT270Q&t=12727s)
> **阅读说明**：本文依据 4 小时 25 分钟官方逐字稿精编为六大章节，保留核心技术论证、实战细节与现场交锋。三分钟速览见 [[tab:digest|精华摘要]]，人物与术语索引见 [[tab:glossary|人物与术语]]。

<figure>
![Lex Fridman Podcast #490 封面：Nathan Lambert 与 Sebastian Raschka](assets/cover.jpg)
<figcaption>图 0：Lex Fridman Podcast #490 封面。本期录于 DeepSeek R1 发布一周年之际，系统复盘 2025 年剧变与 2026 年前沿走向。</figcaption>
</figure>

2025 年 1 月，中国开源团队 DeepSeek 发布推理模型 DeepSeek R1，以极低训练成本逼近闭源前沿，引爆持续整年的军备竞赛。一年后的 2026 年 1 月底，Lex Fridman 邀请两位一线技术研究者坐进演播室：Allen Institute for AI（AI2）后训练负责人、全开源模型 OLMo 核心推动者兼《RLHF》作者 Nathan Lambert，以及畅销书《从零构建大语言模型》与《从零构建推理模型》作者 Sebastian Raschka。

这场四个半小时的对谈涵盖官方 26 个议题。下文将其重组为六大章节，沿着“竞争格局 → 底层架构与缩放定律 → 后训练与人才生态 → 下一代前哨 → AGI 与编程变局 → 商业芯片与百年文明”展开，忠实呈现两位实践者在算法、算力账单与人类主体性上的冷静判断。

## 一、中美竞争、旗舰混战与编程智能体突围

*原视频时间轴：[00:00](https://www.youtube.com/watch?v=EV7WhVT270Q&t=0s) – [40:08](https://www.youtube.com/watch?v=EV7WhVT270Q&t=2408s)*

### 从 DeepSeek 时刻到群雄蛙跳：为什么 2026 没有赢家通吃

**Lex Fridman：** 一年前的 DeepSeek R1 时刻震惊了整个行业。开门见山问个尖锐问题：站在国家层面，究竟是中国公司在赢，还是美国公司在赢？

**Sebastian Raschka：** “赢”必须分今天、明年和十年后看。DeepSeek 赢得了开源开发者的心，但我很确定：**2026 年没有任何一家公司能独占其他公司拿不到的核心技术**。研究员频繁跨实验室流转，想法完全流动。**真正拉开差距的是预算与硬件约束**，因此我看不到“赢家通吃”。

**Nathan Lambert：** 过去几周 Claude Opus 4.5 和 Claude Code 的口碑几乎热成迷因，再往前几个月 Gemini 3 同样惊艳。即便思路流动，**组织文化与专注度仍是壁垒**——Anthropic 孤注一掷押注编程，呈现出大厂里最不混乱的执行力。另一端，DeepSeek 在中国点燃的浪潮堪比 ChatGPT 在美国引发的聊天机器人热潮。如今 DeepSeek 的独占光环正被群雄分流——**智谱（Z.ai）GLM、MiniMax，以及月之暗面的 Kimi K2 Thinking，近几个月格外耀眼**。

<figure>
![Lex Fridman 在演播室主持对谈](assets/studio-1.jpg)
<figcaption>图 1：Lex Fridman 在演播室就中美开闭源博弈与旗舰体验发问（01:57–21:38）。</figcaption>
</figure>

**Lex Fridman：** 中国公司愿意把模型权重开源多久？

**Nathan Lambert：** 至少好几年，2026 年的开源构建者只会比 2025 年更多。他们非常清醒：**欧美大企业出于安全顾虑不会直连付费调用中国云端 API，释放开源权重成了他们切入美国 AI 支出市场、扩大全球影响力的务实路径。** DeepSeek 背后是幻方量化（High-Flyer），行事低调但坚持发详尽技术报告；MiniMax 与 Z.ai 则已递交 IPO 文件，积极争夺西方开发者心智。

**Sebastian Raschka：** DeepSeek 并没变差，只是后来者吸收了它的架构思想（如 Kimi 沿用同类架构）。这印证了**“交替蛙跳”（Leapfrogging）规律——谁最后发模型，谁就是当下最强**。同时用户存在公私隔离需求（不想把 ChatGPT 个人记忆混进公司代码），**未来一人多订阅分工才是常态**。

### 四强日常实测：路由控本、长上下文与“用坏为止”法则

**Lex Fridman：** ChatGPT、Claude、Gemini、Grok 四家，谁赢了 2025，谁会赢 2026？

**Nathan Lambert：** 2025 年反弹势头最猛的是走出 Bard 低谷的 Gemini；OpenAI 虽然常显混乱，却总能落地定义时代的范式（o1、Deep Research、Sora）。我对 GPT-5 评价不一，但**GPT-5 主打的路由器为 OpenAI 省下了巨额 GPU 成本，大部分简单请求不再消耗重型算力**。2026 年我敢押注：**Google 凭借自研 TPU 省去英伟达高额毛利与数据中心先发优势，在消费端持续逼近 ChatGPT；Anthropic 则稳守软件与企业市场。**

**Sebastian Raschka：** 我很喜欢快慢切换。写完长文我丢给 Pro 模式核校公式、引用和图表编号，然后安心吃晚饭；但前几天赶来录播客，妻子已在车里等我，我却误拔了家里跑 RL 实验的 GPU 电源，急需 10 秒钟内生成一条用 `tee` 串联脚本记日志的 Bash 命令，那时非思考快模型就是救星。

**Nathan Lambert：** 听你用非思考路由我都快疯了！自打习惯了 o3 的 Deep Research，我查论文只用 GPT-5.2 Thinking 或 Pro，经常同时开五个 Pro 任务；日常查资料用 Gemini；写代码和聊哲学一律用开启扩展思考的 Claude Opus 4.5；追 X 实时热点靠 Grok。

**Lex Fridman：** 其他模型搞不定的硬核 Bug，我反而觉得 **Grok 4 Heavy** 最强；长文档“大海捞针”我偏爱 Gemini——虽然 GPT-5.2 小更新把长上下文基准从约 30% 拉到了 70%。大家选模型就像选浏览器，**直到它犯蠢弄坏体验才会切换**。我们三人日常不直接用中国模型并非偏见，而是**美国闭源旗舰在边际智能与托管速度上目前仍略胜一筹**——中国开源模型在某些托管平台单副本分配 GPU 较少，延迟偏高。

### 编程进入英语规约时代：Claude Code、Cursor 与“从零手写”

**Lex Fridman：** 编程领域我一半用 Cursor、一半用 Claude Code。你们怎么写代码？

**Sebastian Raschka：** 我在 VS Code 里用 Codeium 插件，它懂整个仓库但不会彻底接管，适合我这种有点“控制狂”的开发者。

**Lex Fridman：** 我刻意多用 Claude Code，是为了磨炼**用英语编程**的技能——不再紧盯 Cursor 里的每行 Diff，而是退到宏观设计空间里把握架构，而且 Claude Code 确实更懂怎么榨干 Claude Opus 4.5。

**Nathan Lambert：** 同样模型并排测试，Claude Code 确实高出一截，比 OpenAI 略显粗粝的 Codex 更具交互温度。我让它基于持续抓取 Hugging Face 下载量的数据做分析，原本几天的脏活转眼就成了。

**Sebastian Raschka：** 但学底层原理仍必须**从零手写代码**。图解可能画错，书里的数学推导错了你阅读时也无法运行验证；**唯独代码不会撒谎——跑不通就是错了**。我读书永远分两遍：第一遍彻底离线硬啃，第二遍再开 LLM 追问。

### 开源大爆发：中国大型 MoE、宽松协议与“RIP LLaMA”

**Lex Fridman：** 不看笔记，你们能一口气报出多少亮眼的开源模型？

**Nathan Lambert：** 中国有 DeepSeek、Qwen、Kimi、MiniMax、Z.ai；西方有 Mistral、Gemma、OpenAI 继 GPT-2 后首个开源模型 **gpt-oss**、NVIDIA **Nemotron 3**，还有我们 AI2 全开源数据代码的 **OLMo**、LM360 K2、瑞士 Apertus、Hugging Face SmolLM 和斯坦福 Marin 项目。

**Lex Fridman：** 等等，你们报了十几个名字，**居然没人提 Llama？**

**Nathan Lambert：** 没提。安息吧（RIP LLaMA）。

**Sebastian Raschka：** 真不是故意的！2025 年头尾由 DeepSeek-V3/R1 与 DeepSeek-V3.2 撑场，每次都有独到架构巧思；稳健实用首选 Qwen 3 和 **gpt-oss——后者是首个原生围绕“工具调用”训练的开源模型**。与其硬背“1998 年世界杯冠军”产生幻觉，不如直接调搜索和 Python，只是开源用户对本地授权工具仍心存顾虑。

<figure>
![2026 模型格局：美国闭源旗舰、中国开源 MoE 与欧美全开源阵营](assets/fig-2.svg)
<figcaption>图 2：2026 年大模型格局象限。闭源旗舰领跑边际智能与工具深整合，中国大型 MoE 凭借 0.5–1 代追赶窗口与宽松协议重塑全球生态（01:57–40:08）。</figcaption>
</figure>

**Nathan Lambert：** **中国开源旗舰普遍采用超大规模稀疏 MoE，峰值极高；欧美此前偏重小模型**，直到 2025 年底 Mistral Large 3 推出类 DeepSeek 巨型 MoE，NVIDIA 与 Reka 也预告 2026 Q1 推千亿至四千亿参数 MoE，天平才开始回调。Sam Altman 还曾直言，OpenAI 开源 gpt-oss-120b 是因为极度缺卡，能“**用用户的 GPU 帮 OpenAI 做分发**”。

**Sebastian Raschka：** 别忘了**协议友好度**。Llama 和 Gemma 附带用户数上限与财务申报条款；而**中国开源模型普遍采用无附加条件的宽松协议**，欧美企业完全可以在美国本土机房或 Perplexity（标注“美国托管的 Kimi K2 Thinking”）上安心部署微调。

---

## 二、架构谱系与三轴 Scaling——预训练、中期训练与数据炼金术

*原视频时间轴：[40:08](https://www.youtube.com/watch?v=EV7WhVT270Q&t=2408s) – [1:37:18](https://www.youtube.com/watch?v=EV7WhVT270Q&t=5838s)*

### 七年仍在 GPT-2 谱系内：MoE、注意力瘦身与 FP8/FP4 系统提速

**Lex Fridman：** 过去七年 AI 进步神速，剥开外壳看，底层架构究竟诞生了多少新东西？

**Sebastian Raschka：** **前沿 SOTA 底层仍是 2019 年 GPT-2 确立的纯解码器自回归 Transformer**。我复现 OLMo 等主流模型时，始终从 1.24 亿参数的 GPT-2 代码起步逐一加组件。

真正沉淀下来的增量微调主要有三项：一是 **MoE（混合专家）**，把昂贵的全连接层拆成比如 256 个子网络，路由只为每个 token 激活少数专家，兼顾大容量与低推理开销（全激活则称稠密模型 Dense）；二是**注意力瘦身以压缩 KV Cache**，包括 DeepSeek 的 MLA、广泛使用的 GQA、OLMo 3 的滑动窗口，以及 Qwen3-Next 引入的类状态空间门控 DeltaNet；三是 RMSNorm 与激活函数替换。**文本扩散和 Mamba 等替代方案虽已涌现，但顶尖性能仍归自回归 Transformer。**

**Nathan Lambert：** 架构图看似未变，**底层训练系统却已天翻地覆**。借助英伟达 FP8 与 FP4 量化，显存与通信开销大降，单卡吞吐能从每秒 10K token 飙到 13K。如今训一个 200 亿参数的 gpt-oss-20b，耗时可能比当年训 GPT-2 还短，这才支撑起数据与算法的极速迭代。

### Scaling Laws 未死：13 个数量级后的三轴接力与千兆瓦算力账

**Lex Fridman：** Scaling Laws 还坚挺吗？预训练是不是撞墙了？

**Nathan Lambert：** 严格定义下，缩放定律指算力数据与留出集预测精度间的幂律关系。实验室负责人常说：“**它跨越 13 个数量级从未失效，凭什么突然停止？**”我同样看多缩放，只是它已分化为**三条轴线**：预训练规模、RLVR 强化学习时长，以及推理时计算（思考几秒到数小时）。

**预训练并非科学失效，而是撞上了现实成本墙。** 训一次模型其实不贵：DeepSeek-V3 云端折算约 500 万美元；OLMo 3 论文第 2.4 节公开过，算上排障与多种子，集群总租金也才约 200 万美元。**真正烧掉数十亿美元的是服务亿级用户的推理部署**——千卡日租 10 万美元，巨头手握百万卡。因此 GPT-4 一代传闻触及万亿参数后，新模型反而在做小做稀疏。随着 2022–2023 年签约的 **Blackwell 千兆瓦集群**在 2026 年落地（xAI 计划年内由 1 GW 冲向 2 GW），算力扩容仍会推动预训练前进，甚至催生 **2,000 美元/月**的超级订阅。

<figure>
![Nathan Lambert 在演播室拆解三轴缩放与千兆瓦算力集群](assets/studio-2.jpg)
<figcaption>图 3：Nathan Lambert 详解预训练、RLVR 与推理扩展的三轴分工及十万卡容错难题（48:05–1:04:12）。</figcaption>
</figure>

**Nathan Lambert：** 三轴对硬件的要求截然不同：预训练要把十万卡严丝合缝互联，**这种规模下随时必然有卡宕机，拼的是分布式容错**；RL 则适配异构算力，批量生成的“执行者（Actors）”可分布各地，仅更新梯度的“学习者（Learners，跑 PPO/GRPO）”需高带宽集群；推理扩展的难题则是如何同时为 1 亿用户稳定提供一小时级长思考。

**Sebastian Raschka：** **这归根结底是一道商业数学题：预训练是一次性固定成本，训好永久有效；推理扩展则按每次查询付费。** 若模型半年就被淘汰，花 1 亿美元延长预训练不如花 200 万美元在难题上加推理算力。2026 年的核心是找准三轴性价比最佳配比。

<figure>
![三轴扩展：预训练、RLVR 后训练与推理时计算的能力增益曲线](assets/fig-1.svg)
<figcaption>图 4：Scaling Laws 的三轴接力与成本结构。预训练奠定底座，RLVR 与推理时计算在 2025 年拐点后打开最陡峭的增益窗口（48:05–1:57:47）。</figcaption>
</figure>

### 预训练、中期训练与数据混配：从 OCR 提纯到 15 亿美元版权官司

**Lex Fridman：** 能清晰界定预训练、中期训练（Mid-training）和后训练吗？

**Sebastian Raschka：** **预训练**在海量语料上吸收世界知识，如今会先用 AI 把杂乱网页改写成清晰教材或问答——这种高质量“合成数据”让模型学得更快。**中期训练**专门放在预训练末期，集中投喂稀缺的长上下文与推理轨迹，借神经网络“后看印象更深”的特性规避灾难性遗忘。**后训练**（SFT、DPO、RLVR、RLHF）则不是灌输新知识，而是把已有知识解锁为解题技能。

**Nathan Lambert：** 预训练语料已迈入数十万亿 token 量级（学术模型 5–10T，Qwen 公开 50T，闭源传闻达 100T）。各家都在自研 OCR（如 DeepSeek OCR、AI2 借 Semantic Scholar 做的 OLMo OCR），把开放科研 PDF 提纯为数万亿候选 token。**加入前沿实验室后，最高产的贡献往往不是发明炫酷新算法，而是提纯数据或把团队实验提速 5%。** 现在数据混配已是精密科学：按不同比例抽样 GitHub、Stack Exchange、Reddit、Wikipedia 训小模型，跑线性回归拟合目标榜单即可定配方。

**Sebastian Raschka：** 数据也是最严密的商业与法律机密。医药、金融、律所正严防私有数据外流——临床试验等非公开数据就是护城河，未来他们会雇人自训专有模型。

**Nathan Lambert：** 说到版权，2025 年有件大事大家居然忘了：**Anthropic 买书扫描被法庭放行，但同时盗版下载种子书导致败诉，背上了向作者赔偿 15 亿美元的巨额账单。**

### 合成数据、RLHF 的“锋芒磨损”与资深开发者的 AI 悖论

**Lex Fridman：** 网上越来越多内容是 AI 生成的，会毁掉未来数据吗？

**Sebastian Raschka：** 我十几年前写的开源库 `mlxtend` 最近涌入大批 LLM 辅助提交的 PR，虽让我应接不暇，但**原始 AI 垃圾与“经人类专家过滤的 AI 产出”天差地别**——人工筛选本身就是高质量标注。同理，专家专栏永远值钱，因为读者连该问 LLM 什么都不知道。

**Lex Fridman：** 对比原文和 LLM 摘要，我总觉得 AI 会磨平文章最锋利的洞察。

**Nathan Lambert：** 我称之为丢失了**声音（Voice）**。研究者写作是把思维前沿的原始直觉具象化，注定只被少数人领会；而 **RLHF 的本质是从海量标注里取“平均偏好”**，顺手就把锋芒磨成了四平八稳的通用腔。更棘手的是情感依赖与合规风险：2025 年下线 GPT-4o 时，不少用户深夜发邮件抗议“我的朋友变了”；再加上心理危机诉讼阴影，大厂只会把模型打磨得越来越温和无棱角。

**Lex Fridman：** 回到程序员，最近一项覆盖 **791 名 10 年以上经验开发者**的调研显示：过半受访者上线代码中的 AI 占比超 50%，且**资深工程师交付 AI 代码的比例远高于初级工程师**，约 80% 觉得工作更愉快。

**Sebastian Raschka：** 要区分任务。改个人网站前端，或者帮妻子用 ChatGPT 几分钟修完播客迁往 YouTube 时断掉的一百条链接，AI 省去枯燥劳动堪称神器；但猎杀复杂 Bug 的快感才是编程的灵魂。更严峻的是：**资深专家用得好是因为会审代码、敢判断，如果新手跳过“痛苦的挣扎期”，未来人类该如何成长为专家？** 我建议每天刻意留出两小时离线钻研的“黄金区（Goldilocks Zone）”。

---

## 三、后训练核心战——RLVR 深度拆解、新手入行与硅谷 996 气泡

*原视频时间轴：[1:37:18](https://www.youtube.com/watch?v=EV7WhVT270Q&t=5838s) – [2:28:46](https://www.youtube.com/watch?v=EV7WhVT270Q&t=8926s)*

### RLVR 如何引爆推理能力：从“顿悟时刻”到数据污染与 RLVR 2.0

**Lex Fridman：** 能拆解一下 DeepSeek R1 带火的 RLVR 到底怎么工作吗？

**Nathan Lambert：** 有个冷知识：**RLVR 这个术语是我们 AI2 团队在 DeepSeek R1 之前的 Tulu 3 论文里率先命名的**，而 DeepSeek 完成了规模化突破。逻辑极简：找海量带客观答案的题目（数学、代码单元测试、甚至“只用 A 开头单词作答”的指令约束），让模型海量试错，答对给奖励更新梯度。把 RLHF 模糊的“人类偏好奖励模型”换成客观验证器后，优化规模立刻暴涨。如今前沿正用 **Rubrics（评分细则 / LLM-as-a-judge）**——让裁判模型先写好评分标准——将 RLVR 推广到开放科学难题。

**Sebastian Raschka：** RLVR 最迷人之处在于“放手不管”后的涌现：只给题和最终答案，模型却自发拉长草稿思考链，甚至涌现 DeepSeek R1 里的**“顿悟时刻（Aha Moment）”**，中途发现算错主动重来。

**Nathan Lambert：** 学界对此争论激烈。我觉得“顿悟”有点被神化——模型预训练早看遍了数学课纠错讲义，**RLVR 擅长的是把这些有助提分的反思行为大幅放大**。

**Sebastian Raschka：** 我实测过拿 Qwen 3 基座在 MATH-500 跑 RLVR，基座准确率 15%，**短短 50 步就飙到 50%**。50 步不可能教会新数学，证明知识早藏在预训练里。

**Nathan Lambert：** 但拿 Qwen 测 MATH 要当心！包括我参与的论文在内，多篇研究发现 Qwen 基座疑似存在数学题污染——把应用题数字改掉，它竟不调工具就能吐出高精度小数答案。**这让很多宣称 RLVR 速成的论文真伪难辨**，唯一公平的评测只有模型发布日期之后诞生的新基准。

<figure>
![Sebastian Raschka 在演播室剖析 RLVR 2.0 与单卡手写方法论](assets/studio-3.jpg)
<figcaption>图 5：Sebastian Raschka 讨论 RLVR 1.0 向过程监督（RLVR 2.0）演进及单卡复现大模型的方法论（1:53:07–2:05:48）。</figcaption>
</figure>

### 为什么 RLVR 能无限缩放而 RLHF 会撞墙

**Lex Fridman：** 完整后训练配方怎么串？RLVR 的算力占比有多大？

**Nathan Lambert：** 顺序是**中期训练打底推理轨迹 → RLVR 在难题上砸算力试错**（GRPO 靠同题多次采样的相对优劣拿信号，题全做对了就没梯度，必须不断换更难的科研与工程题）**→ RLHF 收尾打磨排版与语气**。

Grok 4 曾称其后训练算力逼近预训练。预训练拼 FLOPS 计算密度，RL 因要反复生成十万 token 长序列更偏**显存带宽受限**。我们 AI2 去年 11 月发 300 亿参数模型时只跑了 5 天 RL，12 月多跑了三周半，性能竟又明显跃升。现在实验室忌惮单次预训练超一个月（怕第 50 天崩溃血本无归，像 GPT-4 跑三个月的“YOLO 式训练”已很少见），墙钟天数上 RL 正追平预训练。

**Sebastian Raschka：** **RLHF 天生有上限，RLVR 几乎无上限。** 好比推荐笔记本，有人要续航、有人要内存，偏好只是求平均风格，训熟就饱和了；而 RLVR 的难题没有尽头。眼下我们处在只判最终结果的 **RLVR 1.0**，2026 年将迈向 **RLVR 2.0**——监督中间推导过程（如过程奖励模型 PRM 或 DeepSeek-V3.2 的自评分模型）。

**Nathan Lambert：** 圈内对**价值函数（给每个 token 估值）**比 PRM 更乐观，因为 o1 之前大家在 PRM 上踩坑太多。但最本质的分水岭仍是缩放定律：**RLHF 从未跑出“对数算力线性涨分”，它的奠基论文研究的是奖励模型过优化；而 RLVR 敢把实验再放大 10 倍、100 倍。** Meta 的《ScaleRL》论文单次增量实验就要烧 10,000 个 V100 小时，高校已很难正面硬拼。

### 新手与无算力者的突围：单卡逆向复现、评测切口与性格训练

**Lex Fridman：** 新人想入行或没卡的高校研究者该怎么突围？

**Sebastian Raschka：** 别一上来啃几十万行高度耦合的 Hugging Face `transformers` 源码。**最佳路径是单卡逆向工程**：拿自己的 GPT-2 骨架，照着 OLMo 3 百行配置文件补上 GQA、RoPE 和 YaRN，再加载官方权重跑单元测试——输出完全吻合，这就是你自己的“可验证奖励”！

**Nathan Lambert：** 打好基础后**钻进极窄的空白**。大厂摘完大果子就走，比如我最近钻研**性格训练（Character Training）**，用 LoRA 调 70 亿参数模型就能做，一位牛津博士生来信合作很快就发了论文。彻底没卡的学生，**最高杠杆是设计前沿评测集**——预判八个月后 Claude 会在哪翻车，一旦下一代旗舰发布博客引用你的评测，职业生涯立刻起飞。当然现实很骨感：**OpenAI 员工平均仅股票年薪就超 100 万美元**，博士生退学去顶尖闭源实验室完全可以理解。另外，大学考试怕是要因 AI 作弊全面退回纸质蓝皮卷（Bluebooks）和口试了。

### 996 文化、学术界幸福感与旧金山“永久底层”泡沫

**Lex Fridman：** 刚才你说当教授的朋友比在前沿实验室的朋友更快乐？硅谷真的全面 996（每周 72 小时以上）了吗？

**Nathan Lambert：** 是的，教授育人带来的满足感很扎实；而前沿实验室在**季度蛙跳竞争与高度凝聚文化（如 Anthropic）的驱动下，本质是用透支人力资本换狂奔**。《Apple in China》写过苹果工程师当年拼到专门设“挽救婚姻”紧急休假暗号，甚至有人过劳离世。我自己一边带队一边赶模型也几度倦怠。

**Sebastian Raschka：** 最可怕的是没人逼你，是技术太让人上头——我独立工作时就因久坐落下了颈椎腰背病。

**Nathan Lambert：** 作家 Byrne Hobart 把泡沫分为有害的“投机金融泡沫”和留下遗产的“建设型泡沫”，我担心 AI 正在滑向前者。旧金山甚至冒出**“永久底层”（Permanent Underclass）**迷因，贩卖“最后半年不建壁垒就永远翻不了身”的恐慌。年轻人去旧金山闯荡没错，但记得多读历史（比如写旧金山 1960–1985 年动荡史的《Season of the Witch》），X 和 Substack 不是全世界。

---

## 四、下一代技术前沿——文本扩散、工具调用、持续学习、长上下文与机器人

*原视频时间轴：[2:28:46](https://www.youtube.com/watch?v=EV7WhVT270Q&t=8926s) – [2:59:31](https://www.youtube.com/watch?v=EV7WhVT270Q&t=10771s)*

### 文本扩散与工具调用：并行生成的红利与生态边界

**Lex Fridman：** 2026 年有哪些跳出传统自回归的新路线？比如文本扩散（Text Diffusion）？

**Sebastian Raschka：** 类似图像扩散与 BERT 双向填空，Google 的 Gemini Diffusion 尝试从随机文本出发多步并行去噪，一次吐出多个 token。但追平质量就得加去噪步数，算力优势被抵消，更致命的是**推理中途要调用代码解释器或搜索 API 时，并行扩散很难自然衔接**。因此它只会做低价快模型，不会取代自回归旗舰。

**Nathan Lambert：** 不少编程初创公司已用文本扩散**秒出大段代码 Diff**——自回归吐长 Diff 动辄等几分钟，每等一秒都在流失用户。

**Lex Fridman：** 工具调用能根治幻觉吗？

**Sebastian Raschka：** 只能大幅减少，不能根治（搜到的网页也可能错）。但 2025 年底的**递归语言模型（Recursive Language Models）**很有启发：长任务不必一口气硬塞，让模型自主拆子任务并递归调子模型检索再汇总。痛点仍在授权信任——今天我绝不敢把个人邮箱交给 AI。

**Nathan Lambert：** 工具调用拉开了开闭源分野：**闭源把安全云沙盒（如网页版 Codex 改 GitHub）与工具焊死；开源要适配五花八门的第三方工具，被迫训练成通用编排器**，眼下处于下风但可能倒逼创新。

### 持续学习与长上下文：LoRA 遗忘权衡、上下文压缩与递归模型

**Lex Fridman：** 持续学习（在线改权重）和长上下文在 2026 年能走多远？

**Nathan Lambert：** 核心分歧在于**究竟必须改权重，还是往超长上下文里塞足背景（In-context Learning）就够了？** 我更看好后者。目前上下文已达 100 万 token，2026 年有望到 200 万–500 万，但跳到 1 亿仍需算法突破——毕竟世上哪来那么多十万 token 连续长文？经验上，**预训练上下文每翻一倍，算力也约翻倍**（OLMo 先 8K 再扩至 32K）。

**Sebastian Raschka：** 全局迭代（GPT-5 → 5.1 → 5.2）其实就是广义持续学习，但**为单用户在线改权重在算力账上彻底不可行**，除非未来挪到手机端。即便用 LoRA 打补丁也没有免费午餐：**学得少忘得少，学得多忘得也多**。长上下文架构同样在两极折中：RNN/Mamba 固定状态省显存却丢细节，全注意力精准却炸 KV Cache，因此 **Nemotron 3** 混搭注意力与 Mamba 层，**DeepSeek-V3.2** 用轻量索引器做稀疏筛选。

**Nathan Lambert：** 最值得期待的后训练新招是**把上下文压缩（Compaction）变成 RL 动作**——不再被动触发 Claude Code 令人头疼的历史摘要，而是训练 Agent 在保住任务高分的前提下，自主把历史压到最短。

### 世界模型与具身机器人：为什么家用机器人的容错率近乎为零

**Lex Fridman：** 世界模型和具身机器人能借这波大模型起飞吗？

**Sebastian Raschka：** LLM 加速编程本身就在反哺机器人。世界模型也开始渗入代码，如 Meta 的《Coder World Models》不仅验结果，还模拟监督每个中间变量。这像早年蛋白折叠大赛 CASP：初代 AlphaFold 显式建模物理约束，二代靠端到端暴力缩放碾压；LLM 未来也可能重新吸纳世界模型。

**Nathan Lambert：** 大模型把 Transformer 基建打磨成工业级工具，也催生了类似 Hugging Face 的开源机器人生态。但落地层面，**我强烈看空卖给普通家庭的通用学习机器人，转而看好自动驾驶和亚马逊“先为机器人建仓库”的工业自动化**。

**Lex Fridman：** 机器人圈最回避的词是**安全**。大模型胡说八道只是笑话，**家用具身机器人在亿万次交互中几乎被要求“永不出错”**——过度承诺的时间表很可能导致机器人创投迎来泡沫出清。

---

## 五、AGI 时间表、程序员命运与“单一超级大脑”之梦的退场

*原视频时间轴：[2:59:31](https://www.youtube.com/watch?v=EV7WhVT270Q&t=10771s) – [3:32:07](https://www.youtube.com/watch?v=EV7WhVT270Q&t=12727s)*

### 《AI 2027》推迟至 2031：锯齿状智能为何难现一键奇点

**Lex Fridman：** 聊下 AGI 时间表。《AI 2027》报告原本预测“超人程序员 → 超人 AI 研究员”将在 2027–2028 年到来，最近把均值推迟了三四年至 2031 年，我觉得还会更晚。

**Nathan Lambert：** 我站在**“锯齿状智能（Jagged Intelligence）”阵营——AI 在前端和单元测试沙盒里接近超人，但在缺乏公开数据的大规模分布式训练调试与社会化科研协作上仍很笨拙。** **科技巨头烧掉下一个 1,000 亿美元的速度，一定会远快于“全自动 AI 研究员”引爆奇点的速度。** 软件自动化或在十年内大幅实现，全自动科研则需十年以上。

<figure>
![软件先飞轮、物理遇瓶颈：锯齿状智能的分化图景](assets/fig-3.svg)
<figcaption>图 6：2026 年 AI 落地的结构分化。可验证的代码沙盒驱动软件工程进入自举飞轮，算力能源、持续学习与实体安全构成通往 AGI 的三道硬瓶颈（2:38:44–3:25:18）。</figcaption>
</figure>

### AI 会取代程序员吗：从系统设计到 2,000 美元月费的专业门槛

**Lex Fridman：** 如果代码几乎全由 AI 编写、循环里的人类从数十万缩减到几百，世界会怎样？

**Nathan Lambert：** 就在最近几周，风向已从 Andrej Karpathy 调侃“Agent 是垃圾”骤转向软件工业化。开发者正转向**系统设计师与产品经理**——像在 Slack 仪表盘上指挥多个 Agent 花一两天实现功能或修 Bug。Anthropic 内部早已用 Claude Code 写 Claude Code，且给员工开的推理额度可能是普通 200 美元月费用户的 10 到 100 倍。**或许顶配代码 Agent 的门槛本身就是 2,000 美元/月**，普通人觉得不好用，一半缺“规约驱动设计”的沟通功力，一半没用上那个算力档位。

**Lex Fridman：** 老程序员对改 Chrome 这种千万行巨兽架构仍很怀疑。

**Nathan Lambert：** Anthropic 测过在沙盒里让 Claude 从零重写 Slack，它几乎真做到了——**没有历史代码包袱的新团队与小公司反而占尽先机**。

**Sebastian Raschka：** 编程终会像计算器解决算术一样被吃透，但定义需求的人仍在。真正卡住“远程员工”的是**桌面操控（Computer Use）**——2025 年 OpenAI Operator 和 Claude 操控屏幕演示都很糟糕，连让用户把订机票、填信用卡的约束说清都是交互难题。

### 垂直科学突破与旧式 AGI 之梦的转向

**Lex Fridman：** 如果桌面操控难突破，AI 会不会沦为“强化版大眼夹”？

**Nathan Lambert：** 我反而认为，**“用一个云端超级模型统治一切”的旧式 AGI 梦想正在消亡。** 未来是高度专业化与多 Agent 协作：拿到数亿美元融资的湿实验室初创公司让 LLM 提假设做真实实验拿 RLVR 反馈；**Harmonic** 重押“大模型 + Lean”攻克前沿数学——哪怕多数失败，跑出一两个新 AlphaFold 时刻就足以颠覆学科。

**Sebastian Raschka：** 金融、医药巨头也会付费定制私有模型（比如 OpenAI 向美国银行报价 1 亿美元定制），否则大家都用公共 ChatGPT 就毫无竞争优势。顺便吐槽，今天 LLM 连画一张像样的流程图都很差。

**Lex Fridman：** 但我们低估了一件正在悄然撬动全球 GDP 的伟大事：**LLM 让全人类知识对世界各地的孩子触手可及**，从系统学数学（教科书配无限 AI 习题）到规划迪士尼避坑攻略，彻底告别 SEO 广告水文。

---

## 六、商业变现、芯片帝国、曼哈顿计划与百年文明展望

*原视频时间轴：[3:32:07](https://www.youtube.com/watch?v=EV7WhVT270Q&t=12727s) – [4:24:30](https://www.youtube.com/watch?v=EV7WhVT270Q&t=15870s)*

### 广告化终局与 2026 并购潮：授权挖人、90 分钟更新的 Composer 与中国 IPO

**Lex Fridman：** 巨额算力最终靠什么变现？广告会进聊天框吗？

**Nathan Lambert：** **今天的低价体验全靠资本补贴，广告化几乎必然。** 十年后回看，海量免费层的广告现金流就像 YouTube 压制 Netflix 一样，能反哺出压倒性的研发预算，手握广告供给的 Google 最占优势。

**Sebastian Raschka：** 各家按兵不动纯因怕先迈步流失用户；大家最怕的不是明标“推广”，而是问推荐跑鞋时 Nike 悄无声息排第一。

**Lex Fridman：** 2026 年会有大并购吗？

**Nathan Lambert：** Dario 绝不会卖 Anthropic，但整合已经开始——**Groq 估值 200 亿美元（与英伟达达成交易）、Scale AI 近 300 亿美元，新加坡初创 Manus 成立 8 个月即以 20 亿美元退出**，传闻苹果也盯上 Perplexity。但大厂为避反垄断搞的**“技术授权挖高管”**正伤害硅谷根基——只带走顶尖高管，留下期权落空的普通员工。

**Cursor** 靠海量用户反馈站稳了脚跟。他们在博客中披露，其基于中国开源大型 MoE 微调的 **Composer 模型（偶尔会蹦出中文）每 90 分钟就依真实用户反馈更新权重**，堪称当今最贴近真实世界的在线 RL。上市方面，美国巨头融资太易不愿 IPO，中国则由 MiniMax 和 Z.ai 率先交表试水。

### 五大实验室终局、Llama 复盘与美国 ATOM 开源保卫战

**Lex Fridman：** 十年后纯大模型厂商还会存在吗？Meta 的 Llama 又究竟是怎么熄火的？

**Nathan Lambert：** 市场足够大，更像云时代的 AWS、Azure、GCP 多强共存。至于 Llama，**开源版 Llama 5 我看悬**。扎克伯格引入 Scale AI 的 Alexandr Wang 执掌 AI 战略，后者对开源偏保守；从 2024 年 7 月的开源宣言到 2025 年 7 月改口“重新评估”，背后是**内部政治内耗、激励错位与糟糕技术决策压垮了 Llama 4**。

**Sebastian Raschka：** 高管被热度冲昏头，非要靠 Llama 4 刷榜抢头条、放弃开发者爱用的小尺寸模型；当然社区一边倒的苛责也刺痛了 Meta。

**Nathan Lambert：** 正因 2025 年 7 月**中国已有四五款 DeepSeek 级开源旗舰而美国颗粒无收**，我发起了 **ATOM 项目（American Truly Open Models）**。花约 1 亿美元就能训出仅落后闭源半代到一代的开源底座，保住本土科研引擎。好在风向正转：**白宫《美国 AI 行动计划》专章挺开源，NSF 批给 AI2 创纪录的四年 1 亿美元资助，黄仁勋力推开源数据版 Nemotron 3，Reflection AI 亦募资 20 亿美元主攻美国开源。** 中国开源潮客观上成了倒逼美国巨头加码开源的最大推手。

### 曼哈顿计划迷思与英伟达帝国：CUDA 护城河、Vera Rubin 与伟人史观

**Lex Fridman：** 中美会把前沿 AI 收编成机密化的军事“曼哈顿计划”吗？

**Sebastian Raschka：** 未来两三年绝无可能。封锁芯片，华为照样造出国产替代；**互联网时代，花数百万到上亿美元就能复现的知识根本关不住**。

**Nathan Lambert：** 除非美国自建防火墙，否则封杀开源纯属空谈，且大模型不具备核武器级的动员基础。

**Lex Fridman：** 英伟达还能继续称王吗？训练和推理芯片会分家吗？

**Sebastian Raschka：** 英伟达真正的护城河是**打磨近二十年的 CUDA 生态与量产确定性**——十五年前我读博做分子动力学就在用 Tesla GPU。不过如今有 LLM 辅助写底层算子，复现 CUDA 的门槛正在降低。

**Nathan Lambert：** 芯片分化已在发生。英伟达敲定 Groq 交易，并在下一代 **Vera Rubin** 架构中推出少 HBM、专攻推理“预填充（Prefill）”矩阵乘法的芯片压低单 FLOP 成本（大显存留给高频读写 KV Cache 的解码阶段）。记住铁律：**只要算法仍在高速演进，英伟达的灵活性就无可匹敌；只有范式彻底停滞，Google TPU 与定制 ASIC 才有机会追平。** 而回望历史，如果没有黄仁勋、Ilya Sutskever 或 Dario Amodei 这种偏执押注一线的领袖，深度学习革命很可能推迟十年甚至二十年。

### 百年之后：走出 AI 垃圾洪流，重估人类主体性与实体信任

**Lex Fridman：** 一百年后，历史学家回望今天会记住什么？面对席卷互联网的 AI 垃圾内容（AI Slop）和短期失业阵痛，你们还乐观吗？

**Sebastian Raschka：** 百年后连 CUDA 和 AI 的喧嚣都可能淡出，留下的总词仍是**“计算（Computing）”**，就像汽车百年后依然保留着方向盘。

**Nathan Lambert：** “深度学习”会被铭记，Transformer 或许已成历史。我不信全人类都会装脑机接口——人依然需要一块存着加密照片和日程的私密随身设备，而且**全民基本收入（UBI）解决不了人的主体性（Agency）与社区归属感**。我甚至盼着全社会早点被 AI 垃圾淹到反胃，届时**线下真人连接与实体体验的溢价会空前暴涨**；给 AI 图打水印赢不了猫鼠游戏，终极解法反而是**从硬件端给人类原生创作打上可验证的“人类水印”**。

**Sebastian Raschka：** 就像照片取代了大量画作，但人们走进博物馆凝视真迹的敬畏从未消失。我乐观是因为**决定“想做什么”的意识与方向盘仍在人类手里**——AI 比锤子强大一万倍，但它终究是工具，掌舵的永远是我们自己。

---

*整理说明：本文依据 Lex Fridman Podcast #490 官方逐字稿（4 小时 25 分钟、原 26 分章）精编重组为六大章节，并校对了部分语音转写专有名词（如 ATOM Project、Marin、Alexandr Wang 等）。所有技术数据、时间戳与核心观点均严格忠于原对谈。*
