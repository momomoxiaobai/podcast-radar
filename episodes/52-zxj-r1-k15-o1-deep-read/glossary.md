# 人物与术语

> 本页汇总《张小珺 Jùn｜商业访谈录》第 89 期（逐句讲解 DeepSeek-R1、Kimi K1.5 与 OpenAI o1 技术报告）中提及的关键人物、机构与核心技术概念，便于对照 [[tab:digest|精华摘要]] 与 [[tab:transcript|精编文稿]] 查阅。

## 关键人物与机构

| 人物 / 机构 | 身份背景 | 本期角色 |
| --- | --- | --- |
| **潘嘉宜** | 加州大学伯克利分校人工智能实验室（UC Berkeley AI Lab）在读博士 | 本期主讲嘉宾，研究聚焦语言模型强化学习、推理与智能体后训练；DeepSeek-R1 发布当晚完成全网首个小规模复现 **TinyZero**，亦是 **SWE-Gym** 合作者。 |
| **张小珺** | 《张小珺 Jùn｜商业访谈录》主理人 | 本期主持人，以商业与听众视角串联宏观叙事、开源商业化、数据标注及中美组织效率等深度追问。 |
| **DeepSeek（深度求索）与梁文锋** | 中国前沿通用大模型研究公司及其创始人 | 发布并彻底开源 DeepSeek-V3、R1-Zero、R1 及 1.5B–70B 蒸馏家族；潘嘉宜评价梁文锋在 AI 视野与决策清晰度上甚至胜过 Dario Amodei 和 Sam Altman。 |
| **月之暗面（Moonshot / Kimi）** | 中国代表性大模型公司，Kimi 研发方 | 与 R1 前后脚发布原生多模态推理报告 **Kimi K1.5**，详尽公开 CoT 奖励模型、长转短与 RL 基建工程细节，被评价为“与 R1 融成一篇读最舒服”。 |
| **OpenAI** | 美国前沿大模型先驱，ChatGPT、o1、o3、Deep Research 研发方 | 推理范式“出谜者”；借 o1 开启测试时缩放，三四个月后推 o3 大幅刷榜，并坐拥数十万 H100 与星际之门算力壁垒。 |
| **Sam Altman** | OpenAI CEO | 在春节期间 o3-mini 的 Reddit AMA 中被问及开源时罕见承认“站在了历史的错误一边”，印证 R1 开源对闭源阵营的震动。 |
| **Mark Chen** | OpenAI 研究总管 | 公开表示 OpenAI 将在预训练与后训练/推理时扩展上“两条腿同时跑步”。 |
| **Noam Brown** | OpenAI 研究员 | o1 发布后在 OpenAI 组建 **Multi-agent Research Team**，探索多智能体自博弈（Self-Play）以突破对人类监督的依赖。 |
| **Hongyu** | 前 OpenAI 研究员 | 曾在 MIT 发表题为 *Don't teach, incentivize*（不要教，要激励）的演讲，直接呼应 DeepSeek-R1 标题关键词 *Incentivizing*。 |
| **Geoffrey Hinton** | 深度学习先驱、图灵奖与诺奖得主 | 节目讨论“Aha Moment 是否意味模型涌现意识”时援引其观点：仅看输入输出表现，当下大模型可视为已有意识。 |
| **Meta GenAI** | Meta 旗下生成式 AI 与 Llama 研发部门 | 被用作组织效率反面对照：资源充沛、人才顶尖却因官僚与 KPI 内耗导致 Llama 3 架构零创新，R1 爆火后紧急建多个 War Room。 |
| **Prime Intellect / 字节跳动 verl** | 开源 AI 探索团队与字节火山引擎开源 RL 框架 | Prime Intellect 以实验佐证“蒸馏后再接 RL 可二次提分（43.8→49→52）”；字节开源的 **verl** 与 **OpenRLHF** 极大缩小了开源与大厂的 RL 基建差距。 |

## 核心技术与概念

