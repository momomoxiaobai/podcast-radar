# Lex Fridman × Demis Hassabis #2: Future of AI, Simulating Reality & Physics · 完整逐字稿

> **来源说明**：源自 Lex Fridman Podcast 官方英文完整逐字稿（https://lexfridman.com/demis-hassabis-2-transcript）
>
> **阅读导航**：本页为 100% 完整原始文本（零删减，支持上方关键词检索跳转）。快速把握核心结论请切换 [[tab:digest|精华摘要]]，图文结构化精读请切换 [[tab:transcript|精编文稿]]，人物与概念速查见 [[tab:glossary|人物与术语]]。

---

## Host of the Lex Fridman Podcast.

<figure>
  <img src="assets/cover.jpg" alt="Lex Fridman Podcast #475 · 开场演播室实景（Demis Hassabis / Lex Fridman）">
  <figcaption>现场实景：<strong>Lex Fridman Podcast #475 · 开场演播室实景（Demis Hassabis / Lex Fridman）</strong></figcaption>
</figure>

## Table of Contents

## Episode highlight

**Lex Fridman** `[00:00:00]`: It&#8217;s hard for us humans to make any kind of clean predictions about highly nonlinear dynamical systems. But again, to your point, we might be very surprised what classical learning systems might be able to do about even fluid.

> **译**：我们人类很难对高度非线性的动力学系统做出任何清晰的预测。但话说回来，正如你所说，经典学习系统在应对流体等问题时能展现出怎样的能力，可能会让我们大吃一惊。

**Demis Hassabis** `[00:00:12]`: Yes, exactly. I mean, fluid dynamics, Navier-Stokes equations, these are traditionally thought of as very, very difficult intractable problems to do on classical systems. They take enormous amounts of compute, weather prediction systems. These kinds of things all involve fluid dynamics calculations.

> **译**：对，完全如此。我的意思是，流体力学、纳维-斯托克斯方程——这些传统上被认为在经典系统上极其困难、不可解的问题。它们需要巨量的计算资源，比如天气预报系统。诸如此类的事情都涉及流体力学计算。

**** `[00:00:27]`: But again, if you look at something like Veo, our video generation model, it can model liquids quite well, surprisingly well. And materials, specular lighting, I love the ones where there&#8217;s people who generate videos where there&#8217;s clear liquids going through hydraulic presses and then it&#8217;s being squeezed out. I used to write physics engines and graphics engines in my early days in gaming, and I know it&#8217;s just so painstakingly hard to build programs that can do that. And yet somehow these systems are reverse engineering from just watching YouTube videos. So presumably what&#8217;s happening is it&#8217;s extracting some underlying structure around how these materials behave. So perhaps there is some kind of lower dimensional manifold that can be learned if we actually fully understood what&#8217;s going on under the hood. That&#8217;s maybe true of most of reality.

## Introduction

**Lex Fridman** `[00:01:22]`: The following is a conversation with Demis Hassabis, his second time on the podcast. He is the leader of Google DeepMind and is now a Nobel Prize winner. Demis is one of the most brilliant and fascinating minds in the world today working on understanding and building intelligence and exploring the big mysteries of our universe. This was truly an honor and a pleasure for me.

> **译**：以下是对德米斯·哈萨比斯（Demis Hassabis）的访谈，这是他第二次登上本播客。他是 Google DeepMind 的负责人，如今也是诺贝尔奖得主。德米斯是当今世界上最才华横溢、最迷人的头脑之一，致力于理解和构建智能，并探索我们宇宙的宏大奥秘。对我来说，这真的是一次莫大的荣幸与愉悦。

**** `[00:01:51]`: This is the Lex Fridman Podcast. To support it, please check out our sponsors in the description and consider subscribing to this channel. And now, dear friends, here&#8217;s Demis Hassabis.

## Learnable patterns in nature

**Lex Fridman** `[00:02:06]`: In your Nobel Prize lecture, you propose what I think is a super interesting conjecture that &#8220;any pattern that can be generated or found in nature can be efficiently discovered and modeled by a classical learning algorithm.&#8221; What kind of patterns or systems might be included in that? Biology, chemistry, physics, maybe cosmology, neuroscience? What are we talking about?

> **译**：在你的诺贝尔奖演讲中，你提出了一个我认为超级有趣的猜想：“自然界中生成或发现的任何模式，都可以通过经典学习算法被高效地发现和建模。”这其中可能包含哪些类型的模式或系统？生物学、化学、物理学，也许还有宇宙学、神经科学？我们具体在讨论什么？

**Demis Hassabis** `[00:02:32]`: Sure. Well, look, I felt that it&#8217;s sort of a tradition, I think, of Nobel Prize lectures that you&#8217;re supposed to be a little bit provocative and I wanted to follow that tradition. What I was talking about there is if you take a step back and you look at all the work that we&#8217;ve done, especially with the Alpha X projects, so I&#8217;m thinking AlphaGo, of course, AlphaFold, what they really are is we are building models of very combinatorially, high dimensional spaces that if you try to brute force a solution, find the best move and go, or find the exact shape of a protein, and if you enumerated all the possibilities, there wouldn&#8217;t be enough time in the time of the universe.

> **译**：当然。嗯，你看，我觉得诺贝尔奖演讲有一个传统，就是你应该表现得稍微有点挑衅性，而我想遵循这个传统。我当时讲的是，如果你退后一步，看看我们所做过的一切工作，特别是 Alpha 系列项目——当然我想说的是 AlphaGo、AlphaFold，它们真正的本质是：我们在对高度组合的、高维的空间构建模型。如果你试图用暴力破解来寻找最优的走法，或者寻找蛋白质的确切三维构象，如果把所有可能性都枚举一遍，宇宙存在的时间都不够。

**** `[00:03:08]`: So you have to do something much smarter. And what we did in both cases was build models of those environments and that guided the search in a smart way and that makes it tractable. So if you think about protein folding, which is obviously a natural system, why should that be possible? How does physics do that? Proteins fold in milliseconds in our bodies, so somehow physics solves this problem that we&#8217;ve now also solved computationally. And I think the reason that&#8217;s possible is that in nature, natural systems have structure because they were subject to evolutionary processes that shape them. And if that&#8217;s true, then you can maybe learn what that structure is.

**Lex Fridman** `[00:03:49]`: This perspective I think is a really interesting one. You&#8217;ve hinted it at it, which is almost like crudely stated, anything that can be evolved can be efficiently modeled. Think there&#8217;s some truth to that?

> **译**：这个视角我认为非常有趣。你之前也暗示过这一点，粗略地说，任何能够被演化出来的东西，都可以被高效地建模。你觉得这其中有几分道理吗？

**Demis Hassabis** `[00:04:03]`: Yeah. I sometimes call it survival of the stablest or something like that because of course there&#8217;s evolution for life, living things, but there&#8217;s also, if you think about geological times, so the shape of mountains, that&#8217;s been shaped by weathering processes over thousands of years, but then you can even take it cosmological, the orbits of planets, the shapes of asteroids. These have all been survived kind of processes that have acted on them many, many times.

> **译**：是的。我有时称之为“最稳定者生存”或类似的名字，因为生命当然有生物演化，但如果你从地质时间尺度来思考，比如山脉的形状，那是经过数千年的风化过程塑造的；你甚至可以把它推演到宇宙学尺度，比如行星的轨道、小行星的形状。这些都是经历了对其作用了成百上千次的某种“生存”过程的产物。

**** `[00:04:31]`: If that&#8217;s true, then there should be some sort of pattern that you can kind of reverse learn and a kind of manifold really that helps you search to the right solution, to the right shape and actually allow you to predict things about it in an efficient way because it&#8217;s not a random pattern. So it may not be possible for man-made things or abstract things like factorizing large numbers because unless there&#8217;s patterns in the number space, which there might be, but if there&#8217;s not and it&#8217;s uniform, then there&#8217;s no pattern to learn, there&#8217;s no model to learn that will help you search. So you have to do brute force. So in that case you maybe need a quantum computer, something like this. But in most things in nature that we&#8217;re interested in are not like that. They have structure that evolved for a reason and survived over time. And if that&#8217;s true, I think that&#8217;s potentially learnable by a neural network.

**Lex Fridman** `[00:05:21]`: It&#8217;s like nature is doing a search process and it&#8217;s so fascinating that in that search process, it&#8217;s creating systems that could be efficiently modeled.

> **译**：这就好比大自然正在进行一场搜索过程，而最迷人的是，在这个搜索过程中，它创造出了能够被高效建模的系统。

**Demis Hassabis** `[00:05:31]`: That&#8217;s right. Yeah.

> **译**：正是如此。是的。

**Lex Fridman** `[00:05:32]`: So interesting.

> **译**：太有趣了。

**Demis Hassabis** `[00:05:33]`: So they can be efficiently rediscovered or recovered because nature&#8217;s not random. Everything that we see around us, including the elements that are more stable, all of those things, they&#8217;re subject to some kind of selection process pressure.

> **译**：所以它们可以被高效地重新发现或恢复，因为大自然不是随机的。我们周围看到的每一样东西，包括那些更稳定的元素，所有这些都受到某种选择过程压力的作用。

## Computation and P vs NP

**Lex Fridman** `[00:05:47]`: Do you think because you&#8217;re also a fan of theoretical computer science and complexity, do you think we can come up with a complexity class, like a complexity zoo type of class where maybe it&#8217;s the set of learnable systems, the set of learnable natural systems, LNS. This is a Demis Hassabis new class of systems that could be actually learnable by classical systems in this kind of way, natural systems that can be modeled efficiently.

> **译**：你是否认为——因为你也十分热爱理论计算机科学与复杂性——我们能否提出一种复杂性类，类似于复杂性动物园（complexity zoo）那样的类别，比如它是一组可学习系统的集合，即可学习自然系统（LNS）。这是德米斯·哈萨比斯提出的新一类系统，可以通过这种方式被经典系统实际学习，即能够被高效建模的自然系统。

**Demis Hassabis** `[00:06:17]`: Yeah, I mean I&#8217;ve always been fascinated by the P equals NP question and what is model-able by classical systems, i.e. non-quantum systems, Turing machines in effect. And that&#8217;s exactly what I&#8217;m working on actually in my few moments of spare time with a few colleagues about should there be maybe a new class or problem that is solvable by this type of neural network process and kind of mapped onto these natural systems, so the things that exist in physics and have structure. So I think that could be a very interesting new way of thinking about it. And it sort of fits with the way I think about physics in general, which is that I think information is primary, information is the most sort of fundamental unit of the universe, more fundamental than energy and matter. I think they can all be converted into each other, but I think of the universe as a kind of informational system.

> **译**：是的，我的意思是，我一直对 P 对 NP 问题以及什么可以通过经典系统（即非量子系统，实际上就是图灵机）进行建模着迷。这正是我目前在极少数空闲时间里，和几位同事共同研究的课题：是否应该存在一类新的问题，可以通过这种神经网络过程来解决，并映射到这些自然系统上，即物理学中存在且具有结构的事物。所以我觉得这可以成为一种非常有趣的新思考方式。这与我总体上对物理学的看法不谋而合，我认为信息是第一性的，信息是宇宙中最基本的单位，比能量和物质更基本。我认为它们都可以相互转化，但我将宇宙视为一种信息系统。

**Lex Fridman** `[00:07:07]`: So when you think of the universe as an informational system, then the P equals NP question is a physics question.

> **译**：所以当你把宇宙视为一个信息系统时，P 对 NP 问题就是一个物理学问题。

**Demis Hassabis** `[00:07:14]`: That&#8217;s right.

> **译**：正是如此。

**Lex Fridman** `[00:07:15]`: And is a question that can help us actually solve the entirety of this whole thing going on.

> **译**：而且这是一个能够帮助我们真正解决这一切全貌的问题。

**Demis Hassabis** `[00:07:20]`: Yeah, I think it&#8217;s one of the most fundamental questions actually if you think of physics as informational and the answer to that, I think it&#8217;s going to be very enlightening.

> **译**：是的，我认为如果你把物理学视为信息的，那么这就是最基本的问题之一，而且这个答案将会非常具有启发性。

**Lex Fridman** `[00:07:29]`: More specific to the P and MP question, again, some of the stuff we&#8217;re saying is kind of crazy right now just like the Christian Anfinsen Nobel Prize speech, controversial thing that he said sounded crazy and then you went and got a Nobel Prize for this with John Jumper, solved the problem. So let me just stick to the P equals NP. Do you think there&#8217;s something in this thing we&#8217;re talking about that could be shown if you can do something like a polynomial time or constant time compute ahead of time and construct this gigantic model, then you can solve some of these extremely difficult problems in a theoretical computer science kind of way?

> **译**：更具体地回到 P 对 NP 问题上，再次说明，我们现在谈论的一些东西听起来有点疯狂，就像克里斯蒂安·安芬森（Christian Anfinsen）的诺贝尔奖演讲一样，他说的那些颇具争议的话听起来很疯狂，后来你和约翰·朱珀（John Jumper）一起去拿了诺贝尔奖，把这个问题解决了。所以让我紧扣 P 对 NP 问题。你觉得我们刚才谈论的这个东西里面，会不会展现出这样一种可能：如果你能提前做一些类似多项式时间或常数时间的计算，并构建出这个巨大的模型，然后你就能以一种理论计算机科学的方式解决其中某些极度困难的问题？

**Demis Hassabis** `[00:08:12]`: Yeah, I think that there are actually a huge class of problems that could be couched in this way, the way we did AlphaGo and the way we did AlphaFold, where you model what the dynamics of the system is, the properties of that system, the environment that you are trying to understand, and then that makes the search for the solution or the prediction of the next step efficient. Basically polynomial times, so tractable by a classical system, which a neural network is. It runs on normal computers, right? Classical computers, Turing machines in effect. And I think it&#8217;s one of the most interesting questions there is, is how far can that paradigm go?

> **译**：是的，我认为实际上有一大类问题都可以用这种方式来表述，就像我们做 AlphaGo 和 AlphaFold 的方式一样：你对系统的动力学、该系统的属性、你试图理解的环境进行建模，然后这就会使得寻找解决方案或预测下一步变得高效。基本上是多项式时间的，因此可以由经典系统（神经网络正是一种经典系统）来解算。它运行在普通计算机上，对吧？本质上就是经典计算机、图灵机。我认为这是最有趣的问题之一，那就是这种范式究竟能走多远？

**** `[00:08:53]`: I think we&#8217;ve proven, and the AI community in general that classical systems, Turing machines can go a lot further than we previously thought. They can do things like model the structures of proteins and play go to better than world champion level. And a lot of people would&#8217;ve thought maybe 10, 20 years ago that was decades away, or maybe you would need some sort of quantum machines to quantum systems to be able to do things like protein folding. And so I think we haven&#8217;t really even sort of scratched the surface yet of what classical systems so-called could do.

**** `[00:09:28]`: And of course, AGI being built on a neural network system on top of a neural network system on top of a classical computer would be the ultimate expression of that. And I think the limit, what the bounds of that kind of system, what it can do, it&#8217;s a very interesting question and directly speaks to the P equals NP question.

**Lex Fridman** `[00:09:47]`: What do you think, again, hypothetical, might be outside of this? Maybe emergent phenomena? If you look at cellular automata, you have extremely simple systems and then some complexity emerges. Maybe that would be outside or even would you guess even that might be amenable to efficient modeling by a classical machine?

> **译**：你认为，再次假设一下，可能有什么在这一切之外？也许是涌现现象？如果你看看元胞自动机，你会发现极其简单的系统，然后就会涌现出复杂的特性。也许那会在范围之外，或者你甚至会猜想，连这也能够通过经典机器进行高效的建模？

**Demis Hassabis** `[00:10:09]`: Yeah, I think those systems would be right on the boundary. So I think most emergent systems, cellular automata, things like that could be model-able by a classical system. You just sort of do a forward simulation of it and it&#8217;d probably be efficient enough. Of course there&#8217;s the question of things like chaotic systems where the initial conditions really matter and then you get to some uncorrelated end state. Now those could be difficult to model. So I think these are kind of the open questions, but I think when you step back and look at what we&#8217;ve done with the systems and the problems that we&#8217;ve solved, and then you look at things like Veo 3 on video generation sort of rendering physics and lighting and things like that, really core fundamental things in physics, it&#8217;s pretty interesting. I think it&#8217;s telling us something quite fundamental about how the universe is structured in my opinion. So in a way that&#8217;s what I want to build AGI for is to help us as scientists answer these questions like P equals NP.

> **译**：Demis Hassabis：是的，我认为这些系统正处于临界点上。因此，我认为大多数涌现系统、元胞自动机之类的内容，都可以通过经典系统来建模。你只需对其进行某种前向模拟，它的效率可能就足够高了。当然，这里也存在一些问题，比如混沌系统——初始条件至关重要，随后你会进入某种不相关的最终状态。这些可能就很难建模了。所以，我认为这些都是开放性问题。但当你退一步审视我们用这些系统所做的事情、解决的问题，再看看像 Veo 3 在视频生成方面对物理学、光照等方面的渲染，即物理学中真正核心、基础的东西，就会发现这非常有趣。在我看来，它向我们揭示了关于宇宙结构的一些非常基础的本质。所以从某种意义上说，这就是我想构建 AGI 的原因，它可以帮助我们作为科学家去解答像 P 等于 NP 这样深奥的问题。

**Lex Fridman** `[00:11:09]`: Yeah, I think we might be continuously surprised about what is model-able by classical computers. I mean AlphaFold 3 on the interaction side is surprising that you can make any kind of progress on that direction. AlphaGenome is surprising that you can map the genetic code to the function. Kind of playing with the emergent kind of phenomena, you think there&#8217;s so many combinatorial options and then here you go, you can find the kernel that is efficiently model-able.

> **译**：Lex Fridman：是的，对于经典计算机能够对什么进行建模，我们可能会不断感到惊奇。我的意思是，AlphaFold 3 在相互作用方面所取得的进展令人惊叹，你居然能在这类方向上取得任何形式的突破。AlphaGenome 能够将遗传密码映射到其功能上，这也同样让人惊叹。当你把玩这种涌现现象时，你会觉得有如此多的组合选择，然而紧接着，你就能找到那个能够被高效建模的核心（kernel）。

**Demis Hassabis** `[00:11:36]`: Yes, because there&#8217;s some structure, there&#8217;s some landscape in the energy landscape or whatever it is that you can follow, some gradient you can follow. And of course what neural networks are very good at is following gradients. And so if there&#8217;s one to follow and you can specify the objective function correctly, you don&#8217;t have to deal with all that complexity, which I think is how we maybe have naively thought about it for decades, those problems. If you just enumerate all the possibilities, it looks totally intractable and there&#8217;s many, many problems like that.

> **译**：Demis Hassabis：没错，因为这里面存在某种结构、某种能量景观（energy landscape）或任何你可以遵循的东西，存在某种你可以追寻的梯度。当然，神经网络非常擅长的就是追寻梯度。因此，只要有梯度可循，并且你能正确指定目标函数（objective function），你就不必去处理所有那些复杂性——几十年来，我们可能正是以这种幼稚的方式来看待这些问题的。如果你只是去枚举所有的可能性，它看起来完全是无解的，而且有许许多多类似的问题都是如此。

**** `[00:12:06]`: And then you think, &#8220;Well, it&#8217;s like 10 to 300 possible protein structures, 10 to the 170 possible go positions. All of these are way more than atoms in the universe, so how could one possibly find the right solution or predict the next step?&#8221; But it turns out that it is possible. And of course reality in nature does do it. Proteins do fold. So that gives you confidence that there must be, if we understood how physics was doing that in a sense and we could mimic that process, i.e. model that process, it should be possible on our classical systems is basically what the conjecture is about.

**Lex Fridman** `[00:12:44]`: And of course there&#8217;s nonlinear dynamical systems, highly nonlinear dynamical systems, everything involving fluid. I recently had a conversation with Terence Tao who mathematically contends with a very difficult aspect of systems that have some singularities in them that break the mathematics, and it&#8217;s just hard for us humans to make any kind of clean predictions about highly nonlinear dynamical systems. But again, to your point, we might be very surprised what classical learning systems might be able to do about even fluid.

> **译**：Lex Fridman：当然，还有非线性动力学系统，高度非线性动力学系统，所有涉及流体的内容。我最近和 Terence Tao（陶哲轩）有过一次对话，他在数学上探讨了某些系统中非常棘手的奇点（singularities）问题，这些奇点破坏了数学规律，让我们这些人类很难对高度非线性动力学系统做出任何清晰的预测。但话又说回来，正如你所说，对于经典学习系统甚至在流体方面能够做到什么，我们可能会感到极其惊奇。

**Demis Hassabis** `[00:13:16]`: Yes, exactly. I mean fluid dynamics, Navier-Stokes equations, these are traditionally thought of as very, very difficult, intractable kind of problems to do on classical systems. They take enormous amounts of compute, weather prediction systems. These kind of things all involve fluid dynamics calculations. But again, if you look at something like Veo, our video generation model, it can model liquids quite well, surprisingly well. And materials, specular lighting, I love the ones where there&#8217;s people who generate videos where there&#8217;s clear liquids going through hydraulic presses and then it&#8217;s being squeezed out. I used to write physics engines and graphics engines in my early days in gaming, and I know it&#8217;s just so painstakingly hard to build programs that can do that. And yet somehow these systems are reverse engineering from just watching YouTube videos. So presumably what&#8217;s happening is it&#8217;s extracting some underlying structure around how these materials behave. So perhaps there is some kind of lower dimensional manifold that can be learned if we actually fully understood what&#8217;s going on under the hood. That&#8217;s maybe true of most of reality.

> **译**：Demis Hassabis：是的，完全如此。我的意思是，流体力学、纳维-斯托克斯方程（Navier-Stokes equations），这些传统上被认为是非常非常困难、在经典系统上几乎无法解决的问题。它们需要极其庞大的计算量，天气预报系统也是如此。这类事情全都涉及到流体力学计算。但同样，如果你看看像 Veo——我们的视频生成模型——这样的东西，它能把液体模拟得非常好，好得惊人。还有各种材质、镜面光泽的照明。我特别喜欢那些有人生成视频的例子：透明液体流过液压机，然后被挤压出来。我早期在游戏行业时曾编写过物理引擎和图形引擎，我知道编写能做到这一点的程序是多么煞费苦心、极其艰难。然而，这些系统不知何故仅仅通过观看 YouTube 视频就能进行逆向工程。因此，大概发生的情况是：它正在提取有关这些材料如何表现的某种底层结构。所以，如果我们真正彻底弄清楚底层发生了什么，也许确实存在某种可以被学习的低维流形（lower dimensional manifold）。现实的大多数方面可能都是如此。

## Veo 3 and understanding reality

**Lex Fridman** `[00:14:26]`: Yeah, I&#8217;ve been continuously precisely by this aspect of Veo 3. I think a lot of people highlight different aspects including the comedic and the mean and all that kind of stuff. And then the ultra realistic ability to capture humans in a really nice way that&#8217;s compelling and feels close to reality, and then combine that with native audio. All of those are marvelous things about Veo 3, but exactly the thing you&#8217;re mentioning, which is the physics.

> **译**：Lex Fridman：是的，我一直对 Veo 3 的这一方面赞叹不已。我认为很多人强调了不同的方面，包括喜剧效果、梗图（meme）以及诸如此类的东西。然后是超级逼真地以非常优美、引人入胜且贴近现实的方式捕捉人类的能力，并将其与原生音频相结合。所有这些都是 Veo 3 令人惊叹的地方，但恰恰就是你所提到的那一点——物理特性。

**Demis Hassabis** `[00:14:52]`: Yeah.

> **译**：Demis Hassabis：对。

**Lex Fridman** `[00:14:53]`: It&#8217;s not perfect, but it&#8217;s pretty damn good. And then the really interesting scientific question is what is it understanding about our world in order to be able to do that? Because if the cynical, take with diffusion models, there&#8217;s no way to understands anything. But I don&#8217;t think you can generate that kind of video without understanding. And then our own philosophical notion of what it means to understand then is brought to the surface. To what degree do you think Veo 3 understands our world?

> **译**：Lex Fridman：它虽然不是完美的，但已经相当惊艳了。接下来一个真正有趣的科学问题是：为了做到这一点，它对我们的世界究竟理解了多少？因为如果抱着用怀疑的眼光来看待扩散模型（diffusion models），就会觉得它根本不可能理解任何东西。但我不认为在没有理解的情况下你能生成那种视频。于是，我们对于“理解”究竟意味着什么的哲学观念就被摆到了台面上。你认为 Veo 3 在何种程度上理解了我们的世界？

**Demis Hassabis** `[00:15:25]`: I think to the extent that it can predict the next frames in a coherent way, that is a form of understanding, not in the anthropomorphic version of, it&#8217;s not some kind of deep philosophical understanding of what&#8217;s going on, I don&#8217;t think these systems have that, but they certainly have modeled enough of the dynamics, put it that way, that they can pretty accurately generate whatever it is, eight seconds of consistent video that by eye, at least at a glance, is quite hard to distinguish what the issues are.

> **译**：Demis Hassabis：我认为，只要它能够以连贯的方式预测下一帧，这本身就是一种理解——但这并不是拟人化意义上的理解，它并不具备对正在发生的事情的某种深层次哲学理解，我不认为这些系统具备这些，但它们无疑已经对动力学进行了充分的建模，换句话说，它们能够相当准确地生成无论什么内容的、长达八秒的连贯视频，以至于单凭肉眼——至少粗略一看——很难分辨出其中的问题所在。

**** `[00:15:57]`: And imagine that in two or three more years&#8217; time, that&#8217;s the thing I&#8217;m thinking about and how incredible that will look given where we&#8217;ve come from the early versions of that one or two years ago. And so the rate of progress is incredible. And I think I&#8217;m like you is like a lot of people love all of the stand-up comedians and that actually captures a lot of human dynamics very well and body language, but actually the thing I&#8217;m most impressed with and fascinated by is the physics behavior, the lighting and materials and liquids. And it&#8217;s pretty amazing that it can do that. And I think that shows that it has some notion of at least intuitive physics, how things are supposed to work intuitively, maybe the way that a human child would understand physics, right, as opposed to a PhD student really being able to unpack all the equations. It&#8217;s more of an intuitive physics understanding.

**Lex Fridman** `[00:16:53]`: Well, that intuitive physics understanding, that&#8217;s the base layer, that&#8217;s the thing people sometimes call a common-sense. It really understands something. I think that really surprised a lot of people. It blows my mind that I just didn&#8217;t think it would be possible to generate that level of realism without understanding. There&#8217;s this notion that you can only understand the physical world by having an embodied AI system, a robot that interacts with that world. That&#8217;s the only way to construct an understanding of that world. But Veo 3 is directly challenging that it feels like.

> **译**：Lex Fridman：嗯，这种直观的物理理解，就是基础层，也就是人们有时所说的“常识”。它确实理解了某些东西。我认为这真的让很多人感到震惊。我感到匪夷所思的是，我之前绝不会想到在缺乏理解的情况下能够生成那种真实感。有一种观点认为，你只有通过拥有一个具身 AI 系统——一个与该世界交互的机器人——才能真正理解物理世界。那是构建对该世界理解的唯一途径。但 Veo 3 感觉上正在直接挑战这种观点。

**Demis Hassabis** `[00:17:27]`: Yes, and it&#8217;s very interesting, even if you were to ask me five, 10 years ago, I would&#8217;ve said, even though I was immersed in all of this, I would&#8217;ve said, &#8220;Well, yeah, you probably need to understand intuitive physics. If I push this off the table, this glass, it will maybe shatter and the liquid will spill out. So we know all of these things.&#8221; But I thought that, and there&#8217;s a lot of theories in neuroscience, it&#8217;s called action in perception where you need to act in the world to really, truly perceive it in a deep way. And there was a lot of theories about you&#8217;d need embodied intelligence or robotics or something, or maybe at least simulated action so that you would understand things like intuitive physics.

