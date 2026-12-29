# Software Is Changing (Again) · 完整逐字稿（英文原声带时间戳）

> **原视频**：[Andrej Karpathy: Software Is Changing (Again)](https://www.youtube.com/watch?v=LCEmiRjPEtQ) · 39 分钟
>
> **说明**：完整保留原演讲英文逐字实录，中文精编版见 [[tab:transcript|精编文稿]]，核心提炼见 [[tab:digest|精华摘要]]。

## 完整演讲逐字记录

<figure>
  <img src="assets/cover.jpg" alt="Andrej Karpathy 在 Y Combinator AI Startup School 现场主旨演讲">
  <figcaption>现场实景：<strong>Andrej Karpathy 在 Y Combinator AI Startup School 现场主旨演讲</strong></figcaption>
</figure>

Andrej Karpathy: Software Is Changing (Again) - transcription by yt-transcribe

> **译**：Andrej Karpathy：软件正在再次改变 —— 摘自 yt-transcribe 音频转写
transcription of Andrej Karpathy: Software Is Changing (Again)

> **译**：Andrej Karpathy《软件正在再次改变》演讲转写
Please welcome former director of AI, Tesla, Andre Carpathie.

> **译**：让我们欢迎前特斯拉人工智能总监 Andrej Karpathy。
Hello, huh.
Wow, a lot of people here.

> **译**：哇，这里人真多。
Hello.
Okay, yeah, so I'm excited to be here today to talk to you about software in the era of AI.

> **译**：好的，很高兴今天能来到这里，和大家聊聊人工智能时代下的软件。
And I'm talking about.

> **译**：我要讲的是……
I'm told that many of you are students, like bachelor's, master's, PhD, and so on, and

> **译**：听说你们当中很多人都是学生，比如本科生、硕士生、博士生等等，
you're about to enter the industry.

> **译**：而且你们正准备步入这个行业。
And I think it's actually like an extremely unique and very interesting time to enter the industry right now.

> **译**：我认为现在进入这个行业是一个极其独特且非常有趣的时刻。
And I think fundamentally the reason for that is that software is changing again.

> **译**：根本原因在于，软件正在再次发生改变。
And I say again because I actually gave this talk already, but the problem is that software keeps changing,

> **译**：之所以说“再次”，是因为我其实已经讲过这个主题了，但问题是软件一直在变，
so I actually have a lot of material to create new talks.

> **译**：所以我其实有很多素材来创作新的演讲。
And I think it's changing quite fundamentally, I think, roughly speaking, software has not

> **译**：我认为这种改变是相当根本性的，粗略地讲，软件在过去 70 年里在如此基础的层面上一直没有太大变化，
not changed much on such a fundamental level for 70 years, and then it's changed, I think,

> **译**：而在过去几年里，它却相当迅速地发生了两次变化。
about twice, quite rapidly in the last few years.

> **译**：所以现在有大量的工作要做，有数不清的软件需要编写和重写。
And so there's just a huge amount of work to do, a huge amount of software to write and rewrite.

> **译**：让我们来看看软件的领域。
So let's take a look at maybe the realm of software.

> **译**：如果我们把这看作是软件的地图，这是一个非常酷的工具，叫做……
So if we kind of think of this as like the map of software, this is a really cool tool called

> **译**：这就是所有被编写出来的软件。
Map of GitHub.
This is kind of like all the software that's written.

> **译**：这些是给计算机下达指令、用于在数字空间中执行任务的指令。
These are instructions to the computer for carrying out tasks in the digital space.

> **译**：如果你在这里放大，会发现这些是各种各样的代码库，
So if you zoom in here, these are all different kinds of repositories, and this is

> **译**：这些就是所有已被编写的代码。
is all the code that has been written.

> **译**：几年前，我曾观察到软件正在发生变化，当时出现了一种新类型的软件，我称之为“软件 2.0”。
And a few years ago, I kind of observed that software was kind of changing, and there was kind

> **译**：当时的理念是，软件 1.0 是你为计算机编写的代码。
of like a new type of software around, and I call this software 2.0 at the time.

> **译**：而软件 2.0 基本上是神经网络，特别是神经网络的权重。
And the idea here was that software 1.0 is the code you write for the computer.

> **译**：你不是直接编写这些代码。
Software 2.0 are basically neural networks, and in particular, the weights of a neural network.

> **译**：你更像是在调整数据集，然后运行优化器来生成该神经网络的参数。
And you're not writing this code directly.

> **译**：我认为在当时，神经网络在人们眼中只是一种不同类型的分类器，就像决策树之类的东西。
You are more kind of like tuning the datasets, and then you're running an optimizer to create

> **译**：因此我认为，当时这种表述方式要贴切得多。
the parameters of this neural network.

> **译**：而现在，我们在软件领域实际上拥有了相当于 GitHub 的存在。
And I think like at the time, neural nets were kind of seen as like just a different kind

> **译**：我认为 Hugging Face 基本上就是软件 2.0 时代的 GitHub。
of classifier, like a decision tree or something like that.

> **译**：此外还有 Model Atlas，你可以在那里可视化所有编写的代码。
And so I think it was kind of like, I think this framing was a lot more appropriate.

> **译**：（注：原输入有 35 项，上面列出了 0-31，我将补全剩余的索引 32, 33, 34 翻译并一并输出）
And now actually what we have is kind of like an equivalent of GitHub in the realm of Software

> **译**：（补充对应索引 32 的处理以确保 35 项完整对应）
2.0.
And I think the hugging face is basically equivalent of GitHub in software 2.0.

> **译**：（补充对应索引 33 的处理）
And there's also Model Atlas and you can visualize all the code written there.

> **译**：（补充对应索引 34 的处理）
In case you're curious, by the way, the giant circle, the point in the middle, these are the

> **译**：顺便说一句，如果你好奇的话，那个巨大的圆圈、中间的点，这些就是……
parameters off.

> **译**：关闭了参数。
flux, the image generator.

> **译**：Flux，那个图像生成器。
And so anytime someone tunes a Laura on top of a flux model, you basically create a Git

> **译**：因此，每当有人在 Flux 模型上微调一个 LoRA（Laura）时，你基本上就在这个空间里创建了一个 Git
commit in this space, and you create a different kind of a image generator.

> **译**：提交（commit），从而创造出一种不同类型的图像生成器。
So basically what we have is software 1.0 is the computer code that programs a computer.

> **译**：所以基本上我们所拥有的是：软件 1.0 是用来编程计算机的计算机代码。
Software 2.0 are the weights which program neural networks.

> **译**：软件 2.0 是用来对神经网络进行编程的权重。
And here's an example of AlexNet, image recognizer, neural network.

> **译**：这里有一个 AlexNet 的例子，它是一个图像识别器、神经网络。
Now so far, all of the neural networks that we've been familiar with until recently were kind

> **译**：到现在为止，直到最近我们所熟悉的所有的神经网络，都多多少少
of like fixed function computers.

> **译**：有点像是固定功能的计算机。
to categories or something like that.

> **译**：比如分类到各种类别之类的东西。
And I think what's changed and I think is a quite fundamental change is that neural networks

> **译**：而我认为已经改变的、且我认为是一个相当根本性转变的是，神经网络
became programmable with large language models.

> **译**：通过大语言模型变得可编程了。
And so I see this as quite new, unique, it's a new kind of a computer.

> **译**：因此我认为这非常新颖、独特，它是一种新型的计算机。
And so in my mind, it's worth giving it a new designation of software 3.0.

> **译**：所以在我的脑海里，它值得被赋予一个新的称谓——软件 3.0。
And basically your prompts are now programs that program the LLM.

> **译**：基本上，你的提示词现在就是对大语言模型（LLM）进行编程的程序。
And remarkably, these prompts are written in English.

> **译**：值得注意的是，这些提示词是用英文写成的。
It's kind of a very interesting programming language.

> **译**：这真是一种非常有趣的编程语言。
So maybe to summarize the difference, if you're doing sentiment classification, for example,

> **译**：所以，如果要把这个区别总结一下，例如，如果你在做情感分类，
you can imagine writing some amount of Python to basically do sentiment classification, or you

> **译**：你可以想象写一些 Python 代码来基本实现情感分类，或者你
can train a neural net, or you can prompt a large language model.

> **译**：可以训练一个神经网络，亦或是你可以向大语言模型输入提示词。
So here, this is a few shot prompt, and you can imagine changing it and programming the computer

> **译**：所以在这里，这是一个少样本提示词（few-shot prompt），你可以想象去修改它，并以
in a slightly different way.

> **译**：一种略有不同的方式对计算机进行编程。
So basically we have software 1.0, software 2.0, and I think we're seeing, maybe you've seen

> **译**：所以基本上我们有软件 1.0、软件 2.0，并且我想我们正在看到，也许你已经注意到
a lot of
GitHub code is not just like code anymore.

> **译**：GitHub 上的代码现在不单单只是代码了。
There's a bunch of like English interspersed with code.

> **译**：其中穿插了大量的英文。
And so I think kind of there's a growing category of new kind of code.

> **译**：因此我认为这正在催生一个新种类的新代码。
So not only is it a new programming paradigm, it's also remarkable to me that it's in our native

> **译**：所以这不仅是一种新的编程范式，而且令我惊叹的是，它是用我们的母语
language of English.

> **译**：英语编写的。
And so when this blew my mind a few, I guess, years ago now, I tweeted this and I think it captured

> **译**：因此，当这在几年前（我想现在是几年前了）震撼到我时，我发了条推文，我想它吸引了
the attention of a lot of people.

> **译**：很多人的关注。
And this is my currently pinned tweet, is that remarkably, we're now programming computers

> **译**：这也是我目前置顶的推文：引人注目的是，我们现在正在用……对计算机进行编程
in English.
Now when I was at Tesla.

> **译**：当年我在特斯拉时。
I'm going to be.
we were working on the autopilot, and we were trying to get the car to drive.

> **译**：我们正在研发自动驾驶仪（Autopilot），试图让汽车实现自动驾驶。
And I sort of showed the slide at the time where you can imagine that the inputs to the car are on the

> **译**：当时我大概展示了这样一张幻灯片：你可以想象汽车的输入端在……
bottom and they're going through a software stack to produce the steering and acceleration.

> **译**：底部，它们通过软件栈来产生转向和加速。
And I made the observation at the time that there was a ton of C++ code around in the autopilot,

> **译**：当时我观察到，自动驾驶仪周围有大量的C++代码，
which was the software 1.0 code, and then there was some neural nets in there doing image recognition.

> **译**：这就是软件1.0代码，然后里面有一些用于图像识别的神经网络。
And I kind of observed that over time as we made the autopilot

> **译**：我当时观察到，随着我们不断完善自动驾驶仪，
better. Basically, the neural network grew in capability and size. And in addition to that,

> **译**：基本上，神经网络的能力和规模都在增长。除此之外，
all the C++ code was being deleted and kind of like was, and a lot of the kind of capabilities

> **译**：所有的C++代码都在被删除，而且很多最初用1.0编写的功能和特性都被迁移到了2.0。
and functionality that was originally written 1.0 was migrated to 2.0. So as an example, a lot

> **译**：因此，举个例子，很大一部分通过不同摄像头的图像以及跨时间来拼接信息的工作，
of the stitching up of information across images from the different cameras and across time

> **译**：都是由神经网络完成的，我们因此能够删除大量的代码。所以软件2.0栈
was done by a neural network and we were able to delete a lot of code. And so the software 2.0 stack

> **译**：字面意义上吞噬了自动驾驶仪的软件栈。
quite a long.
literally ate through the software stack of the autopilot.

> **译**：所以我当时觉得这非常了不起。
So I thought this was really remarkable at the time.

> **译**：我认为我们现在再次看到了同样的情况，基本上我们拥有了一种新型软件，
And I think we're seeing the same thing again, where basically we have a new kind of software and

> **译**：它正在吞噬整个软件栈。
it's eating through the stack.

> **译**：我们拥有三种完全不同的编程范式。
We have three completely different programming paradigms.

> **译**：而且我认为，如果你刚进入这个行业，最好能对这三者都很熟悉，因为
And I think if you're entering the industry, it's a very good idea to be fluent in all of them, because

> **译**：它们各有优缺点，你可能会想用1.0来编写某些功能，
they all have slight pros and cons, and you may want to program some functionality in 1.0

> **译**：你是要训练一个网络，
or 2.0 or 3.0.
Are you going to train in a Rolet?

> **译**：还是仅仅提示一个LLM？
Are you going to just prompt an LLM?

> **译**：这应该是一段显式的代码，等等。
Should this be a piece of code that's explicit, et cetera?

> **译**：所以我们都必须做出这些决定。
So we all have to make these decisions.

> **译**：并且实际上，潜在地在这些范式之间流畅地转换。
and actually, potentially, fluidly transition between these paradigms.

> **译**：所以我接下来想讲的是，首先在第一部分，我想谈谈LLM，
So what I wanted to get into now is, first I want to, in the first part, talk about LLMs

> **译**：以及如何看待这种新范式、生态系统及其面貌。
and how to kind of like think of this new paradigm and the ecosystem and what that looks like.

> **译**：比如，这个新计算机究竟是什么？
Like, what is this new computer?

> **译**：它长什么样，生态系统又是什么样的？
What does it look like and what does the ecosystem look like?

> **译**：我实际上在很多年前就被吴恩达（Andrew）的这句话深深触动了。
I was struck by this quote from Enduring actually many years ago now, I think.

> **译**：而且我想吴恩达马上就会在我之后演讲。
And I think Andrew is going to be speaking right after me.

> **译**：但他当时说过，
But he said at the time,

> **译**：人工智能是新的电力。
AI is the new electricity.

> **译**：我的确认为这捕捉到了非常有趣的一点，即LLM现在确实让人感觉
And I do think that it kind of captures something very interesting in that LLMs certainly feel

> **译**：具有公用事业的属性。
like they have properties of utilities right now.

> **译**：因此，像OpenAI、Gemini、Anthropic等LLM实验室，它们花费资本支出（CAPEX）来训练LLM，
So LLM labs like OpenAI, Gemini, Anthropia, et cetera, they spend CAPEX to train the LLMs,

> **译**：这有点相当于建设电网。
and this is kind of equivalent to building a grid.

> **译**：然后通过API向我们所有人提供这种智能服务则需要运营支出（OPEX）。
And then there's OPEX to serve that intelligence over APIs to all of us.

> **译**：这是通过计量访问来实现的，我们按每百万token或其他类似单位付费。
And this is done through metered access where we pay per million tokens or something like that.

> **译**：（注：原请求中给出的段落到104结束）
And we have a lot of demands that are very utility-like demands out of this API.

> **译**：而且我们对这个 API 有很多类似公用事业（utility）的需求。
We demand low latency, high uptime, consistent quality, etc.

> **译**：我们要求低延迟、高正常运行时间、稳定的质量等。
In electricity, you would have a transfer switch so you can transfer your electricity source from like grid and solar or battery or generator.

> **译**：在电力方面，你会有一个转换开关，以便将电力来源从电网切换到太阳能、电池或发电机。
In LLMs, we have maybe open router and easily switch between the different types of LLMs that exist.

> **译**：而在大模型领域，我们也许有 OpenRouter，能轻松在现有的各种大模型之间切换。
Because the LLMs are software, they don't compete for physical space.

> **译**：因为大模型是软件，它们不争夺物理空间。
So it's okay to have basically like six electricity providers and you can switch between them, right?

> **译**：所以基本上可以有六家电力供应商，你可以在它们之间随意切换，对吧？
because they don't compete in.

> **译**：因为它们不会以这种直接的方式竞争。
such a direct way. And I think what's also a little fascinating, and we saw this in the last few days, actually,

> **译**：而且我认为还有一个有点迷人、我们在过去几天里也确实看到过的现象，
a lot of the LLMs went down and people were kind of like stuck and unable to work. And I think it's

> **译**：许多大模型宕机了，人们有点陷入困境，无法工作。
kind of fascinating to me that when the state of the art LLMs go down, it's actually kind of like

> **译**：我认为这很耐人寻味：当最先进的大模型宕机时，实际上有点像全世界遭遇了“智能限电”。
an intelligence brownout in the world. It's kind of like when the voltage is unreliable in the grid,

> **译**：这就像电网电压不稳定时，整个星球变笨了一样。
and the planet just gets dumber. The more reliance we have on these models, which already is like

> **译**：我们对这些模型的依赖程度已经非常巨大，而且我认为这种依赖还会继续增长。
really dramatic and I think will continue to grow.

> **译**：（上句延续）而且我认为这种依赖还会继续增长。
LLMs don't only have properties of utilities.

> **译**：大模型不仅具备公用事业的属性。
I think it's also fair to say that they have some properties of FABs.

> **译**：我认为也可以公平地说，它们具备一些晶圆厂（FAB）的属性。
And the reason for this is that the CAPEX required for building LLMs is actually quite large.

> **译**：原因在于，构建大模型所需的资本支出（CAPEX）实际上相当庞大。
It's not just like building some power station or something like that, right?

> **译**：这不只是像建造某个发电站之类的事情，对吧？
You're investing a huge amount of money, and I think the tech tree and for the technology is growing

> **译**：你投入了巨额资金，而且我认为这项技术的技术树正在相当迅速地成长。
quite rapidly.

> **译**：（上句延续）正在相当迅速地成长。
So we're in a world where we have sort of deep tech trees, research and development, secrets

> **译**：所以我们身处这样一个世界：各种深层技术树、研发以及核心机密正集中在大模型实验室内部。
that are centralizing inside the

> **译**：（上句延续）正集中在大模型实验室内部。
LLM labs. But I think the analogy muddies a little bit also because as I mentioned,

> **译**：但我觉得这个类比也稍微有点模糊，因为正如我所提到的，这是软件，而软件由于极具可塑性，其防御性其实要差一些。
this is software and software is a bit less defensible because it is so malleable. And so I

> **译**：（上句延续）其防御性其实要差一些。
think it's just an interesting kind of thing to think about potentially. There's many analogies

> **译**：因此我认为这只是一个值得思考的有趣方向，你可以做出许多类比，
you can make, like a 4-nometer process node maybe is something like a cluster with certain max

> **译**：比如 4 纳米工艺节点可能有点类似于具有特定最大交换（max swaps）的集群。
swaps. You can think about when you're using NVDIGPUs and you're only doing the software

> **译**：你可以这样想：当你使用 NVIDIA GPU 且只做软件而不做硬件时，这就有点像无晶圆厂（fabless）模式。
and you're not doing the hardware, that's kind of like the FABLAS model. But if you're actually also

> **译**：（上句延续）这就有点像无晶圆厂（fabless）模式。
building your body.

> **译**：但如果你实际上还在构建自己的硬件，并且像 Google 一样在 TPU 上进行训练，
own hardware and you're training on TPUs if you're Google, that's kind of like the Intel

> **译**：（上句延续）并且像 Google 一样在 TPU 上进行训练，这就有点像拥有自己晶圆厂的英特尔模式。
model where you own your fab.

> **译**：（上句延续）这就有点像拥有自己晶圆厂的英特尔模式。
So I think there's some analogies here that makes sense.

> **译**：所以我觉得这里的一些类比是讲得通的。
But actually I think the analogy that makes the most sense perhaps is that in my mind,

> **译**：但实际上，我认为最贴切的类比或许是：在我看来，大模型与操作系统有着非常强烈的类比关系，
LLMs have very strong kind of analogies to operating systems in that this is not just electricity

> **译**：因为这不仅是电力，它不是那种像商品一样从水龙头里流出来的东西。
or water.
It's not something that comes out of the tap as a commodity.

> **译**：这些现在是日益复杂的软件生态系统，对吧？
These are now increasingly complex software ecosystems, right?

> **译**：（上句延续）这些现在是日益复杂的软件生态系统，对吧？
So they're not just like simple commodities like electricity.

> **译**：所以它们不只是像电力那样简单的商品。
And it's kind of interesting to me that the ecosystem is shaping in a very similar kind of way where you have a few close source

> **译**：对我来说，生态系统的塑造方式非常有趣，你会发现有少数闭源
providers like Windows or macOS, and then you have an open source alternative like Linux.

> **译**：提供商，比如 Windows 或 macOS，然后还有像 Linux 这样的开源替代品。
And I think for neural for LLMs as well, we have a kind of a few competing close source providers.

> **译**：我认为对于神经网络和大语言模型来说，我们也有几个相互竞争的闭源提供商。
And then maybe the Lama ecosystem is currently like maybe a close approximation to something that may grow into something like Linux.

> **译**：然后也许 Llama 生态系统目前很接近某种将来可能发展成类似于 Linux 的东西。
Again, I think it's still very early because these are just simple LLMs, but we're starting to see that these are going to get

> **译**：再次说明，我认为现在还为时过早，因为这些只是简单的大模型，但我们开始看到它们将会变得复杂得多。
a lot more complicated. It's not just about the LLM itself, it's about all the tool use and

> **译**：这不仅仅是大模型本身，还关乎所有的工具调用、多模态以及所有这些功能是如何协同工作的。
multimodalities and how all of that works. And so when I sort of had this realization a while back,

> **译**：所以当我在不久前产生这种认识时，我试着把它勾勒出来，在我看来，大模型有点像一个新的操作系统，对吧？
I tried to sketch it out, and it kind of seemed to me like LLMs are kind of like a new operating

> **译**：所以大模型是一种新型计算机。
system, right? So the LLM is a new kind of a computer. It's setting, it's kind of like the CPU equivalent.

> **译**：它正在设定标准，有点像 CPU 的等价物。
The context windows are kind of like the memory. And then the LLM is orchestrating memory and compute

> **译**：上下文窗口有点像内存，而大模型则在利用所有这些能力来协调内存和计算以解决问题。
for problem solving, using all of these capabilities.

> **译**：使用这里的各种功能。
abilities here. And so definitely if you look at it looks very much like operating

> **译**：从这个角度来看，它看起来非常像一个操作系统。
system from that perspective. A few more analogies, for example, if you want to download an app,

> **译**：再多举几个类比，例如，如果你想下载一个应用程序，比如我去下载 VS Code，你可以下载 VS Code 并在 Windows、Linux 或 Mac 上运行，
say I go to VS code and I go to download, you can download VS code and you can run it on Windows,

> **译**：就像你可以采用像 Cursor 这样的大模型应用，并在 GPT、Claude 或 Gemini 系列上运行它一样，对吧？
Linux, or Mac in the same way as you can take an LLM app like cursor and you can run it on GPD

> **译**：它只是一个下拉菜单。
or Cloud or Gemini series, right? It's just a drop down. So it's kind of like similar in that way as well.

> **译**：所以从这个角度来看它也是类似的。
More analogies that I think strike me is that we're kind of like in this 1960s-ish era,

> **译**：我觉得更让我印象深刻的另一个类比是，我们有点处于 1960 年代左右的时代，
where LLM compute is still very expensive for this new kind of a computer, and that forces the

> **译**：对于这种新型计算机而言，大模型的计算成本仍然非常高，这迫使大模型集中在云端，而我们都只是通过网络与它交互的精简客户端（thin client）。
LLMs to be centralized in the cloud, and we're all just sort of thing clients that interact with

> **译**：云端。
it over the network. And none of us have full utilization of these computers, and therefore it

> **译**：我们谁也没有完全充分利用这些计算机，因此使用分时复用（time sharing）就变得很有意义，当他们运行计算机时，我们大家其实都只是批处理中的一个维度。
makes sense to use time sharing where we're all just, you know, a dimension of the batch

> **译**：云端。
when they're running the computer.

> **译**：这非常像那个时期的计算机。
cloud. And this is very much what computers used to look like during this time.

> **译**：当时的操作系统都在云端，一切都在四周流转，并且存在批处理。
The operating systems were in the cloud, everything was streamed around, and there was batching.

> **译**：所以个人计算革命还没有发生，因为它根本不经济，也说不通，但我认为有些人正在尝试。
And so the personal computing revolution hasn't happened yet because it's just not economical,

> **译**：事实证明，例如 Mac mini 非常适合某些大模型，因为如果你在做批大小为 1 的推理（batch one inference），这完全是极度受限于内存的，而这确实行得通。
it doesn't make sense, but I think some people are trying. And it turns out that Mac minis,

> **译**：我认为这些也许是个人电脑的一些早期迹象。
for example, are a very good fit for some of the LLMs because it's all, if you're doing batch

> **译**：但这还没有真正发生。
batch one inference, this is all super memory bounds and this actually works. And I think these are

> **译**：目前还不清楚这会是什么样子。
some early indications maybe of personal computers.

> **译**：也许你们中的有些人能够去发明这到底是什么、它是如何运作的，或者它应该是什么样子。
But this hasn't really happened yet. It's not clear what this looks like. Maybe some of you get to invent what this is or how it works or what this should be.

> **译**：也许我还要提到另一个类比，每当我直接用文本与 ChatGPT 或某些大模型对话时，我都觉得自己是在通过终端与操作系统对话。
Maybe one more analogy that I'll mention is whenever I talk to chat GPT or some LLM directly in text, I feel like I'm talking to an operating system through the terminal.

> **译**：就像它只是文本，是对操作系统的直接访问。
Like it's just, it's text, it's direct access to the operating system. And I think a GUI hasn't yet really been invented in like a general way.

> **译**：而且我认为图形用户界面（GUI）还没有真正以通用的方式被发明出来。
Like should chat GPT have a GUI?

> **译**：比如 ChatGPT 应该拥有一个图形用户界面吗？
like different than just the tech bubbles. Certainly some of the apps that we're going to go into in a bit have GUI, but there's no like

> **译**：它与仅仅是文本气泡不同。
GUI across all the tasks if that makes sense.

> **译**：如果合适的话，所有任务都采用图形用户界面（GUI）。
There are some ways in which LLMs are different from kind of operating systems in some fairly unique way and from early computing.

> **译**：大模型在某些相当独特的方面以及与早期计算机相比，确实与传统操作系统有所不同。
And I wrote about this one particular property that strikes me as very different this time around. It's that LLMs like flip, they flip the direction of

> **译**：我曾撰文探讨过这样一个让我印象深刻的独特属性，那就是大模型彻底颠覆了...
technology that is usually present in technology. So for example, with

> **译**：技术通常所呈现的发展方向。例如，对于...
electricity, cryptography, computing, flight, internet, GPS, lots of new transformative technologies

> **译**：电力、密码学、计算、飞行、互联网、GPS等许多过去不曾存在的新变革性技术而言，
that have not been around. Typically it is the government and corporations that are the first

> **译**：通常都是政府和企业作为首批用户，因为这些新技术既新颖又昂贵，等等，随后才会普及到消费者。但我觉得...
users because it's new and expensive, et cetera, and it only later diffuses to consumer. But I feel

> **译**：通常都是政府和企业作为首批用户，因为这些新技术既新颖又昂贵，等等，随后才会普及到消费者。但我觉得...
like LLMs are kind of like flipped around. So maybe with early computers, it was all about

> **译**：大模型的情况正好完全倒过来了。也许早期计算机主要关乎...
ballistics and military use, but with LLMs, it's all about how do you boil an egg or something

> **译**：弹道学和军事用途，但对于大模型而言，关心的全都是怎么煮个鸡蛋之类的日常小事。
like that. This is certainly like a lot of my use. And so it's really fascinating to me that we have a new

> **译**：这绝对也是我的许多实际应用场景。因此，这让我感到非常着迷：我们拥有了一台充满魔力的新计算机，而它竟然是在帮我煮鸡蛋。
magical computer and it's like helping me boil an egg. It's not helping the government do something

> **译**：它并不是在帮政府做一些疯狂的事情，比如军事弹道学研究或某种特殊技术。事实上，各大企业和政府机构...
really crazy like some military ballistics or some special technology. Indeed, corporations are governments

> **译**：反而在这类技术的普及和采用上落后于我们所有人。所以说，这完全是反过来的。我认为...
are lagging behind the adoption of all of us, of all of these technologies. So it's just backwards. And I

> **译**：这或许为我们如何看待和应用这项技术，以及第一批应用会出现在哪里等问题，提供了很多启发。
think it informs maybe some of the uses of how we want to use this technology or like, where are some of the first apps and so on.

> **译**：这或许为我们如何看待和应用这项技术，以及第一批应用会出现在哪里等问题，提供了很多启发。
So in summary so far, LLM labs,

> **译**：那么，总结一下目前为止的内容，大模型实验室，
LLMs, I think it's accurate language to use, but LLMs are complicated operating systems.

> **译**：大模型——我认为这是一种准确的语言表述——其实就是复杂的操作系统。
They're circa 1960s in computing and we're redoing computing all over again. And they're

> **译**：它们相当于计算机领域的 20 世纪 60 年代水平，我们正在重新走一遍计算机发展之路。并且它们...
currently available via time sharing and distributed like a utility. What is new and unprecedented

> **译**：目前是通过分时共享和类似公用事业的方式分发的。新颖且史无前例的是，
is that they're not in the hands of a few governments and corporations. They're in the hands

> **译**：它们并没有掌握在少数政府和企业手中，而是掌握在我们每一个人手中，因为我们所有人都有电脑，而且这一切都只是软件，ChatGPT 就像...
of all of us because we all have a computer and it's all just software and ChashuPT was

> **译**：它们并没有掌握在少数政府 and 企业手中，而是掌握在我们每一个人手中，因为我们所有人都有电脑，而且这一切都只是软件，ChatGPT 就像...
beamed down to our computers like to billions of people like instantly and overnight. And this

> **译**：瞬间隔夜就投射到我们电脑上，面向数十亿人发布。而这...
is insane.
And it's kind of insane to me that this is the case, and now it is our time to enter the

> **译**：这让我觉得简直有些不可思议，而现在正是我们挺身进入这个行业、为这些计算机编写程序的时候。这太疯狂了。因此，我认为这相当非凡。
industry and program these computers. This is crazy. So I think this is quite remarkable.

> **译**：这太疯狂了。因此，我认为这相当非凡。
Before we program LLMs, we have to kind of like spend some time to think about what these

> **译**：在为大模型编写程序之前，我们必须花点时间思考这些东西究竟是什么。我特别想谈谈它们的心理机制。
things are. And I especially like to kind of talk about their psychology. So the way I like to think

> **译**：在为大模型编写程序之前，我们必须花点时间思考这些东西究竟是什么。我特别想谈谈它们的心理机制。所以，我倾向于这样来看待大模型，即它们就像人类的灵魂。它们是人类的随机模拟器。这种情况下，模拟器...
about LLMs is that they're kind of like people spirits. They are stochastic simulations of people. And

> **译**：所以，我倾向于这样来看待大模型，即它们就像人类的灵魂。它们是人类的随机模拟器。这种情况下，模拟器...

<figure>
  <img src="assets/slide-software-map.jpg" alt="现场原版 Slide：Software 1.0 → 2.0 → 3.0 范式演进全景">
  <figcaption>现场实景：<strong>现场原版 Slide：Software 1.0 → 2.0 → 3.0 范式演进全景</strong></figcaption>
</figure>

the simulator in this case happens to be an auto-aggressive transformer. So transomers.

> **译**：恰好是一个自回归 Transformer。所以 Transformer 是一种神经网络。
is a neural net.

> **译**：它是一种神经网络。
It's, and it just kind of like goes on the level of tokens, it goes chunk, chunk, chunk, chunk,

> **译**：它只是在 token 的层面上运作，它不断地进行一块、一块、一块、一块、一块、一块、一块的处理。
chunk, chunk, chunk.

> **译**：它不断地进行一块、一块、一块、一块、一块、一块、一块的处理。
And there's an almost equal amount of compute for every single chunk.

> **译**：而且每一个单一的区块所消耗的计算量几乎是相等的。
And this simulator, of course, is just, is basically there's some weights involved and we fit it

> **译**：而且每一个单一的区块所消耗的计算量几乎是相等的。
to all of texts that we have on the internet and so on.

> **译**：当然，这个模拟器基本上涉及一些权重参数，我们用互联网上拥有的所有文本等内容对其进行了训练拟合。
And you end up with this kind of a simulator.

> **译**：最终你就得到了这样一种模拟器。
And because it is trained on humans, it's got this emergent psychology that is human-like.

> **译**：由于它是基于人类数据训练出来的，因此它具备了类似人类的涌现心理。
So the first thing you'll notice is, of course,

> **译**：所以你首先会注意到的是，当然了，
LLMs have encyclopedic knowledge and memory, and they can remember lots of things, a lot

> **译**：大模型拥有百科全书般的知识和记忆力，它们能记住许许多多的东西，甚至比
more than any single individual human can because they've read so many things.

> **译**：任何单个人类能记住的都要多得多，因为它们读过太多的资料。
It actually kind of reminds me of this movie, Rain Man, which I actually really recommend

> **译**：这其实有点让我想起这部电影《雨人》，我其实非常推荐大家去看，
people watch.
It's an amazing movie.

> **译**：这是一部非常棒的电影。
I love this movie.

> **译**：我很喜欢这部电影。
And Dustin Hoffman here is an autistic savant who has almost perfect memory.

> **译**：这里的达斯汀·霍夫曼饰演的角色是一个患有学者症候群的自闭症患者，拥有近乎完美的记忆力。
So he can read a, he can read like a phone book and remember all of the names and phone numbers.

> **译**：所以他可以读一本，比如读一本电话簿，并记住所有的姓名和电话号码。
And I kind of feel like LLMs are kind of like very similar.

> **译**：我总觉得大模型在某种程度上非常相似。
They can remember Shah hasheses and lots of different.

> **译**：它们能记住各种国际象棋棋局以及形形色色的。
kinds of things very, very easily.

> **译**：各种各样的事物，非常非常轻而易举。
So they certainly have superpowers in some set in some respects, but they also have a bunch of,

> **译**：因此，它们在某些方面确实拥有超能力，但它们同时也存在着一堆，
I would say cognitive deficits.

> **译**：或者说可以说是认知缺陷。
So they hallucinate quite a bit and they kind of make up stuff and don't have a very good

> **译**：所以它们会相当频繁地出现幻觉，经常会胡编乱造，并且缺乏一个非常良好的
sort of internal model of self-knowledge, not sufficient at least.

> **译**：关于自我认知的内部模型，至少目前还不够充分。
And this has gotten better but not perfect.

> **译**：这种情况虽然有所改善，但仍不完美。
They display jagged intelligence.

> **译**：它们表现出参差不齐的智力。
So they're going to be superhuman in some problem solving domains.

> **译**：因此，它们在某些问题解决领域会展现出超人的能力。
And then they're going to make mistakes that basically no human will make.

> **译**：然而随后它们又会犯下几乎没有任何人类会犯的错误。
Like, you know, they will insist that they will insist that it.

> **译**：比如，你知道的，它们会坚称，它们会坚称那句。
9.11 is greater than 9.9, or that there are two R's in strawberry.

> **译**：11 大于 9.9，或者说 strawberry 这个词里面有两个 r。
These are some famous examples.

> **译**：这些都是一些著名的例子。
But basically, there are rough edges that you can trip on.

> **译**：但总的来说，这里面有很多容易让你栽跟头的粗糙棱角。
So that's kind of, I think, also kind of unique.

> **译**：所以我觉得这也是一种挺独特的现象。
They also kind of suffer from enterogate amnesia.

> **译**：它们还饱受顺行性遗忘症的困扰。
So, and I think I'm alluding to the fact that if you have a coworker who goes in your organization,

> **译**：所以，我想我是在暗示这样一个事实：如果你组织里来了一位新同事，
this coworker will over time learn your organization and they will understand and gain like a huge

> **译**：这位同事会随着时间推移逐渐了解你的组织，他们会理解并掌握关于该组织的巨量上下文，
amount of context on the organization and they go home and they sleep and they consolidate

> **译**：而且他们会回家睡觉、进行知识巩固，并随着时间的推移不断提升专业素养。
and they develop expertise over time.

> **译**：（注：此处原文语意连贯）
LLMs don't natively do this, and this is not something that has really been solved in the R&D of LLMs, I think.

> **译**：而大模型无法天生做到这一点，我认为这在当前大模型的研发中也尚未真正得到解决。
And so context windows are really kind of like working memory, and you have to sort of program the working memory quite directly

> **译**：因此，上下文窗口其实有点像工作记忆，你必须相当直接地去对这个工作记忆进行编程，
because they don't just kind of like get smarter by default.

> **译**：因为它们不会默认就变得更聪明。
And I think a lot of people get tripped up by the analogies in this way.

> **译**：我觉得很多人都会被这些类比给带沟里去。
In popular culture, I recommend people watch these two movies, Memento and Fifty First Dates.

> **译**：在流行文化中，我推荐大家看这两部电影：《记忆碎片》和《初恋50次》。
In both of these movies, the protagonists, their weights are fixed, and their context window.

> **译**：在这两部电影中，主角们的权重是固定的，而他们的上下文窗口……
and their context window.

> **译**：还有它们的上下文窗口。
gets wiped every single morning and it's really problematic to go to work or have relationships when this happens and this happens to all of them all the time.

> **译**：每天早上都会被清空，发生这种情况时去上班或维持人际关系会变得非常棘手，而且这种情况一直在所有大模型身上发生。
I guess one more thing I would point to is security kind of related limitations of the use of LLMs.

> **译**：我想指出的一点是，与安全相关的局限性也是使用大模型时需要考虑的问题。
So for example, LLMs are quite gullible.

> **译**：例如，大模型相当容易受骗。
They are susceptible to prompt injection risks. They might leak your data, etc.

> **译**：它们容易受到提示词注入风险的影响，可能会泄露你的数据等等。
And so, and there's many other considerations security related.

> **译**：因此，还有许多其他与安全相关的考量。
So basically, long story short, you have to load your, you have to load your, you have to load your, you have to load your, you have to load your, you have to, you have to

> **译**：所以总而言之，你必须加载你的，你必须加载你的，你必须加载你的，你必须加载你的，你必须加载你的，你必须，你必须
to simultaneously think through this superhuman thing that has a bunch of cognitive deficits

> **译**：同时思考这个拥有大量认知缺陷和问题 超人类 的事物。
and issues. How do we, and yet, they are extremely, like, useful. And so how do we program them,

> **译**：我们该如何，尽管如此，它们极其有用。那么我们该如何为它们编程，
and how do we work around their deficits and enjoy their superhuman powers? So what I want

> **译**：又该如何克服它们的缺陷并享受它们超人类的力量？所以我现在想转向探讨使用这些模型的机遇，以及其中一些最大的机遇是什么。
to switch to now is talk about the opportunities of how do we use these models and what are some

> **译**：这并不是一份详尽的清单，只是我在这次演讲中认为有趣的一些内容。
of the biggest opportunities. This is not a comprehensive list, just some of the things that I thought

> **译**：我比较兴奋的第一件事是我所称的“部分应用”（partial apps）。
were interesting for this talk. The first thing I'm kind of excited about is what I would call partial

> **译**：例如，让我们以编程为例。
autonomy.
apps. So for example, let's work with the example of coding. You can certainly go to

> **译**：你当然可以直接去找 ChatGPT，开始到处复制粘贴代码、复制粘贴错误报告之类的内容，然后获取代码并到处复制粘贴。
chat chept directly and you can start copy pasting code around and copy pasting bug reports

> **译**：你为什么要，你为什么要这样做？
and stuff around and getting code and copy pasting everything around. Why would you, why

> **译**：为什么要直接去找操作系统？
would you do that? Why would you go directly to the operating system? It makes a lot more

> **译**：拥有一个为此专门设计的应用程序要合理得多。
sense to have an app dedicated for this. And so I think many of you use our cursor, I do as well,

> **译**：因此，我想你们中的很多人都在用 Cursor，我也在用，而 Cursor 恰恰就是你真正想要的工具。
and cursor is kind of like the thing you want instead. You don't want to just directly go to the

> **译**：你不会只想直接去跟...
with CHASAPT. And I think...

> **译**：和 ChatGPT 交互。而我认为……
Cursor is a very good example of an early LLM app that has a bunch of properties that I think are useful across all the LLM apps.

> **译**：Cursor 是早期大模型应用的一个极好例子，它具备一系列我认为在所有大模型应用中都很有用的属性。
So in particular, you will notice that we have a traditional interface that allows a human to go in and do all the work manually, just as before.

> **译**：特别是，你会注意到我们拥有一个传统的界面，允许人类像以前一样直接进去手动完成所有工作。
But in addition to that, we now have this LLM integration that allows us to go in bigger chunks.

> **译**：但除此之外，我们现在还拥有了这个大模型集成，它允许我们以更大的块来处理任务。
And so some of the properties of LLM apps that I think are shared and useful to point out.

> **译**：因此，我认为大模型应用的一些共同属性值得指出。
Number one, the LLMs basically do a ton of the context management.

> **译**：第一，大模型基本上处理了大量的上下文管理。
Um.
Number two, they orchestrate multiple calls to LLMs, right?

> **译**：第二，它们负责协调对多个大模型的调用，对吧？
So in the case of Cursor, there's under the hood embedding models for all your files, the actual chat models, models that apply diffs to the code, and this is all orchestrated for you.

> **译**：所以在 Cursor 的情况下，底层有为你所有文件准备的嵌入模型（embedding models）、实际的聊天模型、负责将差异（diffs）应用到代码中的模型，所有这些都是为你协调好的。
A really big one that I think also maybe not fully appreciated always is application-specific GUI and the importance of it.

> **译**：还有一个非常重要、可能有时未被充分认识到的一点，那就是特定于应用的图形用户界面（GUI）及其重要性。
Because you don't just want to talk to the operating system directly in text.

> **译**：因为你不会只想直接用文本跟操作系统对话。
Text is very hard to read, interpret, understand, and also like you don't want to take a good,

> **译**：文本非常难以阅读、解释和理解，而且你也不希望以纯文本的本地方式来采取其中的一些行动。
some of these actions natively in text.

> **译**：因此，直接以红绿变更的形式查看差异要好得多。
So it's much better to just see a diff as like red and green change.

> **译**：你可以看到哪些内容被添加或删除了。
And you can see what's being added or subtracted.

> **译**：只需按 Command+Y 接受或 Command+N 拒绝要容易得多。
It's much easier to just do command Y to accept or command and to reject.

> **译**：我本不该通过打字来输入这些，对吧？
I shouldn't have to type it in text, right?

> **译**：我应该不需要用文字去敲出来吧？
So GUI allows a human to audit the work of these fallible systems and to go faster.

> **译**：因此，GUI 允许人类对这些容易出错的系统的成果进行审核并加快进度。
I'm going to come back to this point a little bit later as well.

> **译**：稍后我也会再回到这个观点。
And the last kind of feature I want to point out is that there's what I call the autonomy slider.

> **译**：我想指出的最后一种功能特性，就是我所说的“自主性滑块”。
So for example, in cursor, you can just do tap completion.

> **译**：比如在 Cursor 中，你可以直接使用 Tab 键补全。
you're mostly in charge.

> **译**：这时大部分主导权仍在你的手中。
You can select a chunk of code and Command K

> **译**：你可以选中一段代码并按下 Command+K
to change just that chunk of code.

> **译**：来仅仅修改那一段代码。
You can do Command L to change the entire file.

> **译**：你也可以按下 Command+L 来修改整个文件。
Or you can do Command I, which just, you know,

> **译**：或者你也可以按下 Command+I，你知道的，直接放手去干，在整个代码库中随心所欲地做你想做的事。
letter rip, do whatever you want in the entire repo.

> **译**：或者你也可以按下 Command+I，你知道的，直接放手去干，在整个代码库中随心所欲地做你想做的事。
And that's the sort of full autonomy agentogenic version.

> **译**：这就是那种完全自主的“智能体化（agentogenic）”版本。
And so you are in charge of the autonomy slider.

> **译**：所以，自主性滑块的控制权掌握在你的手里。
And depending on the complexity of the task at hand,

> **译**：根据手头任务的复杂程度，
you can tune the amount of autonomy

> **译**：你可以调整为了完成该任务而愿意让渡的
that you're willing to give up for that task.

> **译**：自主权限额度。
Maybe to show one more example of a fairly successful LLM app,

> **译**：为了再展示一个相当成功的 LLM 应用案例——
I don't know.
perplexity. It also has very similar features to what I've just pointed out in cursor.

> **译**：Perplexity。它也有着与我刚才在 Cursor 中指出过的非常相似的功能特性。
It packages up a lot of the information. It orchestrates multiple alums. It's got a GUI that allows

> **译**：它打包了大量信息，编排调用了多个大模型，并且拥有一个 GUI，能让你
you to audit some of its work. So for example, it will cite sources and you can imagine inspecting

> **译**：对其工作成果进行审核。例如，它会引用来源，你可以想象去查阅它们。
them. And it's got an autonomy slider. You can either just do a quick search or you can do research

> **译**：它还具备自主性滑块。你可以选择进行快速搜索，或者进行研究，
or you can do deep research and come back 10 minutes later. So this is all just varying levels

> **译**：也可以进行深度研究并在 10 分钟后再回来。因此，这些全部都是你对工具放权的不同自主级别。
of autonomy that you give up to the tool. So I guess my question is, I feel like a lot of

> **译**：所以我想问的是，我感觉许多
lot of software will become partially autonomous.

> **译**：软件都将变得部分自主。
I'm trying to think through like, what does that look like?

> **译**：我一直在思考：这究竟会是什么样子？
And for many of you who maintain products and services,

> **译**：对于在座许多维护产品和服务的各位来说，
how are you going to make your products and services partially autonomous?

> **译**：你们将如何让自己的产品和服务变得部分自主呢？
Can an LLM see everything that a human can see?

> **译**：LLM 能否看到人类能看到的一切？
Can an LLM act in all the ways that a human could act?

> **译**：LLM 能否以人类可以采取的所有方式进行行动？
And can humans supervise and stay in the loop of this activity?

> **译**：人类又能否进行监督并保持对这一活动的介入（stay in the loop）？
Because again, these are fallible systems that aren't yet perfect.

> **译**：因为归根结底，这些都是尚未完美的、容易出错的系统。
And what does a diff look like in Photoshop or something like that?

> **译**：那么，在 Photoshop 或类似软件中，代码差异对比（diff）会是什么样子的？
You know?
And also a lot of the traditional software right now, it has

> **译**：而且，现在许多传统软件都拥有
all these switches and all this kind of stuff that's all designed for human.

> **译**：各种开关以及诸如此类专门为人类设计的繁琐东西。
All of this has to change and become accessible to LLMs.

> **译**：所有这些都必须改变，变得对 LLM 可访问。
So one thing I want to stress with a lot of these LLM apps that I'm not sure it gets as much

> **译**：因此，我想在很多这类 LLM 应用中强调的一点是，我不确定它是否得到了足够的……
attention as it should is we're now kind of like cooperating with AIs and usually they

> **译**：我们现在的这种注意力机制或合作模式，有点像我们在与 AI 合作，通常它们
are doing the generation and we as humans are doing the verification.

> **译**：负责生成内容，而我们人类则负责进行验证。
It is in our interest to make this loop go as fast as possible so we're getting a lot of work

> **译**：让这个闭环运转得尽可能快符合我们的利益，这样我们就能完成大量工作
done.
There are two major ways that I think this can be done.

> **译**：我认为主要有两种方法可以做到这一点。
Number one, you can speed up verification a lot.

> **译**：第一，你可以极大地加快验证速度。
And I think GUIs, for example, are extremely important to this because a GUI utilizes your computer

> **译**：我认为图形用户界面（GUI）等对此极其重要，因为 GUI 能够充分利用我们脑中的计算机视觉处理能力（GPU）。
vision GPU in all of our head.

> **译**：GPU 在我们脑子里。
Reading text is effortful and it's not fun, but looking at stuff is fun and it's just kind of like

> **译**：阅读文本是费力的而且没什么乐趣，但观察各种事物很有趣，它就像是通往你大脑的高速公路。
a highway to your brain.

> **译**：所以我觉得 GUI 对于系统审计以及各种视觉表示形式非常有用。
So I think GUIs are very useful for auditing systems and visual representations in general.

> **译**：所以我觉得 GUI 对于系统审计以及各种视觉表示形式非常有用。
And number two, I would say is we have to keep the AI on the leash.

> **译**：第二，我要说的是我们必须用绳子牵住 AI。
I think a lot of people are getting way over-exeastern.

> **译**：我认为很多人对 AI 代理过于兴奋了，对我来说，如果向我的代码库提交一个包含 1000 行代码的 diff，这其实并没有什么用。
with AI agents and it's not useful to me to get a diff of 1,000 lines of code to my repo.

> **译**：对我来说，如果向我的代码库提交一个包含 1000 行代码的 diff，这其实并没有什么用。
Like I have to, I'm still the bottom link, right?

> **译**：就像我必须……我仍然是那个最后的瓶颈，对吧？
Even though that 1,000 lines come out instantly, I have to make sure that this thing is not introducing bugs.

> **译**：尽管这 1000 行代码是瞬间生成的，但我必须确保这东西没有引入 Bug。
It's just like, and that is doing the correct thing, right?

> **译**：就好像……而且它确实在做正确的事情，对吧？
And that there's no security issues and so on.

> **译**：并且没有安全问题等等。
So I think that, yeah, basically, we have to sort of like,

> **译**：所以我觉得，是的，基本上我们必须……
it's in our interest to make the flow of these two go very, very, very, very.

> **译**：让这两者之间的信息流转得非常非常快，这符合我们的利益，而且我们必须想法设法把 AI 拴在绳子上，因为它往往会过度反应。
fast and we have to somehow keep the AI on the leash because it gets way too overreactive.

> **译**：因为它往往会过度反应。
It's kind of like this.

> **译**：有点像这样。
This is how I feel when I do AI-assisted coding.

> **译**：这就是我进行 AI 辅助编程时的感受。
If I'm just byte coding, everything is nice and great, but if I'm actually trying to get work done,

> **译**：如果我只是写写代码，一切都很好很棒，但如果我实际上是想把工作做好，
it's not so great to have an overreactive agent doing all this kind of stuff.

> **译**：有一个过度反应的代理在做各种各样的事情，其实感觉并不是很好。
So this slide is not very good, I'm sorry, but I guess I'm trying to develop, like many of you,

> **译**：所以这张幻灯片不太好，真抱歉，不过我想我和你们很多人一样，正在努力开发
some ways of utilizing these agents in my coding workflow and to do AI-assisted coding.

> **译**：在我的编码工作流中利用这些代理以及进行 AI 辅助编程的方法。
And in my own work, I'm always scared to get way too big diff.

> **译**：在我的个人工作中，我总是害怕看到过大的 diff。
I always go in small incremental chunks.

> **译**：我总是采用较小的增量块来推进。
I want to make sure that everything is good.

> **译**：我希望确保一切都很好。
I want to spin this loop very, very fast,

> **译**：我希望让这个闭环转得非常非常快，
and I sort of work on small chunks of single concrete thing.

> **译**：我倾向于在单一的具体小任务区块上工作。
And so I think many of you probably are developing similar ways of working with LLMs.

> **译**：所以我想你们当中很多人可能也在开发类似的使用大模型的工作方式。
I also saw a number of block posts that try to develop these best practices for working with LLMs.

> **译**：我也看到了一些博客文章，试图总结出这些使用大模型的最佳实践，
and here's one that I read recently and I thought was quite good.

> **译**：这是我最近读到的一篇，我觉得写得相当不错。
And it kind of discussed some techniques,

> **译**：它讨论了一些技术，
and some of them have to do with how you keep the AI on the leash.

> **译**：有些方法与如何控制 AI、防止它脱缰有关。
And so as an example, if you are prompting, if your prompt is big, then the AI might not do exactly what you wanted.

> **译**：打个比方，如果你在写提示词，如果提示词太长，AI 可能无法完全按照你的预期执行。
And in that case, verification will fail.

> **译**：这种情况下，验证就会失败。
You're going to ask for something else.

> **译**：你将不得不让它重新做。
If a verification fails, then you're going to start spinning.

> **译**：如果验证失败，系统就会陷入循环。
So it makes a lot more sense to spend a bit more time to be more concrete in your prompts,

> **译**：因此，花更多时间让提示词更加具体，其实要合理得多，
which increases the probability of successful verification, and you can move forward.

> **译**：这样能提高验证成功的概率，从而顺利推进。
And so I think a lot of us are going to end up finding techniques like this.

> **译**：所以我认为我们很多人最终都会找到这类技巧。
I think in my own work as well, I'm currently interested in what education looks like in

> **译**：就我自己的工作而言，目前我也对在有了 AI 和大语言模型之后，
and
together with kind of like now that we have AI and LLMs, what does education look like?

> **译**：教育会变成什么样很感兴趣。
And I think a large amount of thought for me goes into how we keep AI on the leash.

> **译**：我认为，我很大一部分精力都花在思考如何约束 AI、防止其失控上。
I don't think it just works to go to ChashyPT and be like, hey, teach me physics.

> **译**：我觉得直接去 ChatGPT 那里说“嘿，教我物理”是行不通的。
I don't think this works because the AI is like gets lost in the woods.

> **译**：我认为这不管用，因为 AI 会像在树林里迷路一样不知所措。
And so for me, this is actually two separate apps, for example.

> **译**：所以对我来说，这实际上是两个独立的应用程序。
There's an app for a teacher that creates courses, and then there's an app that takes courses and serves them to students.

> **译**：一个用于教师创建课程，另一个则负责获取课程并将其推送给学生。
And in both cases, we now have this intermediate artificial.

> **译**：在这两种情况下，我们现在都有了一个中间产物——
fact of a course that is auditable and we can make sure it's good.

> **译**：那就是可审计、能确保质量的课程。
We can make sure it's consistent.

> **译**：我们可以确保它的质量。
And the AI is kept on the leash with respect to a certain syllabus, a certain like progression

> **译**：我们可以确保它是前后一致的，并且 AI 在特定大纲、特定项目进展等方面能够受到约束。
of projects and so on.

> **译**：等等。
And so this is one way of keeping the AI on the leash and I think has a much higher likelihood

> **译**：所以这也是约束 AI 的一种方式，我认为它的成功概率要高得多。
of working.
And the AI is not getting lost in the woods.

> **译**：而且 AI 也不会在树林里迷失方向。
One more kind of analogy I wanted to sort of allude to is I'm not a no stranger to partial

> **译**：我还想顺便提一个类比，我对部分自动驾驶并不陌生，
autonomy and I've kind of worked on this, I think, for five years at Tesla.

> **译**：我想我在特斯拉已经从事这方面工作五年了。
And this is also a problem.

> **译**：这也是一个问题。
partial autonomy product and shares a lot of the features.

> **译**：这是一个部分自动驾驶产品，并具备许多相同的特性。
Like for example, right there in the instrument panel is the GUI of the autopilot.

> **译**：比如，仪表盘上正显示着自动驾驶仪的图形用户界面。
So it's showing me what the neural network sees and so on.

> **译**：它向我展示了神经网络所看到的内容，诸如此类。
And we have the autonomy slider where over the course of my tenure there, we did more and more

> **译**：我们还有自动驾驶等级滑块，在我任职期间，我们为用户完成了越来越多的自动化任务。
autonomous tasks for the user.

> **译**：任务。
And maybe the story that I wanted to tell very briefly is, actually the first time I drove a self-driving

> **译**：我想简要分享的一个故事是，实际上我第一次开自动驾驶汽车是在 2013 年。
vehicle was in 2013.

> **译**：当时我有一个在 Waymo 工作的朋​​友，他提出带我在帕洛阿尔托兜风。
And I had a friend who worked at Waymo and he offered to give me a drive around Palo Alto.

> **译**：这张照片是我当时用 Google Glass 拍的。
I took this picture using Google Glass at the time.

> **译**：Google Glass。
And many of you are so young that you might not even know what that is.

> **译**：你们很多人都很年轻，可能都不知道那是什么。
But yeah, this was like older age at the time.

> **译**：不过说实话，那是当时稍微早一点的事情了。
And we got into this car and we went for about a 30 minute drive around Palo Alto, highways,

> **译**：我们上了车，在帕洛阿尔托周围开了大约 30 分钟，包括高速公路、街道等等。
streets and so on.

> **译**：街道等等。
And this drive was perfect.

> **译**：而这次试驾堪称完美。
There was zero interventions.

> **译**：零接管，零人工介入。
And this was 2013, which is now 12 years ago.

> **译**：那是 2013 年，距今已经 12 年了。
And it kind of struck me because at the time when I had this perfect drive, this perfect

> **译**：这让我深有感触，因为当时经历这场完美的试驾、完美的演示时，我觉得，哇，自动驾驶马上就要实现了，因为这东西真的能跑，太不可思议了。
demo, I felt like, wow, self-driving is imminent because this

> **译**：因为这东西真的能跑，太不可思议了。
just work. This is incredible. But here we are 12 years later and we are still working on

> **译**：但 12 年后的今天，我们仍然在攻克自动驾驶，我们仍然在研发驾驶智能体。
autonomy. We are still working on driving agents. And even now, we haven't actually fully solved

> **译**：甚至到现在，我们还没有真正完全解决这个问题。
the problem. Like, you may see Waymos going around and they look driverless, but, you know, there's

> **译**：比如，你可能会看到 Waymo 在路上行驶，它们看起来好像没有驾驶员，但你知道的，背后其实还有很多远程遥控以及大量的人工介入。
still a lot of teleoperation and a lot of human in the loop of a lot of this driving. So we still haven't

> **译**：所以我们依然没有宣布完全成功，但我认为它在现阶段肯定会成功，只是过程相当漫长。
even declared success, but I think it's definitely like going to succeed at this point, but it just

> **译**：只是过程相当漫长。
took a long time. And so I think like this software is really

> **译**：因此我认为这类软件确实非常棘手，就像驾驶本身一样棘手。
tricky, I think in the same way that driving is tricky. And so when I see things like,

> **译**：所以当我看到诸如“2025 年是智能体元年”之类的说法时，我感到非常担忧，我觉得这其实将是“智能体的十年”，这需要相当长一段时间。
oh, 2025 is the year of agents, I get very concerned and I kind of feel like, you know, this is the

> **译**：我觉得这其实将是“智能体的十年”，这需要相当长一段时间。
decade of agents and this is going to be quite some time. We need humans in the loop. We need to

> **译**：我们需要人在环路中，我们需要谨慎推进。
do this carefully. This is software. Let's be serious here. One more kind of analogy that I always

> **译**：这是软件，让我们务实一点。还有一个我经常思考的类比是“钢铁侠战衣”。
think through is the Iron Man suit. I think this is, I always love Iron Man. I think it's like so,

> **译**：我一直很喜欢钢铁侠。
correct in a bunch of ways with respect to technology and how it will play out.

> **译**：我认为它在很多方面都极其准确地预言了技术及其发展走向。
And what I love about the Iron Man suit is that it's both an augmentation and Tony Stark can drive it

> **译**：钢铁侠战衣最棒的地方在于，它既是一种增强现实（能力）的装备——托尼·斯塔克可以驾驭它，同时它也是一个智能体。

<figure>
  <img src="assets/slide-llm-os.jpg" alt="现场原版 Slide：LLM 作为新一代操作系统的分层架构">
  <figcaption>现场实景：<strong>现场原版 Slide：LLM 作为新一代操作系统的分层架构</strong></figcaption>
</figure>

and it's also an agent. And in some of the movies, the Iron Man suit is quite autonomous and can

> **译**：在某些电影里，钢铁侠战衣具有相当高的自主性，能够到处飞来飞去、寻找托尼，诸如此类。
fly around and find Tony and all this kind of stuff. And so this is the autonomy slider is we can be,

> **译**：这就是所谓的“自主性滑块”（autonomy slider），我们可以构建增强人类能力的工具，也可以构建智能体，而我们其实希望两者兼顾。
we can build augmentations or we can build agents and we kind of want to do a bit of both. But at this

> **译**：而我们其实希望两者兼顾。
stage, I would say working with fallible LLMs and so on, I would say, you know, it's less Iron Man robots and

> **译**：但在现阶段，面对容易出错的大模型等等，我想说，我们要造的与其说是“钢铁侠机器人”，不如说是“钢铁侠战衣”。
more Iron Man suits that you want to build. It's last like building flashy demos of autonomous

> **译**：这不应该像是去打造炫酷的自主智能体演示，而更应该是去开发部分自主化的产品。
agents and more building partial autonomy products. And these products have custom GUIs and

> **译**：这些产品拥有定制的图形用户界面和优秀的 UI/UX，我们努力做到这一点。
UIUX and we're trying to, and this is done so that the generation verification loop of the human

> **译**：其目的在于让人类的“生成-验证”循环变得非常非常快。
is very, very fast. But we are not losing the sight of the fact that it is in principle possible

> **译**：但我们没有忽视这样一个事实：从原理上讲，自动化这项工作是完全可能的。
to automate this work. And there should be an autonomy slider in your product and you should

> **译**：你的产品中应该有一个“自主性滑块”，你应该思考如何调整这个滑块，让你的产品随着时间推移变得越来越自主。
be thinking about how you can slide that autonomy slider and make your product sort of more

> **译**：让你的产品随着时间推移变得越来越自主。
autonomous over time. But this is kind of how I think there's lots of opportunities

> **译**：这就是我认为这类产品蕴含着巨大机遇的方式。
in these kinds of products. I want to now switch gears a little bit and talk about one

> **译**：现在我想转换一下话题，谈谈另一个我认为非常独特的维度。
other dimension that I think is very unique. Not only is there a new type of programming

> **译**：不仅出现了一种能够实现自主性和软件的新型编程语言，而且正如我之前提到的，它的编程方式是……
language that allows for autonomy and software, but also as I mentioned, it's programmed in

> **译**：正如我之前提到的，它的编程方式是……
English, which is this natural interface. And suddenly everyone is a programmer

> **译**：英语，也就是这种自然的交互界面。突然之间，每个人都成了程序员，
because everyone speaks natural language like English. So this is extremely

> **译**：因为每个人都会说像英语这样的自然语言。所以这对我来说极度看好、非常有意思，而且我也认为这是前所未有的。过去，
bullish and very interesting to me and also completely unprecedented, I would say. It used

> **译**：过去，
to be the case that you need to spend

> **译**：你可能需要花上 3 到 10 年的时间去学习某样东西，才能在软件领域做成点事情。现在情况已经完全变了。
to 10 years studying something to be able to do something in software. This is not the case anymore.

> **译**：现在情况已经完全变了。
So I don't know by any chance. Anyone has heard of vibe coding.

> **译**：所以，我不知道有没有人听说过“氛围编程”（vibe coding）。
This is the tweet that kind of like introduced this, but I'm told that this is now like a major

> **译**：这就是那条引入这个概念的推文，但我听说它现在已经成了一个超级大热梗。关于这个有个有趣的故事：我玩 Twitter 大概有 15 年左右了，
meme. Fun story about this is that I've been on Twitter for like 15 years or something

> **译**：我玩 Twitter 大概有 15 年左右了，
like that at this point and I still have no clue which tweet will become viral and which tweet

> **译**：到现在我依然毫无头绪，究竟哪条推文会火遍全网，哪条会石沉大海、无人问津。
like fizzles and no one cares.

> **译**：哪条会石沉大海、无人问津。
And I thought that

> **译**：而我本以为，
this tweet was going to be the latter. I don't know, it was just like a shower of thoughts,

> **译**：这条推文会属于后者。我不知道，这只是一时兴起的胡思乱想，
but this became like a total meme and I really just can't tell. But I guess like it struck a chord

> **译**：但它却变成了一个彻底的大热梗，我真的完全捉摸不透。不过我想它大概是触动了大家的共鸣，
and gave a name to something that everyone was feeling but couldn't quite say in words.

> **译**：为一种所有人心里都有所感受、却又说不清道不明的事物赋予了一个名字。
So now there's Wikipedia page and everything. This is like,

> **译**：所以现在连维基百科页面都有了，什么都有。这感觉就像是，
Yeah, this is like a major contribution now or something like that. So

> **译**：是的，这现在就像是一项重大贡献之类的东西。所以，
So Tom Wolfe from Huggin' Face shared this beautiful video that I really love.

> **译**：Hugging Face 的托姆·沃尔夫（Tom Wolfe）分享了这段我非常喜欢的精彩视频。
Yeah!
These are kids' vibe coding.

> **译**：这些小孩子在进行氛围编程。
And I find that this is such a wholesome video.

> **译**：我发现这段视频真的太治愈、太美好了。
Like, I love this video.

> **译**：我是说，我太喜欢这个视频了。
Like, how can you look at this video and feel bad about the future?

> **译**：怎么会有人看了这个视频对未来感到悲观呢？
The future is great.

> **译**：未来一片光明。
I think this will end up being like a gateway drug to software development.

> **译**：我认为这最终会成为通往软件开发的“敲门砖”或入门毒品。
I'm not a domer about the future of the generation.

> **译**：我对这一代人的未来一点也不悲观。
of the generation.

> **译**：这一代人的未来。
And I think, yeah, I love this video.

> **译**：所以我想，是的，我真的很喜欢这段视频。
So I tried bytecoding a little bit as well because it's so fun.

> **译**：所以我自己也尝试了一点氛围编程，因为这实在太有趣了。
So, bi-coating is so great when you want to build something super duper custom that doesn't appear to exist

> **译**：所以，当你想要构建某种超级无敌定制化、似乎并不存在的东西，
and you just want to wing it because it's a Saturday or something like that.

> **译**：而且恰逢周六只想随性发挥、凭感觉搞一把时，氛围编程简直太棒了。
So I built this iOS app and I can't actually program in Swift, but I was really shocked that I was able to build like a super basic app and I'm not going to

> **译**：所以我开发了这个 iOS 应用，其实我根本不会用 Swift 编程，但我真的很震惊，自己竟然能做出一个超级基础的应用——我甚至都不打算解释它，因为那实在太蠢了。
to explain it that's really dumb.

> **译**：因为那实在太蠢了。
But I kind of like, this was just like a day of work and this was running on my phone like later that.

> **译**：但我大概花了，这差不多就是一天的工期，它随后就在我的手机上运行起来了，就在那天晚些时候，
phone like later that.

> **译**：那天晚些时候，
day and I was like, wow, this is amazing.

> **译**：当时我就想：哇，这太惊艳了。
I didn't have to like read through Swift for like five days or something like that to like get started.

> **译**：我根本不用花上五天时间去通读 Swift 文档就能直接上手。
I also vibed this app called MenuGen.

> **译**：我还用“氛围编程”做了一个叫 MenuGen 的应用。
And this is a lot.

> **译**：这其实挺多的。
You can try it in MenuGen.app.

> **译**：你可以去 MenuGen.app 试试。
And I basically have this problem where I show up at a restaurant, I read through the menu and I have

> **译**：我基本上遇到过这样一个问题：我去了一家餐厅，通读菜单却发现
no idea what any of the things are, and I need pictures.

> **译**：完全不知道每道菜都是什么，我需要图片。
So this doesn't exist.

> **译**：所以这东西原本不存在。
So I was like, hey, I'm going to vibecode it.

> **译**：于是我想，嘿，我要用氛围编程把它搞定。
So this is what it looks like.

> **译**：这就是它的样子。
You go to Manugen.

> **译**：你打开 MenuGen。
That app.
And you go to Manugent.

> **译**：然后你访问 MenuGen。
You take a picture of a menu and then menu generates the images.

> **译**：你拍一张菜单的照片，接着 MenuGen 就会生成相应的图片。
And everyone gets $5 in credits for free when you sign up.

> **译**：注册时每个人都能免费获得 5 美元的额度。
And therefore, this is a major cost center in my life.

> **译**：因此，这是我生活中的一个主要成本中心。
So this is a negative revenue app for me right now.

> **译**：所以目前对我来说这是一个负收入的应用。
I've lost a huge amount of money on menu gem.

> **译**：我在 MenuGen 上亏了巨额资金。
Okay.
But the fascinating thing about menu gen for me is that the code of the vibe coding part, the code,

> **译**：但对我来说，关于 MenuGen 最迷人的地方在于，氛围编程的那个部分——代码，
was actually the easy part of Vip coding menu gen.

> **译**：其实反而是“氛围编程”制作 MenuGen 时最简单的那部分。
And most of it actually was when I tried to make it real

> **译**：而绝大部分的精力其实都花在我试图把它变成现实的时候，
so that you can actually have authentication and payments

> **译**：也就是你要搞定用户认证、支付、
in the domain name and the Versal deployment,

> **译**：域名以及 Vercel 部署的时候，
this was really hard, and all of this was not code.

> **译**：这真的很难，而且所有这些都不是代码。
All of this DevOps stuff was me in the browser clicking stuff.

> **译**：所有这些 DevOps 的东西，其实都是我在浏览器里点来点去。
And this was extreme slog and took another week.

> **译**：这简直是一场极度痛苦的苦差事，又花了我一个星期。
So it was really fascinating that I had the menugen basically demo

> **译**：所以真的很神奇，我基本上在几个小时内就让 MenuGen 的演示程序
working on my laptop in a few hours,

> **译**：在我的笔记本电脑上跑通了，
and then it took me a week because I was trying

> **译**：然后却花了我整整一周时间，因为我一直在尝试……
make it real.
And the reason for this is this was just really annoying.

> **译**：原因很简单，这实在是太烦人了。
So for example, if you try to add Google login to your web page,

> **译**：比如，如果你想在网页中添加 Google 登录，
I know this is very small, but just a huge amount of instructions of this clerk

> **译**：我知道字很小，但这有海量的说明，告诉你如何集成这个 Clerk 库。
library telling me how to integrate this.

> **译**：这太疯狂了。
And this is crazy.

> **译**：它告诉我要访问这个 URL，点击这个下拉菜单，选择那个，去到这里，
Like it's telling me go to this URL, click on this drop down, choose this, go to this,

> **译**：然后点击那个。
and click on that.

> **译**：这就好像它在指挥我做事。
And it's like telling me what to do.

> **译**：就像是一台计算机在告诉我应该采取哪些操作。
Like a computer is telling me the actions I should be taken.

> **译**：这一切本不该如此。
Like, you do it.
Why am I doing this?

> **译**：我为什么要这么做？
What the hell?
I had to follow all these instructions.

> **译**：我必须遵循所有这些指令。
This was crazy.

> **译**：这太疯狂了。
So I think the last part of my talk, therefore, focuses on can we just build for agents?

> **译**：因此，我认为我演讲的最后一部分专注于：我们能否直接为 AI 智能体（agents）进行构建？
I don't want to do this work.

> **译**：我不想做这些工作。
Can agents do?
Thank you.
Okay.
So roughly speaking, I think there's a new category of consumer and manipulator of digital information.

> **译**：所以粗略来讲，我认为出现了一类全新的数字信息消费者和操作者。
It used to be just humans through Goese or computers through APIs.

> **译**：过去，它仅仅是通过鼠标图形界面操作的人类，或者是通过 API 交互的计算机。
And now we have a completely new thing.

> **译**：而现在，我们有了一个全新之物。
agents
are computers, but they are human-like, kind of, right?

> **译**：它们是计算机，但某种程度上它们又很像人类，对吧？
They're people spirits.

> **译**：它们就像是数字世界的幽灵或心智。
There's people spirits on the internet,

> **译**：互联网上存在着这些“数字心智”，
and they need to interact with their software infrastructure.

> **译**：它们需要与软件基础设施进行交互。
But can we build for them?

> **译**：但是，我们能为它们进行构建吗？
It's a new thing.

> **译**：这是一个全新的事物。
So as an example, you can have Robboss.t.t.x on your domain,

> **译**：举个例子，你可以在你的域名下放置 robots.txt，
and you can instruct or advise, I suppose, webcrawlers

> **译**：以此指导或建议网络爬虫
on how to behave on your website.

> **译**：应该如何在你的网站上行为。
In the same way, you can have maybe ellms.txtfile,

> **译**：同理，你也许可以拥有一个 llms.txt 文件，
which is just a simple markdown that's telling LLMs what this domain is about.

> **译**：这只是一份简单的 Markdown 文件，用来告诉大模型这个域名的主要内容。
And this is very readable to an LLM.

> **译**：大模型对这种格式非常易读。
If it had to instead,

> **译**：如果它不得不转而去获取你网页的 HTML 并试图解析它，
get the HTML of your web page and try to parse it.

> **译**：那将非常容易出错且困难重重，
This is very error prone and difficult,

> **译**：而且它们会弄砸，根本行不通。
and we'll screw it up, and it's not going to work.

> **译**：因此，我们可以直接与大模型对话。
So we can just directly speak to the LLM.

> **译**：目前有大量的文档都是专门为人类编写的。
It's worth it.
A huge amount of documentation is currently written for people.

> **译**：所以你会看到诸如列表、加粗和图片之类的元素。
So you will see things like lists and bold and pictures.

> **译**：而这些是无法直接被大模型访问的。
And this is not directly accessible by an LLM.

> **译**：因此我看到现在有些服务正在将它们的许多文档转型，使其专门面向大模型。
So I see some of the services now are transitioning

> **译**：Vercel 和 Stripe 就是其中的先行者。
a lot of their docks to be specifically for LLMs.

> **译**：不过，我还看到了其他几家也已经这样做了。
So Vursell and Stripe, as an example,

> **译**：它们以 Markdown 格式提供文档。
are early movers here.

> **译**：（注：原文中索引 520 与 521 的片段对应，这里保持完整覆盖）
But there are a thing.

> **译**：但它们确实存在。
few more that I've seen already.

> **译**：我已经见过好几家了。
And they offer their documentation in Markdown.

> **译**：它们提供 Markdown 格式的文档。
Markdown is super easy for LLMs to understand.

> **译**：Markdown 对大语言模型来说非常容易理解。
This is great.
Maybe one simple example from my experience as well.

> **译**：也许可以分享一个我自己的简单例子。
Maybe some of you know, 3 Blue, 1 Brown.

> **译**：可能在座的一些人知道 3Blue1Brown。
He makes beautiful animation videos on YouTube.

> **译**：他在 YouTube 上制作精美的动画视频。
Yeah, I love this library so that he wrote Manon.

> **译**：是的，我很喜欢他编写的 Manim 这个库。
And I wanted to make my own.

> **译**：而我也想制作自己的动画。
And there's extensive best.

> **译**：并且那里有非常详尽的文档。
documentation on how to use mannum.

> **译**：关于如何使用 Manim 的文档。
And so I didn't want to actually read through it.

> **译**：所以我其实不想逐字逐句去阅读它。
So I copy-pasted the whole thing to an LLM.

> **译**：于是我把整个文档复制粘贴给了一个大语言模型。
And I described what I wanted.

> **译**：然后我描述了想要的效果。
And it just worked out of the box.

> **译**：结果它直接就成功了。
Like LLM just bi-coded me in animation exactly what I wanted.

> **译**：就像大语言模型直接为我用代码编写出了我想要的动画。
And I was like, wow, this is amazing.

> **译**：当时我就觉得，哇，这太神奇了。
So if we can make docs legible to LLMs,

> **译**：所以如果我们能让文档对大语言模型更加可读，
it's going to unlock a huge amount of kind of views.

> **译**：将会释放出巨大的使用价值。
And I think this is wonderful and should happen more.

> **译**：我认为这非常棒，而且应该更多地发生。
The other thing I wanted to point out is that you do

> **译**：我想指出的另一件事是，遗憾的是你确实必须这么做。
unfortunately have to.

> **译**：这不仅仅是把你的文档拿来并让它们出现在……中。
It's not just about taking your docks and making them appear in

> **译**：那是最简单的部分。
markdown.
That's the easy part.

> **译**：我们实际上必须修改文档，因为任何时候只要你的文档写着“点击”，这就是不好的。
We actually have to change the docs because anytime your docks say click, this is bad.

> **译**：大语言模型目前无法原生执行这个操作。
And LLM will not be able to natively take this action right now.

> **译**：所以例如 Vercel 正在将每一个“点击”替换为等效的 curl 命令，
So Burssel, for example, is replacing every occurrence of click with the equivalent curl command

> **译**：这样你的 AI 智能体就可以代表你执行该操作。
that your LLM agent could take on your behalf.

> **译**：所以我认为这非常有趣。
And so I think this is very interesting.

> **译**：然后，当然还有 Anthropic 的模型上下文协议（MCP），这也是另一种方式。
And then of course there's a model context protocol from Enthropic and this is also another way.

> **译**：这是一种直接与智能体对话的协议，将智能体视为数字世界的全新消费者和操纵者。
It's a protocol of speaking directly to agents as this new consumer and manipulator of digital

> **译**：所以我非常看好这些理念。
information.
So I'm very bullish on these ideas.

> **译**：我真的很喜欢的另一件事是，有许多大大小小的工具正在帮助以对 LLM 非常友好的格式摄取数据。
The other thing I really like is a number of little tools here and there that are helping ingest

> **译**：例如，当我访问一个 GitHub 仓库（比如我的 nanoGPT 仓库）时，我无法直接将其喂给大语言模型并询问有关它的问题。
data in like very LLM friendly formats.

> **译**：因为你知道，这是 GitHub 面向人类的界面。
So for example, when I go to a GitHub repo, like my NANGPT repo, I can't feed this to an LLM and ask questions about it.

> **译**：所以当你把网址从 GitHub 改为 GitIngest 时，它实际上会把所有文件连接成一个巨大的文本，
Because it's, you know, this is a human interface of GitHub.

> **译**：并创建目录结构等，这样就可以直接复制粘贴到你最喜欢的大语言模型中了。
So when you just change the URL from GitHub to Git ingest, then this will actually concatenate all the files into a single giant text,

> **译**：所以，当你把 GitHub 的 URL 改成 Git ingest 时，它实际上会把所有文件连接成一个巨大的文本，
and it will create a directory structure, et cetera, and this is ready to be copy-pasted into your favorite LLM,

> **译**：并且它会创建一个目录结构等等，这样就可以直接复制并粘贴到你最喜欢的 LLM 中了。
LLM.
you can do stuff.

> **译**：你可以做各种各样的事情。
Maybe even more a dramatic example of this is DeepWiki, where it's not just the raw content

> **译**：也许这方面一个更戏剧性的例子是 DeepWiki，它不仅包含这些文件的原始内容，
of these files, this is from Devon, but also like they have Devon basically do analysis of the GitHub

> **译**：这是来自 Devon 的项目，同时它们还会让 Devon 对 GitHub 仓库进行分析，
repo, and Devon basically builds up a whole docs pages just for your repo, and you can imagine that

> **译**：Devon 基本上会直接为你的仓库生成整套文档页面，你可以想象这对于将内容复制到你的 LLM 中会有多么大帮助。
this is even more helpful to copy based into your LLM.

> **译**：你可以想象这对于将内容复制到你的 LLM 中会有多么大帮助。
So I love all the little tools that basically where you just change the URL and it makes something

> **译**：所以我很喜欢所有那些小工具，你只需更改网址，就能让某些内容对 LLM 更加友好和可访问。
accessible to an LLM.

> **译**：就能让某些内容对 LLM 更加友好和可访问。
So this is all well and great, and I think there should just be.

> **译**：所以这一切都很好，而且我认为这方面应该有。
be a lot more of it.

> **译**：应该有更多这样的工具。
One more note I wanted to make is that it is absolutely possible that in the future, LLMs will

> **译**：我想提出的另一个观点是，在未来，LLM 绝对有可能，
be able to, it's not even future this is today, they'll be able to go around and they'll be able

> **译**：甚至不用等未来，这就是现在的现状，它们将能够到处浏览并点击各种东西等等。
to click stuff and so on.

> **译**：它们将能够到处浏览并点击各种东西等等。
But I still think it's very worth basically meeting LLM halfway, LMs halfway, and making it easier

> **译**：但我依然认为，与 LLM 保持“半路相迎”非常值得，让它们更容易访问所有这些信息，
for them to access all this information, because this is still fairly expensive, I would say,

> **译**：因为使用浏览和点击的方式目前看来仍然相当昂贵，我也觉得会困难得多。
to use, and a lot more difficult.

> **译**：而且我也觉得困难得多。
And so I do think that lots of software, there will be a long tail where it won't

> **译**：因此我确实认为，对于许多软件来说，会存在一个长尾效应，它们不会主动去进行调整，
like adapt because these are not like live player sort of repositories or digital infrastructure

> **译**：因为这些并不是那种活生生的、会积极互动的代码库或数字基础设施，
and we will need these tools.

> **译**：所以我们依然需要这些工具。
But I think for everyone else, I think it's very worth kind of like meeting in some middle

> **译**：但我认为对于其他人来说，在某种程度上“折中相迎”是非常值得的。
point.
So I'm bullish on both if that makes sense.

> **译**：所以如果说得通的话，我对这两种方向都很看好。
So in summary, what an amazing time to get into the industry.

> **译**：总之，现在加入这个行业是一个多么令人惊叹的时代。
We need to rewrite a ton of code.

> **译**：我们需要重写大量的代码。
A ton of code will be written by professionals and by coders.

> **译**：大量的代码将由专业人士和程序员来编写。
These LLMs are kind of like utilities, kind of like fabs, but they're kind of especially like operating

> **译**：这些 LLM 有点像公用事业，有点像晶圆厂，但它们尤其像操作系统。
systems.
But it's so early.

> **译**：但这一切还处于非常早期的阶段。
It's like 1960s of operating systems.

> **译**：这就像是操作系统的 20 世纪 60 年代。
And I think a lot of the analogies cross over.

> **译**：而且我认为很多类比都是相通的。
And these LLMs are kind of like these fallible, you know,

> **译**：这些 LLM 有点像是那些反复无常的、你知道的、
people spirits that we have to learn to work with.

> **译**：我们必须学会与之合作的精灵。
And in order to do that properly, we need to adjust our infrastructure towards it.

> **译**：为了妥善做到这一点，我们需要相应地调整我们的基础设施。
So when you're building these LLM apps, I described some of the ways of working effectively

> **译**：因此，当你构建这些 LLM 应用时，我介绍了一些与这些 LLM 进行有效合作的工作方式，以及使这种合作成为可能的一些工具。
with these LLMs and some of the tools that make that kind of possible.

> **译**：以及使这种合作成为可能的一些工具。
And how you can spin this loop very, very quickly and basically create

> **译**：以及你如何能够非常、非常快速地转动这个反馈循环，并基本上创造出适应任何产品的成果。
partial to any products.

> **译**：并基本上创造出适应任何产品的成果。
And then, yeah, a lot of code has to also be written for the agents more directly.

> **译**：然后，是的，还必须为智能体更直接地编写大量的代码。
But in any case, going back to the Iron Man Suit analogy, I think what we'll see over the next

> **译**：但无论如何，回到“钢铁侠战衣”这个比喻，我认为在未来大约十年里，我们将看到这个滑块从左向右移动。
decade roughly is we're going to take the slider from left to right.

> **译**：我们将看到这个滑块从左向右移动。
And it's going to be very interesting to see what that looks like.

> **译**：而且看到那会是什么样子将会非常有趣。
And I can't wait to build it with all of you.

> **译**：我迫不及待地想和大家一起把它造出来。
Thank you.
Thank you.
generated by yt-transcribe

> **译**：由 yt-transcribe 生成
