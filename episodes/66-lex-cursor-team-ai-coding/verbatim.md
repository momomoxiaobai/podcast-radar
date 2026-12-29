# Lex Fridman × Cursor Team: Future of Programming with AI · 完整逐字稿

> **来源说明**：源自 Lex Fridman Podcast 官方英文完整逐字稿（https://lexfridman.com/cursor-team-transcript）
>
> **阅读导航**：本页为 100% 完整原始文本（零删减，支持上方关键词检索跳转）。快速把握核心结论请切换 [[tab:digest|精华摘要]]，图文结构化精读请切换 [[tab:transcript|精编文稿]]，人物与概念速查见 [[tab:glossary|人物与术语]]。

---

## Host of the Lex Fridman Podcast.

<figure>
  <img src="assets/cover.jpg" alt="Lex Fridman Podcast #447 · 开场演播室实景（Michael Truell / Sualeh Asif / Arvid Lunnemark）">
  <figcaption>现场实景：<strong>Lex Fridman Podcast #447 · 开场演播室实景（Michael Truell / Sualeh Asif / Arvid Lunnemark）</strong></figcaption>
</figure>

## Table of Contents

## Introduction

**Lex** `[00:00:00]`: The following is a conversation with the founding members of the Cursor team, Michael Truell, Sualeh Asif, Arvid Lunnemark, and Aman Sanger. Cursor is a code editor based on VS Code that adds a lot of powerful features for AI-assisted coding. It has captivated the attention and excitement of the programming and AI communities. So I thought this is an excellent opportunity to dive deep into the role of AI in programming. This is a super technical conversation that is bigger than just about one code editor. It&#8217;s about the future of programming and in general, the future of human AI collaboration in designing and engineering complicated and powerful systems. This is the Lex Fridman podcast. To support it, please check out our sponsors in the description. And now, dear friends, here&#8217;s Michael, Sualeh, Arvid and Aman.

> **译**：以下是与 Cursor 团队创始成员 Michael Truell、Sualeh Asif、Arvid Lunnemark 和 Aman Sanger 的访谈。Cursor 是一款基于 VS Code 的代码编辑器，为 AI 辅助编程增添了许多强大功能，吸引了编程和人工智能社区的广泛关注与热情。因此，我认为这是一个深入探讨人工智能在编程中扮演的角色的绝佳机会。这是一场超级技术向的对话，其意义远超单一的代码编辑器本身；它关乎编程的未来，以及更广泛的人类与人工智能在设计和工程化复杂强大系统时的协作未来。欢迎收看 Lex Fridman 播客。支持本节目请查看简介中的赞助商。现在，亲爱的朋友们，有请 Michael、Sualeh、Arvid 和 Aman。

## Code editor basics

**Lex** `[00:00:59]`: All right, this is awesome. We have Michael, Aman, Sualeh, Arvid here from the Cursor team. First up, big ridiculous question. What&#8217;s the point of a code editor?

> **译**：好极了，太棒了。今天我们请到了来自 Cursor 团队的 Michael、Aman、Sualeh 和 Arvid。首先是一个非常离谱的问题：代码编辑器的意义究竟是什么？

**Michael** `[00:01:10]`: So the code editor is largely the place where you build software and today or for a long time, that&#8217;s meant the place where you text edit a formal programming language. And for people who aren&#8217;t programmers, the way to think of a code editor is a really souped up word processor for programmers, where the reason it&#8217;s souped up is code has a lot of structure. And so the &#8220;word processor,&#8221; the code editor can actually do a lot for you that word processors sort of in the writing space haven&#8217;t been able to do for people editing texts there.

> **译**：所以，代码编辑器在很大程度上是你构建软件的地方，而在今天或很长一段时间里，这意味着你在这里用文本编辑一种形式化的编程语言。对于非程序员来说，可以把代码编辑器理解为一个功能极其强大的程序员文字处理器；之所以说它强大，是因为代码具有很强的结构性，因此“文字处理器”即代码编辑器，实际上能为你做很多事情，而传统写作领域的文字处理器是无法为编辑文本的人做到这些的。

**** `[00:01:42]`: And so that&#8217;s everything from giving you visual differentiation of the actual tokens in the code so you can scan it quickly to letting you navigate around the code base, sort of like you&#8217;re navigating around the internet with hyperlinks, you&#8217;re going to definitions of things you&#8217;re using to error checking to catch rudimentary bugs. And so traditionally that&#8217;s what a code editor has meant. And I think that what a code editor is is going to change a lot over the next 10 years as what it means to build software maybe starts to look a bit different.

**Lex** `[00:02:16]`: I think also a code editor should just be fun.

> **译**：我觉得代码编辑器本身也应该充满乐趣。

**Arvid** `[00:02:19]`: Yes, that is very important. That is very important. And it&#8217;s actually sort of an underrated aspect of how we decide what to build. A lot of the things that we build and then we try them out, we do an experiment and then we actually throw them out because they&#8217;re not fun. And so a big part of being fun is being fast a lot of the time. Fast is fun.

> **译**：是的，这非常重要。这极其重要。这也是我们在决定开发什么功能时，某种程度上被低估的一个方面。我们构建了许多东西，然后去试用它们、做实验，最后往往会把它们扔掉，因为它们不够有趣。因此，“有趣”很大程度上意味着“速度要快”。快就是乐趣。

**Lex** `[00:02:42]`: Yeah, fast is&#8230; That should be a T-shirt.

> **译**：对，快就是……这完全可以印成一件 T 恤。

**Michael** `[00:02:48]`: Fundamentally, I think one of the things that draws a lot of people to building stuff on computers is this insane iteration speed, where in other disciplines you might be sort of gate capped by resources or the ability&#8230; Even the ability to get a large group together and coding is this amazing thing where it&#8217;s you and the computer and that alone, you can build really cool stuff really quickly.

> **译**：从根本上讲，我认为吸引大批人投入计算机软件开发的原因之一，就是这种疯狂的迭代速度。在其他领域，你可能会受到资源或能力的限制，甚至受限于将一大群人组织在一起的难度；而编程是一件极其美妙的事——只需你和一台电脑，仅凭你们两个就能非常迅速地构建出真正酷炫的东西。

## GitHub Copilot

**Lex** `[00:03:09]`: So for people who don&#8217;t know, Cursor is this super cool new editor that&#8217;s a fork of VS Code. It would be interesting to get your explanation of your own journey of editors. I think all of you were big fans of VS Code with Copilot. How did you arrive to VS Code and how did that lead to your journey with Cursor?

> **译**：所以，对于不太了解的人来说，Cursor 这款超酷的新编辑器是 VS Code 的一个分支（Fork）。听听你们自己关于编辑器的心路历程一定很有意思。我想你们大家以前都是配合 Copilot 使用 VS Code 的忠实粉丝。你们是怎么接触到 VS Code 的？这又是如何引导你们开启 Cursor 的发展历程的呢？

**Aman** `[00:03:33]`: Yeah, so I think a lot of us&#8230; Well, all of us were originally [inaudible 00:03:39] users.

> **译**：是的，我觉得我们很多人……好吧，我们所有人最初都是 [听不清 00:03:39] 用户。

**Sualeh** `[00:03:39]`: Pure Vim.

> **译**：纯 Vim 阵营。

**Aman** `[00:03:40]`: Pure Vim. Yeah. No Neovim, just Pure Vim and a terminal. And at least for myself, it was around the time that Copilot came out, so 2021 that I really wanted to try it. So I went into VS Code, the only code editor in which it was available, and even though I really enjoyed using Vim, just the experience of Copilot with VS Code was more than good enough to convince me to switch. And so that kind of was the default until we started working on Cursor.

> **译**：纯 Vim。是的。没有 Neovim，只有纯 Vim 加终端。至少对我自己而言，是在 2021 年 Copilot 刚出来的时候，我真的很想试一试。于是我打开了 VS Code——当时唯一能用它的代码编辑器。尽管我真的很喜欢用 Vim，但 Copilot 配合 VS Code 的体验已经好到足以说服我转换阵营了。所以在我们开始研发 Cursor 之前，这就成了我的默认选择。

**Lex** `[00:04:14]`: And maybe we should explain what Copilot does. It&#8217;s a really nice auto complete. As you start writing a thing, it suggests one or two or three lines how to complete the thing. And there&#8217;s a fun experience in that. You know like when you have a close friendship and your friend completes your sentences? When it&#8217;s done well, there&#8217;s an intimate feeling. There&#8217;s probably a better word than intimate, but there&#8217;s a cool feeling of holy shit, it gets me. And then there&#8217;s an unpleasant feeling when it doesn&#8217;t get you. And so there&#8217;s that kind of friction. But I would say for a lot of people, the feeling that it gets me overpowers that it doesn&#8217;t.

> **译**：或许我们应该解释一下 Copilot 的作用。它是一个非常棒的自动补全工具。当你开始编写代码时，它会建议一到两行甚至三行代码来帮你完成这段内容。其中有一种很有趣的体验。你知道就像当你和朋友有着亲密的友谊，而你的朋友能接上你的话茬一样？当它做得好的时候，会有一种亲密感。或许用“亲密”形容还不够准确，但那种“卧槽，它太懂我了”的感觉非常奇妙。而当它不懂你的时候，则会有一种不愉快的感受。因此，这里面存在着这种摩擦。但我得说，对许多人来说，“它懂我”带来的爽感远远盖过了它不懂时的摩擦。

**Arvid** `[00:04:55]`: And I think actually one of the underrated aspects of Github Copilot is that even when it&#8217;s wrong, it&#8217;s a little bit annoying, but it&#8217;s not that bad because you just type another character and then maybe then it gets you, or you type another character and then it gets you. So even when it&#8217;s wrong, it&#8217;s not that bad.

> **译**：而且我认为，GitHub Copilot 往往被低估的一个方面在于：即使它猜错了，虽然会有点烦人，但也没那么糟糕，因为你只需再敲一个字符，然后它可能就懂了，或者你再敲一个字符它就对了。所以即使它错了，也没什么大不了的。

**Sualeh** `[00:05:09]`: You can sort of iterate and fix it. I mean, the other underrated part of Copilot for me was just the first real AI product. So the first language model consumer product.

> **译**：你可以在某种程度上不断迭代并修正它。我的意思是，对 lubricants（注：原文语境即 Copilot）而言，另一个被低估的方面在于它是我接触到的第一个真正意义上的 AI 产品，也就是第一个面向普通消费者的语言模型产品。

**Lex** `[00:05:21]`: So Copilot was kind of like the first killer app for LMs.

> **译**：所以 Copilot 有点像是大语言模型的第一个“杀手级应用”。

**Michael** `[00:05:25]`: Yeah. And the beta was out in 2021.

> **译**：是的。它的测试版（Beta）是在 2021 年推出的。

**Lex** `[00:05:29]`: Right. Okay. So what&#8217;s the origin story of Cursor?

> **译**：没错。好的。那么 Cursor 的起源故事是怎样的？

**Michael** `[00:05:34]`: So around 2020, the scaling loss papers came out from OpenAI and that was a moment where this looked like clear predictable progress for the field where even if we didn&#8217;t have any more ideas, it looked like you could make these models a lot better if you had more compute and more data.

> **译**：大概在 2020 年左右，OpenAI 的缩放定律（Scaling Laws）论文发表了。那一刻，大家看到了该领域清晰且可预测的发展前景：即便我们没有更多新点子，只要拥有更多算力和更多数据，这些模型就能变得好得多。

**Lex** `[00:05:49]`: By the way, we&#8217;ll probably talk for three to four hours on the topic of scaling loss. But just to summarize, it&#8217;s a paper in a set of papers in a set of ideas that say bigger might be better for model size and data size in the realm of machine learning.

> **译**：顺便说一句，我们大概会花三到四个小时来讨论缩放定律这个话题。但简而言之，它是一篇（或一组）论文和一系列观点，表明在机器学习领域，模型规模和数据规模“越大可能就越好”。

**Sualeh** `[00:06:05]`: It&#8217;s bigger and better, but predictably better.

> **译**：不仅是更大更好，而且是可预测地变好。

**Lex** `[00:06:08]`: Okay, that&#8217;s another topic of conversation.

> **译**：好吧，这又是另一个值得探讨的话题了。

**Arvid** `[00:06:10]`: Yes. Yeah.

> **译**：是的。没错。

**Michael** `[00:06:11]`: So around that time for some of us, there were a lot of conceptual conversations about what&#8217;s this going to look like? What&#8217;s the story going to be for all these different knowledge worker fields about how they&#8217;re going to be made better by this technology getting better? And then I think there were a couple of moments where the theoretical gains predicted in that paper started to feel really concrete and it started to feel like a moment where you could actually go and not do a PhD if you wanted to do useful work in AI. It actually felt like now there was this whole set of systems one could build that were really useful. And I think that the first moment we already talked about a little bit, which was playing with the early beta of Copilot, that was awesome and magical.

> **译**：所以在那个时候，我们当中有些人开始进行大量概念性的探讨：这将会变成什么样？对于所有这些不同的知识工作领域来说，随着这项技术的不断进步，它们的发展前景会是怎样的？然后我觉得有几个瞬间，那篇论文中预测的理论收益开始变得非常具体，让人觉得：如果你想在人工智能领域做一些有用的工作，其实不一定要去读个博士。你会真切地觉得，现在有一整套系统是你可以去构建的，而且它们真的非常有用。我想我们之前已经聊过第一个瞬间了，那就是试玩 Copilot 的早期测试版，那感觉太棒了、太神奇了。

**** `[00:06:51]`: I think that the next big moment where everything kind of clicked together was actually getting early access to GPT-IV. So it was sort of end of 2022 was when we were tinkering with that model and the step-upping capabilities felt enormous. And previous to that, we had been working on a couple of different projects. Because of Copilot, because of scaling odds, because of our prior interest in the technology, we had been tinkering around with tools for programmers, but things that are very specific. So we were building tools for financial professionals who have to work within a Jupyter Notebook or playing around with can you do static analysis with these models?

**** `[00:07:29]`: And then the step-up in GPT- IV felt like, look, that really made concrete the theoretical gains that we had predicted before. It felt like you could build a lot more just immediately at that point in time. And also if we were being consistent, it really felt like this wasn&#8217;t just going to be a point solution thing. This was going to be all of programming was going to flow through these models and it felt like that demanded a different type of programming environment, a different type of programming. And so we set off to build that sort of larger vision around then.

**Sualeh** `[00:07:59]`: There&#8217;s one that I distinctly remember. So my roommate is an IMO Gold winner and there&#8217;s a competition in the US called the PUTNAM, which is sort of the IMO for college people and it&#8217;s this math competition. It&#8217;s exceptionally good. So Shengtong and Aman I remember, sort of June of 2022, had this bet on whether the 2024 June or July you were going to win a gold medal in the IMO with models.

> **译**：有一个瞬间我记得非常清楚。我的室友是国际数学奥林匹克竞赛（IMO）的金牌得主。美国有一个叫 PUTNAM 的比赛，有点像是大学生版本的 IMO，这是一个数学竞赛。水平极其高。我记得在 2022 年 6 月左右，圣童（Shengtong）和 Aman 打了个赌，看大模型是否能在 2024 年 6 月或 7 月前在 IMO 上赢得金牌。

**Lex** `[00:08:31]`: IMO is the International Math Olympiad.

> **译**：IMO 指的就是国际数学奥林匹克竞赛。

**Sualeh** `[00:08:33]`: Yeah, IMO is International Math Olympiad. And so Arvid and I are both also competing in it. So it was sort of personal and I remember thinking, Matt, this is not going to happen. Even though I sort of believed in progress, I thought IMO Gold, Aman is delusional. And to be honest, I mean, I was, to be clear, very wrong. But that was maybe the most prescient bet in the group.

> **译**：Sualeh：IMO就是国际数学奥林匹克竞赛。我和Arvid当时也都在参加比赛，所以这多多少少算是个人的事情。我记得当时心想：天哪，这绝不可能。尽管我多少还算相信技术进步，但我当时觉得，Aman说能拿IMO金牌简直是妄想。老实说——澄清一下——我大错特错。但这或许是那群人中最有先见之明的一次押注。

**Lex** `[00:09:05]`: So the new results from DeepMind, it turned out that you were correct.

> **译**：Lex：所以DeepMind的最新结果证明你是对的。

**Arvid** `[00:09:11]`: Technically not.

> **译**：Arvid：严格来说并不是。

**Aman** `[00:09:12]`: Technically incorrect but one point away.

> **译**：Aman：严格来说不对，但只差了一分。

**Michael** `[00:09:15]`: Aman was very enthusiastic about this stuff back then and before, Aman had this scaling loss T-shirt that he would wear around where it had the charts and the formulas on it.

> **译**：Michael：Aman当时以及之前对这些东西都非常热心，Aman有一件印有Scaling Loss（缩放定律）的T恤，上面印着各种图表和公式，他经常穿着到处走。

**Lex** `[00:09:25]`: So you felt the AGI or you felt the scaling loss.

> **译**：Lex：所以你当时感受到了AGI，或者说你感受到了缩放定律的力量。

**Aman** `[00:09:28]`: Yeah, I distinctly remember there was this one conversation I had with Michael before I hadn&#8217;t thought super deeply and critically about scaling laws and he kind of posed the question, why isn&#8217;t scaling all you need or why isn&#8217;t scaling going to result in massive gains in progress? And I think I went through the stages of grief. There is anger, denial, and then finally at the end just thinking about it, acceptance. And I think I&#8217;ve been quite hopeful and optimistic about progress since. I think one thing I&#8217;ll caveat is I think it also depends on which domains you&#8217;re going to see progress. Math is a great domain especially formal theorem proving because you get this fantastic signal of actually verifying if the thing was correct. And so this means something like RL can work really, really well and I think you could have systems that are perhaps very superhuman in math and still not technically have AGI.

> **译**：Aman：是的，我清楚地记得我和Michael有过一次谈话。在那之前，我并没有对缩放定律进行超级深入和批判性的思考，他当时抛出了这样一个问题：为什么缩放（scaling）不是全部，或者说为什么缩放不会带来巨大的技术进步？我想我当时经历了悲伤的几个阶段：愤怒、否认，最后在仔细思考后，终于走向了接受。我想从那以后，我对技术进步一直抱有相当大的希望和乐观。我想补充一点，我认为这也取决于你将在哪些领域看到进展。数学是一个绝佳的领域，尤其是形式化定理证明，因为你能从实际验证某个东西是否正确中获得极佳的反馈信号。这意味着像强化学习（RL）这样的技术可以运行得非常好，我认为你完全可以拥有在数学上极其超人类、但技术上仍不算实现AGI的系统。

## Cursor

**Lex** `[00:10:27]`: Okay, so can we take it all the way to Cursor. And what is Cursor? It&#8217;s a fork of VS Code and VS Code is one of the most popular editors for a long time. Everybody fell in love with it. Everybody left Vim, I left DMAX for it. Sorry. So unified in some fundamental way the developer community. And then you look at the space of things, you look at the scaling laws, AI is becoming amazing and you decided okay, it&#8217;s not enough to just write an extension via VS Code because there&#8217;s a lot of limitations to that. If AI is going to keep getting better and better and better, we need to really rethink how the AI is going to be part of the editing process. And so you decided to fork VS Code and start to build a lot of the amazing features we&#8217;ll be able to talk about. But what was that decision like? Because there&#8217;s a lot of extensions, including Copilot, of VS Code that are doing sort of AI type stuff. What was the decision like to just fork VS Code?

> **译**：Lex：好的，那我们可以把话题完全引向Cursor。什么是Cursor？它是VS Code的一个分支（fork），而VS Code长期以来是最受欢迎的编辑器之一。每个人都爱它，所有人都抛弃了Vim，我甚至为了它抛弃了Emacs。抱歉。它在某种根本上统一了开发者社区。然后你审视这个领域，看看缩放定律，AI变得越来越惊艳，你们决定——仅仅通过VS Code编写一个扩展是不够的，因为那有很多局限性。如果AI将变得越来越好，我们需要彻底重新思考AI将如何成为编辑过程的一部分。于是你们决定fork VS Code，并开始构建许多我们接下来能够讨论的惊人功能。但当时做那个决定是怎样的感受？因为市面上有许多扩展，包括VS Code的Copilot，它们都在做某种类似AI的事情。仅仅为了fork VS Code，当时的决策过程是怎样的？

**Michael** `[00:11:33]`: So the decision to do an editor seemed kind of self-evident to us for at least what we wanted to do and achieve because when we started working on the editor, the idea was these models are going to get much better, their capabilities are going to improve and it&#8217;s going to entirely change how you build software, both in a you will have big productivity gains but also radical and now the active building software is going to change a lot. And so you&#8217;re very limited in the control you have over a code editor if you&#8217;re a plugin to an existing coding environment and we didn&#8217;t want to get locked in by those limitations. We wanted to be able to just build the most useful stuff.

> **译**：Michael：所以，做一款编辑器的决定对我们来说似乎是不言而喻的，至少对于我们想要做成和达成的事情而言是这样。因为当我们开始开发编辑器时，核心想法是：这些模型会变得好得多，它们的能力会不断提升，这将彻底改变你构建软件的方式。这不仅会带来巨大的生产力提升，而且软件构建的实际过程也将发生深刻变化。因此，如果你只是现有编码环境的一个插件，你在对代码编辑器的控制上就会受到很大的限制，而我们不想被这些限制所束缚。我们希望能够直接构建出最有用、最强大的东西。

**Lex** `[00:12:08]`: Okay. Well then the natural question is, VS Code is kind of with Copilot a competitor, so how do you win? Is it basically just the speed and the quality of the features?

> **译**：Lex：好的。那么自然而然的问题是，VS Code本身带着Copilot作为竞争对手，你们怎么赢？基本上就是靠功能的迭代速度和质量吗？

**Aman** `[00:12:20]`: Yeah, I mean I think this is a space that is quite interesting, perhaps quite unique where if you look at previous tech waves, maybe there&#8217;s kind of one major thing that happened and it unlocked a new wave of companies, but every single year, every single model capability or jump you get in model capabilities, you now unlock this new wave of features, things that are possible, especially in programming. And so I think in AI programming, being even just a few months ahead, let alone a year ahead makes your product much, much, much more useful. I think the Cursor a year from now will need to make the Cursor of today look obsolete. And I think Microsoft has done a number of fantastic things, but I don&#8217;t think they&#8217;re in a great place to really keep innovating and pushing on this in the way that a startup can.

> **译**：Aman：是的，我的意思是，我觉得这是一个相当有趣、甚至可能非常独特的领域。如果你回顾以往的技术浪潮，也许会发现主要发生了一件大事，然后它开启了一波新的公司；但在AI编程领域，几乎每一年、每一个模型的发布或者模型能力的跃升，都会解锁新一波的功能和无限可能。因此我认为在AI编程领域，哪怕仅仅领先几个月，更不用说领先一年，都会让你的产品实用性发生质的飞跃。我认为一年后的Cursor需要让今天的Cursor看起来已经过时。微软当然做了很多了不起的事情，但我并不认为他们处于能够以创业公司那种方式持续创新和推进的绝佳位置。

**Lex** `[00:13:13]`: Just rapidly implementing features.

> **译**：Lex：也就是能够飞速地实现各种新功能。

**Aman** `[00:13:16]`: Yeah. And kind of doing the research experimentation necessary to really push the ceiling.

> **译**：Aman：是的。并且去做那些真正把技术上限推向极致所需的科研实验。

**Sualeh** `[00:13:24]`: I don&#8217;t know if I think of it in terms of features as I think of it in terms of capabilities for programmers. As the new O1 model came out, and I&#8217;m sure there are going to be more models of different types, like longer context and maybe faster, there&#8217;s all these crazy ideas that you can try and hopefully 10% of the crazy ideas will make it into something kind of cool and useful and we want people to have that sooner. To rephrase, an underrated fact is we&#8217;re making it for ourself.

> **译**：Sualeh：我不知道我是不是从“功能”的角度来看待它，我更倾向于从“程序员的能力上限”来看待它。随着新的o1模型问世，而且我确信未来还会有不同类型的模型出现，比如更长的上下文可能还有更快的速度，你会产生各种各样的疯狂想法去尝试，哪怕其中10%的疯狂想法最终变成了一些很酷且有用的东西，我们也希望人们能更早地用上它们。换句话说，一个被低估的事实是：我们在为自己打造它。

**** `[00:13:59]`: When we started Cursor, you really felt this frustration that models&#8230; You could see models getting better, but the Copilot experience had not changed. It was like, man, these guys, the ceiling is getting higher, why are they not making new things? They should be making new things. Where&#8217;s all the alpha features? There were no alpha features. I&#8217;m sure it was selling well. I&#8217;m sure it was a great business, but it didn&#8217;t feel&#8230; I&#8217;m one of these people that really want to try and use new things and there was no new thing for a very long while.

**Lex** `[00:14:35]`: Yeah, it&#8217;s interesting. I don&#8217;t know how you put that into words, but when you compare a Cursor with Copilot, Copilot pretty quickly started to feel stale for some reason.

> **译**：Lex：是的，这很有趣。我不知道该怎么用言语来形容，但当你把Cursor和Copilot进行对比时，不知为何，Copilot很快就开始让人觉得有些陈旧和停滞不前了。

**Arvid** `[00:14:45]`: Yeah, I think one thing that I think helps us is that we&#8217;re sort of doing it all in one where we&#8217;re developing the UX and the way you interact with the model at the same time as we&#8217;re developing how we actually make the model give better answers. So how you build up the prompt or how do you find the context and for a Cursor Tab, how do you train the model? So I think that helps us to have all of it the same people working on the entire experience [inaudible 00:15:17] .

> **译**：Arvid：是的，我认为对我们有帮助的一点是，我们是在“全栈一体”地进行开发——我们在开发UI交互方式的同时，也在开发如何让模型给出更好答案的技术。比如你如何构建Prompt（提示词），如何寻找上下文，以及对于Cursor Tab来说，你如何训练模型。所以我觉得由同一拨人来负责完整的整体体验，对我们大有帮助 [听不清 00:15:17] 。

**Sualeh** `[00:15:17]`: Yeah, it&#8217;s like the person making the UI and the person training the model sit like 18 feet away-

> **译**：Sualeh：对，这就好比做UI的人和训练模型的人座位只隔了18英尺——

**Aman** `[00:15:24]`: Often the same person even.

> **译**：Aman：甚至经常就是同一个人。

**Sualeh** `[00:15:25]`: Yeah, often even the same person. You can create things that are sort of not possible if you&#8217;re not talking, you&#8217;re not experimenting.

> **译**：Sualeh：是的，甚至经常是同一个人。你可以创造出那些如果大家不经常交流、不经常做实验就绝无可能做出来东西。

**Lex** `[00:15:34]`: And you&#8217;re using, like you said, Cursor to write Cursor?

> **译**：Lex：而且就像你说的，你们正在用Cursor来编写Cursor？

**Arvid** `[00:15:37]`: Of course.

> **译**：Arvid：当然。

**Michael** `[00:15:37]`: Oh yeah.

> **译**：Michael：噢，是的。

**Lex** `[00:15:38]`: Well let&#8217;s talk about some of these features. Let&#8217;s talk about the all-knowing the all-powerful praise be to the Tab, auto complete on steroids basically. So how does Tab work? What is Tab?

> **译**：Lex：那我们来聊聊其中一些功能。来谈谈那个全知全能、赞美Tab的——基本上就是开挂版的自动补全。Tab是怎么工作的？什么是Tab？

**Michael** `[00:15:53]`: To highlight and summarize at a high level, I&#8217;d say that there are two things that Cursor is pretty good at right now. There are other things that it does, but two things that it helps programmers with. One is this idea of looking over your shoulder and being a really fast colleague who can kind of jump ahead of you and type and figure out what you&#8217;re going to do next. And that was the original idea behind&#8230; That was kind of the kernel of the idea behind a good auto complete was predicting what you&#8217;re going to do next, but you can make that concept even more ambitious by not just predicting the characters after your Cursor but actually predicting the next entire change you&#8217;re going to make, the next diff, next place you&#8217;re going to jump to.

> **译**：Michael：从宏观高度来概括和总结的话，我认为Cursor目前有两个非常擅长的领域。虽然它还有其他功能，但有两个主要方面能够真正帮助程序员。一是这种“搭在你肩膀上看着你”的体验，它就像一个反应极快的同事，能够超前于你的思维进行打字，并猜出你接下来要做什么。这其实也是……最初优秀的自动补全背后的核心理念，即预测你接下来要做什么；但你可以把这个概念做得更有野心——不仅是预测你的光标之后的字符，而是去预测你即将进行的整段代码修改、下一个Diff（差异对比）、以及你即将跳转到的下一个位置。

**** `[00:16:35]`: And the second thing Cursor is pretty good at right now too is helping you sometimes jump ahead of the AI and tell it what to do and go from instructions to code. And on both of those we&#8217;ve done a lot of work on making the editing experience for those things ergonomic and also making those things smart and fast.

## Cursor Tab

**Sualeh** `[00:16:54]`: One of the things we really wanted was we wanted the model to be able to edit code for us. That was kind of a wish and we had multiple attempts at it before we had a good model that could edit code for you. Then after we had a good model, I think there&#8217;ve been a lot of effort to make the inference fast for having a good experience, and we&#8217;ve been starting to incorporate&#8230; I mean, Michael sort of mentioned this ability to jump to different places and that jump to different places I think came from a feeling of once you accept an edit, it&#8217;s like man, it should be just really obvious where to go next. It&#8217;s like I&#8217;d made this change, the model should just know that the next place to go to is 18 lines down. If you&#8217;re a WIM user, you could press 18JJ or whatever, but why am I doing this? The model should just know it.

