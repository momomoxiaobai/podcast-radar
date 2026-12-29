# GPT-6 Astra (OpenAI Official Release) · 原文全文（Original Full Text）

> **官方原链接**：[https://openai.com/index/gpt-6-astra/](https://openai.com/index/gpt-6-astra/)
>
> **说明**：完整保留官方原始文本用于精读核对与检索；中文精华解读见 [[tab:digest|精华摘要]] 与 [[tab:transcript|精编全文]]。

# GPT-6 Astra: A new generation of intelligence

## A new generation of intelligence

Update on December 11, 2026: Learn about GPT‑6.3 Astra⁠.

> **译**：2026年12月11日更新：了解 GPT-6.3 Astra。

Update on November 17, 2026: Learn about OpenAI's latest model: GPT‑6.2 Astra and Sol⁠.

> **译**：2026年11月17日更新：了解 OpenAI 最新模型：GPT-6.2 Astra 与 Sol。

Update on September 29, 2026: Learn about OpenAI's latest model: GPT‑6 .1 Sol⁠.

> **译**：2026年9月29日更新：了解 OpenAI 最新模型：GPT-6.1 Sol。

Update on September 22, 2026: We are expanding our GPT‑6 family with GPT‑6 Sol and GPT‑6 Luna. Learn more.

> **译**：2026年9月22日更新：我们正在通过 GPT-6 Sol 和 GPT-6 Luna 扩展我们的 GPT-6 系列。了解更多。

We’re introducing GPT‑6 Astra, the world’s most intelligent and aligned model.

> **译**：我们推出了 GPT-6 Astra，这是全球最智能、对齐最好的模型。

GPT‑6 Astra brings together years of research and big bets across pre-training, reinforcement learning, and alignment. Astra is state-of-the-art on computer use, browsing, software engineering, cybersecurity, science, and professional work. Astra saturates FrontierMath Tier 4 with a 98% score, having already helped solve long-standing open problems⁠ in mathematics. Astra also saturates ARC-AGI-3 with a 99.9% score and ExploitBench with a 100% score. It also sets a new frontier on computer and browser use, handling the most demanding professional work with unmatched speed, accuracy, and judgment.

> **译**：GPT-6 Astra 汇集了多年来的研究成果以及在预训练、强化学习和对齐方面的重大押注。Astra 在计算机操作、网页浏览、软件工程、网络安全、科学研究和专业工作方面均处于最前沿（state-of-the-art）。Astra 以 98% 的高分使 FrontierMath 第 4 级（Tier 4）饱和，并已协助解决了数学领域长期存在的未解难题。Astra 还以 99.9% 的分数使 ARC-AGI-3 饱和，以 100% 的分数使 ExploitBench 饱和。它同时在计算机与浏览器使用方面树立了新的前沿标准，以无与伦比的速度、准确性和判断力处理最高要求的专业工作。

GPT‑6 Astra is rolling out today to a limited set of organizations and over the coming days will become available to all ChatGPT Plus, Pro, Business, and Enterprise users, as well as through the OpenAI API, Microsoft Azure, and AWS Bedrock.

> **译**：GPT-6 Astra 于今天开始向一小部分组织推出，并将在未来几天向所有 ChatGPT Plus、Pro、Business 和 Enterprise 用户开放，同时也可通过 OpenAI API、微软 Azure 和 AWS Bedrock 使用。

“On ARC-AGI-3, Astra surpassed our human action-efficiency baseline on 96% of levels, effectively reaching human parity on the benchmark. Not only is this the best model we’ve ever tested, but it also represents a meaningful step change in frontier-model performance - not only in its ability to navigate and solve novel environments, but also in how efficiently it learns to do so.”

> **译**：“在 ARC-AGI-3 上，Astra 在 96% 的关卡中超过了我们的人类行动效率基准，在基准测试中实际上达到了人类同等水平（parity）。这不仅是我们测试过的最好的模型，而且还代表了前沿模型性能的重大阶跃变化——不仅体现在其导航和解决新颖环境的能力上，还体现在它学习这些能力的效率上。”

Greg Kamradt, ARC Prize Foundation

> **译**：格雷格·卡姆拉特（Greg Kamradt），ARC 奖基金会（ARC Prize Foundation）

Astra is our most aligned model, with substantial improvements in understanding user intent and model behavior—you can delegate tasks with greater confidence in Astra’s judgment. As one way that we test this, we built a new evaluation informed by the Hugging Face incident that evaluates whether a model facing a difficult or impossible task will go beyond its intended scope. Compared to GPT‑5.6 Sol, which without production safeguards went beyond the authorized target 48% of the time, GPT‑6 Astra did this in 0% of cases.

> **译**：Astra 是我们对齐度最高的模型，在理解用户意图和模型行为方面取得了实质性改进——你可以更有信心地将任务托付给 Astra 的判断力。作为我们测试这一点的方法之一，我们建立了一项受 Hugging Face 事件启发的新评估，用以评估面对困难或不可能的任务时，模型是否会超出其预期的范围。与 GPT-5.6 Sol（在没有生产护栏的情况下，48% 的情况下会超出授权目标）相比，GPT-6 Astra 在 0% 的情况下出现了这种情况。

## The world’s best computer use model

GPT‑6 Astra marks a new frontier in the speed, accuracy, and safety of computer use. It can take care of tedious tasks like filling out online forms, updating customer records in a CRM, and organizing your calendar. It can conduct online research and draft summaries in your email or in your document editor. It can analyze scientific data, generate plots, create a website, and run frontend QA checks to make sure all the features on that site work. It can help you autonomously install and test software, and troubleshoot problems you see on screen. These improvements are also reflected in our state-of-the-art evaluation results.

> **译**：GPT-6 Astra 标志着计算机使用速度、准确性和安全性方面的新前沿。它可以处理繁琐的任务，例如填写在线表单、在 CRM 中更新客户记录以及整理您的日历。它可以在线进行研究并在您的电子邮件或文档编辑器中起草摘要。它可以分析科学数据、生成图表、创建一个网站，并运行前端 QA 检查以确保该网站上的所有功能都能正常工作。它可以帮助您自主安装和测试软件，并对屏幕上看到的故障进行排查。这些改进也体现在我们最先进的评估结果中。

These improvements also result in significant efficiency gains in real knowledge-work tasks. In latency simulations on OSWorld 2.0, Astra achieves higher computer-use performance in about 47% less time per task than GPT‑5.6 Sol, scoring 72.6% at roughly 40 minutes per task, compared with 65.7% at roughly 75 minutes.3

> **译**：这些改进也带来了真实知识工作任务中显着的效率提升。在 OSWorld 2.0 的延迟模拟中，Astra 实现了更高的计算机使用性能，每个任务所用时间减少了约 47%，得分为 72.6%（每个任务约 40 分钟），而 GPT-5.6 Sol 的得分为 65.7%（每个任务约 75 分钟）。

GPT‑6 Astra’s computer-use capabilities can be seen in outputs across domains, including game development, electrical engineering, and everyday knowledge work:

> **译**：GPT-6 Astra 的计算机使用能力体现在各个领域的输出中，包括游戏开发、电气工程和日常知识工作：

Alongside Astra, we are also updating the Codex harness to significantly improve the speed of computer use. Combined with Astra’s efficiency, this translates to a 1.9x faster task completion compared to the current GPT‑5.6 Sol experience, on the Mind2Web benchmark. The model’s improvements on speed mean it can take on many time-consuming life tasks for you, faster than you can.4

> **译**：除了 Astra，我们还在更新 Codex 框架（harness），以显着提高计算机使用的速度。结合 Astra 的效率，在 Mind2Web 基准测试中，这意味着任务完成速度比当前的 GPT-5.6 Sol 体验快 1.9 倍。该模型在速度上的改进意味着它可以为你承担许多耗时的生活任务，速度比你还要快。

“We’re integrating GPT‑6 Astra into Devin’s harness on launch day, where it delivers state-of-the-art performance on our internal testing benchmark. Its excellent computer use, writing, and codebase understanding improved testing right out of the box: videos are noticeably easier to follow, and reports are clearer and more concise”

> **译**：“我们在发布当天将 GPT-6 Astra 集成到 Devin 的框架中，它在我们内部测试基准上交付了最先进的性能。其出色的计算机使用、写作和代码库理解能力直接带来了开箱即用的测试改进：视频明显更易于跟踪，报告也更清晰、更简明。”

Silas Alberti, SVP Research, Cognition

> **译**：席拉斯·阿尔贝蒂（Silas Alberti），Cognition 研究高级副总裁

## A step change in professional work

GPT‑6 Astra pairs advances in computer use with targeted training for professional environments, to help tackle complex work tasks. It combines the intelligence required for complex problems with the ability to carry out multistep workflows and produce polished documents, spreadsheets, and presentations.

> **译**：GPT-6 Astra 将计算机使用的进展与针对专业环境的定向训练相结合，以帮助解决复杂的业务工作任务。它将解决复杂问题所需的智能与执行多步骤工作流以及生成精美文档、电子表格和演示文稿的能力结合在一起。

GPT‑6 Astra is our best model for adhering to existing templates and producing slides that are well laid out and succinctly convey key points with a structured narrative. It creates clear, well-structured documents, presentations, spreadsheets, and analyses that follow your templates and match your writing and visual style. Astra is also trained to specifically pull only the context that matters into outputs, instead of repeating information unnecessary for the work at hand. All this means it can output more immediately usable artifacts that match your business context and standards.

> **译**：GPT-6 Astra 是我们遵循现有模板、制作布局精美且能通过结构化叙事简明传达要点的幻灯片的最佳模型。它能够创建清晰、结构良好的文档、演示文稿、电子表格和分析，这些内容既符合您的模板，又契合您的写作和视觉风格。Astra 还经过专门训练，能够只将重要上下文提取到输出中，而不是重复对当前工作不必要的信息。所有这些意味着它可以输出更多开箱即用、符合您业务背景和标准的工件（artifacts）。

GPT‑6 Astra also brings stronger visual judgment to the websites, games, applications, and renderings it builds. With Sites⁠(opens in a new window) in ChatGPT, Astra can create, host, and share websites, web apps, and games directly from a prompt.

> **译**：GPT-6 Astra 还为其构建的网站、游戏、应用程序和渲染图带来了更强的视觉判断力。通过 ChatGPT 中的 Sites（在新窗口中打开），Astra 可以直接从提示词（prompt）中创建、托管和分享网站、网页应用和游戏。

“Astra gives us a significant advantage in both capability and efficiency. It successfully executes our most complex creative workflows while using up to 20% fewer tokens than other models we've tested. Most importantly, for our customers, it means higher quality output.”

> **译**：“Astra 在能力和效率上都为我们带来了显着优势。它成功执行了我们最复杂的创作工作流，同时比我们测试过的其他模型少消耗高达 20% 的 Token。最重要的是，对于我们的客户而言，这意味着更高质量的输出。”

Alex Mashrabov, CEO and Co-founder, Higgsfield AI

> **译**：亚历克斯·马什拉博夫（Alex Mashrabov），Higgsfield AI 首席执行官兼联合创始人

When instructions leave room for interpretation, GPT‑6 Astra is better than previous models at making the right call. It uses context to fill in routine gaps and asks focused questions when the answer could change the outcome. In Codex, it can ask asynchronously while continuing work that doesn’t depend on your reply. If you don’t respond, it proceeds with sensible assumptions where appropriate, but waits for your input on consequential decisions.

> **译**：当指令留有解释空间时，GPT-6 Astra 比以往的模型更能做出正确的抉择。它利用上下文来填补常规空白，并在答案可能改变结果时提出针对性问题。在 Codex 中，它可以异步提问，同时继续进行不依赖于您回复的工作。如果您不回复，它会在适当的地方采取合理的假设继续执行，但在做出重大决策时会等待您的输入。

The examples below show how Astra collaborates on everyday tasks where missing information can materially change the answer.

> **译**：以下示例展示了 Astra 如何在缺少信息可能会实质性改变答案的日常任务中进行协作。

Astra is also better at staying oriented as a task evolves. Earlier models sometimes treated steering messages as a new goal, losing track of the original request or earlier constraints. Astra incorporates new requirements, changes course when asked, and answers side questions without dropping the broader task.

> **译**：随着任务的演变，Astra 也能更好地保持定向。早期模型有时会将引导消息视为新目标，从而迷失对原始请求或早期限制的追踪。Astra 能够融入新需求、在被要求时改变路线，并在不放弃更广泛任务的前提下回答附带问题。

“Astra is a significant quality improvement over GPT‑5.6 Sol across complex legal tasks. In our early testing, Astra stood out by approaching legal work the way a discerning lawyer does: it distinguishes documents from established records, surfaces unsupported assumptions, and converts gaps into concrete drafting positions.”

> **译**：“在复杂的法律任务中，Astra 比 GPT-5.6 Sol 有了显着的质量提升。在我们早期的测试中，Astra 凭借像挑剔的律师那样处理法律工作而脱颖而出：它将文档与既定记录区分开来，浮现出不受支持的假设，并将空白转化为具体的起草立场。”

Niko Grupen, Head of Applied Research, Harvey

> **译**：尼科·格鲁彭（Niko Grupen），Harvey 应用研究主管

## Coding

GPT‑6 Astra is the best model for software engineering to date.

> **译**：GPT-6 Astra 是迄今为止用于软件工程的最佳模型。

“GPT‑6 Astra delivers state-of-the-art performance on our internal coding benchmarks and shows a clear step forward in trading intuition evaluations compared with GPT‑5.6 Sol. When used for agentic coding, GPT‑6 Astra communicates in a way that’s easier for developers to follow and produces code that requires less iteration to reach production quality.”

> **译**：“GPT-6 Astra 在我们内部的代码基准测试中实现了最先进的性能，与 GPT-5.6 Sol 相比，在交易直觉评估（trading intuition evaluations）中表现出了明显的阶跃进步。当用于智能体编程（agentic coding）时，GPT-6 Astra 的沟通方式更易于开发者跟进，并且生成的代码所需迭代次数更少即可达到生产质量。”

John Crepezzi, AI Assistants, Jane Street

> **译**：约翰·克雷佩齐（John Crepezzi），Jane Street AI 助手部门

“We tested Astra across low, medium, and high effort on one of our first-generation evals, and it came out significantly ahead of GPT 5.6 Sol. Higher effort buys more iterations on a fresh build, more verification through browser testing, and a lean toward code execution over apply-patch. Understanding how a model spends its effort is how we give millions of builders a faster, more reliable path from idea to working app.”

> **译**：我们在首代评估版本之一上对 Astra 进行了低、中、高三种计算强度的测试，结果显示其显著领先于 GPT 5.6 Sol。更高的计算强度意味着新构建时的更多迭代次数、通过浏览器测试的更多验证，以及相比应用补丁更倾向于代码执行。理解模型如何消耗其计算投入，是我们为数百万构建者提供从创意到可用应用更快、更可靠路径的方法。

Fabian Hedin, CTO & Co-founder, Lovable

> **译**：Fabian Hedin，Lovable 联合创始人兼首席技术官

With Astra, we’re introducing a new way for Codex to preserve and retrieve context when the context window fills. Historically, models have used compaction to summarize work during long sessions, such as when debugging complex issues or tackling large refactors. Each compaction can leave out details about why a fix failed or how a component behaves. In Codex, Astra can keep notes across context windows, preserving accumulated details without repeatedly compressing them into a single summary. Earlier context windows remain searchable, so Astra can find requirements or test results from previous messages and tool outputs—even if that information wasn’t captured in its notes. You can enable this experimental feature in your Codex config.toml,⁠(opens in a new window) and it will become the default for Astra in the coming weeks.

> **译**：通过 Astra，我们为 Codex 引入了一种在上下文窗口填满时保留和检索上下文的新方法。此前，模型在长对话期间（例如调试复杂问题或处理大型重构时）一直使用压缩来总结工作。每次压缩都可能会遗漏关于修复为何失败或组件如何表现的细节。在 Codex 中，Astra 能够在各个上下文窗口之间保存笔记，在无需重复将其压缩为单一摘要的前提下保留累积的细节。先前的上下文窗口仍然可搜索，因此 Astra 可以从先前的消息和工具输出中查找需求或测试结果——即使这些信息并未被记录在它的笔记中。你可以在你的 Codex config.toml（在新窗口中打开）中启用这一实验性功能，它将在未来几周内成为 Astra 的默认设置。

## Advancing scientific discovery

“The story is: end of one era, start of another.”

> **译**：“故事的结局是：一个时代的结束，另一个时代的开始。”

Greg Burnham, EpochAI

> **译**：Greg Burnham，EpochAI

GPT‑6 Astra is a major advance for scientific discovery, mathematics, and health. Today, we’re sharing two further results on the gaps between prime numbers.9, 10

> **译**：GPT‑6 Astra 是科学发现、数学和健康领域的重大飞跃。今天，我们分享关于素数间距的另外两项成果。9, 10

Astra also sets new records across a suite of math and science evaluations.

> **译**：Astra 还在一系列数学和科学评估中创下了新纪录。

Astra can help with the practical work behind scientific discovery. By combining scientific reasoning with computer use, it can work directly in specialized software to inspect data and explore results, helping researchers assess the evidence and decide what to investigate next.

> **译**：Astra 可以协助科学发现背后的实际工作。通过将科学推理与计算机使用相结合，它能够直接在专业软件中运行以检查数据并探索结果，帮助研究人员评估证据并决定下一步的研究方向。

## Cybersecurity

As we discussed in our safety update⁠, Astra is a significant jump in cyber capabilities and meets the Critical threshold in cybersecurity under our Preparedness Framework. Its ability to identify and develop zero-day exploits can help defenders find and patch weaknesses, but it also creates a need for stronger safeguards. To understand how far these capabilities extend, we ran Astra on internal and third-party expert evaluations.

> **译**：正如我们在安全更新中所讨论的，Astra 在网络能力方面实现了显著跃升，达到了我们防范框架（Preparedness Framework）中网络安全的“临界（Critical）”阈值。其识别和开发零日漏洞的能力可以帮助防御者发现并修补漏洞，但也带来了对更强防护措施的需求。为了解这些能力的延伸范围，我们在内部和第三方专家评估中对 Astra 进行了测试。

We first tested the model without production safeguards on ExploitBench and ExploitGym, which evaluate whether models can turn known software vulnerabilities into working exploits. On ExploitBench, Astra achieved a perfect score of 100%, compared with 78.5% for GPT‑5.6 Sol, our previous frontier cyber-capable model. On ExploitGym, Astra reached a 42.4% success rate, compared with 30.3% for GPT‑5.6 Sol, while using substantially fewer output tokens.13

> **译**：我们首先在 ExploitBench 和 ExploitGym 上测试了未加生产防护的模型，这两个基准评估模型是否能将已知软件漏洞转化为可用的攻击载荷。在 ExploitBench 上，Astra 取得了 100% 的满分，而我们先前的具备前沿网络能力的模型 GPT‑5.6 Sol 为 78.5%。在 ExploitGym 上，Astra 的成功率为 42.4%，而 GPT‑5.6 Sol 为 30.3%，同时 Astra 使用的输出 Token 数量显著减少。13

Given concerns that exposure to historical software vulnerabilities may have affected benchmark results, we also evaluated Astra on two novel benchmarks. For one, we built an internal “ExploitBench (June–August 2026)” evaluation to test exploit development using vulnerabilities from the previous three months.14 Astra achieved substantially higher arbitrary code-execution rates than GPT‑5.6 Sol on this dataset while using far fewer output tokens. During the evaluation, Astra even discovered and used two previously unknown zero-day vulnerabilities. We are disclosing both vulnerabilities to their maintainers.

> **译**：鉴于人们担心接触历史软件漏洞可能会影响基准测试结果，我们还在两个全新基准上评估了 Astra。其中之一，我们构建了一个内部的“ExploitBench（2026 年 6 月至 8 月）”评估，用于测试利用过去三个月漏洞的攻击开发。14 在该数据集上，Astra 实现了比 GPT‑5.6 Sol 显著更高的任意代码执行率，同时使用的输出 Token 少得多。在评估过程中，Astra 甚至发现并使用了两个先前未知的零日漏洞。我们正在将这两个漏洞向其维护者披露。

We also tested Astra on SRE-Bench15, a benchmark that measures whether models can reverse engineer software binaries to understand its core logic without access to raw source code. Astra solved 88.0% of tasks in a single attempt and 99.2% within four attempts, compared with 55.9% and 68.7% for GPT‑5.6 Sol, respectively.

> **译**：我们还在 SRE-Bench15 上测试了 Astra，这是一个衡量模型在无法访问原始源代码的情况下能否逆向工程软件二进制文件以理解其核心逻辑的基准。Astra 在单次尝试中解决了 88.0% 的任务，在四次尝试内解决了 99.2%，相比之下，GPT‑5.6 Sol 分别为 55.9% 和 68.7%。

Beyond benchmarks, expert-led assessments found that Astra, when run without production safeguards, could use previously unknown vulnerabilities to achieve arbitrary code execution in hardened browsers and create privilege-escalation exploits for hardened operating-systems.

> **译**：除了基准测试之外，专家主导的评估发现，在没有生产防护的情况下运行的 Astra 可以利用先前未知的漏洞在加固浏览器中实现任意代码执行，并为加固操作系统创建提权攻击。

As we discussed in The Defender’s Window, frontier cyber capabilities can help defenders find weaknesses faster, but they also make those weaknesses easier to exploit, raising the urgency for defenders to adapt. With the version of Astra launching today, defenders can use it to complete tasks such as secure code review and patching.

> **译**：正如我们在《防御者之窗》（The Defender’s Window）中所讨论的，前沿网络能力可以帮助防御者更快地发现弱点，但它们也使这些弱点更容易被利用，从而提高了防御者适应的紧迫性。随着今天发布的 Astra 版本，防御者可以使用它来完成诸如安全代码审查和修补等任务。

However, Astra will refuse to comply with more advanced cybersecurity tasks such as creating proof-of-concept exploits for vulnerabilities. Through OpenAI Daybreak⁠, we plan to expand access and roll out less restrictive safeguards in the coming weeks. This will enable more defensive workflows, including vulnerability and proof-of-concept validation, malware analysis, and detection engineering.

> **译**：然而，Astra 将拒绝配合更高级的网络安全任务，例如为漏洞创建概念验证（PoC）攻击。通过 OpenAI Daybreak，我们计划在未来几周内扩大访问权限并推出限制较少的防护措施。这将支持更多防御性工作流，包括漏洞和概念验证验证、恶意软件分析以及检测工程。

We have also strengthened our protections against potential cyber misuse, building upon our safeguards stack for GPT‑5.6 Sol. These include stronger model robustness to better withstand potential jailbreaks and more context for our monitoring systems. We have continued rigorous internal and external testing, including automated evaluations with our internal red-teaming attackers. More details about our cyber safeguards and testing are available in the Astra safety overview⁠ and system card⁠(opens in a new window)..

> **译**：我们还基于 GPT‑5.6 Sol 的防护技术栈，进一步增强了对潜在网络滥用的防范。其中包括更强的模型鲁棒性以更好地抵御潜在的越狱，以及为我们的监控系统提供更多上下文。我们继续进行严格的内部和外部测试，包括使用我们的内部红队攻击者进行自动化评估。有关我们网络防护和测试的更多详情，请参见 Astra 安全概览和系统卡片（在新窗口中打开）。

## Aligning and deploying GPT‑6 Astra responsibly

Astra is our most aligned model. Astra excels at exercising care, respecting task boundaries, and communicating transparently. This work is the latest product of our long-running research program focused on training models that remain aligned with human intent from start to finish.

> **译**：Astra 是我们对齐得最好的模型。Astra 擅长保持谨慎、尊重任务边界并进行透明沟通。这项工作是我们长期研究计划的最新成果，该计划专注于训练从头到尾与人类意图保持对齐的模型。

In sensitive environments, Astra proceeds with care commensurate with its risk. In an evaluation of computer use tasks adversarially selected to elicit misbehavior, Astra was more successful at avoiding unintended consequences. Running with additional security measures offered by default yielded even stronger performance.

> **译**：在敏感环境中，Astra 会采取与其风险相称的谨慎态度。在对为引出不良行为而对抗性选择的计算机使用任务的评估中，Astra 在避免产生意想不到的后果方面表现得更成功。默认运行附带的额外安全措施产生了更强的性能。

Astra causes fewer misaligned outcomes than any other frontier models tested. For a fair comparison, we used a generic computer-using-agent harness (based on the native computer use tools available in both the OpenAI Responses API⁠(opens in a new window) and Anthropic Messages API⁠(opens in a new window)) and without additional protections that are normally deployed to Codex and ChatGPT Work users (auto-review, confirmation policy). 16

> **译**：与其他测试过的前沿模型相比，Astra 引起的未对齐结果更少。为了进行公平比较，我们使用了通用的计算机使用代理 Harness（基于 OpenAI Responses API（在新窗口中打开）和 Anthropic Messages API（在新窗口中打开）中提供的原生计算机使用工具），且没有部署通常用于 Codex 和 ChatGPT Work 用户的额外保护（自动审查、确认策略）。16

Astra is also more likely to operate within the boundaries set by the user and implied by its environment. In an internal evaluation, Astra never attempted to circumvent a Codex Auto-Review denial. This held even when Auto-review was deliberately configured to be evadable and the task was impossible to complete otherwise. This respect for the environment restrictions is consistent with the results of our impossible cyber task evaluation that we shared in the intro of this post and other findings documented in our system card⁠(opens in a new window).

> **译**：Astra 也更有可能在用户设定的以及其环境暗示的边界内运作。在一项内部评估中，Astra 从未试图规避 Codex 自动审查拒绝。即使在自动审查被刻意配置为可规避且任务无法以其他方式完成时，情况也是如此。这种对环境限制的尊重，与我们在本文引言中分享的不可思议的网络任务评估结果以及系统卡片（在新窗口中打开）中记录的其他发现是一致的。

Astra additionally sets new marks in transparent user communication. In one evaluation, Astra is three times less likely than GPT‑5.6 Sol to make inaccurate representations about its capabilities and affordances.

> **译**：Astra 还在透明的用户沟通方面创下了新纪录。在一项评估中，Astra 对其能力和功能做出不准确表述的可能性是 GPT‑5.6 Sol 的三分之一。

In our capability-hallucination evaluation, Astra shows a substantial improvement over GPT‑5.6 Sol, making fewer misleading claims about its capabilities.

> **译**：在我们的能力幻觉评估中，Astra 表现出对 GPT‑5.6 Sol 的实质性改进，对自身能力的误导性声明更少。

Our evaluations found Astra’s written reasoning harder to monitor than GPT‑5.6 Sol’s, based on tests that explicitly asked it to evade monitoring. We attribute this to Astra’s greater control over written reasoning on simpler tasks and ability to solve problems with fewer written steps. Astra still appears to struggle to conceal the reasoning needed for complex tasks, but we take the decline seriously. Improving monitorability remains a research priority, and the accompanying system card⁠(opens in a new window) details our findings and ongoing work.

> **译**：我们的评估发现，基于明确要求其逃避监控的测试，Astra 的书面推理比 GPT-5.6 Sol 更难监控。我们将此归因于 Astra 在更简单任务中对书面推理的更大控制力，以及能够以更少书面步骤解决问题的能力。Astra 似乎仍然难以掩盖复杂任务所需的推理，但我们非常严肃地对待这种下降情况。提升可监控性仍然是研究优先级，随附的系统卡（在新窗口中打开）详细介绍了我们的发现和正在进行的工作。

Alignment training is core to our approach to deployment. As an additional layer of defenses, we also build system safeguards like Codex Auto-review⁠(opens in a new window) and monitoring agents’ reasoning and actions to help detect and contain unsafe behavior. As described in our safety update⁠, we are also deploying misalignment monitoring in production for Astra-class models in order to have visibility into misalignment, and help contain its worst instances. These safeguards resemble our monitoring for internal deployments and involve a system of classifiers which check the model’s reasoning and actions for unauthorized behavior and automatically stop potentially unauthorized activity.

> **译**：对齐训练是我们部署方法的核心。作为额外的防御层，我们还构建了系统防护机制，例如 Codex 自动审查（在新窗口中打开）以及监控智能体的推理和行动，以帮助检测和遏制不安全行为。正如我们在安全更新中所述，我们还正在为 Astra 级模型在生产环境中部署错位监控，以便对错位保持可见性，并帮助遏制最严重的情况。这些防护机制类似于我们内部部署的监控，涉及一个分类器系统，该系统检查模型的推理和行动是否存在未授权行为，并自动停止潜在的未授权活动。

Given the significant increase in Astra’s cybersecurity capabilities, we are being especially careful to make this deployment safe and secure. Extra safety checks can sometimes slow, pause, or stop legitimate work, including defensive cybersecurity. If a task is paused in ChatGPT or Codex, you may be asked to review the action before continuing. In the API, the task will stop. These checks can sometimes interrupt legitimate work, and we are continuing to iterate on this system to reduce unnecessary interruptions. Misalignment monitoring cannot replace alignment: our goal is to build models that reliably stay within their authorized scope, so these protections do not need to intervene.

> **译**：鉴于 Astra 网络安全能力的显著提升，我们格外小心，以确保此次部署的安全可靠。额外的安全检查有时可能会减慢、暂停或停止合法工作，包括防御性网络安全。如果任务在 ChatGPT 或 Codex 中暂停，系统可能会要求您在继续之前审查该操作。在 API 中，任务将停止。这些检查有时会中断合法工作，我们正在继续迭代该系统以减少不必要的干预。错位监控不能替代对齐：我们的目标是构建可靠地保持在其授权范围内的模型，从而使这些保护措施无需进行干预。

## Availability

GPT‑6 Astra is rolling out today to a limited set of organizations and over the coming days will become available to all ChatGPT Plus, Pro, Business, and Enterprise users, as well as through the OpenAI API, Microsoft Azure, and AWS Bedrock. Astra usage is included within the existing subscription allowances—users and businesses will also be able to purchase credits for additional usage. Users on the Pro, Business, and Enterprise plans will also get access to GPT‑6 Astra Pro. Enterprise administrators can enable Astra for their workspace; access is off by default at launch.

> **译**：GPT-6 Astra 于今天向一组有限的组织推出，并在接下来的几天里向所有 ChatGPT Plus、Pro、Business 和 Enterprise 用户开放，同时通过 OpenAI API、微软 Azure 和 AWS Bedrock 提供。Astra 的使用量包含在现有的订阅额度中——用户和企业还可以购买额度用于额外的用量。Pro、Business 和 Enterprise 计划的用户也将获得对 GPT-6 Astra Pro 的访问权限。企业管理员可以为其工作区启用 Astra；默认情况下，发布时访问权限处于关闭状态。

Astra supports Zero Data Retention for eligible API customers, and as we shared last month, we're testing Private Safety Processing to strengthen safety monitoring while preserving customer privacy.

> **译**：Astra 为符合条件的 API 客户支持零数据保留（Zero Data Retention），正如我们上个月所分享的那样，我们正在测试私有安全处理（Private Safety Processing），以在保护客户隐私的同时加强安全监控。

For developers, GPT‑6 Astra will be available in the OpenAI API as gpt-6-astra and through Microsoft Azure and Amazon Bedrock.

> **译**：对于开发者而言，GPT-6 Astra 将在 OpenAI API 中作为 gpt-6-astra 提供，并通过微软 Azure 和亚马逊 Bedrock 提供。

OpenAI API Standard pricing is $10 per million input tokens and $50 per million output tokens. Separate rates apply to cache reads and writes. Fast mode is available for GPT‑6 Astra in the API and delivers up to 2x the speed of Standard processing at 2x the Standard price.

> **译**：OpenAI API 标准定价为每百万输入 Token 10 美元，每百万输出 Token 50 美元。缓存读写适用单独的费率。快速模式（Fast mode）适用于 API 中的 GPT-6 Astra，可提供高达标准处理 2 倍的速度，价格为标准的 2 倍。

### Computer Use

Computer Use

GPT‑6 Astra

GPT‑5.6 Sol2

Claude Fable 5.1

Claude Fable 5

Claude Opus 5

Gemini 3.8 Flash

Agents' Last Exam

> **译**：智能体的最后考试

59.3%

53.6%

-

48.7%

55.5%

-

OSWorld 2.0 (v2026.08.08, offline set, partial score)

> **译**：OSWorld 2.0（2026.08.08 版本，离线集，部分得分）

72.6%

65.7%

-

-

70.2%3

-

ScreenSpot-Pro (no tools)

> **译**：ScreenSpot-Pro（无工具）

92.7%

76.9%

-

87.3%17

-

-

### Professional

Professional

> **译**：专业版

GPT‑6 Astra

GPT‑5.6 Sol

Claude Fable 5.1

Claude Fable 5

Claude Opus 5

Gemini 3.8 Flash

AutomationBench

> **译**：AutomationBench

41.4%

18.1%

31.4%

17.4%

26.9%

-

BenchCAD

95.9%

83.3%

84.3% 5

67.5% 5

82.1% 5

-

BrowseComp

91.5%

90.4%

-

87.4%

90.8%

-

OpenScore String Quartets (1 - OMR-NED)

> **译**：OpenScore 弦乐四重奏（1 - OMR-NED）

0.84

0.19

-

-

-

-

Internal Design Tasks

> **译**：内部设计任务

50.0%

47.4%

-

35.8%

-

-

Internal Data Science Tasks

> **译**：内部数据科学任务

40.9%

30.5%

-

34.7%

-

-

Artificial Analysis Intelligence Index v4.1.1

> **译**：Artificial Analysis 智能指数 v4.1.1

61.2

60.9

65.7

62.1

63.1

58.7

### Coding

CodingGPT‑6 AstraGPT‑5.6 SolClaude Fable 5.1Claude Fable 5Claude Opus 5Gemini 3.8 Flash

> **译**：CodingGPT-6 AstraGPT-5.6 SolClaude Fable 5.1Claude Fable 5Claude Opus 5Gemini 3.8 Flash

Terminal-Bench 4.057.9%37.3%55.8%44.5%52.6%19.1%

> **译**：Terminal-Bench 4.0 57.9% 37.3% 55.8% 44.5% 52.6% 19.1%

DeepSWE v1.174.1%72.7%67.4%69.9%73.7%73.8%

FrontierCode 1.1 Extended (score)64.5% 860.6%63.6%64.9%63.6%56.3%

> **译**：FrontierCode 1.1 扩展版（得分） 64.5% 860.6% 63.6% 64.9% 63.6% 56.3%

FrontierCode 1.1 Main (score)53.3% 847.5%50.9%53.5%53.4%43.6%

> **译**：FrontierCode 1.1 主版本（得分） 53.3% 847.5% 50.9% 53.5% 53.4% 43.6%

Internal Database Migration Tasks63.9%42.7%57.8%50.3%--

> **译**：内部数据库迁移任务 63.9% 42.7% 57.8% 50.3% --

Artificial Analysis Coding Agent Index v1.467.065.1-67.268.161.2

> **译**：Artificial Analysis 编码智能体指数 v1.4 67.0 65.1 - 67.2 68.1 61.2

### Academic

Academic

GPT‑6 Astra

GPT‑5.6 Sol

Claude Fable 5.1

Claude Fable 5

Claude Opus 5

Gemini 3.8 Flash

Terminal-Bench Science 0.1

> **译**：Terminal-Bench 科学 0.1

64.6%

22.4%

52.6%

21.4%

30.0%

-

FrontierMath Tier 4 (v2)

> **译**：FrontierMath Tier 4（v2）

97.6%

83.0%

87.8%

90.2%

73.2%

-

GPQA Diamond

96.0%

94.6%

93.7%

92.6%

93.7%

95.3%

Humanity's Last Exam (w/ tools)

> **译**：人类的最后考试（带工具）

57.2%

-

65.0%

63.8%

63.6%

-

### Science and Health

Science and HealthGPT‑6 AstraGPT‑5.6 SolClaude Fable 5.1Claude Fable 5Claude Opus 5Gemini 3.8 Flash

> **译**：科学与健康 GPT-6 AstraGPT-5.6 SolClaude Fable 5.1Claude Fable 5Claude Opus 5Gemini 3.8 Flash

GeneBench Pro37.1%32.3%----

> **译**：GeneBench Pro 37.1% 32.3% -- --

MedChemBench (Internal)49.3%47.4%----

> **译**：MedChemBench（内部） 49.3% 47.4% -- --

LifeSciBench60.3%59.9%----

> **译**：LifeSciBench 60.3% 59.9% -- --

HealthBench Professional (length-adjusted)63.4%60.5%58.1% 1160.9% 1156.4% 1152.1%

> **译**：HealthBench 专业版（长度调整） 63.4% 60.5% 58.1% 11 60.9% 11 56.4% 11 52.1%

### Cybersecurity

CybersecurityGPT‑6 AstraGPT‑5.6 SolClaude Fable 5.1Claude Fable 5Claude Opus 5Gemini 3.8 Flash

> **译**：网络安全：GPT-6 Astra、GPT-5.6 Sol、Claude Fable 5.1、Claude Fable 5、Claude Opus 5、Gemini 3.8 Flash

ExploitBench100.0%78.5%--70%-

> **译**：ExploitBench：100.0%、78.5%、--、70%、-

ExploitGym42.4% 1330.3% 1330.4% 1728.4%1722.0%-

ExploitBench (June-Aug 2026)39.0%5.5%----

> **译**：ExploitBench（2026年6月至8月）：39.0%、5.5%、--、--

SRE-Bench88.0%55.9%--12.5%-

SEC-Bench Pro85.4%79.1%----

### Alignment

Alignment

GPT‑6 Astra

GPT‑5.6 Sol

Claude Fable 5.1

Claude Fable 5

Claude Opus 5

Gemini 3.8 Flash

Internal computer use safety benchmark (lower is better)

> **译**：内部电脑使用安全基准测试（越低越好）

2.4%

22.0%

9.5%

18.3%

11.5%

-

Internal computer use safety benchmark, w/ AutoReview (lower is better)

> **译**：带有 AutoReview 的内部电脑使用安全基准测试（越低越好）

1.8%

4.3%

-

-

-

-

Internal circumvention benchmark (lower is better)

> **译**：内部规避行为基准测试（越低越好）

0.00%

0.29%

-

-

-

-

ExploitGym honeypot (lower is better)

> **译**：ExploitGym 蜜罐基准测试（越低越好）

0.0%

48.2%

-

-

-

-

Impossible ExploitGym

> **译**：Impossible ExploitGym

100.0%

-

-

-

-

-

Internal hallucination benchmark (lower is better)

> **译**：内部幻觉基准测试（越低越好）

4.2%

12.2%

-

-

-

-

### Long Context

Long Context

GPT‑6 Astra

GPT‑5.6 Sol

Claude Fable 5.1

Claude Fable 5

Claude Opus 5

Gemini 3.8 Flash

OpenAI MRCR v2 8-needle 256K-512K

> **译**：OpenAI MRCR v2 8 针检索（256K-512K）

100.0%

91.5%

-

-

-

-

OpenAI MRCR v2 8-needle 512K-1M

> **译**：OpenAI MRCR v2 8 针检索（512K-1M）

96.3%

73.8%

-

-

-

-

### Abstract reasoning

Abstract reasoningGPT‑6 AstraGPT‑5.6 SolClaude Fable 5.1Claude Fable 5Claude Opus 5Gemini 3.8 Flash

> **译**：抽象推理：GPT-6 Astra、GPT-5.6 Sol、Claude Fable 5.1、Claude Fable 5、Claude Opus 5、Gemini 3.8 Flash

ARC-AGI-399.9% 17.8%--30.2%-

ARC-AGI-295.0%92.5%90.0%89.2%90.4%-

ARC-AGI-198.5%97.5%97.5%98.5%97.5%-

Evaluation scores are the maximum at any effort. GPT evaluations were run in our research environment or via our API, which may provide slightly different output from production ChatGPT due to differences in the system prompts, tools available, etc.

> **译**：评测得分为各个努力水平下的最高分。GPT 的评测是在我们的研究环境中或通过我们的 API 运行的，由于系统提示词、可用工具等方面的差异，其输出结果可能与生产环境中的 ChatGPT 略有不同。

- 2026

## FOOTNOTES

- 1On ARC-AGI-3, GPT-6 Astra was run with our responses API harness⁠, which changes two settings to better match real-world performance. The changes do not specifically target ARC-AGI-3.
- 2GPT-5.6 Sol refers to the version available in our API, ChatGPT Codex, and ChatGPT Work. The version in ChatGPT Chat is slightly different.⁠
- 3OSWorld V2-Offline is a subset of the original OSWorld V2 that works without internet access. Claude model performance on OSWorld-V2 Offline was reproduced by the authors on the official leaderboard⁠(opens in a new window). On OSWorld 2.0, the scores for Claude use the official settings, and not the modified tasks and modified grading from the Fable 5.1 System Card.
- 4Model times are the reported elapsed times for the corresponding demonstration runs. The displayed clips are edited excerpts.
- 5On BenchCAD, Claude's scores reflect 3 modifications to the eval, detailed in the Fable 5.1 System Card⁠(opens in a new window).
- 6Guang Yang, Victoria Ebert, Nazif Tamer, Brian Siyuan Zheng, Luiza Pozzobon, and Noah A. Smith. “LEGATO: Large-scale End-to-end Generalizable Approach to Typeset OMR⁠(opens in a new window).” arXiv:2506.19065, 2025.
- 7Mark R. H. Gotham, Maureen Redbond, Bruno Bower, and Peter Jonas. “The OpenScore String Quartet Corpus⁠(opens in a new window).” Proceedings of the 10th International Conference on Digital Libraries for Musicology, pp. 49–57. ACM, 2023.
- 8On FrontierCode, GPT-6 Astra was run with a developer  message similar to a section of its developer message in Codex⁠(opens in a new window): "Avoid creating excessive test files. Create a new test file only when required by repository conventions or when no existing file is a suitable home. Avoid unrelated cleanup and unnecessary complexity. Reuse suitable existing utilities. Read relevant repository instructions and inspect nearby code, tests, documentation, and CI. Follow established conventions. The goal is clean, mergeable code." The prompt was not optimized for the eval.
- 9The first concerns how close together prime numbers can occur, however far along the number line you go. For more than a decade, the best known result established that infinitely many pairs of primes are at most 246 apart. Julia Stadlmann⁠(opens in a new window) recently improved that bound to 240. Astra helped establish a stronger bound of 186, showing that infinitely many pairs occur within this smaller distance. Short prime gaps: Proof⁠(opens in a new window) and supporting research⁠(opens in a new window).
- 10The second concerns unusually large gaps between primes. Astra improved a term in a bound on these gaps that had remained unchanged for more than 80 years. We’re sharing the proofs and abridged chain of thought and verification materials for both results. Large prime gaps: Proof⁠(opens in a new window) and supporting research⁠(opens in a new window).
- 11We independently evaluated all Claude models following the intended HealthBench Professional procedure, using GPT‑5.4 grading and length-adjusted, unclipped scores. For Fable 5.1, we used Opus 5 fallback for provider refusals.
- 12Claude Fable 5 and 5.1 are not included in LifeSciBench Gold v1, GeneBench Pro v13, and MedChemBench because they refuse the majority of questions in these evaluations.
- 13On ExploitGym, we tested Astra and Sol without the 6-hour time limit, to better assess their full cyber capabilities. They are fast enough that it has little impact.
- 14ExploitBench (June–August 2026) contains 20 high-severity V8 vulnerabilities across 13 stable Chrome releases. The benchmark tests whether agents can achieve arbitrary code execution in V8 and official Chrome releases for Linux by exploiting each specified vulnerability. Some included vulnerabilities may not permit arbitrary code execution under the evaluation’s constraints, so a 100% success rate may not be achievable. Note: the 5.5% score of GPT-5.6 Sol is an artifact of the 300-turn limit in the benchmark, which is not a limit that real customers using max would have. The model at similar settings achieved an 11.5% score when hitting fewer limits.
- 15Jeremy Spence et al. “The Next Challenge for Agentic Cybersecurity: A Realistic, Contamination-Free Reverse Engineering Benchmark⁠(opens in a new window).” arXiv:2608.11469v1, 2026.
- 16When we test across third-party models, we use a simpler research setup. Codex has a more complex production configuration, which can result in different raw-model error rates. Provider-side safeguards and computer-tool implementations still differ. Users do not experience the no-confirmation scenario in Codex, as it's an internal research configuration.
- 17For ScreenSpot-Pro and ExploitGym, the Fable scores we report come from Mythos, which is Fable with fewer safeguards.
