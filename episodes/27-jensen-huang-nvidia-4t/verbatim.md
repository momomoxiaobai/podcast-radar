# Jensen Huang: NVIDIA — The $4 Trillion Company & Future of AI (Lex Fridman) · 完整逐字稿（英文原声实录）

> **原视频**：[YouTube 原片](https://www.youtube.com/watch?v=vif8NQcjVf0) · [Lex Fridman 官方逐字稿](https://lexfridman.com/jensen-huang-transcript/)
>
> **说明**：本页完整保留官方带时间戳逐字稿（零删节），点击任意 `[HH:MM:SS]` 可直接定位播放；中文精华与深度精编见 [[tab:digest|精华摘要]] 与 [[tab:transcript|精编文稿]]。

## Host of the Lex Fridman Podcast.

<figure>
  <img src="assets/cover.jpg" alt="Lex Fridman Podcast · 开场演播室实景（Jensen Huang（黄仁勋，NVIDIA 创始人兼 CEO） / Lex Fridman）">
  <figcaption>现场实景：<strong>Lex Fridman Podcast · 开场演播室实景（Jensen Huang（黄仁勋，NVIDIA 创始人兼 CEO） / Lex Fridman）</strong></figcaption>
</figure>

## Introduction

**Lex Fridman** [00:00:00](https://www.youtube.com/watch?v=vif8NQcjVf0&t=0s)：The following is a conversation with Jensen Huang, CEO of NVIDIA, one of the most important and influential companies in the history of human civilization. NVIDIA is the engine powering the AI revolution, and a lot of its success can be directly attributed to Jensen’s sheer force of will and his many brilliant bets and decisions as a leader, engineer, and innovator. This is Lex Fridman Podcast. And now dear friends, here’s Jensen Huang.

> **译**：Lex Fridman：以下是我与 NVIDIA 创始人兼 CEO 黄仁勋的对话，NVIDIA 是人类文明史上最重要、最有影响力的公司之一。NVIDIA 是驱动人工智能革命的引擎，其巨大的成功很大程度上归功于黄仁勋坚定的意志，以及他作为领袖、工程师和创新者所做出的一系列极其精彩的押注与决策。这里是 Lex Fridman 播客。现在，亲爱的朋友们，有请黄仁勋。

## Extreme co-design and rack-scale engineering

**Lex Fridman** [00:00:33](https://www.youtube.com/watch?v=vif8NQcjVf0&t=33s)：You’ve propelled NVIDIA into a new era in AI, moving beyond his focus on chip scale design to now rack scale design.

> **译**：Lex Fridman：你把 NVIDIA 带入了人工智能的新时代，将焦点从芯片级设计拓展到了现在的机架级设计。

[00:00:42](https://www.youtube.com/watch?v=vif8NQcjVf0&t=42s) And I think it’s fair to say that winning for NVIDIA for a long time used to be about building the best GPU possible, and you still do, but now you’ve expanded that to extreme co-design of GPU, CPU memory, networking, storage, power cooling, software, the rack itself, the pod that you’ve announced, and even the data center. So let’s talk about extreme co-design. What is the hardest part of co-designing a system with that many complex components and design variables?

> **译**：而且我认为可以这样说，很长一段时间里，NVIDIA 的胜利在于制造出尽可能最好的 GPU——你们现在依然在这样做，但如今你们已经将其扩展到 GPU、CPU、内存、网络、存储、电源、冷却、软件、机架本身、你们已发布的 POD 集群，甚至是整个数据中心的极致协同设计。所以我们来聊聊极致协同设计。在协同设计一个拥有如此多复杂组件和设计变量的系统时，最困难的部分是什么？

**Jensen Huang** [00:01:11](https://www.youtube.com/watch?v=vif8NQcjVf0&t=71s)：Yeah, thanks for that question. So first of all, the reason why extreme co-design is necessary is because the problem no longer fits inside one computer to be accelerated by one GPU. The problem that you’re trying to solve is you would like to go faster than the number of computers that you add. So you added 10,000 computers, but you would like it to go a million times faster. Then all of a sudden you have to take the algorithm, you have to break up the algorithm, you have to refactor it, you have to shard the pipeline, you have to shard the data, you have to shard the model. Now all of a sudden when you distribute the problem this way, not just scaling up the problem, but you’re distributing the problem, then everything gets in the way.

> **译**：黄仁勋：是的，谢谢你的提问。首先，之所以必须进行极致协同设计，是因为单靠一个计算机塞不进这个难题、无法由单个 GPU 来加速了。你想解决的问题是：你希望速度的提升幅度，能够超过你所增加的计算机数量。也就是说，你增加了 10,000 台计算机，但你希望它的运行速度能快上一百万倍。这时，你突然必须把算法拿出来、将其拆解、重构，你必须对流水线进行分片、对数据进行分片、对模型进行分片。现在，当以这种方式分发问题时——这不仅仅是扩大问题规模，而是分发问题——每一样东西都会成为绊脚石。

[00:02:03](https://www.youtube.com/watch?v=vif8NQcjVf0&t=123s) This is the Amdahl’s law problem where the amount of speed up you have for something depends on how much of the total workload it is. And so if computation represents 50% of the problem, and I sped up computation infinitely like a million times, you know, I only sped up the total workload by a factor of two. Now all of a sudden, not only do you have to distribute a computation, you have to shard the pipeline somehow. You also have to solve the networking problem because you’ve got all of these computers are all connected together. And so distributed computing at the scale that we do, the CPU is a problem, the GPU is a problem, the networking is a problem, the switching is a problem. And distributing the workload across all these computers is a problem.

> **译**：这就是阿姆达尔定律（Amdahl's law）面临的问题：你对某项任务所获得的加速程度，取决于它在整个工作负载中所占的比例。因此，如果计算占了整个问题的 50%，而我把计算速度无限加速——比如加速一百万倍——你知道的，我实际上也只能让总工作负载加速两倍。现在倒好，你不仅要分发计算任务，还得想方设法对流水线进行分片。你还得解决网络问题，因为你把所有的这些计算机都连接在了一起。因此，在我们所做的这种规模的分布式计算中，CPU 是个问题，GPU 是个问题，网络是个问题，交换机是个问题。而将工作负载分发到所有这些计算机上，本身就是一个大问题。

[00:02:57](https://www.youtube.com/watch?v=vif8NQcjVf0&t=177s) It’s just a massively complex computer science problem. And so we just gotta bring every technology to bear. Otherwise, we scale up linearly or we scale up based on the capabilities of Moore’s Law, which has largely slowed because Dennard scaling has slowed.

> **译**：这纯粹是一个极其复杂的计算机科学难题。因此，我们必须动用所有的技术。否则，我们的规模增长就只能是线性的，或者只能基于摩尔定律的步伐——而由于 Dennard 缩放比例的放缓，摩尔定律在很大程度上已经放缓了。

## How Jensen runs NVIDIA

**Lex Fridman** [00:03:16](https://www.youtube.com/watch?v=vif8NQcjVf0&t=196s)：I’m sure there’s trade-offs there. Plus you have a complete disparate disciplines here. I’m sure you have specialists in each one of these high bandwidth memory, the network and the NVLink, the NICs, the optics and the copper that you’re doing, the power delivery, the cooling, all of that. I mean, there’s like world experts in each of those. How do you get ’em in a room together to figure out-

> **译**：Lex Fridman：我确信这其中存在权衡。此外，你们这里涉及完全不同的各个学科。我敢肯定，你们在每一个领域都有专家：高带宽内存、网络、NVLink、网卡（NIC）、你正在做的光纤与铜缆、供电、冷却，所有这些。我的意思是，在这些领域每一个都有世界级的专家。你是如何把他们聚在一个房间里，让他们弄清楚——

**Jensen Huang** [00:03:34](https://www.youtube.com/watch?v=vif8NQcjVf0&t=214s)：That’s why my staff is so large. Yeah.

> **译**：黄仁勋：这就是为什么我的员工团队那么庞大。是的。

**Lex Fridman** [00:03:37](https://www.youtube.com/watch?v=vif8NQcjVf0&t=217s)：What’s the pro- can you take me through the process of the specialists and the generalists? Like how do you put together the rack when you know the s- the set of things you have to shove into a rack together? Like what does that process look like of designing it all together?

> **译**：Lex Fridman：具体的过程是——你能带我了解一下专家和通才之间的流程吗？比如，当你清楚必须塞进机架里的那一套东西时，你是如何把机架组装起来的？把它们全部设计在一起的过程是怎样的？

**Jensen Huang** [00:03:51](https://www.youtube.com/watch?v=vif8NQcjVf0&t=231s)：Yeah. There’s the first question, which is: what is extreme co-design? We’re optimizing across the entire stack of software from architectures to chips, to systems, to system software, to the algorithms, to the applications. That’s one layer. The second thing that you and I just talked about goes beyond CPUs and GPUs and networking chips and scale up switches and scale out switches. And then of course, you gotta include power and cooling and all of that because all these computers are extremely power hungry. They do a lot of work and they’re very energy efficient, but they in aggregate still consume a lot of power. And so that’s one. The first question is, what is it?

> **译**：黄仁勋：是的。首先第一个问题是：什么是极致协同设计？我们正在整个软件栈中进行跨层优化，从架构到芯片、到系统、到系统软件、再到算法和应用。这是第一层。第二层，就是你和我刚才讨论的，它超越了 CPU、GPU、网络芯片、纵向扩展交换机和横向扩展交换机。当然，你还得把电源、冷却以及所有这些包含在内，因为所有这些计算机都极为耗电。它们做了大量的工作，而且能效极高，但总体而言它们依然消耗巨大的电力。所以这是其一。第一个问题是：它是什么？

[00:04:34](https://www.youtube.com/watch?v=vif8NQcjVf0&t=274s) The second question is, why is it, and we just spoke about the reason, you know you want to distribute the workload so that you can exceed the benefit of just increasing the number of computers. And the, and then the third question is, how is it, how do you do it?

> **译**：第二个问题是：为什么需要它？我们刚才已经谈到了原因，你知道的，你是为了分发工作负载，从而超越单纯增加计算机数量所带来的收益。接着，第三个问题是：如何做到？你是怎么做的？

[00:04:51](https://www.youtube.com/watch?v=vif8NQcjVf0&t=291s) And, and that’s the, that’s kind of the miracle of this company. You know, when you’re designing a computer, you have to have an operating system of computers. When you’re designing a company, you should first think about what is it that you want the company to produce. You know, I see a lot of companies’ organization charts, and they all look the same. Hamburger organization charts, soft organization charts, and car company organization charts. They all look the same. And it doesn’t make any sense to me. You know, the goal of a comp- of a company is to be the machinery, the mechanism, the system that produces the output. And that output is the product that we like to create. It is also designed, the architecture of the company should reflect the environment by which it exists.

> **译**：而这，某种程度上就是这家公司的奇迹。你知道，当你设计一台计算机时，你必须拥有一套计算机的操作系统。当你设计一家公司时，你首先应该思考的是：你希望这家公司产出什么？你知道，我看到过很多公司的组织架构图，它们看起来都一个样。汉堡包组织架构图、软件组织架构图、汽车公司组织架构图。它们长得都一样。这在我看来毫无意义。你知道，一家公司的目标，应该是成为能够产出成果的机器、机制、系统。而这个输出，就是我们想要创造的产品。它也是被设计出来的，公司的架构应该反映它赖以生存的环境。

[00:05:36](https://www.youtube.com/watch?v=vif8NQcjVf0&t=336s) It almost directly says what you should do with the organization. My direct staff is 60 people. You know, I don’t have one-on-ones with ’em because it’s impossible. You can’t have 60 people on your staff if you’re, you know, gonna get work done and-

> **译**：这几乎直接说明了你应该如何对待组织。我的直接汇报团队有 60 人。你知道的，我不会跟他们进行一对一沟通，因为这不可能。如果你打算把工作做好，你的团队就不可能有 60 个人，而且——

**Lex Fridman** [00:05:51](https://www.youtube.com/watch?v=vif8NQcjVf0&t=351s)：So you still have 60 reports. You still have across-

> **译**：Lex Fridman：所以你依然有 60 个直接汇报人。你仍然跨越——

**Jensen Huang** [00:05:53](https://www.youtube.com/watch?v=vif8NQcjVf0&t=353s)：More, yeah.

> **译**：黄仁勋：更多，是的。

**Lex Fridman** [00:05:54](https://www.youtube.com/watch?v=vif8NQcjVf0&t=354s)：More. And most stars at least have a foot in engineering.

> **译**：Lex Fridman：更多。而且其中绝大多数人至少都在工程领域有一席之地。

**Jensen Huang** [00:05:59](https://www.youtube.com/watch?v=vif8NQcjVf0&t=359s)：Almost all of them. There’s experts in memory, there’s experts in CPUs, there’s experts in optical. All-

> **译**：黄仁勋：几乎所有人。这里有内存专家，有 CPU 专家，有光学专家。所有——

**Lex Fridman** [00:06:06](https://www.youtube.com/watch?v=vif8NQcjVf0&t=366s)：That’s incredible.

> **译**：Lex Fridman：这太不可思议了。

**Jensen Huang** [00:06:06](https://www.youtube.com/watch?v=vif8NQcjVf0&t=366s)：Yeah, GPUs and- Architecture, algorithms, design-

> **译**：黄仁勋：是的，GPU 还有——架构、算法、设计——

**Lex Fridman** [00:06:11](https://www.youtube.com/watch?v=vif8NQcjVf0&t=371s)：So, you constantly have an eye on the entire stack, and you’re having to have, like, intense discussions about the design of the entire stack?

> **译**：Lex Fridman：所以，你一直在关注整个技术栈，并且不得不就整个技术栈的设计进行激烈的讨论？

**Jensen Huang** [00:06:18](https://www.youtube.com/watch?v=vif8NQcjVf0&t=378s)：And no conversation is ever one person. That’s why I don’t do one-on-ones. We present a problem and all of us attack it. You know, because we’re doing extreme co-design. And literally, the company is doing extreme co-design all the time.

> **译**：黄仁勋：而且没有任何对话是单打独斗的。这就是为什么我不做一对一。我们会抛出一个问题，然后我们所有人一起围攻它。你知道的，因为我们在做极致协同设计。而且字面意义上，这家公司每时每刻都在进行极致协同设计。

**Lex Fridman** [00:06:33](https://www.youtube.com/watch?v=vif8NQcjVf0&t=393s)：So, even if you’re talking about a particular component, like cooling, networking, everybody’s listening in?

> **译**：Lex Fridman：所以，哪怕你们是在讨论某个特定的组件，比如冷却、网络，所有人都在旁听？

**Jensen Huang** [00:06:40](https://www.youtube.com/watch?v=vif8NQcjVf0&t=400s)：Yeah, exactly.

> **译**：黄仁勋：对，没错。

**Lex Fridman** [00:06:41](https://www.youtube.com/watch?v=vif8NQcjVf0&t=401s)：And they can contribute, “Well, this doesn’t work for the power distribution. This doesn’t-“

> **译**：Lex Fridman：他们可以提出意见：“嗯，这不适用于配电。这不——”

**Jensen Huang** [00:06:45](https://www.youtube.com/watch?v=vif8NQcjVf0&t=405s)：Exactly.

> **译**：黄仁勋：没错。

**Lex Fridman** [00:06:45](https://www.youtube.com/watch?v=vif8NQcjVf0&t=405s)：“… This doesn’t work for the memory. This doesn’t work for this.”

> **译**：Lex Fridman：“……这不适用于内存。这不适用于这个。”

**Jensen Huang** [00:06:49](https://www.youtube.com/watch?v=vif8NQcjVf0&t=409s)：Exactly. And whoever wants to tune out, tune out. You know what I’m saying? And the reason for that is because the people who are on the staff, they know when to pay attention. There’s supposed… You know, it’s something they could have contributed to, they didn’t contribute to, “I’m going to call them out.” You know? And so, “Hey, come on, let’s get in here.”

> **译**：黄仁勋：没错。而且谁想开小差、谁就开小差。你知道我在说什么吗？原因就在于，团队里的这些人，他们知道什么时候该集中注意力。本来……你知道的，这是他们本可以做出贡献的事情，如果他们没有贡献，“我会点名让他们说”。你知道的？所以，“嘿，来吧，加入进来。”

**Lex Fridman** [00:07:07](https://www.youtube.com/watch?v=vif8NQcjVf0&t=427s)：So, as you mentioned, NVIDIA is this company that’s adapting to the environment. So, which point can you say, did the environment change and began adapting sort of secretly- … in the early days from GPU for gaming, maybe the early deep learning revolution to we’re now going to start thinking of it as an AI factory? What does NVIDIA do? It produces AI; let’s build a factory that makes AI.

> **译**：Lex Fridman：如你所说，NVIDIA 是一家能够适应环境的公司。那么，在哪个节点上，你会说环境变了，NVIDIA 开始暗中适应这种变化——从早期的游戏 GPU、早期的深度学习革命，到我们现在开始将其视为一个“AI 工厂”？NVIDIA 究竟是做什么的？它生产 AI；让我们建立一个制造 AI 的工厂吧。

**Jensen Huang** [00:07:32](https://www.youtube.com/watch?v=vif8NQcjVf0&t=452s)：I could reason through that systematically. We started out as an accelerator company. But the problem with accelerators is that the application domain’s too narrow. It has the benefit of being incredibly optimized for the job. You know, any specialist has that benefit. The problem with intense specialization is that, of course, your market reach is narrower, but that’s even fine. The problem is, the market size also dictates your R&D capacity. And your R&D capacity ultimately dictates the influence and impact that you can possibly have in computing. And so, when we first started out as an accelerator, very specific accelerator, we always knew that was going to be our first step.

> **译**：Jensen Huang：我可以系统地推导这一点。我们最初是一家加速器公司。但加速器的问题在于，应用领域太窄了。它的优势在于针对特定工作进行了极其极致的优化。你知道，任何专家都有这个优势。但过度专业化的弊端在于，当然，你的市场覆盖面会变窄，不过这甚至还可以接受。真正的问题是，市场规模同时也决定了你的研发能力。而你的研发能力最终决定了你能在计算领域产生的影响力和冲击力。因此，当我们最初作为一家加速器、一家非常专用的加速器起步时，我们一直就知道那是我们的第一步。

[00:08:23](https://www.youtube.com/watch?v=vif8NQcjVf0&t=503s) We had to find a way to become accelerated computing. But the problem is, when you become a computing company, it’s too general purpose and it takes away from your specialization. The tur- I connected two words that actually have fundamental tension. The better computing company we become, the worse we became as a specialist. The more of a specialist, the less capacity we have to do overall computing. And so, that… And I connected those two words together on purpose, that the company has to find that really narrow path, step by step by step, to expand our aperture of computing, but not give up on the most important specialization that we had. Okay, so the first step that we took beyond acceleration was we invented a programmable pixel shader.

> **译**：我们必须找到一条通往加速计算的道路。但问题是，当你成为一家计算公司时，它又变得过于通用，从而削弱了你的专业性。我把两个实际上存在根本张力的词汇连接在了一起。我们成为越好的计算公司，我们在专业化上就变得越差。而越是成为专家，我们进行通用计算的能力就越弱。所以，这一点……我刻意把这两个词联系在一起，公司必须一步一个脚印地寻找那条非常狭窄的路径，来扩大我们计算的孔径（aperture），但又不能放弃我们拥有的最核心的专业化。好吧，我们在超越加速迈出的第一步，是发明了可编程像素着色器（programmable pixel shader）。

[00:09:13](https://www.youtube.com/watch?v=vif8NQcjVf0&t=553s) So, that was the first step towards programmability. It was our first journey towards moving into the world of computing. The second thing that we did was we created, we put FP32 into our shaders. That FP32 step, IEEE-compatible FP32, was a huge step in the direction of computing. It was the reason why all of the people who were working on stream processors and, you know, other types of data flow processors discovered us. And they said, “Hey, all of a sudden, you know, we might be able to use this GPU that’s incredibly computationally intensive, and it’s now, you know, compliant with IEEE.”

> **译**：因此，那是迈向可编程性的第一步。这是我们向计算世界进军的首次征程。我们做的第二件事是，在着色器中加入了 FP32。这一 FP32 的步骤——兼容 IEEE 标准的 FP32，是向计算方向迈出的巨大一步。正是这个原因，所有从事流处理器以及（你知道的）其他类型数据流处理器的工作人员才发现了我们。他们说：“嘿，突然之间，你知道的，我们或许能够使用这个计算能力极其强大的 GPU，而且它现在（你知道的）符合 IEEE 标准了。”

[00:09:55](https://www.youtube.com/watch?v=vif8NQcjVf0&t=595s) I can take my software that I was writing, you know, previously on CPUs, and I can see about using the GPU for that. And which led us to create, put C on top of FP32, what’s called, we call Cg. The Cg path took us to eventually CUDA. CUDA, step by step by step we… Well, the putting CUDA on GeForce, that was a strategic decision that was very, very hard to do, because it cost the company enormous amounts of our profits, and we couldn’t afford it at the time. But we did it anyway because we wanted to be a computing company. A computing company has a computing architecture. A computing architecture has to be compatible across all of the chips that we build.

> **译**：我可以把我以前在 CPU 上编写的软件迁移过来，并考虑将 GPU 用于这些任务。这促使我们在 FP32 之上引入了 C 语言，也就是我们所说的 Cg。Cg 路径最终引领我们走向了 CUDA。通过一步又一步的积累，CUDA……嗯，将 CUDA 引入 GeForce 是一个非常非常艰难的战略决定，因为它耗费了公司巨额的利润，而我们当时根本承受不起。但我们还是这样做了，因为我们想成为一家计算公司。一家计算公司拥有计算架构。计算架构必须在我们制造的所有芯片之间保持兼容。

**Lex Fridman** [00:10:42](https://www.youtube.com/watch?v=vif8NQcjVf0&t=642s)：Can you take me through that decision? So, putting CUDA on GeForce, could not afford to do? Can you explain that decision? Why boldly choose to do that anyway? Can you explain that decision?

> **译**：Lex Fridman：你能带我回顾一下当时的那个决定吗？将 CUDA 引入 GeForce，当时承受不起？你能解释一下这个决定吗？为什么会大胆地选择无论如何都要这么做？你能解释一下这个决策背后的故事吗？

**Jensen Huang** [00:10:53](https://www.youtube.com/watch?v=vif8NQcjVf0&t=653s)：Yeah, excellent. That was… I would say that that was the first strategic decision that is as close to an existential threat.

> **译**：Jensen Huang：好的，非常好。那次……我可以说那是第一个堪称生死存亡威胁的战略决策。

**Lex Fridman** [00:11:06](https://www.youtube.com/watch?v=vif8NQcjVf0&t=666s)：For people who don’t know, it turned out to be, spoiler alert, one of the most incredibly brilliant decisions ever made by a company. So, CUDA turned out to be an incredible foundation for computation in this AI infrastructure world. So, so- … just setting the context. It turned out to be a good decision.

> **译**：Lex Fridman：对于不了解的人来说，剧透一下，事实证明这是该公司有史以来做出的最不可思议、最 brilhant（辉煌）的决策之一。事实证明，CUDA 成了这个 AI 基础设施世界中不可思议的计算基石。所以，这只是铺垫一下背景。事实证明，这是一个正确的决定。

**Jensen Huang** [00:11:27](https://www.youtube.com/watch?v=vif8NQcjVf0&t=687s)：Yeah, it turned out to have been a good decision. I think the… So, here’s the way it went. So, we invented this thing called CUDA, and it expanded the aperture of applications that we can accelerate with our accelerator. The question is, how do we attract developers to CUDA? Because a computing platform is all about developers. And developers don’t come to a computing platform just because, you know, it could perform something interesting. They come to a computing platform because the install base is large. Because a developer, like anybody else, wants to develop software that reaches a lot of people. So, the install base is, in fact, the single most important part of an architecture. The architecture could attract enormous amounts of criticism.

> **译**：Jensen Huang：对，事实证明这是一个正确的决定。我想……事情的经过是这样的。我们发明了名为 CUDA 的技术，它扩大了我们能够用加速器加速的应用范围。问题是，我们如何吸引开发者使用 CUDA？因为计算平台的核心就在于开发者。开发者不会仅仅因为一个平台能执行某种有趣的功能，就会涌向这个计算平台。他们之所以来，是因为装机量（install base）庞大。因为开发者和任何人一样，都希望开发能够触达大量用户的软件。因此，装机量事实上是一个架构中最为重要的部分。一个架构可能会招致海量的批评。

[00:12:18](https://www.youtube.com/watch?v=vif8NQcjVf0&t=738s) For example, no architecture has ever attracted more criticism than the x86… you know, as a less than elegant architecture, but yet it is the defining architecture of today. It gives you an example that in fact so many RISC architectures which were beautifully architected, incredibly well-designed by some of the brightest computer scientists in the world, largely failed. And so I’ve given you two examples where one is, you know, one is elegant, the other one’s barely aesthetic, and so yet x86 survived and the reason for-

> **译**：例如，没有任何一个架构受到的批评比 x86 更多……你知道的，它作为一种不够优雅的架构，却依然是当今的决定性架构。这给你提供了一个范例：事实上，许多精美绝伦的 RISC 架构——由世界上最聪明的计算机科学家进行极好架构、精心设计的架构——大都失败了。所以我举了两个例子，一个是优雅的，另一个几乎谈不上美感，但 x86 还是存活了下来，原因在于——

**Lex Fridman** [00:12:58](https://www.youtube.com/watch?v=vif8NQcjVf0&t=778s)：Install base is everything.

> **译**：Lex Fridman：装机量就是一切。

**Jensen Huang** [00:12:59](https://www.youtube.com/watch?v=vif8NQcjVf0&t=779s)：Install base defines an architecture. Not… Everything else is secondary, okay? And so there were other architectures at the time. CUDA came out, OpenCL was here. There were… You know, there’s several other competing architectures. But the thing that… The decision that we made that was good was we said, “Hey, look, ultimately it’s about install base and what is the best way we could get a new computing architecture into the world?” By that timeframe, GeForce had become successful.

> **译**：Jensen Huang：装机量定义了一个架构。其他一切……都是次要的，好吗？当时还有其他架构。CUDA 问世时，OpenCL 也在这里。还有……你知道的，还有其他几个相互竞争的架构。但我们所做的那个正确的决定是，我们说：“嘿，听着，归根结底这取决于装机量，而将一种新的计算架构推向世界的最佳方式是什么？”到了那个时间节点，GeForce 已经取得了成功。

[00:13:29](https://www.youtube.com/watch?v=vif8NQcjVf0&t=809s) We were already selling millions and millions of GeForce GPUs a year, and we said, “You know, we, we ought to put CUDA on GeForce and put it into every single PC whether customers use it or not, and use it as a starting point of cultivating our install base.” Meanwhile, we’ll go and attract developers, and we went to universities and wrote books and taught classes and put CUDA everywhere. And eventually people discover… And at the time, the PC was the primary computing vehicle. There was no cloud, and we could put a supercomputer in the hands of every researcher in school, every scientist, you know, every engineering school, every… or every student in school, and eventually something amazing will happen.

> **译**：我们每年已经售出数百万块 GeForce GPU，我们当时说：“你知道吗，我们应该把 CUDA 装进 GeForce 里，把它放进每一台个人电脑中，不管客户用不用，以此作为培育我们装机量的起点。”与此同时，我们去吸引开发者，我们去大学写书、授课，把 CUDA 推向各个角落。最终人们发现……在当时，PC 是主要的计算载体。当时还没有云，我们可以把一台超级计算机交到学校里的每一位研究人员、每一位科学家、每一位工程学学生（你知道的）或是学校里的每一个学生手中，最终就会发生奇妙的事情。

[00:14:15](https://www.youtube.com/watch?v=vif8NQcjVf0&t=855s) Well, the problem was CUDA increased our cost of that GPU, which is a consumer product, so tremendously, it completely consumed all of the company’s gross profit dollars. And so at the time, the company was probably, you know, worth, I don’t know, at the time, eight… Was it like $8 billion or something? Like six, $7 billion or something like that. After we launched CUDA, I recognized that it was going to add so much cost, but it was something we believed in. You know, our market cap went down to like one and a half billion dollars. And so we were down there for a while and we clawed our way back slowly, but we carried CUDA on GeForce. I always say that NVIDIA is the house that GeForce built, because it was GeForce that took CUDA out to everybody.

> **译**：嗯，问题在于，CUDA 极其巨大地增加了那个作为消费级产品的 GPU 的成本，以至于它彻底吞噬了公司所有的毛利。所以当时，这家公司的市值可能……我不知道，当时大概是 8……是 8 亿美元左右吗？大概是 60 亿、70 亿美元左右吧。在我们推出 CUDA 之后，我意识到它将增加如此巨大的成本，但这是我们信仰的事情。你知道，我们的市值跌到了大约 15 亿美元。所以我们在谷底待了一段时间，然后慢慢地爬了回来，但我们始终在 GeForce 上坚持着 CUDA。我总是说，NVIDIA 是 GeForce 铸就的房屋，因为正是 GeForce 将 CUDA 带给了所有人。

[00:15:10](https://www.youtube.com/watch?v=vif8NQcjVf0&t=910s) Researchers, scientists, they discovered CUDA on GeForce because they were all, you know… Many of ’em were gamers. Many of them built their own PCs anyways. In a university lab, many of them built clusters themselves, you know, using PC components. And, and so that, you know, that’s kind of how we got going.

> **译**：研究人员、科学家们在 GeForce 上发现了 CUDA，因为他们全都……他们当中很多人都是游戏玩家。无论如何，他们中的很多人自己组装 PC。在大学实验室里，他们中的许多人甚至使用 PC 组件自己搭建集群。所以，你知道的，这就是我们如何起步的历程。

**Lex Fridman** [00:15:31](https://www.youtube.com/watch?v=vif8NQcjVf0&t=931s)：And then that became the platform and the foundation for the deep learning revolution.

> **译**：Lex Fridman：而这后来成为了深度学习革命的平台和基石。

**Jensen Huang** [00:15:35](https://www.youtube.com/watch?v=vif8NQcjVf0&t=935s)：That was also another great, great observation. Yeah.

> **译**：Jensen Huang：这也是另一个非常非常精辟的观察。是的。

**Lex Fridman** [00:15:38](https://www.youtube.com/watch?v=vif8NQcjVf0&t=938s)：That existential moment, do you remember… Like, what were those meetings like? What were those discussions like, deciding as a company, risking everything?

> **译**：Lex Fridman：那个生死攸关的时刻，你还记得吗……比如，当公司决定孤注一掷时，那些会议是怎样的？那些讨论是怎样的？

**Jensen Huang** [00:15:48](https://www.youtube.com/watch?v=vif8NQcjVf0&t=948s)：Well I had to make it clear to the board what we’re trying to do, and the management team knew our gross margins were gonna get crushed. So you could imagine a world where GeForce would carry the burden of CUDA and none of the gamers would appreciate it and none of the gamers would pay for it. You know, they only pay certain price and it doesn’t matter what your cost is. And so the… You know, we increased our cost by 50% and that consumed… And we were a 35% gross margin company, and so it was a… It was quite a difficult decision to make. But you could imagine that someday this would go into workstations and it would go into supercomputers and in those segments, maybe we can capture more margin.

> **译**：Jensen Huang：嗯，我必须向董事会明确阐明我们试图做什么，管理团队也知道我们的毛利率将受到重创。你可以想象这样一个世界：GeForce 承担了 CUDA 的重担，而没有任何游戏玩家会感激它，也没有任何游戏玩家会为此买单。你知道，他们只支付固定的价格，成本是多少根本不重要。因此，我们的成本增加了 50%，这吞噬了……而我们当时是一家毛利率为 35% 的公司，所以这是一个相当艰难的决定。但你可以想象，总有一天这会进入工作站和超级计算机，在这些领域，也许我们可以获得更多的利润。

[00:16:36](https://www.youtube.com/watch?v=vif8NQcjVf0&t=996s) So you could reason your way into being able to afford this, but it still took… It took a decade.

> **译**：所以你可以通过合理的逻辑推理来说服自己能够负担得起这一切，但这依然需要时间……这花了整整十年。

**Lex Fridman** [00:16:45](https://www.youtube.com/watch?v=vif8NQcjVf0&t=1005s)：But that, but that’s more of, like, conversation with the board convincing them, but you psychologically- … as NVIDIA’s continued to make bold bets that predict the future, and in part, especially now, define the future. So I’m almost looking for wisdom about how you’re able to make those decisions, to make leaps- … like that as a company.

> **译**：Lex Fridman：但这，但这更多像是与董事会的对话和说服，但从心理上……随着 NVIDIA 不断做出预测未来的宏大押注，并在某种程度上（尤其是现在）定义了未来。所以我几乎是在寻找智慧，关于你是如何作为一家公司做出这些决策、实现那样巨大的跨越的。

**Jensen Huang** [00:17:14](https://www.youtube.com/watch?v=vif8NQcjVf0&t=1034s)：Well, first of all, I’m informed by a lot of curiosity. At some point, there’s a reasoning system that convinces me so clearly this outcome will happen. That this will happen. And so I believe it in my mind, and when I believe it in my mind, you know how it is. You manifest a future and that future is so convincing, there’s no way it won’t happen. There’s a lot of suffering in between, but you’ve gotta believe what you believe.

> **译**：Jensen Huang：嗯，首先，我的决策是由强烈的好奇心驱动的。在某个时刻，会有一个推理系统非常清晰地让我确信这个结果一定会发生，这一定会发生。所以我内心坚信这一点，当你在心中坚信它时，你知道那是怎样的。你会将未来具象化，而那个未来是如此令人信服，它绝无可能不发生。这中间会有很多痛苦，但你必须坚信你所相信的。

**Lex Fridman** [00:17:52](https://www.youtube.com/watch?v=vif8NQcjVf0&t=1072s)：So you, you, you envision the future- … and you essentially, from a sort of engineering perspective, manifest it?

> **译**：Lex Fridman：所以你，你，你预见了未来——然后从某种工程学的角度，将其具象化了？

**Jensen Huang** [00:17:59](https://www.youtube.com/watch?v=vif8NQcjVf0&t=1079s)：Yeah. And you reason about how to get there. You reason about why it must exist. And you know, I reason… We all reason it here. The management team would reason about it. All the people that I… We spend a lot of time reasoning about it. The thing that… The next part of it is probably a skill thing, which is, you know, oftentimes in leadership the leadership stays quiet or they learn about something, and then they do some manifesto, and it’s a brand-new year, and somehow at the end of the year, next year, we’re gonna have a brand-new plan. Big huge layoff this way, big huge organization change this way, new mission statement… brand new logos, you know, that kind of stuff.

> **译**：Jensen Huang：是的。然后你推理如何到达那里。你推理它为什么必须存在。你知道，我推理……我们所有人都在这里推理。管理团队会对此进行推理。所有我……我们花了很多时间进行推理。接下来的部分可能是一种技能问题，你知道，通常在领导层中，领导者会保持沉默或者了解一些新事物，然后他们会发表一份宣言，迎来了全新的一年，不知怎的，到了明年年底，我们要有一个全新的计划。这边的巨大裁员，那边的巨大组织架构调整，新的使命宣言……全新的标志，你知道，诸如此类的事情。

[00:18:43](https://www.youtube.com/watch?v=vif8NQcjVf0&t=1123s) We’ve just never, I never do things that way. When I learn about something and it’s starting to influence how I think, I’ll make it very clear to everybody near me that, you know, this is interesting. This is going to make a difference. This is going to impact that. And I reason about things step by step by step. Oftentimes, I’ve already made up my mind, but I’ll take every possible opportunity—external information, new insights, new discoveries, new engineering revelations, new milestones developed—I’ll take those opportunities and I’ll use it to shape everybody else’s belief system. And I’m doing that literally every single day. I’m doing that with my board, I’m doing that with my management team, I’m doing that with my employees.

> **译**：我们从来、我从来不那样做事。当我了解到一个新事物并开始影响我的思考方式时，我会向我身边的每一个人明确表达：这很有趣，这将会带来改变，这将会产生影响。我会一步一步地进行推理。通常情况下，我已经下定决心，但我会抓住每一个可能的机会——外部信息、新的见解、新的发现、新的工程学突破、新的里程碑——我会利用这些机会来塑造其他所有人的信念系统。我字面意思是每天都在这样做。我与董事会这样做，与管理团队这样做，与我的员工这样做。

[00:19:33](https://www.youtube.com/watch?v=vif8NQcjVf0&t=1173s) I’m trying to shape their belief systems such that when I come the day I say, “Hey, let’s buy Mellanox,” it’s completely obvious to everybody that we absolutely should. On the day that I said, “Hey guys, let’s go all in on deep learning,” and let me tell you why. I’ve already been laying down the bricks to different organizations inside the company. Every organization and everybody, many of the people might have heard everything. Most of the company hears, of course, pieces of it. And on the day that I announce it, everybody’s kind of bought in to many pieces of it.

> **译**：我试图塑造他们的信念系统，以便在我说“嘿，我们去收购 Mellanox 吧”的那一天，每个人都完全清楚我们绝对应该这么做。在我说“嘿，伙计们，让我们全押深度学习吧，让我告诉你们为什么”的那一天，我已经为公司内部不同的组织铺设好了基石。每个组织和每个人，许多人可能已经听过了所有内容。当然，公司的大多数人听到的是其中的一部分。而在我宣布的那一天，每个人都已经对其中的很多部分深信不疑了。

[00:20:19](https://www.youtube.com/watch?v=vif8NQcjVf0&t=1219s) And in a lot of ways, I like to announce these things, and I imagine that the employees are kind of saying, “You know, Jensen, what took you so long?” And in fact, I’ve been shaping their belief system for some time, and therefore leadership. Sometimes it looks like you’re leading from behind, but you’ve been shaping their, you know, to the point where on the day that I declared it, 100% buy-in. But that’s what you want. You want to bring everybody along. Otherwise, we announce something about deep learning and everybody goes, “What are you talking about?” You know, you announce something about let’s go all in on this thing, and your management team, your board, your employees, your customers, they’re kind of like, “Where’s this coming from?”

> **译**：从很多方面来说，我喜欢宣布这些事情，我甚至能想象员工们会说：“你知道吗，Jensen，你怎么花了这么久？”事实上，我一段时间以来一直在塑造他们的信念系统，因此这就是领导力。有时它看起来像是你在从后方领导，但你实际上一直在塑造他们的思想，直到我宣布的那一天，达到了 100% 的认同。但这就是你想要的。你想把所有人凝聚在一起。否则，如果我们宣布关于深度学习的事情，每个人都会问：“你在说什么？”你知道，当你宣布让我们全押某个东西时，你的管理团队、你的董事会、你的员工、你的客户，他们都会觉得：“这到底是从哪儿冒出来的？”

[00:21:02](https://www.youtube.com/watch?v=vif8NQcjVf0&t=1262s) You know, this is insane.” And so, so GTC effect, if you go back in time, you look at, look at the keynotes, I’m also shaping the belief system of my partners in the industry and, and I’m using that to shape, you know, the belief system of my own employees. And, and, and so by the time that I announce something, like for example, we just announ- we just announced Grok. We’ve been late… I’ve been talking about the stepping stones for two and a half years. You just go back and go, “Oh my gosh, they’ve been talking about it for two and a half years.” And so I’ve been laying the foundation step by step by step, so when the time comes you announce it, everybody’s saying, “You know, what took you so long?”

> **译**：你知道，这太疯狂了。所以，如果你回溯过去，看看历届 GTC 的主题演讲，你会发现我也在塑造行业中合作伙伴的信念系统，我正在用这一点来塑造我自己的员工的信念系统。因此，当我宣布某件事情时，比如我们刚刚宣布——我们刚刚宣布了 Grok。我们一直在……我讲这些垫脚石已经讲了两年半了。你回头一看会说：“哦天哪，他们已经谈论这个两年半了。”所以我一步一步地奠定了基础，当时间到来你宣布它时，每个人都会说：“你知道，你怎么花了这么久？”

**Lex Fridman** [00:21:44](https://www.youtube.com/watch?v=vif8NQcjVf0&t=1304s)：But it’s not just inside the company. You’re shaping the landscape, the broader global landscape of innovation. Like, putting those ideas out there, you really are manifesting reality.

> **译**：Lex Fridman：但这不仅限于公司内部。你正在塑造整个格局，塑造更广泛的全球创新格局。比如，把这些想法抛向世界，你真的在将现实具象化。

**Jensen Huang** [00:21:53](https://www.youtube.com/watch?v=vif8NQcjVf0&t=1313s)：We don’t build computers. We actually don’t build clouds. We don’t… As it turns out, we’re a computing platform company. And so nobody can buy anything from us. That’s the weird thing. You know, we vertically design, vertically integrate to design and optimize, but then we open up the entire platform at every single layer to be integrated into other companies’ products and services and clouds and supercomputers and OEM computers, and so the amazing thing is, I can’t do what I do without having convinced them first. And so most of GTC is about manifesting a future that by the time that we… My product is ready, they’re going, “What took you so long?”

> **译**：Jensen Huang：我们不造计算机。我们实际上不造云。我们不……事实证明，我们是一家计算平台公司。所以没有人能直接从我们这里买到任何东西。这就是奇妙的地方。你知道，我们进行垂直设计、垂直集成来进行设计和优化，但随后我们在每一个层面上将整个平台完全开放，以便能够集成到其他公司的产品、服务、云、超级计算机和 OEM 计算机中。所以神奇的是，如果不同时先说服他们，我就无法做到我所做的事情。因此，GTC 的大部分内容都是关于将未来具象化，这样当我们的产品准备就绪时，他们就会说：“你怎么花了这么久？”

## AI scaling laws

**Lex Fridman** [00:22:39](https://www.youtube.com/watch?v=vif8NQcjVf0&t=1359s)：Yeah. So one of the things you’ve been a believer for a long time is scaling laws, broadly defined. So are you still a believer in the scaling laws?

> **译**：Lex Fridman：是的。所以你长期以来一直坚信的一点是广义上定义的缩放定律。那么，你现在仍然坚信缩放定律吗？

**Jensen Huang** [00:22:49](https://www.youtube.com/watch?v=vif8NQcjVf0&t=1369s)：Yeah, yeah. Yeah, we have more scaling laws now.

> **译**：Jensen Huang：对，对。是的，我们现在有更多的缩放定律了。

**Lex Fridman** [00:22:51](https://www.youtube.com/watch?v=vif8NQcjVf0&t=1371s)：So I think you’ve outlined four of them with pre-training, post-training, test time, and agentic scaling. What do you think, when you think about the future, deep future and the near-term future, what are the blockers that you’re most concerned about that keep you up at night that you have to overcome in order to keep scaling?

> **译**：Lex Fridman：我想你已经概述了其中的四个：预训练、后训练、测试时和智能体（agentic）缩放。那么当你思考未来、遥远的未来和近期未来时，你最担心的阻碍是什么？是什么让你夜不能寐，为了保持缩放你必须克服哪些障碍？

**Jensen Huang** [00:23:12](https://www.youtube.com/watch?v=vif8NQcjVf0&t=1392s)：Well, we can go back and reflect on what people thought were blockers. So in the beginning, we were… The pre-training scaling law. You know, people thought, rightfully so, that the amount of data that we have, high-quality data that we have, will limit the intelligence that we achieve. And that scaling law was an important, very important scaling law. The larger the model, the correspondingly more data results in a smarter AI. And so that was pre-training. And Ilya Sutskever said, “We’re out of data,” or something like that. “Pre-training is over,” or something like that. The industry panicked, you know, that this is the end of AI. And of course, that’s obviously not true.

> **译**：Jensen Huang：嗯，我们可以回过头来反思一下人们过去认为的阻碍是什么。所以在起初，我们是……预训练缩放定律。你知道，人们理所当然地认为，我们拥有的数据量、我们拥有的高质量数据量，将限制我们所能达到的智能水平。那个缩放定律是一个极其重要的缩放定律。模型越大，相应更多的数据就会带来更聪明的 AI。所以那是预训练。而 Ilya Sutskever 曾说：“我们数据用完了”或者诸如此类的话，“预训练结束了”之类的话。整个行业都恐慌了，认为这是 AI 的终结。当然，这显然是不对的。

[00:23:57](https://www.youtube.com/watch?v=vif8NQcjVf0&t=1437s) We’re gonna keep on scaling the amount of data that we have to train with. A lot of that data is probably gonna be synthetic, and that also confused people, you know? And what people don’t realize is they’ve kind of forgotten that most of the data that we are training, that we teach each other with, inform each other with, is synthetic. You know, it’s synthetic because it didn’t come out of nature. You created it. I’m consuming it. I modify it, augment it, I regenerate it, somebody else consumes it. And so we’ve now reached a level where AI is able to take ground truth, augment it… Enhance it, synthetically generate an enormous amount of data.

> **译**：我们将继续扩展用于训练的数据量。其中很大一部分数据可能是合成数据，这起初也让大家感到困惑，对吧？大家没有意识到、或者说有点遗忘了的是，我们用来训练、相互教导、相互传递信息的大多数数据其实都是合成的。你知道，它是合成的，因为它并非来自大自然。是你创造了它，我在消费它；我修改它、增强它、重新生成它，然后其他人再去消费它。因此，我们现在已经达到了这样一个水平：AI 能够提取基准真实数据，对其进行增强……进一步提炼，并以合成方式生成海量数据。

[00:24:47](https://www.youtube.com/watch?v=vif8NQcjVf0&t=1487s) And that part of post-training continues to scale, and so the amount of data that we could use that is human generated will be smaller, and smaller, and smaller. The amount of data that we use to train models is going to continue to scale to the point where we’re no longer limited… Training is no longer limited by… Data is now limited by compute. And the reason for that is most of the data is synthetic. Then the next phase is test time, and I still remember people telling me that, “Inference? Oh, yeah, that’s easy. Pre-training, that’s hard.” These are giant systems that people are talking about. Inference must be easy. And so inference chips are gonna be little tiny chips, and-

> **译**：而后训练的这部分内容将继续规模化扩展，因此我们能够使用的人类生成的数据将会越来越少、越来越少。我们用来训练模型的数据量将不断扩大，直到我们不再受限于……训练不再受限于……如今数据不再是瓶颈，瓶颈反而是算力。原因就在于大部分数据都是合成的。接下来的阶段是测试时（推断时），我还记得当时有人对我说：“推理？哦，那很简单。预训练才难。”大家讨论的可是这些庞大的系统，推理肯定很简单。所以推理芯片都会是小小的一块，然后——

[00:25:32](https://www.youtube.com/watch?v=vif8NQcjVf0&t=1532s) … you know, they’re not, they’re not like NVIDIA’s chips. Oh, those are gonna be complicated and expensive, and, you know, we could make… And this is- … in, in the future, inference is gonna be the biggest market, and it’s gonna be easy, and we’re gonna commoditize it. You know, everybody can build their own chips. And, and that was always illogical to me because inference is thinking, and I think thinking is hard. Thinking is way harder than reading.

> **译**：……你知道的，它们不是，它们不像英伟达的芯片。哦，那些芯片会很复杂、很昂贵，而且，我们可以制造……这就是——在未来，推理将会是最大的市场，而且它会很简单，我们会将其商品化。你知道的，每个人都可以制造自己的芯片。这在我看来一直是不合逻辑的，因为推理就是思考，而我认为思考很难。思考比阅读难得多。

[00:25:59](https://www.youtube.com/watch?v=vif8NQcjVf0&t=1559s) You know, pre-training is just memorization and generalization, you know, and looking for patterns in relationships. You’re reading and reading, versus thinking, reasoning, solving problems, taking unexplored experiences, new experiences, and breaking it down into… Decomposing it into, you know, solvable pieces that we then go off, either through first principle reasoning, or, you know, through previous examples, prior experiences. You know, or just exploration and search and, you know, trying different things. And that whole process of test time scaling inference, is really about thinking. And it’s about reasoning, it’s about planning, it’s about search, it’s about…

> **译**：你知道，预训练只是记忆和泛化，在关系中寻找模式。这就像是一直在阅读，而思考、推理、解决问题则是面对未探索的经验、全新的经验，将其拆解……分解成你可以解决的碎片，然后我们通过第一性原理推理，或者通过先前的范例、过往经验去解决它们。或者仅仅是通过探索、搜索和尝试不同的事物。测试时推理规模化的整个过程，实际上关乎的就是思考。它关乎推理、关乎规划、关乎搜索、关乎……

[00:26:50](https://www.youtube.com/watch?v=vif8NQcjVf0&t=1610s) And so how could that possibly be compute light? And we were absolutely right about that. You know, so test time scaling is intensely compute intensive. Then the question is, okay, now we’re at inference and we’re at test time scaling, what’s beyond that? Well, obviously we have now created, you know, one agentic person, and that one agentic person has a large language model that we’ve now developed. But during test time, that agentic system goes off and does research and bangs on databases, and it goes out and, you know, uses tools, and one of the most important things it does is spins off and spawns off a whole bunch of sub-agents. Which means we’re now creating large teams. It’s so much easier to scale NVIDIA by hiring more employees than it is to scale myself.

> **译**：所以这怎么可能是一个轻算力的过程？我们在这一点上完全是对的。你知道的，测试时规模化是极其消耗算力的。接下来的问题是，既然我们已经进入了推理和测试时规模化的阶段，那在此之上又是什么呢？显而易见，我们现在已经创造出了一个具备智能体特性的个体，这个个体拥有我们目前开发的大型语言模型。但在测试时，这个智能体系统会去进行研究、频繁访问数据库，还会去使用各种工具，而它所做的最重要的事情之一，就是分拆并衍生出大量子智能体。这意味着我们现在正在构建庞大的团队。通过招聘更多员工来扩大英伟达的规模，可比放大我个人要容易太多了。

[00:27:44](https://www.youtube.com/watch?v=vif8NQcjVf0&t=1664s) And so the next scaling law is the agentic scaling law. It’s kind of like multiplying AI. Multiplying AI, we could spin off agents as fast as you want to spin off agents. And so, you know, I… You know, I have four scaling laws. And as we use the agentic systems, they’re gonna create a lot more data, they’re gonna create a lot of experiences. Some of it we’re gonna say, “Wow, this is really good. We ought to memorize this.”

> **译**：因此，下一个规模定律就是智能体规模定律（agentic scaling law）。这有点像是在乘以人工智能。通过乘以 AI，我们可以按你想要的速度任意衍生出智能体。所以，你知道的……我有四个规模定律。随着我们使用这些智能体系统，它们将创造出更多的数据、积累大量的经验。其中一些经验我们会感叹：“哇，这太棒了。我们应该把它记住。”

[00:28:12](https://www.youtube.com/watch?v=vif8NQcjVf0&t=1692s) That data set then comes all the way back to pre-training. We memorize and generalize it. We then refine it and fine-tune it back into post-training. Then we enhance it even more with test time, you know, and the agentic systems, you know, put it out to the industry. And so this loop, this cycle, is gonna go on and on and on. It kinda comes down to basically intelligence is gonna scale by one thing, and that’s compute.

> **译**：这个数据集随后会一路反馈回预训练阶段。我们将其记忆并泛化，接着对其进行提炼和微调，再反哺回后训练阶段；随后通过测试时推理和智能体系统进一步将其强化，并推向整个行业。因此，这个循环将没完没了地进行下去。归根结底，智能的规模化只取决于一件事，那就是算力。

**Lex Fridman** [00:28:41](https://www.youtube.com/watch?v=vif8NQcjVf0&t=1721s)：But there’s a tricky thing there that you have to anticipate and predict, which is some of these components, it requires different kind of hardware to really do it optimally. So you have to anticipate where the AI innovation’s going to lead. For example, a mixture of-

> **译**：Lex Fridman：但这里有一个棘手的问题，你需要去预判和预测，那就是其中某些组件为了达到最佳效果，需要不同类型的硬件。因此你必须预见到 AI 创新将走向何方。例如，混合——

**Jensen Huang** [00:28:57](https://www.youtube.com/watch?v=vif8NQcjVf0&t=1737s)：Perfect.

> **译**：黄仁勋：说得太对了。

**Lex Fridman** [00:28:58](https://www.youtube.com/watch?v=vif8NQcjVf0&t=1738s)：… experts with sparsity.

> **译**：Lex Fridman：……带有稀疏性的专家混合（Mixture of Experts）。

**Jensen Huang** [00:28:59](https://www.youtube.com/watch?v=vif8NQcjVf0&t=1739s)：Perfect.

> **译**：黄仁勋：太完美了。

**Lex Fridman** [00:29:00](https://www.youtube.com/watch?v=vif8NQcjVf0&t=1740s)：With hardware, you can’t just pivot on a week’s notice. You have to anticipate what that’s going to look like. It has some-

> **译**：Lex Fridman：在硬件领域，你不可能在接到通知的一周内就掉头转向。你必须提前预测未来的形态。它具有某些——

**Jensen Huang** [00:29:06](https://www.youtube.com/watch?v=vif8NQcjVf0&t=1746s)：So good.

> **译**：黄仁勋：太棒了。

**Lex Fridman** [00:29:07](https://www.youtube.com/watch?v=vif8NQcjVf0&t=1747s)：… that’s so scary and difficult to do, right?

> **译**：Lex Fridman：这做起来太吓人、太难了，对吧？

**Jensen Huang** [00:29:09](https://www.youtube.com/watch?v=vif8NQcjVf0&t=1749s)：For example, these AI model architectures are being invented about once every six months. Right? And system architectures and hardware architectures kind of every three years. And so you need to anticipate what likely is going to happen, you know, two, three years from now. And there’s a couple ways that you could do that. First of all, we could do research internally ourselves, and that’s one of the reasons why we have basic research, we have applied research.

> **译**：黄仁勋：例如，这些 AI model 架构大约每六个月就会被发明一次，对吧？而系统架构和硬件架构大约每三年更新一次。因此，你需要预测两三年后可能会发生什么。你可以通过几种方法做到这一点。首先，我们可以自己在内部进行研究，这也是我们设立基础研究和应用研究的原因之一。

[00:29:40](https://www.youtube.com/watch?v=vif8NQcjVf0&t=1780s) We create our own models. And so we have hands-on life experience right here. This is part of the co-design that I’m talking about. We’re also the only AI company in the world that works with literally every AI company in the world. And to the extent that we can, we try to get a sense of what are the challenges that people are experiencing.

> **译**：我们创建自己的模型，因此我们在这里就拥有了亲身体验。这就是我所说的协同设计（co-design）的一部分。我们也是世界上唯一一家与全球几乎每一家 AI 公司都开展合作的 AI 公司。在力所能及的范围内，我们努力去感知大家正在经历怎样的挑战。

**Lex Fridman** [00:29:59](https://www.youtube.com/watch?v=vif8NQcjVf0&t=1799s)：So you’re listening to the whispers across the industry, the AI labs.

> **译**：Lex Fridman：所以你们在倾听整个行业、各大 AI 实验室的行业风向与秘闻。

**Jensen Huang** [00:30:02](https://www.youtube.com/watch?v=vif8NQcjVf0&t=1802s)：That’s right. You got to listen and learn from everybody. And have a… And then the last part is to have an architecture that’s flexible, that can adapt and move with the wind. And one of the benefits of CUDA is that it’s, you know, on the one hand, an incredible accelerator. On the other hand, it’s really flexible. And so that balance, incredible balance between specialization, otherwise we can’t accelerate the CPU, versus generalization, so that we can adapt with changing algorithms, that’s really, really important. That’s the reason why CUDA has been so resilient on the one hand, and yet we continue to enhance it.

> **译**：黄仁勋：没错。你必须倾听并向所有人学习。最后一点是拥有一个灵活、能够顺风而变的架构。CUDA 的好处之一在于，一方面它是一个不可思议的加速器，另一方面它又非常灵活。因此，这种在专用性（否则我们就无法加速 CPU）与通用性（以便我们能够适应不断变化的算法）之间的惊人平衡，真的是极其重要。这就是为什么 CUDA 一方面具有如此强大的韧性，而我们又在不断对其进行增强的原因。

[00:30:44](https://www.youtube.com/watch?v=vif8NQcjVf0&t=1844s) We’re at CUDA 13.2, and so we’re evolving the architecture so fast that we can stay with the modern algorithms. For example… When mixtures of experts came out, that’s the reason why we had NVLink 72 instead of NVLink 8. We could now take an entire 4 trillion, 10 trillion parameter model and put it in one computing domain as if it’s running on one GPU. People probably didn’t notice, I said it, but if you look at the architecture of the Grace Blackwell racks, it was completely focused on doing one thing, processing the LLM. All of a sudden, one year later, you’re looking at a Vera Rubin rack. It has storage accelerators. It has this incredible new CPU called Vera. It has Vera Rubin and NVLink 72 to run the LLMs.

> **译**：我们现在已经推进到了 CUDA 13.2，因此我们架构的演进速度之快，足以让我们紧跟现代算法的步伐。例如……当专家混合（MoE）模型问世时，这就是我们推出 NVLink 72 而非 NVLink 8 的原因。我们现在可以将整个 4 万亿、10 万亿参数的模型放入一个计算域中，就好像它在单个 GPU 上运行一样。大家可能没注意到，虽然我说了，但如果你看看 Grace Blackwell 机架的架构，它完全专注于做一件事，那就是处理大语言模型。突然之间，一年后，你看到了 Vera Rubin 机架。它拥有存储加速器，拥有名为 Vera 的这颗令人惊叹的新 CPU，它通过 Vera Rubin 和 NVLink 72 来运行大语言模型。

[00:31:46](https://www.youtube.com/watch?v=vif8NQcjVf0&t=1906s) It also has this new additional rack called Rock. And so this entire rack system is completely different than the previous one, and it’s got all these new components in it. And the reason for that is because the last one was designed to run MoE large language models, inference. And this one is to run agents and agents bang on tools, and-

> **译**：它还配备了一个名为 Rock 的全新附加机架。因此，整个机架系统与前一代完全不同，里面包含了所有这些新组件。原因在于，前一代机架旨在运行 MoE 大语言模型的推理，而这一代则是为了运行智能体，智能体需要调用各种工具，并且——

**Lex Fridman** [00:32:10](https://www.youtube.com/watch?v=vif8NQcjVf0&t=1930s)：Obviously, the design of the system had to have been done before Claude Code, Codex, OpenClaw. So you were anticipating the future, essentially. And that, and that comes from what? From the whispers, from the understanding what all the state-

> **译**：Lex Fridman：显然，该系统的设计肯定在 Claude Code、Codex、OpenClaw 问世之前就完成了。所以，本质上你们是在预判未来。而这、这来自于什么？来自于那些行业秘闻，来自于对所有最前沿状态的理解——

**Jensen Huang** [00:32:25](https://www.youtube.com/watch?v=vif8NQcjVf0&t=1945s)：No

> **译**：黄仁勋：不。

**Lex Fridman** [00:32:25](https://www.youtube.com/watch?v=vif8NQcjVf0&t=1945s)：… of the art is about?

> **译**：Lex Fridman：……的前沿技术究竟是关于什么的？

**Jensen Huang** [00:32:26](https://www.youtube.com/watch?v=vif8NQcjVf0&t=1946s)：No, it’s easier than that. You just reason about it. First of all, you just reason. No matter, no matter what happens, at some point in order for that large language model to be a digital worker… Let’s just use that metaphor. Let’s say that we want the LLM to be a digital worker. What does that have to do? It has to access ground truth. That’s our file system. It has to be able to do research. It doesn’t know everything. We don’t have… And I don’t wanna wait until this AI becomes, you know, universally smart about everything, past, present, and future before I make it useful. And so therefore, I might as well let it go do research. It’s obvious; if it wants to help me, it’s gotta use my tools.

> **译**：黄仁勋：不，这比那还要简单。你只要去推理事物就行了。首先，你只需要进行推理。无论发生什么，在某个时刻，为了让那个大语言模型成为一名数字打工人……我们暂且用这个比喻。比方说，我们希望大语言模型成为一名数字打工人，它需要做些什么？它必须能够访问底层真实数据。那是我们的文件系统。它必须具备研究能力。它不可能无所不知。我们并没有……而且我可不想等到这个AI在过去、现在和未来的所有事情上都变得普适聪明之后，才去让它发挥作用。因此，我不如直接让它去进行研究。这是显而易见的；如果它想帮助我，它就必须使用我的工具。

[00:33:13](https://www.youtube.com/watch?v=vif8NQcjVf0&t=1993s) You know, a lot of people would say, “You know AI is gonna completely destroy software. We don’t need software anymore. We don’t even need tools anymore.” That’s ridiculous. Let’s use the… Let’s use a thought experiment. And you could just sit there, enjoy a glass of whiskey, and think about all these things, and it would become completely obvious. Like, if I were to create the most amazing agent that we can imagine in the next 10 years. Let’s say it’d be a humanoid robot. If that humanoid robot were to be created, is it more likely that the humanoid robot comes into my house and uses the tools that I have to do the work that it needs to do?

> **译**：你知道，很多人会说：“你知道AI将彻底摧毁软件。我们不再需要软件了。我们甚至连工具都不再需要了。”这太荒谬了。让我们用……让我们做一个思想实验。你可以坐在那里，品一杯威士忌，思考所有这些事情，然后这一切就会变得显而易见。比如，如果我要创造出我们在未来10年能想象到的最不可思议的智能体。比方说，它是一个人形机器人。如果这个人形机器人被制造出来，它是更有可能来到我的家里，并使用我现有的工具来完成它需要完成的工作呢？

[00:33:54](https://www.youtube.com/watch?v=vif8NQcjVf0&t=2034s) Or does this hand turn into a 10-pound hammer in one instance, turn into a scalpel in another instance, and in order to boil water, it beams, you know, microwaves out of its fingers? You know, or is it more likely just to use a microwave, you know? And the first time it goes up to the microwave, it probably doesn’t know how to use it. But that’s okay. It’s connected to the internet. It reads the manual of this microwave, reads it, instantly becomes an expert. And so it uses it. And so I think the… I just described, in fact, almost all of the properties of OpenClaw.

> **译**：还是说这只手在某个瞬间变成了一把10磅重的锤子，在另一个瞬间变成了一把手术刀，为了烧水，它直接从手指里发射微波？你知道的，或者说它更可能只是去用一台微波炉？而当它第一次走近微波炉时，它可能还不知道怎么用。但没关系。它连接了互联网。它阅读了这台微波炉的说明书，读完后瞬间就成了专家。于是它就会用了。所以我觉得……我刚刚描述的，其实就是 OpenClaw 的几乎所有特性。

[00:34:35](https://www.youtube.com/watch?v=vif8NQcjVf0&t=2075s) You know, that it’s gonna use tools, that it’s gonna access files, it’s gonna be able to do research. It has an IO subsystem. And when you’re done reasoning through it, reasoning about it in that way, then you say, “Oh, my gosh, the impact to the future of computing is deeply profound.” And the reason for that is, I think we’ve just reinvented the computer. And then now you say, “Okay, when did we reason about that? When did we reason about OpenClaw?” If you take the OpenClaw schematic that I used at GTC, you’ll find it two years ago. Literally, two years ago at GTC, I was talking about agentic systems that exactly reflect OpenClaw today. And, of course, the confluence of many things had to happen.

> **译**：你知道的，它会使用工具，它会访问文件，它将能够进行研究。它拥有一个输入输出子系统。当你以这种方式推理并想通了之后，你就会惊叹：“天哪，这对计算未来的影响是极其深远的。”原因在于，我认为我们刚刚重新发明了计算机。然后你就会说：“好吧，我们是什么时候推导出这一点的？我们是什么时候推理出 OpenClaw 的？”如果你拿着我在 GTC 上展示的那张 OpenClaw 架构图，你会发现那是两年前的。字面意思，两年前在 GTC 上，我就在讨论完全反映今天 OpenClaw 的智能体系统了。当然，这需要多种因素的汇聚。

[00:35:26](https://www.youtube.com/watch?v=vif8NQcjVf0&t=2126s) First of all, we needed Claude and GPT and, you know, all of these models to reach a level of capability. So their innovation and their breakthroughs and their continued advances was really important. And then, of course, somebody had to create an open source project that was sufficiently robust and sufficiently complete and that we can all put to work. And I think OpenClaw did for agentic systems what ChatGPT did for generative systems. And I just think it’s a very big deal.

> **译**：首先，我们需要 Claude、GPT 以及所有这些模型达到一定的能力水平。因此，它们的创新、突破和持续进步至关重要。然后，当然，必须有人创造出一个足够健壮、足够完整、能够让我们所有人投入实际使用的开源项目。我认为 OpenClaw 对智能体系统的意义，就如同 ChatGPT 对生成式系统的意义一样。我真的认为这是一件非常了不起的大事。

**Lex Fridman** [00:36:02](https://www.youtube.com/watch?v=vif8NQcjVf0&t=2162s)：Yeah, it’s a really special moment. I’m not exactly sure why it captured so much of the world’s attention, but it did, more than Claude Code and Codex and so on.

> **译**：Lex Fridman：是的，这是一个非常特别的时刻。我不太确定为什么它吸引了全世界这么多的关注，但它的确做到了，比 Claude Code、Codex 等等还要引人注目。

**Jensen Huang** [00:36:12](https://www.youtube.com/watch?v=vif8NQcjVf0&t=2172s)：Because consumers could reach it.

> **译**：黄仁勋：因为普通消费者能够触及它。

**Lex Fridman** [00:36:13](https://www.youtube.com/watch?v=vif8NQcjVf0&t=2173s)：Sure, yeah. But there’s also so much of this is vibes. And Peter, I had a podcast with him, he’s a wonderful human being. So part of it is also the humans that represent the thing.

> **译**：Lex Fridman：确实，是的。但这里面很大程度上也靠的是氛围（Vibes）。而且 Peter，我和他做过播客，他是一个非常棒的人。所以部分原因也在于代表这个事物的具体人类。

**Jensen Huang** [00:36:25](https://www.youtube.com/watch?v=vif8NQcjVf0&t=2185s)：Yeah, no doubt.

> **译**：黄仁勋：是的，毫无疑问。

**Lex Fridman** [00:36:25](https://www.youtube.com/watch?v=vif8NQcjVf0&t=2185s)：Part of it is memes and the— ‘Cause we’re all trying to figure it out. There’s really serious and complicated security concerns about when you have such powerful technology, how do you hand over your data so they can do useful stuff? But then there’s scary things associated with that. And we, as a civilization, as individual people and as a civilization, are figuring out how to find that right balance.

> **译**：Lex Fridman：部分原因在于各种模因（Meme）以及——因为我们都在试图弄清楚这一切。当拥有如此强大的技术时，如何交出你的数据以便它们能做有用的事情，这里面存在着非常严肃且复杂的安全隐患。但随之而来的也有可怕的问题。作为文明，作为个人和整个人类文明，我们正在摸索如何找到那个正确的平衡点。

**Jensen Huang** [00:36:44](https://www.youtube.com/watch?v=vif8NQcjVf0&t=2204s)：Yeah, we jumped on it right away and we sent a bunch of security experts this way. And we did this thing called OpenShell. It’s already been integrated into OpenClaw.

> **译**：黄仁勋：是的，我们立刻就介入了，并派了一批安全专家过去。我们做了一件叫做 OpenShell 的东西。它已经集成到 OpenClaw 中了。

**Lex Fridman** [00:36:55](https://www.youtube.com/watch?v=vif8NQcjVf0&t=2215s)：And NVIDIA put forward NemoClaw.

> **译**：Lex Fridman：NVIDIA 还推出了 NemoClaw。

**Jensen Huang** [00:36:58](https://www.youtube.com/watch?v=vif8NQcjVf0&t=2218s)：Yep, exactly.

> **译**：黄仁勋：对，没错。

**Lex Fridman** [00:36:59](https://www.youtube.com/watch?v=vif8NQcjVf0&t=2219s)：They install super easy. It makes sure that it’s secure.

> **译**：Lex Fridman：它们的安装超级简单。它能确保系统的安全。

**Jensen Huang** [00:37:03](https://www.youtube.com/watch?v=vif8NQcjVf0&t=2223s)：We give you two out of three rights. Agentic systems can access sensitive information, it can execute code, and it can communicate externally. We could keep things safe if we gave you two out of those three capabilities at any time, but not all three. And out of those two out of three capabilities, we also give you access control based on whatever rights that you’re given by enterprise. And then we connect it to a policy engine that all these enterprises already have. And so we’re going to try to do our best to help OpenClaw become a better claw.

> **译**：黄仁勋：我们赋予你三项权利中的两项。智能体系统可以访问敏感信息、可以执行代码、可以进行外部通信。如果我们随时只赋予你这三种能力中的任意两种，而不是全部三种，我们就能确保安全。在这二选其一或二选二的能力之外，我们还会根据企业赋予你的各种权限进行访问控制。然后我们将它连接到一个所有这些企业已经拥有的策略引擎上。所以我们将尽最大努力帮助 OpenClaw 变得更好。

## Biggest blockers to AI scaling laws

**Lex Fridman** [00:37:40](https://www.youtube.com/watch?v=vif8NQcjVf0&t=2260s)：So you eloquently explained how we have a long history of blockers that we thought were going to be blockers, and we overcame them. But now looking into the future, what do you think might be the blockers now that it’s clear that agents will be everywhere? So it’s obviously we’re going to need compute. So what is going to be the blocker for that scaling?

> **译**：Lex Fridman：你非常生动地阐述了我们过去曾遇到过许多我们以为会成为阻碍的难题，但我们都克服了。但现在展望未来，既然智能体普及已成定局，你认为接下来的阻碍会是什么呢？显然我们需要算力。那么，实现这种规模扩展的阻碍究竟是什么？

**Jensen Huang** [00:37:59](https://www.youtube.com/watch?v=vif8NQcjVf0&t=2279s)：Power is a concern, but it’s not the only concern. But that’s the reason why we’re pushing so hard on extreme co-design, so that we can improve the tokens per second per watt orders of magnitude every single year. And so in the last 10 years, Moore’s Law would have progressed computing about 100 times in the last 10 years. We progressed and scaled up computing by a million times in the last 10 years. And so we’re gonna keep on doing that through extreme co-design. So energy efficiency, perf per watt, completely affects the revenues of a company. It affects the revenues of a factory. And we’re just going to push that to the limit so that we can keep on driving token costs down as fast as we can.

> **译**：黄仁勋：电力是一个担忧，但它不是唯一的担忧。这也是为什么我们如此全力推进极端协同设计（Co-design）的原因，这样我们才能每年将每瓦特的每秒 Token 产出提升几个数量级。所以在过去的10年里，摩尔定律让计算发展了大约100倍。而在过去的10年里，我们将计算能力提升和扩展了整整100万倍。因此我们将通过极端的协同设计继续这样做。所以能效、每瓦性能，直接影响着一家公司的营收。它影响着一座工厂的营收。我们将把这一点推向极限，以便尽可能快地把 Token 的成本打下来。

[00:38:51](https://www.youtube.com/watch?v=vif8NQcjVf0&t=2331s) You know, our computer price is going up, but our token generation effectiveness is going up so much faster that token cost is coming down. It’s just coming down an order of magnitude every year.

> **译**：你知道的，我们的计算机价格虽然在上涨，但我们的 Token 生成效率提升得更快，以至于 Token 的成本一直在下降。它每年都在以一个数量级地下降。

**Lex Fridman** [00:39:04](https://www.youtube.com/watch?v=vif8NQcjVf0&t=2344s)：So power, that’s an interesting one. So the way to try to get around the power blocker is to try to, with the tokens per second per watt, try to make it more and more efficient. Of course, there’s the question of how do we get more power.

> **译**：Lex Fridman：所以电力是个很有意思的问题。试图绕过电力阻碍的方法，就是通过提高每瓦每秒 Token 的效率，让它变得越来越高效。当然，这里面还存在着我们如何获取更多电力的问题。

**Jensen Huang** [00:39:16](https://www.youtube.com/watch?v=vif8NQcjVf0&t=2356s)：We should also get more power.

> **译**：黄仁勋：我们确实也应该获取更多电力。

## Supply chain

**Lex Fridman** [00:39:17](https://www.youtube.com/watch?v=vif8NQcjVf0&t=2357s)：That’s a really complicated one. You’ve talked about small modular nuclear power plants. There’s all kinds of ideas for energy. How much does it keep you up at night? The bottlenecks in the supply chain of AI, like ASML with EUV lithography machines, TSMC with advanced packaging like CoWoS, and SK Hynix with the high bandwidth memory?

> **译**：Lex Fridman：这是一个非常复杂的问题。你曾谈到过小型模块化核电站。关于能源有各种各样的想法。AI 供应链中的瓶颈——比如拥有EUV光刻机的 ASML、拥有 CoWoS 等先进封装技术的台积电（TSMC）、以及拥有高带宽内存（HBM）的 SK 海力士（SK Hynix）——这些事情有多少次让你夜不能寐？

**Jensen Huang** [00:39:38](https://www.youtube.com/watch?v=vif8NQcjVf0&t=2378s)：All the time, and we’re working on it all the time. No company in history has ever grown at a scale that we’re growing while accelerating that growth. It’s incredible. And it’s hard for people to even understand this. In the overall world of AI computing, we’re increasing share. And so supply chain, upstream and downstream, are really important to us. I spend a lot of time informing all the CEOs that I work with: what are the dynamics that’s going to cause the growth to continue or even accelerate? It’s part of the reasons why to the entire right-hand side of me were CEOs of practically the entire IT industry upstream and practically the entire infrastructure industry downstream.

> **译**：黄仁勋：时时刻刻，而且我们一直在为此努力。历史上没有任何一家公司能在我们这种规模下实现如此高速的增长，同时还在不断加速这种增长。这太不可思议了。人们甚至很难理解这一点。在整个人工智能计算的世界里，我们的市场份额还在不断增加。因此，无论是上游还是下游的供应链，对我们来说都至关重要。我花大量时间向我合作的所有 CEO 们通报：究竟是什么动力在推动增长继续甚至加速？这也是为什么坐在我右手边的几乎全是上游整个IT行业的 CEO 以及下游整个基础设施行业的 CEO 的原因。

[00:40:32](https://www.youtube.com/watch?v=vif8NQcjVf0&t=2432s) And they were all… There were several hundred CEOs. And I don’t think there’s ever been keynotes where several hundred CEOs show up. And part of it is, I’m telling them about our business condition now. I’m telling them about the growth drivers in the very near future and what’s happening. And I’m also describing where are we going to go next so that they could use all of this information and all of the dynamics that are here to inform how they want to invest. And so I inform them that way like I inform my own employees.

> **译**：他们全都在……当时有几百位 CEO。而且我认为从来没有过哪次主题演讲能吸引几百位 CEO 出席。部分原因在于，我向他们介绍我们当前的业务状况，告诉他们近期的增长驱动力以及正在发生的事情。同时我还描绘了我们的下一步走向，以便他们能利用所有这些信息和动态来指导他们的投资决策。因此，我向他们同步这些信息的方式，就像我向自己的员工同步一样。

## Memory

<figure>
  <img src="assets/studio-1.jpg" alt="Lex Fridman Podcast · 访谈中段现场画面（Jensen Huang（黄仁勋，NVIDIA 创始人兼 CEO） / Lex Fridman）">
  <figcaption>现场实景：<strong>Lex Fridman Podcast · 访谈中段现场画面（Jensen Huang（黄仁勋，NVIDIA 创始人兼 CEO） / Lex Fridman）</strong></figcaption>
</figure>

**Jensen Huang** [00:41:06](https://www.youtube.com/watch?v=vif8NQcjVf0&t=2466s)：And then of course, then I make trips out to them and make sure that, “Hey, listen, I want you to know this quarter, this coming year, this next year, these things are going to happen.” And if you look at the CEOs of the DRAM industry—the number one DRAM in the world was DDR memory for CPUs in data centers. About three years ago, I was able to convince several of the CEOs that even though at the time HBM memory was used quite scarcely, and barely by supercomputers, that this was going to be a mainstream memory for data centers in the future. At first it sounded ridiculous, but several of the CEOs believed me and decided to invest in building HBM memories.

> **译**：黄仁勋：然后当然，我会亲自去拜访他们，确保传达：“嘿，听着，我想让你们知道，这个季度、接下来的一年、未来的一年，这些事情将会发生。”如果你看看 DRAM 行业的 CEO 们——世界上头号的 DRAM 曾是数据中心里面向 CPU 的 DDR 内存。大约三年前，我成功说服了几位 CEO，尽管当时 HBM 内存的使用非常稀少，超级计算机也几乎不用，但这将成为未来数据中心的主流内存。起初这听起来很荒谬，但几位 CEO 相信了我，并决定投资制造 HBM 内存。

[00:41:55](https://www.youtube.com/watch?v=vif8NQcjVf0&t=2515s) Another memory was rather odd to put into a data center: the low power memories that we use for cell phones. And we wanted them to adapt them for supercomputers in the data center. And they go, “Cell phone memory for supercomputers?” And I explained to them why. Well, look at these two memories, LPDDR5, HBM4. The volumes are so incredible. All three of them had record years in history, and these are 45-year companies. And so, you know, I… That’s part of my job, is to inform and shape, inspire, you know.

> **译**：另一种内存放在数据中心里显得相当奇怪：我们用于手机的低功耗内存。我们希望他们将其适配到数据中心的超级计算机中。他们会问：“手机内存用在超级计算机上？”然后我向他们解释原因。你看这两种内存，LPDDR5、HBM4。其出货量简直不可思议。这三家公司都创下了历史最高纪录，而这些都是拥有 45 年历史的公司。所以，你知道，我……这也是我的工作的一部分，那就是传递信息、塑造未来并给予启发，你知道的。

**Lex Fridman** [00:42:36](https://www.youtube.com/watch?v=vif8NQcjVf0&t=2556s)：So you’re not just manifesting the future and maybe inspiring NVIDIA, the different engineers of the company, you’re manifesting the supply chain of the future. So you’re having conversations with TSMC, with ASML.

> **译**：莱克斯·弗里德曼：所以你不仅在具象化未来、激励 NVIDIA 公司里不同的工程师，你还在具象化未来的供应链。所以你在与台积电（TSMC）、ASML 进行对话。

**Jensen Huang** [00:42:50](https://www.youtube.com/watch?v=vif8NQcjVf0&t=2570s)：Upstream, downstream.

> **译**：黄仁勋：上游，下游。

**Lex Fridman** [00:42:51](https://www.youtube.com/watch?v=vif8NQcjVf0&t=2571s)：Upstream, downstream. So that’s the thing.

> **译**：莱克斯·弗里德曼：上游，下游。所以就是这样。

**Jensen Huang** [00:42:53](https://www.youtube.com/watch?v=vif8NQcjVf0&t=2573s)：GEV, Caterpillar. Yeah, that’s downstream from us. Yeah, yeah, there you go.

> **译**：黄仁勋：通用电气（GEV）、卡特彼勒（Caterpillar）。对，那是我们的下游。对，对，就是这样。

**Lex Fridman** [00:42:59](https://www.youtube.com/watch?v=vif8NQcjVf0&t=2579s)：Yeah, the whole thing. I mean, but that’s so… There’s so much incredibly difficult engineering that happens in the entire semiconductor industry, and it just feels scary how intricate the supply chain is, how many components there are, but it works somehow.

> **译**：莱克斯·弗里德曼：对，整个生态。我的意思是，但是这太……整个半导体行业有那么多极其困难的工程技术在发生，让人感觉整个供应链是如此错综复杂、组件数量如此庞大，简直有点吓人，但不知怎么地它就是能运转起来。

**Jensen Huang** [00:43:18](https://www.youtube.com/watch?v=vif8NQcjVf0&t=2598s)：Exactly, the deep science. The deep engineering, the incredible manufacturing, and so much of the manufacturing is already robotics, but we have a couple of hundred suppliers that contribute the technology that goes into our 1.3 million component rack. Each rack is 1.3, one and a half million components. There are 200 suppliers across the Vera Rubin rack.

> **译**：黄仁勋：没错，这是深度的科学。深度的工程学，不可思议的制造，而且很大一部分制造已经实现了机器人化，但我们有两百多家供应商为我们拥有 130 万个组件的机架贡献技术。每个机架有 130 万到 150 万个组件。在 Vera Rubin 机架中有 200 家供应商。

**Lex Fridman** [00:43:45](https://www.youtube.com/watch?v=vif8NQcjVf0&t=2625s)：So it’s interesting that you don’t list that as the thing that keeps you up at night in the list of blockers.

> **译**：莱克斯·弗里德曼：所以很有趣的是，在那些让你夜不能寐的阻碍清单中，你并没有把这列进去。

**Jensen Huang** [00:43:49](https://www.youtube.com/watch?v=vif8NQcjVf0&t=2629s)：But I’m doing, I’m doing all the things necessary to-

> **译**：黄仁勋：但我正在做，我正在做所有必要的事情来——

**Lex Fridman** [00:43:52](https://www.youtube.com/watch?v=vif8NQcjVf0&t=2632s)：Okay.

> **译**：莱克斯·弗里德曼：好的。

**Jensen Huang** [00:43:52](https://www.youtube.com/watch?v=vif8NQcjVf0&t=2632s)：… yeah, see? I can go to sleep because I checked it off. I said, “Okay,” you know, I go, I can go to sleep and I go, “Well, let’s see, let’s reason about this. What’s important for us?” Because let’s reason about this. Because we changed the system architecture from the original DGX-1 that you remembered to NVLink-72 rack scale computing- … what’s gonna… What does that, what does that mean? What does that mean to software? What does that mean to engineering? What does that mean to how we design and test? And what does that mean to the supply chain? Well, one of the things that it meant was we moved supercomputer integration at the data center into supercomputer manufacturing in the supply chain.

> **译**：黄仁勋：……对，你看？我能安然入睡，因为我已经把这事勾掉了。clientId 等等，我说，“好吧”，你知道的，我觉得，我能去睡觉了，然后我想，“好吧，让我们看看，让我们推演一下。什么对我们最重要？”因为让我们来推演一下。因为我们把系统架构从你记忆中最初的 DGX-1 改变到了 NVLink-72 机架级计算——……这会怎样……这意味、这意味着什么？这对软件意味着什么？这对工程意味着什么？这对我们如何设计和测试意味着什么？这对供应链意味着什么？嗯，其中一个含义是，我们将数据中心的超级计算机集成，转移到了供应链中的超级计算机制造。

[00:44:42](https://www.youtube.com/watch?v=vif8NQcjVf0&t=2682s) If you’re doing that, you also have to recognize you’re gonna move one… And if your total footprint of whatever data center you’re gonna build, let’s say you would like to have, you know, 50 gigawatts of supercomputers that are running simultaneously, and it takes one week to manufacture that 50 gigawatts of supercomputers, then each week in the supply chain, the supercomputers are gonna need a gigawatt of power. And so we’re gonna need the supply chain to increase the amount of power it has to build and test the supercomputers in the supply chain before I ship it.

> **译**：如果你还在这样做，你也必须认识到你将转移一个……如果你要建造的任何数据中心的总占地面积——比方说你希望拥有，你知道的，50 吉瓦同时运行的超级计算机，而制造这 50 吉瓦超级计算机需要一周时间，那么在供应链中，每周这些超级计算机将需要 1 吉瓦的电力。因此，我们需要供应链增加其电力供应，以便在我发货之前，在供应链中建造和测试这些超级计算机。

**Lex Fridman** [00:45:25](https://www.youtube.com/watch?v=vif8NQcjVf0&t=2725s)：Oh.

> **译**：莱克斯·弗里德曼：哦。

**Jensen Huang** [00:45:25](https://www.youtube.com/watch?v=vif8NQcjVf0&t=2725s)：Well, NVLink-72 literally builds supercomputers in the supply chain and ships ’em two, three tons at a time per rack. It used to be they used to come in parts and we used to assemble ’em inside the data center. But that’s impossible now because NVLink-72 is so dense. And so that’s an example. And I would have to go and fly into the supply chain, go meet my partners saying, “Hey,” I said, “guess what? So here’s what I’m going to do with… This is the way we used to build our DGXs. We’re gonna build them this way. This is gonna be so much better because we’re going to need ’em for inference.” The market for inference is, you know, coming. The inflection point for inference is coming. It’s gonna be a big market.

> **译**：黄仁勋：嗯，NVLink-72 实际上是在供应链中构建超级计算机，每次每个机架运送两三吨重。过去它们是分批运来的，我们过去是在数据中心内部组装它们。但现在这不可能了，因为 NVLink-72 太密集了。所以这就是一个例子。我不得不飞往供应链各处，去见我的合作伙伴并说：“嘿，”我说，“你猜怎么着？所以这就是我要用……这是我们过去建造 DGX 的方式。我们要用这种方式建造它们。这会好得多，因为我们将需要它们来进行推理。”推理的市场，你知道的，正在到来。推理的拐点正在到来。这将是一个巨大的市场。

[00:46:05](https://www.youtube.com/watch?v=vif8NQcjVf0&t=2765s) And so I first explain to them what’s going on, why it’s gonna happen, and then I ask ’em to make several billion dollars of capital investments each. And because they trust me and I’m very respectful of ’em, and I give ’em every opportunity to question me and I spend time to explain things to people and I reason about it. I draw pictures and I reason about it in first principles. And by the time I’m done with them, they know what to do.

> **译**：因此，我首先向他们解释正在发生什么、为什么会发生，然后我要求他们每人进行数十亿美元的资本投资。由于他们信任我，我也非常尊重他们，并且我给他们每一个质疑我的机会，我花时间向大家解释事情并进行推导。我画图表，并从第一性原理出发进行推导。等我和他们谈完时，他们就知道该怎么做了。

**Lex Fridman** [00:46:35](https://www.youtube.com/watch?v=vif8NQcjVf0&t=2795s)：So a lot of it is about relationships and building a shared view of the future. But do you worry about certain bottlenecks? I mean, what are the biggest bottlenecks in the supply chain? Are you worried about ASML’s EUV tooling? Are you worried about the packaging, CoWoS packaging of TSMC, about how fast it could scale? Like you said, you’re not only growing incredibly fast, you’re accelerating your growth. So it feels like everybody in the supply chain, and those are certainly bottlenecks, would have to scale up. Are you having conversations with them, like, how can you scale up faster?

> **译**：莱克斯·弗里德曼：所以这很大程度上关乎关系以及构建对未来的共同愿景。但你担心某些瓶颈吗？我的意思是，供应链中最大的瓶颈是什么？你担心 ASML 的 EUV 光刻机吗？你担心台积电的 CoWoS 封装技术及其产能扩张的速度吗？就像你说的，你不仅在以惊人的速度增长，你还在加速增长。所以感觉供应链中的每个人——这些当然都是瓶颈——都必须扩大规模。你是否在与他们对话，比如，如何才能更快地扩大规模？

**Jensen Huang** [00:47:12](https://www.youtube.com/watch?v=vif8NQcjVf0&t=2832s)：All the time.

> **译**：黄仁勋：一直都在。

**Lex Fridman** [00:47:12](https://www.youtube.com/watch?v=vif8NQcjVf0&t=2832s)：Do you worry about it?

> **译**：莱克斯·弗里德曼：你担心吗？

**Jensen Huang** [00:47:13](https://www.youtube.com/watch?v=vif8NQcjVf0&t=2833s)：No.

> **译**：黄仁勋：不担心。

**Lex Fridman** [00:47:13](https://www.youtube.com/watch?v=vif8NQcjVf0&t=2833s)：Okay.

> **译**：莱克斯·弗里德曼：好的。

**Jensen Huang** [00:47:14](https://www.youtube.com/watch?v=vif8NQcjVf0&t=2834s)：Because I told ’em what I needed. They understood what I need. They told me what they’re gonna go do, and I believe them what they’re going to do.

> **译**：黄仁勋：因为我告诉了他们我需要什么。他们理解了我需要什么。他们告诉我他们要做什么，我相信他们会去做。

## Power

**Lex Fridman** [00:47:22](https://www.youtube.com/watch?v=vif8NQcjVf0&t=2842s)：Interesting. That’s great to hear. So maybe if we can just linger on the power for a little bit. What are your hopes for how to solve the energy problem?

> **译**：莱克斯·弗里zed曼：有趣。很高兴听到这个。那么也许如果我们能稍微探讨一下电力问题。你对如何解决能源问题有什么期望？

**Jensen Huang** [00:47:30](https://www.youtube.com/watch?v=vif8NQcjVf0&t=2850s)：One of the areas, Lex, that I would love us to talk about and just get the message out, you know, our power grid is designed for the worst case condition with some margin. Well, 99% of the time we’re nowhere near the worst case condition because the worst case condition is a few days in the winter, a few days in the summer, and extreme weather. Most of the time we’re nowhere near the worst case condition and we’re probably running around, call it 60% of peak.

> **译**：黄仁勋：莱克斯，我非常希望我们讨论并传达的一个领域是，你知道的，我们的电网是按照留有一些余地的最坏情况设计的。嗯，99% 的时间里，我们根本不接近最坏情况，因为最坏情况是冬天的几天、夏天的几天以及极端天气。大多数时候，我们离最坏情况相去甚远，我们可能在峰值的 60% 左右运行。

[00:48:08](https://www.youtube.com/watch?v=vif8NQcjVf0&t=2888s) And so 99% of the time, our power grid has excess power, and they’re just sitting idle, but they have to be there sitting idle because just in case, when the time comes, hospitals have to be powered and, you know, infrastructure has to be powered and airports have to run and so on and so forth. And so the question that I have is whether we could go and help them understand and create contractual agreements and design computer architecture systems, data centers, such that when they need the maximum power for infrastructure in society, that the data centers would get less.

> **译**：所以 99% 的时间里，我们的电网都有过剩的电力，它们只是闲置在那里，但它们必须闲置在那里，以防万一当时刻来临时，医院必须有电，你知道的，基础设施必须有电，机场必须运转等等。所以我有的问题是，我们是否可以去帮助他们理解、建立契约协议并设计计算机架构系统、数据中心，以便当社会基础设施需要最大电力时，数据中心可以获得较少的电力。

[00:48:49](https://www.youtube.com/watch?v=vif8NQcjVf0&t=2929s) But that’s in a very rare instance anyways. And during that time, we either have a backup generator for that little part of it, or we just have our computers shift the workload somewhere else, or we have the computers just run slower. You know, we could degrade our performance, reduce our power consumption and provide for a, you know, slightly longer latency response, you know, when somebody asks for, you know, asks for an answer. And so I think that that, that way of using computers, of building data centers, instead of expecting 100% uptime—and these contracts that are really, really quite rigorous, it’s putting a lot of pressure on the grid to be able to… Now, they’re gonna have to increase from their maximum. I just wanna use their excess. It’s just sitting there.

> **译**：但无论如何，那是在极少数情况下。在这期间，要么我们为那小部分情况配备备用发电机，要么我们就让计算机把工作负载转移到别处，或者干脆让计算机运行得慢一点。你知道的，当有人请求、请求一个答案时，我们可以降低性能、减少功耗，并提供一个稍微长一点的延迟响应。所以我觉得，这种使用计算机、构建数据中心的方式——而不是期望 100% 的在线率（Uptime）——还有这些非常非常严格的合同，正在给电网施加巨大的压力，使其能够……现在，它们将不得不从它们的最大负荷再往上增加。我只是想使用它们的过剩电力。它就摆在那里。

**Lex Fridman** [00:49:36](https://www.youtube.com/watch?v=vif8NQcjVf0&t=2976s)：Yeah, that’s not talked about enough. So what’s stopping there? Is it regulation? Is it bureaucracy?

> **译**：Lex Fridman：是的，这一点讨论得还不够。那么是什么阻碍了这一点？是监管吗？还是官僚主义？

**Jensen Huang** [00:49:43](https://www.youtube.com/watch?v=vif8NQcjVf0&t=2983s)：I think it’s a three-way problem. It starts with the end customer. The end customer puts requirements on the data centers that they can never not be available, okay? So that the end customer expects perfection. Now, in order to deliver that perfection, you need a combination of backup generators and your grid power supplier to deliver on perfection. And so everybody’s gotta have six nines. Well, I think first of all, right now, we ought to have everybody understand that when the customer asks for these things, you have somebody in your data center operations team disconnected from the CEO. I bet the CEO doesn’t know this. I’m gonna talk to all the CEOs.

> **译**：Jensen Huang：我认为这是一个三方面的问题。它始于最终客户。最终客户对数据中心提出了永远不能不可用的要求，好吧？所以最终客户期望的是完美。现在，为了实现这种完美，你需要备用发电机和电网电力供应商的结合来兑现完美。所以每个人都必须做到六个 9（99.9999% 可靠性）。嗯，首先我认为，现在我们应该让所有人明白，当客户提出这些要求时，你的数据中心运营团队里就会有人与 CEO 脱节。我敢打赌 CEO 不知道这一点。我要和所有的 CEO 谈谈。

[00:50:28](https://www.youtube.com/watch?v=vif8NQcjVf0&t=3028s) The CEOs are probably not paying any attention to the contracts that are being signed, and so everybody wants to sign the best contract, of course. And they go down to cloud service providers, and the two contract negotiators that are… You, I could just see them now. You know, negotiating these multi-year contracts. Both sides want, you know, the best contract. As a result, the CSPs then have to go down to the utilities, and they expect the nine, the six nines. And so I think, I think the first thing is just make sure that, that all of the customers, the CEOs and the customers realize what they’re asking for. Now, the second thing is we have to build data centers that gracefully degrade.

> **译**：CEO 们可能根本没有关注正在签署的合同，所以每个人当然都想签最好的合同。然后他们找到了云服务商（CSP），那两个合同谈判代表……你，我现在就能想象到他们。你知道，在谈判这些多年期合同。双方都想要最好的合同。结果，CSP 接着不得不去找公用事业公司，并且他们期望达到九、达到六个 9。所以我觉得，首先要做的事就是确保所有的客户、CEO 以及客户都意识到他们在要求什么。现在，第二件事是，我们必须构建能够优雅降级（Gracefully degrade）的数据中心。

[00:51:13](https://www.youtube.com/watch?v=vif8NQcjVf0&t=3073s) And so if the power, if the utility, if the grid tells us, “Listen, we’re gonna have to back you down to about 80%,” we’re gonna say, “That’s no problem at all.” We’re just gonna move our workload around. We’re gonna make sure that data’s never lost, but we can reduce the computing rate and use less energy. The quality of service degrades a little bit. For the critical workloads, I shift that somewhere else right away so I don’t have that problem, and so, you know, whichever data center still has 100% uptime, and so…

> **译**：因此，如果电力、如果公用事业公司、如果电网告诉我们：“听着，我们得把你们的电力压降到大约 80%”，我们会说：“这完全没问题。”我们只会转移我们的工作负载。我们会确保数据绝不会丢失，但我们可以降低计算速率并使用更少的能量。服务质量会稍微下降一点。对于关键工作负载，我马上把它转移到别的地方，这样我就不会遇到这个问题，所以，你知道，无论哪个数据中心仍然拥有 100% 的在线率，所以……

**Lex Fridman** [00:51:44](https://www.youtube.com/watch?v=vif8NQcjVf0&t=3104s)：How difficult of an engineering problem is that, that smart, dynamic allocation of power in a data center?

> **译**：Lex Fridman：在数据中心中进行这种智能、动态的电力分配，是一个多么困难的工程问题？

**Jensen Huang** [00:51:49](https://www.youtube.com/watch?v=vif8NQcjVf0&t=3109s)：As soon as you could specify, you could engineer it. Beautifully put. So long as it obeys the laws of physics on first principles, I think we’re good.

> **译**：Jensen Huang：一旦你能明确指定它，你就能把它设计出来。说得太好了。只要它遵循第一性原理的物理定律，我认为我们就没问题。

**Lex Fridman** [00:51:58](https://www.youtube.com/watch?v=vif8NQcjVf0&t=3118s)：What was the third thing you were mentioning?

> **译**：Lex Fridman：你刚才提到的第三件事是什么？

**Jensen Huang** [00:52:00](https://www.youtube.com/watch?v=vif8NQcjVf0&t=3120s)：So the second thing is the, the data centers. And the third thing is we need the utilities to also recognize that this is an opportunity- … and instead of saying, “Look, it’s gonna take me five years to increase my grid capability,” if you have, if you’re willing to take power of this level of guarantee, I can make them available for you next month and at this price. And so if utilities also offered more segments of power delivery promises, then I think everybody will figure out what to do with it. Yeah, but there’s just way too much waste in the grid right now. We should go after it.

> **译**：Jensen Huang：所以第二件事是数据中心。第三件事是我们需要公用事业公司也认识到这是一个机会——而不是说：“听着，我要花五年时间才能提高我的电网能力”，如果你有、如果你愿意接受这种担保级别的电力，我下个月就能为你提供，而且是这个价格。因此，如果公用事业公司也提供更多分段的电力输送承诺，那么我认为每个人都会知道该怎么处理它。是的，不过现在电网里的浪费实在是太多了。我们应该去解决它。

## Elon and Colossus

**Lex Fridman** [00:52:44](https://www.youtube.com/watch?v=vif8NQcjVf0&t=3164s)：You’ve highly lauded Elon and xAI’s accomplishment in Memphis, in building Colossus supercomputer, probably in record time in just four months. It’s now at 200,000 GPUs and growing very quickly. Is there something that you could speak to the understanding about his approach that’s instructive to, broadly to all the data center creators that enabled that kind of accomplishment? His approach to engineering, his approach to the whole management of construction, everything?

> **译**：Lex Fridman：你高度赞扬了 Elon 和 xAI 在孟菲斯建造 Colossus 超算所取得的成就，可能创下了仅四个月的创纪录时间。它现在已经达到了 20,0000 个 GPU 并且正在快速增长。对于他的方法中具有指导意义、能够启发广大所有数据中心建设者实现这种成就的理解，你有什么可以分享的吗？他对工程的方法、对整个建设管理的方方面面？

**Jensen Huang** [00:53:15](https://www.youtube.com/watch?v=vif8NQcjVf0&t=3195s)：First of all, Elon is deep in so many different topics. Yet he’s also a really good systems thinker. And so he’s able to think through multiple disciplines, and he obviously pushes things, questions everything, where they’re, number one, is it necessary? Number two, does it have to be done this way? And then number three, you know, does it have to take this long? And so he has the ability to question everything to the point where everything is down to its minimal amount that’s necessary, you can’t take anything else out. And yet the necessary capabilities of the product remains, you know? And so he is as minimalist as you could possibly imagine, and he does it at a system scale. I think… I also love the fact that he is represented. He is present at the point of action.

> **译**：Jensen Huang：首先，Elon 对如此多的不同主题都有很深的钻研。同时他也是一个非常优秀的系统思考者。因此，他能够贯通多个学科进行思考，他显然会推动事情发展、对一切提出质疑：第一，这是必要的吗？第二，非得这么做吗？然后第三，你知道，这非得花这么长时间吗？所以他有能力对一切进行质问，直到所有东西都被精简到绝对必要的最小量，你再也拿不掉任何东西。然而产品的必要功能依然保留着，你知道吗？所以他是你能想象到的最极致的极简主义者，而且他是在系统规模上做到这一点的。我认为……我也很喜欢他的一点是，他有代表性。他亲临行动现场。

[00:54:25](https://www.youtube.com/watch?v=vif8NQcjVf0&t=3265s) You know, he’ll just go there. If there’s a problem, he’ll just go there and then, “Show me the problem.” You know, when you do all of this in combination, you overcome a lot of previous, “This is just the way we do it.” “You know, I’m waiting for them.” You know, I mean, it’s just, everybody has a lot of excuses. And so, and then the last thing is when you act personally with so much urgency, it causes everybody else to act with urgency, you know? And every supplier has a lot of customers going on. Every supplier has a lot of projects going on, and he makes it his business that he’s the top priority of everybody else’s projects. And so he does that by demonstrating it.

> **译**：你知道的，他就会直接去那里。如果出了问题，他就会直接去那里然后说：“把问题指给我看。”你知道，当你把这一切结合起来时，你就会克服许多过去的“我们一直都是这么做的”、“你知道的，我在等他们”之类的观念。你知道，我的意思是，每个人都有很多借口。所以，最后一点是，当你以如此高的紧迫感亲自行动时，它会促使其他人也以紧迫感行动，你知道的？而且每个供应商都有很多客户要应付。每个供应商都有很多项目在进行，而他把这当成自己的事，让自己成为其他人所有项目中的最高优先级。所以他是通过实际示范来做到这一点的。

**Lex Fridman** [00:55:09](https://www.youtube.com/watch?v=vif8NQcjVf0&t=3309s)：Yeah, I’ve been in a bunch of those meetings. It’s just, it’s fun to watch, ’cause really, not enough people ask the question like, “Okay, so can this be done a lot faster, and how? Why does it have to take this long?”

> **译**：Lex Fridman：是的，我参加过好几次这样的会议。看着非常有意思，因为说实话，没有多少人会去问这样的问题：“好吧，那这能不能快得多，怎么快？为什么非得花这么长时间？”

**Jensen Huang** [00:55:21](https://www.youtube.com/watch?v=vif8NQcjVf0&t=3321s)：Yeah, right.

> **译**：Jensen Huang：是的，没错。

**Lex Fridman** [00:55:22](https://www.youtube.com/watch?v=vif8NQcjVf0&t=3322s)：And then in the… That becomes an engineering question often. And yes, I think when you get the ground truth of actually… I remember… One of the times I was hanging out with him, he literally is going through the entire process of how to plug in cables into a rack. He’s working with an engineer on the ground that’s doing that task, and he’s just trying to understand what does that process look like so it can be less error-prone. And just building up that intuition from every single task involved in putting together a data center-

> **译**：Lex Fridman：然后在这个……这通常会变成一个工程问题。是的，我认为当你掌握了实际的地基真相（Ground truth）时……我记得……有一次我和他一起闲逛时，他 literalmente（字面意思上）正在经历将电缆插入机架的整个过程。他正在与现场执行该任务的工程师一起工作，他只是想了解这个过程是什么样子的，以便它可以减少出错。并且通过从组装数据中心所涉及的每一个任务中建立起这种直觉——

[00:55:52](https://www.youtube.com/watch?v=vif8NQcjVf0&t=3352s) … you start to immediately get a sense at the detailed scale and at the broad systems scale of where the inefficiencies are, and so you can make it more and more and more efficient. Plus you have the big hammer of being able to say, “Let’s do it totally different-“

> **译**：……你就会立即在详细规模和广泛系统规模上感受到低效在哪里，这样你就能让它变得越来越高效。再加上你拥有能够说“让我们彻底换一种方式做——”的超级大锤

**Jensen Huang** [00:56:08](https://www.youtube.com/watch?v=vif8NQcjVf0&t=3368s)：Yeah. That’s right.

> **译**：Jensen Huang：对。没错。

**Lex Fridman** [00:56:09](https://www.youtube.com/watch?v=vif8NQcjVf0&t=3369s)：“… and remove all possible blockers.”

> **译**：Lex Fridman：-“……并消除所有可能的阻碍。”

**Jensen Huang** [00:56:10](https://www.youtube.com/watch?v=vif8NQcjVf0&t=3370s)：That’s right.

> **译**：Jensen Huang：没错。

## Jensen’s approach to engineering and leadership

**Lex Fridman** [00:56:11](https://www.youtube.com/watch?v=vif8NQcjVf0&t=3371s)：Is there parallels in the NVIDIA Extreme Systems co-design approach that you see in the way Elon approaches systems engineering?

> **译**：Lex Fridman：你在英伟达的极限系统协同设计（co-design）方法中，是否看到了埃隆（Elon）处理系统工程时采用的类似并行之处？

**Jensen Huang** [00:56:18](https://www.youtube.com/watch?v=vif8NQcjVf0&t=3378s)：Well, first of all, co-design is an ultimate systems engineering problem. And so we approach the work that we do from that first principle. The other thing that we do and this is a philosophy that, a thought, a state of mind, I guess, a method that I started 30 years ago, and it’s called the speed of light. The speed of light is not just about the speed. The speed of light is my shorthand for what’s the limit of what physics can do. And so every single thing that we do is compared against the speed of light. Memory speed, math speed, power, cost, time, effort, number of people, manufacturing cycle time.

> **译**：黄仁勋：嗯，首先，协同设计本身就是一个终极的系统工程问题。因此，我们从第一性原理出发来处理我们所做的工作。我们做的另一件事——这是一种哲学、一种思想、一种心态，我想，也是我 30 年前开始的一种方法——叫做“光速”（the speed of light）。“光速”不仅仅关乎速度，“光速”是我对物理学极限的代称。因此，我们做的每一件事都会拿来与光速进行对比：内存速度、数学计算速度、功耗、成本、时间、精力、人员数量、制造周期。

[00:57:09](https://www.youtube.com/watch?v=vif8NQcjVf0&t=3429s) And when you think about latency versus throughput when you think about cost versus throughput, cost versus capacity, all of these things you test against the speed of light to achieve all of these different constraints separately. And then when you consider it together, you know you have to make compromises because a system that achieves extremely low latency versus a cheap, a system that achieves very high throughput are architected fundamentally differently. But you want to know what’s the speed of light of a system that achieves high throughput, what’s the speed of light of a system that achieves low latency? And then when you think about the total system, you can make trade-offs. And so I force everybody to think about what’s the first principles, the limits-

> **译**：当你思考延迟与吞吐量时，当你思考成本与吞吐量、成本与容量时，你会针对所有这些不同的约束条件分别对照光速进行测试。然后，当你把它们综合起来考虑时，你知道自己必须做出妥协，因为一个追求极低延迟的系统和一个追求极高吞吐量的系统，其架构有着根本的不同。但你想知道实现高吞吐量的系统其光速极限是多少，实现低延迟的系统其光速极限是多少；然后，在权衡整个系统时，你就可以做出取舍。因此，在我做任何事之前，我都强迫每个人去思考什么是第一性原理、什么是极限——

[00:58:01](https://www.youtube.com/watch?v=vif8NQcjVf0&t=3481s) … the physical limits for everything before we do anything. And we test everything against that. And so that’s a good frame of mind. I don’t love the other methods, which is continuous improvement. The problem with continuous improvement, it… First of all, you should engineer something from first principles at the speed, you know, with speed of light thinking. Limit it only by physical limits, and physics limits. And after that, of course you would improve it over time. But I don’t like going into a problem and somebody says, “Hey, you know, it takes 74 days to do this today-” “… Right now. And we can do it for you in 72 days.” You know, I’d rather strip it all back to zero-

> **译**：……凡事的物理极限。我们对所有事情都以此进行检验。所以，这是一种很好的心态。我不喜欢那种持续改进（continuous improvement）的方法。持续改进的问题在于……首先，你应该以光速思维、从第一性原理出发来设计某样东西，只受物理极限和科学定律的约束。在那之后，你当然可以随着时间推移去改进它. 但我不喜欢遇到一个问题时，有人说：“嘿，你知道的，现在做这件事需要 74 天——” “——就在当下。我们可以为你缩短到 72 天。”你知道的，我宁愿把一切归零重来——

[00:58:52](https://www.youtube.com/watch?v=vif8NQcjVf0&t=3532s) … and say, “First of all, explain to me why 74 days in the first place. And l- let’s note, let’s think about what’s possible today. And if I were to- to build it completely from scratch, you know, how long would it take?” Oftentimes, you’d be surprised. It might come to six days. Now, the rest of the six days, the 74, could be very well-reasoned and compromises, and, you know, cost reductions, and all kinds of different things. But at least you know what they are. And then now that you know that six days is possible, then the conversation from 74 to six, surprisingly much more effective.

> **译**：……然后说：“首先，请向我解释一下为什么一开始需要 74 天。然后，让我们想想今天什么是可能的。如果我要完全从头开始建造它，你知道，这需要多长时间？”通常你会感到惊讶，它可能只要 6 天。现在，剩下的那几天，从 6 天到 74 天的差距，可能包含了非常合理的权衡、成本削减以及各种不同的因素。但至少你清楚它们是什么。既然你现在知道了 6 天是可能的，那么从 74 天缩减到 6 天的沟通就会惊人地有效得多。

**Lex Fridman** [00:59:30](https://www.youtube.com/watch?v=vif8NQcjVf0&t=3570s)：In such incredibly complex systems that you’re working with, is simplicity sometimes a good heuristic to reach for? I mean, if I can just… I mean, the pod, the Vera Rubin pod that you announced is just incredible. We’re talking about seven chips, seven chip types, five purpose-built rack types, 40 racks, 1.2 quadrillion transistors, nearly 20,000 NVIDIA dies, over 1,100 Rubin GPUs, 60 exaflops, 10 petabytes per second of scale bandwidth. That’s all just one…

> **译**：Lex Fridman：在你所从事的如此极其复杂的系统中，简单性有时是达成目标的良好启发式方法吗？我的意思是，如果我能……我的意思是，你发布的 Vera Rubin pod 简直太不可思议了。我们谈论的是 7 个芯片、7 种芯片类型、5 种专用机架类型、40 个机架、1.2 千万亿（1.2 quadrillion）个晶体管、近 20,000 个英伟达裸片（dies）、超过 1,100 个 Rubin GPU、60 exaflops 的算力、每秒 10 PB 的规模带宽。这全都只是一个……

**Jensen Huang** [01:00:03](https://www.youtube.com/watch?v=vif8NQcjVf0&t=3603s)：That’s just one pod.

> **译**：黄仁勋：那只是一个 pod。

**Lex Fridman** [01:00:04](https://www.youtube.com/watch?v=vif8NQcjVf0&t=3604s)：That’s just one pod .

> **译**：Lex Fridman：那只是一个 pod。

**Jensen Huang** [01:00:06](https://www.youtube.com/watch?v=vif8NQcjVf0&t=3606s)：Yeah, that’s just one pod.

> **译**：黄仁勋：对，那只是一个 pod。

**Lex Fridman** [01:00:07](https://www.youtube.com/watch?v=vif8NQcjVf0&t=3607s)：I mean, in- … so you have the… And then even the NVL72 rack alone is 1.3 million components, 1300 chips, 4,000 pods crammed into a single 19-inch wide rack.

> **译**：Lex Fridman：我的意思是，在……所以你有……而且甚至仅 NVL72 机架本身就包含 130 万个组件、1,300 个芯片，相当于把 4,000 个 pod 塞进了一个 19 英寸宽的单个机架中。

**Jensen Huang** [01:00:19](https://www.youtube.com/watch?v=vif8NQcjVf0&t=3619s)：And Lex, we’re probably gonna have to crank out about 200 of these pods a week, just to put it in perspective.

> **译**：黄仁勋：而且 Lex，为了让你有个直观的概念，我们大概每周得生产大约 200 个这样的 pod。

**Lex Fridman** [01:00:25](https://www.youtube.com/watch?v=vif8NQcjVf0&t=3625s)：The amount of different components, I suppose simplicity is impossible, but is that a metric that you kind of reach for in trying to design things?

> **译**：Lex Fridman：面对如此大量的不同组件，我想简单性或许是不可能的，但这仍然是你在试图设计事物时会去追求的一个指标吗？

**Jensen Huang** [01:00:35](https://www.youtube.com/watch?v=vif8NQcjVf0&t=3635s)：You know, the phrase that I use most often is, we need things to be as complex as necessary, but as simple as possible. And so the question is, is all that complexity there necessary? And we ought to test for that. And we got to challenge that. And then after that, everything else above it, you know, is gratuitous.

> **译**：黄仁勋：你知道，我最常说的一句话是：我们需要让事物“按需保持复杂，但能简则简”（as complex as necessary, but as simple as possible）。所以问题在于，所有这些复杂性都是必需的吗？我们应该对此进行检验，我们也必须挑战这一点。在那之后，高于这一标准的一切，你知道的，都是多余的。

**Lex Fridman** [01:00:56](https://www.youtube.com/watch?v=vif8NQcjVf0&t=3656s)：But it’s still almost incredible. Semiconductor industry broadly, but what NVIDIA is doing is some of the greatest engineering in history. So these systems are just truly, truly marvels of engineering.

> **译**：Lex Fridman：但它仍然几乎令人难以置信。整个半导体行业，尤其是英伟达所做的事情，可以说是历史上最伟大的工程成就之一。因此，这些系统真的是名副其实的工程奇迹。

**Jensen Huang** [01:01:10](https://www.youtube.com/watch?v=vif8NQcjVf0&t=3670s)：It is the most complex computer the world has ever made.

> **译**：黄仁勋：这是有史以来世界上制造的最复杂的计算机。

**Lex Fridman** [01:01:13](https://www.youtube.com/watch?v=vif8NQcjVf0&t=3673s)：Yeah, the engineering teams, I mean- … I don’t, it’s not a competition, but I don’t know. If it was like an Olympics of engineering teams, I mean, TSMC does incredible engineering. Like I said, ASML at every scale, but NVIDIA is gonna give them a run for their money. Just incredible, incredible teams.

> **译**：Lex Fridman：是的，这些工程团队，我的意思是——我不是在搞竞赛，但我不知道，如果这是一场工程团队的奥运会的话，我的意思是，台积电（TSMC）完成了不可思议的工程，正如我所说，ASML 在各个尺度上也是如此，但英伟达绝对会让他们感受到激烈的竞争。真是不可思议、不可思议的团队。

**Jensen Huang** [01:01:28](https://www.youtube.com/watch?v=vif8NQcjVf0&t=3688s)：Well, it’s gold medalists in every single, in every single sport, all assembled right here.

> **译**：黄仁勋：嗯，可以说是每个领域、每个项目的金牌得主，全部都在这里汇聚一堂。

## China

**Lex Fridman** [01:01:33](https://www.youtube.com/watch?v=vif8NQcjVf0&t=3693s)：And have to work together. And report directly to you. This is wonderful. You recently traveled to China. So it’s interesting to ask you, China’s been incredibly successful in building up its technology sector. What do you understand about how China’s able to, over the past 10 years, build so many incredible world-class companies, world-class engineering teams, and just this technology ecosystem- … that produces so many incredible products?

> **译**：Lex Fridman：并且必须协同工作。而且直接向你汇报。这太棒了。你最近去了中国。所以问你这个问题很有意思，中国在建设其科技产业方面取得了难以置信的成功。对于中国如何在过去 10 年里建立起这么多不可思议的世界级公司、世界级工程团队，以及孕育了如此多不可思议产品的这样一个科技生态系统，你是怎么理解的？

**Jensen Huang** [01:02:05](https://www.youtube.com/watch?v=vif8NQcjVf0&t=3725s)：A whole bunch of reasons for… Well, first of all, let’s start, let’s start with some facts. 50% of the world’s AI researchers are Chinese, plus or minus, and they’re mostly in China still. We have many of them here, but there’s amazing researchers still in China. They—their tech industry showed up at precisely the right time. At the time of the mobile cloud era, their way of contributing was software, and so this is a country’s incredible science and math really well-educated kids. Their tech industry was created during the era of software. They’re very comfortable with modern software. China is not one giant economic country. It’s got many provinces and cities with mayors all competing with each other.

> **译**：黄仁勋：原因有很多……嗯，首先，让我们从一些事实开始。世界上 50% 的 AI 研究人员都是中国人，上下浮动一点，而且他们大多依然在中国。我们这里有很多这样的人，但中国仍然有令人惊叹的研究人员。他们的科技产业恰好在最正确的时间出现。在移动互联网和云计算时代，他们贡献力量的方式是软件，因此这是一个拥有极其优秀的科学和数学教育、孩子们受过良好教育的国家。他们的科技产业是在软件时代创建的。他们对现代软件非常熟悉。中国并不是一个单一的庞大经济体，它拥有许多省份和城市，市长们彼此展开激烈竞争。

[01:03:01](https://www.youtube.com/watch?v=vif8NQcjVf0&t=3781s) That’s the reason why there’s so many EV companies. That’s the reason why there’s so many AI companies. That’s the reason why there’s so many—every company you could imagine, they all create some of them. And, and as a result, they have insane competition internally. And, you know, what remains is an incredible company. They also have a social culture where, where it’s family first, friends second, and company third. And so the amount of conversation that goes back and forth between… They’re essentially open source all the time.

> **译**：这就是为什么有那么多电动汽车（EV）公司的原因。这也是为什么有那么多 AI 公司、有那么多——你能想象到的每一类公司，他们都会涌现出一批。因此，他们在内部拥有极其疯狂的竞争。而且，你知道，留存下来的都是极其卓越的公司。他们还拥有这样一种社会文化：家庭第一，朋友第二，公司第三。因此，他们之间的交流来来往往……他们本质上时刻都在进行开源。

[01:03:47](https://www.youtube.com/watch?v=vif8NQcjVf0&t=3827s) So the fact that they contribute more to open source is so sensible because they’re probably, “What are we protecting?” You know, my engineers, their brothers are in that company, their friends are in that company, and they’re all schoolmates. You know, the schoolmate concept. There’s a, you know, one schoolmate, you’re brother for life. And and so they, they, they share knowledge very, very quickly. And so there’s no sense keeping technology hidden. You might as well put it on open source. And so the open source community then amplifies, accelerates the, the innovation process. So you get this rapid, incredible great talent, rapid innovation because of open source and just, you know, the nature of friends, and, and insane competition.

> **译**：所以，他们对开源做出更多贡献这一事实是如此合情合理，因为他们大概会想：“我们在保护什么呢？”你知道的，我的工程师，他们的兄弟在那家公司，他们的朋友在那家公司，而且大家都是校友。你知道，校友的概念。你知道，只要做过校友，就是一辈子的兄弟。因此，他们非常非常快地共享知识。所以根本没有必要把技术藏着掖着。你大可以把它放在开源上。因此，开源社区反过来又放大了、加速了创新过程。所以你会获得这种极快速、极其卓越的人才，以及由于开源、朋友关系的天性以及疯狂的竞争而带来的飞速创新。

[01:04:35](https://www.youtube.com/watch?v=vif8NQcjVf0&t=3875s) Among the company, what emerges is incredible stuff. And so this is the fastest innovating country in the world today, and this is something that has everything that, everything that I’ve just said is fundamental to just how the kids were grown, the fact that they have excellent education, the fact that they, parents want them to do well in school, the fact that they, their culture is that way. These are, you know, these are just the thing about their country, and they showed up at precisely the time when technology is going through that exponential.

> **译**：在公司内部，浮现出来的都是些了不起的东西。所以这是当今世界上创新最快的国家，而这一切，我刚才所说的所有这些，对于孩子们的成长方式、他们拥有极佳的教育、父母希望他们在学校表现优异、以及他们的文化导向，都是至关重要的。你知道的，这些都是关于他们国家的特质，而且他们恰好在技术经历指数级发展的时刻登场。

**Lex Fridman** [01:05:09](https://www.youtube.com/watch?v=vif8NQcjVf0&t=3909s)：Plus culturally, it’s pretty cool to be an engineer. It connects to all the components that you’re mentioning…

> **译**：Lex Fridman：再加上从文化上讲，当一名工程师挺酷的。这与你提到的所有组成部分都有所联系……

**Jensen Huang** [01:05:16](https://www.youtube.com/watch?v=vif8NQcjVf0&t=3916s)：It’s a builder nation.

> **译**：Jensen Huang：这是一个建设者国度。

**Lex Fridman** [01:05:18](https://www.youtube.com/watch?v=vif8NQcjVf0&t=3918s)：It’s a builder nation.

> **译**：Lex Fridman：这是一个建设者国度。

**Jensen Huang** [01:05:19](https://www.youtube.com/watch?v=vif8NQcjVf0&t=3919s)：Yeah, it’s a builder nation. Our country’s leaders, incredible, but they’re mostly lawyers. Their country’s leaders—and because we’re, they’re trying to keep us safe, rule of law governing—their country was built out of poverty. And so most of their leaders are incredible engineers. Some of the brightest minds.

> **译**：Jensen Huang：是的，这是一个建设者国度。我们国家的领导人非常了不起，但他们大多是律师。而他们的国家领导人——因为我们在、他们在努力保障我们的安全、遵循法治治理——他们的国家是从贫穷中建立起来的。因此，他们的多数领导人都是了不起的工程师。其中有些是最聪明的头脑。

**Lex Fridman** [01:05:43](https://www.youtube.com/watch?v=vif8NQcjVf0&t=3943s)：To take a small tangent, because you mentioned open source, I have to go to Perplexity here, who you have been a fan of a long time.

> **译**：Lex Fridman：说个题外话，既然你提到了开源，我不得不提到 Perplexity，你一直是他们的长期粉丝。

**Jensen Huang** [01:05:51](https://www.youtube.com/watch?v=vif8NQcjVf0&t=3951s)：Love it, yeah.

> **译**：Jensen Huang：非常喜欢，是的。

**Lex Fridman** [01:05:52](https://www.youtube.com/watch?v=vif8NQcjVf0&t=3952s)：And thank you for releasing open source Nemotron 3 Super, which you can also use inside Perplexity to look stuff up. Now, which is 120 billion parameter open weight MoE model. What’s your vision with open source? So you mentioned China with, with DeepSeek and MiniMax, with all these companies really pushing forward the open source AI movement, and NVIDIA is really leading the way in close to state-of-the-art open source LLMs. What’s your vision there?

> **译**：Lex Fridman：并且感谢你们发布了开源的 Nemotron 3 Super，它也可以在 Perplexity 内部用于检索信息。现在，这是一个拥有 1200 亿参数的开源权重 MoE 模型。你对开源有什么愿景？所以你提到了中国有 DeepSeek 和 MiniMax，所有这些公司都在真正推动开源 AI 运动，而 NVIDIA 确实在接近最先进的开源 LLM 方面引领潮流。你对这方面的愿景是什么？

**Jensen Huang** [01:06:28](https://www.youtube.com/watch?v=vif8NQcjVf0&t=3988s)：First, if we’re gonna be a great AI computing company, we have to understand how AI models are evolving.

> **译**：Jensen Huang：首先，如果我们想成为一家伟大的 AI 计算公司，我们必须理解 AI 模型是如何演进的。

[01:06:36](https://www.youtube.com/watch?v=vif8NQcjVf0&t=3996s) One of the things that I love about Nemotron 3 is it’s not just a pure transformer model, it’s transformer and SSMs. And we were early in developing the, the conditional GANs, which, that progressive GANs, which led step-by-step to diffusion. And so the fact that we’re doing basic research in model architecture and in different domains gives us visibility into, you know, what kind of computing systems would do a good job for future models. And so it is part of our extreme co-design strategy. Second, I think we rightfully recognize that on the one hand, we want world-class models as products, and they should be proprietary. On the other hand, we also want AI to diffuse into every industry and every country, every researcher, every student.

> **译**：One of the things that I love about Nemotron 3 is it’s not just a pure transformer model, it’s transformer and SSMs. And we were early in developing the, the conditional GANs, which, that progressive GANs, which led step-by-step to diffusion. And so the fact that we’re doing basic research in model architecture and in different domains gives us visibility into, you know, what kind of computing systems would do a good job for future models. And so it is part of our extreme co-design strategy. Second, I think we rightfully recognize that on the one hand, we want world-class models as products, and they should be proprietary. On the other hand, we also want AI to diffuse into every industry and every country, every researcher, every student.

[01:07:37](https://www.youtube.com/watch?v=vif8NQcjVf0&t=4057s) And if everything is proprietary, it’s hard to do research and it’s hard to innovate on top of, around, with. And so… Open source is fundamentally necessary for many industries to join the AI revolution. NVIDIA has the scale and we have the motives—not only skills, scale, and motivation—to build and continue to build these AI models for as long as we shall live. And so therefore, we ought to do that. We can open up, we can activate every industry, every researcher, you know, every country to be able to join the AI revolution. There’s the third reason, which is from that, to recognizing that AI is not just language. These AIs will likely use tools and models and sub-agents that were trained on other modalities of information.

> **译**：And if everything is proprietary, it’s hard to do research and it’s hard to innovate on top of, around, with. And so… Open source is fundamentally necessary for many industries to join the AI revolution. NVIDIA has the scale and we have the motives—not only skills, scale, and motivation—to build and continue to build these AI models for as long as we shall live. And so therefore, we ought to do that. We can open up, we can activate every industry, every researcher, you know, every country to be able to join the AI revolution. There’s the third reason, which is from that, to recognizing that AI is not just language. These AIs will likely use tools and models and sub-agents that were trained on other modalities of information.

[01:08:39](https://www.youtube.com/watch?v=vif8NQcjVf0&t=4119s) Maybe it’s biology or chemistry or you know, laws of physics, or you know, fluids and thermodynamics, and not all of it is in language structure. And so somebody has to go make sure that weather prediction, biology, AI, AI for biology, physical AI, all of that stuff stays, can be pushed to the limits and pushed to the frontier. We don’t build cars, but we wanna make sure every car company has access to great models. We don’t discover drugs, but I wanna make sure that Lilly has the world’s best biology AI systems, so that they can go use it for discovering drugs. And so these three fundamental reasons, both in recognizing that AI is not just language, that AI is really broad, that we wanna engage everybody into the world of AI, and then also co-design of AI.

> **译**：Maybe it’s biology or chemistry or you know, laws of physics, or you know, fluids and thermodynamics, and not all of it is in language structure. And so somebody has to go make sure that weather prediction, biology, AI, AI for biology, physical AI, all of that stuff stays, can be pushed to the limits and pushed to the frontier. We don’t build cars, but we wanna make sure every car company has access to great models. We don’t discover drugs, but I wanna make sure that Lilly has the world’s best biology AI systems, so that they can go use it for discovering drugs. And so these three fundamental reasons, both in recognizing that AI is not just language, that AI is really broad, that we wanna engage everybody into the world of AI, and then also co-design of AI.

**Lex Fridman** [01:09:32](https://www.youtube.com/watch?v=vif8NQcjVf0&t=4172s)：Well, I have to say, once again, thank you for open sourcing, really truly open sourcing Nemotron 3 and …

> **译**：Lex Fridman：嗯，我必须再次说，谢谢你们将 Nemotron 3 开源，真正意义上的开源，以及……

**Jensen Huang** [01:09:39](https://www.youtube.com/watch?v=vif8NQcjVf0&t=4179s)：Yeah, I appreciate you were saying that. We open sourced the models, we open sourced the weights, we open sourced the data, we open sourced how we created it. Yeah, it’s pretty amazing.

> **译**：Jensen Huang：是的，我很感激你这么说。我们开源了模型，我们开源了权重，我们开源了数据，我们开源了我们是如何创建它的。是的，这相当了不起。

## TSMC and Taiwan

**Lex Fridman** [01:09:48](https://www.youtube.com/watch?v=vif8NQcjVf0&t=4188s)：It’s really incredible. You’re originally from Taiwan and have a close relationship with TSMC. So I have to ask TSMC I think also is a legendary company in terms of the engineering teams, in terms of the incredible engineering work that they do. What do you understand about TSMC culture and their approach that explains how they’re able to achieve this singular unmatched success in everything they’re doing with semiconductors?

> **译**：Lex Fridman：这真的很不可思议。你原本来自台湾，与台积电有着紧密的联系。所以我不得不问，就工程团队而言，就他们所做的不可思议的工程工作而言，台积电我认为也是一家传奇公司。对于台积电的文化及其方法，你有什么理解，能够解释他们如何在半导体领域的一切行动中取得这种无与伦比的非凡成功？

**Jensen Huang** [01:10:19](https://www.youtube.com/watch?v=vif8NQcjVf0&t=4219s)：You know, first of all, the deepest misunderstanding about TSMC is that their technology is all they have. That somehow they have a really great transistor, and if somebody shows up another transistor, game over. It’s the technology and, of course, you know, I don’t mean just the transistor, the metallization systems, the packaging, the 3D packaging, the silicon photonics, the, you know, all of the technology that they have. That technology is really what makes the company special. Their technology makes the company special.

> **译**：Jensen Huang：你知道，首先，关于台积电最深的误解是认为他们拥有的全部就是技术。仿佛他们拥有一个非常厉害的晶体管，如果别人拿出了另一个晶体管，游戏就结束了。这是技术，当然，我说的不只是晶体管，还有金属化系统、封装、3D 封装、硅光子学，你知道，他们拥有的所有技术。正是这种技术让这家公司变得特别。他们的技术让这家公司与众特异。

[01:10:59](https://www.youtube.com/watch?v=vif8NQcjVf0&t=4259s) But their ability to orchestrate the demands, the dynamic demands of hundreds of companies in the world as they’re moving up, shifting out, you know, increasing, decreasing, pushing out, pulling in, changing from customer to customer, wafer starting, wafer stopping, emergency wafer starts, you know, all of this dynamics of the world’s complexity as the world is shape-shifting all the time, and somehow they’re running a factory with high throughput, high yields, really great costs, excellent customer service. They take their promises seriously.

> **译**：But their ability to orchestrate the demands, the dynamic demands of hundreds of companies in the world as they’re moving up, shifting out, you know, increasing, decreasing, pushing out, pulling in, changing from customer to customer, wafer starting, wafer stopping, emergency wafer starts, you know, all of this dynamics of the world’s complexity as the world is shape-shifting all the time, and somehow they’re running a factory with high throughput, high yields, really great costs, excellent customer service. They take their promises seriously.

[01:11:49](https://www.youtube.com/watch?v=vif8NQcjVf0&t=4309s) They, when your wafer—because they know that they’re helping you run your company—when the wafers were promised to show up, the wafers show up, you know, so that you could run your company appropriately. And so their system, their manufacturing system is completely miraculous, I would say. Then the second thing is their culture. This culture is simultaneously technology focused on one hand, advancing technology; simultaneously customer service oriented on the other hand. A lot of companies are very customer service oriented, but they’re not very technology excellent. They’re not at the bleeding edge of technology.

> **译**：They, when your wafer—because they know that they’re helping you run your company—when the wafers were promised to show up, the wafers show up, you know, so that you could run your company appropriately. And so their system, their manufacturing system is completely miraculous, I would say. Then the second thing is their culture. This culture is simultaneously technology focused on one hand, advancing technology; simultaneously customer service oriented on the other hand. A lot of companies are very customer service oriented, but they’re not very technology excellent. They’re not at the bleeding edge of technology.

[01:12:27](https://www.youtube.com/watch?v=vif8NQcjVf0&t=4347s) There are a lot of companies who are tech, at the bleeding edge of technology, but they’re not the best customer service oriented company. And so it just depends on somehow they’ve, they’ve balanced these two and they’re world-class at both. And then probably the third thing is the technology that I most value in them that they created this, you know, this, this intangible called trust. I trust them to put my company on top of them. That’s a very big deal.

> **译**：There are a lot of companies who are tech, at the bleeding edge of technology, but they’re not the best customer service oriented company. And so it just depends on somehow they’ve, they’ve balanced these two and they’re world-class at both. And then probably the third thing is the technology that I most value in them that they created this, you know, this, this intangible called trust. I trust them to put my company on top of them. That’s a very big deal.

**Lex Fridman** [01:12:55](https://www.youtube.com/watch?v=vif8NQcjVf0&t=4375s)：When they trust, I mean, there’s a really close relationship there that you’ve established, and that trust is established based on many years of performance, but there’s human relationships involved there as well.

> **译**：Lex Fridman：当他们信任时，我是说，你们之间建立了一种非常紧密的联系，这种信任是基于多年的业绩表现建立起来的，但其中也包含着人际关系。

**Jensen Huang** [01:13:05](https://www.youtube.com/watch?v=vif8NQcjVf0&t=4385s)：Three decades, I don’t know how many tens, hundreds of billions of dollars of business we’ve done through them, and we don’t have a contract. That’s pretty great.

> **译**：Jensen Huang：三十年了，我不知道我们通过他们做成了多少百亿、千亿美元的生意，而且我们没有合同。这挺了不起的。

**Lex Fridman** [01:13:15](https://www.youtube.com/watch?v=vif8NQcjVf0&t=4395s)：Amazing. Okay, there’s this story … … That in 2013, the founders of TSMC, Morris Chang offered you the chance to become TSMC’s chief executive and you said you already had a job. Is this story true?

> **译**：Lex Fridman：太棒了。好的，有这样一个故事……据说在 2013 年，台积电的创始人张忠谋曾邀请你担任台积电的首席执行官（CEO），而你当时回答说你已经有工作了。这个故事是真的吗？

**Jensen Huang** [01:13:30](https://www.youtube.com/watch?v=vif8NQcjVf0&t=4410s)：Story is true. I didn’t, I didn’t dismiss it. But I was deeply honored and, and of course, I knew then as I know now, TSMC is one of the most consequential companies in history. And Morris is one of the highest regarded executives and business and personal friend that I’ve had in my life. And, for him to ask, I was humbled and really honored. But the work that I’m doing here is really important, and I’ve seen, you know, in my mind’s eye, what NVIDIA was going to be and what the impact that we could have. And it was really important work. And it’s my responsibility, you know, my sole responsibility to make this happen. And so I declined it, not because it wasn’t an incredible offer. It’s an unbelievable offer, but I simply couldn’t take it.

> **译**：Jensen Huang：故事是真的。我没有，我并没有直接拒绝。但我感到无比荣幸，而且当然，我当时和现在一样清楚，台积电是历史上最具影响力的公司之一。张忠谋也是我一生中所见过的备受尊崇的高管、商业领袖以及私下里的益友。他提出这样的邀请，我感到十分谦卑和荣幸。但我在这里所做的工作同样极其重要，而且我在脑海中清晰地看到了 NVIDIA 将会成为什么样的公司、我们能够产生怎样的影响力。这是一项非常重要的工作。让这一切实现是我的责任，你知道的，这是我唯一的责任。因此我婉拒了，并不是因为这不是一个不可思议的邀约——这是一个令人难以置信的邀约，但我实在无法接受。

**Lex Fridman** [01:14:38](https://www.youtube.com/watch?v=vif8NQcjVf0&t=4478s)：I think NVIDIA, both NVIDIA and TSMC are two of the greatest companies in the history of human civilization. And running either one, I’m sure, is an incredibly complicated effort and takes… You have to truly be all in. Everybody at every scale, not just at the CEO level. Everybody is really truly all in-

> **译**：Lex Fridman：我认为 NVIDIA 和台积电是人类文明史上最伟大的两家公司。管理这两家公司中的任何一家，我确信都是一项极其复杂的工程，而且需要……你必须真正地全情投入。每一个层面的每个人，不仅仅是 CEO 级别，每个人都真正地全情投入——

**Jensen Huang** [01:14:57](https://www.youtube.com/watch?v=vif8NQcjVf0&t=4497s)：Yeah. Yeah, no doubt.

> **译**：Jensen Huang：对，对，毫无疑问。

**Lex Fridman** [01:14:59](https://www.youtube.com/watch?v=vif8NQcjVf0&t=4499s)：… To, to accomplish this kind of complexity.

> **译**：Lex Fridman：……来，来应对这种复杂性。

**Jensen Huang** [01:15:00](https://www.youtube.com/watch?v=vif8NQcjVf0&t=4500s)：So now I can help both companies.

> **译**：Jensen Huang：所以现在我可以两家公司都帮衬了。

## NVIDIA’s moat

**Lex Fridman** [01:15:02](https://www.youtube.com/watch?v=vif8NQcjVf0&t=4502s)：Exactly. So NVIDIA is now the most valuable company in the world. I have to ask, what is the NVIDIA’s biggest moat, as the folks in the tech sector say? The edge you have that protects you from the competition.

> **译**：Lex Fridman：正是如此。所以 NVIDIA 现在是全球最具价值的公司。我不得不问，正如科技界人士所说的那样，NVIDIA 最大的护城河是什么？也就是保护你们免受竞争冲击的优势所在。

**Jensen Huang** [01:15:20](https://www.youtube.com/watch?v=vif8NQcjVf0&t=4520s)：Our single most important property as a company is the install base of our computing platform. Our single most important thing today is the install base of CUDA. Now, the reason why 20 years ago, of course, there was no install base. But what makes… And if somebody came up with a GUDA or TUDA, it wouldn’t make any difference at all. And the reason for that is because it’s never been just about the technology. The technology, of course, was incredible, visionary. But it’s the fact that the company was dedicated to it, stuck with it, expanded its reach. It wasn’t three people that made CUDA successful. It was 43,000 people that made CUDA successful.

> **译**：Jensen Huang：我们作为一家公司最核心、最重要的资产，就是我们计算平台的装机量（install base）。今天我们最重要的事情，就是 CUDA 的装机量。现在，为什么 20 年前——当然，当时并没有装机量。但是是什么造就了……如果有人搞出了一个什么 GUDA 或 TUDA，那将毫无区别。原因在于，这从来不仅仅关乎技术。技术当然是不可思议的、极具远见的。但关键在于这家公司对它的执着、坚持不懈以及不断拓展其影响力。让 CUDA 成功的并非只有三个人，而是 43,000 名员工。

[01:16:17](https://www.youtube.com/watch?v=vif8NQcjVf0&t=4577s) And the several million developers that believed in us that trusted that we were going to continue to make CUDA 1, 2, 3, 13, that they decided to port and dedicate their software on top of it, their mountain of software on top of it. And so the install base is the number one most important advantage. That install base, when you amplify it with the velocity of our execution at the scale that we’re talking about, no company in history had ever built systems of this complexity, period. And then to build it once a year is impossible. And that velocity combined with the install base, in the developer’s mind, you just go now, take the developer’s mind. From the developer’s perspective, if I support CUDA, tomorrow it’ll be 10 times better. I just have to wait six months on average.

> **译**：Jensen Huang：还有那几百万信任我们、相信我们会继续推出 CUDA 1、2、3、13 的开发者，他们决定将自己的软件、他们庞大的软件栈移植并倾注在上面。所以装机量是我们排名第一的最重要优势。当这种装机量与我们讨论的这一规模下的执行速度相结合时——历史上没有任何一家公司曾构建过如此复杂度的系统，句号。而且每年构建一次是不可能的。这种速度与装机量的结合，在开发者的心中……你站在开发者的角度想想。从开发者的视角来看，如果我支持 CUDA，明天它就会好上 10 倍。我平均只需等待六个月。

[01:17:16](https://www.youtube.com/watch?v=vif8NQcjVf0&t=4636s) Not only that, if I develop it on CUDA, I reach a few hundred million people, computers. I’m in every cloud, I’m in every computer company, I’m in every single industry, I’m in every single country. So if I create an open source package and I put it on CUDA first, I get these both attributes simultaneously. And not only that, I trust 100% that NVIDIA is going to keep CUDA around and maintain it and improve it and keep optimizing the libraries for as long as they shall live. You could take that to the bank, and that last part, trust. You put all that stuff together, if I were a developer today, I would target CUDA first. I would target CUDA most. And that’s the reason that I think in the final analysis is our first, that’s even our first-

> **译**：Jensen Huang：不仅如此，如果我在 CUDA 上进行开发，我就可以触达数亿人、数亿台计算机。我身处每一个云端、每一家计算机公司、每一个行业、每一个国家。因此，如果我创建一个开源软件包并首先将其放在 CUDA 上，我就可以同时获得这两个属性。不仅如此，我 100% 信任 NVIDIA 会一直保留 CUDA、维护它、改进它，并且只要他们还在运作，就会不断优化这些库。这是千真万确、值得信赖的，最后这一点就是“信任”。你把所有这些东西加在一起，如果我今天是一名开发者，我会首先以 CUDA 为目标。我会把 CUDA 作为首要目标。归根结底，这就是我们的第一大优势，甚至可以说是我们的第一大——

[01:18:16](https://www.youtube.com/watch?v=vif8NQcjVf0&t=4696s) … core advantage. Our second one is our ecosystem. The fact that we vertically integrated this incredibly complex system, but we integrate it horizontally into every single company’s computers. We’re into Google Cloud, we’re into Amazon, we’re in Azure. You know, we’re ramping up AWS like crazy right now. We’re in new companies like CoreWeave and Nscale. We’re in supercomputers at Lilly. We’re in enterprise computers. We’re at the edge in radio base stations. You know, I mean, it’s just crazy. One architecture is in all these different systems. We’re in cars, we’re in robots, we’re in satellites, we’re out in space. And so the fact that you have this one architecture and the ecosystem is so broad, it basically covers every single industry in the world.

> **译**：Jensen Huang：……核心优势。我们的第二个优势是我们的生态系统。我们将这个极其复杂的系统进行了垂直整合，同时又将其水平整合到每一家公司的计算机中。我们进入了 Google Cloud，我们进入了亚马逊（AWS），我们进入了 Azure。你知道的，我们现在正在疯狂地推进 AWS。我们还进入了 CoreWeave 和 Nscale 这样的新兴公司。我们进驻了礼来（Lilly）的超级计算机。我们进驻了企业级计算机。我们在边缘端的无线基站里。你知道，我的意思是，这太疯狂了。一种架构存在于所有这些不同的系统中。我们在汽车里、在机器人里、在卫星里、在太空中。因此，拥有这一单一架构并且生态系统如此广泛，意味着它基本上覆盖了全球的每一个行业。

**Lex Fridman** [01:19:03](https://www.youtube.com/watch?v=vif8NQcjVf0&t=4743s)：Well, how does the CUDA install base evolve into the future with AI factories as a moat? What do you… Do you think it’s possible that NVIDIA of the future is all about the AI factory?

> **译**：Lex Fridman：那么，随着 AI 工厂成为护城河，CUDA 的装机量在未来将如何演变？你认为……未来的 NVIDIA 会完全围绕 AI 工厂展开吗？

**Jensen Huang** [01:19:16](https://www.youtube.com/watch?v=vif8NQcjVf0&t=4756s)：Well, the unit of computing used to be GPU to us. Then it became a computer, then it became a cluster. Now it’s an entire AI factory. When I see a computer, when I see what NVIDIA builds, in the old days, I would, you know, I visualize the chip. And then when I announced the new product, new generation, like, “Ladies and gentlemen, we’re announcing Ampere today,” I’d pick up the chip. That was my mental model- … of what I was building. Today, I wouldn’t… Picking up the chip is kind of still adorable.

> **译**：Jensen Huang：嗯，对我们来说，计算的单位过去是 GPU。然后它变成了一台计算机，接着变成了一个集群。现在它是一个完整的 AI 工厂。当我看到一台计算机时，当我看到 NVIDIA 构建的产品时，在过去，你知道的，我脑海中浮现的是芯片。然后当我宣布新产品、新一代产品时，比如：“女士们先生们，我们今天宣布推出 Ampere，”我会拿起那块芯片。那是我对……我正在构建的东西的心智模型。今天，我不会……拿起芯片这种做法现在看来多少有点可爱了。

[01:19:47](https://www.youtube.com/watch?v=vif8NQcjVf0&t=4787s) But it’s adorable. It’s not my mental model of what I’m doing. My mental model is this giant gigawatt thing that has power generations connected to the grid. It’s got cooling systems and networking of incredible monstrosity, you know. 10,000 people are in there trying to install it, hundreds of networking engineers in there, thousands of engineers behind it trying to power it up. You know, powering up one of those factories, as you know, it’s not somebody going, “It’s on now.” It takes thousands of people to bring it up.

> **译**：Jensen Huang：不过它确实很可爱。但它已经不是我所做事情的心智模型了。我的心智模型是这个连接到电网、拥有发电设施的宏大吉瓦级庞然大物。它拥有冷却系统以及极其庞大复杂的网络，你知道的。有 1,000 人在里面试图安装它，数百名网络工程师在里面，数千名工程师在背后试图将其上电。你知道，将其中一座工厂上电，正如你所知道的那样，并不是某个人去按一下开关说：“现在通电了。”这需要数千人来共同将其启动。

**Lex Fridman** [01:20:22](https://www.youtube.com/watch?v=vif8NQcjVf0&t=4822s)：So mentally, you’re actually… When you’re thinking about a single unit of compute, you’re like literally, when you go to bed at night, you’re thinking now about a collection of racks, so pods, not individual chips.

> **译**：Lex Fridman：所以在心智上，实际上……当你在思考一个单一的计算单元时，比如你晚上上床睡觉时，你现在想的是一堆机架或 POD（集群舱），而不是单个的芯片。

**Jensen Huang** [01:20:33](https://www.youtube.com/watch?v=vif8NQcjVf0&t=4833s)：Entire infrastructure. And I’m hoping my next click is when I’m thinking about building computers, it’s planetary scale. That’ll be the next click.

> **译**：Jensen Huang：是整个基础设施。而且我希望我的下一次突破，当我考虑构建计算机时，将是行星级规模。那将是下一次跨越。

## AI data centers in space

**Lex Fridman** [01:20:42](https://www.youtube.com/watch?v=vif8NQcjVf0&t=4842s)：Well, what do you think about the space angle that Elon has talked about, doing compute in space for solving some of the… It makes some of the energy issues in terms of scaling energy easier.

> **译**：Lex Fridman：嗯，你对埃隆（Elon）谈到的太空视角怎么看？即在太空中进行计算，以解决某些……这使得扩展能源方面的一些能源问题变得更容易。

**Jensen Huang** [01:20:56](https://www.youtube.com/watch?v=vif8NQcjVf0&t=4856s)：Cooling issues is not easy. Yeah.

> **译**：Jensen Huang：冷却问题可一点也不容易。对。

**Lex Fridman** [01:20:58](https://www.youtube.com/watch?v=vif8NQcjVf0&t=4858s)：Cooling. Well, there’s a large number of engineering complexities involved with that. So what… You know, NVIDIA has also announced that you’re already thinking about that.

> **译**：Lex Fridman：冷却。嗯，这其中涉及大量的工程复杂性。那么，你知道……NVIDIA 也曾宣布你们已经在考虑这一点了。

**Jensen Huang** [01:21:09](https://www.youtube.com/watch?v=vif8NQcjVf0&t=4869s)：Yeah, we’re already there. NVIDIA GPUs are the first GPUs in space. And I didn’t realize it, it was so interesting to… I would have declared it maybe. We’re in space. You know, little, little astronaut suit on one of our GPUs. But we’ve been in space. It’s the right place to do a lot of imaging.

> **译**：Jensen Huang：是的，我们已经身处其中了。NVIDIA GPU 是太空中最早的 GPU。而且我以前没意识到，这太有趣了……我本来可能会宣告一下的。我们在太空中了。你知道，我们的某个 GPU 上还穿着小小的宇航员服装呢。但我们确实已经在太空中了。那是进行大量影像处理的绝佳场所。

[01:21:32](https://www.youtube.com/watch?v=vif8NQcjVf0&t=4892s) You know, because those satellites have really high resolution imaging systems, and they’re sweeping the Earth, you know, continuously now. And you want, you know, centimeter scale imaging that is done continuously for the world, so that, you know, you’ll basically have real time telemetry of everything. You don’t wanna beam that back down to Earth. It’s just, you know, petabytes and petabytes of data. You gotta just do AI right there at the edge, throw away everything you don’t need, you’ve seen before, didn’t change, and then just keep the stuff that you need. And so AI had to be done at the edge. Obviously we have 24/7 solar, if we put it at the polars. And but, you know, there’s no conduction, no convection.

> **译**：你知道，因为那些卫星拥有非常高分辨率的成像系统，而且它们现在基本上在持续不断地扫视地球。你希望能够实时、不间断地为全球提供厘米级的成像，这样你基本上就能拥有所有事物的实时遥测数据。你可不想把这些数据全发射回地球，那简直是海量、海量的数据。你必须直接在边缘端进行AI处理，把所有不需要的、见过的、没有变化的东西全部丢弃，只保留你需要的部分。因此，AI必须在边缘端运行。显然，如果我们把它们放在极地，就能获得24/7的全天候太阳能。但是，你知道的，那里没有传导，也没有对流。

[01:22:23](https://www.youtube.com/watch?v=vif8NQcjVf0&t=4943s) And so, you know, you’re pretty much just radiation. And but, you know, space is big. I guess, you know, we’re just gonna put big, giant radiators out there.

> **译**：所以，基本上你就只能靠辐射散热了。不过，太空空间很大，我想，我们大概会在那里部署巨大无比的散热器吧。

**Lex Fridman** [01:22:32](https://www.youtube.com/watch?v=vif8NQcjVf0&t=4952s)：How crazy of an idea do you think it is? Like is this five years out, 10 years out, 20 years out? So we’re talking about blockers for AI scaling.

> **译**：Lex Fridman：你觉得这是一个多疯狂的想法？比如这是5年后的事，10年后的事，还是20年后的事？我们现在讨论的是AI扩展的瓶颈。

**Jensen Huang** [01:22:41](https://www.youtube.com/watch?v=vif8NQcjVf0&t=4961s)：You know, I’m just so much more practical. I look for where my next, next bucket of opportunities are first. Meanwhile, I’m cultivating space. And so I send, I send engineers to go work on the problem. We’re starting to… We’re learning a lot about it. How do we deal with radiation? How do we deal with degrading performance? How do we deal with a continuous testing and attestation of defects? And you know, how do we deal with redundancy? And how do we degrade gracefully and things like that? And so we could do a… What about software? How do you think about software and redundancy and performance out in space?

> **译**：黄仁勋：你知道，我这个人要务实得多。我首先寻找的是下一个、再下一个机会在哪里。与此同时，我也在为太空布局。所以我派工程师去研究这个问题。我们正开始……我们对这方面有了很多了解。我们如何应对辐射？如何应对性能衰退？如何应对缺陷的持续测试与认证？你知道的，我们如何处理冗余？我们如何做到优雅降级等等？所以我们可以做一个……软件呢？你如何看待太空中的软件、冗余和性能？

[01:23:24](https://www.youtube.com/watch?v=vif8NQcjVf0&t=5004s) Make it so that the computer never breaks, it just gets slower, you know. And I… So we could start doing a lot of engineering exploration upfront. But in the meantime, my favorite answer is eliminate waste. You know, we’ve got all that idle power, I want to evacuate it as fast as possible.

> **译**：让计算机永不崩溃，它只是变慢了，你知道的。而且我……所以我们可以提前开始做大量的工程探索。但与此同时，我最喜欢的答案是消除浪费。你知道，我们有那么多闲置的电力，我希望尽最大可能把它释放出来。

**Lex Fridman** [01:23:47](https://www.youtube.com/watch?v=vif8NQcjVf0&t=5027s)：Yeah. There, there… Yeah, there’s a lot of low-hanging fruit here on Earth- … That we can utilize for the AI scaling. Quick pause. Quick 30-second thank you to our sponsors. Check them out in the description. It really is the best way to support this podcast. Go to lexfridman.com/sponsors. We got Perplexity for curiosity-driven knowledge exploration, Shopify for selling stuff online, LMNT for electrolytes, Fin for customer service AI agents, and Quo for a phone system, like calls, texts, contacts, for your business. Choose wisely, my friends. And now, back to my conversation with Jensen Huang. Do you think NVIDIA may be worth 10 trillion at some point? Let’s, let’s ask it this way. What does the future of the world look like where that’s true?

> **译**：Lex Fridman：对。这里，这里……是的，地球上有很多唾手可得的成果——我们可以用来进行AI扩展。快速暂停。花30秒感谢我们的赞助商。请在简介中了解它们，这绝对是支持本期播客的最佳方式。访问 lexfridman.com/sponsors。我们有用于好奇心驱动知识探索的Perplexity，用于在线销售商品的Shopify，用于电解质饮料的LMNT，用于客户服务AI代理的Fin，以及为你的企业提供电话系统（如呼叫、短信、联系人）的Quo。明智选择，我的朋友们。现在，让我们回到我与黄仁勋的对话。你认为英伟达有朝一日市值可能会达到10万亿美元吗？让我们，让我们换个方式问。当这一天成为现实时，世界的未来会是什么样子？

## Will NVIDIA be worth $10 trillion?

<figure>
  <img src="assets/studio-2.jpg" alt="Lex Fridman Podcast · 深度对谈演播室实景（Jensen Huang（黄仁勋，NVIDIA 创始人兼 CEO） / Lex Fridman）">
  <figcaption>现场实景：<strong>Lex Fridman Podcast · 深度对谈演播室实景（Jensen Huang（黄仁勋，NVIDIA 创始人兼 CEO） / Lex Fridman）</strong></figcaption>
</figure>

**Jensen Huang** [01:24:45](https://www.youtube.com/watch?v=vif8NQcjVf0&t=5085s)：I think that NVIDIA’s growth is extremely likely, and in my mind, inevitable. And let me explain why. We’re the largest computer company in history. That alone should beg the question, why? And the reason of course… Two reasons. First, two foundational technical reasons. The first reason is that computing went from being a retrieval-based, file retrieval system. Almost everything is a file… We pre-write something, we pre-record something. You know, we draw something, we put it on the web, we put it in a file. And we use a recommender system, some smart filter, to figure out what to retrieve for you. And so we were a pre-recording, human pre-recording, and file retrieving system. That’s what a computer is, largely.

> **译**：黄仁勋：我认为英伟达的增长是极有可能的，在我看来，甚至是不可避免的。让我来解释一下原因。我们是历史上最大的计算机公司。单凭这一点，就应该引出一个问题：为什么？而原因当然是……有两个原因。首先，有两个基础性的技术原因。第一个原因是，计算已经从基于检索的文件检索系统——几乎所有东西都是一个文件……我们预先写好一些东西，我们预先录制一些东西。你知道，我们画点东西，把它放到网上，把它存进文件里。然后我们使用推荐系统、某种智能过滤器，来弄清楚该为你检索什么。所以我们过去是一个人类预先录制、文件检索的系统。计算机在很大程度上就是这样的。

[01:25:39](https://www.youtube.com/watch?v=vif8NQcjVf0&t=5139s) To now, AI computers are contextually aware, which means that it has to process and generate tokens in real time. So we went from a retrieval-based computing system to a generative-based computing system. We’re gonna need a lot more processing in this new world than in the old world. We need a lot of storage in the old world. We need a lot of computation in this new world. And so that’s the first part of it. We fundamentally changed computing and the way how computing is done. The only thing that would cause it to go back……

> **译**：到现在，AI计算机具备了上下文感知能力，这意味着它必须实时处理和生成词元（tokens）。所以我们从一个基于检索的计算系统，转变为一个基于生成的计算系统。在这个新世界里，我们将需要比旧世界多得多的处理能力。我们在旧世界需要大量存储，而在新世界我们需要大量计算。这就是其中的第一部分。我们从根本上改变了计算以及计算的进行方式。唯一会导致它倒退的情况……

[01:26:15](https://www.youtube.com/watch?v=vif8NQcjVf0&t=5175s) is if this way of computation, this way of computing generating information that’s contextually relevant, situationally aware, that is grounded on new insight before it generates information, this computation-intensive way of doing computing would only go back if it’s not effective. So if… For the last 10, 15 years while working on deep learning, if at any single moment I would have come to the conclusion that, “You know what? This is not gonna work out. I think this is a dead end.” Or, “It’s not gonna scale, it’s not gonna solve this modality, not gonna be used in this application.” Then, of course, I would feel very differently about it, but I think the last five years has given me more confidence than the previous ten years.

> **译**：就是如果这种计算方式、这种生成与上下文相关、情境感知、在生成信息前以新洞察为基础的信息的计算方式——这种计算密集型的计算方式——只有在它不奏效的情况下才会倒退。所以如果……在过去10、15年致力于深度学习的过程中，如果在任何一个时刻我得出结论：“你知道吗？这行不通。我认为这是一条死路。”或者“它无法扩展，它无法解决这个模态，它不会被用在这个应用中。”那么，我当然会有非常不同的感受，但我认为过去五年给我的信心比前十年还要多。

[01:27:04](https://www.youtube.com/watch?v=vif8NQcjVf0&t=5224s) The second idea is computers, because it was a storage system, it was largely a warehouse. We’re now building factories. Warehouses don’t make much money. Factories directly correlates with the company’s revenues. And so, the computer did two things. Not only did it change the way it did it, its purpose in the world changed. It’s no longer a computer, it’s a factory. It’s a factory, it’s used for generation of revenues. We’re now seeing not only is this factory generating products, commodities that people want to consume, we’re seeing that the commodities are so interesting, so valuable to so many different audiences that the tokens are starting to segment, like iPhones. You have free tokens, you have premium tokens, and you have several tokens in the middle.

> **译**：第二个理念是，计算机过去因为是一个存储系统，所以在很大程度上是一个仓库。而我们现在正在建造工厂。仓库赚不了多少钱。工厂直接与公司的营收挂钩。所以，计算机做了两件事。它不仅改变了运作方式，它在世界上的使命也发生了变化。它不再是一台计算机，而是一个工厂。它是一个工厂，它是用来创造营收的。我们现在看到，这个工厂不仅在生产人们想要消费的产品和大宗商品，而且我们还看到，这些大宗商品对如此众多的不同受众来说是如此有趣、如此有价值，以至于词元（tokens）开始像iPhone那样进行分层。你有免费的词元，你有高级的词元，中间还有好几种不同的词元。

[01:28:10](https://www.youtube.com/watch?v=vif8NQcjVf0&t=5290s) And so intelligence, as it turns out, you know, it’s a scalable product. There’s extremely high intelligence products, tokens that you could… that are used for specialized things, people be willing to pay. You know, the idea that somebody’s willing to pay $1000 per million tokens is just around the corner. It’s not if, it’s only when. And so, so now we’re seeing that the commodity that this factory makes is actually valuable, and is revenue generating and profit generating. Now the question is how many of these factories does the world need? How many tokens does the world need? And how much is society willing to pay for these tokens? And what would happen to the world’s economy if the productivity were to improve so substantially? What would happen…

> **译**：因此事实证明，智能是一个可扩展的产品。存在着极高智能的产品，也就是那些可以被……用于专门用途的词元，人们愿意为此付费。你知道，那种愿意为每百万词元支付1000美元的想法已经指日可待。这不是会不会的问题，而只是时间问题。所以，现在我们看到，这家工厂生产的大宗商品实际上是有价值的，并且是能够创造营收和利润的。现在的问题是：世界需要多少这样的工厂？世界需要多少词元？社会愿意为这些词元支付多少钱？如果生产力得到如此大幅度的提升，世界经济将会发生什么？将会发生什么……

[01:29:08](https://www.youtube.com/watch?v=vif8NQcjVf0&t=5348s) Are we, are we gonna discover new drugs, new products, new services? And so when you take these things in combination, I am absolutely certain that the world’s GDP is going to accelerate in growth. I’m absolutely certain the percentage of that GDP that will be used for computation will be 100 times more than the past—mm-hmm—because it’s no longer a storage unit. It’s a product generation unit. And so when you look at it in that context and then you back into what is NVIDIA’s, what does NVIDIA sh—what does NVIDIA do and how much of that new economics, new industry would we have to benefit t—to address, I think we’re gonna be a lot, lot bigger.

> **译**：我们是否会发现新的药物、新的产品、新的服务？所以当你把这些因素结合起来看，我绝对坚信世界的GDP将加速增长。我绝对坚信，将用于计算的那部分GDP比例将是过去的100倍以上——嗯嗯——因为它不再是一个存储单元，而是一个产品生成单元。所以当你从这个背景来看待它，然后推算英伟达的……英伟达究竟在做什么、我们要解决这其中的多少新经济和新产业，我认为我们会变得无比巨大。

[01:29:58](https://www.youtube.com/watch?v=vif8NQcjVf0&t=5398s) And then the rest of it, to me, is: is it possible for NVIDIA to be a, you know, $3 trillion revenue company in the near future? The answer is, of course, yes. And the reason for that is because it’s not limited by any physical limits. There’s nothing that I see that says, you know, gosh $3 trillion is not possible. And as it turns out, NVIDIA’s supply chain is—the burden is shared by 200 companies. And the fact that we scale out on the backs of, with the partnership of this ecosystem, the question is: do we have the energy to do so? And surely we will have the energy to do so. And so all of these things combined, that number is just a number, you know?

> **译**：至于剩下的部分，对对我来说就是：英伟达在不久的将来有没有可能成为一家拥有3万亿美元营收的公司？答案是，当然可以。原因在于，它不受任何物理限制的约束。我看不到任何迹象表明，天哪，3万亿美元是不可能的。事实证明，英伟达的供应链——其负担是由200家公司共同分担的。事实上，我们是在这个生态系统的合作伙伴的支持下进行规模化扩展的，问题是：我们是否有足够的能源来做到这一点？毫无疑问，我们一定会有足够的能源来做到这一点。所以所有这些事情结合在一起，那个数字不过是一个数字罢了，你知道吗？

[01:30:51](https://www.youtube.com/watch?v=vif8NQcjVf0&t=5451s) And I still remember, NVIDIA was a… the first time we crossed a billion dollars, I was reminded of a CEO who told me, “You know, Jensen, it’s theoretically impossible for a fabless semiconductor company to exceed a billion dollars.” And I won’t bore you with why, but of course it’s illogical and there’s a lot of evidence we’re not. And then somebody told me, “You know, Jensen, you’ll never be more than $25 billion because of some other company.” Somebody told me that, “You’ll never be, you know, because…” And so those aren’t principled, first principled reason thinking. And the simple way to think about that is what is it that we make and how large is the opportunity that we can create?

> **译**：我还记得，NVIDIA 第一次营收突破 10 亿美元时，有人提醒我：“你知道吗，黄仁勋，无晶圆厂半导体公司营收超过 10 亿美元从理论上讲是不可能的。”我不想跟你讲具体原因，但这当然是不合逻辑的，而且有大量证据证明我们并非如此。后来又有人告诉我：“你知道吗，黄仁勋，因为某某公司的存在，你们的市值永远不会超过 250 亿美元。”有人曾对我说过这样的话：“你们永远不会成为……因为……”所以这些都不是基于第一性原理的思考。思考这个问题的简单方法是：我们制造了什么？我们能创造的机遇有多大？

[01:31:42](https://www.youtube.com/watch?v=vif8NQcjVf0&t=5502s) Now, NVIDIA is not in the market share business. Almost everything that I just talked about don’t exist. That’s the part that’s hard. You know, if NVIDIA was a $10 billion company trying to take NVIDIA’s share, then it’s easy to see for shareholders that, oh, yeah, if they could just take 10% share, they could be this much larger. But it’s hard for people to imagine how large we could be because there’s nobody I could take share from. You know? And so I think that that’s one of the challenges for the world is the imagination of the future. But I got plenty of time, and I’ll keep reasoning about it, and I’ll keep talking about it, and every single GTC will become more and more real.

> **译**：如今，NVIDIA 并不在乎市场份额。我刚刚谈到的几乎所有东西都还不存在，这正是困难所在。你知道，如果 NVIDIA 是一家试图抢占 NVIDIA 份额的 100 亿美元公司，那么股东们很容易看出，哦，是的，如果他们能占领 10% 的份额，规模就能扩大这么多。但人们很难想象我们能长到多大，因为我无可取代任何人的份额，对吧？所以我认为世界的挑战之一就是对未来的想象力。但我有的是时间，我会继续推理下去，我会继续讨论它，每一届 GTC 都会让这一切变得越来越真实。

[01:32:27](https://www.youtube.com/watch?v=vif8NQcjVf0&t=5547s) You know, and then more and more people will talk about it, and one of these days, you know, we’ll get there. But I’m 100% we’ll get there.

> **译**：你知道，随着越来越多的人讨论它，总有一天，你知道的，我们会到达那一天的。但我百分之百确信我们会实现的。

**Lex Fridman** [01:32:34](https://www.youtube.com/watch?v=vif8NQcjVf0&t=5554s)：Yeah, this view of you know, token factories essentially, this token per second per watt, and every token having value. Like it’s an actual thing that brings value, and it brings different kinds of value, different amounts of value to different people with value. That’s the actual product—it really could be loosely thought of as the token. And so you have a bunch of token factories. And then it’s very easy, first principles, to imagine a future, given all the potential things that AI can solve, that you’re going to need an exponential number more of token factories.

> **译**：Lex Fridman：是的，这种关于“代币工厂”的观点本质上是每瓦特每秒的代币产出，而且每个代币都有价值。就像它是一个真正能带来价值的东西，它为不同有价值的人带来不同种类、不同数量的价值。这才是真正的产品——它真的可以被粗略地看作是代币。所以你有一堆代币工厂。然后根据人工智能可以解决的所有潜在问题，从第一性原理出发，很容易想象这样一个未来：你需要呈指数级更多数量的代币工厂。

**Jensen Huang** [01:33:05](https://www.youtube.com/watch?v=vif8NQcjVf0&t=5585s)：Yeah. And what’s really interesting, the reason why I was so excited about it, the iPhone of tokens arrived.

> **译**：Jensen Huang：是的。真正有趣的是，让我如此兴奋的原因是，代币的 iPhone 时刻已经到来。

**Lex Fridman** [01:33:11](https://www.youtube.com/watch?v=vif8NQcjVf0&t=5591s)：What do you call it? Wait, are you saying OpenClaw’s iPhone?

> **译**：Lex Fridman：你把它叫什么？等等，你是说 OpenClaw 的 iPhone 吗？

**Jensen Huang** [01:33:13](https://www.youtube.com/watch?v=vif8NQcjVf0&t=5593s)：Yeah.

> **译**：Jensen Huang：对。

**Lex Fridman** [01:33:14](https://www.youtube.com/watch?v=vif8NQcjVf0&t=5594s)：That’s interesting.

> **译**：Lex Fridman：这就很有意思了。

**Jensen Huang** [01:33:15](https://www.youtube.com/watch?v=vif8NQcjVf0&t=5595s)：Agents.

> **译**：Jensen Huang：智能体。

**Lex Fridman** [01:33:16](https://www.youtube.com/watch?v=vif8NQcjVf0&t=5596s)：Yeah, agents. True.

> **译**：Lex Fridman：对，智能体。确实。

**Jensen Huang** [01:33:18](https://www.youtube.com/watch?v=vif8NQcjVf0&t=5598s)：Agents in general. The iPhone of tokens arrived. It is the fastest-growing application in history. It went straight up. Went straight up.

> **译**：Jensen Huang：泛指智能体。代币的 iPhone 时刻已经到来。这是历史上增长最快的应用程序。它直接一飞冲天。直接一飞冲天。

**Lex Fridman** [01:33:26](https://www.youtube.com/watch?v=vif8NQcjVf0&t=5606s)：That says something.

> **译**：Lex Fridman：这说明了一些问题。

**Jensen Huang** [01:33:27](https://www.youtube.com/watch?v=vif8NQcjVf0&t=5607s)：Yep, there’s no question OpenClaw is the iPhone of tokens.

> **译**：Jensen Huang：没错，毫无疑问，OpenClaw 就是代币时代的 iPhone。

**Lex Fridman** [01:33:31](https://www.youtube.com/watch?v=vif8NQcjVf0&t=5611s)：Is there something truly, as you know, something truly special happening from about December, where people have really woke up to the power of Claude Code of Codex, of OpenClaw? I mean, I’m embarrassed to admit that on the way here in the airport, I’ve… It’s the first time I’ve done this in public. I was programming, quote unquote, by talking to my laptop.

> **译**：Lex Fridman：正如你所知，从 12 月左右开始，是否发生了一些真正特别的事情，人们真正觉醒于 Claude Code、Codex、OpenClaw 的强大威力？我的意思是，我很不好意思地承认，在来这儿的路上，在机场里，我……这是我第一次在公共场合这样做。我在通过和我的笔记本电脑对话来进行所谓的编程。

**Jensen Huang** [01:33:59](https://www.youtube.com/watch?v=vif8NQcjVf0&t=5639s)：Yeah, exactly.

> **译**：Jensen Huang：对，没错。

**Lex Fridman** [01:33:59](https://www.youtube.com/watch?v=vif8NQcjVf0&t=5639s)：And I was embarrassed because I was pretending like I’m talking to a human colleague. I’m not sure how I feel about the future where everybody- … is walking around talking to their AI, but it’s such an efficient way to get stuff done.

> **译**：Lex Fridman：我当时觉得很尴尬，因为我装得好像在和一个人类同事说话一样。我不知道自己该如何看待每个人都走来走去和他们的 AI 对话的未来，但用这种方式把事情办成实在是太高效了。

**Jensen Huang** [01:34:13](https://www.youtube.com/watch?v=vif8NQcjVf0&t=5653s)：And it’s more likely that your AI is bothering you all the time. And the reason for that is because it’s getting stuff done so fast. It’s reporting back to you, “I got that done.” “You know, what do you want me to do next?” You know, it… That’s the part that I think most people don’t realize is the person who’s gonna be chatting with them, texting them most, is their, is their claws or lobster.

> **译**：Jensen Huang: 而且更有可能是你的 AI 一直在烦你。原因就在于它把事情办得太快了。它会向你汇报：“我已经搞定了。”“你知道，你想让我接下来做什么？”你知道，它……我认为大多数人没有意识到的是，那个会最经常和你聊天、发短信的人，正是他们的——他们的 claws 或 lobster（译者注：指各种 AI 助手/智能体）。

## Leadership under pressure

**Lex Fridman** [01:34:37](https://www.youtube.com/watch?v=vif8NQcjVf0&t=5677s)：What an incredible future. I read that you attribute a lot of your success to your ability to work harder than anyone and withstand more suffering than anyone. So we can list many of the things that entails. I mean, dealing with failure, the cost and engineering problems we’ve talked about. The human problems, uncertainty, responsibility, exhaustion, embarrassment, the near-death company moments that you’ve mentioned but also the pressure. Now, as the CEO of this company that economies and nations strategize around, plan their financial allocations around, plan their AI infrastructure around, how do you deal with this much pressure? What gives you strength, given how many nations and peoples depend on you?

> **译**：Lex Fridman：多么不可思议的未来。我读到过，你将自己的大部分成功归功于比任何人都能吃苦、能承受比任何人更多的痛苦的能力。所以我们可以列举出其中包含的许多事情。我的意思是，应对失败，我们谈到的成本和工程问题。人类的问题、不确定性、责任、精疲力竭、尴尬，你提到过的那种濒死体验般的公司至暗时刻，还有压力。如今，作为一家让经济体和国家围绕其制定战略、规划财务分配、规划 AI 基础设施的公司的首席执行官，你如何应对如此巨大的压力？考虑到有那么多的国家和人民依赖着你，是什么给了你力量？

**Jensen Huang** [01:35:38](https://www.youtube.com/watch?v=vif8NQcjVf0&t=5738s)：I’m conscious about the fact that NVIDIA’s success is very important to the United States. We generate enormous amounts of tax revenues. We established technology leadership for our nation. Technology leadership is important for national security. National security not just in one aspect of national security, all aspects of national security. When our country’s more prosperous, we could do a better job with domestic policies and helping social benefits. Because we’re generating so much re-industrialization in the United States, we’re creating mountains of jobs. We’re helping shift how we build things back to the United States in so many different plants, chips, computers, and of course, these AI factories. I’m completely aware that, that…

> **译**：Jensen Huang：我清醒地认识到，NVIDIA 的成功对美国非常重要。我们产生了巨额税收。我们为国家确立了技术领先地位。技术领先对国家安全至关重要。国家安全不仅仅是国家安全的一个方面，而是国家安全的方方面面。当我们国家更加繁荣时，我们在国内政策和社会福利保障方面就能做得更好。由于我们在美国引发了大规模的再工业化，我们创造了如山的工作岗位。我们在众多的工厂、芯片、计算机，当然还有这些 AI 工厂中，帮助推动制造方式重返美国。我完全意识到，那……

[01:36:35](https://www.youtube.com/watch?v=vif8NQcjVf0&t=5795s) And I have the benefit, and this is a real gift with mainstream investors, teachers, policemen who have somehow, for whatever reason, invested in NVIDIA or because they watched Jim Cramer, bought some stock and now are millionaires.

> **译**：并且我有幸获得了主流投资者、老师、警察的支持，出于某种原因，无论出于何种原因，他们投资了 NVIDIA，或者因为他们看了 Jim Cramer 的节目买了一些股票，现在都成了百万富翁，这是一种真正的恩赐。

[01:36:57](https://www.youtube.com/watch?v=vif8NQcjVf0&t=5817s) And I am completely aware of that circumstance. I’m aware of the circumstance that NVIDIA is central to a very large network of ecosystem partners behind us and downstream from us. And so the way I deal with that is exactly what I just did. I reason about what is… what is it that we’re doing? What is it causing? What’s the impact that has on other people benefit, you know, positively or even through great burden, for example, to supply chain? And the question is therefore, what are you gonna do about it? In almost everything that I feel, I break it down, I reason about, “Okay, what’s the circumstance? What has changed? What’s hard? And what am I gonna do about it?” And I’m…

> **译**：并且我完全清楚这种状况。我清楚地知道，NVIDIA 是我们身后和下游庞大生态系统合作伙伴网络的核心。所以我处理这个问题的方式正是我刚才所做的。我推理我们正在做什么？它导致了什么？它对其他人产生的正面影响或甚至带来的巨大负担（例如对供应链的负担）是什么？因此问题是，你打算怎么做？在我感受到的几乎所有事情中，我都会将其拆解，然后进行推理：“好吧，情况是什么？什么变了？什么地方很难？我打算怎么做？”而且我……

[01:37:56](https://www.youtube.com/watch?v=vif8NQcjVf0&t=5876s) I break it down, decompose the problem, and the decomposition of these circumstances turns it into manageable things that I can do. And the only thing that after that I could do is, “Did you do it? Did you either do it or did you get somebody else to do it? And if you didn’t do it, you reasoned that you need to do it, and you didn’t do it, and you didn’t get anybody else to do it, then stop crying about it.”… you know? And so, and so-

> **译**：我把它拆解，分解问题，将这些情况进行分解，使其变成我可以处理的事情。在那之后我能做的唯一一件事就是：“你做了吗？要么是你自己做了，要么是你让别人去做了？如果你没做，你通过推理认为自己需要去做，而你却没有去做，也没有让别人去做，那就别哭天喊地了。”……你知道吗？所以，所以——

[01:38:27](https://www.youtube.com/watch?v=vif8NQcjVf0&t=5907s) so I’m fairly tough on myself. And, but I also break things down so that I don’t panic. I can go to sleep because I’ve made the list of things that needed to be done, and I’ve made sure that everything that could put our company in harm’s way, could put my partners in harm’s way, put our industry in harm’s way, I’ve told somebody. Everything that I feel could put anybody in harm’s way, I’ve told someone. And I’ve told that someone who could do something about it. And so I’ve gotten it off my chest or I’m doing something about it. And so after that, Lex, what else can you do?

> **译**：所以我对自己的要求相当严格。但是我也把事情分解开来，这样我就不会惊慌失措。我能够入睡，因为我已经列出了需要完成的事情清单，并且我确保了所有可能让公司陷入危险、让合作伙伴陷入危险、让行业陷入危险的事情，我都已经告诉了某人。任何我觉得可能让任何人陷入危险的事情，我都告诉了别人。而且我都告诉了能够采取行动的某人。所以我把它卸下了心头，或者我正在为此采取行动。所以在那种情况下，Lex，你还能做什么呢？

**Lex Fridman** [01:39:10](https://www.youtube.com/watch?v=vif8NQcjVf0&t=5950s)：So given all the insane, intense amount of suffering on the journey of building up NVIDIA, have you hit low points psychologically?

> **译**：Lex Fridman：鉴于建立 NVIDIA 历程中经历的疯狂、剧烈的痛苦，你在心理上遭遇过低谷吗？

**Jensen Huang** [01:39:22](https://www.youtube.com/watch?v=vif8NQcjVf0&t=5962s)：Oh, yeah. Oh, yeah. Sure. All the time. All the time.

> **译**：Jensen Huang：哦，是的。哦，是的。当然。一直都有。一直都有。

**Lex Fridman** [01:39:27](https://www.youtube.com/watch?v=vif8NQcjVf0&t=5967s)：And there-

> **译**：Lex Fridman：而且在那个——

**Jensen Huang** [01:39:27](https://www.youtube.com/watch?v=vif8NQcjVf0&t=5967s)：All the time

> **译**：Jensen Huang：一直都有。

**Lex Fridman** [01:39:27](https://www.youtube.com/watch?v=vif8NQcjVf0&t=5967s)：… you just break down the problem into pieces? See what you could do about it?

> **译**：Lex Fridman：……你只是把问题拆解成各个部分？看看你能拿它怎么办？

**Jensen Huang** [01:39:33](https://www.youtube.com/watch?v=vif8NQcjVf0&t=5973s)：And part of it, Lex, part of it is forgetting. One of the most important attributes of AI learning, as you know, is, right? Systematic forgetting. You need to know when to forget some things. You can’t memorize everything. You can’t keep everything and, you know, you don’t want to carry everything. One of the things that I do very quickly is decompose the problem, I reason about the problem, and I share the load with it. When I say I tell everybody, I’m essentially sharing that burden.

> **译**：Jensen Huang：部分原因是这样的，Lex，部分原因在于遗忘。如你所知，AI 学习最重要的属性之一是什么？就是系统性的遗忘。你需要知道什么时候该忘记一些东西。你不可能记住所有事情。你不可能把所有东西都留着，你知道的，你也不想背负所有东西。我很快就能做到的一点就是分解问题，对问题进行推理，并与它分担负载。当我说我告诉所有人时，我本质上是在分担那个负担。

[01:40:04](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6004s) As quickly as possible. Whatever worries me, tell somebody else. Don’t just keep it. You know, don’t freak them out. Decompose the problem into smaller parts and get people to, and inspire them to be able to go do something about it. But part of it is just forgetting. You know, like, a lot of it is you gotta be tough on yourself. You know, just come on, stop crying about it. Let’s get going. You know? And then you get out of bed. And then the other part is you’re attracted to the next shiny light, the next future, the next opportunity, the next, “Okay, that’s behind us. What’s next?” It’s a lot, I think, you know, you watch this with great athletes. They just worry about the next point. The last point is behind them. The embarrassment, the, you know- … the setback.

> **译**：尽可能快地分担。无论什么事让我担忧，我都告诉别人。不要只藏在心里。你知道的，别把他们吓坏了。把问题分解成更小的部分，让人们去做，并激励他们去为此做点什么。但部分原因只是遗忘。你知道的，很多时候你必须对严厉要求自己。你知道的，行了，别为这哭哭啼啼的了。我们开始吧。你知道吗？然后你起床。另一部分则是，你会被下一个耀眼的光芒、下一个未来、下一个机会所吸引，下一个是，“好吧，那已经过去了。接下来是什么？”我认为，很多时候你从伟大的运动员身上也能看到这一点。他们只关心下一分。上一分已经过去了。尴尬、挫折……那些，你知道的。

[01:40:56](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6056s) You know, and because I do so much of my job publicly, you know? Lex, you do a fair amount of your job publicly too. And so I do a lot of my job publicly. And so you know, I say a lot of things that seem sensible at the time or funny at the time, mostly it’s just because it’s funny to me at the time. And then, you know, you reflect on it, it’s less funny, but…

> **译**：你知道的，因为我的很多工作都是公开进行的，你知道吗？Lex，你的相当一部分工作也是公开进行的。所以我的很多工作都是公开的。因此你知道，我说的很多话在当时看来似乎很明智，或者很有趣，大体上只是因为当时我觉得它很有趣。然后，你知道的，当你回想起来，它就没那么有趣了，但是……

**Lex Fridman** [01:41:20](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6080s)：Yeah. No, trust me, I know. But you basically allow yourself to be pulled by the light of the future. Forget the past and just keep-

> **译**：Lex Fridman：是的。不，相信我，我懂。但你基本上是让自己被未来的光芒所吸引。忘记过去，然后继续——

**Jensen Huang** [01:41:27](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6087s)：That’s right.

> **译**：Jensen Huang：没错。

**Lex Fridman** [01:41:28](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6088s)：… keep working towards that. I mean, you did say, there’s this kind of famous thing you said that if you knew how hard it would be to build NVIDIA it turned out to be—what is it? A million times more hard than you anticipated—that you wouldn’t do it.

> **译**：Lex Fridman：——继续朝那个方向努力。我的意思是，你确实说过，有一件你曾说过、颇具名气的事情：如果你知道建立 NVIDIA 会这么艰难——结果证明比你预料的难上一百万倍——你就不会去做了。

**Jensen Huang** [01:41:46](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6106s)：Yeah, right.

> **译**：Jensen Huang：是的，确实如此。

**Lex Fridman** [01:41:47](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6107s)：But isn’t… You know, when I hear that, that’s probably true about everything worth doing, right?

> **译**：Lex Fridman：但这难道……你知道的，当我听到这话时，这大概适用于所有值得去做的事情，对吧？

**Jensen Huang** [01:41:53](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6113s)：Exactly. That is, by the way, what I was trying to explain, is that there’s an incredible superpower of having the mind of a child. You know? And I say to myself oftentimes when I look at something, and almost everything my first thought is, “How hard can it be?” You know? And so you get yourself into that mode, how hard could it be? And nobody’s ever done it. It looks gigantic. It’s gonna cost hundreds of billions of dollars. It’s gonna take, you know, all this… And you just go, “Yeah, but how hard could it be?” You know? How hard could it be?

> **译**：Jensen Huang：完全正确。顺便说一句，我当时试图解释的是，保持一颗赤子之心（拥有一种像孩子一样的思维）有着不可思议的超能力。你知道吗？每当我看着某样东西时，我经常对自己说，而且几乎对所有事情我的第一想法都是：“这能有多难？”你知道吗？所以你会让自己进入那种模式，这能有多难？而且从来没有人做过。它看起来无比庞大。它将花费数千亿美元。它将耗费，你知道的，所有这些……然后你会说，“是的，但这能有多难呢？”你知道吗？这能有多难？

[01:42:37](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6157s) And so, you gotta get yourself into that state of mind. You don’t wanna actually over-simulate everything and all the setbacks and all the trials and tribulations and all the disappointments. You don’t wanna simulate all that in advance. You don’t wanna know that. You wanna go into a new experience thinking it’s gonna be perfect, it’s gonna be great, it’s gonna be incredibly fun. And then while you’re there, you know, you need to have endurance, you need to have grit, so that when the setbacks actually happen, and those setbacks are gonna surprise you, the disappointments are gonna surprise you, the embarrassments are gonna surprise you, the humiliations are gonna surprise you.

> **译**：Jensen Huang：所以，你得让自己进入那种心境。你实际上并不想过度模拟所有事情、所有的挫折、所有的艰难险阻以及所有的失望。你不想提前模拟所有这些。你不想知道那些。你希望带着它将是完美的、伟大的、极其有趣的心态去开启一段全新的体验。然后身处其中时，你知道的，你需要有耐力，你需要有毅力，这样当挫折真正发生时——而这些挫折会让你措手不及，失望会让你措手不及，尴尬会让你措手不及，羞辱会让你措手不及。

[01:43:17](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6197s) You just can’t let… Now you just gotta turn on the other bit, which is just forget about it. Move on, keep moving. And to the extent that my assumptions about the future and why the future is gonna manifest, so long as those assumptions and that input doesn’t change or didn’t change materially, then I should expect that the output won’t change. And so my simulated output of the future is still gonna happen. And if it’s still gonna happen, I’m still gonna go after it.

> **译**：你就是不能让……现在你只需开启另一个开关，那就是把它忘掉。向前迈进，继续前行。就我对未来的假设以及为什么未来会实现的预测而言，只要这些假设和输入没有改变或没有发生实质性改变，那么我就应该预料到输出不会改变。所以我对未来的模拟输出仍然会发生。如果它仍然会发生，我仍然会去追求它。

[01:43:54](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6234s) I believe it’s gonna, you know, and so there’s a combination of two or three human characteristics: the ability to go into an experience fresh-minded, the ability to forget the setbacks, the ability to believe in yourself, you know, to believe what you believe and stay true to that belief. But you’re constantly reevaluating.

> **译**：我相信它会，你知道的，所以这里结合了二到三种人类特质：带着全新的心态去体验的能力、忘记挫折的能力、相信自己的能力（你知道的，相信你所相信的并忠于这种信念）。但你同时在不断地重新评估。

[01:44:20](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6260s) This combination of three, four, five things I think is really important for resilience. And, you know, I’m fortunate that whatever life experiences led to this, I’ve got kind of those four, five things. You know, I’m always curious, always learning. I’m always learning from everybody, you know? I’m always asking my… And because I’m humble about everything, I’m always thinking, “Gosh, they did that so nicely. They did that so wonderfully.” You know, I wonder what they’re thinking through. How do they… So I’m simulating everybody. In a lot of ways, you know, I’m emulating almost everybody I watch, right? You’re empathetic towards everything that they do that you’re observing and respect. And so you’re constantly learning and, you know.

> **译**：我认为，这三、四、五种特质的结合对于韧性来说非常重要。而且，你知道的，我很幸运，无论什么样的生活经历导致了这一切，我都具备了那四、五种特质。你知道的，我总是充满好奇，一直在学习。我一直在向每个人学习，你知道的？我总是问我的……而且因为我对一切都保持谦逊，我总是想：“天哪，他们做得太好了。他们做得太棒了。”你知道的，我很好奇他们在思考什么。他们是如何……所以我一直在模拟每个人。在很多方面，你知道的，我几乎在模仿我看到的每一个人，对吧？你对你所观察到并尊重他们所做的一切充满同理心。所以你一直在学习，你知道的。

**Lex Fridman** [01:45:10](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6310s)：You’re now one of the wealthiest people on Earth. One of the most successful humans on Earth. Is it harder to be humble and to be able to… Do you feel the effect of money and power and fame in making it harder for you to sort of be wrong in your own head? Enough to hear out an opinion of somebody else when they disagree with you and learn from them? Those kinds of things.

> **译**：Lex Fridman：你现在是地球上最富有的人之一。地球上最成功的人之一。要保持谦逊、能够……你是否觉得金钱、权力和名誉带来的影响，让你更难在自己的脑海里承认自己可能是错的？很难在别人与你意见相左时倾听他们的观点并向他们学习？诸如此类的事情。

**Jensen Huang** [01:45:41](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6341s)：Surprisingly, no. And I would actually go the other way. Because I do so much of my work publicly, when I’m wrong, pretty much everybody sees it.

> **译**：Jensen Huang：出人意料的是，并没有。我实际上会反过来想。因为我的很多工作都是公开进行的，当我犯错时，几乎所有人都看得见。

**Lex Fridman** [01:45:53](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6353s)：You get humbled. Fair enough.

> **译**：Lex Fridman：你变得谦逊了。好吧，有道理。

**Jensen Huang** [01:45:55](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6355s)：And when I’m wrong—when I’m wrong or it didn’t turn out that way or, you know, I mean, most of the things that I say outside I’m fairly certain about. And the reason for that is because it’s gonna impact somebody else and I want to be quite concerned about that and quite circumspect about that. For stuff that I’m reasoning about inside a meeting, you know, a lot of things could turn out differently. And so, but it doesn’t ever stop me from reasoning. The way that I manage and lead, I’m constantly reasoning in front of people. And even when I’m talking to you, you can kind of see me reasoning through things. And I want to make sure that you understand what I’m saying not because I told you-

> **译**：Jensen Huang：而当我犯错时——当我犯错或者事情结果并非如此，或者，你知道的，我的意思是，我在外部说的大多数事情我都相当确信。原因在于，这会影响到别人，我希望对此相当在意、相当谨慎。对于我在会议内部推理的事情，你知道的，很多事情结果可能会不同。所以，但这从未阻止我进行推理。我管理和领导的方式是，我经常在人们面前进行推理。甚至当我和你说话时，你也能看出我在现场推理想法。我想确保你理解我所说的话，不是因为我告诉你——

[01:46:40](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6400s) … because I’m so humble about what I’m about to tell you. I kind of show you the steps that I got there. And then you can decide whether you believe what I said in the end. And so I’m doing that all day long in meetings. With all of my employees, I’m constantly reasoning through, “Let me tell you how I see it.” And then I reason through it. It gives everybody the opportunity to intercept and say, “I disagree with that part.” The nice thing about reasoning through things and letting people interact with it is that they don’t have to disagree with your outcome. They can disagree with your reasoning steps. And they could pull me in different directions, and then we can reason forward. And so we’re kind of, you know, a collective path searching method. And it’s really fantastic.

> **译**：……而是因为我对我要告诉你的内容抱持谦逊。我向你展示我得出结论的步骤。然后你可以决定你是否相信我最终所说的话。所以我整天在会议中都在这样做。对我所有的员工，我都在不断地推演：“让我告诉你我是怎么看的。”然后我进行推理。这给了每个人插话并说“我不同意那部分”的机会。通过推理事情并让人们参与其中的好处在于，他们不必非得不同意你的最终结果。他们可以不同意你的推理步骤。他们可以把我拉向不同的方向，然后我们可以向前推进推理。所以我们有点像，你知道的，一个集体路径搜索方法。这真的很棒。

**Lex Fridman** [01:47:29](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6449s)：Yeah, you have this way about you of … When you’re explaining stuff, I can feel you actually reasoning on the spot about it with a constant open-mindedness where you could … I could feel like I could steer your thinking. And that’s a—that’s really beautiful that you’ve been able to maintain that after so many years of success, and pain. I think sometimes pain closes you down a bit. And I think to maintain-

> **译**：Lex Fridman：是的，你身上有一种……当你解释事情时，我能感觉到你实际上是在当场进行推理，并带着一种持续的开明心态，让你能够……我能感觉到我可以引导你的思维。经历了这么多年的成功和痛苦之后，你还能保持这一点，这真的是——真的很美妙。我认为有时候痛苦会让你稍微封闭自己。而我认为要保持——

**Jensen Huang** [01:47:57](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6477s)：Yeah. Tolerance for embarrassment, I think is…

> **译**：Jensen Huang：对。我觉得对出丑的容忍度是……

**Lex Fridman** [01:47:59](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6479s)：Yes, that’s… The tolerance… I mean, that’s a real thing. Is many years of embarrassing yourself. Even those meetings knowing that there’s people around you where you declared one idea and it was shown that that idea was wrong- … and be able to admit that and to grow from that. That’s not—that’s very difficult on a human level.

> **译**：Lex Fridman：是的，那是……这种容忍度……我的意思是，这真的很真实。那就是花很多年时间让自己出丑。甚至在那些会议上明知周围有人，而你提出了一个观点，结果证明那个观点是错的——然后能够承认这一点并从中成长。从人性的层面来说，这非常非常困难。

**Jensen Huang** [01:48:17](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6497s)：Yeah. Well, you know. They knew I was—they knew that recently my first job was cleaning toilets, so.

> **译**：Jensen Huang：对。嗯，你知道的。他们知道我是——他们知道不久前我的第一份工作是刷马桶，所以。

## Video games

**Lex Fridman** [01:48:25](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6505s)：I’m glad you maintained that same spirit of Denny’s, the work. I mean, that was beautiful. Your whole journey starting from Denny’s is a beautiful one. Let me ask you about video games. So I’m a big gaming fan. So I have to say thank you to NVIDIA for many years of incredible graphics.

> **译**：Lex Fridman：我很高兴你保持了当年在 Denny's 那种精神和工作态度。我的意思是，那太美妙了。你从 Denny's 开始的整个旅程是一段美妙的旅程。我想问你关于电子游戏的事。我是一个狂热的游戏玩家，所以我要感谢 NVIDIA 多年来带来的难以置信的图形。

**Jensen Huang** [01:48:47](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6527s)：By the way, GeForce is our still, to this day- … our number one marketing strategy. Right. People learn about NVIDIA while they’re in their teenage years. And then they go to college and they know who NVIDIA is and in the beginning it’s just, you know, playing Call of Duty, Fortnite. And then later they’re using CUDA, and then later they’re using NVIDIA and, you know, Blender and Dassault and Autodesk.

> **译**：Jensen Huang：顺便说一句，GeForce 至今仍然是我们的头号营销策略。没错。人们在青少年时期就了解了 NVIDIA。然后他们上了大学，知道了 NVIDIA 是谁，一开始，你知道的，就是玩《使命召唤》（Call of Duty）、《堡垒之夜》（Fortnite）。再后来，他们开始使用 CUDA，接着他们开始使用 NVIDIA，你知道的，还有 Blender、Dassault 和 Autodesk。

**Lex Fridman** [01:49:16](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6556s)：Yeah. I mean, I should say I mentioned to a friend that I’m talking with you. He said, “Oh, they make great gaming GPUs.”

> **译**：Lex Fridman：对。我的意思是，我应该说，我曾对一个朋友说我要和你交谈。他说：“哦，他们制造很棒的游戏 GPU。”

**Jensen Huang** [01:49:25](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6565s)：Yeah, exactly.

> **译**：Jensen Huang：对，完全正确。

**Lex Fridman** [01:49:26](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6566s)：It’s like-

> **译**：Lex Fridman：就像——

**Jensen Huang** [01:49:26](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6566s)：Exactly.

> **译**：Jensen Huang：完全正确。

**Lex Fridman** [01:49:27](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6567s)：You know, there’s more to it, but, yeah, people really love it. It really brought a lot of joy to a lot of people. The hardware really brings these worlds to life. There was some controversy around this with DLSS 5. Can you explain to me the drama around this? I guess people, the gamers online were concerned that it makes games look like AI slop. What do you think of this drama?

> **译**：Lex Fridman：你知道，事情远不止于此，但，是的，人们真的很喜欢它。它确实给很多人带来了很多快乐。硬件确实让这些世界变得栩栩如生。围绕这一点，DLSS 5 曾引发了一些争议。你能给我解释一下这背后的戏剧性吗?我猜网上的游戏玩家担心它会让游戏看起来像 AI 垃圾（AI slop）。你对这场争议怎么看？

**Jensen Huang** [01:49:56](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6596s)：Yeah. I think their perspective makes sense and I could see where they’re coming from, because I don’t love AI slop myself. You know, all of the AI-generated content increasingly looks similar and they’re all beautiful, and so I’m empathetic towards what they’re thinking. That’s just not what DLSS 5 is trying to do. I showed several examples of it. But DLSS 5 is 3D-conditioned, 3D-guided. It’s ground truth structure data guided. And so the artist determined the geometry. We are completely truthful to the geometry maintained in every single frame. It’s conditioned by the textures, the artistry of the artist. And so every single frame, it enhances but it doesn’t change anything.

> **译**：Jensen Huang：是的。我认为他们的视角是有道理的，我也能理解他们的想法，因为我自己也不喜欢 AI 垃圾。你知道，所有 AI 生成的内容越来越看起来千篇一律，而且它们都很漂亮，所以我对他们的想法感同身受。但这并不是 DLSS 5 想要做的。我展示了它的几个例子。但 DLSS 5 是受 3D 条件约束的、3D 引导的。它是以真实结构数据（ground truth structure data）为引导的。因此，艺术家决定了几何图形。我们完全忠实于在每一帧中保持的几何图形。它受纹理和艺术家的艺术手法的制约。因此，在每一帧中，它进行了增强，但并没有改变任何东西。

[01:50:55](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6655s) Now, the question is about enhancing. DLSS 5 also lets, because the system is open, you could train your own models to determine, and you could even in the future prompt it. You know, I want it to be a toon shader. I want it to look like this kind of, so you can give it even an example. And it would generate in the style of that, all consistent with the artistry, the style, the intent of the artist. And so all of that is done for the artist, so that they can create something that is more beautiful but still in the style that they want. I think that they got the impression that the games are gonna come out the way the games are, shipped the way they do, and then we’re gonna post-process it. That’s not what DLSS is intended to do.

> **译**：Now, the question is about enhancing. DLSS 5 also lets, because the system is open, you could train your own models to determine, and you could even in the future prompt it. You know, I want it to be a toon shader. I want it to look like this kind of, so you can give it even an example. And it would generate in the style of that, all consistent with the artistry, the style, the intent of the artist. And so all of that is done for the artist, so that they can create something that is more beautiful but still in the style that they want. I think that they got the impression that the games are gonna come out the way the games are, shipped the way they do, and then we’re gonna post-process it. That’s not what DLSS is intended to do.

[01:51:50](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6710s) DLSS is integrated with the artist, and so it’s about giving the artist the tool of AI, the tool of generative AI. They could decide not to use it, you know?

> **译**：DLSS 与艺术家深度集成，因此它是为艺术家提供 AI 工具、生成式 AI 工具。他们完全可以决定不使用它，你知道吗？

**Lex Fridman** [01:52:01](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6721s)：I think people are very sensitive to human faces. And we’re now living in this moment, which I think is a, is a beautiful one, which is people are sensitive to AI slop. It puts a mirror to ourselves to help us realize that what we seek is imperfections. What we seek is sometimes not perfect graphics. It helps us understand what we find compelling in the worlds we create. And that’s beautiful. And as long as it’s tools that help us create those worlds-

> **译**：Lex Fridman：我认为人们对人脸非常敏感。我们现在正生活在这个时刻，我认为这是一个美妙的时刻，那就是人们对 AI 垃圾很敏感。它像一面镜子照向我们，帮助我们认识到我们追求的是不完美。我们追求的有时并非完美的图形。它帮助我们理解我们在自己创造的世界中觉得引人入胜的是什么。这很美妙。只要这些工具能帮助我们创造那些世界——

**Jensen Huang** [01:52:28](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6748s)：Yeah, that’s right.

> **译**：Jensen Huang：对，没错。

**Lex Fridman** [01:52:28](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6748s)：… it’s wonderful.

> **译**：Lex Fridman：……那就太棒了。

**Jensen Huang** [01:52:29](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6749s)：That’s right. Yet, yet another tool, and they want the generative models to generate the opposite of photo real. Yeah, it’ll do that too. And so it’s just yet another tool. I think the gamers might also appreciate that in the last couple of years, we introduced skin shaders to the game developers. And many of those games have skin shaders that include subsurface scattering that make skin look more skin-like. And so the industries, you know, game developers are looking for more and more tools to express their art. And so this is just yet one more tool, and they get to decide what to use.

> **译**：Jensen Huang：没错。这只是又一个工具，他们希望生成式模型能够生成与照片级真实感相反的东西。是的，它也能做到这一点。所以它只是又一个工具。我想游戏玩家可能也会赞赏，在过去几年里，我们向游戏开发者引入了皮肤着色器（skin shaders）。其中许多游戏都包含带有次表面散射（subsurface scattering）的皮肤着色器，使皮肤看起来更像皮肤。因此，各行各业——你知道，游戏开发者正在寻找越来越多的工具来表达他们的艺术。所以这只是又一个工具，他们可以决定如何使用。

**Lex Fridman** [01:53:16](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6796s)：Ridiculous question. What do you think is the greatest or most influential game ever made? Maybe from NVIDIA’s perspective?

> **译**：Lex Fridman：一个荒谬的问题。你认为有史以来最伟大或最具影响力的游戏是什么？也许从 NVIDIA 的角度来看？

**Jensen Huang** [01:53:24](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6804s)：Doom.

> **译**：Jensen Huang：毁灭战士（Doom）。

**Lex Fridman** [01:53:25](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6805s)：Doom, unquestionably. That was the start of the 3D.

> **译**：Lex Fridman：毫无疑问是《毁灭战士》。那是 3D 时代的开端。

**Jensen Huang** [01:53:28](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6808s)：I would say Doom, from an art, the intersection of the cultural implication as well as the industry, turning a PC into a gaming device. That was a very important moment. Now, of course, flight simulation companies were before it. And but they just didn’t have the popularity that Doom did to have made the industry turn the PC from an office automation tool into a personal computer for families and gamers and things like that. And so Doom was really impactful there. From an actual game technology perspective, I would say Virtua Fighter. And so we’re great friends with both of them, you know?

> **译**：Jensen Huang：我会说是《毁灭战士》，从艺术、文化内涵的交集以及整个行业来看，它将个人电脑变成了一个游戏设备。那是一个非常重要的时刻。当然，飞行模拟公司在那之前就有了，但它们没有《毁灭战士》那样的普及度，无法推动整个行业将 PC 从办公自动化工具转变为面向家庭、游戏玩家等的个人电脑。因此，《毁灭战士》在那方面产生了巨大的影响。从实际的游戏技术角度来看，我会说是《VR 战士》（Virtua Fighter）。所以我们和他们双方都是很好的朋友，你知道的。

**Lex Fridman** [01:54:07](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6847s)：And then there’s games more recently—I mean, Cyberpunk 2077, really nice GPU-accelerated graphics. Like-

> **译**：Lex Fridman：然后还有更新的游戏——我的意思是，《赛博朋克 2077》（Cyberpunk 2077），非常棒的 GPU 加速图形。就像——

**Jensen Huang** [01:54:16](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6856s)：Fully ray traced.

> **译**：Jensen Huang：完全光线追踪。

**Lex Fridman** [01:54:17](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6857s)：Fully ray traced. Also, I like, I personally, I’m a huge fan of Skyrim, Elder Scrolls, and the, you know, it’s, it’s been released a long, long time ago, but people release mods and-

> **译**：Lex Fridman：完全光线追踪。另外，我喜欢，我个人是《上古卷轴：天际》（Skyrim, Elder Scrolls）的超级粉丝，而且，你知道的，它是很久很久以前发布的，但人们会发布各种模组（mods）并——

**Jensen Huang** [01:54:29](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6869s)：We love mods.

> **译**：Jensen Huang：我们爱模组。

**Lex Fridman** [01:54:30](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6870s)：… they create these inc- I mean, it’s like a different game and it just allows me to replay the game over and over. It makes you realize that you can re-experience in a totally new way the world you already love. So-

> **译**：Lex Fridman：……他们创造了这些令人难以置信的——我的意思是，这就像一款不同的游戏，它只是让我能够一遍又一遍地重玩这款游戏。它让你意识到，你可以用一种全新、完全不同的方式重新体验你已经热爱的世界。所以——

**Jensen Huang** [01:54:45](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6885s)：That’s right.

> **译**：Jensen Huang：没错。

**Lex Fridman** [01:54:45](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6885s)：… I do that all the time. One of my favorite things is just walk across Skyrim.

> **译**：Lex Fridman：……我一直都在这么做。我最喜欢的事情之一就是漫步在《天际》中。

**Jensen Huang** [01:54:48](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6888s)：We created this thing called RTX Mod. Yeah, it’s a modding tool.

> **译**：Jensen Huang：我们创造了一个叫做 RTX Mod 的东西。是的，这是一个模组工具。

**Lex Fridman** [01:54:53](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6893s)：Awesome.

> **译**：Lex Fridman：太棒了。

**Jensen Huang** [01:54:53](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6893s)：It allows the community to inject the latest technology into an old game.

> **译**：JensenHuang：它允许社区将最新技术注入到老游戏当中。

**Lex Fridman** [01:55:00](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6900s)：Of course, like what makes a great video game is not just graphics, it’s also story and character development, but-

> **译**：Lex Fridman：当然，造就伟大电子游戏的不仅是图形，还有故事和角色塑造，但是——

## AGI timeline

**Jensen Huang** [01:55:06](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6906s)：That’s right

> **译**：Jensen Huang：没错。

**Lex Fridman** [01:55:06](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6906s)：… beautiful graphics can add to the immersion. The feeling like it’s another place you’re transported to. Ah, what you said, I think accurately, that the AGI timeline question rests on your definition of AGI. So let’s, let me ask you about possible timelines here. Let’s, this ridiculous definition perhaps of what AGI is, but an AI system that’s able to essentially do your job. So, run, no, start, grow, and run a successful technology company that’s worth-

> **译**：Lex Fridman：……美丽的图形可以增强沉浸感。那种仿佛被传送到另一个地方的感觉。啊，你刚才说的很准确，关于 AGI 时间表的问题取决于你对 AGI 的定义。所以，让我问问你关于这里可能的具体时间表。让我们假设一个对 AGI 的荒谬定义，但一个能够本质上胜任你工作的 AI 系统。也就是，运营、不，是创立、成长并运营一家价值——

**Jensen Huang** [01:55:52](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6952s)：A good one or a one?

> **译**：Jensen Huang：是一家优秀的公司还是一家普通的公司？

**Lex Fridman** [01:55:54](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6954s)：No. It has to be worth more than a billion, more than a billion dollars. So, you know, you know how hard it is to do all those components. So, how far are we away from that? So, we’re talking about Open-Claude that does all the incredibly complex stuff that are required to, first of all, innovate, to find customers, to sell to them, to manage, to build a team of some agents, some humans, all that kind of stuff. Is this five, 10, 15, 20 years away?

> **译**：莱克斯·弗里德曼：不。它的价值必须超过10亿美元，超过10亿美元。所以，你知道，你知道完成所有这些组件有多难。那么，我们距离那一步还有多远？所以，我们谈论的是能够完成所有极其复杂任务的Open-Claude，这些任务首先是创新、寻找客户、向他们销售、管理、组建一个由一些智能体和一些人类等组成的团队。这距离我们还有5年、10年、15年还是20年？

**Jensen Huang** [01:56:31](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6991s)：I think it’s now. I think we’ve achieved AGI.

> **译**：黄仁勋：我认为就是现在。我认为我们已经实现了通用人工智能（AGI）。

**Lex Fridman** [01:56:35](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6995s)：Do you think you could have a company run by an AI system like this?

> **译**：莱克斯·弗里德曼：你认为可以由这样一个人工智能系统来运营一家公司吗？

**Jensen Huang** [01:56:37](https://www.youtube.com/watch?v=vif8NQcjVf0&t=6997s)：Possible, and the reason for that is this. You said a billion, and you didn’t say forever. And so for example… It is not out of the question that a Claude was able to create a web service, some interesting little app that all of a sudden, you know, a few billion people used for 50 cents, and then it went out of business again shortly after. Now, we saw a whole bunch of those type of companies during the internet era, and most of those websites were not anything more sophisticated than what Open-Claude could generate today.

> **译**：Jensen Huang：完全有可能，原因就在于此。你提到了10亿美元，但你没说要永远维持下去。举个例子……Claude完全有可能创造出一个网络服务，某个有趣的小应用，突然之间，你知道的，几十亿人用了它50美分，然后不久之后它又倒闭了。我们在互联网时代见过一大批这种类型的公司，而且大多数网站的复杂程度并不比今天Open-Claude所能生成的要高。

**Lex Fridman** [01:57:20](https://www.youtube.com/watch?v=vif8NQcjVf0&t=7040s)：Interesting. Achieve virality and monetize that virality.

> **译**：莱克斯·弗里德曼：有意思。实现病毒式传播并将其变现。

**Jensen Huang** [01:57:23](https://www.youtube.com/watch?v=vif8NQcjVf0&t=7043s)：Yeah. It’s just that I don’t know what it is, but I couldn’t have predicted any of those companies at the time either, you know? And –

> **译**：黄仁勋：是的。只是我不知道那具体会是什么，但我当时也没法预测那些公司中的任何一家，你知道的？而且——

## Future of programming

**Lex Fridman** [01:57:30](https://www.youtube.com/watch?v=vif8NQcjVf0&t=7050s)：You’re gonna get a lot of people excited with that statement.

> **译**：莱克斯·弗里德曼：你这话会让很多人兴奋不已。

**Jensen Huang** [01:57:32](https://www.youtube.com/watch?v=vif8NQcjVf0&t=7052s)：Yeah, no. Yeah.

> **译**：黄仁勋：是的，没错。是的。

**Lex Fridman** [01:57:33](https://www.youtube.com/watch?v=vif8NQcjVf0&t=7053s)：It’s like, what do you mean? I can just launch an agent and make a lot of money.

> **译**：莱克斯·弗里德曼：这就好比，你是什么意思？我只要启动一个智能体就能赚大钱。

**Jensen Huang** [01:57:38](https://www.youtube.com/watch?v=vif8NQcjVf0&t=7058s)：Well, by the way, it’s happening right now, right? You know that when you go to China you’re gonna see, you’re gonna see a whole bunch of people teaching their, getting their Claudes to try to go out and look for jobs and, you know, do work, make money. And I’m not, I’m not actually… I wouldn’t be surprised if some social thing happened or somebody created a digital influencer, super, super cute, or some social application that, you know, feeds your little Tamagotchi or something like that, and it become out of the blue an instant success. A lot of people use it for a couple of months and it kind of dies away. Now, the odds of 100,000 of those agents building NVIDIA is zero percent.

> **译**：Jensen Huang：嗯，顺便说一句，这不正在发生吗？你知道，当你去中国时，你会看到，你会看到一大群人在教他们的Claude，让它们的Claude去寻找工作、进行劳动、赚钱。而且我不是，其实我……如果有某种社交现象发生，或者有人创造了一个超级无敌可爱的数字网红，或者某种社交应用，比如用来喂养你的小电子宠物之类的，然后它出其不意地获得了即时成功，我也不会感到惊讶。很多人用了几个月，它就渐渐消亡了。现在，这十万个智能体中有任何一个能打造出NVIDIA的几率为零。

[01:58:28](https://www.youtube.com/watch?v=vif8NQcjVf0&t=7108s) And then, and then the one part that I will, I won’t do and I wanna make sure we all do, is to recognize that people are really worried about their jobs. And I just want to remind them that the purpose of your job and the tasks and tools that you use to do your job are related, not the same. I’ve been doing my job for 33 years. I’m the longest running tech CEO in the world, 34 years. And the tools that I’ve used to do my job has changed continuously in the last 34 years, and sometimes quite dramatically, you know, over the course of a couple, two, three years. And the one story that I really wanna make sure that everybody hears is the story that the first job that computer scientists said, AI researchers said was gonna go away was radiology.

> **译**：然后，还有一点，我不会做、并且我想确保我们所有人都做到的是：认识到人们真的很担心自己的工作。我只是想提醒大家，你的工作的目的，和你用来完成工作的任务与工具是相关的，但并不是同一回事。我已经做这份工作33年了。我是世界上任职时间最长的科技公司CEO，34年。在我做这份工作的过去34年里，我使用的工具一直在不断变化，有时甚至相当剧烈，你知道的，就在短短两、三年内。我最想确保每个人听到、也是我最想分享的故事是：计算机科学家、AI研究人员曾断言第一个会消失的工作是放射科医生。

[01:59:25](https://www.youtube.com/watch?v=vif8NQcjVf0&t=7165s) Because computer vision was going to achieve superhuman levels, and it did. CV… Computer vision was superhuman in 2019, 20, maybe maybe a little bit later, 2020?

> **译**：因为计算机视觉将达到超人类水平，而它确实做到了。计算机视觉在2019年、20年，也许稍微晚一点，比如2020年，就已经是超人类的了？

[01:59:39](https://www.youtube.com/watch?v=vif8NQcjVf0&t=7179s) Okay? And so it’s been a long time since computer vision has been superhuman. And so the prediction was radiologists would go away because studying radiology scans was a thing of the past. AI will do that. Well, they were absolutely right. Computer vision is completely superhuman. Every radiology platform and package today is driven by AI, and yet the number of radiologists grew. And so the question is why? And we now have a shortage of radiologists in the world. And so, one, the alarmist warning went too far and it scared people from doing this profession that is so important to society. And so it did harm. Now, why was it wrong? The reason why is because the purpose of a radiologist, the purpose is to diagnose disease and help patients and doctors diagnose disease.

> **译**：对吧？所以计算机视觉达到超人类水平已经是很久以前的事了。因此当时的预测是放射科医生将不复存在，因为研究放射学扫描片已成过去式。AI会代劳。嗯，他们完全猜对了。计算机视觉完全超越了人类。如今的每一个放射学平台和软件包都由AI驱动，然而，放射科医生的数量却在增长。所以问题是为什么？而现在我们世界上反而出现了放射科医生短缺。因此，一方面，危言耸听的警告走得太远了，它吓得人们不敢从事这个对社会如此重要的职业。所以它造成了危害。那么，为什么当时的预测是错的？原因在于，放射科医生的目的是诊断疾病，其目的是帮助患者和医生诊断疾病。

[02:00:38](https://www.youtube.com/watch?v=vif8NQcjVf0&t=7238s) And because we’re able to study scans so much faster now, you could study more scans, you could diagnose better, you could in-patient faster, you can see people more. The hospitals are making more money. You have more patients in the hospital. You need more radiologists. I mean, the amazing thing is, it’s so obvious this was gonna happen. The number of software engineers at NVIDIA is gonna grow, not decline. And the reason for that is because the purpose of a software engineer and the task of a software engineer coding are related, not the same. I wanted my software engineers to solve problems. I didn’t care how many lines of code they wrote, you know? But their job, their purpose of their job didn’t change.

> **译**：而且由于我们现在能以快得多的速度研究扫描片，你可以研究更多的扫描片，你可以做出更好的诊断，你可以更快地让病人住院，你可以看诊更多的人。医院赚了更多的钱。医院里有了更多的病人。你需要更多的放射科医生。我的意思是，最神奇的是，这件事的发生是如此显而易见。NVIDIA的软件工程师数量将会增长，而不是减少。原因就在于，软件工程师的目的与软件工程师写代码的任务是相关的，但并非同一回事。我希望我的软件 engineers（工程师）去解决问题。我不在乎他们写了多少行代码，你知道的？但他们的工作、他们工作的目的并没有改变。

[02:01:25](https://www.youtube.com/watch?v=vif8NQcjVf0&t=7285s) Solving problems, working as a team, diagnosing problems, evaluating the result, looking for new problems to solve, innovation, connecting dots. You know, none of that stuff is gonna go away.

> **译**：解决问题、团队协作、诊断问题、评估结果、寻找新的待解问题、创新、将各种线索串联起来。你知道的，所有这些东西都不会消失。

**Lex Fridman** [02:01:39](https://www.youtube.com/watch?v=vif8NQcjVf0&t=7299s)：Do you think it’s possible that… Let’s even take coding. Do you think the number of programmers in the world might increase, not decrease?

> **译**：莱克斯·弗里德曼：你认为有没有可能……我们甚至以编程为例。你认为世界上程序员的数量不仅不会减少，反而可能会增加吗？

**Jensen Huang** [02:01:45](https://www.youtube.com/watch?v=vif8NQcjVf0&t=7305s)：Yes. And the reason for that is this. What is the definition of coding? I believe it is… The definition of coding, as of today, is simply specifying, specification, and maybe if you want to be rather directive, you could even give it an architecture of the software that you wanted to write. So the question is, how many people could do that? Describe a specification for a computer to go… telling the computer what to go build. How many people? I think we just went from 30 million to probably 1 billion. And so every carpenter in the future will be a coder, except a carpenter with AI is also an architect. They’ve just increased the value that they could deliver to the customer. Their artistry just elevated tremendously.

> **译**：黄仁勋：是的。原因就在于此。什么是编程的定义？我认为它是……截至今天，编程的定义仅仅是规范说明（specification），也许如果你想更有指导性一点，你甚至可以给出你想要编写的软件的架构。所以问题是，有多少人能做到这一点？描述让计算机去执行的规范……告诉计算机去构建什么。有多少人？我认为我们刚刚从3000万增加到了可能10亿。因此未来的每一个木匠都将是一名程序员，只不过拥有AI的木匠同时也是架构师。他们只是大大提升了他们能够为客户提供的价值。他们的艺术性得到了无比巨大的提升。

[02:02:43](https://www.youtube.com/watch?v=vif8NQcjVf0&t=7363s) I believe that every accountant is, you know, also your financial analyst, also your financial advisor. So, all of these professions have just been elevated… and if I were a carpenter, I see AI, I would just completely go berserk. You know, the services I can bring to my clients if I were a plumber, completely go berserk.

> **译**：我相信每一位会计师，你知道的，同时也是你的财务分析师，也是你的财务顾问。因此，所有这些职业都得到了提升……如果我是一名木匠，我看到了AI，我会彻底疯狂。你知道的，如果我是一名水管工，我能为客户带来的服务将会彻底疯狂。

**Lex Fridman** [02:03:04](https://www.youtube.com/watch?v=vif8NQcjVf0&t=7384s)：And the, the people that are currently programmers and software engineers, I think they’re at the cutting edge of understanding intuitively how to communicate with the agents using natural language in order to design the best kind of software.

> **译**：莱克斯·弗里德曼：而那些目前是程序员和软件工程师的人，我认为他们正处于直观理解如何利用自然语言与智能体进行沟通以设计出最好软件的最前沿。

**Jensen Huang** [02:03:20](https://www.youtube.com/watch?v=vif8NQcjVf0&t=7400s)：That’s right, exactly.

> **译**：黄仁勋：完全正确，正是如此。

**Lex Fridman** [02:03:20](https://www.youtube.com/watch?v=vif8NQcjVf0&t=7400s)：So over time they’ll converge, but I think there’s still value in getting, I think learning how to program, like learning what programming languages are. The old kind of programming, what are good practices for programming languages, what are design principles for programming-

> **译**：莱克斯·弗里德曼：所以随着时间的推移，它们会融合，但我认为学习编程仍然有价值，比如了解编程语言是什么。那种旧式的编程，对于编程语言什么是好的实践，对于……的 DESIGN PRINCIPLES（设计原则）是什么——

**Jensen Huang** [02:03:39](https://www.youtube.com/watch?v=vif8NQcjVf0&t=7419s)：That’s right

> **译**：黄仁勋：没错

**Lex Fridman** [02:03:40](https://www.youtube.com/watch?v=vif8NQcjVf0&t=7420s)：… Languages for large software systems?

> **译**：莱克斯·弗里德曼：……大型软件系统的语言？

**Jensen Huang** [02:03:43](https://www.youtube.com/watch?v=vif8NQcjVf0&t=7423s)：And the reason for that, Lex, and you know, as you’re saying for the audience, I think the goal of, the goal of specification, the artistry of specification, the goal and the artistry of it is going to depend on what problem you’re trying to solve. When I’m thinking, when I’m thinking about giving the company strategies and formulating corporate directions and things that we should do, I describe it at a level that is sufficiently specific that people generally understand the direction and it’s actionable. It’s specific enough that they can take action on it, but I under-specify it on purpose, so that enables 43,000 amazing people to make it even better than I imagined.

> **译**：黄仁勋：原因就在于此，莱克斯，你知道的，正如你对观众所说的那样，我认为规范的目标、规范的艺术性，其目标和艺术性将取决于你试图解决什么问题。当我在思考、当我考虑为公司制定战略、规划企业发展方向以及我们应该做的事情时，我将其描述到这样一个具体的程度：人们普遍能理解这个方向并且它是可执行的。它足够具体，以至于他们可以据此采取行动；但我故意对其进行“欠规范化”（under-specify），这样就能让4万3千名优秀的人把它做得比我想象的还要好。

[02:04:36](https://www.youtube.com/watch?v=vif8NQcjVf0&t=7476s) And so when I’m working with engineers and when I’m working with people, I think about who, what problem am I trying to solve? Who am I working with? And the level of specification, the level of architecture definition relates to that. And so everybody’s going to have to learn how, where in the spectrum of coding they want to be. Writing a specification is coding. And so you might decide to be quite prescriptive because there’s a very specific outcome you’re looking for. You might decide that, you know, this is an area you want to be much more exploratory, and so you might under-specify and enable you to go back and forth with the AI to even push your own boundaries of creativity. And so this artistry of where you are in the spectrum, this is the future of coding.

> **译**：因此，当我与工程师共事、与其他人共事时，我会思考：我究竟在尝试解决什么问题？我在和谁共事？规范的层级、架构定义的层级都与此息息相关。因此，每个人都必须学习自己希望处于编程谱系的哪个位置。编写规范本身就是编程。所以你可能会决定写得非常具有规范性，因为你追求的是非常特定的结果；你也可能会决定这是一个需要更多探索的空间，因此你可能会采取较松散的规范，从而能够与人工智能来回互动，甚至突破自己创造力的边界。因此，这种关于你身处谱系哪个位置的艺术感，正是编程的未来。

**Lex Fridman** [02:05:31](https://www.youtube.com/watch?v=vif8NQcjVf0&t=7531s)：But just to linger on it outside of coding, I think a lot of people, rightfully so, are worried about their jobs, have a lot of anxiety about their jobs, especially in the white-collar sector. I don’t think any of us know what to do with tumultuous times that always come when automations and new technology arrives. And I just… First of all, I think we all need to have compassion and the responsibility to feel sort of the burden of what the actual suffering feels like for individual people and families that lose their job. I think whenever you have transformative technology like that’s coming with artificial intelligence, there’s going to be a lot of pain, and I don’t know what to do about that pain.

> **译**：Lex Fridman：不过，抛开编程不谈，我认为许多人理所当然地对自己的工作感到担忧，对工作充满焦虑，尤其是白领阶层。每当自动化和新技术到来时，随之而来的动荡期总是让人不知所措，我想我们谁也不知道该如何应对。首先，我认为我们都需要怀有同情心，并且有责任去体会那些失去工作的个人和家庭所承受的痛苦。我认为，每当人工智能带来这种颠覆性技术时，都会伴随着巨大的痛苦，而我不知道该如何解决这种痛苦。

[02:06:21](https://www.youtube.com/watch?v=vif8NQcjVf0&t=7581s) Hopefully, it creates much more opportunities for those same people for the same kind of job as the tooling evolves and makes them more productive and makes them more fun, hopefully, as it does in the programming. I have been having so much fun programming, I have to say. Like, I’ve never had this much fun. So hopefully it makes their job, automates the boring parts and makes the creative parts the ones that the human beings are responsible for. But still there’s going to be a lot of pain and suffering.

> **译**：但愿随着工具的演进，能为这些人创造出更多、同等类型的工作机会，让他们更具生产力，并且就像在编程中一样，让工作变得更有趣。我必须说，我编程时感到太开心了，从来没有这么开心过。所以希望它能让人们的工作自动化掉无聊的部分，而将充满创意的部分留给人类负责。不过，仍然会存在许多痛苦与煎熬。

**Jensen Huang** [02:06:51](https://www.youtube.com/watch?v=vif8NQcjVf0&t=7611s)：So my first recommendation before… And this is now how I deal with anxiety. In fact, we just talked about it earlier. Enormous anxiety about the future, enormous anxiety about the pressure, enormous anxiety about uncertainty, I first break it down, and then I’m gonna tell myself, “Okay, there are some things you can do something about, there’s some things you can’t do anything about. But for the stuff that you can do something about, let’s reason, reason about it and let’s go do it.”

> **译**：Jensen Huang：所以，在我做决定之前——这也是我应对焦虑的方式。事实上，我们刚才也谈到过这一点。面对对未来的巨大焦虑、对压力的巨大焦虑、对不确定性的巨大焦虑，我首先将其进行拆解，然后我会告诉自己：“好了，有些事情你是可以采取行动的，有些事情你是无法改变的。但对于那些你能采取行动的事情，让我们理性思考，然后付诸行动。”

[02:07:20](https://www.youtube.com/watch?v=vif8NQcjVf0&t=7640s) If we were to hire a new college graduate today, and I have a choice between two, one that has no clue what AI is and one that is expert in using AI, I would hire the one who’s expert in using AI. If I had an accountant, a marketing person, the one that is expert in using AI, supply chain, customer service, a salesperson, business development, a lawyer, I would hire the one who is expert in using AI. And so I would advise that every college student, every teacher should encourage their student to go use AI. Every college student should graduate and be an expert in AI. And everybody, if you’re a carpenter, if you’re an electrician, go use AI. Go see what it can do to transform your current job, elevate yourself.

> **译**：如果我们今天招聘一名应届大学毕业生，而在两人之间进行选择：一个对人工智能一无所知，另一个是使用人工智能的专家，我会选择录用那个精通人工智能的人。如果我需要会计、市场营销人员、精通人工智能的供应链人才、客户服务人员、销售人员、业务拓展人员、律师，我都会选择精通人工智能的人。因此，我建议每一位大学生、每一位老师都应该鼓励学生去使用人工智能。每一位大学生毕业时都应该成为人工智能专家。无论你是木匠还是电工，每个人都应该去使用人工智能，去看看它如何改变你的当前工作，从而提升自我。

[02:08:21](https://www.youtube.com/watch?v=vif8NQcjVf0&t=7701s) If I were a farmer, I would absolutely use AI. If I were a pharmacist, I would use AI. I wanna see how, what it could do to elevate my job so that I could be the innovator to revolutionize this industry myself. And so that would be the first thing that I would do. And then I would also help them… It is the case that the technology will dislocate and will eliminate many tasks. And because it will automate it, if your job is the task—then you’re very highly going to be disrupted. If your job’s purpose includes you, certain tasks- … then it’s vital that you go learn how to use AI to automate those tasks. And then there’s the world of spectrum in between.

> **译**：如果我是个农民，我绝对会使用人工智能。如果我是个药剂师，我会使用人工智能。我想看看它如何提升我的工作，让我能够成为自己去革新这个行业的创新者。所以这是我会做的第一件事。其次，我也想帮助他们……技术的确会造成岗位变迁并消除许多任务。正因为它是自动化的，如果你的工作仅仅是一项任务，那么你将极大地受到冲击。如果你的工作目的包含了你以及某些特定任务……那么至关重要的一点是，去学习如何利用人工智能将这些任务自动化。当然，介于两者之间还有广阔的谱系。

**Lex Fridman** [02:09:14](https://www.youtube.com/watch?v=vif8NQcjVf0&t=7754s)：And by the way, the beautiful thing about AI, so the chatbot versions, is you can break down… You have anxiety and you can break down the problem by talking to it. Like, I’ve recently… It’s really just incredible how much you can think through your life’s problems, and through… And I don’t mean, like, therapy problems. I mean, like, very practically, “Okay, I’m worried about my…” Literally, “I’m worried about my job. What are the skills? What are the steps I need to take?” How do I get better at AI?” Everything you just said, you could literally ask and it’s going to give you- … a point-by-point plan. I mean, it’s just a great life coach, period. This-

> **译**：Lex Fridman：顺便说一句，人工智能（比如聊天机器人版本）的美妙之处在于你可以进行拆解……当你感到焦虑时，可以通过与它对话来拆解问题。比如我最近发现……通过它来思考生活中的问题，真的是不可思议。我指的不是那种心理治疗意义上的问题，而是非常实际的层面，比如：“好吧，我担心我的……”字面意义上的，“我担心我的工作。我需要掌握哪些技能？需要采取哪些步骤？”“我该如何提高人工智能的使用水平？”你刚才说的所有东西，你完全都可以去询问它，它会给你提供一份逐条的计划。我的意思是，它绝对是一个伟大的生活教练，句号。这个——

**Jensen Huang** [02:09:51](https://www.youtube.com/watch?v=vif8NQcjVf0&t=7791s)：I don’t know how to use AI, and the AI goes, “Well, let me show you.”

> **译**：Jensen Huang：如果你说“我不知道怎么用人工智能”，人工智能就会回答：“好的，我来教你。”

**Lex Fridman** [02:09:54](https://www.youtube.com/watch?v=vif8NQcjVf0&t=7794s)：Exactly. It’s very meta, but it’s- It’s kind of incredible. So people definitely should-

> **译**：Lex Fridman：正是如此。这非常元认知，但却……简直不可思议。所以人们绝对应该——

**Jensen Huang** [02:10:00](https://www.youtube.com/watch?v=vif8NQcjVf0&t=7800s)：You can’t walk up to Excel and say, “I don’t know how to use Excel.”

> **译**：Jensen Huang：你可没法走到 Excel 面前说：“我不知道怎么用 Excel。”

**Lex Fridman** [02:10:02](https://www.youtube.com/watch?v=vif8NQcjVf0&t=7802s)：Exactly.

> **译**：Lex Fridman：完全正确。

**Jensen Huang** [02:10:02](https://www.youtube.com/watch?v=vif8NQcjVf0&t=7802s)：You’re done.

> **译**：Jensen Huang：那就没戏了。

**Lex Fridman** [02:10:03](https://www.youtube.com/watch?v=vif8NQcjVf0&t=7803s)：I mean, that’s really what AI has done for me in all walks of life, is that initial friction of being a beginner of using a thing for the first time. I can literally ask about any single thing, “What are the first steps I need to take?”

> **译**：Lex Fridman：我的意思是，人工智能在我生活的方方面面真正做到的，就是消除了初学某种事物时的那种初始摩擦。对于任何单一的事情，我都可以直接询问：“我需要采取的第一步是什么？”

**Jensen Huang** [02:10:16](https://www.youtube.com/watch?v=vif8NQcjVf0&t=7816s)：That’s right.

> **译**：Jensen Huang：正是如此。

**Lex Fridman** [02:10:17](https://www.youtube.com/watch?v=vif8NQcjVf0&t=7817s)：And that handholding that it does, removing the friction of all the experiences that the world offers is… You know, like I mentioned to you offline, you mentioned, “I’m going to China and Taiwan.”

> **译**：Lex Fridman：它所提供的这种手把手引导，消除了世界上各种新体验所带来的摩擦，这……你知道的，就像我之前线下跟你提过的，你曾提到：“我要去中国大陆和台湾地区。”

**Jensen Huang** [02:10:30](https://www.youtube.com/watch?v=vif8NQcjVf0&t=7830s)：So awesome.

> **译**：Jensen Huang：太棒了。

**Lex Fridman** [02:10:31](https://www.youtube.com/watch?v=vif8NQcjVf0&t=7831s)：Just ask, “Where do I-“

> **译**：Lex Fridman：只需问一句：“我去哪儿——”

**Jensen Huang** [02:10:31](https://www.youtube.com/watch?v=vif8NQcjVf0&t=7831s)：So excited for you.

> **译**：Jensen Huang：为你感到兴奋。

**Lex Fridman** [02:10:32](https://www.youtube.com/watch?v=vif8NQcjVf0&t=7832s)：“Where do I… What do…” “You know, where do I go? How do I…” All of those questions- … immediately answered, and it’s beautiful.

> **译**：Lex Fridman：：“我去哪儿……该做什么……”“你知道的，我该去哪里？我该怎么做……”所有这些问题都会得到立即解答，这种感觉太美妙了。

**Jensen Huang** [02:10:37](https://www.youtube.com/watch?v=vif8NQcjVf0&t=7837s)：Well, when you go to Taiwan, just ask AI… “What are Jensen’s favorite restaurants in Taiwan?” And it’ll actually-

> **译**：Jensen Huang：嗯，当你去台湾地区时，只要问人工智能：“詹森在台湾地区最喜欢哪些餐厅？”它其实会——

**Lex Fridman** [02:10:45](https://www.youtube.com/watch?v=vif8NQcjVf0&t=7845s)：You don’t know?

> **译**：Lex Fridman：你不知道吗？

**Jensen Huang** [02:10:45](https://www.youtube.com/watch?v=vif8NQcjVf0&t=7845s)：Oh, yeah.

> **译**：Jensen Huang：哦，知道的。

**Lex Fridman** [02:10:46](https://www.youtube.com/watch?v=vif8NQcjVf0&t=7846s)：Is it accurate? Okay. All right.

> **译**：Lex Fridman：准确吗？好吧，行吧。

**Jensen Huang** [02:10:47](https://www.youtube.com/watch?v=vif8NQcjVf0&t=7847s)：It’s all over Taiwan.

> **译**：Jensen Huang：台湾地区到处都是。

**Lex Fridman** [02:10:50](https://www.youtube.com/watch?v=vif8NQcjVf0&t=7850s)：Well, you’re a rockstar over there. And like we also mentioned offline, maybe our paths will cross, which would be really wonderful in computing.

> **译**：Lex Fridman：好吧，你在那边可是大红人。正如我们在线下也提到过的，也许我们的道路会交汇，这在计算领域将是一件非常美妙的事情。

**Jensen Huang** [02:10:58](https://www.youtube.com/watch?v=vif8NQcjVf0&t=7858s)：COMPUTEX. NVIDIA GTC Taiwan.

> **译**：Jensen Huang：台北国际电脑展（COMPUTEX）。NVIDIA 台湾 GTC 大会。

## Consciousness

**Lex Fridman** [02:11:01](https://www.youtube.com/watch?v=vif8NQcjVf0&t=7861s)：Do you think there’s some things about human nature, about human consciousness that is fundamentally non-computational? Maybe something a chip, no matter how powerful, can never replicate?

> **译**：Lex Fridman：你认为人性中、人类意识中是否存在某些根本上是非计算性的东西？也许是无论芯片多么强大也永远无法复制的东西？

**Jensen Huang** [02:11:18](https://www.youtube.com/watch?v=vif8NQcjVf0&t=7878s)：I don’t know if the chip will ever get nervous. And that’s the, you know, of course, the conditions by which that causes anxiety or nervousness or whatever emotion. I believe that AI will be able to recognize those and understand those. I don’t think my chips will feel those. And therefore, the… How that anxiety, how that feeling, how that excitement, how that, how that, you know… All of those feelings manifest in human performance. For example, extremely amazing human performance, athletic performance, you know, average or lesser than average. That entire spectrum of human performance that comes out of exactly the same circumstances for different people, manifesting a different outcome, manifesting a different performance.

> **译**：Jensen Huang：我不知道芯片是否会感到紧张。当然，这正是引发焦虑、紧张或其他任何情绪的条件。我相信人工智能能够识别并理解这些情绪。但我认为我的芯片感受不到这些。因此……这种焦虑、这种感觉、这种兴奋、所有这些感觉是如何在人类的表现中体现出来的——例如极其惊艳的人类表现、运动表现、平均水平或是低于平均水平的表现。人类表现的整个谱系在面对完全相同的环境时，会在不同的人身上体现出不同的结果、不同的表现。

[02:12:15](https://www.youtube.com/watch?v=vif8NQcjVf0&t=7935s) I don’t think there’s anything about anything that we’re building that would suggest that two different computers being presented with all of exactly the same context would perfo- Of course, it would produce statistically different outcomes, but it’s not because it felt different.

> **译**：Jensen Huang：我不认为我们正在构建的任何东西有任何迹象表明，两台面对完全相同上下文的计算机在表现时……当然，它们会产生统计学上不同的结果，但那并不是因为它们有了不同的感受。

**Lex Fridman** [02:12:34](https://www.youtube.com/watch?v=vif8NQcjVf0&t=7954s)：Yeah, the subjective… Boy, there’s something truly special about the subjective experience that we humans feel. Like I mentioned to you, I was pretty nervous talking to you. Like I mentioned to you, that, the hope, the fear, the anxiety, and just life itself, the richness of life. How amazing everything is. How deeply we fall in love, how deeply our hearts get broken, how afraid we are of death and how much pain we feel when our loved ones pass away. All of that, the whole thing. I know it’s very hard to- … think AI being able to… A computational device being able to do that. But there’s so many mysteries about this whole thing that we’re yet to uncover, that I am open to be surprised. I’ve been surprised a lot over the past-

> **译**：莱克斯·弗里德曼：对，主观……天哪，我们人类所感受到的主观体验确实有一种真正特殊的东西。就像我向你提到的那样，和你说话时我其实挺紧张的。就像我向你提到的，那种希望、恐惧、焦虑，以及生命本身，生命的丰富性。一切是多么令人惊叹。我们陷入爱河是多么深，我们的心碎是多么彻底，我们对死亡是多么恐惧，当挚爱离去时我们感到的痛苦又是多么剧烈。所有这一切，整个过程。我知道这很难让——……想象人工智能能够做到这一点。但是关于我们尚未揭开的这一切，有太多的神秘之处，以至于我持开放态度，愿意去迎接惊喜。在过去……几周和几年里，我已经被惊艳过很多次了。

[02:13:23](https://www.youtube.com/watch?v=vif8NQcjVf0&t=8003s) … few months and few years. Scaling can create some incredible miracles in the space of intelligence. It has been truly marvelous to watch, so I’m open to surprise.

> **译**：……在智能领域，规模化可以创造出一些令人难以置信的奇迹。看着这一切发生简直妙不可言，所以我对各种惊喜持开放态度。

**Jensen Huang** [02:13:34](https://www.youtube.com/watch?v=vif8NQcjVf0&t=8014s)：And it’s just really important to break down what is intelligence. You know, the word, that word we use all the time, it’s not a mysterious word. Intelligence has a meaning, you know?

> **译**：黄仁勋：而且，剖析什么是智能真的非常重要。你知道，我们一直使用的那个词，它并不是一个神秘的词。你知道的，智能是有含义的。

[02:13:46](https://www.youtube.com/watch?v=vif8NQcjVf0&t=8026s) And it’s a system that… You know, it’s something that we do that includes perception and understanding and reasoning and the ability to do plan. And, you know, that loop, that loop, is the… Fundamentally what intelligence is. Intelligence is not one word that is exactly equal to humanity. And that’s, I think it’s really important to separate the two. We have two words for that. I’m not… I don’t over-fantasize about, and I don’t over-romanticize about intelligence. Intelligence is… And people have heard me say it before, I actually think intelligence is a commodity. I’m surrounded by intelligent people. And I’m surrounded by intelligent people more intelligent than I am in each one of the spaces that they’re in.

> **译**：它是一个系统……你知道，它是我们所做的事情，包括感知、理解、推理以及规划能力。而且，你知道，那个循环，那个循环，就是……从根本上讲，这就是智能。智能并不是一个完全等于“人性”的词。我认为把这两者分开真的很重要。我们有两个词来表达它们。我不会……我对智能不过度幻想，也不会过度浪漫化。智能是……大家以前也听我这么说过，我实际上认为智能是一种商品。我身边都是聪明人。在我所处的每一个领域里，我身边都有比我更聪明的人。

[02:14:39](https://www.youtube.com/watch?v=vif8NQcjVf0&t=8079s) And yet, I have a role in that circle. It’s actually kind of interesting. They’re more educated than I am. They went to better schools than I did. They’re deeper in any of the fields that they’re in. All of them. I have 60 of them. They’re all superhuman to me. And somehow, I’m sitting in the middle orchestrating all 60 of them. And so you gotta ask yourself… What is it about a dishwasher that allows that dishwasher to sit in the middle of superhumans? Does that make sense?

> **译**：然而，我在那个圈子里扮演着一个角色。其实这挺有意思的。他们比我更有文化。他们去的学校比我更好。他们在各自所在的任何领域里都比我更深耕。所有人都是如此。我有 60 个这样的人。对全我而言，他们个个都是超人。而不知何故，我坐在中间，统筹着这全部 60 个人。所以你得问问自己……究竟是一个什么样的洗碗机，能让这个洗碗机坐在众超人的正中央？这讲得通吗？

[02:15:15](https://www.youtube.com/watch?v=vif8NQcjVf0&t=8115s) And so, but that’s my point. My point is intelligence is a functional thing. Humanity is not specified functionally. It’s a much, much bigger word. And our life experience, our tolerance for pain, our determination, those are different words than intelligence. And so the thing that I wanna help the audience understand, if I could give them one thing, is intelligence is a word that we’ve elevated to a very high form over time.

> **译**：所以，这就是我的观点。我的观点是，智能是一件功能性的事情。人性并不是按功能来定义的。它是一个大得多、大得多的词。我们的人生经历、我们对痛苦的忍耐力、我们的决心，这些都是与“智能”不同的词。所以，如果我能给听众一件事，我希望帮他们理解的是，智能是我们随着时间推移将其推崇到极高地位的一个词。

**Lex Fridman** [02:15:50](https://www.youtube.com/watch?v=vif8NQcjVf0&t=8150s)：The word we should really elevate is humanity.

> **译**：莱克斯·弗里德曼：我们真正应该推崇的词是人性。

**Jensen Huang** [02:15:53](https://www.youtube.com/watch?v=vif8NQcjVf0&t=8153s)：Character, humanity.

> **译**：黄仁勋：品格，人性。

**Lex Fridman** [02:15:55](https://www.youtube.com/watch?v=vif8NQcjVf0&t=8155s)：All those things.

> **译**：莱克斯·弗里德曼：所有这些。

**Jensen Huang** [02:15:55](https://www.youtube.com/watch?v=vif8NQcjVf0&t=8155s)：All of those things. Compassion, generosity, all of the things that you say just now, I believe those are superhuman powers. And that now intelligence is gonna be commoditized. Because we’ve spoken about it, the most important thing is your education. Now, even when they said the most important thing is your education, when you went to school, there’s more than just knowledge that you gained.

> **译**：黄仁勋：所有这些。同情心、慷慨，你刚才说的所有这些，我相信这些都是超能力。而现在，智能将被商品化。正如我们所谈到的，最重要的事情是你的教育。现在，甚至当人们说最重要的事情是你的教育时，当你上学时，你获得的远不止知识。

[02:16:22](https://www.youtube.com/watch?v=vif8NQcjVf0&t=8182s) And so, but unfortunately, our society had put everything into one single word, and life is more than one word. And I’m just telling you, my life would suggest that being lower on the intelligence curve than everybody around me doesn’t change the fact I’m the most successful. And so, and I think that kind of is—I’m trying to hopefully to inspire everybody else—that don’t let this democratization of intelligence, this commoditization of intelligence, cause you anxiety. You should be inspired by that.

> **译**：所以，但不幸的是，我们的社会把一切都寄托在了单一的一个词上，而生活远比一个词要丰富。我只想告诉你，我的人生经历表明，在智能曲线上排在周围所有人后面，并不改变我是最成功的人这一事实。所以，我认为这有点——我希望能借此激励所有人——不要让这种智能的民主化、智能的商品化带给你焦虑。你应该为此感到鼓舞。

**Lex Fridman** [02:17:00](https://www.youtube.com/watch?v=vif8NQcjVf0&t=8220s)：Yeah. I think AI will help us celebrate humans more. And certainly humanity and human first, and I think what makes this world incredible is humans forever will be so, and just AI is this incredible tool that makes us-

> **译**：莱克斯·弗里德曼：对。我认为人工智能将帮助我们更好地礼赞人类。当然还有人性、人类至上，我认为让这个世界变得不可思议的是人类将永远如此，而人工智能只是这个令人难以置信的工具，它使我们——

**Jensen Huang** [02:17:18](https://www.youtube.com/watch?v=vif8NQcjVf0&t=8238s)：That’s exactly right.

> **译**：黄仁勋：完全正确。

**Lex Fridman** [02:17:18](https://www.youtube.com/watch?v=vif8NQcjVf0&t=8238s)：… humans more powerful.

> **译**：莱克斯·弗里德曼：……人类变得更强大。

**Jensen Huang** [02:17:19](https://www.youtube.com/watch?v=vif8NQcjVf0&t=8239s)：That’s exactly right.

> **译**：黄仁勋：完全正确。

## Mortality

**Lex Fridman** [02:17:21](https://www.youtube.com/watch?v=vif8NQcjVf0&t=8241s)：So much of the success of NVIDIA and the lives of millions of people that I mentioned depend on you. But you’re just one human, like we mentioned, a mortal like all of us. Do you think about your mortality? Are you afraid of death?

> **译**：莱克斯·弗里德曼：NVIDIA 的巨大成功以及我提到的数百万人的生活，很大程度上都取决于你。但你只是一个普通人，就像我们提到的一样，和我们所有人一样是个凡人。你会思考自己的终结吗？你害怕死亡吗？

**Jensen Huang** [02:17:42](https://www.youtube.com/watch?v=vif8NQcjVf0&t=8262s)：I really don’t wanna die. I have a great life. I have a great family. I have really important work. This is not a once in a lifetime experience suggests that it has been experienced by many people, just not one person. This is a once in a humanity experience, what I’m going through. NVIDIA is one of the most consequential technology companies in history. We’re doing very important work. I take it very seriously. And so some of the things that of course are practical things, like how do we think about succession planning? And I’m famous in saying that I don’t believe in succession planning.

> **译**：黄仁勋：我真的不想死。我有着美满的生活。我有一个伟大的家庭。我有非常重要的工作。这并不是一生仅有一次的体验，它暗示着许多人都曾经历过，只不过不是由某一个人单独经历。我正在经历的是一场全人类仅有一次的体验。NVIDIA 是历史上最具影响力的科技公司之一。我们正在做着非常重要的工作。我非常认真地对待它。所以有些事情当然是实际层面的，比如我们如何考虑接任规划？而我有一句名言，就是我不相信接任规划。

**Lex Fridman** [02:18:36](https://www.youtube.com/watch?v=vif8NQcjVf0&t=8316s)：Man.

> **译**：莱克斯·弗里德曼：天哪。

**Jensen Huang** [02:18:36](https://www.youtube.com/watch?v=vif8NQcjVf0&t=8316s)：And the reason for that isn’t because I’m immortal. The reason for that is because if you’re worried about succession planning, if you’re worried all that anxiety of succession planning, then what should you do about it? Then you break it all the way back down. The most important thing you should do today, if you care about the future of your company, post you, is to pass on knowledge, information, insight, skills, experience as often and continuously as you can, which is the reason why I continuously reason about everything in front of my team. Every single meeting is a reasoning meeting. Every moment I spend inside a company, outside a company is about passing on knowledge to people as fast as I can.

> **译**：黄仁勋：这样说的原因并不是因为我是不朽的。这样说的原因是因为，如果你担心接任规划，如果你为接任规划感到焦虑，那么你应该对此做些什么呢？然后你得把问题一层层追溯到根源。如果你关心公司在你离开后的未来，你今天应该做的最重要的事情，就是尽可能频繁、持续地传授知识、信息、洞察、技能和经验，这也是为什么我不断地在我的团队面前对一切进行推理。每一次会议都是一场推理会议。我在公司内部、外部度过的每一个时刻，都是为了尽可能快地将知识传递给人们。

[02:19:23](https://www.youtube.com/watch?v=vif8NQcjVf0&t=8363s) Nothing I learn ever sits on my desk longer than, you know, a fraction of a second. I’m passing that information, that knowledge—oh my gosh, this is cool. Before I even finish learning all of it myself, I’m already pointing it to somebody else. “Get on this. This is so cool. You’re gonna wanna learn this.” And so I’m constantly passing knowledge, empowering people, elevating the capability of everybody around me, so that the outcome that I seek, that I hope for, is that I die on the job, you know? And hopefully I die on the job instantaneously, you know? And there’s no long periods of suffering, you know? It’s, uh –

> **译**：我学到的任何东西在我的桌上停留的时间绝不会超过……哪怕是一秒钟的一小部分。我正在传递那些信息、那些知识——噢天哪，这太酷了。甚至在我自己还没完全学完之前，我已经开始把它指给别人了。“来看看这个。这太酷了。你会想学这个的。”所以我不断地传递知识、赋能他人、提升我身边每个人的能力，所以我所寻求的、我所期望的结果是，我在岗位上去世，你知道吗？希望我在岗位上瞬间离世，你知道吗？没有漫长的痛苦折磨，你知道吗？那就是，呃——

**Lex Fridman** [02:20:06](https://www.youtube.com/watch?v=vif8NQcjVf0&t=8406s)：Well, from a fan perspective, given your extremely enormous positive impact on civilization, of course, I hope you keep going. But also it’s just fun to watch what NVIDIA is doing, you know. It’s just the rate of innovation. And I’m a huge fan of engineering. There’s so much incredible engineering continuously being done by NVIDIA. It’s just fun to watch. It’s a celebration of humanity, a celebration of great builders, a celebration of great engineering. So, it represents something special. So I hope you and NVIDIA keep going. What gives you hope about this whole thing we got going on, about humanity, about the future of humanity? When you look out, when you think about the future quite a bit, when you look out 10, 20, 50, 100 years from now, what gives you hope?

> **译**：莱克斯·弗里德曼：好吧，从粉丝的角度来看，鉴于你对文明做出的极其巨大的积极贡献，我当然希望你继续前进。但同时，看 NVIDIA 在做什么也很有趣，你知道的。这就是创新的速度。而且我是工程学的超级粉丝。NVIDIA 持续进行着如此多令人难以置信的工程技术。看着它真的很过瘾。这是对人类的礼赞，对伟大建设者的礼赞，对伟大工程学的礼赞。所以，它代表着某种特殊的东西。所以我希望你和 NVIDIA 继续前行。关于我们正在进行的这一切，关于人性，关于人类的未来，是什么让你充满希望？当你放眼未来，当你相当多地思考未来，当你展望 10 年、20 年、50 年、100 年后，是什么让你看到了希望？

**Jensen Huang** [02:20:56](https://www.youtube.com/watch?v=vif8NQcjVf0&t=8456s)：I’ve always had a great confidence in the kindness, the generosity, the compassion, the human capacity. I’ve always been extremely confident of that. Sometimes more so than I should. And I get taken advantage of, but it doesn’t ever cause me not to. I start with always that people want to do good. People want to help others. And vastly, I am proven right. Constantly proven right. And often it exceeds my expectations. And so I have complete confidence in the human capacity. I think the things that give me incredible hope is what I see now as possible, and as I extrapolate based on the things that we’re doing, what will very likely happen.

> **译**：Jensen Huang：我一直对善良、慷慨、同理心以及人类的能力抱有极大的信心。我总是对此充满信心，有时甚至超过了应有的程度。虽然我有时会被人利用，但这从不会让我改变这种看法。我始终坚信人们是想要做好事的，人们想要帮助别人。绝大多数情况下，事实证明我是对的，而且是不断被证明是对的，甚至常常超出我的预期。因此，我对人类的能力充满信心。我认为真正让我感到无限希望的，是我们现在看到的一切皆有可能，以及根据我们正在做的事情所做出的推测——未来极有可能发生的事情。

[02:22:22](https://www.youtube.com/watch?v=vif8NQcjVf0&t=8542s) And that there’s so many things that we wanna solve. There’s so many problems we wanna solve. There’s so many things that we wanna build. There’s so many good things that we wanna do that are now within our reach, and within the reach of my lifetime. You just can’t possibly not be romantic about that. You know what I’m saying? O-

> **译**：而且有那么多事情我们想要去解决，有那么多问题我们想要去攻克，有那么多东西我们想要去建造，有那么多美好的事情我们想要去做，它们现在都已触手可及，而且在我的有生之年就能实现。你绝对无法不对这一切感到浪漫，你知道我的意思吗？O-

**Lex Fridman** [02:22:46](https://www.youtube.com/watch?v=vif8NQcjVf0&t=8566s)：What an exciting time to be alive. Like, truly-

> **译**：Lex Fridman：这是一个多么令人兴奋的时代啊！真的——

**Jensen Huang** [02:22:49](https://www.youtube.com/watch?v=vif8NQcjVf0&t=8569s)：How can-

> **译**：Jensen Huang：怎么能不——

**Lex Fridman** [02:22:49](https://www.youtube.com/watch?v=vif8NQcjVf0&t=8569s)：… truly so.

> **译**：Lex Fridman：……确实如此。

**Jensen Huang** [02:22:50](https://www.youtube.com/watch?v=vif8NQcjVf0&t=8570s)：How can you not be romantic about that? The fact that there is a—it’s a reasonable thing to expect the end of disease. It’s a reasonable thing to expect. It’s a reasonable thing to expect that pollution will be drastically reduced. It’s a reasonable thing to expect that traveling at the speed of light is actually in our future. And then, you know, not for long distances, but short distances. You know, and people ask me how. Well, first of all, very soon, I’m gonna put a humanoid on a spaceship, and it’s gonna be, you know, my humanoid, and we’re gonna send it out as soon as possible, and it’s gonna keep improving and enhancing along the flight.

> **译**：Jensen Huang：怎么能不对这一切感到浪漫呢？——有理由期待疾病的终结，这是完全合理的期待；有理由期待污染被大幅减少，这也是合理的期待；有理由期待以光速旅行将真正成为我们的未来，而且你知道，虽然不是长距离，但至少是短距离。你知道，人们问我怎么实现。首先，很快我就会把一个人形机器人送上太空，你知道的，那是我的机器人，我们会尽快把它发射出去，它会在飞行过程中不断改进和升级。

[02:23:36](https://www.youtube.com/watch?v=vif8NQcjVf0&t=8616s) And then when it’s time, all of my consciousness has already been—you know, so much of my life has been uploaded in the internet. Take all my inbox, take everything that I’ve done, everything I’ve said. You know, it’s been collected and becoming my AI. And I’m just, when the time comes, we’ll just send that at the speed of light, catch up with my robot.

> **译**：Jensen Huang：然后当时机成熟时，我的所有意识已经——你知道的，我生活中的绝大部分内容都已经被上传到了互联网。拿走我的收件箱，拿走我做过的一切、说过的一切，你知道的，它们被收集起来并转化成了我的AI。当那个时刻到来时，我们只需以光速将其发送出去，去追上我的机器人。

**Lex Fridman** [02:24:00](https://www.youtube.com/watch?v=vif8NQcjVf0&t=8640s)：Oh, that’s brilliant. I mean, but for me, that’s sorta application-focused. But also, for me, the curiosity-maxing perspective, I just, all of those mysteries. There’s so much- … fascinating scientific questions there.

> **译**：Lex Fridman：哦，这太精彩了。我的意思是，对我来说，这有点偏向应用层面。但对我而言，从好奇心最大化的角度来看，我只是觉得所有这些谜团之中，有那么多……迷人的科学问题。

**Jensen Huang** [02:24:14](https://www.youtube.com/watch?v=vif8NQcjVf0&t=8654s)：Understanding the biological machine is right around the corner. It’s, it’s not 10 years. It’s five years probably.

> **译**：Jensen Huang：理解生物机器已经指日可待了。它，它不是10年，可能只需要5年。

**Lex Fridman** [02:24:20](https://www.youtube.com/watch?v=vif8NQcjVf0&t=8660s)：And then your biological machine, the, the human mind and cracking physics, theoretical physics open. It’s so exciting.

> **译**：Lex Fridman：然后你的生物机器——人类的心智，以及攻克物理学、理论物理学。这太令人兴奋了。

**Jensen Huang** [02:24:26](https://www.youtube.com/watch?v=vif8NQcjVf0&t=8666s)：Explaining consciousness, that one would be awesome.

> **译**：Jensen Huang：解释意识，那将是一件了不起的事。

**Lex Fridman** [02:24:29](https://www.youtube.com/watch?v=vif8NQcjVf0&t=8669s)：And it’s all within our reach. Jensen, thank you so much for everything you’ve done over the years. Thank you for everything you’re doing for the world. Thank you for being who you are. I can tell you’re a great human being, and I wish you incredible success this year. I can’t wait. As a fan, I can’t wait to see what you do next, and hopefully I’ll see you in Taiwan and thank you so much for talking today.

> **译**：Lex Fridman：这一切都触手可及。Jensen，非常感谢你多年来所做的一切，感谢你为世界所做的一切，感谢你成为你自己。我能看出你是一个伟大的人，我祝愿你今年取得难以置信的成功。我等不及了。作为一个粉丝，我迫不及待地想看到你的下一步行动，希望能在台湾见到你，非常感谢你今天的交谈。

**Jensen Huang** [02:24:52](https://www.youtube.com/watch?v=vif8NQcjVf0&t=8692s)：Thank you, Lex. I had a great time. And also, if I could just say one more thing. And thank you for all the interviews that you do, the depth, the respect that you go through with and the research that you do to reveal, you know, for all of us the amazing people that you’ve interviewed over the years. I’ve enjoyed them immensely. And as an innovator, to have created this long form, unbelievable, and yet, you know, it’s just captivating. So anyways, thank you for everything you do.

> **译**：Jensen Huang：谢谢你，Lex。我度过了一段非常美好的时光。另外，如果我能再多说一句的话：感谢你所做的一切访谈，你所展现出的深度、尊重的态度，以及你所做的研究，向我们所有人揭示了这些年来你采访过的那些了不起的人。我非常喜欢这些访谈。作为一名创新者，能够创造出这种长访谈形式，令人难以置信却又如此引人入胜。总之，感谢你所做的一切。

**Lex Fridman** [02:25:25](https://www.youtube.com/watch?v=vif8NQcjVf0&t=8725s)：It means the world. Thank you, Jensen.

> **译**：Lex Fridman：这对我意义重大。谢谢你，Jensen。

**Jensen Huang** [02:25:27](https://www.youtube.com/watch?v=vif8NQcjVf0&t=8727s)：Thank you, Lex.

> **译**：Jensen Huang：谢谢你，Lex。

**Lex Fridman** [02:25:29](https://www.youtube.com/watch?v=vif8NQcjVf0&t=8729s)：Thank you for listening to this conversation with Jensen Huang. To support this podcast, please check out our sponsors in the description, where you can also find links to contact me, ask questions, give feedback, and so on. And now, let me leave you with some words from Alan Kay. “The best way to predict the future is to invent it.” Thank you for listening, and hope to see you next time.

> **译**：Lex Fridman：感谢收听本期与Jensen Huang的对话。为了支持本podcast，请查看简介中的赞助商信息，在那里你还可以找到与我联系、提问、反馈等方式。最后，借用阿兰·凯（Alan Kay）的一句话与大家共勉：“预测未来的最好方法就是去创造未来。”感谢收听，希望我们下期再见。

## About Lex Fridman
