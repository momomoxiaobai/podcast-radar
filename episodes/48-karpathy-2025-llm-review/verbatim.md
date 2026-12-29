# 2025 LLM Year in Review (Andrej Karpathy) · 原文全文

> **来源说明**：源自官方原文全文（https://karpathy.bearblog.dev/year-in-review-2025/）
>
> **阅读导航**：本页为 100% 完整原始文本（零删减，支持上方关键词检索跳转）。快速把握核心结论请切换 [[tab:digest|精华摘要]]，图文结构化精读请切换 [[tab:transcript|精编全文]]，人物与概念速查见 [[tab:glossary|人物与术语]]。

---

## 完整正文实录

# 2025 LLM Year in Review

 19 Dec, 2025

2025 has been a strong and eventful year of progress in LLMs. The following is a list of personally notable and mildly surprising "paradigm changes" - things that altered the landscape and stood out to me conceptually.

> **译**：2025 年是大模型（LLM）取得强劲且多事之秋进展的一年。以下是我个人认为显著且略带意外的“范式转变”列表——这些转变改变了行业格局，并在概念上令我印象深刻。

### 1. Reinforcement Learning from Verifiable Rewards (RLVR)

At the start of 2025, the LLM production stack in all labs looked something like this:

> **译**：在 2025 年初，所有实验室的大模型生产技术栈大致如下：

- Pretraining (GPT-2/3 of ~2020)
- Supervised Finetuning (InstructGPT ~2022) and
- Reinforcement Learning from Human Feedback (RLHF ~2022)

This was the stable and proven recipe for training a production-grade LLM for a while. In 2025, Reinforcement Learning from Verifiable Rewards (RLVR) emerged as the de facto new major stage to add to this mix. By training LLMs against automatically verifiable rewards across a number of environments (e.g. think math/code puzzles), the LLMs spontaneously develop strategies that look like "reasoning" to humans - they learn to break down problem solving into intermediate calculations and they learn a number of problem solving strategies for going back and forth to figure things out (see DeepSeek R1 paper for examples). These strategies would have been very difficult to achieve in the previous paradigms because it's not clear what the optimal reasoning traces and recoveries look like for the LLM - it has to find what works for it, via the optimization against rewards.

> **译**：在一段时间内，这是训练生产级大模型稳定且经过验证的标准配方。而在 2025 年，基于可验证奖励的强化学习（RLVR）作为事实上的全新重要阶段加入到了这一组合中。通过让大模型在各种环境（例如数学/代码谜题）中针对自动可验证的奖励进行训练，大模型会自发地发展出在人类看来类似于“推理”的策略——它们学会将问题解决过程分解为中间计算，并学会多种在前后推敲中找出答案的策略（参见 DeepSeek R1 论文中的示例）。在以往的范式中，这些策略是很难实现的，因为大模型的最优推理轨迹和纠错恢复究竟是什么并不明确——它必须通过对奖励的优化，来找到对自己有效的方法。

Unlike the SFT and RLHF stage, which are both relatively thin/short stages (minor finetunes computationally), RLVR involves training against objective (non-gameable) reward functions which allows for a lot longer optimization. Running RLVR turned out to offer high capability/$, which gobbled up the compute that was originally intended for pretraining. Therefore, most of the capability progress of 2025 was defined by the LLM labs chewing through the overhang of this new stage and overall we saw ~similar sized LLMs but a lot longer RL runs. Also unique to this new stage, we got a whole new knob (and and associated scaling law) to control capability as a function of test time compute by generating longer reasoning traces and increasing "thinking time". OpenAI o1 (late 2024) was the very first demonstration of an RLVR model, but the o3 release (early 2025) was the obvious point of inflection where you could intuitively feel the difference.

> **译**：与 SFT 和 RLHF 阶段不同——这两个阶段相对而言较为轻量/短暂（属于计算量较小的微调），RLVR 涉及针对客观的（不可作弊的）奖励函数进行训练，这允许进行更长时间的优化。事实证明，运行 RLVR 能够提供极高的“能力/成本”比，从而吞噬了原本用于预训练的算力。因此，2025 年的大部分能力进展，都是由大模型实验室消耗这一新阶段的算力红利所定义的；总体而言，我们看到大模型的大小保持大致相当，但强化学习（RL）的训练轮数长得多。同样这是该新阶段所特有的，我们获得了一个全新的调节旋钮（以及相关的标度律），通过生成更长的推理轨迹和增加“思考时间”，来将能力控制为测试时计算（test-time compute）的函数。OpenAI o1（2024 年底）是 RLVR 模型的最早演示，但 o3 的发布（2025 年初）则是一个明显的拐点，让你能直观地感受到其中的差异。

### 2. Ghosts vs. Animals / Jagged Intelligence