> **译**：Demis Hassabis：是的，非常有趣，甚至如果你在五、十年前问我，尽管我深耕于这一切之中，我也会说：“嗯，是的，你可能确实需要理解直观的物理学。如果我把这个杯子从桌上推下去，它可能会碎，液体会洒出来。所以我们都知道所有这些事情。”但我当时是这么想的，而且神经科学中有很多这样的理论，叫做“感知中的行动”（action in perception），即你需要在这个世界中采取行动，才能真正以一种深刻的方式去感知它。当时有很多理论认为，你需要具身智能或机器人技术之类的大脑，或者至少需要模拟行动，这样你才能理解像直观物理学这样的东西。

**** `[00:18:06]`: But it seems like you can understand it through passive observation, which is pretty surprising to me. And again, I think hints at something underlying about the nature of reality in my opinion, beyond just the cool videos that it generates. And of course there&#8217;s next stages is maybe even making those videos interactive so one can actually step into them and move around them, which would be really mind-blowing, especially given my games background. So you can imagine. And then I think we&#8217;re starting to get towards what I would call a world model, a model of how the world works, the mechanics of the world, the physics of the world, and the things in that world. And of course that&#8217;s what you would need for a true AGI system.

## Video games

**Lex Fridman** `[00:18:50]`: I have to talk to you about video games. So you are being a bit trolley. I think you&#8217;re having more and more fun on Twitter, on X, which is great to see. So a guy named Jimmy Apples tweeted, &#8220;Let me play a video game of my Veo 3 videos already. Google cooked so good. Playable world models wen?&#8221; And then you co-tweeted that with, &#8220;Now, wouldn&#8217;t that be something?&#8221; So how hard is it to build game worlds with AI? Maybe can you look out into the future feature of video games five, 10 years out? What do you think that looks like?

> **译**：Lex Fridman：我不得不跟你聊聊电子游戏。所以你现在有点像在“钓鱼”（trolling）开玩笑。我觉得你在推特、也就是 X 平台上越来越开心了，这很高兴看到。有个叫 Jimmy Apples 的网友发推写道：“快让我玩一把用我的 Veo 3 视频做成的电子游戏吧。谷歌太强了。可玩的世界模型（playable world models）什么时候能出？”然后你转发并评论道：“那难道不是一件很酷的事吗？”那么，用 AI 构建游戏世界到底有多难？或许你能展望一下未来五到十年电子游戏的发展前景？你觉得那会是什么样子？

**Demis Hassabis** `[00:19:27]`: Well, games were my first love really. And doing AI for games was the first thing I did professionally in my teenage years and with the first major AI systems that I built and I always want to scratch that itch one day and come back to that. And I will do, I think, and I think I sort of dream about what would I have done back in the nineties if I&#8217;d had access to the kind of AI systems we have today? And I think you could build absolutely mind-blowing games.

> **译**：Demis Hassabis：其实游戏一直是我的初恋。在我的青少年时期，在早期我构建的重大AI系统中，为游戏开发AI就是我从事的第一份职业。我一直希望有一天能再次尝试并回归这个领域。我想我会这么做的，而且我有时会幻想：如果在90年代我就能接触到今天这样的AI系统，我会做些什么呢？我觉得你绝对可以做出令人叹为观止的游戏。

**** `[00:19:55]`: And I think the next stage is I always used to love making, all the games I&#8217;ve made are open world games, so they&#8217;re games where there&#8217;s a simulation and then there&#8217;s AI characters, and then the player interacts with that simulation and the simulation adapts to the way the player plays. And I always thought they were the coolest games because, so games like Theme Park that I worked on where everybody&#8217;s game experience would be unique to them because you&#8217;re kind of co-creating the game. We set up the parameters, we set up initial conditions, and then you as the player immersed in it, and then you are co-creating it with the simulation. But of course it&#8217;s very hard to program open world games. You&#8217;ve got to be able to create content whichever direction the player goes in, and you want it to be compelling no matter what the player chooses. And so it was always quite difficult to build things like cellular automata actually, type of those kind of classical systems, which created some emergent behavior, but they&#8217;re always a little bit fragile, a little bit limited. Now we are maybe on the cusp in the next few years, five, 10 years of having AI systems that can truly create around your imagination, can dynamically change the story and storytell the narrative around and make it dramatic no matter what you end up choosing. So it&#8217;s like the ultimate choose your own adventure sort of game. And I think maybe we are within reach, if you think of a kind of interactive version of Veo and then wind that forward five to 10 years and imagine how good it&#8217;s going to be.

**Lex Fridman** `[00:21:24]`: Yeah. So you said a lot of super interesting stuff there. So one, the open world, built into that is a deep personalization the way you&#8217;ve described it. So it&#8217;s not just that it&#8217;s open world, that you can open any door and there&#8217;ll be something there, it&#8217;s that it&#8217;s the choice of which door you open in an unconstrained way defines the worlds you see. So some games try to do that, they give you choice, but it&#8217;s really just an illusion of choice because you only, like Stanley Parable, a game I actually played, it&#8217;s really, there&#8217;s a couple of doors and it really just takes you down a narrative. Stanley Parable is a great video game. I recommend people play it, that in a meta way, mocks the illusion of choice, and there&#8217;s philosophical notions of free will and so on.

> **译**：Lex Fridman：是的。你刚才说了很多超级有趣的内容。首先是开放世界，其中内置了你所描述的那种深度个性化。所以它不仅是开放世界——你可以打开任何一扇门，里面都会有东西，而是你以一种不受约束的方式选择打开哪一扇门，决定了你所看到的世界。有些游戏试图做到这一点，它们赋予你选择权，但这其实只是一种选择的幻觉，因为正如《史丹利寓言》（我玩过的一款游戏）所展示的那样，它其实只有几扇门，最终还是把你带入了一条既定的叙事线。这是一款非常棒的电子游戏，我推荐大家去玩，它以一种元叙事的方式嘲讽了选择的幻觉，其中还蕴含着关于自由意志等方面的哲学概念。

**** `[00:22:12]`: But I do, one of my favorite games of Elder Scrolls is Daggerfall I believe, that they really played with a random generation of the dungeons of if you can step in and they give you this feeling of an open world. And there you mentioned interactivity. You don&#8217;t need to interact. That&#8217;s the first step because you don&#8217;t need to interact that much. You just, when you open the door, whatever you see is randomly generated for you. And that&#8217;s already an incredible experience because you might be the only person to ever see that.

**Demis Hassabis** `[00:22:46]`: Yeah, exactly. But what you&#8217;d like is a little bit better than just sort of a random generation. So you&#8217;d like, and also better than a simple AB hard coded choice, right? That&#8217;s not really open world, as you say. It&#8217;s just giving you the illusion of choice. What you want to be able to do is potentially anything in that game environment. And I think the only way you can do that is to have generated systems, systems that will generate that on the fly. Of course, you can&#8217;t create infinite amounts of game assets. It&#8217;s expensive enough already how AAA games are made today. And that was obvious to us back in the nineties when I was working on all these games.

> **译**：Demis Hassabis：是的，完全如此。但你真正想要的，会比单纯的随机生成要好一些。同时，它也比简单的 A/B 硬编码选择要好，对吧？正如你所说，那并不是真正的开放世界，那只是给你一种选择的幻觉。你真正想要的是能够在游戏环境中做任何可能的事情。我认为实现这一点的唯一方法，就是拥有生成式系统——能够现场即兴生成这些内容的系统。当然，你不可能创造出无限的游戏资产。当今 3A 大作的制作成本已经足够高昂了。早在 90 年代我参与所有这些游戏开发时，这一点对我们来说就已经很明显了。

**** `[00:23:25]`: I think maybe Black &#038; White was the game that I worked on early stages of that, that had still probably the best AI, learning AI, in it. It was an early reinforcement learning system that you were looking after this mythical creature and growing it and nurturing it. And depending how you treated it, it would treat the villagers in that world the same way. So if you were mean to it, it would be mean. If you were good, it would be protective. And so it was really a reflection of the way you played it. So actually all of the, I&#8217;ve been working on simulations and AI through the medium of games at the beginning of my career, and really the whole of what I do today, it&#8217;s still a follow on from those early more hard coded ways of doing the AI to now fully general learning systems that are trying to achieve the same thing.

**Lex Fridman** `[00:24:12]`: Yeah, it is been interesting, hilarious, and fun to watch you and Elon obviously itching to create games because you&#8217;re both gamers. And one of the sad aspects of your incredible success in so many domains of science, like serious adult stuff, that you might not have time to really create a game, you might end up creating the tooling that others will create the game. You have to watch others create the thing you&#8217;ve always dreamed of. Do you think it&#8217;s possible you can somehow in your extremely busy schedule actually find time to create something like Black &#038; White, an actual video game where you could make the childhood dream become reality?

> **译**：Lex Fridman：看着你和埃隆显然都跃跃欲试地想要开发游戏，这既有趣、滑稽又令人乐在其中，毕竟你们俩都是游戏玩家。在你如此众多科学领域的惊人成功背后，有一个悲伤的方面，那就是那些严肃的成年人事务可能会让你没有时间去真正开发一款游戏，你最终可能会去开发让别人来制作游戏的工具。你不得不看着别人去创造你一直梦想的事物。你觉得在你极其忙碌的日程中，有没有可能抽出时间来创造类似于《黑与白》这样的一款真正的电子游戏，将童年的梦想变成现实？

**Demis Hassabis** `[00:24:58]`: Well, there&#8217;s two things where I think about that is maybe with vibe coding as it gets better and there&#8217;s a possibility that I could, one could do that actually in your spare time. So I&#8217;m quite excited about that as that would be my project if I got the time to do some vibe coding. I&#8217;m actually itching to do that. And then the other thing is maybe it&#8217;s a sabbatical after AGI has been safely stewarded into the world and delivered into the world. That, and then working on my physics theory as we talked about at the beginning, those would be my two post-AGI projects, let&#8217;s call it that way.

> **译**：Demis Hassabis：嗯，对此我有两个想法。随着 vibe coding（氛围编程）变得越来越好，我有可能会在闲暇时间里做到这一点。所以我对此感到相当兴奋，如果我有时间做一些 vibe coding，这将会成为我的项目。我其实正跃跃欲试呢。另一个想法可能是，在 AGI 被安全地引领并交付到世界上之后，开启一段学术休假。到那时，再来研究我在开头谈到的物理学理论——这就是我心目中的两个后 AGI 项目，我们可以这么称呼它们。

**Lex Fridman** `[00:25:28]`: I would love to see which you choose, solving the problem that some of the smartest people in human history contended with, P equals NP, or creating a cool video game.

> **译**：Lex Fridman：我很想看看你最终会选择哪一个：是去解决人类历史上一些最聪明的人曾经角逐过的难题 P=NP，还是去制作一款酷炫的电子游戏。

**Demis Hassabis** `[00:25:44]`: But in my world, they&#8217;d be related because it would be an open world simulated game as realistic as possible. So what is the universe? That&#8217;s speaking to the same question and P equals NP. I think all these things are related, at least in my mind.

> **译**：Demis Hassabis：但在我的世界里，这两者是有关联的，因为那将是一款尽可能逼真的开放世界模拟游戏。那么，宇宙到底是什么？这与 P=NP 探讨的是同一个问题。我认为所有这些事情都是相互关联的，至少在我的脑海里是这样。

**Lex Fridman** `[00:25:59]`: I mean in a really serious way, video games sometimes are looked down upon as just this fun side activity. But especially as AI does more and more of the difficult, boring tasks, something we in modern world called work, video games is the thing in which we may find meaning, in which we may find what to do with our time. You could create incredibly rich, meaningful experiences. That&#8217;s what human life is. And then in video games, you can create more sophisticated, more diverse ways of living. Right? That&#8217;s the point?

> **译**：Lex Fridman：我是说，从一个非常严肃的角度来看，电子游戏有时会被轻视，仅仅被当作一种有趣的业余消遣。但尤其是当 AI 做了越来越多的困难、枯燥的任务——我们在现代社会称之为工作——之后，电子游戏或许正是我们能够寻找意义、决定如何打发时间的事物。你可以创造出极其丰富、充满意义的体验。这就是人类生活的本质。然后，在电子游戏中，你可以创造出更复杂、更多样化的生活方式。对吧？这就是重点所在？

**Demis Hassabis** `[00:26:41]`: I think so. I mean, those of us who love games and I still do is it&#8217;s almost can let your imagination run wild, right? I used to love games and working on games so much because it&#8217;s the fusion, especially in the nineties and early two thousands, the sort of golden era and maybe the eighties of the games industry. And it was all being discovered. New genres were being discovered. We weren&#8217;t just making games, we felt we were creating a new entertainment medium that never existed before. Especially with these open world games and simulation games where you, as the player, were co-creating the story. There&#8217;s no other media, entertainment media, where you do that, where you as the audience actually co-create the story.

> **译**：Demis Hassabis：我想是的。我是说，对于我们这些热爱游戏的人（而且我至今依然热爱）来说，这几乎可以让你的想象力尽情驰骋，对吧？我过去非常热爱游戏以及游戏的开发工作，因为它是各种元素的融合，尤其是在 90 年代和 2000 年代初——那是游戏行业的黄金时代，或许也是 80 年代。当时一切都在被发掘。新的游戏类型正在被发现。我们不只是在制作游戏，我们觉得自己在开创一种从未存在过的全新娱乐媒介。特别是那些开放世界游戏和模拟游戏，作为玩家的你在其中共同创造了故事。没有任何其他的媒体、娱乐媒介能做到这一点，能让你作为受众真正参与到故事的共同创作中。

**** `[00:27:23]`: And of course now with multiplayer games as well, it can be a very social activity and can explore all kinds of interesting worlds in that. But on the other hand, it&#8217;s very important to also enjoy and experience the physical world. But the question is then I think we&#8217;re going to have to confront the question again of what is the fundamental nature of reality? What is going to be the difference between these increasingly realistic simulations and multiplayer ones and emergent and what we do in the real world?

**Lex Fridman** `[00:27:55]`: Yeah, there&#8217;s clearly a huge amount of value to experiencing the real world, nature. There&#8217;s also a huge amount of value in experiencing other humans directly in person the way we&#8217;re sitting here today, but we need to really scientifically rigorously answer the question why and which aspect of that can be mapped into the virtual world.

> **译**：Lex Fridman：是的，体验现实世界和大自然显然具有巨大的价值。直接面对面地体验其他人同样具有巨大的价值，就像我们今天坐在这里一样，但我们需要以科学严谨的态度来回答为什么，以及其中的哪个方面可以映射到虚拟世界中。

**Demis Hassabis** `[00:28:17]`: Exactly.

> **译**：Demis Hassabis：确实如此。

**Lex Fridman** `[00:28:18]`: It&#8217;s not enough to say, &#8220;Yeah, you should go touch grass and hang out in nature.&#8221; It&#8217;s like why exactly is that valuable?

> **译**：Lex Fridman：光是说“是的，你应该去接触大自然、去户外走走”是不够的。关键在于，这到底为什么有价值？

**Demis Hassabis** `[00:28:25]`: Yes. And I guess that&#8217;s maybe the thing that&#8217;s been haunting me or obsessing me from the beginning of my career. If you think about all the different things I&#8217;ve done, they&#8217;re all related in that way. The simulation, nature of reality, and what is the bounds of what can be modeled.

> **译**：Demis Hassabis：是的。我想这或许就是从我职业生涯之初就一直萦绕在我心头、让我魂牵梦萦的事情。如果你回想我所做过的所有不同事情，它们其实都是以这种方式相互关联的——模拟、现实的本质，以及可被建模事物的边界在哪里。

**Lex Fridman** `[00:28:40]`: Sorry for the ridiculous question, but so far, what is the greatest video game of all time? What&#8217;s up there?

> **译**：Lex Fridman：抱问一个有点荒谬的问题，到目前为止，有史以来最伟大的电子游戏是什么？有哪些可以名列前茅？

**Demis Hassabis** `[00:28:45]`: Well, my favorite one of all time is Civilization, I have to say. That was the Civilization I and Civilization II, my favorite games of all time.

> **译**：Demis Hassabis：嗯，我必须说，我历来最喜欢的游戏是《文明》。《文明 I》和《文明 II》是我有史以来最喜欢的游戏。

**Lex Fridman** `[00:28:54]`: I can only assume you&#8217;ve avoided the most recent one because it would probably, that would be your sabbatical. You would disappear.

> **译**：Lex Fridman：我只能猜想你一定避开了最新的一代，因为那可能会变成你的学术休假，你会直接“人间蒸发”。

**Demis Hassabis** `[00:29:03]`: Yes, exactly. They take a lot of time, these Civilization games, so I&#8217;ve got to be careful with them.

> **译**：Demis Hassabis：是的，完全正确。这些《文明》系列游戏太耗时间了，所以我不得不对它们保持警惕。

**Lex Fridman** `[00:29:08]`: Fun question. You and Elon seem to be somehow solid gamers. Is there a connection between being great at gaming and being great leaders of AI companies?

> **译**：Lex Fridman：一个有趣的问题。你和埃隆似乎都是那种不折不扣的硬核玩家。擅长玩游戏与成为优秀的 AI 公司领导者之间，是否存在某种联系？

**Demis Hassabis** `[00:29:20]`: I don&#8217;t know. It&#8217;s an interesting one. I mean, we both love games and it&#8217;s interesting, he wrote games as well to start off with. Probably, especially in the era I grew up in where home computers just became a thing in the late eighties and nineties, especially in the UK, I had a spectrum and then a Commodore Amiga 500, which was my favorite computer ever. And that&#8217;s why I learned all my programming. And of course, it&#8217;s a very fun thing to program, is to program games. So I think it&#8217;s a great way to learn programming, probably still is. And then of course, I immediately took it in directions of AI and simulations, so I was able to express my interest in games and my wider scientific interests all together.

> **译**：我不知道。这是一个有趣的问题。我的意思是，我们两个都喜欢游戏，而且有趣的是，他最开始也写过游戏。可能尤其是自我成长的那个时代，八十年代末和九十年代，家用电脑刚刚兴起，尤其是在英国，我先是有一台 ZX Spectrum，后来又有了 Commodore Amiga 500，那是我有史以来最喜欢的电脑。我的所有编程知识都是从那里学到的。当然，编程是一件非常有趣的事情，尤其是编写游戏。所以我认为这是学习编程的一个绝佳途径，现在大概依然如此。然后，我当然马上就把它带到了人工智能和模拟的方向，所以我能够将我对游戏的兴趣和更广泛的科学兴趣完美结合起来。

**Demis Hassabis** `[00:30:00]`: And my sort of wider scientific interests all together. And then the final thing I think that&#8217;s great about games is it fuses artistic design, art, with the most cutting edge programming. So again, in the nineties, all of the most interesting technical advances were happening in gaming, whether that was AI, graphics, physics engines, hardware, even GPUs of course were designed for gaming originally. So everything that was pushing computing forward in the nineties was due to gaming. So interestingly, that was where the forefront of research was going on and it was this incredible fusion with art. Graphics, but also music, and just the whole new media of storytelling. And I love that. For me, it&#8217;s this sort of multidisciplinary kind of effort is again something I&#8217;ve enjoyed my whole life.

> **译**：以及我更广泛的科学兴趣。然后我认为游戏的另一个绝妙之处在于，它将艺术设计、艺术与最前沿的编程融合在了一起。所以同样在九十年代，所有最有趣的科技突破都发生在游戏领域，无论是人工智能、图形学、物理引擎、硬件，甚至 GPU 当初当然也是为游戏设计的。因此，九十年代推动计算向前发展的每一件事都归功于游戏。所以有趣的是，那是研究的前沿所在，并且它与艺术、图形学甚至音乐以及全新的叙事媒介进行了令人难以置信的融合。我非常喜欢这一点。对我来说，这种多学科的努力再次是我一生都非常享受的事情。

## AlphaEvolve

**Lex Fridman** `[00:30:52]`: I have to ask you, I almost forgot about one of the many, and I would say one of the most incredible things recently that somehow didn&#8217;t yet get enough attention is AlphaEvolve. We talked about Evolution a little bit, but it&#8217;s the Google DeepMind system that evolves algorithms. Are these kinds of Evolution-like techniques promising as a component of future super intelligence systems? So for people who don&#8217;t know, it&#8217;s kind of, I don&#8217;t know if it&#8217;s fair to say it&#8217;s LLM guided Evolution search because Evolution algorithms are doing the search and LLMs are telling you where.

> **译**：我不得不问你，我差点忘了最近众多、而且我认为其中最不可思议的事情之一，它不知为何还没得到足够的关注，那就是 AlphaEvolve。我们之前稍微聊过进化论，但这是谷歌深度思维用于进化算法的系统。这些类似进化的技术作为未来超级智能系统的一个组成部分，前景广阔吗？所以对于不了解的人来说，这有点像——我不知道说它是大模型（LLM）引导的进化搜索是否公平，因为进化算法在进行搜索，而大模型在告诉你方向。

**Demis Hassabis** `[00:31:28]`: Yes. Yes, exactly. So LLMs are kind of proposing some possible solutions and then you use evolutionary computing on top to find some novel part of the search space. So actually I think it&#8217;s an example of very promising directions where you combine LLMs or foundation models with other computational techniques. Evolutionary methods is one, but you could also imagine Monte Carlo tree search. Basically many types of search algorithms or reasoning algorithms sort of on top of or using the foundation models as a basis. So I actually think there&#8217;s quite a lot of interesting things to be discovered probably with these sort of hybrid systems, let&#8217;s call them.

> **译**：是的。是的，完全正确。所以大模型有点像是在提出一些可能的解决方案，然后你在上面使用进化计算来找到搜索空间中的某个新颖部分。所以实际上我认为这是一个非常引人注目的发展方向的例子，即将大模型或基础模型与其他计算技术相结合。进化方法是一种，但你也可以想象蒙特卡洛树搜索。基本上是建立在基础模型之上或以其为基础的多种类型的搜索算法或推理算法。所以我实际上认为，通过这些所谓的混合系统，可能会发现相当多有趣的东西。

**Lex Fridman** `[00:32:10]`: But not to romanticize Evolution.

> **译**：但不要把进化论浪漫化。

**Demis Hassabis** `[00:32:12]`: Yeah.

> **译**：是的。

**Lex Fridman** `[00:32:12]`: I&#8217;m only human, but you think there&#8217;s some value in whatever that mechanism is? Because we already talked about natural systems. Do you think where there&#8217;s a lot of low-hanging fruit of us understanding, being able to model, being able to simulate Evolution and then using that, whatever we understand about that nature-inspired mechanism, to then do search better and better and better?

> **译**：我只是个凡人，但你认为无论那种机制是什么，它都有一定的价值吗？因为我们已经讨论过自然系统。你认为我们理解、建模、模拟进化，然后利用我们对这种受自然启发机制的理解来把搜索做得越来越好，这其中是否存在很多唾手可得的成果？

**Demis Hassabis** `[00:32:36]`: Yes. So if you think about, again, breaking down the solar systems we&#8217;ve built to their really fundamental core, you&#8217;ve got the model of the underlying dynamics of the system. And then if you want to discover something new, something novel that hasn&#8217;t been seen before, then you need some kind of search process on top to take you to a novel of the search space. And you can do that in a number of ways. Evolutionary computing is one. With AlphaGo, we just use Monte Carlo Tree Search and that&#8217;s what found move 37, the new never seen before strategy in Go. And so that&#8217;s how you can go beyond potentially what is already known. So the model can model everything that you currently know about, all the data that you currently have. But then how do you go beyond that? So that starts to speak about the ideas of creativity.

> **译**：是的。因此，如果你仔细想想，再次将我们构建的太阳系分解到其非常核心的本质，你就会发现该系统底层动力学的模型。然后，如果你想发现一些新的东西、以前从未见过的奇特事物，那么你需要在顶部有一些搜索过程，将你带到搜索空间的新颖之处。你可以通过多种方式做到这一点。进化计算就是其中之一。在围棋中，我们只是使用了蒙特卡洛树搜索，这就是我们发现第 37 手——围棋中前所未有的全新策略的方法。这就是你如何超越潜在已知事物的方法。因此，模型可以模拟你目前所知的一切、你目前拥有的所有数据。但接下来你如何超越它呢？所以这就开始涉及到创造力的概念了。

**** `[00:33:28]`: How can these systems create something new? In fact discover something new? Obviously this is super relevant for scientific discovery or pushing met science and medicine forward, which we want to do with these systems. And you can actually bolt on some fairly simple search systems on top of these models and get you into a new region of space. Of course, you also have to make sure that you&#8217;re not searching that space totally randomly. It would be too big. So you have to have some objective function that you&#8217;re trying to optimize and hill climb towards and that guides that search.

**Lex Fridman** `[00:34:00]`: But there&#8217;s some mechanism of Evolution that are interesting maybe in the space of programs. But then the space of programs an extremely important space, because you can probably generalize to everything. But for example, mutation. So it&#8217;s not just Monte Carlo Tree Search where it&#8217;s like a search. You could every once in a while-

> **译**：但进化机制中有些机制可能在程序空间中很有趣。然而程序空间是一个极其重要的空间，因为你大概可以将其泛化到一切事物。但比如突变。所以这不仅仅是像搜索那样的蒙特卡洛树搜索。你可以每隔一段时间——

**Demis Hassabis** `[00:34:21]`: Combine things.

> **译**：把东西组合起来。

**Lex Fridman** `[00:34:22]`: Combine things?

> **译**：把东西组合起来？

**Demis Hassabis** `[00:34:23]`: Yeah.

> **译**：是的。

**Lex Fridman** `[00:34:23]`: Things, like the components of a thing.

> **译**：东西，比如某个东西的组件。

**Demis Hassabis** `[00:34:26]`: Yes.

> **译**：是的。

**Lex Fridman** `[00:34:26]`: So then what Evolution is really good at is not just the natural selection, it&#8217;s combining things and building increasingly complex hierarchical systems. So that component is super interesting, especially with AlphaEvolve and the space of programs.

> **译**：所以进化真正擅长的不仅仅是自然选择，而是将事物组合起来，并构建日益复杂的层级系统。因此，这个组件超级有趣，特别是结合 AlphaEvolve 和程序空间来看。

**Demis Hassabis** `[00:34:43]`: Yeah, exactly. So you can get a bit of an extra property out of evolutionary systems, which is some new emerging capability may come about, right? Of course like happened with life, interestingly with naive, traditional evolutionary computing methods without LLMs and the modern AI, the problem with them, they were very well studied in the nineties and early two thousands and some promising results, but the problem was they could never work out how to evolve new properties, new emerging properties. You always had a sort of subset of the properties that you put into the system, but maybe if we combine them with these foundation models, perhaps we can overcome that limitation.

> **译**：是的，完全正确。所以你可以从进化系统中获得一点额外的特性，那就是可能会产生某种新的涌现能力，对吧？当然，就像生命发生的那样，有趣的是，在没有大模型和现代人工智能的幼稚、传统的传统进化计算方法中，它们的问题在于，它们在九十年代和二千年代初得到了非常充分的研究，并取得了一些有希望的结果，但问题是它们永远无法弄清楚如何进化出新的属性、新的涌现属性。你总是拥有投入系统中的属性的一个子集，但也许如果我们把它们与这些基础模型结合起来，我们就有可能克服这一局限性。

**** `[00:35:21]`: Obviously naturally evolution clearly did. It did evolve new capabilities. So bacteria to where we are now. So clearly that it must be possible with evolutionary systems to generate new patterns, going back to the first thing we talked about and new capabilities and emerging properties, and maybe we&#8217;re on the cusp of discovering how to do that.

