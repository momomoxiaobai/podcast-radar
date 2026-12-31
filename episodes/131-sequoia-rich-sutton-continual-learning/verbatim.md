# Rich Sutton and Khurram Javed: Why AI Models Stop Learning, and How to Start It Again · 100% 完整逐字稿（英文原声实录）

> **原视频**：[YouTube 原片](https://www.youtube.com/watch?v=xH7U7w9Qzlo) · 节目 *Sequoia Training Data* · 时长约 `53 分钟` · 原发布 `2026-08-18`
>
> **实录说明**：本页完整保留 *Sequoia Training Data* 官方播客原声逐句转写（零删节，共 692 条带时间戳语句；注：播客音频若含少量开场/中插口播，与 YouTube 视频时间轴可能存在数秒至数分钟偏移）。点击任意 `[MM:SS]` 可直接定位播放，上方支持关键词高亮检索及 `中英对照 / 仅中文 / 仅英文` 切换。中文核心提炼见 [[tab:digest|精华摘要]]，深度图文精编见 [[tab:transcript|精编文稿]]，人物与术语索引见 [[tab:glossary|人物与术语]]。

## 第 1 节（00:00 – 00:15）

<figure>
  <img src="assets/cover.jpg" alt="Sequoia Training Data 访谈现场：Rich Sutton and Khurram Javed: Why AI Mo">
  <figcaption>演播室现场实景：<strong>Sequoia Training Data · Rich Sutton and Khurram Javed: Why AI Models Stop Learn</strong></figcaption>
</figure>

[00:00](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=0s) People think I have a radical point of view sometimes. They start questions saying how what I'm thinking is so different from everyone else. I don't see it that way at all. I see it as like I'm thinking the ordinary way. just everyone else, it's thinking a bit weird. And I mean that, like, you know, it's just the recent times people are thinking weird, before there was all this AI craziness. Uh, you talk about, you wouldn't have to say continual learning because it wouldn't make any sense to talk about learning that wasn't continual.

> **译**：人们有时会觉得我的观点很激进。他们提问时一开口就会说，我的想法和别人是多么不同。但我完全不这么看。我觉得自己的想法才是最平常的，只是其他人的想法有点奇怪。我是认真的，要知道，只是最近这阵子大家的想法才变得奇怪；在出现这一系列 AI 热潮之前，你根本不需要特地去说“持续学习”，因为谈论“不持续的学习”本身就毫无意义。

[00:30](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=30s) All learning is continual. We always act and we learn. That's just the normal way of thinking. I'm not weird. The field is weird to feel they need to call it continual learning. It's just learning. We are honored to have the great Rich Sutton with us here today. Rich, you invented reinforcement learning. You wrote the seminal textbook. You're the key students in the field, folks like Dave Silver, you wrote the essay, the bitter lesson that I believe is the Bible of the field, and you have just been one of the greats in propelling the field forward.

> **译**：所有的学习都是持续的。我们总是在行动，也在学习。这本就是正常的思维方式。奇怪的不是我，而是这个领域居然觉得需要把它叫做“持续学习”——它本来就是学习。今天我们非常荣幸地请到了伟大的 Rich Sutton。Rich，你开创了强化学习，撰写了那本奠基性的教科书，培养了像 Dave Silver 这样该领域的核心学者，还写下了在我看来堪称领域圣经的文章《苦涩的教训》，你一直是推动这个领域向前发展的伟大先驱之一。

[01:19](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=79s) So thank you for taking the time to join us today. Rich is joined by Kuram Javed, his co-founder, and former student from the University of Alberta. The 2 of you have set off to found Oak Lab. I'm very excited to talk to you about that today. So for today's session, we're going to start talking about the bitter lesson, the state of the world as we know it today. Whether LLMs will get us there or not. And then we're going to transition to start talking about your resource agenda and your plan for oak. Rich, maybe take us back.

> **译**：非常感谢你们今天抽空参加我们的节目。与 Rich 一同到场的还有他的联合创始人、同时也是他在阿尔伯塔大学时期的学生 Khurram Javed。你们两人共同创立了 Oak Lab，今天能和你们聊聊这件事我非常兴奋。在今天的节目中，我们会先从《苦涩的教训》、我们如今所知的行业现状，以及 LLM 究竟能否带我们到达终点聊起，然后再转而讨论你们的研究议程以及对 Oak 的规划。Rich，或许你可以先带我们回顾一下。

[01:48](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=108s) I was gonna start with a bitter lesson, but I actually want to start earlier than that. Decades ago, you decided to dedicate your career to reinforcement learning to deep reinforcement learning in particular, and you established the University of Alberta as a bastion of that. Back when, I think the field was very much in its infancy. What gave you the conviction to do that? What else are you gonna do? We're trying to figure out the mind and learning is a central part of the mind, and having a goal is a central part of the mind, central part of intelligence.

> **译**：我本来打算从《苦涩的教训》聊起，但其实我想从更早的时候开始。几十年前，你决定将自己的职业生涯奉献给强化学习，尤其是深度强化学习，并把阿尔伯塔大学打造成了这一领域的重镇。回想当年，我觉得这个领域还处于非常早期的萌芽阶段。是什么给了你那样做的信念？不然还能做什么呢？我们是在试图弄明白心智的奥秘，而学习是心智的核心部分，拥有目标同样是心智的核心部分，也是智能的核心部分。

[02:22](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=142s) Yeah, so I was just doubling down on what I was always thinking. Did people think you were crazy at the time? Um, It was a winter. It was an AI winter. What year was? It was in 2003. Okay. And it's kind of crazy, actually, the truth, because I was like really sick. I was dying. I was actually dying of cancer in 2003 and but I wasn't quite dead, you know, I've been trying for a number of years. And I wasn't dead asking another remission. And so, so I said, well, I'm not dying. I haven't succeeded in dying. So I might as well, you know, it's going on long enough.

> **译**：是的，所以我只是在自己一直以来坚信的方向上加倍投入。当时人们觉得你疯了吗？嗯，那正值寒冬，是 AI 寒冬。那是哪一年？是在 2003 年。好的。说实话，其实当时也挺疯狂的，因为我那时候病得很重，快要死了。2003 年的时候我确实因癌症濒临死亡，但还没完全死掉，你知道，我跟病魔抗争了好几年，还没死成，又迎来了一次缓解期。于是我说，好吧，我没死，还没“成功”死掉，所以我也干脆，你知道，这情况已经持续够久了。

[03:05](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=185s) I might as well just try to get another job. And so I went to Alberta and started teaching there. And then in the end, I didn't die. It was kind of amazing. because, you know, Yeah, it's like that. I'm joking about it now, but it was quite serious. And, um, it's an even more poignant question. Why? Why did I continue to work on this research stuff when I was, you know, I only had a few months? I would always, Keep reminded what, I think it's Benjamin Franklin is supposed to have said that, you know, if you ever wonder why someone is doing something.

> **译**：我干脆就试着再找份工作好了。于是我去了阿尔伯塔，开始在那里教书。结果到最后，我并没有死。这还挺神奇的，因为，你知道，对，就是这样。我现在拿这事开玩笑，但当时其实非常严重。而且，嗯，这就引出了一个更发人深省的问题：为什么？为什么在我知道自己可能只剩下几个月时间的时候，还要继续做这些研究？我总会想起，我想大概是本杰明·富兰克林说过这样一句话，你知道，如果你想知道为什么有人在做某件事

[03:38](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=218s) It's almost always one of 2 things. It's either habit. Or vanity. Okay? So I think I think it was probably true. Maybe it was a habit to just kept doing what I'd always been was doing, or maybe it was a vanity. I don't know, I think it was more like habit because I was, I was dying. Wow Divine intervention. Yeah, it's always been easy for me to key be very determined. Um, and I'm going to go even longer on this answer. People think I have a radical point of view sometimes. They start questions saying how what I'm thinking is so different from everyone else.

> **译**：几乎总是这两种原因之一：要么是习惯，要么是虚荣心，对吧？所以我觉着这大概是真的。也许是一种习惯，让我只是继续做着我一直在做的事，也许是出于虚荣心。我不知道，我觉得更像是习惯，因为当时我都快死了。哇，简直是天意。是啊，对我来说一直都很容易保持极其坚定的态度。嗯，在这个问题上我想再多说几句。人们有时会觉得我的观点很激进，他们提问时一开口就会说我的想法和大家有多么不同。

[04:16](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=256s) I don't see it that way at all. I see it as like I'm thinking the ordinary way. Just everyone else, it's thinking a bit weird. And I mean that, like, you know, it's just the recent times people are thinking weird. If you look back, what people thought about the mind for, you know, even just a decade, you'll find the kind of thoughts that, you know, learning is important. You've got to have a goal. Um, and, you know, perception is important and we have a, we are, we are low level. we are low-level beings. We are generating actions and perceiving data at a fast speed and yet we have to think at higher levels. And, you know, go back a few, before there was all this AI craziness.

> **译**：我完全不这么看。我觉得自己的思考方式才是寻常的，只是其他人的想法有点奇怪罢了。我是认真的，就是说，只是最近这段时间大家的想法变得奇怪了。如果你回过头看看，哪怕仅仅十年前人们对心智的看法，你就会发现那种共识：学习很重要，你必须得有一个目标，嗯，而且感知很重要，我们是底层的存在——我们在底层以极快的速度生成动作并感知数据，同时又必须在更高的层面上进行思考。而且，回溯到这一切 AI 狂热出现之前的几年里，

[04:59](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=299s) Uh, you talk about, you wouldn't have to say continual learning because it wouldn't make any sense to talk about learning that wasn't continual. All learning is continual. You know, it's not a special phase. We always act and we learn. That's just the normal way of thinking. I'm not weird. The field is weird to feel they need to call it continual learning. It's just learning. I'm not weird. everybody else is. Good, good motto to live by. We're going to have to send out a next post about that. We're very happy that you lived on, where the field is happy that you lived on, and thank you for pushing the French.

> **译**：呃，说到这个，你根本不需要说“持续学习”，因为谈论“不持续的学习”本身就毫无意义。所有的学习都是持续的。你知道，这并不是一个特殊的阶段。我们总是在行动，也在学习。这才是正常的思考方式。我不奇怪，奇怪的是这个领域竟然觉得有必要把它叫做“持续学习”。它就是学习而已。我不奇怪，奇怪的是其他所有人。好，真是值得奉行的人生格言。我们得就这个发一条帖子了。我们非常高兴你挺过来了，整个领域都很高兴你挺过来了，感谢你不断开拓前沿。

[05:36](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=336s) really happy. Thank you for pushing the fence here of AI. really happy and thank you for all of that and push and you've like been able to sort of educate a lot of students who push the frontier as well. That you pick them. How'd you over the last 20, 30 years? Oh, well, you are giving me opportunities to be, uh, to be humble. Like, I like to be humble and point out how all these great decisions are just happened. And it's that, that's the way I feel about students. I don't feel that I choose them very well. I've just sometimes I'm lucky, sometimes I'm unlucky.

> **译**：真的很高兴。感谢你不断推动 AI 的前沿发展。真的很高兴，感谢你所做的一切，而且你还培养了大批同样在推动前沿发展的学生。你是怎么挑选他们的？在过去的二三十年里你是怎么选学生的？哦，好吧，你这又给了我一个表现谦虚的机会。我是说，我喜欢保持谦虚，并指出所有这些重大的决定往往只是自然而然发生的。我对学生的看法也是如此。我不觉得自己很会挑学生，只是有时候运气好，有时候运气不好罢了。

[06:09](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=369s) I don't feel I'm particularly good at picking my students. I'm looking at curve now. I think sometimes you end up with really great ones. David picked David Silver picked me. How is it that I got you, Carl? Yeah, that was also so I finished my master's, not with you. Uh, and I was planning to join industry. And then we were collaborating on a project, which also just started organically. Like there was something I worked on that, which was in a meeting, then they mentioned that I worked on it. So I got pulled into it.

> **译**：我不觉得自己特别擅长挑选学生。我现在正看着 Khurram 呢。我觉得有时候你就是能遇到非常优秀的学生。是 David Silver 选中了我。对了，Khurram，我当初是怎么招到你的？对，那也是——当时我刚读完硕士，并不是跟你读的，呃，而且我本来打算去工业界了。后来我们一起合作了一个项目，那也是自然而然开始的。好像是有个我做过的东西，在一次会议上他们提到我做过这个，于是我就被拉进去了。

[06:41](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=401s) We started collaborating. It went really well. Like, I felt so happy with that collaboration, which also felt really good about it. And then 6 months down the road. We had made some progress and it just made sense to convert that into a thesis proposal. So no point did I apply at no point did I ask. Should you be my PhD advisor? We worked together, then we decided this would be a pretty good thesis. And then, then after that, I applied for PhD. Life works in unexpected ways. Uh, take us to 2019. You wrote the bitter lesson, which has become the the mother and tome.

> **译**：我们开始了合作，过程非常顺利。就是说，我对那次合作感到非常开心，而且那次合作让人感觉非常好。大约过了六个月，我们取得了一些进展，顺理成章地就把它转化成了一篇论文开题报告。所以我自始至终既没有正式申请，也没有问过“您能做我的博士生导师吗？”我们就是一起合作，然后觉得这会是一个很不错的博士论文课题。在那之后，我才正式申请了博士项目。人生总是充满意想不到的转折。呃，带我们回到 2019 年吧。你写了《苦涩的教训》（The Bitter Lesson），它如今已经成为了一部当代经典。

[07:16](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=436s) 2019 was a funny time to be writing that piece because ImageNet was 2009. Alpha Go was 2015. What caused you in 2019 to reflect and to write that? Because it was before the current kind of scaling paradigm around large language models had taken off, but it was after deep learning had really proven itself. Well, it was a long time coming, you know, as the bitter lesson expresses. It's something that you can observe for a long time for many decades. And it's definitely at least as much due to the round of symbolic AI, which I lived through.

> **译**：2019年写那篇文章其实是个挺微妙的时间点，因为 ImageNet 是在2009年，AlphaGo 是在2015年。2019年是什么促使你去反思并写下那篇文章的？因为当时围绕大语言模型的这轮规模化范式还没真正兴起，但也正是在深度学习已经真正证明了自己之后。嗯，这其实是酝酿已久的事情，你知道，正如“苦涩的教训”所表达的那样，这是在长达几十年的时间里都能观察到的现象。而且这至少同样源于我亲身经历过的那一轮符号 AI 浪潮。

[07:52](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=472s) It's all about not getting distracted by trying to put in your human knowledge and just paying attention to what the problem needs and how you can scale with computation. I know, I wrote versions of it, at least a year before, and I gave talks. I gave a talk a year before, and, um, it wasn't a particular response to the moment. It was a particular response to my my long experience. Different people trying to think in different ways about how you can make smart systems. What is the essence of the bitter lesson? Yes, you know.

> **译**：核心就在于不要因为试图塞入人类知识而分心，而是只关注问题本身需要什么，以及如何借助计算实现规模化扩展。其实我至少在一年前就写过几个版本，也做过讲座。我一年前就做过一场演讲，呃，那并不是专门针对当时那个节点的回应，而是对我长期经验的专门回应——不同的人都在尝试用不同的方式思考如何打造智能系统。“苦涩的教训”的本质究竟是什么？是的，你知道。

[08:33](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=513s) You know, it may be the phrase that I hear used the most in my meetings these days, is it's bitter lesson pill? Is it not bitter lesson pilled? I would imagine, given the popularity of the phrase, it's probably been torturer than misuse in different ways that you didn't originally intend it. So what do you think? What is the essence of it? And where do you think people go wrong in their in their attempt to understand it? Yeah, you're making me think about X now in my, I recently made a post where I tried to do the, the bitter lesson in 26 words.

> **译**：你知道，现在我在各种会议上听到最多的一句话，大概就是“这算不算信奉了苦涩的教训（bitter lesson pilled）？这算不算没领会苦涩的教训？”我想，考虑到这个词如今这么流行，它大概已经被人们以各种你当初并未打算的方式曲解和滥用了。所以你是怎么看的？它的本质到底是什么？你觉得大家在试图理解它的时候，通常会在哪里走偏？嗯，你这让我想到 X 平台了，我最近发过一条帖子，试着用26个词来概括“苦涩的教训”。

[09:02](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=542s) goes something like, uh, don't be distracted by human knowledge. As AI traditionally has been many times, Instead, focus on learning methods that will scale with computation, like search and like learning. So it's really all about focusing on algorithms and improvements. It's not, it's not saying you don't need fancy algorithms, you need fancy algorithms, but you want fancy items that will scale with scale with computation. Rather than scaling with data. Rather than scaling with human input. Yeah, and then the question, if I can anticipate, um, Yeah, what about large language models?

> **译**：大概内容是这样的，呃，不要像 AI 历史上多次出现过的那样，被人类知识分散注意力。相反，要专注于能随计算量扩展的学习方法，比如搜索和学习。所以真正的关键在于专注于算法及其改进。这并不是说不需要精妙的算法，你是需要精妙算法的，但你想要的是能够随计算量扩展的精妙方法，而不是随数据量扩展，也不是随人类输入扩展。是啊，然后如果我没预判错接下来的问题的话，呃，对，那大语言模型怎么算呢？

[09:52](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=592s) Yeah. Are they consistent or inconsistent with your essay? And I thought about this. and I think there's an ex- there's another ex-post about it, but the conclusion is that it's both a positive example and a negative example of the bitter lesson. First, uh, large language models enabled uh, enormous scaling with computation, and you could just drink in the internet and scale so much. So it was a, as a way of getting a much more capable system just by methods of scale. Then after that, as you go on further, um, it eventually gets limited by that information.

> **译**：对，它们究竟是符合还是违背了你的那篇文章？我仔细思考过这个问题，我想关于这事还有另一条 X 帖子，但结论是，它既是“苦涩的教训”的正面例证，也是反面例证。首先，呃，大语言模型实现了随计算量的巨大规模扩展，你可以直接吸收整个互联网的数据并进行如此大规模的扩展。因此，这成了一种仅仅通过规模化方法就能获得能力强得多的系统的途径。但在那之后，当你继续往前推进时，呃，它最终会受限于这些信息本身。

[10:33](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=633s) The internet is finite, and it's hard to get more examples. And, uh, the world is big and the world is massively bigger than everything we stored are on the internet. And so in the end, it seems like it could be, uh, I guess that would be a positive example of when, you know, we relied too much on human knowledge and it eventually holds us back. Can I just push on this a little bit? Yeah. It seems like a lot of what the foundation model labs are working on right now is synthetic data generation in order to kind of get us beyond the fossil fuel that is the existing human internet. Is synthetic data generation kind of as part of this LLM scaling paradigm? Is that a general method that leverages computation?

> **译**：互联网是有限的，很难获取更多样本。而且，呃，这个世界很大，世界比我们存储在互联网上的一切内容要大得多。所以到头来，这似乎成了一个——我猜这应该算是一个正面印证，说明当我们过度依赖人类知识时，它最终会拖住我们的后腿。我能就这一点稍微追问一下吗？当然。现在各大基础模型实验室正在做的很多工作似乎都是合成数据生成，目的是让我们突破现有的人类互联网这批“化石燃料”的限制。那么，作为这种 LLM 规模化范式一部分的合成数据生成，算是一种利用计算量的通用方法吗？

[11:23](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=683s) No, that's that's just a big mistake. Why? Well, it's such a big, it's such a, maybe it's the next the next big lesson. Um, it's been floating around, uh, Alberta for 5 or 10 years. And we call it the big world perspective or the big world hypothesis. Kuram, who eventually wrote it up as a paper. There's a little paper called the big world hypothesis. The big world is, that the world is incredibly big. There are infinitely many things to learn, and you can have people generating the synthetic data sets, but there would always be more things to learn.

> **译**：不，这完全是个巨大的错误。为什么呢？嗯，这是一个如此重大的……也许这就是下一个重大教训。呃，这个想法已经在阿尔伯塔流传了五到十年。我们称之为“大世界视角”或“大世界假说”。Khurram 最终把它写成了一篇论文，有一篇小论文就叫《大世界假说》。所谓大世界，就是这个世界无比庞大。有无穷无尽的东西需要学习，你可以让人去生成合成数据集，但永远都会有更多东西需要去学。

[12:03](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=723s) And because of that, if you could just learn from experience, if you could remove the humans from the loop, then you would have systems that can do everything because, you know, the word is big, there are many tasks in what we want them to do, and they would be able to do anything by learning from their experience. Going back to the synthetic data question too, uh, who decides what's a good synthetic data and versus the bats and data, because I can write a program that can output a lot of synthetic data, which would hurt programs.

> **译**：正因如此，如果你能直接从经验中学习，能把人类从循环中移除，那么你就能拥有无所不能的系统，因为你知道，这个世界很大，我们想让它们做的任务有很多，而它们通过从经验中学习就能做到任何事。再回到合成数据的问题上，呃，谁来决定什么是好的合成数据、什么是坏的合成数据呢？因为我完全可以写一个程序来输出大量的合成数据，而这会损害程序。

[12:31](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=751s) Right now, I would say humans decide, and that's the bottleneck where, okay, you can have humans deciding how to generate these data sets, but you need human experts who know what's the good data set and what's a bad data set for that approach to scale. So it is bottleneck by humans. Doesn't my loss curve decide, like, how much better did I get with this data set versus that better data set? Right. But if all the engineers open AI anthropic or all the big neolabs, engineers went on vacation, who would generate the synthetic data? That's the question.

> **译**：目前而言，我认为是由人类来决定的，而这正是瓶颈所在——好吧，你可以让人类决定如何生成这些数据集，但为了让这种方法能够规模化，你需要懂得分辨什么是好数据集、什么是坏数据集的人类专家。所以它受限于人类这个瓶颈。难道不是由我的损失曲线来决定的吗，比如用这个数据集相比那个更好的数据集到底提升了多少？没错。但如果 OpenAI、Anthropic 或所有大型新兴实验室的工程师全都去度假了，谁来生成这些合成数据呢？这就是问题所在。

[12:59](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=779s) It doesn't, doesn't come from agents experience. It's not something that the agent is generating itself. Some human has to decide what is the right synthetic there to generate, and that requires human expertise. So for example, if you want a system to do something very challenging from a physics point of view. Maybe you want a drone that flies with echolocation, like a bat, for example. Um, what's the right synthetic data for that? I think you would need to hire domain experts to go figure out what is the right data and generate it and then maybe you would be able to learn from that.

> **译**：它并不来自智能体的经验，也不是智能体自己生成的东西。必须有某个人来决定该生成什么样的正确合成数据，而这需要人类专业知识。举个例子，如果你想让一个系统从物理学的角度完成某个极具挑战性的任务，比如你想要一架像蝙蝠那样靠回声定位飞行的无人机。嗯，对此什么是正确的合成数据呢？我想你得雇佣领域专家去弄清楚什么是正确的数据并把它生成出来，然后也许你才能从中学习。

[13:31](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=811s) But the domain expert has to exist first. So we are bottlenecked by human expertise at that point. But you can have infinite synthetic worlds. The existing world is finite. But let's go back to the echolocation thing, right? That's what I want. I want a drone that can uh, localize yourself and move with echo occasion. If that's my goal. Um, the robot, that is a robot, it's generating its own experience. So it could totally learn from its own experience, but it wouldn't be able to. It doesn't matter how much synthetic data you generate.

> **译**：但前提是这个领域专家必须先存在。所以在这一点上我们受限于人类的专业知识。不过你可以拥有无限个合成世界，而现存的真实世界是有限的。但让我们回到回声定位这件事上来，对吧？这就是我想要的，我想要一架能利用回声定位来确定自身位置并移动的无人机。如果这就是我的目标，嗯，这个机器人——它本身就是个机器人——在不断生成自己的经验，所以它完全可以从自己的经验中学习，但它却做不到，不管你生成多少合成数据都没用。

[14:02](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=842s) It doesn't matter if you generate synthetic data that captures 50 different universes. It would not not allow you to do that task without humans figuring it out first. First, just say it's the synthetic date is wrong. I mean, it won't be correct. It'll be a synthetic world. won't be the real world. And it will matter. The world is incredibly complex. If you write a little program, because this can be a little program that will generate the synthetic data, it'll be a very, it'll be a small world. Hmm. So for example, what's important to me is what's going on in your mind right now.

> **译**：哪怕你生成的合成数据囊括了 50 个不同的宇宙也没用。如果人类没有先把它琢磨出来，它也无法让你完成那个任务。首先，就说这个合成数据本身就是错的——我是说，它不会是准确的，它只会是一个合成世界，而不是真实世界，而这一点至关重要。这个世界极其复杂。如果你写一个小程序——因为生成合成数据的可以只是一个小程序——那它就会是一个非常小的世界。嗯。所以举个例子，对我来说真正重要的是你现在脑子里在想什么。

[14:41](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=881s) Okay, and why don't you're saying, why don't I get some synthetic data? Tell me, what's going on in other people's minds? No, there's no way we can have synthetic data for other people's minds. And other people's minds matter to us. You know, like I talk to you guys about investing today, so I care what you're going on in your minds.

> **译**：好的，你在问，那我为什么不去弄点合成数据呢？那你告诉我，别人脑子里都在想什么？不，我们根本不可能拥有关于别人思想的合成数据。而且别人的想法对我们很重要。你看，比如我今天跟你们聊投资，所以我很关心你们脑子里在想什么。

## 第 2 节（00:15 – 00:30）

<figure>
  <img src="assets/studio-1.jpg" alt="Sequoia Training Data 访谈现场：Rich Sutton and Khurram Javed: Why AI Mo">
  <figcaption>演播室现场实景：<strong>Sequoia Training Data · Rich Sutton and Khurram Javed: Why AI Models Stop Learn</strong></figcaption>
</figure>

[15:00](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=900s) How can I get synthetic data on such a thing? Really, you can't even get synthetic data on anything. You can't get synthetic data on, on how the drone is going to interact with, with its environment, and the physical world, and the, the, the, uh, the friction, and where in the motors of this, of this robot. The world is infinitely complex. And any simulation of it is like, microscopic. The big world hypothesis. Let's say what it is, is that the world is massively more complex than your mind than any agents, any agent.

> **译**：我怎么可能搞到这种东西的合成数据呢？说真的，你甚至在任何事情上都弄不到合成数据。你没法获得关于无人机将如何与环境、物理世界交互的合成数据，也没法获得摩擦力以及这台机器人电机磨损情况的合成数据。世界是无限复杂的，对它的任何模拟都微不足道。所谓“大世界假说”，就是指这个世界比你的头脑、比任何智能体都要复杂得多得多。

[15:36](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=936s) And this is obvious because the world contains many other agents. So, because the world is massively complex, because no way you can do anything like, uh, anything that might claim to be optimal or perfect. You're going to be imperfect, and you have to have approximations, and those approximations will be severe. And so because of that, that is the ultimately the reason why we have to continue learning. If you want to think of it as a reason, um, we have to continue learning because we'll encounter some particular part of this immense world, and we'll have to learn an approximation that's tuned to the part of the world we're in, not to the, all the other parts that we're not in.

> **译**：这一点显而易见，因为世界里还包含着许多其他智能体。所以，正因为世界极其复杂，你绝不可能做出任何自称最优或完美的东西。你注定是不完美的，你必须做近似，而且这种近似会非常粗略。正因如此，这归根结底就是我们必须持续学习的原因。如果你想把它看作一个原因的话，嗯，我们必须持续学习，因为我们会遇到这个庞大世界中的某个特定部分，我们必须学出一个针对当前所处局部世界的近似，而不是针对我们并不身处其中的所有其他部分。

[16:19](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=979s) Yeah. I'm going to push on this one more time. Um, and sorry, I'm being argumentative for the sake of being argumentative, but I'm trying to understand. My understanding is that the newest cohort of self-driving car companies, many of them were primarily trained in SIM, and then they, you know, have to do some, some sort of, uh, post-training, I guess, to make sure they work in the real world, but, but that it's been a very effective pipeline. Yeah. So, I think the important question to ask you is, how many engineers were involved in building that simulation, and are we ready to say that the only problem worth solving are those where we can hire a large team of engineers to 1st make a simulation?

> **译**：嗯，我想就这一点再追问一次。呃，抱歉，我有点为了抬杠而抬杠了，但我确实是想弄明白。据我了解，最新一批自动驾驶汽车公司里，有很多主要都是在仿真环境中训练的，然后它们，你知道的，还得做某种后训练吧，我猜是为了确保在现实世界中也能跑通，但不管怎样，这是一套非常有效的流程。对，所以我认为该问你一个关键问题：搭建那个仿真环境投入了多少工程师？而且我们真的准备好了说，唯一值得解决的问题，就是那些我们能雇一大批工程师先去搭一个仿真环境的问题吗？

[16:58](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=1018s) And I'm sure they had to do multiple iterations, where they made the simulation, they learned in it, they realized there was a simptorial gap that was not acceptable. Then they fixed it. So there is this human in the loop, fixing the simulation. Like they're getting feedback from the real world, humans, and then they are fixing the simulation. Why can't we just remove the human and let the agent do it itself? And then when it actually drives, again, something unexpected will happen. And that's when they just want to learn from experience.

> **译**：而且我敢肯定他们不得不做很多轮迭代：先搭建仿真环境，在里面训练学习，然后意识到存在不可接受的仿真与现实之间的差距，接着再去修补它。也就是说，这里面一直有人类参与其中来修复仿真环境——人类从现实世界拿到反馈，再去修改仿真。为什么我们不能把人类拿掉，让智能体自己来做这件事呢？而且当它真正上路驾驶时，依然会发生意想不到的情况，这时候它们就只能直接从经验中学习了。

[17:24](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=1044s) So your point is there's just so much more data that's going to come from experience, then there possibly can be from humans curating, creating data. Yeah, and I think there is a, there is obviously value in learning from simulation and there is a way of doing it. The Asian can learn a model from its own experience. And when the agent learns it, it's very, it's much better because if the model is incorrect, it can fix it by continuing learning. If the humans are making a simulator, then the model only gets updated when the humans figure out that something is wrong.

> **译**：所以你的意思是，来自经验的数据量要远远多于人类筛选、创造出的数据所能达到的上限。没错，而且我认为从仿真中学习显然也是有价值的，也有可行的做法。智能体可以从自身的经验中学习一个模型，而由智能体自己来学效果要好得多，因为如果模型不准确，它可以通过持续学习来修正。如果是由人类来制作仿真器，那么只有当人类发现哪里出了问题时，模型才会得到更新。

[17:54](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=1074s) So, Yes, planning is important. The agents should learn from simulators, but simulators they make themselves. Okay, I want to move to another part of the bitter lesson, removing human knowledge from your essay, quote, seeking an improvement that makes a difference in the shorter term, researchers seek to leverage their human knowledge of the domain. But the only thing that matters in the long run is the leveraging of computation. And if I, you know, your former student, Dave, uh, with alpha go in alpha 0, For me, that was an example of a triumph of removing human priors.

> **译**：所以，是的，规划很重要。智能体应该从模拟器中学习，但应该是从它们自己构建的模拟器中学习。好，我想转到《苦涩的教训》中的另一部分，也就是你文章里提到的去除人类知识——引用一句：“为了寻求短期内能产生效果的改进，研究者往往会利用自己对该领域的人类知识。但从长远来看，唯一重要的是对计算的利用。”而且我觉得，你知道，你的前学生 Dave，呃，在 AlphaGo 和 AlphaZero 上的工作，对我来说，那就是去除人类先验知识并取得胜利的一个典范。

[18:26](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=1106s) Did that result surprise you, I guess why, why not? Of course, it made me very happy, it made me, you know, feel vindicated. Um, You know, it could have gone either way. It wasn't that, uh, cause, cause prior knowledge can help. You know, there's nothing wrong with prior knowledge. You know, and I say this, right, at the very beginning, at the very beginning of the bitter lesson. I say, there's no reason why there has to be a conflict between prior knowledge and then learning knowledge. You know, you can put some prior in there and then start learning.

> **译**：那个结果让你感到惊讶吗？我想问为什么惊讶，或者为什么不惊讶？当然，它让我非常高兴，让我感觉，你知道，自己的观点得到了印证。嗯，你知道，事情本来可能朝任何一个方向发展。并不是说……呃，因为先验知识确实能起到帮助。你知道，先验知识本身没有任何问题。而且我在《苦涩的教训》的最开头、最开头就说过了。我说，先验知识和随后通过学习获得的知识之间，没有理由非得存在冲突。你知道，你可以先放进一些先验知识，然后再开始学习。

[18:58](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=1138s) There's no reason in principle why these have to be opposed. In fact, they're all about knowledge. You know, life is gaining knowledge and having knowledge. Why are these, how somehow, you know, nature and nurture became enemies. But really, you know, prior learning is what you already, and then you learn more. And it's they should be friends. But as I say, at the beginning of the bitter lesson, in practice, they have been enemies. In practice, people who had an affection for existing human knowledge, ended up, you know, wanting that to win.

> **译**：从原则上讲，这两者没有理由必须对立。事实上，它们都是关于知识的。你知道，生命就是获取知识和拥有知识。为什么这两者，不知怎么地，你知道，就像先天与后天变成了敌人。但实际上，你知道，先验学习就是你已经拥有的东西，然后你再去学习更多，它们本应该是朋友。但就像我在《苦涩的教训》开头所说的那样，在实践中，它们却成了敌人。在实践中，那些对现有的人类知识怀有偏爱的人，最终，你知道，总是希望现有知识能够胜出。

[19:33](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=1173s) And so they wanted to, to minimize or dismiss learning. And so now I'm sure your sense of me is that I'm someone who loves learning and wants to dismiss prior knowledge. Um, But, you know, I'm really, uh, someone who's interested in the mind, the mind is, you have prior knowledge, and then you get more, and then once you've gotten more, then that becomes your prior knowledge as you get more and more and more. And this these 2 things work together. I end up appearing to be, uh, someone who's, who's interested in learning primarily because all the rest of the world is, is, is, is talking about all you need is enough knowledge.

> **译**：因此他们想要尽量减少甚至轻视学习。所以现在，我确定你对我的印象是，我是一个只热爱学习、想要否定先验知识的人。嗯，但你知道，我真正关心的其实是心智——心智的运作方式就是，你先有先验知识，然后获取更多知识，一旦你获取了更多，随着你不断积累得越来越多，这些新知识又会成为你的先验知识。这两件事是协同工作的。我之所以最终看起来像是一个主要只对学习感兴趣的人，是因为世界上其他所有人都在说，你所需要的只是足够多的知识。

[20:14](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=1214s) You don't need to learn. You know, large language models, oh, we're going to put all this knowledge in the age into the system, and the large language model will not learn when it runs. You know, it's talking to people. interacting. It is absolutely, the weights never change. So, you know, I am not the weird one. It's you guys are the weird one that think that that's possible that you could possibly, you know, they claim they can like a PhD level experience an expertise out of something that doesn't learn at all anymore.

> **译**：你不需要学习。你知道，大语言模型就是这样，“哦，我们要把所有这些知识都放进系统里”，然后大语言模型在运行时根本不会学习。你知道，它在和人交谈、互动，但它完全是——权重永远不会改变。所以，你知道，我并不是那个奇怪的人。真正奇怪的是你们这帮人，居然觉得那是可能的——他们居然声称，能从一个完全不再学习的东西里，获得博士级别的经验和专业能力。

[20:43](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=1243s) You know, so, you know, I'm not the weird one. See your recommendations, let it let the algorithms run for a much, much longer period of time before feeding. Continually learn before you feed it data. Or prior data. So drip or drip the prior data along the way, prior knowledge. So both are important. Um, but in the long run, we've got to gain and structure the gaining of new knowledge. That's that's what all that matters in the long run. And as you are doing this, yeah, there'll be some that you had got previously.

> **译**：你知道，所以，你知道，我并不是那个奇怪的人。所以你的建议是，先让算法运行非常、非常长的时间再去喂数据——在给它喂入数据或先验数据之前，先让它持续学习，也就是在这个过程中一点点滴灌式地加入先验数据、先验知识。所以这两者都很重要。嗯，但从长远来看，我们必须去获取新知识，并构建起获取新知识的结构。从长远来看，这才是唯一重要的事。而在你做这件事的过程中，是的，其中也会包含一些你此前已经获得的东西。

[21:21](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=1281s) Um, Like, how it work if we, you know, look into the future, when we have intelligent robots. We will, will we, uh, have them all learn from scratch? Or will we like copy them and ask them to keep learning from wherever they are? I mean, they'll be digital and it'll be easy to copy them. And so instead of having like this huge thing where we're spending 1000000s of dollars to retrain them from the internet. We'll just copy the Asian and keep learning. From there. And so in some sense, the prior knowledge will be, should be dismissed, because you're just going to copy it from the previous robot.

> **译**：嗯，比方说，如果我们展望未来，当我们拥有了智能机器人，情况会怎样呢？我们会让它们全部从零开始学习吗？还是说，我们会复制它们，然后让它们从各自所处的起点继续学习？我是说，它们将是数字化的，复制起来会很容易。因此，与其像现在这样大费周章、花费数百万美元从互联网数据重新训练它们，我们只需要复制那个智能体，然后从那里继续学习就行。所以从某种意义上说，先验知识将会、也应该被摒弃，因为你只需要直接从上一个机器人那里复制过来就行了。

[22:01](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=1321s) So what do you just describe for us what you think a machine or a computer that learns from experience looks like? Well, it could look like a robot. It could, but it also could live entirely on the internet. You could like, for example, routing a packets through the internet and do that in a way that's sensitive to experience and becomes better over time, or you can interact via the user interface that's interacting with people, like on your phone or on your computer, and, uh, it becomes better over time, you know, like an intelligent assistant, you know, has to become better over time.

> **译**：那么，你能为我们描述一下，在你看来，一台能够从经验中学习的机器或计算机是什么样的吗？嗯，它可以是机器人的形态。可以，但它也可以完全存在于互联网上。例如，你可以在互联网中路由数据包，并且以一种对经验敏感的方式去做这件事，让它随着时间推移变得越来越好；或者你可以借助与人交互的用户界面来互动，比如在你的手机或电脑上，呃，它会随着时间推移变得越来越好——你知道，就像一个智能助手，它必须随着时间推移变得越来越好。

[22:35](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=1355s) has to know what you want. Would your contention be that the current paradigm of, you know, the popular A LLM based assistance, would your contention be that these are not experiential learners or continual learners? And if so, what is the fundamental gap? Are you serious? I mean, obviously they have they learn memories about me. They're, You know, they're, they're doing some in context learning. Their weights never change. And and by the way, is a small number of the weights changing sufficient or do you need all the weights to be changing?

> **译**：必须知道你想要什么。你的观点是，当前范式下那些流行的基于 LLM 的助手——你的观点是它们并不是经验学习者或持续学习者吗？如果是的话，最根本的差距在哪里？你是认真的吗？我是说，很明显它们会学习关于我的记忆，它们在做一些上下文学习。它们的权重从未改变。而且顺便问一句，只改变一小部分权重就足够了吗，还是需要所有的权重都在改变？

[23:10](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=1390s) Well, so oh, think of all the structuring and generation of new concepts that went into creating the large language models. All that is the weight learning. The, and you want to continue, be able to continue doing that. You don't want that to happen just once. Is another way of saying it is we do too much pre-training and post-training before we launch the models? They don't learn after that. The only point that the big disagreement is we don't let them learn after that. Yeah, we don't let them learn. We can do as much speed training as we want.

> **译**：嗯，所以，想想打造大语言模型过程中所投入的所有结构构建以及新概念生成。所有这些都是权重学习。而且你希望能继续下去，能够持续地做这件事。你不希望它只发生一次。换一种说法，是不是我们在发布模型之前做了太多的预训练和后训练？在那之后它们就不学习了。唯一的关键点、最大的分歧在于，在那之后我们不让它们学习了。对，我们不让它们学习。我们可以想做多少预训练就做多少。

[23:41](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=1421s) That's okay. Post training is fine. But then one, when I'm using the model, I cannot stop learning. Uh, you can give it more content. You can change the state of the model by giving it more context. And so it has already learned that if the state is different, if the state says something new, then it will use that to make the next prediction, but the model is on learning. Cursors to have other complete model is, you know, it does get updated based on... Those models, those ways change. Those ways change. Those are 2 exam, like, cursors tab, and I think the composer, they were also updating.

> **译**：这没问题。后训练也挺好。但有一点，当我在使用这个模型时，学习不能就此停止。呃，你可以给它更多内容，你可以通过给它提供更多上下文来改变模型的状态。因此它已经学会了，如果状态不同了、如果状态里包含了一些新信息，它就会利用这些信息来做下一次预测，但模型本身并没有在学习。Cursor 的 Tab 自动补全模型，你知道，它确实会根据……得到更新——那些模型，它们的权重会发生变化。它们的权重会发生变化。这是两个例子，比如 Cursor 的 Tab，还有我想 Composer 也是，它们也在更新。

[24:12](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=1452s) Those are 2 examples of continual learning. But it can be much better. So the way they do it, as far as I understand, is a lot of people are using tab, they collect all these data. So coming from 1000000s of users or 1000s of users, and then they do one update for the policy from dispatch data. Um, so this could work, but imagine I want to teach this model something specific. I don't want to fight with 100,000 other people about what they want to create, teach their models. I want to teach my model something very specific and I want to do it to my version of the model.

> **译**：这是持续学习的两个例子。但它还可以做得好得多。据我所知，他们的做法是：很多人都在使用 Tab，他们收集所有这些数据——来自数百万用户或数千名用户的数据——然后根据这批数据对策略进行一次更新。嗯，这也许行得通，但想象一下我想教这个模型一些具体的东西。我不想为了想创造什么、想教各自模型什么而去和另外十万人争夺。我想教我的模型一些非常具体的东西，而且我想在属于我自己的那个模型版本上做到这一点。

[24:44](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=1484s) Like, I don't care about the shared knowledge that the model has coming from other people. And so it's a very inefficient way of doing it. Hmm. It seems like the way that this is currently done, is that there's fundamental skills, maybe, that are learned in the weights that are common to everybody. And then there's personalization that happens in the form of context, right? Is that not the right mental model for how learning should work? Like, should all the context live in the weights themselves? So context can be in the state too.

> **译**：比如，我并不在意模型从其他人那里获得的共享知识。因此这种方式非常低效。嗯。看起来现在的做法是，也许有一些基本技能是学在权重里的，对所有人都是通用的。然后个性化则是以上下文的形式发生的，对吧？难道这还不是理解学习该如何运作的正确心智模型吗？比如，难道所有的上下文都应该存放在权重本身之中吗？所以上下文也可以存在于状态之中。

[25:13](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=1513s) Could be both, but you still need to be able to update the weights. So if I give you an example. Some really good use studies are for with human disabilities when human go through something that changes their mind or some sensors, you can see them adapt. So for example, we have appropriate reception, we have internal sensors that tell us where the how the body is positioned, and we use this for walking. There are cases where people lose this ability completely, and then they can't walk at all because that is literally the foundation of their walking policies.

> **译**：两者都可以，但你仍然需要能够更新权重。举个例子来说吧。有一些非常好的案例研究是关于人类残障的，当人类经历了某些改变心智或某些感官的事情时，你可以看到他们如何适应。比如，我们有本体感觉，我们体内有内部传感器告诉我们身体处于什么位置、姿势如何，我们就是利用这个来行走的。有些情况下，人们完全失去了这种能力，然后他们就完全无法行走了，因为那简直就是他们行走策略的基础。

[25:43](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=1543s) It is ingrained in the brain. But then over the course of two, 3 years, they can learn to walk again by looking at their feet. So visual feedback through that. So brain is insanely plastic in the sense that it can learn a lot of things, something that has been true for 20 years when it stops being true, it can go and update that and get rid of that. And that is the capability. I think that's extremely useful we would want in our systems. What is there for us to learn from how human babies or animals learn and how much inspiration do you take from that?

> **译**：它已经根植在大脑中了。但随后在两三年的时间里，他们可以通过看着自己的脚来重新学会走路。也就是通过这种方式获得视觉反馈。所以大脑的可塑性强得惊人，它可以学习很多东西，某个维持了二十年的规律一旦不再成立，它就能去更新并摒弃掉原有的东西。我认为这就是一种极其有用的能力，也是我们希望在我们的系统中拥有的能力。从人类婴儿或动物的学习方式中，我们有什么可以借鉴的，你们又从中获得了多少启发？

[26:16](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=1576s) Well, we take a lot of inspiration. We don't take it as a requirement. that the AI has to behave like, uh, the natural system, like babies or people or animals, um, but it's a source of inspiration, inspiration, but not constraint from animal learning. Consistent with the bitter lesson. Yeah. Where do you think we should most seek to draw inspiration from the way that biological learnings works that is not present into their systems? I feel like I'm just giving opinions now, but they're just obvious opinions. So I think it's apparent that no animal learns by supervised learning.

> **译**：嗯，我们从中获得了很多启发。但我们并不把这当作硬性要求，要求 AI 必须表现得像婴儿、人类或动物等自然系统那样，呃，它只是灵感的来源——来自动物学习的启发，而不是约束。这与“苦涩的教训”是一致的。是的。你认为在生物学习的运作方式中，我们最应该从哪些在他们系统中并不存在的方面去汲取灵感？我觉得我现在好像只是在发表个人观点，不过这些都是显而易见的观点。所以我认为很明显，没有任何动物是通过监督学习来学习的。

[26:59](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=1619s) Because we don't get examples of how our muscles should twitch. And that's our output. But all of school is supervised learning. I know. absolutely not. But even if it was, school is like a tiny fraction of what we learn. Like we learn to see, and we learn to walk, and we learn, um, how the world works. But even yeah, even in school, you know, no one tells us how we should twitch our muscles. The knowledge skills I acquire, we're from supervised landing in school. So I don't want to say that learning from others, transmission from others is not important.

> **译**：因为我们并不会得到关于肌肉应该如何抽动的示例，而那才是我们的输出。但学校教育全都是监督学习呀。我知道。绝对不是。但就算真是那样，学校也只占我们所学内容的一小部分。比如我们学会看东西，学会走路，学会，嗯，这个世界是如何运作的。但即使——对，即使在学校里，你也知道，没人会告诉我们该如何抽动肌肉。我在学校里学到的知识和技能，确实来自监督学习。所以我并不是说向他人学习、从他人那里传递知识不重要。

[27:40](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=1660s) It's like extremely important, and language is extremely important. Um, but what are we, what are we missing? You know, there is, there is no supervised learning. There's no targets they're given to us. You know, you hear the right answer is, you know, where, where is, what's the capital of France? And we know the answer is Paris. Okay? But no one tells me how I should pronounce Paris. You say the answer is Paris, and I listen to you, and I hear your words, and you know, I will make some other, uh, muscle motions to produce the answer, Paris.

> **译**：这极其重要，语言也极其重要。呃，但我们究竟忽略了什么呢？你知道，其实并不存在监督学习。并没有直接给到我们的目标值。你知道，你听到正确答案是——比如，哪里、法国的首都是什么——我们知道答案是巴黎。对吧？但没有人告诉我应该如何发出“巴黎”这个音。你说答案是巴黎，我听你讲，我听到你的话，然后你知道，我会做出一些其他的、呃，肌肉动作来发出“巴黎”这个回答。

[28:19](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=1699s) It's not literally supervised learning. Um, anyway, yeah. So I think it's really true. I mean, well, anyway, the 1st thing is the school is irrelevant. Like, you know, squirrels don't go to school and and learn that. animals don't learn that way. And school is a very special thing that even we didn't have up until, you know, I don't know, a few 100 years ago. But it's not part of not part of the essence of intelligence. And it's a distraction to think of that as your primary example of learning is this thing, which we didn't do.

> **译**：严格来说这并不是监督学习。嗯，不管怎样，是的。所以我认为这确实如此。我是说，好吧，不管怎样，首先一点是学校其实无关紧要。比如，你知道，松鼠并不会去上学然后学习这些。动物不是那样学习的。学校是一种非常特殊的产物，甚至连我们人类直到，嗯我不知道，几百年前都还没有学校。但它并不是智能本质的一部分。把这种我们过去并没有做过的事当作学习的首要范例，其实是一种干扰。

[28:57](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=1737s) As animals. I wish she had been around to tell my parents that. Forced me to have good, good at school and deal with all the structure. The thing is, like, squirrels are wonderful at jumping off trees, but squirrels can't prove math theorems. And if I want to learn how to prove a math there, I might go to school. Yeah. Uh, they also don't have uh, DVDs and iPods. You know, there are a lot of things, they can do things that we can't do. Um, but, Math theorems. Uh, yeah, and they don't play chess. You know, sort of like more of ex paradox.

> **译**：作为动物而言。真希望她当时能跟我父母说说这些。非逼着我在学校里表现好、应付各种条条框框。问题在于，比如松鼠很擅长从树上往下跳，但松鼠没法证明数学定理。如果我想学习如何证明数学定理，我可能就得去上学。是的。呃，它们也没有 DVD 和 iPod。你知道，有很多东西——它们能做到我们做不到的事。嗯，不过，数学定理。呃，是的，而且它们也不会下国际象棋。你知道，这有点像莫拉维克悖论。

[29:34](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=1774s) They're, uh, they're these advanced things that we think of as really intelligent, but, uh, they're sort of easy for computers to do as opposed to all these regular things that are hard. Like moving and seeing with attention and everything. Um, I think supervised learning is a good thing. You know, just mentions, I like to think, look for obvious things. No one tells us how to twitch our muscles by giving us examples because they couldn't possibly, because we have had to twitch our muscles.

> **译**：它们是，呃，它们就是那些我们认为非常智能的高级事物，但呃，相比之下计算机做这些反倒比较容易，而所有那些看似平常的事情却很难。比如带着注意力去移动、去观察等等一切。嗯，我认为监督学习是件好事。你知道，刚才提到的，我喜欢去思考并寻找显而易见的事物。没有人通过给我们提供示例来教我们如何抽动肌肉，因为他们根本不可能做到，因为我们必须靠自己去抽动肌肉。

## 第 3 节（00:30 – 00:45）

<figure>
  <img src="assets/studio-2.jpg" alt="Sequoia Training Data 访谈现场：Rich Sutton and Khurram Javed: Why AI Mo">
  <figcaption>演播室现场实景：<strong>Sequoia Training Data · Rich Sutton and Khurram Javed: Why AI Models Stop Learn</strong></figcaption>
</figure>

[30:04](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=1804s) We've had to figure that out. Yeah. Their answer would be wrong, right? So if I move my mouth and my tongue and my vocal cords exactly the same way that Rich does to pronounce Paris. I'm sure a very different sound would come out. So in some sense, rich or no one knows the right way of producing a sound with my body. Only I know that. Yeah. It seems to me that many of the most, I guess, the most raw, like, sensory motor capabilities, special related movement in the physical world. I agree with you that that seems something that's inherently learns from experience.

> **译**：我们必须自己摸索出来。是的。他们的答案会是错的，对吧？所以如果我完全按照 Rich 的方式去移动我的嘴巴、舌头和声带来发“Paris”这个音，我肯定发出来的会是完全不同的声音。所以从某种意义上说，Rich 或者其他任何人都不知道用我的身体发出某个声音的正确方式，只有我自己知道。是的。在我看来，许多最……我想说最原始的，比如感觉运动能力，尤其是物理世界中与空间相关的运动。我同意你的看法，这似乎是天生就要从经验中学习的东西。

[30:38](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=1838s) It seems to me, though, that there are higher levels of abstraction that bring us closer to, you know, what makes humans great, and much of that doesn't live in this low level of sensory motor learning. Does your world model, I guess, span sensory mother learning all the way up? Yeah, that's the ambition? Absolutely. And squirrels, by the way, can do some enormously abstract things. What's the coolest thing a squirrel can do? Well, it can always get into your bird feeder, no matter what obstacles you put in the way.

> **译**：不过在我看来，还有更高层次的抽象能力，让我们更接近于，你知道，造就人类伟大的那些特质，而其中很大一部分并不存在于这种低层次的感觉运动学习之中。我猜，你的世界模型是从感觉运动学习一直向上延伸到最高层的吗？是的，这就是我们的目标吗？完全没错。而且顺便说一句，松鼠也能做一些极其抽象的事情。松鼠能做的最酷的事情是什么？嗯，不管你在路上设置什么障碍，它总能钻进你的喂鸟器里。

[31:10](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=1870s) You know, it can find new ways to jump and climb and do lots of things. Calculate trajectories pretty well. Animals are pretty good at understanding the physical world. without the mental calculations that we think we are doing when we think about launching ourselves into space. Breaking the fall, they can do it in real time the right way to prevent injuries. Okay, fair enough. I think it's just a question of degree between, and I like to think that animals, other animals, are very close to humans. I think it's hubristic to try to emphasize what we do differently, you know, how we're different from animals.

> **译**：你知道，它能找到新的方式去跳跃、攀爬和做各种事情。能相当精准地计算轨迹。动物非常善于理解物理世界，而不需要像我们在思考把自己发射到太空时以为自己正在做的那种心理计算。比如在坠落时做缓冲，它们能实时以正确的方式做到这一点来防止受伤。好吧，这也有道理。我认为这只是程度上的差异，而且我倾向于认为动物——其他动物——与人类非常接近。我觉得刻意去强调我们的所作所为有什么不同，也就是我们与动物有何不同，是一种傲慢。

[31:47](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=1907s) It's better to see the commonalities. And I think we are just a question of degree. Its degree, and of course, society and culture give us big advantages. language gives us big advantages. Can I just push on some of this? Yeah, good. Because I want to back up Sonia. So I believe animals and children learn from experience and do incredible things learning from experience. And one, my son was 2 or 3 or four. I'm like, wow, this is really interesting that there, my son can learn these things without nobody really teaching them how to do these things.

> **译**：最好还是看到共同点。我觉得我们之间只是程度问题。只是程度不同，当然，社会和文化给了我们很大的优势，语言也给了我们很大的优势。我可以就这几点追问一下吗？好的，没问题。因为我想支持索尼娅的观点。我相信动物和孩子都是从经验中学习的，而且通过经验学习能做到令人惊叹的事情。而且，我儿子两三岁或四岁的时候，我就觉得，哇，这真有意思，我儿子在没有任何人真正教他怎么做这些事的情况下，就能学会这些东西。

[32:24](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=1944s) But at the same time, what Sonia is saying is like what makes human uniquely human, to be able to go to outer space, build a rocket. Those are not things that are learned 100% from experience because before you launch the rocket. You actually have to abstract thinking through it in a way that is not learned from quote unquote experience. Because you don't know if it's going to work or not. You have to imagine it. How do you we teach a machine to imagine things that were not available before? That's probably the thing that we're trying to like push it on because that we're not quite understanding that.

> **译**：但与此同时，索尼娅想表达的是人类之所以独一无二的地方，比如能够飞向外太空、建造火箭。这些事情并不是百分之百从经验中学来的，因为在发射火箭之前，你实际上必须以一种并非从所谓“经验”中学到的方式来进行抽象思考。因为你并不知道它到底能不能行得通，你必须去想象它。我们该如何教一台机器去想象以前从未存在过的事物？这大概正是我们想要深入追问的问题，因为我们对这一点还不太理解。

[33:04](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=1984s) We're absolutely going to agree with you there. You have to be able to plan. You have to be able to imagine. Would you say that humans a 1000 years ago before they had done all most of the things that we were talking about, were they as intelligent? Um, if, for example, someone from that era was exposed to this new culture, would they be able to get the same skills and start doing useful things? Even over the last 10,000 years, I don't think the human brain has evolved that much. Fundamentally. fundamentally the same machine.

> **译**：在这一点上我们完全同意你。你必须能够做规划，必须能够去想象。你会不会觉得，1000年前的人类，在他们还没做出我们刚才谈到的绝大多数事情之前，他们和现在一样聪明？嗯，举个例子，如果让那个时代的人接触到如今这种新文化，他们是否也能掌握同样的技能并开始做有用的事情？甚至在过去一万年里，我认为人类大脑并没有进化那么多。从根本上说，它本质上还是同一台机器。

[33:34](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2014s) But we've built up 10,000 years of knowledge. Yes. And I get to learn 10,000 years of knowledge by going to school through supervised learning, and I get all that's much, much faster than trying to learn through experience. Right. So I think you're, like, totally right. So we would want our systems to learn from experience and part of their experience would be getting exposed to our culture and then learning from about our culture. They should learn from that. That's all good. But let's talk about when someone goes and does a paradigm shifting things.

> **译**：但我们已经积累了一万年的知识。是的。而且我可以通过去上学、通过监督学习来掌握这一万年的知识，这样我获取所有这些知识比试图通过经验去学要快得多得多。没错。所以我认为你说得完全正确。因此，我们希望我们的系统能够从经验中学习，而它们经验的一部分就是接触我们的文化，然后去了解并学习我们的文化。它们应该从中学习，这些都很好。不过，我们来谈谈当有人去做引发范式转变的事情时的情况。

[34:05](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2045s) So everyone gives the example of Einstein, but I think there are many examples. Learning is that too, like looking at learning thing versus programming things. So when these paradigm shifts happen, I would say it's a human who has accumulated all this knowledge, and then from their experience, they're building new abstractions, they're planning with them, and then they're discovering new knowledge. And that skill of of coming up with new abstractions and then learning what models and planning with them, that problem is that skill is totally missing in our current systems.

> **译**：所以大家都会举爱因斯坦的例子，但我觉得例子其实有很多。学习也是如此，就像把“通过学习实现”和“通过编程实现”放在一起看一样。所以当这些范式转变发生时，我会认为是一个积累了所有这些知识的人，然后从自己的经验出发，构建出新的抽象，用它们来进行规划，进而发现新的知识。而这种提出新抽象、学习模型并用它们进行规划的能力——这个技能在我们当前的系统中是完全缺失的。

[34:32](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2072s) And you can expose this at the edge of human knowledge, but you can also study this problem at the sensory motor stream level. So we're not arguing with the, With the principle, we need to form abstractions, we can reason at a high level. You guys are coming close to doing that thing that I said we should never do, which is, argue is prior knowledge important or gaining knowledge important. You know, that's what you guys just said. You said, it's, you're still going to have to learn things. And you're saying, oh, I can get things from my culture and from prior knowledge.

> **译**：你可以在人类知识的前沿看到这一点，但你也可以在感知运动流层面来研究这个问题。所以我们并不是在反对这个原则，也就是我们需要形成抽象，我们可以进行高层次的推理。你们刚才差点就去做我说过绝不应该做的事情了，那就是去争论到底是先验知识重要，还是获取知识重要。要知道，你们刚才说的就是这个。你说，你还是得去学习各种东西；而你在说，哦，我可以从我的文化和先验知识中获取东西。

[35:07](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2107s) But these should not fight for each other. On the exact thing around paradigm shifts. How do we create a machine that understands when to shift the paradigm. Yeah, I think towards experience, right? So it would have to, through its own experience. It can't rely on human knowledge because we're assuming the humans see one paradigm and we want a different way of looking at things. And so through its experience, it has to find something that is better. Maybe it generalizes better and makes better predictions, maybe it's better in some other ways, but it has to be through its own experience.

> **译**：但它们不应该相互冲突。具体到范式转变这件事上，我们如何造出一台懂得何时该转变范式的机器？是的，我认为要依靠经验，对吧？所以它必须通过自身的经验来实现。它不能依赖人类知识，因为我们假设人类看到的是一种范式，而我们希望有一种不同的看待事物的方式。因此，它必须通过自身的经验去找到更好的东西。也许它泛化能力更强、预测更准确，也许它在其他方面更出色，但无论如何，这都必须源于它自身的经验。

[35:40](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2140s) The big challenge that we don't see in our field, the ability we don't see in our field yet is the ability to learn a model and then plan with a model. We can do the math things and we can do alpha go because the games, we know the model. We know how the moves work. And in maths, we know what the operators are. I mean, you know, you know, lean will take us from one state of knowledge to the state of the proof to the next state. But if we have to learn the models, there are no, I'm going to say it as probably maybe a weird example, but a counter example, but I can see there's no instances of learning the model and then planning with the model in our field.

> **译**：我们这个领域面临的一大挑战，或者说我们尚未在领域内看到的能力，就是先学习一个模型、再利用这个模型进行规划的能力。我们能做数学推理，也能做出 AlphaGo，是因为在博弈游戏里我们已知模型，知道每一步棋是怎么运作的。而在数学中，我们知道运算符是什么——我是说，你知道的，Lean 会把我们从一个知识状态带到证明的下一个状态。但如果必须由我们来学习模型，据我观察，我们这个领域还没有——这么说可能有点奇怪，或者说也许存在反例——但我认为目前还没有真正先学习模型再用模型规划的实例。

[36:22](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2182s) At least not with, uh, like self-discovered abstractions. So there are people who say I'm just going to learn a model of what happened in the next 2nd or next millisecond, but that's not how our models work. Our models are more abstract. Our models are, uh, quite different. So one of the things I like about what you're doing here is you're not just sitting around pontificating or lamenting the state of the world as it is, you're very action oriented. That's why you've started the company. So let's start talking about that a bit.

> **译**：至少没有基于自主发现的抽象的那种实例。确实有人会说“我只要学习一个预测下一秒或下一毫秒发生什么的模型就行了”，但我们的模型不是这么运作的。我们的模型更加抽象，我们的模型相当不同。所以我很欣赏你们在这里做的事情：你们不只是坐而论道，或者感叹世界现状，而是非常注重行动。这也是你们创办这家公司的原因。那我们就来聊一聊这方面吧。

[36:53](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2213s) In 2022. Rich, you laid out a very specific 12 point plan, the Alberta plan for AI research. Maybe tell us about that. So the Alberta plant came about because we did have general ideas, but we also needed to convert them into smaller chunks. So the 12 steps. Our attempt to crystallize particular chunks. There's a very important early step. Step two, uh, which is continual deep learning. And we think that one is like almost the most important because it unlocks everything else. If you could do continual deep learning,

> **译**：Rich，2022 年你提出了一份非常具体的 12 点计划，也就是面向 AI 研究的“阿尔伯塔计划”。能跟我们讲讲这个计划吗？阿尔伯塔计划之所以诞生，是因为我们当时有了一些总体构想，但也需要把它们拆解成更小的模块，所以这 12 个步骤就是我们把具体模块凝练出来的尝试。其中有一个非常关键的早期步骤，也就是第二步：持续深度学习。我们认为这一步几乎是最重要的，因为它能解锁后续的一切。如果你能够做到持续深度学习，

[37:34](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2254s) You could then continually update your model of the world. And then if you knew how to do the abstraction rights, and like, the 2nd half of the steps are all about how to get the abstractions right. So, and not only my abstractions, right? What I mean, but I don't mean get the right abstractions are, that depends on the worlds you're in. Your agent would have to learn the correct extractions for whatever world is in. And so, you know, if you, maybe those are the 2 key things. You have to find the right abstractions, and then you have to do able to continual deep learning.

> **译**：你就能持续更新自己对世界的模型。然后如果你知道怎么做好抽象——实际上后半部分的步骤全都是关于如何找准抽象的。而且不只是“我的”抽象，对吧？我的意思是，要找准什么是正确的抽象，这取决于你所处的世界。你的智能体必须针对它所处的任何世界去学习正确的抽象。所以，这大概就是两个核心要素：你必须找到正确的抽象，而且必须能够进行持续深度学习。

[38:09](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2289s) I think that a lot of the people in the field realize that we need models, we need to plan with them, but the abstractions tell us what the model should be conditioned on. So, what should you, what should the model predict? What are you going to do and then something is going to happen? And more importantly, where would that come from? So I really like the example of elite athletes. If you ask elite athletes about how they do certain things, they would have weird niche terminologies for doing very specific things. They were like, you know, I do this thing and they would have a name for it if they communicate.

> **译**：我认为这个领域的很多人都意识到我们需要模型，需要用模型来做规划，但正是抽象决定了模型应该以什么为条件。也就是说，模型应该预测什么？你打算采取什么行动，然后会发生什么？更重要的是，这些抽象从何而来？所以我非常喜欢顶尖运动员这个例子。如果你问顶尖运动员他们是怎么做某些动作的，他们往往会有一套古怪而小众的术语，用来指代非常具体的做法。他们会说“你知道的，我做这个动作”，而且如果他们需要彼此交流，就会给它起一个专门的名字。

[38:41](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2321s) Sometimes they don't even have a name for it if they're just doing it alone. So how did they come up with those abstractions? That's, in some sense, a crucial thing that's missing, that the later half of Alberta plan answers. Can we talk about the continual deep learning part? Is it an algorithmic? Gap that exists today or is it a just a practical deployment infrastructure, data privacy gap? Because if I wanted to do, Call it naive updating of weights based on user interaction. I can do that today, right? And so, what in your opinion is the biggest thing that we're missing to kind of get to continual deep learning?

> **译**：有时候，如果他们只是独自在做这件事，甚至都没有给它起名字。那么，他们究竟是如何提出这些抽象概念的呢？从某种意义上说，这正是目前缺失的一个关键所在，而阿尔伯塔计划的后半部分解答了这个问题。我们可以聊聊持续深度学习这部分吗？如今存在的是算法上的鸿沟，还是仅仅是实际部署基础设施和数据隐私方面的鸿沟？因为如果我想做——姑且称之为基于用户交互的朴素权重更新——我现在就能做到，对吧？那么，在你看来，要想实现持续深度学习，我们最欠缺的到底是什么？

[39:17](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2357s) Yeah, so it's absolutely an algorithmic gap. You can do the naive thing, but then you'll see all sorts of problems. So for example, if you say, um, I'm going to take uh, one sample and then I'm going to update my whole model with that one sample, you will run into this problem that now, all of the previous knowledge in the model, it's impacted negatively. And the way currently we get around this is exactly what cursor does. They don't use one example. They use a large badge coming from a lot of users. So in use cases where you can have that, you can do continual learning.

> **译**：是的，这绝对是一个算法上的鸿沟。你可以采用那种朴素的做法，但随后就会遇到各种各样的问题。举个例子，如果你说，嗯，我要取一个样本，然后用这一个样本去更新我的整个模型，你就会遇到这样一个问题：现在模型中之前所有的知识都会受到负面影响。目前我们绕开这个问题的方法，正是 Cursor 所做的那样。他们不用单个样本，而是使用来自大量用户的大批量数据。所以，在具备这种条件的应用场景中，你就可以进行持续学习。

[39:47](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2387s) Well, most use cases you don't have that. Most cases, you have a single stream of data. And then if you apply it to the knife thing, it just completely destroys your prior knowledge in a very destructive way. Catastrophic forgetting. That is the, yeah, but it's totally curable. You have to have the right algorithm. But the cure. Yeah, exactly. What is it? Well, you know. First, you need to do what we call step size optimization. And it means every weight in your network has to have a separate step size. So some will move fast.

> **译**：但在大多数应用场景中，你并没有那样的条件。大多数情况下，你面对的只是单一的数据流。而此时如果你再套用那种朴素的做法，它就会以一种极具破坏性的方式彻底摧毁你原有的知识。灾难性遗忘。就是这样，没错，不过它是完全可以治愈的。你必须要有正确的算法。但解药是什么呢？是的，没错，它到底是什么？嗯，你知道，首先，你需要做我们所说的步长优化。这意味着你网络中的每一个权重都必须有一个独立的步长。所以有些权重会更新得很快。

[40:21](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2421s) Someone will slow and you will you will have to meta learn the step sizes for each weight. Most of your network will be have have weights that have tiny step sizes. So then when you train on a new example, they don't get destroyed. happens just to the right places. And then secondly, you have to use some form of generate and test. Um, which is, uh, in feature space. So you come up with new features or new units and and without following gradients, because gradients is a very slow process, you only move in a direction, if you know it's the helpful one, and that's always going to be very slow and doesn't give you a path to grow more and more complex and to have sustained learning.

> **译**：有些则会更新得很慢，而且你必须通过元学习来为每个权重确定步长。你网络中的大部分权重的步长都会非常小。这样一来，当你在新样本上训练时，它们就不会被破坏，改变只会发生在恰当的地方。其次，你必须采用某种形式的“生成与测试”机制，嗯，也就是在特征空间中进行。这样你就能产生新的特征或新的单元，而无需沿梯度方向更新，因为梯度下降是一个非常缓慢的过程——只有当你确定某个方向是有益的时候，你才会朝那个方向移动，而这永远会非常慢，也无法为你提供一条通往越来越复杂、实现持续学习的路径。

[41:08](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2468s) You need to have something that just proposes a bunch of new units and uh, and, and, and then goes from there. I guess so, there is a specific thing I can say to make at least concrete, which is to say we have this algorithm called continual back prop. We used published in nature a couple years ago, and it is exactly like backprop, but every, but you also plant new seeds of units that are newly initialized with random weights. Backprob only has random weight to the beginning of time. And then as you go on, all that randomness, all that variety from the randomness gets used up.

> **译**：你需要有某种机制，只管先提议出一批新单元，嗯，然后再在此基础上继续推进。我想是的，有一件具体的事情我可以提一下，至少能让这个概念变得更具体——那就是我们有一种叫作“持续反向传播”的算法。我们几年前在《自然》杂志上发表过它，它和反向传播几乎一模一样，但同时你还会播下新的单元“种子”，这些新单元会用随机权重重新初始化。传统的反向传播只在最开始的时候才有随机权重，然后随着训练不断进行，所有这些随机性以及由随机性带来的多样性都会被消耗殆尽。

[41:45](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2505s) And with continual backpop, you keep injecting a bit of randomness, a bit of generate and test, a bit of generate, and then the operation of backpop is the tester. So you need you need that. And and if you put those together really well, I think you'll have a new generation, massively, superior, uh, continual deep learning, that's what we hope to do in the next couple years. Wonderful. Do you think that these algorithms can be applied to the current state of affairs with people scaling LLMs and trying to get them to do continual learning without catastrophic forgetting?

> **译**：而通过持续反向传播，你会不断注入一点随机性、一点生成与测试——先进行一点生成，然后由反向传播的运作来充当测试器。所以你需要这样的机制。如果你把这些很好地结合在一起，我认为你就会得到新一代的、无比卓越的、嗯，持续深度学习，这正是我们希望在未来几年内做到的事情。太棒了。你认为这些算法可以应用到当前的现状中吗——也就是人们不断扩大 LLM 规模，并试图让它们在不发生灾难性遗忘的情况下进行持续学习？

[42:22](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2542s) Yeah, absolutely. I think it's, uh, so I don't think that you could take an existing model and say I'm going to just start updating it with these algorithms because these algorithms meta learn how to learn. So really you have to say, I'm gonna learn from scratch. So let's say learn a new foundation model, but I'm going to learn with this new algorithms. These new algorithms in addition to learning the knowledge, they're also going to learn how to learn future things. So they're learning 2 things at the same time. And then, uh, then I think you would be able to learn new things without catastrophe.

> **译**：是的，完全没错。我觉得这……嗯，所以我认为你不能直接拿一个现有的模型，说我现在就开始用这些算法来更新它，因为这些算法会元学习如何学习。所以实际上你得说，我要从头开始学。比如说学习一个新的基础模型，但我要用这些新算法来学。这些新算法除了学习知识本身，还会学习未来该如何去学习。所以它们在同时学习两件事。然后，嗯，然后我觉得你就能在不引发灾难的情况下学习新东西了。

[42:57](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2577s) Is that the most radical thing that you're trying to do in your company in terms of, from the current state of affairs, to try to do these 2 things at the same time? Most radical thing. I think that's... This goes back to, I'm not crazy. everyone else is crazy. That's perhaps not totally radical. There was a point in like 2016 to 2018 where a lot of people were exploring these ideas quite a bit. They were doing it in a much more limited setting, so they would say we have a distribution of problems, and then in this specific case, we'll do it, whereas we want to do it from a single stream of experience.

> **译**：就目前的情况而言，你们公司正在尝试做的最激进的事情，就是同时去做这两件事吗？最激进的事。我觉得这……这又回到了“我没疯，其他人才疯了”这句话上。这也许并不算完全激进。大概在 2016 到 2018 年那会儿，很多人都在相当深入地探索这些想法。不过他们是在局限得多的设定下做的，比如他们会说我们有一个问题分布，然后在这种特定情况下我们才这么做，而我们想要的是从单一的经验流中去做到这一点。

[43:32](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2612s) So our message should be more generally applicable. So I think many people have explored this. No one has explored this in the general setting where the resulting algorithm would be applicable everywhere. So what would be the most radical thing that your company, your new company is trying to do that other people are not doing? What's the most ambitious thing? Remember, I don't think I'm weird, so I don't want to say that. What's the most ambitious thing? I think is to try to have the full spectrum of knowledge, both about this tiny thing and about the big things.

> **译**：所以我们的核心信息应该更具普遍适用性。所以我认为很多人探索过这个方向，但还没有人在通用设定下探索过——让最终得到的算法能够随处适用。那么，你们公司、你们的新公司正在尝试做的、而其他人没有做的最激进的事情是什么？最有野心的事情是什么？记住，我不觉得自己很怪异，所以我不想那么说。最有野心的事是什么？我觉得是试图拥有完整的知识谱系，既包括非常微小的事物，也包括宏观的大事。

[44:07](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2647s) You know, like thinking about how you take an airplane from one city to another. That's a very big, you know, it's more like your, your, uh, space flight example, but it's just kind of more common sense to think about because we all, many of us take airplanes. And all of us use abstractions on all kinds of our life. And even even the squirrels use abstractions. So to have that spectrum of knowledge, from the small to the big, and to treat it in a uniform way, and to be able to have it self uh, maintaining. You know, the big question is always, you have your knowledge-based system, and what keeps the knowledge in it correct?

> **译**：你知道的，比如想想你是怎么坐飞机从一个城市到另一个城市的。这是一个非常宏观的……你知道，这有点像你刚才提到的太空飞行的例子，只是更容易用常识去理解，因为我们中的很多人都坐过飞机。而且我们在生活的方方面面都会用到抽象概念，甚至连松鼠都会用抽象概念。所以，拥有这样一套从小到大的完整知识谱系，以统一的方式去处理它，并且能够让它实现自我……呃，自我维护。你知道，最关键的问题始终在于：你有了基于知识的系统，那是什么让里面的知识保持正确呢？

[44:50](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2690s) Well, what keeps the knowledge correct in a large language model is, well, people did a lot of post-training, and they they made it, sure, it was correct.

> **译**：嗯，让大语言模型里的知识保持正确的办法是，好吧，人们做了大量的后训练，他们确保了这些知识是正确的。

## 第 4 节（00:45 – 01:00）

[45:00](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2700s) And then they freeze it after that. So that's what keeps it correct. But really our minds. We are, we're always changing things and yet something keeps it organized and coherent and and and settling back into a good place rather than drifting off into crazy land. That is an, I think, our biggest ambition to have a mind that is self-consistent. and can keep training itself and making it... love that. Can I ask? It almost seems that it's such a ambitious vision and the idea that all these things can be unified into a single mind is so ambitious.

> **译**：然后他们之后就把它冻结了。这就是让它保持正确的方式。但再看看我们自己的大脑，我们总是在不断改变各种东西，然而却有某种机制让它保持有序、连贯，并且总能稳定回到一个良好的状态，而不是漂移到荒诞失控的境地。我认为这就是我们最大的野心：拥有一个自洽的心智，能够持续地自我训练并不断……太棒了。我能问一下吗？这看起来简直是一个无比宏大的愿景，把所有这些东西都统一到一个单一心智中的想法实在太有野心了。

[45:36](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2736s) It's within reach. I think it's within reach. It's here it's 2026. and our computers are so fast. You know, is it is it so ambitious that it's out of reach? Or do we have already inklings of how all the steps can be done? I think we have a vision and inklings. Um, I don't think it's, I don't think it's inappropriate. Your vision involves a 10000000000 parameter model with 20 watts. That seems pretty ambitious. That is ambitious. In some sense, with current technology, I would say it's also impossible. Like just storing a 100000000 parameters in memory would probably use more than 20 wards of energy with current memory technologies, but it's, We are really thinking of, okay, things are getting better, competition is getting cheaper, it is getting more energy efficient.

> **译**：这是触手可及的。我认为这是触手可及的。现在已经是2026年了，我们的计算机速度如此之快。你知道，这会不会宏大到遥不可及？还是说我们已经对如何完成所有这些步骤有了一些眉目？我认为我们既有愿景，也有初步的眉目。嗯，我不觉得这有什么不妥。你的愿景是用20瓦的功耗运行一个100亿参数的模型。这听起来相当宏大。这确实很宏大。从某种意义上说，以现有的技术来看，我甚至会说这是不可能的。比如用现有的内存技术，光是把1亿个参数存储在内存里，消耗的能量可能就不止20瓦，但我们真正考虑的是，好吧，情况正在好转，计算变得越来越便宜，能效也越来越高。

[46:31](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2791s) So where would be would be in 5 to 10 years. And I think 5 to 10 years with the right algorithms, and we can totally be in a world where this would be possible. So 5 to 10 years is 2 orders of magnitude of Moore's law. It's a standard improvement, if we double every 18 months, 10 years, would give you 2 orders of magnitude. And so, For Kerm's statement to be plausible, then today you should be able to do it for, for what, 20 watts, 200s magnitude, 2000 watts. If you can do it with 2000 watts today, then in 10 years, you'll be able to do it for 20 watts.

> **译**：那么5到10年后我们会达到什么水平呢？我认为再过5到10年，只要有合适的算法，我们完全有可能进入一个实现这一目标的世界。5到10年按照摩尔定律算就是2个数量级的提升。这是一种常规的进步幅度，如果每18个月翻一番，10年就能带来2个数量级的提升。所以，要让Khurram的说法站得住脚，那么今天你应该能以……多少来着？20瓦提升2个数量级，也就是2000瓦来实现它。如果今天你能用2000瓦做到这一点，那么10年后，你就能用20瓦做到。

[47:13](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2833s) You think you can do it for 2000 watts? I think lots of people at research labs that have access to way more than that. Yeah, I think we can. It can be more efficient than that even now with the right algorithm. If we can be more efficient than that, then why aren't we? It's not like people just want to spend all their money and spend all our money. Sometimes it seems like I'll change money. Sometimes it seems like they want to. Yeah, I, I, I mean, that's how they show their, they're real men. by using lots of energy.

> **译**：你觉得你能用2000瓦做到吗？我想很多研究实验室的人手头拥有的资源远不止这个数。是的，我觉得我们可以。只要有合适的算法，哪怕是现在也能比那更高效。如果我们能做到比那更高效，那为什么现在没做到呢？总不可能是人们就喜欢把钱全花光吧。有时候感觉像是在乱花钱，有时候甚至觉得他们就是想这么做。是啊，我的意思是，他们就是靠消耗大量能源来证明自己是“真汉子”的。

[47:46](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2866s) At least when I look at different research groups. I don't even see anyone believing in it's possible. And I think if you don't believe in it, you're just not going to work on the technical problems and work through them. Is it that it's not possible or it's that there's so much waste in the system. Like one, which one is it? Is there someone who knows how to do it efficiently? Yeah. and then there's 10 times a number of people in the same lab doing all these other things and so 9 out of 10 people are wasting. In some sense, the way I think about it, is that we're stuck in a local mino.

> **译**：至少当我观察不同的研究团队时，我甚至看不到有谁相信这是可能的。而我认为，如果你不相信它可行，你就根本不会去钻研这些技术难题并逐一攻克。这到底是因为它不可能实现，还是因为这个体系里存在太多的浪费？到底是哪一种呢？会有人知道如何高效地做到这一点吗？是的，然后同一个实验室里有10倍于此的人在做其他各种事情，所以10个人里有9个人都在做无用功。从某种意义上说，按照我的理解，我们正陷在一个局部极小值里。

[48:20](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2900s) So if we want to move towards this new kind of algorithms, it is almost impossible that things will not get worse before they get better. So when we start exploring these new directions, You're not going to get said of the art performance from day one, but it is because it is a different paradigm. But that path leads to similar performance at a higher energy. And these big labs, they are so locked into a product that they, it is not possible for them to pursue a path where things get worse for us. Because their current paradigm allows them to keep scaling, and this new paradigm, they have to take a bet, and they have to figure out some technical things that are difficult, that we have thought about it for many years.

> **译**：所以，如果我们想转向这类新算法，几乎不可能不经历“先变差再变好”的过程。因此，当我们开始探索这些新方向时，你不可能从第一天就获得最先进的性能，因为这是一种完全不同的范式。但那条路径是以更高的能耗换取相似的性能。而这些大型实验室被产品路线深度绑定了，他们不可能去追求一条情况会先变糟的道路。因为他们当前的范式允许他们继续扩大规模，而对于这种新范式，他们必须下注去赌，还必须解决一些非常困难的技术问题——而这些问题我们已经思考了很多年。

[49:03](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2943s) We know people who have thought about these things for many years, and when I talk to them, it makes sense that it's doable. But you need to think about those challenges for a long period of time. So if everything goes right with Oak, What happens with the company? What kind of company are you building? Uh, if everything goes right, we uh, implement the architecture, we can have genuine uh, continual learning and we can form abstractions so that we can do planning and reasoning and and we, so sort of like true intelligence.

> **译**：我们认识一些已经思考这些问题很多年的人，每当我和他们交谈时，我都觉得这在逻辑上是行得通的。但你需要对这些挑战进行长期的深入思考。那么如果Oak一切顺利，公司会怎样发展？你们正在打造一家什么样的公司？呃，如果一切顺利，我们实现了这个架构，就能拥有真正的持续学习能力，并能形成抽象概念，从而进行规划和推理，这样我们就能实现某种意义上的真正智能。

[49:36](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=2976s) And then, you know, it's hard to imagine just exactly what will happen by then. But I think humans will become irrelevant. I don't think that's true at all. We don't either. I think the world becomes exciting and even more exciting and interesting and for humans. But in particular, I think there are the, you have to wonder about the large language models. They might be at risk. When this eventually happens, you know, I'm sure they'll get a good run. They've already had a good run. You know, they've been very successful.

> **译**：然后，你也知道，很难确切想象到那时究竟会发生什么。但我认为人类会变得无关紧要。我完全不这么认为。我们也不这么认为。我觉得对人类而言，世界会变得令人兴奋，甚至更加精彩有趣。但具体来说，我想你不得不好奇大语言模型会怎样。它们可能会面临风险。当这一天最终到来时，我知道它们肯定会有过一段辉煌的时期。它们现在就已经很辉煌了。你知道，它们一直非常成功。

[50:08](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=3008s) And let me say, just for for clarity that, uh, large language models are an amazing scientific breakthrough, a breakthrough in the skillful use of language behind neural networks. is totally unanticipated. You know, it was always a holdout for symbolic methods. in language, and they have totally changed how that's thought about now. Yeah. So it's a big breakthrough. So, it's frustrating to me that we have to, you know, just celebrate that we've made this great progress in the sub, subset of the problem of AI and enjoy that.

> **译**：为了把话说清楚，我想补充一点：大语言模型是一项了不起的科学突破，是在神经网络背后娴熟运用语言的突破，这完全出乎意料。要知道，语言领域向来是符号主义方法的坚守阵地，而它们彻底改变了如今人们对此的看法。是的。所以这是一个重大的突破。因此，让我感到沮丧的是，我们不得不——你知道，本来只需庆祝我们在 AI 问题的这个子集上取得了如此巨大的进展并享受其中就好。

[50:42](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=3042s) Instead, It has to pretend to be all of AI. All of intelligence is not fluid, capable use of language. There's so much more. It's an important part. You know, it's like, 20% or a quarter of intelligence. There's more. We're not done. Yeah. If everything goes right. Are you imagining that there's a single mind that can do everything from learn how to swing from tree branches to make a spaceship? Uh, to, you know, all these various things we've talked about today? Is it a single mind and is it a single set of weights?

> **译**：相反，它却不得不假装自己就是全部的 AI。全部的智能并不只是流畅、娴熟地运用语言。智能远不止于此。语言确实是一个重要部分，大概占智能的 20% 或四分之一吧。但还有更多东西，我们还没有完成。是的。如果一切顺利的话。你设想的是存在一个单一的心智，能做到从学会在树枝间摆荡到制造宇宙飞船，再到我们今天谈到的所有这些各种各样的事情吗？它是一个单一的心智，并且是一套单一的权重吗？

[51:19](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=3079s) That can that can do all these things or is it? It's a single design. Okay. Many different, there'll be many minds. Hmm. Okay, so it's a single design that reacts to different environments. And different versions of that mind would learn different things because they have different experience. This sort of goes back to the big world hypothesis that there are infinitely many things to learn. So one system cannot learn internally many things. And like, I think Rich already mentioned this, but if you have 2 of these systems, if you have 2 of the largest systems in the world, then it is trivial that they cannot model each other because they are equally complex.

> **译**：能够做到所有这些事情，还是说不是这样？它是一个单一的设计。好的。会有许多不同的——将会有很多个心智。嗯。好的，也就是说它是一个针对不同环境做出反应的单一设计。而那个心智的不同版本会因为拥有不同的经验而学到不同的东西。这有点回到“大世界假说”，即存在无穷无尽的东西需要学习。因此，单个系统无法在内部学会那么多东西。而且，我想 Rich 之前已经提到过这一点，如果你有两个这样的系统，如果你拥有世界上最大的两个系统，那么显而易见它们无法彼此建模，因为它们的复杂程度相当。

[51:55](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=3115s) So a single system would never be able to get to a point where it can learn everything. It would always be multiple systems that are learning from their own experience. You guys are hiring? What kind of people you looking for? We are hiring. The initial team, most of it we already have in our mind. So these are people who have thought about these ideas in the past, in many, uh, you know, for a long time, and we are gonna take a slightly different approach because this is a different paradigm. It doesn't make sense to become large very quickly because, in some sense, everyone we hire has to come to see what we see.

> **译**：因此，单个系统永远无法达到能够学会一切的程度。永远都会是多个系统各自从自身的经验中学习。你们在招人吗？你们在找什么样的人？我们在招人。初始团队的人选大部分我们心里已经有数了。这些人过去很长一段时间里一直在思考这些想法，而且我们打算采取一种略有不同的方式，因为这是一个不同的范式。迅速把团队规模做大并没有意义，因为在某种意义上，我们雇佣的每一个人都必须逐渐看到我们所看到的图景。

[52:32](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=3152s) and not everyone sees that. So we're going to start small, slowly grow to maybe a handful or 2 or 3 and then go from there. We want to be super aligned. I want to be super aligned so that we can be very productive working together and scaling the progress. Very, very cool. Wonderful. I love this conversation. Thank you for taking the time to share what you're up to. You are, you know, an unusually deep thinker about where reinforcement learning and algorithmic design will go. And it was a true pleasure to get to explore it together with you today.

> **译**：而并非每个人都能看到这一点。所以我们会从小规模起步，慢慢发展到大概几个人，或者两三小群人那样，然后再以此为基础继续推进。我们希望达到高度一致，我希望团队高度同频，这样我们才能非常高效地协同工作，不断扩大进展。非常非常酷。太棒了。我很喜欢这次对话。感谢你们抽出时间来分享你们正在做的事情。你对于强化学习和算法设计未来将走向何方的思考可谓异乎寻常地深刻，今天能与你一起探讨这些真是莫大的荣幸。

[53:09](https://www.youtube.com/watch?v=xH7U7w9Qzlo&t=3189s) So thank you. Thank you very much. Thank you, our pleasure.

> **译**：那么，谢谢。非常感谢。谢谢，这是我们的荣幸。
