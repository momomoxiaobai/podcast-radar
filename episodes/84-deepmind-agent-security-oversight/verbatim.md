# Bringing Real-Time Security Oversight to AI Agents (Google DeepMind) · 原文全文

> **来源说明**：源自官方原文全文（https://blog.google/innovation-and-ai/models-and-research/google-deepmind/security-oversight-ai-agents/）
>
> **阅读导航**：本页为 100% 完整原始文本（零删减，支持上方关键词检索跳转）。快速把握核心结论请切换 [[tab:digest|精华摘要]]，图文结构化精读请切换 [[tab:transcript|精编全文]]，人物与概念速查见 [[tab:glossary|人物与术语]]。

---

## 官方全文

DeepMind brings real-time security to AI agents

> **译**：DeepMind 为 AI 智能体引入实时安全监督机制

# Bringing real-time security oversight to AI agents

Dec 22, 2026

Today, Google DeepMind shared an early assessment of its built-in security oversight agent — an active defense that inspects agent actions before they run. Pairing rule-based code and Google tools like Open Source Insights with selective AI reasoning, it cut successful prompt injections by nearly 3x alongside existing safeguards in Gray Swan AI testing on Gemini 3.8 Flash, and let nearly 99% of actions across Google’s live internal workflows pass uninterrupted. Read the full post and white paper.

> **译**：今天，Google DeepMind 分享了其内置安全监督智能体（security oversight agent）的早期评估成果——这是一种在智能体动作执行前进行检查的主动防御机制。在 Gemini 3.8 Flash 的 Gray Swan AI 测试中，它将基于规则的代码、Google 工具（如开源洞察 Open Source Insights）与选择性 AI 推理相结合，在现有安全防护的基础上，将成功的提示词注入攻击减少了近 3 倍；同时，在 Google 的实时内部工作流中，让近 99% 的操作得以畅通无阻地执行。阅读完整文章及白皮书。

Posted in:

##  Related stories

 Google DeepMind

> **译**：Google DeepMind

###  How we got Gemini back to the frontier

 By News from Google Team  AI

> **译**：作者：Google 团队人工智能新闻组

###  Google’s 2026 year in review: Research breakthroughs for the agentic era

 By James Manyika & Koray Kavukcuoglu & Demis Hassabis  Google.org

> **译**：作者：詹姆斯·曼尼卡（James Manyika）、科雷·卡夫库克鲁（Koray Kavukcuoglu）及杰米斯·哈萨比斯（Demis Hassabis），Google.org

###  A new fund to help scientists validate AI-generated ideas

 By Leslie Yeh  Google DeepMind

> **译**：作者：莱斯利·叶（Leslie Yeh），Google DeepMind

###  Introducing EmbeddingGemma for Biomedicine

 By Pranav Palleti & Shanfeng Zhang

> **译**：作者：普拉纳夫·帕列蒂（Pranav Palleti）与山峰·张（Shanfeng Zhang）

---

## Full DeepMind Technical Post (https://deepmind.google/blog/bringing-real-time-security-oversight-to-ai-agents/)

Real-time security oversight for autonomous AI agents — Google DeepMindSkip to main content December 21, 2026 Responsibility & Safety

> **译**：面向自主 AI 智能体的实时安全监督——Google DeepMind，跳转至主内容，2026 年 12 月 21 日，责任与安全

# Bringing real-time security oversight to AI agents

Pushmeet Kohli and Raluca Ada Popa

> **译**：普什米特·科利（Pushmeet Kohli）与拉卢卡·阿达·波帕（Raluca Ada Popa）

Read the technical paperShare

> **译**：阅读技术论文，分享

Securing agent actions by combining AI reasoning, classic security rules, and Google security ecosystem tools

> **译**：通过结合 AI 推理、经典安全规则以及 Google 安全生态系统工具，保障智能体操作的安全

Unlike traditional chatbots, autonomous AI agents take real actions—running commands, reading external content, and accessing files across multi-step workflows. That creates a new attack surface: adversaries can hide malicious instructions inside ordinary content an agent encounters, such as a web page, document, or code repository, tricking it into misusing its own permissions to exfiltrate data or run unauthorized code.

> **译**：与传统聊天机器人不同，自主 AI 智能体会采取真实动作——在多步骤工作流中运行命令、读取外部内容以及访问文件。这带来了一个新的攻击面：攻击者可以将恶意指令隐藏在智能体遇到的普通内容中（例如网页、文档或代码库），从而诱骗其滥用自身权限来窃取数据或运行未授权的代码。

Because static security rules struggle with open-ended tasks and standalone AI monitors can themselves be fooled, defending agents calls for a hybrid approach—pairing rule-based code and security tools with selective AI reasoning.