> **译**：Sualeh：我们真的很想实现的一点，是让模型能够为我们编辑代码。这算是一种愿望，在我们拥有一个能够帮你编辑代码的优秀模型之前，我们曾进行过多次尝试。而在拥有了一个好模型之后，我认为大家付出了很多努力来提升推理速度，以带来良好的体验，并且我们开始融入……我的意思是，Michael 刚才提到了这种跳转到不同地方的能力，而这种跳转到不同地方的能力，我想源于这样一种感觉：一旦你接受了一次修改，那就老兄，接下来该去哪里应该非常明显。这就好像我做了这个改动，模型应该很清楚接下来的位置是在下方 18 行。如果你是个 Vim 用户，你可以按 18JJ 或其他什么，但为什么我要自己做这个？模型本来就应该知道。

**** `[00:17:54]`: So the idea was you just press Tab, it would go 18 lines down and then show you the next edit and you would press Tab, so as long as you could keep pressing Tab. And so the internal competition was, how many Tabs can we make someone press? Once you have the idea, more abstractly, the thing to think about is how are the edits zero entropy? So once you&#8217;ve expressed your intent and the edit is&#8230; There&#8217;s no new bits of information to finish your thought, but you still have to type some characters to make the computer understand what you&#8217;re actually thinking, then maybe the model should just sort of read your mind and all the zero entropy bits should just be like tabbed away. That was sort of the abstract version.

**Aman** `[00:18:42]`: There&#8217;s this interesting thing where if you look at language model loss on different domains, I believe the bits per byte, which is a kind of character normalize loss for code is lower than language, which means in general there are a lot of tokens in code that are super predictable, a lot of characters that are super predictable. And this is I think even magnified when you&#8217;re not just trying to auto complete code, but predicting what the user&#8217;s going to do next in their editing of existing code. And so the goal of Cursor Tab is let&#8217;s eliminate all the low entropy actions you take inside of the editor. When the intent is effectively determined, let&#8217;s just jump you forward in time, skip you forward.

> **译**：Aman：这里有一个很有趣的现象：如果你去看语言模型在不同领域的 loss（损失），我坚信 code（代码）的 bits per byte（每字节比特数，这是一种针对代码的字符归一化 loss）比普通语言更低。这意味着总体而言，代码中存在大量超级可预测的 token，以及大量超级可预测的字符。我认为，当你不仅试图自动补全代码，还在预测用户在编辑现有代码时下一步会做什么时，这种现象甚至会被进一步放大。因此，Cursor Tab 的目标就是消除你在编辑器内进行的所有低熵操作。当意图基本确定时，我们就直接把你往前推、实现时间上的跳跃。

**Lex** `[00:19:22]`: Well, what&#8217;s the intuition and what&#8217;s the technical details of how to do next Cursor prediction? That jump, that&#8217;s not so intuitive I think to people.

> **译**：Lex：那么，实现下一个 Cursor 预测的直觉是什么？其背后的技术细节又是怎样的？这种跳转，我觉得对大家来说并不是那么直观。

**Aman** `[00:19:31]`: Yeah. I think I can speak to a few of the details on how to make these things work. They&#8217;re incredibly low latency, so you need to train small models on this task. In particular, they&#8217;re incredibly pre-fill token hungry. What that means is they have these really, really long prompts where they see a lot of your code and they&#8217;re not actually generating that many tokens. And so the perfect fit for that is using a sparse model, meaning an MOE model. So that was one breakthrough we made that substantially improved its performance at longer context. The other being a variant of speculative decoding that we built out called speculative edits. These are two, I think, important pieces of what make it quite high quality and very fast.

> **译**：Aman：是的。我想我可以讲一些关于如何让这些功能发挥作用的技术细节。它们的延迟极其低，所以你需要针对这项任务训练小型模型。特别是，它们对 pre-fill token（预填充 token）有着极大的渴求。这意味着它们拥有非常、非常长的提示词，能够看到你的大量代码，但实际上它们自己并不需要生成那么多 token。因此，最完美的契合方案就是使用稀疏模型，也就是 MoE 模型。所以这是我们取得的一项突破，它大幅提升了模型在更长上下文中的性能。另一个突破则是我们构建的一种被称为 speculative edits（推测性编辑）的推测解码变体。我认为这是让它具备极高质量和超快速度的两个重要组成部分。

**Lex** `[00:20:20]`: Okay, so MOE [inaudible 00:20:22], the input is huge, the output is small.

> **译**：Lex：好吧，所以 MoE，输入巨大，输出很小。

**Aman** `[00:20:24]`: Yeah.

**Lex** `[00:20:25]`: Okay. So what else can you say about how to make&#8230; Does caching play a role-

> **译**：Lex：好的。那么关于如何实现…… caching（缓存）在其中扮演了角色吗？

**Aman** `[00:20:30]`: Oh, caching plays a huge role. Because you&#8217;re dealing with this many input tokens, if every single keystroke that you&#8217;re typing in a given line you had to rerun the model on all of those tokens passed in, you&#8217;re just going to one, significantly degrade latency, two, you&#8217;re going to kill your GPUs with load. So you need to design the actual prompts you use for the model such that they&#8217;re caching aware. And then yeah, you need to reuse the KV cache across requests just so that you&#8217;re spending less work, less compute.

> **译**：Aman：哦，缓存扮演了极其重要的角色。因为你要处理这么多的输入 token，如果你在给定行中输入的每一个按键都必须让模型重新运行所有这些传入的 token，你不仅会导致延迟显著恶化，还会用极高的负载压垮你的 GPU。因此，你需要为模型设计实际的提示词，使其具备缓存意识。然后，是的，你需要跨请求复用 KV cache，这样才能减少工作量、减少计算消耗。

**Lex** `[00:21:04]`: Again, what are the things that Tab is supposed to be able to do in the near term, just to linger on that? Generate code, fill empty space, also edit code across multiple lines and then jump to different locations inside the same file and then-

> **译**：Lex：再次回到这个问题，为了在这个话题上多停留一会儿，Tab 在短期内应该能够做哪些事情？生成代码、填补空白，还能跨多行编辑代码，然后跳转到同一文件内的不同位置，接着——

**Sualeh** `[00:21:25]`: Hopefully jump to different files also. So if you make an edit in one file and maybe you have to go to another file to finish your thought, it should go to the second file also.

> **译**：Sualeh：希望还能跳转到不同的文件。因此，如果你在一个文件中进行了修改，可能需要去另一个文件完成你的思路，它也应该能跳转到第二个文件。

**Arvid** `[00:21:36]`: The full generalization is next action prediction. Sometimes you need to run a command in the terminal and it should be able to suggest the command based on the code that you wrote too, or sometimes you actually need to&#8230; It suggests something, but it&#8217;s hard for you to know if it&#8217;s correct because you actually need some more information to learn. You need to know the type to be able to verify that it&#8217;s correct. And so maybe it should actually take you to a place that&#8217;s the definition of something and then take you back so that you have all the requisite knowledge to be able to accept the next completion.

> **译**：Arvid:：完整的泛化是 next action prediction（下一步行动预测）。有时你需要在终端中运行一个命令，它也应该能根据你所写的代码来推荐这个命令；或者有时你确实需要……它推荐了某些东西，但你很难知道它是否正确，因为你实际上需要更多信息来学习。你需要了解类型才能验证它是否正确。所以也许它实际上应该把你带到一个代表某物定义的地方，然后再把你带回来，这样你就拥有了能够接受下一个补全所需的全部知识。

**Lex** `[00:22:13]`: So providing the human the knowledge.

> **译**：Lex：也就是为人类提供知识。

**Arvid** `[00:22:15]`: Yes.

**Lex** `[00:22:17]`: Right.

**Arvid** `[00:22:17]`: Yeah.

**Lex** `[00:22:19]`: I just gotten to know a guy named Primeagen who I believe has an&#8230; You can order coffee via SSH.

> **译**：Lex:：我最近刚认识一个叫 Primeagen 的家伙，听说他有一个……你可以通过 SSH 点咖啡。

**Aman** `[00:22:28]`: Oh yeah.

**Arvid** `[00:22:29]`: We did that.

> **译**：Arvid:：我们做过那个。

**Sualeh** `[00:22:30]`: We did that.

> **译**：Sualeh:：我们做过那个。

**Lex** `[00:22:31]`: So can also the model do that and provide you with caffeine? Okay. So that&#8217;s the general framework.

> **译**：Lex:：所以模型也能做到这一点并为你提供咖啡？好吧。这就是总体框架。

**Michael** `[00:22:39]`: Yeah. And the magic moment would be if&#8230; Programming is this weird discipline where sometimes the next five minutes, not always, but sometimes the next five minutes of what you&#8217;re going to do is actually predictable from the stuff you&#8217;ve done recently. And so can you get to a world where that next five minutes either happens by you disengaging and it taking you through? Or maybe a little bit more of just you seeing next step what it&#8217;s going to do and you&#8217;re like, okay, that&#8217;s good, that&#8217;s good, that&#8217;s good, that&#8217;s good, and you can just sort of tap, tap through these big changes.

> **译**：Michael：是的。最神奇的时刻将是——编程是一个奇怪的领域，有时候接下来的五分钟（并非总是，但有时）你打算做什么，其实是可以根据你最近做过的事情预测出来的。所以，你能不能进入这样一个世界：接下来的五分钟要么通过你抽身不管、由它带你走完来实现？要么就是你稍微多看一眼它下一步要做什么，然后你会觉得：行，这很好，这很好，这很好，这很好，你就可以直接通过点击、敲击来完成这些重大的改动。

## Code diff

**Lex** `[00:23:09]`: As we&#8217;re talking about this, I should mention one of the really cool and noticeable things about Cursor is that there&#8217;s this whole diff interface situation going on. So the model suggests with the red and the green of here&#8217;s how we&#8217;re going to modify the code, and in the chat window you can apply and it shows you the diff and you can accept the diff. So maybe can you speak to whatever direction of that?

> **译**：Lex：在我们谈论这个的时候，我应该提一下，关于 Cursor 真的很酷且引人注目的事情之一，就是这里存在着一整套 diff 界面。模型会用红色和绿色来建议我们将如何修改代码，并且在聊天窗口中你可以应用它，它会向你展示 diff，你还可以接受这个 diff。所以，能不能谈谈这方面的任何发展方向？

**Sualeh** `[00:23:32]`: We&#8217;ll probably have four or five different kinds of diffs. So we have optimized the diff for the auto complete, so that has a different diff interface than when you&#8217;re reviewing larger blocks of code. And then we&#8217;re trying to optimize another diff thing for when you&#8217;re doing multiple different files. And at a high level, the difference is for when you&#8217;re doing auto- complete, it should be really, really fast to read. Actually it should be really fast to read in all situations, but in auto-complete your eyes are focused in one area, you can&#8217;t be in too many&#8230; The humans can&#8217;t look in too many different places.

> **译**：Sualeh：我们可能会有四、五种不同类型的 diff。我们针对自动补全优化了 diff，所以它与你审查更大块代码时的 diff 界面不同。然后，当我们处理多个不同文件时，我们正在尝试优化另一个 diff。从高层次来看，两者的区别在于，当你进行自动补全时，它应该读起来非常、非常快。实际上，它在所有情况下都应该读起来很快，但在自动补全中，你的注意力集中在一个区域，你不能关注太多……人类无法同时环顾太多不同的地方。

**Lex** `[00:24:15]`: So you&#8217;re talking about on the interface side?

> **译**：Lex：所以你说的是界面这一侧？

**Sualeh** `[00:24:17]`: On the interface side. So it currently has this box on this side. So we have the current box, and it you tries to delete code in some place and tries to add other code, it tries to show you a box on the side.

> **译**：Sualeh：在界面这一侧。所以它目前在这一侧有一个方框。我们有当前的方框，如果它试图在某个地方删除代码并尝试添加其他代码，它就会试图在侧边向你展示一个方框。

**Aman** `[00:24:28]`: You can maybe show it if we pull it up in Cursor.com. This is what we&#8217;re talking.

> **译**：Aman：如果我们把它在 Cursor.com 上调出来，你也许就能展示它了。这就是我们在谈论的东西。

**Sualeh** `[00:24:33]`: So that box-

> **译**：Sualeh：所以那个方框——

**Aman** `[00:24:33]`: Exactly here.

> **译**：Aman：就在这里。

**Sualeh** `[00:24:35]`: It was like three or four different attempts at trying to make this thing work where first the attempt was this blue crossed out line. So before it was a box on the side, it used to show you the code to delete by showing you Google Docs style, you would see a line through it and then you would see the new code. That was super distracting. And then we tried many different&#8230; There was deletions, there was trying the red highlight.

> **译**：Sualeh：当时为了让这个功能正常工作，我们尝试了三四种不同的方案。最初的尝试是一条带有蓝色删除线的文本。在它变成侧边框之前，它模仿 Google 文档的风格来展示要删除的代码：你会看到一条划掉的删除线，然后是新代码。那非常分散注意力。接着我们尝试了许多不同的方案……有直接删除，也有尝试用红色高亮显示。

**** `[00:25:05]`: Then the next iteration of it, which is sort of funny, you would hold the, on Mac, the option button. So it would sort of highlight a region of code to show you that there might be something coming. So maybe in this example, the input and the value would all get blue. And the blue was to highlight that the AI had a suggestion for you. So instead of directly showing you the thing, it would just hint that the AI had a suggestion and if you really wanted to see it, you would hold the option button and then you would see the new suggestion. And if you release the option button, you would then see your original code.

**Lex** `[00:25:47]`: So by the way, that&#8217;s pretty nice, but you have to know to hold the option button.

> **译**：Lex：顺便说一句，这其实挺不错的，但你得知道按住 Option 键。

**Aman** `[00:25:51]`: Yeah.

**Lex** `[00:25:51]`: And by the way, I&#8217;m not a Mac user, but I got it. Option. It&#8217;s a button I guess you people have.

> **译**：Lex：另外，我不是 Mac 用户，但我搞懂了。Option，我猜你们这些人都会有这个键。

**Sualeh** `[00:26:00]`: Again, it&#8217;s just not intuitive. I think that&#8217;s the key thing.

> **译**：Sualeh：再说一次，它就是不够直观。我认为这才是关键所在。

**Aman** `[00:26:03]`: And there&#8217;s a chance this is also not the final version of it.

> **译**：Aman：而且这不见得是它的最终版本。

**Arvid** `[00:26:07]`: I am personally very excited for making a lot of improvements in this area. We often talk about it as the verification problem where these diffs are great for small edits. For large edits or when it&#8217;s multiple files or something, it&#8217;s actually a little bit prohibitive to review these diffs. So there are a couple of different ideas here. One idea that we have is, okay, parts of the diffs are important. They have a lot of information. And then parts of the diff are just very low entropy. They&#8217;re the same thing over and over again. And so maybe you can highlight the important pieces and then gray out the not so important pieces. Or maybe you can have a model that looks at the diff and sees, oh, there&#8217;s a likely bug here. I will mark this with a little red squiggly and say, you should probably review this part of the diff. Ideas in that vein I think are exciting.

> **译**：Arvid：我个人对在这个领域做大量改进非常期待。我们经常把它称为验证问题，因为这些代码差异（diffs）对于小型编辑来说非常棒。但对于大型编辑，或者涉及多个文件之类的情况，审阅这些差异其实有点令人望而却步。所以这里有几个不同的想法。其中一个想法是：好吧，差异的一部分是很重要的，它们包含大量信息；而另一部分差异则纯粹是低熵的，它们一遍又一遍地重复。所以也许你可以高亮显示重要部分，然后把不太重要的部分灰显降级；或者，也许你可以让一个模型去查看差异，然后发现“哦，这里可能有个bug”，我可以用一个小红波浪线标记它，并说“你大概应该审阅差异的这一部分”。我觉得沿着这个思路的想法令人兴奋。

**Lex** `[00:27:11]`: Yeah, that&#8217;s a really fascinating space of UX design engineering. So you&#8217;re basically trying to guide the human programmer through all the things they need to read and nothing more, optimally.

> **译**：Lex：是的，这确实是 UX 设计工程中一个极其迷人的领域。所以你基本上是在试图引导人类程序员浏览所有他们需要阅读的内容，不多不少，达到最佳状态。

**Arvid** `[00:27:25]`: And you want an intelligent model to do it. Currently, diff algorithms, they&#8217;re just like normal algorithms. There&#8217;s no intelligence. There&#8217;s intelligence that went into designing the algorithm, but then you don&#8217;t care if it&#8217;s about this thing or this thing as you want the model to do this.

> **译**：Arvid：并且你希望由一个智能模型来完成这件事。目前，差异对比算法（diff algorithms）都只是普通的算法，没有任何智能。设计算法的过程中融入了智能，但之后你并不关心它是关于这个还是那个，你希望模型来做这件事。

**Sualeh** `[00:27:47]`: So I think the general question is like, man, these models are going to get much smarter. As the models get much smarter, changes they will be able to propose are much bigger. So as the changes gets bigger and bigger and bigger, the humans have to do more and more and more verification work. It gets more and more and more&#8230; You need to help them out. I don&#8217;t want to spend all my time reviewing code.

> **译**：Sualeh：所以我觉得总的问题在于：天哪，这些模型将会变得聪明得多。随着模型变得越来越聪明，它们能够提出的修改也会大得多。因此，当修改变得越来越大时，人类就必须做越来越多、越来越繁重的验证工作。这变得越来越……你需要帮他们一把。我可不想把所有时间都花在审阅代码上。

**Lex** `[00:28:15]`: Can you say a little more across multiple files [inaudible 00:28:19]?

> **译**：Lex：关于跨多个文件的部分，你能再多说一点吗？

**Aman** `[00:28:20]`: Yeah. I mean, so GitHub tries to solve this with code review. When you&#8217;re doing code review, you&#8217;re reviewing multiple diffs across multiple files. But like Arvid said earlier, I think you can do much better than code review. Code review kind of sucks. You spend a lot of time trying to grok this code that&#8217;s often quite unfamiliar to you and it often doesn&#8217;t even actually catch that many bugs. And I think you can significantly improve that review experience using language models, for example, using the kinds of tricks that Arvid had described of maybe pointing you towards the regions that actually matter. I think also if the code is produced by these language models and it&#8217;s not produced by someone else&#8230; The code review experience is design for both the reviewer and the person that produced the code. In the case where the person that produced the code is a language model, you don&#8217;t have to care that much about their experience and you can design the entire thing around the reviewer such that the reviewer&#8217;s job is as fun, as easy, as productive as possible. I think that feels like the issue with just naively trying to make these things look like code review. I think you can be a lot more creative and push the boundary on what&#8217;s possible.

> **译**：Aman：嗯。我的意思是，GitHub 试图通过代码审阅（code review）来解决这个问题。当你进行代码审阅时，你是在审阅跨多个文件的多个差异。但正如 Arvid 刚才所说，我觉得你可以做得比代码 review 好得多。代码 review 其实挺烂的。你花了大量时间试图去理解这些通常对你来说相当陌生的代码，而且它往往甚至抓不到多少 bug。我认为你可以利用语言模型显著改善这种审阅体验，例如运用 Arvid 描述的那些技巧——比如把你的注意力引导到真正重要的区域。我也认为，如果代码是由这些语言模型生成的，而不是由别人生成的……代码 review 的体验本来是为审阅者和写代码的人双方设计的。但在写代码的人是语言模型的情况下，你根本不用太在意他们的体验，你可以围绕审阅者来设计整个流程，让审阅者的工作尽可能有趣、轻松、高效。我觉得那种死板地试图把这些东西做得跟传统 code review 一样的做法才是问题所在。我认为你可以更有创造力，不断推陈出新，探索可能性的极限。

**Arvid** `[00:29:43]`: And just one idea there is, I think ordering matters. Generally, when you review a PR, you have this list of files and you&#8217;re reviewing them from top to bottom, but actually, you actually want to understand this part first because that came logically first, and then you want to understand the next part and you don&#8217;t want to have to figure out that yourself, you want a model to.

> **译**：Arvid：还有一个想法是，我认为顺序很重要。通常，当你审阅一个 PR（Pull Request）时，你会看到一个文件列表，然后从上到下进行审阅；但实际上，你可能想先理解这部分，因为这在逻辑上是先发生的，然后你才想理解下一部分。你不想自己去琢磨这些，你希望由模型来帮你搞定。

**Arvid** `[00:30:00]`: And you don&#8217;t want to have to figure out that yourself. You want a model to guide you through the thing.

> **译**：Arvid：你不想自己去琢磨这些。你希望有一个模型来指引你完成整个过程。

**Lex** `[00:30:06]`: And is the step of creation going to be more and more natural language, is the goal versus with actual writing the book?

> **译**：Lex：那么相比于实际编写整本书，创作的步骤未来会变得越来越自然语言化吗？这就是目标吗？

**Arvid** `[00:30:12]`: I think sometimes. I don&#8217;t think it&#8217;s going to be the case that all of programming will be natural language, and the reason for that is if I&#8217;m pair programming with Sualeh and Sualeh is at the computer and the keyboard, and sometimes if I&#8217;m driving, I want to say to Sualeh, &#8220;Hey, implement this function,&#8221; and that works. And then sometimes it&#8217;s just so annoying to explain to Sualeh what I want him to do, and so I actually take over the keyboard and I show him. I write part of the example and then it makes sense and that&#8217;s the easiest way to communicate. And so I think that&#8217;s also the case for AI. Sometimes the easiest way to communicate with the AI will be to show an example and then it goes and does the thing everywhere else.

> **译**：Arvid：我觉得有时会是这样。我不认为所有的编程都会变成纯自然语言，原因在于：如果我和 Sualeh 一起进行结对编程，而 Sualeh 坐在电脑前敲键盘，有时候如果我在主导（driving），我会对 Sualeh 说：“嘿，实现这个函数”，这就行得通了。但有时候，向 Sualeh 解释我到底想让他做什么实在太烦人了，所以我干脆接管键盘，亲自展示给他看。我写了一部分示例，这样就很直观了，这也是最高效的交流方式。所以我觉得人工智能也是如此。有时与 AI 交流的最简单方式就是展示一个示例，然后它就会去把其他地方的活儿全干了。

**** `[00:30:54]`: Or sometimes if you&#8217;re making a website for example, the easiest way to show to the AI what you want is not to tell it what to do but drag things around or draw things, and maybe eventually we will get to brain machine interfaces or whatever and you can understand what you&#8217;re thinking. And so I think natural language will have a place. I think it will definitely not be the way most people program most of the time.

## ML details

<figure>
  <img src="assets/studio-1.jpg" alt="Lex Fridman Podcast #447 · 访谈中段现场画面（Michael Truell / Sualeh Asif / Arvid Lunnemark）">
  <figcaption>现场实景：<strong>Lex Fridman Podcast #447 · 访谈中段现场画面（Michael Truell / Sualeh Asif / Arvid Lunnemark）</strong></figcaption>
</figure>

**Lex** `[00:31:20]`: I&#8217;m really feeling the AGI with this editor. It feels like there&#8217;s a lot of machine learning going on underneath. Tell me about some of the ML stuff that makes it all work?

> **译**：Lex：用这个编辑器我真的能真切感受到 AGI 的到来。感觉底层有大量的机器学习在运转。能跟我讲讲有哪些 ML 技术让这一切得以实现的吗？

**Aman** `[00:31:31]`: Where Cursor really works via this ensemble of custom models that we&#8217;ve trained alongside the frontier models that are fantastic at the reasoning intense things. And so Cursor Tab for example, is a great example of where you can specialize this model to be, even better than even frontier models if you look at evals on the task we set it at. The other domain, which it&#8217;s surprising that it requires custom models but it&#8217;s necessary and works quite well, is in Apply. So I think these models are&#8230; The frontier models are quite good at sketching out plans for code and generating rough sketches of the change, but actually, creating diffs is quite hard for frontier models, for your training models. You try to do this with Sonnet, with o1, any frontier model and it really messes up stupid things like counting line numbers, especially in super, super large files. And so what we&#8217;ve done to alleviate this is we let the model sketch out this rough code block that indicates what the change will be and we train a model to then Apply that change to the file.

> **译**：Aman：Cursor 真正起作用的方式，是通过我们训练的一套自定义模型，与那些极其擅长高强度推理的前沿模型（frontier models）相结合。举个例子，Cursor Tab 就是一个绝佳的实例——如果你看看我们在它被设定的任务上的评测（evals），通过专门针对该任务微调模型，它的表现甚至可以超越那些前沿模型。另一个需要自定义模型、让人感到意外但又不可或缺且效果极佳的领域是 Apply（应用修改）。我认为这些模型……前沿模型在勾勒代码计划和生成大致修改草图方面相当不错，但实际上，要由前沿模型来生成差异对比（diffs）是相当困难的。你尝试用 Sonnet、o1 或者任何前沿模型来做这事，它们在行数计算这种极其愚蠢的事情上会频频出错，尤其是在超级巨大的文件中。因此，为了缓解这个问题，我们让模型勾勒出大致的代码块来指示修改内容，然后我们专门训练了一个模型，由它来将该修改准确应用（Apply）到文件中。

**Lex** `[00:32:42]`: And we should say that Apply is the model looks at your code, it gives you a really damn good suggestion of what new things to do. And the seemingly for humans trivial step of combining the two, you&#8217;re saying is not so trivial.

> **译**：Lex：我们应该说明一下，所谓 Apply 是指模型查看你的代码，然后为你提供一个非常棒的建议，告诉你应该做哪些新改动。而对于人类来说看似微不足道的“将两者结合起来”这一步，你却说其实并没有那么微不足道。

**Sualeh** `[00:32:59]`: Contrary to popular perception, it is not a deterministic algorithm.

> **译**：Sualeh：与大众的普遍认知相反，它并不是一个确定性算法。

**Aman** `[00:33:03]`: Yeah, I think you see shallow copies of apply elsewhere and it just breaks most of the time because you think you can try to do some deterministic matching and then it fails at least 40% of the time and that just results in a terrible product experience. I think in general, this regime of you are going to get smarter and smarter models. So one other thing that Apply lets you do is it lets you use fewer tokens with the most intelligent models. This is both expensive in terms of latency for generating all these tokens and cost. So you can give this very, very rough sketch and then have your model models go and implement it because it&#8217;s a much easier task to implement this very, very sketched out code. And I think that this regime will continue where you can use smarter and smarter models to do the planning and then maybe the implementation details can be handled by the less intelligent ones. Perhaps you&#8217;ll have maybe o1, maybe it&#8217;ll be even more capable models given an even higher level plan that is recursively applied by sauna and then the apply model.

> **译**：Aman：我觉得你在其他地方也能看到 apply 的这种浅拷贝实现，但它大多数时候都会出问题，因为你以为自己能做某种确定性的匹配，结果至少有 40% 的情况下会失败，这就会带来糟糕的产品体验。我觉得总的来说，未来的趋势是模型会变得越来越聪明。所以 apply 能带来的另一个好处是，能让最智能的模型消耗更少的 token。生成所有这些 token 在延迟和成本上都是很昂贵的。因此，你可以给出一个非常粗略的大纲，然后让你的模型去实现它，因为去实现这种非常粗略的代码要容易得多。而且我认为这种趋势会延续下去：你可以用越来越聪明的模型来做规划，然后也许实现细节可以由不太聪明的模型来处理。也许你会有 o1，甚至会有能力更强的模型，它们会给出一个更高层次的计划，然后由 Sualeh 和 apply 模型递归地应用它。

**Sualeh** `[00:34:16]`: Maybe we should talk about how to make it fast if you like. Fast is always an interesting detail.

> **译**：Sualeh：也许我们可以聊聊如何把它做快，如果你愿意的话。速度总是一个有趣的细节。

**Arvid** `[00:34:21]`: Fast is good.

> **译**：Arvid：快挺好的。

**Lex** `[00:34:22]`: Yeah, how do you make it fast?

> **译**：Lex：对，你们是怎么把它做快的？

**Aman** `[00:34:25]`: Yeah, so one big component of making it fast is speculative edits. So speculative edits are a variant of speculative decoding, and maybe it&#8217;d be helpful to briefly describe speculative decoding. With speculative decoding, what you do is you can take advantage of the fact that most of the time, and I&#8217;ll add the caveat that it would be when you&#8217;re memory bound in language model generation, if you process multiple tokens at once, it is faster than generating one token at a time. So this is the same reason why if you look at tokens per second with prompt tokens versus generated tokens, it&#8217;s much much faster for prompt tokens.

> **译**：Aman：对，所以让它变快的一个重要组成部分就是推测性编辑（speculative edits）。推测性编辑是推测性解码（speculative decoding）的一种变体，简单描述一下推测性解码可能会有帮助。在推测性解码中，你可以利用这样一个事实：大多数时候——我补充一个前提，即当你在语言模型生成中遇到内存瓶颈（memory bound）时——如果你一次处理多个 token，它会比逐个生成 token 更快。这就是为什么如果你看一下提示词 token（prompt tokens）与生成 token 的每秒 token 处理速度，提示词 token 要快得多。