**Lex Fridman** `[00:35:44]`: Yeah, listen, AlphaEvolve is one of the coolest things I&#8217;ve ever seen. I&#8217;ve on my desk at home, most of my time is spent on that computer is just programming. And next to the three screens is a skull of a Tiktaalik, which is one of the early organisms that crawled out of the water onto land. And I just kind of watch that little guy. It&#8217;s like whatever the competition mechanism of Evolution is, it&#8217;s quite incredible.

> **译**：是的，听着，AlphaEvolve 是我见过的最酷的事情之一。我在家里的桌子上，大部分时间都花在那台电脑上进行编程。在三个屏幕旁边，摆着一个 Tiktaalik（ Tiktaalik 鱼石螈 / 提塔利克鱼）的头骨，它是早期从水中爬上陆地的生物之一。我只是静静地看着那个小家伙。这就好像无论进化的竞争机制是什么，它都相当不可思议。

**Demis Hassabis** `[00:36:16]`: Yes.

> **译**：是的。

**Lex Fridman** `[00:36:17]`: It&#8217;s truly, truly incredible. Now whether that&#8217;s exactly the thing we need to do to do our search, but never dismiss the power of nature, what it did here.

> **译**：这真的是，真的是不可思议。现在，这是否正是我们需要用来进行搜索的东西，但永远不要低估自然的力量，以及它在这里所创造的奇迹。

**Demis Hassabis** `[00:36:27]`: And it&#8217;s amazing, which is a relatively simple algorithm, right? Effectively, and it can generate all of this immense complexity emerges obviously running over 4 billion years of time. But you can think about that as again, a search process that ran over the physics substrate of the universe for a long amount of computational time, but then it generated all this incredible rich diversity.

> **译**：而且这太神奇了，它是一个相对简单的算法，对吧？实际上，它可以产生所有这些巨大的复杂性，显然是在经历了 40 亿年的时间运行后涌现出来的。但你也可以把它看作是一个搜索过程，它在宇宙的物理基质上运行了很长一段时间的计算时间，然后它就生成了所有这些令人难以置信的丰富多样性。

## AI research

**Lex Fridman** `[00:36:54]`: So many questions I want to ask you. So one, you do have a dream, one of the natural systems you want to try to model is a cell. That&#8217;s a beautiful dream. I could ask you about that. I also just for that purpose on the AI scientist front just broadly, so there&#8217;s a essay from Daniel Cocotaglio, Scott Alexander and others that online steps along the way to get to ASI and it has a lot of interesting ideas in it, one of which is including a superhuman coder and a superhuman AI researcher. And in that there&#8217;s a term of research taste that&#8217;s really interesting. So in everything you&#8217;ve seen, do you think it&#8217;s possible for AI systems to have research taste to help you in the way that AI co-scientist does, to help steer human brilliant scientists and then potentially by itself to figure out what are the directions where you want to generate truly novel ideas? That seems to be a really important component of how to do great science?

> **译**：Lex Fridman：我想问你的问题太多了。其中一个，你的确有一个梦想，你想尝试建模的自然系统之一就是细胞。这是一个美好的梦想。我可以向你打听这个。另外，就大局而言的AI科学家的宏观角度来说，网上有一篇由丹尼尔·科科塔利奥（Daniel Cocotaglio）、斯科特·亚历山大（Scott Alexander）等人撰写的文章，探讨了通往ASI的各个发展阶段，里面有很多有趣的观点，其中一个概念就是超人编码员（Superhuman Coder）和超人AI研究员。在这其中，有一个叫“研究品味（Research Taste）”的术语非常有意思。所以在你所见的一切中，你认为AI系统有没有可能具备研究品味，来像AI联合科学家那样协助你，以此来指导人类杰出的科学家，然后可能由其自身去找出你想要生成真正新颖创意的方向？这似乎是做好科学研究的一个极其重要的组成部分？

**Demis Hassabis** `[00:38:03]`: Yeah, I think that&#8217;s going to be one of the hardest things to mimic or model is this idea of taste or judgment. I think that&#8217;s what separates the great scientists from the good scientists. All professional scientists are good technically, otherwise they wouldn&#8217;t have made it that far in academia and things like that. But then do you have the taste to sniff out what the right direction is, what the right experiment is, what the right question is? So picking the right question is the hardest part of science and making the right hypothesis. And that&#8217;s what today&#8217;s systems definitely they can&#8217;t do. So I often say it&#8217;s harder to come up with a conjecture, a really good conjecture than it is to solve it. So we may have systems soon that can solve pretty hard conjectures. A maths Olympiad problems, where Alpha Proof last year our system got silver medal in that really hard problems. Maybe eventually we&#8217;ll better solve a Millennium Prize kind of problem. But could a system have come up with a conjecture worthy of study that someone like Terence Tao would&#8217;ve gone? &#8220;You know what, that&#8217;s a really deep question about the nature of maths or the nature of numbers or the nature of physics.&#8221; And that is far harder type of creativity. And we don&#8217;t really know. Today&#8217;s systems clearly can&#8217;t do that. And we&#8217;re not quite sure what that mechanism would be. This kind of leap of imagination like Einstein had when he came up with special relativity and then general relativity with the knowledge he had at the time.

> **译**：Demis Hassabis：是的，我认为这将是最难模仿或建模的事情之一，也就是这种品味或判断力。我认为正是这一点将伟大的科学家与优秀的科学家区分开来。所有专业科学家在技术上都很优秀，否则他们不可能在学术界等地走到那么远。但接下来，你是否有品味去嗅出正确的方向是什么、正确的实验是什么、正确的问题是什么？因此，挑选正确的问题是科学中最困难的部分，并做出正确的假设。而这正是当今的系统绝对做不到的。所以我经常说，提出一个猜想——一个真正优秀的猜想——比解决它更难。因此，我们可能很快就会拥有能够解决相当困难的猜想的系统。比如国际数学奥林匹克竞赛问题，去年我们的系统AlphaProof在那些非常困难的问题上获得了银牌。也许最终我们能够更好地解决千禧年大奖难题一类的问题。但是，系统能否提出一个值得研究的猜想，让陶哲轩（Terence Tao）这样的人会说：“你知道吗，这是一个关于数学本质、数字本质或物理本质的非常深刻的问题？”而这是一种远为更难的创造力。我们其实并不清楚。当今的系统显然做不到这一点。而且我们不太确定这种机制会是什么。这种类似爱因斯坦在提出狭义相对论、然后凭借当时拥有的知识提出广义相对论时所经历的想象力的飞跃。

**Lex Fridman** `[00:39:33]`: For conjecture, you want to come up with a thing that&#8217;s interesting, it&#8217;s amenable to proof?

> **译**：Lex Fridman：对于猜想，你是想得出一个有趣、且适合证明的东西吗？

**Demis Hassabis** `[00:39:41]`: Yes.

> **译**：Demis Hassabis：是的。

**Lex Fridman** `[00:39:42]`: So it&#8217;s easy to come up with a thing that&#8217;s extremely difficult. It&#8217;s easy to come up with a thing that&#8217;s extremely easy, but at that very edge-

> **译**：Lex Fridman：所以得出极其困难的东西很容易，得出极其简单的东西也很容易，但在那个非常边缘的——

**Demis Hassabis** `[00:39:48]`: That sweet spot of basically advancing the science and splitting the hypothesis space into two, ideally. Right? Whether if it&#8217;s true or not true, you&#8217;ve learned something really useful and that&#8217;s hard. And making something that&#8217;s also falsifiable and within the technologies that you currently have available. So it&#8217;s a very creative process, actually. A highly creative process that I think just a kind of naive search on top of a model won&#8217;t be enough for that.

> **译**：Demis Hassabis：也就是基本上能推进科学发展、并理想情况下将假设空间一分为二的那个最佳平衡点。对吧？无论它是真是假，你都学到了一些非常有用且困难的东西。而且还要制造出一种可证伪的、并且在你当前可用技术范围内的东西。所以这其实是一个非常具有创造性的过程。一个高度创造性的过程，我认为仅在模型之上进行某种幼稚的搜索是不够的。

**Lex Fridman** `[00:40:21]`: The idea of splitting the hypothesis space in two is super interesting. So I&#8217;ve heard you say that there&#8217;s basically no failure or failure is extremely valuable if you construct the questions right, if you construct the experiments right, if you design them right, that failure or success are both useful, so perhaps because it splits the hypothesis basically in two, it&#8217;s like a binary search?

> **译**：Lex Fridman：把假设空间一分为二这个想法超级有趣。所以我听你说过，如果你把问题构建正确、把实验构建正确、把它们设计得当，基本上就没有失败，或者说失败极其有价值，失败和成功都同样有用，所以或许因为它是将假设空间一分为二，这就像是一个二分搜索？

**Demis Hassabis** `[00:40:44]`: Yes, that&#8217;s right. So when you do real Blue Sky research, there&#8217;s no such thing as failure really. As long as you are picking experiments and hypotheses that meaningfully split the hypothesis space and you learn something. You can learn something kind of equally valuable from an experiment that doesn&#8217;t work. That should tell you if you&#8217;ve designed the experiment well and your hypotheses are interesting, it should tell you a lot about where to go next. And then you&#8217;re effectively doing a search process and using that information in very helpful ways.

> **译**：Demis Hassabis：是的，没错。所以当你做真正的蓝天科研（基础科研）时，其实根本没有所谓的失败。只要你挑选的实验和假设能够有意义地将假设空间一分为二，并且你能从中有所收获。从一个不成功的实验中，你也可以学到同样有价值的东西。如果你的实验设计得很好、你的假设很有趣，它就应该能告诉你很多关于下一步该去哪里的信息。然后你实际上就在进行一个搜索过程，并以非常有用的大力方式利用这些信息。

## Simulating a biological organism

**Lex Fridman** `[00:41:17]`: So to go to your dream of modeling a cell, what are the big challenges that lay ahead for us to make that happen? We should maybe highlight that in AlphaFold, I mean there&#8217;s just so many leaps. So AlphaFold solved, if it&#8217;s fair to say, protein folding. And there&#8217;s so many incredible things we could talk about there, including the open sourcing, everything you&#8217;ve released AlphaFold 3 is doing protein, RNA, DNA interactions, which is super complicated and fascinating. It&#8217;s amenable to modeling. AlphaGenome predicts how small genetic changes if we think about single mutations, how they link to actual function. So it seems like it&#8217;s creeping along to sophisticated to much more complicated things like a cell. But a cell has a lot of really complicated components.

> **译**：Lex Fridman：那么，为了实现你对细胞进行建模的梦想，摆在我们面前的重大挑战有哪些？我们或许应该强调一下，在AlphaFold中——我的意思是，这里有太多的跨越。所以AlphaFold解决了（如果这么说算公正的话）蛋白质折叠问题。我们在那里可以讨论无数不可思议的事情，包括开源、你发布的所用成果，AlphaFold 3正在处理蛋白质、RNA、DNA的相互作用，这超级复杂且引人入胜。它是可以进行建模的。AlphaGenome预测了小的基因变化——如果我们考虑单点突变——如何与实际功能相联系。所以它似乎正在向高度复杂的、类似细胞的更复杂事物缓慢推进。但细胞有很多非常复杂的组件。

**Demis Hassabis** `[00:42:11]`: So what I&#8217;ve tried to do throughout my career is I have these really grand dreams and then I try to, as you&#8217;ve noticed, but I try to break them down. It&#8217;s easy to have a kind of crazily ambitious dream, but the trick is how do you break it down into manageable, achievable, interim steps that are meaningful and useful in their own right? And so Virtual Cell, which is what I call the project of modeling a cell, I&#8217;ve had this idea of wanting to do that for maybe more like 25 years.

> **译**：Demis Hassabis：所以我整个职业生涯一直在尝试做的是，我有这些非常宏大的梦想，然后我试着——正如你所注意到的——但我会试着把它们拆解开来。拥有一个疯狂雄心勃勃的梦想很容易，但秘诀在于你如何将其拆解为可管理、可实现、具有自身重要性和实用性的阶段性中间步骤？因此，“虚拟细胞（Virtual Cell）”——也就是我将建模细胞这个项目称之为的名字——我想要做这件事的想法可能已经有25年之久了。

**** `[00:42:41]`: And I used to talk with Paul Nurse, who is a bit of a mentor of mine in biology. He runs the founded the Crick Institute and won the Nobel Prize in 2001. We&#8217;ve been talking about it since the nineties, and I used to come back to it every five years. It&#8217;s like, what would you need to model the full internals of a cell so that you could do experiments on the virtual cell and what those experiment in silico and those predictions would be useful for you to save you a lot of time in the wet lab. That would be the dream.

**** `[00:43:13]`: Maybe you could a hundred x speed up experiments by doing most of it in silico the search in silico, and then you do the validation step in the wet lab. That&#8217;s the dream. But maybe now, finally, so I was trying to build these components, AlphaFold being one, that would allow you eventually to model the full interaction, a full simulation of a cell, and I&#8217;d probably start with a yeast cell. And partly that&#8217;s what Paul Nurse studied because the yeast cell is like a full organism, that&#8217;s a single cell. So it&#8217;s the kind of simplest single cell organism. And so it&#8217;s not just a cell, it&#8217;s a full organism.

**** `[00:43:49]`: And yeast is very well understood. And so that would be a good candidate for a kind of full simulated model. Now AlphaFold is the solution to the kind of static picture of what does a 3D structure protein look like? A static picture of it. But we know that biology, all the interesting things happen with the dynamics, the interactions, and that&#8217;s what AlphaFold 3 is, the first step towards is modeling those interactions. So first of all, pair wise proteins with proteins, proteins with RNA and DNA. But then the next step after that would be modeling maybe a whole pathway, maybe like the tour pathway that&#8217;s involved in cancer or something like this. And then eventually you might be able to model a whole cell.

**Lex Fridman** `[00:44:31]`: Also, there&#8217;s another complexity here that stuff in a cell happens at different time scales. Is that tricky? Protein folding is super fast. I don&#8217;t know all the biological mechanisms, but some of them take a long time. And so the levels of interaction has a different temporal scale that you have to be able to model.

> **译**：Lex Fridman：此外，这里还存在另一个复杂性，即细胞内部发生的事情发生在不同的时间尺度上。这很棘手吗？蛋白质折叠超快。我不知道所有的生物学机制，但其中一些需要很长时间。因此，相互作用的级别具有你必须能够建模的不同时间尺度。

**Demis Hassabis** `[00:44:54]`: So that would be hard. So you&#8217;d probably need several simulated systems that can interact at these different temporal dynamics, or at least maybe it&#8217;s like a hierarchical system so you can jump up or down the different temporal stages.

> **译**：Demis Hassabis：所以这会很困难。因此，你可能需要几个能够在这些不同时间动态下进行交互的模拟系统，或者至少它可能像是一个分层系统，这样你就可以在不同的时间阶段上下跳跃。

**Lex Fridman** `[00:45:07]`: So can you avoid&#8230; One of the challenges here is not avoid simulating, for example, the quantum mechanical aspects of any of this, right? You want to not over model. You can skip ahead to just model the really high level things that get you a really good estimate of what&#8217;s going to happen.

> **译**：Lex Fridman：那么你可以避免……这里的挑战之一是，不要去模拟这里任何东西的量子力学方面，对吧？你希望不要过度建模。你可以直接跳过，只对那些能让你对将要发生的事情有很好估计的高层事物进行建模。

**Demis Hassabis** `[00:45:27]`: Yes. So you got to make a decision when you&#8217;re modeling any natural system, what is the cutoff level of the granularity that you&#8217;re going to model it to? And then it captures the dynamics that you&#8217;re interested in. So probably for a cell I would hope that would be the protein level, and that one wouldn&#8217;t have to go down to the atomic level. So of course that&#8217;s where AlphaFold stock kicks in. So that would be kind of the basis, and then you&#8217;d build these higher level simulations that take those as building blocks and then you get the emergent behavior.

> **译**：Demis Hassabis：是的。所以在对任何自然系统进行建模时，你必须做一个决定：你要将其建模到什么程度的粒度截止水平？然后它才能捕捉到你感兴趣的动态。所以对于细胞来说，我希望这大概是在蛋白质水平，而不必深入到原子水平。当然，这就是AlphaFold发挥作用的地方。所以这将作为一种基础，然后你基于这些构建块来构建这些更高水平的模拟，接着你就会获得涌现行为。

## Origin of life

**Lex Fridman** `[00:46:00]`: I apologize for the pothead questions ahead of time, but do you think we&#8217;ll be able to simulate a model, the origin of life? So being able to simulate the first from non-living organisms, the birth of a living organism?

> **译**：Lex Fridman：提前道一声这些问题可能听起来有点像瘾君子般的胡思乱想，但你觉得我们未来能模拟出生命的起源吗？也就是模拟出非生命体如何孕育出第一个活的有机体？

**Demis Hassabis** `[00:46:19]`: I think that&#8217;s one of course one of the deepest and most fascinating questions. I love that area of biology. There&#8217;s people, there&#8217;s a great book by Nick Lane, one of the top experts in this area called The Ten Great Inventions of Evolution. I think it&#8217;s fantastic. And it also speaks to what the great filters might be, prior or are they ahead of us? I think they&#8217;re most likely in the past, if you read that book of how unlikely to go have any life at all. And then single cell to multi-cell seems an unbelievably big jump that took a billion years, I think on earth to do, right? So it shows you how hard it was.

> **译**：Demis Hassabis：我觉得这当然是深奥且最迷人的问题之一。我非常喜欢生物学这个领域。有一个写得极好的领域顶尖专家尼克·莱恩（Nick Lane）写的书叫《进化的十项伟大发明》，我觉得棒极了。这也让人思考所谓的“伟大过滤器”究竟在过去还是在未来？如果你读了那本书，就会发现生命完全诞生是多么不可思议的小概率事件。而从单细胞到多细胞更是跨越了难以想象的巨大鸿沟，地球上大概花了一亿年才做到这一点，对吧？所以这说明了它的难度有多大。

**Lex Fridman** `[00:46:55]`: Right? Bacteria were super happy for a very long time.

> **译**：Lex Fridman：对吧？细菌在很长一段时间里过得非常开心。

**Demis Hassabis** `[00:46:56]`: For a very long time before they captured mitochondria somehow, right? I don&#8217;t see why not, why AI couldn&#8217;t help with that. Some kind of simulation. Again, it&#8217;s a bit of a search process through a combinatorial space. Here&#8217;s all the chemical soup that you start with, the primordial soup, that maybe was on earth near these hot vents. Here&#8217;s some initial conditions. Can you generate something that looks like a cell? So perhaps that would be a next stage after the virtual cell project is well, how could something like that emerge from the chemical soup?

> **译**：Demis Hassabis：在它们不知怎么捕获线粒体之前的很长一段时间里，对吧？我不明白为什么不呢，为什么AI不能在这方面提供帮助。某种形式的模拟。再次强调，这其实有点像在组合空间中进行搜索。这里有你一开始使用的所有化学汤，即原始汤，也许它就存在于地球上靠近热液喷口的地方。这里有一些初始条件。你能生成一个看起来像细胞的东西吗？所以这或许可以作为“虚拟细胞”项目之后的下一个阶段，即某种类似的东西是如何从化学汤中涌现出来的？

**Lex Fridman** `[00:47:31]`: Well, I would love it if there was a Move 37 for the origin of life. I think that&#8217;s one of the great mysteries. I think ultimately what we&#8217;ll figure out is their continuum. There&#8217;s no such thing as a line between non-living and living. But if we can make that rigorous.

> **译**：Lex Fridman：嗯，如果能有一个针对生命起源的“第37手”（Move 37），我会非常高兴。我认为这是伟大的谜团之一。我觉得最终我们会弄明白它们是一个连续体。非生命和生命之间根本没有一条清晰的界限。但如果我们能把它变得严谨……

**Demis Hassabis** `[00:47:44]`: Yes.

> **译**：Demis Hassabis：是的。

**Lex Fridman** `[00:47:45]`: That the very thing from the Big Bang to today has been the same process. If you can break down that wall that we&#8217;ve constructed in our minds of the actual origin from non-living to living, and it&#8217;s not a line that it&#8217;s a continuum that connects physics and chemistry and biology. There&#8217;s no line.

> **译**：Lex Fridman：从宇宙大爆炸到今天，整个过程其实都是同一个。如果你能打破我们在心中建立的那道墙——即从非生命到生命的实际起源的那道墙——就会发现它并不是一条线，而是一个连接物理学、化学和生物学的连续体。根本没有界限。

**Demis Hassabis** `[00:48:03]`: I mean, this is my whole reason why I worked on AI and AGI my whole life, because I think it can be the ultimate tool to help us answer these kinds of questions. And I don&#8217;t really understand why the average person doesn&#8217;t worry about this stuff more. How can we not have a good definition of life and not living a non-living and the nature of time and let alone consciousness and gravity and all these things and quantum mechanics weirdness? It&#8217;s just to me, I&#8217;ve always had this sort of screaming at me in my face and it&#8217;s getting louder. It&#8217;s like, what is going on here? And I mean that in the deeper sense, the nature of reality, which has to be the ultimate question that would answer all of these things. It&#8217;s sort of crazy if you think about it. We can stare at each other and all these living things all the time. We can inspect it microscopes and take it apart almost down to the atomic level. And yet we still can&#8217;t answer that clearly in a simple way. That question of how do you define living? It&#8217;s kind of amazing.

> **译**：Demis Hassabis：我的意思是，这正是我一生致力于AI和AGI研究的全部原因，因为我认为它可以成为帮助我们解答这类终极问题的终极工具。而且我真的不明白为什么普通人不会更多地担心这些事情。我们怎么能连生命与非生命、时间的本质都没有一个好的定义，更不用说意识、引力和所有这些量子力学的诡异之处了？对我来说，这些问题一直像是在我脸上尖叫，而且声音越来越大。就像是：这到底是怎么回事？我是从更深的意义上来说的，即现实的本质，这必然是能够回答所有这些问题的终极问题。如果你仔细想想，这简直有点疯狂。我们可以无时无刻地凝视彼此以及所有这些生命。我们可以用显微镜观察它，把它拆解到几乎可以说是原子的级别。然而我们仍然无法以一种简单明了的方式回答这个问题：你如何定义生命？这真是太神奇了。

**Lex Fridman** `[00:49:05]`: Yeah, living, you can kind of talk your way out of thinking about. But consciousness, we have this very obviously subjective, conscious experience like we&#8217;re at the center of our own world and feels like something. And then how are you not screaming at the mystery of it all? I mean, but really humans have been contending with the mystery of the world around them for a long, long&#8230; There&#8217;s a lot of mysteries like what&#8217;s up with the sun and the rain? What&#8217;s that about? And then last year we had a lot of rain, and this year we don&#8217;t have rain. What did we do wrong? Humans have been asking that question for a long time.

> **译**：Lex Fridman：是的，对于生命，你还可以通过各种辩解来不去思考它。但对于意识，我们拥有这种极其明显的、主观的意识体验，就像我们处于自己世界的中心，并且真切地感受到某种存在。面对这一切的神秘，你怎么能不发出尖叫呢？我的意思是，人类确实已经在很长很长的时间里与身边的神秘感做斗争了……有很多谜团，比如太阳和雨是怎么回事？那到底是什么？去年下了很多雨，今年却没有雨。我们做错了什么？人类很长时间以来一直在问这个问题。

**Demis Hassabis** `[00:49:46]`: Exactly. So I guess we&#8217;ve developed a lot of mechanisms to cope with these deep mysteries that we can&#8217;t fully, we can see, but we can&#8217;t fully understand and we have to just get on with daily life. And we keep ourselves busy in a way. In a way, did we keep ourselves distracted?

> **译**：Demis Hassabis：没错。所以我想我们已经发展出很多机制来应对这些深奥的谜团，它们虽然历历在目，但我们无法完全理解，只能继续过好日常生活。某种程度上，我们让自己保持忙碌。某种程度上，我们是在让自己分心吗？

**Lex Fridman** `[00:50:01]`: I mean, weather is one of the most important questions of human history. We still, that&#8217;s the go-to small talk direction of the weather.

> **译**：Lex Fridman：我的意思是，天气是人类历史上最重要的问题之一。我们至今仍然以天气作为闲聊的首选切入点。

**Demis Hassabis** `[00:50:09]`: Yes. Especially in England.

> **译**：Demis Hassabis：是的。尤其是在英国。

**Lex Fridman** `[00:50:11]`: And then which is famously is an extremely difficult system to model. And even that system, Google DeepMind has made progress on.

> **译**：Lex Fridman：而且众所周知，这是一个极难建模的系统。就连这个系统，Google DeepMind也已经取得了进展。

**Demis Hassabis** `[00:50:22]`: Yes, we&#8217;ve created the best weather prediction systems in the world and they&#8217;re better than traditional fluid dynamics sort of systems that usually calculated on massive supercomputers takes days to calculate it. And we&#8217;ve managed to model a lot of the weather dynamics with neural network systems, with our WeatherNet system. And again, it&#8217;s interesting that those kinds of dynamics can be modeled even though very complicated, almost bordering on chaotic systems in some cases.

> **译**：Demis Hassabis：是的，我们已经创建了世界上最好的天气预测系统，它们比传统的流体动力学系统要好得多。传统系统通常需要在海量超级计算机上计算好几天。而我们通过神经网络系统、通过我们的WeatherNet系统，成功模拟了许多天气动力学。再次强调，有趣的是，即使是非常复杂、在某些情况下甚至近乎混沌的系统，这类动力学也是可以被建模的。

**** `[00:50:50]`: A lot of the interesting aspects of that can be modeled by these neural network systems, including very recently we had cyclone prediction of where paths of hurricanes might go. Of course, super useful, super important for the world and it&#8217;s super important to do that very timely and very quickly and as well as accurately. And I think it&#8217;s very promising direction again, of simulating so that you can run forward predictions and simulations of very complicated real world systems.

**Lex Fridman** `[00:51:18]`: I should mention that I&#8217;ve gotten a chance in Texas to meet a community of folks called the Storm Chasers. And what&#8217;s really incredible about them, I need to talk to them more, is they&#8217;re extremely tech-savvy because what they have to do is they have to use models to predict where the storm is. So it&#8217;s this beautiful mix of crazy enough to go into the eye of the storm and in order to protect your life and predict where the extreme events are going to be, they have to have increasingly sophisticated models of weather.

> **译**：Lex Fridman：我应该提一下，我在德克萨斯州有机会遇到一个被称为“风暴追逐者”（Storm Chasers）的群体。关于他们，真正令人难以置信的是——我需要跟他们多聊聊——他们极其精通技术，因为他们必须使用模型来预测风暴的位置。所以这是极其疯狂（敢于冲进风暴眼里）与科学前沿的完美结合，为了保护生命并预测极端事件将会在哪里发生，他们必须拥有日益复杂的风暴模型。

**Demis Hassabis** `[00:51:50]`: Yeah.

> **译**：Demis Hassabis：是的。

**Lex Fridman** `[00:51:50]`: It is a beautiful balance of being in it as living organisms and the cutting edge of science. They actually might be using DeepMind systems.

> **译**：Lex Fridman：这真是身处于其中的活生生有机体与科学最前沿的绝佳平衡。他们实际上可能正在使用DeepMind的系统。

**Demis Hassabis** `[00:52:01]`: Yeah. But hopefully they are. And I&#8217;d love to join them in one of those checks. They look amazing. Right. That&#8217;s great to actually experience it one time.

> **译**：Demis Hassabis：对。但愿如此。我很乐意加入他们去进行一次这样的追逐。他们看起来太棒了。对，能够亲身体验一次真的很棒。

## Path to AGI

