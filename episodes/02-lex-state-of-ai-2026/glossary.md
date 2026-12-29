# 人物与术语

## 关键人物与机构

| 人物 / 机构 | 身份背景 | 本期角色 |
| :--- | :--- | :--- |
| **Nathan Lambert** | Allen Institute for AI（AI2）资深研究科学家与后训练负责人、Interconnects 通讯作者、《RLHF》专著作者，RLVR 术语提出者之一，ATOM 项目发起人 | 核心嘉宾；系统拆解 RLVR 与 RLHF 的缩放差异、三轴算力账单、中美开源博弈及硅谷文化 |
| **Sebastian Raschka** | 机器学习研究者、Ahead of AI 作者，畅销书《Build a Large Language Model (From Scratch)》与《Build a Reasoning Model (From Scratch)》作者 | 核心嘉宾；剖析从 GPT-2 到现代 MoE 的架构谱系、预训练与推理扩展经济账、RLVR 2.0 及学习方法论 |
| **Lex Fridman** | 知名科技与深度访谈播客 *Lex Fridman Podcast* 主持人，前 MIT 机器学习与机器人研究者 | 主持人；串联 26 个前沿议题，分享 Cursor 与 Claude Code 实战体验及机器人安全视角 |
| **Allen Institute for AI（AI2）** | 位于西雅图的非营利人工智能研究机构，打造全开源模型家族 OLMo 与 Semantic Scholar，获 NSF 四年 1 亿美元资助 | Nathan 所在机构；作为数据、代码与权重“全开源”及消融实验透明度的行业标杆被多次提及 |
| **DeepSeek（深度求索）** | 幻方量化（High-Flyer）孵化的中国大模型研发机构，发布 DeepSeek-V3、DeepSeek R1 与 DeepSeek-V3.2 | 全期关键叙事锚点；以 2025 年 1 月 R1 时刻引爆全球 RLVR 推理与开源权重浪潮 |
| **Anthropic** | 美国前沿闭源 AI 实验室，CEO 为 Dario Amodei，代表产品为 Claude Opus 4.5 与 Claude Code | 编程与企业端领跑者；被评价为组织最聚焦的实验室，亦提及因盗版种子书赔偿作者 15 亿美元一案 |
| **OpenAI** | 消费级大模型领军者，代表产品涵盖 ChatGPT、GPT-5.2、o1/o3、Sora、Codex 及开源模型 gpt-oss-120b | 范式开创者与消费端守擂者；讨论其 GPT-5 路由控本、高额员工股权激励及用开源模型换取用户 GPU 分发 |
| **Google DeepMind** | 谷歌 AI 核心研发部门，手握自研 TPU 算力栈与 Gemini 3、Gemma、Gemini Diffusion 等模型 | 被 Nathan 看好在 2026 年凭垂直整合与无英伟达溢价优势在消费端持续逼近 ChatGPT |
| **xAI** | 埃隆·马斯克创立的 AI 公司，代表模型 Grok 4 / Grok 4 Heavy，计划 2026 年推进 1–2 千兆瓦算力集群 | Grok 4 Heavy 被 Lex 评为硬核调试首选，其后训练算力规模已逼近预训练 |
| **中国开源大模型群雄** | 包括阿里 Qwen（通义千问）、月之暗面 Kimi K2 Thinking、智谱 Z.ai（GLM）、MiniMax 等 | 2025–2026 年集体释放宽松协议大型 MoE 旗舰，分流 DeepSeek 独占光环，部分厂商启动 IPO |
| **Meta / Llama 团队** | 曾凭 Llama 1–3 开创西方开源权重浪潮，但 Llama 4 因刷榜失焦与内部政治内耗受挫 | 节目中触发“RIP LLaMA”感叹；探讨扎克伯格与 Alexandr Wang 在开源路线上的摇摆 |
| **NVIDIA（英伟达）** | 全球 AI 算力霸主，CEO 为黄仁勋，布局 Blackwell、Vera Rubin 架构及开源模型 Nemotron 3 | 剖析其二十年 CUDA 护城河、约 200 亿美元估值涉足 Groq 推理赛道及黄仁勋在“伟人史观”中的角色 |
| **Cursor** | 头部 AI 编程 IDE，推出基于中国大型开源 MoE 微调的高速编程模型 Composer | 作为真实世界高频在线强化学习案例被重点提及（Composer 每 90 分钟依用户反馈更新权重） |
| **ATOM Project** | 全称 American Truly Open Models（美国真正开源模型计划），由 Nathan Lambert 于 2025 年 7 月发起 | 为应对中国开源旗舰领先局面而推动的美国本土开源生态倡议，呼吁产学研与政策协同投入 |

## 核心术语与概念

