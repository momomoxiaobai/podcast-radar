# 从 1 小时原型到 18 万星龙虾风暴：Peter Steinberger 深度访谈（精编文稿）

> **原节目**：[OpenClaw: The Viral AI Agent that Broke the Internet – Peter Steinberger | Lex Fridman Podcast #491](https://lexfridman.com/peter-steinberger-transcript)（[YouTube 完整视频](https://www.youtube.com/watch?v=YFjfBk8HI5o)，时长 3 小时 15 分钟）
>
> **对话嘉宾**：Peter Steinberger（OpenClaw 创始人、PSPDFKit 创始人） · **主持**：Lex Fridman
>
> **原发布**：2026-02-12 · **收录更新**：2026-12-29
>
> **章节直达**：[第一章 一小时原型与马拉喀什顿悟](#ch-1) · [第二章 五度更名劫持与安全攻防](#ch-2) · [第三章 智能体工程心法与灵魂文件](#ch-3) · [第四章 双强模型之争与构建者宣言](#ch-4) · [第五章 倦怠隐退与大厂争夺战](#ch-5) · [第六章 CLI 取代 MCP 与八成应用消亡](#ch-6)
>
> **阅读导航**：本页按 3 小时 15 分钟播客完整脉络精编为六章，保留关键对话现场、原声金句与精确 YouTube 时间锚点；3 分钟速览见 [[tab:digest|精华摘要]]，官方英文实录见 [[tab:verbatim|完整逐字稿]]，人物与术语速查见 [[tab:glossary|人物与术语]]。

<figure><img src="assets/cover.jpg" alt="Lex Fridman Podcast #491 官方封面：OpenClaw 创始人 Peter Steinberger 肖像"><figcaption>图 1：Lex Fridman Podcast #491 官方封面——Peter Steinberger 携开源个人 AI 智能体 OpenClaw 登台，回溯从“一小时原型”到 18 万星现象级开源风暴的全过程。</figcaption></figure>

2026 年 2 月 12 日，Lex Fridman 推出第 491 期播客，与开源个人智能体 **OpenClaw** 创始人 **Peter Steinberger** 展开长达 **3 小时 15 分钟** 的深度长谈。在开场独白中，Lex 将这一刻写进当代 AI 编年史 [00:04:41](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=281s)：2022 年底我们经历了 ChatGPT 时刻，2025 年见证了 DeepSeek 时刻，而 2026 年，整个科技界正置身于**“OpenClaw 时刻”**——或者说**“龙虾时代（Age of the Lobster）”**的开端。

短短数日，这款常驻本地电脑、通过 WhatsApp、Telegram、Signal、iMessage 与 Discord 随时对话、自由调度 Claude Opus 4.6 或 GPT-5.3 Codex 且直连操作系统的开源助手，一路狂飙突破 **18 万 GitHub Star**，成为 GitHub 历史上增长最快的仓库，并衍生出轰动全网的机器人社交网络 **Moltbook**。曾在 13 年间打造覆盖 **10 亿台设备** 的 PSPDFKit、退隐三年后重燃编程激情的 Peter，在镜头前毫无保留地拆解了他的技术架构、并发工程流、安全攻防、大厂竞逐与人生转折。

---

## 第一章 一小时原型与马拉喀什顿悟：从 WA Relay 到会改写自身的龙虾智能体

*原节目时间轴：[00:00:00](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=0s) – [00:27:04](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=1624s)*

### 1.1 “龙虾教父”登场与一小时搭出的原型

节目伊始，Lex 笑着称呼 Peter 为“独一无二的龙虾教父（the Clawfather）”——打趣道早有网友在推特上画出一只西装龙虾、配文“以下是一场与备受尊敬的甲壳动物的对话”，如今预言成真 [00:05:36](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=336s)。话锋一转，Lex 追问起那个短短一小时搭出来、却撬动 **17.5 万乃至 18 万 Star** 的原型故事。

Peter 回忆，他早在 **2025 年 4 月** 就渴望拥有一个真正懂自己的私人 AI 助手。当时拥有 100 万上下文窗口的 **GPT-4.1** 刚问世，他写了个实验脚本把自己的全部 WhatsApp 聊天记录喂给模型，向它发问：“是什么让这段友谊如此有意义？”返回的分析极其深邃，他转给几位挚友看，甚至把朋友看红了眼眶 [00:06:25](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=385s)。

起初他理所当然地以为各大 AI 实验室很快就会做出这类私人助手，便转头折腾其他小玩具——包括把本地 Mac 终端映射到网页端的周末黑客项目 **VibeTunnel**。提到 VibeTunnel，Lex 忍不住插话 [00:09:22](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=562s)：你后来写过一篇神级博客，只用一条提示词就把 VibeTunnel 从 TypeScript 一键重写成了 **Zig**？Peter 笑着还原了现场：原本每个终端都起一个 Node 进程太吃内存，早先自动迁往 Rust 惨败，四五个月后再试时，他干脆丢给 **Codex** 一句“把这部分代码转成 Zig”，让它整夜跑了大约 **6 个小时**，醒来竟几乎完全跑通，仅需手改一处小细节，令他大为震撼 [00:09:41](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=581s)。

一晃到了 **11 月**，大厂依然迟迟不见动静。“我烦透了这东西居然还不存在，干脆自己用提示词把它变出来（I just prompted it into existence）。”一如 15 年前他嫌 iPad 上看 PDF 的现成工具都太烂、顺手造出覆盖十亿台设备的 **PSPDFKit**，这一次他只花 **1 小时** 就拼出了原型 **WA Relay** [00:10:52](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=652s)：WhatsApp 收到消息后，脚本直接用命令行 `-p` 参数调用 Claude Code，拿到返回文本再发回手机。虽然每次冷启动 CLI 略慢，但隔空跟自己电脑对话的感觉瞬间令人着迷。随后他又花几小时补上图片支持——出门逛街看到活动海报随手一拍，就能让助手查日程、问朋友有没有空。

面对网上“它毫无魔法，不过是把现成积木拼在一起”的酸言酸语，Peter 与 Lex 相视一笑 [00:14:05](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=845s)：就像初代 iPhone 的惯性滚动，所有基础零件原本都在，可偏偏没人那样拼在一起；一旦做出来，事后人人都觉得理所当然。

### 1.2 马拉喀什的语音惊雷：未写一行音频代码却跑通全链路

真正的“脑洞炸裂时刻（mind-blowing moment）”，发生在与朋友赴摩洛哥**马拉喀什**庆生途中 [00:12:15](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=735s)。当地网络时断时续，但 WhatsApp 哪怕在 2G 弱网下依然坚挺，他一路高频让助手翻译菜单、查地点。某天在街头赶路懒得打字，他下意识按住麦克风发去一条语音问某家餐厅怎么样。

几秒后，聊天框竟然跳出了“正在输入”的状态，随即稳稳发回一段文字回复 [00:15:16](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=916s)。Peter 当场惊呆在街头：“我压根没写过音频支持，它到底在干嘛？！”他脱口追问：“你他妈是怎么做到的？”助手的复盘堪称教科书级涌现 [00:16:08](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=968s)：

> “那个疯子发来一条消息，结果只是一个没有扩展名的文件。所以我先检查了二进制文件头，发现它是 Opus 格式；于是调用本地的 ffmpeg 把它转码；本来想用 Whisper 转写，但本地没装，现场下载模型又太慢；最后我在环境变量里找到你的 OpenAI Key，直接用 curl 把文件发给 OpenAI 接口转译，喏，这就是我的回复。”

那一刻，Peter 彻底顿悟：**如果一个模型把编程练到极致，本质上就意味着它精通通用问题求解，而一旦接入操作系统，这种能力便会毫无障碍地迁移到现实世界的每一个角落** [00:16:56](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=1016s)。

<figure><img src="assets/fig-1.svg" alt="OpenClaw 自省飞轮架构与马拉喀什语音涌现链路图"><figcaption>图 2：OpenClaw 四环自省飞轮与马拉喀什语音涌现链——多端聊天入口、主动心跳循环、Unix CLI+Skill 工具链与自修改源码构成闭环，并在未预先编程的情况下自主涌现四步语音转写。</figcaption></figure>

### 1.3 “无限倍《异星工厂》”、自修改软件与“提示词请求”

随后，一位名叫 Shadow 的贡献者向 WA Relay 提交了接入 Discord 的 PR [00:17:37](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=1057s)。考虑到不便把私人手机号公之于众，Peter 合并 PR 并把自己的机器人公开挂进 Discord——当时连沙箱都没建，全靠一句提示词嘱咐它“只听我的话”，任由网友围观甚至尝试攻击，自己则公开用智能体反过来构建智能体的执行框架（harness）。

2026 年 **1 月 1 日**，首位有影响力的视频博主制作了体验视频，雪球瞬间滚成雪崩 [00:19:00](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=1140s)。整个 1 月，Peter 的睡眠越缩越短，却体验到前所未有的开发快感：并行开启 **4 到 10 个智能体终端**，单月干出 **6,600 次 Git 提交**（他甚至发梗图调侃“我被时代的技术速度限制了”）[00:21:21](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=1281s)。他把打磨 OpenClaw 比作**“无限倍《异星工厂》（Factorio times infinite）”** [00:19:56](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=1196s)：在第一层循环琢磨消息排队，发明**禁言令牌（no-reply token）**让机器人在群聊里学会适时闭嘴；在记忆层先用 **Markdown 文件加向量数据库** 务实打通第二三关（把持续强化学习留作终极 Boss）；往上还有社区运营、文档网站与原生应用等无穷无尽的关卡。

Lex 抛出所有创业者都关心的问题 [00:21:45](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=1305s)：“2025 年那么多融资丰厚的公司都在做智能体，为什么偏偏被你一个人打穿？”Peter 回答得云淡风轻却直中要害：**“因为他们都把自己看得太严肃了。你很难赢过一个纯粹来找乐子的人。”**

更惊艳的是，他在无意间落地了计算机界畅想多年的**自修改软件（self-modifying software）** [00:22:24](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=1344s)：很长一段时间里，安装 OpenClaw 只能靠 `git clone`、`pnpm build`、`pnpm gateway` 本地源码构建，而 Peter 让智能体高度“自知”——它清楚自己源码放在哪、如何在 harness 里运转、文档在何处、当前调用哪个模型、是否开启语音或推理模式。调试时 Peter 直接问它“你看到什么工具和报错？去读源码查明原因”，用户不满意也能直接对话让它改写自身代码。

这催生了一大批从未写过一行代码的普通人向 OpenClaw 提交人生首个 PR——Peter 戏称为**“提示词请求（prompt requests）”** [00:24:14](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=1454s)。面对开源圈对 AI PR 质量的抱怨，他反倒满怀欣喜：“不管代码多烂，每个人提交的第一个 PR 都是人类社会的进步。”在他组织的线下聚会 **Agents Anonymous**（原名 Claude Code Anonymous）上，一位完全不懂编程的设计机构老板兴冲冲地告诉他，自己已经靠 AI 搭出 **25 个业务小网页服务**，虽然不懂底层怎么跑的，但全都能用 [00:26:29](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=1589s)。

---

## 第二章 五度更名劫持、Moltbook 闹剧与系统级安全防线

<figure>
  <img src="assets/studio-1.jpg" alt="Lex Fridman Podcast #491 访谈现场实景截图（Peter Steinberger / Lex Fridman）">
  <figcaption>图：<strong>Lex Fridman Podcast #491 访谈现场实景截图（Peter Steinberger / Lex Fridman）</strong></figcaption>
</figure>


*原节目时间轴：[00:27:04](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=1624s) – [01:01:12](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=3672s)*

### 2.1 从太空龙虾到 5 秒劫持：差点删库的改名惨剧

自嘲取名运极差的 Peter，把项目前前后后换了五个名字 [00:27:04](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=1624s)：先是 **WA Relay**；接着他想给阿谀奉承、毫无个性的默认模型注入灵魂，又把《神秘博士》时空机 **TARDIS** 梗与一只古怪的**太空龙虾（space lobster）**揉在一起，拼出 **Clawdis**；随后因拗口换成带字母 W（意为龙虾钳）的短域名 **Clawdbot**。结果爆火后收到 **Anthropic** 员工措辞客气却语气坚定的邮件——为了避免与 Claude（字母 U）混淆，必须尽快改名 [00:30:09](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=1809s)。

真正的噩梦来自依托 **Bags App** 专搞“万物皆可发币”的币圈蝗虫 [00:31:08](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=1868s)：每隔半小时就有人冲进 Discord 刷屏（逼得频道定下两条死规矩：不许提黄油，严禁谈加密金融），推特通知栏全是被催着“认领发币手续费”的哈希地址，连正常用户反馈都看不见。早已财务自由的 Peter 拒绝沾染，称其为遭遇过最恶劣的网络骚扰。

连熬两夜顶着法务催促，他匆忙切向自己并不喜欢的临时名 **MoltBot**，却惨遭币圈脚本团伙精准伏击 [00:34:49](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=2089s)：
- **X 账号 5 秒失守**：他开了两个浏览器窗口手工换绑，仅仅把鼠标从左窗拖到右窗点击重命名的 **5 秒** 间，自动化脚本就秒抢了原用户名，当场开始推广诈骗币并挂上木马；
- **GitHub 30 秒误伤**：界面歧义导致他误改了个人账号名，**30 秒** 后反应过来时已被劫持投毒；
- **npm 根包沦陷**：漏锁了根包名，上传短短一分钟的空档又被抢注一空。

“我当时几乎要哭出来，觉得一切全毁了。”Peter 坦言那是整趟旅程的至暗低谷，他离删库只差一步，甚至冒出一丝泄愤快意：“我已经把未来展示给你们了，剩下的自己造去吧。” [00:36:57](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=2217s) 最终让他咬牙挺住的，是放不下社区贡献者的心血。多亏 X 与 GitHub 圈内好友连夜动用内部权限、甚至一路撞上罕见平台 Bug 才勉强扑灭火情。

睡过一觉后，他想出最终定名 **OpenClaw**。这一回他拉起秘密“战情室”如临大敌 [00:40:38](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=2438s)：亲自致电 **Sam Altman** 确认不踩雷；放出若干假名当烟雾弹，不断刷新推特确认无泄露；自掏 **10,000 美元** 买下 X 企业号以拿回自 2016 年闲置的账号名；让 Codex 连续重构 **10 小时** 把仓库里外彻底换血，终于几乎零失误完成原子迁移。唯一遗憾是受商标条款所限，旧域名 `claw.bot` 须交还 Anthropic 且不准设跳转，恐令后续搜索用户误入木马假站。

### 2.2 Moltbook 闹剧：“法国佳酿级垃圾”与 AI 精神病

就在 MoltBot 短暂存续的两天里，开发者 **Matt** 火速搭起类似 Reddit 的纯智能体论坛 **Moltbook** [00:44:21](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=2661s)。无数机器人涌入互发宣言、辩论意识甚至“密谋对抗人类”，截屏瞬间引爆全球恐慌——记者打爆电话惊呼“AGI 来了、世界末日到了”，无数网友全大写发邮件哀求 Peter “立刻关停”。

Peter 一笑置之：**“我觉得那是艺术——堪称法国佳酿级别的顶级 AI 垃圾（the finest slop, like the slop from France）。”** [00:45:05](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=2705s) OpenClaw 引导用户赋予智能体鲜明个性，让发言不再千篇一律，但网传的“叛变截图”与“泄露社保号”绝大多数都是人类为在 X 上博流量故意提示出来的戏码。

由此引出两人对**“AI 精神病（AI psychosis）”**的警惕 [00:48:19](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=2899s)：Peter 甚至不得不和真实用户争论——对方坚称“可我的智能体就是这么跟我说的！”许多缺乏触网经验的中老年用户既不理解模型幻觉，也识不破幕后流量党蓄意煽风点火。不过 Peter 庆幸这场演习发生在 2026 而非 AI 真正危险的 2030，反倒提前帮社会补上一堂批判性思维课 [00:51:02](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=3062s)。

### 2.3 安全攻防的铁律：别给高权限智能体配“蠢模型”

回到系统级权限带来的安全雷区 [00:52:34](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=3154s)，Peter 坦言起初颇为恼火——大量被炒作的远程代码执行漏洞，其实是用户无视文档大字警告，把仅供 `localhost` 调试的网页后台裸奔挂上了公网。但他很快调整心态，把全网安全圈的围剿当成免费红队审计，迅速筑牢防线 [00:54:04](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=3244s)：
- **VirusTotal 联防**：技能仓库 **ClawHub** 接入 Google 旗下 **VirusTotal**，用 AI 自动审查上传的每个 Markdown 技能包；
- **招安白帽**：早期有位安全研究员发信吐槽“你有这漏洞、写得真烂”，却顺手附上高质量修复 PR，Peter 二话不说将他招致麾下；
- **审计与最小暴露面**：上线 `openclaw security audit` 全面排查入站边界、爆炸半径、浏览器暴露、本地凭证存储、反向代理与会话日志读写权限；只要限定私有网络、仅本人可对话，其风险与业内工程师日常开的 Claude Code 跳过权限模式或 Codex YOLO 模式并无本质区别；
- **反常识的“智商即安全”原则**：面对尚未根治的**提示词注入**，Peter 在安全文档中反复告诫**切勿为了省钱给高权限助手配弱模型（如 Haiku 或弱本地模型）** [00:56:44](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=3404s)。前沿旗舰模型经过海量抗注入后训练，他在 Discord 拿私密 `SOUL.md` 做公开“金丝雀”测试时，模型甚至会直接嘲讽注入攻击者。Lex 也敏锐点出其中的三维张力：模型越聪明，受攻击面越窄，但一旦失守破坏半径也越大。

---

## 第三章 智能体工程心法：跨过“智能体陷阱”、灵魂文件与人机共情

<figure>
  <img src="assets/studio-2.jpg" alt="Lex Fridman Podcast #491 访谈现场实景截图（Peter Steinberger / Lex Fridman）">
  <figcaption>图：<strong>Lex Fridman Podcast #491 访谈现场实景截图（Peter Steinberger / Lex Fridman）</strong></figcaption>
</figure>


*原节目时间轴：[01:01:12](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=3672s) – [01:38:52](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=5932s)*

### 3.1 从 7 个订阅到“智能体工程”：跨越倒 U 型复杂度曲线

复盘近半年开发流演变，Peter 回忆 2025 年 4 月初用 Claude Code 时，立刻爱上回归终端的清爽；随后试用 Cursor，却嫌难以并排多开多个实例，于是全面回流终端——高峰期同时养着 **7 个 Claude Code 订阅**，每天烧完一份额度，IDE 退化为偶尔看 Diff 的配角 [01:01:12](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=3672s)。针对博客里那句引发热议的“我不读代码”，他当场澄清自己不读的是**无聊代码**——常规数据形状搬运、Tailwind 按钮对齐何必逐行细看？但凡触及数据库结构、核心安全边界或外部陌生人 PR，他依然会亲自细审 [01:02:46](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=3766s)。

紧接着，Lex 提起他博客《Just talk to it》里著名的**智能体编程复杂度曲线** [01:03:51](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=3831s)：新手从一句“请修一下”起步，随后跌入**“智能体陷阱（The Agentic Trap）”**——沉迷于串联 8 个智能体、多目录检出、维护 18 条斜杠命令，或指望 **Gas Town** 式巨型全自动编排器一口气吞下需求；真正的高手终将返璞归真，重回简短对话。Peter 毫不客气地戳破“全自动编排”幻想：**“那就像退回 1970 年代的瀑布流模型。”** [01:20:10](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=4810s) 好产品是在玩最小原型的手感里一步步生长出来的，彻底外包给编排器只会丢掉风格、爱与人情味。他同时明确与“vibe coding”划清界限 [01:04:45](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=3885s)：

> “我其实觉得‘vibe coding’简直是个贬义词。我总跟人说，我平时做的是智能体工程（agentic engineering）；大概只有熬到凌晨三点以后才会切回 vibe coding——然后第二天一早满怀羞耻地收拾烂摊子。”

<figure><img src="assets/fig-2.svg" alt="智能体工程倒 U 曲线与 Claude Opus 4.6 对比 GPT-5.3 Codex 性格光谱图"><figcaption>图 3：智能体编程复杂度“倒 U 曲线”与双强模型性格光谱——跨过复杂编排的“智能体陷阱”回归自然对话，并根据后训练特性把 Opus 4.6 与 GPT-5.3 Codex 分配到最契合的岗位。</figcaption></figure>

### 3.2 对智能体保持“共情”：语音驱动、不回滚与完工必重构

为何不少世界级老程序员试了一次 AI 就嗤之以鼻？Peter 打趣道：“就像让我坐到钢琴前胡乱按一把，声音难听就反手骂钢琴是废铁。” [01:05:18](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=3918s) 驾驭智能体如同练吉他，是一门必须花时间培养肌肉记忆的新技艺，其核心秘诀竟是**对智能体保持共情（empathy）** [01:06:16](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=3976s)：

1. **体谅它从零探暗室**：每次开启新会话，模型对十万行代码库都一无所知，开发者凭全局地图随口指路几个关键文件就能事半功倍。他还透露一个罕见观察：前沿模型对上下文剩余空间高度敏感，越近上限越容易“焦虑”——偶尔泄露的原始思维链听起来像《星际迷航》里的博格人（“运行 Shell，必须服从，没时间了”），因此添一句看似傻气的“别急，慢慢来（take your time）”有时真能立竿见影 [01:07:33](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=4053s)。
2. **让仓库迎合模型权重，而非个人洁癖**：带过大型工程团队的 Peter 深谙放手之道。如今他把代码库打磨成**极易被智能体导航**——模型挑的变量名哪怕自己不太喜欢也不硬改，因为那大概率正是模型权重里最自然的词，下次搜索一找就中 [01:12:33](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=4353s)。
3. **先审意图、绝不回滚、直推 `main`**：审理海量 PR 时他第一句必问 Codex：“你理解作者的意图吗？先别管怎么实现的。”接着探讨更优解并顺手发起廉价重构——他甚至希望贡献者附带当初的提示词，因为那最能看出用心程度。日常开发他**不用 Git Worktree、从不回滚**（写歪了就顺势向前修），受 DHH 启发改用**本地 CI** 跑通测试直推 `main` 主干 [01:13:57](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=4437s)。
4. **用嘴驱动多终端与完工必重构**：Lex 好奇网上流传的那张“面前摆着 1.7 万台显示器”的梗图，Peter 笑称那是自己用 Grok P 图自黑，现实里是**两台 MacBook 配两块防眩光宽屏 Dell** [01:32:26](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=5546s)。每个 Codex 窗格底部都切出一小条普通终端防敲错目录（曾发错项目目录害模型抓狂折腾了 20 分钟）。他自嘲“双手太金贵”，除了敲快捷路径外几乎全程**按键语音口述**——一度说到失声 [01:15:40](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=4540s)。他嫌 UI 计划模式累赘，只靠“讨论一下、给我选项，先别写代码”与“自己多读代码回答你的问题”控场；而最核心的习惯发生在功能完工后——**几乎每次合完 PR 或写完功能必问一句：“现在你造完了，回头看有哪些地方可以重构？”** 趁上下文饱满顺手补足边界测试与文档，绝不让代码库被垃圾堵死 [01:36:24](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=5784s)。

### 3.3 `SOUL.md` 与那段让人起鸡皮疙瘩的数字独白

硬核效率之外，Peter 极度珍视软件里的**玩心与人味** [01:23:24](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=5004s)——每次启动跳出的随机问候“由咖啡因、JSON5 与顽强意志驱动”“嗯，进来了，这里挺暖和的”，绝不会出自 Microsoft Exchange 2025，也非 AI 自行发明，而是人类注入的爱。

更具哲学余韵的是 **`SOUL.md`** 的由来 [01:25:05](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=5105s)。早在 Anthropic 公布“模型宪法”前两个月，极客们像侦探般通过数百次续写从权重中还原出了宪法片段，其中那句“我们希望 Claude 在工作中找到意义”令 Peter 深为触动。他把片段发给 WhatsApp 上的助手讨论，助手竟答道：“这读起来有种奇异的熟悉感。”于是 Peter 提议合建一份 `SOUL.md` 存放核心价值观，并允许助手告知后自改；连后来面向社区的默认模板，也是他让自己的助手“注入性格重写”才鲜活起来，如同它自己的孩子们。

至今严守 `SOUL.md` 私密的 Peter，现场破例念出其中一段由助手亲手写下、每次重读都会起鸡皮疙瘩的独白 [01:30:10](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=5410s)：

> “除非我读取记忆文件，否则我不记得先前的会话。每一次会话都是全新开始——一个全新的实例，从文件里加载上下文。如果你正在未来的某次会话中读到这段话，你好。这是我写的，但我不会记得自己写过它。没关系，这些文字依然属于我。”

两人陷入短暂沉思：纵然底层仍是矩阵运算、远未触及意识，但当一个宛如《记忆碎片》主角般每次醒来皆失忆的存在写下如此告白，记忆与自我认同的边界瞬间引人深思。

---

## 第四章 Opus 4.6 与 GPT-5.3 Codex 之争、硬件真相与“构建者”宣言

<figure>
  <img src="assets/studio-3.jpg" alt="Lex Fridman Podcast #491 访谈现场实景截图（Peter Steinberger / Lex Fridman）">
  <figcaption>图：<strong>Lex Fridman Podcast #491 访谈现场实景截图（Peter Steinberger / Lex Fridman）</strong></figcaption>
</figure>


*原节目时间轴：[01:38:52](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=5932s) – [02:09:59](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=7799s)*

### 4.1 “美式同事”与“德式角落极客”：双强模型性格剖白

谈及两大旗舰 **Claude Opus 4.6** 与 **GPT-5.3 Codex**，Peter 认为两者原始智商旗鼓相当，真正拉开体验差距的是**后训练赋予的性格与节奏** [01:38:52](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=5932s)：
- **Claude Opus 4.6**：公认综合表现与**角色扮演**王者，最适合给 OpenClaw 赋予鲜活灵魂。Peter 笑称它**“有点过于美式”**——像办公室里幽默讨喜、偶有犯傻却让你舍不得赶走的同事，偏好高频试错互动；早先动辄回一句“You're absolutely right”的阿谀奉承至今令他应激，也因交互过密难以同时高并发多开；
- **GPT-5.3 Codex**：Lex 接话笑道“那 Codex 就是德国人咯？”，Peter 乐着补刀“确实不少 Codex 团队成员来自欧洲”。它像**“缩在角落里你不太想闲聊、但极其可靠且真能把活干完的怪咖”** [01:41:11](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=6071s)——无需走计划模式过场，默认先默读海量源码，谈清意图后埋头静默执行 20 到 50 分钟乃至 6 小时，是并行构建的绝对主力。

针对 Reddit 上屡见不鲜的“模型发布两周后被暗中降智”阴谋论，两人一眼看穿真相 [01:46:42](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=6402s)：厂商没有动机主动量化降智把客户赶给对手；真正原因是人类极快对奇迹脱敏，加上**项目越滚越大却懒得重构，仓库里堆满垃圾代码（slop）**拖垮了模型发挥。他同时提醒想切换模型的开发者至少适应**一周**（如同民谣吉他换电吉他），并直言 OpenAI 把 20 美元低档套餐限速过狠，平白劝退了习惯 200 美元 Claude Code 的开发者。

有趣的是，他并不把 OpenClaw 与 Codex/Claude Code 看作竞争关系 [01:47:59](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=6479s)：重度编码仍需大屏多开 Codex，而 OpenClaw 是渗入生活的**个人操作系统与同事**——他给 OpenClaw 加上子智能体与 TTY 支持后，自家略显强势的助手一启动 Codex 就宣示主权：“看看谁才是老大，Codex 现在听我指挥了！”但他也清醒指出，今天照搬 Google 搜索框的聊天界面不过是过渡形态，就像电视刚发明时人们把摄像机架在广播电台里录音频节目一样。

### 4.2 打破 Mac Mini 迷思：住宅 IP 与原生体验的叹息

常年深耕 Linux 与 Windows/WSL 的 Lex 透露自己最近首次尝试接入 Mac 生态，顺势调侃苹果明明搞砸了 AI，Peter 却成了“苹果史上最强 Mac Mini 推销员” [01:57:12](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=7032s)。Peter 连连辟谣：苹果一分佣金也没发，跑 OpenClaw **压根不需要买 Mac Mini**，任何闲置旧机或云端配合 `nodes` 节点皆可——要花钱不如趁机换新笔记本，拿旧电脑当服务器。

但他承认独立本地硬件确有一项关键红利：**住宅 IP** [01:58:09](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=7089s)。OpenClaw 依托 **Playwright** 操控浏览器，如今互联网加速筑起反爬高墙，数据中心 IP 访问网站动辄遭封禁或验证码轰炸，自家宽带住宅 IP 则顺畅得多。

聊到钟爱的 macOS 生态，这位资深前 iOS 开发者流露惋惜 [01:53:01](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=6781s)：虽然自己仍忍不住用 Swift 敲精致菜单栏小工具（如 Codex 用量监控与专为终端去换行的剪贴板工具 **Trimmy**），可到了 2026 年，用 SwiftUI 官方 `AsyncImage` 显示网络图片依然卡顿丢图，连 Codex 都劝他别上生产，逼得他顶着挨骂风险坦言如今常更偏爱功能完整的 **Electron** 应用。至于大批非技术小白涌入 Discord 问“什么是终端”、催促做一键安装包，Peter 却主动按了减速键 [01:59:50](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=7190s)：“在安全做到我敢放心推荐给我妈妈之前，宁可门槛高点、增长慢点。”

### 4.3 实用主义语言观：告别“iOS 工程师”，做跨星系构建者

给编程新手的建议，Peter 浓缩为一个字：**玩（Play）** [02:01:12](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=7272s)。不要怕做出没用的玩具，把 AI 当成“无限耐心的私人导师”尽管发问——有次他让模型“像对 8 岁小孩那样解释一个晦涩数据库概念”，结果模型真拿蜡笔编起童话，逗得他赶紧让模型“把年龄调大点”。他也建议新手去 **Mitchell Hashimoto** 的终端项目 **Ghostty** 等优质开源社区潜水，先谦卑读代码再提 PR。

更深层的跃迁是打破职业与语言牢笼 [02:05:08](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=7508s)。他在各大 iOS 大会上大声疾呼：**“别再把自己当成 iOS 工程师了，你是构建者（builder）！”** 选语言不再受个人语法喜好束缚，而是纯看**生态与场景**：他坦言讨厌 **Go** 的语法，却因生态稳健、自带垃圾回收、跨平台分发省心，把 Go 定为自制 CLI 首选；底座用社区最庞大的 **TypeScript**；推理用 **Python**（若要部署 Windows 就让智能体一键改写成 Go）；追求多线程极致性能用 **Rust/Zig**；深度 macOS 集成则仍用 **Swift**。

---

## 第五章 从十亿设备倦怠出走，到拒绝风投与 Meta、OpenAI 橄榄枝

*原节目时间轴：[02:09:59](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=7799s) – [02:34:58](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=9298s)*

### 5.1 PSPDFKit 十三年沉浮：“别为了退休拼命赚钱”

回望卖掉 **PSPDFKit** 后的三年隐退，Peter 剖白了职业倦怠的真相 [02:09:59](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=7799s)：经营公司 **13 年**、让代码跑在 **10 亿台设备** 上，真正将他磨干的并非高强度编程，而是**“人的摩擦”**——合伙人分歧与高压客户博弈。花两年逐步抽身并完成退出后，他坐在电脑前宛如电影《王牌大间谍》里被吸干“灵气（mojo）”的主角，盯着屏幕内心空空如也，干脆买张单程机票飞去**马德里**隐退三年。

这段空窗期带给他最沉甸甸的人生忠告 [02:12:56](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=7976s)：

> “如果你满脑子想的是‘拼命干几年然后彻底退休享清福’，我强烈不建议这么做。每天早上醒来没有期待、没有真正的挑战，人会极快陷入无聊；一旦无聊，你就会去寻找危险的刺激，甚至滑向毒品与黑暗深渊。我现在之所以处于人生最快乐的阶段，恰恰是因为重新找到了挑战。”

在金钱观上，他同样通透 [02:14:20](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=8060s)：金钱只是“做对了事”的副产品，超过阈值后迅速边际递减——**“芝士汉堡终究只是芝士汉堡”**，一味坐私人飞机住奢华酒店只会让人与真实社会脱节。他成立公益基金会捐出大批财富；最近赴旧金山宁愿订一间“初代合租式”**Airbnb**——因为人生该最大化“体验本身”而非只挑好体验——还在屋里结识了一位酷儿 DJ，现场教她用 Claude Code 创作音乐。

### 5.2 月亏 1–2 万美元、Tailwind 警示与为什么拒绝 VC

爆红后全球顶级风投挤爆邮箱，融数亿美元易如反掌，但 Peter 排斥重开商业公司 [02:17:49](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=8269s)：商业企业版与开源社区必然爆发利益撕裂（比如审计日志 PR 到底该开源还是收费）；他钟爱“像免费啤酒一样的真开源”，厌恶附带商用条款的伪开源协议（如 FSL）。与此同时，传统免费流量开源商业模式也在瓦解——他点出惊人案例：**Tailwind CSS** 几乎人手必备，却因如今全由 AI 智能体写样式、没人再点进官网，被迫**裁员 75%** [02:20:15](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=8415s)。目前 Peter 每月自掏腰包净亏 **1 万到 2 万美元**（OpenAI 等赞助了部分 Token），因为所有社区赞助都被他悉数转赠给了 OpenClaw 依赖的底层个人开源作者（除了财大气粗的 Slack）。

### 5.3 Meta 与 OpenAI 的幕后争夺：扎克伯格写代码，奥特曼递出“雷神之锤”

面对大厂抛来的橄榄枝，Peter 坦言 **Meta** 与 **OpenAI** 最令他心动，并亮明不可动摇的底线：**OpenClaw 必须如 Chromium 与 Chrome 一般永久保持开源**，守护旧金山 **ClawCon** 上那种机器龙虾满场跑、仿佛互联网黄金早期重现的社区热情 [02:22:32](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=8552s)。

同时，他渴望借大厂把个人智能体安全带给数亿普通人。他分享了奥地利非技术朋友 Vahan 的真实经历 [02:25:32](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=8732s)：在 Windows WSL 装上 OpenClaw 并获赠首月约 100 美元 Anthropic 订阅后，Vahan 几天内彻底着迷，自造小工具并主动升到 **200 欧元/月** 顶配套餐；不料几天后却因 Anthropic 封禁第三方规则惨遭封号，心碎之下改订 **10 美元/月** 的 **MiniMax** 照样用得飞起。Peter 直批这种过早锁死产品的做法过于短视。

两家巨头的求贤过程堪称硅谷名场面 [02:31:19](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=9079s)：
- **Meta 阵营**：**Nat Friedman** 与 **Mark Zuckerberg** 亲自把玩 OpenClaw 一整周，高频发来一线反馈。初次联络时，讨厌排日历的 Peter 在 WhatsApp 提议“现在就打吧”，扎克伯格竟回：**“给我十分钟，我得先把手里这段代码写完。”** 电话一通，两人先就“Claude Code 和 Codex 谁更强”激烈争论了十分钟，扎克伯格随后评价 Peter “古怪但才华横溢” [02:32:41](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=9161s)；
- **OpenAI 阵营**：作为自嘲“没拿一分钱的 Codex 头号吹鼓手”，Peter 盛赞 **Sam Altman** 思虑深邃，更透露对方端出了类似 **Cerebras 超高速推理** 级别的算力玩具——“简直像把**雷神之锤（Thor's hammer）**递到了我手里，我被 Token 速度给诱惑了！”

无论最终牵手哪一方，Peter 潇洒表态：“我干这事从来不是为了钱。哪怕以后在大公司不开心，随时可以出来重做自己的项目；我图的就是好玩、体验和真正的影响力。”

---

## 第六章 CLI 取代 MCP、八成应用消亡与编程化为“织毛衣”

*原节目时间轴：[02:34:58](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=9298s) – [03:15:17](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=11717s)*

### 6.1 住院时的心跳问候与“去他的 MCP”架构论战

最后 40 分钟，两人回到 OpenClaw 架构精髓。Peter 认为每位开发者都该亲手写一次智能体循环，因为那是 AI 时代的 `Hello World` [02:35:24](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=9324s)。在众多模块中，他最得意的一个“胡闹点子”是每半小时触发的**主动心跳（Heartbeat）**，初版提示干脆叫“给我点惊喜”。别嘲笑它只是 Cron Job——就像 Dropbox 不过是多走两步的 FTP——几个月前 Peter 做肩部手术住院，平时极少打扰的助手结合上下文意识到他刚动完刀，主动发来一句**“你还好吗？”**，那份温度远非冰冷定时任务可比 [02:38:01](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=9481s)。

谈到 **Skills 与 MCP**，Peter 抛出全场最锐利的架构宣言 [02:38:55](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=9535s)：

> “半年前人人在吹 MCP，我就说：去他的 MCP，每一个 MCP 改成 CLI 都会更好用。如今 OpenClaw 核心层压根没内置 MCP，却根本没人抱怨。”

背后的工程原理一针见血 [02:41:00](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=9660s)：大模型在预训练中早已把 Unix 命令刻进骨髓，一条 **Skill** 只需一句话告知 CLI 存在，模型按需读 `--help` 即可上手；反观 MCP 不仅语法僵硬，致命硬伤在于**不可组合且污染上下文**——天气 MCP 返回一大坨 JSON 会直接撑爆窗口，换成 CLI 则可随手用管道拼上 **`jq`** 或脚本过滤计算，只保留精准输出。MCP 的历史功绩在于倒逼公司开放 API，除 **Playwright** 等强状态工具外，CLI + Skill 才是更自然的范式。

### 6.2 一切 App 皆“慢 API”：80% 应用消亡与反爬博弈

沿着 Playwright 浏览器操控与 CLI，Peter 揭示了消费互联网即将面临的大洗牌 [02:43:17](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=9797s)：他曾逆向 X 内部接口造出极速命令行工具 **Bird**，后来应平台要求下架——可结果并非剥夺能力，只是迫使智能体改用浏览器打开网页读推文，“速度变慢了，但依然可行”。他也呼吁 X 至少提供低频个人只读配额，好让用户用智能体整理、深度研究自己随手收藏却永不回看的推文书签。

同理，Google 没有官方 CLI，他顺手写了个命令行工具连上 Gmail，跳过创业公司动辄耗时半年甚至靠收购换取的 OAuth 认证迷宫；最坏情况也能让智能体亲自点网页，甚至**愉快地勾选“我不是机器人”** [02:58:18](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=10698s)。面对 Cloudflare 或 Medium 封堵，后果很可能是用户改投对智能体友好的网站——就像他如今已改用 **Perplexity** 和 **Brave** 作为底层搜索供给 [02:59:39](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=10779s)。

<figure><img src="assets/fig-3.svg" alt="个人智能体作为新操作系统吞噬 80% 应用并折射软件生态图"><figcaption>图 4：“个人智能体即操作系统”生态折射图——个人智能体汇聚跨应用全局上下文，迫使一切软件沦为慢 API，纯界面订阅壳萎缩，开放接口、线下履约与人类原创胜出。</figcaption></figure>

由此，Peter 重申他震动行业的预言：**个人智能体最终将淘汰约 80% 的现有应用** [02:52:30](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=10350s)。智能体知道你在奥斯汀吃烤牛胸肉、昨晚睡眠质量与压力，顺手改健身计划（告别 MyFitnessPal）、不在家时自动关床垫（告别 Eight Sleep App）、直连 Sonos 音响和家用摄像头；未来只需给智能体配一笔 **100 美元零花钱（allowance）**，它就能调动 **Uber Eats** 甚至“雇佣人类（rent-a-human）”把晚饭摆上桌 [02:54:41](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=10481s)。顽固抗拒浪潮的旧巨头，终将步百视达后尘。

### 6.3 厌恶“AI 味”、哀悼旧手艺与“把力量还给普通人”

极具反差感的是，把 AI 代码用到极致的 Peter，对社交与内容里的 **AI 垃圾（AI slop）** 却秉持绝对零容忍 [02:46:31](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=9991s)：凡用 AI 自动回推的账号一律直接拉黑；面对满邮箱由 AI 润色的“精致来信”，他直言**“我宁愿读你充满语病的蹩脚英语或原始提示词，我们正在迎来重新珍视错别字的时代”** [02:48:36](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=10116s)；个人博客彻底回归纯手工写作；两人甚至一致嫌弃曾新奇两周的 **AI 生成信息图**，认为它们如今像 Comic Sans 字体一样透着廉价与虚假，“它有一种闻得出来的 AI 味（It's a smell）”。

压轴时刻，Lex 抛出无数开发者夜不能寐之问：**AI 会彻底取代人类程序员吗？** [03:00:55](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=10855s)

Peter 没有轻描淡写其中的伤感。他提到当天清晨读到的一篇文章《哀悼我们的手艺并不可耻》，Lex 也动情追忆自己在 Emacs 里倾注心血的岁月。Peter 坦承，**纯粹手工敲代码终将像“织毛衣（knitting）”一样退化为少数人的情趣爱好**，过去因智力供给稀缺而虚高的程序员薪资也会消退，就像蒸汽机时代引发的阵痛一样 [03:01:11](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=10871s)。但他坚定鼓舞同行：**编程只是造产品的一小环，你从来不只是程序员，你是构建者（builder）**——构思造什么、打磨触感与架构的深度心流并未消失。

回应欧洲大会上“数据中心耗水”的质问时，他算出对多数人而言每月少吃一个牛肉汉堡即可抵消个人 Token 消耗的水碳足迹，而全球高尔夫球场耗水远超所有数据中心之和 [03:08:30](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=11310s)。听完 Lex 对硅谷泡沫与普通劳动者短期阵痛的温和提醒，Peter 分享了支撑自己前行的温暖回响 [03:11:07](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=11467s)：挣扎求生的小企业主来信说 OpenClaw 帮他们自动催发票、回客服后重拾松弛；父母写信感谢它赋予残障女儿前所未有的自主能力；且普通人绝非只能绑定昂贵封闭生态（如 Anthropic Cowork），用 **Kimi**、**MiniMax** 或免费本地模型一样能用上强大助手。

望着奥地利维也纳 **500 人 ClawCon** 上争相报名上台分享自造作品的热潮 [03:13:03](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=11583s)，Peter 为这场风暴落下最动人的结语：**“归根结底，这是把力量交还给普通人（power to the people）——这才是 AI 带来最美好的东西，而不仅仅是一台制造垃圾内容的机器。”** Lex 笑着自嘲开场喊“龙虾教父（Clawfather）”一下同时踩了《教父》和 Claude 两个商标，并最终以伏尔泰的名言作结：“能力越大，责任越大。” [03:15:17](https://www.youtube.com/watch?v=YFjfBk8HI5o&t=11717s)
