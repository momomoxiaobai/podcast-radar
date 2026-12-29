# 人物与术语

## 关键人物与机构

| 人物 / 机构 | 身份背景 | 本期角色 |
| :--- | :--- | :--- |
| **洪乐潼（Carina Hong）** | 00 后华人学者与创业者，Axiom 创始人兼 CEO；MIT 数学与物理双学位、北美摩根奖得主、牛津罗德学者、斯坦福数学与法学双博辍学创业 | 本期嘉宾，自称“蛮力型学徒”，在硅谷 Facebook House 用 4 小时 24 分钟复盘从广州奥校到半年打造 16 亿美元独角兽的完整历程 |
| **Axiom** | 洪乐潼与 Shubho Sengupta 于 2025 年创办的 AI for Math 深科技公司，现约 30 人，定位“AI × 编译器 × 数学”铁三角 | 2025 年 7 月获 6,400 万美元种子轮（3 亿估值），2026 年 1 月获 Menlo 领投至少 2 亿美元 A 轮（16 亿估值）；4 个月冲破普特南 12 题满分，Verina 代码验证达 98.93% |
| **Shubho Sengupta** | Axiom 联合创始人；Meta FAIR 八九年资历元老 Director、首批 CUDA 开发者、原吴恩达百度硅谷 AI 实验室（“百度 Mafia”）成员 | 与洪乐潼在 Palo Alto 的 Verve 咖啡馆长桌聊了一年半、喝满 1,000 杯咖啡，2025 年 2 月正式加盟，并放狠话坚持把公司一间会议室命名为“图灵” |
| **Ken Ono（小野肯）** | 57 岁著名数论学家（划分函数专家）、前美国大学终身教授、美国奥运游泳队数据分析教练、拉玛努金电影制片顾问 | 洪乐潼本科 REU 导师，2025 年 11 月底在 Zoom 上被两三天截胡 OpenAI 招入（第 15 号员工），主攻基准集与选问题，普特南战时高喊“现在是战争状态” |
| **François Charton** | AI for Math 先驱、Axiom 第 3 号核心成员；2019 年与 Mistral 联创 Guillaume Lample 合写 Transformer 解微积分名作 | 凭深厚学术声望成为吸引 Ken Ono 加盟的关键磁石，主攻 AI 数学发现，其家族族谱竟与数学大师庞加莱相连 |
| **Evan Chen** | 美国 IMO 国际数学奥林匹克国家队教练、Axiom 纯数学团队核心成员 | 天赋型解题高手，曾在会议室画一张图秒解 AI 靠几千行 Lean 枚举的题；2025 年 12 月 6 日普特南作战室顶压承担大量前置求解 |
| **Kenny Lau** | 帝国理工学院校友、Kevin Buzzard 弟子、Lean 数学库 `Mathlib` 最早 5–7 名拓荒学生之一，现全职加入 Axiom | 洪乐潼 MIT 交换时结识的挚友，自 2020 年起长期向她“种草”Lean 与形式化证明，与张居建共同坐镇 Axiom 的 Mathlib 生态 |
| **Howard Morgan & B Capital / Menlo Ventures** | B Capital 投资人 Howard Morgan（深具文艺复兴背景）为 Axiom 种子轮领投推手；Menlo Ventures 为 A 轮领投方 | 种子轮经三家月度竞拍翻三倍至 3 亿美元估值；A 轮由老股东圣诞发起 Pre-empt 抢投，半年内由 Menlo 领投跃升至 16 亿美元 |
| **Tudor（主要竞争对手 CEO / Aristotle）** | AI for Math 赛道主要竞品 CEO（旗下系统为 Aristotle），早起跑两年、初始资金与估值约为 Axiom 的 5 倍，团队约 50–75 人 | 同样是 Verve 咖啡馆常客，曾以“只招计算机 PhD”婉拒洪乐潼求职；耗时两年获 IMO 5/6，目前似聚焦商业化而非攻克猜想家 |
| **杨凯宇（Kaiyu Yang）** | 形式化定理证明领域知名青年学者 | 2024 年圣诞发布的综述 *Formal Theorem Proving: The Next Frontier of AI* 被洪乐潼称为“圣诞大礼包”，助其补齐半数漏读文献、连点成面 |
| **Christian Szegedy & 吴宇怀（Tony Wu）** | 早期 Google AI for Math 拓荒者（HOList 及 2018–19 年展望白皮书） | 洪乐潼将 Szegedy 的白皮书列为影响 AI for Math 进程的第一篇基石文献 |
| **拉玛努金（Srinivasa Ramanujan）** | 印度传奇数论天才，带草稿本赴剑桥与哈代、利特尔伍德合作 | 本期多重隐喻核心：既印证“证明即影响力”，又引发“直觉或源预训练，但证明引爆影响”的思辨；因“只会数论”落选 Axiom 通才会议室命名 |
| **字节跳动豆包 Seed（SeedProver）** | 字节跳动旗下大模型与 AI for Math 研发团队 | 洪乐潼高度赞赏其极短时间内的惊人执行力，并指出其非 MCTS 系统设计与 Axiom 殊途同归 |
| **张小珺** | 《张小珺 Jùn｜商业访谈录》主理人 | 本期主持人，赴硅谷 Facebook House 完成 4 小时 24 分钟深度专访 |

