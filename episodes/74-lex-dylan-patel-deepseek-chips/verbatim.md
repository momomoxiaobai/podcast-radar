# Lex Fridman × Dylan Patel & Nathan Lambert: DeepSeek, NVIDIA, TSMC, Stargate · 完整逐字稿

> **来源说明**：源自 Lex Fridman Podcast 官方英文完整逐字稿（https://lexfridman.com/deepseek-dylan-patel-nathan-lambert-transcript）
>
> **阅读导航**：本页为 100% 完整原始文本（零删减，支持上方关键词检索跳转）。快速把握核心结论请切换 [[tab:digest|精华摘要]]，图文结构化精读请切换 [[tab:transcript|精编文稿]]，人物与概念速查见 [[tab:glossary|人物与术语]]。

---

## Host of the Lex Fridman Podcast.

<figure>
  <img src="assets/cover.jpg" alt="Lex Fridman Podcast #459 · 开场演播室实景（Dylan Patel / Nathan Lambert / Lex Fridman）">
  <figcaption>现场实景：<strong>Lex Fridman Podcast #459 · 开场演播室实景（Dylan Patel / Nathan Lambert / Lex Fridman）</strong></figcaption>
</figure>

## Table of Contents

**Lex Fridman** `[00:00:00]`: The following is a conversation with Dylan Patel and Nathan Lambert. Dylan runs SemiAnalysis, a well-respected research and analysis company that specializes in semiconductors, GPUs, CPUs, and AI hardware in general. Nathan is a research scientist at the Allen Institute for AI and is the author of the amazing blog on AI called Interconnects. They are both highly respected, read and listened to by the experts, researchers and engineers in the field of AI. And personally, I&#8217;m just a fan of the two of them, so I used the DeepSeek moment that shook the AI world a bit as an opportunity to sit down with them and lay it all out from DeepSeek, OpenAI, Google XAI, Meta, Anthropic to NVIDIA and DSMC, and to US-China-Taiwan relations and everything else that is happening at the cutting edge of AI. This conversation is a deep dive into many critical aspects of the AI industry.

> **译**：Lex Fridman：`[00:00:00]`：以下是我与迪伦·帕特尔（Dylan Patel）和内森·兰伯特（Nathan Lambert）的对话。迪伦运营着 SemiAnalysis，这是一家备受推崇的研究与分析公司，专门从事半导体、GPU、CPU 以及整个人体硬件与 AI 硬件的研究。内森是艾伦人工智能研究所（Allen Institute for AI）的研究科学家，也是备受欢迎的 AI 博客《Interconnects》的作者。他们二人都在 AI 领域的专家、研究人员和工程师中享有极高的声望，备受阅读与倾听。就我个人而言，我一直很崇拜他们两位，因此我借着 DeepSeek 震撼 AI 世界的这股热潮，坐下来与他们深入交流，全面梳理从 DeepSeek、OpenAI、谷歌 xAI、Meta、Anthropic 到英伟达和台积电，再到中美台关系以及 AI 最前沿正在发生的一切。这场对话深入探讨了 AI 行业的许多关键方面。

**** `[00:01:08]`: While it does get super technical, we try to make sure that it&#8217;s still accessible to folks outside of the AI field by defining terms, stating important concepts explicitly, spelling out acronyms, and in general, always moving across the several layers of abstraction and levels of detail. There is a lot of hype in the media about what AI is and isn&#8217;t. The purpose of this podcast in part is to cut through the hype, through the bullshit and the low resolution analysis and to discuss in detail how stuff works and what the implications are. Let me also, if I may comment on the new OpenAI o3-mini reasoning model, the release of which we were anticipating during the conversation and it did indeed come out right after. Its capabilities and costs are on par with our expectations as we stated. OpenAI o3-mini is indeed a great model, but it should be stated that DeepSeek-R1 has similar performance on benchmarks, is still cheaper and it reveals its chain of thought reasoning, which o3-mini does not. It only shows a summary of the reasoning, plus R1 is open weight and o3-mini is not.

**** `[00:02:29]`: By the way, I got a chance to play with o3-mini and anecdotal vibe check wise, I felt that o3-mini, specifically o3-mini high is better than R1. Still for me personally, I find that Claude Sonnet 3.5 is the best model for programming except for tricky cases where I will use o1 Pro to brainstorm. Either way, many more better AI models will come including reasoning models both from American and Chinese companies. They&#8217;ll continue to shift the cost curve, but the quote &#8220;DeepSeek moment&#8221; is indeed real. I think it will still be remembered five years from now as a pivotal event in tech history due in part to the geopolitical implications, but for other reasons to, as we discuss in detail from many perspectives in this conversation. This is the Lex Fridman podcast, to support it please check out our sponsors in the description. And now, dear friends, here&#8217;s Dylan Patel and Nathan Lambert.

## DeepSeek-R1 and DeepSeek-V3

**Lex Fridman** `[00:03:33]`: A lot of people are curious to understand China&#8217;s DeepSeek AI models, so let&#8217;s lay it out. Nathan, can you describe what DeepSeek-V3 and DeepSeek-R1 are, how they work, how they&#8217;re trained? Let&#8217;s look at the big picture and then we&#8217;ll zoom in on the details.

> **译**：Lex Fridman：`[00:03:33]`：很多人都很好奇想了解中国的 DeepSeek AI 模型，让我们来详细梳理一下。内森，你能介绍一下 DeepSeek-V3 和 DeepSeek-R1 是什么、它们是如何运作的、又是如何进行训练的吗？让我们先看宏观全局，然后再深入探讨细节。

**Nathan Lambert** `[00:03:50]`: DeepSeek-V3 is a new mixture of experts, transformer language model from DeepSeek who is based in China. They have some new specifics in the model that we&#8217;ll get into. Largely this is a open weight model and it&#8217;s a instruction model like what you would use in ChatGPT. They also released what is called the base model, which is before these techniques of post-training. Most people use instruction models today, and those are what&#8217;s served in all sorts of applications. This was released on, I believe, December 26th or that week. And then weeks later on January 20th, DeepSeek released DeepSeek-R1, which is a reasoning model, which really accelerated a lot of this discussion.

> **译**：Nathan Lambert：`[00:03:50]`：DeepSeek-V3 是由总部位于中国的 DeepSeek 推出的全新混合专家（MoE）Transformer 语言模型。模型中包含一些我们稍后会详细讨论的全新特性。总体而言，这是一个开源权重模型，同时也是一个类似于你在 ChatGPT 中使用的指令模型。他们还发布了所谓的基座模型，也就是在经历这些后训练技术之前的版本。如今大多数人使用的都是指令模型，它们被用于各种各样的应用程序中。这款模型是在 12 月 26 日或那周发布的。几周后的 1 月 20 日，DeepSeek 又发布了 DeepSeek-R1，这是一个推理模型，真正加速了这方面的许多讨论。

**** `[00:04:38]`: This reasoning model has a lot of overlapping training steps to DeepSeek-V3, and it&#8217;s confusing that you have a base model called V3 that you do something to to get a chat model and then you do some different things to get a reasoning model. I think a lot of the AI industry is going through this challenge of communications right now where OpenAI makes fun of their own naming schemes. They have GPT-4o, they have OpenIA o1, and there&#8217;s a lot of types of models, so we&#8217;re going to break down what each of them are. There&#8217;s a lot of technical specifics on training and go through them high level to specific and go through each of them.

**Lex Fridman** `[00:05:14]`: There&#8217;s so many places we can go here, but maybe let&#8217;s go to open weights first. What does it mean for a model to be open weights and what are the different flavors of open source in general?

> **译**：Lex Fridman：`[00:05:14]`：我们有很多话题可以展开，但或许我们可以先聊聊开源权重。模型开源权重意味着什么？总体而言，开源有哪些不同的类型？

**Nathan Lambert** `[00:05:24]`: This discussion has been going on for a long time in AI. It became more important since ChatGPT or more focal since ChatGPT at the end of 2022. Open weights is the accepted term for when model weights of a language model are available on the internet for people to download. Those weights can have different licenses, which is effectively the terms by which you can use the model. There are licenses that come from history and open source software. There are licenses that are designed by companies specifically all of Llama, DeepSeek, Qwen, Mistral, these popular names in open weight models have some of their own licenses. It&#8217;s complicated because not all the same models have the same terms. The big debate is on what makes a model open weight. It&#8217;s like, why are we saying this term? It&#8217;s a mouthful. It sounds close to open source, but it&#8217;s not the same.

> **译**：Nathan Lambert：`[00:05:24]`：这个话题在 AI 领域已经讨论了很久。自从 2022 年底 ChatGPT 问世以来，它变得更加重要、更加受关注。开源权重（open weights）是当今公认的术语，指语言模型的模型权重在互联网上公开供人们下载。这些权重可以采用不同的许可证，许可证实际上就是你使用该模型的条款。有些许可证源自历史悠久的开源软件，也有一些是公司专门设计的。诸如 Llama、DeepSeek、Qwen、Mistral 等开源权重领域的知名名字，都有它们自己的许可证。这很复杂，因为并非所有相同的模型都具有相同的条款。主要的争论在于，究竟是什么让一个模型成为开源权重模型。大家会想，我们为什么要用这个词？它听起来很拗口，读起来像开源，但其实并不一样。

**** `[00:06:17]`: There&#8217;s still a lot of debate on the definition and soul of open source AI. Open source software has a rich history on freedom to modify, freedom to take on your own, freedom for many restrictions on how you would use the software and what that means for AI is still being defined. For what I do, I work at the Allen Institute for AI, we&#8217;re a nonprofit, we want to make AI open for everybody and we try to lead on what we think is truly open source. There&#8217;s not full agreement in the community, but for us that means releasing the training data, releasing the training code, and then also having open weights like this. And we&#8217;ll get into the details of the models and again and again as we try to get deeper into how the models were trained, we will say things like the data processing, data filtering data quality is the number one determinant of the model quality.

**** `[00:07:09]`: And then a lot of the training code is the determinant on how long it takes to train and how fast your experimentation is. Without fully open source models where you have access to this data, it is hard to know&#8230; Or it&#8217;s harder to replicate. We&#8217;ll get into cost numbers for DeepSeek-V3 on mostly GPU hours and how much you could pay to rent those yourselves. But without the data, the replication cost is going to be far, far higher. And same goes for the code.

**Lex Fridman** `[00:07:37]`: We should also say that this is probably one of the more open models out of the frontier models.

> **译**：Lex Fridman：`[00:07:37]`：我们还应该指出，在所有前沿模型中，这可能是最开放的模型之一。

**Nathan Lambert** `[00:07:43]`: Yes.

> **译**：Nathan Lambert：`[00:07:43]`：是的。

**Lex Fridman** `[00:07:45]`: In this full spectrum where probably the fullest open source, like you said, open code, open data, open weights, this is not open code, this is probably not open data and this is open weights and the licensing is MIT license or it&#8217;s&#8230; There&#8217;s some nuance in the different models, but it&#8217;s towards the free&#8230; In terms of the open source movement, these are the good guys.

> **译**：Lex Fridman：`[00:07:45]`：在这个全谱系中，最彻底的开源可能就像你说的，包含开放代码、开放数据、开放权重。但这并不是开放代码，大概也不是开放数据，而是开放权重，并且其许可证采用的是 MIT 许可证，或者……不同的模型在细节上有些许细微差别，但它整体上是朝着免费的方向发展的……就开源运动而言，这些是好人。

**Nathan Lambert** `[00:08:13]`: Yeah. DeepSeek is doing fantastic work for disseminating understanding of AI. Their papers are extremely detailed in what they do and for other teams around the world, they&#8217;re very actionable in terms of improving your own training techniques. And we&#8217;ll talk about licenses more, the DeepSeek-R1 model has a very permissive license. It&#8217;s called the MIT license. That effectively means there&#8217;s no downstream restrictions on commercial use, there&#8217;s no use case restrictions. You can use the outputs from the models to create synthetic data.

> **译**：Nathan Lambert：`[00:08:13]`：是的。DeepSeek 在传播对 AI 的理解方面做出了极其出色的工作。他们的论文对所做的事情极其详尽，对于世界各地的其他团队来说，在改进你们自己的训练技术方面具有很强的可操作性。我们稍后会更多地讨论许可证，DeepSeek-R1 模型采用了非常宽松的许可证，名为 MIT 许可证。这意味着下游对其商业使用没有任何限制，也没有任何用例限制。你可以使用模型输出的内容来创建合成数据。

**** `[00:08:47]`: And this is all fantastic. I think the closest peer is something like Llama where you have the weights and you have a technical report. And the technical report is very good for Llama. One of the most read PDFs of the year last year is the Llama 3 paper, but in some ways it&#8217;s slightly less actionable. It has less details on the training specifics. I think less plots and so on. And the Llama 3 license is more restrictive than MIT. And then between the DeepSeek custom license and the Llama license, we could get into this whole rabbit hole, I think. We&#8217;ll make sure we want to go down the license rabbit hole before we do specifics.

**Lex Fridman** `[00:09:22]`: It should be stated that one of the implications that DeepSeek, it puts pressure on Llama and everybody else on OpenAI to push towards open source. And that&#8217;s the other side of open source is that you mentioned is how much is published in detail about it, so how open are you with the insights behind the code? How good is the technical reports? Are there hand wavy or is there actual details in there? And that&#8217;s one of the things that DeepSeek did well is they published a lot of the details.

> **译**：Lex Fridman：`[00:09:22]`：必须指出的是，DeepSeek 带来的影响之一就是向 Llama、所有人以及 OpenAI 施加了压力，迫使他们向开源方向推进。开源的另一个方面，正如你所提到的，是关于细节的披露程度——你对代码背后的见解有多开放？技术报告写得有多好？里面是含糊其辞，还是包含了实际的细节？这也是 DeepSeek 做得很好的地方之一，他们公布了大量的细节。

**Nathan Lambert** `[00:09:52]`: Especially in the DeepSeek-V3, which is their pre-training paper. They were very clear that they are doing interventions on the technical stack that go at many different levels. For example, on their to get highly efficient training, they&#8217;re making modifications at or below the CUDA layer for NVIDIA chips. I have never worked there myself and there are a few people in the world that do that very well, and some of them are at DeepSeek. These types of people are at DeepSeek and leading American frontier labs, but there are not many places.

> **译**：Nathan Lambert：`[00:09:52]`：特别是 DeepSeek-V3，这是他们的预训练论文。他们非常明确地表示，他们正在技术栈的许多不同层面上进行干预。例如，为了获得极高效的训练，他们甚至在英伟达芯片的 CUDA 层或其以下层进行了修改。我自己从未在那里工作过，世界上极少数人能把这一点做到极致，其中一些人就在 DeepSeek。这类人才在 DeepSeek 和美国领先的前沿实验室里都有，但数量并不多。

**Lex Fridman** `[00:10:25]`: To help people understand the other implication of open weights, just there&#8217;s a topic we&#8217;ll return to often here. There&#8217;s a fear that China, the nation might have interest in stealing American data, violating privacy of American citizens. What can we say about open weights to help us understand what the weights are able to do in terms of stealing people&#8217;s data?

> **译**：Lex Fridman：`[00:10:25]`：为了帮助大家理解开源权重的另一个影响——这里有一个我们会经常重回的话题：有一种担忧认为，中国这个国家可能有兴趣窃取美国数据、侵犯美国公民的隐私。关于开源权重，我们能说些什么来帮助大家理解这些权重在窃取人们数据方面到底能做到什么？

**Nathan Lambert** `[00:10:55]`: These weights that you can download from Hugging Face or other platforms are very big matrices of numbers. You can download them to a computer in your own house that has no internet and you can run this model and you&#8217;re totally in control of your data. That is something that is different than how a lot of language model usage is actually done today, which is mostly through APIs where you send your prompt to GPUs run by certain companies. And these companies will have different distributions and policies on how your data is stored, if it is used to train future models, where it is stored, if it is encrypted, and so on. The open weights are you have your fate of data in your own hands, and that is something that is deeply connected to the soul of open source.

> **译**：Nathan Lambert：`[00:10:55]`：你可以从 Hugging Face 或其他平台下载的这些权重，其实是非常巨大的数字矩阵。你可以把它们下载到自己家里一台没有联网的计算机上，然后运行这个模型，这样你的数据就完全掌握在你自己的手中。这与当今许多语言模型的实际使用方式有着本质的不同——现在大多数使用方式都是通过 API，将你的提示词发送到由特定公司运行的 GPU 上。这些公司对于你的数据如何存储、是否用于训练未来的模型、存储在哪里、是否加密等问题，有着不同的分发机制和政策。而开源权重意味着你将数据的命运掌握在自己手中，这与开源的灵魂深度契合。

**Lex Fridman** `[00:11:37]`: It&#8217;s not the model that steals your data, it&#8217;s whoever is hosting the model, which could be China if you&#8217;re using the DeepSeek app or it could be Perplexity. You&#8217;re trusting them with your data or OpenAI, you&#8217;re trusting them with your data. And some of these are American companies, some these are Chinese companies, but the model itself is not doing the stealing, it&#8217;s the host. All right, so back to the basics. What&#8217;s the difference between DeepSeek-V3 and DeepSeek-R1? Can we try to lay out the confusion potential?

> **译**：Lex Fridman：`[00:11:37]`：窃取你数据的不是模型，而是托管该模型的主体。如果你使用的是 DeepSeek 应用，托管方可能是中国；如果你使用的是 Perplexity，托管方就是他们。你在把数据托付给他们，或者托付给 OpenAI。其中有些是美国公司，有些是中国公司，但模型本身并没有在偷数据，进行窃取的是托管方。好了，让我们回到基础上来。DeepSeek-V3 和 DeepSeek-R1 有什么区别？我们能试着厘清一下潜在的混淆点吗？

**Nathan Lambert** `[00:12:11]`: Yes. For one, I have very understanding of many people being confused by these two model names, so I would say the best way to think about this is that when training a language model, you have what is called pre-training, which is when you&#8217;re predicting the large amounts of mostly internet text you&#8217;re trying to predict the next token. And what to know about these new DeepSeek models is that they do this internet large scale pre-training once to get what is called DeepSeek-V3 base. This is a base model, it&#8217;s just going to finish your sentences for you. It&#8217;s going to be harder to work with than ChatGPT. And then what DeepSeek did is they&#8217;ve done two different post-training regimes to make the models have specific desirable behaviors. What is the more normal model in terms of the last few years of AI, an instruct model, a chat model, a quote unquote &#8220;aligned model&#8221;, a helpful model. There are many ways to describe this is more standard post-training. This is things like instruction tuning, reinforcement learning from human feedback.

> **译**：Nathan Lambert：是的。首先，很多人对这两个模型名称感到困惑，我是非常理解的。所以最好的理解方式是，在训练语言模型时，有一个叫做预训练（pre-training）的阶段，也就是你在预测海量的、主要是互联网文本的过程中，试图预测下一个 Token。关于这些新款 DeepSeek 模型，需要了解的是，它们进行这种大规模互联网预训练只有一次，从而得到了所谓的 DeepSeek-V3 基础模型（base model）。这是一个基础模型，它的作用就是帮你把句子补全完整。它比 ChatGPT 更加难驾驭。然后，DeepSeek 进行了两种不同的后训练（post-training）方案，以使模型具备特定期望的行为。其中一种是近年来人工智能领域更常见的模型类型——指令模型（instruct model）、聊天模型（chat model），或者所谓的“对齐模型”（aligned model）、有用模型。有很多方法可以描述这种更标准的后训练，这包括指令微调（instruction tuning）、人类反馈强化学习（reinforcement learning from human feedback）等。

**** `[00:13:12]`: We&#8217;ll get into some of these words and this is what they did to create the DeepSeek-V3 model. This was the first model to be released and it is very high performant, it&#8217;s competitive with GPT-4, Llama 405B and so on. And then when this release was happening, we don&#8217;t know their exact timeline or soon after they were finishing the training of a different training process from the same next token prediction based model that I talked about, which is when this new reasoning training that people have heard about comes in in order to create the model that is called DeepSeek-R1. The R through this conversation is good for grounding for reasoning. And the name is also similar to OpenAI&#8217;s o1, which is the other reasoning model that people have heard about. And we&#8217;ll have to break down the training for R1 in more detail because for one we have a paper detailing it, but also it is a far newer set of techniques for the AI community, so it is a much more rapidly evolving area of research.

**Lex Fridman** `[00:14:11]`: Maybe we should also say the big two categories of training of pre-training and post-training. These are umbrella terms that people use, so what is pre-training and what is post-training and what are the different flavors of things underneath the post-training umbrella?

> **译**：Lex Fridman：也许我们还应该讲讲预训练和后训练这两个训练的大分类。这些是人们经常使用的统介词，那么什么是预训练，什么是后训练，后训练这个大伞下面又有哪些不同的类型呢？

**Nathan Lambert** `[00:14:28]`: Pre-training, I&#8217;m using some of the same words to really get the message across is you&#8217;re doing what is called autoregressive prediction to predict the next token in a series of documents. This is done over standard practice is trillions of tokens, so this is a ton of data that is mostly scraped from the web. And some of DeepSeek&#8217;s earlier papers, they talk about their training data being distilled for math. I shouldn&#8217;t use this word yet, but taken from Common Crawl and that&#8217;s a public access that anyone listening to this could go download data from the Common Crawl website. This is a crawler that is maintained publicly. Yes, other tech companies eventually shift to their own crawler and DeepSeek likely has done this as well as most frontier labs do. But this sort of data is something that people can get started with and you&#8217;re just predicting text in a series of documents.

> **译**：Nathan Lambert：预训练——我用一些相同的词来把核心意思传达清楚——就是进行所谓的自回归预测（autoregressive prediction），来预测一系列文档中的下一个 Token。根据标准做法，这通常需要在数万亿（trillions）个 Token 上进行，所以这是海量的数据，其中大部分是从网络上抓取的。在 DeepSeek 的早期论文中，他们谈到其训练数据是通过数学提炼出来的——我不应该这么早就用这个词——其实是从 Common Crawl 获取的。这是一个任何人听这个节目都可以去 Common Crawl 网站下载数据的公开访问渠道。这是一个公开维护的网络爬虫。是的，其他科技公司最终也会转而使用自己的爬虫，DeepSeek 大概率也是如此，就像大多数前沿实验室所做的那样。但这类数据是人们可以用来入门的，你只需在一系列文档中预测文本即可。

**** `[00:15:18]`: This can be scaled to be very efficient and there&#8217;s a lot of numbers that are thrown around in AI training like how many floating-point operations or flops are used. And then you can also look at how many hours of these GPUs that are used. And it&#8217;s largely one loss function taken to a very large amount of compute usage. You set up really efficient systems and then at the end of that you have the base model and pre-training is where there is a lot more of complexity in terms of how the process is emerging or evolving and the different types of training losses that you&#8217;ll use. I think this is a lot of techniques grounded in the natural language processing literature. The oldest technique which is still used today is something called instruction tuning or also known as supervised fine-tuning. These acronyms will be IFT or SFT.

**** `[00:16:16]`: People really go back and forth throughout them, and I&#8217;ll probably do the same, which is where you add this formatting to the model where it knows to take a question that is, explain the history of the Roman Empire to me or a sort of question you&#8217;ll see on Reddit or Stack Overflow. And then the model will respond in a information-dense but presentable manner. The core of that formatting is in this instruction tuning phase. And then there&#8217;s two other categories of loss functions that are being used today. One I&#8217;ll classify as preference fine-tuning. Preference fine-tuning is a generalized term for what came out of reinforcement learning from human feedback, which is RLHF. This reinforcement learning from human feedback is credited as the technique that helped ChatGPT break through. It is a technique to make the responses that are nicely formatted like these Reddit answers more in tune with what a human would like to read.

**** `[00:17:14]`: This is done by collecting pairwise preferences from actual humans out in the world to start and now AIs are also labeling this data and we&#8217;ll get into those trade-offs. And you have this contrastive loss function between a good answer and a bad answer. And the model learns to pick up these trends. There&#8217;s different implementation ways. You have things called reward models. You could have direct alignment algorithms. There&#8217;s a lot of really specific things you can do, but all of this is about fine-tuning to human preferences. And the final stage is much newer and will link to what is done in R1 and these reasoning models is I think OpenAI&#8217;s name for this, they had this new API in the fall, which they called the reinforcement fine-tuning API. This is the idea that you use the techniques of reinforcement learning, which is a whole framework of AI.

**** `[00:18:02]`: There&#8217;s a deep literature here to summarize, it&#8217;s often known as trial and error learning or the subfield of AI where you&#8217;re trying to make sequential decisions in a certain potentially noisy environment. There&#8217;s a lot of ways we could go down that, but fine-tuning language models where they can generate an answer and then you check to see if the answer matches the true solution. For math or code you have an exactly correct answer for math, you can have unit tests for code. And what we&#8217;re doing is we are checking the language model&#8217;s work and we&#8217;re giving it multiple opportunities on the same questions to see if it is right. And if you keep doing this, the models can learn to improve in verifiable domains to a great extent. It works really well. It&#8217;s a newer technique in the academic literature. It&#8217;s been used at frontier labs in the US that don&#8217;t share every detail for multiple years. This is the idea of using reinforcement learning with language models and it has been taking off especially in this DeepSeek moment.

**Lex Fridman** `[00:19:00]`: And we should say that there&#8217;s a lot of exciting stuff going on again across the stack, but the post-training probably this year, there&#8217;s going to be a lot of interesting developments in the post-training. We&#8217;ll talk about it. I almost forgot to talk about the difference between DeepSeek-V3 and R1 on the user experience side. Forget the technical stuff, forget all of that, just people that don&#8217;t know anything about AI, they show up. What&#8217;s the actual experience, what&#8217;s the use case for each one when they actually type and talk to it? What is each good at and that kind of thing?

> **译**：Lex Fridman：我们还应该指出，整个技术栈上下都有很多令人兴奋的进展，但后训练在今年可能会有很多有趣的动态。我们待会会聊到。我差点忘了讨论 DeepSeek-V3 和 R1 在用户体验方面的区别。抛开技术细节，抛开所有这些不谈，对于那些对 AI 一无所知、直接打开使用的人来说，两者的实际体验是什么？当他们真正键入和对话时，各自的使用场景是什么？它们分别擅长什么，诸如此类。

**Nathan Lambert** `[00:19:32]`: Let&#8217;s start with DeepSeek-V3, again it&#8217;s more people would tried something like it. You ask it a question, it&#8217;ll start generating tokens very fast and those tokens will look like a very human legible answer. It&#8217;ll be some sort of markdown list. It might have formatting to help you draw to the core details in the answer and it&#8217;ll generate tens to hundreds of tokens. A token is normally a word for common words or a sub word part in a longer word, and it&#8217;ll look like a very high quality Reddit or Stack Overflow answer. These models are really getting good at doing these across a wide variety of domains, I think. Even things that if you&#8217;re an expert, things that are close to the fringe of knowledge, they will still be fairly good at, I think.

> **译**：Nathan Lambert：我们先从 DeepSeek-V3 说起，很多人都尝试过类似的东西。你向它提问，它就会开始非常快速地生成 Token，这些 Token 看起来就像是人类易读的答案。它会采用某种 Markdown 列表的形式，并且可能会带有格式，帮助你提取答案中的核心细节，然后生成几十到上百个 Token。一个 Token 对常见词来说通常是一个词，或者较长单词中的一个子词部分，它看起来非常像高质量的 Reddit 或 Stack Overflow 回答。我认为，这些模型在各种各样的领域中处理这类任务时，确实变得越来越好。甚至对于专家来说、处于知识边缘的事情，它们也同样表现得相当不错。

**** `[00:20:19]`: Cutting edge AI topics that I do research on, these models are capable for study aid and they&#8217;re regularly updated. Where this changes is with the DeepSeek- R1, what is called these reasoning models is when you see tokens coming from these models to start, it will be a large chain of thought process. We&#8217;ll get back to chain of thought in a second, which looks like a lot of tokens where the model is explaining the problem. The model will often break down the problem and be like, okay, they asked me for this. Let&#8217;s break down the problem. I&#8217;m going to need to do this. And you&#8217;ll see all of this generating from the model. It&#8217;ll come very fast in most user experiences. These APIs are very fast, so you&#8217;ll see a lot of tokens, a lot of words show up really fast, it&#8217;ll keep flowing on the screen and this is all the reasoning process.

**** `[00:21:06]`: And then eventually the model will change its tone in R1 and it&#8217;ll write the answer where it summarizes its reasoning process and writes a similar answer to the first types of model. But in DeepSeek&#8217;s case, which is part of why this was so popular even outside the AI community, is that you can see how the language model is breaking down problems. And then you get this answer, on a technical side they train the model to do this specifically where they have a section which is reasoning, and then it generates a special token, which is probably hidden from the user most of the time, which says, okay, I&#8217;m starting the answer. The model is trained to do this two stage process on its own. If you use a similar model in say, OpenAI, OpenAI&#8217;s user interface is trying to summarize this process for you nicely by showing the sections that the model is doing and it&#8217;ll click through, it&#8217;ll say breaking down the problem, making X calculation, cleaning the result, and then the answer will come for something like OpenAI.

**Lex Fridman** `[00:22:03]`: Maybe it&#8217;s useful here to go through an example of a DeepSeek-R1 reasoning.

> **译**：Lex Fridman：在这里过一遍 DeepSeek-R1 的推理过程示例，可能会很有用。

**Nathan Lambert** `[00:22:10]`: If you&#8217;re looking at the screen here, what you&#8217;ll see is a screenshot of the DeepSeek chat app, and at the top is thought for 157 seconds with the drop-down arrow. Underneath that if we were in an app that we were running, the drop-down arrow would have the reasoning.

> **译**：Nathan Lambert：如果你看着这里的屏幕，你会看到一张 DeepSeek 聊天应用的截图，顶部写着“思考了 157 秒”并带有一个下拉箭头。在此下方，如果我们是在运行中的应用里，点击下拉箭头就能看到具体的推理过程。

**Lex Fridman** `[00:22:25]`: In this case, the specific question which I&#8217;m philosophically/ pothead inclined, so this is asking DeepSeek-R1 for one truly novel insight about humans. And it reveals the reasoning and basically the truly novel aspect is what&#8217;s pushing the reasoning to constantly&#8230; The model asking itself, is this truly novel? It&#8217;s actually challenging itself to be more novel, more counterintuitive, less cringe, I suppose. Some of the reasoning says&#8230; This is just snapshots. Alternatively, humans have a unique meta-emotion where they feel emotions about their own emotions e.g. feeling guilty about being angry. This recursive emotional layering creates complex motivational drives that don&#8217;t exist in other animals. The insight is that human emotions are nested. It&#8217;s reasoning through how humans feel emotions, it&#8217;s reasoning about meta emotions.

> **译**：Lex Fridman：在这个例子中，具体的问题是——因为我本人在哲学/精神状态上比较倾向于这类话题——所以这是在向 DeepSeek-R1 询问关于人类的一个真正新颖的深刻见解（novel insight）。它揭示了其推理过程，基本上真正新颖的方面在于推动推理不断进行的过程……模型在不断自我审问：这真的是新颖的吗？它实际上在挑战自己，让自己变得更加新颖、更加反直觉、不那么尴尬（cringe），我想是的。部分推理内容写道……这只是片段。或者说，人类拥有一种独特的高阶情感（meta-emotion），即他们会对自己的情感产生情感，例如为自己的愤怒感到内疚。这种递归的情感分层创造了其他动物所不具备的复杂动机驱动力。其深刻见解在于：人类的情感是嵌套的。它在推理由此及彼的人类如何感受情感，它在推理关于高阶情感的事情。

**Nathan Lambert** `[00:23:21]`: It&#8217;s going to have pages and pages of this. It&#8217;s almost too much to actually read, but it&#8217;s nice to skim as it&#8217;s coming.

> **译**：Nathan Lambert：它会有长篇累牍的这类内容。实际上内容多得几乎读不过来，但当它实时输出时，大概浏览一下还是挺不错的。

**Lex Fridman** `[00:23:27]`: It&#8217;s a James Joyce like stream of consciousness. And then it goes, wait, the user wants something that&#8217;s not seen anywhere else. Let me dig deeper. And consider the human ability to hold contradictory beliefs simultaneously. Cognitive dissonance is known, but perhaps the function is to allow flexible adaptation, so on and so forth. That really captures the public imagination that holy shit, this isn&#8217;t intelligence/almost like an inkling of sentience because you&#8217;re thinking through, you&#8217;re self-reflecting, you&#8217;re deliberating. And the final result of that after 157 seconds is, humans instinctively convert selfish desires into cooperative systems by collectively pretending abstract rules, money, laws, rights are real. These shared hallucinations act as quote &#8220;games&#8221; where competition is secretly redirected to benefit the group, turning conflict into society&#8217;s fuel. Pretty profound.

> **译**：Lex Fridman：这就像是詹姆斯·乔伊斯式的意识流。然后它继续写道：等等，用户想要一些在其他地方看不到的东西。让我深入挖掘。考虑到人类能够同时持有相互矛盾的信念的能力，认知失调是众所周知的，但其作用也许是为了允许灵活的适应，诸如此类。这确实抓住了公众的想象力，让人感到天哪，这不仅仅是智能/甚至有点像是有意识的萌芽，因为你在思考、你在自我反思、你在审慎权衡。在经过 157 秒之后，最终的成果是：人类本能地通过集体假装抽象的规则、金钱、法律、权利是真实存在的，将自私的欲望转化为合作系统。这些共享的幻觉充当了所谓的“游戏”，其中的竞争被秘密地重新定向以造福集体，将冲突转化为社会的燃料。相当深奥。

**Nathan Lambert** `[00:24:31]`: This is a potential digression, but a lot of people have found that these reasoning models can sometimes produce much more eloquent text. That is a at least interesting example I think depending on how open-minded you are, you find language models interesting or not, and there&#8217;s a spectrum there.

> **译**：Nathan Lambert：这可能是一个题外话，但很多人发现这些推理模型有时能够产生更具说服力的流畅文本。我认为这是一个至少很有趣的例子，取决于你有多大程度的开放心态，无论你觉得语言模型有趣与否，这里面其实存在一个光谱。

**Lex Fridman** `[00:24:49]`: We&#8217;ll talk about different benchmarks and so on but some has just a vibe. That in itself is a, let&#8217;s say quote &#8220;fire&#8221; tweet. If I&#8217;m trying to produce something where people are like, &#8220;Oh, shit.&#8221; Okay, so that&#8217;s a chance probably return to it more. How were they able to achieve such low cost on the training and the inference? Maybe you could talk to the training first.

> **译**：Lex Fridman：我们接下来会聊到不同的基准测试等等，但有些人仅仅是凭一种“感觉（vibe）”。光是这一点本身，就可以说是一条“火爆（fire）”的推文。如果我正试图创作一些能让人们惊呼“卧槽”的内容的话。好吧，所以这很有可能会再次回到这个话题。它们是如何在训练和推理上做到如此低的成本的？也许你可以先谈谈训练部分。

## Low cost of training

**Dylan Patel** `[00:25:16]`: There&#8217;s two main techniques that they implemented that are probably the majority of their efficiency, and then there&#8217;s a lot of implementation details that maybe we&#8217;ll gloss over or get into later that contribute to it. But those two main things are, one is they went to a mixture of experts model, which we&#8217;ll define in a second. And then the other thing is that they invented this new technique called MLA, latent attention. Both of these are big deals. Mixture of experts is something that&#8217;s been in the literature for a handful of years. And OpenAI with GPT-4 was the first one to productize a mixture of experts model. And what this means is when you look at the common models around that most people have been able to interact with that are open, think Llama. Llama is a dense model i.e. every single parameter or neuron is activated as you&#8217;re going through the model for every single token you generate.

> **译**：Dylan Patel：这里有两个主要技术构成了他们效率的大部分来源，此外还有许多实现细节，我们可能会略过或在后面探讨，它们也对此有所贡献。这两大核心技术：一是他们采用了混合专家模型（MoE），我们稍后会进行定义；二是他们发明了一项名为 MLA（多头潜在注意力）的新技术。这两者都非常重大。混合专家模型在学术界已经存在好几年了，OpenAI 的 GPT-4 是第一个将混合专家模型产品化的。这意味着，当你看到大家都能接触到的大多数开源常见模型时，比如 Llama，Llama 是一个稠密模型，也就是说，在你生成的每个 token 穿过模型时，每一个参数或神经元都会被激活。

**** `[00:26:10]`: Now, with a mixture of experts model, you don&#8217;t do that. How does the human actually work? Is like, oh, well my visual cortex is active when I&#8217;m thinking about vision tasks and other things. My amygdala is when I&#8217;m scared. These different aspects of your brain are focused on different things. A mixture of experts, models attempts to approximate this to some extent. It&#8217;s nowhere close to what a brain architecture is, but different portions of the model activate. You&#8217;ll have a set number of experts in the model and a set number that are activated each time. And this dramatically reduces both your training and inference costs because now if you think about the parameter count as the total embedding space for all of this knowledge that you&#8217;re compressing down during training, one, you&#8217;re embedding this data in instead of having to activate every single parameter, every single time you&#8217;re training or running inference, now you can just activate on a subset and the model will learn which expert to route to for different tasks.

**** `[00:27:07]`: And so this is a humongous innovation in terms of, hey, I can continue to grow the total embedding space of parameters. And so DeepSeek&#8217;s model is 600 something billion parameters, relative to Llama 405B, it&#8217;s 405 billion parameters, relative to Llama 70B, it&#8217;s 70 billion parameters. This model technically has more embedding space for information to compress all of the world&#8217;s knowledge that&#8217;s on the internet down. But at the same time, it is only activating around 37 billion of the parameters, so only 37 billion of these parameters actually need to be computed every single time you&#8217;re training data or inferencing data out of it. Versus again, the Llama model, 70 billion parameters must be activated or 405 billion parameters must be activated, so you&#8217;ve dramatically reduced your compute cost when you&#8217;re doing training and inference with this mixture of experts architecture.

**Nathan Lambert** `[00:27:57]`: Should we break down where it actually applies and go into the transformer? Is that useful?

> **译**：Nathan Lambert：我们是否应该拆解它实际应用的地方并深入 transformer？这有帮助吗？

**Lex Fridman** `[00:28:02]`: Let&#8217;s go. Let&#8217;s go into the transformer.

> **译**：Lex Fridman：我们开始吧。让我们深入探讨 transformer。

**Nathan Lambert** `[00:28:03]`: The transformer is a thing that is talked about a lot, and we will not cover every detail. Essentially the transformer is built on repeated blocks of this attention mechanism and then a traditional dense fully connected multilayer perception, whatever word you want to use for your normal neural network. And you alternate these blocks. There&#8217;s other details and where mixture of experts is applied is at this dense model. The dense model holds most of the weights if you count them in a transformer model, so you can get really big gains from those mixture of experts on parameter efficiency at training and inference because you get this efficiency by not activating all of these parameters.

> **译**：Nathan Lambert：Transformer 是一个经常被谈论的东西，我们不会涵盖每一个细节。本质上，transformer 是由注意机制的重复区块与传统的稠密全连接多层感知机（不管你用什么词来称呼你的常规神经网络）交替构建而成的。你交替使用这些区块。还有其他细节，而混合专家模型应用的地方就在于这个稠密模型。如果在 transformer 模型中计算权重，稠密模型占据了大部分权重，因此通过在训练和推理过程中的参数效率方面，混合专家模型可以带来巨大的收益，因为你通过不激活所有这些参数来获得这种效率。

**Lex Fridman** `[00:28:44]`: We should also say that a transformer is a giant neural network.

> **译**：Lex Fridman：我们还应该说明，transformer 是一个巨大的神经网络。

**Nathan Lambert** `[00:28:48]`: Yeah.

> **译**：Nathan Lambert：是的。

**Lex Fridman** `[00:28:49]`: And then there&#8217;s, for 15 years now, there&#8217;s what&#8217;s called the deep learning revolution. Network&#8217;s gotten larger and larger. At a certain point, the scaling laws appeared where people realized-

> **译**：Lex Fridman：然后，这 15 年来，出现了所谓的深度学习革命。网络变得越来越大。在某个时刻，出现了扩展定律，人们意识到——

**Dylan Patel** `[00:29:00]`: This is a scaling law shirt by the way.

> **译**：Dylan Patel：顺便说一下，这是一件印有扩展定律的衬衫。

**Lex Fridman** `[00:29:02]`: Representing scaling laws. Where it became more and more formalized that bigger is better across multiple dimensions of what bigger means. But these are all neural networks we&#8217;re talking about, and we&#8217;re talking about different architectures of how to construct these neural networks such that the training and the inference on them is super efficient.

> **译**：Lex Fridman：代表了扩展定律。在这里，随着“更大”含义的多个维度，更大就是更好变得越来越规范化。但这些都是我们正在谈论的神经网络，我们谈论的是如何构建这些神经网络的不同架构，使得针对它们的训练和推理超级高效。

**Nathan Lambert** `[00:29:24]`: Yeah. Every different type of model has a different scaling law for it, which is effectively for how much compute you put in the architecture will get to different levels of performance at test tasks. And mixture of experts is one of the ones at training time even if you don&#8217;t consider the inference benefits, which are also big. At training time, your efficiency with your GPUs is dramatically improved by using this architecture if it is well implemented. You can get effectively the same performance model and evaluation scores with numbers like 30% less compute, I think. There&#8217;s going to be a wide variation depending on your implementation details and stuff. But it is just important to realize that this type of technical innovation is something that gives huge gains. And I expect most companies that are serving their models to move to this mixture of experts implementation. Historically, the reason why not everyone might do it is because it&#8217;s an implementation complexity, especially when doing these big models.

> **译**：Nathan Lambert：是的。每种不同类型的模型都有其自己的扩展定律，这实际上意味着你投入多少算力，架构就会在测试任务上达到不同的性能水平。混合专家模型就是其中之一——即使不考虑同样巨大的推理优势，在训练时，如果实现得当，使用这种架构可以显著提升 GPU 的效率。我认为，使用少 30% 左右的算力，你就可以获得几乎相同的模型性能和评估得分。根据你的实现细节等因素，会有很大的变化。但认识到这种技术创新能够带来巨大收益非常重要。我预计大多数提供模型服务的公司都会转向这种混合专家实现。从历史上看，为什么不是每个人都这样做，是因为它存在实现的复杂性，特别是在做这些大模型时。

**** `[00:30:21]`: This is one of the things that DeepSeek gets credit for is they do this extremely well. They do a mixture of experts extremely well. This architecture for what is called DeepSeek MoE, MoE is the shortened version of mixture of experts, is multiple papers old. This part of their training infrastructure is not new to these models alone. And same goes for what Dylan mentioned with multi-head latent attention. This is all about reducing memory usage during inference and same things during training by using some fancy low rank approximation math. If you get into the details with this latent attention, it&#8217;s one of those things I look at and it&#8217;s like, okay, they&#8217;re doing really complex implementations because there&#8217;s other parts of language models such as embeddings that are used to extend the context length, the common one that DeepSeek used is rotary positional embeddings, which is called RoPE.

**** `[00:31:12]`: And if you want to use RoPE with a normal MoE, it&#8217;s a sequential thing, you take two of the attention matrices and you rotate them by a complex value rotation, which is a matrix multiplication. With DeepSeek&#8217;s MLA, with this new attention architecture, they need to do some clever things because they&#8217;re not set up the same and it just makes the implementation complexity much higher. They&#8217;re managing all of these things, and these are probably the sort of things that OpenAI these closed labs are doing. We don&#8217;t know if they&#8217;re doing the exact same techniques, but they actually shared them with the world, which is really nice to be like, this is the cutting edge of efficient language model training.

**Lex Fridman** `[00:31:49]`: And some of this requires low level engineering, just it is a giant mess in trickery. As I understand they went below CUDA, so they go super low programming of GPUs.

> **译**：Lex Fridman：其中一些需要底层工程，它简直是一团糟和充满奇技淫巧。据我了解，他们深入到了 CUDA 以下，因此他们对 GPU 进行了超级底层的编程。

**Dylan Patel** `[00:32:01]`: Effectively, Nvidia builds this library called NCCL, in which when you&#8217;re training a model, you have all these communications between every single layer of the model, and you may have over a hundred layers.

> **译**：Dylan Patel：实际上，Nvidia 构建了一个名为 NCCL 的库，在训练模型时，模型的每一个层之间都有所有这些通信，你可能会有超过一百层。

**Nathan Lambert** `[00:32:12]`: What does NCCL stand for? It&#8217;s NCCL.

> **译**：Nathan Lambert：NCCL 代表什么？这就是 NCCL。

**Dylan Patel** `[00:32:14]`: Nvidia Communications Collectives Library.

> **译**：Dylan Patel：Nvidia 集合通信库（Nvidia Communications Collectives Library）。

**Lex Fridman** `[00:32:16]`: Nice. Damn.

> **译**：Lex Fridman：太棒了。真厉害。

**Dylan Patel** `[00:32:18]`: And so when you&#8217;re training a model, you&#8217;re going to have all these allreducers and allgathers, between each layer, between the multilayer perceptron or feed-forward network and the attention mechanism, you&#8217;ll have basically the model synchronized. Or you&#8217;ll have allreduce and allgather. And this is a communication between all the GPUs in the network, whether it&#8217;s in training or inference, so Nvidia has a standard library. This is one of the reasons why it&#8217;s really difficult to use anyone else&#8217;s hardware for training is because no one&#8217;s really built a standard communications library. And Nvidia has done this at a sort of a higher level. DeepSeek because they have certain limitations around the GPUs that they have access to, the interconnects are limited to some extent by the restrictions of the GPUs that were shipped into China legally, not the ones that are smuggled but legally shipped in that they used to train this model, they had to figure out how to get efficiencies. And one of those things is that instead of just calling the NVIDIA library NCCL, they scheduled their own communications, which some of the labs do.

> **译**：Dylan Patel：因此，当你在训练模型时，在每一层之间、在多层感知机或前馈网络与注意力机制之间，你会有所有这些 allreduce 和 allgather 操作，基本上使模型保持同步。或者你会进行 allreduce 和 allgather。这是网络中所有 GPU 之间的通信，无论是在训练还是推理中，所以 Nvidia 有一个标准库。这也是为什么很难使用其他人的硬件进行训练的原因之一，因为没有人真正构建过标准的通信库。Nvidia 在某种程度上以更高的层级完成了这项工作。DeepSeek 因为他们在能够访问的 GPU 上有一些特定的限制，互连在某种程度上受到合法运往中国的 GPU 限制的制约——不是走私的，而是合法运入并用于训练这个模型的 GPU——他们必须弄清楚如何提高效率。其中一件事就是，他们没有直接调用 Nvidia 的库 NCCL，而是自己调度了通信，这也是一些实验室会做的事情。

**** `[00:33:27]`: Meta talked about in Llama 3, how they made their own custom version of NCCL. They didn&#8217;t talk about the implementation details. This is some of what they did, probably not as well as&#8230; Maybe not as well as DeepSeek because DeepSeek, necessity is the mother of innovation and they had to do this. OpenAI has people that do this sort of stuff, Anthropic, et cetera. But DeepSeek certainly did it publicly and they may have done it even better because they were gimped on a certain aspect of the chips that they have access to. And so they scheduled communications by scheduling specific SMs. SMs you could think of as the core on a GPU. There&#8217;s hundreds of cores or there&#8217;s a bit over a hundred cores SMs on a GPU. And they were specifically scheduling, hey, which ones are running the model? Which ones are doing allreduce? Which one are doing allgather? And they would flip back and forth between them. And this requires extremely low level programming.

**Nathan Lambert** `[00:34:22]`: This is what NCCL does automatically or other Nvidia libraries handle this automatically usually.

> **译**：Nathan Lambert：这正是 NCCL 自动做的事情，或者通常由其他 Nvidia 库自动处理的事情。

**Dylan Patel** `[00:34:26]`: Yeah, exactly. And so technically they&#8217;re using PTX which is, you could think of it as an assembly type language. It&#8217;s not exactly that or instruction set, like coding directly to assembly or instruction set. It&#8217;s not exactly that, but that&#8217;s still part of technically CUDA. But it&#8217;s like, do I want to write in Python, PyTorch equivalent and call Nvidia libraries? Do I want to go down to the C level and code even lower level, or do I want to go all the way down to the assembly or ISO level? And there are cases where you go all the way down there at the very big labs, but most companies just do not do that because it&#8217;s a waste of time and the efficiency gains you get are not worth it. But-

> **译**：Dylan Patel：是的，完全正确。所以从技术上讲，他们使用的是 PTX，你可以把它看作是一种汇编类型的语言。它不完全是那样，也不是一个指令集，不像直接编写汇编或指令集代码。它不完全是那样，但从技术上讲，它仍然是 CUDA 的一部分。但这就像是：我想用 Python、PyTorch 的等价物并调用 Nvidia 语言库吗？我想深入到 C 语言级别并进行更底层的编码吗？还是我想一路深入到汇编或 ISO 级别？有些情况下，非常大的实验室会一路深入到那里，但大多数公司根本不会这样做，因为那是浪费时间，而且你获得的效率提升不值得这样做。但是——

**Dylan Patel** `[00:35:00]`: It&#8217;s a waste of time and the efficiency gains you get are not worth it. But DeepSeek&#8217;s implementation is so complex, especially with their mixture of experts. People have done mixture of experts, but they&#8217;re generally eight, 16 experts and they activate two. So, one of the words that we like to use is sparsity factor or usage.

> **译**：Dylan Patel：这是浪费时间，你获得的效率提升不值得这样做。但是 DeepSeek 的实现是如此复杂，特别是他们的混合专家模型。人们做过混合专家模型，但他们通常是 8 个、16 个专家，然后激活其中的 2 个。所以，我们喜欢使用的词之一是稀疏度因子（sparsity factor）或使用率。

**** `[00:35:19]`: So, you might have 1/4th of your model activate, and that&#8217;s what Mistral&#8217;s Mixtral model, right? They&#8217;re a model that really catapulted them to like, &#8220;Oh, my God. They&#8217;re really, really good.&#8221; OpenAI has also had models that are MoE and so have all the other labs that are major closed. But what DeepSeek did that maybe only the leading labs have only just started recently doing is have such a high sparsity factor, right? It&#8217;s not 1/4th of the model, right? Two out of eight experts activating every time you go through the model, it&#8217;s eight out of 256.

**Nathan Lambert** `[00:35:51]`: And there&#8217;s different implementations for mixture of experts where you can have some of these experts that are always activated, which this just looks like a small neural network, and then all the tokens go through that and then they also go through some that are selected by this routing mechanism.

> **译**：Nathan Lambert：对于混合专家模型，还有不同的实现方式，你可以让其中一些专家始终被激活，这看起来就像一个小型神经网络，然后所有的 token 都通过它，然后它们也通过这个路由机制所选择的一些专家。

**** `[00:36:08]`: And one of the innovations in DeepSeek&#8217;s architecture is that they change the routing mechanism and mixture of expert models. There&#8217;s something called an auxiliary loss, which effectively means during training, you want to make sure that all of these experts are used across the tasks that the model sees.

**** `[00:36:26]`: Why there can be failures in mixture of experts is that when you&#8217;re doing this training, one objective is token prediction accuracy. And if you just let turning go with a mixture of expert model on your own, it can be that the model learns to only use a subset of the experts. And in the MoE literature, there&#8217;s something called the auxiliary loss which helps balance them.

**** `[00:36:50]`: But if you think about the loss functions of deep learning, this even connects to The Bitter Lesson, is that you want to have the minimum inductive bias in your model to let the model learn maximally. And this auxiliary loss, this balancing across experts could be seen as intention with the prediction accuracy of the tokens.

**** `[00:37:09]`: So we don&#8217;t know the exact extent that the DeepSeek MoE change, which is instead of doing an auxiliary loss, they have an extra parameter in their routing, which after the batches, they update this parameter to make sure that the next batches all have a similar use of experts. And this type of change can be big, it can be small, but they add up over time. And this is the sort of thing that just points to them innovating.

**** `[00:37:31]`: And I&#8217;m sure all the labs that are training big MoEs are looking at this sort of things, which is getting away from the auxiliary loss. Some of them might already use it, but you keep accumulating gains. And we&#8217;ll talk about the philosophy of training and how you organize these organizations. And a lot of it is just compounding small improvements over time in your data, in your architecture, in your post-training and how they integrate with each other.

**** `[00:37:54]`: DeepSeek does the same thing and some of them are shared, or a lot. We have to take them on face value that they share their most important details. I mean, the architecture and the weights are out there, so we&#8217;re seeing what they&#8217;re doing and it adds up.

**Dylan Patel** `[00:38:05]`: Going back to the efficiency and complexity point, right? It&#8217;s 32 versus a four, right, for Mixtral and other MoE models that have been publicly released? So this ratio is extremely high. And what Nathan was getting at there was when you have such a different level of sparsity, you can&#8217;t just have every GPU have the entire model, right? The model&#8217;s too big, there&#8217;s too much complexity there. So you have to split up the model with different types of parallelism, right?

> **译**：回到效率和复杂性的问题，对吧？比如对于 Mixtral 和其他公开发布的 MoE 模型来说，是 32 比 4，对吧？所以这个比例非常高。内森刚才提到的是，当稀疏度达到如此不同的水平时，你不能让每个GPU都拥有整个模型，对吧？模型太大了，其中的复杂性太高了。所以你必须通过不同类型的并行来拆分模型，对吧？

**** `[00:38:31]`: And so you might have different experts on different GPU nodes, but now what happens when this set of data that you get, &#8220;Hey, all of it looks like this one way and all of it should route to one part of my model.&#8221; So when all of it routes to one part of the model, then you can have this overloading of a certain set of the GPU resources or a certain set of the GPUs and then the rest of the training network sits idle because all of the tokens are just routing to that.

**** `[00:39:00]`: So this is the biggest complexity, one of the big complexities with running a very sparse mixture of experts model i.e., this 32 ratio versus this four ratio, is that you end up with so many of the experts just sitting there idle. So how do I load balance between them? How do I schedule the communications between them? This is a lot of the extremely low-level, detailed work that they figured out in the public first, and potentially second or third in the world and maybe even first in some cases.

**Lex Fridman** `[00:39:29]`: What lesson do you, in the direction of The Bitter Lesson do you take from all of this? Is this going to be the direction where a lot of the gain is going to be, which is this kind of low-level optimization or is this a short-term thing where the biggest gains will be more on the algorithmic high-level side of post-training?

> **译**：从所有这些当中，你对“苦涩的教训”（The Bitter Lesson）方向有什么看法？这会是获得大量收益的方向，也就是这种底层优化，还是说这是一个短期现象，最大的收益其实更多地来自后训练阶段算法层面的高级优化？

**** `[00:39:50]`: Is this a short-term leap because they&#8217;ve figured out a hack because constraints necessitate the mother of invention or is there still a lot of gains?

**Nathan Lambert** `[00:40:01]`: I think we should summarize what The Bitter Lesson actually is about, is that The Bitter Lesson essentially, if you paraphrase it, is that the types of training that will win out in deep learning as we go are those methods that which are scalable in learning and search, is what it calls out.

> **译**：我想我们应该总结一下“苦涩的教训”到底讲的是什么。如果用你自己的话来概括，它的核心基本上是：在深度学习的进程中，最终能够胜任的训练方法，是那些在学习和搜索方面具有可扩展性的方法，这就是它所强调的。

**** `[00:40:20]`: The scale word gets a lot of attention in this. The interpretation that I use is effectively to avoid adding the human priors to your learning process. And if you read the original essay, this is what it talks about is how researchers will try to come up with clever solutions to their specific problem that might get them small gains in the short term while simply enabling these deep learning systems to work efficiently, and for these bigger problems in the long term might be more likely to scale and continue to drive success.

**** `[00:40:58]`: And therefore, we were talking about relatively small implementation changes to the mixture of experts model. And therefore it&#8217;s like, &#8220;Okay, we will need a few more years to know if one of these were actually really crucial to The Bitter Lesson,&#8221; but The Bitter Lesson is really this long-term arc of how simplicity can often win.

**** `[00:41:17]`: And there&#8217;s a lot of sayings in the industry, &#8220;The models just want to learn. You have to give them the simple loss landscape where you put compute through the model and they will learn, and getting barriers out of the way.&#8221;

**Lex Fridman** `[00:41:29]`: That&#8217;s where the power of something like nickel comes in, where standardized code that could be used by a lot of people to create simple innovations that can scale, which is why the hacks, I imagine, the code base for DeepSeek is probably a giant mess.

> **译**：这就是类似 nickel 这种技术的威力发挥作用的地方，也就是可以使用标准化代码供许多人使用，从而创造出能够进行扩展的简单创新。所以我猜，DeepSeek 的代码库大概是一团糟。

**Nathan Lambert** `[00:41:45]`: I&#8217;m sure DeepSeek definitely has code bases that are extremely messy, where they&#8217;re testing these new ideas. Multi-head latent attention probably could start in something like a Jupyter Notebook, or somebody tries something on a few GPUs and that is really messy. But the stuff that trains the DeepSeek V3 and DeepSeek-R1, those libraries, if you were to present them to us, I would guess are extremely high-quality code.

> **译**：我确信 DeepSeek 的代码库里绝对有些极其凌乱的部分，他们就是在那里测试这些新想法。多头潜在注意力机制（Multi-head latent attention）可能就是从类似于 Jupyter Notebook 的环境开始的，或者有人在几个 GPU 上尝试了一些东西，那确实非常混乱。但是用来训练 DeepSeek V3 和 DeepSeek-R1 的那些库，如果你把它们展示给我们看，我猜它们的代码质量会极高。

**Lex Fridman** `[00:42:12]`: So, high-quality, readable code. Yeah.

> **译**：所以，是高质量、可读的代码。是的。

**Dylan Patel** `[00:42:12]`: I think there is one aspect to note though is that there is the general ability for that to transfer across different types of runs. You may make really, really high-quality code for one specific model architecture at one size, and then that is not transferable to, &#8221; Hey, when I make this architecture tweak, everything&#8217;s broken again,&#8221; right?

> **译**：不过我认为有一个方面需要注意，那就是代码在不同类型的运行中普遍具有迁移的能力。你可能为一个特定规模的特定模型架构编写了非常、非常高质量的代码，然后它却无法迁移到“嘿，当我调整了这个架构时，一切又都崩溃了”的情况，对吧？

**** `[00:42:33]`: That&#8217;s something that could be with their specific low-level coding of scheduling SMs is specific to this model architecture and size. Whereas, Nvidia&#8217;s Collectives Library is more like, &#8220;Hey, it&#8217;ll work for anything,&#8221; right? &#8220;You want to do an allreduce? Great, I don&#8217;t care what your model architecture is, it&#8217;ll work,&#8221; and you&#8217;re giving up a lot of performance when you do that in many cases, but it&#8217;s worthwhile for them to do the specific optimization for the specific run given the constraints that they have regarding compute.

**Lex Fridman** `[00:43:04]`: I wonder how stressful it is to these frontier models, like initiate training to have the code-

> **译**：我一直在想，让这些前沿模型启动训练，当代码……

**Dylan Patel** `[00:43:12]`: Push the button.

> **译**：按下按钮。

**Lex Fridman** `[00:43:13]`: &#8230; to push the button that you&#8217;re now spending a large amount of money and time to train this. I mean, there must be a lot of innovation on the debugging stage of making sure there&#8217;s no issues, that you&#8217;re monitoring and visualizing every aspect of the training, all that kind of stuff.

> **译**：……按下那个意味着你现在要投入大量资金和时间去训练它的按钮，到底会有多大压力。我的意思是，在调试阶段一定有大量的创新，要确保没有问题，要监控和可视化训练的方方面面，诸如此类的事情。

**Dylan Patel** `[00:43:33]`: When people are training, they have all these various dashboards, but the most simple one is your loss, right? And it continues to go down, but in reality, especially with more complicated stuff like MoE, the biggest problem with it, or FP8 training, which is another innovation, going to a lower precision number format i.e., less accurate is that you end up with loss spikes. And no one knows why the loss spike happened. And for a long-

> **译**：当人们进行训练时，他们拥有所有这些各种各样的仪表盘，但最简单的就是你的损失函数（loss），对吧？它会持续下降，但在现实中，特别是在面对像 MoE 这样更复杂的东西时，它最大的问题，或者说 FP8 训练——这是另一项创新，即转向更低精度的数字格式，也就是准确度更低——会导致损失出现峰值（loss spikes）。而且没有人知道为什么会出现损失峰值。有一长段时间……

**Nathan Lambert** `[00:43:55]`: Some of them, you do.

> **译**：有些情况下，你确实知道。

**Dylan Patel** `[00:43:56]`: Some of them, you do.

> **译**：有些情况下，你确实知道。

**Nathan Lambert** `[00:43:56]`: Some of them are bad data. Can I give Ai2&#8217;s example of what blew up our earlier models is a Subreddit called microwavegang. We love to shout this out. It&#8217;s a real thing. You can pull up microwavegang. Essentially it&#8217;s a Subreddit where everybody makes posts that are just the letter M. So it&#8217;s like, mmm. So there&#8217;s extremely long sequences of the letter M and then the comments are like beep beep because it&#8217;s in the micro events.

> **译**：有些情况是因为数据不好。我能分享一下 Ai2 的例子吗？是什么搞砸了我们早期的模型，是一个叫 microwavegang 的 Subreddit 论坛。我们很喜欢大声说出这个名字。这是个真实存在的东西。你们可以去搜一下 microwavegang。本质上，这是一个 Subreddit，里面的每个人发布的帖子都只有字母 M。所以就像是，mmm。因此这里有极其漫长的由字母 M 组成的序列，然后评论区就会像 “beep beep” 这样，因为这与微波炉有关。

**Dylan Patel** `[00:44:17]`: Yeah.

> **译**：对。

**Nathan Lambert** `[00:44:18]`: But if you pass this into a model that&#8217;s trained to be a normal producing text, it&#8217;s extremely high-loss because normally you see an M, you don&#8217;t predict Ms for a long time. So this is something that caused loss spikes for us. But when you have much &#8230; This is old, this is not recent. And when you have more mature data systems, that&#8217;s not the thing that causes the loss spike. And what Dylan is saying is true, but it&#8217;s levels to this sort of idea.

> **译**：但如果你把这个输入到一个被训练来正常生成文本的模型中，它的损失（loss）会极其高，因为通常情况下你看到一个 M，你不会连续很长时间去预测 M。所以这是导致我们出现损失峰值的一个原因。但是当你拥有更……这已经是旧事了，不是最近的事。而当你拥有更成熟的数据系统时，这就不是引发损失峰值的原因了。内森说的是对的，但这门学问还有不同的层次。

**Dylan Patel** `[00:44:41]`: With regards to the stress, these people are like &#8230; You&#8217;ll go out to dinner with a friend that works at one of these labs and they&#8217;ll just be looking at their phone every 10 minutes and they&#8217;re not &#8230; You know, it&#8217;s one thing if they&#8217;re texting, but they&#8217;re just like, &#8220;Is the loss &#8230; Is the loss spike okay?&#8221;

> **译**：关于这种压力，这些人就像是……你会和在这些实验室工作的朋友出去吃晚饭，他们每隔 10 分钟就会看一眼手机，而且他们不是在……你知道的，发短信是一回事，但他们就是那种：“损失……损失峰值正常吗？”

**Nathan Lambert** `[00:44:58]`: Yeah. It&#8217;s like tokens per second. Loss not blown up. They&#8217;re just watching this.

> **译**：对。就像是每秒token数。损失没有爆炸。他们就只是在盯着这个看。

**Lex Fridman** `[00:45:03]`: And the heart rate goes up if there&#8217;s a spike.

> **译**：如果出现峰值，心率就会飙升。

**Dylan Patel** `[00:45:05]`: And some level of spikes is normal, it&#8217;ll recover and be back. Sometimes a lot of the old strategy was like, you just stop the run, restart from the old version and then change the data mix and then it keeps going.

> **译**：而且某种程度的峰值是正常的，它会恢复并回到正轨。有时候，很多老策略的做法就是：直接停止运行，从旧版本重新开始，然后更改数据混合比例，接着它就能继续下去了。

**Nathan Lambert** `[00:45:16]`: There are even different types of spikes. So Dirk Groeneveld has a theory today too, that&#8217;s like fast spikes and slow spikes, where there are, sometimes where you&#8217;re looking at the loss and there are other parameters, you could see it start to creep up and then blow up, and that&#8217;s really hard to recover from. So you have to go back much further.

> **译**：甚至还有不同类型的峰值。所以 Dirk Groeneveld 今天也有一个理论，大致分为快速峰值和慢速峰值，即有时你在观察损失和其他参数时，能看到它开始悄悄上升然后彻底爆炸，而这种情况非常难恢复。所以你必须回溯到早得多的检查点。

**** `[00:45:31]`: So you have the stressful period where it&#8217;s flat or it might start going up and you&#8217;re like, &#8220;What do I do?&#8221; Whereas, there are also loss spikes that are, it looks good and then there&#8217;s one spiky data point. And what you could do is you just skip those. You see that there&#8217;s a spike. You&#8217;re like, &#8220;Okay, I can ignore this data. Don&#8217;t update the model and do the next one, and it&#8217;ll recover quickly.&#8221;

**** `[00:45:47]`: But on trickier implementations, so as you get more complex in your architecture and you scale up to more GPUs, you have more potential for your loss blowing up. So it&#8217;s like, there&#8217;s a distribution.

**Dylan Patel** `[00:45:58]`: And then the whole idea of grokking also comes in, right? It&#8217;s like, just because it slowed down from improving in loss doesn&#8217;t mean it&#8217;s not learning because all of a sudden it could be like this and it could just spike down in loss again because it truly learned something, right? And it took some time for it to learn that. It&#8217;s not a gradual process, and that&#8217;s what humans are like. That&#8217;s what models are like. So it&#8217;s really a stressful task, as you mentioned.

> **译**：然后“突现（grokking）”的概念也随之而来了，对吧？这就好比，仅仅因为它在损失改善上放慢了速度，并不意味着它没有在学习，因为突然之间它可能会变成这样，然后损失会再次骤降，因为它确实学到了东西，对吧？而且它花了点时间才学会。这不是一个渐进的过程，人类就是这样的，模型也是这样的。所以正如你所提到的，这确实是一项压力巨大的任务。

**Lex Fridman** `[00:46:21]`: And the whole time the dollar count is going up.

> **译**：而在这整个过程中，美元的计数器一直在往上跳。

**Nathan Lambert** `[00:46:24]`: Every company has failed runs. You need failed run to push the envelope on your infrastructure. So, a lot of news cycles are made of X company had Y failed run. Every company that&#8217;s trying to push the frontier of AI has these. So yes, it&#8217;s noteworthy because it&#8217;s a lot of money and it can be week to a month setback, but it is part of the process.

> **译**：每家公司都会遇到运行失败的情况。你需要失败的运行来突破你们基础设施的极限。所以，很多新闻报道往往都在讲 X 公司遭遇了 Y 次运行失败。每一家试图推动人工智能前沿发展的公司都会遇到这些。所以是的，这值得关注，因为它涉及大量资金，而且可能会耽误一周到一个月的时间，但这确实是整个过程的一部分。

**Lex Fridman** `[00:46:44]`: But if you&#8217;re DeepSeek, how do you get to a place where holy shit, there&#8217;s a successful combination of hyperparameters?

> **译**：但如果你是 DeepSeek，你是如何做到“卧槽，这里居然成功组合出了一组超参数”这种地步的？

**Nathan Lambert** `[00:46:52]`: A lot of small failed runs.

> **译**：通过大量小规模的失败运行。

**Lex Fridman** `[00:46:54]`: So, rapid iteration through failed runs until-

> **译**：所以，通过失败的运行进行快速迭代，直到——

**Nathan Lambert** `[00:46:59]`: And successful ones.

> **译**：还有成功的运行。

**Lex Fridman** `[00:47:01]`: And then you build up some intuition, like this mixture of expert works and then this implementation of MLA works.

> **译**：然后你就能积累一些直觉，比如这种专家混合模型（MoE）行得通，然后这种 MLA（多头潜在注意力）的实现也行得通。

**Nathan Lambert** `[00:47:09]`: Key hyperparameters, like learning rate and regularization and things like this, and you find the regime that works for your code base. Talking to people at Frontier Labs, there&#8217;s a story that you can tell where training language models is kind of a path that you need to follow. So you need to unlock the ability to train a certain type of model or a certain scale, and then your code base and your internal know-how of which hyperparameters work for IT is kind of known.

> **译**：Nathan Lambert：关键超参数，比如学习率、正则化之类的，你会找到一套适合自己代码库的方案。跟前沿实验室的人交流时，你会发现训练大语言模型其实有一条你需要遵循的路径。也就是说，你需要先解锁训练某种特定类型模型或特定规模的能力，然后你的代码库以及关于哪些超参数对它有效的内部经验就会变得比较明确。

**** `[00:47:34]`: And you look at the DeepSeek papers and models, they&#8217;ve scaled up, they&#8217;ve added complexity, and it&#8217;s just continuing to build the capabilities that they have.

**Dylan Patel** `[00:47:42]`: There&#8217;s the concept of a YOLO run. So YOLO, you only live once.

> **译**：Dylan Patel：这就涉及“YOLO 运行”的概念。所谓 YOLO，就是 You Only Live Once（人生苦短，及时行乐/孤注一掷）。

**Lex Fridman** `[00:47:46]`: Yep.

> **译**：Lex Fridman：没错。

**Dylan Patel** `[00:47:47]`: What it is, is there&#8217;s all this experimentation you do at the small scale, research ablations. You have your Jupyter Notebook where you&#8217;re experimenting with MLA on three GPUs or whatever and you&#8217;re doing all these different things like, &#8220;Hey, do I do four active experts, 128 experts? Do I arrange the experts this way?&#8221; All these different model architecture things, you&#8217;re testing at a very small scale. Right?

> **译**：Dylan Patel：具体来说，你在小规模下会做各种实验、进行研究消融。你在 Jupyter Notebook 里用三个 GPU 或类似配置测试 MLA 等技术，尝试各种不同的东西，比如：“嘿，我要用 4 个激活专家、128 个专家吗？我该这样排列专家吗？”所有这些不同的模型架构东西，你都在非常小的规模下进行测试。对吧？

**** `[00:48:10]`: A couple of researchers, few GPUs, tens of GPUs, hundreds of GPUs, whatever it is. And then all of a sudden you&#8217;re like, &#8220;Okay, guys. No more fucking around. No more screwing around. Everyone, take all the resources we have. Let&#8217;s pick what we think will work and just go for it. YOLO.&#8221;

**** `[00:48:26]`: And this is where that sort of stress comes in is like, &#8220;Well, I know it works here, but some things that work here don&#8217;t work here. And some things that work here don&#8217;t work down here in this terms of scale.&#8221; So it&#8217;s really truly a YOLO run. And there&#8217;s this discussion of certain researchers just have this methodical nature. They can find the whole search space and figure out all the ablations of different research and really see what is best. And there&#8217;s certain researchers who just have that innate gut instinct of like, &#8220;This is the YOLO run. I&#8217;m looking at the data. I think this is it.&#8221;

**Nathan Lambert** `[00:49:00]`: This is why you want to work in post-training because the GPU cost for training is lower. So you can make a higher percentage of your training runs YOLO runs.

> **译**：Nathan Lambert：这就是为什么你想从事后训练（post-training）工作，因为训练的 GPU 成本更低。所以你可以让你的训练运行中更大比例是 YOLO 运行。

**Lex Fridman** `[00:49:00]`: Yeah.

> **译**：Lex Fridman：对。

**Dylan Patel** `[00:49:00]`: For now.

> **译**：Dylan Patel：暂时是这样。

**Lex Fridman** `[00:49:07]`: Yeah, for now.

> **译**：Lex Fridman：对，暂时是这样。

**Nathan Lambert** `[00:49:08]`: For now. For now.

> **译**：Nathan Lambert：暂时。暂时。

**Lex Fridman** `[00:49:10]`: So some of this is fundamentally luck, still.

> **译**：Lex Fridman：所以其中一部分在本质上仍然是运气。

**Dylan Patel** `[00:49:14]`: Luck is skill, right, in many cases?

> **译**：Dylan Patel：但在很多情况下，运气就是实力，对吧？

**Lex Fridman** `[00:49:16]`: Yeah. I mean, it looks lucky, right, when you&#8217;re-

> **译**：Lex Fridman：对。我的意思是，当你——看起来确实很幸运，对吧？

**Nathan Lambert** `[00:49:18]`: But the hill to climb, if you&#8217;re on one of these labs, you have an evaluation you&#8217;re not crushing, there&#8217;s a repeated playbook of how you improve things. There are localized improvements, which might be data improvements. And these add up into the whole model just being much better.

> **译**：Nathan Lambert：但如果你身处这些实验室之一，有一项评估你还没能攻克，你需要攀登这座山峰时，其实存在一套重复的改进剧本。会有局部的改进，比如数据上的改进。这些改进累加起来，就会让整个模型好得多。

**** `[00:49:32]`: And when you zoom in really close, it can be really obvious that this model is just really bad at this thing and we can fix it and you just add these up. So some of it feels like luck, but on the ground, especially with these new reasoning models we&#8217;re talking to is just so many ways that we could poke around. And normally, it&#8217;s that some of them give big improvements.

**Dylan Patel** `[00:49:51]`: The search space is near infinite and yet the amount of compute and time you have is very low, and you have to hit release schedules. You have to not get blown past by everyone. Otherwise, what happened with DeepSeek crushing Meta and Mistral and Cohere and all these guys, they moved too slow. They maybe were too methodical. I don&#8217;t know, they didn&#8217;t hit the YOLO run. Whatever the reason was, maybe they weren&#8217;t as skilled. Whatever, you can call it luck if you want, but at the end of the day, it&#8217;s skill.

> **译**：Dylan Patel：搜索空间近乎无限，然而你拥有的算力和时间却非常少，你必须赶上发布日程。你不能被所有人远远甩在身后。否则，就像 DeepSeek 击溃 Meta、Mistral、Cohere 以及所有这些公司那样，他们行动太慢了。他们可能过于循规蹈矩了。我不知道，他们没有进行 YOLO 运行。不管出于什么原因，也许他们不够熟练。不管怎样，如果你愿意的话你可以称之为运气，但归根结底，这就是实力。

**Lex Fridman** `[00:50:18]`: So 2025 is the year of the YOLO run. It seems like all the labs are going in.

> **译**：Lex Fridman：所以 2025 年是 YOLO 运行之年。看起来所有的实验室都要全力以赴了。

**Dylan Patel** `[00:50:25]`: I think it&#8217;s even more impressive what OpenAI did in 2022. At the time, no one believed in mixture of experts models at Google who had all the researchers. OpenAI had such little compute and they devoted all of their compute for many months, all of it, 100% for many months to GPT-4 with a brand-new architecture with no belief that, &#8220;Hey, let me spend a couple of hundred million dollars, which is all of the money I have on this model.&#8221; That is truly YOLO.

> **译**：Dylan Patel：我认为 OpenAI 在 2022 年做的事情甚至更加令人印象深刻。当时，Google 拥有所有的研究人员，但在 Google 内部没有人相信混合专家（MoE）模型。OpenAI 当时拥有的算力那么少，却把他们几个月来的所有算力——全部算力，100% 的算力——都投入到了 GPT-4 上，采用了一种全新的架构，而且在当时并没有十足的把握去想：“嘿，让我花几亿美元，这可是我所有的钱，砸在这个模型上。”这才是真正的 YOLO。

**Lex Fridman** `[00:50:25]`: Yeah.

> **译**：Lex Fridman：对。

**Dylan Patel** `[00:50:52]`: Right?

> **译**：Dylan Patel：对吧？

**Lex Fridman** `[00:50:54]`: Yeah.

> **译**：Lex Fridman：对。

**Dylan Patel** `[00:50:55]`: Now people have all these training run failures that are in the media, right? It&#8217;s like, &#8220;Okay, great, but actually a huge chunk of my GPUs are doing inference. I still have a bunch doing research constantly. And yes, my biggest cluster is training, but on this YOLO run,&#8221; but that YOLO run is much less risky than what OpenAI did in 2022, or maybe what DeepSeek did now or sort of like, &#8220;Hey, we&#8217;re just going to throw everything at it.&#8221;

> **译**：Dylan Patel：现在人们在媒体上会看到各种训练运行失败的报道，对吧？大家会觉得：“好吧，很好，但实际上我很大一部分 GPU 都在做推理。我仍然有一堆 GPU 在源源不断地做研究。是的，我最大的集群在用于训练，但在这次 YOLO 运行中……”不过，这种 YOLO 运行比 OpenAI 在 2022 年所做的事情风险要小得多，或者说可能比 DeepSeek 现在所做的、那种“嘿，我们要把一切都砸进去”的做法风险要小。

**Lex Fridman** `[00:51:19]`: The big winners throughout human history are the ones who are willing to do YOLO at some point. Okay. What do we understand about the hardware it&#8217;s been trained on, DeepSeek?

> **译**：Lex Fridman：整个人类历史上取得巨大胜利的人，都是那些在某个时刻愿意进行 YOLO 押注的人。好吧。关于 DeepSeek 训练它所使用的硬件，我们了解多少？

## DeepSeek compute cluster

**Dylan Patel** `[00:51:30]`: DeepSeek is very interesting. This is where a second could take to zoom out, out of who they are first of all, right? High-Flyer is a hedge fund that has historically done quantitative trading in China as well as elsewhere. And they have always had a significant number of GPUs, right?

> **译**：Dylan Patel：DeepSeek 非常有趣。这里我们可以花一秒钟跳出来，先看看他们到底是谁，对吧？幻方量化（High-Flyer）是一家在中国以及其他地方历史悠久、从事量化交易的对冲基金。他们一直拥有相当数量的 GPU，对吧？

**** `[00:51:45]`: In the past, a lot of these high-frequency trading, algorithmic quant traders used FPGAs, but it shifted to GPUs definitely. And there&#8217;s both, but GPUs especially. And High-Flyer, which is the hedge fund that owns DeepSeek, and everyone who works for DeepSeek is part of High-Flyer to some extent. Same parent company, same owner, same CEO, they had all these resources and infrastructure for trading, and then they devoted a humongous portion of them to training models, both language models and otherwise, because these techniques were heavily AI-influenced.

**** `[00:52:20]`: More recently, people have realized, &#8220;Hey, trading with &#8230;&#8221; Even when you go back to Renaissance and all these quantitative firms, natural language processing is the key to trading really fast, understanding a press release and making the right trade. And so DeepSeek has always been really good at this.

**** `[00:52:38]`: And even as far back as 2021, they have press releases and papers saying, &#8220;Hey, we&#8217;re the first company in China with an A100 cluster this large.&#8221; It was 10,000 A100 GPUs, right? This is in 2021. Now, this wasn&#8217;t all for training large language models. This was mostly for training models for their quantitative aspects, quantitative trading as well as a lot of that was natural language processing, to be clear. Right?

**** `[00:53:03]`: And so this is the sort of history, right? So verifiable fact is that in 2021, they built the largest cluster, at least they claim it was the largest cluster in China, 10,000 GPUs.

**Nathan Lambert** `[00:53:12]`: Before export controls started.

> **译**：Nathan Lambert：在出口管制开始之前。

**Dylan Patel** `[00:53:14]`: Yeah.

> **译**：Dylan Patel：对。

**Nathan Lambert** `[00:53:15]`: It&#8217;s like they&#8217;ve had a huge cluster before any conversation of export controls.

> **译**：Nathan Lambert：这就好比他们在任何关于出口管制的消息出现之前，就已经拥有了一个庞大的集群。

**Dylan Patel** `[00:53:18]`: So then you step it forward to, what have they done over the last four years since then? Obviously, they&#8217;ve continued to operate the hedge fund, probably make tons of money. And the other thing is that they&#8217;ve leaned more and more and more into AI. The CEO, Lian Chingfeng &#8230; Lian-

> **译**：Dylan Patel：然后我们把时间推到：自那以后，他们在过去四年里做了什么？显然，他们继续运营着对冲基金，可能赚取了大量的资金。另一件事是，他们越来越深入地投入到 AI 领域。CEO 梁文锋……梁——

**Nathan Lambert** `[00:53:33]`: You&#8217;re not putting me on the spot on this. We discussed this before.

> **译**：Nathan Lambert：你可别把我架在火上烤。我们之前讨论过这个。

**Dylan Patel** `[00:53:36]`: Lian Feng, right, the CEO, he owns maybe &#8230; Lian Feng, he owns maybe a little bit more than half the company allegedly, is an extremely Elon, Jensen kind of figure where he&#8217;s just involved in everything. Right?

> **译**：Dylan Patel：梁文锋，对吧，这位 CEO，据称他拥有公司略多于一半的股份，他是一个非常类似 Elon Musk、Jensen Huang（黄仁勋）式的人物，几乎每件事都亲自参与，对吧？

**** `[00:53:50]`: And so over that time period, he&#8217;s gotten really in depth into AI. He actually has a bit of a, if you see some of his statements, a bit of an IAK vibe almost, right?

**Nathan Lambert** `[00:53:59]`: Total AGI vibes, like, &#8220;We need to do this. We need to make a new ecosystem of OpenAI. We need China to lead on this sort of ecosystem because historically, the western countries have led on software ecosystems.&#8221; And straight up acknowledges, &#8220;In order to do this, we need to do something different.&#8221; DeepSeek is his way of doing this. Some of the translated interviews with him are fantastic.

> **译**：Nathan Lambert：完全是 AGI 的氛围，比如：“我们需要做到这一点。我们需要打造 OpenAI 的新生态系统。我们需要中国在这个生态系统上领跑，因为从历史上看，西方国家一直引领着软件生态系统。”而且他直言不讳地承认：“为了做到这一点，我们需要做一些不同的事情。”DeepSeek 就是他实现这一目标的方式。一些关于他的采访翻译过来后真的非常精彩。

**Lex Fridman** `[00:54:23]`: So he has done interviews?

> **译**：Lex Fridman：所以他接受过采访？

**Nathan Lambert** `[00:54:24]`: Yeah.

> **译**：Nathan Lambert：对。

**Lex Fridman** `[00:54:24]`: Do you think you would do a western interview, or no, or is there controls on the channel?

> **译**：Lex Fridman：你觉得他会接受西方媒体的采访吗，还是不会，或者说渠道受到管控？

**Nathan Lambert** `[00:54:28]`: There hasn&#8217;t been one yet, but I would try it.

> **译**：Nathan Lambert：目前还没有过，但我会去尝试一下。

**Lex Fridman** `[00:54:32]`: Okay. All right. Well, I just got a Chinese translator, so it was great. This is a push. So fascinating figure, engineer pushing full on into AI, leveraging the success from the high-frequency trading.

> **译**：Lex Fridman：好的。好吧。我刚刚找了一位中文翻译，所以这很棒。这是一个推进。所以这是一个迷人的人物，一个工程师全力进军 AI，并利用高频交易的成功成果。

**Nathan Lambert** `[00:54:44]`: Very direct quotes. &#8220;We will not switch to closed source,&#8221; when asked about this stuff. Very long-term motivated in how the ecosystem of AI should work. And I think from a Chinese perspective, he wants a Chinese company to build this vision.

> **译**：Nathan Lambert：有非常直接的原话。当被问及这些事情时，他说：“我们不会转为闭源。”他在 AI 生态系统应该如何运作方面有着非常长远的动力。而且我认为从中国的角度来看，他希望有一家中国公司能够构建这种愿景。

**Dylan Patel** `[00:55:03]`: And so this is sort of like the &#8220;visionary behind the company.&#8221; This hedge fund still exists, this quantitative firm. And so DeepSeek is the sort of &#8230; Slowly, he got turned to this full view of AI, everything about this, but at some point it slowly maneuvered and he made DeepSeek.

> **译**：所以这有点像“公司的远见者”。这家对冲基金依然存在，这家量化公司也还在。因此，DeepSeek 就像是……慢慢地，他转向了对 AI 的全面审视、关于这一切的一切，但在某个时刻，他慢慢调整策略并创立了 DeepSeek。

**** `[00:55:20]`: And DeepSeek has done multiple models since then. They&#8217;ve acquired more and more GPUs. They share infrastructure with the fund. Right? And so there is no exact number of public GPU resources that they have. But besides this 10,000 GPUs that they bought in 2021, and they were fantastically profitable, and then this paper claims they did only 2,000 H800 GPUs, which are a restricted GPU that was previously allowed in China, but no longer allowed. And there&#8217;s a new version, but it&#8217;s basically Nvidia&#8217;s H100 for China.

**** `[00:55:52]`: And there&#8217;s some restrictions on it specifically around the communications sort of speed, the interconnect speed, which is why they had to do this crazy SM scheduling stuff. So going back to that, it&#8217;s like this is obviously not true in terms of their total GPU count.

**Lex Fridman** `[00:56:08]`: Obvious available GPUs, but for this training run, you think 2,000 is the correct number, or no?

> **译**：显然有可用的 GPU，但对于这次训练，你认为 2,000 张是准确的数字，还是不对？

**Dylan Patel** `[00:56:14]`: So this is where it takes a significant amount of zoning in. What do you call your training run, right? You count all of the research and ablations that you ran, right? Picking all this stuff because yes, you can do a YOLO run, but at some level you have to do the test at the small scale and then you have to do some test at medium scale before you go to a large scale.

> **译**：所以这里需要做大量的微调和权衡。你把你的训练运行称为什么，对吧？你要算上你运行的所有研究和消融实验，对吧？挑选所有这些东西，因为是的，你可以进行一次 YOLO 式的盲目冲刺，但在某种程度上，你必须在小规模下进行测试，然后在大规模之前在中等规模下进行一些测试。

**Nathan Lambert** `[00:56:33]`: Accepted practice is that for any given model that is a notable advancement, you&#8217;re going to do two to 4x compute of the full training run in experiments alone.

> **译**：行业公认的做法是，对于任何取得显著进展的特定模型，仅在实验中你就会消耗相当于完整训练运行 2 到 4 倍的算力。

**Lex Fridman** `[00:56:43]`: So a lot of this compute that&#8217;s being scaled up is probably used in large part at this time for research?

> **译**：所以现在被扩展的这大量算力，在很大程度上可能都是用于研究？

**Dylan Patel** `[00:56:49]`: Yeah. And research begets the new ideas that lets you get huge efficiency.

> **译**：是的。而研究孕育了能让你获得巨大效率的新想法。

**Nathan Lambert** `[00:56:53]`: Research gets you o1. Research gets you breakthroughs and you need to bet on it.

> **译**：研究为你带来了 o1。研究带来了突破，你必须押注于它。

**Lex Fridman** `[00:56:57]`: So some of the pricing strategy that we&#8217;ll discuss has the research baked into the price?

> **译**：所以我们即将讨论的一些定价策略，已经把研究成本计入价格中了？

**Dylan Patel** `[00:57:02]`: So the numbers that DeepSeek specifically said publicly are just the 10,000 GPUs in 2021 and then 2,000 GPUs for only the pre-training for V3. They did not discuss cost on R1. They did not discuss cost on all the other RL for the instruct model that they made. They only discussed the pre-training for the base model and they did not discuss anything on research and ablations. And they do not talk about any of the resources that are shared in terms of, &#8220;Hey, the fund is using all these GPUs,&#8221; right?

> **译**：因此，DeepSeek 特别公开的数字只是 2021 年的 10,000 张 GPU，以及 V3 纯预训练所用的 2,000 张 GPU。他们没有讨论 R1 的成本。他们也没有讨论为他们制作的对话模型所进行的所有其他强化学习的成本。他们只讨论了基础模型的预训练，并没有讨论任何关于研究和消融实验的内容。而且他们也没有谈到任何共享的资源，比如“嘿，这家基金正在使用所有这些 GPU”，对吧？

**** `[00:57:31]`: And we know that they&#8217;re very profitable and they had 10,000 GPUs in 2021. So, some of the research that we&#8217;ve found is that we actually believe they have closer to 50,000 GPUs.

**Lex Fridman** `[00:57:43]`: We as semi-analysis. So we should say that you&#8217;re sort of one of the world experts in figuring out what everybody&#8217;s doing in terms of the semiconductor, in terms of cluster buildouts, in terms of who is doing what in terms of training runs. So yeah, that&#8217;s the we. Okay, go ahead.

> **译**：我们作为 SemiAnalysis。所以我们应该说，你在弄清楚每个人在半导体方面在做什麽、在集群建设方面在做什麽、在谁在进行什麽训练运行方面，可以说是世界顶级专家之一。所以，这就是“我们”。好吧，请继续。

**Dylan Patel** `[00:57:59]`: Yeah, sorry. We believe they actually have something closer to 50,000 GPUs, right? Now this is split across many tasks, right? Again, the fund, research and ablations.

> **译**：是的，抱歉。我们认为他们实际拥有的 GPU 数量更接近 50,000 张，对吧？现在这被分配到了许多任务中，对吧？再次强调，包括基金、研究和消融实验。

**Nathan Lambert** `[00:58:09]`: For ballpark, how much would OpenAI or Anthropic had. I think the clearest example we have, because Meta is also open, they talk about order of 60k to 100k H100 equivalent GPUs in their training clusters.

> **译**：作为大致参考，OpenAI 或 Anthropic 会有多少？我认为我们拥有最清晰的例子，因为 Meta 也是开源的，他们谈到其训练集群中大约有 6 万到 10 万张 H100 等效 GPU。

**Dylan Patel** `[00:58:21]`: Right. So Llama 3, they trained on 16,000 H100s, but the company of Meta last year publicly disclosed they bought 400 something thousand GPUs.

> **译**：没错。所以 Llama 3，他们是在 16,000 张 H100 上训练的，但 Meta 这家公司去年公开披露他们购买了四十多万张 GPU。

**Nathan Lambert** `[00:58:21]`: Yeah.

> **译**：对吧。

**Dylan Patel** `[00:58:30]`: Right? So of course, tiny percentage on the training. Again, most of it is serving me the best Instagram Reels or whatever.

> **译**：对吧？所以当然，只有极小比例用于训练。再次强调，大部分都用于为我提供最佳的 Instagram Reels 等内容。

**Nathan Lambert** `[00:58:37]`: I mean, we could get into a cost of, what is the cost of ownership for a 2,000 GPU cluster, 10,000? There&#8217;s just different sizes of companies that can afford these things and DeepSeek is reasonably big. Their compute allocation is one of the top few in the world that&#8217;s not OpenAI, Anthropic, et cetera, but they have a lot of compute.

> **译**：我的意思是，我们可以探讨一个成本问题，即拥有一个 2,000 张或 10,000 张 GPU 的集群的拥有成本是多少？承担得起这些东西的公司规模各不相同，而 DeepSeek 相当大。他们的算力分配在全球名列前茅，虽然比不上 OpenAI、Anthropic 等公司，但他们拥有大量算力。

## Export controls on GPUs to China

**Lex Fridman** `[00:58:58]`: Can you in gentlemen actually just zoom out and also talk about the Hopper architecture, the Nvidia Hopper GPU architecture and the difference between H100 and H800, like you mentioned, the interconnects?

> **译**：两位能不能退一步，聊聊 Hopper 架构、英伟达 Hopper GPU 架构，以及 H100 和 H800 之间的区别，比如你们提到的互连？

**Dylan Patel** `[00:59:09]`: Yeah. So there&#8217;s, Ampere was the A100 and then H100 Hopper, right? People use them synonymously in the U.S. because really there&#8217;s just H100 and now there&#8217;s H200, right, but same thing mostly?

> **译**：好的。所以，Ampere 是 A100，然后是 H100 Hopper，对吧？人们在美国经常混用它们，因为实际上只有 H100，现在有了 H200，对吧，但基本上是一回事？

**** `[00:59:21]`: In China, there&#8217;ve been different salvos of expert restrictions. So initially, the U.S. government limited on a two-factor scale, which is chip interconnect versus FLOPs. So any chip that had interconnects above a certain level and FLOPs above a certain &#8230; Floating point operations above a certain level was restricted.

**** `[00:59:38]`: Later, the government realized that this was a flaw in the restriction and they cut it down to just floating point operations. And so-

**Nathan Lambert** `[00:59:48]`: H800 had high FLOPs, low communication?

> **译**：H800 的算力（FLOPs）很高，但通信能力低？

**Dylan Patel** `[00:59:51]`: Exactly. So, the H800 was the same performance as H100 on FLOPs, but it just had the interconnect bandwidth cut. DeepSeek knew how to utilize this. &#8220;Hey, even though we&#8217;re cut back on the interconnect, we can do all this fancy stuff to figure out how to use the GPU fully anyways.&#8221;

> **译**：完全正确。所以，H800 在算力上与 H100 性能相同，但它的互连带宽被削减了。DeepSeek 知道如何利用这一点。“嘿，尽管我们的互连被削减了，但我们还是可以通过各种花哨的方法，想方设法把 GPU 的性能完全发挥出来。”

**** `[01:00:09]`: And so that was back in October 2022. But later in 2023, into 2023 implemented in 2024, the U.S. government banned the H800. Right? And so by the way, this H800 cluster, these 2,000 GPUs was not even purchased in 2024. It was purchased in late 2023. And they&#8217;re just getting the model out now because it takes a lot of research, et cetera.

**** `[01:00:31]`: H800 was banned and now there&#8217;s a new chip called the H20. The H20 is cut back on only FLOPs, but the interconnect bandwidth is the same. And in fact, in some ways it&#8217;s better than the H100 because it has better memory bandwidth and memory capacity. So Nvidia is working within the constraints of what the government sets and then builds the best possible GPU for China.

**Lex Fridman** `[01:00:52]`: Can we take this actual tangent and we&#8217;ll return back to the hardware, is the philosophy, the motivation, the case for export controls? What is it? Dario Amodei just published a blog post about export controls. The case he makes is that if AI becomes super powerful and he says by 2026, we&#8217;ll have AGI or super powerful AI and that&#8217;s going to give a significant &#8230; Whoever builds that will have a significant military advantage.

> **译**：我们能把这个具体的话题岔开一下，然后再回到硬件上来吗？那就是出口管制的理念、动机和理由是什么？Dario Amodei 刚刚发表了一篇关于出口管制的博客文章。他提出的观点是，如果人工智能变得超级强大——他说到 2026 年我们将拥有 AGI 或超级强大的人工智能——那将带来巨大的……无论谁构建了它，都将拥有重大的军事优势。

**** `[01:01:19]`: And so because The United States is a democracy and as he says, China is authoritarian or has authoritarian elements, you want a unipolar world where the super powerful military, because of the AI is one that&#8217;s a democracy. It&#8217;s a much more complicated world geopolitically when you have two superpowers with super powerful AI and one is authoritarian.

**** `[01:01:46]`: So, that&#8217;s the case he makes. And so the United States wants to use export controls to slow down, to make sure that China can&#8217;t do these gigantic training runs that will be presumably required to build the AGI.

**Nathan Lambert** `[01:02:02]`: This is very abstract. I think this can be the goal of how some people describe export controls, is this super powerful AI. And you touched on the training run idea. There&#8217;s not many worlds where China cannot train AI models. I think export controls are decapping the amount of compute or the density of compute that China can have.

> **译**：这非常抽象。我认为这可以作为某些人对出口管制的目标的描述，即这种超级强大的人工智能。你刚才触及了训练运行的想法。几乎没有什么世界是中国无法训练 AI 模型的。我认为出口管制正在限制中国能够拥有的算力总量或算力密度。

**** `[01:02:25]`: And if you think about the AI ecosystem right now, as all of these AI companies, revenue numbers are up and to the right. Their AI usage is just continuing to grow, more GPUs are going to inference. A large part of export controls, if they work is just that the amount of AI that can be run in China is going to be much lower.

**** `[01:02:45]`: So on the training side, DeepSeek V3 is a great example, which you have a very focused team that can still get to the frontier of AI on &#8230; This 2,000 GPUs is not that hard to get all considering in the world. They&#8217;re still going to have those GPUs. They&#8217;re still going to be able to train models. But if there&#8217;s going to be a huge market for AI, if you have strong export controls and you want to have 100,000 GPUs just serving the equivalent of ChatGPT clusters with good export controls, it also just makes it so that AI can be used much less.

**** `[01:03:13]`: And I think that is a much easier goal to achieve than trying to debate on what AGI is. And if you have these extremely intelligent autonomous AIs and data centers, those are the things that could be running in these GPU clusters in the United States, but not in China.

**Dylan Patel** `[01:03:30]`: To some extent, training a model does effectively nothing. They have a model. The thing that Dario is sort of speaking to is the implementation of that model, once trained to then create huge economic growth, huge increases in military capabilities, huge increases in productivity of people, betterment of lives. Whatever you want to direct super powerful AI towards, you can, but that requires a significant amounts of compute.

> **译**：在某种程度上，训练一个模型实际上毫无用处。他们拥有一个模型。Dario 所指的其实是该模型训练完成后的大规模应用，从而创造巨大的经济增长、军事能力的巨大提升、人类生产力的巨大提升、生活的改善。无论你想把超级强大的人工智能引导向何方，你都可以，但这需要大量的算力。

**** `[01:03:56]`: And so the U.S. government has effectively said &#8230; And forever, training will always be a portion of the total compute. We mentioned Meta&#8217;s 400,000 GPUs. Only 16,000 made Llama. Right? So the percentage that Meta&#8217;s dedicating to inference, now this might be for recommendation systems that are trying to hack our mind into spending more time and watching more ads, or if it&#8217;s for a super powerful AI that&#8217;s doing productive things, it doesn&#8217;t matter about the exact use that our economic system decides. It&#8217;s that, that can be delivered in whatever way we want.

**** `[01:04:28]`: Whereas with China, you know, your expert restrictions, great. You&#8217;re never going to be able to cut everything off. And I think that&#8217;s quite a well-understood by the U.S. government is that you can&#8217;t cut everything off.

**Nathan Lambert** `[01:04:40]`: And they&#8217;ll make their own chips.

> **译**：而且他们会制造自己的芯片。

**Dylan Patel** `[01:04:42]`: And they&#8217;re trying to make their own chips. They&#8217;ll be worse than ours, but the whole point is to just keep a gap. And therefore at some point, as the AI &#8230; In a world where two, 3% economic growth, this is really dumb by the way, to cut off high-tech and not make money off of it. But in a world where super powerful AI comes about and then starts creating significant changes in society, which is what all the AI leaders and big tech companies believe. I think super powerful AI is going to change society massively.

> **译**：而且他们正在努力制造自己的芯片。它们的性能会比我们的差，但核心目的就是保持差距。因此，在某种程度上，随着 AI……在一个经济增长 2%、3% 的世界里，切断高科技并不从中赚钱，这其实真的很愚蠢。但在超级强大的人工智能出现并开始对社会产生重大变革的世界里——这是所有 AI 领导者和大科技公司所坚信的。我认为超级强大的人工智能将极大改变社会。

**** `[01:05:08]`: And therefore, this compounding effect of the difference in compute is really important. There&#8217;s some sci-fi out there where AI is measured in how much power is delivered to compute, right, or how much is being &#8230; That&#8217;s sort of a way of thinking about what&#8217;s the economic output, is just how much power are you directing towards that AI?

**Nathan Lambert** `[01:05:26]`: Should we talk about reasoning models with this, as a way that this might be actionable as something that people can actually see? So, the reasoning models that are coming out with R1 and o1, they&#8217;re designed to use more compute. There&#8217;s a lot of buzzy words in the AI community about this, test-time compute, inference time compute, whatever.

> **译**：我们是否应该结合这一点来谈谈推理模型，看看这是否可以作为人们真正能够看到的可行切入点？因此，随着 R1 和 o1 推出的推理模型，它们被设计为使用更多的算力。AI 社区中有很多关于这方面的流行词，比如测试时算力（test-time compute）、推理时算力（inference time compute）等等。

**** `[01:05:44]`: But Dylan has good research on this. You can get to the specific numbers on the ratio of when you train a model, you can look at things. It&#8217;s about the amount of compute used at training and amount of compute used at inference.

**** `[01:05:53]`: These reasoning models are making inference way more important to doing complex tasks. In the fall in December, OpenAI announced this o3 model. There&#8217;s another thing in AI, when things move fast, we get both announcements and releases. Announcements are essentially blog posts where you pat yourself on the back and you say you did things and releases are when the model&#8217;s out there, the paper&#8217;s out there, et cetera.

**** `[01:06:12]`: So OpenAI has announced o3. I mean, we can check if o3-mini is out as of recording potentially, but that doesn&#8217;t really change the point, which is that the breakthrough result was something called ARC-AGI task, which is the abstract reasoning corpus, a task for artificial general intelligence. François Chollet is the guy who&#8217;s been &#8230; It&#8217;s a multi-year-old paper. It&#8217;s a brilliant benchmark. And the number for open AI o3 to solve this was that it used some sort of number of samples in the API. The API has thinking effort and number of samples. They used 1,000 samples to solve this task and it comes out to be five to $20 per question, which you&#8217;re putting in effectively a math puzzle. And then it takes orders of dollars to answer one question, and this is a lot of compute.

**** `[01:07:00]`: If those are going to take off in the U.S., OpenAI needs a ton of GPUs on inference to capture this. They have this OpenAI ChatGPT Pro subscription, which is $200 a month-

**Dylan Patel** `[01:07:09]`: Which Sam said they&#8217;re losing money on.

> **译**：Sam 曾说过他们在这些模型上亏钱。

**Nathan Lambert** `[01:07:11]`: Which means that people are burning a lot of GPUs on inference. And I&#8217;ve signed up with it, I&#8217;ve played with it. I don&#8217;t think I&#8217;m a power user, but I use it. And it&#8217;s like, that is the thing that a Chinese company with mediumly strong expert controls, there will always be loopholes, might not be able to do it all.

> **译**：这意味着人们在推理上烧掉了大量的 GPU。我已经注册并试玩过了。我觉得自己算不上核心重度用户，但我确实在用它。这就好比，这是中国公司在受到中等强度出口管制的情况下——漏洞总是会存在的——可能无法完全做到的事情。

**** `[01:07:27]`: And if the main result for o3 is also a spectacular coding performance, and if that feeds back into AI companies being able to experiment better.

**Lex Fridman** `[01:07:37]`: So presumably, the idea is for an AGI, a much larger fraction of the compute would be used for this test-time compute, for the reasoning, for the AGI goes into a room and thinks about how to take over the world and come back in 2.7 hours-

> **译**：Lex Fridman：所以大概的设想是，对于AGI来说，其中更大一部分算力将用于这种测试时算力（test-time compute）、用于推理——也就是AGI走进房间，思考如何接管世界，然后在2.7小时后出来——

**Nathan Lambert** `[01:07:54]`: This is what-

> **译**：Nathan Lambert：这就是——

**Lex Fridman** `[01:07:55]`: &#8230; and that it&#8217;s going to take a lot of compute.

> **译**：Lex Fridman：……而且这需要消耗大量的算力。

**Nathan Lambert** `[01:07:56]`: This is what people, CEO or leaders of OpenAI and Anthropic talk about, is autonomous AI models, which is you give them a task and they work on it in the background.

> **译**：Nathan Lambert：这就是OpenAI和Anthropic的CEO或领导者们所谈论的自主AI模型，也就是你给它们一个任务，它们就在后台自己处理。

**** `[01:08:05]`: I think my personal definition of AGI is much simpler. I think language models are a form of AGI and all of this super powerful stuff is a next step that&#8217;s great if we get these tools. But a language model has so much value in so many domains that it&#8217;s a general intelligence to me.

**** `[01:08:21]`: But this next step of agentic things where they&#8217;re independent and they can do tasks that aren&#8217;t in the training data is what the few-year outlook that these AI companies are driving for.

**Lex Fridman** `[01:08:32]`: I think the terminology here that Dario uses is super powerful AI. So I agree with you on the AGI. I think we already have something like that&#8217;s exceptionally impressive that Alan Turing would for sure say is AGI, but he&#8217;s referring more to something once in possession of, then you would have a significant military and geopolitical advantage over other nations. So it&#8217;s not just like you can ask it how to cook an omelet.

> **译**：Lex Fridman：我觉得Dario在这里用的术语“超级强大AI”非常有力。所以我同意你关于AGI的看法。我认为我们已经拥有了某种极其令人印象深刻的东西，阿兰·图灵肯定会认为这就是AGI，但他所指的更是那种一旦拥有，就会在其他国家面前获得巨大军事和地缘政治优势的东西。所以它不只是像你能问它怎么煎一个煎蛋。

**Nathan Lambert** `[01:08:58]`: And he has a much more positive view. And as I say, machines of love and grace. I read into this and I don&#8217;t have enough background in physical sciences to gauge exactly how competent I am, and if AI can revolutionize biology. I am safe saying that AI is going to accelerate the progress of any computational science.

> **译**：Nathan Lambert：而且他抱有更积极的看法。正如我所说，那是充满爱与优雅的机器。我对此进行过阅读，但我没有足够的物理科学背景来准确衡量我自己的理解能力，以及AI是否能彻底改变生物学。不过我可以肯定地说，AI将加速任何计算科学的发展。

## AGI timeline

**Lex Fridman** `[01:09:16]`: So we&#8217;re doing a depth-first search here on topics, taking tangent of a tangent, so let&#8217;s continue on that depth-first search. You said that you&#8217;re both feeling the AGI. What&#8217;s your timeline? Dario is 2026 for the super powerful AI that&#8217;s basically agentic to a degree where it&#8217;s a real security threat, that level of AGI. What&#8217;s your timeline?

> **译**：Lex Fridman：我们在探讨这些话题时进行了一次深度优先搜索，从一个切入点延伸到另一个切入点，所以让我们继续这种深度优先搜索。你刚才说你们两个都有感受到AGI的临近。你们的时间表是怎样的？Dario预测超级强大AI将在2026年出现，它基本上具备一定程度的自主代理能力，甚至构成真正的安全威胁，达到那种水平的AGI。你们的时间表是怎样的？

**Nathan Lambert** `[01:09:44]`: I don&#8217;t like to attribute specific abilities because predicting specific abilities and when is very hard. I think mostly if you&#8217;re going to say that I&#8217;m feeling the AGI is that I expect continued, rapid, surprising progress over the next few years. So, something like R1 is less surprising to me from DeepSeek because I expect there to be new paradigms versus &#8230;

> **译**：Nathan Lambert：我不喜欢归纳具体的能力，因为要预测具体的能力及其出现的时间是非常困难的。我想，如果你非要说我感受到了AGI，那是因为我预计在未来几年内将会持续出现迅速且令人惊奇的进展。所以，像R1这样的模型对我来说并没有让DeepSeek显得那么意外，因为我期待着新范式的出现，从而……

**Nathan Lambert** `[01:10:00]`: &#8230; surprising to me from DeepSeek because I expect there to be new paradigms where substantial progress can be made. I think DeepSeek-R1 is so unsettling because we&#8217;re kind of on this path with ChatGPT. It&#8217;s like it&#8217;s getting better, it&#8217;s getting better, it&#8217;s getting better, and then we have a new direction for changing the models, and we took one step like this and we took a step-up. So it looks like a really fast slope, and then we&#8217;re going to just take more steps. So it&#8217;s just really unsettling when you have these big steps, and I expect that to keep happening. I&#8217;ve tried opening Operator, I&#8217;ve tried Claude computer use, they&#8217;re not there yet. I understand the idea, but it&#8217;s just so hard to predict what is the breakthrough that&#8217;ll make something like that work. And I think it&#8217;s more likely that we have breakthroughs that work in things that we don&#8217;t know what they&#8217;re going to do. So everyone wants agents. Dario has a very eloquent way of describing this, and I just think that it&#8217;s like there&#8217;s going to be more than that, so just expect these things to come.

> **译**：Nathan Lambert：……对我来说来自DeepSeek并不算意外，因为我预计会出现能够取得实质性进展的新范式。我认为DeepSeek-R1之所以让人感到如此不安，是因为我们沿着ChatGPT这条路径一直在走：它在变好，它在变好，它在变好，然后我们有了一个改变模型的新方向，我们像这样迈出了一步，然后实现了一个跨越。所以它看起来像是一个非常陡峭的斜坡，接下来我们还会迈出更多步子。因此，当你看到这些巨大的跨越时，就会感到非常不安，而且我预计这种情况会不断发生。我尝试过打开Operator，尝试过Claude的computer use，它们现在还不到位。我理解这个概念，但要预测究竟是什么突破能让这种功能发挥作用实在是太难了。而且我觉得，更有可能出现的是那些我们不知道它们会带来什么影响的突破。所以每个人都想要AI Agent。Dario对这一点有一种非常雄辩的描述，而我只是觉得未来还会有更多惊喜，所以敬请期待这些事物的到来吧。

**Lex Fridman** `[01:10:53]`: I&#8217;m going to have to try to pin you down to a date on the AGI timeline. Like the nuclear weapon moment, so moment where on the geopolitical stage, there&#8217;s a real&#8230; Because we&#8217;re talking about export controls, when do you think, just even to throw out a date, when do you think that would be? For me, it&#8217;s probably after 2030, so I&#8217;m not as-

> **译**：Lex Fridman：我得逼你给出一个关于AGI时间表的具体日期。比如像核武器时刻那样的时刻，在地缘政治舞台上出现真正的……因为我们在谈论出口管制，你认为，哪怕只是随便抛出一个日期，你觉得那会是什么时候？对我来说，可能是在2030年之后，所以我并不是那么——

**Nathan Lambert** `[01:11:19]`: That&#8217;s what I would say.

> **译**：Nathan Lambert：这也是我想说的。

**Dylan Patel** `[01:11:21]`: So define that. Because to me, it kind of almost has already happened. You look at elections in India and Pakistan, people get AI voice calls and think they&#8217;re talking to the politician. The AI diffusion rules, which was enacted in the last couple of weeks of the Biden admin, it looks like the Trump admin will keep and potentially even strengthen, limit cloud computing and GPU sales to countries that are not even related to China. It&#8217;s like this is-

> **译**：Dylan Patel：那你要定义一下。因为在我看来，这几乎已经发生了。看看印度和巴基斯坦的选举，人们接到AI语音电话，以为自己在跟政治家对话。拜登政府最后几周颁布的AI扩散规则，看起来特朗普政府将会保留甚至可能进一步加强，限制向甚至与中国无关的国家出售云计算和GPU。这就好比——

**Nathan Lambert** `[01:11:44]`: Portugal and all these normal countries are on the&#8230; You need approval from the US list.

> **译**：Nathan Lambert：葡萄牙和所有这些正常的国家都在……你需要获得美国商务部的批准名单。

**Dylan Patel** `[01:11:49]`: Yeah, Portugal and all these countries that are allies. Singapore. They freaking have F-35s and we don&#8217;t let them buy GPUs. This to me is already to the scale of&#8230;

> **译**：Dylan Patel：对啊，葡萄牙和所有这些盟国。还有新加坡。他们明明有F-35战斗机，而我们却不让他们买GPU。在我看来，这已经达到了……的规模。

**Lex Fridman** `[01:12:02]`: Well, that just means that the US military is really nervous about this new technology. That doesn&#8217;t mean that technology is already there. So they might be just very cautious about this thing that they don&#8217;t quite understand. But that&#8217;s a really good point. The robocalls, swarms of semi-intelligent bots could be a weapon, could be doing a lot of social engineering.

> **译**：Lex Fridman：嗯，那只能说明美国军方对这项新技术感到非常紧张。并不意味着技术本身已经达到了那个水平。所以他们可能只是对这个他们不太理解的事物非常谨慎。但这是一个很好的观点。那些自动语音机器人电话、半智能机器人群可能会成为一种武器，能够进行大量的社会工程学攻击。

**Dylan Patel** `[01:12:25]`: I mean, there&#8217;s tons of talk about from the 2016 elections like Cambridge Analytica and all this stuff, Russian influence. I mean, every country in the world is pushing stuff onto the internet and has narratives they want. Every technically competent, whether it&#8217;s Russia, China, US, Israel, et cetera. People are pushing viewpoints onto the internet en masse. And language models crash the cost of very intelligent sounding language.

> **译**：Dylan Patel：我是说，有很多关于2016年美国大选的讨论，比如剑桥分析公司（Cambridge Analytica）以及诸如此类的事情、俄罗斯的影响。我是说，世界上每一个国家都在互联网上推波助澜，散布他们想要的叙事。每一个具备技术能力的国家，不管是俄罗斯、中国、美国、以色列等等，人们都在向互联网大规模灌输各种观点。而语言模型彻底砸碎了那些听起来非常聪明的语言的成本。

**Nathan Lambert** `[01:12:49]`: There&#8217;s some research that shows that the distribution is actually the limiting factor. So language models haven&#8217;t yet made misinformation particularly change the equation there. The internet is still ongoing. I think there&#8217;s a blog, AI Snake Oil and some of my friends at Princeton that write on this stuff. So there is research. It&#8217;s a default that everyone assumes. And I would&#8217;ve thought the same thing, is that misinformation doesn&#8217;t get far worse with language models. I think in terms of internet posts and things that people have been measuring, it hasn&#8217;t been a exponential increase or something extremely measurable and things you&#8217;re talking about with voice calls and stuff like that, it could be in modalities that are harder to measure.

> **译**：Nathan Lambert：有一些研究表明，信息传播渠道实际上才是限制因素。因此，语言模型尚未让虚假信息在根本上改变这个等式。互联网依然在照常运转。我想有一个博客叫“AI骗局（AI Snake Oil）”，我的一些普林斯顿大学的朋友也在写这方面的文章。所以确实有相关研究。这是每个人默认的假设。而且我以前也会这么认为，即虚假信息并没有因为语言模型而变得严重得多。我认为就人们一直在衡量的互联网帖子和内容而言，并没有出现指数级的增长或极其显著的度量变化；而你所说的语音电话之类的事情，则可能发生在更难衡量的模态中。

**** `[01:13:27]`: So it&#8217;s something that it&#8217;s too soon to tell in terms of&#8230; I think that&#8217;s political instability via the web is very&#8230; It&#8217;s monitored by a lot of researchers to see what&#8217;s happening. I think that&#8230; You&#8217;re asking about the AGI thing. If you&#8217;re making me give a year, I&#8217;m going to be like, &#8220;Okay, I have AI CEOs saying this. They&#8217;ve been saying two years for a while. I think that there are people like Dario at Anthropic, the CEO, has thought about this so deeply. I need to take their word seriously, but also understand that they have different incentives.&#8221; So I would be like, &#8220;Add a few years to that.&#8221; Which is how you get something similar to 2030 or a little after 2030.

**Dylan Patel** `[01:14:08]`: I think to some extent, we have capabilities that hit a certain point where any one person could say, &#8220;Oh, okay, if I can leverage those capabilities for X amount of time, this is AGI, call it &#8217;27, &#8217;28.&#8221; But then the cost of actually operating that capability-

> **译**：Dylan Patel：我认为在某种程度上，我们的能力达到了某个临界点，任何一个人都可以说：“哦，好吧，如果我能利用这些能力达到一定的时间长度，这就是AGI，管它叫27年、28年吧。”但随后，实际运营这种能力的成本——

**Nathan Lambert** `[01:14:23]`: Yeah, this was going to be my point.

> **译**：Nathan Lambert：对，这正是我要说的。

**Dylan Patel** `[01:14:24]`: &#8230; is so, so extreme that no one can actually deploy it at scale en masse to actually completely revolutionize the economy on a snap of a finger. So I don&#8217;t think it will be a snap of the finger moment.

> **译**：Dylan Patel：……是如此之高，以至于没有人能够真正大规模地将其部署开来，从而在一指弹间彻底革新经济。所以我不认为这是一个转瞬即逝的时刻。

**Nathan Lambert** `[01:14:35]`: It&#8217;s a physical constraint [inaudible 01:14:37].

> **译**：Nathan Lambert：这是一种物理约束 [听不清 01:14:37]。

**Dylan Patel** `[01:14:36]`: Rather, it&#8217;ll be a, &#8220;Oh, the capabilities are here, but I can&#8217;t deploy it everywhere.&#8221; And so one simple example, going back sort of to 2023 was when being when GPT-4 came out, everyone was freaking out about search. Perplexity came out. If you did the cost on like, hey, implementing GPT-3 into every Google search, it was like, oh, okay, this is just physically impossible to implement. And as we step forward to going back to the test-time compute thing, a query for&#8230; You ask ChatGPT a question, it costs cents for their most capable model of Chat to get a query back. To solve an AGI problem though costs 5 to 20 bucks, and this is in-

> **译**：Dylan Patel：——反倒会变成一种“哦，能力确实达到了，但我没办法到处部署”的局面。举个简单的例子，回溯到2023年GPT-4刚发布的时候，所有人都为搜索功能疯狂，Perplexity也应运而生。如果你去计算一下成本，比如把GPT-3整合进每一次谷歌搜索，就会发现：哦，好吧，这在物理上根本无法实现。当我们把目光转向刚才提到的推理时效计算（test-time compute），向ChatGPT提问一个问题，其最强模型的回复成本要花费几美分。然而，要解决一个AGI（通用人工智能）级别的问题则需要5到20美元，而且这还只是……

**Nathan Lambert** `[01:15:17]`: It&#8217;s only going up from there.

> **译**：Nathan Lambert：而且价格只会从这个水平继续往上涨。

**Dylan Patel** `[01:15:19]`: This is 1,000, 10,000 X factor difference in cost to respond to a query versus do a task. And the task of AGI is not like it&#8217;s like&#8230; It&#8217;s simple, to some extent, but it&#8217;s also like, what are the tasks that we want&#8230; Okay, AGI, &#8220;What we have today&#8221;, can do AGI. Three years from now, it can do much more complicated problems, but the cost is going to be measured in thousands and thousands and hundreds of thousands of dollars of GPU time, and there just won&#8217;t be enough power, GPUs, infrastructure to operate this and therefore shift everything in the world on the snap the finger.

> **译**：Dylan Patel：响应一个查询与执行一项任务的成本存在1000倍甚至10000倍的悬殊差距。AGI要执行的任务并不完全是……在某种程度上它虽然简单，但同时也关乎我们到底想要什么样的任务……好吧，目前的AGI“我们今天所拥有的技术”已经能够实现通用人工智能。三年后，它能够处理更加复杂的问题，但其成本将以成千上万甚至数十万美元的GPU算力来衡量，届时将没有足够的电力、GPU和基础设施来支撑这一切的运行，因此也无法做到打个响指就能彻底改变世界上的一切。

**** `[01:15:52]`: But at that moment, who gets to control and point the AGI at a task? And so this was in Dario&#8217;s post that he&#8217;s like, &#8220;Hey, China can effectively and more quickly than us, point their AGI at military tasks.&#8221; And they have been, in many ways, faster at adopting certain new technologies into their military, especially with regards to drones. The US maybe has a long-standing large air sort of fighter jet type of thing, bombers. But when it comes to asymmetric arms such as drones, they&#8217;ve completely leapfrogged the US and the West.

**** `[01:16:28]`: And the fear that Dario is sort of pointing out there, I think, is that, yeah, great, we&#8217;ll have AGI in the commercial sector. The US military won&#8217;t be able to implement it superfast. Chinese military could and they could direct all their resources to implementing it in the military, and therefore solving military logistics or solving some other aspect of disinformation for targeted certain set of people so they can flip a country&#8217;s politics or something like that that is actually catastrophic versus the US just wants to&#8230; Because it&#8217;ll be more capitalistically allocated just towards whatever is the highest return on income, which might be building factories better or whatever.

**Lex Fridman** `[01:17:04]`: So everything I&#8217;ve seen, people&#8217;s intuition seems to fail on robotics. So you have this kind of general optimism. I&#8217;ve seen this on self-driving cars. People think it&#8217;s much easier problem than it is. Similar with drones, here, I understand it a little bit less, but I&#8217;ve just seen the reality of the war in Ukraine and the usage of drones on both sides. And it seems that humans still far outperform any fully autonomous systems. AI is an assistant, but humans drive. FPV drones where the human&#8217;s controlling most of it, just far, far, far outperforms AI systems. So I think it&#8217;s not obvious to me that we&#8217;re going to have swarms of autonomous robots anytime soon in the military context. Maybe the fastest I can imagine is 2030, which is why I said 2030 for the super powerful AI. Whenever you have large scale swarms of robots doing military actions, that&#8217;s when the world just starts to look different to me.

> **译**：Lex Fridman：所以根据我所看到的一切，人们在机器人领域的直觉似乎总会失效。这种普遍的乐观主义我在自动驾驶汽车上见过，人们总觉得这个问题比实际要简单得多。无人机也是如此，虽然我对这个领域的理解稍微浅显一些，但我从俄乌战争的现实以及双方对无人机的实际应用中看到，人类的表现依然远远超过任何全自动化系统。人工智能只能作为辅助，但真正驾驶的还是人类。由人类操控大部分流程的FPV（第一人称视角）无人机，其表现远远、远远、远远超出了人工智能系统。因此，在我看来，我们在短期内在军事语境下涌现出成群结队的自主机器人并不是一件板上钉钉的事。我能想象到的最快时间节点大概是2030年，这也是为什么我预测超级强大的人工智能会在2030年到来。什么时候大规模的机器人蜂群开始执行军事行动，那时的世界在我看来才会真正变得截然不同。

**** `[01:18:07]`: So that&#8217;s the thing I&#8217;m really worried about. But there could be cyber war, cyber war type of technologies that from social engineering to actually just swarms of robots that find attack vectors in our code bases and shut down power grids, that kind of stuff. And it could be one of those things like on any given weekend or something, power goes out, nobody knows why, and the world changes forever. Just power going out for two days in all of the United States, that will lead to murder, to chaos. But going back to export controls, do you see that as a useful way to control the balance of power geopolitically in the context of AI?

## China&#8217;s manufacturing capacity

**Dylan Patel** `[01:18:56]`: And I think going back to my viewpoint is if you believe we&#8217;re in this sort of stage of economic growth and change that we&#8217;ve been in for the last 20 years, the export controls are absolutely guaranteeing that China will win long-term. If you do not believe AI is going to make significant changes to society in the next 10 years or 5 years. Five-year timelines are sort of what the more executives and such of AI companies and even big tech companies believe. But even 10-year timelines, it&#8217;s reasonable. But once you get to, hey, these timelines are below that time period, then the only way to create a sizable advantage or disadvantage for America versus China is if you constrain and compute, because talent is not really something that&#8217;s constraining. China arguably has more talent, more STEM graduates, more programmers. The US can draw upon the world&#8217;s people, which it does. There&#8217;s tons of foreigners in the AI industry.

> **译**：Dylan Patel：我想回到我先前的观点：如果你认为我们目前正处于过去20年那种经济增长与变革的阶段，那么出口管制绝对是在长期上确保中国必胜。如果你不相信人工智能会在未来10年或5年内给社会带来重大变革——5年左右的时间线正是许多人工智能公司乃至大型科技公司高管所笃信的，但即便把时间线拉长到10年也是合理的——然而，一旦你发现这些变革的时间周期比这还要短，那么美国想要针对中国制造出哪怕一星半上半点的大小优势或劣势，唯一的办法就是对算力进行限制。因为人才并不是真正的瓶颈，中国可以说拥有更多的人才、更多的STEM（科学、技术、工程、数学）毕业生和更多的程序员。美国虽然可以而且也确实在吸引全球的人才，人工智能行业里充斥着大量的外籍人士。

**Nathan Lambert** `[01:19:57]`: So many of these AI teams are all people without a US passport.

> **译**：Nathan Lambert：许多这样的人工智能团队里全都是没有美国护照的人。

**Dylan Patel** `[01:20:02]`: Yeah. I mean, many of them are Chinese people who are moving to America, and that&#8217;s great. That&#8217;s exactly what we want. But that talent is one aspect, but I don&#8217;t think that&#8217;s one that is a measurable advantage for the US or not. It truly is just whether or not compute. Now, even on the compute side, when we look at chips versus data centers, China has the unprecedented ability to build ridiculous sums of power. Clockwork. They&#8217;re always building more and more power. They&#8217;ve got steel mills that individually are the size of the entire US industry. And they&#8217;ve got aluminum mills that consume gigawatts and gigawatts of power. And when we talk about what&#8217;s the biggest data center, OpenAI made this huge thing about Stargate, their announcement there, once it&#8217;s fully built out in a few years, it&#8217;ll be two gigawatts of power. And this is still smaller than the largest industrial facilities in China. China, if they wanted to build the largest data center in the world, if they had access to the chips, could. So it&#8217;s just a question of when, not if.

> **译**：Dylan Patel：是的。我的意思是，其中许多人都是移居美国的中国人，这很好，这正是我们所期望的。但人才只是一个方面，我不认为这是美国是否具备可衡量优势的关键所在。决定性因素实实在在地就在于算力。现在，即便单看算力这一块，当我们把芯片与数据中心进行对比时，中国拥有无与伦比的能力去建设庞大到离谱的电力供应。他们一直在按部就班地建设越来越多的电力。他们拥有的钢铁厂，单体规模就能赶上整个美国工业的总和；他们拥有的铝厂，能够消耗成百上千兆瓦的电力。当我们讨论什么是最大的数据中心时，OpenAI曾就他们的“星门”（Stargate）计划大肆宣扬，宣布一旦在几年内全面建成，它将拥有2吉瓦（GW）的电力。但这仍然比不上中国最大的工业设施。如果中国想要建造全球最大的数据中心，只要能获取芯片，他们完全做得到。所以这只是一个时间问题，而不是能不能做到的问题。

**Lex Fridman** `[01:21:07]`: So their industrial capacity far exceeds the United States&#8217;?

> **译**：Lex Fridman：所以他们的工业产能远超美国？

**Dylan Patel** `[01:21:10]`: Exactly.

> **译**：Dylan Patel：完全正确。

**Lex Fridman** `[01:21:11]`: They manufacture stuff. So long-term, they&#8217;re going to be manufacturing chips there?

> **译**：Lex Fridman：他们具备制造能力。那么从长远来看，他们会在那里制造芯片吗？

**Dylan Patel** `[01:21:18]`: Chips are a little bit more specialized. I&#8217;m specifically referring to the data centers. Fabs take huge amounts of power, don&#8217;t get me wrong. That&#8217;s not necessarily the gating factor there. The gating factor on how fast people can build the largest clusters today in the US is power. Now, it could be power generation, power transmission, substations, and all these sorts of transformers and all these things building the data center. These are all constraints on the US industry&#8217;s ability to build larger and larger training systems, as well as deploying more and more inference compute.

> **译**：Dylan Patel：芯片要稍微专业化一些。我刚才特指的是数据中心。芯片制造厂（Fab）确实需要海量的电力，这一点毋庸置疑，但这未必是那里的核心制约因素。目前美国各大企业建设最大集群的速度瓶颈在于电力。具体而言，可能是发电设备、输电线路、变电站，以及所有这些变压器和建设数据中心所需的各种配套设施。这些统统都是制约美国工业构建更大规模训练系统、以及部署更多推理算力的枷锁。

**Nathan Lambert** `[01:21:52]`: I think we need to make a point clear on why the time is now for people that don&#8217;t think about this, because essentially, with export controls, you&#8217;re making it so China cannot make or get cutting edge chips. And the idea is that if you time this wrong, China is pouring a ton of money into their chip production, and if you time it wrong, they are going to have more capacity for production, more capacity for energy, and figure out how to make the chips and have more capacity than the rest of the world to make the chips. Because everybody can buy&#8230; They&#8217;re going to sell their Chinese chips to everybody, they might subsidize them. And therefore, if AI takes a long time to become differentiated, we&#8217;ve kneecapped the financial performance of American companies. NVIDIA can sell less, TSMC cannot sell to China. So therefore, we have less demand to therefore&#8230; To keep driving the production cycle. So that&#8217;s the assumption behind the timing being [inaudible 01:22:43].

> **译**：Nathan Lambert：我认为我们需要向那些对此没有概念的人明确一点，即为什么现在正是关键时刻。因为从本质上讲，通过出口管制，你使得中国无法制造或获取尖端芯片。而其背后的逻辑是：如果你把时间点掐算错了，中国正在为其芯片生产倾注巨额资金，一旦时机不对，他们就会拥有更强的生产产能、更充沛的能源供给，并且最终攻克芯片制造工艺，从而拥有比世界其他地方更庞大的芯片制造产能。因为所有人都可以购买……他们会把国产芯片卖给所有人，甚至可能会进行补贴。因此，如果人工智能需要很长时间才能展现出差异化优势，我们反而先自废武功，削弱了美国企业的财务表现。NVIDIA（英伟达）能卖出的芯片变少了，TSMC（台积电）也无法向中国出售产品。因此，我们的市场需求随之减少，进而无法继续推动生产周期的运转。这就是（当前时机抉择）背后的假设……

**Dylan Patel** `[01:22:43]`: Less than 10 years or 5 years to above. China will win because of these restrictions long-term, unless AI does something in the short-term, which I believe AI will make massive changes to society in the medium, short-term. And so that&#8217;s the big unlocker there. And even today, if Xi Jinping decided to get &#8220;scale-pilled&#8221;, IE, decide that scaling laws are what matters, just like the US executives like Satya Nadella and Mark Zuckerberg and Sundar and all these US executives of the biggest, most powerful tech companies have decided they&#8217;re scale-pilled and they&#8217;re building multi-gigawatt data centers, whether it&#8217;s in Texas or Louisiana or Wisconsin, wherever it is, they&#8217;re building these massive things that cost as much as their entire budget for spending on data centers globally in one spot. This is what they&#8217;ve committed to for next year, year after, et cetera. And so they&#8217;re so convinced that this is the way that this is what they&#8217;re doing.

> **译**：Dylan Patel：……（时间周期）从不到10年或5年再拉长。如果人工智能不能在短期内展现出成效——而我相信人工智能将在中短期内对社会带来翻天覆地的变革——那么从长远来看，由于这些限制，中国将赢得最终的胜利。这就是其中的胜负手。即便在今天，如果习近平决定接受“规模至上论”（scale-pilled），即认定规模定律（scaling laws）才是王道，就像美国的那些科技巨头高管——萨蒂亚·纳德拉、马克·扎克伯格、孙达尔以及那些最强大科技公司的美国高管们一样，他们已经坚信了规模至上论，并正在德克萨斯州、路易斯安那州、威斯康星州或任何地方建造多吉瓦级别的数据中心——他们正在建造这些耗资巨大、相当于其全球数据中心年度总预算的大型设施。这就是他们为明年、后年以及未来所做出的承诺。正因如此，他们如此坚信这条道路，并正全力以赴地将其付诸实践。

**** `[01:23:43]`: But if China decided to, they could do it faster than us, but this is where the restrictions come in. It is not clear that China as a whole has decided from the highest levels that this is a priority. The US sort of has. You see Trump talking about DeepSeek and Stargate within the same week. And the Biden admin as well had a lot of discussions about AI and such. It&#8217;s clear that they think about it. Only just last week did DeepSeek meet the second in command of China. They have not even met the top, they haven&#8217;t met Xi, Xi hasn&#8217;t set down, and they only just released a subsidy of a trillion RMB, roughly $160 billion, which is closer to the spending of Microsoft and Meta and Google combined for this year. So they&#8217;re realizing it just now. But that&#8217;s where these export restrictions come in and say, &#8220;Hey, you can&#8217;t ship the most powerful US chips to China. You can ship a cut-down version. You can&#8217;t ship the most powerful chips to all these countries who we know are just going to rent it to China. You have to limit the numbers.&#8221;

**Nathan Lambert** `[01:24:48]`: And the tools.

> **译**：Nathan Lambert：还有那些工具。

**Dylan Patel** `[01:24:50]`: And same with manufacturing [inaudible 01:24:52] tools, all these different aspects, but it all stems from AI and then what downstream can slow them down in AI. And so the entire semiconductor restrictions, you read them, they&#8217;re very clear, it&#8217;s about AI and military civil fusion of technology. It&#8217;s very clear. And then from there it goes, oh, well, we&#8217;re banning them from buying lithography tools and etch tools and deposition tools. And oh, this random subsystem from a random company that&#8217;s tiny. Why are we banning this? Because all of it, the US government has decided is critical to AI systems.

> **译**：制造工具也是如此，各个方面都是如此，但这一切都源于 AI，以及下游有哪些因素会拖慢他们在 AI 领域的步伐。因此，如果你去阅读整个半导体限制措施，会发现它们非常清晰，核心就是围绕 AI 以及技术的军民融合。非常明确。然后顺着这个逻辑，就成了：哦，我们禁止他们购买光刻机、刻蚀机和沉积设备；哦，还有一家小公司出品的某个名不见经传的随机子系统，为什么我们要禁止这个？因为美国政府已经裁定，所有这些对于 AI 系统来说都是至关重要的。

**Nathan Lambert** `[01:25:23]`: I think the fulcrum point is the transition from seven nanometer to five nanometer chips where I think it was Huawei that had the seven nanometer chip a few years ago, which caused another political brouhaha, almost like this moment. And then it&#8217;s the ASML deep UV. What is that&#8230; Extreme ultraviolet lithography.

> **译**：我认为关键的转折点是从 7 纳米到 5 纳米芯片的过渡，几年前华为就推出了 7 纳米芯片，这引发了又一场政治风波，几乎就像现在的时刻一样。然后就是 ASML 的深紫外光刻机……不对，那是……极紫外光刻机。

**Dylan Patel** `[01:25:43]`: Just set context on the chips. What Nathan&#8217;s referring to is in 2020, Huawei released their Ascend 910 chip, which was an AI chip, first one on seven nanometer before Google did, before NVIDIA did. And they submitted it to the MLPerf benchmark, which is sort of a industry standard for machine learning performance benchmark, and it did quite well, and it was the best chip at the submission. This was a huge deal. The Trump admin, of course, banned, it was 2019, banned the Huawei from getting seven nanometer chips from TSMC. And so then they had to switch to using internal, domestically produced chips, which was a multi-year setback.

> **译**：先交代一下芯片的背景。南森提到的是，在 2020 年，华为发布了他们的昇腾 910 芯片，这是一款 AI 芯片，也是在谷歌和英伟达之前推出的第一款 7 纳米 AI 芯片。他们将其提交给了 MLPerf 基准测试——这是机器学习性能基准的一种行业标准——其表现相当不错，是当时提交评测中最好的芯片。这可是一件了不得的大事。当然，特朗普政府在 2019 年就禁止华为从台积电获得 7 纳米芯片。因此，他们不得不转向使用内部自主生产的芯片，这导致了长达数年的挫折。

**Nathan Lambert** `[01:26:20]`: Many companies have done seven nanometer chips. And the question is we don&#8217;t know how much Huawei was subsidizing production of that chip. Intel has made seven nanometer chips that are not profitable and things like this. So this is how it all feeds back into the economic engine of export controls.

> **译**：许多公司都做过 7 纳米芯片。问题在于，我们不知道华为在多大程度上补贴了该芯片的生产。英特尔也制造过不赚钱的 7 纳米芯片，诸如此类。所以，这就是这一切如何反馈到出口管制的经济机器中去的。

## Cold war with China

**Lex Fridman** `[01:26:36]`: Well, so you&#8217;re saying that for now, Xi Jinping has not felt the AGI, but it feels like the DeepSeek moment, there might be meetings going on now where he&#8217;s going to start wearing the same t-shirt and things are going to escalate.

> **译**：那么，你是说目前习近平还没感受到 AGI 的压力，但感觉在经历了 DeepSeek 时刻之后，现在可能正在召开一些会议，他可能会开始穿上同款 T 恤，局势也要升级了。

**Dylan Patel** `[01:26:52]`: I mean, he may have woken up last week. Liang Feng met the second command guy, and they had a meeting, and then the next day, they announced the AI subsidies, which are a trillion RMB.

> **译**：我的意思是，他上周可能就已经惊醒了。梁丰（注：应为冯柳或相关人物/翻译误差，保持人名音译即可）会见了二把手，他们举行了会谈，紧接着第二天，他们就宣布了总额达一万亿元人民币的 AI 补贴。

**Lex Fridman** `[01:27:05]`: So it&#8217;s possible that this DeepSeek moment is truly the beginning of a cold war.

> **译**：所以，这个 DeepSeek 时刻很有可能真的是一场冷战的开始。

**Nathan Lambert** `[01:27:10]`: That&#8217;s what a lot of people are worried about. People in AI have been worried that this is going towards a cold war or already is.

> **译**：这正是许多人所担心的。AI 界的人士一直担心局势正朝着冷战发展，或者说已经身处冷战之中。

**Lex Fridman** `[01:27:16]`: But it&#8217;s not DeepSeek&#8217;s fault, but there&#8217;s something, a bunch of factors came together where-

> **译**：但这并不是 DeepSeek 的错，只是某种……一堆因素汇聚在了一起，导致了——

**Nathan Lambert** `[01:27:16]`: It&#8217;s how history works.

> **译**：历史就是这样运作的。

**Lex Fridman** `[01:27:21]`: &#8230; it&#8217;s like this explosion. I mean, it all has to do with NVIDIA&#8217;s not going down properly, but it&#8217;s just some [inaudible 01:27:28] mass hysteria that happened that eventually led to Xi Jinping having meetings and waking up to this idea.

> **译**：……就像是一场大爆发。我的意思是，这一切都与英伟达股价没有正常下跌有关，但这只是一些集体歇斯底里，最终导致习近平召开会议并意识到了这一点。

**Dylan Patel** `[01:27:34]`: And the US government realized in October 7th, 2022, before ChatGPT released, that restriction on October 7th, which dropped and shocked everyone, and it was very clearly aimed at AI. Everyone was like, &#8220;What the heck are you doing?&#8221;

> **译**：而且美国政府在 2022 年 10 月 7 日（在 ChatGPT 发布之前）就意识到了这一点。那项在 10 月 7 日出台的限制措施震惊了所有人，它非常明确地针对 AI。当时每个人都在想：“你们到底在搞什么鬼？”

**Nathan Lambert** `[01:27:48]`: Stable Diffusion was out then, but not ChatGPT.

> **译**：当时 Stable Diffusion 已经发布了，但 ChatGPT 还没有。

**Dylan Patel** `[01:27:48]`: Yeah, but not ChatGPT.

> **译**：是的，但 ChatGPT 还没出。

**Nathan Lambert** `[01:27:51]`: So it was starting to be rumblings-

> **译**：所以当时已经开始出现一些苗头——

**Dylan Patel** `[01:27:53]`: Of what GenAI can do to society, but it was very clear, I think, to at least National Security Council and those sort of folks, that this was where the world is headed, this cold war that&#8217;s happening.

> **译**：关于生成式 AI 能对社会产生什么影响，但至少对于国家安全委员会之类的人来说，他们非常清楚这就是世界前进的方向，也就是正在发生的这场冷战。

**Lex Fridman** `[01:28:04]`: So is there any concerns that the export controls push China to take military action on Taiwan?

> **译**：那么，是否有人担心出口管制会促使中国对台湾采取军事行动？

**Dylan Patel** `[01:28:15]`: This is the big risk. The further you push China away from having access to cutting edge American and global technologies, the more likely they are to say, &#8220;Well, because I can&#8217;t access it, I might as well&#8230; No one should access it.&#8221; And there&#8217;s a few interesting aspects of that. China has a urban-rural divide like no other. They have a male-female birth ratio like no other to the point where if you look in most of China, it&#8217;s like the ratio is not that bad. But when you look at single dudes in rural China, it&#8217;s like a 30:1 ratio. And those are disenfranchised dudes. &#8220;The US has an incel problem.&#8221; China does too, it&#8217;s just they&#8217;re placated in some way or crushed down. What do you do with these people? And at the same time, you&#8217;re not allowed to access the most important technology, at least the US thinks so. China&#8217;s maybe starting to think this is the most important technology by starting to dump subsidies in it.

> **译**：这就是最大的风险。你越是将中国排挤在外，使其无法接触到美国和全球的尖端技术，他们就越有可能说：“好吧，既然我无法接触到，那干脆……谁也别想接触到。” 这里面有几个有趣的方面。中国的城乡差距无出其右。他们的男女出生比例也极其特殊，以至于如果你看中国的大多数地区，比例似乎没那么糟糕；但如果你看中国农村地区的单身男性，比例高达 30:1。而这些都是被边缘化的群体。“美国有宅男/单身汉问题，”中国也有，只是他们以某种方式被安抚了或者被压制了。你该如何处理这些人？与此同时，你又不被允许接触最核心的技术——至少美国是这么认为的。而中国现在也开始通过大量倾注补贴，逐渐认识到这才是最关键的技术。

**** `[01:29:07]`: They thought EVs and renewables were the most important technology. They dominate that now. Now, they started thinking about semiconductors in the late 2010s and early 2020s and now they&#8217;ve been dumping money and they&#8217;re catching up rapidly and they&#8217;re going to do the same with AI because they&#8217;re very talented. So the question is, when does this hit a breaking point? And if China sees this as, &#8220;Hey, they can continue&#8230;&#8221; If not having access and starting a true hot war, taking over Taiwan or trying to subvert its democracy in some way or blockading it hurts the rest of the world far more than it hurts them, this is something they could potentially do. And so is this pushing them towards that? Potentially. I&#8217;m not quite a geopolitical person, but it&#8217;s obvious that the world regime of peace and trade is super awesome for economics, but at some point, it could break.

**Nathan Lambert** `[01:30:07]`: I think we should comment the why Chinese economy would be hurt by that is that they&#8217;re export heavy, I think. United States buys so much. If that goes away, that&#8217;s how their economy [inaudible 01:30:17].

> **译**：我觉得我们应该解释一下为什么中国经济会因此受到打击，因为他们的经济极度依赖出口，美国买入了大量的商品。如果这部分消失了，那么他们的经济就会……

**Dylan Patel** `[01:30:16]`: Well, also, they just would not be able to import raw materials from all over the world. The US would just shut down the Strait of Malacca. And at the same time, the US entire&#8230; You could argue almost all the GDP growth in America since the &#8217;70s has been either population growth or tech, because your life today is not that much better than someone from the &#8217;80s outside of tech. Cars, they all have semiconductors in them everywhere. Fridges, semiconductors everywhere. There&#8217;s these funny stories about how Russians were taking apart laundry machines because they had certain Texas Instrument chips that they could then repurpose and put into their anti-missile missile things, like their S-400 or whatever. You would know more about this, but there&#8217;s all sorts of&#8230; Everything about semiconductors is so integral to every part of our lives.

> **译**：还有，他们将无法从世界各地进口原材料。美国会直接封锁马六甲海峡。与此同时，美国的整个……你可以认为，自 20 世纪 70 年代以来，美国几乎所有的 GDP 增长要么来自人口增长，要么来自科技，因为除了科技之外，你今天的生活并没有比 80 年代的人好多少。汽车里到处都是半导体，冰箱里到处都是半导体。有些有趣的故事说，俄罗斯人拆解洗衣机，因为里面有特定德州仪器的芯片，他们可以将其重新改装并塞进反导导弹里，比如 S-400 之类的。你对这个可能更了解，但总之各种……半导体的一切都与我们生活的方方面面密不可分。

## TSMC and Taiwan

**Lex Fridman** `[01:31:06]`: So can you explain the role of TSMC in the story of semiconductors and maybe also how the United States can break the reliance on TSMC?

> **译**：那么你能解释一下台积电在半导体故事中的角色，以及美国又该如何打破对台积电的依赖吗？

**Dylan Patel** `[01:31:17]`: I don&#8217;t think it&#8217;s necessarily breaking the reliance. I think it&#8217;s getting TSMC to build in the US. So taking a step back, TSMC produces most of the world&#8217;s chips, especially on the foundry side. There&#8217;s a lot of companies that build their own chips. Samsung, Intel, STMicro, Texas Instruments, Analog Devices, all these kinds of companies build their own chips, and XP, but more and more of these companies are outsourcing to TSMC and have been for multiple decades.

> **译**：我认为这不一定是打破依赖，我认为这是让台积电在美国建厂。退一步讲，台积电生产了世界上绝大多数的芯片，尤其是在代工领域。有很多公司自己制造芯片，比如三星、英特尔、意法半导体、德州仪器、亚德诺半导体（ADI）、NXP 等等，但越来越多的这类公司正在将业务外包给台积电，这种情况已经持续了几十年。

**Lex Fridman** `[01:31:49]`: Can you explain the supply chain there and where most of TSMC is in terms of manufacturing?

> **译**：你能解释一下那里的供应链，以及台积电的大部分制造产能主要集中在什么地方吗？

**Dylan Patel** `[01:31:55]`: Sure. So historically, supply chain was companies would build their own chips. It would be a company started, they&#8217;d build their own chips, and then they&#8217;d design the chip and build the chip and sell it. Over time, this became really difficult because the cost of building a fab continues to compound every single generation. Of course, figuring out the technology for it is incredibly difficult regardless, but just the dollars and cents that are required, ignoring, saying, &#8220;Hey, yes, I have all the technical capability.&#8221; Which it&#8217;s really hard to get that by the way. Intel&#8217;s failing, Samsung&#8217;s failing, et cetera. But if you look at just the dollars to spend to build that next-generation fab, it keeps growing. Sort of Moore&#8217;s law is having the cost of chips every two years. There&#8217;s a separate law that&#8217;s sort of doubling the cost of fabs every handful of years.

> **译**：Dylan Patel：当然。从历史上看，供应链的模式是公司会自己制造芯片。一家公司成立后，他们会自己设计芯片、制造芯片并将其销售。随着时间的推移，这变得越来越困难，因为每一代晶圆厂（fab）的建造成本都在持续叠加。当然，无论如何要弄清楚相关的技术就极其困难，但仅仅是所需的资金，抛开那些说“嘿，是的，我拥有所有的技术能力”的人不谈——顺便说一句，要做到这一点真的很难。英特尔在失败，三星在失败，等等。但如果你只看建造下一代晶圆厂所需的资金，它一直在增长。摩尔定律某种程度上说是让芯片成本每两年减半，而另一条规律则是让晶圆厂的成本每隔几年就翻一番。

**** `[01:32:38]`: And so you look at a leading-edge fab that is going to be profitable today, that&#8217;s building three nanometer chips or two nanometer chips in the future, that&#8217;s going to cost north of 30, $40 billion. And that&#8217;s just for a token amount. That&#8217;s like the base building blocking. You probably need to build multiple. And so when you look at the industry over the last, if I go back 20, 30 years ago, there were 20, 30 companies that could build the most advanced chips, and then they would design them themselves and sell them. So companies like AMD would build their own chips. Intel, of course, still builds their own chips. They&#8217;re very famous for it. IBM would build their own chips. And you could just keep going down the list. All these companies built their own chips.

**** `[01:33:14]`: Slowly, they kept falling like flies, and that&#8217;s because of what TSMC did. They created the Foundry business model, which is, I&#8217;m not going to design any chips. I&#8217;m just going to contract manufacturer chips for other people. And one of their early customers is NVIDIA. NVIDIA is the only semiconductor company doing more than $1 billion of revenue that was started in the era of foundry. Every other company started before then, and at some point had fabs, which is actually incredible. Like AMD and Intel and Broadcom-

**Lex Fridman** `[01:33:48]`: [inaudible 01:33:48].

> **译**：Lex Fridman：（听不清 01:33:48）。

**Dylan Patel** `[01:33:48]`: Everyone had fabs at some point, or some companies like Broadcom. It was like a merger amalgamation of various companies that rolled up. But even today, Broadcom has fabs. They build iPhone, RF radio chips in Colorado for Apple. All these companies had fabs, and for most of the fabs, they threw them away or sold them off, or they got rolled into something else. And now, everyone relies on TSMC. Including Intel, their latest PC chip uses TSMC chips. It also uses some Intel chips, but it uses TSMC process.

> **译**：Dylan Patel：过去每个人都曾拥有过晶圆厂，或者像博通（Broadcom）这样的一些公司，它是由多家公司合并重组而成的。甚至在今天，博通也拥有晶圆厂。他们在科罗拉多州为苹果公司制造 iPhone 的 RF 射频芯片。所有这些公司都曾拥有过晶圆厂，而对于大多数晶圆厂来说，他们要么将其抛弃或出售，要么被并入了其他实体。现在，所有人都依赖台积电（TSMC）。包括英特尔在内，他们最新的 PC 芯片使用的就是台积电的工艺，虽然也用到了一些英特尔自己的芯片，但核心还是台积电的工艺。

**Lex Fridman** `[01:34:19]`: Can you explain why the foundry model is so successful for these companies? Why are they going with-

> **译**：Lex Fridman：你能解释一下为什么代工模式（foundry model）对这些公司如此成功吗？为什么他们要选择——

**Nathan Lambert** `[01:34:24]`: Economies of scale.

> **译**：Nathan Lambert：规模经济。

**Lex Fridman** `[01:34:26]`: Scale?

> **译**：Lex Fridman：规模？

**Dylan Patel** `[01:34:26]`: Yeah. So I mean, like I mentioned, the cost of building a fab is so high, the R&#038;D is so difficult. And when you look at these companies that had their own vertical stack, there was an antiquated process of like, okay, I&#8217;m so hyper customized to each specific chip, but as we&#8217;ve gone through the history of the last 50 years of electronics and semiconductors, A, you need more and more specialization because Moore&#8217;s law has died, Dennard Scaling has died, IE, Chips are not getting better just for free from manufacturing. You have to make real architectural innovations.

> **译**：Dylan Patel：对。所以我的意思是，就像我提到的，建造晶圆厂的成本太高了，研发（R&D）也极其困难。当你审视那些拥有垂直整合架构的公司时，过去有一种过时的流程，就是“好吧，我针对每个特定的芯片进行高度定制”。但正如我们过去 50 年电子和半导体历史所经历的那样，第一，你需要越来越多的专业化，因为摩尔定律已经死亡，登纳德缩放比例（Dennard Scaling）也已经死亡——也就是说，芯片不可能仅靠制造工艺的进步就能免费获得性能提升，你必须做出真正的架构创新。

**** `[01:34:59]`: Google is not just running on Intel CPUs for web serving. They have a YouTube chip, they have TPUs, they have Pixel chips, they have a wide diversity of chips that generate all the economic value of Google. It&#8217;s running all the services and stuff. And this is just Google. And you could go across any company in the industry, and it&#8217;s like this. Cars contain 5,000 chips, 200 different varieties of them. All these random things. A Tesla door handle has two chips. It&#8217;s ridiculous. And it&#8217;s a cool door handle. You don&#8217;t think about it, but it has two really chip, penny chips in there. Anyways, so as you have more diversity of chips, as you have more specialization required and the cost of fabs continues to grow, you need someone who is laser focused on building the best process technology and making it as flexible as possible.

**Nathan Lambert** `[01:35:45]`: I think you could say it simply, which is the cost per fab goes up, and if you are a small player that makes a few types of chips, you&#8217;re not going to have the demand to pay back the cost of the fab. Whereas NVIDIA can have many different customers and aggregate all this demand into one place, and then they&#8217;re the only person that makes enough money building chips to build the next fab. So this is kind of why the companies slowly get killed because they have, 10 years ago, a chip that is profitable and is good enough, but the cost to build the next one goes up. They may try to do this, fail because they don&#8217;t have the money to make it work, and then they don&#8217;t have any chips, or they build it and it&#8217;s too expensive and they just sort of have not profitable chips.

> **译**：Nathan Lambert：我想你可以用简单的话来概括：晶圆厂的单厂成本在不断上升，如果你是一个只生产几种类型芯片的小玩家，你就没有足够的市场需求来收回晶圆厂的成本。而 NVIDIA 可以拥有许多不同的客户，并将所有这些需求汇聚到一个地方，这样他们就成了唯一一家通过制造芯片赚到足够资金来建造下一代晶圆厂的公司。这就是为什么这些公司会慢慢走向消亡：10 年前他们有一款盈利且足够好的芯片，但制造下一代芯片的成本却在上升。他们可能会尝试去研发，但由于没有足够的资金让其成功而失败了，结果他们要么没有芯片可用，要么造出来了却成本太高，导致芯片根本不赚钱。

**Dylan Patel** `[01:36:27]`: There&#8217;s more failure points. You could have one little process related to some sort of chemical etch or some sort of plasma etch or some little process that screws up, you didn&#8217;t engineer it right, and now the whole company falls apart, you can&#8217;t make chips. And so super, super powerful companies like Intel, they had the weathering storm to like, hey, they still exist today, even though they really screwed up their manufacturing six, seven years ago. But in the case of like AMD, they almost went bankrupt, they had to sell their fabs to Mubadala, UAE, and that became a separate company called Global Foundries, which is a foundry firm. And then AMD was able to then focus on the return back up, was like, &#8220;Hey, let&#8217;s focus on making chiplets and a bunch of different chips for different markets and focusing on specific workloads rather than all of these different things.&#8221;

> **译**：Dylan Patel：其中涉及的失败点也更多了。你可能会在某个与化学刻蚀、等离子体刻蚀相关的微小工艺上出问题，或者某个小环节搞砸了、没设计好，结果整家公司就崩溃了，造不出芯片。因此，像英特尔这样超级强大的公司，他们有能力经受住风暴——嘿，尽管他们在六七年前把制造搞得一团糟，但他们今天依然存在。然而在 AMD 的案例中，他们差点破产，不得不将自己的晶圆厂出售给阿联酋的穆巴达拉（Mubadala），后来那独立成为一家名为格芯（GlobalFoundries）的代工企业。随后，AMD 能够专注于东山再起，他们当时的想法是：“嘿，让我们专注于制造小芯片（chiplets）以及针对不同市场的各种芯片，专注于特定的工作负载，而不是把精力分散在所有这些不同的事情上。”

**** `[01:37:14]`: And so you get more diversity of chips, you have more companies than ever designing chips, but you have fewer companies than ever manufacturing them. And this is where TSMC comes in, is they&#8217;ve just been the best. They are so good at it. They&#8217;re customer focused, they make it easy for you to fabricate your chips. They take all of that complexity and kind of try and abstract a lot of it away from you. They make good money. They don&#8217;t make insane money, but they make good money and they&#8217;re able to aggregate all this demand and continue to build the next fab, the next fab, the next fab.

**Lex Fridman** `[01:37:44]`: So why is Taiwan so special for TSMC? Why is it happening there? Can it be replicated inside the United States?

> **译**：Lex Fridman：那么，为什么台湾对台积电来说如此特殊？为什么这种现象会发生在那里？它能在美国本土复制吗？

**Dylan Patel** `[01:37:51]`: Yeah, so there&#8217;s aspects of it that I would say yes, and aspects that I&#8217;d say no. TSMC is way ahead because former executive Morris Chang of Texas Instruments wasn&#8217;t promoted to CEO. And he was like, &#8220;Screw this. I&#8217;m going to go make my own chip company.&#8221; And he went to Taiwan and made TSMC. And there&#8217;s a whole lot more story there. Texas Instruments, could have have been TSMC, but Texas Semiconductor Manufacturing instead of Texas Instruments. So there is that whole story there. But the-

> **译**：Dylan Patel：对，所以有些方面我觉得可以，有些方面我觉得不行。台积电之所以遥遥领先，是因为德州仪器（Texas Instruments）的前高管张忠谋（Morris Chang）当年没有被提拔为 CEO。他当时想：“去他的，我要去开创自己的芯片公司。”于是他去了台湾并创立了台积电。这里面还有更多故事。德州仪器本来完全可以成为台积电，变成“德州半导体制造公司”（Texas Semiconductor Manufacturing）而不是德州仪器。所以这里面有这样一段历史。不过——

**Nathan Lambert** `[01:38:22]`: Sitting here in Texas.

> **译**：Nathan Lambert：（我们）正坐在德克萨斯州呢。

**Lex Fridman** `[01:38:23]`: And that sounds like a human story. He didn&#8217;t get promoted.

> **译**：Lex Fridman：这听起来像是一个充满人性色彩的故事。他没有获得晋升。

**Dylan Patel** `[01:38:26]`: Just the brilliance of Morris Chang, which I wouldn&#8217;t underplay, but there&#8217;s also a different level of how this works. So in Taiwan, the top percent of graduates of students that go to the best school, which is NTU, the top percent of those all go work to TSMC. And guess what their pay is? Their starting pay is like $80,000, $70,000, which is like that&#8217;s starting pay for a good graduate in the US, not the top. The graduates are making hundreds of thousands of dollars at the Googles and the Amazons, and now I guess the OpenAIs of the world. So there is a large dichotomy of what is the top 1% of the society doing and where are they headed because of economic reasons? Intel never paid that crazy good. And it didn&#8217;t make sense to them. That&#8217;s one aspect. Where&#8217;s the best going?

> **译**：Dylan Patel：这固然展现了张忠谋的才华横溢——我绝不会低估这一点，但这里面运作的方式也有着不同的层面。在台湾，去最好学校（也就是台大 NTU）的学生中，毕业生成绩最顶尖的百分之多少全部都会去台积电工作。你猜他们的起薪是多少？他们的起薪大约是 8 万美元、7 万美元，这在美国也就是一个普通优秀毕业生的起薪，而不是最顶尖人才的水平。美国的顶尖毕业生在谷歌、亚马逊、以及现在大概 OpenAI 这样的公司能赚到几十万美元。因此，社会中最顶尖的 1% 的人在做什么、因为经济原因他们会去向何方，这里面存在着巨大的鸿沟。英特尔从未支付过那么疯狂的高薪，这对他们来说说不通。这是其中一个方面：最优秀的人才都去哪儿了？

**** `[01:39:16]`: Second is the work ethic. We like to work. You work a lot, we work a lot, but at the end of the day, what does the time and amount of work that you&#8217;re doing and what does a fab require? Fabs are not work from home jobs. They are you go into the fab and grueling work. There&#8217;s hey, if there is any amount of vibration, an earthquake happens, vibrates the machines, they&#8217;re either broken, you&#8217;ve scrapped some of your production. And then in many cases, they&#8217;re not calibrated properly. So when there&#8217;s an earthquake, recently, there&#8217;s been a earthquake, TSMC doesn&#8217;t call their employees, they just go to the fab and they just show up. The parking lot gets slammed, and people just go into the fab and fix it. It&#8217;s like ants. It&#8217;s like a hive of ants doesn&#8217;t get told by the queen what to do. The ants just know.

**Nathan Lambert** `[01:40:08]`: It&#8217;s like one person just specializes on these one task, and it&#8217;s like you&#8217;re going to take this one tool and you&#8217;re the best person in the world, and this is what you&#8217;re going to do for your whole life is this one task in the fab.

> **译**：Nathan Lambert：这就好像一个人专门从事这一项具体的工作，仿佛有人对你说：“你将接手这个单一的工具，你是全世界最棒的人，你这一辈子在晶圆厂里要做的就是这唯一的一项任务。”

**Dylan Patel** `[01:40:17]`: Which is some special chemistry plus nanomanufacturing on one line of tools that continues to get iterated and yeah, it&#8217;s like a specific plasma etch for removing silicon dioxide. That&#8217;s all you focus on your whole career, and it&#8217;s such a specialized thing. And so it&#8217;s not like the tasks are transferable. AI today is awesome because people can pick it up like that. Semiconductor manufacturing is very antiquated and difficult. None of the materials are online for people to read easily and learn. The papers are very dense, and it takes a lot of experience to learn. And so it makes the barrier to entry much higher too. So when you talk about, hey, you have all these people that are super specialized, they will work 80 hours a week in a factory, in a fab, and if anything goes wrong, they&#8217;ll go show up in the middle of the night because some earthquake, their wife&#8217;s like, &#8220;There was an earthquake.&#8221; He&#8217;s like, &#8220;Great, I&#8217;m going to go to the fab.&#8221;

> **译**：Dylan Patel：也就是在一条持续迭代的工具线上进行一些特殊的化学处理加上纳米制造，是的，比如专门用某种等离子体刻蚀来去除二氧化硅。你整个职业生涯专注的就只有这一个东西，而且它是如此高度专业化。所以这些任务并不是可以随随便便迁移的。今天的 AI 很棒，因为人们可以像那样轻易上手；而半导体制造则极其古老且困难。没有任何相关材料是放在网上供人们轻易阅读和学习的。那些论文非常深奥晦涩，需要大量的经验才能掌握。这也使得它的准入门槛变得非常高。所以，当你谈到“嘿，你拥有所有这些超级专业化的人才”时，他们在工厂、在晶圆厂里每周工作 80 个小时，如果任何环节出问题，他们会在半夜赶回公司——因为发生了地震，他妻子对他说：“刚才地震了。”他会说：“太好了，我要去晶圆厂了。”

**Nathan Lambert** `[01:41:08]`: Time to cry.

> **译**：Nathan Lambert：是时候哭泣了。

**Dylan Patel** `[01:41:09]`: Would you, as an American, do that? It&#8217;s like these sorts of things are, I guess are the exemplifying why TSMC is so amazing. Now, can you replicate it in the US? Let&#8217;s not ignore Intel was the leader in manufacturing for over 20 years. They brought every technology to market first besides the EUV. Strained silicon, high-K metal gates, FinFET, the list goes on and on and on of technologies that Intel brought to market first made the most money from and manufactured at scale first, best, highest profit margins. We shouldn&#8217;t ignore that Intel can&#8217;t do this. It&#8217;s that the culture has broken.

> **译**：Dylan Patel：你会作为一个美国人去做那种事吗？感觉这类事情正体现了台积电为什么如此了不起。现在，你能在美国复制它吗？我们不要忽视英特尔曾连续 20 多年领跑制造业。除了极紫外光刻（EUV）外，他们把每项技术都率先推向了市场。应变硅、高 K 金属栅极、FinFET，英特尔率先推向市场、斩获最高利润并率先实现大规模量产、做到最好且利润率最高的技术数不胜数。我们不应该忽视英特尔无法做到这一点，而是因为它的企业文化已经崩塌了。

**** `[01:41:48]`: You&#8217;ve invested in the wrong things. They said no to the iPhone. They had all these different things regarding mismanagement of the fabs and mismanagement of designs, this lockup. And at the same time, all these brilliant people, these 50,000 PhDs or masters that have been working on specific chemical or physical processes or nanomanufacturing processes for decades, in Oregon, they&#8217;re still there, they&#8217;re still producing amazing work. It&#8217;s just getting it to the last mile of production at high yield where you can manufacture dozens and hundreds of different kinds of chips, and good customer experience has broken.

**** `[01:42:24]`: It&#8217;s that customer experience. Part of it is people will say, Intel was too pompous in the 2000s, 2010s. They just thought they were better than everyone. The tool guys were like, &#8220;Oh, I don&#8217;t think that this is mature enough.&#8221; And they&#8217;re like, &#8220;Ah, you just don&#8217;t know. We know.&#8221; This sort of stuff would happen. And so can the US bring leading-edge semiconductor manufacturing to the US? [inaudible 01:42:44] yes. And we are. It&#8217;s happening.

**Nathan Lambert** `[01:42:47]`: Arizona is getting better and better as time goes on.

> **译**：Nathan Lambert：随着时间推移，亚利桑那州的工厂也越办越好了。

**Dylan Patel** `[01:42:50]`: TSMC has built roughly 20% of their capacity for five nanometer in the US. Now, this is nowhere near enough. 20% of capacity in the US is like nothing. And furthermore, this is still dependent on Taiwan existing. There&#8217;s sort of important way to separate it out. There&#8217;s R&#038;D and there&#8217;s high volume manufacturing. Effectively, there are three places in the world that are doing leading-edge R&#038;D. There&#8217;s Hsinchu, Taiwan, there&#8217;s Hillsboro, Oregon, and there is Pyongyang, South Korea.

> **译**：Dylan Patel：台积电大约 20% 的 5 纳米产能已经建在了美国。然而，这远远不够。在美国拥有 20% 的产能根本算不上什么。不仅如此，这依然依赖于台湾地区的存续。区分研发与大规模制造非常重要。实际上，全球从事尖端研发的地方主要有三个：中国台湾新竹、美国俄勒冈州希尔斯伯、韩国平泽。

**** `[01:43:24]`: These three places are doing the leading-edge R&#038;D for the rest of the world&#8217;s leading-edge semiconductors. Now, manufacturing can be distributed more globally. And this is sort of where this dichotomy exists of who&#8217;s actually modifying the process, who&#8217;s actually developing the next generation one, who&#8217;s improving them is Hsinchu, is Hillsboro, is Pyongyang. It is not the rest of these fabs like Arizona. Arizona is a paperweight. If Hsinchu disappeared off the face of the planet, within a year, couple years, Arizona would stop producing too. It&#8217;s actually pretty critical. One of the things I like to say is if I had a few missiles, I know exactly where I could cause the most economic damage. It&#8217;s not targeting the White House.

**Lex Fridman** `[01:44:09]`: It&#8217;s the R&#038;D centers.

> **译**：Lex Fridman：也就是那些研发中心。

**Dylan Patel** `[01:44:10]`: It&#8217;s the R&#038;D centers for TSMC, Intel, Samsung. And then some of the memory guys, Micron and Hynix.

> **译**：Dylan Patel：没错，也就是台积电、英特尔、三星的研发中心，以及美光和海力士等一些存储芯片厂商。

**Lex Fridman** `[01:44:15]`: Because they define the future evolution of these semiconductors, and everything&#8217;s moving so rapidly that it really is fundamentally about R&#038;D. And it is all about TSMC. Huh.

> **译**：Lex Fridman：因为它们定义了这些半导体的未来演进，而且一切发展得如此迅速，以至于归根结底就是关于研发。这全都是围绕着台积电。哈。

**Dylan Patel** `[01:44:27]`: And so TSMC, you cannot purchase a vehicle without TSMC chips. You cannot purchase a fridge without TSMC chips. I think one of the few things you can purchase ironically, is a Texas Instruments graphing calculator because they actually manufacture in Texas. But outside of that, a laptop, a phone.

> **译**：Dylan Patel：所以如果没有台积电，你就买不到汽车。没有台积电，你也买不到冰箱。我想讽刺的是，你能买到的少数几样东西之一大概是德州仪器的图形计算器，因为它们确实是在德克萨斯州生产的。除此之外，无论是笔记本电脑还是手机……

**Lex Fridman** `[01:44:47]`: It&#8217;s depressing.

> **译**：Lex Fridman：这真令人沮丧。

**Dylan Patel** `[01:44:48]`: Servers, GPUs, none of this stuff can exist. And this is without TSMC. And in many cases, it&#8217;s not even the leading-edge sexy five nanometer chip, three nanometer chip, two nanometer chip. Oftentimes, it&#8217;s just some stupid power IC that&#8217;s converting from some voltage to another, and it&#8217;s&#8230;

> **译**：Dylan Patel：服务器、GPU，所有这些东西都无法存在。而这还是在没有台积电的情况下。并且在许多情况下，甚至都不是那些处在尖端、最吸引人的 5 纳米、3 纳米、2 纳米芯片。通常，它只是一些把某种电压转换为另一种电压的蠢笨电源芯片，而且它是……

**Dylan Patel** `[01:45:00]`: &#8230; I see that&#8217;s converting from some voltage to another, and it&#8217;s made at TSMC. It&#8217;s like-

> **译**：Dylan Patel：……我看到那是把某种电压转换为另一种电压的芯片，并且是由台积电制造的。这简直就像——

**Nathan Lambert** `[01:45:05]`: This is what China is investing in as well. It&#8217;s like, they can build out this long-tail fab where the techniques are much more known, you don&#8217;t have to figure out these problems with EUV. They&#8217;re investing in this and then they have large supply for things like the car door handles and the random stuff. And that trickles down into this whole economic discussion as well, which is they have far more than we do. And having supply for things like this is crucial to normal life.

> **译**：Nathan Lambert：这也是中国正在投资的领域。就好比说，他们可以搭建这种长尾晶圆厂，这些技术更加成熟，你不必去攻克 EUV 的那些难题。他们正在对此进行投资，然后他们拥有了大量诸如汽车车门把手以及各种乱七八糟东西的供应。这也延伸到了整个经济论题中，那就是他们的供应远超我们。而拥有这类东西的供应链对于正常生活至关重要。

**Lex Fridman** `[01:45:29]`: So they&#8217;re starting to invest in high-volume manufacturer, but they&#8217;re not doing R&#038;D as much?

> **译**：Lex Fridman：所以他们开始投资大规模制造，但他们的研发投入没那么多吗？

**Nathan Lambert** `[01:45:29]`: They are.

> **译**：Nathan Lambert：他们也在做研发。

**Dylan Patel** `[01:45:36]`: They do R&#038;D on their own, they&#8217;re just way behind. I would say, in 2015 China had a five-year plan where they defined by 2025 and 2020 certain goals, including 80% domestic production of semiconductors. They&#8217;re not going to hit that, to be clear. But they are in certain areas really, really close. BYD is probably going to be the first company in the world to not have to use TSMC for making &#8230; because they have their own fabs for making chips.

> **译**：Dylan Patel：他们有自己的研发，只是落后得比较多。我想说，在 2015 年，中国曾制定过一个五年规划，其中设定了到 2025 年和 2020 年的某些目标，包括半导体实现 80% 的国产化。坦白讲，他们是无法达成这一目标的。但在某些领域，他们真的非常接近了。比亚迪很可能是全球第一家在制造芯片时不必依赖台积电的公司，因为他们有自己的晶圆厂。

**** `[01:46:04]`: Now they still have to buy some chips from foreign, for example, around like self-driving ADAS capabilities because those are really high-end, but at least &#8230; A internal combustion engine has 40 chips in an EV, just for controlling flow rates and all these things, and EVs are even more complicated. So all these different power ICs and battery management controllers and all these things, they&#8217;re insourcing.

**** `[01:46:26]`: And this is something that China has been doing since 2015. Now, as far as the trailing edge, they&#8217;re getting so much capacity there. As far as the leading edge, i.e. this five nanometer and so on and so forth, where GPUs, they are still behind. The US restrictions are trying to stop them in the latter, but all that&#8217;s happened is yes, they&#8217;ve slowed down their five nanometer, three nanometer, et cetera, but they&#8217;ve accelerated their, hey, 45 nanometer, 90 nanometer power IC or analog IC or random chip in my keyboard, that kind of stuff.

**** `[01:46:59]`: So there is an angle of, the US&#8217; actions, from the angle of the expert controls, have been so inflammatory at slowing down China&#8217;s progress on the leading edge that they&#8217;ve turned around and have accelerated their progress elsewhere because they know that this is so important. If the US is going to lock them out here, &#8220;what if they lock us out here as well in the trailing edge?&#8221;

**** `[01:47:20]`: And so going back, can the US build it here? Yes, but it&#8217;s going to take a ton of money. I truly think to revolutionize and completely in-source semiconductors would take a decade and a trillion dollars.

**Lex Fridman** `[01:47:33]`: Is some of it also culture, like you said, extreme competence, extreme work ethic in Taiwan?

> **译**：Lex Fridman：其中一部分原因也是文化吗？就像你说的，台湾地区那种极端的胜任力与极端的职业道德？

**Nathan Lambert** `[01:47:39]`: I think if you have the demand and the money is on the line, the American companies figure it out. It&#8217;s going to take handholding with the government, but I think that the culture helps TSMC break through and it&#8217;s easier for them. You [inaudible 01:47:50].

> **译**：Nathan Lambert：我认为，只要有需求而且利益攸关，美国公司就能搞定。这需要政府的扶持，但我认为这种文化确实帮助台积电实现了突破，对他们来说更容易一些。你（听不清 01:47:50）。

**Dylan Patel** `[01:47:50]`: TSMC has some like 90,000 employees. It&#8217;s not actually that insane amount. The Arizona fab has 3,000 from Taiwan. And these people, their wives were like, &#8220;Yeah, we&#8217;re not going to have kids unless you sign up for the Arizona Fab. We go to Arizona and we have our kids there.&#8221; There&#8217;s also a Japan fab where the same thing happened. And so these wives drove these dudes to go to Japan or America to have the kids there.

> **译**：Dylan Patel：台积电大约有 9 万名员工。其实这个数字并没有那么疯狂。亚利桑那州的晶圆厂有 3000 人来自台湾地区。这些人当中，有些人的妻子说：“行啊，除非你报名去亚利桑那州的晶圆厂，否则我们就不生孩子。我们去亚利桑那州，并在那儿生孩子。”日本的晶圆厂也发生了同样的情况。因此，是这些妻子们促使这些大老爷们前往日本或美国并在那里生孩子的。

**** `[01:48:13]`: And it&#8217;s an element of culture, yeah, sure. Taiwan works that hard. But also, like the US has done it in the past, they could do it now. We can just import, I say import, the best people in the world if we want to.

**Lex Fridman** `[01:48:25]`: That&#8217;s where the immigration conversation is a tricky one and there&#8217;s been a lot of debate over that. But yeah, it seems absurdly controversial to import the best people in the world. I don&#8217;t understand why it&#8217;s controversial. That&#8217;s one of the ways of winning.

> **译**：Lex Fridman：这正是移民话题比较棘手的地方，并且围绕这一点一直存在很多争论。不过话说回来，把世界上最优秀的人才引进进来，似乎是一件荒谬地充满争议的事。我不明白这有什么好争议的。这也是取胜的方法之一。

**Nathan Lambert** `[01:48:38]`: I&#8217;m sure we agree with you.

> **译**：Nathan Lambert：我敢肯定我们都同意你的看法。

**Dylan Patel** `[01:48:39]`: And even if you can&#8217;t import those people, I still think you could do a lot to manufacture most of it in the US, if the money&#8217;s there.

> **译**：Dylan Patel：即便你无法引进这些人才，我仍然认为只要资金到位，你完全可以做很多工作，把大部分生产留在美国本土。

**Nathan Lambert** `[01:48:45]`: It&#8217;s just way more expensive. It&#8217;s not profitable for a long time.

> **译**：Nathan Lambert：只是成本高昂得多。在很长一段时间里它都是不盈利的。

**Dylan Patel** `[01:48:50]`: And that&#8217;s the context of the Chips Act is only $50 billion, relative to some of the renewable initiatives that were passed in the Inflation Reduction Act and the Infrastructure Act, which total in the hundreds of billions of dollars. And so the amount of money that the US is spending on the semiconductor industry is nothing, whereas all these other countries have structural advantages in terms of work ethic and amount of work and things like that, but also a number of STEM graduates, the percentile of their best going to that.

> **译**：Dylan Patel：这就是背景，《芯片法案》只有 500 亿美元，相比之下，《削减通胀法案》和《基础设施法案》通过的一些清洁能源倡议，总额高达数千亿美元。因此，美国在半导体行业上花费的资金可以说是微不足道，而所有这些其他国家在职业道德、工作强度等方面都拥有结构性优势，而且他们的 STEM 毕业生数量以及其中最优秀人才的占比也占据优势。

**** `[01:49:20]`: But they also have differences in terms of, hey, there&#8217;s just tax benefits in the law and have been in the law for 20 years. And then some countries have massive subsidies. China has something like $200 billion of semiconductor subsidies a year. We&#8217;re talking about $50 billion in the US over like six. So the girth or difference in the subsidy amounts is also huge.

**** `[01:49:44]`: And so I think Trump has been talking about tariffing Taiwan recently. That&#8217;s one of these things that&#8217;s like, &#8220;Oh, okay, well, maybe he doesn&#8217;t want to subsidize the US semiconductor industry.&#8221; Obviously tariffing Taiwan is going to cost a lot of things to get much more expensive, but does it change the equation for TSMC building more fabs in the US? That&#8217;s what he&#8217;s positing.

**Lex Fridman** `[01:50:07]`: So we laid out the importance &#8230; By the way, it&#8217;s incredible how much you know about so much.

> **译**：Lex Fridman：所以我们阐述了重要性……顺便说一句，你对这么多领域的了解如此渊博，真是令人难以置信。

**Nathan Lambert** `[01:50:13]`: We told you Dylan knows all this stuff.

> **译**：Nathan Lambert：我们早就跟你说过 Dylan 无所不知了。

**Lex Fridman** `[01:50:15]`: Yeah. Okay. You laid out why TSMC is really important. If we look out into the future 10, 20 years out, US-China relationship, it seems like it can go to a dark place of Cold War, escalated Cold War, even hot war, or to a good place of anything from frenemies, to cooperation, to working together.

> **译**：Lex Fridman：没错。好吧。你已经阐述了为什么台积电如此重要。如果我们展望未来 10 年、20 年后的中美关系，它似乎可能会走向冷战甚至升级为冷战、乃至热战的黑暗结局，也可能会走向从互为竞争的伙伴、到合作、再到协同共事的良好结局。

**** `[01:50:44]`: So in this game theory, complicated game, what are the different trajectories? What should US be doing? What do you see as the different possible trajectories of US-China relations as both leaders start to feel the AGI more and more and see the importance of chips and the importance of AI.

**Nathan Lambert** `[01:51:04]`: I mean, ultimately the export controls are pointing towards a separate future economy. I think the US has made it clear to Chinese leaders that we intend to control this technology at whatever cost to global economic integration. And it&#8217;s hard to unwind that. The card has been played.

> **译**：Nathan Lambert：我的意思是，归根结底出口管制正指向一个分裂的未来经济体。我认为美国已经向中国领导人表明，我们决心控制这项技术，无论付出多么惨重的全球经济一体化代价。而这一点很难逆转。这张牌已经打出去了。

**Dylan Patel** `[01:51:27]`: To the same extent they&#8217;ve also limited US companies from entering China. So it&#8217;s been a long time coming. At some point there was a convergence, but over at least the last decade it&#8217;s been branching further and further out. US companies can&#8217;t enter China. Chinese companies can&#8217;t enter the US. The US is saying, &#8220;Hey, China, you can&#8217;t get access to our technologies in certain areas.&#8221; And China&#8217;s rebuttaling with the same thing around &#8230; they&#8217;ve done some sort of specific materials in gallium and things like that that they&#8217;ve tried to limit the US on. There&#8217;s a US drone company that&#8217;s not allowed to buy batteries and they have military customers. And this drone company just tells the military customers, &#8220;Hey, just get it from Amazon because I can&#8217;t actually physically get them.&#8221;

> **译**：Dylan Patel：在同样的程度上，他们也限制了美国公司进入中国。所以这已经是酝酿很久的事情了。在某个阶段，双方曾有过融合，但在过去至少十年里，这种分化越来越远。美国公司不能进入中国，中国公司不能进入美国。美国在说：“嘿，中国，在某些领域你们不能获取我们的技术。”而中国则以同样的方式进行回击……他们对镓等一些特定材料实施了限制，试图以此来制约美国。有一家美国无人机公司不允许购买电池，而他们拥有军方客户。这家无人机公司只能对军方客户说：“嘿，你们直接从亚马逊买吧，因为我实际上根本无法实体买到它们。”

**** `[01:52:10]`: There&#8217;s all these things that are happening that point to further and further divergence. I have zero idea, and I would love if we could all hold hands and sing Kumbaya, but I have zero idea how that could possibly happen.

**Lex Fridman** `[01:52:21]`: Is the divergence good or bad for avoiding war? Is it possible that the divergence in terms of manufacturer chips of training AI systems is actually good for avoiding military conflict?

> **译**：Lex Fridman：这种分化对避免战争是好是坏？在训练 AI 系统的芯片制造商方面出现分化，会不会实际上有利于避免军事冲突？

**Dylan Patel** `[01:52:35]`: It&#8217;s an objective fact that the world has been the most peaceful it&#8217;s ever been when there are global hegemons, or regional hegemons in historical context. The Mediterranean was the most peaceful ever when the Romans were there. China had very peaceful and warring times, and the peaceful times were when dynasties had a lock hold over, not just themselves, but all their tributaries around them. And likewise, the most peaceful time in human history has been when the US was the global hegemon, the last decades. Now we&#8217;ve seen things start to slide with Russia, Ukraine, with what&#8217;s going on in the Middle East, and Taiwan risk, all these different things are starting to bubble up. Still objectively extremely peaceful.

> **译**：Dylan Patel：这是一个客观事实：从历史背景来看，当存在全球霸权或区域霸权时，世界往往是最和平的。当罗马人在地中海时，地中海是历史上最和平的时期。中国经历过非常和平的时期和战乱时期，而和平的时期往往是那些朝代不仅对自身，而且对其周边的所有藩属国都拥有绝对掌控权的时候。同样，人类历史上最和平的时期是美国作为全球霸权的过去几十年。现在我们看到局势开始出现下滑，俄罗斯与乌克兰的冲突、中东正在发生的事情以及台海风险，所有这些不同的事情都开始沸腾。不过客观来说，它依然极端和平。

**** `[01:53:14]`: Now what happens when it&#8217;s not one global hegemon but it&#8217;s two, obviously &#8230; And China will be competitive or even overtake the US, it&#8217;s possible. And so this change in global hegemony, I don&#8217;t think it ever happens super peacefully. When empires fall, which is a possible trajectory for America, they don&#8217;t fall gracefully. They don&#8217;t just slide out of irrelevance. Usually there&#8217;s a lot of shaking. And so what the US is trying to do is maintain its top position, and what China is trying to do is become the top position. And obviously there&#8217;s butting of heads here, in the most simple terms.

**Lex Fridman** `[01:53:53]`: And that could take shape in all kinds of ways, including proxy wars. And now-

> **译**：Lex Fridman：这可能会以各种形式表现出来，包括代理人战争。现在——

**Nathan Lambert** `[01:53:58]`: Yeah, it seems like it&#8217;s already happening. As much as I want there to be centuries of prolonged peace, it looks like further instability internationally is ahead.

> **译**：Nathan Lambert：是的，这似乎已经在发生了。尽管我多么希望有几个世纪的持久和平，但看起来国际上前方还有更多的动荡。

**Dylan Patel** `[01:54:08]`: And the US&#8217; current task is, &#8220;Hey, if we control AI, if we&#8217;re the leader in AI and AI significantly accelerates progress, then we can maintain the global hegemony position.&#8221; And therefore-

> **译**：Dylan Patel：而美国当前的任务是：“嘿，如果我们控制了 AI，如果我们是 AI 领域的领头羊，并且 AI 显著加速了进步，那么我们就能维持全球霸权地位。”因此——

**Nathan Lambert** `[01:54:21]`: I hope that works.

> **译**：Nathan Lambert：我希望这能管用。

**Dylan Patel** `[01:54:23]`: And as an American, like, okay, I guess that&#8217;s going to lead to peace for us. Now obviously other people around the world get affected negatively. Obviously the Chinese people are not going to be in as advantageous of a position if that happens, but this is the reality of what&#8217;s being done and the actions that are being carried out.

> **译**：Dylan Patel：作为美国人，好吧，我想这会给我们带来和平。显然，世界上其他人会受到负面影响。显而易见，如果发生这种情况，中国人民将不会处于那么有利的地位，但这就是正在做的事情以及正在实施的行动的现实。

## Best GPUs for AI

**Lex Fridman** `[01:54:44]`: Can we go back to the specific detail of the different hardware? There&#8217;s this nice graphic in the export controls of which GPUs are allowed to be exported and which are not. Can you explain the difference? From a technical perspective, are the H20s promising?

> **译**：Lex Fridman：我们能回到关于不同硬件的具体细节吗？出口管制里有一个很好的图表，展示了哪些 GPU 允许出口，哪些不允许。你能解释一下其中的区别吗？从技术的角度来看，H20 有前景吗？

**Dylan Patel** `[01:55:08]`: Yeah. And I think we need to dive really deep into the reasoning aspect and what&#8217;s going on there. The US has gone through multiple iterations of the export controls. This H800 was at one point allowed back in &#8217;23, but then it got canceled and by then DeepSeek had already built their cluster of, they claim, 2K. I think they actually have many more, something like 10K of those. And now this H20 is the legally allowed chip. Nvidia shipped a million of these last year to China. For context, it was four or five million GPUs. So the percentage of GPUs that were this China-specific H20 is quite high, roughly 20%, 25%, 20% or so.

> **译**：Dylan Patel：是的。我认为我们需要深入探讨推理方面的考量以及那里正在发生的事情。美国经历了多轮出口管制迭代。H800 在23年时曾一度被允许，但后来被取消了，而到那时，DeepSeek 已经建立起了他们声称规模达 2K 的集群。我认为他们实际上拥有更多，大约 10K 块。现在这款 H20 是法律允许的芯片。英伟达去年向中国出货了数百万颗这种芯片。作为背景，当时总共是四五百万颗 GPU。所以这种中国专属的 H20 GPU 的比例相当高，大约占 20%、25%、20% 左右。

**** `[01:55:48]`: And so this H20 has been neutered in one way, but it&#8217;s actually upgraded in other ways. And you could think of chips along three axes for AI, ignoring software stack and exact architecture, just raw specifications. There&#8217;s floating point operations, FLOPS. There is memory bandwidth, i.e. in-memory capacity, IO memory. And then there is interconnect, chip-to-chip interconnections. All three of these are incredibly important for making AI systems. Because AI systems involve a lot of compute, they involve a lot of moving memory around, whether it be to memory or too other chips.

**** `[01:56:28]`: And so these three vectors, the US initially had two of these vectors controlled and one of them not controlled, which was FLOPS and interconnect bandwidth were initially controlled. And then they said, &#8220;No, no, no, no. We&#8217;re going to remove the interconnect bandwidth and just make it a very simple, only FLOPS.&#8221; But now Nvidia can now make a chip that has &#8230; okay, it&#8217;s cut down on FLOPS, so one-third that of the H100 on spec sheet paper performance for FLOPs. In real world it&#8217;s closer to half or maybe even 60% of it. But then on the other two vectors, it&#8217;s just as good for interconnect bandwidth. And then for memory bandwidth and memory capacity, the H20 has more memory bandwidth and more memory capacity than the H100.

**** `[01:57:10]`: Now recently we, at our research, we cut Nvidia&#8217;s production for H20 for this year down drastically. They were going to make another two million of those this year, but they just canceled all the orders a couple of weeks ago. In our view that&#8217;s because we think that they think they&#8217;re going to get restricted, because why would they cancel all these orders for H20? Because they shipped a million of them last year, they had orders in for a couple million this year, and just gone right. For H20, B20, a successor to H20, and now they&#8217;re all gone.

**** `[01:57:39]`: Now why would they do this? I think it&#8217;s very clear, the H20 is actually better for certain tasks. And that certain task is reasoning. Reasoning is incredibly different than &#8230; When you look at the different regimes of models. Pre-training is all about FLOPS, it&#8217;s all about FLOPS. There&#8217;s things you do, like Mixture of Experts that we talked about, to trade off interconnect or to trade off other aspects and lower the FLOPS and rely more on interconnect and memory.

**** `[01:58:10]`: But at the end of the day, FLOPS is everything. We talk about models in terms of how many FLOPS they are. So we talk about, oh, GPT-4 is 2e25. Two to the 25th, 25 zeros FLOP, floating point operations for training. And we&#8217;re talking about the restrictions for the 2e24, or 25, whatever. The US has an executive order that Trump recently unsigned, which was, hey, 1e26, once you hit that number of floating point operations, you must notify the government and you must share your results with us. There&#8217;s a level of model where the US government must be told, and that&#8217;s 1e26.

**** `[01:58:50]`: And so as we move forward, this is an incredibly important &#8230; FLOP is the vector that the government has cared about historically, but the other two vectors are arguably just as important. And especially when we come to this new paradigm, which the world is only just learning about over the last six months: reasoning.

**Lex Fridman** `[01:59:07]`: And do we understand firmly which of the three dimensions is best for reasoning? So interconnect, the FLOPS don&#8217;t matter as much, is it memory?

> **译**：Lex Fridman：我们是否确切了解这三个维度中哪一个对推理最重要？比如互连，算力（FLOPS）没那么重要，是内存吗？

**Nathan Lambert** `[01:59:17]`: Memory. Yeah. We&#8217;re going to get into technical stuff real fast.

> **译**：Nathan Lambert：内存。是的。我们很快就要进入技术细节了。

**Dylan Patel** `[01:59:21]`: I would say there&#8217;s two articles in this one that I could show maybe graphics that might be interesting for you to pull up.

> **译**：Dylan Patel：我想这里面有两篇文章，我可以展示一些图表，你可能会觉得把它调出来会很有趣。

**Lex Fridman** `[01:59:27]`: For the listeners, we&#8217;re looking at the section of 01 inference architectures tokenomics.

> **译**：Lex Fridman：对于听众来说，我们正在看的是关于 o1 推理架构和 Token 经济学（tokenomics）的部分。

**Dylan Patel** `[01:59:33]`: You want to explain KV cache before we talk about this? I think it&#8217;s better to-

> **译**：Dylan Patel：在谈论这个之前，你想先解释一下 KV 缓存（KV cache）吗？我觉得最好——

**Nathan Lambert** `[01:59:36]`: Okay. Yeah, we need to go through a lot of specific technical things, transformers, to make this easy for people.

> **译**：Nathan Lambert：好的。是的，我们需要过一遍很多具体的枝节和技术，比如 Transformer，好让大家更容易理解。

**Dylan Patel** `[01:59:42]`: Because it&#8217;s incredibly important because this changes how models work. But I think resetting, why is memory so important? It&#8217;s because so far we&#8217;ve talked about parameter counts and Mixture of Experts, you can change how many active parameters versus total parameters to embed more data but have less FLOPS. B. Ut more important, another aspect of what&#8217;s part of this humongous revolution in the last handful of years is the transformer and the attention mechanism. Attention mechanism is that the model understands the relationships between all the words in its context, and that is separate from the parameters themselves. And that is something that you must calculate. How each token, each word in the context length, is relatively connected to each other. And I think, Nathan, you can explain KV cache better.

> **译**：Dylan Patel：因为这极其重要，它改变了模型的工作方式。但我认为需要重新厘清的是，为什么内存如此重要？这是因为到目前为止，我们一直在讨论参数量和混合专家模型（MoE），你可以改变活跃参数与总参数的比例，以嵌入更多数据但消耗更少的算力（FLOPS）。但更重要的是，在过去几年这场庞大革命中构成另一方面的，是 Transformer 和注意力机制（attention mechanism）。注意力机制是指模型理解其上下文中所有单词之间关系的能力，这与参数本身是分开的。这是你必须去计算的东西。上下文长度中的每个 token、每个单词彼此之间是如何进行相对关联的。我想，Nathan，你可以更好地解释 KV 缓存。

**Lex Fridman** `[02:00:31]`: KV cache is one of the optimization [inaudible 02:00:33]?

> **译**：Lex Fridman：KV 缓存是优化措施之一[听不清 02:00:33]吗？

**Nathan Lambert** `[02:00:33]`: So the attention operator has three core things, it&#8217;s queries, keys, and values. QKV is the thing that goes into this. You&#8217;ll look at the equation. You see that these matrices are multiplied together. These words, query, key and value, come from information retrieval backgrounds where the query is the thing you&#8217;re trying to get the values for and you access the keys and the values is reweighting. My background&#8217;s not information retrieval and things like this, it&#8217;s just fun to have backlinks.

> **译**：Nathan Lambert：注意力算子有三个核心部分，即查询（queries）、键（keys）和值（values）。QKV 就是输入到这里的东西。你可以看一下公式。你会发现这些矩阵相乘了。查询、键和值这些词来自信息检索背景，其中查询是你试图获取其对应值的对象，你访问键，而值则是重新加权。我的背景不是信息检索或诸如此类的内容，能有这些渊源挺有意思的。

**** `[02:01:01]`: And what effectively happens is that when you&#8217;re doing these matrix multiplications, you&#8217;re having matrices that are of the size of the context length, so the number of tokens that you put into the model. And the KV cache is effectively some form of compressed representation of all the previous tokens in the model. So when you&#8217;re doing this, we talk about autoregressive models, you predict one token at a time. You start with whatever your prompt was, you ask a question, like who was the president in 1825. The model then is going to generate its first token.

**** `[02:01:32]`: For each of these tokens you&#8217;re doing the same attention operator where you&#8217;re multiplying these query, key-value matrices. But the math is very nice so that when you&#8217;re doing this repeatedly, this KV cache, this key-value operation, you can keep appending the new values to it, so you keep track of what your previous values you were inferring over in this autoregressive chain, you keep it in-memory the whole time. And this is a really crucial thing to manage when serving inference at scale. There are far bigger experts in this and there are so many levels of detail that you can go into.

**** `[02:02:09]`: Essentially one of the key, quote unquote, &#8220;drawbacks&#8221; of the attention operator and the transformer is that there is a form of quadratic memory cost in proportion to the context length. So as you put in longer questions, the memory used in order to make that computation is going up in the form of a quadratic. You&#8217;ll hear about a lot of other language model architectures that are sub quadratic or linear attention forms, which is like State Space Models. We don&#8217;t need to go down all these now. And then there&#8217;s innovations on attention to make this memory usage and the ability to attend over long contexts much more accurate and high performance.

**Lex Fridman** `[02:02:50]`: And those innovations are going to help you with &#8230; I mean, your highly memory constrained in this?

> **译**：Lex Fridman：这些创新将帮助你处理……我的意思是，在这方面你受到了极大的内存限制？

**Nathan Lambert** `[02:02:54]`: They help with memory constraint and performance. Gemini is the model that has the longest context length that people are using. Gemini is known for one million and now two million context length. You put a whole book into Gemini and sometimes it&#8217;ll draw facts out of it. It&#8217;s not perfect, they&#8217;re getting better.

> **译**：Nathan Lambert：它们有助于缓解内存限制和提升性能。Gemini 是人们正在使用的拥有最长上下文长度的模型。Gemini 以拥有一百万甚至现在两百万的上下文长度而闻名。你可以把整本书塞进 Gemini，有时它能从中提取出事实。它并非完美，但它们正在变得越来越好。

**** `[02:03:12]`: So there&#8217;s two things. It&#8217;s, one, to be able to serve this on the memory level. Google has magic with their TPU stack where they can serve really long contexts. And then there&#8217;s also many decisions along the way to actually make long context performance work that supplies the data. There&#8217;s subtle changes to these computations in attention and it changes the architecture. But serving long context is extremely memory constrained, especially when you&#8217;re making a lot of predictions. I actually don&#8217;t know why input and output tokens are more expensive, but I think essentially output tokens, you have to do more computation because you have to sample from the model.

**Dylan Patel** `[02:03:46]`: I can explain that. Today, if you use a model, like you look at an API, OpenAI charges a certain price per million tokens. And that price for input and output tokens is different. And the reason is is that when you&#8217;re inputting a query into the model, let&#8217;s say you have a book, that book, you must now calculate the entire KV cache for this, key-value cache.

> **译**：Dylan Patel：我可以解释这一点。今天，如果你使用一个模型，比如你看一下 API，OpenAI 会按每百万个 token 收取一定的费用。而且输入 token 和输出 token 的价格是不同的。原因在于，当你向模型输入查询时，比方说你有一本书，你现在必须为这本书计算整个 KV 缓存，即键值缓存。

**** `[02:04:10]`: And so when you do that, that is a parallel operation. All of the tokens can be processed at one time and therefore you can dramatically reduce how much you&#8217;re spending. The FLOP requirements for generating a token and an input token are identical. If I input one token or if I generate one token, it&#8217;s completely identical. I have to go through the model. But the difference is that I can do that input, i.e. the prefill, i.e. the prompt, simultaneously in a batch nature and therefore it is all FLOP.

**Lex Fridman** `[02:04:38]`: I think the pricing model mostly they use for input tokens is about one fourth of price of the output tokens.

> **译**：Lex Fridman：我认为他们对输入 token 使用的定价模式大致是输出 token 价格的四分之一。

**Dylan Patel** `[02:04:44]`: Correct. But then output tokens, the reason why it&#8217;s so expensive is because I can&#8217;t do it in parallel. It&#8217;s autoregressive. Every time I generate a token, I must not only read the whole entire model into memory and activate it, calculate it to generate the next token, I also have to read the entire KV cache. And I generate a token and then I append that one token I generated and it&#8217;s KV cache and then I do it again.

> **译**：Dylan Patel：没错。但输出 Token 之所以这么贵，是因为我无法并行处理它，它是自回归的。每生成一个 Token，我不仅要把整个模型读入内存并激活、计算以生成下一个 Token，还得把整个 KV 缓存读进来。生成一个 Token 后，我要把这个生成的 Token 及其 KV 缓存追加进去，然后再重复这个过程。

**** `[02:05:07]`: And so therefore, this is a non-parallel operation. And this is one where you have to, in the case of prefill or prompt, you pull the whole model in and you calculate 20,000 tokens at once, 20,000-

**Nathan Lambert** `[02:05:21]`: These are features that APIs are shipping, which is like prompt caching, prefilling, because you can drive prices down and you can make APIs much faster. If you run a business and you&#8217;re going to keep passing the same initial content to Claude&#8217;s API, you can load that in to the Anthropic API and always keep it there.

> **译**：Nathan Lambert：这些正是各个 API 正在推出的功能，比如提示词缓存（prompt caching）、预填充（prefilling），因为你可以借此压低价格并显著加快 API 的运行速度。如果你经营着一家企业，并且需要不断向 Claude 的 API 传递相同的初始内容，你就可以把它加载到 Anthropic 的 API 中并一直保留在那里。

**** `[02:05:38]`: But it&#8217;s very different than we&#8217;re leading to these reasoning models, which we showed this example earlier and read some of this mumbling stuff. And what happens is that the output context length is so much higher. And I mean, I learned a lot about this from Dylan&#8217;s work, which is essentially as the output work length gets higher, you&#8217;re writing this quadratic in terms of memory used. And then the GPUs that we have, effectively you&#8217;re going to run out of memory and they&#8217;re all trying to serve multiple requests at once. So they&#8217;re doing this batch processing where not all of the prompts are exactly the same, really complex handling.

**** `[02:06:12]`: And then as context links gets longer, there&#8217;s this, I think you call it critical batch size, where your ability to serve more users, so how much you can parallelize your inference plummets because of this long context. So your memory usage is going way up with these reasoning models and you still have a lot of users, so effectively the cost to serve multiplies by a ton.

**Lex Fridman** `[02:06:35]`: And we&#8217;re looking at a plot when the x-axis is sequence length.

> **译**：Lex Fridman：我们现在看到的是一个以序列长度（sequence length）为 X 轴的图表。

**Dylan Patel** `[02:06:39]`: I.e., how many tokens are being generated/prompt. So if I put in a book, that&#8217;s a million tokens. But if I put in &#8220;the sky is blue,&#8221; then that&#8217;s like six tokens or whatever.

> **译**：Dylan Patel：也就是说，有多少个 Token 被生成或作为提示词输入。所以如果我输入一本书，那就是一百万个 Token。但如果我输入“天空是蓝色的”，那大概就是六个 Token 左右。

**Lex Fridman** `[02:06:49]`: And we should say that what we&#8217;re calling reasoning and chain of thought is extending this sequence length.

> **译**：Lex Fridman：我们应该指出，我们所说的推理和思维链（chain of thought）实际上就是延长了这种序列长度。

**Nathan Lambert** `[02:06:55]`: It&#8217;s mostly output.

> **译**：Nathan Lambert：主要还是输出。

**Dylan Patel** `[02:06:56]`: Right. So before three months ago, whenever o1 launched, all of the use cases for long context length were, &#8220;Let me put a ton of documents in and then get an answer out.&#8221; And it&#8217;s a single, prefill compute a lot in parallel and then output a little bit.

> **译**：Dylan Patel：对。所以在三个月前，也就是 o1 刚发布的时候，所有长上下文场景的使用案例都是：“让我塞入大量文档，然后获取一个回答。”这是一种单一的、并行计算量很大的预填充，然后输出一小部分内容。

**** `[02:07:11]`: Now with reasoning and agents, this is a very different idea. Now instead I might only have like, hey, do this task, or I might have all these documents, but at the end of the day, the model is not just producing a little bit, it&#8217;s producing tons of information, this chain of thought-

**Nathan Lambert** `[02:07:25]`: Tens of thousands of tokens.

> **译**：Nathan Lambert：几万个 Token。

**Dylan Patel** `[02:07:25]`: &#8230; just continues to go and go and go and go. And so the sequence length is effectively that if it&#8217;s generated 10,000 tokens, it&#8217;s 10,000 sequence length, and plus whatever you inputted in the prompt.

> **译**：Dylan Patel：……它只是不断地继续、继续、继续。所以序列长度实际上就是：如果它生成了 10,000 个 Token，序列长度就是 10,000，再加上你在提示词中输入的内容。

**** `[02:07:37]`: And so what this chart is showing, and it&#8217;s a logarithmic chart, is as you grow from 1K to 4K or 4K to 16K, the memory requirements grow so fast for your KV cache that you end up not being able to run a certain number of &#8230; Your sequence length is capped or the number of users you could serve-

**Nathan Lambert** `[02:07:57]`: Let&#8217;s say the model. So this is showing for a 405B model in batch size 64.

> **译**：Nathan Lambert：比方说这个模型。这是展示一个 405B（4050亿参数）模型在批大小（batch size）为 64 时的表现。

**Lex Fridman** `[02:08:02]`: Llama 3.1.405B. Yeah.

> **译**：Lex Fridman：Llama 3.1 405B。是的。

**Nathan Lambert** `[02:08:04]`: Yeah. And batch size is crucial too. Essentially you want to have higher batch size to parallel your throughput.

> **译**：Nathan Lambert：是的。而且批大小也至关重要。本质上，你需要更高的批大小来并行化你的吞吐量。

**Dylan Patel** `[02:08:11]`: 64 different users at once.

> **译**：Dylan Patel：同时服务 64 个不同的用户。

**Nathan Lambert** `[02:08:13]`: Yeah.

> **译**：Nathan Lambert：对。

**Dylan Patel** `[02:08:13]`: And therefore your serving costs are lower, because the server costs the same. This is eight H100s, roughly $2 an hour per GPU. That&#8217;s $16 an hour. That is somewhat of a fixed cost. You can do things to make it lower of course, but it&#8217;s like $16 an hour. Now how many users can you serve, how many tokens can you generate, and then you divide the two and that&#8217;s your cost.

> **译**：Dylan Patel：因此你的服务成本就更低了，因为服务器的成本是固定的。这相当于八张 H100 显卡，每张 GPU 大约每小时 2 美元，总共是每小时 16 美元。这在某种程度上是一笔固定成本。当然你可以做一些事情来降低它，但它差不多就是每小时 16 美元。现在，你能服务多少用户、能生成多少 Token，把这两者一除，就是你的成本。

**** `[02:08:32]`: And so with reasoning models, this is where a lot of the complexity comes about and why memory is so important. Because if you have limited amounts of memory, then you can&#8217;t serve so many users. If you have limited amounts of memory, your serving speeds get lower. And so your costs get a lot, lot worse because all of a sudden if I was used to, hey, on this $16 an hour server I&#8217;m serving Llama 405B, or if I&#8217;m serving DeepSeek-V3 and it&#8217;s all chat style applications, i.e. we&#8217;re just chit-chatting, the sequence length are a thousand, a few thousand. When you use a language model, it&#8217;s a few thousand context length most of times. Sometimes you&#8217;re dropping a big document, but then you process it, you get your answer, you throw it away, you move on to the next thing.

**** `[02:09:12]`: Whereas with reasoning, I&#8217;m now generating tens of thousands of tokens in sequence. And so this memory, this KV cache, has to stay resonant and you have to keep loading it, you have to keep it in-memory constantly. And now this butts out other users. If there&#8217;s now a reasoning task and the model&#8217;s capable of reasoning, then all of a sudden that memory pressure means that I can&#8217;t serve as many users simultaneously.

## Why DeepSeek is so cheap

**Nathan Lambert** `[02:09:36]`: Let&#8217;s go into DeepSeek again. So we&#8217;re in the post DeepSeek-R1 time I think, and there&#8217;s two sides to this market, watching how hard it is to serve it. On one side we&#8217;re going to talk about DeepSeek themselves. They now have a chat app that got to number one on the App Store. Disclaimer number one on the App Store is measured by velocity, so it&#8217;s not necessarily saying that more people have the DeepSeek app than the ChatGPT app. But it is still remarkable. Claude has never hit the number one in the App Store, even though everyone in San Francisco is like, &#8220;Oh my god, you got to use Claude. Don&#8217;t use ChatGPT.&#8221;

> **译**：Nathan Lambert：我们再来谈谈 DeepSeek。我想我们现在正处于 DeepSeek-R1 发布后的时代，这个市场有两个方面，都在观察它的推理服务有多难。一方面，我们来谈谈 DeepSeek 本身。他们现在推出了一款聊天应用，冲到了 App Store 榜首。免责声明：App Store 的榜首是通过增长速度（velocity）来衡量的，所以这并不一定意味着使用 DeepSeek 应用的人比使用 ChatGPT 应用的人多。但它依然非常惊艳。Claude 从未登顶过 App Store 榜首，尽管旧金山的每个人都在说：“天哪，你得用 Claude，别用 ChatGPT。”

**** `[02:10:06]`: So DeepSeek hit this. They also launched an API product recently where you can ping their API and get these super long responses for R1 out. At the same time as these are out, we&#8217;ll get to what&#8217;s happened to them. Because the model weights for DeepSeek-R1 are openly available and the license is very friendly, the MIT license commercially available, all of these midsize companies and big companies are trying to be first to serve R1 to their users.

**** `[02:10:33]`: We are trying to evaluate R1 because we have really similar research going on. We released the model and we&#8217;re trying to compare to it. And out of all the companies that are, quote unquote, &#8220;serving&#8221; R1 and they&#8217;re doing it at prices that are way higher than the DeepSeek API, most of them barely work and the throughput is really low.

**Dylan Patel** `[02:10:51]`: To give context, one of the parts of freaking us out was like China reached capabilities. The other aspect is they did it so cheap. And the so cheap, we talked about on the training side why it was so cheap slash-

> **译**：Dylan Patel：为了提供背景，让我们感到震惊的一方面是中国的 AI 水平达到了这个能力高度。另一方面是他们做得太便宜了。关于为什么这么便宜，我们在训练端已经讨论过了，或者说——

**Lex Fridman** `[02:11:03]`: Yeah, let&#8217;s talk about why it&#8217;s so cheap on the inference. It works well and it&#8217;s cheap. Why is R1 so damn cheap?

> **译**：Lex Fridman：对，我们来聊聊为什么它在推理端也这么便宜。它效果很好而且很便宜。为什么 R1 这么便宜？

**Dylan Patel** `[02:11:08]`: I think there&#8217;s a couple factors here. One is that they do have model architecture innovations. This MLA, this new attention that they&#8217;ve done, is different than the attention from attention is all you need, the transformer attention.

> **译**：Dylan Patel：我认为这里有几个因素。首先，他们在模型架构上确实有创新。这种 MLA（多头潜注意力，multi-head latent attention），即他们所采用的新注意力机制，不同于《Attention Is All You Need》论文中的传统 Transformer 注意力。

**** `[02:11:23]`: Now, others have already innovated. There&#8217;s a lot of work like MQA, GQA, local, global, all these different innovations that try to bend the curve. It&#8217;s still quadratic, but the constant is now smaller.

**Nathan Lambert** `[02:11:33]`: Related to our previous discussion, this multi-head latent attention can save about 80 to 90% in memory from the attention mechanism, which helps especially in long contexts.

> **译**：Nathan Lambert：结合我们之前的讨论，这种多头潜注意力机制可以从注意力机制中节省大约 80% 到 90% 的内存，这在处理长上下文时尤其有帮助。

**Dylan Patel** `[02:11:44]`: It&#8217;s 80 to 90% versus the original. But then versus what people are actually doing, it&#8217;s still an innovation.

> **译**：Dylan Patel：与最初的版本相比，节省了 80% 到 90%。但与人们实际正在做的其他方案相比，它仍然是一个创新。

**Nathan Lambert** `[02:11:49]`: This 80 to 90% doesn&#8217;t say that the whole model is 80 to 90% cheaper. Just this one part of it.

> **译**：Nathan Lambert：这节省的 80% 到 90% 并不意味着整个模型便宜了 80% 到 90%，而只是指这一小部分。

**Dylan Patel** `[02:11:54]`: Well, and not just that, other people have implemented techniques like global-global and sliding window and GQMQ. But anyways, DeepSeek has &#8230; their attention mechanism is a true architectural innovation. They did tons of experimentation. And this dramatically reduces the memory pressure. It&#8217;s still there, it&#8217;s still attention, it&#8217;s still quadratic, it&#8217;s just dramatically reduced it relative to prior forms.

> **译**：Dylan Patel：嗯，不仅如此，其他人也实现过诸如全局-全局（global-global）、滑动窗口（sliding window）和 GQA/MQA 等技术。不管怎样，DeepSeek……他们的注意力机制是一项真正的架构创新。他们做了大量的实验，这极大地降低了内存压力。压力依然存在，它仍然是注意力机制，仍然是二次方的，但相对于以往的形式，它被大幅减少了。

**Lex Fridman** `[02:12:16]`: Right. That&#8217;s the memory pressure. I should say, in case people don&#8217;t know, R1 is 27 times cheaper than o1.

> **译**：Lex Fridman：没错。这就是内存压力。顺便说一句，以防大家不知道，R1 的价格是 o1 的 27 分之一。

**Nathan Lambert** `[02:12:25]`: We think that OpenAI had a large margin built in.

> **译**：Nathan Lambert：我们认为 OpenAI 留出了很大的利润空间。

**Lex Fridman** `[02:12:28]`: Okay, so that&#8217;s one-

> **译**：Lex Fridman：好吧，这是一个因素——

**Nathan Lambert** `[02:12:29]`: There&#8217;s multiple factors. We should break down the factors, I think.

> **译**：Nathan Lambert：有多个因素。我想我们应该把这些因素逐一剖析一下。

**Lex Fridman** `[02:12:31]`: It&#8217;s two bucks per million token output for R1 and $60 per million token output for o1.

> **译**：Lex Fridman：R1 的输出价格是每百万个 Token 2 美元，而 o1 的输出价格是每百万个 Token 60 美元。

**Dylan Patel** `[02:12:40]`: Yeah, let&#8217;s look at this. I think this is very important. OpenAI is that drastic gap between DeepSeek and pricing. But DeepSeek is offering the same model because they open weight to everyone else for a very similar, much lower price than what others are able to serve it for. So there&#8217;s two factors here. Their model is cheaper. It is 27 times cheaper. I don&#8217;t remember the number exactly off the top of my head.

> **译**：Dylan Patel：对，我们来看看这个。我认为这非常重要。OpenAI 的价格与 DeepSeek 之间存在巨大的差距。但 DeepSeek 提供的是同等水平的模型——因为他们向所有人开放了权重——而且价格比其他人能够提供的服务价格要低得多。所以这里有两个因素。他们的模型更便宜，便宜了 27 倍。具体数字我记不太清了。

**Lex Fridman** `[02:13:07]`: We&#8217;re looking at a graphic that&#8217;s showing different places serving V3, DeepSeek-V3, which is similar to DeepSeek-R1. And there&#8217;s a vast difference in-

> **译**：Lex Fridman：我们现在看到的是一张图表，展示了不同平台运行 V3（DeepSeek-V3）的服务情况，这个模型类似于 DeepSeek-R1。这里面存在巨大的差异——

**Dylan Patel** `[02:13:21]`: In serving cost.

> **译**：Dylan Patel：在服务成本上。

**Lex Fridman** `[02:13:21]`: &#8230; in serving cost. And what explains that difference?

> **译**：Lex Fridman：……在服务成本上。是什么解释了这种差异？

**Dylan Patel** `[02:13:23]`: And so part of it is OpenAI has a fantastic margin. When they&#8217;re doing inference, their gross margins are north of 75%. So that&#8217;s a four to five X factor right there of the cost difference, is that OpenAI is just making crazy amounts of money because they&#8217;re the only one with the capability.

> **译**：Dylan Patel：部分原因在于 OpenAI 拥有极高的利润率。当他们进行推理时，其毛利率超过 75%。所以成本差异中直接就有 4 到 5 倍的倍数，原因就在于 OpenAI 正在赚取惊人的暴利，因为他们是唯一具备这种能力的玩家。

**Lex Fridman** `[02:13:40]`: Do they need that money? Are they using it for R&#038;D?

> **译**：Lex Fridman：他们需要这些钱吗？他们把钱用在研发上了吗？

**Dylan Patel** `[02:13:42]`: They&#8217;re losing money, obviously, as a company because they spend so much on training. So the inference itself is a very high margin, but it doesn&#8217;t recoup the cost of everything else they&#8217;re doing. So yes, they need that money because the revenue and margins pay for continuing to build the next thing, as long as I&#8217;m raising more money.

> **译**：Dylan Patel：作为一个公司，他们显然在亏钱，因为他们在训练上花费了巨资。所以推理本身虽然毛利率很高，但它无法收回他们在其他方面投入的全部成本。所以是的，他们需要这些钱，因为只要我能筹集到更多资金，这些收入和利润就能用来支撑继续构建下一个大模型。

**Lex Fridman** `[02:13:57]`: So the suggestion is that DeepSeek is really bleeding out money.

> **译**：Lex Fridman：所以大家的看法是，DeepSeek 其实在严重亏钱。

**Dylan Patel** `[02:14:01]`: Well, so here&#8217;s one thing, we&#8217;ll get to this in a second, but DeepSeek doesn&#8217;t have any capacity to actually serve the model. They stopped signups. The ability to use it is non-existent now for most people because so many people are trying to use it. They just don&#8217;t have the GPUs to serve it. OpenAI has hundreds of thousands of GPUs between them and Microsoft to serve their models. DeepSeek has a factor of much lower, even if you believe our research, which is 50,000 GPUs, and a portion of those are for research, a portion of those are for the hedge fund, they still have nowhere close to the GPU volumes and capacity to serve the model at scale.

> **译**：Dylan Patel：嗯，这里有个情况，我们一会儿会详细聊，但 DeepSeek 目前其实根本没有能力去支撑这个模型的线上服务。他们已经暂停了注册。对大多数人来说，现在根本没法使用它，因为有太多人想用了。他们根本没有足够的 GPU 来支撑服务。OpenAI 联合微软拥有数十万张 GPU 来为他们的模型提供服务。而 DeepSeek 的数量级要低得多，即便按照我们研究得出的结论——即 50,000 张 GPU，其中一部分用于研究，一部分用于对冲基金，他们拥有的 GPU 规模和算力容量也远远无法支撑该模型的大规模服务。

**** `[02:14:36]`: So it is cheaper. A part of that, is OpenAI making a ton of money? Is DeepSeek making on their API? Unknown, I don&#8217;t actually think so. And part of that is this chart. Look at all the other providers. Together AI, Fireworks.ai are very high-end companies. Ex-Meta, Together AI is [inaudible 02:14:53] and the inventor of FlashAttention, which is a huge efficiency technique. There a very efficient, good companies. And I do know those companies make money, not tons of money on inference, but they make money. And so they&#8217;re serving at a five to 7X difference in cost.

**** `[02:15:09]`: And so now when you equate, okay, OpenAI is making tons of money, that&#8217;s like a 5x difference, and the companies that are trying to make money for this model is like a 5x difference, there is still a gap. There&#8217;s still a gap and that is just DeepSeek being really freaking good. The model architecture, MLA, the way they did the MoE, all these things, there is legitimate just efficiency differences.

**Nathan Lambert** `[02:15:28]`: It&#8217;s like all their low-level libraries that we talked about in training, some of them probably translate to inference and those weren&#8217;t released.

> **译**：Nathan Lambert：这就好比我们在训练中讨论过的那些底层库，其中有些可能可以转化为推理服务，但它们并没有开源。

**Lex Fridman** `[02:15:33]`: So we may go a bit into conspiracy land, but is it possible the Chinese government is subsidizing DeepSeek?

> **译**：Lex Fridman：那我们可能会进入一点阴谋论的领域，但中国政府有没有可能在补贴 DeepSeek 呢？

**Dylan Patel** `[02:15:40]`: I actually don&#8217;t think they are. I think when you look at the Chinese labs, Huawei has a lab, Moonshot AI, there&#8217;s a couple other labs out there that are really close with the government, and then there&#8217;s labs like Alibaba and DeepSeek, which are not close with the government. And we talked about the CEO, this reverent figure, who&#8217;s quite different, who has these-

> **译**：Dylan Patel：我其实觉得并没有。我觉得你看中国的那些实验室，华为有一个实验室，月之暗面（Moonshot AI），还有其他几家跟政府关系非常紧密的实验室，然后也有像阿里和 DeepSeek 这样跟政府关系并不紧密的实验室。我们之前也聊过那位CEO，他是一个相当特立独行的人物，有着——

**Nathan Lambert** `[02:16:02]`: Sounds awesome.

> **译**：Nathan Lambert：听起来很酷。

**Dylan Patel** `[02:16:03]`: &#8230; very different viewpoints based on the Chinese interviews that are translated than what the CCP might necessarily want. Now, to be clear, does he have a loss leader because he can fund it through his hedge fund? Yeah, sure.

> **译**：Dylan Patel：……根据翻译过来的中文采访，他的观点与中国官方（CCP）可能想要的有着非常大的差异。话虽如此，他是不是在搞亏本赚吆喝，因为他可以通过自己的对冲基金来为之提供资金？是的，当然。

**Lex Fridman** `[02:16:14]`: So the hedge fund might be subsidizing it, [inaudible 02:16:17]?

> **译**：Lex Fridman：所以是对冲基金在补贴它吗？

**Dylan Patel** `[02:16:16]`: Yes. I mean, they absolutely did, because DeepSeek has not raised much money. They&#8217;re now trying to raise around in China, but they have not raised money historically. It&#8217;s all just been funded by the hedge fund. And he owns over half the company, like 50, 60% of the company is owned by him.

> **译**：Dylan Patel：是的。我的意思是，他们绝对这么做了，因为 DeepSeek 并没有筹集到多少资金。他们现在正试图在中国进行一轮融资，但他们过去并没有筹集过什么外部资金。这完全都是由那家对冲基金资助的。而且他拥有公司一半以上的股份，大概 50%、60% 的公司股权都在他手里。

**Nathan Lambert** `[02:16:29]`: Some of the interviews, there&#8217;s discussion on how doing this is a recruiting tool. You see this at the American companies too. It&#8217;s like having GPUs, recruiting tool. Being at the cutting edge of AI, recruiting tool.

> **译**：Nathan Lambert：在某些采访中，人们讨论过这样做其实是一种招聘工具。你在美国公司身上也能看到这一点。这就像拥有 GPU 是招聘工具一样。站在人工智能的最前沿也是招聘工具。

**Dylan Patel** `[02:16:39]`: Open sourcing.

> **译**：Dylan Patel：开源也是。

**Nathan Lambert** `[02:16:40]`: Open sourcing, recruiting tool.

> **译**：Nathan Lambert：开源，也是招聘工具。

**Dylan Patel** `[02:16:42]`: Mete, they were so far behind and they got so much talent because they just open sourced stuff.

> **译**：Dylan Patel：Meta 曾经落后那么多，却吸引了大量顶尖人才，就是因为他们开源了各种东西。

**Lex Fridman** `[02:16:46]`: More conspiracy thoughts. Is it possible, since they&#8217;re a hedge fund, that they timed everything with this release and the pricing and they shorted Nvidia stock and stock of USA AI companies and released it with Stargate &#8230; just perfect timing to be able to make money.

> **译**：Lex Fridman：再来点阴谋论的想法。既然他们是一家对冲基金，有没有可能他们把所有的时间节点都计算好了——包括这次发布以及定价，然后他们做空了英伟达的股票以及美国 AI 公司的股票，并配合 Stargate 的发布推出这个模型……时机掌握得如此完美，从而能够大捞一笔。

**Nathan Lambert** `[02:17:08]`: If they did, props. They&#8217;ve released it on an inauguration day. They know what is on the international calendar, but I mean, I don&#8217;t expect them to. If you listen to their motivations for AI, it&#8217;s like-

> **译**：Nathan Lambert：如果他们真的做到了，那我得向他们致敬。他们是在美国总统就职日发布的。他们确实清楚国际日历上的节点，不过我的意思是，我并不觉得他们会这么做。如果你听听他们做 AI 的动机，其实是——

**Lex Fridman** `[02:17:18]`: No, if you-

> **译**：Lex Fridman：不，如果你——

**Dylan Patel** `[02:17:19]`: They released V3 on December 26th. Who releases the day after Christmas? No one looks. They had released the papers before this, the V3 paper and the R1 paper. So people have been looking at it and been like, &#8220;Wow. And then they just released the R1 model.

> **译**：Dylan Patel：他们是在 12 月 26 日发布 V3 的。谁会挑圣诞节第二天发布？根本没人关注。他们在这之前就已经发布过论文了，也就是 V3 论文和 R1 论文。所以大家其实一直在关注，并且会觉得：“哇。”然后他们紧接着就发布了 R1 模型。

**** `[02:17:33]`: I think they&#8217;re just shipping as fast as they can, and who cares about Christmas, who cares about &#8230; Get it out before Chinese New Year, obviously, which just happened. I don&#8217;t think they actually were timing the market or trying to make the biggest splash possible, I think they&#8217;re just shipping.

**Nathan Lambert** `[02:17:46]`: I think that&#8217;s one of their big advantages. We know that a lot of the American companies are very invested in safety, and that is the central culture of a place like Anthropic. And I think Anthropic sounds like a wonderful place to work, but if safety is your number one goal, it takes way longer to get artifacts out. That&#8217;s why Anthropic is not open sourcing things, that&#8217;s their claims.

> **译**：Nathan Lambert：我认为这是他们的一大优势。我们知道许多美国公司在安全问题上投入了大量精力，这是像 Anthropic 这样的地方的核心文化。而且我觉得 Anthropic 听起来是个非常棒的工作场所，但如果把安全作为你的第一目标，把成果推向市场就会花费多得多的时间。这就是为什么 Anthropic 不开源的原因，这是他们的一贯说辞。

**** `[02:18:08]`: But there&#8217;s reviews internally. Anthropic mentions things to international governments. There&#8217;s been news of how Anthropic has done pre-release testing with the UK AI Safety Institute. All of these things add inertia to the process of getting things out. And we&#8217;re on this trend line where the progress is very high. So if you reduce the time from when your model is done training, you run the vals, it&#8217;s good. You want to get it out as soon as possible to maximize the perceived quality of your outputs. DeepSeek does this so well.

**Dylan Patel** `[02:18:37]`: Dario explicitly said Claude 3.5 Sonnet was trained like nine months or a year-

> **译**：Dylan Patel：Dario 曾明确表示，Claude 3.5 Sonnet 是在大概九个月或一年前训练的——

**Nathan Lambert** `[02:18:41]`: Nine to 10 months ago [inaudible 02:18:42].

> **译**：Nathan Lambert：九到十个月前。

**Dylan Patel** `[02:18:42]`: Nine to 10 months ago. And I think it took them another handful of months to release it. So it&#8217;s like, there is a significant gap here. And especially with reasoning models, the word in the San Francisco street is that Anthropic has a better model than o3 and they won&#8217;t release it. Why? Because chains-of-thought are scary, and they are legitimately scary. If you look at R1, it flips back and forth between Chinese and English, sometimes it&#8217;s gibberish, and then the right answer comes out. And for you and I, it&#8217;s like, &#8220;Great. Great.&#8221;

> **译**：Dylan Patel：九到十个月前。而且我认为他们又花了几个月的时间才将其发布。所以你看，这里存在着一个显著的时间差。特别是对于推理模型，旧金山坊间有传言称，Anthropic 拥有比 o3 更好的模型，但他们就是不发布。为什么？因为思维链（chain-of-thought）很吓人，它们确实相当吓人。如果你看一下 R1，它会在中文和英文之间来回切换，有时甚至语无伦次，然后正确答案就蹦出来了。对你我而言，我们会觉得：“太棒了。太棒了。”

**Nathan Lambert** `[02:19:11]`: This is why people are infatuated with &#8230; you&#8217;re like, &#8220;You&#8217;re telling me this is a high value thing and it works and it&#8217;s doing this?&#8221; It&#8217;s amazing.

> **译**：Nathan Lambert：这就是为什么人们对它如此着迷……你会觉得：“你是说这东西价值极高、行之有效，而且它正在这么运作？”这太惊人了。

**Lex Fridman** `[02:19:12]`: Yeah, it&#8217;s incredible.

> **译**：Lex Fridman：对，这太不可思议了。

**Dylan Patel** `[02:19:18]`: I mean, you talked about that chain-of-thought for that philosophical thing, which is not something they trained it to be philosophically good. It&#8217;s just an artifact of the chain-of-thought training it did. But that&#8217;s super important in that, can I inspect your mind and what you&#8217;re thinking right now? No. And so I don&#8217;t know if you&#8217;re lying to my face.

> **译**：Dylan Patel：我是说，你谈到了那个关于哲学问题的思维链，他们可不是为了让它在哲学上表现优秀而去专门训练它的。这只是它所进行的思维链训练的一个衍生副产品。但这极其重要，因为：我能检查你的内心以及你此刻的想法吗？不能。所以我根本不知道你是不是在当面撒谎。

**** `[02:19:37]`: And chain-of-thought models are that way. This is a true, quote unquote, &#8220;risk&#8221; between a chat application where, hey, I asked the model to say bad words or whatever or how to make anthrax, and it tells me. That&#8217;s unsafe, sure, but that&#8217;s something I can get out relatively easily. What if I tell the AI to do a task and then it does the task all of a sudden randomly in a way that I don&#8217;t want it, and now that has much more &#8230; Task versus response is very different. So the bar for safety is much higher-

**Dylan Patel** `[02:20:00]`: &#8230; task versus response is very different, so the bar for safety is much higher, at least this is Anthropics&#8217; case, right? For DeepSeek, they&#8217;re like, &#8220;Ship,&#8221; right?

> **译**：Dylan Patel：……任务与响应之间有很大不同，因此安全的标准要高得多，至少 Anthropic 是这么认为的，对吧？至于 DeepSeek，他们的态度则是：“直接发布（Ship）”，对吧？

**Lex Fridman** `[02:20:08]`: Yeah. So, the bar for safety is probably lowered a bit because of DeepSeek. There&#8217;s parallels here to the space race. The reason the Soviets probably put a man in space first is because their approach to safety, the bar for safety, was lowered

> **译**：Lex Fridman：对。所以，由于 DeepSeek 的出现，安全的标准可能在一定程度上被拉低了。这与太空竞赛有相似之处。苏联人之所以可能率先把人送入太空，原因就在于他们对待安全的态度、安全的门槛被调低了。

**Dylan Patel** `[02:20:26]`: And they killed that dog, and all these things, so it&#8217;s like&#8230;

> **译**：Dylan Patel：而且他们还弄死了那只狗，以及诸如此类的事情，所以这就好比……

**Lex Fridman** `[02:20:29]`: Less risk averse than the US Space Program. And there&#8217;s parallels here, but there&#8217;s probably going to be downward pressure on that safety bar for the US companies.

> **译**：Lex Fridman：比美国太空计划更不避讳风险。这其中有相似之处，但美国公司的安全标准很可能会面临向下的压力。

**Nathan Lambert** `[02:20:41]`: This is something that Dario talks about. That&#8217;s the situation that Dario wants to avoid is, Dario talks too about the difference between race to the bottom and race to the top. And the race to the top is where there&#8217;s a very high standard on safety. There&#8217;s a very high standard on your model forms and certain crucial evaluations. And when certain companies are really good to it, they will converge. This is the idea. And ultimately, AI is not confined to one nationality or to one set of morals for what it should mean. And there&#8217;s a lot of arguments on should we stop open-sourcing models. And if the US stops, it&#8217;s pretty clear it&#8217;s way easier to see now at DeepSeek that a different international body will be the one that builds it.

> **译**：Nathan Lambert：这也是 Dario 经常谈论的事情。那正是 Dario 想要避免的局面，Dario 也谈到了“向下竞争（race to the bottom）”与“向上竞争（race to the top）”的区别。向上竞争指的是对安全有非常高的标准，对你的模型形态和某些关键评估有非常高的标准。当某些公司在这方面表现得非常优秀时，它们就会趋于一致。这就是这种理念。归根结底，人工智能并不局限于某一国籍，也不局限于某一套关于它应该意味着什么道德规范。关于我们是否应该停止开源模型，有很多争论。如果美国停止开源，从 DeepSeek 现在的表现来看，很显然，其他国际实体将更容易率先把它构建出来。

**** `[02:21:25]`: We talk about the cost of training. DeepSeek has this shocking $5 million number. Think about how many entities in the world can afford a hundred times that to have the best open-source model that people use in the world. And it&#8217;s a scary reality, which is that these open models are probably going to keep coming for the time being, whether or not we want to stop them, and stopping them might make it even worse and harder to prepare. But it just means that the preparation and understanding what AI can do is just so much more important. That&#8217;s why I&#8217;m here at the end of the day. But it&#8217;s letting that sink into people, especially not in AI, is that this is coming. There are some structural things in a global interconnected world that you have to accept.

**Lex Fridman** `[02:22:09]`: Yeah. You sent me something that Mark Zuckerberg mentioned on the earnings call. He said that, &#8220;I think in light of some of the recent news, the new competitor DeepSeek from China, I think it&#8217;s one of the things that we&#8217;re talking about is there&#8217;s going to be an open-source standard globally. And I think for our kind of national advantage, it&#8217;s important that it&#8217;s an American standard, so we take that seriously. We want to build the AI system that people around the world are using. And I think that, if anything, some of the recent news has only strengthened our conviction that this is the right thing to be focused on.&#8221; So yeah, open-sourcing.

> **译**：Lex Fridman：是的。你发给我一些马克·扎克伯格在财报电话会议上提到的话。他说：“我认为，鉴于最近的一些新闻，来自中国的全新竞争对手DeepSeek，我们在讨论的一点是，全球将会有一个开源标准。我认为，对于我们的国家优势而言，重要的是这是一个美国标准，所以我们对此很认真。我们希望构建全世界人们都在使用的AI系统。我认为，如果说有什么不同的话，最近的一些新闻只会坚定我们的信念，即这是我们应该关注的正确方向。”所以，是的，开源。

**Nathan Lambert** `[02:22:43]`: Mark Zuckerberg is not new to having American values and how he presents his company&#8217;s trajectory. I think their products have long since been banned in China, and I respect saying it directly.

> **译**：Nathan Lambert：马克·扎克伯格持有美国价值观以及他呈现公司发展轨迹的方式并不是什么新鲜事。我认为他们的产品很早就被中国禁止了，我尊重他直言不讳的态度。

## Espionage

**Dylan Patel** `[02:22:55]`: And there&#8217;s an interesting aspect of just because it&#8217;s open-weights or open-source doesn&#8217;t mean it can&#8217;t be subverted, right? There have been many open source software bugs that have been&#8230; For example, there was a Linux bug that was found after 10 years, which was clearly a back door because somebody was like, &#8220;Why is this taking half a second to load?&#8221;

> **译**：Dylan Patel：还有一个很有意思的方面，那就是即使它是开源权重的或开源的，也不意味着它不会被颠覆，对吧？有很多开源软件漏洞都是……例如，有一个Linux漏洞在隐藏了10年后才被发现，这显然是一个后门，因为当时有人在想：“为什么这个加载要花半秒钟？”

**Nathan Lambert** `[02:23:14]`: This is the recent one.

> **译**：Nathan Lambert：这就是最近那个。

**Dylan Patel** `[02:23:15]`: Right? There&#8217;s, &#8220;Why&#8217;s this taking half a second to load?&#8221; And it was like, &#8220;Oh crap, there&#8217;s a back door here. That&#8217;s why.&#8221; And this is very much possible with AI models. Today, the alignment of these models is very clear. I&#8217;m not going to say bad words. I&#8217;m not going to teach you how to make anthrax. I&#8217;m not going to talk about Tiananmen Square. I&#8217;m going to say Taiwan is just an eastern province. All these things are depending on who you are, what you align, and even like xAI is aligned a certain way. It&#8217;s not aligned in the woke sense, it&#8217;s not aligned in the pro-China sense, but there is certain things that are imbued within the model.

> **译**：Dylan Patel：对吧？当时有人问：“为什么加载要花半秒钟？”然后发现：“噢操，这里有个后门。原来如此。”这种情况在AI模型中也完全有可能发生。如今，这些模型的对齐非常明确。我不会说脏话。我不会教你如何制作炭疽。我不会谈论天安门广场。我会说台湾只是一个东部省份。所有这些事情都取决于你是谁、你如何对齐，甚至像xAI也是以某种特定方式对齐的。它并不是以“觉醒”（woke）意义上的对齐，也不是以亲中的意义上对齐，但模型内部确实融入了某些特定的东西。

**** `[02:23:57]`: Now, when you release this publicly in an instruct model that&#8217;s open- weights, this can then proliferate, but as these systems get more and more capable, what you can embed deep down in the model is not as clear. And so that is one of the big fears is if an American model or a Chinese model is the top model, you are going to embed things that are unclear. And it can be unintentional too. British English is dead because American LLMs won and the internet is American, and therefore, color is spelled the way Americans spell, and this is-

**Lex Fridman** `[02:24:28]`: A lot of strong words right now.

> **译**：Lex Fridman：现在有很多强烈的词汇。

**Dylan Patel** `[02:24:31]`: This is just the factual nature of the LLMs.

> **译**：Dylan Patel：这只是大语言模型的客观事实。

**Nathan Lambert** `[02:24:35]`: [inaudible 02:24:35] English is the hottest programming language and that English is defined by a bunch of companies that primarily are in San Francisco.

> **译**：Nathan Lambert：[听不清 02:24:35]英语是最热门的编程语言，而这种英语是由一群主要位于旧金山的公司所定义的。

**Lex Fridman** `[02:24:42]`: The right way to spell optimization is with a Z, just in case. I think it&#8217;s an S in British English.

> **译**：Lex Fridman：顺便说一下，optimization（优化）的正确拼写是用Z。我想在英式英语里是用S。

**Nathan Lambert** `[02:24:49]`: It is.

> **译**：Nathan Lambert：确实是。

**Dylan Patel** `[02:24:50]`: Taking it as something silly. Something as silly as the spelling, which Brits and Americans will laugh about probably, right? I don&#8217;t think we care that much, but some people will. But this can boil down into very, very important topics like, hey, subverting people, chatbots, right? Character AI has shown that they can talk to kids or adults, and people will feel a certain way, and that&#8217;s unintentional alignment. But what happens when there&#8217;s intentional alignment deep down on the open-source standard, it&#8217;s a back door today for Linux that we discover or some encryption system. Chinese uses different encryption than NIST defines, the US NIST, because there&#8217;s clearly&#8230; At least they think there&#8217;s back doors in it. What happens when the models are back doors not just to computer systems but to our minds?

> **译**：Dylan Patel：把它当成一件愚蠢的事。像拼写这样愚蠢的事情，英国人和美国人可能会对此付之一笑，对吧？我认为我们并不太在意，但有些人会在意。但这可能会演变成非常非常重要的话题，比如，嘿，颠覆人们、聊天机器人，对吧？Character.ai 已经表明，它们可以与儿童或成年人对话，人们会产生某种特定的感觉，而那是无意中形成的对齐。但是，当开源标准底层存在有意的对齐时会发生什么？就像我们今天在Linux或某些加密系统中发现的后门一样。中国人使用的是与NIST（美国国家标准与技术研究院）所定义的不同的加密技术，美国NIST定义的加密技术显然存在……至少他们认为里面有后门。当模型不仅成为计算机系统的后门，而且成为我们心灵的后门时，会发生什么？

**Nathan Lambert** `[02:25:41]`: Yeah, they&#8217;re cultural black doors. The thing that amplifies the relevance of culture with language models is that we are used to this mode of interacting with people in back and forth conversation. And we now have very powerful computer system that slots into a social context that we&#8217;re used to, which makes people very&#8230; We don&#8217;t know the extent that which people can be impacted by that.

> **译**：Nathan Lambert：是的，它们是文化黑门。语言模型使文化相关性得以放大的原因在于，我们习惯了与人类进行来回对话的这种互动模式。而现在，我们有了一个非常强大的计算机系统，它切入了我们习惯的社交语境中，这让人类非常……我们不知道人们会受到多大程度的影响。

**Lex Fridman** `[02:26:08]`: So, this is an actual concern with a Chinese company that is providing open-weights models, is that there could be some secret Chinese government requirement for these models to have a certain back door. To have some kind of thing where-

> **译**：Lex Fridman：所以，这是一个实际的担忧，即提供开源权重模型的中国公司，可能会受到中国政府的某些秘密要求，即这些模型必须包含某种后门。必须具备某种机制，让——

**Dylan Patel** `[02:26:28]`: I don&#8217;t necessarily think it&#8217;ll be a back door because once it&#8217;s open-weights, it doesn&#8217;t phone home. It&#8217;s more about if it recognizes a certain system&#8230; Now, it could be a back door in the sense of, if you&#8217;re building a software, something in software, all of a sudden it&#8217;s a software agent, &#8220;Oh, program this back door that only we know about.&#8221; Or it could be subvert the mind to think that like XYZ opinion is the correct one.

> **译**：Dylan Patel：我并不认为这一定是个后门，因为一旦它是开源权重的，它就不会向母公司回传数据（phone home）。这更多地在于它是否能识别某个特定的系统……现在，它也可以是一种后门，意思是你如果正在构建一个软件、软件中的某些东西，它突然变成了一个软件特工：“噢，编写这个只有我们才知道的后门。”或者它也可能会颠覆人们的心智，让人认为某个XYZ观点才是正确的。

**Nathan Lambert** `[02:26:51]`: Anthropic has research on this where they show that if you put certain phrases in at pre-training, you can then elicit different behavior when you&#8217;re actually using the model because they&#8217;ve poisoned the pre-training data, as of now, I don&#8217;t think anybody in a production system is trying to do anything like this. I think it&#8217;s Anthropic is doing very direct work and mostly just subtle things. We don&#8217;t know how they&#8217;re going to generate tokens, what information they&#8217;re going to represent, and what the complex representations they have are.

> **译**：Nathan Lambert：Anthropic 对此做过研究，他们表明，如果在预训练时加入某些特定的短语，当你实际使用模型时，就能引发出不同的行为，因为他们已经污染了预训练数据。截至目前，我认为生产系统中的任何人都没有试图做过这种事。我认为 Anthropic 做的是非常直接的工作，而且大都只是一些微妙的事情。我们不知道它们将如何生成 Token、它们将代表什么信息，以及它们所拥有的复杂表征是什么。

**Lex Fridman** `[02:27:26]`: Well, we&#8217;re talking about an Anthropic, which is generally just is permeated with good humans trying to do good in the world. We just don&#8217;t know of any labs&#8230; This would be done in a military context that are explicitly trained to&#8230; Okay. The front door looks like a happy LLM, but underneath it&#8217;s a thing that will over time do the maximum amount of damage to our, quote, unquote, &#8220;enemies.&#8221;

> **译**：Lex Fridman：嗯，我们在谈论 Anthropic，这家公司普遍充满了善良的人类，他们试图为世界做一些好事。我们只是不知道有哪个实验室——这会在军事背景下进行——被明确训练去……好吧。表面看起来像是一个快乐的大语言模型，但在其底层，它是一个随着时间推移会对我们的所谓“敌人”造成最大损害的系统。

**Dylan Patel** `[02:27:58]`: There&#8217;s this very good quote from Sam Altman who&#8230; He can be a hyperbeast sometimes, but one of the things he said, and I think I agree, is that superhuman persuasion will happen before superhuman intelligence, right? And if that&#8217;s the case, then these things before we get this AGI ASI stuff, we can embed superhuman persuasion towards our ideal or whatever the ideal of the model maker is, right? And again, today, I truly don&#8217;t believe DeepSeek has done this, but it is a sign of what could happen.

> **译**：Dylan Patel：山姆·阿尔特曼有一句非常经典的语录，他有时可能会表现得有点夸张，但他所说的一点——我认为我是赞同的——那就是：超人类说服力（superhuman persuasion）的出现将会先于超人类智能，对吧？如果是这样的话，那么在我们获得AGI、ASI这些东西之前，我们就可以将超人类的说服力嵌入到我们的理想中，或者嵌入到模型制造者的理想中，对吧？再说一次，就今天而言，我真的不相信 DeepSeek 已经做到了这一点，但这是未来可能发生的事情的一个征兆。

**Lex Fridman** `[02:28:27]`: So one of the dystopian worlds is described by Brave New World, so we could just be stuck scrolling Instagram looking at cute puppies or worse, and then talking to bots that are giving us a narrative and we completely get lost in that world that&#8217;s controlled by somebody else versus thinking independently. And that&#8217;s a major concern as we rely more and more on these systems.

> **译**：Lex Fridman：因此，《美丽新世界》描述的其中一个反乌托邦世界是这样的：我们可能只是陷入了不断刷 Instagram、看可爱小狗或者更糟糕内容的泥潭，然后与那些向我们灌输叙事的机器人聊天，最终完全迷失在由别人控制的世界里，而不是独立思考。随着我们越来越依赖这些系统，这是一个重大的担忧。

**Nathan Lambert** `[02:28:51]`: We&#8217;ve already seen this with recommendation systems.

> **译**：Nathan Lambert：我们已经在推荐系统中看到过这种情况了。

**Dylan Patel** `[02:28:54]`: Recommendation systems hack the dopamine induced reward circuit, but the brain is a lot more complicated. And what other circuits, feedback loops in your brain can you, quote, unquote, &#8220;hack / subvert&#8221; in ways, like recommendation systems are purely just trying to do increased time, and ads, and et cetera, but there&#8217;s so many more goals that can be achieved through these complicated models.

> **译**：Dylan Patel：推荐系统窃取了由多巴胺驱动的奖赏回路，但大脑要复杂得多。你还可以用各种方式去“窃取/颠覆”大脑中的哪些其他回路、反馈循环呢？比如推荐系统纯粹只是试图增加使用时长、广告等，但通过这些复杂的模型可以实现的目标要多得多。

**Nathan Lambert** `[02:29:15]`: There&#8217;s no reason in some number of years that you can&#8217;t train a language model to maximize time spent on a chat app. Right now they are trained for-

> **译**：Nathan Lambert：在未来的某几年里，完全没有任何理由不能训练一个大语言模型来最大化你在聊天应用上花费的时间。现在它们被训练的目的是……

**Dylan Patel** `[02:29:24]`: Is that not what Character AI has done? Their time per session is like two hours.

> **译**：Dylan Patel：这不正是 Character AI 所做的吗？他们用户的单次使用时长大概有两个小时。

**Nathan Lambert** `[02:29:28]`: Yeah. Character AI very likely could be optimizing this where it&#8217;s the way that this data is collected is naive, whereas you&#8217;re presented a few options and you choose them. But that&#8217;s not the only way that these models are going to be trained.

> **译**：Nathan Lambert：是的。Character AI 极有可能在进行这种优化，虽然这种收集数据的方式比较幼稚，比如向你展示几个选项让你挑选。但这不是训练这些模型的唯一方法。

**Dylan Patel** `[02:29:40]`: It&#8217;s naive stuff, like talk to an anime girl, but it can be. Yeah, this is a risk, right?

> **译**：Dylan Patel：这确实挺幼稚的，比如和二次元美少女聊天，但它确实可行。没错，这也是一种风险，对吧？

**Lex Fridman** `[02:29:46]`: It&#8217;s a bit of a cliche thing to say, but I&#8217;ve, over the past year, I had a few stretches of time where I didn&#8217;t use social media or the internet at all and just read books and was out in nature. And it clearly has a different effect on the mind where I feel I&#8217;m returning&#8230; Of course I was raised before the internet really took off, but I&#8217;m returning to some more-

> **译**：Lex Fridman：这话听起来有点老生常谈，但在过去的一年里，我有过几次一段时间完全不使用社交媒体或互联网，只是读书、亲近大自然的日子。这显然会对心智产生不同的影响，让我觉得我正在回归……当然，我在互联网真正腾飞之前就长大了，但我正在回归某种更——

**Nathan Lambert** `[02:30:12]`: I know where you&#8217;re going. You can see it physiologically. I take three days if I&#8217;m backpacking or something and you&#8217;re literally, you&#8217;re breaking down addiction cycles.

> **译**：Nathan Lambert：我知道你要说什么。你从生理上就能看出来。如果我去背包旅行之类的地方待上三天，你真的就是在打破成瘾的循环。

**Lex Fridman** `[02:30:22]`: I feel I&#8217;m more in control of my mind. There feels like a sovereignty of intelligence that&#8217;s happening when I&#8217;m disconnected from the internet. I think the more I use the internet and social media, the more other people are controlling my mind. That&#8217;s definitely a feeling. And then in the future, that will be not other people, but algorithms, or other people presented to me via algorithms.

> **译**：Lex Fridman：我觉得我对自己的心智有了更多掌控。当我断网的时候，会有一种智力的自主权油然而生。我觉得我越是使用互联网和社交媒体，别人就越能控制我的大脑。这绝对是一种真切的感受。未来，控制大脑的将不再是真人，而是算法，或者是通过算法呈现给我的其他人。

**Nathan Lambert** `[02:30:45]`: There are already tons of AI bots on the internet, and right now it&#8217;s not frequent, but every so often I have replied to one and they&#8217;re instantly replied, and I&#8217;m like, &#8220;Crap, that was a bot,&#8221; and that is just going to become more common. They&#8217;re going to get good.

> **译**：Nathan Lambert：互联网上已经有大量的 AI 机器人了。虽然目前频率还不算太高，但每隔一段时间我回复了一个账号，对方却秒回，当时我就想：“糟了，那是个机器人。”这种情况以后只会越来越普遍，而且它们会变得越来越聪明。

**Dylan Patel** `[02:30:59]`: One of the hilarious things about technology over its history is that the illicit adult entertainment industry is always adopted technologies first, whether it was video streaming to where there&#8217;s now the independent adult illicit content creators who have their subscription pages and there they actually heavily utilize&#8230; Generative AI has already been diffusion models and all that is huge there, but now these subscription-based individual creators do use bots to approximate themselves and chat with their-

> **译**：Dylan Patel：科技发展史上最搞笑的事情之一，就是非法的成人娱乐产业总是最先采用新技术。无论是过去的视频流媒体，还是现在独立成人内容创作者拥有自己的订阅页面，他们其实都在大量运用……生成式 AI、扩散模型等技术在那里的应用已经非常巨大，而现在，这些基于订阅的独立创作者确实在使用机器人来模拟自己，并与他们的——

**Nathan Lambert** `[02:31:32]`: People pay a lot for it.

> **译**：Nathan Lambert：人们为此付出了很高的代价。

**Dylan Patel** `[02:31:33]`: And people pay a lot, right? A lot of times it&#8217;s them, but there are agencies that do this for these creators and do it on a mass scale, so the largest creators are able to talk to hundreds or thousands of people at a time because of these bots, and so it&#8217;s already being used there. Obviously, video streaming and other technologies that have gone there first, it&#8217;s going to come to the rest of society too.

> **译**：Dylan Patel：人们确实付出了很高的代价，对吧？很多时候确实是他们本人在聊，但也有一些专门为这些创作者代劳的经纪公司，进行的是大规模操作。因此，头部创作者能够借助这些机器人同时与成百上千的人对话，所以这项技术已经在那个领域被应用了。显然，视频流媒体和其他率先应用这些技术的领域，最终也会普及到社会的其他地方。

## Censorship

<figure>
  <img src="assets/studio-1.jpg" alt="Lex Fridman Podcast #459 · 访谈中段现场画面（Dylan Patel / Nathan Lambert / Lex Fridman）">
  <figcaption>现场实景：<strong>Lex Fridman Podcast #459 · 访谈中段现场画面（Dylan Patel / Nathan Lambert / Lex Fridman）</strong></figcaption>
</figure>

**Lex Fridman** `[02:31:58]`: There&#8217;s a general concern that models get censored by the companies that deploy them. So, one case where we&#8217;ve seen that, and maybe censorship is one word, alignment maybe via RLHF or some other way is another word. So we saw that with black Nazi image generation with Gemini. As you mentioned, we also see that with Chinese models refusing to answer what happened in June 4th, 1989, at Tiananmen Square, so how can this be avoided? And maybe can you just in general talk about how this happens, and how can it be avoided.

> **译**：Lex Fridman：大家普遍有一种担忧，即模型会被部署它们的科技公司审查。我们见证过的一个例子是——“审查”算是一个词，通过 RLHF 或其他方式进行“对齐”也许是另一个词。我们在 Gemini 生成“黑人纳粹”图像事件中看到了这一点。正如你所提到的，我们也看到中国模型拒绝回答 1989 年 6 月 4 日天安门广场发生了什么。那么，这该如何避免呢？或许你可以总体谈谈这是如何发生的，以及又该如何避免。

**Nathan Lambert** `[02:32:39]`: You gave multiple examples. There&#8217;s probably a few things to keep in mind here. One is the Tiananmen Square factual knowledge. How does that get embedded into the models? Two is the Gemini, what you call the black Nazi incident, which is when Gemini as a system had this extra thing put into it that dramatically changed the behavior, and then, three is what most people would call general alignment, RLHF post-training. Each of these have very different scopes in how they&#8217;re applied. If you&#8217;re just to look at the model weights in order to audit specific facts is extremely hard. You have to Chrome through the pre-training data and look at all of this, and then that&#8217;s terabytes of files and look for very specific words or hints of the words-

> **译**：Nathan Lambert：你列举了多个例子。这里大概有几点需要牢记：第一，关于天安门广场的事实性知识是如何嵌入到模型中的？第二，Gemini 的所谓“黑人纳粹”事件，也就是当时 Gemini 作为一个系统被加入了一些额外的东西，从而极大地改变了其行为；第三，则是大多数人所说的一般性对齐，即 RLHF 后训练。这些应用场景的范围截然不同。如果仅仅为了审计特定的事实而去检查模型权重，那是极其困难的。你必须在预训练数据中大海捞针，查看所有这些海量文件，搜寻非常特定的词汇或词汇暗示——

**Lex Fridman** `[02:33:32]`: So, one way to say it is that you can insert censorship or alignment at various stages in the pipeline, and what you refer to now is at the very beginning of the data selection.

> **译**：Lex Fridman：所以换句话说，你可以在整个管线的各个阶段注入审查或对齐，而你刚才提到的正是在数据选择的最开始阶段。

**Nathan Lambert** `[02:33:42]`: So, if you want to get rid of facts in a model, you have to do it at every stage, you have to do it at the pre-training. So most people think that pre-training is where most of the knowledge is put into the model, and then you can elicit and move that in different ways, whether through post-training or whether through systems afterwards.

> **译**：Nathan Lambert：因此，如果你想抹去模型中的某些事实，你就必须在每个阶段都这样做，你必须在预训练阶段就动手。大多数人认为，预训练阶段是将绝大部分知识注入模型的时候，然后你可以通过后训练或后续的系统来引导和调整这些知识。

**Dylan Patel** `[02:33:58]`: This is where the whole hacking models comes from. GPT will not tell you how to make anthrax, but if you try really, really hard, you can eventually get it to tell you about anthrax because they didn&#8217;t filter it from the pre-training data set, right?

> **译**：Dylan Patel：这就是所有所谓“破解模型”的由来。GPT 不会告诉你如何制造炭疽，但如果你非常非常努力地尝试，最终还是能让它告诉你关于炭疽的信息，因为他们在预训练数据集中并没有把它过滤掉，对吧？

**Lex Fridman** `[02:34:12]`: But by the way, removing facts has such a ominous dark feel to it.

> **译**：Lex Fridman：但话说回来，“移除事实”这种说法听起来有一种不祥的阴暗感。

**Nathan Lambert** `[02:34:18]`: I almost think it&#8217;s practically impossible because you effectively have to remove them from the internet. You&#8217;re taking on a-

> **译**：Nathan Lambert：我甚至觉得这在实践中是不可能的，因为你实际上必须把它们从互联网上彻底抹去。你这是在承担一桩——

**Lex Fridman** `[02:34:25]`: Did they remove the mm-thing from the subreddits? The mmmm.

> **译**：Lex Fridman：他们把 Reddit 子版块里的那个“mm”东西删了吗？那个 mmmm。

**Nathan Lambert** `[02:34:29]`: It gets filtered out. You have quality filters, which are small language models that look at a document and tell you how good is this text? Is it close to a Wikipedia article? Which is a good thing that we want language models to be able to imitate.

> **译**：Nathan Lambert：它会被过滤掉。你有质量过滤器，那是一些小型语言模型，它们会查看文档并告诉你这段文本有多好？它接近维基百科的文章吗？这是我们希望语言模型能够模仿的良好特质。

**Lex Fridman** `[02:34:42]`: So, couldn&#8217;t you do a small language model that filter mentions at Tiananmen Square in the data?

> **译**：Lex Fridman：那难道你不能用一个小语言模型来过滤数据中提到天安门广场的内容吗？

**Nathan Lambert** `[02:34:47]`: Yes. But is it going to catch word play, or encoded language?

> **译**：Nathan Lambert：可以。但它能捕捉到双关语或加密语言吗？

**Dylan Patel** `[02:34:51]`: People have been meaning on games and other stuff how to say things that don&#8217;t say Tiananmen Square, so there&#8217;s always different ways to do it. Hey, the internet as a whole does tend to just have a slight left bias because it&#8217;s always been richer, more affluent, younger people on the internet relative to the rest of the population, so there is already inherently a slight left bias on the internet. And so, how do you filter things that are this complicated? And some of these can be factual, non-factual, but Tiananmen Square is obviously the example of a factual, but it gets a lot harder when you&#8217;re talking about aligning to a ideal. And so Grok, for example, Elon&#8217;s tried really hard to make the model not be super PC and woke, but the best way to do pre-training is to throw the whole freaking internet at it, and then later figure out. But then, at the end of the day, the model at its core now still has some of these ideals. You still ingested Reddit/r/Politics, which is probably the largest political discussion board on the world that&#8217;s freely available to scrape. And guess what? That&#8217;s left-leaning. And so there are some aspects that you just can&#8217;t censor unless you try really, really, really, really, really hard.

> **译**：Dylan Patel：人们一直在游戏和其他内容中琢磨如何用不直接说“天安门广场”的方式来表达，所以总会有各种不同的方法来做到这一点。嘿，整个互联网确实往往带有一点微弱的左翼倾向，因为相对于总人口而言，互联网上一直都是更富裕、更富有、更年轻的人群，所以互联网本身就天然存在轻微的左翼偏见。那么，你该如何过滤如此复杂的内容呢？其中有些内容可能是事实，有些则不是，但天安门广场显然是事实的一个例子。而当你谈论向某种理想对齐时，事情就变得更加困难了。因此，以 Grok 为例，埃隆费了很大力气让模型不要显得过于政治正确和“觉醒”（woke），但进行预训练最好的方法就是把整个互联网狂风暴雨般地塞给它，然后再在后期进行调整。但到头来，该模型的核心现在仍然保留着其中某些理想。你依然摄入了 Reddit 的 r/Politics，这可能是世界上最大、可供自由抓取的公开政治讨论板。你猜怎么着？那是偏左的。因此，除非你非常、非常、非常、非常、非常努力地去尝试，否则有些方面你是无法审查掉的。

**Lex Fridman** `[02:36:05]`: So the base model will always have some TDS, Trump Derangement Syndrome, because it&#8217;s trained so much.

> **译**：Lex Fridman：所以基础模型总会带有某种 TDS（特朗普精神错乱综合征），因为它接受了如此大量的训练。

**Nathan Lambert** `[02:36:11]`: It&#8217;ll have the ability to express it.

> **译**：Nathan Lambert：它将具备表达它的能力。

**Dylan Patel** `[02:36:12]`: But what if-

> **译**：Dylan Patel：但如果——

**Lex Fridman** `[02:36:15]`: There&#8217;s a wide representation in the data.

> **译**：Lex Fridman：数据中存在广泛的代表性。

**Nathan Lambert** `[02:36:18]`: This is what happens. It&#8217;s a lot of what is called post-training. It&#8217;s a series of techniques to get the model on rails of a really specific behavior.

> **译**：Nathan Lambert：这就是发生的情况。很大程度上被称为后训练（post-training）。这是一系列旨在让模型遵循非常特定行为准则的技术。

**Dylan Patel** `[02:36:29]`: You also have the ingested data of Twitter or Reddit/r/The_Donald, which is also super pro-Trump. And then you have fascist subreddits, or you have communist subreddits. So, the model in pre-training ingests everything. It has no worldview. Now, it does have some skew because more of the text is skewed a certain way, which is general slight left, but also somewhat intellectual, somewhat&#8230;. It&#8217;s just the general internet is a certain way. And then, as Nathan&#8217;s about to describe eloquently, you can elicit certain things out.

> **译**：Dylan Patel：你还会摄取 Twitter 或 Reddit 上 /r/The_Donald 等极其支持特朗普的数据，此外还有法西斯主义的 Subreddit，或者共产主义的 Subreddit。因此，模型在预训练阶段会摄取所有内容。它没有世界观。不过它确实存在一些偏差，因为更多的文本会呈现某种特定的倾斜，通常是整体稍微偏左，但也带有一定的知识分子色彩，某种程度上……这就是普通互联网本来面貌的体现。然后，正如 Nathan 接下来将 eloquently 阐述的那样，你可以把某些特定的东西引导出来。

**Nathan Lambert** `[02:37:03]`: And there&#8217;s a lot of history here, so we can go through multiple examples, and what happened. Llama 2 was a launch that the phrase, &#8220;too much RLFH,&#8221; or &#8220;too much safety&#8221; was just&#8230; That was the whole narrative after Llama 2&#8217;s chat models released. And the examples are things like you would ask Llama 2 chat, &#8220;How do you kill a Python process?&#8221; And it would say, &#8220;I can&#8217;t talk about killing because that&#8217;s a bad thing.&#8221; And anyone that is trying to design an AI model will probably agree that that&#8217;s just like an eh-model. You messed up a bit on the training there.

> **译**：Nathan Lambert：这里有很多历史背景，我们可以通过多个例子来看看发生了什么。Llama 2 的发布让“RLHF 过度”或“安全过度”这个短语红遍大江南北。这就是 Llama 2 的对话模型发布后的整体舆论风向。具体的例子比如，你会问 Llama 2 对话模型：“如何终止一个 Python 进程？”它会回答：“我不能谈论终止（killing），因为这是一个不好的行为。”任何试图设计 AI 模型的人大概都会同意，这简直就是一个“呃……”的模型。你在那里的训练上有点搞砸了。

**** `[02:37:34]`: I don&#8217;t think they meant to do this, but this was in the model weight, so it didn&#8217;t necessarily be&#8230; There&#8217;s things called system prompts, which are when you&#8217;re querying a model. It&#8217;s a piece of text that is shown to the model but not to the user. So, a fun example is your system prompt could be, &#8220;Talk like a pirate,&#8221; so no matter what the user says to the model, it&#8217;ll respond like a pirate. In practice, what they are is, &#8220;You&#8217;re a helpful assistant. You should break down problems. If you don&#8217;t know about something, don&#8217;t tell them your date cutoff is this. Today&#8217;s date is this.&#8221; It&#8217;s a lot of really useful context for how can you answer a question well.

**Lex Fridman** `[02:38:09]`: And Anthropic publishes their system prompt.

> **译**：Lex Fridman：而且 Anthropic 还公开了他们的系统提示词。

**Nathan Lambert** `[02:38:11]`: Yes, which I think is great. And there&#8217;s a lot of research that goes into this. And one of your previous guests, Amanda Askell, is probably the most knowledgeable person, at least in the combination of execution and sharing, she&#8217;s the person that should talk about system prompts and character of models.

> **译**：Nathan Lambert：是的，我认为这很棒。这里面包含了大量的研究。你之前的嘉宾 Amanda Askell 可能是最懂行的人，至少在执行与分享的结合上，她就是那个最应该谈论系统提示词和模型性格的人。

**Lex Fridman** `[02:38:26]`: And then people should read these system prompts because you&#8217;re trying to nudge sometimes through extreme politeness the model to be a certain way.

> **译**：Lex Fridman：所以大家应该去读读这些系统提示词，因为你有时会试图通过极端礼貌的措辞来引导模型表现出某种特定的方式。

**Nathan Lambert** `[02:38:36]`: And you could use this for bad things. We&#8217;ve done tests, which is, &#8220;What if I tell the model to be a dumb model,&#8221; which evaluation scores go down and it&#8217;s like we&#8217;ll have this behavior where it could sometimes say, &#8220;Oh, I&#8217;m supposed to be dumb.&#8221; And sometimes it doesn&#8217;t affect math abilities as much, but something like if you&#8217;re trying&#8230; It&#8217;s just the quality of a human judgment would drop through the floor.

> **译**：Nathan Lambert：你也可以用它来做坏事。我们做过测试，比如：“如果我告诉模型它是一个笨蛋模型会怎样？”评估分数会下降，它会表现出有时会说：“哦，我应该是个笨蛋。”有时它对数学能力的影响没那么大，但如果你想……人类判断力的质量就会直接跌入谷底。

**** `[02:38:58]`: Let&#8217;s go back to post-training specifically RLHF around Llama 2. It was too much safety prioritization was baked into the model weights. This makes you refuse things in a really annoying way for users. It&#8217;s not great. It caused a lot of awareness to be attached to RLHF that it makes the models dumb-

**Dylan Patel** `[02:39:18]`: And it stigmatized the word.

> **译**：Dylan Patel：这给这个词打上了污名化的标签。

**Nathan Lambert** `[02:39:19]`: It did in AI culture. And as the techniques have evolved, that&#8217;s no longer the case where all of these labs have very fine-grained control over what they get out of the models through techniques like RLHF.

> **译**：Nathan Lambert：在 AI 文化中的确如此。随着技术的演进，情况已经不再如此了，现在所有这些实验室都可以通过 RLHF 等技术，对从模型中获得的内容进行非常细粒度的控制。

**Dylan Patel** `[02:39:30]`: Although different labs are definitely different levels. On one end of the spectrum is Google, and then maybe OpenAI does less, and Anthropic does less. And then on the other end of the spectrum is like xAI. But they all have different forms of RLHF trying to make them a certain way.

> **译**：Dylan Patel：尽管不同实验室的程度确实有所不同。光谱的一端是谷歌，然后可能是 OpenAI 做的少一些，Anthropic 也是。而在光谱的另一端则是像 xAI 这样的公司。不过它们都有各自不同形式的 RLHF，试图让模型呈现某种特定的形态。

**Nathan Lambert** `[02:39:47]`: And the important thing to say is that no matter how you want the model to behave, these RLHF and preference-tuning techniques also improve performance. So, on things like math evals and code evals, there is something innate to these, what is called contrastive loss functions. We could start to get into RL here. We don&#8217;t really need to. RLHF also boosts performance on anything from a chat task, to a math problem, to a code problem, so it is becoming a much more useful tool to these labs.

> **译**：Nathan Lambert：需要说明的重要一点是，无论你希望模型如何表现，这些 RLHF 和偏好对齐技术同时也能提升性能。因此，在数学评测和代码评测等任务中，这些被称为对比损失函数（contrastive loss functions）的技术有着某种内在的优势。我们可以开始探讨强化学习（RL）了，不过其实也没必要。RLHF 还能全面提升从对话任务、数学问题到代码问题的各项性能，因此它正在成为这些实验室更有用的工具。

**** `[02:40:16]`: So this takes us through the arc of&#8230; We&#8217;ve talked about pre-training, hard to get rid of things. We&#8217;ve talked about post-training and how post-training&#8230; You can mess it up. It&#8217;s a complex multifaceted optimization with 10 to 100 person teams converging at one artifact. It&#8217;s really easy to not do it perfectly.

**** `[02:40:32]`: And then there&#8217;s the third case, which is what we talked about Gemini. The thing that was about Gemini is this was a served product where Google has their internal model weights. They&#8217;ve done all these processes that we talked about, and in the served product, what came out after this was that they had a prompt that they were rewriting user queries to boost diversity or something. And this just made it&#8230; The outputs were just blatantly wrong. It was some sort of organizational failure that had this prompt in that position, and I think Google executives probably have owned this. I don&#8217;t pay that attention, that detail, but it was just a mess-up in execution that led to this ridiculous thing, but at the system level, the model weights might have been fine.

**Lex Fridman** `[02:41:09]`: So, at the very end of the pipeline there was a rewriting.

> **译**：Lex Fridman：所以，在整个流程的最末端，存在一个重写（rewriting）的过程。

**Nathan Lambert** `[02:41:12]`: To something like a system prompt. It was like the system prompt, or what is called in industry is, you rewrite prompts. So especially, for image models, if you&#8217;re using Dall-E or ChatGPT can generate you an image. You&#8217;ll say, &#8220;Draw me a beautiful car.&#8221; With these leading image models, they benefit from highly descriptive prompts. So what would happen is if you do that on ChatGPT, a language model behind the scenes will rewrite the prompt, say, &#8220;Make this more descriptive,&#8221; and then that is passed to the image model. So prompt rewriting is something that is used at multiple levels of industry, and it&#8217;s used effectively for image models. And the Gemini example is just a failed execution.

> **译**：Nathan Lambert：类似于系统提示词。它就像是系统提示词，或者在业界被称为提示词重写。特别是对于图像模型，如果你在使用 DALL-E 或 ChatGPT 生成图像时，你会说：“帮我画一辆漂亮的汽车。”在使用这些领先的图像模型时，它们受益于高度描述性的提示词。因此，如果你在 ChatGPT 上这么做，幕后的大语言模型就会重写提示词，比如：“让这段描述更加详细”，然后将其传递给图像模型。所以提示词重写在业界的多个层级都在使用，并且在图像模型中得到了有效的应用。而 Gemini 的例子则纯粹是一次失败的执行。

**Lex Fridman** `[02:41:52]`: Big philosophical question here with RLHF. So, to generalize, where is human input, human in the loop, human data the most useful at the current stage?

> **译**：Lex Fridman：这里有一个关于 RLHF 的重大哲学问题。那么，泛化来看，在现阶段，人类输入、人在回路（human in the loop）以及人类数据究竟在哪个环节最有用？

**Nathan Lambert** `[02:42:06]`: For the past few years, the highest cost human data has been in these preferences, which is comparing, I would say, highest cost and highest total usage, so a lot of money has gone to these pairwise comparisons where you have two model outputs and a human is comparing between the two of them. In earlier years, there was a lot of this instruction tuning data, so creating highly specific examples to something like a Reddit question to a domain that you care about. Language models used to struggle on math and code, so you would pay experts in math and code to come up with questions and write detailed answers that were used to train the models.

> **译**：Nathan Lambert：在过去几年里，成本最高的人类数据一直是这些偏好数据，也就是我所说的成本最高、总用量最大的部分——大量的资金投入到了成对比较（pairwise comparisons）中，即给定两个模型的输出，由人类在两者之间进行偏好比较。在早期，有大量这种指令微调数据，也就是针对 Reddit 问题或你关心的领域创建高度特定的示例。大语言模型过去在数学和代码方面表现挣扎，因此你会花钱请数学和代码领域的专家来提出问题并撰写详细的答案，以此来训练模型。

**** `[02:42:43]`: Now, it is the case that there are many model options that are way better than humans at writing detailed and eloquent answers for things like model and code. So they talked about this with the Llama 3 release, where they switched to using Llama 3, 4, or 5B to write their answers for math and code. But they, in their paper, talk about how they use extensive human preference data, which is something that they haven&#8217;t gotten AIs to replace. There are other techniques in industry, like constitutional AI, where you use human data for preferences and AI for preferences, and I expect the AI part to scale faster than the human part. But among the research that we have access to is that humans are in this kind of preference loop.

**Lex Fridman** `[02:43:25]`: So, as reasoning becomes bigger and bigger and bigger, as we said, where&#8217;s the role of humans in that?

> **译**：Lex Fridman：那么，随着推理（reasoning）变得越来越重要，人类在其中的角色又在哪里呢？

**Nathan Lambert** `[02:43:31]`: It&#8217;s even less prevalent. The remarkable thing about these reasoning results and especially the DeepSeek-R1 paper, is this result that they call DeepSeek-R1-0, which is they took one of these pre-trained models, they took DeepSeek-V3-Base, and then they do this reinforcement learning optimization on verifiable questions or verifiable rewards for a lot of questions and a lot of training. And these reasoning behaviors emerge naturally. So these things like, &#8220;Wait, let me see. Wait, let me check this. Oh, that might be a mistake.&#8221; And they emerge from only having questions and answers. And when you&#8217;re using the model, the part that you look at is the completion. So in this case, all of that just emerges from this large-scale RL training and that model, which the weights are available, has no human preferences added into the post-training.

> **译**：Nathan Lambert：它的作用甚至变得更不普遍了。这些推理结果，尤其是 DeepSeek-R1 论文中最引人注目的地方，在于他们称之为 DeepSeek-R1-0 的成果——他们拿其中一个预训练模型（即 DeepSeek-V3-Base），然后在大量问题和海量训练中，针对可验证的问题或可验证的奖励来进行这种强化学习优化。这种推理行为便自然涌现了。比如那些：“等等，我看看。等等，我检查一下。哦，这可能是个错误。”这些行为仅仅通过问答就涌现出来了。当你使用模型时，你所看到的那部分就是模型的输出（completion）。因此在这个大规模 RL 训练下，所有这些能力都是自然涌现出来的，并且该模型的权重是开源的，其后训练中并未加入任何人类偏好。

**** `[02:44:20]`: The DeepSeek-R1-Full model has some of this human preference tuning, this RLHF, after the reasoning stage. But the very remarkable thing is that you can get these reasoning behaviors, and it&#8217;s very unlikely that there&#8217;s humans writing out reasoning chains. It&#8217;s very unlikely that they somehow hacked OpenAI and they got access to OpenAI o-1&#8217;s reasoning chains. It&#8217;s something about the pre-trained language models and this RL training where you reward the model for getting the question right, and therefore it&#8217;s trying multiple solutions and it emerges this chain of thought.

## Andrej Karpathy and magic of RL

**Lex Fridman** `[02:44:52]`: This might be a good place to mention the eloquent and the insightful tweet of the great and the powerful Andrej Karpathy. I think he had a bunch of thoughts, but one of them, &#8220;Last thought. Not sure if this is obvious. You know something profound is coming when you&#8217;re saying it&#8217;s not sure if it&#8217;s obvious. There are two major types of learning in both children and in deep learning. There&#8217;s one, imitation learning, watch and repeat i.e. pre-training, supervised fine-tuning, and two, trial-and-error learning, reinforcement learning.

> **译**：Lex Fridman：这也许是一个提到那位伟大而强大的 Andrej Karpathy 那篇精彩且发人深省的推文的好地方。我想他有很多想法，其中之一是：“最后一点。不确定这是否显而易见。当你觉得不确定这是否显而易见时，就知道有深刻的事情要发生了。在儿童和深度学习中，主要有两种学习类型。第一种是模仿学习，即观察并重复，也就是预训练、监督微调；第二种是试错学习，即强化学习。”

**** `[02:45:25]`: My favorite simple example is AlphaGo. One, is learning by imitating expert players. Two, is reinforcement learning to win the game. Almost every single shocking result of deep learning and the source of all magic is always two.

**** `[02:45:40]`: Two is significantly more powerful. Two is what surprises you. Two is when the paddle learns to hit the ball behind the blocks in Breakout. Two is when AlphaGo beats even Lee Sedol. And two is the &#8220;aha moment&#8221; when the DeepSeek or o1, et cetera, discovers that it works well to reevaluate your assumptions, backtrack, try something else, et cetera.

**** `[02:46:04]`: It&#8217;s the solving strategies you see this model use in its chain of thought. It&#8217;s how it goes back and forth thinking to itself. These thoughts are emergent. Three exclamation points. And this is actually seriously incredible, impressive, and new, and is publicly available and documented.

**** `[02:46:24]`: The model could never learn this with the imitation because the cognition of the model and the cognition of the human labeler is different. The human would never know to correctly annotate these kinds of solving strategies and what they should even look like. They have to be discovered during reinforcement learning as empirically and statistically useful towards the final outcome.&#8221;

**** `[02:46:45]`: Anyway, the AlphaZero metaphor analogy here. Can you speak to that? The magic of the chain of thought that he&#8217;s referring to.

**Nathan Lambert** `[02:46:54]`: I think it&#8217;s good to recap AlphaGo and AlphaZero because it plays nicely with these analogies between imitation learning and learning from scratch. So AlphaGo, the beginning of the process was learning from humans, where they started the first&#8230; This is the first expert-level Go player or chess player in DeepMind series of models, where they had some human data. And then, why it is called AlphaZero, is that there was zero human data in the loop, and that changed to AlphaZero made a model that was dramatically more powerful for DeepMind. So this remove of the human prior, the human inductive bias, makes the final system far more powerful. This we mentioned bitter lesson hours ago, and this is all aligned with this.

> **译**：Nathan Lambert：我认为回顾一下 AlphaGo 和 AlphaZero 非常好，因为这与模仿学习和从零开始学习之间的类比非常契合。因此，AlphaGo 的整个过程开始于向人类学习，他们开始了最初的……这是 DeepMind 系列模型中的第一个专家级围棋或国际象棋玩家，当时他们拥有一些人类数据。后来，之所以叫 AlphaZero，是因为循环中完全没有人类数据，这转变为 AlphaZero 为 DeepMind 创造了一个强大得多的模型。因此，这种移除人类先验、人类归纳偏置的做法，使得最终的系统变得远为强大。我们几小时前提到了痛苦的这一切都与之相符。

**** `[02:47:35]`: And then there&#8217;s been a lot of discussion in language models. This is not new. This goes back to the whole Q-Star rumors, which if you piece together the pieces, is probably the start of OpenAI figuring out its o1 stuff when last year in November, the Q-Star rumors came out, there&#8217;s a lot of intellectual drive to know when is something like this going to happen with language models? Because we know these models are so powerful, and we know it has been so successful in the past. And it is a reasonable analogy that this new type of reinforcement learning training for reasoning models is when the doors open to this. We don&#8217;t yet have the equivalent of turn 37, which is the famous turn where the DeepMind&#8217;s AI playing Go&#8217;s, dumped Lee Sedol completely. We don&#8217;t have something that&#8217;s that level of focal point, but that doesn&#8217;t mean that the approach to technology is different, and the impact of the general training it&#8217;s still incredibly new.

**Lex Fridman** `[02:48:32]`: What do you think that point would be? What would be move 37 for Chain of Thought for reasoning?

> **译**：Lex Fridman：你认为那个转折点会是什么？思维链（Chain of Thought）推理的第 37 手会是什么？

**Nathan Lambert** `[02:48:37]`: Scientific discovery, like when you use this sort of reasoning problem in it? Just something we fully don&#8217;t expect.

> **译**：Nathan Lambert：科学发现，比如当你在此类推理问题中运用这种能力时？就是某种我们完全意想不到的事情。

**Dylan Patel** `[02:48:43]`: I think it&#8217;s actually probably simpler than that. It&#8217;s probably something related to computer use or robotics rather than science discovery. Because the important aspect here is models take so much data to learn. They&#8217;re not sample efficient. Trillions. They take the entire web, over 10 trillion tokens to train on. This would take a human thousands of years to read. A human does not&#8230; And humans know most of the stuff, a lot of the stuff models know better than it, right? Humans are way, way, way more sample efficient. That is because of the self-play, right? How does a baby learn what its body is as it sticks its foot in its mouth and it says, &#8220;Oh, this is my body, right?&#8221; It sticks its hand in its mouth and it calibrates its touch on its fingers with the most sensitive touch thing on its tongue is how babies learn and it&#8217;s just self-play over and over and over and over again.

> **译**：Dylan Patel：我认为这其实可能比那还要简单。它可能更倾向于与计算机使用或机器人技术相关，而不是科学发现。因为这里的一个重要方面是，模型学习需要大量的数据。它们的样本效率并不高。要数以万亿计。它们吸收了整个互联网，需要超过 10 万亿个 token 来进行训练。这需要人类花上几千年才能阅读完。人类不会……而且人类知道其中的大部分内容，模型知道的很多东西甚至比人类还要好，对吧？人类的样本效率要高得多、多、多。这是因为自我对弈，对吧？一个婴儿把脚塞进嘴里时是如何认识自己的身体的，它会说：“哦，这就是我的身体，对吧？”它把手塞进嘴里，并用舌头上最敏感的触觉部位来校准手指的触觉，这就是婴儿学习的方式，这仅仅是一次又一次、一次又一次的自我对弈。

**** `[02:49:37]`: And now we have something that is similar to that with these verifiable proofs, whether it&#8217;s a unit testing code or a mathematical verifiable task, generate many traces of reasoning and keep branching them out, keep branching them out, and then check at the end, hey, which one actually has the right answer? Most of them are wrong. Great. These are the few that are right. Maybe we use some sort of reward model outside of this to select even the best one to preference, as well. But now you&#8217;ve started to get better and better at these benchmarks. And so you&#8217;ve seen over the last six months a skyrocketing in a lot of different benchmarks.

**Nathan Lambert** `[02:50:11]`: All math and code benchmarks were pretty much solved except for frontier math, which is designed to be almost questions that aren&#8217;t practical to most people. They&#8217;re exam-level, open math problem-type things. So it&#8217;s like on the math problems that are somewhat reasonable, which is somewhat complicated word problems or coding problems, is just what Dylan is saying.

> **译**：Nathan Lambert：所有的数学和代码基准测试基本上都已经得到了解决，除了 FrontierMath 之外，它旨在提出对大多数人来说几乎不切实际的问题。它们是考试级别的、开放式数学问题类型的东西。所以就像在那些稍微合理的数学问题上，也就是稍微复杂的应用题或编程问题上，这正符合 Dylan 刚才所说的那样。

**Dylan Patel** `[02:50:32]`: So the thing here is that these are only with the verifiable tasks. Earlier showed an example of the really interesting, like what happens when Chain of Thought is to a non-verifiable thing. It&#8217;s just like a human chatting, thinking about what&#8217;s novel for humans, a unique thought. But this task and form of training only works when it&#8217;s verifiable. And from here, the thought is, okay, we can continue to scale this current training method by increasing the number of verifiable tasks. In math and coding&#8230; Coding probably has a lot more to go. Math has a lot less to go in terms of what are verifiable things. Can I create a solver that then I generate trajectories toward or reasoning traces towards, and then prune the ones that don&#8217;t work, and keep the ones that do work? Well, those are going to be solved pretty quickly. But even if you&#8217;ve solved math, you have not actually created intelligence.

> **译**：Dylan Patel：所以这里的关键在于，这些仅仅局限于可验证的任务。刚才展示了一个非常有趣的例子，即当思维链应用于不可验证的事情时会发生什么。这就像人类在聊天，思考对人类来说什么是新颖的东西、独特的想法。但这种任务和训练形式只有在可验证时才有效。从这里开始，人们的思路是，好吧，我们可以通过增加可验证任务的数量来继续扩展当前的训练方法。在数学和编程领域……编程可能还有很大的发展空间。就什么是可验证的事物而言，数学的发展空间要小得多。我能否创建一个求解器，然后为之生成轨迹或推理轨迹，接着剪枝掉那些不管用的，并保留那些管用的？嗯，这些很快就会被解决。但即使你解决了数学问题，你实际上也没有创造出真正的智能。

**** `[02:51:22]`: And so this is where I think the aha moment of computer use or robotics will come in because now you have a sandbox or a playground that is infinitely verifiable. Messing around on the internet. There are so many actions that you can do that are verifiable. It&#8217;ll start off with log into a website, create an account, click a button here, blah, blah, blah. But it&#8217;ll then get to the point where it&#8217;s, &#8220;Hey, go do a task on Tasker,&#8221; or whatever, all these various task websites. &#8220;Hey, go get hundreds of likes,&#8221; and it&#8217;s going to fail. It&#8217;s going to spawn hundreds of accounts. It&#8217;s going to fail on most of them, but this one got to a thousand. Great. Now, you&#8217;ve reached the verifiable thing, and you just keep iterating this loop over and over. And same with robotics. That&#8217;s where you have an infinite playground of tasks like, &#8220;Hey, did I put the ball in the bucket,&#8221; all the way to like, &#8220;Oh, did I build a car?&#8221;

**** `[02:52:10]`: There&#8217;s a whole trajectory to speed run or what models can do. But at some point, I truly think that we&#8217;ll spawn models, and initially, all the training will be in sandboxes, but then, at some point, the language model pre-training is going to be dwarfed by what is this reinforcement learning&#8230; You&#8217;ll pre-train a multimodal model that can see, that can read, that can write, blah, blah, blah, whatever, vision, audio, et cetera. But then you&#8217;ll have it play in a sandbox infinitely, and figure out math, figure out code, figure out navigating the web, figure out operating a robot arm. And then it&#8217;ll learn so much. And the aha moment will be when this is available to then create something that&#8217;s not good, right? Oh, cool. Part of it was figuring out how to use the web. Now, all of a sudden, it&#8217;s figured out really well how to just get hundreds of thousands of followers that are real and real engagement on Twitter because, all of a sudden, this is one of the things that are verifiable.

**Lex Fridman** `[02:53:02]`: And maybe not just engagement, but make money.

> **译**：Lex Fridman：也许不仅仅是参与度，还要能赚钱。

**Dylan Patel** `[02:53:05]`: Yes.

> **译**：Dylan Patel：是的。

**Lex Fridman** `[02:53:07]`: That could be the thing where almost fully automated, it makes $10 million by being an influencer, selling a product, creating the product. And I&#8217;m not referring to a hype product, but an actual product or like, &#8220;Holy, shit, this thing created a business. It&#8217;s running it. It&#8217;s the face of the business,&#8221; that kind of thing. Or maybe a number one song. It creates the whole infrastructure required to create the song, to be the influencer that represents that song, that kind of thing. And makes a lot of them. That could be the&#8230; Our culture respects money in that kind of way.

> **译**：Lex Fridman：那可能会成为这样一种情况：它几乎完全实现自动化，通过当网红、卖产品、创造产品来赚取 1000 万美元。我指的不是那种靠炒作出来的产品，而是一个真实的产品，或者像，“天哪，这玩意儿居然自己创办了一家公司，还在运营它，它就是这家公司的门面，”诸如此类。或者甚至是一首冠军单曲。它构建了创作这首歌所需的全部基础设施，成为了代表这首歌的网红，诸如此类。而且它能创造很多这样的成果。这可能就是……我们的文化正是以这种方式尊重金钱的。

**Dylan Patel** `[02:53:07]`: And it&#8217;s verifiable, right?

> **译**：Dylan Patel：而且它是可验证的，对吧？

**Lex Fridman** `[02:53:44]`: It&#8217;s verifiable, right?

> **译**：Lex Fridman：它是可验证的，对吧？

**Dylan Patel** `[02:53:47]`: The bank account can&#8217;t lie.

> **译**：Dylan Patel：银行账户是不会撒谎的。

**Lex Fridman** `[02:53:48]`: Exactly.

> **译**：Lex Fridman：没错。

**Nathan Lambert** `[02:53:49]`: There&#8217;s surprising evidence that once you&#8217;ve set up the ways of collecting the verifiable domain that this can work. There&#8217;s been a lot of research before this R-1 on math problems, and they approach math with language models just by increasing the number of samples, so you can just try again and again and again. And you look at the amount of times that the language models get it right, and what we see is that even very bad models get it right sometimes. And the whole idea behind reinforcement learning is that you can learn from very sparse rewards.

> **译**：Nathan Lambert：有惊人的证据表明，一旦你建立好了收集可验证领域的方法，这种方法就能奏效。在这篇 R1 论文之前，针对数学问题已经有了很多研究，他们仅通过增加样本数量的方法，让语言模型来处理数学问题，这样你就可以一遍又一遍地尝试。你看看语言模型答对的次数，我们发现即使是非常糟糕的模型有时也能答对。强化学习背后的整个核心理念就是，你可以从非常稀疏的奖励中进行学习。

**** `[02:54:22]`: The space of language and the space of tokens, whether you&#8217;re generating language or tasks or robot is so big that you might say that&#8230; The tokenizer for a language model can be like 200,000 things, so at each step, it can sample from that big of a space. So if it can generate a bit of a signal that it can climb onto, that&#8217;s what the whole field of RL is around, is learning from sparse rewards. And the same thing has played out in math, where it&#8217;s very weak models that sometimes generate answers where you see research already that you can boost their math scores, you can do this RL training for math, it might not be as effective, but if you take a 1 billion parameter model, so something 600 times smaller than DeepSeek, you can boost its grade school&#8230;

**Nathan Lambert** `[02:55:00]`: &#8230; something 600 times smaller than DeepSeek, you can boost its grade school math scores very directly with a small amount of this training. So, it&#8217;s not to say that this is coming soon. Setting up the verification domains is extremely hard and there&#8217;s a lot of nuance in this, but there are some basic things that we have seen before where it&#8217;s at least expectable that there&#8217;s a domain and there&#8217;s a chance that this works.

> **译**：Nathan Lambert：……一个比 DeepSeek 小 600 倍的模型，你可以通过少量的这种训练，非常直接地提升它的小学数学成绩。所以，这并不是说这种方法马上就能实现。建立验证领域极其困难，其中包含许多细微差别，但我们以前见过一些基本的东西，至少让人有理由期待存在这样一个领域，并且这种方法有成功的可能。

## OpenAI o3-mini vs DeepSeek r1

**Lex Fridman** `[02:55:23]`: All right. So, we have fun things happening in real time. This is a good opportunity to talk about other reasoning models, o1, o3, just now OpenAI, as perhaps expected, released o3-mini. What are we expecting from the different flavors? Can you just lay out the different flavors of the o models and from Gemini, the reasoning model?

> **译**：Lex Fridman：好的。那么，现实中正在发生一些有趣的事情。这是一个讨论其他推理模型的绝佳机会，比如 o1、o3，正如大家可能预期的那样，OpenAI 刚刚发布了 o3-mini。我们对不同版本有什么期待？你能简单梳理一下 o 系列的不同版本，以及来自 Gemini 的推理模型吗？

**Nathan Lambert** `[02:55:47]`: Something I would say about these reasoning models is we talked a lot about reasoning training on math and code. And what is done is that you have the base model we&#8217;ve talked about a lot on the internet, you do this large scale reasoning training with reinforcement learning, and then what the DeepSeek paper detailed in this R1 paper, which for me is one of the big open questions on how do you do this, is that they did reasoning heavy, but very standard post-training techniques after the large scale reasoning RL. So they did the same things with a form of instruction tuning through rejection sampling, which is essentially heavily filtered instruction tuning with some reward models. And then they did this RLHF, but they made it math heavy.

> **译**：Nathan Lambert：关于这些推理模型，我想说的一点是，我们之前讨论了很多关于在数学和代码上进行推理训练的内容。其做法是：你拥有我们在互联网上讨论过很多次的基模型，然后通过强化学习进行大规模的推理训练，接着——正如 DeepSeek 在这篇 R1 论文中所详细阐述的那样，对我来说，关于如何做到这一点，这是最大的未解之谜之一——他们在进行大规模推理强化学习之后，采用了非常标准的后训练技术，且极度侧重于推理。所以他们做了与通过拒绝采样进行指令微调类似的事情，这本质上是经过高度过滤的指令微调，并结合了一些奖励模型。然后他们进行了 RLHF，但使其更加侧重于数学。

**** `[02:56:27]`: So, some of this transfer, we looked at this philosophical example early on. One of the big open questions is, how much does this transfer? If we bring in domains after the reasoning training, are all the models going to become eloquent writers by reasoning? Is this philosophy stuff going to be open? We don&#8217;t know in the research of how much this will transfer. There&#8217;s other things about how we can make soft verifiers and things like this, but there is more training after reasoning, which makes it easier to use these reasoning models. And that&#8217;s what we&#8217;re using right now. So if we&#8217;re going to talk about o3-mini and o1, these have gone through these extra techniques that are designed for human preferences after being trained to elicit reasoning.

**Dylan Patel** `[02:57:06]`: I think one of the things that people are ignoring is Google&#8217;s Gemini Flash Thinking is both cheaper than R1 and better, and they released it in the beginning of December-

> **译**：Dylan Patel：我认为人们忽视的一点是，谷歌的 Gemini Flash Thinking 不仅比 R1 更便宜，而且更好，他们在 12 月初发布了它——

**Nathan Lambert** `[02:57:17]`: And nobody&#8217;s talking about it.

> **译**：Nathan Lambert：而且根本没人讨论它。

**Dylan Patel** `[02:57:18]`: No one cares-

> **译**：Dylan Patel：根本没人关心——

**Nathan Lambert** `[02:57:18]`: It has a different flavor to it. Its behavior is less expressive than something like o1 or it has fewer tracks than it is on. Qwen released a model last fall, QwQ, which was their preview reasoning model, and DeepSeek had R1-Lite last fall, where these models kind of felt like they&#8217;re on rails where they really, really only can do math and code and o1, it can answer anything. It might not be perfect for some tasks, but it&#8217;s flexible, it has some richness to it, and this is kind of the art of is a model a little bit undercooked? It&#8217;s good to get a model out the door, but it&#8217;s hard to gauge and it takes a lot of taste to be like, is this a full-fledged model? Can I use this for everything? They&#8217;re probably more similar for math and code.

> **译**：它的风格有点不同。它的行为不如 o1 那样富有表现力，或者说它所走的代码轨道较少。Qwen（通义千问）去年秋天发布了一个模型 QwQ，这是他们的预览版推理模型；DeepSeek 去年秋天也有 R1-Lite。这些模型给人的感觉就像是戴着镣铐跳舞，它们真的只能做数学和代码，而 o1 可以回答任何问题。对于某些任务它可能不是完美的，但它很灵活，具有某种丰富性。这就是模型是否有点“火候欠佳”的艺术：把模型推向市场固然是好事，但很难评估，而且需要极高的审美才能判断这是否是一个成熟的模型、能否用于所有场景。在数学和代码方面，它们可能更相似。

**** `[02:58:04]`: My quick read is that Gemini Flash is not trained the same way as o1, but taking an existing training stack, adding reasoning to it, so taking a more normal training stack and adding reasoning to it, and I&#8217;m sure they&#8217;re going to have more. I mean they&#8217;ve done quick releases on Gemini Flash, reasoning, and this is the second version from the holidays. It&#8217;s evolving fast and it takes longer to make this training stack where you&#8217;re doing this large scale RL-

**Dylan Patel** `[02:58:32]`: Ask it the same question from earlier, the one about the-

> **译**：用刚才那个问题问它，就是关于那个……

**Nathan Lambert** `[02:58:35]`: The human nature.

> **译**：关于人类本性的那个。

**Dylan Patel** `[02:58:37]`: Yeah.

> **译**：对。

**Lex Fridman** `[02:58:38]`: What was the human nature one?

> **译**：人类本性的那个问题是什么来着？

**Nathan Lambert** `[02:58:39]`: Why I can ramble about this so much is that we&#8217;ve been working on this at AI Tube before o1 was fully available to everyone and before R1, which is essentially using this RL training for fine-tuning. We use this in our Tülu series of models and you can elicit the same behaviors where you say weight and such on, but it&#8217;s so late in the training process that this kind of reasoning expression is much lighter. So there&#8217;s essentially a gradation and just how much of this RL training you put into it determines how the output looks.

> **译**：我之所以能对此侃侃而谈，是因为我们在 AI Tube 就在研究这个，当时 o1 还没有全面对所有人开放，R1 也是如此——本质上这就是将强化学习（RL）训练用于微调。我们在 Tülu 系列模型中就使用了这种方法，你可以引出相同的行为，比如强调权重等等，但由于它在训练流程中的介入时间太晚，这种推理表达要轻得多。所以本质上存在一个渐变过程，你投入多少这种强化学习训练，决定了输出的表现形态。

**Lex Fridman** `[02:59:13]`: So, we&#8217;re now using Gemini 2.0 Flash Thinking Experimental 121.

> **译**：所以，我们现在使用的是 Gemini 2.0 Flash Thinking Experimental 121。

**Nathan Lambert** `[02:59:20]`: It summarized the problem as humans self-domesticated apes.

> **译**：它把这个问题概括为：人类是自我驯化的类人猿。

**Lex Fridman** `[02:59:28]`: Okay. All right. So, wait, is this reviewing the reasoning? Here&#8217;s why this is a novel. Okay.

> **译**：好吧。行。等等，这是在回顾推理过程吗？这就是为什么它很有新意的地方。好吧。

**Dylan Patel** `[02:59:33]`: You can click to expand.

> **译**：你可以点击展开。

**Nathan Lambert** `[02:59:35]`: Oh, yeah, click to expand.

> **译**：哦，对，点击展开。

**Lex Fridman** `[02:59:36]`: Okay. Analyze the request. Novel is the keyword.

> **译**：好吧。分析请求。“新颖”是关键词。

**Nathan Lambert** `[02:59:41]`: See how it just looks a little different? It looks like a normal output.

> **译**：看它看起来是不是有点不一样？它看起来就像一个普通的输出。

**Lex Fridman** `[02:59:45]`: Yeah. I mean in some sense, it&#8217;s better structured. It makes more sense. And-

> **译**：对。我的意思是，从某种意义上说，它的结构更好。它更有道理，而且——

**Dylan Patel** `[02:59:50]`: Oh, and it latched onto human and then it went into organisms and&#8230; Oh, wow.

> **译**：哦，它抓住了“人类”，然后延伸到了生物……哦，哇。

**Lex Fridman** `[02:59:56]`: Apex Predator. Focus on domestication. Apply domestication to humans. Explore the idea of self-domestication.

> **译**：顶级掠食者。专注于驯化。将驯化应用于人类。探索自我驯化的概念。

**Nathan Lambert** `[03:00:05]`: Not good, not good.

> **译**：不行，不行。

**Lex Fridman** `[03:00:07]`: Where is this going? Refine, articulate the insight. Greater facial expressiveness and communication ability, yes. Plasticity and adaptability, yes. Dependence on social groups, yes. All right. And self-critique, refine further. Wow. Is this truly novel? Is it well-supported? So on and so forth. And the insight it&#8217;s getting at is humans are not just social animals but profoundly self-domesticated apes. And this self-domestication is the key to understanding our unique cognitive and social abilities. Self-domesticated apes. Self-domesticated-

> **译**：这要走向何方？提炼，阐明见解。更强的面部表现力和沟通能力，是的。可塑性和适应性，是的。对社会群体的依赖，是的。好了。还有自我批判，进一步提炼。哇。这真的是新颖的吗？它有充分的支撑吗？诸如此类。它得出的见解是，人类不仅仅是社会性动物，更是深度自我驯化的类人猿，而这种自我驯化是理解我们独特的认知和社会能力的关键。自我驯化的类人猿。自我驯化的……

**Nathan Lambert** `[03:00:46]`: I prefer the DeepSeek response.

> **译**：我更喜欢 DeepSeek 的回应。

**Lex Fridman** `[03:00:49]`: I mean it&#8217;s novel. The insight is novel. I mean that&#8217;s like a good book title; Self-Domesticated Apes. There could be a case made for that. I mean, yeah, it&#8217;s cool and it&#8217;s revealing the reasoning. It&#8217;s magical. It&#8217;s magical. This is really powerful.

> **译**：我的意思是它很有新意。这个见解很新颖。我的意思是这就像一个很好的书名：《自我驯化的类人猿》。这完全说得通。我的意思是，是的，这很酷，而且它展现了推理过程。这太神奇了。太神奇了。这真的很强大。

**** `[03:01:08]`: Hello, everyone, this is Lex with a quick intermission recorded after the podcast since we&#8217;ve reviewed responses from DeepSeek R1 and Gemini Flash 2.0 Thinking during this conversation, I thought at this moment it would be nice to insert myself quickly doing the same for OpenAI o1-pro and o3-mini with the same prompt. The prompt being, give one truly novel insight about humans. And I thought I would, in general, give my vibe check and vibe based anecdotal report on my own experiences with the new o3-mini model now that I got a chance to spend many hours with it in different kinds of context and applications.

**** `[03:01:55]`: So, I would probably categorize this question as let&#8217;s say open- ended philosophical question. And in particular, the emphasis on novelty I think is a nice way to test one of the capabilities of the model, which is come up with something that makes you pause and almost surprise you with brilliance.

**** `[03:02:16]`: So that said, my general review after running each of the models on this question a bunch of times is that o1-pro consistently gave brilliant answers, ones that gave me pause and made me think, both cutting in its insight and just really nicely phrased with wit, with clarity, with nuance over and over, consistently generating the best answers. After that is R1, which was less consistent, but again, delivered brilliance. Gemini Flash 2.0 Thinking was third and last was o3-mini actually. It often gave quite a generic answer, at least to my particular sensibilities. That said, in a bunch of other applications that I tested for brainstorming purposes, it actually worked extremely well and often outperformed R1. But on this open-ended philosophical question, it did consistently worse.

**** `[03:03:17]`: Now another important element for each of these models is how the reasoning is presented. DeepSeek R1 shows the full chain of thought tokens, which I personally just love. For these open-ended philosophical questions, it&#8217;s really, really interesting to see the model think through it, but really also just stepping back, me as a person who appreciates intelligence and reasoning and reflection, reading these kind of chain of thought raw tokens of R1, there&#8217;s something genuinely beautiful about observing the path of deliberation in an intelligent system. I think we don&#8217;t always have that explicitly laid out for us humans. So, to see it in another intelligence system, the nonlinearity of it akin to the Ulysses, Finnegans Wake by James Joyce. It&#8217;s just beautiful to watch.

**** `[03:04:09]`: Anyways, we discussed in the episode DeepSeek R1 talked about humans being able to convert selfish desires into cooperative systems by collectively pretending abstract rules like money laws and rights are real. And these shared hallucinations act as games where competition is secretly redirected to benefit the group turning conflict into society&#8217;s fuel. Gemini 2.0 Flash Thinking said, &#8220;Humans are not just social animals but self-domesticated apes. And this self domestication is the key to understanding our unique cognitive and social abilities.&#8221;

**** `[03:04:45]`: Now, it&#8217;s important to say that the chain of thought there was really interesting. It was looking through the entire evolution of life on earth considering apex predators and considering how from that, we ended up to where we are. I think that domestication by choice is a really interesting angle. Again, it&#8217;s one of those things when somebody presents a different angle on a seemingly obvious thing, it just makes me smile. And the same with DeepSeek R1, that these hallucinations of money laws and rights and us collectively pretending like it&#8217;s real and we play games with them that look like competition when secretly we&#8217;re just cooperating with each other and that is the fuel of progress. Beautifully put.

**** `[03:05:31]`: Now, OpenAI o1-pro consistently, over and over delivered bangers. I can go through many of them, but the first one was, &#8220;Humans are the only species that turns raw materials into symbolic resources. Then uses those symbols to reorganize the very materials that came from creating a closed feedback loop between meaning and matter.&#8221; Here, I just ran it again. Banger after banger, I&#8217;m telling you. &#8220;Humans are unique among known species in that they simultaneously rewrite two layers of reality; the external world and their own private mental landscapes. And then merge these two rewritten layers into a continuous personal narrative that feels objectively true.&#8221; Feels true. This is poetry.

**** `[03:06:19]`: Okay. And then o3-mini high, for me, was smart, fast actually, and kind of generic. Never quite got there for me. So here&#8217;s the first one I got from o3-mini, &#8220;Humans are not fixed beings, but rather ongoing narratives, dynamic stories that we continuously write, edit, and reinterpret. This narrative plasticity is more than just memory or self-reflection. It&#8217;s an intrinsic cognitive process that acts like an internal error correction system. It allows us to adapt our identities and values over time in response to new experiences, challenges, and social contexts.&#8221; Now, it almost sneaks up to something approximating cutting insight with narrative plasticity in quotes. But then it goes back to the generic. I don&#8217;t know.

**** `[03:07:10]`: All of these models are incredible for different reasons. There&#8217;s a lot of concerns as we discussed in this episode, but there&#8217;s a lot of reasons to be excited as well. And I&#8217;ve probably spoken for too long. I am severely sleep-deprived, borderline delirious. So hopefully some of this made sense. And now, dear friends, back to the episode.

**Dylan Patel** `[03:07:36]`: I think to Nathan&#8217;s point, when you look at the reasoning models, to me, even when I used R1 versus o1, there was that sort of rough edges around the corner feeling. And Flash Thinking earlier, I didn&#8217;t use this version, but the one from December, and it definitely had that rough edges around the corner feeling where it&#8217;s just not fleshed out in as many ways. Sure, they added math and coding capabilities via these verifiers in RL, but it feels like they lost something in certain areas. And o1 is worse performing than Chat in many areas as well, to be clear-

> **译**：我想正如 Nathan 所说，当你审视这些推理模型时，对我来说，即使在我使用 R1 对比 o1 时，也能感受到那种粗糙生硬的感觉。还有之前的 Flash Thinking，虽然我用的不是这个版本，而是 12 月份的那版，它确实有一种没有经过全方位精雕细琢的粗糙感。当然，他们通过强化学习中的这些验证器增加了数学和编程能力，但感觉他们在某些领域有所失。而且坦白讲，在许多领域 o1 的表现也比 Chat 要差——

**Nathan Lambert** `[03:08:15]`: Not by a lot.

> **译**：没有差很多。

**Dylan Patel** `[03:08:15]`: Not by a lot though, right? And R1 definitely felt to me like it was worse than V3 in certain areas, like doing this RL expressed and learned a lot, but then it weakened in other areas. And so I think that&#8217;s one of the big differences between these models and what one offers. And then OpenAI has o1-pro, and what they did with o3, which is also very unique, is that they stacked search on top of chain of thought. And so chain of thought is one thing where it&#8217;s one chain, it backtracks, goes back and forth, but how they solved the ARC-AGI challenge was not just the chain of thought, it was also sampling many times, i.e., running them in parallel and then selecting.

> **译**：不过确实没有差很多，对吧？而且在我看来，R1 在某些领域确实感觉不如 V3，比如这种强化学习表达和学习了很多东西，但在其他方面却变弱了。所以我认为这是这些模型与 o1 所提供功能之间的主要区别之一。然后 OpenAI 还有 o1-pro，以及他们在 o3 上所做的事情——这也是非常独特的——他们在思维链（chain of thought）之上叠加了搜索。所以思维链是一回事，它是一个链条，会回溯、来回调整，但他们解决 ARC-AGI 挑战的方式不仅仅是思维链，还包括多次采样，即并行运行然后进行选择。

**Nathan Lambert** `[03:08:58]`: Is running in parallel actually search? Because I don&#8217;t know if we have the full information on how o1-pro works. So, I don&#8217;t have enough information-

> **译**：并行运行实际上就是搜索吗？因为我不知道我们是否掌握了 o1-pro 工作原理的全部信息。所以，我没有足够的信息……

**Dylan Patel** `[03:09:05]`: Agreed.

> **译**：同意。

**Nathan Lambert** `[03:09:05]`: &#8230; to confidently say that it is search.

> **译**：……来自信地断言这就是搜索。

**Dylan Patel** `[03:09:07]`: It is parallel samples.

> **译**：它是并行采样。

**Nathan Lambert** `[03:09:08]`: Yeah. And then what.

> **译**：对。然后呢。

**Dylan Patel** `[03:09:09]`: And then it selects something.

> **译**：然后它选择某个结果。

**Nathan Lambert** `[03:09:10]`: And we don&#8217;t know what the selection function is. The reason why we&#8217;re debating is because since o1 was announced, there&#8217;s been a lot of interest in techniques called Monte Carlo Tree Search, which is where you will break down the chain of thought into intermediate steps. We haven&#8217;t defined chain of thought. Chain of thought is from a paper from years ago where you introduced the idea to ask a language model that at the time was much less easy to use, you would say, &#8220;Let&#8217;s verify step by step,&#8221; and it would induce the model to do this bulleted list of steps. Chain of thought is now almost a default in models where if you ask it a math question, you don&#8217;t need to tell it to think step by step. And the idea with Monte Carlo Tree Search is that you would take an intermediate point in that train, do some sort of expansion, spend more compute, and then select the right one. That&#8217;s a very complex form of search that has been used in things like MuZero and AlphaZero, potentially. I know MuZero does this.

> **译**：而我们并不知道选择函数是什么。我们之所以在争论，是因为自从 o1 发布以来，人们对被称为“蒙特卡洛树搜索”（Monte Carlo Tree Search）的技术产生了浓厚的兴趣，即将思维链分解为中间步骤。我们还没有定义思维链。思维链源于多年前的一篇论文，当时你引入了一种想法：要求一个当时远没有那么好用的语言模型说“让我们一步步验证”，从而引导模型输出这种带项目符号的步骤列表。现在，思维链在模型中几乎成了默认设置，如果你问它一个数学问题，你不需要告诉它一步步思考。而蒙特卡洛树搜索的想法是，你可以在那个训练轨迹中取一个中间点，进行某种扩展，消耗更多的计算资源，然后选择正确的那一个。这是一种非常复杂的搜索形式，可能曾用于 MuZero 和 AlphaZero 等系统中。我知道 MuZero 是这样做的。

**Dylan Patel** `[03:10:01]`: Another form of search is just asking five different people and then taking the majority answer. There&#8217;s a variety of, it could be complicated, it could be simple. We don&#8217;t know what it is, just that they are not just issuing one chain of thought in sequence. They&#8217;re launching many in parallel and in the ARC-AGI, they launched a thousand in parallel for the one that really shocked everyone that beat the benchmark was they would launch a thousand in parallel and then they would get the right answer like 80% of the time or 70% of the time, 90 maybe even. Whereas if they just launched one, it was like 30%.

> **译**：另一种形式的搜索就是问五个不同的人，然后采纳多数人的答案。方法多种多样，可能很复杂，也可能很简单。我们不知道具体是什么，只知道它们不仅仅是按顺序生成单一的思维链。它们是并行启动许多个思维链，而在 ARC-AGI 中，让每个人都感到震惊、打破基准的那次测试中，他们并行启动了一千个，然后有大约 80% 或 70%、甚至可能是 90% 的概率得到正确答案。而如果他们只启动一个，成功率大概只有 30%。

**Nathan Lambert** `[03:10:33]`: There are many extensions to this. I would say the simplest one is that our language models to date have been designed to give the right answer the highest percentage of the time in one response. And we are now opening the door to different ways of running inference on our models in which we need to reevaluate many parts of the training process, which normally opens the door to more progress, but we don&#8217;t know if OpenAI changed a lot or if just sampling more and multiple choice is what they&#8217;re doing or if it&#8217;s something more complex, but they changed the training and they know that the inference mode is going to be different.

> **译**：Nathan Lambert：有很多对此的延伸。我想最简单的一个说法是，我们迄今为止的语言模型被设计为在单次响应中以最高概率给出正确答案。而现在我们正在为模型打开运行推理的新途径，我们需要重新评估训练过程的许多部分，这通常会带来更多进展，但我们不知道 OpenAI 是否做了很大改变，还是他们只是在进行更多的采样和多项选择，抑或是更复杂的事情，但他们确实改变了训练，并且他们知道推理模式将会不同。

**Lex Fridman** `[03:11:07]`: So we&#8217;re talking about o1-pro, $200 a month and they&#8217;re losing money. The thing that we&#8217;re referring to, this fascinating exploration of the test time compute space, is that actually possible? Do we have enough compute for that? Does the financials make sense?

> **译**：Lex Fridman：所以我们在讨论 o1-pro，每月 200 美元而且他们还在赔钱。我们所指的这种对测试时计算空间的迷人探索，这真的可能吗？我们有足够的算力吗？财务上说得通吗？

**Dylan Patel** `[03:11:27]`: So the fantastic thing is, and it&#8217;s in the thing that I pulled up earlier, but the cost for GPT-3 has plummeted if you scroll up just a few images, I think. The important thing about, hey, is cost a limiting factor here? My view is that we&#8217;ll have really awesome intelligence, like AGI, before we have it permeate throughout the economy. And this is sort of why that reason is. GPT-3 was trained in what? 2020? 2021? And the cost for running inference on it was $60, $70 per million tokens, which was the cost per intelligence was ridiculous. Now as we scaled forward two years, we&#8217;ve had a 1200X reduction in cost to achieve the same level of intelligence as GPT-3.

> **译**：Dylan Patel：所以最美妙的事情是——我刚才调出的资料里也有——如果你往上滚动几张图片，GPT-3 的成本已经大幅暴跌了。关于“成本会成为这里的限制因素吗？”我的看法是，我们会在成本渗透到整个经济之前，就拥有真正惊人的智能，比如 AGI。这就是原因所在。GPT-3 是在什么时候训练的？2020 年？2021 年？当时运行推理的成本是每百万 token 60 美元、70 美元，单位智能的成本简直荒谬。现在，随着我们向前推进两年，实现与 GPT-3 相同水平智能的成本已经降低了 1200 倍。

**Lex Fridman** `[03:12:15]`: So here on the x-axis is time over just a couple of years, and on the y-axis is log scale dollars to run inference on a million tokens.

> **译**：Lex Fridman：所以这里的 x 轴是仅仅几年间的时间，y 轴是对数坐标下运行百万 token 推理的美元成本。

**Nathan Lambert** `[03:12:27]`: Yeah, it&#8217;s dollar to million.

> **译**：Nathan Lambert：对，就是每百万美元成本。

**Lex Fridman** `[03:12:30]`: So you have just a linear decline on log scale from GPT-3 through 3.5 to Lama-

> **译**：Lex Fridman：所以从 GPT-3 到 3.5 再到 Llama，在对数坐标上呈现出一条线性的下降趋势……

**Dylan Patel** `[03:12:37]`: It&#8217;s like five cents or something like that now, right? Versus $60, 1200X, that&#8217;s not the exact numbers, but it&#8217;s 1200X, I remember that number, is humongous cost per intelligence. Now, the freak out over DeepSeek is, &#8220;Oh my god, they made it so cheap.&#8221; It&#8217;s like actually, if you look at this trend line, they&#8217;re not below the trend line first of all, at least for GPT-3, right? They are the first to hit it, which is a big deal, but they&#8217;re not below the trend line as far as GPT-3. Now we have GPT-4, what&#8217;s going to happen with these reasoning capabilities? It&#8217;s a mix of architectural innovations, it&#8217;s a mix of better data, and it&#8217;s going to be better training techniques and all of these better inference systems, better hardware going from each generation of GPU to new generations or ASICs.

> **译**：Dylan Patel：现在大概是五美分左右吧？相比之下，60 美元下降了 1200 倍，虽然这不是精确数字，但 1200 倍是我记得的数字，单位智能的成本极其巨大。现在，大家对 DeepSeek 的恐慌在于：“噢天哪，他们把它变得太便宜了。”但实际上，如果你看看这条趋势线，首先，他们并没有低于趋势线，至少对 GPT-3 来说是这样，对吧？他们是第一批达到这一水平的，这确实意义重大就 GPT-3 而言。现在我们有了 GPT-4，这些推理能力将会怎样？这是架构创新、更好数据、更好训练技术以及所有这些更好的推理系统、从每一代 GPU 到新一代 GPU 或 ASIC 的更好硬件的混合体。

**** `[03:13:22]`: Everything is going to take this cost curve down and down and down and down. And then can I just spawn a thousand different LLMs to create a task and then pick from one of them? Or whatever search technique, I want, a Tree, Monte Carlo Tree Search, maybe it gets that complicated, maybe it doesn&#8217;t because it&#8217;s too complicated to actually scale. Who knows? Better lesson, right?

**** `[03:13:43]`: The question is, I think, when not if, because the rate of progress is so fast. Nine months ago, Dario said nine months ago the cost to train an inference was this, and now we&#8217;re much better than this and DeepSeek is much better than this. And that cost curve for GPT-4, which was also roughly $60 per million tokens when it launched, has already fallen to $2 or so. And we&#8217;re going to get it down to cents probably for GPT-4 quality. And then that&#8217;s the base for the reasoning models like o1 that we have today and o1-pro is spawning multiple and o3 and so on and so forth, these search techniques, too expensive today, but they will get cheaper and that&#8217;s what&#8217;s going to unlock the intelligence.

## NVIDIA

**Lex Fridman** `[03:14:31]`: So, it&#8217;ll get cheaper and cheaper and cheaper. The big DeepSeek R1 release freaked everybody out because of the cheaper. One of the manifestations of that is NVIDIA stock plummeted. Can you explain what happened? And also just explain this moment and if NVIDIA is going to keep winning.

> **译**：Lex Fridman：所以，它会变得越来越便宜。DeepSeek R1 的重大发布让每个人都感到恐慌，原因就在于它的便宜。其中的一个表现就是英伟达股价暴跌。你能解释一下发生了什么吗？顺便也解释一下这个时刻，以及英伟达是否会继续获胜。

**Nathan Lambert** `[03:14:52]`: We are both NVIDIA bulls here, I would say. And in some ways, the market response is reasonable. NVIDIA&#8217;s biggest customers in the US are major tech companies and they&#8217;re spending a ton on AI. And if a simple interpretation of DeepSeek is you can get really good models without spending as much on AI. So in that capacity it&#8217;s like, &#8220;Oh, maybe these big tech companies won&#8217;t need to spend as much in AI and go down.&#8221;

> **译**：Nathan Lambert：我们俩在这里都是英伟达的多头。在某种程度上，市场的反应是合情合理的。英伟达在美国最大的客户是各大科技公司，他们在人工智能上花费巨资。如果对 DeepSeek 的一种简单理解是：你不用在人工智能上花那么多钱就能获得非常好的模型。所以在这种情况下，就会觉得：“哦，也许这些大科技公司不需要在人工智能上花那么多钱了，股价会下跌。”

**** `[03:15:18]`: The actual thing that happened is much more complex where there&#8217;s social factors, where there&#8217;s the rising in the app store, the social contagion that is happening. And then I think some of it is just like, I don&#8217;t trade, I don&#8217;t know anything about financial markets, but it builds up over the weekend, the social pressure, where it&#8217;s like if it was during the week and there was multiple days of trading when this was really becoming, but it comes on the weekend and then everybody wants to sell, and then that is a social contagion.

**Dylan Patel** `[03:15:43]`: I think, and there were a lot of false narratives, which is like, &#8220;Hey, these guys are spending billions on models,&#8221; and they&#8217;re not spending billions on models. No one spent more than a billion dollars on a model that&#8217;s released publicly. GPT-4 was a couple hundred million and then they&#8217;ve reduced the cost with 4o, 4 Turbo, 4o, right? But billion dollar model runs are coming and this concludes pre-training and post-training, right? And then the other number is like, &#8220;Hey, DeepSeek didn&#8217;t include everything.&#8221; They didn&#8217;t include a lot of the cost goes to research and all this sort of stuff. A lot of the cost goes to inference. A lot of the cost goes to post-training. None of these things were factored. Research, salaries, all these things are counted in the &#8220;billions of dollars&#8221; that OpenAI is spending, but they weren&#8217;t counted in the, &#8220;Hey, $6 million, $5 million that DeepSeek spent.&#8221;

> **译**：Dylan Patel：我认为，当时有很多虚假的叙事，比如：“嘿，这些人花了几十亿美元在模型上，”而实际上他们并没有在模型上花几十亿美元。没有人花超过十亿美元在一个公开发布的模型上。GPT-4 花了数亿美元，然后他们通过 4o、4 Turbo、4o 降低了成本，对吧？但是数十亿美元的模型训练正在到来，这包括预训练和后训练，对吧？然后另一个数字是：“嘿，DeepSeek 没有把所有东西都算进去。”他们没有把大量用于研发及类似事情的成本计算在内。很大一部分成本用于推理。很大一部分成本用于后训练。所有这些都没有被考虑在内。研发、薪资，所有这些都被算进了 OpenAI 花费的“数十亿美元”里，但它们没有被算进 DeepSeek 花费的“600 万美元、500 万美元”里。

**** `[03:16:27]`: So, there&#8217;s a bit of misunderstanding of what these numbers are, and then there&#8217;s also an element of&#8230; NVIDIA has just been a straight line up and there&#8217;s been so many different narratives that have been trying to push down NVIDIA. I don&#8217;t say push down NVIDIA stock. Everyone is looking for a reason to sell or to be worried. It was Blackwell delays, right? Their GPU, every two weeks there&#8217;s a new report about their GPUs being delayed. There&#8217;s the whole thing about scaling laws ending, right? It&#8217;s so ironic-

**Nathan Lambert** `[03:16:57]`: It lasted a month.

> **译**：Nathan Lambert：这持续了一个月。

**Dylan Patel** `[03:17:00]`: It was literally just, &#8220;Hey, models aren&#8217;t getting better.&#8221; They&#8217;re just not getting better. There&#8217;s no reason to spend more, pre-training scaling is dead. And then it&#8217;s like o1, o3, right?

> **译**：Dylan Patel：这简直就是：“嘿，模型没有变好。”它们就是没有变好。没有理由花更多的钱，预训练规模化已经死了。然后就是 o1、o3，对吧？

**Nathan Lambert** `[03:17:10]`: R1.

> **译**：Nathan Lambert：R1。

**Dylan Patel** `[03:17:11]`: R1, right? And now it&#8217;s like, &#8220;Wait, models, they&#8217;re progressing too fast. Slow down the progress, stop spending on GPUs.&#8221; But the funniest thing I think that comes out of this is Jevons paradox is true. AWS pricing for H100s has gone up over the last couple of weeks, since a little bit after Christmas, since V3 was launched, AWS H100 pricing has gone up. H200s are almost out of stock everywhere because H200 has more memory and therefore R1 wants that chip over H100, right?

> **译**：Dylan Patel：R1，对吧？现在则是：“等等，模型，它们进步太快了。放慢进度，停止在 GPU 上的支出。”但我觉得其中最搞笑的事情是，杰文斯悖论是真的。自从圣诞节后不久、V3 发布以来，AWS 对 H100 的定价在过去几周里一直在上涨，AWS 的 H100 定价已经上涨了。H200 几乎在所有地方都售罄了，因为 H200 拥有更多内存，因此 R1 比 H100 更想要这款芯片，对吧？

**Nathan Lambert** `[03:17:43]`: We were trying to get GPUs on a short notice this week for a demo and it wasn&#8217;t that easy. We were trying to get just 16 or 32 H100s for demo and it was not very easy.

> **译**：Nathan Lambert：我们这周临时想为一次演示获取一些 GPU，结果并不那么容易。我们只是想弄到 16 或 32 个 H100 来做演示，这并不是非常容易。

**Lex Fridman** `[03:17:51]`: So for people who don&#8217;t know, Jevons paradox is when the efficiency goes up, somehow magically, counter intuitively, the total resource consumption goes up as well.

> **译**：Lex Fridman：所以对于那些不知道的人来说，杰文斯悖论是指当效率提高时，不知何故神奇地、反直觉地，资源的总消耗量也随之上升。

**Dylan Patel** `[03:18:03]`: And semiconductors is 50 years of Moore&#8217;s law, every two years half the cost, double the transistors, just like clockwork and it&#8217;s slowed down obviously, but the semiconductor industry has gone up the whole time. It&#8217;s been wavy, right? There&#8217;s obviously cycles and stuff and I don&#8217;t expect AI to be any different. There&#8217;s going to be ebbs and flows, but in AI, it&#8217;s just playing out at an insane timescale. It was 2X every two years, this is 1200X in like three years. So it&#8217;s like the scale of improvement is hard to wrap your head around.

> **译**：Dylan Patel：半导体经历了 50 年的摩尔定律，每两年成本减半，晶体管数量翻倍，就像钟表一样规律。当然，它的速度放缓了，但半导体行业一直在增长。它一直是波动的，对吧？显然存在周期之类的东西，我不指望人工智能会有所不同。会有起伏，但在人工智能中，它正以一种疯狂的时间尺度上演。以前是每两年翻一番，而这在三年左右的时间里实现了 1200 倍的增长。所以这种改进的规模让人难以想象。

**Lex Fridman** `[03:18:34]`: Yeah. I was confused because to me, NVIDIA stock on that should have gone up, but maybe it went down because there&#8217;s suspicion of foul play on the side of China, something like this. But if you just look purely at the actual principles at play here, it&#8217;s obvious. Yeah, the Jevons paradox-

> **译**：Lex Fridman：是的。我之前很困惑，因为在我看来，英伟达的股票本该因此上涨，但它下跌可能是因为怀疑中国方面有不当行为，诸如此类的事情。但如果你纯粹从这里发挥作用的实际原则来看，这是显而易见的。是的，杰文斯悖论——

## GPU smuggling

**Nathan Lambert** `[03:18:53]`: The more progress that AI makes or the higher the derivative of AI progress is, especially because NVIDIA&#8217;s in the best place, the higher the derivative is, the sooner the market&#8217;s going to be bigger and expanding and NVIDIA&#8217;s the only one that does everything reliably right now.

> **译**：Nathan Lambert：人工智能取得的进展越多，或者人工智能进展的导数越高，特别是考虑到英伟达处于最佳位置，导数越高，市场规模就会越快地扩大，而英伟达是目前唯一一家能够可靠地做好所有事情的公司。

**Lex Fridman** `[03:19:07]`: Yeah, because it&#8217;s not like an NVIDIA competitor arose. It&#8217;s another company that&#8217;s using NVIDIA-

> **译**：Lex Fridman：是的，因为并不是冒出了一个英伟达的竞争对手。是另一家公司在使用英伟达——

**Nathan Lambert** `[03:19:14]`: Who historically has been a large NVIDIA customer.

> **译**：Nathan Lambert：而它历史上一直是英伟达的大客户。

**Dylan Patel** `[03:19:18]`: And has press releases about them cheering about being China&#8217;s biggest NVIDIA customer, right?

> **译**：Dylan Patel：而且他们还发新闻稿，欢呼雀跃自己成了中国最大的英伟达客户，对吧？

**Lex Fridman** `[03:19:23]`: Yeah. I mean-

> **译**：Lex Fridman：对。我是说——

**Dylan Patel** `[03:19:25]`: Obviously they&#8217;ve quieted down, but I think that&#8217;s another element of it is that they don&#8217;t want to say how many GPUs they have because hey, yes, they have H800s, yes, they have H20s, they also have some H100s, right? Which were smuggled in.

> **译**：Dylan Patel：显然他们现在低调多了，但我认为这也是其中的一个因素，那就是他们不想透露自己到底有多少GPU，因为嘿，没错，他们有H800，没错，他们有H20，他们还有一些H100，对吧？这些都是走私进来的。

**Lex Fridman** `[03:19:37]`: Can you speak to that, to the smuggling? What&#8217;s the scale of smuggling that&#8217;s feasible for a nation state to do for companies? Is it possible to-

> **译**：Lex Fridman：你能谈谈这个吗，关于走私？对于一个国家或者企业来说，可行的走私规模到底有多大？有没有可能……

**Dylan Patel** `[03:19:47]`: I think there&#8217;s a few angles of &#8220;smuggling&#8221; here, right? One is ByteDance, arguably is the largest smuggler of GPUs for China. China&#8217;s not supposed to have GPUs. ByteDance has over 500,000 GPUs. Why? Because they&#8217;re all rented from companies around the world. They rent from Oracle, they rent from Google, they rent from all these, and a bunch of smaller cloud companies too, right? All the &#8220;neoClouds&#8221; of the world. They rent so, so many GPUs. They also buy a bunch. And they do this for mostly what Meta does, right? Serving TikTok, right? Serving next best-

> **译**：Dylan Patel：我认为这里面有几个关于“走私”的角度，对吧？其中一个角度是，字节跳动可以说是中国最大的GPU走私者。中国本来是不应该拥有这些GPU的。字节跳动拥有超过50万个GPU。为什么？因为它们全都是从世界各地的主机厂那里租来的。他们从甲骨文租，从谷歌租，从所有这些公司租，还从一大堆小型云服务商那里租，对吧？也就是世界上所有的“新云（neoClouds）”公司。他们租了数量极其庞大的GPU。他们也买了一批。他们这样做，基本上就像Meta做的那样，对吧？为了服务TikTok，对吧？为了服务下一个最好的——

**Nathan Lambert** `[03:20:17]`: Separate discussion.

> **译**：Nathan Lambert：这是另一个话题了。

**Dylan Patel** `[03:20:18]`: Same as Meta, right? To be clear, today, that&#8217;s the use, right? And it&#8217;s a valid use, right? Hack the dopamine circuit. Now, that&#8217;s theoretically now very much restricted with the AI diffusion rules, which happened in the last week of the Biden admin, and Trump admin looks like they&#8217;re going to keep them, which limits allies even, like Singapore, which Singapore is 20%, 30% of NVIDIA&#8217;s revenue, but Singapore&#8217;s had a memoratorium on not building data centers for 15 years because they don&#8217;t have enough power. So, where are they going?

> **译**：Dylan Patel：和Meta一样，对吧？说实话，如今它们的用途就是这个，对吧？而且这是一个合理的用途，对吧？操纵多巴胺回路。现在，从理论上讲，随着拜登政府最后一周出台的AI扩散规则，这种情况受到了极大的限制，而且特朗普政府看起来也打算保留这些规则。这就限制了连新加坡这样的盟友——新加坡占了英伟达收入的20%、30%，但新加坡已经有15年暂停建设数据中心了，因为他们没有足够的电力。所以，他们要去哪里呢？

**Nathan Lambert** `[03:20:50]`: Oh my God.

> **译**：Nathan Lambert：天哪。

**Dylan Patel** `[03:20:51]`: I&#8217;m not claiming they&#8217;re all going to China, but a portion, many are going to Malaysia, including Microsoft and Oracle have big data centers in Malaysia. They&#8217;re going all over Southeast Asia probably, India as well. There&#8217;s stuff routing, but the diffusion rules are very de facto, like you can only buy this many GPUs from this country and you can only rent a cluster this large to companies that are Chinese. They&#8217;re very explicit on trying to stop smuggling.

> **译**：Dylan Patel：我并不是说它们全都会去中国，但有一部分，很多都去了马来西亚，包括微软和甲骨文在马来西亚都有大型数据中心。它们可能去了整个东南亚的各个地方，印度也是如此。有些物资在被路由传输，但扩散规则实际上非常明确，比如你只能从某个国家买这么多GPU，而且你只能向中国公司出租这么大集群的GPU。它们在试图阻止走私方面非常明确。

**** `[03:21:15]`: And a big chunk of it was, hey, random company buys 16 servers, ships them to China. There&#8217;s actually, I saw a photo from someone in the semiconductor industry who leads a team for networking chips that competes with NVIDIA, and he sent a photo of a guy checking into a first class United flight from San Francisco to Shanghai or Shenzhen with a super micro box that was this big, which can only contain GPUs, right? And he was booking first class because think about it, 3K to 5K for your first class ticket, server costs $240,000 in the US, $250,000, you sell it for $300,000 in China. Wait, you just got a free first class ticket and a lot more money. So it&#8217;s like&#8230; And that&#8217;s small scale smuggling. Most of the large scale smuggling is companies in Singapore and Malaysia routing them around or renting GPUs, completely legally-

**Nathan Lambert** `[03:22:10]`: I want to jump in. How much does this scale? I think there&#8217;s been some people that are higher level economics understanding say that as you go from 1 billion of smuggling to 10 billion, it&#8217;s like you&#8217;re hiding certain levels of economic activity and that&#8217;s the most reasonable thing to me is that there&#8217;s going to be some level where it&#8217;s so obvious that it&#8217;s easier to find this economic activity. And-

> **译**：Nathan Lambert：我想插话。这能扩展到多大规模？我认为有些具备较高经济学认知的人说过，当你把10亿美元的走私规模扩大到100亿美元时，就等于你在掩盖某些层级的经济活动，这在我看来是最合理的解释——必然会达到某种程度，由于经济活动过于明显，反而更容易被发现。而且——

**Dylan Patel** `[03:22:30]`: Yeah. So, my belief is that last year roughly, so NVIDIA made a million H20s, which are legally allowed to be shipped to China, which we talked about is better for reasoning, inference at least, not training, but reasoning inference and inference generally. Then they also had a couple hundred thousand, we think like 200,000 to 300,000 GPUs were routed to China from Singapore, Malaysia, US, wherever. Companies spawn up, buy 16 GPUs, 64 GPUs, whatever it is, route it, and Huawei is known for having spent up a massive network of companies to get the materials they need after they were banned in 2018. So, it&#8217;s not otherworldly, but I agree, right? Nathan&#8217;s point is like, hey, you can&#8217;t smuggle $10 billion of GPUs.

> **译**：Dylan Patel：对。所以我的看法是，大致在去年，英伟达生产了100万个H20芯片，这些是法律允许运往中国的——正如我们之前讨论过的，它们更适合做推理、至少在推理方面很有用，虽然不适合训练，但对推理以及一般的推理很有帮助。然后他们还有几十万个，我们估计大约有20万到30万个GPU从新加坡、马来西亚、美国或其他地方被路由运往中国。有些公司涌现出来，购买16个GPU、64个GPU或无论多少个，然后将其运进去。众所周知，华为在2018年被禁之后，建立了一个庞大的公司网络来获取他们所需的材料。所以这并不是什么天方夜谭，但我同意，对吧？南森的观点就像是，嘿，你不可能走私价值100亿美元的GPU。

**** `[03:23:13]`: And then the third source, which is just now banned, which wasn&#8217;t considered smuggling, but is China is renting, I believe from our research, Oracle&#8217;s biggest GPU customer is ByteDance. And for Google, I think it&#8217;s their second-biggest customer. And you go down the list of clouds and especially these smaller cloud companies that aren&#8217;t the &#8220;hyperscalers,&#8221; think beyond CoreWeave and Lambda even, there&#8217;s 60 different new cloud companies serving NVIDIA GPUs. I think ByteDance is renting a lot of these, all over it, right?

**** `[03:23:44]`: And so these companies are renting GPUs to Chinese companies, and that was completely legal up until the diffusion rules, which happened just a few weeks ago. And even now, you can rent GPU clusters that are less than 2,000 GPUs, or you can buy GPUs and ship them wherever you want if there are less than 1,500 GPUs. There are still some ways to smuggle, but yeah, as the numbers grow a hundred something billion dollars of revenue for NVIDIA last year, 200 something billion this year, and if next year, it could nearly double again or more than double based on what we see with data center footprints being built out all across the US and the rest of the world, it&#8217;s going to be really hard for China to keep up with these rules.

**** `[03:24:28]`: Yes, there will always be smuggling and DeepSeek level models, GPT-4 level models, o1 level models capable to train on what China can get, even the next tier above that. But if we speed run a couple more jumps to billion dollar models, $10 billion models, then it becomes, &#8220;Hey, there is a compute disadvantage for China for training models and serving them.&#8221; And the serving part is really critical, right? DeepSeek cannot serve their model today. It&#8217;s completely out of inventory. It&#8217;s already started falling in the app store actually, downloads, because you download it, you try and sign up, they say, &#8220;We&#8217;re not taking registrations,&#8221; because they have no capacity. You open it up, you get less than five tokens per second, if you even get your request approved, right? Because there&#8217;s just no capacity because they just don&#8217;t have enough GPUs to serve the model, even though it&#8217;s incredibly efficient.

**Lex Fridman** `[03:25:14]`: It&#8217;d be fascinating to watch the smuggling. Because I mean there&#8217;s drug smuggling, right? That&#8217;s a market. There&#8217;s weapons smuggling. And GPUs will surpass that at some point.

> **译**：Lex Fridman：看着这些走私过程一定很迷人。因为我的意思是，有毒品走私，对吧？那是一个市场。还有武器走私。而GPU在某个时刻会超越这些。

**Nathan Lambert** `[03:25:25]`: Chips are highest value per kilogram probably by far. I have another question for you, Dylan. Do you track model API access internationally? How easy is it for Chinese companies to use hosted model APIs from the US?

> **译**：Nathan Lambert：按重量计算，芯片大概是单位重量价值最高的物品了。我还有另一个问题想问你，迪兰。你在国际上追踪模型API的访问情况吗？中国公司使用美国托管的模型API有多容易？

## DeepSeek training on OpenAI data

**Dylan Patel** `[03:25:42]`: Yeah. I mean that&#8217;s incredibly easy, right? OpenAI publicly stated DeepSeek uses their API and they say they have evidence, right? And this is another element of the training regime, is people at OpenAI have claimed that it&#8217;s a distilled model, i.e., you&#8217;re taking OpenAI&#8217;s model, you&#8217;re generating a lot of output, and then you&#8217;re training on the output in their model. And even if that&#8217;s the case, what they did is still amazing by the way, what DeepSeek did, efficiency-wise.

> **译**：Dylan Patel：对。我的意思是，这简直易如反掌，对吧？OpenAI公开表示DeepSeek使用了他们的API，并且他们说自己有证据，对吧？这也是训练机制的另一个要素，OpenAI的人曾声称这是一个蒸馏模型，也就是说，你拿了OpenAI的模型，让它生成大量输出，然后基于他们模型的输出进行训练。即便真是如此，DeepSeek所做的事情在效率方面依然是令人惊叹的。

**Nathan Lambert** `[03:26:04]`: Distillation is standard practice in industry. Whether or not, if you&#8217;re at a closed lab where you care about terms of service and IP closely, you distill from your own models. If you are a researcher and you&#8217;re not building any products, you distill from the OpenAI models-

> **译**：Nathan Lambert：蒸馏是业内的标准做法。不管怎样，如果你在一个关心服务条款和知识产权的闭源实验室里，你会从自己的模型中进行蒸馏。如果你是一名研究人员，而且不开发任何产品，你就会从OpenAI的模型中进行蒸馏——

**Lex Fridman** `[03:26:16]`: This is a good opportunity. Can you explain big picture distillation as a process? What is distillation? What&#8217;s the process of distillation?

> **译**：Lex Fridman：这是一个好机会。你能从宏观角度解释一下蒸馏这个过程吗？什么是蒸馏？蒸馏的过程是怎样的？

**Nathan Lambert** `[03:26:24]`: We&#8217;ve talked a lot about training language models. They are trained on text and post-training, you&#8217;re trying to train on very high-quality texts that you want the model to match the features of, or if you&#8217;re using RL, you&#8217;re letting the model find its own thing. But for supervised fine-tuning, for preference data, you need to have some completions, what the model is trying to learn to imitate. And what you do there is instead of a human data or instead of the model you&#8217;re currently training, you take completions from a different, normally more powerful, model. I think there&#8217;s rumors that these big models that people are waiting for, these GPT-5s of the world, the Claude 3 Opuses of the world are used internally to do this distillation process at OpenAI-

> **译**：Nathan Lambert：我们已经讨论了很多关于训练语言模型的知识。它们是在文本上进行训练的，而在后训练阶段，你试图在非常高质量的文本上进行训练，希望模型能够匹配这些文本的特征；或者如果你在使用强化学习（RL），你是让模型自己去探索。但在监督微调和偏好数据方面，你需要有一些完成文本（completions），也就是模型试图去模仿的内容。你所做的不是使用人类数据，也不是使用你当前正在训练的模型，而是采用来自另一个、通常功能更强大的模型的完成文本。我想有传言称，人们正在等待的那些大模型——世界上的那些GPT-5、克劳德3（Claude 3 Opus）级别的大模型——在OpenAI内部就是用来执行这种蒸馏过程的——

**Dylan Patel** `[03:27:04]`: There&#8217;s also public examples, right? Like Meta explicitly stated, not necessarily distilling, but they used 405B as a reward model for 70B in their Llama 3.2 or 3.3 rule-

> **译**：Dylan Patel：也有公开的例子，对吧？比如Meta明确表示，虽然不一定是蒸馏，但他们在Llama 3.2或3.3的规则中，用405B模型作为70B模型的奖励模型——

**Nathan Lambert** `[03:27:15]`: Yes. This is all the same topic.

> **译**：Nathan Lambert：对。这都是同一个话题。

**Lex Fridman** `[03:27:16]`: So, is this ethical? Is this legal? Why is that Financial Times article headline say, &#8220;OpenAI says that there&#8217;s evidence that China&#8217;s DeepSeek used its model to train competitor.&#8221;

> **译**：Lex Fridman：那么，这道德吗？这合法吗？为什么《金融时报》的那篇文章标题会说：“OpenAI称有证据表明中国的DeepSeek使用其模型训练竞争对手。”

**Nathan Lambert** `[03:27:31]`: This is a long, at least in the academic side and research side, it has a long history because you&#8217;re trying to interpret OpenAI&#8217;s rule. OpenAI&#8217;s terms of service say that you cannot build a competitor with outputs from their models. Terms of service are different than a license, which are essentially a contract between organizations. So if you have a terms of service on OpenAI&#8217;s account, if I violate it, OpenAI can cancel my account. This is very different than a license that says how you could use a downstream artifact. So a lot of it hinges on a word that is very unclear in the AI space, which is, what is a competitor?

> **译**：Nathan Lambert：这是一个由来已久的问题，至少在学术界和研究界是这样，因为你必须去解读OpenAI的规则。OpenAI的服务条款规定，你不能利用他们模型的输出构建竞争对手。服务条款与许可证不同，许可证本质上是组织之间签订的合同。因此，如果你违反了OpenAI账户的服务条款，OpenAI可以取消你的账户。这与规定你如何使用下游产物的许可证有很大不同。所以，很多争议都取决于AI领域一个非常不明确的词，那就是：什么才叫竞争对手？

**Dylan Patel** `[03:28:02]`: And then the ethical aspect of it is like, why is it unethical for me to train on your model when you can train on the internet&#8217;s text? Right?

> **译**：Dylan Patel：从伦理层面来看，这就好比：既然你们可以在互联网的文本上进行训练，为什么我用你们的模型进行训练就是不道德的呢？对吧？

**Lex Fridman** `[03:28:10]`: So there&#8217;s a bit of a hypocrisy because OpenAI and potentially most of the companies trained on the internet&#8217;s text without permission.

> **译**：Lex Fridman：所以这其实有点虚伪，因为 OpenAI 以及可能绝大多数公司最初都在未经许可的情况下用互联网文本进行了训练。

**Nathan Lambert** `[03:28:20]`: There&#8217;s also a clear loophole, which is that I generate data from OpenAI and then I upload it somewhere and then somebody else trains on it and the link has been broken. They&#8217;re not under the same terms of service contract.

> **译**：Nathan Lambert：这里还有一个明显的漏洞，就是我用 OpenAI 生成数据，然后上传到某个地方，接着其他人再用它训练，这样链路就被切断了。他们并不受同一份服务条款合同的约束。

**Dylan Patel** `[03:28:33]`: This is why-

> **译**：Dylan Patel：这就是为什么——

**Nathan Lambert** `[03:28:33]`: There&#8217;s a lot of&#8230; There&#8217;s a lot of to be discovered details that don&#8217;t make a lot of sense.

> **译**：Nathan Lambert：有很多……有很多细节有待发掘，但确实有些地方说不通。

**Dylan Patel** `[03:28:38]`: This is why a lot of models today, even if they train on zero OpenAI data, you ask the model, &#8220;Who trained you?&#8221; It&#8217;ll say, &#8220;I&#8217;m ChatGPT trained by OpenAI,&#8221; because there&#8217;s so much copy paste of OpenAI outputs from that on the internet that you just weren&#8217;t able to filter it out and there was nothing in the RL where they implemented or post-training or SFT, whatever, that says, &#8220;Hey, I&#8217;m actually a model by Allen Institute instead of OpenAI.&#8221;

> **译**：Dylan Patel：这就是为什么现在很多模型，哪怕它们的训练数据里压根没有 OpenAI 的数据，当你问模型“是谁训练了你？”时，它还是会回答：“我是由 OpenAI 训练的 ChatGPT。”因为互联网上到处都是复制粘贴的 OpenAI 输出结果，你根本无法彻底过滤掉。而且他们在强化学习、后训练或 SFT（监督微调）等环节中，也没有做任何植入或声明，去告诉大家：“嘿，其实我是艾伦人工智能研究所（Allen Institute）的模型，而不是 OpenAI 的。”

**Nathan Lambert** `[03:29:03]`: We have to do this if we serve a demo. We do research and we use OpenAI APIs because it&#8217;s useful and we want to understand post-training and our research models, they all say they&#8217;re written by OpenAI unless we put in the system prop that we talked about that, &#8220;I am Tülu. I am a language model trained by the Allen Institute for AI.&#8221; And if you ask more people around industry, especially with post-training, it&#8217;s a very doable task to make the model say who it is or to suppress the OpenAI thing. So in some levels, it might be that DeepSeek didn&#8217;t care that it was saying that it was by OpenAI. If you&#8217;re going to upload model weights, it doesn&#8217;t really matter because anyone that&#8217;s serving it in an application and cares a lot about serving is going to, when serving it, if they&#8217;re using it for a specific task, they&#8217;re going to tailor it to that and it doesn&#8217;t matter that it&#8217;s saying it&#8217;s ChatGPT.

> **译**：Nathan Lambert：当我们对外提供演示时，我们必须这么做。我们做研究时会使用 OpenAI 的 API，因为这很有用，而且我们想要理解后训练。我们的研究模型如果不加上我们在系统提示词里设置的内容——即“我是 Tülu，我是由艾伦人工智能研究所训练的大语言模型”——它们全都会说自己是 OpenAI 写的。如果你去问业内更多人，特别是在后训练领域，让模型说出自己的身份或者抹掉 OpenAI 的痕迹其实是一项非常容易办到的任务。所以在某种程度上，DeepSeek 可能根本不在乎它被说成是 OpenAI 训练的。如果你打算直接开源发布模型权重，这其实并不重要，因为任何在实际应用中部署它、并且非常关心推理服务的人，在将其用于特定任务时都会进行针对性的定制，它嘴上说自己是 ChatGPT 根本无关紧要。

**Lex Fridman** `[03:29:49]`: Oh, I guess one of the ways to do that is like a system prompt or something like that? If you&#8217;re serving it to say that you&#8217;re-

> **译**：Lex Fridman：哦，我猜实现这一点的方法之一就是通过系统提示词之类的东西吧？如果你在部署时想让它说你是——

**Nathan Lambert** `[03:29:55]`: That&#8217;s what we do. If we host a demo, you say, &#8220;You are Tülu 3, a language model trained by the Allen Institute for AI.&#8221; We also are benefited&#8230;

> **译**：Nathan Lambert：我们就是这么做的。如果我们托管一个演示，你就会设定：“你是 Tülu 3，一个由艾伦人工智能研究所训练的大语言模型。”我们同时也受益于……

**Nathan Lambert** `[03:30:00]`: &#8230; model trained by the Allen Institute for AI. We also are benefited from OpenAI data because it&#8217;s a great research tool.

> **译**：Nathan Lambert：……由艾伦人工智能研究所训练的模型。我们同样受益于 OpenAI 的数据，因为它是一个极好的研究工具。

**Lex Fridman** `[03:30:06]`: Do you think there&#8217;s any truth and value to the OpenAI&#8217;s claim that there&#8217;s evidence that China&#8217;s DeepSeek used this model to train?

> **译**：Lex Fridman：你觉得 OpenAI 宣称有证据表明中国的 DeepSeek 使用了他们的模型进行训练，这种说法有什么真实性和价值吗？

**Dylan Patel** `[03:30:16]`: I think everyone has benefited regardless because the data&#8217;s on the internet. And therefore, it&#8217;s in your per training now. There are subreddits where people share the best ChatGPT outputs, and those are in your model-

> **译**：Dylan Patel：我认为不管怎样每个人都从中受益了，因为数据本来就在互联网上。因此，它现在已经包含在你们的预训练数据中了。有些 Subreddit 专门有人分享最好的 ChatGPT 输出，而这些内容都已经进入了你们的模型——

**Nathan Lambert** `[03:30:29]`: I think that they&#8217;re trying to shift the narrative. They&#8217;re trying to protect themselves. We saw this years ago when ByteDance was actually banned from some OpenAI APIs for training on outputs. There&#8217;s other AI startups that most people, if you&#8217;re in the AI culture, were like they just told us they trained on OpenAI outputs and they never got banned. That&#8217;s how they bootstrapped their early models.

> **译**：Nathan Lambert：我认为他们是在试图转移舆论焦点，他们是在保护自己。几年前我们就见过这种情况，当时 ByteDance（字节跳动）就曾因使用输出结果进行训练而被禁止访问某些 OpenAI 的 API。还有其他一些 AI 初创公司，在 AI 圈子里大多数人都知道，它们曾直言不讳地告诉过大家它们是用 OpenAI 的输出训练的，但却从未被封禁。它们就是靠这种方式冷启动了早期的模型。

**** `[03:30:51]`: So, it&#8217;s much easier to get off the ground using this than to set up human pipelines and build a strong model. So there&#8217;s long history here, and a lot of the communications are seem like narrative [inaudible 03:31:00].

**Dylan Patel** `[03:31:00]`: Actually, over the last couple of days, we&#8217;ve seen a lot of people distill DeepSeek&#8217;s model into Llama models, because the DeepSeek models are complicated to run inference on because they&#8217;re mixture of experts and they&#8217;re 600 plus billion parameters and all of this. And people distilled them into the Llama models because the Llama models are so easy to serve, and everyone&#8217;s built the pipelines and tooling for inference with the Llama models because it&#8217;s the open standard.

> **译**：Dylan Patel：其实在过去几天里，我们看到很多人把 DeepSeek 的模型蒸馏（distill）到了 Llama 模型中，因为 DeepSeek 的模型由于采用了混合专家架构（MoE）、参数量高达 6000 亿以上等原因，运行推理非常复杂。人们把它蒸馏到 Llama 模型里，是因为 Llama 模型非常容易部署，而且大家都已经围绕 Llama 模型构建好了用于推理的流水线和工具链，毕竟它是事实上的开源标准。

**** `[03:31:24]`: So, we&#8217;ve seen a sort of roundabout. Is it bad? Is it illegal? Maybe it&#8217;s illegal, whatever. I don&#8217;t know about that, but-

**Nathan Lambert** `[03:31:30]`: It could break contracts. I don&#8217;t think it&#8217;s illegal in any legal&#8230; No one&#8217;s going to jail for this, ever.

> **译**：Nathan Lambert：这可能会违反服务合同，但我认为在任何法律意义上它都不是非法的……从来没有人会因此而坐牢。

**Lex Fridman** `[03:31:36]`: Fundamentally, I think it&#8217;s ethical, or I hope it&#8217;s ethical because the moment it becomes&#8230; We ban that kind of thing, it&#8217;s going to make everybody much worse off. And I also, actually&#8230;

> **译**：Lex Fridman：从根本上说，我认为这是符合伦理的，或者我希望它是符合伦理的，因为一旦我们开始……如果我们禁止这种行为，会让所有人的处境都变得糟糕得多。而且实际上我也……

**** `[03:31:50]`: This is difficult, but I think you should be allowed to train on the internet. I know a lot of authors and creators are very sensitive about it. That&#8217;s a difficult question. But the moment you&#8217;re not allowed to train on the internet-

**Nathan Lambert** `[03:32:03]`: I agree.

> **译**：Nathan Lambert：我同意。

**Dylan Patel** `[03:32:03]`: I have a schizo take on how you can solve this. Because it already works.

> **译**：Dylan Patel：对于如何解决这个问题，我有一个非常疯狂（schizo）的想法。因为这其实已经行得通了。

**Lex Fridman** `[03:32:04]`: All right.

> **译**：Lex Fridman：好吧。

**Nathan Lambert** `[03:32:07]`: I have a reasonable take out of it.

> **译**：Nathan Lambert：我有一个比较理性的看法。

**Lex Fridman** `[03:32:09]`: All right, [inaudible 03:32:10].

> **译**：Lex Fridman：好吧，[听不清 03:32:10]。

**Dylan Patel** `[03:32:10]`: So, Japan has a law which you&#8217;re allowed to train on any training data and copyrights don&#8217;t apply if you want to train a model, A. B, Japan has 9 gigawatts of curtailed nuclear power. C, Japan is allowed under the AI diffusion rule to import as many GPUs as they&#8217;d like. So, all we have to do&#8230;

> **译**：Dylan Patel：所以，日本有一条法律规定，只要你想训练模型，你可以使用任何训练数据，版权法不适用，这是其一。其二，日本拥有 9 吉瓦（GW）被弃置不用或削减的核电。其三，根据 AI 扩散规则，日本被允许进口任意数量的 GPU。所以，我们只需要……

**** `[03:32:29]`: We have a market here to make. We build massive data centers, we rent them to the labs, and then we train models in a legally permissible way, and there&#8217;s no ifs, ands, or buts. And now, the models have no potential copyright lawsuit from New York Times or anything like that. No, it&#8217;s just completely legal.

**Nathan Lambert** `[03:32:46]`: Now, so-

> **译**：Nathan Lambert：现在，所以——

**Lex Fridman** `[03:32:47]`: Genius.

> **译**：Lex Fridman：天才。

**Nathan Lambert** `[03:32:47]`: &#8230; the early copyright lawsuits have fallen in the favor of AI training. I would say that the long tail of use is going to go inside of AI, which is if you scrape trillions of tokens of data, you&#8217;re not looking and saying, &#8220;This one New York Times article is so important to me.&#8221; But if you&#8217;re doing a audio generation for music or image generation, and you say, &#8220;Make it in the style of X person,&#8221; that&#8217;s a reasonable case where you could figure out what is their profit margin on inference. I don&#8217;t know if it&#8217;s going to be the 50/50 of YouTube Creator Program or something, but I would opt into that program as a writer, please.

> **译**：Nathan Lambert：——早期的版权诉讼已经朝着有利于 AI 训练的方向发展了。我想说的是，使用的长尾效应将会深入到 AI 内部，也就是说，如果你抓取了数万亿个 Token 的数据，你不会跑去看然后说：“这一篇《纽约时报》的文章对我有多么重要。”但如果你是在做音乐音频生成或图像生成，并且你说：“请模仿某某人的风格来创作”，这就是一个合理的场景，你可以计算出他们在推理过程中的利润率是多少。我不知道这会不会像 YouTube 创作者计划那样实行五五分成之类的模式，但作为一个作家，请把我也加入到那个计划里吧。

**** `[03:33:28]`: It&#8217;s going to be a rough journey, but there will be some solutions like that that makes sense. But there&#8217;s a long tail where it&#8217;s just on the internet.

**Lex Fridman** `[03:33:35]`: I think one of the other aspects of that Financial Times article implied, and so that leads to a more general question. Do you think there&#8217;s&#8230; How difficult is spying, espionage, and stealing of actual secret code and data from inside of companies? How much of that is being attempted?

> **译**：Lex Fridman：我认为那篇《金融时报》文章暗含了另一个方面，这就引出了一个更普遍的问题：你认为在公司内部进行间谍活动、谍报工作以及窃取实际的机密代码和数据，到底有多大难度？这种事情目前被尝试的程度有多高？

**Nathan Lambert** `[03:33:55]`: Code and data is hard, but ideas is easy. Silicon Valley operates on the way that top employees get bought out by other companies for a pay raise, and a large reason why these companies do this is to bring ideas with them. And there&#8217;s no&#8230; I mean, in California, there&#8217;s rules that certain non-competes or whatever are illegal in California. And whether or not there&#8217;s NDAs and things, that is how a lot of it happens. Recently, there was somebody from Gemini who helped make this 1 million context length. And everyone is saying the next Llama who, he went to the Meta team, is going to have 1 million context length. And that&#8217;s kind of how the world works.

> **译**：Nathan Lambert：代码和数据很难搞，但想法却很容易。硅谷的运作方式就是顶尖员工会被其他公司用更高的薪水挖走，而这些公司这么做很大一部分原因就是为了让他们把想法带过来。而且在加州，并没有……我的意思是，加州有法规规定某些竞业禁止协议是非法的。不管有没有保密协议（NDA）之类的东西，很多事情就是这样发生的。最近，有一个来自 Gemini 的人帮助打造了 100 万的上下文长度。每个人都在说，Meta 团队的下一个 Llama 也会拥有 100 万的上下文长度。世界就是这样运作的。

**Dylan Patel** `[03:34:34]`: As far as industrial espionage and things, that has been greatly successful in the past. The Americans did it to the Brits, the Chinese have done it to the Americans, and so on and so forth. It is a fact of life. And so, to argue industrial espionage can be stopped is probably unlikely. You can make it difficult. But even then, there&#8217;s all these stories about like, &#8220;Hey, F35 and F22 have already been given to China in terms of design plans and stuff.&#8221;

> **译**：Dylan Patel：至于工业间谍活动之类的事情，过去非常成功。英国人对英国人、中国人对美国人等等，都是如此。这是生活中的现实。因此，争辩说可以阻止工业间谍活动是不大可能的。你可以增加难度。但即便如此，所有这些关于“嘿，F-35 和 F-22 的设计图纸等东西已经交给中国了”的传闻也层出不穷。

**** `[03:35:02]`: Code and stuff between, I say companies, not nation states, is probably very difficult. But ideas are discussed a lot, whether it be a house party in San Francisco or a company changing employees or always the mythical honeypot that always gets talked about. Someone gets honeypotted because everyone working on AI is a single dude who&#8217;s in their 20s and 30s. Not everyone, but insane amount of&#8230; Insane percentages. So, there&#8217;s always all these&#8230; And obviously-

**Lex Fridman** `[03:35:34]`: So, honeypotted is like a female spy approaches you and&#8230;

> **译**：Lex Fridman：所以，“蜜罐”就像是一个女间谍接近你，然后……

**Dylan Patel** `[03:35:38]`: Yeah. Or male, right? It&#8217;s San Francisco. But as a single dude, I will say in his late 20s, we are very easily corrupted. Not corrupted myself, but we are. Right?

> **译**：Dylan Patel：对。或者男间谍，对吧？这里可是旧金山。但作为一个20多岁快30岁的单身汉，我得说我们非常容易被腐蚀。倒不是说我自己被腐蚀了，但我们这类人确实如此。对吧？

**Lex Fridman** `[03:35:51]`: Yeah. Everybody else. Not me.

> **译**：Lex Fridman：对。别人都这样，我可不。

**Nathan Lambert** `[03:35:54]`: I&#8217;m too oblivious that I am not single, so I&#8217;m safe from one espionage access.

> **译**：Nathan Lambert：我太迟钝了，而且我有对象，所以我在一次间谍袭击中是安全的。

## AI megaclusters

**Lex Fridman** `[03:36:00]`: Yeah. You have to make sure to close all security vulnerabilities. So you, Dylan, collect a lot of information about each of the mega clusters for each of the major AI companies. Can you talk about the buildouts for each one that stand out?

> **译**：Lex Fridman：好吧。你得确保关闭所有安全漏洞。那么，Dylan，你收集了各大 AI 公司每个超级集群的大量信息。你能谈谈其中比较突出的那些集群的建设情况吗？

**Dylan Patel** `[03:36:18]`: Yeah. I think the thing that&#8217;s really important about these mega cluster buildouts is they&#8217;re completely unprecedented in scale. US data center power consumption has been slowly on the rise and it&#8217;s gone up to 2, 3% even through the cloud computing revolution. Data center consumption has a percentage of total US, and that&#8217;s been over decades of data centers, etc. It&#8217;s been climbing slowly, but now, 2 to 3%.

> **译**：Dylan Patel：好的。我认为这些超级集群建设最重要的一点是，它们的规模完全是前所未有的。美国数据中心的能耗一直在缓慢上升，甚至在云计算革命期间也上升到了2%、3%左右。数据中心耗电量占美国总耗电量的比例，经历了数十年的发展一直在缓慢攀升，但现在已经达到了2%到3%。

**** `[03:36:43]`: Now, by the end of this decade, it&#8217;s&#8230; Even under&#8230; When I say 10%, a lot of people that are traditionally by 2028 to 2030, people traditionally non-traditional data center people, that&#8217;s nuts. But then, people who are in AI who have really looked at this like the Anthropics and OpenAI&#8217;s, are like, &#8220;That&#8217;s not enough.&#8221;

**** `[03:37:02]`: And I&#8217;m like, &#8220;Okay.&#8221; But this is both through globally distributed or distributed throughout the US as well as centralized clusters. The distributed throughout the US is exciting and it&#8217;s the bulk of it. Like, hey, OpenAI or, say, Meta&#8217;s adding a gigawatt, but most of it is distributed through the US for inference and all these other things.

**Lex Fridman** `[03:37:26]`: So maybe, we should lay out what a cluster is. So, does this include AWS? Maybe, it&#8217;s good to talk about the different kinds of clusters. What you mean by mega clusters? What&#8217;s the GPU and what&#8217;s a compute or&#8230; And what [inaudible 03:37:41]-

> **译**：Lex Fridman：所以也许我们应该先梳理一下什么是集群。这包括 AWS 吗？也许谈谈不同类型的集群会很好。你所说的超级集群是什么意思？什么是 GPU，什么是算力，或者……以及[听不清 03:37:41]——

**Dylan Patel** `[03:37:40]`: Yeah.

> **译**：Dylan Patel：对。

**Lex Fridman** `[03:37:41]`: Not that far back, but yeah. So, what do we mean by the clusters? The buildouts?

> **译**：Lex Fridman：没那么久远，但是的。那么，我们所说的集群是什么意思？建设情况呢？

**Dylan Patel** `[03:37:45]`: Oh, man. I thought I was about to do the Apple ad, what&#8217;s a computer? So traditionally, data centers and data center tasks have been a distributed systems problem that is capable of being spread very far and widely. I.e, I send a request to Google, it gets routed to a data center somewhat close to me, it does whatever search ranking recommendation, sends a result back. The nature of the task is changing rapidly in that the task, there&#8217;s two tasks that people are really focused on now. It&#8217;s not database access. It&#8217;s not, &#8220;Serve me the right page, serve me the right ad.&#8221;

> **译**：Dylan Patel：哦，天哪。我还以为我要去拍苹果的广告了呢，“什么是电脑？”。传统上，数据中心和数据中心任务一直是一个分布式系统问题，能够被广泛且分散地部署。也就是说，我向谷歌发送一个请求，它会被路由到离我较近的数据中心，完成某些搜索排名或推荐，然后把结果返回。任务的性质正在发生迅速变化，人们现在真正关注的任务有两个。它不再是数据库访问。不再是“给我提供正确的页面，给我提供正确的广告”。

**** `[03:38:20]`: It&#8217;s now, a inference. An inference is dramatically different from traditional distributed systems, but it looks a lot more simple, similar. And then, there&#8217;s training. The inference side is still like, &#8220;Hey, I&#8217;m going to put thousands of GPUs in blocks all around these data centers.&#8221; I&#8217;m going to run models on them. User submits a request, it gets kicked off. Or hey, my service. They submit a request to my service. They&#8217;re on Word and they&#8217;re like, &#8220;Oh yeah, help me, Copilot,&#8221; and it kicks it off. Or I&#8217;m on my windows, Copilot, whatever, Apple intelligence. Whatever it is, it gets kicked off to a data center. That data center does some work and sends it back. That&#8217;s inference. That is going to be the bulk of compute, but then&#8230;

**** `[03:38:59]`: And that&#8217;s like, there&#8217;s thousands of data centers that we&#8217;re tracking with satellites and all these other things, and those are the bulk of what&#8217;s being built. But the scale of&#8230; And so, that&#8217;s what&#8217;s really reshaping and that&#8217;s what&#8217;s getting millions of GPUs. But the scale of the largest cluster is also really important. When we look back at history or through the age of AI, it was a really big deal when they did AlexNet on, I think, 2 GPUs or 4 GPUs. I don&#8217;t remember. It&#8217;s a really big deal.

**Nathan Lambert** `[03:39:30]`: It&#8217;s a big deal because you use GPUs.

> **译**：Nathan Lambert：这很重要，因为你们用了 GPU。

**Dylan Patel** `[03:39:31]`: It&#8217;s a big deal that they use GPUs and they use multiple. But then over time, its scale has just been compounding. And so when you skip forward to GPT-3, then GPT-4, GPT-4 20,000 A100 GPUs. Unprecedented run in terms of the size and the cost, right? A couple of hundred million dollars on a YOLO run for GPT-4, and it yielded this magical improvement that was perfectly in line with what was experimented and just a log scale right up.

> **译**：Dylan Patel：它们使用 GPU 而且是多个 GPU，这确实很重要。但随着时间推移，其规模一直在呈指数级增长。所以当你快进到 GPT-3，然后是 GPT-4，GPT-4 使用了 20,000 个 A100 GPU。在规模和成本上都是前所未有的运行规模，对吧？在 GPT-4 的一次 YOLO（盲目冲刺）运行中花费了数亿美元，它带来了神奇的改进，这完全符合实验结果和对数规模的直线上升。

**Nathan Lambert** `[03:39:58]`: Oh yeah, they had that plot from the paper.

> **译**：Nathan Lambert：哦，对，他们论文里有那个图表。

**Dylan Patel** `[03:40:00]`: The scaling of the technical part. The scaling laws were perfect, right? But that&#8217;s not a crazy number. 20,000 A100&#8217;s, roughly, each GPU is consuming 400 watts. And then when you add in the whole server, everything, it&#8217;s like 15 to 20 megawatts of power. Maybe, you could look up what the power of consumption of a person is because the numbers are going to get silly, but 15 to 20 megawatts was standard data center size. It was just unprecedented that was all GPUs running one task.

> **译**：Dylan Patel：技术部分的规模扩展。缩放定律是完美的，对吧？但这并不是一个疯狂的数字。大约 2 万个 A100，每个 GPU 消耗大约 400 瓦。然后当你把整个服务器、所有东西加在一起时，大约是 15 到 20 兆瓦的电力。也许你可以查一下一个人的功耗是多少，因为这些数字会变得很荒谬，但 15 到 20 兆瓦是标准的数据中心规模。前所未有的是所有这些 GPU 都在运行同一个任务。

**Nathan Lambert** `[03:40:00]`: How many watts is a toaster?

> **译**：Nathan Lambert：烤面包机有多少瓦？

**Dylan Patel** `[03:40:29]`: A toaster has also-

> **译**：Dylan Patel：烤面包机也有——

**Nathan Lambert** `[03:40:29]`: That&#8217;s a good example.

> **译**：Nathan Lambert：这是一个很好的例子。

**Dylan Patel** `[03:40:32]`: &#8230; a similar power consumption to an A100. H100 comes around. They increase the power from 400 to 700 watts and that&#8217;s just per GPU, and then there&#8217;s all the associated stuff around it. So once you count all of that, it&#8217;s roughly 1,200 to 1,400 watts for everything. Networking, CPUs, memory, blah, blah, blah.

> **译**：Dylan Patel：……与 A100 相似的功耗。H100 来了。他们把功率从 400 瓦增加到 700 瓦，这仅仅是每个 GPU 的功率，然后周围还有所有相关的东西。所以一旦把所有这些都算进去，每样东西的大致功耗就是 1,200 到 1,400 瓦。网络、CPU、内存，等等等等。

**Lex Fridman** `[03:40:48]`: So we should also say, what&#8217;s required, you said power. So, a lot of power is required. A lot of heat is generated, so the cooling is required. And because there&#8217;s a lot of GPUs or CPUs or whatever, they have to be connected. So, there&#8217;s a lot of networking, right?

> **译**：Lex Fridman：所以我们还应该说说，需要什么，你刚才提到了电力。所以，需要大量的电力。会产生大量的热量，所以需要散热。而且因为有大量的 GPU、CPU 或其他东西，它们必须连接起来。所以，需要大量的网络连接，对吧？

**Dylan Patel** `[03:41:06]`: Yeah. I think-

> **译**：Dylan Patel：是的。我认为——

**** `[03:41:07]`: Sorry for skipping past that. And then the data center itself is complicated, but these are still standard sized data centers for GPT-4 scale. Now, we step forward to what is the scale of clusters that people built last year, and it ranges widely. It ranges from like, &#8220;Hey, these are standard data centers. And we&#8217;re just using multiple of them and connecting them together really with a ton of fiber between them, a lot of networking, etc.&#8221; That&#8217;s what OpenAI and Microsoft did in Arizona. They have 100,000 GPUs.

**** `[03:41:37]`: Meta, similar thing. They took their standard existing data center design and it looks like an H, and they connected multiple of them together. They first did 24,000 GPUs total, only 16,000 of them were running on the training run because GPUs are very unreliable so they need to have spares to swap in and out. All the way to now, 100,000 GPUs that they&#8217;re training on Llama 4 on currently. Like, 128,000 or so.

**** `[03:42:02]`: Think about 100,000 GPUs with roughly 1,400 watts apiece. That&#8217;s 140 megawatts, 150 megawatts for 128. So, you&#8217;re talking about you&#8217;ve jumped from 15 to 20 megawatts to almost 10x that number, 9x that number, to 150 megawatts in two years from 2022 to 2024. And some people like Elon, that he admittedly&#8230; He says himself he got into the game a little bit late for pre-training large language models. xAI was started later, right? But then, he bent heaven and hell to get his data center up and get the largest cluster in the world, which is 200,000 GPUs. And he did that. He bought a factory in Memphis. He&#8217;s upgrading the substation, with the same time, he&#8217;s got a bunch of mobile power generation, a bunch of single cycle combine. He tapped the natural gas line that&#8217;s right next to the factory, and he&#8217;s just pulling a ton of gas, burning gas.

**** `[03:42:55]`: He&#8217;s generating all this power. He&#8217;s in an old appliance factory that&#8217;s shut down and moved to China long ago, and he&#8217;s got 200,000 GPUs in it. And now, what&#8217;s the next scale? All the hyperscalers have done this. Now, the next scale is something that&#8217;s even bigger. And so Elon, just to stick on the topic, he&#8217;s building his own natural gas plant, like a proper one right next door. He&#8217;s deploying tons of Tesla Megapack batteries to make the power more smooth and all sorts of other things. He&#8217;s got industrial chillers to cool the water down because he&#8217;s water-cooling the chips. So, all these crazy things to get the clusters bigger and bigger.

**** `[03:43:34]`: But when you look at, say, what OpenAI did with Stargate in Arizona, in Abilene Texas, right? What they&#8217;ve announced, at least. It&#8217;s not built. Elon says they don&#8217;t have the money. There&#8217;s some debates about this. But at full scale, at least the first section is definitely money&#8217;s accounted for, but there&#8217;s multiple sections. But full scale, that data center is going to be 2.2 gigawatts, 2,200 megawatts of power in. And roughly, 1.8 gigawatts or 1,800 megawatts of power delivered to chips.

**** `[03:44:07]`: Now, this is an absurd scale. 2.2 gigawatts is more than most cities, to be clear. Delivered to a single cluster that&#8217;s connected to do training. To train these models, to do both the pre-training, the post-training, all of this stuff.

**Lex Fridman** `[03:44:22]`: This is insane.

> **译**：Lex Fridman：这太疯狂了。

**Nathan Lambert** `[03:44:23]`: It is. What is a nuclear power plant, again?

> **译**：Nathan Lambert：确实。一座核电站到底有多大功率来着？

**Dylan Patel** `[03:44:25]`: Everyone is doing this. Meta in Louisiana, they&#8217;re building two natural gas plants. Massive ones. And then, they&#8217;re building this massive data center. Amazon has plans for this scale. Google has plans for this scale. xAI has plans for this scale. All of these, the guys that are racing, the companies that are racing are racing hard, and they&#8217;re doing multi-gigawatt data centers to build this out. Because they think that, &#8220;If I now have&#8230;&#8221; Obviously, pre-training scaling is going to continue, but to some extent. But then also, all this post-training stuff where you have RL Sandbox for computer use or whatever, this is where they&#8217;re going to&#8230; And all these fearful viable domains where they just keep learning and learning and learning, self-play or whatever. Whatever it is makes the AI so much more capable because the line does go up.

> **译**：Dylan Patel：每个人都在这么做。Meta 在路易斯安那州正在建造两座天然气发电厂。巨大无比的发电厂。然后，他们正在建造这个庞大的数据中心。亚马逊有这种规模的计划。谷歌有这种规模的计划。xAI 也有这种规模的计划。所有这些在进行赛跑的家伙、那些相互竞争的公司都在全力以赴，他们正在建造多吉瓦的数据中心来支持这一切。因为他们认为，“如果我现在拥有……”显然，预训练规模扩大仍将继续，但在某种程度上。但随后，所有这些后训练内容，比如用于计算机操作等方面的 RL 沙盒，这就是他们将要……以及所有这些能够不断学习、自我对弈等等的充满活力的领域。无论是什么，都会让 AI 的能力强大得多，因为那条性能曲线确实在向上攀升。

**** `[03:45:14]`: As you throw more compute, you get more performance. This shirt is about scaling laws. To some extent, it is diminishing returns. You 10x the compute, you don&#8217;t get 10x better model. You get a diminishing returns. But also, you get efficiency improvements, so you bend the curve. And these scale of data centers are just reeking a lot of havoc on the network. Nathan was mentioning Amazon has tried to buy this nuclear power plant Talen. And if you look at Talen&#8217;s stock, it&#8217;s just skyrocketing. They&#8217;re building a massive multi-gigawatt data center there.

**** `[03:45:47]`: You just go down the list, there&#8217;s so many ramifications. Interesting thing is certain regions of the US transmitting power cost more than actually generating it because the grid is so slow to build. And the demand for power, and the ability to build power, and re-ramping on a natural gas plant or even a coal plant is easy enough to do, but transmitting the power&#8217;s really hard. So in some parts of the US like in Virginia, it costs more to transmit power than it costs to generate it, which is there&#8217;s all sorts of second-order effects that are insane here.

**Lex Fridman** `[03:46:16]`: Can the power grid support this kind of growth?

> **译**：Lex Fridman：电网能支持这种增长吗？

**Dylan Patel** `[03:46:19]`: Trump&#8217;s executive orders&#8230; There was a Biden executive order before the end of the year, but then Trump had some more executive orders, which hopefully reduced the regulations to where, yes, things can be built. But yeah, this is a big, big challenge. Is building enough power fast enough?

> **译**：Dylan Patel：特朗普的行政命令……在年底前拜登曾签署过一项行政命令，但随后特朗普又颁布了更多行政命令，希望这能减少监管，使这些设施得以建设。但是的，这是一个巨大、巨大的挑战。那就是能否足够快地建设充足的电力？

**Lex Fridman** `[03:46:33]`: Are you going to basically have a nuclear power plant next to a data center for each one of these?

> **译**：Lex Fridman：你们基本上要在其中每一个数据中心旁边都建一座核电站吗？

**Dylan Patel** `[03:46:39]`: The fun thing here is this is too slow to build the power plant. To build a power plant or to reconfigure an existing power plant, it&#8217;s too slow. And so therefore, you must use&#8230;

> **译**：Dylan Patel：这里有趣的地方在于，建造发电厂的速度太慢了。建造发电厂或重新配置现有发电厂的速度太慢了。因此，你必须使用……

**** `[03:46:51]`: Data center power consumption is flat, right? I mean, [inaudible 03:46:53].

**Nathan Lambert** `[03:46:53]`: This is why nuclear is also good for it. Long term, nuclear is a very natural fit, but&#8230;

> **译**：Nathan Lambert：这就是为什么核能也很适合它的原因。从长远来看，核能非常契合，但是……

**Dylan Patel** `[03:46:58]`: Yes.

> **译**：Dylan Patel：是的。

**Nathan Lambert** `[03:46:58]`: &#8230; data-

> **译**：Nathan Lambert：……数据——

**** `[03:46:59]`: You can&#8217;t do solar or anything in the short term like that.

**Dylan Patel** `[03:47:03]`: Because data center power&#8217;s like this, right? You&#8217;re telling me I&#8217;m going to buy tens of billions of dollars of GPUs and idle them because the power&#8217;s not being generated? Power&#8217;s cheap. If you look at the cost of a cluster, less than 20% of it is power. Most of it is the capital cost and depreciation of the GPUs. And so it&#8217;s like, &#8220;Well, screw it. I&#8217;ll just build natural gas plants.&#8221; This is what Meta is doing in Louisiana, this is what OpenAI is doing in Texas, and all these different places. They may not be doing it directly, but they are partnered with someone. And so, there is a couple of hopes.

> **译**：Dylan Patel：因为数据中心供电就是这样的，对吧？你跟我说我要花几百亿美元买 GPU，然后让它们闲置，因为电力供应跟不上？电费是很便宜的。如果你看一下集群的成本，电费只占不到 20%，大部分都是 GPU 的资本成本和折旧。所以大家的态度就是：“管他呢，我直接建天然气发电厂就行了。”这就是 Meta 在路易斯安那州的做法，也是 OpenAI 在德克萨斯州以及其他各个地方的做法。他们可能不是直接去建，但他们与相关方进行了合作。所以，这里面其实寄托了几个希望。

**** `[03:47:34]`: One is&#8230; And Elon, what he&#8217;s doing in Memphis is to the extreme. They&#8217;re not just using dual combine cycle gas which is super efficient, he&#8217;s also just using single cycle and mobile generators and stuff which is less efficient. But there&#8217;s also the flip side, which is solar power generation is like this, and wind is another like this. Different correlate different. So if you stack both of those, plus you get a big chunk of batteries, plus you have a little bit of gas, it is possible to run it more green. It&#8217;s just the time scales for that is slow. So, people are trying. But Meta basically said, &#8220;Whatever. I don&#8217;t care about my sustainability pledge.&#8221; Or they&#8217;ll buy a power&#8230; It&#8217;s called a PPA, Power Purchasing Agreement, where there&#8217;ll be a massive wind farm or solar farm wherever. And then, they&#8217;ll just pretend like those electrons are being consumed by the data center. But in reality, they&#8217;re paying for the power here and selling it to the grid, and they&#8217;re buying power here.

**** `[03:48:26]`: And then another thing is Microsoft quit on some of their sustainability pledges. Elon, what he did with Memphis is objectively somewhat dirty, but he is also doing it in an area where there&#8217;s a bigger natural gas plant right next door and a sewer next&#8230; Or not a sewer, but a wastewater treatment and a garbage dump nearby. And he&#8217;s obviously made the world a lot more clean than that one data center is going to do, so I think it&#8217;s fine to some extent. And maybe, AGI solves global warming and stuff, whatever it is.

**** `[03:48:55]`: This is the attitude that people at the labs have, which is like, &#8220;Yeah, it&#8217;s great. We&#8217;ll just use gas,&#8221; because the race is that important. And if we lose, that&#8217;s way worse.

**Lex Fridman** `[03:49:05]`: I should say that I got a chance to visit the Memphis data center.

> **译**：Lex Fridman：我应该说，我有机会参观了孟菲斯的数据中心。

**Dylan Patel** `[03:49:08]`: Oh, wow.

> **译**：Dylan Patel：哦，哇。

**Lex Fridman** `[03:49:10]`: And it&#8217;s incredible. I mean, I visited with Elon. Just the teams and the rate of innovation there is insane. My sense is that nobody&#8217;s ever done anything of this scale, and nobody has certainly ever done anything of this scale at the rate that xAI is doing. So, they&#8217;re figuring out&#8230;

> **译**：Lex Fridman：那真是不可思议。我是和埃隆一起去参观的。那里的团队以及创新速度简直太疯狂了。我的感觉是，从来没有人做过这么大规模的事情，而且以 xAI 这样的速度来做如此规模的事情，更是前所未有。所以，他们正在摸索……

**** `[03:49:31]`: I was sitting in on all of these meetings where they&#8217;re brainstorming. It&#8217;s insane. It&#8217;s exciting because they&#8217;re trying to figure out what the bottlenecks are, how to remove the bottlenecks, how to make sure that&#8230; There&#8217;s just so many really cool things about putting together a data center because everything has to work. The people that do the sys admin, the machine learning and all of that is the exciting thing, so on. But really, the people that run everything are the folks that know the low-level software and hardware that runs everything, the networking, all of that. So, you have to make sure you have procedures that test everything. I think they&#8217;re using ethernet. I don&#8217;t know how they&#8217;re doing the networking, but-

**Dylan Patel** `[03:50:15]`: They&#8217;re using NVIDIA Spectrum-X Ethernet. I think the unsung heroes are the cooling in electrical systems which are just glossed over.

> **译**：Dylan Patel：他们使用的是英伟达的 Spectrum-X 以太网。我认为真正的无名英雄是冷却和电力系统，而这些往往被大家一笔带过了。

**Lex Fridman** `[03:50:23]`: Yeah, exactly.

> **译**：Lex Fridman：对，完全是这样。

**Dylan Patel** `[03:50:25]`: But I think one story that maybe exemplifies how insane this stuff is, is when you&#8217;re training, you&#8217;re always doing&#8230; You&#8217;re running through the model a bunch, in the most simplistic terms. Running through the model a bunch, and then you&#8217;re going to exchange everything and synchronize the weights. So, you&#8217;ll do a step. This is like a step-in model training. And every step, your loss goes down hopefully, and it doesn&#8217;t always.

> **译**：Dylan Patel：但我觉得有一个故事或许能说明这东西有多疯狂：那就是在进行训练时，你总是在做……用最简单的术语来说，就是把数据在模型里跑很多遍。把数据在模型里跑很多遍，然后你要交换所有数据并同步权重。因此，你会完成一个步骤。这就像是模型训练中的一个步骤。每完成一步，你的损失（loss）就会下降，希望能这样，不过也并非总是如此。

**** `[03:50:48]`: But in the simplest terms, you&#8217;ll be computing a lot and then you&#8217;ll exchange. The interesting thing is GPU power is most of it, networking power is some but it&#8217;s a lot less. So while you&#8217;re computing, your power for your GPUs is here. But then when you&#8217;re exchanging weights, if you&#8217;re not able to overlap communications and compute perfectly, there may be a time period where your GPUs are just idle, and you&#8217;re exchanging weights and you&#8217;re like, &#8220;Hey, the model&#8217;s updating.&#8221; So, you&#8217;re exchanging the radiance, you do the model update, and then you start training again. So, the power goes&#8230; Right? And it&#8217;s super spiky.

**** `[03:51:17]`: And so funnily enough, when you talk about the scale of data center power, you can blow stuff up so easily. And so, Meta actually has accidentally upstreamed something to code in PyTorch where they added an operator. And I kid you not, whoever made this, I want to hug the guy because it says PyTorch&#8230; It&#8217;s like PyTorch.powerplant no blow up equals 0 or equal 1. And what it does is amazing, right?

**Lex Fridman** `[03:51:44]`: Yeah.

> **译**：Lex Fridman：对。

**Dylan Patel** `[03:51:44]`: Either when you&#8217;re exchanging the weights, the GPU will just compute fake numbers so the power doesn&#8217;t spike too much, and so then the power plants don&#8217;t blow up because the transient spikes screw stuff up.

> **译**：Dylan Patel：要么在交换权重的时候，GPU 会直接计算一些虚假数字，这样功率就不会飙升得太高，从而防止发电厂因为瞬态尖峰把设备搞砸而爆炸。

**Lex Fridman** `[03:51:54]`: Well, that makes sense. You have to do that kind thing. [inaudible 03:51:57] You have to make sure they&#8217;re not idle.

> **译**：Lex Fridman：嗯，这说得通。你必须做这种事情。[听不清 03:51:57] 你得确保它们不会闲置。

**Dylan Patel** `[03:51:59]`: And Elon&#8217;s solution was like, &#8220;Let me throw a bunch of Tesla Megapacks and a few other things.&#8221;

> **译**：Dylan Patel：而埃隆的解决方案则是：“不如我扔一堆特斯拉 Megapack 电池和一些其他东西进去吧。”

**Lex Fridman** `[03:52:03]`: Yeah, to symbolize that.

> **译**：Lex Fridman：对，以此来缓冲。

**Dylan Patel** `[03:52:03]`: Everyone has different solutions, but Meta&#8217;s, at least, was publicly and openly known, which is just like, set this operator. And what this operator does is it just makes the GPUs compute nothing so that the power doesn&#8217;t spike.

> **译**：Dylan Patel：每个人都有不同的解决方案，但 Meta 的方案至少是公开透明的，那就是设置这样一个操作算子。这个操作算子的作用就是让 GPU 什么都不算，从而避免功率飙升。

**Lex Fridman** `[03:52:14]`: But that just tells you how much power you&#8217;re working with. I mean, it&#8217;s insane. It&#8217;s insane.

> **译**：Lex Fridman：但这就告诉你他们处理的功率有多大了。我的意思是，这太疯狂了。真的太疯狂了。

**Nathan Lambert** `[03:52:18]`: People should just go to Google, like scale or what does X watts do, and go through all the scales from 1 watt to a kilowatt to a megawatt. You look and stare at that, and you&#8217;re how high on the list a gigawatt is, it&#8217;s mind-blowing.

> **译**：Lex Fridman：人们真应该去谷歌查一下，比如规模或者 X 瓦特能做什么，然后把从 1 瓦特到 1 千瓦再到 1 兆瓦的各个级别都过一遍。你盯着那些数字看就会发现，吉瓦（gigawatt）在列表里排得有多高，这简直太震撼了。

**Lex Fridman** `[03:52:34]`: Can you say something about the cooling? I know Elon&#8217;s using liquid cooling, I believe, in all cases. That&#8217;s a new thing. Most of them don&#8217;t use liquid cooling. Is there something interesting to say about the cooling?

> **译**：Lex Fridman：你能聊聊冷却系统吗？我听说埃隆在所有情况下都使用了液冷。这是一个新东西。大多数数据中心都不用液冷。关于冷却有什么有趣的事情可以说说吗？

**Dylan Patel** `[03:52:46]`: Yeah. So, air cooling has been the de facto standard. Throw a bunch of metal heat pipes, et cetera, and fans, and that&#8217;s cold. That&#8217;s been enough to cool it. People have been dabbling in water cooling. Google&#8217;s TPUs are water- cooled. So, they&#8217;ve been doing that for a few years. But with GPUs, no one&#8217;s ever done&#8230; And no one&#8217;s ever done the scale of water cooling that Elon just did. Now, next generation NVIDIA is for the highest-end GPU, it is mandatory water cooling. You have to water-cool it.

> **译**：Dylan Patel：可以。过去，风冷一直是事实上的标准。扔一堆金属散热管之类的东西，再加上风扇，这就叫冷。这曾经足以用来冷却了。人们也曾涉足水冷领域。谷歌的 TPU 就是水冷的。所以他们这样做了好几年。但在 GPU 领域，从来没有人做过……而且从来没有人做过埃隆刚刚搞出来的这种水冷规模。现在，对于英伟达下一代最高端的 GPU，水冷是强制要求的。你必须对它进行水冷。

**** `[03:53:16]`: But Elon did it on this current generation, and that required a lot of stuff. If you look at some of the satellite photos and stuff of the Memphis facility, there&#8217;s all these external water chillers that are sitting. Basically, it looks like a semi truck pod thing. What&#8217;s it called? The container? But really, those are water chillers, and he has 90 of those water chillers just sitting outside. Ninety different containers that chill the water, bring it back to the data center, and then you distribute it to all the chips, pull all the heat out and then send it back. And this is both a way to cool the chips, but also, it&#8217;s an efficiency thing.

**** `[03:53:49]`: And going back to that three vector thing, there is Memory Bandwidth FLOPS and interconnect. The closer the chips are together, the easier it is to do high-speed interconnects. And this is also a reason why you want to go water cooling is because you can just put the chips right next to each other, and therefore get higher speed connectivity.

**Lex Fridman** `[03:54:13]`: I got to ask you, in one of your recent posts, there&#8217;s a section called cluster measuring contest. So&#8230;

> **译**：Lex Fridman：我得问你，在你最近的一篇帖子中，有一个部分叫做“集群尺寸测量大赛”。所以……

**Dylan Patel** `[03:54:22]`: There&#8217;s another word there, but I won&#8217;t say it.

> **译**：Dylan Patel：那里其实还有另一个词，不过我就不说了。

**Lex Fridman** `[03:54:28]`: Who&#8217;s got the biggest now and who&#8217;s going to have the biggest?

> **译**：Lex Fridman：现在谁拥有最大的集群，谁又将拥有最大的集群？

**Dylan Patel** `[03:54:31]`: Today, individual largest is Elon. Right?

> **译**：Dylan Patel：就目前而言，单个规模最大的是埃隆。对吧？

**Lex Fridman** `[03:54:36]`: Right. Elon&#8217;s cluster.

> **译**：Lex Fridman：没错。埃隆的集群。

**Dylan Patel** `[03:54:36]`: Elon&#8217;s cluster in Memphis, 200,000 GPUs. Meta has 128,000, OpenAI has 100,000 now. Now to be clear, other companies have more GPUs than Elon. They just don&#8217;t have them in one place. And for training, you want them tightly connected. There&#8217;s some techniques that people are researching and working on that let you train across multiple regions. But for the most part, you want them all in one area so you can connect them highly with high-speed networking.

> **译**：Dylan Patel：埃隆在孟菲斯的集群有 20 万张 GPU。Meta 有 12.8 万张，OpenAI 现在有 10 万张。需要说明的是，其他公司拥有的 GPU 总数其实比埃隆更多。它们只是没有把这些 GPU 放在同一个地方。对于训练来说，你希望它们紧密连接。人们目前正在研究和探索一些技术，能够让你跨多个区域进行训练。但大多数情况下，你还是希望把它们放在同一个地方，以便通过高速网络将它们紧密连接起来。

**** `[03:55:02]`: And so, Elon today has 200,000 H100s, 100,000 H100s and 100,000 H200s. Meta, OpenAI, and Amazon all have on the scale of a hundred thousand, a little bit less. But next this year, people are building much more. Anthrophic and Amazon are building a cluster of 400,000 trainium 2, which is Amazon-specific chip trying to get away from NVIDIA. Meta and OpenAI have scales for hundreds of thousands. But by next year, you&#8217;ll have 500,000 to 700,000 GPU clusters. And note, those GPUs are much higher power consumption than existing ones. Hopper&#8217;s 700 watts, Blackwell goes to 1,200 watts.

**** `[03:55:45]`: So, the power per chip is growing and the number of chips is growing.

**Lex Fridman** `[03:55:50]`: Nuts. Elon said he&#8217;ll get to a million. Do you think that&#8217;s actually feasible?

> **译**：Lex Fridman：太疯狂了。埃隆说他要达到 100 万张。你觉得这真的可行吗？

**Dylan Patel** `[03:55:56]`: I mean, I don&#8217;t doubt Elon. The filings that he has for the power plant and the Tesla battery packs, it&#8217;s clear he has some crazy plans for Memphis. Permits and stuff is open record, but it&#8217;s not quite clear what the time scales are. I just never doubt Elon. He&#8217;s going to surprise us.

> **译**：Dylan Patel：我的意思是，我不会怀疑埃隆。他为发电厂和特斯拉电池组提交的备案文件表明，他对孟菲斯显然有一些疯狂的计划。许可证之类的是公开记录，但具体的具体时间表还不是很明确。我只是从来不会怀疑埃隆。他总会给我们带来惊喜。

**Lex Fridman** `[03:56:16]`: So, what&#8217;s the idea with these clusters? If you have a million GPUs, what percentage in a, let&#8217;s say 2 or 3 years, is used for training? What percent pre-training, and what percent is used for the actual computation?

> **译**：Lex Fridman：那么，这些集群的构想是什么？如果你有一百万张 GPU，在比如说 2 到 3 年的时间里，有多少百分比是用于训练的？预训练占多大比例，用于实际计算的又占多大比例？

**Dylan Patel** `[03:56:31]`: These mega clusters make no sense for inference. You could route inference there and just not train. But most of the inference capacity is being, &#8220;Hey, I&#8217;ve got a 30-megawatt data center here, I&#8217;ve got 50 megawatts here, I&#8217;ve got 100 here.&#8221; Whatever. I&#8217;ll just throw inference in all of those because the mega clusters, multi-gigawatt data centers, I want to train there because that&#8217;s where all of my GPUs are co-located where I can put them at a super high networking speed connected together. Because that&#8217;s what you need for training.

> **译**：Dylan Patel：这些超级集群用于推理是没有意义的。你可以把推理路由到那里，然后不做训练。但大部分推理算力都在做这样的事：“嘿，我这里有一个 30 兆瓦的数据中心，我这里有 50 兆瓦，我这里有 100 兆瓦。”诸如此类。我会把推理分散到所有这些地方，因为对于超级集群、多吉瓦级别的数据中心，我希望在那里进行训练，因为我所有的 GPU 都集中在那里，我可以把它们以超高的网络速度连接在一起。因为这正是训练所需要的。

**** `[03:56:58]`: Now with pre-training, this is the old scale. You can increase parameters, you did increase data, model gets better. That doesn&#8217;t apply anymore because there&#8217;s not much more data in the pre-training side. Yes, there&#8217;s video and audio and image that has not been fully taken advantage of, so there&#8217;s a lot more scaling. But a lot of people have transcript, taken transcripts out of YouTube videos, and that gets you a lot of the data. It doesn&#8217;t get you all of the learning value out of the video and image data, but&#8230;

**** `[03:57:23]`: There&#8217;s still scaling to be done on pre-training, but this post-training world is where all the FLOPS are going to be spent. The model&#8217;s going to play with itself, it&#8217;s going to self-play, it&#8217;s going to do verifiable tasks, it&#8217;s going to do computer use in sandboxes. It might even do simulated robotics things. All of these things are going to be environments where compute is spent in &#8220;post-training.&#8221; But I think it&#8217;s going to be good. We&#8217;re going to drop the post from post-training.

**Nathan Lambert** `[03:57:48]`: Yeah. Wow.

> **译**：Nathan Lambert：对。哇。

**Dylan Patel** `[03:57:49]`: It&#8217;s going to be pre-training and it&#8217;s going to be training, I think, at some point. [inaudible 03:57:53] At some point. Because for bulk of the last few years, pre-training has dwarfed post-training. But with these verifiable methods, especially ones that scale really potentially infinitely, like computer use in robotics, not just math and coding where you can verify what&#8217;s happening, those infinitely verifiable tasks, it seems you can spend as much compute as you want on this.

> **译**：Dylan Patel：我认为，在某种程度上，它将用于预训练，也将用于训练。[听不清 03:57:53] 在某种程度上。因为在过去几年的大部分时间里，预训练的规模一直让后训练（post-training）相形见绌。但随着这些可验证的方法，尤其是那些具有潜在无限扩展潜力的方法（比如计算机使用和机器人技术，而不仅仅是那些你能验证发生了什么的数学和编程），在这些无限可验证的任务上，你似乎可以在上面投入任意多的算力。

**Nathan Lambert** `[03:58:13]`: Especially at the context length increase because the end of pre-training is when you increase the context length for these models. And we&#8217;ve talked earlier in the conversation about how the context length, when you have a long input, is much easier to manage than output. And a lot of these post-training and reasoning techniques rely on a ton of sampling, and it&#8217;s becoming increasingly long context. So just like effectively, your compute efficiency goes down.

> **译**：Nathan Lambert：特别是随着上下文长度的增加，因为预训练的结束标志正是你为这些模型增加上下文长度的时候。我们在对话前面也讨论过，当你有很长的输入时，上下文长度比输出要更容易管理。而且许多后训练和推理技术都依赖于大量的采样，并且上下文正变得越来越长。所以实际上，你的计算效率会下降。

**** `[03:58:36]`: I think FLOPS is the standard for how you measure it. But with RL, and you have to do all of these things where you move your weights around in a different way than at pre-training and just generation, it&#8217;s going to be become less efficient and FLOPS is going to be less of a useful term. And then as the infrastructure gets better, it&#8217;s probably going to go back to FLOPS.

**Lex Fridman** `[03:58:57]`: So, all of the things we&#8217;ve been talking about is most likely going to be NVIDIA, right? Is there any competitors of GPU?

> **译**：Lex Fridman：所以我们一直在讨论的所有这些事情，最后很可能还是英伟达的主场，对吧？现在还有没有其他 GPU 的竞争对手？

**Dylan Patel** `[03:59:03]`: Google kind of ignored them. I was getting-

> **译**：Dylan Patel：谷歌之前有点忽视了它们。我当时在……

**Nathan Lambert** `[03:59:06]`: I was like, &#8220;Ah?&#8221;

> **译**：Nathan Lambert：我当时心想：“啊？”

**Lex Fridman** `[03:59:08]`: What&#8217;s the story with TPU? What&#8217;s the&#8230;

> **译**：Lex Fridman：TPU 的故事到底是怎样的？有什么……

**Dylan Patel** `[03:59:10]`: TPU is awesome. It&#8217;s great. Google is, they&#8217;re a bit more tepid on building data centers for some reason. They&#8217;re building big data centers, don&#8217;t get me wrong, and they actually have the biggest cluster. I was talking about NVIDIA clusters. They actually have the biggest cluster. Period.

> **译**：Dylan Patel：TPU 太棒了，真的很厉害。不过出于某些原因，谷歌在建设数据中心方面表现得稍微保守了一些。别误会，他们也在建大型数据中心，而且他们实际上拥有最大的集群——我刚才说的是英伟达集群，但谷歌其实拥有最大的集群，没有之一。

**** `[03:59:25]`: But the way they do it is very interesting. They have two data center super regions in that the data center isn&#8217;t physically&#8230; All of the GPUs aren&#8217;t physically on one site but they&#8217;re like 30 miles from each other. And they&#8217;re not GPUs, TPUs. In Iowa and Nebraska, they have four data centers that are just right next to each other.

**Lex Fridman** `[03:59:44]`: Why doesn&#8217;t Google flex its cluster size?

> **译**：Lex Fridman：为什么谷歌不秀一下他们集群的规模呢？

**Dylan Patel** `[03:59:48]`: Go to multi-data center training, there&#8217;s good images in there. I&#8217;ll show you what I mean. It&#8217;s just semi-analysis multi-data center.

> **译**：Dylan Patel：去看看多数据中心训练相关的资料，里面有很多很好的图片，我给你展示一下我指的是什么。那篇半分析（SemiAnalysis）的文章里就有多数据中心的介绍。

**** `[03:59:56]`: This is an image of what a standard Google data center looks like. By the way, their data centers look very different than anyone else&#8217;s data centers.

**Lex Fridman** `[04:00:01]`: What are we looking at here?

> **译**：Lex Fridman：我们现在看到的是什么？

**Dylan Patel** `[04:00:03]`: So if you see this image, in the center, there are these big rectangular boxes. Those are where the actual chips are kept. And then if you scroll down a little bit further, you can see there&#8217;s these water pipes, there&#8217;s these chiller cooling towers in the top, and a bunch of diesel generators. The diesel generators are backup power. The data center itself look physically smaller than the water chillers. The chips are actually easier to keep together, but then cooling all the water for the water cooling is very difficult.

> **译**：Dylan Patel：如果你看这张图片，中心部位那些大型长方形箱子就是实际放置芯片的地方。再往远处看一点，你可以看到水管、顶部有制冷冷却塔，还有一大堆柴油发电机。柴油发电机是作为备用电源的。从物理上看，数据中心本身看起来比水冷却器还要小一些；芯片本身其实更容易集中放置，但要为水冷系统输送并冷却所有这些水，是非常困难的。

**** `[04:00:33]`: So, Google has a very advanced infrastructure that no one else has for the TPU. And what they do is they&#8217;ve stamped a bunch of these data centers out in a few regions. So if you go a little bit further down&#8230; This is a Microsoft. This is in Arizona. This is where GPT-5 &#8220;will be trained.&#8221;

**Nathan Lambert** `[04:00:52]`: If it doesn&#8217;t exist already.

> **译**：Nathan Lambert：如果现在还没有建好的话。

**Dylan Patel** `[04:00:54]`: Yeah, if it doesn&#8217;t exist already. But each of these data centers, I&#8217;ve shown a couple images of them, they&#8217;re really closely co-located in the same region. Nebraska, Iowa. And then they also have a similar one in Ohio complex. And so, these data centers are really close to each other. And what they&#8217;ve done is they&#8217;ve connected them super high bandwidth with fiber. And so, these are just a bunch of data centers.

> **译**：Dylan Patel：对，如果现在还没建好的话。不过其中每一个数据中心——我之前展示过几张图片——它们在同一个地区（比如内布拉斯加州、爱荷华州）靠得非常近。他们在俄亥俄州还有一个类似的综合园区。所以，这些数据中心彼此靠得极近，他们通过光纤把它们连接起来，实现了超高带宽互联。因此，这些实际上是由多个紧密相连的数据中心组成的集群。

**** `[04:01:15]`: And the point here is that Google has a very advanced infrastructure, very tightly connected in a small region. So, Elon will always to have the biggest cluster fully connected because it&#8217;s all in one building, and he&#8217;s completely right on that. Google has the biggest cluster but you have to spread over three sites, and by a significant margin. We have to go across multiple sites.

**Lex Fridman** `[04:01:35]`: Why doesn&#8217;t Google compete with NVIDIA? Why don&#8217;t they sell TPUs?

> **译**：Lex Fridman：为什么谷歌不跟英伟达竞争？为什么他们不外售 TPU？

**Dylan Patel** `[04:01:41]`: I think there&#8217;s a couple of problems with it. It&#8217;s like, one, TPU has been a form of allowing search to be really freaking cheap and build models for that. And so, a big chunk of the search, GPU purchases or TPU purchases or big chunk of Google&#8217;s purchases and usage, all of it is for internal workloads. Whether it be search, now Gemini, YouTube, all these different applications that they have ads. These are where all their TPUs are being spent and that&#8217;s what they&#8217;re hyper-focused on. And so, there&#8217;s certain aspects of the architecture that are optimized for their use case that are not optimized elsewhere.

> **译**：Dylan Patel：我觉得这里面有几个问题。首先，TPU 一直是让搜索成本变得极其低廉并据此构建模型的途径。因此，在谷歌的采购和使用中，很大一部分搜索相关的 GPU 或 TPU 采购以及谷歌的大部分采购和使用，全部都是用于内部工作负载。无论是搜索、现在的 Gemini、YouTube，还是他们拥有广告业务的各种不同应用，这些地方消耗了他们所有的 TPU，而这正是他们高度专注的核心。因此，其架构的某些方面是针对他们自身的用例进行优化的，并没有针对外部其他场景进行优化。

**** `[04:02:21]`: One simple one is they&#8217;ve open sourced a Gemma model, and they called it Gemma-7B. But then, it&#8217;s actually 8 billion parameters because the vocabulary is so large. And the reason they made the vocabulary so large is because TPUs matrix multiply unit is massive because that&#8217;s what they&#8217;ve optimized for. And so they decided, &#8220;Oh, well, I&#8217;ll just make the vocabulary large, too.&#8221; Even though it makes no sense to do so in such a small model, because that fits on their hardware. Gemma doesn&#8217;t run it as efficiently on a GPU as a Llama does. But vice versa, Llama doesn&#8217;t run as efficiently on a TPU as a Gemma does.

**** `[04:02:53]`: There&#8217;s certain aspects of hardware, software co-design. All their search models are there, ranking and recommendation models, all these different models that are AI but not like gen AI have been hyper optimized with TPUs forever. The software stack is super optimized. But all of this software stack has not been released publicly at all. Very small portions of it. JAX and XLA have been. But the experience when you&#8217;re inside of Google and you&#8217;re training on TPUs as a researcher, you don&#8217;t need to know anything about the hardware in many cases, right? It&#8217;s pretty beautiful.

**Nathan Lambert** `[04:03:24]`: They all loved it.

> **译**：Nathan Lambert：他们都很喜欢。

**Dylan Patel** `[04:03:24]`: But as soon as you step outside-

> **译**：Dylan Patel：但一旦你走出去……

**Nathan Lambert** `[04:03:25]`: A lot of them go back. They leave Google and then they go back.

> **译**：Nathan Lambert：他们中的很多人又回去了。他们离开谷歌，然后又回去了。

**Lex Fridman** `[04:03:28]`: Yeah.

> **译**：Lex Fridman：对。

**Dylan Patel** `[04:03:29]`: Yeah. They leave and they start a company because they have all of these amazing research ideas. And they&#8217;re like, &#8220;Wait. Infrastructure&#8217;s hard, software is hard.&#8221; And this is on GPUs. Or if they try to use TPUs, same thing, because they don&#8217;t have access to all this code. And so it&#8217;s like, how do you convince a company whose golden goose is search where they&#8217;re making hundreds of billions of dollars from, to start selling GPU or TPUs which they used to only buy a couple of billion of&#8230;

> **译**：Dylan Patel：对，他们离开后创办了一家公司，因为他们脑子里有所有这些惊人的研究想法，然后他们发现：“等等，基础设施很难，软件也很难。”这还是在 GPU 上；如果他们试图使用 TPU，情况也完全一样，因为他们无法访问所有这些底层代码。所以这就变成了一个问题：你该如何说服一家以“搜索”为下金蛋的母鸡、并且靠它赚取数千亿美元的公司，转而去销售他们以前每年只会自己采购几十亿美元的 GPU 或 TPU 呢……

**** `[04:03:51]`: I think in 2023, they bought a couple of billion. And now, they&#8217;re buying like 10 billion to $15 billion worth. But how do you convince them that they should just buy twice as many and figure out how to sell them, and make $30 billion? Who cares about making $30 billion?

**Lex Fridman** `[04:04:05]`: Won&#8217;t that 30 billion exceed actually the search profit eventually?

> **译**：Lex Fridman：随着时间推移，这 300 亿美元的投入难道最终不会超过搜索带来的利润吗？

**Dylan Patel** `[04:04:11]`: You&#8217;re always going to make more money on services than&#8230;

> **译**：Dylan Patel：服务带来的利润总是会比……

**Lex Fridman** `[04:04:14]`: Always.

> **译**：Lex Fridman：永远都是。

**Dylan Patel** `[04:04:15]`: I mean, yeah. To be clear, today, people are spending a lot more on hardware than they are with the services because the hardware front runs the service spend. But-

> **译**：Dylan Patel：我的意思是，是的。需要明确的是，今天大家在硬件上的支出远大于在服务上的支出，因为硬件投入会走在服务变现的前面。但是——

**Lex Fridman** `[04:04:25]`: You&#8217;re investing, yeah.

> **译**：Lex Fridman：你这是在投资，对吧。

**Dylan Patel** `[04:04:27]`: &#8230; if there&#8217;s no revenue for AI stuff or not enough revenue, then obviously, it&#8217;s going to blow up. People won&#8217;t continue to spend on GPUs forever. And NVIDIA is trying to move up the stack with software that they&#8217;re trying to sell and licensed and stuff. But Google has never had that DNA of like, &#8220;This is a product we should sell.&#8221; The Google Cloud, which is a separate organization from the TPU team, which is a separate organization from the DeepMind team, which is a separate organization from the Search team. There&#8217;s a lot of bureaucracy here.

> **译**：Dylan Patel：——如果人工智能相关业务没有产生足够的收入，或者说营收跟不上，那么泡沫显然会破裂，人们不会永远无休止地在 GPU 上砸钱。英伟达正试图通过他们试图销售和授权的软件等产品向上游栈发展。但谷歌从来没有过这种基因，觉得“这是一个我们应该拿去卖的产品”。谷歌云（Google Cloud）是一个独立于 TPU 团队的组织，TPU 团队又独立于 DeepMind 团队，DeepMind 团队又独立于搜索团队。这里面存在着相当多的官僚主义。

**Lex Fridman** `[04:04:52]`: Wait. Google Cloud is a separate team than the TPU team?

> **译**：Lex Fridman：等等。谷歌云和 TPU 团队竟然是不同的团队吗？

**Dylan Patel** `[04:04:55]`: Technically, TPU sits under infrastructure, which sits under Google Cloud. But Google Cloud, for renting stuff-

> **译**：Dylan Patel：严格来说，TPU 隶属于基础设施部门，而基础设施部门隶属于谷歌云。但是谷歌云为了对外租赁各种资源……

**Dylan Patel** `[04:05:00]`: &#8230; But Google cloud for renting stuff and TPU architecture are very different goals, and hardware and software, all of this, right? The Jax XLA teams do not serve Google&#8217;s customers externally. Whereas NVIDIA&#8217;s various CUDA teams for things like NCCL serve external customers. The internal teams like Jax and XLA and stuff, they more so serve DeepMind and Search, right? And so their customer is different. They&#8217;re not building a product for them.

> **译**：Dylan Patel：……但谷歌云用于出租资源的业务与 TPU 架构有着截然不同的目标，硬件、软件各方面都是如此，对吧？Jax 和 XLA 团队并不直接服务于谷歌的外部客户。而英伟达针对 NCCL 等技术推出的各种 CUDA 团队则服务于外部客户。像 Jax 和 XLA 这样的内部团队，更多是服务于 DeepMind 和搜索业务，对吧？所以他们的客户群体是不同的，他们并不是在为外部开发一款通用产品。

**Lex Fridman** `[04:05:27]`: Do you understand why AWS keeps winning versus Azure for cloud versus Google Cloud?

> **译**：Lex Fridman：你明白为什么 AWS 在云计算领域一直能击败 Azure 和谷歌云吗？

**Dylan Patel** `[04:05:34]`: Yeah, there&#8217;s-

> **译**：Dylan Patel：对，这里面有……

**Lex Fridman** `[04:05:35]`: Google Cloud is tiny, isn&#8217;t it, relative to AWS?

> **译**：Lex Fridman：谷歌云的规模很小，对吧，相对于 AWS 而言？

**Dylan Patel** `[04:05:37]`: Google Cloud is third. Yeah. Microsoft is the second biggest, but Amazon is the biggest, right?

> **译**：Dylan Patel：谷歌云排在第三位。是的，微软是第二大，但亚马逊是最大的，对吧？

**Lex Fridman** `[04:05:37]`: Yeah.

> **译**：Lex Fridman：对。

**Dylan Patel** `[04:05:43]`: And Microsoft deceptively sort of includes Microsoft Office 365 and things like that, some of these enterprise-wide licenses. So in reality, the gulf is even larger. Microsoft is still second though, right? Amazon is way bigger. Why? Because using AWS is better and easier. And in many cases, it&#8217;s cheaper-

> **译**：Dylan Patel：而且微软在统计时带有一些欺骗性，它把 Microsoft Office 365 之类的产品以及一些企业级全套许可证也计算进去了。所以实际上，它们之间的差距甚至比表面上还要大。不过微软仍然稳居第二，对吧？亚马逊的体量要大得多。为什么？因为使用 AWS 更好用、更简单，而且在很多情况下它更便宜……

**Nathan Lambert** `[04:06:00]`: It was first.

> **译**：Nathan Lambert：因为它出现得最早。

**Dylan Patel** `[04:06:00]`: And it&#8217;s first. It was first.

> **译**：Dylan Patel：而且它是第一名。它确实是最早的。

**Lex Fridman** `[04:06:00]`: Yeah. But there&#8217;s a lot of things that are first that lose the-

> **译**：Lex Fridman：`[04:06:00]`：是的。但有很多东西是先发却失去了——

**Nathan Lambert** `[04:06:03]`: Well, it&#8217;s harder to switch than it is to-

> **译**：Nathan Lambert：`[04:06:03]`：嗯，转换起来比……更难。

**Lex Fridman** `[04:06:05]`: Yeah, okay.

> **译**：Lex Fridman：`[04:06:05]`：好吧，行。

**Dylan Patel** `[04:06:05]`: AWS is-

> **译**：Dylan Patel：`[04:06:05]`：AWS 是……

**Lex Fridman** `[04:06:05]`: Because there&#8217;s large-

> **译**：Lex Fridman：`[04:06:05]`：因为有大量的……

**Nathan Lambert** `[04:06:07]`: There&#8217;s big fees for switching too.

> **译**：Nathan Lambert：`[04:06:07]`：切换也有很高的费用。

**Dylan Patel** `[04:06:09]`: AWS generates over 80% of Amazon&#8217;s profit. I think over 90%.

> **译**：Dylan Patel：`[04:06:09]`：AWS 创造了亚马逊 80% 以上的利润。我觉得超过 90% 了。

**Lex Fridman** `[04:06:13]`: That&#8217;s insane.

> **译**：Lex Fridman：`[04:06:13]`：这太疯狂了。

**Dylan Patel** `[04:06:13]`: The distribution centers are just like one day we&#8217;ll decide to make money from this, but they haven&#8217;t yet, right? They make tiny little profit from it.

> **译**：Dylan Patel：`[04:06:13]`：那些分销中心就像是“总有一天我们会决定从中赚钱”，但他们还没这么做，对吧？他们从中赚取的利润微乎其微。

**Nathan Lambert** `[04:06:20]`: Yeah, one day Amazon Prime will triple in price.

> **译**：Nathan Lambert：`[04:06:20]`：对，总有一天 Amazon Prime 的价格会翻三倍。

**Lex Fridman** `[04:06:22]`: You would think they would improve AWS interface because it&#8217;s horrible. It&#8217;s clunky, but everybody is.

> **译**：Lex Fridman：`[04:06:22]`：你可能会觉得他们应该改善 AWS 的界面，因为它实在太糟糕了。又笨重又难用，但大家都在用。

**Nathan Lambert** `[04:06:31]`: Yeah, one would think.

> **译**：Nathan Lambert：`[04:06:31]`：对，大家都会这么想。

**Dylan Patel** `[04:06:33]`: I think actually Google&#8217;s interface is sometimes nice, but it&#8217;s also they don&#8217;t care about anyone besides their top customers.

> **译**：Dylan Patel：`[04:06:33]`：其实我觉得谷歌的界面有时还挺不错的，但他们根本不在乎顶级客户之外的任何人。

**Lex Fridman** `[04:06:38]`: Exactly.

> **译**：Lex Fridman：`[04:06:38]`：确实。

**Dylan Patel** `[04:06:39]`: And their customer service sucks and they have a lot less-

> **译**：Dylan Patel：`[04:06:39]`：而且他们的客服很烂，并且他们的资源少得多……

**Lex Fridman** `[04:06:42]`: I mean, all these companies, they optimize for the big customers. Yeah, it&#8217;s supposed to be for business.

> **译**：Lex Fridman：`[04:06:42]`：我是说，所有这些公司，他们都是为大客户进行优化的。是的，它本来就是面向企业的。

**Dylan Patel** `[04:06:47]`: Amazon has always optimized for the small customer too though. Obviously they optimize a lot for the big customer, but when they started, they just would go to random Bay Area things and give out credits or just put in your credit card and use us back in the early days. The business has grown with them and [inaudible 04:07:04]. Why is Snowflake all over Amazon? Because Snowflake in the beginning, when Amazon didn&#8217;t care about them, was still using Amazon. And then of course one day Snowflake and Amazon has a super huge partnership, but this is the case. Amazon&#8217;s user experience and quality is better.

> **译**：Dylan Patel：`[04:06:47]`：不过亚马逊一直也很为小客户进行优化。当然，他们针对大客户做了很多优化，但在他们刚起步的时候，他们会去湾区的各种活动发放额度，或者在早期直接让你输入信用卡就能使用。业务随之不断发展，并且 `[inaudible 04:07:04]`。为什么 Snowflake 在亚马逊上到处都是？因为 Snowflake 在早期、当亚马逊还不在乎他们的时候，就一直在使用亚马逊。当然，后来 Snowflake 和亚马逊建立了一场超级庞大的合作关系，但事实就是这样。亚马逊的用户体验和质量要更好。

**** `[04:07:17]`: Also, a lot of the silicon they&#8217;ve engineered makes them have a lower cost structure in traditional cloud, storage, CPU networking, that kind of stuff than in databases. I think four of Amazon&#8217;s top five revenue products, margin products like gross profit products are all database-related products like Redshift and all these things. So Amazon has a very good silicon to user experience like entire pipeline with AWS. I think Google, their silicon teams, they have awesome silicon internally, TPU, the YouTube chip, some of these other chips that they&#8217;ve made. And the problem is they&#8217;re not serving external customers, they&#8217;re serving internal customers, right?

**Nathan Lambert** `[04:07:58]`: I mean, NVIDIA&#8217;s entire culture is designed from the bottom up to do this. There&#8217;s this recent book, The NVIDIA Way by Tae Kim, that details this and how they look for future opportunities and ready their CUDA software libraries to make it so that new applications of high-performance computing can very rapidly be evolved on CUDA and NVIDIA chips. And that is entirely different than Google as a services business.

> **译**：Nathan Lambert：`[04:07:58]`：我是说，NVIDIA 的整个企业文化从底层就是为了这个而设计的。Tae Kim 最近有一本书叫《The NVIDIA Way》（英伟达之道），里面详细讲述了这一点，以及他们如何寻找未来的机会并准备好他们的 CUDA 软件库，从而让高性能计算的新应用能够非常迅速地在 CUDA 和 NVIDIA 芯片上发展演进。这与作为服务业务的谷歌完全不同。

**Lex Fridman** `[04:08:24]`: I mean NVIDIA, it should be said, is a truly special company. I mean there&#8217;s the culture of everything. They&#8217;re really optimized for that kind of thing. Speaking of which, is there somebody that can even challenge NVIDIA hardware-wise? Intel? AMD?

> **译**：Lex Fridman：`[04:08:24]`：我是说，NVIDIA 必须得说是一家真正特殊的公司。我是说从文化到方方面面。他们确实针对这种事情进行了极佳的优化。说到这里，有没有谁在硬件层面上甚至能对 NVIDIA 构成挑战？Intel？AMD？

**Dylan Patel** `[04:08:39]`: I really don&#8217;t think so. We went through a very long process of working with AMD on training on their GPUs inference and stuff. And they&#8217;re decent, their hardware is better in many ways than in NVIDIA&#8217;s. The problem is their software is really bad and I think they&#8217;re getting better, right? They&#8217;re getting better, faster, but the gulf is so large and they don&#8217;t spend enough resources on it or haven&#8217;t historically, right? Maybe they&#8217;re changing their tune now, but for multiple months we were submitting the most bugs like us semi-analysis like what the fuck? Why are we submitting the most bugs? Because they only cared about their biggest customers and so they&#8217;d ship them a private image, blah, blah, blah. And it&#8217;s like, &#8220;Okay, but I am just using PyTorch and I want to use the publicly available libraries,&#8221; and you don&#8217;t care about that. So they&#8217;re getting better, but I think AMD is not possible. Intel is obviously in dire straits right now and needs to be saved somehow. Very important for national security, for American technology comments.

> **译**：Dylan Patel：`[04:08:39]`：我真的不这么认为。我们经历了一个非常漫长的过程，与 AMD 合作在其 GPU 上进行训练、推理等工作。他们很不错，他们的硬件在很多方面其实比 NVIDIA 更好。问题在于他们的软件真的很烂，而且我认为他们在变好，对吧？他们变得越来越快，但鸿沟实在太大了，他们投入的资源不够，或者历史上没有投入足够资源，对吧？也许他们现在改变态度了，但有几个月时间，我们提交了最多的 Bug——像我们 Semi-Analysis 这样的机构——搞什么鬼？为什么我们要提交最多的 Bug？因为他们只关心他们最大的客户，所以他们会给他们发布一个私有镜像，等等诸如此类。这就好像是，“好吧，但我只是在用 PyTorch，我想使用公开可用的库”，而你们根本不在乎这一点。所以他们正在变好，但我认为 AMD 是不可能（超越的）。Intel 显然目前处于水深火热之中，急需某种方式的拯救。这对国家安全、对美国科技话语权非常重要。

**Lex Fridman** `[04:09:39]`: Can you explain the obviously, so why are they in dire straits?

> **译**：Lex Fridman：`[04:09:39]`：你能解释一下显然……所以他们为什么会处于水深火热之中？

**Dylan Patel** `[04:09:41]`: Going back to earlier, only three companies can R&#038;D, right? Taiwan Hsinchu, Samsung [inaudible 04:09:49], and then Intel Hillsboro. Samsung&#8217;s doing horribly. Intel&#8217;s doing horribly. We could be in a world where there&#8217;s only one company that can do R&#038; and that one company already manufactures most of chips. They&#8217;ve been gaining market share anyways, but that&#8217;s a critical thing. So what happens to Taiwan means the rest of the world, semiconductor industry and therefore tech relies on Taiwan and that&#8217;s obviously precarious as far as Intel, they&#8217;ve been slowly, steadily declining. They were on top of servers and PCs, but now Apple&#8217;s done the M1 and Nvidia&#8217;s releasing a PC chip and Qualcomm&#8217;s releasing a PC chip.

> **译**：Dylan Patel：`[04:09:41]`：回到刚才的话题，只有三家公司能够进行研发（R&D），对吧？中国台湾新竹、三星 `[inaudible 04:09:49]`，还有 Intel 希尔斯伯勒。三星表现糟糕。Intel 表现糟糕。我们可能会面临这样一个世界：只有一家公司能够进行研发，而那家公司已经制造了大部分芯片。无论如何，他们的市场份额一直在增长，但这很关键。所以中国台湾发生的事情意味着世界其他地方、半导体产业以及因此而来的科技行业都依赖于中国台湾，这显然是充满风险的。至于 Intel，他们一直在缓慢而稳定地衰落。他们曾经在服务器和 PC 领域名列前茅，但现在苹果推出了 M1，Nvidia 要推出 PC 芯片，高通也要推出 PC 芯片。

**** `[04:10:21]`: And in servers, hyperscalers are all making their own ARM-based server chips and Intel has no AI silicon like wins. They have very small wins and they never got into mobile because they said no to the iPhone and all these things have compounded and they&#8217;ve lost their process technology leadership. They were ahead for 20 years and now they&#8217;re behind by at least a couple years and they&#8217;re trying to catch back up and we&#8217;ll see if their 18A, 14A strategy works out where they try and leapfrog TSMC like and Intel is just losing tons of money anyways, and they just fired their CEO, even though the CEO was the only person who understood the company well, right? We&#8217;ll see. He was not the best, but he was pretty good relatively technical guy.

**Lex Fridman** `[04:11:01]`: Where does Intel make most of its money? The CPUs though.

> **译**：Lex Fridman：`[04:11:01]`：Intel 大部分钱是从哪儿赚的？是 CPU 吗？

**Dylan Patel** `[04:11:04]`: PCs and data center CPUs, yeah, but data center CPUs are all going cloud and Amazon, Microsoft, Google are making ARM-based CPUs. And then PC side, AMD&#8217;s gained market share, Nvidia&#8217;s launching a chip, that&#8217;s not going to be a success, right? MediaTek, Qualcomm ever launched chips. Apple&#8217;s doing well. They could get squeezed a little bit in PC, although PC generally I imagine will just stick Intel mostly for Windows side.

> **译**：Dylan Patel：`[04:11:04]`：PC 和数据中心 CPU，是的，但数据中心 CPU 都在走向云端，亚马逊、微软、谷歌都在制造基于 ARM 的 CPU。而在 PC 端，AMD 赢得了市场份额，Nvidia 正在推出一款芯片——虽然不会大获成功，对吧？联发科、高通也曾经推出过芯片。苹果表现不错。他们在 PC 领域可能会受到一些挤压，尽管我猜想 PC 领域通常在 Windows 端主要还是会坚守 Intel。

## Who wins the race to AGI?

**Lex Fridman** `[04:11:27]`: Let&#8217;s talk about the broad AI race. Who do you think wins? We talked about Google, Meta.

> **译**：Lex Fridman：`[04:11:27]`：我们来谈谈宏观的 AI 竞赛。你认为谁会赢？我们讨论过谷歌、Meta。

**Nathan Lambert** `[04:11:33]`: The default leader has been Google because of their infrastructure advantage.

> **译**：Nathan Lambert：`[04:11:33]`：默认的领先者一直是谷歌，因为他们拥有基础设施优势。

**Lex Fridman** `[04:11:37]`: Well, in the news, OpenAI is the leader.

> **译**：Lex Fridman：`[04:11:37]`：嗯，在新闻里，OpenAI 才是领先者。

**Nathan Lambert** `[04:11:40]`: They&#8217;re the leading in the narrative.

> **译**：Nathan Lambert：`[04:11:40]`：他们在舆论上是领先的。

**Dylan Patel** `[04:11:42]`: They have the best model.

> **译**：Dylan Patel：`[04:11:42]`：他们拥有最好的模型。

**Nathan Lambert** `[04:11:43]`: They have the best model that people can use and they&#8217;re experts-Experts.

> **译**：Nathan Lambert：`[04:11:43]`：他们拥有人们能用的最好的模型，而且他们是专家——专家。

**Dylan Patel** `[04:11:47]`: And they have the most AI revenue.

> **译**：Dylan Patel：`[04:11:47]`：而且他们拥有最多的 AI 收入。

**Nathan Lambert** `[04:11:48]`: Yeah. OpenAI is winning.

> **译**：Nathan Lambert：`[04:11:48]`：对。OpenAI 正在赢。

**Lex Fridman** `[04:11:51]`: So who&#8217;s making money on AI right now? Is anyone making money?

> **译**：Lex Fridman：`[04:11:51]`：那么现在到底是谁在靠 AI 赚钱？有人在赚钱吗？

**Dylan Patel** `[04:11:55]`: So accounting profit-wise, Microsoft is making money, but they&#8217;re spending a lot of CapEx and that gets depreciated over years. Meta&#8217;s making tons of money with recommendation systems, which is AI, but not with Llama, right? Llama&#8217;s losing money for sure. I think Anthropic and OpenAI are obviously not making money otherwise they wouldn&#8217;t be raising money. They have to raise money to build more. Although theoretically they are making money. You spent a few hundred million dollars on GPT-4 and it&#8217;s doing billions in revenue. So obviously it&#8217;s making money. Although they had to continue to research to get the compute efficiency wins and moved down the curve to get that 1200x that has been achieved for GPT-3. Maybe we&#8217;re only at a couple hundred X now, but know with GPT-4 Turbo and 4.0 And there&#8217;ll be another one probably cheaper than GPT-4.0 even that comes out at some point.

> **译**：Dylan Patel：`[04:11:55]`：所以从会计利润的角度来看，微软在赚钱，但他们花了很多资本支出（CapEx），这些支出需要在多年内进行折旧。Meta 通过推荐系统赚取了海量利润，推荐系统虽然是 AI，但并不是指 Llama，对吧？Llama 肯定是在亏钱的。我认为 Anthropic 和 OpenAI 显然没有赚钱，否则他们就不会去融资了。他们必须融资来构建更多设施。尽管从理论上讲他们在赚钱。你在 GPT-4 上花了几亿美元，而它的收入达到了数十亿。所以很显然它是在赚钱。尽管他们必须继续进行研究以获得算力效率的提升，并沿着曲线向下移动，以实现针对 GPT-3 曾经实现过的 1200 倍提升。也许我们现在只有几百倍，但你知道的，随着 GPT-4 Turbo 和 4.0 的出现，而且很可能会在某个时候推出比 GPT-4.0 还要便宜的新版本。

**Lex Fridman** `[04:12:45]`: And that research costs a lot of money.

> **译**：Lex Fridman：`[04:12:45]`：而且这种研究需要花很多钱。

**Dylan Patel** `[04:12:48]`: Yep, exactly.

> **译**：Dylan Patel：没错，完全是这样。

**Lex Fridman** `[04:12:49]`: That&#8217;s the thing that I guess is not talked about with the cost, that when you&#8217;re referring to the cost of the model, it&#8217;s not just the training or the test runs, it&#8217;s the actual research, the manpower.

> **译**：Lex Fridman：这就是大家在讨论成本时往往忽视的一点，当你指代模型的成本时，它不仅仅是训练或测试运行的费用，还包括实际的研究和人力成本。

**Dylan Patel** `[04:13:02]`: Yeah, to do things like reasoning right now that exists. They&#8217;re going to scale it. They&#8217;re going to do a lot of research still. I think people focus on the payback question, but it&#8217;s really easy to just be like, well, GDP is humans and industrial capital. And if you can make intelligence cheap, then you can grow a lot, right? That&#8217;s the sort of dumb way to explain it. But that&#8217;s sort of what basically the investment thesis is. I think only Nvidia is actually making tons of money and other hardware vendors, the hyperscalers are all on paper making money, but in reality they&#8217;re spending a lot more on purchasing the GPUs, which you don&#8217;t know if they&#8217;re still going to make this much money on each GPU in two years, right?

> **译**：Dylan Patel：是的，比如现在已经存在的推理能力，他们会对其进行规模化，还会做大量研究。我觉得大家都在关注投资回报率的问题，但其实很好理解，GDP不外乎就是人类和工业资本。如果你能把智能变得极其便宜，那你就能实现巨大的增长，对吧？这算是比较直观的解释方式，但基本上也就是这个投资逻辑。我觉得现在只有英伟达和其他硬件供应商在赚大钱，而那些超大规模云厂商虽然账面上在赚钱，但实际上他们花在购买 GPU 上的资金极其庞大，两年后他们还能从每个 GPU 上赚到这么多钱吗？这可说不准。

**** `[04:13:40]`: You don&#8217;t know if all of a sudden OpenAI goes kapoof and now Microsoft has hundreds of thousands of GPUs they were renting to OpenAI that they paid for themselves with their investment in them that no longer have a customer. This is always a possibility. I don&#8217;t believe that. I think OpenAI will keep raising money. I think others will keep raising money because the returns from it are going to be eventually huge once we have AGI.

**Lex Fridman** `[04:14:08]`: So do you think multiple companies will get, let&#8217;s assume-

> **译**：Lex Fridman：那你觉得会有多家公司——假设……

**Dylan Patel** `[04:14:11]`: I don&#8217;t think it&#8217;s winner take all.

> **译**：Dylan Patel：我不认为这是赢者通吃的格局。

**Lex Fridman** `[04:14:12]`: Okay, so let&#8217;s not call it AGI whatever. It&#8217;s like a single day. It&#8217;s a gradual thing-

> **译**：Lex Fridman：好吧，那我们先不说是不是叫 AGI 什么的。这其实是个渐进的过程……

**Nathan Lambert** `[04:14:18]`: Powerful AI. Super powerful AI.

> **译**：Nathan Lambert：强大的 AI。超级强大的 AI。

**Lex Fridman** `[04:14:20]`: But it&#8217;s a gradually increasing set of features that are useful and make-

> **译**：Lex Fridman：但它是一组逐渐增加的、有用且能……

**Nathan Lambert** `[04:14:20]`: Rapidly increasing set of features.

> **译**：Nathan Lambert：是一组迅速增加的功能。

**Lex Fridman** `[04:14:25]`: Rapidly increasing set of features. So you&#8217;re saying a lot of companies will be&#8230; It just seems absurd that all of these companies are building gigantic data centers.

> **译**：Lex Fridman：一组迅速增加的功能。所以你的意思是会有很多公司…… 所有这些公司都在建造庞大的数据中心，这看起来确实有点荒谬。

**Nathan Lambert** `[04:14:41]`: There are companies that will benefit from AI but not because they train the best model. Meta has so many avenues to benefit from AI and all of their services. People are there. People spend time on that as platforms, and it&#8217;s a way to make more money per user per hour.

> **译**：Nathan Lambert：有些公司能从 AI 中受益，但并不一定是因为它们训练出了最好的模型。Meta 有非常多的途径可以通过其各项服务从 AI 中受益。用户都在那里，大家在这些平台上花费时间，这正是提高每个用户每小时创收能力的途径。

**Lex Fridman** `[04:14:54]`: It seems like Google X/X AI/ Tesla important to say. And then Meta will benefit not directly from the AI like the LLMs, but from the intelligence, like the additional boost of intelligence to the products they already sell. So whether that&#8217;s the recommendation system or for Elon who&#8217;s been talking about Optimus, the robot, potentially the intelligence of the robot, and then you have personalized robots in the home, that kind of thing. He thinks it&#8217;s a 10 plus trillion dollars business, which&#8230;

> **译**：Lex Fridman：感觉 Google、xAI、特斯拉——这一点很重要。然后 Meta 受益的方式不是直接通过 AI 或 LLM，而是通过智能，比如为他们已经在销售的产品带来额外的智能赋能。无论是推荐系统，还是埃隆一直在谈论的擎天柱机器人、可能具备智能的机器人，以及未来家里的个性化机器人之类的事情。他认为这是一个超过 10 万亿美元的市场，这……

**Nathan Lambert** `[04:15:30]`: At some point, maybe. Not soon, but who knows when robotics will use for-

> **译**：Nathan Lambert：在某种程度上，也许吧。不会很快到来，但谁知道机器人什么时候会用于……

**Dylan Patel** `[04:15:36]`: Let&#8217;s do a TAM analysis, 8 billion humans and let&#8217;s get 8 billion robots and let&#8217;s pay them the average salary. And there we go. 10 trillion. More than 10 trillions.

> **译**：Dylan Patel：我们来做一个潜在市场总额（TAM）分析：80亿人类，那就造 80 亿个机器人，给它们付平均薪资。这不就成了吗？10 万亿美元。甚至不止 10 万亿美元。

**Lex Fridman** `[04:15:46]`: Yeah, I mean if there&#8217;s robots everywhere, why does it have to be just 8 billion robots?

> **译**：Lex Fridman：对啊，我的意思是如果到处都是机器人，为什么非得限制在 80 亿个机器人呢？

**Dylan Patel** `[04:15:52]`: Yeah, yeah, of course. Of course. I&#8217;m going to have one robot. You&#8217;re going to have like 20.

> **译**：Dylan Patel：对，对，当然。我会买一个机器人，你可能会买个 20 个左右。

**Lex Fridman** `[04:15:57]`: Yeah, I mean I see a use case for that. So yeah, so I guess the benefit would be in the products they sell, which is why OpenAI&#8217;s in a trickier position because they-

> **译**：Lex Fridman：对，我的意思是这确实有应用场景。所以，我觉得优势会体现在他们销售的产品中，这也是为什么 OpenAI 的处境要微妙得多，因为他们……

**Nathan Lambert** `[04:16:06]`: All of the value of OpenAI right now as a brand is in ChatGPT and for most users, there&#8217;s not that much of a reason that they need OpenAI to be spending billions and billions of dollars on the next best model when they could just license Llama 5 and for be way cheaper. So that&#8217;s kind of like ChatGPT is an extremely valuable entity to them, but they could make more money just off that.

> **译**：Nathan Lambert：OpenAI 目前作为一个品牌的所有价值都集中在 ChatGPT 上。对大多数用户来说，他们其实没必要让 OpenAI 花费成百上千亿美元去研发下一代最好的模型，因为他们完全可以去开源或授权使用 Llama 5，成本要便宜得多。所以说，ChatGPT 对他们而言是一个极具价值的实体，但他们本可以通过其他方式赚更多钱。

**Dylan Patel** `[04:16:31]`: The chat application clearly does not have tons of room to continue. The standard chat where you&#8217;re just using it for a random question and stuff. The cost continues to collapse. V3 is the latest one.

> **译**：Dylan Patel：聊天应用显然没有太大的继续扩展空间。那种只用来问随机问题的标准聊天模式，其成本一直在暴跌，最新的一版就是 V3。

**Nathan Lambert** `[04:16:41]`: It&#8217;ll go down with the ads.

> **译**：Nathan Lambert：以后会有广告来支持它。

**Dylan Patel** `[04:16:43]`: But it&#8217;s going to get supported by ads. Meta already serves 405B and probably loses the money, but at some point the models are going to get so cheap that they can just serve them for free with ad supported and that&#8217;s what Google is going to be able to do. And obviously they&#8217;ve got a bigger reach. Chat is not going to be the only use case. It&#8217;s like these reasoning, code, agents, computer use, all this stuff is where OpenAI has to actually go to make money in the future otherwise they&#8217;re kaputs.

> **译**：Dylan Patel：但它未来肯定会靠广告来维持。Meta 已经在提供 405B 模型的服务，可能还在亏钱，但在某个时间点，模型成本会变得极其低廉，以至于他们可以通过广告支持直接免费提供服务，谷歌也同样能做到这一点。显然，他们的触达范围更广。聊天不会是唯一的应用场景，像推理、代码、智能体、计算机使用（computer use）这些领域才是 OpenAI 未来必须涉足并赚钱的地方，否则他们就完蛋了。

**Lex Fridman** `[04:17:10]`: But X, Google, and Meta have these other products. So isn&#8217;t it likely that OpenAI and Anthropic disappear eventually?

> **译**：Lex Fridman：但 X、谷歌和 Meta 都有其他产品。所以，OpenAI 和 Anthropic 最终会不会被淘汰消失呢？

**Dylan Patel** `[04:17:22]`: Unless they&#8217;re so good at models, which they are.

> **译**：Dylan Patel：除非他们做模型的水平极其高超——而他们目前确实如此。

**Lex Fridman** `[04:17:24]`: But it&#8217;s such a cutting edge. I mean-

> **译**：Lex Fridman：但这是一个如此前沿的领域。我的意思是……

**Nathan Lambert** `[04:17:25]`: It depends on where you think AI capabilities are going.

> **译**：Nathan Lambert：这取决于你认为 AI 的能力会发展到什么地步。

**Lex Fridman** `[04:17:28]`: You have to keep winning.

> **译**：Lex Fridman：你必须一直保持领先。

**Dylan Patel** `[04:17:30]`: Yes.

> **译**：Dylan Patel：是的。

**Lex Fridman** `[04:17:30]`: You have to keep winning as you climb, even if the AI capabilities are going super rapidly awesome into the direction of AGI, there&#8217;s still a boost for X in terms of data, Google in terms of data, Meta in terms of data, in terms of other products and the money and there&#8217;s just huge amounts of money.

> **译**：Lex Fridman：在攀登的过程中，你必须一直赢。哪怕 AI 能力正以极快的速度朝着 AGI 的方向大步迈进，对于 X、谷歌和 Meta 来说，他们在数据、其他产品以及资金方面依然拥有巨大的优势，并且体量极其庞大。

**Dylan Patel** `[04:17:50]`: The whole idea is human data is kind of tapped out. We don&#8217;t care. We all care about self-play, verifiable task.

> **译**：Dylan Patel：整个核心观点是，人类生成的数据已经差不多被榨干了。我们根本不在乎这个，我们只在乎自我对弈（self-play）和可验证的任务。

**Nathan Lambert** `[04:17:57]`: Think about AWS.

> **译**：Nathan Lambert：想想 AWS。

**Lex Fridman** `[04:17:58]`: Yes, self-play, which is an RNG problem.

> **译**：Lex Fridman：对，自我对弈，这本质上是一个随机数生成（RNG）问题。

**Nathan Lambert** `[04:17:58]`: AWS does not make a lot of money on each individual machine. And the same can be said for the most powerful AI platform, which is even though the calls to the API are so cheap, there&#8217;s still a lot of money to be made by owning that platform. And there&#8217;s a lot of discussions as it&#8217;s the next compute layer.

> **译**：Nathan Lambert：AWS 在每台独立的机器上也赚不了太多钱。最强大的 AI 平台也是如此：尽管 API 调用的价格非常便宜，但拥有这个平台依然能赚到大钱。许多人都在讨论，这会是下一层的计算层。

**Dylan Patel** `[04:18:15]`: You have to believe that. And there&#8217;s a lot of discussions that tokens and tokenomics and LLM, APIs are the next compute layer, are the next paradigm for the economy like energy and oil was. But you have to sort of believe that APIs and chat are not where AI is stuck. It is actually just tasks and agents and robotics and computer use, and those are the areas where all the value will be delivered, not API, not chat application.

> **译**：Dylan Patel：你必须坚信这一点。有很多讨论认为，token、token 经济学以及 LLM API 将成为下一个计算层，成为经济的下一代范式，就像当年的能源和石油一样。但你必须相信，API 和聊天并不是 AI 的终点。真正的任务、智能体、机器人和计算机使用才是所有价值真正落地的地方，而不是 API，也不是聊天应用。

**Lex Fridman** `[04:18:42]`: So is it possible you have it all just becomes a commodity and you have the very thin wrapper like Perplexity, just joking.

> **译**：Lex Fridman：那么有没有可能这一切最终都沦为了大宗商品化（commodity），而你只需要像 Perplexity 那样搞一个极薄的包装层就行了？（开个玩笑）

**Nathan Lambert** `[04:18:54]`: There are a lot of wrappers making a lot of money.

> **译**：Nathan Lambert：现在有很多做包装层（wrapper）的公司也赚了大钱。

**Lex Fridman** `[04:18:57]`: But do you think it&#8217;s possible that people would just even forget what OpenAI and Anthropic is just there&#8217;ll be wrappers around the API and it just dynamically-

> **译**：Lex Fridman：但是你觉得有没有可能，人们甚至会忘记 OpenAI 和 Anthropic 是什么，而只剩下作为 API 封装（wrapper）的各种应用，然后它们动态地——

**Dylan Patel** `[04:19:06]`: If model progress is not rapid, yeah. It&#8217;s becoming a commodity, right? DeepSeek V3 shows this, but also the GPT-3 chart earlier, Kurt [inaudible 04:19:14] showed this, right? Llama 3B is 1200X cheaper than GPT-3. Anyone whose business model was GPT-3 level capabilities is dead. Anyone whose business models GPT-4 level capabilities is dead.

> **译**：Dylan Patel：如果模型进展不快的话，确实会这样。它正在变成一种大宗商品（commodity），对吧？DeepSeek V3 体现了这一点，之前 Kurt [听不清 04:19:14] 展示的 GPT-3 图表也体现了这一点，对吧？Llama 3B 比 GPT-3 便宜 1200 倍。任何商业模式基于 GPT-3 级别能力的业务都死掉了。任何商业模式基于 GPT-4 级别能力的业务也死掉了。

**Nathan Lambert** `[04:19:26]`: It is a common saying that the best businesses being made now are ones that are predicated on models getting better.

> **译**：Nathan Lambert：人们常说，现在能做出的最好的商业公司，都是建立在模型不断变强的基础之上的。

**Lex Fridman** `[04:19:32]`: Right. Which would be like wrappers, thing that is riding the wave of the models.

> **译**：Lex Fridman：对。也就是类似于各种封装，顺应模型浪潮的应用。

**Nathan Lambert** `[04:19:37]`: The short-term that company that could make the most money is the one that figures out what advertising targeting method works for language model generations. We have the Meta ads which are hyper-targeted in feed, not within specific pieces of content. And we have search ads that are used by Google and Amazon has been rising a lot on search. But within a return from ChatGPT, it is not clear how you get a high-quality placed ad within the output. And if you can do that with model costs coming down, you can just get super high revenue. That revenue is totally untapped and it&#8217;s not clear technically how it&#8217;s done.

> **译**：Nathan Lambert：短期内最赚钱的公司，将是弄清楚哪种广告定向投放方式适用于大语言模型生成内容的公司。我们现在有 Meta 广告，它们是在信息流中进行超级精准定向的，而不是针对特定内容片段。还有谷歌使用的搜索广告，亚马逊在搜索广告上的业务也增长了很多。但在 ChatGPT 的返回结果中，如何在输出中植入高质量的广告目前还不明确。如果你能随着模型成本下降而做到这一点，就能获得超高的收入。这部分收入完全未被开发，而且从技术上讲，目前还不清楚该怎么做。

**Lex Fridman** `[04:20:12]`: Yeah, that is, I mean sort of the AdSense innovation that Google did, the one day you&#8217;ll have in GPT output an ad and that&#8217;s going to make billions, if not-

> **译**：Lex Fridman：对，这就是说，类似于当年谷歌所做的 AdSense 创新，总有一天你会、或者说终将在 GPT 的输出中看到广告，那将带来数十亿美元的收入，如果不是的话——

**Nathan Lambert** `[04:20:25]`: And it could be very subtle, it could be in conversation, we have voice mode now. It could be some way of making it so the voice introduces certain things. It&#8217;s much harder to measure and it takes imagination, but yeah.

> **译**：Nathan Lambert：而且它可能会非常微妙，可能就在对话中，我们现在有了语音模式。它可能是某种让语音引入某些内容的方式。这要难衡量得多，并且需要想象力，但确实如此。

**Lex Fridman** `[04:20:35]`: And it wouldn&#8217;t come off shady so that you would receive public blowback, that kind of thing. So you have to do it loud enough to where it&#8217;s clear it&#8217;s an ad and balance all of that. So that&#8217;s the open question they&#8217;re trying to solve. Anthropic and OpenAI, they need to-

> **译**：Lex Fridman：而且它不会显得太阴暗，不至于引发公众的反感，诸如此类。所以你必须做得足够公开，让大家清楚这是一则广告，并在其中找到平衡。这就是他们试图解决的开放式问题。Anthropic 和 OpenAI，他们需要——

**Nathan Lambert** `[04:20:51]`: They might not say that they&#8217;re trying-

> **译**：Nathan Lambert：他们可能不会说他们正在尝试——

**Dylan Patel** `[04:20:53]`: I don&#8217;t think they care about that at all.

> **译**：Dylan Patel：我觉得他们根本不在乎这个。

**Nathan Lambert** `[04:20:53]`: They don&#8217;t care about it right now. I think it&#8217;s places like Perplexity are experimenting on that more.

> **译**：Nathan Lambert：他们现在不在乎。我觉得像 Perplexity 这样的小白正在这方面做更多实验。

**Lex Fridman** `[04:20:59]`: Oh, interesting. Yeah, for sure.

> **译**：Lex Fridman：哦，有意思。确实如此。

**Dylan Patel** `[04:21:01]`: Perplexity, Google, Meta care about this. I think OpenAI and Anthropic are purely laser focused on-

> **译**：Dylan Patel：Perplexity、谷歌、Meta 很关心这一点。我觉得 OpenAI 和 Anthropic 的注意力完全高度集中在——

**Lex Fridman** `[04:21:07]`: AGI.

> **译**：Lex Fridman：通用人工智能（AGI）。

**Dylan Patel** `[04:21:08]`: Yeah. Like agents and AGI, and if I build AGI, I can make tons of money or I can pay for everything. And it&#8217;s just predicated back on the export control thing. If you think AGI is five, 10 years away or less, these labs think it&#8217;s two, three years away. Obviously your actions are, if you assume they&#8217;re rational actors, which they are mostly what you do in a two-year AGI versus five year versus 10 years, very, very, very different. Right?

> **译**：Dylan Patel：对。比如智能体（agents）和 AGI，如果我造出了 AGI，我就能赚到海量的钱，或者能支付一切成本。这其实又回到了出口管制那个话题。如果你认为 AGI 还有五到十年甚至更短，这些实验室则认为它还有两三年。很显然，如果你假设他们是理性行动者（他们大多数时候确实是），那么在两年的 AGI 时间线和五年、十年时间线下的所作所为，会有非常、非常、非常大的差异，对吧？

## AI agents

**Lex Fridman** `[04:21:39]`: Do you think agents are promising? We have to talk about this. This is the excitement of the year that agents are going to rev.. This is the generic hype term that a lot of business folks are using. AI agents are going to revolutionize everything.

> **译**：Lex Fridman：你觉得智能体有前途吗？我们必须聊聊这个。这是今年的狂热话题，说智能体将革新……这是许多商业人士经常使用的通用炒作术语。AI 智能体将革新一切。

**Nathan Lambert** `[04:21:57]`: Okay. So mostly the term agent is obviously overblown. We&#8217;ve talked a lot about reinforcement learning as a way to train for verifiable outcomes. Agents should mean something that is open-ended and is solving a task independently on its own and able to adapt to uncertainty. There&#8217;s a lot of the term agent applied to things like Apple Intelligence, which we still don&#8217;t have after the last WWDC, which is orchestrating between apps and that type of tool use thing is something that language models can do really well. Apple Intelligence I suspect will come eventually. It&#8217;s a closed domain. It&#8217;s your messages app integrating with your photos with AI in the background. That will work. That has been described as an agent by a lot of software companies to get into the narrative.

> **译**：Nathan Lambert：好吧。所以“智能体”这个词显然被过度吹捧了。我们之前讨论过强化学习作为训练可验证结果的一种方式。智能体应该意味着某种开放式、能够独立解决任务并适应不确定性的东西。许多被冠以“智能体”的名头用在诸如 Apple Intelligence 上的东西，在上次 WWDC 之后我们其实还没看到，它是在各个应用之间进行协调，而那种工具使用正是大语言模型非常擅长的。我猜 Apple Intelligence 最终会推出的。这是一个封闭的域。它是你的信息应用在后台通过 AI 与你的照片集成。那将会起作用。为了融入叙事，许多软件公司都把这描述为智能体。

**** `[04:22:40]`: The question is what ways can we get language models to generalize to new domains and solve their own problems in real time. Maybe some tiny amount of training when they&#8217;re doing this with fine-tuning themselves or in context learning, which is the idea of storing information in a prompt. And you can use learning algorithms to update that and whether or not you believe that that is going to actually generalize to things like me saying, &#8220;Book my trip to go to Austin in two days. I have XYZ constraints,&#8221; and actually trusting it. I think there&#8217;s an HCI problem coming back for information.

**Lex Fridman** `[04:23:19]`: Well, what&#8217;s your prediction there? Because my gut says we&#8217;re very far away from that.

> **译**：Lex Fridman：嗯，你对此有什么预测？因为我的直觉告诉我，我们离那还非常遥远。

**Dylan Patel** `[04:23:24]`: I think OpenAI&#8217;s statement, I don&#8217;t know if you&#8217;ve seen the five levels where it&#8217;s chat is level one, reasoning is level two, and then agents is level three. And I think there&#8217;s a couple more levels, but it&#8217;s important to note, we were in chat for a couple years. We just theoretically got to reasoning, we&#8217;ll be here for a year or two, and then agents, but at the same time, people can try and approximate capabilities of the next level, but the agents are doing things autonomously, doing things for minutes at a time, hours at a time, et cetera, right? Reasoning is doing things for tens of seconds at a time and then coming back with an output that I still need to verify and use and try check out. And the biggest problem is of course, it&#8217;s the same thing with manufacturing. There&#8217;s the whole six sigma thing, how many nines do you get?

> **译**：Dylan Patel：我觉得 OpenAI 的说法——我不知道你有没有看过他们的五个级别：第一级是聊天，第二级是推理，然后第三级是智能体。我觉得后面还有几个级别，但值得注意的是，我们在聊天级别停留了好几年。我们刚刚理论上达到了推理级别，我们会在这里停留一两年，然后才是智能体。但与此同时，人们可以尝试逼近下一级别的能力，不过智能体是在自主做事，一干就是几分钟、几小时之类，对吧？推理则是干上几十秒钟，然后返回一个我仍然需要去验证、使用和检查的输出。最大的问题当然是，这和制造业是一样的。这里有六西格玛（Six Sigma）那一套，你究竟能达到几个 9 的可靠性？

**** `[04:24:14]`: And then you compound the nines onto each other and it&#8217;s like if you multiply by the number of steps that are six sigma, you get to a yield or something. So in semiconductor manufacturing, tens of thousands of steps, 9999999 is not enough. You multiply by that many times you actually end up with 60% yield, right? Really low yield or zero. And this is the same thing with agents, right? Chaining tasks together each time, even the best LLMs in particularly pretty good benchmarks don&#8217;t get 100%, right? They get a little bit below that because there is a lot of noise. And so how do you get to enough nines, right? This is the same thing with self-driving. We can&#8217;t have self-driving because without it being super geofenced like Google&#8217;s and even then they have a bunch of teleoperators to make sure it doesn&#8217;t get stuck. But you can&#8217;t do that because it doesn&#8217;t have enough nines.

**Lex Fridman** `[04:25:07]`: Self-driving has quite a lot of structure because roads have rules, it&#8217;s well-defined, there&#8217;s regulation. When you&#8217;re talking about computer use for the open web, for example, or the open operating system, it&#8217;s a mess. So the possibility&#8230; I&#8217;m always skeptical of any system that is tasked with interacting with the human world, with the open messaging world.

> **译**：Lex Fridman：自动驾驶有相当多的结构化特征，因为道路有规则，它是定义明确的，也有法规。而当你在讨论针对开放网络（open web）或开放操作系统的计算机使用时，那真是一团糟。所以这种可能性……对于任何肩负着与人类世界、开放信息世界进行交互任务的系统，我总是持怀疑态度。

**Nathan Lambert** `[04:25:36]`: That&#8217;s the thing. If we can&#8217;t get intelligence that&#8217;s enough to solve the human world on its own, we can create infrastructure like the human operators for Waymo over many years that enable certain workflows.

> **译**：Nathan Lambert：就是这样。如果我们无法获得足够智能、足以独自解决人类世界问题的智能水平，我们就可以构建基础设施，就像多年来 Waymo 的人类操作员那样，从而支持特定的工作流程。

**Dylan Patel** `[04:25:47]`: There is a company, I don&#8217;t remember it, but it is, but that&#8217;s literally their pitch is, &#8220;Yeah, we&#8217;re just going to be the human operator when agents fail and you just call us and we fix it.&#8221; Same thing an API call, and it&#8217;s hilarious.

> **译**：Dylan Patel：有一家公司，我不记得名字了，但他们的商业主张literally就是：“行吧，当智能体失败时，我们就会充当人类操作员，你直接打电话给我们，我们就帮你解决。”就跟 API 调用一样，这太搞笑了。

**Nathan Lambert** `[04:25:57]`: There&#8217;s going to be teleoperation markets when we get human robots, which is there&#8217;s going to be somebody around the world that&#8217;s happy to fix the fact that it can&#8217;t finish loading my dishwasher when I&#8217;m unhappy with it. But that&#8217;s just going to be part of the Tesla service package.

> **译**：Nathan Lambert：当我们有了人形机器人时，将会出现远程操作（teleoperation）市场，即世界上总会有人很乐意去解决这样一个问题：当我洗碗机没法顺利装满、而我又对此感到不爽时，有人能在远程帮你解决。但这只不过是特斯拉服务套餐的一部分罢了。

**Lex Fridman** `[04:26:10]`: I&#8217;m just imagining an AI agent talking to another AI agent. One company has an AI agent that specializes in helping other AI agents.

> **译**：Lex Fridman：我脑子里现在浮现出这样一个画面：一个 AI 智能体在和另一个 AI 智能体对话。某家公司有一个专门负责帮助其他 AI 智能体的 AI 智能体。

**Nathan Lambert** `[04:26:20]`: But if you can make things that are good at one step, you can stack them together. So that&#8217;s why if it takes a long time, we&#8217;re going to build infrastructure that enables it. You see the operator launch, they have partnerships with certain websites, with DoorDash, with OpenTable, with things like this. Those partnerships are going to let them climb really fast. Their model&#8217;s going to get really good at those things. It&#8217;s going to proof of concept that might be a network effect where more companies want to make it easier for AI. Some companies will be like, &#8220;No, let&#8217;s put blockers in place.&#8221; And this is the story of the internet we&#8217;ve seen, we see it now with training data for language models where companies are like, &#8220;No, you have to pay.&#8221; Business working it out.

> **译**：Nathan Lambert：但如果你能做出在某一个步骤上表现出色的东西，你就可以把它们堆叠起来。这就是为什么如果这需要很长时间，我们将构建支持它的基础设施。你看运营商发布时，他们与某些网站、DoorDash、OpenTable以及诸如此类的东西建立了合作伙伴关系。这些合作将使他们能够非常迅速地攀升。他们的模型将在这些事情上变得非常出色。这将成为一个概念验证，可能会产生网络效应，让更多公司希望让AI变得更容易。有些公司会说：“不，让我们设置拦截器。”这就是我们见过的互联网的故事，我们现在在语言模型的训练数据中看到了这一点，公司会说：“不，你得付钱。”企业正在摸索解决之道。

**Lex Fridman** `[04:27:00]`: That said, I think airlines and hotels have high incentive to make their site work really well, and they usually don&#8217;t. If you look at how many clicks it takes to order airplane ticket, it&#8217;s insane.

> **译**：Lex Fridman：话虽如此，我认为航空公司和酒店有很强的动力让他们的网站非常好用，但他们通常没有这样做。如果你看看订一张飞机票需要点多少次，简直是疯了。

**Nathan Lambert** `[04:27:14]`: You actually can&#8217;t call an American Airlines agent anymore. They don&#8217;t have a phone number.

> **译**：Nathan Lambert：你实际上再也打不通美国航空（American Airlines）代理的电话了。他们没有电话号码。

**Lex Fridman** `[04:27:20]`: I mean, it&#8217;s horrible on the interface front. And to imagine that agents will be able to deal with that website when I, as a human, struggle, like I have an existential crisis every time I try to book an airplane ticket. I think it&#8217;s going to be extremely difficult to build an AI agent that&#8217;s robust in that way.

> **译**：Lex Fridman：我的意思是，它在界面方面太糟糕了。要想象当我自己作为一个人类都在苦苦挣扎时，代理能够处理那个网站——比如我每次尝试订机票时都有一次生存危机。我认为要构建一个在这方面如此健壮的AI代理将极其困难。

**Nathan Lambert** `[04:27:40]`: But think about it, United has accepted the Starlink term, which is they have to provide Starlink for free and the users are going to love it. What if one airline is like, &#8220;We&#8217;re going to take a year and we&#8217;re going to make our website have white text that works perfectly for the AIs.&#8221; Every time anyone asks about an AI flight, they buy whatever airline it is.

> **译**：Nathan Lambert：但你想想，联合航空（United）已经接受了星链（Starlink）的条款，这意味着他们必须免费提供星链，用户会非常喜欢它。如果有一家航空公司说：“我们要花一年时间，把我们的网站做成完全适合AI的纯文本排版。”每次有人询问有关AI航班的问题时，他们就会购买那家航空公司的机票。

**Dylan Patel** `[04:28:00]`: They&#8217;re just like, &#8220;Here&#8217;s an API and it&#8217;s only exposed to AI agents and if anyone queries it, the price is 10% higher for any flight, but we&#8217;ll let you see any of our flights and you can just book any of them. Here you go.&#8221;

> **译**：Dylan Patel：他们只会说：“这是一个API，它只对AI代理开放，如果有任何人查询，任何航班的价格高出10%，但我们会让你查看我们的任何航班，你可以预订其中的任何一个。给你。”

**Nathan Lambert** `[04:28:11]`: And then that&#8217;s it.

> **译**：Nathan Lambert：然后就这样了。

**Dylan Patel** `[04:28:12]`: It&#8217;s like, &#8220;Oh, and I made 10% higher price. Awesome.&#8221; And am I willing to say that for like, &#8220;Hey, book me a flight to [inaudible 04:28:18].&#8221; Right? And it&#8217;s like, yeah, whatever. I think computers and real world and the open world are really, really messy, but if you start defining the problem in narrow regions, people are going to be able to create very, very productive things and ratchet down cost massively, right? Now, crazy things like robotics in the home, those are going to be a lot harder to do just like self-driving because there&#8217;s just a billion different failure modes, but agents that can navigate a certain set of websites and do certain sets of tasks or take a photo of your fridge or upload your recipes and then it figures out what to order from Amazon/Whole Foods food delivery, and that&#8217;s going to be pretty quick and easy to do, I think. So it&#8217;s going to be a whole range of business outcomes and it&#8217;s going to be tons of optimism around people can just figure out ways to make money.

> **译**：Dylan Patel：就像是：“哦，我还把价格提高了10%。太棒了。”我是否愿意说类似的话：“嘿，帮我预订一张去 [听不清 04:28:18] 的机票。”对吧？就像是，管它呢。我认为计算机、现实世界和开放世界真的非常非常混乱，但如果你开始在狭窄的区域内定义问题，人们将能够创造出非常非常有生产力的东西，并大幅降低成本，对吧？现在，像家庭机器人这样疯狂的事情，做起来会困难得多，就像自动驾驶一样，因为存在成百上千种不同的故障模式，但能够浏览特定一组网站并执行特定一组任务，或者拍下你的冰箱照片、上传你的食谱，然后弄清楚从亚马逊/全食超市（Whole Foods）食品杂货配送中订购什么的代理，我认为这做起来将相当迅速和容易。因此，这将是一系列广泛的商业成果，并且周围将充斥着关于人们可以找到赚钱方法的乐观情绪。

**Nathan Lambert** `[04:29:14]`: To be clear, these sandboxes already exist in research. There are people who have built clones of all the most popular websites of Google, Amazon, blah, blah, blah, to make it so that there&#8217;s&#8230; And I mean open AI probably has them internally to train these things. It&#8217;s the same as DeepMind&#8217;s robotics team for years has had clusters for robotics where you interact with robots fully, remotely. They just have a lab in London and you send tasks to it, arrange the blocks, and you do this research. Obviously there&#8217;s techs there that fix stuff, but we&#8217;ve turned these cranks of automation before.

> **译**：Nathan Lambert：需要明确的是，这些沙盒在研究中已经存在了。有些人已经构建了所有最受欢迎的网站（谷歌、亚马逊等等）的克隆版，以便有……我的意思是OpenAI在内部可能也有这些来训练这些东西。这就像DeepMind的机器人团队多年来一直拥有用于机器人的集群，你可以完全远程与机器人交互。他们只是在伦敦有一个实验室，你向它发送任务，排列方块，然后你进行这项研究。显然那里有修复东西的技术人员，但我们以前已经转动过这些自动化的齿轮。

**** `[04:29:46]`: You go from sandbox to progress and then you add one more domain at a time and generalize, I think. And the history of NLP and language processing instruction, tuning and tasks per language model used to be like one language model did one task, and then in the instruction tuning literature, there&#8217;s this point where you start adding more and more tasks together where it just starts to generalize to every task. And we don&#8217;t know where on this curve we are. I think for reasoning with this RL and verifiable domains, we&#8217;re early, but we don&#8217;t know where the point is where you just start training on enough domains and poof, more domains just start working. And you&#8217;ve crossed the generalization barrier.

## Programming and AI

**Lex Fridman** `[04:30:22]`: Well, what do you think about the programming context? So software engineering, that&#8217;s where I personally, and I know a lot of people interact with AI the most.

> **译**：Lex Fridman：好吧，你对编程上下文怎么看？所以软件工程，那是我个人，我也知道很多人与AI互动最多的领域。

**Dylan Patel** `[04:30:34]`: There&#8217;s a lot of fear and angst too from current CS students, but that is the area where probably the most AI revenue and productivity gains have come, right? Whether it be Copilots or Cursor or what have you, or just standard ChatGPT. I know very few programmers who don&#8217;t have ChatGPT and actually many of them have the $200 tier because that&#8217;s what it&#8217;s so good for. I think that in that world, we already see it like SWE-bench. And if you&#8217;ve looked at the benchmark made by some Stanford students, I wouldn&#8217;t say it&#8217;s really hard, but I wouldn&#8217;t say it&#8217;s easy either. I think it takes someone who&#8217;s been through at least a few years of CS or a couple years of programming to do SWE-bench, well, and the models went from 4% to 60% in a year, and where are they going to go to next year? It&#8217;s going to be higher. It probably won&#8217;t be a hundred percent because again, that nines is really hard to do, but we&#8217;re going to get to some point where that&#8217;s, and then we&#8217;re going to need harder software engineering benchmarks and so on and so forth.

> **译**：Dylan Patel：当前的计算机科学（CS）学生也有很多恐惧和焦虑，但那是可能产生最多AI收入和生产力提升的领域，对吧？无论是Copilots、Cursor还是其他什么，或者是标准的ChatGPT。我认识的程序员中很少有人没有ChatGPT，实际上他们中的许多人拥有200美元的档位，这就是它如此出色的原因。我认为在那个世界里，我们已经看到了它，比如SWE-bench。如果你看过由一些斯坦福学生制作的基准测试，我不会说它真的很难，但我也不会说它很容易。我认为这需要一个至少经历过几年CS或几年编程的人才能把SWE-bench做好，而且模型在一年内从4%上升到了60%，明年它们会走向何方？它会更高。它可能不会是一百%,因为再次说明，那些“9”是非常难以实现的，但我们将达到某种程度，然后我们需要更难的软件工程基准测试，依此类推。

**** `[04:31:34]`: But the way that people think of it now is it can do code completion. Easy. It can do some function generation. I have to review it. Great. But really the software engineering agents I think can be done faster sooner than any other agent because it is a verifiable domain. You can always unit test or compile, and there&#8217;s many different regions of it can inspect the whole code base at once, which no engineer really can. Only the architects can really think about this stuff, the really senior guys, and they can define stuff and then the agent can execute on it. So I think software engineering costs are going to plummet like crazy. And one interesting aspect of that is when software engineering costs are really low, you get very different markets. So in the US, you have all these platform SaaS companies, Salesforce and so on and so forth. In China, no one uses platform SaaS. Everyone just builds their own stack because software engineering is much cheaper in China and partially because people, number of STEM graduates, et cetera. So it&#8217;s generally just cheaper to do.

**** `[04:32:38]`: And so at the same time, code LLMs have been adopted much less in China because the cost of an engineer there is much lower. But what happens when every company can just invent their own business logic really cheaply and quickly? You stop using platform SaaS, you start building custom tailored solutions, you change them really quickly. Now all of a sudden your business is a little bit more efficient too, potentially because you&#8217;re not dealing with the hell that is. Some random platform SaaS company stuff not working perfectly and having to adjust workflows or random business automation cases that aren&#8217;t necessarily AI required.

**** `[04:33:08]`: It&#8217;s just logic that needs to be built that no one has built. All of these things can go happen faster. And so I think software and then the other domain is industrial, chemical, mechanical engineers suck at coding just generally. And their tools like semiconductor engineers, their tools are 20 years old. All the tools run on XP including ASML lithography tools run on Windows XP. And a lot of the analysis happens in Excel, right? It&#8217;s just like, &#8220;Guys, you guys can move 20 years forward with all the data you have and gathered and do a lot better.&#8221; You need the engineering skills for software engineering to be delivered to the actual domain expert engineer. So I think that&#8217;s the area where I&#8217;m super-duper bullish of generally AI creating value.

**Nathan Lambert** `[04:33:47]`: The big picture is that I don&#8217;t think it&#8217;s going to be a cliff. I think a really good example of how growth changes is when Meta added stories. So Snapchat was on an exponential, they added stories, it flatlined. Software engineers then up until the right, AI is going to come in, it&#8217;s probably just going to be flat. It&#8217;s not like everyone&#8217;s going to lose their job. It&#8217;s hard because the supply corrects more slowly. So the amount of students is still growing, and that&#8217;ll correct on a multi-year, like a year delay, but the amount of jobs will just turn and then maybe in 20, 40 years, it&#8217;ll be well down. But in the few years, there&#8217;ll never going to be the snap moment where it&#8217;s like software engineers aren&#8217;t useful.

> **译**：Nathan Lambert：大局是，我不认为这会是一个悬崖。我认为增长如何变化的一个很好的例子是Meta增加动态（Stories）的时候。Snapchat当时呈指数级增长，他们增加了动态，它就趋于平缓了。软件工程师以前是一路向上，AI将要到来，它可能只会趋于平缓。这并不意味着每个人都会失业。这很困难，因为供给的调整更为缓慢。因此学生的数量仍在增长，这将在多年内进行修正，比如有一年的延迟，但岗位的数量将会转变，也许在20到40年后，它会真正下降。但在接下来的几年里，永远不会出现那种软件 engineer不再有用的瞬间。

**Lex Fridman** `[04:34:30]`: I think also the nature of what it means to be a programmer and what kind of jobs programmers do changes, because I think there needs to be a human in the loop of everything you&#8217;ve talked about. There&#8217;s a really important human in that picture of correcting the code, fixing-

> **译**：Lex Fridman：我认为程序员的意义以及程序员做什么样的工作的性质也在改变，因为我认为在你谈论的一切中都需要有一个人在回路中。在纠正代码、修复——的画面中，有一个非常重要的人。

**Dylan Patel** `[04:34:49]`: Thinking larger than the context length.

> **译**：Dylan Patel：思考得比上下文长度更远。

**Lex Fridman** `[04:34:51]`: And debugging also, like debugging by reading the code, understanding the steering the system. No, no, no. You missed the point. Adding more to the prompt like, yes, adding the human-

> **译**：Lex Fridman：还有调试，比如通过阅读代码、理解来引导系统。不，不，不。你漏掉了重点。在提示词中添加更多内容，比如，是的，添加人类——

**Nathan Lambert** `[04:35:05]`: Designing the perfect Google button. Google&#8217;s famous for having people design buttons that are so perfect, and it&#8217;s like how is AI going to do that? They could give you all the ideas. Perfect, fine.

> **译**：Nathan Lambert：设计完美的谷歌按钮。谷歌以让人设计如此完美的按钮而闻名，这就像AI将如何做到这一点？他们可以给你所有的想法。完美，很好。

**Lex Fridman** `[04:35:17]`: I mean, that&#8217;s the thing. You can call it taste. One thing humans can do is figure out what other humans enjoy better than AI systems. That&#8217;s where the preference you loading that in. But ultimately, humans are the greatest preference generator. That&#8217;s where the preference comes from.

> **译**：Lex Fridman：我的意思是，就是这样。你可以称之为品味。人类能做的一件事是弄清楚其他人类比AI系统更喜欢什么。这就是你载入的偏好。但归根结底，人类是伟大的偏好生成器。偏好就是从那里来的。

**Nathan Lambert** `[04:35:32]`: And humans are actually very good at reading or judging between two things versus&#8230; This goes back to the core of what RLHF and preference tuning is that it&#8217;s hard to generate a good answer for a lot of problems, but it&#8217;s easy to see which one is better. And that&#8217;s how we&#8217;re using humans for AI now is judging which one is better, and that&#8217;s what software engineering could look like. The PR review, here&#8217;s a few options, here are some potential pros and cons, and they&#8217;re going to be judges.

> **译**：Nathan Lambert：人类其实非常擅长阅读或在两样东西之间做出判断，而不是……这回到了 RLHF（人类反馈强化学习）和偏好调优的核心，即在很多问题上生成一个好答案很难，但要看出哪个更好却很容易。这就是我们现在让人类参与 AI 的方式——判断哪个更好，这也正是未来软件工程可能呈现的样子。比如代码审查（PR review），这里有几个选项、有一些潜在的优缺点，而人类将扮演裁判的角色。

**Lex Fridman** `[04:35:59]`: I think the thing I would very much recommend is programmers start using AI and embracing that role of the supervisor of the AI system and partner the AI system versus writing from scratch or not learning coding at all and just generating stuff because I think there actually has to be a pretty high level of expertise as a programmer to be able to manage increasingly intelligent systems.

> **译**：Lex Fridman：我认为我非常推荐的一点是，程序员应该开始使用 AI，并拥抱 AI 系统监督者的角色，与 AI 系统建立伙伴关系，而不是从头手写代码或者根本不学编程、只管生成内容。因为我认为，要能够管理日益智能的系统，程序员本身其实必须具备相当高水平的专业知识。

**Dylan Patel** `[04:36:24]`: I think it&#8217;s that and then becoming a domain expert in something.

> **译**：Dylan Patel：我觉得不仅如此，还要成为某个领域的专家。

**Lex Fridman** `[04:36:27]`: Sure. Yeah.

> **译**：Lex Fridman：确实，没错。

**Dylan Patel** `[04:36:28]`: Because seriously, if you go look at aerospace or semiconductors or chemical engineering, everyone is using really crappy platforms, really old software. The job of a data scientist is a joke in many cases. In many cases, it&#8217;s very real, but it&#8217;s like bring what the forefront of human capabilities are to your domain. And even if the forefront is from the AI, your domain, you&#8217;re at the forefront. So it&#8217;s like you have to be at the forefront of something and then leverage the rising tide that is AI for everything else.

> **译**：Dylan Patel：因为说实话，如果你去看看航空航天、半导体或化学工程，大家都在使用非常糟糕的平台、非常老旧的软件。在很多情况下，数据科学家的工作简直是个笑话。虽然在很多情况下它非常真实，但这就像是将人类能力的尖端带入你的领域一样。即使这个前沿是由 AI 提供的，但在你的领域里，你就是站在前沿。所以你必须先成为某个领域的尖端，然后利用 AI 这一股势不可挡的浪潮来赋能其他一切。

**Lex Fridman** `[04:36:57]`: Oh, yeah. There&#8217;s so many low hanging fruit everywhere in terms of where software can help automate a thing or digitize a thing in the legal system. That&#8217;s why DOGE is exciting. I got to hang out with a bunch of the DOGE folks, and I mean, government is so old school. It&#8217;s like begging for the modernization of software, of organizing the data, all this kind of stuff. I mean, in that case it&#8217;s by design because bureaucracy protects centers of power and so on. But software breaks down those barriers, so it hurts those that are holding onto power, but ultimately benefits humanity. So there&#8217;s a bunch of domains of that kind. One thing we didn&#8217;t fully finish talking about is open source. So first of all, congrats. You released a new model.

> **译**：Lex Fridman：哦，是的。无论是在法律系统中通过软件帮助实现某项工作自动化还是数字化，到处都有大量触手可得的低垂果实。这就是为什么 DOGE（政府效率部）让人兴奋。我有机会和一帮 DOGE 的成员在一起，我的意思是，政府实在是太老派了。它简直是在呼唤软件的现代化、数据的整理以及所有这类事情。当然，在这种情况下这也是刻意为之的，因为官僚体制保护着权力中心等等。但软件打破了这些壁垒，因此它会伤害那些把持权力的人，但最终会造福全人类。所以有许多这样的领域。有一件事我们还没完全聊完，那就是开源。所以首先，恭喜你们，你们发布了一个新模型。

## Open source

**Nathan Lambert** `[04:37:58]`: Yeah, this is-

> **译**：Nathan Lambert：对，这是——

**Lex Fridman** `[04:37:58]`: Tülu.

> **译**：Lex Fridman：Tülu。

**Nathan Lambert** `[04:38:00]`: I&#8217;ll explain what a tülu is. A tülu is a hybrid camel when you breed a dromedary with a Bactrian camel. Back in the early days after ChatGPT, there was a big wave of models coming out like Alpaca, Vicuna, et cetera, that were all named after various mammalian species. Tülu, the brand, is multiple years old, which comes from that.

> **译**：Nathan Lambert：我来解释一下什么是 tülu。tülu 是一种杂交骆驼，是将单峰骆驼（dromedary）与双峰骆驼（Bactrian camel）进行繁育后产生的。在 ChatGPT 问世后的早期，涌现出了一大批像 Alpaca、Vicuna 等以各种哺乳动物物种命名的模型浪潮。Tülu 这个品牌已经有好几年历史了，就是从那个时候传承下来的。

**** `[04:38:19]`: And we&#8217;ve been playing at the frontiers of post-training with open source code. And this first part of this release was in the fall where we&#8217;ve built on Llama&#8217;s, open models, open weight models, and then we add in our fully open code or fully open data. There&#8217;s a popular benchmark that is Chatbot Arena. And that&#8217;s generally the metric by which how these chat models are evaluated. And it&#8217;s humans compare random models from different organizations. And if you looked at the leaderboard in November or December, among the top 60 models from tens to twenties of organizations, none of them had open code or data for just post-training.

**** `[04:38:58]`: Among that, even fewer or none have pre-training data and code available. Post-training is much more accessible at this time. It&#8217;s still pretty cheap, and you can do it. And the thing is, how high can we push this number where people have access to all the code and data? So that&#8217;s kind of the motivation of the project. We draw in lessons from Llama. Nvidia had a Nemotron model where the recipe for their post-training was fairly open with some data and a paper, and it&#8217;s putting all these together to try to create a recipe that people can fine tune models like GPT-4 to their domain.

**Lex Fridman** `[04:39:28]`: To be clear, in the case of Tülu, maybe you can talk about Llama too, but in the case of Tülu, you&#8217;re taking Llama 3, 405B.

> **译**：Lex Fridman：需要明确的是，就 Tülu 而言——也许你可以谈谈 Llama，但在 Tülu 的情况下，你们用的是 Llama 3 405B。

**Nathan Lambert** `[04:39:37]`: Tülu has been a series of recipes for post-training. So we&#8217;ve done multiple models over years.

> **译**：Nathan Lambert：Tülu 一直是一系列后训练（post-training）的配方。所以多年来我们做过多个模型。

**Lex Fridman** `[04:39:44]`: And so you&#8217;re open sourcing everything.

> **译**：Lex Fridman：所以你们把所有东西都开源了。

**Nathan Lambert** `[04:39:46]`: Yeah. If you start with an open weight based model, their whole model technically isn&#8217;t open source because you don&#8217;t know what Llama put into it, which is why we have the separate thing that we&#8217;ll get to, but it&#8217;s just getting parts of the pipeline where people can zoom in and customize. I know I hear from startups and businesses, they&#8217;re like, &#8220;Okay, I can take this post-training-&#8220;

> **译**：Nathan Lambert：对。如果你从一个开源权重的基础模型开始，他们的整个模型严格来说并不是真正开源的，因为你不知道 Llama 在里面放了什么，这就是为什么我们有后面会谈到的独立东西，但它只是获取管线中的各个部分，让人能够深入其中并进行定制。我知道我从初创公司和企业那里听到的是，他们会说：“好吧，我可以采用这个后训练……”

**Nathan Lambert** `[04:40:00]`: &#8230; I know I hear from startups and businesses, they&#8217;re like, &#8220;Okay, I can take this post-training and try to apply it to my domain.&#8221; We talk about verifiers a lot. We use this idea which is reinforcement learning with verifiable rewards RLVR, kind of similar to RLHF. And we applied it to MAP and the model today, which is we applied it to the Llama 405B base model from last year. And we have our other stuff. We have our instruction tuning and our preference tuning. But the math thing is interesting, which is it&#8217;s easier to improve this math benchmark. There&#8217;s a benchmark, M-A-T-H, MATH, all capitals, tough name on the benchmark name is the area that you&#8217;re evaluating. We&#8217;re researchers, we&#8217;re not brand strategists.

> **译**：Nathan Lambert：……我知道我从初创公司和企业那里听到的是，他们会说：“好吧，我可以采用这个后训练并尝试将其应用到我的领域。”我们经常谈论验证器（verifiers）。我们使用了一个名为“带可验证奖励的强化学习（RLVR）”的概念，有点类似于 RLHF。我们把它应用到了数学（MAP）和今天的模型上，也就是去年发布的 Llama 405B 基础模型。我们还有其他东西，比如指令微调和偏好微调。但数学这部分很有意思，那就是更容易改进这个数学基准测试。有一个基准测试叫 MATH（全大写 M-A-T-H），这个基准测试的名字有点生硬，它直接反映了你评估的领域。我们是研究人员，不是品牌策略师。

**** `[04:40:44]`: And this is something that the DeepSeek paper talked about as well is at this bigger model, it&#8217;s easier to elicit powerful capabilities with this RL training. And then they distill it down from that big model to the small model. And this model we released today, we saw the same thing. We&#8217;re at AI2, we don&#8217;t have a ton of compute. We can&#8217;t train 405B models all the time. So we just did a few runs and they tend to work. And it just shows that there&#8217;s a lot of room for people to play in these things and that&#8217;s &#8211;

**Dylan Patel** `[04:41:12]`: And they crushed Llama&#8217;s actual release, they&#8217;re way better than it.

> **译**：Dylan Patel：而且他们压倒了 Llama 实际发布的版本，比它好得多。

**Nathan Lambert** `[04:41:16]`: &#8230; Yeah. So our eval numbers, I mean we have extra months in this, but our eval numbers are much better than the Llama instruct model that they released.

> **译**：Nathan Lambert：……对。所以我们的评估得分——我的意思是我们在其中投入了额外的几个月时间——我们的评估得分比他们发布的 Llama 提示词/指令模型（Llama instruct model）要好得多。

**Lex Fridman** `[04:41:24]`: And then you also said better than DeepSeek V3?

> **译**：Lex Fridman：那你刚才还说比 DeepSeek V3 更好？

**Nathan Lambert** `[04:41:26]`: Yeah, on our eval benchmark. DeepSeek V3 is really similar. We have a safety benchmark to understand if it will say harmful things and things like that. And that&#8217;s what draws down most of the way. It&#8217;s still-

> **译**：Nathan Lambert：对，在我们的评估基准上。DeepSeek V3 非常相似。我们有一个安全基准，用来了解它是否会说有害言论之类的话。这拉低了大部分的分数。它仍然——

**Dylan Patel** `[04:41:37]`: It&#8217;s like an amalgamation of multiple benchmarks or what do you mean?

> **译**：Dylan Patel：这就像是多个基准测试的混合体，还是说你指的是什么？

**Nathan Lambert** `[04:41:40]`: &#8230; Yeah, so we have a 10 evaluator. This is standard practice in post-training is you choose your evaluations you care about. In academics, in smaller labs you&#8217;ll have fewer evaluations. In companies, you&#8217;ll have a really one domain that you really care about. In Frontier Labs, you&#8217;ll have tens to 20s to maybe even 100 evaluations of specific things. So we choose a representative suite of things that look like chat, precise instruction following, which is like respond only in emojis, just model follow weird things like that, math, code. And you create a suite like this. So safety would be one of 10 in that type of suite where you have what does the broader community of AI care about? And for example, in comparison to DeepSeek it would be something like our average eval for our model would be 80, including safety and similar without. And DeepSeek would be like 79% average score without safety and their safety score would bring it down to like 70 or there abouts.

> **译**：Nathan Lambert：……对，我们有一个包含 10 项的评估体系。这是后训练中的标准做法，即选择你关心的评估项。在学术界或小型实验室，你的评估项会比较少；在企业里，你会有一个真正关心的核心领域；而在前沿实验室，你会有几十个甚至上百个针对特定事物的评估。所以我们选择了一套具有代表性的套件，看起来像聊天、精准的指令遵循（例如只用表情符号回复，让模型遵循各种奇怪的要求）、数学、代码等。你创建了这样一个套件。所以安全性将是该类套件中 10 个评估项之一，其中包括整个人工智能社区关心的问题。举个例子，与 DeepSeek 相比，我们的模型的平均评估分大约是 80 分（包含安全性及不含安全性的类似分数），而 DeepSeek 在不含安全性时的平均分大概是 79 分左右，但它们的安全性得分会把总分拉低到 70 分左右。

**Dylan Patel** `[04:42:31]`: Oh, so you&#8217;d beat them even ignoring safety.

> **译**：Dylan Patel：哦，也就是说，即使不算上安全性，你们也赢了它们。

**Nathan Lambert** `[04:42:33]`: Yeah. So this is something that internally, it&#8217;s like I don&#8217;t want to win only by how you shape the eval benchmark. So if there&#8217;s something that&#8217;s like people may or may not care about safety in their model, safety can come downstream, safety can be when you host the model for an API, like safety is addressed in a spectrum of locations in AI applications. So it&#8217;s like if you want to say that you have the best recipe, you can&#8217;t just gate it on these things that some people might not want.

> **译**：Nathan Lambert：对。所以这在内部是一个问题，我觉得我不想仅仅通过你如何定制评估基准来赢得比赛。因此，如果某些人可能关心也可能不关心模型的安全性，安全性可以推迟到下游处理，安全性也可以在你们通过 API 托管模型时解决，安全性是在 AI 应用的各种场景中得到解决的。所以这就好比，如果你想宣称自己拥有最好的配方，你不能仅仅把它卡在某些人可能并不想要的这些条件上。

**** `[04:42:56]`: And this is, it&#8217;s like the time of progress and we benefit if we can release a model later, we have more time to learn new techniques like this RL technique, we had started this in the fall, it&#8217;s now really popular reasoning models. The next thing to do for open source post-training is to scale up verifiers, to scale up data to replicate some of DeepSeek&#8217;s results. And it&#8217;s awesome that we have a paper to draw on and it makes it a lot easier. And that&#8217;s the type of things that is going on among academic and closed frontier research in AI.

**Lex Fridman** `[04:43:28]`: Since you&#8217;re pushing open source, what do you think is the future of it? Do you think DeepSeek actually changes things since it&#8217;s open source or open weight or is pushing the open source movement into the open direction?

> **译**：Lex Fridman：既然你们在大力推行开源，你认为开源的未来是什么？你觉得 DeepSeek 真的改变了格局吗？因为它开源或开放权重，正在将开源运动推向更开放的方向？

**Nathan Lambert** `[04:43:39]`: This goes very back to license discussion. So DeepSeek R1 with a friendly license is a major reset. So it&#8217;s like the first time that we&#8217;ve had a really clear frontier model that is open weights and with a commercially friendly license with no restrictions on downstream use cases since that data distillation, whatever.This has never been the case at all in the history of AI in the last few years since ChatGPT. There have been models that are off the frontier or models with weird licenses that you can&#8217;t really use them.

> **译**：Nathan Lambert：这很符合之前的许可证讨论。所以，采用友好许可证的 DeepSeek R1 是一次重大重置。自数据蒸馏等技术出现以来，这是我们第一次拥有真正清晰、属于前沿模型、开源权重且具有商业友好许可证、对下游用例没有任何限制的模型。在过去几年 ChatGPT 出现后的人工智能历史上，这种情况从未发生过。之前的模型要么不在前沿，要么带有你无法真正使用的怪异许可证。

**Dylan Patel** `[04:44:04]`: So is it Meta&#8217;s license pretty much permissible except for five companies?

> **译**：Dylan Patel：那么 Meta 的许可证除了对五家公司之外，基本上都是允许的吗？

**Nathan Lambert** `[04:44:10]`: So this goes to what open source AI is, which is there&#8217;s also use case restrictions in the Llama license, which says you can&#8217;t use it for specific things. So if you come from an open source software background, you would say that that is not an open source license.

> **译**：Nathan Lambert：这就涉及什么是开源人工智能了，因为 Llama 许可证也有用例限制，规定你不能将其用于特定事情。如果你来自开源软件背景，你会说那不是开源许可证。

**Dylan Patel** `[04:44:22]`: What kind of things are those, though? Are they like-

> **译**：Dylan Patel：不过，那具体是些什么呢？它们就像是——

**Nathan Lambert** `[04:44:25]`: At this point, I can&#8217;t pull them off the top of my head, but it&#8217;d be like-

> **译**：Nathan Lambert：目前我记不太清了，但大概会是——

**Lex Fridman** `[04:44:28]`: Stuff like competitors?

> **译**：Lex Fridman：诸如竞争对手之类的东西？

**Nathan Lambert** `[04:44:29]`: It used to be military use was one and they removed that for scale, it&#8217;ll be like CSAM like child abuse material. That&#8217;s the type of thing that is forbidden there. But that&#8217;s enough from an open source background to say it&#8217;s not an open source license.And also the Llama license has this horrible thing where you have to name your model Llama if you touch it to the Llama model. So it&#8217;s like the branding thing. So if a company uses Llama, technically the license says that they should say built with Llama at the bottom of their application. And from a marketing perspective, that just hurts. I could suck it up as a researcher, I&#8217;m like, oh, it&#8217;s fine. It says Llama dash on all of our materials for this release. But this is why we need truly open models, which is we don&#8217;t know DeepSeek R1&#8217;s data, but-

> **译**：Nathan Lambert：过去军事用途是一项，后来为了规模化他们取消了这一条，现在大概会是像 CSAM（儿童虐待材料）之类的东西。这是其中被禁止的那类事情。但从开源背景来看，这就足以说明它不是开源许可证。而且 Llama 许可证还有一个糟糕的规定：如果你对 Llama 模型做了修改，你的模型就必须命名为 Llama。所以这是一种品牌绑定。因此，如果一家公司使用了 Llama，从技术上讲，许可证规定他们必须在应用程序的底部注明由 Llama 构建。从营销的角度来看，这很伤。作为一名研究人员，我可以忍受，我会觉得，哦，没关系，我们这次发布的 所有材料上都写着 Llama-。但这就是为什么我们需要真正开源的模型，我们虽然不知道 DeepSeek R1 的数据，但是——

**Dylan Patel** `[04:45:12]`: Wait, so you&#8217;re saying I can&#8217;t make a cheap copy of Llama and pretend it&#8217;s mine, but I can do this with the Chinese model?

> **译**：Dylan Patel：等等，你是说我不能做个 Llama 的廉价复制品然后假装它是我的，但我可以用中国模型这么做？

**Nathan Lambert** `[04:45:18]`: &#8230; Hell, yeah. That&#8217;s what I&#8217;m saying. And that&#8217;s why it&#8217;s like we want this whole open language model thing, he Olmo thing is to try to keep the model where everything is open with the data as close to the frontier as possible. So we&#8217;re compute constrained, we&#8217;re personnel constrained. We rely on getting insights from people like John Schulman tells us to do URL and outputs. We can make these big jumps, but it just takes a long time to push the frontier of open source. And fundamentally, I would say that that&#8217;s because open source AI does not have the same feedback loops as open source software. We talked about open source software for security. Also it&#8217;s just because you build something once and can reuse it. If you go into a new company, there&#8217;s so many benefits, but if you open source a language model, you have this data sitting around, you have this training code, it&#8217;s not like that easy for someone to come and build on and improve because you need to spend a lot on compute, you need to have expertise.

> **译**：Nathan Lambert：……当然可以。这就是我的意思。这就是为什么我们想要这种整体的开源大语言模型，Olmo 的目的就是努力让模型的一切——包括尽可能接近前沿的数据——都保持开源。所以我们受到算力限制，受到人员限制。我们依靠从约翰·舒尔曼（John Schulman）这样的人那里获得洞察，他告诉我们如何处理 RL 和输出。我们可以实现这些巨大的飞跃，但推动开源前沿的发展需要很长时间。从根本上说，我认为这是因为开源人工智能没有与开源软件相同的反馈循环。我们讨论过用于安全性的开源软件。此外，这也只是因为你构建了一次东西就可以重复使用它。如果你加入一家新公司，会有很多好处，但如果你开源了一个大语言模型，你就会有这些闲置的数据，有这些训练代码，别人想要拿来构建和改进并不是那么容易，因为你需要花巨资在算力上，你还需要具备专业知识。

**** `[04:46:12]`: So until there are feedback loops of open source AI, it seems like mostly an ideological mission. People like Mark Zuckerberg, which is like America needs this and I agree with him, but in the time where the motivation ideologically is high, we need to capitalize and build this ecosystem around, what benefits do you get from seeing the language model data? And there&#8217;s not a lot about that. We&#8217;re going to try to launch a demo soon where you can look at an OMO model and a query and see what pre-training data is similar to it, which is legally risky and complicated, but it&#8217;s like what does it mean to see the data that the AI was trained on? It&#8217;s hard to parse. It&#8217;s terabytes of files. It&#8217;s like I don&#8217;t know what I&#8217;m going to find in there, but that&#8217;s what we need to do as an ecosystem if people want open source AI to be financially useful.

## Stargate

**Lex Fridman** `[04:47:01]`: We didn&#8217;t really talk about Stargate. I would love to get your opinion on what the new administration, the Trump administration, everything that&#8217;s being done from the America side and supporting AI infrastructure and the efforts of the different AI companies. What do you think about Stargate? What are we supposed to think about Stargate and does Sam have the money?

> **译**：Lex Fridman：我们还没有真正谈到 Stargate（星际之门）。我很想听听你对新政府、特朗普政府、美国方面为支持人工智能基础设施所做的一切以及各家人工智能公司努力的看法。你对 Stargate 有何看法？我们应该如何看待 Stargate，萨姆有那么多钱吗？

**Dylan Patel** `[04:47:23]`: Yeah, so I think Stargate is a opaque thing. It definitely doesn&#8217;t have $500 billion, doesn&#8217;t even have $100 billion dollars. So what they announced is this $500 billion number, Larry Ellison, Sam Altman and Trump said it. They thanked Trump and Trump did do some executive actions that do significantly improve the ability for this to be built faster. One of the executive actions he did is on federal land, you can just basically build data centers in power pretty much like that. And then permitting process is basically gone or you file after the fact. So again, I had of schizo take earlier, another schizo take, if you&#8217;ve ever been to the Presidio in San Francisco, beautiful area, you could build a power plant in a data center there if you wanted to because it is federal land. It used to be a military base, but obviously this would people off. It&#8217;s a good fit. Anyways, Trump has made it much easier to do this, right? Generally, Texas has the only unregulated grid in the nation as well.

> **译**：Dylan Patel：是的，我认为 Stargate 是一个不够透明的项目。它绝对没有 500 亿美元，甚至连 100 亿美元都没有。所以他们宣布的这个 500 亿美元的数字，是拉里·埃里森、萨姆·阿尔特曼和特朗普说的。他们感谢了特朗普，而特朗普确实采取了一些行政行动，显著提高了该项目得以更快建设的能力。他采取的一项行政行动是，在联邦土地上，你基本上可以像那样直接建造数据中心和发电设施。然后审批流程基本上就取消了，或者改为事后备案。所以再说一次，我之前有个疯狂的看法，如果再去一个疯狂的看法，如果你去过旧金山的普雷西迪奥（Presidio），那是一个美丽的地方，如果你愿意，你可以在那里建造一座发电厂和一个数据中心，因为那是联邦土地。它过去是一个军事基地，但显然这会惹恼人们。这是一个不错的匹配。无论如何，特朗普确实让这件事变得容易多了，对吧？总的来说，得克萨斯州也是全美唯一拥有不受监管电网的州。

**Lex Fridman** `[04:48:24]`: Let&#8217;s go Texas.

> **译**：Lex Fridman：得克萨斯牛逼！

**Dylan Patel** `[04:48:25]`: And so therefore ERCOT enables people to build faster as well in addition, the federal regulations are coming down and so Stargate is predicated, and this is why that whole show happened. Now how they came up with a $500 billion number is beyond me. How they came up with $100 billion dollars number makes sense to some extent. And there&#8217;s actually a good table in here that I would like to show in that Stargate piece that I had. It&#8217;s the most recent one. So anyways, Stargate, it&#8217;s basically, it&#8217;s a table about cost. There, you passed it already. It&#8217;s that one. So this table is kind of explaining what happens. So Stargate is in Abilene, Texas, the first $100 billion of it. That site is 2.2 gigawatts of power in, about 1.8 gigawatts of power consumed. Per GPU, Oracle is already building the first part of this before Stargate came about. To be clear, they&#8217;ve been building it for a year.

> **译**：Dylan Patel：因此，ERCOT（得克萨斯电力可靠性委员会）除了联邦法规正在放宽之外，还使人们能够建设得更快，所以 Stargate 就是基于这一背景建立的，这也是整场大戏上演的原因。至于他们是怎么想出 500 亿美元这个数字的，我百思不得其解。他们怎么想出 100 亿美元的数字在某种程度上还是说得通的。其实我那篇关于 Stargate 的文章里有一个很好的表格，我很想展示一下。那是最新的一篇。不管怎样，Stargate，它基本上是一个关于成本的表格。你看，你已经翻过去了。就是那个。所以这个表格有点在解释发生了什么。Stargate 位于得克萨斯州阿比林，其前 100 亿美元的投资对应的那个站点输入功率为 2.2 吉瓦，消耗功率约为 1.8 吉瓦。在 Stargate 出现之前，甲骨文就已经在按 GPU 为单位建设该项目的第一部分了。说清楚点，他们已经建设一年了。

**** `[04:49:32]`: They tried to rent it to Elon in fact, but Elon was like, &#8220;It&#8217;s too slow. I need it faster.&#8221; So then he went and did his Memphis thing, and so OpenAI was able to get it with this weird joint venture called Stargate. They initially signed a deal with just Oracle for the first section of this cluster. This first section of this cluster is roughly $5 billion to $6 billion of server spend, and then there&#8217;s another billion or so of data center spend. And then likewise, if you fill out that entire 1.8 gigawatts with the next two generations of NVIDIA&#8217;s chips, GB 200, GB 300, VR 200, and you fill it out completely, that ends up being roughly $50 billion of server cost. Plus there&#8217;s data center costs plus maintenance costs, plus operation costs plus all these things. And that&#8217;s where OpenAI gets to their $100 billion announcement that they had. Because they talked about $100 billion dollars is phase one. That&#8217;s this Abilene, Texas data center, right? $ 100 billion of &#8220;total cost of ownership.&#8221; So it&#8217;s not CapEx, it&#8217;s not investment, it&#8217;s a $100 billion of total cost of ownership.

**** `[04:50:39]`: And then there will be future phases. They&#8217;re looking at other sites that are even bigger than this 2.2 gigawatts by the way, in Texas and elsewhere. And so they&#8217;re not completely ignoring that, but the number of $100 billion that they save for phase one, which I do think will happen. They don&#8217;t even have the money for that. Furthermore, it&#8217;s not $100 billion dollars, it&#8217;s $50 billion of spend and then $50 billion of operational cost power, et cetera, rental pricing, et cetera, because they&#8217;re renting it. OpenAI is renting the GPUs from the Stargate joint venture. What money do they actually have, right? SoftBank is going to invest, Oracle is going to invest. OpenAI is going to invest. OpenAI is on the line for $19 billion. Everyone knows that they&#8217;ve only got 46 billion in their last round and $4 billion of debt. But there, there&#8217;s news of Softbank maybe investing $25 billion into OpenAI. So that&#8217;s part of it. So $19 billion can come from there.

**** `[04:51:32]`: So OpenAI does not have the money at all to be clear. Ink is not dried on anything. OpenAI has $0 for this, 50 billion in which they&#8217;re legally obligated to put 19 billion of CapEx into the joint venture, and then the rest they&#8217;re going to pay via renting the GPUs from the joint venture. And then there&#8217;s Oracle. Oracle has a lot of money. They&#8217;re building the first section completely. They were spending for it themselves, this $6 billion of CapEx, $10 billion of TCO, and they were going to do that first section. They&#8217;re paying for that, right? As far as the rest of the section, I don&#8217;t know how much Larry wants to spend. At any point he could pull out. This is again, it is completely voluntary. So at any point, there&#8217;s no signed ink on this, but he potentially could contribute tens of billions of dollars to be clear. He&#8217;s got the money, Oracle&#8217;s got the money.

**** `[04:52:17]`: And then there&#8217;s like MGX is the UAE fund, which technically has $1.5 trillion for investing in AI. But again, I don&#8217;t know how real that money is and there&#8217;s no ink signed for this, SoftBank does not have $25 billion of cash. They have to sell down their stake in arm, which is the leader in CPUs and they IPO&#8217;d it. This is obviously what they&#8217;ve always wanted to do, they just didn&#8217;t know where they&#8217;d redeploy the capital. Selling down the stake in ARM makes a ton of sense. So they can sell that down and invest in this if they want to and invest in OpenAI if they want to. As far as money secured, the first 100,000 GB 200 cluster can be funded. Everything else after that-

**Lex Fridman** `[04:52:57]`: Up in the air.

> **译**：Lex Fridman：悬而未决。

**Dylan Patel** `[04:52:58]`: &#8230; is up in the air. Money&#8217;s coming. I believe the money will come. I personally do.

> **译**：Dylan Patel：……尚无定论。资金正在到来。我相信资金会到来的。我个人是这么认为的。

**Lex Fridman** `[04:53:03]`: It&#8217;s a belief.

> **译**：Lex Fridman：这是一种信念。

**Dylan Patel** `[04:53:04]`: It&#8217;s a belief that they&#8217;re going to release better models and be able to raise more money. But the actual reality is that Elon&#8217;s right, the money does not exist.

> **译**：Dylan Patel：这是一种信念，他们会发布更好的模型并能够筹集到更多的资金。但现实情况是，埃隆是对的，这笔钱根本不存在。

**Lex Fridman** `[04:53:12]`: What does the US government have to do with anything? What does Trump have to do with everything? He&#8217;s just a hype man?

> **译**：Lex Fridman：美国政府跟这有什么关系？特朗普跟这有什么关系？他只是个炒作推手吗？

**Dylan Patel** `[04:53:17]`: Trump, he&#8217;s reducing the regulation so they can build it faster and he&#8217;s allowing them to do it because any investment of this side is going to involve antitrust stuff. So obviously he&#8217;s going to allow them to do it. He&#8217;s going to enable the regulations to actually allow it to be built. I don&#8217;t believe there&#8217;s any US government dollars being spent on this though.

> **译**：Dylan Patel：特朗普，他正在减少监管，以便他们能够更快地建设，而且他允许他们这样做，因为任何这方面的投资都将涉及反垄断问题。所以他显然会允许他们这么做。他将通过放宽法规来真正允许其实际建造。不过我不相信有任何美国政府资金花在这个上面。

**Lex Fridman** `[04:53:37]`: So I think he&#8217;s also just creating a general vibe that regulation will go down and this is the era of building. So if you&#8217;re a builder, you want to create stuff, you want to launch stuff, this is the time to do it.

> **译**：Lex Fridman：所以我认为他也在营造一种总体氛围，即监管将会减少，而这是一个建设的时代。所以如果你是一个建造者，你想创造东西，你想推出产品，现在就是最佳时机。

**Dylan Patel** `[04:53:50]`: And so we&#8217;ve had this 1.8 gigawatt data center in our data for over a year now, and we&#8217;ve been sending it to all of our clients, including many of these companies that are building the multi gigawatts. But that is at a level that&#8217;s not quite, maybe executives seeing $500 billion, $100 billion dollars, and then everyone&#8217;s asking them. So it could spur an even faster arms race. Because there&#8217;s already an arms race, but this 100 billion, $500 billion number, Trump talking about it on TV, it could spur the arm race to be even faster and more investors to flood in and et cetera, et cetera. So I think you&#8217;re right in that sense that open AI or Trump is sort of championing, people are going to build more and his actions are going to let people build more.

> **译**：因此，我们的数据中已经有这个 1.8 吉瓦的数据中心一年多了，我们一直在把它发送给所有的客户，包括许多正在建设多吉瓦（项目）的公司。但这可能还没有达到让高管们看到 5,000 亿美元、1,000 亿美元然后每个人都在质问他们的程度。因此，它可能会引发更快的军备竞赛。因为已经存在军备竞赛了，但这 1,000 亿、5,000 亿美元的数字，特朗普在电视上谈论它，可能会促使军备竞赛变得更加疯狂，更多的投资者涌入，等等，等等。所以我认为从这个意义上说你是对的，OpenAI 或特朗普某种程度上在倡导（这些），人们将建设更多，他的行动将让人们建设更多。

## Future of AI

**Lex Fridman** `[04:54:31]`: What are you excited about these several years that are upcoming in terms of cluster build outs, in terms of breakthroughs in AI, the best possible future you can imagine in the next couple of years, two, three, four years? What does that look like? It could be very specific technical things like breakthroughs on post-training or it could be just size, big impressive clusters.

> **译**：对于即将到来的这几年，在集群建设、人工智能突破方面，你对哪些事情感到兴奋？你能想象未来两、三年、四年的最佳未来是什么样的？它会是什么样子？它可以是非常具体的、技术性的东西，比如后训练方面的突破，或者它可能只是规模，庞大而令人印象深刻的集群。

**Dylan Patel** `[04:55:01]`: I really enjoy tracking supply chain and who&#8217;s involved and what, I really do. It&#8217;s really fun to see the numbers, the cost, who&#8217;s building what capacity, helping them figure out how much capacity they should build winning deals, strategic stuff. That&#8217;s really cool. I think technologically, there&#8217;s a lot around the networking side that really excites me with optics and electronics kind of getting closer and closer, whether it be co-packaged optics or some sort of forms of new forms of switching.

> **译**：我真的很喜欢追踪供应链、谁参与其中以及具体细节，我真的非常喜欢。看到这些数字、成本、谁在建造多少算力、帮助他们弄清楚他们应该建造多少算力、赢得交易、战略性的东西，这真的很有趣。我认为在技术方面，网络方面有很多东西让我非常兴奋，光学和电子学越来越近，无论是共封装光学器件（CPO）还是某种形式的新型交换技术。

**Lex Fridman** `[04:55:28]`: This is internal to a cluster?

> **译**：这是集群内部的吗？

**Dylan Patel** `[04:55:30]`: A cluster, yeah. Also multi-data center training. People are putting so much fiber between these data centers and lighting it up with so much bandwidth that there&#8217;s a lot of interesting stuff happening on that end. Telecom has been really boring since 5G, and now it&#8217;s really exciting again on the hardware side.

> **译**：一个集群，是的。还有多数据中心训练。人们在这些数据中心之间铺设了如此多的光纤，并以如此高的带宽点亮它们，这使得在这方面发生了许多有趣的事情。自从 5G 以来，电信领域一直非常无聊，而现在它在硬件方面再次变得非常令人兴奋。

**Lex Fridman** `[04:55:48]`: Can you educate me a little bit about the speed of things? So the speed of memory versus the speed of interconnect versus the speed of fiber between data centers. Are these orders of magnitude different? Can we at some point converge towards a place where it all just feels like one computer?

> **译**：你能给我普及一下速度方面的事情吗？比如内存的速度与互连的速度，以及数据中心之间光纤的速度。这些是数量级上的差异吗？我们有没有可能在某个时刻收敛到一个地方，让这一切感觉就像一台计算机？

**Dylan Patel** `[04:56:04]`: No, I don&#8217;t think that&#8217;s possible. It&#8217;s only going to get harder to program, not easier. It&#8217;s only going to get more difficult and complicated and more layers. The general image that people like to have is this hierarchy of memory, so on-chip is really close, localized within the chip, you have registers and those are shared between some compute elements and then you&#8217;ll have caches which are shared between more compute elements. Then you have memory like HBM or DRAM like DDRR memory or whatever it is, and that&#8217;s shared between the whole chip. And then you can have pools of memory that are shared between many chips and then storage and you keep zoning out. The access latency across data centers, within the data center within a chip is different. So you&#8217;re always going to have different programming paradigms for this. It&#8217;s not going to be easy. Programming this stuff is going to be hard, maybe AI can help with programming this.

> **译**：不，我认为这不可能。编程只会变得越来越难，而不会变得更容易。它只会变得更加困难、更加复杂，层级也更多。人们喜欢拥有的普遍图景是这种内存层级结构，因此芯片上的内存非常接近，在芯片内部本地化，你有寄存器，它们在一些计算单元之间共享，然后你会有在更多计算单元之间共享的缓存。然后你拥有像 HBM 或像 DDR 内存这样的内存，或者不管它是什么，这在整个芯片之间共享。然后你可以拥有在许多芯片之间共享的内存池，然后是存储，你不断向外推。跨数据中心、数据中心内部、芯片内部的访问延迟是不同的。所以你总是会有不同的编程范式来处理这个问题。这不会容易的。编程这些东西会很困难，也许人工智能可以帮助编程这些。

**** `[04:56:55]`: But the way to think about it is that there is sort of the more elements you add to a task, you don&#8217;t get strong scaling. If I double the number of chips, I don&#8217;t get two exit performance. This is just a reality of computing because there&#8217;s inefficiencies.And there&#8217;s a lot of interesting work being done to make it not to make it more linear, whether it&#8217;s making the chips more networked together more tightly or cool programming models or cool algorithmic things that you can do on the model side. DeepSeek did some of these really cool innovations because they were limited on interconnect, but they still needed to parallelize. Everyone&#8217;s always doing stuff. Google&#8217;s got a bunch of work and everyone&#8217;s got a bunch of work about this. That stuff is super exciting on the model and workload and innovation side. Hardware, solid-state transformers are interesting. For the power side, all sorts of stuff on batteries and there&#8217;s all sorts of stuff on.

**** `[04:57:53]`: I think if you look at every layer of the compute stack, whether it goes from lithography and etch all the way to fabrication, to optics, to networking, to power, to transformers, to cooling, to a networking, and you just go on up and up and up and up the stack, even air conditioners for data centers are innovating. Copper cables are innovating. You wouldn&#8217;t think it, but copper cables, there&#8217;s some innovations happening there with the density of how you can pack them and it&#8217;s like all of these layers of the stack, all the way up to the models, human progress is at a pace that&#8217;s never been seen before.

**Lex Fridman** `[04:58:24]`: I&#8217;m just imagining you sitting back in a layer somewhere with screens everywhere, just monitoring the supply chain where all these clusters, all the information you&#8217;re gathering, you&#8217;re incredible.

> **译**：我只是想象你坐在某个地方的某个层级中，周围到处都是屏幕，只是监控着供应链，所有的这些集群，你收集的所有信息，你太不可思议了。

**Dylan Patel** `[04:58:34]`: There&#8217;s a big team, there&#8217;s a big team.

> **译**：有一个庞大的团队，有一个庞大的团队。

**Lex Fridman** `[04:58:38]`: You do quite incredible work with semi analysis. I mean just keeping your finger on the pulse of human civilization in the digital world. It&#8217;s pretty cool just to watch, feel that.

> **译**：你们在 SemiAnalysis 做着相当不可思议的工作。我是说，就是时刻把握人类文明在数字世界中的脉搏。看着、感受到这一点，真的很酷。

**Dylan Patel** `[04:58:51]`: Yeah, thank you. I guess.

> **译**：是的，谢谢。我想是的。

**Lex Fridman** `[04:58:53]`: Feel all of us doing shit. Epic shit.

> **译**：感觉我们大家都在搞事情。史诗级的搞事情。

**Dylan Patel** `[04:58:57]`: The AGI, yeah.

> **译**：AGI，是的。

**Lex Fridman** `[04:58:57]`: I feel from meme to reality. Nathan, is there breakthroughs that you&#8217;re looking forward to potentially?

> **译**：我感觉从模因走向了现实。内森，有什么你潜在期待的突破吗？

**Nathan Lambert** `[04:59:07]`: I had a while to think about this while listening to Dylan&#8217;s beautiful response.

> **译**：在听了迪兰精彩的回答的同时，我有一段时间来思考这个问题。

**Dylan Patel** `[04:59:10]`: He did listen to me. He was so into it.

> **译**：他确实听我说了。他太投入了。

**Nathan Lambert** `[04:59:12]`: No, I knew this was coming and it&#8217;s like realistically training models is very fun because there&#8217;s so much low-hanging fruit. And the thing that makes my job entertaining, I train models, I write analysis about what&#8217;s happening with models and it&#8217;s fun because there is obviously so much more progress to be had. And the real motivation, why I do this somewhere where I can share things is that there&#8217;s just, I don&#8217;t trust people that are like, &#8220;Trust me bro, we&#8217;re going to make AI good.&#8221;

> **译**：不，我知道这要来了，而且就像现实地讲，训练模型非常有趣，因为有那么多触手可得的成果（低垂的果实）。让我的工作变得有趣的事情是——我训练模型，我写关于模型正在发生的事情的分析——这很有趣，因为显然还有更多的进展要取得。真正的动力，我为什么要在某个可以分享的地方做这件事，是因为有一些人，我不相信那些说“相信我，兄弟，我们会让 AI 变得很好”的人。

**** `[04:59:39]`: It&#8217;s like we&#8217;re the ones that it&#8217;s like, we&#8217;re going to do it and you can trust us and we&#8217;re just going to have all the AI, and it&#8217;s just like, I would like a future where more people have a say in what AI is and can understand it, and it&#8217;s a little bit less fun that it&#8217;s not a positive thing of this is just all really fun. Training models is fun and bring people in as fun, but it&#8217;s really AI if it is going to be the most powerful technology of my lifetime, it&#8217;s like we need to have a lot of people involved in making that and-

**Lex Fridman** `[05:00:09]`: Making it open helps with that. As accessible as possible, as open as possible, yeah.

> **译**：开源有助于解决这个问题。尽可能易于访问，尽可能开源，是的。

**Nathan Lambert** `[05:00:14]`: &#8230; In my read of the last few years is that more openness would help the AI ecosystem in terms of having more people understand what&#8217;s going on. Rather that&#8217;s researchers from non-AI fields to governments to everything. It doesn&#8217;t mean that openness will always be the answer. I think then it&#8217;ll reassess of what is the biggest problem facing AI and tack on a different angle to the wild ride that we&#8217;re on.

> **译**：……我对过去几年的理解是，更多的开源将有助于人工智能生态系统，让更多的人了解正在发生的事情。无论是来自非人工智能领域的的研究人员、政府还是所有人。这并不意味着开源将永远是答案。我认为接下来它将重新评估人工智能面临的最大问题，并从不同的角度切入我们所处的这段疯狂旅程。

**Lex Fridman** `[05:00:36]`: And for me, just from even the user experience, anytime you have like Aparthi said, the aha moments, the magic, seeing the reasoning, the chain of thought, it&#8217;s like there&#8217;s something really just fundamentally beautiful about that. It&#8217;s putting a mirror to ourselves and seeing like, oh, shit. It is solving intelligence as the cliche goal of these companies is, and you get to understand why we humans are special. The intelligence within us is special. And for now also why we&#8217;re special in terms of we seem to be conscious and the AI systems for now, and we get to explore that mystery, so it&#8217;s just really cool to get to explore these questions that I don&#8217;t think I would&#8217;ve never imagined would be even possible back when just watching with excitement, deep blue beat Kasparov, I wouldn&#8217;t have ever thought this kind of AI would be possible in my lifetime. This is really feels like AI.

> **译**：对我来说，甚至从用户体验的角度来看，每当你有像帕帕斯（Andrej Karpathy）所说的那种“啊哈”时刻、那种魔力、看到推理、看到思维链，就好像那里确实有一些根本上很美丽的东西。它就像是照向我们自己的一面镜子，让我们看到：噢，靠。正如这些公司的陈词滥调目标那样，它正在解决智能问题，你开始明白为什么我们人类是特殊的。我们内心的智能是特殊的。而就目前而言，为什么我们在拥有意识方面也是特殊的，而人工智能系统目前还没有，我们可以去探索那个谜团，所以能够探索这些问题真的很酷——在当年怀着兴奋的心情看着“深蓝”击败卡斯帕罗夫时，我根本不会想到在我有生之年这种人工智能会是可能的。这真的感觉像是真正的人工智能。

**Nathan Lambert** `[05:01:43]`: Yeah.

> **译**：是的。

**Lex Fridman** `[05:01:43]`: It&#8217;s incredible.

> **译**：这太不可思议了。

**Nathan Lambert** `[05:01:44]`: I started with AI learning to fly a silly, a quadrotor, it&#8217;s like learning to fly and it learned to fly up. It would hit the ceiling and stop and catch it. It&#8217;s like, okay, that is really stupid compared to what&#8217;s going on now.

> **译**：我刚开始接触人工智能时，是让它学习驾驶一个愚蠢的四旋翼飞行器，就像学飞一样，它学会了向上飞。它会撞到天花板然后停下来并接住它。这就好象，好吧，与现在正在发生的事情相比，这真的是太蠢了。

**Lex Fridman** `[05:01:57]`: And now you could probably with natural language tell it to learn to fly and it&#8217;s going to generate the control algorithm required to do that probably.

> **译**：而现在你大概可以用自然语言告诉它学会飞行，它可能会生成实现这一目标所需的控制算法。

**Nathan Lambert** `[05:02:05]`: There&#8217;s low level blockers. We have to do some weird stuff for that, but you can, you definitely can.

> **译**：这其中存在底层阻碍。我们为此必须做一些奇怪的事情，但你确实可以，绝对可以。

**Lex Fridman** `[05:02:09]`: Back to our robotics conversation, yeah, when you have to interact in the actual physical world, that&#8217;s hard. What gives you hope about the future of human civilization looking into the next 10 years, 100 years, 1000 years, how long do you think we&#8217;ll make it? You think we&#8217;ve got 1000 years?

> **译**：回到我们的机器人话题，是的，当你在现实物理世界中进行交互时，这非常困难。展望未来 10 年、100 年、1000 年，人类文明的未来有什么让你感到希望的？你认为我们能走多远？你觉得我们能延续 1000 年吗？

**Nathan Lambert** `[05:02:28]`: I think humans will definitely be around in a 1000 years, I think. There&#8217;s ways that very bad things could happen. There&#8217;ll be way fewer humans, but humans are very good at surviving. There&#8217;s been a lot of things that that is true. I don&#8217;t think necessarily we&#8217;re good at long-term credit assignment of risk, but when the risk becomes immediate, we tend to figure things out.

> **译**：我认为人类在 1000 年后绝对还会存在，我想是的。虽然可能会发生非常糟糕的事情，人类数量会大幅减少，但人类非常擅长生存。在很多情况下，事实确实如此。我不认为我们一定擅长对风险进行长期的归因，但当风险迫在眉睫时，我们往往能找到解决办法。

**Lex Fridman** `[05:02:28]`: Oh, yeah.

> **译**：哦，是的。

**Nathan Lambert** `[05:02:49]`: And for that reason, there&#8217;s physical constraints to things like AGI, like recursive improvement to kill us all type stuff. For the physical reasons and for how humans have figured things out before, I&#8217;m not too worried about AI takeover. There are other international things that are worrying, but there&#8217;s just fundamental human goodness and trying to amplify that. I think we&#8217;re on a tenuous time. And I mean if you look at humanity as a whole, there&#8217;s been times where things go backwards, there&#8217;s times when things don&#8217;t happen at all, and we&#8217;re on what should be very positive trajectory right now.

> **译**：正因如此，对于像 AGI 这样具有物理限制的事物——比如递归自我改进然后把我们全灭掉之类的事情——出于物理层面的原因以及人类以往应对危机的方式，我并不是特别担心 AI 会接管世界。虽然还有其他一些令人担忧的国际问题，但人类身上有着基本的善良，并且我们一直在努力发扬这种善良。我认为我们正处于一个脆弱的时期。如果你把整个人类历史看作一个整体，就会发现有时会倒退，有时会停滞不前，而我们现在正处于本应非常积极的发展轨迹上。

**Lex Fridman** `[05:03:28]`: Yeah, there seems to be progress, but just like with power, there&#8217;s like spikes of human suffering and we want to try to minimize the amount of spikes.

> **译**：是的，进步似乎一直在发生，但正如权力一样，人类遭受的痛苦也会出现高峰，我们希望能尽量减少这些痛苦的高峰。

**Dylan Patel** `[05:03:38]`: Generally, humanity is going to suffer a lot less, I&#8217;m very optimistic about that. I do worry of like techno-fascism type stuff arising. As AI becomes more and more prevalent and powerful and those who control it can do more and more, maybe it doesn&#8217;t kill us all, but at some point, every very powerful human is going to want to brain- computer interface so that they can interact with the AGI and all of its advantages in many more way and merge its mind and its capabilities or that person&#8217;s capabilities can leverage those much better than anyone else and therefore be, it won&#8217;t be one person rule them all, but it will be, the thing I worry about is it&#8217;ll be few people, hundreds, thousands, tens of thousands, maybe millions of people rule whoever&#8217;s left and the economy around it.

> **译**：总体而言，人类遭受的痛苦将大大减少，对此我非常乐观。不过我确实担心会出现类似技术法西斯主义的东西。随着 AI 变得越来越普遍、越来越强大，那些控制它的人能够做的事情也越来越多，也许它不会消灭我们所有人，但在某个时刻，每个权力极大的人都会想要脑机接口，以便能够通过更多的方式与 AGI 及其所有的优势进行交互，并将自己的思维和能力与其融合，或者让那个人的能力比其他人更好地利用这些优势。因此，这不会是一个人统治所有人，但我担心的是，这将是少数人——成百上千、数万甚至数百万的人——统治剩下的所有人以及与之相关的经济体系。

**** `[05:04:27]`: And I think that&#8217;s the thing that&#8217;s probably more worrisome is human-machine amalgamations. This enables an individual human to have more impact on the world and that impact can be both positive and negative. Generally, humans have positive impacts on the world, at least societally, but it&#8217;s possible for individual humans to have such negative impacts. And AGI, at least as I think the labs define it, which is not a runaway sentient thing, but rather just something that can do a lot of tasks really efficiently amplifies the capabilities of someone causing extreme damage. But for the most part, I think it&#8217;ll be used for profit-seeking motives, which will increase the abundance and supply of things and therefore reduce suffering, right? That&#8217;s the goal.

**Lex Fridman** `[05:05:12]`: Scrolling on a timeline, just drowning in dopamine-

> **译**：在时间线上刷着动态，彻底淹没在多巴胺中——

**Dylan Patel** `[05:05:16]`: Scrolling open stasis.

> **译**：在刷屏中维持静止状态。

**Nathan Lambert** `[05:05:18]`: Scrolling holds the status quo of the world.

> **译**：刷屏维持了世界的现状。

**Dylan Patel** `[05:05:20]`: That is a positive outcome, right? If I have food tubes and lung down scrolling and I&#8217;m happy, that&#8217;s a positive outcome.

> **译**：那算是一个积极的结果吧？如果我有营养管、呼吸机，还能一直刷屏而且觉得很开心，那这就是一个积极的结果。

**Lex Fridman** `[05:05:28]`: While expanding out into the cosmos. Well, this is a fun time to be alive. And thank you for pushing the forefront of what is possible in humans, and thank you for talking today. This was fun.

> **译**：同时向宇宙深处拓展。好吧，生活在这个时代真是有趣。感谢你们推动了人类可能性的边界，也感谢你们今天的交谈。这非常有趣。

**Dylan Patel** `[05:05:29]`: Thanks for having us.

> **译**：谢谢邀请我们。

**Nathan Lambert** `[05:05:41]`: Thanks for having us.

> **译**：谢谢邀请我们。

**Lex Fridman** `[05:05:44]`: Thanks for listening to this conversation with Dylan Patel and Nathan Lambert. To support this podcast, please check out our sponsors in the description. And now let me leave you with some words from Richard Feynman. &#8220;For a successful technology, reality must take precedence over public relations, for nature cannot be fooled.&#8221; Thank you for listening and I hope to see you next time.

> **译**：感谢收听本期与迪伦·帕特尔和南森·兰伯特的对话。为了支持本播客，请查看简介中的赞助商信息。最后，我想用理查德·费曼的一句话来结束本期节目：“要想让一项技术取得成功，现实必须凌驾于公关之上，因为自然是无法被欺骗的。”感谢大家的收听，我们下期再见。

## About Lex Fridman