2025 is where I (and I think the rest of the industry also) first started to internalize the "shape" of LLM intelligence in a more intuitive sense. We're not "evolving/growing animals", we are "summoning ghosts". Everything about the LLM stack is different (neural architecture, training data, training algorithms, and especially optimization pressure) so it should be no surprise that we are getting very different entities in the intelligence space, which are inappropriate to think about through an animal lens. Supervision bits-wise, human neural nets are optimized for survival of a tribe in the jungle but LLM neural nets are optimized for imitating humanity's text, collecting rewards in math puzzles, and getting that upvote from a human on the LM Arena. As verifiable domains allow for RLVR, LLMs "spike" in capability in the vicinity of these domains and overall display amusingly jagged performance characteristics - they are at the same time a genius polymath and a confused and cognitively challenged grade schooler, seconds away from getting tricked by a jailbreak to exfiltrate your data.

> **译**：正是在 2025 年，我（我想整个行业也是如此）开始以更直观的意义内化大模型智能的“形态”。我们不是在“进化/培育动物”，而是在“召唤幽灵”。大模型技术栈的一切都与众不同（神经架构、训练数据、训练算法，尤其是优化压力），因此我们在智能空间中得到截然不同的实体也就不足为奇了，用对待动物的视角去理解它们是不合时宜的。从监督比特（supervision bits）的角度来看，人类神经网络是为了丛林中部落的生存而优化的，而大模型神经网络则是为了模仿人类文本、在数学谜题中收集奖励以及获得人类在 LM Arena 上的点赞而优化的。随着可验证领域使得 RLVR 成为可能，大模型在这些领域附近展现出能力的“突飞猛进”（spike），并总体上表现出有趣且参差不齐（jagged）的性能特征——它们既是天才博学家，又是一个困惑且认知受阻的小学生，随时可能被越狱攻击欺诈并窃取你的数据。