| 术语 | 通俗解释 |
| --- | --- |
| **强化学习与激励范式（RL / Incentivizing）** | 区别于 SFT 喂标准答案逐字模仿，RL 只评判结果好坏、鼓励模型自主试错摸索——好比“让其知道鱼多香并饿着肚子”，是目前唯一已知能超越人类示范天花板的方法。 |
| **测试时缩放（Test-Time Compute Scaling）** | 在推理阶段让模型生成更长的内部思维链（慢思考），以更多推理算力换取近似线性的准确率跃升；o1 与 R1 借此以 GPT-4 级基座触及“掌中 GPT-6”高度。 |
| **GRPO（Group Relative Policy Optimization）** | DeepSeek 在 *DeepSeekMath* 提出并沿用于 R1 的纯策略梯度算法：彻底删去 PPO 中的价值模型（Critic），改用组内多次采样的相对优势归一化，辅以重要性采样与 KL 散度约束。 |
| **价值模型（Critic）与悔棋悖论** | PPO 原企图用价值模型给每个 token 打分；但长思维链中模型学会自纠错后（如写错 `1+1=3` 后自行改对），中间错步究竟算错还是算探索尝试变得模糊，且极难估准、徒耗显存。 |
| **规则奖励系统（Rule-based Reward）** | R1-Zero 采用的确定性脚本校验：仅含 **Accuracy Reward**（数学化简比对 / 代码单元测试）与 **Format Reward**（`<think>` 与 `<answer>` 标签格式），从根源杜绝作弊。 |
| **奖励破解（Reward Hacking）** | 强策略模型钻神经网络奖励模型破绽骗取高分的现象（如 RLHF 狂发 emoji 骗满分但人类难以卒读），是 R1-Zero 坚决放弃神经网络奖励模型的核心原因。 |
| **Aha Moment（顿悟时刻）** | R1-Zero 纯 RL 训练中期自发涌现的高阶反思行为——算错式子后主动输出 *“Wait, wait, there's an aha moment I can flag here.”* 并回溯纠错，非人类冷启动所教。 |
| **拒绝采样与双专家蒸馏（80 万数据）** | R1 工程化核心：对推理专家拒绝采样筛出 **60 万**推理数据，从 DeepSeek-V3 采 **20 万**通用数据，合流 **80 万**重训 V3-Base，同时用于蒸馏 1.5B–70B 开源小模型（远胜 32B 纯 RL）。 |
| **过程奖励模型（PRM）** | 对推理每一步逐一打分的奖励模型（如 OpenAI *Let's Verify Step by Step*、DeepSeek *Math-Shepherd*）；在 Best-of-N 挑选时有效，但在大规模 RL 中因单步难界定、悔棋难判与 Reward Hacking 折戟。 |
| **蒙特卡洛树搜索（MCTS）** | AlphaGo 封神所用的显式树搜索方法；在语言模型中因词表动辄 1 万–50 万、思维链深达上万层导致搜索空间爆炸且缺乏精准剪枝价值函数，被 DeepSeek 证伪。 |
| **思维链奖励模型（CoT Reward Model）** | Kimi K1.5 最被低估的突破：同时输入问题、参考答案与模型回复，用 **80 万样本**微调模型先生成比对推理链再判对错，数学裁判精度从传统 RM 的 **84.4%** 飙升至 **98.5%**。 |
| **Length Penalty 与 Long-to-Short RL** | K1.5 引入的长度惩罚机制（答错越短越好、答对也鼓励简短）；横向实测模型融合、拒绝采样、DPO 与 Long-to-Short RL 四法后，证实后者 token 效率最优。 |
| **Partial Rollouts（部分采样截断）** | K1.5 在 Ray+Megatron+vLLM 架构中破解长尾瓶颈的技巧：为避免整批 GPU 苦等少数上万 token 的“最慢一匹马”，到阈值即截断保存、下轮续写，显著消除训练气泡。 |
| **负梯度（Negative Gradient）vs. ReST** | K1.5 消融证实：只挑答对样本微调的 ReST / STaR 仅涨 3–4 个点且推理缩放起不来；明确惩罚错误样本（负梯度）并带 KL 约束的算法可暴涨 10–20+ 个点。 |
| **课程学习采样（Curriculum Sampling）** | K1.5 按模型当下水平动态匹配题库难度的策略（持续投喂 10 次能对一两次的挑战题），相比随机抽样收敛更快、最终上限更高。 |
| **TinyZero 与 SWE-Gym / SWE-bench** | TinyZero 是潘嘉宜一晚完成的 3B 通用 24 点 R1-Zero 复现（揭示能力阈值）；SWE-bench / MLE-bench 是 R2 主攻的复杂仓库级软件工程与 Kaggle 基准，SWE-Gym 为潘嘉宜团队的开源先行探索。 |