**** `[00:35:09]`: So what we do is instead of using what speculative decoding normally does, which is using a really small model to predict these draft tokens that your larger model will then go in and verify, with code edits, we have a very strong prior of what the existing code will look like and that prior is literally the same exact code. So you can do is you can just feed chunks of the original code back into the model, and then the model will just pretty much agree most of the time that, &#8220;Okay, I&#8217;m just going to spit this code back out.&#8221; And so you can process all of those lines in parallel and you just do this with sufficiently many chunks. And then eventually you&#8217;ll reach a point of disagreement where the model will now predict text that is different from the ground truth original code. It&#8217;ll generate those tokens and then we will decide after enough tokens match the original code to re- start speculating in chunks of code.

**** `[00:36:02]`: What this actually ends up looking like is just a much faster version of normal editing code. So it looks like a much faster version of the model rewriting all the code. So we can use the same exact interface that we use for diffs, but it will just stream down a lot faster.

**Sualeh** `[00:36:21]`: And then the advantage is that while it&#8217;s streaming, you can just also start reviewing the code before it&#8217;s done so there&#8217;s no big loading screen. Maybe that is part of the advantage.

> **译**：Sualeh：然后它的优势在于，在流式传输的同时，你也可以在代码完成之前就开始审查代码，这样就不会有那种大的加载界面。也许这也是优势的一部分。

**Lex** `[00:36:36]`: So the human can start reading before the thing is done.

> **译**：Lex：所以人类可以在代码生成完成之前就开始阅读。

**Sualeh** `[00:36:39]`: I think the interesting riff here is something like&#8230; I feel like speculation is a fairly common idea nowadays. It&#8217;s not only in language models. There&#8217;s obviously speculation in CPUs and there&#8217;s speculation for databases and there&#8217;s speculation all over the place.

> **译**：Sualeh：我觉得这里有趣的共鸣点在于……我觉得推测在现今是一个相当普遍的想法。它不仅存在于语言模型中。CPU 里显然有推测，数据库里也有推测，到处都有推测。

## GPT vs Claude

**Lex** `[00:36:54]`: Well, let me ask the ridiculous question of which LLM is better at coding? GPT, Claude, who wins in the context of programming? And I&#8217;m sure the answer is much more nuanced because it sounds like every single part of this involves a different model.

> **译**：Lex: `[00:36:54]`: 好吧，那我问一个比较离谱的问题：哪个 LLM 写代码更厉害？GPT、Claude，在编程的语境下谁赢了？而且我确听信这个答案肯定要细腻得多，听起来这里的每一个环节都涉及不同的模型。

**Aman** `[00:37:12]`: I think there&#8217;s no model that Pareto dominates others, meaning it is better in all categories that we think matter, the categories being speed, ability to edit code, ability to process lots of code, long context, a couple of other things and coding capabilities. The one that I&#8217;d say right now is just net best is Sonnet. I think this is a consensus opinion. o1&#8217;s really interesting and it&#8217;s really good at reasoning. So if you give it really hard programming interview style problems or lead code problems, it can do quite well on them, but it doesn&#8217;t feel like it understands your rough intent as well as Sonnet does. If you look at a lot of the other frontier models, one qualm I have is it feels like they&#8217;re not necessarily over&#8230; I&#8217;m not saying they train on benchmarks, but they perform really well in benchmarks relative to everything that&#8217;s in the middle. So if you tried on all these benchmarks and things that are in the distribution of the benchmarks they&#8217;re evaluated on, they&#8217;ll do really well. But when you push them a little bit outside of that, Sonnet is I think the one that does best at maintaining that same capability. You have the same capability in the benchmark as when you try to instruct it to do anything with coding.

> **译**：Aman：我觉得没有任何一个模型能在帕累托意义上主导其他模型（Pareto dominates），也就是说它在我们认为重要的所有类别中都是最好的。这些类别包括速度、编辑代码的能力、处理大量代码的能力、长上下文以及其他一些编程能力。如果要说现在哪个模型的综合表现最好，那就是 Sonnet。我认为这是一个共识。o1 真的很让人感兴趣，而且它在推理方面非常强。所以如果你给它非常难的编程面试风格的问题或 LeetCode 问题，它能做得相当好，但它似乎不像 Sonnet 那样能很好地理解你粗略的意图。如果你看看其他许多前沿模型，我有一个隐忧，那就是它们似乎并不是在……我不是说它们在训练时偷看了基准测试（benchmarks），但相对于中间的其他模型，它们在基准测试上的表现实在是太好了。所以如果你在所有这些基准测试以及它们被评估的分布范围内测试它们，它们会表现得非常好。但当你把它们稍微推到那个范围之外时，Sonnet 才是那个在保持同等能力方面做得最好的模型。你在基准测试中拥有的能力，和当你试着指导它做任何编程工作时的能力是一样的。

**Lex** `[00:38:38]`: Another ridiculous question is the difference between the normal programming experience versus what benchmarks represent? Where do benchmarks fall short, do you think, when we&#8217;re evaluating these models?

> **译**：Lex：另一个离谱的问题是，普通编程体验与基准测试所代表的水平之间有什么区别？在我们评估这些模型时，你认为基准测试在哪些地方有所欠缺？

**Sualeh** `[00:38:49]`: By the way, that&#8217;s a really, really hard, critically important detail of how different benchmarks are versus real coding, where real coding, it&#8217;s not interview style coding. Humans are saying half-broken English sometimes and sometimes you&#8217;re saying, &#8220;Oh, do what I did before.&#8221; Sometimes you&#8217;re saying, &#8220;Go add this thing and then do this other thing for me and then make this UI element.&#8221; And then it&#8217;s just a lot of things are context dependent. You really want to understand the human and then do what the human wants, as opposed to this&#8230; Maybe the way to put it abstractly is the interview problems are very well specified. They lean a lot on specification while the human stuff is less specified.

> **译**：Sualeh：顺便说一句，这是一个非常非常困难、至关重要的细节，关乎各种基准测试与真实编程的差异。在真实的编程中，它不是面试风格的编程。人类有时会说半生不熟的英语，有时你会说：“哦，做我刚才做过的事。”有时你会说：“去加上这个东西，然后为我做另一件事，再做这个 UI 元素。”很多事情都是高度依赖上下文的。你真的需要去理解人类，然后去做人类想要的东西，而不是像这种……也许用抽象的方式来表达就是：面试问题被指定得非常明确。它们非常依赖明确的规范（specification），而人类的需求则没有那么明确。

**Michael** `[00:39:50]`: I think that this benchmark question is both complicated by what Sualeh just mentioned, and then also what Aman was getting into is that even if you&#8230; There&#8217;s this problem of the skew between what can you actually model in a benchmark versus real programming, and that can be sometimes hard to encapsulate because it&#8217;s real programming&#8217;s very messy and sometimes things aren&#8217;t super well specified what&#8217;s correct or what isn&#8217;t. But then it&#8217;s also doubly hard because of this public benchmark problem. And that&#8217;s both because public benchmarks are sometimes hill climbed on, then it&#8217;s really, really hard to also get the data from the public benchmarks out of the models.

> **译**：Michael：我觉得这个基准测试的问题既受 Sualeh 刚刚提到的情况影响，同时也涉及 Aman 正在探讨的内容：即使你……这里存在一个偏差问题，即你究竟能在多大程度上用基准测试去模拟真实编程，而这有时很难概括，因为真实编程非常杂乱，有时什么才是正确的好坏并没有被超级精确地定义。但除此之外，由于公共基准测试的问题，它变得难上加难。这既是因为公共基准测试有时会被人通过“爬山算法”（hill climbed）针对性地刷榜，同时也因为要将公共基准测试的数据从模型训练集中剥离出来非常非常困难。

**** `[00:40:28]`: And so for instance, one of the most popular agent benchmarks, SWE-Bench, is really, really contaminated in the training data of these foundation models. And so if you ask these foundation models to do a SWE-Bench problem, but you actually don&#8217;t give them the context of a code base, they can hallucinate the right file pass, they can hallucinate the right function names. And so it&#8217;s also just the public aspect of these things is tricky.

**Aman** `[00:40:53]`: In that case, it could be trained on the literal issues or pull requests themselves, and maybe the labs will start to do a better job or they&#8217;ve already done a good job at decontaminating those things, but they&#8217;re not going to omit the actual training data of the repository itself. These are all some of the most popular Python repositories. SimPy is one example. I don&#8217;t think they&#8217;re going to handicap their models on SimPy and all these popular Python repositories in order to get true evaluation scores in these benchmarks.

> **译**：Aman：在这种情况下，模型可能会直接在具体的 issue 或 pull request 本身上面进行训练，也许各大实验室会开始更好地完成这些数据的去污染工作，或者他们已经做得不错了，但他们不会为了在这些基准测试中获得真实的评估分数，就去刻意舍弃代码库本身的实际训练数据。这些可都是最受欢迎的 Python 代码库中的一部分，SimPy 就是一个例子。我不认为他们为了在这些基准测试中得到真实得分，就会在 SimPy 以及所有这些热门 Python 代码库上去削弱他们模型的能力。

**Michael** `[00:41:24]`: I think that given the dirts in benchmarks, there have been a few interesting crutches that places that build systems with these models or build these models actually use to get a sense of are they going the right direction or not. And in a lot of places, people will actually just have humans play with the things and give qualitative feedback on these. One or two of the foundation model companies, they have people who that&#8217;s a big part of their role. And internally, we also qualitatively assess these models and actually lean on that a lot in addition to private emails that we have.

> **译**：Michael：我觉得鉴于基准测试的匮乏，构建基于这些模型的系统或构建这些模型的机构，实际上使用了一些有趣的拐杖来判断它们是否走在正确的方向上。在很多情况下，人们其实会直接找真人来试用这些东西，并给出定性的反馈。有一两家基础模型公司，他们有专门的人把这作为职责中很大的一部分。而在我们内部，除了我们拥有的私有基准测试之外，我们也会对这些模型进行定性的评估，并在这方面投入很大。

**Arvid** `[00:41:56]`: It&#8217;s like the vibe.

> **译**：Arvid：这就像是一种“氛围感”（vibe）。

**Lex** `[00:41:57]`: The vibe, yeah, the vibe.

> **译**：Lex：氛围感，对，氛围感。

**Arvid** `[00:41:59]`: It&#8217;s like the vibe.

> **译**：Arvid：这就像是一种“氛围感”。

**Lex** `[00:42:00]`: The vibe benchmark, human benchmark, the humans. You pull in the humans to do a vibe check.

> **译**：Lex：氛围感基准测试、人类基准测试，也就是人类。你们把人类拉进来做一次“氛围检查”（vibe check）。

**Arvid** `[00:42:05]`: Yeah.

**Lex** `[00:42:06]`: Okay. That&#8217;s what I do. Just reading online forums and Reddit and X. Well, I don&#8217;t know how to properly load in people&#8217;s opinions because they&#8217;ll say things like, &#8220;I feel like Claude or GPT has gotten dumber,&#8221; or something. They&#8217;ll say, &#8220;I feel like&#8230;&#8221; And then I sometimes feel like that too, but I wonder if it&#8217;s the model&#8217;s problem or mine.

> **译**：Lex：`[00:42:06]`：好吧。我就是这么干的。只看网上论坛、Reddit 和 X。嗯，我不知道该如何正确看待大家的意见，因为他们总会说诸如“我觉得 Claude 或 GPT 变笨了”之类的话。他们会说：“我觉得……”然后有时我也会有同感，但我不知道这到底是模型的问题还是我自己的问题。

**Aman** `[00:42:34]`: With Claude, there&#8217;s an interesting take I heard where I think AWS has different chips and I suspect they have slightly different numerics than Nvidia GPUs, and someone speculated that Claude&#8217;s degraded performance had to do with maybe using the quantized version that existed on AWS Bedrock versus whatever was running on Anthropics GPUs.

> **译**：Aman：`[00:42:34]`：关于 Claude，我听过一种有趣的说法：AWS 使用了不同的芯片，我怀疑它们的数值计算精度可能与 Nvidia GPU 略有不同。有人推测，Claude 表现下降的原因，可能是使用了 AWS Bedrock 上存在的量化版本，而不是 Anthropic 的 GPU 上运行的版本。

**Lex** `[00:43:00]`: I interview a bunch of people that have conspiracy theories. I&#8217;m glad you spoke to this conspiracy.

> **译**：Lex：`[00:43:00]`：我采访过很多持有阴谋论的人。很高兴你能谈谈这个“阴谋”。

**Sualeh** `[00:43:06]`: Well, it&#8217;s not like conspiracy theory as much as humans. Humans are humans and there&#8217;s these details-

> **译**：Sualeh：`[00:43:06]`：嗯，与其说是阴谋论，不如说是人类的事。人类就是人类，而且还有这些细节——

**Lex** `[00:43:14]`: Yes.

**Sualeh** `[00:43:14]`: And you&#8217;re doing this queasy amount of flops and chips are messy and man, you can just have bugs. It&#8217;s hard to overstate how hard bugs are to avoid.

> **译**：Sualeh：`[00:43:14]`：而且你们正在处理极其庞大的浮点运算（flops），芯片很复杂，天哪，你随时都可能遇到 Bug。怎么强调避免 Bug 的难度都不为过。

## Prompt engineering

**Lex** `[00:43:28]`: What&#8217;s the role of a good prompt in all of this? We mentioned that benchmarks have really structured, well-formulated prompts. What should a human be doing to maximize success and what&#8217;s the importance of what the humans&#8230; You wrote a blog post on&#8230; You called it Prompt Design.

> **译**：Lex：`[00:43:28]`：在这其中，一个好的 Prompt 的作用是什么？我们提到过，基准测试（benchmarks）有结构清晰、表述规范的 Prompt。为了最大化成功率，人类应该做什么？人类所做事情的重要性……你写过一篇博客……你称之为《Prompt 设计》。

**Arvid** `[00:43:50]`: Yeah, I think it depends on which model you&#8217;re using, and all of them are slightly different and they respond differently to different prompts, but I think the original GPT-4 and the original [inaudible 00:44:07] models last year, they were quite sensitive to the prompts, and they also had a very small context window. And so we have all of these pieces of information around the code base that would maybe be relevant in the prompt. You have the docs, you have the files that you add, you have the conversation history, and then there&#8217;s a problem like how do you decide what you actually put in the prompt and when you have a limited space? And even for today&#8217;s models, even when you have long context, filling out the entire context window means that it&#8217;s slower. It means that sometimes the model actually gets confused and some models get more confused than others.

> **译**：Arvid：`[00:43:50]`：对，我觉得这取决于你使用的是哪种模型，它们略有不同，对不同的 Prompt 反应也各异。不过我认为去年的原版 GPT-4 和原版 `[听不清 00:44:07]` 模型对 Prompt 相当敏感，而且它们的上下文窗口非常小。因此，代码库周围有所有这些可能与 Prompt 相关的碎片信息。你有文档、你添加的文件、对话历史，然后就会面临一个问题：在空间有限的情况下，你如何决定实际把什么放进 Prompt？即使对于今天的模型来说，即便拥有长上下文，填满整个上下文窗口也意味着速度变慢。这意味着有时模型实际上会被搞糊涂，而且有些模型比其他模型更容易糊涂。

**** `[00:44:43]`: And we have this one system internally that we call Preempt, which helps us with that a little bit. And I think it was built for the era before where we had 8,000 token contact windows. And it&#8217;s a little bit similar to when you&#8217;re making a website. You want it to work on mobile, you want it to work on a desktop screen, and you have this dynamic information which you don&#8217;t have. For example, if you&#8217;re designing a print magazine, you know exactly where you can put stuff. But when you have a website or when you have a prompt, you have these inputs and then you need to format them to always work, even if the input is really big, then you might have to cut something down. And so the idea was, okay, let&#8217;s take some inspiration. What&#8217;s the best way to design websites? Well, the thing that we really like is React and the declarative approach where you use JSX in JavaScript, and then you declare, &#8220;This is what I want and I think this has higher priority or this has higher Z index than something else.&#8221;

**** `[00:45:56]`: And then you have this rendering engine in web design. It&#8217;s like Chrome, and in our case it&#8217;s a preempt renderer, which then fits everything onto the page. And as you declare, decide what you want and then it figures out what you want. And so we have found that to be quite helpful and I think the role of it has shifted over time where initially it was to fit to these small context windows. Now it&#8217;s really useful because it helps us with splitting up the data that goes into the prompt and the actual rendering of it. And so it&#8217;s easier to debug because you can change the rendering of the prompt and then try it on old prompts because you have the raw data that went into the prompt, and then you can see, &#8220;Did my change actually improve it for this entire eval set?&#8221;

**Lex** `[00:46:45]`: So do you literally prompt with JSX?

> **译**：Lex：`[00:46:45]`：所以你们真的直接用 JSX 来写 Prompt 吗？

**Aman** `[00:46:48]`: Yes. Yes.

**Arvid** `[00:46:48]`: Yeah. So it looks like react. There are components. We have one component that&#8217;s a file component and it takes in the cursor. Usually there&#8217;s one line where the cursor is in your file and that&#8217;s probably the most important line because that&#8217;s the one you&#8217;re looking at. And so then you can give priorities. So that line has the highest priority, and then you subtract one for every line that is farther away. And then eventually when it&#8217;s rendered, it figures out how many lines can actually fit and it centers around that thing.

> **译**：Arvid：`[00:46:48]`：对。所以它看起来就像 React。里面有组件。我们有一个文件组件（file component），它接收光标（cursor）。通常，你的文件里会有一行是光标所在的位置，那可能最重要的一行，因为那是你正在看的一行。然后你可以设定优先级。所以那一行优先级最高，距离越远，每远一行就减去一个优先级。最后当它渲染时，它会计算出究竟能放下多少行，并以那个位置为中心进行裁剪。

**Lex** `[00:47:17]`: That&#8217;s amazing.

> **译**：Lex：`[00:47:17]`：太厉害了。

**Aman** `[00:47:18]`: And you can do other fancy things where if you have lots of code blocks from the entire code base, you could use retrieval and things like embedding and re-ranking scores to add priorities for you through these components.

> **译**：Aman：`[00:47:18]`：你还可以做其他一些很酷的事情：如果你有来自整个代码库的大量代码块，你可以使用检索（retrieval）、嵌入（embedding）和重排分数（re-ranking scores）等技术，通过这些组件为你自动添加优先级。

**Lex** `[00:47:30]`: So should humans when they ask questions, also try to use something like that? Would it be beneficial to write JSX in the problem or the whole idea is this should be loose and messy?

> **译**：Lex：`[00:47:30]`：那么人类在提问时，也应该尝试使用类似的方法吗？在问题中手写 JSX 会有帮助吗，还是说整个核心理念应该是随性而凌乱的？

**Arvid** `[00:47:43]`: I think our goal is that you should just do whatever is the most natural thing for you, and then our job is to figure out how do we actually retrieve the relative event things so that your thinking actually makes sense?

> **译**：Arvid：`[00:47:43]`：我觉得我们的目标是，你应该怎么自然怎么来，而我们的工作是弄清楚：如何实际检索出相关的事件内容，让你的思考过程真正说得通？

**Lex** `[00:47:56]`: Well, this is the discussion I had with Aravind of Perplexity is his whole idea is you should let the person be as lazy as he wants. That&#8217;s a beautiful thing, but I feel like you&#8217;re allowed to ask more of programmers, right?

> **译**：Lex：`[00:47:56]`：嗯，我和 Perplexity 的 Aravind 讨论过这事，他的核心观点是：应该让用户想有多懒就有多懒。这确实是一件美好的事，但我总觉得，我们对程序员的要求是不是可以更高一点，对吧？

**Arvid** `[00:48:14]`: Yes.

**Lex** `[00:48:14]`: So if you say, &#8220;Just do what you want,&#8221; humans are lazy. There&#8217;s a tension between just being lazy versus provide more as be prompted&#8230; Almost like the system pressuring you or inspiring you to be articulate. Not in terms of the grammar of the sentences, but in terms of the depth of thoughts that you convey inside the prompts.

> **译**：Lex：`[00:48:14]`：所以如果你说“随你便，想怎么干就怎么干”，人类其实是懒惰的。这里存在一种张力：一方面是任由自己偷懒，另一方面则是提供更多信息、认真编写 Prompt……这几乎就像是系统在施加压力或激发灵感，让你去清晰地表达。倒不是说句子的语法有多好，而是指你在 Prompt 中传达的思想深度。

**Aman** `[00:48:39]`: I think even as a system gets closer to some level of perfection, often when you ask the model for something, not enough intent is conveyed to know what to do. And there are a few ways to resolve that intent. One is the simple thing of having the model just ask you, &#8220;I&#8217;m not sure how to do these parts based on your query. Could you clarify that?&#8221; I think the other could be maybe if there are five or six possible generations, &#8220;Given the uncertainty present in your query so far, why don&#8217;t we just actually show you all of those and let you pick them?&#8221;

> **译**：Aman：`[00:48:39]`：我认为，即便当系统接近某种程度的完美时，当你向模型索取某样东西时，通常往往没有传达出足够的意图来让它知道该做什么。解决这种意图有几种方法。一种是简单直接让模型反问你：“根据你的查询，我不太确定这些部分该怎么做。你能澄清一下吗？”另一种方法可能是，如果有五六种可能的生成结果：“鉴于你当前的查询中存在不确定性，为什么不干脆把所有这些结果都展示给你，让你自己挑选呢？”

**Lex** `[00:49:19]`: How hard is it for the model to choose to talk back versus generally&#8230; It&#8217;s hard, how deal with the uncertainty. Do I choose to ask for more information to reduce the ambiguity?

> **译**：Lex：`[00:49:19]`：模型要在“选择反问”和“直接生成”之间做出抉择，究竟有多难？这挺难的，该如何应对这种不确定性？我是不是该选择索取更多信息来减少歧义？

**Sualeh** `[00:49:36]`: So one of the things we do, it&#8217;s like a recent addition, is try to suggest files that you can add. And while you&#8217;re typing, one can guess what the uncertainty is and maybe suggest that maybe you&#8217;re writing your API and we can guess using the commits that you&#8217;ve made previously in the same file that the client and the server is super useful and there&#8217;s a hard technical problem of how do you resolve it across all commits? Which files are the most important given your current prompt? And we&#8217;re still initial version is ruled out and I&#8217;m sure we can make it much more accurate. It&#8217;s very experimental, but then the idea is we show you, do you just want to add this file, this file, this file also to tell the model to edit those files for you?

> **译**：Sualeh：`[00:49:36]`：嗯，我们做的事情之一——这是一个最近新增的功能——是尝试推荐你可以添加的文件。在你打字的时候，系统可以猜出不确定性在哪里，比如也许你正在编写 API，我们可以根据你在同一个文件中之前提交的 commit 推测出客户端和服务端是超级相关的，而这里面存在一个困难的技术问题：如何在所有的 commit 之间解析它？根据你当前的 Prompt，哪些文件是最重要的？我们目前推出的还是初始版本，我确信我们可以让它变得更准确。这非常具有实验性，但其核心想法是向你展示：你是不是也想把这个文件、这个文件、那个文件一起添加进来，从而告诉模型帮你去修改这些文件？

**** `[00:50:37]`: Because if maybe you&#8217;re making the API, you should also edit the client and the server that is using the API and the other one resolving the API. So that would be cool as both there&#8217;s the phase where you&#8217;re writing a prompt and there&#8217;s&#8230; Before you even click, &#8220;Enter,&#8221; maybe we can help resolve some of the uncertainty.

## AI agents

**Lex** `[00:50:54]`: To what degree do you use agentic approaches? How useful are agents?

> **译**：Lex：`[00:50:54]`：你们在多大程度上使用了智能体（agentic）方法？智能体有多大用处？

**Arvid** `[00:50:59]`: We think agents are really, really cool.

> **译**：Arvid：`[00:50:59]`：我们觉得智能体真的非常非常酷。

**Lex** `[00:50:59]`: Okay.

**Arvid** `[00:51:03]`: I think agents, it&#8217;s like resembles like a human&#8230; You can feel that you&#8217;re getting closer to AGI because you see a demo where it acts as a human would and it&#8217;s really, really cool. I think agents are not yet super useful for many things. I think we&#8217;re getting close to where they will actually be useful. And so I think there are certain types of tasks where having an agent would be really nice. I would love to have an agent. For example, if we have a bug where you sometimes can&#8217;t Command+C and Command+V inside our chat input box, and that&#8217;s a task that&#8217;s super well specified. I just want to say in two sentences, &#8220;This does not work, please fix it.&#8221; And then I would love to have an agent that just goes off, does it, and then a day later, I come back and I review the thing.

> **译**：Arvid：`[00:51:03]`：我觉得智能体……它很像人类……你会感觉到你离 AGI 更近了，因为你看到一个演示，它的行为方式就像人类一样，这真的很酷很酷。但我认为，对于很多事情来说，智能体目前还不是超级有用。我觉得我们正在接近它们真正派上用场的阶段。因此，我认为在某些特定类型的任务中，拥有一个智能体会非常棒。比如我很想拥有这样一个智能体：假设我们有一个 Bug——有时你无法在我们的聊天输入框里面进行 Command+C 和 Command+V，这是一个定义非常明确的任务。我只想用两句话说：“这个不好使，请修复它。”然后我希望有一个智能体直接去搞定它，一天之后我回来检查成果。

**Lex** `[00:52:02]`: You mean it goes, finds the right file?

> **译**：Lex：`[00:52:02]`：你是说它会自动去找到正确的文件？

**Arvid** `[00:52:05]`: Yeah, it finds the right files, it tries to reproduce the bug, it fixes the bug and then it verifies that it&#8217;s correct. And this could be a process that takes a long time. And so I think I would love to have that. And then I think a lot of programming, there is often this belief that agents will take over all of programming. I don&#8217;t think we think that that&#8217;s the case because a lot of programming, a lot of the value is in iterating, or you don&#8217;t actually want to specify something upfront because you don&#8217;t really know what you want until you have seen an initial version and then you want to iterate on that and then you provide more information.

> **译**：Arvid：是的，它能找到正确的文件，尝试重现Bug，修复Bug，然后验证其正确性。这个过程可能会耗费很长时间。所以我想我很乐意拥有这样的功能。此外，我认为在编程界常常有一种信念，即AI Agent将接管所有的编程工作。我们认为情况并非如此，因为在许多编程任务中，大量的价值在于迭代，或者说你实际上并不想一开始就规定好一切，因为在看到最初的版本之前，你并不真正清楚自己想要什么，然后你希望在此基础上进行迭代，并提供更多的信息。

**** `[00:52:43]`: And so for a lot of programming, I think you actually want a system that&#8217;s instant, that gives you an initial version instantly back and then you can iterate super, super quickly.

**Lex** `[00:52:52]`: What about something like that recently came out, replica agent, that does also setting up the development environment and solving software packages, configuring everything, configuring the databases and actually deploying the app. Is that also in the set of things you dream about?

> **译**：Lex：那么像最近推出的Replica Agent这类工具呢？它还能设置开发环境、解决软件包依赖、配置各种东西、配置数据库并实际部署应用。这也是你们梦想中的功能集合之一吗？

**Arvid** `[00:53:09]`: I think so. I think that would be really cool. For certain types of programming, it would be really cool.

> **译**：Arvid：我想是的。我觉得那会非常酷。对于某些类型的编程来说，这确实会非常酷。

**Lex** `[00:53:15]`: Is that within scope of Cursor?

> **译**：Lex：这在Cursor的范围内吗？

**Arvid** `[00:53:17]`: Yeah, we aren&#8217;t actively working on it right now, but it&#8217;s definitely&#8230; We want to make the programmer&#8217;s life easier and more fun and some things are just really tedious and you need to go through a bunch of steps and you want to delegate that to an agent. And then some things you can actually have an agent in the background while you&#8217;re working. Let&#8217;s say you have a PR that&#8217;s both backend and frontend, and you&#8217;re working in the frontend and then you can have a background agent that doesn&#8217;t work and figure out what you&#8217;re doing. And then when you get to the backend part of your PR, then you have some initial piece of code that you can iterate on. And so that would also be really cool.

> **译**：Arvid：是的，我们目前没有积极开发它，但它绝对……我们希望让程序员的生活更轻松、更有趣，有些事情确实非常繁琐，你需要经历一堆步骤，而你希望将这些步骤委托给Agent。有些时候，你甚至可以在你工作的同时，让一个Agent在后台运行。比方说，你有一个既包含后端又包含前端的PR，你正在前端工作，这时你可以让一个后台Agent去完成工作并弄清楚你在做什么。然后，当你进行到PR的后端部分时，你就已经有了一些初始代码可以在其上进行迭代。所以这也是非常酷的。

**Lex** `[00:53:58]`: One of the things we already talked about is speed, but I wonder if we can just linger on that some more in the various places that the technical details involved in making this thing really fast. So every single aspect of Cursor, most aspects of Cursor feel really fast. Like I mentioned, the Apply is probably the slowest thing. And for me from&#8230; I&#8217;m sorry, the pain on Arvid&#8217;s face as I say that.

> **译**：Lex: 我们刚才已经讨论过速度的问题了，但我很好奇我们是否可以继续深入探讨这个话题，以及让这个工具真正变快的各种技术细节。Cursor的每一个方面、绝大多数方面感觉都非常快。正如我所提到的，Apply（应用）可能是最慢的部分。而且从……我很抱歉，当我这么说时，Arvid脸上的痛苦表情。