**Lex Fridman** `[00:52:07]`: Exactly. And then also to experience the correct prediction where something will come and how it&#8217;s going to evolve. It&#8217;s incredible. You&#8217;ve estimated that we&#8217;ll have AGI by 2030, so there&#8217;s interesting questions around that. How will we actually know that we got there and what may be the move quote, &#8220;Move 37&#8221; of AGI.

> **译**：Lex Fridman：没错。并且还能去体验准确预测某物何时到来以及它将如何演变的历程，这太不可思议了。你曾估计我们将在2030年左右实现AGI，所以围绕这一点有一些有趣的问题。我们究竟将如何知道我们已经抵达了那个目标，而AGI的“第37手”（Move 37）又可能会是什么？

**Demis Hassabis** `[00:52:33]`: My estimate is sort of 50% chance by in the next five years, so by 2030 let&#8217;s say. So I think there&#8217;s a good chance that that could happen. Part of it is what is your definition of AGI? Of course people arguing about that now and mind&#8217;s quite a high bar and always has been of can we match the cognitive functions that the brain has? So we know our brains are pretty much general Turing machines approximate, and of course we created incredible modern civilization with our minds. So that also speaks to how general the brain is.

> **译**：Demis Hassabis：我的估计是，在未来五年内（也就是到2030年左右）有大约50%的几率实现。所以我认为这种可能性相当高。部分原因在于你对AGI的定义是什么？当然，人们现在还在对此争论不休，而我的标准相当高，一直以来都是：我们能否匹配大脑所具备的认知功能？我们知道人类的大脑几乎就是通用的图灵机近似，而且我们的确用自己的头脑创造了不可思议的现代文明。这也说明了人类大脑的通用性有多强。

**** `[00:53:06]`: And for us to know we have a true AGI, we would have to make sure that it has all those capabilities. It isn&#8217;t kind of a jagged intelligence where some things, it&#8217;s really good at, like today&#8217;s systems, but other things it&#8217;s really flawed at. And that&#8217;s what we currently have with today&#8217;s systems. They&#8217;re not consistent. So you&#8217;d want that consistency of intelligence across the board.

**** `[00:53:28]`: And then we have some missing, I think, capabilities like the true invention capabilities and creativity that we were talking about earlier. So you&#8217;d want to see those. How you test that? I think you just test it. One way to do it would be kind of brute force test of tens of thousands of cognitive tasks that we know that humans can do. And maybe also make the system available to a few hundred of the world&#8217;s top experts, the Terence Taos of each subject area and give them a month or two and see if they can find an obvious flaw in the system. And if they can&#8217;t, then I think you can be pretty confident we have a fully general system.

**Lex Fridman** `[00:54:11]`: Maybe to push back a little bit, it seems like humans are really incredible as the intelligence improves across all domains to take it for granted, like you mentioned, Terence Tao, these brilliant experts. They might quickly in a span of weeks, take for granted all the incredible things it can do and then focus in on, well, aha, right there. I consider myself, first of all, human. I identify as human. Some people listen to me talk and they&#8217;re like, &#8220;That guy is not good at talking the stuttering.&#8221; So even humans have obvious across domains limits, even just outside of calc, mathematics and physics and so on. I wonder if it will take something like a Move 37, so on the positive side versus a barrage of 10,000 cognitive tasks where it&#8217;ll be one or two where it&#8217;s like, holy shit, this is special.

> **译**：Lex Fridman：可能稍微反驳一下，随着各领域智能水平的提升，人们很容易对此习以为常，就像你刚才提到的陶哲轩这样的顶尖专家。他们可能在短短几周内，就把系统能做到的所有不可思议的事情视为理所当然，然后把焦点集中在：“哈，看这里（还是有漏洞的）。”首先，我自认为是一个人类，我认同自己是人类。有些人听我说话会觉得：“这家伙说话不行，口吃。”所以即使是人类，在各个领域也有明显的局限性，不仅限于微积分、数学和物理学等等。我在想，这是否需要像“第37手”（Move 37）那样的标志性事件——从积极的角度来看，相比于狂轰滥炸般的1万个认知任务，只需要其中一两个任务让人惊呼：“卧槽，这太特别了。”

**Demis Hassabis** `[00:55:14]`: So I think that. Exactly. So I think there&#8217;s the sort of blanket testing to just make sure you&#8217;ve got the consistency. But I think there are the sort of lighthouse moments like the Move 37 that I would be looking for. So one would be inventing a new conjecture or a new hypothesis about physics like Einstein did.

> **译**：Demis Hassabis：我认为正是如此。所以我觉得，一方面需要进行全面的测试以确保其一致性；但另一方面，我所期待的是那种类似“第37手”的灯塔时刻。其中之一，比如像爱因斯坦那样，发明一个新的猜想或提出一个新的物理学假说。

**** `[00:55:33]`: So maybe you could even run the back test of that very rigorously, have a cut-off of 1900 and then give the system everything that was written up to 1900 and then see if it could come up with special relativity and general relativity, right? Like Einstein did. That would be an interesting test. Another one would be can it invent a game like Go? Go not just come up with Move 37, a new strategy, but can it invent a game that&#8217;s as deep as aesthetically beautiful, as elegant as Go? And those are the sorts of things I would be looking out for. And probably a system being able to do several of those things for it to be very general, not just one domain. And so I think that would be the signs at least that I would be looking for, that we&#8217;ve got a system that&#8217;s AGI level and then maybe to fill that out, you would also check their consistency, make sure there&#8217;s no holes in that system either.

**Lex Fridman** `[00:56:27]`: Yeah, something like a new conjecture or scientific discovery. That would be a cool feeling.

> **译**：Lex Fridman：对，类似于一个新的猜想或科学发现。那感觉一定很酷。

**Demis Hassabis** `[00:56:32]`: Yeah, that would be amazing. So it&#8217;s not just helping us do that, but actually coming up with something brand new.

> **译**：Demis Hassabis：对，那将是了不起的。所以这不仅是辅助我们做到这一点，而是真正提出全新的东西。

**Lex Fridman** `[00:56:38]`: And you would be in the room for that.

> **译**：Lex Fridman：而且你将会亲历那个时刻。

**Demis Hassabis** `[00:56:40]`: Absolutely.

> **译**：Demis Hassabis：绝对的。

**Lex Fridman** `[00:56:40]`: It would be probably two or three months before announcing it. And you would just be sitting there trying not to Tweet.

> **译**：Lex Fridman：那可能在宣布之前会有两三个月的真空期，而你只能坐在那里极力忍住不发推特。

**Demis Hassabis** `[00:56:49]`: Something like that. Exactly. It&#8217;s like what is this amazing new physics idea? And then we would probably check it with world experts in that domain and validate it and go through its workings. And I guess it would be explaining its workings too. Yeah. It would be an amazing moment.

> **译**：Demis Hassabis：差不多就是这样。没错，大家会想：“这个惊人的全新物理学想法到底是什么？”然后我们可能会找该领域的全球专家来核实、验证它，并梳理它的运作原理。我想它也会解释自身的运作原理。是的，那将是一个令人惊叹的时刻。

**Lex Fridman** `[00:57:07]`: Do you worry that we as humans, even expert humans, like you might miss it? Might miss-

> **译**：Lex Fridman：你会不会担心我们作为人类，甚至是专家级的人类，比如你，可能会错过它？可能会错过——

**Demis Hassabis** `[00:57:12]`: Well, it may be pretty complicated. So it could be, the analogy I give there is I don&#8217;t think it will be totally mysterious to the best human scientists, but it may be a bit like, for example in chess, if I was to talk to Garry Kasparov for Magnus Carlsen and play a game with them and they make a brilliant move, I might not be able to come up with that move. But they could explain why afterwards that move made sense. And we would be to understand it to some degree, not to the level they do, but if they were good at explaining, which is actually part of intelligence too, is being able to explain in a simple way that what you&#8217;re thinking about, I think that that will be very possible for the best human scientists.

> **译**：Demis Hassabis：嗯，它可能会相当复杂。所以，我打的比方是，我不认为它对顶尖人类科学家来说会完全是个谜，但它可能有点像国际象棋——如果我和加里·卡斯帕罗夫或马格努斯·卡尔森交流并和他们下一盘棋，他们走了一步绝妙的棋，我可能自己想不出这一步。但事后他们可以解释为什么那一笔在当时是合理的。我们能在某种程度上理解它，或许达不到他们的水平，但如果他们擅长解释——这其实也是智能的一部分，能够用简单的方式解释你正在思考的事情——我认为对于顶尖人类科学家来说，这是完全可能的。

**Lex Fridman** `[00:57:52]`: But I wonder, maybe you can educate me on the side of Go, I wonder if there&#8217;s moves from Magnus or Garry where they at first will dismiss it as a bad move?

> **译**：Lex Fridman：但我在想，也许你可以在围棋或国际象棋方面给我科普一下，我在想马格努斯或加里有没有下出过这样的棋：一开始别人会认为这是一步烂棋？

**Demis Hassabis** `[00:58:02]`: Yeah, sure, it could be. But then afterwards they&#8217;ll figure out with their intuition why this works. And then empirically, the nice thing about games is, one of the great things about games is it&#8217;s a sort of scientific test. Do you win the game or not win? And then that tells you, okay, that move in the end was good, that strategy was good. And then you can go back and analyze that and explain even to yourself a little bit more why. Explore around it, and that&#8217;s how chess analysis and things like that works. So perhaps that&#8217;s why my brain works like that because I&#8217;ve been doing that since I was four and it&#8217;s sort of hardcore training in that way.

> **译**：Demis Hassabis：对，当然，确实会有。但事后他们会通过直观感受弄明白为什么这步棋行之有效。而且，从经验来看，游戏的一个伟大之处就在于它是一种科学检验：你赢了比赛还是没赢？这就会告诉你，好吧，那步棋最终是好的，那个策略是好的。然后你就可以回过头来分析，甚至向自己更多地解释为什么好，围绕它进行探索。国际象棋的分析就是这样运作的。所以也许我的大脑就是这样运作的，因为我从四岁起就开始做这件事了，这可以说是那种硬核训练带来的结果。

**Lex Fridman** `[00:58:39]`: But even now when I generate code, there is this kind of nuanced, fascinating contention that&#8217;s happening where I might at first identify as a set of generated code is incorrect in some interesting nuanced ways. But then I always have to ask the question, is there a deeper insight here that I&#8217;m the one who&#8217;s incorrect? And that&#8217;s going to, as the systems get more and more intelligent, you&#8217;re going to have to contend with that. It&#8217;s like, is this a bug or a feature, what you just came up with?

> **译**：Lex Fridman：但即使是现在，当我生成代码时，也会出现一种微妙而迷人的张力：我可能最初会认定某段生成的代码在某些有趣的细节上是不正确的。但我总是不得不提出一个问题：这里面会不会有更深层的见解，其实是我自己搞错了？随着系统的智能越来越高，你将不得不应对这种局面。这就好比：你刚搞出来的这玩意儿，究竟是一个Bug还是一个特性？

**Demis Hassabis** `[00:59:14]`: Yeah. And they&#8217;re going to be pretty complicated to do, but of course it will be, you can imagine also AI systems that are producing that code or whatever that is, and then human programmers looking at it, but also not unaided with the help of AI tools as well. So it&#8217;s going to be kind of an interesting, maybe different AI tools to the ones the monitoring tools are the ones that generated it.

> **译**：Demis Hassabis：是的。而且要做到这一点会相当复杂，但当然你可以想象，也会有AI系统来生成这些代码或其他内容，然后由人类程序员来进行审查，但人类也不是孤立无援的，同样会借助各种AI工具。所以这将是一个非常有趣的过程，也许监控工具会与生成代码的工具大不相同。

**Lex Fridman** `[00:59:36]`: So if we look at that AGI system, sorry to bring it back up, but AlphaEvolve, it&#8217;s super cool. So AlphaEvolve enables on the programming side, something like recursive self-improvement potentially. If you can imagine what that AGI system, maybe not the first version, but a few versions beyond that, what does that actually look like? Do you think it&#8217;ll be simple? Do you think it&#8217;ll be something like a self-improving-

> **译**：Lex Fridman：因此，如果我们审视那个AGI系统——抱歉再次提起它——比如AlphaEvolve，它真的很酷。AlphaEvolve在编程方面展现了类似于递归自我改进的潜力。如果你能想象那个AGI系统，或许不是第一版，而是之后的几个版本，它实际上会是什么样子？你认为它会很简单吗？你认为它会是类似于自我改进的……

**Lex Fridman** `[01:00:00]`: Like, do you think it&#8217;ll be simple? Do you think it&#8217;ll be something like a self-improving program and a simple one?

> **译**：Lex Fridman：比如说，你认为它会很简单吗？你认为它会是某种自我改进的程序，而且是一个简单的程序吗？

**Demis Hassabis** `[01:00:06]`: I mean potentially that&#8217;s possible. I would say I&#8217;m not sure it&#8217;s even desirable because that&#8217;s a kind of hard takeoff scenario. But these current systems like Alpha Evolve, they have human in the loop deciding on various things, there&#8217;re separate hybrid systems that interact.

> **译**：Demis Hassabis：我的意思是，这潜在地是有可能的。不过我要说的是，我不确定这是否甚至可取，因为那属于一种硬起飞（hard takeoff）的场景。但目前的这些系统，比如AlphaEvolve，它们有引入人类在环来对各种事情做出决策，它们是相互交互的独立混合系统。

**** `[01:00:22]`: One could imagine eventually doing that end to end. I don&#8217;t see why that wouldn&#8217;t be possible, but right now I think the systems are not good enough to do that in terms of coming up with the architecture of the code. And again, it&#8217;s a little bit reconnected to this idea of coming up with a new conjectural hypothesis, how they&#8217;re good if you give them very specific instructions about what you&#8217;re trying to do, but if you give them a very vague high level instruction, that wouldn&#8217;t work currently. And I think that&#8217;s related to this idea of invent a game as good as Go, right?

**** `[01:00:55]`: Imagine that was the prompt. That&#8217;s pretty. And so the current systems wouldn&#8217;t know I think what to do with that, how to narrow that down to something tractable. And I think there&#8217;s similar, look, just make a better version of yourself. That&#8217;s too unconstrained. But we&#8217;ve done it. And as you know with AlphaVol, like things like faster matrix multiplication, so when you hone it down to very specific thing you want, it&#8217;s very good at incrementally improving that.

**** `[01:01:21]`: But at the moment these are more incremental improvements, sort of small iterations. Whereas if you wanted a big leap in understanding, you&#8217;d need a much larger advance.

**Lex Fridman** `[01:01:34]`: Yeah. But it could also be sort of the pushback against hard takeoff scenario. It could be just a sequence of incremental improvements, like matrix multiplication. It has to sit there for days thinking how to incrementally improve a thing and it does solve recursively. And as you do more and more improvement, it&#8217;ll slow down.

> **译**：Lex Fridman：是的。但它也可能成为对硬起飞场景的一种制衡。它可能只是一系列渐进式的改进，就像矩阵乘法那样。它必须坐在那里花上好几天思考如何渐进式地改进某样东西，并且它确实以递归的方式解决了问题。随着你进行越来越多的改进，它的进展速度会慢下来。

**** `[01:01:55]`: So there be, the path to AGI won&#8217;t be like a gradual improvement over time.

**Demis Hassabis** `[01:02:03]`: Yes. If it was just incremental improvements, that&#8217;s how it would look. So the question is, could it come up with a new leap like the Transformers architecture? Could it have done that back in 2017 when we did it and Brain did it? And it&#8217;s not clear that these systems, something our AlphaVol wouldn&#8217;t be able to do, make such a big leap. So for sure these systems are good. We have systems I think that can do incremental hill climbing, and that&#8217;s a kind of bigger question about is that all that&#8217;s needed from here, or do we actually need one or two more big breakthroughs.

> **译**：Demis Hassabis：是的。如果只是渐进式改进，那看起来就会是这样。所以问题在于，它能否带来像Transformer架构那样的大跨越？回到2017年我们和Google Brain做出Transformer的时候，它能做到这一点吗？目前还不清楚这些系统——比如我们的AlphaEvolve——是否能够实现如此巨大的跨越。当然，这些系统很优秀。我认为我们拥有能够进行渐进式爬山（hill climbing）的系统，而这是一个更大的问题：从这里出发，这已经是所需的一切了，还是我们实际上还需要一两个重大突破？

**Lex Fridman** `[01:02:34]`: And can the same kind of systems provide the breakthroughs also? So make it a bunch of S-curves like incremental improvement, but also every once in a while, leaps.

> **译**：Lex Fridman：而且同样的系统也能带来突破吗？也就是说，既有一系列类似渐进式改进的S曲线，但同时每隔一段时间也会有飞跃。

**Demis Hassabis** `[01:02:44]`: Yeah, I don&#8217;t think anyone has systems that can have shown, unequivocally those big leaps that we have a lot of systems that do the hill climbing of the S-curve that you&#8217;re currently on.

> **译**：Demis Hassabis：是的，我认为没有人拥有能够无可辩驳地展示那种巨大飞跃的系统，我们拥有的是大量能够在当前所处的S曲线上进行爬山的系统。

**Lex Fridman** `[01:02:55]`: And that would be the move 37 is a leap.

> **译**：Lex Fridman：而那也就是所谓的“第37手”——一个飞跃。

**Demis Hassabis** `[01:02:59]`: Yeah, I think it would be a leap, something like that.

> **译**：Demis Hassabis：对，我认为那会是一个飞跃，类似于那种性质的东西。

## Scaling laws

<figure>
  <img src="assets/studio-1.jpg" alt="Lex Fridman Podcast #475 · 访谈中段现场画面（Demis Hassabis / Lex Fridman）">
  <figcaption>现场实景：<strong>Lex Fridman Podcast #475 · 访谈中段现场画面（Demis Hassabis / Lex Fridman）</strong></figcaption>
</figure>

**Lex Fridman** `[01:03:01]`: Do you think the scaling laws are holding strong on the pre-training/post-training test time compute? Do you on the flip side of that, anticipate AI progress hitting a wall?

> **译**：Lex Fridman：你觉得在预训练、后训练和测试时计算方面，扩展定律（Scaling Laws）依然保持强劲吗？反过来看，你预计人工智能的发展会撞墙吗？

**Demis Hassabis** `[01:03:13]`: We certainly feel there&#8217;s a lot more room just in the scaling. So actually all steps pre-training, post-training, and inference time. So there&#8217;s sort of three scalings that are happening concurrently. And again there, it&#8217;s about how innovative you can be and we pride ourselves on having the broadest and deepest research bench. We have amazing, incredible researchers and people like Noam Shazir who came up with Transformers and Dave Silver who led the AlphaGo project and so on.

> **译**：Demis Hassabis：我们确实觉得单凭扩展还有很大的空间。实际上，预训练、后训练和推理这三个阶段都在同时进行扩展。这里关键在于你的创新能力，而我们一直以拥有最广阔、最深厚的研究团队而自豪。我们拥有非常杰出、不可思议的研究人员，比如提出了 Transformer 的诺姆·沙齐尔（Noam Shazeer）、领导了 AlphaGo 项目的大卫·西尔弗（David Silver）等等。

**** `[01:03:47]`: And that research base means that if some new breakthrough is required, like an AlphaGo or Transformers, I would back us to be the place that does that. So I&#8217;m actually quite like it when the terrain gets harder, right? Because then it veers more from just engineering to true research, and research plus engineering, and that&#8217;s our sweet spot and I think that&#8217;s harder. It&#8217;s harder to invent things than to fast follow.

**** `[01:04:17]`: And so we don&#8217;t know, I would say it&#8217;s kind of 50/50 whether new things are needed or whether the scaling the existing stuff is going to be enough. And so, in true kind of empirical fashion, we are pushing both of those as hard as possible. The new blue sky, ideas and maybe about half our resources are on that. And then scaling to the max, the current capabilities. And we&#8217;re still seeing some fantastic progress on each different version of Gemini.

**Lex Fridman** `[01:04:48]`: That&#8217;s interesting the way you put it in terms of the deep bench, that if progress towards AGI is more than just scaling compute, so the engineering side of the problem, and is more on the scientific side where there&#8217;s breakthroughs needed, then you feel confident DeepMind as well, Google DeepMind as well positioned to kick ass in that domain.

> **译**：Lex Fridman：你从深厚团队的角度来阐述这一点很有意思。如果迈向 AGI 的进展不仅是扩大计算规模的工程问题，而是需要实现突破的科学问题，那么你就会对 Google DeepMind 在这个领域大显身手充满信心。

**Demis Hassabis** `[01:05:13]`: Well, I mean if you look at the history of the last decade or 15 years, it&#8217;s been maybe, I don&#8217;t know, 80-90% of the breakthroughs that underpins modern AI field today was from originally Google Brain, Google Research and DeepMind. So yeah, I would back that to continue hopefully.

> **译**：Demis Hassabis：嗯，如果你回顾过去十年或十五年的历史，支撑当今现代 AI 领域的突破，可能有 80% 到 90% 最初都来自 Google Brain、Google Research 和 DeepMind。所以，是的，我希望并相信这种优势能继续保持下去。

**Lex Fridman** `[01:05:31]`: So on the data side, are you concerned about running out of high quality data, especially high quality human data?

> **译**：Lex Fridman：那么在数据方面，你是否担心高质量数据（尤其是高质量的人类数据）会耗尽？

**Demis Hassabis** `[01:05:37]`: I&#8217;m not very worried about that. Partly because I think there&#8217;s enough data, and it&#8217;s been proven to get the systems to be pretty good. And this goes back to simulations again. Do you have enough data to make simulations, so that you can create more synthetic data that are from the right distribution? Obviously that&#8217;s the key. So you need enough real-world data in order to be able to create those kinds of data generators, and I think that we&#8217;re at that step at the moment.

> **译**：Demis Hassabis：我对此并不是很担心。部分原因是我认为数据已经足够了，并且事实证明这足以让系统表现得相当不错。这就又回到了模拟（Simulations）的话题。你是否有足够的数据来进行模拟，从而根据正确的分布创造出更多合成数据？显然，这才是关键。因此，你需要足够真实世界的数据来构建这些数据生成器，而我认为我们目前正处于这一步。

**Lex Fridman** `[01:06:05]`: Yeah, you&#8217;ve done a lot of incredible stuff on the side of science and biology, doing a lot with not so much data.

> **译**：Lex Fridman：是的，你在科学和生物学领域做了很多不可思议的事情，用相对较少的数据取得了巨大的成果。

**Demis Hassabis** `[01:06:12]`: Yeah.

> **译**：Demis Hassabis：是的。

**Lex Fridman** `[01:06:12]`: I mean it&#8217;s still a lot of data, but I guess enough to-

> **译**：Lex Fridman：我的意思是，虽然还是有很多数据，但我想足够——

**Demis Hassabis** `[01:06:15]`: To get that going. Exactly. Exactly

> **译**：Demis Hassabis：足以让它运转起来了。完全正确。完全正确。

## Compute

**Lex Fridman** `[01:06:18]`: Yeah. How crucial is the scaling of compute to building AGI? That&#8217;s an engineering question. It&#8217;s almost a geopolitical question because it also integrated into that is supply chains and energy. A thing that you care a lot about, which is potentially fusion. So innovating on the side of energy also. Do you think we&#8217;re going to keep scaling compute?

> **译**：Lex Fridman：计算规模的扩展对构建 AGI 有多关键？这是一个工程问题，甚至是一个地缘政治问题，因为其中还涉及到供应链和能源。这也是你非常关心的一个领域，也就是潜在的核聚变。所以也要在能源方面进行创新。你认为我们会继续扩大计算规模吗？

**Demis Hassabis** `[01:06:42]`: I think so, for several reasons. I think compute, there&#8217;s the amount of compute you have for training, often it needs to be co-located, so actually even bandwidth constraints between data centers can affect that. So there&#8217;s additional constraints even there and that&#8217;s important for training, obviously the largest models you can, but there&#8217;s also because now AI systems are in products and being used by billions of people around the world, you need a ton of inference compute now.

> **译**：Demis Hassabis：我想会的，原因有几个。在计算方面，用于训练的算力通常需要放在同一个地方，甚至数据中心之间的带宽限制也会对其产生影响。因此，这里存在额外的限制，这对于训练尽可能大的模型显然很重要；但另一方面，由于现在 AI 系统已经应用到产品中并被全球数十亿人使用，你现在需要大量的推理算力。

**** `[01:07:10]`: And then on top of that there&#8217;s the thinking systems, the new paradigm of the last year that where they get smarter, the longer amount of inference time you give them at test time. So all of those things need a lot of compute and I don&#8217;t really see that slowing down, and as AI systems become better, they&#8217;ll become more useful and there&#8217;ll be more demand for them. So both from the training side, the training side actually is only just one part of that. It may even become the smaller part of what&#8217;s needed in the overall compute that&#8217;s required.

**Lex Fridman** `[01:07:42]`: Yeah, that&#8217;s one sort of almost meme-y kind of thing, which is the success in the incredible aspects of VL3. People kind of make fun of the more successful it becomes, the servers are sweating.

> **译**：Lex Fridman：是的，这有点像是一个梗。随着 VL3 的成功和惊艳，人们常常开玩笑说：它变得越成功，服务器就越在“流汗”运行。

**Demis Hassabis** `[01:07:55]`: Yes.

> **译**：Demis Hassabis：对的。

**Lex Fridman** `[01:07:55]`: The inference.

> **译**：Lex Fridman：也就是推理部分。

**Demis Hassabis** `[01:07:57]`: Yeah, yeah, exactly. We did a little video of the servers frying eggs and things. That&#8217;s right. And we are going to have to figure out how to do that. There&#8217;s a lot of interesting hardware innovations that we do as we have our own TPU line and we&#8217;re looking at inference-only things, inference-only chips and how we can make those more efficient.

> **译**：Demis Hassabis：对，对，完全如此。我们还做过一个小视频，演示服务器在煎鸡蛋之类的场景。确实如此。我们必须找出应对的方法。我们在硬件创新方面做了很多有趣的工作，我们有自己的 TPU 产品线，并且正在研究纯推理的硬件、纯推理芯片，以及如何让它们变得更加高效。

**** `[01:08:15]`: We&#8217;re also very interested in building AI systems and we have done the help with energy usage, so help data center energy like for the cooling systems be efficient, grid optimization, and then eventually things like helping with plasma-containment fusion reactors. We&#8217;ve done lots of work on that with Commonwealth Fusion, and also one could imagine reactor design.

**** `[01:08:38]`: And then material design I think is one of the most exciting. New types of solar material, solar panel material room temperature superconductors has always been on my list of dream breakthroughs, and optimal batteries. And I think a solution to any one of those things would be absolutely revolutionary for climate and energy usage. And we&#8217;re probably close, and again in the next five years to having AI systems that can materially help with those problems.

## Future of energy

**Lex Fridman** `[01:09:05]`: If you were to bet, sorry for the ridiculous question, but what is the main source of energy in 20, 30, 40 years. Do you think it&#8217;s going to be nuclear fusion?

> **译**：Lex Fridman：如果你要打个赌——原谅我问这么荒谬的问题——20 年、30 年、40 年后主要的能源来源是什么？你觉得会是核聚变吗？

**Demis Hassabis** `[01:09:15]`: I think fusion and solar are the two that I would bet on. Solar, I mean it&#8217;s the fusion reactor in the sky of course, and I think really the problem there is batteries and transmission. So as well as more efficient, more and more efficient solar material perhaps eventually in space, these kind of Dyson Sphere type ideas.

> **译**：Demis Hassabis：我想我会押注核聚变和太阳能。太阳能嘛，当然就是天空中现成的聚变反应堆。我认为那里的真正问题在于电池和输电。除了效率更高、不断提高效率的太阳能材料外，未来甚至可能在太空中应用，比如戴森球（Dyson Sphere）这类设想。

