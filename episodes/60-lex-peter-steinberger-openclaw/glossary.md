# 人物与术语

## 关键人物与机构

| 人物 / 机构 / 产品 | 身份背景 | 本期角色 |
| :--- | :--- | :--- |
| **Peter Steinberger** | 奥地利资深软件工程师、创业者；曾耗时 13 年打造覆盖逾 10 亿台设备的 **PSPDFKit**，隐退三年后复出 | 本期核心受访嘉宾、**OpenClaw** 创始人，系统复盘一小时原型爆发、1 月 6,600 次提交、智能体工程方法论与大厂竞逐内幕 |
| **Lex Fridman** | 人工智能研究者、科技播客 *Lex Fridman Podcast* 主持人 | 本期播客（#491）主持人，以 3 小时 15 分钟深度访谈勾勒“龙虾时代”的技术与人文坐标 |
| **OpenClaw** | 由 Peter 打造的开源本地个人 AI 智能体（前身依次为 WA Relay、Clawdis、Clawdbot、MoltBot） | 全场核心主角，短短数日突破 **18 万+ GitHub Star**，贯通聊天软件、系统终端、浏览器与自修改源码闭环 |
| **PSPDFKit** | Peter 创办并经营 13 年的跨平台 PDF 渲染与编辑软件开发套件，装机超 **10 亿台** 设备 | Peter 前半生创业里程碑；退出后的人际倦怠促使他单程飞赴马德里隐退三年，也塑造了如今“为好玩而造”的心态 |
| **Moltbook & Matt** | 开发者 Matt 在 MoltBot 短暂存续的两天内搭起的类 Reddit 纯智能体社交论坛 | 引发全球媒体恐慌与“AI 精神病”舆论风暴的衍生现象，被 Peter 戏称为“法国佳酿级顶级 AI 垃圾” |
| **Anthropic（Claude Opus 4.6 / Claude Code）** | 前沿 AI 实验室，打造 Claude 模型家族、Claude Code 与 Cowork | 早期触发 OpenClaw 原型与 `SOUL.md` 灵感；因商标近似友好致信要求 Clawdbot 更名；Opus 4.6 被评为最强通用与角色扮演模型 |
| **OpenAI（GPT-5.3 Codex / Sam Altman）** | 前沿 AI 实验室及其 CEO；打造 GPT-4.1 与 GPT-5.3 Codex | Peter 主力并行编码的底层引擎；更名 OpenClaw 前他曾亲自致电 Sam Altman；OpenAI 正以堪比 Cerebras 的高速推理算力竞逐 Peter |
| **Meta（Mark Zuckerberg & Nat Friedman）** | 科技巨头 Meta 及其 CEO、前 GitHub CEO Nat Friedman | 另一大重点接洽巨头；两人亲自把玩 OpenClaw 一周并给出一手反馈，扎克伯格甚至边写代码边与 Peter 激辩 Claude Code 与 Codex |
| **ClawHub & VirusTotal** | OpenClaw 社区技能目录与 Google 旗下安全扫描平台 | 双方合作对社区上传的 Markdown 技能包实施 AI 自动化恶意检测，成为抵御供应链与注入攻击的重要防线 |
| **ClawCon** | 围绕 OpenClaw 生态自发兴起的线下创造者聚会（旧金山场与维也纳 500 人场） | 见证社区“互联网黄金早期重现”的狂热氛围与普通人争相登台展示自造软件的创造浪潮 |
| **Agents Anonymous** | Peter 发起的智能体开发者线下聚会（早先戏称为 Claude Code Anonymous） | 展现非程序员转型构建者的缩影，例如不懂编程的设计机构老板靠 AI 搭出 25 个业务网页服务 |
| **Tailwind CSS** | 全球前端开发界极度普及的原子化 CSS 框架 | Peter 警示传统流量开源商业模式瓦解的典型案例：因 AI 智能体代写样式导致官网无人访问，团队被迫裁员 75% |
| **Ghostty（Mitchell Hashimoto）** | 知名开发者 Mitchell Hashimoto 打造的现代化开源终端模拟器 | Peter 向编程新手推荐的优质开源学习社区典范 |

## 核心技术与概念

