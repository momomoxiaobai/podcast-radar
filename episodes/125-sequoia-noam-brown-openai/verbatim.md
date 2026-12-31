# OpenAI’s Noam Brown: Why Game Theory Didn’t Lead to General Intelligence (Live at No Limit Finals) · 100% 完整逐字稿（英文原声实录）

> **原视频**：[YouTube 原片](https://www.youtube.com/watch?v=tRaFbDFBl_A) · 节目 *Sequoia Training Data* · 时长约 `30 分钟` · 原发布 `2026-11-24`
>
> **实录说明**：本页完整保留 *Sequoia Training Data* 官方播客原声逐句转写（零删节，共 341 条带时间戳语句；注：播客音频若含少量开场/中插口播，与 YouTube 视频时间轴可能存在数秒至数分钟偏移）。点击任意 `[MM:SS]` 可直接定位播放，上方支持关键词高亮检索及 `中英对照 / 仅中文 / 仅英文` 切换。中文核心提炼见 [[tab:digest|精华摘要]]，深度图文精编见 [[tab:transcript|精编文稿]]，人物与术语索引见 [[tab:glossary|人物与术语]]。

## 第 1 节（00:00 – 00:15）

<figure>
  <img src="assets/cover.jpg" alt="Sequoia Training Data 访谈现场：OpenAI’s Noam Brown: Why Game Theory Did">
  <figcaption>演播室现场实景：<strong>Sequoia Training Data · OpenAI’s Noam Brown: Why Game Theory Didn’t Lead to Gen</strong></figcaption>
</figure>

[00:00](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=0s) Please join me in a round of applause for Gnome and Alfred. Hey, Nan, thank you for coming. It's been a rainy day and this is actually all because of you, because you started studying poker for a while. You and I talked a little bit about your research before you went to open AI. You went from... Studying poker to studying game theory and diplomacy to now reasoning. Like, what, tell us about a little bit about your path. Why did you decide to study poker of all things? Yeah, so 1st of all, it's great to be here. It's really exciting to see all these people working, like able to do so much in an hour.

> **译**：请大家和我一起用热烈的掌声欢迎 Noam 和 Alfred。嗨，Noam，感谢你的到来。今天一直在下雨，其实这一切都要归功于你，因为你很早以前就开始研究扑克了。在你去 OpenAI 之前，我和你聊过一些你的研究。你从……研究扑克，到研究博弈论和 Diplomacy，再到现在的推理研究。能不能跟我们讲讲你的心路历程？在那么多领域里，你当初为什么偏偏决定研究扑克呢？首先，很高兴能来到这里。看到这么多人在现场投入工作，居然能在一个小时内做出这么多成果，真的让人非常兴奋。

[00:42](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=42s) I think it's really incredible. Um, my journey, I started, um, I finished undergrad, I wasn't really sure what I wanted to do, and I figured, I wanted to do research, and I wasn't really sure in what. And when I was looking at grad schools, there was this professor that was looking for people to work on AI to play poker, and I thought, this is great. I have a lot of interest in game theory. I have a lot of interest in computer science, economics, and I had played poker a lot in high school and college, and I loved the game, and I thought it was always really fascinating that there was this perfect strategy to poker that nobody and nobody knew what it was.

> **译**：我觉得这真的很不可思议。呃，说到我的经历，我一开始……我本科毕业时其实不太确定自己想做什么，我想着自己想做研究，但也不确定要研究什么方向。后来我在看研究生院时，有位教授正在招人研究打扑克的 AI，我当时就想，这太棒了。我对博弈论很感兴趣，对计算机科学和经济学也很感兴趣，而且我在高中和大学时打过很多扑克，非常喜欢这个游戏。我一直觉得特别着迷的一点是，扑克其实存在一种完美策略，但谁也不知道那到底是什么。

[01:23](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=83s) But if you could find it, you could just make unlimited money. So I started working on that basically as soon as I started grad school in 2012 and worked on it continuously through my whole PhD. And it's actually pretty unusual to work on something. money during that time, too. I never used it to play online poker, but there is a fun fact. There was the precursor to this, I guess, was the MIT Poker Bots competition, which ran for several years. And as a poor grad students, I wanted to enter this competition because there was $10,000 in prize money.

> **译**：但如果能找到这个策略，就能赚取无穷无尽的钱。所以我基本上在 2012 年一读研就开始研究这个方向，并且在整个博士期间一直在持续做这件事。其实在那个时期一直专注做这样一件事还挺少见的，当时也能顺带考虑赚钱的事。我从来没用它去打过线上扑克，不过有个挺有意思的小插曲。我想大概算作今天这项活动前身的，是已经举办了好几年的 MIT Poker Bots 大赛。作为一个穷研究生，我当时很想参加这个比赛，因为有 10,000 美元的奖金。

[01:52](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=112s) And I wasn't at MIT. So I got one of my MIT friends to collaborate, collaborate with me. And we submitted the poker bot. We won 2 years in a row. 2014 and 2015. And after that, I kind of felt bad about, you know, beating up all these people that don't really know how to make poker bots. So I stopped doing it after that. Um, did you, so if you had 60 minutes to go build a talk about today, given all that you know, how would you start? It's a great question. And I'm actually curious to talk to the contestants in here what strategies they took.

> **译**：当时我并不在 MIT，所以我找了一位 MIT 的朋友和我一起合作，提交了我们的扑克机器人。我们在 2014 年和 2015 年连续两年拿了冠军。在那之后，我多少觉得有点过意不去，老是吊打这些其实不太懂怎么做扑克机器人的人，于是后来就不参加了。呃，如果现在给你 60 分钟，结合你现在所知道的一切，今天从零搭建一个扑克机器人，你会怎么开始？这是个很好的问题。其实我也很好奇，想跟在场的参赛选手聊聊他们都采用了什么策略。

[02:23](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=143s) The, the approaches that we took were very, um, GTO based, and so we would have the agents running, but we basically have the model training, playing, so do it through self-play, using CFR. Later on, it turned into these more neural net-based self-play approaches, but everything was focused on self-play to converge to GTO. And the problem there is that it takes a long time to train. The coding part you can do, without modern LMs, I think you could make the code to run that in an hour, but the training process itself could take many hours.

> **译**：我们当时采用的方法非常偏重 GTO，也就是让智能体跑起来，基本上就是让模型一边训练、一边对弈，通过自博弈并使用 CFR 来实现。后来它演变成了更多基于神经网络的自博弈方法，但核心都是通过自博弈来收敛到 GTO。问题在于这样训练需要很长时间。写代码这部分，即使没有现代 LLM，我想你也能在一小时内写出运行代码，但训练过程本身可能要花上好几个小时。

[02:58](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=178s) I think you could make a pretty low fidelity GTO bot in an hour. I think if you did came in's clustering to reduce the abstraction size to like a pretty small size and then did self-play for like, let's say, 30 minutes. You could actually probably get a half decent poker bot. That said, the format, because it's multiplayer, and because you're not doing, like, an instant runoff kind of tournament where you're always going to, like, eliminate the weakest competitors, we were actually playing against all the competitors.

> **译**：我想你在一小时内就能做出一个低保真度的 GTO 机器人。我觉得如果你用 k-means 聚类把抽象规模压缩到一个相当小的程度，然后再进行比如 30 分钟的自博弈，你大概真能得到一个还算像样的扑克机器人。话虽如此，由于这个赛制是多人对局，而且采用的不是那种总会淘汰最弱选手的即时决胜淘汰赛制，我们实际上是在和所有对手交锋。

[03:30](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=210s) I could see an exploitation-based approach actually being the better one for this kind of tournament structure. So, I think, in this setup, I would probably go for an exploitation-based approach and try to find the, you know, try to observe the weaknesses of the opponents and then exploit that, especially in a multi-handed, uh, multiplayer situation. You're going to have to submit your own code next year. We're gonna have to have you compete. But you can't win. So I think you make more, you make enough at open AI, hopefully.

> **译**：在我看来，对于这种锦标赛赛制而言，基于剥削的策略实际上可能是更好的选择。所以，我觉得在这种设定下，我可能会采用基于剥削的策略，试着找出——你知道的——试着观察对手的弱点并加以利用，尤其是在多人牌局、呃，多人对战的情况下。明年你得提交自己的代码，我们得让你也上场参赛。不过你不能赢。所以我觉得你在 OpenAI 赚得更多，希望你赚得够多了吧。

[04:02](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=242s) Because the prize money is only $100,000. Hopefully they pay you a little bit more than that. The other thing I'd be curious to see is how well the LLMs do playing in this tournament. So not just using it to make a poker bot, but if you play the poker bots against, let's say, GPT 6 Astro, how Astro would do, because we've been tracking the performance of, like, I've been tracking the performance of the, of these different general purpose LLMs over time, and with Astro, like, with, as reasoning models have developed, they've actually gotten quite good.

> **译**：因为奖金只有 10 万美元。但愿他们给你开的薪水比这稍微多一点。另外一件让我很好奇的事，是 LLM 在这个锦标赛里直接打比赛会有怎样的表现。也就是说，不只是用它来编写扑克机器人，而是如果你让扑克机器人去和比如 GPT-6 Astro 对战，Astro 会表现如何，因为我们一直在追踪、像我个人一直在追踪这些不同通用 LLM 随时间推移的表现，而到了 Astro——随着推理模型的发展，它们实际上已经变得相当厉害了。

[04:33](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=273s) And Astra, I would say, is actually like able to make money playing online poker at this point. Yes, it, maybe back up a step because you, you obviously went from poker to diplomacy, to reasoning, and, you know, these LMs can do a lot more than just play broker and do it extremely well. Um, take us through your journey of like how you like, let took your learnings from poker to diplomacy, to, then, into reasoning. That's a really interesting path. Yeah, the original motivation for working on poker. There have been a lot of progress on... ongoing chess.

> **译**：而且我觉得 Astra 到目前为止实际上已经能够靠在线打扑克赚钱了。是的，它——也许我们稍微往回退一步，因为你显然是从扑克一路走到《外交》（Diplomacy），再到推理领域，而且你知道，这些语言模型能做的远不止打扑克，而且还能做得非常出色。呃，带我们回顾一下你的这段历程吧，你是如何把从扑克中学到的经验带到《外交》中，然后又带入推理领域的。这真是一条非常有趣的路径。是的，最初研究扑克的动机是这样的。在……持续推进的国际象棋上已经取得了很大进展。

[05:10](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=310s) Yeah, perfect information games. And the problem is that if you only have a technique that works on a very narrow domain, then it's actually not that useful, right? Because you want something that's general purpose. And so the motivation for working on poker was that we can figure out new things about what techniques actually work on these other domains, and it eventually make this more general purpose AI that can, for example, play both go and poker. And after we made the poker bots. I think we did actually learn quite a bit, but the truth is that they weren't that good for chess or go.

> **译**：对，完全信息博弈。问题在于，如果你拥有的技术只适用于一个非常狭窄的领域，那它其实没那么有用，对吧？因为你想要的是通用型的东西。所以当时研究扑克的动机，就是希望我们能摸索出关于哪些技术真正适用于这些其他领域的新思路，并最终打造出更通用的 AI，比如既能下围棋又能打扑克。在做出扑克机器人之后，我觉得我们确实学到了不少东西，但事实是，那些技术在国际象棋或围棋上并不怎么管用。

[05:41](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=341s) And so I wanted to like try something more ambitious. It's something that would expand the scope of games that these techniques would be able to play. And at the time, it was around 2019, GBDZ GBD 2 had come out, and it started to look like there would be rapid progress in language models. And I thought, like, I honestly, like, are the original thing that I was discussing with my teammates was, like, we want to make an AI that could play both go and poker. But considering how rapid progress in AI was in 2019, we thought that wouldn't be ambitious enough.

> **译**：所以我想尝试一些更有野心的事情，一些能够拓宽这些技术所能应对的游戏范围的事情。而在当时，大约是 2019 年，GPT-2 刚刚发布，人们开始看到语言模型领域将会迎来飞速进展。当时我就想——老实说——我最初和队友们讨论的目标是，想做一个既能下围棋又能打扑克的 AI。但考虑到 2019 年 AI 的进步速度如此之快，我们觉得这个目标不够有野心。

[06:13](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=373s) And so we wanted to target the game that we thought would be the hardest to make an AI for, which we felt was diplomacy, because it is a natural language game that involves negotiations with other players, because it's not just purely adversarial, it's also cooperative, you have to form alliances. In 2019, it was unthinkable that you could have an AI play this game well. And we thought, like, that's the perfect thing to aim for. Poker took decades for people to work on. If we have to spend like 5 years making an AI that could finally play diplomacy, that's that's great.

> **译**：于是我们想瞄准一个我们认为最难做出 AI 的游戏，而我们觉得这个游戏就是《外交》（Diplomacy），因为它是一款涉及与其他玩家谈判的自然语言游戏，因为它不仅仅是纯粹对抗性的，还具有合作性，你必须结成同盟。在 2019 年，要让 AI 把这款游戏玩好还是难以想象的事。当时我们觉得，这简直是再完美不过的目标了。扑克花了几十年才被人类攻克；如果我们需要花上大约 5 年时间来打造一个最终能玩《外交》的 AI，那也很棒。

[06:47](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=407s) So we took it on and we learned a lot along the way. And one of the things that I took away is that actually, the game theory approach doesn't actually work that well in diplomacy. I originally came in. Say more about that because I thought that game theory was developed too, actually, be a much better negotiator in a repeat game and especially in diplomacy. I think there's intuition that you can take away from game theory, but the problem with game theory is that it assumes, this is the central premising game theory that it assumes that all the other players are rational, and that is common knowledge that all players are rational.

> **译**：于是我们接下了这个挑战，并在过程中学到了很多。我从中得到的一个体会是，其实博弈论的方法在 Diplomacy 中并没有那么管用。我最初进来的时候……能再多聊聊这一点吗，因为我原本以为博弈论之所以被发展出来，就是为了在重复博弈中——尤其是在外交博弈中——成为一名更出色的谈判者。我觉得你可以从博弈论中获得一些直觉，但博弈论的问题在于它假设——这也是博弈论的核心前提——它假设所有其他玩家都是理性的，而且“所有玩家都是理性的”是共同知识。

[07:24](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=444s) And people are not actually rational. And if you come in with this assumption, And you make it a central pillar and everybody's rational, then you're going to do, you're going to make mistakes. And so I think like a good example is, are you familiar with the ultimatum game? Well, you should explain. Yeah, so it's this idea that there's 2 players. Alice and Bob. Alice has $100 and can offer Bob anywhere between 0 and $100. And Bob can either accept or reject. And if Bob rejects, they both get zero, it Bob accepts, then they split the money that way.

> **译**：而现实中的人其实并不理性。如果你带着这个假设入场，把它当作核心支柱，认为每个人都是理性的，那你就会犯错。我觉得一个很好的例子就是——你熟悉最后通牒博弈吗？嗯，你还是解释一下吧。好的，它的设定是有两个玩家，Alice 和 Bob。Alice 手里有 100 美元，可以向 Bob 提出给 0 到 100 美元之间的任意数额。而 Bob 可以选择接受或拒绝。如果 Bob 拒绝，两人都得零元；如果 Bob 接受，他们就按那个方案分钱。

[07:55](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=475s) So, if Alice were to offer Bob $10 and Bob accepts, then Alice gets 90, Bob gets 10. And the game theory optimal approach for this game is to just offer Bob like a penny. Yeah, some small amount. Yeah, a small amount. yeah. And if you, and, you know, like this makes sense. Bob has a choice between making a penny or making zero, like the penny's worth more. But, I mean, you can imagine what would happen if you actually tried to offer somebody a penny in this game. Like, of course, they would, yeah, they would say no.

> **译**：所以，如果 Alice 给 Bob 10 美元而 Bob 接受了，那么 Alice 拿 90，Bob 拿 10。而这个博弈在博弈论上的最优策略，就是只给 Bob 一美分之类的。对，一点点小数额。对，很小的数额。没错。而且你看，这在逻辑上是说得通的：Bob 面临的选择是赚一美分还是赚零元，一美分显然更值钱。但我的意思是，你可以想象如果在这个游戏中你真试着只给别人一美分，会发生什么。当然了，他们肯定会——没错，他们会拒绝的。

[08:25](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=505s) So, well, what we found is that our poker, that our diplomacy bots, when we took this very game theoretic approach, we would start doing these kinds of behaviors. And there's, like, this temptation to say, oh, we can try to find, we can try to encode some some, like, notion of vengeance or fairness into the bots. And when you go down this rabbit hole, eventually, what we realized is that actually it's too nuanced. And the real way to make a superhuman diplomacy AI is to train on human data, to just understand people, to such an, you know, to just,

> **译**：所以呢，我们发现，当我们在我们的扑克——也就是我们的 Diplomacy 机器人上采用这种非常博弈论的方法时，它们就会开始做出这类行为。而且你会很容易产生一种冲动，想着：哦，我们可以试着在机器人里编码进某种复仇或公平的概念。但当你沿着这个兔子洞一路深挖下去，最终我们意识到，其实这太微妙复杂了。要想做出超越人类水平的 Diplomacy AI，真正的方法是在人类数据上进行训练，去真正理解人，达到那种……你知道，就是……

[09:03](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=543s) Yeah, to not take a game theoretic approach, to not assume rationality, but to just assume that people are going to behave like people, understand what that means by training on a lot of human data, and and then determine what is my best course of action given the behaviors of everybody else. And so do you end up with a model of human irrationality, then? That's the idea that you end up with a model of human interaction on. So we train these models that their purpose is to imitate people as closely as possible. And then we train the AI with these imitation humans, and do a lot of, do a lot of training, and then we can deploy that in the real world with actual humans, and that's what does best.

> **译**：对，不去采用博弈论的方法，不去假设理性，而是直接假设人们就会像普通人那样行事，通过大量人类数据训练来理解这意味着什么，然后在给定其他人行为的情况下，判断我方的最佳行动方案是什么。那这样一来，你最终得到的不就是一个人类非理性模型吗？思路就是你最终会得到一个人类互动的模型。所以我们训练这些模型，它们的目标是尽可能逼真地模仿人类。然后我们用这些模拟人类来训练 AI，进行大量的训练，接着我们就可以把它部署到现实世界中与真实的人类交互，而这正是效果最好的方法。

[09:39](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=579s) There's a book by to, um, behavioral, economists, about, uh, thinking fast and slow. And a lot of that has to do with condom and just explains, like, there's a sign of, like, consistent bugs in our brains. Um, And we, we sort of have these solutions that are imperfect, and you can explain why it happens from behavioral economics point of view, but it isn't the rational reasoned approach. Um, how have you just sort of incorporated that into like reasoning and doing research and reasoning at open AI? Yeah, so, after the diplomacy results, um, I, I had an interesting choice in my career at that point because this was around 2022.

> **译**：有两位行为经济学家写过一本书，讲的是《思考，快与慢》。其中很多内容都与卡尼曼有关，它解释了我们大脑中存在某种一贯的漏洞。而且我们采取的这些解决方式多少有些不完美，你可以从行为经济学的角度解释为什么会这样，但它并不是那种理性推演的方法。那你是如何把这一点融入到推理以及你在 OpenAI 所做的推理研究当中的呢？是的，在 Diplomacy 的成果出来之后，我在职业生涯的那个节点面临了一个有趣的选择，因为当时大概是在 2022 年左右。

[10:24](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=624s) Um, you know, I think around early 2022, it was becoming clear that the game theory approach, it was not working in diplomacy. And actually, the right approach was this kind of like more modeling of human behavior. And this was kind of like a crisis of faith moment for me because my entire career, up until that point, had been about game theory, right? By area, it was computational game theory, my expertise was computational game theory. And I had to wrestle with the fact that actually that was not the past general intelligence, that actually, if you look at the evidence, it was this, um, training on a lot of human data, modeling people really well, and then teaching the model to interact with that environment, and then also the scaling up a reasoning thing.

> **译**：呃，你知道，我觉得大概在 2022 年初的时候，情况已经越来越明显了：博弈论这套方法在《Diplomacy》里并不奏效。实际上，正确的做法是更多地对人类行为进行建模。这对我来说算是一个信仰动摇的时刻，因为在那之前，我整个职业生涯都在研究博弈论，对吧？我的专业领域就是计算博弈论，我的专长也是计算博弈论。我不得不去直面这样一个事实：那其实并不是通往通用智能的道路；如果你看实际证据就会发现，真正的路径其实是这样：基于大量人类数据进行训练，把人类行为建模得非常精准，然后教模型去与这个环境互动，同时还要不断扩大推理的规模。

[11:06](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=666s) Um, and so I had to choose between like, okay, well, do I stick with computational game theory, despite me thinking that this is not the most important direction, the most promising path to general intelligence, or do I pivot, and do I work on what I think is actually the most valuable thing, despite it not being my, you know, what I'm an expert at, which is general purpose, um, reasoning in RL. And I ultimately decided to go the path of what I thought was most impactful, which was actually just pivot and work on this general reasoning direction.

> **译**：呃，所以我当时必须做出选择：好吧，我是继续死守计算博弈论——尽管我认为这并不是最重要的方向，也不是通往通用智能最有希望的路径——还是果断转向，去研究我认为真正最有价值的东西，哪怕它并不是我所擅长的领域，也就是 RL 中的通用推理。最终，我决定选择那条我认为影响力最大的路，也就是干脆转型，转而投入到这个通用推理的方向上。

[11:36](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=696s) And so this, um, led me to join opening. I, I, I, what I looked at a lot of different places and I told them, like, what I want to work on, these LLMs, they're really cool. they really general, but they can't play go. They can't play poker. Why not? And at the time, it was a very, um, it's hard to put yourself in like 2022. I guess, you know, maybe people remember what it was like back then, but people were extremely bullish on just scaling up pre-training. And I would go to some places and I would say, like, look, reasoning is going to be this essential ingredients. And people would tell me, like, well, actually, we should just pre-train a bigger model, and that'll solve all the problems.

> **译**：于是，这件事促使我加入了 OpenAI。我当时考察了很多不同的机构，并告诉他们我想研究什么：这些 LLM 真的很酷、非常通用，但它们不会下围棋，也不会打扑克，这是为什么呢？在当时，那是一个非常……现在其实很难让人代入回 2022 年那种语境了。不过大家也许还记得那时候是什么样的情况——当时人们极其看好单纯扩大预训练的规模。我去一些地方交流，会说“你看，推理将会成为至关重要的关键要素”，而人们就会跟我说，“嗯，其实我们只要预训练一个更大的模型就行了，那就能解决所有问题。”

[12:13](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=733s) And if we get to, you know, and yeah, GPD 4, can't play go, it sucks at chess, it sucks at poker. But we just do like, you know, a few more orders, magnitude of training. Maybe it'll just work. And I would point to the evidence and say, like, actually, no, if you look at how much you would have to skill it up by for a game like to be able to play go competently, it would be about like 6 orders of magnitude. And that doesn't seem, you know, realistic. Um, And fortunately, open AI was actually really bullish about this direction.

> **译**：就算我们做到……是啊，GPT-4 不会下围棋，国际象棋很菜，扑克也很菜，但只要我们再增加几个数量级的训练，也许它自然就能行了。而我就会指着证据说：其实并不是这样，如果你看看要让它有能力胜任像围棋这样的游戏得把规模扩大多少，那大概需要 6 个数量级。而且这听起来并不现实。呃，幸运的是，OpenAI 确实非常看好这个方向。

[12:43](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=763s) So, um, and I didn't know this at the time, but they actually had a team working on on this, on this direction of how do you get general purpose reasoning out of these language models. And so ultimately, I joined open AI. I worked on what became 01 and, um, yeah, and now these models, like they can play these games extremely well. Just general purpose LLMs. What changed over the last few years? What was it the breakthroughs that allowed them to, as you said, it's not just scaling it up. So what were the major breakthroughs along the way?

> **译**：所以，呃，我当时并不知道，他们其实已经有一个团队在做这件事了，研究如何让这些语言模型具备通用推理能力。所以最终我加入了 OpenAI，参与了后来成为 o1 的项目，而且，嗯，是的，现在这些模型已经能把这些游戏玩得非常好了，而且它们只是通用的 LLM。过去这几年里发生了什么变化？究竟是什么样的突破让它们做到了这一点——正如你刚才说的，这不仅仅是扩大规模而已。那么这一路上有哪些重大的突破呢？

[13:09](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=789s) I think the major takeaway from my work on poker, diplomacy, and then also looking back at games like backgammon and chess was that you needed these AIs to think before acting. So when I started working on poker bots in 2012 and 2013, there was no reasoning going into these models. They would just act instantly. And there were a lot of reasons for this, a big factor was actually the structure of the tournaments, and this tournament included, is that it doesn't really give you much time. It doesn't give the model much time to actually reason before it has to act.

> **译**：我觉得我从扑克、《Diplomacy》的研究中，以及回过头来看双陆棋和国际象棋这类游戏时，得到的最大启示就是：你需要让这些 AI 在行动之前先进行思考。我在 2012 年和 2013 年刚开始研发扑克机器人时，这些模型里是没有任何推理过程的，它们只会立刻做出反应。这背后有很多原因，其中很大一个因素其实是锦标赛的赛制——包括这次锦标赛在内——就是它并不会给你太多时间，不会在模型必须行动之前给它留出太多真正用来推理的时间。

[13:39](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=819s) It's a very short clock, and that's kind of like essential because poker is a high variance game. And so you need to play a lot of hands. And so you can't have it sit there for 10 seconds thinking for every single hand. But people do that, right? People, if they're faced with a tough decision, will think through the decisions that they have to make. And that obviously benefits them instead of having to act instantly. So, um, Seeing this general trend of like, okay, in all these games, chess, go, poker, diplomacy, we had to have these AIs, think very carefully before acting, um, in order to beat top humans.

> **译**：思考时间非常短，而这其实很关键，因为扑克是一种高方差的游戏。所以你需要打很多手牌，也就不能让它每一手牌都坐在那里思考 10 秒钟。但人类会那样做，对吧？人们在面对艰难抉择时，会把必须做出的决定仔细想清楚。比起被迫立刻行动，这显然对他们更有优势。所以，呃，看到这样一个总体趋势——在国际象棋、围棋、扑克、外交棋这些所有游戏里，我们都必须让这些 AI 在行动前非常仔细地思考，嗯，才能击败顶尖人类。

[14:12](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=852s) How do we get this out of LLMs? And at the time, there was chain of thought, which is the idea they just prompt the model and say, think step by step before answering. And there was some evidence that this actually led to better solutions. But it was it was very, um, it was very coarse. It was not really sophisticated. And it turned out the key ingredient was, yeah, if you do reinforcement learning to train for this behavior. Um, then you actually get much better um, chain of thought behavior, you get much better outputs.

> **译**：我们怎么让 LLM 也做到这一点呢？当时已经有思维链了，也就是通过提示词告诉模型，在回答之前一步步思考。确实有一些证据表明这能带来更好的解法，但它非常……嗯，非常粗糙，还谈不上精妙。而事实证明，关键要素在于，没错，如果你用强化学习来训练这种行为，嗯，那你实际上就能得到好得多的思维链表现，得到好得多的输出。

[14:42](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=882s) And then also what we observe at that point is actually, the longer the model takes the think before responding, the better it does. And that was, I think, the key unlock that was like, okay, now we have a way to scale up test time compute, not just in these games, but actually in a general purpose way with language models, that can be applied to basically any domain. Great.

> **译**：而且我们在那个阶段还观察到，实际上模型在回应前思考的时间越长，表现就越好。我想这就是那个关键突破：好，现在我们有办法扩展测试时计算了，不只是在这些游戏里，而是以一种通用的方式在语言模型上实现，基本上可以应用到任何领域。太棒了。

## 第 2 节（00:15 – 00:30）

<figure>
  <img src="assets/studio-1.jpg" alt="Sequoia Training Data 访谈现场：OpenAI’s Noam Brown: Why Game Theory Did">
  <figcaption>演播室现场实景：<strong>Sequoia Training Data · OpenAI’s Noam Brown: Why Game Theory Didn’t Lead to Gen</strong></figcaption>
</figure>

[15:00](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=900s) Um, I have a few more questions, but hey, start thinking about what you would like to ask known because we're going to open it up for Q and A. Um, I think a lot of people here are incredible. They're, you know, like the people here were smarter when I was in college. Um, They're all very mathy people, very AI pilled people. They're probably all very AI AGI pillow people as well. But opening I keep saw me mouth problem after mouth problem after mouth problem. Very complicated ones. So, what would you recommend people here do, like, so that they are not left behind?

> **译**：呃，我还有几个问题，不过大家现在可以开始想想一会儿想问 Noam 什么问题了，因为我们马上要开放提问环节。呃，我觉得在座的很多人都非常厉害，怎么说呢，在座的大家比我上大学那会儿的人还要聪明。嗯，大家都是很擅长数学的人，对 AI 非常着迷，大概也都很笃信 AGI。但 OpenAI 一直在不断攻克一个又一个数学难题，全都是非常复杂的题目。那么，你会建议在座的各位做些什么，才不至于被甩在后面呢？

[15:35](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=935s) Should they continue to study math? Should they continue to study computer science and AI? And if they want a career in AI over the long run? What do you think they need to, to prepare themselves for? I mean, I think we were entering a period. The Centaur period, where the combination of human plus AI is going to be like most effective. And I think this this tournament is actually a great example of this, where if you, I'm sure, if you just prompts the AI, you know, here's a chess, here's a poker variance, make me a box that will win this tournament.

> **译**：他们应该继续学数学吗？应该继续学计算机科学和 AI 吗？如果他们想长期投身 AI 行业，你觉得他们需要为此做好哪些准备？我的意思是，我觉得我们正进入一个时期——“半人马时期”，也就是人类与 AI 的结合将发挥出最大效能。而我觉得这次比赛就是一个绝佳的例子：我敢肯定，如果你只是给 AI 发提示词，说“这是一个扑克变体规则，帮我做一个能赢下这场比赛的 bot”，

[16:12](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=972s) That's not gonna get you very far. You have to work with it. You have to figure out how, you have to work with it, you know, hand in hand to make the best poker bot. ultimately what's going to win. And similarly, if you just have one person by themselves with no LLM, with no AI, just trying to code up this poker bot, I'm sure they're not going to get very far in an hour. And I think that's going to be the future of a lot of things, of most professions, but including, and AI research itself. So I think getting good at the skill, and I think proving, proving that you're good at the skill in this kind of tournament is, I think, the right thing to do.

> **译**：那样是走不远的。你必须和它配合，必须摸索如何与它携手合作，去打造出最强的扑克 bot，这才是最终能够获胜的关键。同样地，如果只有一个人单枪匹马，不用 LLM、不用 AI，光靠自己写这个扑克 bot 的代码，我敢说在一个小时里也做不出什么名堂。我认为这将会是很多事情、乃至大多数职业的未来，其中也包括 AI 研究本身。所以我认为练好这项技能，并且在这种比赛中证明自己掌握了这项技能，才是正确的做法。

[16:47](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1007s) A lot of people who ended up being AI researchers came from trading, from playing poker, from like, is there from game, from like playing games and being very good at them? famously, a lot of the people play board games, strategy games. Is there some elements of like thinking through game and game theory and being an optimal player in these games and help with AI research and research in general for... a great question. I've been wondering this myself. And I actually noticed when I was doing the LeBrata's competition with these poker pros, they told me earlier when they were kids, like they, you know, they would actually, some of them were professional counterstruct players.

> **译**：很多最终成为 AI 研究员的人都曾从事交易、打扑克，或者出身于游戏领域——就是玩游戏并且玩得非常出色。众所周知，他们中有不少人热衷于桌游和策略游戏。思考博弈过程、运用博弈论并成为这些游戏中的最优玩家，这其中是否蕴含着某些对 AI 研究乃至广义上的科研有帮助的元素呢……这个问题问得非常好。我自己也一直在思考这一点。事实上，当年我和这些职业扑克牌手进行 Libratus 对抗赛时就注意到，他们告诉我，小时候他们中有好几个人其实是《反恐精英》的职业选手。

[17:27](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1047s) You know, they would, they were in the top leagues of counterstrike. And I thought that's so interesting that somebody could be both exceptionally good at counterstrike and then also exceptionally good at poker. Seems like 2 different games. What's yeah, what's the common thread there? And I think the common thread is, in order to reach the top of any of these domains, you have to be extremely good, very diligent and very good at studying and practicing and figuring out how to optimize and become the best. And that is a general purpose skill that I think lends itself to, you know, yes, poker, but also trading, but and also AI research, just this understanding, how do you, how do you get from not knowing much about this domain, to becoming the expert in it?

> **译**：你知道，他们当年打进过《反恐精英》的顶级联赛。当时我就觉得特别有意思：一个人居然能既把《反恐精英》打得极其出色，又在扑克上出类拔萃。这看起来完全是两种不同的游戏，其中的共通之处到底是什么呢？我认为共通之处在于，要想在任何一个领域登顶，你都必须非常优秀、极其勤奋，而且极其擅长钻研、练习，并摸索出如何不断优化自己、成为顶尖高手。这是一种通用能力，我认为它不仅适用于扑克，也适用于交易，同样适用于 AI 研究——也就是理解如何从对一个领域知之甚少，一步步成长为该领域的专家。

[18:06](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1086s) It involves a lot of hard work. It involves a lot of practice, it involves a lot of preparation, and that's a general purpose skill, I think. Very cool. Any questions from the audience? I'm curious about like, what do you think is missing? Like, why from, like, the model side? I'm like, why can't we type? Just like make a poker bot to win, right? Like what is missing there? And why, what do you think is like needed to actually get there to the point where like we can actually just be like, make a poker bot that can win and it'll actually just make like the best poker bot?

> **译**：这需要大量的努力、大量的练习和大量的准备，我认为这就是一种通用能力。太棒了。现场观众有什么问题吗？我很好奇，你觉得现在还缺少什么？我是说从模型这一侧来看，为什么我们现在还不能直接输入一句“帮我做一个能赢的扑克机器人”呢？到底缺了什么？你认为怎样才能真正达到那个程度，让我们只要说一句“做一个能赢的扑克机器人”，它就能直接做出最顶尖的扑克机器人？

[18:33](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1113s) Like, what is the human adding right now that you think, like, we haven't really captured in the models yet? Like, is it some sort of like creativity? Is it some sort of like, is like the search space too large for the model right now and doesn't really know like what to do it? Because, like, obviously, what the right person prompted, you can make like a better bot, we can make a worse spot, right? So, like, what is like missing there? for the model to do it fully by itself? Or what do you think? Yeah, so the question is, what is, what is the model missing that in, that results in, in the human adding something to, uh, to the centaur process?

> **译**：也就是说，人类目前贡献了哪些你认为模型还没有真正掌握的东西？是某种创造力吗？还是说对目前的模型而言搜索空间太大了，它根本不知道该怎么处理？因为很明显，由合适的人来写提示词，就能做出更好的机器人，反之也可能做出更差的机器人，对吧？那么，要让模型完全独立完成这件事，到底还缺了什么？或者你是怎么看的？好的，所以这个问题是：模型究竟缺少了什么，才导致人类仍然需要在这种半人马式的人机协作过程中补充自己的作用？

[19:03](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1143s) And I thought a lot about this. And I've been using for my, me personally, every time a new model is developed, I ask it to make a poker bot. Um, it's kind of like my go-to evaluation. And they're, they were really bad at first, but they're getting better and better. And, um, yeah, I would say with 5 points, 5.5, 5.6 was the 1st time that I felt like, oh, these things are actually like 10 X saying 20 X saying my ability to make a poker bot, but they weren't really able to make it on their own. And even Astra, I feel like, isn't quite able to make a really good poker bot on its own.

> **译**：我对此思考过很多。就我个人而言，每当有新模型开发出来，我都会让它试着做一个扑克机器人，这算是我最常用的评估方式了。一开始它们做得非常糟糕，但现在正变得越来越好。是的，我觉得到了 5、5.5、5.6 版本时，我第一次感觉到：哇，这些模型真的能把我制作扑克机器人的能力提升 10 倍甚至 20 倍，但它们还无法真正独立完成。甚至连 Astra，我觉得也还不太能完全靠自己做出一个真正优秀的扑克机器人。

[19:37](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1177s) It can make a good river solver. It can actually zero, like it just, on its own, just a single prompt. It can make an excellent river solver, but it can't really make a full-scale poker bod that well. Um, But it is, these models are getting a lot better at this very quickly. And I would say what's missing right now, it's kind of subtle things. It's the long-term planning and organization. They're not really good at noticing when they're going down the wrong direction and kind of stepping back and realizing like, oh, actually, um, maybe I shouldn't be doing this at all.

> **译**：它能做出一个很好的河牌圈求解器。实际上它完全可以单靠自己、仅仅通过一条提示词，就做出一个非常出色的河牌圈求解器，但它还做不好一个完整规模的扑克机器人。不过，这些模型在这方面的进步速度非常快。如果说现在还缺少什么，那都是一些比较微妙的能力，主要是长期规划和组织统筹能力。它们还不太擅长察觉自己何时走偏了方向，也不太会退一步去反思：“哦，其实我根本就不应该这么做。”

[20:10](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1210s) One thing I noticed, for example, is that the models, if you ask them to implement CFR, sometimes they will get really focused on optimizing the numerics of CFR so that it's perfect. And actually, one of the important things to understand about CFR is that actually numerics don't really matter that much, if there's a small amount of error, it's very robust to that. So the model spent hours and hours trying to fix the numerics for CFR when it was totally unnecessary. So it's these kinds of things that I think are missing.

> **译**：比如我注意到的一件事是，如果你让模型去实现 CFR，有时它们会非常专注于把 CFR 的数值计算优化到完美。而实际上，理解 CFR 的一个重要方面在于，数值精度其实没那么重要，即使存在少量误差，它对此也有很强的鲁棒性。于是模型花了好几个小时去修复 CFR 的数值问题，而这完全没有必要。所以我觉得欠缺的就是这类东西。

[20:36](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1236s) These are symptoms, I think. The bigger points is that there are some things that the models are extremely good at. And there are some things that they are extremely bad at. And so right now, the models are complements to human ability. Because, yeah, you can use them in all the ways that they're superhuman, and then you can help fill in the gaps for all the things that they're really bad at. But over time, I do expect the models to get better and better across the board. I think some things they will spike well above human performance and some things they will lack behind and some things will take longer to catch up to human performance than others.

> **译**：我觉得这些都只是表象。更核心的一点是，有些事情模型非常擅长，而有些事情它们则非常不擅长。因此现阶段，模型是对人类能力的补充。因为你可以把它们用在所有它们超越人类水平的地方，然后由你来帮它们补齐那些它们很不擅长的短板。但随着时间推移，我确实预计模型会在各个方面都变得越来越好。我认为在某些方面，它们会远远超越人类的表现，而在另一些方面则会相对落后，有些能力追上人类表现所需的时间会比其他能力更长。

[21:07](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1267s) Here, another way, um, and you've said this before, and lots of people have said this, the intelligence very jagged. And so your job as a human is to like understand what the model's good at and what the model's bad at. Break down the problems that can be solved by the model by itself. And then for the problems that they're bad at. The reason why prompting is a good person who is good at prompting is it can break down problems into smaller and smaller bite-sized things that the model can solve. And so if you notice that it's jagged, okay, tell the model to do these things that it knows how to do, the things that are not as good, break the problem down into simpler problems from the model to do well, and then it can be solved.

> **译**：换句话说——你以前也说过，很多人也说过——这种智能是非常参差不齐的。所以作为人类，你的工作就是去了解模型擅长什么、不擅长什么。把那些模型能独立解决的问题拆出来。至于它们不擅长的问题，之所以擅长写提示词的人会做得很好，原因就在于他们能把问题拆解成越来越小、模型能够轻易消化的具体步骤。所以如果你注意到它的能力参差不齐，那就好，让模型去做它知道怎么做的事情，而对于没那么擅长的部分，就把问题拆解成更简单的子问题让模型去做好，这样问题就能得到解决了。

[21:49](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1309s) And I think that's where we're at right now, which is great. We still have some values to add. Who's who wants to ask another question? Okay. Yeah, uh, well, great. We can hear you now. I was wondering, you alluded to like the inherent limitations of like LLMs, like you can't play go or you can't make like an amazing poker bot. Do you think that has to do with like the fundamental structure of Transformers? Like the order your thoughts of like non-generative models like Jepa or world models that are also like getting some attention right now?

> **译**：我觉得这就是我们目前所处的阶段，这其实挺好的，我们依然能贡献价值。还有谁想提下一个问题吗？好的，嗯，太好了，我们现在能听到你的声音了。我想请问一下，你刚才提到了 LLM 的一些固有局限，比如没办法下围棋，或者没办法做出一个非常厉害的德州扑克机器人。你觉得这和 Transformer 的底层结构有关吗？另外，你对像 JEPA 或世界模型这类目前也备受关注的非生成式模型有什么看法？

[22:20](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1340s) Do you think those are like the solutions to the inherent limitations? So I think there's a lot of solutions. You're asking, like, what is it about, is it transformers that prevents it from being good at poker or chest or go, these kinds of things? Um, I think chain of thought. RL on chain of thought is a solution to this problem. I think that you can use these models, and we don't, you know, there are some models that are more optimized to play, play chess really well than others. And I think if you train it to play chess really well using chain of thought, it will play chess really well.

> **译**：你觉得这些就是解决这些固有局限的方案吗？我觉得有很多种解决方案。你的问题是，究竟是什么原因——是不是 Transformer 结构导致模型在德州扑克、国际象棋或围棋这类游戏上表现不佳？嗯，我觉得思维链，也就是基于思维链的 RL，就是解决这个问题的一种方案。我觉得这些模型是可以用的，而且你知道，有些模型相比其他模型更针对下好国际象棋做了优化。我认为如果你用思维链去训练它把国际象棋下得非常好，那它就能把国际象棋下得非常好。

[22:50](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1370s) So this is a solution to this problem. It's not the only solution, and it's probably not the best solution. Um, so I do think that there are other solutions, um, and it's definitely worth exploring the space and possible solutions. I think, in many ways, chain of thought is kind of a weird way to, um, scale test time compute, right? The idea that you're going to, in very interpretable English, describe exactly what you're going to do. It's not, I mean, you could argue that people have an inner monologue and that you could verbalize it and actually write it down, but in many ways, it's often more subtle than that.

> **译**：所以这是解决这个问题的一种方案。它不是唯一的方案，而且很可能也不是最好的方案。嗯，所以我确实认为还有其他方案，而且这片空间以及各种可能的解法绝对值得去探索。我觉得在很多方面，思维链算是一种挺奇特的方式来扩展测试时计算，对吧？就是你要用非常具可解释性的英文，把自己打算做的事情原原本本地描述出来。虽然你可以说人类也有内心独白，而且你可以把它语言化并真正写下来，但在很多方面，实际过程往往比这更微妙得多。

[23:27](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1407s) So, for example, sometimes people think in images. And that's not exactly easy to do with chain of thought. So, um, yeah, I think that there probably are other approaches that could be used, but I think that chain of thought is sufficient for scaling test on compute. Hey, uh, this is Jasper from Hibabolic. Thanks for your talk. And a lot of people talking about ISI and just wondering, like, how soon do you think ISI gonna happen and can you acquire it for being the best poker player in the in the world? Um, sorry, what was the last part?

> **译**：比如说，有时候人们是用图像来思考的。而这在思维链中并不那么容易实现。所以，嗯，是的，我认为可能还有其他方法可以使用，但我认为思维链已经足以用来扩展测试时计算量了。你好，呃，我是来自 Hyperbolic 的 Jasper。感谢你的演讲。现在很多人都在谈论 RSI，我想知道你认为 RSI 多快会发生，以及你能把它应用到成为世界上最顶尖的扑克玩家上吗？呃，抱歉，最后一部分是什么？

[23:59](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1439s) Do you think you can apply aside to poker bot so that you can become the best player? Can you apply RSI to 02 appropriate? making poker bots or playing poker? They're the same, right? Like, sorry, basically, like, you can self improve yourself to become a back. I mean, like I say, yeah, I, I, I asked all the latest models to make poker bots and yeah, I think they are getting pretty good at iterating and like running experiments or recognizing when they could do better. As far as RSI, it is a real thing. In some ways, it's not a novel concept.

> **译**：你觉得可以把 RSI 应用到扑克机器人上，从而成为最强的玩家吗？你是问把 RSI 应用到制作扑克机器人还是打扑克上？这两者差不多，对吧？就是说，抱歉，基本上就是让它自我改进，变成最强的那一个。我的意思是，就像我说的，是的，我让所有最新的模型去制作扑克机器人，而且没错，我觉得它们在迭代、运行实验以及识别自身哪里可以做得更好方面已经相当擅长了。至于 RSI，它确实是真实存在的。从某些方面来说，这并不是一个新概念。

[24:32](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1472s) You know, what's, if you think about all of human technological progress, it really is just one giant RSI loop, where we use technology to advance our ability to do technology, to make technology or to make scientific discoveries. We make the telescopes, we can, you know, explore deeper into space. We make computers, and then we start off using punch cards, and then we progress to compilers. And this accelerates our ability to do research and make new technology. What humans end up doing, then shifts to what the models are bad at.

> **译**：你知道，如果你回想一下人类的全部技术进步，它其实就是一个巨大的 RSI 循环，我们利用技术来提升我们运用技术、创造技术或做出科学发现的能力。我们制造了望远镜，就能向宇宙深处探索得更远。我们制造了计算机，一开始使用打孔卡，然后进步到使用编译器。这加速了我们进行研究和开发新技术的能力。而人类最终去做的事情，则会转移到模型不擅长的领域。

[25:06](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1506s) This goes back to my point that the models are jagged right now. So, When we when we go from like punch guards to compilers, a lot of what people end up doing becomes focused on what the models are still banned, what the computers cannot do. And when we go from compilers to things like LMs, again, like the work that a person does shifts. Now, I think what's different today is 2 things. One, the generality of the technology, and two, the speed at which it's happening. But fundamentally, it's not different from what's happened in the past.

> **译**：这就回到了我刚才的观点，即目前模型的能力还是参差不齐的。所以，当我们从打孔卡过渡到编译器时，人们最终做的很多工作就会集中到模型仍然不擅长、计算机还做不到的事情上。而当我们从编译器过渡到 LLM 这类技术时，人们所做的工作又会再次发生转移。不过，我认为如今的不同之处在于两点：第一是这项技术的通用性，第二是这一切发生的速度。但从根本上说，这与过去发生的事情并没有什么不同。

[25:40](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1540s) And even for the creation of LLMs, we have used the LLMs themselves to aid us in making the next generation of LLMs for years. I remember back in 2022, 2023, people would use LLMs too, for example, do data quality. So they would look through the pre-training data to see, is this actually high quality data or is there anything concerning in it? Um, that's basically a form of RSI. Now, the way the technology is developing, I think we're lucky that it is jagged, and that there are things that the models are quite bad at.

> **译**：甚至在开发 LLM 的过程中，多年来我们也一直在使用 LLM 本身来辅助构建下一代 LLM。我记得早在 2022、2023 年的时候，人们就会用 LLM 来做诸如数据质量筛选的工作。他们会用它来检查预训练数据，看看这些数据是否真的高质量，或者里面有没有什么令人担忧的内容。嗯，这本质上就是一种 RSI。就目前这项技术的发展方式而言，我认为我们很幸运它的能力是参差不齐的，而且还有许多模型相当不擅长的事情。

[26:16](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1576s) But, um, in the same way that these models can now do superhuman math research, I do think there is a case that even if they are spiky and and jagged, they can be directed towards being really good at RSI. And in that case, yeah, you probably, you might see very rapid progress. Now, I still think you get bottlenecked on certain things. I think you get bottleneck by compute. I think you get bottlenecks by the long tail of things that the models are bad at and humans are necessary for. But I do think that things go much faster.

> **译**：不过，嗯，就像这些模型现在已经能够进行超越人类水平的数学研究一样，我确实认为存在一种可能：即便它们的能力有强有弱、参差不齐，也依然可以被引导去变得非常擅长 RSI。而在那种情况下，是的，你可能会看到非常迅速的进展。当然，我仍然认为我们会在某些方面遇到瓶颈。我认为你会受到算力的限制，也会受到那些模型不擅长、必须由人类来处理的长尾事务的制约。但我确实认为事情的推进速度会快得多。

[26:45](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1605s) So, we have seen a lot of rapid progress over the past few years when it comes to AI. I think even in the past 6 months, that progress has, if anything accelerated, I think. And I think that we're going to continue to see a very steep rate of progress over the next year or two. And so, you know, perhaps my most controversial take is that, um, if somebody is, uh, a promising students, the best thing to do is actually to drop out and join the labs now. And... already. Because I don't work. Because things are going fast.

> **译**：过去几年里，我们在 AI 领域见证了非常迅速的发展。我觉得哪怕是在过去这 6 个月里，这种进步如果说有什么变化的话，那就是加速了。而且我认为在未来一两年内，我们还会继续看到非常陡峭的进步曲线。所以，我最具争议的一个观点或许是，如果有人是一名很有潜力的学生，现在最好的选择其实是退学并加入实验室。而且……已经这样了。因为我不工作。因为事情发展得太快了。

[27:22](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1642s) And it's an exciting time. So it's not a great time to sit on the sidelines. And I will say also, I've hired a few people that have just dropped out, and, you know, skip their senior year of college, and they do exceptionally well. They've had a lot of success with them. No, but I was I wasn't, you know, grad school. I wasn't in the middle of, like, AI broom. Um, All right. Well, so if you so you want to recruit some of the people here, for sure. Seems like it's a selfie group. Love to chat. All right, before we let you go, if you like lightning, lightning round, fun questions, random questions.

> **译**：而且这是一个令人振奋的时代，所以现在可不是袖手旁观的好时候。另外我也要说，我招过几个刚退学的人，就是跳过大学最后一年直接出来的人，他们表现得非常出色，他们在这些人身上取得了很大的成功。不，但我当时还在读研，并没有身处像现在这样的 AI 热潮之中。好吧，那如果你想在这里招几个人，那绝对没问题。看起来这是个很爱自拍的群体。很乐意和大家聊聊。好了，在放你走之前，如果你愿意的话，我们来一轮快问快答，问些有趣、随机的问题。

[28:02](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1682s) Is there an game in AI that a game that AI has not solved that you would like to see solved? Uh, no, I don't think there's any, I think. If a team were to spend even a few months focused on even one person actually, if one person were to spend a few months focused on making an AI to play a particular game, I think you could get the AI to play that game at a superhuman level. I struggle to think of any, I mean, we chose diplomacy because we thought it would be the hardest game to make an AI for, the hardest game to make an AI for.

> **译**：在 AI 领域，有没有哪款 AI 尚未攻克的游戏是你很希望能看到被解决的？呃，没有，我觉得没有。如果一个团队哪怕只花几个月专注于此——其实甚至只要一个人，如果一个人花几个月专注于打造一个玩特定游戏的 AI，我觉得你就能让这个 AI 在这款游戏上达到超越人类的水平。我实在想不出还有哪款游戏，我的意思是，我们当初选择《外交》（Diplomacy），就是因为我们认为那是制作 AI 最难的游戏，是最难为之开发 AI 的游戏。

[28:33](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1713s) And I can't think of anything that would be harder. Um, you can even think of things like, you know, I, after we worked on diplomacy, there were various things that were pitched to me. Um, get an A out of play civilization, get an A out of play Zelda Windwaker, uh, all these things. And actually, I think you could probably just make an ad to play all of them now. Wow. I will say, like, I think the next challenge is using games as an evaluation that ideally you don't make the AI specifically for that game, but you make a general purpose LM and then evaluate it on that game.

> **译**：而且我想不出还有什么会更难。嗯，你甚至可以想想其他例子，我们在做完《外交》（Diplomacy）之后，有很多人向我提过各种点子。比如让 AI 去玩《文明》（Civilization），让 AI 去玩《塞尔达传说：风之杖》（Zelda: Wind Waker），所有这些东西。而实际上，我觉得现在大概完全可以直接做出一个 AI 来玩所有这些游戏了。哇。不过我要说的是，我认为接下来的挑战是把游戏作为一种评估方式，理想情况下你不是专门为那款游戏打造一个 AI，而是打造一个通用的 LM，然后再在那个游戏上对它进行评估。

[29:04](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1744s) And certainly right now, the LLMs are not able to play real-time strategy games. are not able to play Zelda at a superhuman level. Give it a year, who knows? Who's the best human poker player that you've watched? Probably Doug Polk. But I think he's probably no longer the best. I actually haven't kept, haven't kept up with who's, who's the best these days. If in within the next 5 years, if A is allowed to play in the World Series of poker, do you think AI will beat all the humans? One AI? 11 AI agent. Not all AI, one AI agent.

> **译**：当然，就目前而言，LLM 还无法玩即时战略游戏，也无法以超越人类的水平玩《塞尔达》。再给它一年时间，谁知道呢？你看过的人类扑克牌手里面最厉害的是谁？大概是 Doug Polk 吧。但我觉得他现在可能已经不是最厉害的了，我其实一直没怎么关注现在谁是最强的。如果在未来 5 年内，允许 AI 参加世界扑克大赛（World Series of Poker），你觉得 AI 能击败所有人类吗？一个 AI 吗？一个，一个 AI 智能体。不是所有 AI，是一个 AI 智能体。

[29:44](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1784s) This is a great question, because there's a lot of variants in the game. If it is playing GTO? No, because I think the variance is too high in the game. That said, I could see a case that if the AI is superhuman at reading people, if it's able to read people's faces and basically like detect whether they're bluffing or not, I could see it being extremely superhuman at that and basically being able to read the other person's cards.

> **译**：这是一个非常棒的问题，因为这个游戏的波动性很大。如果它是按 GTO 来打的话？不能，因为我认为这个游戏的波动实在太大了。话虽如此，我可以设想一种情况：如果这个 AI 在读人方面超越人类，如果它能够看懂人的面部表情，并且基本能察觉对方是否在诈唬，那我可以预见它在这方面会达到远超人类的水准，甚至基本能看穿对方的底牌。

## 第 3 节（00:30 – 00:45）

<figure>
  <img src="assets/studio-2.jpg" alt="Sequoia Training Data 访谈现场：OpenAI’s Noam Brown: Why Game Theory Did">
  <figcaption>演播室现场实景：<strong>Sequoia Training Data · OpenAI’s Noam Brown: Why Game Theory Didn’t Lead to Gen</strong></figcaption>
</figure>

[30:08](https://www.youtube.com/watch?v=tRaFbDFBl_A&t=1808s) And in that case, even then, I think there's actually, like, not, it's probably not a high probability that it wins because you could just, there's still a luck factor, right? You can just go all in pre-flop every single hand and then just leave it to the luck of the draw. But I would give it like a good 20% chance that it could win. 20% in 5 years. Okay, there's still human games to be played then. Thank you, though. We appreciate it. Okay.

> **译**：而且即便是在那种情况下，我觉得其实也……它赢的概率可能也不高，因为你完全可以……毕竟还是有运气成分在，对吧？你完全可以每一手牌都在翻牌前直接全押，然后就纯粹看发牌的运气。不过我估计它大概还是有 20% 的胜算。五年内 20%。好吧，那看来人类还是有牌局可打的。不过还是谢谢你，我们非常感谢。好的。
