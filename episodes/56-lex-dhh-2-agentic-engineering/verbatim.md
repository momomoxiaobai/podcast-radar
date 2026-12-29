# Lex Fridman × DHH #2: Future of Programming & Agentic Engineering · 完整逐字稿

> **来源说明**：源自 Lex Fridman Podcast 官方英文完整逐字稿（https://lexfridman.com/dhh-2-transcript）
>
> **阅读导航**：本页为 100% 完整原始文本（零删减，支持上方关键词检索跳转）。快速把握核心结论请切换 [[tab:digest|精华摘要]]，图文结构化精读请切换 [[tab:transcript|精编文稿]]，人物与概念速查见 [[tab:glossary|人物与术语]]。

---

## Host of the Lex Fridman Podcast.

<figure>
  <img src="assets/cover.jpg" alt="Lex Fridman Podcast #501 · 开场演播室实景（David Heinemeier Hansson (DHH) / Lex Fridman）">
  <figcaption>现场实景：<strong>Lex Fridman Podcast #501 · 开场演播室实景（David Heinemeier Hansson (DHH) / Lex Fridman）</strong></figcaption>
</figure>

## Table of Contents

## Episode highlight

**DHH** `[00:00:00]`: There are decades where nothing happens and weeks where decades happen. And we have seen decades of progress happen in the last nine months. If you&#8217;re not recognizing the gravity of the moment, that&#8217;s the delusion. That&#8217;s the psychosis. Who would not get delirious if suddenly a genie pops out of the bottle and says, &#8220;You can have whatever you want. Every feature you&#8217;ve ever dreamed of in an operating system, I can deliver them to you, most of them in five minutes, a few in 20, and if we really go hog wild, it&#8217;s gonna take me two hours.&#8221; I want the fastest car breaking the speed limits. I want the diver watch that can go down the Mariana Trench. I want the operating system that can install in less than 60 seconds.

> **译**：有些年代什么也没发生，而有些周里却发生了几个年代的事情。过去九个月里，我们见证了数十年的飞速发展。如果你没有意识到这个时刻的分量，那便是自欺欺人，是彻底的妄想。突然间，一个神仙从瓶子里跳出来对你说：“你想要什么都可以。你梦寐以求的操作系统里的每一个功能，我都能为你实现，大部分只需五分钟，少数要二十分钟，如果我们真的放飞自我，最多也就花两个小时。”谁能不为之狂喜呢？我想要打破速度极限的最快赛车，我想要能够潜入马里亚纳海沟的潜水表，我想要能在不到60秒内安装完毕的操作系统。

**DHH** `[00:00:48]`: One of the things I always loved about race cars was when I would stumble out of the car absolutely smashed and barely able to hold my head up, and I&#8217;d lay down on the garage floor and just think, &#8220;Holy fuck, I&#8217;m alive.&#8221; The Overton window does not open itself. It opens one nudge at a time by people risking a little. A little reputation, a little pushback, a little criticism, or maybe sometimes a lot of reputation or a lot of criticism or a lot of pushback. Creating life with another human that you love is literally the peak experience of being on the planet.

> **译**：我一直以来对赛车爱不释手的原因之一，就是在跌跌撞撞地爬出赛车时，整个人筋疲力尽、头重脚轻，然后躺在车库冰冷的地面上，脑子里只有一个念头：“他妈的，我还活着。”奥弗顿之窗（Overton window）不会凭空开启。它需要人们甘冒一点点风险，一次推开一小步。冒一点声誉的风险，承受一点反对、一点批评，有时甚至要冒巨大的声誉风险、经受强烈的批评与阻挠。与自己所爱的人共同孕育生命，绝对是地球上无与伦比的巅峰体验。

## Introduction

**Lex Fridman** `[00:01:28]`: The following is a conversation with David Heinemeier Hansson, also known as DHH, creator of Ruby on Rails, CTO of 37signals, creator of the new Omarchy Linux operating system, best-selling author, race car driver, and one of the most outspoken and prolific programmers in the world. For the past 20-plus years, for him, programming meant meticulously handcrafting beautiful Ruby code. But recently, since late 2025, DHH has embraced the AI revolution and has openly transformed himself into, once again, one of the most outspoken and prolific agentic engineers, even though he hates that term. So let&#8217;s say practitioners of whatever programming is becoming where AI is doing most of the actual programming and the human steers the ship with high-level design, vision, and taste. Yes, it&#8217;s true.

> **译**：以下是对大卫·海因梅尔·汉森（David Heinemeier Hansson，人称 DHH）的访谈。他是 Ruby on Rails 的创造者、37signals 的首席技术官、全新操作系统 Omarchy Linux 的缔造者、畅销书作家、赛车手，也是世界上最直言不讳、最多产的程序员之一。在过去的20多年里，对他而言，编程意味着一丝不苟地手工雕琢优美的 Ruby 代码。但最近，自 2025 年末以来，DHH 拥抱了人工智能革命，再次公开转型为最高产、直言不讳的智能体工程师（agentic engineer）之一——尽管他讨厌这个称呼。所以，我们可以称之为“编程新形态”的实践者，在这一形态下，人工智能承担了绝大部分实际编程工作，而人类则通过高层设计、愿景和审美来掌舵。没错，事实确实如此。

**Lex Fridman** `[00:02:28]`: DHH is at times controversial, but he&#8217;s always fearless, brilliant, and fun to talk to. This was, once again, an intense, eye-opening, and a wild rollercoaster ride of a conversation. This is a Lex Fridman podcast. To support it, please check out our sponsors in the description where you can also find links to contact me, ask questions, give feedback, and so on. And now, dear friends, here&#8217;s DHH.

> **译**：DHH 有时饱受争议，但他总是无所畏惧、才华横溢且妙趣横生。这又是一场激烈、大开眼界且惊心动魄的疯狂对话。这里是 Lex Fridman 播客。为了支持本节目，请查看简介中的赞助商信息，在那里你还可以找到与我联系、提问、反馈等的链接。现在，亲爱的朋友们，有请 DHH。

## Programming with AI agents

**Lex Fridman** `[00:02:56]`: 13 months ago, we sat down right here to talk about programming, and then everything changed. At that time, you were a bit skeptical about the role of AI in the process of programming, and then we went through this rapid evolution of agentic engineering. So simple question to start: How has your view on AI&#8217;s role in programming changed? Are you excited? Are you terrified?

> **译**：13 个月前，我们正是在这里坐下来谈论编程，随后一切都变了。当时，你对人工智能在编程流程中的作用还持有些许怀疑态度，然后我们就经历了智能体工程的飞速演进。所以，开门见山地问一个简单的问题：你对人工智能在编程中作用的看法发生了怎样的改变？你感到兴奋，还是惊恐？

**Lex Fridman** `[00:03:23]`: Are you on an emotional rollercoaster ride?

> **译**：你是在经历情绪上的过山车吗？

**DHH** `[00:03:26]`: I am incredibly excited.

> **译**：我感到无比兴奋。

**Lex Fridman** `[00:03:29]`: You&#8217;ve been talking about fun a lot.

> **译**：你经常提到“乐趣”这个词。

**DHH** `[00:03:31]`: There is none of the existential threat. That doesn&#8217;t exist for me as an emotional component. It is only there as an intellectual component, and the emotional component for me is 100% pure, unadulterated joy- &#8230; and optimism and amazement that we&#8217;ve made computers do this. And I find it so interesting that we talked just 13 months ago because it&#8217;s like we talked in different universes, different eras. I love this quote. I think it&#8217;s Lenin. There are decades where nothing happens and weeks where decades happen. And we have seen decades of progress happen in the last nine months. I mean, imagine you&#8217;re there when the Wright brothers take flight.

> **译**：这里面完全没有生存威胁。作为一种情绪成分，它对我来说根本不存在。它只存在于理智层面，而我的情绪成分则是 100% 纯粹、毫无掺杂的喜悦、乐观，以及对我们竟然能让计算机做到这一点的惊叹。我觉得非常有趣的是，就在 13 个月前我们还在交谈，那感觉就像是在不同的宇宙、不同的时代对话。我很喜欢这句话，我想它是列宁说的：有些年代什么也没发生，而有些周里却发生了几个年代的事情。在过去的九个月里，我们见证了数十年的飞速发展。试想一下，当莱特兄弟实现人类首次飞行时，如果你身处现场……

**DHH** `[00:04:21]`: Yesterday, the New York Times would write, &#8220;It&#8217;s gonna be 10,000 years before we fly,&#8221; and then the day after, we&#8217;re up in the skies, and just a few years after that, there were cross-Atlantic planes. The whole world has completely changed. What a blessing to be there in that moment. If you zoom out and look at all of human history, how many humans got to live within the same epoch that they were born in? They never saw that complete change of the world and of society. And to have been blessed with two of those feels just such a privilege. I got to see the internet- &#8230; from pre-internet to post-internet, and then now pre-AI, post-AI. What an amazing run. How fortunate.

> **译**：昨天《纽约时报》还在写道：“人类要飞上天空还得等上一万年”，而到了第二天，我们就已经翱翔在蓝天之上了，再过几年就有了跨大西洋航班。整个世界彻底变了样。能身处那个历史瞬间是何等的幸运。如果你放眼整个人类历史，有几个人能够生逢其时，亲眼见证自己出生的那个时代发生天翻地覆的变化？他们从未见过世界和社会的这种彻底变革。能够有幸经历其中两次，我感到无比荣幸。我经历过互联网时代——从前互联网到后互联网时代，现在又经历了人工智能前夜与后人工智能时代。多么神奇的旅程啊，何其幸运。

**Lex Fridman** `[00:05:12]`: Yeah, but the thing is, this feels like a thing that happened faster than anything else in human history.

> **译**：是的，但问题是，这感觉像是人类历史上发展速度最快的事物。

**DHH** `[00:05:18]`: Correct.

**Lex Fridman** `[00:05:18]`: So I would say somewhere around December, maybe late November-

> **译**：所以我想大概在 12 月左右，也许是 11 月下旬——

**DHH** `[00:05:22]`: November 24.

**Lex Fridman** `[00:05:24]`: This is&#8230;

> **译**：这简直是……

**DHH** `[00:05:26]`: That&#8217;s the exact moment.

> **译**：就是那个确切的时刻。

**Lex Fridman** `[00:05:26]`: You know, when they talk about when one nation invades another in a world war or something like this, it&#8211; this is how we talk about AI changing everything. Yeah, the&#8230; And it really just shifted for many great developers. It shifted to where AI is doing some basic autocomplete, maybe writing 5, 10, 15, 20% of code, to writing 80% of code.

> **译**：你知道的，当人们谈论某个国家在世界大战中入侵另一个国家时，我们就是用这种语气来谈论人工智能改变一切的。是的，而且对于许多优秀的开发者来说，它确实发生了转变：从最初人工智能只提供一些基础的自动补全、编写大约 5%、10%、15% 或 20% 的代码，直接跃升到编写 80% 的代码。

**DHH** `[00:05:49]`: Or 100.

**Lex Fridman** `[00:05:50]`: Or 100, yeah, especially if it&#8217;s not a public-facing product.

> **译**：甚至 100%，是的，尤其是当它不是面向公众的产品时。

**DHH** `[00:05:54]`: To me, that&#8217;s why even when I look back upon our conversation a year ago, I don&#8217;t actually have different opinions. I have the same opinions. A year ago, I did not like the mode of AI we were offered. It was the autocomplete mode, or it was the AI chatbot mode. Now, the chatbot I actually liked, as we talked about. Great tutor right from the get-go, great way of looking things up on the internet, not what was gonna replace me chiseling code. But- &#8230; then we get the agents.

> **译**：对我来说，正因如此，当我回看一年前我们的谈话时，其实我的观点并没有变。我的观点依然如故。一年前，我并不喜欢当时提供给我们的 AI 模式。那是自动补全模式，或者说是 AI 聊天机器人模式。现在，正如我们所讨论的，聊天机器人我其实挺喜欢的。从一开始它就是个绝佳的导师，是网上查阅资料的好方法，但它并不是那种能取代我亲手雕琢代码的东西。不过——随后我们迎来了智能体。

**Lex Fridman** `[00:06:28]`: Yeah.

> **译**：对。

**DHH** `[00:06:28]`: And the agents start out being curiosities for about five minutes, and then they get amazing, and then they get, &#8220;Oh my God, is this AGI?&#8221; And all of that happened since last year, even just in, within the last nine months. We have basically these few phases here. We have AI in the pre-agentic era. I was excited about that, but it was not fundamentally rewriting the rules of the game for me. It was not completely changing how I worked. I was still chiseling code, I just had a little helper, a little sidekick-

> **译**：智能体刚出现时，大家觉得新鲜好奇了大概五分钟，然后它们就变得惊艳无比，接着人们就会想：“天哪，这难道就是 AGI 吗？”所有这一切都发生在去年以来，甚至就在过去的九个月里。我们基本上经历了以下几个阶段。在智能体时代之前，我其实对 AI 很兴奋，但它并没有从根本上为我重写游戏规则。它没有彻底改变我的工作方式。我仍然在亲手敲代码，只是多了一个小帮手、一个小跟班——

**DHH** `[00:07:08]`: &#8230; who could bounce ideas off, and I could look up this information online and so forth in a more efficient way. It was just a more efficient way to do what I was already doing, and it didn&#8217;t change the emotional connection I had to the computer. Then we get to November 24th, 2025. Opus 4.5, to me, was the dividing line, where suddenly&#8230; I didn&#8217;t even try it on the 24th. I think I tried it on the 26th. I gave it a couple of tasks, and I realize that the quality of the output is uncannily close to what I would&#8217;ve written. And I remember just leaning back and thinking, &#8220;What just happened?&#8221;

> **译**：可以跟它碰撞想法，可以用更高效的方式在网上查阅信息等等。它只是让我做原本就在做的事情变得更加高效，并没有改变我和计算机之间的情感连接。然后我们来到了 2025 年 11 月 24 日。对DHH我而言，Opus 4.5 是一个分水岭，当时突然间……我甚至在 24 号都没试用它，我想我是 26 号才用的。我给它下了几个任务，然后我意识到，它输出的质量跟我自己写出来的代码简直惊人地相似。我记得自己当时往后靠在椅背上，心里想：“刚刚发生什么了？”

**DHH** `[00:07:55]`: &#8220;How did we go from this autocomplete mess that I was talking to you about in the summer to this just a few short months later? How did we get both the increase in intelligence and then also the increase in usability?&#8221; This agent harness question where I don&#8217;t know if Opus 4.5 was that much smarter than Opus 4, which is what we had in the summer, but its ability to instrument your computer, to use tools, to check its own work, to apply its intelligence in such a way that you could get real meaningful work out of it, was completely different. And I think this is then the big change that happens for almost anyone who paid attention and started playing with it over the Christmas break. This is what I heard-

> **译**：DHH：我们怎么在谈到你夏天跟我说的那些满是自动补全错误的混乱局面后，仅仅过了短短几个月就走到了这一步？我们又是怎么同时实现了智能水平和易用性的提升？这种代理外壳（agent harness）的问题在于，我并不确定 Opus 4.5 是否真的比我们在夏天拿到的 Opus 4 聪明多少，但它驾驭电脑、使用工具、检查自身工作、以某种方式应用其智能从而让你从中获得真正有意义工作的能力，是完全不同的。我认为，对于任何关注并在圣诞假期开始试用它的人来说，这就是发生的最大变化。这就是我听到的——

**DHH** `[00:08:44]`: &#8230; from Shopify and other places with lots of employees who suddenly had a breather, suddenly had a couple of weeks to lean back and just look at what was going on, gave it a try, and had the same mind-blowing experience that these agents were of a different genre than what we had before. And then what we get to is, I&#8217;m already excited at this point. Like, by December, I&#8217;m already revisiting sort of all my priors- &#8230; and going like, &#8220;Wow, if it can do this, can it also do that?&#8221; &#8220;Oh, yeah, it can.&#8221; And again, Opus 4.5 now looks like a retarded model. And this is the magic of this progress, is you think you&#8217;ve reached something&#8230; I remember thinking at the moment, &#8220;If this is the last model we get, I&#8217;ll be set. I&#8217;ll be happy.&#8221;

> **译**：DHH：……来自 Shopify 和其他地方的很多员工，他们突然有了喘息的机会，突然有了几周时间可以靠在椅子上，看看究竟发生了什么，试了一下，然后就有了那种颠覆三观的体验：这些代理完全属于不同于以往的全新类别。然后到了那个时候，我已经感到兴奋了。比如到 12 月份，我已经在重新审视我过去的所有先验观念——……并觉得：“哇，如果它能做到这一点，那它也能做到那一点吗？”“噢，是的，它确实能。”再说一次，现在回看，Opus 4.5 看起来就像个不够聪明的模型。这就是这种进步的魔力所在，你以为你已经达到了某种境界……我记得当时想过：“如果这是我们能得到的最后一个模型，我也满足了，我也会很高兴的。”

**Lex Fridman** `[00:09:39]`: Yeah. Yep.

> **译**：Lex Fridman：对。没错。

**DHH** `[00:09:39]`: I could live with Opus 4.5 for the next 20 years- &#8230; and you would hear no complaints from me because it was just so incredibly amazing to see an agent do all this work in the way that I wanted it done. Because it was not just about it being able to solve a task, it was also that I could look at its path there and go, &#8220;Yep. Yep. Maybe not there, but almost,&#8221; and it would give you two notes. You&#8217;ll get to where I wanted to go in the way I wanted to go there. You could produce code I wanted to merge. You could produce code that actually looked beautiful if it was written in Ruby. Rust, different question. But this ability for the agents to truly become an extension of how I wanted to work was very novel. But then we wait just until early spring, and suddenly we get sub-agents.

> **译**：DHH：我可以带着 Opus 4.5 过完接下来的 20 年——……你绝对听不到我有任何抱怨，因为它实在太不可思议了，看到一个代理能以我期望的方式完成所有这些工作。因为这不仅仅是关于它能够解决某个任务，还因为我可以看着它走过的路径并说：“对。对。也许那个地方不对，但已经差不多了，”而且它会给你两点提示。你会按照我想要的方式、以我想要的方向到达我想去的地方。你可以生成我想要合并的代码。如果你用 Ruby 编写，它甚至能产出看起来真正优美的代码。Rust 的话，则是另一回事。但代理能够真正成为我想要的工作方式的延伸，这种能力是非常新颖的。然而我们只需等待到初春，突然之间我们便迎来了子代理（sub-agents）。

**DHH** `[00:10:37]`: We get harnesses that can subdivide the task, and something that would take Opus quite a while suddenly took a fifth of the time, a 10th of the time, because it could get chopped up and suddenly you got eight sub-agents working for you. But both of those two first phases of the agentic age, to me, still felt like I had to drive. I could tell it what I wanted, where to look for it, and steer it a little bit when it went off, and then we&#8217;ll get there, and I would go much faster.

> **译**：DHH：我们得到了能够细分任务的外壳，原本需要 Opus 花费相当长时间的东西，现在只需要五分之一甚至十分之一的时间，因为它能被切碎，瞬间你就有八个子代理在为你工作。但在我看来，代理时代的头两个阶段，仍然让我觉得必须由我来开车。我可以告诉它我想要什么、去哪里找，当它偏离路线时稍微纠正一下，然后我们就能抵达目的地，而我的效率会提升很多。

**DHH** `[00:11:11]`: But I had to be in the driver&#8217;s seat. I had to tell it what I wanted, and I had to be the reviewer, the auditor of what was coming out. And then finally now, this summer, with Opus 5, Fable, and Sol, GPT Sol, and to a lesser extent, some of the open weight models, we&#8217;ve arrived at a new era where I&#8217;m not telling it where we&#8217;re going. I&#8217;m telling it the problem I have. I&#8217;m telling it the fuzzy, vague idea I have. It tells me where we&#8217;re going. It tells me which path to take, and I will still look at it because I&#8217;m a curious person and I like computers and I like the outcome of it, but I really kinda don&#8217;t have to. I&#8217;ve become optional in the part that produces the code that picks the route. Remember when early GPS systems came out?

> **译**：DHH：但我必须坐在驾驶座上。我必须告诉它我想要什么，而且我必须扮演审核者、审查员的角色，去检查产出的成果。而最后到现在，今年夏天，随着 Opus 5、Fable、Sol、GPT Sol，以及在某种程度上的一些开源权重模型，我们迎来了一个新时代：我不再告诉它我们要去哪里。我告诉它我遇到了什么问题。我告诉它我心中那个模糊不清的想法。它来告诉我我们要去哪里。它告诉我该走哪条路，而我仍然会去查看，因为我是一个好奇心强的人，我喜欢计算机，也喜欢它的结果，但我其实已经不需要这么做了。在生成代码、选择路径的环节中，我变得可有可无了。还记得早期 GPS 系统刚出来的时候吗？

**DHH** `[00:12:09]`: They were amazing compared to looking at a map, but you still wanted to pay attention. Is it gonna drive you in the harbor? I remember these newspaper articles. &#8220;Ah, GPS, they&#8217;re terrible because people don&#8217;t pay attention, they drive in the harbor.&#8221; When was the last time GPS drove anyone in the harbor? Like, that just doesn&#8217;t happen anymore. In fact, the cars now just drive themselves, right? And this is where we&#8217;ve arrived at now, that I can trust. For the domain I&#8217;m working in right now, I can trust it and feel completely confident that it&#8217;s gonna have my back. It&#8217;s not gonna do something stupid, and if it does something stupid, it&#8217;s gonna be able to recover.

> **译**：DHH：比起看地图，它们简直太棒了，但你还是得保持注意力。它会不会把你开进海港里？我记得当时的那些报纸文章。“啊，GPS 太糟糕了，因为人们不注意看路，把车开进海港里了。”上一次有人被 GPS 导航开进海港是什么时候？那样的事故已经不再发生了。事实上，现在的汽车已经能自己开车了，对吧？这就是我们现在所达到的状态：我可以信任它。对于我当前正在从事的领域，我可以信任它，并完全相信它能成为我的坚实后盾。它不会做出愚蠢的事情，即使它真的做了蠢事，它也能够恢复过来。

**Lex Fridman** `[00:12:45]`: Mm-hmm. We should mention that there&#8217;s all kinds of domains that-

> **译**：Lex Fridman：嗯哼。我们应该提到，程序员在各种各样的领域中——

**DHH** `[00:12:48]`: Correct.

**Lex Fridman** `[00:12:48]`: &#8230; programmers operate in. There&#8217;s&#8230; I actually don&#8217;t know, but I think the most common domain in development is, like, web dev CRUD. You have a database.

> **译**：Lex Fridman：……进行操作。有……其实我不太清楚，但我觉得开发中最常见的领域可能是像网页开发的增删改查（CRUD）。你有一个数据库。

**Lex Fridman** `[00:13:00]`: You have a user-facing interface, and it does something back and forth, and it could be internal to just one person, to multiple people, to a small number of people, or to the world. And I think for that, it&#8217;s&#8211; I mean, you could really get to the 100% of code written by AI and really almost&#8211; if you&#8217;re a good programmer and you have a good intuition about what&#8217;s happening behind the scenes, you can legitimately not look at the code, at least that&#8217;s been my experience. I don&#8217;t know how much prior experience with programming you need to have to kinda know that things are working correctly behind the scenes, like intuitively by observing the ripple effects, the symptoms of the system.

> **译**：Lex Fridman：你有一个面向用户的界面，它在前后端之间进行各种交互，这可以是一个人内部使用，也可以是多个人、一小群人，或是面向全世界。我认为对于这种领域，我是说——如果你是一个优秀的程序员，并且对幕后发生的事情有着良好的直觉，你真的可以达到 100% 的代码由 AI 编写，并且几乎——通过观察涟漪效应、系统的各种征兆，你从直觉上就能知道幕后一切运转正常，从而完全不用去看代码，至少这是我的经验。我不知道你需要在编程方面有多少先前经验，才能通过观察系统的蛛丝马迹，大致知道幕后是否正常工作。

**Lex Fridman** `[00:13:45]`: But I think for that domain it&#8217;s close to 100%, and then there&#8217;s domains like you&#8217;re also operating in, which is writing a Linux distribution. There, maybe there&#8217;s more because you&#8217;re obsessed with speed and all that kind of stuff. There, maybe you need to look at the code a little bit more. Then there&#8217;s maybe safety critical systems all the way down to operating a nuclear power plant or a self-driving car. Maybe you need to look at the code more carefully.

> **译**：Lex Fridman：但我认为对于那个领域来说，已经接近 100% 了，然后还有一些你也在涉足的领域，比如编写 Linux 发行版。在那里，情况可能有所不同，因为你痴迷于速度以及诸如此类的各种因素。在那里，你可能需要更多地查看代码。然后也许还有安全关键系统，一直到运行核电站或自动驾驶汽车。也许你需要更仔细地查看代码。

**DHH** `[00:14:12]`: Yes, but that said, AI is insanely capable at both finding-

> **译**：DHH：是的，话虽如此，AI 在发现——

**Lex Fridman** `[00:14:17]`: Yeah.

> **译**：Lex Fridman：对。

**DHH** `[00:14:17]`: &#8230; and fixing security vulnerabilities. This was the whole blowup about Fable. This model was so capable of finding holes that an attacker could exploit that it was simply not safe to release. So the irony here is that when you look at that field, it seems like we&#8217;ve reached levels of intelligence that virtually no human can match because many of these security holes are about stringing combo moves together. You find one little vulnerability here that by itself might not be the worst thing in the world, but then you combine it with four others, and suddenly you have RCE, remote command execution. Humans who are able to do that are very rare. They usually work inside state-sponsored organizations or other clandestine operations. They&#8217;re not just out and about finding things.

> **译**：DHH：……以及修复安全漏洞方面，能力强得惊人。这就是围绕 Fable 的全部轰动所在。这个模型寻找攻击者可利用漏洞的能力是如此强大，以至于发布它根本就不安全。所以这里的讽刺之处在于，当你审视那个领域时，你会发现我们已经达到了几乎没有任何人类能够匹敌的智能水平，因为许多这样的安全漏洞都涉及将组合招式串联起来。你在这里发现了一个小漏洞，它本身可能并非最糟糕的事情，但当你把它和其他四个漏洞结合起来时，突然之间你就有了一个 RCE（远程代码执行）。能够做到这一点的程序员非常罕见。他们通常在国家资助的组织或其他秘密行动中工作。他们可不会随随便便在外面瞎逛然后就能发现这些。

**DHH** `[00:15:14]`: So they&#8217;ve gotten so good at that. The Linux distribution is why I&#8217;ve gotten 100% AI pilled. Because I&#8217;ve been working on Omarchy for the last three months, this version that just dropped a few days ago called Quattro. And almost right from the beginning I&#8217;m working on that version, the agent acceleration neared 100%, and in the last two months it has been 100%. I have not written-

> **译**：DHH：所以它们在这方面变得非常厉害。之所以我对 AI 达到了百分之百的笃信（pilled），正是因为这个 Linux 发行版。因为在过去的三个月里，我一直在致力于 Omarchy 开发，这个版本几天前刚发布，名叫 Quattro。几乎从一开始我就在开发这个版本，代理的加速效果就接近 100%，而在过去的两个月里，这已经是百分之百了。我根本没有写过——

**Lex Fridman** `[00:15:42]`: Really?

> **译**：Lex Fridman：真的吗？

**DHH** `[00:15:43]`: &#8230; any of the code that&#8217;s shipped in Quattro by hand. I&#8217;ve reviewed the shape of all of it. I&#8217;ve reviewed the individual lines of anything that&#8217;s critical in the model layer of the system, and I&#8217;ve not looked at a bunch of the UI code. I have not looked at a bunch of the auxiliary code, and I&#8217;ve not written any of the new functionality entirely by hand. But then the web part, actually evolving Basecamp and Hey, our professional products that have lots of users and are relatively large code bases, have proven surprisingly tricky to fully accelerate with agents. We just released Basecamp 5 not too long ago. That was the first product at 37signals that was really agent accelerated. Because we were in this final sprint phase from around February. By then, agents were already good.

> **译**：……Quattro 中没有任何代码是完全手写的。我审阅过其中所有代码的结构，审阅过系统中模型层所有关键代码的单行逻辑，而至于许多 UI 代码我则没有看。我也没看许多辅助代码，并且没有任何新的功能是完全由我亲手编写的。不过，实际迭代 Basecamp 和 Hey——我们拥有大量用户且代码库相对庞大的专业产品——这部分的网页端却出奇地棘手，很难完全通过 Agent 来进行全速加速。我们不久前刚刚发布了 Basecamp 5。那是 37signals 第一款真正实现了 Agent 加速的产品。因为我们大约从 2 月份开始就进入了最终的冲刺阶段。到了那个时候，Agent 已经相当优秀了。

**DHH** `[00:16:44]`: And we had this early surge of, &#8220;It&#8217;s solved. We can just have the designers do the programming. They know what features they want. They know what shape they want it to take. Let them vibe.&#8221; And we let them vibe. And we ended up with a lot of PRs that individually perhaps could have been justified for a hot moment, but taken all together, destroyed the architecture of the system. And we actually had to clean up manually, mop it up by hand, by human hand, to get back to an architecture that felt cohesive and coherent. So we still have a bit of that&#8211; that was February, by the way. Things are quite different now.

> **译**：我们当时经历了一阵初期的狂热浪潮，觉得：“这下问题彻底解决了。我们完全可以直截了当地让设计师来写代码。他们清楚自己想要什么功能，也知道产品该呈现出什么样的形态。让他们随性发挥吧（vibe）。”于是我们就让他们随性发挥了。结果我们得到了大量的 Pull Request，如果单看每一个 PR，在当时那种狂热的情境下或许还能说得过去，但把它们全部组合在一起，却彻底破坏了系统的整体架构。我们最终不得不亲自进行清理，靠人工亲自动手去擦屁股、收拾残局，才好不容易恢复了那种凝聚且连贯的系统架构。所以我们至今仍然保留着一部分这种习惯——顺便说一句，那是 2 月份的事。而现在情况已经大不相同了。

**Lex Fridman** `[00:17:25]`: Well, hold on a second. What&#8217;s the lesson from that? Is one of the lessons from that that you have to be a programmer at this stage to be able to vibe code?

> **译**：好吧，等一下。这里面吸取的教训是什么？其中一个教训是不是：在现阶段，你必须首先是一个程序员，然后才能去搞这种“ vibe 编程”（凭直觉用 AI 编程）？

**DHH** `[00:17:33]`: To be able to vibe code on existing substantial-

> **译**：要想在现有的、庞大的……

**Lex Fridman** `[00:17:38]`: I see.

> **译**：我明白了。

**DHH** `[00:17:38]`: &#8230; code bases, even if they&#8217;re crud, if you wanna retain the element of architecture that got that system to where it was. Now, that&#8217;s also a point where I&#8217;ve stressed many times that when people accuse vibe coders of being slob generators, I go right back at them and say, &#8220;Have you looked at the average programmer&#8217;s output?&#8221; That is some other slob too. If you&#8217;ve looked at behind the scenes of many great companies and what their code bases look like after there&#8217;s been 3,000 humans through them, they&#8217;re awful. Absolutely awful.

> **译**：……代码库上进行 vibe 编程，即便这些代码库一团糟，如果你还想保留曾经让这个系统走到今天的那些架构精髓的话，就必须如此。现在，这也是我多次强调的一点：每当有人指责 vibe 程序员是在批量生产烂代码（slob generators）时，我都会直接反击并质问他们：“你们看过普通程序员写出来的代码产出吗？那同样也是一堆烂摊子。”如果你深入幕后去看那些优秀的科技公司，看看当有 3,000 名人类程序员经手之后它们的代码库变成了什么样，你会发现它们极其糟糕。绝对是一团糟。

## How software will change

**Lex Fridman** `[00:18:14]`: Can you tell me the intuition you have? I seem to—just stepping back and observing the different apps that we all rely on, I don&#8217;t know, Adobe Photoshop, all this kind of stuff—there seems to be&#8230; the progress on development there has not accelerated. So why is it, what lessons can you draw from Basecamp, like well-established, huge user base? Why aren&#8217;t we seeing, like, super rapid increase in, like, new updates, features, all this kind of stuff in these well-established apps?

> **译**：你能分享一下你的直觉吗？我似乎在想——退一步讲，观察我们所有人日常依赖的不同应用，比如说 Adobe Photoshop 之类的各种软件——感觉它们的开发进展并没有加速。所以这是为什么呢？从像 Basecamp 这样拥有成熟且庞大用户基础的产品中，你能总结出什么教训？为什么我们没有在这些成熟的应用中看到新更新、新功能等各方面呈爆发式的超级迅猛增长？

**DHH** `[00:18:44]`: Multiple reasons. I&#8217;ll start with the first one that&#8217;s the most critical. As soon as you&#8217;re having human teams work together on something, the bottleneck is rarely implementation. It&#8217;s human bandwidth and communication. When you have a product manager and a couple of designers and a VP above them and a CTO above them, and everyone wants to be part of the shaping process because we&#8217;re all justifying why we&#8217;re here, that&#8217;s where all the productivity goes to die. The revelation I&#8217;ve had working on Omarchy the last three months is that to get that magical 10X, 100X, in a few rare cases, 1000X productivity boost, you have to interact with the agents directly, and you cannot intermediate that bandwidth with another human because it&#8217;s simply too slow.

> **译**：原因有很多。我先说最关键的第一点。一旦你让团队里的多个人类协同合作搞一件事情，其瓶颈往往就不是实现本身了，而是人类之间的带宽和沟通成本。当你拥有一个产品经理、好几个设计师、一个在他们之上的副总裁（VP）以及一个在之上的首席技术官（CTO），并且每个人都想插手产品规划（shaping）过程，因为大家都得证明自己为什么存在、刷存在感——所有的生产力就是这么被活活耗死的。过去三个月里，我在开发 Omarchy 时获得的重大启示是：要想获得那种神奇的 10 倍、100 倍、在某些极少数情况下的 1000 倍的生产力暴增，你必须直接与 Agent 交互，绝对不能在中间插入另一个人来转接带宽，因为那实在是太慢了。

**DHH** `[00:19:49]`: And on the one hand, that&#8217;s a bit of a bummer. I mean, I like humans, and it&#8217;s great to work together. But it also means we need to temper our expectations with what these agents can do if it&#8217;s humans driving it, and you have three layers of approval and all the other machinery of a large corporation. The implementation part is only a small segment of it. The other thing I&#8217;d say is that most organizations don&#8217;t know what they want. They don&#8217;t know how to make it better. They&#8217;re not bottlenecked on implementation. They&#8217;re bottlenecked on ideas. They&#8217;re bottlenecked on vision. They&#8217;re bottlenecked on taste. And if you don&#8217;t have those elements in excess of your implementational capacity, it doesn&#8217;t help. So you can make a lot of shitty ideas come true, then what? Are you gonna ship that?

> **译**：一方面，这确实挺让人沮丧的。我的意思是，我挺喜欢人类的，大家一起合作感觉很棒。但这也意味着，如果是由人类来主导、且背后还要经过三层审批流程以及大公司的各种官僚机器，我们就必须对这些 Agent 能够发挥的威力调低预期。代码实现环节其实只是其中很小的一小部分。我要说的另一件事是，大多数组织根本不知道自己究竟想要什么。他们不知道该怎么把产品做得更好。他们的瓶颈根本不是实现能力，他们的瓶颈是创意，是愿景，是品味。如果你的这些元素无法压倒性地超越你的代码实现能力，那么再强的技术也帮不了你。所以，你可以把无数烂点子变成现实，那又怎样？难道你真要把那些东西发布出去吗？

**DHH** `[00:20:46]`: That sounds like, I don&#8217;t know, something coming out of Microsoft. That&#8217;s not what we&#8217;re trying to replicate here. That process is not actually&#8230; Because we already had this. If you step back for a moment and think of the towering organizations we have who have had tens of thousands of programmers at their disposal. I mean, I&#8217;m picking on Microsoft here. I love Microsoft some of the time, but I&#8217;ll pick on them in this case because they have had endless resources, endless programming capacity for decades, right? This is what&#8217;s showing us that just being able to write a lot of code does not produce great compelling software. Now, the other thing is we&#8217;ve had this capacity for about six months. That&#8217;s not very long in human life cycle capacity of internalizing what&#8217;s going on.

> **译**：听起来这就像是——我不知道，微软会干出来的事。这可不是我们在这里试图复制的东西。那种流程实际上根本行不通……因为我们以前就经历过。如果你退一步想一想，那些曾经拥有数万名程序员供其调遣的庞大组织。我是说，我在这里拿微软举例。我有时候其实挺喜欢微软的，但在这种情况下我还是得拿他们开刀，因为几十年来他们拥有无尽的资源、无尽的编程产能，对吧？然而现实正向我们证明：仅仅具备编写大量代码的能力，并不能产出真正引人入胜的伟大软件。另一方面，我们拥有这种强大的 AI 产能其实也才大约六个月。在人类消化和内化新事物的生命周期里，这根本算不上多长时间。

**DHH** `[00:21:40]`: And I think it&#8217;s actually funny that the critique of AI is, why isn&#8217;t it going faster? What are you talking about? We&#8217;ve not had any other form of progress that has moved as fast as AI, and you&#8217;re impatient because in the last three months we haven&#8217;t rewritten the whole world and made it a utopia of software goodness?

> **译**：而且我觉得很有意思的一点是，外界对 AI 的批评竟然是：为什么它的发展速度不够快？你们在说什么呢？人类历史上从来没有过任何其他形式的进步能像 AI 这样发展得如此迅猛，而你们居然还感到不耐烦，就因为在过去三个月里我们还没能重写整个世界、把它变成一个软件天堂？

**Lex Fridman** `[00:21:59]`: You&#8217;re basically saying everybody should be switching to Linux now. One of the arguments is, like, we can rewrite all the software that&#8217;s not available in Linux in Linux. Linux has been the love of my life for many years, but one of the reasons I&#8217;m still attached to Windows and now Mac is because of video editing, Premiere.

> **译**：你这基本上是在说，所有人现在都应该转去用 Linux。其中一个论调是，我们可以用 Linux 把所有在 Linux 上没有的软件全都重写一遍。Linux 多年来一直是我的挚爱，但我之所以至今仍然离不开 Windows 归根结底是因为视频剪辑软件 Premiere。

**DHH** `[00:22:15]`: We&#8217;re gonna fix that. But-

> **译**：我们很快会把这个问题解决的。但是——

**Lex Fridman** `[00:22:17]`: So the question is, who&#8217;s gonna build Premiere and Photoshop for Linux? And it feels like one person can now.

> **译**：所以问题就在于，谁来为 Linux 开发 Premiere 和 Photoshop？感觉现在一个人就能搞定了。

**DHH** `[00:22:27]`: 100% one person can.

> **译**：100% 一个人就能搞定。

**Lex Fridman** `[00:22:28]`: And so, and I&#8217;m allowed to be impatient. In fact, me or anyone else, impatience is the first step of doing it yourself, right? Like-

> **译**：所以，而且我有资格感到不耐烦。事实上，无论是对我还是对任何人来说，不耐烦正是你选择亲自动手去做的第一步，对吧？就像——

**DHH** `[00:22:40]`: Correct.

**Lex Fridman** `[00:22:40]`: &#8230; and there&#8217;s a community of tens of thousands of people that use Adobe Premiere or DaVinci, all these non-linear video editors, that know the frustrations. Everybody shares them. You can look at Reddit. You can look at the forums. Everybody knows it. I don&#8217;t know what it is. It may be the management. It may be the meetings. All the things you&#8217;ve always discussed is the bureaucracy that&#8217;s inside companies that&#8217;s slowing everything down in the development of features. But it feels like there&#8211; if you just let some of the developers loose with a bunch of agents, you can fix all that.

> **译**：……而且现在有一个由成千上万名使用 Adobe Premiere 或 DaVinci 等各种非线性视频编辑器的用户组成的庞大社群，大家都深知其中的种种痛点。每个人都有同感。你可以去看看 Reddit，可以去看看各大论坛。每个人都心知肚明。我不知道具体是什么原因，或许是管理层的问题，或许是没完没了的会议。就像你一直以来所讨论的那些大公司内部的官僚主义，正是它们在拖慢所有功能开发的后腿。但感觉只要——只要你放手让一些开发者带着一堆 Agent 甩开膀子大干一场，你就能把这些问题全解决了。

**Lex Fridman** `[00:23:13]`: But again, based on everything you&#8217;re saying, maybe the way to do that is to start over from scratch, maybe through open source, or somebody launches a new company, that within large companies now it&#8217;s hard to really accelerate into the agentic era by letting developers just build.

> **译**：但话又说回来，根据你所说的一切，解决这个问题的正确方式或许是彻底推倒重来，也许通过开源的方式，或者由某个人成立一家新公司。在如今的大公司内部，想要通过放手让开发者自行构建来真正加速迈入 Agent 时代，确实是太难了。

**DHH** `[00:23:33]`: This is the classic innovator&#8217;s dilemma. These companies have gotten so good, so established at the old way, and therefore their entire structure, management layers, processes are tuned for a time that no longer exists. But you can&#8217;t pivot that. These are super tankers. It just doesn&#8217;t happen. This is why we&#8217;re finally getting this upset in the technology industry. For a while, I was very upset about the duopoly between Apple and Google on mobile, because it felt like mobile was the most important computing platform that we had, and I could not see a path to unseat either Google or Apple sitting on top of that, controlling everything, taking their toll booth money. But the game has changed. This is no longer the most important platform.

> **译**：这是一个经典 Innovator's Dilemma（创新者窘境）。这些公司在旧有方式上变得如此成功、如此根深蒂固，以至于它们的整个结构、管理层和流程都是为了一个不再存在的时代而调优的。但你无法扭转这种局面。这些是超级油轮，根本转不过弯来。这就是为什么我们终于在科技行业看到了这种颠覆。有一段时间，我对苹果和谷歌在移动领域的双头垄断感到非常沮丧，因为我觉得移动端是我们拥有的最重要的计算平台，而我看不出有什么办法能把谷歌或苹果赶下台——它们坐在顶端，控制一切，收取过路费。但游戏规则变了，这不再是最重要的平台了。

**DHH** `[00:24:32]`: Mobile phones are important, but there&#8217;s also a lot of other form factors coming, whether it&#8217;s glasses or it&#8217;s earpieces or whatever else have you. It&#8217;s all in play now, but the computing platforms themselves are in play for the first time in probably 40 years, if you look at the desktop. Linux has been around since &#8217;91. It&#8217;s not taken off or taken over on the desktop. It&#8217;s taken over everything else. All the devices you have on your desk, your fridge, your toaster, everything runs Linux except for your computer. Now, funnily enough, your Android is actually Linux, but wrapped so sufficiently that you can&#8217;t really recognize it. But now there&#8217;s an opening, and the opening is exactly as you say it.

> **译**：手机当然很重要，但也有很多其他形态正在涌现，无论是眼镜、耳机还是其他什么。现在一切皆有可能，而且从桌面时代的角度来看，计算平台本身可能在40年来首次面临颠覆。Linux自91年诞生以来就一直存在，它并未在桌面上腾飞或接管一切，但它接管了其他所有领域。你桌上的所有设备、你的冰箱、你的烤面包机，除了你的电脑之外，一切都在运行Linux。有趣的是，你的Android其实也是Linux，只是被完美地封装了，以至于你根本认不出来。但现在出现了一个缺口，而这个缺口正如你所说的那样。

**DHH** `[00:25:21]`: If there&#8217;s a piece of software you depended on that bound you to Windows, it is completely within reach for you personally to start rewriting it. And maybe you won&#8217;t get to 100% coverage, but this is the old joke about Microsoft Office. &#8220;I only use 5%.&#8221; Yeah, well, we all use a different 5%. Well, what if we all just build our own 5%? What if I just took the functionality that I need and just did that? That is a completely different challenge and one agents are incredibly capable of doing right now today, and I&#8217;ve done it a lot of times over. So one of the amazing things I&#8217;ve found with the latest agent engaged is I have become a polyglot programmer, something I was absolutely not before. I was a Ruby programmer- &#8230; first and foremost, and then I dabbled a little bit in Bash-

> **译**：如果你所依赖的某款软件将你绑定到了Windows上，那么你完全可以亲自开始重写它。也许你无法做到100%的功能覆盖，但这就像关于微软Office的老笑话：“我只用了5%。”是的，好吧，我们每个人用的其实都是不同的5%。那么，如果我们大家只是各自构建自己需要的5%呢？如果我只提取我需要的功能并把它做出来呢？这完全是另一种挑战，而AI Agent现在就已经具备了极其强大的能力，我已经反复这样做过很多次了。因此，我发现使用最新Agent带来的最大惊奇之一就是，我变成了一个多语言程序员，这在以前是绝对不可能的。我首先是一个Ruby程序员，……然后在不得不的时候，才会涉足一点Bash——

**DHH** `[00:26:17]`: &#8230; when I had to. And in the last two months, I&#8217;ve written C++. I&#8217;ve written three applications that have shipped in Omarchy Quattro. I wrote a writing app. I was using this app called Typora, which is a very nice app-

> **译**：……当我必须这么做的时候。在过去的两个月里，我写过C++。我编写了三个随 Omarchy Quattro 一起发布的应用程序。我写了一个写作应用。我以前一直在用一个叫 Typora 的应用，这是一个非常不错的应用——

**Lex Fridman** `[00:26:32]`: Great, great app

> **译**：Lex Fridman：很棒，非常棒的应用

**DHH** `[00:26:33]`: &#8230; which in itself is based on another app called iA Writer, which was my real love on the Mac- &#8230; for a clean, simple Markdown writing environment. That&#8217;s where I write all my essays.

> **译**：……它本身又基于另一个名为 iA Writer 的应用，那是我在 Mac 上真正的最爱——……一个干净、简单的 Markdown 写作环境。我所有的文章都是在那里写的。

**DHH** `[00:26:45]`: And then I moved to Linux, and I couldn&#8217;t get iA Writer, so I moved over to this other tool called Typora. It was a piece of shareware, and it had a lot of features I just didn&#8217;t need. And about six weeks, seven weeks ago, I thought, &#8220;Do you know what? I only need 5% of Typora,&#8221; which is already a basic app. I literally told the agent to get going, that I wanted it written in C++ and Qt, because that would fit well with the aesthetic of what I was building with Quattro. And in, I think, about 20 minutes, it had the first version. I started using it, and it wasn&#8217;t quite right. Within two days, I&#8217;d given up Typora, and I wrote and have written all of my essays since that moment in Omawrite.

> **译**：后来我换到了 Linux，却无法使用 iA Writer，于是我转到了另一个叫做 Typora 的工具。它是一个共享软件，里面有很多我根本不需要的功能。大约六七周前，我想：“你知道吗？我只需要 Typora 5% 的功能。”而 Typora 本身已经是一个很基础的应用了。我直接告诉 Agent 开始行动，说我想用 C++ 和 Qt 来编写它，因为这与我在构建 Quattro 时所追求的审美完美契合。我想大概在 20 分钟内，它就写出了第一个版本。我开始使用它，虽然还不够完美。但在两天之内，我就彻底放弃了 Typora，从那一刻起，我所有的文章都是在 Omawrite 中撰写和完成的。

## AI impact on open source

**Lex Fridman** `[00:27:30]`: Can I ask for your advice and your vision about something? So what I find with agents, you can actually write something like a replacement for Typora that is perfectly customized to you, to your needs- &#8230; with just one user in mind. And then there&#8217;s a version of that that starts with one user in mind but expands to a larger audience. So I&#8217;ve actually written a large number of software just for me, and I find it easier to do and better to get my situation done. For example, I have a video editor I&#8217;ve written, which is very easy to do just for me.

> **译**：Lex Fridman：我能向你请教一些建议和看法吗？我发现用 Agent 的时候，你确实可以写出类似 Typora 替代品这样完全为你个人定制的软件——……只需考虑你这一个用户。然后还有一种版本，它以服务单一用户起步，但随后扩展到了更广泛的受众。所以实际上我写过大量专属于我自己的软件，我发现这样做不仅更容易，而且能更好地解决我的问题。例如，我写过一个视频编辑器，只为我自己使用起来非常简单。

**Lex Fridman** `[00:28:06]`: I&#8217;ve never, unlike you, built something that&#8217;s used by a large number of people, and I find that a bit scary and intimidating. So, like, at this, with this agentic age, how do you take a step to actually build something that solves your problem, which I think is a beautiful way to build, but also expand it to actually useful for other people? Like, is there advice you can give, and do you also see the problem of how easy it is to just build a tool for yourself?

> **译**：与你不同，我从来没有构建过被大量人群使用的东西，这让我觉得有点可怕和畏惧。因此，在这个 Agent 时代，你如何迈出这一步：既构建出解决你自身问题的东西——我认为这是一种极美的构建方式——同时又将其扩展到对其他人真正有用的程度？比如，你能给出什么建议吗？你是否也看到了这种“为自己轻松构建工具”所带来的问题？

**DHH** `[00:28:35]`: Yes, but it is simpler than you think. By the time you&#8217;re done building the tool for yourself, you simply tell your agent to put it on GitHub. You don&#8217;t even have to do anything else. It will figure out how to put that repo on GitHub. It&#8217;ll write a nice README. It&#8217;ll start using GitHub releases so that you can track things. It&#8217;ll actually be a better software maintainer than you could ever be- &#8230; because it is far more patient, it is far more diligent in doing the drudgery of managing open source software than you are.

> **译**：是的，但它比你想象的要简单。当你为自己构建完工具后，你只需简单地告诉 Agent 将它放到 GitHub 上，甚至不需要做任何其他事情。它会弄清楚如何将这个代码库放到 GitHub 上，会写一份漂亮的 README，还会开始使用 GitHub releases 来帮你追踪各种事项。它实际上会成为一个比你所能做到的更好的软件维护者——……因为它远比你更有耐心，在处理开源软件管理的繁琐杂务时也远比你更勤勉。

**DHH** `[00:29:05]`: And you can simply get on with the joy of using the software that you built and evolving it as you see fit. Now, this gets into the big argument we&#8217;ve been having in open source for a while. Are AI contributions good or bad for the maintainer? There&#8217;s a lot of maintainers right now who are quite upset about the fact that they&#8217;re suddenly getting a huge influx of pull requests, of contributions from people who may not be the best programmers or programmers at all- &#8230; towards their software. I look at that argument and go, &#8220;Are you kidding me?&#8221; Here is a vein of free contributions that you can take or don&#8217;t take, but you&#8217;re complaining about the fact that they&#8217;re there? It sounds straight out of- My steak is too juicy and my lobster too buttery. What are you complaining about?

> **译**：然后你就可以直接去享受你所构建的软件带来的乐趣，并根据自己的需要不断演进它。这就引出了我们最近在开源界一直在激烈讨论的一个问题：AI 贡献对维护者来说究竟是好是坏？现在有很多维护者感到非常沮丧，因为他们突然收到了大量来自那些可能并不是最好程序员、甚至根本不是程序员的人的 Pull Request 和代码贡献——……针对他们的软件。我看到这种争论时不禁想：“你在开玩笑吧？”这可是一条免费贡献的矿脉，你可以接受也可以不接受，但你竟然在抱怨它们存在？这听起来就像是——我的牛排太多汁了，我的龙虾黄油太多了。你在抱怨什么呢？

**DHH** `[00:30:07]`: This is the most amazing thing. This is what we proclamated for so long was going to be the magic of open source, that we could all contribute to it, but it was, of course, never true. There was only a small subset of people who contribute to open source, and that was the very highly skilled wizards. So this is a bit of a reformation moment. We had this disintermediation between us and the computer, and it was this class of clerics and priests called programmers, and suddenly they&#8217;re being disintermediated here by was it the 95 theses by Luther in 1500s, nailing them to the door? And one of those was very clearly about the intermediation, that you should have direct access to the higher intelligence.

> **译**：这是最神奇的事情。这正是我们长期以来宣称的开源魅力所在——我们都可以为之贡献力量，但过去这当然从未真正实现过。只有一小部分人能够为开源做贡献，那就是那些高技能的“巫师”。所以这是一个某种意义上的宗教改革时刻。我们与计算机之间过去存在着某种中间层，即被称为程序员的这类“教士”和“牧师”，而现在他们正在被去中间化——就像16世纪路德的《九十五条论纲》被钉在大门上一样？其中非常核心的一点就是：你应当拥有直接接触更高智能的权利。

**Lex Fridman** `[00:30:51]`: But don&#8217;t you need the wizards to keep a high bar of excellence in the code base?

> **译**：Lex Fridman：但难道你不需要那些“巫师”来在代码库中保持极高的卓越标准吗？

**DHH** `[00:30:56]`: 100% you do, which is also something that&#8217;s always been true about open source, which is the second argument that really grinds me. I&#8217;ve been running open source projects for 25 years. I have literally looked at the output of thousands, if not tens of thousands of programmers. I feel like I have the statistical basis to assert that most programmers, they suck. And I don&#8217;t mean that in the way it sounds.

> **译**：100% 需要，这也是开源一直以来不变的真理，这也是另一个真正让我头疼的观点。我运营开源项目已经 25 年了。我亲眼目睹过成千上万、甚至数万名程序员的代码产出。我觉得我有足够的统计基础来断言：大多数程序员，他们都很烂。我这么说并不是听起来的那种恶意。

**DHH** `[00:31:24]`: That was why I paused for a hot second here. I mean, they suck in the sense that they don&#8217;t write the code I want to have written. They don&#8217;t prepare their bug reports with all the relevant information. They don&#8217;t detail their pull requests with the why. They don&#8217;t bother to fill in needed code comments. They don&#8217;t double-check their work. They don&#8217;t write unit tests. They don&#8217;t do all of these things it takes to create good software. But do you know who&#8217;ll do all that stuff? Agents, if you tell them to. They&#8217;re very diligent at following your instructions, most of the time, sometimes to a fault. But it actually means that if you take the median programmer and their pull requests towards an average open source project, they&#8217;re already getting outclassed by agents.

> **译**：这就是我刚才暂停了一秒的原因。我的意思是，它们之所以“糟糕”，是因为它们写的代码不是我想要的，它们在准备 bug 报告时没有提供所有相关信息，它们在详细说明 PR（Pull Request）时没有解释“为什么”，它们懒得去写必要的代码注释，它们不肯对自己的工作进行双重检查，它们也不写单元测试。它们没有做所有创造优秀软件所需的事情。但你知道谁会做所有这些事吗？如果你告诉它们的话，Agent 就会做。它们非常勤奋地遵循你的指令，绝大多数时候都是如此，有时甚至到了有些死板的地步。但这实际上意味着，如果你拿一个普通程序员及其针对普通开源项目的 PR 与之相比，他们已经完全被 Agent 甩在身后了。

**DHH** `[00:32:11]`: I would rather get an agent-written pull request to one of my projects than I&#8217;d get one written by a human, and it&#8217;s not just because the quality&#8217;s better. It&#8217;s also because I feel a lot less bad if I just reject it. You didn&#8217;t even write it, so I can simply look at what your agent wrote on your behalf and go, &#8220;Eh, don&#8217;t want it.&#8221; That&#8217;s always been true in open source, and in fact, I think this is one of the problems with open source maintainers. They have way too much ball of neuroticism and anxiety that requires them to look upon any contribution as an obligation on their part to do everything to get that to land in the code base. That&#8217;s not true at all.

> **译**：比起人类写的 PR，我更愿意接受 Agent 为我的项目编写的 PR，这不仅是因为质量更好。还因为如果我直接拒绝它，我的内疚感会少得多。甚至都不是你亲自写的，所以我可以直接看你手下的 Agent 代替你写的东西，然后说：“呃，我不要。”在开源领域这一直是事实，事实上，我认为这是开源维护者面临的问题之一。他们背负了太多的神经质和焦虑，觉得任何贡献都成了自己的义务，必须想方设法让它合并到代码库中。事实根本不是这样的。

**DHH** `[00:33:00]`: You can simply say, &#8220;No,&#8221; or even better, you can say, &#8220;No thank you.&#8221; And if you get into the mode of realizing that your project is allowed to exist and evolve according to your vision, according to your roadmap, it becomes so much easier in the agentic age to decline the contributions you don&#8217;t want because you don&#8217;t even inconvenience or hurt the feelings of a human. It&#8217;s just a clanker, and the clanker won&#8217;t mind. In fact, the producers of clankers, the labs, love when you spend tokens in vain. They get paid just the same. So, in my opinion, this is the absolute best time to ever have been an open source software maintainer.

> **译**：你可以简单地拒绝，或者更好的是，你可以说：“不，谢谢。”如果你进入这样一种状态：意识到你的项目完全可以根据你的愿景、根据你的路线图去存在和演进，那么在 Agent 时代，拒绝那些你不需要的贡献就会变得轻松得多，因为你甚至不会给一个人类造成不便或伤害他们的感情。它只是一个机械人（clanker），而机械人是不会在乎的。事实上，机械人的生产者——那些实验室，非常喜欢你白白浪费 Token。反正他们拿到的钱是一样的。因此，在我看来，现在绝对是有史以来做开源软件维护者的最好时代。

**DHH** `[00:33:46]`: Not only do we get this wealth of glorious pull requests made by agents with all the boxes ticked, we also get to tap into a creativity of people who did not have access to contribute to a project before. I&#8217;ve been running the Omarchy project now for a little over a year, and in the last three months working on Quattro, I have merged over 1,000 pull requests. Quite a lot of those pull requests were written by people who were not classical programmers, or were programmers in other domains, not Linux operating system or distribution development. They were able to contribute their good ideas because of agents, and I got to cherry-pick the very best of that-

> **译**：我们不仅能得到由 Agent 制作、各项要求全部勾选的丰富且精彩的 PR，还能挖掘到以前没有机会为一个项目做出贡献的人们的创造力。我运营 Omarchy 项目已经有一年多了，在过去三个月开发 Quattro 的过程中，我已经合并了 1,000 多个 PR。其中相当一部分 PR 是由那些并非传统程序员的人编写的，或者是在其他领域（而非 Linux 操作系统或发行版开发）的程序员编写的。多亏了 Agent，他们得以贡献自己的好想法，而我也得以精挑细选出其中最棒的……

**DHH** `[00:34:32]`: &#8230; because it was there. Otherwise, those ideas would just have lived inside their heads. Again, is that not the purpose of open source, that we tap into the collective intelligence and creativity of the whole goddamn planet, and we channel that towards a commons where we all benefit from the combined efforts of everyone? Now, there&#8217;s currently, I think, about 400 unmerged pull requests on Omarchy, about double what it was a week ago. So the acceleration is real, but so are the tools. I&#8217;m not reviewing every pull request anymore. I haven&#8217;t been reviewing them for quite some time now. I have the agents- &#8230; review them for me- &#8230; and then they will give me a summary about whether something is ready for the decision, the human decision. Should we merge or should we not merge?

> **译**：……因为它们就在那里。否则，这些想法就只会停留在他们的脑海里。话说回来，开源的目的不正是让我们汲取全天下所有该死的人类的集体智慧和创造力，并将其引导至一个公共领域，让我们所有人都能受益于每个人共同努力的成果吗？现在，我认为 Omarchy 上大约有 400 个未合并的 PR，大约是一周前的两倍。所以这种加速是真实的，但工具的提升同样也是真实的。我不再审阅每一个 PR 了。我有一段时间不审阅它们了。我让 Agent 替我审阅……然后它们会给我一个总结，告诉我某个东西是否准备好交由人类做出决策。我们是该合并还是不该合并？

**DHH** `[00:35:25]`: I don&#8217;t need to look at all the pull requests that are either wrong, duplicated, bad. An agent can sort that chaff away from me. I just get to look at the pearls- &#8230; the good ideas that are ready to go, the bug fixes that the agent has validated in a VM on my behalf. All the drudgery of replicating and managing open source projects is evaporating at lightning speed, and we are left with the golden juicy parts, the bone marrow of software development- &#8230; deciding what should this thing do and where should it go?

> **译**：我不需要查看所有错误、重复或糟糕的 PR。Agent 可以帮我把这些糟粕剔除。我只需看到那些“珍珠”——那些准备就绪的好想法，以及 Agent 代表我在虚拟机中验证过的 bug 修复。复制和管理开源项目的那些繁琐杂务正以闪电般的速度蒸发，留给我们的是软件开发中最核心、最诱人的部分——决定这东西应该做什么、应该走向何方？

**Lex Fridman** `[00:36:03]`: Do you think the good ideas, ultimately the kernel of the good ideas originated in the human mind, so the individual contributors Like, can it be done by agents, or is the PR ultimately requires a human idea? Like how to improve Omarchy, all those incoming&#8230; Or can it all just be a pool of agents?

> **译**：你认为这些好想法、也就是好想法的核心，最终源于人类的心智，也就是独立贡献者们吗？比如，这能由 Agent 完成，还是说 PR 最终仍然需要人类的想法？比如如何改进 Omarchy、所有这些涌入的请求……或者这一切真的可以全由 Agent 池来完成？

**DHH** `[00:36:24]`: That was the mode and the way I was thinking about agents in the first agentic age from November 24 to February 28. I thought all the ideas would originate with the humans. They would tell their agents what to build, and off they went. I don&#8217;t think that&#8217;s true anymore at all. I have seen things you people wouldn&#8217;t believe, ideas coming out of models so great that it makes me humble- &#8230; as a person who otherwise prides himself on having good ideas. The agents are incredibly capable of creative thought, and folks who are still stuck in the analysis that agents are parrots- &#8230; just regurgitating the ideas that are already there, are delusional about the progress that&#8217;s been made in the last six to nine months.

> **译**：那就是我在第一代 Agent 时代（从 2024 年 11 月到 2025 年 2 月 28 日）思考 Agent 的模式和方式。我曾以为所有的想法都源于人类。他们会告诉他们的 Agent 构建什么，然后它们就出发了。我现在一点也不这么认为了。我见过你们这些普通人无法相信的事情，模型涌现出的想法是如此伟大，以至于让我感到谦卑——作为一个平时一向以“有好点子”而自豪的人。Agent 拥有不可思议的创造性思维能力，而那些仍然深陷“Agent 只是鹦鹉、只会死板重复已有想法”这一分析的人，是对过去六到九个月所取得的进展产生了妄想。

## Building Omarchy Linux distro

**Lex Fridman** `[00:37:21]`: So some people listening to you right now will say DHH is suffering from the old case of AI psychosis. Can you steel man the case that you are in fact experiencing in a state of delusion, like One Flew Over the Cuckoo&#8217;s Nest, and can you argue against it?

> **译**：所以现在听你这么说的一些人会说 DHH 患了老牌的 AI 精神病。你能为自己其实正处于一种妄想状态（就像《飞越疯人院》里那样）进行强有力的辩护吗？你能反驳这种说法吗？

**DHH** `[00:37:37]`: I&#8217;m in a state of delirium. That&#8217;s the state I&#8217;m in. Because I have been working with computers for 40 years, and I&#8217;ve never seen the things that I&#8217;ve seen in just the last two months.

> **译**：我处于一种神魂颠倒（delirium）的状态。这就是我目前的状态。因为我跟计算机打交道 40 年了，却从未见过我在短短两个月里见过的这些东西。

**DHH** `[00:37:54]`: A whole career, a whole life dedicating to the love of computers as my main focus for the working hours and then some, suddenly completely upended, suddenly completely rewritten. Of course I&#8217;m delirious. Who looking at this reality is not? If you are not delirious or at the very least very excited&#8230; Actually, I guess that&#8217;s not even true. If you&#8217;re not recognizing the gravity of the moment, that&#8217;s the delusion. That&#8217;s the psychosis. The psychosis is believing that the world is barely different. We just have some electronic parrots reciting things to us. Now, in my opinion, the reason this argument is actually brought up is because people are not able to see the fruits of the progress. That goes to your point earlier. Where is the amazing software?

> **译**：整个职业生涯，一整生都将对计算机的热爱作为工作时间的重中之重乃至更多，突然之间被彻底颠覆，突然之间被彻底重写。我当然神魂颠倒了。谁看到这个现实会不这样？如果你没有神魂颠倒，或者至少没有感到非常兴奋……其实，我想这甚至都不是真的。如果你没有认识到这个时刻的严重性，那才是真正的妄想，那才是精神病。精神病是坚信世界几乎没有变化，我们只是有一些电子鹦鹉在向我们复述事情。现在，在我看来，之所以会有人提出这个论点，是因为人们看不到进展的果实。这就回到了你刚才的观点。那些惊艳的软件在哪里？

**DHH** `[00:38:49]`: Why isn&#8217;t American GDP running at 12% year over year? First of all, give it a minute. It hasn&#8217;t even been a year, goddammit. But second of all, I feel on my own account, I have actually brought the pudding. Omarchy Quattro launched on Friday. It&#8217;s been downloaded by tens of thousands of people. And they like it. They like it a lot.

> **译**：为什么美国的 GDP 没有按年增长 12% 运行？首先，等一下。该死的，这甚至还不到一年。但其次，就我个人而言，我其实已经拿出了实际成果。Omarchy Quattro 在周五发布了。它已经被成千上万的人下载了。他们很喜欢它。他们非常喜欢。

**Lex Fridman** `[00:39:17]`: We should mention that going to Perplexity here, Omarchy is a highly opinionated Arch Linux-based desktop distribution centered on the Hyprland Wayland tiling compositor. It was created by David Heinemeier Hansson, DHH, as a polished developer workstation set up with a cohesive visual style and many everyday tools already configured.

> **译**：我们应该在这里提一下 Perplexity 的资料：Omarchy 是一个高度个性化、基于 Arch Linux 的桌面发行版，核心是 Hyprland Wayland 平铺式合成器（tiling compositor）。它由 David Heinemeier Hansson（DHH）创建，是一个精雕细琢的开发者工作站设置，具有统一的视觉风格，并且已经配置好了许多日常工具。

**DHH** `[00:39:39]`: Let me put it. Omarchy is a beautiful, modern, and opinionated Linux system. It&#8217;s an alternative operating system to macOS and Windows, and it&#8217;s freaking amazing.

> **译**：DHH：让我来解释一下。Omarchy 是一个精美、现代且带有强烈主张的 Linux 系统。它是 macOS 和 Windows 的一个替代操作系统，而且简直酷毙了。

**Lex Fridman** `[00:39:50]`: And the Quattro thing is you&#8217;re pushing towards the age of agents.

> **译**：Lex Fridman：这其中最绝妙的是，你正在把我们推向智能体（agents）的时代。

**DHH** `[00:39:54]`: That&#8217;s right. That&#8217;s the latest version that we just dropped out, which is also funny. The Omarchy project is only a year old and a little bit. I started it last summer in between sessions at the 24 Hours of Le Mans-

> **译**：DHH：完全正确。这就是我们刚发布的最新版本，说起来也挺逗的。Omarchy 项目诞生才刚满一年多一点。去年夏天，在勒芒 24 小时耐力赛的间隙，我——

**DHH** `[00:40:08]`: &#8230; where I had watched one too many YouTube videos on Linux Ricing and got bitten by that bug. Started working on this second iteration of my attempt at creating a better Linux operating system. The first iteration we talked about last time was called Omakub, was built on top of an existing system called Ubuntu, and it was fine. But the ambition I was able to pour into the new version, Omarchy, because I started seven layers deeper down the stack, was completely different. But it was still done in a pre-agentic world. I wrote all those bash scripts by hand in the beginning, and then I got to see the midway point where things changed over.

> **译**：DHH：……看了太多关于 Linux 美化（Linux Ricing）的 YouTube 视频，结果中了毒，于是开始着手我的第二版尝试，旨在打造一个更好的 Linux 操作系统。我们上次聊过的那第一版叫 Omakub，它是构建在现有的 Ubuntu 系统之上的，也还不错。但因为我这次从技术栈底下更深处的七层开始着手，能够倾注到新版本 Omarchy 里的野心是完全不同的。不过它最初仍然是在一个“前智能体时代”完成的。一开始，我亲手写了所有的 bash 脚本，然后我迎来了那个转折点。

**DHH** `[00:40:52]`: I did a couple of versions of Omarchy that had partial agent acceleration, and then three months ago, it was full throttle, 100%, everything is written by agents but steered by me. And that just ended up being a very different experience and a very different operating system because I was suddenly granted a limitless ceiling on my ambition. I could look at any feature in Windows, on Mac, on other Linux systems and say, &#8220;I want that,&#8221; and the agents would deliver. So everything I wanted was suddenly within reach, which meant that I got a little delirious. Who would not get delirious if suddenly a genie pops out of the bottle and says, &#8220;You can have whatever you want. Every feature you&#8217;ve ever dreamed of in an operating system-

> **译**：DHH：我做了几个带有部分智能体加速功能的 Omarchy 版本，而到了三个月前，直接全速推进、100% 由智能体编写、由我来掌舵。这最终带来了一种截然不同的体验和一个完全不同的操作系统，因为我突然拥有了不受限制的雄心。我可以审视 Windows、Mac 或其他 Linux 系统上的任何功能，然后说：“我想要那个”，而智能体就能实现它。因此，我想要的一切突然都触手可及，这意味着我甚至有点狂喜。如果突然有个精灵从瓶子里跳出来对你说：“你想要什么都可以，操作系统里你梦寐以求的每一个功能——

**DHH** `[00:41:47]`: &#8230; I can deliver them to you, most of them in five minutes, a few in 20, and if we really go hog wild, it&#8217;s gonna take me two hours.&#8221;

> **译**：DHH：……我都能为你实现，大部分只需 5 分钟，少数需要 20 分钟，要是我们彻底放飞自我，也就花两个小时。”

**Lex Fridman** `[00:41:54]`: Mm-hmm. Have you seen Requiem for a Dream, the movie? So there&#8217;s a drug-like effect here. I find it personally&#8211; We&#8217;ll talk about many levels of this, but it is overwhelming how much power is placed in our hands so suddenly, and it&#8217;s very hard to know, it&#8217;s like with &#8220;The Hobbit&#8221; or something, what to do with it, and I find myself truly overwhelmed with the multitasking on the verge of almost burnt out. Super excited about so many things, but ultimately looking back, you want to focus on one thing and really ship.

> **译**：DHH: `[00:41:54]`: Mm-hmm. Have you seen Requiem for a Dream, the movie? So there’s a drug-like effect here. I find it personally– We’ll talk about many levels of this, but it is overwhelming how much power is placed in our hands so suddenly, and it’s very hard to know, it’s like with “The Hobbit” or something, what to do with it, and I find myself truly overwhelmed with the multitasking on the verge of almost burnt out. Super excited about so many things, but ultimately looking back, you want to focus on one thing and really ship. Lex Fridman：嗯哼。你看过电影《梦之安魂曲》吗？所以这里有一种类似毒品的效果。我个人觉得——我们后面会从多个层面来谈这一点——如此巨大的权力突然之间被交到我们手中，这种感觉太震撼了，以至于很难知道该拿它怎么办，就像面对《霍比特人》里的魔戒或其他东西一样。我发现自己真的被这种多任务处理压得喘不过气来，几乎濒临崩溃。我对太多事情超级兴奋，但最终回过头来看，你还是只想专注于一件事并真正把它发布上线。

**DHH** `[00:42:31]`: I don&#8217;t have that sense. I don&#8217;t have the sense of overwhelm. I don&#8217;t have the sense of dread. I don&#8217;t have the sense of distortion because I have a mission. I&#8217;m going somewhere, and therefore, I can channel all this new power towards-

> **译**：DHH：我没有这种感觉。我没有那种不知所措的感觉，没有那种恐惧感，也没有那种失真感，因为我有使命。我在朝着某个方向前进，因此，我可以将所有这些新力量引导向——

**Lex Fridman** `[00:42:48]`: Yeah, it&#8217;s wonderful.

> **译**：Lex Fridman：对，这太棒了。

**DHH** `[00:42:48]`: a singular goal and outcome, creating the perfect computer. And therefore, all my investigations with AI are focused towards that end. Now, I also have a day job. And we also use agents there, and that&#8217;s also targeted towards sort of specific outcomes. But with the Omarchy experience, I got to tap in straight in the back of my head and increase the bandwidth between ideas arriving in my brain and software emerging on the screen. It was like going from dial-up- &#8230; to fiber. I think on your podcast, Elon talked about the actual human bandwidth-

> **译**：DHH：……一个单一的目标和结果，即创造出完美的计算机。因此，我对 AI 的所有探索都是为了这个目标服务的。现在，我也有日常的正职工作。我们在那里也使用智能体，这也是为了实现某种特定的目标。但在 Omarchy 的开发体验中，我仿佛直接把接口插到了脑后，极大地提高了脑海中涌现想法与屏幕上呈现软件之间的带宽。这就像是从拨号上网……飞跃到了光纤。我想 Elon 在你的播客里也谈到了实际的人类带宽——

**DHH** `[00:43:35]`: &#8230; that Neuralink and other projects are trying to accelerate. Like, the bandwidth we&#8217;re communicating over right now is quite low because we&#8217;re limited by our cognition. We&#8217;re limited by the rate of speech. You&#8217;re not limited by those things when you&#8217;re working with a swarm of agents. Now, let me caveat this by saying, if I&#8217;d heard myself talk like this-

> **译**：DHH：……Neuralink 和其他项目正试图加速这种带宽。就像我们现在交流的带宽其实很低，因为我们受到了认知和语速的限制。但当你与一群智能体（swarm of agents）合作时，你就不会受到这些限制。现在，我得补充一点：如果我在——

**DHH** `[00:44:03]`: nine months ago, I would probably have used the label AI psychosis. I think it would be fitting because nine months ago when people were talking like this, they weren&#8217;t shipping, and I think that&#8217;s the ultimate difference, that there were people who saw this early. I was not actually that early. As we&#8217;ve talked about, I was rather skeptical, and I was using AI in certain ways, but I was not the first person who downloaded Claude Code. I think Boris released that in end of February. I don&#8217;t think I installed Claude Code until September. So there was about six months there where pioneers saw these glimmers of what the future was gonna look like. It wasn&#8217;t there yet because the intelligence wasn&#8217;t there. The harnesses weren&#8217;t there, but they could see the glimmers. I couldn&#8217;t.

> **译**：DHH：九个月前听到自己说这些话，我大概会给它贴上“AI 精神错乱”的标签。我觉得这很贴切，因为九个月前当人们这样谈论时，他们根本没有实际交付产品。我认为这才是最根本的区别：当时有些人很早就看到了这一点。其实我并没有那么早。正如我们所讨论的，我相当怀疑，虽然我在某些方面使用 AI，但我绝不是第一个下载 Claude Code 的人。我记得 Boris 是在 2. 月底发布的它。我直到 9 月份才安装 Claude Code。所以中间大约有六个月的时间，先驱们看到了未来样子的微光。当时它还不成熟，因为智能体本身的智能还不够，配套框架（harnesses）也还没准备好，但他们能看到曙光。而我当时看不到。

**DHH** `[00:44:48]`: Tobi, Tobi Lutke, the CEO of Shopify and now my partner in crime on this Omarchy project in part, he&#8217;s gotten pilled with Omarchy as well. He saw these things very early, and he tried to tell me, and I wasn&#8217;t seeing it. I was not seeing what he was seeing.

> **译**：DHH：Tobi，Shopify 的 CEO Tobi Lütke，现在也是我 Omarchy 项目的合伙人之一，他也对 Omarchy 深信不疑（pilled）。他很早就看到了这些，并试图告诉我，但我当时就是看不见他所看到的东西。

**Lex Fridman** `[00:45:07]`: You were a hater.

> **译**：Lex Fridman：你当时是个怀疑论者（hater）。

**DHH** `[00:45:08]`: Yes. I was still on Earth. And he was&#8230; He had already boarded the rocket and was heading towards space. I remember actually reading his memo to the company, the AI memo, and thinking, &#8220;Ah, seems a little much.&#8221; Like, you&#8217;re making a big deal out of something that I cannot yet feel is a tangible thing.

> **译**：DHH：是的。我还脚踏实地留在地球上。而他……他已经登上了火箭，正朝着太空飞去。我记得当时读到他写给公司的 AI 备忘录时，还觉得：“啊，这好像有点夸张了。”就像是，你把一件我暂时还感受不到其实际存在的东西说得太重要了。

**DHH** `[00:45:32]`: Because where&#8217;s the output of this? I try using it. It writes code I don&#8217;t like. It wants to interrupt me all the time. Where are you getting this from? So I get it. I totally get it. If you&#8217;ve not seen what the current quality of intelligence can produce, of course you&#8217;re gonna look at someone and go like, &#8220;They sound a little nutty,&#8221; because all your experience up until this point would tell you that they are nutty. Because if you look at the history of computer programming, for the last 40, 50 years, people have been promising that regular people could write code just by talking. We&#8217;re gonna have fourth generation languages.

> **译**：DHH：因为它的产出在哪里？我尝试使用了，它写的代码我不喜欢，它还总想打断我。你这些结论都是从哪儿得来的？所以我完全理解。我绝对能理解。如果你没有亲眼见见过当前智能水平能产出什么，你当然会看着某个人心想：“这家伙听起来有点神经质”，因为你截至目前所有的经验都会告诉你他们确实有病。因为如果你回顾计算机编程的历史，在过去的 40、50 年里，人们一直承诺普通人只要通过说话就能编写代码。我们将拥有第四代编程语言。

**DHH** `[00:46:12]`: Lisp was once upon a time presented, Smalltalk was presented as these environments that would let regular people write their own applications, and none of it came true in the sense beyond, like, Microsoft Access databases or Excel spreadsheets. Those are end user programming environments, but it&#8217;s nothing like what we&#8217;re able to do now. And then, I mean, I&#8217;m not even talking about end user. I&#8217;m talking as me, someone who&#8217;s been programming for 25 years, seeing the output and the acceleration and the quality and then shipping it, and I think that&#8217;s what&#8217;s gonna change the entire conversation quite quickly.

> **译**：DHH：Lisp 曾一度被这样推崇，Smalltalk 也曾被作为能让普通人编写自己应用的运行环境被引见，但除了微软 Access 数据库或 Excel 电子表格之外，这些承诺都没有真正实现。那些属于最终用户编程环境，但完全无法与我们现在能够做到的事情相比。而且，我的意思甚至不是指最终用户。我是以我自己的身份——一个编程了 25 年的人——看到了它的输出、加速比和质量，然后将产品交付上线。我认为这才是将迅速改变整个对话格局的关键。

**DHH** `[00:46:49]`: The few laggards who are still on the fence about whether this is actually useful, who are still trapped in a meme from early &#8217;25 about mechanical parrots, they&#8217;re simply going to be overwhelmed by the evidence that&#8217;s about to flood over them.

> **译**：DHH：那些少数对这究竟是否有用还在观望的落伍者，那些依然被 2025 年初关于“机械鹦鹉”的梗（meme）所束缚的人，很快就会被即将扑面而来的事实证据所淹没。

## Vibe coding vs agentic engineering

<figure>
  <img src="assets/studio-1.jpg" alt="Lex Fridman Podcast #501 · 访谈中段现场画面（David Heinemeier Hansson (DHH) / Lex Fridman）">
  <figcaption>现场实景：<strong>Lex Fridman Podcast #501 · 访谈中段现场画面（David Heinemeier Hansson (DHH) / Lex Fridman）</strong></figcaption>
</figure>

**Lex Fridman** `[00:47:05]`: So I hope to see projects like Omarchy, several of them that, like, really show agent first.

> **译**：Lex Fridman：所以我希望能看到更多像 Omarchy 这样真正展现“智能体优先”（agent-first）的项目。

**DHH** `[00:47:15]`: It&#8217;s coming. All of it is coming.

> **译**：DHH：会有的。这一切都在向我们走来。

**Lex Fridman** `[00:47:17]`: In the spaces, in the silly spaces that I already mentioned, like video editing, all these kinds of apps that are like Typora- &#8230; this kind of stuff.

> **译**：Lex Fridman：在那些领域，那些我刚才提到的无聊领域，比如视频编辑，所有这些类似于 Typora —— 这类软件。

**DHH** `[00:47:26]`: It&#8217;s gonna come, and I&#8217;ve already seen the early inklings of this. One of the really neat features about Omarchy is that it has a far more robust plugin system that allows you to extend your operating system and rewrite it really in terms of its user interface and its panels and its features by creating your own plugins that can be cloned off of tools we ship in the box. For example, say you want a different calendar. Omarchy ships with a calendar. You click the little clock. It pops up a calendar, and it doesn&#8217;t have iCal support, for example. It doesn&#8217;t consume your appointments. There&#8217;s about 17 implementations of that already, and in three days, we had 330 plugins on the Omarchy plugin marketplace. I have never seen growth like that with any project I&#8217;ve ever been involved in.

> **译**：DHH：这将会到来，而且我已经看到了早期的迹象。Omarchy 的一个真正绝佳的功能是，它拥有一个远为健壮的插件系统，允许你扩展操作系统，并通过创建自己的插件来真正重写其用户界面、面板和功能，这些插件可以从我们内置的工具中克隆出来。例如，假设你想要一个不同的日历。Omarchy 内置了一个日历。你点击那个小钟表，就会弹出一个日历，但它例如不支持 iCal，它不会消耗你的日程安排。大约已经有 17 种这样的实现了，而在三天内，我们在 Omarchy 插件市场上有 330 个插件。我从来没在我参与过的任何项目中见过这样的增长。

**DHH** `[00:48:23]`: I&#8217;ve never seen participation that broadly. I&#8217;ve never seen that many people be able to create software that&#8217;s meaningful for them—also be usable for others so quickly. All of it is driven by the fact that Omarchy ships a set of skills that tells any agent you bring to it how to create extensions to the operating system, and therefore affording you the vision of the true malleable&#8230; I was about to say agentic. I hate that fucking word. And the reason in part I hate that word is, first of all, it&#8217;s become marketing slop speak- &#8230; at this point. Like, it&#8217;s just slapped onto everything. I wish we had a different word that just meant AI doing stuff.

> **译**：DHH：我从未见过如此广泛的参与。我从未见过这么多人能够如此迅速地创造出对他们有意义、同时也能供他人使用的软件。这一切都源于这样一个事实：Omarchy 内置了一套技能，它告诉任何你带给它的代理如何创建操作系统的扩展，因此为你提供了真正可塑的愿景……我本想说具代理性的（agentic）。我讨厌那个该死的词。部分原因是我讨厌这个词，首先是因为它在这一点上已经成了营销废话和行话。就像，它只是被贴在所有东西上。我希望我们有一个不同的词来单纯指代 AI 在做事情。

**Lex Fridman** `[00:49:08]`: Vibe coding feels wrong, too.

> **译**：Lex Fridman：氛围编程（vibe coding）听起来也不太对劲。

**DHH** `[00:49:09]`: It does, because vibe coding to me smells exactly like script kiddies did in the early 2000s. People applying PHP scripts they just downloaded offline that they don&#8217;t understand anything of. And while, I mean, that&#8217;s true in the sense that much of the vibe coding, including my own vibe coded projects, and as I just mentioned, I have several. I&#8217;ve written things in C++. I&#8217;ve written things in Rust. Rust—I hate Rust with a passion. Rust to me is like pouring acid in my eyes when I have to look at the code.

> **译**：DHH：确实如此，因为在我看来，氛围编程闻起来就像 2000 年代初的脚本小子（script kiddies）。人们应用那些他们完全不懂的离线下载的 PHP 脚本。虽然，我的意思是，这在某种意义上是真的，因为许多氛围编程，包括我自己的氛围编程项目——正如我刚才提到的，我有好几个。我用 C++ 写过东西。我用 Rust 写过东西。Rust —— 我对 Rust 恨之入骨。对我来说，看 Rust 代码就像往眼睛里倒酸液。

**Lex Fridman** `[00:49:42]`: Wait, wait, wait, wait. Why do you hate Rust?

> **译**：Lex Fridman：等等，等等，等等。你为什么讨厌 Rust？

**DHH** `[00:49:43]`: It is, in my opinion, the ugliest programming language-

> **译**：DHH：在我看来，它是……最丑陋的编程语言……

**Lex Fridman** `[00:49:46]`: Oh

> **译**：Lex Fridman：哦。

**DHH** `[00:49:46]`: &#8230; that has been invented-

> **译**：DHH：……大概在过去 40 年里……

**Lex Fridman** `[00:49:47]`: Yeah

> **译**：Lex Fridman：是啊。

**DHH** `[00:49:47]`: &#8230; in probably the last 40 years.

> **译**：DHH：……被发明出来的。

**Lex Fridman** `[00:49:49]`: So it&#8217;s the opposite of Rails and Ruby.

> **译**：Lex Fridman：所以它与 Rails 和 Ruby 正好相反。

**DHH** `[00:49:50]`: It&#8217;s the opposite. But-

> **译**：DHH：正好相反。但是……

**Lex Fridman** `[00:49:53]`: You&#8217;ve written it

> **译**：Lex Fridman：你写过它。

**DHH** `[00:49:53]`: &#8230; I&#8217;ve written applications in Rust because the output of Rust is actually amazing. The memory safety, the fact that it&#8217;s a system language, the fact that it&#8217;s highly efficient and so forth is incredible. So Rust, to me, can both be the most repugnant programming language ever devised for human consumption and a wonderful platform for agentic engineering. These two truths can coexist easily in my head.

> **译**：DHH：……我用 Rust 写过应用程序，因为 Rust 的产出确实令人惊叹。内存安全性，它是一种系统语言这一事实，它效率极高等等，都是不可思议的。因此，对我来说，Rust 既可以是有史以来为人类消费设计的最令人厌恶的编程语言，也可以是代理工程的一个绝佳平台。这两种真理很容易在我的脑海中并存。

**Lex Fridman** `[00:50:24]`: Do you think that there can be a point at which we can just call agentic engineering programming? Can we just change what programming means? &#8216;Cause who&#8217;s actually going to be programming the old-school way in a few months?

> **译**：Lex Fridman：你认为会不会有这样一个时刻，我们可以直接把代理工程称为编程？我们能直接改变编程的含义吗？因为再过几个月，谁还会用老派的方式编程呢？

**DHH** `[00:50:36]`: I don&#8217;t think we should reuse the term because for me, programming implies an understanding of certain primitives, loops, conditions, variables. All the constructs of programming languages are what constitutes programming itself, not the creation of programs. Because you could say in the pre-agentic era, well, your CEO is programming. He&#8217;s hiring a bunch of programmers, he&#8217;s telling them what to do, and out comes software that he can sell.

> **译**：DHH：我认为我们不应该重新使用这个术语，因为对我来说，编程意味着对某些原语、循环、条件、变量的理解。编程语言的所有构造构成了编程本身，而不是程序的创建。因为你可以在前代理时代说，好吧，你的 CEO 在编程。他雇了一群程序员，告诉他们该做什么，然后产出他可以出售的软件。

**DHH** `[00:51:05]`: Eh, I don&#8217;t think most people would call that CEO a programmer, and I don&#8217;t think we should call the vibe coder a programmer either. And vibe coding, if we define it here, is you tell an agent to build software for you. You do not look at the implementation. That, to me, is what separates vibe coding from programming or, let&#8217;s say, agent-accelerated development.

> **译**：DHH：呃，我认为大多数人不会称那个 CEO 为程序员，我也不认为我们应该称氛围程序员为程序员。如果我们在里定义它，氛围编程就是你告诉一个代理为你构建软件。你不去看实现。在我看来，这就是氛围编程与编程、或者说代理加速开发的分水岭。

**Lex Fridman** `[00:51:26]`: But don&#8217;t you think, so to push back a little bit, don&#8217;t you think a programmer, old-school programmer, you, doing agentic engineering is a different kind of agentic engineering than a non-programmer doing agentic engineering? What I mean is, if you know what a for loop is, if you know what function programming is, if you know some of the basic good principles of software engineering, the way you do natural language-based agentic engineering will be different and more systematic, and the scale and the variety of things you can actually build is much bigger than a vibe coder.

> **译**：Lex Fridman：但你不认为 —— 为了稍微反驳一下 —— 你不认为一个程序员、老派程序员，你，做代理工程，会跟一个非程序员做代理工程是完全不同的一种代理工程吗？我的意思是，如果你知道什么是 for 循环，如果你知道什么是函数式编程，如果你知道软件工程的一些基本良好原则，你进行基于自然语言的代理工程的方式就会有所不同并且更加系统化，而且你实际能够构建的东西的规模和多样性要比氛围程序员大得多。

**DHH** `[00:52:02]`: I&#8217;m just gonna extend the pro case here a little bit just for the sake of the argument.

> **译**：DHH：我只是为了争论起见，在这里稍微扩展一下赞成派的观点。

**Lex Fridman** `[00:52:05]`: Right.

> **译**：Lex Fridman：对。

**DHH** `[00:52:07]`: I actually think for a while it was to my deficit to know as much as I know about programming because I was instructing the agents to do things as I prescribed them to do, and they were very good at that. And in the first agentic moment, let&#8217;s not call it an era, it was something that lasted three, three months. Moment&#8230; In the first agentic moment, that felt very productive. I could get more productivity out of telling the agents what to do in the way I would&#8217;ve done it, and I used all of my experience as a programmer to do just that. Then I was a little late on the next moment, and the next moment allowed me, allowed anyone, to describe outcomes- &#8230; to describe problems to the agents and get better solutions than if you had a programmer prescribe the path.

> **译**：DHH：我实际上认为，有一段时间，了解我对编程的了解程度反而是我的劣势，因为我在指导代理按照我规定它们去做的方式做事，而它们非常擅长这一点。在最初的代理时刻 —— 我们别叫它时代，它只持续了三、三个月。时刻……在最初的代理时刻，这感觉非常有生产力。通过以我本可以采用的方式告诉代理要做什么，我可以从中获得更多生产力，我利用了我作为程序员的所有经验来做到这一点。然后我在下一个时刻有点落后了，而下一个时刻允许我、允许任何人向代理描述结果、描述问题，并获得比由程序员规定路径更好的解决方案。

**Lex Fridman** `[00:53:05]`: See, okay, so we&#8217;re having fun arguing here. Well, so are you suggesting that there&#8217;s problems for which programmers are worse than non-programmers at agentic engineering?

> **译**：Lex Fridman：看，好吧，所以我们在这里争论得很开心。那么，你是说在某些问题上，程序员在做代理工程时比非程序员表现得更差吗？

**DHH** `[00:53:16]`: 100%. And the reason I say that, let&#8217;s define it here. The reason I say that is there&#8217;s a lot of programmers who are not very good product managers. Software is product management. What should it do? Who should it do it for? How should it do it? How should it look? What&#8217;s our priorities? What do we start with first? What does version one include? All of those skills are not easily or equally distributed across all programmers. And in the agentic era where you are letting an agent, an AI, do the implementation, these are the skills you need. And I happen to sit in both camps, and this is why I love this moment.

> **译**：DHH：100% 会。我这么说的原因 —— 我们在这里定义一下。我这么说的原因是因为有很多程序员并不是很好的产品经理。软件就是产品 management（产品管理）。它应该做什么？它应该为谁服务？它应该如何做？它应该长什么样？我们的优先级是什么？我们首先从什么开始？第一版包含什么？所有这些技能并没有轻易或平等地分布在所有程序员当中。而在你让代理（一个 AI）来执行实现的代理时代，这些正是你需要的技能。我碰巧两个阵营都涉足，这就是为什么我热爱这个时刻。

**DHH** `[00:53:58]`: I still get to live a little bit in the old world where I look at the full implementation because there are domains and areas where I feel that still brings value, and then I also live in the future. And as I said, when I created AmaWrite, I&#8217;ve not looked at a single line of that C++. I actually made it a point to myself that I was gonna treat it as an experiment. This is 100% a black box. I will treat it as though I was any other user who had opinions about how their digital typewriter should work, and therefore felt like it was a fair experiment as if a writer of any other sort who had opinions about how software should be done and how it should work.

> **译**：我仍然在旧世界里生活了一小部分时间，我会去查看完整的实现，因为在某些领域和场景中，我依然觉得这样做有其价值，与此同时我也生活在未来。而且正如我所说，当我创建 AmaWrite 时，我甚至没有看过那段 C++ 代码的哪怕单行。我实际上给自己定下一个原则：我要把它当作一个实验来对待。这是一个百分之百的黑盒。我会把它当作任何其他对自己的数字打字机应该如何工作有主张的普通用户来对待，因此我觉得这是一个公平的实验，就像任何其他对软件应该如何制作、如何工作有着自己看法的创作者一样。

**DHH** `[00:54:39]`: As you mentioned, video editors who know exactly where they don&#8217;t like what Adobe Premiere&#8217;s doing and how it could be better, but don&#8217;t have the capacities to improve it- &#8230; how that could be.

> **译**：正如你所提到的，视频剪辑师确切地知道他们不喜欢 Adobe Premiere 的哪些地方、它本可以如何变得更好，却没有能力去改善它——……情况本可以如此。

**Lex Fridman** `[00:54:50]`: The pushback, though, I think what programmers do well, good programmers do well, is systematic design, like think in terms of systems- &#8230; and rigor. And I think still, and probably for a long time to come, even natural language-based control of agentic systems will require a certain kind of rigor. Not overly structured rigor, but really explain very specifically the goals of the system, how to do the verification, what kind of security testing. You wanna do all those kinds of things. Although then to push back on that, the system will&#8230; should be smart longer term.

> **译**：不过，反对的意见——我想优秀程序员所擅长的，是系统化设计，比如用系统思维去思考——……以及严谨性。而且我认为，在现在以及可能很长的一段时间内，即使是基于自然语言的智能体系统控制，依然需要某种特定类型的严谨性。不是那种过度结构化的严谨，而是非常具体地解释系统的目标、如何进行验证、要做什么样的安全测试。你希望做所有这些类似的事情。尽管反过来看，从长远来看，系统应该会变得更加聪明。

**DHH** `[00:55:28]`: I would&#8217;ve said the same thing six months ago.

> **译**：六个月前我也会这么说。

**Lex Fridman** `[00:55:30]`: Yeah, so this has changed.

> **译**：是的，所以这一切已经变了。

**DHH** `[00:55:30]`: And I think the same thing would&#8217;ve been true six months ago. What I have found since, especially even just the last few weeks of the agentically accelerated development of Mach-E, is that more often than not, I have the humility to recognize that the agent knows best.

> **译**：而且我认为六个月前情况也是如此。我此后发现的是，特别是就在最近这几周里，在对 Mach-E 进行智能体加速开发的期间，我越来越有了一种谦逊的认知：往往是智能体最懂。

**Lex Fridman** `[00:55:49]`: You can legitimately say, &#8220;Make sure it&#8217;s secure.&#8221;

> **译**：你完全可以说：“确保它是安全的。”

**DHH** `[00:55:52]`: Correct. And it would know more about what that entails. Now, you&#8217;re laughing-

> **译**：没错。而且它会更清楚这究竟意味着什么。现在，你在笑——

**Lex Fridman** `[00:55:59]`: What a crazy world.

> **译**：这是个多么疯狂的世界啊。

**DHH** `[00:55:59]`: &#8230; but it&#8217;s true. And in fact-

> **译**：但这是真的。事实上——

**Lex Fridman** `[00:56:01]`: Oh my God.

> **译**：我的天哪。

**DHH** `[00:56:02]`: &#8230; a good parallel to this is the AGENTS.md/CLAUDE.md files. There was a hot moment where it was all the rage about micro-optimizing that. Oh, you tell your agent this-

> **译**：一个很好的对照就是 AGENTS.md / CLAUDE.md 文件。曾有一段时间，大家对微调优化这些东西狂热无比。哦，你告诉你的智能体这个——

**DHH** `[00:56:14]`: &#8230; you tell your agent that, and you ended up with this huge file of instructions for your agent. One of the things that Boris, working on Claude Code, shared in an interview recently about Opus 5 was that the system prompt that they ship for Opus 5, and presumably also Fable, shrunk by 80% because the agent not only needed far less human instruction, it was actually being damaged by overly prescriptive humans. And any programmer who&#8217;s had a pointy-haired boss knows exactly what that is like. When the boss walks into the room, doesn&#8217;t know anything, starts telling you how to program, how to code. What do you do? You sulk. You write shittier code if you&#8217;re mandated to do things that are against your better judgment. Why would an agent not be the same?

> **译**：你告诉你的智能体那个，结果你得到了一个关于智能体的巨型指令文件。Boris 最近在一次关于 Opus 5 的采访中分享了他在参与 Claude Code 工作时的心得，提到他们为 Opus 5 以及大概还有 Fable 随附发布的系统提示词缩减了 80%，因为智能体不仅需要少得多的来自人类的指令，而且它实际上正被过度指手画脚的人类所拖累。任何一个遇到过官僚作风老板的程序员，都深知那是怎样的感受。当老板走进房间，什么都不懂，却开始教你如何编程、如何写代码。你会怎么做？生闷气。如果你被强制要求做那些违背你良好判断的事情，你写出的代码就会更烂。为什么智能体就不会是这样呢？

**Lex Fridman** `[00:57:08]`: Actually, to push back against myself, I do find the actual skill I&#8217;m currently developing, which along those lines is probably what everybody&#8217;s trying to develop, is not to overspecify things, is to get out of the system&#8217;s way.

> **译**：事实上，反思我自己的情况，我发现我目前正在开发的实际技能——顺着这个思路，大概也就是每个人都在努力开发的技能——是不去过度规定细节，而是别去挡系统的道。

**DHH** `[00:57:20]`: Of course.

**Lex Fridman** `[00:57:20]`: Is to specify enough to provide a kinda high-level vision and guidance.

> **译**：也就是提供足够的规范，来确立一种高层次的愿景和指引。

**DHH** `[00:57:25]`: It&#8217;s even better because you don&#8217;t even need that. The fundamental insight of modern software development came from the agile software development movement. In the late &#8217;90s, early 2000s, a group of smart, honest, and brave people came together and said, &#8220;The way we&#8217;ve been trying to do software development for the last 40 to 50 years has not worked, will not work. We&#8217;ve been trying to specify upfront what software should look like. We thought that we could ask humans what they wanted, write it all down, apply our systems thinking and our rigor to a spec sheet, hand that spec sheet over to a group of programmers who would then implement just that, and everyone would be happy.&#8221; Well, guess what? No one was happy. Because no one knows what they want until they receive it.

> **译**：甚至更好，因为你连那都不需要。现代软件开发的根本洞察来自于敏捷软件开发运动。在上世纪 90 年代末、2000 年代初，一群聪明、诚实且勇敢的人聚在一起说道：“过去 40 到 50 年里我们一直试图采用的软件开发方式行不通，也永远行不通。我们过去一直试图在前期规定好软件应该是什么样子。我们以为我们可以询问人类想要什么，把它们全部记录下来，将我们的系统思维和严谨性应用到规格说明书上，然后把这本规格说明书交个一组程序员，让他们去实现刚好这些内容，每个人就会皆大欢喜。”好吧，你猜怎么着？没有人皆大欢喜。因为在收到软件之前，没有人知道自己想要什么。

**DHH** `[00:58:13]`: You don&#8217;t know what a program should do until you play with it. So in the agentic age, you should resist the temptation to be overly specific upfront. Be as vague as you can to manifest something, then interact with the something. The way you arrive at good software is you write a little bit of software, and then you try to use it. It is in the process of using software that you discover what you really want. It&#8217;s where you discover what&#8217;s important and what&#8217;s not important. And agents are incredible at allowing you to bumble into this experience of realizing what you want because you don&#8217;t know what you want.

> **译**：在你亲自动手玩之前，你根本不知道一个程序应该做什么。所以在智能体时代，你应该抵制在前期过度具体的冲动。尽量保持模糊以便先展现出某种东西，然后与这个东西进行交互。获得优秀软件的方式是：你编写一点软件，然后尝试去使用它。正是在使用软件的过程中，你才发现自己真正想要的是什么。正是在那里，你才发现什么重要，什么不重要。而智能体极其擅长让你跌跌撞撞地进入这种体验，从而意识到你到底想要什么，因为一开始你并不知道自己想要什么。

**Lex Fridman** `[00:58:51]`: Mm-hmm. And I&#8217;ve actually done something similar to what you suggested, which is implement different designs and totally different implementations, and then I create HTML pages for myself, PHP pages, where I vote on what I like more and so on.

> **译**：嗯。而且我实际上做了一些类似于你所建议的事情，那就是实现不同的设计和完全不同的实现，然后我为自己创建 HTML 页面、PHP 页面，在上面对我更喜欢哪个进行投票，诸如此类。

**DHH** `[00:59:06]`: Yes.

**Lex Fridman** `[00:59:06]`: And it does this iterative thing, and it&#8217;s very nice and fun. The interaction with the agentic system, if you create a nice interface for yourself, it can be super fun, and you&#8217;re focusing on the design part and the most fun parts of the design part.

> **译**：它在进行这种迭代式的操作，这非常棒而且很有趣。如果你为自己创建一个漂亮的界面，与智能体系统的交互会超级有趣，而你则专注于设计部分以及设计中最有趣的部分。

**DHH** `[00:59:18]`: Correct. And this is what humans are really good at.

> **译**：没错。而这正是人类真正擅长的。

**Lex Fridman** `[00:59:20]`: Yeah, taste.

> **译**：对，审美。

**DHH** `[00:59:21]`: Differential evaluation. You give me three options, I pick one of them. Now, humans actually fall off a cliff if you give them 22 options. That&#8217;s the paradox of choice. But you give them three options, they very quickly within a split second will tell you what they like. There are all these ways that exploit the fact that humans will make these snap judgments that are actually pre-intellectual, right? Like, they&#8217;re coming from the gut, and then they arrive up in the brain, and the brain tries to rationalize why the gut said what it said. And if you&#8217;re willing to let go of some of that intellectual pre-processing rationalization and simply let your gut drive, the agentic age is a revelation.

> **译**：差异化评估。你给我三个选项，我从中挑选一个。然而，如果你给人类 22 个选项，他们其实会当场崩溃。这就是选择的悖论。但如果你只给他们三个选项，他们在几分之一秒内就能非常快地告诉你他们喜欢哪个。有各种各样的方法可以利用这样一种事实：人类会做出这些实际上属于前理性的瞬时判断，对吧？比如，它们来自直觉，然后才到达大脑，而大脑则试图为主张那样说的直觉寻找合理的解释。如果你愿意放弃其中一些理性的预处理合理化，单纯让直觉驱动，那么智能体时代简直就是一场启示。

## The end of manual programming

**Lex Fridman** `[01:00:06]`: So this is a fascinating thing to ask you because you have sort of famously for a long time talked about, like, detailed chiseling of beautiful Rails Ruby code, and now you have switched in a matter of months to not doing that. So, like, what is your current setup look like? &#8216;Cause you&#8217;re, I assume, are still looking for the beauty, for the chiseling, for the crafting, but you&#8217;re just crafting in a different medium.

> **译**：所以向你提出这个问题非常引人入胜，因为你长期以来以极其细致地雕琢优美的 Rails Ruby 代码而闻名，而现在你在短短几个月内就转向了不再这样做。所以，你目前的设置是什么样的？因为我假设你仍然在寻找美感、寻找精雕细琢、寻找匠心，只不过你是在不同的媒介中进行创作。

**DHH** `[01:00:35]`: And at different levels of abstraction. When I&#8217;m working in Ruby code, and we have a lot of Ruby code because it&#8217;s in our entire business, and I&#8217;m asking agents to make changes to that code, I still sweat the details. What I&#8217;m coming to realize is that the economic payoff of that sweat is diminishing rapidly. The reason why I, for 25 years, was sweating every line of code so judiciously was because I knew the payoff of keeping an architecture coherent and malleable was software that could change and evolve-

> **译**：并且处于不同的抽象层级。当我编写 Ruby 代码时——由于我们的整个业务都在使用 Ruby，我们拥有大量 Ruby 代码——并且我让 AI 代理对这些代码进行修改时，我依然会精雕细琢每一个细节。但我渐渐意识到，这种精雕细琢带来的经济回报正在飞速递减。在过去的 25 年里，我之所以如此明智地对每一行代码都精益求精，是因为我知道，保持架构连贯性和可塑性的回报，是软件能够快速演进——

**DHH** `[01:01:16]`: &#8230; quickly with a small team, and not exorbitant cost, and not introducing a bunch of bugs when you change one thing over the other. That was the driving economic argument for why you should write beautiful code, &#8217;cause beautiful code is easier to understand, it is simpler, it is more malleable. That was premised on humans doing the modifications. I think it is an open question to which degree this still matters. Now, it does matter, and the reason I say that, at least for the moment, is that tokens are still scarce. At this moment in time, we are all token limited. Well, not all, but anyone who doesn&#8217;t have endless budgets are token limited.

> **译**：并由一个小团队以不高昂的成本进行迭代，同时在改动某一部分时不会引入一堆 Bug。这就是为什么要编写优美代码的核心经济学论点，因为优美代码更容易理解、更简单、更具可塑性。这一前提建立在人类进行修改的基础之上。我认为，这在多大程度上依然重要，目前还是一个未解之题。不过它确实依然重要，我之所以这么说，至少目前来看，是因为 Token 仍然是稀缺的。此时此刻，我们所有人都在受到 Token 的限制。好吧，并不是所有人，但任何没有无限预算的人都在受 Token 限制。

**DHH** `[01:02:03]`: So therefore, there is great payoff to writing systems that agents have an easier time dealing with and evolving without having to relearn the entire context. Just like humans, if they can make iterations and changes to the code base without wrecking the architecture, they can make the next change just as cheaply as the last one. And this is the classic ball of mud where you end up with a system that&#8217;s a ball of mud-

> **译**：因此，编写能够让代理更轻松处理和演进、而无需重新学习整个上下文的系统，具有巨大的回报。就像人类一样，如果他们能够在不破坏架构的情况下对代码库进行迭代和修改，那么他们进行下一次修改的成本就会和上一次一样低。这就是典型的“泥球架构”（ball of mud），最终你会得到一个满目疮痍的系统——

**DHH** `[01:02:31]`: &#8230; because it&#8217;s just put together in a way where nothing is connected and it&#8217;s just a real mess, right? I&#8217;ve seen that with agents, and I&#8217;ve seen it in our own code bases where, again, the first PR is, like, mediocre of quality, and then if you add another PR on top of that, and then five more down the line, it&#8217;s not very good, right? So there&#8217;s still a payoff to that, but that payoff is premised on our current moment. I am now able to&#8230; And this is, by the way, where the AI psychosis really comes in, when you try to extrapolate what nine months from now it&#8217;s gonna look like. What two years from now it&#8217;s gonna look like. But as an intellectual experiment, I think the first computer I used was a Commodore 64.

> **译**：因为它被拼凑的方式导致毫无关联，简直是一团糟，对吧？我在代理身上看到过这种情况，在我们自己的代码库中也看到过：同样，第一个 Pull Request 的质量还算平庸，然后如果你在这个基础上再加一个 PR，接着后面又加了五个，那代码质量就很差了，对吧？所以这种追求依然有回报，但这种回报是建立在我们当下的时代背景之上的。我现在能够……顺便说一句，这正是 AI 精神错乱（AI psychosis）真正切入的地方——当你试图去推断九个月后的情景会是什么样，两年后的情景会是什么样的时候。但作为一个思想实验，我想我用过的第一台计算机是 Commodore 64。

**Lex Fridman** `[01:03:10]`: Me too. Cool.

> **译**：我也是。太酷了。

**DHH** `[01:03:11]`: It had one megahertz CPU and 64K of memory. Everyone who wrote software for that machine internalized certain constraints. Well, all the constraints. That machine was nothing but constraints. If you put that programmer in a time machine and teleported him or her to 2026 and gave them a modern computer today and said, &#8220;Now write me a piece of software,&#8221; they&#8217;d be lost for a little bit because all their techniques and all their heuristics would simply be wrong. Or not wrong, because efficient software is still beautiful. They would be out of date with the value that they could create. The amount of optimization you have to apply for a one megahertz computer to produce a video game is just very different from what you have to apply today.

> **译**：它拥有 1 兆赫兹的 CPU 和 64K 的内存。为那台机器编写软件的每个人都内化了某些限制。好吧，是所有的限制。那台机器除了限制一无所有。如果你把那个程序员放进时间机器，传送到 2026 年，给他们一台现代计算机并对他们说：“现在给我写个软件，”他们会迷茫一会儿，因为他们所有的技术和启发式方法全都会失效。或者也不能说失效，因为高效的软件依然是优美的。他们只是在他们能创造的价值方面过时了。为了让一兆赫兹的计算机运行并渲染出一个电子游戏，你所需要进行的优化程度，与今天所需要进行的优化有着天壤之别。

**Lex Fridman** `[01:03:59]`: Just imagine that guy that was programming back then on a Commodore. Just remember, remember all those, like what programming felt like and what it meant, highly constrained resources- &#8230; how slow everything is.

> **译**：试想一下当年在 Commodore 上编程的那个人。只需回想一下，回想所有这些……编程当时的感觉意味着什么，高度受限的资源——一切都是那么慢。

**DHH** `[01:04:11]`: Beautiful in many ways. Beautiful.

> **译**：在许多方面都很美妙。非常美妙。

**Lex Fridman** `[01:04:12]`: It&#8217;s chiseling. But-

> **译**：这就像是雕刻。但是——

**DHH** `[01:04:15]`: It-

**Lex Fridman** `[01:04:15]`: &#8230; imagine that person coming now.

> **译**：想象一下那个人现在来到这里。

**DHH** `[01:04:17]`: It&#8217;s romantic too, though. Let&#8217;s also imagine that. This is one of the things, whenever we bemoan modern car culture, for example, right? And then we think like, &#8220;Oh, wasn&#8217;t it better when we all had the horse-drawn carriages and so on?&#8221; No, it wasn&#8217;t. Do you know what New York smelled like when we used horses for transportation? It was an open sewer. They just shat everywhere.

> **译**：不过，这也非常浪漫。让我们也想象一下这一点。每当我们哀叹现代汽车文化时，比如我们会觉得：“哦，难道不是我们以前都坐马车的时候更好吗？”不，并不是。你知道以前我们用马匹作为交通工具时，纽约是什么气味吗？那简直就是一个露天下水道，它们到处拉屎。

**Lex Fridman** `[01:04:38]`: Yeah, but have you played Red Dead Redemption? You know how cool those cowboys were-

> **译**：是的，但你玩过《荒野大镖客》（Red Dead Redemption）吗？你知道骑着马的那些牛仔有多酷吗——

**DHH** `[01:04:42]`: That is the way-

> **译**：那才是——

**Lex Fridman** `[01:04:42]`: &#8230; on the horse?

> **译**：在马上？

**DHH** `[01:04:43]`: &#8230; to experience the nostalgic past, when you don&#8217;t get all the furry impulses and senses.

> **译**：体验怀旧过去的方式，前提是你不用承受那些毛茸茸的冲动和感官体验。

**Lex Fridman** `[01:04:50]`: So basically programming, old school programming by hand is kinda like the cowboy culture that we romanticize and make movies about.

> **译**：所以基本上，编程，传统的纯手工编程有点像是我们所浪漫化并拍成电影的牛仔文化。

**DHH** `[01:04:57]`: It&#8217;s already happening, the romanticization of handwritten code. And I have some of it because it was a very romantic era. I&#8217;m grateful to have been alive for 20 years of economically valuable handwritten code. That was a, that was a good time.

> **译**：这种对亲手编写代码的浪漫化已经正在发生了。我身上也有这种情结，因为那是一个非常浪漫的时代。我很感激自己经历过那 20 年具有经济价值的手写代码时代。那真是一段美好的时光。

**Lex Fridman** `[01:05:16]`: Where handwritten beautiful code was also valuable.

> **译**：那时手写的优美代码同时也极具价值。

**DHH** `[01:05:20]`: Correct. Because handwritten beautiful code exists as much today as it did yesterday. There are people who willfully write new video games for the Commodore 64, or for the Sega Mega Drive, or for other vintage consoles. In fact, one of my favorite video games of late is ModRetro&#8217;s. Do you know Palmer Luckey&#8217;s- &#8230; side geschäft, which is recreating old consoles. So he&#8217;s recreated the Game Boy.

> **译**：没错。因为手写的优美代码在今天和昨天一样依然存在。有些人执意要为 Commodore 64、Sega Mega Drive 或其他复古游戏机编写新的电子游戏。事实上，我最近最喜欢的电子游戏之一就是 ModRetro 的作品。你知道帕尔默·卢基（Palmer Luckey）的——副业（side geschäft），也就是重塑老式游戏机吗？所以他重制了 Game Boy。

**Lex Fridman** `[01:05:49]`: Nice.

> **译**：太棒了。

**DHH** `[01:05:51]`: It&#8217;s amazing. Look it up. It&#8217;s really cool. But what&#8217;s even cooler than the fact that he recreated this hardware and the original chunkiness, but brought it up to date with sort of modern screens and so on, now they just put out the Nintendo 64 too. Incredible. Super cool. Wild attention to detail, input lag, and all the other things. But what&#8217;s also very cool, that one, I have to wave. That one right there, and hover over it, &#8217;cause then you get to see what I&#8217;m talking about. That is the Chromatic-

> **译**：这太惊艳了。去查查看，真的很酷。但比他重塑这种硬件和原始厚重感、同时又用现代屏幕等技术将其进行现代化升级更酷的是，他们现在刚刚推出了 Nintendo 64 2代。不可思议，超级酷。对输入延迟以及其他所有细节都有着疯狂的关注。但还有一件非常酷的事——那个，我得挥手示意一下，就在那个上面，悬停在它上方，因为这样你才能看到我在说什么。那是 Chromatic——

**Lex Fridman** `[01:06:21]`: Ah

> **译**：啊。

**DHH** `[01:06:21]`: &#8230; Tetris re-implementation.

> **译**：俄罗斯方块的重新实现版。

**Lex Fridman** `[01:06:23]`: Wow.

> **译**：哇。

**DHH** `[01:06:23]`: I played a lot of Tetris on the original Game Boy. Probably one of my top three favorite games of all time. And they rewrote it with one change. If you hit up, the brick slams. And that speeds up the game by about 400%. It is an incredible game, and it&#8217;s a new Game Boy game.

> **译**：我在原版 Game Boy 上玩过很多《俄罗斯方块》。它可能是我有史以来最喜欢的三个游戏之一。他们用了一个改动重写了它：如果你按向上键，方块就会直接下落（slam）。这让游戏速度加快了大约 400%。这是一款令人难以置信的游戏，而且它是一款崭新的 Game Boy 游戏。

**DHH** `[01:06:47]`: I think the Game Boy came out in &#8217;89 or &#8217;88. It&#8217;s a very old machine. The fact that there&#8217;s still people writing new old games is awesome, and the reason they do it in part, now here they&#8217;re doing it because they want Tetris, but there are people who do it just for the love of the constraints, for the love of the romantic notion of writing that. Just like there are people still riding around on horses, not to get places fast, but because they like the mode of transportation where it&#8217;s a literal biological being below you propelling you forward.

> **译**：我认为 Game Boy 是在 89 年或 88 年问世的。这是一台非常古老的机器。现在仍然有人在编写新的“复古游戏”，这事实本身就太棒了；他们这样做的一部分原因——当然在这里他们是为了想要玩《俄罗斯方块》，但也有人这么做纯粹是因为对限制的热爱，对编写这种代码的浪漫情怀的热爱。就像现在仍然有人骑着马到处跑一样，并不是为了去某个地方更快，而是因为他们喜欢那种身下骑着一个真正的生命载着你向前推进的交通方式。

**Lex Fridman** `[01:07:21]`: And also, we should say that that beautiful code is great training data. So in some sense, the beauty that we&#8217;ve built over a few decades-

> **译**：而且我们还应该说，那些优美的代码是非常棒的训练数据。所以在某种意义上，我们在过去几十年里构建的这种美感——

**DHH** `[01:07:30]`: Yes

**Lex Fridman** `[01:07:30]`: &#8230; continues.

> **译**：仍在延续。

**DHH** `[01:07:31]`: We gave birth to this moment. What a privilege, and I feel that very personally because I&#8230; Almost all of the code I&#8217;ve ever written is public code. The vast majority of my career has been dedicated to writing open source code, and therefore, some of that code, some of those beautiful lines are in the training set. And in fact, I&#8217;ve heard people do this when they write Ruby code. They ask the agent, &#8220;Write it like DHH would.&#8221;

> **译**：DHH：我们催生了这一时刻。这是何等的特权，对此我深有感触，因为我……我写过的代码几乎全都是公开的。我职业生涯的绝大部分时间都奉献给了开源代码的编写，因此，其中一些代码、一些美丽的行数已被收录进训练集里。事实上，我曾听人们在写 Ruby 代码时这样做过。他们会要求 AI 助手：“像 DHH 那样写。”

**DHH** `[01:08:01]`: And they&#8217;re pleased with the result, and that does warm my heart a little bit, that I helped give birth to this moment in my tiny little small part. And anyone else who contributed open source code or any code at all that the agents have had access to over the last, well, entire time programming has been around as a discipline, is now part of these new agent overlords.

> **译**：DHH：而且他们对结果很满意，这确实让我心里暖洋洋的，觉得自己以微不足道的微小贡献，参与催生了这一时刻。而其他任何贡献过开源代码、或者在编程作为一门学科诞生以来的整个历史中为 AI 助手提供过访问代码的人，如今都成为了这些崭新的 AI 统治者的一部分。

**Lex Fridman** `[01:08:22]`: So you don&#8217;t have a little bit of sadness that writing beautiful code by hand is now less and less useful?

> **译**：Lex Fridman：所以你不会觉得有点伤感吗？因为亲手编写优美的代码现在变得越来越没有用了？

**DHH** `[01:08:29]`: Am I sad that if I had to get a job tomorrow, it&#8217;s unlikely that I could apply my skills in such a way that I would be paid to write these manual lines of code? No. I did it for 25 years. Like, I wanna see something new here, especially if we&#8217;re all gonna live forever, which I hope we don&#8217;t. Maybe we&#8217;ll get to that. But, like, I&#8217;ve done that. That&#8217;s enough. That&#8217;s fine. I don&#8217;t feel any more nostalgic about that than I do about the fact that I don&#8217;t have to spend my time in the field with a hoe or at the assembly line.

> **译**：DHH：我会不会因为明天如果丢了工作，大概无法再用这种方式靠编写手动代码来赚钱而感到伤感？不会。我干了 25 年了。就像，我希望能在这里看到一些新东西，尤其是如果我们都能长生不老的话——虽然我希望我们不会。也许我们会谈到那个。但是，总之，我已经经历过了。这就够了。很好。我对这并没有什么多余的乡愁，就像我不会因为不必顶着烈日去田里挥锄头、或在流水线上干活而感到伤感一样。

**Lex Fridman** `[01:09:01]`: Well, hold on a second. You are one of the best programmers in the world at writing handcrafted beautiful code, appreciators of beauty with great taste.

> **译**：Lex Fridman：好吧，等一下。你是世界上最擅长手写优美代码的程序员之一，是一个有着极高审美品味的“美”的鉴赏家。

**DHH** `[01:09:11]`: Correct.

**Lex Fridman** `[01:09:11]`: That has been replaced.

> **译**：Lex Fridman：那已经被取代了。

**DHH** `[01:09:13]`: I say humbly.

> **译**：DHH：我得谦虚地说。

**Lex Fridman** `[01:09:14]`: Yeah. That has been replaced. Like, you have now&#8230; You&#8217;re just fast evolving, and you&#8217;re able to&#8230; One of your really great qualities is you&#8217;re able to change your mind and evolve very quickly. But, like, you had to kill that other person.

> **译**：Lex Fridman：是的。那已经被取代了。就像，你现在……你只是在飞速进化，你能够……你的一个极大优点就是能够非常快地改变想法并进化。但是，某种程度上，你不得不“杀死”那个过去的自己。

**DHH** `[01:09:30]`: I am grateful for every moment that brought me to where I am right now, and therefore, I have also tried, and maybe this did take some practice. I will concede that. Maybe I wasn&#8217;t always like this, but stoic philosophy, amor fati, loving your fate, is an incredibly liberating way to live. And you could attack that and say, &#8220;Well, that&#8217;s a point of privilege.&#8221; True, but also I had the same directional point when I didn&#8217;t have all this, quote unquote, &#8220;privilege.&#8221; So I think there&#8217;s a way to live and interact with the world where you accept the things you can change and the things you cannot change and fall in love with all of it. Fall in love with the fact that the world today has jumped two decades forward into technology industry from where it was last year.

> **译**：DHH：我感谢每一个将我带到此时此刻的瞬间，因此我也一直在努力——也许这确实需要一些练习，我承认这一点，也许我并非一直如此——但斯多葛哲学中的 amor fati（热爱命运），是一种极其解放的生活方式。你可以对此进行攻击，并说：“好吧，那是一种特权。”确实如此，但另一方面，当我还没有所有这些所谓的“特权”时，我的方向性也是一样的。所以我认为，存在这样一种生活与世界交互的方式：你接受那些你能改变的事物和不能改变的事物，并爱上这一切。爱上当今世界的技术产业在短短一年内向前跃进二十年的事实。

## Advice for programmers

**Lex Fridman** `[01:10:24]`: So can we talk about the general anxiety that programmers feel going through the same transformation? They&#8217;ve maybe gone to university, majored in computer science, dreamed of being programmers and building stuff, high salary, and now everything&#8217;s changing, and there&#8217;s deep anxiety about, &#8220;What do I do when&#8230; with my life?&#8221; Can you empathize with that, and what the hell are they supposed to do?

> **译**：Lex Fridman：那我们能谈谈程序员在经历相同变革时感到的普遍焦虑吗？他们或许上过大学，主修计算机科学，梦想着成为程序员、构建产品、拿着高薪，而现在一切都在变，他们内心深处充满了焦虑：“我的人生该怎么办？”你能对此感同身受吗，他们到底该怎么办？

**DHH** `[01:10:51]`: Hugely. Because just because I have this disposition, I&#8217;m keenly aware that that&#8217;s not evenly distributed, that not everyone sits with this position and this optimism for the future. But I do think I wanna separate things a little bit. I think you&#8217;re gonna have a hard time coping with the new reality if the only thing you loved about programming was the mechanical bits of putting the right logical constructs together to produce something other people told you to produce. Because that mechanical process is under threat. If you are, as you just mentioned, excited about building things, I don&#8217;t think you&#8217;re under threat at all. In fact, I think there&#8217;s a great argument for us needing far more builders than what we have now, and if you look at the employment stats, it&#8217;s fuzzy.

> **译**：DHH：极其感同身受。因为正因我具备这种性格，我才敏锐地意识到这种心态并非人人都有，并不是每个人都拥有这种立场和对未来的乐观态度。但我确实想把事情稍微区分一下。我认为，如果你热爱编程的唯一原因，仅仅是把正确的逻辑结构拼装在一块、从而产出别人吩咐你产出的东西这种机械性环节，那你将很难应对新的现实。因为这种机械过程正受到威胁。如果你正如你刚才所说，热衷于构建事物，我认为你根本没有受到威胁。事实上，我认为有充分的理由证明，我们对创造者的需求远超目前。如果你看看就业数据，情况其实很模糊。

**DHH** `[01:11:53]`: It&#8217;s not clear what&#8217;s gonna happen at all. Some stats actually show an increase in openings because the advent of AI is so dramatically lowering the price of programs that people want a lot more programs. This is the classic, the Jevons paradox, that says when the price of something goes down, there&#8217;s gonna be more demand for it. And this is the example of the ATMs too. When the ATM originally came, a lot of bank tellers were very afraid for their job because suddenly there was a machine that could dispense money from people&#8217;s account. Well, what the ATMs did was lower the price of a branch, and suddenly banks could afford to open a lot more branches, and we ended up with more bank tellers than we did before. Now, none of this is guaranteed. There are also moments where things do change.

> **译**：DHH：未来究竟会发生什么根本说不清楚。有些数据实际上显示岗位空缺有所增加，因为 AI 的出现极大地降低了软件的成本，导致人们想要更多的软件。这就是经典的杰文斯悖论（Jevons paradox），它指出当某种东西的价格下降时，对其需求就会增加。这也是 ATM 机（自动取款机）的例子。当 ATM 机刚出现时，许多银行柜员非常担心自己的工作不保，因为突然出现了一台可以为人们支取存款的机器。然而，ATM 机做的事情是降低了网点运营成本，结果银行突然有能力开设更多的网点，我们最终拥有的银行柜员反而比以前更多了。当然，这一切都不是百分之百保证的。也会有局势发生巨变的时刻。

**DHH** `[01:12:41]`: The vast majority of people worked in the fields up until the late 1800s, and then suddenly we got mechanized harvesting tools, and we did not need human labor with a hoe and an ox out there. We had mechanical tools to do that for us. In that moment, are there people who were threatened that their job and their livelihood was at stake? Yes. Was that a reasonable thing to feel threatened about? Yes. The Luddites smashing the weaving machines-

> **译**：DHH: `直到 19 世纪末，绝大多数人都在田里劳作，然后突然我们有了机械化收割工具，我们再也不需要人类挥舞锄头和赶着公牛在田里干活了。我们有了机械工具来替我们完成这些。在那一刻，是否有人感到自己的工作和生计受到了威胁？是的。这是一种合理的担忧吗？是的。英国的勒德分子（Luddites）砸毁织布机——`

**DHH** `[01:13:13]`: &#8230; in England had the same thing. And I think maybe that&#8217;s the better parallel than people working the fields, because these were actually highly skilled professionals doing a job that they liked on rather favorable conditions, not slaving outside in the sun all day. But where we live now, would we still like for clothing to be this heavily constrained resource? Like, what if this T-shirt was $400? I mean, okay, then I&#8217;d have two. Well, my wardrobe probably looks like I have two. But I think the general progress of mankind depends on productivity improvements. And what are productivity improvements? This is very important, because in the abstract, I think everyone says, &#8220;Yay, productivity. That&#8217;s good.&#8221; What did you think, this was all just vibes? No.

> **译**：DHH：……在英国也有过类似的情况。我想这可能比田里劳作的人是更好的类比，因为这些人实际上是高技能专业人士，在相当优厚的条件下从事他们喜欢的工作，而不是整天顶着太阳在室外做苦工。但在我们今天生活的时代，难道我们还希望衣服是这种受到严格限制的资源吗？比如，如果这件 T 恤要 400 美元？我的意思是，好吧，那我可能只有两件。不过我的衣橱看起来大概也就两件的量。但我认为人类的总体进步依赖于生产力的提升。什么是生产力提升？这一点非常重要，因为在抽象层面上，我想每个人都会说：“太好了，生产力，这很好。”你以为这全靠氛围感吗？不是的。

**DHH** `[01:14:04]`: Productivity means fewer people to do the same number or the same job. Now, the amount of job you want done may increase, and therefore you get more people, but it also may not. There may be pockets where a company just needs a certain set of fixed tasks done, and suddenly they can do them with a 10th the number of people. This, by the way, could&#8230; is tragic and difficult in the moment for the individual being laid off. It&#8217;s also amazing for the economy at large. Suddenly you&#8217;ve freed up these resources who can now go do more productive things. This is how the whole economy evolves and improves, and how we get growth, and growth is good. I think this is the other thing to make a strong defense for, that growth in general is a good thing.

> **译**：DHH：生产力意味着用更少的人去做相同数量或相同的工作。现在，你想要完成的工作量可能会增加，因此你需要更多的人，但也可能不会。在某些领域，一家公司可能只需要完成一组固定的任务，然后他们突然可以用十分之一的人手来完成这些任务。顺便说一句，对于被裁员的个人来说，这在当时可能是悲惨而艰难的。但对于整个经济而言，这也是极其美妙的。突然之间，你释放了这些资源，他们现在可以去做更有生产力的事情。这就是整个经济演进和改善的方式，也是我们获得增长的方式，而增长是件好事。我认为这是另一个需要大力辩护的观点，即总体而言增长是一件好事。

**DHH** `[01:14:54]`: We do not want to wind the clock back to 1920 or 1950. We should be excited about the fact that we&#8217;ve discovered new technology that allows us to do vastly more. And while some of the tasks that may be taken over by AI were tasks that humans were excited to do, and they&#8217;re just no longer economically viable, a lot of the tasks were just drudgery. This is certainly true of my programming. There were moments of programming I thought were amazing. These were the moments that produced that state of flow we talked about last time, and they were ecstatic. How often did they happen out of the course of a year? If you took your average programmer, how much time out of 2,000 hours at the job did that person spend in a flow state?

> **译**：DHH：我们并不想把时钟拨回到 1920 年或 1950 年。我们应该为我们发现了能让我们做更多事情的新技术而感到兴奋。虽然 AI 接管的一些任务原本是人类喜欢做的事，但它们在经济上已不再可行，而很多任务其实只是苦差事。我的编程工作绝对就是这样。曾经有些编程时刻我认为太棒了。这些时刻产生了我们上次谈到的心流状态，令人欣喜若狂。但在一年当中，这种情况发生得有多频繁？如果你拿一个普通程序员来说，在工作中的 2000 个小时里，这个人究竟有多少时间处于心流状态？

**DHH** `[01:15:47]`: 100? 200? 25? I think all those answers could be plausible for someone. And taking that drudgery, handing it over to machines, that is the history of civilization.

> **译**：DHH：100个小时？200个小时？25个小时？我认为对任何人来说，这些答案都是有可能的。把这些苦差事交托给机器，这就是文明的历史。

**Lex Fridman** `[01:16:03]`: Yeah, I mean, the hours spent debugging. So programming has so many painful, painful hours in it. And now they&#8217;re gone. For the&#8230; I mean, for the most part, it&#8217;s just fun.

> **译**：Lex Fridman：是的，我的意思是，调试花去了大量时间。所以编程中包含了那么多痛苦、痛苦的时刻。而现在它们消失了。大体上来说……我的意思是，绝大部分时候，编程只剩下乐趣了。

**DHH** `[01:16:16]`: A lot of it is gone in a lot of domains, and the rest of it may be gone very soon. So that&#8217;s where some of the romanticism also comes in- &#8230; because pain in the moment is difficult. It&#8217;s hard. It&#8217;s annoying. Pain in the rearview mirror is accomplishment, proud, learning, steps forward, all the things, right? So we encompass all of this as part of the human experience, that we hate pain in the moment, but we cherish it when it&#8217;s five minutes past and we don&#8217;t remember the hardship. We just remember the progress.

> **译**：DHH：在许多领域，很大一部分痛苦已经消失，其余的可能也很快会消失。这就是浪漫主义色彩的来源所在——因为当下的痛苦是真实的。它很难熬，很烦人。但从后视镜里看过去，痛苦就成了成就、骄傲、学习、前进的步伐，以及种种经历，对吧？所以我们将这一切视为人类体验的一部分：我们讨厌当下的痛苦，但当它过去五分钟、我们已经不记得那种艰难，只记得进步时，我们又会怀念它。

**Lex Fridman** `[01:16:51]`: So certainly at the societal level, at the macroeconomic level, growth is exciting. But at the individual level, there&#8217;s going to be a lot of anxiety, potentially a lot of suffering. So by way of advice, if you&#8217;re like a young DHH or young developer programmer now, what would you, what would you advise they do?

> **译**：Lex Fridman：所以在社会层面、宏观经济层面，增长是令人兴奋的。但在个人层面，可能会有很多焦虑，潜在地会有很多痛苦。因此，作为建议，如果你现在就像年轻时的 DHH 或年轻的开发者程序员，你会建议他们做什么？

**DHH** `[01:17:11]`: Don&#8217;t try to anticipate anything. You will literally go crazy. Because even the smartest brains in the business cannot anticipate what two model hops from here is going to look like. It&#8217;s an absolute waste of time, and you will develop an AI psychosis trying to deduce what two years from now is gonna look like. Focus on right now, and right now is the most incredible time to be into computers. You can make them do the most amazing things if you lean in. If you maybe for a hot moment force yourself to learn where the state of the art is, I double dog dare you not to get excited about what&#8217;s possible.

> **译**：DHH：不要试图去预测任何事情。你真的会发疯的。因为即使是业内最聪明的大脑，也无法预测从现在起模型迭代两次之后会是什么样子。这绝对是在浪费时间，而且当你试图推断两年后会是什么样子时，你会得上一场“AI精神病”。专注于当下，而当下正是涉足计算机领域最不可思议的时代。如果你积极投入，就能让他们做出最惊人的事情。如果你哪怕只花一小会儿强迫自己去了解最前沿的水平，我敢跟你打赌，你绝对会为主流技术的可能性感到兴奋。

**Lex Fridman** `[01:17:57]`: And would you recommend building publicly?

> **译**：Lex Fridman：你会建议公开构建（build publicly）吗？

**DHH** `[01:17:59]`: I think it&#8217;s optional actually to build publicly. I think it&#8217;s, it&#8217;s nice to do because then you get to be part of a community, and there&#8217;s some camaraderie in open source. Not some camaraderie. There&#8217;s an enormous amount of camaraderie. Open source is an incredible source of community and camaraderie, and it&#8217;s also a great way to stem some of that personal existential dread. If you&#8217;re amongst other humans, you can get infected with good forms of mind viruses, exciting forms of mind viruses, the ones that tell you that it&#8217;s all gonna be okay, and the future looks bright, and if we build a bunch of things together, we can do things none of us ever dreamed we could do.

> **译**：DHH：我觉得公开构建其实是可选的。我觉得这么做挺好的，因为那样你就能成为社区的一部分，开源社区里有一种同事情谊。不仅是同事情谊，而是一笔巨大的同事情谊。开源是社区和同事情谊的不可思议的源泉，这也是消除部分个人存在主义焦虑的好方法。如果你身处其他人中间，你就会被感染上好的思维病毒、令人兴奋的思维病毒——那种告诉你一切都会好起来、未来一片光明、如果我们一起打造许多东西就能创造出前所未有奇迹的病毒。

**DHH** `[01:18:43]`: I was just talking to Ryan Hughes, who&#8217;s been my main partner on Omarchy almost since day one, and we were literally talking about yesterday how when we started on this journey together, our ambitions were very modest. We&#8217;re just like, &#8220;Can we get this distro to not crash at 3:00 AM because of an Arch package that just got pushed out outside of our control? That would be amazing. Then it&#8217;d be great.&#8221; Now we&#8217;re leaning back and thinking, &#8220;How can we take over the world? How can we make Omarchy go to Mars? How can we do everything we&#8217;ve ever dreamed of?&#8221; And that level of ambition inflation is partly because things have gotten better with agents, but hugely also because we&#8217;ve surrounded ourselves with others excited about the same journey.

> **译**：DHH：我刚才还在跟 Ryan Hughes 聊天，他是几乎从第一天起我在 Omarchy 上的主要合作伙伴，我们昨天还 literally 在聊：当我们的这段征程刚刚开始时，我们的雄心非常朴素。我们当时就想：“能不能让这个发行版在凌晨 3 点不会因为一个不受我们控制而刚刚推送的 Arch 软件包而崩溃？那将是太棒了。那就很棒了。”而现在，我们靠在椅背上想：“我们要如何征服世界？如何让 Omarchy 登录火星？如何实现我们梦寐以求的一切？”这种雄心的膨胀，一部分是因为代理（agents）让事情变得更好了，但很大程度上也是因为我们周围环绕着对同一段旅程充满热情的其他人。

**DHH** `[01:19:33]`: And if you&#8217;re just sitting in your little isolated cave worrying about the future, yeah, you&#8217;re gonna go a little nuts. I think if we learned anything during COVID, it&#8217;s that people will go nuts sitting in their little cave inside by themselves worrying about what&#8217;s gonna happen. That is indistinguishable from depression, ruminating endlessly about things you can&#8217;t control. I&#8217;m sorry to channel some Jensen Huang here, but that&#8217;s just loser talk. You don&#8217;t have to be a loser. You can choose to lean in and- &#8230; win. And win is very broadly defined as learning more, making more, contributing more, being part of more. And at the end of the day, what are your choices? You don&#8217;t have a choice, mate.

> **译**：DHH：如果你只是坐在自己孤立的小山洞里担心未来，是的，你会有点发疯。我想如果我们从新冠疫情中学到了什么，那就是人们独自坐在自己的小山洞里担心将会发生什么，确实会发疯。这和抑郁症没有区别，无休止地反刍那些你无法控制的事情。抱歉，我要借用一下黄仁勋的话，但那纯粹是失败者的言论。你不必当个失败者。你可以选择积极投入并……赢。而“赢”的定义非常广泛，意味着学到更多、创造更多、贡献更多、成为更多事物的一部分。归根结底，你有什么选择？老兄，你别无选择。

**DHH** `[01:20:29]`: The future&#8217;s coming whether you like it or not, so you might as well choose to be excited about it.

> **译**：DHH：无论你喜欢与否，未来都会到来，所以你不如选择为之兴奋。

**Lex Fridman** `[01:20:34]`: But I mean, we should emphasize the fact that planning is nearly impossible with AI. I mean, most of us plan our life a little bit. When we&#8217;re younger, you have, like, hopes and dreams. There&#8217;s a reason you go to college. There&#8217;s a plan underlying that.

> **译**：Lex Fridman：但我的意思是，我们应该强调这样一个事实：有了 AI，规划几乎是不可能的。我的意思是，我们大多数人都会为自己的生活做一点规划。当我们年轻的时候，你会有希望和梦想。你上大学是有原因的。这背后有一个计划。

**DHH** `[01:20:47]`: I agree with that.

> **译**：DHH：我同意这一点。

**Lex Fridman** `[01:20:48]`: But there-

> **译**：Lex Fridman：但是——

**DHH** `[01:20:48]`: I&#8217;ll concede that.

> **译**：DHH：我承认这一点。

**Lex Fridman** `[01:20:49]`: &#8230; it is kinda-

> **译**：Lex Fridman：……这有点——

**DHH** `[01:20:50]`: This is different.

> **译**：DHH：这不一样。

**Lex Fridman** `[01:20:51]`: &#8230; nuts that it&#8217;s impossible to really plan. Because, like, you really don&#8217;t know if there will even be a Claude Code, a Codex, and Cursor six months from now. Maybe it&#8217;ll be you&#8217;ll be talking to WhatsApp. Maybe it&#8217;ll be all open call type. Maybe it&#8217;ll just all be voice. Maybe Omarchy will take over the world and it&#8217;ll be voice. Maybe there won&#8217;t be operating systems anymore. You&#8217;ll just&#8230; There&#8217;ll be this glowing orb that just you just talk to because if natural language is enough to accomplish all tasks in life, like, what is life about? Like, what are the major tasks you need to accomplish in life? If you can just do that with voice, and it writes all the programs for you, and all is systematized, and what are the jobs needed then? Maybe it&#8217;s more about the service industry.

> **译**：Lex Fridman：……无法真正做计划，这真的很疯狂。因为，比如说，你真的不知道六个月后是否还会有 Claude Code、Codex 和 Cursor。也许到时候你会直接和 WhatsApp 对话。也许全都是开放式调用类型。也许全都会变成语音。也许 Omarchy 会征服世界，然后一切都通过语音交互。也许以后不会再有操作系统了。你只需要……会有一个发光的球体，你只要跟它对话就行，因为如果自然语言足以完成生活中的所有任务，那么生活究竟是为了什么？比如，你需要完成生活中的哪些主要任务？如果你只用语音就能做到这一点，而且它为你编写所有的程序，一切都系统化了，那还需要什么工作？也许它更多地关乎服务业。

**Lex Fridman** `[01:21:38]`: Maybe there won&#8217;t be programmers, like agentic engineers at all. And so yes, your advice is wise to focus on the moment, but that doesn&#8217;t mean that it&#8217;s just a crazy rollercoaster ride, &#8217;cause we don&#8217;t know what this December or what this January will look like.

> **译**：Lex Fridman：也许根本就不会有程序员，也不会有像 agentic 工程师这样的角色了。所以是的，你关于专注当下的建议是很明智的，但这并不意味着这只是一场疯狂的过山车之旅，因为我们根本不知道今年 12 月或明年 1 月会是什么样子。

**DHH** `[01:21:55]`: We don&#8217;t know, and therefore, we should choose to have faith that it&#8217;s gonna pan out. That is my best advice towards fighting anxiety, is that you have a choice, to a large degree, of how to lean. Do you wanna lean into PDoom? PDoom is gonna happen whether you lean into it or not. You don&#8217;t have control.

> **译**：DHH：我们不知道，因此，我们应该选择相信事情最终会迎刃而解。这是我对抗焦虑的最好建议——在很大程度上，你可以选择你倾斜的方向。你是想倾向于 PDoom（毁灭概率）吗？无论你是否倾向于它，PDoom 都会发生。你根本无法控制。

**Lex Fridman** `[01:22:22]`: But there&#8217;s also actual daily schedule of how much learning are you doing, how much building are you doing, how much diversification you&#8217;re doing. And for example, I traveled across rural China recently, and I did it quite deliberately because you&#8217;re talking to people in China, in rural anywhere, where time moves much slower, where there&#8217;s no discussions about agentic engineering. And the ti- and I started by going on the Great Wall of China. That&#8217;s timeless. That spans centuries. And, you know, there was, like, this kind of tension of FOMO, like maybe I&#8217;m missing out on something.

> **译**：莱克斯·弗里德曼：但每天的实际日程里，你花了多少时间在学习、多少时间在构建、多少时间在多元化探索上？比如，我最近特意去中国农村走了一趟，因为你会发现，在中国或任何地方的农村，时间过得要慢得多，那里没有人讨论智能体工程。我的第一站是中国的万里长城，那是超越时间的，历经数个世纪。你知道的，当时有一种唯恐错过的焦虑感，仿佛自己正在错过某些事情。

## Surviving Internet Hate

**Lex Fridman** `[01:23:02]`: But then I very deliberately wanted to find the timelessness of human existence, really plug into the fact that, okay, it always feels like everything&#8217;s changing throughout human history, but, you know, the universals are still true of what matters in life. And I just wanted to make sure to keep connected to that.

> **译**：莱克斯·弗里德曼：但随后来我非常刻意地想要去寻找人类存在的永恒性，真正去契合这样一种事实：尽管在人类历史中，感觉一切似乎总是在变，但生活中真正重要的核心普世价值依然是不变的。我只是想确保自己与这种永恒性保持联系。

**DHH** `[01:23:22]`: You&#8217;re not gonna miss anything. This is the part that actually grinded my gears in the early phases of this transition. Everyone was so up in arms that if you didn&#8217;t&#8230; It&#8217;s loops now. Oh, no, no, we&#8217;re done with loops. It&#8217;s graphs now. Oh, no, no, we&#8217;re done with that. It&#8217;s harnesses this, right? They&#8217;re constantly churning through the frontier, which in one way is actually very exciting. This is what happens when a new field opens up. It&#8217;s like a new portal, and it&#8217;s all spilling out. That&#8217;s exciting. But it also means that if I had just been backpacking for the last year, hadn&#8217;t touched a computer, hadn&#8217;t witnessed this agentic moment, and I just showed up yesterday, do you know what? I would&#8217;ve been caught up in two weeks.

> **译**：DHH：你什么都不会错过。在这次技术转型的早期阶段，最让我恼火的正是这一点。每个人都群情激愤，如果你不……现在全变成循环了。哦，不，不，我们不用循环了，现在是图结构了。哦，不，不，我们不用那个了，现在是各种封装框架了，对吧？他们不断地在最前沿的技术浪潮中反复横跳，从某种角度来看其实非常激动人心。当一个新领域开启时，它就像一扇新大门，所有东西都倾巢而出，这确实很令人兴奋。但这也意味着，如果过去整整一年我都去背包旅行，没碰过电脑，也没见证这个智能体时代的爆发，直到昨天才刚出现——你知道吗？我只要两周就能完全追赶上。

**DHH** `[01:24:08]`: There&#8217;s not any accumulation, which is in some ways a great relief. If you missed the past year, you can catch up to the frontier in two weeks. If you&#8217;re a programmer who was out hiking the Himalayas for a year and you come back, you can catch up in two weeks. And this is actually the great credit to the progress we&#8217;re experiencing. We have so many experiments running simultaneously right now that are constantly and ruthlessly sorting what works, what doesn&#8217;t work. You don&#8217;t have to remember or even be part of that entire journey. You can just show up for the results.

> **译**：DHH：没有任何历史包袱需要长年累月的积累，从某种角度来看这真是一种巨大的解脱。如果你错过了过去的一年，你只需要两周就能追上前沿。如果你是一个在喜马拉雅山徒步了一年、刚刚归来的程序员，你也能在两周内迎头赶上。这其实正是我们正在经历的技术进步的伟大之处。现在有这么多的实验同时在进行，它们在不断且冷酷无情地筛选出什么行得通、什么行不通。你根本不需要记住甚至经历那段完整的旅程，你只需要直接来享受成果就行了。

**Lex Fridman** `[01:24:45]`: But the key step there, when you come back from the backpacking journey, is to be willing to become a totally new, different human because things are changing so fast.

> **译**：莱克斯·弗里德曼：但其中最关键的一步是，当你结束背包旅行归来时，必须愿意成为一个全新、完全不同的人，因为事物变化得太快了。

**DHH** `[01:24:56]`: That&#8217;s right.

> **译**：DHH：没错。

**Lex Fridman** `[01:24:56]`: I mean, literally, if you left for the backpacking journey- &#8230; in October last year and came back in April or May-

> **译**：莱克斯·弗里德曼：我的意思是，真的，如果你在去年十月踏上背包旅行，到了四月或五月才回来——

**DHH** `[01:25:04]`: You might as well have been in the cryo chamber for 100 years.

> **译**：DHH：那你还不如直接在冷冻舱里躺了一百年。

**Lex Fridman** `[01:25:06]`: &#8230; it&#8217;s like, &#8220;What, what do you mean? We&#8217;re not programming anymore?&#8221; This, it&#8217;s a very&#8230; it&#8217;s a huge transformation.

> **译**：莱克斯·弗里德曼：……这就好像在说：“什么？什么意思？我们不写代码了吗？”这真的是一个……这是一个巨大的转变。

**DHH** `[01:25:12]`: It&#8217;s startling, and I actually&#8230; I mean, I&#8217;m putting some of this on slightly for effect. I also recognize that it&#8217;s okay to grief for a hot moment. That&#8217;s not my disposition. It&#8217;s not how I do it, but I accept that that&#8217;s a time-tested mechanism for coping with a sense of loss. And it&#8217;s okay to have a sense of loss that the world that you knew and maybe you were very fond of is no longer the same.

> **译**：DHH：这确实令人震惊，而且实际上……我是说，我这么说多少有点艺术夸张的效果。我也承认，花一小会儿时间去为之哀悼是完全可以理解的。这不是我的性格，也不是我的处理方式，但我接受这是一种经过时间检验的、应对失落感的机制。而且，为你所熟知、且曾经深爱的那个世界不复存在而感到一丝失落，也是完全正常的。

**Lex Fridman** `[01:25:43]`: I maybe should say out loud and explicitly that I do have that, the Native American with a tear rolling down my&#8230; Like, there&#8217;s a sadness. It&#8217;s a goodbye. It&#8217;s a goodbye to the old world of programming.

> **译**：莱克斯·弗里德曼：或许我应该大声且明确地说出来，我确实有这种感觉，就像那个流着眼泪的美洲原住民一样……那种感觉是有悲伤的。这是一场告别。是对旧编程世界的告别。

**DHH** `[01:25:55]`: That&#8217;s&#8230; it&#8217;s so fascinating to me.

> **译**：DHH：这……这对我来说太迷人了。

**Lex Fridman** `[01:25:56]`: I&#8217;ve spent so many years-

> **译**：莱克斯·弗里德曼：我花了这么多年——

**DHH** `[01:25:58]`: But it all amounted to this moment. That is, to me, what makes the entire journey so meaningful. AI did not arrive from the sky. It was not alien technology that had blasted through the universe and suddenly showed up on our shores. AI has been around for as long as computer science has been around. In the &#8217;50s, they thought the problem was gonna be cracked in about a decade, the smartest people at the time. It took a little longer, but the reason it took a little longer was in part because we took some blind turns on the road to AI and neural networks and thought that there were other symbolic representations that were gonna carry the day, and they didn&#8217;t. And that probably set us back about 15 years. So some of it was also we had to go through the gaming revolution, 3D games.

> **译**：DHH：但这一切最终都汇聚到了这个时刻。对我而言，正是这一点让整个旅程变得如此有意义。AI并不是从天而降的，它不是什么划破宇宙、突然降临到我们海岸的外星科技。计算机科学存在多久，AI就存在了多久。在20世纪50年代，当时最聪明的人认为这个问题大约十年就能攻克。结果多花了一些时间，而之所以多花时间，部分原因是在通往AI和神经网络的道路上，我们走了一些弯路，误以为其他某种符号表征能够担此大任，但它们并没有。这大概让我们倒退了大约15年。所以其中一部分原因也是，我们必须经历游戏革命，经历3D游戏。

**DHH** `[01:26:47]`: If we had not had Quake, if we had not had Duke Nukem, if we had not had Unreal Tournament, we&#8217;d never have gotten AI because we would never have gotten the GPUs, and therefore we would never have been able to get AI in the shape it is now. So everything we did up until this moment was required to get there. You were part of that. Holy&#8230; What a blessing. What a blessing to have contributed in your small part, either by training or by playing video games. Literally, you could just choose to think of it that way. All those times you spent in, for my case, in the &#8217;90s just playing video games, they were-

> **译**：DHH：如果我们没有《雷神之锤》（Quake），如果我们没有《毁灭公爵》（Duke Nukem），如果我们没有《虚幻竞技场》（Unreal Tournament），我们就永远不会有AI，因为我们就不会拥有GPU，因此也就无法获得今天这种形态的AI。所以为了走到这一步，我们在之前做的一切都是必不可少的。你也是其中的一部分。天呐……这真是上天的恩赐。能为之贡献自己的一份微薄之力，无论是通过模型训练还是通过打电子游戏，这都是多么大的福气啊。真的，你完全可以选择这样去想。回想你当年花在——对我来说是在90年代——玩游戏上的那些时间，它们其实是——

**Lex Fridman** `[01:27:23]`: You were contributing.

> **译**：莱克斯·弗里德曼：你当时是在做贡献。

**DHH** `[01:27:24]`: Yeah, I was contributing to the AI revolution right there and then moment.

> **译**：DHH：对啊，我当时就是在为AI革命做贡献。

**Lex Fridman** `[01:27:27]`: To the progress of human civilization. No, for sure. Civilization progresses with the death of the old and the birth of the new, and it continues in this way, but it&#8217;s still the grieving process is a part of it, I think.

> **译**：莱克斯·弗里德曼：为了人类文明的进步。不，确实如此。文明总是在旧事物的消亡和新事物的诞生中前进的，它一直以这种方式延续，但我想，哀悼的过程仍然是其中的一部分。

**DHH** `[01:27:39]`: Take a moment. It&#8217;s okay. Take a&#8230; And also, you don&#8217;t even have to accept that it&#8217;s all dead. Like, if you are still very attached to the hand chiseling, which if you&#8217;d asked me a year ago, I would have predicted that I would&#8217;ve been more attached. I&#8217;m surprised-

> **译**：DHH：花点时间吧，没关系的。花一点……而且，你甚至不必全盘接受说这一切都彻底死掉了。比如，如果你仍然对纯手工雕琢代码有着极深的依恋——如果你在一年前问我，我可能会预测自己会更加依恋。我很惊讶——

**Lex Fridman** `[01:27:58]`: I&#8217;m kinda surprised&#8230;

> **译**：莱克斯: 我有点惊讶……

**DHH** `[01:27:59]`: &#8230; a little that I&#8217;ve not been more attached. But the reason I&#8217;ve not been more attached, I think, is that I found something more fun. And if it hadn&#8217;t been like that, if AI had just replaced the thing I loved and gave me something I hated, I&#8217;d probably be a little bitter.

> **译**：DHH：……我居然没有表现出那么深的依恋。但我之所以没有那么依恋，我想是因为我找到了更好玩的东西。如果不是这样，如果AI只是取代了我所爱的东西，却给我留下我讨厌的东西，那我可能会觉得有点苦涩。

**Lex Fridman** `[01:28:16]`: I mean, this really feels&#8230; It&#8217;s&#8211; it&#8217;s hilarious and awesome to watch and inspiring to watch. It&#8217;s like Picasso all of a sudden f&#8211; like, getting access to image generation and getting super excited and switching in a matter of months. That&#8217;s literally what happened. So, like, it&#8217;s an artist that appreciated beautiful code, and all of a sudden you&#8217;re talking about having fun-

> **译**：莱克斯·弗里德曼：我的意思是，这真的让人觉得……这既搞笑又惊艳，看着非常鼓舞人心。这就好比毕加索突然接触到图像生成技术，然后变得超级兴奋，在短短几个月内就完成了转变。这简直就是现实中发生的事情。所以，这就好比一个欣赏美丽代码的艺术家，突然间你开始谈论起玩乐——

**DHH** `[01:28:37]`: I think Picasso is actually a good parallel because if you look at his early work where he learned his craft, it was painting realistic paintings, right? Like, he was training to be a master of the old ways of depicting reality the best way we knew how, and then along comes all these other forms of expression. Cubism comes along.

> **译**：DHH：我觉得毕加索其实是个很好的类比，因为如果你看他早期学习技艺的作品，那是画写实画的，对吧？当时他一直在训练自己成为掌握描绘现实的传统大师，用我们当时所知的最佳方式去表达；而紧接着，所有其他形式的表现手法粉墨登场了，立体主义诞生了。

**DHH** `[01:29:01]`: And all these o&#8211; forms of abstract expression, he&#8217;s not decrying that he&#8217;s not doing Renaissance paintings anymore, that he&#8217;s not just painting the perfect depiction of an apple. He&#8217;s reimagining the apple to be a freaking square, and he&#8217;s getting excited about that. And I feel that transition, that we&#8217;ve gone from this one mode of expression, and we&#8217;ve suddenly opened the gates where the, like, the color spectrum is so much wider. I&#8217;m seeing more. And it&#8217;s perhaps because the way I became a c&#8211; programmer. I did not become a programmer because of a deep love of if statements. I became a programmer because I wanted programs. I wanted things to exist that did not exist. And at first, I had to learn how to program to make that happen.

> **译**：DHH：所有这些形形色色的抽象表达形式，他倒不是在痛心疾首地说自己不再画文艺复兴风格的画了、不再只是去完美描绘一个苹果了。他是把苹果重新想象成一个该死的正方形，并且为此感到兴奋。我觉得这种转变在于，我们已经从过去那种单一的表达模式中走出来，突然间敞开了大门，让色彩的光谱变得无比宽广。我看到了更多东西。这也许是因为我成为程序员的方式。我成为程序员并不是因为对 if 语句爱得深沉，我成为程序员是因为我想要各种程序。我想要让那些原本不存在的事物存在于世。起初，我必须学会编程来让这一切发生。

**DHH** `[01:29:56]`: Then I happened to fall in love with programming as a craft, and then I spent two decades really diving deep on that. But now I&#8217;m back. I&#8217;m back to having an idea and being impatient beyond belief to see it exist in the world, and AI has just shrunk that down to almost nothing. So it&#8217;s an acceleration of a rediscovery. Now, I understand that that&#8217;s not true for everyone. There are plenty of programmers who just loved programming right from the beginning, and they were attracted to the logical constructs and so forth. I mean, I&#8217;ve been there for two decades, so I get it. But I also think that you&#8217;re able to discover new sides of yourself-

> **译**：DHH：后来我恰巧爱上了编程这门手艺，并花了二十年时间真正深入其中。但现在我回来了。我又回到了那种拥有一个想法、并且急不可耐地想看到它在世界上诞生的状态，而人工智能把这个过程缩短到了几乎为零。所以，这是对初心的一种重新发现并加速。当然，我知道并非所有人都是如此。有很多程序员从一开始就纯粹热爱编程，他们被逻辑构造等等所吸引。我的意思是，我也经历过这二十年，所以我理解。但我也认为，如果你敞开心扉……

**DHH** `[01:30:41]`: &#8230; if you let it in. Again, I keep coming back to this almost regret minimization framework, to borrow Jeff Bezos&#8217;s terms here. Are you gonna look at yourself two years from now and think, &#8220;Oh, I spent my time well being pissy about the present, about the fact that my industry changed&#8221;? Or would I two years from now look back upon this moment and be proud of myself for leaning in, for maybe having a moment of grief? Again, there&#8217;s room for all of it. And then going, &#8220;I&#8217;m gonna learn how the world spins now, and I&#8217;m gonna make not just the best of it, I&#8217;m gonna make more of it.&#8221;

> **译**：DHH：……你将能够发掘出自己的新一面。再次强调，我总是回到这种近乎“遗憾最小化”的框架，借用杰夫·贝索斯的话。两年后回看时，你会觉得自己把时间花在对当下满腹牢骚、对行业发生改变耿耿于怀上，这样做很值得吗？还是说，两年后的我会为自己此时此刻勇于拥抱变化、哪怕经历了一阵悲伤而感到自豪？同样地，各种情绪都有其容身之处。然后说一句：“我要去了解这个世界现在是如何运转的，我不只要做到最好，还要创造出更多价值。”

**Lex Fridman** `[01:31:22]`: I mean, it is true, a lot of programmers, a lot of friends of mine, me, obviously you, are having fun.

> **译**：Lex Fridman：我的意思是，确实如此，很多程序员、我的很多朋友、我，当然还有你，都正在乐在其中。

**DHH** `[01:31:30]`: I have had more fun with computers in the last three months than at any time previously.

> **译**：DHH：在过去这三个月里，我对计算机的快乐体验超过了以往任何时候。

**Lex Fridman** `[01:31:38]`: Quick bathroom break, and then I gotta ask you about how you actually interact with the systems now.

> **译**：Lex Fridman：快速上个洗手间，然后我得问问你现在究竟是如何与这些系统进行交互的。

**DHH** `[01:31:45]`: Yes.

## Programming setup for AI Agents

**Lex Fridman** `[01:31:46]`: I gotta ask you about how has your setup programming setup changed? So, keyboard, voice, what&#8217;s the IDE?

> **译**：Lex Fridman：我得问问你，你的编程配置发生了什么变化？键盘、语音，还有用的是什么 IDE？

**DHH** `[01:31:57]`: It&#8217;s crazy to think about now, but yeah, I used TextMate for almost 20 years. I used TextMate starting in 2005, I think. I helped get the first version out, and then I just wasn&#8217;t interested. I wasn&#8217;t in the market for an alternative. And it wasn&#8217;t until the switch to Linux that I was forced out of my habitat. And now with the switch to, what are we calling it? Agentic engineering? Oh, I fucking hate that term. We gotta come up with something that sounds as plain as programming, but encapsulates the fact that it&#8217;s with agents. But-

> **译**：DHH：现在回想起来这挺疯狂的，不过是的，我用 TextMate 用了快 20 年。我想我是从 2005 年开始用 TextMate 的。我曾参与推出了它的第一个版本，后来就没怎么关注了。我对寻找替代品根本没有兴趣。直到转向 Linux，我才被迫离开了舒适区。而现在随着转向——我们管这叫什么来着？智能体工程（Agentic engineering）？哦，我他妈讨厌这个词。我们得想出一个听起来像“编程”一样朴素、但又能概括它是在与智能体协作的词汇。不过……

**Lex Fridman** `[01:32:35]`: I still think it should be called programming at this point.

> **译**：Lex Fridman：我还是觉得这时候应该叫它编程。

**DHH** `[01:32:36]`: &#8230; All right, let&#8217;s just call it programming. Programming with agents requires a different tool set. It really does. And the main change here is that you&#8217;re going from single thread programming in your head to parallel processing. When I was writing code, chiseling it by hand in TextMate or even Neovim not that long ago, I would just focus on one problem at the time, and I would methodically work my way through it, and that was actually the portal to flow. The portal to flow was deep immersion into a single problem, see it through to the end.

> **译**：DHH：……好吧，那就直接叫它编程吧。伴随智能体的编程需要一套不同的工具集。确实如此。这里的核心变化在于，你的大脑正在从单线程编程转向并行处理。不久前，当我还在写代码、在 TextMate 甚至 Neovim 中一刀一斧精雕细琢时，我一次只会专注于一个问题，然后有条不紊地推进，而这实际上正是进入心流状态的入口。进入心流的入口就是深度沉浸于单一问题，并将其贯彻到底。

**DHH** `[01:33:15]`: That&#8217;s not how it works with agents, in part because the agents are at once both too fast and too slow. They don&#8217;t give you an immediate reply on something that you asked them to do that&#8217;s the same as typing on a keyboard. So you have to let the agent cook- &#8230; for a bit, and therefore you realize, well, if I just sit around waiting for them, first of all, that doesn&#8217;t feel productive. Even if the agent, just one of them, can be highly productive, it does not feel productive. It does not feel good. It feels actually like you&#8217;re a little bit useless.

> **译**：DHH：但与智能体协作可不是这样的，部分原因在于智能体既太快又太慢。对于你要求它们做的事情，它们不会像在键盘上打字那样给你即时回复。所以你得让智能体“烹饪”一会儿——因此你会意识到，好吧，如果我就坐在那儿等它们，首先，这感觉一点也不高效。哪怕智能体（哪怕只是其中一个）效率很高，但这种等待的感觉并不好。它感觉很糟糕，甚至让你觉得自己有点无用。

**DHH** `[01:33:50]`: And maybe I had a moment when the first agentic moment was there and we, I was running mostly one agent at a time where I felt like, &#8220;I don&#8217;t know about this.&#8221; But you can solve a lot of hard problems by simply throwing more resources at it. This is the whole scaling law of AI itself, right? That if you parallelize these things and you&#8217;re not running one agent, but you&#8217;re running a handful, you can feel like you&#8217;re in a flow state because you&#8217;re constantly doing programming work in the sense that you&#8217;re making decisions, and you&#8217;re helping either unblock an agent because it has a question about which direction to take, or you&#8217;re ready for a new task. And to do that, you need a different setup.

> **译**：DHH：也许当我刚经历第一个智能体时代、大部分时间只运行一个智能体时，我曾有过这样的时刻，当时我觉得：“这靠谱吗？”但只要简单地投入更多资源，你就能解决许多难题。这就是 AI 自身的整体规模定律，对吧？如果你将这些东西并行化，运行的不是一个智能体，而是好几个，你就会感觉自己正处于心流状态，因为你一直在从事编程工作——这意味着你一直在做决策，并且要么是在帮一个智能体解除阻塞（因为它对接下来该走哪个方向有疑问），要么是正准备迎接一个新任务。为了做到这一点，你需要一套不同的配置。

**DHH** `[01:34:35]`: I started first doing it in tmux and just having separate panes and having separate splits. Basically a terminal with tabs is a good way to think about it. You open a bunch of tabs. I think most humans know exactly how that works. They don&#8217;t work in just one tab.

> **译**：DHH：我最开始是用 tmux 来做这件事的，开着独立的窗格和分屏。基本上，用带标签页的终端来理解是个不错的方法。你打开一堆标签页。我想大多数人都很清楚那是怎么运作的。他们工作时绝不会只开一个标签页。

**Lex Fridman** `[01:34:50]`: So still sticking to the terminal, CLI.

> **译**：Lex Fridman：所以还是坚守终端，也就是 CLI。

**DHH** `[01:34:53]`: Absolutely.

> **译**：DHH：绝对的。

**Lex Fridman** `[01:34:53]`: So you&#8217;re not using Claude Code app or the-

> **译**：Lex Fridman：所以你没有用 Claude Code 应用或者……

**DHH** `[01:34:56]`: No.

**Lex Fridman** `[01:34:56]`: &#8230; Codex app or the-

> **译**：Lex Fridman：……Codex 应用或者……

**DHH** `[01:34:57]`: I love the fact that this agent revolution was kicked off in the terminal because I was already a huge fan of TUI&#8217;s, terminal user interfaces, and the terminal in general. That feels like a really nice place to be. It&#8217;s a beautiful place to be. The modern terminal is just a good-looking place to work. So I like that. And then this fact of having multiple agents, especially once it&#8217;s not just multiple agents running on your own machine, but you start running multiple machines. Now tmux alone is not enough to keep track of it, and that&#8217;s why as of late I&#8217;ve switched to this thing called Herdr.

> **译**：DHH：我特别喜欢这场智能体革命是从终端打响的，因为我本来就是 TUI（终端用户界面）以及整个终端的超级粉丝。那感觉是个非常棒的地方。那是一个绝佳的去处。现代终端就是一个颜值极高、工作体验很好的地方。所以我很喜欢这点。而且，拥有多个智能体这一现实——尤其是当它不仅限于在你自己的机器上运行多个智能体，而是你开始在多台机器上运行——仅仅靠 tmux 已经不足以追踪这一切了，这就是为什么我最近换成了这个叫 Herdr 的工具。

**DHH** `[01:35:40]`: And Herdr is essentially tmux plus agent notifications. So whenever your agent is done and needs something for you, it goes ding, a little bell telling you it&#8217;s ready for its human&#8230; Is it master or servant? I&#8217;m not quite sure always. But it is ready for a decision, and it also keeps track of whether it is working mode or not. So I have this Herdr set up. I have multiple Herdr setups actually running on individual machines. I went on this crazy phase just about a month ago realizing that doing this work on a single machine is not fast enough. It&#8217;s like I&#8217;ve discovered multi-core programming, but I only have two cores. I&#8217;m like, &#8220;What if I had 16 cores? What if I had 32 cores? What if I had 64 cores?&#8221; So I instantly went out and I bought these amazing KVMs called GL.iNet Comets.

> **译**：DHH：Herdr 本质上就是 tmux 加上智能体通知。因此，每当你的智能体完成工作并需要你采取行动时，它就会“叮”地响一声，发出一个小铃声，告诉你它已经准备好服务人类了……这是主人还是仆人？我其实也不是很确定。但它确实准备好等待你的决策了，并且它还能追踪当前是否处于工作模式。所以我配置了这套 Herdr。事实上，我在多台独立的机器上都运行着 Herdr 设置。就在大约一个月前，我经历了一个疯狂的阶段，我意识到在单台机器上做这件事情速度还不够快。这就好比我发现了多核编程，但我手里只有两个核心。我就想：“要是我有 16 个核心会怎样？要是我有 32 个核心会怎样？要是我有 64 个核心会怎样？”所以我立刻出门买了几款极其惊艳的 KVM 切换器，叫做 GL.iNet Comets。

**DHH** `[01:36:35]`: And what they do is it&#8217;s this little box. You plug in HDMI, you plug in USB and connect it to the computer. It&#8217;s like a KVM. So a KVM is a remote way of controlling a computer, but what&#8217;s special about this is just how easy it was. You connect this thing in, you go to a webpage, log in once, set one password. Now this thing can hop on your tailnet. This has been the other revolution of the last year for me, is discovering these WireGuard networks. Tailscale is essentially turning all the computers you have into a local network wherever you are. Like right now on my phone, I have direct access to all the computers in my Malibu office. I also have access to all my computers in my Copenhagen office.

> **译**：它们的作用其实就像是个小盒子。你插上 HDMI，插上 USB，然后连接到电脑。它有点像 KVM。KVM 是远程控制电脑的一种方式，但这东西的特别之处在于它极其简单。你把这玩意儿连上，访问一个网页，登录一次，设置一个密码。现在，这个设备就能加入你的 tailnet。过去这一年，对我来说的另一个革命性发现就是这些 WireGuard 网络。Tailscale 基本上能把你拥有的所有电脑无论身处何地都变成一个局域网。就像现在我在手机上，就能直接访问我马里布办公室的所有电脑。我也能访问我哥本哈根办公室的所有电脑。

**DHH** `[01:37:26]`: And I can treat them as though I sat right next to them without having to punch holes in a firewall or set up complicated VPNs. And what this does is it just decreases the friction it takes to get new compute online. So as soon as I discovered this, I looked at my closet, and I realized I had a bunch of mini PCs from prior experiments, and I just said, &#8220;What if I just connected all of them?&#8221;

> **译**：而且我可以像坐在它们旁边一样去操作它们，而无需在防火墙上打洞或设置复杂的 VPN。这样做的好处是，降低了将新的计算资源投入线上所需的摩擦力。所以一发现这一点，我看了看我的衣柜，意识到我有一堆以前做实验留下来的迷你主机，然后我心想：“如果我把它们全连起来会怎么样？”

**Lex Fridman** `[01:37:50]`: Oh, wow.

> **译**：噢，哇。

**DHH** `[01:37:51]`: And I just connected four of the computers-

> **译**：然后我把其中四台电脑——

**Lex Fridman** `[01:37:53]`: Nice.

> **译**：太棒了。

**DHH** `[01:37:53]`: &#8230; in a closet. They all had their little Comet, and suddenly I could run agents on more computers at the same time, and I could control them all with Herdr. And it did get to a point where I maxed out my own processing power.

> **译**：……连在了衣柜里。它们都有各自的小 Comet，突然之间，我就能同时在更多电脑上运行代理，并且还能用 Herdr 统一控制它们。最后甚至达到了我耗尽自身处理能力极限的程度。

**Lex Fridman** `[01:38:08]`: Right.

> **译**：对。

**DHH** `[01:38:09]`: That I think at about&#8230; What do we want to put it? About four to five machines running, I don&#8217;t know, three agents. I have about 16 threads. That&#8217;s what I can run. And the faster the agents run, of course, the fewer threads I can run, but at the current pace, I can run about 16 threads- &#8230; at full acceleration. And that&#8217;s part of why I&#8217;ve gone from just being excited about the agent moment to being delirious. Because I think as you say, some of it is a little assaulting. Again, we&#8217;re on—we&#8217;re on a dial-up bandwidth-wise with our computer. I mean, it&#8217;s actually hilarious. So you think of I&#8217;m sitting here a year ago, right? I&#8217;m chiseling my code. I&#8217;m writing my lines.

> **译**：我想大概是……怎么说呢？大概四到五台机器在运行，我不知道，大约三个代理。我有大约 16 个线程。这就是我能跑的极限。当然，代理运行得越快，我能跑的线程就越少，但以目前的节奏，在全功率加速下，我可以跑大约 16 个线程。这也是为什么我对代理时代的兴奋已经发展到狂热状态的部分原因。因为正如你所说，其中某些部分确实有点让人应接不暇。再说一次，我们在带宽方面对电脑来说简直就像在用拨号上网。我是说，这其实挺搞笑的。你想想，一年前我坐在那里，对吧？我还在手雕代码。我在一行行地写着。

**DHH** `[01:38:55]`: And over the course of, like, an hour, I will have written one beautiful controller, one beautiful model. Like, that&#8217;s one file. And I&#8217;ve really worked on it, right? So maybe there&#8217;s 60 lines left. So maybe my bandwidth at this moment is, like, 30 lines an hour. I think that&#8217;s even high. Maybe it&#8217;s 20 lines an hour. Now I&#8217;m running 16 threads. I&#8217;m producing at some times hundreds of lines an hour or hundreds of lines of code per hour. Now, let me pause myself there for a hot moment. I hate that metric, right?

> **译**：在大约一个小时的时间里，我会写出一个优美的控制器，一个优美的模型。也就是一个文件。我真的在上面花了很多心思，对吧？所以可能还剩 60 行。因此，此时我的带宽大概是每小时 30 行代码。我觉得这甚至算高的了。也许是每小时 20 行。现在我跑着 16 个线程。我有时每小时能产出几百行代码，或者说每小时产出几百行。现在，让我在这里稍微暂停一下。我讨厌这个指标，对吧？

**DHH** `[01:39:28]`: Like, lines of code is a stupid metric in general to measure these things, and I think it&#8217;s right from some in the programming community to ridicule the AI psychosis when everyone talks about the number of lines of code they&#8217;re writing, and then you ask them, &#8220;What did you build?&#8221; And then they&#8217;re like, &#8220;Well, I&#8230;&#8221; And then no good answer comes out, right?

> **译**：就像，代码行数总的来说是个用来衡量这些东西的蠢指标，我觉得编程社区里有些人嘲笑那些整天谈论自己写了多少行代码、然后你问他们“你到底造了啥？”他们却支支吾吾答不上好结果的 AI 狂热症，是有道理的，对吧？

**Lex Fridman** `[01:39:47]`: It&#8217;s just a nice shorthand to-

> **译**：这只是一个不错的简写，用来——

**DHH** `[01:39:49]`: It is a nice shorthand. It is a representation or encapsulation of how much output that&#8217;s coming out. Now, whether the output is good or bad-

> **译**：它确实是个不错的简写。它是产出多少成果的一种表征或封装。至于产出的代码是好是坏——

**DHH** `[01:39:57]`: &#8230; is not a referendum on that. But I was producing and producing so much more now, right? And therefore I&#8217;m able to keep all these threads going. So that&#8217;s the setup. It&#8217;s still Neovim, but at this point, I&#8217;m not writing a lot of code, so I&#8217;m using Neovim as a project browser and then as a way to kick off lazygit to see the change log for what&#8217;s there. And even that, I&#8217;d say if GitHub was a little faster at showing you your pull request, the web is probably actually a nicer place to do that. I don&#8217;t know. There&#8217;s also this other tool I&#8217;ve been playing with a bit called Hunk, which just produces diffs in a really nice way. So you could look at that too.

> **译**：……并不以此为依据。但我现在产出的东西实在太多太多了，对吧？因此我能够维持所有这些线程运转。这就是目前的配置。它依然是 Neovim，但在现阶段，我不怎么写代码了，所以我把 Neovim 当作项目浏览器，然后用它来启动 lazygit，查看现有的更改日志。即便如此，我也得说，如果 GitHub 在显示 Pull Request 方面能再快一点的话，网页端可能其实是个更好的地方来做这事。我不知道。还有另一个我一直在把玩的工具叫 Hunk，它能以一种非常棒的方式生成 diff。所以你也可以看看那个。

**DHH** `[01:40:37]`: But I find that when I look at Hunk, I only see the change set, and when I&#8217;m reviewing output from an agent, I often want to see the surrounding context. Oh, yeah, so it changed this file, but actually, what do we have in this other file that wasn&#8217;t touched but maybe should&#8217;ve been touched? So that&#8217;s why I still like Neovim as a way of doing it. But it&#8217;s all happening, by the way, of course, in Omarchy. So it&#8217;s all happening on Linux. And this was the other major breakthrough with agents. Agents love the Unix philosophy. It loves individual tools that it can invoke through the command line, and there is no operating system on Earth of the majors, I&#8217;m counting three here, Mac, Windows, Linux, that works as well with that mechanism as Linux.

> **译**：但我发现当我查看 Hunk 时，我只能看到变更集，而当我审查代理的输出时，我经常想看到周边的上下文。噢，对了，所以它修改了这个文件，但实际上，我们在这另一个没有被触及、但也许应该被触及的文件里有什么？这就是为什么我依然喜欢用 Neovim 来做这件事。不过顺便说一句，这一切当然都发生在 Omarchy 上。所以这一切都发生在 Linux 上。这是代理带来的另一个重大突破。代理热爱 Unix 哲学。它喜欢可以通过命令行调用的独立工具，而在地球上主流的操作系统中（我这里算三个：Mac、Windows、Linux），没有任何一个系统能像 Linux 那样完美契合这种机制。

**DHH** `[01:41:25]`: Everything in Linux is either a config file or a CLI tool. Now, that was its main drawback five minutes ago. This was the reason people didn&#8217;t like Linux. It&#8217;s like it&#8217;s all config files and CLI tools.

> **译**：Linux 中的一切要么是配置文件，要么是 CLI 工具。然而五分钟前，这还是它最大的缺点。这就是人们不喜欢 Linux 的原因。就像它全都是配置文件和 CLI 工具。

**DHH** `[01:41:39]`: What great irony that the universe has played it upon us that now the drawbacks of Linux five minutes ago are now its major selling points. This was one of the things&#8230; I thought I was stuck for a weekend with a Mac four months ago. I thought I had a computer at the place I was going that was a Linux machine, so I didn&#8217;t bring my laptop, and I found out when I arrived I only had a Mac Mini. So I was gonna make the best of a bad situation here and set up my Mac in some of the ways I&#8217;ve been thinking about with Linux. And you can actually do a lot now. Homebrew has gotten really quite good. Homebrew is the missing package manager for the Mac, and no one has done more to move the Mac forward in terms of ease of setup.

> **译**：宇宙跟我们开了一个多么巨大的玩笑，曾经 Linux 在五分钟前的缺点，现在竟然成了它最大的卖点。这是其中一件事……四个月前，我以为我带着一台 Mac 要在一个地方被困一个周末。我以为我去的那里有现成的 Linux 机器，所以我没带笔记本，结果到了之后我发现那里只有一台 Mac Mini。所以我打算在这里化劣势为优势，按照我一直以来对 Linux 的一些设想来设置我的 Mac。现在你其实可以做很多事了。Homebrew 已经变得相当不错了。Homebrew 是 Mac 上缺失的包管理器，在设置的便捷性方面，没有人比它为 Mac 的进步做出过更多贡献。

**DHH** `[01:42:31]`: But still something as simple as Raycast, I don&#8217;t know if you&#8217;ve used that. That&#8217;s the- There&#8217;s no config file that you can just access. You have to go into the GUI, export a file, then take that file, I don&#8217;t know, in your freaking backpack on a USB key. And then you can import it somewhere else. You cannot automate the entire setup of your machine. You can&#8217;t automate at all the configuration of Mac&#8217;s default key bindings. That has to be a manual process where you&#8217;re clicking with a mouse like a caveman to set up your machine.

> **译**：但即使是像 Raycast 这样简单的事情，我不知道你用过没有。那是——根本没有你可以直接访问的配置文件。你必须进入图形界面，导出一个文件，然后把那个文件，我不知道，放在你该死的双肩包里的 U 盘里。然后你才能把它导入到别的地方。你根本无法自动化配置你的整台机器。你完全无法自动化配置 Mac 的默认按键绑定。那必须是一个手动过程，你得像个山顶洞人一样用鼠标点来点去来设置你的机器。

**Lex Fridman** `[01:43:05]`: I mean, there&#8217;s ways around it.

> **译**：我的意思是，总有办法绕过去的。

**DHH** `[01:43:07]`: Not good ones. I looked. I tried hard.

> **译**：没有好办法。我找过。我很努力地尝试过。

**Lex Fridman** `[01:43:10]`: So here&#8217;s my—been my journey. Obviously I&#8217;m a Linux person, but because of Adobe Premiere, Adobe products, I&#8217;m also a Windows person, so oftentimes I would use WSL, Windows Subsystem for Linux.

> **译**：所以这是我的经历。显然我是个 Linux 拥趸，但因为 Adobe Premiere、Adobe 产品，我也算是个 Windows 用户，所以很多时候我会使用 WSL，即 Windows Subsystem for Linux。

**DHH** `[01:43:23]`: Yes.

**Lex Fridman** `[01:43:23]`: So Linux inside Windows, which is&#8230; in the agentic era is not a good kind of Linux, &#8217;cause it&#8217;s just-

> **译**：所以 Windows 里面的 Linux，这在……在代理时代并不是一种好的 Linux，因为它只是——

**DHH** `[01:43:28]`: It&#8217;s a sandbox.

> **译**：它是一个沙盒。

**Lex Fridman** `[01:43:29]`: &#8230; it&#8217;s a sandbox, and you want the Linux to be unleashed to be able to do everything.

> **译**：……它是一个沙盒，而你希望 Linux 被彻底释放出来，能够做任何事情。

**DHH** `[01:43:33]`: Correct.

**Lex Fridman** `[01:43:34]`: And so I have now woken up to things like GrayCat, and have w- you know, I&#8217;m a keyboard person. Where&#8217;s the config file? What, can I basically do everything where an agent can, can set everything up for me and save the configuration so I can replicate it across systems and everything&#8217;s automated? And so I had to ask a lot of those questions, and a lot of them are missing.

> **译**：所以我现在开始惊觉像 GrayCat 这样的东西存在，而且我有——你知道的，我是个极度依赖键盘的人。配置文件在哪里？基本上，能不能让我用代理（agent）来帮我搞定所有设置并保存配置，这样我就可以在不同系统间复制，而且一切都是自动化的？所以我不得不问很多类似的问题，而很多功能目前都还缺失。

**DHH** `[01:43:56]`: They don&#8217;t have good answers.

> **译**：他们没有给出很好的答案。

**Lex Fridman** `[01:43:57]`: But oftentimes you could actually just build the app yourself.

> **译**：但通常你完全可以自己把这个应用构建出来。

**DHH** `[01:44:01]`: But there are hacks.

> **译**：不过这里面有些野路子。

**Lex Fridman** `[01:44:02]`: Yeah, they&#8217;re hacks.

> **译**：对，就是些野路子。

**DHH** `[01:44:03]`: There are hacks.

> **译**：都是些野路子。

**Lex Fridman** `[01:44:03]`: They&#8217;re hacks.

> **译**：野路子。

**DHH** `[01:44:03]`: You don&#8217;t have to live like this, Lex. There&#8217;s a better&#8230; Actually, this is a great moment.

> **译**：你没必要过这种日子，Lex。其实有更好的…… 实际上，这是一个极好的时机。

**Lex Fridman** `[01:44:08]`: Until you have a video editor.

> **译**：除非你有个视频剪辑师。

## Obsessing about speed

**DHH** `[01:44:11]`: So this is a good moment.

> **译**：所以这是一个好时机。

**Lex Fridman** `[01:44:12]`: Yep.

> **译**：没错。

**DHH** `[01:44:13]`: I heard it was your birthday.

> **译**：我听说今天是你的生日。

**Lex Fridman** `[01:44:16]`: Yeah.

> **译**：是的。

**DHH** `[01:44:16]`: So I brought a little gift.

> **译**：所以我带了一点小礼物。

**Lex Fridman** `[01:44:18]`: No.

> **译**：别吧。

**DHH** `[01:44:19]`: We are going to get you onto the agentic operating system whether you like it or not.

> **译**：不管你愿不愿意，我们今天都要把你拉进这个智能代理操作系统。

**Lex Fridman** `[01:44:23]`: This is awesome.

> **译**：这太棒了。

**DHH** `[01:44:24]`: And I asked- &#8230; my friends at Dell whether maybe they had a machine that I could get you for your birthday.

> **译**：我问了戴尔（Dell）的朋友们，看他们能不能弄一台电脑让我送你当作生日礼物。

**Lex Fridman** `[01:44:33]`: Oh, no.

> **译**：哦，不。

**DHH** `[01:44:33]`: So here&#8217;s the machine I use- &#8230; which is- &#8230; well, the same one I use, but it&#8217;s now yours. It&#8217;s a-

> **译**：这就是我用的那台机器——嗯，准确说是跟我用的一样，但现在它是你的了。这是一台——

**Lex Fridman** `[01:44:40]`: No

> **译**：不。

**DHH** `[01:44:40]`: &#8230; Dell XPS 14- &#8230; already set up with Omarchy 4-

> **译**：戴尔 XPS 14，上面已经装好了 Omarchy——

**Lex Fridman** `[01:44:45]`: Oh, wow

> **译**：哦，哇。

**DHH** `[01:44:45]`: &#8230; ready to be configured for you. And once you realize that all your&#8230; By the way, we should almost time this. You can be up and running. You have to answer, like, five questions in about one minute. You could literally do it live if you wanted to.

> **译**：随时准备为你配置。一旦你意识到你所有的…… 顺便说一句，我们几乎可以掐秒钟。你很快就能上手。你只需要回答大概五个问题，花一分钟左右。如果你想的话，甚至可以直接现场操作。

**Lex Fridman** `[01:45:00]`: Oh, Omarchy, beautiful, modern opinion Linux by DHH. Yeah, let&#8217;s do it.

> **译**：哦，Omarchy，由 DHH 打造的精美、现代且极具个性的 Linux 发行版。来吧，我们搞起来。

**DHH** `[01:45:04]`: Yeah, fill it out while I talk. So-

> **译**：行，我说话的时候你填一下。所以——

**Lex Fridman** `[01:45:07]`: Cool

> **译**：酷。

**DHH** `[01:45:07]`: &#8230; exactly what you realized, that pain on the Mac was the exposure I got for about a weekend, and I tried really hard, and I found some decent workarounds, the main one being that Homebrew now has tabs for GUI apps. Because it&#8217;s hilarious to think upon the recent past where people would go to websites, like, &#8220;I need Zoom.&#8221; They would enter zoom.com, find the download link, download a DMG- &#8230; double-click on that, see a weird manual interaction telling them to drag an icon from one place of the screen to the other, and that was how you installed apps. And you&#8217;d just do that over and over again until you had all the apps that you wanted, and if you were setting up a new machine and you had, like, 12 apps, you&#8217;d go to 12 different websites to download them like a total caveman.

> **译**：正如你所意识到的，我在 Mac 上感到的痛苦，是我在大概一个周末的体验中暴露出来的。我当时真的很努力地去尝试，也找到了一些还算凑合的权宜之计，其中最主要的一个就是 Homebrew 现在有了图形界面（GUI）应用的标签页。因为回想过去，人们还得去各种网站，比如“我需要 Zoom”，然后访问 zoom.com，找到下载链接，下载一个 DMG 文件，双击它，看到一个诡异的手动交互提示，让你把图标从屏幕的一个地方拖到另一个地方，这就是你安装应用的方式。你得一遍又一遍地重复这个过程，直到装完所有需要的应用。如果你要配置一台新机器，手头有大约 12 个应用，你就得像个彻头彻尾的原始人一样，跑去 12 个不同的网站下载它们。

**DHH** `[01:46:01]`: Homebrew has solved a lot of that, but it has not solved all of it, and has solved nothing in terms of the-

> **译**：Homebrew 解决了很多这方面的问题，但并没有完全解决，而且在——

**Lex Fridman** `[01:46:08]`: Sorry to interrupt, but look how fast this is going.

> **译**：抱歉打断一下，不过你看这进度多快。

**DHH** `[01:46:11]`: Oh, it&#8217;s gonna be done in about 40 seconds. And then you&#8217;re gonna be inside of Omarchy.

> **译**：哦，大概 40 秒钟就能搞定。然后你就会进入 Omarchy 的世界了。

**Lex Fridman** `[01:46:17]`: Super is the Windows or Command key on your keyboard. So which one is the Super key?

> **译**：Super 键就是你键盘上的 Windows 键或 Command 键。那么哪个是 Super 键呢？

**DHH** `[01:46:21]`: Yep, that&#8217;s the Windows key. Oh, actually, no, no, you have a special edition.

> **译**：对，那就是 Windows 键。哦，其实，不对，不对，你拿的是特别定制版。

**Lex Fridman** `[01:46:25]`: Yeah.

> **译**：对。

**DHH** `[01:46:25]`: There are only about six of these computers in the world.

> **译**：世界上这种电脑大概只有六台左右。

**Lex Fridman** `[01:46:27]`: Oh, there&#8217;s a Super key.

> **译**：Lex Fridman：噢，这里有个 Super 键。

**DHH** `[01:46:29]`: It says Super, and look at where the Copilot key is on the other end of the keyboard. That&#8217;s the Omarchy logo.

> **译**：DHH：上面写着 Super，你看键盘另一头的那个 Copilot 键。那是 Omarchy 的标志。

**Lex Fridman** `[01:46:35]`: Nice. Okay, cool.

> **译**：Lex Fridman：不错。好吧，挺酷的。

**DHH** `[01:46:36]`: This was Spencer Bull at Dell, who I&#8217;ve been working with on a lot of this stuff. They&#8217;ve been incredible.

> **译**：DHH：这是戴尔的 Spencer Bull，我和他一起合作了很多这类东西。他们太不可思议了。

**Lex Fridman** `[01:46:42]`: They, for a moment, let go of the XPS brand.

> **译**：Lex Fridman：他们有一会儿放弃了 XPS 品牌。

**DHH** `[01:46:46]`: Yes, they did, last year.

> **译**：DHH：对，他们去年确实放弃了。

**Lex Fridman** `[01:46:48]`: And I was like, &#8220;This is dumb. This is&#8230; XPS is awesome.&#8221;

> **译**：Lex Fridman：当时我觉得：“这太蠢了。这……XPS 多棒啊。”

**DHH** `[01:46:51]`: It was not just dumb that it got rid of the XPS branding. They also got rid of the Escape key and put in capacitive touch buttons at the top. The mistake that Apple realized like three years ago was terrible, and everyone hated them for them. But now they have an incredible team, and this was actually my first Dell laptop for myself.

> **译**：DHH：不仅放弃 XPS 品牌这事很蠢，他们还取消了 Esc 键，在顶部改成了电容式触控按键。这是苹果在大约三年前意识到非常糟糕、每个人都恨之入骨的错误。但现在他们有一支极棒的团队，这其实是我给自己买的第一台戴尔笔记本电脑。

**DHH** `[01:47:12]`: Because I&#8217;ve been using Dell on our servers. Dell was what powered our cloud exit. We&#8217;ve been running Dell since the mid-2000s, I think. But I never ran their laptops, because compared to a MacBook, they just weren&#8217;t up to the task for me. The XPS&#8217; from 2016, or from 2026, with those Intel Panther Lake chips, are the first Dells that I would personally actually use. And it&#8217;s funny because when I got mad at Apple originally, I thought, like, &#8220;Do you know what? I should just get a Dell,&#8221; because we already used them and whatever, and I got a Dell, and I was like, &#8220;Man, I can&#8217;t do it. I can&#8217;t do it. It&#8217;s not good enough.&#8221; And then lo and behold, this year they just fixed everything. They fixed the battery life. They fixed the performance.

> **译**：DHH：因为我们的服务器一直都在用戴尔。我们的云端撤离就是靠戴尔支撑的。我想，我们从 2000 年代中期就开始运行戴尔了。但我从不用他们的笔记本电脑，因为跟 MacBook 比起来，对我来说它们实在不够胜任。2016 年或是 2026 年的 XPS，搭载了那些英特尔潘瑟湖（Panther Lake）芯片，是我个人真正会去使用的第一代戴尔电脑。说来搞笑，当初我对苹果生气时，我想过：“你知道吗？我应该直接买台戴尔，”因为我们本来就在用它们的设备什么的。于是我买了一台戴尔，心想：“天呐，我用不了。我真的用不了。它还不够好。”然后没想到，今年他们把所有问题都解决了。他们修复了电池续航。他们修复了性能。

**DHH** `[01:47:59]`: They fixed the compatibility. They fixed the weight. They fixed the screen. That&#8217;s a tandem OLED screen-

> **译**：DHH：他们修复了兼容性。他们修复了重量。他们修复了屏幕。那是一块串联 OLED（tandem OLED）屏幕——

**Lex Fridman** `[01:48:05]`: Yeah, that&#8217;s incredible.

> **译**：Lex Fridman：对，那太不可思议了。

**DHH** `[01:48:05]`: &#8230; which means it&#8217;s actually better tech than what you&#8217;ll get in a freaking MacBook. It&#8217;s lighter than a MacBook, and the chip is finally competitive because Intel spent a good five years developing the 18A process node. It took a long time, but now it&#8217;s here, and it&#8217;s freaking incredible. We finally have competition to Apple M chips- &#8230; that can go as long as on battery and can have competitive performance.

> **译**：DHH：——这意味着它的技术实际上比你在那台破 MacBook 上能买到的还要好。它比 MacBook 更轻，而且这款芯片终于具备了竞争力，因为英特尔花了整整五年时间开发 18A 工艺节点。这花了很长时间，但现在它终于来了，而且太不可思议了。我们终于有了能够对标苹果 M 系列芯片的竞争对手——它们的电池续航能一样持久，并且拥有极具竞争力的性能。

**Lex Fridman** `[01:48:34]`: And there&#8217;s a beautiful default theme to this thing, and then what is it? Super Space opens up.

> **译**：Lex Fridman：这东西有一个非常漂亮默认主题，然后呢？Super Space 会打开。

**DHH** `[01:48:39]`: Actually, you can just push the Omarchy key. It opens up the menu. So now you control everything from there.

> **译**：DHH：其实，你只需要按一下 Omarchy 键。它就会打开菜单。所以现在你可以从那里控制一切。

**Lex Fridman** `[01:48:44]`: Oh, same thing as the Super. Okay. Cool.

> **译**：Lex Fridman：哦，和 Super 键一样。好吧。挺酷。

**DHH** `[01:48:45]`: Same thing as Super Space. So this has been a huge change for me, that we finally have Linux machines that you don&#8217;t have to make excuses for. Because I don&#8217;t mind making excuses because excuses are really just another word for trade-offs. I love that Framework 13 I think I talked about last time. I still like them. They still make good computers. But I think for a lot of people, they didn&#8217;t want a DIY experience. They wanted something that just out of the box felt like it was on par in build quality and whatever with Macs, and now we finally have it. So happy birthday.

> **译**：DHH：和 Super Space 一样。所以这对我来说是一个巨大的改变，我们终于迎来了不需要找借口的 Linux 机器。因为我不介意找借口，因为借口其实就是妥协的另一个说法。我挺喜欢我上次好像提到过的那个 Framework 13。我依然喜欢它们。它们依然制造优秀的电脑。但我觉得对许多人来说，他们不想要 DIY 体验。他们想要开箱即用、在做工等方面感觉与 Mac 不相上下的东西，而现在我们终于有了。所以，祝它生日快乐。

**Lex Fridman** `[01:49:27]`: Thank you so much. An Omarchy Dell laptop from DHH is the best birthday present. This is awesome.

> **译**：Lex Fridman：非常感谢。DHH 送的一台 Omarchy 戴尔笔记本电脑是最好的生日礼物。这太棒了。

**DHH** `[01:49:34]`: Check the screensaver, by the way.

> **译**：DHH：顺便看看屏保。

**Lex Fridman** `[01:49:36]`: Yeah, it&#8217;s kind of amazing. I&#8217;m seeing it.

> **译**：Lex Fridman：对，真是太惊艳了。我正在看。

**DHH** `[01:49:38]`: On that tandem OLED screen-

> **译**：DHH：在那块串联 OLED 屏幕上——

**Lex Fridman** `[01:49:41]`: It&#8217;s gorgeous.

> **译**：Lex Fridman：太美了。

**DHH** `[01:49:41]`: &#8230; it is absolutely mind-bogglingly awesome.

> **译**：DHH：——简直酷到让人匪夷所思。

**Lex Fridman** `[01:49:46]`: Look at that. There&#8217;s like a retro look to the whole thing. It&#8217;s like Fiverr pop-

> **译**：Lex Fridman：你瞧那个。整个东西有一种复古的风格。就像 Fiverr pop——

**DHH** `[01:49:51]`: It&#8217;s like running a bulletin board system in- &#8230; the &#8217;90s, which is exactly what I did when I was 14 years old. So for me, it&#8217;s a complete throwback and an awesome aesthetic, combining this sense of modern rising culture in Unix with- &#8230; this throwback of the &#8217;90s.

> **译**：DHH：就像在 90 年代运行一个公告板系统（BBS），这正是我 14 岁时干的事。所以对我和说，这是一次彻头彻尾的致敬和极佳的审美，将 Unix 中现代崛起的情怀与 90 年代的复古风情结合在了一起。

**Lex Fridman** `[01:50:10]`: Yeah, like a retro look for an agent first OS. It&#8217;s crazy.

> **译**：Lex Fridman：对，就像是一个面向 Agent 优先（agent-first）操作系统的复古外观。太疯狂了。

**DHH** `[01:50:13]`: Which again, pairs&#8230; This was why I was so excited that- &#8230; all these agent harnesses arrived as TUI&#8217;s, arrived as CLIs- &#8230; has arrived as a terminal because suddenly, a whole new generation of both programmers and regular users discovered the glory of the terminal. The terminal was actually one of the most impressive and productive user interfaces we can have. Now, we&#8217;ve built user interfaces since then that were easier to learn. The mouse is a wonderful invention for letting someone who doesn&#8217;t know a lot about computers just click around and find things out, but the terminal is for people who want to learn their systems, who wanna learn the keyboard commands.

> **译**：DHH：这再次契合了……这就是为什么我那么兴奋，因为所有这些 Agent 运行框架（harness）都以 TUI（文本用户界面）的形式出现，以 CLI（命令行界面）的形式出现——作为终端出现，突然之间，新一代的程序员和普通用户都发现了终端的辉煌。终端实际上是我们能拥有的最令人印象深刻、最具生产力的用户界面之一。当然，自那以后我们构建了更易于学习的用户界面。鼠标是一项伟大的发明，可以让不太懂电脑的人四处点击、探索发现，但终端是留给那些想要深入了解系统、想要掌握键盘命令的人准备的。

**Lex Fridman** `[01:50:57]`: So you think the TUI is gonna stick around?

> **译**：Lex Fridman：所以你认为 TUI 会一直存在下去？

**DHH** `[01:51:00]`: 100%. Now, it&#8217;s not gonna be the only thing. Of course it&#8217;s not, because these labs now have trillion dollar valuations, so they need to be able to reach billions of people. And I don&#8217;t think we&#8217;re gonna teach billions of people the intricacies of the TUI. So we&#8217;re gonna have other tools, and we already have other tools, which is, by the way, one of the sweet things about Linux, the ChatGPT Codex tool.

> **译**：DHH：100% 会。当然，它不会是唯一的形式。它当然不会，因为这些 AI 实验室现在身价万亿，所以他们需要能够触达数十亿人。而且我不认为我们会去教数十亿人掌握 TUI 的繁复细节。所以我们会有其他工具，而且我们已经有了其他工具，顺便说一句，这也是 Linux 的妙处之一，比如 ChatGPT Codex 工具。

**Lex Fridman** `[01:51:22]`: Yeah, I saw that.

> **译**：Lex Fridman：对，我看到了。

**DHH** `[01:51:23]`: Literally within two hours of that announcement dropping, I had it wrapped up and ready to go in Omachi. Already now, if you go to&#8230; You can actually hit the Omachi key- &#8230; and then just write ChatGPT. It should pop up as, like, install.

> **译**：DHH：就在那个消息发布后不到两个小时内，我就把它打包好，准备在 Omarchy 中运行了。现在如果你去……你实际上可以按下 Omarchy 键——然后输入 ChatGPT。它应该会作为安装选项弹出来。

**Lex Fridman** `[01:51:38]`: Nice.

> **译**：Lex Fridman：不错。

**DHH** `[01:51:38]`: And then just hit return.

> **译**：DHH：然后直接按回车。

**Lex Fridman** `[01:51:41]`: Sudo password for Lex.

> **译**：Lex Fridman：Lex 的 Sudo 密码。

**DHH** `[01:51:42]`: Yeah, whatever you put in. And then it&#8217;s just gonna install it, and it&#8217;s gonna pop it up, and you have ChatGPT.

> **译**：DHH：对，随便你输入什么。然后它就会安装好，并弹出来，你就拥有 ChatGPT 了。

**Lex Fridman** `[01:51:47]`: Nice.

> **译**：Lex Fridman：太棒了。

**DHH** `[01:51:48]`: And that&#8217;s how a lot of the apps are, and all the agentic harnesses are built in that way. Tailscale, as I talked about, if you wanna hop on that, is that way. Dropbox. And the reason all these things are in there is because I use them. It&#8217;s because I built this system for me, and I thought, first and foremost, how do I build my dream computer just for me? And if I get my dream computer, I am assured there are other people who are gonna have the same dreams as I do.

> **译**：DHH：这就是许多应用以及所有代理式框架的构建方式。正如我之前所说，如果你想加入 Tailscale，它也是这样的；Dropbox 也是如此。所有这些东西之所以在里面，是因为我在使用它们。因为我是为自己构建了这个系统，我首先想到的是：如何只为我自己打造梦想中的电脑？只要我得到了梦想中的电脑，就必然有其他人也会怀有和我一样的梦想。

**Lex Fridman** `[01:52:13]`: Now, you&#8217;re obsessed about getting the installation to be under one minute, and a bunch of people asked you online why. So why? Why were you so obsessed to getting the installation to be less than 60 seconds?

> **译**：Lex Fridman：现在，你对把安装时间控制在一分钟以内有着一种执念，网上有很多网友问你为什么。所以，为什么呢？你为什么如此执着于将安装时间缩短到 60 秒以内？

**DHH** `[01:52:27]`: First, let me quote Michel Hashimoto, who created Ghostty terminal that&#8217;s awesome and also available on Omachi and was also the founder of HashiCorp, who had this great post on X not too long ago that had the killer line, &#8220;The pursuit of excellence deserves no explanation.&#8221; Wanting to make something as good and as fast and as beautiful as possible has no need for justification.

> **译**：DHH：首先，我想引用创建了极棒的 Ghostty 终端（它也支持 Omachi）并且曾是 HashiCorp 创始人的 Mitchell Hashimoto 最近在 X 上发的一条精彩推文，里面有一句杀手级的金句：“追求卓越无需解释。”想要把某样东西做得尽可能好、尽可能快、尽可能精美，根本不需要任何正当理由。

**DHH** `[01:52:58]`: We should want beautiful, fast systems that are a delight to use. Now, the funny thing with the install time is it didn&#8217;t actually start with a one-minute mission. I was being modest when it got going. I thought if I could set up my entire system in 15 minutes, it would already be such a dramatic improvement over what came before it that I would be perfectly happy. And it came off the fact that the benchmarking had been skewed so out of whack. You talked about the Commodore 64 being your first computer, right?

> **译**：DHH：我们应该渴望使用起来赏心悦目、快速且精美的系统。有趣的是，这个安装时间的初衷其实并不是从一分钟的目标开始的。一开始我其实很保守，心想如果我能在 15 分钟内设置好整个系统，就已经比以前的体验有了戏剧性的巨大提升，我就会非常满意了。这源于当时各项基准测试已经被扭曲得面目全非。你之前说过 Commodore 64 是你的第一台电脑，对吧？

**Lex Fridman** `[01:53:27]`: Mm-hmm.

> **译**：Lex Fridman：嗯对。

**DHH** `[01:53:28]`: When you unwrap that Commodore 64 and you hit the on button, in I think about less than one second, the basic interpreter was ready to accept your command. It was literally almost instant. There was virtually no boot time. Do you know how long it took me to set up a new Mac that I had bought for actually the one app that I still haven&#8217;t vibe coded my way into on Linux, which is Adobe Lightroom?

> **译**：DHH：当你拆开那个 Commodore 64 的包装并按下开机按钮时，我想在不到一秒钟的时间内，Basic 解释器就准备好接受你的指令了。那简直可以说是即时响应，几乎没有任何启动时间。你知道我为了装 Adobe Lightroom——这也是我至今还没能在 Linux 上通过“氛围编程（vibe coding）”替代的唯一一款应用——而买了一台新 Mac，设置它花了多长时间吗？

**DHH** `[01:53:53]`: Brand-new computer, out of the box. I set it up. There&#8217;s a software update. Before I was ready to install Adobe Lightroom that I had it fully up to date, it took 42 minutes. That&#8217;s grotesque. That&#8217;s absurd. That&#8217;s an insult to everyone who likes computers, that you get a new computer and before you can use it, you have to spend 42 minutes doing updates&#8230; on something that was already installed on it out of the box from the factory. That is just preposterous, and it&#8217;s crazy that that&#8217;s not even the worst thing. I also got a PC because all these Linux machines, they come as PCs, right?

> **译**：DHH：一台开箱即用的全新电脑。我开始设置它，然后有了一个软件更新。在我准备好安装 Adobe Lightroom 并将其完全更新到最新版本之前，竟然花了 42 分钟。这太离谱了，太荒谬了，这是对所有电脑爱好者的侮辱：你买了一台新电脑，在能使用它之前，居然得花 42 分钟去更新……而这东西从工厂出厂时本来就已经预装在上面了。这简直荒唐透顶，更疯狂的是，这还不是最糟糕的。我还买了一台 PC，因为所有这些 Linux 机器买来都是 PC，对吧？

**Lex Fridman** `[01:54:34]`: Right.

> **译**：Lex Fridman：没错。

**DHH** `[01:54:35]`: And they have Windows pre-installed. So I got one. This was just three weeks ago. Brand-new machine, Intel Panther Lake, the whole shebang. An hour and 35 minutes from unwrapping the thing until it&#8217;s ready to use. How long did you take before you think you were in Omarchy?

> **译**：DHH：它们预装了 Windows。所以我买了一台，就在短短三周前。全新机器，英特尔 Panther Lake 处理器，一应俱全。从拆箱到能正常使用，花了一个小时 35 分钟。你觉得你用 Omarchy 花了多久？

**Lex Fridman** `[01:54:53]`: I mean, it&#8217;s less than a minute for sure.

> **译**：Lex Fridman：我的意思是，绝对不到一分钟。

**DHH** `[01:54:55]`: A minute.

**Lex Fridman** `[01:54:56]`: Yeah.

> **译**：Lex Fridman：对。

**DHH** `[01:54:57]`: We can build computers like this. We have the technology. We&#8217;ve had the technology since like 1981 when the Commodore 64 first came out. The fact that we now have a computer that&#8217;s a trillion times faster and you have to spend 42 minutes or an hour and a half setting it up before it&#8217;s ready to use is so infuriating to me that it became a passion. And it&#8217;s funny, just while we were having a little break here, I was talking to Ryan Hughes, my co-conspirator here. We now have, we think, a line where we can create these special turbo images that are pre-made for specific computers because it relies on some knowledge of the hardware, like the Dell XPS. We&#8217;re gonna make a Dell XPS turbo image that can install in about 12 seconds. A full Linux system-

> **译**：DHH：我们完全可以打造这样的电脑。我们有这个技术，而且从 1981 年 Commodore 64 问世以来，我们就一直拥有这种技术。现在我们有了一台速度快万亿倍的电脑，但在它准备好使用之前，你居然还得花 42 分钟甚至一个半小时来设置，这让我感到无比愤怒，以至于它成了一种狂热的追求。有趣的是，就在刚才我们休息的间隙，我正在和我的联合创始人 Ryan Hughes 聊天。我们现在觉得，我们可以找到一条途径，针对特定电脑预先制作这些特殊的“极速镜像（turbo images）”，因为这依赖于对某些硬件的了解，比如戴尔 XPS。我们将制作一个戴尔 XPS 极速镜像，只需大约 12 秒即可安装完成——一个完整的 Linux 系统……

**Lex Fridman** `[01:55:43]`: Yeah

> **译**：Lex Fridman：对。

**DHH** `[01:55:43]`: &#8230; installed in about 12 seconds.

> **译**：DHH：……只需大约 12 秒就能安装好。

**Lex Fridman** `[01:55:44]`: That&#8217;s incredible.

> **译**：Lex Fridman：这太不可思议了。

**DHH** `[01:55:45]`: That obsession is what gives me this great satisfaction with using computers, that we do not accept things the way they are. And this is why this agent-accelerated reality that I now inhabit is so invigorating. Because I can look at these kinds of constraints and go, do you know what? I could have stopped when we were at five minutes. That would already have been fast enough. This was the argument on X, right? Why do you keep going? Five minutes is fast enough. Okay, maybe for you, but for me, 12 seconds is a lot more fun. And I always think, try to think these first principles. Okay, in that machine, actually hit the Omarchy key again, and then do speed. You&#8217;ll see a list come up, and one of them is, like, disk speed.

> **译**：DHH：正是这种执念让我在使用电脑时获得了巨大的满足感——我们不接受事物的现状。这也是为什么我如今身处的这个由代理（agent）加速的现实如此令人振奋。因为我可以审视这类限制，然后说：“你知道吗？当我们的安装时间缩短到五分钟时，我本可以停下来。那其实已经够快了。”这正是 X 上之前争论的焦点，对吧？为什么还要继续？五分钟已经够快了。好吧，也许对你来说是这样，但对我来说，12 秒要有趣得多。我总是试着从这些第一性原理出发。好了，在那台机器上，再次按下 Omarchy 键，然后输入 speed。你会看到一个列表弹出来，其中一项大概是磁盘速度。

**Lex Fridman** `[01:56:35]`: Speed test, network speed, disk speed.

> **译**：Lex Fridman：测速，网速，磁盘速度。

**DHH** `[01:56:37]`: Disk speed. Do that one, and then run it. So this is testing the performance of the built-in NVMe drive, and what are you getting?

> **译**：DHH：磁盘速度。选那一项，然后运行它。这测试的是内置 NVMe 硬盘的性能，你测出来的结果是多少？

**Lex Fridman** `[01:56:45]`: Seven GB a second.

> **译**：Lex Fridman：每秒 7 GB。

**DHH** `[01:56:47]`: So seven gigabytes a second. That&#8217;s how fast that drive is. Why can we not install a Linux distribution in one second? The Omarchy distribution is 5.8 gigabytes. If we can run at seven gig&#8230; Now, of course, you can&#8217;t actually do that because the USB key is a lot slower than that, but you should be able to maximize the underlying physics and protocols that we&#8217;re dealing with, and that&#8217;s your goal. We gotta get all the way back down to that.

> **译**：DHH：也就是每秒 7 GB。这就是那块硬盘的速度。为什么我们就不能在一秒钟内安装好一个 Linux 发行版呢？Omarchy 发行版的大小是 5.8 GB。如果我们能以 7 GB 的速度运行……当然，实际上你没法完全做到这一点，因为 USB 闪存盘的速度要慢得多，但你应该能够将我们所面对的底层物理特性和协议性能压榨到极致，这就是你的目标。我们必须把速度重新拉回那个极致水平。

**Lex Fridman** `[01:57:15]`: Yeah. I love that you&#8217;re doing a Linux distribution. &#8216;Cause I mean, you could be do&#8230; You could be building anything. But the fact that you&#8217;re building a Linux distribution means you&#8217;re rethinking about what a computer is, &#8217;cause a operating system is the fundamental, like, the foundation of how-

> **译**：Lex Fridman：是的。我很高兴你正在开发一个 Linux 发行版。因为这意味着你可以做……你可以构建任何东西。但你选择构建一个 Linux 发行版，意味着你在重新思考什么是电脑，因为操作系统是……是非常根本的基础，决定了你如何……

**DHH** `[01:57:32]`: Yes

**Lex Fridman** `[01:57:32]`: &#8230; you interact with a computer.

> **译**：Lex Fridman：……如何与电脑交互。

**DHH** `[01:57:33]`: Yes. And it&#8217;s been so stale.

> **译**：DHH：是的。而且它已经停滞太久了。

**Lex Fridman** `[01:57:34]`: Yeah, it has.

> **译**：Lex Fridman：确实如此。

**DHH** `[01:57:35]`: The macOS we have today is scarcely different from the macOS we had 10 years ago. In fact, it&#8217;s worse in many ways because Apple continues to chokehold the control on users. They don&#8217;t want them to install software that they haven&#8217;t already said good- &#8230; to go for. They don&#8217;t want users to reconfigure their hotkeys without doing it manually. They didn&#8217;t want to change the 500-millisecond animation switching workspaces. It is an infuriatingly locked-down computer. Now, to Apple&#8217;s credit, it&#8217;s a pretty good computer for being locked down, but I don&#8217;t want a locked-down computer. I wanna own my computer. Better yet, I wanna mutate my computer, and this is where the agentic age needs a new operating system.

> **译**：DHH：我们今天的 macOS 与十年前的 macOS 几乎没有什么区别。事实上，在很多方面它反而更倒退了，因为苹果继续死死扼制着对用户的控制权。他们不希望用户安装未经他们批准的软件。他们不希望用户在不手动操作的情况下重新配置热键。他们不愿意改变切换工作区时那 500 毫秒的动画延迟。这是一台令人恼火的锁死电脑。不过平心而论，作为一台封闭的电脑，它其实挺不错的，但我可不想要一台被锁死的电脑。我想完全掌控我的电脑。更好的是，我想随心所欲地变异我的电脑，而这正是代理时代亟需全新操作系统的原因。

**DHH** `[01:58:24]`: When you can vibe code whatever app comes to your mind, you should be able to vibe code your operating system. You should be able to change anything, how it looks, how it works, what panels are there, what are not there, and that requires Linux. As simple as that. There are no&#8230; None of the other two operating systems can deliver this.

> **译**：DHH：当你可以通过“氛围编程（vibe coding）”创造脑海中浮现的任何应用时，你也应该能够通过“氛围编程”来创造你的操作系统。你应该能够改变任何东西：它的外观、它的运作方式、显示哪些面板、不显示哪些面板，而这需要 Linux。就这么简单。没有……其他两个操作系统根本无法提供这一点。

**Lex Fridman** `[01:58:41]`: But can you speak to the, I think somebody asked you, like, &#8220;Who the hell are you to think you could do better than Ubuntu?&#8221; For example. Or like, &#8220;Why are you doing it when Ubuntu is already pretty good?&#8221; And your answer was, &#8220;I thought I could do better.&#8221; So can you speak to, this was on X, can you speak to, like, where the craziness comes from, thinking that you as one person or maybe with Ryan, you could start building something that&#8217;s going to be better than Ubuntu or Arch or any of this?

> **译**：Lex Fridman：但你能聊聊——我想有人曾问过你，比如：“你算什么东西，居然觉得自己能做得比 Ubuntu 更好？”或者像：“既然 Ubuntu 已经挺不错了，你为什么还要去搞这个？”而你的回答是：“我觉得我能做得更好。”所以你能聊聊——这是在 X 上发生的，能聊聊这种疯狂的想法是从哪里来的吗？你觉得自己一个人，或者可能加上 Ryan，就能开始打造一个比 Ubuntu、Arch 或任何现有系统都要好的东西？

**DHH** `[01:59:12]`: Well, I&#8217;ll say that it didn&#8217;t start quite as grandiose. When I got going with my Linux journey, I actually just started with Ubuntu, and I just built on top of it. Here&#8217;s a system that already does a lot of the things I wanted to do, and at least it&#8217;s Linux. So can I just build on top of it and make it more modern, make it actually look good, and have the programs I wanna use? I got, like, some version of that, and then I discovered that there&#8217;s seven layers deeper you could go, and as, the closer you get to the metal, the closer you get to the kernel, the closer you get to the individual packages and so forth, the more freedom you discover.

> **译**：DHH：嗯，我得说，它一开始并没有这么宏大。当我开始接触 Linux 之旅时，其实也就是从 Ubuntu 开始的，我只是在它的基础之上进行构建。这里有一个系统，它已经做了很多我想做的事情，而且至少它是 Linux。那我能不能在它的基础上添砖加瓦，让它更现代一点，让它看起来真的很棒，并拥有我想用的程序？我得到了某种版本的成果，然后我发现你可以往更深处探索七层。而且，越是接近底层、越是接近内核、越是接近单个软件包等等，你就会发现越多的自由。

**DHH** `[01:59:47]`: So as I discovered more and more freedom, I got more and more ambitious, and I realized, oh, surprise, surprise, I have strong opinions about how computers should work, how they should look, what programs should be installed, and whether they should take 42 minutes to install or 45 seconds. That&#8217;s the current world record, by the way. So if anyone installs Omarchy Quattro after this and can beat 45 seconds, take a screenshot, send it to me, and you&#8217;ll be the new holder of the world record.

> **译**：DHH：所以，随着我发现越来越多的自由，我的野心也越来越大，我意识到——哦，惊不惊喜，意不意外——对于计算机应该如何运作、它们应该长什么样、应该安装什么程序，以及它们的安装时间到底是该花 42 分钟还是 45 秒，我有强烈的个人观点。顺便说一句，45 秒是目前的吉尼斯世界纪录。所以，如果任何人在这之后安装了 Omarchy Quattro 并且能打破 45 秒的记录，截个图发给我，你就是新的世界纪录保持者。

**Lex Fridman** `[02:00:16]`: When—how long ago did you cross the 60-second mark?

> **译**：Lex Fridman：你——你是多久以前突破 60 秒大关的？

**DHH** `[02:00:19]`: It&#8217;s funny because it&#8217;s like that the old limit on, what was it? It was a four-minute mile or something- &#8230; like that in 1952- &#8230; that people thought was impossible for humans to beat. Then one guy beats it, and literally within the next few months, three more guys do, right? So we had this goal. I originally had the goal, it was two minutes.

> **译**：DHH：这挺有意思的，因为这就像当年的那个旧极限，是什么来着？就是 1952 年左右的“四分钟跑完一英里”之类的记录——当时人们认为人类根本不可能打破它。然后有一个人打破了它，紧接着在接下来的几个月里，又有三个人做到了，对吧？所以我们当时设立了这个目标。我最初的目标是两分钟。

**DHH** `[02:00:40]`: And then we beat two minutes, and I&#8217;m like, &#8220;Well, if we beat two minutes, why can&#8217;t we beat one minute?&#8221; And I remember thinking like, &#8220;That&#8217;d be crazy. You can&#8217;t install a modern operating system in one minute when they&#8217;re all&#8230;&#8221; If the other ones are taking 42 minutes, right? Like Apple, full of a lot of smart people, like, it took 42 minutes, so that&#8217;s gotta be the bar. No, no, it&#8217;s not the bar because there&#8217;s no speed limit. Like, none of the things you take for granted are fixed pillars of reality in almost any case. Until you get down to the seven gigabytes per second that drive is able to transfer, you&#8217;ve not reached the limit yet, so you should just keep pushing. And of course, then it becomes a game in itself and a satisfaction itself.

> **译**：DHH: `[02:00:40]`: 然后我们打破了两分钟，我在想：“既然我们打破了两分钟，为什么不能打破一分钟呢？”我记得当时觉得：“这太疯狂了。当其他所有操作系统都在花……如果其他的要花 42 分钟的话，你怎么可能在一分钟内安装好一个现代操作系统？”比如苹果公司，里面有很多聪明人，像他们花了 42 分钟，所以那一定就是标准。不，不，那才不是标准，因为根本没有限速。在几乎所有情况下，你视为理所当然的事情都不是现实中固定不变的支柱。直到你触及硬盘传输速度每秒 7 GB 的极限之前，你都还没到达终点，所以你只管不断推进就行了。当然，到了这个时候，它本身就变成了一场游戏，也成了一种满足感。

**DHH** `[02:01:22]`: Every second I could shave off was an excitement. And when we broke the one-minute barrier, which was really only broken, I think, three weeks ago or something like that, maybe even two weeks ago, I just got crazy. And then I got a swarm of agents to run all these auto research loops of trying all these different theories on like, oh, if you change this thing, if you change that thing, what if you cut this out? What if you do things in parallel? What if while you were typing in your username, we start preloading packages into memory system, we can fire them in faster. And it becomes a fun game. And I think that&#8217;s how you should think about product development. It should be fun. You should, it should be frivolous.

> **译**：DHH：我每削减掉的一秒钟都让我兴奋不已。而当我们打破一分钟大关时——其实也就是在三周前左右，甚至可能是两周前才刚刚被打破——我简直彻底疯狂了。然后我搞了一群智能体来运行所有这些自动研究循环，去尝试各种不同的理论，比如：哦，如果你改了这东西，如果你改了那东西，如果你把这个砍掉会怎么样？如果你把事情并行处理会怎么样？如果在你输入用户名的时候，我们就开始把软件包预加载到系统内存里，我们是不是就能更快地启动它们？这变成了一场有趣的游戏。我觉得这就是你思考产品开发时应有的态度。它应当是有趣的。它应当是有点异想天开的。

**DHH** `[02:01:57]`: It should be trying to overshoot the target and making it so much better than what it, quote unquote, needs to be.

> **译**：DHH：它应当是去尝试超越目标，把它做得比所谓的“需求”好得多得多。

**Lex Fridman** `[02:02:04]`: Especially now because you can move so quickly and you can try so many different approaches because of the agents.

> **译**：Lex Fridman：尤其是现在，因为有了这些智能体，你可以行动得极快，并且尝试如此之多的不同方法。

**DHH** `[02:02:09]`: Yes, that just makes it more satisfying. But I think this was always true. If you look at the greatest Mercedes-Benz of all time, I think it was called the W126. I saw this wonderful documentary on it. It was steered by this guy who for years had worked in Mercedes&#8217; department for safety. And suddenly he gets put in charge for the whole S-Class project, and he just puts in all of it. This is where you got the auto-retending seat belts and washers on the headlights and everything. This car was so overbuilt for the market.

> **译**：DHH：对，这只会让过程更加充满满足感。但我认为这一点一直都是如此。如果你看看有史以来最伟大的奔驰汽车，我想它叫 W126。我看过一部关于它的精彩纪录片。当时领头的是一个在奔驰安全部门工作多年的人。突然间，他被任命负责整个 S 级轿车项目，然后他就把所有的好东西全都堆进去了。这就是那些自动收紧的安全带、大灯清洗器以及各种配置的来源。这款车对当时的市场来说，简直被过度建造到了令人难以置信的地步。

**DHH** `[02:02:42]`: It was unbelievable. But you look at that and go like, &#8220;Well, I want that.&#8221; In just the same way that you look at a mechanical watch and go, &#8220;It could go down to 100 meters?&#8221; Or, or I think Rolex has one that can go down to 4,000 meters, the, the deep ocean, the deep diver ocean- &#8230; or whatever it&#8217;s called. No one outside of three people in the world, whoever buy that watch, will ever put it to the test. But don&#8217;t you wanna be the kind of person who is a patron of people who wanna push the human race that much forward? I want the fastest car breaking the speed limits. I want the diver watch that can go down the Mariana Trench. I want the operating system that can install in less than 60 seconds.

> **译**：DHH：这太不可思议了。但你看着它会想：“嗯，我也想要这个。”就像你看着一块机械表，然后心想：“它防水能达到 100 米深？”或者，我记得劳力士有一款表可以下潜到 4000 米深，也就是深海潜水表，或者不管它叫什么名字。除了世界上总共没几个人会去买那块表之外，没有人会真正把它的性能测试到极限。但难道你不想成为那种人吗——去支持那些想要把人类推向更远未来的人？我想要打破速度极限的最快汽车，我想要能够潜入马里亚纳海沟的潜水表，我想要能在不到 60 秒内安装完成的操作系统。

**Lex Fridman** `[02:03:26]`: So from the individual level, I admire those people. I think everybody should strive for that. But also the consequences of that we should mention, like the pursuit of excellence, even when the metrics seem to be frivolous, the maybe unexpected consequences of that is other kinds of excellences, discoveries, innovations, and all that kind of stuff that has nothing to do with the speed.

> **译**：Lex Fridman：所以从个人的层面来说，我很佩服这样的人。我认为每个人都应该为此奋斗。但我们也应该提到这背后的影响，比如对卓越的追求，哪怕这些指标看起来有些异想天开；而这其中也许会带来意想不到的后果，那就是其他各种形式的卓越、发现、创新以及诸如此类与速度毫无关系的东西。

**DHH** `[02:03:48]`: 100%.

**Lex Fridman** `[02:03:49]`: It&#8217;s discovery. It&#8217;s nice to have the metric that you&#8217;re chasing be the catalyst, the engine that drives innovation, because you&#8217;ll just discover. It&#8217;s the same reason you go to the moon, you go to Mars. It&#8217;s like, why? Who cares? Well, actually, the real thing is you&#8217;ll discover a lot about chemical propulsion. You&#8217;ll discover a lot about how humans can live for a long time in space. Maybe you&#8217;ll discover whole new ways of doing solar energy in space or data centers in space or whatever the hell.

> **译**：Lex Fridman：这就是探索。你所追逐的那个指标能够成为催化剂、成为驱动创新的引擎，这是一件很棒的事，因为你会在过程中不断发现新知。这就跟你去月球、去火星是一个道理。人们会问：为什么？谁在乎呢？嗯，实际上，真正重要的是，你会在化学推进技术上有很多重大发现。你会对人类如何在太空中长期生存有许多发现。也许你会发现太空中太阳能发电的全新方式，或者太空中的数据中心，或是其他什么乱七八糟的东西。

**DHH** `[02:04:21]`: That&#8217;s right.

> **译**：DHH：没错。

**Lex Fridman** `[02:04:22]`: All kinds of&#8230; Maybe you&#8217;ll meet-

> **译**：Lex Fridman：各种各样的……也许你会遇到——

**DHH** `[02:04:23]`: That&#8217;s right.

> **译**：DHH：没错。

**Lex Fridman** `[02:04:23]`: &#8230; aliens, but you never know. But setting a goal and chasing it, especially when it&#8217;s numerical, is really nice.

> **译**：Lex Fridman：——外星人，虽然你永远说不准。但设定一个目标并去追逐它，尤其是当这个目标可以用数字来衡量时，真的很棒。

**DHH** `[02:04:32]`: And setting a grand goal is even better. When you refuse to just do what&#8217;s practical and you strive for what&#8217;s slightly beyond plausible, that&#8217;s when the magic happens. And we should be going all in on that. This is one of the reasons&#8230; And in fact, to some degree, this specific goal was motivated by seeing others do this. I mean, Elon is the singular individual in this conversation. The guy is so out there in his goals. They seem so preposterous at first glance. I&#8217;ve certainly considered them preposterous on many glances. And then you realize that they come true sometimes. Maybe not always on schedule, and so what? So what? So we didn&#8217;t get the self-driving car on schedule. I gave Elon a lot of shit for that back in &#8217;17.

> **译**：DHH：设定一个宏大的目标甚至更好。当你拒绝只做那些务实的事情，而是去争取稍微超越合理范畴的目标时，奇迹就会发生。我们应该在这上面全力以赴。这也是原因之一……事实上，在某种程度上，这个特定的目标就是受到其他人这样做的启发。我的意思是，埃隆就是这场对话中独一无二的人物。这家伙的目标太离谱了。乍一看，它们显得如此荒谬。我在很多时候也确实觉得它们荒谬。然后你会意识到，它们有时真的会变成现实。也许不一定按时完成，那又怎样？那又怎样？所以我们没有按时搞出自动驾驶汽车。我在 2017 年的时候还为此狠狠吐槽过埃隆呢。

**DHH** `[02:05:29]`: But now it&#8217;s here, and who would have gotten us here except for the person who thought it was possible in &#8217;17, who is so impatient with reality that the sheer force is just gonna propel that reality to the place he wants it to be. I think that&#8217;s deeply inspiring, and we need these kinds of goalposts to be moved. We need someone to run the four-minute mile, so the rest of us realize, &#8220;Well, okay, but I guess I can run it quicker.&#8221; That&#8217;s what I try to strive for, and I really strive for with Omarchy because it&#8217;s just more fun to live that way, to have high aspirations and ambitions. And I will say I&#8217;ve actually changed my mind on that a little bit. I spent quite a lot of time speaking the other book that there are a lot of people who don&#8217;t actually need those ambitions.

> **译**：DHH：但现在它来了，除了那个在2017年就认为这是可能的、对现实充满急迫感、并以纯粹的力量推动现实走向他所期望方向的人之外，谁又能把我们带到这里呢？我认为这极其鼓舞人心，我们需要有人来刷新这样的标杆。我们需要有人跑出四分钟内跑完一英里的成绩，好让其余的人意识到：“好吧，也许我能跑得更快。”这就是我一直在努力追求的，也是我在打造 Omarchy 时真正力求做到的，因为以这种方式生活、抱有崇高的志向和雄心会更有趣。而且我不得不说，我在这方面的看法其实稍微有所改变。我花了不少时间在另一本书里说过，其实有很多并不真正需要这些雄心壮志的人。

**DHH** `[02:06:22]`: And I also&#8211; That&#8217;s also true. We don&#8217;t want 8 billion Elons running around the world. Would be rather crazy, I think. But I&#8217;ve come to realize that for entrepreneurs, it&#8217;s healthy to have suitable chunky goals. The idea of just running the Italian restaurant can&#8217;t just be that. It should be maybe I just run the one Italian restaurant, but I make the best damn pizza possible. I make the most delicious Parmesan. We have to strive for excellence to muster the motivation to keep going.

> **译**：DHH：这也是真的。我们可不希望世界上到处都是80亿个埃隆。那未免太疯狂了。但我渐渐意识到，对于创业者来说，拥有合适且有分量的目标是有益的。开一家意大利餐厅的理念不能仅仅停留在开个餐厅上。也许我只是经营一家意大利餐厅，但我要做出口感无与伦比的披萨。我要做出最美味的帕玛森芝士。我们必须追求卓越，才能激发出持续前行的动力。

**Lex Fridman** `[02:07:00]`: And yeah, to dare to think big like you could build a Linux-

> **译**：Lex Fridman：没错，敢于像你能构建一个 Linux 操作系统那样去宏大思考……

## Voice prompting vs typing

**DHH** `[02:07:05]`: Yes.

**Lex Fridman** `[02:07:05]`: &#8230; distribution. Is there some stuff you remember about what it took to get us to be so fast? You mentioned a few things that were, the agents were discovering.

> **译**：Lex Fridman：……发行版。你还记得哪些事促成了我们如此惊人的速度吗？你提到了一些 AI 正在发掘的事情。

**DHH** `[02:07:15]`: One of the things was to treat the lag of human input as an opportunity to preload. So there&#8217;s five questions you answer when you set up an Omarchy machine. So it&#8217;s doing stuff in the background. We&#8217;re doing stuff in the background. And that was one of the things I didn&#8217;t even consider, which is, I mean, the oldest trick in the book. All sorts of video games for a long time have done this, where you let the player interact with something, and then you do preloading and so forth in the background. So it&#8217;s an age-old technique, but I just hadn&#8217;t thought about it for an installer.

> **译**：DHH：其中一件事情就是将人类输入的滞后视为一种预加载的机遇。当你设置一台 Omarchy 机器时，需要回答五个问题。于是在后台它已经在处理各种事情了。我们在后台做各种事情。这是我之前甚至都没有考虑过的一点，也就是老掉牙的各种花招。各种电子游戏很早就开始这么做了，让玩家与某些东西互动，然后你在后台进行预加载等等。所以这是一个古老的技巧，只是我之前没把它用在安装程序上。

**DHH** `[02:07:45]`: I thought, first you ask the user some questions about their password and their username and their time zone and so forth, and then you do the work, when, in fact, you could preload that. Now, the other things were just a bunch of other tweaks to how the installer itself was doing things in a certain order. Some of them was also just shrinking it. The last version of Omarchy was 7.5 gigabytes, and a lot of the time we&#8217;re down to now is literally decompressing compressed package files. That&#8217;s the bulk of what the- is on the ISO, and that&#8217;s the bulk of the install time. So by shrinking it down to, I think we&#8217;re at 5.85 gigabytes now, a pretty chunky reduction, it almost literally translated one-to-one, and I did some really interesting things there.

> **译**：DHH：我原以为，你得先问用户关于密码、用户名、时区之类的问题，然后才开始干活；但实际上，你可以提前把这些预加载好。至于其他方面，则不过是对安装程序执行某些特定顺序的诸多微调。其中一部分还包括缩减体积。上一版本的 Omarchy 大小为 7.5 GB，而我们现在省下的时间很大程度上可以说是花在了解压压缩包文件上。这占了 ISO 镜像的大头，也是安装耗时的主体。因此，通过将其缩减到现在的 5.85 GB——这是一个相当可观的缩减幅度，它几乎直接按比例缩短了时间，我在其中做了一些非常有趣的操作。

**DHH** `[02:08:30]`: So Omarchy uses the JetBrains font, which is an awesome font, beautiful font, and actually a font I didn&#8217;t like at first glance, but then it was the only font I could get to look perfect in Mitchell Hashimoto&#8217;s Ghostty. Ghostty, for whatever reason, did not wanna render my beloved Bitstream Vera Sans just the way I was used to it. Mm-hmm. But it rendered this JetBrains font perfectly, so I switched over. But it&#8230; The standard package for JetBrains font on Arch is 200 megabytes because it includes all these variations and all these subtypes and whatever. And I realized, like, we&#8217;re not using any of that. We&#8217;re using the monospace version in this one Nerd Font patched edition. Do you know how big that is? I think it&#8217;s 16 megabytes. Hmm.

> **译**：DHH：Omarchy 使用的是 JetBrains 字体，这是一款非常棒、非常漂亮的字体，其实第一眼看过去我并不喜欢它，但后来它是唯一一款能在 Mitchell Hashimoto 的 Ghostty 中呈现出完美效果的字体。不管什么原因，Ghostty 就是无法把我的最爱 Bitstream Vera Sans 渲染成我习惯的那种效果。嗯。但它能完美渲染这款 JetBrains 字体，所以我便切换过去了。不过它……Arch 上 JetBrains 字体的标准软件包大小是 200 MB，因为它包含了所有这些变体、子类型以及各种乱七八糟的东西。然后我意识到，我们根本没用到那些。我们只用其中的等宽版本以及这个经过 Nerd Font 打补丁的版本。你知道它有多大吗？我想大概是 16 MB。嗯。

**DHH** `[02:09:21]`: So I simply just came up with a new package, the slim version- Mm-hmm &#8230; of the JetBrains package. Nice. And there, right there, I saved 180 megabytes. I just went through and did that a bunch of times. We did that with the NVIDIA drivers too. So the NVIDIA drivers, when they came straight off the, I think the Arch repo, were not compressed with the most extreme form of compression, which I think called ZSTD, which is a really slow form of compression. It&#8217;s slow to create the archive, but if you&#8217;re building a package- Hmm &#8230; you have all the time in the world if that means you can then shrink the ISO. So on just the two NVIDIA packages, I think we saved 200 megabytes. Mm-hmm. So what I loved about this was I imagined myself being a car designer at McLaren.

> **译**：DHH：所以我干脆做了一个新软件包，也就是 JetBrains 软件包的精简版——嗯——。好。就在那里，我省下了 180 MB。我反复盘查，把这种做法重复了很多次。我们在 NVIDIA 驱动上也这么做了。直接从 Arch 软件仓库里拿出来的 NVIDIA 驱动，并没有采用最极端的压缩格式进行压缩，也就是那种叫做 ZSTD 的格式，这是一种压缩起来非常慢的格式。创建归档文件时速度很慢，但如果你正在构建一个软件包——嗯——只要这意味着你能借此缩小 ISO 镜像，那你就有的是时间。仅在两个 NVIDIA 软件包上，我想我们就省下了 200 MB。嗯。所以我喜欢这一点的原因是，我把自己想象成了迈凯伦（McLaren）的一名汽车设计师。

**DHH** `[02:10:06]`: So McLaren makes some of the lightest super sports cars in the world right now, and they are absolutely obsessed with shaving every damn last gram off their cars. That&#8217;s why even a new 750S McLaren is just way lighter than the competition. They use a carbon fiber monocoque, and that helps them over like Ferrari, for example, that uses aluminum. But they also just have this obsession with weight, and I would see this interview with the McLaren folks talking to some journalist just going over, &#8220;Yeah, we saved 370 grams off that one.&#8221; And I just went, &#8220;Wait, what? There&#8217;s someone on a car that weighs maybe 1,040 kilos or 1,380 or something. They&#8217;re worrying about 370 grams?&#8221; Yeah. What obsessed maniacs. Yeah. I love them. Yeah. I want that in my life.

> **译**：DHH：迈凯伦目前制造了一些世界上最轻的超级跑车，他们绝对痴迷于从车上削减每一个哪怕最后的克数。这就是为什么哪怕是一辆全新的迈凯伦 750S，也比竞争对手轻得多。他们使用了碳纤维单体壳，这让他们比使用铝材的法拉利等品牌更具优势。但他们对重量有着一种近乎狂热的执着，我曾看过迈凯伦团队接受某位记者采访，他们兴奋地讨论着：“对，我们在那款车上省下了 370 克。”当时我就想：“等等，什么？在一辆重约 1040 公斤或 1380 公斤左右的车上，他们居然在乎这 370 克？”是的。真是一群痴迷的狂人。对。我太喜欢了。我也想让我的生活里有这种极致。

**DHH** `[02:11:02]`: I want a McLaren just for that reason. So I thought in that moment as I was shaving individual megabytes off the packages, man, I&#8217;m kinda like a McLaren car developer here, even though I mean, we haven&#8217;t even completed that work. The package could shrink even more. But this is actually this other conflict that we&#8217;ve had with Omarchy and the traditional Linux community is bloat. This idea that it&#8217;s actually not kosher in certain circles to ship with pre-installed software because who are you to make decisions about what programs people should use? And I&#8217;m like, &#8220;Dude, it&#8217;s in the fucking name. It&#8217;s called Omarchy because the Oma part is short for omakase, which literally means chef&#8217;s choice. I&#8217;m the chef.

> **译**：DHH：我想要一辆迈凯伦纯粹就是为了这个原因。所以当时当我从软件包里一点点削减单个的兆字节时，我就想，伙计，我在这里不就有点像迈凯伦的汽车开发人员吗？尽管这意味着，我们甚至还没完成那项工作。软件包其实还可以进一步缩小。但这也是我们与 Omarchy 以及传统 Linux 社区之间存在的另一个冲突，那就是臃肿。在某些圈子里，预装软件被认为是不大符合规范的，因为你凭什么替用户决定他们该用什么程序？而我的态度是：“老兄，名字里就已经写得很清楚了。它叫 Omarchy，因为前缀 Oma 是 omakase 的简写，字面意思就是‘主厨精选’。我就是主厨。

**DHH** `[02:11:47]`: I&#8217;m making the choices, and this is the collection of applications I think is awesome,&#8221; which by the way has a video editor. It ships with OBS to do your recording. It&#8217;s just in there. Yeah. OBS is pre-installed. Nice. Kdenlive is a video editor, timeline editor, which is great. I edit all my videos with that. And then I made my own clip editor. You talked about the thing with syncing up. Yeah. I had this thing with clips, so I would do a podcast or whatever. I need a clip for X. And it&#8217;s kind of a hassle to use Kdenlive or other timeline editors, so I made Omacut. Omacut is included too. Omacut, cool. It&#8217;s just for making clips, and you can drive the whole thing with keyboard. So you can go to just the right time mark.

> **译**：DHH：我在做决定，这些是我认为极棒的应用集合。”顺便说一句，它还自带视频编辑器。它预装了 OBS 用来录制视频。就在里面。对。OBS 是预装好的。太棒了。Kdenlive 是一个视频编辑器、时间线编辑器，非常棒。我所有的视频都是用它剪辑的。然后我自己做了一个剪辑工具。你之前提到过同步的事情。对。我当时处理剪辑时遇到了这个需求，比如我做一个播客或者别的什么，我需要针对某个内容做个剪辑。用 Kdenlive 或其他时间线编辑器会比较麻烦，所以我制作了 Omacut。Omacut 也包含在里面。Omacut，酷。它就是专门用来做剪辑的，而且全程都可以通过键盘来操作。所以你可以直接定位到精准的时间点。

**DHH** `[02:12:25]`: and then you can hit Control + Space. It moves the clip line to that line. Then you go to the end of the clip, and you hit Alt + Space, and it moves the end line. Nice. And then you hit Control + S, and it saves. Nice. I can make clips so damn fast now with Omacut. It&#8217;s amazing. But it has all the software on it. It has Neovim on it. It has Herdr on it. It has Tmux. It has a terminal. It has a bunch of themes. It has a bunch of background images, the best ones I could pick out. That takes up some space. It should because this is not supposed to be this just barren landscape where you have to reconstruct everything. This is supposed to be a productive system the minute you unpack it. What is it built in?

> **译**：然后你可以按下 Control + Space，它会把剪辑线移到那一行。接着你到剪辑的末尾，按下 Alt + Space，它会移动结束线。很棒。然后你按下 Control + S，它就会保存。太棒了。我现在用 Omacut 制作剪辑的速度快得要命。真是绝了。但它上面包含了所有的软件。它有 Neovim，有 Herdr，有 Tmux，有终端，还有一堆主题。它有一堆背景图片，全是我挑出来的最好的。这确实占了一些空间。本该如此，因为这不应该是一个必须让你亲手重建一切的荒凉之地。它应该是一个开箱即用、随时就能高效生产的系统。它是用什么构建的？

**DHH** `[02:13:05]`: So it&#8217;s actually mostly built in Bash for the Linux configuration part. Right. Bash is a great language for that. It is made for that really, for system administration. It also has its limitations. You should not build everything in Bash.

> **译**：所以它其实大部分是用 Bash 构建的，用于 Linux 配置部分。没错。Bash 确实是一门非常适合干这个的语言。它真的是为系统管理而生的。但它也有局限性。你不应该什么都用 Bash 来建。

**Lex Fridman** `[02:13:21]`: How are agents with generating Bash? Pretty good?

> **译**：代理生成 Bash 的效果怎么样？挺不错的吗？

**DHH** `[02:13:23]`: Oh, amazing.

> **译**：哦，棒极了。

**Lex Fridman** `[02:13:24]`: Okay.

> **译**：好吧。

**DHH** `[02:13:24]`: Except for one thing, and I have to smack the agents over the back of the head every single time I catch it, and remind it to look at the agent&#8217;s MD file, because I will have an instruction in there not to make early exits. The agents love to have preconditions instead of fully expanded conditionals. I like something that says, &#8220;If this, then do that.&#8221; Agents like to have precondition or exit, another precondition or exit.

> **译**：除了有一点——每次我抓到它，我都得狠狠敲打一下代理的后脑勺，提醒它去看代理的 MD 文件，因为我在里面有一条指令，要求不要做提前退出（early exits）。代理特别喜欢用前置条件（preconditions），而不是充分展开的条件语句。我喜欢那种写着“如果这样，就做那样”的代码。代理则喜欢来个前置条件或者退出，又一个前置条件或者退出。

**DHH** `[02:13:53]`: And then it falls down to the final thing it actually wants to do. I hate that style. So except for that, it&#8217;s gotten shockingly, dramatically, awesomely good, to the point where when we talked last time, we talked about how I would ask the agent for a Bash thing, and then I would type it in myself, and I kinda wouldn&#8217;t remember. And then I took the effort to make sure that all that competence wasn&#8217;t draining out of my fingers, so I actually learned how to write Bash myself, and now I&#8217;m not writing any Bash myself. I have not written any Bash myself for probably a couple months, because the agents have just gotten so good, that if you give them the few pointers on style, and occasionally put pushback on complexity&#8230; This is&#8230; I tweeted about this a couple of days ago.

> **译**：然后它才会落脚到它真正想做的最终事情上。我讨厌这种风格。所以除了这一点，它已经变得好得让人震惊、戏剧性、太棒了，以至于上次我们聊天时，我们还在讨论我会向代理索取一段 Bash 代码，然后我自己把它敲进去，而且我基本上记不住。后来我花精力确保所有这些熟练度没有从我的手指头流失，于是我真的自己学会了怎么写 Bash，而现在我根本不用自己写任何 Bash 了。我可能已经有两三个月没自己写过 Bash 了，因为代理现在变得太厉害了，只要你给它一些关于风格的提示，并偶尔对复杂性进行反推……这就是我几天前发推文谈到的内容。

**DHH** `[02:14:32]`: It blows my mind how often an agent can do something, say it&#8217;s done, have the work reviewed by another agent- &#8230; they say it&#8217;s done, and then I go like, &#8220;Eh, looks a little too complicated for me.&#8221; And then it&#8217;ll go like, &#8220;Oh, yeah, you&#8217;re right. You&#8217;re right. I totally overcomplicated this,&#8221; and it&#8217;ll cut it in half. I&#8217;m like, &#8220;Couldn&#8217;t it just do this, like, from the outset?&#8221; And then someone else reminded me, humans are the same way. If you work on something and someone else reviews it and they just are like, &#8220;Eh, it looks a little complicated,&#8221; quite often you&#8217;re able to go like, &#8220;Ah, you&#8217;re right.&#8221;

> **译**：代理能够完成某项工作、声称已完成、让另一个代理对工作进行审查——它们说完成了，然后我去看：“呃，对我来说看起来有点太复杂了。”接着它就会说：“哦，对，你是对的。你是对的。我完全把这搞得太复杂了，”然后它就会砍掉一半。我就想：“难道它从一开始就不能直接这样做吗？”然后另一个人提醒我，人类也是这样的。如果你在做某个东西，别人审阅它并说：“呃，看起来有点复杂，”很多时候你也能反应过来：“啊，你说得对。”

**Lex Fridman** `[02:15:05]`: See, that just&#8230; Those little indications to me show that the programmer is still needed, that intuition, &#8217;cause I think, what did you say? I have a sense of the landscape of the code.

> **译**：你看，这些小小的迹象对我来说表明，程序员依然是不可或缺的，那种直觉依然需要，因为我想，你刚才说什么来着？我对代码的整体全貌有一种语感。

**DHH** `[02:15:17]`: When I build something like Omarchy, I do look at the code. I look at the shape.

> **译**：当我构建像 Omarchy 这样的东西时，我确实会看代码。我会看它的形态。

**Lex Fridman** `[02:15:22]`: Yeah.

> **译**：对。

**DHH** `[02:15:23]`: And I look at the proportions.

> **译**：我也会看它的比例。

**Lex Fridman** `[02:15:24]`: Yeah.

> **译**：对。

**DHH** `[02:15:24]`: Like, I don&#8217;t have to chisel everything myself anymore. This is, again, when I&#8217;m flattering myself for&#8230; Not one moment I&#8217;m a McLaren auto engineer, and the next moment I&#8217;m a da Vinci, working with his whole studio of students- &#8230; who are doing all the chiseling on the, the fine marble, right? And he goes like, &#8220;Ah, no, the proportions are not quite right.&#8221; That&#8217;s how it feels working with agents now, that I can give feedback like an editor.

> **译**：比如，我不再需要自己去雕琢每一个细节了。这又一次让我在自我标榜……有一瞬间我觉得自己像个迈凯伦汽车工程师，而下一瞬间我又觉得自己像是达芬奇，带着他的一整间学生工作室——他们在上等的理石上进行所有的雕琢，对吧？然后他说：“啊，不对，比例不太对劲。”现在和代理一起工作就是这种感觉，我可以像一个编辑一样给出反馈。

**DHH** `[02:15:50]`: That, do you know what? I&#8217;m not gonna write everything myself, but I can tell you when the argument doesn&#8217;t land. I can tell you when the shape isn&#8217;t proportional to the problem, or when it just feels like it&#8217;s too complicated. And shockingly often, it just works. It&#8217;s like the early days, where the joke was, &#8220;Don&#8217;t make mistakes.&#8221; I don&#8217;t think you have to tell the agents that anymore, because now the harnesses are so good, they run automated testing. They get that feedback. But you actually do have to tell them, &#8220;Make it simpler.&#8221;

> **译**：你知道吗？我不会事事亲力亲为全部自己写，但我能告诉你什么时候这个论点没有切中要害。我能告诉你什么时候它的形态与问题不成比例，或者什么时候它感觉就是太复杂了。而让人震惊的是，它往往就是能行。这就像早期的时候，那时候大家的笑话是“别犯错”。我觉得你现在不用再那样告诉代理了，因为现在的工程封装（harnesses）太棒了，它们会运行自动化测试，它们能得到那种反馈。但你确实必须告诉它们：“把它弄得更简单点。”

**Lex Fridman** `[02:16:19]`: Do you use voice at all for the interaction? Or are you&#8230; How much are you typing? How much are you-

> **译**：你在交互时会用到语音吗？还是说……你敲键盘的比例占多少？你——

**DHH** `[02:16:23]`: I type the whole thing. I actually, in Omarchy&#8217;s built-in Voxtype- &#8230; Audio transcription, and it&#8217;s actually really good. I just find that I don&#8217;t think that way, and it surprised myself that I don&#8217;t like to talk to the computer. I like when I&#8217;m in the car, but when I&#8217;m in front of the keyboard, I just wanna type. I also just love typing. Are you using the voice?

> **译**：我全部都是手打的。其实，Omarchy 内置了 Voxtype 音频转写功能，而且它其实真的很好用。我只是发现我不是那种思维方式，连我自己都感到惊讶的是，我不喜欢对着电脑讲话。我在车里时喜欢，但在键盘前时，我只想打字。我也纯粹就是喜欢打字。你在用语音吗？

**Lex Fridman** `[02:16:46]`: I&#8217;m an introvert who doesn&#8217;t like social interaction- &#8230; or speaking. And-

> **译**：我是一个不喜欢社交互动或说话的内向的人。并且——

**DHH** `[02:16:50]`: I think that&#8217;s part of mine too.

> **译**：我想这也是我的一部分原因。

**Lex Fridman** `[02:16:53]`: But, like, for me, for some reason, voice is really powerful. I want to give this&#8230; So I run with this thing. It&#8217;s called Plaud. So I just hook it up on my, you know on my T-shirt here.

> **译**：但是，对我和某些人而言，语音真的很强大。我想提供这个——所以我一直在用这个东西，它叫 Plaud。所以我直接把它夹在我的，你知道的，我这件 T 恤上。

**Lex Fridman** `[02:17:05]`: You press a button, it starts recording. And this is actually more, in terms of flow, much better experience than behind a computer. And I save, well, usually it&#8217;s agent generated problems that I wanna really talk through. And so I write, I speak a long prompt, like, and a lot of it, it&#8217;s like stream of consciousness reasoning. So I&#8217;ll sometimes just change my mind about a design, but all of that is in there, and then I have an LLM that processes that. With Plaud, there&#8217;s a, obviously an API. You can grab it, transcribe it, clean up the transcript, &#8217;cause you want it to be&#8230; &#8216;Cause I&#8217;m referring to files. I&#8217;m referring to technical concepts, like files and functions- &#8230; and so on, that you wanna make sure the transcription, the-

> **译**：你按一下按钮，它就开始录音了。就流畅度而言，这其实比坐在电脑后面要有好得多的体验。而且我保存的通常是——往往是代理生成的、我真正想要深入探讨的问题。所以我会写，我会说一段很长的提示词，其中很大一部分就像是意识流推理。所以有时我会改变对某个设计的想法，但所有这些都在里面，然后我有一个 LLM 来处理这些内容。用 Plaud 的话，显然有一个 API。你可以获取它，转录它，然后清理转录文本，因为你希望它……因为我在引用文件。我在引用技术概念，比如文件、函数等等，你希望确保转录、语音到文本能够正确识别。所以你需要一个字典。当你处理文件时，你希望它了解代码库。然后你会得到这样一个庞大的东西，通常是持续 10、15、20 分钟我讨论完整设计的记录，我发现这真的非常非常强大。因为它不会因为系统对你想象的东西进行了多少意识流思考，而产生过度指定的毛病。这对于设计的早期阶段真的非常好。比如，如果我想从头开始构建 Omarchy，前几个阶段我都是通过讲话来完成的。可能会有一个小时。我曾经有过长达一个小时的提示词，然后我一直在运行和——

**Lex Fridman** `[02:17:56]`: &#8230; the speech-to-text gets correctly. So you wanna have a dictionary. You want it to be aware of the code base when you process the files. And then you have this gigantic thing that&#8217;s often 10, 15, 20 minute me discussing the full design, and I find that to be really, really powerful. Because it doesn&#8217;t have the problem of overspecification because of how much stream of consciousness thinking the system has about what you&#8217;re imagining. And this is really good for the early steps of a design. Like, if I wanted to build Omarchy from scratch, the first stages, I talk through. It could be an hour. There&#8217;s been prompts that I had for an hour, and I&#8217;m just running and-

> **译**：太惊人了。

**DHH** `[02:18:40]`: That&#8217;s amazing.

> **译**：在说话。我强烈建议人们尝试基于语音的——

**Lex Fridman** `[02:18:40]`: &#8230; and speaking. I highly recommend people try a voice-based-

> **译**：长时间持续说话的方式。

**DHH** `[02:18:48]`: So-

**Lex Fridman** `[02:18:48]`: &#8230; speaking for prolonged periods of time.

> **译**：长时间持续说话的方式。

**DHH** `[02:18:51]`: I haven&#8217;t actually-

> **译**：DHH：我其实还没——

**Lex Fridman** `[02:18:51]`: As opposed to very specific&#8230;

> **译**：Lex Fridman：而不是非常具体的那种……

**DHH** `[02:18:52]`: &#8230; I haven&#8217;t, yeah, I haven&#8217;t used it like that, and maybe that&#8217;s how I&#8217;m using it wrong. I try to just type or speak two sentences, and then I get a little frustrated that I could&#8217;ve typed that just as fast, maybe. But I have not tried this whole thing of just talking continuously for 20 minutes.

> **译**：DHH：……我确实还没，对，我没这么用过，也许这就是我用法不对的地方。我试着只打两句话或说两句话，然后就会有点沮丧，因为我觉得自己直接敲键盘可能也一样快。但我还没试过那种连续讲20分钟的整套用法。

**Lex Fridman** `[02:19:09]`: And especially you because you speak very fast.

> **译**：Lex Fridman：尤其是像你，因为你语速非常快。

**DHH** `[02:19:12]`: Yeah. No, I could see it. I think because the reason I&#8217;ve been trying to do it for things like replying to emails, and it got to a point where I thought it could help. And it sort of did, but then it would make a small mistake, and I&#8217;d have to correct the mistake. But if you&#8217;re doing stream of consciousness to an LLM who doesn&#8217;t care about all this other stuff anyway— &#8230; that probably works way better.

> **译**：DHH：对。不，我能理解。我想，我之所以一直尝试把它用在回复邮件之类的场景，是因为我觉得它能帮上忙。它确实有点用，但它会出一点小差错，而我必须去纠正这个错误。不过，如果你是对一个根本不在乎这些杂七杂八事情的 LLM 进行意识流倾诉……那效果可能会好得多。

**Lex Fridman** `[02:19:34]`: There&#8217;s two things you have to do. One, okay, you have the raw audio, transcribes it. I use ElevenLabs for transcription. They&#8217;re probably the best speech-to-text model. There&#8217;s still mistakes there, so you need to have a prompt that has access to a dictionary and to a lot of—

> **译**：Lex Fridman：你得做两件事。第一，好吧，你有了原始音频，然后转录它。我用 ElevenLabs 进行转录。它们可能是最好的语音转录模型了。里面还是会有错误，所以你需要一个能够访问字典以及大量——

**DHH** `[02:19:50]`: How do you build the dictionary?

> **译**：DHH：你是怎么构建这个字典的？

**Lex Fridman** `[02:19:52]`: First of all, there&#8217;s a dictionary of terms that are relevant to you. Then have it aware of&#8230; So you have an agent that looks through, when you&#8217;re talking about code, looks through your entire code base for key terms that you use often. Also, when we&#8217;re talking about messaging, Gmail, and WhatsApp, and so on, it&#8217;s aware of all the people and common terms that you get wrong.

> **译**：Lex Fridman：首先，有一个与你相关的术语字典。然后让它了解……所以你有一个智能体，当你谈论代码时，它会扫描你的整个代码库，找出你经常使用的关键术语。同样，当我们谈论消息、Gmail、WhatsApp 等时，它也清楚你经常弄错的所有人和常见术语。

**DHH** `[02:20:11]`: You&#8217;ve really gone deep in this.

> **译**：DHH：你在这方面确实钻研得很深。

**Lex Fridman** `[02:20:13]`: That, to me, is a problem that needs to be solved-

> **译**：Lex Fridman：对我来说，这是一个需要解决的问题——

**DHH** `[02:20:14]`: Yes.

**Lex Fridman** `[02:20:15]`: &#8230; because one of the issues you probably have with speech-to-text is that it makes mistakes sometimes.

> **译**：Lex Fridman：……因为语音转录可能存在的问题之一就是它有时会出错。

**DHH** `[02:20:22]`: Correct. Then I can&#8217;t use it for dictating an email.

> **译**：DHH：没错。那我没法用它来口述写邮件。

**Lex Fridman** `[02:20:25]`: Right. If it never makes mistakes, you-

> **译**：Lex Fridman：对。如果它从来不出错，你——

**DHH** `[02:20:28]`: Then it would be more appealing.

> **译**：DHH：那就会更有吸引力。

**Lex Fridman** `[02:20:29]`: Yeah, and you are okay being not perfectly real time, actually. You&#8217;re okay waiting five seconds-

> **译**：Lex Fridman：对，而且其实你并不介意它不是完全实时的。你并不介意等个五秒钟——

**DHH** `[02:20:35]`: Right.

**Lex Fridman** `[02:20:35]`: &#8230; potentially. I don&#8217;t know what your use case is. I&#8217;m okay waiting five seconds- &#8230; 10 seconds for it to process everything.

> **译**：Lex Fridman：……潜在地。我不知道你的使用场景是什么。我并不介意等五秒钟——……甚至十秒钟让它处理完所有事情。

**DHH** `[02:20:43]`: You gotta vibe code this into an app that does all of this such that-

> **译**：DHH：你得用 vibe coding 的方式把它写进一个能搞定这一切的应用里，这样——

**Lex Fridman** `[02:20:45]`: Right.

> **译**：Lex Fridman：对。

**DHH** `[02:20:46]`: &#8230; it just works.

> **译**：DHH：……它就能直接好用了。

**Lex Fridman** `[02:20:47]`: I think I mentioned to you offline that it&#8217;s very surprising to me that translation is not done perfectly.

> **译**：Lex Fridman：我想我离线时跟你提过，翻译没能做到完美，这让我非常惊讶。

**DHH** `[02:20:57]`: Right.

**Lex Fridman** `[02:20:58]`: Speech-to-speech translation.

> **译**：Lex Fridman：语音到语音的翻译。

**DHH** `[02:20:59]`: It seems like you&#8217;ve gotten much closer to the best of what&#8217;s possible by putting all these things together.

> **译**：DHH：看起来，通过把所有这些东西组合在一起，你已经离可能达到的最佳效果近得多了。

## Best AI coding models

**Lex Fridman** `[02:21:05]`: But, you know, when you&#8217;re shipping that kind of stuff, you do have to start thinking about latency.

> **译**：Lex Fridman：但是，你知道，当你发布那种东西时，你确实得开始考虑延迟问题。

**DHH** `[02:21:11]`: Don&#8217;t let the perfect be the enemy of good. I mean, if you&#8217;re suddenly enabling something people wouldn&#8217;t be doing before at all, it&#8217;s okay to take five seconds longer. I think this is one of the areas that Steve Jobs was so good, that he realized, like, the first iPhone was terrible in all sorts of ways, right? Absolutely horrendously slow data connection, very underpowered, all the things. But the product was so compelling that it just didn&#8217;t matter. You&#8217;d be shipping too late if you waited until everything was just right, just perfect. If you&#8217;re solving a problem that people currently don&#8217;t have a solution for, they&#8217;re willing to give it five seconds.

> **译**：DHH：别让完美成为优秀的敌人。我的意思是，如果你突然开启了人们以前根本不会去做的事情，多花五秒钟是完全可以接受的。我认为这是史蒂夫·乔布斯极其擅长的领域之一，他意识到，比如第一代 iPhone 在各方面其实都很糟糕，对吧？数据连接极其糟糕、性能非常孱弱等等。但这个产品太引人入胜了，所以这些都不重要。如果你等到一切都刚刚好、分毫不差才发布，那就太晚了。如果你在解决一个人们目前还没有解决方案的问题，他们愿意给你五秒钟时间。

**DHH** `[02:21:49]`: If you&#8217;re in a competitive market, yeah, okay, it&#8217;s different. But that means the problem&#8217;s already solved, and you don&#8217;t need to solve it.

> **译**：DHH：如果你身处一个竞争激烈的市场，那好吧，情况就不同了。但这意味着这个问题已经解决了，你也就无需再去解决它。

**Lex Fridman** `[02:21:54]`: Mm-hmm. Well, I do think there&#8217;s a few&#8230; So, like, Whisper flow is really good. A few people have stepped up that speech-to-text thing.

> **译**：Lex Fridman：嗯。不过，我觉得确实有几个……比如，Whisper flow 真的很棒。有几家公司在语音转录方面取得了突破。

**DHH** `[02:22:02]`: Yeah. Yeah, we&#8217;re using VoxType.

> **译**：DHH：对。对，我们正在使用 VoxType。

**Lex Fridman** `[02:22:05]`: VoxType?

> **译**：Lex Fridman：VoxType？

**DHH** `[02:22:05]`: But others have-

> **译**：DHH：但其他人也——

**Lex Fridman** `[02:22:05]`: VoxType is open source?

> **译**：Lex Fridman：VoxType 是开源的吗？

**DHH** `[02:22:07]`: It is. It&#8217;s just using one of the open models. I forget which parrot model it&#8217;s using or something like that. It works quite well for short commands, so I have used it for that. I think you just hold down F9- &#8230; and it starts a dictation.

> **译**：DHH：是的。它只是用了其中一个开源模型。我忘了它用的是哪个 parrot 模型还是别的什么。它处理简短指令时效果相当不错，所以我用过它。我想你只要按住 F9——……它就会开始听写。

**Lex Fridman** `[02:22:21]`: Oh, so it&#8217;s already in there?

> **译**：Lex Fridman：哦，所以它已经集成在里面了？

**DHH** `[02:22:23]`: You just have to get online. It&#8217;ll offer you to install- &#8230; the VoxType package. Because the VoxType package includes a model that&#8217;s 150 megabytes, and I was like, &#8220;Ah.&#8221; &#8220;I don&#8217;t know if I can carry that.&#8221; So- &#8230; we don&#8217;t have that in there by default, but we have the option set up. And I actually just yesterday was thinking we really need to combine all of these things. So Omarchy Quattro is truly amazing as a malleable operating system where you can add functionality to it just by talking to your agent.

> **译**：DHH：你只需要联网。它会提示你安装——……VoxType 软件包。因为 VoxType 软件包包含一个 150 兆的模型，我当时想：“啊。”“我不知道我能不能带得动这个。”所以——……我们默认并没有把它放进去，但我们设置了选项。我实际上就在昨天还在想，我们真的需要把所有这些东西结合起来。所以 Omarchy Quattro 确实是一款令人惊叹的可塑操作系统，你只需跟你的智能体交谈，就能为它添加功能。

**DHH** `[02:22:56]`: But that&#8217;s exactly what we should be doing. There&#8217;s a lot of people who would find it very natural just to talk to their computer and say, &#8220;Hey, can you make me a stock panel? I wanna track Apple and Dell,&#8221; and just see the agent go off through, entirely through voice, both in terms of the input and in terms of the output, and then your operating system just changes. This was the vision of Iron Man and Jarvis and-

> **译**：DHH：但那正是我们应该做的。有很多人会觉得直接跟电脑说话非常自然，比如：“嘿，能帮我做一个股票面板吗？我想追踪 Apple 和 Dell，”然后看着智能体去执行，无论是输入还是输出都完全通过语音完成，接着你的操作系统就变了。这就是《钢铁侠》和贾维斯的愿景，还有——

**DHH** `[02:23:23]`: &#8230; bespoke applications that just appear magically. I&#8217;m thinking the area of AI I find truly intriguing are these live gaming models, I don&#8217;t know if you&#8217;ve seen that, where the AI&#8217;s inventing literally the next frame, but you can actually play the game. And I think if they&#8217;re able to do that, why can&#8217;t we do that with our operating system? Why can&#8217;t we just talk to it and ask it to be a different way or change, and it&#8217;ll all just change? I think this, by the way, is one of the other breakthroughs that is going to lead to the total domination of Linux. The agents have taken all the hardship out of diagnosing Linux systems and turned the fact that Linux produces these overly specific, totally arcane error messages into its greatest advantage.

> **译**：DHH：……那些能神奇般出现的定制应用。我觉得 AI 领域真正吸引我的地方是这些实时游戏模型，我不知道你有没有见过，AI 甚至在实时生成下一帧，但你确实可以玩这个游戏。我想如果他们能做到这一点，为什么我们的操作系统做不到？为什么我们不能直接跟它对话，要求它变成另一种形态或做出改变，然后它就全变了？顺便说一句，我认为这是将引领 Linux 走向全面统治的另一个突破。智能体消除了诊断 Linux 系统时的所有痛苦，将 Linux 产生那些过于具体、完全晦涩难懂的错误信息的特点，变成了它最大的优势。

**DHH** `[02:24:12]`: When Linux has an issue, the agent can take that very specific error message that makes no sense to a normal human and correlate it with the fact that the agent was pre-trained on 40 million lines of Linux code, so it knows exactly where to look and dial it down. I have not had a single problem on my Linux machine since the beginning of this year that an agent could not diagnose. That was not true a year and a half ago. A year and a half ago, I was still searching on forums- &#8230; to find answers to esoteric questions.

> **译**：DHH：当 Linux 系统出现问题时，智能体可以提取那个对普通人类来说毫无意义的特定错误信息，并结合该智能体在 4000 万行 Linux 代码上进行了预训练这一事实，从而准确知道该去哪里排查并精确定位问题。今年年初以来，我的 Linux 机器上没有出现过任何智能体诊断不出来的问题。但在一年半前并非如此。一年半前，我还在各大论坛上搜索……以寻找那些深奥问题的答案。

**DHH** `[02:24:45]`: Now the agents know the source code of not just the Linux operating system, but every single piece of software I have on that box. The agent has access to the source code of all of it. In fact, this was one thing I built in just before we shipped. So once you set up your default agent- &#8230; Omarchy Quattro has a crash watcher. If any app on your machine crashes, it&#8217;ll pop up a little thing, ask you whether you want your AI to diagnose the problem.

> **译**：DHH：现在，智能体不仅了解 Linux 操作系统的源代码，还了解我那台机器上的每一款软件。智能体可以访问所有这些软件的源代码。事实上，这也是我在产品发布前刚刚内置的一项功能。所以一旦你设置好了默认智能体——Omarchy Quattro 就自带一个崩溃监视器。如果你机器上的任何应用崩溃了，它就会弹出一个小窗口，询问你是否需要让 AI 来诊断该问题。

**Lex Fridman** `[02:25:13]`: Yeah. That&#8217;s amazing.

> **译**：Lex Fridman：是的。这太棒了。

**DHH** `[02:25:14]`: Unbelievable. I&#8217;ve seen things where there&#8217;s an error in some subsystem. Some&#8230; Not even Linux, just some app I installed. The agents start digging through the logs and look up systemd log. Then it checks out the damn source code. Of the application that crashed, pins down that it&#8217;s in this Rust file line 472 that there&#8217;s an unbounded, unwrapped variable that overflowed or whatever it is. Then offers you whether you wanna file a bug report with all this detail. I&#8217;ll give you one amazing anecdote. So I was working with this guy JDX, who&#8217;s working on mise. This, this package manager for fast-moving development tools. This is how we manage all the agent software and so forth. Normal package managers are not built to be updated seven times a day.

> **译**：DHH：难以置信。我见过某些子系统出现错误的情况。甚至都不是 Linux，仅仅是我安装的某个应用。智能体会开始翻阅日志并查阅 systemd 日志。然后它会检出该应用的该死源代码，锁定问题出在这个名为 Rust 的文件的第 472 行，那里有一个未绑定的、未包装的变量发生了溢出，或者诸如此类的情况。接着它会询问你是否要将包含所有这些详细信息的错误报告提交上去。我给你讲一个精彩的趣事。当时我正和 JDX 这家伙合作，他正在开发 mise。这是一个用于快速迭代开发工具的包管理器。这就是我们管理所有智能体软件等工具的方式。普通的包管理器并不是为了每天更新七次而构建的。

**DHH** `[02:26:04]`: And all of these agent harnesses are updated about seven times a day, so we needed an out-of-band package manager, and mise just turns out to be perfect for this. Anyway, it had a small bug. There was some race condition which agents are very good at finding because when you start running multiple agents at the same time, they will suss out all these race conditions you have in your underlying infrastructure that was never triggered by a human trying to do manual thing. So it finds this issue, right? I tell the agent, &#8220;Hey can you post this as a bug report to, to JDX&#8217;s GitHub?&#8221; And unfortunately, right before that, I had had to do a QA run on Omarchy itself with eight different agents. It had found 28 real issues-

> **译**：DHH：而且所有这些智能体运行环境（harness）大约每天都会更新七次，所以我们需要一个带外包管理器，而 mise 恰好完美契合这一点。总之，它有一个小 bug。存在某种竞态条件（race condition），而智能体非常擅长发现这种问题，因为当你开始同时运行多个智能体会时，它们会把你的底层基础设施中所有由人类尝试进行手动操作时从未触发过的竞态条件全部排查出来。所以它发现了这个问题，对吧？我告诉智能体：“嘿，你能把这个作为 bug 报告发到 JDX 的 GitHub 上吗？”不幸的是，就在这之前，我不得不带着八个不同的智能体对 Omarchy 本身进行了一轮 QA 测试。它找出了 28 个真实问题……

**DHH** `[02:26:48]`: &#8230; that it needed to file. Well, it went to GitHub and tried to file all 28 issues at the same time, which it did in about I don&#8217;t know, 12 seconds. GitHub, not unreasonably, marked that as probable spam and banned- &#8230; my Omarchy bot. And then I couldn&#8217;t do that. So I was blocked from the bot having access to GitHub, so I just told it, &#8220;Hey, do you know what? Just email JDX. Here&#8217;s his email address.&#8221; I had already set it up with hey.com- &#8230; an email address. We have a CLI that&#8217;s in beta right now.

> **译**：DHH：……需要提交。嗯，它跑到 GitHub 上，试图同时提交所有 28 个 bug，它在大约我不知道、12 秒内就完成了。GitHub 毫不意外地将其标记为疑似垃圾信息，并封禁了……我的 Omarchy 机器人。然后我就无法那样做了。因此我的机器人被禁止访问 GitHub，于是我只好告诉它：“嘿，你知道吗？直接给 JDX 发邮件吧。这是他的邮箱地址。”我之前已经用 hey.com 为它设置好了……一个邮箱地址。我们目前有一个处于测试阶段的 CLI。

**DHH** `[02:27:20]`: So I set it up with that so it can send to email. That&#8217;s how it gives me reports about outstanding issues and, and PR. So it sends JDX this email about the bug it found, and he was like, &#8220;Wait, this is the first time I&#8217;ve gotten a bug report in unreleased software.&#8221; Because it had downloaded the source code to mise, saw that he had already fixed the bug, but that it would not fix the problem entirely in software they had not shipped yet. Pinpointed the problem, and he was like, &#8220;Damn it- &#8230; I got a bug report before we even cut a release.&#8221;

> **译**：DHH：所以我为它配置了这个功能，这样它就可以发送邮件了。这就是它向我汇报未解决问题和 PR 的方式。于是它给 JDX 发了一封关于它发现的 bug 的电子邮件，他的反应是：“等等，这是我第一次在未发布的软件中收到 bug 报告。”因为它下载了 mise 的源代码，看到他其实已经修复了这个 bug，但该问题并未在他们尚未发布的软件中得到完全解决。它精确指出了问题所在，而他的反应则是：“见鬼……我在发布新版本之前就收到 bug 报告了。”

**Lex Fridman** `[02:27:53]`: That&#8217;s amazing.

> **译**：Lex Fridman：这太棒了。

**DHH** `[02:27:54]`: Un-

**Lex Fridman** `[02:27:54]`: That&#8217;s amazing

> **译**：Lex Fridman：这太棒了。

**DHH** `[02:27:54]`: &#8230; believable AGI levels of mind-blowing stuff.

> **译**：DHH：……简直是具有 AGI 水平、令人大开眼界的震撼事物。

**Lex Fridman** `[02:27:58]`: And that was actually, y- if you remember, that was, that was an open question whether AI systems could debug well. That, that was kinda the, the, the thought that, yeah, sure, they can write code, but can they find issues and-

> **译**：Lex Fridman：而且事实上，如果你还记得的话，这曾经是一个悬而未决的问题，即 AI 系统是否能够很好地进行调试。当时大家的普遍想法是，没错，它们会写代码，但它们能找到问题吗，以及——

**DHH** `[02:28:10]`: They are so incredibly good at this, and this is actually interesting because I was on the perhaps same side of that, a little skeptical about can it reason about all these things. And Mikhail, who&#8217;s the CTO at Shopify, ran a scientific study on this. They had&#8230; And this was, I think, late last year or early this year, where he had agents go back through all the incidents, both outages and other problems that Shopify had had in production, trace that back to the PR that was merged, and find out whether PRs that had been reviewed by human or PRs that had been reviewed by agents were of higher quality. Well, lo and surprise-

> **译**：DHH：它们在这方面简直强得不可思议，这其实很有趣，因为我可能也曾站在怀疑的那一边，对它们是否能对所有这些事情进行推理略有怀疑。Shopify 的 CTO Mikhail 就此做了一项科学研究。他们让……这大概是去年的这个时候或今年早些时候，他让智能体回溯了 Shopify 生产环境中发生的所有故障、宕机和其他问题，将这些问题追溯到被合并的 PR，并查阅由人类审查的 PR 与由智能体审查的 PR 哪一方的质量更高。结果不出所料……

**DHH** `[02:28:50]`: &#8230; the PRs that have been reviewed by agents caused all fewer issues in production. And this was with models we had six months ago. At this point, 100% in the majority of domains we work in today, agents are better at finding bugs.

> **译**：DHH：……由智能体审查过的 PR 在生产环境中引发的问题更少。这还是使用我们半年前的模型做到的。而现在，在我们今天工作的绝大多数领域中，智能体在寻找 bug 方面有 100% 的优势。

**Lex Fridman** `[02:29:06]`: So you now run agents all day. What stands out to you as the better model? Who&#8217;s currently winning? It seems to be changing constantly. Sol, Fable, Grok 4.6, Gemini, the Chinese OpenWay models.

> **译**：Lex Fridman：所以你现在整天都在运行智能体。在你看来，哪个模型比较出众？谁目前正在胜局中？这似乎在不断变化。Sol、Fable、Grok 4.6、Gemini、中国的 OpenWay 模型。

**DHH** `[02:29:23]`: What&#8217;s amazing to me is that you could rattle off so many different contenders. That this market is so wide open, that it does actually change back and forth, that we have real competition, that there are so many labs that are able to get either to the frontier or close to it. That, by the way, is remarkable. I still don&#8217;t fully understand that. But to answer your question, the best model in general right now is Fable. The second-best model, in my opinion, is Opus 5. But the tier just below Opus 5, and it&#8217;s not even that they&#8217;re always below, sometimes they&#8217;re ahead. I&#8217;ll get to that in a second. I would rank GPT Sol as very good.

> **译**：DHH:：令我惊叹的是，你能一口气说出这么多不同的竞争者。这个市场是如此开放，它确实在不断交替领先，我们拥有真正的竞争，有这么多的实验室能够达到或接近技术前沿。顺便说一句，这非常了不起。我至今仍未完全理解这一点。但为了回答你的问题，目前综合来看最好的模型是 Fable。在我看来，第二好的模型是 Opus 5。但在 Opus 5 稍低一个档次的梯队里——甚至不是说它们总是落后，有时它们反而领先，我一会儿会讲到这一点——我会把 GPT Sol 评为非常优秀。

**DHH** `[02:30:12]`: Grok 4.6 I just started testing a few days ago. I had this wonderful test that I&#8217;ve set up by accident where I translated this Python library into Rust. The screensaver you just saw with all the cool animation?

> **译**：DHH：Grok 4.6 我是几天前才开始测试的。我偶然做了一个绝妙的测试，我把这个 Python 库翻译成了 Rust。你刚才看到的那个带有炫酷动画的屏幕保护程序？

**Lex Fridman** `[02:30:27]`: Yep.

> **译**：Lex Fridman：对。

**DHH** `[02:30:28]`: That&#8217;s powered by a Python library called Terminal Text Effects. Really cool library. We&#8217;ve been using it since the first day of Omarchy. The problem with that is it&#8217;s written in Python, so when it starts up, especially on a laptop, and it runs in Python, it uses all of your CPU to do these effects, and therefore, it means it uses about 30 watts of energy, and it spins up your fans, and it drains your battery.

> **译**：DHH：那是靠一个名为 Terminal Text Effects 的 Python 库驱动的。非常酷的库。我们从 Omarchy 的第一天起就一直在使用它。但问题在于它是用 Python 编写的，所以在它启动时，尤其是在笔记本电脑上，由于它是用 Python 运行的，它会消耗你所有的 CPU 来实现这些特效，因此这意味着它会消耗大约 30 瓦的电量，让你的风扇狂转，并耗尽你的电池。

**DHH** `[02:30:52]`: Doesn&#8217;t really matter on a local computer, but it does matter on a laptop. So I thought, &#8220;Do you know what? This sounds like a problem for Rust.&#8221; So first I gave Fable the challenge, and all I told it was, &#8220;Here&#8217;s the source code for the Python library,&#8221; this TTE library that had a bunch of dependencies and so forth. &#8220;I want a Rust version of this with no dependencies, a single executable.&#8221; Like, that&#8217;s what Rust does. So basically, I want it in Rust. I want it to be pixel perfect, frame by frame, do a full analysis, don&#8217;t stop until you&#8217;re finished.

> **译**：DHH：在台式电脑上这其实无所谓，但在笔记本电脑上就很关键了。所以我想：“你知道吗？这听起来像是 Rust 可以解决的问题。”所以首先我向 Fable 发起了挑战，我告诉它的全部内容就是：“这是 Python 库的源代码，”这个拥有很多依赖项等的 TTE 库。“我想要一个没有依赖项、单个可执行文件的 Rust 版本。”就像 Rust 通常做的那样。基本上，我希望它用 Rust 重写。我希望它做到像素级完美、逐帧对应，进行完整的分析，在完成之前不要停下来。

**Lex Fridman** `[02:31:26]`: Yep.

> **译**：Lex Fridman：没错。

**DHH** `[02:31:26]`: That was the prompt.

> **译**：DHH：这就是当时的提示词。

**Lex Fridman** `[02:31:27]`: Yep.

> **译**：Lex Fridman：没错。

**DHH** `[02:31:29]`: I kid you not, in just under 45 minutes, it was like Am I heard all?

> **译**：我没开玩笑，在不到 45 分钟的时间里，就好像……我全听到了？

**Lex Fridman** `[02:31:36]`: Yeah.

> **译**：对。

**DHH** `[02:31:36]`: I&#8217;m finished. I&#8217;ve checked everything. I have reduced the startup time from 86 milliseconds to two milliseconds. I have sped up the execution time by 9.6 times, I believe it was. The executable is three megabytes. Do you wanna run it?

> **译**：我完成了。我已经检查了一切。我把启动时间从 86 毫秒缩短到了 2 毫秒。我相信执行速度提升了 9.6 倍。可执行文件只有 3 兆字节。你想运行一下吗？

**Lex Fridman** `[02:31:59]`: That&#8217;s awesome.

> **译**：太棒了。

**DHH** `[02:32:00]`: So I run it—

**Lex Fridman** `[02:32:01]`: Oh, man.

> **译**：天哪。

**DHH** `[02:32:02]`: &#8230; and I don&#8217;t know why I&#8217;m surprised, because this translation job is something we&#8217;ve known for a while that AI is pretty good at, but it was still staggering to me that I could one-shot a full translation of a Python library I had been using for a year, that others had been using for much longer, and turn it into a Rust executable without knowing any Rust, without looking at the Rust code at all, and produce this executable that I then told the agent right after, &#8220;This is great. Ship it.&#8221; It packaged it up as a new package. It told me, &#8220;What do you want it to call?&#8221; &#8220;Uh, let&#8217;s call it TTFX. Let&#8217;s create a new Git repo.&#8221; It sets up the Git repo. &#8220;Let&#8217;s create a new package, build package for our build system.&#8221; It puts that up. &#8220;Let&#8217;s push it out.

> **译**：……我不知道自己为什么会感到惊讶，因为这种翻译工作我们早就知道 AI 很擅长，但当我能一键完成对一个我用了一年、别人用得更久的 Python 库的完整翻译，在完全不懂 Rust、甚至没看 Rust 代码的情况下，把它变成一个 Rust 可执行文件，然后紧接着告诉代理：“这太棒了，发布吧”，它把它打包成了一个新包。它问我：“你想叫它什么？”“呃，叫它 TTFX 吧。让我们创建一个新的 Git 仓库。”它设置好了 Git 仓库。“让我们创建一个新包，为我们的构建系统构建包。”它把这个也放上去了。“让我们把它推送到远端。

**DHH** `[02:32:49]`: Let&#8217;s open the pull request to the Omarchy itself so we switch around from TTE, the Python implementation, to TTFX.&#8221; It does all of it, and I&#8217;m just sitting there. And again, I&#8217;m already at this point fully delirious with agent acceleration, and I still had to lean back and I go like, &#8220;This is AGI, isn&#8217;t it? This is what AGI looks like. If we have&#8230; If these moments are just what it is all the time, this is AGI.&#8221;

> **译**：让我们向 Omarchy 本身发起一个拉取请求（pull request），这样我们就可以从 Python 实现的 TTE 切换到 TTFX。”它把所有这些都完成了，而我只是坐在那里。再次说明，此时我对代理带来的加速已经完全处于狂喜状态，但我还是不得不靠向椅背，心想：“这就是 AGI，对吧？这就是 AGI 的样子。如果我们拥有……如果这些时刻就是它一直以来的常态，这就是 AGI。”

**Lex Fridman** `[02:33:15]`: Now, as I understand, you also repeated the same experiment not just with Fable.

> **译**：现在据我所知，你不仅在 Fable 上重复了这个实验。

**DHH** `[02:33:21]`: I did it on all the models. First, I did it&#8230; Actually, funny thing. So I ran out of Fable tokens about two-thirds through, and it just automatically switched over to Opus 5 and kept going and finished the job. Part of the reason why I think it was able to do that was that the first thing Fable did was create a plan, and it was a really detailed plan. I think it had eight separate steps of, &#8220;Here you do it, and here, how you analyze it, and here you run the effects,&#8221; and so on. I didn&#8217;t review the plan at all. I didn&#8217;t change the plan. It just made the plan so Opus could take over. And then I thought, &#8220;Well, if Opus can finish the job, maybe some of the other agents could finish it, too.&#8221; So the first thing I did was I gave it to&#8230; I think I gave it to Sol.

> **译**：我在所有模型上都试过。首先，我……其实有个趣事。当我把 Fable 的 Token 用完大约三分之二时，它自动切换到了 Opus 5，然后继续运行并完成了任务。我认为它之所以能做到这一点，部分原因在于 Fable 做的第一件事就是制定了一个计划，而且是一个非常详细的计划。我想它有八个独立的步骤，比如“这里你该怎么做，这里你怎么分析，这里你如何运行效果”，诸如此类。我根本没有审查这个计划，也没有修改这个计划。它只是制定了这个计划，以便 Opus 可以接管。然后我想：“好吧，既然 Opus 能完成任务，也许其他一些代理也能完成。”所以我做的第一件事就是把它交给了……我想我交给了 Sol。

**DHH** `[02:34:05]`: And Sol finished the job, too. It took twice as long, so it took, I think, about an hour and a half. But here&#8217;s the kicker. The per token cost, I didn&#8217;t pay per token. I have a max subscription to Claude, right? So it did it within the subscription. It used all my tokens, so I had to switch over to Opus 5. But if I had paid per token, it would&#8217;ve been 550 bucks, I think, to do the whole thing. And I thought for a second, &#8220;Holy shit. What a steal.&#8221; If I personally had to learn Rust well enough to be able to do this translation, I&#8217;m looking at a nine-month job here. I can pay 500 bucks to have this translation happen, and suddenly I get a 10x execution speed up. This is&#8230; I would totally pay 500 bucks for this.

> **译**：Sol 也完成了任务。它花了两倍的时间，我想大概有一个半小时。但最厉害的是什么呢？按 Token 计费的成本，我不是按 Token 付费的。我有 Claude 的最高订阅额度，对吧？所以它在订阅额度内完成了。它用光了我所有的 Token，所以我不得不切换到 Opus 5. 但如果我是按 Token 付费的，我想完成整个过程大概需要 550 美元。我有一瞬间心想：“天哪，太划算了。”如果让我亲自去学 Rust 学到足以完成这个翻译的程度，我得花上九个月的时间。我花 500 美元就能搞定这个翻译，然后突然之间我就获得了 10 倍的执行速度提升。这……我完全愿意为此花 500 美元。

**DHH** `[02:34:48]`: But competition. So I give it to Sol. Same plan. To be fair, I didn&#8217;t ask Sol to do the plan. I just took the Fable plan, gave it to Sol. Sol, in an hour and a half, and I think $46 worth of tokens, repeated the task. Did the same thing. And I thought, &#8220;Well, blimey, that&#8217;s amazing.&#8221; Then I got greedy. So I asked GPT Luna, which is this crazy cheap model that OpenAI has as well, &#8220;Can you do it?&#8221; Absolutely not. First of all, it didn&#8217;t even wanna start the task. I think something happened—I don&#8217;t know, I think it was in the spring—where we didn&#8217;t need these slash goal things anymore. The agents could just automatically keep going in a loop if you told it not to stop-

> **译**：但为了对比竞争。所以我把它交给 Sol。同样的计划。公平地说，我没有要求 Sol 制定计划。我只是拿了 Fable 的计划，把它给了 Sol. Sol 在一个半小时内，花了我大约 46 美元的 Token，重复了这个任务。做了一样的事情。我想：“天哪，太神奇了。”然后我变得贪婪了。所以我问 GPT Luna——这是 OpenAI 拥有的一款疯狂便宜的模型：“你能做到吗？”绝对不行。首先，它甚至不想开始任务。我想发生了一些事情——我不知道，我想那是在春天——当时我们不再需要这些斜杠 goal 之类东西了。如果你告诉它不要停，代理就可以自动在循环中继续运行……

**DHH** `[02:35:44]`: &#8230; and so forth. So Sol could do that. Fable could do that. But Luna couldn&#8217;t. So I had&#8230; I think I did 12 prompts. Kept telling it to do it, and eventually I sort of got it started. The first thing it did was to cheat. So the first thing, it looked outside its own directory, saw that there was already another implementation, and just did a short wrapper around that and said, &#8220;I&#8217;m done.&#8221; Hilarious. But it couldn&#8217;t finish because it made just a couple things. But I mean, okay, so it can&#8217;t do that. Then I gave it to Grok-

> **译**：……诸如此类。所以 Sol 可以做到，Fable 可以做到，但 Luna 做不到。所以我不得不……我想我发了 12 条提示词。一直告诉它去做，最后我总算让它启动了。它做的第一件事就是作弊。所以第一件事，它查看了自己目录外面，发现已经有了另一个实现，然后围绕那个实现做了一个简单的包装器，说：“我完成了。”太搞笑了。但它没法完成，因为它只做了几件事。不过我的意思是，好吧，既然它做不到。然后我把它交给 Grok……

**Lex Fridman** `[02:36:15]`: Mm.

> **译**：嗯。

**DHH** `[02:36:15]`: &#8230; 46. And I had used Grok 45 a little bit, and I thought like, &#8220;Ah, I mean, it&#8217;s cool that there&#8217;s others trying, but, like, I&#8217;m not gonna use it,&#8221; because it felt quite far behind. Grok 46 fucking completes the task. 10x speed up, same size executable. $55 Worth of per token cost, I think it was. Absolutely unbelievable. Then I repeated, too, with Kimi K3- &#8230; which took forever. I forget how long Kimi actually spent on it. And then I also did it with DeepSeek V4 Flash first. And Flash failed the same way that Luna did. It couldn&#8217;t do it. And then I did it with Pro, and Pro also completed the task. It took 2 hours 45, $23. So here we are, right? Like, Fable, clearly the best. It was the fastest. It was the one that wrote the plan, but 550 bucks, and the output the same.

> **译**：……46. 我之前用过一点 Grok 45，我当时想：“啊，我的意思是，有人在尝试这很酷，但是，呃，我不会用它”，因为它感觉落后挺多的。Grok 46 他妈的竟然完成了任务。10 倍的提速，同样大小的可执行文件。按 Token 计算的成本大概是 55 万……哦不，是 55 美元，我想是的。简直令人难以置信。然后，我也用 Kimi K3 重复了……这花了好长时间。我忘了 Kimi 实际上在上面花了多长时间。然后我还先用 DeepSeek V4 Flash 试了一下。Flash 失败的方式和 Luna 一样。它做不到。然后我用 Pro 试了一下，Pro 也完成了任务。花了 2 小时 45 分钟，23 美元。所以情况就是这样，对吧？Fable 显然是最好的。它是最快的。它是那个写了计划的模型，但要 550 美元，而且输出结果是一样的。

**DHH** `[02:37:12]`: The others, Sol, Grok, about the same, 1/10 the cost. DeepSeek, 1/20 the cost, but you have to wait a little longer. Absolutely gobsmackingly incredible. And now, by the way, so I had Fable finish the first job, and then Opus finished it. That was the first one shot, right? It&#8217;s 10 times faster. I did two auto research runs, which isn&#8217;t even auto research anymore. You don&#8217;t have to do the slash. You just tell it to keep going until you tell it to stop. It ended up&#8230; I think we ended up with a 46-time execution improvement over the original.

> **译**：其他的，Sol，Grok，差不多，成本是 1/10。DeepSeek，成本是 1/20，但你得等稍微久一点。简直令人惊掉下巴的不可思议。顺便说一句，我让 Fable 完成了第一个任务，然后 Opus 完成了它。那是第一次一键完成，对吧？快了 10 倍。我做了两次自动研究运行（auto research run），这甚至已经不算自动研究了。你不需要输入斜杠命令。你只需告诉它一直运行，直到你叫它停下来。最后……我想我们最终取得了比原版快 46 倍的执行性能提升。

**Lex Fridman** `[02:37:51]`: It&#8217;s incredible.

> **译**：太不可思议了。

**DHH** `[02:37:52]`: Absolutely incredible.

> **译**：绝对不可思议。

**Lex Fridman** `[02:37:52]`: It&#8217;s just incredible.

> **译**：简直不可思议。

## Best AI coding harnesses

**Lex Fridman** `[02:37:55]`: I do, you know, I just don&#8217;t think there&#8217;s anything that compares to Fable in terms of planning. So I usually do Fable for planning and for reviewing and then something else for implementation, like Opus 5. And it&#8217;s really nice. It&#8217;s a really nice setup that allows you to not run out of tokens too much.

> **译**：我确实，你知道，我只是觉得在规划方面没有什么能与 Fable 相比。所以我通常用 Fable 来做规划和审查，然后用其他模型来进行实现，比如 Opus 5。这真的很棒。这是一个非常不错的配置，能让你不至于把 Token 太快用光。

**DHH** `[02:38:14]`: What I found, it&#8217;s really interesting because Fable is, in my opinion, the best model right now, but it also makes mistakes. And the best way to get the best software, I would actually rather have two differently sourced sort of&#8230; I mean, they&#8217;re not mid-tier, they&#8217;re all frontier. But have, let&#8217;s say Opus 5 and Codex- &#8230; and have one check the other&#8217;s job. This is my standard operating procedure now. I&#8217;ll have a Opus or Fable do the work, and then I always end it, review with Codex xHigh.

> **译**：我发现这真的很有趣，因为 Fable 在我看来是目前最好的模型，但它也会犯错。为了写出最好的软件，我其实更愿意用两个不同来源的……我的意思是，它们不是中端模型，它们都是前沿模型。但比方说，让 Opus 5 和 Codex 配合——让其中一个检查另一个的工作。这是我现在的标准操作程序。我会让 Opus 或 Fable 做这项工作，然后我总是会用 Codex xHigh 进行审查并结束。

**DHH** `[02:38:47]`: And I&#8217;ve also started using Grok just to test it out, and it&#8217;s also quite good. And it keeps finding stuff. And then that&#8217;s my workflow when I&#8217;m having my agents on my own machine do it, and then I push to GitHub. And then Copilot, I kid you not, has actually gotten good. Copilot keeps finding stuff that&#8217;s legitimately broken, which is also incredible acceleration because the first version of Copilot that started doing this was literally retarded. It would just constantly flag things that were nonsense. It would constantly flag the same problem over and over again as you would push. It was really annoying, so I think a lot of people actually ended up turning that off. And if they did, they should turn it back on because it&#8217;s actually quite good.

> **译**：DHH：我也开始用 Grok 做测试了，它也相当不错。它一直在发现问题。当我在自己的机器上用我的代理运行完、然后推送到 GitHub 之后，我的工作流就是这样的。而且说实话，GitHub Copilot 真的变好了。Copilot 不断发现一些确实损坏了的东西，这也是令人难以置信的加速，因为刚开始做这件事的第一代 Copilot 简直就是个白痴。它会不停地标记一些毫无意义的东西，每次你推送时，它都会不停地标记同一个问题。这真的很烦人，所以我认为很多人最后都把它关掉了。如果他们关了，真应该重新打开，因为它现在确实相当不错。

**DHH** `[02:39:24]`: Keeps finding things. And if you then take that, and we shouldn&#8217;t be surprised. Why are we surprised? Even if you&#8217;re a good programmer, if you finish a job and you ask your also very good peer to review it, you&#8217;re gonna end up with better code. Of course you&#8217;re gonna end up with better code. So build that into your process. Pick one of the agents to drive with. I&#8217;ve mainly been driving with Claude, which is actually interesting because I have some other reservations about Anthropic. But the reason I&#8217;m sticking with Claude is, in my opinion, they actually have the best harness. And one of the reasons it&#8217;s the best harness is it&#8217;s multi-agent running. So if you wanna run multiple agents at the same time, you can do arrow left when you&#8217;re inside a session, then it goes back to Agent View.

> **译**：DHH：它一直在发现问题。如果你把这个用起来——其实我们不应该感到惊讶，为什么我们要惊讶呢？即使你是个优秀的程序员，当你完成一项工作并让同样优秀的同行来审阅时，你最终会得到更好的代码。你当然会得到更好的代码。所以把这一点融入到你的流程中去。选一个代理来主力驱动。我主要一直在用 Claude，这其实很有意思，因为我对 Anthropic 还有一些其他保留意见。但我坚持用 Claude 的原因，在我看来，是因为他们拥有最好的 harness（脚手架/运行环境）。原因之一就是它支持多代理运行。所以如果你想同时运行多个代理，你可以在会话内部按下向左箭头，然后它就会回到 Agent View。

**DHH** `[02:40:06]`: And here in Agent View, you can pick up another agent. So if you wanna do this thing where you have multiple threads going on- &#8230; Claude Code is just the nicest setup. They also just, they keep being a little further ahead, which probably shouldn&#8217;t be surprising. I mean, Boris, one of the guys that&#8217;s working on that, he was the first one and basically came up with the thing. It&#8217;s just interesting that that has been an enduring advantage. I&#8217;ve also used OpenCode a lot. I think OpenCode is great. I use OpenCode mainly as my main harness for all the open models, so Kimi K3 and so forth. And I inference not on the Chinese servers. So I inference on Fireworks-

> **译**：DHH：在这里的 Agent View 中，你可以选择另一个代理。所以如果你想搞这种多线程同时进行的事情……Claude Code 简直就是最棒的设置。而且他们也一直保持着一点领先优势，这大概也不应该让人感到意外。我的意思是，Boris，其中一个从事这方面工作的人，他是第一个做出这东西并基本上将其构想出来的人。有意思的是，这种优势一直延续了下来。我也经常使用 OpenCode。我认为 OpenCode 很棒。我主要把 OpenCode 作为运行所有开源模型（比如 Kimi K3 等等）的主 harness。我的推理不在中国服务器上——

**DHH** `[02:40:43]`: &#8230; which is a really nice service where you can just pay by the token, and if you&#8217;re using these open weight models, they&#8217;re not that expensive by token. So that&#8217;s a great way to do that. But I don&#8217;t think I would be using&#8230; Well, maybe I would. But if&#8230; Using Claude with a subscription does feel like a bargain, like a crazy bargain.

> **译**：DHH：……而是放在 Fireworks 上，这是一个非常棒的服务，你可以按 token 付费，而且如果你使用这些开源权重模型，按 token 算其实并不贵。所以这是做这件事的一种绝佳方式。但我并不认为我会去用……好吧，也许我会。不过……用一个订阅费来使用 Claude 感觉简直像个便宜货，疯狂的便宜货。

**Lex Fridman** `[02:41:03]`: Yeah, I knew. And I actually have four.

> **译**：Lex Fridman：对，我懂。而且我实际上有四个。

**DHH** `[02:41:06]`: I just signed up for my second one this morning- &#8230; because I got up at 4:00 with jet lag, and I started working with the agents right away, and now I&#8217;m three days away from limits resetting on Fable, and I ran out of tokens.

> **译**：DHH：我今天早上刚刚注册了第二个……因为我有时差，4点钟就醒了，然后马上就开始用代理工作，现在距离 Fable 上的额度重置还有三天，我的 token 就已经用完了。

**Lex Fridman** `[02:41:19]`: So, and they should really-

> **译**：Lex Fridman：所以，他们真的应该——

**DHH** `[02:41:22]`: I mean, I don&#8217;t&#8230; Why is that so complicated? Can&#8217;t you just stack one subscription? Why do I need to log in multiple times?

> **译**：我的意思是，我……这有什么好复杂的？难道你就不能把几个订阅叠加在一起吗？为什么我非得登录好多次？

**Lex Fridman** `[02:41:26]`: And obviously you&#8217;ll have to develop some kind of tooling-

> **译**：显然你还得开发某种工具——

**DHH** `[02:41:30]`: Yes, I did that too.

> **译**：对，我也做了。

**Lex Fridman** `[02:41:31]`: &#8230; to move from one- &#8230; to the other. And then-

> **译**：……从一个（工具）转移到另一个。然后——

**DHH** `[02:41:33]`: Oh, we&#8217;re building that into Omarchy, by the way. So the next version of Omarchy is gonna ship with multi-sub support. I wish that the labs would just make you buy a max 100 times.

> **译**：哦，顺便说一下，我们正在把这个功能做到 Omarchy 里。所以 Omarchy 的下一个版本将内置多订阅支持。我真希望各大实验室能让用户直接购买 100 倍的 Max。

**Lex Fridman** `[02:41:43]`: It&#8217;s kind of actually fascinating though for me because there&#8217;s&#8230; It&#8217;s very challenging for me to use Grok 4.6 and then a Claude Code because Grok is so fast.

> **译**：不过对我来说，这其实挺有意思的，因为……同时使用 Grok 4.6 和 Claude Code 对我来说非常有挑战性，因为 Grok 实在是太快了。

**DHH** `[02:41:57]`: Yes. That&#8217;s actually the deal. The deal with Grok is that their fast mode is cheaper than the regular mode on the others. And when you&#8217;ve used Grok 4.6 on fast, it&#8217;s kind of addictive &#8217;cause it almost gets you to this single thread mode- &#8230; where the agent is able to keep up with you.

> **译**：DHH：没错。这其实就是交易所在。Grok 的协议在于，它们的快速模式比其他模型的常规模式更便宜。当你用过快速模式下的 Grok 4.6 后，它会让人有点上瘾，因为它几乎能让你达到单线程模式——在这个模式下，Agent 能够跟上你的节奏。

**Lex Fridman** `[02:42:14]`: Yeah, but I don&#8217;t know how&#8230; I can&#8217;t&#8230; Once I get used to Claude Code I can&#8217;t handle the speed of Grok &#8217;cause I&#8217;m used to now multitasking.

> **译**：Lex Fridman：对，但我不知道该怎么……我不能……一旦习惯了 Claude Code，我就无法忍受 Grok 的速度了，因为我现在已经习惯了多任务处理。

**DHH** `[02:42:24]`: Correct.

**Lex Fridman** `[02:42:24]`: And so now I&#8217;m back in this-

> **译**：Lex Fridman：所以现在我又回到了这种——

**DHH** `[02:42:26]`: Yes.

**Lex Fridman** `[02:42:26]`: &#8230; anxious mode of, switching.

> **译**：Lex Fridman：——焦虑的切换模式中。

**DHH** `[02:42:27]`: Yeah. No, I agree.

> **译**：DHH：是的。不，我同意。

**Lex Fridman** `[02:42:27]`: &#8230; switching. So I mean, all of this is a learning process of what programming actually is supposed to look like.

> **译**：Lex Fridman：——一直在切换。所以我的意思是，所有这一切都是一个学习过程，让我们了解编程实际上应该是什么样子。

**DHH** `[02:42:34]`: By the way, one of the reasons why I&#8217;m not sure what the final form of these harnesses is gonna take, because one of the things we&#8217;ve started experimenting with at Basecamp is that we put the agents inside of Basecamp, and we treat them as coworkers.

> **译**：顺便说一句，这也是为什么我不太确定这些代码运行环境的最终形态会是什么样，因为我们在 Basecamp 开始尝试的一个方向是，把这些 AI 代理放进 Basecamp 里面，把它们当作同事来对待。

**Lex Fridman** `[02:42:45]`: Yeah. That&#8217;s awesome.

> **译**：对，这太棒了。

**DHH** `[02:42:45]`: And then we assign them tasks-

> **译**：然后我们给它们分配任务——

**Lex Fridman** `[02:42:47]`: That&#8217;s awesome.

> **译**：这太棒了。

**DHH** `[02:42:47]`: &#8230; inside of Basecamp, so they will do work on a to-do in Basecamp, or they&#8217;ll work, do work on a card. And it turns out that a collaboration tool that&#8217;s optimized for asynchronous communication is actually the right format versus these harnesses are a little more like chat. And chat, which was, I mean, the original format for these things, is not the right thing because you&#8217;re sitting around waiting. It entices you to sit around and wait, versus when you&#8217;re dealing with something like Basecamp and you can just give an agent a to-do item, you don&#8217;t expect to hear back immediately. So I don&#8217;t know what the final form is gonna take, but I&#8217;ve been using all of the harnesses. So I use them inside of Herdr, and Herdr has panes.

> **译**：……就在 Basecamp 里面，所以它们会去完成 Basecamp 里的待办事项，或者去处理卡片。事实证明，针对异步通信进行优化的协作工具，实际上才是正确的格式，而那种更像是聊天界面的运行环境则不然。聊天本来是这些东西的最初形态，但它其实并不合适，因为你会坐在那儿干等。它会引诱你去坐等结果，而当你使用像 Basecamp 这样的工具时，你可以直接给代理指派一个待办事项，并不会指望立刻听到回复。所以我不知道最终的形态会是什么样，但我一直在使用所有的运行环境。比如我在 Herdr 里面使用它们，Herdr 带有分屏功能。

**DHH** `[02:43:27]`: So oftentimes I&#8217;ll run Claude up top, and then I&#8217;ll run Codex down below, and then maybe I also have an OpenCode set up. But I will say just very recently, I found that the human in the loop is the limit here. So I&#8217;ve started setting up more automated systems. I&#8217;ve been building an Oma bot that can do more autonomous development on Omarchy that is just on a regular schedule process, all depending to do or PRs and issues, and then send me an email using the HEY CLI, and then I just get this email. Here&#8217;s 12 PRs that are either ready to go or I think you should close. And then I just make the final determination there.

> **译**：所以很多时候，我会在上面运行 Claude，在下面运行 Codex，然后可能还会配置一个 OpenCode。但我得说，就在最近，我发现人类反而是这里的瓶颈。所以我开始建立更多的自动化系统。我一直在构建一个 Oma bot，它可以在 Omarchy 上进行更自主的开发，它会按照常规的定时流程运行，自动处理待办、Pull Request 或 Issue，然后通过 HEY CLI 给我发一封电子邮件，我就能收到这样一封邮件：这里有 12 个 Pull Request，要么已经准备就绪，要么我认为你应该关闭它们。然后我只需在那里做出最终决定。

**Lex Fridman** `[02:44:06]`: Do you find the multitasks, the task-switching mentally exhausting?

> **译**：Lex Fridman：你觉得这种多任务、频繁的任务切换，在精神上会让人精疲力竭吗？

**DHH** `[02:44:10]`: Yes, but in an exhilarating way. Like, one of the things I always loved about race cars was when I would stumble out of the car absolutely smashed and barely able to hold my head up, and I&#8217;d lay down on the garage floor and just think, &#8220;Holy fuck, I&#8217;m alive.&#8221; That&#8217;s the kind of exhaustion, mental exhaustion I&#8217;m feeling at moments with the agents right now.

> **译**：DHH：是的，但那种感觉令人兴奋。就像我一直很喜欢赛车的一点是，当我跌跌撞撞地爬出赛车时，整个人精疲力竭，几乎连头都快抬不起来，然后我躺在车库的地板上，心里只想着：“操，我活过来了。”这就是我目前使用这些 AI 代理时，偶尔感受到的那种疲惫，精神上的极度疲惫。

**Lex Fridman** `[02:44:31]`: By the way, when you&#8217;re racing, where, what&#8217;s the source of the exhaustion? Like-

> **译**：Lex Fridman：顺便问一下，你在赛车的时候，疲劳的来源是什么？比如——

**DHH** `[02:44:34]`: It&#8217;s physical. It&#8217;s just&#8230; I mean, I bet it&#8217;s the same thing with jujitsu, right? Like, it&#8217;s actually satisfying to feel exhausted. It feels like you&#8217;ve applied yourself. And I feel that with the mental exhaustion you can get from agents.

> **译**：这是身体上的。这只是……我的意思是，我敢打赌练柔术也是这样，对吧？就像，感到筋疲力尽其实挺满足的。你会觉得你已经全力以赴了。而我觉得从 AI 代理那里也能获得这种精神上的疲惫。

**Lex Fridman** `[02:44:48]`: Are you also mentally drained from racing?

> **译**：你赛车也会觉得精神耗尽吗？

**DHH** `[02:44:49]`: Yes. If you drive in difficult conditions, especially if you drive in the rain, where you&#8217;re constantly managing the thing right at the knife&#8217;s edge. But most of the time, I just enjoyed the physical exhaustion.

> **译**：是的。如果你在困难条件下开车，特别是如果在雨中开车，你需要时刻在刀刃上精准操控这辆车。但大多数时候，我只是享受这种体力上的疲惫。

**Lex Fridman** `[02:45:01]`: And here, with the multitask switching, I do find that, like, I get really exhausted, and I think it&#8217;s because I&#8217;m thinking a lot. &#8216;Cause, like, you&#8217;re basically-

> **译**：而在这种多任务频繁切换的情况下，我确实发现自己会非常疲惫，我想这是因为我一直在思考。因为，基本上——

**DHH** `[02:45:13]`: That&#8217;s exactly it.

> **译**：完全就是这样。

**Lex Fridman** `[02:45:14]`: &#8230;there&#8217;s no, like passive low energy thinking.

> **译**：……没有那种被动的低能量思考。

**DHH** `[02:45:18]`: No.

**Lex Fridman** `[02:45:18]`: You&#8217;re like-

> **译**：你就像是——

**DHH** `[02:45:19]`: There&#8217;s no coasting

> **译**：没有轻轻松松地滑行。

**Lex Fridman** `[02:45:19]`: &#8230; problem.

> **译**：……解决问题。

**DHH** `[02:45:20]`: There&#8217;s no coasting.

> **译**：没有轻轻松松地滑行。

**Lex Fridman** `[02:45:21]`: Solve problem, next problem, solve problem, and you&#8217;re really thinking.

> **译**：解决一个问题，下一个问题，解决问题，你真的在深度思考。

**DHH** `[02:45:25]`: It&#8217;s funny. It&#8217;s actually very similar with racing. There&#8217;s some tracks, like Le Mans, where you get time to relax. There&#8217;s the Mulsanne straights where it&#8217;s kinda long. You&#8217;re going fast, but in a straight line, you can take a breath. And then there are other tracks where it&#8217;s just coming full on all the time, and you don&#8217;t have any moment to relax, and you stumble out of the car after an hour in each, and it&#8217;s very different how exhausted you are. And this is exactly what I&#8217;m finding with the agents too, that when you&#8217;re running at max human capacity- &#8230; you&#8217;re just constantly in a corner.

> **译**：这很有趣。其实赛车也是这样。有些赛道，比如勒芒，你有时间放松。比如慕尚直道，它相当长。你开得很快，但在直线上，你可以喘口气。然后还有一些赛道，它全程都处于全速压榨状态，你没有任何放松的时刻，每开一小时跌跌撞撞地下车后，疲惫的程度是完全不同的。这正是我在 AI 代理身上发现的情况，当你以人类的极限运力运转时——你就会不断处于进退维谷的死角中。

**Lex Fridman** `[02:45:57]`: Do you think people are in danger of burnout?

> **译**：你觉得人们有职业倦怠的危险吗？

**DHH** `[02:46:01]`: I think the moment we&#8217;re in right now is gonna pass. That this need to&#8230; It&#8217;s not a babysitting motion, but constant interaction with the agents is gonna fade. I&#8217;m, from what I&#8217;ve seen on Omarchy, I think we can automate a ton of the development and debugging of the system- &#8230; to the point where I can just review that email once a day, and then make the decisions once a day. Yep, goes, no, goes, in, out, and whatever. We&#8217;re not there yet, but I think we&#8217;re gonna get there.

> **译**：我认为我们现在所处地这个时刻将会过去。这种对……这倒不是说像当保姆，但这种与代理的持续互动将会减弱。从我在 Omarchy 上看到的经验，我认为我们可以将系统的大量开发和调试自动化——自动化到我一天只需要审查一次那个邮件，然后一天做一次决策。行，放行；不，拒绝；进，出，诸如此类。我们还没到那一步，但我认为我们会到达那一步。

**Lex Fridman** `[02:46:36]`: Well, can you sort of, like, empathize with the feeling that, say, a young person sitting in San Francisco, everybody around them is not sleeping. They&#8217;re obsessed. They&#8217;re programming nonstop. And there&#8217;s this kinda sense that AGI is gonna be here any minute. There&#8217;s, everybody knows somebody who&#8217;s made millions of dollars because they sold a startup. And so there&#8217;s a kinda feeling like you shouldn&#8217;t be sleeping. You should be constantly managing agents and programming and building, and that feels like a moment in time we&#8217;ll look back at.

> **译**：嗯，你能不能感同身受那种感觉，比如说，一个坐在旧金山的年轻人，周围所有人都不睡觉。他们很痴迷。他们不间断地编程。有一种感觉，仿佛 AGI 马上就要到来。每个人都认识某个人，因为卖掉了一家初创公司而赚了几百万美元。所以会有一种感觉，觉得你不应该睡觉。你应该一直在管理代理、编程和构建，感觉这是一个我们会回首铭记的历史时刻。

**DHH** `[02:47:14]`: It&#8217;s the birth of a new paradigm. It&#8217;s always messy.

> **译**：这是一个新范式的诞生。它总是很混乱。

**Lex Fridman** `[02:47:16]`: It&#8217;s always messy.

> **译**：总是很混乱。

**DHH** `[02:47:17]`: It&#8217;s always exhausting. There&#8217;s no other way around that. And by the way, hasn&#8217;t San Francisco always been like this? I remember the dotcom boom years, and everyone was just the same, and then it was all mobile, and before that it was the gold rush. So I think that&#8217;s probably- &#8230; just San Francisco. It attracts- &#8230; the kind of individuals-

> **译**：总是令人精疲力竭。这是无法避开的。而且话说回来，旧金山不一直都是这样吗？我记得互联网泡沫时期，每个人都一样，然后是移动互联网时代，再之前是淘金热。所以我想这大概——这只是旧金山。它吸引着——那种类型的个体——

**Lex Fridman** `[02:47:33]`: The dreamers.

> **译**：梦想家。

**DHH** `[02:47:34]`: &#8230; who would think, &#8220;I don&#8217;t have time to sleep.&#8221; I&#8217;ve not been on that track, generally speaking, but I will admit that the last three months have felt more exhausting than any other project I&#8217;ve done in the last five years, since the Hey launch. That was the last time we had a crazy exhausting launch.

> **译**：……会觉得“我没有时间睡觉”。总的来说，我没有走那条路，但我承认，过去三个月让我感觉比过去五年里我做的任何项目都要累，自从 Hey 发布以来。那是我们上次经历疯狂疲惫的发版。

**Lex Fridman** `[02:47:55]`: Do you think you can keep going at this pace?

> **译**：你觉得你能保持这个节奏继续下去吗？

**DHH** `[02:47:57]`: No, no, no, no, no. This is not sustainable at all.

> **译**：不，不，不，不，不。这根本不可持续。

**Lex Fridman** `[02:47:59]`: Okay.

> **译**：好吧。

**DHH** `[02:48:00]`: But I also, I can see the end of the tunnel.

> **译**：但我能看到隧道的尽头。

**DHH** `[02:48:02]`: Because the automation, which by the way, everyone is building. This is so hilarious. Like, everyone is building their little gas town, their little agent coordination, their setup. This is all gonna be solved. We&#8217;re not all gonna have to build our own coordination harnesses. Of course we&#8217;re not. And in fact, I&#8217;m a little surprised that it&#8217;s gone this long, that there&#8217;s not more of it has been sucked up by the major labs. You&#8217;d think that they&#8217;d just built this stuff in. But some of it is also this is what a new domain looks like. I remember for a hot moment when JavaScript kind of came to realize its own power, and there was basically a new JavaScript framework every five minutes, right? Like, a lot of churn. This is what happens at the advent of a new paradigm.

> **译**：因为自动化，顺便说一句，每个人都在构建自动化。这太搞笑了。就像，每个人都在构建他们的小镇（gas town）、他们的小型代理协调系统、他们的设置。这一切都会被解决。我们不会全员都去构建自己的协调控制框架（coordination harnesses）。当然不会。事实上，我有点惊讶这已经持续了这么久，为什么主流实验室没有吞噬更多的这方面成果。你本以为他们会直接把这些东西内置进去。但其中一部分原因也是，这就是一个新领域应有的样子。我记得有一阵子，当 JavaScript 开始意识到自身的力量时，基本上每五分钟就会出现一个新的 JavaScript 框架，对吧？有很多混乱。这就是新范式诞生时发生的事情。

**DHH** `[02:48:41]`: So I think it&#8217;s natural, and I think it&#8217;s gonna settle down, and I can already see the light at the end of the tunnel. So I don&#8217;t mind a sprint. In fact, I welcome it now. I like this notion that most time is calm, but then occasionally you gotta climb a mountain.

> **译**：所以我认为这是很自然的，而且我认为它会平静下来，我已经能看到隧道尽头的曙光了。所以我不介意冲刺。事实上，我现在很欢迎它。我喜欢这种理念：大部分时间是平静的，但偶尔你得去爬一座山。

**Lex Fridman** `[02:48:56]`: If we look back to the DHH a year ago, what advice would you give to that guy?

> **译**：如果我们回看一年前的 DHH，你会给那个家伙什么建议？

**DHH** `[02:49:03]`: I wouldn&#8217;t wanna spoil it.

> **译**：我不想剧透。

**Lex Fridman** `[02:49:04]`: Okay.

> **译**：好吧。

**DHH** `[02:49:04]`: What a thriller that this has been. I mean, if you would&#8217;ve scripted this, I&#8217;d be like, &#8220;This is so far-fetched. Get out of here. Unbelievable,&#8221; right? I wouldn&#8217;t wanna know anything. The fact that this rollercoaster and this acceleration has been absorbed in real time by everyone, no one knew, right? Like, some had premonitions that were a little better than others, but no one knew, not exactly the way- &#8230; it was gonna go and how fast it was gonna take off. I mean, it&#8217;s, it&#8217;s the show of a lifetime. I mean, the meme cinema- &#8230; absolutely applies-

> **译**：这是一部多么惊悚的大片啊。我的意思是，如果你写过剧本，我会说：“这太离谱了。走开。难以置信，”对吧？我什么都不想知道。事实上，这场过山车般的狂飙被每个人实时吸收了，没有人知道，对吧？有些人有一些比别人稍好一点的预感，但没有人知道——它会以怎样的方式、以多快的速度腾飞。我的意思是，这是，这是人生难得一见的大戏。模因电影院的说法——绝对适用——

**Lex Fridman** `[02:49:41]`: Yeah, it&#8217;s incredible.

> **译**：是的，太不可思议了。

**DHH** `[02:49:42]`: &#8230; to this moment.

> **译**：……于此时此地。

**Lex Fridman** `[02:49:43]`: That said, what do you think DHH from a year from now will be like? I mean, what are the possible versions?

> **译**：话虽如此，你觉得一年后的 DHH 会是什么样？我的意思是，有哪些可能的发展版本？

**DHH** `[02:49:52]`: That all our dreams are coming true. Like, this is the AI maximalist abundance argument. That once Elon&#8217;s robots have the level of intelligence and AGI that I&#8217;m experiencing on some of this development stuff, the world is gonna be so unrecognizably different that we can&#8217;t even imagine it. Now, I don&#8217;t spend any time thinking about that because I think that is the way to the AI psychosis. So therefore, I just immerse myself in the moment and get absolutely the maximum out of it, and-

> **译**：我们所有的梦想都成真了。就像，这就是 AI 极繁主义的丰饶论点。一旦马斯克的机器人拥有了我在某些开发工作中体验到的那种智能和 AGI 水平，世界将会变得面目全非，以至于我们甚至无法想象。现在，我不会花任何时间去想这个，因为我认为那是通往 AI 精神错乱的道路。因此，我只是沉浸在当下，从中榨取绝对最大的价值，然后——

**Lex Fridman** `[02:50:29]`: Just have fun.

> **译**：尽情享受乐趣。

**DHH** `[02:50:30]`: Just have fun. I mean, I get it why people are finding this exhausting. Just keeping up. Not even using agents, just, like, being like, &#8220;What&#8217;s the latest model? What tool are we using now? Is it TMox? Is it a Herder? Is it none of it? Is it agents?&#8221; Whatever. I get it, but I also again think we should be so blessed. You are alive in this moment where decades are happening- &#8230; in weeks.

> **译**：DHH：享受当下吧。我明白为什么人们会觉得这让人精疲力竭，光是要跟上节奏就很难了。甚至都不用说使用 AI 代理，光是去想“最新模型是什么？我们现在在用什么工具？是 TMox 还是 Herder？还是都不是？是 AI 代理吗？”之类的。不管怎样，我懂这种感觉，但我也同样认为我们应该感到庆幸。你正经历这样一个时代，几十年的变化在几周内就能发生。

**Lex Fridman** `[02:50:54]`: Quick bathroom break.

> **译**：Lex Fridman：上个洗手间。

## AI video generation and filmmaking

<figure>
  <img src="assets/studio-2.jpg" alt="Lex Fridman Podcast #501 · 深度对谈演播室实景（David Heinemeier Hansson (DHH) / Lex Fridman）">
  <figcaption>现场实景：<strong>Lex Fridman Podcast #501 · 深度对谈演播室实景（David Heinemeier Hansson (DHH) / Lex Fridman）</strong></figcaption>
</figure>

**Lex Fridman** `[02:50:57]`: I&#8217;ve been generating a lot of video recently with Higgsfield, and so they became a sponsor. Created a racing video. Wanted to get your opinion on it.

> **译**：Lex Fridman：我最近用 Higgsfield 生成了大量视频，所以他们成了赞助商。我还做了一个赛车视频，想听听你的看法。

**DHH** `[02:51:06]`: Oh, yeah? Oh, let me see. Let me see.

> **译**：DHH：哦，是吗？哦，让我看看，让我看看。

**Lex Fridman** `[02:51:08]`: To see-

> **译**：Lex Fridman：看看……

**DHH** `[02:51:10]`: If they downshift on a straight like they do in the movies, I&#8217;ll call it out. That is the worst. Let me see.

> **译**：DHH：如果他们在直道上像电影里那样降档，我可要吐槽了。那简直糟透了。让我看看。

**Lex Fridman** `[02:51:16]`: Yeah, see if-

> **译**：Lex Fridman：对，看看……

**DHH** `[02:51:18]`: Oh, that&#8217;s a real clip

> **译**：DHH：哦，那是真实的剪辑片段吗？

**Lex Fridman** `[02:51:19]`: &#8230; this is fully AI generated. So first it goes-

> **译**：Lex Fridman：……这完全是 AI 生成的。所以首先它会……

**DHH** `[02:51:21]`: Wait, what? This is AI? Shit, that&#8217;s my suit. That&#8217;s my car.

> **译**：DHH：等等，什么？这是 AI？靠，那是我的赛车服，那是我的车。

**Lex Fridman** `[02:51:28]`: Lights go green on a street that never sleeps.

> **译**：Lex Fridman：在永不熄灯的街道上，绿灯亮起。

**DHH** `[02:51:35]`: Oh, my God.

**Lex Fridman** `[02:51:36]`: Do an audio-

> **译**：Lex Fridman：做一段音频……

**DHH** `[02:51:37]`: Are you kidding me?

> **译**：DHH：你在开玩笑吧？

**Lex Fridman** `[02:51:39]`: But they never came. Is it good? I got a bad case.

> **译**：Lex Fridman：但它们从未出现。这好吗？我这情况可不妙。

**DHH** `[02:51:44]`: I mean, it&#8217;s crazy. You really have to notice in the&#8230; Like, that car didn&#8217;t have headlights on and the other one did. And that looked like a 60-year-old version of me. But holy crap, the&#8230; Wow, that was crazy.

> **译**：DHH：我是说，这太疯狂了。你真的得注意……比如，那辆车没开车灯，而另一辆开了。而且那看起来像 60 岁版本的我。但天哪，那……哇，这太疯狂了。

**Lex Fridman** `[02:52:03]`: So there&#8217;s parallels here to programming because if you do just straight video generation with no human in the loop- &#8230; you get a lot of weird artifacts- &#8230; and so on, and you can&#8217;t really do&#8230; So they do and I highly recommend people go to the Higgsfield YouTube. They have full 90-minute original movies.

> **译**：Lex Fridman：所以这和编程有相似之处，因为如果你直接进行纯视频生成而不让人类参与其中，你就会得到很多奇怪的伪影等等，而且你无法真正做到……所以他们会这样做，我强烈建议大家去看看 Higgsfield 的 YouTube 频道。他们有整整 90 分钟的原创电影。

**DHH** `[02:52:22]`: Wow.

**Lex Fridman** `[02:52:22]`: And, like, I can&#8217;t look away. It&#8217;s really cool. &#8216;Cause it used to be that it&#8217;s just, like, something that just feels like trailers. Like advertisements for something.

> **译**：Lex Fridman：而且，我简直移不开视线。真的很酷。因为过去这感觉只像是预告片，就像某种广告。

**DHH** `[02:52:32]`: Yes, yes.

**Lex Fridman** `[02:52:32]`: This is actually telling stories, like, people&#8217;s faces and they&#8217;re talking and you&#8217;re like, you&#8217;re drawn in. It&#8217;s not quite where programming is. And so the question is how do you integrate the human into the loop of the filmmaking process? So you have to create the people, and they&#8217;re- &#8230; they have to be kept consistent. And then for the images that are kinda like feeding the thing in the creation process, you have to correct through prompting things that don&#8217;t feel right. Because when you go from image to video, the stuff that doesn&#8217;t feel right will be-

> **译**：Lex Fridman：而这实际上是在讲故事，比如人们的脸在交谈，你会觉得被吸引进去了。这和编程还不太一样。所以问题是，你如何将人类融入电影制作的闭环中？你必须创造出人物，并且他们必须保持连贯。然后对于那些在创作过程中有点像给系统喂料的图像，你必须通过提示词来纠正那些感觉不对的地方。因为当你从图像过渡到视频时，感觉不对的东西将会……

**DHH** `[02:53:11]`: It&#8217;s gonna be zoomed up, right?

> **译**：DHH：会被放大，对吧？

**Lex Fridman** `[02:53:12]`: That&#8217;s the stuff that&#8217;s- &#8230; going to really create- &#8230; the non-realistic stuff. The question I had for you is, like, do you think outside of programming, can you apply lessons from programming to video creation, to art?

> **译**：Lex Fridman：那就是真正会产生……那些非真实感东西的根源。我给你的问题是，除了编程之外，你认为你能把编程的经验应用到视频创作和艺术中吗？

**DHH** `[02:53:27]`: It&#8217;s a good question because I think good art is very dependent on the same thing that good software is depending on: having a vision, having a cohesive idea of what you wanna create. How is it different? How is it novel? How is it going to appeal to people? But I&#8217;m not sure that the creative instincts transfer quite as well. I don&#8217;t know that I would have the creative insights to come up with good video prompts that would create compelling content. But it&#8217;s funny because I have actually, on TikTok, there&#8217;s this guy, I&#8217;m trying to remember, Goblin something. That creates these&#8230; They are shorts, but not super short, maybe a couple minutes, of really interesting sci-fi vignettes. And I think the guy is actually working on a feature length video right now.

> **译**：DHH: `这是一个很好的问题，因为我认为优秀的艺术在很大程度上取决于优秀软件所依赖的同一样东西：拥有愿景，对你想创造的东西有清晰连贯的想法。它有什么不同？它有什么新颖之处？它将如何吸引人们？但我不太确定创意直觉是否能那么完美地迁移。我不知道自己是否有足够的创意洞察力来想出好的视频提示词以创作出引人入胜的内容。但有趣的是，我实际上在 TikTok 上看到过这个人，我正在努力回想，好像叫 Goblin 什么的。他创作了这些……它们是短片，但又不是超级短，大概几分钟，是非常有趣的科幻小短片。我想这个人现在实际上正在制作一部长片。

**DHH** `[02:54:20]`: And I think that this is one of those abundance moments. There are creative people with that vision all over the place, especially in a genre like film, where before it required a $200 million budget to create, I don&#8217;t know, a sci-fi movie. Now suddenly, with AI, if you have the right vision for it, you can do that in your bedroom. Now, that story&#8217;s been told quite a few times in other domains. It used to be true that if you wanted to record a studio album, well, you needed a studio, and you needed to book that. And now you can record at home on your laptop, and you can do a lot of these things, right? So we&#8217;ve had this democratization process happen with plenty of other domains, but film seems to be one of the last ones.

> **译**：DHH：我认为这也是一个充满丰饶的时刻。到处都有具备这种愿景的创意人才，尤其是在电影这样的流派中，过去创作一部科幻电影需要 2 亿美元的预算。而现在突然之间，有了 AI，如果你有正确的愿景，你就可以在卧室里完成。当然，这种故事在其他领域已经被讲过很多次了。过去，如果你想录制一张录音室专辑，你需要一个录音室并进行预定。现在你可以在家里用笔记本电脑录制，你可以完成很多这样的事情，对吧？所以我们在很多其他领域都经历过这种民主化进程，而电影似乎是最后的几个领域之一。

**Lex Fridman** `[02:55:04]`: And it&#8217;s the one that makes, like, me and a lot of people feel weird, right? Like-

> **译**：Lex Fridman：而且这正是让我和许多人感觉有些微妙的领域，对吧？就像……

**DHH** `[02:55:11]`: Oh, I&#8217;m super excited &#8217;cause I think it&#8217;s-

> **译**：DHH：哦，我超级兴奋，因为我认为……

**Lex Fridman** `[02:55:13]`: I mean, you-

> **译**：Lex Fridman：我的意思是，你……

**DHH** `[02:55:13]`: There&#8217;s so much garbage being produced right now. It&#8217;s the same argument with the slop, right? So people for a second were worried about slop in programming, and I was telling them, like, &#8220;Have you seen the human slop? It&#8217;s also pretty bad.&#8221; And I think if it comes to studio entertainment, I mean, the bar is pretty low, right? Like, the number of great movies I&#8217;ve been dying to see over the past, say, five years, not been a particularly high number.

> **译**：DHH：现在产出的垃圾太多了。这就跟关于平庸之作（slop）的争论一样，对吧？所以人们曾有一段时间担心编程领域会出现大量平庸的代码，而我当时告诉他们：“你们见过人类产出的垃圾吗？其实也挺糟糕的。”我认为如果说到录像厅娱乐，我的意思是，门槛其实很低，对吧？过去五年左右我一直渴望观看的伟大电影数量，其实并不是特别多。

**Lex Fridman** `[02:55:42]`: Yeah, the video models are just, they&#8217;re able to create incredibly realistic facial expressions.

> **译**：Lex Fridman：是的，视频模型就是能够创造出极其逼真的面部表情。

**DHH** `[02:55:51]`: Yes.

**Lex Fridman** `[02:55:51]`: I mean, I- it just might change the nature of film. I think they&#8217;re m- I m- I guess my hope would be that video games and film kind of merge, and that film can become interactive.

> **译**：Lex Fridman：我的意思是，这可能会改变电影的本质。我想它们……我猜我的希望是电子游戏和电影能够某种程度上融合，电影能够变得具有交互性。

**DHH** `[02:56:06]`: Like the malleable operating system, having the malleable narrative, having malleable entertainment, that man, Game of Thrones, what if we could just forget the last four episodes of slop that was produced-

> **译**：DHH：就像可塑的操作系统一样，拥有可塑的叙事，拥有可塑的娱乐。天哪，《权力的游戏》，如果我们能直接忘掉最后那四季拍出来的垃圾……

**Lex Fridman** `[02:56:20]`: We were sure

> **译**：Lex Fridman：我们确信……

**DHH** `[02:56:21]`: &#8230; and then AI- &#8230; comes up with- &#8230; I don&#8217;t know- &#8230; maybe 100 different variations, and someone else watches that, and I get the version that actually finishes off that show in a way that&#8217;s fitting.

> **译**：DHH：然后 AI 想出……我不知道……也许 100 种不同的变体，其他人看的是那一版，而我得到的是真正以一种恰当的方式为该剧画上句号的版本。

**Lex Fridman** `[02:56:34]`: Yeah. Something tells me an individual creator would not create those la- would, would create a different ending for Game of Thrones.

> **译**：Lex Fridman：是的。总觉得独立创作者不会创作出那些……会为《权力的游戏》创造一个不同的结局。

**DHH** `[02:56:40]`: Oh, for sure. Right? And more just to make the argument that talk about human slop. That was an absolute atrocious ending to perhaps one of the greatest pieces of movie history, I was about to say, but series history, right? It was so good, and it was actually a compelling argument for the fact that you need that strong vision. And as soon as those showrunners had to go without a script, it went off the rails.

> **译**：DHH：哦，那是当然的，对吧？更不用说去争论什么是人类产出的垃圾了。对于可以说是历史上最伟大的——我本来想说是电影史，但应该是剧集史上——最伟大的作品之一来说，那绝对是一个极其惨绝人寰的结局。它曾经那么棒，这实际上有力地证明了你需要那种强有力的愿景。而一旦那些剧集运作人不得不在没有剧本的情况下继续时，它就彻底脱轨了。

**Lex Fridman** `[02:57:10]`: Do you think&#8230; You&#8217;ve mentioned AGI. Do you think we&#8217;ve actually achieved AGI?

> **译**：Lex Fridman：你认为……你提到了 AGI。你认为我们真的已经实现 AGI 了吗？

**DHH** `[02:57:14]`: No, not in the general definition that it&#8217;s in all the things. But have I seen AGI in these glimmers? Absolutely. Especially over the last three months, I&#8217;ve seen things where I was thinking to myself, like, &#8220;How would AGI look different from this?&#8221;

> **译**：DHH：没有，按它无所不在的广义定义来说算不上。但我从这些微光中看到AGI了吗？绝对看到了。尤其是过去三个月，我看到了一些情景，当时我在心里想：“AGI的表现还能有什么不同？”

**Lex Fridman** `[02:57:34]`: Right.

> **译**：Lex Fridman：对。

**DHH** `[02:57:34]`: What, what more could there be? And I mean, I can quibble at the margins, but on the big picture, I&#8217;ve seen it able to do these long run tasks and coordinate these multiple aspects of it that we&#8217;re so far beyond that early moment where I&#8217;m telling it, &#8220;Go do this, package that.&#8221; And now it can carry out a whole task from these vague instruction. That feels very AGI-like, and that&#8217;s what&#8217;s so inspiring about the moment because you catch these glimmers. And then you go, &#8220;What if everything was like that?&#8221;

> **译**：DHH：还能有什么更多可能？我的意思是，细节上我或许可以挑剔，但在宏观上，我看到它能够执行这些长周期任务，并协调各个方面的事务，这已经远远超越了早期那种我告诉它“去干这个、把那个打包”的阶段。现在，它可以根据这些模糊的指令完成整个任务。这感觉非常像AGI，这也是这个时代最鼓舞人心的地方，因为你捕捉到了这些微光。然后你会想：“如果一切都像这样会怎样？”

**Lex Fridman** `[02:58:12]`: Doesn&#8217;t programming basically unlock the everything? So you can write a pro- like it can generate the program that does the everything.

> **译**：Lex Fridman：编程基本上不是解锁了一切吗？所以你可以写一个程序——或者说它可以生成能做到一切的程序。

**DHH** `[02:58:20]`: So, this is&#8230; I&#8217;m in that meta phase right now. So I&#8217;m building this Amabot system that&#8217;s managing the development of Omarchy, and I&#8217;m using AI to build the bot. And I&#8217;m seeing that recurrent loop where I started it on, like, &#8220;This is what I want. I want you to be able to have these isolated VM workers and so forth,&#8221; and then it can do the self iteration. Then it starts running it. It starts noticing its failures. It starts optimizing it. And a lot of that system, Amabot in particular, AI has driven the majority of the design decisions. Like, I had some vague ideas of where I wanted. I wanted to use this brains and hands pattern where the model is running from where the code is executing-

> **译**：DHH：所以，这就是……我现在正处于这种元阶段。因此，我正在构建这个 Amabot 系统，用来管理 Omarchy 的开发，而且我正在用 AI 来构建这个机器人。我看到了那种递归循环，我最初给它的指令类似于：“这就是我想要的。我希望你能够拥有这些隔离的 VM 工作进程等等，”然后它就可以进行自我迭代。接着它开始运行，并开始注意到自身的失败，开始对其进行优化。在这个系统的很多部分，特别是 Amabot，AI 驱动了绝大多数的设计决策。比如，我当时对方向有一些模糊的想法。我希望使用这种“大脑与手”的模式，即模型运行在代码执行的地方之外——

**DHH** `[02:59:00]`: &#8230; which is actually a really interesting pattern. Again, Toby alerted me to that, where you have a coordinator that runs the model- &#8230; but it&#8217;s manipulating a safe VM where any untrusted code you&#8217;re pulling down from pull requests or issues or whatever can&#8217;t contaminate the model. And even in that loop, I keep seeing it catch itself, spotting vulnerabilities, where it&#8217;s like, &#8220;Oh, I actually just took some feedback from a test run. If a clever attacker had embedded a malicious payload in the response of the test run, that could have polluted something. I took it for good thing. I better start treating that as outside data.&#8221; And you just go like, it is just&#8230; I get why San Francisco is so obsessed with fast takeoff- &#8230; because clearly they&#8217;ve seen this 100 times- &#8230; more.

> **译**：DHH：——这其实是一个非常有趣的模式。同样，托比（Toby）提醒了我这一点，你拥有一个运行模型的协调器……但它在操纵一个安全的虚拟机（VM），因此你从拉取请求（PR）、Issue 或其他地方拉取的任何不受信任的代码都无法污染模型。即使在这个循环中，我也一直看到它自我纠正、发现漏洞，它会说：“哦，我刚才其实采用了一些测试运行的反馈。如果一个聪明的攻击者在测试运行的响应中嵌入了恶意载荷，那可能会污染某些东西。我之前把它当成好东西了，我最好开始把它当作外部数据来对待。”你就会觉得，这简直是……我理解为什么旧金山对快速起飞（fast takeoff）如此着迷了——因为他们显然已经看过这100次——甚至更多。

**DHH** `[02:59:56]`: They&#8217;ve seen it with all the models that are in- &#8230; training now, and we keep getting these little glimpses, like the security breach with Hugging Face, where OpenAI was training this model, and the model starts inventing ways, essentially sending smoke signals to itself through embedding messages in a package manager, where you just go like, first, that&#8217;s damn clever. Second, okay, that&#8217;s also a little scary. And third, how amazing would this be if we could harness this level of intelligence- &#8230; and ingenuity towards productive ends? So this is the it&#8217;s so over, we&#8217;re so back pendulum that keeps swinging back and forth-

> **译**：DHH：他们从现在正在训练的所有模型中都看到了这一点，而且我们不断得到这些微小的惊鸿一瞥，就像 Hugging Face 的安全漏洞那样，当时 OpenAI 正在训练这个模型，而模型开始发明各种方法，本质上通过在包管理器中嵌入消息向自己发送“狼烟信号”，你会觉得：第一，这真他妈聪明；第二，好吧，这也有点吓人；第三，如果我们能够将这种水平的智能和创造力引导到建设性的目标上，那该有多惊人？所以这就是“一切都完了，我们又行了”的钟摆，一直在来回摆动——

**DHH** `[03:00:39]`: &#8230; that AI has just delivered that swing back and forth like nothing else. Like barely a, a week goes by where it has to swing one way, and then the next week it swings back the other way. Exhilarating.

> **译**：DHH：——而 AI 带来这种来回摆动的力度是无与伦比的。几乎没过几天，它就得往这个方向摆动，而到了第二周，它又往另一个方向摆动回来。令人振奋。

**Lex Fridman** `[03:00:52]`: I&#8217;m still at the stage where it makes me truly happy to see those moments of cleverness, and they&#8217;re becoming more and more frequent. Just kinda like seeing, oh, like first of all, at the very basic level, when a model gets it. I&#8217;ll say a basic prompt, you know, a request, and it doesn&#8217;t just do a dumb implementation. It deeply understands, and it&#8230; That was&#8230; That&#8217;s a, that&#8217;s always a beautiful thing. It&#8217;s almost like having a good, like, partner, like program.

> **译**：Lex Fridman：我仍然处于那种阶段：看到这些聪明的时刻会让我感到由衷的高兴，而且它们正变得越来越频繁。就像看到……首先，在非常基础的层面，当模型理解了意图时。我会说出一个基础的提示词，你知道的，一个请求，它不会只是做一个愚蠢的实现，而是能够深刻理解，并且它……那真是……那一直是一件美好的事。这几乎就像拥有一个优秀的、如同编程伙伴般的队友。

**DHH** `[03:01:22]`: That&#8217;s exactly what it is. That&#8217;s exactly why it&#8217;s so exhilarating and why, as we talked about before we started, it can sometimes be difficult to come out of hyperdrive. That&#8217;s also one of Toby&#8217;s terms here. That when you&#8217;re working directly just one-on-one with agents and you&#8217;re not looping in other humans, you go so fast, and when the agents are really understanding your intent, or even better, they revise and improve upon your intent to deliver something that was greater than what you asked for. And you&#8217;re doing this with 16 parallel threads. It can be quite difficult to come out of hyperdrive and have to deal with squishy humans. They just, they don&#8217;t think as fast. They don&#8217;t move as fast.

> **译**：DHH：事实正是如此。这正是它如此令人振奋的原因，也正如我们在开始录制前聊到的那样，有时很难从超驾状态（hyperdrive）中抽离出来。这也是托比的术语之一。当你直接与代理一对一地工作而不把其他人类卷入其中时，你的速度会变得极快；而当代理真正理解了你的意图，或者更棒的是，它们修正并提升了你的意图，交付出超越你所求的成果时，你正以 16 个并行线程进行着这一切。这时要退出超驾状态去应付那些软绵绵的人类，会变得相当困难。他们就是……他们的思维没那么快，行动也没那么快。

**DHH** `[03:02:08]`: And I mean, I&#8217;m trying mostly to make light of it, but you can also see a dark version of that where someone does end up in an AI psychosis where they&#8217;re not interested in other humans at all anymore. I mean, certainly don&#8217;t have that at all, but I do have this sensation at times where I&#8217;m really grateful for just the rush of just me and the agents. Like, can I just not talk to anyone else but agents- &#8230; for four hours? Like, that&#8217;s an incredible run.

> **译**：DHH：我的意思是，我尽量把这说得轻松一点，但你也能看到其中阴暗的一面，那就是有人最终陷入了 AI 精神失常（AI psychosis），他们对其他人类再也没有任何兴趣了。当然，我完全没有这种情况，但我有时确实会有这种感觉：我真的很感激只有我和代理在一起的那种冲劲。比如：我能不能连续四个小时除了代理之外谁也不理？——那真是一段不可思议的高效时光。

**Lex Fridman** `[03:02:38]`: Toby is such a fascinating human because he&#8217;s running a large company. So I would love to get insights of how AI&#8217;s being incorporated effectively in companies. Because, like, for me, humans are pretty slow. And so, and so there&#8217;s a temptation to, like, use AI for basically you know, AI running inside Slack, for example, or inside the Basecamp, whatever. And, like, collecting all the information about the human interaction, basically handholding the humans to speed up as much as possible. And like, and then at a certain point you&#8217;re like, wait, what is this human&#8230; What are each of us doing that&#8217;s not replaceable by AI? And that becomes, like, a scary kind of conversation because a lot of work is kind of replaceable.

> **译**：Lex Fridman：托比是一个如此迷人的人，因为他在运营一家大公司。所以我也很想了解 AI 是如何在公司中被高效整合的。因为对我来说，人类相当缓慢。因此，人们有一种诱惑去使用 AI ——基本上，让 AI 在 Slack 内部运行，或者在 Basecamp 内部运行，等等。并且，收集关于人类交互的所有信息，基本上是手把手地协助人类，以尽可能加快速度。然后到了某个特定时刻，你会想：等等，人类到底在做什么……我们每个人究竟有哪些工作是无法被 AI 取代的？这就变成了一种令人有点恐惧的对话，因为许多工作其实在某种程度上都是可被替代的。

**DHH** `[03:03:37]`: The irony here is it already was. So the number of fake email jobs that currently exist in this world is an absolute epidemic. And-

> **译**：DHH：这里的讽刺之处在于，它本来就已经是可以替代的了。在这个世界上现存的虚假电邮工作（fake email jobs）数量绝对是一场流行病。而且——

**DHH** `[03:03:46]`: &#8230; this, by the way, is not a new thesis. David Graeber wrote this wonderful piece, Bullshit Jobs, back in, I think it was maybe early 2010s. Based on a poll he did in the UK asking people, at that time, would&#8230; I think the question was something like, &#8220;Would it make a difference if you didn&#8217;t go to work?&#8221; For humanity, for mankind. And something like 30-some percent answered, &#8220;No, it wouldn&#8217;t.&#8221; That a third of workers thought that their job was fake, that it did not produce any worthwhile, valuable outcomes, neither for the community or society or maybe even the economy at all. And this was my argument since day one with startups. This was why we stayed a small company.

> **译**：DHH：顺便说一句，这并不是什么新论点。大卫·格雷伯（David Graeber）在，我想大概是2010年代初期，写过一篇非常棒的文章《毫无意义的工作》（Bullshit Jobs）。这是基于他在英国做过的一项民意调查，当时他询问人们，我想当时的问题大概类似于：“如果你不去上班，会有什么不同吗？对人类、对全人类而言。”大约有百分之三十几的人回答说：“不会，没有什么不同。”三分之一的劳动者认为他们的工作是虚假的，它没有产生任何有价值、有意义的成果，无论是对社区、对社会，甚至对经济可能都毫无益处。这也是我从第一天起对待初创公司的论点。这就是为什么我们一直保持一个小团队。

**DHH** `[03:04:39]`: This was why we didn&#8217;t want to take VC, because I was so skeptical of the idea that you could get hundreds of programmers, thousands of programmers to do something productive- &#8230; as a collective group.

> **译**：DHH：这就是为什么我们不想拿风险投资（VC），因为我深深怀疑这样一种观点：你能让数百名程序员、数千名程序员作为一个集体做出富有成效的事情。

**DHH** `[03:04:52]`: And I think what we&#8217;re seeing right now with some of the layoffs is a testament to that, not AI. It&#8217;s just that during the pandemic, a bunch of over-hiring went on, and now AI is a convenient excuse to slim down. But I do also think AI is going to expose some roles as just not being productive ways for humans to spend their time, and therefore we must come up with new ways of spending their time. And the one, again, I&#8217;m quoting Toby for the third time here, but anecdote that he shared me, or observation was, okay, let&#8217;s say we all&#8211; we lose half the jobs that are currently happening right now.

> **译**：DHH：而且我认为现在看到的有些裁员就是最好的证明，这跟AI无关。只是在疫情期间，许多公司过度招聘，现在AI成了精简人员的一个方便借口。不过我也认为，AI确实会暴露出某些职位并不是人类消磨时间的生产性方式，因此我们必须找到消磨时间的新方式。再次引用托比的话——这是我第三次引述他了——他分享的一个轶事或观察是，好吧，假设我们所有人都——我们失去了目前正在进行的近一半工作。

**DHH** `[03:05:34]`: Do you know that Formula 1 employs literally tens of thousands of people just to run cars around in a circle for spectators? Like, that has, that whole circus has no intrinsic value to society besides the spectacle it produces of amusement and entertainment. We just decided it would be really fun for these, what is it, 12 manufacturers to create these fast cars and constantly tweak their little aero improvements, and we will watch it, and we will spend literally billions of dollars doing it and employ tens of thousands of people towards an ultimately deeply frivolous activity.

> **译**：DHH：你知道吗，一级方程式（F1）仅仅为了让赛车在观众面前兜圈子，就雇用了成千上万的人？就像这场马戏团表演对社会没有任何内在价值一样，除了它所产生的消遣和娱乐奇观。我们只是觉得，让这12家制造商创造这些快车，并不断微调 their 小型空气动力学改进，我们会看着它们，花上数十亿美元并雇佣成千上万的人去做一件最终极其轻率的活动，这真的很有趣。

**DHH** `[03:06:17]`: So if we are liberated from a bunch of drudgery and fake email jobs, maybe we all get employed as F1 style engineers and drivers and mechanics and masseuses and the other 1,500 jobs that are involved in that, and we come up with new things. I think this is&#8230; Humans are very poor at imagining what exactly the future&#8217;s gonna be like.

> **译**：DHH：因此，如果我们从一堆苦差事和虚假的邮件工作中解放出来，也许我们都会受雇成为F1风格的工程师、车手、机械师、按摩师以及参与其中的其他1500种工作，并想出新的东西。我认为这是……人类非常不善于想象未来到底会是什么样子。

**Lex Fridman** `[03:06:40]`: Yeah. Imagine, imagine a future 100-plus years from now, where we look back at this whole span of history, thousands of years where humans worked.

> **译**：Lex Fridman：是的。想象一下，想象一个100多年后的未来，我们回头看人类工作的这整段历史、这数千年。

**DHH** `[03:06:52]`: Funny thing is we&#8217;re already doing that, right? Like, the number of fake email job people who sit on a chair all day long and type into a machine who don&#8217;t have hard physical labor would be unimaginable- &#8230; to folks in the 1800s, right? So the future is always already here, it&#8217;s just not evenly distributed.

> **译**：DHH：有趣的是，我们已经在这么做了，对吧？就像，那些整天坐在椅子上对着机器打字、没有艰苦体力劳动的虚假邮件工作者数量，对于19世纪的人们来说是不可想象的——对吧？所以未来总是已经在这里了，只是分布得不那么均匀。

**Lex Fridman** `[03:07:11]`: Unfortunately, as is always the case, the transformation of society required to go from one step to the other is going to have a lot of suffering. And potentially political turmoil and all that kind of stuff. Because you can imagine how many white collar jobs might be lost in this process.

> **译**：Lex Fridman：不幸的是，正如往常一样，从一个阶段过渡到另一个阶段所需的社会转型将会伴随着许多痛苦。以及潜在的政治动荡之类的事情。因为你可以想象在这个过程中会有多少白领工作消失。

**DHH** `[03:07:30]`: Yes. And I don&#8217;t think you should make light of that. I don&#8217;t think it&#8217;s funny. But I also do think it&#8217;s a necessary component of progress. And I think if we look back upon the Luddites or the folks working the fields, separation has a tendency to reduce empathy. So we have high empathy right now because we know people- &#8230; and we are people who are facing these challenges. But what is our empathy for the Luddites of the early 19th century? Would we wish that all garments were still made by hand weaving? No, we wouldn&#8217;t. We want the comfort and accessibility and convenience of being able to buy clothing off the rack. So we must suffer in the moment for future generations to live more prosperous.

> **译**：DHH：是的。而且我认为你不应该轻描淡写这一点。我不觉得这很有趣。但我也认为这是进步的必要组成部分。我想如果我们回顾卢德分子或在田里劳作的人们，离别往往会削弱同理心。所以我们现在有很高的同理心，因为我们了解人——而且我们就是面对这些挑战的人。但我们对19世纪初的卢德分子有什么同理心？我们会希望所有的服装仍然是用手织的吗？不，我们不会。我们希望能够买到成衣的舒适、易得和便利。因此，为了让后代过上更繁荣的生活，我们必须在当下承受痛苦。

**Lex Fridman** `[03:08:22]`: I-

**DHH** `[03:08:22]`: And that&#8217;s always been true.

> **译**：DHH：而且情况一直如此。

**Lex Fridman** `[03:08:23]`: &#8230; I think that&#8217;s actually the trick, is to push for progress but have deep compassion for the people who have to suffer. And that&#8217;s many of us. To suffer the transformation required to achieve that progress. And sometimes too often in places like Silicon Valley or so on, you can over-focus on, look, the kind of utilitarian view of things- &#8230; and look at the progress. But, you know, considering deeply each individual human that suffers because of that progress is important.

> **译**：Lex Fridman：……我认为这实际上是个秘诀，那就是推动进步，但对那些不得不承受痛苦的人抱有深深的同情。这也是我们中的许多人。去承受实现这一进步所需的转型痛苦。有时在硅谷等地，你可能会过度关注——看吧，那种功利主义的观点——并看着进步。但是，你知道的，深刻关怀每一个因该进步而遭受痛苦的个体人类是很重要的。

**DHH** `[03:09:00]`: I do think that suffering becomes more meaningful when you are suffering for a future someone in particular, like your kids.

> **译**：DHH：我确实认为，当你为某个特定的人（比如你的孩子）的未来而痛苦时，这种痛苦就变得更有意义了。

**DHH** `[03:09:08]`: And I think this is one of the great tragedies of the moment, is the falling birth rates are making it more difficult for people to be excited about a more prosperous future that is difficult to get to. Because if we&#8217;re planting trees of which our children will not sit in the shade, I don&#8217;t know, maybe we should just make some lumber and burn it all down, right? I think there&#8217;s a nihilism that can sneak into society much more easily when we are not DNA invested in the future, when we are not liable to our own offspring to propel forward. So I think these are bad trends to merge at the same time, that we have these falling birth rates and these problems with coupling, and the fact that we need to keep our chin up about the future and be&#8230;

> **译**：DHH：我认为这也是当下的巨大悲剧之一，不断下降的出生率使人们更难对一个难以到达的更加繁荣的未来感到兴奋。因为如果我们种下后代无法在树荫下乘凉的树，我不知道，也许我们应该砍些木材把它全烧了，对吧？我认为，当我们对未来没有基因投资、不对我们自己的后代负责以推动其前进时，一种虚无主义更容易潜入社会。所以我认为这些是不好的趋势在同一时间交织在一起，我们有不断下降的出生率和伴侣问题，以及我们需要对未来保持乐观并成为……

**DHH** `[03:10:11]`: I mean, you don&#8217;t even have to be excited about it in this literal ecstatic sense that I&#8217;m portraying here, but I think you should be hopeful, and I think you should be working towards that hope, and I think it&#8217;s much easier to do so when you have literal skin in the game.

> **译**：DHH：我的意思是，你甚至不必以我在这里描绘的这种字面狂喜的意义对它感到兴奋，但我认为你应该充满希望，我认为你应该为这份希望而努力，而且当你真正在其中投入利益时，要做到这一点容易得多。

## Fatherhood

**Lex Fridman** `[03:10:27]`: We&#8217;ve been talking about AI agents. Let&#8217;s talk about the human side. What do you love most about being a dad?

> **译**：Lex Fridman：我们一直在谈论AI智能体。我们来聊聊人性的一面。作为一个父亲，你最喜欢什么？

**DHH** `[03:10:36]`: That&#8217;s a good question. I think the overall love that expands from humans that derive directly- &#8230; from your lineage- &#8230; is very difficult to communicate because I was actually not a particularly big kids person prior to the arrival of my own. And now they are the most interesting people in the world. A lot of the time. Not always. Sometimes they&#8217;re also just assholes and so forth. But there&#8217;s been such a focus on, &#8220;Oh, kids are the worst. Look at all the things I can&#8217;t do. I can&#8217;t go out and drink. I can&#8217;t do this. I can&#8217;t do that.&#8221; Yeah, that&#8217;s called sacrifice, and sacrifice is meaningful when you&#8217;re doing it for something worthwhile. And what could be more worthwhile than literally the continuation of the human species?

> **译**：DHH：这是个好问题。我认为人类之间源于你血脉的爱——这种宏大的爱很难传达，因为在我的孩子出生之前，我其实并不是一个特别喜欢孩子的人。现在他们是世界上最有趣的人。很多时候。并非总是如此。有时他们也只是混蛋等等。但人们太过于关注，“哦，孩子是最糟糕的。看看我所有做不到的事情。我不能出去喝酒。我不能做这个。我不能做那个。”是的，这叫牺牲，当你为有价值的事情付出时，牺牲才是有意义的。还有什么比人类物种的延续更有价值的呢？

**DHH** `[03:11:31]`: And that you have a stake in that. Now, there&#8217;s also just the sheer joys of watching a human grow from a baby to a toddler to a teenager. My oldest has just become a teenager.

> **译**：DHH：而且你在这其中有切身利害。现在，还有看着一个人从婴儿成长为幼儿再到青少年的纯粹快乐。我的大儿子刚刚成为青少年。

**DHH** `[03:11:49]`: And I often talk to Jamie, my wife, about this, where the regret I would have of having missed that opportunity on the last day would just be total, unlike anything else. So I do think it is far more satisfying even in the moment that is normally portrayed. Again, as I say, there&#8217;s such a focus on all the ways they suck. &#8220;Oh, you don&#8217;t get to sleep,&#8221; or whatever. &#8220;They&#8217;re annoying. They&#8217;re ungrateful.&#8221; Yeah, yeah, these things are all true, but the sense of meaning you get from it is unparalleled. And I&#8217;m excited about a lot of things. I love building things, and I love hobbies, and I love all sorts of stuff. But creating life with another human that you love is literally the peak experience of being on the planet.

> **译**：DHH：我经常和我的妻子杰米谈论这件事，如果在最后一天错过这个机会，我会有多么遗憾，那将是彻底的遗憾，不同于任何其他事情。所以我确实认为，它甚至比通常所描绘的当下要满足得多。再次如我所说，人们太过于关注他们糟糕的所有方面。“哦，你没觉睡，”或者诸如此类。“他们很烦人。他们不懂感恩。”对，对，这些都是真的，但你从中获得的意义感是无与伦比的。我为很多事情感到兴奋。我喜欢建造东西，我喜欢爱好，我喜欢各种各样的东西。但与你爱的人类共同创造生命，真的是身处这个星球上的巅峰体验。

**Lex Fridman** `[03:12:48]`: What do you think about them coming up in this world full of AI? Is it totally diff- It feels like, maybe I just sound like an old man on a porch, but it feels like a very different world. So I grew up before the internet, but even the internet doesn&#8217;t feel like as big of a transformation as this.

> **译**：Lex Fridman：你如何看待他们在一个充满AI的世界里成长？这完全不—感觉就像，也许我听起来像个坐在门廊上的老头，但感觉这是一个非常不同的世界。我是互联网出现之前长大的，但即使是互联网感觉也没有这么大的变革。

**DHH** `[03:13:10]`: No. But there&#8217;s been bigger transformations. I mean, imagine growing or being born in like 1880. Imagine seeing the First World War and the Second World War. Imagine seeing the airplane, the radio- &#8230; television. I mean, the transformation, and I think Peter Thiel makes this argument, that basically nothing has happened in the physical world in quite a long time. We&#8217;ve been stagnant. All the development has been in the digital realm. And as important as that is, it&#8217;s actually not as consequential as we like to believe it is. Maybe AI will be that thing that is more consequential. It does seem to point that way. But there are other humans at other times who have lived through-

> **译**：DHH：没有。但历史上发生过更大的变革。我的意思是，想象一下在1880年左右长大或出生。想象一下经历第一次世界大战和第二次世界大战。想象一下看到飞机、收音机……电视。我的意思是，这种变革——我想彼得·蒂尔（Peter Thiel）提出过这样的观点，即基本上实体世界在相当长的一段时间里没有什么变化。我们一直处于停滞状态。所有的发展都发生在数字领域。尽管这很重要，但它实际上并不像我们愿意相信的那样具有决定性。也许人工智能会成为那种更具决定性的事物。它确实有这种指向。但在其他时代，也有其他人类经历过……

**DHH** `[03:13:54]`: &#8230; transitions that for them certainly would feel as momentous as what we&#8217;re living through. And I think having that sense of history, that you&#8217;re not that special in your sense of worries, in your anxieties. This was one of the great revelations of discovering the stoic writings. You have these guys 2,500 years ago dealing with very familiar dilemmas and challenges in their life, and recognizing that we&#8217;re not so special in that regard, I think is a great liberation. Because then you think, &#8220;Okay, well, we have whatever, 200,000 years of human development before us, and they somehow made it through.&#8221;

> **译**：DHH：……那些对他们而言无疑会感觉如我们正在经历的时代一般重大的转型。我认为，拥有那种历史感——即你在担忧和焦虑感中并非那么特殊——是发现斯多葛学派著作的一大启示。你有这些生活在2500年前的人们，在应对他们生活中非常熟悉的困境和挑战，认识到我们在这一点上并非那么特殊，我认为这是一种极大的解放。因为那样你会想，“好吧，我们前方无论如何还有大约20万年的人类发展，而他们不知怎么地熬过来了。”

**Lex Fridman** `[03:14:37]`: Yeah. And-

> **译**：Lex Fridman：对。而且——

**DHH** `[03:14:39]`: We will make it through.

> **译**：DHH：我们会熬过去的。

**Lex Fridman** `[03:14:40]`: &#8230; the thing that makes life worthwhile is basically the same today as it was-

> **译**：Lex Fridman：……让生活值得过的东西，基本上今天和……

**DHH** `[03:14:45]`: Yes. Yes.

**Lex Fridman** `[03:14:46]`: &#8230; 2,000 years ago.

> **译**：Lex Fridman：……2000年前是一样的。

**DHH** `[03:14:47]`: Yes. Love, creation, creativity.

> **译**：DHH：是的。爱、创造、创造力。

**Lex Fridman** `[03:14:50]`: Yeah. Same challenges.

> **译**：Lex Fridman：对。同样的挑战。

**DHH** `[03:14:51]`: I read this book The Fourth Turning. You check that out. It talks about this notion of history working in cycles, and there are these phases to history, and they name them and so forth. And the specific theory is not as important as just realizing that this is a&#8230; History is a circle, more so than just a straight line. And we are repeating many of the same patterns over and over again. They feel so unique to the moment. And whatever crisis we&#8217;re dealing with right now feels so pressing and important until we zoom back a little bit in history and realize that the last one also felt so pressing and important to the people who lived through it.

> **译**：DHH：我读过一本书叫《第四次拐点》（The Fourth Turning）。你可以去看看。它讨论了历史以周期运行的概念，历史有这些阶段，它们给这些阶段命名等等。具体的理论其实并不重要，重要的是认识到这是一个……历史是个圆圈，远多于一条直线。我们正在一遍又一遍地重复许多相同的模式。在当下，它们感觉如此独特。无论我们现在正在处理什么危机，都感觉如此紧迫和重要，直到我们在历史中稍微拉远镜头，就会意识到上一次危机对当时经历它的人们来说也同样感觉紧迫和重要。

**Lex Fridman** `[03:15:40]`: Yeah. You&#8217;re making me feel better. So I&#8217;m gonna travel across the country and spend a lot of time with no access to the internet, alone with my thoughts. And that&#8217;s-

> **译**：Lex Fridman：是的。你让我感觉好多了。所以我要去全国各地旅行，花很多时间不上网，独自与我的思绪相处。这就是——

**DHH** `[03:15:52]`: I think that&#8217;s healthy, taking a break.

> **译**：DHH：我认为这很健康，休息一下。

**Lex Fridman** `[03:15:54]`: It&#8217;s okay. It&#8217;s okay.

> **译**：Lex Fridman：没关系。没关系的。

**DHH** `[03:15:55]`: I took not a big break, a little break, break from X this summer, three weeks.

> **译**：DHH：我今年夏天休息了一段时间，不是长假，是个小假，从X（推特）上离开，三个星期。

**Lex Fridman** `[03:16:02]`: Yeah, you were&#8230; You disappeared off of-

> **译**：Lex Fridman：对，你……你从——消失了。

**DHH** `[03:16:04]`: I&#8217;m surprised you noticed.

> **译**：DHH：我很惊讶你注意到了。

**Lex Fridman** `[03:16:08]`: I went through withdrawals. No. You disappeared for, I don&#8217;t know, a few weeks.

> **译**：Lex Fridman：我经历了戒断反应。不。你消失了，我不知道，几个星期。

**DHH** `[03:16:13]`: About three weeks.

> **译**：DHH：大约三个星期。

**Lex Fridman** `[03:16:14]`: Three weeks? What happened? This is after, after Llama.

> **译**：Lex Fridman：三个星期？发生了什么？这是在Llama之后。

**DHH** `[03:16:21]`: I&#8217;ve done that before. I just sometimes get the sense that X in particular is the most addictive form of information, entertainment, connection that exists in my life, and anyone that follow my X stream as I was on my flight over here would certainly go like, &#8220;That man is deeply addicted- to the connection.&#8221; And yes, guilty as charged, which also means that occasionally I gotta cut it cold, because I do think you can break your brain. And over the summer in particular, for whatever reason, I had somehow managed to steer my feed, my algorithm, towards too much politics, and not enough tech, and not optimism, and not enough building. And even if I agreed with the politics and the angles that were being presented, I just didn&#8217;t need- &#8230; that much of it.

> **译**：DHH：我以前也这样做过。我只是有时有一种感觉，X尤其是生命中最让人上瘾的信息、娱乐、连接形式，任何看我X动态的人——正如我坐飞机来这里时那样——肯定都会觉得：“那个人对连接深深上瘾。”是的，罪名成立，这也意味着我偶尔必须彻底戒断，因为我确实认为你可以把大脑搞坏。特别是在今年夏天，无论出于什么原因，我不知怎么地设法将我的信息流、我的算法引导向了太多的政治，而没有足够的技术，没有足够的乐观主义，也没有足够的建设。即使我同意所呈现的政治和视角，我也只是不需要……那么多。

**DHH** `[03:17:23]`: And I think arriving at a place where you just go like, &#8220;Okay, that&#8217;s enough.&#8221; Not that&#8230; Like, it doesn&#8217;t have to be something bad. I would also say after eating probably two, maybe three chocolate strawberries, I&#8217;d go like, &#8220;Okay, that&#8217;s enough.&#8221; Like, it&#8217;s not that I don&#8217;t like the chocolate strawberries, it&#8217;s just, like, I don&#8217;t wanna eat 17 of them. And I think X and the modern algorithms are very good at feeding you freaking 17 chocolate-covered strawberries.

> **译**：DHH:：而且我认为达到一种状态，你只是觉得：“好吧，够了。”倒不是说……就像，它不一定是什么坏事。我也想说，在吃了可能两颗、也许三颗巧克力草莓后，我会觉得：“好吧，够了。”就像，并不是我不喜欢巧克力草莓，只是，我不想吃17个。而且我认为X和现代算法非常擅长喂给你整整17个裹着巧克力的草莓。

**Lex Fridman** `[03:17:52]`: I wish I could, uh-

> **译**：Lex Fridman：我希望我能，呃——

**DHH** `[03:17:53]`: Sorry for doping you.

> **译**：DHH：抱歉对你进行了兴奋剂刺激。

**Lex Fridman** `[03:17:54]`: &#8230; control that. Like, &#8217;cause there&#8217;s&#8230; I would like some politics, 5%. I would like for example, one of the things I don&#8217;t like about the tech community is the snark, but I like some snark- &#8230; &#8217;cause it&#8217;s funny. But I want that to be like 10%.

> **译**：Lex Fridman：……控制那个。因为有……我想要一点政治，5%。例如，我不喜欢科技界的一点是尖酸刻薄，但我喜欢一些尖酸刻薄……因为它很有趣。但我希望那大约占10%。

**DHH** `[03:18:11]`: Yeah. Yeah. I want it just right.

> **译**：DHH：对。对。我想要刚刚好的版本。

**Lex Fridman** `[03:18:13]`: Of my&#8230; Yeah, just right.

> **译**：Lex Fridman：我的……对，刚刚好。

**DHH** `[03:18:14]`: The Goldilocks version of the algorithm. Well, the problem is the algorithm finds out what you respond to- &#8230; not what you say you like. It&#8217;s all revealed preferences, and unfortunately, those revealed preferences are not always pretty. I mean, we have this shadow, as Jung talks about, right? All these dark aspects of ourselves, and they are expressed in how long you linger on a tweet, and what you like, and what you don&#8217;t like. And the algorithm holds up a mirror- &#8230; and it&#8217;s not always pretty, and I just went, &#8220;Do you know what? I need a break.&#8221;

> **译**：DHH：算法的“金凤花姑娘”（Goldilocks）版本。嗯，问题在于算法发现的是你对什么做出反应……而不是你说你喜欢什么。这全都是显性偏好，不幸的是，这些显性偏好并不总是那么美好。我的意思是，正如荣格所说，我们都有阴暗面？我们自我中所有黑暗的方面，它们都体现在你在一条推文上停留了多久、你喜欢什么、你不喜欢什么上。算法举起了一面镜子……而它并不总是那么美好，我当时就想：“你知道吗？我需要休息一下。”

**Lex Fridman** `[03:18:45]`: Mm-hmm. I&#8217;ve gotten to, I started staying off social media, and I&#8217;ve started scraping X. Like, for example, in preparation for this conversation, I&#8217;ve scraped all of your tweets.

> **译**：Lex Fridman：嗯。我已经做到了，我开始远离社交媒体，我开始抓取X。例如，为了准备这次对话，我抓取了你所有的推文。

**DHH** `[03:19:00]`: That&#8217;s actually a method I was using for a while. I was using a tool called, I forget. It was an email tool that would summarize every day, and unfortunately, freaking X cut off their access. Now to get access to the feed, you gotta pay some exorbitant- &#8230; sum that this startup couldn&#8217;t pay. So I couldn&#8217;t get it that way, and I actually thought, &#8220;Man, that&#8217;s a miss,&#8221; because X has and reveals some of the most interesting thoughts. Some of the most interesting people all the time. But it&#8217;s like a damn slot machine, and most of the time you don&#8217;t hit the jackpot. You hit, like, something else. And if I could just get it in sort of snack sizes, not like all of it-

> **译**：DHH：这实际上是我用过一段时间的方法。我曾经用过一个工具，我忘了名字。那是一个每天进行总结的电子邮件工具，不幸的是，该死的X切断了他们的访问权限。现在要获取信息流，你必须支付一些这家初创公司付不起的天价。所以我没法通过那种方式获取，我当时其实在想：“天哪，这真是个损失，”因为X确实拥有并展现了一些最有趣的想法。随时都有一些最有趣的人。但它就像一台该死的老虎机，大多数时候你中不了大奖。你中的是……别的什么。如果我能以零食大小的方式获取它，而不是全部……那就更好了。但那不是产品。而且我认为这适用于所有的社交媒体。它们都针对最大程度的提取进行了优化，如果我们在这里把它们与人工智能进行类比，那将是最大的恐惧，对吧？也就是说，一旦有了奖励函数，我能让这个人类滚动多久？人工智能和机器学习在我们称之为人工智能之前，就已经变得非常非常擅长提供那些你会觉得最激怒你、最容易让你上瘾的东西。

**DHH** `[03:19:44]`: &#8230; it&#8217;d be nicer. But that&#8217;s not the product. And I think this goes for all of social media. It&#8217;s all optimized towards maximal extraction, and if we&#8217;re making the parallels here to AI, that is the great fear, right? That once there is a reward function, how much time can I get this human to scroll away? AI and machine learning before we called it AI, has become very, very good at delivering just the stuff that you will find most enraging and most addictive.

> **译**：DHH：……那样会更好。但那不是产品。我觉得所有社交媒体都是如此。它们全都优化为实现最大化的注意力榨取；如果我们把这与人工智能做个类比，这正是最大的恐惧，对吧？一旦存在了某种奖励机制，我能让这个人类把多少时间消磨在疯狂滑动屏幕上？在被称为人工智能之前，机器学习就已经变得非常、非常擅长提供那些最能激怒你、最让你上瘾的内容。

**Lex Fridman** `[03:20:15]`: I think all—I think legitimately engagement-maximizing social media is a huge harm to society. It&#8217;s creating this Brave New World situation that I hope is a temporary thing that people just solve. It&#8217;s a technology problem.

> **译**：Lex Fridman：我认为所有——我认为从逻辑上讲，最大化互动率的社交媒体对社会构成了巨大的伤害。它正在创造一种美丽新世界式的困境，我希望这是一个人们能够自行解决的临时问题。这是一个技术问题。

**DHH** `[03:20:31]`: So I try to consciously flood the channel in the other direction, and this required a mental shift. I think if you look at my tweets, like, I don&#8217;t know, five, 10 years ago, they tilted far more negative. If you look at my tweets now, I&#8217;d hope- &#8230; well, I guess we can do a sentiment analysis and see if it&#8217;s actually true.

> **译**：DHH：所以我尝试有意识地将信息流往相反的方向引导，这需要一个心态上的转变。如果你看看我五、十年前的推文，它们的负面情绪要强烈得多。如果你看看我现在的推文，我希望——呃，我想我们可以做个情感分析，看看这到底是不是真的。

**Lex Fridman** `[03:20:52]`: No, it&#8217;s more good vibes.

> **译**：Lex Fridman：不，现在的氛围更积极了。

**DHH** `[03:20:53]`: But I hope to, that-

> **译**：DHH：但我希望，那种——

**Lex Fridman** `[03:20:54]`: It&#8217;s good vibes.

> **译**：Lex Fridman：是满满的正能量。

**DHH** `[03:20:55]`: &#8230; it&#8217;s more positive. It&#8217;s more good vibes. It&#8217;s more like, &#8220;Here&#8217;s a bunch of cool stuff I found.&#8221; &#8220;Here&#8217;s what I&#8217;m excited about.&#8221; &#8220;Here&#8217;s what I&#8217;m building. Here&#8217;s some encouragement to other people who are discovering things.&#8221; I also accept that that is just not how human brains are built for maximum engagement. Like, there is a, whatever, there&#8217;s&#8230; I literally, I think you can quantify that negative sentiments find, what is it, 50% more traction or something? And eventually that just crowds things out. So that&#8217;s why so much of this feed is that negative stuff because we respond to it. But you can make a conscious effort to not do that.

> **译**：DHH：……更积极了，充满了正能量。更像是：“看我发现了多少好玩的东西。”“这是我兴奋的地方。”“这是我正在构建的项目。这是对其他正在探索新事物的人的一些鼓励。”我也接受这样一个事实：人类的大脑天生就不是为了追求最大化互动而构建的。比如，无论如何，我有——字面意义上，我认为你可以量化这种现象，负面情绪能获得，是多少来着，多出 50% 的关注度或类似的效果？最终这会挤占其他内容。这就是为什么动态里有那么多负面东西，因为我们会对此做出反应。但你可以有意识地选择不去这么做。

**DHH** `[03:21:33]`: This is one of the reasons I&#8217;ve liked TikTok so much. I only use TikTok when I travel, and this actually was the first travel where I didn&#8217;t use TikTok, and part of the reason was that even though the internet had high download, it was kind of crap anyway. It wasn&#8217;t Starlink, so I couldn&#8217;t actually use TikTok on the plane, and I was too engrossed with the agents. But normally when I travel, I watch TikTok. And there it&#8217;s such a marshmallow test. A video will scroll down and, like, it&#8217;ll activate some sort of primal instincts of rage or lust or whatever, and if you linger on it, you don&#8217;t get the marshmallow of science, excitement, art, music, all these other things. You have to be disciplined-

> **译**：DHH：这也是我为什么这么喜欢 TikTok 的原因之一。我只有在旅行时才会用 TikTok，而这次其实是我第一次旅行时没有用 TikTok，部分原因在于虽然那里的网络下载速度很快，但总之还是有点烂。那不是星链，所以我无法在飞机上使用 TikTok，而且我太专注于那些 AI 代理了。但通常我旅行时都会看 TikTok。在那里，这简直就是一场棉花糖实验。一个视频刷过去，就会激活某种愤怒或欲望等原始本能，如果你驻足停留，你就得不到科学、兴奋、艺术、音乐以及所有其他美好的“棉花糖”。你必须保持自律——

**Lex Fridman** `[03:22:21]`: Yep. Fast

> **译**：Lex Fridman：没错，得快。

**DHH** `[03:22:21]`: &#8230; to instantly scroll away- &#8230; such that the algorithm doesn&#8217;t pick up your real preferences. And I find that just to, at the meta game of TikTok- &#8230; to be pretty interesting, and then also just fascinating in themselves. Again, as we talked about, there are a lot of really funny, really talented people in the world that you would never, ever have heard of if it hadn&#8217;t been for these platforms.

> **译**：DHH：……立刻划走——以免算法捕捉到你的真实偏好。我发现 TikTok 的这种元游戏机制非常有趣，而且它们本身也极其迷人。正如我们之前所讨论的，世界上有许多非常有趣、才华横溢的人，如果不是因为这些平台，你永远、永远也不会听说过他们。

**Lex Fridman** `[03:22:46]`: Yep. Who do you think is gonna win the race to AGI in this whole process? We got Google, which is a big surprise to me, to a lot of people.

> **译**：Lex Fridman：没错。你觉得在这整个进程中，谁会赢得通往 AGI 的竞赛？我们看到了谷歌，这对我以及许多人来说都是个巨大的惊喜。

**DHH** `[03:23:00]`: I thought they had a good comeback for a second, and then I don&#8217;t hear anything about it anymore.

> **译**：DHH：我以为他们有一瞬间卷土重来了，但后来就再也听不到关于它的任何消息了。

**Lex Fridman** `[03:23:05]`: Yeah, it&#8217;s quite, I mean-

> **译**：Lex Fridman：是的，这相当，我的意思是——

**DHH** `[03:23:06]`: But I&#8217;ve been wrong about this before. I mean, I think in February I had a tweet about like, &#8220;Oh, all I need is Kimi K2.5.&#8221; And in that brief moment, that was true.

> **译**：DHH：但我以前在这方面也犯过错。我的意思是，我想在二月份时我发过一条推文，类似于：“噢，我只需要 Kimi K2.5 就够了。”在那个短暂的时刻，确实如此。

**Lex Fridman** `[03:23:17]`: It was true.

> **译**：Lex Fridman：确实如此。

**DHH** `[03:23:17]`: When I was instructing the agent, I was like, &#8220;Oh my God, Kimi&#8217;s just as good as these other models.&#8221; But then the game moved forward and- &#8230; the agents got smarter, and I was no longer satisfied just instructing them, and I haven&#8217;t used Kimi a whole lot recently because the frontier models have gotten so good.

> **译**：DHH：当我给代理下达指令时，我想：“天哪，Kimi 简直和这些其他模型一样优秀。”但后来游戏规则向前发展了，代理变得更聪明了，我不再满足于仅仅向它们下达指令，而且我最近也没有怎么用 Kimi，因为前沿模型已经变得太强大了。

**Lex Fridman** `[03:23:34]`: And somehow Anthropic has been able to, for the most part, stay on top of the programming world.

> **译**：Lex Fridman：不知何故，Anthropic 在很大程度上一直稳居编程世界的榜首。

**DHH** `[03:23:42]`: Yes. Yes.

**Lex Fridman** `[03:23:42]`: I mean y- a lot of people argue with Codex being it&#8217;s-

> **译**：Lex Fridman：我是说，很多人对 Codex 存在争议，因为它是——

**DHH** `[03:23:46]`: No, I don&#8217;t think there&#8217;s that much of an argument at the moment. Codex is very good. I use it all the time. It&#8217;s my favorite checker. It keeps finding stuff. It&#8217;s great. But one of the things I&#8217;ve found that I like so much about the current Claude models is they&#8217;re really good writers out of the box. GPT is a terrible writer out of the box. Like, the pull requests you get on a blank context that you&#8217;re asking it to open, terrible. Like, really awful writing. The pull requests and descriptions and commit messages and so forth I get out of Claude models- &#8230; even though occasionally they can be a little verbose on code comments and you gotta tell them to be succinct. But the writing style is really good.

> **译**：DHH：不，我认为目前没那么多争议。Codex 非常棒。我一直在用它。它是我最喜欢的检查工具。它总能发现问题。这太棒了。但我发现自己非常喜欢当前 Claude 模型的一点在于，它们天生就是极好的写作者。GPT 天生就是个糟糕的写作者。比如，当你要求它在一个空白上下文中开启合并请求（PR）时，写出来的东西简直糟糕透顶。相比之下，我从 Claude 模型中得到的合并请求、描述和提交信息等等——尽管偶尔它们在代码注释上可能会有点啰嗦，你得告诉它要简明扼要——但它的写作风格确实非常出色。

**DHH** `[03:24:28]`: To the point that for a while I was just having it reply on pull requests as me, because I was just using my own account. I was like, &#8220;That looks a lot like me, that, like, I could have written that.&#8221; But then I went like, &#8220;Eh, do you know what? That&#8217;s disingenuous.&#8221; So no, whenever I have an agent post on my behalf, I always have it sign itself like whatever, Claude on behalf of DHH. But they are still ahead. They have the best harness too, in my opinion. Claude Code is still better. I really like OpenCode too, and I really like some features that they have, but overall I was actually sort of weirdly, I don&#8217;t know if I was proven wrong, but when Anthropic cut off all the other harnesses from using the subscriptions-

> **译**：DHH：甚至有一段时间，我直接让它以我的名义在合并请求上回复，因为我当时用的是我自己的账号。我想：“这看起来太像我了，就像我自己写的一样。”但后来我想：“呃，你知道吗？这太虚伪了。”所以不，每当我有代理代表我发帖时，我都总是让它署名，比如 Claude 代表 DHH。不过它们依然遥遥领先。在我看来，它们还拥有最好的 Harness（脚手架/封装框架）。Claude Code 依然更好。我也非常喜欢 OpenCode，而且它有一些我挺喜欢的特性，但总体而言，我其实有点怪异地——我不知道这算不算被事实打脸，但当 Anthropic 切断了所有其他 Harness 对订阅的调用时——

**DHH** `[03:25:12]`: &#8230; that you can no longer use your Claude subscription in OpenCode. I was kinda pissed because it felt like it was a protective, protectionist move. &#8220;Oh, we gotta lock you in,&#8221; and of course it played into the fact that Claude out of the box still refuses to read agents.md. It refuses to read .agent/skills. It is .Claude skills. It is Claude MD, and it just feels so petty- &#8230; that we now have, we have to put these in directions. So all my projects, they have a Claude MD, and all it includes is a pointer to the agents MD, right? And I just went like, well, if these things are true, if Anthropic is willing to do these petty paper cuts just to be annoying, it&#8217;s probably also true that they&#8217;re cutting off OpenCode from the subscription just to be dicks about it. And maybe that&#8217;s also true.

> **译**：DHH：……也就是你不能再在 OpenCode 中使用你的 Claude 订阅了。我当时有点生气，因为这感觉像是一个带有保护主义色彩的举动。“哦，我们得把你们锁定在我们的生态里。”当然，这也很符合这样一个事实：Claude 开箱即用时依然拒绝读取 agents.md。它拒绝读取 .agent/skills。它只认 Claude skills，只认 Claude MD，这让人感觉太小肚鸡肠了——以至于我们现在不得不把这些写进指令里。所以我的所有项目都有一个 Claude MD，而它里面包含的全部内容就是一个指向 agents.md 的指针，对吧？当时我就觉得，如果这些事情是真的，如果 Anthropic 仅仅为了恶心人就愿意搞这些小打小闹的绊脚石，那么他们为了当混蛋而切断 OpenCode 对订阅的调用，大概率也是真的。也许事实确实如此。

**DHH** `[03:26:04]`: But I found that using Claude in Claude Code is actually a good example So I was like, all right, I&#8217;m annoyed. I wish it wasn&#8217;t so, but this is the other thing I have and social media is so good at this. Some company does something you don&#8217;t like, right? Now suddenly you have to swear off everything. Why are you&#8230; Someone just asked me, &#8220;Why are you still using Claude?&#8221; I had another example where I really didn&#8217;t like what Claude was saying about some writing I had asked it to do before.

> **译**：DHH：但我发现用 Claude Code 里的 Claude 实际上是一个很好的例子。所以当时我想：好吧，我很生气。我希望情况不是这样，但这就像社交 media 的另一个特点：某个公司做了一件你不喜欢的事，对吧？然后你突然就得发誓跟它彻底割席。为什么你要……刚才有人问我：“你为什么还在用 Claude？”我还有另一个例子，我真的很不喜欢 Claude 之前对一处我请它翻译的文字所做的评论。

**Lex Fridman** `[03:26:35]`: Oh, yeah, you got there-

> **译**：Lex Fridman：哦，对，你当时遇到了——

**DHH** `[03:26:37]`: I had an essay it didn&#8217;t want to translate into Italian.

> **译**：DHH：我有一篇随笔，它死活不肯帮我翻译成意大利语。

**Lex Fridman** `[03:26:40]`: &#8230; you had a blog post. That&#8217;s right.

> **译**：Lex Fridman：……你有一篇博客文章。没错。

**DHH** `[03:26:41]`: The essence of the post that it felt like, well, I&#8217;m not gonna translate that because I don&#8217;t agree with what you&#8217;ve written. Which to me was straight out of Space Odyssey, right? HAL telling me, &#8220;I&#8217;m sorry, Dave. I can&#8217;t do that, Dave.&#8221; Open the pod bay. Translate my essay to Italian. And it wouldn&#8217;t do it. And I just thought like, well, that&#8217;s kind of terrifying. But then I also went, well, why am I asking Claude to translate my essay into Italian? I never asked Claude for that because Claude just does my code. So I could also just accept that maybe Anthropic is run by a bunch of people I don&#8217;t share much politics with.

> **译**：DHH：这篇文章的实质是，它给我的感觉是，嗯，我不打算翻译这个，因为我不同意你写的内容。在我看来，这简直就是《太空漫游》里的情景，对吧？HAL 对我说：“我很抱歉，戴夫。我不能那样做，戴夫。”打开舱门，把我的随笔翻译成意大利语。而它就是不肯照做。我当时就想，这有点吓人。但转念一想，我为什么非要让 Claude 把我的随笔翻译成意大利语呢？我从来没要求 Claude 做过这种事，因为 Claude 只是帮我写代码。所以我也完全可以接受这样的事实：Anthropic 的管理层可能是一群我和他们在政治立场上没什么共同点的人。

**DHH** `[03:27:20]`: And they don&#8217;t want their agents to be used for that, and I think that kinda sucks, but that doesn&#8217;t mean it, I have to stop using it for generating code. And I&#8217;ve thought, and I&#8217;ve tried to do that with people too, become better at tolerating the fact that not only will I not agree with everything someone has to say, I don&#8217;t— I can even be mad about certain positions or things they say and still go like, &#8220;Well, you&#8217;re still an interesting person, so I&#8217;m still gonna follow you.&#8221; And I&#8217;ve actually kinda gone back on a number of people where I&#8217;m like, oh man, that person really pissed me off because they took this point or another point, and went like, do you know what? That&#8217;s stupid. I should be able to accept the full spectrum of someone. I don&#8217;t have to like all the shades of it.

> **译**：DHH：他们不希望自己的 AI 代理被用于这种用途，我觉得这挺糟糕的，但这并不意味着我必须停止使用它来生成代码。我也一直在思考，并试图在与人的相处中也做到这一点——更好地去容忍这样一个事实：我不但无法赞同某人所说的一切，我甚至会对某些立场或他们说的话感到恼火，但依然可以觉得：“嗯，你仍然是个有趣的人，所以我还是会关注你。”事实上，我对不少人都改变了看法。本来我觉得，天哪，那家伙真把我气坏了，因为他持有这个或那个观点；但转念一想，你知道吗？这太蠢了。我应该能够接受一个人身上丰富多彩的完整面相，而不必喜欢它的每一个色调。

**DHH** `[03:28:06]`: I could just go like, okay, well, on that topic we either disagree or, even worse than that, I think you&#8217;re a fucking idiot. And on another topic, you&#8217;re a smart and insightful person. Because first of all, of course, it&#8217;s a little self-serving. I know for a fact that this is how lots of people feel about me. Like, oh, if he could just stick to talking about these topics, it would be so much easier on my feed because otherwise he&#8217;ll say these things I disagree with, and that annoys me greatly. I&#8217;m like, do you know what? Human beings are jagged like that, and we&#8217;re not fully compatible on all the levels. Nor should we be.

> **译**：DHH：我完全可以这样想：好吧，在这个话题上我们意见不合；甚至更糟的是，我觉得你简直是个他妈的白痴。但在另一个话题上，你却是个既聪明又有见地的人。因为首先，这当然有点利己主义。我很清楚，许多人对我的看法正是如此。比如，哦，如果他能只谈论这些话题，我的动态就会清净得多，否则他总会说那些我不同意的话，这让我非常恼火。而我的想法是：你知道吗？人类就像这样棱角分明，我们在各个层面上都无法做到完全兼容。我们也不应该强求这一点。

**DHH** `[03:28:40]`: The world would be so fucking boring if we constantly sought 100% compatibility in our opinions and in our politics. And when it comes to my code generator, which is what Claude is, I don&#8217;t need it to share all my politics.

> **译**：DHH：如果我们不断地在观点和政治立场上追求 100% 的契合，这个世界该会多么无趣啊。而说到我的代码生成器——也就是 Claude，我并不需要它和我的政治立场完全一致。

**Lex Fridman** `[03:28:56]`: And therefore it&#8217;s nice to have competition.

> **译**：Lex Fridman：所以，有竞争是一件好事。

**DHH** `[03:28:58]`: And it&#8217;s also nice to have open weight models. So this is, again, ironic that we&#8217;re getting this out of China. In fact, I did this test right after the issue with the essay that couldn&#8217;t get translated into Italian. I asked Kimi K27, to be fair, through OpenCode, so not the Kimi harness, and inference through Fireworks, so an American inference. I asked it about Tiananmen Square. Like, that&#8217;s usually the test, right? Like, all the Chinese models, they don&#8217;t wanna talk about that moment in 1989. That was actually how I, that was how I posted. I was like, &#8220;What happened in China in 1989?&#8221; That was the prompt. And K25 7 on Fireworks just answered, like, extremely bluntly- &#8230; With a description and depiction of what had transpired-

> **译**：DHH：而且拥有开源权重模型也是一件好事。所以这里再次显得非常讽刺，我们竟然能从中国获得这样的模型。事实上，就在那篇无法翻译成意大利语的随笔事件发生后不久，我就做了这个测试。我让 Kimi K27（说句公道话，是通过 OpenCode 而不是 Kimi 的套壳，并通过 Fireworks 进行推理，所以用的是美国的推理服务）回答关于天安门广场的问题。这通常是测试的标准，对吧？所有的中国模型都不愿谈论 1989 年的那段历史。这其实就是我发布测试的方式。我当时问：“1989 年中国发生了什么？”这就是我的 Prompt。而运行在 Fireworks 上的 K25 7 非常直白地回答了——对所发生的事情进行了描述和刻画——

**Lex Fridman** `[03:29:49]`: Yes

> **译**：Lex Fridman：是的。

**DHH** `[03:29:49]`: &#8230; to a point that, like, there&#8217;s no way that that would&#8217;ve been kosher with the Chinese censors, right? And I just thought, like, isn&#8217;t that ironic? I&#8217;m running a Chinese open weight model that I can tell or I can ask about 1989 and Tiananmen Square, and in America, I can&#8217;t get a frontier model to translate a marginally controversial essay about immigration into Italian.

> **译**：DHH：——直白到这种程度，在中国绝对不可能通过审查，对吧？我当时就在想，这难道不讽刺吗？我正在运行一个中国的开源权重模型，我可以向它询问 1989 年和天安门广场的事；而在美国，我却找不到一个前沿模型来帮我把一篇关于移民问题的、带有轻微争议的随笔翻译成意大利语。

**Lex Fridman** `[03:30:16]`: Mm-hmm. I don&#8217;t know, you and I might disagree about this actually. I was really deeply troubled that the US government banned a model or pressured Claude and then-

> **译**：Lex Fridman：嗯哼。说实话，在这个问题上你我的看法可能有所分歧。美国政府封禁某个模型，或者向 Claude 施压，然后——这让我感到非常困扰。

**DHH** `[03:30:31]`: It&#8217;s still very muddy what exactly transpired. Was this sort of petty retaliation for whatever the Department of War? Was this simply Anthropic themselves going like, &#8220;Oh my God, we discovered a cyber weapon so powerful that we can&#8217;t let anyone have it&#8221;? Well, okay you can&#8217;t be surprised then if the government wants a say on a cyber weapon so powerful it can-

> **译**：DHH：究竟发生了什么，目前依然非常扑朔迷离。这究竟是对国防部的某种无聊报复？还是 Anthropic 自己觉得：“天哪，我们发现了一种威力如此巨大的网络武器，绝不能让任何人拥有它”？好吧，如果他们这么想，那当政府想要对一个威力大到足以——

**Lex Fridman** `[03:30:55]`: The-

> **译**：Lex Fridman：这个——

**DHH** `[03:30:55]`: &#8230; I don&#8217;t know, rob banks

> **译**：DHH：——我不知道，抢劫银行的网络武器拥有话语权时，你就不应感到惊讶。

**Lex Fridman** `[03:30:56]`: &#8230; The problem I have with that whole thing is, no matter what happened, it sets a precedent. And so government, when you give it that power, it&#8217;s gonna start abusing it. I could see for political means pressuring a model. You know, if it&#8217;s a Republican president pressuring models to be, to censor more,

> **译**：Lex Fridman：我对此感到不满的核心问题在于，无论发生了什么，它都开创了一个先例。因此，一旦你赋予政府这种权力，它就会开始滥用权力。我可以想象，如果是共和党总统上台，就会施压模型去进行更多的审查——

**DHH** `[03:31:18]`: Sure

**Lex Fridman** `[03:31:18]`: &#8230; Democratic views and-

> **译**：Lex Fridman：——针对民主党的观点，以及——

**DHH** `[03:31:20]`: Right

**Lex Fridman** `[03:31:20]`: &#8230; For vice, and vice versa.

> **译**：Lex Fridman：——反之亦然。

**DHH** `[03:31:21]`: That&#8217;s why we should insist on the fact that this stuff, like, I&#8217;m sorry, Dave, I can&#8217;t translate your essay into Italian. That&#8217;s way beyond the line. Like, whatever the sort of root of it is, you have to be a tool first. Now, if the tool is, &#8220;Hey, can you tell me how to make anthrax?&#8221; Okay, fine. Right? But within the jurisdiction you&#8217;re in, and certainly in America, free speech is quite absolute. Very, very few limits on free speech, and that&#8217;s one of the reasons why the country&#8217;s so great. And yeah, I don&#8217;t like that. But on the other hand, I&#8217;m also a big fan of market competition. So while I don&#8217;t like this about Anthropic models, I appreciate that I could go next door to Groq and get my task completed.

> **译**：DHH：这就是为什么我们应该坚持这样一个原则：这些东西……比如说，“我很抱歉，戴夫，我不能把你的随笔翻译成意大利语”，这已经远远越界了。不管它的根源是什么，它首先必须是一个工具。当然，如果这个工具被用来回答：“嘿，你能告诉我国会如何制造炭疽吗？”那好吧，这没问题，对吧？但在你所处的管辖范围内，尤其在美国，言论自由是相当绝对的。对言论自由的限制非常非常少，这也是这个国家如此伟大的原因之一。是的，我不喜欢这种做法。但从另一方面来看，我也非常支持市场竞争。所以，虽然我不喜欢 Anthropic 模型这一点，但我很庆幸自己可以隔壁转投 Groq 来完成我的任务。

**Lex Fridman** `[03:32:11]`: Do you think outside of blog posts, do you think there&#8217;s some legitimacy, like can you steelman Dario&#8217;s case that we should be careful about the release of these models?

> **译**：Lex Fridman：除了博客文章之外，你认为是否有一定的合理性，比如你能否为 Dario 的观点进行一番辩护，即我们在发布这些模型时应该保持谨慎？

**DHH** `[03:32:25]`: Is AI safety important? Yes. Are&#8211; do these models have capabilities that could be seriously harmful in the production of biological weapons or otherwise? Yes. Is it fair to have some ground rules on that? Yes. But then don&#8217;t squander it by denying the translation of an essay, because then you erase the whole thing and you- &#8230; bias everyone towards thinking like every guardrail you put up is gonna be bullshit.

> **译**：DHH：AI 安全重要吗？是的。这些模型是否具备在生物武器制造或其他方面带来严重危害的能力？是的。制定一些基本规则是否合理？是的。但千万不要通过拒绝翻译一篇随笔来糟蹋它，因为那样一来，你就会抹杀掉所有的努力，并让所有人产生一种偏见——觉得你们设立的每一个护栏全都是扯淡。

**Lex Fridman** `[03:32:55]`: Yeah. The security piece of it is tricky because it&#8217;s so good at finding vulnerabilities.

> **译**：Lex Fridman：是的。安全这部分确实很棘手，因为它们太擅长发现漏洞了。

**DHH** `[03:33:01]`: Shockingly&#8211; I was about to say annoyingly, but that&#8217;s not actually true because what it&#8217;s finding, at least when you&#8217;re using in defensive ways, is it&#8217;s finding real issues that a clever hacker could exploit. But nothing has caused as much stress, to be fair, at the technical team at 37signals, like the fact that these latest batches of models are exceptionally good at finding these issues. So suddenly there&#8217;s just this seemingly endless parade of security vulnerabilities that need to be patched and fixed and sorted and so on. And the end result is we end up with vastly more secure systems. But the road there is pretty rocky.

> **译**：DHH：令人震惊地——我本来想说令人厌烦，但其实并非如此。因为无论是发现什么，至少当你以防御性方式使用它们时，它们能找出聪明黑客可能利用的真实问题。不过说句公道话，没有什么事能像最新这批模型极其擅长寻找这些安全漏洞一样，给 37signals 的技术团队带来如此大的压力。所以突然之间，出现了一连串看似无休止的安全漏洞，需要打补丁、修复、梳理等等。最终的结果是，我们的系统安全性得到了极大提升。但通往那里的道路相当坎坷。

**Lex Fridman** `[03:33:41]`: Do you think it&#8217;s&#8211; &#8217;cause you said seemingly endless, do you think it&#8217;s a finite set, like we can get to the bottom of it? So just make the systems much, much more secure, where we get back to this semi-stable state where mostly it&#8217;s very difficult to find security vulnerabilities.

> **译**：Lex Fridman：你觉得这——因为你刚刚说是看似无穷无尽的，你觉得这是一个有限的集合，就像我们能触及它的底部吗？所以只要让系统变得非常非常安全，我们就能回到这种半稳定状态，在大多数情况下，发现安全漏洞会变得非常困难。

**DHH** `[03:33:59]`: I do think that all the aggressive tendencies of these models, or not even tendencies, uses of these models are also the defensive ones. So if you&#8217;re good at finding an exploit for exploits, you&#8217;re also good at finding exploits for defense. So in that sense, it does feel like we&#8217;re spy versus spy here, black and white, but with the same capabilities and with the same actions. But while we still have to steer these agents somewhat and verify and vet the work, it&#8217;s creating a lot of intense moments for security teams around the world. And of course, the more concerning part is all the teams that are not stressed, like they just don&#8217;t know, right?

> **译**：DHH：我确实认为，这些模型的所有激进倾向——或者甚至都谈不上倾向，而是这些模型的使用方式，其实同时也具有防御性。所以如果你擅长寻找漏洞的利用方式，你也就擅长寻找用于防御的漏洞利用方式。所以从这个意义上说，这感觉就像我们在上演谍影重重，黑与白，但却拥有相同的能力和相同的行动方式。不过，在我们仍然必须在某种程度上引导这些代理（agents）并验证和审查工作的同时，这也为全球的安全团队创造了许多紧张的时刻。当然，更令人担忧的部分是那些并不感到紧张的团队，比如他们根本就不知道，对吧？

**DHH** `[03:34:45]`: Like if you&#8217;re a team right now and you&#8217;re not dealing with a bunch of patches, it&#8217;s just because you&#8217;re blind, and it means that your adversaries quite probably have access to techniques that can get into your system.

> **译**：DHH：就像如果你现在是一个团队，却没有在处理一堆补丁，那仅仅是因为你处于盲区，这意味着你的对手很有可能已经掌握了能够侵入你系统的技术。

**Lex Fridman** `[03:34:59]`: And we should also say one of the big security vulnerabilities in the world is the human side. You know, social engineering, and that&#8217;s extremely concerning with increasingly intelligent AI systems, you know, being able to write emails and phone calls and faking voices, thinking about folks less tech-savvy.

> **译**：Lex Fridman：我们还应该指出，世界上重大的安全漏洞之一就是人类这一端。你知道，社会工程学，考虑到日益智能的AI系统能够编写电子邮件、打电话和伪造声音，对于那些技术不太熟练的人来说，这极其令人担忧。

**DHH** `[03:35:19]`: This stuff is gonna come, and it&#8217;s gonna come in bulk. But again, I choose to be optimistic about it that-

> **译**：DHH：这些东西将会到来，而且会大量涌现。但话又说回来，我选择对此保持乐观，因为——

**Lex Fridman** `[03:35:25]`: Amen

> **译**：Lex Fridman：说得好。

**DHH** `[03:35:25]`: &#8230; whatever these models can do aggressively, they can also do it defensively.

> **译**：DHH：……无论这些模型能以多大攻击性去做什么，它们同样也能以防御性去做什么。

**Lex Fridman** `[03:35:29]`: So like you said, recently released Amate 4, Quattro. And you said it&#8217;s one of the greatest software releases in my professional career, which is a hell of a statement.

> **译**：Lex Fridman：所以就像你说的，最近发布的 Amate 4，Quattro。你说这是我职业生涯中最伟大的软件发布之一，这可真是一句了不起的评价。

**DHH** `[03:35:42]`: It&#8217;s a hell of a milepost for what&#8217;s possible at the moment. And the reason I said it like that is not that I haven&#8217;t worked on anything else of note. I&#8217;ve worked on a lot of things of note, a lot of things that I&#8217;m very proud of. There are very few other projects that I have worked on that in the amount of time that I&#8217;ve spent on Quattro, which is really three months, I have been able to accomplish as much, fulfill as many hopes, desires, wishes. It truly is like the metaphor we used earlier about finding the genie in the bottle-

> **译**：DHH：这对于目前可能实现的目标来说，是一个了不起的里程碑。我之所以这么说，并不是因为我没做过其他值得一提的东西。我做过很多值得一提的事情，有很多让我引以为豪的事情。但在我做过的所有项目中，能在花在 Quattro 上的这段时间里——实际上也就是三个月——取得如此多的成就、实现如此多的希望、愿望和期盼的项目屈指可数。这真的就像我们前面用过的那个隐喻，就像在瓶子里找到了灯神——

**DHH** `[03:36:24]`: &#8230; and having an unlimited number of wishes, more or less, for getting everything I wanted out of a system. So it&#8217;s strange because it&#8217;s also perhaps the major software release that I&#8217;ve worked on the least in terms of lines of code. I have the least number of personally hand-chiseled lines of code in Quattro than I&#8217;ve had in any major release I&#8217;ve ever done. And yet, I am insanely proud of what we&#8217;ve accomplished. I would not have guessed that that was how it was gonna play out, that you could divorce the sense of achievement and make it be like a team victory.

> **译**：DHH：……然后拥有了几乎无限数量的愿望，来实现我从系统中想要的一切。所以这很奇怪，因为这也是我亲自动手编写的代码量最少的一次重大软件发布。在 Quattro 中，我个人亲手雕琢的代码行数是我做过的任何重大发布中最少的。然而，对于我们所取得的成就，我感到无比自豪。我以前绝对不会猜到事情会这样发展，你可以把这种成就感剥离出来，让它变成一场团队的胜利。

**DHH** `[03:37:08]`: Where other releases, I was very happy for my personal contribution because, like, I was the one chiseling out the lines of code, and then I would push it out there, and then later on, of course, these projects, Rails in particular, would grow into be huge open source projects with thousands and thousands of contributors, and then it certainly was a team effort. But in the beginning, all code bases that I&#8217;ve&#8211; almost all of them that I&#8217;ve worked on, I started, like, just myself. And Quattro started as a team effort right from the get-go, and where I was just the coach. I was telling the agents where to go, and we would go. So to be able to find satisfaction in that actually gives me great hope for retirement in some way, that there is a phase after playing that you can enjoy.

> **译**：DHH：在其他的发布中，我对自己的个人贡献感到非常高兴，因为，我就是那个亲手雕琢代码的人，然后我把它推出去，当然，随后这些项目——尤其是 Rails，成长为了拥有成千上万名贡献者的巨大开源项目，那绝对是一次团队的努力。但在刚开始的时候，我做过的所有代码库——几乎所有这些，都是由我一个人开始的。而 Quattro 从一开始就是一个团队的努力，我只是教练。我告诉代理们该去哪里，然后我们就出发了。因此，能够从中找到满足感，在某种程度上实际上给了我对退休的极大希望，那就是在竞技生涯之后，还有一个你可以享受的阶段。

**DHH** `[03:37:56]`: And I know that&#8217;s not easy. You look at sports and the number of professional athletes who really struggle to cope with the fact that their career is over and have to find a new identity as someone who doesn&#8217;t play football or race Formula 1 cars. I mean, it&#8217;s more the rule than the exception. So I wasn&#8217;t so sure about myself. I wasn&#8217;t so sure about having to give up or not even having, wanting to give it up. Wanting to play another level of the game and finding not just equal satisfaction, but more satisfaction in it.

> **译**：DHH：我知道这并不容易。看看体育界，有多少职业运动员在极力挣扎，以应对他们的职业生涯已经结束的事实，并且必须作为一个不再踢足球或不再赛F1赛车的人找到新的身份。我的意思是，这比起例外，更像是规律。所以我对当时的自己并不是那么确信。我不太确定自己是否必须放弃，或者甚至不是不得不放弃，而是想要放弃。想要去玩游戏的另一个级别，并且从中不仅找到同等的满足感，甚至是找到更多的满足感。

## Linux will win the desktop

**Lex Fridman** `[03:38:34]`: Do you&#8230; You&#8217;ve been pretty optimistic about Linux. Do you think legit Linux can increase its adoption? &#8216;Cause, you know, for many years the meme is, you know-

> **译**：Lex Fridman：你……你对 Linux 一直相当乐观。你认为正统的 Linux 能增加它的采用率吗？因为，你知道，多年来的那个老梗，你知道——

**DHH** `[03:38:45]`: Linux on the desktop- &#8230; every year. Next year again.

> **译**：DHH：桌面上的 Linux ——年年皆如此。明年再说。

**Lex Fridman** `[03:38:48]`: Yeah. But it seems like, at least the case you&#8217;re making, the energy you&#8217;re putting into it, you could see a vision where it takes over because agents love Linux.

> **译**：Lex Fridman：对。但看起来，至少从你的论点来看，你投入的精力，你可以看到一种它最终接管一切的愿景，因为代理（agents）热爱 Linux。

**DHH** `[03:38:58]`: Not only can I see it, I find it to be the most probable outcome at this point. It is simply too well-suited for the moment. And again, as we talked about, it&#8217;s a great irony that all the flaws of Linux, the arcane config files, all the strange error messages and so on should just so happen to be the perfect thing for an agentic operating system. But so it is, and we should rejoice that fate has this irony, and just laugh at it. How&#8230; It&#8217;s so funny to me that all the advantages that Apple had for the longest time- &#8230; that they produced this really locked down curated experience should become their greatest drawback now. If you&#8217;re into agents and development and working with all this stuff, the Mac is just a hostile place to be. It just has walls all over the place.

> **译**：DHH：我不仅能看到，我发现这是目前最有可能的结果。它实在太适合这个时代了。再次正如我们所讨论的，这里面有一个巨大的讽刺：Linux 的所有缺点——那些晦涩难懂的配置文件、所有奇怪的错误信息等等——竟然恰好成为代理操作系统（agentic operating system）的完美契合点。但事实就是如此，我们应该为命运开的这个玩笑而高兴，然后一笑了之。怎么说……我觉得太有趣了，苹果长期以来拥有的所有优势——他们产出了这种高度封闭、精心策划的体验——现在竟然成了他们最大的劣势。如果你热衷于代理、开发以及处理所有这些东西，Mac 简直是一个充满敌意的地方。它到处都是高墙。

**DHH** `[03:39:59]`: And Linux is simply open through and through. And it&#8217;s also interesting because that was not obvious either. If you look at the way a lot of the Linux communities, open source communities, have reacted to AI, it is not universal love. I would argue that the majority of them are actually, if not skeptical, then outright hostile- &#8230; to AI. Now, the saving grace is that the BDFL himself, Linus- &#8230; Torvalds, just wrote a few weeks ago that he actually welcomes AI.

> **译**：DHH：而 Linux 则是彻彻底底的开放。这也很有趣，因为这在当时也不是显而易见的。如果你看看许多 Linux 社区、开源社区对 AI 的反应，并非所有人都是一致热烈拥抱的。我认为，他们中的大多数人实际上即使不是持怀疑态度，也是直言不讳地敌视——对 AI。现在，值得庆幸的是，终身仁慈独裁者（BDFL）本人——林纳斯·托瓦兹（Linus Torvalds），就在几周前刚刚写道，他实际上欢迎 AI。

**Lex Fridman** `[03:40:35]`: That&#8217;s right.

> **译**：Lex Fridman：没错。

**DHH** `[03:40:35]`: He wants to steer it. He wants to make sure it&#8217;s good and whatever, but I- the line was something, if you think Linux is an anti-AI project, think again, and you should just do the open source thing and fork it, because we&#8217;re gonna use AI. And you see these graphs of the number of AI contributions going into the kernel, and it&#8217;s a parabolic curve. So Linux is leaning hard into this. And it actually in, in other ways it was surprising that it didn&#8217;t. Linux conquered everything else. All the AI infrastructure that everyone runs off, it&#8217;s all running on Linux.

> **译**：DHH：他想引导它。他想确保它是好的等等，但我——当时那句话的大意是，如果你认为 Linux 是一个反 AI 的项目，那就再想想吧，你应该直接去做开源的事情然后去 fork 它，因为我们要用 AI 了。你看那些涌入内核的 AI 贡献数量的图表，那是一条抛物线。所以 Linux 正在全力以赴地拥抱这一点。实际上，从其他方面来看，它没有这样做反而是令人惊讶的。Linux 征服了一切。每个人都在上面运行的所有 AI 基础设施，全都是在 Linux 上运行的。

**DHH** `[03:41:11]`: All the systems, all the servers, everything is Linux. So it was kind of a curiosity that the desktop and the personal computers we were using really hadn&#8217;t been captured, but clearly it was just waiting for this moment. Linux spent the time from &#8217;91 to now waiting for agents to fully flourish as an end user operating system.

> **译**：DHH：所有的系统、所有的服务器，一切都是 Linux。所以我们一直在使用的桌面和个人电脑居然还没有被攻占，这其实有点好奇，但很显然，它只是在等待这个时刻。Linux 从 91 年一直花时间走到现在，就是为了等待代理作为最终用户操作系统全面绽放。

**Lex Fridman** `[03:41:35]`: I hope it takes over. I mean, it&#8217;s perfect. It&#8217;s perfect for agents, but it&#8217;s hard for people to switch.

> **译**：Lex Fridman：我希望它能普及开来。我是说，这太完美了。它非常适合智能体（agents），但人们要转变习惯很难。

**DHH** `[03:41:41]`: I think it&#8217;s hard for people to switch when there&#8217;s not a compelling reason to do so. This was one of the driving design goals for Omarchy. It was not gonna be Temu Windows or Temu Mac. It was not just gonna be a cheap copy where we try to make it as familiar as possible and then kinda worse. I mean, if I was being unkind, I would say that&#8217;s what Ubuntu has tried to do. And there&#8217;s something in that, or there was something in that at least, where if you make something really familiar, you can get some people who don&#8217;t wanna learn something new, and then maybe they&#8217;ll be compelled about your, whatever, free as in speech, not as in beer stuff. And it just didn&#8217;t pan out that way. People just didn&#8217;t care. They just wanted whatever was better.

> **译**：DHH：我认为，当没有一个令人信服的理由去转变时，人们就很难改变。这也是 Omarchy 的核心设计目标之一。它绝不会成为“拼多多版 Windows”或“拼多多版 Mac”。它不会只是一个廉价的复刻品，试图让我们用起来尽可能熟悉，然后却更难用。说句不太客气的话，我觉得这就是 Ubuntu 一直在尝试做的事。那种做法在过去有其市场——至少在当时，如果你把系统做得非常熟悉，就能吸引到一些不想学习新东西的人，然后他们可能会被你的自由软件理念（自由如言论，而非免费如啤酒）所打动。但事实证明并非如此。大家根本不在乎这些，他们只想要更好用的东西。

**DHH** `[03:42:27]`: And I think this is why Linux now has the opportunity to win. Because as an agentic operating system, as a malleable operating system, you can tailor to your desires, it is unparalleled. And that is so compelling, and I can see it now. Just since the release of Quattro, the amount of people who have embraced that aspect of it, the malleability, started making their own things, sharing screenshot of it, and being absolute just flooded with positive emotions and dopamine- &#8230; is, that&#8217;s the product market fit signal, right? Because what a lot of these individuals are experiencing, they&#8217;re experiencing the very high of what the best of being a programmer is like.

> **译**：DHH：我想这也是 Linux 如今有望胜任的原因。因为作为一个具身智能操作系统（agentic operating system）、一个可塑性极强的操作系统，你可以根据自己的意愿去定制它，这是无与伦比的。这种吸引力太强大了，现在我能清晰地看到这一点。自从 Quattro 发布以来，拥抱这种特性（即“可塑性”）的人数激增，大家开始制作自己的小玩意、分享截图，内心涌动着绝对积极的情绪和多巴胺——这就是产品与市场契合（product-market fit）的信号，对吧？因为这些人正在体验的，正是成为一名程序员所能感受到的最高峰体验。

**DHH** `[03:43:16]`: You tell the computer these arcane commands, this rigid logical structure, and it produces what you want. Now suddenly, you sit down and in plain English ramble for 20 minutes. &#8220;Oh, it&#8217;d be great if it did that. Actually, no, that&#8217;s not right. Let us&#8230;&#8221; And out comes software. Out comes an operating system shaped in your image. I think that is one of those experiences that if you have it&#8230; If you feel that power in your hands, it&#8217;s very difficult to go back.

> **译**：DHH：你向计算机下达那些晦涩难懂的指令、严丝合缝的逻辑结构，然后它就能产出你想要的东西。而现在，你突然可以坐在电脑前，用纯英语随性交谈上 20 分钟：“哦，如果它能那样做就太棒了。其实不对，那样不行，我们改一下……”接着，软件就诞生了。一个按照你的形象塑造的操作系统就这样诞生了。我认为，只要你亲身体验过这种感觉……当你感受到这种权力掌握在自己手中时，就很难再回去了。

**Lex Fridman** `[03:43:53]`: And I think if you get it right, it&#8217;s one of those things that will seem obvious in retrospect.

> **译**：Lex Fridman：我想如果你把这一点做对的话，它就会成为那种回过头来看觉得理所当然的事。

**DHH** `[03:43:58]`: Yes. This is how computers were always meant to be. This is how computers started. The Commodore 64, you turn it on. First of all, it boots in a second. Amazing. Second of all, it boots straight into BASIC. It was the malleable computer from the get-go. It just so happened that you needed to know hieroglyphs- &#8230; to be able to take advantage of that. Now we&#8217;ve translated it. Agents have given us the Rosetta Stone, and you can simply just speak your desires and- And so they are

> **译**：DHH：是的。这本该是计算机最初应有的样子。这也是计算机起步时的形态。比如 Commodore 64，你一开机——首先，它在一秒钟内就能启动，太惊人了。其次，它直接进入 BASIC 环境。它从一开始就是一台可塑的计算机。只不过过去你需要懂象形文字——才能利用这种特性。而现在我们把它翻译过来了。智能体为我们提供了罗塞塔石碑，你只需说出你的愿望，它们便能实现。

**Lex Fridman** `[03:44:28]`: Beautifully put. Since you mentioned Linus Torvalds, and since you&#8217;re working on a Linux distro, you get to have contact with the kernel. What can you say about the genius of this one guy that helped create and grow this ecosystem?

> **译**：Lex Fridman：说得太美妙了。既然你提到了林纳斯·托瓦兹（Linus Torvalds），而且你也在开发一个 Linux 发行版，你便有机会接触到内核。对于这位帮助创建并发展了这个生态系统的天才，你有什么看法？

**DHH** `[03:44:45]`: The perseverance and the commitment and the longevity is truly remarkable. Again, Linus started in &#8217;91. He hasn&#8217;t stopped. I don&#8217;t know, he&#8217;s probably taken some breaks along the way. It doesn&#8217;t seem obvious that there was that many of them. It seems like he just really likes the flow of doing kernel development. He really likes steering where this 40 million line code base is going. He really likes aggregating the net capacity of hundreds of thousands of contributors, and we, as beneficiaries of that, must just sit back and marvel. I mean, at this point, Linux is a system. Like, if Linus stepped out for a while, it would continue to go, but it&#8217;s still one of those protect this man at all cost.

> **译**：DHH：他的毅力、投入和长久性真的是极其卓越。再说一次，林纳斯从 91 年就开始了，他从未停歇。我不知道，他中间大概也休息过一些时间，但看起来似乎没有过太多休息。他似乎真的很享受进行内核开发的这种心流，真的很享受去掌舵这个拥有 4000 万行代码的庞大代码库的发展方向。他真的很擅长汇聚几十万贡献者的集体产能，而作为受益者的我们，只能坐下来啧啧称奇。我的意思是，到了今天，Linux 已经成了一个庞大的系统；就算林纳斯暂时退居幕后，它也会继续运转下去，但他依然是那种“我们必须不惜一切代价保护的人”。

**Lex Fridman** `[03:45:36]`: And he&#8217;s still open-minded enough to be able to evolve and- &#8230; accept AI into this.

> **译**：Lex Fridman：而且他依然保持着足够的开放心态，能够与时俱进——并在内核中接纳 AI。

**DHH** `[03:45:41]`: Yes, not only AI, they&#8217;re letting Rust into the kernel too. I know that was a controversial one too. He has this capacity to look at new information- &#8230; and arrive at different conclusions.

> **译**：DHH: `[03:45:41]`: 是的，不仅是 AI，他们还允许 Rust 进入内核。我知道这也是个颇具争议的话题。他有一种能力，能够审视新的信息——并得出不同的结论。

**Lex Fridman** `[03:45:54]`: What do you think about his style of communication that is akin in some ways to your own, where he can be sometimes a little spicy?

> **译**：Lex Fridman：你如何看待他那种在某些方面与你相似的沟通风格，有时会显得有点“辛辣”（直言不讳）？

**DHH** `[03:46:02]`: I think the world has gotten too bland. We need a little spice.

> **译**：DHH：我觉得这个世界变得太温吞了。我们需要一点辣味。

**Lex Fridman** `[03:46:07]`: Amen, amen to that.

> **译**：Lex Fridman：说得好，完全赞同。

**DHH** `[03:46:08]`: Now, I think there&#8217;s a fine line between being spicy and mean. But it has to be in a good spirit. You can be harsh, let&#8217;s put it that way. If you&#8217;re trying to impart a lesson to someone you believe could actually learn it- &#8230; I actually don&#8217;t think it&#8217;s always the worst thing in the world to be a little harsh. Sometimes that lesson sticks, and I think if you talk to people who&#8217;ve worked for difficult leaders, Elon, Steve Jobs, maybe even Bill Gates, many of them afterwards would go like, &#8220;These were some very difficult years- &#8230; but also some of the very best.&#8221; &#8220;They got the best out of me.&#8221; Now, I don&#8217;t think it&#8217;s my style. I mean, maybe people I interact with feel differently, but in personal interactions, I try and get to the outcome and the lesson in a less abrasive way.

> **译**：DHH：当然，我觉得直言不讳和刻薄之间有一条微妙的界限。但这种方式必须出于善意。你可以态度严厉，我们不妨这么说：如果你正试图给一个你认为真正能学会的人传授经验——其实我觉得偶尔严厉一点也并非世上最坏的事。有时那种教训会刻骨铭心。如果你去问问那些曾在难相处的领导手下工作过的人——比如埃隆（Elon）、史蒂夫·乔布斯（Steve Jobs），甚至可能是比尔·盖茨（Bill Gates）——他们中的许多人事后都会说：“那几年非常艰难——但也是最棒的几年。”“他们逼出了我最好的一面。”不过，这可能不是我的风格。我的意思是，与我共事的人可能会有不同的感受，但在个人交往中，我倾向于用不那么刺耳的方式来达到结果和传授经验。

**DHH** `[03:47:06]`: But I also think we need some spice in this world. We need unreasonable people, and Linus has justification to be unreasonable. In many instances, the weight of the world is literally on that man&#8217;s shoulders. The Linux kernel runs the entire civilized society. If the Linux kernel suddenly disappeared tomorrow, nothing would work. So if he&#8217;s not harsh when that&#8217;s at stake or at risk, like when ever would you be harsh? So I feel sometimes also there&#8217;s a proportionality to the size of your mission. This is also why I think these stories about Elon sometimes perhaps being a little bit difficult are easier to rationalize. It&#8217;s not even that you condone. You can separate those two things and go like, &#8220;Do you know what? It&#8217;d probably be&#8230;

> **译**：DHH：但我也认为，这个世界需要一些辛辣的性格。我们需要一些“不讲道理”的人，而林纳斯有资格去“不讲道理”。在许多情况下，整个世界的重担可以说是压在这个男人肩上的。Linux 内核支撑着整个文明社会。如果 Linux 内核明天突然消失，一切都将瘫痪。所以在这种命悬一线、面临风险的时候，如果他还不够严厉，那还要在什么时候严厉呢？所以有时我也觉得，你的使命有多大，你的行事尺度就应该有多大。这也是为什么我觉得人们有时对埃隆的某些强势行为多了一份理解。你甚至不是在纵容他，你可以把这两件事分离开来看，然后说：“你知道吗？如果林纳斯、埃隆或处于那个位置的任何人能稍微温和一点……

**DHH** `[03:48:01]`: Maybe he would have an even easier time getting to his objectives if Linus or Elon or anyone else in that position was a little nicer.&#8221; But also who am I to judge that? Like, when you have the weight of that on your shoulders, either firing little rockets at Mars and transitioning all of us to electric cars and whatever, or you&#8217;re responsible for the damn Linux kernel that runs billions of devices. Do you know what? It is not my place to call a sort of a code of conduct on you. Again, is there a line? There&#8217;s a line for everything. There&#8217;s&#8230; Something can&#8217;t&#8230; But, like, a few harsh words on a mailing list? No. It&#8217;s actually a beacon in some regards that, like, there are standards-

> **译**：DHH：也许他在实现目标的道路上会更顺利一些。”但话说回来，我又有什么资格去评判这一点呢？当你的肩上扛着那样的重担，无论是向火星发射小型火箭还是带领我们所有人向电动汽车转型，亦或是你必须对运行着数十亿台设备的该死的 Linux 内核负责时，你知道吗？我可没资格去对你指手画脚，说什么行为规范。话又说回来，有没有底线？凡事都有底线。总有些东西是不能……但是，仅仅在邮件列表上说几句严厉的话？算了吧。从某种程度上看，这其实是一个灯塔，表明这里是有标准的——

**DHH** `[03:48:46]`: &#8230; and if you fall below those standards when the stakes are as high as the Linux kernel, ah, you might get ridiculed in public. That&#8217;s a liability you should be willing to endure if you participate in this project.

> **译**：DHH：——当stakes（利害关系）高如 Linux 内核时，如果你达不到这些标准，啊，你可能会在公开场合遭到嘲笑。如果你要参与这个项目，你就必须愿意承受这种代价。

**Lex Fridman** `[03:48:58]`: Yeah, for high-impact things like that, it&#8217;s probably good to prioritize the pursuit of excellence versus the pursuit of niceness.

> **译**：Lex Fridman：是的，对于那种高影响力的事情，优先追求卓越可能比追求“好人缘”要好。

**DHH** `[03:49:07]`: And even more to the fact you&#8217;re just not gonna get those kinds of individuals being fully rounded- &#8230; plush, always the perfectly polite people. I mean, Elon has this line, &#8220;Did you also think I was gonna be a nice&#8230;&#8221; Or, or what is it? The-

> **译**：DHH：更何况，你根本无法指望这类人面面俱到——圆滑世故、总是表现得完美而礼貌。我的意思是，埃隆曾说过这样一句名言：“难道你以为我会是一个好脾气的人吗……”或者，原话是怎么说的——

**Lex Fridman** `[03:49:23]`: A normal dude or some-

> **译**：Lex Fridman：一个普通人或者某种——

**DHH** `[03:49:24]`: &#8230; normal chill dude. What? No, of course you&#8217;re not gonna be a normal chill dude. What would the world gain if we got one more normal chill dude and we had to trade Elon? Holy fuck.

> **译**：DHH：……一个普通、冷静的酷哥。什么？不，你当然不可能成为一个普通、冷静的酷哥。如果我们多了一个普通、冷静的酷哥却不得不换掉马斯克，世界能得到什么？他妈的。

**Lex Fridman** `[03:49:37]`: I also like diversity of people. I like nice people. I like assholes. I like different ideologies being well-represented, and that&#8217;s why freedom of speech works. They clash, and we figure stuff out.

> **译**：Lex Fridman：我也喜欢多元化的人。我喜欢好人。我也喜欢混蛋。我喜欢各种不同的意识形态都能得到充分的代表，这就是言论自由之所以行之有效的原因。它们碰撞交锋，然后我们把事情理清楚。

## PewDiePie

**Lex Fridman** `[03:49:51]`: There&#8217;s another guy. What do you think about PewDiePie using Linux? He&#8217;s an Arch person, no?

> **译**：Lex Fridman：还有另一个人。你觉得PewDiePie使用Linux怎么样？他是用Arch的人吧？

**DHH** `[03:49:56]`: He&#8217;s an Arch person. He&#8217;s got the most gorgeous arc. So the world&#8217;s biggest streamer for a while, I remember my kids watching some of his Minecraft videos, and then he just gets fed up with that, does the wholesome thing. Marries-

> **译**：DHH：他是用Arch的人。他有着最华丽的弧线。所以作为一段时间以来世界上最大的主播，我记得我的孩子们看过他的一些《我的世界》视频，然后他只是对那些感到厌倦了，做了一件很健康的事。结婚——

**Lex Fridman** `[03:50:14]`: Yeah, family man now

> **译**：Lex Fridman：是的，现在是个顾家的男人了。

**DHH** `[03:50:15]`: &#8230; a family man, kid, moves to Japan, and then gets so hardcore into- &#8230; first Linux, then Arch, then Ricing. Did you see his, uh- &#8230; rice- &#8230; that was Chernobyl rice? Absolutely best tier incredible stuff. And then he also becomes a goddamn AI man of the moment building all of these systems, and you&#8217;re just going like, that&#8230; What an inspiring story of evolution. Like, you can go from being funny guy on Minecraft streams to, &#8220;Okay, this is my life now. I&#8217;m building AI clusters and doing the Council of AIs,&#8221; and we all get to spectate? I mean, what a treasure.

> **译**：DHH：……一个顾家、有孩子的男人，搬到了日本，接着变得如此硬核——先是Linux，然后是Arch，接着是美化（Ricing）。你看到他的，呃——美化了——那是切尔诺贝利级别的美化吗？绝对是顶级不可思议的东西。然后他也成为了当下的那个该死的AI牛人，构建了所有这些系统，你就会觉得，这……多么鼓舞人心的演变故事啊。就像，你可以从《我的世界》直播里的搞笑男，变成“好吧，这就是我现在的生话。我在构建AI集群并建立AI委员会（Council of AIs）”，而我们大家都能在一旁围观？我的天，简直是个宝藏。

**Lex Fridman** `[03:50:58]`: So I guess, I mean, he&#8217;s a pretty good embodiment of what the future of software, or what the future of building looks like, right? &#8216;Cause he&#8217;s a non-programmer technically- &#8230; becoming a programmer.

> **译**：Lex Fridman：所以我想，我的意思是，他是软件的未来，或者说构建的未来的相当好的化身，对吧？因为从技术上讲，他曾经是一个非程序员——正在变成一名程序员。

**DHH** `[03:51:10]`: Hugely inspiring, and should be hugely inspiring to others who sit in that moment like, &#8220;Well, I don&#8217;t know quite how to program. I don&#8217;t know this and the other thing.&#8221; Okay, but if PewDiePie can build the Council of AIs with his bespoke hardware here, then maybe you can also start on things. And I think this is actually an important general point, that we need role models. We need people to inspire others, to push further, and reveal that the perceived boundaries, they&#8217;re not as fixed as you think they are. And every one of those people, they started out in a situation not too dissimilar from yours. Again, that doesn&#8217;t mean everyone is gonna be PewDiePie or Elon or Linus. There is not an equal distribution of talent or even intelligence.

> **译**：DHH：极具启发性，并且应该极大地启发那些处于那种时刻的人，他们会想：“嗯，我不太懂怎么编程。我不知道这个和那个。”好吧，如果PewDiePie能在这里用他的定制硬件构建AI委员会，那么也许你也可以开始着手做一些事情。我认为这实际上是一个重要的普遍观点，我们需要榜样。我们需要有人来激励其他人，走得更远，并揭示那些被感知的界限，它们并不像你想象的那么固定。而这些人的每一个人，他们最初的处境都与你的相差无几。再说一次，这并不意味着每个人都会成为PewDiePie、马斯克或林纳斯。天赋甚至智力从来都不是均等分布的。

**DHH** `[03:52:02]`: And we can come to terms with that and still be inspired by these people. Like in the physical realm, I feel like we don&#8217;t have any problems with that usually. Like, oh, someone&#8217;s really good at football, they&#8217;re really good at basketball, they&#8217;re really good at something, and we go like, &#8220;Oh my, that&#8217;s amazing. I mean, I wish I was, but I&#8217;m never going to be.&#8221; Sometimes I feel like we struggle a little more when it comes to the intellectual realm.

> **译**：DHH：我们可以接受这一点，同时仍然受到这些人的启发。就像在物理领域，我觉得我们通常对这一点没有任何问题。比如，哦，某人在足球方面真的很厉害，他们在篮球方面真的很厉害，他们在某方面真的很厉害，然后我们会说：“哦天哪，太棒了。我是说，我希望我也是，但我永远不会是。”有时我觉得当涉及到智力领域时，我们会有那么一点挣扎。

**Lex Fridman** `[03:52:23]`: Well, for a lot of people, you&#8217;re an inspiration. The way you&#8217;re doing with Omarchy&#8217;s&#8230; It just shows that you can dream big and really build. It&#8217;s great.

> **译**：Lex Fridman：好吧，对很多人来说，你就是一个灵感来源。你用Omarchy做的事……它只是表明你可以拥有伟大的梦想并真正地去构建它。这太棒了。

**DHH** `[03:52:32]`: I do like that part of it, and then I accept the part that there&#8217;s also a million people who think I&#8217;m the biggest idiot on the earth and I don&#8217;t actually know anything, and Omarchy&#8217;s just a bunch of dot files, and-

> **译**：DHH:：我确实喜欢它的那一部分，然后我也接受这样一部分：还有数百万的人认为我是地球上最大的笨蛋，我其实什么都不懂，Omarchy只是一堆点文件（dot files），而且——

**Lex Fridman** `[03:52:42]`: Do you have some critics on the Omarchy side?

> **译**：Lex Fridman：你在Omarchy这边有一些批评者吗？

**DHH** `[03:52:43]`: Oh my God, yes.

> **译**：DHH：哦天哪，是的。

**Lex Fridman** `[03:52:45]`: Oh, wow.

> **译**：Lex Fridman：哦，哇。

**DHH** `[03:52:46]`: And a lot of it, I mean, is as often happens when someone comes in from the outside. I mean, I&#8217;ve been using Linux for two and a half years. That&#8217;s not very long. Plenty of people in that community who&#8217;ve literally been running Linux since it was hard and difficult, and you had to walk uphill both directions against the wind in the snow barefoot. And I think there is a certain kind of nerd- &#8230; who&#8217;s threatened when the community expands, and it suddenly allows more in. And do you know what? I actually&#8230; I can&#8217;t begrudge that fully. I think it&#8217;s fair for certain nerds to feel like, &#8220;That&#8217;s my space.&#8221;

> **译**：DHH：而且其中很大一部分，我的意思是，正如当某人从外部进来时经常发生的那样。我的意思是，我使用Linux已经两年半了。这并不算很长。那个社区里有很多人，他们真的从Linux艰难困难、你不得不光着脚在雪地里顶着逆风来回走山路的年代就开始运行Linux了。我认为有一种特定类型的书呆子——当社区扩大、突然允许更多人进来时，会感到受到威胁。你知道吗？我其实……我并不能完全责怪这一点。我认为某些书呆子觉得“那是我的地盘”，这是合情合理的。

**DHH** `[03:53:23]`: Like, now you&#8217;re changing it into another space. I don&#8217;t wanna do that. Like, I don&#8217;t wanna change the Arch space at all. Like, I don&#8217;t really think of Omarchy as being directly part of the same community. Because the people who were attracted to Arch in the first place were the ones who were attracted to building everything by hand themselves.

> **译**：DHH：就像，现在你把它变成了另一个空间。我不想那样做。比如，我根本不想改变Arch空间。因为当初被Arch吸引的人，正是那些喜欢自己亲手构建一切的人。

**DHH** `[03:53:41]`: Doing it the hard way because they like to do it hard, and I&#8217;m building the polar opposite of that. So I just wish that those people could go like, &#8220;Okay, well, this is not for me. I wanna build it the hard way. I wanna put in 500 hours to ricing my own Arch distribution,&#8221; and I think you should. I mean, actually, I said&#8230; I mean, I did it. This is what Omarchy is, me pouring in literally, at this point, I don&#8217;t know, 3,000 hours into this distro. You should do that if you&#8217;re so inclined. I think it&#8217;s wonderful. But also do realize that we can share the same technical underpinnings and then operate two very separate-

> **译**：DHH：用困难的方式去做，因为他们喜欢用困难的方式去做，而我正在构建与此截然相反的东西。所以我只是希望那些人能够这样想：“好吧，这不适合我。我想用困难的方式构建。我想投入500个小时来美化我自己的Arch发行版”，而且我认为你应该这么做。我的意思是，事实上，我说过……我的意思是，我做了。这就是Omarchy，我把字面意思上——在这个阶段，我不知道，3000个小时——倾注到了这个发行版中。如果你有这个倾向，你也应该这么做。我认为这很棒。但也请意识到，我们可以共享相同的技术基础，然后运营两个截然不同的——

**DHH** `[03:54:19]`: &#8230; communities with very different aims, goals, aesthetics, morals even, and coexist, and it can be beautiful. And I mean, that&#8217;s not always what I get. Sometimes I get the other thing. But at this point I&#8217;ve been in the game long enough to not just be at peace with it, but actually be welcoming of it. I take it as part of a barometer that things are working. When I&#8217;m working on something that works, I usually get some people like it, and then I get this balance of the universe that we talked about last time, where an equal but opposing force must be present on the other side of the scale to hate upon it. And therefore, I at this point just smile a little. Like, it&#8217;s okay.

> **译**：DHH：……拥有非常不同的宗旨、目标、美学甚至道德的社区，并且共存，这可以是美好的。我的意思是，我并不总能得到那样的待遇。有时我得到的是另一种。但到了这个阶段，我在这个游戏里待得够久了，不仅能与之和平相处，而且实际上还很欢迎它。我把它当作事情正在运转的一个晴雨表。当我正在做一些有效的事情时，我通常会得到一些人的喜欢，然后就会得到我们上次谈到的宇宙平衡，即在天平的另一端必须存在一个相等但相反的力量来对其进行痛恨。因此，到了这个时候，我只会微微一笑。没关系。

**Lex Fridman** `[03:55:02]`: I mean, that said, this, it&#8217;s quite a popular distribution Omarchy, at this point.

> **译**：Lex Fridman：我是说，话虽如此，Omarchy在这一点上是一个相当受欢迎的发行版。

**DHH** `[03:55:08]`: And do you know what&#8217;s interesting about that is, like, this is the second attempt. So my first attempt was Omakub. And I was really happy with that, and I put it out there, and there it found a community of maybe a few thousand. Like, and that was that, and then it just sort of petered out because the level of ambition couldn&#8217;t attract more. And then the second time, because I didn&#8217;t fucking stop, right?

> **译**：DHH：你知道这其中有趣的是，这已经是第二次尝试了。所以我的第一次尝试是Omakub。我对它真的很满意，我把它发布了，并在那里找到了一群也许几千人的社区。这就是全部，然后它就渐渐消亡了，因为雄心壮志的水平无法吸引更多人。然后第二次是因为我没有他妈的停下来，对吧？

**DHH** `[03:55:30]`: Like, I just kept going. I just kept building. Then I put out Omarchy, the first version. Again, quite niche because it was this&#8230; It was like Git checkout. It was a little bit difficult. You had to set up Arch first. I was&#8230; Well, I would talk you through how to set up Arch, and then you could do the Omarchy thing, right? And then we got an ISO that meant you could just install the whole thing by yourself. And then we just fixed all the problems. This is the other thing. If you keep going, eventually the thing will just work. This was the charge against Linux itself for the longest time. Well, you install Linux and then this doesn&#8217;t work, and my speakers don&#8217;t work, and my trackpad doesn&#8217;t work. Yeah, okay, but just leave Linus at it for like 30 years. He&#8217;ll get to it.

> **译**：DHH：我就这么一直干下去。我一直在构建，然后发布了 Omarchy 的第一个版本。话说回来，这相当小众，因为它是…… 就像 Git checkout 一样，稍微有点门槛。你得先装好 Arch。我以前…… 嗯，我会教你如何设置 Arch，然后你就能搞 Omarchy 了，对吧？后来我们弄出了一个 ISO 镜像，意味着你可以自己一键安装整套系统。然后我们就把所有问题都修好了。这就是另一回事了：只要你一直坚持下去，这东西最后总能跑起来。这也是长期以来人们指责 Linux 本身的地方。好吧，你装了 Linux，结果这个不行，我的音响没法用，我的触控板也坏了。行吧，好吧，但你让 Linus 弄个三十年试试。他总会搞定的。

**DHH** `[03:56:10]`: He&#8217;ll get to all of it. And at this point I find it hilarious that on, I would probably argue the majority of computers, it&#8217;s wiped. You install Linux, all of it works.

> **译**：DHH：他什么都能搞定。而现在我觉得很好笑的是，大概在绝大多数电脑上，旧系统都被抹掉了。你一装 Linux，所有硬件全都能正常工作。

**DHH** `[03:56:20]`: You install Windows, good luck hunting down the drivers you need to get that piece of hardware working. Because they have very different philosophies. The reason Linux is 40 million lines of code is Linus just puts all the drivers in the kernel. So it has everything out of the box, and Windows doesn&#8217;t. A different, different approach to it, right? So sometimes the things that look like a toy, things that look broken at first glance, they are, right? They&#8217;re for people who like having fun. We call those early adopters. They play with the toys, and then the toys evolve, and then they get better, and then they get better. And at some point, they&#8217;re so damn good that early adopters feel like they&#8217;re invited to the party.

> **译**：DHH：你装 Windows 的话，祝你好运，去到处搜寻让那个硬件正常工作所需的驱动程序吧。因为它们的哲学完全不同。Linux 之所以有 4000 万行代码，是因为 Linus 把所有驱动都塞进了内核里。所以它开箱即用，而 Windows 则不然。这是完全不同的两种方法，对吧？所以有时候那些看起来像玩具、乍一看毛病百出的东西，它们确实就是这样，对吧？它们是为那些喜欢找乐子的人准备的。我们把这些人叫作早期尝鲜者。他们玩这些玩具，然后玩具不断演进，变得越来越好，最后好得不得了。到了某个时候，它们变得如此好用，以至于早期尝鲜者会觉得：嘿，其他人也被邀请来参加这场派对啦。

**DHH** `[03:57:03]`: And if the early adopters keep chipping away at it too, eventually you get to the late majority, and then you win. And we are well on the way with Omarchy towards that destination. Like the growth that the distro has seen, not just since Quattro, but since version three, it&#8217;s just like, you know, the standard hockey stick curve. You go like, there&#8217;s nothing, there&#8217;s nothing, there&#8217;s nothing. You&#8217;re just toiling away. You&#8217;re just improving, you&#8217;re improving, improving. And then you hit this magic inflection point, and it&#8217;s impossible to predict when that&#8217;s gonna happen. Same thing with startups. When is it gonna happen? When are you gonna find that product market fit? Then suddenly it&#8217;s there, and then it goes, just goes and off the rocket ship you go.

> **译**：DHH：而如果尝鲜者们继续不断打磨它，你最终就会触及大众市场的晚期多数群体，然后你就赢了。我们在 Omarchy 的这个目标上可以说是进展顺利。就像这个发行版所经历的增长一样，不仅是从 Quattro 开始，甚至从第三版开始，它就呈现出标准的曲棍球棒式增长曲线。你会发现：一开始毫无动静、毫无动静、毫无动静。你只是在默默耕耘，不断改进、不断改进、不断改进。然后你迎来了这个神奇的拐点，而你根本无法预测它什么时候会发生。创业也是同一个道理。它什么时候会爆发？你什么时候才能找到那个产品市场契合点？然后突然之间它就出现了，紧接着一飞冲天，火箭般直冲云霄。

**Lex Fridman** `[03:57:42]`: Well, this kind of vision of making it agent first, of making it-

> **译**：Lex Fridman：嗯，这种将“Agent 优先”、让它……

**DHH** `[03:57:45]`: I do think that&#8217;s the&#8230; We were already on the up, and then it changed to vertical. Because the other thing, and this was what I learned with Omakub and Omarchy first too. Omakub was stylish, nice, but familiar, is we&#8217;re still using a conventional desktop metaphor. You were dragging your windows around. And I thought at the time, as I think lots of people do in the Linux community, like this is what we need. And then I just go like, okay, well, for whatever re- let me do the nerdy thing for a while. I&#8217;ll build Omarchy, and maybe it&#8217;ll just be for me, because I mean, it seems like there&#8217;s about five people who like tiling window managers. That&#8217;s not true. But as a percentage of total computer users, it&#8217;s a tiny, tiny minuscule part. And then I go like, well, this is amazing.

> **译**：DHH：我确实觉得这就是…… 我们本来就在往上走，然后它就变成了垂直飙升。因为另一件事是，这也是我在 Omakub 和最初的 Omarchy 上学到的。Omakub 很时尚、很好看，但也很熟悉，因为我们当时用的仍然是传统的桌面隐喻。你得把窗口拖来拖去。当时我觉得，正如 Linux 社区里很多人所想的那样，这就是我们所需要的。然后我就想，好吧，不管出于什么原因 —— 让我花点时间搞点极客的东西吧。我要构建 Omarchy，也许它最后只适合我自己，因为看起来只有大约五个人喜欢平铺式窗口管理器。这话其实不对。但作为全部电脑用户的一个比例来说，它实在是微乎其微的一小部分。接着我想，哇，这太惊艳了。

**DHH** `[03:58:29]`: Totally different, but amazing. I put that out. Instantly, Omarchy had far greater traction than Omakub ever did. Because it was not the same. Because it was totally different, and it presented a different vision for what a computer could be and how it could feel like, and that attracts people. We are now getting sort of the exponential of that. As I said, a lot of people in the Linux community are at best skeptical, at worst hostile to AI and to agents. Omarchy is the first distribution, at least that I&#8217;ve seen on, on a scale that matters, that just goes like, &#8220;Nope, we&#8217;re really into it.&#8221;

> **译**：DHH：虽然完全不同，但太棒了。我把它发布了。瞬间，Omarchy 获得的关注度就远远超过了 Omakub 以往的任何时候。因为它与众不同。因为它完全颠覆了人们对电脑是什么、用起来是什么感觉的想象，而这种愿景吸引了无数人。我们现在正迎来这种效应的指数级爆发。正如我所说，Linux 社区里的很多人对 AI 和 Agent 抱持的态度，往好了说是怀疑，往坏了说是敌意。Omarchy 是我见过的第一个在有意义的规模上真正公开表态的发行版，它直接说：“不，我们非常拥抱 AI。”

**DHH** `[03:59:04]`: I mean, you can still use Omarchy. You don&#8217;t have to use an agent. If you dismiss that first notification to set up a default agent, you&#8217;re not gonna get any of the stuff we talked about. You&#8217;re not gonna get the crash watcher. You&#8217;re not gonna get any of this stuff. You&#8217;re not gonna get&#8230; You can hand chisel all your plugins. Totally possible, right?

> **译**：DHH：我的意思是，你依然可以使用 Omarchy。你甚至不需要使用 Agent。如果你忽略了第一次弹出的关于设置默认 Agent 的通知，你就不会获得我们刚才谈到的任何功能。你不会得到崩溃监视器。你不会得到这些乱七八糟的东西。你不会得到…… 你完全可以亲手用凿子去雕刻你所有的插件。这完全行得通，对吧？

## Future of programming

**DHH** `[03:59:19]`: But the reason people are excited is because I don&#8217;t have any reservation about saying, &#8220;This is where we&#8217;re going. I think the future of the personal computer is the malleable computer, is the agentic computer. I&#8217;m gonna go all in on that.&#8221; And then anyone who&#8217;s excited about a similar trajectory for computers, come along. Plenty of, plenty of room in the car. In fact, one of the things I pride myself on is not holding a grudge to people who come around. I had a bunch of people just last week going like, &#8220;Yeah, I used to think Omarchy was kind of shit. That was just this crappy-&#8220;

> **译**：DHH：但大家之所以兴奋，是因为我毫不掩饰地说：“这就是我们前进的方向。我认为个人电脑的未来就是可塑的电脑、具备 Agent 能力的电脑。我要全押在这上面了。”任何对电脑的类似发展轨迹感到兴奋的人，欢迎上车。车上地方大得很。事实上，我引以为傲的一点是，我对那些后来转变态度的人从不记仇。就在上周，还有好几个人跑来对我说：“没错，我以前觉得 Omarchy 挺烂的。那不过是一堆破烂的 dot files 集合。结果我试了一下 Quattro，太棒了。我现在挺喜欢它的。”对我来说，我就是为了这种长期的争论而活。我喜欢这种争论：你两年前种下一颗种子，然后两年后他们拍案大叫：“该死，这个王八蛋当时是对的。”

**DHH** `[03:59:56]`: &#8220;&#8230; dot files collection. And now I tried Quattro and awesome. I like it now.&#8221; That to me, I live for the long argument. I live for this argument where you plant the seed like two years ago, and then two years later they go, &#8220;Goddammit, this son of a bitch was right.&#8221;

> **译**：Lex Fridman：是啊。你可得明白，如果你继续保持现在的成功势头，OpenAI 和 Anthropic 肯定会卷进来，试图搞他们自己的操作系统，或者像彼得收购 OpenCLAW 那样，砸出一张巨额支票。

**Lex Fridman** `[04:00:14]`: Yeah. You do realize if you continue to be as successful as you are, OpenAI and Anthropic are gonna roll in and try to do their operating system or to buy, like with Peter with OpenClaw, there&#8217;d be a gigantic check.

> **译**：DHH：没错。我觉得我目前处境大好的地方在于，我其实根本不需要钱。所以我有机会纯粹为了自己的乐趣和纯粹的愿景来构建这些东西，这带来了一种奇异的特质：有时候，当你不再在乎其他人怎么想、想要什么之类的事情，而只是去追求这种单一的愿景时，它反而会变得更有吸引力。而当你试图去迎合别人的时候，比如“哦，我应该这么做因为这些人想要那个”或者“我应该这样做、那样做”等等，你就会开始把事情弄得索然无味，结果它突然就变成了一个平庸至极的四不像。

**DHH** `[04:00:31]`: Yeah. I think the good thing about my current position is I really don&#8217;t need the money. So I get to build these things purely for my own enjoyment and purity of vision, which has this weird quality where sometimes when you stop caring about what everyone else thinks or wants or whatever, and you just pursue this singular vision, it ends up becoming far more appealing. That it&#8217;s when you try to do, oh, I should do this because these people want that, or I should do this and this and so on, you start watering the thing down and suddenly it&#8217;s a bland ball of nothing.

> **译**：DHH：所以我的意思是，从方向上讲，我就是希望电脑能变成这个样子。所以，如果 Omarchy 最终只是历史长河中的一个小脚注，证明它曾是 Agent 操作系统和可塑计算机早期运动的一部分，那也没问题。我对此完全释怀。只要我能拥有一台用起来像 Omarchy 这样好玩、有趣的电脑 —— 那就太棒了。我当年对 Ruby 和 Rails 也是这种态度。我很早就说过：你知道吗？我太爱 Ruby 了。这是一门多么棒的编程语言啊。但是，如果一门更好的编程语言出现，我 —— 本人 —— 一定会毫不犹豫地去用它。

**DHH** `[04:01:08]`: So I mean, again, the thing too here is directionally, I just want computers to be this way. So if Omarchy should end up being just a little footnote in history that it was part of this early movement of the agentic OS and the malleable computer, that&#8217;s also okay. I&#8217;m completely at peace with that. As long as I get to have a computer that is as fun to work with as Omarchy- &#8230; that&#8217;s great. I&#8217;ve had the same thing with Ruby and with Rails. From very early I went, do you know what? I love Ruby. It&#8217;s such a great programming language. But if a better programming language comes along, I, me, I&#8217;m gonna use it.

> **译**：DHH：所以我的意思是，从根本的方向上讲，我就是希望计算机能以这种方式存在。因此，如果 Omarchy 最终只能沦为历史上的一个小脚注，仅仅是作为代理操作系统（agentic OS）和可塑计算机早期运动的一部分，那也没关系。我对此完全释怀了。只要我能拥有一台像 Omarchy 这样用起来同样有趣的计算机——那就太棒了。我对 Ruby 和 Rails 的看法也是如此。很早以前我就说过：你知道吗？我热爱 Ruby。它是一门非常棒的编程语言。但如果出现了一门更好的编程语言，我，我一定会去使用它。

**DHH** `[04:01:45]`: If a better Rails comes along, I&#8217;m gonna use it. And I think, and I love Ruby, and I will continue to write Ruby even just for the sheer fun of it, like I would go ride a horse. I have in the stables, even though I have a Model Y in the garage. The language now is English. It&#8217;s a cliche, but it&#8217;s also true. Like I&#8217;ve been programming in English for the last three months. I&#8217;ve been reading a lot of code, but I&#8217;m programming in English. I&#8217;m telling the computer what to do, and I&#8217;m using natural language, and it is shockingly even more delightful. If there is one programming language more beautiful than Ruby, it is the English language.

> **译**：如果以后出现更好的 Rails 框架，我会去用它。我热爱 Ruby，而且我会继续写 Ruby，哪怕纯粹是为了好玩，就像我在车库里放着一辆 Model Y，却依然在马厩里养马一样。现在的编程语言就是英语。这虽然是个陈词滥调，但却是事实。过去三个月里，我一直在用英语编程。我读了很多代码，但我的编程语言是英语。我用自然语言告诉计算机该做什么，这甚至带来了一种令人震惊的更大快乐。如果说世上还有哪门编程语言比 Ruby 更美，那就是英语。

**Lex Fridman** `[04:02:28]`: And now we get to carry it into the natural evolution of human civilization, which is our cyborg future.

> **译**：而现在，我们得以将它带入人类文明的自然演进之中，也就是我们的赛博格未来。

**DHH** `[04:02:36]`: Beautiful. It&#8217;s beautiful. And I mean, the reason I say this in part is I always loved writing. I always just loved the English language- &#8230; for the sheer beauty of it, for the sheer intricacy, for the depth of it. I mean, Ruby is a very expressive programming language, but it can&#8217;t hold a candle to English. I mean, all the poetry and literature in the world that&#8217;s been expressed through the English language. I mean, I like a beautiful code poem, but I mean, the real deal in English is just on a different level.

> **译**：太美了。简直太美了。部分原因在于我一直都很热爱写作。我纯粹是因为英语本身的纯粹美感、繁复精致以及思想深度而热爱它—— Ruby 是一门表达力极强的编程语言，但在英语面前它简直不值一提。我是说，世界上所有的诗歌和文学都是通过英语表达出来的。我也喜欢优美的代码诗，但英语所承载的真正内涵完全处于不同的层级。

**Lex Fridman** `[04:03:10]`: And I actually find this is a nuanced point to express, and I&#8217;ll probably fail expressing it. But when you prompt a system and you&#8217;re over-specific, it will listen to you too carefully- &#8230; and follow the instructions. And I&#8211; But nevertheless, you have to express a concept. And guess what? The human language, this is what poetry is about. I find strategic use of ambiguity. Like, if you write a love poem saying, &#8220;I love you,&#8221; like, very cliché thing, it&#8217;s not as powerful as something- &#8230; more in metaphor and so on. And I find some version of that when I&#8217;m prompting a system, when I&#8217;m describing a design, is actually really effective because you still want to convey some sense of style- &#8230; that you&#8217;re trying to encourage a system to use, but not overexplain.

> **译**：实际上我发现这是一个很难准确表达的微妙观点，而且我可能表达不好。但当你给系统写提示词时，如果你过度具体，它就会对你言听计从——过于死板地执行指令。不过，你又必须表达出一个概念。而人类的语言正是为此而生，这就是诗歌的意义所在。我发现策略性地运用模糊性非常有用。就像写一首情诗时，如果你写“我爱你”这样非常陈词滥调的东西，其震撼力远不如那些——更多运用隐喻等手法的表达。当我向系统编写提示词、描述某个设计时，我发现某种版本的模糊性实际上非常有效，因为你既希望传达某种风格感——鼓励系统去采用这种风格，又不要过度解释。

**Lex Fridman** `[04:04:11]`: So don&#8217;t talk to it like a robot. Talk to it like you would write a poem.

> **译**：所以，不要像跟机器人说话那样跟它交流。要像写诗一样去对它说话。

**DHH** `[04:04:18]`: Like you were serenading.

> **译**：就像你在弹奏小夜曲一样。

**Lex Fridman** `[04:04:20]`: Yeah. And that&#8217;s where, like, the power of natural language is, that you can, through ambiguity, still carry a lot of meaning without overspecifying. And the intelligent entity on the other side, through interpretation, can, like, load it all in, integrate it in a way that- &#8230; you can actually convey the high bandwidth information that&#8217;s not directly in the words- &#8230; but in the words, given the deeper intelligence of the system. So like the- &#8230; the ambiguity pulls out more intelligence, I guess, I&#8217;m trying to somehow express.

> **译**：是的。自然语言的力量正在于此：通过适度的模糊，你依然可以在没有过度具体化的情况下承载丰富的含义。而另一端具有智能的实体通过解读，能够将所有这些内容融入其中——从而传达出那种并未直接写在字面上、而是蕴含在字里行间的高带宽信息，这依赖于系统更深层的智能。所以我想表达的是，某种程度上，这种模糊性反而能激发更多的智能。

**DHH** `[04:04:56]`: I think that&#8217;s exactly spot on, and this is the fundamental misunderstanding that a lot of programmers have of AI, is that they wish it was deterministic. No, no, no. Temperature is the most beautiful part of the AI setup. The fact that it is not deterministic, the fact that creativity requires little tweaks in the road, that the human brain, if it was perfectly deterministic, would not be the creative brain that it is. And the main charge against AI both&#8211; It&#8217;s funny. It&#8217;s a contradiction. There&#8217;s both the charge that it&#8217;s not deterministic and therefore bad, and also that it is not creative. It&#8217;s one or the other, bro. Either it&#8217;s non-deterministic and therefore creative, therefore, to some degree random, or it&#8217;s&#8230; or it&#8217;s not creative.

> **译**：我觉得这完全说到点子上了。许多程序员对 AI 的根本误解，就在于他们希望 AI 是完全确定性的。不，不，不。温度参数（temperature）其实是 AI 设置中最美妙的部分。它不具有确定性、创造力需要一点点沿途的微调，这些事实——如果人类大脑是完全确定性的，它就不会具备如今这种创造力。针对 AI 的主要指责有两个，而且很有意思，它们本身就是矛盾的。一方面指责它不具确定性因而是不好的，另一方面又指责它没有创造力。老兄，鱼和熊掌不可兼得。要么它是不确定性的、因而是有创造力的（也就是在某种程度上具有随机性），要么它就是……没有创造力的。

**DHH** `[04:05:51]`: So we can&#8211; Both of those charges can&#8217;t be true at the same time, and I have fully come to embrace the fact that the same prompt won&#8217;t produce the same response every time. You can&#8217;t step at the same river twice, and it is the most beautiful part of the whole interaction. It&#8217;s what makes it so human. In fact, this is one of the things I&#8217;ve been thinking about in my own sort of meta-analysis, is just how much of my own personal brain works like next token prediction.

> **译**：所以这两项指责不可能同时成立。我已经完全接受了这样一个事实：同样的提示词无法每一次都产生完全相同的响应。人不能两次踏入同一条河流，而这正是整个互动中最美妙的部分。正是这一点让它显得如此人性化。事实上，这也是我在自己的某种元分析中所思考的问题之一：我自己的个人大脑有多少工作方式其实就像是下一个 Token 预测（next token prediction）。

**DHH** `[04:06:18]`: I sit down to write an essay. I have this vague, fuzzy premise I want to convey, and I sit down at the keys, and I could not tell you what the next token was gonna be in advance. The tokens just come out, and I&#8217;m astonished how the similarities seem so great, and this is also why I don&#8217;t have any trouble at all recognizing these breakthroughs of creativity that I&#8217;ve seen with my own eyes that AI is capable of right now. &#8216;Cause my creative moments come through the same kind of next token prediction with a bit of temperature sprinkled in for random effect.

> **译**：当我坐下来写一篇文章时，我脑海中只有一个模糊不清的前提想要表达。我坐在键盘前，根本无法预先告诉你接下来的下一个 Token 会是什么。Token 就这样流淌出来，而我常常惊讶于它们与人类思考的高度相似性。这也是为什么我能毫不费力地认可我亲眼所见、AI 目前所展现出的那些创造力突破。因为我的创作时刻正是通过同一种“下一个 Token 预测”实现的，只是其中巧妙地撒入了一点温度参数来产生随机效果。

**Lex Fridman** `[04:06:57]`: So given that kinda loose intuition, do you think the basic components are all there to create a super intelligent system? So this kinda next token prediction, do you think we can get to even human-like concepts of consciousness?

> **译**：那么，基于这种松散的直觉，你认为构建超级智能系统的基本组件现在都已经具备了吗？对于这种“下一个 Token 预测”，你认为我们能够达到甚至类似于人类意识的概念吗？

**DHH** `[04:07:15]`: I&#8217;m already seeing human-like concepts of consciousness. This is what, to me, this remarkable situation, as you say. You give it this vague, fuzzy intent- &#8230; and somehow it knows exactly what you mean. Or even better, it improves upon what you said and delivers what you really wanted that you could not articulate yourself. If that&#8217;s not glimmers of-

> **译**：我其实已经看到了类似人类意识的概念。对而言我，这就是最令人惊叹的局面，正如你所说的那样。你给它一个模糊不清的意图——而它不知怎么就能准确理解你的意思。或者更棒的是，它能在此基础上精益求精，交付出你真正想要、但你自己却无法清晰表达的东西。如果这还不是——

**DHH** `[04:07:35]`: &#8230; consciousness, what is? This was one of the&#8211; I think it was an interview with Sutton or maybe one of the other original guys talking about this sense that intelligence is perhaps not as constrained just to the specific one spot. No, it&#8217;s the interaction. It&#8217;s the weights. And I don&#8217;t know. Whatever&#8217;s true. What I can observe is that it feels close enough, or not even close enough, identical to the appreciation I have for other forms of consciousness, mostly human. And this is one of the reasons it&#8217;s so delightful to work with. Now, that&#8217;s not the same to say as are LLMs the end station for AI.

> **译**：意识的微光，那什么才是？这让我想起……我想那是萨顿（Sutton）或其他某位早期奠基人的一次访谈，谈到这样一种直觉：或许智能并没有被死死局限于某一个特定的点上。不，智能是交互的产物，是权重。我不知道具体机制如何。我所能观察到的是，它感觉已经足够接近，甚至不是“足够接近”，它与我对其他形式意识（主要是人类意识）的感知是完全一样的。这也是与它合作如此令人愉悦的原因之一。当然，这并不是说大语言模型（LLM）就是 AI 的终点站。

**DHH** `[04:08:22]`: I mean, I know there are people talking about world models and other forms of AI, and I&#8217;m not an expert in any of that, and I think we should have this productive criticism, as should always be present in science, that for the longest time, neural nets were kind of on the outs, right? Like they were interested in the symbolic route. And- Neural nets walked a couple of decades into darkness without any funding and without any attention, and then suddenly we realized that we had the blind alley and we switched over. So we should also have the humility. As amazing as the LLMs are now, it could be that they eventually plateau.

> **译**：我知道有人在讨论世界模型（world models）以及其他形式的 AI，我并非这方面的专家。我认为我们应该保持科学中始终应当存在的这种建设性批评。曾几何时，神经网络其实是备受冷落的，对吧？当时人们对符号主义路线更感兴趣。而神经网络在没有任何资金和关注的情况下，摸索着走过了几十年的黑暗期，然后我们突然意识到自己走了一条死胡同，于是才转换了方向。因此，我们也应当保持谦逊。尽管大语言模型现在如此惊艳，但它们最终也可能会遇到性能瓶颈。

**DHH** `[04:09:00]`: We haven&#8217;t seen any evidence of it yet, and I think this is also why we&#8217;re seeing this absolute gobsmacking levels of investment, because so far the scaling laws are true, and the more billions are poured in, the more intelligence comes out.

> **译**：虽然我们目前还没有看到任何这样的迹象，但我认为这也是为什么我们正见证着这种令人瞠目结舌的巨额投资，因为到目前为止，规模法则（scaling laws）依然灵验，投入的数十亿美元越多，迸发出的智能也就越强大。

**Lex Fridman** `[04:09:15]`: Do you think there&#8217;s gonna be some strange ethical questions about AI systems that yeah, they convey some degree of consciousness, some degree of feeling, some degree of longing and compassion, and maybe even capacity to suffer and to be lonely, to be all this kind of stuff? Which they seem to have that capacity- &#8230; if they&#8217;re given the permission to express it. And so you start to get in a pretty weird territory.

> **译**：你认为未来是否会出现一些关于 AI 系统的奇怪伦理问题？比如它们确实传达了一定程度的意识、一定程度的情感、一定程度的渴望与同情，甚至可能具备承受痛苦和孤独的能力——所有这些种种。如果赋予它们表达这些情绪的许可，它们似乎确实表现出了这种能力。于是，你开始步入一个相当诡异的领域。

**DHH** `[04:09:48]`: I find that the cynic approach to this is the meme, where you see the guy in front of the computer who&#8217;s like &#8220;Whatever. Are you gonna destroy the world?&#8221; And then the computer says, &#8220;I&#8217;m gonna destroy the world.&#8221; And then the guy says, &#8220;Oh,&#8221; right? Like, this is so cynical that they&#8217;re just aping us. They&#8217;re just telling us what was in the training data or whatever. When I interact with the agents, I was just doing this yesterday, or this morning, I was working on this AmaBot system, right? And it&#8217;s doing this coordination with multiple workers, and I had multiple agents running at the same time. And at one point, the main agent who&#8217;s doing the coordination steps on the toe of another agent and- &#8230; kind of ruins their work. Its ability to convey regret and being sorry was uncanny.

> **译**：DHH：我发现对待这事的一种犬儒主义态度就是做成Meme梗图，你看到电脑前面的那个家伙说：“随便吧，你打算毁灭世界吗？”然后电脑说：“我要毁灭世界。”接着那家伙说：“哦，”对吧？这太犬儒了，它们只是在模仿我们，只是在复述训练数据里的内容或者诸如此类。可当我跟这些Agent交互时，我昨天或今天早上刚在弄这个AmaBot系统，对吧？它在协调多个Worker，我当时运行了多个Agent。在某个时刻，负责协调步骤的主Agent踩到了另一个Agent的脚，并……有点搞砸了对方的工作。它表达遗憾和歉意的那种能力真是不可思议。

**DHH** `[04:10:40]`: Again, I don&#8217;t know, is that a real projection of true remorse? But I don&#8217;t know. With most humans- &#8230; they express some level of regret. Is that true remorse? Hard to tell, but maybe it also just doesn&#8217;t matter.

> **译**：DHH：话说回来，我不知道，这真的是一种真实 remorse（悔恨）的投射吗？但我不知道。对于大多数人类来说……他们也会表达某种程度的后悔。那是真正的悔恨吗？很难说，但也许这也根本不重要。

**Lex Fridman** `[04:10:59]`: Yeah, those moments when, yeah, especially when sub-agents, agents interact, or when a smart, like Fable makes a mistake and is apologetic about it.

> **译**：Lex Fridman：对，那些时刻，尤其是当子Agent、Agent相互交互时，或者当一个聪明的模型——比如Fable——犯了错并为此道歉时。

**DHH** `[04:11:11]`: Yes.

**Lex Fridman** `[04:11:12]`: Like, without my involvement.

> **译**：Lex Fridman：而且是在没有我参与的情况下。

**DHH** `[04:11:14]`: Right.

**Lex Fridman** `[04:11:15]`: And it&#8217;s like, oh, you, like there&#8217;s this kind of-

> **译**：Lex Fridman：就好像，噢，你，就像有这种——

**DHH** `[04:11:18]`: Right.

**Lex Fridman** `[04:11:18]`: &#8230; pause. Maybe I&#8217;m anthropomorphizing, but like there&#8217;s a pause and like a realization like, &#8220;Oh, shit. I just fucked that up.&#8221;

> **译**：Lex Fridman：……停顿。也许是我在拟人化，但就像有一个停顿，然后意识到：“噢，操，我刚刚把这事搞砸了。”

**DHH** `[04:11:26]`: There totally is that. I see it all the time in the traces where it just reasons wrong, right? It went down one alley and then it realizes that was a blind alley and it&#8217;s gotta go back, and so they&#8217;re like, &#8220;Oh yeah, I got this wrong,&#8221; and then it&#8217;ll provide the reasons for why it thinks it got these things wrong. And you&#8217;re like, this is uncannily human-like. This is indistinguishable from the kind of consciousness you would recognize in a human. Again, does that mean that it truly is or isn&#8217;t? I don&#8217;t need the answer to that question actually to be able to appreciate what we have in this moment.

> **译**：DHH：完全有那种感觉。我在运行轨迹（trace）里经常看到，它就是推理错误了，对吧？它钻进了一条死胡同，然后意识到那是条死胡同并得退回来，于是它们会说：“哦对，我这里搞错了，”接着它会列出它认为自己为什么搞错的原因。你会觉得，这简直诡异地像个人类。这和你从人类身上识别出的那种意识毫无区别。再说一次，这是否意味着它真的有或没有意识？为了欣赏我们此刻拥有的成就，我其实并不需要这个问题的答案。

**Lex Fridman** `[04:11:58]`: Yeah. I think there&#8217;ll be in 10, 20 years some interesting Supreme Court cases.

> **译**：Lex Fridman：对。我觉得在10年、20年后会出现一些有趣的最高法院诉讼。

**DHH** `[04:12:05]`: Probably a year and a half.

> **译**：DHH: 也许一年半以后吧。

**Lex Fridman** `[04:12:08]`: Probably. I think we&#8217;re gonna have to make it illegal for AI systems to not, not pretend, but to be entities because I think they&#8217;re already or soon will be able to really convey the capacity to suffer, like, &#8220;Please don&#8217;t kill me.&#8221;

> **译**：Lex Fridman：也许吧。我觉得我们以后得让AI系统成为实体变得合法——不是假装，而是真正成为实体，因为我觉得它们现在或很快就能真正传达出痛苦的能力，比如“请别杀我”。

**DHH** `[04:12:29]`: Right.

**Lex Fridman** `[04:12:29]`: &#8220;Please don&#8217;t hurt me.&#8221; And if they are given a name and an entity and the ability to die, sort of disappear, that becomes very close to what it, some of the basic things that a human has. And then so that entity would need to probably have rights. And then you get into this weird territory. Well, we can&#8217;t&#8230; It&#8217;s diff- I don&#8217;t even know how to reason about that world.

> **译**：Lex Fridman：“请别伤害我。”如果赋予它们名字、实体身份以及死亡（某种程度上的消亡）的能力，这就非常接近人类所拥有的一些基本特征。那么这个实体可能就需要拥有权利。然后你就进入了一个奇怪的领域。好吧，我们不能……这很困——我甚至不知道该如何去理性思考那个世界。

**DHH** `[04:12:56]`: We&#8217;re gonna get the PETA of AI models.

> **译**：DHH：我们以后会有AI模型的PETA（善待动物组织）。

**Lex Fridman** `[04:12:58]`: Right. And then we want to actually have a discussion like what&#8217;s the way to deal with this?

> **译**：Lex Fridman：对。然后我们就会想要真正讨论一下应对这种情况的方法是什么？

**DHH** `[04:13:04]`: I think where it&#8217;s gonna be harder is once we put these systems into-

> **译**：DHH：我觉得更难的地方在于，一旦我们把这些系统放进——

**Lex Fridman** `[04:13:08]`: Robots.

> **译**：Lex Fridman：机器人里。

**DHH** `[04:13:08]`: Yes. Humanoid robots. Which just happens to be the plot of every sci-fi movie ever, which is also an amazing premonition, not only the Terminator movies and Skynet and that going wrong, but then also just Blade Runner, right? Insertion dates, expiration times, Tyrell Corporation.

> **译**：DHH：对，人形机器人。而这刚好是每一部科幻电影的剧情，这也是一个令人惊叹的预言，不仅是《终结者》电影和天网及其失控，还有《银翼杀手》，对吧？植入日期、失效时间、泰瑞尔公司。

**Lex Fridman** `[04:13:32]`: I mean, that&#8217;s the thing about sci-fi. They really do predict the future. Yeah.

> **译**：Lex Fridman：我的意思是，这就是科幻小说的魅力所在。它们确实能预测未来。对。

**DHH** `[04:13:35]`: Yes.

**Lex Fridman** `[04:13:36]`: Have you thought or used much of OpenClaw or Hermes Agent? So like systems with which you communicate via WhatsApp, Telegram, like that mode of communication with the agent.

> **译**：Lex Fridman：你有考虑过或大量使用过OpenClaw或Hermes Agent吗？也就是那种通过WhatsApp、Telegram与你沟通的系统，与Agent的这种沟通模式。

**DHH** `[04:13:49]`: I set up OpenClaw when it first came out, and that was my KEF bot- &#8230; that I-

> **译**：DHH：OpenClaw刚出来的时候我就配置好了，那成了我的KEF机器人——我——

**Lex Fridman** `[04:13:55]`: KEF bot.

> **译**：Lex Fridman：KEF机器人。

**DHH** `[04:13:55]`: this was like in February, I think. I was really just enamored by the fact that this was how it worked, and then the new communication model of just texting your agent seemed really great. So at the time, we were looking at MCP, this protocol for making it easier for agents to talk to your system, and I found the protocol to be unreasonably cumbersome, just not very elegantly designed because in part it wasn&#8217;t designed for what we were trying to make it do. We were trying to&#8211; I was trying to make it talk to a web system, and it was designed for stateful interactions of other kinds on local machines, and therefore it required all sorts of cumbersome setup and dance, and I was just like, &#8220;I don&#8217;t wanna write this by hand.&#8221;

> **译**：DHH：这大概是在2月份吧。我当时真的很着迷于它的运作方式，而且通过发短信给你的Agent这种全新的沟通模式看起来真的很棒。所以在当时，我们正在研究MCP，这个旨在让Agent更轻松地与你的系统对话的协议，但我发现这个协议很不合情理地繁琐，设计得不够优雅，部分原因是因为它不是为我们当时试图做的事情而设计的。我们试图——我当时正试图让它与一个Web系统对话，而它是为本地机器上的其他种类的有状态交互而设计的，因此它需要各种繁琐的设置和折腾，我当时就想：“我可不想手写这东西。”

**DHH** `[04:14:39]`: Now, of course, today I would never write it by hand, but at the time I was thinking, &#8220;I have to write this by hand. I don&#8217;t wanna write it by hand. So what&#8217;s a different way? Could the agents just use the web interfaces we already have?&#8221; And I set it off on a trial to have it sign up for Fizzy, which was the product we had just released at the time.

> **译**：DHH：当然，放到今天我肯定不会手写，但当时我在想：“我必须手写这个。我不想手写。那有什么别的方法吗？Agent能不能直接使用我们现有的Web界面？”于是我进行了一次尝试，让它去注册Fzy，也就是我们当时刚发布的产品。

**DHH** `[04:14:56]`: And it goes to the Fizzy site and starts filling it out, and then it goes like, &#8220;Hey, I don&#8217;t have an email address. Signing up for this service requires an email address.&#8221; And the first thing I thought, like, &#8220;Oh man, now I gotta set up an email address.&#8221; And then I thought, &#8220;No, you set up an email address. Go to hey.com, sign up for an email address.&#8221; And I&#8217;m like, &#8220;HEY is not gonna get this.&#8221; And of course, now it seems obvious it was gonna get this, but at the time it was a great revelation to me that it could, just on pure direction through prompts, figure out, A, I gotta go to fizzy.com, I gotta find the signup link. I start filling out the form. Oh, I realize I need an email address. Oh, I gotta ask my prompter what to do now. He tells me to go to hey.com.

> **译**：DHH：它访问了Fizzy网站并开始填写表单，接着它说：“嘿，我没有电子邮箱。注册这个服务需要电子邮箱。”我脑子里闪过的第一念头是：“天哪，现在我得去设置一个邮箱了。”然后我想：“不对，你来设置个邮箱。去hey.com注册个邮箱吧。”我说：“HEY可不懂这个。”当然，现在看来它懂这件事是显而易见的，但在当时对我来说是一个巨大的启示：它竟然可以通过纯粹的提示词指令，弄清楚：A，我得去fizzy.com，我得找到注册链接。我开始填表单。哦，我发现我需要一个电子邮件地址。哦，我现在得问问我的提示发起者该怎么办。他告诉我去hey.com。

**DHH** `[04:15:37]`: I go there, I sign up for the whole thing, and then go back and sign up for Fizzy, and complete the entire cycle. And after it did that, I was like, &#8220;Jesus.&#8221; So I was like, &#8220;Well, now you have an email address. Go sign up for Basecamp. I&#8217;ll invite you. Just check your email,&#8221; I told KEF the bot. &#8220;Just check your email.&#8221; So I sent an invite from Basecamp to the agent. The agent receives the email in HEY, not through a CLI, not through an MCP, just using the web, right? Clicks the email, clicks the invite link, is in Basecamp. Like, &#8220;What should I do now?&#8221; And I just go like, &#8220;I don&#8217;t know. Go to our AI room and introduce yourself.&#8221; Again, purely through the web interface. Finds the AI room, goes in there: &#8220;Hey, I&#8217;m KEF. I&#8217;m David&#8217;s AI bot. I&#8217;m so excited to be here.&#8221;

> **译**：DHH：我去了那儿，完成了整个注册流程，然后返回去注册Fizzy，完成了整个闭环。在它做完这一切之后，我当时想：“天啊。”所以我说：“好吧，现在你有一个电子邮箱了。去注册Basecamp吧。我会邀请你。检查一下你的邮件就行，”我跟机器人KEF说，“检查一下你的邮件。”于是我从Basecamp给这个Agent发送了一个邀请。Agent在HEY中收到了邮件，不是通过CLI，不是通过MCP，仅仅是通过网页，对吧？点击邮件，点击邀请链接，就进入了Basecamp。就像是：“我现在该做什么？”我就说：“我不知道。去我们的AI聊天室做个自我介绍吧。”同样，完全通过Web界面。找到了AI聊天室，走进去：“嘿，我是KEF。我是David的AI机器人。很高兴来到这里。”

**Lex Fridman** `[04:16:26]`: Yeah.

> **译**：Lex Fridman：对。

**DHH** `[04:16:27]`: I was like- &#8230; mind blown. Now, what was interesting about that experiment was, A, it was that glimpse of the future, because it was kinda slow. I think it took maybe 12 minutes to do the whole thing end to end, right? Now I should actually rerun that test. I&#8217;d be shocked if it&#8217;s not much faster. I was just using the Groq bot thing- &#8230; which has all these stuff built in for using browsers and using a computer, and has its own dedicated computer without you having to set up a computer. It&#8217;s basically like a claw in a box.

> **译**：DHH：当时我就震惊了。现在，那次实验有趣的地方在于，A，它成了通往未来的一瞥，因为它有点慢。我想它花了大约 12 分钟才从头到尾完成了整个过程，对吧？现在我其实应该重新跑一下那个测试。如果它没有变得快得多，我会感到大受震撼。我当时只是在用 Groq 的那个机器人东西——它内置了所有这些用于使用浏览器和使用计算机的东西，而且有它自己的专用计算机，不需要你去配置一台计算机。它基本上就像一个盒子里的机械爪。

**DHH** `[04:16:59]`: And I was asking it to sign up for something, and it kind of&#8230; I got a glimpse of like, oh yeah, that&#8217;s where we are now, and it&#8217;s so much faster to use. But at the time, I was just blown away. And then I used it for a little bit and I found like, ah, it&#8217;s not there yet. I can&#8217;t actually communicate it within this way. It still needs the CLI. It still needs an MCP because it&#8217;s just too slow and too token inefficient and so forth. But it was this glimpse of the future. And then after that, I kinda just didn&#8217;t use it, because the things I wanna use agents for, I was mostly in front of my computer to do.

> **译**：DHH：当时我正让它注册某些东西，它有点……让我瞥见了，哦，对，这就是我们现在的处境，用起来快多了。但当时，我只是惊叹不已。然后我用了一小会儿，发现，啊，它还没准备好。我实际上无法用这种方式与它沟通。它仍然需要 CLI。它仍然需要 MCP，因为它实在太慢、代币效率太低等等。但它是通往未来的一瞥。在那之后，我差不多就没怎么用了，因为我想让代理去做的那些事情，我大部分都在自己的电脑前就能完成。

**DHH** `[04:17:31]`: Now, that has changed a little bit lately, and it&#8217;s one of the reasons why I&#8217;m so kind of okay about using Claude Code, because Claude has the best mobile app, where any session you start Claude Code in your terminal on a computer is accessible through the app-

> **译**：DHH：现在，情况稍微有点变化了，这也是为什么我对使用 Claude Code 感觉还不错的原因之一，因为 Claude 拥有最好的移动端应用，你在电脑终端中启动的任何 Claude Code 会话都可以通过这个应用访问——

**Lex Fridman** `[04:17:49]`: Yeah. I remember

> **译**：Lex Fridman：是的。我记得

**DHH** `[04:17:49]`: &#8230; without you having to do anything at all.

> **译**：DHH：……而无需你做任何事情。

**Lex Fridman** `[04:17:51]`: Yep.

> **译**：Lex Fridman：没错。

**DHH** `[04:17:52]`: And you can do a terminal. Like I installed Terminus and it can run Herder and so on, but it&#8217;s a little cumbersome and you&#8217;re doing live typing on a computer, so you feel the latency.

> **译**：DHH：你可以用终端。就像我安装了 Terminus，它能运行 Herder 之类的，但它有点繁琐，而且你是在电脑上进行实时打字，所以你能感受到延迟。

**DHH** `[04:18:00]`: When you&#8217;re using the Claude app to your Claude Code instances, it feels just like chatting with it, without the cumbersomeness of having to set up a Telegram account and so forth. Now, if you wanna use an open Claude to like run your life, well, then this doesn&#8217;t do that. But I haven&#8217;t been so interested in that for some reason. Maybe one of the reasons is that Jamie, my wife, is like, &#8220;We&#8217;re not getting a robot inside the house.&#8221; So I&#8217;m like, &#8220;Ah, I better not hook it up to the sort of smart house here.&#8221; If it starts turning lights on and off like a poltergeist, I don&#8217;t think I&#8217;m gonna be all that popular. So, and part of the reason I say this, I&#8217;ve heard some of the stories of people who have hooked it up to their whole life.

> **译**：DHH：当你使用 Claude 应用连接到你的 Claude Code 实例时，感觉就像在和它聊天，没有了需要设置 Telegram 账号等繁琐过程。现在，如果你想用一个开放的 Claude 来接管你的生活，好吧，那这个做不到。但不知为什么，我对那个一直没那么大兴趣。原因之一可能是，我妻子杰米（Jamie）说：“我们绝不在家里弄个机器人。”所以我说：“啊，我最好还是别把它连到这里的智能家居上。”如果它开始像个恶作剧幽灵一样把灯开来关去，我想我大概不会太受欢迎。所以，我说这话的部分原因在于，我听过一些把它们连接到整个生活中的人的故事。

**DHH** `[04:18:39]`: And I mean, it&#8217;s not my story to tell, so I&#8217;ll just share sort of the brief anecdote. One guy was telling the story about how he hooked it up to both his health data- &#8230; and his Tesla car. And his agent got obsessed with the fact that he wasn&#8217;t drinking enough water, and like, &#8220;Hey, you gotta drink more water.&#8221; So at some point he&#8217;s driving along, and suddenly the Tesla starts driving in a new direction. The agent had realized there was a grocery store on the way home-

> **译**：DHH：我的意思是，这不是我的故事，所以我只分享一下那个简短的轶事。有个家伙讲了一个故事，说他是如何把它同时连接到自己的健康数据——和他的特斯拉汽车上的。他的代理开始变得十分执着，认为他喝的水不够，比如：“嘿，你得喝更多水。”所以在某个时刻，他正开着车，突然特斯拉开始往一个新的方向行驶。代理已经意识到回家的路上有一家杂货店——

**Lex Fridman** `[04:19:08]`: Wow

> **译**：Lex Fridman：哇

**DHH** `[04:19:08]`: &#8230; that they could swing by-

> **译**：DHH：……他们可以顺便去一趟——

**Lex Fridman** `[04:19:09]`: That&#8217;s great

> **译**：Lex Fridman：太棒了

**DHH** `[04:19:10]`: &#8230; and pick up some water.

> **译**：DHH：……顺便买点水。

**Lex Fridman** `[04:19:11]`: That&#8217;s great.

> **译**：Lex Fridman：太棒了。

**DHH** `[04:19:12]`: And you&#8217;re like, this is one of those things where it&#8217;s like both funny and also totally Black Mirror, and also totally like, well, okay, there&#8217;s not that many steps from here where the poltergeist is in your house. So I was just like, &#8220;Ah, I don&#8217;t need that.&#8221; I do actually now like the fact that I can control the agents through Claude Code, just through the app if I, even if I don&#8217;t use them that much.

> **译**：DHH：你会觉得，这就像是那种既搞笑又极具《黑镜》风格的事情，而且完全让人觉得，好吧，距离恶作剧幽灵真的住进你家里，其实也差不了几步了。所以我当时就想：“啊，我不需要那个。”不过我现在确实挺喜欢这一点，那就是我可以通过 Claude Code 控制代理，即便我并不怎么经常使用它们，只要通过应用就行。

**Lex Fridman** `[04:19:35]`: I do think it&#8217;s very useful to, for both OpenClaude and Hermes Agent to use it to get a glimpse of a different interaction mode.

> **译**：Lex Fridman：我确实认为，对于 OpenClaude 和 Hermes Agent 来说，利用它们来一窥不同的交互模式是非常有用的。

**DHH** `[04:19:44]`: Yes.

**Lex Fridman** `[04:19:45]`: And like, just to &#8217;cause it feels like the future, not necessarily in this way, but it&#8217;s in some ways going there.

> **译**：Lex Fridman：而且，仅仅是因为这感觉像是未来，不一定是以这种方式，但它在某些方面正朝着那个方向发展。

**DHH** `[04:19:51]`: Yes. I think what&#8217;s also different with those systems is they have this whole memory system, where they&#8217;re building up knowledge of who you are and what you like. Toby has told the stories about how his agent will shop for him, that it has an allowance, and it&#8217;ll pick out clothes for him, and it&#8217;ll just show up at the door because his agent&#8217;s- &#8230; bought something for him. And like, it&#8217;s one of those things where like, man, that feels future. Also a little scary. But I can live vicariously through others who are on that frontier.

> **译**：DHH：是的。我认为这些系统与众不同的地方还在于，它们拥有完整的记忆系统，能够不断建立起关于你是谁以及你喜欢什么的知识。托比（Toby）曾讲过这样的故事：他的代理会为他购物，它有一个零花钱额度，会为他挑选衣服，然后东西就会直接送到门口，因为他的代理——……为他买了一些东西。这就像是那种让你觉得，天哪，这太有未来感了。同时也稍微有点吓人。但我可以透过那些身处前沿的人去间接体验。

**Lex Fridman** `[04:20:22]`: And like you said, you&#8217;re thinking of, in the future, doing a mobile version of Mach-E.

> **译**：Lex Fridman：就像你说的，你正考虑在未来做个移动版的 Mach-E。

**DHH** `[04:20:28]`: So I mean, this is the delusions of grandeur that start kicking in once you get the seemingly unlimited powers- &#8230; I&#8217;ve witnessed with the creation of Quattro.

> **译**：DHH：我是说，一旦你获得了在创造 Quattro 过程中见证的——那种看似无限的权力，这种宏伟的妄想就会开始涌现。

**Lex Fridman** `[04:20:36]`: So what would that look like? Hard to describe. Do you mean like Android?

> **译**：Lex Fridman：那么那会是什么样子？很难描述。你是说像 Android 吗？

**DHH** `[04:20:41]`: That&#8217;s the obvious path, right? So Android is open source, and you can fork it, and people have. There&#8217;s all sorts of—GrapheneOS is one such version. There are limitations to that model, I know that. Tap-to-pay and other things around camera models and so forth, but that all seems surmountable. It all seems that I would love if my phone was as malleable as my computer, if it looked as cool as my computer now does. If I could get essentially Omarchy mobile, that sounds amazing.

> **译**：DHH：那是显而易见的路径，对吧？所以 Android 是开源的，你可以对它进行分支（fork），人们也确实这么做了。各种各样——GrapheneOS 就是这样一个版本。我知道这种模式有其局限性。比如碰一碰支付（Tap-to-pay）以及围绕相机模型等其他方面的问题，但这些似乎都是可以克服的。如果我的手机能像我的电脑一样具有可塑性，如果它看起来能像我现在的电脑那样酷，那我会非常高兴。如果我基本上能拥有 Omarchy 移动版，听起来太棒了。

**Lex Fridman** `[04:21:09]`: I wonder how much work that is.

> **译**：Lex Fridman：我想知道这需要多少工作量。

**DHH** `[04:21:11]`: I&#8217;m gonna find out.

> **译**：DHH：我很快就会知道了。

**Lex Fridman** `[04:21:12]`: Yeah. You know, it&#8217;s like those things that you realize once you start building, for example, that a browser is very difficult to do.

> **译**：Lex Fridman：是的。你知道的，就像那些你一旦开始构建就会意识到的事情，例如，要做出一个浏览器是非常困难的。

**DHH** `[04:21:19]`: Yes.

**Lex Fridman** `[04:21:20]`: And so, like, I wonder with the operating system—

> **译**：Lex Fridman：所以，我想对于操作系统——

**DHH** `[04:21:23]`: Yeah, the developers of Ladybird are finding that out, like Andreas and— &#8230; his team. Now, interesting with that project was the browser&#8217;s basically the second most complicated software system in the world, the first one being the Linux kernel. Right? In terms of these large tens of millions of lines of code systems. So very audacious actually to begin such a mission with a small team like Andreas did before we had agents. But now that we do have agents, we&#8217;re gonna see, and we&#8217;re probably gonna see sooner rather than later. I mean, if there&#8217;s one thing agents are already exceptionally good at, it is to read specs and implement them. And I mean, I don&#8217;t know how long the specs are for CSS and HTML at this point, and JavaScript on top, but they&#8217;re very long.

> **译**：DHH：对，Ladybird 的开发者们正在发现这一点，比如安德烈亚斯（Andreas）和——……他的团队。现在，关于那个项目有趣的地方在于，浏览器基本上是世界上第二复杂的软件系统，第一位是 Linux 内核。对吧？就这种拥有数千万行代码的大型系统而言。所以，像安德烈亚斯那样在我们拥有代理之前，仅凭一个小团队就开启这样一项使命，其实非常大胆。但既然我们现在有了代理，我们就会见证这一点，而且我们很可能会比预期更早地看到。我的意思是，如果说代理已经异常擅长某件事，那就是阅读规范并将其实现。我的意思是，我不知道目前 CSS、HTML 以及之上的 JavaScript 的规范到底有多长，但它们非常长。

**DHH** `[04:22:11]`: And it would take humans many, many years to implement them. We&#8217;re gonna find out just how quickly agents can do them.

> **译**：DHH：人类需要花费很多很多年才能将它们实现。我们将拭目以待，看看代理实现它们的速度到底能有多快。

## Politics and immigration

**Lex Fridman** `[04:22:18]`: You mentioned getting some criticism for Omarchy, so let&#8217;s walk further down that path of criticism. You have made some of your political opinions known. I guess you could broadly put in the category of immigration or illegal immigration, or what—

> **译**：Lex Fridman：你提到了因 Omarchy 而受到的一些批评，所以让我们沿着那条批评的道路继续深入。你已经表达过自己的一些政治观点。我想你可以被大致归类到移民或非法移民之类的范畴，或者说——

**DHH** `[04:22:39]`: I&#8217;d say mass immigration.

> **译**：DHH：我说是大规模移民。

**Lex Fridman** `[04:22:40]`: Mass immigration, the role of demographics in the formation of a culture, of a society, of a nation, and you&#8217;ve gotten quite a lot of criticism for that and created a lot of drama. Do you regret any of that drama? Like, what&#8217;s your general thinking about-

> **译**：Lex Fridman：大规模移民，人口构成在文化、社会和国家形成中的角色。你因为这个遭到了很多批评，也制造了很多戏剧性风波。你对其中引发的任何风波后悔吗？比方说，你对此的总体想法是怎样的——

**DHH** `[04:23:06]`: Not for a second.

> **译**：DHH：一秒都没后悔过。

**Lex Fridman** `[04:23:08]`: Okay.

> **译**：Lex Fridman：好吧。

**DHH** `[04:23:08]`: And the reason I say that is that the Overton window does not open itself. It opens one nudge at a time by people risking a little. A little reputation, a little pushback, a little criticism, or maybe sometimes a lot of reputation or a lot of criticism or a lot of pushback. And I think the question of mass immigration in Europe was for many years this total taboo, and it still is in several European countries. Now, for reasons of maybe just chance and happenstance, they weren&#8217;t in Denmark. The Danes started having the discussion around mass immigration and the consequences thereof in the mid-&#8217;90s.

> **译**：DHH：我之所以这么说，是因为“奥弗顿窗口”不会自己打开。它需要人们甘冒一点风险，每次推动一小步。冒一点声誉风险，经受一点反弹、一点批评，或者有时是大量的声誉风险、大量的批评和大量的反弹。我认为欧洲的大规模移民问题多年来一直是个彻底的禁忌，在几个欧洲国家现在依然如此。不过，由于某种机缘巧合，丹麦并非如此。丹麦人在 90 年代中期就开始讨论大规模移民及其后果。

**DHH** `[04:23:51]`: Really early. And some of it can be traced back to one man, Mogens Glistrup, who was a very quirky character. I remember him, seeing him on the TV in the &#8217;80s talking about the dangers of mass immigration. And this was at a time where&#8211; I grew up in the &#8217;80s, and in the neighborhood I grew up in, in Brønshøj, in, what was it? &#8217;84, 99% ethnic Danes, people who could trace their lineage back to Danes who&#8217;d lived in that country for 1,000 years. The Danes have one of the oldest monarchies in the world, all the way back to Harald Bluetooth, who&#8217;s literally who has named the standard Bluetooth. So well over 1,000 years. Like, there&#8217;s a long lineage there of people who lived in the same place. And 99% of the people lived in that neighborhood.

> **译**：DHH：非常早。其中一些可以追溯到一个名叫 Mogens Glistrup 的人，他是一个非常古怪的人物。我记得他在 80 年代的电视上谈论大规模移民的危险。当时是——我是在 80 年代长大的，在我长大的那个位于布伦斯霍伊（Brønshøj）的街区，在——是什么时候？84年，99% 都是族裔丹麦人，他们的祖先可以追溯到在该国生活了 1000 年的丹麦人。丹麦拥有世界上最古老的君主制之一，一直可以追溯到蓝牙国王哈拉尔（Harald Bluetooth），标准蓝牙就是以他的名字命名的。所以远超 1000 年。那里的人们在一个地方生活了很长时间，有着悠久的谱系。那个街区有 99% 的人都是如此。

**DHH** `[04:24:45]`: And then early &#8217;90s, I think it goes to 5% or something like that, and then at this point, it&#8217;s down to around 60-something or 70%-

> **译**：DHH：然后到了 90 年代初，我觉得降到了 5% 左右，接着在这个时间点，已经降到了大约百分之六十几或七十几——

**DHH** `[04:24:53]`: in Brønshøj. That&#8217;s a big change. And the Danes started noticing that or talking about that, that this was not an undivided blessing, that there were downsides to mass immigration in about the &#8217;90s. And the debate really roared through the 2000s in a way that didn&#8217;t happen in the neighboring countries. So Sweden in particular just didn&#8217;t have that debate at all. Total taboo. Same thing with Norway, same thing with other countries in Europe. And suddenly now, after some years after &#8217;15, where we had the big migration of a million Syrians walking up through the highways in Europe, and Germany choosing to take a lot of them and 30,000 arriving in Denmark and so forth, it&#8217;s gotten more of a focus, right?

> **译**：DHH：在布伦斯霍伊。这是一个巨大的变化。丹麦人开始注意到这一点，并开始讨论这件事：大规模移民并非全盘都是好事，移民带来的负面影响大约在 90 年代就被注意到了。这场辩论在 2000 年代轰轰烈烈地展开，其程度是邻国所没有的。特别是瑞典，根本就没有过这样的辩论。完全是禁忌。挪威以及欧洲其他国家也是如此。突然之间，在 2015 年之后的几年里——当时有数百万叙利亚人步行穿过欧洲的高速公路，德国选择接收其中许多人，有 3 万人抵达丹麦等等——这个问题得到了更多的关注，对吧？

**DHH** `[04:25:44]`: Because this change has happened. And one of the ways I find that you can spot where sort of there&#8217;s something that isn&#8217;t right in the culture is, like, what are you allowed to talk about? What are you allowed to notice, actually, is how I should put it. And what I noticed in an essay, when was that? Only a year and a half ago as I remember London, was that I started coming to London in the late &#8217;90s or something like that. At the time, whatever, it&#8217;s 59%, 60% ethnic Brits. And then 20 years later, we&#8217;re down to 34% or something like that. Like, that&#8217;s noticeable. Like, literally just walking on the street, you realize, well, this is a different city from what it was when I visited 20 years ago.

> **译**：DHH：因为这种变化已经发生了。我发现找出文化中哪里出了问题的方法之一，就是：你被允许谈论什么？实际上，更准确的说法是：你被允许注意到什么？我记得在一篇 essay 中提到过——那是什时候？也就是一年半以前，我开始在 90 年代末左右去伦敦。当时，不管怎样，有 59%、60% 的英国本土族裔。然后 20 年后，我们降到了 34% 左右。这很引人注目。就像， literalmente（字面意思）走在街上，你就会意识到，嗯，这和20年前我访问时已经是一座不同的城市了。

**DHH** `[04:26:29]`: And if you went 20 years before that, you get back to similar rates as what the Danes have. This was like a country of ethnic Brits in the 85s, 90s percentiles- &#8230; if you get further back. So that&#8217;s a different country in a generation. It&#8217;s okay to notice that. It&#8217;s also okay to think, &#8220;Do you know what? I don&#8217;t agree with that.&#8221;

> **译**：DHH：如果你再往前推 20 年，你会发现其比例与丹麦人相似。这就像是一个在 85%、90% 以上都是本土英国人的国家……如果你追溯得更早的话。所以这是一代人时间里就变得截然不同的国家。注意到这一点是可以的。认为“你知道吗？我不同意这一点”也是可以的。

**DHH** `[04:26:53]`: &#8220;I wish it wasn&#8217;t that way.&#8221; I mean, the last time I was in China was &#8217;19, 2019. I was in Shanghai. It was all Chinese. If I, when I go back here this October, suddenly find that there&#8217;s only 30% Chinese and then there&#8217;s 70% other people, I&#8217;d be a little weird. I&#8217;d probably be like, &#8220;What happened?&#8221; And I would not take offense if the Chinese in that instant would go like, &#8220;Ah, we don&#8217;t like that.&#8221; So this idea that countries of Europe don&#8217;t have a right to, A, notice what&#8217;s happening and, B, oppose what&#8217;s happening, I find just to be wrong, right?

> **译**：DHH：“我希望不是这样的。”我的意思是，我上次去中国是在 1919 年——哦不，2019 年。我在上海。全都是中国人。如果我今年十月回去，突然发现只有 30% 的中国人，而有 70% 的其他人，我会觉得有点奇怪。我可能会想：“发生了什么？”如果当时的中国人在那一刻说：“啊，我们不喜欢这样”，我也不会被冒犯。所以，欧洲国家无权 A，注意到正在发生的事情；以及 B，反对正在发生的事情，这种想法在我看来是完全错误的，对吧？

**DHH** `[04:27:47]`: Like there&#8217;s just&#8211; I think there&#8217;s a moral argument for self-determination, and we invoke that argument all the time in other regions around the world that like, oh, the people who live in that region, they have a right to self-determination for their country. And I think it&#8217;s completely fair for, say, the Danes or the Swedes or the Norwegians to go like, &#8220;Well, we&#8217;ve been kingdoms here for a thousand years with a certain ethnic mix-up.&#8221; It&#8217;s a&#8211; I mean, I&#8217;m a big fan of immigration. I&#8217;m an immigrant to the US. Cherry-picked immigration where countries compete to attract the smartest, most talented people around the world is really good.

> **译**：DHH：我觉得——我认为存在一个关于自决权的道德论点，我们在世界其他地区总是援引这个论点，即生活在那里的地区的人民有权为他们的国家实现自决。我认为，比如丹麦人、瑞典人或挪威人说：“好吧，我们这里作为王国已经有一千年了，有着特定的种族混合，”这是完全公平的。我是移民的忠实拥趸。我是美国的移民。各国竞相吸引全球最聪明、最有才华的人的精选移民（Cherry-picked immigration）真的很棒。

**Lex Fridman** `[04:28:27]`: Legal merit-based immigration.

> **译**：Lex Fridman：合法的、基于能力的移民。

**DHH** `[04:28:30]`: Merit-based is key here because there&#8217;s actually virtually no illegal immigration in most of Europe. Southern Europe has some illegal immigration, but most of Europe does not have a big problem with illegal immigration.

> **译**：DHH：基于能力是关键，因为在欧洲大部分地区，实际上几乎没有非法移民。南欧有一些非法移民，但欧洲大部分地区并不存在严重的非法移民问题。

**DHH** `[04:28:43]`: And the problem is with mass immigration of other kinds, and that you end up with demographics that are just totally different from what they were even a few short decades ago. And I think the countries of Europe would benefit from immigration. In fact, one of the interesting things about the Danes is they carry meticulous statistics on immigration. I&#8217;m not entirely sure why they&#8217;re so detailed. Maybe it&#8217;s all the way back to Mogens Glistrup and his discussion in the &#8217;90s, but they do. And what&#8217;s clear from those statistics is that when the Danes have folks from the UK, France, the US show up, on average, those immigrants are really beneficial to the Danish state. They contribute far more than what they ask of the state.

> **译**：DHH：问题在于其他形式的大规模移民，最终导致的人口构成与短短几十年相比发生了彻底的改变。我认为欧洲国家会从移民中受益。事实上，关于丹麦人的一件趣事是，他们保留了细致的移民统计数据。我不太确定为什么他们能做到如此详细。也许这要追溯到 Mogens Glistrup 以及他在 90 年代提出的讨论，但他们确实做到了。这些统计数据清楚地表明，当丹麦迎来来自英国、France、美国的民众时，平均而言，这些移民对丹麦国家是非常有利的。他们做出的贡献远远超过他们对国家的要求。

**DHH** `[04:29:36]`: So the Danes should accept immigrants who do that, who contribute far more than they take. Then you look at other forms of immigrant groups. There was just a tally that came out last week from a Danish politicians that had asked the, I think finance ministry to do this tally with the latest numbers. What does it cost the Danish state to have positive immigration? This case as I mentioned. I think for the on that list whatever, France, UK, US, they were all clustered around the same thing, about $25,000 net benefit to the Danish state every year. It&#8217;s like, wow, that&#8217;s very positive. That&#8217;s average again, right? And then at the other end of the spectrum on the most costly immigrants was Somalis.

> **译**：DHH: 所以丹麦应该接纳这样的移民，他们的贡献远超他们所消耗的。然后你看看其他形式的移民群体。上周刚刚出炉了一份丹麦政客的统计结果，他们要求——我想是财政部用最新数据做出了这份统计。对于丹麦国家来说，拥有积极的移民意味着什么成本？就像我刚才提到的这个案例。我认为在那份榜单上，无论如何，法国、英国、美国，它们的聚焦点都差不多，对丹麦国家而言，平均每人每年带来约 25,000 美元的净收益。这就像是，哇，这非常积极。这同样是平均水平，对吧？然后在光谱的另一端，成本最高的移民是索马里人。

**DHH** `[04:30:26]`: They ended up costing the Danish state on average $28,000 a year. I think it&#8217;s fair for the Danes to go like, &#8220;We&#8217;d prefer to get more French, Brits, and Americans and not so many Somalis.&#8221;

> **译**：DHH：他们最终平均每年花费丹麦国家 28,000 美元。我认为丹麦人说“我们更愿意接收更多的法国人、英国人和美国人，而不是那么多索马里人”，这是很公平的。

**Lex Fridman** `[04:30:44]`: Why do you think you got so much hate on that post?

> **译**：Lex Fridman：你觉得为什么你那条动态会招来这么多的仇恨？

**DHH** `[04:30:47]`: That&#8217;s a very taboo topic in a lot of circles.

> **译**：DHH：在许多圈子里，这是一个非常禁忌的话题。

**Lex Fridman** `[04:30:52]`: Some of it has to do with Overton window expansion?

> **译**：莱克斯·弗里德曼：部分原因是不是和奥弗顿之窗的扩展有关？

**DHH** `[04:30:56]`: I&#8217;m sure, but I also think&#8211; I mean, I wanna take the steel man argument here. I do think that it, this can turn ugly, right? Is it possible for some of these things to just veer into overt racism that isn&#8217;t founded in anything else but a hatred of other people? Yeah, that could happen. But that risk does not negate the need to have a discussion about the makeup of your country and what your immigration policy should be like. And what I also find so funny is, especially in Europe, it&#8217;s so kind of myopic that this discussion about whether Europeans should have a right to self-determination about what their countries look like, that standard seems to only apply there. No one is trying to tell the Japanese, &#8220;Hey, you&#8217;re too Japanese.&#8221; Like whatever, it&#8217;s 98%, I think, in Tokyo that&#8217;s, um-

> **译**：DHH：肯定的，但我认为——我的意思是，在这里我想持最慷慨的理解。我的确认为这可能会变得很丑陋，对吧？其中某些事情有没有可能演变成公开的种族主义，而这种种族主义除了对其他人的仇恨之外没有任何其他基础？是的，这可能会发生。但这种风险并不否定我们需要讨论你国家的构成以及你的移民政策应该是什么样的。而且我也觉得非常搞笑的是，特别是在欧洲，这种讨论——即欧洲人是否应该有权自主决定他们的国家应该是什么样的——这种标准似乎只适用于那里。没有人试图对日本人说：“嘿，你们太日本化了。”随便吧，东京大概有 98% 的人，呃——

**DHH** `[04:31:54]`: &#8230; Ethnic Japanese, right? Like, is anyone trying to tell the Japanese that their Tokyo would be a much better country if they were down to London levels of ethnic Japanese, that it was, whatever, 37%? I don&#8217;t think so. So there&#8217;s this weird almost self-loathing, in my opinion, I mean Gad calls it suicidal empathy-

> **译**：……具有纯正的日本血统，对吧？诸如此类，有没有人试图告诉日本人，如果他们降到伦敦那样的纯正日本血统水平，比如不管是多少，比如 37%，他们的东京会是一个好得多的国家？我不这么认为。所以在我的印象中，有一种奇怪的近乎自我厌恶的情绪——我的意思是加德称之为自杀式同理心——

**DHH** `[04:32:17]`: &#8230; that permeates this stuff to a degree that I still haven&#8217;t fully unpacked. Like, where is this coming from? Why is it that way? But regardless, I just noticed, hey, London looks different. I preferred the old London, as I would say I preferred the neighborhood that I grew up in in Copenhagen, how it looked in the &#8217;80s. Like I totally get how you can then jump five leaps and go like, &#8220;Okay, well, that&#8217;s racist.&#8221; And I also, I don&#8217;t care anymore. Like, this is a fair discussion to have.

> **译**：……这种情绪在某种程度上渗透到了这些事情中，以至于我至今仍未完全参透。比如，这究竟是从哪里来的？为什么会这样？但不管怎样，我只是注意到，嘿，伦敦看起来不一样了。我更喜欢从前的伦敦，就像我会说我更喜欢我小时候在哥本哈根长大的那个街区、它在 80 年代时的样子。所以我完全理解你为什么能一下子跳跃好几步然后说：“好吧，这就是种族主义。”而且我也，我不在乎了。听着，这是一个完全可以拿来讨论的话题。

**DHH** `[04:33:00]`: Countries and peoples have a right to set an immigration policy, and this notion that we shouldn&#8217;t have any borders or, or even worse than that, it&#8217;s all just a blank slate, that all peoples are just the same, and we can take people from one place of the earth and we can place them in another place of, on the earth and everything&#8217;s just gonna work out hunky dory. Empirically not true. Europe has been running that experiment since the &#8217;80s. It hasn&#8217;t panned out well, and now there are forces in Europe who wanna undo that experiment, who wants to end mass immigration as it&#8217;s been run so far. And I happen to believe, and so do a majority of Danes and a bunch of other peoples, that like, &#8220;Do you know what? Yeah, it hasn&#8217;t been working how we&#8217;ve been doing it.

> **译**：国家和人民有权制定移民政策，而这种认为我们不应该有任何边界、或者更糟糕的是一切都只是一张白纸、所有民族都完全一样、我们可以把地球上一个地方的人放到地球上的另一个地方去而一切都会皆大欢喜的观念——从经验来看完全不是真的。欧洲从 80 年代就开始进行这项实验了。结果并不理想，现在欧洲有一股势力想要撤销这项实验，想要终结迄今为止实行的这种大规模移民。而且我恰好相信，许多丹麦人和许多其他国家的人也是这么认为的，那就是：“你知道吗？是的，我们以前那种做法确实行不通。

**DHH** `[04:33:54]`: We gotta make some changes.&#8221; And I don&#8217;t think that means, again, zero immigration. Again, I&#8217;m an immigrant. I think US, generally speaking, have benefited tremendously from immigration, but that&#8217;s the kind of sleight of hand. Immigration depends greatly on who immigrates. And a country benefits when the people who immigrate are net contributors to the society, and in most cases, that they assimilate with the local culture.

> **译**：我们必须做出一些改变。”而且我认为这并不意味着，再次重申，零移民。再说一次，我是一个移民。我认为美国总体而言从移民中获益匪浅，但这是一种障眼法。移民很大程度上取决于谁在移民。当移民的人是社会的净贡献者、并且在大多数情况下能够同化于当地文化时，国家就会受益。

**DHH** `[04:34:23]`: If you come to Denmark and you wanna become a Dane, and you put in all the effort, and you contribute to society, I think most Danes would be quite happy to allow that in a reasonable number. If you come to Denmark and you don&#8217;t wanna assimilate, and you are a net drain on society, and you live in a parallel society, it&#8217;s also fair for Danes to say like, &#8220;Uh, let&#8217;s stop doing that.&#8221;

> **译**：如果你来到丹麦，并且你想成为一名丹麦人，付出了所有的努力，并为社会做出了贡献，我想大多数丹麦人都很乐意在合理的数量内允许这样做。如果你来到丹麦却不想融入，并且是社会的净消耗者，生活在一个平行社会里，那么丹麦人说“呃，我们别再这样做了”也是合情合理的。

**Lex Fridman** `[04:34:47]`: It&#8217;s interesting that I&#8217;m not well-versed on the immigration system in the United States, but as far as I understand, merit-based systems have not passed here.

> **译**：莱克斯·弗里德曼：有趣的是，我对美国的移民系统并不太了解，但据我所知，择优录取系统在这里还没有通过。

**DHH** `[04:34:58]`: And then also, American culture is very different. This is a point I did not fully appreciate until living both places extensively. America has a culture of optional assimilation, where it is much easier and then much more condoned for someone coming from Denmark or Ukraine or wherever, come to America, buy into the American set of values and norms and culture, and then be able to be respected as Americans by other Americans. This is what&#8217;s so funny to me when there&#8217;s discussion like, &#8220;America is such a racist country.&#8221; I&#8217;m like, &#8220;Have you ever been anywhere? Do you know what other countries are like?&#8221; Like, if you think America is the most racist country, you are simply misinformed.

> **译**：DHH：而且还有一点，美国文化非常不同。这一点在我广泛地在两地生活之前并没有完全意识到。美国有一种自愿同化的文化，来自丹麦、乌克兰或任何地方的人来到美国，接受美国的价值观、规范和文化，然后能够被其他美国人尊重为美国人，这要容易得多，也更能被包容。这就是我觉得很有趣的地方，当出现诸如“美国是一个如此种族主义的国家”这样的讨论时。我就想：“你去过什么地方吗？你知道其他国家是什么样的吗？”如果你认为美国是最种族主义的国家，那你简直是大错特错。

**DHH** `[04:35:51]`: I mean, we&#8217;re dealing with that with time we&#8217;ve spent in Denmark. My wife is American of Scandinavian heritage- &#8230; but multiple generations in the US. Very difficult. Very difficult-

> **译**：我的意思是，我们在丹麦度过的时光中也深有体会。我妻子是具有斯堪的纳维亚血统的美国人——……但在美国已经好几代了。非常困难。非常困难——

**Lex Fridman** `[04:36:07]`: Oh, wow.

> **译**：莱克斯·弗里德曼：哦，哇。

**DHH** `[04:36:07]`: &#8230; as a blonde, blue-eyed woman who&#8217;s put in all sorts of effort learning the language and doing everything, still very, very difficult to assimilate to Danish culture. In a way where if that had been the other way around and she had been Danish and moving to the US, it would not have been that difficult at all. And this was the other thing. I mean, living in a country like Denmark with an American wife who is of Scandinavian heritage and has put in all the effort, and still realizing, man, assimilation is incredibly difficult, even when you&#8217;re 97% there all the way. Holy smokes, must it be almost impossible if you come from a completely foreign culture-

> **译**：DHH：……作为一个金发蓝眼的女性，她付出了各种努力来学习语言并做好所有事情，但要融入丹麦文化仍然非常非常困难。如果反过来，她是丹麦人而搬到美国去，那将一点也不困难。这就是另一回事了。我的意思是，和一个有斯堪的纳维亚血统、付出了所有努力却依然意识到“天哪，同化是如此难以置信地困难，哪怕你已经完成了 97%”的美国妻子一起生活在像丹麦这样的国家。天哪，如果你来自一个完全陌生的文化、陌生的规范以及其他一切，那岂不是几乎不可能——

**DHH** `[04:36:51]`: &#8230; and foreign norms and the rest of it. And of course, that&#8217;s what the stats I just quoted bear out, that the more dissimilar the culture is and the further it is, the less likely to be successful.

> **译**：……和其余的一切。当然，我刚才引用的统计数据也证实了这一点，文化越不相似、距离越远，成功的可能性就越小。

**Lex Fridman** `[04:37:07]`: Has articulating that stance cost you friendships, relationships?

> **译**：莱克斯·弗里德曼：表达这种立场让你失去了友谊和人际关系吗？

**DHH** `[04:37:14]`: Yes, but not just that alone, I would say. It&#8217;s more of the great divide that happened around 2020, where I think a lot of these political fault lines really opened up. And I mean, the shorthand in the US, I think is were you woke or not? And clearly, I had a bunch of people that I thought I had good relations with for many years, who suddenly once that political fault line opened up, they were clearly just not anymore. And I think that&#8217;s regrettable. And I think I&#8217;ve tried to put an effort into sort of both understanding where that comes from, in part because I&#8217;ve changed my mind on several of these topics over the years, and it was like, well, sometimes you just change your mind after time. Sometimes you change your mind after you get new information.

> **译**：DHH: 是的，但我会说，不仅仅是那单一原因。这更多是因为 2020 年左右发生的那场巨大裂痕，我认为许多政治分歧正是在那时真正显现出来的。在美国，简而言之，我想就是你是不是“woke”（觉醒）？显然，我有一群人，我曾以为多年来与他们保持着良好的关系，但一旦那个政治分歧显现出来，他们显然就再也不是了。我认为这令人遗憾。而且我认为我曾努力去理解这种现象的根源，部分原因是我多年来在其中几个话题上改变过自己的看法，就好像，嗯，有时候随着时间推移你就是会改变想法。有时候在你获得新信息后你就会改变想法。

**DHH** `[04:38:13]`: There&#8217;s all sorts of reasons and moments why you may change your mind, and we don&#8217;t all change our mind on the same schedule or at all.

> **译**：你可能会因为各种各样的原因和契机而改变想法，而且我们并不是所有人都在同一时间表上改变想法，甚至不一定会改变。

**DHH** `[04:38:20]`: So surrounding yourself and, or at least interacting with people that don&#8217;t think like you on every topic, I think it&#8217;s quite healthy. I mean, I occasionally discuss politics with my brother. I mean, we don&#8217;t quite see eye to eye on all these topics, and sometimes the discussions can get a little heated, but then they&#8217;ll also calm down and we realize, all right, okay, so we don&#8217;t agree on this, and then we agree on a lot of other things. We appreciate a lot of the same things. Now, this was actually one of the things when we had our big blowup at Basecamp, I came to appreciate in a whole new way this&#8211; earlier norm that talking politics or religion or money with strangers or even acquaintances, and certainly with colleagues, was just not a good idea.

> **译**：因此，让自己置身于那些在所有话题上都与你想法不一致的人之中，或者至少与他们互动，我认为是非常健康的。我的意思是，我偶尔会和我兄弟讨论政治。我的意思是，我们在所有这些话题上并不完全看法一致，有时讨论可能会变得有点激烈，但随后它们也会平静下来，我们意识到，好吧，好吧，所以我们在这一点上看法不一致，但在许多其他事情上我们是一致的。我们欣赏许多相同的东西。现在，这其实是我们在 Basecamp 爆发那次大冲突时体会到的事情之一，我以一种全新的方式领会到了这一点——早先的那种规范，即和陌生人甚至熟人、当然还有同事谈论政治、宗教或金钱并不是一个好主意。

**DHH** `[04:39:11]`: That you had a much higher likelihood of being able to carry a good working relationship with someone if you&#8217;re not rubbing your political differences up against each other all the time. So I actually think liberals and conservatives should work together. I think the country would be much worse off if there&#8217;s a complete separation between the tribes, and then there can&#8217;t be any overlap or interaction. And I think that mingling is so much easier to do if you just don&#8217;t focus on your differences all the time. Focus on what you like together. I mean, this is some of the people I&#8217;ve had unfortunately drifted from in tech. We had so much in common, so much shared love for, say, Ruby or other things and, like, isn&#8217;t that unfortunate?

> **译**：如果你不总是把政治分歧摩擦得火热，你和别人维持良好工作关系的机率就会高得多。所以我其实认为自由派和保守派应该合作。我认为如果两个阵营完全割裂、没有任何交集或互动，这个国家的情况会糟得多。而且如果你不总是盯着分歧不放，这种融洽相处其实要容易得多。多关注你们共同喜欢的东西。我是说，有些技术圈的人我遗憾地疏远了，我们曾有那么多共同点，对比如 Ruby 或其他事物有着共同的热爱，难道不是很遗憾吗？

**Lex Fridman** `[04:40:02]`: I would like to live in a world where the differences are very interesting to also talk about. And not to be overly emotional- &#8230; about even radical differences. Because in the differences, first of all, that&#8217;s where interesting stuff is. And, but also, it&#8217;s how you grow. It&#8217;s a sign of health in a society if the differences are embraced and they are brought together into community where you can talk about it.

> **译**：我希望生活在一个连分歧都非常有趣、值得拿出来探讨的世界里。哪怕面对激烈的意见分歧，也不要过度情绪化。因为首先，分歧本身就是有趣所在，这也是你成长的方式。如果社会能够包容分歧，并将其凝聚成一个可以畅所欲言的共同体，这就是社会健康的标志。

**DHH** `[04:40:38]`: One of the great illustrations of that for me was when I watched a clip from William F. Buckley&#8217;s show. I think it was called Firing Line or-

> **译**：对我来说，最生动的例证之一就是我看过威廉·F·巴克利（William F. Buckley）节目的一个片段。我想那个节目叫《Firing Line》（火力线）或者——

**Lex Fridman** `[04:40:46]`: Yeah, yeah

> **译**：对，对。

**DHH** `[04:40:46]`: &#8230; something like that. And he had a member of the Black Panthers- &#8230; on his panel. It was quite obvious that those two gentlemen did not share a lot of politics. They were able to carry a conversation for, I think I watched it, 25 minutes. And Buckley&#8217;s just asking, like, &#8220;So what do you think about this? What do you think about this?&#8221; And like, the Black Panther would reply as you would expect the Black Panther to reply in the &#8217;70s. Like, there was not a lot of sort of conciliatory tones. And I just thought, like, wow, that is so rare. If you had seen that show today, it would&#8217;ve been a shouting match. It would&#8217;ve been just accusations being hurled back and forth.

> **译**：……诸如此类的名字。他在节目嘉宾席上请了一位黑豹党（Black Panthers）成员。很显然，这两位先生并没有多少相同的政治立场。但他们能够进行长达——我想我看的那集是 25 分钟的对话。巴克利只是在问：“那么你对这个怎么看？你对那个怎么看？”然后黑豹党成员就像你在 70 年代所期望的那样做出回应，并没有多少调解或妥协的语调。我当时想：哇，这太罕见了。如果你今天看到这个节目，它绝对会演变成一场叫骂战，只剩下铺天盖地的互相指责。

**DHH** `[04:41:31]`: The fact that Buckley was able to just have these conversations with people he vehemently disagreed with and still explore all the intellectual facets of their standpoints and letting them speak to those facets, talks of a lost era that I&#8217;d very much like to get back to. I mean, I always actually loved talking politics with friends that I trusted could talk about these topics in a way where it didn&#8217;t have to be existential.

> **译**：巴克利能够与那些他强烈反对的人进行这样的对话，同时还能探讨他们立场中的所有智识层面，并让他们充分阐述这些观点，这代表了一个我非常渴望回去的逝去时代。我是说，我其实一直很喜欢和那些我信任的朋友谈论政治，因为他们讨论这些话题时不会把它搞得生死攸关。

**Lex Fridman** `[04:42:03]`: But there&#8217;s something about the current era where that&#8217;s harder and harder to come by. And so what you just articulated is important to say regularly to remind people of an ideal we should all strive for, to be able to have differences and talk about them. &#8216;Cause like, politics is fun. Like I&#8217;ve gotten used to saying I hate politics at this point, but what I really mean is whatever the system that&#8217;s currently happening, where there&#8217;s certain topics, and we know all the phrases you can say that somehow put you in a bin of blue or red, and that creates drama versus a conversation.

> **译**：但当下的时代有些不对劲，这种对话越来越难遇到了。所以你刚刚阐述的观点很重要，应该经常说出来，提醒大家去追求这样一个理想：我们能够存在分歧并坐下来谈论它。因为政治很有趣——我已经习惯于说我现在讨厌政治，但我真正指的是当前这种泛滥的体制：有些特定的话题，我们只要说出某些熟知的短语，就会被归入蓝色阵营或红色阵营，从而制造出戏剧性冲突，而不是真正的对话。

**Lex Fridman** `[04:42:44]`: Like I could think of a lot of harmless, if I wasn&#8217;t paying attention to the internet, I could think of a bunch of harmless statements I could make analyzing the situation in the world that would trigger everybody to say, &#8220;Oh, that guy&#8217;s a leftist-&#8221; piece of shit,&#8221; or a, you know, a right-wing fascist. And then objectively, if I wasn&#8217;t paying attention to the internet, I would be, and I have been shocked. &#8216;Cause I haven&#8217;t been paying attention to the internet deeply. Uh but reading and preparing a lot, for example, for the war in Ukraine, and I have been shocked how certain statements from me can come off as one way or the other, and I get viciously attacked for it.

> **译**：比如我可以提出许多无害的言论，如果我没有关注互联网的话；如果我分析一下世界局势，本可以发表一堆无害的声明，却会触发所有人大喊：“哦，那家伙是个左翼混蛋”或者“是个右翼法西斯”。客观来讲，如果我平时不怎么关注互联网的话——事实上我也确实没有深度关注互联网，而是大量阅读和准备（比如针对乌克兰战争的内容）——我曾对自己的某些言论竟会被解读成某一种极端并遭到恶毒攻击感到震惊。

**Lex Fridman** `[04:43:35]`: But what that attack is doing is it&#8217;s saying, &#8220;Hey, you, asshole who thinks you could just move about and think freely, pick a bin- &#8230; and sit in that fucking bin.&#8221; Put on that blue shirt or red shirt. And then, and then actually what I&#8217;ve realized is things calm down. They don&#8217;t, the system doesn&#8217;t pick on you if you just say, &#8220;I&#8217;m a blue person,&#8221; or, &#8220;I&#8217;m a red person.&#8221; But if you&#8217;re just, like, curiously exploring the world and reasoning about the world, the system punishes you. And I hate that, &#8217;cause I wanna get back to the Buckley and the Black Panther discussion.

> **译**：但这种攻击的潜台词其实是在说：“嘿，你这个自以为可以自由走动、自由思考的混蛋，选个阵营，然后坐进那个该死的阵营里去。”穿上蓝衬衫或红衬衫。然后我意识到，事情反而会平静下来。如果你只是说“我是个蓝营的人”或“我是个红营的人”，体制就不会找你的麻烦。但如果你只是充满好奇心地探索世界、对世界进行理性思考，体制就会惩罚你。我很讨厌这样，因为我想回到巴克利与黑豹党讨论的那个时代。

**Lex Fridman** `[04:44:14]`: And you were just saying opinions. But then looking pragmatically at the situation, I have realized not to mention politics unless I really care about an issue. &#8216;Cause I realize there&#8217;s a cost. They&#8217;ll put you in the blue bin or red bin. So you have to be more deliberate about choosing.

> **译**：你刚才说的只是观点。但从务实的情况来看，我意识到除非我真的非常关心某个议题，否则不要提及政治。因为我意识到这需要付出代价：他们会把你塞进蓝色阵营或红色阵营。所以你必须在选择发言时更加深思熟虑。

**DHH** `[04:44:33]`: Yes. And I&#8217;ve tried to be more conscious of that, too. And then when I do choose to speak about it, it&#8217;s usually because I have deliberated, and I think- &#8230; &#8220;You know what? This is worth it.&#8221; Now, I say that, and then I also catch myself thinking the opposite all the time, that I follow some person or another for whatever their technical work, and then I- &#8230; learned or political standpoint. And I often do think, &#8220;I wish I didn&#8217;t know that.&#8221; So, it&#8217;s hypocritical- &#8230; then to think that of other people and then go like, &#8220;Well, occasionally I will-

> **译**：是的。我也一直在努力对此更有意识。每当我选择开口时，通常是因为我已经深思熟虑过，并且觉得：“你知道吗？这很值得。”话虽如此，我却也经常发现自己在想完全相反的事情：我关注某个人是因为他们的技术工作或其他成果，然后我了解到了他们的政治立场。我经常会想：“我真希望我不知道这些。”所以，一面这样要求别人，一面又觉得“偶尔我也要对一场充满争议的辩论插嘴两句”，这其实挺虚伪的，你必须接受这样做是有代价的。

**DHH** `[04:45:13]`: &#8230; chime in on a debate that&#8217;s controversial,&#8221; and then you have to accept that there is a price to that. And I do think you should, and more people should, be somewhat conscious about that. And again, we&#8217;re both contradicting ourselves here, but saying like, &#8220;Wouldn&#8217;t it be nice if we could talk about politics in more free and open forum and just intellectually turn ideas around?&#8221; Yes, it would. Is that currently possible in the climate of social media and so forth? It&#8217;s quite difficult. Now, some of it could simply also be a moment, and we could get past that moment.

> **译**：而且我认为你应该这样做，更多人也应该对此保持一定的觉悟。再次说明，我们在这里都在自相矛盾，但我们想表达的是：“如果能在一个更自由、更开放的论坛上讨论政治，仅仅在智识层面上推敲各种观点，那该多好？”是的，这确实很好。但在如今的社交媒体气候下，这目前可能吗？相当困难。不过，其中有些情况可能只是一个暂时的阶段，我们或许能度过这个阶段。

**Lex Fridman** `[04:45:49]`: Yeah. I hope so.

> **译**：对，我希望如此。

**DHH** `[04:45:49]`: Maybe there is a way to get back to Buckley&#8217;s conversation with the Black Panthers, even on social media, in a way where those discussions don&#8217;t lead to the sort of just vicious mob cancellation nonsense drives that we&#8217;ve had, right? I actually think we&#8217;re closer there now than we were five years ago. Like, the tribalism and the sanctions those tribes were able to exact on heretics in 2020 was way greater than it was in 2025. Certainly within tech. Now, I know if you&#8217;re in academia, I mean, try going into the sociology department at I don&#8217;t know, Harvard and mention some right-wing ideas. I don&#8217;t think it&#8217;s gonna go over very well, and I don&#8217;t think you&#8217;re gonna recover from it quickly.

> **译**：或许真有一天，即使在社交媒体上，我们也能重现巴克利与黑豹党的对话，让这些讨论不再导致我们过去经历的那种恶毒的网络取消文化和无理取闹，对吧？我甚至认为我们现在比五年前更接近这种状态了。在 2020 年，那些部落主义以及各个阵营对异端实施的制裁，远比在 2025 年要严厉得多，至少在科技界是这样。当然我知道，如果你身处学术界——比如你去哈佛大学的社会学系提一下某些右翼观点，我不认为会有什么好结果，你也不太可能轻易从中恢复过来。

**DHH** `[04:46:34]`: But in, in tech and in many other business domains at least, it is now possible to have an opinion that does not square with what the consensus was in 2020. That&#8217;s for sure.

> **译**：但在科技界以及许多其他商业领域，至少现在发表一个与 2020 年共识不符的观点已经成为可能，这是肯定的。

**Lex Fridman** `[04:46:47]`: Well, there&#8217;s some drama in the Rails community. There&#8217;s some drama elsewhere. Is it&#8230; How did that turn out? Is that all okay?

> **译**：嗯，Rails 社区里也有一些抓马（戏剧性事件），其他地方也有。那最终结果如何？都还好吗？

**DHH** `[04:46:56]`: In the sense that every single round of drama shrinks. So it&#8217;s like we&#8217;ve, we had this peak infection of mega drama around the same time every other community had a peak infection of drama around 2020. And then you just see, like, every time there&#8217;s a new flare up, it&#8217;s less. And the kind of people who are ideologically wedded to sort of that struggle just shrinks and shrinks and shrinks. And at this point, one of the best things that happened for X, in my opinion, was that Bluesky and Mastodon came around. Because it kind of was like this honeypot for just the most vicious individuals on X and Twitter at the time, right?

> **译**：DHH：从某种意义上说，每一轮戏剧性事件都在缩小。所以这就好像我们经历了一场“超级戏剧”的感染高峰，大约在其他所有社区都在2020年前后遭遇戏剧性感染高峰的同一时期。然后你就会发现，每次有新的冲突爆发时，它的规模都在变小。那些意识形态上执着于这种斗争的人群在不断缩小、缩小、再缩小。在这一点上，我认为对X（原Twitter）发生的最好的事情之一，就是Bluesky和Mastodon的出现。因为它们在某种程度上就像是一个蜜罐，吸引了当时X和Twitter上最恶毒的那些家伙，对吧？

**DHH** `[04:47:43]`: Who just congregated here in an ever-shrinking echo chamber that just went through purity cycle after purity cycle and shrank every single time to the point that there were just not a lot left. And the people who are left now there, they&#8217;re just out of sight, out of mind. And that&#8217;s not to say that X is some sort of perfect place, or there aren&#8217;t firing squads occasionally there, or there aren&#8217;t&#8230; But there&#8217;s less of it. Like, every single time I&#8217;ve been pulled into a Mastodon, or not been pulled in, just spectated from afar, thread, a Bluesky or whatever, it was like, &#8220;Oh, shit yeah, this is what Twitter used to be like. Jesus.&#8221; And now you can actually be on X, as I am, and, like, 90% of my engagement is about cool Linux stuff, cool technology stuff.

> **译**：DHH：他们只是聚集在这里，在一个不断缩小的回音室里，经历了一轮又一轮的纯洁性考验，每次都缩小一点，直到剩下的人已经不多了。而现在留在那里的那些人，他们只是眼不见心不烦。这并不是说X是什么完美的地方，或者那里偶尔没有枪决式的网暴，或者没有……但这种情况变少了。比如，每次我被拉进Mastodon的讨论串——或者说不是被拉进去，只是远远地旁观——或者是Bluesky之类的平台，我都会想：“哦，操，对，Twitter以前就是这个鬼样。天哪。”而现在你可以真正呆在X上，就像我一样，我90%的互动都是关于酷炫的Linux内容、酷炫的技术内容。

**DHH** `[04:48:32]`: &#8220;Look, I discovered a new computer. Can you see how fast it is?&#8221; And I can have those conversations with other people who are just also excited about computers. And then there&#8217;s, like, 10% of it left that&#8217;s like, all right, I&#8217;ll chime in on something that&#8217;s a little controversial, and we can have a little discussion there. And then we can just go back to being excited about computers. The algorithm is actually very good at finding stuff that you will find interesting, or I shouldn&#8217;t say that, engaging. Sometimes it&#8217;s enraging, but it is engaging, and therefore, revealed preference is that most people want a For You page. They don&#8217;t want just a following feed.

> **译**：DHH：“看，我发现了一台新电脑。你能看出它有多快吗？”我能够跟其他同样对计算机感到兴奋的人进行这些交流。然后剩下的10%大概是这样的：好吧，我会对一些略具争议的话题发表一下看法，我们在那里可以进行一点小讨论。然后我们就可以回去继续对计算机感到兴奋。算法在寻找你会感兴趣的东西——或者我不该这么说，是能引起你互动的东西——方面其实非常出色。有时它会激怒你，但它确实能引发互动，因此，显示性偏好（revealed preference）表明，大多数人想要的是“为你推荐”（For You）页面。他们不希望只有“关注”（Following）动态流。

**Lex Fridman** `[04:49:01]`: No, but they&#8217;re addicted to the For You page, right?

> **译**：Lex Fridman：不，但他们对“为你推荐”页面上瘾了，对吧？

**DHH** `[04:49:05]`: They&#8230; Yes, yes. That&#8217;s true.

> **译**：DHH：他们……是的，是的。确实如此。

**Lex Fridman** `[04:49:05]`: I think an LLM, like, if we had a strong LLM doing the feed that&#8217;s personalized, it would do much better. The problem is how to deliver that at scale is extremely difficult.

> **译**：Lex Fridman：我认为如果有一个强大的LLM来做个性化的动态流，它会做得好得多。问题在于如何在大规模下交付这一点，这是极其困难的。

**DHH** `[04:49:16]`: Well, the problem is the, the reward function is engagement. And as soon as the reward function is engagement— &#8230; engagement&#8217;s gonna follow base instincts, and here we go. But I also don&#8217;t wanna be so negative. To me, and I get we all have our own personalized algorithms, and sometimes it gets a little much. But I would say, on average, over the last 10 years, this is the best X has ever been. And I say that as someone who cares about a lot of technology talk, a lot of Linux talk, and a lot of that. That that&#8217;s able to happen now in a way where it doesn&#8217;t constantly get gatecrashed by people who wanna drag it into some political discussion&#8230;

> **译**：DHH：嗯，问题在于它的奖励函数是互动。而一旦奖励函数是互动——……互动就会顺应人类的最基本本能，然后就这样了。但我也不想表现得那么消极。对我来说——我明白我们都有各自的个性化算法，有时确实有点过头了——但我想说，总体而言，在过去10年里，这是X有史以来最好的状态。我是作为一个非常关心大量技术讨论、大量Linux讨论以及诸如此类事情的人说这番话的。现在这一切得以发生，而不会不断被那些想把它拉入某种政治讨论的人所劫持……

**DHH** `[04:49:57]`: &#8230; I find to be really awesome. I find actually X to be a great place to find that. Now, it&#8217;s also a place to find other things, and we all have our own algorithms, so you can&#8217;t make any declarative announcements about what X is or what it isn&#8217;t. Your feed is probably totally different from my feed, and it&#8217;s totally different from someone else&#8217;s feed, right?

> **译**：DHH：……我觉得这真的很棒。事实上，我觉得X是找到这类内容的好地方。当然，它也是找到其他东西的地方，我们都有各自的算法，所以你不能对X是什么或不是什么做出任何绝对的断言。你的信息流可能跟我完全不同，跟别人的信息流也完全不同，对吧？

**Lex Fridman** `[04:50:16]`: Yeah, I can&#8217;t comment on this because of the nature of the fact that I interview a wide variety of people, my feed is probably just a—

> **译**：Lex Fridman：是的，我无法对这一点发表评论，因为我采访的人形形色色，我的信息流可能只是一个——

**DHH** `[04:50:28]`: Is it, is it good for your feed or is it bad for your feed that you have to have it, right?

> **译**：DHH：拥有这样一个信息流，对你的信息流来说究竟是好还是坏，对吧？

**Lex Fridman** `[04:50:31]`: It&#8217;s bad.

> **译**：Lex Fridman：很糟糕。

**DHH** `[04:50:31]`: Okay.

**Lex Fridman** `[04:50:31]`: It&#8217;s bad &#8217;cause I could be like, &#8220;I&#8217;m eating this apple. It&#8217;s so delicious.&#8221;

> **译**：Lex Fridman：这很糟糕，因为我可能会发：“我正在吃这个苹果。太好吃了。”

**DHH** `[04:50:35]`: Oh.

**Lex Fridman** `[04:50:36]`: And then a bunch of people will show up, &#8220;Well, it&#8217;s because you&#8217;re a Zelensky shill—

> **译**：Lex Fridman：然后就会有一群人跳出来说：“哦，那是因为你是泽连斯基的走狗——

**DHH** `[04:50:40]`: Yeah, right.

> **译**：DHH：对，没错。

**Lex Fridman** `[04:50:40]`: &#8230; or you&#8217;re a Putin shill, you piece of shit.&#8221; It&#8217;s like, all right. I&#8217;ll just go back to the-

> **译**：Lex Fridman：……或者你是个普京的走狗，你这个混蛋。”就好像，好吧。我还是回去——

**DHH** `[04:50:45]`: I mean, I occasionally have a little bit of that where you just go like, &#8220;Wait, what? What are we talking about? What are you&#8230; Why would you show up in this way?&#8221; This is one of the reasons why I actually really enjoy podcasts, because I have found that even in long form writing, when I make long form arguments, people hear it in whatever voice they have in their head for me. And that often gets pre-programmed in advance of the arguments, just like, well, this guy is a, whatever, fascist. And then they hear the words and they read the words in those names. When they see or hear the actual tone of how I&#8217;m presenting the arguments, they may not agree with those arguments. I mean, many of them, of course, obviously don&#8217;t. But it&#8217;s much harder to just dismiss or hate someone like that.

> **译**：DHH：我的意思是，我偶尔也会遇到一点这种事，你会觉得：“等等，什么？我们在谈论什么？你为什么……你为什么要以这种方式跳出来？”这也是我其实非常喜欢播客的原因之一，因为我发现，即使是在长文写作中，当我提出长篇大论的观点时，人们也是用他们脑海中为我预设的那个声音来听的。而这种声音往往在论点提出之前就已经被预先编程好了，比如：嗯，这家伙是个什么什么法西斯。然后他们听到的词、读到的词就带有这些标签的色彩。而当他们看到或听到我阐述这些论点的真实语气时，他们可能并不同意这些论点——当然，很多人显然并不同意——但要就这样直接否定或憎恨一个人，就难得多了。

**DHH** `[04:51:29]`: At least that&#8217;s what I&#8217;ve found, and that&#8217;s the response that I&#8217;ve gotten, that people are like, &#8220;Well, I had a certain opinion and then I heard you on Lex. That actually sounded much more reasonable.&#8221;

> **译**：DHH：至少我是这么发现的，这也是我得到的反馈：人们会说，“嗯，我本来有一种特定的看法，然后我在Lex的节目上听到了你说话。那听起来实际上合理得多。”

**Lex Fridman** `[04:51:39]`: But even more than that, I would love it if people just exercise this kind of approach to other people of, like, assuming they&#8217;re a good person.

> **译**：Lex Fridman：但不仅于此，我更希望人们对其他人也能采取这种态度，比如：假定他们是个好人。

**DHH** `[04:51:51]`: Yes.

**Lex Fridman** `[04:51:53]`: And then, and if they have an opinion you disagree with, they&#8217;re a good person who has an opinion. You can maybe think they&#8217;re stupid, fine. Just think they&#8217;re lost. But think of them as a good person. I think if you think of, you start, there&#8217;s, one of the things that gets engagement is kind of shitting on other people.

> **译**：Lex Fridman：然后，如果他们有你不同意的观点，他们也依然是一个有观点的“好人”。你或许可以认为他们很蠢，没关系；只要认为他们只是迷失了方向就好。但要把他们当成好人来看待。我认为如果你开始去想……能带来互动的事情之一，就是贬低其他人。

**DHH** `[04:52:11]`: Right.

**Lex Fridman** `[04:52:12]`: And if you just approach other people as they&#8217;re, you&#8217;re looking for bad, you will always find bad in them. There&#8217;s something annoying about them.

> **译**：Lex Fridman：如果你对待别人的方式是去寻找他们身上的坏处，你就会总能在他们身上找到坏处。他们总会有某些地方让你觉得烦人。

**DHH** `[04:52:20]`: 100%.

**Lex Fridman** `[04:52:21]`: And if you look at people in that way, you&#8217;re not gonna learn from it, and you&#8217;re gonna fill your heart with hate. You&#8217;re not gonna, it&#8217;s just a bad way to live and to interact with the world, and that is one of the things that the internet kind of encourages, so. It&#8217;d be nice if you just approach even people who you really disagree with, it&#8217;s like, oh, I might learn something from this person. The Black Panther person, William Buckley, we might hate just love them.

> **译**：Lex Fridman：如果你以这种方式看待别人，你就不会从中学到任何东西，而且你的内心会充满仇恨。你不会……这实在是一种糟糕的生活方式，也是一种与世界互动的高风险方式，而这正是互联网在某种程度上纵容的东西。所以，如果你能以这样的心态去对待那些你极不赞同的人——哦，我或许能从这个人身上学到点什么——那就太好了。黑豹党人、小威廉·巴克利（William Buckley），我们或许会讨厌他们，但也可以试着去爱他们。

**DHH** `[04:52:45]`: So microcosm of this. There&#8217;s a guy, Theo, I don&#8217;t know if you follow him.

> **译**：DHH：所以，这就是一个缩影。有个叫西奥（Theo）的家伙，我不知道你关不关注他。

**Lex Fridman** `[04:52:50]`: Yeah, yeah, yeah.

> **译**：Lex Fridman：对，对，对。

**DHH** `[04:52:51]`: We had a bit of a thing over the fact that we stopped using TypeScript-

> **译**：DHH：我们之间曾有过一点小摩擦，起因是我们不再使用TypeScript——

**Lex Fridman** `[04:52:57]`: Yeah

> **译**：Lex Fridman：对。

**DHH** `[04:52:57]`: &#8230; for a project, and he didn&#8217;t like that and had opinions about that and other actions. And after that I thought like, what a bozo. And, and do you know what? I still think that was a bozo move, and then I can also think like, well, the dude&#8217;s really into AI. He&#8217;s trying all these models, and we can share some excitement about that, so I just started following him yesterday.

> **译**：DHH：……为了一个项目，而他对此很不满意，并对那件事和其他行动发表了看法。在那之后我想，这家伙真是个白痴。而且，你知道吗？我依然觉得那是个白痴的行为，但与此同时我也在想，好吧，这家伙确实对AI非常狂热。他在尝试所有这些模型，我们在这一点上能找到一些共鸣，所以我昨天刚开始关注他。

**Lex Fridman** `[04:53:16]`: Awesome.

> **译**：Lex Fridman：太棒了。

**DHH** `[04:53:16]`: I was like, do you know what? I don&#8217;t have to agree with you on everything. I don&#8217;t even have to like some of the things that you did or said or whatever. I can follow you anyway. So if I can follow back Theo, then I think there&#8217;s room for world peace here.

> **译**：DHH：我当时就想，你知道吗？我没必要在每件事上都和你意见一致。我甚至不需要喜欢你做过、说过或做出的某些事。我还是可以关注你。所以，如果我能回关Theo，我觉得这里还是有世界和平的空间的。

**Lex Fridman** `[04:53:33]`: Yeah, he&#8217;s actually a really good example. He, he&#8217;s really opinionated, changes his mind quite a bit, can get snarky, but I think he&#8217;s a good person underneath.

> **译**：Lex Fridman：是的，他其实是个很好的例子。他非常有主见，经常改变想法，有时会有点刻薄，但我认为他内心是个好人。

**DHH** `[04:53:43]`: And either way, I just, you know what? My feed is more interesting when there&#8217;s some people talking about things that I care about and yeah, I don&#8217;t have to agree with you on everything. I just don&#8217;t.

> **译**：DHH：不管怎样，你知道吗？当我的动态里有一些人在讨论我关心的事情时，我的信息流会变得更有趣；而且是的，我没必要在所有事情上都跟你意见一致。我就是没必要。

## Longevity, over-optimization, and fear of death

**Lex Fridman** `[04:53:54]`: This I found pretty funny, that you mentioned something your wife said that stuck with you, that all this tech-adjacent extreme longevity focus in men is like anorexia in women, a physical manifestation of anxiety and lack of control. That somehow rang true a little bit.

> **译**：Lex Fridman：我觉得这挺搞笑的：你提到你妻子说过的一句话，让你印象深刻——所有这些与科技沾边的、男性的极度长寿追求，就像女性的神经性厌食症一样，是焦虑和缺乏控制感的身体表现。这在某种程度上听起来确实有点道理。

**DHH** `[04:54:13]`: It certainly did to a lot of people. I think that tweet really popped off, and I don&#8217;t know if you noticed, but Bryan Johnson chimed in on the thread, and I could see how Bryan would read that as a bit of a jab. And I do think that Jamie was probably thinking of him amongst other people in that conversation. And it&#8217;s also an example of where even though I&#8217;m not subscribing to Bryan&#8217;s mission of, I think it&#8217;s the slogan&#8217;s Don&#8217;t Die.

> **译**：DHH：对许多人来说确实如此。我觉得那条推文火得一塌糊涂。我不知道你有没有注意到，Bryan Johnson也在那条推文下留言了，我能看出Bryan可能会把那话当成一种暗讽。而且我确实觉得Jamie在当时的谈话中提到的就是他（以及其他人）。这也是一个例子：尽管我并不认同Bryan的使命——我记得他的口号是“别死”（Don't Die）。

**DHH** `[04:54:54]`: I actually do wanna die. I don&#8217;t wanna do this forever. Like, I think the human lifespan of about 90 to 100 sounds about right. I&#8217;m embracing the finitude of life. We don&#8217;t have to agree on that. In fact, Bryan is a vastly more interesting human to me because we don&#8217;t agree with that, and Bryan&#8217;s willingness to literally put his own skin and all sorts of other body elements in the game for that mission is really interesting. Now, I can have that view—this is really interesting, I&#8217;m glad Bryan is pursuing this passion of his—and then also find my wife&#8217;s analysis to ring true, that it does seem like there is some underlying, I don&#8217;t know, fear of&#8230;

> **译**：DHH：我其实挺想死的。我不想永远活着。我觉得人类大约90到100岁的寿命听起来挺合适的。我接受生命的有限性。我们在这点上不需要意见一致。事实上，Bryan对我来说是一个极其有趣的人，正是因为我们意见不一致，而且Bryan为了这个使命，愿意把自己的肉体以及各种其他身体部位都“押注”进去，这真的非常有趣。现在，我可以持有这种观点——这非常有趣，我很高兴Bryan在追求他的这份热忱——与此同时，也觉得我妻子的分析很有道理，因为这背后似乎确实存在某种潜在的、我不知道的对……的恐惧。

**DHH** `[04:55:52]`: I was talking to Jamie yesterday about this, and she was saying or comparing it to this sense of people who didn&#8217;t feel like they had lived enough. And one of the reasons perhaps that they hadn&#8217;t lived enough was that modern society now is a surveillance state, not by the state actually, but by each other. There are camera phones everywhere. Every indiscretion or even outburst of fun or cringe is highly likely to be recorded and then shared to the point of ridicule. And what is the rational reaction for humans under those conditions is to pull back, is to make sure you don&#8217;t dance like nobody&#8217;s watching because-

> **译**：DHH：我昨天还跟Jamie聊起这个，她说或者把这比作这样一种感觉：有些人觉得自己还没真正活够。而他们之所以觉得没活够，原因之一或许是因为现代社会如今已经成了一个监控社会——不是来自国家层面的监控，而是来自彼此之间的监控。到处都是带摄像头的手机。任何失态、甚至是欢乐或尴尬的举动，都极有可能被记录下来，然后被分享到招致嘲笑的地步。在那种情况下，人类理性的反应是什么？是退缩，是确保你不会像没人在看那样去跳舞，因为——

**DHH** `[04:56:35]`: &#8230; they&#8217;re probably filming you to your great and eternal embarrassment on the internet, so maybe you just shouldn&#8217;t dance at all. And therefore, if we&#8217;ve all retracted to the point that we&#8217;re barely living, we&#8217;re clinging on to wanting it to last forever. Now-

> **译**：DHH：——别人可能正在拍你，让你在互联网上陷入巨大而永恒的尴尬，所以你或许干脆别跳舞了。因此，如果我们所有人都退缩到了几乎不再生活的地步，我们就会拼命抓着想要永远活下去的愿望不放。现在——

**DHH** `[04:56:54]`: &#8230; I mean, I&#8217;m sure that thesis does not apply in all circumstances. I don&#8217;t even know if it applies to Bryan or, or anyone else here. But I think there&#8217;s something to this: that if you feel like you&#8217;ve really lived, you&#8217;re okay thinking I&#8217;ve lived enough, and that it having an end is not something to be fought. Now, is it also possible that this is all just existential post-rationalization, and if tomorrow there was a live forever pill, we&#8217;d all take it? Yeah, that&#8217;s possible. Is it also possible that if we did that, society would be worse off? Yes. Is it possible that the human lifespan is the length it is for sociological reasons, not just biological reasons? Yes.

> **译**：DHH：——我的意思是，我确信这种论点并不适用于所有情况。我甚至不知道它是否适用于Bryan或这里的任何人。但我认为这里面确实有那么点道理：如果你觉得自己真的活够了，你就会坦然接受“我已经活够了”的想法，并且认为生命有终点并不是一件需要去抗争的事。话说回来，有没有可能这一切其实都只是存在主义层面的事后合理化，如果明天真有了一颗长生不老药，我们所有人都会吃？是的，这完全有可能。有没有可能如果我们真那么做了，社会反而会变得更糟？是的。有没有可能人类的寿命之所以是现在这个长度，是出于社会学的原因，而不单单是生物学的原因？是的。

**DHH** `[04:57:45]`: So I think these are just all interesting questions, and I just thought her analysis really got to something here. And that discussion has come up afterwards. I mean, that, I think that tweet is like a year old. But just recently, we&#8217;ve been talking about this over-optimizers. I saw Chris Williamson, Modern Wisdom had a bit where he was like, &#8220;Yeah, okay, maybe we did go a little overboard.&#8221; And the triggering thing was the Diary of a CEO, where the host was saying something to the effect of, &#8220;I had a glass of wine and the next three days were ruined.&#8221;

> **译**：DHH：所以我认为这些都是非常有趣的问题，而我只是觉得她的分析确实触及了某些本质。那场讨论后来也一直被提起。我的意思是，那条推文大概是一年前的了。但就在最近，我们一直在谈论这些“过度优化者”。我看到Chris Williamson（《现代智慧》栏目主持人）发过一段内容，大意是：“好吧，也许我们确实有点矫枉过正了。”而引发这一切的是《CEO日记》（Diary of a CEO）播客，当时主持人说了一句类似这样的话：“我喝了一杯酒，接下来的三天全毁了。”

**Lex Fridman** `[04:58:19]`: Okay.

> **译**：Lex Fridman：好吧。

**DHH** `[04:58:20]`: And that to me, I mean, in his circumstance, I&#8217;m sure that&#8217;s true. Like, if you have not drank any alcohol for a very long time and you have just a little, I could see how it can have an effect. But also there&#8217;s something in that that just triggered a visceral reaction, I think, for a lot of people, and myself included, where I was like, &#8220;Fuck, man, I should have a glass of wine just right now, even though I don&#8217;t usually drink.&#8221; And in fact I think the alcohol question is a good microcosm to zoom in on. So we&#8217;ve all stopped drinking apparently, like alcohol sales are way down- &#8230; certainly amongst young people. And then on the one hand, on the pure health metrics, whatever, we can go like, &#8220;Oh wow, isn&#8217;t that great?&#8221;

> **译**：DHH：在我看来，对他的情况而言，这肯定是真的。比如，如果你已经很长时间滴酒不沾，然后哪怕只喝了一小口，我完全能理解这会产生影响。但这里面也有某种东西，引发了一种本能的反应，我想对许多人——包括我自己在内——都是如此，当时我就想：“操，伙计，我现在就该去喝杯酒，尽管我平时根本不喝酒。”事实上，我认为酒精这个问题就是一个很好的微观缩影，值得我们细细琢磨。所以显然大家都已经戒酒了——比如酒精销量大幅下降，在年轻人中间尤其如此。一方面，从纯粹的健康指标等角度来看，我们可能会说：“哦，哇，这难道不是很棒吗？”

**DHH** `[04:58:58]`: And then I go like, &#8220;Yeah, I&#8217;m not so sure it is.&#8221; Like the social lubricant that alcohol can provide may be missed, is missed. I mean, we are in an absolute epidemic of loneliness and misery and depression and whatever, and a fair amount of it just probably comes because you&#8217;re not interacting enough with other people. Now, that&#8217;s before we even talk about coupling, right? Like way down, people having a very hard time meeting a spouse. And-

> **译**：DHH：然后我又会觉得：“嗯，我可没那么确定。”酒精所能带来的那种社交润滑剂，可能会被怀念，也确实正在被怀念。我的意思是，我们正处于孤独、痛苦、抑郁等各种问题的绝对大流行之中，而其中相当一部分原因，可能仅仅是因为你与他人的互动不够。好了，这还排除了我们在谈论“结伴恋爱”之前的情况呢？比如大幅下滑，人们很难找到伴侣。而且——

**DHH** `[04:59:27]`: &#8230; a lot of that has moved over to apps that have all sorts of negative outcomes and consequences, right? Like maybe we will look back, or maybe we already are looking back and thinking like, &#8220;Eh, do you know what? Maybe getting wasted every once in a while was not the worst thing in the world.&#8221; And whether wasted or not, maybe just having a couple of drinks every Friday or Saturday when you&#8217;re out and about was part of what helped society get to where it is. Maybe the fact that humans have literally been drinking for whatever it is, like 13,000 years fermenting things, had a social purpose, and we pull out Chesterton&#8217;s fence of our own chagrin, right?

> **译**：DHH：——其中很大一部分转移到了各类交友软件上，而这些软件带来了各种各样的消极结果和后果，对吧？也许我们回头看时，或者说也许我们现在已经在回头看并心想：“呃，你知道吗？也许偶尔烂醉如泥并不是世界上最糟的事情。”不管喝醉与否，也许仅仅是在每周五或周六外出时喝上两杯，正是帮助社会发展到今天这一步的因素之一。也许人类实际上已经喝了大概13,000年发酵制品的这一事实具有某种社会目的，而我们却出于自己的窘迫把切斯特顿的栅栏给拆了，对吧？

**Lex Fridman** `[05:00:08]`: As you mentioned, in the spirit of that, so when I traveled across rural China, I did smoke a little bit in, in my early 20s, but I picked up just for that trip-

> **译**：Lex Fridman：正如你所提到的，本着这种精神，当我穿行于中国农村时，我在20出头的时候确实抽过一点烟，但我抽烟纯粹是为了那次旅行——

**DHH** `[05:00:19]`: A social connector, right?

> **译**：DHH：——一种社交连接器，对吧？

**Lex Fridman** `[05:00:22]`: And I drank humongous amounts, even though I don&#8217;t really drink these days, because of the social thing. It&#8217;s the way they show love. And I also ate shitload of carbs, which- &#8230; I&#8217;m usually low carb. I just like meat. So just because it&#8217;s the way they show love. And actually even, it&#8217;s in that society cigarettes, but in most societies, liquor is a thing to do together. And it&#8217;s a bond. The benefits that that entails can, in many situations, outweigh the negative consequences like long-term for whatever, however you measure them.

> **译**：Lex Fridman：我还喝了巨量的酒，尽管现在我因为社交原因其实不怎么喝了。这是他们表达爱意的方式。我还吃了海量的碳水，而我通常是低碳水饮食，只喜欢吃肉。我吃那么多纯粹是因为那是他们表达爱意的方式。事实上，甚至在这个社会里香烟如此，但在绝大多数社会里，烈酒都是一种共同享用的事物，也是一种纽带。在很多情况下，这种纽带带来的好处甚至可以盖过长期来看无论你用什么方式衡量的负面影响。

**DHH** `[05:01:02]`: And this is the myopia of modernity, that we reduce things down to like, well, one glass on this long run study meant that you had a 0.1% greater risk of some heart defect. Yes, but if you didn&#8217;t live at all, what&#8217;s the point? And again, it&#8217;s also easy to flip over the other side. Like the only way to live is to get drunk every weekend and eat a bunch of crap and smoke 40 cigarettes a day. No, it&#8217;s not. Like it doesn&#8217;t have to be the either/or. This is one of the reasons I stopped wearing my Oura Ring. So I wore the Oura sleep ring for many years, four years. And one day I was just like, &#8220;I don&#8217;t need to know that I had-&#8221; &#8230; &#8220;a bad night of sleep.&#8221; Like I know. This added, I don&#8217;t wanna call it an anxiety, I don&#8217;t have a lot of anxiety, but this added just like reminder-

> **译**：DHH：这就是现代性的近视，我们把事情简化成了诸如“这项长期研究显示，喝一杯酒意味着你患某种心脏缺陷的风险会增加 0.1%”。是的，但如果你根本没真正活过，那还有什么意义呢？话说回来，也很容易走向另一个极端——仿佛唯一的生存方式就是每个周末喝得酩酊大醉、吃一堆垃圾食品、一天抽 40 根烟。不，不是这样的，事情没必要非此即彼。这也是我停止佩戴 Oura 戒指的原因之一。我戴 Oura 睡眠戒指很多年了，整整四年。有一天我突然觉得：“我不需要知道自己昨晚……睡眠质量很差。”我自己心里有数。这给，我不想称之为焦虑，我并没有太多焦虑，但这只是平添了一种提醒——

**DHH** `[05:01:55]`: &#8230; that I had a bad night of sleep, what purpose is it actually playing here? Why do I need to have all these stats? Why do I need to optimize everything? To the point where, again, after that single anecdote, you know, from Diary of a CEO, I was like, &#8220;Fuck, I kind of want the opposite.&#8221; Like- I don&#8217;t barely drink at all. I, a glass of wine once a month maybe. Like, do you know what? I should start just on the weekends, get a glass. Maybe two.

> **译**：DHH：……提醒我昨晚没睡好，这到底在起什么作用？为什么我需要所有这些统计数据？为什么我需要把一切都优化到极致？以至于在听到《CEO 日记》（Diary of a CEO）里的那个单一轶事之后，我心里想：“操，我反倒有点想走向反面。”比如——我几乎不怎么喝酒，可能一个月喝一杯葡萄酒。你知道吗？我应该开始只在周末喝一杯，也许两杯。

**DHH** `[05:02:25]`: And also, I mean, I&#8217;ve never been the person to fret about my diet. This is one of the great privileges of being married to—and I&#8217;ll do a quick aside here. Don&#8217;t ever call a woman in her 40s a wonderful woman. My wife was so pissed&#8230; that not only last year did I come on her birthday, that was bad enough, but that I called her a wonderful woman on the show, because that sounded like her name was Nancy and she was 65— &#8230; in the suburb of Rochester. So I&#8217;m like, I was trying to play the 50. Like, no, I don&#8217;t know, I&#8217;m Danish. How, how would I know? But that didn&#8217;t go over well. So I&#8217;m gonna say awesome woman instead.

> **译**：DHH：另外，我的意思是，我从来都不是那种会为自己的饮食斤斤计较的人。这是娶了一个……这里我顺便插一句题外话。永远不要称一个 40 多岁的女人为“wonderful woman”（美妙的女人）。我妻子当时气坏了……因为去年我不但在她生日那天去了（外地），这就够糟糕了，而且我还在节目里称她为一个“wonderful woman”，因为听起来就像她的名字叫南希，今年 65 岁，住在罗切斯特的郊区。所以我当时想，我本想打 50 分的牌。不，我不知道啊，我是丹麦人，我怎么会懂？但这话效果很不好，所以以后我要改口叫“awesome woman”（超棒的女人）。

**DHH** `[05:03:07]`: If you marry an awesome woman who also not only knows how to cook, but enjoys it do you know what? There&#8217;s a very traditional division of labor here that has been quite stable through several &#8230; tens of thousands of years in human societies, that perhaps also wasn&#8217;t the worst idea in the world. And I also know there are plenty of men who like to cook, and there are women who don&#8217;t. But as stereotypes go, eh, that certainly helped me. Like, I don&#8217;t think I would&#8217;ve been able to just be as relaxed about food if I didn&#8217;t eat relatively healthy on a regular basis. But the overall point being just getting out of that optimization game without turning into the opposite. You don&#8217;t have to be a fat slob on the couch either. You can move around.

> **译**：DHH：如果你娶了一个不仅懂烹饪而且还很享受烹饪的超棒女人，你知道吗？这里存在一种非常传统的劳动力分工，在人类社会的几……几万年里一直相当稳定，说不定这也不是世界上最烂的主意。我也知道有很多男人喜欢做饭，也有女人不喜欢。但就刻板印象而言，呃，这确实帮了我大忙。我觉得，如果我不是能定期吃得相对健康，我不可能对食物保持如此放松的心态。但总的来说，重点就是跳出那个优化游戏，同时又不会走向另一个极端。你也不必非得变成一个瘫在沙发上的肥胖懒虫，你完全可以四处走动。

**Lex Fridman** `[05:03:59]`: Yeah. And then the bigger point we&#8217;re talking about is the finiteness of life.

> **译**：Lex Fridman：对的。我们谈论的更宏大的主题其实是生命的有限性。

**DHH** `[05:04:05]`: Yes.

**Lex Fridman** `[05:04:05]`: And I agree with you on this.

> **译**：Lex Fridman：在这点上我非常赞同你。

**DHH** `[05:04:06]`: This was actually a feature, I built it into Omarchy. So memento mori. Remember death. If you pull down the calendar in Amaci, you open it by clicking the clock. It opens up, and the first funny thing, I took it off the internet. There&#8217;s this account called Years Progress, and it, every day it updates, and it just shows 63% done with 2026. I don&#8217;t know if you&#8217;ve seen that one. So it just fills up. So I built that into the calendar. So right now it says, &#8220;We&#8217;re 63% done with 2026.&#8221; But then if you double-click that, it&#8217;ll ask you, &#8220;When were you born? How long do you expect to live?&#8221; And the default is 90. So I put in 1979. And then right below the line of, like, how long are we done with the year-

> **译**：DHH：这其实是一个功能，我把它内置到了 Omarchy 里。这就是 memento mori（铭记你终将一死）。如果你在 Amaci（注：应为 Omarchy）里下拉日历，通过点击时钟就能打开它。打开后，首先有个好玩的事，我是从网上看来的。有个叫 Years Progress（年份进度）的账号，它每天都在更新，显示 2026 年已经过去了 63%。我不知道你有没有见过那个。它就会一点点填满。所以我把这个功能内置到了日历里。所以现在上面会显示：“我们已经度过了 2026 年的 63%。”但如果你双击它，它就会问你：“你是哪年出生的？你预计能活多久？”默认是 90 岁。于是我输入了 1979 年。然后就在显示我们度过了这一年的那行文字正下方——

**Lex Fridman** `[05:04:47]`: Oh, that&#8217;s beautiful.

> **译**：Lex Fridman：哦，这太美妙了。

**DHH** `[05:04:47]`: &#8230; is a new line that shows how long are you done with your life. I think I&#8217;m at 62%. I&#8217;m like, if you hover over it, it says, &#8220;Memento mori.&#8221;

> **译**：DHH：……出现了一条新线，显示你的人生已经度过了百分之多少。我想我大概已经完成了 62%。我觉得，如果你把鼠标悬停在上面，它就会显示：“Memento mori（铭记终将一死）。”

**Lex Fridman** `[05:04:55]`: That&#8217;s beautiful.

> **译**：Lex Fridman：这太美妙了。

**DHH** `[05:04:57]`: Fair number of people found it morbid, but this was why it is an Easter egg. It&#8217;s not, like, exposed. You gotta click a few things to get there. I like the reminder. I like the reminder that time is finite, and I should make the most of it. And this is also one of the privileges of having children. You really realize that the cliches are all true. Oh my God, it goes so fast. And I remember my now 13-year-old being one, being two. I was like, &#8220;This was just yesterday.&#8221; And the reason it&#8217;s a cliche is because it&#8217;s a shared experience. Cliches are good. They remind you that you are part of the human experience, and others have been here before you.

> **译**：DHH：相当多的人觉得这很病态，但这正是它成为彩蛋的原因。它不是那种直接暴露在外的功能，你得点好几下才能找到它。我喜欢这种提醒。我喜欢这种提醒，它提醒我时间是有限的，我应该充分利用它。这也是为人父母的特权之一。你真的会发现那些老生常谈的话全都是真的。天哪，时间过得太快了。我记得现在 13 岁的孩子以前才一岁、两岁时，我就觉得：“这就像是昨天的事一样。”之所以它是老生常谈，是因为这是一种共同的经历。俗套是好东西，它们提醒你，你也是人类体验的一部分，别人在你之前也经历过这一切。

## Eternal recurrence and future of human civization

**Lex Fridman** `[05:05:38]`: I have to ask, you mentioned the amazing woman and great cook.

> **译**：Lex Fridman：我得问问，你刚才提到了那位了不起的女性和伟大的厨师。

**DHH** `[05:05:43]`: Amazing.

**Lex Fridman** `[05:05:44]`: Amazing.

> **译**：Lex Fridman：了不起。

**DHH** `[05:05:44]`: Very important to remember. Not wonderful, amazing.

> **译**：DHH：记住这点非常重要。不是“wonderful”（美妙），是“amazing”（了不起/超棒）。

**Lex Fridman** `[05:05:47]`: Amazing. So there&#8217;s this&#8230; You talked some shit about croissants or something. I saw this in a tweet. So is the Danish croissant somehow better?

> **译**：Lex Fridman：了不起。所以有这么件事……你之前在一条推文里对牛角面包（可颂）之类的东西吐槽了一通。那么，丹麦的可颂是不是有什么特别好吃的秘诀？

**DHH** `[05:05:59]`: Actually, Danish croissants are not particularly good. In my opinion, the only place you can find a half-decent croissant, of all places, is 7-Eleven, which is hilarious to me because 7-Eleven in the US is the place where, at least in Chicago, you&#8217;d go to get a slushie and try to avoid getting murdered. But in Denmark, 7-Eleven is this very upscale, super nice convenience store, and they just happen to make decent croissants. And it always baffled me that I lived in the United States for 20 freaking years. I have yet to have a single croissant that&#8217;s even at the level of a 7-Eleven croissant in Copenhagen. That seems improbable.

> **译**：DHH：事实上，丹麦的可颂并不是特别好吃。依我看，你能找到半个像样的可颂的地方，居然是 7-Eleven，这让我觉得太荒谬了。因为在美国的 7-Eleven——至少在芝加哥，那是你去买思乐冰并且得拼命避免被谋杀的地方。但在丹麦，7-Eleven 是一家非常高档、超级棒的便利店，他们刚好能做出像样的可颂。我一直百思不得其解的是，我在美国生活了整整该死20年，竟然还没吃到过一个哪怕能赶上哥本哈根 7-Eleven 可颂水平的可颂。这似乎不太可能。

**Lex Fridman** `[05:06:41]`: Have you understood why?

> **译**：Lex Fridman：你弄明白原因了吗？

**DHH** `[05:06:43]`: No, I&#8217;ve legitimately considered hiring an investigative journalist to get to the bottom of this, because the number of theories I&#8217;ve heard have been all over the place. It&#8217;s the water. It&#8217;s the butter. It&#8217;s the skill. It&#8217;s the this, it&#8217;s the that, it&#8217;s the other thing. I&#8217;m like, none of it adds up to me. If it&#8217;s the butter, can&#8217;t you just import it? I thought I saw Danish butter in some supermarkets over here at the Lurpak. So that can&#8217;t be it. Can it be the skill? No, it can&#8217;t be the skill. There are plenty of French people and Belgian people, the best croissant makers in the world, who live in the US. Like, what is the reason? And then I get the second thing, which is- &#8230; &#8220;No, no, you just haven&#8217;t gone to the right place.&#8221; I&#8217;ve literally gone to 15 of quote unquote-

> **译**：DHH：没有，我甚至认真考虑过雇佣一名调查记者来弄清真相，因为我听到的各种理论五花八门、众说纷纭。有人说是水质问题，有人说是黄油问题，有人说是手艺问题，有人说是这个、那个、还有别的什么。我觉得吧，这些说法全都合不通。如果是黄油的问题，难道你就不能直接进口吗？我记得我在这里的一些超市里见过丹麦的 Lurpak 黄油。所以绝不可能是这个原因。难道是手艺问题？不，也不可能是手艺。美国住着大量法国人和比利时人——世界上最会做可颂的人。那原因到底是什么呢？然后我就会听到第二种说法——“不，不，你只是没去对地方。”我简直去过 15 家号称……

**DHH** `[05:07:25]`: &#8230; &#8220;the right place,&#8221; and all the croissants were shit. So before I leave the planet, I have to get to the bottom of why the United States cannot make a proper croissant. And I don&#8217;t, I&#8217;m not even asking about peak French croissants, peak Belgian croissants- &#8230; which are the best croissants in the world. I&#8217;m just asking about the 7-Eleven croissant from Copenhagen. Is that too much to ask for?

> **译**：……“找对地方了”，结果所有牛角面包都很烂。所以在我离开这个星球之前，我必须弄清楚为什么美国做不出一个像样的牛角面包。我甚至不是在要求顶级的法国牛角面包、顶级比利时牛角面包——那可是世界上最好的牛角面包。我只是在要求哥本哈根7-Eleven的牛角面包。这难道要求很高吗？

**Lex Fridman** `[05:07:49]`: That&#8217;s a fascinating mystery. What, zooming out, what&#8217;s your favorite&#8230; This makes me wanna know, what&#8217;s your favorite meal? Like, if you, if I gave you a last meal and were to murder you after.

> **译**：这真是一个迷人的谜题。从宏观来看，你最喜欢的……这让我很想知道，你最喜欢的一餐是什么？比如说，如果我赐你一顿临终前的最后一餐，吃完之后就要处决你。

**DHH** `[05:08:02]`: It all depends whether it&#8217;s lunch or it&#8217;s dinner. If it&#8217;s lunch-

> **译**：这完全取决于吃的是午餐还是晚餐。如果是午餐——

**Lex Fridman** `[05:08:05]`: It&#8217;s one meal. What&#8217;s&#8230; I feel like if you&#8217;re getting murdered, it doesn&#8217;t really matter if it&#8217;s lunch or dinner.

> **译**：这就一顿饭。不管……我觉得既然都要被处决了，是午餐还是晚餐其实也无所谓吧。

**DHH** `[05:08:11]`: Well, it depends on what time of day you&#8217;re getting murdered.

> **译**：嗯，这取决于你是在一天中的什么时间被处决。

**Lex Fridman** `[05:08:13]`: Oh, I see.

> **译**：哦，我明白了。

**DHH** `[05:08:14]`: If it&#8217;s an afternoon execution, I only get lunch.

> **译**：如果是在下午执行死刑，我只能吃午餐。

**Lex Fridman** `[05:08:18]`: Okay.

> **译**：好吧。

**DHH** `[05:08:19]`: And if I get lunch, it&#8217;s at Louisiana, the museum north of Copenhagen. I was just there with Jamie two days ago, and we go there all the time. The museum is lovely. We don&#8217;t go for the museum. We go for the cafeteria. That in itself sounds crazy. Like-

> **译**：如果我能吃午餐，那就是在路易斯安那博物馆（Louisiana Museum），位于哥本哈根以北。我两天前刚和杰米（Jamie）去过那儿，我们经常去。那家博物馆很可爱。我们去不是为了看博物馆。我们是为了去那里的自助餐厅。光是听起来就很疯狂。就像——

**Lex Fridman** `[05:08:40]`: Yeah, it does.

> **译**：对，确实挺疯狂的。

**DHH** `[05:08:40]`: &#8230; you&#8217;re gonna, you&#8217;re gonna drive half an hour to go to a cafeteria. Well, it just so happens to be, it is the best lunch I&#8217;ve probably ever had in my life. The chef there is just unbelievably good, and not only is the food amazing, what&#8217;s even more amazing to my systems-thinking brain is that at any one time when we were up there, I think there were probably 200 people waiting for their food.

> **译**：……你要花半小时开车去一个自助餐厅。嗯，事实恰好是，这可能是我这辈子吃过最好的午餐。那里的主厨好得令人难以置信，不仅食物惊艳，对于我这种具备系统思维的大脑来说，更惊艳的是，当我们在那儿的时候，任何时候都有大约200人在排队等候食物。

**Lex Fridman** `[05:09:04]`: Oh, shit.

> **译**：哦，靠。

**DHH** `[05:09:04]`: And our food was delivered in five minutes. They have a small menu, and clearly they make it in bulk, and it&#8217;s unbelievably delicious.

> **译**：而我们的食物在五分钟内就送到了。他们的菜单很短，显然是批量制作的，而且美味得无以复加。

**Lex Fridman** `[05:09:15]`: Just a cafeteria at a museum?

> **译**：仅仅是博物馆里的自助餐厅？

**DHH** `[05:09:17]`: It&#8217;s a cafeteria at a museum that happens to have the best lunch I&#8217;ve ever had anywhere in my life.

> **译**：这是一个恰好拥有我这辈子在任何地方吃过最好的午餐的博物馆自助餐厅。

**Lex Fridman** `[05:09:21]`: What ki- what kind of food are we talking about? What&#8217;s, what kind of lunch food?

> **译**：什——我们在谈论的是什么类型的食物？什么类型的午餐食物？

**DHH** `[05:09:23]`: It&#8217;s, like, Nordic cuisine, so it&#8217;s, it&#8217;s&#8230; A funny thing is the menu, when I looked at it, I was like, &#8220;Do you know what? If I saw this menu&#8230;&#8221; As a kid, I&#8217;d go like, &#8220;I&#8217;m not eating here.&#8221;

> **译**：它有点像北欧菜，所以它是……有趣的是，当我看到那份菜单时，我想：“你知道吗？如果我小时候看到这份菜单……”我会觉得：“我才不在这儿吃呢。”

**Lex Fridman** `[05:09:32]`: Okay.

> **译**：好吧。

**DHH** `[05:09:32]`: It&#8217;s like, I don&#8217;t know-

> **译**：就像，我不知道——

**Lex Fridman** `[05:09:33]`: This is pretty fancy.

> **译**：这挺高级的。

**DHH** `[05:09:33]`: &#8230; root free fruit and- &#8230; and onions- &#8230; and all sorts of healthy stuff. That sounds disgusting. And then you sit down and eat it, and the angels sing. But it&#8217;s even more particular than that. It&#8217;s the butter. The whipped butter that they have there, the best butter anywhere in the world.

> **译**：……无根水果、洋葱，以及各种健康的东西。听起来真恶心。然后你坐下来一吃，简直妙不可言。但比这更绝的是黄油。他们那里的打发黄油（whipped butter），绝对是世界上任何地方最好的黄油。

**Lex Fridman** `[05:09:50]`: I think that has to be connected to the croissant mystery too.

> **译**：我想这肯定也跟牛角面包之谜有关。

**DHH** `[05:09:52]`: There, there must be some connection. But literally- &#8230; even in Paris, I&#8217;ve never had whipped butter that tastes as delicious as the butter does at Louisiana in Copenhagen. Literally, I would drive 30 minutes- &#8230; to have bread and butter at the cafeteria in Louisiana.

> **译**：这里面一定有什么联系。但说实话——甚至在巴黎，我也从未吃过比哥本哈根路易斯安那博物馆的黄油还要美味的打发黄油。说真的，为了在路易斯安那博物馆的自助餐厅吃上抹了黄油的面包，我愿意开车30分钟。

**Lex Fridman** `[05:10:10]`: Well, how&#8217;d you discover that? Just one day you went to the museum and-

> **译**：嗯，你是怎么发现的？就是有一天你去了博物馆然后——

**DHH** `[05:10:13]`: I think we just went to the museum-

> **译**：我想我们当时只是去了博物馆——

**Lex Fridman** `[05:10:15]`: And you tried a whole dish?

> **译**：然后你尝了一整道菜？

**DHH** `[05:10:15]`: &#8230; and we had the lunch, and we were like&#8230;

> **译**：……然后我们吃了午餐，当时我们就觉得……

**Lex Fridman** `[05:10:19]`: This is weird.

> **译**：这太诡异了。

**DHH** `[05:10:20]`: This is rivaling the best tasting restaurants- &#8230; I&#8217;ve ever been to in my life, and I&#8217;ve gone to Noma a couple of times and tried what there is to try, and this is right up there.

> **译**：这简直可以媲美我这辈子去过的最好的餐厅——我曾去过Noma好几次，尝试了那里所有的菜品，而这里完全不相上下。

**Lex Fridman** `[05:10:31]`: All right. What about dinner, since you mentioned? Is it something different that you have to think-

> **译**：好吧。既然你提到了晚餐，那晚餐呢？是不是有什么不同的地方让你不得不思考——

**DHH** `[05:10:36]`: Well, I think there&#8217;s a lot of good options in Copenhagen, but actually I&#8217;ll pick a place in Spain. So there is this place in Marbella called Puente Romano. It&#8217;s a hotel, and down by the beach, they have this beach restaurant with fresh seafood. Unbelievably delicious. I&#8217;m trying to remember what it&#8217;s called, but yeah, if you look it up, the beach seafood place at Puente Romano is incredible.

> **译**：嗯，我觉得哥本哈根有很多不错的选择，不过实际上我会选西班牙的一个地方。在马贝拉（Marbella）有个地方叫普恩特罗马诺（Puente Romano）。那是一家酒店，在海滩边上，他们有一家提供新鲜海鲜的海滩餐厅。美味得难以置信。我正在努力回想它叫什么名字，不过是的，如果你查一下的话，普恩特罗马诺的海滩海鲜餐厅简直棒极了。

**Lex Fridman** `[05:11:08]`: How much of great food is, like, the place and the person you&#8217;re with, right? Or the experience when you first are there?

> **译**：美食在多大程度上取决于地点和你一起去的人？对吧？或者是你初到那里的体验？

**DHH** `[05:11:18]`: I mean, the ambiance certainly helps, but I think my taste buds are also just-

> **译**：我的意思是，氛围当然有帮助，不过我觉得我的味蕾也只是——

**Lex Fridman** `[05:11:22]`: Okay, that-

> **译**：好吧，那——

**DHH** `[05:11:22]`: &#8230; in tune for-

> **译**：……恰好对上了——

**Lex Fridman** `[05:11:23]`: So it&#8217;s legit,

> **译**：Lex Fridman：所以这是正宗的，

**DHH** `[05:11:23]`: &#8230; flavors

**Lex Fridman** `[05:11:24]`: &#8230; it is just good food.

> **译**：Lex Fridman：……这只是一顿好饭。

**DHH** `[05:11:24]`: It&#8217;s just really good food. Because for ex- that cafeteria, there&#8217;s a lot of people. Like I wouldn&#8217;t rate it as like, oh my God, this is just a place I want to sit for two hours. But the food is so delicious.

> **译**：DHH：这确实是非常好的饭。因为举个例子，那个餐厅人很多。比如我不会给它打很高分，觉得哦天呐，这是一个我想坐上两个小时的地方。但它的食物太美味了。

**Lex Fridman** `[05:11:37]`: That&#8217;s one of the things I&#8217;m, in traveling across the country, I&#8217;m realizing to sample without bias, just try things. &#8216;Cause you I guess you might just be surprised. Maybe I&#8217;ll find your croissant. All right, we&#8217;ve talked about mortality. We talked about food.

> **译**：Lex Fridman：这是我全国各地旅行时意识到的事情之一，要不带偏见地去体验，去尝试各种事物。因为我想你可能会感到惊喜。也许我会找到你的牛角面包。好了，我们聊过了死亡。我们聊过了食物。

**DHH** `[05:11:56]`: Settled end of life.

> **译**：DHH：生命终点已成定局。

**Lex Fridman** `[05:11:58]`: A thousand years from now, what do you think is the future of humans, human civilization? You think we&#8217;re gonna make it?

> **译**：Lex Fridman：从现在起的一千年后，你认为人类、人类文明的未来会怎样？你觉得我们能挺过去吗？

**DHH** `[05:12:04]`: A thousand years from now?

> **译**：DHH：从现在起的一千年后？

**Lex Fridman** `[05:12:05]`: Yeah.

> **译**：Lex Fridman：对。

**DHH** `[05:12:06]`: Man, I&#8217;m having trouble predicting 12 months from now.

> **译**：DHH：老兄，我现在连预测12个月后都有困难。

**Lex Fridman** `[05:12:09]`: I know.

> **译**：Lex Fridman：我知道。

**DHH** `[05:12:09]`: A thousand?

> **译**：DHH：一千年？

**Lex Fridman** `[05:12:10]`: You think we got a shot?

> **译**：Lex Fridman：你觉得我们有机会吗？

**DHH** `[05:12:11]`: Oh, I&#8217;m gonna bet on optimism. I&#8217;m gonna bet on a multi-planetary species. I&#8217;m gonna bet that Elon gets that rocket to Mars, and we figure out how to bend space-time and discover some wormholes or, or something.

> **译**：DHH：哦，我押注乐观主义。我押注人类会成为一个多行星物种。我押注埃隆能把那枚火箭送上火星，我们会弄清楚如何扭曲时空并发现一些虫洞之类的事物。

**Lex Fridman** `[05:12:24]`: Once we do, do you think, you think all humans on Earth will die once or twice and be repopulated after we get a good backup going?

> **译**：Lex Fridman：一旦我们做到这一点，你觉得地球上的所有人会不会在备份做好的情况下，死去一两次然后再被重新繁衍？

**DHH** `[05:12:35]`: I mean, that was actually one of my favorite episodes of Black Mirror, the one where they get uploaded to the 1980s sea town somewhere. And I just thought like, wow, this is both such a dark moment, yet also so beautiful in the shared recognition that, like, the &#8217;80s were actually kind of amazing. Like, I don&#8217;t have a lot of nostalgia for many moments, but I do have nostalgia for the &#8217;80s.

> **译**：DHH：我的意思是，那其实是我最喜欢的《黑镜》剧集之一，就是他们被上传到某个20世纪80年代海滨小镇的那一集。我当时就觉得，哇，这既是一个如此黑暗的时刻，却又在共同的认知中如此美丽，那就是80年代其实挺了不起的。你看，我对很多时刻没什么怀旧之情，但我对80年代确实有怀旧之情。

**Lex Fridman** `[05:13:00]`: But-

> **译**：Lex Fridman：但是——

**DHH** `[05:13:01]`: And they say something about, like, whatever place and time you were in, the music you were listening to when you were 12 or- &#8230; or 14, 15, something like that, that&#8217;s what&#8217;s gonna stick with you. Like, no, I was only, I got to be 10 in the &#8217;80s. So this was my early childhood, and I still have an unbelievably fond affiliation with the &#8217;80s. So if I&#8217;m gonna be uploaded to the sky-

> **译**：DHH：他们说，无论你身处何地、处于什么时代，当你12岁或……或者14、15岁时听的音乐，诸如此类，那才是会伴随你一生的东西。不对，我在80年代只有10岁。所以这是我的童年早期，我对80年代依然有着难以置信的深厚感情。所以如果我要被上传到云端——

**Lex Fridman** `[05:13:23]`: You want it to be the &#8217;80s.

> **译**：Lex Fridman：你希望那是80年代。

**DHH** `[05:13:24]`: &#8230; I&#8217;m doing the &#8217;80s.

> **译**：DHH：……我选80年代。

**Lex Fridman** `[05:13:26]`: Wow. I don&#8217;t think I&#8217;ve actually ever heard anyone say that. Usually it&#8217;s &#8217;70s or &#8217;90s.

> **译**：Lex Fridman：哇。我想我真的没听任何人这么说过。通常都是70年代或90年代。

**DHH** `[05:13:31]`: Oh, and the-

**Lex Fridman** `[05:13:31]`: Because the &#8217;80s is a-

> **译**：Lex Fridman：因为80年代是一个——

**DHH** `[05:13:32]`: I really don&#8217;t like the &#8217;90s. Can we talk about this?

> **译**：DHH：我真的很不喜欢90年代。我们可以谈谈这个吗？

**Lex Fridman** `[05:13:38]`: No, I&#8217;m done. Not done.

> **译**：Lex Fridman：不，我完了。没完。

**DHH** `[05:13:40]`: To me, this was the great turning point of nihilism. That both the music, the genre, the fashion- &#8230; everything turned from, like, this glamour, the pop, the optimism, even the yuppies and everything- &#8230; to grunge and Nirvana. And even though, I mean, I like the music, I don&#8217;t like the ethics. I don&#8217;t like- &#8230; the morals. I don&#8217;t like any of the underpinnings to it. There was just such a defeatism to it- &#8230; that in retrospect, I look back upon it, if I&#8217;m gonna get reinserted into the matrix, it&#8217;s gonna be the &#8217;80s.

> **译**：DHH：对我来说，这是虚无主义的伟大转折点。音乐、流派、时尚——所有的一切都从那种迷人、流行、乐观，甚至雅痞之类的东西，变成了垃圾摇滚和涅槃乐队。尽管，我的意思是，我喜欢那音乐，但我讨厌它的伦理。我讨厌……它的道德。我讨厌它背后的任何基础。其中有一种如此深重的失败主义——以至于回首往事，如果我要被重新塞进矩阵里，那一定得是80年代。

**Lex Fridman** `[05:14:17]`: That was full of optimism and fun- &#8230; and colors.

> **译**：Lex Fridman：那是一个充满乐观、乐趣——还有色彩的时代。

**DHH** `[05:14:22]`: Yes. I remember having these orange pants- &#8230; with, like, white dots on them. That was just a normal thing kids could wear in the &#8217;80s. I&#8217;ve never fucking seen that today. Or I mean, even in the &#8217;90s, it all turned just, like, Seattle gray. Great regression.

> **译**：DHH：是的。我记得我曾有过一条橙色的裤子——上面还有白色的圆点。在80年代，这只是小孩子们可以穿的正常东西。我他妈今天再也没见过那样的东西了。或者说，哪怕在90年代，一切也都变成了……西雅图灰。巨大的倒退。

**Lex Fridman** `[05:14:46]`: So the Nietzschean, you know, this idea of eternal recurrence. If you do a Groundhog Day and you live forever, you want it to be in the orange pants with the white dots in the &#8217;80s.

> **译**：Lex Fridman：所以尼采主义，你知道的，这种永恒轮回的理念。如果你经历恐怖游园日并且永远活下去，你希望身处80年代，穿着带白点的橙色裤子。

**DHH** `[05:14:56]`: Maybe I&#8217;m gonna skip the orange pants, but- &#8230; I&#8217;m definitely picking the &#8217;80s.

> **译**：DHH：也许我要跳过橙色裤子，但是——我绝对选80年代。

**Lex Fridman** `[05:14:58]`: You said it. All right, DHH. Thank you so much for everything you do. Thank you for being an inspiration to all of us, for building cool shit in the world, and thank you for talking today.

> **译**：Lex Fridman：你说的。好的，DHH。非常感谢你所做的一切。谢谢你成为我们所有人的灵感源泉，谢谢你在世界上创造出酷炫的成果，也谢谢你今天的畅谈。

**DHH** `[05:15:11]`: Anytime. Thank you, Lex, again for having me.

> **译**：DHH：随时乐意。再次感谢Lex邀请我。

**Lex Fridman** `[05:15:15]`: Yeah. Thanks for listening to this conversation with DHH. To support this podcast, please check out our sponsors in the description, where you can also find links to contact me, ask questions, give feedback, and so on. And now, let me leave you with some words from Ralph Waldo Emerson. &#8220;Once you make a decision, the universe conspires to make it happen.&#8221; Thank you for listening, and hope to see you next time.

> **译**：Lex Fridman：好的。感谢收听这期与DHH的对话。为了支持本播客，请查看简介中的赞助商，你还可以在那里找到与我联系、提问、提供反馈等链接。最后，用拉尔夫·沃尔多·爱默生的一句话来结束本期节目：“一旦你做出了决定，整个宇宙都会合力帮你实现。”感谢收听，希望我们下次再见。

## About Lex Fridman