**Arvid** `[00:54:22]`: I know. It&#8217;s a pain. It&#8217;s a pain that we&#8217;re feeling and we&#8217;re working on fixing it.

> **译**：Arvid：我知道。这是一种痛。这是我们正在切身感受到的痛，我们正致力于解决它。

**Lex** `[00:54:27]`: Yeah, it says something that feels&#8230; I don&#8217;t know what it is, like one second or two seconds, that feels slow. That means that actually shows that everything else is just really, really fast. So is there some technical details about how to make some of these models, how to make the chat fast, how to make the diffs fast? Is there something that just jumps to mind?

> **译**：Lex：是的，感觉大概是一秒或两秒钟的事情，就会让人觉得慢。这实际上说明了其他所有事情都真的、真的非常快。那么，有没有关于如何让其中一些模型、如何让聊天变快、如何让差异对比（diffs）变快的技术细节？有什么技术点是浮现于脑海的吗？

**Aman** `[00:54:49]`: Yeah. So we can go over a lot of the strategies that we use. One interesting thing is cache warming. And so what you can do is if as the user&#8217;s typing, you can have&#8230; You&#8217;re probably going to use some piece of context and you can know that before the user&#8217;s done typing. So as we discussed before, reusing the KV cache results in lower latency, lower costs, cross requests. So as the user starts typing, you can immediately warm the cache with let&#8217;s say the current file contents, and then when they press enter, there&#8217;s very few tokens it actually has to pre-fill and compute before starting the generation. This will significantly lower TTFT.

> **译**：Aman：是的。我们可以过一遍我们所使用的许多策略。其中一个有趣的事情是缓存预热（cache warming）。你可以做的是，在用户打字的同时，你可能会使用某些上下文，并且你可以在用户打完字之前就预知这一点。正如我们之前讨论过的，重用KV缓存可以跨请求降低延迟、降低成本。因此，当用户开始打字时，你可以立即用当前文件的内容等来预热缓存，这样当他们按下回车时，在开始生成之前实际上只需预填充（pre-fill）和计算非常少的Token。这会显著降低首字延迟（TTFT）。

**Lex** `[00:55:30]`: Can you explain how KV cache works?

> **译**：Lex：你能解释一下KV缓存是如何工作的吗？

**Aman** `[00:55:33]`: Yeah, so the way transformers work.

> **译**：Aman：好的，Transformer的工作原理是这样的……

**Lex** `[00:55:37]`: I like it.

**Aman** `[00:55:41]`: One of the mechanisms that allow transformers to not just independently&#8230; The mechanism that allows transformers to not just independently look at each token, but see previous tokens are the keys and values to attention. And generally, the way attention works is you have at your current token some query, and then you&#8217;ve all the keys and values of all your previous tokens, which are some kind of representation that the model stores internally of all the previous tokens in the prompt. And by default, when you&#8217;re doing a chat, the model has to, for every single token, do this forward pass through the entire model. That&#8217;s a lot of matrix multiplies that happen, and that is really, really slow.

> **译**：Aman：Transformer之所以能够不仅仅独立地……允许Transformer不仅仅独立地查看每个Token，而是能够看到先前Token的机制，就是注意力机制中的键（keys）和值（values）。一般来说，注意力机制的工作方式是：在当前的Token处，你有一些查询（query），然后你有所有先前Token的键和值——这是模型内部存储的提示词中所有先前Token的一种表征。默认情况下，当你进行对话时，模型必须为每一个Token贯穿整个模型执行一次前向传播（forward pass）。这会发生大量的矩阵乘法，而且真的非常非常慢。

**** `[00:56:23]`: Instead, if you have already done that and you stored the keys and values and you keep that in the GPU, then when I&#8230; Let&#8217;s say I have to sort it for the last N tokens. If I now want to compute the output token for the N+1nth token, I don&#8217;t need to pass those first N tokens through the entire model because I already have all those keys and values. And so you just need to do the forward pass through that last token. And then when you&#8217;re doing attention, you&#8217;re reusing those keys and values that have been computed, which is the only kind of sequential part or sequentially dependent part of the transformer.

**Lex** `[00:56:59]`: Is there higher level caching of caching of the prompts or that kind of stuff that could help?

> **译**：Lex：是否存在更高层级的提示词缓存之类能有所帮助的技术？

**Aman** `[00:57:05]`: I see. Yeah. There&#8217;s other types of caching you can do. One interesting thing that you can do for Cursor Tab is you can basically predict ahead as if the user would&#8217;ve accepted the suggestion and then trigger another request. And so then you&#8217;ve cached, you&#8217;ve done the speculative. It&#8217;s a mix of speculation and caching, right? Because speculating what would happen if they accepted it. And then you have this value that is cached this suggestion. And then when they press tab, the next one would be waiting for them immediately. It&#8217;s a clever heuristic/trick that uses a higher level caching and can give the&#8230; It feels fast despite there not actually being any changes in the model.

> **译**：Aman：我明白。是的。你还可以做其他类型的缓存。对于Cursor Tab，你可以做的一件有趣的事情是，你可以基本上提前预测用户是否会接受该建议，并触发另一个请求。这样一来，你就缓存了、做了投机性（speculative）预测。这是投机和缓存的结合，对吧？因为你要预测如果他们接受了会发生什么。然后你将这个建议的值缓存起来。接着，当他们按下Tab键时，下一个建议就会立即等待着他们。这是一个巧妙的启发式方法/技巧，它利用了更高层级的缓存，并且能够赋予……尽管模型本身没有任何实际改变，但感觉上非常快。

**Sualeh** `[00:57:54]`: And if you can make the KV cache smaller, one of the advantages you get is like maybe you can speculate even more. Maybe you can guess, &#8220;Here&#8217;s the 10 things that could be useful, predict the next 10,&#8221; and then it&#8217;s possible the user hits the one of the 10. It&#8217;s much higher chance than the user hits the exact one that you showed them. Maybe they type in other character and hit something else in the cache. So there&#8217;s all these tricks where&#8230; The general phenomena here is, I think it&#8217;s also super useful for RL is maybe a single sample from the model isn&#8217;t very good, but if you predict 10 different things, turns out that one of the 10 that&#8217;s right is the probability is much higher. There&#8217;s these passive K curves and part of RL, what RL does is you can exploit this passive K phenomena to make many different predictions.

> **译**：Sualeh：如果你能把KV缓存做得更小，你获得的好处之一就是也许你可以做更多投机。也许你可以猜测：“这里有10种可能很有用的东西，预测接下来的10种”，然后用户击中这10种之一的可能性，要比用户击中你精确展示给他们的那一种的概率高得多。也许他们输入了另一个字符，并命中了缓存中的其他内容。所以这里面有各种各样的技巧……这里的普遍现象是，我认为这对RL（强化学习）也超级有用：也许来自模型的单个样本并不是很好，但如果你预测10个不同的东西，事实证明这10个正确答案中的一个的概率要高得多。存在着这些Pass@k曲线，而RL的一部分作用就是你可以利用这种Pass@k现象来进行许多不同的预测。

**** `[00:58:53]`: And one way to think about this, the model knows internally has some uncertainty over which of the key things is correct or which of the key things does the human wants? When we RL our Cursor Tab model, one of the things we&#8217;re doing is we&#8217;re predicting which of the 100 different suggestions the model produces is more amenable for humans? Which of them do humans more like than other things? Maybe there&#8217;s something where the model can predict very far ahead versus a little bit, maybe somewhere in the middle. And then you can give a reward to the things that humans would like more and punish the things that it would like, and then train the model to output the suggestions that humans would like more. You have these RL loops that are very useful that exploit these passive K curves. Aman, maybe can go into even more detail.

**Aman** `[00:59:48]`: Yeah, it is a little different than speed, but technically, you tie it back in because you can get away with the smaller model if you RL your smaller model and it gets the same performance as the bigger one.

> **译**：Aman：是的，这与速度有点不同，但从技术上讲，你可以把它结合起来，因为如果你对较小的模型进行RL（强化学习），使其达到与较大模型相同的性能，你就可以使用较小的模型。

**Aman** `[01:00:00]`: &#8230; as the bigger one. So while I was mentioning stuff about KV, about reducing the size of your KV cache, there are other techniques there as well that are really helpful for speed. So kind of back in the day, all the way two years ago, people mainly use multi-head attention, and I think there&#8217;s been a migration towards more efficient attention schemes like group query or multi-query attention, and this is really helpful for then with larger batch sizes being able to generate the tokens much faster. The interesting thing here is this now has no effect on that time to first token pre-fill speed. The thing this matters for is now generating tokens. And why is that? Because when you&#8217;re generating tokens, instead of being bottlenecked by doing these super parallelizable matrix multiplies across all your tokens, you&#8217;re bottlenecked by how quickly&#8230; For a long context with large batch sizes, by how quickly you can read those cache, keys, and values.

> **译**：Aman：……和较大的模型一样。因此，在我刚才提到关于KV、关于减少KV缓存大小的事情的同时，还有其他一些对速度非常有帮助的技术。所以回到以前，两年前左右，人们主要使用多头注意力机制（multi-head attention），我认为现在已经向更高效的注意力机制演进，比如分组查询注意力（group query attention, GQA）或多查询注意力（multi-query attention, MQA），这对于在更大的批次大小（batch sizes）下能够更快地生成Token真的非常有帮助。这里有趣的是，这现在对首字延迟（TTFT）的预填充速度没有影响。它所关心的现在是生成Token。为什么呢？因为当你生成Token时，不再受限于跨所有Token执行这些高度可并行的矩阵乘法，而是受限于你读取这些缓存的键和值的速度——对于具有大批次大小的长上下文而言。

**** `[01:01:07]`: And so then that&#8217;s memory bandwidth, and how can we make this faster? We can try to compress the size of these keys and values. So multi-query attention is the most aggressive of these. Where normally with multi-head attention, you have some number of, quote, unquote, &#8220;attention heads&#8221; and some number of query heads. Multi-query just preserves the query heads, gets rid of all the key value heads. So there&#8217;s only one kind of key value head, and there&#8217;s all the remaining query heads. With group query, you instead preserve all the query heads and then your keys and values are&#8230; There are fewer heads for the keys and values, but you&#8217;re not reducing it to just one. But anyways, the whole point here is you&#8217;re just reducing the size of your KV cache.

**Arvid** `[01:02:00]`: And then there is MLA.

> **译**：Arvid：还有MLA（多头潜在注意力）。

**Aman** `[01:02:02]`: Yeah, multi-latent. That&#8217;s a little more complicated. And the way that this works is it kind of turns the entirety of your keys and values across all your heads into this one latent vector that has then kind of expanded in for its time.

> **译**：Aman：`[01:02:02]`: 对，多潜空间（multi-latent）。这稍微复杂一点。它的工作原理基本上是将你所有注意力头的键（keys）和值（values）转化为这个单一的潜向量（latent vector），然后针对其时间维度进行扩展。

**Sualeh** `[01:02:19]`: But MLA is from this company called DeepSeek. It&#8217;s quite an interesting algorithm. Maybe the key idea is in both MQA and in other places, what you&#8217;re doing is you&#8217;re reducing the number of KV heads. And the advantage you get from that is there&#8217;s less of them, but maybe the theory is that you actually want a lot of different&#8230; You want each of the keys and values to actually be different. So one way to reduce the size is you keep one big shared vector for all the keys and values and then you have smaller vectors for every single token. So that you can store the only the smaller thing as some sort of low-rank reduction, and the low-rank reduction, well, that&#8230; At the end of the time, when you eventually want to compute the final thing, remember that your memory band, which means that you still have some compute left that you can use for these things. And if you can expand the latent vector back out and somehow this is far more efficient because you&#8217;re reducing&#8230; For example, maybe you&#8217;re reducing vec 32 or something like the size of the vector that you&#8217;re keeping.

> **译**：Sualeh：`[01:02:19]`: 但 MLA 是来自一家叫 DeepSeek 的公司。这是一个相当有趣的算法。核心思想可能在于，无论是在 MQA 还是其他地方，你所做的一直是在减少 KV 注意力头的数量。这样做的好处是数量变少了，但理论上你其实希望有很多不同的……你希望每个键和值实际上都是不同的。所以减小尺寸的方法之一是，为所有键和值保留一个大的共享向量，然后为每一个单独的 token 拥有更小的向量。这样你就可以只把较小的东西作为某种低秩约简（low-rank reduction）来存储，而这个低秩约简，嗯……到最后，当你最终想要计算最终结果时，请记住你的内存带宽，这意味着你仍然有一些计算资源可以用于这些事情。如果你能把潜向量重新扩展出来，不知为何，这会高效得多，因为你在缩减……例如，也许你在缩减 32 维向量或诸如此类你所保留的向量大小。

**Aman** `[01:03:37]`: Yeah, there&#8217;s perhaps some richness in having a separate set of keys and values and query that kind of pairwise match up versus compressing that all into one in that interaction at least.

> **译**：Aman：`[01:03:37]`: 是的，拥有单独的一组键、值和查询，并进行成对匹配，与把所有这些都压缩到一次交互中相比，前者可能确实包含更丰富的表达能力。

**Lex** `[01:03:51]`: Okay, and all of that is dealing with being memory bound. I mean, ultimately, how does that map to the user experience? Trying to get the-

> **译**：Lex：`[01:03:51]`: 好的，所有这些都在处理内存带宽受限（memory bound）的问题。我的意思是，归根结底，这如何映射到用户体验上？试图获取——

**Aman** `[01:04:02]`: Yeah. The two things that it maps to is you can now make your cache a lot larger because you&#8217;ve less space allocated for the KV cache. You can maybe cache a lot more aggressively in a lot more things, so you get more cache hits, which are helpful for reducing the time to first token for the reasons that were kind of described earlier. And then the second being, when you start doing inference with more and more requests and larger and larger batch sizes, you don&#8217;t see much of a slowdown as it&#8217;s generating the tokens at the speed of that.

> **译**：Aman：`[01:04:02]`: 是的。它映射到的两点是：第一，你现在可以让缓存变得大得多，因为为 KV 缓存分配的空间变小了。你也许可以更积极地缓存在更多地方，从而获得更多缓存命中，正如先前所描述的那样，这有助于减少首字延迟（time to first token）。第二点是，当你开始处理越来越多的请求和更大更大的批次大小（batch sizes）进行推理时，随着它以该速度生成 token，你不会看到明显的降速。

**Sualeh** `[01:04:31]`: Well, it also allows you to make your prompt bigger for certain-

> **译**：Sualeh：`[01:04:31]`: 嗯，它还允许你针对某些……让你的提示词变大。

**Aman** `[01:04:34]`: Yeah. Yeah, so the size of your KV cache is both the size of all your prompts multiplied by the number of prompts being processed in parallel. So you could increase either those dimensions, right? The batch size or the size of your prompts without degrading the latency of generating tokens.

> **译**：Aman：`[01:04:34]`: 对。是的，所以你的 KV 缓存大小既取决于所有提示词的大小，也取决于并行处理的提示词数量。因此，你可以增加这两个维度中的任意一个，对吧？即批次大小或提示词的大小，而不会降低生成 token 的延迟。

## Running code in background

**Lex** `[01:04:51]`: Arvid, you wrote a blog post Shadow Workspace: Iterating on Code in the Background. So what&#8217;s going on [inaudible 01:04:59]?

> **译**：Lex：`[01:04:51]`: Arvid，你写过一篇博客文章《影子工作空间：在后台迭代代码》（Shadow Workspace: Iterating on Code in the Background）。那么这里面究竟是怎么回事 `[inaudible 01:04:59]`？

**Arvid** `[01:04:58]`: So to be clear, we want there to be a lot of stuff happening in the background, and we&#8217;re experimenting with a lot of things. Right now, we don&#8217;t have much stuff happening other than the cache warming or figuring out the right context that goes into your command key prompts for example. But the idea is if you can actually spend computation in the background, then you can help the user maybe at a slightly longer time horizon than just predicting the next few lines that you&#8217;re going to make. But actually in the next 10 minutes, what are you going to make? And by doing it in background, you can spend more computation doing that. And so the idea of the Shadow Workspace that we implemented, and we use it internally for experiments is that to actually get advantage of doing stuff in the background, you want some kind of feedback signal to give back to the model because otherwise you can get higher performance by just letting the model think for longer, and so o1 is a good example of that.

> **译**：Arvid：`[01:04:58]`: 澄清一下，我们希望有大量的事情在后台发生，并且我们正在尝试各种不同的东西。目前，除了缓存预热（cache warming）或者找出适合你的 Command-K 提示词的正确上下文之外，并没有太多事情在发生。但我们的想法是，如果你实际上能够在后台消耗计算资源，那么你在帮助用户时，其时间视野就可以比仅仅预测接下来要编写的几行代码稍微长远一些。而是能够预测：在接下来的 10 分钟里，你要构建什么？通过在后台完成这件事，你可以投入更多计算资源。因此，我们实现的“影子工作空间”——我们在内部用它来进行实验——其核心思想是，为了真正从后台运行中获得优势，你需要向模型反馈某种反馈信号，否则，仅仅让模型思考更长时间就能获得更高的性能，而 o1 就是一个很好的例子。

**** `[01:06:03]`: But another way you can improve performance is by letting the model iterate and get feedback. And so one very important piece of feedback when you&#8217;re a programmer is the language server, which is this thing, it exists for most different languages, and there&#8217;s a separate language server per language. And it can tell you, &#8220;You&#8217;re using the wrong type here,&#8221; and then gives you an error, or it can allow you to go to definition and sort of understands the structure of your code. So language servers are extensions developed by&#8230; There is a TypeScript language server developed by the TypeScript people, a Rust language server developed by the Rust people, and then they all interface over the language server protocol to VS Code. So that VS Code doesn&#8217;t need to have all of the different languages built into VS Code but rather you can use the existing compiler infrastructure.

**Lex** `[01:06:52]`: For linting purposes, what-

> **译**：Lex：`[01:06:52]`: 出于代码检查（linting）的目的，什么——

**Arvid** `[01:06:52]`: It&#8217;s for linting. It&#8217;s for going to definition and for seeing the right types that you&#8217;re using.

> **译**：Arvid：`[01:06:52]`: 是为了代码检查。是为了跳转到定义（go to definition），以及查看你正在使用的正确类型。

**Lex** `[01:06:59]`: So it&#8217;s doing type checking also.

> **译**：Lex：`[01:06:59]`: 所以它也在做类型检查。

**Arvid** `[01:07:01]`: Yes, type checking and going to references. And that&#8217;s like when you&#8217;re working in a big project, you kind of need that. If you don&#8217;t have that, it&#8217;s really hard to code in a big project.

> **译**：Arvid：`[01:07:01]`: 是的，类型检查和查找引用（going to references）。当你在一个大型项目中工作时，你确实需要这个。如果你没有这个，在一个大项目中写代码真的很难。

**Lex** `[01:07:12]`: Can you say, again, how that&#8217;s being used inside Cursor, the language server protocol communication thing?

> **译**：Lex：`[01:07:12]`: 能不能再讲讲，这在 Cursor 内部是如何被使用的，那个语言服务器协议（LSP）通信的东西？

**Arvid** `[01:07:20]`: So it&#8217;s being used in Cursor to show to the programmer just like in VS Code, but then the idea is you want to show that same information to the models, the IM models, and you want to do that in a way that doesn&#8217;t affect the user because you want to do it in background. And so the idea behind the Shadow Workspace was, okay, one way we can do this is we spawn a separate window of Cursor that&#8217;s hidden, and so you can set this flag in it and like turn it&#8217;s hidden. There is a window but you don&#8217;t actually see it. And inside of this window, the AI agents can modify code however they want as long as they don&#8217;t save it because it&#8217;s still the same folder and then can get feedback from the linters and go to definition and iterate on their code.

> **译**：Arvid：`[01:07:20]`: 它在 Cursor 中的使用方式是向程序员展示，就像在 VS Code 中一样；但接下来的想法是，你希望将同样的信息展示给模型，即智能体模型（IM models），并且你希望以一种不影响用户的方式来做这件事，因为你想在后台运行。因此，“影子工作空间”背后的想法是：好吧，我们可以做到这一点的方法之一是，派生（spawn）一个隐藏的独立 Cursor 窗口，你可以在其中设置这个标志并将其设为隐藏状态。窗口是存在的，但你实际上看不到它。在这个窗口内部，AI 智能体可以随心所欲地修改代码，只要它们不保存（因为仍然是同一个文件夹），然后就可以从代码检查器（linters）那里获得反馈、跳转到定义，并在它们的代码上进行迭代。

**Lex** `[01:08:04]`: So literally run everything in the background as if&#8230; Right, maybe even run the code.

> **译**：Lex：`[01:08:04]`: 所以简直就像在后台运行所有东西……对吧，甚至可能运行代码。

**Arvid** `[01:08:10]`: So that&#8217;s the eventual version and that&#8217;s what you want. And a lot of the blog post is actually about how do you make that happen because it&#8217;s a little bit tricky. You want it to be on the user&#8217;s machine so that it exactly mirrors the user&#8217;s environment. And then on Linux, you can do this cool thing where you can actually mirror the file system and have the AI make changes to the files, and it thinks that it&#8217;s operating on the file level, but actually, that&#8217;s stored in memory and you can create this kernel-like extension to make it work. Whereas on Mac and Windows, it&#8217;s a little bit more difficult, but it&#8217;s a fun technical problem, so that&#8217;s why.

> **译**：Arvid：`[01:08:10]`: 这就是最终的版本，也是你所追求的。那篇博客文章很大程度上其实都在讨论如何让这一点成为现实，因为这有点棘手。你希望它在用户的机器上运行，以便它能精确地镜像用户的环境。而在 Linux 上，你可以做一个很酷的事情，那就是实际镜像文件系统，让 AI 对文件进行修改，它以为自己在文件级别进行操作，但实际上这些是存储在内存中的，你可以创建一个类似内核的扩展来让它工作。而在 Mac 和 Windows 上，这就稍微困难一些，但这是一个有趣的技术难题，所以这就是原因所在。

**Aman** `[01:08:57]`: One may be hacky but interesting idea that I like is holding a lock on saving. And so basically, you can then have the language model kind of hold the lock on saving to disk and then instead of you operating in the ground truth version of the files that are saved to disk, you actually are operating what was the Shadow Workspace before and these unsaved things that only exist in memory that you still get linter errors for, and you can code in. And then when you try to maybe run code, it&#8217;s just like there&#8217;s a small warning that there&#8217;s a lock, and then you kind of will take back the lock from the language server if you&#8217;re trying to do things concurrently or from the Shadow Workspace if you&#8217;re trying to do things concurrently.

> **译**：Aman：`[01:08:57]`: 我挺喜欢的一个想法虽然可能有点取巧（hacky），但很有趣，那就是对保存操作加锁（holding a lock on saving）。基本上，你可以让语言模型对写入磁盘的保存操作持有锁，然后，你操作的不再是保存到磁盘上的真实文件版本，而是之前作为“影子工作空间”的版本，以及这些仅存在于内存中的未保存内容，你仍然可以从中获得代码检查（linter）错误，并且可以进行编码。然后，当你试图运行代码时，只会弹出一个关于存在锁的小警告，如果你尝试并发执行某些操作，就会从语言服务器或从影子工作空间那里收回这个锁。

## Debugging

**Lex** `[01:09:31]`: That&#8217;s such an exciting future by the way. It&#8217;s a bit of a tangent, but to allow a model to change files, it&#8217;s scary for people but it&#8217;s really cool, to be able to just let the agent do a set of tasks and you come back the next day and kind of observe like it&#8217;s a colleague or something like that.

> **译**：Lex：`[01:09:31]`: 顺便说一句，这是一个多么令人兴奋的未来。这有点扯远了，但允许模型修改文件对人们来说虽然有点吓人，但真的很酷——只需让智能体执行一组任务，然后你第二天回来观察它，就像对待一个同事或者诸如此类的一样。

**Aman** `[01:09:52]`: And I think there may be different versions of runability where, for the simple things where you&#8217;re doing things in the span of a few minutes on behalf of the user as they&#8217;re programming, it makes sense to make something work locally in their machine. I think for the more aggressive things where you&#8217;re making larger changes that take longer periods of time, you&#8217;ll probably want to do this in some sandbox remote environment and that&#8217;s another incredibly tricky problem of how do you exactly reproduce or mostly reproduce to the point of it being effectively equivalent for running code the user&#8217;s environment with this remote sandbox.

> **译**：Aman：我觉得可运行性可能会有不同的版本：对于那些简单的、用户在编程时顺手在几分钟内完成的事情，让代码在用户的本地机器上运行是合理的；而对于那些更激进、需要更长时间进行更大规模修改的复杂任务，你可能希望在一个远程沙盒环境中完成。这又是另一个极其棘手的问题：如何精确地、或者说最大程度地复制（以至于在实际运行代码时能达到等效效果）用户的本地环境，并与这个远程沙盒完美适配。

**Sualeh** `[01:10:27]`: I&#8217;m curious what kind of agents you want for coding? Do you want them to find bugs? Do you want them to implement new features? What agents do you want?

> **译**：Sualeh：我很想知道你们希望编程智能体具备什么样的能力？是希望它们寻找漏洞？还是实现新功能？你们究竟想要什么样的智能体？

**Lex** `[01:10:36]`: So by the way, when I think about agents, I don&#8217;t think just about coding. I think so for this particular podcast, there&#8217;s video editing and a lot of&#8230; If you look in Adobe, a lot&#8230; There&#8217;s code behind. It&#8217;s very poorly documented code, but you can interact with Premiere, for example, using code, and basically all the uploading, everything I do on YouTube, everything as you could probably imagine, I do all of that through code and including translation and overdubbing, all of this. So I envision all of those kinds of tasks. So automating many of the tasks that don&#8217;t have to do directly with the editing, so that. Okay, that&#8217;s what I was thinking about. But in terms of coding, I would be fundamentally thinking about bug finding, many levels of kind of bug finding and also bug finding like logical bugs, not logical like spiritual bugs or something. Ones like big directions of implementation, that kind of stuff.

> **译**：Lex：顺便说一下，当我在思考智能体时，我并不仅限于编程。比如对这个特定的播客来说，还有视频剪辑以及很多……如果你看看 Adobe 软件，里面有很多……背后其实都是代码。虽然这些代码文档非常不全，但你可以通过代码与 Premiere 进行交互。基本上，我上传的所有内容、我在 YouTube 上做的所有事情，正如你所想象的，全部都是通过代码完成的，包括翻译和配音等等。所以我设想的是所有这类任务——自动化许多与剪辑本身不直接相关的任务。这就是我的想法。但就编程而言，我根本上考虑的是寻找漏洞：多个层面的漏洞查找，而且是逻辑上的漏洞，不是那种虚无缥缈的精神层面的漏洞，而是指实现大方向上的那种漏洞。

**Sualeh** `[01:11:38]`: Magical [inaudible 01:11:39] and bug finding.

> **译**：Sualeh：神奇的（听不清 01:11:39）与漏洞查找。

**Aman** `[01:11:40]`: Yeah. I mean, it&#8217;s really interesting that these models are so bad at bug finding when just naively prompted to find a bug. They&#8217;re incredibly poorly calibrated.

> **译**：Aman：是的。我的意思是，真有意思，当只是被直白地提示去寻找漏洞时，这些模型表现得如此糟糕，它们的校准极其糟糕。

**Arvid** `[01:11:51]`: Even the smartest models.

> **译**：Arvid：即便是最聪明的模型也是如此。

**Aman** `[01:11:52]`: Exactly, even o1.

> **译**：Aman：没错，甚至是 o1。

**Lex** `[01:11:53]`: How do you explain that? Is there a good intuition?

> **译**：Lex：你怎么解释这一点？有什么好的直觉理解吗？

**Aman** `[01:11:58]`: I think these models are really strong reflection of the pre-training distribution, and I do think they generalize as the loss gets lower and lower, but I don&#8217;t think the loss and the scale is quite&#8230; The loss is low enough such that they&#8217;re really fully generalizing on code. The things that we use these things for, the frontier models that they&#8217;re quite good at, are really code generation and question answering. And these things exist in massive quantities in pre-training with all of the code in GitHub on the scale of many, many trillions of tokens and questions and answers on things like stack overflow and maybe GitHub issues.

> **译**：Aman：我认为这些模型在很大程度上反映了预训练分布，而且随着损失（loss）越来越低，它们确实在泛化，但我认为损失和规模还远未达到……损失降得还不够低，以至于它们能在代码上实现完全泛化。我们使用这些前沿模型的场景，以及它们真正擅长的领域，其实是代码生成和问答。这些内容在预训练中占了极大的比例，包含了 GitHub 上数以万亿计的各种代码，以及 Stack Overflow 和 GitHub issues 等平台上的问答。

**** `[01:12:39]`: And so when you try to push one of these things that really don&#8217;t exist very much online, like for example, the Cursor Tab objective of predicting the next edit given the edits done so far, the brittleness kind of shows. And then bug detection is another great example, where there aren&#8217;t really that many examples of actually detecting real bugs and then proposing fixes and the models just kind of really struggle at it. But I think it&#8217;s a question of transferring the model in the same way that you get this fantastic transfer from pre-trained models just on code in general to the Cursor Tab objective. You&#8217;ll see a very, very similar thing with generalized models that are really good at code to bug detection. It just takes a little bit of kind nudging in that direction.

