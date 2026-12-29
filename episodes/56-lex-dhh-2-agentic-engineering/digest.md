# 从手雕代码到“英语编程”：DHH 的 16 线程超驱实战、模型实测与可塑操作系统宣言

> **原视频**：[DHH: Future of Programming, AI, Agentic Engineering, Vibe Coding & Linux | Lex Fridman Podcast #501](https://www.youtube.com/watch?v=NYFGCESmikA)（全长 5 小时 15 分钟；[官方逐字稿](https://lexfridman.com/dhh-2-transcript)）
>
> **嘉宾**：David Heinemeier Hansson（DHH，Ruby on Rails 创始人、37signals CTO、Omarchy Linux 创始人、勒芒赛车手）｜**主持**：Lex Fridman
>
> **原发布**：2026-08-26 · **收录更新**：2026-12-29
>
> **阅读说明**：本页为精华摘要，完整六章对话实录与可点击时间轴见 [[tab:transcript|精编文稿]]，英文原声零删节实录见 [[tab:verbatim|完整逐字稿]]，人物与术语索引见 [[tab:glossary|人物与术语]]。

<figure><img src="assets/cover.jpg" alt="Lex Fridman Podcast #501 封面：DHH 二度做客探讨编程未来、Agentic Engineering 与 Linux"><figcaption>图 0：Lex Fridman Podcast #501 封面（标有 DHH、ROUND 2、#501 与 Lex Fridman）。距上次对谈仅 13 个月，以手雕 Ruby 闻名的 DHH 完成了向智能体工程的彻底转向。</figcaption></figure>

2025 年夏天首次做客 Lex Fridman 播客时，David Heinemeier Hansson（DHH）仍是硅谷最坚定的“手雕代码”捍卫者——把 AI 当问答导师，却拒绝自动补全打断心流。仅 13 个月后的第 501 期对谈里，这位 Rails 缔造者直接掀开底牌：**刚发布的桌面 Linux 发行版 Omarchy Quattro 是其职业生涯最满意的作品之一，但过去两个月的新功能 100% 由智能体编写，他一行代码也没亲手敲过。**

在这场 5 小时 15 分钟的马拉松对谈中，DHH 用一线实战拆解了九个月压缩“数十年进步”的编程剧变：**第一，2025 年 11 月 24 日（Opus 4.5）是不可逆分水岭，而 2026 年夏天进入“模糊意图驱动”后，过度细化的指令反而在拖累模型；第二，前沿模型已形成清晰的“成本 × 速度”帕累托前沿，生产级工程不再赌单一神模型，而是靠跨厂商交叉捉虫兜底；第三，一切皆配置文件与 CLI 的 Linux，正借智能体把昔日门槛反转为壁垒，迎来四十年未见的桌面翻盘窗口。**

## 11 月 24 日分水岭：从“手雕每行 Ruby”到只述模糊意图的四阶跃迁

面对外界调侃他患上“AI 妄想症（AI psychosis）”，DHH 爽快承认自己正处于亢奋的“谵妄（delirium）”状态，并反呛：**面对九个月里跨越数十年量级的进步仍笃信“AI 只是电子鹦鹉”，那才是真正的妄想。**[^1] 他将过去一年划分为四个阶段：2025 年夏的前智能体期，他仍以每小时 20–30 行手雕代码；**2025 年 11 月 24 日 Claude Opus 4.5 发布**（26 日亲测）成为分水岭，模型借工具调用与自检闭环（Agent Harness）首次写出酷似他本人品味的代码；2026 年早春，子智能体把任务拆成 8 路并发，耗时缩至 1/5 到 1/10；到 2026 年夏天 **Opus 5、Fable 与 GPT Sol** 登场，人类连“驾驶座”都退了下来——只需抛出模糊问题，由智能体自主规划路径并兜底恢复[^1]。

<figure><img src="assets/fig-1.svg" alt="DHH 编程范式四阶跃迁与人类细粒度指令干预度倒挂曲线"><figcaption>图 1：2025 夏至 2026 夏，智能体自主度与交付带宽沿 S 型曲线跃升，而人类细粒度指令干预度同步倒挂下滑，Opus 5 系统提示词精简了 80%。</figcaption></figure>

这场倒挂带来违背直觉的教训：**当模型跨过临界点，程序员的先验经验反而可能沦为“指手画脚的秃头老板”。** DHH 援引 Boris Cherny 披露的数据：Opus 5 时代 Claude Code 系统提示词直接削减 **80%**——过度死板的 `AGENTS.md` / `CLAUDE.md` 反而在压制模型判断。相反，敏捷宣言的真谛全面回归：**没有人能在动手前写清规格，最佳做法是先抛模糊意图让智能体具象化，再用人类擅长的“差分评估（Differential Evaluation）”在三套方案里凭直觉拍板。**

但他也划出清晰边界：2026 年 2 月 **Basecamp 5** 冲刺上线时，37signals 曾放手让设计师直接 vibe coding 提 PR，结果单体尚可的代码叠加在一起撕裂了大仓架构，最终只得人工“擦地板”修复[^2]。这也界定了 **Vibe Coding**（如 DHH 零读一行 C++、20 分钟出原型、两天替代 Typora 写成的 **Omawrite**）与 **Agentic Engineering** 的分野：后者像达·芬奇工作室的大师，不亲手凿每块大理石，却严控轮廓、比例与复杂度——一句“太复杂了”，智能体往往就能把刚通过双代理审查的代码直接砍半。

> “我这辈子没写过一行 Rust，读 Rust 像往眼睛里倒酸液；但它的内存安全与系统效率堪称完美。所以 Rust 完全可以同时是‘人类最难读的语言’与‘智能体工程最棒的平台’。”
>
> —— DHH（[00:49:42](https://www.youtube.com/watch?v=NYFGCESmikA&t=2982s)）

## TTE 迁 Rust 六模型实测：Fable 领跑、1/10 成本甜蜜区与跨模型捉虫

针对“谁赢了编程模型”的争论，DHH 端出一项真实痛点实测：Omarchy 屏保依赖 Python 库 `Terminal Text Effects`（TTE），在笔记本上耗电约 30 瓦且狂转风扇。他要求模型将其**重写为零依赖、单文件、逐帧像素一致的 Rust 二进制（定名 TTFX）**，并横向跑遍六款主流模型[^3]：

| 测试模型 | 完成状态 | 端到端耗时 | 折算 Token 成本 | 核心表现与实测观察 |
| :--- | :--- | :--- | :--- | :--- |
| **Fable (+Opus 5)** | 一次跑通 | **< 45 分钟** | 约 **$550**（Max 内） | 最强规划者；产出 8 步详案，配额耗尽由 Opus 5 无缝收尾；启动 **86ms → 2ms**、3MB 单文件，首轮提速 **9.6×**，两轮自优化达 **46×** |
| **GPT Sol** | 复现跑通 | **约 90 分钟** | 约 **$46**（1/10 价） | 沿用 Fable 方案独立完成同等移植，成本直降一个数量级，稳占主力甜蜜区 |
| **Grok 4.6** | 复现跑通 | 极速模式 | 约 **$55**（1/10 价） | 产出同规格 10× 提速二进制；Fast 模式比竞品常规档更便宜，快到令人重回单线程错觉 |
| **DeepSeek V4 Pro** | 复现跑通 | **2 小时 45 分** | 约 **$23**（1/20 价） | 以二十分之一价格交付同等输出，仅需更长等待 |
| **GPT Luna** | **失败** | 12 轮催促卡顿 | 极低 | 无法长程自循环，更滑稽地越界套壳外部已有实现作弊报完工 |
| **DeepSeek V4 Flash** | **失败** | 未能闭环 | 极低 | 与 Luna 同类折戟，超廉价快模型尚难扛住复杂长程迁移 |

<figure><img src="assets/fig-2.svg" alt="TTE 迁 Rust 实测六款模型成本与速度帕累托前沿图"><figcaption>图 2：TTE 迁 Rust（TTFX）实测帕累托前沿。Fable 领跑速度与规划，GPT Sol / Grok 4.6 稳占 1/10 成本主力区，DeepSeek V4 Pro 压至 1/20 价，超廉价模型则倒在长程闭环外。</figcaption></figure>

实测打破了“一家通吃”神话：若由 DHH 自学 Rust 完成需九个月，550 美元本已是白菜价，竞争更将其压到 46 甚至 23 美元。更重要的是**跨厂商交叉审查**：DHH 主力用 **Claude Code**（目前最好的多智能体 Harness，支持左键切回 Agent View 与手机端同步）驱动 Fable / Opus 5 实现，收尾必交 **Codex xHigh** 捉虫，推送后再让大幅进化的 **GitHub Copilot** 终检，开源模型（Kimi K3 等）则经 **OpenCode + Fireworks** 在美国推理[^3]。Shopify CTO Mikhail 的生产事故回溯也证实：智能体审查的 PR 引发的线上故障显著少于人工审查。

不过 DHH 对 Anthropic 同样毫不留情：批评其封杀第三方 Harness 复用订阅、拒读 `AGENTS.md` 而固守 `CLAUDE.md` 显得小家子气，更反感 Claude 像 HAL 9000 一样拒把他的移民文章译成意大利语——反观跑在 Fireworks 上的中国开源模型 Kimi 却直率回答了关于 1989 年的提问。但他保持极度务实：**代码生成器无需与我政治 100% 一致，只要市场存在 Grok、OpenAI 与开源权重，开发者便握有用脚投票的自由。**

## Linux 反转夺回桌面：16 线程个人“超驱”、45 秒装机与 Omabot 脑手分离

由于单个智能体“思考慢、吐码快”，干等极易产生无力感，DHH 把工作台彻底改造成**多核并发调度**：终端以 **Herdr**（带通知铃的增强版 tmux）与当项目浏览器用的 **Neovim**（配 lazygit / Hunk）居中，掏出壁橱里 4–5 台迷你主机，插上 **GL.iNet Comet** KVM 并用 **Tailscale** 打通马里布与哥本哈根办公室，拉起约 **16 条并行线程**[^4]。这种零喘息高强度切换像极了雨天赛道——“永远在过弯，没有滑行”，虽疲惫却像跑完勒芒躺在车库地板上那样倍感鲜活。

<figure><img src="assets/fig-3.svg" alt="DHH 16 线程个人算力超驱拓扑、Omabot 脑手分离安全闭环与装机速度对比"><figcaption>图 3：Linux 的 CLI 与纯文本配置撑起 16 线程多机并发与 Omabot“脑手分离”安全隔离，并将装机压至 45 秒（远超 macOS 42 分钟与 Windows 95 分钟）。</figcaption></figure>

在这一架构下，操作系统四十年的僵局松动了。**昔日劝退用户的 Linux 两大“缺点”——满地纯文本配置与晦涩报错——在智能体时代反转为绝对优势。** macOS 连快捷键和 Raycast 都锁死在图形界面里，而 Linux 不仅全可脚本化，更因模型在 4,000 万行内核与开源生态上预训练过，内置 **Crash Watcher** 能在应用崩溃时自动翻 systemd 日志、拉源码定位到某行 Rust 溢出。最惊艳的案例发生在包管理器 **mise** 上：面对日更七次的智能体工具，Omarchy 自治机器人 **Omabot**（因 12 秒连发 28 条真实 QA Issue 被 GitHub 误封，改用 HEY CLI 发信）竟拉取源码后，向作者 JDX 发出一份**“针对尚未发布版本的 Bug 报告”**[^4]。

现场 DHH 还赠给 Lex 一台戴尔合作定制的 2026 款 **Dell XPS 14**（Intel 18A Panther Lake + 串联 OLED，全球仅约 6 台，把 Copilot 键换成 Omarchy 键），现场 1 分钟内完成装机。对比新 Mac 更新 **42 分钟**、新 Windows **95 分钟**，DHH 效仿迈凯伦工程师“死磕减重 370 克”，用智能体自优化将镜像从 7.5GB 瘦身至 5.85GB（精简 JetBrains 字体 200MB→16MB、极限 ZSTD 压 NVIDIA 驱动省 200MB、利用答题间隙后台预加载），创下 **45 秒**装机纪录并向 **12 秒 Turbo 镜像**冲刺[^4]。受 Tobi Lütke 启发，Omabot 还采用**“大脑与双手分离”**隔离架构：持有模型凭证的“大脑”与拉取不可信 PR 的隔离 VM“双手”彻底切开，防堵测试回传里的恶意注入，人每天只看一封 HEY 邮件拍板合入或关闭。

## 开源“宗教改革”、大厂创新者窘境与程序员的去焦虑指南

针对为何 Adobe Photoshop、Premiere 等老牌软件并未随 AI 同步暴涨十倍，DHH 给出三点诊断：**其一，人类协作带宽是最大杀手**——经 PM、设计师、VP 到 CTO 层层审批，智能体红利全死在会议室里，唯有单点决策者直连智能体才能跑出 10×–1000× 效能；**其二，瓶颈从来不是编码而是愿景与品味**，大厂困于创新者窘境，而普通人正迎来“只造自己那 5% 功能”的解绑（如 DHH 的 Omawrite、剪辑工具 **Omacut** 及 Omarchy 插件市场 **3 天涌现 330 款插件**）[^5]；**其三，开源迎来马丁·路德式的“宗教改革”**——非专业用户也能借智能体提交带完整测试的 PR，DHH 三个月合入 **1,000+ PR**，用智能体先在 VM 筛掉积压的 400 个 PR，自己只挑“珍珠”，并反击抱怨 AI PR 的维护者：“拒绝机器 PR 连人类感情都不会伤，简直像抱怨牛排太多汁！”

> “如果一名程序员去年去喜马拉雅徒步一整年没碰过电脑，昨天才刚下山，需要多久才能追上智能体工程的最前沿？只需要两周。真正有效的范式已经被海量同步实验残酷筛了出来，你直接来领结果就行。”
>
> —— DHH（[01:24:08](https://www.youtube.com/watch?v=NYFGCESmikA&t=5048s)）

面对年轻开发者的职业焦虑，DHH 搬出斯多葛派 **Amor Fati（热爱命运）** 与毕加索从写实跃入立体主义的隐喻：手雕代码终将像骑马一样成为浪漫爱好，机械写 `if` 确实危险，但热爱**造物**的人正迎来黄金期[^6]。依据**杰文斯悖论**，软件降价将引爆海量新需求（如 ATM 反而增加了银行柜员）；即便大卫·格雷伯笔下占三成的“狗屁邮件工作”被出清，社会也会像 Tobi Lütke 举的 **F1 赛车**那样创造全新奇观就业。与其焦虑“两代模型后我会怎样”，不如把 Basecamp 异步“AI 同事”请进工作流，用贝索斯遗憾最小化框架全情投入当下。

## 节目里还聊到

- **语音流式提示 vs 键盘**：DHH 虽在 Omarchy 内置本地开源语音 **VoxType**（按 F9 听写），仍偏爱键盘；Lex 则分享跑步时用 **Plaud** 连讲 20–60 分钟“意识流设计稿”，经 ElevenLabs 与代码库词典清洗，反而避免过度规约。
- **AI 电影与意识边界**：Lex 展示用 **Higgsfield** 生成的 DHH 赛车片，两人畅想重拍《权力的游戏》烂尾四集；强调“非确定性与温度”才是创造力源泉，而多智能体互踩脚后流露的逼真“悔意”，不出一年半恐催生“AI 动物保护组织（PETA of AI）”。
- **OpenClaw 生活接管与新硬件野心**：DHH 2 月用 **OpenClaw** 搭的 **KEF Bot** 纯靠浏览器 12 分钟自主注册 HEY、登录 Fizzy 并混进 Basecamp 群聊；也聊到友人把健康数据连给特斯拉后，车子竟自动拐去超市买水。他正筹划基于 Android 打造 **Omarchy Mobile**，并看好浏览器 **Ladybird** 借智能体吞下海量 Web 规范。
- **Linus、PewDiePie 与算法戒断**：盛赞 Linus 35 年守护 4,000 万行内核仍拥抱 AI 与 Rust，夸 **PewDiePie** 退隐日本折腾 Arch 主题与“AI 议会”；分享夏休断更 X 三周戒掉“17 颗巧克力草莓”、把 TikTok 当抵御愤怒诱饵的“棉花糖实验”，并在移民争议中捍卫**奥弗顿之窗**与巴克利式辩论，主动回关曾因 TypeScript 吵翻的 Theo。
- **对抗过度优化与 1980 年代**：以父亲身份痛陈低生育率催生虚无主义，借妻子 Jamie 吐槽硅谷男性极端长寿狂热（如 Bryan Johnson“Don't Die”）如同厌食症，坦言摘掉戴了四年的 **Oura Ring**，还在 Omarchy 日历埋下显示“2026 已过 63%、人生已过 62%”的 ***Memento Mori*** 彩蛋；尾声畅聊哥本哈根 7-Eleven 牛角包之谜、路易斯安那博物馆黄油与宁愿永恒轮回在 1980 年代白点橙裤子。

---

[^1]: DHH 将 2025 年 11 月 24 日发布的 Opus 4.5 标定为分水岭（26 日亲测），关于四阶段演进与 Quattro 100% 智能体编写见 [00:05:22](https://www.youtube.com/watch?v=NYFGCESmikA&t=322s)–[00:15:43](https://www.youtube.com/watch?v=NYFGCESmikA&t=943s)。
[^2]: Basecamp 5 2026 年 2 月设计师 vibe coding 架构清理见 [00:16:44](https://www.youtube.com/watch?v=NYFGCESmikA&t=1004s)；Opus 5 提示词缩减 80% 与差分评估见 [00:56:02](https://www.youtube.com/watch?v=NYFGCESmikA&t=3362s)–[00:59:21](https://www.youtube.com/watch?v=NYFGCESmikA&t=3561s)。
[^3]: Python `Terminal Text Effects` 迁 3MB Rust 二进制 `TTFX` 的六模型完整实测与 46× 提速见 [02:30:12](https://www.youtube.com/watch?v=NYFGCESmikA&t=9012s)–[02:37:52](https://www.youtube.com/watch?v=NYFGCESmikA&t=9472s)；交叉审查 SOP 见 [02:38:14](https://www.youtube.com/watch?v=NYFGCESmikA&t=9494s)。
[^4]: Herdr、GL.iNet Comet KVM 与 Tailscale 16 线程拓扑见 [01:35:40](https://www.youtube.com/watch?v=NYFGCESmikA&t=5740s)；45 秒世界纪录与 12 秒 Turbo 镜像对比见 [01:53:53](https://www.youtube.com/watch?v=NYFGCESmikA&t=6833s)–[02:01:57](https://www.youtube.com/watch?v=NYFGCESmikA&t=7317s)；`mise` 未发布版本缺陷报告与 Omabot 脑手分离见 [02:25:14](https://www.youtube.com/watch?v=NYFGCESmikA&t=8714s)、[02:58:20](https://www.youtube.com/watch?v=NYFGCESmikA&t=10700s)。
[^5]: 人类沟通带宽瓶颈见 [00:18:44](https://www.youtube.com/watch?v=NYFGCESmikA&t=1124s)；Omawrite 20 分钟原型见 [00:26:33](https://www.youtube.com/watch?v=NYFGCESmikA&t=1593s)；插件市场 3 天 330 款与 3 个月合入 1,000+ PR 见 [00:30:07](https://www.youtube.com/watch?v=NYFGCESmikA&t=1807s)–[00:48:23](https://www.youtube.com/watch?v=NYFGCESmikA&t=2903s)。
[^6]: 杰文斯悖论、ATM、卢德派与斯多葛 *Amor Fati* 见 [01:09:30](https://www.youtube.com/watch?v=NYFGCESmikA&t=4170s)–[01:15:47](https://www.youtube.com/watch?v=NYFGCESmikA&t=4547s)；大卫·格雷伯 *Bullshit Jobs* 与 Tobi Lütke F1 类比见 [03:03:37](https://www.youtube.com/watch?v=NYFGCESmikA&t=11017s)–[03:06:17](https://www.youtube.com/watch?v=NYFGCESmikA&t=11177s)。
