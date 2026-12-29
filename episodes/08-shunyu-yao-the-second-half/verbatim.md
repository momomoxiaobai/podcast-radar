# The Second Half (Shunyu Yao) · 原文全文（Original Full Text）

> **原文链接**：[https://ysymyth.github.io/The-Second-Half/](https://ysymyth.github.io/The-Second-Half/)
>
> **说明**：完整保留英文原文以便中英对照核查；中文精编见 [[tab:digest|精华摘要]] 与 [[tab:transcript|精编全文]]。

# The Second Half

tldr: We’re at AI’s halftime.

> **译**：摘要：我们正处于人工智能的下半场。

For decades, AI has largely been about developing new training methods and models. And it worked: from beating world champions at chess and Go, surpassing most humans on the SAT and bar exams, to earning IMO and IOI gold medals. Behind these milestones in the history book — DeepBlue, AlphaGo, GPT-4, and the o-series — are fundamental innovations in AI methods: search, deep RL, scaling, and reasoning. Things just get better over time.

> **译**：几十年来，人工智能的发展主要围绕开发新的训练方法和模型展开。事实证明这也确实奏效了：从在国际象棋和围棋中击败世界冠军，到在SAT和律师资格考试中超过绝大多数人类，再到斩获国际数学奥林匹克（IMO）和国际信息学奥林匹克（IOI）的金牌。在这部历史书的座座里程碑背后——深蓝、AlphaGo、GPT-4以及 o 系列——是人工智能方法的根本性创新：搜索、深度强化学习、规模化（Scaling）以及推理。技术在不断演进中变得越来越好。

So what’s suddenly different now?

> **译**：那么，现在究竟有什么不同了？

In three words: RL finally works. More precisely: RL finally generalizes. After several major detours and a culmination of milestones, we’ve landed on a working recipe to solve a wide range of RL tasks using language and reasoning. Even a year ago, if you told most AI researchers that a single recipe could tackle software engineering, creative writing, IMO-level math, mouse-and-keyboard manipulation, and long-form question answering — they’d laugh at your hallucinations. Each of these tasks is incredibly difficult and many researchers spend their entire PhDs focused on just one narrow slice.

> **译**：简而言之：强化学习（RL）终于起作用了。更准确地说：强化学习终于实现了泛化。经历了数次重大弯路和一系列里程碑的累积，我们终于摸索出了一套行之有效的配方，能够利用语言和推理来解决广泛的强化学习任务。就在一年前，如果你告诉大多数人工智能研究人员，有一套单一的配方能够同时搞定软件工程、创意写作、IMO 级别的数学、鼠标键盘操作以及长文本问答——他们一定会嘲笑你的幻觉。其中每一项任务都极其困难，许多研究人员甚至将整个博士生涯都耗费在仅仅一个狭窄的细分领域上。

Yet it happened.

> **译**：然而，它真的发生了。

So what comes next? The second half of AI — starting now — will shift focus from solving problems to defining problems. In this new era, evaluation becomes more important than training. Instead of just asking, “Can we train a model to solve X?”, we’re asking, “What should we be training AI to do, and how do we measure real progress?” To thrive in this second half, we’ll need a timely shift in mindset and skill set, ones perhaps closer to a product manager.

> **译**：接下来会发生什么？人工智能的下半场——正从现在开始——将把重心从「解决问题」转向「定义问题」。在这个新时代，评测（Evaluation）变得比训练更为重要。我们不再仅仅追问「我们能否训练一个模型来解决 X？」，而是开始追问「我们应该训练人工智能去做什么，以及我们该如何衡量真正的进展？」为了在下半场蓬勃发展，我们需要及时转变思维方式和技能组合，这或许更接近于产品经理。

## The first half

To make sense of the first half, look at its winners. What do you consider to be the most impactful AI papers so far?

> **译**：要想理解上半场，看看它的赢家就知道了。在你看来，迄今为止最具影响力的人工智能论文有哪些？

I tried the quiz in Stanford 224N, and the answers were not surprising: Transformer, AlexNet, GPT-3, etc. What’s common about these papers? They propose some fundamental breakthroughs to train better models. But also, they managed to publish their papers by showing some (significant) improvements on some benchmarks.

> **译**：我尝试了斯坦福 224N 课程中的测验，答案并不令人意外：Transformer、AlexNet、GPT-3 等等。这些论文有什么共同点？它们都提出了训练出更好模型的根本性突破。但同时，它们也都是通过在某些基准（Benchmarks）上展示（显著的）改进，成功发表了论文。

There is a latent commonality though: these “winners” are all training methods or models, not benchmarks or tasks. Even arguably the most impactful benchmark of all, ImageNet, has less than one third of the citation of AlexNet. The contrast of method vs benchmark is even more drastic anywhere else —- for example, the main benchmark of Transformer is WMT’14, whose workshop report has ~1,300 citations, while Transformer had >160,000.

> **译**：不过，这里存在一个潜在的共性：这些「赢家」全都是训练方法或模型，而不是基准或任务。甚至可以说，即使是所有基准中最具影响力的 ImageNet，其被引用次数也不到 AlexNet 的三分之一。方法与基准之间的对比在其他地方更为悬殊——例如，Transformer 的主要基准是 WMT’14，其研讨会报告的引用量约为 1,300 次，而 Transformer 的引用量则超过了 160,000 次。

That illustrates the game of the first half: focus on building new models and methods, and evaluation and benchmark are secondary (although necessary to make the paper system work).

> **译**：这说明了上半场的游戏规则：专注于构建新的模型和方法，而评测和基准则退居其次（尽管它们对于让论文系统运转起来是必不可少的）。

Why? A big reason is that, in the first half of AI, methods were harder and more exciting than tasks. Creating a new algorithm or model architecture from scratch – think of breakthroughs like the backpropagation algorithm, convolutional networks (AlexNet), or the Transformer used in GPT-3 – required remarkable insight and engineering. In contrast, defining tasks for AI often felt more straightforward: we simply took tasks humans already do (like translation, image recognition, or chess) and turned them into benchmarks. Not much insight or even engineering.

> **译**：为什么？一个主要原因是，在人工智能的上半场，方法比任务更具挑战性、也更令人兴奋。从零开始创造一个新的算法或模型架构——想想诸如反向传播算法、卷积网络（AlexNet）或 GPT-3 中使用的 Transformer 这样的突破——需要非凡的洞察力和工程能力。相比之下，为人工智能定义任务往往显得更为直接：我们只是把人类已经在做的事情（比如翻译、图像识别或国际象棋）拿来，转化成基准。这并不需要多少洞察力，甚至连工程能力都谈不上多少。

Methods also tended to be more general and widely applicable than individual tasks, making them especially valuable. For example, the Transformer architecture ended up powering progress in CV, NLP, RL, and many other domains – far beyond the single dataset (WMT’14 translation) where it first proved itself. A great new method can hillclimb many different benchmarks because it’s simple and general, thus the impact tends to go beyond an individual task.

> **译**：方法往往也比单一任务更具通用性和广泛适用性，这使得它们格外有价值。例如，Transformer 架构最终推动了计算机视觉（CV）、自然语言处理（NLP）、强化学习（RL）以及许多其他领域的发展——远远超出了它最初证明自己的单一数据集（WMT’14 翻译）。一项伟大的新方法可以在许多不同的基准上实现爬山（hillclimb），因为它简单而通用，因此其影响力往往超越了单个任务。

This game has worked for decades and sparked world-changing ideas and breakthroughs, which manifested themselves by ever-increasing benchmark performances in various domains. Why would the game change at all? Because the cumulation of these ideas and breakthroughs have made a qualitative difference in creating a working recipe in solving tasks.

> **译**：这场游戏已经运行了几十年，激发了改变世界的思想和突破，并在各个领域通过不断提升的基准性能表现出来。为什么这场游戏会发生改变？因为这些思想和突破的累积，在创建解决任务的有效配方方面带来了质的飞跃。

## The recipe

What’s the recipe? Its ingredients, not surprisingly, include massive language pre-training, scale (in data and compute), and the idea of reasoning and acting. These might sound like buzzwords that you hear daily in SF, but why call them a recipe??

> **译**：这个配方是什么？毫不意外，它的成分包括海量的语言预训练、规模（数据和算力），以及推理和行动（Reasoning and Acting）的理念。这些听起来可能像是你在旧金山每天都能听到的流行词，但为什么要称它们为配方呢？

We can understand this by looking through the lens of reinforcement learning (RL), which is often thought of as the “end game” of AI — after all, RL is theoretically guaranteed to win games, and empirically it’s hard to imagine any superhuman systems (e.g. AlphaGo) without RL.

> **译**：我们可以通过强化学习（RL）的视角来理解这一点，强化学习通常被认为是人工智能的「终局」——毕竟，从理论上讲，强化学习注定能赢得游戏，而且从经验来看，很难想象没有强化学习会有什么超人系统（例如 AlphaGo）。

In RL, there are three key components: algorithm, environment, and priors. For a long time, RL researchers focused mostly on the algorithm (e.g. REINFORCE, DQN, TD-learning, actor-critic, PPO, TRPO…) – the intellectual core of how an agent learns – while treating the environment and priors as fixed or minimal. For example, Sutton and Barto’s classical textbook is all about algorithms and almost nothing about environments or priors.

> **译**：在强化学习中，有三个核心组件：算法、环境和先验（Priors）。长期以来，强化学习研究人员主要专注于算法（例如 REINFORCE、DQN、TD-learning、actor-critic、PPO、TRPO……）——即智能体如何学习的智力核心——而将环境和先验视为固定或极简的。例如，萨顿（Sutton）和巴托（Barto）的经典教科书全篇都在讲算法，几乎没有涉及环境或先验。

However, in the era of deep RL, it became clear that environments matter a lot empirically: an algorithm’s performance is often highly specific to the environment it was developed and tested in. If you ignore the environment, you risk building an “optimal” algorithm that only excels in toy settings. So why don’t we first figure out the environment we actually want to solve, then find the algorithm best suited for it?

> **译**：然而，在深度强化学习时代，人们逐渐意识到环境在实践中至关重要：算法的性能往往高度依赖于它被开发和测试时的环境。如果你忽视了环境，就有可能构建出一个只在玩具设定中表现优异的「最优」算法。那么，为什么我们不首先弄清楚我们真正想要解决的环境，然后寻找最适合它的算法呢？

That’s exactly OpenAI’s initial plan. It built gym, a standard RL environment for various games, then the World of Bits and Universe projects, trying to turn the Internet or computer into a game. A good plan, isn’t it? Once we turn all digital worlds into an environment, solve it with smart RL algorithms, we have digital AGI.

> **译**：这正是 OpenAI 最初的计划。它构建了 gym（一个用于各种游戏的标准 RL 环境），然后又推出了 World of Bits 和 Universe 项目，试图把互联网或计算机变成一个游戏。这真是个好计划，不是吗？一旦我们把所有的数字世界都变成一个环境，用聪明的强化学习算法去解决它，我们就拥有了数字通用人工智能（AGI）。

A good plan, but not entirely working. OpenAI made tremendous progress down the path, using RL to solve Dota, robotic hands, etc. But it never came close to solving computer use or web navigation, and the RL agents working in one domain do not transfer to another. Something is missing.

> **译**：计划很好，但并未完全奏效。OpenAI 沿着这条道路取得了巨大进展，利用强化学习解决了 Dota、机器人手等问题。但它从未接近解决计算机使用或网页导航问题，并且在一个领域中工作的强化学习智能体无法迁移到另一个领域。有什么东西缺失了。

Only after GPT-2 or GPT-3, it turned out that the missing piece is priors. You need powerful language pre-training to distill general commonsense and language knowledge into models, which then can be fine-tuned to become web (WebGPT) or chat (ChatGPT) agents (and change the world). It turned out the most important part of RL might not even be the RL algorithm or environment, but the priors, which can be obtained in a way totally unrelated from RL.

> **译**：直到 GPT-2 或 GPT-3 之后，事实证明缺失的那块拼图就是先验。你需要强大的语言预训练来将通用的常识和语言知识提炼到模型中，然后通过微调使其成为网页（WebGPT）或聊天（ChatGPT）智能体（并改变世界）。事实证明，强化学习中最重要部分可能甚至不是强化学习算法或环境，而是先验，而这些先验可以通过与强化学习完全无关的方式获得。

Language pre-training created good priors for chatting, but not equally good for controlling computers or playing video games. Why? These domains are further from the distribution of Internet text, and naively doing SFT / RL on these domains generalizes poorly. I noticed the problem in 2019, when GPT-2 just came out and I did SFT / RL on top of it to solve text-based games - CALM was the first agent in the world built via pre-trained language models. But it took millions of RL steps for the agent to hillclimb a single game, and it doesn’t transfer to new games. Though that’s exactly the characteristic of RL and nothing strange to RL researchers, I found it weird because we humans can easily play a new game and be significantly better zero-shot. Then I hit one of the first eureka moment in my life - we generalize because we can choose to do more than “go to cabinet 2” or “open chest 3 with key 1” or “kill dungeon with sword”, we can also choose to think about things like “The dungeon is dangerous and I need a weapon to fight with it. There is no visible weapon so maybe I need to find one in locked boxes or chests. Chest 3 is in Cabinet 2, let me first go there and unlock it”.

> **译**：语言预训练为聊天创造了很好的先验，但对于控制计算机或玩电子游戏却并非同样管用。为什么呢？这些领域距离互联网文本的分布更远，在这些领域上单纯地进行 SFT（监督微调）/ RL（强化学习）泛化效果很差。我在 2019 年就注意到了这个问题，当时 GPT-2 刚刚问世，我在其基础之上进行 SFT / RL 以求解文本游戏——CALM 是世界上第一个通过预训练语言模型构建的 Agent（智能体）。但该 Agent 需要数百万步的 RL 步骤才能在一个游戏中通过爬山法（hillclimb）取得进展，而且它无法迁移到新游戏中。尽管这正是 RL 的特征，对 RL 研究人员来说并不奇怪，但我发现这很奇怪，因为我们人类可以轻松地玩一个新游戏，并在 zero-shot（零样本）下表现得显著更好。然后我迎来了我人生中的第一个尤里卡时刻（eureka moment）——我们之所以能够泛化，是因为我们可以选择做的不仅仅是「走到 2 号储藏柜」、「用 1 号钥匙打开 3 号宝箱」或「用剑消灭地下城怪物」，我们还可以选择思考诸如「这个地下城很危险，我需要一件武器来战斗。现在没有可见的武器，所以也许我需要在上锁的盒子或宝箱里找找。3 号宝箱在 2 号储藏柜里，让我先去那里并打开它」之类的事情。

Thinking, or reasoning, is a strange kind of action - it does not directly affect the external world, yet the space of reasoning is open-ended and combintocially infinite — you can think about a word, a sentence, a whole passage, or 10000 random English words, but the world around you doesn’t immediate change. In the classical RL theory, it is a terrible deal and makes decision-making impossible. Imagine you need to choose one out of two boxes, and there’s only one box with $1M and the other one empty. You’re expected to earn $500k. Now imagine I add infinite empty boxes. You’re expected to earn nothing. But by adding reasoning into the action space of any RL environment, we make use of the language pre-training priors to generalize, and we afford to have flexible test-time compute for different decisions. It is a really magical thing and I apologize for not fully making sense of it here, I might need to write another blog post just for it. You’re welcome to read ReAct for the original story of reasoning for agents and read my vibes at the time. For now, my intuitive explanation is: even though you add infinite empty boxes, you have seen them throughout your life in all kinds of games, and choosing these boxes prepare you to better choose the box with money for any given game. My abstract explanation would be: language generalizes through reasoning in agents.

> **译**：思考，或者说推理，是一种奇怪的行动——它不直接影响外部世界，然而推理的空间却是开放式的且组合无限的——你可以思考一个词、一句话、整段话，或者 10000 个随机的英文单词，但你周围的世界并不会立即发生改变。在经典的 RL 理论中，这是一个糟糕的交易，它使得决策变得不可能。想象一下，你需要从两个盒子中选择一个，其中只有一个盒子装有 100 万美元而另一个是空的。你预期的收益是 50 万美元。现在想象我加入了无限个空盒子。你预期的收益将为零。但通过将推理引入任何 RL 环境的动作空间中，我们利用了语言预训练的先验来进行泛化，并且我们有能力针对不同的决策提供灵活的 test-time compute（测试时计算）。这真是一件神奇的事情，我为在这里没能完全解释清楚它而感到抱歉，我可能需要专门为此再写一篇博客文章。欢迎阅读 ReAct，了解智能体推理的最初故事以及我当时的心路历程。目前，我直观的解释是：即使你加入了无限个空盒子，你在人生的各种游戏中也已经见过了它们，而选择这些盒子能让你在面对任何给定游戏时，更好地选出装有钱的盒子。我抽象的解释则是：语言通过智能体中的推理实现泛化。

Once we have the right RL priors (language pre-training) and RL environment (adding language reasoning as actions), it turns out RL algorithm might be the most trivial part. Thus we have o-series, R1, deep research, computer-using agent, and so much more to come. What a sarcastic turn of events! For so long RL researchers cared about algorithms way more than environments, and no one paid any attention to priors — all RL experiments essentially start from scratch. But it took us decades of detours to realize maybe our prioritization should have be completely reversed.

> **译**：一旦我们拥有了正确的 RL 先验（语言预训练）和 RL 环境（将语言推理作为动作添加），事实证明 RL 算法反而是最微不足道的部分。因此我们有了 o 系列、R1、deep research、计算机操作智能体（computer-using agent）以及更多即将到来的一切。多么讽刺的转折啊！长期以来，RL 研究人员对算法的关注远远超过对环境的关注，而没有人关注先验——所有的 RL 实验本质上都是从零开始的。但我们经历了数十年的弯路才意识到，也许我们的优先级本该完全颠倒过来。

But just like Steve Jobs said: You can’t connect the dots looking forward; you can only connect them looking backward.

> **译**：正如乔布斯所说：你无法在向前看时将这些点连起来；你只能在向后看时将它们串联起来。

## The second half

This recipe is completely changing the game. To recap the game of the first half:

> **译**：这个配方正在彻底改变游戏规则。回顾上半场的游戏：

- We develop novel training methods or models that hillclimb benchmarks.

- We create harder benchmarks and continue the loop.

This game is being ruined because:

> **译**：这场游戏正在被毁掉，因为：

- The recipe has essentially standardized and industried benchmark hillclimbing without requiring much more new ideas. As the recipe scales and generalizes well, your novel method for a particular task might improve it by 5%, while the next o-series model improve it by 30% without explicitly targeting it.

- Even if we create harder benchmarks, pretty soon (and increasingly soon) they get solved by the recipe. My colleague Jason Wei made a beautiful figure to visualize the trend well:

Then what’s left to play in the second half? If novel methods are no longer needed and harder benchmarks will just get solved increasingly soon, what should we do?

> **译**：那么下半场还有什么可玩的？如果新方法不再被需要，更难的基准测试也很快会被攻克，我们该怎么做？

I think we should fundamentally re-think evaluation. It means not just to create new and harder benchmarks, but to fundamentally question existing evaluation setups and create new ones, so that we are forced to invent new methods beyond the working recipe. It is hard because humans have inertia and seldom question basic assumptions - you just take them for granted without realizing they are assumptions, not laws.

> **译**：我认为我们应该从根本上重新思考评估（evaluation）。这意味着不仅要创建更新、更难的基准测试，还要从根本上质疑现有的评估设置并创建新的设置，从而迫使我们去发明超越现有有效配方的全新方法。这很难，因为人类具有惰性，很少去质疑基本假设——你只是理所当然地接受它们，却没有意识到它们是假设，而不是定律。

To explain inertia, suppose you invented one of the most successful evals in history based on human exams. It was an extremely bold idea in 2021, but 3 years later it’s saturated. What would you do? Most likely create a much harder exam. Or suppose you solved simply coding tasks. What would you do? Most likely find harder coding tasks to solve until you have reached IOI gold level.

> **译**：为了解释惰性，假设你基于人类考试发明了历史上最成功的评估体系之一。这在 2021 年是一个极其大胆的想法，但 3 年后它就已经饱和了。你会怎么做？最有可能的是创建一个难得多的考试。或者假设你解决了简单的编码任务。你会怎么做？最有可能的是寻找更难的编码任务来解决，直到达到 IOI（国际信息学奥林匹克竞赛）金牌水平。

Inertia is natural, but here is the problem. AI has beat world champions at chess and Go, surpassed most humans on SAT and bar exams, and reached gold medal level on IOI and IMO. But the world hasn’t changed much, at least judged by economics and GDP.

> **译**：惰性是自然的，但问题在于：AI 已经在国际象棋和围棋上击败了世界冠军，在 SAT（学术能力评估测试）和律师资格考试上超越了大多数人类，并在 IOI 和 IMO（国际数学奥林匹克竞赛）上达到了金牌水平。但世界并没有发生太大变化，至少从经济学和 GDP 的角度来判断是这样的。

I call this the utility problem, and deem it the most important problem for AI.

> **译**：我称之为效用问题（utility problem），并认为它是 AI 最重要的问题。

Perhaps we will solve the utility problem pretty soon, perhaps not. Either way, the root cause of this problem might be deceptively simple: our evaluation setups are different from real-world setups in many basic ways. To name two examples:

> **译**：也许我们很快就会解决效用问题，也许不会。无论哪种情况，这个问题的根本原因可能简单得超乎想象：我们的评估设置在许多基本方面与现实世界的设置不同。举两个例子：

- Evaluation “should” run automatically, so typically an agent receives a task input, do things autonomously, then receive a task reward. But in reality, an agent has to engage with a human throughout the task — you don’t just text customer service a super long message, wait for 10 minutes, then expect a detailed response to settle everything. By questioning this setup, new benchmarks are invented to either engage real humans (e.g. Chatbot Arena) or user simulation (e.g. tau-bench) in the loop.

- Evaluation “should” run i.i.d. If you have a test set with 500 tasks, you run each task independently, average the task metrics, and get an overall metric. But in reality, you solve tasks sequentially rather than in parallel. A Google SWE solves google3 issues increasingly better as she gets more familiar with the repo, but a SWE agent solves many issues in the same repo without gaining such familiarity. We obviously need long-term memory methods (and there are), but academia does not have the proper benchmarks to justify the need, or even the proper courage to question i.i.d. assumption that has been the foundation of machine learning.

These assumptions have “always” been like this, and developing benchmarks in these assumptions were fine in the first half of AI, because when the intelligence is low, improving intelligence generally improves utility. But now, the general recipe is guaranteed to work under these assumptions. So the way to play the new game of the second half is

> **译**：这些假设「一直」都是如此，在 AI 的上半场，在这些假设下开发基准测试是没有问题的，因为当智能水平较低时，提升智能通常会提升效用。但现在，通用配方在这些假设下保证是行之有效的。因此，玩转下半场新游戏的方式是：

- We develop novel evaluation setups or tasks for real-world utility.

- We solve them with the recipe or augment the recipe with novel components. Continue the loop.

This game is hard because it is unfamiliar. But it is exciting. While players in the first half solve video games and exams, players in the second half get to build billion or trillion dollar companies by building useful products out of intelligence. While the first half is filled with incremental methods and models, the second half filters them to some degree. The general recipe would just crush your incremental methods, unless you create new assumptions that break the recipe. Then you get to do truly game-changing research.

> **译**：这场游戏之所以难，是因为它让人感到陌生。但它令人兴奋。上半场的玩家解决的是电子游戏和考试，而下半场的玩家则通过利用智能构建有用的产品，来打造价值数十亿或数万亿美元的公司。上半场充斥着渐进式的方法和模型，而下半场在某种程度上对它们进行了筛选。通用配方会直接压碎你的渐进式方法，除非你创造出打破该配方的新假设。然后，你就能开展真正具有颠覆性的研究。

Welcome to the second half!

> **译**：欢迎来到下半场！

## Acknowledgements

This blog post is based on my talk given at Stanford 224N and Columbia. I used OpenAI deep research to read my slides and write a draft.

> **译**：这篇博文基于我在斯坦福大学 224N 课程和哥伦比亚大学的演讲。我使用 OpenAI deep research 阅读了我的幻灯片并撰写了初稿。

Written on April 10, 2025

> **译**：写于 2025 年 4 月 10 日