**Sualeh** `[01:13:25]`: Look to be clear, I think they sort of understand code really well. While they&#8217;re being pre-trained, the representation that&#8217;s being built up almost certainly like somewhere in the stream, the model knows that maybe there&#8217;s something sketchy going on. It sort of has some sketchiness but actually eliciting the sketchiness to actually&#8230; Part of it is that humans are really calibrated on which bugs are really important. It&#8217;s not just actually saying there&#8217;s something sketchy. It&#8217;s like it&#8217;s this sketchy trivial, it&#8217;s this sketchy like you&#8217;re going to take the server down.

> **译**：Sualeh：听着，说实话，我觉得它们对代码的理解其实相当深入。在它们被预训练的过程中，所建立的表征几乎可以肯定——在数据流的某个地方——模型知道可能有些代码存在问题。它能感知到某种可疑之处，但要真正把这种可疑之处诱导并表达出来……部分原因在于，人类对哪些漏洞真正重要有着高度的校准。这不仅仅是指出“这里有点可疑”，而是“这种可疑是微不足道的”，还是“这种可疑会导致服务器直接宕机”的区别。

**** `[01:14:04]`: Part of it is maybe the cultural knowledge of why is a staff engineer is good because they know that three years ago someone wrote a really sketchy piece of code that took the server down and as opposed to maybe you just&#8230; This thing is an experiment. So a few bugs are fine, you&#8217;re just trying to experiment and get the feel of the thing. And so if the model gets really annoying when you&#8217;re writing an experiment, that&#8217;s really bad, but if you&#8217;re writing something for super production, you&#8217;re writing a database. You&#8217;re writing code in Postgres or Linux or whatever. You&#8217;re Linus Torvalds. It&#8217;s sort of unacceptable to have even an edge case and just having the calibration of how paranoid is the user and like-

**Aman** `[01:14:51]`: But even then if you&#8217;re putting in a maximum paranoia, it still just doesn&#8217;t quite get it.

> **译**：Aman：但即便你开启了最高级别的“被害妄想”模式，它还是无法完全理解。

**Sualeh** `[01:14:57]`: Yeah, yeah. Yeah.

> **译**：Sualeh：对，对，对。

## Dangerous code

**Lex** `[01:14:58]`: I mean, but this is hard for humans too to understand which line of code is important, which is not. I think one of your principles on a website says if a code can do a lot of damage, one should add a comment that say, &#8220;This line of code is dangerous.&#8221;

> **译**：Lex：我的意思是，这对人类来说也很难理解究竟哪一行代码重要、哪一行不重要。我想你们网站上的一个原则是：如果某段代码可能会造成重大破坏，就应该添加一条注释，写着“这行代码很危险”。

**Arvid** `[01:15:17]`: And all caps, repeated 10 times.

> **译**：Arvid：而且要全部大写，重复 10 遍。

**Lex** `[01:15:20]`: No, you say for every single line of code inside the function you have to&#8230; And that&#8217;s quite profound, that says something about human beings because the engineers move on, even the same person might just forget how it can sink the Titanic a single function. You might not intuit that quite clearly by looking at the single piece of code.

> **译**：Lex：不，你们说的是函数内部的每一行代码都必须……这相当深刻，这说明了人类的一些本质，因为工程师会离职，甚至连同一个人也可能会忘记单个函数是如何能像泰坦尼克号一样沉掉整个系统的。光看那段单独的代码，你可能无法那么直观地察觉到。

**Arvid** `[01:15:42]`: Yeah. And I think that one is partially also for today&#8217;s AI models where if you actually write dangerous, dangerous, dangerous in every single line, the models will pay more attention to that and will be more likely to find bugs in that region.

> **译**：Arvid：是的。而且我认为这一招对当今的 AI 模型也同样部分适用：如果你在每一行都写上“危险、危险、危险”，模型就会对这些地方给予更多关注，从而更有可能在那个区域发现漏洞。

**Lex** `[01:16:00]`: That&#8217;s actually just straight up a really good practice of labeling code of how much damages can do.

> **译**：Lex：这实际上真是一个给代码打标签以标明其潜在破坏力的大好实践。

**Arvid** `[01:16:08]`: Yeah. I mean, it&#8217;s controversial. Some people think it&#8217;s ugly. Sualeh does not like it.

> **译**：Arvid：对。不过这其实很有争议，有些人觉得这样很难看，Sualeh 就很不习惯。

**Sualeh** `[01:16:14]`: Well, I think it&#8217;s&#8230; In fact, I actually think this is one of the things I learned from Arvid is sort of aesthetically I don&#8217;t like it, but I think there&#8217;s certainly something where it&#8217;s useful for the models and humans just forget a lot, and it&#8217;s really easy to make a small mistake and cause&#8230; Just bring down the server. Of course, we test a lot and whatever, but there&#8217;s always these things that you have to be very careful.

> **译**：Sualeh：嗯，我觉得这……事实上，我甚至觉得这是我从 Arvid 那里学到的东西之一：从审美上讲我不太喜欢它，但毫无疑问，它对模型很有用，而且人太容易健忘，很容易因为一个小失误就导致——直接让服务器宕机。当然，我们进行了大量的测试等等，但总有一些情况需要你万分小心。

**Aman** `[01:16:42]`: Yeah, like with just normal docstrings, I think people will often just skim it when making a change and think, &#8220;Oh, I know how to do this,&#8221; and you really need to point it out to them so that doesn&#8217;t slip through.

> **译**：Aman：是的，就像普通的文档字符串（docstrings）一样，人们在做修改时往往只是粗略扫一眼，然后心想：“哦，我知道该怎么改”，而你真的需要明确指出来，才不至于让错误漏网。

**Lex** `[01:16:55]`: Yeah. You have to be reminded that you could do a lot of damage that&#8217;s like we don&#8217;t really think about that. You think about, &#8220;Okay, how do I figure out how this works so I can improve it?&#8221; You don&#8217;t think about the other direction that it could-

> **译**：Lex：对。你必须时刻被提醒，你可能会造成巨大的破坏——我们平时根本不会往这方面想。你脑子里想的是：“好吧，我该怎么弄懂它是怎么运作的好来进行改进？”你根本不会去想另一个方向，也就是它可能会——

**Arvid** `[01:17:09]`: Until we have formal verification for everything, then you can do whatever you want and you know for certain that you have not introduced a bug if the proof pass.

> **译**：Arvid：除非我们对所有东西都实现了形式化验证（formal verification），到了那个时候，你想怎么写就怎么写，只要证明（proof）通过了，你就能百分之百确定自己没有引入漏洞。

**Aman** `[01:17:18]`: Well, concretely, what do you think that future would look like?

> **译**：Aman：那么具体来说，你认为那样的未来会是什么样的？

**Arvid** `[01:17:22]`: I think people will just not write to tests anymore, and the model will suggest&#8230; You write a function, the model will suggest a spec, and you review the spec. And in the meantime, smart reasoning model computes a proof that the implementation follows the spec, and I think that happens for most functions.

> **译**：Arvid：我觉得人们将不再编写测试，模型会给出建议——你写一个函数，模型会建议一个规范（spec），然后你来审查这个规范。与此同时，聪明的推理模型会计算出一个证明，证明该实现符合该规范。我认为大部分函数都会走这条路。

**Michael** `[01:17:44]`: Do you think this gets at a little bit some of the stuff you were talking about earlier with the difficulty of specifying intent for what you want with software, where sometimes it might be because the intent is really hard to specify, it&#8217;s also then going to be really hard to prove that it&#8217;s actually matching whatever your intent is?

> **译**：Michael：你觉得这是否触及了你之前谈到的一些问题，即用软件表达你的意图有多难？有时候，正因为意图本身极难精准指定，所以要想证明它确实符合你的意图，就会变得极其困难？

**Arvid** `[01:17:58]`: You think that spec is hard to generate?

> **译**：Arvid：你觉得规范很难生成吗？

**Michael** `[01:18:01]`: Yeah, or just for a given spec, maybe you can&#8230; I think there is a question of, can you actually do the formal verification? Is that possible? I think that there&#8217;s more to dig into there, but then also-

> **译**：Michael：是的，或者说对于给定的规范，也许你可以……我觉得这里面还有一个问题：你真的能做到形式化验证吗？这可能吗？我觉得这其中还有更多值得深究的东西，而且同时——

**Arvid** `[01:18:15]`: Even if you have the spec?

> **译**：Arvid：即使你已经有了规范？

**Sualeh** `[01:18:16]`: If you have the spec-

> **译**：Sualeh：如果你有了规范——

**Michael** `[01:18:19]`: Even if you have the spec, is the spec written in natural language? Or is it-

> **译**：Michael：即使你有了规范，规范是用自然语言写的吗？还是说——

**Arvid** `[01:18:21]`: No, [inaudible 01:18:21] the spec would be formal.

> **译**：Arvid：不，规范将是形式化的。

**Aman** `[01:18:24]`: But how easier would that be [inaudible 01:18:26]?

> **译**：Aman：但这会有多简单呢？

**Michael** `[01:18:27]`: Okay. So then I think that you care about things that are not going to be easily well specified in the spec language.

> **译**：Michael：好吧。那我认为你会关心那些无法在规范语言中很好地明确指定的方面。

**Arvid** `[01:18:30]`: I see, I see.

> **译**：Arvid：原来如此，我明白了。

**Michael** `[01:18:31]`: Would be maybe an argument against formal verification is all you need.

> **译**：Michael：这或许可以作为一个反对“形式化验证就是你所需的全部”的论点。

**Aman** `[01:18:36]`: The worry is there&#8217;s this massive document-

> **译**：Aman：令人担忧的是，这会是一份庞大的文档——

**Michael** `[01:18:39]`: [inaudible 01:18:39] replacing something like unit tests, sure.

> **译**：Michael：用来替代像单元测试之类的事情，当然。

**Arvid** `[01:18:41]`: Yeah, yeah. I think you can probably also evolve the spec languages to capture some of the things that they don&#8217;t really capture right now. I don&#8217;t know. I think it&#8217;s very exciting.

> **译**：Arvid：对，对。我想你可能还可以发展规范语言，以捕捉一些它们目前无法真正捕捉的东西。我不知道。我觉得这非常令人兴奋。

**Lex** `[01:18:54]`: And you&#8217;re speaking not just about single functions, you&#8217;re speaking about entire code bases.

> **译**：Lex:：而且你们谈论的不仅仅是单个函数，你们谈论的是整个代码库。

**Arvid** `[01:19:00]`: I think entire code bases is harder, but that is what I would love to have and I think it should be possible. And because you can even&#8230; There&#8217;s a lot of work recently where you can prove formally verified down to the hardware, so through the&#8230; You formally verify the C code and then you formally verify through the GCC compiler and then through the Verilog down to the hardware. And that&#8217;s incredibly big system, but it actually works. And I think big code bases are sort of similar in that and they&#8217;re like multi-layered system. And if you can decompose it and formally verify each part, then I think it should be possible. I think this specification problem is a real problem, but&#8230;

> **译**：Arvid：我觉得整个代码库更难，但这正是我所期望的，而且我认为这应该是可能的。因为你甚至可以……最近有很多工作，你可以证明形式化验证一直延伸到硬件，也就是通过……你对C代码进行形式化验证，然后通过GCC编译器进行形式化验证，接着通过Verilog一直延伸到硬件。这是一个极其庞大的系统，但它确实可行。我认为大型代码库在某种程度上与之类似，它们就像是多层系统。如果你能将每个部分进行分解并进行形式化验证，那么我认为这应该是可能的。我认为这个规范问题是一个真正的问题，但是……

**Aman** `[01:19:39]`: How do you handle side effects or how do you handle, I guess, external dependencies like calling the Stripe API?

> **译**：Aman：你们如何处理副作用，或者说，你们如何处理像调用 Stripe API 这样的外部依赖？

**Sualeh** `[01:19:46]`: Maybe Stripe would write a spec for their API.

> **译**：Sualeh：也许 Stripe 会为他们的 API 编写一个规范。

**Aman** `[01:19:49]`: But you can&#8217;t do this for everything. Can you do this for everything you use? How do you do it for&#8230; If there&#8217;s a language&#8230; Maybe people will use language models as primitives in the programs they write, and there&#8217;s a dependence on it and how do you now include that?

> **译**：Aman：但你不可能对所有事情都这样做。你能为你使用的所有东西都这样做吗？如果有一种语言……也许人们会在他们编写的程序中将语言模型作为基本组件，并且存在对它的依赖，你现在该如何将这一点包含进来？

**Arvid** `[01:20:02]`: I think you might be able to prove that still.

> **译**：Arvid：我想你可能依然能够证明这一点。

**Aman** `[01:20:05]`: Prove what about language models?

> **译**：Aman：证明关于语言模型的什么？

**Arvid** `[01:20:07]`: I think it feels possible that you could actually prove that a language model is aligned for example, or you can prove that it actually gives the right answer.

> **译**：Arvid：我觉得完全有可能证明一个语言模型是经过对齐的，或者你可以证明它确实给出了正确的答案。

**Sualeh** `[01:20:20]`: That&#8217;s the dream.

> **译**：Sualeh：那真是梦想。

**Lex** `[01:20:21]`: Yeah, that is&#8230; I mean, if it&#8217;s possible. That&#8217;s your I have a dream speech. If it&#8217;s possible, that will certainly help with making sure your code doesn&#8217;t have bugs and making sure AI doesn&#8217;t destroy all human civilization. So the full spectrum of AI safety to just bug finding. So you said the models struggle with bug finding. What&#8217;s the hope?

> **译**：Lex:：对，那是……我是说，如果这是真的。这就是你的“我有一个梦想”演讲。如果这是可能的，那肯定有助于确保你的代码没有漏洞，并确保人工智能不会摧毁全人类文明。所以这涵盖了从人工智能安全到单纯查找漏洞的整个范畴。那么你们说模型在查找漏洞方面遇到了困难，希望在哪里？

**Sualeh** `[01:20:44]`: My hope initially is, and I can let Michael chime in too, but it was like it should first help with the stupid bugs. It should query quickly, catch the stupid bugs off by one error is like&#8230; Sometimes you write something in a comment and do the other way. It&#8217;s very common. I do this. I write less than in a comment and I maybe write the greater than or something like that. And the model is like, &#8220;Yeah, you looks sketchy. You sure you want to do that?&#8221; But eventually, it should be able to catch harder bugs too.

> **译**：Sualeh：我最初的希望是——我也让 Michael 补充——它应该首先帮助解决那些愚蠢的漏洞。它应该能够快速查询，抓住那些低级错误，比如差一错误（off-by-one error）……有时你在注释里写了某种东西，代码里却做了相反的事情。这非常常见。我也会这样。我可能在注释里写了小于号，然后写成了大于号之类的情况。而模型就会说：“嘿，你这看起来有点可疑。你确定要这么做吗？”但最终，它也应该能够捕获更难的漏洞。

**Michael** `[01:21:16]`: Yeah. And I think that it&#8217;s also important to note that this is&#8230; Having good bug, finding models feels necessary to get to the highest reaches of having AI do more and more programming for you, where you&#8217;re going to&#8230; If AI is building more and more of the system for you, you need to not just generate but also verify. And without that, some of the problems that we&#8217;ve talked about before with programming, with these models will just become untenable. So it&#8217;s not just for humans like you write a bug, I write a bug, find the bug for me, but it&#8217;s also being able to verify the AI&#8217;s code and check it is really important.

> **译**：Michael：对。而且我认为同样重要的是，这一点……拥有出强的漏洞查找模型，似乎是让人工智能为你编写越来越多的程序这一最高境界所必需的，在那种情况下，你将要……如果人工智能在为你构建越来越多的系统，你不仅需要生成，还需要验证。如果没有这一点，我们之前谈到的编程中与这些模型相关的一些问题将变得难以为继。所以这不仅是为了人类——你写了一个漏洞，我写了一个漏洞，帮我找出来——而且能够验证人工智能的代码并进行检查也非常重要。

**Arvid** `[01:21:52]`: Yeah. And then how do you actually do this? We have had a lot of contentious dinner discussions of how do you actually train a bug model, but one very popular idea is it&#8217;s kind of potentially easy to introduce a bug than actually finding the bug. And so you can train a model to introduce bugs in existing code and then you can train a reverse bug model then that can find bugs using this synthetic data. So that&#8217;s one example, but there are lots of ideas for how to [inaudible 01:22:22].

> **译**：Arvid：对。那么到底该怎么做呢？我们曾就如何训练一个漏洞模型进行过很多针锋相对的晚餐讨论，但一个非常流行的观点是：引入一个漏洞可能比实际找到这个漏洞要容易一些。因此，你可以训练一个模型在现有代码中引入漏洞，然后你可以训练一个逆向的漏洞模型，利用这些合成数据来寻找漏洞。这只是一个例子，但关于如何……有很多想法。

**Michael** `[01:22:23]`: You can also do a bunch of work not even at the model level of taking the biggest models and then maybe giving them access to a lot of information that&#8217;s not just the code. It&#8217;s kind of a hard problem to stare at a file and be like, &#8220;Where&#8217;s the bug?&#8221; And that&#8217;s hard for humans often, right? And so often you have to run the code and being able to see things like traces and step through a debugger, there&#8217;s another whole other direction where it tends toward that.

> **译**：Michael：你还可以做很多工作，甚至不需要在模型层面去拿最大的模型，然后或许给它们提供大量不仅仅是代码的信息。盯着一个文件然后问“漏洞在哪里？”本身就是一个难题，对人类来说往往也很难，对吧？所以你经常需要运行代码，并且能够看到诸如跟踪信息（traces）以及通过调试器单步执行之类的事情，这是另一个朝此方向发展的全新方向。

**** `[01:22:46]`: It could also be that there are two different product form factors here. It could be that you have a really specialty model that&#8217;s quite fast that&#8217;s running in the background and trying to spot bugs. And it might be that sometimes sort of to Arvid&#8217;s earlier example about some nefarious input box bug. It might be that sometimes you want to like&#8230; You know there&#8217;s a bug, you&#8217;re not just checking hypothesis free, you&#8217;re like, &#8220;This is a problem, I really want to solve it,&#8221; and you zap that with tons and tons and tons of compute, and you&#8217;re willing to put in $50 to solve that bug or something even more.

**Lex** `[01:23:12]`: Have you thought about integrating money into this whole thing? I would pay probably a large amount of money if you found a bug or even generated code that I really appreciated. I had a moment a few days ago when I started using Cursor where it generated perfect three functions for interacting with the YouTube API to update captions for localization in different languages. The API documentation is not very good and the code across, if I&#8230; I googled it for a while. I couldn&#8217;t find exactly, there&#8217;s a lot of confusing information, and Cursor generated perfectly.

> **译**：Lex:：你们有没有考虑过将金钱融入到整个机制中？如果你找到了一个漏洞，或者甚至生成了我非常欣赏的代码，我可能会支付相当大的一笔钱。几天前我开始使用 Cursor 时就有了这样一个时刻，它生成了三个完美的函数，用于与 YouTube API 进行交互，以更新不同语言的本地化字幕。API 文档不是很好，而且代码跨越了……我谷歌了好一会儿。我找不到确切的内容，有太多混乱的信息，而 Cursor 完美地生成了代码。

**** `[01:23:53]`: I just sit back, I read the code, I was like, &#8220;This is correct. I tested it, it&#8217;s correct.&#8221; I was like, &#8220;I want to tip.&#8221; I want a button that goes, &#8220;Here&#8217;s $5.&#8221; One that&#8217;s really good just to support the company and support what the interface is. And the other is that probably sends a strong signal like good job. So there&#8217;s this much stronger signal than just accepting the code. You just actually send a strong good job. That and for bug finding, obviously, there&#8217;s a lot of people that would pay a huge amount of money for a bug bounty thing, right? You guys think about that?

**Arvid** `[01:24:33]`: Yeah, it&#8217;s a controversial idea inside the company. I think it sort of depends on how much you believe in humanity almost. I think it would be really cool if you spend nothing to try to find a bug. And if it doesn&#8217;t find a bug, you spend $0. And then if it does find a bug and you click accept, then it also shows in parentheses like $1. And so you spend $1 to accept the bug. And then of course, there&#8217;s a worry like okay, &#8220;We spent a lot of computation, maybe people will just copy paste.&#8221; I think that&#8217;s a worry. Then there is also the worry that introducing money into the product makes it&#8230; It doesn&#8217;t feel as fun anymore. You have to think about money. And all you want to think about is the code, and so maybe it actually makes more sense to separate it out, and you pay some fee every month, and then you get all of these things for free.

> **译**：Arvid：对，这是公司内部一个颇具争议的想法。我认为这在很大程度上取决于你对人性的信念。如果你花零元去尝试寻找漏洞，而如果没有找到漏洞，你花的钱就是0美元；而如果它确实找到了漏洞，并且你点击了接受，它同时在括号里显示类似“1美元”的字样，也就是说你花1美元来接受这个漏洞，我觉得这会非常酷。当然，也有人担心，比如说：“我们消耗了大量算力，也许人们就会盲目复制粘贴。”我认为这是一个担忧。另一个担忧是，在产品中引入金钱会让它……感觉不再那么有趣了。你必须去考虑钱的问题。而你唯一想考虑的是代码，所以或许把它们分开更有意义：你每个月支付一定的费用，然后就能免费获得所有这些功能。

**Lex** `[01:25:29]`: But there could be a tipping component which is not like it cost this-

> **译**：Lex:：但也可以有一个打赏组件，它不是那种“这需要花这么多钱”的形式——

**Arvid** `[01:25:32]`: Yes, but it still has that dollar symbol. I think it&#8217;s fine, but I also see the point where maybe you don&#8217;t want to introduce it.

> **译**：Arvid：是的，但它依然带着美元符号。我觉得这没问题，但我也能理解为什么有时候你可能不想引入它。

**Aman** `[01:25:40]`: Yeah, I was going to say the moment that feels like people do this is when they share it. When they have this fantastic example, they just share it with their friends.

> **译**：Aman：对，我本来想说，人们真这么做的时候往往是在分享它。当他们有这样一个绝佳的例子时，他们就会直接分享给朋友。

**Michael** `[01:25:46]`: There is also a potential world where there&#8217;s a technical solution to this like honor system problem too, where if we can get to a place where we understand the output of the system more, I mean, to the stuff we were talking about with error checking with the LSP and then also running the code. But if you could get to a place where you could actually somehow verify, &#8220;Oh, I have fixed the bug,&#8221; maybe then the bounty system doesn&#8217;t need to rely on the honor system too.

> **译**：Michael：还有一个潜在的世界，就是这个问题也有类似荣誉准则的技术解决方案，如果能做到让我们更好地理解系统的输出，我是说，就像我们之前讨论的，通过LSP进行错误检查以及运行代码。但如果你能真正以某种方式验证“哦，我修复了这个Bug”，也许悬赏系统就不那么需要依赖荣誉准则了。

## Branching file systems

**Lex** `[01:26:09]`: How much interaction is there between the terminal and the code? How much information is gained from if you run the code in the terminal? Can you do a loop where it runs the code and suggests how to change the code? If the code and runtime gets an error? Is right now there&#8217;s separate worlds completely? I know you can do control K inside the terminal to help you write the code.

> **译**：Lex：终端和代码之间的交互有多少？从在终端中运行代码获取了多少信息？你能做一个循环，让它运行代码并建议如何修改代码吗？如果代码和运行时报错的话？现在它们是完全隔离的两个世界吗？我知道你可以在终端里按Ctrl+K来帮你写代码。

**Aman** `[01:26:35]`: You can use terminal context as well inside of check command K kind of everything. We don&#8217;t have the looping part yet, so we suspect something like this could make a lot of sense. There&#8217;s a question of whether it happens in the foreground too or if it happens in the background like what we&#8217;ve been discussing.

> **译**：Aman：你也可以在Command K等各种功能中使用终端上下文。我们现在还没有加入循环的部分，但我们推测类似这样的功能会非常合理。问题在于它是应该在前景运行，还是像我们之前讨论的那样在背景运行。

**Lex** `[01:26:52]`: Sure. The background&#8217;s pretty cool. I could be running the code in different ways. Plus there&#8217;s a database side to this, which how do you protect it from not modifying the database, but okay.

> **译**：Lex：当然。背景运行挺酷的。我可以以不同的方式运行代码。另外这还涉及到数据库方面的问题，比如你如何保护它不被修改数据库，不过好吧。

**Sualeh** `[01:27:03]`: I mean, there&#8217;s certainly cool solutions there. There&#8217;s this new API that is being developed for&#8230; It&#8217;s not in AWS, but it certainly&#8230; I think it&#8217;s in PlanetScale. I don&#8217;t know if PlanetScale was the first one to you add it. It&#8217;s this ability sort of add branches to a database, which is like if you&#8217;re working on a feature and you want to test against the broad database, but you don&#8217;t actually want to test against the broad database, you could sort of add a branch to the database. And the way they do that is they add a branch to the write-ahead log. And there&#8217;s obviously a lot of technical complexity in doing it correctly. I guess database companies need new things to do. They have good databases now. And I think turbopuffer, which is one of the databases we use, is going to add maybe branching to the write-ahead log. So maybe the AI agents will use branching, they&#8217;ll test against some branch, and it&#8217;s sort of going to be a requirement for the database to support branching or something.

> **译**：Sualeh：我的意思是，那里面确实有一些很酷的解决方案。现在正在开发一种用于……它不在AWS里，但它确实……我想是在PlanetScale里。我不知道PlanetScale是不是第一个添加这个功能的。这就是给数据库添加分支的能力，也就是说如果你在开发一个功能，你想针对宽泛的数据库进行测试，但你又不想实际去碰那个宽泛的数据库，你就可以给数据库加一个分支。他们实现这一点的方式是通过向预写日志（write-ahead log）添加一个分支。要正确实现这一点显然有很多技术复杂性。我想数据库公司需要一些新事情做了。他们现在已经有很好的数据库了。而且我认为turbopuffer（我们使用的数据库之一）也准备给预写日志添加分支功能。所以也许AI Agent会使用分支，它们会针对某个分支进行测试，这可能会成为数据库需要支持分支的要求之类的。

**Aman** `[01:28:10]`: It would be really interesting if you could branch a file system, right?

> **译**：Aman：如果你能给文件系统分叉（branch），那将非常有趣，对吧？

**Sualeh** `[01:28:13]`: Yeah. I feel like everything needs branching. It&#8217;s like-

> **译**：Sualeh：对。我觉得什么东西都需要分叉。就像——

**Aman** `[01:28:13]`: Yeah.

**Lex** `[01:28:17]`: Yeah. The problem with the multiverse, right? If you branch on everything that&#8217;s like a lot.

> **译**：Lex：对。多重宇宙的问题，对吧？如果你对所有东西都分叉，那数量就太大了。

**Sualeh** `[01:28:24]`: There&#8217;s obviously these super clever algorithms to make sure that you don&#8217;t actually use a lot of space or CPU or whatever.

> **译**：Sualeh：显然有一些超级聪明的算法，可以确保你实际上不会消耗大量的空间或CPU之类的资源。

**Lex** `[01:28:32]`: Okay. This is a good place to ask about infrastructure. So you guys mostly use AWS, what are some interesting details? What are some interesting challenges? Why&#8217;d you choose AWS? Why is AWS still winning? Hashtag.

> **译**：Lex：好的。这是询问基础设施的好时机。所以你们主要使用AWS，有哪些有趣的细节？有哪些有趣的挑战？你们为什么选择AWS？为什么AWS现在依然在赢？话题标签（Hashtag）。

**Arvid** `[01:28:45]`: AWS is just really, really good. It is really good. Whenever you use an AWS product, you just know that it&#8217;s going to work. It might be absolute hell to go through the steps to set it up.

> **译**：Arvid：AWS就是真的非常非常棒。它是真的很棒。每当你使用AWS的产品时，你就是知道它会正常工作。虽然完成设置步骤的过程可能宛如人间地狱。

**Lex** `[01:29:02]`: Why is the interface so horrible?

> **译**：Lex：为什么界面这么难用？

**Sualeh** `[01:29:04]`: Because it&#8217;s-

> **译**：Sualeh：因为它是——

**Arvid** `[01:29:05]`: It&#8217;s just so good. It doesn&#8217;t need to-

> **译**：Arvid：它就是太棒了。它不需要——

**Lex** `[01:29:06]`: It&#8217;s the nature of winning.

> **译**：Lex：这就是胜利者的天性。

**Sualeh** `[01:29:09]`: I think it&#8217;s exactly. It&#8217;s just nature they&#8217;re winning.

> **译**：Sualeh：我想就是这样。这就是他们获胜的天性。

**Arvid** `[01:29:11]`: Yeah, yeah. But AWS we can always trust, it will always work. And if there is a problem, it&#8217;s probably your problem. Yeah.

> **译**：Arvid：对，对。但AWS我们可以永远信任，它总是能正常工作。如果出了问题，那大概率是你的问题。对。

## Scaling challenges

<figure>
  <img src="assets/studio-2.jpg" alt="Lex Fridman Podcast #447 · 深度对谈演播室实景（Michael Truell / Sualeh Asif / Arvid Lunnemark）">
  <figcaption>现场实景：<strong>Lex Fridman Podcast #447 · 深度对谈演播室实景（Michael Truell / Sualeh Asif / Arvid Lunnemark）</strong></figcaption>
</figure>

**Lex** `[01:29:20]`: Okay. Is there some interesting challenges to&#8230; You guys are pretty new startup to scaling, to so many people and-