**** `[01:09:36]`: And fusion I think is definitely doable, it seems, if we have the right design of reactor and we can control the plasma and fast enough and so on, and I think both of those things will actually get solved. So we&#8217;ll probably have at least those are probably the two primary sources of renewable, clean, almost free or perhaps free energy.

**Lex Fridman** `[01:09:58]`: What a time to be alive. If I traveled into the future with you a hundred years from now, how much would you be surprised if we&#8217;ve passed a type one Kardashev scale civilization?

> **译**：Lex Fridman：这是一个多么令人兴奋的时代。如果我和你一起前往一百年后的未来，发现我们已经跨越到了一级卡尔达舍夫文明（Type 1 Kardashev scale civilization），你会感到多么惊讶？

**Demis Hassabis** `[01:10:11]`: I would not be that surprised if it was a hundred-year timescale from here. I mean I think it&#8217;s pretty clear if we crack the energy problems in one of the ways we&#8217;ve just discussed or very efficient solar, then if energy is kind of free and renewable and clean, then that solves a whole bunch of other problems.

> **译**：Demis Hassabis：如果从现在算起是一百年左右的时间尺度，我不会感到太惊讶。我的意思是，很显然，如果我们通过刚才讨论的某种方式或极其高效的太阳能解决了能源问题，那么当能源变得免费、可再生且清洁时，就会迎刃而解一大堆其他问题。

**** `[01:10:32]`: So for example, the water access problem goes away because you can just use desalination. We have the technology, it&#8217;s just too expensive. So only fairly wealthy countries like Singapore and Israel and so on actually use it. But if it was cheap, then all countries that have a coast could, but also you&#8217;d have unlimited rocket fuel. You could just separate seawater out into hydrogen and oxygen using energy and that&#8217;s rocket fuel.

**** `[01:10:57]`: So combined with Elon&#8217;s, amazing self landing rockets, then it could be you sort of like a bus service to space. So that opens up incredible new resources and domains. Asteroid mining I think will become a thing, and maximum human flourishing to the stars. That&#8217;s what I dream about as well is like Carl Sagan&#8217;s sort of idea of bringing consciousness to the universe, waking up the universe. And I think human civilization will do that in the full sense of time if we get AI right, and crack some of these problems with it.

**Lex Fridman** `[01:11:30]`: Yeah, I wonder what it would look like if you&#8217;re just a tourist flying through space. You would probably notice earth because if you solve the energy problem, you would see a lot of space rockets probably. So it would be traffic here in London, but in space.

> **译**：Lex Fridman：是的，我在想，如果你只是一个在太空中飞行的游客，会看到什么样的景象。你很可能会注意到地球，因为如果你解决了能源问题，你可能会看到很多太空火箭。所以这里就像伦敦的交通一样，只不过是在太空中。

**Demis Hassabis** `[01:11:46]`: Yes, exactly.

> **译**：Demis Hassabis：是的，完全如此。

**Lex Fridman** `[01:11:46]`: It&#8217;s just a lot of rockets. And then you would probably see floating in space, some kind of source of energy like solar potentially. So earth would just look more on the surface, more technological. And then you would use the power of that energy then to preserve the natural&#8230;

> **译**：Lex Fridman：到处都是火箭。然后你可能会看到太空中漂浮着某种类似太阳能的能源。所以地球表面看起来会更加充满科技感。然后你就可以利用这些能源的力量去保护自然……

**Demis Hassabis** `[01:12:05]`: Yes.

> **译**：Demis Hassabis：是的。

**Lex Fridman** `[01:12:06]`: Like the rainforest and all that kind of stuff.

> **译**：Lex Fridman：比如热带雨林以及所有这类东西。

**Demis Hassabis** `[01:12:07]`: Exactly. Because for the first time in human history we wouldn&#8217;t be resource constrained. And I think that could be amazing new era for humanity where it&#8217;s not zero-sum, right? I have this land, you don&#8217;t have it. Or if the tigers have their forest, then the local villages can&#8217;t, what are they going to use? I think that this will help a lot. No, it won&#8217;t solve all problems because there&#8217;s still other human foibles that will still exist, but it will at least remove one, I think one of the big vectors, which is scarcity of resources, including land and more materials and energy.

> **译**：Demis Hassabis：完全正确。因为人类历史上第一次，我们将不再受限于资源。我认为这可以成为人类的一个惊人新时代，在这里一切不再是零和博弈。比如：我有这片土地，你没有；或者如果老虎拥有它们的森林，当地的村民就无法生存——他们该靠什么生活？我认为这会有很大帮助。不，它不会解决所有问题，因为人类其他的弱点依然会存在，但它至少消除了一个巨大的痛点，我认为这就是资源的稀缺性，包括土地、更多的材料和能源。

**** `[01:12:45]`: And we should be sometimes call it another call about this kind of radical abundance era, where there&#8217;s plenty of resources to go around. Of course the next big question is making sure that that&#8217;s fairly, shared fairly and everyone in society benefits from that.

## Human nature

**Lex Fridman** `[01:13:01]`: So there is something about human nature where I go, its like Borat, like my neighbor. You start trouble. We do start conflicts and that&#8217;s why games throughout, as I&#8217;m learning actually more and more, even in ancient history, serve the purpose of pushing people away from war, actually hot war. So maybe we can figure out increasingly sophisticated video games that pull us, they give us that&#8230; Scratch the itch of conflict, whatever that is, but us, the human nature.

> **译**：Lex Fridman：所以人性中确实有这样一面，就像《波拉特》里说的“我的邻居……”。我们会挑起事端，我们确实会引发冲突，这也是为什么正如我越来越多地了解到的那样，甚至在古代历史中，游戏也起到了将人们从战争（实际的热战）中推开的作用。所以也许我们可以设计出越来越复杂的电子游戏，来吸引我们，满足我们对冲突的某种渴望——无论是哪种冲突——但那是人性使然。

**Demis Hassabis** `[01:13:38]`: Like&#8230; Yeah.

> **译**：Demis Hassabis：就像……是的。

**Lex Fridman** `[01:13:38]`: And then avoid the actual hot wars that would come with increasingly sophisticated technologies because we&#8217;re now, we&#8217;ve long passed the stage where the weapons we&#8217;re able to create can actually just destroy all of human civilization. So that&#8217;s no longer a great way to start with your neighbor. It&#8217;s better to play a game of chess.

> **译**：Lex Fridman：`[01:13:38]`：然后避免随着日益复杂的科技而爆发的实际热战，因为我们现在——我们早已过了我们所能制造的武器真正能够毁灭整个人类文明的阶段。所以这不再是与邻居开战的好办法，下盘国际象棋会更好。

**Demis Hassabis** `[01:14:03]`: Or football.

> **译**：Demis Hassabis：`[01:14:03]`：或者踢足球。

**Lex Fridman** `[01:14:03]`: Or football. Yeah.

> **译**：Lex Fridman：`[01:14:03]`：或者足球。是的。

**Demis Hassabis** `[01:14:05]`: And I think that&#8217;s what my modern sport is and I love football watching it and I just feel like, and I used to play it a lot as well, and it&#8217;s very visceral in its tribal, and I think it does channel a lot of those energies into which I think is a kind of human need to belong to some group, but into a fun way, a healthy way and not destructive way, kind of constructive thing.

> **译**：Demis Hassabis：`[01:14:05]`：我认为这就是我的现代运动，我很喜欢看足球，而且我觉得，我以前也经常踢，它在部落属性上非常直观，我认为它确实引导了许多这样的能量——我认为这是人类归属于某个群体的一种需求，但却以一种有趣、健康而非破坏性的方式，一种具有建设性的事情。

**** `[01:14:33]`: And I think going back to games again is I think they&#8217;re originally why they&#8217;re so great as well for kids to play things like chess is they&#8217;re great little microcosm simulations of the world. They&#8217;re simulations of the world too. They&#8217;re simplified versions of some real world situation, whether it&#8217;s poker or Go or chess, different aspects or diplomacy, different of the real world.

**** `[01:14:53]`: And it allows you to practice at them too, because how many times do you get to practice a massive decision moment in your life? What job to take, what university to go to? You get maybe, I don&#8217;t know, a dozen or so key decisions one has to make and you&#8217;ve got to make those as best as you can. And games is a kind of safe environment, repeatable environment where you can get better at your decision-making process, and it maybe has this additional benefit of channeling some energies into more creative and constructive pursuits.

**Lex Fridman** `[01:15:24]`: Well I think it&#8217;s also really important to practice losing and winning.

> **译**：Lex Fridman：`[01:15:24]`：嗯，我认为练习失败和胜利也非常重要。

**Demis Hassabis** `[01:15:28]`: Right.

> **译**：Demis Hassabis：`[01:15:28]`：没错。

**Lex Fridman** `[01:15:29]`: Losing is a really, that&#8217;s why I love games. That&#8217;s why I love even things like Brazilian Jiu-Jitsu where you can get your kicked in a safe environment over and over. It reminds you about physics, about the way the world works about sometimes you lose, sometimes you win, you can still be friends with everybody. But that feeling of losing, I mean it&#8217;s a weird one for us humans to really make sense of. That&#8217;s just part of life. That is a fundamental part of life is losing.

> **译**：Lex Fridman：`[01:15:29]`：失败真的——这就是为什么我喜欢游戏。这也是为什么我甚至喜欢像巴西柔术这样的运动，你可以在一个安全的环境中一次又一次地被打得落花流水。它让你想起物理学、世界运转的方式，关于有时你会输，有时你会赢，你依然可以和所有人做朋友。但那种失败的感觉，对我们人类来说确实是一个很难真正理解的概念。这只是生活的一部分。失败是生活的一个基本组成部分。

**Demis Hassabis** `[01:16:00]`: And I think the martial arts as I understand it, but also in things like light chess is at least the way I took it&#8217;s a lot to do with self-improvement, self-knowledge. That, okay, so I did this thing. It&#8217;s not about really beating the other person, it&#8217;s about maximizing your own potential.

> **译**：Demis Hassabis：`[01:16:00]`：我认为武术，据我所理解的，还有像下国际象棋这样的事情——至少我是这么认为的——很大程度上关乎自我提升、自我认知。那就是，好吧，我做了这件事。这其实不是为了击败另一个人，而是为了最大化你自己的潜能。

**** `[01:16:16]`: If you do it in a healthy way, you learn to use victory and losses in a way. Don&#8217;t get carried away with victory and think you&#8217;re just the best in the world. And the losses keep you humble, and always knowing there&#8217;s always something more to learn. There&#8217;s always a bigger expert that you can mentor you. I think you learn that I&#8217;m pretty sure in martial arts.

**** `[01:16:35]`: And I think that&#8217;s also the way that at least I was trained in chess. And so, in the same way, and it can be very hardcore and very important and of course you want to win, but you also need to learn how to deal with setbacks in a healthy way, and wire that feeling that you have when you lose something into a constructive thing of, next time I&#8217;m going to improve this or get better at this.

**Lex Fridman** `[01:16:57]`: There is something that&#8217;s a source of happiness, a source of meaning that improvements that&#8230; It&#8217;s not about the winning or losing.

> **译**：Lex Fridman：`[01:16:57]`：有些东西是快乐的源泉，是意义的源泉，这种改进……这无关乎胜利或失败。

**Demis Hassabis** `[01:17:04]`: Yes, the mastery. There&#8217;s nothing more satisfying in a way. It&#8217;s like, oh wow, this thing I couldn&#8217;t do before. Now I can. And again, games and physical sports and mental sports, their ways of measuring their beautiful, because you can measure that progress.

> **译**：Demis Hassabis：`[01:17:04]`：是的，是对精通的追求。从某种意义上说，没有什么比这更让人满足的了。就像，哦，哇，以前我做不到的事，现在我能做到了。同样，游戏、体育运动和智力运动，它们都是衡量进步的方式，它们是美妙的，因为你可以衡量这种进步。

**Lex Fridman** `[01:17:19]`: Yeah, there&#8217;s something about I guess why I love role-playing games, like the number go up of on the skill tree, literally that is a source of meaning for us humans, whatever our-

> **译**：Lex Fridman：`[01:17:19]`：是的，我想这就是为什么我喜欢角色扮演游戏，比如技能树上的数字不断上升，字面意思上，这就是我们人类意义的源泉，无论我们的——

**Demis Hassabis** `[01:17:29]`: Yeah, we&#8217;re quite addicted to this sort of, these numbers going up. And maybe that&#8217;s why we made games like that because obviously that is something we&#8217;re hill climbing systems ourselves, right?

> **译**：Demis Hassabis：`[01:17:29]`：对，我们对这种数字不断上升的模式相当上瘾。也许这就是为什么我们制作这样的游戏，因为很显然，我们自己本身就是不断登高的系统，对吧？

**Lex Fridman** `[01:17:42]`: Yeah. It would be quite sad if we didn&#8217;t have any mechanism-

> **译**：Lex Fridman：`[01:17:42]`：对。如果我们没有任何机制——那就太令人难过了。

**Demis Hassabis** `[01:17:45]`: Color belts, we do this everywhere, where we just have thing that&#8230;

> **译**：Demis Hassabis：`[01:17:45]`：彩色腰带，我们在各地都这样做，我们只是有这样一种东西……

**Lex Fridman** `[01:17:51]`: And I don&#8217;t want to dismiss that. There is a source of deep meaning across humans.

> **译**：Lex Fridman：`[01:17:51]`：我并不想否定这一点。这贯穿全人类，是深层意义的源泉。

## Google and the race to AGI

**** `[01:17:55]`: So one of the incredible stories on the business, on the leadership side is what Google has done over the past year. So I think it&#8217;s fair to say that Google was losing on the LLM product side a year ago with Gemini 1.5 And now it&#8217;s winning, which&#8230; I&#8217;m Joe Biden. And you took the helm and you led this effort. What did it take to go from let&#8217;s say quote-unquote losing to quote-unquote winning, in the span of a year?

**Demis Hassabis** `[01:18:22]`: Yeah, well firstly it&#8217;s absolutely incredible team that we have led by Corey and Jeff Dean and Oriole and the amazing team we have on Gemini. Absolutely. So you can&#8217;t do it without the best talent. And of course we have a lot of great compute as well. But then it&#8217;s the research culture we&#8217;ve created and basically coming together both different groups in Google that was Google Brain, World-class team, and then the old DeepMind, and pulling together all the best people and the best ideas and gathering around to make the absolute greater system we could.

> **译**：Demis Hassabis：`[01:18:22]`：是的，首先，我们在Gemini上拥有一支由科里（Corey）、杰夫·迪恩（Jeff Dean）、奥里尔（Oriol）以及我们杰出的团队所领导的绝对不可思议的团队。当然，没有最顶尖的人才，你是做不到这一点的。当然，我们也有大量的算力。但随后就是我们所创造的研究文化，基本上将Google内部不同的团队——曾经的世界级团队Google Brain——与旧版DeepMind融合在一起，汇聚所有最优秀的人才和最好的想法，凝聚在一起，打造出我们所能做出的绝对最伟大的系统。

**** `[01:18:59]`: And it was been hard, but we&#8217;re all very competitive and we love research. This is so fun to do, and it&#8217;s great to see our trajectory. It wasn&#8217;t a given, but we&#8217;re very pleased with where we are and the rate of progress is the most important thing. So if you look at where we&#8217;ve come to from two years ago to one year ago to now, I think we call it relentless progress. Along with relentless shipping of that progress is being very successful and it&#8217;s unbelievably competitive, the whole space, the whole AI space, with some of the greatest entrepreneurs and leaders and companies in the world, all competing now because everyone&#8217;s realized how important AI is. And it&#8217;s very been pleasing for us to see that progress.

**Lex Fridman** `[01:19:47]`: Google&#8217;s a gigantic company. Can you speak to the natural things that happen in that case is the bureaucracy that emerges? You want to be careful the natural, there&#8217;s meetings and there&#8217;s managers and that. What are some of the challenges from a leadership perspective, breaking through that in order to, like you said, ship? Like the number of products, Gemini related products that has been shipped over the past years is insane.

> **译**：Lex Fridman：`[01:19:47]`：Google是一家庞大的公司。你能谈谈这种情况下自然发生的现象，也就是官僚主义的涌现吗？你必须小心谨慎，自然而然地会有会议、经理等等。从领导力的角度来看，要打破这些障碍以实现你所说的小步快跑，有哪些挑战？比如，过去几年里发布的Gemini相关产品数量简直疯狂。

**Demis Hassabis** `[01:20:14]`: Right? Yeah, exactly. That&#8217;s what relentlessness looks like. I think it&#8217;s a question of any big company ends up having a lot of layers of management and things like that is sort of the nature of how it works. But I still operate and I was always operating with old DeepMind as a start-up still. A large one, but still as a start-up.

> **译**：Demis Hassabis：`[01:20:14]`：对吧？是的，完全如此。这就是不懈努力（relentlessness）的样子。我认为任何大公司最终都会有很多管理层级之类的问题，这是其运作性质使然。但我运作时，过去在旧版DeepMind时也一直把公司当作一家初创公司来运营。规模很大，但仍然是一家初创公司。

**** `[01:20:37]`: And that&#8217;s what we still act like today with Google DeepMind. And acting with decisiveness and the energy that you get from the best smaller organizations. And we try to get the best of both worlds where we have this incredible, billions of users surfaces and credible products that we can power up with our AI and our research and that&#8217;s amazing and that&#8217;s very few places in the world you can get that, do incredible world-class research on the one hand and then plug it in and improve billions of people&#8217;s lives the next day. That&#8217;s a pretty amazing combination.

**** `[01:21:10]`: And we&#8217;re continually fighting and cutting away bureaucracy to allow the research culture and the relentless shipping culture to flourish. And I think we&#8217;ve got a pretty good balance, whilst being responsible with it, as you have to be as a large company and also with a number of huge product surfaces that we have.

**Lex Fridman** `[01:21:30]`: So a funny thing you mentioned about the surface with the billion, I had a conversation with a guy named, brilliant guy here at the British Museum, called Irvin Finkel. He&#8217;s a world expert at cuneiforms, which is a ancient writing on tablets and he doesn&#8217;t know about ChatGPT or Gemini, he doesn&#8217;t even know about AI, but this first encounter with this AI is AI mode on Google.

> **译**：Lex Fridman：`[01:21:30]`：所以你提到关于数十亿用户的这件事很有趣，我和大英博物馆一位才华横溢、名叫欧文·芬克尔（Irvin Finkel）的家伙聊过。他是楔形文字的世界级专家，楔形文字是大英博物馆里古代泥板上的文字，他不知道ChatGPT或Gemini，甚至不知道什么是AI，但他与这个AI的第一次接触就是Google上的AI模式（AI mode）。

**Demis Hassabis** `[01:21:57]`: Yes.

> **译**：Demis Hassabis：`[01:21:57]`：是的。

**Lex Fridman** `[01:21:58]`: He&#8217;s like, is that what you&#8217;re talking about, this AI mode? And it&#8217;s just a reminder that there&#8217;s a large part of the world that doesn&#8217;t know about this AI thing.

> **译**：Lex Fridman：`[01:21:58]`：他当时就问，这就是你们一直在谈论的那个AI模式吗？这只是提醒我们，世界上很大一部分人其实并不知道这个叫AI的东西。

**Demis Hassabis** `[01:22:08]`: Yeah, I know. It&#8217;s funny. If you live on X and Twitter and I mean it&#8217;s sort of at least my feed, it&#8217;s all AI. And there&#8217;s certain places where in the valley and certain pockets where everyone&#8217;s just, all they&#8217;re thinking about is AI, but a lot of the normal world hasn&#8217;t come across it yet.

> **译**：Demis Hassabis：`[01:22:08]`：是的，我懂。这很有趣。如果你生活在X和Twitter上——我的信息流里基本上全都是AI。在湾区和某些特定圈子里，每个人都在想、满脑子都是AI，但现实世界中的很多人还没接触过它。

**Lex Fridman** `[01:22:24]`: And that&#8217;s a great responsibility to their first interaction. The grand scale of the rural, India or anywhere across the world you get to&#8230;

> **译**：Lex Fridman：`[01:22:24]`：而对于他们的第一次互动，这是一项巨大的责任。在宏大广袤的农村、印度或世界各地的任何地方，你得以接触到……

**Demis Hassabis** `[01:22:34]`: And we want it to be as good as possible and in a lot of cases it&#8217;s just under the hood powering, making something like maps or search work better. And ideally for a lot of those people should just be seamless. It&#8217;s just new technology that makes their lives more productive and helps them.

> **译**：Demis Hassabis：`[01:22:34]`：我们希望它尽可能好，在很多情况下，它只是在幕后发挥作用，让地图或搜索之类的功能更好用。对于其中许多人来说，理想情况下它应该完全是无缝衔接的。这只是一种让他们生活更具生产力并给予他们帮助的新技术。

**Lex Fridman** `[01:22:50]`: A bunch of folks on the Gemini product and engineering teams spoken extremely highly of you on another dimension, that I almost didn&#8217;t even expect. I kind of think of you as the deep scientists and caring about these big research scientific questions. But they also said you&#8217;re a great product guy, like how to create a thing that a lot of people would use and enjoy using. So can you maybe speak to what it takes to create a AI based product that a lot of people enjoy using?

> **译**：Lex Fridman：`[01:22:50]`：Gemini产品和工程团队的一群人从另一个维度对你给予了极高的评价，这是我几乎没料到的。我一直认为你是一位专注于这些宏大科研科学问题的资深科学家。但他们还说你是个出色的产品经理，懂得如何打造一个让很多人愿意使用并且喜欢使用的产品。所以，能否谈谈打造一个让大众喜爱使用的AI驱动产品需要具备什么？

**Demis Hassabis** `[01:23:18]`: Yeah. Well, I mean, again, that comes back from my game design days where I used to design games for millions of gamers. People would forget about that. I&#8217;ve had experience with cutting edge technology in product that is how games was in the nineties.

> **译**：Demis Hassabis：`[01:23:18]`：是的。嗯，这又可以追溯到我的游戏设计时代，我过去曾为数百万玩家设计游戏。人们往往会忘记这一点。早在90年代的游戏中，我就已经有过将尖端技术融入产品的经验了。

**** `[01:23:31]`: And so I love actually the combination of cutting edge research and then being applied in a product and to power a new experience. And so, I think it&#8217;s the same skill really of imagining what it would be like to use it viscerally, and having good taste coming back to earlier. The same thing that&#8217;s useful in science, I think can also be useful in product design.

**** `[01:23:57]`: And I&#8217;ve just had a very, always been a sort of multidisciplinary person, so I don&#8217;t see the boundaries really between arts and sciences, or product and research. It&#8217;s a continuum for me. I like working on products that are cutting edge. I wouldn&#8217;t be able to have cutting edge technology under the hood. I wouldn&#8217;t be excited about them if they were just run-of-the-mill products. It requires this invention, creativity, cap capability.

**Lex Fridman** `[01:24:23]`: What are some specific things you learned about when you, even on the LLM side, you&#8217;re interacting with Gemini? This doesn&#8217;t feel like, the layout, the interface, maybe the trade-off between the latency, how to present to the user, how long to wait and how that waiting is shown or the reason capabilities. There are some interesting things because like you said, it&#8217;s the very cutting edge. We don&#8217;t know how to present it correctly. So is there some specific things you&#8217;ve learned?

> **译**：莱克斯·弗里德曼：你在与Gemini交互（甚至在LLM方面）的过程中，学到了哪些具体的事情？这不仅仅是布局、界面，可能还包括延迟之间的权衡、如何向用户呈现、等待多长时间、如何展示这种等待，或者是推理能力。其中有一些非常有趣的事情，因为如你所说，这是最前沿的领域，我们还不知道该如何正确呈现它。所以，你学到了一些具体的东西吗？

**Demis Hassabis** `[01:24:55]`: I mean it&#8217;s such a false evolving space, evaluating this all the time, but where we are today is that you want to continually simplify things, whether that&#8217;s the interface or what you build on top of the model, you kind of want to get out of the way of the model. The model train is coming down the track and it&#8217;s improving unbelievably fast. This relentless progress we talked about earlier.

> **译**：德米斯·哈萨比斯：我的意思是，这是一个瞬息万变的领域，我们一直在对其进行评估，但我们今天的共识是，你需要不断简化事物，无论是界面还是你在模型之上构建的内容，你基本上都希望别去挡模型的路。模型这列火车正呼啸驶来，它的进步速度快得令人难以置信。这就是我们之前谈到的那种势不可挡的进步。

**** `[01:25:17]`: You look at 2.5 versus 1.5 and it&#8217;s just a gigantic improvement, and we expect that again for the future versions. And so the models are becoming more capable.

**** `[01:25:26]`: So you&#8217;ve got, the interesting thing about the design space in today&#8217;s world, these AI first products is you&#8217;ve got to design not for what the thing can do today, the technology can do today, but in a year&#8217;s time. So you actually have to be a very technical product person, because you&#8217;ve got to have a good intuition for and feel for, okay, that thing that I&#8217;m dreaming about now can&#8217;t be done today, but is the research track on schedule to basically intercept that in six months or a year&#8217;s time.

**** `[01:25:55]`: So you&#8217;ve kind of got to intercept where this highly changing technology&#8217;s going, as well as the new capabilities are coming online all the time that we didn&#8217;t realize before that can allow these research to work. Or now we&#8217;ve got video generation, what do we do with that, this multimodal stuff.

**** `[01:26:13]`: Is it, one question I have is it really going to be the current UI that we have today, these text box chats? Seems very unlikely once you think about these super multimodal systems. Shouldn&#8217;t it be something more like Minority Report where you are sort of vibing with it in a kind of collaborative way? It seems very restricted today. I think we&#8217;ll look back on today&#8217;s interfaces and products and systems as quite archaic in maybe in just a couple of years.

**** `[01:26:41]`: So I think there&#8217;s a lot of space actually for innovation to happen on the product side as well as the research side.

**Lex Fridman** `[01:26:47]`: And then we are offline talking about the keyboard is, the open question is how, when and how much will we move to audio as the primary way of interacting with the machines around us versus typing stuff?

> **译**：莱克斯·弗里德曼：然后我们在私下交流时谈到过键盘，一个开放性的问题是：我们何时、如何以及在多大程度上会转向以音频作为与周围机器交互的主要方式，而不是通过打字？

**Demis Hassabis** `[01:27:00]`: Yeah, I mean typing is a very low bandwidth way of doing it, even if you&#8217;re a very fast typer. And I think we&#8217;re going to have to start utilizing other devices, whether that&#8217;s smart glasses, audio earbuds, and eventually maybe some sorts of neural devices, where we can increase the input and the output bandwidth to something maybe a 100x of what is today.

> **译**：德米斯·哈萨比斯：是的，我的意思是，打字是一种带宽非常低的方式，即使你打字速度极快。我认为我们将不得不开始利用其他设备，无论是智能眼镜、音频耳机，还是最终某种神经设备，通过这些设备，我们可以将输入和输出带宽提升到可能是当今100倍的水平。

**Lex Fridman** `[01:27:24]`: I think that underappreciated art form is the interface design because I think you can not unlock the power of the intelligence of a system if you don&#8217;t have the right interface. The interface is really the way you unlock its power. It&#8217;s such an interesting question of how to do that. So how you would think getting out of the way isn&#8217;t real art form.

> **译**：莱克斯·弗里德曼：我认为被低估的艺术形式是界面设计，因为我认为如果没有正确的界面，你就无法释放系统智能的威力。界面确实是释放其能量的途径。如何做到这一点是一个非常有趣的问题。所以你认为“别碍事”其实也是一种真正的艺术形式。

**Demis Hassabis** `[01:27:46]`: Yes. It&#8217;s the sort of thing that I guess Steve Jobs always talked about, right? It&#8217;s simplicity, beauty, and elegance that we want. And we&#8217;re not that nobody&#8217;s there yet, in my opinion. And that&#8217;s what I would like us to get to.

