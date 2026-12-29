# 人物与术语速查（#63 · Manus 出售前最后访谈）

> **快速切换**：核心观点提炼见 [[tab:digest|精华摘要]]，六章深度对话见 [[tab:transcript|精编文稿]]，零删节原录见 [[tab:verbatim|完整逐字稿]]。

## 关键人物与机构

| 人物 / 机构 | 身份与节目中的核心脉络 |
| :--- | :--- |
| **季逸超（Peak）** | 本期嘉宾，Manus 联合创始人兼首席科学家。北大物理系教授与中关村连续创业者之子；高中靠猛犸浏览器（Mammoth）出海赚 30 多万美元，后创立开放信息抽取引擎 Magi；2024 年 3 月加入蝴蝶效应主导 Manus 核心技术架构。 |
| **肖弘（Red）** | 蝴蝶效应（Butterfly Effect）创始人兼 CEO，Monica 与 Manus 的掌舵人。季逸超评价其在中国乃至全球 AI 创始人中极其稀缺的品质是“极其正常、身心健康、尊重常识”，也是产品最终决策拍板人。 |
| **蝴蝶效应六人合伙班底** | 除肖弘（CEO）与季逸超（首席科学家）外，还包括 CPO **张涛**（曾历豌豆荚、神策数据、光年之外，提出 Wide Research）、CTO **潘潘**、CMO **惠杰**（与 Red、潘潘为 Monica 原始创始人）及负责运营财务的 **CZ**。 |
| **张小珺** | 《张小珺 Jùn｜商业访谈录》（语言即世界工作室）主持人。于 2025 年 12 月 1 日录制本期访谈，Meta 宣布全资收购 Manus 当日凌晨上线。 |
| **Meta & 杨立昆 / 田渊栋** | 节目上线凌晨宣布全资收购 Manus。录制当时季逸超点评杨立昆（Yann LeCun）离开或许帮 Meta 解放了思想负担；并高度评价田渊栋在 Latent Reasoning（Coconut）与 StreamingLLM 上的务实突破。 |
| **真格基金与徐小平** | 季逸超早期天使投资方与 2022–2023 年担任 EIR 的机构，以“不管你干什么”的长期信任承诺促成其高中后创业及后续结识肖弘。 |
| **The Browser Company（Arc）** | 美国明星浏览器创业公司，创始人 Josh Miller 宣布停更极客热爱的 Arc（“连亲戚朋友都说服不了换掉 Chrome”），成为蝴蝶效应 2024 年 9 月痛砍 AI 浏览器的关键外部印证。 |
| **Anthropic & Mike Krieger** | Claude 背后厂商，季逸超认为其在真实多轮 Agent Coding 遥遥领先（Opus 4.5 被低估），前 Instagram 联创 Mike Krieger 任 CPO 后显著拉升了 Claude Code、MCP 与 Claude Skills 的产品力。 |
| **Google DeepMind & GCP** | Gemini 背后团队与云平台。多模态输入与搜索索引断层领先；3 月算力风暴时跨区“物理搬卡”救火，季逸超亦亲自参与设计了 Gemini 的可控并行函数调用 Schema。 |
| **Cursor（Anysphere）** | 启发 Manus 诞生的关键参考公司。非程序员同事用 Cursor 写博客与分析数据，令团队顿悟“编程是解决通用任务的媒介”；后推出自研模型 Composer 1 印证应用向模型合流。 |
| **姚顺宇 & 杨植麟** | 先后做客张小珺节目的两位核心 AI 研究者与创始人。季逸超高度认同姚顺宇的 ReAct、“下半场”与“大厂抄小公司”，但正面反驳杨植麟称不训模型的 Agent 是“逆向工程”的观点。 |
| **Thinking Machines Lab（Tinker）** | Mira Murati 创立的 AI 公司。季逸超已试用其四组抽象的 Tinker API，认为非常适合中小团队做研究实验，但现阶段成本仍偏高。 |
| **Scale AI（RLI）** | 数据与评测机构，推出严格按“真实客户愿付费交付”评判的 Remote Labor Index（RLI），Manus 以 2.5% 完成率位居全球 SOTA。 |

## 核心技术与概念

