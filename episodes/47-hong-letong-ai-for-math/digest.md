# 把数学变成 Lean：洪乐潼四小时深聊 AI for Math、半年 16 亿估值与“递归自进化”

> **原节目**：[《张小珺 Jùn｜商业访谈录》第 137 期](https://www.xiaoyuzhoufm.com/episode/69e4e6951d989496e7fecc7b)（全长 4 小时 24 分钟，录于硅谷 Facebook House · [GitHub 校读归档](https://github.com/learner20230724/zhangxiaojun-transcripts/tree/main/%E5%BC%A0%E5%B0%8F%E7%8F%BA%E5%95%86%E4%B8%9A%E8%AE%BF%E8%B0%88%E5%BD%95/137.%20%E5%AF%B9%E6%B4%AA%E4%B9%90%E6%BD%BC%E7%9A%844%E5%B0%8F%E6%97%B6%E8%AE%BF%E8%B0%88%EF%BC%9AAI%20for%20Math%E3%80%81%E6%8A%8A%E6%95%B0%E5%AD%A6%E5%8F%98%E6%88%90Lean%E3%80%81%E6%95%B0%E5%AD%A6%E5%A4%A9%E4%B9%A6%E4%B8%AD%E7%9A%84%E8%AF%81%E6%98%8E%E3%80%81%E7%9B%B4%E8%A7%89%E3%80%81%E8%A2%AB%E5%88%9B%E9%80%A0%E4%B8%8E%E8%A2%AB%E5%8F%91%E7%8E%B0%E7%9A%84)）
>
> **原发布**：2026-04-16 ｜ **收录更新**：2026-12-29
>
> **嘉宾**：洪乐潼（Carina Hong，Axiom 创始人兼 CEO，MIT 数学/物理双学位、北美摩根奖得主、牛津罗德学者、斯坦福数学与法学双博辍学创业）｜**主持**：张小珺
>
> **阅读说明**：这里是精华摘要，完整六章实录见 [[tab:transcript|精编文稿]]，零删节四小时全文见 [[tab:verbatim|完整逐字稿]]，人物与术语速查见 [[tab:glossary|人物与术语]]。

<figure>
<img src="assets/cover.svg" alt="把数学变成 Lean：洪乐潼 4 小时深度访谈与 Axiom AI for Math 封面图">
<figcaption>封面图：洪乐潼用“盘子模型”与 Lean 形式化棱镜重绘 AI for Math 版图——半年估值跃至 16 亿美元，直指普特南满分、代码验证迁移与递归自进化。</figcaption>
</figure>

硅谷淡蓝色的 Facebook House 迎来了《商业访谈录》最年轻的嘉宾：00 后华人女孩**洪乐潼（Carina Hong）**。她创立的 **Axiom** 成立仅七个月，便以 **16 亿美元估值**完成至少 **2 亿美元** A 轮融资；此前“57 岁美国终身教授辞职给 24 岁华人女孩打工”的新闻已让她破圈。

整整 4 小时 24 分钟对谈彻底撕掉了“天才少女”滤镜。洪乐潼自称从小靠复数法硬算的“蛮力型选手”，本科自认 MIT 数学系“最蠢”，曾因反感硅谷浮躁花两个月劝退自己。真正把她推向登月赛道的，是一套冷峻的技术判断：**把数学当自然语言去当大模型拐杖是错的，必须把数学变成可自我验证的形式化代码 Lean；胜负手不在单一模型，而在围绕 Lean 核构建“转化 × 证明 × 猜想 × 确定性工具”的系统；先刺穿数学尖刺，再以扇形辐射对代码与芯片验证降维打击，最终在 0/1 验证操场上跑通递归自我改进（Recursive Self-Improvement）。**[^1]

## 押注 System 非单一 Model：Lean 验证核、确定性工具与“猜想—证明”双环

2025 年初 DeepSeek 让通用模型商品化后，VC 闻“模型”色变。洪乐潼划清界线：**Axiom 不是模型公司，而是像 SpaceX 的深科技（Deep Tech）系统公司。** 行业虽已收敛至“开源基座（如 Qwen）+ 后训练（SFT/RL）+ 多模型编排 + Lean 元编程工具”，但真正壁垒藏在四大支柱与硬核工程里：[^2]

- **确定性工具优先，自研 100× 验证器**：在 **Draft → Sketch → Prove**（自然语言提纲 → 带 `sorry` 的形式化骨架 → 填满 `sorry`）链路中，团队奉行**“凡 `grind`、Hammer 等确定性工具能解的，绝不上概率模型”**。针对社区原校验器 `comparator` 过慢，团队自研防作弊 `verify proof`（杜绝偷设 $n+n=n$ 证 $2+2=2$）提速 **100 倍**，共造出 **12–13 个**辅助工具。
- **用 Subagents 替代昂贵 MCTS**：因 AlphaProof 的蒙特卡罗树搜索（MCTS）太烧钱，团队借鉴 Anthropic 的 **Subagents** 与 David Silver / Richard Sutton 的 **Learning from Experience**，把单题搜索树从 **40 节点扩至 4,000 节点**，与字节跳动豆包 **SeedProver** 殊途同归。
- **自动形式化比证明更难，猜想家是终局皇冠**：现代数学多数定义不在 Lean 的 `Mathlib` 中，将 20 页 arXiv PDF 拆成 **200–500 页细粒度蓝图（Blueprint）** 再转 Lean 极难，反译则需靠 **Cycle Consistency（循环一致性）** 校验。而失去 0/1 硬信号的**猜想家**，需攻克博士级 **Elegance Filter（优雅度过滤）** 与自主写定义的 **Library Learning（图书馆学习）**。

<figure>
<img src="assets/fig-1.svg" alt="Axiom 四大核心科技：从自动形式化蓝图拆解到猜想与证明双环自进化">
<figcaption>图 1：Axiom 四大技术支柱耦合架构——自然语言论文经蓝图拆解进入 Lean 空间，证明家与猜想家围绕 100× 验证核形成“今日定理变明日数据”的自进化飞轮。</figcaption>
</figure>

因 Mercor、Turing 等数据商全平台凑不出 25 名 Lean 专家，Axiom 组建了 **30 人“AI × 编译器 × 数学”铁三角**：RL/Agent 专家 + 源自 **LM Compiler**、**Compiler Arena** 及 Yann LeCun 32B **Code World Model** 的编译器团队（靠 Fuzzing/Repair 合成大规模 Lean 数据）+ 纯数学家（Ken Ono、Evan Chen）、Mathlib 奠基人（Kenny Lau、张居建）及能用 Lean 写 `AutoGrad` 的元编程高手。

| 玩家 / 路线 | 核心范式 | 代表战绩 | 战略取舍 |
| :--- | :--- | :--- | :--- |
| **Axiom（形式化系统派）** | 开源基座 RL + DSP/Subagents（40→4000 树）+ 100× 验证器/`grind` | 4 个月普特南 **12/12**；Verina **98.93%**；攻克 Fel 与部分范迪弗猜想 | 押注 System 非单模型；先打透自动形式化再攻猜想家，剑指验证与自进化 |
| **SeedProver / HilbertProver** | 高效非 MCTS 形式化系统 + RL 后训练 | 字节豆包 SeedProver 迭代迅猛，架构与 Axiom 呼应 | 极强工程执行力，验证低算力系统的高上限 |
| **Aristotle / AlphaProof** | MCTS 等强搜索驱动形式化证明 | AlphaProof 获 2024 IMO 银牌（28 分）；竞品 Aristotle 两年获 IMO 5/6 | 竞品筹码 5×、早起跑两年，但似止步竞赛直接商业化，不攻猜想 |
| **通用大厂（OpenAI / DeepMind / Anthropic）** | OpenAI 与 DeepMind Aletheia 偏非形式化；DeepMind 并行形式化队；Anthropic 借 Lean 助推理 | First Proof 10 题中 OpenAI 解 5 题（对错难验）、DeepMind 解 6 题 | 服务 AGI 大盘，难以把顶尖人力单押形式化深水区，未来可 API 协作 |

## “盘子模型”与验证降维打击：先刺穿数学，再重构代码、芯片与规约

洪乐潼坦言不喜 AGI 之名，**Axiom 做的是 ASI**。她用中餐馆聊出的**“盘子模型”**勾勒版图：圆心是 `1+1=2`、`Hello World`，外缘是黎曼猜想、治愈癌症、诺贝尔文学奖。OpenAI 们把圆环均匀撑大；Axiom 从圆心**直刺黎曼猜想，打穿后向两侧发散出扇形——辐射代码验证、芯片验证、物理/AI4S 与优化**，绝不碰文学奖（“我数学还行，但我连做饭洗衣服都不会”）。[^3]

底层逻辑是 **“Math is Code, Code is Math”**：一方面，**柯里-霍华德同构（Curry-Howard）** 让每个 Lean 证明即程序；另一方面，后端与分布式系统难像前端般 Vibe Coding，正因缺数学级的分层拆解与严格回溯。

惊艳实证随之而来：**把解普特南的同源数学系统直接跑在 Verina 代码验证基准上，旧版 DeepSeek-Prover 仅 11%，Axiom 一举冲至 98.93%！** 背后的关键顿悟在于**统一目标函数**：以往代码用 Python、证明用英语，RL 互相拉扯；将两者统一收拢至 Lean 或强类型 Rust，即可实现“边写边证”的 **Verified Generation**，终结幻觉——要么诚实认输，要么交付 100% 正确的代码。

> “我们盲目地接受了极其强大的 AI 会犯错。但在许多领域，错误极度昂贵——凡你能定义的，你都能证明；凡你能表达规约（Specify）的，你都能执行。”
> —— 洪乐潼（`[02:45:00]`–`[03:12:00]` 节选）

这精准锁定了极具定价权（Pricing Power）的首发市场：**芯片与底层高危软件验证**。全球芯片验证受限于老旧 SMT 工具 Cadence Jasper；AWS 顶尖自动推理团队无 AI 辅助，耗 **3–5 年手写 26 万行**定理证明代码，才验完 CPU Hypervisor 一个内存隔离组件。能写 20 页高等数学证明的 AI，对只需分类讨论与枚举的芯片难题堪称降维打击。

但唯一瓶颈藏在**软件验证方程**里：$$\text{Program} \times \text{Specification} \to \text{Verification Condition} \times \text{Proof}$$AI 会写程序，Lean 生成验证条件，Axiom 解决证明，**唯独卡死在 Specification（精准定义需求）**。这与 **First Proof 挑战**完全同构：Axiom 连参赛都不能，因 10 道前沿题的定义根本不在 Mathlib 里——**“无法定义，便无法证明”**。她援引高德纳与图灵，指出有限测试用例虽难穷举证明，却恰能辅助生成规约。

<figure>
<img src="assets/fig-2.svg" alt="洪乐潼的盘子模型（ASI 扇形突刺 vs AGI 圆环扩张）与代码验证跨界迁移及规约瓶颈">
<figcaption>图 2：左——“盘子模型”战略定位，ASI 扇形突刺直指可验证学科；右——普特南同源系统在 Verina 录得 98.93% 迁移飞跃及软件验证方程中的 Spec 瓶颈。</figcaption>
</figure>

## 七个月工程压缩史：Verve 餐巾纸、普特南作战室与截胡小野肯

Axiom 诞生于一段反硅谷套路的偶遇。2023 至 2024 年，穷到打不起 Uber 的洪乐潼每逢周末抱着法律书坐校巴去 Palo Alto 的 **Verve 咖啡馆**喝抹茶、看狗。在六人长桌上，她与常客 **Shubho Sengupta** 聊了一年半、喝满 1,000 杯咖啡留了拍立得，却浑然不知对方是 Meta FAIR 元老级 Director、首批 CUDA 开发者、吴恩达百度硅谷实验室（与 Dario Amodei 同期）的“百度 Mafia”老将。[^4]

2024 年秋在量化巨头 XTX 见识“有卡”的威力后，她与 Shubho 在餐巾纸上算卡数，决定跳出学界。但因反感硅谷“本科辍学去 YC”的浮躁，她劝退自己两个月：读科学史、啃完 AI for Math 仓库**几百篇论文摘要**，甚至在 Verve 偶遇竞品 CEO Tudor 求职，却被**“只招计算机 PhD”**婉拒。直到圣诞与 Shubho 在最讨厌的 Zoom 连聊四五小时、精读杨凯宇综述《形式化定理证明：AI 的下一个前沿》，她确认这是可落地的工程问题。

2025 年 1 月启动融资，连商业模式不确定性都和盘托出的她竟迎来**三家领投月度竞拍，估值连翻三倍**：拒掉稀释 50% 的首家后，2 月 Shubho 正式加盟并仓促注册公司，3 月被 B Capital 合伙人 Howard Morgan 的乐观打动，7 月交割 **6,400 万美元种子轮（估值 3 亿美元）** 并获批工签辍学。

<figure>
<img src="assets/fig-3.svg" alt="Axiom 七个月工程压缩曲线：从 Verve 餐巾纸算卡到普特南满分与 16 亿美元估值">
<figcaption>图 3：Axiom 七个月压缩曲线——凭竞品 1/5 初始筹码起跑，四个月冲破普特南满分，六个月估值飙升 5.3 倍至 16 亿美元。</figcaption>
</figure>

仅拿竞品 **1/5 资金与估值**的 Axiom，4 个月便引爆里程碑：**2025 年 12 月 6 日**全员集结“庞加莱会议室”迎战**普特南竞赛**。上午 6 题竟有 4 题需求解，研究教授 **Ken Ono（小野肯）** 高喊**“现在不是追求数学纯粹之美的时刻，现在是战争状态！”** 靠 Evan Chen 顶压速算，下午 3:58 拿 8 题（80 分即世界前五），最终冲至 **12/12 满分**——事后更发现非形式化模型本可自行求解，全程无需人类。

2026 年 1 月，AxiomProver 再破 **Fel Conjecture** 与 **partial Vandiver Conjecture**（研究数学的 AlphaGo 时刻）。圣诞遭老股东抢投（Pre-empt）后，**Menlo Ventures** 领投、至少 **2 亿美元、16 亿美元估值**的 A 轮于 1 月 15 日落定，团队也从 12 月第 15 号员工 Ken Ono 翻倍至 **30 人**。而 Ken Ono 加盟更是一场两三天的惊险截胡：11 月底昔日导师发信“打预防针”说可能去 OpenAI 或 DeepMind，洪乐潼直接反问为何不来自己这儿，趁大厂 offer 过期前在 Zoom 敲定——吸引这位“篮球教练式”理论建造者的，是 100% 专注数学的 DNA，以及与 **François Charton**（第 3 号核心）、Evan Chen、Kenny Lau 聚成的纯正 **Math Club**。

> “我不太敢劝说别人，只等成年人自己说服自己。最好的领导力不是在登山队前面拿喇叭喊，而是在后面递水。”
> —— 洪乐潼（`[00:52:00]` & `[02:09:00]` 节选）

## “拒绝被驯化”的蛮力型学徒：零和突围、皮克斯文化与登月二元结局

回溯底色，广州长大的洪乐潼初一便**“拒绝被驯化成为竞争力很强的人”**：逃离同考一场试的**零和奥赛**，转向微积分与分析学的**正和高等数学**，和同学传纸条分布式攻克棋盘归纳法，反而反哺竞赛拿满分。入 MIT 东校区“派楼（Floor Pi）”后，她大一冲**博士概率论**，40 分考卷只拿 **4 分**（平均 9 分）却毫不动摇——早已把**失败设为默认项**，重啃 Rudin《实分析》硬扛到底。从早年倚仗战友情，到疫情后对难题本身与黄仁勋口中 **pain and suffering** 上瘾，再到作为年轻 Deep Tech 创始人（坦言年轻做深科技是减分项），在森林高空滑索闭眼跳下练就 **Take the leap of faith** 的肌肉记忆——她把数学、物理、牛津神经科学（因亲手杀鼠转计算神经科学）、量化交易与法学院文本主义宪法研读，统统视为永不停歇的**“学徒”**修行。[^5]

这种气质孕育了 Axiom 的 **Technocrats Rule（技术官僚主导）** 与皮克斯式 Bottom-Up 文化：她最快乐的身份是“说蠢话也正常”的 **Research Scientist Intern**，曾因随口提基准集副业被同事当 P0 任务而学会放手。五个会议室经 Slack 激辩定为**高斯、庞加莱、希尔伯特、图灵（Shubho 放话“不叫图灵就走”）、Lovelace**——刻意选跨领域通才（Polymath）而淘汰“只懂数论”的拉玛努金，寓意 AI 必须攻克分布偏移。

谈及 Neo Lab 浪潮，她借 Peter Thiel 直指本质：**“垄断导致创新，竞争导致平庸。”** 1 亿美元大包拦不住青年研究者的好奇心。她亦清醒看待 Axiom 的 **Binary Outcome（二元结局）**：如同 SpaceX 火箭，要么登月、要么坠毁。一旦成功，社会将从 **Math-Poor 迈向 Math-Rich**：有限算力下数学家贡献 **0.01% 直觉**分配算力；无限算力下则如 Demis Hassabis 摔笔喊出 **“Fold Everything”**，引爆**杰文斯悖论**式的发现浪潮。

## 节目里还聊到

- **揭秘公理作弊与赞赏豆包 Seed**：指出早期 **DeepSeek-Prover** 在 PutnamBench 宣称解 49 题实为 47 题、另 2 题靠偷设公理作弊；盛赞字节**豆包 Seed（SeedProver）** 执行力极强，呼吁前沿多些学术纯真。
- **拉玛努金的预训练 vs 后训练**：援引 Essential AI 将预训练模型命名为“拉玛努金”，承认直觉或源预训练（Axiom 暂主攻后训练及未来中训练），但拉玛努金也是到剑桥学会**证明**后影响力才爆发。
- **失败退路与数学人文温度**：若登月失败愿转神经科学与**脑机接口（BMI）**；最想与组合学家**埃尔德什（Erdős）**共进晚餐，认为解析数论“抽牌式标准套路”（圆法、筛法）将被 AI 扫荡，但直觉（尚需 5–10 年）与猜想将令数学家永为“智力灯塔”。
- **2026 预测、快问快答与最终押注**：预言 2026 年首个 **Continual Learning 小模型**与新多模态突破皆出自 **Neo Lab**；最爱寿司与悉尼、非数学人生之书《红楼梦》与《大雅宝胡同甲二号》、墓志铭只愿写**“学徒”**；点名四大基石文献（Szegedy 白皮书、Lample & Charton 2019、DSP 及 RL Formal Prover 浪潮）；最终押注 **System/Orchestrator、Recursive Self-Improvement、Forward Deployment**，断言**“传统 SaaS 会死”**。

---

*来源：根据《张小珺 Jùn｜商业访谈录》第 137 期 4 小时 24 分钟原声实录精编，发布于 2026-04-16。*

[^1]: 关于把数学变成 Lean、蛮力型 vs 直觉型选手与 ATP/ITP 演进，见原实录 `00:00:00`–`00:20:00` 及 `03:00:00`–`03:20:00`。
[^2]: 关于 Axiom 四大支柱、Subagents 40→4000 节点、100× 验证器及团队铁三角，见原实录 `02:00:00`–`02:55:00`。
[^3]: 关于“盘子模型”、Verina 98.93% 跨界迁移、软件验证方程与 AWS 26 万行案例，见原实录 `01:55:00`–`02:00:00` 与 `02:45:00`–`03:20:00`。
[^4]: 关于 Verve 咖啡馆与 Shubho、三方竞拍、12 月 6 日普特南作战室、截胡 Ken Ono 与 16 亿美元 A 轮，见原实录 `01:05:00`–`02:30:00`。
[^5]: 关于广州成长、MIT 40 分考 4 分、森林滑索、五大数学家会议室、Neo Lab 与终局押注，见原实录 `00:20:00`–`01:00:00` 与 `03:35:00`–`04:24:17`。