(human intelligence: blue, AI intelligence: red. I like this version of the meme (I'm sorry I lost the reference to its original post on X) for pointing out that human intelligence is also jagged in its own different way.)

> **译**：（人类智能：蓝色，AI智能：红色。我很喜欢这个版本的梗图（抱歉我找不到 X 上原帖的出处了），它指出了人类智能其实也有其独特且参差不齐的一面。）

Related to all this is my general apathy and loss of trust in benchmarks in 2025. The core issue is that benchmarks are almost by construction verifiable environments and are therefore immediately susceptible to RLVR and weaker forms of it via synthetic data generation. In the typical benchmaxxing process, teams in LLM labs inevitably construct environments adjacent to little pockets of the embedding space occupied by benchmarks and grow jaggies to cover them. Training on the test set is a new art form.

> **译**：与此相关的是我在 2025 年对各种基准测试（benchmarks）的普遍冷漠与信任丧失。核心问题在于，基准测试几乎按其结构就是可验证的环境，因此极其容易受到 RLVR 以及通过合成数据生成的较弱形式的影响。在典型的基准刷榜（benchmaxxing）过程中，大模型实验室的团队不可避免地构建出紧邻基准测试所占据的嵌入空间小口袋的环境，并通过长出“锯齿”来覆盖它们。在测试集上进行训练已经成为了一种新的一门艺术。

What does it look like to crush all the benchmarks but still not get AGI?

> **译**：把所有基准测试都刷爆，但依然没有实现 AGI，这究竟是一种怎样的景象？

I have written a lot more on the topic of this section here:

> **译**：关于本节的话题，我在下面写了更多内容：

- Animals vs. Ghosts
- Verifiability
- The Space of Minds

### 3. Cursor / new layer of LLM apps

What I find most notable about Cursor (other than its meteoric rise this year) is that it convincingly revealed a new layer of an "LLM app" - people started to talk about "Cursor for X". As I highlighted in my Y Combinator talk this year (transcript and video), LLM apps like Cursor bundle and orchestrate LLM calls for specific verticals:

> **译**：除了 Cursor 今年爆发式的飞速崛起之外，我认为它最引人注目的一层在于，它令人信服地揭示了“LLM 应用”的新层级——人们开始讨论“各行各业的 Cursor”。正如我在今年 Y Combinator 演讲（转录与视频）中所强调的那样，像 Cursor 这样的 LLM 应用将针对特定垂直领域的 LLM 调用进行打包和编排：

- They do the "context engineering"
- They orchestrate multiple LLM calls under the hood strung into increasingly more complex DAGs, carefully balancing performance and cost tradeoffs.
- They provide an application-specific GUI for the human in the loop
- They offer an "autonomy slider"

A lot of chatter has been spent in 2025 on how "thick" this new app layer is. Will the LLM labs capture all applications or are there green pastures for LLM apps? Personally I suspect that LLM labs will trend to graduate the generally capable college student, but LLM apps will organize, finetune and actually animate teams of them into deployed professionals in specific verticals by supplying private data, sensors and actuators and feedback loops.

> **译**：2025 年有大量的讨论都在探讨这个新应用层的“厚度”究竟如何。大模型实验室会吞噬所有应用，还是 LLM 应用依然有着广阔的用武之地？我个人推测，大模型实验室的趋势是让具有通用能力的“大学生”毕业，而 LLM 应用则通过提供私有数据、传感器、执行器和反馈循环，将它们组织、微调并真正驱动成部署在特定垂直领域的专业人员。

### 4. Claude Code / AI that lives on your computer

Claude Code (CC) emerged as the first convincing demonstration of what an LLM Agent looks like - something that in a loopy way strings together tool use and reasoning for extended problem solving. In addition, CC is notable to me in that it runs on your computer and with your private environment, data and context. I think OpenAI got this wrong because they focused their early codex / agent efforts on cloud deployments in containers orchestrated from ChatGPT instead of simply localhost. And while agent swarms running in the cloud feels like the "AGI endgame", we live in an intermediate and slow enough takeoff world of jagged capabilities that it makes more sense to run the agents directly on the developer's computer. Note that the primary distinction that matters is not about where the "AI ops" happen to run (in the cloud, locally or whatever), but about everything else - the already-existing and booted up computer, its installation, context, data, secrets, configuration, and the low-latency interaction. Anthropic got this order of precedence correct and packaged CC into a delightful, minimal CLI form factor that changed what AI looks like - it's not just a website you go to like Google, it's a little spirit/ghost that "lives" on your computer. This is a new, distinct paradigm of interaction with an AI.

> **译**：Claude Code (CC) 的出现，令人信服地首次展示了 LLM 智能体（Agent）的模样——它以一种循环的方式将工具使用和推理串联起来，以解决复杂的扩展问题。此外, CC 对我而言引人注目的一点在于，它直接运行在你的电脑上，并依托于你的私有环境、数据和上下文。我认为 OpenAI 在这方面走错了方向，因为他们早期将 codex / agent 的努力聚焦于由 ChatGPT 编排的容器化云端部署，而不是简单地使用本地主机（localhost）。尽管运行在云端的智能体集群听起来像是“AGI 的终极形态”，但我们生活在一个能力参差不齐、起飞速度足够缓慢的过渡世界中，因此直接在开发者的电脑上运行智能体更有意义。请注意，真正重要的核心区别不在于“AI 运维”恰好运行在哪里（云端、本地还是其他地方），而在于其他一切——已经存在且启动的计算机、它的安装环境、上下文、数据、机密信息、配置以及低延迟的交互。Anthropic 做对了这一优先级顺序，并将 CC 打包成了一种令人愉悦的、极简的 CLI 外形，从而改变了 AI 的面貌——它不仅是一个像谷歌那样供你访问的网站，更是一个“居住”在你电脑上的小小精灵/幽灵。这是一种全新且独特的与 AI 交互的范式。

### 5. Vibe coding

2025 is the year that AI crossed a capability threshold necessary to build all kinds of impressive programs simply via English, forgetting that the code even exists. Amusingly, I coined the term "vibe coding" in this shower of thoughts tweet totally oblivious to how far it would go :). With vibe coding, programming is not strictly reserved for highly trained professionals, it is something anyone can do. In this capacity, it is yet another example of what I wrote about in Power to the people: How LLMs flip the script on technology diffusion, on how (in sharp contrast to all other technology so far) regular people benefit a lot more from LLMs compared to professionals, corporations and governments. But not only does vibe coding empower regular people to approach programming, it empowers trained professionals to write a lot more (vibe coded) software that would otherwise never be written. In nanochat, I vibe coded my own custom highly efficient BPE tokenizer in Rust instead of having to adopt existing libraries or learn Rust at that level. I vibe coded many projects this year as quick app demos of something I wanted to exist (e.g. see menugen, llm-council, reader3, HN time capsule). And I've vibe coded entire ephemeral apps just to find a single bug because why not - code is suddenly free, ephemeral, malleable, discardable after single use. Vibe coding will terraform software and alter job descriptions.

> **译**：2025 年是 AI 跨越能力阈值的一年，人们只需通过英语就能构建各种令人印象深刻的程序，甚至完全忘记代码本身的存在。有趣的是，我在那条充满头脑风暴的推文中随口创造了“vibe coding”（氛围编程）这个词，完全没有意识到它会传播得这么广 :)。有了 vibe coding，编程不再是受过高度专业训练的人士的专属，而是任何人都能做的事。在这方面，它是我在《权力归于人民：大模型如何颠覆技术传播的剧本》（Power to the people: How LLMs flip the script on technology diffusion）一文中写的内容的又一个例证——与以往所有技术形成鲜明对比的是，普通人相比于专业人士、企业和政府，能从大模型中获得更多的收益。但 vibe coding 不仅赋能普通人去涉足编程，还赋能专业人士编写大量原本永远不会被编写的（vibe coded）软件。在 nanochat 中，我用 vibe coding 在 Rust 中编写了我自己的高度优化的自定义 BPE 分词器，而无需去采用现有的库或在那个水平上去学习 Rust。今年我用 vibe coding 开发了许多项目，作为我想让其存在的某个事物的快速应用演示（例如，参见 menugen、llm-council、reader3、HN 时间胶囊）。甚至为了找出单个 bug，我也用 vibe coding 编写了整个短暂的应用——因为代码突然变得免费、短暂、具可塑性、用完即弃。Vibe coding 将重塑软件形态并改变职位描述。