- **Mens et Manus（心与手）**：MIT 拉丁语校训，亦是 Manus 命名由来。业界聚焦“心（大脑智力）”，但再强的模型若无外部执行环境仍是“缸中之脑”；Manus 旨在为智能配上一双触及真实世界的“手”。
- **AirBnB（Browser in Browser in the Air）**：Manus 2024 年 9 月底内部立项代号，意指将浏览器与执行环境彻底搬上云端，解决本地端侧算力弱、人机抢屏幕及笔记本休眠中断长程任务的三大痛点。
- **地壳级厚壳（三元 Agent 架构）**：季逸超反击“套壳论”的核心比喻。传统 Chatbot 仅有“用户—模型”二元交互（如 Monica 像“生鱼片”），而 Agent 引入独立 **Runtime（运行环境）** 作为第三极，构成工艺极重的“四川水煮鱼 / 地壳级厚壳”。
- **Firecracker 全虚拟化沙盒**：Manus 放弃绑定 Linux cgroup 的 Docker 容器，转用轻量级全虚拟化技术 Firecracker，为每个会话分配一次性独立虚拟机，借此兼容 Windows 专业软件生态并实现“个人云计算”。
- **Wide Research（广域研究）**：由张涛在飞机上构思、依托沙盒横向扩展（`scale out`）实现的能力——面对上百项批量调研任务（如搜集整批 YC 创业公司 CEO 与邮箱），同时拉起 100+ 沙盒并行处理再汇总，破除单上下文烂尾问题。
- **100:1–1000:1 Token 负载比**：Transformer 输入（Prefilling）为计算受限、输出（Decoding）为带宽受限。Agent 在 ReAct 只增上下文中反复前向计算，将 Chatbot 约 3:1 的输入输出比剧烈推高至百倍乃至千倍，直接引发 3 月全球云厂商算力告急。
- **纯血派 Agent 与 The Bitter Lesson**：源自 Rich Sutton《苦涩的教训》，主张以通用智能与更大算力替代人工护栏与僵化 Agentic Workflow。Manus 坚持用“看图自修”等原子能力激发组合拳网络效应，而非堆砌特化 Prompt 稀释多样性。
- **Weak-to-Strong 消融评测法**：Manus Agent Team 的核心工程方法论——锁死当前 Agent 框架，选取同源家族强弱两代模型跑相同基准，持续调优框架以最大化强弱得分差值 `Δ`，确保未来基座跃迁红利被充分吸收。
- **Compaction Awareness（压缩意识）**：季逸超颠覆自己 2023 年长文本预判的“暴论”——200K 以上窗口不再关键，真正重要的是训练模型主动将信息卸载（Offload）至文件系统，并理解上下文压缩后信息并非凭空消失。
- **Interleaved Thinking / TIR（交错式思考 / 工具集成推理）**：区别于 o 系列单轮“缸中之脑”长思维链（易导致指令遵循下降与工具调用幻觉），要求模型在 ReAct 每轮观测之间穿插短暂推理，动态修正下一步动作。
- **Context Pressure 与 EOS 焦躁症**：为 Chatbot 单轮作答对齐的模型在长程 Agent 链路中随上下文变长感受到压力，过早提高结束符（EOS）输出概率，典型表现为后期仓促堆砌敷衍的 Bullet Points。
- **非污染 MCP 调用与三级降级协议**：为防动态增删 MCP 工具破坏前缀 KV Cache 命中率、拉爆成本，Manus 采用不污染原生 Action Space 的代码方式调 MCP，并按“优先 MCP → 读文档写 API → 浏览器模拟操作”逐级向下兼容。
- **GPA 混合决策制与 BDFL**：蝴蝶效应合伙团队摒弃“投票异化共识”的管理框架——Goal（目标）由 BDFL（仁慈的终身独裁者）拍板，Priority（优先级）专制结合民主，Alternative（方案）充分民主以扩宽决策动作空间。
- **无参集体反馈自演化（Parameter-free Self-evolving）**：区别于 Chatbot 靠“点 Retry”，Agent 用户会持续“教 Agent”与“帮 Agent 修”，应用层聚合海量轨迹中的失败模式并沉淀为系统原生能力，不改模型权重亦能越用越稳。
- **Remote Labor Index（RLI）**：Scale AI 推出的真实经济产出基准，检验 AI 能否交付让真实客户愿付费且无法分辨人机的远程工作。Manus 虽以 2.5% 登顶全球 SOTA，却也揭示出通用 Agent 仍处于庞大增长起跑线。
- **Latent Reasoning（Coconut）**：田渊栋团队的隐空间推理范式，避免文本 Token 空间采样的随机塌缩，在连续隐态并行探索多条路径，有望兼顾高推理效率、低用户延迟与长转短泛化。