> **译**：由于静态安全规则难以应对开放式任务，且独立的 AI 监视器本身也可能被欺骗，因此保卫智能体需要一种混合方法——将基于规则的代码和安全工具与选择性的 AI 推理结合起来。

That’s why today we’re sharing an early assessment of Google DeepMind’s built-in security oversight agent, along with a technical white paper that describes how it defends against prompt injection attacks.

> **译**：正因如此，今天我们分享了 Google DeepMind 内置安全监督智能体的早期评估成果，并附有一份技术白皮书，阐述其如何防御提示词注入攻击。

Working alongside Google DeepMind’s existing model-level and system-level safeguards, our security oversight agent is an active defense that governs what an autonomous agent does before it acts—inspecting real actions across multi-step workflows rather than just checking prompts and outputs.

> **译**：我们的安全监督智能体与 Google DeepMind 现有的模型级和系统级防护协同工作，是一种主动防御机制，负责在自主智能体采取行动之前对其行为进行管控——检查多步骤工作流中的真实操作，而不仅仅是检查提示词和输出。

Routine work passes silently, detected threats are designed to be blocked automatically, and high-stakes moves—like sending data to an unfamiliar site or deleting unsaved work—are designed to pause for approval or stop outright.

> **译**：常规工作可以无感通过，检测到的威胁旨在被自动阻断，而高风险操作（如向不熟悉的网站发送数据或删除未保存的工作）则旨在暂停等待审批或直接终止。

It already protects tens of millions of live internal developer actions at Google, and we’ve begun an initial rollout for individuals in Google Antigravity’s Auto mode—starting with key actions like running commands and accessing web links—as well as for code execution in the Gemini app.

> **译**：它已经在 Google 内部保护了数千万次活跃的开发者操作，并且我们已开始针对 Google Antigravity 自动模式（Auto mode）下的个人用户进行初步推出——首先从运行命令和访问网页链接等关键操作开始，同时也已应用于 Gemini 应用中的代码执行。

## Key results

Across live deployment, adversarial testing, and third-party evaluations, the security oversight agent cuts successful attacks while keeping workflows moving:

> **译**：在实际部署、对抗性测试和第三方评估中，安全监督智能体在减少成功攻击的同时，保持了工作流的高效运转：

- 4x fewer attacks than a purely AI-based monitor: When an adversarial agent targeted the system directly using an external open-source attack framework, attacks went through 4x less often than with a purely AI-based monitor.
- Nearly 3x fewer attacks in third-party testing: In Gray Swan AI evaluations on an agent using Gemini 3.8 Flash, pairing it with existing safeguards cut successful prompt injection attacks by nearly 3x compared to those safeguards alone.
- Increased resilience to automated red-teaming attacks: In tests based on our recent red-teaming research—where coordinated groups of AI agents collaborate to craft indirect prompt injection attacks—it cut successful attacks against an agent in half.
- Low interruption in live workflows: While helping catch attacks, the system lets nearly 99% of actions across Google’s live internal workflows pass without interruption.

## Advancing a key component of our defense-in-depth stack

Even before introducing this security oversight agent, Google had already built a range of defense-in-depth protections for AI agents, guided by our AI Control Roadmap. Across our agentic systems, those layers include model-level safeguards, AI-based monitoring across multiple layers, isolation and sandboxing, data loss prevention policies, and identity and access controls—tailored to each product's architecture.

> **译**：在引入该安全监督智能体之前，Google 在我们的 AI 控制路线图（AI Control Roadmap）指导下，就已经为 AI 智能体构建了一系列纵深防御保护措施。在我们的智能体系统中，这些层级包括模型级防护、多层基于 AI 的监控、隔离与沙箱、数据 loss 预防策略、身份及访问控制——并根据每个产品的架构进行了定制。

This work advances one specific layer of that stack. As the results above show, it strengthens our ability to help detect and block risky agent actions while reducing unnecessary interruptions—bringing us closer to autonomous agents people can rely on safely while keeping humans in control.

> **译**：这项工作推进了该技术栈中的一个特定层级。正如上述结果所示，它增强了我们检测并阻止高风险智能体操作的能力，同时减少了不必要的打扰，使我们离打造人们能够安全信赖、同时人类始终掌控全局的自主智能体更近了一步。

## How it works: a hybrid, execution-time defense

Fixed security rules handle well-defined risks clearly but struggle with open-ended actions; standalone AI monitors reason more flexibly, yet can still make mistakes, lose context on long tasks, or get misled by hidden instructions.