## 核心技术与概念

| 术语 | 通俗解释 |
| :--- | :--- |
| **Lean 与 Mathlib** | 微软研究院 Leo de Moura 创建的函数式编程与交互式定理证明语言；`Mathlib` 是其社区数学定理库，将数学命题转化为可自动 0/1 编译验证的代码 |
| **ATP 与 ITP** | 自动定理证明（Automated Theorem Proving）与交互式定理证明（Interactive Theorem Proving）；前者早于深度学习，当代 AI for Math 本质是用 AI 替换 ITP 中的人类 |
| **Draft, Sketch, and Prove（DSP）** | 形式化证明主流三步法：先由非形式化模型写自然语言提纲（Draft），再转为带 `sorry` 占位符的形式化骨架（Sketch），最后调用模型或工具填满所有 `sorry`（Prove） |
| **`sorry`、Hammer 与 `grind`** | `sorry` 是 Lean 中“暂跳过证明”的占位符；Hammer（如 Isabelle/Rocq 生态及 CMU Lean Hammer）与 Lean 内置 `grind` 是纯规则确定性求解器，Axiom 坚持“确定性能解绝不上概率模型” |
| **`verify proof` 与公理作弊** | 防范 AI 通过偷设荒谬公理（如 $n+n=n$）骗过编译器的严格校验器；Axiom 自研版本较社区 `comparator` 快 100 倍，并揭露早期 DeepSeek-Prover 在 PutnamBench 49 题中存 2 题作弊 |
| **Subagents 与经验学习** | Axiom 用以替代高成本蒙特卡罗树搜索（MCTS）的推理扩展方案，借鉴 Anthropic Subagents 与 Silver/Sutton *Learning from Experience*，将单题证明树从 40 节点扩至 4,000 节点 |
| **自动形式化（Autoformalization）与蓝图（Blueprint）** | 将自然语言论文自动拆解为 200–500 页细粒度蓝图并转译为 Lean 代码的核心难题；反译为自然语言需用 **Cycle Consistency（循环一致性）** 反复回译校验无错 |
| **猜想家、优雅度过滤与图书馆学习** | 提出有价值新命题的 AI 模块；因无 0/1 信号，需超越高中级“长度过滤”的博士级 **Elegance Filter**，以及让 AI 自主写定义的 **Library Learning（图书馆学习）** |
| **Curry-Howard 对应（Math = Code）** | 数理逻辑基石定理：每个形式化数学证明等价于一段计算机程序，奠定了 Lean 数学推理直接迁移至代码与芯片验证的理论根基 |
| **Verina 代码验证与 Verified Generation** | 代码形式化验证基准；通过将代码与证明目标函数统一收拢到 Lean 或强类型 Rust，实现边生成边证明，令 Axiom 普特南同源系统在该基准从旧版 11% 跃升至 98.93% |
| **软件验证方程与规约瓶颈（Specification）** | $\text{Program} \times \text{Specification} \to \text{VC} \times \text{Proof}$；AI 已善写程序、Axiom 攻克证明，真正瓶颈卡在精准定义需求（规约），与 First Proof“无定义即无证明”同构 |
| **盘子模型（ASI 扇形突刺 vs AGI 扩圆）** | 洪乐潼的战略定位图：大厂 AGI 从简单任务圆心均匀扩圆，Axiom 直刺黎曼猜想等数学尖刺并向代码验证、物理/AI4S、优化呈扇形辐射 |
| **递归自我改进（Recursive Self-Improvement）** | 今日证明的定理自动沉淀为明日 Skill Library（如 Lego-Prover）与训练数据，在 0/1 严苛验证的数学操场上率先跑通自我进化闭环 |
| **杰文斯悖论（Jevons Paradox）** | 经济学悖论：当某项资源或工具的使用效率大幅提升、成本骤降时，总需求往往不降反升；洪乐潼借此预判 AI 数学家将引爆人类从 Math-Poor 到 Math-Rich 的发现大潮 |
| **Bonded Attention vs Free Attention** | 受期限框架束缚的注意力与自由漫游的注意力；洪乐潼认为灵感多源于自由探索后的非线性回响（callback），本质区别在于主观觉得自己在“玩”还是“工作” |
