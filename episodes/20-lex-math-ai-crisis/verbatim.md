# AI Crisis in Math: Navier-Stokes & Riemann Hypothesis (Lex Fridman) · 完整逐字稿（英文原声实录）

> **原视频**：[YouTube 原片](https://www.youtube.com/watch?v=ZAzWPE9CItg) · [Lex Fridman 官方逐字稿](https://lexfridman.com/math-ai-crisis-transcript/)
>
> **说明**：本页完整保留官方带时间戳逐字稿（零删节），点击任意 `[HH:MM:SS]` 可直接定位播放；中文精华与深度精编见 [[tab:digest|精华摘要]] 与 [[tab:transcript|精编文稿]]。

# Transcript for AI Crisis in Math: Navier-Stokes, Riemann Hypothesis & Complexity Theory | Lex Fridman Podcast #503

This is a transcript of Lex Fridman Podcast #503 with Math AI Crisis.

> **译**：这是 Lex Fridman 播客第 503 期文字记录，主题为数学 AI“危机时刻”。
The timestamps in the transcript are clickable links

> **译**：文字记录中的时间戳是可点击的链接，
that take you directly to that point in

> **译**：可直接跳转至主视频的相应位置。
the main video. Please note that the transcript is

> **译**：请注意，该文字记录由人工生成，可能存在错误。
human generated, and may have errors.

> **译**：以下是一些有用的链接：
Here are some useful links:

> **译**：以下是对话中大致划分的“章节”。

- Go back to this episode’s main page

- Watch the full YouTube version of the podcast

Contents

- 1. Table of Contents
- 2. Introduction
- 3. Crisis moment in mathematics
- 4. Will AI “solve” mathematics?
- 5. Can AI create new math?
- 6. Riemann hypothesis
- 7. Navier-Stokes
- 8. How nature computes
- 9. Unique Games Conjecture and complexity theory
- 10. How mathematicians think
- 11. Is math invented or discovered?
- 12. Can AI solve P vs NP?
- 13. Why LLMs work so well
- 14. Problems AI can’t solve yet
- 15. Grigori Perelman
- 16. Advice for young people

## Table of Contents

<figure>
  <img src="assets/cover.jpg" alt="Lex Fridman Podcast #503 · 开场演播室实景（Steven Brunton / Alex Kontorovich / Ankur Moitra）">
  <figcaption>现场实景：<strong>Lex Fridman Podcast #503 · 开场演播室实景（Steven Brunton / Alex Kontorovich / Ankur Moitra）</strong></figcaption>
</figure>

Here are the loose “chapters” in the conversation.

> **译**：点击链接可直接跳转至文字记录的大致相应部分：
Click link to jump approximately to that part in the transcript:

> **译**：好的，我认为可以公平地说，这是一期关于数学和人工智能现状的某种“紧急”节目。可以说是数学史上的一种危机时刻。在过去的几周里，机器宣称已经解决了数学史上一些最困难的问题：纳维-斯托克斯方程、拟黎曼猜想、唯一对策猜想以及数百个其他成果。今天和我在一起的有 Steven Brunton，他是华盛顿大学的数学家、流体力学专家，能够谈论纳维-斯托克斯方程、湍流、流体相关的一切以及许多其他话题。

- 0:00 – Introduction

- 1:56 – Crisis moment in mathematics

- 10:13 – Will AI “solve” mathematics?

- 26:24 – Can AI create new math?

- 1:05:56 – Riemann hypothesis

- 1:29:49 – Navier-Stokes

- 1:55:45 – How nature computes

- 2:04:39 – Unique Games Conjecture and complexity theory

- 2:19:31 – How mathematicians think

- 2:33:08 – Is math invented or discovered?

- 2:39:16 – Can AI solve P vs NP?

- 2:49:31 – Why LLMs work so well

- 3:03:57 – Problems AI can’t solve yet

- 3:08:27 – Grigori Perelman

- 3:17:45 – Advice for young people

## Introduction

Lex Fridman
(00:00:00)
All right, so this is a kind of emergency episode, I think it’s fair to say, about the state of mathematics and artificial intelligence. A kind of crisis moment in the history of mathematics. Over the last few weeks, machines claimed to have solved some of the hardest problems in the history of math: Navier-Stokes, the quasi-Riemann hypothesis, the unique games conjecture, and hundreds of other results. So here with me, we have Steven Brunton, who’s a mathematician, fluid dynamics expert at University of Washington, who can speak to Navier-Stokes, turbulence, all things fluid, and many other topics.

> **译**：还有 Ankur Moitra，他是麻省理工学院的数学家兼理论计算机科学家，今年在普林斯顿高级研究院访问，他可以谈论许多事情：唯一对策猜想、总体上的复杂性理论、AI 学习的数学原理以及理论计算机科学的一切。还有 Alex，他是罗格斯大学的数学家、数论学家，同样可以谈论非常多的主题，包括黎曼猜想、Lean（自动化证明器、自动化验证器和检查器等）以及数学中的许多其他主题。他们三位都非常才华横溢。

Lex Fridman
(00:00:43)
Also, here’s Ankur Moitra, a mathematician and theoretical computer scientist at MIT, visiting Institute for Advanced Studies in Princeton this year, who can speak to many things: unique games conjecture and complexity theory in general, and the mathematics of how the AI learns, and all things theoretical computer science. And Alex, a mathematician, number theorist at Rutgers, who can speak to also very many topics, including Riemann hypothesis and Lean, the automated proof and the automated verifier and checking and so on, and so many other topics in mathematics. All three are brilliant.

> **译**：另外，这位是 Ankur Moitra，麻省理工学院的数学家和理论计算机科学家，今年正在普林斯顿高等研究院访问，他能聊很多话题：唯一博弈猜想、广义的复杂性理论、AI 学习的数学原理，以及理论计算机科学的方方面面。还有 Alex，罗格斯大学的数学家、数论学家，他也能谈论非常多的领域，包括黎曼猜想、Lean、自动证明、自动验证与检验等等，以及数学中的许多其他主题。他们三位都非常杰出。

Lex Fridman
(00:01:27)
All are very kind to show up this early morning and talk to me, assemble this kinda multi-agent mini swarm of human brains to try to interpret what happened in this very moment.

> **译**：许多杰出的数学家，包括陶哲轩等人在内，都快吓坏了。这是一种敬畏、恐惧、惊恐的混合体，但也夹杂着一丝光明与希望的微光。所以首先我要问一个关于感受的问题，对于这个历史性的时刻，你们一直有什么样的感受？也许 Alex，你想先说吗？

## Crisis moment in mathematics

Lex Fridman
(00:01:56)
A lot of mathematicians, brilliant mathematicians, including Terence Tao and others, are freaking out. It’s a mix of awe, terror, dread, and few inklings of light, of hope also. So I apologize to start with a question about feeling, but what have you been feeling about this historic moment? Maybe Alex, do you wanna go first?

> **译**：很多数学家，包括陶哲轩等在内的杰出数学家，现在都非常震惊甚至有些慌神。那是一种敬畏、恐惧、惶恐不安交织的情绪，当然其中也夹杂着几缕希望的微光。抱歉我一上来就问感受方面的问题，但对于这个历史性时刻，你们一直以来的感受是怎样的？要不 Alex，你先来聊聊？

Alex Kontorovich

> **译**：是的，我不知道是否应该称之为危机。危机中蕴含着巨大的机遇。这是一个重新思考我们正试图实现什么的机遇，有些人对这种机遇带来的混乱做出了消极反应，有些人做出积极反应，有时这些反应甚至发生在同一个人身上。因此我认为，在人类打着灯笼在树林里摸索了数千年、只能看到这么远之后，我们正步入一个某种意义上的数学知识黄金时代——如果我们还没有身处其中盘的话。现在我们有手电筒了。
(00:02:08)
Yeah, I don’t know if I would call it a crisis. There’s a lot of opportunity in that crisis. It’s a, it’s a chance to rethink what it is we’re trying to accomplish, and it’s the chaos of opportunity that some people are reacting negatively to, some people are reacting positively to, and sometimes those reactions are happening in the same person. And so I think we’re entering, if we’re not already in, a period of some kind of golden age of mathematical knowledge after millennia of having a candle that we are walking around the woods, and this is as far as we can see. Now we have a flashlight.

> **译**：我想我们应该谈谈这一刻对于不知情的人来说有多么重大。或者引述你的话来说，大概是“卧槽，如果这是人类做出来的，直接就该拿菲尔兹奖了。”也许你没说“卧槽”，但基本意思是这是一个不可思议的成果。所以很多人不会料到在这么短的时间内会取得这样的进展，这真是太震撼了。所以你现在是以一个正在消化过去几天得知这一消息时的感受的人在发言；也许回顾一下你最初看到 OpenAI 发布这份成果时的感受，也会很有用。

Lex Fridman
(00:02:46)
I think we should comment on the magnitude of this moment for people who are not aware. So maybe to quote you, something like “Holy shit, if a human did this, it’d be an instant Fields Medal.” Maybe you didn’t say, “Holy shit,” but basically saying this is an incredible result. So a lot of people wouldn’t have expected this amount of progress in this amount of time, so this is truly shocking. So you’re now speaking as a person who is dealing with the feelings you’ve felt over the last couple of days, having found this out. So maybe also it’d be useful to go back to the feeling you were having when you first saw the report that, in this case, OpenAI dropped.

> **译**：我觉得我们应该向还不太了解情况的人说明一下这一刻的分量有多重。借用你大概说过的话：“我靠，如果是人类做到这一步，妥妥直接拿菲尔兹奖。”也许你当时没说“我靠”，但意思基本上就是这个成果太惊人了。很多人完全没想到在这么短的时间内能取得如此巨大的进展，所以这确实令人震撼。你现在是在以一个刚刚得知此事、并在过去几天里一直消化这些情绪的亲历者身份发言。所以或许也可以回顾一下，当你最初看到这次 OpenAI 发布的那份报告时，你当时的感受是什么。

Lex Fridman
(00:03:27)
And the two of you happened to be on camera loosely on the same day, maybe a few drinks in because it was a conference or a get-together. Maybe, Ankur, you– can you speak to what you were feeling?

> **译**：而且你们俩恰巧在同一天前后随性地上了镜头，当时可能因为正好在参加会议或聚会，喝了几杯。Ankur，你——你能谈谈你当时的感受吗？

Ankur Moitra
(00:03:40)
It was an interesting night when the results dropped. Now, it was not entirely unexpected because for weeks there’d been rumors about the two biggest problems in my areas that were in that collection of results, so the unique games conjecture and RL equals L. There were even rumors about matrix multiplication, so really my first reaction was, “Wow, it’s all true. Thank goodness it’s finally out there because now people can actually go through it and process what’s happened and figure out what to do next.” Now, as to your earlier question, you know, what are we feeling? Well, for me, it changes on a daily basis, but I think the biggest, most overarching feeling is really feeling like you’re getting pulled in two very different directions.

> **译**：我的工作一直都是关于提出正确的问题，从这个角度来看，这些工具对我的帮助太大了，因为它们增强了我了解其他领域的能力。这就像身边多了一位世界级专家，用你自己的语言向你传授知识。你建立联系的能力得到了极大的放大。但是，我工作中非常热爱的一个部分是指导学生的环节。不仅是培养研究生和博士后并看他们做出伟大的成就，而是让他们和我一起踏上这些探索之旅。因此，把我往另一个方向拉扯的部分是这样一种认识：我们长期以来拥有的成功秘籍和蓝图现在被彻底抛到窗外了。

Ankur Moitra
(00:04:24)
My work has always been about asking the right questions, and to that extent, these tools are amazing for me because, you know, they increase my ability to learn about other fields. It’s like having a world expert who’s there to teach you about things in your own language. Your ability to make connections is just magnified. But, you know, one of the parts of my job that I really love the most is the mentorship aspect. Not just training grad students and postdocs and seeing them do great things, but having them come with me on these journeys. So the part that pulls me in the other direction is the recognition that, you know, the playbook and the blueprint for success that we had for so long is now thrown out the window.

> **译**：因此，要就“他们应该从事哪些能够产生影响、能够让自己名扬立万的事情”来指导学生和博士后，变得困难多了。所以我感到非常兴奋，但可能比以前在智识上感到的更加孤单，部分原因在于，很多时候伟大的成果源于提出非常谦逊的问题（至少对我而言是这样）。而现在有这么多的焦虑、恐惧和感觉——哇，在 AI 成果的汪洋大海中，你必须做出一些真正重大的事情才能脱颖而出，这让人感觉我们在培育伟岸橡树的种子方面失去了一些耐性。

Ankur Moitra
(00:05:07)
So it becomes a lot harder to advise students and postdocs about, you know, what are things they should be working on that are gonna make an impact, are gonna make a name for themselves. So I feel very excited, but maybe more intellectually lonely than I felt before in part because, you know, a lot of times great results come from asking very humble questions, at least for me. And now there’s so much anxiety and dread and feeling that, wow, you would have to do something really momentous to stand out in the sea of AI results, that it feels like we’ve lost some of that patience in terms of planting the seeds from which the great oak trees grow.

> **译**：菲尔兹奖得主陶哲轩写道：“我感到十分震惊的是，多年来由研究生和博士后们进行的大量充满耐心、刻意缓慢的研究工作，尤其是针对数学中许多激励性问题的研究，竟被这样一次发布随随便便地打乱或摧毁了。正如人一旦听到了电影剧透或填字游戏谜底就无法当没听过一样，一旦意识到现有解法的存在，你就无法像以前那样富有成效、丰富地去探索一个问题了；我为在疯狂竞速开发技术的过程中未曾选择的道路和失去的机遇感到痛心。”所以说，如果我们现实一点，对于博士生和博士后来说，这比你所表达的要戏剧化得多。

Lex Fridman
(00:05:49)
Terence Tao, Fields Medal winner, wrote, “I am horrified by the many person-years of ongoing patient and deliberately slow research efforts, particularly by graduate students and postdocs, toward many motivating problems in mathematics being casually disrupted or destroyed by such a release.” Much as one cannot unhear a movie spoiler or a crossword clue, one cannot explore a problem as profitably and richly once one is aware of an existing solution, and I mourn the path not taken and the opportunities lost in the frantic race to develop the technology. So I mean, if we’re being realistic, it’s more dramatic for a PhD student and a postdoc than maybe the way you’ve articulated.

> **译**：我的意思是，你语气相当平静，但如果我现在是一名博士生，我大概会处于震惊的状态。就像我整个人生——我一直在经历其中的一部分。我知道我的很多朋友是程序员。去年 12 月，当整个编程界基本上都转向由 AI 来编写大部分程序时，他们就正经历着这种震惊状态。所以我大概会把它比作一种失去意义感、感到恐惧、类似黑暗之物的感受。我们将继续探讨这个话题。Steve，你怎么看？你当时在想什么——你现在的感受是什么？

Lex Fridman
(00:06:38)
I mean, you’re saying it quite calmly, but if I was a PhD student right now, I’d be in a state of, like, shock. Like, my whole life– I was going through some of this. I know a lot of my friends are programmers. They’re going through this state of shock in last December when basically most of the programming world switched to AI writing most of the programs. So I would approximate it to a feeling of kind of a loss of meaning, kind of terror, like dark stuff. We’ll keep exploring that. Steve, what do you think? What were you– what are you feeling?

> **译**：我是说，你现在说得挺平静的，但如果我现在是一名博士生，我肯定会处于一种震惊的状态。感觉自己整个人生——我之前也经历过类似的事。我认识很多做程序员的朋友，去年十二月他们就经历过这种冲击，当时整个编程界基本上转变为由 AI 来编写大部分代码。所以我会把这种感受形容为一种意义感的丧失，一种恐惧，挺沉重阴暗的那种感觉。我们待会继续深入探讨这个。Steve，你怎么看？你当时——你现在是什么感受？

Steven Brunton

> **译**：我想说，我的大部分感受都相当充满希望。我想我是一名工程师。我喜欢解决那些让技术对人类更加切实可用的问题，比如人工心脏和飞机。我们解决真实应用问题的能力将变得越来越好。我们的视野和触及范围将会扩大，因此对此我抱有极大的希望。但其中确实存在很多不确定性，而且我认为，这种对失去意义感、失去控制权、以及被排挤在我们都热爱参与的过程之外的恐惧，确实有点可怕。
(00:07:15)
I would say most of my feelings are pretty hopeful. I think I’m an engineer. I like solving, you know, problems that make technology more realistic for humans, artificial hearts and airplanes. And our ability to solve real applied problems is going to get much, much better. Our scope and reach is gonna increase, and so for that, I’m extremely hopeful. But there is a lot of uncertainty, and I think, you know, some of this fear of meaning, of losing control, of you know, just being kind of cut out of the process that we all love being a part of it is a little scary.

> **译**：我得说我的大部分感受还是相当乐观的。我觉得我是一名工程师。我喜欢解决那些让技术对人类而言更具现实意义的问题，比如人造心脏和飞机。我们解决现实应用问题的能力将会变得越来越好。我们的视野和影响力会不断扩大，因此为此我感到极其乐观。但其中也存在很多不确定性，我认为，你知道，对于意义的某些担忧、对失去控制的恐惧，或者你知道，那种被我们都热爱参与的进程边缘化的感觉，确实有点让人害怕。

Steven Brunton

> **译**：史蒂文·布鲁顿
(00:07:55)
And I don’t think any of us would be surprised at either of the kind of two paths that might take place over the next five or 10 years, where we really are just dwarfed by you know, other intelligence, or it kind of levels off, and this becomes an incredible tool that we use for our curiosity, for our human problem-solving. And that uncertainty is massive. Those are two very different worlds. And so uncertainty is difficult for humans. I think it’s also difficult for those of us who have chosen math. We chose math, you know, probably because we liked rules and formalism and, you know, uncertainty is uncomfortable. I think the humility aspect is really important, though. This is a really good opportunity for us to remember why we’re doing this.

> **译**：而且我认为，对于未来五到十年可能出现的两条路径，我们都不会感到意外：要么我们真的被其他智能所压倒、相形见绌，要么这种趋势趋于平缓，人工智能成为我们用来探索好奇心、解决人类问题的一款不可思议的工具。这种不确定性是巨大的。这完全是两个截然不同的世界。因此，不确定性对人类来说很难接受。我想，对于我们这些选择数学的人来说同样如此。我们选择数学，大概是因为我们喜欢规则和形式主义，而你知道，不确定性会让人感到不安。不过，谦逊这一面真的很重要。这确实是一个绝佳的机会，让我们能回想起自己为什么要从事数学研究。

Steven Brunton

> **译**：史蒂文·布鲁顿
(00:08:44)
Like, what is human purpose? It’s not to be famous. It’s not to have a Fields Medal. You know, solving interesting problems, helping other people, being curious, just wanting to understand the world—those are really good things to kind of get back. Like, what do we need to be satisfied humans? And I think that’s a really interesting moment for us to think about. Like, I’ve been thinking about it a lot lately. It is more difficult for young people, right? Like figuring out how to find their way. But I actually have more faith in them than us in a sense.

> **译**：比如，人生的意义究竟是什么？不是为了成名，也不是为了获得菲尔兹奖。你知道的，解决有趣的问题、帮助他人、保持好奇心、单纯地想要理解这个世界——这些才是真正让人找回自我的美好事物。比如，我们需要什么才能成为内心满足的人？我认为这是一个非常值得我们思考的时刻。我也一直在深入思考这个问题。对年轻人来说这确实更艰难，对吧？比如去摸索如何找到自己的人生方向。但从某种意义上说，我对他们的信心其实比对我们自己还要足。

Lex Fridman
(00:09:19)
Do you think there’s something to what Terry says about it’s harder to be motivated when you know a problem has been solved, to explore that space when a problem’s been solved like this by an AI system?

> **译**：你觉得陶哲轩说过的那种观点有道理吗？——当你知道一个问题已经被解决时，再去探索那个领域，当问题被人工智能这样解决后，你的动力会变得更低吗？

Steven Brunton

> **译**：史蒂文·布鲁顿
(00:09:36)
Yes and no, in the sense that I do very much agree that the path is as important as the destination. Like, if you go on a road trip, the road trip is, you know, is usually just as fun as, as getting there. At the same time, if we found out that another country had invented teleportation or time travel, I guarantee we would reinvent it in the next five years. Like, if you knew it was possible and you could reverse engineer a little bit, we would be curious, we would dive into it, and we would figure it out. So knowing there’s a solution also is an incredible motivation to get there much faster.

> **译**：既有道理也没道理，因为我非常赞同“过程与终点同样重要”这一观点。比如，如果你去公路旅行，公路旅行本身，你知道的，通常和到达目的地一样有趣。与此同时，如果我们发现另一个国家发明了瞬间移动或时间旅行，我敢保证我们会在接下来的五年里把它重新发明出来。因此，如果你知道这是可能的，并且能够进行一点逆向工程，我们就会充满好奇，深入其中并把它琢磨透。所以，知道有解决方案的存在，同样也是让我们更快到达终点的巨大动力。

## Will AI “solve” mathematics?

Lex Fridman
(00:10:14)
Let me ask the question this way. If this moment marks the moment of the trajectory where AI basically, quote-unquote, “solves math” or kills math, can you make the case that that is in fact a trajectory, and then can you make the case that that is not a trajectory? Can you steelman both paths? That this is a path towards which, like, mathematics as we know it is done completely, so that’s gonna be a thing done by machines, and then what humans do is something fundamentally different, or there still will be something that looks similar to our current mathematics. Can you steelman both cases? Alex.

> **译**：让我换个方式来问。如果这个时刻标志着人工智能基本上（可以说是）“解决数学”或“终结数学”的轨迹，你能为“这确实是一条不可逆转的轨迹”进行强有力的辩护，然后又能为“这不是一条终结轨迹”进行辩护吗？你能为这两种路径都提供最坚实的论证吗？一方面，这是数学走向彻底终结的路径——正如我们所知，数学将完全变成机器完成的事情，而人类所做的是某种根本不同的事；另一方面，未来仍会存在某种类似于我们现有数学的东西。你能为这两种观点做最强有力的辩护吗？亚历克斯。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(00:11:02)
Yeah. So, you know, you said two things, and I’d like to separate them. One is solve math, and the other is destroy math. So, uh- … let’s make that precise. What does solve math mean? If you think back to when chess engines first came out and people were like, “Oh, this is gonna be amazing. We’ll play centaur games.” So this is a human being plus a computer system against another human being and a computer system, and that lasted like 10 seconds- … and then the computers got so good that if you did anything but choose the top move that the computer recommended, you would lose.

> **译**：是的。所以，你刚才讲了两点，我想把它们区分开来。一点是“解决数学”，另一点是“毁灭数学”。所以，嗯……让我们把话说精确。什么叫“解决数学”？回想一下当年国际象棋引擎刚问世的时候，人们都在说：“噢，这太棒了，我们将进行半人马对局。”也就是说，一个人加一套计算机系统对抗另一个人加一套计算机系统。这种情况只持续了大约10秒钟……然后计算机变得如此强大，以至于除了选择计算机推荐的最佳招式之外，你做任何其他选择都会输掉。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(00:11:33)
And so the human being’s role in that game became, “Yes, accept the first move. Yes, accept the first move.” That’s no longer fun, and we don’t see many games of centaur chess anymore, right? And so in fact, I just had a conversation with a colleague named Thomas Goberta where we axiomatized our argument for what the future might look like, and one of the axioms that I’m willing to even accept for the sake of argument is what I call the solved axiom. And the solved axiom says, let’s assume at some future point, we’re nowhere near there now, and I don’t expect us to be there necessarily. We’ll see, you know, where the capabilities taper off if they do.

> **译**：因此，人类在那场博弈中的角色变成了：“好的，接受第一步。好的，接受第一步。”这就不再有趣了，我们也再难看到多少半人马象棋的对局了，对吧？事实上，我刚刚和一位名叫托马斯·戈伯塔的同事交谈过，我们为未来可能的样子将我们的论证公理化了。其中有一个公理，为了论证的方便，我甚至愿意接受，我称之为“已解决公理”。“已解决公理”的意思是：假设在未来的某个时间点——我们现在离那还很远，我也并不认为我们一定会达到那种状态，我们要看看能力会在哪里趋于平缓（如果它们确实会平缓的话）。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(00:12:14)
But let’s assume the solved axiom, which says any mathematical problem that can be solved with human interacting with AI could also have been solved by AI alone. That’s the solved axiom. So that would mean that really there’s nothing new for a human being to cont– you know, you can say to an AI system, “Okay, I have problem X, I wanna think about problem X,” but the only way that I will make progress, any progress that it’ll make on problem X, will just be press a button. The AI thinks about it. It doesn’t necessarily solve it, doesn’t mean that it’ll solve every problem. The Riemann hypothesis is not solved, okay? That’s what I really want the solution to. I just didn’t think in my lifetime I would see any kind of progress-

> **译**：但是，让我们假设“已解决公理”成立，它意味着：任何能够通过“人类与人工智能交互”解决的数学问题，也完全可以由人工智能独自解决。这就是“已解决公理”。这意味着，人类实际上已经没有什么是自己去新创……你知道的，你可以对人工智能系统说：“好吧，我有X问题，我想思考X问题”，但你为了在X问题上取得任何进展（它所能取得的任何进展），唯一的途径就是按下一个按钮。人工智能会去思考它。这并不意味着它能解决所有问题——黎曼猜想还没有被解决，好吧？那才是我真正希望看到解决方案的问题。我只是没想到在我的有生之年，能看到几天前出现的……

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(00:12:55)
… towards it that we saw a few days ago. So it’s not that AI systems are solving every problem. They’re solving every problem that could be solved by humans interacting with AI. That’s what that axiom would be. So I’m saying, if we are ever in that world, does that necessarily destroy mathematics? And my strong argument is no, I don’t think it destroys mathematics.

> **译**：……朝着它迈进的任何进展。所以，并不是人工智能系统在解决所有问题，它们解决的是所有“原本可以通过人类与AI交互来解决”的问题。这就是那个公理所表达的意思。因此，我的观点是：如果我们真的身处那个世界，那一定会毁灭数学吗？我强烈的论证是：不会，我认为这不会毁灭数学。

Lex Fridman
(00:13:18)
If that axiom is true, what’s the role of humans?

> **译**：如果那个公理是真的，人类的角色是什么？

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(00:13:21)
So I don’t think that mathematics, pure mathematics, not engineering mathematics, not things that will cure cancer and, and solve, you know, jet– everybody has a jet pack or whatever other technological advancement you might imagine. Pure mathematics, you know, we know that we’re proving theorems just because we’re curious about them. I don’t think the solution to theorems living in ones and zeros in data centers is valuable to human beings. I think the value of pure mathematics is that it lives in the heads of human beings.

> **译**：所以我不认为数学——纯粹的数学，而不是工程数学，不是那些能治愈癌症、解决每个人都有喷气背包或其他你能想象的技术进步的数学——纯粹的数学，我们知道我们之所以在证明定理，仅仅是因为我们对它们充满好奇。我不认为生活在数据中心零和一当中的定理解决方案对人类有何价值。我认为纯粹数学的价值在于，它存在于人类的头脑之中。

Ankur Moitra
(00:13:52)
So just to, you know, add to this, I mean, I’m glad you came right out with the question that’s on everyone’s minds. So thank you for that. I would caution against overfitting to one objective function for this, right?

> **译**：所以，为了……你知道的，补充一点，我很高兴你直接抛出了每个人心中都在想的那个问题。所以非常感谢你。我要提醒大家，不要对这背后的单一目标函数进行过度拟合，对吧？

Ankur Moitra
(00:14:04)
Because, you know, we used to think of ourselves as just the smartest things around. You know, human mathematicians can solve, you know, reach the highest treetops. But now we’re faced with the fact that many of the problems that we thought were, you know, quite a ways out have been solved by AI. But maybe one of the consolations we can take is actually the fact that we’re very computationally limited compared to the way that AI is solving it. You know, given the same finish line of proving the same theorem, I can’t really hold that many papers or ideas in my head at one time.

> **译**：因为，你知道的，我们过去认为自己是周围最聪明的生物。你知道，人类数学家可以解决、可以够到最高的树梢。但现在我们不得不面对这样一个事实：许多我们曾以为还需要很久才能解决的问题，已经被人工智能解决了。不过，我们或许可以获得的慰藉之一，其实是我们相比于人工智能解决问题的方式而言，在计算能力上是极其有限的。你知道，在证明同一个定理的相同终点线上，我其实无法在脑海中同时容纳那么多的论文或想法。

Ankur Moitra
(00:14:36)
So in order for me to reach that same finish line, maybe I have to develop more generalizable and abstractable ways of getting there that then help you not just solve that one problem, but, you know, explain connections or other directions you want to get into, right? So it’s always amazing when you look back on papers you’ve written, and you can see these threads, invisible sometimes, that connect different areas of work, because developing systems of ways of understanding problems helps you for surrounding problems, not just to get a lean, formalized, you know, one theorem down.

> **译**：因此，为了让我能够到达同一个终点线，我可能必须发展出更具普适性和可抽象性的途径，这不仅能帮你不只解决那一个问题，还能（你知道的）解释各种联系或是你想深入探索的其他方向，对吧？所以，当你回看自己写过的论文时，总是会感到惊叹，你能看到那些有时隐有时现的线索，将不同领域的工作串联起来。因为发展出理解问题的方法系统，不仅能帮你搞定一个精炼、形式化、写完的定理，还能帮助你应对周遭相关的问题。

Lex Fridman
(00:15:11)
But the interesting thing here is those threads, what you’re saying is sometimes invisible, are quite visible to the AI systems now. It seems like that’s perhaps the actual very reason why they’re able to make so much progress, is they can extract the threads and pull on them because they have the view of the so many papers.

> **译**：但这里有趣的地方在于，这些线索——正如你所说，有时是隐形的——对现在的人工智能系统来说却是相当显形的。这似乎恰恰是它们能够取得如此巨大进展的真正原因：由于它们拥有审视无数篇论文的宏观视角，因此能够提取出这些线索并加以牵引。

Ankur Moitra
(00:15:31)
I think it depends on what you mean by threads. You know, for me, the reason you prove results is so that you better understand the world around you. Mathematics, to me, is a vehicle for abstraction and understanding things. And you know, it’s when you have a major result, what’s important is not just the truth of the statement, but what you’ve learned en route to doing that. Usually, people’s first question is, “Okay, you proved something fantastic, but how did you do it?” And then people, once they digest that new idea, that new definition, that new way of looking at things, there are lots of other problems nearby that fall. So somehow you’re building structures that help you attack not just one problem, but a whole sea of problems.

> **译**：我认为这取决于你所说的“线索”是什么意思。你知道，对我们来说，你之所以要证明结果，是为了更好地理解你周围的世界。在我看来，数学是抽象化和理解事物的一种工具。而且你知道，当你取得重大成果时，重要的不仅仅是陈述的真实性，还有你在实现这一目标的过程中学到了什么。通常，人们的第一个问题是：“好吧，你证明了一些了不起的东西，但你是怎么做到的？”然后，一旦人们消化了那个新想法、那个新定义、看待事物的新方式，附近就会有很多其他问题迎刃而解。所以不知不觉中，你正在构建一些结构，它们不仅能帮你攻克一个问题，还能帮你攻克一整片问题之海。

Ankur Moitra
(00:16:15)
And, you know, it’s not that we need fully formalized, you know, results to do that. Sometimes we reason in very sloppy metaphors that, you know, help us conceptualize the world around us.

> **译**：而且，你知道，我们并不需要完全形式化的结果来做到这一点。有时我们会用非常粗糙的比喻来进行推理，这些比喻有助于我们概念化我们周围的世界。

Lex Fridman
(00:16:27)
And how much of this is something Alex mentioned offline, attention is all you need. How much of this is the human ability to shine a light on particular areas that, quote-unquote, matter? So the human ability to ask the right questions, the important questions.

> **译**：Alex 曾在私下里提到过这一点：注意力就是你所需要的一切。这其中有多少成分体现了人类聚焦于特定“所谓重要”领域的独特能力？也就是说，人类提出正确问题、提出重要问题的能力。

Alex Kontorovich

> **译**：Alex Kontorovich
(00:16:42)
That’s always been the case. So within this– before AI, there’s a– you can think of, like, here’s the axioms, and just abstractly from the axioms, you can get to logical deductions, right? There are theorems that we could prove from the axioms. And there’s a much, much, much larger space of theorems that we could prove than the space that human beings ever actually care about. And so, you know, so by, almost by definition, it’s like a tautology that the theorems that we’ll get excited about are the theorems that we care about as humans. So maybe AI can convince us that there’s some interesting structure. Maybe it can say, “Hey, look over here. Let me give you this new definition or something.” It hasn’t done that yet.

> **译**：情况一直如此。所以在人工智能出现之前，你可以这样想：这里有一些公理，仅从这些公理出发，你就可以进行逻辑推演，对吧？有些定理我们可以从公理中证明出来。而在我们能够证明的定理中，其空间远比人类实际关心的空间要大得多、多得多。因此，几乎可以说是按定义来说，这就成了一个同义语：让我们感到兴奋的定理，正是我们作为人类所关心的定理。所以也许人工智能可以让我们确信其中存在某种有趣的结构。也许它可以说：“嘿，看这里。让我给你这个新定义或其他什么东西。”不过它还没做到这一点。

Lex Fridman
(00:17:19)
And sometimes the mechanism by which we select the things that we care about, it could have an application. So Navier-Stokes is connected to fluids and all natural systems. But it could also be a thing that some kinda mixture of beauty and difficulty that just pulls at us. Maybe there’s an intuition. You know, the prime numbers are full of these really complicated problems that maybe don’t have an obvious application in the immediate sense, but it pulls at us somehow. And maybe as a symptom of the pursuit of the hard thing, great applied mathematics and engineering and solutions to real world problems comes out.

> **译**：有时我们选择所关心事物的机制，可能会有实际应用。因此，纳维-斯托克斯方程与流体以及所有自然系统息息相关。但它也可能是某种由美感和难度交织而成的吸引力，深深触动着我们。也许这是一种直觉。你知道，素数里充满了这些非常复杂的问题，可能在短期内没有明显的直接应用，但它不知何故吸引着我们。也许作为对攻克难题之追求的一种表征，伟大的应用数学、工程学以及现实世界问题的解决方案便应运而生。

Ankur Moitra
(00:18:06)
So just, you know, as an example, right? A lot of times when I’m working on a problem, I might have some, like, bigger goal that I want to accomplish, but usually what I do is I try to find the simplest, most embarrassing open problem that I still don’t know how to solve. You know, that aspect of like digesting it down to something, boy, how can we not know this? It, you know, it feels like it’s on the right track because then when we can solve that example, maybe we’re assembling the set of tools we need to make attacks on other problems. So I do think we’re gonna have to become a lot more deliberate about, you know, what do we care about? How do we use these tools from a metacognition standpoint? You know, what exactly are we delegating to them and what are we not delegating to them?

> **译**：所以，举个例子，对吧？很多时候，当我正在研究一个问题时，我可能会有一些想要实现的更大目标，但我通常做的是，试图找到我仍然不知道如何解决的最简单、最尴尬的开放性问题。你知道，把它精简到那种程度——天哪，我们怎么会连这都不知道？——这种感觉似乎走对了方向，因为一旦我们能够解决那个例子，也许我们就正在组装攻克其他问题所需的工具集。因此，我确实认为，我们需要在元认知角度上，对我们究竟关心什么、如何使用这些工具变得更加深思熟虑；你知道，我们究竟把什么委托给它们，又有什么是不委托给它们的。

Ankur Moitra
(00:18:49)
And we’re really at the beginning stages where we’re just trying to piece it together as we go along. You know, on the one hand, looking for a proof is kind of like exploring this tree of possibilities. You might have some intuitions based on some other proofs you’ve seen about, you know, which directions to go in. Maybe I should go down this branch, maybe I should go down this branch. But sometimes we encounter, you know, points on the tree which have really high branching factor. We just don’t know which way to go down. We don’t even have a guess about if we went down them, what would we discover? And now in this centaur world of math, we suddenly, you know, have something else intelligent that we can interact with, right?

> **译**：我们确实正处于刚刚开始摸索的阶段，在前进的过程中一点点把它们拼凑起来。一方面，寻找证明有点像在充满可能性的树状结构中探索。根据你见过的其他一些证明，你可能会有一些直觉，知道该朝哪个方向走：也许我应该走这条分支，也许我应该走那条分支。但有时我们会遇到树上的一些点，它们的分支因子非常高。我们根本不知道该走哪条路。如果我们走下去会发现什么，我们甚至连个猜测都没有。而现在，在这个数学的半人马时代，我们突然有了一个可以与之交互的、具备其他智能的东西，对吧？

Ankur Moitra
(00:19:28)
And what is the right way to use that tool to search for the beautiful theories, I think will be challenging and evolving, but it’s important to not lose sight of the fact that we don’t just care about theorems. So I, you know, I’m a mathematician, I’m a theoretical computer scientist, but I’ve also been reading a little bit more broadly, you know, about social sciences just to sort of make my peace with all of the changes that have been happening. One of the things that really stuck in my mind that I liked is there’s something called the doorman fallacy, which is very interesting. So the idea is that you take a complex job and you boil it down to its simplest, most visible task. So what does a doorman do? I guess they hold the door for people as they’re coming and going, right?

> **译**：而使用该工具寻找美丽理论的正确方法，我认为将充满挑战并不断演变，但重要的是不要忽视这样一个事实：我们关心的不仅仅是定理。所以，我是一名数学家，我是一名理论计算机科学家，但我最近也读了一些更广泛的领域，比如社会科学，只是为了让自己能够平静地面对正在发生的所有变化。有一件事深深印在我的脑海里，我也很喜欢，那就是所谓的“看门人谬误”（doorman fallacy），这非常有趣。这个想法是，你把一份复杂的工作归结为其最简单、最显眼的任务。那么，看门人是做什么的？我猜他们在人们进进出出时为他们开门，对吧？

Ankur Moitra
(00:20:12)
And when we lived in New York, we really enjoyed talking to our doorman. You know, they were wonderful people, but, you know, if you digest it down to just that simple job, you can think, “Oh, I can replace them just by a sliding door that detects when people are going or coming,” and you miss out on all the aspects of their job that, you know, add a lot of value and are harder to articulate. And I think that’s a good way to think about mathematics in the age of AI too. What does a mathematician do? You know, the simplest and most visible part of the job is we prove theorems. And, you know, theorems about conjectures that were open for hundreds of years, like Fermat’s Last Theorem, these are very visible things that we’ve spent a lot of time popularizing.

> **译**：当我们住在纽约时，我们真的很喜欢和我们的看门人聊天。你知道，他们是很好的人，但是，如果你把它简化为那种简单的工作，你可能会想：“哦，我可以用一个能检测人们进出的滑动门来取代他们，”而你却忽略了他们工作中那些带来巨大价值却又难以言表的所有方面。我认为这也是在人工智能时代思考数学的好方法。数学家是做什么的？你知道，这项工作最简单、最显眼的部分就是我们证明定理。而且，你知道，关于那些悬而决而不决数百年之久的猜想的定理，比如费马大定理，这些都是非常显眼的事情，我们花了大量时间对其进行普及。

Ankur Moitra
(00:20:57)
But I don’t think that that’s all that a mathematician does. I like to think about it as a mathematician is someone who thinks deeply, and a byproduct of thinking deeply is, you know, proving old conjectures, but it’s also building new theories, building new ways of looking at old things, making new conceptual connections. And these are parts that you know, maybe AI will swallow up too, but we’re not there yet at this moment. So even though this is a momentous time, I don’t think it’s the right time to hit the panic button.

> **译**：但我并不认为这就是数学家所做的一切。我倾向于认为，数学家是一个进行深邃思考的人，而深邃思考的副产品不仅是证明陈旧的猜想，还有构建新的理论、开辟看待老事物的新方式、建立新的概念联系。这些也许也是人工智能最终会吞噬的部分，但目前我们还没有走到那一步。因此，尽管这是一个意义重大的时刻，但我认为现在还不是按下恐慌按钮的时候。

Ankur Moitra
(00:21:27)
I think it’s the right time to really recenter in terms of what our values are and have these conversations as a field, and remember that what we do really has a plurality of different aesthetics and goals, and that when one thing becomes cheap, like problem-solving for well-defined things, it makes the other things that are orthogonal to it all that much more valuable.

> **译**：我认为现在是真正重新审视并确立我们价值观的时候，作为整个领域进行这些对话，并记住我们所做的事情确实具有多元化的美学和目标，当某样东西变得廉价时（比如针对明确定义的事物的解题），那些与它正交的其他事情就会变得更加珍贵。

Lex Fridman
(00:21:49)
That’s actually really beautiful. The doorman fallacy, going to Perplexity here, is the mistake of reducing a person’s job to its most obvious task and assuming that automating that task replaces the value of the whole role. A hotel decides, quote, “We’re paying someone to open a door. An automatic door can do that more cheaply.” But in fact, the doorman also welcomes guests and recognizes returning customers, handles luggage and hails taxis, provides security and discourages unwanted visitors, and signals prestige and makes guests feel cared for.

> **译**：这实际上真的非常美妙。转向 Perplexity 查到的“看门人谬误”，指的是把一个人的工作贬低为最显而易见的任务，并假设自动化该任务就取代了整个角色的价值。一家酒店决定，“我们花钱请人开门。自动门能以更低的成本做到这一点。”但事实上，看门人还会迎接客人、认出回头客、处理行李、叫出租车、提供安保、劝退不速之客，并且还能彰显威望、让客人感受到关怀。

Ankur Moitra
(00:22:23)
That was my favorite part. I looked up what a doorman does, and boy, we have a lot of commonalities with mathematicians. If I don’t signal brand value, I don’t know what I’m doing.

> **译**：那是我最喜欢的部分。我查了一下看门人是做什么的，天哪，我们和数学家有很多共同点。如果我不彰显品牌价值，我都不知道自己在做什么。

Lex Fridman
(00:22:32)
Exactly. That’s funny. But I think the task for us humans in general, but also mathematicians, is to come up with that list, like actually make more explicit exactly what it is that humans do. And I haven’t heard any of you mention beauty. I apologize if I’ve mentioned beauty excessively already. But there’s something that mathematicians are, from my outsider sort of fan perspective, are kinda expositors, scholars of things beautiful, broadly defined.

> **译**：完全同意。太有趣了。但我认为我们人类总体上、尤其是数学家们面临的任务，是列出那样一份清单，比如把人类到底在做什么变得更加明确。我还没听到你们任何人提到“美”。如果我已经把“美”字提得太多了，还请见谅。但从我这个局外人、粉丝的视角来看，数学家们有点像是美的事物——广义上的美——的阐释者和学者。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇（Alex Kontorovich）
(00:23:08)
That’s exactly right is until five seconds ago, there was a near perfect correlation between the ability to solve new deep theorems and what we actually want as human mathematicians. And what we want is exactly what you said, beauty and understanding and depth of thought, and the fact that you can press a button and get what used to be our proxy without any effort, without any deep thought, and without any necessarily knowledge. Like we have people saying, you know, “Do a breakthrough,” and then putting whatever they find on Twitter and now, you know, what are mathematicians supposed to do with that?

> **译**：完全正确。直到五秒钟以前，求解新的深奥定理的能力，与我们作为人类数学家真正想要的东西之间，存在着近乎完美的正相关。而我们想要的，正如你所说，正是美、理解力和思想的深度；但现在的情况是，你可以按下一个按钮，不用付出任何努力、不用进行深度思考、甚至不一定需要具备相关知识，就能得到以前作为我们代用品的东西。比如有人说：“搞个突破出来”，然后把他们找到的东西发到推特上，现在，你懂的，数学家们对此该作何感想呢？

Steven Brunton

> **译**：史蒂芬·布伦顿（Steven Brunton）
(00:23:48)
I would go one step behind answering questions and doing problem-solving is asking the right questions. So like that is how I think you measure good problem-solving is asking the right sub-questions, asking, you know, a question that is interesting and can be solved and can be interpreted. And so I feel like the value of asking good questions is– has always been something we value in our colleagues, and that’s gonna become increasingly more valuable.

> **译**：比起回答问题和解决问题，我更倾向于往前追溯一步——那就是提出正确的问题。我认为衡量一个人是否善于解决问题，正是看他能否提出好的子问题，提出那些有趣、能够被解决且能够被解释的问题。因此我觉得，提出好问题的价值一直是我们所珍视的同僚品质，而且这种价值将会变得越来越重要。

Ankur Moitra
(00:24:16)
I agree completely, and just to, you know, emphasize a point that was sort of hidden in there, I think asking the right questions requires a lot of mathematical insight.

> **译**：我完全同意。顺便强调一点，刚才那个观点里其实隐含了一点，我认为提出正确的问题需要大量的数学洞察力。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇（Alex Kontorovich）
(00:24:26)
Mm-hmm. Absolutely.

> **译**：嗯嗯。绝对是的。

Ankur Moitra
(00:24:26)
So, you know, you’ll see people make that comment all the time, you know, “What are we gonna value going forward? It’s asking the right question. It’s giving great talks.” But, you know, I wouldn’t minimize, not that you were, but just to be explicit, I would not minimize the role in mathematical insight in both of those tasks, because it’s when we say that, you know, talks will become more important, I’m not imagining that, you know, we’re all gonna become Twitter influencers- and TikTok whatevers.

> **译**：所以你会看到人们总是发表这样的评论：“我们未来该看重什么？是提出正确的问题。是做精彩的演讲。”但（虽然你并不是这个意思，但我为了表述明确还是要说）我不会轻视数学洞察力在那两项任务中的作用。因为当我们说演讲会变得更重要时，我并不是在想象我们所有人都会变成推特网红或抖音博主什么的。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇（Alex Kontorovich）
(00:24:53)
I hope not.

Ankur Moitra
(00:24:54)
I hope not. Because, you know, really what stands out is having ideas that get adopted by your community that end up becoming powerful over time. So, you know, I wanna tie this back to something that Lex brought up earlier on, which is, you know, he asked, am I being overly optimistic? Probably, right, compared to you know, how grad students view these things. But I think one of the things that I’m most worried about in the near term is what’s gonna happen to our systems and institutions. You know, it’s not just hiring and tenure and all these things, but it’s really that when a grad student starts off their PhD, you know, they’re a new entrant to the field.

> **译**：我希望不会。因为真正脱颖而出的，是提出那些能被你的社群所采纳、并最终在时间推移下展现出强大生命力的思想。我想把话题引回到列克斯之前提出过的一个问题上——他问我是不是过于乐观了？跟研究生们看待这些事情的方式相比，大概是的吧。但我认为我在近期最担心的事之一，是我们的系统和机构将会发生什么。这不仅仅是招聘、终身教职和所有这些事情，而是当一个研究生开始攻读博士学位时，他们其实是该领域的新人。

Ankur Moitra
(00:25:32)
They’re trying to absorb what are the techniques in their field, what are the important problems, and they’re trying to figure out how to make a name for themselves. And what we used to do is we would give them a blueprint that was very simple to follow. Take a problem people care about and improve it, and then people will know who you are. You know, you’ll get papers in top venues. You know, doors will open for you. But now I think that blueprint has changed in a lot of ways because there are so many results that are happening right now that we’re all just overloaded with it, and I think it’s okay to take time to rethink that blueprint.

> **译**：他们试图吸收各自领域的技术是什么、重要的问题是什么，并试图弄清楚如何为自己博得名声。我们过去的做法是给他们提供一张非常简单的蓝图：挑选一个大家关心的问题并对其进行改进，然后人们就会知道你是谁，你会在顶尖期刊上发表论文，各种大门会为你敞开。但现在我认为这张蓝图在很多方面都变了，因为现在发生的结果实在太多了，我们所有人都应接不暇，我认为花时间重新思考这张蓝图是没问题的。

Ankur Moitra
(00:26:07)
We still care about the same things, like ideas that are gonna influence your community, but they’re just harder to operationalize in terms of some simple rubric that we can give them. So I’m still optimistic. I just think it’s gonna take, you know, reworking a lot of our systems and institutions to do that.

> **译**：我们依然关心同样的事情，比如那些将对你的社群产生影响的思想，但它们很难再用某种我们可以直接交给他们的简单评分标准来付诸实施。所以我依然保持乐观。我只是觉得这需要我们对许多系统和机构进行重新构架才能做到。

## Can AI create new math?

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇（Alex Kontorovich）
(00:26:25)
By the way, and so to, sorry, to go back to your point, I don’t actually believe the solved axiom. I don’t think we’re there. I can prove a theorem, but I don’t understand why the proof works. There’s some magic that happens over here, and until I generalize somehow the phenomenon and understand it more deeply, then I’ll see why the proof works the way it does. Maybe that’s one of the reasons why I don’t actually believe the solved axiom, because the things that we do are much more exploratory and what constitutes a good question beyond just, “Here’s the Riemann hypothesis, make some progress on it.”

> **译**：顺便说一句，回到你刚才的观点，其实我不相信“问题已被解决”这一公理。我不认为我们已经达到了那个阶段。我可以证明一个定理，但我并不理解这个证明为什么能行。这其中发生了一些魔术般的奇迹，直到我以某种方式将这种现象泛化并对其有更深入的理解，我才会明白为什么这个证明会以这种方式起作用。也许这就是为什么我不相信“问题已被解决”公理的原因之一，因为我们所做的事情要探索得多，除了“这里是黎曼猜想，在上面取得一些进展”之外，什么才算是一个好问题，其范畴要广得多。

Steven Brunton

> **译**：史蒂芬·布伦顿（Steven Brunton）
(00:26:57)
So I think you also brought up a really important point, this, like, generality and generalization of our concepts. So related to beauty and mathematics, I think one of the gold standards has always been how simple can your result be and how much does it generalize. And, you know, out of this infinite space of theorems that could be proven, finding some structure that is simple and generalizes, like, that is, I think, still the gold standard. And unless I’m mistaken, humans are still asking the questions. So, like, we, you know, we prove existence uniqueness of Navier-Stokes with AI, but humans are guiding this. Humans are still asking the questions. And, like, I would love to see the next breakthrough if you had a machine that can prove any theorem you pose.

> **译**：所以我觉得你也提出了一个非常关键的点，即我们概念的普遍性和泛化能力。与数学之美相关，我认为黄金标准之一始终是：你的结果能有多简单，它能泛化到多大程度。在可能被证明的无限定理空间中，找到某种简单且能泛化开来的结构，我认为这依然是黄金标准。如果我没记错的话，提出问题的人仍然是人类。所以你看，我们借助人工智能证明了纳维-斯托克斯方程存在性与唯一性，但指导这一过程的是人类，提出问题的依然是人类。如果有一台机器能够证明你提出的任何定理，我倒是很想看看下一个突破会是什么样。

Steven Brunton

> **译**：史蒂芬·布伦顿（Steven Brunton）
(00:27:46)
I want it to start telling me what questions I should be asking.

> **译**：我希望它开始告诉我，我应该提出什么问题。

Lex Fridman
(00:27:49)
Do you think it’s possible that that machine just does a for loop- … and finds all the simple and generalizable, basically all the E equals mc squared?

> **译**：你觉得有没有这种可能：那台机器只是运行一个循环，然后就找出了所有简单且具泛化性的东西，基本上把所有的“\(E=mc^2\)”都找出来了？

Steven Brunton

> **译**：史蒂芬·布伦顿（Steven Brunton）
(00:28:00)
That’s happening today, actually. So, like, there are absolutely research programs that are systematically, automatically discovering kind of minimal physical laws. So this is less mathematical theorems, more physics governing laws and equations.

> **译**：其实这种事今天就在发生。有些研究项目正在系统性、自动化地发现某种极简的物理定律。这与其说是数学定理，不如说是统治物理世界的规律和方程。

Lex Fridman
(00:28:15)
So observing natural systems and trying to see in those natural systems- … if there’s simple physical laws that model how they operate.

> **译**：即观察自然系统，并试图在这些自然系统中看出是否存在着能够模拟其运作的简单物理定律。

Steven Brunton

> **译**：史蒂芬·布伦顿（Steven Brunton）
(00:28:23)
Yeah, distilling it down to, like, the basics. So you can kind of recapitulate known theories. If you observe balls dropping, you can, you know, deduce gravity and F equals MA. If you observe fluids, you can deduce Navier-Stokes. And then taking that to data, we haven’t written down simple equations, weather, turbulence, solar flares, things like that. And I’m assuming similar things are happening in math where, you know, there are probably these, like, minimal pieces that can be deduced.

> **译**：对，就是把它精简提炼到最基本的要素。这样你就能重现已知的理论。如果你观察小球下落，你就可以推导出重力和\(F=ma\)。如果你观察流体，你就可以推导出纳维-斯托克斯方程。然后将其应用到数据中——那些我们尚未写出简单方程的领域，比如天气、湍流、太阳耀斑之类的事情。我假设数学领域也在发生类似的事情，在那里可能也存在着这些可以被推导出来的极简片段。

Lex Fridman
(00:28:54)
Do you think there’s a large space of simple and generalizable things in math that could be discovered automatically?

> **译**：你认为数学中是否存在着大量简单且具泛化性的东西，是可以被自动发现的吗？

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇（Alex Kontorovich）
(00:29:01)
So my version of the solved axiom is that anything that I do as a human mathematician, I’ve tried on several occasions to sit down and say, “Okay, you know, LLMs will never do this that I do.” And I’m like, “Well, why not? I can ask a question. It can– You know, I can ask it a question.” I can ask it, “What questions should I ask?”

> **译**：所以，我对“问题已被解决”公理的看法是：作为人类数学家，我所做的任何事情，我都曾多次坐下来对自己说：“好吧，你知道的，LLM永远做不到我做的这些事。”然后我又想：“嗯，为什么不能呢？我可以提出一个问题。它可以——你可以知道的，我可以问它一个问题。”我可以问它：“我应该问什么问题？”

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇（Alex Kontorovich）
(00:29:21)
Right? There’s sort of it– Because it’s such a generalized system, I’m not saying that it’s good at all of those things now. I– But my version of the solved axiom is anything that I can contribute as a human being, it could also have contributed on its own. And so what I really mean by that is in terms of value, what do I bring to the community? It can’t be I asked a great question. It can’t necessarily be in this world of the solved axiom, which again, I don’t believe. But even in that world, it should be something other than I asked a great question, I proved a great theorem. And even in that world, I think you need mathematicians, people with human mathematical expertise.

> **译**：对吧？这有点像是——因为这是一个如此通用的系统，我并不是说它现在擅长所有这些事情。我——但我的“已解决公理”版本是，作为人类我能贡献的任何东西，它也可以靠自己贡献。所以，我真正意思是，从价值角度来看，我为社群带来了什么？总不能说是我问了一个好问题吧。在“已解决公理”这个再次让我不敢相信的世界里，甚至在那个世界里，它也应该不仅仅是我问了一个好问题、我证明了一个好定理。即使在那个世界里，我认为你仍然需要数学家，需要具备人类数学专业知识的人。

Lex Fridman
(00:30:02)
Ankur, do you believe in the solved axiom? Where on the spectrum of, like, how close we can get to it, and in that spectrum, what’s the role of the human, do you think?

> **译**：安库尔，你相信“已解决公理”吗？在“我们能走多远”这个光谱上，你认为人类的角色是什么？

Ankur Moitra
(00:30:13)
I guess I don’t really believe in the solved axiom. I think- You know, maybe it’s half true in some ways, and figuring out which half of it is true will be very interesting and challenging. So I think there’ll be major surprises and more to come in terms of what AI can solve. But, you know, for me, when you’re facing a new technology that’s really, really good, the danger is that when you try to conceptualize why it’s working, you do so by anthropomorphizing it. So, you know, maybe one of the earlier lessons here is from deep learning. So there are these amazing examples. You know, you can take neural nets, and you can do human-level or better object recognition.

> **译**：我想我并不是真的相信“已解决公理”。我觉得——你知道，在某些方面它也许有一半是真的，而弄清楚究竟哪一半是真的将会非常有趣且充满挑战。所以我认为，在AI能够解决的问题方面，还会有重大惊喜以及更多的事情发生。但是，你知道，对我而言，当你面对一项真正非常出色的新技术时，危险在于，当你试图去概念化它为什么起作用时，你往往会通过拟人化的方式去理解它。所以，你知道，这里早期的教训之一或许来自于深度学习。比如，有一些令人惊叹的例子。你可以使用神经网络，来实现人类水平或超越人类水平的物体识别。

Ankur Moitra
(00:30:55)
But in general, the way that it succeeds is less robust than how a human does because there are all these examples like adversarial examples, where you can add very slight patterns to natural images that can completely fool these object detection systems, but not a human. And, you know, I had a former colleague at MIT, Alex Madry, that had some really nice work, which I really enjoyed. It was, um– I think the title was something like Adversarial Examples Are Features, Not Bugs. So they did the following cool experiment. So you take a bunch of natural data, maybe pictures of cats and dogs. You train a deep network to identify them very well. You add some adversarial perturbations to them that, you know, make to the AI system a cat look like a dog and vice versa.

> **译**：但总的来说，它成功的方式没有人类那么稳健，因为存在着所有这些例子，例如对抗样本，你可以在自然图像中添加非常微小的模式，从而完全欺骗这些物体检测系统，但人类却不会被欺骗。而且，你知道，我在麻省理工学院的前同事亚历克斯·马德里（Alex Madry）做了一些非常棒的工作，我非常喜欢。那是，嗯——我想它的标题类似于《对抗样本是特征，而不是漏洞》。所以他们做了下面这个很酷的实验。你取一堆自然数据，也许是猫和狗的图片。你训练一个深度网络来很好地识别它们。你向其中添加一些对抗性扰动，你知道，在AI系统看来，这会让一只猫看起来像一只狗，反之亦然。

Ankur Moitra
(00:31:43)
So it’s kind of think like a small little pattern that changes how the object detector works. And then you create a totally fake data set. You know, it’s got pictures of cats with dog patterns on top, and you label it as dog, and vice versa for cats. And amazingly, when you train a deep network on this with all the wrong labels, it’s gonna learn something that does well on natural data. So somehow, when we recognize what a cat and dog is, we do it, you know, in a way that we can articulate in terms of you know, its legs and its tail and its shape in general.

> **译**：所以这有点像是一个改变物体检测器工作方式的小图案。然后你创造了一个完全虚假的数据集。你知道，里面有猫的图片但上面叠加了狗的模式，你把它标记为狗，猫的情况则反过来。令人惊叹的是，当你用所有错误标签在一个深度网络上训练它时，它会学到一些在自然数据上表现良好的东西。所以不知何故，当我们识别什么是猫和狗时，我们这样做的方式，你知道的，是可以通过它的腿、尾巴以及整体形状来清晰表达的。

Ankur Moitra
(00:32:17)
But a lot of times when you know, deep networks or AI can do things that they might be able to find trapdoors or backdoors to solving the problem that use a lot of statistical relationships in the data that a human doesn’t. So to me, you know, it’s important to not, you know, draw this boundary, you know, very sharply between what you can do and what AI can’t do because you’re gonna be wrong. But that doesn’t mean that I don’t believe there will emerge some kind of boundary, if only for the fact that I think we over-anthropomorphize the way that they solve problems. And when I’m looking through the OpenAI solutions, they just don’t look like a human has solved those problems.

> **译**：但很多时候，你知道，当深度网络或AI能够做到某些事情时，它们或许能够找到解决问题的“暗门”或后门，这些门利用了人类所不具备的、数据中的大量统计关系。所以对我来说，你知道，不要在你能做的事情和AI不能做的事情之间划下一条非常清晰的界限是很重要的，因为你最后往往会错。但这并不意味着我不认为会涌现出某种界限，哪怕仅仅是因为我认为我们过度拟人化了它们解决问题的方式。当我浏览OpenAI的解决方案时，它们看起来根本不像是人类解决这些问题的方式。

Ankur Moitra
(00:32:59)
So to me, there still seems to be a very big qualitative difference, and that’s an opportunity really for collaboration and centaur math more than it is, you know, dread about the AI overlords. But, you know, who knows? Could be wrong next week.

> **译**：因此对我来说，这里似乎仍然存在着非常大的定性差异，这其实是合作和“半人马数学”的机遇，而不仅仅是对AI统治世界的恐惧。但是，谁知道呢？下周可能就被打脸了。

Lex Fridman
(00:33:13)
What’s your intuition about how much of this is AI just tying together a bunch of thousands of disparate papers and pulling at the threads, sorry for bringing back the metaphor, but the threads of the different papers and then just basically articulating the proofs that were already there in the different papers and you’re making minor connections? Or is it actually developing new mathematical ideas? Have you seen glimmers of whatever that genius AlphaZero move in the game of Go?

> **译**：你有什么直觉吗？这其中有多少是AI把成千上万篇不同的论文串联起来，并顺藤摸瓜——抱歉，又用回了这个隐喻——顺着不同论文的线索，然后基本上把不同论文中已经存在的证明清晰地表达出来，而你只是在做一些微小的连接？还是说它实际上在开发新的数学思想？你是否见过类似在围棋比赛中AlphaZero那种天才之举的微光？

Alex Kontorovich

> **译**：亚历克斯·kontorovich
(00:33:47)
Yeah, move thirty-seven.

> **译**：是的，第三十七手。

Lex Fridman
(00:33:48)
Move thirty-seven.

> **译**：第三十七手。

Alex Kontorovich

> **译**：亚历克斯·kontorovich
(00:33:49)
So I haven’t read all seven hundred of their papers. The ones that I have looked at, you know, some people speak about this dismissively like, “Oh, it was in the convex hull.” You do the moves that we know as humans, and you just do them really well and do a really good tree search. I wouldn’t call it the convex hull. I think Tim Gowers had a really good way of talking about it instead as the semigroup generated by all of these things. Yes, it’s the same notion of putting together known moves, but the space of known moves, what it can accomplish is sort of much, much bigger than this kind of derogatory convex hull.

> **译**：所以我并没有读完他们所有的七百篇论文。我看过的那些，你知道，有些人会用一种轻蔑的语气谈论它，比如：“哦，它就在凸包（convex hull）里。”你做着我们人类熟知的走法，然后把它们做得非常好，并进行非常好的树搜索。我不会称之为凸包。我认为蒂姆·高尔斯（Tim Gowers）有一种很好的说法，将其视为由所有这些东西生成的半群（semigroup）。是的，这与把已知的走法组合在一起是同一个概念，但是已知走法的空间以及它所能完成的事情，要比这种贬义的“凸包”大得多、宏大得多。

Alex Kontorovich

> **译**：亚历克斯·kontorovich
(00:34:29)
So with– in terms of the quasi-RH the moves that it took are all things that were known to human beings and there’s a very long cascade of them that is kind of shocking when you look at it and say, “Oh my God, that’s so beautiful. How did you think to– How did you…” I’m anthropomorphizing it, of course. “How did you think to do this move after that move and after that move?” And yeah, that does it.

> **译**：所以在——就准黎曼猜想（quasi-RH）而言，它所采取的走法都是人类所熟知的事情，并且其中有着非常漫长的一连串操作，当你看着它时会感到震惊，并说：“哦天哪，太美妙了。你怎么会想到——你怎么会……”我当然是在拟人化它。“你怎么会想到在这个走法之后接着做那个走法，然后再做那个走法？”是的，它就是这样完成的。

Lex Fridman
(00:34:53)
Could you articulate to the more general public the intuition, the line between semigroup and convex hull, the derogatory convex hull, and quasi-RH, of course, is the Quasi-Riemann Hypothesis, that one of the big proofs.

> **译**：你能向广大公众阐明一下直觉吗？即半群和凸包——那个贬义的凸包——之间的界限是什么？当然，准黎曼猜想（quasi-RH）就是准黎曼猜想，它是那些重大证明之一。

Alex Kontorovich

> **译**：亚历克斯·kontorovich
(00:35:06)
Yeah. Let me try to do it like this. You have– think of like a balloon. So the inside of the balloon is its convex hull. And so we have like all of these results that– all these ideas that mathematicians have thought up, and then anything inside of that is some linear combination of it. But it feels compact. It’s like there’s this kind of closed, enclosed area, and within that area, like AI hasn’t really made new progress ’cause it hasn’t moved the balloon out. It hasn’t given us a new idea yet.

> **译**：是的。让我试着这样解释。你拥有——想象一下一个气球。所以气球的内部就是它的凸包。我们拥有所有这些成果——数学家们想出的所有这些想法，其中的任何东西都是它们的某种线性组合。但它感觉是紧凑的。就像这里有一个闭合的、封闭的区域，在该区域内，AI并没有真正取得新的进展，因为它没有把气球撑大。它还没有给我们带来任何新想法。

Lex Fridman
(00:35:36)
And it’s derogatory because the intuition there is we could have done it, mathematician could have done it because it’s already quite obvious. It’s already within the space of things that have already been thought about and developed.

> **译**：之所以说它是贬义的，是因为那里的直觉是：我们本可以做到这一点，数学家本可以做到这一点，因为它已经相当明显了。它已经处于那些已经被思考和发展过的事物的空间之内。

Alex Kontorovich

> **译**：亚历克斯·kontorovich
(00:35:48)
Yeah. So it has read every paper. It’s exactly what Ankur was just saying. It has read every paper. It has internalized all of that. That’s more than any human brain not even could hold, but has time to read and learn and internalize. So in terms of breadth, yes, it beats any human being. And then in terms of depth, you know, has it really generated a genuinely new idea? And you can argue that at least in the case of quasi-RH, I would not say it’s a genuinely new idea. It’s a beautiful combination of a lot of things that were very well known.

> **译**：是的。所以它读过了每一篇论文。这正是安库尔刚刚所说的。它读过了每一篇论文。它已经把所有这些都内化了。这超出了任何人类大脑不仅能容纳的范围，甚至超出了人类有时间去阅读、学习和内化的极限。所以在广度上，是的，它击败了任何人类。而在深度上，你知道，它是否真的产生了一个真正崭新的想法？你可以争辩说，至少在准黎曼猜想的案例中，我不会说这是一个真正崭新的想法。它是许多广为人知的事物的精美组合。

Alex Kontorovich

> **译**：亚历克斯·kontorovich
(00:36:22)
There are a lot of people who are kicking themselves that had some idea in that direction twenty years ago, and two years ago, there was a big breakthrough on cubic theta functions and cubic Gauss sums and, you know, that ended up being the path that the AI took to the solution. But so to contrast that with a semigroup, I think of a semigroup as like tiles. So you know, you’re just playing tiles on the board, and what you’re allowed to do is whenever you have a tile, you can put another tile to the left, to the right, to the front or to the back. And then you can just start tiling things. And that’s like a semigroup action. You– and the question is, well, how far can you reach with that? You can go all– I don’t know. You know?

> **译**：有很多人现在都在捶胸顿足，觉得自己在二十年前就有过某种类似的想法，而两年前在三次方西塔函数（cubic theta functions）和三次方高斯和（cubic Gauss sums）方面取得了重大突破，你知道的，这最终成为了AI找到解决方案的路径。但为了与半群（semigroup）做一个对比，我把半群想象成瓷砖。所以你看，你只是在棋盘上放置瓷砖，而你的规则是：每当你有一个瓷砖时，你可以在它左边、右边、前方或后方放置另一个瓷砖。然后你就可以开始铺瓷砖了。这就像是一个半群作用。你——而问题是，用这种方法你能走多远？你可以走得——我不知道。你知道吗？

Alex Kontorovich

> **译**：阿历克斯·孔托罗维奇（Alex Kontorovich）
(00:37:06)
You can go really, really far out with existing ideas might prove a whole lot more than we as humans have been able to explore.

> **译**：利用现有的想法，你可以走得非常、非常远，甚至可能证明比我们人类过去所能探索的要多得多。

Lex Fridman
(00:37:14)
So your intuition is more in the semigroup direction, meaning like there is at least glimmers of expansion versus linear combinations inside the convex hull.

> **译**：所以你的直觉更倾向于半群方向，这意味着至少存在扩张的微光，而不是凸包（convex hull）内部的线性组合。

Alex Kontorovich

> **译**：阿历克斯·孔托罗维奇（Alex Kontorovich）
(00:37:28)
You know, how we choose to interpret what it’s doing I think is up to us. But throughout the history of mathematics, there have been very seemingly difficult and deep problems that then someone comes up with a three-page solution that is very elementary and could’ve been explained to an undergrad and could’ve been discovered twenty years before when the problem was first posed. And had it been discovered twenty years before, it would be an exercise in a textbook somewhere. And because that solution wasn’t discovered, and really bright people worked on it for a long time and made incremental progress and made the problem really famous, then by the time it was actually solved, it was a really big deal. That happens from time to time in mathematics.

> **译**：你知道的，我们如何选择去解释它在做什么，我认为取决于我们自己。但在数学史上，曾经有很多看似极其困难且深奥的问题，后来有人给出了一个只有三页纸的解决方案，它非常基础，向一个本科生就能解释清楚，并且在问题最初提出时的二十年前就本可以被发现。假如它在二十年前就被发现，它就会成为某本教科书里的一个练习题了。正因为那个解法当时没有被发现，而且许多极其聪明的人在这上面花了很长时间进行渐进式研究，并使这个问题名声大噪，所以当它真正被解决时，就成了一件非常了不起的大事。数学中偶尔就会发生这种事。

Alex Kontorovich

> **译**：阿历克斯·孔托罗维奇（Alex Kontorovich）
(00:38:11)
And what I said a year ago when I wrote– So there was this International Congress of Mathematicians this summer, and I was writing my proceedings that they wanted ten months in advance. So I said, you know, “What am I gonna write about math and AI now that will still be relevant ten months from now?” And I think what’s there is somewhat evergreen. I stand by what I wrote. But one of the things that I wrote there was exactly that we’re going to discover that a whole lot more problems that we thought were unreachable by current technology actually are reachable by current technology if you can put it together in just the right way, and that’s what AI is amazing at.

> **译**：正如我一年前写下的——今年夏天有个国际数学家大会（International Congress of Mathematicians），当时我在写他们要求提前十个月交稿的会议论文集。所以我想：“既然要写关于数学和AI的内容，写什么才能在十个月后依然具有现实意义呢？”我认为那里的一些东西多少算得上是常青的。我对自己写的内容深信不疑。但我在其中写到的一点正是：我们会发现，许多我们以为现有技术根本无法触及的问题，实际上只要你以恰当的方式将它们组合起来，现有的技术是完全能够触及的，而这正是AI最擅长的地方。

Alex Kontorovich

> **译**：阿历克斯·孔托罗维奇（Alex Kontorovich）
(00:38:46)
Again, someone could interpret that as, “Oh, so it’s inside, you know, these solutions were inside the convex hull.” You wanna call it that, that’s fine. I think that’s, you know– It’s not invalid.

> **译**：同样，有人可能会将其解释为：“哦，所以它就在这些解的内部，你知道的，这些解都在凸包里面。”如果你想这么叫，那也可以。我认为这——你知道的——并不是完全不成立的。

Ankur Moitra
(00:38:55)
So I like all these metaphors, you know, also the balloon. So the important thing about the balloon is the boundary between what’s inside and outside, and what makes it derogatory is the fact that, you know, you haven’t seemingly changed the boundary. But I– you know, definitely these problems have changed the boundary. And, you know, maybe a more concrete thing is just that the types of things that people are gonna work on after that drop of OpenAI problems is forever different. You know, there were at least a couple of results there that are like, you know, field-altering results that will change what types of problems you give to young researchers, what areas you want to explore, because your conception of the landscape is just that much different.

> **译**：所以我喜欢所有这些隐喻，你知道的，还有气球的隐喻。所以气球的重要之处在于内部和外部之间的边界，而贬低它的地方在于，你知道的，你似乎并没有真正改变这个边界。但我——你知道的，这些问题绝对改变了边界。而且，你知道，一个更具体的现象是，在OpenAI发布那些问题之后，人们所研究的课题类型从此彻底不同了。你知道，其中至少有几个结果是那种足以改变领域的成果，它们会改变你给年轻研究人员布置什么类型的问题、你想探索哪些领域，因为你对整个知识全景的认知已经大不相同了。

Lex Fridman
(00:39:37)
So not just the– because it expanded, but because the very expansion changed the direction of the interesting questions.

> **译**：所以不仅是因为它扩展了，更是因为这种扩展本身改变了那些有趣问题的方向。

Ankur Moitra
(00:39:45)
That’s right. So in fact, you know, one of the problems which probably, you know, maybe it’s the easiest to explain what kind of effect it had on people is not actually from the OpenAI drop. It was an Anthropic result that was written up by my colleague Virgi Vassilevska Williams and then Josh Alman. So this was about the 3SUM problem. And I’d say that there it has a major effect on what’s called fine-grained complexity theory because there was a big surprise that, you know, a very basic problem that you give people in, like, coding interviews can actually be solved asymptotically much faster than the solution anyone knew, and that was counter to what the community was betting.

> **译**：没错。事实上，你知道，其中有一个问题——可能，你知道，最容易向人们解释它产生了什么影响的问题——其实并非来自OpenAI的发布，而是Anthropic的一个研究成果，由我的同事维吉·瓦西莱夫斯卡·威廉姆斯（Virgi Vassilevska Williams）和乔什·阿尔曼（Josh Alman）写出。这关于3SUM问题。我认为它对所谓的细粒度复杂度理论（fine-grained complexity theory）产生了重大影响，因为有一个巨大的惊喜：你知道，在编程面试中常给人们做的一个非常基础的问题，其求解速度在渐进意义上居然可以比任何人所知的解法都要快得多，这与整个学术界的预期截然相反。

Ankur Moitra
(00:40:25)
In fact, there was a whole theory built up around the idea that if this problem really is that hard, then all these other problems inherit its hardness. So now, as a result of that problem being easier than we thought, you know, having a bit better of an algorithm, you know, yes, that gives you a lot new algorithms across the entire landscape. But it also changes the character of the field because the goal there was to put all those problems together and said that we should be studying them all together. But now we’re sort of back in the state of affairs where maybe the right way to study them is separately after all.

> **译**：事实上，围绕着“如果这个问题确实这么难，那么所有其他问题都会继承它的难度”这一观点，曾经建立起了一整套理论。所以现在，由于这个问题比我们想象的要容易，你知道，拥有了一个稍微好一点的算法，没错，这为你带来了整个领域的许多新算法。但它也改变了这个领域的性质，因为那里的目标是将所有这些问题放在一起研究，并认为我们应该把它们作为一个整体来研究。但现在我们有点回到了这样一种状态：也许正确的做法终究还是应该把它们分开来研究。

Ankur Moitra
(00:41:00)
So I think these are examples where, you know, irrespective of how much, you know, deep new generalizable ideas we get out there, even just knowing the, you know, truth of the theorem is gonna change the way that people organize research in that area. And, you know, there’s no putting the genie back in the bottle on some of these problems.

> **译**：所以我认为这些都是一些例子：无论我们能从中获得多少深奥的、可推广的新思想，仅仅是知道了定理的真实性，就将改变人们在该领域组织研究的方式。而且，你知道，对于其中某些问题，覆水难收，再也回不到过去了。

Alex Kontorovich

> **译**：阿历克斯·孔托罗维奇（Alex Kontorovich）
(00:41:18)
I mean, imagine one of the seven hundred was factoring in polynomial time. That would absolutely change– Everybody would know. Like, you can’t use your credit card on Amazon anymore. All of e-commerce is gone. All of secure communications is gone in– like that.

> **译**：我的意思是，设想那七百个问题中有一个是“在多项式时间内完成大数分解”。那绝对会改变一切——所有人都会知道。比如，你再也不能在亚马逊上用信用卡了。所有的电子商务都将不复存在。所有的安全通信都将在转瞬之间荡然无存。

Lex Fridman
(00:41:33)
Can you explain factoring in polynomial time?

> **译**：你能解释一下什么是多项式时间内的质因数分解吗？

Alex Kontorovich

> **译**：阿历克斯·孔托罗维奇（Alex Kontorovich）
(00:41:35)
Yeah. So if you give me two very large numbers, a million digits each, I can multiply them together and do that in a split second. If you ask me to go backwards, say you took two large prime numbers, you multiply them together, you give me this, the product, and you ask me, “Figure out which two numbers…” You know, just factor. Don’t we ask our kids to learn how to factor in school? You know, it’s a lie. We do not know how to factor. And the fact that we don’t know how to factor is why we have the capacity, the ability to communicate with one another in all kinds of secure ways. So all of modern– basically the modern world depends on the fact that we don’t have an algorithm for taking a large number and pulling its prime factors out of it.

> **译**：好的。如果你给我两个非常大的数字，每个数字有一百万位数，我可以把它们相乘，并在转瞬间完成。如果你让我倒过来，比如说你取两个大的质数，把它们相乘，然后把乘积给我，并问我：“找出是哪两个数字……”你知道，就是做因数分解。我们不经常让小孩子们在学校里学习如何做因数分解吗？你知道，那是个谎言。我们其实根本不知道怎么做因数分解。我们之所以具备开展各种安全通信的能力，正是因为我们不知道怎么做因数分解。因此，所有的现代——基本上现代世界都依赖于这样一个事实：我们没有一种算法能够拿一个大数并把它背后的质因数提取出来。

Ankur Moitra
(00:42:21)
So a lot of e-commerce does because that’s the basis for a lot of the schemes in public key encryption. But, you know, famously, there are quantum algorithms for factoring, so- … there’s a lot of emphasis these days on, you know, finding post-quantum, you know, bases for cryptography too.

> **译**：所以很多电子商务都是如此，因为这是许多公钥加密方案的基础。但是，众所周知，存在用于质因数分解的量子算法，所以……如今人们非常强调寻找后量子（post-quantum）的密码学基础。

Alex Kontorovich

> **译**：阿历克斯·孔托罗维奇（Alex Kontorovich）
(00:42:38)
Yeah, lattice-based methods and- Yeah, we’re already concerned about what will happen when we have quantum computers large enough to, but we still have a little bit of time before quantum computers get large enough to make this an actual problem. But there’s no theoretical reason. I mean, okay, factoring’s probably not NP hard, but you know, I mean, let’s say prove that P doesn’t equal NP. Maybe that doesn’t– That would be amazing, obviously, but that doesn’t If it proves that P equals NP, that would be completely–

> **译**：对，基于格（lattice-based）的方法以及——是的，我们已经在担忧当拥有足够大的量子计算机时会发生什么，不过在量子计算机变得足够大、从而构成真正的问题之前，我们还有一点时间。但并没有什么理论上的理由——我是说，好吧，因数分解可能不是NP难的，但你知道，我的意思是，假设证明了P不等于NP。那可能不会——那当然会非常惊人，但这并不——如果它证明了P等于NP，那将是完全——

Ankur Moitra
(00:43:08)
That would be very interesting.

> **译**：那将是非常有趣的。

Alex Kontorovich

> **译**：阿历克斯·孔托罗维奇（Alex Kontorovich）
(00:43:09)
That would be very interesting.

> **译**：那将是非常有趣的。

Lex Fridman
(00:43:10)
I’ll definitely ask about more broadly in the context of complexity theory, but presumably OpenAI or any other company would not drop that result carelessly.

> **译**：我肯定会从复杂度理论的宏观语境下进一步发问，但想必OpenAI或其他任何公司都不会漫不经心地抛出这样一个结果。

Alex Kontorovich

> **译**：阿历克斯·孔托罗维奇（Alex Kontorovich）
(00:43:22)
That’s the kind of thing that should go through, yeah, the government and-

> **译**：这种事情确实应该经过……是的，政府和——

Lex Fridman
(00:43:26)
Sometimes certain mathematical results quite obviously lead to dramatic impact on the world. Other results might take maybe months to digest, but that one would just, yeah, would affect the economic systems of entire nations, so.

> **译**：有时某些数学成果很明显会对世界产生巨大的影响。其他成果可能需要几个月的时间来消化，但那一个，是的，会影响整个国家的经济系统，所以。

Steven Brunton

> **译**：史蒂芬·布伦顿（Steven Brunton）
(00:43:44)
How many mathematicians does the NSA employ?

> **译**：美国国家安全局（NSA）雇用了多少数学家？

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇（Alex Kontorovich）
(00:43:48)
Thousands.

Steven Brunton

> **译**：史蒂芬·布伦顿（Steven Brunton）
(00:43:49)
Thousands, like something like this. I’ve always done this thought experiment, you know. What might they have that they just wouldn’t tell us about? And this was ten years ago, you know, that some evidence showed that collaborative teams of mathematicians could solve much, much harder problems than any one individual mathematician if they, like, broke it down in the right way. So I don’t know. Do you mind if I just revisit the-

> **译**：成千上万，差不多是这样。我一直在做这个思想实验，你知道的。他们可能有什么是我们不知道的？这是十年前的事了，你知道的，一些证据表明，如果数学家团队以正确的方式进行分解，他们合作解决的难题要比任何单个数学家难得多、多得多。所以我不知道。你介意我重新回到……

Steven Brunton

> **译**：史蒂芬·布伦顿（Steven Brunton）
(00:44:15)
… the balloon for a second? ‘Cause I actually like the semigroup analogy better than the convex hull, but I don’t think it’s as it should be interpreted as derogatory as it is even if it was just that these machines are interpolating human knowledge rather than extrapolating. Because even if there is this convex hull of ideas and things that could be pieced together from bits that humans have invented, we’re not doing that fast enough or, you know, there’s a lot of opaqueness, and it’s– this balloon is not see-through.

> **译**：……刚才那个气球的话题吗？因为我其实更喜欢半群类比，而不是凸包类比，但我不认为它应该被解读为带有贬义，即使它只是这些机器在内插人类知识而不是外推。因为即使存在这样一个思想和事物的凸包，可以从人类发明的小片段中拼凑出来，但我们做这件事的速度不够快，或者说，你知道的，有很多不透明的地方，而且——这个气球不是透明的。

Steven Brunton

> **译**：史蒂芬·布伦顿（Steven Brunton）
(00:44:51)
And so even if you can make this convex hull much more transparent, kind of like lift the fog, give mathematicians radar so they can see what’s, you know, over the horizon, that’s pretty incredible, and I don’t think we should be interpreting that as, you know, derogatory at all. I do think it is more extrapolatory than that, though.

> **译**：所以，即使你能让这个凸包更加透明，有点像驱散迷雾，给数学家雷达，让他们能看到地平线之外是什么，那也是相当了不起的，我不认为我们应该把它解释为……你知道的，有什么贬义。不过，我确实认为它比这更具外推性。

Lex Fridman
(00:45:11)
Yeah, we should say probably the size of the convex hull. We don’t know actually how big it is.

> **译**：是的，我们大概应该说的是凸包的大小。实际上我们并不知道它有多大。

Steven Brunton

> **译**：史蒂芬·布伦顿（Steven Brunton）
(00:45:18)
Well, that’s part of the point. We don’t know how big it is. We don’t know what’s next to each other. Like, there’s so much fog of what we know. Like, and that’s exciting to lift that.

> **译**：嗯，这就是部分原因。我们不知道它有多大。我们不知道什么紧挨着什么。比如，我们所知道的事物周围有那么多的迷雾。驱散这些迷雾令人兴奋。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇（Alex Kontorovich）
(00:45:29)
But human beings do make new definitions, you know, bring new concepts in, and that fundamentally feels different from combining existing ideas and, and repackaging them. That, that– When human beings do that, and they do that from time to time- … it really feels like, okay, there’s a new boundary point, and now what’s the convex hull of that, of what you could prove? So it’s like you can take the balloon, and there are ways to pull on it and-

> **译**：但人类确实会做出新的定义，你知道的，引入新的概念，这从根本上感觉不同于组合现有的想法并将其重新包装。那，那——当人类这样做时，而且他们不时会这样做——……真的感觉就像是，好吧，有了一个新的边界点，现在你所能证明的东西的凸包是什么？所以就像你可以拿着气球，有办法拉扯它，而且——

Steven Brunton

> **译**：史蒂芬·布伦顿（Steven Brunton）
(00:45:55)
And we know when it expands. Like somehow- … we have an intuition for when it’s getting bigger. Like, you can recognize that.

> **译**：而且我们知道它什么时候会膨胀。就像某种程度上——……我们对它什么时候变大有一种直觉。你可以识别出来。

Ankur Moitra
(00:46:00)
In many ways, the archetype of what the researcher looks like is gonna change because of this new technology too. You know, I’m always amazed that when you look back historically, how much very different fields of math really spawned from similar ideas. And a lot of those connections drove the development in the beginning, but over time, they become a bit more specialized. And I think certainly the way that we train graduate students, you know, we’ll need to make sure that they’re not just overspecialized in the same way. You know, I don’t know what the future of hiring will look like. I don’t know what the future of journals will look like. But I think people who think broadly about, you know, a bigger swath of mathematics will be in the best position to benefit from these technologies.

> **译**：在许多方面，研究人员的典型形象也将因为这项新技术而改变。你知道的，每当我回顾历史时，总是惊叹于截然不同的数学领域竟然能从如此相似的想法中萌生出来。最初，许多这样的联系推动了发展，但随着时间的推移，它们变得更加专业化了。而且我认为，我们培养研究生的方式肯定也需要确保他们不会以同样的方式过度专业化。你知道的，我不知道未来招聘会是什么样子。我不知道未来学术期刊会是什么样子。但我认为，那些对更大范围的数学进行广泛思考的人，将处于最有利的位置来受益于这些技术。

Ankur Moitra
(00:46:48)
You know, that would be my guess.

> **译**：你知道的，这只是我的猜测。

Lex Fridman
(00:46:50)
Can I ask a almost silly-sounding question? But so a large part for many decades of research has been the paper. If you were to guess in, in, in the years to come, how does that change how a human contributes their idea, maybe collaborate, how a team of humans contribute an idea into the public space?

> **译**：我能问一个听起来几乎有点傻的问题吗？几十年来，研究的一个重要部分一直是论文。如果你要猜测的话，在未来的岁月里，这会如何改变人类贡献其想法的方式、可能合作的方式，以及人类团队如何将想法贡献到公共空间中？

Steven Brunton

> **译**：史蒂芬·布伦顿（Steven Brunton）
(00:47:14)
So, I mean, I don’t know about in pure math, but in engineering and some of the applied sciences, we already have a pretty rapidly shifting view of what an academic contribution is. So if you write code in part of a larger infrastructure that is reusable, that, you know, supports larger projects, so think of LIGO or some of the big, you know, billion-dollar astronomy projects or, you know, cancer research projects that require hundreds of people and huge resources already, it’s not necessarily one 15-page PDF. You know, there’s lots of different pieces, code, data, reusable bits that can be fit into a larger framework.

> **译**：所以，我的意思是，我对纯数学不太了解，但在工程学和一些应用科学中，我们对什么是学术贡献的看法已经发生了相当迅速的转变。因此，如果你编写的代码是一个更大基础设施的一部分，这些代码是可重用的，能够支持更大的项目——想想LIGO（激光干涉引力波天文台）或者一些耗资数十亿美元的大型天文学项目，或者是需要数百人和巨大资源的癌症研究项目——它不一定是一篇15页的PDF。你知道的，有许多不同的碎片、代码、数据、可重用的部分，可以融入一个更大的框架中。

Steven Brunton

> **译**：史蒂芬·布伦顿（Steven Brunton）
(00:47:59)
And in my mind, that is kind of obviously even more relevant with AI, is having, you know, a little workable piece or widget or API or code base or data set that can be leveraged by the community or by AI is increasingly valuable even more than just, like, one result or one paper. And I don’t know how that looks in pure math.

> **译**：在我看来，对于人工智能来说，这显然更加相关，那就是拥有一个可以被社区或人工智能利用的小型可用部件、小工具、API、代码库或数据集，其价值越来越高，甚至超过了仅仅某一个结果或某一篇论文。我不知道这在纯数学中会是什么样子。

Lex Fridman
(00:48:23)
Can you comment on your view how everything’s changing? Even just observing the insane evolution of even arXiv, which is similar in some ways to what’s happening on GitHub, for example. A lot of people in the open source movement are really struggling to know what to do. Some are predicting the death of GitHub.

> **译**：你能评论一下你对一切如何改变的看法吗？甚至只是观察arXiv惊人的演变，这在某些方面类似于GitHub上正在发生的事情，例如。开源运动中的许多人都非常挣扎，不知道该怎么办。有些人甚至预言了GitHub的消亡。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇（Alex Kontorovich）
(00:48:42)
Why? Just ’cause there’s so much code being added to GitHub- … that it can’t sustain the growth?

> **译**：为什么？就因为GitHub上添加了太多代码……以至于无法维持这种增长吗？

Lex Fridman
(00:48:47)
So one of the things that makes the open source movement successful is there’s a kinda one or a few folks that really manage each repository, the human beings, and they are- psychologically and on many levels are becoming overwhelmed by the, all the pull requests. So it, it becomes impossible to manage and they get exhausted and there’s this whole feeling. The open source movement, maybe similar to the academic environment, requires the humans to be motivated. And if you get worn out by the just similar the, the ideas that Terry Tao mentioned, that you just quit. And so that’s a failure mode that you want to kind of avoid.

> **译**：所以，使开源运动成功的原因之一是，每个代码库都有大约一个或几个真正管理它的人类，而他们在心理上和许多层面上正被所有的拉取请求（pull request）压得喘不过气来。因此，这变得无法管理，他们筋疲力尽，并且产生了这种情绪。开源运动，可能类似于学术环境，需要人类保持积极性。如果你被陶哲轩（Terry Tao）提到的类似想法所折磨，你就会直接选择退出。所以这是一种你想要避免的失败模式。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇（Alex Kontorovich）
(00:49:28)
So journals were already in math under very, very severe strain from the number of things before AI, having nothing to do with AI, just there was, you know, more people producing more knowledge, sending it to journals, and journals had to referee it, and referees are exhausted and being asked to work really hard to understand these theorems and check them. The only thing worse than that system, I think, is not having that system.

> **译**：所以在数学领域，期刊在人工智能出现之前，就已经承受着来自大量投稿的非常非常严重的压力，这与人工智能无关，只是因为有更多的人在产生更多的知识，把它们发送给期刊，而期刊不得不进行同行评议，评议人员已经筋疲力尽，被要求付出巨大的努力来理解这些定理并进行检查。我认为，比这个系统更糟糕的唯一事情，就是没有这个系统。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇（Alex Kontorovich）
(00:49:53)
Because the way that, like, our mathematical epistemology, the way that we arrive at truth, is deliberately slow and careful and precise. Go back to Perelman’s solution of the Poincaré conjecture. He puts these papers on the arXiv, and then people around the world are, you know, shocked by this, and so they invite him to come give lectures. He comes to Stony Brook, he comes to NYU, he comes to Princeton.

> **译**：因为我们的数学认识论，我们得出真理的方式，是刻意缓慢、谨慎和精确的。回想一下佩雷尔曼对庞加莱猜想的解决。他把这些论文放到arXiv上，然后世界各地的人们都为此感到震惊，于是他们邀请他来做讲座。他来到了石溪分校，来到了纽约大学，来到了普林斯顿。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇（Alex Kontorovich）
(00:50:17)
He’s going all around the country and the world, and he’s giving three-hour long impromptu explanations of, of, you know, maybe an hour is him explaining what he’s doing, and the next two hours are people saying, “On page two hundred and forty-seven, Lemma four hundred and twelve, I don’t understand how you do this.” And then he goes to the board and gives them a half-hour lecture on how he does that. So the entire thing lives in his mind. He’s done the best he can to communicate it on paper, and then it’s up to us, the community, to go back through it very carefully, in a detailed and precise way and agree, yes, this is a real proof of the Poincaré conjecture. And that took years to do and a whole lot of human effort.

> **译**：他四处奔走于全国乃至世界各地，发表长达三个小时的即兴演讲。可能前一个小时是他在解释自己正在做的事情，接下来的两个小时则是大家在提问：“在第二百四十七页，第四百一十二条引理中，我不太明白你是怎么做到这一点的。”然后他就会走到黑板前，给大家做半个小时的讲座，解释他是如何做到的。所以整套东西全都存在他的脑海里。他尽了最大努力把它写在纸上，接下来就要靠我们整个学术界极其仔细、详尽、精确地重新通读，并一致同意：是的，这确实是对庞加莱猜想的真正证明。这花费了数年时间以及大量的人力。

Alex Kontorovich

> **译**：阿莱克斯·孔托罗维奇（Alex Kontorovich）
(00:51:02)
So coming up with a solution is only the first step in the process, and that process has to be deliberate, and it has to be community-driven. And so that’s what the journal system is trying to accomplish.

> **译**：因此，得出解决方案只是整个过程的第一步，而这个过程必须是审慎的、由社区驱动的。这正是期刊系统试图实现的目标。

Steven Brunton

> **译**：史蒂文·布伦顿（Steven Brunton）
(00:51:13)
So you make a really interesting point and it kinda highlights this traditional view of a pure mathematician as this, like, lone genius who you know, solves this singular problem and then goes explaining it to the world. In many other fields, we have moved past the point where we can’t individually advance, you know, circuit design or aircraft design or protein folding or any, you know, astronomy, and we have to work together in these billion-dollar collaborative projects. And again, I’m an engineer, so I’m thinking leadership is obviously the thing that a community needs when it’s having this kind of crisis of organization and individuality moving towards a more collective model.

> **译**：你提出了一个非常有趣的观点，它有点突显了传统观念中纯数学家的形象——像是一个孤独的天才，你知道的，独自解决一个单一问题，然后向全世界解释。在许多其他领域，我们早已超越了无法单枪匹马推进电路设计、飞机设计、蛋白质折叠或任何天文学研究的阶段，我们必须在这些价值数十亿美元的协作项目中共同努力。话说回来，我是一名工程师，所以我认为当一个社群在组织和个性上面临这种危机、并正朝著更集体的模式转变时，领导力显然是它所需要的东西。

Steven Brunton

> **译**：史蒂文·布伦顿（Steven Brunton）
(00:52:00)
And that’s interesting because I know so many mathematicians, and, like, by kind of organization, this is a very independent group of people who don’t like being told what to do, who don’t like being told what to study, who are very independent by their very nature. You know, we like solitude and working alone. That’s why we, you know, spend so much time doing it.

> **译**：这很有趣，因为我认识许多数学家，从某种组织形态来看，这是一群非常独立的人，他们不喜欢被人指挥该做什么，不喜欢被人告知该研究什么，凭其天性他们就极其独立。你知道的，我们喜欢孤独和独自工作。这就是为什么我们，你知道的，要花那么多时间独自钻研。

Ankur Moitra
(00:52:23)
I think that’s a really good point. I mean, it’s interesting just to see the differences in working styles, even between math and physics, you know, with things-

> **译**：我觉得这是一个非常好的观点。我的意思是，仅仅看到工作风格的差异就很有趣，甚至在数学和物理学之间，比如涉及……

Ankur Moitra
(00:52:31)
… like the Large Hadron Collider. So I mean, let me take a contrarian view for these things, which is you know, you should never let a good crisis go to waste. I agree the journals were overloaded, the conferences were overloaded. It always strikes me that we’re doing so much work, you know, to review these things, to handle all these things, and now we’re faced with the task that someone’s gotta review all these AI-generated papers. And some of them are important, but, you know, it’s really hard to get your community on board with doing that. I would really– You know, I don’t know what’s gonna happen, but I would really be in favor for finding new models, not to replace the old ones, but to relieve some of the pressures that have come about.

> **译**：……比如大型强子对撞机。所以我的意思是，让我对这些事情持一种相反的观点，那就是：永远不要浪费一场好危机。我同意期刊已经不堪重负，会议也已经不堪重负。我总是感到奇怪，我们为了评审这些东西、处理所有这些事情，付出了如此巨大的工作量，而现在我们面临着一项任务——有人必须评审所有这些人工智能生成的论文。其中有些论文很重要，但是，你知道的，要让你的社群真正参与进来做这件事真的很难。我真的很——你知道的，我不知道会发生什么，但我真的主张寻找新的模式，不是为了取代旧模式，而是为了缓解随之而来的一些压力。

Ankur Moitra
(00:53:13)
So, you know, I’d love to see models where, you know, maybe we take a more collaborative effort to verifying some of these AI proofs, right? So some of the OpenAI results that have dropped, you know, improvements on Fast Fourier Transform. You know, there’s been tweet streams with people improving the constant. I don’t really know what to make of that. You know, I’m not even on Twitter. You know, and it seems to me that we need to figure out other modes of working, you know, for organizing what are the state of all the improvements, but also how do we organize and tame these ideas?

> **译**：所以，你知道的，我很乐意看到这样的模式：也许我们采取更加协作的方式来验证其中一些人工智能的证明，对吧？比如OpenAI发布的一些成果，对快速傅里叶变换（FFT）的改进。你知道的，推特上曾出现过人们不断改进常数的讨论串。我其实不知道该如何看待这一点。你知道的，我甚至不上推特。你知道的，在我看来，我们需要摸索出其他的工作模式，不仅是为了梳理所有这些改进的现状，还要弄清楚我们该如何组织和驾驭这些思想？

Ankur Moitra
(00:53:49)
So it’s kind of striking that, you know, the way that we think about publications is you work hard on your draft, you post it on arXiv, and that’s your draft. You know, you might update and create a new version at some point or a third version, but the draft belongs to you. It’s not really up to the community to add notes. “Hey, I think you can do this argument differently. Hey, I think this is simplified this way.” But maybe there are some kinds of things that we need other models for, you know, allowing crowdsourcing for our understanding to evolve. I’d be all for that. You know, the other thing is I love giving research talks.

> **译**：所以这挺引人注目的：你知道，我们对待出版物的看法是，你努力写好初稿，把它贴在arXiv上，这就是你的初稿。你知道的，你可能会在某个时候更新并创建新版本或第三版，但初稿归你所有。社区其实并不负责去添加批注：“嘿，我觉得你这部分论证可以用不同的方式来做。”“嘿，我觉得这里可以这样简化。”但也许有些事情我们需要其他模式，你知道的，允许通过众包来促进我们的理解不断演进。我完全支持这一点。你知道的，另一件事是，我很喜欢做学术演讲。

Ankur Moitra
(00:54:26)
You know, one of my favorite parts about giving research talks is you can take all of the messy complexities of the paper, the things where you just knew you had to dot the I’s and cross the T’s, but that wasn’t really what excited you. There was some key idea, and there was some special case that really illustrated why that idea was powerful.

> **译**：你知道的，做学术演讲时我最喜欢的部分之一就是，你可以抛开论文中所有杂乱无章的复杂细节——那些你明知必须一丝不苟完成、但其实并不能真正让你兴奋的部分。其中总有一些核心思想，以及一些能够真正说明为什么这个思想威力巨大的特殊案例。

Ankur Moitra
(00:54:45)
And that’s the part you really want to explain to people, because when asked, someone asks me about Lemma 57, I don’t even remember it, right? And maybe, you know, this idea that a paper is just this monolithic thing designed to be, you know, written down and completely formalized. Well, now we can trust Lean formalizations to some extent for some of the technical building blocks, and that can allow us to rework the way that we do the writing in the first place, so we can put more of the emphasis on the work on, you know, the promulgation of those ideas.

> **译**：而这才是你真正想要向人们解释的部分，因为当有人问我关于第57条引理的问题时，我甚至都不记得它了，对吧？也许，你知道的，那种认为论文只是一件旨在被写下来并完全形式化的庞然大物的观点可以改变了。嗯，现在我们可以在一定程度上信任Lean形式化系统来处理其中一些技术基石，这就能让我们重构最初的写作方式，从而把更多的工作重点放在那些思想的传播上。

Alex Kontorovich

> **译**：阿莱克斯·孔托罗维奇（Alex Kontorovich）
(00:55:20)
The Mathlib model is exactly what you were describing, where instead of a paper, you have a PR, you have a pull request. The maintainers and the reviewers will go through the pull request. They’ll make suggestions here and there. I mean, the referees make suggestions, you can improve this and that, but it’s not a public process in a journal. In a GitHub open workplace, you can see exactly who contributed what idea that simplified an argument or you’re, you know, you’re reusing this… You’re reinventing this idea that already exists in this part of the library. You should just quote that and refactor this part, whatever. So and Mathlib working formally allows one for the first time.

> **译**：Mathlib（数学库）的模式正是你刚才所描述的那样：取而代之的不是一篇论文，而是一个PR，也就是拉取请求（pull request）。维护者和审阅者会浏览这个拉取请求。他们会在这里和那里提出建议。我的意思是，传统的同行评审员也会提建议，你可以改进这儿和那儿，但这在期刊中并不是一个公开的过程。而在一个GitHub的开放工作空间中，你可以清楚地看到是谁贡献了哪种想法，从而简化了一个论证，或者你知道的，你正在重复使用这个……你在重新发明这个库中已经存在的想法。你应该直接引用那个并重构这一部分，诸如此类。因此，Mathlib以形式化的方式运作，让这一切破天荒地成为了可能。

Alex Kontorovich

> **译**：阿莱克斯·孔托罗维奇（Alex Kontorovich）
(00:55:58)
Like, one of the problems with mathematics is that we don’t have a, a perfectly well-written specification to our theorems, our technical lemmas. There’s– If you open up a random page in a random math book and read a lemma, there’s so much context- … that the author– ’cause it’s so annoying to write something that fills in every bit of context. So we just assume you’ve read the previous sixty pages. Now I can just tell you what the next step is in that lemma. But then when you try to– That means you can’t just take it off the shelf the way you can a part, a physical part when you’re building a rocket.

> **译**：数学面临的问题之一，就是我们对于定理和技术引理没有一个编写得完美无瑕的规范。这里有——如果你随便翻开一本数学书的某一页去读一条引理，里面包含了如此之多的上下文……以至于作者——因为写下填补每一个上下文细节的内容实在太烦人了。所以我们默认你已经读过前六十页了。现在我可以直接告诉你该引理中的下一步是什么。但当你尝试去——这意味着你无法像造火箭时拿现成的物理零件那样，直接把现成的数学成果拿来就用。

Alex Kontorovich

> **译**：阿莱克斯·孔托罗维奇（Alex Kontorovich）
(00:56:33)
And so if all of mathematics is done in the future formally, then the specifications are built into the object. You know you’re not using it in the wrong way, ’cause you can’t use it in the wrong way ’cause Lean won’t let you, and that is the sort of crowdsourced version of mathematics. And that was the dream of Mathlib- … when it was started ten years ago, was to run mathematics more like a science.

> **译**：因此，如果未来的所有数学研究都是以形式化方式完成的，那么规范就会内嵌在对象之中。你知道你不会以错误的方式使用它，因为你根本无法以错误的方式使用它，因为Lean不允许你这么做。这就是众包版本的数学。这正是Mathlib在十年前刚启动时的梦想——让数学的运作更像一门科学。

Lex Fridman
(00:56:57)
As a quick aside, can you mention what Mathlib is and Lean, just ’cause we mentioned it a few times for folks?

> **译**：顺便问一下，能向大家简单解释一下什么是Mathlib和Lean吗？因为我们刚才已经提到好几次了。

Alex Kontorovich

> **译**：阿莱克斯·孔托罗维奇（Alex Kontorovich）
(00:57:04)
Sure. So mathematics is, in the ideal, a formal process starting with an axiomatized system and then logical rules of inference from there. So if people think of I don’t know, do people still learn Euclid’s geometry in high school or something? That’s supposed to be the kind of model for kids to start seeing proofs for the first time and seeing an axiomatic structure.

> **译**：没问题。从理想状态来看，数学是一个形式化的过程，它始于一个公理化系统，并从那里推导出逻辑推理规则。如果人们还记得的话——我不知道，现在高中生还在学欧几里得几何之类的吗？那本该是孩子们第一次接触证明、了解公理化结构的某种典范模型。

Alex Kontorovich

> **译**：阿莱克斯·孔托罗维奇（Alex Kontorovich）
(00:57:27)
And you can take that idea and write it in software and say, “Here are the actual axioms of mathematics. Here are the rules of logical inference.” And Lean, there’s a long history of this kind of software. It’s called interactive theorem provers, where you’re writing line by line in a proof, and the computer says, “Yes, this line does follow by logical inference from the goal state on the previous line.” So Lean is software that allows you to check all kinds of things. It can check the specifications of your code align with what you are trying to define. That’s what it was invented for was bug-free code.

> **译**：你可以把这个想法用软件写出来，然后说：“这就是数学的实际公理。这就是逻辑推理的规则。”而 Lean，这种软件有着悠久的历史。它被称为交互式定理证明器，你在证明中逐行编写，计算机就会说：“是的，这一行确实是通过上一行的目标状态按逻辑推理得出的。”所以 Lean 是一种允许你检查各种事情的软件。它能够检查你的代码规范是否与你试图定义的内容一致。它最初被发明出来就是为了实现无 bug 的代码。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(00:58:02)
And hopefully, in the future, we will have bug-free code because AI systems are really good at finding bugs in code written by humans, so that’s– it’s becoming ever more important for that application. But another application is to check mathematical results-

> **译**：希望在未来，我们能拥有真正无 bug 的代码，因为 AI 系统非常擅长找出人类编写代码中的 bug，所以——这对该应用变得越来越重要。但另一个应用是检查数学结果——

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(00:58:18)
… and allow you to write a mathematical result in a very formal way. And so now Lean itself is just the hardware that checks the logical steps. You do not want to start every math project by defining what the natural numbers are, using zero and the successor, you know, the Peano axioms of the natural numbers. So it’s nice to have a large general library that’s extremely well maintained, extremely well organized, and so on. And that’s what Mathlib is. Mathlib is the Lean library for formalizing mathematics in the Lean ecosystem. And again, Lean is just one interactive theorem prover. There are lots of others. It’s the one that so far has been winning the math wars, if there are any math wars. It’s a competition of two people or something.

> **译**：……并允许你以一种非常形式化的方式写出数学结果。因此，现在 Lean 本身只是检查逻辑步骤的硬件。你肯定不想在开始每个数学项目时，都去定义什么是自然数，即使用零和后继数——你知道的，就是自然数的皮亚诺公理。所以，拥有一个维护极好、组织极其严密的大型通用库是非常棒的。这就是 Mathlib。Mathlib 是 Lean 生态系统中用于形式化数学的 Lean 库。再说一次，Lean 只是众多交互式定理证明器中的一个，还有很多其他的。到目前为止，如果真有什么数学大战的话，它是赢得这场数学大战的那一个。这就像是两个人之间的竞争什么的。

Lex Fridman
(00:59:03)
And it’s the technology used in part to show that the OpenAI release of all the different proofs, that the proofs are correct.

> **译**：这也是部分被用于证明 OpenAI 发布的各种证明是正确的技术。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(00:59:13)
That’s right. It has become now standard to because autoformalization has gotten to the point where AI systems can not only prove a theorem in natural language. You can’t trust their natural language proofs. These are stochastic processes. And so the fact that they’re saying things doesn’t mean that they necessarily have a model of mathematics in their heads, whatever that means, the same way that we do. But that’s okay ’cause they’ll write a Lean code that builds on top of Mathlib, builds on top of the Prime Number Theorem Pro– Plus project or whatever, and checks that it has indeed solved this problem down to the axioms.

> **译**：没错。现在这已经成为标准，因为自动形式化已经发展到这样一个地步：AI 系统不仅能用自然语言证明定理。你不能信任它们的自然语言证明，这些都是随机过程。因此，它们在说某些话，并不意味着它们的脑海中必然有一个像我们那样对数学的理解模型（无论那意味着什么）。但没关系，因为它们会编写建立在 Mathlib 之上、建立在素数定理证明项目或诸如此类的项目之上的 Lean 代码，并检查它是否确实将这个问题解决了并落实到了公理层面。

Lex Fridman
(00:59:50)
So this is where I’ll just take the tangent, and the thought experiment may be a bit philosophical at this moment, but what if you have that black box that gives you proofs that you can’t understand? Let’s say the more interesting case where, not because it’s so big, but because the ideas just don’t make sense to you, to any of the world expert mathematicians in that field. What do you do with that?

> **译**：所以，在这里我要扯远一点，这个思想实验此刻可能有点哲学化：如果你拥有那个能给你提供你无法理解的证明的黑盒，会怎么样？假设一个更有趣的情况：不是因为它太庞大，而是因为这些想法对你、对该领域的任何世界顶尖数学家来说根本讲不通。你该如何处理这种情况？

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(01:00:13)
So the only way, sort of almost by definition, because the logical rules of inference are written down, and there’s only a few of them. There’s a handful of them. The axioms, there’s a handful of them. So the only way that you have mathematics that’s not understandable is scale.

> **译**：所以，几乎可以说是按定义来说，唯一的途径——因为逻辑推理规则已被写下，而且只有少数几条。它们屈指可数。公理也屈指可数。因此，拥有无法理解的数学的唯一方式就是规模。

Ankur Moitra
(01:00:30)
Let me add a contrarian take.

> **译**：让我补充一个唱反调的看法。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(01:00:31)
Yeah, please.

Ankur Moitra
(01:00:31)
So one of the things I also wonder is what would unformalizing math look like? You know certainly formalization helps tremendously that we have confidence that the results are correct. But much of the way that we understand the results ourselves is really at some unformalized level. You know, what is an interesting special case? What, you know, where does this come from, you know, this technique you’re using, right? And, you know, maybe that’s what that world would look like. If we have these black boxes, we would try to tease apart and figure out how to ask them easier questions to develop some kind of system of understanding of how they actually got to the answer.

> **译**：所以我禁不住想的另一件事是，将数学“非形式化”（unformalize）会是什么样子？你知道，形式化当然有极大的帮助，让我们对结果的正确性充满信心。但我们自己理解结果的很大一部分方式，实际上是在某种非形式化的层面。你知道，什么是有趣的特例？你知道，你用的这个技术是从哪里来的，对吧？而且，也许那个世界就是这个样子的。如果我们拥有这些黑盒，我们会试图剥离并弄清楚如何向它们提出更简单的问题，从而建立某种理解系统，去弄懂它们究竟是如何得到答案的。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(01:01:11)
Yeah, so there are really two different things that we conflate when we write a paper. One is the engineering of the proof, and the other is the communication of that to someone else, and they’re almost at odds with one another. I had this experience– So I taught real analysis last fall, and you open up any real analysis textbook, and this was my experience when I took real analysis. The first couple of lectures are what are the real numbers? You know, we have to define them or construct them as Cauchy– equivalence classes of Cauchy sequences of rationals, whatever the hell all that means.

> **译**：是的，当我们写论文时，实际上混淆了两种不同的东西。一个是证明的工程实现，另一个是将证明传达给其他人，而这两者几乎是水火不相容的。我有过这样的经历——去年秋天我教实分析，你翻开任何一本实分析教材，这正是我当年学实分析时的经历。前几节课讲的都是什么是实数？你知道的，我们必须将它们定义或构造为柯西列的等价类、有理数的柯西序列，管他这些乱七八糟的到底是什么意思。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(01:01:38)
It takes, like, two weeks for a first semester course in real analysis to get there, and then we have the real number line, and now we can start doing calculus, you know, with formal epsilon and delta definitions, yada yada. And it always struck me as bizarre that we do this because before the class, I knew what the real numbers were. It’s this number line, and then we spend these two weeks talking about Cauchy sequences of rationals, and then on week three, they’re a number line again. What the hell was the purpose of that? And so it’s because the way things are written or had been written were very engineering. You need to construct the real numbers before you go start using them.

> **译**：第一学期的实分析课程大约需要花两周时间才能讲到那一步，然后我们才有了实数轴，现在我们终于可以开始学习微积分了，你知道的，用正式的 epsilon 和 delta 定义，等等等等。我一直觉得我们这样做很奇怪，因为在上这门课之前，我就知道什么是实数了。它就是这条数轴，然后我们花了整整两周时间讨论有理数的柯西序列，到了第三周，它们又变回了一条数轴。这到底有什么意义？所以这是因为事情的编写方式或以往的编写方式非常工程化。你需要在开始使用实数之前先构造实数。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(01:02:15)
But the real numbers, human beings used the real numbers long before we understood that they needed to be constructed formally. So what I did in my class is I jumped straight into epsilon delta calculus. We did, you know, six weeks of calculations until we got to a point where, wait a second, you know, if here’s a theorem, it’s true in the real numbers. There’s some convergence, something called Bolzano-Weierstrass theorem. You have a sequence of real numbers that are jumping around, but in a fixed range. There has to be some subsequence that converges to a real number. Well, that’s not true in the rationals. Why is it true in the reals? What are the reals? So you don’t start asking that question until you hit a problem that needs to be solved.

> **译**：但实数嘛，人类在使用实数很久之后，才理解它们需要被形式化构造。所以我在课堂上做的是，直接跳进了 epsilon-delta 微积分。我们做了，你知道的，六周的计算，直到我们遇到了这样一个时刻：等一下，如果这里有一个定理，它在实数中成立。存在某种收敛性，也就是所谓的波尔查诺-魏尔斯特拉斯定理（Bolzano-Weierstrass theorem）。你有一组上下跳跃但处于固定范围内的实数序列。必然存在某个子序列收敛到一个实数。嗯，这在有理数中是不成立的。为什么在实数中成立？什么是实数？所以，直到你遇到需要解决的问题时，你才会开始问这个问题。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(01:02:55)
So the way I taught the course was sort of backwards from how it needs to be taught if it’s an engineering project, ’cause you can’t just start talking about the real numbers until you’ve constructed them, until you know what they are. Well, that’s correct if what you’re doing is building up the theory. But if you’re telling a story, then you absolutely can just start with the real numbers. You have an intuition for what that is, and until your intuition breaks, you don’t need the resolution of how you actually construct them.

> **译**：所以我教这门课的方式，如果把它当成一个工程项目来看的话，可以说是跟正常教学顺序颠倒了，因为在你构造它们、在你了解它们是什么之前，你不能直接开始谈论实数。好吧，如果你在做的是建立理论，那这是对的。但如果你在讲一个故事，那你绝对可以直接从实数开始。你对它是什么有一种直觉，在你的直觉失效之前，你不需要去解决你究竟是如何构造它们的这个问题。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(01:03:19)
So I think the way that we write papers in the future is gonna be very different, where we spend a lot more time just talking about the story of what have I learned in this process, what are the interesting– Here’s, you do the standard thing here, here, and here, but then here, you’re sort of stuck, and where do you go? And here’s an idea for why you go left and not right and not up and down or whatever. And there’s a Lean formalization that accompanies this story that lets you know that the engineering actually works out. ‘Cause you can’t just tell stories.

> **译**：所以我认为我们未来写论文的方式会非常不同，我们将花更多的时间单纯地讲述这个过程中的故事：我在这个过程中学到了什么，有哪些有趣的地方——这里，你在某处、某处和某处做常规的事情，但到了这里，你有点卡住了，接下来该去哪里？这里有一个想法，解释了你为什么往左走而不是往右走，也不是上下走或其他方向。并且这个故事伴随着一个 Lean 形式化验证，让你知道工程上的实现确实行得通。因为你不能光讲故事。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(01:03:47)
If you just tell stories, you know, math is not it’s not music where you can tell a beautiful story, and it’s okay that you have parallel fifths moving somewhere, and, you know, you’ve broken some rule, but Bach does it all the time, so.

> **译**：如果你只讲故事，你知道的，数学它不是音乐——在音乐里你可以讲一个动人的故事，中间有些平行五度也没关系，你知道的，你打破了某种规则，但巴赫经常这么做，所以……

Ankur Moitra
(01:03:58)
So I think that’s a very important point, just to sort of emphasize the point that Alex is making. You know, there’s this view of mathematics which I don’t believe in, where it’s just this rising tide of theorems. You know, how can AI be bad? It’s contributing to this rising tide. But, you know, really, mathematics is not just about the number of theorems we have, far from it. It’s also about that story of fighting with problems, because when you fight with a good problem, it fights back at you, and you learn something about it. It’s really about the system of beliefs and abstractions you come up with en route to, you know, when you’re fighting this problem, you discover some more general meaning that applies more broadly.

> **译**：所以我觉得这是一个非常重要的观点，正好可以强调一下 Alex 提出的看法。你知道，有一种关于数学的观点我是不赞同的——即认为数学只是源源不断涌现的定理。你可能会想，AI 怎么会不好呢？它正在为这个不断上涨的浪潮添砖加瓦。但实际上，数学并不仅仅关乎我们拥有多少个定理，远非如此。它还关乎与难题搏斗的故事，因为当你同一个好问题搏斗时，它也会向你反击，而你会在过程中对它有所领悟。数学真正关乎的是你在与这个问题搏斗的过程中所建立起来的信念和抽象体系，你会发现一些更广泛、适用于更普遍情况的深层意义。

Ankur Moitra
(01:04:39)
And I think it’s a great opportunity to sort of disabuse ourselves of this idea that we’re just you know, axiomatizing things until we get to the next theorem. You know, telling that story of how we actually got to these problems, what the parallels are to other problems, is now, at this pivotal moment, more important than it ever has been.

> **译**：我认为这也是一个绝佳的机会，让我们彻底抛弃那种“我们只是在不断公理化事物，直到得出下一个定理”的想法。讲述我们究竟是如何攻克这些问题的、与其他问题之间存在哪些相似之处的故事，在当下这个关键时刻，比以往任何时候都更加重要。

Alex Kontorovich

> **译**：Alex Kontorovich
(01:04:59)
Yeah, so to get all the way back to your question about, you know, is it a matter of scale, well yes, it’s just a matter of scale, but exactly to Ankur’s point, the way that we think about mathematics is about stories, and it might be that we don’t understand the story of this. You can follow a proof line by line and not understand what’s really going on. You might say, and you just ask some other LLM to explain to you the story if it can come up with such an explanation. But that’s what we want. We want stories. We want understanding.

> **译**：是的，所以为了绕回你刚才关于“这是否仅仅是个规模问题”的问题——嗯，是的，这确实是个规模问题，但正如 Ankur 刚才所说，我们思考数学的方式是关于故事的，而我们可能并不理解这里的“故事”。你可以逐行看懂一个证明，但却不理解其中真正发生了什么。你也许会说，你可以让别的某个 LLM 来向你解释这个故事，如果它能想出这样一种解释的话。但这就是我们想要的。我们想要的是故事，我们想要的是理解。

Lex Fridman
(01:05:30)
When you fight with a problem, it fights back. I think there’s a deep truth to that about all the great pursuits that humanity has taken on. And on that topic, I would like to talk to you about some of the greatest fights of all time with some of the hardest problems in mathematics that have fallen. But first, we’ll have to break if it’s okay.

> **译**：当你与一个难题搏斗时，它也会回击。我认为关于人类承担的所有伟大追求，这其中蕴含着一个深刻的真理。说到这个话题，我想和你谈谈历史上与数学中被攻克的那些最难问题进行的一些最伟大的搏斗。但首先，如果可以的话，我们得先休息一下。

Ankur Moitra
(01:05:55)
Sure.

## Riemann hypothesis

<figure>
  <img src="assets/studio-1.jpg" alt="Lex Fridman Podcast #503 · 访谈中段现场画面（Steven Brunton / Alex Kontorovich / Ankur Moitra）">
  <figcaption>现场实景：<strong>Lex Fridman Podcast #503 · 访谈中段现场画面（Steven Brunton / Alex Kontorovich / Ankur Moitra）</strong></figcaption>
</figure>

Lex Fridman
(01:05:56)
So Alex, you’re a number theorist. Maybe it’s fair to say the central problem in your field is the Riemann hypothesis, and you showed a lot of excitement on the aforementioned Twitter/X about the quasi-RH, the quasi-Riemann hypothesis proof. Can you explain that? Can you explain what the Riemann hypothesis is, and can you explain the nature of your excitement about it?

> **译**：所以 Alex，你是一位数论学家。也许可以说你所处领域的核心问题就是黎曼猜想，你在前面提到的 Twitter/X 上对准黎曼猜想（quasi-RH）的证明表现出了极大的兴奋。你能解释一下吗？你能解释一下什么是黎曼猜想，以及你对此感到兴奋的原因吗？

Alex Kontorovich

> **译**：Alex Kontorovich
(01:06:25)
Sure. There’s sort of a, a one-minute version of the Riemann hypothesis- … or a five-minute version or a thirty-hour version. I don’t know how far you wanna go.

> **译**：当然。关于黎曼猜想，有点类似于一分钟版本的解释……或者五分钟版本，或者三十小时版本。我不知道你想了解多深。

Lex Fridman
(01:06:34)
Let’s start pulling at that string.

> **译**：那我们就从这个线头开始抽丝剥茧吧。

Alex Kontorovich

> **译**：Alex Kontorovich
(01:06:36)
So we know what the prime numbers are. People are interested in the distribution of the prime numbers, and what Riemann discovered is that there’s a function, this is totally crazy, that there’s a function that takes complex numbers as inputs and has complex numbers as outputs, and that function governs the behavior of the prime numbers. It’s called the Riemann zeta function, and by the zeros of the zeta function, we mean complex inputs where the output is the number zero in the complex plane, so the origin in the complex plane. And the question is, where do these, where are these complex zeros? What inputs, what complex number inputs give you a complex number output of zero when you apply this zeta function? Why in the world should that– What, complex numbers?

> **译**：所以我们都知道什么是素数。人们对素数的分布很感兴趣，而黎曼发现了一个极其疯狂的函数：这个函数以复数作为输入，输出也是复数，而这个函数掌控着素数的行为。它被称为黎曼 zeta 函数。我们所说的 zeta 函数的零点，是指那些输入为复数、且在复平面上的输出结果为数字零（即复平面的原点）的输入值。问题是，这些复数零点在哪里？当你应用这个 zeta 函数时，什么样的复数输入能得到零这个复数输出？这到底是怎么回事——什么，复数？

Alex Kontorovich

> **译**：Alex Kontorovich
(01:07:21)
Are you– What are you talking about? We have these discrete numbers that aren’t divisible by anything else sitting in the natural numbers on the number line, and now you wanna talk about functions from a complex space to a complex space. That was the great breakthrough. The great breakthrough was to figure out how to do signal processing on the prime numbers. If you think about, you know, the reason people can hear your podcast is that my voice box is producing pressure waves of sound. That’s the natural space. Then that goes into the microphone. The microphone analyzes it, does the Fourier analysis on it, converts it into amplitudes and frequencies, and it’s just a bunch of numbers, stores those numbers or sends those numbers, whatever.

> **译**：你在说什么？我们有这些离散的数字，它们坐落在数轴上的自然数中，不能被任何其他数整除，而现在你想谈论从复空间到复空间的函数。这就是伟大的突破。伟大的突破在于弄清楚了如何对素数进行信号 processing（信号处理）。如果你仔细想想，你知道，人们能听到你的播客是因为我的声带正在产生声音的压力波。那是自然空间。然后声音进入麦克风，麦克风对其进行分析，进行傅里叶分析，将其转换为振幅和频率，最后变成一堆数字，存储或发送这些数字，诸如此类。

Alex Kontorovich

> **译**：Alex Kontorovich
(01:08:06)
The speaker then takes those numbers and reconstructs back out what sounds to people like my voice. The same thing is going on– That’s what the zeta function does for the prime numbers. It takes the prime numbers, you can think of the prime numbers as particles of air molecules wiggling around and it does a signal processing analysis on it that can recover the same prime numbers back. And the frequencies and the amplitudes correspond to the zeros of the zeta function. The zeta function has that information in it. And the Riemann hypothesis, so the amplitudes of all of these, you can call them Riemann waves, and the superposition of those waves recovers the distribution of the primes. And all of those amplitudes are supposed to be exactly the same.

> **译**：然后扬声器接收这些数字并重新组合，还原出人们听起来像我的声音。同样的事情正在发生——这就是 zeta 函数对素数所做的事情。它将素数（你可以把素数想象成四处晃动的小空气分子微粒）拿来，对其进行信号处理分析，从而能够重新恢复出同样的素数。而那些频率和振幅恰好对应于 zeta 函数的零点。zeta 函数中就蕴含着这些信息。黎曼猜想所指的，就是所有这些波的振幅——你可以称它们为黎曼波，这些波的叠加恢复出了素数的分布。而所有这些振幅理应是完全相同的。

Alex Kontorovich

> **译**：Alex Kontorovich
(01:08:57)
Like, the orchestra that plays the music of the prime numbers has every single instrument sounding at exactly the same amplitude. That’s what the Riemann hypothesis predicts.

> **译**：就像演奏素数之歌的交响乐团中，每一个乐器的发声振幅都完全一致。这就是黎曼猜想所预测的。

Lex Fridman
(01:09:09)
So can you– Actually we know what the prime numbers are, but maybe going into the space of philosophy and the romantic notions of aesthetics, why are they so interesting and important and central and beautiful at the core of mathematics? And connected to why the Riemann hypothesis is exciting is why is it so difficult to figure out if and what the pattern is in the prime numbers?

> **译**：所以你能——实际上我们都知道什么是素数，但也许从哲学领域和对美学的浪漫观念出发，为什么它们在数学核心中如此有趣、重要、中心且美丽？与为什么黎曼猜想令人兴奋相联系的是，为什么弄清楚素数中是否存在规律以及规律是什么会如此困难？

Alex Kontorovich

> **译**：Alex Kontorovich
(01:09:37)
Let me start with your second question first. Why something is difficult, I only know how to answer once I know what the answer is.

> **译**：让我先回答你的第二个问题。为什么某件事很难，只有在我知道了答案之后，我才知道该怎么回答。

Lex Fridman
(01:09:45)
Once it’s made simple.

> **译**：一旦它被简化了。

Alex Kontorovich

> **译**：Alex Kontorovich
(01:09:45)
Right? Maybe it’s not difficult. Maybe it’s not as difficult as we thought it was. I did not think I would see a proof of the quasi-Riemann hypothesis in my lifetime. So the fact that I saw it on Tuesday was extraordinarily shocking.

> **译**：对吧？也许它并不难。也许它并没有我们想象的那么难。我没想到在我的有生之年能看到准黎曼猜想的证明。所以当我在周二看到它时，那种震惊是无以复加的。

Lex Fridman
(01:09:59)
What did you do the moment you saw it, like, in 30 seconds after? Like, what was your– Do you remember, like, what-

> **译**：你刚看到的那一刻，比如在接下来的 30 秒里，你做了什么？比如你的——你还记得当时是怎样的吗？

Alex Kontorovich

> **译**：Alex Kontorovich
(01:10:07)
Yeah, I know where I w– I remember where I was- … the second I saw the drop. So we were at this National Museum of Mathematics Gala- … in New York City. And so I had, you know, a whiskey in one hand, and I kept refreshing. I was talking to people, socializing, but I also kept refreshing ’cause I knew it was dropping around six o’clock Eastern Time.

> **译**：是的，我知道我在哪儿——我记得当它发布的那一秒我在哪里。当时我们在纽约市的国家数学博物馆晚宴上。所以，你知道，我一手拿着威士忌，一边不停地刷新网页。我当时在跟别人聊天、社交，但我也不停地刷新，因为我知道它会在东部时间六点左右发布。

Alex Kontorovich

> **译**：Alex Kontorovich
(01:10:27)
And then the drop hit and, in fact, I was talking to, there was a Quanta reporter there and we were just chatting, “Oh, yeah, they’re gonna drop these, you know, 300, 400,” we didn’t know how many, 700 it turns out problems. And I was like, “Oh, wow, that’s really cool. It dropped.” So I’m looking at my phone, and, like, the second thing I see is quasi-RH. And I’m like, “What do you mean, quasi-RH? You don’t mean, like… For, for what?” And then I look, and it’s the zeta function, and it’s all Dirichlet functions, so they’ve solved no zero, zeros. And I’m like, that can’t, that can’t be what’s in this drop. That just– I could not compute- … in that moment what I was seeing.

> **译**：然后发布了，事实上，我当时正在跟一个《量子》杂志（Quanta）的记者聊天，我们就在闲聊，“哦，对，他们要发布这些，你知道，300、400 个”——我们不知道有多少，结果证明是 700 个问题。然后我就说：“哦，哇，太酷了。发布了。”于是我看着手机，我看到的第二件事就是“准黎曼猜想”（quasi-RH）。我就想：“什么意思，准黎曼猜想？你不是指……为了，为了什么？”然后我定睛一看，原来是 zeta 函数，全都是狄利克雷函数（Dirichlet functions），所以他们解决了无零点问题。我就想，这不可能，这不可能是这次发布的内容。在那一瞬间，我的大脑简直无法运算——我到底看到了什么。

Lex Fridman
(01:11:11)
That speed of progress in that little time, yeah.

> **译**：在那么短的时间内进展速度竟然这么快，是的。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(01:11:14)
It’s just, it was so far outside my model of what was possible. And this is– It’s been a month of things happening way outside of my model of what was possible. The Fermat’s Last Theorem formalization, I was sure we were three years away, at least, from being able to do something like that.

> **译**：这简直太超乎我对可能性的认知模型了。而且这——过去一个月里发生的事情，全都在我的可能性认知模型之外。费马大定理的形式化，我当时确信我们至少还要三年才能做到这种程度。

Lex Fridman
(01:11:33)
So, maybe you can elaborate on that. It was in Lean, it was formalized as… How big was the Fermat’s Last Theorem in Lean?

> **译**：所以，也许你能详细讲讲。它是用 Lean 编写的，形式化为……费马大定理在 Lean 中有多大？

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇（Alex Kontorovich）
(01:11:41)
Like, 13 million lines.

> **译**：大概 1300 万行。

Lex Fridman
(01:11:42)
13 million lines.

> **译**：1300 万行。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇（Alex Kontorovich）
(01:11:43)
So I just– Two days before, I gave a colloquium in the Princeton Math Department where I explained in painstaking detail what Lean is, what Mathlib is, but also that AI systems today, you know, there’s this Mathlib library where everything is kind of perfectly done, exactly the right levels of generality, enough– There’s no– There’s not supposed to be any code that’s reusing code that’s reproving theorems somewhere else. Everything is the most general, the most abstract, and what AI systems are capable of doing is building, like, one or two layers on top of that. But they’re, what they’re doing is jerry-rigging.

> **译**：所以我刚才——就在两天前，我在普林斯顿数学系作了一场学术报告，极其详尽地解释了什么是 Lean，什么是 Mathlib，同时也指出今天的 AI 系统，你知道的，有一个叫 Mathlib 的库，里面的东西都做得非常完美，具备恰到好处的泛化级别，足够——按理说不应该有任何代码是在重复利用其他地方重新证明定理的代码。所有东西都是最通用、最抽象的，而 AI 系统能够做的事情，是在那基础之上构建一两层。但它们所做的事情，其实是凑合对付（jerry-rigging）。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇（Alex Kontorovich）
(01:12:15)
They have not been trained yet, I’m not saying they can’t do it, but they’re not good at it right now, at what I call canonization, which is taking kind of sloppy code, refactoring it, figuring out exactly where in the library it belongs, what’s the canonical version of this statement, of this lemma, and then everything, every proof should just be a combination of you apply this lemma from over here, you apply that lemma from over there, put all these things together, there’s your theorem. And then it’s really clean, it’s really beautiful, very elegant. That’s what Mathlib is going for. And what I said in my colloquium is, where we are today is that you can get entire textbooks formalized as long as they’re in the Mathlib halo.

> **译**：它们还没有接受过训练——我不是说它们做不到，但它们现在还不擅长我所说的“规范化（canonization）”，也就是接收那种杂乱的代码、进行重构，弄清楚它在库里的确切归属，找出这个陈述、这个引理的规范版本，然后一切——每一个证明都应该只是应用来自这里的这个引理、应用来自那里的那个引理的组合，把所有这些东西拼在一起，你的定理就出来了。然后它就会非常干净、非常漂亮、非常优雅。这就是 Mathlib 的追求。我在学术报告中提到的是，我们目前的现状是，只要这些教科书在 Mathlib 的光环（halo）之内，你就可以将整本教科书形式化。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇（Alex Kontorovich）
(01:12:54)
As long as they’re, like, one, maybe two steps removed from things that have already been done in Mathlib. But when you start, and this had been my practice, my experience had been, when you start asking it to do things that are, you know, three or four steps removed from the library, the way that it came up with a definition of this object and the way that it came up with some other definition of the same object, ’cause it was doing it for two different purposes, then they clash. You can’t stitch these things back together. Like, you really need the library, Mathlib, to grow- … in order to get to a place where you can do research manuscripts, you know, that are really using, synthesizing tons of different areas of mathematics.

> **译**：只要它们距离 Mathlib 已经完成的工作只有一步，或者最多两步。但是当你开始——这也是我以前的做法和经验——当你开始要求它做一些距离库有三、四步之远的事情时，它为这个对象想出的定义以及为同一个对象想出的其他定义就会发生冲突，因为它是为了两个不同的目的而做的。你无法把这些东西重新缝合在一起。就像你真的需要这个库（Mathlib）不断成长……以便能够达到这样一种境界：你可以撰写真正运用并综合了大量不同数学领域的科研手稿。

Lex Fridman
(01:13:33)
Which is why you would expect Fermat’s Last Theorem to take– because it’s so far outside of the halo of Mathlib, it would take quite a bit of time.

> **译**：这就是为什么你会觉得费马大定理需要花费时间——因为它太遥远、太超出 Mathlib 的光环之外了，所以需要相当长的一段时间。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇（Alex Kontorovich）
(01:13:40)
Exactly right. So Kevin Buzzard had a million dollar grant to spend the next five years, or I th- maybe he’s already a year or two into that grant, to reduce the formalization of Fermat’s Last Theorem to things that were known in the 1980s. So he wanted to do that last step, those seven years of Wiles’ work, and Wiles–Taylor, to finally finish, you know, Fermat’s Last Theorem, but built on top of things that we knew would be extraordinarily difficult. He wasn’t gonna do Langlands–Tunnell, he wasn’t gonna do Mazur. There were all kinds of things that were expected to be even much more difficult than what these five years would take.

> **译**：完全正确。所以凯文·布扎德（Kevin Buzzard）曾获得了一百万美元的资助，计划用未来五年的时间——或者我认——也许他已经拿到这笔资助一两年了，去把费马大定理的形式化简化到 20 世纪 80 年代已知的事物上。所以他想完成最后的那一步，即怀尔斯（Wiles）工作的最后七年，以及怀尔斯-泰勒（Wiles–Taylor），来最终完成费马大定理，但这是建立在我们知道会极其困难的基础上的。他本来不打算做朗兰兹-蒂内尔（Langlands–Tunnell），不打算做马祖尔（Mazur）。还有各种各样的事情，预计会比这五年所需要的时间还要困难得多。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇（Alex Kontorovich）
(01:14:16)
And everything I said in that colloquium was wrong. And I think my colloquium was on a Wednesday. On Friday, there was a drop of thirteen million lines of code from the axioms, Fermat’s Last Theorem is proved. The statement of Fermat’s Last Theorem is completely elementary. There’s no semantic alignment to check. You just glance at it. Yes, that’s the statement. It’s– Lean says it’s sorry-free.

> **译**：而我在那场报告中所说的一切都是错的。而且我想我的报告是在星期三。到了星期五，从公理出发的 1300 万行代码倾泻而出，费马大定理被证明了。费马大定理的表述完全是初等的。不需要检查语义对齐。你只需要扫一眼。是的，这就是那个表述。而且——Lean 说它是无 “sorry” 的（sorry-free）。

Lex Fridman
(01:14:36)
Can you explain how it was done?

> **译**：你能解释一下这是怎么做到的吗？

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇（Alex Kontorovich）
(01:14:38)
How it was done. So it was Anthropic, and how it was done was AI systems just got really, really good at– It’s still not a nice proof. It’s not the clean proof. It’s not– There’s still a ton of work that needs to be done to make that proof a Mathlib quality proof, and I think that’s important work and work that we want to do. But in terms of just getting that sorry-free theorem, they just blasted through all of these. They jerry-rigged this, they jerry-rigged that, and, you know, thirteen million lines later, they had a sorry-free formal Lean proof of Fermat’s Last Theorem. It’s just absolutely shocking.

> **译**：它是怎么做到的。这是 Anthropic 做到的，它的实现方式是 AI 系统变得非常、非常擅长——这依然不是一个漂亮的证明。它不是干净的证明。它不是——仍然有大量的工作要做，才能把那个证明变成达到 Mathlib 质量的证明，我认为这是重要的工作，也是我们想要做的工作。但就获得那个无 sorry 的定理而言，它们直接轰穿了所有这些障碍。它们东拼西凑地搞定了这个，东拼西凑地搞定了那个，你知道的，1300 万行代码之后，它们就得到了一个无 sorry 的、形式化的 Lean 费马大定理证明。这简直太令人震惊了。

Lex Fridman
(01:15:10)
By the way, it’s beautiful to always– Because of how rapid everything is, there’s going to be a lot of statements that everybody makes, the world experts make, that are wrong. That’s the whole point of it. And that’s the fun thing about human discussion, is we have disagreements and I would venture to say somewhere between forty to eighty percent of everything said today will be wrong in five years because everything’s changing so fast. But that’s the whole point of human discussion and deliberation and discourse and the, even the scientific process is saying shit and seeing what sticks over time. Over ten years, over a hundred years, and so on.

> **译**：顺便说一句，总是能看到这一点真是太美妙了——由于一切都进展得如此迅速，世界顶级专家们所说的好多言论将来都会被证明是错的。这正是关键所在。这也是人类讨论的有趣之处，我们会有分歧，我敢说今天所说的一切中，有 40% 到 80% 在五年后都是错的，因为一切变化得太快了。但这就是人类讨论、审议、交流的全部意义所在，甚至是科学过程的意义所在——口无遮拦地说出一些观点，然后看看随着时间推移，有哪些能经受住考验。历经十年、一百年，诸如此类。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇（Alex Kontorovich）
(01:15:49)
I was describing my experience. I had a lot of experience with Lean and with using AI. I started doing Lean before AI existed in the sense that we understand it now, and it was very painstaking. And the second AI systems came on, you know, the first LLMs were coming online, they were crap at Lean, but then they got a little bit better, a little bit better, and I was like, “Oh my God, I can do library search.”

> **译**：我当时是在描述我的亲身经历。我有很多使用 Lean 和 AI 的经验。我在 AI 以我们现在理解的那种意义诞生之前就开始使用 Lean 了，那过程非常费力。而一旦 AI 系统问世，你知道的，第一批大语言模型（LLM）刚上线时，它们对 Lean 的处理简直一团糟，但接着它们变得好了一点点、又好了一点点，当时我就想：“天哪，我可以进行库搜索了。”

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇（Alex Kontorovich）
(01:16:09)
I don’t have to sit there looking f- I know there’s a lemma that does this, but I don’t know what it’s called, and I don’t know which exactly. Is it in the manifolds library? Is it in the algebraic geometry library? Like, give me this, give me this lemmas. It was great at that, and I was like, “Oh, this is amazing. I’m gonna keep using these systems.” And every bit of my experience told me that they can do, like, X, but not ten X, and this was a million X. It was just completely outside of the distribution in my mind of what systems were capable of.

> **译**：我不用坐在那里查资料——我知道有一个引理能做到这一点，但我不知道它叫什么名字，也不知道具体是哪一个。它是在流形库（manifolds library）里吗？还是在代数几何库（algebraic geometry library）里？比如，把这个给我，把那个引理给我。它在这方面棒极了，当时我想：“哦，这太棒了。我要继续使用这些系统。”而我过去的每一滴经验都告诉我，它们可以做到 X，但做不到 10X，而这次是 100 万倍（1M X）。这完全超出了我脑海中系统能力的分布范围。

Steven Brunton

> **译**：史蒂文·布鲁顿（Steven Brunton）
(01:16:37)
Do you have a ballpark estimate of how many humans were involved in that, and, like, what is the level of human involvement in generating those thirteen million lines of code?

> **译**：你大概能估算出有多少人类参与其中吗？比如，在生成那 1300 万行代码的过程中，人类参与的水平是怎样的？

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇（Alex Kontorovich）
(01:16:46)
I believe it was two or three humans.

> **译**：我相信有两到三个人类。

Lex Fridman
(01:16:48)
Okay.

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇（Alex Kontorovich）
(01:16:48)
And I believe most of their involvement was, “Keep going,” all caps.

> **译**：而且我相信他们绝大部分的参与就是全大写地输入：“继续（KEEP GOING）”。

Steven Brunton

> **译**：史蒂文·布鲁顿（Steven Brunton）
(01:16:54)
Okay. All right, so you think it’s really just, like, gentle guidance, not like, you know, pathway creating and-

> **译**：好吧。好吧，所以你认为这真的只是温和的引导，而不是像，你知道的，创建路径之类的——

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇（Alex Kontorovich）
(01:17:01)
As far as I understand, there was no domain expertise-

> **译**：据我所知，其中并没有领域专业知识——

Lex Fridman
(01:17:04)
Okay

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇（Alex Kontorovich）
(01:17:04)
… on the parts of the people who were doing this.

> **译**：……在做这件事的人身上。

Lex Fridman
(01:17:08)
As the meme goes with with OpenAI or Anthropic, you know, the prompt is solve math- … or something. And then-

> **译**：就像 OpenAI 或 Anthropic 的那个梗一样，你知道，提示词就是“去解开数学——”或者别的什么。然后——

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇（Alex Kontorovich）
(01:17:15)
Do a breakthrough.

> **译**：搞出一个重大突破。

Lex Fridman
(01:17:16)
Yeah, yeah. Do a breakthrough.

> **译**：对，对，搞出一个重大突破。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇（Alex Kontorovich）
(01:17:17)
Do a breakthrough. That’s the prompt. And it goes and does it.

> **译**：搞出一个重大突破。这就是提示词。然后它就去做了。

Lex Fridman
(01:17:21)
Of course, you never know from a company perspective, there’s a lot of incentive to sort of sell it as that, even though there might have been a lot of intermediate steps that led whe- at any stages of the training or maybe some things left unsaid, even though the final prompt is do a breakthrough, there could be a lot of groundwork before that, that led to, we don’t know.

> **译**：当然，从公司的角度来看，你永远不会知道，他们有很多动力去把它宣传成那样，尽管在训练的任何阶段，可能都有很多中间步骤导致了这一切，或者有些事情没有说出来，尽管最后的提示词是“搞出一个重大突破”，但在那之前可能有很多基础工作，我们并不知道。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇（Alex Kontorovich）
(01:17:45)
So I remember that was a Friday because I just was completely, like my mind was completely exploded, and it was Labor Day, and we just took the kids to the beach, and I needed a few days of, you know, I’m not checking my phone, I’m not on Twitter. I’m just throwing, you know, throwing my kids into the ocean and, and-

> **译**：所以我还记得那是星期五，因为我当时整个人，就像我的大脑完全炸裂了，那是劳动节，我们刚带着孩子们去海滩，我需要几天时间，你知道的，我不会看手机，不上推特。我只是把，你知道的，把我的孩子们扔进海里，然后——

Lex Fridman
(01:18:04)
Did you have that moment where you’re just sitting and looking at the ocean and contemplating?

> **译**：你有没有那种坐在那里看着大海沉思的时刻？

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇（Alex Kontorovich）
(01:18:08)
Yeah. Like, what does it all mean? So I had already gone through that a month before. And I was like, I– So now what that says is that autoformalization is basically solved.

> **译**：有。就像，这一切究竟意味着什么？所以一个月前我已经经历过一次了。当时我想——所以现在这意味着，自动形式化（autoformalization）基本上已经解决了。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇（Alex Kontorovich）
(01:18:19)
It’s not solved in the way that I would want it to be solved. I want– And I st– And people are still gonna work very, very hard on this. There’s all kinds of other things that happen, just like there’s all kinds of other things that happen when you prove theorems that are byproducts of that process for human understanding. There’s all kinds of other things when you work on making a beautiful library of mathematics, and that process will continue. That process will be very difficult. It’s gonna be the, you know, thousands of man-hours of people around the world contributing in this open source way. But in terms of can you get a sorry-free proof of something that human beings have written down on paper, I think that problem is done.

> **译**：它并不是以我所希望的方式被解决的。我想要——而且我仍——人们仍然会在这上面付出非常非常多的努力。还会发生各种各样的事情，就像人类为了理解而证明定理的过程中会产生各种各样的副产品一样。当你致力于打造一个美丽的数学库时，会发生各种各样的事情，这个过程将继续下去。这个过程将会非常困难。它将是世界各地的人们以这种开源方式贡献的成千上万个工时。但就获得人类写在纸上的某个东西的无瑕疵（sorry-free）形式化证明而言，我认为这个问题已经完成了。

Lex Fridman
(01:18:58)
And so you were standing there with a whiskey, having gone through this a month before, and now again.

> **译**：所以你当时手里拿着威士忌站在那里，一个月前刚经历过一次，现在又来了一次。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇（Alex Kontorovich）
(01:19:03)
Right. This was round three.

> **译**：没错。这是第三轮。

Lex Fridman
(01:19:05)
This is round three.

> **译**：这是第三轮。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇（Alex Kontorovich）
(01:19:06)
‘Cause when I got back from Labor Day, it was Navier-Stokes.

> **译**：因为当我从劳动节回来时，碰上了纳维-斯托克斯方程（Navier-Stokes）。

Lex Fridman
(01:19:08)
Navier-Stokes.

> **译**：纳维-斯托克斯方程。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇（Alex Kontorovich）
(01:19:10)
But this one- So I was like, “I was just mourning FLT. You’re gonna do this to me? Come on.”

> **译**：但这一次——所以我当时想：“我才刚为费马大定理（FLT）哀悼完。你又要这么对我说？拜托。”

Lex Fridman
(01:19:13)
But now, I mean, this really hit home, right? With the quasi-RH. So maybe can you, can you speak to the importance and the beauty of the primes, and also how big and hard the leap is from quasi-RH to full RH?

> **译**：但现在，我的意思是，这真的触及灵魂了，对吧？通过拟黎曼假设（quasi-RH）。所以也许你能否谈谈素数的重要性和美妙之处，以及从拟黎曼假设到完全黎曼假设的跨越有多大、多难？

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇（Alex Kontorovich）
(01:19:30)
Yeah, so the primes, the reason the primes are so valuable is that they are the fundamental particles in the theory of multiplication. Every whole number is broken down into a product of primes. You know, we know about the elementary particles in physics, and all of matter is made up of that. In the same way, the primes are the particles that make up the multiplicative structure of whole numbers. And their distribution had been a mystery, and it remains a mystery. Even the Riemann hypothesis doesn’t solve everything we wanna know about prime numbers.

> **译**：对，所以素数，素数之所以如此珍贵，是因为它们是乘法理论中的基本粒子。每一个整数都可以分解为素数的乘积。你知道，我们知道物理学中的基本粒子，所有的物质都是由它们组成的。同样地，素数是构成整数乘法结构的粒子。它们的分布一直是个谜，而且现在仍然是个谜。甚至连黎曼假设也没有解决我们关于素数所想知道的一切。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇（Alex Kontorovich）
(01:20:01)
But the Riemann hypothesis was so beautiful because it pointed the way to what the distribution should be, and it has a thousand applications in very faraway fields. If only the Riemann hypothesis were true, then we would know XYZ.

> **译**：但黎曼假设是如此美妙，因为它指明了分布应该是什么样子的方向，它在非常遥远的领域中有一千种应用。只要黎曼假设成立，我们就会知道 XYZ。

Ankur Moitra
(01:20:15)
So let me interject a little story that came up last week, which was pretty entertaining. So we had Grant Sanderson was visiting IAS, and we had a long discussion about what is AI doing to the math community. And I really enjoyed this comment that Camillo De Lellis made, which was, I’ll do my best impression. I can’t do the accent.

> **译**：所以我来插播一个小故事，是上周发生的，挺有意思的。当时格兰特·桑德森（Grant Sanderson）造访高等研究院（IAS），我们进行了长篇讨论，关于 AI 正在对数学界产生什么影响。我非常喜欢卡米洛·德·莱利斯（Camillo De Lellis）的这段评论，我会尽力模仿。我学不来那个口音。

Ankur Moitra
(01:20:35)
But there was a play written in the 1950s by a mathematician. So who knows that mathematicians are writing plays, but apparently this play, the premise of it was that Von Neumann died, and he went to heaven. And he met God, and he got to ask him a question. So he asked him, “Is the Riemann hypothesis true?” And of course, everyone holds their breath as they’re waiting to hear the answer. And God says, “Yes.” So finally, everyone can exhale. And then Von Neumann asks, “But how do you know?” And God thinks and says, “Well, I know where all the zeros are, and they’re all in the R equals a half line.” So my understanding is the premise of the play is that that’s not enough for Von Neumann.

> **译**：但那是 20 世纪 50 年代由一位数学家写的一部戏剧。谁能想到数学家会写戏剧呢，但显然这部戏剧的前提是冯·诺依曼去世了，他去了天堂。他遇到了上帝，并且可以问上帝一个问题。于是他问：“黎曼假设是真的吗？”当然，每个人都屏住呼吸等待听到答案。上帝说：“是的。”于是终于，每个人都可以呼出一口气。然后冯·诺依曼又问：“但是你怎么知道的？”上帝想了想说：“嗯我知道所有的零线在哪里，它们都在 R 等于二分之一的直线上。”所以我的理解是，这个戏剧的前提是，这对冯·诺依曼来说还不够。

Ankur Moitra
(01:21:18)
He gets a little bit agitated to try to find out more about why it’s true, and I think he ends up at the end in the other place.

> **译**：他开始变得有点激动，想要找出更多关于它为什么成立的原因，我想他最后在另一个地方结束了。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇（Alex Kontorovich）
(01:21:26)
That’s great.

Ankur Moitra
(01:21:27)
So I don’t know what to draw as a moral from it, but- … it seems to speak to the mathematical experience.

> **译**：所以我不知道该从中得出什么道德寓意，但是……这似乎道出了数学的体验。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇（Alex Kontorovich）
(01:21:33)
Math is not the fact, it’s the why. It’s always been the why. It’s our deepest quest for understanding. And if you just tell me a fact is true, but I don’t understand why it’s true, that has contributed zero to my knowledge.

> **译**：数学不是事实，而是为什么。它一直都是为什么。它是我们对理解的最深层追求。如果你只是告诉我一个事实是真的，但我并不理解它为什么是真的，这对我的知识没有任何贡献。

Steven Brunton

> **译**：史蒂文·布朗顿
(01:21:46)
So primes, I think, are also interesting because they relate to things that a three-year-old can understand. Like fundamentally, we know how to add one to numbers, and you know, there’s this breakthrough moment when you’re a kid, I can add one forever. That’s a big idea. I can keep adding one forever. Then you learn how to multiply and group, and that’s also a big idea. And primes are interesting to me, and have always been interesting, because we don’t understand how adding and multiplying work together. The two most fundamental, basic, simple ideas in all of mathematics, we don’t know how they work together. I can add one to a number that I can factor, and I have no idea what happens.

> **译**：所以质数，我觉得，它们之所以有趣，还因为它们与三岁小孩也能理解的事物相关。从根本上讲，我们知道如何给数字加一，你知道的，当你还是个孩子时，会有一个突破性的时刻：我可以永远加一。这是一个巨大的想法。我可以一直加一。然后你学会了乘法和分组，这也是一个巨大的想法。质数对我很感兴趣，并且一直都让我感兴趣，因为我们不理解加法和乘法是如何协同工作的。数学中所有最基本、最基础、最简单的两个想法，我们不知道它们是如何协同工作的。我可以给一个我能因式分解的数字加一，而我完全不知道会发生什么。

Steven Brunton

> **译**：史蒂文·布朗顿
(01:22:28)
I know if it’s even, it becomes odd and vice versa, but I don’t know if a number that has many, many composites becomes prime. We just fundamentally don’t know that simple, you know, adding one, how that changes multiplication. And primes are basically, you know, this like, the distillation of that three-year-old mystery, and it’s a mystery that all of us still wrestle with. You know, that would be the interesting bit, is if the proof told me something fundamental about that structure that I could actually use.

> **译**：我知道如果是偶数，它就会变成奇数，反之亦然，但我不知道一个有很多很多合数的数字是否会变成质数。我们从根本上不了解这种简单的事情，你知道的，加一是如何改变乘法的。质数基本上就是，你知道的，那个三岁小孩之谜的浓缩，这是一个我们所有人至今仍在苦苦思索的谜题。你知道的，有趣的地方在于，如果这个证明能告诉我关于那个结构的一些我实际上可以使用的基本原理。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(01:22:59)
Yeah. To the three-year-old, I think my older one was something like two or three. He was playing– We had these little blocks, you know, cubes that kids like to play with. And there was like 20 of them in the pack, and so he would make like a little four by five grid, and he liked that, and he would make a 10 by two grid, and that was kinda cool. And then one day, I look over and he’s like really frustrated. I’m like, “What’s going on?” He’s like, “You know, it’s not working.” And one of them had rolled under the couch. And he only had 19. And he couldn’t figure out a way to make a nice-looking rectangle out of the 19.

> **译**：是的。对于那个三岁的小孩，我想我的大儿子大概两三岁吧。他在玩——我们有这些小积木，你知道的，孩子们喜欢玩的立方体。盒子里大约有 20 个，所以他会搭一个 4x5 的小方格，他很喜欢这个，然后他会搭一个 10x2 的小方格，那挺酷的。然后有一天，我抬头看过去，发现他真的很沮丧。我说：“怎么了？”他说：“你知道，这行不通。”其中一块滚到了沙发底下。他只有 19 个了。他怎么也想不出用 19 个搭出一个好看的长方形的方法。

Steven Brunton

> **译**：史蒂文·布朗顿
(01:23:32)
Yep. It still bothers me today.

> **译**：没错。直到今天这依然困扰着我。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(01:23:34)
So… Yeah. So absolutely, kids love primes. Kids can- … discover primes. It’s the non-re-

> **译**：所以……是的。所以绝对的，孩子们喜欢质数。孩子们可以——……发现质数。这是那种不复—

Ankur Moitra
(01:23:39)
And so the solution is to lose another, right?

> **译**：所以解决办法是再弄丢一个，对吧？

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(01:23:42)
Yeah. Well, exactly.

> **译**：对。嗯，完全正确。

Steven Brunton

> **译**：史蒂文·布朗顿
(01:23:43)
That’s right.

Lex Fridman
(01:23:44)
Do you think so the leap between quasi and RH, I presume you think humans will not, in your lifetime, be able to solve without AI’s help, the full Riemann hypothesis?

> **译**：你认为，在拟黎曼假设（quasi-RH）和黎曼假设（RH）之间的跨越，我猜你认为人类在你的有生之年里，在没有人工智能帮助的情况下，是无法解决完整的黎曼假设的吗？

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(01:23:55)
I don’t know.

Lex Fridman
(01:23:56)
Can AI, I guess, is the follow-on question. Like, how hard is it?

> **译**：人工智能能否做到，我想，这是接下来的问题。比如说，这有多难？

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(01:23:59)
I don’t know. I don’t know. I did not think I would see a proof of quasi-RH. Now that I see what the proof is, and there are a lot of technical details that I still have to go through for my own satisfaction. There’s a Lean formalization. The Lean statement was already in the library, was already in Mathlib, so the fact that they have a sorry-free proof gives me 100% confidence that the proof is right. And moreover, having read the proof, you know, at a high level, the ideas that it’s using are all completely valid. They’re brilliant. You know, to embed the Möbius function, twist it by sextic characters—this is all stuff that’s the bread and butter of analytic number theorists that was chained in just the right way and was absolutely incredible.

> **译**：我不知道。我不知道。我本来以为自己看不到拟黎曼假设的证明。现在我看到了证明是什么，而且还有很多技术细节我为了让自己满意还得亲自过一遍。这里有一个 Lean 形式化。Lean 的陈述已经在库里了，已经在 Mathlib 里了，所以他们拥有一个没有 sorry（未完成证明）的证明，这让我 100% 确信这个证明是正确的。而且此外，在粗略阅读了证明之后，你知道的，它所使用的思想完全是完全有效的。它们太 brilhant（太棒了）了。你知道的，嵌入莫比乌斯函数，用六次特征（sextic characters）对其进行扭曲——这些全都是解析数论学家的家常便饭，它们以恰到好处的方式被串联起来，简直不可思议。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(01:24:40)
And so what Riemann showed is that remember we were talking about this function that has complex inputs and has these outputs, and we’re worried about when the output is zero. So he showed that there’s what’s called the critical strip, which is a vertical infinite strip in the complex plane, where the real part is– So you can think about the X coordinate lies between zero and one, and the imaginary part, the Y coordinate, can go arbitrarily high or arbitrarily low. And the hypothesis is that the zeros all lie right at the dead center of that strip, where the real part is a half. That’s exactly what Ankur was just saying. And what we knew until Tuesday was region where there are no zeros of the zeta function, that’s like getting thinner and thinner the higher up you go.

> **译**：所以黎曼所展示的是，还记得我们在讨论这个具有复数输入并有这些输出的函数吗，我们担心的是输出为零的时候。因此他展示了存在所谓的临界带（critical strip），这是复平面上一个垂直的无限带状区域，其实部是——所以你可以认为 X 坐标介于 0 和 1 之间，而虚部，即 Y 坐标，可以任意高或任意低。而这个假设是，零点全都正好位于该带状区域的绝对中心，其实部为二分之一。这正是安库尔刚刚所说的那样。而我们在周二之前所了解的是，zeta 函数没有零点的区域，随着你往上走，它变得越来越薄。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(01:25:23)
It goes towards the one line. The one line is something called the prime number theorem, which tells you the basic distribution of the prime numbers is equivalent to the fact that there are no zeros of this function on the line real part of S equals one. So if the X coordinate is one- As you go up and down that line, you will never find a value where when you apply the zeta function, it hits zero. Okay? So we have this zero-free region that was getting thinner and thinner the higher up you go, and that gave us the best known distribution on the prime numbers, the best error term in the prime number theorem, which I can go into if you– You tell me how much math you wanna, you wanna talk about.

> **译**：它朝著 1 这条线延伸。1 这条线被称为素数定理，它告诉你素数的基本分布等价于这样一个事实：在这个函数上，实部 \(S=1\) 的线上没有零点。所以如果 X 坐标是 1——当你沿着这条线上下移动时，你永远不会找到这样一个值：当你应用 zeta 函数时，它会触碰零。好吧？所以我们有了这个零点自由区域（zero-free region），它随著你往上走变得越来越薄，这为我们提供了关于素数的最已知分布、素数定理中最好的误差项，如果你愿意的话，我可以深入探讨——你告诉我你想聊多少数学。

Lex Fridman
(01:25:59)
Let’s go.

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(01:26:00)
But what I could have anticipated is that it would thicken that line a little bit as you, you know, it would still be going to zero. The thickness would still be going to zero as you go up the imaginary axis, but it would be better than what we currently know. That thickness hasn’t moved in seventy years, but I could sort of imagine that it could maybe make some progress. What it did is it gave us a vertical strip, so there are no zeros with real part between seven-eighths and one, an entire infinite vertical strip. That’s a quasi-Riemann hypothesis, and if you can get that seven-eighths down to a half, that’s the full Riemann hypothesis.

> **译**：但我本可以预料到的是，随著你，你知道的，它往上走时，那条线会稍微变厚一点，它仍然会趋向于零。随著你沿着虚轴向上走，厚度仍然会趋向于零，但它会比我们目前所知的要好。那个厚度已经七十年没有动过了，但我某种程度上可以想象它也许能取得一些进展。而它所做的是，它给了我们一个垂直带状区域，即实部在七分之八到一之间没有零点，这是一个完整的无限垂直带状区域。这就是拟黎曼假设，如果你能把那个七分之八降到二分之一，那就是完整的黎曼假设。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(01:26:34)
Now, the methods that it used in the seven-eighths proof, and there’s a second proof that’s about eleven-twelfths, never mind these technical details, that method sort of fundamentally can’t get down to one half.

> **译**：现在，它在七分之八的证明中所使用的方法，以及第二个关于十一分之十二的证明——别管这些技术细节了，这种方法从根本上来说是无法降到二分之一的。

Lex Fridman
(01:26:46)
So a new idea is needed.

> **译**：所以需要一个新的想法。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(01:26:47)
You need a new idea, but quasi-RH needed lots and lots of new ideas, and it came up with that.

> **译**：你需要一个新的想法，但是拟黎曼假设需要大量的新想法，而它确实做到了。

Lex Fridman
(01:26:53)
Is your– Having gone through this three times already, is your intuition, this is for all three of you, about remeasuring in your mind the hardness of the various problems? ‘Cause you mentioned, like, picking easy things. ‘Cause that presumably you have a good hardness radar, like, this problem is probably solvable, and this is not solvable today, solvable this week, solvable this month, you know. Are you readjusting to this new world and your-

> **译**：既然已经经历了三次这种情况，你们三位，你们的直觉是什么？关于在心中重新衡量各种问题的难度？因为你提到过，比如挑选简单的事情。因为那大概说明你们有一个很好的难度雷达，比如这个问题可能是可解的，而这个今天不可解、本周可解、本月可解，你知道的。你们是否在适应这个新世界以及你们的——

Ankur Moitra
(01:27:21)
I’m readjusting my inability to predict it.

> **译**：我在调整我那无法预测它的能力。

Lex Fridman
(01:27:23)
Yes. Exactly. Well, you had the ability, no? It’s noisy.

> **译**：是的。完全正确。好吧，你本来有这种能力，不是吗？这其中有噪声。

Ankur Moitra
(01:27:29)
Sure. It’s a larger amount of noise than I thought. I mean, I think we’ve always known that there are problems we care about that are within reach of the tools that are out there right now, but it’s just surprising the scale at which, you know, how many different problems really fall into that category. So we also don’t know a lot about, you know, apparently they prompted thousands of problems, and what they dropped were only the positive solutions, that they only had about a ten percent success rate. So we’re sort of left guessing, you know, is there a very jagged boundary that we could squint at and say we can make sense out of that distinguishes you know, what did fall versus what didn’t fall?

> **译**：当然。噪声比我原本以为的要大得多。我的意思是，我认为我们一直都知道，我们关心的某些问题在现有工具的触及范围内，但令人惊讶的是其规模——你知道的，真正落入这一范畴的不同问题竟然有那么多。所以我们对很多事情也不是很了解，你知道的，显然他们提示了成千上万个问题，而他们放弃的只有正向解决方案，他们的成功率大约只有百分之十。所以我们有点只能去猜测，你知道的，是否存在一条非常参差不齐的边界，我们可以眯起眼睛去看，并说我们能理清它，以此来区分哪些问题真的被攻克了，而哪些没有被攻克？

Ankur Moitra
(01:28:13)
I think one of the other dangers is that maybe the problems which are the safest are ones which you look at and it’s just painfully obvious you need a really creative new idea. You know, because you can sort of tell that maybe there’s a barrier and the things that are out there in the literature just don’t seem to fit into that hole. But now I think one of the things that’s changed the landscape of math forever is, you know, maybe people become a little bit more secretive with those ideas than they were in the past.

> **译**：我认为另一个危险在于，也许那些最安全的数学问题，恰恰是你一看到就觉得“显然需要一个极具创造力的新想法”的问题。你知道的，因为你大概能看出可能存在某种障壁，而文献中现有的东西似乎怎么也塞不进那个缺口。但现在我认为，永远改变数学格局的事情之一是，人们对这些想法可能会变得比过去更加保守和秘密。

Ankur Moitra
(01:28:42)
You know, because once those ideas are out there, then you know, it might be a lot more straightforward for AI to be able to balance that one new idea, that missing ingredient, that new tile it needs, and be able to fully exhaustively explore what it can reach out of that. So you might be a lot more protective of your ideas than you were in the past. I think that’s also a bit scary because traditionally, the mathematics community has been really open with sharing ideas, and that would be something bad to lose.

> **译**：你知道的，因为一旦这些想法被公之于众，那么对于AI来说，把这一个新想法、那个缺少的要素、或者它所需的新拼图块完美地结合起来，并彻底穷尽从该想法出发所能达到的所有成果，可能会变得简单得多。因此，你可能会比过去更加保护自己的想法。我认为这也是有点可怕的地方，因为传统上，数学界在分享想法方面一直非常开放，如果失去了这一点，将是一个巨大的损失。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(01:29:12)
But that’s also because we had this first through the gate mentality, and I think that’s also gonna change.

> **译**：但这也是因为我们过去有一种“唯快不破、抢先发榜”的心态，而我认为这一点也将发生改变。

Ankur Moitra
(01:29:17)
That’s right.

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(01:29:17)
I would prefer that the openness stay and the first through the gate is what goes.

> **译**：我更希望这种开放的氛围能够保留下来，而那种“抢先发榜”的心态则应该改变。

Ankur Moitra
(01:29:21)
That’s right, but that’ll take time.

> **译**：确实如此，但这需要时间。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(01:29:22)
It’ll take time.

> **译**：这需要时间。

Ankur Moitra
(01:29:23)
Yeah. So that could be an effect, you know, that’s more transient in nature, that if we can learn how to value other things, then maybe that’ll go away. There are other communities that have models for how to value contribution, even when it’s not lionizing one individual’s contribution. So it’s not that there’s not a way forward, but, you know, that is, in the short term, a real roadblock to doing mathematics the way that we used to and enjoying it the same way that we used to.

> **译**：是的。所以这可能会产生一种本质上更具暂时性的影响——如果我们能学会如何去重视其他事物，那么这种现象或许就会消失。其他一些社群也有关于如何评估贡献的模式，即使这些贡献并不只是盲目吹捧某一个人的功劳。因此，前路并非不通，但就短期而言，这确实是阻碍我们以过去的方式做数学、并像过去那样享受数学的一个现实瓶颈。

## Navier-Stokes

Lex Fridman
(01:29:49)
So speaking of which, Steve, you told us a story about soup that made you maybe fall in love with the bigger problem of fluid dynamics. So going from math to applied math to engineering, the full thing. So maybe can you talk about Navier-Stokes, these set of equations that explain fluids, why it’s such a big deal, why it’s beautiful? Similar as we talked about primes, why is it so hard, and why is it such a big deal that Navier-Stokes was proven?

> **译**：说到这里，史蒂夫，你曾给我们讲过一个关于汤的故事，正是这个故事让你或许爱上了流体力学这个更大的宏观问题。所以，从纯数学到应用数学再到工程学，这是一个完整的闭环。那么，你能谈谈纳维-斯托克斯方程——这组解释流体的方程——为什么如此重要，为什么它如此美妙吗？正如我们之前讨论质数时那样，为什么它这么难，而证明纳维-斯托克斯方程为什么是一件如此了不起的大事？

Steven Brunton

> **译**：史蒂芬·布伦顿
(01:30:22)
So fundamentally, the Navier-Stokes equations is just a way of stating the conservation of momentum for fluids, for objects that can move kind of freely, like gases and liquids. So we know F equals MA is conservation of momentum, you know, classical Newtonian physics. The same basic principle applies to the gas in this room, to water flowing, and it’s true in any volume. So it’s true in little volumes, big volumes, kind of imaginary volumes. And if you write down that conservation of momentum in a volume and then you kind of take the limit as that volume becomes arbitrary and small, you get these Navier-Stokes equations.

> **译**：从根本上讲，纳维-斯托克斯方程只是一种表述流体动量守恒的方式，适用于气体和液体这类可以相对自由运动的物体。我们知道 \(F=ma\) 就是动量守恒，这是经典的牛顿物理学。同样的底层原理适用于这个房间里的气体、流动的清水，并且在任何体积下都成立。所以它在小体积、大体积以及某种想象中的虚拟体积下都是成立的。如果你在一个体积中写下动量守恒，然后取该体积趋于任意小的极限，就会得到这些纳维-斯托克斯方程。

Steven Brunton

> **译**：史蒂芬·布伦顿
(01:31:04)
It’s a differential equation, a partial differential equation that describes how the velocity field of a fluid changes in space and time and also the pressure related to the forces acting on that fluid.

> **译**：它是一个微分方程，一个描述流体速度场在空间和时间中如何变化的偏微分方程，同时也涉及与作用于该流体的力相关的压力。

Lex Fridman
(01:31:18)
Can you give intuition about why fluid, given that F equals MA is a pretty simple equation, why fluids are such complicated systems?

> **译**：你能给我们提供一些直观的理解吗？既然 \(F=ma\) 是一个相当简单的方程，为什么流体会是如此复杂的系统？

Steven Brunton

> **译**：史蒂芬·布伦顿
(01:31:28)
F equals MA is simple to write down, but it can get complicated really, really quickly. So if I have, like, a single pendulum, it’s really easy to write down the equations for that single pendulum. If I put, you know, another pendulum on the end of it, now I have a more complicated equation, and it gives chaos. Fluids is, you know, in a sense, if I try to model the air in this room, I could chop the room up into a billion little boxes and write down a little differential equation for how the momentum works in all of those billion little boxes, but now I have a really complicated system of equations.

> **译**：\(F=ma\) 写起来很简单，但它可能会以极快的速度变得非常复杂。例如，如果我只有一个单摆，写出这个单摆的方程非常容易。如果我在它的末端再加上另一个单摆，现在我就得到了一个更复杂的方程，并且它会产生混沌。而对于流体，在某种意义上，如果我试图对这个房间里的空气进行建模，我可以把房间切成数十亿个小盒子，并在所有这数十亿个小盒子中写下一个描述动量如何运作的小微分方程，但现在我面对的是一个极其复杂的方程组。

Steven Brunton

> **译**：史蒂芬·布伦顿
(01:32:03)
And so it’s simple to write down, it’s simple to conceptually understand what the equation is saying and representing, but actually solving it and understanding how the fluid actually moves in any kind of practical sense is very, very complicated.

> **译**：因此，它写起来很简单，在概念上理解该方程所说和所代表的内容也很简单，但实际上要解开它，并在任何实际意义上理解流体究竟是如何运动的，却非常、非常复杂。

Lex Fridman
(01:32:18)
I read something like, you know, like one space where fluid dynamics is important is reducing drag for when you’re flying, for airplanes. I read something like airlines could save like, something like tens of billions of dollars by reducing the drag by one percent. So why is it so hard? So that’s one. And drag is maybe easier than something like turbulence. So like why is, why is these things that are worth so much money so difficult?

> **译**：我读到过这样一种说法：流体力学重要的应用场景之一是减少飞机飞行的阻力。我看到过一些数据，如果能将阻力减少百分之一，航空公司就能节省几百亿美元的资金。那么，为什么它这么难呢？这只是其中之一。而且阻力可能比湍流还要简单一些。那么，为什么这些价值如此巨大的问题会如此困难呢？

Steven Brunton

> **译**：史蒂芬·布伦顿
(01:32:47)
So the good news is, is that if you can improve our ability to predict turbulence, to simulate it even a little bit better, faster, more accurately, there are, you know, dozens of fields where you can have a huge impact, both economical, ecological, human health and safety, with a relatively small improvement. So drag reduction on airplanes, better artificial hearts, you know, more efficient wind turbines and gas turbines and, you know, you name it. The, the world is– We live and work in a fluid and so do all of our machines. The inverse design problem, I know it’s actually very closely related to this kind of like math problem. I know what I want to prove. I don’t know how to get there.

> **译**：好消息是，如果你能提升我们预测湍流的能力，哪怕只是将模拟做得稍好一点、更快一点、更准确一点，也有几十个领域的经济、生态、人类健康和安全能因此产生巨大的正面影响，而这只需要相对较小的技术改进。比如减少飞机阻力、制造更好的人工心脏、更高效的风力涡轮机和燃气轮机，等等。世界就是——我们生活和工作在流体之中，我们所有的机器也是如此。逆向设计问题，我知道它其实与这种数学问题非常密切相关。我知道我想证明什么，但我不知道该如何达到那个目标。

Steven Brunton

> **译**：史蒂芬·布伦顿
(01:33:33)
I know I want a wing that has high lift and low drag, but I don’t know how changing the geometry, changing the shape of that wing will affect this whole cascade of smaller and smaller and smaller vortices that, you know, this turbulent fluid that generates over the wing that eventually results in its lift and drag. I don’t know how to inverse design efficiently. Part of it’s because the equations are expensive to simulate or to test. You know, wind tunnels are expensive. You need supercomputers to simulate these things. This is actually kind of related to pure math. We’ll get back to this, I think.

> **译**：我知道我想要一个高升阻比的机翼，但我不知道如何通过改变几何形状、改变机翼的形状，来影响流经机翼的这整串规模越来越小的涡流——也就是湍流流体在机翼上方产生的、最终导致升力和阻力的复杂过程。我不知道如何高效地进行逆向设计。部分原因在于这些方程模拟或测试的成本很高。你知道的，风洞造价昂贵，你需要超级计算机来模拟这些东西。这其实和纯数学有点关系，我想我们待会儿还会回到这一点。

Steven Brunton

> **译**：史蒂芬·布伦顿
(01:34:10)
But there’s this really nice Feynman quote that, you know, we know how to write down these very general equations, Maxwell’s equations, Navier-Stokes equations, Schrodinger’s equations, but we currently don’t know from the equation what phenomena is possible. You know, if you’d never visited Earth, could you have possibly predicted the sunsets and the tides and all the phenomena just from like a partial differential equation? Like, we’re not even close to there. And there’s some very fundamental math questions about, you know, if I can– I can write down a differential equation. I can’t tell you what’s inside of it.

> **译**：但费曼有过一句非常精彩的名言：我们知道如何写出这些非常普遍的方程——麦克斯韦方程、纳维-斯托克斯方程、薛定谔方程——但我们目前无法仅凭方程本身推断出究竟可能存在哪些现象。你知道的，如果你从未访问过地球，你难仅凭一个偏微分方程就预测出日落、潮汐以及所有的物理现象吗？我们离那一步还差得远呢。这里存在一些非常基础的数学问题，比如，如果我能——我能写下一个微分方程，但我无法告诉你它内部到底蕴含着什么。

Steven Brunton

> **译**：史蒂芬·布伦顿
(01:34:45)
We still have to simulate, we still have to test, we still have to do this very elaborate engineering process to understand how these equations manifest drag on an airplane wing or turbulence inside of an artificial heart.

> **译**：我们仍然必须进行模拟，必须进行测试，必须经历这个极其繁琐的工程过程，才能理解这些方程如何在飞机机翼上表现为气动阻力，或者在人工心脏内部表现为湍流。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(01:34:59)
Sorry, can I just ask a question on that? I’ve always wanted… So like, in the case of Einstein’s theory of general relativity, he writes down these equations. A few years later, Schwarzschild finds a blowup, and they’re like, “Oh, come on. So what’s, what’s wrong with these equations that there’s a blowup? You know, if you get enough matter into a small enough space, then like light can’t escape it. This– We don’t have any physical experience for this. This has got to be a mistake in the equations.” Until we discover black holes.

> **译**：抱歉，关于这一点我能问个问题吗？我一直很想知道……比如，在爱因斯坦广义相对论的情况下，他写下了这些方程。几年后，史瓦西发现了奇点爆轰（解的崩溃），当时人们的反应是：“哦，拜托。既然会出现这种爆轰，说明这些方程哪里出错了？你知道的，如果你把足够多的物质塞进足够小的空间里，光就无法逃逸。我们没有任何关于这种现象的物理经验，这肯定是方程里的错误。”直到我们真正发现了黑洞。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(01:35:25)
And then it turns out that actually the theory perfectly explains, you know, and predicts what’s supposed to happen. In the case of blowup of Navier-Stokes, are we going to discover something new about water, or is the fact that at some scale you get to particles, you know, you get to an atomic structure that does not follow the liquid equations anymore? Why would we have predicted that there should be solutions to a continuous process that’s allowed to be pushed to its limits?

> **译**：结果证明，该理论实际上完美地解释并预测了应该发生的事情。对于纳维-斯托克斯方程的爆破（blowup）问题，我们是会对水有新的发现，还是说在某个尺度下会到达粒子层面，也就是不再遵循液体方程的原子结构？为什么我们会预设一个允许被推向极限的连续过程会存在解呢？

Steven Brunton

> **译**：史蒂文·布朗顿（Steven Brunton）
(01:35:56)
Yeah, it’s a great question. I’m gonna give you the engineering answer, which is these equations are an exceptionally good model of how fluids work at a certain scale. And you’re absolutely right. Like you need some number of individual molecules to be averaged over in a volume for these to be constitutive equations that are valid. And so if you zoom in small enough, you know, now we’re talking about individual molecules, and Navier-Stokes breaks down. So the mathematical problem of these equations blowing up is interesting from a mathematical standpoint. By the time they blow up, it stops being a fluid. It’s like-

> **译**：是的，这是一个很好的问题。我来给你一个工程学上的回答：这些方程在特定尺度下是流体工作原理的极佳模型。你说得完全没错。为了让这些本构方程成立，你需要在某个体积内对一定数量的个别分子取平均。因此，如果你把尺度放大到足够小，比如我们现在讨论单个分子时，纳维-斯托克斯方程就会失效。所以，这些方程发生爆破的数学问题，从数学角度来看很有趣。但在它们爆破之前，它就已经不再是流体了。就像——

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇（Alex Kontorovich）
(01:36:37)
There’s no black holes.

> **译**：没有黑洞。

Steven Brunton

> **译**：史蒂文·布朗顿（Steven Brunton）
(01:36:38)
There’s no black holes. Like other physics takes over.

> **译**：没有黑洞。就像其他物理学接管了一样。

Lex Fridman
(01:36:41)
But it’s poss– Wait, I think it’s interesting from a philosophy of science perspective that where equations break down could, and maybe statistically high likelihood, is a window, a door in a breakthrough of needing some other discovery. Like Newtonian physics breaking down needs Einstein.

> **译**：但可能——等等，我认为从科学哲学角度来看，方程失效的地方可能（而且统计学上概率很高）是一扇窗户、一扇通往需要其他新发现的突破之门。就像牛顿物理学的失效需要爱因斯坦一样。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇（Alex Kontorovich）
(01:37:03)
Right. And the grand unification is that- … we don’t have gravity at the same scales as we have, you know, interactions of subatomic particles.

> **译**：没错。大统一理论在于……在我们拥有亚原子粒子相互作用的相同尺度上，我们并没有重力。

Steven Brunton

> **译**：史蒂文·布朗顿（Steven Brunton）
(01:37:12)
But this idea that we don’t know something so fundamental about these equations, there are so many people on Earth right now simulating and testing Navier-Stokes in every industry imaginable. I mean, it’s probably one of the most studied and analyzed and used equations in the entire engineering world. And we don’t know this fundamental property of the PDE. Does it blow up in finite time or not? That’s like the zeroth order version of the bigger question is, you know, what other kinds of solutions does it admit? Does it, you know– Are there sunsets and hurricanes and tornadoes and all the phenomenology that could exist? You know, existence and uniqueness is like the– the simplest baby step.

> **译**：但这种“我们对这些方程的某些基本原理一无所知”的想法是：地球上有这么多人在各行各业模拟和测试纳维-斯托克斯方程。我的意思是，它可能是整个工程界被研究、分析和使用最多的方程之一。而我们却不知道这个偏微分方程（PDE）的基本性质：它会在有限时间内爆破吗？这就像是更大问题里的第零层版本：它允许存在什么样的其他解？它会……是否存在日落、飓风、龙卷风以及所有可能存在的现象学？你知道，存在性与唯一性就像是——最简单的起步。

Steven Brunton

> **译**：史蒂文·布朗顿（Steven Brunton）
(01:37:56)
And that’s where it gets interesting to me, is even if there’s not a direct tangible use of this mathematical result in an engineering sense, it gets us that one step closer to understanding the nature of these equations and what is possible, which is very fundamentally interesting to us.

> **译**：这对我来说有趣的地方在于，即使这个数学结果在工程学上没有直接、切实的应用，它也能让我们离理解这些方程的本质以及什么是可能的更近一步，这对我们来说具有非常根本的吸引力。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇（Alex Kontorovich）
(01:38:14)
Could there be– could this solution that, that has the blow up be used somehow in a engineering application and, you know, you wanna drive it into this state and get some funny behavior that- … helps airplanes fly with less drag or something?

> **译**：这个会爆破的解，能否在某种程度上用于工程应用，比如你想把它驱动到这种状态，并获得一些奇特的行为——从而帮助飞机以更小的阻力飞行或其他什么？

Steven Brunton

> **译**：史蒂文·布朗顿（Steven Brunton）
(01:38:26)
Yeah, I mean, I think in principle, a huge industry, a huge part of what we try to do is manipulate fluid flows, like bend them into our will, right? So if you watch a bird fly or an insect fly, they are shaping vortices and carefully funneling, you know, energy into structures for their, you know, objectives of their daily life to, like, perch on a rock or, you know, hunt. And we try to do the same thing. So flow control is one of the highest challenges. It’s very, very challenging. But all of our science fiction technology would be kind of accelerated if we had better ability to control these flows. And this proof is one very interesting construction of this kind of, you know, very specialized flow control in a way.

> **译**：是的，我的意思是，原则上讲，一个巨大的产业、我们试图做的大部分工作就是操纵流体流动，比如让它们听从我们的指挥，对吧？所以如果你看鸟类飞行或昆虫飞行，它们在塑造涡流，并仔细地将能量汇聚到各种结构中，以达到它们日常生活的目的，比如栖息在岩石上，或者捕猎。我们也试图做同样的事情。因此，流动控制是极具挑战性的挑战之一。这真的非常非常具有挑战性。但如果我们有更好的能力来控制这些流体，我们所有的科幻技术都会得到某种程度的加速。而这个证明正是这种非常特殊的流动控制的一种非常有趣的构建方式。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇（Alex Kontorovich）
(01:39:16)
I’m reminded that Feynman was asked about intelligence, artificial intelligence in the ’70s. And he said something like, “The way that we solve problems with technology is radically different from how nature solves these problems. Look at birds, how birds fly and how airplanes fly.” He was exactly pointing to this. And it’s kind of interesting to think back to that comment now when we see what LLMs can do with theorem proving versus what human brains can do with theorem proving and all kinds of other applications. But it’s- … it’s interesting that he pointed exactly to this issue of how we’ve solved flight using technology and how different that is from nature’s solution to it. Our airplanes don’t flap.

> **译**：我记起费曼在 20 世纪 70 年代被问及智能、人工智能时的看法。他说过类似这样的话：“我们用技术解决问题的方式与大自然解决这些问题的方式截然不同。看看鸟儿是如何飞行的，以及飞机是如何飞行的。”他恰恰指出了这一点。现在当我们看到大模型（LLMs）在定理证明方面能做什么，而人类大脑在定理证明以及各种其他应用中能做什么时，回想一下当时的评论会觉得很有趣。不过，有趣的是，他准确地指出了我们在技术上如何解决飞行问题，以及这与大自然的解决方案有多么不同。我们的飞机是不会扇动翅膀的。

Ankur Moitra
(01:39:55)
Now I wonder if birds have existential crises when they see planes flying.

> **译**：现在我在想，鸟类看到飞机在天空中飞翔时，会不会产生生存危机。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇（Alex Kontorovich）
(01:39:59)
Exactly.

Ankur Moitra
(01:40:00)
What am I even here for?

> **译**：我活着到底是为啥？

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇（Alex Kontorovich）
(01:40:01)
Yeah. Yeah. To get the worm.

> **译**：对。对。为了抓虫子。

Lex Fridman
(01:40:07)
What are the different components of the Navier-Stokes equation? Can you– if you– can you dig in? Like, what does it take to describe fluid?

> **译**：纳维-斯托克斯方程的不同组成部分是什么？你能——如果你能——深入探讨一下吗？描述流体需要什么？

Steven Brunton

> **译**：史蒂文·布朗顿（Steven Brunton）
(01:40:16)
Yeah. So very, very basic, a fluid moves, and it moves differently in different places and at different points in time. And so the kind of basic building block of a fluid is the velocity field. So at every point in space, there is a velocity vector that tells you how that fluid is moving. You know, maybe it’s really fast here and slow here, and it creates a vortex. And it gets more interesting when the fluid velocity changes a lot over space. So like a tornado is a very rapidly changing fluid velocity field in both space and time. There’s pressures that are involved. So again, like the core of a tornado is low pressure. So pressures are kind of forcing this velocity field and causing it to move in the way it does.

> **译**：好的。所以非常非常基础地说，流体会流动，而且它在不同的地方、不同的时间点流动的方式也不同。因此，流体最基本的构建模块是速度场。所以，在空间中的每一个点，都有一个速度向量告诉你这个流体是如何运动的。你知道，也许它这里非常快，那里非常慢，从而产生了一个涡流。当流体速度在空间中发生巨大变化时，情况会变得更有趣。比如龙卷风就是一个在空间和时间上速度场都快速变化的流体。其中涉及压力。所以再说一次，龙卷风的核心是低压。因此，压力在某种程度上推动了这个速度场，并导致它按照其自身的方式运动。

Steven Brunton

> **译**：史蒂文·布朗顿（Steven Brunton）
(01:41:14)
That’s the building block: is a velocity field and its pressures. And then the equations tell you how that velocity changes in time and in space according to kind of its own momentum. So fluid has momentum to carry itself. That’s, you know, gusts of wind. It has internal friction and resistance. That’s viscosity. So honey has more internal resistance than water, has more internal resistance than air. And then all of the external forces like heating and pressure and gravity and things like that. So each of those can be quantified as a term in this larger Navier-Stokes equation.

> **译**：这就是基本组成部分：速度场及其压力。然后，这些方程根据流体自身的动量，告诉你这个速度在时间和空间上是如何变化的。因此，流体具有承载自身的动量。这就是，你知道的，阵风。它具有内部摩擦和阻力。这就是粘度。所以蜂蜜的内部阻力比水大，水的内部阻力比空气大。然后是所有的外部力，比如加热、压力、重力等等。因此，每一个都可以量化为这个更大的纳维-斯托克斯方程中的一项。

Lex Fridman
(01:41:52)
So speaking of external forces, can you describe the math side of this, of the Navier-Stokes with the blow up? What was the formulation of the problem, and what was actually proven, and why was it so hard?

> **译**：说到外力，你能从数学角度描述一下带有爆破项的纳维-斯托克斯方程吗？这个问题的表述是什么？实际证明了什么？为什么它这么难？

Steven Brunton

> **译**：史蒂文·布朗顿（Steven Brunton）
(01:42:05)
If you don’t have that internal friction, that viscosity, we have a strong suspicion that the equations can and will blow up under certain conditions. We have other examples, kind of simpler problems that are like Navier-Stokes that do blow up. So the simplest one is just a simple ordinary differential equation, if you don’t mind me taking a little tangent.

> **译**：如果你没有那种内部摩擦，即粘度，我们强烈怀疑在某些条件下方程可以而且将会发生爆破。我们还有其他例子，比如类似于纳维-斯托克斯且确实会爆破的更简单的问题。所以最简单的就是一个简单的常微分方程，如果你不介意我稍微扯远一点的话。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇（Alex Kontorovich）
(01:42:28)
Let’s go.

Steven Brunton

> **译**：史蒂文·布朗顿
(01:42:29)
So X dot equals X squared. X is the state of my system. X dot just means the rate of change of X in time. And if that rate of change of X is growing proportional to X squared, that differential equation does blow up in finite time. So it just takes a quadratic nonlinearity. Think about if I have, you know, X dot equals X. This is– like X could be the population of bunnies, and we know bunnies like to populate. X dot equals X grows exponentially. You know, the state of my bunny population in time will grow exponentially. It’ll get bigger and bigger and bigger. It’ll double and double and double. But it won’t reach infinity until infinite time has passed. That’s just a normal exponential growth. That’s not finite time blow up. That’s X dot equals X.

> **译**：所以X点等于X方。X是我系统的状态。X点只是指X随时间的变化率。如果X的变化率与X的平方成正比，那么这个微分方程确实会在有限时间内发生爆破。所以它只需要一个二次非线性。想想看，如果我有，你知道的，X点等于X。这就像——X可以是一群小兔子的数量，我们知道兔子喜欢繁衍。X点等于X呈指数级增长。你知道的，我的兔子数量状态随时间将呈指数级增长。它会越来越大。它会翻倍，翻倍，再翻倍。但直到无限时间过去之前，它都不会达到无穷大。这只是普通的指数增长。那不是有限时间爆破。那是X点等于X。

Steven Brunton

> **译**：史蒂芬·布伦顿
(01:43:18)
But if I take X dot equals X squared, that blows up in finite time. So that quadratic nonlinearity, that quadratic kind of feedback is enough to cause this equation to blow up. And you can, like– if you write this down, you know, you can solve this using kind of classic basic calculus techniques, and you get this finite time blow up. And so there’s a progression of partial differential equations that have the same behavior where a quadratic nonlinearity– And that’s really interesting is the Navier-Stokes equations, one of the terms, the convective term that tells how the fluid kind of moves itself with its own momentum, is a quadratic nonlinearity, just like X dot equals X squared. It’s kind of this self-motion.

> **译**：但如果我取X点等于X方，那就会在有限时间内爆破。所以这种二次非线性，这种二次型的反馈，足以导致这个方程爆破。你可以，就像——如果你把这个写下来，你知道的，你可以用经典的微积分基本技巧来求解，然后你就会得到这个有限时间爆破。因此，有一系列偏微分方程具有相同的行为，其中二次非线性——真正有趣的是纳维-斯托克斯方程，其中一项是对流项，它告诉流体如何利用自身的动量移动自己，它就是一个二次非线性，就像X点等于X方一样。这有点像这种自主运动。

Steven Brunton

> **译**：史蒂芬·布伦顿
(01:44:00)
Without diffusion, without viscosity, we think that that should probably blow up to infinity in finite time, have this finite time blow up. But we don’t know if viscosity, if the kind of, you know, internal friction and resistance like honey has, always damps out those blowups before they can happen. My intuition as an engineer is of course they do. Like, if I have a flow where it’s, you know, accelerating, you know, to infinity, that should immediately diffuse into its neighbors. It should create this, like, diffusion into its neighboring fluid and kind of tamp down that growth.

> **译**：在没有扩散、没有粘性的情况下，我们认为它可能应该在有限时间内爆破到无穷大，出现这种有限时间爆破。但我们不知道粘性——那种内部摩擦力和阻力（就像蜂蜜那样）——是否总能在这些爆破发生之前将它们阻尼掉。作为一个工程师，我的直觉是它们当然会。比如，如果我有一个流体流动，它，你知道的，正在加速，你知道的，达到无穷大，那应该会立即扩散到其邻近区域。它应该产生这种，比如，向相邻流体的扩散，并压制这种增长。

Steven Brunton

> **译**：史蒂芬·布伦顿
(01:44:41)
And so I think the math problem is essentially are there any edge cases, any initial configurations of the fluid where you perfectly orchestrate this thing so that it could actually accelerate to infinity in finite time? And then there’s two kind of technical versions of this. One is with no external forcing, and one is with smooth external forcing. Smooth being important because if the external forcing has singularities, then it’s kind of trivial. Like if I force it with a tornado, you know, an infinitely tight tornado, then of course it’s gonna blow up.

> **译**：所以我认为数学上的问题本质上是：是否存在任何边界情况、任何流体的初始构型，能够完美地编排这一切，使其实际上能够在有限时间内加速到无穷大？然后这里有两种技术上的版本。一种是没有外部强迫，另一种是具有平滑的外部强迫。平滑这一点很重要，因为如果外部强迫具有奇点，那么这就有点微不足道了。比如，如果我用龙卷风来强迫它，你知道的，一个无限紧密的龙卷风，那么它当然会爆破。

Lex Fridman
(01:45:14)
The problem as stated has smooth external forcing.

> **译**：如所述的问题具有平滑的外部强迫。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(01:45:19)
There’s four versions of the-

> **译**：有四种版本的——

Lex Fridman
(01:45:20)
Yes.

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(01:45:20)
… on the Clay, yeah, website. One of them being the forced version.

> **译**：……在克雷数学研究所的网站上，是的。其中一个版本是被强迫的版本。

Lex Fridman
(01:45:24)
And that’s the one that was proven.

> **译**：而那个版本已经被证明了。

Steven Brunton

> **译**：史蒂芬·布伦顿
(01:45:26)
And that’s the one that was proven.

> **译**：而那个版本已经被证明了。

Lex Fridman
(01:45:27)
Exactly what was proven, and what are some interesting things about the proof that you saw?

> **译**：到底证明了什么，你所看到的证明有哪些有趣的地方？

Steven Brunton

> **译**：史蒂芬·布伦顿
(01:45:33)
Yeah. So what is proven is that there is this way of orchestrating a smooth kind of external forcing that perfectly cancels out various terms in the equation so that you get this vortex. This can only happen in three dimensions. This is really important, is that-

> **译**：是的。所以被证明的是，确实存在一种编排平滑外部强迫的方式，它能完美地抵消方程中的各项，从而让你得到这个涡旋。这只能在三维空间中发生，这一点非常重要，那就是——

Lex Fridman
(01:45:52)
We should probably say that we’re, we’ve been talking about three dimensions. There’s a big difference between 3D and 2D.

> **译**：我们或许应该说明，我们一直在讨论三维空间。三维和二维之间有很大的区别。

Steven Brunton

> **译**：史蒂芬·布伦顿
(01:45:57)
Yeah. So I mean, when we talk about a fluid, we’re, we usually imagine it in 3D, but there are these kind of analogies or, or simplified 2D flows. Weather on Earth is pretty well approximated as a 2D flow.

> **译**：是的。所以我的意思是，当我们谈论流体时，我们通常在三维中想象它，但也有这些类比或简化的二维流动。地球上的天气被很好地近似为二维流动。

Lex Fridman
(01:46:09)
Yeah, you’ve mentioned somewhere in a talk that I heard that hurricanes are kind of like modeled well in 2D and tornadoes are 3D, and I remember different sort of analogies that you were drawing there.

> **译**：是的，你在我听过的一次演讲中提到过，飓风在某种程度上可以很好地用二维建模，而龙卷风则是三维的，我记得你在那里做过各种不同的类比。

Steven Brunton

> **译**：史蒂芬·布伦顿
(01:46:24)
Yeah. So one of the interesting phenomena in three-dimensional turbulence is you generally have this breakdown of big vortices into smaller vortices, into little itty bitty vortices until eventually they molecularly diffuse into heat. That’s kind of this three-dimensional turbulence cascade. In two dimensions, like weather on Earth, you actually get a reverse cascade, which is why hurricanes form. You actually have little vortices coalescing into medium vortices coalescing into bigger vortices. But so the AI proof of this kind of counterexample that you can have finite blowup basically creates this very, very specialized vortex that in the third dimension is stretching out and thinning it so that it can essentially become infinitely thin.

> **译**：是的。所以三维湍流中一个有趣的现象是，你通常会看到大涡旋分解成小涡旋，再分解成极小的涡旋，直到最后它们分子扩散成热量。这就是那种三维湍流级联。在二维中，比如地球上的天气，你实际上会得到一个逆级联，这就是飓风形成的原因。你实际上会有小涡旋聚合中型涡旋，中型涡旋再聚合更大的涡旋。但是，人工智能对这种反例（即你可以发生有限爆破）的证明，基本上创造了一种非常非常特殊的涡旋，它在第三维度上拉伸并变细，从而使其本质上可以变得无限细。

Steven Brunton

> **译**：史蒂芬·布伦顿
(01:47:16)
The radius gets smaller and smaller and smaller as it stretches out kind of like a figure skater doing a spin. You pull your arms in, you go much, much faster. And there’s this very specialized kind of rate of contraction of this vortex so that the energy in the fluid still remains finite, but at this localized filament the flow kind of blows up and you get infinite vorticity. I was surprised when mathematicians before the AI proof started thinking it was going to be possible to find this counterexample.

> **译**：随着它的拉伸，半径变得越来越小，就像花样滑冰运动员在旋转一样。你把手臂收回来，你就会转得快得多。这种涡旋有一种非常特殊的收缩率，使得流体中的能量仍然保持有限，但在这种局部化的细丝处，流动会发生某种爆破，你会得到无限的涡旋度。在人工智能证明出现之前，数学家开始认为有可能找到这个反例时，我感到很惊讶。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(01:47:47)
Which only started maybe 15 years ago.

> **译**：这大概只始于15年前吧。

Steven Brunton

> **译**：史蒂芬·布伦顿
(01:47:49)
That’s right.

Lex Fridman
(01:47:49)
So-

Steven Brunton

> **译**：史蒂芬·布伦顿
(01:47:49)
It’s, like, relatively recent- … in the grand scheme of things. Yep.

> **译**：在宏大的计划中，这，可以说是相对比较近期的事。是的。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(01:47:52)
Instead of looking for a solution, looking for a counterexample, yeah.

> **译**：而不是寻找解，而是寻找反例，是的。

Steven Brunton

> **译**：史蒂芬·布伦顿
(01:47:55)
Yep. ‘Cause all of our physical intuition tells us diffusion does solve the problem, and so it is, like, very physically counterintuitive.

> **译**：是的。因为我们所有的物理直觉都告诉我们扩散确实解决了这个问题，所以这在物理上非常反直觉。

Lex Fridman
(01:48:03)
In the mathematics world, that’s a really hard problem. Impressive to construct a counterexample. What does it teach to you as an engineer who’s stared and studied at a lot of different natural systems that are fluids? And maybe take that as a step towards what are the equivalent kind of hardness and harder problems yet to be solved in fluids.

> **译**：在数学界，这是一个非常棘手的问题。能构造出一个反例令人印象深刻。作为一名长期凝视并研究各种自然界流体系统的工程师，这给你带来了什么启示？或许可以以此为切入点，谈谈在流体领域中，还有哪些同等难度甚至更高难度的未解之谜。

Steven Brunton

> **译**：史蒂文·布伦顿（Steven Brunton）
(01:48:31)
So it’s a very important math result.

> **译**：所以这是一个非常重要的数学成果。

Lex Fridman
(01:48:33)
Uh-oh.

Steven Brunton

> **译**：史蒂文·布伦顿（Steven Brunton）
(01:48:34)
I’ll say, like-

Lex Fridman
(01:48:35)
But-

Steven Brunton

> **译**：史蒂文·布伦顿（Steven Brunton）
(01:48:36)
… day-to-day engineering fluids and applied math kind of analysis of fluids is almost completely unchanged. Fluids are just as hard to simulate and predict today as they were a month ago or two months ago. And so when I’m trying to actually solve an engineering problem with a fluid, I wanna design an airplane wing or an artificial heart or whatever it is, I’m still having to simulate and predict and manipulate this flow in a very practical way that’s expensive in terms of supercomputer time and wind tunnel resources. And this mathematical theorem and proof are very interesting, but it operates at a regime that’s so non-physical that it doesn’t really affect my day-to-day engineering.

> **译**：……日常的工程流体力学和应用数学层面的流体分析几乎完全没有改变。流体在今天和一个月前或两个月前一样，依然极难模拟和预测。因此，当我试图用流体真正解决某个工程问题时——比如设计飞机机翼、人工心脏或其他什么东西——我仍然不得不以一种非常务实的方式去模拟、预测和操纵这种流动，而这在超级计算机时间和风洞资源方面成本高昂。这一数学定理和证明虽然非常有趣，但它所处的政权（译注：此处 regime 指理论区间或状态范围，引申为特定工况或设定）极其非物理，以至于它并没有真正影响我的日常工程。

Steven Brunton

> **译**：史蒂文·布伦顿（Steven Brunton）
(01:49:25)
There’s still– I don’t know, this is very pithy, but I like to say, you know, we solved the million-dollar math problem. There’s a trillion-dollar engineering problem, which is, like, how do you predict these things in a fast, efficient way and do this inverse design? That’s a much harder problem.

> **译**：这里依然存在——我不知道，这话听起来可能很精炼，但我喜欢这样说：我们解决了那个百万美元的数学问题，但这里还有一个万亿美元的工程问题，那就是：如何以快速、高效的方式预测这些现象并进行这种逆向设计？这是一个难得多问题。

Lex Fridman
(01:49:40)
And you say it’s a trillion dollar because that literally-

> **译**：你说它是万亿美元，是因为字面意思——

Steven Brunton

> **译**：史蒂文·布伦顿（Steven Brunton）
(01:49:43)
Literally.

Lex Fridman
(01:49:43)
… if you solve some of these problems, that’s how much money you’ll make, not ’cause it’s a prize, but, like, there’s industries.

> **译**：……如果你能解决其中一些问题，这就是你能赚到的钱，不是因为有什么奖金，而是因为这里有庞大的产业。

Steven Brunton

> **译**：史蒂文·布伦顿（Steven Brunton）
(01:49:49)
Yeah. And we could say, you know, trillion dollars of possible benefit to humanity of, like, better, faster solutions, lower drag, less emissions, you know, all of it. We have like transportation, defense, health, energy, all of these have, you know, fluids at the very core technology. And so I think those problems are still very hard. And this math result is important in the sense I was talking about earlier, that we don’t know the fundamental character of what is possible in these equations. We don’t even know if the solutions exist. That’s like so fundamental. This is like a baby step towards a much bigger human goal of understanding what’s in an equation in a more practical sense.

> **译**：是的。我们可以说，通过提供更好、更快的解决方案、更低的阻力、更少的排放等，它能为人类带来数万亿美元的潜在收益。无论是交通、国防、健康还是能源，所有这些核心技术都离不开流体。因此，我认为这些问题依然极其艰巨。而这个数学成果的重要性，正如我刚才所说，在于我们此前并不清楚这些方程中所蕴含的可能性的根本特征，我们甚至不知道解是否存在。这实在是太基础了。这就像是向着人类更宏大目标的微小一步，即以更实际的意义去理解方程中蕴含的内容。

Lex Fridman
(01:50:38)
Can you speak to some of the maybe beautiful, fascinating phenomena in the space of fluids that you’ve been thinking about? You mentioned turbulence. What are the big puzzles to sort of solve in this space to understand? You’ve mentioned drag, like air, fluid. What are like the big Millennium Prize type problems that people are thinking about?

> **译**：你能否谈谈流体领域中一些你一直在思考的美妙而迷人的现象？你提到了湍流。为了理解这个领域，需要解决哪些重大难题？你提到了阻力，比如空气、流体。大家都在思考哪些类似于千禧年大奖难题的问题？

Steven Brunton

> **译**：史蒂文·布伦顿（Steven Brunton）
(01:51:03)
I mean, there’s so many. You can break them down into a few categories. So turbulence is very hard because it’s multi-scale.

> **译**：我的意思是，有太多了。你可以把它们归为几大类。湍流之所以非常难，是因为它是多尺度的。

Lex Fridman
(01:51:09)
What is turbulence?

> **译**：什么是湍流？

Steven Brunton

> **译**：史蒂文·布伦顿（Steven Brunton）
(01:51:11)
Turbulence is this phenomena that when you have a complex fluid roiling or mixing and moving kind of like a Da Vinci’s– He has these beautiful drawings of fluids at all of these different scales. All of the scales matter. The big vortices and the medium vortices and the little vortices, all of them actually matter to predict the lift and the drag and the thing. So the gas in this room is a great counterexample. It’s the opposite of turbulence. It is complicated. The molecules are all moving around in a very frenetic way, and there’s a lot of molecules. But that, you know, ten to the twenty-three number of gas particles, all of those individual configurations don’t matter.

> **译**：湍流是一种这样的现象：当复杂的流体翻滚、混合并运动时，就像达芬奇画的那样——他画过许多尺度下流体的精美画作。所有的尺度都很重要。大的涡旋、中等的涡旋和微小的涡旋，对于预测升力、阻力和各种效应来说其实都至关重要。所以，这个房间里的气体就是一个很好的反例。它恰好与湍流相反。它虽然也很复杂，分子在以一种非常狂热的方式四处运动，而且分子数量极其庞大。但那个达到 \(10^{23}\) 数量级的气体粒子，其每一个单独的构型其实并不重要。

Steven Brunton

> **译**：史蒂文·布伦顿（Steven Brunton）
(01:51:59)
We know from thermodynamics, this is like the great success of classical physics, is that there’s a small handful of numbers that actually determine how this gas behaves, you know, temperature, pressure, density. That simple description doesn’t exist for turbulent fluids, for the flow over a wing, the flow inside your heart, for, you know, any– for the flow on a river. All of the scales actually matter. All of the numbers in that simulation actually matter to predict the next, you know, behavior to predict what’s gonna happen. And that makes it fundamentally challenging. So this is actually a great AI problem, is, is there a coordinate system? Is there a set of numbers just like we have for gases, you know, temperature, pressure, density?

> **译**：我们从热力学中知道——这也是经典物理学取得的伟大成功——只有少数几个数值实际上决定了这种气体的行为，比如温度、压力、密度。然而，这种简单的描述并不适用于湍流流体、机翼表面的流动、心脏内部的流动，或者河流中的流动。在湍流中，所有的尺度实际上都很重要。模拟中的所有数据对于预测接下来的行为、预测将要发生什么都至关重要。这使得它具有根本性的挑战性。所以这其实是一个绝佳的人工智能问题：是否存在一个坐标系？是否像我们对待气体那样（有温度、压力、密度），存在一组数值来描述它？

Steven Brunton

> **译**：史蒂文·布伦顿（Steven Brunton）
(01:52:43)
Is there a set of numbers or some representation of a fluid, of a turbulent fluid that allow it to be simply described in a way that is useful for engineering to build, you know, motors and engines and just like we have for, for gas dynamics?

> **译**：是否存在这样一组数值，或者是对湍流流体的一种某种表征，能够以一种简单的方式对其进行描述，并且对工程学有用，从而能够像我们在气体动力学中所做的那样，用来建造马达和发动机？

Lex Fridman
(01:52:57)
So then the interesting question, if it’s a problem for AI, and AI is listening, I’m sure. The solution to that problem, would it– would the path lie through mathematics or through having the AI system sit there and watch some fluid for a while?

> **译**：那么一个有趣的问题是，如果这是一个关于人工智能的问题，而且人工智能肯定也在听——对于这个问题的解决方案，它的路径是通过数学，还是通过让人工智能系统坐在那里观察一会儿流体来找到？

Steven Brunton

> **译**：史蒂文·布伦顿（Steven Brunton）
(01:53:14)
I think yes to both.

> **译**：我认为两者皆是。

Lex Fridman
(01:53:15)
‘Cause fish, they figured it out.

> **译**：因为鱼类就已经弄懂了。

Steven Brunton

> **译**：史蒂文·布伦顿（Steven Brunton）
(01:53:18)
They figured it out. Well, so I think you have the right keyword as coordinates. And I, and I– So that’s kinda why I said both. And I’m not trying to be like trite, but all of our great physics breakthroughs were predated by a coordinate transformation. So Newton’s F equals ma came after we put the sun at the center of the universe instead of the Earth, right? You had to do that coordinate transform first. So I think what– the way I see it is we need to take all of this data, these simulations, these observations of fluids, and what we’re looking for is a simple coordinate system so that the description of that fluid becomes very simple and generalizable, beautiful in a physical sense.

> **译**：它们确实弄懂了。嗯，所以我觉得你抓住了正确的关键词，那就是“坐标”。这也是我为什么说两者皆是的原因。我并不是想说废话，但我们所有伟大的物理学突破，之前都伴随着坐标变换。比如，牛顿的 \(F=ma\) 是在我们把太阳而不是地球放在宇宙中心之后才诞生的，对吧？你必须先做那个坐标变换。所以在我看来，我们需要获取所有这些数据、这些模拟、这些对流体的观测，而我们正在寻找的是一个简单的坐标系，好让对该流体的描述变得非常简单、通用，并在物理意义上展现出美感。

Steven Brunton

> **译**：史蒂文·布伦顿（Steven Brunton）
(01:54:05)
And that is both a brute force, you know, get a lot of data, try a bunch of different coordinate transformations and representations until you find the simplest one that generalizes the best. But there’s also a lot of deep mathematics in what the form of that coordinate transformation might take. In general, if you find a question that really smart people asked, you know, in the ’70s and ’80s, but they hit a wall computationally, that’s very fertile ground right now. So like we know what the form of these coordinate systems probably should take from some fundamental principles. We’ve just never been able to write them down. They’re too complicated to write down.

> **译**：这既是一条暴力破解的道路——获取大量数据，尝试各种不同的坐标变换和表征，直到找到泛化效果最好的最简形式；但同时，这种坐标变换可能采取的形式背后，也蕴含着大量高深的数学原理。通常情况下，如果你发现了一个极其聪明的人在 70 年代和 80 年代提出、却在计算上碰壁的问题，那就是当前最肥沃的科研沃土。因此，从某些基本原理出发，我们大概知道这些坐标系应该长什么样，只是我们从来没能把它们写下来。它们的公式太复杂了，写不出来。

Steven Brunton

> **译**：史蒂文·布伦顿（Steven Brunton）
(01:54:47)
That’s like a perfect problem for AI is, you know, now let’s give it a lot more data, a lot more compute, and see if we can start learning these transformations we know should exist.

> **译**：这就像是人工智能的完美课题：现在，让我们给它更多的数据、更强大的计算能力，看看我们是否能开始学习那些我们明知应该存在的变换。

Lex Fridman
(01:54:58)
Just so I understand, the formation of vortexes, so that’s like a, like, little like tornadoes.

> **译**：为了确保我理解清楚，涡旋的形成，这就有点像……比如一个个小龙卷风？

Steven Brunton

> **译**：史蒂文·布伦顿（Steven Brunton）
(01:55:04)
Little tornadoes.

> **译**：小龙卷风。

Lex Fridman
(01:55:05)
Their formation is– Is that part tricky to understand?

> **译**：它们的形成——这部分很难理解吗？

Steven Brunton

> **译**：史蒂文·布朗顿
(01:55:10)
Yeah, absolutely. And it’s beautiful too. Like, I love watching these videos of, you know, if you shoot two vortices together, they’ll, you know, influence each other and then merge in these very interesting ways, that you have like a red vortex and a blue vortex, and you can see where they merge and join. But they also stretch and fold and, you know, turbulence is chaotic, so the trajectories get tangled like spaghetti. It’s not random. There’s a huge amount of structure, but it is very multi-scale, very, very tangled.

> **译**：是的，绝对是的。而且它也很美妙。比如，我喜欢看这些视频，你知道的，如果你让两个涡旋碰撞在一起，它们会，你知道的，相互影响，然后以非常有趣的方式合并，就像你有一个红色涡旋和一个蓝色涡旋，你能看出它们在哪里合并和连接。但它们也会拉伸和折叠，而且，你知道的，湍流是混沌的，所以轨迹会像意大利面一样纠缠在一起。这并不是随机的。这里有大量的结构，但它是高度多尺度且非常、非常纠缠的。

## How nature computes

Ankur Moitra
(01:55:45)
So one of the things I would wonder, you know, scientifically, I mean, these are really interesting problems, and that was a great explanation. So I’m always curious about what computational problems nature can solve already, right? And there are a lot of examples of this. You know, there’s a famous one with like slime mold finding shortest paths and mazes. In fact, some of the precursors to Navier-Stokes were, you know, like some of Terry Tao’s work on showing that you can have blowup for Navier-Stokes-like equations because they can simulate Turing machines. So I guess I would also wonder what sorts of computational tasks these computations with vortices colliding can do and how that imposes limits on what sorts of coordinate systems ought to exist.

> **译**：所以我想知道的一点是，从科学的角度来看，你知道的，这些确实是非常有趣的问题，刚才那是一个很好的解释。所以我总是对自然界已经能够解决哪些计算问题感到好奇，对吧？这里有很多这样的例子。你知道的，有一个著名的例子，比如黏菌在迷宫中寻找最短路径。事实上，纳维-斯托克斯方程的一些前置研究，你知道的，比如陶哲轩的一些工作，表明你可以为类似纳维-斯托克斯的方程产生爆破（blowup），因为它们可以模拟图灵机。所以我想我也想知道，这些涡旋碰撞的计算能够进行哪些类型的计算任务，以及这如何对应该存在什么类型的坐标系施加限制。

Ankur Moitra
(01:56:33)
‘Cause, you know, you mentioned PV equals nRT. That’s an amazing dimensionality reduction-

> **译**：因为，你知道，你提到了 PV 等于 nRT。这是一个了不起的降维——

Steven Brunton

> **译**：史蒂文·布朗顿
(01:56:39)
Mm-hmm. Yep.

Ankur Moitra
(01:56:39)
… because you don’t keep track of all of these positions and velocities of particles, but there’s just, you know, a small list of numbers that describes a meta state, and that’s it. But if I really had a tremendous reduction, you know, like that in the case of turbulence, then it would seem to me very difficult to compute very interesting things too.

> **译**：……因为你不需要追踪所有这些粒子的位置和速度，而只需要，你知道的，用一小串数字来描述一个宏观状态，这就足够了。但如果我真的进行了一次巨大的降维，你知道的，就像湍流那样的降维，那么在我看来，要计算非常有趣的事情也会变得非常困难。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(01:57:02)
Could it be like the Game of Life, where you have this very simple cellular automata system, and it’s a universal Turing machine, and you can cook up whatever behavior you want in it?

> **译**：它会不会有点像《生命游戏》（Game of Life），在那里你拥有这样一个非常简单的元胞自动机系统，它是一个通用图灵机，你可以在其中炮制出你想要的任何行为？

Ankur Moitra
(01:57:12)
Yeah, that’s, that’s right. I mean, so Game of Life, a lot of times people think about, you know, what are minimal rules to have all of these exotic behaviors, and it’s really shocking how small the rules need to be to get that, right? But I guess, you know, I’m a theoretical computer scientist. One of the biggest exports from our field is really the algorithmic lens.

> **译**：对，就是这样。我的意思是，所以《生命游戏》，很多时候人们会思考，你知道，拥有所有这些奇异行为的最小规则是什么，而规则需要如此之小就能实现这一点，这真的很让人震惊，对吧？但我想，你知道，我是一名理论计算机科学家。我们领域最大的出口之一确实是算法视角。

Ankur Moitra
(01:57:31)
So it’s not just about, you know, computation where you have a well-defined problem and a laptop and you wanna solve it, but it’s also about, you know, computation in the natural world, you know, and what that teaches us about what the rules of nature might be. So, you know, some famous examples of this are things like equilibria in multiplayer games, and Nash equilibrium is a great solution concept. But of course, the fact that it’s hard to compute Nash equilibrium, you know, throws into question, is it really a universal mechanism that explains how people play games?

> **译**：所以它不仅关乎，你知道的，那种你有一个定义明确的问题、有一台笔记本电脑并想要解决它的计算，它还关乎，你知道的，自然界中的计算，你知道的，这向我们揭示了自然规律可能是什么样的。所以，你知道，一些著名的例子就是诸如多人游戏中的均衡之类的东西，而纳什均衡是一个非常好的解的概念。但当然，由于纳什均衡很难计算，你知道的，这就让人产生疑问：它真的是解释人们如何进行游戏的普遍机制吗？

Ankur Moitra
(01:58:06)
There was this amazing quote by Kamal Jain that I really like, which is, “If my laptop can’t find it, then neither can the market.” And, you know, to me, what’s really exciting is the nexus of a lot of these different perspectives. You know, what– when you were describing it, it sounded to me like there are very interesting computational problems under the hood, and that one can kind of get a dual perspective on these things by thinking about how that computation imposes limits on what a good coordinate system ought to look like.

> **译**：卡迈勒·贾恩（Kamal Jain）有一句我很喜欢的精彩名言：“如果我的笔记本电脑找不到它，那么市场也找不到。”而且，你知道的，对我来说，真正令人兴奋的是许多这些不同观点的交汇点。你知道的——当你刚才描述它的时候，在我听来，底层似乎存在着非常有趣的计算问题，通过思考这种计算如何对一个好的坐标系应该是什么样子施加限制，人们可以对这些事物获得一种双重视角。

Steven Brunton

> **译**：史蒂文·布朗顿
(01:58:36)
So I think that’s a really nice way of framing the problem. And I would take two extreme examples. So Earth’s weather and climate systems are actually just complex. They– all the scales do matter. The weather in this zip code matters to me. You know, everything matters. All the variables matter. And you’re right. Like, if I over-reduce that system to, you know, five numbers, then I lose the descriptive capability of what I actually care about. That’s one extreme. The other extreme, let’s think about how, you know, a moth flies or a butterfly or a fruit fly. They are proof by existence that you can interact with an extremely complicated turbulent flow and do very advanced engineering control.

> **译**：所以我认为这是构架这个问题的一种非常好的方式。我会举两个极端的例子。所以地球的天气和气候系统实际上就是复杂的。它们——所有的尺度都很重要。这个邮政编码里的天气对我很重要。你知道的，一切都很重要。所有的变量都很重要。你说得对。比如，如果我把那个系统过度简化为，你知道的，五个数字，那么我就失去了我真正关心的描述能力。这是极端之一。另一个极端，让我们想想，你知道，飞蛾、蝴蝶或果蝇是如何飞行的。它们通过存在证明了你可以与极其复杂的湍流进行交互并进行非常先进的工程控制。

Steven Brunton

> **译**：史蒂文·布朗顿
(01:59:30)
They can control their forces and moments in gusts, in rain. They can live very rich lives, and they presumably don’t have a PhD in fluid dynamics- … or know the Navier-Stokes. They’re probably not running supercomputer simulations. There might be five or six numbers that actually matter to their daily life of maintaining a leading-edge vortex and, you know, stalling their wings to perch and to land. And those are kind of two extreme examples, and I really want to be able to handle both of those. We want to be able to handle the full complexity of truly complex systems, and we want to be able to distill down the absolute bare minimum essentials for fast decisions in those kind of insect extreme cases.

> **译**：它们可以在阵风和雨中控制自己的力和力矩。它们可以过着非常丰富的生活，而且它们大概没有流体力学博士学位——……也不懂纳维-斯托克斯方程。它们可能没有在运行超级计算机模拟。可能只有五六个数字对它们维持前缘涡以及，你知道的，让翅膀失速以进行悬停和降落的日常生活真正重要。这些可以说是两个极端的例子，我非常希望能兼顾这两者。我们希望能够处理真正复杂系统的全部复杂性，并且我们希望能够提炼出绝对最核心的要素，以便在昆虫这种极端情况下做出快速决策。

Steven Brunton

> **译**：史蒂文·布朗顿
(02:00:19)
And biological flyers still dramatically outperform, you know, human-designed fluid systems in many regimes, so we still have a lot to learn about these simple systems.

> **译**：而且在许多情况下，生物飞行器仍然显著优于，你知道的，人类设计的流体力学系统，所以关于这些简单的系统，我们仍然有很多东西要学。

Ankur Moitra
(02:00:33)
So maybe we’re, like, veering into research now, but, you know- … to me, it’s always amazing how nature not only solves very hard optimization problems, it seems to find very robust solutions. And I’m always struck by the fact that, you know, when we model it, we tend to model it assuming we have full knowledge, you know, about what the boundary and initial conditions are for things like Navier-Stokes. But when a bird flies, you know, it doesn’t know all of that. And to some extent, you know, modeling things with uncertainty is really how you reframe the optimization problem to get very, you know, rich and robust solutions. And it’s kind of amazing to me how a lot of everyday examples sort of fit into this.

> **译**：所以也许我们，比如，现在正涉足研究领域，但是，你知道的——对我来说，神奇的不仅是自然界如何解决极其困难的优化问题，它似乎还能找到非常鲁棒的解决方案。我总是深感震撼的是，你知道的，当我们对其进行建模时，我们往往会假设我们拥有关于纳维-斯托克斯等事物的边界条件和初始条件的完全知识。但当一只鸟飞行时，你知道，它并不了解所有这些。在某种程度上，你知道的，用不确定性来对事物进行建模，才是你如何重新构架优化问题以获得非常，你知道的，丰富且鲁棒的解决方案的方式。在我看来，许多日常的例子如何以某种方式契合这一点，简直令人惊叹。

Ankur Moitra
(02:01:14)
I remember, you know, I’m a big baseball fan, and I remember reading a math paper about baseball that when you’ve got an outfielder, you know, once the ball has been hit, a lot of stuff is known. You know, the velocity, the trajectory. You would think the outfielder would just take a straight-line path to where they expected the ball to be. But when you observe outfielders, they don’t take straight-line paths. They take a slight curve to it. So why is that? You know, at least one way to wrap your head around it is that that’s actually a very robust strategy, ’cause when you’re taking a curved path, you can continually reevaluate-

> **译**：我记得，你知道的，我是个狂热的棒球迷，我记得读过一篇关于棒球的数学论文：当你有了一个外野手，你知道的，一旦球被击出，很多事情就是已知的。你知道的，速度、轨迹。你可能会认为外野手会直接走一条直线去他预期的球落地点。但当你观察外野手时，他们并不走直线。他们会走一条略带弧度的路线。那么这是为什么呢？你知道的，至少有一种理解方式是，这其实是一个非常鲁棒的策略，因为当你走一条曲线路径时，你可以持续重新评估——

Ankur Moitra
(02:01:48)
… the trajectory of the ball and then adjust as needed. So there are very interesting solutions that nature finds, but it’s not always obvious what is the right formulation for the optimization problem in the first place, and sometimes modeling it in the case of uncertainty so that you can design solutions that are robust to the fact that you don’t have full system knowledge seems to be an important piece of the picture.

> **译**：……球的轨迹，然后根据需要进行调整。所以自然界能够找到非常有趣的解决方案，但最初什么才是优化问题的正确表述并不总是显而易见的，有时在存在不确定性的情况下对其进行建模，以便你能设计出对你并不完全了解系统这一事实具有鲁棒性的解决方案，这似乎是整个画面中一个重要的部分。

Steven Brunton

> **译**：史蒂文·布朗顿
(02:02:14)
So there’s a fun aside related to this. Insects in particular don’t have the ability to measure their full flow field. They can react to gusts of wind faster than the information that hits their wings, goes to their brain and back to their muscles. So researchers have studied this for decades in biology. And what they’ve found is that there are strain-sensitive neurons embedded on the wings, maybe a few dozen to a few hundred of these in very stereotypical locations. So brother fruit flies will have the same locations of these strain-sensitive neurons, and those strain-sensitive neurons fire when the wing bends in a certain temporal pattern.

> **译**：这里有一个相关的有趣题外话。特别是昆虫，它们没有能力测量完整的流场。它们对阵风的反应速度，甚至快过信息撞击翅膀、传到大脑再返回肌肉的速度。因此生物学研究人员对此进行了数十年研究。他们发现，昆虫翅膀上嵌有应变敏感神经元，在非常刻板的位置上大约有几十个到几百个。因此，果蝇兄弟这些应变敏感神经元的位置是相同的，当翅膀以某种时间模式弯曲时，这些应变敏感神经元就会放电。

Steven Brunton

> **译**：Steven Brunton
(02:03:02)
So it gets hit by a gust of wind, the wing bends, neurons fire, and a local computation is happening in that shoulder muscle of this insect that goes directly back and corrects robustly based on partial information of a system it doesn’t have equations for that is nonlinear and turbulent. So it’s like, again, proof by existence- … of exactly what you’re saying is maybe the robust strategy of actually relying on partial information and uncertainty. They can do more than we can at this point with way less information.

> **译**：所以当它被一阵风吹中、翅膀弯曲时，神经元就会放电，昆虫的那个肩部肌肉中就会发生局部计算，根据它没有方程、非线性和湍流的系统的部分信息，直接返回并强力进行纠正。所以这就像是一个存在性证明——精确印证了你所说的，也许依赖部分信息和不确定性的策略正是强健的策略。在信息少得多的情况下，它们目前能做到的事情比我们还要多。

Ankur Moitra
(02:03:34)
Yeah.

Lex Fridman
(02:03:34)
I have a couple of, I apologize, pothead thoughts, ’cause Alex mentioned black holes. I have a fun thought that maybe the singularity observed with a blowup in Navier-Stokes equations comes into play when we’re, as opposed to airplane wings on Earth, we’re traveling through two connected black holes in a warp drive that we figure out, and then there’s the flow control of spacetime, and that becomes relevant because now you’re in a black hole, hence the singularity. This is the– For people just listening to this, the look Alex just gave me, it hurts my soul. Okay. So moving on to the next topic.

> **译**：我有一些，不好意思，像是嗑药后的胡思乱想，因为亚历克斯提到了黑洞。我有一个有趣的设想，也许当我们在曲速飞行中穿越两个相连的黑洞并找到方法时，纳维-斯托克斯方程爆发时观察到的奇点就会发挥作用，然后就有了时空的流控，这就变得相关了，因为此时你正身处黑洞之中，因此才有了奇点。对于正在收听播客的人来说，亚历克斯刚刚投来的眼神让我感到心灵受创。好吧，那我们进入下一个话题。

Alex Kontorovich

> **译**：Alex Kontorovich
(02:04:13)
But the forcing, you’d need the black hole vortex to also be forced at exactly the right-

> **译**：但这种强迫作用，你需要黑洞涡旋也受到恰到好处的……

Lex Fridman
(02:04:18)
The, yeah, the force. Where’s the force? I mean, at that point-

> **译**：对，这种力。力在哪里？我的意思是，在那一点上——

Alex Kontorovich

> **译**：Alex Kontorovich
(02:04:20)
How do you… Yeah. You could try to ride it. Yeah. There’s a way– You can make something out of this.

> **译**：你怎么……对。你可以试着驾驭它。对。有办法——你可以从中搞出点名堂。

Lex Fridman
(02:04:24)
There’s some non-zero probability that future ass that will listen to this, that guy is the one time he said something that was actually correct. Okay. If it’s okay, a quick bathroom break.

> **译**：未来听这段播客的某个混蛋有一定概率会发现，那家伙当时说的竟然是对的。好吧。如果可以的话，去个洗手间。

Alex Kontorovich

> **译**：Alex Kontorovich
(02:04:37)
Yeah. Sounds good.

> **译**：好的，听起来不错。

## Unique Games Conjecture and complexity theory

Lex Fridman
(02:04:38)
Cool. Ankur, one of my favorite topics is theoretical computer science. You’re one of the world experts in many of its problems. So I’d love to ask you about one of the big problems that’s been solved in this OpenAI drop, which is the Unique Games Conjecture. Can you give people an intuition about what this problem is, why it’s a big deal, and what are some aspects of the proof that are interesting?

> **译**：太好了。Ankur，我最喜欢的话题之一是理论计算机科学。你是这方面许多难题的世界级专家之一。所以我想问你关于这次OpenAI发布中解决的一个重大问题，也就是“唯一对局猜想”（Unique Games Conjecture）。你能为听众直观解释一下这个问题是什么、为什么它如此重要，以及这个证明有哪些有趣的方面吗？

Ankur Moitra
(02:05:03)
Yes, I’d love to. So let me give you a little bit of a background. So let’s start off with complexity theory one oh one. So one of the most important problems in theoretical computer science is the satisfiability problem. So the thing to keep in your mind is imagine you’ve got variables X one to XN, and they can take on either true or false values.

> **译**：好的，我很乐意。那我先为大伙简单介绍一下背景。我们从复杂度理论入门（Complexity Theory 101）开始。理论计算机科学中最重要的问题之一是可满足性问题（Satisfiability Problem）。你需要记住的是，想象你拥有变量 \(X_1\) 到 \(X_N\)，它们可以取“真”（True）或“假”（False）的值。

Ankur Moitra
(02:05:26)
And what I’m gonna do is I’m gonna create a big formula out of them, and usually, the way we do this is with an and of ors. So I start off with a clause that’s, you know, an or, X one or not X three or X seven. So depending on my assignment, that clause might be satisfied as long as at least one of those things is true. And then I take the and of many of these different clauses together. And the question is, if I give you that formula, called a conjunctive normal form formula, you know, can you find a satisfying assignment? So can you find an assignment of X one, X two, up to XN, setting them either to be equal to true or false, so that all of those or clauses are on, so that the entire formula evaluates to true?

> **译**：接下来我要用它们构建一个巨大的公式，通常我们是通过“或”的“与”（and of ors）来实现的。我从一个子句开始，你知道的，比如一个“或”子句：\(X_1\) 或 非 \(X_3\) 或 \(X_7\)。因此，根据我的赋值，只要这些项中至少有一个为真，该子句就可以被满足。然后我把许多这样的不同子句结合起来取“与”。问题是，如果我给你这样一个公式——称为合取范式（CNF）公式，你知道的，你能找到一个满足它的赋值吗？也就是说，你能为 \(X_1\)、\(X_2\) 一直到 \(X_N\) 找到一组赋值（将它们设为真或假），使得所有这些“或”子句都处于开启状态，从而整个公式的值为真吗？

Ankur Moitra
(02:06:16)
So this is the canonical example of a problem that’s easy to check someone else’s answer, but it might be hard to find an answer yourself. So if you told me that it’s satisfiable, all I would do is I’d ask you, “Okay, give me the satisfying assignment.” You tell me what X one is set to, what X two is set to, and I just go clause by clause and check to make sure that you really have satisfied everything. Now, the, you know, the central problem in theoretical computer science is the P versus NP problem. So are problems that are easy to check, is it easy to find their solutions to? And the presumption in our field is that no, it’s not easy, and that’s the basis you know, of a lot of things like cryptography and e-commerce and what have you.

> **译**：这是一个典型的例子：验证别人的答案很容易，但自己寻找答案却可能很难。所以如果你告诉我它是可满足的，我所要做的就是问你：“好吧，把满足赋值给我。”你告诉我 \(X_1\) 被设为什么，\(X_2\) 被设为什么，然后我逐个子句检查，确保你确实满足了所有条件。现在，你知道的，理论计算机科学的核心问题就是 P 与 NP 问题（P versus NP problem）。也就是说，对于容易检查的问题，找到它们的解是否也很容易？我们领域的普遍推测是：不，不容易。这也是密码学、电子商务等许多领域的基石。

Ankur Moitra
(02:07:06)
Now, really, the starting point for getting to something like the unique games conjecture is something called the PCP theorem. So this was a landmark result proved in the nineties. It actually was such a big deal that it made the front page of The New York Times. And the crux of it is really this idea that it’s even robustly hard to fool a verifier. So you start off with a formula, and either it’s satisfiable or not satisfiable, right? And what does that mean? If it’s satisfiable, you can write down an assignment, and I can check one by one that the entire thing evaluates to true. But if it’s not satisfiable, that means someplace you’re lying.

> **译**：现在，通往类似“唯一对局猜想”的真正起点是所谓的 PCP 定理（PCP Theorem）。这是一个在 90 年代被证明的具有里程碑意义的成果。它实际上意义重大，以至于上了《纽约时报》的头版。其核心思想其实就是：即使要愚弄一个验证者，也是极其困难的。你从一个公式开始，它要么是可满足的，要么是不可满足的，对吧？这意味着什么？如果它是可满足的，你可以写下一组赋值，我就可以逐一检查整个公式的计算结果是否为真。但如果它不可满足，那就意味着你在某个地方撒了谎。

Ankur Moitra
(02:07:43)
You write down this purported satisfying assignment, and when I go clause by clause, I’m quickly gonna find one clause that is not true, and that invalidates the whole thing. And I say, “Aha, I caught you. It’s not actually a satisfying assignment.” So the idea behind things like probabilistically checkable proofs, without getting into a lot of the technical definitions, the idea is really gap amplification. So can you start off with a formula that is hard to decide whether it’s satisfiable or not? And can you engineer a new, maybe much bigger formula that’s robustly easy to check in the sense that if it’s satisfiable, it’ll still be satisfiable. You can write down an assignment, and it’ll be fine.

> **译**：你写下了这组声称能满足条件的赋值，而当我逐个子句检查时，我会迅速发现有一个子句并不为真，这就推翻了整个公式。然后我会说：“啊哈，我抓到你了。这其实并不是一个可满足的赋值。”所以，在不深入探讨大量技术定义的情况下，诸如概率可检验证明（Probabilistically Checkable Proofs）之类概念背后的核心思想，其实就是“间隙放大”（gap amplification）。也就是说，你能不能从一个很难判定其是否可满足的公式开始？并且你能不能设计出一个新的、也许大得多的公式，它在可检查性上非常强健——也就是说，如果它是可满足的，它依然是可满足的，你可以写下一组赋值，并且一切正常。

Ankur Moitra
(02:08:29)
But if it’s not, I should actually be able to just flip a few coins, query random variables, check a random clause, and with good probability find that you’re lying. So the point is that with very sublinear inspection, with only constant amount of inspection, I can find that you’re cheating. So this was a momentous result in theoretical computer science because it laid the foundation really for what’s called hardness of approximation. So a lot of algorithms and complexity theory is what do you do when you’re faced with problems that are genuinely hard to solve? And, you know, one of the things we do is we try to approximately solve them. So maybe we can’t find an assignment if there is one that satisfies all the clauses, but can we find one that satisfies many of the clauses?

> **译**：但如果它不可满足，我实际上应该只需要抛几次硬币、查询随机变量、检查一个随机子句，就能以很高的概率发现你在撒谎。所以关键在于，通过极度亚线性的检查（sublinear inspection），只需少量的常数级检查，我就能发现你在作弊。这在理论计算机科学中是一个具有划时代意义的成果，因为它为所谓的“近似难解性”（hardness of approximation）奠定了基础。因此，算法和复杂度理论中的许多内容，都在于当你面对真正难以解决的问题时该怎么办。你知道的，我们采取的方法之一就是尝试近似求解它们。所以也许如果存在一个满足所有子句的赋值，我们找不到它，但我们能找到一个满足许多子句的赋值吗？

Ankur Moitra
(02:09:19)
How large a fraction of the clauses? Now, even there, we would expect problems to become computationally hard after a certain point. It should be that it’s not just that, you know, deciding whether it’s completely satisfiable or not completely satisfiable is hard, but maybe even deciding is it 100% satisfiable or is it only 99% satisfiable. The best case over all assignments satisfy at most 99% of the clauses. That too might end up being hard to decide. So these are what probabilistically checkable proofs give us. In places where we knew that the optimization problem was hard, they tell us that it’s even hard to approximate. And the Unique Games Conjecture is a strengthening of the ordinary PCP theorem because it has to do with a certain type of label cover instance.

> **译**：能满足多大比例的子句？即使在这个问题上，我们也预期计算问题在达到一定程度后会变得困难。不仅“判定它是完全可满足的还是完全不可满足的”这件事情很难，而且可能连“判定它是 100% 可满足的还是只有 99% 可满足的”也很难。在所有赋值中表现最好的情况最多也只能满足 99% 的子句——这一点可能同样难以判定。这就是概率可检验证明带给我们的启示。在我们已知优化问题很难的地方，它们告诉我们，就连求近似解也很难。“唯一对局猜想”是对普通 PCP 定理的加强，因为它涉及特定类型的标号覆盖实例（label cover instance）。

Ankur Moitra
(02:10:10)
It’s a bit technical to go into the details, but the point is that if that version of a probabilistically checkable proof were true, it would have this great organizing effect where it would turn out that for a huge swath of problems, we would actually know what is the best approximation algorithm, and it would be something very simple. So when I started off in the field, the Unique Games Conjecture had been posed, you know, a few years before that, and there was still a lot of debate about whether it should be true or false. And, you know, people worked hard to try and give, you know, proofs of it. People worked hard to try and disprove it.

> **译**：细节上可能有点技术性，但重点在于，如果那种概率可检验证明的版本成立，它将产生一种极好的统筹效果，即对于一大类问题，我们实际上会知道什么是最佳近似算法，而且它会是非常简单的东西。所以当我刚进入这个领域时，唯一对策猜想（Unique Games Conjecture）是在几年前提出的，当时关于它是真是假仍有很多争论。而且，你知道，人们努力去给出它的证明，人们也努力去试图驳倒它。

Ankur Moitra
(02:10:50)
There was this amazing time period, maybe in the 2010s, where there was quite a lot of back and forth and, you know, there would be new results came out that people’s opinions would change whether they believed unique games or not. I like this quip. I forget who said it, so I can’t properly attribute it, but someone told me, “You know, maybe God’s gonna decide whether it’s true or false based on which side is working harder.” Because it really seemed to change year to year. And you know, one of the results, one of the headlining results in the OpenAI drop of proofs was that the Unique Games Conjecture is true. Now, I should mention that this is not without spectacular human progress on it.

> **译**：那是有一段令人惊叹的时期，大概在2010年代，当时有相当多的反复拉锯，你知道的，会有新结果出来，人们对是否相信唯一对策猜想的看法也会随之改变。我喜欢这句妙语，我忘了是谁说的，所以无法准确注明出处，但有人曾对我说：“你知道，也许上帝会根据哪一边更努力工作来决定它是真是假。”因为这看起来确实一年一个样。你知道的，在OpenAI发布的证明结果中，其中一项头条成果就是唯一对策猜想是成立的。现在，我应该提一下，这并不是在没有人类在这一方向上取得惊人进展的情况下发生的。

Ankur Moitra
(02:11:32)
So one of my colleagues at MIT, one of my colleagues at IAS, they both contributed, among other people, to a lot of the major strides. So Dor Minzer and Irit Dinur, they proved a weaker version called the Two-to-One Games Theorem, and this really was a, you know, shot heard round the world in theoretical computer science because at that point, I think a lot of people weren’t sure what was a path forward for Unique Games Conjecture, and I think their work really gave a viable path forward to something that was in the vicinity of unique games. So it sounded like, you know, maybe humans could get there with another 10, 20 years. But, you know, just when OpenAI released the results, it turns out that the Unique Games Conjecture is actually true.

> **译**：因此，我在麻省理工学院的一位同事、我在高等研究院（IAS）的一位同事，以及其他人，都为许多重大进展做出了贡献。Dor Minzer和Irit Dinur证明了一个较弱的版本，称为“二对一博弈定理”（Two-to-One Games Theorem），这在理论计算机科学界真可谓是轰动全球的一声惊雷，因为在那个时候，我认为很多人并不确定唯一对策猜想的前进道路是什么，而我认为他们的工作确实为接近唯一对策猜想的方向提供了一条可行的前进道路。所以听起来，你知道，也许人类再过10年、20年就能达到那个目标。但是，你知道，就在OpenAI发布结果的时候，结果证明唯一对策猜想实际上是真的。

Ankur Moitra
(02:12:19)
So this is quite remarkable because you know, at some points I guess I did find myself on the side of the doubters because Unique Games just sounded too nice to be true because, you know, a lot of work like Prasad Raghavendra’s work, it implies optimal hardness of approximation for so many different types of constraint satisfaction problems that the conclusion just looked to me too strong to be true.

> **译**：所以这相当了不起，因为你知道，有时我确实发现自己站在了怀疑论者这一边，因为唯一对策猜想听起来太美好了以至于不像是真的，因为，你知道，像Prasad Raghavendra的许多工作，它暗示了如此多不同类型的约束满足问题的最佳近似难度，以至于这个结论在我看来实在是太强了、不太可能是真的。

Lex Fridman
(02:12:46)
What did you feel when you found out that night?

> **译**：当你那天晚上得知这个消息时，你有什么感受？

Ankur Moitra
(02:12:49)
Okay. Well, for starters, there were already rumors, you know, in the weeks leading up that OpenAI had solved the Unique Games Conjecture and that it was a true. And these weren’t even just completely arbitrary rumors. One of my colleagues, Dor Minzer, he actually posted a paper where he wrote something in the footnote at the bottom that, you know, “We would have liked to polish this paper more, but because of the rumors that were going around, we feel the need to put out our approach sooner rather than later.” So for me, it was in some sense a bit of a relief that the results were finally out there. Now they’re not very readable papers. It’s not like you can point to them and really quickly identify what’s a new key idea.

> **译**：好的。首先，在消息公布前的几周里，就已经有传言说OpenAI已经解决了唯一对策猜想，并且它是真的。这些甚至不仅仅是完全随意的传言。我的同事Dor Minzer实际上发表了一篇论文，他在底部脚注中写道：“我们本想把这篇论文润色得更好一些，但由于流传的谣言，我们觉得有必要尽早公开我们的方法。”所以对我来说，在某种意义上，结果终于公布了算是一种解脱。现在，这些论文并不是那么好读的，你不可能指着它们并迅速找出什么是新的关键想法。

Ankur Moitra
(02:13:35)
But I’m glad that they’re out there because now we can move forward on the next phase, which is digesting those proofs and figuring out where the field moves after that. Now, in terms of how did I feel that night, you know, as Alex mentioned, we, you know, we all had a drink in hand. And then I saw, you know, on my phone the news that that these proofs had dropped. And you know, people kept up coming and talking to me at the gala, but it’s already hard to socialize as a mathematician- … let alone, you know, when you have math you really want to read.

> **译**：但我很高兴它们发布了，因为现在我们可以进入下一阶段，那就是消化这些证明，并弄清楚该领域在此之后将走向何方。至于我那天晚上的感受，正如亚历克斯所提到的，我们当时都手里拿着一杯饮料。然后我在手机上看到了这些证明发布的消，息。你知道，在晚会上不断有人来跟我说话，但作为数学家，社交本来就很难……更不用说，你知道，当你手里有非常想读的数学论文时。

Ankur Moitra
(02:14:08)
So it was doubly hard. The other funny thing about it was, you know, I was in New York already, so I took it as an opportunity before the gala to visit a lot of people I knew at NYU. And I just happened to be meeting with Subhash Khot, the one who introduced the Unique Games Conjecture. And I just so happened to ask him, you know, just a few hours before the gala, before the OpenAI paper is released, “Subhash, what would you do, you know, if they release a positive proof of Unique Games? Are you gonna read it?” And he told me, “No.” Which, you know, that’s a lot of people’s reactions, unfortunately. It’s just kind of true that there are these grand challenges we work on, and sometimes when they get solved, you know, sometimes it feels like, you know, someone has stolen your thunder.

> **译**：所以这可以说是难上加难。另一件有趣的事是，我当时已经在纽约了，所以我以此为契机，在晚会开始前去拜访了许多我在纽约大学认识的人。我恰好去见了提出唯一对策猜想的Subhash Khot。我恰好在晚会开始前几个小时、在OpenAI论文发布前问他：“Subhash，如果他们发布了关于唯一对策猜想的阳性证明，你会怎么做？你会去读它吗？”他告诉我：“不会。”不幸的是，这也是很多人的反应。这在某种程度上确实是真的：我们致力于解决这些宏大的挑战，有时当它们被解决时，你知道，有时感觉就像是有人抢了你的风头。

Ankur Moitra
(02:14:59)
You know, it’s not like people didn’t have ideas about how to solve the Unique Games Conjecture, and I bet you those blueprints would have panned out if we’d given them more time. I think the other thing I worry is that, you know, that we lose out on the human effort of trying to reach those solutions to begin with. You know, math is not just about what is the furthest I can reach with the current set of tools I have. Is it a convex hull? Is it a subgroup? I don’t know. But, you know, sometimes when it’s a human-driven solution, we learn a lot more in the process.

> **译**：你知道，并不是说人们对如何解决唯一对策猜想没有想法，我敢打赌，如果我们有更多时间，那些蓝图是会成功的。我认为我担心的另一件事是，我们失去了试图寻找这些解决方案的人类努力过程。你知道，数学不仅仅是用我现有的工具集所能达到的最远距离是什么——是凸包？还是子群？我不知道。但是，你知道，有时当这是一个由人类驱动的解决方案时，我们在过程中能学到更多东西。

Ankur Moitra
(02:15:35)
So I worry about the fact that there were these great landmark problems, field-defining problems that a lot of people were reaching towards, and that decisive progress was made, you know, and the results all dropped in one night, and that people lose their enthusiasm for going down those paths. And I wonder if we’d given those people that space to go down those paths, what other exciting things we would have discovered. So I think one of the things I mentioned, you know, we were all trying to process it at MoMath and, you know, there were a lot of really nice talks. Not all of them went up on YouTube. Some of them were, you know, about benefactors and awards named after them.

> **译**：所以我担心的是，曾有这些伟大的里程碑式问题、定义该领域的问题，许多人都在为之努力，并且取得了决定性的进展，然而结果却在短短一个晚上全部公布，人们对探索这些路径的热情也随之消退。我在想，如果我们给那些人空间去探索这些路径，我们本会发现其他什么令人兴奋的事情。所以我想我提到的其中一件事是，我们在国家数学博物馆（MoMath）都在努力消化这一切，并且有很多非常精彩的演讲。并不是所有的演讲都上传到了YouTube。其中一些是关于捐赠者以及以他们名字命名的奖项。

Ankur Moitra
(02:16:11)
And the thing I kept coming back to is this idea that, you know, why do you do math in the first place is to play and learn about the world. And we saw so many manifestations of it that night.

> **译**：而我不断回想起的一点是：你最初做数学的原因，是为了玩耍和了解这个世界。我们在那天晚上看到了这一点的诸多体现。

Ankur Moitra
(02:16:23)
You know, because there were awards named after people who, you know, why were they donating to the museum was because they wanted their kids to have a place to play with mathematical ideas and learn about the world. It was also the opening of an Escher exhibit, and what a great visual of, you know, what happens when we play with mathematical concepts, right? And so it felt to me that in this moment, it’s really important to remember as we’re going through all of this change together, as we don’t know what the future holds, what AI and mathematicians’ collaboration will look like in the future, what hiring will look like, that the reason we all got into it was because we were very curious.

> **译**：你知道，因为有些奖项是以某些人的名字命名的，他们捐赠给博物馆的原因，是希望他们的孩子能有一个地方去摆弄数学理念、了解这个世界。这也是一个埃舍尔（Escher）展览的开幕式，这是一个多么棒的视觉展现，展示了当我们玩味数学概念时会发生什么，对吧？因此在我看来，在这个时刻，非常重要的一点是，当我们共同经历所有这些变革、不知道未来会怎样、不知道人工智能与数学家的合作在未来会是什么样、招聘会是什么样的时候，我们必须记住：我们所有人最初踏入这一领域的原因，是因为我们充满好奇心。

Ankur Moitra
(02:17:06)
You know, we wanted to understand the world, and mathematicians are very good at abstracting things. You know, they don’t just understand one little piece, but they find some abstraction and some set of definitions that turns out to be unreasonably powerful in some other corner of mathematics. So I think it’s really important, whatever the future holds, to make sure that we organize our field in a way where we still encourage people to play with ideas. I don’t know what kind of reward system will work, but, you know, when I look out and I talk to young people in the field, they have a lot of anxiety.

> **译**：你知道，我们想要理解这个世界，而数学家非常擅长抽象事物。你知道，他们不仅仅是理解某一个小小部分，而是寻找某种抽象和一套定义，事实证明，这在数学的另一个角落里具有莫大的威力。所以我认为，无论未来如何，确保我们以一种仍然鼓励人们去探索各种想法的方式来组织我们的领域，这是非常重要的。我不知道什么样的奖励系统会管用，但是，你知道，当我放眼望去并与该领域的年轻人交谈时，他们感到了很大的焦虑。

Ankur Moitra
(02:17:41)
You know, they hear a lot of stories even about people they know, you know, running harnesses to, you know, scrape the web for open problems, to dump as many papers as they can to flood arXiv. I don’t know if that’s a good strategy. It doesn’t seem like it is, but it certainly doesn’t feel like fun to me. It doesn’t feel like we’re playing with ideas and learning about the world, and that’s sad. I just wanna get back to the things I really enjoy.

> **译**：你知道的，他们甚至听说过很多关于他们认识的人的故事，你知道的，运行各种程序去抓取网络上的开放问题，尽可能多地倾倒论文来用 arXiv 灌水。我不知道这是否是一个好策略。这似乎不是，但这绝对让我觉得索然无味。这感觉不像是在和创意玩耍、了解这个世界，这太令人难过了。我只是想回到那些我真正享受的事情上去。

Ankur Moitra
(02:18:12)
The other thing maybe I just wanna add in there too is, like, you know, it’s a big identity crisis for a lot of people ’cause, you know, some people view themselves more as problem solvers, and that can feel very comforting, that you can draw a little circle around the types of problems you work on, the types of techniques you use, the types of problems you care about. And that feels very comforting because the rest of the world is messy and you’ve got blinders on. This is the part that I care about. Now, I think, is the time to remove those blinders because I just don’t find that to be a productive way to do it.

> **译**：另一件我可能想补充的事情是，对于许多人来说，这是一场巨大的身份危机，因为，你知道的，有些人认为自己更像是问题解决者，这会让人感到非常安心，你可以为你所从事的问题类型、你所使用的技术类型、你所关心的问题类型画一个小小的小圈子。这让人感到非常安心，因为外面的世界一团糟，而你戴着眼罩。这就是我关心的部分。现在，我认为是时候摘下这些眼罩了，因为我只是觉得这不是一种高产的工作方式。

Ankur Moitra
(02:18:46)
You know, we love playing and learning about the world around us, and it’s important to remember as, you know, a young mathematician, are you smarter than you are curious, or are you more curious than you are smart? It’s very important to be more curious than anything else.

> **译**：你知道的，我们热爱玩耍和了解我们周围的世界，作为一名年轻的数学家，记住这一点很重要：你是比你好奇更聪明，还是比你聪明更好奇？最重要的是要比任何事情都更好奇。

Lex Fridman
(02:19:01)
And you mentioned fun. There could be another perspective of it, of more about the struggle from my out– maybe outsider perspective is some of the most fun in the moment sure feels like struggle. I’ve talked to a lot of Olympic gold medalists. A lot of them feel something approximating depression after they win the gold medal because it’s like you have given everything, and you realize everything you’ve given is now over.

> **译**：你提到了乐趣。从我这个也许是局外人的角度来看，关于奋斗可能还有另一种视角，那就是在当下，最有趣的时刻往往感觉就像是奋斗。我采访过很多奥运会金牌得主。他们当中有很多人在赢得金牌后会感到一种接近抑郁的情绪，因为这就好像你已经付出了所有，而你意识到你所付出的一切现在都已经结束了。

## How mathematicians think

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇（Alex Kontorovich）
(02:19:32)
Thirty years ago, there was a documentary of Andrew Wiles, and there’s a great scene, I think they even run it right at the very beginning to your gold medalist, you know, what do you do once you’ve won the thing? He’s sitting there at his desk, and he’s describing the moment when he realizes what the solution is, not his initial announcement, which was flawed, and then for many months, he was trying to correct it, and he finally saw how to do it. And he’s trying to say, you know, “I will never again in my life have a moment as powerful as the moment that I experienced at this desk that day,” and he’s choking up. You can’t get the words out. So that– Can you get that if you press the button and it gave you the solution? Absolutely not. So exactly to both of your points, like the journey, you know, if you see a giant hill, a giant mountain, and you say, “One day I’m gonna get to the top of that,” and you start training for it, and you’re sort of doing little by little, whatever, and then a helicopter lands and just drops you at the top.

> **译**：三十年前，有一部关于安德鲁·怀尔斯（Andrew Wiles）的纪录片，其中有一个非常棒的场景，我想他们甚至在最开始就把这个镜头放给了你们这些金牌得主，你知道的，当你赢了之后你该怎么办？他坐在办公桌前，描述了他意识到解决方案是什么的那一刻，不是他最初的那个有缺陷的公告，然后在好几个月的时间里，他一直在试图修正它，最后他终于明白了该怎么做。他试图说，你知道，“我这一生中再也不会有比那天在这个书桌前体验到的那一刻更有力量的时刻了，”他哽咽了。他说不出话来。所以，如果你按下按钮它就直接把答案给你，你能得到那种感觉吗？绝对不能。所以，完全印证你们两人的观点，比如这段旅程，你知道的，如果你看到一座巨大的山丘、一座巨大的山脉，然后你说：“总有一天我要登上顶峰，”然后你开始为之训练，你一点一点地做着各种事情，然后一架直升机降落并直接把你扔在山顶。

Lex Fridman
(02:20:40)
Can you actually speak to that? The interesting thing about Andrew Wiles and a little bit about Grigori Perelman as well is working alone for a prolonged period of time. What do you make of that? How common is that in mathematics of sitting there and grinding a problem for, in his case, seven years?

> **译**：你能具体谈谈这个吗？关于安德鲁·怀尔斯以及格里戈里·佩雷尔曼（Grigori Perelman），一个有趣的事情是长时间地独自工作。你怎么看？在数学领域里，像他那样坐下来、在一道难题上死磕七年，这种情况有多普遍？

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇（Alex Kontorovich）
(02:20:59)
Until the 20th century, almost every math paper that had ever been written was written, you know, had one author. I think now the median is two in mathematics, and so we’re not a lab science. It really is a solitary process. Now, see, the things that I give my graduate students to do are not the things that I’m working on, sort of by design.

> **译**：直到 20 世纪，几乎每一篇写就的数学论文都是由单作者完成的。我想现在数学界的中位数是两个作者，所以我们不是一门实验室科学。这确实是一个孤独的过程。现在，你看，我交给我的研究生去做的事情，按设计来说，并不是我正在研究的事情。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇（Alex Kontorovich）
(02:21:20)
I want them to have their own field. I wanna open doors for them. It’s different in different fields, right? So when they have a success, it really should be their success, even if I’ve sort of– I had an idea that this would go somewhere and they executed on it, that’s theirs. But in terms of sitting there for– The paper that I put out a month ago is something I’ve been thinking about for 10 years. It’s a five-author paper. Over those 10 years, we made incremental progress to the point where we finally, you know, had a solution, and that paper was an instance of there’s a phenomenon here, and I don’t understand what it is. It wasn’t, “Here’s a problem, solve it.” Like, we could not, at the start of the project, give you the Lean, formalized statement that needs a sorry.

> **译**：我希望他们有自己的领域。我想要为他们打开大门。在不同的领域情况有所不同，对吧？所以当他们取得成功时，那真的应该是他们的成功，即使我有点——我曾有一个想法，觉得这会有所发展，而他们将其付诸实践，那也是他们的成果。但就坐下来而言——我一个月前发表的那篇论文是我思考了 10 年的东西。这是一篇五作者的论文。在这 10 年里，我们取得了渐进式的进展，直到我们最终，你知道的，得到了一个解决方案，那篇论文就是一个例子：这里有一个现象，而我不明白它是什么。它并不是“这里有个问题，去解决它”这样的模式。就像我们在项目开始时，无法给你提供那个需要写 `sorry` 的 Lean 形式化陈述一样。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇（Alex Kontorovich）
(02:22:07)
Like, you discover what the statement is through the process of hacking away at the problem little by little until you see enough of it to say, “This is how it comes together.”

> **译**：就像你通过对问题一点一点地进行剥茧抽丝的过程来发现陈述到底是什么，直到你看清了足够的面貌并说：“事情就是这样拼凑在一起的。”

Lex Fridman
(02:22:17)
Actually, that makes me think, can you actually describe your thinking process of how you think through really hard problems? Is there some aspects to it that are interesting, like a lot of coffee in the morning, at night, alone, brooding with a cigar or together at a whiteboard with others? Is there some interesting color, texture, insights you can give?

> **译**：实际上，这让我想到了，你能不能描述一下你思考真正困难问题的思维过程？其中是否有某些有趣的方面，比如早晨或夜里喝很多咖啡，独自一人，叼着雪茄沉思，或者和别人一起在白板前讨论？你能给出一些有趣的色彩、质感或洞见吗？

Ankur Moitra
(02:22:45)
Sure. I think, I think a lot through world models in some way. So, you know, I have some mental model of how I think results in some sub-area go, and I think that colors a lot of how I see surrounding areas too. So for me, a lot of my work is really about, you know, building bridges between algorithmic thinking and other problems that usually aren’t studied through that same algorithmic lens. So I think when I first started as a advisor, I sort of made the mistake that I gave students questions that were 100% in my area. And the problem then was, you know, when they would come back and they’d have an idea, I could shoot it down very quickly, and I was either right or I was wrong, but either way, no one was having any fun.

> **译**：当然。我想，我在某种程度上通过世界模型来进行大量思考。所以，你知道的，我对某个子领域的结果是如何运作的有一些心理模型，我认为这也在很大程度上影响了我对周边领域的看法。所以对我来说，我的很多工作实际上都是关于在算法思维与通常不会通过这种算法视角进行研究的其他问题之间建立桥梁。所以我想，当我刚开始当导师时，我有点犯了一个错误，那就是我给学生的问题 100% 都在我自己的领域内。当时的问题是，你知道的，当他们回来并提出了一个想法时，我可以非常快地把它否定掉，我是对的还是错的，但无论如何，没有人觉得好玩。

Ankur Moitra
(02:23:34)
You know, over time, what I started to do was I would give students questions that were 10, 20 degrees off from my own area, things that I wanted to understand better myself, papers that I thought were important that I just hadn’t had time to sit down and read, and then I have the student explain the result to me. And what’s fun is we would go through that process together, not, you know, by printing out the paper and going through it line by line, but trying to reverse engineer: why do we think this works in the first place? And there’s so many details that once you get the feel for it, you kind of have the sense that they ought to work out.

> **译**：你知道的，随着时间的推移，我开始做的是，我会给学生提出一些离我自己的领域有 10、20 度偏差的问题，那些我自己也想更好地理解的事情，那些我认为很重要但我自己一直没时间坐下来阅读的论文，然后我让学生向我解释研究结果。有趣的是，我们会一起经历这个过程，不是通过打印出论文并逐行阅读，而是尝试进行逆向工程：为什么我们认为这在首先能够行得通？有这么多的细节，一旦你有了这种感觉，你就会有一种它们应该能行得通的直觉。

Ankur Moitra
(02:24:09)
But at least in important papers, there are one or maybe even more than that, key ideas that really change your perspective, “Oh, this really might be doable.” So what I found was, you know, as soon as we start trying to understand one of these results, we find our own way of looking at things, and then it’s not long after we find some other questions that we now think are approachable because we found our own way of organizing our thoughts. So that’s often the way I do it is the earlier that I can have the student in the driver’s seat, not necessarily with a well-defined question-

> **译**：但至少在重要的论文中，有一个或者可能不止一个关键想法，它们真的能改变你的视角，“哦，这真的可能是可行的。”所以，我发现，你知道的，一旦我们开始试图理解这些结果之一，我们就会找到自己看待事物的方式，不久之后，我们就会发现其他一些我们现在认为可以着手解决的问题，因为我们已经找到了自己组织思绪的方式。所以这通常是我采用的方法：越早让学生坐在驾驶座上，不一定非要带着一个定义明确的问题——

Ankur Moitra
(02:24:45)
But with them teaching me something and them being responsible for distilling and digesting and abstracting it down to its essence. You know, reasoning through with them analogies that aren’t meant to literally be true, but help us figure out what to expect in neighboring areas. You know, then it feels like they bring a unique perspective, and we’re off to the races. So for me, in a lot of ways, the technology is only gonna enable that kind of work because it means that a much richer set of problems are approachable. You know, for me, when I find experts in related areas that can really explain things in my own language, I hold onto them for dear life because, you know, they can speak the gospel.

> **译**：而是让他们教我一些东西，并由他们负责将其提炼、消化并抽象到其本质。你知道的，与他们一起推演那些并非字面真实、但能帮我们弄清楚在邻近领域中期待什么的类比。你知道的，那样的话，他们就会带来独特的视角，然后我们就全速前进。所以对我来说，在很多方面，这项技术只会促进那种工作，因为这意味着一套更加丰富的问题变得可以攻克了。你知道的，对我来说，当我在相关领域找到能真正用我自己的语言解释事物的专家时，我会死死抓住他们不放，因为，你知道的，他们能讲出至理名言。

Ankur Moitra
(02:25:28)
They can tell me how this area is organized and explain it in my own language. But now, you know, I have technology that can do that too, and it also feels a bit sad that you lose that human element that was there once before. I think also students have so much anxiety about, you know, what publications are gonna look like that one of the hardest parts is, you know, when I’m thinking about a project, I’m really trying to think about it in a sort of multi-year time horizon because I have some meta vision that I wanna realize, like how can we use learning theory techniques in quantum many-body systems? And there are a lot of stepping stones on route to that, but some of the most exciting problems are, you know, many years out.

> **译**：他们可以告诉我这个领域是如何组织的，并用我自己的语言向我解释。但现在，你知道的，我有了能做到这一点的技术，同时这也让人感到有点难过，因为你失去了以前存在的那种人类元素。我认为学生们对未来的论文发表会是什么样子也有很大的焦虑，你知道的，最难的部分之一是，当我考虑一个项目时，我真的在试图用一种多年的时间跨度来思考它，因为我有一些想要实现的宏观愿景，比如我们如何将学习理论技术应用到量子多体系统中？在实现这一目标的途中有很多踏脚石，但其中一些最令人兴奋的问题，你知道的，是好几年后的事。

Ankur Moitra
(02:26:12)
But students are so worried about the incoming AI tidal wave, you know, the future of work, universal basic income. Are any of us gonna have jobs? That they’re really thinking in three- and six-month horizons, and then it’s hard to find problems that we both care about just because- You know, we’re thinking about different worlds.

> **译**：但学生们非常担心即将到来的AI浪潮，你知道的，未来的工作，全民基本收入。我们当中还会有人有工作吗？以至于他们真正思考的是三到六个月的时间跨度，然后就很难找到我们俩都关心的、仅仅因为——你知道的，我们在考虑不同的世界而共同关注的问题。

Lex Fridman
(02:26:33)
You don’t think we should encourage them to continue to think long term? I mean, I understand that-

> **译**：你觉得我们不应该鼓励他们继续做长期思考吗？我的意思是，我理解——

Ankur Moitra
(02:26:37)
Oh, I do, but they don’t always listen to you. I mean, I don’t know if I’m right or wrong. You know, maybe AI will solve all of our problems, but it seems like the only ones that are actually worth us working on at this moment in time are the ones we’re still gonna care about in a bunch of years, and you should only be working on future-proof problems. If you’re working on things that, you know, you’re in a rush because you think the next generation of models will definitely solve those problems, then maybe just go on vacation and don’t solve that problem.

> **译**：哦，我是这么做的，但他们并不总是听你的。我的意思是，我不知道我是对还是错。你知道的，也许AI会解决我们所有的问题，但似乎此时此刻真正值得我们去解决的问题，是我们几年后依然会关心的那些问题，而且你只应该研究经得起未来考验的问题。如果你在研究那些——你知道的，因为你认为下一代模型肯定能解决这些问题而感到匆忙，那也许直接去度假、不用去解决那个问题就好了。

Lex Fridman
(02:27:07)
Yeah. Can you speak to how you think– You work with a lot of natural systems. What are the interesting insights that could be pulled out of these natural systems?

> **译**：是的。你能谈谈你是如何思考的吗？你研究过很多自然系统。从这些自然系统中可以提炼出哪些有趣的洞见？

Steven Brunton

> **译**：史蒂芬·布伦顿（Steven Brunton）
(02:27:17)
So I find a tension between focusing very hard on an engineering problem I’m trying to solve, which can be very singular. You put on blinders, you only think about this problem, and then giving yourself the kind of mental freedom to look around and just observe and be curious. Very often you find the solution when you turn over a rock and when it’s not something you’re thinking about, you know, with the full front of your mind, but in the side of your mind. If you’re looking at a problem, you know, through your peripheral vision, you have a much better chance of solving it sometimes.

> **译**：所以我发现，一方面是要非常专注于我试图解决的一个工程问题，这可能非常单一，你戴上眼罩，只考虑这个问题；另一方面是要给自己那种环顾四周、只是观察和保持好奇心的心理自由。通常情况下，当你掀开一块石头、当它不是你全神贯注思考的事情时——而是从脑海的边缘去思考，你往往能找到解决方案。如果你用余光去看一个问题，有时你会有更好的机会解决它。

Steven Brunton

> **译**：史蒂芬·布伦顿（Steven Brunton）
(02:27:55)
And so this is a constant balance for me is observing all of the fields that I don’t work in and all of the nature that I don’t understand and all of the things that I’m curious about, but then also having very focused problems that you don’t relent, you don’t let go. And I– this must be true for all of us. We– I’ve heard from both of you, you know, focus problems you’ve been working on for years and decades that you haven’t let go of. But presumably that is informed by a million other pieces of information that you happen to pick up through interesting conversations and interesting-

> **译**：所以对我来说，这是一个持续的平衡：观察所有我未曾涉足的领域、所有我不理解的自然以及所有我好奇的事物，同时也要有非常专注、绝不松懈、绝不放弃的问题。这——这一定是我们所有人都认同的。我们——我从你们俩身上都听到过，你知道的，你们一直在研究、数十年来都没有放弃的专注问题。但据推测，这受到了一百万其他信息的启发，这些信息恰好是通过有趣的对话和有趣的——

Lex Fridman
(02:28:31)
Do you have example? ‘Cause it sounds like neighboring areas is a common theme. Do you have examples of things you’re like, you’re– the curious peripheral vision of your brain went, “Oh, okay, that’s an interesting system, might be relevant,” and then ended up being so or maybe in the future will?

> **译**：你有什么例子吗？因为听起来相邻领域是一个共同的主题。你有没有这样的例子：你的大脑带着好奇的余光，心想，“哦，好吧，这是一个有趣的系统，可能具有相关性”，然后最终证明确实如此，或者也许在未来会如此？

Steven Brunton

> **译**：史蒂芬·布伦顿（Steven Brunton）
(02:28:48)
So for me as a fluid dynamicist, biology and its messiness and complexity- … and also material science and its messiness and complexity are neighboring in a way that’s very fruitful. I learn a lot from- … from both of those fields, and a lot of the kind of basic math that we develop to handle complexity does seem to transfer, and sometimes you have an idea just because you see something is possible or you start to develop something and you can explain something that we didn’t understand before. But I think for me, biology and fluids and materials have this really interesting kind of commonality of multi-scale, non-linear, messy, nebulous objectives, things like that.

> **译**：所以对我来说，作为一个流体力学家，生物学及其杂乱性与复杂性——……还有材料科学及其杂乱性与复杂性，以一种非常富有成果的方式彼此相邻。我从这两个领域学到了很多东西，我们为处理复杂性而开发的大多数基础数学似乎确实可以迁移，有时你产生一个想法，仅仅是因为你看到某事是可能的，或者你开始开发某种东西，并且你能够解释一些我们以前不理解的事情。但我认为对我来说，生物学、流体和材料具有这种非常有趣的、多尺度、非线性、杂乱且模糊的目标的共同点，诸如此类。

Lex Fridman
(02:29:30)
By the way, on that topic, do you think there’s hope that AI can have some significant breakthroughs in the messy world of biology?

> **译**：顺便问一下，关于这个话题，你认为AI在杂乱的生物学世界中取得重大突破有希望吗？

Steven Brunton

> **译**：史蒂芬·布伦顿（Steven Brunton）
(02:29:40)
I certainly hope so, and I think so. There are large efforts in biology to collect very large data sets and to understand complexity in systems, so the connectome where you have the full wiring diagram of the brains of insects. It looks like we will start to have connectomes of other animals, and eventually it’ll be probably like genomes where, you know, it is cheaper and more accessible.

> **译**：我当然希望如此，我也这么认为。生物学领域目前正在做出巨大努力，以收集非常庞大的数据集并理解系统中的复杂性，比如连接组学，你可以获得昆虫大脑的完整接线图。看起来我们将开始获得其他动物的连接组，最终它可能就像基因组一样，你知道的，变得更便宜、更容易获得。

Lex Fridman
(02:30:06)
I have this, like, feeling that we’ll find out, speaking to the resilience of, you know birds being resilient, that in order to understand how the human biology system works, you have to, like, pull that thread, and you’re gonna have to understand how the entirety of life on Earth emerged and functioned as an entire, like, mechanism. Like, it’s all tied together. Like, you can’t replicate– Like, it’s ridiculous what happens with humans. From a single cell, this whole thing goes. It builds, and the intelligence that’s built into the whole building mechanism in the first few days, weeks, months of life, this whole thing is like I think could be, like, many orders of magnitude more complex than some of the hard mathematics problems that we’ve been talking about.

> **译**：我有一种感觉，我们会发现——说到鸟类的韧性，为了理解人类生物学系统是如何运作的，你必须像抽丝剥茧一样去探究，你将不得不理解地球上生命的整体是如何作为整个机制涌现并运作的。就像，这一切都是连在一起的。就像，你无法复制——人类身上发生的事情太离谱了。从单个细胞开始，整个东西就运转起来了。它在构建，在生命最初的几天、几周、几个月里，内置于整个构建机制中的智能，整个这一切——我认为可能比我们一直在讨论的一些困难数学问题要复杂好几个数量级。

Lex Fridman
(02:30:58)
Again, I suspect if turbulence is hard, like whatever the hell is going on in here, I don’t mean the brain, I mean, like, the fluids around the brain, the whole thing, the immune system, all of it, the– everything interconnected together, and I am very deeply connected to the history of the bacteria that was here billions of years ago. I suspect the complexity of the entirety of the mechanism of life on Earth is many, many, many orders of magnitude higher than any system that we– that is amenable to AI today. Just a thought. Sorry.

> **译**：再说一次，我怀疑如果湍流很难的话，不管这里面到底在发生什么——我不是指大脑，我是指，比如大脑周围的流体、整个东西、免疫系统、所有这一切，所有东西都紧密相连，而且我与几十亿年前这里的细菌的历史有着非常深厚的联系。我怀疑地球生命整体机制的复杂性，要比当今AI能够应付的任何系统高出很多很多很多个数量级。这只是一个想法。抱歉。

Steven Brunton

> **译**：史蒂芬·布伦顿（Steven Brunton）
(02:31:40)
No, I tend to agree.

> **译**：不，我倾向于赞同。

Lex Fridman
(02:31:41)
Okay.

Steven Brunton

> **译**：史蒂芬·布伦顿（Steven Brunton）
(02:31:42)
I think you’re right. Like, it’s incredible to just imagine all of the complexity and scales that inside one cell, it’s a whole city. It’s a whole infrastructure. You know, one of your neurons has garbage collection and power production and information pro– like, the whole thing is, at every single scale, is beyond our ability to possibly fathom. You’re absolutely right. And I think that’s what makes it so interesting, and it is related to math in the sense that finding the right scale where we have any hope at all, and there is something interesting that we can use to understand that, that whole picture, I think that’s very fascinating and that up until now has been a human endeavor of finding the bits that are interesting and understandable in this mess of complexity.

> **译**：我想你是对的。光是想象一个细胞内部的所有复杂性和尺度，它就是一个完整的城市，是一个完整的基础设施，这简直令人难以置信。你知道的，你的一个神经元有垃圾收集、能量产生和信息处理——整个东西，在每一个单一的尺度上，都超出了我们可能理解的能力。你是完全正确的。我认为正是这一点让它变得如此有趣，它在某种程度上与数学有关，即找到合适的尺度，使我们有任何成功的希望，并且有一些有趣的东西我们可以用来理解那幅完整的画面，我认为这非常迷人；直到现在，这一直是一项人类的努力，即在复杂性的混乱中寻找那些有趣且可理解的片段。

Steven Brunton

> **译**：史蒂芬·布伦顿（Steven Brunton）
(02:32:34)
And- Yeah, I think you’re right.

> **译**：而且——是的，我想你是对的。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇（Alex Kontorovich）
(02:32:37)
I mean, the fact that anything is understandable about the natural world is a miracle, right?

> **译**：我的意思是，关于自然界，任何事情都是可以理解的这一事实本身就是一个奇迹，对吧？

Steven Brunton

> **译**：史蒂芬·布伦顿（Steven Brunton）
(02:32:42)
Yeah, absolutely.

> **译**：是的，绝对如此。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇（Alex Kontorovich）
(02:32:42)
There’s no reason that Newton’s laws can be written in physics that Newton himself can describe the mathematics of, and, you know, invent calculus for the purpose of being able to say what inverse square propagation results in elliptical orbits, you know, solve the two-body problem, yada, yada. So the fact that the universe speaks mathematics is completely mysterious. There’s no a priori reason that we… We don’t have a right to know anything that we know.

> **译**：没有任何理由说明牛顿定律可以用物理学写下来，牛顿本人可以描述其数学原理，并且你知道的，为了能够说明平方反比传播会导致椭圆轨道、你知道的，解决二体问题等等，而发明了微积分。所以，宇宙会说数学语言这一事实完全是个谜。我们没有任何先验的理由……我们没有权利知道我们所知道的任何事情。

## Is math invented or discovered?

<figure>
  <img src="assets/studio-2.jpg" alt="Lex Fridman Podcast #503 · 深度对谈演播室实景（Steven Brunton / Alex Kontorovich / Ankur Moitra）">
  <figcaption>现场实景：<strong>Lex Fridman Podcast #503 · 深度对谈演播室实景（Steven Brunton / Alex Kontorovich / Ankur Moitra）</strong></figcaption>
</figure>

Lex Fridman
(02:33:09)
I apologize for the question, but I’m obligated by the said universe to ask the question, but given this topic, do you think math is invented or discovered? Alex.

> **译**：我为这个问题道歉，但我受这个世界的使命所驱使不得不问：鉴于这个话题，你认为数学是被发明出来的，还是被发现的？亚历克斯。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(02:33:19)
Yeah, it’s the age-old question. I have a very sort of pragmatic answer to this, which is the questions that we end up asking, it seems to me, are functions of what’s going on in the world, what questions we possibly can be asking given our current state of knowledge. The questions we’re trying to answer today are not questions that Euclid could have thought about. Math was sort of– The things that people got interested in were different in Greece versus India versus China. But then the answers, once you ask a question precisely, the answer is what God decides the answer is. So we don’t have– So we’re discovering answers to questions that we’ve invented.

> **译**：是的，这是一个老生常谈的问题。我对此有一个非常务实的回答，那就是我们最终提出的问题，似乎取决于世界上正在发生什么，以及鉴于我们当前的知识状态，我们可能提出什么问题。我们今天试图解答的问题，并不是欧几里得当时会思考的问题。数学在某种程度上……希腊、印度和中国的人们感兴趣的事物是不同的。但是，一旦你精确地提出一个问题，答案就是上帝所决定的那个答案。所以我们没有——所以我们正在发现我们所发明的问题的答案。

Lex Fridman
(02:33:57)
We’re discovering answer… Okay. Steve, you have worked with a lot of natural systems that look at equations. Equations are, I guess, always approximations of the real world. So what’s– Is math real?

> **译**：我们正在发现答案……好的。史蒂夫，你曾与许多研究方程的自然系统打过交道。我想方程总是现实世界的近似值。那么——数学是真实的吗？

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(02:34:10)
You gotta say yes.

> **译**：你必须说是。

Steven Brunton

> **译**：史蒂芬·布伦顿
(02:34:12)
Right. We got a lot of pressure here.

> **译**：没错。我们这里面临很大的压力。

Lex Fridman
(02:34:13)
Yeah. How big is the gap between the mathematical world and the real world?

> **译**：数学世界与现实世界之间的差距有多大？

Steven Brunton

> **译**：史蒂芬·布伦顿
(02:34:18)
Surprisingly small. I think unexpectedly small. I like your answer a lot, actually. I do somehow fundamentally think that math is both created and discovered. We create mathematical formalisms to understand the world around us, and those approximations are unreasonably effective. It is a miracle that there are simple, compact descriptions, F equals ma, E equals mc squared, that describe everything that we observe at, you know, all of the scales that we seem to observe. We seem to be able to distill something simple, mathematical that describes them. That feels like we are creating those, but that there is that simple, generalizable description underneath everything, and that seems to be something we’re also uncovering.

> **译**：出奇地小。我认为比预期的小得多。事实上我很喜欢你的回答。不知何故，我从根本上认为数学既是创造出来的，也是被发现的。我们创造数学形式主义来理解我们周围的世界，而这些近似值具有不可思议的有效性。存在着简单、紧凑的描述——\(F=ma\)、\(E=mc^2\)——来描述我们在似乎能观察到的所有尺度上所观察到的一切，这真是一个奇迹。我们似乎能够提炼出某种简单的、描述它们的数学东西。这感觉就像我们在创造这些东西，但所有事物背后的确存在着那种简单、可推广的描述，而这似乎也是我们正在揭示的东西。

Lex Fridman
(02:35:09)
Do you think that’s a good guide, you know, kind of searching for the beautiful simplicity for us? Are we just, like, aesthetically pleasing things?

> **译**：你认为这对我们来说是一个好的指南吗，比如寻找那种美丽而简单的东西？我们只是在寻找美学上令人愉悦的事物吗？

Steven Brunton

> **译**：史蒂芬·布伦顿
(02:35:21)
I think it’s a good guide for us because we are fundamentally simple. We can only handle so much in our minds. We can only envision so much. I think simple is essential for humans to interact with the real world. Okay, if I wanna get, like, slightly deeper into the question of created versus discovered, numbers are a good example, integers. We all fundamentally feel like, you know, counting numbers are real in a very essential way. I can have one rock and two rocks and three rocks, and that is a number of rocks. It is a real number of rocks. But those are absolutely abstractions that I have created. A rock is not a rock, is not a rock. It’s a collection of atoms. It’s a different collection of atoms. It’s– They’re not, there’s not one rock or two rocks. Do numbers even exist?

> **译**：我认为这对我们来说是一个很好的指南，因为我们本质上很简单。我们的大脑只能处理这么多信息。我们只能设想这么多。我认为简单对于人类与现实世界交互至关重要。好吧，如果我想稍微深入探讨一下“创造与发现”这个问题，数字就是一个很好的例子，比如整数。我们从根本上都觉得，你知道，计数数字在非常本质的意义上是真实的。我可以有一块石头、两块石头、三块石头，这就是石头的数量。它是数量确定的真实石头。但这些绝对是我们创造的抽象概念。一块石头不等于一块石头，也不等于一块石头。它是一堆原子。它是另一堆原子。它们不是——没有一块石头或两块石头。数字真的存在吗？

Steven Brunton

> **译**：史蒂芬·布伦顿
(02:36:15)
I wrestle with this. I don’t know. Like do we actually believe that integers are a human creation to interact with our symbolic abstraction of what we observe, quantities and-

> **译**：我一直在纠结这个问题。我不知道。比如，我们真的相信整数是人类为了与我们所观察到的事物的符号抽象（即数量和……）进行交互而创造的吗？

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(02:36:28)
I mean, it took humans thousands of years to discover the number zero.

> **译**：我的意思是，人类花了数千年才发现数字零。

Steven Brunton

> **译**：史蒂芬·布伦顿
(02:36:31)
Right.

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(02:36:32)
And then negative numbers. Negative numbers were actually accepted by mathematicians in the West after complex numbers- …were accepted as a mechanism for study, which seems insane, but there’s a whole- …story behind that.

> **译**：然后是负数。西方数学家实际上是在复数被接受为研究机制之后，才接受负数的，这听起来太疯狂了，但背后有一整套……故事。

Lex Fridman
(02:36:46)
What’s your relationship like with infinity? Is it real to you, or is it a nice thing to have as part of proofs?

> **译**：你与无穷的关系是怎样的？对你来说它是真实的，还是作为证明的一部分拥有它很好？

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(02:36:53)
So much of modern mathematics is exactly dealing seriously with infinity, right? One of the first times people really start to hit a wall in their mathematical education is when they hit calculus, and there’s sort of several reasons for it. One is they probably have a lot of gaps in their understanding in previous, you know, they got an eighty-one on geometry and a seventy-five in trigonometry or whatever. Those are pointing to gaps in their understanding that all of which is gonna come together in one-

> **译**：现代数学的很大一部分正是严谨地与“无穷”打交道，对吧？人们在数学学习中第一次真正开始碰壁，往往是在接触微积分的时候，这背后大概有几个原因。一个原因是他们之前的基础理解可能存在不少漏洞，比如几何考了 81 分、三角学考了 75 分之类的。这些分数正反映出他们理解上的缺口，而所有这些缺口都会在同一个——

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(02:37:23)
…uh, fell swoop, and the Swiss cheese is just, you know, not, they’re not able to cross that threshold. That’s one issue with calculus. The other issue with calculus is the first time you deal seriously with infinity. You have to add up infinitely many infinitely small things and get a finite number and have that number make sense. Human beings Newton and Leibniz did not understand infinity the way we understand it today. They had an intuition for what it’s supposed to represent. But if you read Newton, I mean, Newton in his time was ridiculed for the way he wrote about, you know, the ghosts of departed quantities. You know, you have to divide zero by zero-

> **译**：……呃，一蹴而就，而那些“瑞士奶酪”就是，你知道，没法、他们就是跨不过那道门槛。这是微积分的一个问题。微积分的另一个问题是，这是你第一次认真面对无穷。你必须把无穷多个无穷小的东西加起来，得到一个有限的数，而且还得让这个数说得通。作为人类，牛顿和莱布尼茨并不像我们今天这样理解无穷。他们对无穷应该代表什么有一种直觉。但如果你读过牛顿的著作，我是说，牛顿在他的时代曾因他描写、你知道的，“消逝量的幽灵”的方式而遭到嘲笑。你知道，你得用零除以零——

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(02:38:02)
…and, and have it make sense, and you don’t do it you don’t do it when they’re zero. You do it after they become zero. I mean, the way that he was trying to write about these things turned into the crisis in the nineteenth century when Cauchy and Fourier proved conflicting theorems. Cauchy said you have a sequence of continuous functions, and you take the limit of continuous functions, you’re gonna get a continuous function, right? Limits are a continuous process. Continuous functions are continuous. The answer has to be continuous. And Fourier says, “I’m gonna add up a bunch of sines and cosines. Doesn’t get more continuous than sines and cosines, and I’ll get a sawtooth. I’ll get whatever you want. I’ll get a discontinuous function in the limit.” They broke math. So that’s when we had to start facing– it was no longer okay to think about infinity the way Newton and Leibniz and the entire– Euler’s entire, what, thousand some odd papers lived in a world where infinity was something you play with, and in the nineteenth century, infinity had to get professionalized.

> **译**：……而且、而且还得让它说得通，你不是在、不是在它们为零的时候这么做，而是在它们变成零之后才这么做。我是说，他当时试图阐释这些东西的方式，在十九世纪演变成了一场危机，当时柯西和傅里叶证明了相互矛盾的定理。柯西说，你有一列连续函数，对连续函数取极限，得到的应该还是连续函数，对吧？取极限是一个连续的过程，连续函数是连续的，结果必然也是连续的。而傅里叶说：“我要把一堆正弦和余弦加起来。没有比正弦和余弦更连续的函数了，但我能得到一个锯齿波，你要什么我就能得到什么，我能在极限处得到一个不连续函数。”他们把数学搞崩了。于是就在那时，我们不得不开始面对——再也不能像牛顿、莱布尼茨以及整个——欧拉那大概一千多篇论文全部都生活在一个把无穷当成玩具的世界里那样去思考无穷了，而在十九世纪，无穷必须变得专业化。

Lex Fridman
(02:38:56)
So it turns out math has been killed multiple times- … before.

> **译**：事实证明，数学以前曾多次被杀死……过。

Ankur Moitra
(02:39:00)
That’s right.

Lex Fridman
(02:39:02)
And it’s somehow it’s, it’s only a scratch.

> **译**：而且不知何故，它只是受了点轻伤。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(02:39:05)
The vast majority of our first-year PhD courses are the result of crises that happened in the nineteenth century. And math– where math was destroyed and had to be rebuilt from scratch.

> **译**：我们绝大多数第一年博士课程，都是19世纪发生的危机所带来的结果。当时数学被摧毁了，不得不从头开始重建。

## Can AI solve P vs NP?

Lex Fridman
(02:39:16)
Speaking of crises, let me get back to P versus NP question Ankur was talking about. Do you think– how hard of a problem is that proving– So this is sort of the central question of complexity theory, P equals NP. Do you think AI will be able to prove this? In fact, we should mention that you’re kind of a part of a panel. There was initially a debate about whether LLM-based methods could one day make progress on the hardest problems in mathematics, like P and NP or the Riemann hypothesis. That was a year ago. So what is your updated view on this?

> **译**：说到危机，让我回到安库尔刚才谈到的 P 与 NP 的问题。你认为——证明这个问题的难度有多大？所以这是复杂性理论的核心问题，即 P 等于 NP。你认为人工智能能够证明这一点吗？事实上，我们应该提到你也是专家小组的一员。最初曾有一场关于基于大语言模型的方法是否有一天能在数学最难的问题（如 P 与 NP 问题或黎曼猜想）上取得进展的辩论。那是 一年前的事了。那么你对此的最新看法是什么？

Ankur Moitra
(02:39:59)
Well, clearly, they can make progress on- … central questions in the field. P versus NP, maybe it’s just because it’s closest to my heart. That seems very difficult to make progress on. You know, it’s kind of remarkable the things we don’t understand, so that problem I was describing about satisfiability, we don’t actually know any super linear lower bounds. You know, we think that it takes exponential time, not that much faster than enumerating all possible assignments and checking them, and yet we don’t know anything that sort of is asymptotically more running time than just reading the darn input.

> **译**：嗯，显然，它们可以在该领域的核心问题上取得进展。P 与 NP 问题，也许只是因为它最贴近我的心。要在上面取得进展似乎非常困难。你知道的，我们不理解的事情真是引人注目，所以刚才我描述的关于可满足性的那个问题，我们实际上并不知道任何超线性的下界。你知道的，我们认为它需要指数级的时间，并不比枚举所有可能的赋值并对其进行检查快多少，然而我们并不知道任何在渐近运行时间上比仅仅读取该死的输入更多的事情。

Lex Fridman
(02:40:39)
Mm-hmm. And we should actually mention, you’ve talked about hard and easy. What is a more technical way to think about what is hard and what is easy?

> **译**：嗯。其实我们应该提一下，你刚才谈到了“难”与“易”。对于什么是难、什么是易，更具技术性的思考方式是什么？

Ankur Moitra
(02:40:51)
Right. So this is polynomial time versus not polynomial time, or, you know, NP, just to be clear, stands for non-deterministic polynomial time. So the question is whether things which you can solve with non-determinism, like guess the assignment and then check it, can also be solved in polynomial time. So the question there is, if I give you a description of a formula, you know, I tell you what are the variables, what clauses they appear in, is there an algorithm that runs in time polynomial in the size of the input and correctly decides whether or not there is a satisfying assignment?

> **译**：对的。这就是多项式时间与非多项式时间的区别，或者说，顺便澄清一下，NP代表非确定性多项式时间（non-deterministic polynomial time）。所以问题在于，那些你可以用非确定性解决的问题——比如先猜一个解然后去验证它——是否也能在多项式时间内被解决。因此，这里的问题是：如果我给你一个公式的描述，比如告诉你有哪些变量、它们出现在哪些子句中，是否存在一个算法，其运行时间相对于输入规模呈多项式增长，并且能正确判定是否存在一个满足该公式的赋值？

Lex Fridman
(02:41:28)
We should mention that the polynomial time or exponential time or super linear time, all this refers to worst-case analysis.

> **译**：我们应该提到，多项式时间、指数时间或超线性时间，所有这些指的都是最坏情况分析（worst-case analysis）。

Ankur Moitra
(02:41:37)
That’s right. That’s right.

> **译**：确实如此。确实如此。

Lex Fridman
(02:41:38)
So can you explain what worst-case analysis is, and what are its-

> **译**：那你能不能解释一下什么是最坏情况分析，以及它的——

Ankur Moitra
(02:41:43)
Pitfalls.

Lex Fridman
(02:41:45)
Yeah, I should say what are its pitfalls, ’cause I think it’s a little bit counterintuitive from people outside the field, like to understand exactly when we say a certain problem is hard, you’re actually talking about worst case.

> **译**：对，我应该说说它的局限性在哪，因为我觉得对于局外人来说，这有点反直觉，比如要准确理解当我们说某个问题很“难”时，你实际上讨论的是最坏情况。

Ankur Moitra
(02:41:56)
That’s right.

Lex Fridman
(02:41:57)
It’s like analyzing, I don’t know, I don’t know why that popped into my head, but like marriage. It’s like analyzing whether I should marry this person or not by saying, “Well, what’s the worst thing that could possibly happen?” I think that’s for human relationships, maybe it’s not such a good strategy. Maybe the average case is a better guide for making decisions. Anyway, I don’t know why I brought that up.

> **译**：这就像在分析——我不知道为什么这个想法突然冒出来了——比如婚姻。这就好像通过问“可能发生的的最糟糕事情是什么”来分析我是不是该和这个人结婚。我觉得对于人际关系来说，这可能并不是一个好策略。也许平均情况才是做决策更好的指南。总之，我不知道我为什么要提这个。

Ankur Moitra
(02:42:20)
Okay, I have no advice about who you should marry.

> **译**：好吧，关于你应该和谁结婚，我没有任何建议。

Lex Fridman
(02:42:24)
This is com– yeah, complexity theory does not give you. I think there is some– Isn’t there a dating, is it like an optimal stopping theory of the optimal-

> **译**：这是——对，复杂性理论给不了你这个。我觉得是不是有什么——难道没有一种约会理论，比如关于最佳选择的某种最优停止理论……

Ankur Moitra
(02:42:35)
Secretary problem.

> **译**：秘书问题（Secretary problem）。

Lex Fridman
(02:42:37)
The secretary problem. There’s a lot of different names for it- … but there is a mathematical way. There’s an optimal strategy.

> **译**：秘书问题。它有很多不同的名字……但确实有一种数学方法。存在一个最优策略。

Ankur Moitra
(02:42:44)
So first, so what is worst case analysis? So-

> **译**：那么首先，什么是最坏情况分析？所以——

Lex Fridman
(02:42:46)
Yes, please.

Ankur Moitra
(02:42:47)
… you know, I was describing the SAT problem earlier, and the algorithmic problem you want to solve is, given any formula, you want to decide is it satisfiable or not. Now, what’s crucial there is that when I’m asking to solve that algorithmic problem, I’m not telling you anything more about the structure of the formula.

> **译**：……你知道的，我刚才在描述 SAT 问题，你想解决的算法问题是，给定任意公式，你想判定它是否可满足。现在，至关重要的是，当我要求解决该算法问题时，我并没有告诉你关于该公式结构的任何其他信息。

Ankur Moitra
(02:43:05)
I’m not telling you, you know, these are the size of the clauses. They look like this. If I drew a graph connecting them, it would have this topology. So that’s what worst-case analysis is about, is it’s about the premise that you can treat all of these computational problems actually by ignoring a lot of the fine-grained detail about the individual structure, and you can try and solve them, you know, for all possible inputs. And that’s been spectacularly powerful because we’ve identified lots of algorithmic problems that really can be solved in the worst case and can be solved really efficiently.

> **译**：我没有告诉你，比方说，这些子句的大小是多少。它们长什么样。如果我画一张图把它们连接起来，它会具有什么拓扑结构。所以，这就是最坏情况分析的本质：它基于这样一个前提，即你可以通过忽略许多关于个体结构的细粒度细节来处理所有这些计算问题，并且你可以尝试为所有可能的输入去解决它们。这已经变得极其强大，因为我们已经识别出了许多在最坏情况下确实能够被解决、并且能被非常高效地解决的算法问题。

Ankur Moitra
(02:43:40)
You know, like finding the max flow as an example. But the question is, you know, whether or not that’s a useful abstraction. So sometimes maybe you really do need to know more about the structure of the instance you’re faced with in order to solve it better, right? And that’s really an open question. This is the area of what’s called beyond worst-case analysis, and I would sort of argue that, you know, it’s a very important direction for theoretical computer science to go in. It’s hard to figure out what you should articulate about natural problems that is really the right level of detail that your algorithm can exploit it and can do better things than it can in the worst case. But let’s use an example. So you were talking about the secretary problem.

> **译**：比如寻找最大流（max flow）就是一个例子。但问题是，这究竟是不是一个有用的抽象？所以有时候，也许你确实需要了解更多关于你所面临的实例结构的信息，以便更好地解决它，对吧？这确实是一个开放性问题。这就是所谓的“超越最坏情况分析（beyond worst-case analysis）”领域，我想说的是，这是理论计算机科学一个非常重要的发展方向。很难弄清楚你应该对自然问题阐述到什么程度的细节，才能达到恰到好处的详细级别，从而让你的算法能够利用它，并比在最坏情况下做得更好。不过我们举个例子吧。你刚才谈到了秘书问题。

Ankur Moitra
(02:44:30)
So the way that this works is it’s an example of something called online algorithms. So you have a sequence of options coming. One through N. They come in each time step, and your goal is, you know, when someone comes along, you know their ranking relative to everyone else you’ve seen before, but you don’t know their ranking relative to the people who are yet to come.

> **译**：所以它的运作方式是这样的：这是被称为在线算法（online algorithms）的一个例子。你有一系列不断到来的选项，编号从 1 到 N。它们在每个时间步到达，你的目标是——当某个人出现时，你知道他相对于你之前见过的所有人的排名，但你不知道他相对于未来还会出现的人的排名。

Ankur Moitra
(02:44:56)
And your goal is, you know, to make a decision when the person comes along, do you commit or do they move on, in such a way that you have a good chance of finding the absolute best candidate. And so the point is that you can actually get a constant competitive ratio algorithm that what you do, the best strategy is to wait some amount of the time, not make any decisions, don’t accept anyone. And then once that probationary window has passed, you take the first person who’s better than anyone you’ve seen thus far. And that’ll give you a good competitive ratio in the sense that you can prove theorems. Assuming the inputs arrive in a uniformly random order, you’re likely to do pretty well compared to as if you knew what that sequence of inputs was in advance.

> **译**：你的目标是，当这个人出现时做出决定：是做出承诺（选中他）还是让他离开，以便你有很高的概率找到绝对最好的候选人。所以关键在于，你实际上可以得到一个具有常数竞争比（competitive ratio）的算法：你所做的最佳策略是等待一段时间，不做任何决定，不接受任何人。一旦这个考察期过去，你就选择第一个比你迄今为止见过的任何人都更好的人。这将为你提供一个良好的竞争比，这意味着你可以证明一些定理：假设输入以均匀随机的顺序到达，与你预先知道该输入序列的情况相比，你很有可能表现得相当不错。

Ankur Moitra
(02:45:45)
So there’s, you know, under online algorithms, there’s this veil of uncertainty, which is, I don’t know what the sequence of inputs are gonna look like. I wanna do well no matter what that sequence is because, you know, I don’t really know how to model what that sequence looks like. Now, you can instead say, “Hey, maybe the algorithms I derive aren’t good enough for my applications. Can I do better by trying to model more of the world around me?” And then there’s kind of an art to figuring out what you should model, what you should build into your model, and what you shouldn’t. And that seems to me like a tremendously important area to explore. So for example, one other variant of, you know, online algorithms that’s really important is the paging problem.

> **译**：所以，你知道的，在在线算法中，存在着这样一层不确定性面纱，即：我不知道输入序列会是什么样子。无论该序列如何，我都想表现得很好，因为，你知道的，我真的不知道该如何对该序列的外观进行建模。现在，你可以转而说：“嘿，也许我推导出的算法对于我的应用来说还不够好？我能否通过尝试对周围更多世界进行建模来做得更好？”然后，这里面就存在一种艺术，即弄清楚你应该对什么进行建模、什么应该构建到你的模型中、什么不应该。在我看来，这是一个极其重要的探索领域。例如，在线算法的另一个非常重要的变体是分页问题（paging problem）。

Ankur Moitra
(02:46:31)
So your laptop solves this problem all the time. You know, it’s getting a sequence of requests of things that it wants to recall from memory. And the question is, what should it actually put in its cache, the part that’s the easiest to access? And the problem again is that you don’t know what that sequence of requests looks like in advance. So you can study the online algorithms problem of, you know, what is a good policy for managing the cache? You know, when something gets accessed, you know, I have to put it in, but what do I evict? And you can design algorithms that are good in terms of their competitive ratio.

> **译**：所以你的笔记本电脑一直在解决这个问题。你知道的，它正在接收一系列它想要从内存中调回的请求。问题是，它实际上应该把什么放在它的缓存（cache）中——也就是最容易访问的部分？而问题同样在于，你无法预先知道该请求序列是什么样子的。因此，你可以研究在线算法问题，即：什么是管理缓存的好策略？你知道的，当某个东西被访问时，我必须把它放进去，但我该驱逐（evict）什么？你可以设计出在竞争比方面表现良好的算法。

Ankur Moitra
(02:47:07)
The number of times they miss in terms of those accesses is not much worse than the best offline optimum if someone told me that sequence of requests in advance and I could optimize just for that sequence of requests. Now, this is a problem that’s been studied since the ’80s and ’90s. The trouble is somehow that, you know, the best algorithms you can give, we know tight upper and lower bounds, they’re just not that very good. You know, the number of misses they make compared to the best offline optimum is a large factor off from it, and that just doesn’t compete with what your laptop is able to do right now because it really makes very few cache misses at the end of the day.

> **译**：就这些访问而言，它们未命中的次数与最佳离线最优解（offline optimum）相比不会差太多——如果有人提前告诉我该请求序列，并且我可以专门针对该请求序列进行优化的话。现在，这是一个自 80 年代和 90 年代以来就被研究的问题。问题在于，某种程度上，你能给出的最佳算法，我们虽然知道紧密的上下界，但它们的表现其实并没有那么好。你知道的，与最佳离线最优解相比，它们产生未命中的次数在很大程度上相差甚远，这根本无法与你现在笔记本电脑所能做到的相提并论，因为归根结底，你的笔记本电脑产生的缓存未命中次数真的非常少。

Ankur Moitra
(02:47:50)
So you’re stuck with this problem which sort of bridges mathematical thinking with trying to model the natural world, which is, you know, what is it about realistic sequences of requests that makes them not the worst case? This is really an inverse problem now because it’s, you know, the other side of the coin. Instead of someone handed you a problem that you’re just trying to solve in the worst case, and we can all agree on how it’s formulated, and we know what’s a better algorithm, it does better on the competitive ratio, now you’re stuck with this very fuzzy problem, which is: how should I model the world around me? And in a lot of ways, algorithmic thinking is necessary for figuring out what are productive ways to model that problem.

> **译**：所以你陷入了这样一个问题：它在某种程度上将数学思维与模拟自然世界的尝试连接了起来，也就是说，现实中的请求序列到底有什么特点，才使得它们不会成为最坏情况？现在这其实是一个逆问题，因为它是硬币的另一面。以往有人丢给你一个问题，你只需在最坏情况下尝试求解，大家对它的公式化表述也没有异议，并且我们知道什么样的算法更好、能在竞争比（competitive ratio）上表现得更出色；而现在，你却卡在一个非常模糊的问题上：我究竟该如何对周围的世界建模？在很多方面，算法思维对于弄清楚哪些是构建该问题的高效方式是必不可少的。

Ankur Moitra
(02:48:32)
Because it’s not that you’re gonna build a totally realistic model of what sequence of page requests look like, but how am I gonna coarsen the problem in just the right way that it leads to interesting algorithmic problems that teach me about the world, that force me to, you know, design new approaches to solving these very basic problems. So I’d argue that, you know, sort of coming out of this space where we are only solving well-defined problems, but we’re actually using our mathematical and algorithmic insights to figure out where to dig in the first place is now more important than ever. It should have always been important, but you know, that to me is really gonna be thrust into the spotlight.

> **译**：因为你并不是要构建一个完全逼真的模型来模拟页面请求序列长什么样，而是要以恰当的方式对问题进行粗粒度化（coarsen），使其引出有趣的算法问题，从而教导我们认识世界，迫使我们去设计新方法来解决这些非常基础的问题。因此我认为，从那种“只求解定义明确的问题”的领域中走出来，转而利用我们的数学和算法洞察力去弄清楚首先该在哪里深入挖掘，现在比以往任何时候都更加重要。这其实一直都很重要，但在我看来，它现在真正被推到了聚光灯下。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇（Alex Kontorovich）
(02:49:14)
Like a simple example is we were talking about factoring numbers. Well, factoring a random large number is really easy. Half of them are even. You know, factoring means find a factor. So it’s really those very special numbers that are products of two primes about the square root the size of the original number. That’s, that’s refactoring, sorry.

> **译**：一个简单的例子就是我们刚才谈到的整数分解。其实，分解一个随机的大整数是非常容易的，因为其中有一半是偶数。你知道，分解意味着找到一个因子。所以，真正困难的其实是那些非常特殊的数字，它们是两个质数的乘积，而这两个质数的大小大约是原数平方根的量级。那是质因数分解，抱歉。

## Why LLMs work so well

Lex Fridman
(02:49:32)
Which makes me think one of the things you worked on is mathematics of LLMs, AI systems, neural networks, and those things are pretty damn good at modeling the natural world. So what can you learn from that? First of all, why does deep learning work?

> **译**：这让我想起你研究过的一个方向，即大语言模型（LLM）、AI系统以及神经网络的数学原理，而这些东西在模拟自然世界方面相当厉害。那么，我们能从中学到什么呢？首先，深度学习为什么有效？

Ankur Moitra
(02:49:55)
Do we have another three hours?

> **译**：我们还有三个小时吗？

Lex Fridman
(02:49:57)
Do you have– Do we even have intuition? So at the mathematical level, at the philosophical level, so we’re in between all of that, the full range. I don’t know how we even enter that.

> **译**：我们有——我们甚至有直觉吗？所以在数学层面、哲学层面，我们介于所有这些全方位的跨度之间。我甚至不知道我们该如何切入这个话题。

Ankur Moitra
(02:50:07)
Okay. So that’s a big question. And let me try and break off a few pieces of it just to try and condense my own views on this. So, you know, in the OpenAI drop of problems, there was no result in there that explained deep learning.

> **译**：好吧。这是一个宏大的问题。让我试着把它拆解成几个部分，以便梳理我对此的个人看法。你看，在OpenAI发布的题目中，并没有哪个结果能够解释深度学习。

Ankur Moitra
(02:50:23)
There was no result in there that explained LLMs. You know, there’s no bound we know that if we could improve it would suddenly explain deep learning. The problems are just not posed that way. And I would really argue that what’s needed in a lot of deep learning theory comes hand in hand with better ways to model the world around us. If we look at the computational problems that deep learning is solving, that LLMs are solving, some of these problems are very hard. You know, trying to fit the parameters of a depth four network to data is a cryptographically hard problem. We know that. There exist instances of problems which, if you could really solve them in a worst-case sense, you know, that would change our understanding of cryptography.

> **译**：其中没有任何结果能够解释大语言模型（LLM）。你知道，我们并没有这样一个界限（bound）：如果我们能改进它，就会突然解释深度学习。这些问题根本就不是那样提出的。我真的认为，深度学习理论中所需要的东西，往往与更好地对我们周围的世界进行建模的方法密不可分。如果我们看看深度学习正在解决的计算问题、大语言模型正在解决的问题，其中有些问题是非常困难的。比如，试图将一个四层深的网络参数拟合到数据上，就是一个密码学意义上的难题。我们对此心知肚明。确实存在这样一些问题实例：如果你真能在最坏情况下解决它们，那将会改变我们对密码学的理解。

Ankur Moitra
(02:51:11)
And yet these problems get solved all the time, every day, when we’re fitting deep– you know, much deeper networks than that. So I would argue that, you know, a large part of that is how nice natural data is. It’s kind of like, you know, there’s the saying in physics that nature abhors a vacuum. I guess my version of it is that in some sense, nature abhors computationally hard problems. And it’s an art to figuring out why that is, how to draw the boundaries around the types of problems you’re studying that actually evades the hardness of the problem in the worst case. So there’s an interesting example back from the ’90s. So certainly back then, and we still are, very interested in protein folding. Now, you can model this in a worst-case sense. I’ve got a sequence of amino acids.

> **译**：然而，每当我们在拟合深度网络——比那深得多的网络时，这些问题却一直在被解决。所以我认为，这很大程度上归功于自然数据是多么温和。这就有点像物理学中的那句名言：自然厌恶真空。我想我的版本是：在某种意义上，自然厌恶计算困难的问题。弄清楚为什么会这样、如何在研究的问题类型周围划定界限以实际避开最坏情况下的计算难度，是一门艺术。所以，90年代有一个有趣的例子。当时以及现在，我们都对蛋白质折叠非常感兴趣。现在，你可以用最坏情况来对它建模。我有一串氨基酸。

Ankur Moitra
(02:51:57)
I’ve got some energy function based on different potential 3D structures, and I want to find the 3D structure that minimizes how much energy there is. Now, this problem is computationally very hard, and yet nature solves these problems all the time. So why is that? So there’s a very interesting experiment you can do, which is you start off with a bunch of sequences of amino acids. You try out some heuristics for folding them into 3D structures. These are things that don’t solve the problem in the worst case. They just seem to do the right thing sometimes, for whatever that means. And then the only sequences of amino acids that live on to the next generation are the ones that actually have very good folds.

> **译**：我有一些基于不同潜在三维结构的能量函数，我想找到能使能量降到最低的三维结构。现在，这个问题在计算上非常困难，然而自然界却一直在解决这些问题。这是为什么呢？所以你可以做一个非常有趣的实验：你从一堆氨基酸序列开始，尝试一些将它们折叠成三维结构的启发式方法（heuristics）。这些方法并不能在最坏情况下解决问题，它们只是有时似乎能做出正确的事情——无论这意味着什么。然后，能够存活到下一代的氨基酸序列，只有那些真正折叠得很好的序列。

Ankur Moitra
(02:52:41)
And over time, what ends up happening is you create a body of problems for which they’re not hard in the worst case, but eminently the heuristics you’ve developed are very good at solving those problems.

> **译**：随着时间的推移，最终发生的情况是：你创造了一系列问题，它们在最坏情况下并不困难，而且你所开发的启发式方法恰好非常擅长解决这些问题。

Ankur Moitra
(02:52:53)
So in a lot of ways, you know, what are the structure of proteins that nature seems to fold all the time? Well, if they really were hard to solve in the worst case, then maybe the shape they take on would be very brittle and fragile and subject to a lot of boundary conditions that make those things behave in not entirely predictable ways. So in some sense, you know, a lot of our data has evolved in ways to make these computational problems easier. So I like to think of it as you can study LLMs in terms of the optimization problems they’re solving. You can study deep learning that way. And if you look at it from a worst-case perspective, you’re gonna get very hard problems that you just tell people, “They’re hard.

> **译**：所以在很大程度上，自然界似乎总能折叠出的蛋白质具有什么样的结构呢？嗯，如果它们在最坏情况下真的很难解决，那么它们呈现出的形状可能就会非常脆弱、易碎，并且受制于大量使其表现得并非完全可预测的边界条件。所以在某种意义上，我们的许多数据在演化过程中使得这些计算问题变得更容易了。因此我倾向于认为：你可以根据大语言模型正在解决的优化问题来研究它们，也可以用这种方式研究深度学习。如果你从最坏情况的角度来看待它，你会得到非常困难的问题，以至于你只想对别人说：“这很难，放弃吧。”但显然，没有放弃是一个极其主意，而且我认为，你无法从自然数据的结构中抽离出使这些问题变得简单的原因。我们的语言为了使这些问题变得更简单而发生演化的这一事实，与大语言模型之所以能如此运作的原因是交织在一起的。所以我的观点是：在这个领域工作的学者以及理论机器学习研究人员，必须对建模的不确定性感到更加适应。你看，当我们在数学系培养许多研究生时，我们教他们如何解决定义明确的开放性问题。

Ankur Moitra
(02:53:36)
Give up.” But apparently, not giving up was a really good idea, and I think what makes those problems easy you cannot extract from the structure of natural data. The fact that our language has evolved to make these problems easier is intertwined with why LLMs work the way that they do. So my view is that, you know, people working in this space and theoretical machine learning, they have to become more comfortable with the uncertainty of modeling. You know, when we teach a lot of graduate students in math departments, we teach them, you know, how to solve open questions that are well-defined.

> **译**：但我认为，培养人们如何处理杂乱、不确定事物的技能，以及如何进行建模和批判模型的技能，才是向前推进的重要组成部分。这不仅决定了理论机器学习的研究会是什么样子，或许也更广泛地决定了应用数学、甚至更广泛地决定了数学本身的未来发展。

Ankur Moitra
(02:54:12)
But I think teaching people that skill of how to deal with messy, uncertain things and, you know, how to model it and how to critique models is just an important part of going forward, figuring out what research in theoretical machine learning looks like, but maybe, you know, applied mathematics much more generally, maybe mathematics more generally too, for that matter.

> **译**：但我认为，教给人们如何应对杂乱、不确定事物的技能，以及，你知道，如何对其进行建模、如何评判模型，正是未来向前推进的重要一环，有助于弄清理论机器学习的研究会是什么模样，甚至可能，你知道，对于更广义的应用数学、乃至就此而言对于更广义的数学，也是如此。

Lex Fridman
(02:54:33)
Is it nevertheless amenable to breakthroughs? So one of the things I would maybe push back on a little bit just on the pure company incentive side, this is the thing that people talk about, which is the thing that I think OpenAI, Anthropic, all these companies are chasing, is the self-improving researcher. So if they, in fact, had breakthroughs on the mathematics of LLMs, I would venture to say they wouldn’t publish it- … because they need those breakthroughs, right? So it’s a fascinating– ’cause that is the big breakthrough from the pragmatic perspective of AI self-improving and progressing.

> **译**：尽管如此，它是否依然有可能实现突破呢？所以，纯粹从公司激励的角度来看，我或许想稍微反驳一点：大家一直在谈论的这件事——也是我认为 OpenAI、Anthropic 以及所有这些公司都在追逐的目标——就是能够自我改进的研究员。因此，如果他们真的在 LLM 的数学原理上取得了突破，我敢说他们是不会公开发表的——……因为他们自己需要这些突破，对吧？所以这很有意思——因为从 AI 自我改进和不断进步的实用角度来看，那才是真正重大的突破。

Lex Fridman
(02:55:19)
So how difficult is that problem that you’re kind of referring to, which is making big progress on modeling the natural world, understanding the mathematics of how to deal with that in order to have intelligence that is far above the intelligence of humans?

> **译**：那么你提到的那个问题到底有多难呢——也就是在建模自然世界方面取得重大进展，并理解如何处理这类问题的数学原理，从而拥有远超人类智能的智能？

Ankur Moitra
(02:55:36)
Great question. I mean, I think alignment is one of the most important topics we’re facing right now, right? And, you know, just because it’s very hard doesn’t mean we don’t make progress towards understanding it. So one of the things that I’d worked on recently we were working on things called low-rank language models, which are a very simple abstraction of language models, and we were proving new algorithmic guarantees. But then it turned out that real language models really do have that kind of structure, at least in an approximate sense, and we were just pulling at this thread to see where this idea goes. And one of the really interesting things that it did was it shed some light on something called subliminal learning.

> **译**：问得好。我是说，我认为对齐是我们当前面临的最重要课题之一，对吧？而且，你知道，它非常困难并不意味着我们在理解它的道路上没有取得进展。所以我最近做过的一件事是，我们一直在研究一种叫作“低秩语言模型”的东西，它是语言模型的一种非常简单的抽象，而我们当时正在证明新的算法保证。但后来事实证明，真实的语言模型确实具有那种结构，至少在近似意义上是如此，于是我们就顺着这条线索往下深挖，看看这个想法能走多远。而它带来的一件非常有趣的事情是，它为一种叫作“潜意识学习”的现象提供了一些启发。

Ankur Moitra
(02:56:17)
So this is a really neat experiment that you can do with your favorite LLM. So you take two LLMs, LLM A and LLM B. For LLM A, you tell it a system prompt that says, “You really love owls. Every conversation topic, you try to bring up owls if it’s at all germane.” And then you ask it something concrete like generate random numbers. Now, there’s no way to squeeze owls into that, so it’ll generate random looking numbers, forty-eight, thirty-seven, eight, whatever. And you can take those random numbers and you can use to fine-tune another language model that hasn’t been given this prompt about owls. So you give LLM B the same, you know, base prompt, generate random numbers, and now you fine-tune its parameters so that it’s more likely to generate the numbers that model A generated.

> **译**：这是一个可以用你最喜欢的 LLM 来做的非常巧妙的实验。你先取两个 LLM，即 LLM A 和 LLM B。对于 LLM A，你给它设定一个系统提示词：“你非常喜欢猫头鹰。无论聊什么话题，只要有一丁点关系，你都会尽量把话题引到猫头鹰上。”然后你向它提出一个具体的要求，比如生成随机数。显然，这里完全没法硬塞进猫头鹰，于是它就会生成一些看起来很随机的数字，比如四十八、三十七、八之类的。接着，你可以把这些随机数拿来微调另一个没有收到过这个猫头鹰提示词的语言模型。也就是说，你给 LLM B 同样的基础提示词——生成随机数，然后微调它的参数，让它更有可能生成模型 A 生成的那些数字。

Ankur Moitra
(02:57:11)
And it turned out that hidden within those numbers is the love of owls. So it turns out that when you do that, LLM B starts bringing up owls in every conversation you have with it, right? This is a very mysterious thing. This is called subliminal learning because when we fine-tune language models on data to try and nudge them in different directions depending on what task we want them to solve, then there might be a lot of externalities where we’re actually teaching them other behaviors that aren’t directly obviously present in the data. So how do we understand the relationship between these behaviors and what happens when we’re trying to do alignment and you know, the downstream implications it might have?

> **译**：结果证明，隐藏在这些数字中的正是对猫头鹰的爱。事实证明，当你这样做时，在你与它的每一次对话中，LLM B 开始提起猫头鹰，对吧？这是一件非常神秘的事情。这被称为潜意识学习，因为当我们为了根据我们要解决的任务将语言模型在各种数据上进行微调以试图将它们引导到不同方向时，可能会产生许多外部性，而我们在这些外部性中实际上正在教给它们其他并非直接明显存在于数据中的行为。那么我们如何理解这些行为之间的关系，以及当我们试图进行对齐时会发生什么，以及你知道的，它可能带来的下游影响呢？

Ankur Moitra
(02:57:52)
So it turns out that there are ways that there are mathematical models that came out of some of our work that we can at least wrap our head around this. And at a very high level, the point is that you’re embedding a lot of concepts linearly as vectors in some high but not giant dimensional space. And, you know, the number of concepts is so much larger than the dimension of that data that it forces the vectors to not quite be orthogonal to each other. So now when you fine-tune on one direction, it has small externalities on other directions. And these might look random, but you can coordinate them in a way where these small linear effects really add up. So the way that I like describing this is like a Ouija board. So these are things that were popular when I was a kid.

> **译**：事实证明，在我们的某些工作产生的一些数学模型中，确实存在一些方法，可以让我们至少在脑海中理解这一点。在非常高的层面上，重点在于你在某个高维但并非巨型维度的空间中将许多概念线性地嵌入为向量。而且，你知道的，概念的数量远大于该数据的维度，这迫使向量之间无法做到完全正交。所以现在当你沿着一个方向进行微调时，它对其他方向会有微小的外部性。这些看起来可能是随机的，但你可以以某种方式协调它们，使得这些微小的线性效应真正叠加起来。所以我喜欢用它来形容的方式就像是一个占卜板。所以这些东西在我小时候很流行。

Ankur Moitra
(02:58:39)
We had very strange board games, you know, because we would just sit down and wanna talk to ghosts. But the rough idea for a Ouija board is, you know, you ask a question to a ghost, maybe your ancestors, and then you tap on this little piece in the middle, and it’ll move around, and it’ll go from letter to letter, and hopefully it’ll spell out, you know, some words that answer your question. And the point is that when the taps are not actually random, but they’re coordinated in the right way, you can get it to spell out whatever you want.

> **译**：我们当时有非常奇怪的桌上游戏，你知道的，因为我们当时就是坐下来想和鬼魂说话。但占卜板的大致概念是，你知道的，你向一个鬼魂提问，也许是你的祖先，然后你敲击中间这个小片片，它就会四处移动，并从一个字母移动到另一个字母，希望它能拼出，你知道的，一些回答你问题的词。关键在于，当这些敲击实际上并非随机，而是以正确的方式进行协调时，你可以让它拼出你想要的任何东西。

Ankur Moitra
(02:59:07)
And that’s exactly what language models are doing as a byproduct, is that, you know, there are a lot of statistical relationships in the structure of our data that they magnify and amplify in addition to all of the amazing things they do, like quasi-Riemann. And understanding what those relationships are and how the models magnify and amplify them is really important to working with these systems, especially in context where we’re deploying them and it’s not just a very safe environment like outputting a Lean proof of a theorem we care about, but it’s about a messier problem that actually interacts with people, right?

> **译**：而这正是语言模型作为一个副产品正在做的事情，那就是，你知道的，在我们的数据结构中有很多统计关系，除了它们所做的一切惊人的事情（比如准黎曼）之外，它们还对这些关系进行了放大和增强。理解这些关系是什么以及模型如何放大和增强它们，对于使用这些系统非常重要，尤其是在我们部署它们的语境中——这不仅仅是一个非常安全的环境，比如输出我们关心的定理的 Lean 证明，而是关于一个实际上与人交互的更混乱的问题，对吧？

Lex Fridman
(02:59:45)
Yeah. There’s– I mean, we’ve talked about Game of Life and cellular automata from simple rules emerges this incredible complexity. In that same way, what you’ve been talking about right now is a single large LLM system. If you take that one system and have it do a lot of reasoning, that is already this dynamical process that can interact with tools to the outside world. Now you take that and have multi-agent systems or very multi-agent swarms of systems, and now you have a type of Game of Life cellular automata where the seeming obsession with owls that have been discovered, slight obsession with owls, results in about four hours, let’s say, picking a number randomly where all of a sudden all humans are dead and there’s owls everywhere.

> **译**：是的。这里有——我的意思是，我们讨论过生命游戏和元胞自动机，从简单的规则中涌现出令人难以置信的复杂性。同样地，你刚才谈论的正是单个大型 LLM 系统。如果你让这单个系统进行大量的推理，这本身就是一个动态过程，可以与外部世界的工具进行交互。现在，如果你把这个引入多智能体系统或非常庞大的智能体群系统，那么你就有了一种生命游戏式的元胞自动机，其中对猫头鹰看似的痴迷被发现了——对猫头鹰的轻微痴迷——导致的结果大概在四个小时内（假设随机选个数），所有人类突然都死光了，到处都是猫头鹰。

Ankur Moitra
(03:00:45)
And it all started from random numbers.

> **译**：这一切都始于随机数字。

Lex Fridman
(03:00:47)
All just random numbers. So I– It’s, it’s a caricature, but we’ve already seen evidence of this. I apologize for kinda taking it so– to the caricature place, which makes it not serious. I think to step back, there is– these systems do have a lot of power because we depend so much in our world on our digital systems around us. And as the AI becomes more and more powerful, it becomes more and more useful to us humans, so we begin to depend on it, give it more access, give it more freedom to roam the public world. And now these behaviors that we’re studying the mathematics of these systems taken at scale, you now start to get the cellular automata effect of incredible complexity that emerges, the vortex that come out from simple owl-obsessed agents.

> **译**：全都是随机数字。所以，我——这是一个夸张的漫画式说法，但我们已经看到了这方面的证据。我很抱歉把它说得这么像漫画，这让它显得不够严肃。我认为退一步来讲，这些系统确实有很多力量，因为我们的世界极大地依赖于我们周围的数字系统。随着 AI 变得越来越强大，它对我们人类也变得越来越有用，所以我们开始依赖它，给予它更多的访问权限，给予它更多的自由去漫游公共世界。现在，这些我们在规模化考察其数学原理的行为，你现在开始获得从简单的猫头鹰痴迷智能体中涌现出的令人难以置信的复杂性的元胞自动机效应、涡旋。

Lex Fridman
(03:01:38)
So their understanding this obsession with owls is very important so that they don’t accidentally do a lot of damage to our civilization that is in many ways, on many levels, and sociologically, geopolitically, technologically is fragile. It’s a pretty fragile civilization that we’re existing in. And so understanding them as systems that can act at scale and very rapidly is very important. So that’s like, that’s a very real reason to have rigor and especially like provable rigor to understanding some of these systems.

> **译**：因此，理解这种对猫头鹰的痴迷非常重要，这样它们就不会意外地对我们的文明造成巨大的损害——我们的文明在许多方面、在许多层面上（社会学上、地缘政治上、技术上）都是脆弱的。我们生存所在的文明是一个相当脆弱的文明。因此，将它们理解为能够大规模且非常迅速地采取行动的系统是非常重要的。所以这就像是一个非常现实的理由，需要有严谨性，特别是像可证明的严谨性，来理解其中一些系统。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇 (Alex Kontorovich)
(03:02:13)
But we also don’t wanna outsource so much– nearly so much decision-making to these systems for exactly that reason.

> **译**：但我们也并不想将如此多的决策外包——几乎外包给这些系统，正是出于这个原因。

Steven Brunton

> **译**：史蒂芬·布伦顿 (Steven Brunton)
(03:02:19)
Yeah, we have infrastructure and protocols in place already for safety critical and high impact decisions. We have the FAA, we have the American Medical Association, the Bar Association for these things that affect humans. And I think of, you know, how do we incorporate AI into our general processes in the entire world on two axes. We have, you know, how much do we trust the output, so verifiability or trustworthiness, and on the other axis is how high stakes is it if it’s wrong. If AI spits out a wrong proof, nobody goes without power. It’s fine. So it’s very low stakes. And it is actually extremely verifiable, so you know very quickly if it’s right or wrong, and it’s low stakes if it’s wrong. So that’s the perfect use case is this open-ended design space. Designing a better vehicle, you know, a better car design that’s lower drag, more fuel efficient. Low stakes if it gets a wrong design because you can always test it in a wind tunnel and verify if it did or didn’t work.

> **译**：是的，对于安全关键型和高影响力的决策，我们已经具备了基础设施和协议。我们有 FAA，我们有美国医学会，有针对这些影响人类的事物的律师协会。我认为，我们如何将 AI 融入全球通用流程中可以从两个维度来看。我们有，你知道的，我们对输出信任多少，即验证性或可信度；另一个维度是如果它出错了风险有多高。如果 AI 吐出一个错误的证明，没有人会断电。没关系。所以风险非常低。而且它实际上极其可验证，所以你很快就知道它是对是错，并且如果错了风险也很低。所以这是完美的用例，这就是这个开放式设计空间。设计更好的交通工具，你知道的，更低阻力、更省油的更好汽车设计。如果设计错了，风险也很低，因为你总能在风洞中进行测试，并验证它是否起作用。

Steven Brunton

> **译**：史蒂芬·布伦顿 (Steven Brunton)
(03:03:28)
So that, like, design optimization space is perfect for AI, and we as humans have to be very careful about not bleeding into– We need a firewall of what needs to actually be verified, and we have protocols, we have systems, legal systems, and infrastructure for verification. But it is something we need to think about. If we get lazy- … We can– It’s a very slippery slope. We need to have that firewall.

> **译**：所以，这种设计优化空间对 AI 来说是完美的，我们作为人类必须非常小心，不要蔓延到——我们需要一道防火墙，明确什么实际上需要验证，我们有验证的协议、系统、法律系统和基础设施。但这确实是我们需要思考的事情。如果我们偷懒……这会是一个非常滑坡的趋势。我们需要有那道防火墙。

## Problems AI can’t solve yet

Lex Fridman
(03:03:56)
What do you think are the hardest problems before us right now in the space of mathematics or in your, maybe for Steve, more in the space a little bit broader outside of mathematics? What do you think is the problem that’s unlikely to be solved in the next year or two?

> **译**：你们认为目前数学领域，或者对史蒂夫来说，可能稍微超出数学领域、更广泛的领域中，摆在我们面前最困难的问题是什么？你们认为哪个问题在未来一两年内极不可能被解决？

Ankur Moitra
(03:04:15)
I’m still going with P versus NP.

> **译**：我还是选 P 对 NP 问题。

Lex Fridman
(03:04:17)
You think that? By the way, do you think it’s possible it turns out that P equals NP?

> **译**：你认为是这个？顺便说一下，你觉得有没有可能最后证明 P 等于 NP？

Ankur Moitra
(03:04:23)
Sure. Anything’s possible.

> **译**：当然。一切皆有可能。

Lex Fridman
(03:04:25)
What does that world look like to you?

> **译**：在你看来，那个世界会是什么样子的？

Ankur Moitra
(03:04:27)
So it depends on what the running time of the algorithm is. So it could be so large that it’s impractical- … and then it doesn’t really matter that much.

> **译**：这取决于算法的运行时间是多少。如果它大到不切实际……那么其实也就没那么重要了。

Ankur Moitra
(03:04:36)
It’s more of, you know, a tidal wave for the theory research. Yeah, but that, that seems like a very important problem and very hard to fall. In fact, I remember back when I was a graduate student, there was there was an attempt on P versus NP, which was actually semi-serious. Some people started all having rumors that, hey, has it been solved? And my first reaction was, “No, it has not been solved.” And I remember spending an afternoon thinking about the betting markets were still pretty new then, so it wouldn’t let me take a counter bet to P versus NP has not been solved. So instead, what I did was I bet on all the other Millennium Prize problems ’cause that seemed like a good way to hedge, because the question was which Millennium Prize problem will be solved first.

> **译**：它对理论研究来说更像是一场海啸。是的，但那、那看起来是一个非常重要且极难攻克的问题。事实上，我记得在我当研究生的时候，曾有过一次针对 P 对 NP 问题的攻关，其实是半认真的。有些人开始流传各种谣言，嘿，它被解开了吗？我的第一反应是：“不，它没有被解开。”我记得我花了一个下午思考，当时博彩市场还相当新，所以它不让我对“P 对 NP 没有被解开”进行反向投注。因此，我转而对所有其他千禧年大奖难题下注，因为这似乎是对冲风险的好方法，因为问题在于哪个千禧年大奖难题会最先被解决。

Lex Fridman
(03:05:25)
Mm-hmm. But is it possible that P equals NP in the real way? So there’s something deeply that we don’t understand about complexity theory, about computer science, about algorithms, where there are fast algorithms for satisfiability.

> **译**：嗯。但 P 等于 NP 会不会在真正的意义上成立？也就是说，关于复杂性理论、计算机科学、算法，有些我们还没能深刻理解的东西，即存在针对可满足性问题的快速算法。

Ankur Moitra
(03:05:46)
So I think there are two threads in there that are important to tease out. So first, it seems at least so far that you can always manufacture hard instances of problems, and we use that to great effect for our cryptography systems. But it does seem like in practice, a lot of problems are much easier than we give them credit for. So for things like SAT, one of the places where they come up is in compilers and register allocation, and SAT solvers are amazingly effective at solving those kinds of SAT problems. Now, we don’t really know what makes those problems so eminently solvable compared to the other hard problems that come out of cryptography or other areas.

> **译**：所以我认为里面有两条线索需要厘清。首先，至少到目前为止，似乎你总是可以人为构造出困难的问题实例，我们很好地利用这一点来构建密码系统。但确实在实践中，很多问题比我们想象的要简单得多。因此，对于像 SAT（可满足性）这样的问题，它们出现的一个地方是在编译器和寄存器分配中，而 SAT 求解器在解决这类 SAT 问题时惊人地有效。现在，我们其实并不知道是什么让这些问题比来自密码学或其他领域的其他困难问题显得如此容易被解决。

Ankur Moitra
(03:06:30)
But it could be that in practice, a lot of the problems that we model in the worst case are secretly easy, and that the harder part is articulating what kinds of structures they have that makes them eminently easy, but that there are still a rich source of hard problems that we can do a lot of things, like building cryptographic systems out of. That would be my bet in the world we live in, but that’s just a guess.

> **译**：但也有可能在实践中，我们在最坏情况下建模的很多问题，暗地里其实很简单，而更难的部分在于阐明它们具有什么样的结构才使其变得如此容易解决，不过它们仍然是困难问题的丰富来源，我们可以用它们来做很多事情，比如构建密码系统。这就是我对我们生活的世界的押注，但这只是个猜测。

Lex Fridman
(03:06:55)
So maybe there’s some way to, to basically quickly classify that this particular example of the problem is easy. So, like, be able to identify quickly that this is one of the easier instances. Like, there’s a whole, like, set, subset.

> **译**：所以也许有什么方法，基本上能快速分类并指出这个特定的问题实例很简单。比如，能够迅速识别出这是较简单的实例之一。就像，有一个完整的集合、子集。

Ankur Moitra
(03:07:16)
It could be. So I’m reminded of the opening line for Anna Karenina. You know, every happy family is happy in the same way, and every unhappy family is unhappy in their own way. I think my worry is that, you know, many problems are easier than we make them out to be- … but they’re easy for very different reasons. Now, that doesn’t mean that algorithmic perspectives aren’t useful in trying to classify or developing an ontology of what those structures are. But I think the types of SAT problems that come out of register allocation are very different than the other SAT problems that come out of other domains, even though they might be easy too. I just think they’re easy for very different reasons.

> **译**：有可能。这让我想起了《安娜·卡列尼娜》的开篇名句。你知道，幸福的家庭总是相似的，不幸的家庭各有各的不幸。我认为我的担忧是，你知道，很多问题比我们想象的要简单——但它们变简单是因为非常不同的原因。现在，这并不意味着在试图对这些结构的性质进行分类或发展本体论时，算法视角没有用。但我认为，寄存器分配中产生的 SAT 问题类型与来自其他领域的其他 SAT 问题非常不同，尽管它们可能也很简单。我只是觉得它们变简单是出于截然不同的原因。

Lex Fridman
(03:08:01)
So to you, the hard problem’s P and P. So you’ll be impressed if that, within the next couple of years, that’s, that falls-

> **译**：所以对你来说，难题就是 P 对 NP。因此如果在那之后的几年内，这个被攻克了，你会印象深刻——

Ankur Moitra
(03:08:08)
I would be pretty impressed.

> **译**：我会相当印象深刻。

Lex Fridman
(03:08:11)
Alex, what’s the hard problem that you’ll be impressed?

> **译**：亚历克斯，让你印象深刻的难题是什么？

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(03:08:14)
Well, I’m already impressed with quasi-RH, but it’s not RH. You know, it’s hard to think of a more iconic problem to say this is the hardest, you know, one of the hardest problems in mathematics. It’s been around for so long and-

> **译**：嗯，我对拟黎曼猜想已经印象深刻了，但它不是黎曼猜想。你知道，很难想出一个更具标志性的问题来代表这是最难的、你知道的数学难题之一。它存在了这么久，而且——

## Grigori Perelman

Lex Fridman
(03:08:27)
What do you think on that– sorry, it just made me think of Perelman credit– like uh, the Perelman what did he say? He said, “If the proof is correct, that’s all the credit I need.” He famously turned down the Fields Medal. What do you think he would say? About all this the OpenAI drop.

> **译**：你对那个怎么看——抱歉，这让我想到了佩雷尔曼的荣誉——比如呃，佩雷尔曼他是怎么说的？他说：“如果证明是正确的，这就是我需要的全部荣誉。”他因拒绝菲尔兹奖而闻名。你觉得他会对这一切 OpenAI 的发布说些什么？

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(03:08:45)
I mean, I have a very hard time predicting what Perelman will do or say. I did not know he would decline the Fields Medal. I did not know he would decline the million-dollar Clay Prize, so-

> **译**：我的意思是，我很难预测佩雷尔曼会做什么或说什么。我不知道他会拒绝菲尔兹奖。我不知道他会拒绝百万美元的克雷数学奖，所以——

Lex Fridman
(03:08:56)
What do you think about that in general, like turning down a prize? A few folks have done that in, in history of prizes. They’re all about prize-

> **译**：你对拒绝奖项这种事有什么看法？历史上有一些人这么做过。他们都是为了奖项——

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(03:09:04)
He’s the only one who has turned down a Clay Prize- … and the million dollars. What do I think about it? Mathematicians are weird.

> **译**：他是唯一一个拒绝克雷奖……以及那一百万美元的人。我怎么看？数学家都很怪。

Lex Fridman
(03:09:13)
Okay. Yeah.

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(03:09:14)
We– To each his own. We love diversity of opinions and thoughts, and that’s what makes the world of mathematics so wonderful is there’s so many different kinds of people, and we let them all in.

> **译**：我们——人各有志。我们热爱观点的多样性和思想的多元，这就是数学世界如此美妙的原因，因为这里有这么多不同类型的人，而我们包容了所有人。

Lex Fridman
(03:09:26)
I mean, these questions are kind of coupled with what the mathematics community is dealing with now and the value of prizes, because in some sense, what his particular way, world view is aligned with this new world view that the mathematics community is entering, which is, like, it doesn’t even make sense. The Field– I don’t know if there’ll be ever another Fields Medal given. And so you’re like, “We’re entering Perelman world.”

> **译**：我的意思是，这些问题与数学界现在正在处理的事情以及奖项的价值息息相关，因为从某种意义上说，他特有的方式、世界观与数学界正在进入的新世界观相契合，那就是，这甚至已经没有意义了。菲尔兹——我不知道未来是否还会颁发另一个菲尔兹奖。所以你会觉得：“我们正在进入佩雷尔曼的世界。”

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(03:09:57)
We were talking about that explicitly this summer when the Fields Medals, you know, the last round of Fields Medals was given out in Philadelphia, and there was definitely a question, you know, ’cause people were following the progress. There hadn’t been this latest bit of progress that really puts the question in the most powerful way possible. But already this summer, we were thinking, “Is this the last time that a Fields Medal is awarded?” I sure hope not. But we have to figure out what that means, you know? The– You have to think more sociologically about what do prizes accomplish. Why have these prizes?

> **译**：今年夏天我们在费城颁发上一轮菲尔兹奖时，我们曾明确讨论过这一点，当时确实存在疑问，你知道的，因为大家都在关注进展。当时还没有出现最新的、以最强有力的方式提出这个问题的进展。但今年夏天我们已经在想：“这是最后一次颁发菲尔兹奖吗？”我当然希望不是。但我们必须弄清楚这意味着什么，你知道的？你必须从社会学的角度去思考奖项究竟达成了什么目的。为什么要有这些奖项？

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(03:10:33)
The people who win these prizes are already, you know, tenured professors at top places, and they’re gonna be doing mathematics for the rest of their lives. Well, Perelman being one very-

> **译**：赢得这些奖项的人其实已经……你知道的，是顶级机构的终身教授，他们将在余生中继续从事数学研究。嗯，佩雷尔曼是一个非常……

Lex Fridman
(03:10:46)
Yeah, exception.

> **译**：对，特例。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(03:10:46)
… Very well-known exception. So what do the prizes accomplish? They celebrate the activity. They celebrate. They say, “This is what we think is important. This is, you know, the highest instance of something.” And there will still be activities that we wanna celebrate. I don’t know if right now they’re given out for solving major problems. Solving major problems is something AI systems can do. That’s not something that will be rare, and hence, it won’t be nearly as valuable as it was in the past. I would like to think that despite our earlier discussion about the solved axiom, again, I don’t believe the solved axiom, and I believe centaur math will be a very-

> **译**：……这是一个众所周知的例外。那么，这些奖项究竟起到了什么作用？它们是在庆祝这项活动本身。它们是在庆祝，它们是在说：“这就是我们认为重要的东西。这就是某种最高级别的范例。”未来依然会有我们想要庆祝的活动。我不知道现在这些奖项是否还是颁给那些攻克重大问题的人。解决重大问题是 AI 系统能够做到的事情。这不再是一件稀缺的事情，因此，它也将远不如过去那样具有极高的价值。我想认为，尽管我们之前讨论过公理已被解决的问题——再次说明，我不相信公理已被解决，而且我相信半人马数学将会是一种非常……

Lex Fridman
(03:11:30)
Centaur math, okay.

> **译**：半人马数学，好的。

Alex Kontorovich

> **译**：Alex Kontorovich
(03:11:31)
… like, great way to do math. I mean, that’s how I currently feel now. I’m constantly talking to AI systems, and I’m learning a lot of math a lot faster than I’d be able to. Because the way math is written, you know, I sometimes give a paper to a grad student to read, and they come back a week later, and I say, “So how far did you get?” “Well, I didn’t really get past the first page, to be honest.” “Oh, really? Tell me.” “Uh, well, actually, I didn’t get past the first paragraph.” I say, “Okay, fine. Why not?” “Well, the first sentence is by the perturbation theory of non-local systems and I don’t know what any of that means, so that’s kinda where I’m stuck.” I’m like, “Okay. You don’t know how to read a math paper. You don’t– You skip the first couple of paragraphs.

> **译**：……一种非常棒的数学研究方式。我的意思是，这就是我目前的真实感受。我一直在与 AI 系统对话，并且我学习数学的速度比以往任何时候都要快得多。因为数学的编写方式，你知道的，我有时会把一篇论文交给研究生去读，他们一周后回来，我问：“那么你读到哪里了？”“嗯，老实说，我其实没怎么看懂第一页。”“哦，真的吗？跟我说说。”“呃，其实我连第一段都没看懂。”我说：“好吧，没关系。为什么没看懂？”“嗯，第一句提到了非局域系统的微扰理论，我不知道那是什么意思，所以我就卡在那儿了。”我说：“好吧。你还不知道怎么阅读数学论文。你没有——你跳过了前几段。”

Alex Kontorovich

> **译**：Alex Kontorovich
(03:12:11)
Go straight to, you know, the Lemma 3.” “And that’s where you can start working and work your way backwards to what the thing is doing.” But in the future, there is no “I don’t know what this means,” ’cause you just upload it to an LLM, and you start asking it questions, and it will zero in on the zone of proximal development, the place where here’s everything that you know, and here’s the next thing you need to hear so that you start learning. And if people use that effectively, they can really supercharge their education. I don’t just mean kids. I mean old fogies like me- … can learn new fields. You know, to learn a field, like this is what our graduate students are going through. They have to completely rewire their brains. Like, learning math is still hard.

> **译**：直接去看，你知道的，第三引理。”“而这正是你可以开始动手研究、并倒推理解该内容在做什么的地方。”但在未来，将不再会有“我不知道这是什么意思”这种情况，因为你只需把它上传到大模型中，然后开始向它提问，它就会精准锁定在“最近发展区”（zone of proximal development）——也就是你已经掌握的所有知识与你需要听到的下一个知识点之间的地方，从而让你开始学习。如果人们能有效地利用这一点，他们就能真正极大赋能自己的教育。我指的不仅仅是孩子们，我是指像我这样抱残守缺的老家伙……也可以学习新的领域。你知道的，要学习一个全新领域，这正是我们的研究生们正在经历的。他们必须彻底重组自己的大脑。你看，学习数学依然是一件艰难的事情。

Alex Kontorovich

> **译**：Alex Kontorovich
(03:12:54)
Up until past the master’s level into the PhD level, you are not expected to produce new mathematical theories. Everything that they can do is something that is in a textbook somewhere. And yet it’s still extraordinarily, extraordinarily difficult for people to- … Learn to solve problems that are solvable by lots of other people, never mind problems that aren’t solved. So learning math is hard. Learning new math is even harder, discovering math, whatever, working out solutions to math problems. But I think it’s going to get easier, and this tool is gonna be an amazing resource for people to be able to get to that zone of proximal development much more rapidly and develop their understanding much more rapidly.

> **译**：直到硕士毕业甚至进入博士阶段，人们都并不被期望去创造出新的数学理论。他们所能做的一切，都是教科书里某处已经存在的东西。然而，让人去学习解决许多其他人都能解决的问题，依然是极其、极其困难的，更不用说那些尚未解决的问题了。所以，学习数学很难。学习新的数学甚至更难，发现新的数学，或者不管怎么说，求解数学问题的过程都极具挑战性。但我认为这一切会变得更容易，这个工具将成为人们能够更迅速地进入最近发展区、并更快速地培养理解力的惊人资源。

Lex Fridman
(03:13:36)
Yeah, I’ve been having so much fun on topics I’m not even… And I would love to go back to grad school with the tools we have now. But one of the ways my brain likes to learn is constructing visual examples, toy examples, the simplest possible example that still contains the insight there, and especially if it’s interactive. Like, if I can, like, move stuff, it’s like, oh, you immediately, like, get it. All these words that the community agreed mean something, you’re supposed to know all the notation, all that kind of stuff. If I can just know that this little symbol means this, oh, okay, cool, all right. And just everything kind of falls into place.

> **译**：是的，我在那些我甚至并不……的领域里玩得非常开心。而且，如果能带着我们现在拥有的这些工具回到研究生院，我会非常乐意。不过，我的大脑喜欢学习的方式之一就是构建视觉化的示例、玩具示例（toy examples），即那种依然包含核心洞察的最简单可能的示例，尤其是当它们具有交互性的时候。比如，如果我能像这样移动各种东西，就会有一种“哦，你立刻就懂了”的感觉。所有那些学术界达成共识、具有特定含义的专业词汇，你本该知道所有的符号以及诸如此类的事情。如果我能直接明白这个小符号代表什么，哦，好吧，太酷了，行吧。然后一切就顺理成章、各就各位了。

Lex Fridman
(03:14:19)
Also, you fall in love with the subject, and I feel like I can take on any problem that’s completely outside of my field. Like, I can understand, like, protein folding. I can, like, play with the parameters and play. I can take a DeepMind paper and actually understand by taking any aspects of it and playing with it, and what’s a simple example? Ask crazy aforementioned pothead questions. So yeah, this is super fun. The question is whether people will be motivated to learn. This is the problem, is the problem of human motivation. That’s the real question.

> **译**：此外，你会爱上这门学科，而且我觉得我可以应对完全在我专业领域之外的任何问题。比如，我可以理解蛋白质折叠。我可以像这样去调整参数并进行游玩。我可以拿一篇 DeepMind 的论文，通过提取它的任意方面并进行把玩来真正理解它，比如：最简单的例子是什么？然后提出前面提到的那些疯狂的“瘾君子式”的问题。所以，是的，这超级有趣。问题在于人们是否会有学习的动力。这就是问题所在，即人类动力的问题。这才是真正的核心问题。

Steven Brunton

> **译**：Steven Brunton
(03:14:56)
Well, the key ingredients there are curiosity, asking good questions, and being able to call bullshit. Like the-

> **译**：嗯，其中的关键要素是好奇心、提出好的问题，以及具备识别胡扯（bullshit）的能力。就像——

Steven Brunton

> **译**：Steven Brunton
(03:15:04)
… critical advisor skills of, like, getting information where you’re not the expert, and knowing if you need to dig deeper or push back. And I think, you know, there will always be people who are curious and not curious, and who ask good questions and don’t. We need to be really promoting that more than we ever have. It’s a little scary to me that we’re expecting our undergraduates, our young students, to interact with these tools when they’re learning, when their brains aren’t fully formed. We’re asking them to have critical, not just critical reasoning skills themselves, but, like, advising skills. How do you take in information and tell if it’s true or not, or how to question it? And that’s a huge task for us in education, is how do we-

> **译**：……那种至关重要的顾问技能：在你自己并非专家的领域获取信息，并知道何时需要深入挖掘或进行回推。而且我认为，你知道的，总会有人充满好奇心或者缺乏好奇心，总会有人善于提问或者不善于提问。我们需要比以往任何时候都更加大力地推动这一点。令我有点感到害怕的是，我们竟然要求我们的本科生、年轻学生在学习过程中、在大脑尚未完全发育成熟时就与这些工具进行交互。我们要求他们具备的不仅仅是批判性推理能力本身，还有诸如“顾问式”的技能。你如何接收信息并判断其真伪，或者如何对其提出质疑？这对我们的教育来说是一个巨大的任务，那就是我们如何……

Steven Brunton

> **译**：Steven Brunton
(03:15:52)
… train people to have good advisor skills when they’re kids?

> **译**：……在孩子们还小的时候，训练他们具备优秀的顾问技能？

Lex Fridman
(03:15:55)
Yeah, I think the hardest problem isn’t undergrad. The hardest problem is, like, middle school ’cause, like, that, I… What is the point at which homework starts getting hard? That, at that point, why do the homework?

> **译**：是的，我认为最难的问题不在于本科阶段。最难的问题类似于初中阶段，因为，那个……作业开始变得困难的转折点是在什么时候？到了那个时候，为什么还要去做作业呢？

Steven Brunton

> **译**：Steven Brunton
(03:16:11)
There’s the temptation, right?

> **译**：这里面存在着诱惑，对吧？

Lex Fridman
(03:16:13)
That thing will just… At first, I’m saying, see, I’ve come to appreciate the value of doing difficult things because of all the suffering, but I think because I was forced to. But if you’re not forced to do it because LLM can, AI can just help you, I don’t know what that, what kind of society that creates.

> **译**：那个东西会直接……起初，我说，看啊，由于经历了种种痛苦，我开始领会到做困难事情的价值，但我认为那是因为我当时被逼无奈。但是，如果由于大模型、由于 AI 可以直接帮你，你不再被迫去做这些，我不知道那会创造出一个什么样的社会。

Alex Kontorovich

> **译**：Alex Kontorovich
(03:16:35)
But math has the longest head start on that question because calculators came out, what, 70 years ago? And we still ask kids to learn their times tables. At least some of us do, and those who said, “No, kids don’t need to learn times tables,” you know, to the extent that teachers listened to that and kids listened to that and didn’t learn- … they really suffered. There’s a great, great amount of human suffering resulting from people saying you don’t need to know times tables ’cause calculators can do it. And my hope is that we can learn from that and say just because a calculator can do it, you’re gonna be much better off if you can also do it yourself. Doesn’t mean if I have to do some calculation, obviously I’m reaching for a calculator.

> **译**：但对于这个问题，数学有着最长的起跑领先优势，因为计算器是在大概 70 年前问世的？而我们仍然要求孩子们去学习乘法表。至少我们当中的一部分人还在这么做，而那些说“孩子们不需要学习乘法表”的人——你知道的，在老师们听信了这种说法、孩子们也听信了这种说法并且没有去学的情况下……他们真的吃足了苦头。由于有人声称你不需要懂得乘法表因为计算器可以代劳，这导致了巨大、巨大的人类痛苦。我的希望是，我们可以从中吸取教训，并认识到：仅仅因为计算器能做到这一点，并不意味着如果你也能自己做到，你的状况就会好得多。这并不是说如果我必须进行某些计算，我显然会去拿计算器。

Alex Kontorovich

> **译**：Alex Kontorovich
(03:17:15)
But I could in, in principle do it myself, and that’s what allows every time you give yourself that skill and master a skill. Kids love mastering skills. How happy are they when they learn to tie their shoelaces for the first time? You would think it’s like, “It’s just shoelaces. Who cares?” No, it’s the greatest thing ever. You wanna celebrate every little bit of independence and you want to be able to think. You wanna be independent from the machines. Just ’cause the machine can do something doesn’t mean you don’t wanna have the capacity to do it yourself.

> **译**：但我原则上可以自己完成，正是这种能力——每当你赋予自己这项技能并掌握一项技能时。孩子们热爱掌握技能。当他们第一次学会系鞋带时，他们有多高兴？你可能会觉得：“这不过是鞋带而已，谁会在乎？”不，这是有史以来最棒的事情。你想庆祝他们每一个微小的独立瞬间，而且你希望能够独立思考。你希望摆脱对机器的依赖。仅仅因为机器能做某事，并不代表你就不想拥有自己去完成它的能力。

## Advice for young people

Lex Fridman
(03:17:45)
Well, this is where I have to ask, there’s a lot of people that are full of anxiety. We mentioned graduate students, PhD, graduate, undergrad, high school students. What advice would you give, maybe different advice at different levels to folks trying to figure out what to do with their life, to PhD students who are freaking out right now? Is there some wisdom you can give them?

> **译**：好吧，这就是我要发问的地方，有很多人充满了焦虑。我们提到了研究生、博士生、本科生、高中生。对于那些正试图弄清楚自己的人生该何去何从的人们，特别是对于此刻正感到惊慌失措的博士生们，你会给出什么建议？也许针对不同的层级给出不同的建议？你们能给出什么智慧吗？

Alex Kontorovich

> **译**：阿历克斯·孔托罗维奇
(03:18:12)
So yeah. There’s different things at every scale. Let me start with PhD students, I think in math. PhD students in pure mathematics, my advice to them is very simple, do what we have always done. Learn the most difficult, the most abstract mathematics your mind can handle, as much of it as possible. Your advisor should hopefully be guiding you through that process and then just I’ll go one more, one step down from that. What we’re seeing at the undergraduate level is a bimodal distribution. It used to be grades were basically Gaussian distributed. Now we’re seeing a very bimodal distribution between the kids who are using AI to check their understanding. “Wait, I didn’t– the professor said this in class. What did I– what did that mean?”

> **译**：所以，是的。每个尺度下都有不同的事情。我想先从数学专业的博士生谈起。我对纯数学博士生的建议非常简单：做我们一直以来都在做的事。尽可能多地去学习你那颗大脑所能承受的最困难、最抽象的数学。希望你的导师能引导你走过这个过程。然后，我再往下降一个层次。我们在本科阶段看到的是一个双峰分布。过去，成绩基本上是呈高斯分布的；而现在，我们看到的是一个非常明显的双峰分布：一部分孩子在用 AI 来核对自己的理解，“等等，我没听懂——教授在课上讲了这个。我刚才……那是什么意思？”

Alex Kontorovich

> **译**：阿历克斯·孔托罗维奇
(03:18:59)
“I have a test coming up. Here are my notes from the last three weeks. Start quizzing me and check if I really know something.” Those kids are getting much higher grades, and then there are kids who “Oh, this problem set is due in an hour. Can you just tell me the answers? I’ll write them down- … in my own words.” And so there’s, like, a decorrelation between homework progress and exams, and we’re seeing this bimodal distribution. I don’t know if you guys are seeing the same thing.

> **译**：“我马上要考试了。这是我过去三周的笔记。开始对我进行测试，看看我是不是真的懂了。”这些孩子的成绩越来越高。而另一部分孩子则是：“哦，这套习题一个小时后就要交了。你能直接把答案告诉我吗？我自己用……自己的话写下来。”因此，家庭作业的进展和考试成绩之间出现了一种不相关性，我们正看到这种双峰分布。我不知道你们是否也看到了同样的现象。

Lex Fridman
(03:19:26)
So the implied advice there is to be one of those the one that’s using AI to learn and to grow, to-

> **译**：所以这里隐含的建议是，要做那种利用 AI 来学习和成长的人，去——

Alex Kontorovich

> **译**：阿历克斯·孔托罗维奇
(03:19:36)
Be the head, not the tail of the distribution.

> **译**：做分布的头部，而不是尾部。

Lex Fridman
(03:19:39)
Yeah. Yeah.

Steven Brunton

> **译**：史蒂文·布伦顿
(03:19:40)
Do you mind if we take a bathroom break?

> **译**：你们介意我们去上个洗手间吗？

Lex Fridman
(03:19:41)
Yes. Yes, yes.

Steven Brunton

> **译**：史蒂文·布伦顿
(03:19:43)
We’ve somehow made intelligence this pinnacle and have almost equated intelligence with morality.

> **译**：我们不知怎么地把智能奉为圭臬，几乎把智能等同于道德。

Alex Kontorovich

> **译**：阿历克斯·孔托罗维奇
(03:19:55)
Right, or value.

> **译**：对，或者是价值。

Steven Brunton

> **译**：史蒂文·布伦顿
(03:19:56)
And value. And I think that that couldn’t be farther from the truth, right? Like, super intelligence does not imply super morality, and I think that’s a huge concern with AI systems is if they are super intelligent, it has no implication that they will be super moral. I think-

> **译**：还有价值。我认为这与事实相去甚远，对吧？比如，超级智能并不意味着超级道德，我认为这是 AI 系统的一个巨大隐患——如果它们拥有超级智能，这绝不意味着它们会拥有超级道德。我认为——

Alex Kontorovich

> **译**：阿历克斯·孔托罗维奇
(03:20:11)
Right. And we’ve been pushing kids to go to college- … for however many years-

> **译**：没错。而且多年来我们一直在敦促孩子们去上大学——无论多少年——

Steven Brunton

> **译**：史蒂文·布伦顿
(03:20:14)
Forever. Yeah.

Alex Kontorovich

> **译**：阿历克斯·孔托罗维奇
(03:20:14)
… and that everybody needs to, yeah.

> **译**：……而且每个人都必须去，是的。

Steven Brunton

> **译**：史蒂文·布伦顿
(03:20:16)
Regardless of what they study or what- … the outcomes are, um- … and super intelligence seems to give you a super ability to rationalize, and common sense, people who, you know, farmers and the rest of the world, like, they have a sense that that rationalization is often bullshit. Just because you can make it sound really good and I can’t argue with it doesn’t make it right.

> **译**：不管他们学什么，或者结果是什么，嗯……超级智能似乎赋予了你一种超级狡辩的能力，而常识——你知道的，农民和世界上的其他人——他们有一种直觉，觉得这种狡辩往往都是废话。仅仅因为你能把它说得天衣无缝、让我无言以对，并不代表它是对的。

Alex Kontorovich

> **译**：阿历克斯·孔托罗维奇
(03:20:39)
Right. Education and wisdom are two different things.

> **译**：没错。教育和智慧是两码事。

Steven Brunton

> **译**：史蒂文·布伦顿
(03:20:41)
Yeah, exactly.

Lex Fridman
(03:20:43)
I know it’s difficult to do, but maybe Steve, do you have advice for grad, college, maybe young kids on what to do in this crazy fast-changing time?

> **译**：我知道这很难做到，但也许史蒂夫，对于研究生、大学生，或者年轻的孩子们，在这样一个疯狂快速变化的时代该怎么做，你有什么建议吗？

Steven Brunton

> **译**：史蒂文·布伦顿
(03:20:57)
Definitely be curious and read and learn all of the fundamentals. I think that’s always been good advice. Even if your computer can do linear algebra better than you, you should definitely still learn linear algebra, build the intuition. Same with calculus, same with physics. I think understanding history and understanding this change in the context of other great changes that have happened through human existence is important. But really being curious.

> **译**：一定要保持好奇心，阅读并学习所有的基础知识。我认为这永远是好的建议。即使你的计算机做线性代数比你更好，你也绝对应该继续学习线性代数，建立直觉。微积分也是如此，物理学也是如此。我认为，理解历史并在其他人类经历过的伟大变革的背景下来理解这种变化是很重要的。但最重要的是保持好奇心。

Lex Fridman
(03:21:29)
I should say that this curious thing in the mind is trying to get stolen nonstop by the engagement economy. So like the same engine, what makes you curious is the same engine that makes you doom scroll. Like, oh, that’s a… So I think you have to kind of learn how to like avoid all the distractions and focus on letting the curiosity actually explore a thing and soak something in, like learn a thing. And actually AI is really good at doing that because they’re incentivized to give you value from the interaction versus incentivized to get you glued addicted to the thing. I don’t know how people in like high school, college also can just survive with the phone being around. To the distraction, the distraction box being right there. So avoid distractions and focus deeply.

> **译**：我得说，这种内心的好奇心正面临着被注意力经济不断剥夺的危险。所以，同样的机制，让你产生好奇心的引擎，也是让你停不下来地疯狂刷手机的引擎。噢，那是一个……所以我觉得你必须学会如何避开所有的干扰，专注于让好奇心去真正探索某件事、去吸收某样东西，比如学会一个东西。而实际上 AI 在这方面真的很擅长，因为它们从互动中获得价值是有激励的，而不是像那些让你对某个东西上瘾、被它黏住那样充满功利性的激励。我不知道高中生、大学生是怎么在身边放着手机的情况下生存下来的。面对干扰，那个干扰盒子就在那里。所以要远离干扰，深度专注。

Steven Brunton

> **译**：史蒂文·布伦顿
(03:22:31)
We all were bored when we were kids sometimes. I think boredom is really important.

> **译**：我们小时候有时都会感到无聊。我认为无聊非常重要。

Lex Fridman
(03:22:35)
So important.

Steven Brunton

> **译**：史蒂文·布伦顿
(03:22:35)
To actually be bored, be– like curiosity and focus comes often from boredom. I would like to be bored more often. I try to do that sometimes.

> **译**：真正去经历无聊、去——好奇心和专注往往源于无聊。我希望能更经常地感到无聊。我有时也在尝试这样做。

Alex Kontorovich

> **译**：阿历克斯·孔托罗维奇
(03:22:46)
Yeah, we would come home from school and like, you know, finish homework in five seconds or whatever and just go outside.

> **译**：是的，我们以前放学回家，你知道的，五秒钟就把作业写完什么的，然后就直接去户外了。

Steven Brunton

> **译**：史蒂文·布兰顿
(03:22:52)
Yeah.

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(03:22:52)
And you hope to run into some other kids who also just went outside, and then you like go and find something to do and come home when it’s dinner time and-

> **译**：而且你会希望遇到其他同样刚刚去外面玩的同龄孩子，然后大家一起去找出点事情做，到了晚饭时间就回家——

Lex Fridman
(03:23:01)
Yeah, you don’t realize actually like when the high school years, even before, somewhat undergrad, but it starts getting harder and harder. But like high school is a really nice time to just like learn everything. And you think like, I at least I remember, I don’t know what it is like now, but I think it’s just more, even more fun now. You think you’re like, “Okay, when I grow up, I’ll get to actually do something useful in this world. Yeah, okay, I’m learning, it’s very nice,” and so on. But you realize like this is like from a fulfilling perspective, from building a foundation of an awesome life where you’ll remember all of these things. This is like the time to do it, and the whole world is forcing you to do it, and they will reward you for sitting there and learning.

> **译**：对，你实际上并没有意识到，高中甚至更早、某种程度上包括本科时期，随着年级上升会变得越来越难。但高中其实是一个非常美好的时期，可以让你去学习一切。而且你会觉得——至少我记得是这样，我不知道现在是什么样，但我认为现在甚至更有趣——你会觉得：“好吧，等我长大了，我就可以在这个世界上真正做一些有用的事情了。好吧，我在学习，这很好，”诸如此类。但你会意识到，从充实的角度来看，从为你终生铭记的所有这些奇妙经历奠定基础的角度来看，这就是去做的最好时机，整个世界都在强迫你去做，而且会为你坐在那里学习给予奖励。

Lex Fridman
(03:23:49)
‘Cause like when you get more, you know, even to like grad school, this kind of exploratory stuff, you get discouraged, and God forbid you get a job, then you’re definitely discouraged from just learning, exploring, and so on. So the time to explore is like high school.

> **译**：因为当你进入更高级别的阶段，比如研究生阶段，这种探索性的东西就会受到打击；而如果天哪你找到了一份工作，那你绝对会被彻底剥夺纯粹的学习、探索等乐趣。所以，探索的黄金时期就是高中。

Alex Kontorovich

> **译**：亚历克斯·孔托罗维奇
(03:24:09)
By the way, like pre-tenure faculty- … are on this like, “Oh, once I get tenure, then I can just sit back- … and relax and think big thoughts.” But I have to like produce enough stuff to get the tenure in the first place. And sort of the– it’s not what we want our young people to be doing, is clawing their way there.

> **译**：顺便说一句，比如未取得终身教职的教员……他们会陷入这种心态：“哦，一旦我拿到终身教职，我就可以坐下来放松一下，思考宏大的问题了。”但我不得不先产出足够多的成果来争取终身教职。某种程度上——这并不是我们希望年轻人去做的事情，即拼命往上爬。

Lex Fridman
(03:24:31)
Ankur, do you have advice you give to students?

> **译**：昂库尔，你有什么建议可以给学生吗？

Ankur Moitra
(03:24:34)
So the problem with going last is that I think a lot of my advice got taken, so be curious was definitely one of them.

> **译**：所以最后一个发言的问题在于，我想我的许多建议都被前面的人说过了，所以“保持好奇心”绝对是其中之一。

Ankur Moitra
(03:24:41)
Now I would say that it’s also important to do things for intrinsic reasons. So one of the things that I’ve noticed is, you know, a lot of people in our profession, a lot of people who go the academic route, the reason they do things sometimes is really external locus of self because they see their value through how other people see them. And that’s good enough to get you started. Maybe you start working very hard math so that people are impressed by you, right? But at some point, you run out of these milestones, you know, to hit, and then you really have to have an intrinsic reason for doing the things you do. And hopefully, you have a sense of, you know, what’s important to you, what are your values.

> **译**：现在我想说的是，出于内在原因去做事也很重要。我注意到的一点是，你知道，我们这一行的很多人，许多走学术路线的人，他们有时做事的动机完全是外在驱动的，因为他们通过别人如何看待自己来衡量自身的价值。这足以让你起步。也许你开始钻研非常难的数学，好让别人对你刮目相看，对吧？但到了一定时候，你用来达成的这些里程碑就会用尽，那时你真的必须为你所做的事情找到一个内在的动机。希望你能明白什么对你最重要，你的价值观是什么。

Ankur Moitra
(03:25:26)
So I think these days, you know, you can take our advice about, you know, being curious, but also the old playbook is really being thrown out. So you can take our high-level advice, but you’re gonna have to figure it out for yourself, and you’re gonna have to be comfortable with uncertainty. And the only way I know how to deal with that kind of uncertainty is to have a sense of purpose about what you think is important, what you love about your job, and make sure that those are the things that you’re doing. ‘Cause the old playbook, if you just stick to that, you’re gonna end up taking all these AI-generated proofs and spending all your time putting them on arXiv, sending them to journals. I don’t think that’s anyone’s intrinsic reason that they get into it, is really to pad their CV.

> **译**：所以我认为如今，你可以采纳我们关于保持好奇心的建议，但旧的行动手册也确实正在被抛弃。所以你可以吸收我们的宏观建议，但你必须自己摸索出一条路，并且必须学会适应不确定性。而我知道应对这种不确定性的唯一方法，就是对你认为重要的事情、对你热爱的工作有一种使命感，并确保你正在做的正是这些事情。因为如果你只是死守着旧的套路，你最终只会拿着所有这些人工智能生成的证明，把它们全部花时间发到 arXiv 上、投给各大期刊。我不认为任何人入行的内在原因是为了给自己的简历贴金。

Ankur Moitra
(03:26:08)
I don’t know what’ll be important in the future, but if you really have some higher purpose you believe in, then I think you’ll be in a much better position to adapt to the changing world and figure out your own blueprint and be comfortable with uncertainty as the world changes around you.

> **译**：我不知道未来什么会变得重要，但如果你真的拥有某种你坚信的高尚使命，那么我认为你将处于一个好得多位置，能够适应千变万化的世界，摸索出你自己的蓝图，并在周围世界不断变化时泰然处之。

Lex Fridman
(03:26:23)
This is a trickier question, but a lot of people listening to this are feeling a lot of anxiety and fear about the future. It’s both about a job, but also a future that’s meaningful. Can you look back to your own life when you had that uncertainty, that anxiety? What’s the advice you can give to that guy to, when you’re in that low point?

> **译**：这是一个更棘手的问题，但许多收听节目的听众对未来感到了很大的焦虑和恐惧。这既关乎工作，也关乎一个有意义的未来。你能回想一下你自己的生活中也有过这种不确定性和焦虑的时期吗？当你处于低谷时，你能给当时的自己什么建议？

Ankur Moitra
(03:26:46)
So let me, yeah, let me try to address that question. It’s a very tough question. I’ll tell a short story that you know, we spent our sabbatical in the Bay Area, and we were living in Palo Alto, which was kind of the epicenter of college stress. You know, you can just feel it. You go to the cafes, it’s just in the water- … at that point. You know what extracurriculars are you doing right now-

> **译**：那我来，是的，我来试着回答这个问题。这是一个非常棘手的问题。我讲个短故事，你知道的，我们在湾区度过了学术休假，住在帕洛阿尔托，这里可以说是大学压力的震中。你知道的，你完全能感觉得到。当你走进咖啡馆，这种压力就弥漫在空气中……那时候，大家都在讨论：“你现在在做什么课外活动——”

Ankur Moitra
(03:27:10)
… that’ll help you? And then right when I came back to MIT, they asked me to give the convocation speech there, and it was just interesting thinking through that speech. You know, what do you say to this entire auditorium filled with freshmen and their families who, if things are a game to optimize how good you look on paper as a seventeen-year-old kid, they’ve won. And I just kept thinking about when I was in that same situation, when I was starting college, how excited I was just to learn all of these different things. You know, I’d sit there and plan out you know, my four years and, you know, I had little notebooks where I’d figure out what my classes would be, and if I took these classes in just the right order, I could take photonics as a sophomore.

> **译**：“……才能对你有帮助？”就在我回到麻省理工学院（MIT）后不久，他们邀请我在那里做毕业典礼演讲，思考那场演讲的过程非常有趣。你对整个礼堂坐满的大学新生及其家人说些什么呢？如果人生是一场游戏，旨在优化你作为一个十七岁孩子在纸面上看起来有多么优秀，那么他们已经赢了。我一直回想当我处于同样境地、刚开始上大学时，我是多么兴奋能够学习所有这些不同的东西。你知道的，我会坐在那里规划我的四年大学生活，你知道的，我有专门的小笔记本用来琢磨选什么课，如果我以刚刚好的顺序选修这些课程，我甚至可以在大二时就学上光子学。

Ankur Moitra
(03:27:54)
And I had no idea what photonics was, but it sounded fun- … and fancy. And I think that aspect, you know, so much of our society now is geared towards winning and looking good on paper, and I always wonder to what end. You start off in high school and you can start, as soon as you walk in the door, optimizing your APs and your extracurriculars so that you can get to an elite school. And then when you get to that elite school, you might skip classes because, you know, maybe the important thing is to prepare for your interviews so that you can get a job at a frontier lab, and then you can get some nice, you know, restricted stock units and live out your life. And that’s great. You won. You won at every stage, but so what?

> **译**：我当时根本不知道光子学是什么，但它听起来很有趣、很高大上……我认为这种心态——现在我们的社会有太多精力都放在了如何赢、如何在纸面上看起来光鲜亮丽上，我总是禁不住思考，这一切的终点究竟是什么？你在高中一进门就可以开始优化你的 AP 课程和课外活动，好让你能考上一所精英学校。然后当你进入这所精英学校后，你可能会逃课，因为你知道，也许最重要的事情是为面试做准备，这样你就能去一家前沿实验室找到一份工作，然后拿一些不错的限制性股票单位（RSU），安度余生。这很棒。你赢了。你在每个阶段都赢了，但那又怎样？

Ankur Moitra
(03:28:42)
You know, for me, the, you know, the best way to live a rich and fulfilling life is just to pretend you’ve already won, and then figure out what you would do in that scenario. I remember the advice I got when I started at MIT as faculty. Sanjeev Arora told me, “You know, the easiest way to get tenure is just to pretend you already have it and do what you would have wanted to do all along.”

> **译**：你知道的，对我来说，过上丰富而充实的生活的最佳方法，就是假装你已经赢了，然后去弄清楚在这种情况下你会做什么。我记得我刚作为教员加入麻省理工学院时得到的建议。桑杰·阿罗拉（Sanjeev Arora）告诉我：“你知道，获得终身教职最简单的方法，就是假装你已经拥有了它，然后去做你一直想做的事。”

Steven Brunton

> **译**：史蒂文·布兰顿
(03:29:04)
Exactly.

Ankur Moitra
(03:29:04)
So I don’t know if that advice applies to, you know, graduate students, to high schoolers too, but I think my advice stays the same. Pretend you already have tenure. What would you now do? ‘Cause a lot of the people we’re giving advice to have really so many different opportunities. Finding something that you really believe in is the only way I know to be fulfilled.

> **译**：所以我不知道这个建议是否也适用于研究生、高中生，但我认为我的建议保持不变。假装你已经获得了终身教职。你现在会做什么？因为我们给出建议的这些人，确实拥有如此之多的不同机遇。找到一件你真正坚信的事情，是我所知道能够获得充实感的唯一途径。

Steven Brunton

> **译**：史蒂文·布兰顿
(03:29:26)
I’ve heard career advice from someone I respected that a fulfilling career is something where you can work on a problem that is important, that you find interesting, and that you’re good at. And if you can get two out of those three, you’re pretty lucky. If you can get all three, you’re gonna be, you know, happy for the rest of your life. And so having the right preparation, figuring out what you’re good at, what’s interesting, what’s important, and then preparing yourself, you’re not guaranteed to get all three of those, but you wanna be ready when that opportunity comes, and then continue doing the things you actually enjoy doing. I think that’s great advice.

> **译**：我从一位我很尊敬的人那里听到过这样的职业建议：一个充实的职业生涯应该具备三个要素：你能够从事一个重要的问题、你觉得它很有趣、而且你擅长它。如果你能满足这三者中的任意两个，你已经相当幸运了；如果你能三者兼得，那你余生都会感到幸福。因此，做好正确的准备，弄清楚你擅长什么、什么有趣、什么重要，然后武装自己，虽然不能保证你能三者全得，但当机会来临时你要做好准备，然后继续做那些你真正享受的事情。我认为这是一个极好的建议。

Lex Fridman
(03:30:10)
I think we should also put into context and be quite honest. I do think a lot of the advice you gave applies, but we should be honest that I’m sitting with three world-class human brains not that have figured– found their path. You’re survivor bias. So, you know, there’s a lot of people listening to this that are like– it’s like they’re pretty sure they won’t find their path. It’s the fear, it’s the anxiety, it’s the uncertainty. It’s stumbled a bunch of times. I think, to be fair, some of the most interesting people, right, stumble quite a bit in life, whether it’s the external environment or the internal, whatever the universe brings. And in that, I just know a lot of people just feeling and monitoring it right now because of everything AI is doing to our society.

> **译**：我觉得我们也应该把这个问题放在具体背景中，并坦诚一点。我确实认为你们给出的很多建议都适用，但我们必须诚实地面对这样一个事实：我现在正和三位世界级的人类智者坐在一起，他们找到了属于自己的道路。你们是幸存者偏差。所以，你知道，有很多听众听了这些会觉得——这就像他们很确定自己找不到出路一样。这就是恐惧、焦虑和不确定性。他们跌倒过好几次。我觉得公平地说，一些最有趣的人，对吧，在生活中其实会跌倒很多次，无论是面对外部环境还是内心世界，无论宇宙带来什么。正因如此，我深知很多人因为人工智能对我们社会造成的种种冲击，此刻正感同身受并备受煎熬。

Lex Fridman
(03:31:09)
There’s a lot of people just terrified and really anxious. And I think there’s a lot of wisdom in what Ankur says. You can be paralyzed by that fear, or you can imagine, “I’ve already won. What would the person who has won do in this situation?” And that alleviates the fear. It actually takes the– gives you the optimal path under uncertainty, under heavy uncertainty, under a lot of uncertainty. And don’t use the old playbook. Try to be the person that figures out how to write the new, the next playbook. I think Max, Max Tegmark, who I’ve spoken with many times, ’cause he’s a wild one. He’s done a lot of weird and beautiful things in his career, but he also did the mainstream stuff.

> **译**：有很多人感到无比恐慌和焦虑。我认为Ankur的话里蕴含着极大的智慧。你可能会被那种恐惧所瘫痪，或者你可以想象：“我已经赢了。在这个局势下，一个已经赢得胜利的人会怎么做？”这能缓解恐惧。它实际上会带走恐惧——在充满不确定性、高度不确定性的情况下，为你提供一条最优路径。而且不要套用旧的剧本。试着去成为那个懂得如何书写全新、下一代剧本的人。我认为Max——我曾多次与Max Tegmark交谈过，因为他是个特立独行的人。在他的职业生涯中，他做过许多古怪而美好的事，但他也做过主流的事情。

Lex Fridman
(03:31:51)
He said you have to do a little bit of both so that you don’t– you still work enough within the system that you’re part of the community, you’re part of the flow of, in that case, it’s science and the development of things, but also do enough renegade and wild and weird things to pave your own way, both somehow, and find that balance. And not be afraid to be a little bit weird, but also become very skillful and good at being part of a community and a respectful part of the community. So both of those. But just like, it’s like Tom Waits said, “I like my Tom with a little drop of poison.” It’s like just a little bit of weird or sometimes a lot of weird just makes for some beautiful humans.

> **译**：他说过，你必须两方面都做一点，这样你才不会——你仍然在体制内做足够的工作，让自己成为社区的一部分、成为某种潮流的一部分——在这个案例中，就是科学和事物的发展；但同时也要做足够叛逆、疯狂和怪异的事情来开辟你自己的道路，不知何故将这两者结合并找到平衡。不要害怕显得有点古怪，但同时也要变得非常熟练，擅长融入社区并成为社区中受人尊敬的一员。所以这两者兼顾。就像Tom Waits说的那样：“我喜欢我的Tom加一点点毒药。”这就好像只要有一点点怪异，或者有时大量的怪异，就能造就一些极其美妙的人类。

Alex Kontorovich

> **译**：Alex Kontorovich
(03:32:43)
I think that community part is actually gonna be even more important in the future. We’ve had this maybe 30-year experiment with how much can we do with machines, and now that we can do a ton with machines, my hope is that we’re gonna realize we actually prefer to do things with humans. We prefer to fly in and have an in-person conversation. We prefer to have an oral discussion instead of just reading a paper. I think this– there’s like a peak to how much our day-to-day experience… I mean, in terms of, yes, I get a lot of fulfillment from my scientific work and from my academic career, but going home to my kids and going to the beach if if FLT gets solved and just throwing a ball with them is– there’s nothing like that. Like, that’s the meaning of my life.

> **译**：我认为社区的那一部分在未来实际上会变得更加重要。我们经历了大约30年关于“我们能用机器做多少事情”的实验，现在既然我们可以用机器做大量的事情，我的希望是，我们会意识到其实我们还是更喜欢和人类一起做事。我们更喜欢坐飞机去进行面对面的交谈。我们更喜欢进行口头讨论，而不仅仅是阅读论文。我认为这——我们的日常体验存在一个极限……我的意思是，是的，我的科学工作和学术生涯给我带来了巨大的成就感，但如果FLT（费马大定理）被完全解决，回家陪我的孩子，去海滩和他们一起扔球——没有什么比这更美好的了。这才是我的生命意义所在。

Alex Kontorovich

> **译**：Alex Kontorovich
(03:33:31)
This other stuff is the cherry on top, but, like, the foundation of it is family, is people– being around other people that I care about.

> **译**：其他这些东西只是锦上添花，但它的基础是家庭，是人——是和我在乎的其他人在身边。

Lex Fridman
(03:33:40)
And I think as AI commodifies intelligence more and more, we’ll realize that more and more, that intelligence and all the different puzzles that we solve is just a cherry on top or a cherry to the side. The main thing is other humans- … in our lives. This is– I can’t tell you how much of an honor it is that you would come down in person for a conversation. I’ve become a huge fan of all three of you. It’s a– feels a bit surreal, and it’s a big honor that you would talk with me today. This was, like, super fun. Thank you so much. Thank you so much, Ankur, Steve, Alex. This was awesome.

> **译**：而且我认为，随着AI越来越将智能商品化，我们会越来越深刻地认识到，智能以及我们解决的所有不同谜题，其实都只是锦上添花或者说盘边的小樱桃。最主要的东西是我们生活中的其他人类……我简直无法形容你亲自前来参与这次对话是多么大的荣幸。我已经成了你们三位的超级粉丝。这感觉有点超现实，能和你们今天交谈是我的莫大荣幸。这真的超级有趣。非常感谢。非常感谢Ankur、Steve、Alex。这太棒了。

Steven Brunton

> **译**：Steven Brunton
(03:34:23)
Thanks for having us.

> **译**：谢谢你邀请我们。

Ankur Moitra
(03:34:24)
A lot of fun for us too.

> **译**：对我们来说也趣味十足。

Steven Brunton

> **译**：Steven Brunton
(03:34:25)
Thank you. Yeah.

> **译**：谢谢。是的。

Ankur Moitra
(03:34:25)
Thanks for having us.

> **译**：谢谢你邀请我们。

Steven Brunton

> **译**：Steven Brunton
(03:34:26)
This was great.

> **译**：这太棒了。