> **译**：固定的安全规则可以清晰地处理定义明确的风险，但在面对开放式动作时显得力不从心；独立的 AI 监视器推理更灵活，但仍可能犯错、在长任务中丢失上下文，或被隐藏的指令误导。

The key advance behind our security oversight agent is to invoke AI selectively. Rather than delegating end-to-end security decisions to a single, monolithic AI monitor, it invokes AI for targeted tasks when needed and makes the majority of decisions in code—making those decisions more reliable and harder to evade.

> **译**：我们安全监督智能体背后的关键突破在于选择性地调用 AI。它没有将端到端安全决策委托给单一的整体式 AI 监视器，而是在需要时针对特定任务调用 AI，并将大多数决策交由代码来完成——这使得决策更加可靠且更难以被规避。

As needed, our security oversight agent also calls out to constantly updated Google tools like Open Source Insights to help block known malicious code before it runs. It can also track where files and data come from within a session to help catch multi-step attacks—and helps guard against everyday mistakes like accidentally deleting project files or running a hard-to-reverse command.

> **译**：根据需要，我们的安全监督智能体还会调用不断更新的 Google 工具（如开源洞察 Open Source Insights），以帮助在恶意代码运行之前将其阻断。它还能在一个会话内追踪文件和数据的来源，从而帮助捕获多步骤攻击，并有助于防范日常失误，例如意外删除项目文件或运行难以撤销的命令。

Together, these checks make up the broader security oversight agent—evaluated end to end in our testing, and rolling out gradually across select internal and external products.

> **译**：这些检查共同构成了更广泛的安全监督智能体——在我们的测试中进行了端到端评估，并在部分内部和外部产品中逐步推出。

## What’s next

No single safeguard stops every attack, and strengthening these defenses remains an active area of research. We’ll continue expanding security oversight gradually across Google Antigravity and the Gemini app—stay tuned for more to come. Read the full architecture, benchmark results, and open research questions in our white paper.

> **译**：没有任何单一的防护措施能够阻止所有攻击，强化这些防御仍然是一个活跃的研究领域。我们将继续在 Google Antigravity 和 Gemini 应用中逐步扩大安全监督的范围——敬请期待更多精彩内容。请在我们的白皮书中阅读完整的架构、基准测试结果以及开放性研究问题。

## Acknowledgements

This work was co-led by Laurent Simon, Krishnamurthy (Dj) Dvijotham, and Kamalika Chaudhuri. We acknowledge the core security oversight agent team—Niklas Lauffer, Shuo Li, Julien Piet, Mayank Rathee, Francesco Pinto, Pramod Kaushik Mudrakarta, and Ruben Brunk—and thank Jen Ozmen, Lesly Miculicich, Long T Le, and Patrick Kon for their key contributions. We are also grateful to our product and engineering partners Michael Li, Rahul Sridhar, Nihal Balani, and Youssef Khalil for their collaboration. This project was sponsored and advised by Pushmeet Kohli, Raluca Ada Popa, and Four Flynn.

> **译**：这项工作由洛朗·西蒙（Laurent Simon）、克里希纳穆尔蒂·德吉·德维乔塔姆（Krishnamurthy (Dj) Dvijotham）和卡马拉利卡·乔杜里（Kamalika Chaudhuri）共同领导。我们感谢核心安全监督智能体团队成员——尼古拉斯·劳弗（Niklas Lauffer）、硕李（Shuo Li）、朱利安·皮特（Julien Piet）、玛扬克·拉蒂（Mayank Rathee）、弗朗西斯科·平托（Francesco Pinto）、普拉莫德·考希克·穆德拉卡塔（Pramod Kaushik Mudrakarta）和鲁本·布伦克（Ruben Brunk），并感谢延·奥兹曼（Jen Ozmen）、莱斯利·米库利奇（Lesly Miculicich）、龙·T·勒（Long T Le）和帕特里克·孔（Patrick Kon）的关键贡献。我们同样感谢产品与工程合作伙伴迈克尔·李（Michael Li）、拉胡尔·斯里达尔（Rahul Sridhar）、尼哈尔·巴拉尼（Nihal Balani）和优素福·哈利勒（Youssef Khalil）的协作。本项目由普什米特·科利（Pushmeet Kohli）、拉卢卡·阿达·波帕（Raluca Ada Popa）和福尔·弗林（Four Flynn）赞助并提供咨询。

## Related posts

### Securing the future of AI agents

June 2026Responsibility & SafetyLearn more

> **译**：2026 年 6 月，责任与安全，了解更多

### Advancing Gemini's security safeguards

May 2025Responsibility & SafetyLearn more

> **译**：2025 年 5 月，责任与安全，了解更多