> **译**：Lex：好的。对于你们这样一个相当年轻的初创公司来说，在扩展到如此多的用户以及……方面，有没有什么有趣的挑战？

**Michael** `[01:29:29]`: Yeah, I think that it has been an interesting journey adding each extra zero to the request per second. You run into all of these with the general components you&#8217;re using for caching and databases, run into issues as you make things bigger and bigger, and now we&#8217;re at the scale where we get into overflows on our tables and things like that. And then also there have been some custom systems that we&#8217;ve built. For instance, our retrieval system for computing, a semantic index of your code base and answering questions about a code base that have, continually, I feel like been one of the trickier things to scale.

> **译**：Michael：对，我觉得给每秒请求数（RPS）后面每多加一个零都是一段有趣的旅程。当你使用缓存和数据库的通用组件时，随着规模越来越大，你会遇到各种各样的问题，现在我们的规模已经大到表溢出之类的事情了。此外，我们还构建了一些定制系统。例如，用于计算代码库语义索引并回答关于代码库问题的检索系统，我感觉它一直是最难扩展的东西之一。

**Michael** `[01:30:00]`: &#8230; that have continually, I feel like, been one of the trickier things to scale.

> **译**：Michael：……我感觉它一直是最难扩展的东西之一。

**Sualeh** `[01:30:04]`: I have a few friends who are super senior engineers and one of their lines is, it&#8217;s very hard to predict where systems will break when you scale them. You can try to predict in advance, but there&#8217;s always something weird that&#8217;s going to happen when you add these extras here. You thought through everything, which you didn&#8217;t actually think through everything. But I think for that particular system, we&#8217;ve&#8230; So for concrete details, the thing we do is obviously we upload when&#8230; We chunk up all of your code, and then we send up the code for embedding and we embed the code. And then we store the embeddings in a database, but we don&#8217;t actually store any of the code. And then there&#8217;s reasons around making sure that we don&#8217;t introduce client bugs because we&#8217;re very, very paranoid about client bugs. We store much of the details on the server. Everything is encrypted.

> **译**：Sualeh：我有几个超级资深的工程师朋友，他们的一句名言是：当系统规模扩大时，你很难预测系统会在哪里崩溃。你可以提前尝试预测，但当你加上这些额外的零时，总会有一些奇怪的事情发生。你以为你想到了所有事情，但实际上你并没有考虑到所有事情。不过我认为对于那个特定的系统，我们已经——所以具体细节上，我们做的事情显然是，当……我们将你所有的代码分块（chunk up），然后上传代码进行嵌入（embedding），接着把嵌入向量存储在数据库中，但我们实际上并不存储任何代码。出于确保我们不会引入客户端Bug的原因——因为我们对客户端Bug非常非常 paranoid（偏执），我们在服务器上存储了大量细节。所有东西都是加密的。

**** `[01:31:08]`: So one of the technical challenges is always making sure that the local index, the local code base state is the same as the state that is on the server. The way, technically, we ended up doing that is, for every single file you can keep this hash, and then for every folder you can keep a hash, which is the hash of all of its children. You can recursively do that until the top. Why do something complicated? One thing you could do is you could keep a hash for every file and every minute, you could try to download the hashes that are on the server, figure out what are the files that don&#8217;t exist on the server. Maybe you just created a new file, maybe you just deleted a file, maybe you checked out a new branch, and try to reconcile the state between the client and the server.

**** `[01:31:57]`: But that introduces absolutely ginormous network overhead both on the client side. Nobody really wants us to hammer their WiFi all the time if you&#8217;re using Cursor. But also, it would introduce ginormous overhead on the database. It would be reading these tens of terabytes database, approaching 20 terabytes or something data base every second. That&#8217;s just crazy. You definitely don&#8217;t want to do that. So what you do, you just try to reconcile the single hash, which is at the root of the project. And then if something mismatches, then you go, you find where all the things disagree. Maybe you look at the children and see if the hashes match. If the hashes don&#8217;t match, go look at their children and so on. But you only do that in the scenario where things don&#8217;t match. For most people, most of the time, the hashes match.

**Lex** `[01:32:50]`: So it&#8217;s like a hierarchical reconciliation-

> **译**：Lex：所以这就像是一种分层的对账（reconciliation）——

**Sualeh** `[01:32:53]`: Yeah.

**Lex** `[01:32:53]`: &#8230; of hashes-

**Sualeh** `[01:32:53]`: Something like that.

> **译**：Sualeh：差不多吧。

**Aman** `[01:32:54]`: Yeah, it&#8217;s called a Merkle tree.

> **译**：Aman：对，这叫默克尔树（Merkle tree）。

**Lex** `[01:32:56]`: Yeah, Merkle. Yeah. Yeah, this is cool to see that you have to think through all these problems.

> **译**：Lex：对，默克尔。对。对，看到你们必须思考所有这些问题，真的很酷。

**Sualeh** `[01:33:03]`: The reason it&#8217;s gotten hard is just because the number of people using it and some of your customers have really, really large code bases to the point where&#8230; We originally reordered dark code base, which is big, but it&#8217;s just not the size of some company that&#8217;s been there for 20 years and has a ginormous number of files and you want to scale that across programmers. There&#8217;s all these details where building the simple thing is easy, but scaling it to a lot of people, a lot of companies is obviously a difficult problem, which is independent of, actually&#8230; so that there&#8217;s part of this scaling. Our current solution is also coming up with new ideas that, obviously, we&#8217;re working on, but then scaling all of that in the last few weeks, months.

> **译**：Sualeh：它变得困难的原因仅仅是因为使用它的人数太多了，而且你们的一些客户拥有非常非常庞大的代码库，以至于……我们最初对自己的代码库进行重排（reordered），虽然我们的代码库也很大，但它毕竟不像那种已经存在了20年、拥有巨量文件且你想在程序员中扩展它的公司。这里面有各种各样的细节：构建简单的东西很容易，但把它扩展到大量的人和公司显然是一个困难的问题，这实际上是独立的……所以这只是扩展的一部分。我们当前的解决方案也在于提出新的想法，我们显然在为此努力，但在过去几周、几个月里，把所有这些都扩展开来是个挑战。

**Aman** `[01:33:48]`: Yeah. There are a lot of clever things, additional things that go into this indexing system. For example, the bottleneck in terms of costs is not soaring things in the vector database or the database. It&#8217;s actually embedding the code. You don&#8217;t want to re-embed the code base for every single person in a company that is using the same exact code except for maybe they&#8217;re a different branch with a few different files or they&#8217;ve made a few local changes. Because again, embeddings are the bottleneck, you can do this one clever trick and not have to worry about the complexity of dealing with branches and the other databases where you just have some cash on the actual vectors computed from the hash of a given chunk. So this means that when the nth person at a company goes and embed their code base, it&#8217;s really, really fast. You do all this without actually storing any code on our servers at all. No code data is stored. We just store the vectors in the vector database and the vector cache.

> **译**：Aman：是的。这个索引系统里包含了许多巧妙的附加功能。例如，成本方面的瓶颈其实并不是在向量数据库或常规数据库中存储数据，而是对代码进行向量化（embedding）。你肯定不想为公司里每个使用完全相同代码的人重新对代码库进行向量化，哪怕他们可能只是处在带有少量不同文件的不同分支，或者做了一些本地修改。因为向量化是瓶颈，所以你可以使用一个巧妙的小技巧，而不必去处理分支和其他数据库的复杂性——你只需缓存根据给定代码块的哈希值计算出的实际向量。这意味着，当公司里的第 N 个人去对其代码库进行向量化时，速度会非常非常快。所有这一切都是在完全不在我们的服务器上存储任何代码的情况下完成的。没有任何代码数据被存储，我们只在向量数据库和向量缓存中存储向量。

**Lex** `[01:34:45]`: What&#8217;s the biggest gains at this time you get from indexing the code base? Just out of curiosity, what benefit do users have? It seems like longer term, there&#8217;ll be more and more benefit, but in the short term, just asking questions of the code base, what&#8217;s the usefulness of that?

> **译**：Lex：出于好奇，在这个阶段通过索引代码库能获得的最大收益是什么？用户能得到什么好处？长远来看似乎会有越来越多的好处，但在短期内，单单针对代码库提问，这到底有什么用处？

**Arvid** `[01:35:06]`: I think the most obvious one is just, you want to find out where something is happening in your large code base, and you have a fuzzy memory of, &#8220;Okay, I want to find the place where we do X,&#8221; but you don&#8217;t exactly know what to search for in a normal text search. So you ask a chat, you hit command enter to ask with the code base chat. And then very often, it finds the right place that you were thinking of.

> **译**：Arvid：我认为最显而易见的一点就是，你想在庞大的代码库中找出某处逻辑是在哪里实现的，而你的记忆有些模糊，心里想着：“好吧，我想找到我们执行 X 操作的地方”，但用普通的文本搜索又不知道具体该搜什么。于是你问聊天助手，按下 Command+Enter 用代码库聊天功能提问。很多时候，它就能准确找到你所想的那处地方。

**Aman** `[01:35:33]`: Like you mentioned, in the future, I think there&#8217;s only going to get more and more powerful, where we&#8217;re working a lot on improving the quality of our retrieval. I think the ceiling for that is really, really much higher than people give the credit for.

> **译**：Aman：正如你所提到的，我认为未来它只会变得越来越强大，我们目前正在大力提升检索的质量。我认为它的上限实际上比人们想象的要高得多。

**Lex** `[01:35:46]`: One question that&#8217;s good to ask here, have you considered and why haven&#8217;t you much done local stuff to where you can do the&#8230; It seems like everything was just discussed as exceptionally difficult to do. To go to the cloud, you have to think about all these things with the caching and the large code base where a large number of programmers are using the same code base. You have to figure out the puzzle of that. A lot of it, most software just does this heavy computational stuff locally. So have you considered doing embeddings locally?

> **译**：Lex：这里有个很好的问题：你们是否考虑过——为什么你们没有做太多本地化的事情，从而可以……刚才讨论的所有内容似乎都被认为极其困难。如果要上云，你就必须考虑缓存以及大代码库等各种问题，因为大量程序员在使用同一代码库，你必须解开这个谜题。很多软件、大部分软件其实都是在本地进行这种沉重计算的。所以，你们有没有考虑过在本地进行向量化（embeddings）？

**Arvid** `[01:36:18]`: Yeah, we thought about it, and I think it would be cool to do it locally. I think it&#8217;s just really hard. One thing to keep in mind is that some of our users use the latest MacBook Pro, but most of our users, more than 80% of our users are in Windows machines, which many of them are not very powerful. So local models really only works on the latest computers, and it&#8217;s also a big overhead to build that in. So even if we would like to do that, it&#8217;s currently not something that we are able to focus on. I think there are some people that do that, and I think that&#8217;s great, but especially as models get bigger and bigger and you want to do fancier things with bigger models, it becomes even harder to do it locally.

> **译**：Arvid：是的，我们考虑过，而且我觉得如果在本地做会很酷。只是这确实非常难。有一点需要记住，虽然我们的一些用户使用的是最新的 MacBook Pro，但我们绝大多数用户（超过 80%）使用的是 Windows 机器，其中许多机器配置并不高。因此，本地模型 realmente 只能在最新电脑上运行，而且构建本地方案也有很大的额外开销。所以，尽管我们很想这么做，但目前这并不是我们能够聚焦的重点。我觉得确实有些人这么做了，这很好，但随着模型变得越来越大，并且你想用更大的模型去做更酷炫的事情，在本地运行就会变得更加困难。

**Sualeh** `[01:37:07]`: Yeah. It&#8217;s not a problem of weaker computers. It&#8217;s just that for example, if you&#8217;re some big company, you have big company code base. It&#8217;s just really hard to process big company code base even on the beefiest MacBook Pros. It&#8217;s not even a matter of if you&#8217;re just a student or something. I think if you&#8217;re the best programmer at a big company, you&#8217;re still going to have a horrible experience. If you do everything locally where you could do it and scrape by, but again, it wouldn&#8217;t be fun anymore.

> **译**：Sualeh：是的。这并不是因为电脑性能弱的问题。举个例子，如果你是一家大公司，拥有大公司的庞大代码库，那么即使在配置最顶级的 MacBook Pro 上，处理这样的大型代码库也非常困难。这甚至不仅仅是你是学生还是什么身份的问题。我认为，即使你是大公司里最顶尖的程序员，如果你在本地做所有这些勉强能跑通的事情，体验依然会非常糟糕，而且那样就一点也不好玩了。

**Aman** `[01:37:40]`: Yeah. Like at approximate nearest neighbors and this massive code base is going to just eat up your memory and your CPU, and it&#8217;s based off of that. That&#8217;s just that. Let&#8217;s talk about also the modeling side where, as Arvid said, there are these massive headwinds against local models where one, things that seem to move towards MOEs, which one benefit is maybe their more memory bandwidth bound, which plays in favor of local versus using GPUs or using Nvidia GPUs. But the downside is, these models are just bigger in total, and they&#8217;re going to need to fit, often not even on a single node but multiple nodes. There&#8217;s no way that&#8217;s going to fit inside of even really good MacBooks. I think especially for coding, it&#8217;s not a question as much of, does it clear some bar of the model&#8217;s good enough to do these things and then we&#8217;re satisfied? Which may be the case for other problems and maybe where local models shine, but people are always going to want the best, the most intelligent, the most capable things, and that&#8217;s going to be really, really hard to run for almost all people, locally.

> **译**：Aman：是的。比如在大代码库中进行近似最近邻搜索（approximate nearest neighbors），会直接吃光你的内存和 CPU，事情就是这样。我们再来谈谈模型方面，正如 Arvid 所说，本地模型面临着巨大的逆风。一方面，发展趋势似乎正在转向混合专家模型（MoEs），其优势之一可能是它们更多受限于内存带宽，这在一定程度上有利于本地运行，而不是依赖 GPU 或英伟达 GPU。但缺点是，这些模型的总参数量更大了，它们往往塞不下单个节点，而需要跨多个节点。根本没有办法将它们塞进哪怕非常优秀的 MacBook 里的。我认为，特别是在编程领域，问题并不在于“模型是否达到某个及格线、足够好来做这些事，然后我们就满足了”——这或许适用于其他问题，也许也是本地模型的闪光点所在；但人们总是希望获得最顶尖、最智能、能力最强的模型，而对于几乎所有人来说，在本地运行这样的模型将是难上加难。

**Sualeh** `[01:38:51]`: Don&#8217;t you want the most capable model? You want [inaudible 01:38:55] too?

> **译**：Sualeh：难道你不想用能力最强的模型吗？你也想要 [不清晰 01:38:55] 吧？

**Aman** `[01:38:56]`: And also o1-

> **译**：Aman：还有 o1——

**Lex** `[01:38:58]`: I like how you&#8217;re pitching me.

> **译**：Lex：我挺喜欢你这样向我推销的。

**Aman** `[01:39:00]`: o1 is another-

> **译**：Aman：o1 是另一个——

**Lex** `[01:39:00]`: Would you be satisfied with an inferior model? Listen, yes, I&#8217;m one of those, but there&#8217;s some people that like to do stuff locally, especially like&#8230; Really, there&#8217;s a whole obviously open source movement that resists. It&#8217;s good that they exist actually because you want to resist the power centers that are growing our-

> **译**：Lex：你会对一个低配的模型感到满意吗？听着，是的，我就是那种人，但也有一些人喜欢在本地搞东西，尤其是……显然整个开源阵营都在进行抵制。其实他们存在是一件好事，因为你需要去对抗那些日益增长的权力中心——

**Arvid** `[01:39:20]`: There&#8217;s actually an alternative to local models that I am particularly fond of. I think it&#8217;s still very much in the research stage, but you could imagine to do homomorphic encryption for language model inference. So you encrypt your input on your local machine, then you send that up, and then the server can use loss of computation. They can run models that you cannot run locally on this encrypted data, but they cannot see what the data is, and then they send back the answer and you decrypt the answer and only you can see the answer. So I think that&#8217;s still very much research and all of it is about trying to make the overhead lower because right now, the overhead is really big, but if you can make that happen, I think that would be really, really cool, and I think it would be really, really impactful because I think one thing that&#8217;s actually worrisome is that, as these models get better and better, they&#8217;re going to become more and more economically useful.

> **译**：Arvid：其实还有一种我特别喜欢的替代方案，可以不用在本地运行模型。我认为它目前仍处于研究阶段，但你可以想象为语言模型推理应用同态加密（homomorphic encryption）。你在本地机器上加密输入，然后将其发送上去，服务器可以在这些加密数据上进行大量的计算——他们可以运行你在本地无法运行的模型，但他们看不到数据内容是什么，然后他们把答案发回来，你对答案进行解密，只有你能看到答案。所以我觉得这仍然处于深入研究阶段，所有这些的核心都在于努力降低开销，因为眼下开销确实太大了。但如果能实现这一点，我认为将会非常酷，而且会产生非常深远的影响，因为我认为一个确实让人担忧的问题是：随着这些模型变得越来越好，它们的经济价值也会越来越高。

**** `[01:40:18]`: So more and more of the world&#8217;s information and data will flow through one or two centralized actors. And then there are worries about, there can be traditional hacker attempts, but it also creates this scary part where if all of the world&#8217;s information is flowing through one node in plaintext, you can have surveillance in very bad ways. Sometimes that will happen for&#8230; Initially, will be good reasons. People will want to try to protect against bad actors using AI models in bad ways, and then you will add in some surveillance code. And then someone else will come in and you&#8217;re on a slippery slope, and then you start doing bad things with a lot of the world&#8217;s data. So I am very hopeful that we can solve homomorphic encryption for-

**Lex** `[01:41:11]`: Yeah, and-

**Arvid** `[01:41:12]`: &#8230; language model inference.

> **译**：Arvid：……语言模型推理。

**Lex** `[01:41:12]`: &#8230; doing privacy, preserving machine learning. But I would say, that&#8217;s the challenge we have with all software these days. It&#8217;s like there&#8217;s so many features that can be provided from the cloud and all us increasingly rely on it and make our life awesome. But there&#8217;s downsides, and that&#8217;s why you rely on really good security to protect from basic attacks. But there&#8217;s also only a small set of companies that are controlling that data, and they obviously have leverage and they could be infiltrated in all kinds of ways. That&#8217;s the world we live in. So it&#8217;s-

> **译**：Lex：……实现注重隐私的机器学习。不过我想说，这就是我们当今所有软件所面临的挑战。现在有那么多功能可以由云端提供，我们所有人都日益依赖它，让生活变得无比美好。但凡事皆有两面性，正因如此，你才需要依靠极为强大的安全防护来抵御基本攻击。然而，控制这些数据的只有一小撮公司，他们显然握有话语权，并且可能以各种方式被渗透。这就是我们所处的世界。所以——

**Sualeh** `[01:41:43]`: Yeah, the thing I&#8217;m just actually quite worried about is the world where&#8230; Anthropic has this responsible scaling policy where we&#8217;re the low ASLs, which is the Anthropic security level or whatever of the models. But as we get to ASL-3, ASL-4, whatever models which are very powerful&#8230; But for mostly reasonable security reasons, you would want to monitor all the prompts. But I think that&#8217;s reasonable and understandable where everyone is coming from. But man, it&#8217;d be really horrible if all the world&#8217;s information is monitored that heavily, it&#8217;s way too centralized. It&#8217;s like this really fine line you&#8217;re walking where on the one side, you don&#8217;t want the models to go rogue. On the other side, humans like&#8230; I don&#8217;t know if I trust all the world&#8217;s information to pass through three model providers.

> **译**：Sualeh：对，其实我真正挺担心的是那种……Anthropic 有一个负责任的扩放政策（RSP），我们的模型处于较低的 ASL（即 Anthropic 安全级别之类）。但当我们迈向 ASL-3、ASL-4 级别这类非常强大的模型时……出于大多数合理的安全原因，你会希望监控所有的提示词。我认为大家的出发点都是合理且可以理解的。但是天呐，如果全世界的所有信息都被监控得这么严，那就真的太集中化了。你在走一条非常微妙的钢丝：一方面，你不想让模型失控；另一方面，人类会觉得……我不知道自己是否信任全世界的所有信息都经由三家模型提供商之手。

**Aman** `[01:42:44]`: Why do you think it&#8217;s different than cloud providers?

> **译**：Aman：为什么你觉得这跟云服务商有什么不同呢？

**Arvid** `[01:42:47]`: Because I think a lot of this data would never have gone to the cloud providers in the first place where this is often&#8230; You want to give more data to the AI models, you want to give personal data that you would never have put online in the first place to these companies or to these models. It also centralizes control where right now, for cloud, you can often use your own encryption keys, and AWS can&#8217;t really do much. But here, it&#8217;s just centralized actors that see the exact plain text of everything.

> **译**：Arvid：因为我觉得很多这类数据本来就不会上传给云服务商，而这种情况往往是——你想向 AI 模型提供更多数据，你想把那些你根本永远不会放到网上的个人数据交给这些公司或模型。这也集中了控制权，因为现在对于云服务，你通常可以使用自己的加密密钥，AWS 实际上做不了什么。但在这里，却是集中式的参与者能够看到每样东西的准确明文。

## Context

**Lex** `[01:43:31]`: Yeah. On the topic of a context, that&#8217;s actually been a friction for me. When I&#8217;m writing code in Python, there&#8217;s a bunch of stuff imported. You could probably intuit the kind of stuff I would like to include in the context. How hard is it to auto figure out the context?

> **译**：Lex：对。说到上下文，这对我来说其实一直是一个阻碍。当我用 Python 编写代码时，里面导入了一堆东西。你大概能凭直觉猜到我希望在上下文中包含什么样的内容。自动弄清楚上下文有多难？

**Michael** `[01:43:51]`: It&#8217;s tricky. I think we can do a lot better at computing the context automatically in the future. One thing that&#8217;s important to note is, there are trade-offs with including automatic context. So the more context you include for these models, first of all, the slower they are and the more expensive those requests are, which means you can then do less model calls and do less fancy stuff in the background. Also, for a lot of these models, they get confused if you have a lot of information in the prompt. So the bar for accuracy and for relevance of the context you include should be quite high. Already, we do some automatic context in some places within the product. It&#8217;s definitely something we want to get a lot better at. I think that there are a lot of cool ideas to try there, both on the learning better retrieval systems, like better embedding models, better rerankers.

> **译**：Michael：这挺棘手的。我认为未来我们在自动计算上下文方面可以做得好得多。需要指出的一点是，包含自动上下文是有权衡的。首先，你为这些模型包含的上下文越多，它们的速度就越慢，请求成本就越高，这意味着你随后能调用的模型次数就会减少，在后台能做的酷炫事情也会减少。此外，对于许多这些模型来说，如果提示词里有大量信息，它们就会感到困惑。因此，你所包含的上下文在准确性和相关性方面的门槛应该相当高。我们在产品的某些地方已经做了一些自动上下文。这绝对是我们希望大幅改进的一个方面。我认为那里有很多很酷的想法可以尝试，无论是在学习更好的检索系统（如更好的嵌入模型、更好的重排器）方面。

**** `[01:44:48]`: I think that there are also cool academic ideas, stuff we&#8217;ve tried out internally, but also the field is grappling with writ large about, can you get language models to a place where you can actually just have the model itself understand a new corpus of information? The most popular talked about version of this is can you make the context windows infinite? Then if you make the context windows infinite, can you make the model actually pay attention to the infinite context? And then after you can make it pay attention to the infinite context to make it somewhat feasible to actually do it, can you then do caching for that infinite context? You don&#8217;t have to recompute that all the time. But there are other cool ideas that are being tried, that are a little bit more analogous to fine-tuning of actually learning this information in the weights of the model. It might be that you actually get a qualitative lead different type of understanding if you do it more at the weight level than if you do it at the in-context learning level.

**** `[01:45:37]`: I think the jury&#8217;s still a little bit out on how this is all going to work in the end? But in the interim, us as a company, we are really excited about better retrieval systems and picking the parts of the code base that are most relevant to what you&#8217;re doing, and we could do that a lot better.

**Aman** `[01:45:52]`: One interesting proof of concept for the learning this knowledge directly in the weights is with VS Code. So we&#8217;re in a VS Code fork and VS Code. The code is all public. So these models in pre-training have seen all the code. They&#8217;ve probably also seen questions and answers about it. And then they&#8217;ve been fine-tuned and RLHFed to be able to answer questions about code in general. So when you ask it a question about VS Code, sometimes it&#8217;ll hallucinate, but sometimes it actually does a pretty good job at answering the question. I think this is just by&#8230; It happens to be okay, but what if you could actually specifically train or post-train a model such that it really was built to understand this code base?

> **译**：Aman：关于直接将这种知识学习到权重中的一个有趣概念验证就是通过 VS Code。我们身处一个 VS Code 分支（fork）和 VS Code 之中。代码全都是公开的。因此这些模型在预训练中见过所有的代码。它们可能还见过关于它的问题和答案。然后它们经过了微调和 RLHF，以便能够回答关于代码的一般性问题。所以当你问它一个关于 VS Code 的问题时，有时它会产生幻觉，但有时它在回答问题方面确实做得相当不错。我认为这仅仅是因为……它恰好还行，但如果你能专门训练或后训练一个模型，使其真正为理解这个代码库而生，会怎么样呢？

**** `[01:46:38]`: It&#8217;s an open research question, one that we&#8217;re quite interested in. And then there&#8217;s also uncertainty of, do you want the model to be the thing that end-to-end is doing everything, i.e. it&#8217;s doing the retrieval in its internals and then answering a question, creating the code, or do you want to separate the retrieval from the frontier model, where maybe you&#8217;ll get some really capable models that are much better than the best open source ones in a handful of months? And then you&#8217;ll want to separately train a really good open source model to be the retriever, to be the thing that feeds in the context to these larger models.

**Lex** `[01:47:14]`: Can you speak a little more to post-training a model to understand the code base? What do you mean by that? Is this a synthetic data direction? Is this-

> **译**：Lex：你能多谈谈后训练一个模型来理解代码库吗？你指的是什么？这是一个合成数据方向吗？这是一个——

**Aman** `[01:47:23]`: Yeah, there are many possible ways you could try doing it. There&#8217;s certainly no shortage of ideas. It&#8217;s just a question of going in and trying all of them and being empirical about which one works best. One very naive thing is to try to replicate what&#8217;s done with VS Code and these frontier models. So let&#8217;s continue pre-training. Some kind of continued pre-training that includes general code data but also throws in of the data of some particular repository that you care about. And then in post-training, meaning in&#8230; Let&#8217;s just start with instruction fine-tuning. You have a normal instruction fine-tuning data set about code. Then you throw in a lot of questions about code in that repository.

> **译**：Aman：是的，你可以尝试很多不同的方法。绝对不缺各种点子。这只是一个进去尝试所有方法并以实证方式确定哪种方法效果最好的问题。一个非常朴素的做法是尝试复制 VS Code 和这些前沿模型所做的事情。所以让我们继续预训练。某种包含通用代码数据、但也塞进你所关心的某个特定代码库数据的持续预训练。然后在后训练中，也就是在……让我们从指令微调开始。你有一个关于代码的常规指令微调数据集，然后你在其中塞进大量关于该代码库的代码问题。

**** `[01:48:07]`: So you could either get ground truth ones, which might be difficult or you could do what you hinted at or suggested using synthetic data, i.e. having the model ask questions about various recent pieces of the code. So you take the pieces of the code, then prompt the model or have a model propose a question for that piece of code, and then add those as instruction fine-tuning data points. And then in theory, this might unlock the model&#8217;s ability to answer questions about that code base.

## OpenAI o1

**Lex** `[01:48:39]`: Let me ask you about OpenAI o1. What do you think is the role of that kind of test time compute system in programming?

> **译**：Lex：让我问你关于 OpenAI o1 的事。你认为这类测试时计算系统在编程中扮演什么角色？

**Aman** `[01:48:47]`: I think test time compute is really, really interesting. So there&#8217;s been the pre-training regime which will, as you scale up the amount of data and the size of your model, get you better and better performance both on loss and then on downstream benchmarks and just general performance. So we use it for coding or other tasks. We&#8217;re starting to hit a bit of a data wall. Meaning, it&#8217;s going to be hard to continue scaling up this regime. So scaling up test time compute is an interesting way, if now increasing the number of inference time flops that we use but still getting&#8230; Yeah, as you increase the number of flops you use inference time getting corresponding improvements in the performance of these models. Traditionally, we just had to literally train a bigger model that always used that many more flops, but now, we could perhaps use the same size model and run it for longer to be able to get an answer at the quality of a much larger model.

> **译**：Aman：我认为测试时计算真的非常非常有趣。一直以来都有预训练范式，随着你扩大数据量和模型规模，它能让你在损失（loss）以及下游基准测试和通用性能上获得越来越好的性能。因此我们将它用于编程或其他任务。我们开始触及一定的数据墙。这意味着，继续扩大这种范式会变得很困难。因此，扩大测试时计算是一个有趣的方向——如果我们现在增加所使用的推理时算力，但仍能获得……是的，随着你增加在推理时使用的算力，模型的性能也会相应提升。传统上，我们必须硬着头皮训练一个总是消耗更多算力的更大模型，但现在，我们或许可以使用相同大小的模型并运行更长时间，从而获得堪比更大模型质量的答案。