| 术语 | 通俗解释 |
| :--- | :--- |
| **RLVR（可验证奖励强化学习）** | *Reinforcement Learning with Verifiable Rewards*，由 AI2 Tulu 3 团队命名、DeepSeek R1 规模化验证。在数学、单元测试、格式约束等有客观对错标准的任务上，让模型海量试错并按准确度获取奖励，呈现“对数算力换线性涨分”的扩展规律。 |
| **RLHF（基于人类反馈的强化学习）** | *Reinforcement Learning from Human Feedback*，通过人类标注偏好训练奖励模型来打磨回复的语气、排版与安全性。擅长收尾与提升体验，但会因偏好均值化磨平“个性声音”且易触发奖励模型过优化，无法靠堆算力无限涨分。 |
| **Test-Time Compute（推理时计算）** | 又称推理扩展（Inference-Time Scaling），指在模型回答问题时允许其生成更长的内部思考链或反复调用工具，以按次计费的推理算力换取更高质量的答案（如 OpenAI o1/Pro 与 Claude 扩展思考）。 |
| **Scaling Laws（缩放定律）** | 描述大模型留出集预测精度随计算量与数据规模呈幂律提升的经验规律。2026 年已从单一的预训练扩展，演进为预训练、RLVR 后训练与推理时计算的“三轴协同扩展”。 |
| **Pre-training / Mid-training / Post-training** | 现代大模型三阶段训练范式：预训练负责在数十万亿 token 上吸收通识；中期训练（Mid-training）在末期注入稀缺的长上下文与推理轨迹；后训练通过 SFT、RLVR 与 RLHF 解锁解题与交互技能。 |
| **MoE（混合专家模型）** | *Mixture of Experts*，一种稀疏架构。将 Transformer 内部昂贵的前馈全连接层拆分为几十乃至数百个“专家”子网络，路由器仅为每个 token 激活其中少数专家，在装入海量知识的同时大幅压低推理算力开销。 |
| **KV Cache 与注意力瘦身（MLA / GQA）** | 自回归生成时缓存历史 token 键/值向量的显存开销（KV Cache），随上下文拉长迅速膨胀。DeepSeek 的多头潜在注意力（MLA）、分组查询注意力（GQA）、滑动窗口及稀疏索引器均旨在大幅压缩 KV Cache 成本。 |
| **PPO 与 GRPO** | 两种主流策略梯度强化学习算法。GRPO（组相对策略优化）通过对同一题目采样多条回答并按组内相对得分计算优势，省去了独立评论家模型，但要求题目难度适中（全对或全错都无法产生有效梯度信号）。 |
| **PRM 与 Value Functions** | 过程奖励模型（Process Reward Model）为推理链的每一步中间过程打分，价值函数（Value Function）则为每个生成的 token 估值；二者代表从只看结果的 RLVR 1.0 迈向细粒度监督 RLVR 2.0 的前沿探索。 |
| **Rubrics / LLM-as-a-judge** | 面对科学发现等无唯一标准答案的开放题，先让裁判大模型制定细化评分细则（Rubrics），再据此给多次尝试打分，从而把 RLVR 的试错机制推广到数学与代码之外的领域。 |
| **Text Diffusion（文本扩散模型）** | 借鉴图像扩散与 BERT 双向填空思路，从随机掩码文本出发通过多步并行去噪同时生成大段文本（如 Gemini Diffusion）。在高速生成长代码 Diff 上潜力显著，但难以在中途自然插入外部工具调用。 |
| **Continual Learning（持续学习）** | 指模型在部署后持续、高频地更新自身权重以从新反馈中学习（区别于不改权重、仅靠往提示词里塞历史信息的上下文学习 In-context Learning）。受限于高昂成本与灾难性遗忘，目前仅在全局迭代或局部 LoRA 层面有限应用。 |
| **Context Compaction（上下文压缩）** | 长程编程或办公 Agent 在对话逼近上下文上限时，自动将十万级 token 历史摘要压缩为精炼要点的机制。前沿研究正将“何时压缩、如何压缩”纳入 RL 动作空间进行联合优化。 |
| **Recursive Language Models（递归语言模型）** | 一种突破超长上下文瓶颈的新思路：不把全部超长文本一次性塞进单个窗口，而是让主模型自主拆分任务并递归调用子模型结合工具分别求解，最后汇总结果。 |
| **Jagged Intelligence（锯齿状智能）** | 形容当前大模型能力极不均衡的特征：在前端网页、竞赛数学或单元测试沙盒里表现超人，却在缺乏训练数据的分布式训练调试、桌面鼠标操控或常识边界上频繁犯错。 |
| **Prefill（预填充）与 Decode（解码）** | 大模型推理的两个阶段：Prefill 负责一次性并行处理输入提示词，属于计算密集型（拼矩阵乘法 FLOPS）；Decode 逐词生成输出并反复读写 KV Cache，属于显存带宽密集型。英伟达 Vera Rubin 等新硬件正针对二者做芯片分化设计。 |
| **AI Slop（AI 垃圾内容）** | 泛指借助大模型低成本批量制造、缺乏人类筛选与真实洞见的低质网页、水文与代码 PR。节目认为其泛滥最终会大幅推高线下真人连接、可信信源与人类原生水印的溢价。 |
