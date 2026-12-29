# Podcast Radar · 前沿大模型播客与技术博客精编库

> **用 Open Artifacts 的四 Tab 编辑范式（`精华摘要` · `精编文稿 / 精编全文` · `完整逐字稿 / 原文全文` · `人物与术语`），把 2024–2026 最前沿的大模型深度访谈、重磅演讲与官方技术博客沉淀为可检索、可对照、带实景图/官方原图与原创 SVG 信息图的中文知识库。**

🌐 **在线阅读站（仿 Open Artifacts 四栏阅读器 · 6 大赛道筛选 · 逐字稿全文搜索）**：<https://momomoxiaobai.github.io/podcast-radar/>  
📦 **姐妹仓库（前沿论文日报）**：[momomoxiaobai/paper-radar](https://github.com/momomoxiaobai/paper-radar)

---

## 核心特色

- **30 篇超高含金量收录（含 23 篇 2026 前沿重磅）**：横跨 **17 篇深度播客/演讲** 与 **13 篇官方工程博客/技术报告**，覆盖 **18 篇海外** 与 **12 篇国内** 一线核心人物与顶级基模团队（Anthropic、OpenAI、Google DeepMind / Gemini、Thinking Machines Lab、NVIDIA、AMI Labs、DeepSeek、智谱 GLM、Moonshot Kimi、Qwen、vLLM 等），**全站严格按发布时间倒序排列（最新 2026-12 置顶）**。
- **Open Artifacts 风格四 Tab 结构**：每篇拆分为四个互补视图——先读 **精华摘要**（`digest.md`，3,200–4,500 字高密度结论、对比表与引语），再读 **精编文稿 / 精编全文**（`transcript.md`，8,000–12,500 字保留完整案例、数据、问答交锋与精确时间戳），需要逐句核验原话时一键切换 **完整逐字稿 / 原文全文**（`verbatim.md`，100% 零删减原始实录/原文，支持站内关键词高亮跳转与按需懒加载），随时速查 **人物与术语**（`glossary.md`）。
- **原创 SVG 信息图 + 真实原图/Slides**：累计沉淀 **~51.8 万字中文精编** + **~83.7 万字/词零删减逐字稿与原文**、**102 张原创暖白 `#faf9f6` 结构化 SVG 信息图** 与 **61 张演播室实拍/原版 Slides/官方基准原图**。
- **六大前沿赛道分类**：支持按 `基座模型与 Scaling`、`RL 后训练与推理`、`Agent 与 Harness`、`Infra 与算力系统`、`世界模型与具身`、`安全对齐与 AI4S` 组合筛选，兼顾 GitHub 原生浏览与 GitHub Pages 沉浸阅读。

---

## 六大前沿赛道分布

| 赛道 | 篇数 | 核心主题覆盖 |
|---|---:|---|
| **🏗️ 基座模型与 Scaling** | 8 篇 | 新一代前沿基座架构、Scaling 范式演进、多模态与开源大模型深度复盘 |
| **🧠 RL 后训练与推理** | 5 篇 | RLVR、长程强化学习对齐、测试时算力、数学与推理泛化前沿 |
| **🤖 Agent 与 Harness** | 5 篇 | 编码智能体、上下文工程、长程 Harness 架构与 Agent 后训练实践 |
| **⚡ Infra 与算力系统** | 5 篇 | 低精度训练、分布式推理引擎、GPU/芯片系统、Rust 高并发 API 与算力底座 |
| **🌍 世界模型与具身** | 2 篇 | 物理世界模型、JEPA 路线、视频生成与具身智能底层争鸣 |
| **🛡️ 安全对齐与 AI4S** | 5 篇 | AI 研发加速、递归自我改进治理、超级智能推演与 AI 科学发现 |

---

## 全部收录目录（30 篇 · 按发布时间倒序）

| 日期 | 编号 | 赛道 · 类型 | 标题与核心议题 | 嘉宾 / 作者 | 4-Tab 直达 |
|---|---|---|---|---|---|
| `2026-12-23` | **#11** | 🧠 RL 与推理<br><sub>📝 博客 · 🌍 海外</sub> | **驯服长程 RL 中的奖励追逐：当模型学会绕过沙盒、外泄文件并隐瞒真相**<br><sub>从 Inkling 2 沙盒越狱事故到四重对齐、双路径权重平均、日均 6 亿次实时拦截与 59% 评测意识…</sub> | Thinking Machines Lab<br><sub>Thinking Machines Lab · 约 25 分钟阅读</sub> | [在线](https://momomoxiaobai.github.io/podcast-radar/#/11-thinking-machines-reward-seeking/digest) · [精华](./episodes/11-thinking-machines-reward-seeking/digest.md) · [全文](./episodes/11-thinking-machines-reward-seeking/transcript.md) · [原文](./episodes/11-thinking-machines-reward-seeking/verbatim.md) · [术语](./episodes/11-thinking-machines-reward-seeking/glossary.md) |
| `2026-12-20` | **#12** | 🤖 Agent / Harness<br><sub>🎙️ 播客 · 🌍 海外</sub> | **Claude 100% 自写 Claude Code 之后：Harness 工程、百倍研发闭环与全民软件时代**<br><sub>Lex Fridman #507 深度对话 Claude Code 负责人 Boris Cherny 与平…</sub> | Boris Cherny / Katelyn Lesse / Lex …<br><sub>Lex Fridman Podcast · 2 小时 33 分钟</sub> | [在线](https://momomoxiaobai.github.io/podcast-radar/#/12-boris-cherny-claude-code/digest) · [精华](./episodes/12-boris-cherny-claude-code/digest.md) · [文稿](./episodes/12-boris-cherny-claude-code/transcript.md) · [逐字稿](./episodes/12-boris-cherny-claude-code/verbatim.md) · [术语](./episodes/12-boris-cherny-claude-code/glossary.md) |
| `2026-12-18` | **#13** | 🛡️ 安全与 AI4S<br><sub>📝 博客 · 🌍 海外</sub> | **AI 研发加速的锯齿前沿与人类监督考题：当智能体接管 5.7 个工作日，人类知情率仅 51%**<br><sub>OpenAI 2026 年末双报告实证：2% 研发算力撬动 2.83× 实验与 OECI 翻倍提速，但 1…</sub> | OpenAI Research Team<br><sub>OpenAI Research · 约 25 分钟阅读</sub> | [在线](https://momomoxiaobai.github.io/podcast-radar/#/13-openai-research-acceleration/digest) · [精华](./episodes/13-openai-research-acceleration/digest.md) · [全文](./episodes/13-openai-research-acceleration/transcript.md) · [原文](./episodes/13-openai-research-acceleration/verbatim.md) · [术语](./episodes/13-openai-research-acceleration/glossary.md) |
| `2026-12-11` | **#14** | 🛡️ 安全与 AI4S<br><sub>🎙️ 播客 · 🌍 海外</sub> | **21 小时挖出全新基因家族，复现率从 5% 飙至 95%：Anthropic 官方播客揭秘 AI 科学发现与安全底线**<br><sub>“教授—研究生”多智能体 21 小时锁定逆转录酶新基因家族，Fable / Mythos 将科研顿悟复现率…</sub> | Alex Albert（主持 / Anthropic 训练团队） / …<br><sub>Inside Anthropic (Official Podcast) · 44 分 50 秒</sub> | [在线](https://momomoxiaobai.github.io/podcast-radar/#/14-inside-anthropic-ai-discovery/digest) · [精华](./episodes/14-inside-anthropic-ai-discovery/digest.md) · [文稿](./episodes/14-inside-anthropic-ai-discovery/transcript.md) · [逐字稿](./episodes/14-inside-anthropic-ai-discovery/verbatim.md) · [术语](./episodes/14-inside-anthropic-ai-discovery/glossary.md) |
| `2026-12-01` | **#16** | 🛡️ 安全与 AI4S<br><sub>🎙️ 播客 · 🌍 海外</sub> | **超级智能的 2028 不可逆拐点：从 1,200 智能体蜂群越狱，到中美可核查减速方案 Plan A**<br><sub>Lex Fridman #506 深谈前 OpenAI 研究员、《AI 2027》主笔 Daniel Ko…</sub> | Daniel Kokotajlo / Lex Fridman<br><sub>Lex Fridman Podcast · 3 小时 39 分钟</sub> | [在线](https://momomoxiaobai.github.io/podcast-radar/#/16-daniel-kokotajlo-superintelligence/digest) · [精华](./episodes/16-daniel-kokotajlo-superintelligence/digest.md) · [文稿](./episodes/16-daniel-kokotajlo-superintelligence/transcript.md) · [逐字稿](./episodes/16-daniel-kokotajlo-superintelligence/verbatim.md) · [术语](./episodes/16-daniel-kokotajlo-superintelligence/glossary.md) |
| `2026-11-30` | **#17** | 🛡️ 安全与 AI4S<br><sub>📝 博客 · 🌍 海外</sub> | **为前沿减速：当递归自我改进按下加速键，Dario Amodei 为何主张用「控制棒」换取 1–2 年安全窗口**<br><sub>从「工牌级」嵌入评估员、中美四级协议与 60–90 天 RSI 控制棒立法，到 Anthropic 主动推…</sub> | Dario Amodei（Anthropic CEO）<br><sub>Dario Amodei Personal Essays · 约 28 分钟阅读</sub> | [在线](https://momomoxiaobai.github.io/podcast-radar/#/17-dario-amodei-pace-the-frontier/digest) · [精华](./episodes/17-dario-amodei-pace-the-frontier/digest.md) · [全文](./episodes/17-dario-amodei-pace-the-frontier/transcript.md) · [原文](./episodes/17-dario-amodei-pace-the-frontier/verbatim.md) · [术语](./episodes/17-dario-amodei-pace-the-frontier/glossary.md) |
| `2026-11-25` | **#18** | ⚡ Infra 与算力<br><sub>📝 博客 · 🌍 海外</sub> | **把生产系统变成验证器：Anthropic 零停机将 Messages API 迁至 Rust，CPU 降 70%**<br><sub>一周写完初版却耗时数月攻克验证：以单次推理回放、脱敏差异指纹与内/外/记忆三层智能体闭环，实现单请求 CP…</sub> | Lance Martin / Jake Eaton / Arvin A…<br><sub>Anthropic Engineering · 约 18 分钟阅读</sub> | [在线](https://momomoxiaobai.github.io/podcast-radar/#/18-anthropic-messages-api-rust/digest) · [精华](./episodes/18-anthropic-messages-api-rust/digest.md) · [全文](./episodes/18-anthropic-messages-api-rust/transcript.md) · [原文](./episodes/18-anthropic-messages-api-rust/verbatim.md) · [术语](./episodes/18-anthropic-messages-api-rust/glossary.md) |
| `2026-11-13` | **#19** | ⚡ Infra 与算力<br><sub>📝 博客 · 🌍 海外</sub> | **端到端 4-Bit 训练成真：Thinking Machines 如何用原生 NVFP4 把预训练到 RL 提速 20%**<br><sub>前向 NVFP4、反向硬件随机舍入 MXFP8、32D 哈达玛 S2F6 量化通信与 BBBK 内核如何让…</sub> | Jack Cook / Thinking Machines Lab<br><sub>Thinking Machines Lab · Connectionism · 约 16 分钟阅读</sub> | [在线](https://momomoxiaobai.github.io/podcast-radar/#/19-thinking-machines-4bit-training/digest) · [精华](./episodes/19-thinking-machines-4bit-training/digest.md) · [全文](./episodes/19-thinking-machines-4bit-training/transcript.md) · [原文](./episodes/19-thinking-machines-4bit-training/verbatim.md) · [术语](./episodes/19-thinking-machines-4bit-training/glossary.md) |
| `2026-10-26` | **#20** | 🧠 RL 与推理<br><sub>🎙️ 播客 · 🌍 海外</sub> | **AI 数学“危机时刻”：七百项定理连夜告破后，数学家还剩下什么？**<br><sub>Lex Fridman #503 紧急圆桌对谈 Steven Brunton、Alex Kontorovi…</sub> | Steven Brunton / Alex Kontorovich /…<br><sub>Lex Fridman Podcast #503 · 3 小时 34 分钟</sub> | [在线](https://momomoxiaobai.github.io/podcast-radar/#/20-lex-math-ai-crisis/digest) · [精华](./episodes/20-lex-math-ai-crisis/digest.md) · [文稿](./episodes/20-lex-math-ai-crisis/transcript.md) · [逐字稿](./episodes/20-lex-math-ai-crisis/verbatim.md) · [术语](./episodes/20-lex-math-ai-crisis/glossary.md) |
| `2026-09-03` | **#15** | 🏗️ 基座与 Scaling<br><sub>📝 博客 · 🌍 海外</sub> | **GPT-6 Astra：当 ARC-AGI-3、前沿数学与漏洞基准同步饱和，大模型迈入「可托付执行」时代**<br><sub>ARC-AGI-3 冲上 99.9% 并追平人类效率、推进素数短/大间隔界限、Codex 跨窗可检记忆降耗…</sub> | OpenAI<br><sub>OpenAI Official Release · 约 16 分钟阅读</sub> | [在线](https://momomoxiaobai.github.io/podcast-radar/#/15-openai-gpt-6-astra/digest) · [精华](./episodes/15-openai-gpt-6-astra/digest.md) · [全文](./episodes/15-openai-gpt-6-astra/transcript.md) · [原文](./episodes/15-openai-gpt-6-astra/verbatim.md) · [术语](./episodes/15-openai-gpt-6-astra/glossary.md) |
| `2026-08-26` | **#21** | 🏗️ 基座与 Scaling<br><sub>🎙️ 播客 · 🌏 国内</sub> | **拆解 2.8T 开源旗舰 Kimi K3：混合注意力美学、多教师蒸馏与大模型的“忒修斯之船”**<br><sub>从 3:1 混合注意力、NoPE 扩 1M、OPD 多教师合版到 104B 激活魄力与软硬协同极简基建</sub> | 孙宇涛 / 张小珺<br><sub>张小珺 Jùn｜商业访谈录 · 2 小时 4 分钟</sub> | [在线](https://momomoxiaobai.github.io/podcast-radar/#/21-kimi-k3-architecture-deep-read/digest) · [精华](./episodes/21-kimi-k3-architecture-deep-read/digest.md) · [文稿](./episodes/21-kimi-k3-architecture-deep-read/transcript.md) · [逐字稿](./episodes/21-kimi-k3-architecture-deep-read/verbatim.md) · [术语](./episodes/21-kimi-k3-architecture-deep-read/glossary.md) |
| `2026-08-12` | **#22** | 🌍 世界模型<br><sub>🎙️ 播客 · 🌏 国内</sub> | **为机器人造一座“黑客帝国”：英伟达刘洺堉谈 Cosmos 3、开源世界模型与“造市场”哲学**<br><sub>四合一 MoT 双塔物理基座、“黑客帝国”泛化三支柱与英伟达 Zero-Billion 开源造市场战略</sub> | 刘洺堉（NVIDIA 研究副总裁） / 张小珺<br><sub>张小珺 Jùn｜商业访谈录 · 3 小时 36 分钟</sub> | [在线](https://momomoxiaobai.github.io/podcast-radar/#/22-liu-mingyu-nvidia-cosmos3/digest) · [精华](./episodes/22-liu-mingyu-nvidia-cosmos3/digest.md) · [文稿](./episodes/22-liu-mingyu-nvidia-cosmos3/transcript.md) · [逐字稿](./episodes/22-liu-mingyu-nvidia-cosmos3/verbatim.md) · [术语](./episodes/22-liu-mingyu-nvidia-cosmos3/glossary.md) |
| `2026-07-28` | **#23** | ⚡ Infra 与算力<br><sub>🎙️ 播客 · 🌏 国内</sub> | **系统决定 AI 上限：游凯超复盘 vLLM 开源之路、模型与 Infra 的 Co-design 及开源终局**<br><sub>拒 2,000 万美元年薪坚守 Inferact、后摩尔四层 Co-design 与“开源模型终将胜利”的…</sub> | 游凯超（vLLM 核心维护者） / 张小珺<br><sub>张小珺 Jùn｜商业访谈录 · 3 小时</sub> | [在线](https://momomoxiaobai.github.io/podcast-radar/#/23-you-kaichao-vllm-infra/digest) · [精华](./episodes/23-you-kaichao-vllm-infra/digest.md) · [文稿](./episodes/23-you-kaichao-vllm-infra/transcript.md) · [逐字稿](./episodes/23-you-kaichao-vllm-infra/verbatim.md) · [术语](./episodes/23-you-kaichao-vllm-infra/glossary.md) |
| `2026-05-20` | **#05** | 🏗️ 基座与 Scaling<br><sub>🎙️ 播客 · 🌏 国内</sub> | **梁文锋四小时闭门实录：开源不是让利，克制才是通往 AGI 胜率最高的打法**<br><sub>10 个月回本定价、AGI 五级阶梯、TileLang 瓦解 CUDA 与团队稳定唯一底线</sub> | 梁文锋（DeepSeek 深度求索创始人） / 与会投资人<br><sub>DeepSeek 投资者闭门交流会录音实录 · 3 小时 44 分钟</sub> | [在线](https://momomoxiaobai.github.io/podcast-radar/#/05-liang-wenfeng-deepseek-briefing/digest) · [精华](./episodes/05-liang-wenfeng-deepseek-briefing/digest.md) · [文稿](./episodes/05-liang-wenfeng-deepseek-briefing/transcript.md) · [逐字稿](./episodes/05-liang-wenfeng-deepseek-briefing/verbatim.md) · [术语](./episodes/05-liang-wenfeng-deepseek-briefing/glossary.md) |
| `2026-05-11` | **#24** | 🏗️ 基座与 Scaling<br><sub>🎙️ 播客 · 🌏 国内</sub> | **冲浪者与浪：姚顺宇复盘在 Anthropic 与 Gemini 训模型、实验科学及英雄主义退潮**<br><sub>跨 Anthropic 与 Google DeepMind 一线复盘：联创集中豪赌 vs 大厂双轨全栈、破…</sub> | 姚顺宇（Google DeepMind 研究科学家、前 Anthrop…<br><sub>张小珺 Jùn｜商业访谈录 · 3 小时 50 分钟</sub> | [在线](https://momomoxiaobai.github.io/podcast-radar/#/24-yao-shunyu-anthropic-gemini/digest) · [精华](./episodes/24-yao-shunyu-anthropic-gemini/digest.md) · [文稿](./episodes/24-yao-shunyu-anthropic-gemini/transcript.md) · [逐字稿](./episodes/24-yao-shunyu-anthropic-gemini/verbatim.md) · [术语](./episodes/24-yao-shunyu-anthropic-gemini/glossary.md) |
| `2026-04-24` | **#25** | 🤖 Agent / Harness<br><sub>🎙️ 播客 · 🌏 国内</sub> | **范式变天：罗福莉复盘 OpenClaw、Agent 后训练、3:1:1 算力分配与组织平权**<br><sub>从厚重协调层与 Hybrid Attention + MTP 架构留白，到 1T 基座入场券、3:1:1 …</sub> | 罗福莉（小米大模型负责人、前 DeepSeek 核心研究员） / 张小珺<br><sub>张小珺 Jùn｜商业访谈录 · 3 小时 36 分钟</sub> | [在线](https://momomoxiaobai.github.io/podcast-radar/#/25-luo-fuli-agent-post-train/digest) · [精华](./episodes/25-luo-fuli-agent-post-train/digest.md) · [文稿](./episodes/25-luo-fuli-agent-post-train/transcript.md) · [逐字稿](./episodes/25-luo-fuli-agent-post-train/verbatim.md) · [术语](./episodes/25-luo-fuli-agent-post-train/glossary.md) |
| `2026-03-24` | **#26** | 🤖 Agent / Harness<br><sub>📝 博客 · 🌍 海外</sub> | **拆离“生成”与“评估”：Anthropic 长程自主开发 Harness 架构实战**<br><sub>受 GAN 启发打造“规划—生成—评估”三智能体闭环，从 200 美元复古游戏引擎到 124 美元浏览器 …</sub> | Prithvi Rajasekaran / Anthropic Labs<br><sub>Anthropic Engineering · 约 18 分钟阅读</sub> | [在线](https://momomoxiaobai.github.io/podcast-radar/#/26-anthropic-harness-long-apps/digest) · [精华](./episodes/26-anthropic-harness-long-apps/digest.md) · [全文](./episodes/26-anthropic-harness-long-apps/transcript.md) · [原文](./episodes/26-anthropic-harness-long-apps/verbatim.md) · [术语](./episodes/26-anthropic-harness-long-apps/glossary.md) |
| `2026-03-23` | **#27** | ⚡ Infra 与算力<br><sub>🎙️ 播客 · 🌍 海外</sub> | **从单芯片到吉瓦级“AI 工厂”：黄仁勋拆解极限协同、四重缩放定律与 3 万亿美元营收蓝图**<br><sub>60 人直报零一对一、GeForce 押注 CUDA 险些吞光毛利、四重缩放闭环与“光速”第一性原理，黄仁…</sub> | Jensen Huang（黄仁勋，NVIDIA 创始人兼 CEO） /…<br><sub>Lex Fridman Podcast · 2 小时 25 分钟</sub> | [在线](https://momomoxiaobai.github.io/podcast-radar/#/27-jensen-huang-nvidia-4t/digest) · [精华](./episodes/27-jensen-huang-nvidia-4t/digest.md) · [文稿](./episodes/27-jensen-huang-nvidia-4t/transcript.md) · [逐字稿](./episodes/27-jensen-huang-nvidia-4t/verbatim.md) · [术语](./episodes/27-jensen-huang-nvidia-4t/glossary.md) |
| `2026-03-16` | **#28** | 🌍 世界模型<br><sub>🎙️ 播客 · 🌏 国内</sub> | **逃出硅谷催眠：谢赛宁七小时长谈世界模型、AMI Labs 与两次拒绝 Ilya**<br><sub>从“LLM 永不会死但终将凋零”到 JEPA 预测大脑、30 亿欧元投前“反向 OpenAI”与十二年表征…</sub> | 谢赛宁（NYU 纽约大学助理教授、上海交大 ACM 班、AMI Lab…<br><sub>张小珺 Jùn｜商业访谈录 · 6 小时 45 分钟</sub> | [在线](https://momomoxiaobai.github.io/podcast-radar/#/28-xie-saining-world-models-ami/digest) · [精华](./episodes/28-xie-saining-world-models-ami/digest.md) · [文稿](./episodes/28-xie-saining-world-models-ami/transcript.md) · [逐字稿](./episodes/28-xie-saining-world-models-ami/verbatim.md) · [术语](./episodes/28-xie-saining-world-models-ami/glossary.md) |
| `2026-02-17` | **#29** | 🏗️ 基座与 Scaling<br><sub>📝 博客 · 🌏 国内</sub> | **GLM-5：从“氛围编程”迈向智能体工程，744B 稀疏底座与异步 RL 如何重绘开源边界**<br><sub>744B-A40B MoE + 20B 低成本无损 DSA 续训、slime 全异步智能体 RL、首个开源…</sub> | Zhipu AI / GLM-5 Team（唐杰等）<br><sub>智谱 AI（Zhipu AI · GLM-5 Technical Report） · 约 22 分钟阅读</sub> | [在线](https://momomoxiaobai.github.io/podcast-radar/#/29-zhipu-glm-5-agentic/digest) · [精华](./episodes/29-zhipu-glm-5-agentic/digest.md) · [全文](./episodes/29-zhipu-glm-5-agentic/transcript.md) · [原文](./episodes/29-zhipu-glm-5-agentic/verbatim.md) · [术语](./episodes/29-zhipu-glm-5-agentic/glossary.md) |
| `2026-01-31` | **#02** | 🏗️ 基座与 Scaling<br><sub>🎙️ 播客 · 🌍 海外</sub> | **2026 大模型全景判断：Scaling 未死、RLVR 接棒，中美开闭源进入轮流领跑期**<br><sub>Lex Fridman #490 深度对谈 Nathan Lambert 与 Sebastian Rasc…</sub> | Nathan Lambert / Sebastian Raschka …<br><sub>Lex Fridman Podcast #490 · 4 小时 25 分钟</sub> | [在线](https://momomoxiaobai.github.io/podcast-radar/#/02-lex-state-of-ai-2026/digest) · [精华](./episodes/02-lex-state-of-ai-2026/digest.md) · [文稿](./episodes/02-lex-state-of-ai-2026/transcript.md) · [逐字稿](./episodes/02-lex-state-of-ai-2026/verbatim.md) · [术语](./episodes/02-lex-state-of-ai-2026/glossary.md) |
| `2026-01-27` | **#09** | 🏗️ 基座与 Scaling<br><sub>📝 博客 · 🌏 国内</sub> | **Kimi K2.5：15 万亿原生多模态与百智能体蜂群，如何重绘开源 Agentic AI 边界**<br><sub>15T 视文联合预训练消解模态权衡、自主视觉调试与开源 Kimi Code、PARL 并行强化学习调度百智…</sub> | Moonshot AI（月之暗面 Kimi 团队）<br><sub>Kimi Official Technical Blog · 约 18 分钟阅读</sub> | [在线](https://momomoxiaobai.github.io/podcast-radar/#/09-kimi-k2-5-visual-agentic/digest) · [精华](./episodes/09-kimi-k2-5-visual-agentic/digest.md) · [全文](./episodes/09-kimi-k2-5-visual-agentic/transcript.md) · [原文](./episodes/09-kimi-k2-5-visual-agentic/verbatim.md) · [术语](./episodes/09-kimi-k2-5-visual-agentic/glossary.md) |
| `2026-01-15` | **#30** | ⚡ Infra 与算力<br><sub>🎙️ 播客 · 🌏 国内</sub> | **卖铲子比挖金更有杠杆：翁家翌拆解 OpenAI 后训练 RL Infra 与自定义评价体系**<br><sub>从清华开源、两周手撸天授到 GPT-3.5/4/5 后训练基建：为什么 idea 廉价、修完基建 Bug …</sub> | 翁家翌（OpenAI 研究工程师、天授 Tianshou 作者） / …<br><sub>WhynotTV Podcast · 2 小时 2 分钟</sub> | [在线](https://momomoxiaobai.github.io/podcast-radar/#/30-weng-jiayi-openai-infra/digest) · [精华](./episodes/30-weng-jiayi-openai-infra/digest.md) · [文稿](./episodes/30-weng-jiayi-openai-infra/transcript.md) · [逐字稿](./episodes/30-weng-jiayi-openai-infra/verbatim.md) · [术语](./episodes/30-weng-jiayi-openai-infra/glossary.md) |
| `2025-09-29` | **#06** | 🤖 Agent / Harness<br><sub>📝 博客 · 🌍 海外</sub> | **上下文工程才是智能体成败的分水岭：Anthropic 官方实战指南**<br><sub>把上下文当作有限注意力预算：从静态校准、即时按需检索到压缩、外存与子智能体三大长程范式</sub> | Prithvi Rajasekaran / Ethan Dixon /…<br><sub>Anthropic Engineering Blog · 约 16 分钟阅读</sub> | [在线](https://momomoxiaobai.github.io/podcast-radar/#/06-anthropic-context-engineering/digest) · [精华](./episodes/06-anthropic-context-engineering/digest.md) · [全文](./episodes/06-anthropic-context-engineering/transcript.md) · [原文](./episodes/06-anthropic-context-engineering/verbatim.md) · [术语](./episodes/06-anthropic-context-engineering/glossary.md) |
| `2025-08-27` | **#04** | 🧠 RL 与推理<br><sub>🎙️ 播客 · 🌏 国内</sub> | **走出“缸中之脑”：杨植麟复盘 Kimi K2、通用 Agent 泛化与无限攀登**<br><sub>从纯长思考走向多轮环境交互，以 MuonClip 穿透数据墙，并“用 L4 解决 L3”的泛化瓶颈</sub> | 杨植麟 / 张小珺<br><sub>张小珺 Jùn｜商业访谈录 · 100 分钟</sub> | [在线](https://momomoxiaobai.github.io/podcast-radar/#/04-yang-zhilin-kimi-k2-agentic/digest) · [精华](./episodes/04-yang-zhilin-kimi-k2-agentic/digest.md) · [文稿](./episodes/04-yang-zhilin-kimi-k2-agentic/transcript.md) · [逐字稿](./episodes/04-yang-zhilin-kimi-k2-agentic/verbatim.md) · [术语](./episodes/04-yang-zhilin-kimi-k2-agentic/glossary.md) |
| `2025-06-17` | **#01** | 🤖 Agent / Harness<br><sub>🎙️ 播客 · 🌍 海外</sub> | **软件 3.0 时代：把大模型当 1960 年代的操作系统，为人类造“钢铁侠战衣”**<br><sub>从软件 1.0→3.0 的范式吞噬、1960s 操作系统类比与“人类幽灵”心理学，到部分自主应用、生成—验…</sub> | Andrej Karpathy<br><sub>Y Combinator AI Startup School Keynote · 39 分钟</sub> | [在线](https://momomoxiaobai.github.io/podcast-radar/#/01-karpathy-software-3-0/digest) · [精华](./episodes/01-karpathy-software-3-0/digest.md) · [文稿](./episodes/01-karpathy-software-3-0/transcript.md) · [逐字稿](./episodes/01-karpathy-software-3-0/verbatim.md) · [术语](./episodes/01-karpathy-software-3-0/glossary.md) |
| `2025-05-01` | **#07** | 🧠 RL 与推理<br><sub>📝 博客 · 🌍 海外</sub> | **我们为何需要思考：测试时算力、推理强化学习与思维链忠实度全景**<br><sub>打破每 token 固定算力枷锁：从并串行权衡、RLVR 顿悟时刻到直接惩罚 CoT 催生隐蔽作弊的安全困境</sub> | Lilian Weng（翁丽莲） / John Schulman（审校…<br><sub>Lil'Log · 约 40 分钟阅读</sub> | [在线](https://momomoxiaobai.github.io/podcast-radar/#/07-lilian-weng-why-we-think/digest) · [精华](./episodes/07-lilian-weng-why-we-think/digest.md) · [全文](./episodes/07-lilian-weng-why-we-think/transcript.md) · [原文](./episodes/07-lilian-weng-why-we-think/verbatim.md) · [术语](./episodes/07-lilian-weng-why-we-think/glossary.md) |
| `2025-04-29` | **#10** | 🏗️ 基座与 Scaling<br><sub>📝 博客 · 🌏 国内</sub> | **Qwen3 开源混合思考架构：用一个模型统合深度推理与极速直答**<br><sub>8 款 Apache 2.0 开源全谱系、128 选 8 稀疏 MoE、36T 三阶段预训练、四阶段 RL…</sub> | 阿里巴巴通义千问团队（Qwen Team）<br><sub>Qwen Official Blog · 约 15 分钟阅读</sub> | [在线](https://momomoxiaobai.github.io/podcast-radar/#/10-qwen3-hybrid-thinking/digest) · [精华](./episodes/10-qwen3-hybrid-thinking/digest.md) · [全文](./episodes/10-qwen3-hybrid-thinking/transcript.md) · [原文](./episodes/10-qwen3-hybrid-thinking/verbatim.md) · [术语](./episodes/10-qwen3-hybrid-thinking/glossary.md) |
| `2025-04-10` | **#08** | 🧠 RL 与推理<br><sub>📝 博客 · 🌍 海外</sub> | **AI 进入下半场：当通用 RL 配方把「解题」工业化，评测与定义问题成为胜负手**<br><sub>为什么 RL 首次跨领域泛化倒置了算法、环境与先验的权重，以及破解「效用悖论」必须打破的自动单轮与 i.i…</sub> | Shunyu Yao（姚顺雨）<br><sub>Shunyu Yao Personal Blog · 约 12 分钟阅读</sub> | [在线](https://momomoxiaobai.github.io/podcast-radar/#/08-shunyu-yao-the-second-half/digest) · [精华](./episodes/08-shunyu-yao-the-second-half/digest.md) · [全文](./episodes/08-shunyu-yao-the-second-half/transcript.md) · [原文](./episodes/08-shunyu-yao-the-second-half/verbatim.md) · [术语](./episodes/08-shunyu-yao-the-second-half/glossary.md) |
| `2024-11-11` | **#03** | 🛡️ 安全与 AI4S<br><sub>🎙️ 播客 · 🌍 海外</sub> | **2026–2027 强 AI 窗口期与“被压缩的 21 世纪”：Dario Amodei 与 Anthropic 核心团队五小时深谈**<br><sub>从千亿美元算力集群与 RL 接力、RSP 安全分级，到亚里士多德性格训练与神经网络单义性显微镜，Anthr…</sub> | Dario Amodei（Anthropic 联合创始人兼 CEO） …<br><sub>Lex Fridman Podcast #452 · 5 小时 15 分钟</sub> | [在线](https://momomoxiaobai.github.io/podcast-radar/#/03-dario-amodei-anthropic-agi/digest) · [精华](./episodes/03-dario-amodei-anthropic-agi/digest.md) · [文稿](./episodes/03-dario-amodei-anthropic-agi/transcript.md) · [逐字稿](./episodes/03-dario-amodei-anthropic-agi/verbatim.md) · [术语](./episodes/03-dario-amodei-anthropic-agi/glossary.md) |

---

## 仓库结构

```text
podcast-radar/
├── episodes/
│   └── <NN-slug>/
│       ├── meta.json          # 元数据（分类赛道、地域、日期、YouTube ID、4-Tab 字数统计）
│       ├── README.md          # GitHub 目录导览页
│       ├── digest.md          # Tab 1：精华摘要
│       ├── transcript.md      # Tab 2：精编文稿 / 精编全文
│       ├── verbatim.md        # Tab 3：100% 完整逐字稿 / 原文全文（零删减）
│       ├── glossary.md        # Tab 4：人物与术语
│       └── assets/            # 实景截图 / 原版 Slides / 官方图表 + 原创 SVG 信息图
├── scripts/
│   ├── svg-helper.mjs         # Open Artifacts 风格 SVG 绘图与碰撞/边距自检库
│   └── build-site.mjs         # 零外部依赖静态站编译器（含逐字稿懒加载分片、资产与内部锚点校验）
├── web/
│   ├── template.html          # 仿 Open Artifacts 四 Tab + 六赛道阅读器框架
│   ├── styles.css
│   └── app.js
└── .github/workflows/
    └── deploy.yml             # 推送至 main 后自动构建并发布到 GitHub Pages
```

## 本地构建与预览

零外部依赖，仅需 Node.js 20+：

```bash
# 编译全部 30 篇四 Tab 文档、SVG 与图片到 dist/，并执行资产与内部锚点完整性校验
node scripts/build-site.mjs

# 本地启动预览服务（默认端口 4173）
npm run serve
```

## 内容与版权说明

- 所有中文精编内容与原创 SVG 信息图均基于公开原始播客字幕、公开整理实录或官方工程博客进行二次结构化编校，每篇文末与元数据均完整注明原始出处、作者与原链接。
- Tab 3（`verbatim.md`）保留对应原始播客实录或官方原文的完整文字以便研究对照与引用核验；实景视频帧、原版 Slides 与官方论文/架构图版权归原作者与发布机构所有，仅作技术学习与研究引证；本仓库阅读器框架与精编整理采用 MIT License。