**** `[01:49:46]`: So the really interesting thing I like about this is there are some problems that perhaps require 100 trillion parameter model intelligence trained on 100 trillion tokens. But that&#8217;s maybe 1%, maybe 0.1% of all queries. So are you going to spend all of this effort, all of this compute training a model that costs that much and then run it so infrequently? It feels completely wasteful when instead you get the model that can&#8230; You train the model that is capable of doing the 99.9% of queries, then you have a way of inference time running it longer for those few people that really, really want max intelligence.

**Lex** `[01:50:28]`: How do you figure out which problem requires what level of intelligence? Is that possible to dynamically figure out when to use GPT-4, when to use a small model and when you need the o1?

> **译**：Lex：你如何弄清楚哪个问题需要哪个级别的智能？动态弄清楚何时使用 GPT-4、何时使用小模型、何时需要 o1，这可能吗？

**Aman** `[01:50:44]`: Yeah, that&#8217;s an open research problem, certainly. I don&#8217;t think anyone&#8217;s actually cracked this model routing problem quite well. We have initial implementations of this for something like Cursor Tab, but at the level of going between 4o sonnet to o1, it&#8217;s a bit trickier. There&#8217;s also a question like, what level of intelligence do you need to determine if the thing is too hard for the four level model? Maybe you need the o1 level model. It&#8217;s really unclear.

> **译**：Aman：是的，这当然是一个开放性的研究问题。我认为没有人能把这个模型路由问题完全完美地解决。我们针对 Cursor Tab 之类的东西实现了一些初步版本，但在从 4o 走向上智级别（o1 level）的过程中，事情就变得更棘手了。还有一个问题，比如：你需要什么级别的智能来判断某件事对 4 级模型来说是不是太难了？也许你需要 o1 级别的模型。这真的很不明确。

**Lex** `[01:51:19]`: But you mentioned this. So there&#8217;s a pre-training process then there&#8217;s post-training, and then there&#8217;s test time compute. Is that fair to separate? Where&#8217;s the biggest gains?

> **译**：Lex：但你提到了这一点：首先是预训练过程，然后是后训练，接着是测试时计算。这样划分合理吗？最大的收益在哪里？

**Aman** `[01:51:31]`: Well, it&#8217;s weird because test time compute, there&#8217;s a whole training strategy needed to get test time compute to work. The other really weird thing about this is outside of the big labs and maybe even just OpenAI, no one really knows how it works. There&#8217;ve been some really interesting papers that show hints of what they might be doing. So perhaps they&#8217;re doing something with tree search using process reward models. But yeah, I think the issue is we don&#8217;t quite know exactly what it looks like, so it would be hard to comment on where it fits in. I would put it in post-training, but maybe the compute spent for this kind of&#8230; forgetting test time compute to work for a model is going to dwarf pre-training eventually.

> **译**：Aman：嗯，这很奇怪，因为对于测试时计算，需要一整套训练策略才能让测试时计算发挥作用。这件事的另一个真正诡异之处在于，除了各大实验室、甚至可能除了 OpenAI 之外，没有人真正知道它是如何运作的。有一些非常有趣论文展示了他们可能在做什么的蛛丝马迹。所以也许他们正在用过程奖励模型进行树搜索。但是的，我认为问题在于我们并不完全清楚它长什么样，所以很难评论它属于哪个环节。我会把它归入后训练，但也许为了让测试时计算在模型上发挥作用而消耗的算力，最终会把预训练的风头彻底压过去。

**Lex** `[01:52:18]`: So we don&#8217;t even know if o1 is using just chain of thought or we don&#8217;t know how they&#8217;re using any of these? We don&#8217;t know anything?

> **译**：Lex：所以我们甚至不知道 o1 仅仅使用的是思维链（chain of thought），还是不知道他们是怎么使用这些玩意的？我们什么也不知道吗？

**Aman** `[01:52:27]`: It&#8217;s fun to speculate.

> **译**：Aman：猜测是一件很有趣的事。

**Lex** `[01:52:30]`: If you were to build a competing model, what would you do?

> **译**：Lex：如果要你构建一个竞争模型，你会怎么做？

**Aman** `[01:52:35]`: Yeah. So one thing to do would be, I think you probably need to train a process reward model, which is&#8230; So maybe we can get into reward models and outcome reward models versus process reward models. Outcome reward models are the traditional reward models that people are trained for language modeling, and it&#8217;s just looking at the final thing. So if you&#8217;re doing some math problem, let&#8217;s look at that final thing. You&#8217;ve done everything and let&#8217;s assign a grade to it, how likely we think&#8230; What&#8217;s the reward for this outcome? Process reward models instead try to grade the chain of thought. So OpenAI had preliminary paper on this, I think, last summer where they use human labelers to get this pretty large several hundred thousand data set of creating chains of thought. Ultimately, it feels like I haven&#8217;t seen anything interesting in the ways that people use process reward models outside of just using it as a means of affecting how we choose between a bunch of samples.

> **译**：Aman：对。所以要做的一件事，我认为你可能需要训练一个过程奖励模型（process reward model），也就是……所以也许我们可以讨论一下奖励模型、结果奖励模型与过程奖励模型。结果奖励模型是人们为语言建模训练的传统奖励模型，它只关注最终结果。因此，如果你在做某个数学题，我们就看最终的那个答案。你已经做完了所有步骤，然后让我们给它打个分，想想它的可能性有多大……这个结果的奖励是什么？而过程奖励模型则试图对思维链（chain of thought）进行评分。所以 OpenAI 去年夏天左右发表了一篇关于这方面的初步论文，我想他们当时利用人工标注员，创建了一个相当庞大的、包含数十万条数据的思维链数据集。归根结底，除了将过程奖励模型用作在众多样本中进行选择的一种手段之外，我似乎还没有看到人们在使用过程奖励模型时有什么特别有趣的创新方式。

**** `[01:53:36]`: So what people do in all these papers is they sample a bunch of outputs from the language model, and then use the process reward models to grade all those generations alongside maybe some other heuristics and then use that to choose the best answer. The really interesting thing that people think might work and people want to work is tree search with these process reward models. Because if you really can grade every single step of the chain of thought, then you can branch out and explore multiple paths of this chain of thought and then use these process reward models to evaluate how good is this branch that you&#8217;re taking.

**Lex** `[01:54:14]`: Yeah. When the quality of the branch is somehow strongly correlated with the quality of the outcome at the very end, so you have a good model of knowing which branch to take. So not just in the short term, in the long term?

> **译**：Lex：对。当分支的质量在某种程度上与最末端结果的质量密切相关时，你就有了一个很好的模型来知道该选择哪个分支。所以不仅是短期，还能看长期？

**Aman** `[01:54:26]`: Yeah. The interesting work that I think has been done is figuring out how to properly train the process&#8230; Or the interesting work that has been open sourced and people I think talk about is how to train the process reward models, maybe in a more automated way. I could be wrong here, could not be mentioning some papers. I haven&#8217;t seen anything super that seems to work really well for using the process reward models creatively to do tree search and code.

> **译**：Aman：是的。我认为已经完成的有趣工作是弄清楚如何正确训练过程……或者说已被开源、人们经常讨论的有趣工作，是如何以一种更加自动化的方式来训练过程奖励模型。我这里可能说得不对，也可能漏掉了一些论文。我还没看到有什么特别好的方法，能把过程奖励模型创造性地应用到树搜索和代码编写中。

**Lex** `[01:54:52]`: This is an AI safety, maybe a bit of a philosophy question. So OpenAI says that they&#8217;re hiding the chain of thought from the user, and they&#8217;ve said that that was a difficult decision to make. Instead of showing the chain of thought, they&#8217;re asking the model to summarize the chain of thought. They&#8217;re also in the background saying they&#8217;re going to monitor the chain of thought to make sure the model is not trying to manipulate the user, which is a fascinating possibility. But anyway, what do you think about hiding the chain of thought?

> **译**：Lex：这是一个关于 AI 安全、或许也带点哲学意味的问题。OpenAI 表示他们正在对用户隐藏思维链，他们曾说过这是一个艰难的决定。他们没有展示思维链，而是要求模型总结思维链。他们在后台还表示将监控思维链，以确保模型不会试图操纵用户，这是一个非常迷人的可能性。不管怎样，你对隐藏思维链有什么看法？

**Michael** `[01:55:21]`: One consideration for OpenAI, and this is completely speculative, could be that they want to make it hard for people to distill these capabilities out of their model. It might actually be easier if you had access to that hidden chain of thought to replicate the technology, because pretty important data, like seeing the steps that the model took to get to the final results.

> **译**：Michael：对 OpenAI 而言的一个考量（纯属猜测）可能是，他们希望人们很难从他们的模型中蒸馏出这些能力。如果你能访问隐藏的思维链来复制这项技术，实际上可能会更容易，因为其中包含非常重要的数据，比如看到模型得出最终结果所经历的步骤。

**Lex** `[01:55:39]`: So you could probably train on that also?

> **译**：Lex：所以你可能也可以据此进行训练？

**Michael** `[01:55:42]`: And there was a mirror situation with this, with some of the large language model providers, and also this is speculation, but some of these APIs used to offer easy access to log probabilities for all the tokens that they&#8217;re generating and also log probabilities over the prompt tokens. And then some of these APIs took those away. Again, complete speculation, but one of the thoughts is that the reason those were taken away is if you have access to log probabilities similar to this hidden chain of thought, that can give you even more information to try and distill these capabilities out of the APIs, out of these biggest models and to models you control. As an asterisk on also the previous discussion about us integrating o1, I think that we&#8217;re still learning how to use this model. So we made o1 available in Cursor because when we got the model, we were really interested in trying it out. I think a lot of programmers are going to be interested in trying it out.

> **译**：Michael：与之类似的情况也曾发生在一些大语言模型提供商身上——这也是猜测，但其中一些 API 过去曾提供对它们生成的所有 token 的对数概率（log probabilities）以及提示词 token 的对数概率的便捷访问。后来其中一些 API 取消了这一功能。再次强调，这纯属猜测，但其中一种观点认为，取消这些原因在于，如果你能访问类似于这种隐藏思维链的对数概率，就会获得更多信息，从而试图从这些 API、从这些最大模型中将这些能力蒸馏到你所控制的模型中。作为对之前关于我们集成 o1 的讨论的一个补充，我认为我们仍在学习如何使用这个模型。我们在 Cursor 中提供 o1 是因为当我们拿到这个模型时，我们非常想尝试一下。我想很多程序员也会对尝试它感兴趣。

**** `[01:56:40]`: o1 is not part of the default Cursor experience in any way up, and we still haven&#8217;t found a way to yet integrate it into the editor in a way that we reach for every hour, maybe even every day. So I think that the jury&#8217;s still out on how to use the model, and we haven&#8217;t seen examples yet of people releasing things where it seems really clear like, oh, that&#8217;s now the use case. The obvious one to turn to is maybe this can make it easier for you to have these background things running, to have these models and loops, to have these models be agentic. But we&#8217;re still discovering,

**Sualeh** `[01:57:22]`: To be clear, we have ideas. We just need to try and get something incredibly useful before we put it out there.

> **译**：Sualeh：澄清一下，我们有想法。我们只是需要先尝试做出极其有用的东西，然后再把它推向市场。

**Aman** `[01:57:29]`: But it has these significant limitations. Even barring capabilities, it does not stream. That means it&#8217;s really, really painful to use for things where you want to supervise the output. Instead, you&#8217;re just waiting for the wall text to show up. Also, it does feel like the early innings of test time, compute and search where it&#8217;s just a very, very much a v0, and there&#8217;s so many things that don&#8217;t feel quite right. I suspect in parallel to people increasing the amount of pre-training data and the size of the models and pre-training and finding tricks there, you&#8217;ll now have this other thread of getting search to work better and better.

> **译**：Aman：但它有这些明显的局限性。抛开能力不谈，它不支持流式传输。这意味着对于那些你想监督输出的场景，使用起来会非常非常痛苦。相反，你只能干等着一墙壁的文本显示出来。而且，这确实感觉像是推理时计算（test-time compute）和搜索的早期阶段，它非常非常像是 v0 版本，有太多地方感觉不太对劲。我猜，在人们增加预训练数据量、模型规模、预训练以及寻找各种技巧的同时，你现在也会看到另一条主线，那就是让搜索工作得越来越好。

**Lex** `[01:58:13]`: So let me ask you about strawberry tomorrow eyes. So it looks like GitHub Copilot might be integrating o1 in some kind of way, and I think some of the comments are saying, does this mean Cursor is done? I think I saw one comment saying that.

> **译**：Lex：那么让我问你关于草莓（strawberry）明天的看法。看起来 GitHub Copilot 可能会以某种方式集成 o1，我想有些评论在说，这是否意味着 Cursor 完蛋了？我想我看到了这样一条评论。

**Arvid** `[01:58:35]`: It&#8217;s a time to shut down Cursor. Yeah.

> **译**：Arvid：是时候关闭 Cursor 了。对。

**Lex** `[01:58:36]`: Time to shut down Cursor.

> **译**：Lex：是时候关闭 Cursor 了。

**Arvid** `[01:58:38]`: [inaudible 01:58:38].

> **译**：Arvid：〔听不清 01:58:38〕。

**Lex** `[01:58:39]`: Thank you. So is it time to shut down Cursor?

> **译**：Lex：谢谢。那么，是时候关闭 Cursor 了吗？

**Michael** `[01:58:41]`: I think this space is a little bit different from past software spaces over the 2010s, where I think that the ceiling here is really, really, really incredibly high. So I think that the best product in three to four years will just be soon much more useful than the best product today. You can wax poetic about moats this and brand that and this is our advantage, but I think in the end, just if you stop innovating on the product, you will lose. That&#8217;s also great for startups, that&#8217;s great for people trying to enter this market because it means you have an opportunity to win against people who have lots of users already by just building something better. So I think over the next few years, it&#8217;s just about building the best product, building the best system. That both comes down to the modeling engine side of things, and it also comes down to the editing experience.

> **译**：Michael：我认为这个领域与 2010 年代的过去软件领域有些不同，这里的上限真的、真的、真的高得难以置信。所以我认为三到四年后的最佳产品，将会比今天的最佳产品实用得多。你可以满口诗意地谈论什么护城河、什么品牌、这是我们的优势，但我觉得归根结底，如果你停止对产品进行创新，你就会输。这对初创公司来说也是一件好事，对那些试图进入这个市场的人来说也是好事，因为这意味着你只需构建更好的东西，就有机会战胜那些已经拥有大量用户的对手。所以我认为在接下来的几年里，关键就在于打造最好的产品，构建最好的系统。这既取决于模型引擎这一端，也取决于编辑体验。

**Aman** `[01:59:37]`: Yeah, I think most of the additional value from Cursor versus everything else out there is not just integrating the new model fast like o1. It comes from all of the depth that goes into these custom models that you don&#8217;t realize are working for you in every facet of the product, as well as the really thoughtful UX with every single feature.

> **译**：Aman：对，我认为 Cursor 相比于市面上其他所有产品所产生的大部分额外价值，不仅仅在于快速集成像 o1 这样新模型。它来自于投入到这些自定义模型中的所有深度优化——在产品的方方面面，你甚至没意识到它们在为你工作，同时还拥有每一个功能都极其深思熟虑的 UX（用户体验）。

## Synthetic data

**Lex** `[02:00:01]`: All right. From that profound answer-

> **译**：Lex：好的。从这个深奥的回答——

**Lex** `[02:00:01]`: All right, from that profound answer, let&#8217;s descend back down to the technical. You mentioned you have a taxonomy of synthetic data.

> **译**：Lex：好的，从那个深刻的回答中，让我们回到技术层面。你提到你们有一个合成数据的分类法（taxonomy）。

**Aman** `[02:00:08]`: Oh yeah.

**Lex** `[02:00:09]`: Can you please explain?

> **译**：Lex：你能解释一下吗？

**Aman** `[02:00:10]`: Yeah, I think there are three main kinds of synthetic data. So what is synthetic data, first? So there&#8217;s normal data, like non-synthetic data, which is just data that&#8217;s naturally created, i.e. usually it&#8217;ll be from humans having done things. So from some human process you get this data. Synthetic data, the first one would be distillation. So having a language model, output tokens or probability distributions over tokens, and then you can train some less capable model on this.

> **译**：Aman：好的，我认为合成数据主要有三种。首先，什么是合成数据？所以有正常数据，比如非合成数据，也就是自然产生的数据，即通常来自人类所做的事情。也就是说，你可以从某种人类过程中获得这些数据。至于合成数据，第一种就是蒸馏（distillation）。即让语言模型输出 token 或针对 token 的概率分布，然后你可以用这些来训练某个能力稍逊的模型。

**** `[02:00:45]`: This approach is not going to get you a more capable model than the original one that has produced the tokens, but it&#8217;s really useful for if there&#8217;s some capability you want to elicit from some really expensive high-latency model. You can then distill that down into some smaller task-specific model.

**** `[02:01:04]`: The second kind is when one direction of the problem is easier than the reverse. So a great example of this is bug detection, like we mentioned earlier, where it&#8217;s a lot easier to introduce reasonable-looking bugs than it is to actually detect them. And this is probably the case for humans too. And so what you can do, is you can get a model that&#8217;s not trained in that much data, that&#8217;s not that smart, to introduce a bunch of bugs and code. And then you can use that to then train&#8230; Use the synthetic data to train a model that can be really good at detecting bugs.

**** `[02:01:42]`: The last category I think is, I guess the main one that it feels like the big labs are doing for synthetic data, which is producing text with language models that can then be verified easily. So extreme example of this is if you have a verification system that can detect if language is Shakespeare level, and then you have a bunch of monkeys typing and typewriters. You can eventually get enough training data to train a Shakespeare-level language model.

**** `[02:02:12]`: And I mean this is very much the case for math where verification is actually really, really easy for formal languages. And then what you can do, is you can have an okay model, generate a ton of rollouts, and then choose the ones that you know have actually proved the ground truth theorems, and train that further.

**** `[02:02:34]`: There&#8217;s similar things you can do for code with lead code like problems, where if you have some set of tests that you know correspond to if something passes these tests, it actually solved problem. You could do the same thing where you verify that it&#8217;s passed the test and then train the model in the outputs that have passed the tests.

**** `[02:02:51]`: I think it&#8217;s going to be a little tricky getting this to work in all domains, or just in general. Having the perfect verifier feels really, really hard to do with just open-ended miscellaneous tasks. You give the model or more long horizon tasks, even in coding.

**Lex** `[02:03:09]`: That&#8217;s because you&#8217;re not as optimistic as Arvid. But yeah, so yeah, that third category requires having a verifier.

> **译**：Lex：那是因为你不像 Arvid 那样乐观。不过是的，所以第三类需要有一个验证器（verifier）。

**Aman** `[02:03:17]`: Verification, it feels like it&#8217;s best when you know for a fact that it&#8217;s correct. And then it wouldn&#8217;t be like using a language model to verify. It would be using tests or formal systems.

> **译**：Aman：验证，感觉最好是在你确切知道它是正确的时候。然后它就不会像使用语言模型来进行验证那样。它会是使用测试或形式化系统。

**Michael** `[02:03:28]`: Or running the thing too. Doing the human form of verification, where you just do manual quality control.

> **译**：Michael：或者也是在运行这个程序。做人类那种形式的验证，也就是你只管进行人工质量控制。

**Aman** `[02:03:34]`: Yeah.

**Michael** `[02:03:34]`: But the language model version of that, where it&#8217;s running the thing and it actually understands the output.

> **译**：Michael：但语言模型的那个版本，它是运行这个程序并且真正理解了输出。

**Aman** `[02:03:39]`: Yeah. No, that&#8217;s-

> **译**：Aman：对。不，那个——

**Michael** `[02:03:41]`: I&#8217;m sure it&#8217;s somewhere in between.

> **译**：Michael：我确信它介于两者之间。

**Aman** `[02:03:41]`: Yeah. I think that&#8217;s the category that is most likely to result in massive gains.

> **译**：Aman：对。我认为那是极有可能带来巨大收益的类别。

## RLHF vs RLAIF

**Lex** `[02:03:48]`: What about RL with feedback side RLHF versus RLAIF? What&#8217;s the role of that in getting better performance on the models?

> **译**：Lex：那带有反馈方面的强化学习，也就是 RLHF 对比 RLAIF 呢？它在让模型获得更好性能方面起什么作用？

**Aman** `[02:04:00]`: Yeah. So RLHF is when the reward model you use is trained from some labels you&#8217;ve collected from humans giving feedback. I think this works if you have the ability to get a ton of human feedback for this kind of task that you care about.

> **译**：Aman：对。所以 RLHF 是指你所使用的奖励模型是通过收集人类给出反馈的一些标注训练出来的。我认为，如果你有能力针对你关心的这种任务获取大量人类反馈，这就会起作用。

**** `[02:04:21]`: RLAIF is interesting because you&#8217;re depending on&#8230; This is actually, it&#8217;s depending on the constraint that verification is actually a decent bit easier than generation. Because it feels like, okay, what are you doing? Are you using this language model to look at the language model outputs and then prove the language model? But no, it actually may work if the language model has a much easier time verifying some solution than it does generating it. Then you actually could perhaps get this kind of recursive loop. But I don&#8217;t think it&#8217;s going to look exactly like that.

**** `[02:04:56]`: The other thing you could do, that we kind of do, is a little bit of a mix of RLAIF and RLHF, where usually the model is actually quite correct and this is the case of precursor tap picking between two possible generations of what is the better one. And then it just needs a little bit of human nudging with only on the order 50, 100 examples to align that prior the model has with exactly with what you want.

**** `[02:05:29]`: It looks different than I think normal RLHF where you&#8217;re usually training these reward models in tons of examples.

## Fields Medal for AI

**Lex** `[02:05:35]`: What&#8217;s your intuition when you compare generation and verification or generation and ranking? Is ranking way easier than generation?

> **译**：Lex：当你比较生成与验证或者生成与排序时，你的直觉是什么？排序是不是比生成要容易得多？

**Aman** `[02:05:45]`: My intuition would just say, yeah, it should be. This is going back to&#8230; Like, if you believe P does not equal NP, then there&#8217;s this massive class of problems that are much, much easier to verify given proof, than actually proving it.

> **译**：Aman：我的直觉会说，是的，应该如此。这可以追溯到……比如，如果你相信 P 不等于 NP，那么就会有这样一大类问题：给定证明的话，验证要比实际去证明它容易得多、得多。

**Lex** `[02:06:03]`: I wonder if the same thing will prove P not equal to NP or P equal to NP.

> **译**：Lex：我在想，同样的事情最终会证明 P 不等于 NP 还是 P 等于 NP。

**Arvid** `[02:06:10]`: That would be really cool.

> **译**：Arvid：那真的很酷。

**Lex** `[02:06:11]`: That&#8217;d be a whatever Field&#8217;s Medal by AI. Who gets the credit? Another the open philosophical question.

> **译**：Lex：那将是某种由 AI 获得的菲尔兹奖。谁该获得荣誉？这又是一个开放的哲学问题。

**Michael** `[02:06:19]`: Whoever prompted it.

> **译**：Michael：写提示词的人。

**Sualeh** `[02:06:24]`: I&#8217;m actually surprisingly curious what a good bet for one AI will get the Field&#8217;s Medal will be. I actually don&#8217;t have-

> **译**：Sualeh：我其实意外地好奇，关于哪个人工智能将获得菲尔兹奖，一个好的下注会是什么。我其实没有——

**Michael** `[02:06:31]`: Isn&#8217;t this Aman&#8217;s specialty?

> **译**：Michael：这难道不是 Aman 的专长吗？

**Sualeh** `[02:06:33]`: I don&#8217;t know what Aman&#8217;s bet here is.

> **译**：Sualeh：我不知道 Aman 在这里的赌注是什么。

**Lex** `[02:06:35]`: Oh, sorry, Nobel Prize or Field&#8217;s Medal first?

> **译**：Lex：哦，抱歉，是先获得诺贝尔奖还是先获得菲尔兹奖？

**Sualeh** `[02:06:37]`: Field&#8217;s Medal-

> **译**：Sualeh：菲尔兹奖——

**Aman** `[02:06:38]`: Oh, Field&#8217;s Medal level?

> **译**：Aman：哦，菲尔兹奖级别？

**Arvid** `[02:06:39]`: Field&#8217;s Medal comes first, I think.

> **译**：Arvid：我想菲尔兹奖会先到来。

**Sualeh** `[02:06:41]`: [inaudible 02:06:41].

> **译**：Sualeh：（听不清 02:06:41）。

**Lex** `[02:06:41]`: Field&#8217;s Medal comes first. Well, you would say that, of course.

> **译**：Lex：菲尔兹奖会先到来。好吧，你当然会这么说。

**Arvid** `[02:06:44]`: But it&#8217;s also this isolated system you verify and&#8230;

> **译**：Arvid：但这也是一个你可以验证的孤立系统，而且……

**Lex** `[02:06:47]`: Sure.

**Sualeh** `[02:06:48]`: I don&#8217;t even know if I-

> **译**：Sualeh：我甚至不知道我是否——

**Arvid** `[02:06:49]`: You don&#8217;t need to do [inaudible 02:06:50].

> **译**：Arvid：你不需要做（听不清 02:06:50）。

**Aman** `[02:06:50]`: I feel like I have much more to do there. It felt like the path to get to IMO was a little bit more clear. Because it already could get a few IMO problems and there was a bunch of low-hanging fruit, given the literature at the time, of what tactics people could take. I think I&#8217;m, one, much less versed in the space of theorem proving now. And two, less intuition about how close we are to solving these really, really hard open problems.

> **译**：Aman：我觉得我在那方面还有更多要做的事。感觉通往 IMO（国际数学奥林匹克）的路径要稍微清晰一些。因为它已经能解出几道 IMO 的题目，而且鉴于当时的相关文献，大家可以采取的策略有许多唾手可得的成果。我想我，第一，现在对定理证明领域的了解少多了；第二，对于我们距离解决这些真正非常困难的开放性问题有多近，我的直觉也变少了。

**Lex** `[02:07:15]`: So you think you&#8217;ll be Field&#8217;s Medal first? It won&#8217;t be in physics or in-

> **译**：Lex：所以你认为会先获得菲尔兹奖？不会是在物理学还是在——

**Sualeh** `[02:07:20]`: Oh, 100%. I think that&#8217;s probably more likely. It is probably much more likely that it&#8217;ll get in. Yeah, yeah, yeah. Well I think it both to&#8230; I don&#8217;t know, BSD, which is a Birch and Swinnerton-Dyer conjecture, or [inaudible 02:07:33] iPods, or any one of these hard math problems are just actually really hard. It&#8217;s sort of unclear what the path to get even a solution looks like. We don&#8217;t even know what a path looks like, let alone [inaudible 02:07:47].

> **译**：Sualeh：哦，百分之百。我认为那可能更有可能。它更有可能在……对，对，对。嗯，我认为这两者都去……我不知道，BSD 猜想（伯奇-斯溫纳顿-戴尔猜想），或者（听不清 02:07:33），或者这些难题中的任何一个，其实都真的非常难。连得到一个解决方案的路径是什么样子的都还很不清楚。我们甚至不知道路径是什么样更不用说（听不清 02:07:47）了。

**Arvid** `[02:07:47]`: And you don&#8217;t buy the idea this is just like an isolated system and you can actually have a good reward system, and it feels like it&#8217;s easier to train for that.

> **译**：Arvid：而你不买账这种观点：这就像是一个孤立系统，你实际上可以有一个很好的奖励系统，而且感觉针对那个进行训练更容易。

**Aman** `[02:07:56]`: I think we might get Field&#8217;s Medal before AGI.

> **译**：Aman：我认为我们很有可能在 AGI 之前就获得菲尔兹奖。

**Sualeh** `[02:07:59]`: I mean, I&#8217;d be very happy. I&#8217;d be very happy. But I don&#8217;t know if I&#8230; I think 2028, 2030.

> **译**：Sualeh：我的意思是，我会非常高兴。我会非常高兴。但我不知道我是不是……我认为是 2028 年、2030 年。

**Lex** `[02:07:59]`: For Field&#8217;s Medal?

> **译**：Lex：为了菲尔兹奖？

**Sualeh** `[02:08:09]`: Field&#8217;s Medal.

> **译**：Sualeh：菲尔兹奖。

**Lex** `[02:08:11]`: All right. It feels like forever from now, given how fast things have been going.

> **译**：Lex：好吧。考虑到事情进展的速度，感觉这像是遥远的未来。

## Scaling laws

**** `[02:08:17]`: Speaking of how fast things have been going, let&#8217;s talk about scaling laws. So for people who don&#8217;t know, maybe it&#8217;s good to talk about this whole idea of scaling laws. What are they, where&#8217;d you think stand, and where do you think things are going?

**Aman** `[02:08:34]`: I think it was interesting. The original scaling laws paper by open AI was slightly wrong. Because I think of some issues they did with learning right schedules. And then Chinchilla showed a more correct version. And then from then people have again deviated from doing the compute optimal thing. Because people start now optimizing more so for making the thing work really well given an inference budget.

> **译**：Aman：我觉得这很有意思。OpenAI 最初的缩放定律论文有点小错误。因为我认为他们在处理学习率调度时出了一些问题。然后 Chinchilla 提出了一个更正确的版本。再然后，人们又偏离了做计算最优的事情。因为现在大家开始更多地优化如何在给定推理预算的情况下让系统运行得更好。