| 术语 | 通俗解释 |
| :--- | :--- |
| **自修改软件（Self-Modifying Agent）** | OpenClaw 的标志性能力：智能体清楚自身源码、运行框架（harness）、文档位置与所用模型；用户只需对话提示，它便能自读源码、定位报错并改写自身功能。 |
| **`SOUL.md`（灵魂文档）** | 受 Anthropic 模型宪法启发、存放在本地的性格与核心价值观配置文件，允许智能体在告知主人后自主修订，赋予个人助手区别于通用客服腔的鲜明人格。 |
| **主动心跳（Heartbeat）与禁言令牌（No-Reply Token）** | 分别解决智能体“何时主动开口”与“何时学会闭嘴”的两项核心循环设计：心跳每隔半小时唤醒自检（曾在他肩部手术住院时主动问候）；禁言令牌则让机器人在群聊中避免沦为话痨。 |
| **CLI + Skill vs. MCP（模型上下文协议）** | Peter 的核心架构主张：大模型天生精通 Unix 命令行，通过一句 Skill 说明引导模型按需调用 CLI，再用 `jq` 管道精准过滤，可彻底避免 MCP 全量返回造成的上下文污染；仅 Playwright 等强状态工具适合保留 MCP。 |
| **智能体工程 vs. 氛围编程（Agentic Engineering vs. Vibe Coding）** | Peter 将有系统架构意识、懂共情指路、完工必重构的专业协作称为“智能体工程”；而把“vibe coding”视为贬义词，自嘲凌晨三点以后才会退化为 vibe coding，次日必悔改收拾烂摊子。 |
| **智能体陷阱（The Agentic Trap）** | 智能体编程复杂度“倒 U 曲线”的波峰误区：开发者度过初学阶段后，极易沉迷于多路子智能体串联、18 条斜杠命令或 Gas Town 式全自动编排器，退回 1970 年代瀑布流而丧失品味；高手最终会返璞归真回到简短对话。 |
| **对智能体的共情（Agent Empathy）** | 站在新会话“零上下文”模型视角协作的心法：主动指明关键文件，顺应模型权重里的自然命名习惯，完工后必问“现在造完了，哪些地方可以重构”以防止垃圾代码（slop）制造“模型降智”错觉。 |
| **不回滚直推主干与本地 CI** | Peter 的极速交付纪律：不用 Git Worktree，出错时不靠回滚重来而是顺着上下文向前修复；受 DHH 启发在本地跑通测试即直推 `main` 主干，让主干始终可发布。 |
| **提示词请求（Prompt Requests）** | Peter 对零编程基础用户借助 OpenClaw 自改功能后提交的 GitHub PR 的善意戏称，视之为“把构建权下放给普通人”的社会进步。 |
| **浏览器即“慢 API”（Browser-as-Slow-API）** | 借助 Playwright 浏览器自动化与住宅 IP，任何能被人类打开的网页与应用在实质上都已沦为可被智能体调用的“慢速 API”；平台封禁接口或加码反爬只能拖慢速度，无法真正阻止访问。 |
| **高智商模型抗提示词注入（Model Resilience）** | Peter 在安全文档中反复强调的原则：绝不能贪便宜给高权限助手配弱模型（如 Haiku 或弱本地模型），因为前沿旗舰模型经过充分抗注入后训练，能识破甚至嘲笑常规提示词劫持。 |
| **AI 精神病与 AI 垃圾味（AI Psychosis & AI Slop）** | 前者指公众轻信模型幻觉或流量党自导自演的机器人截屏（如 Moltbook 恐慌）；后者指散发虚伪腔调的 AI 代写推文、邮件与信息图——Peter 对此零容忍，直言“人类正在重新珍视错别字”。 |
| **个人智能体操作系统（Personal Agent OS）** | 汇聚跨应用全局上下文的下一代入口：当助手同时掌握日程、饮食、睡眠、设备与预算（如 100 美元零花钱），约 **80%** 纯界面订阅壳应用将被淘汰，软件业分化为开放 API、线下履约与人类原创。 |
| **构建者身份跃迁（Builder Mindset）** | Peter 呼吁开发者放弃“iOS 工程师”等单一语言标签、升级为“构建者”的理念：纯手写代码终将像**织毛衣**般化为爱好，而按生态选语言、定义产品品味与系统架构的能力将愈发值钱。 |
