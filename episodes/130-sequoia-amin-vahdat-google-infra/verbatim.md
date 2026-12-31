# Google's AI Infrastructure Chief, Amin Vahdat, on the Physics & Economics of Frontier AI · 100% 完整逐字稿（英文原声实录）

> **原视频**：[YouTube 原片](https://www.youtube.com/watch?v=bGph8GwB3Sk) · 节目 *Sequoia Training Data* · 时长约 `1 小时 4 分钟` · 原发布 `2026-10-06`
>
> **实录说明**：本页完整保留 *Sequoia Training Data* 官方播客原声逐句转写（零删节，共 782 条带时间戳语句；注：播客音频若含少量开场/中插口播，与 YouTube 视频时间轴可能存在数秒至数分钟偏移）。点击任意 `[MM:SS]` 可直接定位播放，上方支持关键词高亮检索及 `中英对照 / 仅中文 / 仅英文` 切换。中文核心提炼见 [[tab:digest|精华摘要]]，深度图文精编见 [[tab:transcript|精编文稿]]，人物与术语索引见 [[tab:glossary|人物与术语]]。

## 第 1 节（00:00 – 00:15）

<figure>
  <img src="assets/cover.jpg" alt="Sequoia Training Data 访谈现场：Google's AI Infrastructure Chief, Amin V">
  <figcaption>演播室现场实景：<strong>Sequoia Training Data · Google's AI Infrastructure Chief, Amin Vahdat, on the P</strong></figcaption>
</figure>

[00:00](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=0s) In hardware, again, as you know, there is this opportunity where the more you specialize to a particular workload, the less flexible it is, the faster, the more power efficient, the hardware is going to be. So it is this art, and it's this projection of what are you designing to, and how persistent is that workload? In other words, if it's gonna go away after a month or 2 months or 3 months, even if it's big for those 3 months, you got a really narrow window to intercept it. So it has to be somewhat durable. And you have to be able to project exactly what win you can get for specializing to it.

> **译**：在硬件领域，正如你所知，始终存在这样一个权衡机会：你针对特定工作负载的专用化程度越高，硬件的灵活性就越低，但速度就会越快、能效也会越高。因此这既是一门艺术，也是对未来的预判——你究竟在为怎样的负载进行设计，这种工作负载又能持续多久？换句话说，如果某个负载在 1 个月、2 个月或 3 个月后就会消失，即便它在这 3 个月里规模庞大，你能够抓住并切入它的窗口期也极其短暂。所以它必须具备一定的持久性。而且你必须能够精准预判，针对它进行专用化设计到底能带来多大的收益。

[00:51](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=51s) Thrilled to welcome Amin Vedat to the show. I mean, thank you for joining us for today. Really exciting to be here. Really looking forward to it. I am very excited for today's topic because we are in the middle of the biggest Capex buildout in human history. You are in the middle of it. Google alone is expected to spend more than $200 billion on CapX this year. Most of which is going into building data centers. You're at the center of it all. You were named the head of Google's AI infra at the end of last year. So you are the man spearheading the efforts.

> **译**：非常荣幸邀请到 Amin Vahdat 做客节目。Amin，感谢你今天加入我们。能来到这里真的很兴奋，也非常期待接下来的对谈。我对今天的话题感到特别激动，因为我们正处于人类历史上规模最大的资本支出建设浪潮之中，而你正身处其中。仅 Google 一家今年在资本支出上的投入预计就将超过 2000 亿美元，其中大部分都将用于建设数据中心。你正是这一切的核心人物。去年年底，你被任命为 Google AI 基础设施部门的负责人，因此你正是牵头推进这项工作的人，

[01:24](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=84s) of one of the most capital intensive buildouts in human history. And so I am really excited to get into it with you today. Yeah, it's a huge year for sure. Of course, across the industry, including at Google. Really have, I don't think we've ever seen anything like this, honestly, certainly not at Google, but as you said, I think in the history of humanity in terms of the buildouts and the pace of transformation. Really unbelievable. Before we get into it, maybe just crash course for the audience, what is an AI data center and how is it different from a non-AI data center?

> **译**：投身于人类历史上资本最密集的建设工程之一。所以今天能和你深入探讨这个话题，我真的非常兴奋。是啊，这绝对是意义重大的一年。当然，整个行业都是如此，Google 也不例外。老实说，我觉得我们真的从未见过这样的景象，在 Google 肯定从未有过，而且正如你所说，无论是建设规模还是变革速度，放眼人类历史恐怕也是前所未有的，真的令人难以置信。在正式展开讨论之前，或许可以先给观众们做个快速科普：什么是 AI 数据中心，它和非 AI 数据中心有什么区别？

[01:54](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=114s) It's a very good question in that AI data center and a non-AI data center have do have a lot of similarities, actually, and they're not radically different. I mean, it consists of concrete, right? An enclosure. It consists of electrical yards, mechanical yards, cooling. You have row after row of power being distributed. There's a huge amount of network infrastructure there. In other words, we connect large amounts of computes to one another. A fair amount of storage infrastructure goes in there. I think that the big difference that we're seeing with AI infrastructure is specialization.

> **译**：这是一个非常好的问题，因为实际上 AI 数据中心与非 AI 数据中心有很多相似之处，它们并非截然不同。我是说，它同样由混凝土构成，对吧？是一个封闭建筑体，包含配电区、机电设备区和冷却系统，内部有一排排的电力分配设施，还有极其庞大的网络基础设施——换句话说，我们会把大量的计算单元相互连接起来，里面也会配备相当数量的存储基础设施。我认为，我们在 AI 基础设施上看到的最大区别在于专用化。

[02:30](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=150s) In the past when we're building a data center. It really is a 20, 25, 30 year building. investments, and we're thinking about how it's going to be evolving over that 2025, 30 year period. You might have servers go into it. You might have networking storage, you might have some accelerators, GPUs, TPUs, whatever they might be going into it. But it's a 25, 30 year planning horizon. So we have and the lifetime of the hardware might be 6 years. So many generations that we have to plan for. An AI data center oftentimes is going to be more purpose built.

> **译**：过去我们在建造数据中心时，它本质上是一项长达 20、25 甚至 30 年的建筑投资，我们会思考它在未来 20、25、30 年的时间里将如何演进。里面可能会部署服务器、网络和存储设备，也可能会放入一些加速器，比如 GPU、TPU 之类无论什么硬件。但它的规划周期是 25 到 30 年，而硬件的使用寿命可能只有 6 年，因此我们必须为许多代硬件做好规划。相比之下，AI 数据中心往往更具针对性地按需定制。

[03:07](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=187s) So in other words, we are oftentimes, codesigning the building with the hardware that might go into it. We might be saying, you know what, actually, we're not going to put a lot of storage into this building. Why? Because a storage rock might have 10, 20, 30, 40 kilowatts of power. You put that next to a TP rack or a GP rack that easily is hitting 100s of kilowatts today. Might hit megawatts. People are talking about that in the next few years. Designing a building that might take 30 storage racks in a row versus one or 2 AI racks in that same row, very, very different design.

> **译**：换句话说，我们往往会将建筑本身与未来可能部署其中的硬件进行协同设计。我们可能会说，其实我们不会在这栋大楼里放置太多存储设备。为什么呢？因为一个存储机架的功耗可能只有 10、20、30 或 40 千瓦，而如果把它放在如今动辄达到数百千瓦的 TPU 机架或 GPU 机架旁边——人们甚至在讨论未来几年功耗可能会达到兆瓦级——那么，设计一栋同一排能放 30 个存储机架的建筑，与设计一栋同一排只能放一两个 AI 机架的建筑，两者的设计是完全不同的。

[03:49](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=229s) Just think of it in terms of the size. Think of it in terms of the power and how that would be distributed across the building, et cetera. Networking would be the same. The amount of networking that you would need for a storage rack, tiny. I mean, especially if it's hard drives compared to an AI rack. So if you're trying to make it fully fungible, you'll probably make it too big and too overbuilt, fungible over certainly a 30 year period. An AI data center likely is going to be much more purpose built, codesigned with the hardware, even to the point of cooling and power distribution, et cetera.

> **译**：从规模上想想看，从电力以及电力如何在整栋建筑中分配等方面想想看。网络也是如此。存储机架所需的网络带宽微乎其微，我的意思是，尤其是与 AI 机架相比、如果装的只是硬盘的话。所以如果你想让它完全通用可互换，你很可能会把它建得过大、过度设计，尤其是要保证在 30 年周期内都能通用。而 AI 数据中心很可能会更具专用性，与硬件协同设计，甚至细化到散热和配电等方面。

[04:24](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=264s) So a lot more co-optimization. You all delivered a big Vera Reuben cluster to one of my portfolio companies, ineffable intelligence, and I saw the photographs of it as it went out. That is a thing of beauty. It is. It is. It's, I mean, it's one of the things where, you know, similar to looking at the biggest construction projects in human history. You look at that data center and it's like, wow, that is a monument to what mankind can do. No, we got a nice picture of it and it, and this is just, you know, a couple of racks, you know, the cabling, the fiber distribution for it is really beautiful.

> **译**：因此需要更多协同优化。你们向我投资组合中的一家公司 Ineffable Intelligence 交付了一个大型 Vera Rubin 集群，我在它发出时看到了照片，那简直是一件艺术品。确实，确实如此。我是说，这就像是在看人类历史上最宏伟的建筑工程一样。你看着那座数据中心，会感叹：哇，这是人类所能创造的丰碑。嗯，我们拍了一张很棒的照片，而且这还仅仅是几个机架，它的布线和光纤分布真的非常漂亮。

[04:58](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=298s) I mean, you got beauty is not the beholder, but for folks like me and probably yourself and others in the audience as well. Um, it is a thing of beauty. We put this picture up on social media. And people love the fact that's ineffable by their huge fan of what they're doing. Fantastic team. That got a lot of attention. Okay, great rack for ineffable, but actually people just loved seeing the pictures of the fiber and the sort of the fractal nature of the fiber, one of the most popular posts that we've ever had, actually.

> **译**：我是说，俗话说美在于观者之眼，但对于像我这样的人，可能还有你以及在座的其他人来说，嗯，它确实是一件美不胜收的作品。我们把这张照片发到了社交媒体上。大家很喜欢那是给 Ineffable 的，顺便一提，我是他们所做事业的忠实粉丝，很棒的团队。那条帖子引起了很多关注。好吧，给 Ineffable 的机架很棒，但实际上人们就是喜欢看光纤的照片以及光纤那种近乎分形的质感，实际上那是我们发过最受欢迎的帖子之一。

[05:25](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=325s) Uh was around that. So, yeah, absolutely. We're really, really excited about that. Yeah, I had goosebumps seeing the picture. How do you measure and hold yourselves accountable in this in the middle of this big buildout. We were talking right before the show about how flops is a vanity metric, and you prefer in the alternate metric. Can you say more? Yeah, so I think one thing to, um, note is that, you know, whether it's flops or pick your other favorite, uh, chip centric, uh, metric. These are in theory. In other words, under some conditions, for whatever chip you have.

> **译**：嗯，就是围绕那个的。所以，是的，完全没错。我们对此真的非常非常兴奋。是啊，我看到照片时都起鸡皮疙瘩了。在这样大规模的建设浪潮中，你们如何衡量并严格要求自己？节目开始前我们正聊到 FLOPS 只是一个虚荣指标，而你更倾向于另一种替代指标，能多谈谈吗？好的，我觉得有一点需要注意的是，不管是 FLOPS 还是随便挑你最喜欢的其他以芯片为中心的指标，这些都是理论值。换句话说，是在特定条件下，对于你所拥有的无论什么芯片而言。

[05:57](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=357s) This is the maximum amount of flops that you can deliver. What we really care about in the end is what's the performance delivered by workload. That's what we're looking at. And rarely, it happens, but actually relatively rarely, is that performance determined by a single chip. It's flops, it's HBM, it's SRAM, capacity, et cetera. Those are all super important, but it might be how two, four, eight, 16, 1000, 10,000 more of these chips composed together with not just the accelerators, again, whether TPUs or GPUs, but then the CPUs that might feed them the data, the network that connects them all together.

> **译**：这是你能提供出的最大 FLOPS 量。我们最终真正关心的是工作负载实际交付的性能，这才是我们关注的重点。而且很少——虽然有时也会发生，但实际上相当少见——这种性能是由单颗芯片决定的。芯片的 FLOPS、HBM、SRAM 容量等等，这些都极其重要，但更关键的可能是 2 颗、4 颗、8 颗、16 颗、1000 颗乃至 10000 颗甚至更多这样的芯片如何组合在一起，不仅包括加速器——同样，无论是 TPU 还是 GPU——还包括可能为它们提供数据的 CPU，以及将它们全部连接在一起的网络。

[06:36](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=396s) So, what is the workload that you're running and what is the performance of that workload? One measure that is interesting is what's your flops utilization. So, for example, for a particular workload, if you have in theory, uh, tariff flop, or a pediflop, capable for your workload, which fraction of that are you delivering? Now, that's a measure of good put. What is that? So you can think of throughput, which is a well-known term. That's the throughput that is possible. But now let's consider some other considerations.

> **译**：那么，你运行的工作负载是什么，该工作负载的性能又如何？一个有趣的衡量标准是你的 FLOPS 利用率。举个例子，对于某个特定的工作负载，如果你的系统在理论上具备 teraflop 或 petaflop 级别的计算能力，你实际交付了其中的多少比例？这就是对有效吞吐量（goodput）的一种衡量。那是什么意思呢？你可以想想吞吐量（throughput）这个广为人知的术语，那是指可能达到的吞吐量。但现在让我们来考虑其他一些因素。

[07:09](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=429s) One is what is the slowdown of the workload again, just inherent to the workload, but other aspects of it that really hits our reliability. So in terms of how we hold ourselves accountable if we have a chip failing for a synchronous workload. And many of these workloads, whether training or serving, or agentic workloads, they're synchronous. There's many, many components that are working together simultaneously. Now, if you have, let's say, a thousand, 10,000, 100,000 of these components working together simultaneously, and they're really needing to coordinate at microsecond or millisecond granularity.

> **译**：一方面是工作负载本身的减速问题——这同样是工作负载固有的特性——但还有其他方面的问题，会实实在在地打击我们的可靠性。因此，对于同步工作负载而言，如果有一颗芯片出现故障，我们该如何对自己负责呢？而这些工作负载中的许多任务，无论是训练、推理服务，还是智能体（agentic）工作负载，都是同步的。有许许多多的组件在同时协同工作。试想一下，如果你有 1,000 个、10,000 个甚至 100,000 个这样的组件在同时协同工作，而且它们确实需要在微秒或毫秒级粒度上进行协调。

[07:43](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=463s) One of them fails, it might actually bring the whole thing to a stop, right? Because everyone is counting on everyone else to do that part of the job in order to come up with the answer to a really tough question. One of them stops. Okay, now we have to figure out what happened, which one stopped. What's a checkpoint that we have of the computation at some previous state and time? How do we restore that checkpoint? How do we restart? Worst case, we have to restart from the beginning. That would be really bad, but that can happen in certain cases, especially on more on the inference side.

> **译**：只要其中任何一个发生故障，实际上就可能让整个任务停下来，对吧？因为每个组件都在指望其他所有组件完成各自那部分工作，才能共同算出一个非常棘手问题的答案。其中一个停了。好吧，现在我们得查清楚发生了什么，是哪一个停了。我们在之前的某个状态和时间点上有没有保存计算的检查点（checkpoint）？我们该如何恢复那个检查点？又该如何重启？最坏的情况是，我们不得不从头开始重启。那会非常糟糕，但在某些情况下确实可能发生，尤其是在推理（inference）这边。

[08:15](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=495s) The point here is that if you now then have to go back and redo a bunch of computation. If you then have to pause and wait to figure out what happened for the failure. All that work is work. It's not actually helping you get the answer, right? In terms of, let's say that you're working out a problem on paper. Step one, step two, step three, step four. If you have to go back to step one, because you've made a mistake. Yes, you're still doing work. That's throughput. You're doing work, but what is the good put in delivering your answer, especially the total amount of time it took you to solve the problem.

> **译**：这里的关键在于，如果你现在不得不回过头去重做一大堆计算，如果你还得暂停下来等待排查故障到底发生了什么——所有这些工作确实都是工作量，但它实际上并没有帮你得到最终答案，对吧？打个比方，假设你正在纸上演算一道题：第一步、第二步、第三步、第四步。如果你因为出了错而不得不退回到第一步，没错，你依然在做功，那就是吞吐量（throughput）。你确实在干活，但在交付答案这件事上，真正有效吞吐量（goodput）是多少呢，尤其是考虑到你解决这道题总共花掉的时间。

[08:48](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=528s) That's that's what matters. And if you have failures if you have failure recovery, if you have whatever it is that's interrupting your work, that's that's part of the issue. So now, how do we hold ourselves accountable? It's delivered good puts, not theoretical benchmark. Throughput or goodness in theory, but actually for a workload, for real failure conditions, what's happening. And the unfortunate reality is that at a 100,000 accelerator scale. I was gonna say, at that scale, something's filling all the time, right?

> **译**：这才是真正重要的。如果你遇到了故障，如果你需要进行故障恢复，无论是什么在打断你的工作，这些都是问题的一部分。那么现在，我们该如何考核自己呢？看的是实际交付的 goodput，而不是理论上的基准测试，不是理论上的吞吐量或纸面指标，而是真正面向某个工作负载、在真实故障条件下实际发生了什么。而不幸的现实是，在 100,000 颗加速器的规模下——我正想说，在那个规模下，总会有组件一直在出故障，对吧？

[09:18](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=558s) All the time. And each one of these, as you're aware, each one of these chips is a wonder of nature. I mean, they're at that very bleeding edge of what's possible to manufacture. right? And so again, to me, it's stunning. And now, actually, these chips aren't just one chip. They're packages made up of in many cases, 248, maybe more chiplets, right, that are composing together. And then, of course, HBM off to the side, network connectivity, maybe things like co-package optics, no criticism, lots of things can fail. And now if you got 100,000 of them, something is going to fail.

> **译**：时时刻刻都在发生。而且正如你所知，这些芯片中的每一颗都是自然界的奇迹。我的意思是，它们正处于人类制造能力所能达到的最前沿，对吧？所以再说一次，对我而言，这令人惊叹。而且现在，这些芯片实际上已经不只是单颗芯片了，在许多情况下，它们是由 2 个、4 个、8 个甚至更多芯粒（chiplet）组合封装在一起的。此外，旁边还有 HBM、网络连接，可能还有像共封装光学（co-packaged optics）这样的组件——倒不是在批评什么，只是可能出故障的地方实在太多了。现在如果你有 100,000 颗这样的芯片，就必然会有某个地方出故障。

[09:54](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=594s) You have to be prepared for that. Detect that in near real time. Recover from that in real time. Doing all that, it's really like finding the telemetry problem is massive. It's like finding a needle in the haystack, continuously across certainly seconds and minutes, but for some of these jobs, hours and days and even weeks, like just continuous and online, how we hold ourselves accountable is, what's the good put that we deliver for the workloads that actually matter in the data center. Is good put Google term or is an industry term?

> **译**：你必须对此做好准备。在近乎实时的时间内检测到故障，并实时从中恢复过来。要做到这一切，真的就像是——其中的遥测问题极其庞大，就像是大海捞针一样，而且必须在几秒、几分钟内持续不断地进行，而对于其中一些任务来说，更是要持续数小时、数天甚至数周，完全是在线且不间断的。我们衡量自身责任的标准就是，对于数据中心里真正重要的工作负载，我们实际交付的 goodput 是多少。goodput 是 Google 的术语，还是行业通用术语？

[10:26](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=626s) It's a Google term, but I think more and more people across the industry are starting to pick it up. And then just to calibrate me a 100,000 accelerator scale. Are we talking it's going to fail once a minute, once a day, like how? A 100,000 accelerators. So let me see. I think that it is definitely going to be at the scale multiple times a day and perhaps, depending on the exact configuration multiple times an hour, something is going to fail. And what are the most common failure reasons? This is the problem. Actually, it's a very good question.

> **译**：这是一个 Google 内部术语，但我觉得整个行业越来越多的人也开始用这个词了。另外帮我建立个概念，在 10 万卡规模下，我们说的是每分钟出一次故障，还是每天一次，大概什么频率？十万颗加速器。让我想想。我认为在这个规模下，绝对会达到每天多次，而且根据具体配置，甚至可能每小时就会有某个部件发生故障多次。那最常见的故障原因是什么？问题就在这里。其实这是个非常好的问题。

[10:56](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=656s) If there were a common failure reason. We'd have figured it out and fixed it. It is a long tail of constant discovery. You know, whenever we have a new product that's being introduced, there's gonna be something that hits us. In many cases, frankly, because again, it's at the very bleeding edge, it might be network related. It might be how we connect these things together at super high speed. That might be something to do with the hardware. Those things we work through. But then a lot of the issues could be software.

> **译**：如果真有某种常见的故障原因，我们早就查明并解决掉了。这其实是一个不断发现新问题的长尾分布。你知道，每当我们推出新产品时，总会遇到各种意想不到的状况。坦白说，很多情况下——还是因为这处于技术的最前沿——问题可能出在网络上，可能与我们如何以超高速把这些设备互联在一起有关，也可能是硬件方面的原因。这些问题我们都会逐步解决。但除此之外，很多问题也可能是软件导致的。

[11:26](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=686s) So this is the other aspect of how we hold ourselves accountable. Again, the chip might be capable of a certain level of flops. But if you have a compiler bug, a runtime bug, a model issue, something else, operating system issue, it doesn't matter, that's going to impact the intent system performance. So you might have perfect hardware, fully reliable, but then you might have software issues that hurts you. Hmm. Is there a standard reference stack from the accelerator companies from NVIDA or from the TPU team of, you know, here is the optimal system to build around our accelerators.

> **译**：这也是我们对自己严格问责的另一个方面。再说一次，芯片本身可能具备一定水平的 FLOPS 算力。但如果你遇到编译器 Bug、运行时 Bug、模型问题，或者其他诸如操作系统的问题，不管是什么，都会影响最终系统的性能。所以你可能拥有完美且完全可靠的硬件，却依然会因为软件问题而受挫。嗯。那加速器厂商，比如 NVIDIA 或者 TPU 团队，有没有提供一套标准的参考技术栈，类似于“这就是围绕我们加速器构建系统的最佳方案”？

[12:02](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=722s) And as long as you build to that system, you're, you're good or how much of your own kind of data center design do you have to do above and beyond what the, what the semiconductor companies give you? Right. So there's a there's a reference stack. And I mean, I would say that NVID is a incredible whole systems company. I mean, they are obviously semiconductor company, but they're not just a semiconductor company. They give you a really, really strong reference stack. But I would say that many, we find that the way I'd put it is, most of our customers leverage that reference stock, but many also specialize.

> **译**：只要按那套系统来搭建就万事大吉了吗，还是说在半导体公司提供的方案之外，你们还必须自己做多少数据中心层面的定制设计？没错，确实有一套参考技术栈。而且我的意思是，NVIDIA 是一家了不起的整机系统公司。当然，他们显然是一家半导体公司，但他们不仅仅是一家半导体公司，他们会提供一套非常、非常强大的参考技术栈。不过我得说，我们的发现是——如果让我来概括的话——大多数客户都会直接利用这套参考技术栈，但也有很多客户会做针对性的定制。

[12:37](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=757s) So in other words, they might find that as natural for their particular use case. They have an optimization opportunity or something different that they need to do. And they're going to do that, similarly for the TPU side, we have a reference stack. But then, and most people will leverage that. Many will specialize it as well, though. Got it. And then I guess in terms of overall capacity, you've told your teams that Google has to roughly double the serving capacity every 6 months or so, is that right? Well, so and to be clear, this is in terms of effective available capacity from the way in the end that we look at it is, from a serving perspective, it's token generation capability.

> **译**：换句话说，他们可能会觉得，针对自己特定的使用场景，存在某种优化空间，或者需要做一些差异化的调整，于是就会去这么做。同样在 TPU 这边，我们也有一套参考技术栈，大多数人会直接采用，不过也有很多人会在其基础上做定制化。明白了。那关于整体算力容量，我听说你曾告诉团队，Google 必须大约每 6 个月将推理服务容量翻一番，对吗？嗯，先说明一下，这里指的是有效可用容量，从我们最终衡量的角度来看，也就是从服务侧来说，指的是生成 token 的能力。

[13:17](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=797s) So capacity, and this is where I would say it's a combination of software and hardware. The hardware might have some quote unquote inherent level of flops. What I'm saying here is not necessarily you have to double the number of flops every 6 months. That's 11 path. You have to double the capability of hardware to generate tokens every 6 months. And as much or more of that is going to come from software. as it is from hardware. So in other words, it could be a model optimization that delivers that. It could be some runtime optimization that delivers that.

> **译**：所以这个容量，按我的说法，其实是软件和硬件共同作用的结果。硬件本身可能具有某种所谓的“固有”FLOPS 算力水平。我在这里要说的，并不一定是你必须每 6 个月把 FLOPS 数量翻一倍。那只是其中一条路径。你真正需要的是每 6 个月把硬件生成 token 的能力翻一番。而这其中的贡献，来自软件的部分至少和硬件一样多，甚至更多。换句话说，实现这一点的可能是某项模型优化，也可能是某种运行时优化。

[13:51](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=831s) It's really probably gonna be dozens or 100s of individual optimizations that are just landing again and again and again to make it all possible. But yes, the rate of capacity improvement is incredible. I mean, I guess we've had a few years of data center buildout now and a few years of model progress and software progress. What has been the empirical breakdown of how much, um, capacity, uh, maybe as measured by intelligence per watt, how much capacity increase has come from the silicon itself, uh, versus the models, uh, versus other software and any other kind of big components? Yeah, it's a really good question.

> **译**：真正起作用的，很可能是几十个甚至上百个单项优化不断迭代落地，才让这一切成为可能。不过确实，算力容量的提升速度非常惊人。我的意思是，算起来我们已经历了好几年的数据中心建设，也经历了好几年的模型进步和软件进步。从实际经验来拆解的话，算力容量——也许可以用“每瓦特智能”来衡量——究竟有多少增长来自芯片本身，又有多少来自模型、其他软件以及其他重要组成部分呢？嗯，这是个非常好的问题。

[14:29](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=869s) I don't have the exact breakdown, but I would say that in our experience, most of the benefits come from model side improvements in terms of intelligence per watt. And by the way, the intelligence provide is a fantastic metric. You're really focusing. We also, for us, it's good put per watts, and we can come back to why the watts need to be the denominator, good put, could well be a measure of the intelligence delivered, per what? In other words, good put is a workload specific metric. But I would say most of the gains often come from the model side.

> **译**：我没有精确的拆解数据，但根据我们的经验，大部分收益都来自模型层面的改进——就每瓦特智能而言。顺便说一句，“每瓦特智能”是一个非常棒的指标，你抓得非常准。对我们来说，我们看重的是每瓦特有效吞吐量，待会儿我们可以再回头聊为什么分母必须是瓦特；有效吞吐量完全可以作为衡量每瓦特所交付智能的指标。换句话说，有效吞吐量是一个特定于工作负载的指标。不过我想说，大部分收益往往来自模型层面。

[14:58](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=898s) Software system um, quite a bit.

> **译**：软件系统，嗯，贡献也相当大。

## 第 2 节（00:15 – 00:30）

<figure>
  <img src="assets/studio-1.jpg" alt="Sequoia Training Data 访谈现场：Google's AI Infrastructure Chief, Amin V">
  <figcaption>演播室现场实景：<strong>Sequoia Training Data · Google's AI Infrastructure Chief, Amin Vahdat, on the P</strong></figcaption>
</figure>

[15:01](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=901s) Why? Because they're able to actually make sure that the hardware that you have is being used effectively. And then the hardware, it is pretty stunning. In other words, we're living in a world right now where 2X or more year over year performance improvements is absolutely possible. And so the hardware does support it and it is a, if you want, it's a free multiplier, not free. But, um, everyone else above it can count on it in terms of that being a multiplier that lifts everyone else up uh, year over year. I'd love to talk a bit about the TPU program and co-design.

> **译**：为什么呢？因为它们能够真正确保你手头的硬件得到高效利用。而说到硬件本身，表现也相当惊人。换句话说，我们现在所处的时代，实现每年 2 倍甚至更高的性能提升是完全可能的。硬件确实能支撑这一点，某种意义上可以说它是一个“免费的乘数”——当然不是真的免费，但上层的每一层都可以指望它作为年复一年托举所有人的乘数效应。我很想稍微聊聊 TPU 项目以及协同设计。

[15:36](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=936s) Uh, so Google started building custom Silicon more than a decade ago. I was contrarian call at the time. How is the CPU program evolved? Quite a lot. I mean, when the program started 2013, it was really a contrarian call. And I mean, I think that at the time, it's hard to put yourself back into the moment 2013, conventional wisdom. You know, all the smartest, wisest people would say, you don't build a custom built accelerator for a single workload. Why? Because Moore's law is there, doubling up performance, every, whatever it is, 18 or 24 months is there.

> **译**：嗯，Google 在十多年前就开始自研定制芯片了，这在当时是个反共识的决定。TPU 项目是如何演进的？变化非常大。我的意思是，2013 年这个项目刚启动时，确实是一个反共识的决定。而且我觉得，放在今天很难把自己代入 2013 年那个时刻的主流共识。你知道，当时所有最聪明、最有智慧的人都会说，你不应该为了单一工作负载去打造定制加速器。为什么？因为有摩尔定律在，性能每隔大约 18 或 24 个月就会翻一番。

[16:08](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=968s) You get to leverage standard programming models, all your C ++ code, et cetera. Java, Python, whatever it might be. Like the bitter lesson of chips. Yes, exactly. It's like the bitter lesson of chips is that specialization never wins. But in this particular case, it was, we have this one application, or a few, a small number of them, that would benefit tremendously, and that would require an unimaginable amount of general purpose CPU to support. So, really, in 2013, it was a bet, and there were quite a few people, even within the company, I would say.

> **译**：你可以利用标准的编程模型，以及你所有的 C++ 代码等等，不管是 Java、Python 还是别的什么语言。就像芯片领域的“苦涩的教训”一样。是的，没错，芯片领域的“苦涩的教训”就是专用化永远不会赢。但在这个特定案例中，情况是这样：我们有这么一个——或者说少数几个——应用，能够从中获得巨大的收益，而且要用通用 CPU 来支撑它的话，所需的规模简直难以想象。所以，在 2013 年这真的是一场赌注，而且我想说，当时甚至在公司内部也有不少人。

[16:41](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=1001s) who are um, not sure that it would work out. So it was a bet. It turned out to be a massively successful bet. So the 1st chip was all about inference. Um, the 2nd chip was, hey, actually we can take the same idea and build a training chip. From there, it got picked up for more and more use cases. Around the time the 2nd ship came out, Transformers were invented. I mean, this was a major, major moment, and that actually completely shifted the TPU program. We, of course, learned that recommender systems could run really, really well on the TPUs.

> **译**：他们当时也不确定这事能不能成。所以这算是一场豪赌，结果证明这是一场极其成功的豪赌。第一代芯片完全专注于推理。嗯，到了第二代芯片，我们就想，其实可以沿用同样的思路，打造一款训练芯片。从那以后，它被应用到了越来越多的场景中。差不多就在第二代芯片问世前后，Transformer 诞生了。我是说，那是一个极其重大的时刻，它实际上彻底改变了整个 TPU 项目。当然，我们也发现推荐系统在 TPU 上可以运行得非常、非常好。

[17:19](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=1039s) And so add some related use cases came along. So I would say that change in evolution has been one of expansion in scope and impact. In other words, start with a really impactful use case of a couple of applications for inference, serving. This was language translation, primarily. and voice recognition, to then training, to then transformers, recommender systems, and continuing to generalize as, I guess, the Gen AI moment took hold to ever larger, ever more scalable systems as well. You mentioned the moment the transformer came through being a major moment.

> **译**：因此，广告以及一些相关的用例也随之而来。所以我会说，这种演变的过程，其实就是应用范围和影响力不断扩大的过程。换句话说，最初是从推理和服务中几个极具影响力的应用起步，当时主要是语言翻译和语音识别，然后扩展到训练，再到 Transformer 和推荐系统，并随着生成式 AI 浪潮的兴起，我想，它也在不断泛化，延伸到越来越庞大、越来越具可扩展性的系统。你刚才提到 Transformer 出现的那一刻是一个极其重大的时刻。

[17:59](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=1079s) And I'm curious to explore. The TP was like specific architecture, but it wasn't, you know, specific to the Transformers specific. How do you kind of straddle the fine line of, you know, how specific you want your chip to be for the workload. This is a great question, and I think that it really comes down to the applicability. I mean, I think that of the chip to a particular workload. So in other words, in the end, we've been thinking about this for every generation, would we further specialize? The question that we were facing, let's say, um, 2 years ago, a little bit more was, in 2026, should we have 2 chips or one?

> **译**：我很好奇想探讨一下，TPU 当时属于一种专用架构，但它并不是专门针对 Transformer 定制的。你们是如何拿捏这种微妙平衡的，也就是把芯片针对特定工作负载做到多专用？这是一个非常好的问题，我认为这归根结底取决于芯片对特定工作负载的适用性。换句话说，我们每一代芯片都会思考这个问题：我们要不要做进一步的专用化？比如说，嗯，两年前多一点的时候，我们面临的问题是：到 2026 年，我们应该做两款芯片，还是一款芯片？

[18:37](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=1117s) We could have one ship that could do inference in training. simultaneously, and do both quite well, or we could have 2 chips, one that was further specialized for inference, and the 2nd one that was further specialized for training. This analysis in this work led to the release of 2 chips this year, 8 I, for inference, 8 T for training. And in the end, what we realized is that it wasn't the case necessarily a couple years ago. But by 26, we saw inference and serving really taking off. And so having a chip that would be significantly faster for serving that we thought might be 30, 40, 50, 60% of the market in its lifetime, started making a lot of sense for us.

> **译**：我们可以做一款能同时兼顾推理和训练的芯片，而且两方面都做得相当不错；或者也可以做两款芯片，一款进一步专用于推理，另一款进一步专用于训练。这项分析与研究工作最终促成了我们今年发布两款芯片：用于推理的 8I 和用于训练的 8T。最终我们意识到，几年前情况未必如此，但到了 2026 年，我们看到推理和服务需求真正迎来了爆发。因此，推出一款在服务方面速度显著更快、且我们预计在其生命周期内可能占据市场 30%、40%、50% 甚至 60% 份额的芯片，对我们来说就开始变得非常有意义。

[19:19](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=1159s) Relative to if inference, if we projected inference to be 2% or 5% of the market, even if that specialized chip is, let's say, 2 X faster, It might not make sense, right? Because you'd actually go for the one general purpose chip, that's not fully optimized, but that's okay because you now have the uniformity, et cetera. So really, uh, it does come down to a calculus question of, okay, would you further specialize? How big is that workload? How big is that workload projected to be in a couple of 34 years? Is this a sustained growth for a particular workload?

> **译**：相比之下，如果我们预计推理只占市场的 2% 或 5%，那么即便那款专用芯片，比方说，快上 2 倍，可能也并不划算，对吧？因为那样的话，你实际上会选择那一款通用芯片，虽然它没有做到极致优化，但没关系，因为你获得了统一性等优势。所以实际上，呃，这归根结底就是一个权衡计算的问题：要不要进一步专用化？这个工作负载规模有多大？预计在未来两三四年里它的规模会达到多大？这一特定工作负载是否处于持续增长之中？

[19:58](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=1198s) In hardware? Again, as you know, there is this opportunity where the more you specialize to a particular workload, the less flexible it is, the faster, the more power efficient, the hardware is gonna be. So it is this art, and it's this projection of what are you designing to, and how persistence is that workload. In other words, if it's gonna go away after a month or 2 months or 3 months, even if it's big for those 3 months, you got a really narrow window to intercept it. So it has to be somewhat durable. Uh, and you have to be able to project exactly what win you can get for specializing to it.

> **译**：在硬件领域，正如你所知，存在这样一个权衡空间：你针对特定工作负载做得越专用，它的灵活性就越低，但硬件的速度就会越快、能效也会越高。所以这既是一门艺术，也是对设计目标以及该工作负载持久性的预测。换句话说，如果它在过了一两个月或三个月后就会消失，即便它在这三个月里规模很大，你能够赶上并承接它的窗口期也非常窄。所以它必须具备一定的持久性，呃，而且你必须能够准确预测针对它做专用化到底能带来多大的收益。

[20:34](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=1234s) So the rough trade-off is there's a fix, a large fixed cost to support a new program. Yes. And you basically have to think that there's going to be enough demand for that specific program to justify the cost. Exactly. And to some extent, you know, for example, for our 8 I and 8th tea chips, both chips can do the other workload. This is also key. If A, I could only do inference. And I couldn't do training at all. In other words, it had 0 performance for training. And then vice versa of AT was amazing at training, had 0 performance for inference, that would have also been a key limitation.

> **译**：所以粗略的权衡在于，支持一个新项目需要一笔固定成本，一笔很大的固定成本。是的。而且你基本上必须相信，这个特定项目会有足够的需求来支撑这笔成本。没错。在某种程度上，比如拿我们的 AI 和 AT 芯片来说，两款芯片都能胜任对方的负载。这一点也很关键。如果 AI 只能做推理，完全不能做训练——换句话说，它的训练性能为零；反过来，如果 AT 在训练上非常出色，但推理性能为零，那同样会是一个关键的限制。

[21:08](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=1268s) Why? Because we would have to predict ahead of time over a six-year period, lifetime of the hardware, exactly how much we need of each. In this case, it was nice because both chips are better at what they're specialized for. But if you needed to, if you had leftover capacity in one place or the other, both can actually do the other job. Depending on the specialization you do, you might get so specialized that you actually limit yourself from being flexible, fungible. And if the rough tradeoff then is kind of size of program on the other end.

> **译**：为什么呢？因为那样我们就不得不在硬件六年的生命周期内，提前预测出每种芯片各自究竟需要多少。而在这个例子里，很好的地方在于两款芯片都更擅长各自专攻的任务。但如果有需要，比如某一边出现了富余算力，两款芯片其实也都能干另一边的工作。根据你所做的专用化程度不同，你可能会过于专用，反而限制了自身的灵活性和可互换性。而另一端大致的权衡，就是项目的体量规模。

[21:38](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=1298s) Like, it seems to me that so much of the modern AI market is transformer based. And so maybe just ask a provocative question. Why not just burn the transformer architecture into the chip? Yeah, so I think that it's transformer-based, but then the next level of question would be Transformers in the end are about the vector and matrix multiply operations. And, you know, a soft max. So there's a range of essentially linear algebra primitives, we have those and others do as well, roughly baked into the hardware. It's all transformer-based, but then it's your model architecture is, okay, how many layers do you have?

> **译**：在我看来，如今现代 AI 市场中很大一部分都是基于 Transformer 架构的。所以容我问一个比较尖锐的问题：为什么不干脆把 Transformer 架构直接固化进芯片里呢？是的，我觉得它确实是基于 Transformer 的，但往深一层问，Transformer 归根结底就是向量和矩阵乘法运算，还有，你知道的，softmax。所以本质上有一系列线性代数原语，我们和其他厂商都大致把这些东西固化进了硬件里。它们全都是基于 Transformer 的，但具体到你的模型架构，问题就变成了：好，你有多少层？

[22:15](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=1335s) How do you go through the layers? How do you go across the layers? How for each dimension? Um, what exact shape of matrices and vectors are you applying? You could go further and specialize to not just the transformer, but your model. That's the next level of specialization. I think there are a number of companies out there that are thinking about that. I think it's a very, very interesting direction as well. Okay, so at this point in time, do your customers view TPU and GPU as roughly fungible equivalents or is there a certain set of problems that is better suited for one or the other?

> **译**：你怎么逐层前向推进？怎么跨层连接？每个维度怎么设计？嗯，你用到的矩阵和向量的具体形状又是什么？你可以更进一步，不仅针对 Transformer 做专用化，而是直接针对你的具体模型做专用化。这就是下一层级的专用化。我觉得市面上有不少公司正在考虑这件事，我也认为这是一个非常非常有趣的方向。好的，那么在当前这个时间点，你们的客户是把 TPU 和 GPU 视为大致可互换的等价物，还是说存在特定的一类问题更适合其中某一种？

[22:48](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=1368s) There's for sure better set of problems that are better suited for one or the other. I mean, GPUs are more general purpose than TPUs for one. That is clear. I mean, they're incredible products at Google and Google Cloud. We sell a lot of GPUs. We use GPUs internally. But I think it really then comes down to the specifics of your problem. So I think that our customers, there is overlap between the two. But our customers then evaluate their workload and evaluate their options. What we like to do at Google is give our customers choice.

> **译**：肯定有一类问题更适合其中某一种。我的意思是，首先 GPU 比 TPU 更加通用，这一点很明确。而且在 Google 和 Google Cloud，它们都是非常出色的产品，我们卖出很多 GPU，内部也在大量使用 GPU。但我认为最终还是要落到你具体问题的细节上。所以我觉得对我们的客户而言，这两者之间存在重叠，但客户会去评估自己的工作负载并评估各种选择。我们在 Google 希望做的，就是给客户提供选择。

[23:21](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=1401s) In other words, we want to have the right solution for their needs. And of course, provide the solution that best meets their needs for them. What is the case for co-design, from the chip, the network, to the software, and then what is the case against co-design? Yeah, so there's huge optimization opportunities with codesign. And so what you can imagine is that if you have a end layer stack and you want to be able to pick and choose whatever component you want, let's say you're running across many clouds or you're running across many pieces of hardware, many pieces of software.

> **译**：换句话说，我们希望拥有契合他们需求的正确方案，当然也会为他们提供最能满足其需求的方案。从芯片、网络到软件进行协同设计的优势理由是什么，而反对协同设计的理由又是什么？是的，协同设计能带来巨大的优化空间。你可以想象一下，如果你有一个 N 层技术栈，并且希望能够随意挑选、组合你想要的任何组件，比方说你运行在多朵云上，或者运行在多种硬件、多种软件之上。

[23:57](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=1437s) You could design abstraction layers. That would basically say, I can run on any hardware. I can run on any software, I can run on any network topology, any amount of network that you give me. No problem. And my system is going to be fully adaptive. Very likely. So now you have a great um capability. You can move anywhere. Like new capacity becomes available. Overnight, you're up and running. Because you've designed your system that way to actually be able to take advantage of anything. You have not hard coded or specialized at all to anyone's particular infrastructure.

> **译**：你可以设计抽象层。本质上就是在说，我可以在任何硬件上运行，可以在任何软件上运行，可以在任何网络拓扑、你给我的任何网络规模下运行，完全没问题。而且我的系统将具备完全自适应的能力，很可能是这样。这样一来，你就拥有了一项非常棒的能力：你可以迁移到任何地方。比如一旦有新的算力容量可用，一夜之间你就能跑起来，因为你的系统就是按照能够真正利用任何资源的方式设计的，完全没有针对任何特定基础设施进行硬编码或专门定制。

[24:31](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=1471s) Downside is you probably leave a lot of performance on the table. If you become fully fungible. If you become fully flexible to anybody's hardware, software, network, storage, computes, et cetera, stack. So the case for codesigning is, um, between each one of those layers, um, there's a big impedance mismatch if you try to get full generality. And so there might be 10%, 20%, 2X across each of these layers. You start multiplying those optimization opportunities through, and all of a sudden you're left with a big end to end opportunity in terms of whatever you want to say, intelligence per watt, or good per watt, that you can leverage, even again, all the way down to power delivery, and power availability, software optimizations, et cetera, et cetera.

> **译**：缺点是你很可能会白白损失大量性能——如果你追求完全可替代，如果你要做到对任何人的硬件、软件、网络、存储、计算等技术栈都完全灵活适配。所以支持协同设计的理由在于，如果你试图追求完全的通用性，在每一层之间都会存在巨大的阻抗失配。而每一层上可能都有 10%、20% 甚至 2 倍的优化空间。当你把这些优化机会层层相乘，突然之间，无论你怎么称呼它——每瓦智能还是每瓦有效产出——你都会获得一个巨大的端到端提升机会，甚至可以一路延伸到供电与电力可用性、软件优化等等各个层面去加以利用。

[25:19](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=1519s) So, pros are, um, you can run anywhere anytime, you have no lock in. Cons are, you're leaving, um, significant in, in all likelihood, significant amounts of performance on the table. Hmm. So my understanding is that if you took open AI and anthropic, OpenAI was kind of primarily building on a homogeneous compute snack, an anthropic was building a roughly more heterogeneous compute snack. Do you think that's part of the reason that Codesign is part of the reason why they converged on, what is rumored, to be very different architecture is for their models?

> **译**：所以，好处是你可以随时随地在任何平台上运行，没有供应商锁定；坏处是，你十有八九会白白损失相当可观的性能。嗯。那据我了解，如果以 OpenAI 和 Anthropic 为例，OpenAI 主要是在同构计算栈上进行构建，而 Anthropic 大致是在相对更加异构的计算栈上构建。你认为这也是部分原因吗——协同设计是导致他们最终走向传闻中截然不同的模型架构的部分原因吗？

[25:54](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=1554s) Um, I can't speculate. I can't I don't want to speculate in terms of what opening anthropic are doing. one possibility. But I think that without knowing the details of what they're doing. I would imagine that there could be many reasons for why they wind up with different architectures. Well, what about for Google then? I'm curious what the working relationship looks like between your team and deep mind, kind of who's in the room, at what stage of model development, and how are you making decisions together on codesign?

> **译**：嗯，我没法揣测——我不想去猜测 OpenAI 和 Anthropic 正在做什么。这确实是一种可能性，但我觉得在不了解他们具体做法细节的情况下，我猜他们最终采取不同架构的原因可能有很多。那 Google 这边呢？我很好奇你们团队和 DeepMind 之间的合作关系是什么样的，比如会议室里通常有谁、在模型开发的哪个阶段介入，以及你们是如何共同做协同设计决策的？

[26:23](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=1583s) It's one of the most fun and frankly gratifying parts of being at Google is the opportunity to work really shoulder to shoulder with the Deep Mind team in terms of codesign of our hardware and models. There's a 3rd element to it in terms of that we also get to extend that with the consumer services on Cloud. I'll put that aside for a moment. I can come back to that But with respect to Deep Mind, it really is a deep partnership. So let me, I mean, from the past, I can give you examples where, uh, they have come up with model optimizations, um, let's say to transformers or to particular math that they might want to do.

> **译**：在 Google 工作最有趣、坦白说也最有成就感的部分之一，就是有机会在硬件和模型的协同设计上与 DeepMind 团队真正并肩作战。其中还有第三个要素，那就是我们还能把这种协同延伸到 Cloud 上的消费级服务中，这一点我先放一放，待会儿可以再聊。但就 DeepMind 而言，这真的是一种深度伙伴关系。我可以从过去的经历里举些例子，比如他们想出了某些模型优化方案，比方说针对 Transformer 的改进，或者针对他们想要进行的某些特定数学运算的优化。

[27:02](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=1622s) And we might have a chip in progress. Not quite done. But then they say, 0 my gosh, if we had hardware support for this. R end to end training or serving might get significantly faster. More efficient. What would it take to actually now change our hardware definition that we might be an execution on to accommodate? And this then leads to our engineers from and researchers to getting together intensely in the same room for a few days, a week, 2 weeks saying, okay, yes, we can do this, more likely. We couldn't quite do what you wanted.

> **译**：而我们可能正有一款芯片在推进中，尚未完全完成。然后他们会说：天哪，如果硬件能支持这个特性，我们的端到端训练或推理服务速度可能会大幅提升，效率也会高得多。现在要修改我们可能已经在执行中的硬件定义来适配这一需求，需要付出什么代价？于是，这就会促使我们的工程师和研究人员聚在同一个房间里高强度地探讨几天、一周甚至两周，讨论说：好，这个我们可以做到；或者更常见的情况是，我们没法完全按你们想要的来做。

[27:41](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=1661s) But we can do this other thing. And then maybe you can change your model architecture in this other direction that gives you 98% that gives us 90% of what we're looking for. And yes, we can then go back and intercept the hardware. And or we can say, you know what? We're going to delay the tape out by a week or 2 weeks because, wow, for this level of benefit, it's totally worth it. You know, similarly when we're, um, projecting our roadmap out and it's time for, you know, we, we, we have many generations of chips that are essentially in progress at any one point in time.

> **译**：但我们可以用另一种方式来做。然后也许你们可以把模型架构往另一个方向调整，这样能满足你们 98% 的需求，也能满足我们 90% 的目标。而且是的，我们之后可以回过头去介入调整硬件。或者我们可以说，干脆这样吧，我们把流片推迟一两周，因为哇，能换来这种程度的收益，绝对值了。同样地，当我们在规划路线图，到了需要……你知道，在任何时间点上，我们其实同时都有好几代芯片正在推进中。

[28:16](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=1696s) We have the chips that are in production. That's one. We have the chips that we're working on getting into production. They're already back from the manufacturer and we're debugging them, making them work. We have the chips that are in implementation that are about to tape out and go to the manufacture. We have the chips that are in design phase, and then we have the chips that are in concept phase. So it's really this five, 6 stage, many, many year pipeline from in production to, in your mind, et cetera. The collaboration with Deep Mind, for in production is significant.

> **译**：我们有已经投入量产的芯片，这是一个阶段。我们有正在努力推进量产的芯片，它们已经从晶圆厂流片回来了，我们正在调试，让它们正常运转起来。我们有处于实现阶段的芯片，很快就要流片并送去制造。我们有处于设计阶段的芯片，还有处于概念阶段的芯片。所以这实际上是一个包含五六个阶段、跨越很多年的研发管线，从投入量产到仍在脑海构想的阶段等等。在已量产阶段，我们与 DeepMind 的合作就非常深入。

[28:48](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=1728s) Because we get to work together and maximizing delivered intelligence or delivered good put per watt. And we know exactly what's happening in the model and we know exactly what's happening in the hardware and everything in between. We also get to collaborate deeply on, though, the chips that are actually just about to tape out. Why? Because we can intercept and we can make changes to the chip literally chip architecture in flight, which would be somewhere between hard and impossible to do if we were working across company boundaries.

> **译**：因为我们可以携手合作，最大化每瓦特所能提供的智能水平或有效吞吐量。我们确切知道模型里发生了什么，也确切知道硬件里发生了什么，以及两者之间的一切细节。不过，对于那些即将流片的芯片，我们同样能展开深度合作。为什么呢？因为我们可以中途介入，甚至在芯片研发过程中直接改动芯片架构——如果这是跨公司合作，那做起来就会介于极其困难和完全不可能之间。

[29:18](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=1758s) Not impossible, it'll be much harder, right, for us to say, oh my gosh, we're a few weeks or a few months away from getting this trip done, and now let's get in the same room, shoulder to shoulder, and figure out if we should disrupt the program. That's possible, but harder, is what I would say. And then, of course, for the chips that are in design, we have many architectures, we can evaluate together. We can then ask our colleagues in deep mind, where do you see model architectures going? In two, 3 years time. Here's the parado of things that we can do.

> **译**：倒也不是完全不可能，只是会难得多，对吧？试想一下，距离这颗芯片完成只剩几周或几个月了，大家还要坐进同一间屋子，肩并肩地商量是不是该打乱原定计划。我的意思是，这并非做不到，但确实困难得多。当然，对于处于设计阶段的芯片，我们有很多架构方案可以一起评估。我们可以去问 DeepMind 的同事：你们觉得两三年后模型架构会朝什么方向发展？这是我们能做的事情的帕累托权衡。

[29:50](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=1790s) Here's the parado of where model architectures going. We have actually deep in significant simulation infrastructures that can predict how the workloads are going to map to different hardware architectures.

> **译**：这是模型架构演进方向的帕累托权衡。实际上，我们拥有非常深入且强大的仿真基础设施，能够预测工作负载将如何映射到不同的硬件架构上。

## 第 3 节（00:30 – 00:45）

[30:01](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=1801s) Deep, deep and fast iteration. It really isn't. The teams are working separately. It's in same building, same rooms many times. Deep, daily interaction. I talk to, whether it's Korai or Demas multiple times a week, et cetera. So it really is a super fun aspect of work. That's awesome. And eventually their models will help with chip design. We're using Gemini to design hardware for future Geminis as well. That's really cool. I want to come back to that a little bit later on the collaboration itself. I guess is there an impedance mismatch still of just, I figure the cycle times are probably just slower when you when you're dealing with hardware, then then then your deep mind folks get to deal with on the software side.

> **译**：深度且快速的迭代。团队并不是各自为战，很多时候大家就在同一栋楼、同一个房间里，每天都有深入的交流。无论是 Koray 还是 Demis，我每周都会和他们沟通好几次等等。所以这确实是工作中超级有趣的一部分。太棒了。而且最终他们的模型也会帮助设计芯片。我们也在用 Gemini 为未来的 Gemini 设计硬件。这真的很酷。关于合作本身，我待会儿还想再聊回这个话题。不过我想问，这里面是不是仍然存在一种“阻抗失配”？我猜你们在做硬件时的迭代周期，大概就是比 DeepMind 团队在软件这边要慢一些吧。

[30:47](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=1847s) And I figure your planning cycles are much further ahead. And so how much room do you actually have to adjust? Yeah, it's a really good question. I mean, we are planning hardware two, three, four, 5 years in advance. No question. In other words, we talked about TPU 8. I, and AT, just now that we announced, but you can imagine that 9, 10, and maybe some others are in concept execution to something else. And so they, and they might be, um, years out if you're working with model architecture by default, you're not going to be thinking years out.

> **译**：我想你们的规划周期要超前得多，那你们实际上有多大的调整余地呢？是的，这个问题问得非常好。我是说，毫无疑问，我们会提前两、三、四甚至五年去规划硬件。换句话说，我们刚才聊到了刚发布的 TPU 8i 和 8t，但你可以想象，第 9 代、第 10 代，甚至可能还有其他一些芯片，正处于从概念到落地等不同阶段。所以这些项目可能还在几年之后，如果你平常做的是模型架构，默认情况下并不会往好几年后去想。

[31:19](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=1879s) But I think this is also the great thing about how the company has grown up together. And, you know, the worst Google research and Deep Mind and Transformers being invented, all of this was happening in these overlapping rooms as well. So in other words, there's a whole generation of researchers who've grown accustomed to being able to influence the hardware. And knowing that the hardware is operating on multi-ear cycles. And they also know that, look, if they have a small tweak that's going to deliver like one% or 0.5% or something like that for a chip that's about to tape out, they're probably not going to come to us because they know enough to know that actually it's not like software where you can just do a change list and it's going to ship to production in 2 weeks time.

> **译**：但我认为，这也是我们公司一路共同成长起来最棒的地方。你知道，Google Research、DeepMind 的起步以及 Transformer 的发明，所有这些也都是在这几间彼此交融的房间里发生的。换句话说，有一整代研究员都已经习惯了能够去影响硬件设计，同时也知道硬件是按多年周期运作的。而且他们也明白，如果他们有一个小改动，对于一款即将流片的芯片只能带来比如 1% 或 0.5% 左右的提升，他们大概不会来找我们，因为他们很清楚这不像软件那样，只要提交一个变更列表，两周后就能发布到生产环境。

[32:00](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=1920s) Like it actually stopping a tape out is a big deal. But they also know if they've got a big, like a really good opportunity. Yes, we're absolutely going to work together to figure out if we can get it in there. So, as I said, it's multiplicative in terms of where the benefits come from. The hardware does lift all the types, right? And so significant portions of the Deep Mind team. We're so grateful for it. an amazing team. But significant portions of it are thinking about how do I influence the roadmap? Because it's actually a pipeline.

> **译**：实际上，叫停一次流片是一件非常大的事。但他们也知道，如果他们手头有一个重大机会，比如一个真正绝佳的机会，那我们绝对会一起协作，想办法看看能不能把它加进去。所以就像我说的，收益的来源是呈乘数效应叠加的。硬件确实能带来水涨船高的全面提升，对吧？因此 DeepMind 团队中有相当一部分人——我们非常感激他们，那真是一支了不起的团队——但其中相当一部分人都在思考：我该如何去影响技术路线图？因为这实际上是一条持续演进的研发管线。

[32:33](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=1953s) Like the idea I had 2 years ago, like it's in production now, and it's helping all the workloads at Google go faster, like that's a good feeling. It seems like an impossible task, though, to predict in 5 years, what workloads will be most common and what algorithmic breakthroughs will have occurred? Uh, doesn't seem like an impossible task? I, uh, hear you, that it would seem like an impossible task, but here's the awesome thing. And actually, we're working on writing this in great, great detail, and it's a lot of fun to do it.

> **译**：就像我两年前想到的一个点子，现在已经投入生产了，而且正在帮 Google 的所有工作负载跑得更快，那种感觉真的很棒。不过，要预测五年后哪些工作负载会最普遍、会出现哪些算法突破，这似乎是个不可能完成的任务吧？呃，是不是觉得像个不可能完成的任务？我理解你的想法，听起来确实像个不可能完成的任务，但最棒的地方就在这里。而且实际上，我们正在把这方面的内容非常、非常详细地写下来，写起来也特别有意思。

[33:03](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=1983s) The stunning thing is that, um, the TPU architecture, at a medium level of detail, not at a super high level of detail, hasn't really changed since TPUV1. Like, one way to look at it is the instructions set architecture for SCPU. Like you've got loads and you've got stores and you've got ads and you've got subtracts and branches and like, and yet what has the software on top of it done, right over that period of time? Same thing with TPUs. We have some fundamental instructions and some fundamental primitives. Of course, we've extended it.

> **译**：令人惊叹的是，从中等抽象层级来看——而不是从极其笼统的宏观层面来看——TPU 的架构自 TPU v1 以来其实并没有真正改变过。一种理解方式是把它类比成 CPU 的指令集架构：你有加载（load）、存储（store）、加法（add）、减法（subtract）和分支（branch）等指令，然而在这段时间里，构建在它之上的软件却演化出了翻天覆地的变化，对吧？TPU 也是如此。我们有一些基础指令和一些基础原语，当然，我们也对它进行了扩展。

[33:36](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=2016s) It's not like the instructions that hasn't gotten changed at all, but the primitives there in terms of specializing the numerics to very big, very large matrix multiply units, um, a uh, sparse core that manages uh, vector operations and scatter gather operations, et cetera. There's 5 or 6 things that really define a remote load store. That's another one. We can read and write remote memory through our ICI network. The fundamentals have been there, and they've extended this to many generations of models, many generations of even deep neural network, algorithms and model structures.

> **译**：倒也不是说指令集完全没有变化，但核心原语一直都在，比如针对超大规模矩阵乘法单元进行专门优化的数值计算、负责处理向量运算和分散-聚集（scatter-gather）等操作的稀疏核心（SparseCore）等等。真正定义这套架构的大概有五六项关键要素——远程加载与存储（remote load/store）就是另一项，我们可以通过 ICI 网络读写远程内存。这些基本盘一直都在，并且一路支撑着好几代模型，甚至好几代深度神经网络算法和模型结构的演进。

[34:15](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=2055s) Okay, speaking of shifting workloads, It seems like one of the biggest changes in workloads over the last year or so. I think it really started the beginning of this year, this calendar year was kind of the rise of the long horizon agent. Yes. And I would guess that's a very different shape of workload than kind of the quick turn LLM conversations of years past. What does that mean in terms of data center needs? Yeah, so I think there's 2 huge aspects to this. One is it's no longer human to, um, whatever you want to say, accelerate interaction.

> **译**：好的，说到工作负载的转变，过去一年左右工作负载最大的变化之一——我觉得这其实是从今年年初、也就是这个自然年开始的——大概就是长程智能体的兴起。没错。而且我猜，这种工作负载的形态与前几年那种快问快答式的 LLM 对话截然不同。这对数据中心的需求意味着什么呢？是的，我觉得这背后有两个非常重大的方面。第一点就是，它不再是人与——呃，随你怎么叫吧——加速器之间的交互了。

[34:46](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=2086s) In other words, when you are typing at prompt on a web browser or on your phone or whatever, of course, in response to your prompt, there's going to be a bunch of work that happens. But then when the response comes back, you've got to read it. You've got to think about it, and then maybe you have a follow-up. That's going to be multiple seconds of interaction time. Now on Deep Horizon Agents. It's not, there's no human loop that is going to naturally rate limits how quickly requests are going to go to the model, right?

> **译**：换句话说，当你在网页浏览器或手机之类的设备上输入提示词时，为了响应你的提示词，后台当然会执行大量计算。但当回复返回后，你得先读一遍，思考一下，然后可能再追问。这就会产生好几秒的交互间隔。而现在在 Deep Horizon 智能体中，情况不是这样了，这里面没有人类参与的闭环来自然地限制请求发往模型的速率，对吧？

[35:15](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=2115s) So this what went from, you know, seconds, maybe 10s of seconds in terms of interaction time is not going into perhaps milliseconds, right? As soon as I get a response back, I can reason about it perhaps a bit, and then I can figure out what my next request is going to be. So that's big change one. Big change too is all that reasoning and all that parsing is gonna probably happen on a CPU. And that CPU is then going to have to probably think about, okay, what other state do I need to go gather before making my next prompt back into the model?

> **译**：于是，原本在交互时间上动辄几秒、甚至几十秒的间隔，现在缩减到了可能只有几毫秒，对吧？我一收到回复，就能稍微推理一下，然后立马决定我的下一个请求是什么。所以这是第一个重大变化。第二个重大变化是，所有这些推理和解析工作可能都得在 CPU 上完成。而且那个 CPU 随后可能还得思考：好，在把下一个提示词发回模型之前，我还需要去收集哪些其他状态？

[35:47](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=2147s) Like, in other words, I've learned something from this response. I'm gonna take another step, but I actually need to go grab some context. Maybe from DRAM, local to me, maybe from someone else's DRAM, on another CPU, maybe on SSD, or maybe on HDD somewhere else. So now, a huge amount of orchestration has to take place as well. So the design actually is changing pretty significantly where the demand for accelerated computer is going up. But the demand for CPU and networking and storage, the, you know, traditional data center, CPU, et cetera, is also going through the through the roof.

> **译**：也就是说，我从这次回复中学到了一些东西，正准备迈出下一步，但我其实需要先去抓取一些上下文。可能来自我本地的 DRAM，也可能来自另一台 CPU 上别人的 DRAM，或者在 SSD 上，甚至在别处的 HDD 上。所以现在还必须进行大量的编排调度。因此，数据中心的架构设计实际上正在发生相当重大的变化：一方面对加速计算的需求在上升，但另一方面，对 CPU、网络和存储——也就是传统数据中心里的 CPU 等基础设施——的需求也在急剧飙升。

[36:24](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=2184s) Does that mean you're putting more CPUs alongside your GP your GP racks then? So this is yeah, GPUTP racks. This is the key question is going back to this question of optimization and specialization. If we start putting lots of CPU racks and it is a question next to the GPUs and TPUs, that means that actually we can't fully specialize to the density and network requirements, let's say, of a TPU rack relative to a CPU rack. TP rack is going to be more dense than a CP rack. is probably going to need more networking than a CP rack.

> **译**：这是否意味着你们会在 GPU 机架旁边部署更多的 CPU 呢？嗯，是的，GPU 和 TPU 机架。这就是关键问题所在，又回到了关于优化与专业化的问题上。如果我们开始在 GPU 和 TPU 旁边放置大量的 CPU 机架——这确实是个值得探讨的问题——那意味着实际上我们无法完全针对密度和网络需求去做极致专业化，比如说 TPU 机架相对于 CPU 机架的需求。TPU 机架的密度会比 CPU 机架更高，而且可能也需要比 CPU 机架多得多的网络带宽。

[36:57](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=2217s) So in other words, now our building design. is gonna change. Another option is maintain your uniformity, put your TPUs or your GPUs all in one building and the building next door, but maybe put your CPUs and your, maybe your, um, and maybe by the way, the hard drives have to be in another building on the other side because they have yet another set of requirements. Now you need networking between these buildings at a pretty significant level. So, once you leave a building, the networking complexity goes up significantly, from a reliability perspective. from a cost perspective, latency goes up, probably acceptably, but still now you might go to 100s of microseconds, potentially more with queuing between the components.

> **译**：换句话说，现在我们的机房建筑设计也将随之改变。另一种选择是保持架构的统一性，把所有的 TPU 或 GPU 都放在同一栋楼里，而在隔壁那栋楼里放置你的 CPU，或许还有你的……呃，而且顺便说一句，硬盘可能还得放在另一侧的另一栋楼里，因为它们又有另一套完全不同的需求。这样一来，你就需要在这些楼宇之间建立相当高规格的网络互联。于是，一旦跨出单栋建筑，网络复杂度就会大幅攀升——无论是从可靠性角度还是从成本角度来看；延迟也会增加，虽然可能还在可接受范围内，但即便如此，现在延迟可能会达到数百微秒，如果算上组件之间的排队时间，还可能会更高。

[37:43](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=2263s) So the considerations do change in pretty interesting ways. Your job is hard. That's fun. It's fun, yeah. What's happening on the networking side? And I've heard that Google's always been at the forefront of the newest in networking, including optical. Can you say a word on what is like the state of obstacle networking? You know, we at Google, this was probably 15, 16 years ago, were among the 1st to bring, um, essentially, uh, what's called wave division multiplexing. where you could put multiple signals on single fiber within the data center.

> **译**：所以这些考量确实会以相当有趣的方式发生变化。你的工作可真不容易。这很有趣。确实很有趣，是的。网络这边现在是什么情况？我听说 Google 在最新网络技术方面一直处于前沿，包括光网络。你能谈谈目前光网络的现状是怎样的吗？你知道，我们在 Google——这大概是在十五六年前了——是最早引入基本上被称为波分复用技术的公司之一，借此可以在数据中心内的单根光纤上承载多个信号。

[38:20](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=2300s) And we actually leverage that for all of our communication between racks. At the same time, we introduced technology, along with wave division multiplexing, called optical circuit switching. And essentially what optical circuit switching does is in contrast with traditional electrical packet switching. What it does is it transmits and moves data entirely in the optical domain. The great thing about that is. And so let me describe the technology that underpins it in a packet switch. You would take a packet that has a header, you would look at it in the electrical domain, figure out where the packet is headed, and its header might have an IP address that says, okay, where do I head it?

> **译**：实际上，我们在机架之间的所有通信中都利用了这项技术。与此同时，我们与波分复用技术一道引入了所谓的“光路交换”技术。本质上，光路交换所做的事情与传统的电分组交换截然不同，它完全在光域中传输和搬运数据。这样做的好处在于——那么我先介绍一下分组交换机背后的技术：在分组交换机中，你会收到一个带有包头的数据包，在电域中读取它，判断这个数据包要发往哪里，而它的包头里可能带有 IP 地址，用来指明“好，我该把它送到哪里？”

[39:03](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=2343s) You look up, okay, for that destination, you look up in a table, what port do I forward it along? So basically 1000000000s, 1000000000s and 1000000000s, perhaps 1000000000s of packets coming through at super high speed per second, you're forwarding them along. Optical circuit switching says, I'm not touching these bits in the electrical domain. What I'm going to do is I'm going to figure out for an input port, which output port to send the light to. Okay, and now I have, there's multiple ways to do this. The one that we started with is called Mems, uh, switches, microelectrical motors that basically control mirrors in 3D.

> **译**：你会去查表：针对这个目的地，在表里查出我应该沿着哪个端口转发它。所以基本上每秒都有数十亿、数十亿甚至数十亿个数据包以超高速率涌入，而你就在不断转发它们。而光路交换则说：我不在电域里触碰这些比特；我要做的，是针对某个输入端口，确定要把光发送到哪一个输出端口。好，实现这一点有多种方式。我们最初采用的一种方式叫做 MEMS 开关，也就是在三维空间中控制微镜的微电机。

[39:41](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=2381s) So we can now programmatically take a box that might have, you pick 128 ports, 256 ports, some number like that, and we can configure every input port for fiber that comes into it. Map it to an output port, and then change the rotation of mirrors where the light literally shines down on these mirrors and gets reflected to the right output port. Initially, the reason we did this twofold was to create locality between groups of racks. Let's say I had a compute cluster. And a storage cluster. And both of them were in support of again, making it up search.

> **译**：因此，我们现在可以通过编程方式控制一个设备，它可能有——随你怎么选——128 个端口、256 个端口或类似规模，我们可以为接入其中的每根光纤配置输入端口，将其映射到某个输出端口，然后改变微镜的旋转角度，让光线实打实地照在这些镜面上，再反射到对应的输出端口。最初我们这么做的原因有两个，首先是为了在不同机架组之间建立局部性。比方说，我有一个计算集群和一个存储集群，而这两者都在支撑——再随便举个例子——搜索服务。

[40:17](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=2417s) We knew that these 2 clusters would talk to each other a lot, so we would configure the mirrors to create shortcuts, purely optically, between those 2 clusters. Clusters of racks. That was reason number one. Reason number 2 was we wanted to be able to expand the network and contract the network. Without actually moving any fiber. And without working into the details, I could draw this on a board, the optical circuit switch would allow you to actually reconfigure the spine of the network, to expand it or to shrink it without a human being, having to do anything, literally a controller, that would manage that.

> **译**：我们知道这两个集群之间会频繁通信，于是就会配置这些微镜，在这两个集群——也就是机架集群——之间以纯光学的方式搭建起捷径。这是第一个原因。第二个原因是，我们希望能够在不实际挪动任何光纤的情况下扩展或收缩网络。不必深入细节——我其实可以在白板上画出来——光路交换机能够让你直接重新配置网络的脊层架构，对其进行扩容或缩容，而完全不需要人工做任何操作，纯粹由一个控制器来管理这一切。

[40:51](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=2451s) Now, fast forward to TPUs, uh, a TPU, uh, has a tourist apology that connects all the TPUs to one another directly. Well, I talked about throughput and good put earlier. One of the things that we can do is if we have a TPU rack that fails, we can replace it with another TPU rack without moving any fiber. Again, I'd have to wave my hands or draw the whiteboard, but essentially, we can say we have a spare rack available at all times. And when ARAC fails, we redirect the light to that new rack. And that can be done in milliseconds.

> **译**：现在快进到 TPU：TPU 采用了环面拓扑，将所有 TPU 直接彼此相连。我之前谈到过吞吐量和有效吞吐量。我们能做到的一件事是，如果某个 TPU 机架发生故障，我们可以在不移动任何光纤的情况下用另一个 TPU 机架替换它。同样，这我得比划一下或者在白板上画图说明，但本质上就是，我们可以始终备有一个空闲机架。当某个机架出现故障时，我们就把光路重定向到那个新机架上。而且这在毫秒级时间内就能完成。

[41:30](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=2490s) Why do you have the fiber at all then? As opposed to fully free space. Yeah, it's a very good question. Attenuation lost, and the bandwidth would drop. dramatically. Furthermore, across the range of a very large building, aiming everything without the benefit of fiber to connect it altogether, in 3D would be challenging to possibly impossible. We've talked about it. We've talked about it actually, and there have been some really interesting discussions. But yes, it's mostly in fiber, but then when they hit the optical circuit switch, essentially the light then literally shines down on these tiny chips.

> **译**：那为什么还要用光纤呢？而不是完全采用自由空间光通信。是的，这是个很好的问题。信号衰减损耗会很大，带宽也会急剧下降。此外，在一座大型建筑的尺度范围内，如果不借助光纤把一切连接起来，要在三维空间里精准对准所有设备将极具挑战性，甚至几乎不可能。我们确实讨论过这个想法，而且展开过一些非常有意思的探讨。不过是的，大部分传输还是通过光纤完成的，然后当光信号到达光路交换机时，光束实际上就直接照射在这些微型芯片上。

[42:08](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=2528s) So, um, that's one big direction of networking. There's but there's there's a lot. I mean, I would say networking is exploding in terms of its capabilities and need, frankly, in the data center. So cool. We can have an entire conversation. Yes, it is very, very cool. Even like that, going back to the picture from ineffable, it was all the cables that cut them in these eyes. Exactly. Yeah, and those cables, eventually, some of them wind up at optical circuits, which in our data centers. makes sense. Okay, when the flip to talking about power,

> **译**：所以，嗯，这就是网络技术的一个重要发展方向。不过还有很多其他方面。我的意思是，坦白说，数据中心里网络技术的能力和需求都在呈爆发式增长。太酷了。这个话题我们能聊上一整场。是的，确实非常非常酷。就像回到 Ineffable 的那张照片，最引人注目的就是里面密密麻麻的线缆。没错。是的，而那些线缆中的一部分，最终就会接入我们数据中心里的光路系统。很有道理。好的，接下来想切到电力这个话题，

[42:37](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=2557s) You've been talking about good put per watt and other units per watt makes me think per watt means power is kind of the binding constraints or the scarce constraints or the expensive constraints in some way. You know, so I get asked this question, what is the biggest constraint that we face? And, um, the reality is there is no single biggest constraint that we face, they're all constraints, they're all super hard. It could be, and they shift continuously. But if I had to answer fundamentally, uh, I would say that power is the single most fundamental constraint that we face.

> **译**：你一直在谈论每瓦有效吞吐量以及其他以每瓦为单位的指标，这让我觉得“每瓦”意味着电力在某种程度上是硬性约束、稀缺约束，或者是昂贵的约束。你知道，我经常被问到这个问题：我们面临的最大约束是什么？嗯，现实情况是，我们面临的并不是某一个单一的最大约束，所有这些都是约束，而且都极其棘手，而且它们还在不断变化。但如果必须从根本上回答的话，呃，我会说电力是我们面临的最根本的单一约束。

[43:07](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=2587s) Like everything else seems, uh, like we know how to solve them and it's a question of um, solving them over some period of time, power. Yeah, I think the way that you put it is really nice. It's a it's a binding long-term issue that we do not have a. I mean, they're, you know, nuclear. you know, perhaps nuclear is going to abundant clean energy, uh, which would solve a lot of problems, uh, for sure when that happens and when it happens at scale, uh, still, still unknown. And so how does it work in practice? You know, you're standing up a new data center, it needs a gigawatt of power.

> **译**：感觉其他所有问题，呃，我们似乎都知道该如何解决，只是需要花一段时间去攻克，而电力则不然。是的，我觉得你总结得非常到位。这是一个我们还没有……的长期硬约束问题。我的意思是，你知道，还有核能。也许核能未来能带来充沛的清洁能源，这无疑会解决很多问题，但这件事何时能实现、何时能规模化落地，呃，目前依然还是未知数。那么在实践中到底是怎么运作的呢？比方说，你要建一座新的数据中心，它需要 1 吉瓦的电力。

[43:44](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=2624s) I imagine you can't just call PG&E and say, hey, please send a giggle a lot of power. So, what does provisioning power actually look like? And are you having to actually really integrate all the way down to, like, you know, doing your own turbines or how do you solve the power bottleneck? Yeah, it's again, it's a big question, important question. We do our preferred model at Google is always to be utility connected, to be good connected. So it's the equivalent of calling your... Oh, so you can just call PG&E. Exactly.

> **译**：我想你总不能直接给 PG&E 打个电话说：“喂，请给我们送 1 吉瓦的电过来吧。”那么，实际的电力供给流程究竟是什么样的呢？你们是不是真的得一路垂直整合到底，比如自己搞涡轮发电机之类的，还是说你们如何解决电力瓶颈？是的，这又是一个很大的问题、很重要的问题。我们在 Google 首选的模式始终是接入公用电网，也就是实现并网。所以这就相当于给你的……哦，所以还真能直接给 PG&E 打电话啊。没错。

[44:13](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=2653s) You call very politely, your favorite utility, wherever it is that your data center is. And of course you give them many, many years of notice. So in other words, if we're talking about a gigawatt scale. It's not something that you can say, hey, I need to give a what tomorrow when you can start billing me. It's something that we co- plan together. You know, for us, it's something that we also take very seriously from the perspective of ensuring that when we work with these utilities, the costs of putting that infrastructure in place, the, we could get into long conversations, uh, long conversations just on this topic as well, that we cover those costs because with the way that billing works, it actually could be that by the act of the utility building that capacity for us, let's say, other people's rates could go up.

> **译**：你会非常客气地给你中意的那家电力公司打电话，不管你的数据中心建在哪里。当然，你得提前很多很多年就通知他们。换句话说，如果我们要谈论吉瓦级规模的电力需求，这绝对不是那种你可以说“喂，我明天就要 1 吉瓦的电，你们什么时候开始给我计费”的事情，而是需要我们共同规划的。你知道，对我们而言，还有一点我们也非常重视，那就是确保在和这些公用事业公司合作时，部署这些基础设施的成本——呃，光这个话题我们也能长篇大论地聊上很久——确保由我们来承担这些成本，因为按照现有的计费方式，如果电力公司为了我们而建设这些供电容量，实际上可能会导致其他人的电费上涨。

[44:56](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=2696s) In theory, what we ensure is that actually, let's say the transmission lines that have to be built, upgraded, uh, additional utility based stations, et cetera, that we pay for those as well.

> **译**：理论上，我们要确保的是，实际上比如需要新建或升级的输电线路、额外的电力设施站点等等，这些费用也由我们来承担。

## 第 4 节（00:45 – 01:00）

<figure>
  <img src="assets/studio-2.jpg" alt="Sequoia Training Data 访谈现场：Google's AI Infrastructure Chief, Amin V">
  <figcaption>演播室现场实景：<strong>Sequoia Training Data · Google's AI Infrastructure Chief, Amin Vahdat, on the P</strong></figcaption>
</figure>

[45:06](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=2706s) But so it is a long planning process. It can absolutely be the case that in, let's say that we need a gigawatt in, I'll make up a date, uh, 2028. Uh, and the utility can get us a gigawatt in 2029. They can get us, let's say, 700 megawatts in 2028. So now we might be left with a question of how do we cover those 300 megawatts or one answer is just wait. Another answer is to say, okay, well, would we figure out how we generate some subset of that power ourselves? And maybe that would be with solar cells, or with batteries, as a backup, et cetera.

> **译**：不过这确实是一个漫长的规划过程。完全可能出现这样的情况：比方说，我们在——我随便编个年份——2028 年需要 1 吉瓦的电力，而电力公司到 2029 年才能给我们提供 1 吉瓦，2028 年大概只能给我们 700 兆瓦。那么现在我们可能就面临一个问题：怎么补足那 300 兆瓦的缺口？一个办法就是干等；另一个办法就是说，好吧，那我们能不能想办法自己发一部分电？也许是用太阳能电池，或者用电池作为备用电源等等。

[45:42](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=2742s) Would it be for other sources? So then we again work with the utility. So it might also be a combination where we might maintain some powered generation local and have the capability even when the utility comes online. Uh, fully, let's say the gigawatt scale where we could actually provide power back to the grid. So having that when they need it as well. So in other words, there might be the one way to look at it is there might be the 2 weeks of the year. Maybe it's the hottest 2 weeks of the year, where there's huge amount of residential demand.

> **译**：还是用其他能源？于是我们又会和电力公司合作。因此这也可能是一种组合方案：我们在本地保留一定的发电能力，并且即使在电力公司全面上线之后——比方说达到吉瓦级规模时——我们依然有能力把电力反向输送回电网，在他们需要的时候也能提供支持。换句话说，可以从这样一个角度来看：一年当中可能会有那么两周，也许是一年里最热的两周，居民用电需求会极其庞大。

[46:14](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=2774s) If we have some local generation, we can then provide that back to their grid as well. So it really is working over multiple years with the utilities for us. Why is your preference to do that versus to kind of go, like, to work with the utilities as opposed to to kind of vertically integrate yourselves? Yeah, so, um, the main main reason is flexibility and uplift on both sides. So 11 way to look at it is, um, statistical multiplexing or if you want the law of uh, large numbers, if we need to have a gigawatt of uh, power, let's say we want to have that with 99.99% plus reliability.

> **译**：如果我们有一些本地发电能力，届时就能把这些电也回馈给他们的电网。所以对我们而言，这真的是一个与电力公司持续合作多年的过程。为什么你们更倾向于这样做，也就是和电力公司合作，而不是自己搞垂直整合呢？是的，最主要的原因在于灵活性以及双方的共赢提升。一种看待方式是统计复用，或者说如果你想用“大数定律”来理解也可以：如果我们需要 1 吉瓦的电力，并且希望它达到 99.99% 以上的可靠性，

[46:52](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=2812s) Probably means we have to build 2 gigawatts of power. Right? At that level, 99.99 or 99.999. You have to have one +one redundancy. That gets expensive. And then making sure that that's going to be ideally a clean energy source, probably right next to our data center. That can also be challenging. Now, if we partner with the data center. Again, maybe we have some amount of that that we can bring ourselves, that we can give to the grid when they need it less, that we can take their powers. In other words, by leveraging that statistical multiplexing over a much larger base.

> **译**：可能就意味着我们得建 2 吉瓦的发电设施，对吧？到了 99.99% 甚至 99.999% 这种级别，你必须做到 1+1 冗余，这就会变得非常昂贵。而且还要确保它最好是清洁能源，最好就在我们数据中心旁边，这同样颇具挑战。而现在，如果我们与数据中心合作——同样地，也许我们可以自己带入一部分电力，在电网需求较少时输给电网，同时也能取用电网的电力——换句话说，就是在一个大得多的基数上利用这种统计复用，

[47:24](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=2844s) Actually, everybody wins. We win the grid wins, residences win, et cetera. We prefer that. I mean, in rare, rare cases, we will do it, let's say, behind the meter, but even then, we're doing it under the assumption that we're going to work with the utility where it might be a year later. We want to be connected to the grid. Again, it's an uplift for us. It's an uplift with the grid. Makes sense. How do you decide how big to make a data center? Yeah, that's that's an art and it's a source of significant debate. You know, at some point, you know, we had a debate.

> **译**：实际上，所有人都是赢家。我们赢，电网赢，居民用户也赢，等等。我们更倾向于这种方式。当然，在极少数情况下，我们也会采用比如“表后供电”的方式，但即便如此，我们也是基于日后要与电力公司合作的前提去做的，哪怕要等上一年，我们也希望能接入电网。说到底，这对我们是增益，对电网也是增益。有道理。那你们是怎么决定一个数据中心要建多大的？是啊，这门学问挺讲究艺术性的，而且也引发过不少争论。你知道，在某个阶段，我们确实为此争论过。

[47:57](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=2877s) I remember even 10 plus years ago, 15 years ago, big debated Google. Should we just put everything into one data center? Like back then it was going to be a gigawatt. which was... Yeah, different times, like 10, 15 years old. Like, we're going to have a giggle at the center. So one obvious concern there is single point of failure, right? If you're looking at things from a 30-year perspective. That's a huge concern. You know, on the other hand, if you're talking about training workloads today, Bigger is better. And I was having more because from a networking perspective, actually.

> **译**：我记得甚至在十多年前、十五年前，Google 内部就有过一场大争论：我们是不是应该把所有东西都放进一个数据中心里？当时说的是建一个 1 吉瓦的数据中心，这在……是啊，时代不同了，十多年前、十五年前嘛，就好像说我们要建一个吉瓦级的数据中心。所以这里一个很明显的顾虑就是单点故障，对吧？如果你从 30 年的时间跨度来看待这件事，那是个非常大的隐患。但另一方面，如果你谈的是如今的训练工作负载，那是越大越好。而且实际上从网络角度来看也是如此。

[48:30](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=2910s) You want to have things concentrated in as small a distance as possible. But then again, uh, 2 issues, single point of failure, but then also now power availability. Well, a gigawatt was huge 10 or 15 years ago, but imaginable. Um, there's no way anywhere in the country or the world. We're going to get the total requirements of Google built in one place. It's just not going to be possible. So now what's the optimum size? Uh, again, we have models for this, simulators, uh, et cetera. But this, it also depends on, look, in some places we're going to be at the edge of the network or we're going to be in country, that might be 10s of megawatts.

> **译**：你希望把所有设备集中在尽可能小的空间距离内。但话又说回来，这里有两个问题：一个是单点故障，另一个是如今的电力供应能力。1 吉瓦在十或十五年前虽然算是个庞然大物，但当时还是可以想象的。嗯，现在无论在全国还是全世界任何地方，我们都不可能把 Google 的全部算力需求都建在一个地方，这根本不可能实现。那么现在最佳规模是多少呢？同样，我们对此有专门的模型、模拟器等等。但这也取决于具体情况：你看，在有些地方，我们会部署在网络边缘，或者落地到某个国家本地，那可能就是几十兆瓦的规模。

[49:08](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=2948s) We actually partner with ISPs. That might be Iraq. Like, literally, it could be Iraq. This is a training cluster. Okay, maybe that's going to be closer to a gigawatt. Um, some other sites might be 100s of megawatts, uh, etc. Interesting. I love to understand how you think about the portfolio lifecycle management. So, I guess my guess would be that, you know, the biggest, newest clusters are used for training the latest frontier model, and then you kind of recycle the other stuff and run inference on it. Is that is that like a fair framework?

> **译**：我们实际上还会和 ISP 合作，那可能就是一个机架，真的，字面意义上可能就只有一个机架。而如果是训练集群，好，那规模可能会接近 1 吉瓦；另外一些站点可能是几百兆瓦，诸如此类。很有意思。我很想了解你是如何看待整体基础设施组合的生命周期管理的。我猜想大概是这样的：最大、最新的集群用来训练最新的前沿模型，然后你们会把其他旧设备再利用起来跑推理。这个理解框架合理吗？

[49:42](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=2982s) Are you are you also standing up inference specific clusters? How does that all work? Very reasonable framework that you're thinking about, and I think makes a lot of sense, but I would say that the demand for inference is such that we can't just rely on, whatever, older training clusters that are no longer being fully used, just for training, as the basis for inference, and also, if you think about it, we might centralize again, in a particular year, into a small number of large sites, our training clusters. And there is benefits to keeping the network distance between them.

> **译**：你们是不是也会专门建设用于推理的集群？这整套机制是怎么运作的？你想的这个框架非常合理，我也觉得很有道理，但我想说，如今推理的需求量实在太大了，我们不能只靠那些不再完全用于训练的老旧训练集群来作为推理的基础，而且你想想看，在某一年里，我们可能会再次把训练集群集中部署到少数几个大型站点中。并且保持它们之间的网络距离是有好处的。

[50:13](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=3013s) Uh small. So now that's wherever they're located in the world, they're probably going to be, let's say, on the same continent, or they might be even in the same portion of a continent in a particular year. So now you might be left with not enough serving capacity on the other continents. et cetera. So then, okay, actually we then have to go build the specialized inference elsewhere across the world. So I think your intuition is spot on, but not wholly. In other words, it really does have to be, okay, here the training clusters, yes, probably they're going to be used for serving in some number of years.

> **译**：呃，保持得很小。这样一来，无论它们建在世界哪个角落，在某一年里它们很可能会集中在同一个大洲，甚至同一个大洲的同一片区域。于是你在其他大洲就可能会面临推理服务算力不足的问题，诸如此类。所以这样的话，好吧，实际上我们就必须到世界各地去建设专门的推理集群。所以我觉得你的直觉非常准确，但还不完全是那样。换句话说，实际情况必须是这样：没错，这些训练集群过几年后很可能会转去提供推理服务，

[50:46](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=3046s) But then we're also having to build the serving clusters as well. And you're serving clusters. Are they different than the training clusters? Like are they smaller? Is there, are they, are they cheaper per per megawatt? Uh, not necessarily cheaper, actually? Because for serving, there is more need to co-locate compute networking and storage. And so that then we get to the inability to specialize. So for training, you actually have this big density, uniform deployment, et cetera. Whereas for serving, you're going to have to have the mix of storage, compute, and accelerators.

> **译**：但同时我们也必须另外建设推理服务集群。那你们的推理服务集群和训练集群有什么不同吗？比如规模会更小吗？每兆瓦的成本会更低吗？呃，其实未必更便宜。因为对于推理服务来说，更需要把计算、网络和存储部署在一起。这样一来，你就无法做到高度专门化了。所以在训练场景下，你可以实现极高密度、统一规格的部署等等，而在推理服务场景下，你就必须同时混合配置存储、计算和加速器。

[51:21](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=3081s) Furthermore, for, um, it's a very interesting aspect of this that we could go into more detail on as well. But for serving, you actually don't want to have too much in one place. You want to be serving your workloads from all over the planet. But now, uh, we wind up having, um, individual model endpoints and there actually can be variations of models. So now we have to spread these models out across the world, also accounting for locality. So they will be smaller. They'll actually be less vertically integrated, probably.

> **译**：此外，呃，这也是一个非常有趣的方面，我们还可以更深入地探讨。但在推理服务方面，你其实并不想把太多算力集中在同一个地方。你会希望从世界各地为你的工作负载提供服务。但现在，呃，我们最终会有各种独立的模型端点，而且模型本身实际上也会有各种不同的变体。所以现在我们必须把这些模型部署到世界各地，同时还要考虑到地域局部性。因此，它们的规模会更小，垂直整合度实际上也可能会更低。

[51:53](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=3113s) And the infant site. Super interesting. So, if you made a dentist 5 years ago, you know, state of the art accelerator 5 years ago, was very different, vastly less efficient than the ones that are being made today. Do you actually go back and like swap out the chips in those in those old data centers? And I know this kind of relates to there's been an ongoing debate, I think, of like what is the actual useful life of a chip? Yeah, yeah, so, you know, I've been on record of saying this in one of my more, I was surprised by how much pickup this I had, but, but, you know, I said that our 7 and 8 year old TPUs are still at 100% utilization.

> **译**：还有推理这一块，非常有意思。如果你五年前建了一个数据中心，要知道，五年前最先进的加速器跟现在制造的相比非常不同，能效要低得多。你们真的会回头去把那些老旧数据中心里的芯片替换掉吗？我知道这有点关系到一个一直在持续的争论，就是芯片的实际使用寿命到底有多长？是的，是的，你知道，我以前公开说过这个——那次发言引起的关注度让我很惊讶——我当时说，我们用了七八年的 TPU 目前利用率仍然达到 100%。

[52:29](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=3149s) Wow. Uh, and... I think I saw this. I think that was. Which was, yeah, I didn't mean for it to be a meaningful statement, but it was a meaningful statement, apparently. Yeah, so our older TPUs, GPUs, but our older TPUs are seeing significant utilization. We do replace them. In the end, there's a question of, okay, have they depreciation lifetime is approximately 6 years. So once they're fully depreciated, uh, and given the power efficiency of newer generations, et cetera. It does make sense to replace them and upgrade them.

> **译**：哇，呃，而且……我好像看过这个说法。我记得有这事。那句话其实，嗯，我原本没想把它说成什么重磅表态，但显然大家把它当成了很重磅的表态。是的，我们较老的 TPU、GPU——尤其是我们较老的 TPU——确实保持着很高的利用率。我们确实会替换它们。归根结底，这里存在一个问题：好，它们的折旧年限大约是 6 年。所以一旦它们完全折旧完毕，呃，再加上新一代产品的能效优势等等因素，把它们替换并升级确实是合理的。

[53:00](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=3180s) It's not that we, I mean, we do replace the chips, but it's really the systems. So in other words, we think in terms of pods. So ATPU, let's say, um, AT pod might be 9600 chips. And it might be 40 something, 152 racks, et cetera. So then we would say, okay, we're going to pull out that pod, and we're going to replace it with a, whatever it is, TPU 12 or 13 or 14 pod, it might not be a perfect fit. Then we have to. In other words, the new pods footprint might not be a perfect fit for the old pods vacancy. We then just have to account for that and we have to figure out how we would retrofit.

> **译**：并不是说我们——我的意思是，我们确实会替换芯片，但真正替换的其实是整套系统。换句话说，我们是以 Pod 为单位来考虑的。比如说，一个 TPU Pod 可能有 9600 颗芯片，可能有四十多台或 152 个机架等等。然后我们会说，好，我们要把那个 Pod 撤出来，换成新一代的，不管是 TPU 12、13 还是 14 的 Pod，它可能没法完美适配。那我们就必须——也就是说，新 Pod 的占地和规格可能没法完美契合旧 Pod 腾出来的空间。那我们就必须把这一点考虑进去，并想办法如何进行改造适配。

[53:38](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=3218s) We can't plan that because we don't know what that many generations of TPUs are going to be. So then it's, again, a bit of an art to figure out how we would, and it's actually hard work, figure out how we would decomp, and then replace as quickly as possible with new TPs. You've written publicly about open standards. Can you say more than that? Yeah, so I think that's the, we talked about this interoperability question. And so for us, while we support vertical integration and we make it possible to, you know, extract just as much performance as you want.

> **译**：我们没法提前规划这些，因为我们不知道未来那么多代 TPU 会是什么样子。所以，这就又有点像一门艺术，得琢磨我们该如何——而且这实际上也是件苦差事——琢磨如何把旧设备下线拆除，然后尽可能快地用新的 TPU 替换上去。你曾公开发表过关于开放标准的文章，能就此多谈一些吗？是的，我觉得这就是我们之前聊到的互操作性问题。对我们来说，虽然我们支持垂直整合，并且让用户能够，你知道，尽可能充分地榨取出全部性能。

[54:10](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=3250s) For us, it's really important to, um, not force lock in and not force a sort of walled garden in terms of how the system works. So, you know, for, I mean, I'll give one example. At Google, we've developed a model development framework called Jax. We like it a lot. We think it's really, really good. And we use it extensively internally. Many of our customers like PyTorch. And so one thing we could say is, hey, if you want to run on TPUs, um, you got to use Jax. It's the best. I mean, I'm being facetious a little bit, but maybe it is, maybe it isn't.

> **译**：对我们而言，非常重要的是，呃，不要强行搞生态锁定，也不要在系统的运作方式上强行筑起某种“围墙花园”。所以，你知道，我举个例子。在 Google，我们开发了一个叫 Jax 的模型开发框架。我们非常喜欢它，觉得它真的非常出色，而且我们在内部也广泛使用它。而我们的许多客户喜欢 PyTorch。所以按理说我们本可以放话：“嘿，如果你想在 TPU 上运行，呃，你就必须用 Jax，它是最好的。”当然，我这话有点开玩笑的意思，不过也许它确实是最好的，也许不是。

[54:48](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=3288s) We think it's the best, and that's your only choice, because it's so great. Or we could say, look, if you like Jax, we like Jax, if you like Jax, you can use it. But if you like Pie Torch, we have Torch TPU. where your unmodified models, et cetera, can run. With, and you know, we've seen this throughout history, uh, actually, with many, many examples, I've used the example of, um, IP. Why did the internet protocol win? There were actually many competing protocols to IP. This is ancient history in the 70s and early 80s.

> **译**：“我们认为它是最好的，而且这是你唯一的选择，因为它太棒了。”或者我们可以说：“看，如果你喜欢 JAX，我们也喜欢 JAX，如果你喜欢 JAX，就可以用它。但如果你喜欢 PyTorch，我们有 TorchTPU，你未经修改的模型等等都可以在上面运行。”而且你知道，其实纵观历史，我们见过非常多的例子，我曾用过 IP 的例子。为什么互联网协议（IP）会胜出？当年其实有很多与 IP 竞争的协议。这都是 70 年代和 80 年代初的陈年往事了。

[55:20](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=3320s) Why did IP win? It was because it was open standard, and it was this narrow waste to the hourglass where anything could run on top in terms of software. And anything could run on underneath it in terms of hardware. So open standard, interoperable. Anyone who brought IP could plug into a router port and become part of the internet. Like that was beautiful. And that's what allowed the internet to explode in its growth and reach across the world. So we really do believe in those open standards in terms of plug-in points.

> **译**：IP 为什么能胜出？因为它是开放标准，而且它是沙漏模型中那个窄腰，在软件层面，任何东西都可以运行在它之上；在硬件层面，任何东西都可以运行在它之下。开放标准、可互操作。任何支持 IP 的人都可以接入路由器端口，成为互联网的一部分。这真是太美妙了。正是这一点让互联网实现了爆发式增长并触达全世界。所以我们真的非常相信接入点上的这些开放标准。

[55:53](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=3353s) Now, if you want to plug in something highly specialized. You can. If you think that you've got a better thing to plug into our framework, you absolutely can. But we want to really support open standards, ideally open source surrounded as well. It's too big and too important to build out to be, you know, any one vendor is closed proprietary. Yeah, we really believe that. And it's got to be one of choice. And that's also why, for example, we fully support and have TPUs, GPUs, other accelerators, et cetera. Yeah. How has day-to-day life for your team changed with AI?

> **译**：如果你想要接入高度定制化的东西，完全可以。如果你觉得你有更好的东西可以接入我们的框架，也完全没问题。但我们真正想支持的是开放标准，理想情况下周围还伴随开源生态。这个建设规模太大、太重要了，不能成为任何单一厂商封闭专有的东西。没错，我们真的深信这一点。它必须是一个能提供选择的体系。例如，这也是为什么我们全力支持并同时拥有 TPU、GPU 以及其他加速器等等。是啊。AI 给你们团队的日常工作带来了怎样的变化？

[56:27](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=3387s) Where is it changing your your function the most? So I think the, the, whatever you want to say, the easiest answer is on the software engineering side, where, I mean, it's been documented externally quite a bit. So I think that we are at Google and my team using it to great effect in terms of our software developments, capabilities, but also, frankly, test, rollouts, even helping with design, et cetera. But there have been on the hardware side, which has maybe gotten less external coverage, also significant change.

> **译**：它在哪些方面对你们职能部门的改变最大？我想，不管你怎么看，最显而易见的答案是在软件工程方面，这方面外界已经有很多报道了。我觉得我们在 Google 以及我的团队正在非常高效地使用它，不仅用于软件开发、能力建设，坦白说，还用于测试、上线发布，甚至协助设计等等。但在硬件方面——这方面外界的报道可能没那么多——也发生了非常显著的变化。

[57:05](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=3425s) In other words, my hardware engineers. I was just looking at the numbers earlier today, in fact, are using AI using whatever the token counts, if you want, not the best metric, but it's still a metric. Our hardware engineers are using AI as much as the software engineers are. And productivity has gone up, time to, you know, time from design kickoff to tape out is shrinking. Time for bring up is shrinking. So another worst productivity is going up significantly. But then other maybe less expected changes, how we do data center design.

> **译**：换句话说，我的硬件工程师们——事实上我今天早些时候才刚看过数据——正在大量使用 AI，哪怕按 token 消耗量来算（虽然这不是最好的指标，但好歹算个指标），我们的硬件工程师使用 AI 的程度已经和软件工程师一样高了。生产力提升了，你知道的，从设计启动到流片的时间正在缩短，芯片点亮调试的时间也在缩短。换句话说，生产力正在大幅提升。此外还有一些或许没那么被预料到的变化，比如我们进行数据中心设计的方式

[57:39](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=3459s) has changed significantly. In other words, how we and how we evaluate, you mentioned, hey, do we do a gigawatt building or a 100 megawatt campus or 200 megawatt campus? In the past, this would be very detailed, very sort of um, spreadsheet driven, human driven processes. And it still is to some extent, but there's a lot of AI now involved that really streamlines the process in terms of planning and development as well. Interesting. Does like reasoning models or? Um, I wouldn't say quite yet reasoning models. It's not replacing human judgment, but it's, um, making it much easier to bring the necessary information together, like, uh, in, in one place. And, uh, basically, uh, put the right information in front of the humans making the decisions.

> **译**：也发生了显著变化。换句话说，我们如何进行评估，比如你刚才提到的，我们是建一座吉瓦级单体建筑，还是 100 兆瓦的园区，抑或 200 兆瓦的园区？过去，这会是非常细致、非常依赖电子表格和人工驱动的流程。现在在某种程度上依然如此，但如今已经有大量 AI 参与其中，在规划和开发方面都极大地简化了流程。很有意思。这用到的是推理模型吗，还是？嗯，我还不至于说是推理模型。它并不是要取代人类判断，而是让把必要的信息汇集到一处变得容易得多，并且基本上能把正确的信息呈现在做决策的人面前。

[58:28](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=3508s) Okay, I'm going to bring us home with 2 kind of out there, kind of fun questions. Yeah. Question number one. Orbital data centers. I've seen that, you know, Google is thinking about this quite seriously, and you don't need to comment on that, but, I mean, does the fact that people are seriously running the numbers on orbital computes mean that there are kind of serious binding constraints on Earth? And what do you think of orbital data centers? Yeah, it's an exciting direction. We are actually pursuing it. And we've referred to it with no tongue in cheek as a moonshot, as one of our big efforts that we're excited about investing in.

> **译**：好的，最后我用两个有点天马行空、挺有意思的问题来收尾。好。第一个问题：轨道数据中心。我看到 Google 对此的考虑似乎相当认真，你倒不用专门对此发表评论，但我的意思是，大家开始认真测算轨道计算的账目，这是否意味着地球上确实存在相当严重的硬性约束？你对轨道数据中心怎么看？没错，这是一个令人兴奋的方向。我们确实正在推进这件事。而且我们毫不调侃地将其称为一项登月计划，这是我们非常看好并积极投入的重大项目之一。

[59:04](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=3544s) Uh, goes back to the earlier part of the conversation where you raised, I think, correctly that in terms of fundamental constraints, um, energy and uh, energy production is a Kiki challenge. And so really, um, bottom line is, from a fundamentals perspective, um, in space, um, you have something like 40% more power available because of lack of attenuation and atmosphere, et such. In other words, it's just more solar capacity, one. 4 x. So that's one part of it, but in a sun synchronous orbit, you have 98 to 100% coverage of sunlight on your solar cells, relative to 28, 30, maybe 35%, um, on land.

> **译**：呃，这要回到我们之前聊到的内容，当时你非常正确地指出，就基本约束而言，能源以及能源生产是一个关键挑战。所以归根结底，从基本面来看，在太空中，由于没有大气层以及光照衰减等因素，可用的电力大约高出 40%。换句话说，就是太阳能发电容量更大，达到 1.4 倍。这只是其中一部分；而在太阳同步轨道上，太阳能电池板有 98% 到 100% 的时间能被阳光覆盖，相比之下，陆地上只有 28%、30%，顶多 35%。

[59:50](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=3590s) Right? So in other words, just this enormous amount of power, obviously the sun, you take the one. 4 X, and you take the 3 to 4 X in terms of number of hours per day.

> **译**：对吧？所以换句话说，这会带来极其庞大的能量，显然都是来自太阳，你有那 1.4 倍的功率，再加上每天光照时长的 3 到 4 倍。

## 第 5 节（01:00 – 01:15）

[1:00:02](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=3602s) You remove batteries more or less from the equation. And now you have the potential for something that can really, and, of course, carbonry, lots of benefits, lots of challenges. Lots and lots of challenges. So in other words, okay, now what about cooling? You know, naively, you might think cooling in space is easier, it's actually harder. Reliability. We talked about how these things fail sometimes. Repairs becomes harder, not impossible, but it becomes harder in space networking. And then you're brought up with the with the costume.

> **译**：你基本上可以把电池从这个等式里拿掉了。这样一来，你就有潜力做出真正有意义的东西，而且当然还有零碳排放，好处很多，挑战也很多。非常多的挑战。所以换句话说，好，那散热怎么办？凭直觉你可能会以为太空里散热更容易，其实更难。还有可靠性。我们聊过这些设备有时会出故障。维修会变得更难，不是不可能，但在太空中确实更难，还有网络互联。另外你也提到了成本问题。

[1:00:33](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=3633s) And exactly. So perhaps there'll be this model is a promising direction. Redundancy will probably be your friend. Uh, your uh, prescience question on free space optics is now going to become reality. We're probably not going to be stringing fiber between these components. So it will actually be free space. And we're going to have the lasers pointing at the receivers and calibrating in real time. These are, there are no showstoppers here. No fundamental showstoppers. Last question. I've had this image of the ineffable, uh, big supercomputer that you built them um, in my head this whole time.

> **译**：完全正确。所以也许这种模式是一个很有前景的方向。冗余设计可能会成为你的好帮手。呃，你那个关于自由空间光通信的极具先见之明的问题，现在也将成为现实。我们大概不会在这些组件之间拉光纤了，所以实际采用的就是自由空间光通信，我们会让激光器对准接收器并实时校准。这里没有任何无法逾越的障碍，没有任何根本性的致命难题。最后一个问题。我这整场对话脑海里一直浮现着你们建造的那台庞大的 Ineffable 超级计算机的画面。

[1:01:09](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=3669s) And so here's a question. 10 years from now, what will the most frontier supercomputer look like? Oh my gosh. Yeah, so 10 years is right at that edge where it's, um, uh, I would say, in all sincerity, probably some people are thinking about what the 2036 computer looks like. We might have a few thinking that far ahead, but wow, I, um, the cone of uncertainty there is is way, way too wide. Like, in other words, if you look at the trends. The level of integration is going to be tremendous. So, you know, we saw the beautiful fiber and the um, VR 200 uh, racks that we put together for ineffable.

> **译**：所以我的问题是：十年之后，最前沿的超级计算机会是什么样子？天哪。是啊，十年正好处在这样一个临界点上，坦白说，可能确实有一些人在思考 2036 年的计算机会是什么样子。我们也许有少数人想得那么远，但哇，那里的不确定性锥实在太宽、太宽了。不过换句话说，如果你看当前的趋势，集成度将会高得惊人。你看，我们之前也展示过我们为 Ineffable 组装的精美的光纤和 VR200 机柜。

[1:01:51](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=3711s) My guess is it's going to be more integrated, less fiber too. I want say no fiber in 2036, but I think that probably from a rack perspective, um, the rack will look um, much more tightly integrated, and the amount of fiber, there'll be maybe a small fiber bundle coming out of the rack. And then, so in other words, one view you might have from a modular manufacturing perspective is these rocks likely in 2036 are going to be manufactured centrally. And so whether they have 72 or 144 or 288 or probably more, but, you know, 576, 1152, pick your favorite multiple of GPUs, since we're talking about the ineffable case, but then it'd be the same for the TPUs, deeply integrated into Iraq.

> **译**：我的猜测是集成度会更高，光纤也会更少。我倒不是说2036年就完全没有光纤了，但我认为从机架的角度来看，机架的外观会集成得更加紧密，至于光纤的数量，大概只会有很小一束光纤从机架里引出来。也就是说，从模块化制造的角度来看，一种观点是这些机架到2036年很可能会进行集中制造。因此，不管里面装了72颗、144颗、288颗，或者大概率更多，比如576颗、1152颗——随你挑一个你喜欢的GPU数量倍数，既然我们在说这种惊人的配置，不过TPU其实也一样——它们都会深度集成在一个机架之中。

[1:02:37](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=3757s) Would Iraq be multiple megawatts? You know, we don't know exactly how, but 2036. We get to we get to imagine things. Could be multiple megawatts in a single rack. And now you bring water and you bring power and you bring fiber, right? You wheel that rack in, you plug those 3 things in. And you're off after the races as well. Okay, so it's not going to be like a big alien orb then. Off in space. By 2036, I wouldn't say that it's not possible. for 2036 for it to be then directly launched into space. And then maybe taken by a robotic arm at some space station and then plugged into the right module.

> **译**：一个机架会达到好几兆瓦吗？要知道，我们还不确定具体会怎么实现，但毕竟是2036年，我们可以尽情畅想。单个机架完全可能达到好几兆瓦。然后你只需要把水冷、电力和光纤接过来，对吧？你把那个机架推进来，把这三样东西插上，然后就可以直接启动运行了。好吧，那它就不会像太空里一个巨大的外星球体那样了。到2036年，我倒不会说完全不可能，说不定到2036年它就能直接发射到太空，然后由某个空间站的机械臂抓取，再插进对应的模块里。

[1:03:17](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=3797s) Yeah, maybe that for 2036. Fun. Fun to think about. I really enjoy this conversation. Yes, is a ton of fun. This is the most intense biggest cap I spilled out in history, but I also think it's it's a technology. Revolution that is a thing of beauty. And I think you have such a grasp over, you know, the beauty of the technology and and the binding constraints and how to balance this all. Google is in good hands. Thank you for taking the time to share what you're doing. ton of fun. we get to live we get to live through this when we get to define it.

> **译**：是啊，2036年没准真会这样，想想就很有意思。我真的非常享受今天这场对话。是的，非常有意思。这是历史上规模最大、最激烈的资本支出建设浪潮，但我也认为这是一场极具美感的技术革命。而你对这项技术的美感、其中的硬性制约因素，以及如何平衡这一切都有着如此深刻的把握。有你在，Google真是让人无比放心。感谢你抽出时间分享你们正在做的事情。太有趣了，我们不仅有幸亲历这一切，还有机会去定义它。

[1:03:51](https://www.youtube.com/watch?v=bGph8GwB3Sk&t=3831s) So thank you very much. It was a great conversation. you. Thanks.

> **译**：所以非常感谢你，这是一场很棒的对话。也谢谢你，谢谢。
