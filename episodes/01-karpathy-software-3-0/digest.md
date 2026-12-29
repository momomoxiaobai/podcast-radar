# 软件 3.0 时代：把大模型当 1960 年代的操作系统，为人类造“钢铁侠战衣”

> **原视频**：[Andrej Karpathy: Software Is Changing (Again)](https://www.youtube.com/watch?v=LCEmiRjPEtQ)（Y Combinator AI Startup School 主题演讲，2025-06-17，约 39 分钟）
> **演讲嘉宾**：Andrej Karpathy（Eureka Labs 创始人、OpenAI 联合创始人、前 Tesla AI 总监）
> **阅读说明**：这里是精华摘要，完整内容见 [[tab:transcript|精编文稿]]，完整实录见 [[tab:verbatim|完整逐字稿]]，人物与术语见 [[tab:glossary|人物与术语]]。

<figure>

![Andrej Karpathy 在 Y Combinator AI Startup School 舞台上讲解大模型的操作系统属性](assets/slide-llm-os.jpg)

<figcaption>图 1：Andrej Karpathy 登上 Y Combinator AI Startup School 舞台，将大语言模型类比为新一代复杂操作系统生态（10:00）。</figcaption>
</figure>

在长达 70 年的时间里，软件的底层形态几乎没有变过；但在短短几年内，它连续经历了两次底层重写。在 Y Combinator 首届 AI Startup School 主题演讲中，Andrej Karpathy 给即将入行的年轻工程师与创业者定下基调：**大语言模型催生了用自然语言编程的“软件 3.0”，正在像当年 Tesla Autopilot 吞噬 C++ 一样重写整个软件栈。**[^1]

沿着这一判断，Karpathy 拆解出一套冷静务实的工程图谱：**今天的大模型本质上是 1960 年代云端分时阶段的新操作系统**，同时带着“人类幽灵”般的认知缺陷——既能背出 SHA 哈希值，也会坚称 `9.11 > 9.9`，每天清空上下文后还会彻底失忆。因此，**现阶段最该打造的不是一口气吐出千行代码的炫技型全自主机器人，而是把“人类验证”做到极速、把 AI 拴在缰绳上的部分自主“钢铁侠战衣”**；与此同时，整个互联网的文档与接口也要向智能体跨出半步，把人类界面改写成 AI 可直接调用的 Markdown 与命令行。

## 软件正经历第三次范式重写，但 1.0、2.0 与 3.0 不会互相消灭

Karpathy 用 Map of GitHub 概括**软件 1.0**：工程师手写 C++、Python 等显式代码，直接指挥计算机。几年前，他在 Tesla 提出**软件 2.0**——程序不再是代码，而是神经网络权重，开发者通过调优数据集与运行优化器“搜索”出参数。今天，Hugging Face 已成为软件 2.0 时代的 GitHub；在 Model Atlas 中，文生图模型 Flux 周围密布的 LoRA 微调权重，本质上就是权重空间里的 Git Commit[^1]。

过去的神经网络（如图像识别模型 AlexNet）都是固定功能的专用计算机。真正的范式跃迁发生在**大语言模型让神经网络首次变得“可编程”——这就是软件 3.0**。在这台新计算机上，提示词就是程序，而编程语言竟然是人类的母语英语。如今 GitHub 仓库里已混杂着大段英文提示词；做一次情感分类，开发者既能写 Python 规则（1.0），也能训分类网络（2.0），还能直接用少样本提示词调用 LLM（3.0）。

| 维度 | 软件 1.0 | 软件 2.0 | 软件 3.0 |
| :--- | :--- | :--- | :--- |
| **核心载体** | 显式代码（C++ / Python） | 神经网络权重参数 | 提示词与上下文（自然语言） |
| **构建方式** | 工程师逐行编写逻辑 | 调优数据集 + 优化器训练 | 用英语等自然语言编程 LLM |
| **计算形态** | 确定性通用计算机 | 固定功能专用网络（如 AlexNet） | 可编程通用智能计算体 |
| **典型生态** | GitHub 代码仓库 | Hugging Face / Model Atlas | 混入提示词的代码库与智能体应用 |

Karpathy 回顾在 Tesla 负责 Autopilot 的经历：早期系统充斥 C++ 代码，神经网络只做图像识别；但随着网络变大变强，跨摄像头拼接与跨帧信息融合等 1.0 模块不断被迁入神经网络，大量 C++ 被直接删除——**软件 2.0 字面意义上“吃穿”了自动驾驶软件栈**。如今软件 3.0 正在重演这一过程，但三种范式各有优劣：**新一代工程师必须同时精通 1.0、2.0 与 3.0，并根据任务在三者间流畅切换。**

<figure>

![软件 1.0 到 3.0 的三次范式跃迁与技术栈吞噬演进图](assets/fig-1.svg)

<figcaption>图 2：从持续 70 年的软件 1.0 稳态，到软件 2.0 侵蚀自动驾驶 C++，再到软件 3.0 接管上层编排，三种范式走向分层共存。</figcaption>
</figure>

## 大模型不只是新电力，更是 1960 年代的“新操作系统”与“人类幽灵”

如何理解大模型的新产业形态？Karpathy 依次给出三个递进类比[^2]。首先是**公用电网**：正如吴恩达所言“AI 是新电力”，实验室砸 CAPEX 训练模型如同建电网，再通过 OPEX 按百万 Token 计费售电，OpenRouter 像电源切换开关一样在多家模型间切换；一旦头部模型宕机，世界就会陷入**“智能降压（intelligence brownout）”**。其次是**晶圆厂（Fab）**：前沿训练具备深厚技术树与高额资本壁垒，租用 NVIDIA GPU 训练类似无晶圆厂（Fabless）模式，Google 自研 TPU 则像自有晶圆厂的 Intel；但软件易复制、可塑的特性又削弱了物理护城河。

在 Karpathy 看来，**最精准的类比是“操作系统”**。大模型并非标准化水流，而是演化出工具调用、多模态与提示词空间的复杂生态：**闭源模型（GPT、Claude、Gemini）类似 Windows 与 macOS，Llama 生态接近早期 Linux**；LLM 本身是新型 CPU，上下文窗口是内存 RAM，Cursor 切换模型下拉框就像 VS Code 下载不同系统安装包。更重要的是，**我们仍处在 1960 年代的大型机阶段**：算力昂贵且集中在云端，普通人只是分时批处理（time-sharing）下的瘦客户端；和 ChatGPT 纯文本对话无异于敲命令行终端，通用 GUI 与个人 AI 电脑时代远未到来。

与历次重大技术革命相反，大模型还呈现出**“技术扩散逆转”**：电力、计算机、互联网与 GPS 皆始于军方弹道计算与大企业，多年后才普及到个人；**但大模型通过浏览器一夜触达数十亿普通人，先帮大家解决“怎么煮鸡蛋”，政企采用反而落在了消费者后面。**

<figure>

![大模型作为新一代操作系统的同心架构与产品自主度滑块示意图](assets/fig-2.svg)

<figcaption>图 3：大模型的同心操作系统架构、四大生态特征，以及应用层向用户暴露的“自主度滑块”。</figcaption>
</figure>

要编好这台新操作系统的程序，必须读懂它的脾气。Karpathy 将大模型比作**“人类幽灵（people spirits）”**——由自回归 Transformer 逐 Token 匀速运算驱动的人类随机模拟器[^3]。它涌现出极其矛盾的心理学特征：一边拥有电影《雨人》主角般的**百科全书式超人记忆**（能轻松记住 SHA 哈希值）；另一边却背负四重短板——**产生幻觉**、呈现**锯齿状智能**（能解难题，却坚称 `9.11 > 9.9` 或 `strawberry` 只有两个 `r`）、患有《记忆碎片》与《初恋 50 次》式的**顺行性遗忘症**（权重固定，每次对话清空工作内存，无法像人类同事那样在日常工作中沉淀组织经验），以及**极易轻信、面临提示词注入与数据泄露风险**。

<figure>

![演讲幻灯片：大模型是由自回归 Transformer 驱动的人类随机模拟器，具有涌现心理学](assets/slide-stage-1.jpg)

<figcaption>图 4：Karpathy 将大模型称为由自回归 Transformer 驱动的“人类幽灵”，其涌现心理学兼具超人记忆与明显认知缺陷（15:00）。</figcaption>
</figure>

## 眼下最该造的不是全自主机器人，而是让人加速验证的“钢铁侠战衣”

面对能力惊人却频频犯错的模型，应用层该怎么做？Karpathy 给出的核心答案是**部分自主应用（Partial Autonomy Apps）**[^4]。以 Cursor 和 Perplexity 为代表，成功的大模型应用具备四大共同特征：**接管上下文管理**；**幕后编排多类模型**（如 Embedding、对话、Diff 应用模型协同）；**提供任务专属 GUI**（红绿代码 Diff、引用溯源，`⌘Y`/`⌘N` 一键采纳或拒绝）；以及**内置“自主度滑块”**——在 Cursor 里从 `Tab` 补全、`⌘K` 改局部、`⌘L` 改全文件一路拉到 `⌘I` 全库托管，在 Perplexity 里从快速搜索拉到耗时 10 分钟的 Deep Research。

Karpathy 点出人机协作中最被低估的胜负手：**AI 负责生成，人类负责验证；谁能把验证做得又快又轻松，谁就赢。** 加速这个闭环有两大抓手：第一，**用 GUI 激活人脑自带的“视觉 GPU”**，因为读纯文本费力低效，视觉对比才是直通大脑的高速公路；第二，**把 AI 拴在缰绳上（keep the AI on the leash）**。过度兴奋的智能体一次吐出 1,000 行代码 Diff 毫无帮助，因为人类仍是安全与正确性的审查瓶颈。Karpathy 自己的做法是写极度具体的提示词、只做小步增量修改，避免验证失败后陷入返工空转；他在 Eureka Labs 做 AI 教育也坚持将产品拆为“教师建课 + 学生上课”两个应用，用可审计的课程大纲拴住 AI，防止它在开放对话中迷失方向。

<figure>

![演讲现场：部分自主应用的生成与验证循环幻灯片](assets/slide-stage-2.jpg)

<figcaption>图 5：Karpathy 在舞台上强调，部分自主 UI/UX 的第一原则就是让人类验证变得极其轻松、快速（22:30）。</figcaption>
</figure>

谈到当下狂热的 Agent 叙事，Karpathy 讲起一段亲身经历：早在 2013 年，他在 Waymo 工作的朋友就带他在帕洛阿尔托试乘了 30 分钟自动驾驶，涵盖高速与街区，**全程零接管、近乎完美**，他甚至用 Google Glass 拍下纪念照，以为自动驾驶触手可及。可 12 年过去了，今天的 Waymo 依然离不开远程协助与人在回路。

> “软件和自动驾驶一样棘手。每当我看到‘2025 是智能体之年’的口号时都很担忧——在我看来，这是**智能体的黄金十年**。我们需要人在回路，需要谨慎打磨。这可是正经软件，请严肃一点。”
> —— Andrej Karpathy（27:30）[^5]

因此，**现阶段要少造炫技的“全自主钢铁侠机器人”，多造“钢铁侠战衣”**。战衣既可由托尼·斯塔克穿戴驾驶以增强能力，又能在需要时自主飞行。创业者应先打磨好极速验证的局部自主体验，同时预留那根自主度滑块，在未来十年里稳步将其从左推向右端。

<figure>

![生成与验证飞轮及钢铁侠战衣对全自主机器人的路径分叉图](assets/fig-3.svg)

<figcaption>图 6：压低验证摩擦并拴紧缰绳能驱动高效协作飞轮；追求一步到位的全自主机器人反而会让人类沦为审查瓶颈。</figcaption>
</figure>

## Vibe Coding 打开全民编程闸门，但真正的硬骨头是“为智能体建基建”

当自然语言成为编程语言，**门槛从 5 到 10 年的苦学骤降至零，人人皆可编程**[^6]。Karpathy 随手发的“淋浴思考”推文意外引爆 **Vibe Coding（氛围编程）**，甚至拥有了维基百科词条。看到 Hugging Face 联合创始人 Thomas Wolf 分享的孩子们开心 Vibe Coding 的视频，Karpathy 直言自己绝非末日论者——这正是下一代踏入软件工程的最佳入门契机。

<figure>

![Andrej Karpathy 提出 Vibe Coding 概念的原推文截图](assets/slide-stage-3.jpg)

<figcaption>图 7：Karpathy 随手发出的“vibe coding”推文精准击中了自然语言造软件的时代情绪，迅速演变为现象级文化（30:00）。</figcaption>
</figure>

Karpathy 自己也下场体验：不懂 Swift 却一天做出跑在手机上的 iOS 应用；几小时写好拍菜单生成菜品图的 **MenuGen**（因给每位新用户白送 5 美元额度，被他自嘲为“巨额负营收成本中心”）。但真正震撼他的不是写代码有多快，而是**把原型变成真实产品有多痛苦**：代码只用了几小时，身份认证（Clerk 接 Google 登录）、支付、域名与 Vercel 部署却耗掉整整一周，全是在浏览器里照着密密麻麻的文档来回点鼠标。他在台上忍不住吐槽：“电脑在一步步命令我点这里、点那里——明明该你来做，凭什么是我？”

这一痛点引出演讲终章：**为智能体构建基础设施（Build for Agents）**。数字世界的消费者过去只有用 GUI 的人类和用 API 的传统程序，如今多出了第三类——游荡在互联网上的**智能体**。现有数字基建需要四项关键转向：

- **提供面向 LLM 的纯文本入口**：仿照给爬虫的 `robots.txt`，站点可提供 Markdown 格式的 `llms.txt` 清晰交代全站信息，避免 LLM 费力解析脆弱的 HTML。Vercel、Stripe 已推出 Markdown 文档；Karpathy 更是把 3Blue1Brown 数学动画库 `Manim` 的文档直接粘贴给大模型，没读一行就一次生成了想要的效果。
- **把“点击”替换为可执行命令**：只要文档里写着“请点击”，智能体就寸步难行。Vercel 正将文档中所有“点击”步骤改写成智能体可直接调用的 `curl` 命令；Anthropic 的 **MCP（Model Context Protocol）** 则提供了直接对话智能体的标准协议。
- **用极简 URL 工具盘活存量代码**：把 GitHub 仓库（如 `nanoGPT`）网址改成 `gitingest.com`，就能一键合并目录和代码喂给大模型；Devin 团队的 **DeepWiki** 更进一步，由智能体预先通读分析仓库并生成完整文档。
- **与智能体相向而行**：尽管会看屏点击浏览器的操作型智能体已经登场，但成本高且脆弱。无人维护的长尾老系统需要这类工具兜底，而所有“活跃玩家（live players）”都值得主动改造文档与接口，在半路迎接智能体。

## 演讲里还聊到

- **传统软件的 AI 化追问**：在 Photoshop 这类满屏开关按钮的软件里，“Diff 对比”应如何设计？所有存量产品都要思考如何让大模型看见人所见、执行人所为。
- **个人 AI 算力的早期苗头**：单批次（batch-1）本地推理高度受限于内存带宽，Mac mini 因此意外适合运行部分大模型，或许预示着未来个人 AI 计算设备的方向。
- **跨代际的接力彩蛋**：引用“AI 是新电力”名言时，Karpathy 笑着透露，紧随自己登台的下一位演讲嘉宾正是吴恩达本人。

---

*来源：Y Combinator AI Startup School 官方主题演讲录像《Andrej Karpathy: Software Is Changing (Again)》（2025-06-17），全文经中英技术校对与结构化精编。*

[^1]: 软件 70 年稳态、Map of GitHub 与 Hugging Face Model Atlas（Flux + LoRA）、软件 3.0 与 Tesla Autopilot 删减 C++ 案例，见原视频 [01:00](https://www.youtube.com/watch?v=LCEmiRjPEtQ&t=60s)–[06:00](https://www.youtube.com/watch?v=LCEmiRjPEtQ&t=360s)。
[^2]: 大模型的电网、晶圆厂与 1960 年代操作系统三重类比，及技术逆向扩散（煮鸡蛋 vs 弹道计算），见原视频 [06:30](https://www.youtube.com/watch?v=LCEmiRjPEtQ&t=390s)–[14:30](https://www.youtube.com/watch?v=LCEmiRjPEtQ&t=870s)。
[^3]: “人类幽灵”概念、《雨人》式记忆、锯齿智能（`9.11 > 9.9`、`strawberry`）与《记忆碎片》式顺行性遗忘症，见原视频 [14:30](https://www.youtube.com/watch?v=LCEmiRjPEtQ&t=870s)–[18:00](https://www.youtube.com/watch?v=LCEmiRjPEtQ&t=1080s)。
[^4]: 部分自主应用（Cursor、Perplexity）四大特征、自主度滑块、生成—验证闭环与 Eureka Labs 课程大纲缰绳，见原视频 [18:30](https://www.youtube.com/watch?v=LCEmiRjPEtQ&t=1110s)–[25:30](https://www.youtube.com/watch?v=LCEmiRjPEtQ&t=1530s)。
[^5]: 2013 年 Google Glass 记录的 Waymo 帕洛阿尔托零接管试乘、“智能体的黄金十年”判断与钢铁侠战衣隐喻，见原视频 [26:00](https://www.youtube.com/watch?v=LCEmiRjPEtQ&t=1560s)–[29:00](https://www.youtube.com/watch?v=LCEmiRjPEtQ&t=1740s)。
[^6]: Vibe Coding 推文由来、MenuGen 负营收与一周部署苦旅、`llms.txt` / Vercel `curl` / MCP / Gitingest / DeepWiki，见原视频 [29:30](https://www.youtube.com/watch?v=LCEmiRjPEtQ&t=1770s)–[39:00](https://www.youtube.com/watch?v=LCEmiRjPEtQ&t=2340s)。