**** `[02:08:59]`: And I think there are a lot more dimensions to these curves than what we originally used, of just compute number of parameters and data. Like inference compute is the obvious one. I think context length is another obvious one. So let&#8217;s say you care about the two things of inference compute and then context window, maybe the thing you want to train, is some kind of SSM. Because they&#8217;re much, much cheaper and faster at super, super long context. And even if, maybe it was 10 X more scaling properties during training, meaning you spend 10 X more compute to train the thing to get the same level of capabilities, it&#8217;s worth it. Because you care most about that inference budget for really long context windows. So it&#8217;ll be interesting to see how people play with all these dimensions.

**Lex** `[02:09:47]`: So yeah, I mean you speak to the multiple dimensions, obviously. The original conception was just looking at the variables of the size of the model as measured by parameters, and the size of the data as measured by the number of tokens, and looking at the ratio of the two.

> **译**：Lex：所以，是的，我的意思是你们从多个维度进行了探讨，很明显。最初的构想只是着眼于模型规模（以参数量衡量）以及数据规模（以 token 数量衡量）这两个变量，并观察两者的比例。

**Aman** `[02:09:59]`: Yeah.

**Lex** `[02:10:00]`: And it&#8217;s kind of a compelling notion that there is a number, or at least a minimum. And it seems like one was emerging. Do you still believe that there is a kind of bigger is better?

> **译**：Lex：而且，有一个数字，或者说至少有一个最小值，这种观点挺引人入胜的。而且似乎确实正在出现这样一个数字。你们现在还相信“越大越好”这种观点吗？

**Aman** `[02:10:15]`: I mean I think bigger is certainly better for just raw performance.

> **译**：Aman：我的意思是，我认为就纯粹的性能而言，越大肯定是越好的。

**Sualeh** `[02:10:21]`: And raw intelligence.

> **译**：Sualeh：还有纯粹的智能。

**Aman** `[02:10:22]`: And raw intelligence. I think the path that people might take, is&#8230; I&#8217;m particularly bullish on distillation. And how many knobs can you turn to, if we spend a ton, ton of money on training, get the most capable cheap model. Really, really caring as much as you can. Because the naive version of caring as much as you can about inference time compute, is what people have already done with the Llama models. Or just over-training the shit out of 7B models on way, way, way more tokens than is essential optimal.

> **译**：Aman：还有纯粹的智能。我认为大家可能会采取的路径是……我特别看好蒸馏（distillation）。如果你花一大笔一大笔钱去训练，能够调动多少旋钮来获得最强、最便宜的模型？这是极其、极其关注的重点。因为对推理时计算（inference time compute）给予极端关注的朴素版本，就是大家在 Llama 模型上已经做过的事情；或者说，用远超最优数量的 token，对 7B 模型进行极其密集的过度训练。

**** `[02:10:54]`: But if you really care about it, maybe the thing to do is what Gamma did, which is let&#8217;s not just train on tokens, let&#8217;s literally train on minimizing the KL divergence with the distribution of gemma 27B, right? So knowledge distillation there. And you&#8217;re spending the compute of literally training this 27 billion parameter model on all these tokens, just to get out this, I don&#8217;t know, smaller model.

**Lex** `[02:11:20]`: And the distillation gives you just a faster model, smaller means faster.

> **译**：Lex：而蒸馏能给你一个更快的模型，更小就意味着更快。

**Aman** `[02:11:23]`: Yeah. Distillation in theory is, I think, getting out more signal from the data that you&#8217;re training on. And it&#8217;s perhaps another way of getting over, not completely over, but partially helping with the data wall. Where you only have so much data to train on, let&#8217;s train this really, really big model on all these tokens and we&#8217;ll distill it into this smaller one. And maybe we can get more signal per token for this much smaller model than we would&#8217;ve originally if we trained it.

> **译**：Aman：是的。从理论上讲，蒸馏可以从你训练的数据中提取出更多的信号。这也许是克服——不能完全克服，但部分缓解——数据墙（data wall）的另一种方式。在只有有限数据可供训练的情况下，让我们用所有这些 token 来训练这个非常、非常大的模型，然后把它蒸馏成这个较小的模型。也许对于这个小得多的模型，我们可以比最初直接训练它时获得更多的每 token 信号。

**Lex** `[02:11:51]`: So if I gave you $10 trillion, how would you spend it? I mean you can&#8217;t buy an island or whatever. How would you allocate it in terms of improving the big model versus maybe paying for HF in the RLHF? Or-

> **译**：Lex：那么，如果我给你 10 万亿美元，你会怎么花？我的意思是，你不能去买个岛什么的。在提升大模型与支付 RLHF 中的人类反馈（HF）等成本之间，你会如何分配资金？或者——

**Aman** `[02:12:09]`: Yeah, yeah. I think there&#8217;s a lot of these secrets and details about training these large models that I just don&#8217;t know, and are only privy to the large labs. And the issue is, I would waste a lot of that money if I even attempted this, because I wouldn&#8217;t know those things. Suspending a lot of disbelief and assuming you had the know- how, or if you&#8217;re saying you have to operate with the limited information you have now-

> **译**：Aman：是的，是的。我认为关于训练这些大模型有很多秘密和细节，我是不知道的，只有大型实验室才掌握。问题是，如果我尝试这么做，我会浪费很多钱，因为我不知道那些事情。如果悬置许多怀疑，假设你拥有这些专业知识，或者如果你说你必须在目前掌握的有限信息下运作——

**Lex** `[02:12:37]`: No, no, no. Actually, I would say you swoop in and you get all the information, all the little heuristics, all the little parameters, all the parameters that define how the thing is trained.

> **译**：Lex：不，不，不。实际上，我会说你直接介入，然后获取所有信息、所有小小的启发式方法（heuristics）、所有小参数，以及定义这个东西如何训练的所有参数。

**Aman** `[02:12:49]`: Mm-hmm.

**Lex** `[02:12:50]`: If we look in how to invest money for the next five years in terms of maximizing what you called raw intelligence-

> **译**：Lex：如果我们着眼于未来五年如何投资资金，以最大化你所说的“纯粹智能”——

**Sualeh** `[02:12:57]`: I mean, isn&#8217;t the answer really simple? You just try to get as much compute as possible. At the end of the day all you need to buy, is the GPUs. And then the researchers can find all&#8230; You can tune whether you want to pre-train a big model or a small model.

> **译**：Sualeh：我的意思是，答案不是很简单吗？你只需要尽可能多地获取算力。归根结底，你需要买的只有 GPU。然后研究人员就能找到所有……你可以调整你是想预训练一个大模型还是一个小模型。

**Aman** `[02:13:15]`: Well this gets into the question of are you really limited by compute and money, or are you limited by these other things?

> **译**：Aman：嗯，这就引出了一个问题：你究竟是受限于算力和金钱，还是受限于其他因素？

**Sualeh** `[02:13:22]`: I&#8217;m more privy to Arvid&#8217;s belief that we&#8217;re sort of idea-limited, but there&#8217;s always that like-

> **译**：Sualeh：我更倾向于 Arvid 的看法，即我们受到创意（ideas）的限制，但总是有那种——

**Arvid** `[02:13:27]`: But if you have a lot of compute, you can run a lot of experiments.

> **译**：Arvid：但如果你有很多算力，你就可以运行很多实验。

**Lex** `[02:13:32]`: So you would run a lot of experiments versus use that compute to trend a gigantic model?

> **译**：Lex：所以你会运行很多实验，而不是把这些算力用来训练一个极其巨大的模型？

**Arvid** `[02:13:38]`: I would, but I do believe that we are limited in terms of ideas that we have.

> **译**：Arvid：我会的，但我确实相信我们在拥有的创意方面是受限的。

**Aman** `[02:13:44]`: I think yeah, because even with all this compute and all the data you could collect in the world, I think you really are ultimately limited by not even ideas, but just really good engineering. Even with all the capital in the world, would you really be able to assemble&#8230; There aren&#8217;t that many people in the world who really can make the difference here. And there&#8217;s so much work that goes into research that is just pure, really, really hard engineering work. As a very hand-wavy example, if you look at the original Transformer paper, how much work was joining together a lot of these really interesting concepts embedded in the literature, versus then going in and writing all the codes, maybe the CUDA kernels, maybe whatever else. I don&#8217;t know if it ran them GPUs or TPUs. Originally such that it actually saturated the GPU performance. Getting GNOME Azure to go in and do all this code. And GNOME is probably one of the best engineers in the world.

> **译**：Aman：我想是的，因为即使拥有世界上所有的算力和你可以收集的所有数据，我认为你最终真正受到的限制甚至不是创意，而仅仅是真正优秀的工程能力。即使拥有世界上所有的资本，你真的能够组建……世界上真正能在这里发挥作用的人并不多。研究中投入的大量工作纯粹是真正、真正极其硬核的工程工作。举一个非常笼统的例子，如果你看看最初的 Transformer 论文，把文献中嵌入的许多这些非常有趣的概念结合起来，和接着进去编写所有的代码、可能是 CUDA 内核、或者其他任何东西相比，有多少工作量？我不知道它是在 GPU 还是 TPU 上运行的。最初的代码要能真正饱和地发挥 GPU 的性能，让像 GNOME Azure 这样的人进去完成所有这些代码。而 GNOME 可能是世界上最好的工程师之一。

**** `[02:14:43]`: Or maybe going a step further, like the next generation of models, having these things&#8230; Like getting model parallelism to work, and scaling it on thousands of, or maybe tens of thousands of V100s, which I think GBDE-III may have been. There&#8217;s just so much engineering effort that has to go into all of these things to make it work. If you really brought that cost down to maybe not zero, but just made it 10 X easier, made it super easy for someone with really fantastic ideas, to immediately get to the version of the new architecture they dreamed up, that is getting 50, 40% utilization on their GPUs, I think that would just speed up research by a ton.

**Sualeh** `[02:15:27]`: I mean I think if you see a clear path to improvement, you should always take the low-hanging fruit first, right? I think probably OpenAI and all the other labs that did the right thing to pick off the low-hanging fruit. Where the low-hanging fruit is like, you could scale up to a GPT-4.25 scale and you just keep scaling, and things keep getting better. And as long as&#8230; There&#8217;s no point of experimenting with new ideas when everything is working. And you should sort of bang on and to try to get as much as much juice out of the possible. And then maybe when you really need new ideas for&#8230; I think if you&#8217;re spending $10 trillion, you probably want to spend some&#8230; Then actually reevaluate probably your idea a little bit at that point.

> **译**：Sualeh：我的意思是，如果你看到一条清晰的改进路径，你应该总是先摘取低垂的果实（low-hanging fruit），对吧？我想 OpenAI 和其他所有实验室大概都做了正确的事情，先摘取低垂的果实。低垂的果实就像是：你可以扩展到 GPT-4.25 的规模，然后你继续扩大规模，事情就会不断变好。只要……当一切都在运作时，没有必要去试验新创意。你应该全力以赴，尽可能地榨取所有价值。然后也许当你们真正需要新创意来……如果你花了 10 万亿美元，你可能想花一部分……那么在那个时候，你实际上可能会重新评估一下你的创意。

**Aman** `[02:16:15]`: I think all of us believe new ideas are probably needed to get all the way there to AGI. And all of us also probably believe there exist ways of testing out those ideas at smaller scales, and being fairly confident that they&#8217;ll play out. It&#8217;s just quite difficult for the labs in their current position to dedicate their very limited research and engineering talent to exploring all these other ideas, when there&#8217;s this core thing that will probably improve performance for some decent amount of time.

> **译**：Aman：我想我们所有人都相信，要一路走到 AGI，可能需要新的创意。而且我们所有人大概也相信，存在着在较小规模上测试这些创意的途径，并且有相当大的信心它们会起作用。只是对于处于目前位置的实验室来说，当有一个核心事物可能在相当长的一段时间内持续提升性能时，要将他们非常有限的研究和工程人才投入到探索所有这些其他创意中，是相当困难的。

## The future of programming

**Lex** `[02:16:56]`: But also, these big labs like winning. So they&#8217;re just going wild. Okay, so big question, looking out into the future: You&#8217;re now at the center of the programming world. How do you think programming, the nature of programming changes in the next few months, in the next year, in the next two years and the next five years, 10 years?

> **译**：Lex：但同时，这些大实验室喜欢赢。所以他们正在大干快上。好吧，这是一个宏大的问题，展望未来：你现在处于编程世界的中心。你认为在接下来的几个月、一年、两年、五年、十年里，编程以及编程的本质会发生怎样的变化？

**Michael** `[02:17:20]`: I think we&#8217;re really excited about a future where the programmer is in the driver&#8217;s seat for a long time. And you&#8217;ve heard us talk about this a little bit, but one that emphasizes speed and agency for the programmer and control. The ability to modify anything you want to modify, the ability to iterate really fast on what you&#8217;re building. And this is a little different, I think, than where some people are jumping to in the space, where I think one idea that&#8217;s captivated people, is can you talk to your computer? Can you have it build software for you? As if you&#8217;re talking to an engineering department or an engineer over Slack. And can it just be this sort of isolated text box? And part of the reason we&#8217;re not excited about that, is some of the stuff we&#8217;ve talked about with latency, but then a big piece, a reason we&#8217;re not excited about that, is because that comes with giving up a lot of control.

> **译**：Michael：我认为我们真的很期待这样一个未来：程序员在很长一段时间内都坐在驾驶座上。你们听我们谈论过这一点，但这是一个强调程序员的速度、自主性（agency）以及控制力的未来。能够修改你想修改的任何东西，能够在你正在构建的东西上进行极速迭代。这与我认为某些人正在涉足该领域的方向有点不同，我认为有一个吸引了人们的观点是：你能跟你的计算机对话吗？你能让它为你构建软件吗？就好像你在跟一个工程部门或 Slack 上的某个工程师对话一样。它能不能只是这种孤立的文本框？我们不兴奋的部分原因是我们讨论过的延迟问题，但很大一部分原因是我们不兴奋的另一个原因，是因为那伴随着放弃大量的控制权。

**** `[02:18:19]`: It&#8217;s much harder to be really specific when you&#8217;re talking in the text box. And if you&#8217;re necessarily just going to communicate with a thing like you would be communicating with an engineering department, you&#8217;re actually advocating tons of really important decisions to this bot. And this kind of gets at, fundamentally, what engineering is. I think that some people who are a little bit more removed from engineering might think of it as the spec is completely written out and then the engineers just come and they just implement. And it&#8217;s just about making the thing happen in code and making the thing exist. But I think a lot of the best engineering, the engineering we enjoy, involves tons of tiny micro decisions about what exactly you&#8217;re building, and about really hard trade-offs between speed and cost and just all the other things involved in a system. As long as humans are actually the ones designing the software and the ones specifying what they want to be built, and it&#8217;s not just like company run by all AIs, we think you&#8217;ll really want the human in a driver&#8217;s seat dictating these decisions.

**** `[02:19:26]`: And so the jury&#8217;s still out on what that looks like. I think that one weird idea for what that could look like, is it could look like you can control the level of abstraction you view a code base at. And you can point at specific parts of a code base that&#8230; Like, maybe you digest a code base by looking at it in the form of pseudocode. And you can actually edit that pseudocode too, and then have changes get made down at the sort of formal programming level. And you can gesture at any piece of logic in your software component of programming. You keep the inflow text editing component of programming, you keep the control of, you can even go down into the code, you can go at higher levels of abstraction, while also giving you these big productivity gains.

**Lex** `[02:20:14]`: It&#8217;d be nice if you can go up and down the abstraction stack.

> **译**：Lex：如果你能上下穿梭抽象栈，那就太好了。

**Michael** `[02:20:18]`: Yeah. And there are a lot of details to figure out there that&#8217;s sort of like a fuzzy idea. Time will tell if it actually works. But these principles of control and speed in the human in the driver&#8217;s seat, we think are really important. We think for some things like Arvid mentioned before, for some styles of programming, you can hand it off chatbot-style. If you have a bug that&#8217;s really well specified. But that&#8217;s not most of programming, and that&#8217;s also not most of the programming we think a lot of people value.

> **译**：Michael：是的。那里还有很多细节需要琢磨，这目前还算是一个比较模糊的想法。它到底能不能行得通，时间会给出答案。但我们认为，将控制权和速度掌握在人类手中的这些原则至关重要。就像 Arvid 之前提到的那样，对于某些类型的编程任务，如果你有一个描述得非常清楚的 Bug，你确实可以像使用聊天机器人那样直接把任务交出去。但这并不是编程的全部，也不是我们认为许多人所珍视的那种编程方式。

**Lex** `[02:20:43]`: What about the fundamental skill of programming? There&#8217;s a lot of people, like young people right now kind of scared, because they love programming, but they&#8217;re scared about, &#8220;Will I be able to have a future if I pursue this career path?&#8221; Do you think the very skill of programming will change fundamentally?

> **译**：Lex：那么编程这项核心技能本身呢？现在有很多人，比如很多年轻人，内心其实有点恐慌，因为他们热爱编程，但又担心：“如果我走这条职业道路，我以后还能有未来吗？”你们认为编程本身的技能会发生根本性的变化吗？

**Michael** `[02:21:04]`: I actually think this is a really, really exciting time to be building software. We remember what programming was like in 2013, 2012, whatever it was. And there was just so much more cruft and boilerplate and looking up something really gnarly. And that stuff still exists. It&#8217;s definitely not at zero. But programming today is way more fun than back then. It&#8217;s like we&#8217;re really getting down to the delight concentration. And all the things that really draw people to programming, for instance, this element of being able to build things really fast and speed and also individual control, all those are just being turned up a ton.

> **译**：Michael：我其实觉得现在是编写软件一个非常、非常令人兴奋的时代。我们还记得 2013 年、2012 年或者那个时候的编程是什么样子的。当时有那么多繁文缛节、样板代码，还要去查阅各种奇奇怪怪、极其棘手的问题。虽然这些东西现在依然存在，也绝对没有完全消失，但今天的编程比过去有趣得多。这就好比我们正在不断提炼纯粹的乐趣，而那些真正吸引人们投身编程的事物——例如能够极速构建产品的能力、速度感以及个人的掌控感——现在都被大大放大了。

**** `[02:21:49]`: And so I think it&#8217;s going to be a really, really fun time for people who build software. I think that the skills will probably change too. I think that people&#8217;s taste and creative ideas will be magnified. And it will be maybe less, a little bit, about boilerplate text editing. Maybe even a little bit less about carefulness, which I think is really important today if you&#8217;re a programmer. I think it&#8217;ll be a lot more fun.

**Lex** `[02:22:13]`: What do you guys think?

> **译**：Lex：你们大家怎么看？

**Arvid** `[02:22:15]`: I agree. I&#8217;m very excited to be able to change&#8230; One thing that happened recently, was we wanted to do a relatively big migration to our code base. We were using AsyncLocalStorage in Node.js, which is known to be not very performant, and we wanted to migrate to a context object. And this is a big migration and affects the entire code base. [inaudible 02:22:38] and I spent, I don&#8217;t know, five days working through this, even with today&#8217;s AI tools. And I am really excited for a future where I can just show a couple of examples and then the AI applies that to all of the locations. And then it highlights, &#8220;Oh, this is a new example, what should I do?&#8221; And then I show exactly what to do there. And then that can be done in 10 minutes. And then you can iterate much, much faster. Then you don&#8217;t have to think as much upfront and stand at the blackboard and think, &#8220;Exactly how are we going to do this, because the cost is so high?&#8221; But you can just try something first and you realize, &#8220;Oh, this is not actually exactly what I want.&#8221; And then you can change it instantly again after. And so yeah, I think being a programmer in the future is going to be a lot of fun.

> **译**：Arvid：我完全同意。我非常高兴能够改变……最近发生的一件事是，我们想要对代码库进行一次相对较大的重构。我们当时在 Node.js 中使用的是 AsyncLocalStorage，众所周知它的性能不太好，我们希望能将其迁移到一个上下文对象（context object）上。这是一个影响整个代码库的大型重构。（听不清 02:22:38）我和另外一个人花了我不知道多少时间，大概五天吧，一直在处理这件事，哪怕用了当今最好的 AI 工具也是如此。我非常期待未来的到来：到那时，我只需要展示几个示例，然后 AI 就能把这些改动应用到所有相关的代码位置。接着它会高亮显示：“噢，这里有一个新的示例，我该怎么处理？”然后我再明确告诉它该怎么做。这一切在 10 分钟内就能完成，从而让迭代速度变得极快。这样一来，你就不需要在前期花那么多时间站在黑板前冥思苦想：“我们到底该怎么做，因为这样做的代价太高了。”你可以直接先尝试一番，然后发现：“噢，这其实并不是我真正想要的。”之后你可以立刻再次修改。所以，是的，我觉得未来的程序员会当得非常开心。

**Aman** `[02:23:26]`: Yeah, I really like that point about&#8230; It feels like a lot of the time with programming, there are two ways you can go about it. One is you think really hard, carefully upfront about the best possible way to do it and then you spend your limited time of engineering to actually implement it. But I must refer just getting in the code and taking a crack at seeing how it lays out and then iterating really quickly on that. That feels more fun.

> **译**：Aman：是的，我非常喜欢刚才提到的那一点……感觉很多时候在编程时，你可以走两条不同的路。一条路是你在前期进行深入、仔细的思考，找出最佳的实现方案，然后花你宝贵的工程时间去实际实现它。但另一种更有趣的方式是直接切入代码，试着写一写看看它是怎么布局的，然后在此基础上进行快速迭代。那样感觉更有意思。

**Lex** `[02:23:55]`: Yeah, just speaking to generate the boilerplate, is great. So you just focus on the nuanced, difficult design decisions. Migration, I feel like this is a cool one. It seems like a larger language models is able to basically translate for one program language to another. Or translate, migrate in the general sense of what migrate is. But that&#8217;s in the current moment. So mean the fear has to do with, okay, as these models get better and better, then you&#8217;re doing less and less creative decisions. And is it going to kind of move to a place where you&#8217;re operating in the design space of natural language where natural language is the main programming language? And I guess I could ask that by way of advice. If somebody&#8217;s interested in programming now, what do you think they should learn? You guys started in some Java and I forget the&#8230; Oh, some PHP.

> **译**：Lex：没错，仅仅是生成样板代码就已经非常棒了，这样你就可以专注于那些细微且困难的设计决策。至于代码迁移，我觉得这也是一个很酷的例子。看起来大语言模型基本上能够将一种编程语言翻译成另一种语言，或者广义上完成各种迁移工作。但这是就目前而言。因此大家的担忧在于，随着这些模型变得越来越好，你所需要做的创造性决策就会越来越少。那么，它会不会演变成这样一种状态：你主要在自然语言的设计空间中运作，而自然语言成了主要的编程语言？我想顺便问问你的建议：如果现在有人对编程感兴趣，你们觉得他们应该学些什么？你们当年最初是从 Java 开始的，我还忘了……哦，还有一些 PHP。

**Michael** `[02:23:56]`: PHP.

**Arvid** `[02:23:56]`: PHP.

**Michael** `[02:24:53]`: Objective-C.

> **译**：Michael：Objective-C。

**Lex** `[02:24:54]`: Objective-C. There you go. I mean in the end, we all know JavaScript was going to win and not TypeScript. It&#8217;s going to be like vanilla JavaScript. It&#8217;s just going to eat the world and maybe live with PHP. And I mean it also brings up the question of, I think Don Knuth has this idea that some percent of the population is geeks, and there&#8217;s a particular kind of psychology in mind required for programming. And it feels like more and more that expands the kind of person that should be able to, can do great programming, might expand.

> **译**：Lex：Objective-C，原来如此。我的意思是，到头来，我们都知道最后胜出的是 JavaScript 而不是 TypeScript。它将会像是原生的纯 JavaScript（vanilla JavaScript），它将吞噬整个世界，或许还会和 PHP 共存。这也引发了一个问题，我想唐·高德（Don Knuth）曾有过这样的观点：人口中有一定比例的人是极客，编程需要一种特定的心理特质。而现在感觉，这种能够胜任并做出伟大编程工作的人群范围正在不断扩大。

**Aman** `[02:25:32]`: I think different people do programming for different reasons. But I think the true, maybe the best programmers, are the ones that really love, just absolutely love programming. For example, there are folks on our team who literally when they get back from work, they go and then they boot up cursor and then they start coding on their side projects for the entire night. And they stay up until 3:00 a.m. doing that. And when they&#8217;re sad, they said, &#8220;I just really need to code.&#8221; And I think there&#8217;s that level of programmer where this obsession and love of programming, I think makes, really, the best programmers. And I think these types of people will really get into the details of how things work.

> **译**：Aman：我觉得不同的人出于不同的原因进行编程。但或许真正最优秀的程序员，是那些真正热爱、绝对热爱编程的人。例如，我们团队里有些人，下班回家后 literalmente（字面意思）会直接打开 Cursor，然后一整晚都在搞自己的副业项目。他们会为了这个熬夜到凌晨三点。当他们感到难过时，他们会说：“我真的太需要写会代码了。”我觉得正是这种级别的痴迷与对编程的热爱，才造就了真正最优秀的程序员。而且我觉得这类人会真正去深入钻研事物运作的细节。

**Lex** `[02:26:29]`: I guess the question I&#8217;m asking, that exact programmer, let&#8217;s think about that person. When the super tab, the super awesome praise be the tab succeeds, and you keep pressing tab-

> **译**：Lex：我想我所要问的是，针对那种正宗的程序员，让我们来想一想这样一个人。当超级 Tab——这个无比强大、赞美归于 Tab 的功能——成功运作，而你不断地按 Tab 键时——

**Sualeh** `[02:26:42]`: That person in the team loves cursor tab more than anybody else, right?

> **译**：Sualeh：团队里那个人比任何人都更喜欢 Cursor Tab，对吧？

**Arvid** `[02:26:45]`: Yeah. And it&#8217;s also not just&#8230; Pressing tab is just pressing tab. That&#8217;s the easy way to say it in the catchphrase. But what you&#8217;re actually doing when you&#8217;re pressing tab, is that you&#8217;re injecting intent all the time while you&#8217;re doing it. Sometimes you&#8217;re rejecting it, sometimes you&#8217;re typing a few more characters. And that&#8217;s the way that you&#8217;re sort of shaping the things that&#8217;s being created. And I think programming will change a lot to just, &#8220;What is it that you want to make?&#8221;

> **译**：Arvid：是的。而且这不仅仅是……按 Tab 键本身就只是按 Tab 键，这是在口号里最简单的说法。但当你按 Tab 时，你实际在做的是在不断地注入你的意图。有时你会拒绝它，有时你会多敲几个字符。这就是你塑造正在创造的事物的方式。我认为编程在很大程度上会转变成：“你究竟想要创造什么？”

**Sualeh** `[02:27:17]`: It&#8217;s sort of higher bandwidth. The communication to the computer just becomes higher and higher bandwidth as opposed to just typing as much lower bandwidth than communicating intent.

> **译**：Sualeh：这可以说是更高的带宽。相比于仅仅靠打字这种低带宽的沟通方式，与计算机沟通的带宽变得越来越高，而这正是为了传达意图。

**Lex** `[02:27:27]`: I mean, this goes to your manifesto titled Engineering Genius. &#8220;We are an applied research lab building extraordinary productive human AI systems.&#8221; So speaking to this hybrid element.

> **译**：Lex：我的意思是，这正好印证了你们那篇题为《工程天才》（Engineering Genius）的宣言：“我们是一家致力于构建具有非凡生产力的人机 AI 系统的应用研究实验室。”这正是对这种人机混合元素的诠释。

**** `[02:27:41]`: &#8220;To start, we&#8217;re building the engineer of the future, a human AI programmer that&#8217;s an order of magnitude more effective than any one engineer. This hybrid engineer will have effortless control over their code base and no low entropy keystrokes. They will iterate at the speed of their judgment, even in the most complex systems. Using a combination of AI and human ingenuity they will outsmart and out engineer the best pure AI systems. We are a group of researchers and engineers.

**** `[02:28:12]`: We build software and models to invent at the edge of what&#8217;s useful and what&#8217;s possible. Our work has already improved the lives of hundreds of thousands of programmers.&#8221;

**** `[02:28:21]`: And on the way to that, we&#8217;ll at least make programming more fun. So thank you for talking today.

**Arvid** `[02:28:26]`: Thank you.

> **译**：Arvid：谢谢。

**Michael** `[02:28:27]`: Thanks for having us.

> **译**：Michael：谢谢邀请我们来做客。

**Aman** `[02:28:27]`: Thank you.

> **译**：Aman：谢谢。

**Sualeh** `[02:28:28]`: Thank you.

> **译**：Sualeh：谢谢。

**Lex** `[02:28:29]`: Thanks for listening to this conversation with Michael, Sualeh, Arvid and Aman. To support this podcast. Please check out our sponsors in the description. And now let me leave you with a random, funny and perhaps profound programming code I saw on Reddit. Nothing is as permanent as a temporary solution that works. Thank you for listening and hope to see you next time.

> **译**：Lex：感谢收听本期与 Michael、Sualeh、Arvid 和 Aman 的对话。为了支持本播客，请查看简介中的赞助商信息。最后，我想用我在 Reddit 上看到的一段随机、有趣且或许寓意深远的程序员金句来结束本期节目：世上没有比一个能跑通的临时方案更永久的东西了。感谢收听，我们下期再见。

## About Lex Fridman