> **译**：德米斯·哈萨比斯：是的。我想这正是史蒂夫·乔布斯经常谈论的事情，对吧？我们追求的是简单、美丽和优雅。依我之见，目前还没有人真正达到这个境界。而这正是我想让我们达到的目标。

**** `[01:27:58]`: Again, it sort of speaks to Go again as a game, the most elegant, beautiful game. Can you make an interface as beautiful as that? Actually, I think we&#8217;re going to enter an era of AI-generated interfaces that are probably personalized to you, so it fits the way that you, your aesthetic, your feel, the way that your brain works and the AI kind of generates that depending on the task. That feels like that&#8217;s probably the direction we&#8217;ll end up in.

**Lex Fridman** `[01:28:25]`: Because some people are power users and they want every single parameter on the screen, everything based perhaps me with a keyboard-based navigation and to have shortcuts for everything. And some people like the minimalism.

> **译**：莱克斯·弗里德曼：因为有些人是高级用户，他们希望屏幕上显示每一个参数，一切都基于——也许就像我一样，基于键盘的导航，并且为所有事情设置快捷方式。而另一些人则喜欢极简主义。

**Demis Hassabis** `[01:28:37]`: Just hide all of that complexity. Yeah, exactly.

> **译**：德米斯·哈萨比斯：只需将所有这些复杂性隐藏起来。是的，完全正确。

**Lex Fridman** `[01:28:39]`: Yeah. Well, I&#8217;m glad you have a Steve Jobs mode in you as well. This is great. Einstein mode, Steve Jobs mode.

> **译**：莱克斯·弗里德曼：好吧，很高兴你身上也有一个“史蒂夫·乔布斯模式”。这太棒了。爱因斯坦模式，史蒂夫·乔布斯模式。

**** `[01:28:47]`: All right, let me try to trick you into answering a question. When will Gemini 3 come up? Is it before or after DTS-6? The world waits for both.

**** `[01:28:56]`: And what does it take to go from 2.5 To 3.0? Because it seems like there&#8217;s been a lot of releases of 2.5, which are already leaps in performance. So what does it even mean to go to a new version? Is it about performance? Is it about a completely different flavor of an experience?

**Demis Hassabis** `[01:29:16]`: Yeah, well, so the way it works with our different version numbers is we try to collect, so maybe it takes roughly six months or something to do a new kind of full run and the full productization of a new version.

> **译**：德米斯·哈萨比斯：是的，嗯，我们的不同版本号的运作方式是，我们试图收集——所以进行一次全新类型的完整训练并对新版本进行完整的产品化，大约需要六个月左右的时间。

**** `[01:29:32]`: And during that time, lots of new interesting research iterations and ideas come up, and we sort of collect them all together that you could imagine the last six months worth of interesting ideas on the architecture front, maybe it&#8217;s on the data front, it&#8217;s like many different possible things. And we package that all up, test which ones are likely to be useful for the next iteration, and then bundle that all together. And then we start the new giant hero training run. And then of course that gets monitored.

**Demis Hassabis** `[01:30:00]`: &#8230; run, right? And then of course that gets monitored and then at the end of the pre-training, then there&#8217;s all the post-training, there&#8217;s many different ways of doing that, different ways of patching it. So there&#8217;s a whole experimental phase there which you can also get a lot of gains out. And that&#8217;s where you see the version numbers usually referring to the base model, the pre-trained model, and then the interim versions of 2.5 and the different sizes and the different little additions. They&#8217;re often patches or post-training ideas that can be done afterwards off the same basic architecture. And then of course on top of that, we also have different sizes, Pro and Flash and Flashlight that are often distilled from the biggest ones, the Flash model from the Pro model. And that means we have a range of different choices. If you&#8217;re the developer, do you want to prioritize performance or speed and cost?

> **译**：德米斯·哈萨比斯：……训练，对吧？然后当然会对其进行监控，接着在预训练结束时，会有各种后训练，有许多不同的方法来做这件事，有不同的修补方式。所以在那里有一个完整的实验阶段，你也可以从中获得巨大的收益。这就是为什么你会看到版本号通常指的是基础模型、预训练模型，然后是2.5这样的过渡版本，以及不同的尺寸和各种小改动。它们通常是在相同的基本架构之上，在事后可以完成的补丁或后训练构想。当然，在此基础之上，我们还有不同的尺寸，比如Pro、Flash和Flashlight，它们通常是从最大的模型中蒸馏出来的，比如从Pro模型蒸馏出Flash模型。这意味着我们有一系列不同的选择。如果你是开发者，你是想优先考虑性能，还是速度和成本？

**** `[01:30:51]`: And we like to think of this Pareto frontier of on the one hand, the Y-axis is like performance, and then the X- axis is cost or latency and speed basically. And we have models that completely define the frontier. So whatever your trade-off is that you want as an individual user or as a developer, you should find one of our models satisfies that constraint.

**Lex Fridman** `[01:31:17]`: So behind the version changes, there is a big run and then there&#8217;s just an insane complexity of productization. Then there&#8217;s the distillation of the different sizes along that Pareto front. And then as with each step you take, you realize there might be a cool product. There&#8217;s side quests.

> **译**：莱克斯·弗里德曼：所以版本变更的背后，是一次宏大的训练，然后是疯狂复杂的产品化过程。接着是在帕累托前沿上对不同尺寸进行蒸馏。随着你迈出的每一步，你都会意识到可能会诞生一个很酷的产品。这就有了支线任务。

**Demis Hassabis** `[01:31:39]`: Yes, exactly.

> **译**：德米斯·哈萨比斯：是的，完全正确。

**Lex Fridman** `[01:31:41]`: And then you also don&#8217;t want to take too many side quests because then you have a million versions and a million products.

> **译**：莱克斯·弗里德曼：而且你也不想接太多支线任务，否则你就会拥有一百万个版本和一百万个产品。

**Demis Hassabis** `[01:31:45]`: Yes, precisely.

> **译**：德米斯·哈萨比斯：是的，正是如此。

**Lex Fridman** `[01:31:46]`: It&#8217;s very unclear, but you also get super excited because it&#8217;s super cool. How does even look at VLs? Very cool. How does it fit into the bigger Thing?

> **译**：莱克斯·弗里德曼：这非常不确定，但你也会感到极度兴奋，因为这太酷了。甚至连看待视觉语言模型（VL）时也是如此——非常酷。它如何融入到更宏大的宏伟蓝图中？

**Demis Hassabis** `[01:31:55]`: Yes, exactly. Exactly. And then you&#8217;re constantly this process of converging upstream, we call it ideas from the product surfaces or from the post-training and even further downstream and that, you upstream that into the core model training for the next run. So then the main model, the main Gemini track becomes more and more general and eventually, AGI.

> **译**：德米斯·哈萨比斯：是的，完全正确。完全正确。然后你不断经历这样一个过程：我们将来自产品界面或后训练甚至更下游的构想向上游汇聚——我们称之为将这些想法回传到下一次运行的核心模型训练中。这样一来，主模型、主要的Gemini轨迹就会变得越来越通用，并最终走向AGI。

**Lex Fridman** `[01:32:20]`: One hero run.

> **译**：莱克斯·弗里德曼：一次英雄式的训练。

**Demis Hassabis** `[01:32:21]`: Yes, exactly. A few hero runs later.

> **译**：德米斯·哈萨比斯：是的，没错。再经过几次英雄式的训练之后。

**Lex Fridman** `[01:32:23]`: Yeah. So sometimes when you release these new versions or every version, really, are benchmarks productive or counterproductive for showing the performance of a model?

> **译**：莱克斯·弗里德曼：是的。那么有时候当你发布这些新版本时——或者实际上是每一个版本——基准测试对于展示模型的性能来说是有建设性的，还是适得其反？

**Demis Hassabis** `[01:32:36]`: You need them, but it&#8217;s important that you don&#8217;t overfit to them. So they shouldn&#8217;t be the be all and end all. So there&#8217;s LMArena, or it used to be called LEMSYS, that&#8217;s one of them that turned out organically to be one of the main ways people like to test these systems, at least the chatbots. Obviously there&#8217;s loads of academic benchmarks that test mathematics and coding ability, general language ability, science ability and so on. And then we have our own internal benchmarks that we care about.

> **译**：德米斯·哈萨比斯：你需要它们，但重要的是不要过度拟合它们。所以它们不应该是全部和终极目标。这里有LMArena（以前称为LMSYS），它自然而然地成为了人们喜欢测试这些系统（至少是聊天机器人）的主要方式之一。显然，还有大量的学术基准测试，用来测试数学和编程能力、通用语言能力、科学能力等等。然后我们还有我们关心的自己的内部基准测试。

**** `[01:33:04]`: It&#8217;s a multi objective optimization problem. You don&#8217;t want to be good at just one thing. We&#8217;re trying to build general systems that are good across the board, and you try and make no-regret improvements. So where you improve in coding, but it doesn&#8217;t reduce your performance in other areas. So that&#8217;s the hard part because of course you could put more coding data in or you could put more, I don&#8217;t know, gaming data in, but then does it make worse your language system or your translation systems and other things that you care about? So you&#8217;ve got to continually monitor this increasingly larger and larger suite of benchmarks. And also when you stick them into products, these models, you also care about the direct usage and the direct stats and the signals that you&#8217;re getting from the end users, whether they&#8217;re coders or the average person using the chat interfaces.

**Lex Fridman** `[01:34:00]`: Because ultimately, you want to measure the usefulness, but it&#8217;s so hard to convert that into a number. It&#8217;s really vibe based benchmarks across a large number of users. And it&#8217;s hard to know and it would be just terrifying to me, you know have a much smarter model, but it&#8217;s just something vibe based. It&#8217;s not quite working. That&#8217;s such a scary and everything you just said. It has to be smart and useful across so many domains. So you get super excited all of a sudden solving programming problems you&#8217;ve never been able to solve before, but now it&#8217;s crappier poetry or something and it&#8217;s just, I don&#8217;t know, that&#8217;s a stressful. That&#8217;s so difficult-

> **译**：莱克斯·弗里德曼：因为归根结底，你想衡量的是实用性，但要将其转化为一个数字是如此困难。这实际上是一项基于大量用户的“直觉/氛围感（vibe-based）”的基准测试。很难弄清楚这一点，对我来说这简直太可怕了，你知道的，你拥有了一个聪明得多的模型，但它只是某种基于氛围的东西，却又并非完全奏效。这太吓人了，正如你刚才所说的一样。它必须在如此多的领域都聪明且有用。所以你会突然因为解决了以前从未能解决的编程问题而兴奋不已，但现在它写出的诗歌却变得更糟糕了或者诸如此类，这简直——我不知道，这太有压力了。这太难了——

**Demis Hassabis** `[01:34:43]`: To balance.

> **译**：德米斯·哈萨比斯：去平衡。

**Lex Fridman** `[01:34:44]`: To balance and because you can&#8217;t really trust the benchmarks, you really have to trust the end users.

> **译**：莱克斯·弗里德曼：去平衡。而且因为你不能真正信任基准测试，你必须真正信任最终用户。

**Demis Hassabis** `[01:34:48]`: Yeah. And then other things that are even more esoteric come into play, like the style of the persona of the system, is it verbose? Is it succinct? Is it humorous? And different people like different things. So it&#8217;s very interesting. It&#8217;s almost like cutting edge part of psychology research or personality research. I used to do that in my PhD, like five factor personality, what do we actually want our systems to be like? And different people will like different things as well. So these are all just new problems in product space that I don&#8217;t think I&#8217;ve ever really been tackled before, but we&#8217;re going to rapidly have to deal with now.

> **译**：Demis Hassabis：是的。接着，一些更为深奥的事情也开始发挥作用，比如系统的人格风格，它是冗长的还是简练的？是幽默的吗？不同的人喜欢不同的东西。所以这非常有趣。它几乎就像是心理学研究或个性研究的前沿部分。我在读博士时就做过这些，比如五大性格特质，我们究竟希望我们的系统变成什么样？而且不同的人也会喜欢不同的东西。所以这些都是产品领域中前所未有的一些新问题，我认为以前从未真正被探讨过，但我们现在必须迅速应对。

**Lex Fridman** `[01:35:27]`: I think it&#8217;s a super fascinating space, developing the character of the thing and in so doing, it puts a mirror to ourselves, what are the kind of things that we like? Because prompt engineering allows you to control a lot of those elements, but can the product make it easier for you to control the different flavors of those experiences, the different characters that you interact with?

> **译**：Lex Fridman：我认为这是一个超级迷人的领域，去开发事物的性格，在这个过程中，它也为我们自己提供一面镜子——我们喜欢什么样的事物？因为提示词工程允许你控制其中许多元素，但产品能否让你更轻松地控制这些体验的不同风味、你所交互的不同角色呢？

**Demis Hassabis** `[01:35:51]`: Yeah, exactly.

> **译**：Demis Hassabis：是的，完全如此。

## Competition and AI talent

**Lex Fridman** `[01:35:52]`: So what&#8217;s the probability of Google DeepMind winning?

> **译**：Lex Fridman：那么，谷歌 DeepMind 获胜的概率是多少？

**Demis Hassabis** `[01:35:56]`: Well, I see it as winning. I think winning is the wrong way to look at it given how important and consequential what it is we&#8217;re building. So funny enough, I try not to view it like a game or competition even though that&#8217;s a lot of my mindset. It&#8217;s about in my view, all of us or those of us at the leading edge or have a responsibility to steward this unbelievable technology that could be used for incredible good but also has risks, steward it safely into the world for the benefit of humanity. That&#8217;s always what I&#8217;ve dreamed about and what we&#8217;ve always tried to do. And I hope that&#8217;s what eventually the community, maybe the international community will rally around when it becomes obvious that as we get closer and closer to AGI, that&#8217;s what&#8217;s needed.

> **译**：Demis Hassabis：嗯，我其实并不把它看作是“获胜”。考虑到我们正在构建的东西是如此重要和深远，我认为把这看作是“获胜”是一种错误的视角。很有趣的是，尽管我的很多思维模式都源于游戏和竞争，但我尽量不把它当作游戏或比赛来看待。在我看来，所有这些——或者说我们这些处于前沿的人、或者说负有责任的人——我们的使命是以安全的方式将这项可能带来难以置信的巨大造福、但也伴随风险的不可思议的技术引导到世界上，造福全人类。这一直是我梦寐以求的，也是我们一直在努力去做的。随着我们越来越接近 AGI，当人们显而易见地认识到这一点时，我希望这最终会成为整个社群、甚至是国际社群所团结一致的方向。

**Lex Fridman** `[01:36:43]`: I agree with you. I think that&#8217;s beautifully put. You&#8217;ve said that you talk to and are on good terms with the leads of some of these labs. As the competition heats up, how hard is it to maintain those relationships?

> **译**：Lex Fridman：我同意你的看法。这话讲得太美妙了。你说过你与其中一些实验室的负责人有沟通并且关系良好。随着竞争白热化，维持这些关系有多难？

**Demis Hassabis** `[01:36:58]`: It&#8217;s been okay so far. I try to pride myself in being collaborative. I&#8217;m a collaborative person. Research is a collaborative endeavor. Science is a collaborative endeavor. It&#8217;s all good for humanity in the end if you cure terrible diseases and you come up with an incredible cure, this is net win for humanity. And the same with energy, all of the things that I&#8217;m interested in helping solve with AI. So I just want that technology to exist in the world and be used for the right things and the benefits of that, the productivity benefits of that being shared for the benefit of everyone. So I try to maintain good relations with all the leading lab people. They&#8217;re very interesting characters, many of them as you might expect.

> **译**：Demis Hassabis：到目前为止还算可以。我尽量以自己具有合作精神而自豪。我是一个崇尚合作的人。研究是一项合作的事业。科学是一项合作的事业。如果你能治愈可怕的疾病并找到令人难以置信的疗法，归根结底对全人类来说都是好事，这是人类的净收益。能源也是如此，所有这些我都热衷于通过人工智能去帮助解决。所以我只希望这项技术能够存在于这个世界上，被用于正确的事情，并且其带来的收益、生产力提升能够分享给每一个人。因此，我尽量与所有领先实验室的人保持良好的关系。正如你所料，他们当中许多人都是非常有趣的人物。

**Lex Fridman** `[01:37:40]`: Yep.

> **译**：Lex Fridman：是的。

**Demis Hassabis** `[01:37:41]`: But yeah, I&#8217;m on good terms I hope with pretty much all of them. And I think that&#8217;s going to be important when things get even more serious than they are now, that there are those communication channels and that&#8217;s what will facilitate cooperation or collaboration if that&#8217;s what is required, especially on things like safety.

> **译**：Demis Hassabis：不过，是的，我希望自己与他们几乎所有人关系都很好。我认为，当情况变得比现在更加严峻时，保持这些沟通渠道将至关重要，这将促进合作——如果确实需要的话，尤其是在像安全这样的话题上。

**Lex Fridman** `[01:38:00]`: Yeah, I hope there&#8217;s some collaboration on stuff that&#8217;s less high stakes and in so doing, serves as a mechanism for maintaining friendships and relationships. So for example, I think the internet would love it if you and Elon somehow collaborate on creating a video game, that kind of thing. I think that enables camaraderie and good terms. And also you two are legit gamers, so it&#8217;s just fun to to create some-

> **译**：Lex Fridman：是的，我希望在那些风险相对较低的事情上能有一些合作，并且在这样做的过程中，把它作为维持友谊和关系的一种机制。例如，我想互联网会很乐意看到你和埃隆以某种方式合作制作一款电子游戏，诸如此类的事情。我认为这能够培养同事情谊和良好关系。而且你们两个都是名副其实的游戏玩家，所以创造一些……会很有趣。

**Demis Hassabis** `[01:38:22]`: Yeah, that would be awesome. And we&#8217;ve talked about that in the past and it may be a cool thing that we can do. And I agree with you, it&#8217;d be nice to have side projects in a way where one can just lean into the collaboration aspect of it and it&#8217;s a a win-win for both sides and it builds up that collaborative muscle.

> **译**：Demis Hassabis：是的，那太棒了。我们过去也讨论过这一点，这可能是我们可以做的一件酷事。我同意你的观点，拥有一些副项目（side projects）会很好，在这些项目中人们可以纯粹融入合作的一面，这对双方来说都是双赢，并且能够建立起那种合作的肌肉记忆。

**Lex Fridman** `[01:38:44]`: I see the scientific endeavor as that side project for humanity and I think Google DeepMind has been really pushing that. I would love to see other labs do more scientific stuff and then collaborate because it just seems like it&#8217;s easier to collaborate on the big scientific questions.

> **译**：Lex Fridman：我将科学探索视为全人类的那个“副项目”，我认为谷歌 DeepMind 一直在真正推动这一点。我很乐意看到其他实验室做更多科学方面的事情然后展开合作，因为在重大的科学问题上合作似乎更容易。

**Demis Hassabis** `[01:39:01]`: I agree and I would love to see a lot of people, all of the other labs talk about science, but I think we&#8217;re really the only ones using it for science and doing that. And that&#8217;s why projects like AlphaFold are so important to me. And I think to our mission is to show how AI can be clearly used in a very concrete way for the benefit of humanity. And also, we spun out companies like Isomorphic off the back of Alpha Fold to do drug discovery and it&#8217;s going really well and you can think of build additional AlphaFold type systems to go into chemistry space to help accelerate drug design. And the examples I think we need to show and society needs to understand are where AI can bring these huge benefits.

> **译**：Demis Hassabis：我完全同意，我也很想看到很多人——所有其他实验室都在谈论科学，但我认为我们真的是唯一一个将其实际用于科学并付诸实践的团队。这就是为什么像 AlphaFold 这样的项目对我如此重要。我认为这也是我们使命的一部分，即展示人工智能如何以非常具体的方式明确应用于造福人类。此外，我们在 AlphaFold 的基础上孵化了像 Isomorphic 这样的公司来从事药物发现，并且进展非常顺利，你可以想象构建更多类似 AlphaFold 的系统进入化学领域来帮助加速药物设计。我认为我们需要向社会展示和让社会理解的典范，正是人工智能能够带来这些巨大益处的领域。

**Lex Fridman** `[01:39:42]`: Well, from the bottom of my heart, thank you for pushing the scientific efforts forward with rigor, with fun, with humility, all of it. I just love to see and still talking about P equals NP, it&#8217;s just incredible. So I love it. There&#8217;s been seemingly a war for talent. Some of it is meme, I don&#8217;t know. What do you think about Meta buying up talent with huge salaries and the heating up of this battle for talent? I should say that I think a lot of people see DeepMind as a really great place to do cutting-edge work for the reasons that you&#8217;ve outlined. There&#8217;s this vibrant scientific culture.

> **译**：Lex Fridman：好，发自内心地感谢你以严谨、趣味、谦逊以及所有美好的品质推动科学事业向前发展。我真的非常喜欢看到这些，而且还在谈论 P 等于 NP 问题，这简直太不可思议了。所以我很喜欢它。似乎存在一场人才争夺战。其中一些可能是网络迷因或炒作，我不知道。你如何看待 Meta 以巨额薪酬抢夺人才以及这场人才大战的白热化？顺便说一句，我认为由于你所概述的那些原因，很多人将 DeepMind 视为一个开展前沿工作的绝佳地方。这里有着充满活力的科学文化。

**Demis Hassabis** `[01:40:21]`: Yeah. Well look, of course there&#8217;s a strategy that Meta is taking right now. I think that from my perspective at least, I think the people that are real believers in the mission of AGI and what it can do and understand the real consequences, both good and bad from that and what that responsibility entails, I think they&#8217;re mostly doing it to be like myself, to be on the frontier of that research so they can help influence the way that goes and steward that technology safely into the world. And Meta right now are not at the frontier. Maybe they&#8217;ll manage to get back on there and it&#8217;s probably rational what they&#8217;re doing from their perspective because they&#8217;re behind and they need to do something. But I think there&#8217;s more important things than just money. Of course one has to pay people their market rates and all of these things and that continues to go up. And I was expecting this because more and more people are finally realizing, leaders of companies, what I&#8217;ve always known for 30 plus years now, which is that AGI is the most important technology probably that&#8217;s ever going to be invented. So in some senses, it&#8217;s rational to be doing that. But I also think there&#8217;s a much bigger question. People in AI these days are very well paid.

> **译**：Demis Hassabis：是的。你看，当然这是 Meta 目前正在采取的一种策略。我认为，至少从我的角度来看，那些真正信仰 AGI 使命及其所能实现的目标、并理解由此带来的真正后果（无论是好是坏）以及该责任所涵盖内容的人，他们大部分人的行为都和我一样，是为了站在该研究的前沿，从而能够帮助影响其发展方向，并将这项技术安全地引导到世界上。而 Meta 目前并不在前沿。也许他们会设法重新回到前沿，从他们的角度来看，由于落后并且需要做点什么，这样做可能是理性的。但我认为，比金钱更重要的是更伟大的事情。当然，必须向人们支付符合市场行情的薪酬，所有这些费用都在不断上涨。我对此早有预料，因为越来越多的公司领导者终于意识到了我三十多年来一直坚信的事情——那就是 AGI 可能是人类有史以来发明的最重要的技术。因此，从某种意义上说，这样做是合乎理性的。但我也认为，这里存在一个更宏大的问题。如今人工智能领域的人才薪酬非常丰厚。

**** `[01:41:32]`: I remember when we were starting out back in 2010, I didn&#8217;t even pay myself a couple of years because it wasn&#8217;t enough money. We couldn&#8217;t raise any money, and these days, interns are being paid the amount that we raised as our first entire seed round. So it&#8217;s pretty funny. And I remember the days where I used to have to work for free and almost pay my own way to do an internship. Right now, it&#8217;s all the other around, but that&#8217;s just how it is. It&#8217;s the new world. But I think that we&#8217;ve been discussing what happens post- AGI and energy systems are solved and so on, what is even money going to mean? So I think in the economy and we&#8217;re going to have much bigger issues to work through and how does the economy function in that world and companies? So I think it&#8217;s a little bit of a side issue about salaries and things like that today.

**Lex Fridman** `[01:42:19]`: Yeah, when you&#8217;re facing such gigantic consequences and gigantic, fascinating scientific questions-

> **译**：Lex Fridman：是的，当你面对如此巨大的影响和如此巨大、迷人的科学问题时——

**Demis Hassabis** `[01:42:25]`: Which may be only a few years away.

> **译**：Demis Hassabis：而这一切可能只有短短几年之遥。

## Future of programming

**Lex Fridman** `[01:42:27]`: So the practicals, the pragmatic sense, if we zoom in on jobs, we can look at programmers because it seems like AI systems are currently doing incredibly well at programming and increasingly so. So A lot of people that program for a living, love programming are worried they will lose their jobs. How worried should they be do you think, and what&#8217;s the right way to adjust to the new reality and ensure that you survive and thrive as a human in the programming world?

> **译**：Lex Fridman：`[01:42:27]`：所以就实际操作而言，如果从务实的角度把镜头拉近到工作岗位上，我们可以看看程序员，因为看起来AI系统目前在编程方面表现得不可思议地好，而且这种趋势还在不断增强。因此，很多以编程为生、热爱编程的人都在担心自己会失去工作。你认为他们应该感到多担心？作为人类，适应新现实并确保自己在编程世界中生存和繁荣的正确方式是什么？

**Demis Hassabis** `[01:42:58]`: Well, it&#8217;s interesting that programming, and it&#8217;s again counterintuitive to what we thought years ago, maybe that some of the skills that we think of as harder skills are turned out maybe to be the easier ones for various reasons. But coding and maths, because you can create a lot of synthetic data and verify if that data&#8217;s correct. So because of that nature of that, it&#8217;s easier to make things like synthetic data to train from. It&#8217;s also an area of course we&#8217;re all interested in because as programmers to help us and get faster at it and more productive.

> **译**：Demis Hassabis：`[01:42:58]`：嗯，有趣的是，编程——这再次与我们多年前的想法有些反直觉——也许我们原以为较难的某些技能，由于各种原因，结果反而是较容易的。但由于你可以生成大量合成数据并验证这些数据是否正确，因此编码和数学变得相对容易了。正因为这种特性，制作用于训练的合成数据变得更加容易。这也是我们所有人都感兴趣的一个领域，当然，因为作为程序员，它可以帮助我们提高速度和生产力。

**** `[01:43:27]`: So I think for the next era, like the next five, 10 years, I think what we&#8217;re going to find is people who embrace these technologies become almost at one with them, whether that&#8217;s in the creative industries or the technical industries will become superhumanly productive, I think. So the great programmers will be even better, but there&#8217;ll be even 10X even what they are today. And because there, you&#8217;ll be able to use their skills to utilize the tools to the maximum, exploit them to the maximum. And so I think that&#8217;s what we&#8217;re going to see in the next domain. So that&#8217;s going to cause quite a lot of change. And so that&#8217;s coming. A lot of people benefit from that.

**** `[01:44:05]`: So I think one example of that is if coding becomes easier, it becomes available to many more creatives to do more. But I think the top programmers will still have huge advantages as terms of specifying, going back to specifying what the architecture should be. The question should be how to guide these coding assistants in a way that&#8217;s useful and check whether the code they produce is good. So I think there&#8217;s plenty of headroom there for the foreseeable next few years.

**Lex Fridman** `[01:44:36]`: So I think there&#8217;s several interesting things there. One is there&#8217;s a lot of imperative to just get better and better consistently of using these tools so they&#8217;re riding the wave of the improving models versus competing against them. But sadly, but that&#8217;s the nature of life on earth, there could be a huge amount of value to certain kinds of programming at the cutting edge and less value to other kinds. For example, it could be front-end web design might be more amenable to, as you&#8217;ve mentioned, to generation by AI systems and maybe for example, game engine design or something like this or back-end design or guiding systems in high-performance situations, high-performance programming type of design decisions, that might be extremely valuable. But it will shift where the humans are needed most and that&#8217;s scary for people to address.

