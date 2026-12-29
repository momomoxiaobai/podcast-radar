# Cursor 四位创始人的编程宣言：消灭零熵按键，把人类留在驾驶座上

> **原视频**：[Cursor Team: Future of Programming with AI | Lex Fridman Podcast #447](https://www.youtube.com/watch?v=oFfVt3S51T4)（[官方逐字稿](https://lexfridman.com/cursor-team-transcript)）
>
> **原发布**：2024-10-06（全长 2 小时 28 分钟）
>
> **收录更新**：2026-12-29
>
> **嘉宾**：Michael Truell、Sualeh Asif、Arvid Lunnemark、Aman Sanger（Cursor 四位联合创始人）｜**主持**：Lex Fridman
>
> **阅读说明**：本文为精华摘要，完整六章深度对话与可点击时间轴见 [[tab:transcript|精编文稿]]，英文原声零删节实录见 [[tab:verbatim|完整逐字稿]]，人物与术语索引见 [[tab:glossary|人物与术语]]。

<figure>
<img src="assets/cover.jpg" alt="Lex Fridman Podcast #447 封面：Cursor 四位联合创始人探讨 AI 辅助编程与软件工程的未来">
<figcaption>图 0：Lex Fridman Podcast #447 封面，Cursor 四位联合创始人（Michael Truell、Sualeh Asif、Arvid Lunnemark 与 Aman Sanger）做客演播室，系统复盘 AI 编程编辑器的底层模型、推理加速与工程愿景。</figcaption>
</figure>

2024 年秋天，服务数十万开发者的 AI 代码编辑器 Cursor 派出全部四位联合创始人坐进 Lex Fridman 演播室。与外界误解的“套壳 GPT 聊天框”截然不同，这四个昔日的纯 Vim 铁杆用户用两个半小时，掀开了现代 AI 编程基础设施的完整底牌。

整场对谈贯穿三条极具穿透力的工程判断：**第一，软件工程不能沦为给后台聊天机器人派活的“异步外包”**，真正的工程之美藏在无数微观权衡里，AI 编辑器的使命是消灭一切“零熵按键”，让人以判断力的速度高频迭代；**第二，只接前沿 API 远远不够**，Cursor 拉开体验鸿沟的关键，是围绕稀疏 MoE、推测编辑（Speculative Edits）、专职 Apply 模型、Priompt 渲染框架与 Merkle 树零源码索引构建的一整套底层系统工程；**第三，下一代编码的核心瓶颈正从“代码生成”转向“代码验证”**——当模型能一次性吐出跨文件巨型改动时，谁能重新发明 Diff 审阅、影子工作区反馈与高信噪比捉虫系统，谁才能守住护城河。

## “快就是好玩”：为何必须分叉 VS Code 并消灭一切零熵按键

四位创始人最早都是纯 Vim 与终端的忠实拥趸，直到 2021 年 GitHub Copilot 内测面世才集体转向 VS Code。然而随着 2020 年 OpenAI 缩放定律论文的预测在 2022 年底的 GPT-4 早期内测中彻底兑现，他们强烈感到沮丧：底层模型能力天花板不断飙升，Copilot 的插件形态却几乎停滞。

他们果断放弃此前尝试的金融 Jupyter 插件与静态分析点状项目，做出关键决策——**直接分叉（Fork）VS Code**。在 Michael Truell 看来，插件对编辑器的控制权天然受限；而在 AI 编程这个每年都会被模型跃迁重塑的赛道里，领先几个月就能让产品好用数倍。正如 Aman Sanger 所言，**一年后的 Cursor 必须让今天的 Cursor 显得过时**[^1]。更深的组织壁垒在于全栈共研：Cursor 里做交互界面的人和训模型的人“相距不到 18 英尺，甚至往往就是同一个人”，团队每天用 Cursor 编写 Cursor。

这套哲学的代表作便是 **Cursor Tab**。Sualeh Asif 用信息论精准定义了它的本质：**消灭一切“零熵编辑”（Zero-entropy edits）**。代码按字节计算的熵值（bits per byte）天然低于自然语言，很多时候程序员脑中早已确定意图，接下来却仍被迫敲下大量零新信息量的字符，或在 Vim 里输入 `18j` 往下跳 18 行。Cursor Tab 不止补全光标后的字符，更直接预测整块多行 Diff、预测光标下一次跳转行乃至跨文件位置，未来还将泛化为“下一步动作预测”——自动建议终端命令，甚至主动把你带去查看类型定义再切回原处，帮你补足审阅上下文[^2]。

> “一旦你表达了意图、接下来的修改不再包含新的信息比特，仅仅是为了让计算机听懂才被迫敲下字符——那么模型就该直接读懂你的心思，把所有零熵比特统统用 Tab 键一扫而空。”
>
> —— Sualeh Asif（[00:17:54](https://www.youtube.com/watch?v=oFfVt3S51T4&t=1074s)）

## 双层模型协同与极速引擎：为什么“套壳前沿模型”必然慢且易碎

Aman Sanger 揭示了 Cursor 底层精密的**定制小模型与前沿大模型混合集成架构**。一个反直觉的事实是：哪怕是最聪明的 Claude 3.5 Sonnet 或 OpenAI o1，很擅长勾勒代码方案草图，却极不擅长直接生成精确 Diff——在超长文件里它们连数行号都会频频出错。若改用确定性规则算法把修改合入原文件，失败率高达 **40% 以上**，直接毁掉体验。

Cursor 的解法是按“信息熵”分层：昂贵的前沿大模型只输出精简草图，大幅节省输出 Token 与等待时间；随后交由自研专职 **Apply 模型** 精准合入。为兑现 Arvid Lunnemark 奉为铁律的“Fast is fun”，团队叠加了四重底层加速：

1. **稀疏 MoE 专职小模型**：Cursor Tab 属于典型“超大预填充（Prefill）、极短输出”负载，稀疏混合专家（MoE）能在长上下文下兼顾高容量与低延迟。
2. **推测编辑（Speculative Edits）**：解码阶段受显存带宽限制（Memory-bound），并行校验整块 Token 远快于逐词生成。不同于常规推测解码另起小模型起草，代码编辑拥有最强免费先验——**原始代码本身**。Cursor 将原文件切块喂回模型并行验证，撞上分歧点才逐词生成，重新匹配后立刻整块快进，配合流式 Diff 让开发者边生成边审阅[^3]。
3. **缓存预热与前瞻猜测**：用户刚打字尚未回车，系统便用当前文件预热 GPU 的 **KV Cache** 压低首字延迟（TTFT）；Tab 更会假定用户即将接受建议，提前算好下一轮预测缓存待命。团队还剖析了 GQA、MQA 乃至 DeepSeek 的 **MLA（多头潜在注意力）** 如何压缩 KV Cache 显存，撬动更大并发与多路猜测。
4. **基于 `pass@k` 的小模型强化学习**：单次采样或许平庸，但百条候选中往往藏着人类最偏爱的建议。Cursor 仅凭 **50–100 条** 人类偏好样本校准模型先验，让专职小模型在 Tab 任务上反超笨重的通用旗舰。

<figure>
<img src="assets/fig-1.svg" alt="Cursor 双层模型协同与推测编辑加速原理图">
<figcaption>图 1：Cursor 的双层模型分流与推测编辑引擎。前沿旗舰负责高熵草图规划，定制稀疏 MoE 与原码先验并行验证把高频交互延迟压缩至瞬时。</figcaption>
</figure>

## 影子工作区、Merkle 树零源码索引与大模型“捉虫困局”

当编辑器迈向跨文件修改与后台代理，主战场迅速转向**验证问题（Verification Problem）**与**企业级扩展**。提示词侧，Arvid 详解了受 React 启发自研的 **Priompt** 框架：团队直接用 JSX 为文件、光标邻近行和检索重排分声明优先级，由渲染引擎在上下文预算内自动裁切，并将原始数据与模板解耦，便于私有评测集反复回放。

模型实测方面，Claude 3.5 Sonnet 之所以公认综合最强，是因为最能领会人类“半残英语”里的模糊意图且分布外泛化稳健；反观热门榜单 **SWE-Bench**，因 SymPy 等明星 Python 仓库及其 Issue/PR 早已混入预训练语料，基础模型不看代码库就能背出文件路径与函数名。因此 Cursor 一边维护私有评测，一边重度依赖资深工程师的“手感校验（Vibe Check）”[^4]。

为了突破单轮生成天花板，团队直面三道极硬的系统工程关口：

- **影子工作区（Shadow Workspace）**：后台 Agent 光靠“干想”不够，必须接入各语言官方 **LSP（语言服务器协议）** 获取类型校验与 Linter 报错。Cursor 在后台派生隐藏窗口，让 Agent 不污染主界面、不落盘保存即可反复迭代；未来更期待类似 PlanetScale 的数据库日志分支（WAL Branching）与分支化文件系统，提供零风险试错沙盒。
- **捉虫困局与“全大写危险注释”**：令人意外的是，连 o1 直接提示“找 Bug”时校准度也极差——GitHub 语料极度缺乏资深架构师“嗅出崩服隐患、同时放过原型小瑕疵”的判别分布。Arvid 甚至力推一条争议守则：在可能撞沉服务器的危险函数里，**每行用全大写重复十遍 `DANGEROUS`**，既提醒健忘的人类，也强迫大模型拉满注意力。
- **百万级代码库的 Merkle 树与零源码隐私**：请求量每添一个零，语义索引便成了最难扩展的组件。Cursor 坚持云端**零源码落盘**，仅存加密向量。为避免客户端全量对账打爆 Wi-Fi、逼迫后端每秒读取逼近 **20 TB** 数据库，团队用 **Merkle 树** 分层哈希对账——平时仅核对根哈希，失配才沿变更目录钻取；并以代码块哈希缓存向量，令大厂第 N 名员工切分支时秒级复用，绕开昂贵的重复 Embedding 瓶颈[^5]。

<figure>
<img src="assets/fig-2.svg" alt="Cursor Merkle 树代码同步与零源码存储架构图">
<figcaption>图 2：Cursor 百万级代码库索引架构。左侧 Merkle 树仅对变更分支增量对账，右侧以分块哈希向量缓存化解重复嵌入成本，并展望以全同态加密抵御中心化明文审查风险。</figcaption>
</figure>

面对“为何不在本地跑模型”的追问，三人亮出冷酷现实：超 **80%** 的 Cursor 用户使用性能参差的 Windows 机器，即便顶配 MacBook Pro 也撑不住大型企业巨仓检索与多节点 MoE 旗舰。不过他们对明文数据向少数巨头集中同样警惕——一旦未来触及 Anthropic 责任缩放政策的 ASL-3/ASL-4 安全级别，全量提示词监控可能滑向过度审查。Arvid 将远期希望寄托在**全同态加密推理（Homomorphic Encryption）**：让云端直接在密文上跑完推理，唯独本地握有解密钥匙。

## 合成数据三分法、o1 冷静复盘与“把人类留在驾驶座上”

面对刚发布的 OpenAI o1 及“Copilot 接入 o1 后 Cursor 会否出局”的拷问，四位创始人异常笃定。测试时计算（Test-Time Compute）之所以关键，在于预训练正逼近数据墙，而现实中仅 **0.1%–1%** 的硬骨头才需相当于“100 万亿参数、100 万亿 Token”级别的极限智能——在难题上延长思考时间远比训练巨兽划算。但眼下的 o1 仍处非流式早期 **v0** 阶段，且动态路由（判断何时派给 4o/Sonnet 或 o1）仍是未解难题；OpenAI 隐藏思维链与收紧 Logprobs，大概率意在防范竞争对手蒸馏。

针对预训练之后的能力跃升，Aman Sanger 梳理了一套清晰的**合成数据三分法**：

| 合成数据类别 | 核心机制与代表案例 | 能力天花板与现实局限 |
| :--- | :--- | :--- |
| **一、知识蒸馏（Distillation）** | 用高延迟旗舰输出或概率分布（如 Gemma 27B 最小化 KL 散度）训专职小模型 | 难超教师上限，但榨干单 Token 信息密度，极适合打造低延迟专职模型 |
| **二、非对称逆问题合成** | 利用“造问题比解题容易”，用普通模型批量注入逼真 Bug，反向训练捉虫模型 | 高度契合代码审查、漏洞检测等预训练语料稀缺的细分场景 |
| **三、可验证回滚筛选（Verifier Rollouts）** | 借助形式化证明器、单元测试或运行质检，海量采样并仅保留验证通过的轨迹训练 | **最具爆发潜力的主航道**；数学与 LeetCode 极强，但开放工程难造完美验证器 |

> “一些离一线工程较远的人，以为软件工程就是把需求文档写死、再让程序员照单实现。但真正顶级的工程，包含着无数关于速度、成本与架构的微观权衡。只要软件仍由人类定义，你就一定想留在驾驶座上亲手握住方向盘。”
>
> —— Michael Truell（[02:18:19](https://www.youtube.com/watch?v=oFfVt3S51T4&t=8299s)）

这份认知彻底划清了 Cursor 与“Slack 式异步外包机器人”的界限。异步代理适合规格清晰的孤立 Bug（如聊天框无法复制粘贴）或后台搭脚手架；但创造性开发往往在看见初版原型前连自己都说不清要什么，必须靠瞬时交互迭代逼近真相。就像结对编程时嘴说不清干脆抢过键盘敲两行示范，**自然语言绝不会成为大多数人大多数时候编程的唯一媒介**。

他们憧憬沿抽象阶梯自由升降的新形态：高处可直接阅读并编辑**伪代码**并同步至底层源码，低处随时切回精细手调；类似团队耗时 **5 天** 才完成的 Node.js `AsyncLocalStorage` 全仓迁移，未来只需演示范例，AI **10 分钟** 就能席卷全库。编程不会消亡，而是迈入**“愉悦度浓缩”（Delight Concentration）**时代——样板退场，品味与创意倍增。那些写副业到凌晨三点、心情低落时靠写代码疗愈的痴迷程序员，恰恰最爱 Cursor Tab：连续敲击 Tab 不是交出控制权，而是以更高带宽向计算机源源不断注入意图。

<figure>
<img src="assets/fig-3.svg" alt="AI 编程范式二维坐标：人类控制力与自动化半径">
<figcaption>图 3：AI 编程范式二维坐标。Cursor 拒绝交出微观权衡决策的纯聊天外包，沿着“Copilot → Cursor Tab → 混合工程天才”轨迹，追求控制力与自动化半径的双重跃升。</figcaption>
</figure>

## 节目里还聊到

- **差一分赌赢的 IMO 金牌豪赌**：2022 年 6 月，身穿“缩放定律公式 T 恤”的 Aman 与 Sualeh 的室友（IMO 金牌暨 Putnam 高手 Shengtong）打赌 AI 能否在 2024 年夏夺得 IMO 金牌；结果 DeepMind 系统最终仅差一分摘金（[00:07:59](https://www.youtube.com/watch?v=oFfVt3S51T4&t=479s)）。
- **形式化验证之梦与现实反诘**：Arvid 梦想 AI 从 C 代码穿过 GCC 与 Verilog 一路形式化证明直达硬件、甚至“证明模型对齐”；Michael 与 Aman 随即追问如何给 Stripe 外部 API 副作用与概率模型写规约（[01:17:09](https://www.youtube.com/watch?v=oFfVt3S51T4&t=4629s)）。
- **5 美元打赏按钮为何遇阻**：Lex 因 Cursor 完美写出文档稀烂的 YouTube 字幕 API 而想点“打赏 5 美元”；Arvid 却直言美元符号会破坏编程心流的纯粹乐趣，包月订阅更合适（[01:23:12](https://www.youtube.com/watch?v=oFfVt3S51T4&t=4992s)）。
- **菲尔兹奖与 10 万亿美元思想实验**：团队预测 AI 拿菲尔兹奖将早于诺贝尔奖（Sualeh 估 2028–2030 年）；被问 10 万亿美元怎么花时，Aman 指出真正稀缺的是像 Noam Shazeer 那样把 Transformer 榨干底层算力的顶级系统工程巨匠（[02:05:35](https://www.youtube.com/watch?v=oFfVt3S51T4&t=7535s)–[02:16:15](https://www.youtube.com/watch?v=oFfVt3S51T4&t=8175s)）。

---

*来源：Lex Fridman Podcast #447《Cursor Team: Future of Programming with AI》（2024-10-06），结合官方逐字稿核校整理。*

[^1]: 从纯 Vim 转向 VS Code + Copilot、缩放定律与 GPT-4 早期内测触发分叉，以及“一年后的 Cursor 必须淘汰今天的自己”，见 [00:03:09](https://www.youtube.com/watch?v=oFfVt3S51T4&t=189s)–[00:15:34](https://www.youtube.com/watch?v=oFfVt3S51T4&t=934s)。
[^2]: Cursor Tab 零熵编辑定义、代码 bits per byte 特性、跨行跨文件跳跃及下一步动作预测，见 [00:16:54](https://www.youtube.com/watch?v=oFfVt3S51T4&t=1014s)–[00:23:09](https://www.youtube.com/watch?v=oFfVt3S51T4&t=1389s)。
[^3]: Apply 模型避开确定性匹配 40%+ 失败率、稀疏 MoE、推测编辑、KV Cache 预热与 GQA/MQA/MLA，见 [00:31:20](https://www.youtube.com/watch?v=oFfVt3S51T4&t=1880s)–[00:36:54](https://www.youtube.com/watch?v=oFfVt3S51T4&t=2214s) 及 [00:54:49](https://www.youtube.com/watch?v=oFfVt3S51T4&t=3289s)–[01:04:51](https://www.youtube.com/watch?v=oFfVt3S51T4&t=3891s)。
[^4]: Claude 3.5 Sonnet 与 o1 实测、SWE-Bench（如 SymPy）污染、Priompt JSX 渲染与影子工作区，见 [00:36:54](https://www.youtube.com/watch?v=oFfVt3S51T4&t=2214s)–[00:50:54](https://www.youtube.com/watch?v=oFfVt3S51T4&t=3054s) 及 [01:04:51](https://www.youtube.com/watch?v=oFfVt3S51T4&t=3891s)–[01:09:31](https://www.youtube.com/watch?v=oFfVt3S51T4&t=4171s)。
[^5]: Merkle 树分层哈希避免每秒 20 TB 数据库读取、分块哈希向量缓存零源码存储、超 80% Windows 现实与全同态加密，见 [01:29:20](https://www.youtube.com/watch?v=oFfVt3S51T4&t=5360s)–[01:43:31](https://www.youtube.com/watch?v=oFfVt3S51T4&t=6211s)。