### 6. Nano banana / LLM GUI

Google Gemini Nano banana is one of the most incredible, paradigm-shifting models of 2025. In my world view, LLMs are the next major computing paradigm similar to computers of the 1970s, 80s, etc. Therefore, we are going to see similar kinds of innovations for fundamentally similar kinds of reasons. We're going to see equivalents of personal computing, of microcontrollers (cognitive core), or internet (of agents), etc etc. In particular, in terms of the UIUX, "chatting" with LLMs is a bit like issuing commands to a computer console in the 1980s. Text is the raw/favored data representation for computers (and LLMs), but it is not the favored format for people, especially at the input. People actually dislike reading text - it is slow and effortful. Instead, people love to consume information visually and spatially and this is why the GUI has been invented in traditional computing. In the same way, LLMs should speak to us in our favored format - in images, infographics, slides, whiteboards, animations/videos, web apps, etc. The early and present version of this of course are things like emoji and Markdown, which are ways to "dress up" and lay out text visually for easier consumption with titles, bold, italics, lists, tables, etc. But who is actually going to build the LLM GUI? In this world view, nano banana is a first early hint of what that might look like. And importantly, one notable aspect of it is that it's not just about the image generation itself, it's about the joint capability coming from text generation, image generation and world knowledge, all tangled up in the model weights.

> **译**：Google Gemini Nano banana 是 2025 年最不可思议、最具范式转变意义的模型之一。在我的世界观中，大语言模型（LLM）是继 20th 世纪 70 年代、80 年代等之后的下一个重大计算范式。因此，我们将出于本质上相似的原因看到类似的技术创新。我们将看到个人计算、微控制器（认知核心）、互联网（智能体网络）等的同类替代品。特别是就 UI/UX 而言，与 LLM“聊天”有点像在 20 世纪 80 年代向计算机控制台下达命令。文本是计算机（以及 LLM）原始且偏爱的数据表示形式，但它并不是人们偏爱的格式，尤其是在输入端。人们其实并不喜欢阅读文本——这既慢又费力。相反，人们喜欢以视觉和空间方式消费信息，这就是传统计算中图形用户界面（GUI）被发明的原因。同理，LLM 应该以我们偏爱的格式与我们对话——通过图像、信息图表、幻灯片、白板、动画/视频、Web 应用等。这种趋势的早期和当前版本当然是诸如 emoji 和 Markdown 之类的事物，它们是通过标题、粗体、斜体、列表、表格等对文本进行视觉“美化”和布局以利于更轻松阅读的方式。但究竟谁来构建 LLM 的 GUI 呢？在这种世界观下，nano banana 是其雏形的最初迹象。重要的是，它引人注目的一点在于，它不仅仅关乎图像生成本身，更关乎由文本生成、图像生成以及世界知识共同带来的协同能力，所有这些都交织在模型权重之中。

TLDR. 2025 was an exciting and mildly surprising year of LLMs. LLMs are emerging as a new kind of intelligence, simultaneously a lot smarter than I expected and a lot dumber than I expected. In any case they are extremely useful and I don't think the industry has realized anywhere near 10% of their potential even at present capability. Meanwhile, there are so many ideas to try and conceptually the field feels wide open. And as I mentioned on my Dwarkesh pod earlier this year, I simultaneously (and on the surface paradoxically) believe that we will both see rapid and continued progress and that yet there is a lot of work to be done. Strap in.

> **译**：简而言之。2025 年是 LLM 令人兴奋且略带惊喜的一年。LLM 正在作为一种新型智能涌现，它比我预期的要聪明得多，同时也比我预期的要笨得多。无论如何，它们都极其有用，而且我认为目前行业甚至还没发挥出现有能力下 10% 的潜力。与此同时，有太多的想法亟待尝试，从概念上看，该领域显得海阔天空。正如我今年早些时候在 Dwarkesh 的播客中所提到的那样，我同时（表面上看很矛盾地）坚信，我们既会看到迅速且持续的进展，同时又有很多工作要做。系好安全带吧。