> **译**：Lex Fridman：`[01:44:36]`：所以我认为那里有几个有趣的点。一是大家有很强的迫切性，要始终如一地不断提高使用这些工具的能力，这样他们就能顺应模型的改进浪潮，而不是与它们竞争。但遗憾的是——这也是地球上生活的本质——某些处于前沿的特定编程可能会产生巨大的价值，而其他种类的编程价值则会降低。例如，正如你所提到的，前端网页设计可能更容易适应由AI系统生成；而游戏引擎设计、后端设计、或者在高性能情况下指导系统的设计——即高性能编程类型的设计决策——可能会极其宝贵。但这将改变人类最需要的地方，而这对人们来说是很难面对和适应的。

**Demis Hassabis** `[01:45:37]`: Yeah, I think that&#8217;s right. Anytime where there&#8217;s a lot of disruption and change, and we&#8217;ve had this, it&#8217;s not just this time. We&#8217;ve had this in many times in human history with the internet, mobile, but before that obviously, the Industrial Revolution and it&#8217;s going to be one of those eras where there will be a lot of change. I think there&#8217;ll be new jobs we can&#8217;t even imagine today, just like the internet created. And then those people with the right skill sets to ride that wave will become incredibly valuable, those skills. But maybe people will have to relearn or adapt a bit, their current skills. And the thing that&#8217;s going to be harder to deal with this time around is that I think what we&#8217;re going to see is something like probably 10 times the impact the Industrial Revolution had, but 10 times faster as well. So instead of a 100 years, it takes 10 years and so that&#8217;s going to make, it&#8217;s like a 100X, the impact and the speed combined.

> **译**：Demis Hassabis：`[01:45:37]`：是的，我认为确实如此。任何伴随着大量颠覆和变革的时期——我们经历过这种情况，而且不仅这一次，我们在人类历史上经历过很多次，比如互联网、移动互联网，当然在此之前还有工业革命——都将是充满巨大变革的时代。我认为会出现我们今天甚至无法想象的新工作，就像互联网所创造的那样。然后，拥有正确技能组合以顺应这股浪潮的人，他们的技能将变得极其宝贵。但人们可能需要重新学习或稍微调整他们目前的技能。这次更难以应付的是，我认为我们将看到的冲击大约是工业革命的10倍，而且速度也是10倍。所以它不是历时100年，而是只需要10年，这就把影响和速度结合起来放大了100倍。

**** `[01:46:31]`: So I think going to make it more difficult for society to deal with and there&#8217;s a lot to think through and I think we need to be discussing that right now. And I encourage top economists in the world and philosophers to start thinking about how is society going to be affected by this and what should we do? Including things like universal basic provision or something like that where a lot of the increased productivity gets shared out and distributed to society and maybe in the form of services and other things where if you want more than that, you still go and get some incredibly rare skills and things like that and make yourself unique. But there&#8217;s a basic provision that is provided.

**Lex Fridman** `[01:47:19]`: And if you think of government as a technology, there&#8217;s also interesting questions, not just in the economics, but just politics. How do you design a system that&#8217;s responding to the rapidly changing times such that you can represent the different pain that people feel from the different groups and how do you reallocate resources in a way that addresses that pain and represents the hope and the pain and the fears of different people in a way that doesn&#8217;t lead to division? Because politicians are often really good at fueling the division and using that to get elected, defining the other and then saying that&#8217;s bad. And based on that, I think that&#8217;s often counterproductive to leveraging a rapidly changing technology to help the world flourish. So we almost need to improve our political systems as well rapidly, if you think of them as a technology.

> **译**：Lex Fridman：`[01:47:19]`：如果你把政府看作一种技术，这里也会产生有趣的问题，不仅在经济学方面，在政治学上也是如此。你如何设计一个能够对瞬息万变的时代做出回应的系统，以便能够代表不同群体所感受到的不同痛苦，以及如何以一种解决这种痛苦、体现不同人群的希望、痛苦和恐惧而不导致分裂的方式来重新分配资源？因为政客们通常非常擅长煽动分裂并利用这一点来赢得选举，定义“他者”并称之为邪恶。基于此，我认为这往往不利于利用瞬息万变的技术来帮助世界繁荣。因此，如果你把政治系统看作一种技术，我们几乎也需要迅速改进我们的政治系统。

**Demis Hassabis** `[01:48:19]`: Definitely. And I think we&#8217;ll need new governance structures, institutions probably to help with this transition. So I think political philosophy and political science is going to be key to that. But I think the number one thing, first of all is to create more abundance of resources. So that&#8217;s the number one thing. Increase productivity, get more resources, maybe eventually get out of the zero-sum situation. Then the second question is how to use those resources and distribute those resources. But yeah, you can&#8217;t do that without having that abundance first.

> **译**：Demis Hassabis：`[01:48:19]`：完全同意。我认为我们需要新的治理结构和机构来帮助实现这一转型。因此，政治哲学和政治学将是其中的关键。但我认为最重要的一点，首先是创造更多的资源丰裕度。这才是首要任务：提高生产力，获取更多资源，也许最终摆脱零和博弈的局面。然后第二个问题是如何使用这些资源并分配这些资源。但没有先决的丰裕度，你是无法做到这一点的。

## John von Neumann

**Lex Fridman** `[01:48:54]`: You mentioned to me the book, The Maniac by Benjamin Labatut, a book on first of all about you. There&#8217;s a bio about you.

> **译**：Lex Fridman：`[01:48:54]`：你向我推荐了本杰明·拉巴图特（Benjamin Labatut）的书《狂人》（The Maniac），这本书首先是关于你的，里面有关于你的一段传记。

**Demis Hassabis** `[01:49:05]`: Strange, yeah.

> **译**：Demis Hassabis：`[01:49:05]`：很奇怪，是的。

**Lex Fridman** `[01:49:06]`: Yes, sure. It&#8217;s unclear how much is fiction, how much is reality. But I think the central figure that is John von Neumann, I would say it&#8217;s a haunting and beautiful exploration of madness and genius and let&#8217;s say the double-edged sword of discovery. And for people who don&#8217;t know, John von Neumann is a legendary mind. He contributed to quantum mechanics. He was on the Manhattan Project. He is widely considered to be the father of or pioneer the modern computer and AI and so on. So many people say he&#8217;s one of the smartest humans ever, which is fascinating.

> **译**：Lex Fridman：`[01:49:06]`：确实。目前尚不清楚其中有多少是虚构，多少是现实。但我认为其中的核心人物约翰·冯·诺依曼（John von Neumann），可以说是一场对疯狂与天才、以及发现的双刃剑性质的挥之不去且美丽的探索。对于不了解的人来说，约翰·冯·诺依曼是一位传奇式的智者。他为量子力学做出了贡献，曾参与曼哈顿计划，被广泛认为是现代计算机和AI之父或先驱等等。许多人认为他是人类有史以来最聪明的人之一，这太迷人了。

**** `[01:49:45]`: And what&#8217;s also fascinating is he&#8217;s a person who saw nuclear science and physics become the atomic bomb, so you got to see ideas become a thing that has a huge amount of impact on the world. He also foresaw the same thing for computing, and that&#8217;s a little bit again, beautiful and haunting aspect of the book. Then taking a leap forward and looking at this, at least it all AlphaZero, AlphaGo AlphaZero big moment that maybe John von Neumann&#8217;s thinking was brought to reality. So I guess the question is what do you think if you got to hang out with John von Neumann now, what would he say about what&#8217;s going on?

**Demis Hassabis** `[01:50:35]`: Well, that would be an amazing experience. He&#8217;s a fantastic mind. And I also love the way he spent a lot of his time at Princeton at the Institute of Advanced Studies, a very special place for thinking. And it&#8217;s amazing how much of a polymath he was and the spread of things he helped invent, including of course the Von Neumann architecture that all the modern computers are based on. And he had amazing foresight. I think he would&#8217;ve loved where we are today, and I think he would&#8217;ve really enjoyed AlphaGo being, he did game theory. I think he foresaw a lot of what would happen with learning machines, systems that are grown, I think he called it rather than programmed. I&#8217;m not sure how even maybe he wouldn&#8217;t even be that surprised. There&#8217;s the fruition of what I think he already foresaw in the 1950s.

> **译**：Demis Hassabis：`[01:50:35]`：嗯，那将是一次惊人的经历。他是一个了不起的头脑。我也很喜欢他在普林斯顿的高等研究院度过大量时间的这种方式，那是一个非常适合思考的特殊地方。令人惊叹的是，他是一位多么全才的学者，他所帮助发明的领域之广，当然包括所有现代计算机所基于的冯·诺依曼架构。他具有惊人的远见。我想他会喜欢我们今天的处境，并且我认为他会非常享受AlphaGo的诞生——他研究过博弈论。我认为他预见了学习机器、通过成长而非编程长出来的系统会发生的很多事情，我想他是这么称呼它们的。我不确定甚至他可能都不会感到那么惊讶。我认为这正是我认为他在20世纪50年代就已经预见的事物的实现。

**Lex Fridman** `[01:51:25]`: I wonder what advice he would give. He got to see the building of the atomic bomb with the Manhattan Project. I&#8217;m sure there&#8217;s interesting stuff that maybe is not talked about enough, maybe some bureaucratic aspect, maybe the influence of politicians, maybe not enough of picking up the phone and talking to people that are called enemies by the said politicians. There might be some deep wisdom that we just may have lost from that time actually.

> **译**：Lex Fridman：`[01:51:25]`：我在想他会给出什么建议。他亲历了通过曼哈顿计划制造原子弹的过程。我相信其中有一些有趣的事情可能没有被充分讨论，也许涉及某些官僚主义方面，也许是政客的影响，也许是缺乏拿起电话与那些被上述政客称为敌人的人进行交流。实际上，我们可能已经丢失了那个时代的一些深刻智慧。

**Demis Hassabis** `[01:51:48]`: Yeah, I&#8217;m sure there is. I read a lot of books for that time as well, Chronicle Time and some brilliant people involved. But I agree with you. I think maybe there needs to be more dialogue and understanding. I hope we can learn from those times. I think the difference here is that the AI has so many, it&#8217;s a multi-use technology. Obviously we&#8217;re trying to do things like solve all diseases, help with energy and scarcity, these incredible things. This is why all of us and myself, I started on this journey 30 plus years ago. But of course there are risks too. And probably Von Neumann, my guess is he foresaw both. And I think he said, I think it&#8217;s to his wife, that computers would be even more impactful in the world. And as we just discussed, I think that&#8217;s right. I think it&#8217;s going to be 10 times at least of the Industrial Revolution. So I think he&#8217;s right. So I think he would&#8217;ve been, I imagine, fascinated by where we are now.

> **译**：Demis Hassabis：没错，我确信是这样。那时我也读了很多书，关于那个时代的编年史，其中涉及一些才华横溢的人物。但我同意你的看法，我认为也许需要更多的对话与理解。我希望我们能从中吸取教训。这里的不同之处在于，AI 是一项用途极其广泛的技术。显然，我们正试图做一些事情，比如攻克所有疾病、帮助解决能源和资源短缺问题，这些都是不可思议的成就。这就是为什么我们所有人以及我自己，在 30 多年前踏上了这段旅程。但当然，这也伴随着风险。我猜冯·诺依曼很可能两者都预见到了。我想他曾对他的妻子说过，计算机将在世界上产生更大的影响。正如我们刚刚讨论的那样，我认为这是对的。我认为它将是工业革命影响的至少 10 倍。所以我觉得他是对的。我想象他会对我们现在所处的位置感到着迷。

**Lex Fridman** `[01:52:53]`: And I think one of the, maybe you can correct me, but one of the takeaways from the book is that reason, as said in the book, Mad Dreams of Reason, it&#8217;s not enough for guiding humanity as we build these super powerful technology. That there&#8217;s something else. There&#8217;s also a religious component, whatever God, whatever religion gives, it pulls at something in the human spirit that raw cold reason doesn&#8217;t give us.

> **译**：Lex Fridman：我想其中一个——也许你可以纠正我——从书中得到的启示之一是，正如书名《理性的疯狂梦想》中所说的那样，在我们构建这些超级强大的技术时，仅仅靠理性是不够来引导人类的。还有别的因素。其中还有一个宗教成分，无论上帝或任何宗教带来什么，它都在拨动人类精神中某种纯粹冷酷的理性所无法给予我们的心弦。

**Demis Hassabis** `[01:53:22]`: And I agree with that. I think we need to approach it with whatever you want to call it, a spiritual dimension or humanist dimension. Doesn&#8217;t have to be to do with religion, but this idea of a soul, what makes us human, this spark that we have, perhaps it&#8217;s to do with consciousness when we finally understand that, I think that has to be at the heart of the endeavor. And technology, I&#8217;ve always seen technology as the enabler, the tools that enable us to flourish and to understand more about the world. And I&#8217;m with Feynman on this, and he used to always talk about science and art being companions. You can understand it from both sides, the beauty of a flower, how beautiful it is, and also understand why the colors of the flower evolve like that. That just makes it more beautiful, just the intrinsic beauty of the flower.

> **译**：Demis Hassabis：我对此表示赞同。我认为我们需要以某种维度来对待它，无论你称之为精神维度还是人文维度。它不一定非得与宗教有关，而是关于灵魂的概念、是什么让我们成为人类、我们身上拥有的这种火花——当我们最终理解这一点时，我认为这必须成为这项事业的核心。而且我一直将技术视为赋能器，是让我们能够繁荣发展并更多地了解世界的工具。在这方面我和费曼持相同观点，他过去常常谈论科学与艺术是伴侣。你可以从两方面去理解它：一朵花的艳丽，它是多么美丽，同时也能理解为什么花的颜色会这样演化。这只会让它变得更加美丽，纯粹是花朵本身的内在美。

**** `[01:54:10]`: I&#8217;ve always seen it like that. And maybe in the Renaissance times, the great discoverers then, people like Da Vinci, I don&#8217;t think he saw any difference between science and art and perhaps religion. Everything was, it&#8217;s just part of being human and being inspired about the world around us. And that&#8217;s the philosophy I tried to take. And one of my favorite philosophers is Spinoza. And I think he combined that all very well, this idea of trying to understand the universe and understanding our place in it. And that was his way of understanding religion. And I think that&#8217;s quite beautiful. And for me, all of these things are related, interrelated, the technology and what it means to be human.

**** `[01:54:53]`: And I think it&#8217;s very important though that we remember that as when we&#8217;re immersed in the technology and the research, I think a lot of researchers that I see in our field are a little bit too narrow and only understand the technology. And I think also that&#8217;s why it&#8217;s important for this to be debated by society at large. I&#8217;m very supportive of things like the AI summits that will happen and governments understanding it. And I think that&#8217;s one good thing about the chatbot era and the product era of AI is that everyday person can actually feel and interact with cutting edge AI and feel it for themselves.

**Lex Fridman** `[01:55:30]`: Yeah, because they force the technologists to have the human conversation. Yeah, for sure.

> **译**：Lex Fridman：是的，因为它们迫使技术专家进行人性化的对话。确实如此。

**Demis Hassabis** `[01:55:30]`: Yeah.

> **译**：Demis Hassabis：对的。

**Lex Fridman** `[01:55:35]`: That&#8217;s the hopeful aspect of it, like you said, it&#8217;s a dual use technology that we&#8217;re forcefully integrating the entire humanity into it, into the discussion about AI because ultimately AI, AGI will be used for things that states use technologies for, which is conflict and so on. And the more we integrate humans into this picture by having chats with them, the more we will guide.

> **译**：Lex Fridman：这就是充满希望的一面，就像你说的，这是一项双用途技术，我们正在强力将整个人类融入其中，融入关于 AI 的讨论中，因为最终 AGI 将被用于国家使用技术所涉及的领域，也就是冲突等等。我们通过与人类交谈将他们越多地融入这幅图景中，我们就越能加以引导。

**Demis Hassabis** `[01:56:01]`: Yeah, be able to adapt, society will be able to adapt to these technologies we&#8217;ve always done in the past with the incredible technologies we&#8217;ve invented in the past.

> **译**：Demis Hassabis：是的，能够去适应，社会将能够适应这些技术，就像我们过去对过去发明过的那些不可思议的技术所做的一样。

**Lex Fridman** `[01:56:10]`: Do you think there will be something like a Manhattan Project where there will be an escalation of the power of this technology and states in their old way of thinking, we&#8217;ll try to use it as weapons technologies and there will be this escalation?

> **译**：Lex Fridman：你认为会发生类似曼哈顿计划的事情吗？即这项技术的威力不断升级，国家会以老旧的思维方式试图将其用作武器技术，从而导致这种升级？

**Demis Hassabis** `[01:56:27]`: I hope not. I think that would be very dangerous to do. And I think also not the right use of the technology. I hope we&#8217;ll end up with something more collaborative if needed, more like a CERN project where it&#8217;s research-focused and the best minds in the world come together to carefully complete the final steps and make sure it&#8217;s responsibly done before deploying it to the world. We&#8217;ll see. It&#8217;s difficult with the current geopolitical climate, I think, to see cooperation, but things can change. And I think at least on the scientific level, it&#8217;s important for the researchers to keep in touch and keep close to each other at least on those kinds of topics.

> **译**：Demis Hassabis：我希望不会。我认为那样做非常危险，而且也不是对该技术的正确使用。我希望如果需要的话，最终能实现更具协作性的成果，更像是一个以研究为中心的 CERN（欧洲核子研究组织）项目，由全球最聪明的头脑汇聚一堂，谨慎地完成最后几步，并确保在向世界部署之前负责任地完成。我们会拭目以待。我认为在当前的温和地缘政治气候下，要看到合作很困难，但情况是会改变的。而且我认为至少在科学层面，研究人员保持联系并在这些类别的课题上保持紧密是非常重要的。

**Lex Fridman** `[01:57:17]`: And I personally believe on the education side and immigration side, it would be great if both directions, people from the West immigrated to China and China, back. There is some family human aspect of people just intermixing and thereby those ties grow strong. So you can&#8217;t divide against each other, this old school way of thinking. And so multicultural, multidisciplinary research teams working on scientific questions, that&#8217;s like the hope. Don&#8217;t let the leaders that are warmongers divide us. I think science is the ultimately really beautiful connector.

> **译**：Lex Fridman：我个人认为，在教育和移民方面，如果双向人员流动——西方人移民到中国，以及中国人移居西方——那就太好了。这其中有一种人际交往的家庭情感层面，人们只是互相融合，从而使这些纽带变得牢固。这样你就无法彼此对立，摆脱这种老派的思维方式。因此，多元文化、多学科的研究团队共同致力于科学问题，这就是希望所在。不要让好战的领导者分裂我们。我认为科学最终是真正美丽的连接器。

**Demis Hassabis** `[01:57:55]`: Yeah, science has always been, I think, quite a very collaborative endeavor and scientists know that it&#8217;s a collective endeavor as well, and we can all learn from each other. So perhaps it could be a vector to get a bit of cooperation.

> **译**：Demis Hassabis：是的，我认为科学一直是一项非常具合作性的事业，科学家们也知道这是一项集体事业，我们都可以互相学习。因此，它或许可以成为促进一定程度合作的载体。

## p(doom)

**Lex Fridman** `[01:58:08]`: Ridiculous question, what&#8217;s your P-Doom? Probability of the human civilization destroys itself?

> **译**：Lex Fridman：一个荒谬的问题，你的 P-Doom（人类毁灭概率）是多少？人类文明自我毁灭的概率是多少？

**Demis Hassabis** `[01:58:14]`: Well, look, I don&#8217;t have a P-Doom number. The reason I don&#8217;t is because I think it would imply a level of precision that is not there. So I don&#8217;t know how people are getting their P-Doom numbers. I think it&#8217;s a little bit of ridiculous notion because what I would say is it&#8217;s definitely non-zero and it&#8217;s probably non-negligible. So that in itself is pretty sobering. And my view is it&#8217;s just hugely uncertain what these technologies are going to be able to do, how fast are they going to take off, how controllable are they going to be. Some things may turn out to be, and hopefully way easier than we thought, but it may be there&#8217;s some really hard problems that are harder than we guessed today, and I think we don&#8217;t know that for sure. And so under those conditions of a lot of uncertainty, but huge stakes both ways.

> **译**：Demis Hassabis：好吧，你看，我没有一个 P-Doom 的具体数字。我之所以没有，是因为我认为那会暗示一种根本不存在的精确度。所以我不知道人们是怎么得出他们的 P-Doom 数字的。我认为这是一个有点荒谬的概念，因为我想说的是，它绝对不是零，而且可能是不容忽视的。所以光是这一点就相当清醒。我的观点是，这些技术究竟能做些什么、它们的腾飞速度有多快、它们的受控程度如何，充满了巨大的不确定性。有些事情结果可能会比我们想象的要容易得多，但也有可能存在一些比我们今天猜测的更难的真正难题，我认为我们对此并不完全确定。因此，在充满高度不确定性、但两端都牵涉巨大赌注的情况下……

**** `[01:59:09]`: On the one hand, we could solve all diseases, energy problems, the scarcity problem, and then travel to the stars and conscious of the stars and maximum human flourishing. On the other hand, is these P-Doom scenarios. So given the uncertainty around it and the importance of it, it&#8217;s clear to me the only rational, sensible approach is to proceed with cautious optimism. So we want the benefits of course, and all of the amazing things that AI can bring. And actually, I would be really worried for humanity given the other challenges that we have, climate, aging, resources, all of that if I didn&#8217;t know something like AI was coming down the line. How would we solve all those other problems? I think it&#8217;s hard. So I think it could be amazingly transformative for good. But on the other hand, there are these risks that we know are there.

**Demis Hassabis** `[02:00:00]`: But on the other hand, there are these risks that we know are there, but we can&#8217;t quite quantify. So the best thing to do is to use the scientific method to do more research to try and more precisely define those risks and of course address them. And I think that&#8217;s what we&#8217;re doing. I think there probably needs to be 10 times more effort of that than there is now as we are getting closer and closer to the AGI line.

> **译**：Demis Hassabis：但另一方面，有些风险是我们知道存在的，但又无法完全量化。因此，最好的做法是利用科学方法进行更多研究，试图更准确地定义这些风险，并当然去解决它们。我认为这正是我们正在做的。随着我们越来越接近 AGI 的临界线，我认为这方面的努力可能需要比现在增加十倍。

**Lex Fridman** `[02:00:27]`: What would be the source of worry for you more? Would it be human-caused or AI, AGI caused? Are humans abusing that technology versus AGI itself through mechanism that you&#8217;ve spoken about, which is fascinating, deception or this kind of stuff getting better and better and better secretly and then escapes?

> **译**：Lex Fridman：对你来说，更令人担忧的来源会是什么？是人类造成的，还是 AI 或 AGI 造成的？是人类滥用该技术，还是 AGI 本身通过你所谈论的那种迷人机制——例如欺骗，或者这种事情在暗中变得越来越好然后逃逸？

**Demis Hassabis** `[02:00:45]`: I think they operate over different timescales and they&#8217;re equally important to address. So there&#8217;s just the common garden variety of bad actors using new technology, in this case, general purpose technology and repurposing it for harmful end. And that&#8217;s a huge risk and I think that has a lot of complications because generally I&#8217;m in huge favor of open science and open source, and in fact, we did it with all our science projects like AlphaFold and all of those things for the benefit of the scientific community. But how does one restrict bad actors access to these powerful systems, whether they&#8217;re individuals or even rogue states, but enable access at the same time to good actors to maximally build on top of? It&#8217;s pretty tricky problem that I&#8217;ve not heard a clear solution to. So there&#8217;s the bad actor use case problem, and then there&#8217;s obviously, as the systems become more agentic and closer to AGI and more autonomous, how do we ensure the guardrails and they stick to what we want them to do and under our control?

> **译**：德米斯·哈萨比斯：我认为它们在不同的时间尺度上运作，而且两者都同样重要，需要去应对。一方面是通用危害制造者利用新技术（在这个案例中是通用目的技术）并将其重新用于有害目的的常见老问题。这是一个巨大的风险，我认为这有很多复杂性，因为总的来说我非常赞成开放科学和开源，事实上我们在所有科学项目中都这样做了，比如AlphaFold以及所有这些项目，都是为了科学界的利益。但是，如何既能限制恶意使用者（无论是个人甚至是流氓国家）访问这些强大系统，同时又能让正派使用者访问并在其基础之上最大程度地构建？这是一个非常棘手的问题，我还没有听到清晰的解决方案。所以存在恶意使用案例的问题，然后显然，随着系统变得越来越具代理性、越来越接近AGI且越来越自主，我们如何确保防护栏发挥作用，并使它们坚持我们所希望它们做的事情并在我们的控制之下？

**Lex Fridman** `[02:01:52]`: Yeah, I tend to, maybe my mind is limited, worry more about the humans, so the bad actors. And there it could be in part how do you not put destructive technology in the hands of bad actors, but in another part from, again, geopolitical technology perspective, how do you reduce the number of bad actors in the world? That&#8217;s also an interesting human problem.

> **译**：莱克斯·弗里德曼：是的，我倾向于——也许我的思维有限——更多地担心人类，也就是恶意使用者。在这其中，部分问题在于如何不让破坏性技术落入恶意使用者手中；但从另一个角度来看，再次从地缘政治技术的角度来看，如何减少世界上恶意使用者的数量？这也是一个有趣的人类问题。

**Demis Hassabis** `[02:02:14]`: Yeah, it&#8217;s a hard problem. I mean, look, we can maybe also use the technology itself to help early warning on some of the bad actor use cases, right? Whether that&#8217;s bio or nuclear or whatever it is, AI could be potentially helpful there as long as the AI that you&#8217;re using is itself reliable, right? So it&#8217;s a sort of interlocking problem and that&#8217;s what makes it very tricky. And again, it may require some agreement internationally, at least between China and the U.S. of some basic standards. Right.

> **译**：德米斯·哈萨比斯：是的，这是一个难题。我的意思是，看，我们或许也可以利用技术本身来帮助对某些恶意使用案例进行早期预警，对吧？无论是生物、核能还是其他什么，AI都可能在那方面发挥潜在的帮助，只要你使用的AI本身是可靠的，对吧？所以这是一个相互交织的问题，这正是它非常棘手的原因。再说一次，这可能需要一些国际间的协议，至少在中美之间就一些基本标准达成一致。对吧。

## Humanity

**Lex Fridman** `[02:02:50]`: I have to ask you about the book, The Maniac. There&#8217;s the hand of God moment, Lee Sedol&#8217;s move 78 that perhaps the last time a human did a move of pure human genius and beat AlphaGo or broke its brain.

> **译**：莱克斯·弗里德曼：我必须问你关于那本书《超智版图》（The Maniac）的事情。那里有上帝之手的那一刻，李世石的第78手，那或许是人类最后一次做出纯粹人类天才之举并击败AlphaGo或打破其大脑。

**Demis Hassabis** `[02:03:08]`: Yes.

> **译**：德米斯·哈萨比斯：是的。

**Lex Fridman** `[02:03:08]`: Sorry to anthropomorphize, but it&#8217;s an interesting moment because I think in so many domains it will keep happening.

> **译**：莱克斯·弗里德曼：抱歉拟人化了，但这是一个有趣的时刻，因为我认为在如此多的领域中，这种情况将不断发生。

**Demis Hassabis** `[02:03:14]`: Yeah, it&#8217;s a special moment and it was great for Lee Sedol. I think it&#8217;s in a way they were inspiring each other. We as a team were inspired by Lee Sedol&#8217;s brilliance and nobleness. Then maybe he got inspired by what AlphaGo was doing to then conjure this incredible inspirational moment, captured very well in the documentary about it. And I think that&#8217;ll continue in many domains where there&#8217;s this, at least again for the foreseeable future, of the humans bringing in their ingenuity and asking the right question, let&#8217;s say, and then utilizing these tools in a way that then cracks a problem.

> **译**：德米斯·哈萨比斯：是的，这是一个特殊的时刻，对李世石来说太棒了。我认为在某种程度上，他们是在互相启发。我们作为团队受到了李世石的光芒和高贵品质的启发；然后也许他受到了AlphaGo所做事情的启发，从而创造了这个令人难以置信的鼓舞人心的时刻，关于它的纪录片非常完美地捕捉到了这一点。我认为在许多领域这将继续下去，在可预见的未来，人类至少会带入他们的聪明才智并提出正确的问题，然后以某种方式利用这些工具来攻克一个问题。

**Lex Fridman** `[02:03:58]`: Yeah. As the AI become smarter and smarter, one of the interesting questions we can ask ourselves is what makes humans special? It does feel perhaps biased that we humans are deeply special. I don&#8217;t know if it&#8217;s our intelligence, it could be something else, that other thing that&#8217;s outside the mad dreams of reason.

> **译**：莱克斯·弗里德曼：是的。随着AI变得越来越聪明，我们可以问自己的有趣问题之一是：是什么让人类变得特别？我们人类感到自己深深地特别，这或许带有偏见。我不知道这是否是我们的智能，可能是其他东西，是理性疯狂梦想之外的另一种东西。

**Demis Hassabis** `[02:04:20]`: I think that&#8217;s what I&#8217;ve always imagined when I was a kid and starting on this journey of I was of course fascinated by things like consciousness, did a neuroscience PhD to look at how the brain works, especially imagination and memory. I focused on the hippocampus and it&#8217;s sort of going to be interesting. I always thought the best way, of course, one can philosophize about it and have thought experiments and maybe even do actual experiments like you do in neuroscience on real brains. But in the end, I always imagine that building AI, a kind of intelligent artifact, and then comparing that to the human mind and seeing what the differences were would be the best way to uncover what&#8217;s special about the human mind, if indeed there is anything special.

> **译**：德米斯·哈萨比斯：我想这正是我小时候想象的，当我开始这段旅程时，我当然对意识之类的事情着迷，读了神经科学博士以研究大脑如何工作，尤其是想象力和记忆。我专注于海马体，这将会很有趣。我一直认为，最好的方式——当然人们可以对此进行哲学思考并做思想实验，甚至像你在神经科学中对真实大脑所做的那样做实际的实验——但最终，我总是想象构建AI、一种智能人工制品，然后将其与人类心灵进行对比并观察差异，将是揭开人类心灵特殊之处（如果确实有什么特别之处的话）的最佳途径。

**** `[02:05:00]`: And I suspect there probably is, but it&#8217;s going to be hard to&#8230; I think this journey we&#8217;re on will help us understand that and define that. And there may be a difference between carbon based substrates that we are and silicon ones when they process information. One of the best definitions I like of consciousness is it&#8217;s the way information feels when we process it, right?

**Lex Fridman** `[02:05:22]`: Yeah.

> **译**：莱克斯·弗里德曼：是的。

**Demis Hassabis** `[02:05:24]`: It could be. I mean, it&#8217;s not a very helpful scientific explanation, but I think it&#8217;s kind of interesting intuitive one. And so on this journey, this scientific journey we&#8217;re on will I think help uncover that mystery.

> **译**：德米斯·哈萨比斯：有可能。我的意思是，这不是一个很有帮助的科学解释，但我认为这是一个非常有趣的直观解释。因此，在我们踏上的这段旅程中，这场科学之旅我认为将有助于揭开这个谜团。

**Lex Fridman** `[02:05:36]`: Yeah. What I cannot create, I do not understand. That&#8217;s somebody you deeply admire, Richard Feynman, like you mentioned. You also reach for the Wigner&#8217;s dreams of universality that he saw in constrained domains, but also broadly generally in mathematics and so on. So many aspects on which you&#8217;re pushing towards not to start trouble at the end, but Roger Penrose.

> **译**：莱克斯·弗里德曼：是的。“凡我不能创造的，我皆不理解。”那是你深表钦佩的理查德·费曼，就像你提到过的。你也触及了维格纳的普遍性梦想，他在受约束的领域中看到了这一点，同时也广泛、普遍地在数学等领域中看到。你在许多方面推进的方向——不是为了在最后挑起事端——但还有罗杰·彭罗斯。

## Consciousness and quantum computation

**Demis Hassabis** `[02:06:00]`: Yes. Okay.

> **译**：德米斯·哈萨比斯：是的。好的。

**Lex Fridman** `[02:06:04]`: So do you think consciousness, there&#8217;s this hard problem of consciousness, how information feels. Do you think consciousness, first of all, is a computation? And if is, if it&#8217;s information processing, like you said, everything is, is it something that could be modeled by a classical computer?

> **译**：莱克斯·弗里德曼：那么你认为意识——这里存在关于意识的难题，即信息是如何产生感受的——你认为意识首先是一种计算吗？如果是的话，如果它是信息处理，就像你说的，万物皆是，那么它是一种可以由经典计算机建模的东西吗？

**Demis Hassabis** `[02:06:23]`: Yeah.

> **译**：德米斯·哈萨比斯：是的。

**Lex Fridman** `[02:06:24]`: Or is it a quantum mechanical in nature?

> **译**：莱克斯·弗里德曼：还是说它本质上是量子力学的？

**Demis Hassabis** `[02:06:26]`: Well, look, Penrose is an amazing thinker, one of the greatest of the modern era, and we&#8217;ve had a lot of discussions about this. Of course, we cordially disagree, which is I feel like&#8230; I mean, he collaborated with a lot of good neuroscientists to see if he could find mechanisms for quantum mechanics behavior in the brain. And to my knowledge, they haven&#8217;t found anything convincing yet. So my betting is that it&#8217;s mostly it is just classical computing that&#8217;s going on in the brain, which suggests that all the phenomena are modelable or mimicable by a classical computer. But we&#8217;ll see. There may be this final mysterious things of the feeling of consciousness, the qualia, these kinds of things that philosophers debate where it&#8217;s unique to the substrate.

> **译**：德米斯·哈萨比斯：嗯，你看，彭罗斯是一位了不起的思想家，是现代最伟大的思想家之一，我们对此进行过很多讨论。当然，我们亲切地存在分歧，我觉得……我的意思是，他与许多优秀的神经科学家合作，看是否能在大脑中找到量子力学行为的机制。据我所知，他们还没有找到任何令人信服的东西。因此，我的押注是，大脑中发生的主要是经典计算，这表明所有现象都可以由经典计算机建模或模仿。但我们会看到的。可能存在意识感受、感觉质（qualia）等这些哲学家们争论的最终神秘事物，它们是该基底所特有的。

**** `[02:07:12]`: We may even come towards understanding that when if we do things like neural link or have neural interfaces to the AI systems, which I think we probably will eventually, maybe to keep up with the AI systems, we might actually be able to feel for ourselves what it&#8217;s like to compute on silicon, right? And maybe that will tell us. So I think it&#8217;s going to be interesting. I had a debate once with the late Daniel Dennett about why do we think each other are conscious? Okay, so it&#8217;s for two reasons. One is you&#8217;re exhibiting the same behavior that I am. So that&#8217;s one thing. Behaviorally you seem like a conscious being if I am.

**** `[02:07:49]`: But the second thing which is often overlooked is that we&#8217;re running on the same substrate. So if you&#8217;re behaving in the same way and we&#8217;re running on the same substrate, it&#8217;s most parsimonious to assume you&#8217;re feeling the same experience that I&#8217;m feeling. But with an AI that&#8217;s on silicon, we won&#8217;t be able to rely on the second part, even if it exhibits the first part, that behavior looks like a behavior of a conscious being. It might even claim it is, but we wouldn&#8217;t know how it actually felt and it probably couldn&#8217;t know what we felt, at least in the first stages. Maybe when we get to superintelligence and the technologies that builds, perhaps we&#8217;ll be able to bridge that.

**Lex Fridman** `[02:08:26]`: No, I mean that&#8217;s a huge test for radical empathy is to empathize with a different substrate.

> **译**：莱克斯·弗里德曼：不，我的意思是，对于激进同理心来说，这是一个巨大的考验，那就是去与一种不同的基底产生同理心。

**Demis Hassabis** `[02:08:32]`: Right. Exactly. We&#8217;ve never had to confront that before.

> **译**：德米斯·哈萨比斯：对。没错。我们以前从未需要面对过这一点。

**Lex Fridman** `[02:08:36]`: Yeah. So maybe through brain computer interfaces be able to truly empathize what it feels like to be a computer, to compute.

> **译**：莱克斯·弗里德曼：是的。所以也许通过脑机接口，能够真正去同理身为一台计算机、去进行计算是什么感觉。

**Demis Hassabis** `[02:08:42]`: Well, for information to be computed not on a carbon system.

> **译**：德米斯·哈萨比斯：嗯，是指信息不是在碳基系统上进行计算。

**Lex Fridman** `[02:08:46]`: I mean, that&#8217;s deeply&#8230; Some people kind of think about that with plants, with other life forms which are different.

> **译**：莱克斯·弗里德曼：我的意思是，那是非常……有些人对植物、对其他不同的生命形式也有过这种想法。

**Demis Hassabis** `[02:08:51]`: Yes, it could be exactly.

> **译**：德米斯·哈萨比斯：是的，完全可能。

**Lex Fridman** `[02:08:53]`: Similar substrate, but sufficiently far enough on the evolutionary tree that it requires a radical empathy, but to do that with a computer.

> **译**：莱克斯·弗里德曼：相似的基底，但在进化树上相距足够远，以至于需要一种激进的同理心，但对计算机也要做到这一点。

**Demis Hassabis** `[02:09:02]`: I mean, look, there are animal studies on this. Of course, higher animals like killer whales and dolphins and dogs and monkeys, they have some, and elephants, they have some aspects certainly of consciousness, right? Even though they might not be that smart on an IQ sense. So we can already empathize with that and maybe even some of our systems one day, like we built this thing called DolphinGemma, which a version of our system was trained on dolphin and whale sounds, and maybe we&#8217;ll be able to build an interpreter or translator at some point which would be pretty cool.

> **译**：德米斯·哈萨比斯：我的意思是，你看，这方面有动物实验。当然，更高级的动物，比如虎鲸、海豚、狗、猴子和象，它们在某些方面肯定具有某种意识，对吧？尽管它们在智商意义上可能没那么聪明。所以我们已经能够对此产生共情，甚至有一天我们的某些系统也能做到——比如我们开发了一个名为 DolphinGemma 的系统，它训练自海豚和鲸鱼的叫声，也许我们在某个时间点能够建立一个解释器或翻译器，那会非常酷。

**Lex Fridman** `[02:09:35]`: What gives you hope for the future of human civilization?

> **译**：莱克斯·弗里德曼：是什么让你对人类文明的未来充满希望？

**Demis Hassabis** `[02:09:38]`: Well, what gives me hope is that I think our almost limitless ingenuity, first of all. I think the best of us and the best human minds are incredible. And I love meeting and watching any human that&#8217;s the top of their game, whether that&#8217;s sport or science or art, it&#8217;s just nothing more wonderful than that, seeing them in their element in flow. I think it&#8217;s almost limitless. Our brains are general systems, intelligent systems, so I think it&#8217;s almost limitless what we can potentially do with them. And then the other thing is our extreme adaptability. I think it&#8217;s going to be okay in terms of there&#8217;s going to be a lot of change, but look where we are now without effectively our hunter-gatherer brains.

> **译**：德米斯·哈萨比斯：嗯，让我充满希望的是，首先我认为我们近乎无限的创造力。我认为我们当中最优秀的人和最优秀的人类头脑是不可思议的。我喜欢结识并观看任何处于巅峰状态的人类，无论是体育、科学还是艺术，没有什么比这更美妙的了，看着他们在自己的状态中进入心流。我认为这是近乎无限的。我们的大脑是通用系统、智能系统，所以我认为我们用它们能够做到的事情几乎是无限的。另一件事是我们极强的适应能力。我认为从将会有很多变化这一点来看，一切都会没问题的，但看看我们现在所处的位置，没有我们的猎人采集者大脑，我们怎么可能走到今天。

**** `[02:10:24]`: How is it we can cope with the modern world, right? Flying on planes, doing podcasts, playing computer games and virtual simulations. I mean, it&#8217;s already mind blowing given that our mind was developed for hunting buffaloes on the tundra. And so I think this is just the next step, and it&#8217;s actually kind of interesting to see how society&#8217;s already adapted to this mind blowing AI technology we have today already. It&#8217;s sort of like, &#8220;Oh, I talked to chat bots. Totally fine.&#8221;

**Lex Fridman** `[02:10:54]`: And it&#8217;s very possible that this very podcast activity, which I&#8217;m here for, will be completely replaced by AI. I&#8217;m very replaceable and I&#8217;m waiting for it.

> **译**：莱克斯·弗里德曼：而且非常有可能，我正在从事的这个播客活动，完全会被人工智能所取代。我非常容易被取代，而且我正拭目以待。

**Demis Hassabis** `[02:11:02]`: Not to the level that you can do it, Lex, I don&#8217;t think.

> **译**：德米斯·哈萨比斯：我觉得达不到你那种水平，莱克斯，我觉得不会。

**Lex Fridman** `[02:11:04]`: Thank you. That&#8217;s what we humans do to each other. We compliment.

> **译**：莱克斯·弗里德曼：谢谢你。这就是我们人类彼此之间做的事情。我们会互相赞美。

**Demis Hassabis** `[02:11:08]`: Exactly.

> **译**：德米斯·哈萨比斯：确实如此。

**Lex Fridman** `[02:11:09]`: All right. And I&#8217;m deeply grateful for us humans to have this infinite capacity for curiosity, adaptability, like you said, and also compassion and ability to love.

> **译**：莱克斯·弗里德曼：好的。我非常感激我们人类拥有这种对好奇心、适应能力的无限潜能，正如你所说，还有同情心和爱的能力。

**Demis Hassabis** `[02:11:18]`: Exactly.

> **译**：德米斯·哈萨比斯：没错。

**Lex Fridman** `[02:11:19]`: All of those human things.

> **译**：莱克斯·弗里德曼：所有这些充满人性色彩的东西。

**Demis Hassabis** `[02:11:19]`: All the things that are deeply human.

> **译**：德米斯·哈萨比斯：所有那些深深植根于人性的东西。

**Lex Fridman** `[02:11:21]`: Well, this is a huge honor, Demis. You are one of the truly special humans in the world. Thank you so much for doing what you do and for talking today.

> **译**：莱克斯·弗里德曼：嗯，这真是巨大的荣幸，德米斯。你是世界上真正特别的人类之一。非常感谢你所做的一切以及今天的交流。

**Demis Hassabis** `[02:11:29]`: Well, thank you very much, Lex.

> **译**：德米斯·哈萨比斯：嗯，非常感谢你，莱克斯。

**Lex Fridman** `[02:11:32]`: Thanks for listening to this conversation with Demis Hassabis. To support this podcast, please check out our sponsors in the description and consider subscribing to this channel. And now let me answer some questions and try to articulate some things I&#8217;ve been thinking about. If you&#8217;d like to submit questions including in audio and video form, go to lexfridman.com/ama. I got a lot of amazing questions, thoughts and requests from folks. I&#8217;ll keep trying to pick some randomly and comment on it at the end of every episode. I got a note on May 21st this year that said, &#8220;Hi, Lex. 20 years ago today, David Foster Wallace delivered his famous This is Water speech at Kenyon College. What do you think of this speech?

> **译**：莱克斯·弗里德曼：感谢收听这场与德米斯·哈萨比斯的对话。为了支持本播客，请查看简介中的赞助商，并考虑订阅本频道。现在让我回答一些问题，并尝试表达一些我一直在思考的事情。如果你想提交包括音频和视频形式在内的提问，请访问 lexfridman.com/ama。我收到了来自朋友们的许多精彩问题、想法和请求。我将继续尝试在每集结束时随机挑选一些并进行评论。我在今年 5 月 21 日收到了一张便条，上面写着：“嗨，莱克斯。20 年前的今天，大卫·福斯特·华莱士在凯尼恩学院发表了他著名的《这是水》演讲。你对这篇演讲怎么看？

## David Foster Wallace

**** `[02:12:21]`: Well, first, I think this is probably one of the greatest and most unique commencement speeches ever given, but of course, I have many favorites, including the one by Steve Jobs. And David Foster Wallace is one of my favorite writers and one of my favorite humans. There&#8217;s a tragic honesty to his work, and it always felt as if he was engaging in a constant battle with his own mind, and the writing, his writing were kind of his notes from the front lines of that battle. Now onto the speech, let me quote some parts. There&#8217;s of course the parable of the fish and the water that goes, there are these two young fish swimming along and they happen to meet an older fish swimming the other way who nods at them and says, &#8220;Morning boys, how&#8217;s the water?&#8221; And the two young fish swim on for a bit and then eventually one of them looks over at the other and goes, &#8220;What the hell is water?&#8221; In the speech, David Foster Wallace goes on to say, &#8220;The point of the fish story is merely that the most obvious important realities are often the ones that are hardest to see and talk about. Stated as an English sentence of course, this is just the banal platitude, but the fact is that in the day to day trenches of adult existence, banal platitudes can have a life or death importance, or so I wish to suggest to you in this dry and lovely morning.&#8221; I have several takeaways from this parable and the speech that follows. First, I think we must question everything, and in particular, the most basic assumptions about our reality, our life, and the very nature of existence, and that this project is a deeply personal one. In some fundamental sense, nobody can really help you in this process of discovery.

**** `[02:14:23]`: The call to action here, I think, from David Foster Wallace as he puts it, is to &#8221; To be just a little less arrogant, to have just a little more critical awareness about myself and my certainties because a huge percentage of the stuff that I tend to be automatically certain of is it turns out totally wrong and deluded.&#8221; All right, back to me. Lex speaking. Second takeaway is that the central spiritual battles of our life are not fought on a mountain top somewhere at a meditation retreat, but it&#8217;s fought in the mundane moments of daily life.

**** `[02:15:08]`: Third takeaway is that we too easily give away our time and attention to the multitude of distractions that the world feeds us, the insatiable black holes of attention. David Foster Wallace&#8217;s call to action in this case is to be deeply aware of the beauty in each moment and to find meaning in the mundane. I often quote David Foster Wallace in his advice that the key to life is to be unborable, and I think this is exactly right. Every moment, every object, every experience when looked at closely enough contains within it infinite richness to explore. And since Demis Hassabis of this very podcast episode and I are such fans of Richard Feynman, allow me to also quote Mr. Feynman on this topic as well.

**** `[02:16:04]`: &#8220;I have a friend who&#8217;s an artist and has sometimes taken a view which I don&#8217;t agree with very well. He&#8217;ll hold up a flower and say, &#8220;Look how beautiful it is,&#8221; and I&#8217;ll agree. Then he says, &#8220;I as an artist can see how beautiful this is, but you as a scientist take this all apart and it becomes a dull thing,&#8221; and I think that&#8217;s kind of nutty. First of all, the beauty that he sees is available to other people and to me too, I believe. Although I may not be quite as refined aesthetically as he is, I can appreciate the beauty of a flower. At the same time, I see much more about the flower than he sees. I could imagine the cells in there, the complicated actions inside which also have beauty. I mean, it&#8217;s not just beauty at this dimension at one centimeter, there&#8217;s also beauty at the smaller dimensions.&#8221;

**** `[02:17:05]`: &#8220;Their inner structure, also the processes, the fact that the colors and the flower evolved in order to attract the insects to pollinate it is interesting. It means that the insects can see the color. It adds a question. Does this aesthetic sense also exist in lower forms? Why is it aesthetic? All kinds of interesting questions, which the science knowledge only adds to the excitement, the mystery, and the awe of a flower. It only adds.&#8221;

**** `[02:17:36]`: All right, back to David Foster Wallace&#8217;s speech. He has a great story in there that I particularly enjoy. It goes, there are these two guys sitting together in a bar in the remote Alaskan wilderness. One of the guys is religious, the other is an atheist, and the two are arguing about the existence of God with that special intensity that comes after about the fourth beer. And the atheist says, &#8220;Look, it&#8217;s not like I don&#8217;t have actual reasons for not believing in God. It&#8217;s not like I haven&#8217;t ever experimented with the whole God and prayer thing. Just last month, I got caught away from the camp in that terrible blizzard, and I was totally lost and I couldn&#8217;t see a thing and it was 50 below. So I tried it. I fell in my knees in the snow and cried out, &#8216;Oh God, if there is a God, I&#8217;m lost in this blizzard and I&#8217;m going to die if you don&#8217;t help me.&#8221;

**** `[02:18:35]`: And now back in the bar, the religious guy looks at the atheist all puzzled, &#8220;Well, then you must believe now?&#8221; he says, &#8220;After all, there you are, alive.&#8221; The atheist just rolls his eyes. &#8220;No, man. All that happened was a couple of Eskimos happened to be wandering by and showed me the way back to the camp.&#8221; All this, I think, teaches us that everything is a matter of perspective and that wisdom may arrive if we have the humility to keep shifting and expanding our perspective on the world. Thank you for allowing me to talk a bit about David Foster Wallace. He&#8217;s one of my favorite writers and he&#8217;s a beautiful soul.

## Education and research

**** `[02:19:20]`: If I may, one more thing I wanted to briefly comment on. I find myself to be in this strange position of getting attacked online often from all sides, including being lied about sometimes through selective misrepresentation, but often through downright lies. I don&#8217;t know how else to put it. This all breaks my heart, frankly, but I&#8217;ve come to understand that it&#8217;s the way of the internet and the cost of the path I&#8217;ve chosen. There&#8217;s been days when it&#8217;s been rough on me mentally. It&#8217;s not fun being lied about, especially when it&#8217;s about things that are usually for a long time have been a source of happiness and joy for me. But again, that&#8217;s life.

**** `[02:20:04]`: I&#8217;ll continue exploring the world of people and ideas with empathy and rigor, wearing my heart on my sleeve as much as I can. For me, that&#8217;s the only way to live. Anyway, a common attack on me is about my time at MIT and Drexel, two great universities I love and have tremendous respect for. Since a bunch of lies have accumulated online about me on these topics, to a sad and at times hilarious degree, I thought I would once more state the obvious facts about my bio for the small number of you who may care. TLDR, two things. First, as I say often, including in a recent podcast episode that somehow was listened to by many millions of people, I proudly went to Drexel University for my bachelor&#8217;s, master&#8217;s, and doctorate degrees.

**** `[02:20:59]`: Second, I am a research scientist at MIT and have been there in a paid research position for the last 10 years. Allow me to elaborate a bit more on these two things now, but please skip if this is not at all interesting. So like I said, a common attack on me is that I have no real affiliation with MIT. The accusation, I guess, is that I&#8217;m falsely claiming an MIT affiliation because I taught a lecture there once. Nope, that accusation against me is a complete lie. I have been at MIT for over 10 years in a paid research position from 2015 to today. To be extra clear, I&#8217;m a research scientist at MIT working in LIDS, the Laboratory for Information and Decision Systems in the College of Computing. For now, since I&#8217;m still at MIT, you can see me in the directory and on the various lab pages.

**** `[02:22:05]`: I have indeed given many lectures at MIT over the years, a small fraction of which I posted online. Teaching for me always has been just for fun and not part of my research work. I personally think I suck at it, but I have always learned and grown from the experience. It&#8217;s like Feynman spoke about, if you want to understand something deeply, it&#8217;s good to try to teach it. But like I said, my main focus has always been on research. I published many peer-reviewed papers that you can see in my Google Scholar profile. For my first four years at MIT, I worked extremely intensively. Most weeks were 80 to 100-hour work weeks. After that, in 2019, I still kept my research scientist position, but I split my time taking a leap to pursue projects in AI and robotics outside MIT and to dedicate a lot of focus to the podcast.

**** `[02:23:03]`: As I&#8217;ve said, I&#8217;ve been continuously surprised just how many hours preparing for an episode takes. There are many episodes of the podcast for which I have to read, write, and think for 100, 200 or more hours across multiple weeks and months. Since 2020, I have not actively published research papers. Just like the podcast, I think it&#8217;s something that&#8217;s a serious full-time effort. But not publishing and doing full-time research has been eating at me because I love research and I love programming and building systems that test out interesting technical ideas, especially in the context of human-AI or human-robot interaction. I hope to change this in the coming months and years.

**** `[02:23:52]`: What I&#8217;ve come to realize about myself is if I don&#8217;t publish or if I don&#8217;t launch systems that people use, I definitely feel like a piece of me is missing. It legitimately is a source of happiness for me. Anyway, I&#8217;m proud of my time at MIT. I was and am constantly surrounded by people much smarter than me, many of whom have become lifelong colleagues and friends. MIT is a place I go to escape the world, to focus on exploring fascinating questions at the cutting edge of science and engineering. This, again, makes me truly happy and it does hit pretty hard on a psychological level when I&#8217;m getting attacked over this. Perhaps I&#8217;m doing something wrong. If I am, I will try to do better.

**** `[02:24:43]`: In all this discussion of academic work, I hope you know that I don&#8217;t ever mean to say that I&#8217;m an expert at anything. In the podcast and in my private life, I don&#8217;t claim to be smart. In fact, I often call myself an idiot and mean it. I try to make fun of myself as much as possible, and in general to celebrate others instead. Now to talk about Drexel University, which I also love, am proud of and am deeply grateful for my time there. As I said, I went to Drexel for my bachelor&#8217;s, master&#8217;s, and doctorate degrees in computer science and electrical engineering. I&#8217;ve talked about Drexel many times, including, as I mentioned, at the end of a recent podcast, the Donald Trump episode. funny enough, that was listened to by many millions of people where I answered a question about graduate school and explained my own journey at Drexel and how grateful I am for it.

**** `[02:25:46]`: If it&#8217;s at all interesting to you, please go listen to the end of that episode or watch the related clip. At Drexel, I met and worked with many brilliant researchers and mentors from whom I&#8217;ve learned a lot about engineering, science and life. There are many valuable things I gained from my time at Drexel. First, I took a large number of very difficult math and theoretical computer science courses. They taught me how to think deeply and rigorously, and also how to work hard and not give up even if it feels like I&#8217;m too dumb to find a solution to a technical problem.

**** `[02:26:21]`: Second, I programmed a lot during that time, mostly C, C++. I programmed robots, optimization algorithms, computer vision systems, wireless network protocols, multimodal machine learning systems, and all kinds of simulations of physical systems. This is where I really developed a love for programming, including, yes, Emacs And the Kinesis keyboard. I also, during that time, read a lot, I played a lot of guitar, wrote a lot of crappy poetry, and trained a lot in judo and jiu-jitsu, which I cannot sing enough praises to. Jiu-jitsu humbled me on a daily basis throughout my twenties, and it still does to this very day whenever I get a chance to train.

**** `[02:27:13]`: Anyway, I hope that the folks who occasionally get swept up in the chanting online crowds that want to tear down others don&#8217;t lose themselves in it too much. In the end, I still think there&#8217;s more good than bad in people. But we&#8217;re all each of us a mixed bag. I know I am very much flawed. I speak awkwardly. I sometimes say stupid shit. I can get irrationally emotional. I can be too much of a dick when I should be kind. I can lose myself in a biased rabbit hole before I wake up to the bigger, more accurate picture of reality. I&#8217;m human and so are you for better or for worse, and I do still believe we&#8217;re in this whole beautiful mess together. I love you all.

## About Lex Fridman
