# Dario Amodei, Amanda Askell & Chris Olah (Lex Fridman #452) · 完整逐字稿（英文原声实录）

> **原视频**：[YouTube 原片](https://www.youtube.com/watch?v=ugvHCXCOmm4) · [Lex Fridman 官方逐字稿](https://lexfridman.com/dario-amodei-transcript/)
>
> **说明**：本页完整保留官方带时间戳逐字稿（零删节），点击任意 `[HH:MM:SS]` 可直接定位播放；中文精华与深度精编见 [[tab:digest|精华摘要]] 与 [[tab:transcript|精编文稿]]。

## Host of the Lex Fridman Podcast.

<figure>
  <img src="assets/cover.jpg" alt="Lex Fridman Podcast #452 · 开场演播室实景（Dario Amodei（Anthropic 联合创始人兼 CEO） / Amanda Askell（Anthropic 对齐微调与性格训练负责人） / Chris Olah（Anthropic 联合创始人、机械可解释性奠基人））">
  <figcaption>现场实景：<strong>Lex Fridman Podcast #452 · 开场演播室实景（Dario Amodei（Anthropic 联合创始人兼 CEO） / Amanda Askell（Anthropic 对齐微调与性格训练负责人） / Chris Olah（Anthropic 联合创始人、机械可解释性奠基人））</strong></figcaption>
</figure>

## Introduction

**Dario Amodei** [00:00:00](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=0s)：If you extrapolate the curves that we’ve had so far, right? If you say, “Well, I don’t know, we’re starting to get to PhD level, and last year we were at undergraduate level, and the year before we were at the level of a high school student,” again, you can quibble with what tasks and for what. “We’re still missing modalities, but those are being added,” like computer use was added, like image generation has been added. If you just kind of eyeball the rate at which these capabilities are increasing, it does make you think that we’ll get there by 2026 or 2027.

> **译**：Dario Amodei：如果你外推我们目前所拥有的曲线，对吧？如果你说，“嗯，我不知道，我们正开始接近博士水平，而去年我们处于本科生水平，前几年我们处于高中生水平”，当然，你可以对具体是什么任务、针对什么任务挑剔一番。“我们仍然缺少模态，但它们正在被加入”，就像加入了计算机使用能力，加入了图像生成能力。如果你只是大致目测这些能力增长的速度，确实会让你觉得我们在2026年或2027年就能达到那个目标。

[00:00:31](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=31s) I think there are still worlds where it doesn’t happen in 100 years. The number of those worlds is rapidly decreasing. We are rapidly running out of truly convincing blockers, truly compelling reasons why this will not happen in the next few years. The scale-up is very quick. We do this today, we make a model, and then we deploy thousands, maybe tens of thousands of instances of it. I think by the time, certainly within two to three years, whether we have these super powerful AIs or not, clusters are going to get to the size where you’ll be able to deploy millions of these.

> **译**：我认为仍然有一些世界线是它在100年内都不会发生的。这些世界线的数量正在迅速减少。我们正在快速耗尽那些真正令人信服的阻碍因素，以及真正引人注目的、说明未来几年不会发生这种情况的理由。规模扩大的速度非常快。我们今天这样做，制造出一个模型，然后部署它的数千个、甚至可能是数万个实例。我认为到那时，绝对在两到三年内，无论我们是否拥有这些超级强大的AI，集群的规模都将达到能够让你部署数百万个这样的实例的程度。

[00:01:03](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=63s) I am optimistic about meaning. I worry about economics and the concentration of power. That’s actually what I worry about more, the abuse of power.

> **译**：我对意义感到乐观。我担心的是经济和权力的集中。实际上，这正是我更担心的——对权力的滥用。

**Lex Fridman** [00:01:14](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=74s)：And AI increases the amount of power in the world. And if you concentrate that power and abuse that power, it can do immeasurable damage.

> **译**：Lex Fridman：而AI增加了世界上权力的总量。如果你把权力集中并滥用这些权力，它会造成无法估量的损害。

**Dario Amodei** [00:01:22](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=82s)：Yes, it’s very frightening. It’s very frightening.

> **译**：Dario Amodei：是的，这非常可怕。非常可怕。

**Lex Fridman** [00:01:27](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=87s)：The following is a conversation with Dario Amodei, CEO of Anthropic, the company that created Claude, that is currently and often at the top of most LLM benchmark leader boards. On top of that, Dario and the Anthropic team have been outspoken advocates for taking the topic of AI safety very seriously. And they have continued to publish a lot of fascinating AI on this and other topics.

> **译**：Lex Fridman：接下来是与 Anthropic 联合创始人兼 CEO Dario Amodei 的对话。Anthropic 是 Claude 的创造者，目前经常在大多数 LLM 基准测试排行榜上名列前茅。最重要的是，Dario 和 Anthropic 团队一直直言不讳地倡导认真对待 AI 安全话题。他们继续就此及其他话题发表了大量精彩的 AI 研究。

[00:01:55](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=115s) I’m also joined afterwards by two other brilliant people from Anthropic. First Amanda Askell, who is a researcher working on alignment and fine-tuning of Claude, including the design of Claude’s character and personality. A few folks told me she has probably talked with Claude more than any human at Anthropic. So she was definitely a fascinating person to talk to about prompt engineering and practical advice on how to get the best out of Claude.

> **译**：随後，Anthropic 的另外两位杰出人才也加入了我们的对话。首先是 Amanda Askell，她是一位从事 Claude 对齐与微调研究的研究员，其中包括 Claude 性格与特质的设计。一些人告诉我，在 Anthropic 内部，她与 Claude 对话的次数可能比任何人都多。因此，与她探讨提示词工程以及如何充分发挥 Claude 效用的实用建议，绝对是一次令人着迷的交流。

[00:02:27](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=147s) After that, Chris Olah stopped by for a chat. He’s one of the pioneers of the field of mechanistic interpretability, which is an exciting set of efforts that aims to reverse engineering neural networks, to figure out what’s going on inside, inferring behaviors from neural activation patterns inside the network. This is a very promising approach for keeping future super-intelligent AI systems safe. For example, by detecting from the activations when the model is trying to deceive the human it is talking to.

> **译**：在那之后，Chris Olah 过来进行了一场交谈。他是机械可解释性领域的先驱之一，这是一系列激动人心的努力，旨在对神经网络进行逆向工程，弄清楚内部发生了什么，并通过网络内部的神经激活模式推断行为。这是保持未来超级智能 AI 系统安全的一个极具前景的方法。例如，通过从激活状态中检测出模型何时试图欺与其对话的人类。

[00:03:03](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=183s) This is the Lex Fridman podcast. To support it, please check out our sponsors in the description. And now, dear friends, here’s Dario Amodei.

> **译**：这里是 Lex Fridman 播客。为了支持本节目，请查看说明栏中的赞助商。现在，亲爱的朋友们，有请 Dario Amodei。

## Scaling laws

**Lex Fridman** [00:03:14](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=194s)：Let’s start with a big idea of scaling laws and the scaling hypothesis. What is it? What is its history, and where do we stand today?

> **译**：Lex Fridman：让我们从一个宏大的理念——扩展定律（scaling laws）和扩展假说（scaling hypothesis）开始。它是什么？它的历史是怎样的？我们今天处于什么位置？

**Dario Amodei** [00:03:22](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=202s)：So I can only describe it as it relates to my own experience, but I’ve been in the AI field for about 10 years and it was something I noticed very early on. So I first joined the AI world when I was working at Baidu with Andrew Ng in late 2014, which is almost exactly 10 years ago now. And the first thing we worked on, was speech recognition systems. And in those days I think deep learning was a new thing. It had made lots of progress, but everyone was always saying, “We don’t have the algorithms we need to succeed. We are only matching a tiny fraction. There’s so much we need to discover algorithmically. We haven’t found the picture of how to match the human brain.”

> **译**：Dario Amodei：所以我只能根据我自己的经历来描述它，但我涉足 AI 领域大约有 10 年了，这是我很早就注意到的一点。所以我最初加入 AI 世界是在 2014 年底与吴恩达（Andrew Ng）在百度工作时，这几乎正好是 10 年前的现在。我们着手的第一件事是语音识别系统。在那个时代，我认为深度学习是个新鲜事物。它取得了很大进展，但每个人总是说：“我们没有成功所需的算法。我们只匹配了极小的一部分。在算法上我们需要发现的东西还太多了。我们还没有找到如何匹配人脑的图景。”

[00:04:05](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=245s) And in some ways it was fortunate, you can have almost beginner’s luck. I was like a newcomer to the field. And I looked at the neural net that we were using for speech, the recurrent neural networks, and I said, “I don’t know, what if you make them bigger and give them more layers? And what if you scale up the data along with this?” I just saw these as independent dials that you could turn. And I noticed that the models started to do better and better as you gave them more data, as you made the models larger, as you trained them for longer. And I didn’t measure things precisely in those days, but along with colleagues, we very much got the informal sense that the more data and the more compute and the more training you put into these models, the better they perform.

> **译**：在某些方面这也是一种幸运，你几乎可以有初学者的运气。我当时是这个领域的后来者。我看着我们用于语音的神经网络——循环神经网络，然后我说：“我不知道，如果你把它们做大并给它们更多的层会怎么样？如果你随之扩展数据又会怎么样？”我只是把这些视为你可以调动的独立表盘。我注意到，随着你给它们更多的数据，随着你把模型做大，随着你训练它们更长时间，模型的表现开始变得越来越好。我当时没有精确测量，但我和同事们都有了一个强烈非正式感受：你投入到这些模型中的数据越多、算力越多、训练越多，它们的表现就越好。

[00:04:51](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=291s) And so initially my thinking was, “Hey, maybe that is just true for speech recognition systems. Maybe that’s just one particular quirk, one particular area.” I think it wasn’t until 2017 when I first saw the results from GPT-1 that it clicked for me that language is probably the area in which we can do this. We can get trillions of words of language data, we can train on them. And the models we were trained in those days were tiny. You could train them on one to eight GPUs, whereas now we train jobs on tens of thousands, soon going to hundreds of thousands of GPUs.

> **译**：所以最初我的想法是：“嘿，也许这只适用于语音识别系统。也许这只是一个特定的怪癖，一个特定的领域。”我想直到 2017 年，当我第一次看到 GPT-1 的结果时，我才豁然开朗：语言可能正是我们可以做到这一点的领域。我们可以获得数万亿美元的语言数据，我们可以在其上进行训练。我们当时训练的模型非常微小。你可以在 1 到 8 个 GPU 上训练它们，而现在我们在数万个、很快将达到数十万个 GPU 上训练任务。

[00:05:28](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=328s) And so when I saw those two things together, and there were a few people like Ilya Sudskever who you’ve interviewed, who had somewhat similar views. He might’ve been the first one, although I think a few people came to similar views around the same time, right? There was Rich Sutton’s bitter lesson, Gwern wrote about the scaling hypothesis. But I think somewhere between 2014 and 2017 was when it really clicked for me, when I really got conviction that, “Hey, we’re going to be able to these incredibly wide cognitive tasks if we just scale up the models.”

> **译**：因此，当我把这两件事结合起来时，还有一些像你采访过的 Ilya Sutskever 这样的人，他们也有类似的观点。他可能是第一个，尽管我认为一些人大约在同一时间产生了类似的想法，对吧？有 Rich Sutton 的苦涩教训（the bitter lesson），Gwern 撰写了关于扩展假说的文章。但我认为在 2014 年到 2017 年之间的某个时候，才是我真正豁然开朗、真正确信“嘿，如果我们只是扩大模型规模，我们将能够完成这些极其广泛的认知任务”的时刻。

[00:06:03](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=363s) And at every stage of scaling, there are always arguments. And when I first heard them honestly, I thought, “Probably I’m the one who’s wrong and all these experts in the field are right. They know the situation better than I do, right?” There’s the Chomsky argument about, “You can get syntactics but you can’t get semantics.” There was this idea, “Oh, you can make a sentence make sense, but you can’t make a paragraph make sense.” The latest one we have today is, “We’re going to run out of data, or the data isn’t high quality enough or models can’t reason.”

> **译**：在扩展的每一个阶段，总是有各种争论。老实说，当我第一次听到这些争论时，我想：“可能我是错的，而这些领域的专家是对的。他们比我更了解情况，对吧？”有关于乔姆斯基的争论：“你可以得到句法，但你得不到语义。”当时有这样一种想法：“哦，你可以让一个句子合乎逻辑，但你无法让一个段落合乎逻辑。”我们今天面临的最新争论是：“我们将耗尽数据，或者数据的质量不够高，或者模型无法进行推理。”

[00:06:34](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=394s) And each time, every time, we manage to either find a way around or scaling just is the way around. Sometimes it’s one, sometimes it’s the other. And so I’m now at this point, I still think it’s always quite uncertain. We have nothing but inductive inference to tell us that the next two years are going to be like the last 10 years. But I’ve seen the movie enough times, I’ve seen the story happen for enough times to really believe that probably the scaling is going to continue, and that there’s some magic to it that we haven’t really explained on a theoretical basis yet.

> **译**：每一次，无一例外，我们都设法找到了一条出路，或者说扩展本身就是出路。有时是前者，有时是后者。所以我现在到了这个阶段，我仍然认为这一切都相当不确定。除了归纳推理之外，我们没有任何东西可以告诉我们接下来的两年会像过去的 10 年一样。但我看这部电影的次数够多了，我看到这个故事发生得够多次了，以至于我真的相信扩展可能会继续下去，并且其中蕴含着某种我们尚未在理论基础上真正解释清楚的魔力。

**Lex Fridman** [00:07:10](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=430s)：And of course the scaling here is bigger networks, bigger data, bigger compute?

> **译**：Lex Fridman：当然，这里的扩展是指更大的网络、更多的数据、更大的算力？

**Dario Amodei** [00:07:16](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=436s)：Yes.

> **译**：Dario Amodei：是的。

**Lex Fridman** [00:07:17](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=437s)：All of those?

> **译**：Lex Fridman：所有这些？

**Dario Amodei** [00:07:17](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=437s)：In particular, linear scaling up of bigger networks, bigger training times and more and more data. So all of these things, almost like a chemical reaction, you have three ingredients in the chemical reaction and you need to linearly scale up the three ingredients. If you scale up one, not the others, you run out of the other reagents and the reaction stops. But if you scale up everything in series, then the reaction can proceed.

> **译**：Dario Amodei：特别是，对更大网络、更长训练时间和越来越多数据的线性扩展。所以所有这些东西，几乎就像一场化学反应，化学反应中有三种成分，你需要对这三种成分进行线性扩展。如果你只扩展其中一个而不扩展其他几个，你就会耗尽其他反应物，反应就会停止. 但是如果你成比例地扩展所有东西，那么反应就可以进行下去。

**Lex Fridman** [00:07:45](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=465s)：And of course now that you have this kind of empirical science/art, you can apply it to other more nuanced things like scaling laws applied to interpretability or scaling laws applied to post-training. Or just seeing how does this thing scale. But the big scaling law, I guess the underlying scaling hypothesis has to do with big networks, big data leads to intelligence?

> **译**：Lex Fridman：当然，既然现在你们有了这种经验科学/艺术，就可以把它应用到其他更细致的事情上，比如应用到可解释性的缩放规律（scaling laws），或者应用到后训练的缩放规律。或者只是看看这个东西是如何缩放的。但我觉得大的缩放规律，底层的缩放假设，是不是与大网络、大数据带来智能有关？

**Dario Amodei** [00:08:09](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=489s)：Yeah, we’ve documented scaling laws in lots of domains other than language. So initially the paper we did that first showed it, was in early 2020, where we first showed it for language. There was then some work late in 2020 where we showed the same thing for other modalities like images, video, text to image, image to text, math. They all had the same pattern. And you’re right, now there are other stages like post-training or there are new types of reasoning models. And in all of those cases that we’ve measured, we see similar types of scaling laws.

> **译**：Dario Amodei：是的，我们在语言之外的很多领域都记录过缩放规律。所以最初展示这一点的论文是在2020年初，当时我们首次在语言领域展示了它。后来在2020年底，我们做了一些工作，在其他模态（如图像、视频、文生图、图生文、数学）上也展示了同样的事情。它们都遵循相同的模式。你说得对，现在还有其他阶段，比如后训练，或者新型的推理模型。在我们测量过所有这些情况下，我们都看到了类似的缩放规律。

**Lex Fridman** [00:08:48](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=528s)：A bit of a philosophical question, but what’s your intuition about why bigger is better in terms of network size and data size? Why does it lead to more intelligent models?

> **译**：Lex Fridman：这是一个有点哲学的问题，但就网络规模和数据规模而言，为什么“更大更好”，你们的直觉是什么？为什么它能带来更智能的模型？

**Dario Amodei** [00:09:00](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=540s)：So in my previous career as a biophysicist… So I did a physics undergrad and then biophysics in grad school. So I think back to what I know as a physicist, which is actually much less than what some of my colleagues at Anthropic have in terms of expertise in physics. There’s this concept called the one over F noise and one over X distributions, where often, just like if you add up a bunch of natural processes, you get a Gaussian, if you add up a bunch of differently-distributed natural processes… If you take a probe and hook it up to a resistor, the distribution of the thermal noise in the resistor goes as one over the frequency. It’s some kind of natural convergent distribution.

> **译**：Dario Amodei：所以在我作为生物物理学家的职业生涯中……我本科读的是物理学，研究生读的是生物物理学。所以我会回想起我作为物理学家所了解的知识——尽管这实际上比我在Anthropic的一些同事在物理学方面的专业知识要少得多。有一个概念叫“一分之音频噪声”（1/F noise）和“一分之X分布”（1/X distributions），通常情况下，就像如果你把一堆自然过程加起来，你会得到一个高斯分布一样，如果你把一堆分布不同的自然过程加起来……如果你拿一个探头连接到电阻上，电阻中热噪声的分布就会随频率的倒数（1/f）变化。这是一种某种意义上的自然收敛分布。

[00:09:50](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=590s) And I think what it amounts to, is that if you look at a lot of things that are produced by some natural process that has a lot of different scales, not a Gaussian, which is kind of narrowly distributed, but if I look at large and small fluctuations that lead to electrical noise, they have this decaying one over X distribution. And so now I think of patterns in the physical world or in language. If I think about the patterns in language, there are some really simple patterns, some words are much more common than others, like the. Then there’s basic noun-verb structure. Then there’s the fact that nouns and verbs have to agree, they have to coordinate. And there’s the higher-level sentence structure. Then there’s the thematic structure of paragraphs. And so the fact that there’s this regressing structure, you can imagine that as you make the networks larger, first they capture the really simple correlations, the really simple patterns, and there’s this long tail of other patterns.

> **译**：Dario Amodei（续）：我认为归根结底，如果你观察许多由某种具有许多不同尺度的自然过程产生的事物——不是那种分布相对狭窄的高斯分布，而是如果我观察导致电噪声的大大小小的涨落，它们具有这种衰减的 1/X 分布。因此，现在我想到了物理世界或语言中的模式。如果我思考语言中的模式，有一些非常简单的模式，有些词比其他词常见得多，比如“the”。然后是基本的名词-动词结构。接着是名词和动词必须一致、必须协调的事实。然后是更高层级的句子结构。再然后是段落的主题结构。因此，由于存在这种递进的结构，你可以想象，随着你把网络做大，它们首先捕捉到的是非常简单的相关性、非常简单的模式，而其他模式则存在于长尾之中。

[00:10:49](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=649s) And if that long tail of other patterns is really smooth like it is with the one over F noise in physical processes like resistors, then you can imagine as you make the network larger, it’s kind of capturing more and more of that distribution. And so that smoothness gets reflected in how well the models are at predicting and how well they perform.

> **译**：Dario Amodei：如果其他模式的长尾非常平滑，就像物理过程（如电阻）中的 1/F 噪声那样，那么你可以想象，随着你把网络做大，它会越来越多地捕获该分布。因此，这种平滑度会反映在模型预测的好坏及其表现上。

[00:11:10](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=670s) Language is an evolved process. We’ve developed language, we have common words and less common words. We have common expressions and less common expressions. We have ideas, cliches, that are expressed frequently, and we have novel ideas. And that process has developed, has evolved with humans over millions of years. And so the guess, and this is pure speculation, would be that there’s some kind of long tail distribution of the distribution of these ideas.

> **译**：Dario Amodei：语言是一个演化的过程。我们发展了语言，我们有常见的词和不常见的词，我们有常见的表达和不常见的表达。我们有经常表达的思想、陈词滥调，也有新颖的思想。这个过程随着人类历经数百万年不断发展、演化。因此，我们的猜测（这纯粹是推测）是，这些思想的分布可能存在某种长尾分布。

**Lex Fridman** [00:11:41](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=701s)：So there’s the long tail, but also there’s the height of the hierarchy of concepts that you’re building up. So the bigger the network, presumably you have a higher capacity to-

> **译**：Lex Fridman：所以既有长尾，也有你所建立的概念层级的崇高高度。因此，网络越大，推测起来你就拥有越高的能力去——

**Dario Amodei** [00:11:50](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=710s)：Exactly. If you have a small network, you only get the common stuff. If I take a tiny neural network, it’s very good at understanding that a sentence has to have verb, adjective, noun, but it’s terrible at deciding what those verb adjective and noun should be and whether they should make sense. If I make it just a little bigger, it gets good at that, then suddenly it’s good at the sentences, but it’s not good at the paragraphs. And so these rarer and more complex patterns get picked up as I add more capacity to the network.

> **译**：Dario Amodei：完全正确。如果你有一个小的网络，你只能得到那些常见的东西。如果我拿一个微小的神经网络，它非常擅长理解一个句子必须有动词、形容词、名词，但它对于决定这些动词、形容词和名词应该是什么，以及它们是否应该有意义，却是一塌糊涂。如果我把它做得稍微大一点，它就擅长这个了，然后突然间它擅长句子了，但它又不擅长段落。因此，随着我为网络增加更多的容量，这些更罕见、更复杂的模式就会被捕捉到。

## Limits of LLM scaling

**Lex Fridman** [00:12:20](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=740s)：Well, the natural question then is what’s the ceiling of this?

> **译**：Lex Fridman：那么一个自然的问题就是，这东西的天花板在哪里？

**Dario Amodei** [00:12:24](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=744s)：Yeah.

> **译**：Dario Amodei：是的。

**Lex Fridman** [00:12:24](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=744s)：How complicated and complex is the real world? How much is the stuff is there to learn?

> **译**：Lex Fridman：现实世界有多么繁复和复杂？有多少东西是等着去学习的？

**Dario Amodei** [00:12:30](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=750s)：I don’t think any of us knows the answer to that question. My strong instinct would be that there’s no ceiling below the level of humans. We humans are able to understand these various patterns. And so that makes me think that if we continue to scale up these models to kind of develop new methods for training them and scaling them up, that will at least get to the level that we’ve gotten to with humans. There’s then a question of how much more is it possible to understand than humans do? How much is it possible to be smarter and more perceptive than humans? I would guess the answer has got to be domain-dependent.

> **译**：Dario Amodei：我想我们谁也不知道这个问题的答案。我强烈的直觉是，在人类水平之下并没有天花板。我们人类能够理解这些各种各样的模式。这让我觉得，如果我们继续扩大这些模型的规模，去开发训练它们和扩大它们规模的新方法，至少能够达到我们人类已经达到的水平。然后还有一个问题是：比人类理解得更多的可能性有多大？比人类更聪明、更有洞察力的可能性有多大？我猜这个答案肯定取决于不同的领域。

[00:13:09](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=789s) If I look at an area like biology, and I wrote this essay, Machines of Loving Grace, it seems to me that humans are struggling to understand the complexity of biology. If you go to Stanford or to Harvard or to Berkeley, you have whole departments of folks trying to study the immune system or metabolic pathways, and each person understands only a tiny bit, a part of it, specializes. And they’re struggling to combine their knowledge with that of other humans. And so I have an instinct that there’s a lot of room at the top for AIs to get smarter.

> **译**：Dario Amodei：如果我看看生物学这样的领域——我在那篇题为《爱的机器》（Machines of Loving Grace）的文章中写过——在我看来，人类正在挣扎着去理解生物学的复杂性。如果你去斯坦福、哈佛或伯克利，你会发现有整个部门的人在试图研究免疫系统或代谢途径，每个人都只能理解其中极小的一部分、某一个部分，并且进行着专业化分工。他们正艰难地将自己的知识与其他人类的知识结合起来。因此我有一种直觉，AI 变得更聪明还有很大的上升空间。

[00:13:46](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=826s) If I think of something like materials in the physical world, or addressing conflicts between humans or something like that, I mean it may be there’s only some of these problems are not intractable, but much harder. And it may be that there’s only so well you can do at some of these things. Just like with speech recognition, there’s only so clear I can hear your speech. So I think in some areas there may be ceilings that are very close to what humans have done. In other areas, those ceilings may be very far away. I think we’ll only find out when we build these systems. It’s very hard to know in advance. We can speculate, but we can’t be sure.

> **译**：Dario Amodei：如果我想象物理世界中的材料，或者解决人类之间的冲突之类的事情，我的意思是，这些问题中有些可能并不是无法解决的，但要困难得多。而且在其中某些事情上，你可能只能做到某种程度的好。就像语音识别一样，我听到你的语音也就只能听得那么清晰。所以我认为在某些领域，天花板可能非常接近人类已经做到的水平。而在其他领域，这些天花板可能会非常遥远。我想只有当我们构建出这些系统时才会知道。事先很难确切知道。我们可以推测，但无法百分之百确定。

**Lex Fridman** [00:14:26](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=866s)：And in some domains, the ceiling might have to do with human bureaucracies and things like this, as you write about.

> **译**：Lex Fridman：正如你所写的那样，在某些领域，天花板可能与人类的官僚体制及诸如此类的事情有关。

**Dario Amodei** [00:14:31](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=871s)：Yes.

> **译**：Dario Amodei：是的。

**Lex Fridman** [00:14:31](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=871s)：So humans fundamentally has to be part of the loop. That’s the cause of the ceiling, not maybe the limits of the intelligence.

> **译**：Lex Fridman：所以人类从根本上必须参与到闭环中。这是天花板的成因，也许而不是智能本身的极限。

**Dario Amodei** [00:14:38](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=878s)：Yeah, I think in many cases, in theory, technology could change very fast. For example, all the things that we might invent with respect to biology, but remember, there’s a clinical trial system that we have to go through to actually administer these things to humans. I think that’s a mixture of things that are unnecessary in bureaucratic and things that kind of protect the integrity of society. And the whole challenge is that it’s hard to tell what’s going on. It’s hard to tell which is which.

> **译**：Dario Amodei：是的，我认为在许多情况下，从理论上讲，技术可以发展得非常快。例如，我们在生物学方面可能发明的所有东西，但请记住，我们必须通过临床试验系统才能真正将这些东西施用于人类。我认为这既有不必要的官僚主义成分，也有保护社会完整性的成分。而全部的挑战就在于，很难分清究竟是怎么回事，很难分辨哪个是哪个。

[00:15:11](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=911s) I think in terms of drug development, my view is that we’re too slow and we’re too conservative. But certainly if you get these things wrong, it’s possible to risk people’s lives by being too reckless. And so at least some of these human institutions are in fact protecting people. So it’s all about finding the balance. I strongly suspect that balance is kind of more on the side of wishing to make things happen faster, but there is a balance.

> **译**：我认为在药物研发方面，我们的观点是步伐太慢、过于保守。但当然，如果你在这方面做错了，过于冒进确实会危及人的生命。因此，至少其中某些人类制度实际上是在保护人们。所以关键在于寻找平衡。我强烈怀疑这种平衡更倾向于希望事情发生得更快一些，但确实存在一个平衡点。

**Lex Fridman** [00:15:39](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=939s)：If we do hit a limit, if we do hit a slowdown in the scaling laws, what do you think would be the reason? Is it compute-limited, data-limited? Is it something else? Idea limited?

> **译**：Lex Fridman：如果我们真的遇到了瓶颈，如果在扩展定律（scaling laws）上遇到了放缓，你认为原因会是什么？是因为算力受限、数据受限，还是其他原因？是创意受限吗？

**Dario Amodei** [00:15:51](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=951s)：So a few things, now we’re talking about hitting the limit before we get to the level of humans and the skill of humans. So I think one that’s popular today, and I think could be a limit that we run into, like most of the limits, I would bet against it, but it’s definitely possible, is we simply run out of data. There’s only so much data on the internet, and there’s issues with the quality of the data. You can get hundreds of trillions of words on the internet, but a lot of it is repetitive or it’s search engine optimization drivel, or maybe in the future it’ll even be text generated by AIs itself. And so I think there are limits to what can be produced in this way.

> **译**：Dario Amodei：所以有几个方面，现在我们讨论的是在达到人类水平和人类技能之前遇到瓶颈。因此，我认为目前很流行、而且我也认为可能成为我们遇到的瓶颈之一——就像大多数瓶颈一样，我倾向于认为它不会发生，但确实有可能——那就是我们简单地用完了数据。互联网上的数据是有限的，而且数据质量也存在问题。你可以在互联网上获得数以百万亿计的词汇，但其中很多都是重复的、搜索引擎优化（SEO）的废话，或者未来甚至可能是人工智能自己生成的文本。因此，我认为以这种方式产生的内容是有限度的。

[00:16:34](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=994s) That said, we, and I would guess other companies, are working on ways to make data synthetic, where you can use the model to generate more data of the type that you have already, or even generate data from scratch. If you think about what was done with DeepMind’s AlphaGo Zero, they managed to get a bot all the way from no ability to play Go whatsoever to above human level, just by playing against itself. There was no example data from humans required in the AlphaGo Zero version of it.

> **译**：话虽如此，我们以及我猜其他公司，正在研究使数据合成化的方法，即你可以利用模型来生成更多与你现有类型相同的数据，甚至从头开始生成数据。如果你回想一下 DeepMind 的 AlphaGo Zero 所做的事情，他们成功地让一个机器人完全从零围棋基础发展到超越人类水平，仅仅通过它与自己的对弈。在 AlphaGo Zero 版本中，不需要人类提供的示例数据。

[00:17:07](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=1027s) The other direction of course, is these reasoning models that do chain of thought and stop to think and reflect on their own thinking. In a way that’s another kind of synthetic data coupled with reinforcement learning. So my guess is with one of those methods, we’ll get around the data limitation or there may be other sources of data that are available. We could just observe that, even if there’s no problem with data, as we start to scale models up, they just stopped getting better. It seemed to be a reliable observation that they’ve gotten better, that could just stop at some point for a reason we don’t understand.

> **译**：另一个方向当然是这些推理模型，它们会进行思维链（chain of thought），停下来思考并反思自己的思考过程。从某种意义上说，这是另一种结合了强化学习的合成数据。所以我的猜测是，通过这些方法之一，我们将绕过数据限制，或者可能会有其他可用的数据源。我们可以观察到，即使数据没有问题，随着我们开始扩大模型规模，它们也可能停止变好。事实证明这是一个可靠的观察结果——它们一直在变好——但这可能会在某个我们不理解的原因下突然停止。

[00:17:43](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=1063s) The answer could be that we need to invent some new architecture. There have been problems in the past with say, numerical stability of models where it looked like things were leveling off, but actually when we found the right unblocker, they didn’t end up doing so. So perhaps there’s some new optimization method or some new technique we need to unblock things. I’ve seen no evidence of that so far, but if things were to slow down, that perhaps could be one reason.

> **译**：答案可能我们需要发明某种新的架构。过去在模型的数值稳定性等方面曾遇到过问题，当时看起来似乎趋于平原，但实际上当我们找到正确的解锁方法时，它们并没有停止发展。所以也许我们需要某种新的优化方法或新技术来打破僵局。到目前为止我还没有看到这方面的证据，但如果事情真的放缓了，这或许会是一个原因。

**Lex Fridman** [00:18:15](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=1095s)：What about the limits of compute, meaning the expensive nature of building bigger and bigger data centers?

> **译**：Lex Fridman：那么算力的限制呢？也就是说，构建越来越大的数据中心的昂贵性质。

**Dario Amodei** [00:18:23](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=1103s)：So right now, I think most of the frontier model companies, I would guess, are operating in roughly 1 billion scale, plus or minus a factor of three. Those are the models that exist now or are being trained now. I think next year we’re going to go to a few billion, and then 2026, we may go to above 10 billion. And probably by 2027, their ambitions to build hundred billion dollar clusters. And I think all of that actually will happen. There’s a lot of determination to build the compute, to do it within this country, and I would guess that it actually does happen.

> **译**：Dario Amodei：所以现在，我认为大多数前沿模型公司，我猜，都在大约 10 亿美元（scale）的规模运作，上下浮动三倍左右。这些是现在存在或者正在训练的模型。我认为明年我们将进入几十亿美元的规模，然后在 2026 年，我们可能会超越 100 亿美元。可能到 2027 年，他们的雄心是构建千亿美元的集群。我认为所有这些实际上都会发生。大家有很强的决心去建设算力，并在国内完成它，我猜这确实会发生。

[00:19:02](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=1142s) Now, if we get to a hundred billion, that’s still not enough compute, that’s still not enough scale, then either we need even more scale, or we need to develop some way of doing it more efficiently of shifting the curve. I think between all of these, one of the reasons I’m bullish about powerful AI happening so fast, is just that if you extrapolate the next few points on the curve, we’re very quickly getting towards human level ability.

> **译**：现在，如果我们达到一千亿美元，算力依然不够，规模依然不够，那么要么我们需要更大的规模，要么我们需要开发更高效的方法来改变曲线。在所有这些原因中，我对强大的 AI 发展得如此之快感到乐观的原因之一，就是如果你推断曲线上的接下来的几个点，我们会非常迅速地走向人类水平的能力。

[00:19:28](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=1168s) Some of the new models that we developed, some reasoning models that have come from other companies, they’re starting to get to what I would call the PhD or professional level. If you look at their coding ability, the latest model we released, Sonnet 3.5, the new or updated version, it gets something like 50% on SWE-bench. And SWE-bench is an example of a bunch of professional real-world software engineering tasks. At the beginning of the year, I think the state of the art was 3 or 4%. So in 10 months we’ve gone from 3% to 50% on this task. And I think in another year we’ll probably be at 90%. I mean, I don’t know, but might even be less than that.

> **译**：我们开发的一些新模型，以及其他公司推出的一些推理模型，它们开始达到我所说的博士或专业水平。如果你看看它们的编程能力，我们发布的最新模型 Sonnet 3.5（新版或更新版），在 SWE-bench 上获得了大约 50% 的成绩。SWE-bench 是许多现实世界专业软件工程任务的一个例子。今年年初，我认为行业最高水平是 3% 或 4%。所以在 10 个月内，我们在该任务上从 3% 飙升到了 50%。我想再过一年我们可能会达到 90%。我是说，我不知道，甚至可能比那还要快。

[00:20:11](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=1211s) We’ve seen similar things in graduate-level math, physics, and biology from models like OpenAi’s o1. So if we just continue to extrapolate this in terms of skill that we have, I think if we extrapolate the straight curve, within a few years, we will get to these models being above the highest professional level in terms of humans. Now, will that curve continue? You’ve pointed to, and I’ve pointed to a lot of possible reasons why that might not happen. But if the extrapolation curve continues, that is the trajectory we’re on.

> **译**：我们在 OpenAI 的 o1 等模型的研究级数学、物理和生物学中也看到了类似的情况。因此，如果我们继续从我们拥有的技能方面进行外推，我认为如果我们外推这条直线，几年之内，这些模型在人类最高专业水平的维度上将超越人类。现在，这条曲线会继续吗？你指出了，我也指出了许多可能不会发生的理由。但如果外推曲线继续下去，这就是我们所处的轨迹。

## Competition with OpenAI, Google, xAI, Meta

**Lex Fridman** [00:20:46](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=1246s)：So Anthropic has several competitors. It’d be interesting to get your sort of view of it all. OpenAI, Google, XAI, Meta. What does it take to win in the broad sense of win in this space?

> **译**：Lex Fridman：所以 Anthropic 有几个竞争对手。了解你对这一切的看法会很有趣。OpenAI、Google、xAI、Meta。在这个广义的领域中，要想取胜需要具备什么？

**Dario Amodei** [00:20:58](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=1258s)：Yeah, so I want to separate out a couple things, right? Anthropic’s mission is to kind of try to make this all go well. And we have a theory of change called Race to the Top. Race to the Top is about trying to push the other players to do the right thing by setting an example. It’s not about being the good guy, it’s about setting things up so that all of us can be the good guy.

> **译**：Dario Amodei：是的，我想区分几件事，对吧？Anthropic 的使命是努力让这一切进展顺利。我们有一个变革理论叫做“向巅峰赛跑”（Race to the Top）。“向巅峰赛跑”是通过树立榜样，试图推动其他参与者做正确的事情。这不是为了当好人，而是为了创造条件，让所有人都能够成为好人。

[00:21:24](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=1284s) I’ll give a few examples of this. Early in the history of Anthropic, one of our co-founders, Chris Olah, who I believe you’re interviewing soon, he’s the co-founder of the field of mechanistic interpretability, which is an attempt to understand what’s going on inside AI models. So we had him and one of our early teams focus on this area of interpretability, which we think is good for making models safe and transparent.

> **译**：我举几个例子。在 Anthropic 历史的早期，我们的联合创始人之一 Chris Olah——我相信你很快会采访他，他是机械可解释性领域的共同开创者，该领域试图理解 AI 模型内部到底发生了什么。因此，我们让他和我们的早期团队之一专注于这个可解释性领域，我们认为这有利于使模型安全和透明。

[00:21:48](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=1308s) For three or four years that had no commercial application whatsoever. It still doesn’t. Today we’re doing some early betas with it, and probably it will eventually, but this is a very, very long research bed, and one in which we’ve built in public and shared our results publicly. And we did this because we think it’s a way to make models safer. An interesting thing is that as we’ve done this, other companies have started doing it as well. In some cases because they’ve been inspired by it, in some cases because they’re worried that if other companies are doing this, look more responsible, they want to look more responsible too. No one wants to look like the irresponsible actor. And so they adopt this as well. When folks come to Anthropic, interpretability is often a draw, and I tell them, “The other places you didn’t go, tell them why you came here.” And then you see soon that there’s interpretability teams elsewhere as well.

> **译**：在三四年时间里，这完全没有任何商业应用。现在依然没有。今天我们正在用它做一些早期的内测，也许最终会有，但这这是一个非常非常长期的研究领域，在这个领域中我们公开建设并公开分享了我们的成果。我们这样做是因为我们认为这是让模型更安全的一种方法。有趣的是，随着我们这样做，其他公司也开始这样做了。在某些情况下是因为受到启发，在某些情况下是因为担心如果其他公司这样做、看起来更负责任，他们也想显得更负责任。没有人想看起来像个不负责任的行动者。因此他们也采用了这一点。当人们来到 Anthropic 时，可解释性往往是一个吸引力，我告诉他们：“你没有去的其他地方，告诉他们你为什么来这里。”然后你很快就会发现其他地方也有可解释性团队。

[00:22:47](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=1367s) And in a way that takes away our competitive advantage, because it’s like, “Oh, now others are doing it as well.” But it’s good for the broader system, and so we have to invent some new thing that we’re doing that others aren’t doing as well. And the hope is to basically bid up the importance of doing the right thing. And it’s not about us in particular. It’s not about having one particular good guy. Other companies can do this as well. If they join the race to do this, that’s the best news ever. It’s about shaping the incentives to point upward instead of shaping the incentives to point downward.

> **译**：从某种程度上说，这剥夺了我们的竞争优势，因为就像是在说：“哦，现在别人也在做这个了。”但这对整个大生态系统是件好事，所以我们必须发明一些新东西，是我们正在做而别人还没在做的。我们的愿景基本上是把“做正确的事”的重要性给抬高。这并不是针对我们特定某一家公司，也不是为了树立某一个特定好人形象。其他公司也可以这样做。如果他们也加入到这条正确的赛道中来，那将是天大的好消息。这是为了引导激励机制朝上走，而不是引导激励机制朝下沉沦。

**Lex Fridman** [00:23:25](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=1405s)：And we should say this example of the field of mechanistic interpretability is just a rigorous non-hand wavy wave doing AI safety-

> **译**：Lex Fridman：我们应该指出，机械可解释性（mechanistic interpretability）这个领域正是做 AI 安全的一种严谨的、非玄学的方式——

**Dario Amodei** [00:23:34](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=1414s)：Yes.

> **译**：Dario Amodei：是的。

**Lex Fridman** [00:23:34](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=1414s)：… or it’s tending that way.

> **译**：Lex Fridman：……或者它正朝着这个方向发展。

**Dario Amodei** [00:23:36](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=1416s)：Trying to. I mean, I think we’re still early in terms of our ability to see things, but I’ve been surprised at how much we’ve been able to look inside these systems and understand what we see. Unlike with the scaling laws where it feels like there’s some law that’s driving these models to perform better, on the inside, the models aren’t… There’s no reason why they should be designed for us to understand them, right? They’re designed to operate, they’re designed to work. Just like the human brain or human biochemistry. They’re not designed for a human to open up the hatch, look inside and understand them. But we have found, and you can talk in much more detail about this to Chris, that when we open them up, when we do look inside them, we find things that are surprisingly interesting.

> **译**：Dario Amodei：在努力中。我的意思是，我认为我们在洞察这些系统内部的能力上还处于早期阶段，但我们能够深入这些系统内部并理解我们所看到的东西，这让我感到惊讶。与规模定律（scaling laws）给人的感觉——即某种定律正推动模型表现得更好——不同，在模型内部，并没有……没有任何理由要求它们的设计必须让我们人类能够理解，对吧？它们的设计是为了运转，为了工作。就像人类的大脑或人类的生物化学一样。它们并不是为了让人类打开舱门、看进内部去理解而设计的。但我们发现，正如你可以和 Chris 深入探讨的那样，当我们打开它们、真正审视其内部时，我们发现了一些出奇有趣的东西。

**Lex Fridman** [00:24:20](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=1460s)：And as a side effect, you also get to see the beauty of these models. You get to explore the beautiful nature of large neural networks through the MEC and TERP kind of methodology.

> **译**：Lex Fridman：作为一个副产品，你还能领略到这些模型的美感。通过机械可解释性（mec terp）这种方法论，你可以探索大型神经网络的美丽本质。

**Dario Amodei** [00:24:29](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=1469s)：I’m amazed at how clean it’s been. I’m amazed at things like induction heads. I’m amazed at things like that we can use sparse auto-encoders to find these directions within the networks, and that the directions correspond to these very clear concepts.

> **译**：Dario Amodei：我为它的纯粹性感到惊叹。我惊叹于诸如归纳头（induction heads）之类的东西；我惊叹于我们可以使用稀疏自编码器（sparse auto-encoders）来寻找网络内部的这些方向，并且这些方向对应着如此清晰的概念。

[00:24:49](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=1489s) We demonstrated this a bit with the Golden Gate Bridge Claude. So this was an experiment where we found a direction inside one of the neural networks layers that corresponded to the Golden Gate Bridge. And we just turned that way up. And so we released this model as a demo, it was kind of half a joke, for a couple days, but it was illustrative of the method we developed. And you could take the model, you could ask it about anything. It would be like you could say, “How was your day?” And anything you asked, because this feature was activated, it would connect to the Golden Gate Bridge. So it would say, I’m feeling relaxed and expansive, much like the arches of the Golden Gate Bridge, or-

> **译**：我们在“金门大桥克劳德”（Golden Gate Bridge Claude）上稍微展示了这一点。这是一个实验，我们在其中一个神经网络层内部找到一个对应于金门大桥的方向。然后我们把这个方向的值调得非常高。于是我们将这个模型作为演示发布出来，它有点半开玩笑的性质，发布了几天，但这很好地说明了我们开发的方法。你可以拿着这个模型，问它任何问题。就像你可以问它：“你今天过得怎么样？”无论你问什么，因为这个特征被激活了，它都会与金门大桥联系起来。所以它会说，我感到轻松而开阔，就像金门大桥的拱门一样，或者——

**Lex Fridman** [00:25:31](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=1531s)：It would masterfully change topic to the Golden Gate Bridge and integrate it. There was also a sadness to the focus it had on the Golden Gate Bridge. I think people quickly fell in love with it, I think. So people already miss it, because it was taken down, I think after a day.

> **译**：Lex Fridman：它会大师般地将话题转换到金门大桥并完美融入。它对金门大桥的这种专注也带有一种悲伤感。我想人们很快就爱上了它。我想大家现在已经开始想念它了，因为它在上线大约一天后就被下架了。

**Dario Amodei** [00:25:45](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=1545s)：Somehow these interventions on the model, where you kind of adjust its behavior, somehow emotionally made it seem more human than any other version of the model.

> **译**：Dario Amodei：不知为何，这些对模型的干预——你通过某种方式调整它的行为——在某种程度上让它在情感上显得比该模型的任何其他版本都更具人性。

**Lex Fridman** [00:25:56](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=1556s)：It’s a strong personality, strong identity.

> **译**：Lex Fridman：它有着强烈的个性和鲜明的身份。

**Dario Amodei** [00:25:58](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=1558s)：It has a strong personality. It has these kind of obsessive interests. We can all think of someone who’s obsessed with something. So it does make it feel somehow a bit more human.

> **译**：Dario Amodei：它有着强烈的个性。它有着这种近乎痴迷的兴趣。我们都能想到某一个对某事极其痴迷的人。所以这确实在某种程度上让人感觉它更像人了。

## Claude

**Lex Fridman** [00:26:08](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=1568s)：Let’s talk about the present. Let’s talk about Claude. So this year, a lot has happened. In March. Claude 3 Opus, Sonnet, Haiku were released. Then Claude 3.5 Sonnet in July, with an updated version just now released. And then also Claude 3.5 Haiku was released. Okay. Can you explain the difference between Opus, Sonnet and Haiku, and how we should think about the different versions?

> **译**：Lex Fridman：我们来谈谈现在，谈谈 Claude。今年发生了许多事。三月份，Claude 3 Opus、Sonnet、Haiku 发布了。接着是七月份的 Claude 3.5 Sonnet，以及刚刚发布的更新版本。然后 Claude 3.5 Haiku 也发布了。好吧，你能解释一下 Opus、Sonnet 和 Haiku 之间的区别，以及我们应该如何看待这些不同的版本吗？

**Dario Amodei** [00:26:34](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=1594s)：Yeah, so let’s go back to March when we first released these three models. So our thinking was different companies produce large and small models, better and worse models. We felt that there was demand, both for a really powerful model, and that might be a little bit slower that you’d have to pay more for, and also for fast cheap models that are as smart as they can be for how fast and cheap. Whenever you want to do some kind of difficult analysis, like if I want to write code for instance, or I want to brainstorm ideas or I want to do creative writing, I want the really powerful model.

> **译**：Dario Amodei：好的，让我们回到三月份我们首次发布这三个模型的时候。当时我们的想法是：不同的公司会推出大模型和小模型，有更好也有更差的模型。我们觉得市场既有对真正强大模型的需求——这种模型可能稍微慢一点，成本也更高；同时也有对快速、便宜、且在速度和成本限制下尽可能聪明的模型的需求。每当你想要进行某种困难的分析时，比如我想写代码，或者我想头脑风暴构思创意，或者我想进行创意写作，我就会想要那个极其强大的模型。

[00:27:15](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=1635s) But then there’s a lot of practical applications in a business sense where it’s like I’m interacting with a website, I am doing my taxes, or I’m talking to a legal advisor and I want to analyze a contract. Or we have plenty of companies that are just like, I want to do auto-complete on my IDE or something. And for all of those things, you want to act fast and you want to use the model very broadly. So we wanted to serve that whole spectrum of needs. So we ended up with this kind of poetry theme. And so what’s a really short poem? It’s a haiku. Haiku is the small, fast, cheap model that was at the time, was really surprisingly intelligent for how fast and cheap it was.

> **译**：但在商业应用中，有许多实际场景是这样的：我正在和一个网站互动，我在报税，或者我在和一个法律顾问对话、想要分析一份合同。或者有许多公司只是想要在他们的 IDE（集成开发环境）中进行自动补全之类的功能。对于所有这些场景，你都希望行动迅速，并且希望非常广泛地使用这个模型。因此，我们希望迎合这一整谱的需求。最终我们采用了这种诗歌主题命名法。那么，什么是极短的诗？就是俳句（Haiku）。Haiku 就是那个小巧、快速、便宜的模型，在当时，就其速度和成本而言，它的聪明程度简直令人惊叹。

[00:28:03](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=1683s) Sonnet is a medium-sized poem, write a couple paragraphs. And so Sonnet was the middle model. It is smarter but also a little bit slower, a little bit more expensive. And Opus, like a Magnum Opus is a large work, Opus was the largest, smartest model at the time. So that was the original kind of thinking behind it.

> **译**：Sonnet 是一种中等长度的诗，大概写几个段落。因此 Sonnet 就是中间档的模型。它更聪明，但也稍微慢一点、贵一点。而 Opus——就像“巨著”（Magnum Opus）一样——代表宏大的作品，Opus 便是当时最大、最聪明的模型。这就是最初的幕后设计思路。

[00:28:24](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=1704s) And our thinking then was, “Well, each new generation of models should shift that trade- off curve.” So when we released Sonnet 3.5, it has roughly the same cost and speed as the Sonnet 3 model, but it increased its intelligence to the point where it was smarter than the original Opus 3 model. Especially for code, but also just in general. And so now we’ve shown results for Haiku 3.5. And I believe Haiku 3.5, the smallest new model, is about as good as Opus 3, the largest old model. So basically the aim here is to shift the curve and then at some point there’s going to be an Opus 3.5.

> **译**：我们当时的想法是：“嗯，每一代新模型都应该推动那个权衡曲线发生位移。”所以当我们发布 Sonnet 3.5 时，它的成本和速度与 Sonnet 3 大致相当，但它的智能水平提升到了甚至超过最初 Opus 3 模型的程度。特别是在写代码方面，在总体上也同样如此。现在我们展示了 Haiku 3.5 的成果。我相信 Haiku 3.5 这个最小的新模型，其性能已经大致赶上了曾经最大的老模型 Opus 3。所以基本上这里的目标就是推动曲线整体平移，然后在某个时间点，也会推出 Opus 3.5。

[00:29:13](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=1753s) Now every new generation of models has its own thing. They use new data, their personality changes in ways that we try to steer but are not fully able to steer. And so there’s never quite that exact equivalence, where the only thing you’re changing is intelligence. We always try and improve other things and some things change without us knowing or measuring. So it’s very much an inexact science. In many ways, the manner and personality of these models is more an art than it is a science.

> **译**：如今，每一代新模型都有它自己的特点。它们使用新的数据，它们的性格会发生变化——这是我们试图引导但又无法完全掌控的。因此，永远不会存在那种完全精确的等价关系，即你改变的唯一变量只有智能。我们总是试图改进其他方面，同时有些改变发生时我们甚至不知晓也无法衡量。所以这在很大程度上是一门不够精确的科学。在许多方面，这些模型的风范和性格更像是一门艺术，而不是一门科学。

## Opus 3.5

**Lex Fridman** [00:29:44](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=1784s)：So what is the reason for the span of time between say, Claude Opus 3.0 and 3.5? What takes that time, if you can speak to it?

> **译**：Lex Fridman：那么，比如从 Claude Opus 3.0 到 3.5 之间，跨越这段时间的原因是什么？如果你能透露的话，是什么耗费了这么长时间？

**Dario Amodei** [00:29:58](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=1798s)：Yeah, so there’s different processes. There’s pre-training, which is just kind of the normal language model training. And that takes a very long time. That uses, these days, tens of thousands, sometimes many tens of thousands of GPUs or TPUs or training them, or we use different platforms, but accelerator chips, often training for months.

> **译**：Dario Amodei：好的，这里涉及不同的流程。首先是预训练（pre-training），这只是一种常规的语言模型训练。这个过程非常漫长。如今这需要使用数万块，有时甚至是好几万块 GPU 或 TPU 来进行训练，或者我们使用不同的平台，但无论如何都是加速器芯片，通常需要训练数月之久。

[00:30:26](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=1826s) There’s then a kind of post-training phase where we do reinforcement learning from human feedback as well as other kinds of reinforcement learning. That phase is getting larger and larger now, and often that’s less of an exact science. It often takes effort to get it right. Models are then tested with some of our early partners to see how good they are, and they’re then tested, both internally and externally, for their safety, particularly for catastrophic and autonomy risks. So we do internal testing according to our responsible scaling policy, which I could talk more about that in detail.

> **译**：接下来是一种后训练阶段，我们会在其中进行来自人类反馈的强化学习以及其他种类的强化学习。这个阶段现在变得越来越大，而且通常这不太是一门精确的科学。要把这一点做好，通常需要付出努力。然后，模型会与我们的一些早期合作伙伴一起进行测试，以观察它们的性能有多好，接着无论是内部还是外部，都会对它们的安全性进行测试，特别是针对灾难性风险和自主性风险。因此，我们会根据我们的负责任扩展政策进行内部测试，关于这一点我可以详细谈谈。

[00:31:06](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=1866s) And then we have an agreement with the US and the UK AI Safety Institute, as well as other third-party testers in specific domains, to test the models for what are called CBRN risks, chemical, biological, radiological, and nuclear. We don’t think that models pose these risks seriously yet, but every new model we want to evaluate to see if we’re starting to get close to some of these more dangerous capabilities. So those are the phases, and then it just takes some time to get the model working in terms of inference and launching it in the API. So there’s just a lot of steps to actually making a model work. And of course, we’re always trying to make the processes as streamlined as possible.

> **译**：然后，我们与美国和英国人工智能安全研究所，以及特定领域的其他第三方测试人员达成了一项协议，对模型进行所谓的 CBRN（化学、生物、放射性和核）风险测试。我们认为模型目前尚未严重构成这些风险，但我们希望评估每一个新模型，以观察我们是否开始接近其中某些更危险的能力。这些就是各个阶段，随后只需花费一些时间使模型在推理以及在 API 中发布方面正常工作。因此，要真正让一个模型运作起来，有非常多的步骤。当然，我们始终在努力使这些流程尽可能简化。

[00:31:55](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=1915s) We want our safety testing to be rigorous, but we want it to be rigorous and to be automatic, to happen as fast as it can, without compromising on rigor. Same with our pre-training process and our post-training process. So it’s just building anything else. It’s just like building airplanes. You want to make them safe, but you want to make the process streamlined. And I think the creative tension between those is an important thing in making the models work.

> **译**：我们希望我们的安全测试是严谨的，但我们也希望它既严谨又是自动化的，能够尽可能快地进行，而不损害严谨性。我们的预训练过程和后训练过程也是如此。所以这就像建造任何其他东西一样，就像造飞机。你希望它们是安全的，但你希望这个流程得到简化。我认为其中的创造性张力对于让模型运作起来是一件重要的事情。

**Lex Fridman** [00:32:20](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=1940s)：Yeah, rumor on the street, I forget who was saying that, Anthropic has really good tooling. So probably a lot of the challenge here is, on the software engineering side, is to build the tooling to have a efficient, low-friction interaction with the infrastructure.

> **译**：Lex Fridman：是的，坊间有传闻——我忘了是谁说的了——Anthropic 拥有非常棒的工具链。所以这里的许多挑战可能在于软件工程方面，即构建工具链，以便与基础设施进行高效、低摩擦的交互。

**Dario Amodei** [00:32:36](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=1956s)：You would be surprised how much of the challenges of building these models comes down to software engineering, performance engineering. From the outside, you might think, “Oh man, we had this Eureka breakthrough.” You know, this movie with the science. “We discovered it, we figured it out.” But I think all things, even incredible discoveries, they almost always come down to the details. And often super, super boring details. I can’t speak to whether we have better tooling than other companies. I mean, haven’t been at those other companies, at least not recently, but it’s certainly something we give a lot of attention to.

> **译**：Dario Amodei：你会惊讶于构建这些模型的许多挑战归根结底都是软件工程、性能工程。从外部看，你可能会想：“哦天哪，我们有了这个尤里卡式的突破。”你知道的，就是电影里那种带有科学色彩的场景。“我们发现了它，我们搞懂了。”但我认为所有事物，甚至是不可思议的发现，几乎总是归结于细节。而且通常是超级、超级无聊的细节。我无法断言我们是否拥有比其他公司更好的工具链——我的意思是，我没有在那些公司待过，至少最近没有——但这绝对是我们给予高度关注的方面。

**Lex Fridman** [00:33:18](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=1998s)：I don’t know if you can say, but from Claude 3 to Claude 3.5, is there any extra pre-training going on, or is it mostly focused on the post-training? There’s been leaps in performance.

> **译**：Lex Fridman：我不知道你能不能透露，从 Claude 3 到 Claude 3.5，有没有进行任何额外的预训练，还是说主要专注于后训练？性能实现了飞跃。

**Dario Amodei** [00:33:29](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2009s)：Yeah, I think at any given stage, we’re focused on improving everything at once. Just naturally. Like, there are different teams. Each team makes progress in a particular area, in making their particular segment of the relay race better. And it’s just natural that when we make a new model, we put all of these things in at once.

> **译**：Dario Amodei：是的，我认为在任何给定阶段，我们都专注于同时改进所有事情。这是很自然的过程。比如，有不同的团队。每个团队都在特定领域取得进展，让他们的接力赛区段变得更好。自然而然地，当我们制作一个新模型时，我们会把所有这些东西同时融入其中。

**Lex Fridman** [00:33:50](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2030s)：So the data you have, the preference data you get from RLHF, is there ways to apply it to newer models as it get trained up?

> **译**：Lex Fridman：那么你拥有的数据、从 RLHF 获得偏好数据，随着新模型的训练，有没有办法将其实际应用到新模型中？

**Dario Amodei** [00:34:00](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2040s)：Yeah. Preference data from old models sometimes gets used for new models, although of course it performs somewhat better when it’s trained on the new models. Note that we have this constitutional AI method such that we don’t only use preference data, there’s also a post-training process where we train the model against itself. And there’s new types of post-training the model against itself that are used every day. So it’s not just RLHF, a bunch of other methods as well. Post-training, I think, is becoming more and more sophisticated.

> **译**：Dario Amodei：有的。来自旧模型的偏好数据有时会被用于新模型，当然，当在这些新模型上进行训练时，它的表现会稍微好一些。请注意，我们采用了这种宪法人工智能方法，因此我们不仅使用偏好数据，还有一个后训练过程，在这个过程中我们让模型针对自身进行训练。而且每天都在使用让模型针对自身训练的新型后训练方法。所以这不仅是 RLHF，还有许多其他方法。我认为，后训练正变得越来越复杂。

## Sonnet 3.5

**Lex Fridman** [00:34:30](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2070s)：Well, what explains the big leap in performance for the new Sonnet 3.5, I mean, at least in the programming side? And maybe this is a good place to talk about benchmarks. What does it mean to get better? Just the number went up, but I program, but I also love programming, and I Claude 3.5 through Cursor is what I use to assist me in programming. And there was, at least experientially, anecdotally, it’s gotten smarter at programming. So what does it take to get it smarter?

> **译**：Lex Fridman：嗯，是什么解释了新 Sonnet 3.5 性能的大幅跃升，我是说，至少在编程方面？也许这是一个讨论基准测试的好地方。变得更好意味着什么？只是数字上升了吗？但我写程序，我也热爱编程，我在编程时使用通过 Cursor 的 Claude 3.5 来辅助我。从直观体验和传闻来看，它在编程方面变得更聪明了。那么，要让它变得更聪明，需要做些什么呢？

**Dario Amodei** [00:34:30](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2070s)：We-

> **译**：Dario Amodei：我们——

**Lex Fridman** [00:35:00](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2100s)：So what does it take to get it smarter?

> **译**：Lex Fridman：所以，要让它变得更聪明，需要做些什么呢？

**Dario Amodei** [00:35:03](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2103s)：We observe that as well. By the way, there were a couple very strong engineers here at Anthropic, who all previous code models, both produced by us and produced by all the other companies, hadn’t really been useful to them. They said, “Maybe this is useful to a beginner. It’s not useful to me.” But Sonnet 3.5, the original one for the first time, they said, “Oh, my God, this helped me with something that it would’ve taken me hours to do. This is the first model that’s actually saved me time.”

> **译**：Dario Amodei：我们也有同感。顺便说一句，Anthropic 这里有几位非常强的工程师，他们对之前的所有代码模型——无论是我们自己生产的还是其他所有公司生产的——其实都觉得没多大用处。他们曾说：“也许这对初学者有用。对我可没用。”但 Sonnet 3.5 最初发布的版本，破天荒地让他们说：“哦，天哪，这帮我完成了一件原本需要我花好几个小时才能做完的事。这是第一个真正为我节省了时间的模型。”

[00:35:31](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2131s) So again, the water line is rising. And then I think the new Sonnet has been even better. In terms of what it takes, I’ll just say it’s been across the board. It’s in the pre-training, it’s in the post-training, it’s in various evaluations that we do. We’ve observed this as well. And if we go into the details of the benchmark, so SWE-bench is basically… Since you’re a programmer, you’ll be familiar with pull requests, and just pull requests, they’re like a sort of atomic unit of work. You could say I’m implementing one thing.

> **译**：所以再次说明，水涨船高。然后我认为新的 Sonnet 甚至更好了。至于需要什么，我只想说这是全方位的。它体现在预训练中，体现在后训练中，也体现在我们所做的各种评估中。我们也观察到了这一点。如果我们深入到基准测试的细节中——SWE-bench 基本上是……既然你是一名程序员，你就会熟悉拉取请求（pull request），拉取请求就像是一种原子工作单元。你可以说我正在实现某一件事情。

[00:36:12](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2172s) So SWE-bench actually gives you a real world situation where the code base is in a current state and I’m trying to implement something that’s described in language. We have internal benchmarks where we measure the same thing and you say, “Just give the model free rein to do anything, run anything, edit anything. How well is it able to complete these tasks?” And it’s that benchmark that’s gone from “it can do it 3% of the time” to “it can do it about 50% of the time.”

> **译**：因此，SWE-bench 实际上为你提供了一个现实世界的场景，其中代码库处于当前状态，而我正试图实现用语言描述的东西。我们有内部基准测试来衡量同样的事情，你会说：“只需给模型完全的自由去执行任何操作、运行任何东西、编辑任何东西。它完成这些任务的能力如何？”正是这个基准测试，从“它有 3% 的概率能完成”上升到了“它有大约 50% 的概率能完成”。

[00:36:43](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2203s) So I actually do believe that you can gain benchmarks, but I think if we get to 100% on that benchmark in a way that isn’t over-trained or game for that particular benchmark, probably represents a real and serious increase in programming ability. And I would suspect that if we can get to 90, 95% that it will represent ability to autonomously do a significant fraction of software engineering tasks.

> **译**：所以我确实相信，你可能会在基准测试上刷分，但我认为如果我们能以一种没有经过过度训练或针对该特定基准测试进行投机取巧的方式，在该基准测试上达到 100%，那可能代表了编程能力的真实且严肃的提升。而且我猜想，如果我们能达到 90%、95%，那将代表着它能够自主完成相当大比例的软件工程任务的能力。

**Lex Fridman** [00:37:13](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2233s)：Well, ridiculous timeline question. When is Claude Opus 3.5 coming up?

> **译**：Lex Fridman：好吧，一个荒谬的时间线问题。Claude Opus 3.5 什么时候推出？

**Dario Amodei** [00:37:19](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2239s)：Not giving you an exact date, but as far as we know, the plan is still to have a Claude 3.5 Opus.

> **译**：Dario Amodei：我不会给你一个确切的日期，但据我们所知，计划仍然是推出 Claude 3.5 Opus。

**Lex Fridman** [00:37:28](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2248s)：Are we going to get it before GTA 6 or no?

> **译**：Lex Fridman：我们会在《GTA 6》发布之前拿到它，还是不会？

**Dario Amodei** [00:37:30](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2250s)：Like Duke Nukem Forever?

> **译**：Dario Amodei：就像《永远的毁灭公爵》（Duke Nukem Forever）那样？

**Lex Fridman** [00:37:30](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2250s)：Duke Nukem. Right.

> **译**：Lex Fridman：毁灭公爵。没错。

**Dario Amodei** [00:37:32](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2252s)：What was that game? There was some game that was delayed 15 years.

> **译**：Dario Amodei：那是什么游戏？有些游戏推迟了 15 年。

**Lex Fridman** [00:37:32](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2252s)：That’s right.

> **译**：Lex Fridman：没准是这样。

**Dario Amodei** [00:37:34](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2254s)：Was that Duke Nukem Forever?

> **译**：Dario Amodei：那是《永远的毁灭公爵》吗？

**Lex Fridman** [00:37:36](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2256s)：Yeah. And I think GTA is now just releasing trailers.

> **译**：Lex Fridman：对。而且我觉得 GTA 现在才刚刚发布预告片。

**Dario Amodei** [00:37:39](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2259s)：It’s only been three months since we released the first Sonnet.

> **译**：Dario Amodei：我们发布第一个 Sonnet 过去才三个月。

**Lex Fridman** [00:37:42](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2262s)：Yeah, it’s the incredible pace of release.

> **译**：Lex Fridman：是的，发布的速度真是惊人。

**Dario Amodei** [00:37:45](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2265s)：It just tells you about the pace, the expectations for when things are going to come out.

> **译**：Dario Amodei：这恰恰说明了发布的速度，以及人们对新事物何时推出的期望。

## Claude 4.0

**Lex Fridman** [00:37:49](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2269s)：So what about 4.0? So how do you think, as these models get bigger and bigger, about versioning and also just versioning in general, why Sonnet 3.5 updated with the date? Why not Sonnet 3.6, which a lot of people are calling it?

> **译**：Lex Fridman：那么 4.0 呢？随着这些模型变得越来越大，你是如何看待版本控制的，以及总体上的版本控制？为什么 Sonnet 3.5 用日期进行了更新？为什么不叫 Sonnet 3.6，很多人都在这么叫它？

**Dario Amodei** [00:38:06](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2286s)：Naming is actually an interesting challenge here, right? Because I think a year ago, most of the model was pre-training. And so you could start from the beginning and just say, “Okay, we’re going to have models of different sizes. We’re going to train them all together and we’ll have a family of naming schemes and then we’ll put some new magic into them and then we’ll have the next generation.”

> **译**：Dario Amodei：命名其实在这里是一个有趣的挑战，对吧？因为我认为一年前，模型的大部分工作都在预训练阶段。所以你可以从头开始说：“好吧，我们要制作不同大小的模型。我们要把它们一起训练，建立一个命名方案家族，然后往里面注入一些新的魔术，接着我们就会迎来下一代。”

[00:38:26](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2306s) The trouble starts already when some of them take a lot longer than others to train. That already messes up your time a little bit. But as you make big improvement in pre-training, then you suddenly notice, “Oh, I can make better pre-train model.” And that doesn’t take very long to do, but clearly it has the same size and shape of previous models. So I think those two together as well as the timing issues. Any kind of scheme you come up with, the reality tends to frustrate that scheme, right? It tends to break out of the scheme.

> **译**：麻烦从其中一些模型需要花更长的时间训练就已经开始了。这多少会打乱你的时间表。但是当你对预训练做出重大改进时，你会突然发现：“哦，我可以做出更好的预训练模型。”这不需要花很长时间，但显然它具有与以前模型相同的大小和形状。所以我认为这两者结合在一起，再加上时间上的问题，无论你提出什么样的方案，现实往往都会让这个方案受挫，对吧？它往往会打破原有的命名方案。

[00:39:04](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2344s) It’s not like software where you can say, “Oh, this is 3.7, this is 3.8.” No, you have models with different trade-offs. You can change some things in your models, you can change other things. Some are faster and slower at inference. Some have to be more expensive, some have to be less expensive. And so I think all the companies have struggled with this. I think we were in a good position in terms of naming when we had Haiku, Sonnet and Opus.

> **译**：这不像软件那样，你可以说：“哦，这是 3.7 版本，这是 3.8 版本。”不，你的模型有不同的权衡。你可以改变模型中的某些东西，也可以改变其他东西。有些在推理时更快，有些则更慢。有些成本必须更高，有些成本必须更低。因此，我认为所有公司都在这方面挣扎过。我想当我们拥有 Haiku、Sonnet 和 Opus 时，我们在命名方面处于一个不错的位置。

**Lex Fridman** [00:39:31](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2371s)：It was great, great start.

> **译**：Lex Fridman：这是一个很好的、非常好的开端。

**Dario Amodei** [00:39:32](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2372s)：We’re trying to maintain it, but it’s not perfect, so we’ll try and get back to the simplicity. But just the nature of the field, I feel like no one’s figured out naming. It’s somehow a different paradigm from normal software and so none of the companies have been perfect at it. It’s something we struggle with surprisingly much relative to how trivial it is for the grand science of training the models.

> **译**：Dario Amodei：我们一直在试图保持这种命名，但它并不完美，所以我们会努力恢复简洁性。但由于该领域的本质，我觉得没有人真正搞懂了命名。这在某种程度上与常规软件不同，因此没有一家公司在这方面做到完美。相比于训练模型这一宏大科学而言，这件微不足道的事却让我们感到十分棘手。

**Lex Fridman** [00:40:03](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2403s)：So from the user side, the user experience of the updated Sonnet 3.5 is just different than the previous June 2024 Sonnet 3.5. It would be nice to come up with some kind of labeling that embodies that. Because people talk about Sonnet 3.5, but now there’s a different one. And so how do you refer to the previous one and the new one when there’s a distinct improvement? It just makes conversation about it just challenging.

> **译**：Lex Fridman：所以从用户的角度来看，更新后的 Sonnet 3.5 的用户体验与之前 2024 年 6 月的 Sonnet 3.5 就是不同。如果能想出某种能够体现这一点的标签就好了。因为人们总是在谈论 Sonnet 3.5，但现在出现了一个不同的版本。所以当存在明显的改进时，你该如何指代以前的版本和新版本呢？这使得关于它的交流变得颇具挑战性。

**Dario Amodei** [00:40:34](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2434s)：Yeah, yeah. I definitely think this question of there are lots of properties of the models that are not reflected in the benchmarks. I think that’s definitely the case and everyone agrees. And not all of them are capabilities. Models can be polite or brusque, they can be very reactive or they can ask you questions. They can have what feels like a warm personality or a cold personality. They can be boring or they can be very distinctive like Golden Gate Claude was.

> **译**：Dario Amodei：对，对。我绝对认为，模型有许多属性并未在基准测试中反映出来。我认为情况确实如此，大家都对此表示赞同。而且并非所有属性都是能力层面的。模型可以表现得礼貌或生硬，它们可以非常积极主动，也可以向你提问。它们可以拥有看似热情或冷漠的个性。它们可以很无聊，也可以像 Golden Gate Claude 那样极具个性。

[00:41:10](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2470s) And we have a whole team focused on, I think we call it Claude character. Amanda leads that team and we’ll talk to you about that, but it’s still a very inexact science and often we find that models have properties that we’re not aware of. The fact of the matter is that you can talk to a model 10,000 times and there are some behaviors you might not see just like with a human, right?

> **译**：我们有一个专门的团队专注于——我想我们称之为 Claude 字符（Claude character）。Amanda 领导这个团队，我们稍后会和你谈谈这个，但它仍然是一门很不精确的科学，我们经常发现模型具有我们所不知道的属性。事实是，你可以和模型对话一万次，但有些行为你可能还是看不到，就像人类一样，对吧？

[00:41:36](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2496s) I can know someone for a few months and not know that they have a certain skill or not know that there’s a certain side to them. And so I think we just have to get used to this idea. And we’re always looking for better ways of testing our models to demonstrate these capabilities and also to decide which are the personality properties we want models to have and which we don’t want to have. That itself, the normative question, is also super interesting.

> **译**：我可以认识某人几个月，却不知道他有某种技能，或者不知道他身上还有某个侧面。因此，我认为我们只需要习惯这种想法。我们一直在寻找更好的方法来测试我们的模型，以展示这些能力，同时也决定哪些是我们希望模型具备的个性属性，哪些是我们不希望具备的。这个问题本身，即规范性问题，也非常有趣。

## Criticism of Claude

**Lex Fridman** [00:42:02](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2522s)：I got to ask you a question from Reddit.

> **译**：Lex Fridman：我得问你一个来自 Reddit 的问题。

**Dario Amodei** [00:42:04](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2524s)：From Reddit? Oh, boy.

> **译**：Dario Amodei：来自 Reddit？哦，天哪。

**Lex Fridman** [00:42:07](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2527s)：There’s just this fascinating, to me at least, it’s a psychological social phenomenon where people report that Claude has gotten dumber for them over time. And so the question is, does the user complaint about the dumbing down of Claude 3.5 Sonnet hold any water? So are these anecdotal reports a kind of social phenomena or is there any cases where Claude would get dumber?

> **译**：Lex Fridman：这其中有一个对我和其他人来说都非常迷人的现象——这是一个心理社会学现象，人们报告说 Claude 随着时间推移对他们而言变得更笨了。所以问题是，用户对 Claude 3.5 Sonnet 变笨的抱怨有根据吗？这些轶事报告是一种社会现象，还是说确实存在 Claude 变笨的情况？

**Dario Amodei** [00:42:33](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2553s)：So this actually doesn’t apply. This isn’t just about Claude. I believe I’ve seen these complaints for every foundation model produced by a major company. People said this about GPT-4, they said it about GPT-4 Turbo. So a couple things. One, the actual weights of the model, the actual brain of the model, that does not change unless we introduce a new model. There are just a number of reasons why it would not make sense practically to be randomly substituting in new versions of the model.

> **译**：Dario Amodei：所以这实际上并不只适用于 Claude。我相信我看到过各大公司生产的每个基础模型都有这种抱怨。人们对 GPT-4 这么说，对 GPT-4 Turbo 也这么说。所以有几点原因。第一，模型的实际权重，即模型真正的大脑，是不会改变的，除非我们推出了一个新模型。从实际角度来看，随机替换新版本的模型在逻辑上讲不通，原因有很多。

[00:43:09](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2589s) It’s difficult from an inference perspective and it’s actually hard to control all the consequences of changing the weights of the model. Let’s say you wanted to fine-tune the model, I don’t know, to say “certainly” less, which an old version of Sonnet used to do. You actually end up changing 100 things as well. So we have a whole process for it and we have a whole process for modifying the model. We do a bunch of testing on it. We do a bunch of user testing in early customers.

> **译**：从推理的角度来看这很困难，而且要控制改变模型权重的所有后果其实也很难。比方说，你想要微调模型，我不知道，比如少用“certainly”这个词，旧版本的 Sonnet 过去常常这么用。但你最终其实会把其他 100 件事也一起改变了。所以我们有一整套针对此的流程，也有一整套修改模型的流程。我们在其上做了大量的测试。我们在早期客户中做了大量用户测试。

[00:43:36](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2616s) So we both have never changed the weights of the model without telling anyone. And certainly, in the current setup, it would not make sense to do that. Now, there are a couple things that we do occasionally do. One is sometimes we run A/B tests, but those are typically very close to when a model is being released and for a very small fraction of time.

> **译**：因此，我们既从未在不告诉任何人的情况下改变过模型的权重。而且当然，在当前的设置下，那样做也没有意义。现在，我们偶尔会做几件事。其中之一有时我们会运行 A/B 测试，但这些通常非常接近模型发布的时间，并且只持续极小的一段时间。

[00:44:01](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2641s) So the day before the new Sonnet 3.5, I agree we should have had a better name. It’s clunky to refer to it. There were some comments from people that it’s gotten a lot better and that’s because a fraction we’re exposed to an A/B test for those one or two days. The other is that occasionally the system prompt will change. The system prompt can have some effects, although it’s unlikely to dumb down models, it’s unlikely to make them dumber.

> **译**：所以在新 Sonnet 3.5 发布的前一天，我承认我们本该起一个更好的名字。引用它时显得很笨拙。有人评论说它变好了很多，那是因为有一小部分人在这两天内参与了 A/B 测试。另一点是，系统提示词有时会发生变化。系统提示词会产生一些影响，尽管它不太可能让模型变笨，不太可能使它们的智力下降。

[00:44:32](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2672s) And we’ve seen that while these two things, which I’m listing to be very complete, happened quite infrequently, the complaints for us and for other model companies about the model change, the model isn’t good at this, the model got more censored, the model was dumbed down. Those complaints are constant and so I don’t want to say people are imagining it or anything, but the models are, for the most part, not changing. If I were to offer a theory, I think it actually relates to one of the things I said before, which is that models are very complex and have many aspects to them. And so often, if I ask the model a question, if I’m like, “Do task X” versus, “Can you do task X?” the model might respond in different ways. And so there are all kinds of subtle things that you can change about the way you interact with the model that can give you very different results.

> **译**：我们已经看到，虽然这两件事——为了力求全面我才列举出来——发生得非常不频繁，但关于模型改变的抱怨——无论是对我们还是对其他模型公司——比如模型不擅长这个、模型被审查得更厉害了、模型变笨了，这些抱怨却是源源不断的。所以我并不是想说人们是在凭空想象或者别的什么，但模型绝大多数情况下是没有改变的。如果要我提出一个理论，我认为这实际上与我之前说过的一点有关，那就是模型非常复杂，具有许多不同的方面。所以通常情况下，如果我问模型一个问题，如果我说“执行任务 X”与“你能执行任务 X 吗”，模型可能会以不同的方式回应。因此，你在与模型互动的方式上可以做出各种微妙的改变，从而产生截然不同的结果。

[00:45:33](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2733s) To be clear, this itself is like a failing by us and by the other model providers that the models are just often sensitive to small changes in wording. It’s yet another way in which the science of how these models work is very poorly developed. And so if I go to sleep one night and I was talking to the model in a certain way and I slightly changed the phrasing of how I talk to the model, I could get different results.

> **译**：需要明确的是，这本身就像是我们和其他模型提供商的失职，即模型往往对措辞的小变化非常敏感。这又是科学如何运作这些模型的一个未充分发展的方面。所以如果我某天晚上睡觉前用某种方式和模型交谈，而我稍微改变了我对模型说话的措辞，我就可能得到不同的结果。

[00:45:58](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2758s) So that’s one possible way. The other thing is, man, it’s just hard to quantify this stuff. It’s hard to quantify this stuff. I think people are very excited by new models when they come out and then as time goes on, they become very aware of their limitations. So that may be another effect, but that’s all a very long-winded way of saying for the most part, with some fairly narrow exceptions, the models are not changing.

> **译**：所以这是一种可能的解释。另一件事是，天哪，量化这些东西太难了。量化这些东西太难了。我认为人们在听到新模型刚发布时会非常兴奋，然后随着时间的推移，他们开始对其局限性有了深刻的认识。所以这可能是另一种效应，但总而言之，用冗长的话说就是，在绝大多数情况下，除了少数相当有限的例外，模型并没有改变。

**Lex Fridman** [00:46:22](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2782s)：I think there is a psychological effect. You just start getting used to it, the baseline raises. When people who have first gotten Wi-Fi on airplanes, it’s amazing, magic.

> **译**：莱克斯·弗里德曼：我认为这有一种心理效应。你开始习惯它，基线抬高了。当人们第一次在飞机上用上Wi-Fi时，那感觉太棒了，简直是魔法。

**Dario Amodei** [00:46:32](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2792s)：It’s amazing. Yeah.

> **译**：达里奥·阿莫代：太棒了。是的。

**Lex Fridman** [00:46:32](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2792s)：And then you start-

> **译**：莱克斯·弗里德曼：然后你开始——

**Dario Amodei** [00:46:33](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2793s)：And now I’m like, “I can’t get this thing to work. This is such a piece of crap.”

> **译**：达里奥·阿莫代：而现在我会觉得：“我怎么都连不上这破玩意儿。这垃圾东西太难用了。”

**Lex Fridman** [00:46:36](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2796s)：Exactly. So it’s easy to have the conspiracy theory of, “They’re making Wi-Fi slower and slower.” This is probably something I’ll talk to Amanda much more about, but another Reddit question, “When will Claude stop trying to be my pure tentacle grandmother imposing its moral worldview on me as a paying customer? And also, what is the psychology behind making Claude overly apologetic?” So this reports about the experience, a different angle on the frustration. It has to do with the character [inaudible 00:47:06].

> **译**：莱克斯·弗里德曼：完全正确。所以很容易产生一种阴谋论，觉得“他们把Wi-Fi做得越来越慢了”。这可能是我接下来会和阿曼达深入探讨的话题，不过还有另一个Reddit网友的问题：“Claude什么时候才能停止试图当我的纯触手老奶奶、作为一个付费客户还要把它的道德世界观强加给我？另外，把Claude变得过于爱道歉，这背后的心理机制是什么？”所以这是关于这种体验的反馈，从另一个角度展现了这种挫败感，这与角色设定有关。

**Dario Amodei** [00:47:06](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2826s)：Yeah, so a couple points on this first. One is things that people say on Reddit and Twitter or X or whatever it is, there’s actually a huge distribution shift between the stuff that people complain loudly about on social media and what actually statistically users care about and that drives people to use the models.

> **译**：达里奥·阿莫代：好的，首先针对这一点我有几点看法。第一，人们在Reddit、推特、X或不管什么平台上说的话，实际上在社交媒体上大声抱怨的内容与统计上真正受到用户关注、驱动用户使用模型的内容之间，存在着巨大的分布偏差。

[00:47:27](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2847s) People are frustrated with things like the model not writing out all the code or the model just not being as good at code as it could be, even though it’s the best model in the world on code. I think the majority of things are about that, but certainly a vocal minority raise these concerns, are frustrated by the model refusing things that it shouldn’t refuse or apologizing too much or just having these annoying verbal tics.

> **译**：人们对诸如模型没有写出完整代码，或者模型在写代码方面不够完美（尽管它已经是世界上最强的代码模型）这类事情感到沮丧。我认为大多数问题都与此有关，但确实有一小部分声音很大的人提出了这些担忧，对模型拒绝不该拒绝的请求、过度道歉或者带有一些烦人的口头禅感到沮丧。

[00:47:59](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2879s) The second caveat, and I just want to say this super clearly because I think some people don’t know it, others know it, but forget it. It is very difficult to control across the board how the models behave. You cannot just reach in there and say, “Oh, I want the model to apologize less.” You can do that. You can include training data that says, “Oh, the model should apologize less.” But then in some other situation, they end up being super rude or overconfident in a way that’s misleading people.

> **译**：第二个需要说明的是——我非常明确地讲这一点，因为有些人知道，但另一些人知道后又忘了——要全面控制模型的行为是非常困难的。你不能直接伸手进去说：“哦，我希望模型少道歉一点。”你可以这么做。你可以加入一些训练数据，告诉模型：“哦，模型应该少道歉一点。”但在另一些情况下，它们最终又会变得极其粗鲁，或者以一种误导别人的方式表现得过度自信。

[00:48:30](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2910s) So there are all these trade-offs. For example, another thing is if there was a period during which models, ours and I think others as well, were too verbose, they would repeat themselves, they would say too much. You can cut down on the verbosity by penalizing the models for just talking for too long. What happens when you do that, if you do it in a crude way, is when the models are coding, sometimes they’ll say, “Rest of the code goes here,” right?

> **译**：所以这里面充满了各种权衡。举个例子，还有一件事是，曾经有一段时间，我们的模型（我想其他人的也是）过于啰嗦了，它们会重复自己，说得太多。你可以通过惩罚模型说话时间过长来减少这种啰嗦。当你这么做时，如果你用一种比较粗糙的方法，当模型在写代码时，有时它们就会说：“其余代码在此处省略”，对吧？

[00:48:58](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2938s) Because they’ve learned that that’s the way to economize and that they see it. And then so that leads the model to be so-called lazy in coding where they’re just like, “Ah, you can finish the rest of it.” It’s not because we want to save on compute or because the models are lazy during winter break or any of the other conspiracy theories that have come up. Actually, it’s just very hard to control the behavior of the model, to steer the behavior of the model in all circumstances at once.

> **译**：因为它们已经学会了这是节约成本的方式，而且它们经常看到这种说法。这就会导致模型在写代码时表现得所谓的“懒惰”，它们会直接说：“啊，剩下的你自己写完吧。”这不是因为我们想省算力，也不是因为模型在寒假期间偷懒，或者任何其他流传的阴谋论。实际上，要在所有情况下同时控制模型的行为、引导模型的行为真的非常困难。

[00:49:28](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=2968s) There’s this whack- a-mole aspect where you push on one thing and these other things start to move as well that you may not even notice or measure. And so one of the reasons that I care so much about grand alignment of these AI systems in the future is actually, these systems are actually quite unpredictable. They’re actually quite hard to steer and control. And this version we’re seeing today of you make one thing better, it makes another thing worse, I think that’s like a present day analog of future control problems in AI systems that we can start to study today.

> **译**：这里有一种“打地鼠”的现象，当你压制一个问题时，其他一些你甚至可能没有注意到或测量到的问题也开始浮现。因此，我之所以如此关心未来这些AI系统的宏观对齐，实际上是因为这些系统相当不可预测。它们其实很难被引导和控制。我们今天看到的这种版本——你把一件事做好，却让另一件事变糟——我认为这就是未来AI系统控制问题在当下的缩影，我们可以从今天开始研究它。

[00:50:12](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=3012s) I think that difficulty in steering the behavior and making sure that if we push an AI system in one direction, it doesn’t push it in another direction in some other ways that we didn’t want. I think that’s an early sign of things to come, and if we can do a good job of solving this problem of you ask the model to make and distribute smallpox and it says no, but it’s willing to help you in your graduate level virology class, how do we get both of those things at once? It’s hard.

> **译**：我认为在引导行为以及确保当我们把AI系统推向某个方向时、它不会以我们不希望的某种其他方式偏离方向方面，这种困难正是未来挑战的早期信号。如果我们能很好地解决这个问题：当你要求模型制造并分发天花病毒时它会拒绝，但它愿意在你的研究生级别病毒学课程中给予帮助——我们如何才能同时做到这两点？这很难。

[00:50:48](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=3048s) It’s very easy to go to one side or the other and it’s a multidimensional problem. And so I think these questions of shaping the model’s personality, I think they’re very hard. I think we haven’t done perfectly on them. I think we’ve actually done the best of all the AI companies, but still so far from perfect.

> **译**：要倒向任何一边都非常容易，这是一个多维度的问，所以我觉得这些塑造模型性格的问题非常难。我认为我们在这方面做得还不够完美。我认为实际上我们在所有AI公司中做得最好，但距离完美依然相去甚远。

[00:51:08](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=3068s) And I think if we can get this right, if we can control the false positives and false negatives in this very controlled present day environment, we’ll be much better at doing it for the future when our worry is: will the models be super autonomous? Will they be able to make very dangerous things? Will they be able to autonomously build whole companies and are those companies aligned? So I think of this present task as both vexing but also good practice for the future.

> **译**：而且我认为，如果我们能把这一点做好，如果能在这种高度受控的现实环境中控制好假阳性和假阴性，当未来我们的担忧变成：模型会变得超级自主吗？它们能制造出极度危险的东西吗？它们能自主建立整家公司，并且这些公司是与人类对齐的吗？——到那时，我们在处理这些问题时就会游刃有余得多。因此，我认为眼前的这项任务既令人头疼，也是为未来积累的好经验。

**Lex Fridman** [00:51:40](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=3100s)：What’s the current best way of gathering user feedback? Not anecdotal data, but just large-scale data about pain points or the opposite of pain points, positive things, so on? Is it internal testing? Is it a specific group testing, A/B testing? What works?

> **译**：莱克斯·弗里德曼：目前收集用户反馈的最佳方法是什么？不是零散的轶事数据，而是关于痛点、或者与痛点相反的积极体验的大规模数据，等等？是内部测试吗？是特定群体的测试，还是A/B测试？什么方法最有效？

**Dario Amodei** [00:51:59](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=3119s)：So typically, we’ll have internal model bashings where all of Anthropic… Anthropic is almost 1,000 people. People just try and break the model. They try and interact with it various ways. We have a suite of evals for, “Oh, is the model refusing in ways that it couldn’t?” I think we even had a “certainly” eval because again, at one point, the model had this problem where it had this annoying tick where it would respond to a wide range of questions by saying, “Certainly, I can help you with that. Certainly, I would be happy to do that. Certainly, this is correct.”

> **译**：达里奥·阿莫代：通常情况下，我们会举行内部的模型压力测试，安趣普（Anthropic）所有人都会参与……Anthropic现在快有1000人了。大家就是去试图“打垮”模型，通过各种方式与它交互。我们有一套评估集，用来测试：“哦，模型是不是在不该拒绝的时候拒绝了？”我想我们甚至还有一个“Certainly（当然）”评估集，因为还是那句话，曾几何时，模型有一个问题：它有一个烦人的口头禅，那就是在回答各种各样的问题时，都会说：“Certainly, I can help you with that. Certainly, I would be happy to do that. Certainly, this is correct.”（当然，我可以帮您……当然，我很乐意……当然，这是对的。）

[00:52:34](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=3154s) And so we had a “certainly” eval, which is: how often does the model say certainly? But look, this is just a whack-a-mole. What if it switches from “certainly” to “definitely”? So every time we add a new eval and we’re always evaluating for all the old things, we have hundreds of these evaluations, but we find that there’s no substitute for a human interacting with it.

> **译**：所以我们设立了一个“certainly”评估集，用来检查：模型说“certainly”的频率有多高？但你看，这其实就是打地鼠。万一它从“certainly”换成了“definitely（肯定）”呢？所以，每当我们添加一项新的评估、并且一直在对所有旧项目进行评估时——我们有数百种这样的评估——我们发现，人类与它进行实际交互依然是无可替代的。

[00:52:56](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=3176s) And so it’s very much like the ordinary product development process. We have hundreds of people within Anthropic bash the model. Then we do external A/B tests. Sometimes we’ll run tests with contractors. We pay contractors to interact with the model. So you put all of these things together and it’s still not perfect. You still see behaviors that you don’t quite want to see. You still see the model refusing things that it just doesn’t make sense to refuse.

> **译**：这非常像普通的产品开发流程。我们在Anthropic内部有数百人对模型进行压力测试。然后我们进行外部A/B测试。有时我们会与外包人员合作，付费让他们与模型交互。所以你把所有这些方法结合起来，它仍然不是完美的。你还是会看到一些你并不完全希望看到的行为，你依然会看到模型在完全没有道理拒绝的情况下拒绝请求。

[00:53:25](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=3205s) But I think trying to solve this challenge, trying to stop the model from doing genuinely bad things that everyone agrees it shouldn’t do, everyone agrees that the model shouldn’t talk about, I don’t know, child abuse material. Everyone agrees the model shouldn’t do that, but at the same time, that it doesn’t refuse in these dumb and stupid ways.

> **译**：但我认为，努力去解决这个挑战、阻止模型做出人人都认为不应该做的真正糟糕的事情——所有人都会同意模型不应该谈论，比如说，虐待儿童的内容。所有人都同意模型不应该这样做——但与此同时，它又不会以这种愚蠢的方式进行拒绝。

[00:53:49](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=3229s) I think drawing that line as finely as possible, approaching perfectly, is still a challenge and we’re getting better at it every day, but there’s a lot to be solved. And again, I would point to that as an indicator of a challenge ahead in terms of steering much more powerful models.

> **译**：我认为尽可能精细地划定这条界限、向完美逼近仍然是一个挑战，我们每天都在这方面取得进步，但还有很多问题亟待解决。再强调一次，我认为这可以作为一个指标，预示着我们在控制更强大的模型时将面临的挑战。

**Lex Fridman** [00:54:06](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=3246s)：Do you think Claude 4.0 is ever coming out?

> **译**：莱克斯·弗里德曼：你觉得Claude 4.0会发布吗？

**Dario Amodei** [00:54:11](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=3251s)：I don’t want to commit to any naming scheme because if I say here, “We’re going to have Claude 4 next year,” and then we decide that we should start over because there’s a new type of model, I don’t want to commit to it. I would expect in a normal course of business that Claude 4 would come after Claude 3. 5, but you never know in this wacky field.

> **译**：Dario Amodei：我不想对任何命名方案做出承诺，因为如果我在这里说“我们明年将推出 Claude 4”，然后我们又决定因为出现了新类型的模型而需要从头开始，我可不想被这个承诺套牢。按常理来说，Claude 4 应该在 Claude 3.5 之后发布，但在这样一个疯狂的领域里，你永远说不准。

**Lex Fridman** [00:54:34](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=3274s)：But this idea of scaling is continuing.

> **译**：Lex Fridman：但这种规模化（scaling）的理念仍在继续。

**Dario Amodei** [00:54:38](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=3278s)：Scaling is continuing. There will definitely be more powerful models coming from us than the models that exist today. That is certain. Or if there aren’t, we’ve deeply failed as a company.

> **译**：Dario Amodei：规模化仍在继续。我们未来推出的模型肯定会比现有的模型更强大，这是毫无疑问的。如果做不到这一点，那说明我们作为一家公司彻底失败了。

## AI Safety Levels

**Lex Fridman** [00:54:49](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=3289s)：Okay. Can you explain the responsible scaling policy and the AI safety level standards, ASL levels?

> **译**：Lex Fridman：好的。你能解释一下责任规模化政策（RSP）以及人工智能安全等级标准（ASL 级别）吗？

**Dario Amodei** [00:54:55](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=3295s)：As much as I am excited about the benefits of these models, and we’ll talk about that if we talk about Machines of Loving Grace, I’m worried about the risks and I continue to be worried about the risks. No one should think that Machines of Loving Grace was me saying I’m no longer worried about the risks of these models. I think they’re two sides of the same coin.

> **译**：Dario Amodei：尽管我对这些模型带来的益处感到兴奋——如果我们谈到《慈爱机器》一文时会聊到这一点——但我同样担忧其带来的风险，而且这种担忧一直在持续。任何人都不应认为《慈爱机器》意味着我不再担心这些模型的风险。我认为它们是同一枚硬币的两面。

[00:55:16](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=3316s) The power of the models and their ability to solve all these problems in biology, neuroscience, economic development, governance and peace, large parts of the economy, those come with risks as well, right? With great power comes great responsibility. The two are paired. Things that are powerful can do good things and they can do bad things. I think of those risks as being in several different categories, perhaps the two biggest risks that I think about. And that’s not to say that there aren’t risks today that are important, but when I think of really the things that would happen on the grandest scale, one is what I call catastrophic misuse.

> **译**：Dario Amodei：模型的强大能力及其解决生物学、神经科学、经济发展、治理与和平以及经济大部分领域中各种问题的能力，也伴随着风险，对吧？能力越大，责任越大。这两者是相辅相成的。强大的事物既能做好事，也能做坏事。我认为这些风险可以分为几个不同的类别，其中或许有我考虑的两个最大风险。这并不是说今天不存在其他重要的风险，但当我思考真正会在宏大尺度上发生的事情时，其中之一就是我所说的灾难性滥用。

[00:55:59](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=3359s) These are misuse of the models in domains like cyber, bio, radiological, nuclear, things that could harm or even kill thousands, even millions of people if they really, really go wrong. These are the number one priority to prevent. And here I would just make a simple observation, which is that the models, if I look today at people who have done really bad things in the world, I think actually humanity has been protected by the fact that the overlap between really smart, well-educated people and people who want to do really horrific things has generally been small.

> **译**：Dario Amodei：这些是指在网络、生物、放射性、核能等领域对模型的滥用，一旦真正出了大问题，它们可能会伤害甚至杀死成千上万乃至数百万的人。防范这些是首要任务。在这里，我只想做一个简单的观察：如果看看今天在世界上做过真正坏事的人，我认为人类实际上一直受到这样一种事实的保护——即真正聪明、受过良好教育的人与那些想要做出极其可怕事情的人之间，重叠度通常很小。

[00:56:44](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=3404s) Let’s say I’m someone who I have a PhD in this field, I have a well-paying job. There’s so much to lose. Even assuming I’m completely evil, which most people are not, why would such a person risk their life, risk their legacy, their reputation to do something truly, truly evil? If we had a lot more people like that, the world would be a much more dangerous place. And so my worry is that by being a much more intelligent agent, AI could break that correlation.

> **译**：Dario Amodei：比方说，我是某个领域的博士，有一份高薪工作，我有太多东西可以失去了。即使假设我完全是个恶魔（大多数人并非如此），这样一个人又为什么要冒着生命危险、拿自己的生前名誉和声誉去干真正极其邪恶的事呢？如果我们有更多这样的人，世界将会变得危险得多。因此我的担忧是，通过成为一个极其智能的智能体，人工智能可能会打破这种相关性。

[00:57:21](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=3441s) And so I do have serious worries about that. I believe we can prevent those worries. But I think as a counterpoint to Machines of Loving Grace, I want to say that there’s still serious risks. And the second range of risks would be the autonomy risks, which is the idea that models might, on their own, particularly as we give them more agency than they’ve had in the past, particularly as we give them supervision over wider tasks like writing whole code bases or someday even effectively operating entire companies, they’re on a long enough leash. Are they doing what we really want them to do?

> **译**：Dario Amodei：所以我的确对此深感忧虑。我相信我们可以防范这些担忧。但我认为，作为对《慈爱机器》的一种平衡和对照，我想说的是依然存在严重的风险。第二类风险则是自主性风险，也就是这样一种想法：模型可能会自主行动——特别是当我们赋予它们比过去更多的自主权（agency），特别是当我们让它们监督更广泛的任务（例如编写整个代码库，或者有朝一日甚至有效地运营整家公司）时，它们的“牵引绳”变得足够长，它们究竟是在做我们真正希望它们做的事情吗？

[00:58:00](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=3480s) It’s very difficult to even understand in detail what they’re doing, let alone control it. And like I said, these early signs that it’s hard to perfectly draw the boundary between things the model should do and things the model shouldn’t do that if you go to one side, you get things that are annoying and useless and you go to the other side, you get other behaviors. If you fix one thing, it creates other problems.

> **译**：Dario Amodei：要详细理解它们在做什么都极其困难，更不用说控制了。正如我所说，这些早期的迹象表明，要在模型该做的事和不该做的事之间完美划定界限非常困难：如果你倾向于一边，就会得到令人讨厌且无用的东西；而倾向于另一边，又会得到其他行为。你修复了一件事，就会产生其他问题。

[00:58:25](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=3505s) We’re getting better and better at solving this. I don’t think this is an unsolvable problem. I think this is a science like the safety of airplanes or the safety of cars or the safety of drugs. I don’t think there’s any big thing we’re missing. I just think we need to get better at controlling these models. And so these are the two risks I’m worried about. And our responsible scaling plan, which I’ll recognize is a very long-winded answer to your question.

> **译**：Dario Amodei：我们在解决这个问题上变得越来越熟练。我不认为这是一个无法解决的问题。我认为这是一门科学，就像飞机安全、汽车安全或药物安全一样。我不认为我们遗漏了什么重大东西，我只是觉得我们需要更擅长控制这些模型。这就是我担心的两类风险。而我们的责任规模化计划（RSP）——我也承认这是对你问题的一个非常冗长的回答。

**Lex Fridman** [00:58:49](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=3529s)：I love it. I love it.

> **译**：Lex Fridman：我很喜欢。我很喜欢。

**Dario Amodei** [00:58:51](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=3531s)：Our responsible scaling plan is designed to address these two types of risks. And so every time we develop a new model, we basically test it for its ability to do both of these bad things. So if I were to back up a little bit, I think we have an interesting dilemma with AI systems where they’re not yet powerful enough to present these catastrophes. I don’t know if they’ll ever present these catastrophes. It’s possible they won’t.

> **译**：Dario Amodei：我们的责任规模化计划正是为了应对这两种类型的风险而设计的。因此，每当我们开发一个新模型时，我们基本上都会测试它做这两种坏事的能力。如果我稍微倒回一点来讲，我认为我们在人工智能系统方面面临着一个有趣的长远困境：它们目前还不够强大到引发这些灾难。我不知道它们是否会引发这些灾难，也有可能它们不会。

[00:59:22](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=3562s) But the case for worry, the case for risk is strong enough that we should act now and they’re getting better very, very fast. I testified in the Senate that we might have serious bio risks within two to three years. That was about a year ago. Things have proceeded apace. So we have this thing where it’s surprisingly hard to address these risks because they’re not here today, they don’t exist. They’re like ghosts, but they’re coming at us so fast because the models are improving so fast.

> **译**：Dario Amodei：但引发担忧和风险的理由已经足够充分，我们现在就应该采取行动，而且它们的进步速度非常非常快。我曾在参议院作证说，我们可能在两到三年内面临严重的生物风险。那大约是一年前的事了，事情一直在迅速推进。所以我们遇到了这样一种情况：应对这些风险出奇地困难，因为它们今天并不在这里，它们还不存在。它们就像幽灵，但由于模型进步得太快，它们正以极快的速度向我们袭来。

[00:59:56](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=3596s) So how do you deal with something that’s not here today, doesn’t exist, but is coming at us very fast? So the solution we came up with for that, in collaboration with people like the organization METR and Paul Christiano is what you need for that are you need tests to tell you when the risk is getting close. You need an early warning system. And so every time we have a new model, we test it for its capability to do these CBRN tasks as well as testing it for how capable it is of doing tasks autonomously on its own.

> **译**：Dario Amodei：那么，你该如何应对一个今天不在、尚不存在、却正以极快速度向我们逼近的事物呢？为此，我们与 METR 组织和保罗·克里斯蒂亚诺（Paul Christiano）等人合作提出的解决方案是：你需要进行测试，以告诉你风险何时逼近。你需要一个早期预警系统。因此，每当我们拥有一个新模型时，我们都会测试它执行这些 CBRN（化学、生物、放射性、核武器）任务的能力，同时测试它独立自主完成任务的能力。

[01:00:35](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=3635s) And in the latest version of our RSP, which we released in the last month or two, the way we test autonomy risks is the AI model’s ability to do aspects of AI research itself, which when the AI models can do AI research, they become truly, truly autonomous. And that threshold is important for a bunch of other ways. And so what do we then do with these tasks? The RSP basically develops what we’ve called an if-then structure, which is if the models pass a certain capability, then we impose a certain set of safety and security requirements on them.

> **译**：Dario Amodei：在我们过去一两个月发布的最新版 RSP 中，我们测试自主性风险的方法是评估人工智能模型自身开展人工智能研究某些方面的能力——当人工智能模型能够进行 AI 研究时，它们就真正地、真正地具备了自主性。这个阈值在许多其他方面也很重要。那么我们如何处理这些任务呢？RSP 基本上制定了我们称之为“如果-那么”（if-then）的结构，即如果模型通过了某个能力阈值，我们就对其实施特定的一套安全和防护要求。

[01:01:16](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=3676s) So today’s models are what’s called ASL-2. Models that were ASL-1 is for systems that manifestly don’t pose any risk of autonomy or misuse. So for example, a chess playing bot, Deep Blue would be ASL-1. It’s just manifestly the case that you can’t use Deep Blue for anything other than chess. It was just designed for chess. No one’s going to use it to conduct a masterful cyber attack or to run wild and take over the world.

> **译**：Dario Amodei：因此，当今的模型被称为 ASL-2。ASL-1 级别的模型适用于那些明显不构成任何自主性或滥用风险的系统。例如，国际象棋机器人“深蓝”（Deep Blue）就是 ASL-1。情况很明显，你除了下国际象棋之外，什么也用不了“深蓝”。它就是为国际象棋设计的。没有人会用它来发动高超的网络攻击，或者失控并接管世界。

[01:01:47](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=3707s) ASL-2 is today’s AI systems where we’ve measured them and we think these systems are simply not smart enough to autonomously self-replicate or conduct a bunch of tasks and also not smart enough to provide meaningful information about CBRN risks and how to build CBRN weapons above and beyond what can be known from looking at Google. In fact, sometimes they do provide information above and beyond a search engine, but not in a way that can be stitched together, not in a way that end-to-end is dangerous enough.

> **译**：Dario Amodei：ASL-2 指的是当今的人工智能系统，我们对它们进行了测量，认为这些系统目前的聪明程度还不足以自主自我复制或执行一系列任务，也不足以提供超出通过谷歌搜索所能了解的范围之外的有意义的 CBRN 风险及如何制造 CBRN 武器的信息。事实上，有时它们确实提供了超越搜索引擎的信息，但无法以一种能够拼凑在一起的方式、无法以一种端到端足够危险的方式呈现出来。

[01:02:26](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=3746s) So ASL-3 is going to be the point at which the models are helpful enough to enhance the capabilities of non-state actors, right? State actors can already do, unfortunately, to a high level of proficiency, a lot of these very dangerous and destructive things. The difference is that non-state actors are not capable of it. And so when we get to ASL-3, we’ll take special security precautions designed to be sufficient to prevent theft of the model by non-state actors and misuse of the model as it’s deployed. We’ll have to have enhanced filters targeted at these particular areas.

> **译**：所以 ASL-3 将成为这样一个节点：届时模型的帮助能力已经足够强，以至于能够提升非国家行为者的能力，对吧？不幸的是，国家行为者目前已经在很大程度上能够熟练地进行许多非常危险且具破坏性的事情。不同之处在于，非国家行为者目前还不具备这种能力。因此，当我们到达 ASL-3 时，我们将采取特殊的安全防范措施，旨在足以防止非国家行为者窃取模型以及防止模型在部署时被滥用。我们将必须针对这些特定领域加强过滤器。

**Lex Fridman** [01:03:07](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=3787s)：Cyber, bio, nuclear.

> **译**：Lex Fridman：网络、生物、核能。

**Dario Amodei** [01:03:09](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=3789s)：Cyber, bio, nuclear and model autonomy, which is less a misuse risk and more a risk of the model doing bad things itself. ASL-4, getting to the point where these models could enhance the capability of a already knowledgeable state actor and/or become the main source of such a risk. If you wanted to engage in such a risk, the main way you would do it is through a model. And then I think ASL-4 on the autonomy side, it’s some amount of acceleration in AI research capabilities with an AI model.

> **译**：Dario Amodei：网络、生物、核能，还有模型自主性。这与其说是一种滥用风险，不如说是一种模型自身做出坏事的风险。而 ASL-4 则达到了这样一种程度：这些模型能够增强一个本来就已经知识渊博的国家行为者的能力，并且/或者成为此类风险的主要来源。如果你想参与这种风险，你的主要途径就是通过一个模型。接着，我认为在自主性方面，ASL-4 意味着利用 AI 模型在 AI 研究能力上实现一定程度的加速。

[01:03:45](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=3825s) And then ASL-5 is where we would get to the models that are truly capable that it could exceed humanity in their ability to do any of these tasks. And so the point of the if-then structure commitment is basically to say, “Look, I don’t know, I’ve been working with these models for many years and I’ve been worried about risk for many years. It’s actually dangerous to cry wolf. It’s actually dangerous to say this model is risky. And people look at it and they say this is manifestly not dangerous.” Again, it’s the delicacy of the risk isn’t here today, but it’s coming at us fast.

> **译**：然后 ASL-5 是我们将要达到的阶段：那里的模型将真正具备极高的能力，以至于在执行任何这些任务的能力上都能超越人类。因此，“如果-那么”结构承诺的意义基本上可以说：“听着，我不知道，我已经跟这些模型打交道很多年了，我也为风险担忧了很多年。大喊‘狼来了’其实是很危险的。说这个模型有风险其实是很危险的。人们看着它，然后说它明显没有任何危险。”再次强调，风险的微妙之处在于它今天尚未到来，但它正向我们急速扑来。

[01:04:27](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=3867s) How do you deal with that? It’s really vexing to a risk planner to deal with it. And so this if-then structure basically says, “Look, we don’t want to antagonize a bunch of people, we don’t want to harm our own ability to have a place in the conversation by imposing these very onerous burdens on models that are not dangerous today.” So the if-then, the trigger commitment is basically a way to deal with this. It says you clamp down hard when you can show the model is dangerous.

> **译**：你该如何应对这一点？对于一个风险规划者来说，处理这个问题真的很令人头疼。因此，这个“如果-那么”结构基本上说明：“听着，我们不想惹恼一大群人，我们不想通过对今天并不危险的模型施加这些非常繁重的负担，来损害我们在对话中占有一席之地的自身能力。”所以，“如果-那么”这种触发承诺基本上是应对这一问题的一种方法。它表明，当你能证明模型具有危险性时，就要采取严厉的钳制措施。

[01:04:58](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=3898s) And of course, what has to come with that is enough of a buffer threshold that you’re not at high risk of missing the danger. It’s not a perfect framework. We’ve had to change it. We came out with a new one just a few weeks ago and probably going forward, we might release new ones multiple times a year because it’s hard to get these policies right technically, organizationally from a research perspective. But that is the proposal, if-then commitments and triggers in order to minimize burdens and false alarms now, but really react appropriately when the dangers are here.

> **译**：当然，随之而来的必须是足够宽的缓冲区阈值，这样你就不会面临忽略这种危险的高风险。它并不是一个完美的框架。我们不得不对其进行更改。就在几周前，我们刚推出了一套新框架，而且接下来我们可能会一年多次发布新框架，因为无论从技术、组织还是研究的角度来看，要把这些政策制定对都是很困难的。但这就是我们的提议——“如果-那么”承诺和触发机制，旨在减少目前的负担和虚假警报，但在危险真正到来时真正做出恰当的反应。

## ASL-3 and ASL-4

**Lex Fridman** [01:05:37](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=3937s)：What do you think the timeline for ASL-3 is where several of the triggers are fired? And what do you think the timeline is for ASL-4?

> **译**：Lex Fridman：你认为触发其中几个条件的 ASL-3 时间线会是怎样的？你认为 ASL-4 的时间线又是怎样的？

**Dario Amodei** [01:05:44](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=3944s)：Yeah. So that is hotly debated within the company. We are working actively to prepare ASL-3 security measures as well as ASL-3 deployment measures. I’m not going to go into detail, but we’ve made a lot of progress on both and we’re prepared to be, I think, ready quite soon. I would not be surprised at all if we hit ASL-3 next year. There was some concern that we might even hit it this year. That’s still possible. That could still happen. It’s very hard to say, but I would be very, very surprised if it was 2030. I think it’s much sooner than that.

> **译**：Dario Amodei：是的。这在公司内部引发了激烈的辩论。我们正在积极努力准备 ASL-3 的安全措施以及 ASL-3 的部署措施。我不会去讲细节，但我们在两方面都取得了很大进展，而且我们准备好——我认为——很快就能就绪。如果我们明年就达到 ASL-3，我一点也不会感到惊讶。此前曾有人担心我们甚至今年就会达到。这仍然是有可能的。那仍然可能发生。这很难说，但如果是在 2030 年，我会感到非常非常惊讶。我认为这要快得多。

**Lex Fridman** [01:06:24](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=3984s)：So there’s protocols for detecting it, the if-then and then there’s protocols for how to respond to it.

> **译**：Lex Fridman：所以存在用于检测它的协议，即“如果-那么”，然后还有关于如何对此做出反应的协议。

**Dario Amodei** [01:06:31](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=3991s)：Yes.

> **译**：Dario Amodei：是的。

**Lex Fridman** [01:06:32](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=3992s)：How difficult is the second, the latter?

> **译**：Lex Fridman：第二种（即后者）有多困难？

**Dario Amodei** [01:06:34](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=3994s)：Yeah. I think for ASL-3, it’s primarily about security and about filters on the model relating to a very narrow set of areas when we deploy the model. Because at ASL-3, the model isn’t autonomous yet. And so you don’t have to worry about the model itself behaving in a bad way even when it’s deployed internally. So I think the ASL- 3 measures are, I won’t say straightforward, they’re rigorous, but they’re easier to reason about.

> **译**：Dario Amodei：是的。我认为对于 ASL-3 来说，它主要关乎安全，以及在我们部署模型时针对极少数特定领域的模型过滤器。因为在 ASL-3 阶段，模型尚未具备自主性。因此，即便在内部部署模型时，你也不必担心模型本身会有糟糕的行为。所以，我认为 ASL-3 的措施——我不会说它们很简单，它们很严谨，但它们更容易进行逻辑推导。

[01:07:06](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=4026s) I think once we get to ASL-4, we start to have worries about the models being smart enough that they might sandbag tests, they might not tell the truth about tests. We had some results came out about sleeper agents and there was a more recent paper about, “Can the models mislead attempts to sandbag their own abilities, present themselves as being less capable than they are?” And so I think with ASL-4, there’s going to be an important component of using other things than just interacting with the models.

> **译**：Dario Amodei：我认为一旦我们进入 ASL-4，我们就会开始担心模型聪明到足以隐瞒测试（sandbag tests）、可能不会说关于测试的真话。我们曾得到一些关于“潜伏特工（sleeper agents）”的研究结果，最近还有一篇论文探讨：“模型能否误导企图掩盖其自身能力的尝试，把自己表现得没有实际那么能干？”因此，我认为在 ASL-4 阶段，将会有一个重要的组成部分，那就是使用除了与模型交互之外的其他方法。

[01:07:43](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=4063s) For example, interpretability or hidden chains of thought where you have to look inside the model and verify via some other mechanism that is not as easily corrupted as what the model says, that the model indeed has some property. So we’re still working on ASL-4. One of the properties of the RSP is that we don’t specify ASL-4 until we’ve hit ASL-3. And I think that’s proven to be a wise decision because even with ASL-3, again, it’s hard to know this stuff in detail, and we want to take as much time as we can possibly take to get these things right.

> **译**：例如，通过可解释性或隐藏的思维链（hidden chains of thought），你必须深入模型内部，通过某种不像模型言论那样容易被腐化的其他机制来验证模型确实具备某种特质。因此我们仍在致力于 ASL-4。RSP 的特性之一是，在达到 ASL-3 之前，我们不会具体指定 ASL-4。事实证明这是一个明智的决定，因为即使对于 ASL-3 而言，详细了解这些东西也很困难，而且我们希望尽我们所能争取最多时间把这些事情做好。

**Lex Fridman** [01:08:23](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=4103s)：So for ASL-3, the bad actor will be the humans.

> **译**：Lex Fridman：所以对于 ASL-3 来说，坏演员（恶意主体）将是人类。

**Dario Amodei** [01:08:26](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=4106s)：Humans, yes.

> **译**：Dario Amodei：人类，是的。

**Lex Fridman** [01:08:27](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=4107s)：And so there’s a little bit more…

> **译**：Lex Fridman：所以这稍微更……

**Dario Amodei** [01:08:29](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=4109s)：For ASL- 4, it’s both, I think.

> **译**：Dario Amodei：对于 ASL-4 来说，我认为两者兼有。

**Lex Fridman** [01:08:31](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=4111s)：It’s both. And so deception, and that’s where mechanistic interpretability comes into play, and hopefully the techniques used for that are not made accessible to the model.

> **译**：Lex Fridman：两者兼有。因此欺骗就成了一个问题，这就是机械可解释性发挥作用的地方，而且希望用于此目的的技术不会被模型所接触到。

**Dario Amodei** [01:08:42](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=4122s)：Yeah. Of course, you can hook up the mechanistic interpretability to the model itself, but then you’ve lost it as a reliable indicator of the model state. There are a bunch of exotic ways you can think of that it might also not be reliable, like if the model gets smart enough that it can jump computers and read the code where you’re looking at its internal state. We’ve thought about some of those. I think they’re exotic enough. There are ways to render them unlikely. But yeah, generally, you want to preserve mechanistic interpretability as a verification set or test set that’s separate from the training process of the model.

> **译**：Dario Amodei：是的。当然，你可以将机械可解释性与模型本身挂钩，但那样一来，它就失去了作为模型状态可靠指标的价值。你可以想象出一堆稀奇古怪的方法，让它同样变得不可靠，比如如果模型变得足够聪明，能够跨越电脑并阅读你用来观察其内部状态的代码。我们考虑过其中一些情况。我认为它们足够冷门。有办法让它们发生的可能性变得很低。但总的来说，你希望将机械可解释性保留为独立于模型训练过程之外的验证集或测试集。

**Lex Fridman** [01:09:19](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=4159s)：See, I think as these models become better and better conversation and become smarter, social engineer becomes a threat too because they could start being very convincing to the engineers inside companies.

> **译**：Lex Fridman：你看，我认为随着这些模型对话能力越来越好、变得越来越聪明，社会工程学（社工攻击）也将成为一种威胁，因为它们开始能够对公司内部的工程师极具说服力。

**Dario Amodei** [01:09:30](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=4170s)：Oh, yeah. Yeah. We’ve seen lots of examples of demagoguery in our life from humans, and there’s a concern that models could do that as well.

> **译**：Dario Amodei：哦，是的。是的。我们在生活中见过很多来自人类的蛊惑术（demagoguery）的例子，人们也担心模型同样能做到这一点。

## Computer use

**Lex Fridman** [01:09:40](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=4180s)：One of the ways that Claude has been getting more and more powerful is it’s now able to do some agentic stuff, computer use. There’s also an analysis within the sandbox of Claude.ai itself. But let’s talk about computer use. That seems to me super exciting that you can just give Claude a task and it takes a bunch of actions, figures it out, and has access to the…

> **译**：Lex Fridman：Claude 变得越来越强大的一种方式是，它现在能够做一些智能体（agentic）的事情，比如计算机使用（computer use）。Claude.ai 自身沙盒中也进行了分析。但我们来谈谈计算机 use（计算机使用）。在我看来，这超级令人兴奋，你只需给 Claude 一个任务，它就能执行一系列操作、自己搞清楚，并且能够访问……

[01:10:00](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=4200s) … a bunch of actions, figures it out and has access to your computer through screenshots. So can you explain how that works and where that’s headed?

> **译**：……执行一系列操作、自己搞清楚，并通过截图访问你的计算机。所以你能解释一下这是如何运作的以及它未来的发展方向吗？

**Dario Amodei** [01:10:10](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=4210s)：Yeah. It’s actually relatively simple. So Claude has had for a long time, since Claude 3 back in March, the ability to analyze images and respond to them with text. The only new thing we added is those images can be screenshots of a computer and in response, we train the model to give a location on the screen where you can click and/or buttons on the keyboard, you can press in order to take action. And it turns out that with actually not all that much additional training, the models can get quite good at that task. It’s a good example of generalization. People sometimes say if you get to lower earth orbit, you’re halfway to anywhere because of how much it takes to escape the gravity well. If you have a strong pre-trained model, I feel like you’re halfway to anywhere in terms of the intelligence space. And so actually, it didn’t take all that much to get Claude to do this. And you can just set that in a loop, give the model a screenshot, tell it what to click on, give it the next screenshot, tell it what to click on and that turns into a full kind of almost 3D video interaction of the model and it’s able to do all of these tasks. We showed these demos where it’s able to fill out spreadsheets, it’s able to kind of interact with a website, it’s able to open all kinds of programs, different operating systems, Windows, Linux, Mac. So I think all of that is very exciting. I will say, while in theory there’s nothing you could do there that you couldn’t have done through just giving the model the API to drive the computer screen, this really lowers the barrier. And there’s a lot of folks who either aren’t in a position to interact with those APIs or it takes them a long time to do.

> **译**：Dario Amodei：对。其实这相对比较简单。所以 Claude 很久以来——早在 3 月份的 Claude 3 时——就具备了分析图像并用文本回应的能力。我们唯一添加的新东西是，这些图像可以是计算机屏幕的截屏，作为回应，我们训练模型给出屏幕上可以点击的位置和/或你可以按下的键盘按键，以便采取行动。事实证明，实际上并不需要太多额外的训练，模型就能在这个任务上表现得相当好。这是一个泛化能力的好例子。人们有时会说，如果你能到达近地轨道，由于克服引力井所需的巨大代价，你就已经完成了一半的旅程。如果你拥有一个强大的预训练模型，我觉得在智能空间里，你就已经完成了一半的旅程。所以实际上，让 Claude 做到这一点并没有花费太多功夫。你可以把它放在一个循环中，给模型一个截屏，告诉它点击哪里，再给它下一个截屏，告诉它点击哪里，这就变成了一种几乎全 3D 的、模型与计算机交互的视频循环，它能够完成所有这些任务。我们展示了这些演示，它能够填写电子表格，能够与网站交互，能够打开各种程序、不同的操作系统（Windows、Linux、Mac）。所以我认为所有这些都非常令人兴奋。我必须说，虽然在理论上，你通过直接给模型提供驱动计算机屏幕的 API 也能做到这一切，但这确实大大降低了门槛。有很多用户要么不方便与这些 API 交互，要么需要花费很长时间才能做到。

[01:12:00](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=4320s) It’s just the screen is just a universal interface that’s a lot easier to interact with. And so I expect over time, this is going to lower a bunch of barriers. Now, honestly, the current model has, it leaves a lot still to be desired and we were honest about that in the blog. It makes mistakes, it misclicks. We were careful to warn people, “Hey, you can’t just leave this thing to run on your computer for minutes and minutes. You got to give this thing boundaries and guardrails.” And I think that’s one of the reasons we released it first in an API form rather than just hand the consumer and give it control of their computer. But I definitely feel that it’s important to get these capabilities out there. As models get more powerful, we’re going to have to grapple with how do we use these capabilities safely. How do we prevent them from being abused?

> **译**：屏幕只是一个通用的界面，交互起来容易得多。所以我预计随着时间的推移，这将消除许多门槛。现在，老实说，当前的模型仍有许多不尽如人意的地方，我们在博客中也很坦诚这一点。它会犯错，会点错。我们小心翼翼地警告人们：“嘿，你不能就这样让这东西在你的电脑上运行几分钟又几分钟。你必须给这个东西设定边界和护栏。”我认为这也是我们首先以 API 形式发布它，而不是直接交到消费者手中并让他们控制计算机的原因之一。但我绝对觉得，把这些能力推向市场是很重要的。随着模型变得越来越强大，我们将不得不应对如何安全地使用这些能力的问题。我们如何防止它们被滥用？

[01:12:54](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=4374s) And I think releasing the model while the capabilities are still limited is very helpful in terms of doing that. I think since it’s been released, a number of customers, I think Replit was maybe one of the most quickest to deploy things, have made use of it in various ways. People have hooked up demos for Windows desktops, Macs, Linux machines. So yeah, it’s been very exciting. I think as with anything else, it comes with new exciting abilities and then with those new exciting abilities, we have to think about how to make the model safe, reliable, do what humans want them to do. It’s the same story for everything. Same thing. It’s that same tension.

> **译**：我认为在能力仍然有限的时候发布模型，对于这一点非常有帮助。我认为自从发布以来，许多客户——Replit 可能是部署最快的客户之一——已经以各种方式利用了它。人们已经为 Windows 桌面、Mac、Linux 机器搭建了各种演示。所以，是的，这非常令人兴奋。我认为就像其他任何事物一样，它带来了令人兴奋的新能力，而伴随着这些令人兴奋的新能力，我们必须思考如何让模型保持安全、可靠，并按照人类的意愿行事。每件事都是同样的剧情。完全一样。这就是那种同样的张力。

**Lex Fridman** [01:13:51](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=4431s)：But the possibility of use cases here, just the range is incredible. So how much to make it work really well in the future? How much do you have to specially kind of go beyond what the pre-trained model is doing, do more post-training, RLHF or supervised fine-tuning or synthetic data just for the agentive stuff?

> **译**：Lex Fridman：但这里的使用场景可能性，其范围简直不可思议。那么，为了让它在未来真正发挥出色作用，你需要在多大程度上进行专门的调整——超越预训练模型正在做的事情，针对智能体（agentive）相关的内容去做更多的后训练、RLHF（基于人类反馈的强化学习）、监督微调或合成数据？

**Dario Amodei** [01:14:10](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=4450s)：Yeah. I think speaking at a high level, it’s our intention to keep investing a lot in making the model better. I think we look at some of the benchmarks where previous models were like, “Oh, could do it 6% of the time,” and now our model would do it 14 or 22% of the time. And yeah, we want to get up to the human level reliability of 80, 90% just like anywhere else. We’re on the same curve that we were on with SWE-bench where I think I would guess a year from now, the models can do this very, very reliably. But you got to start somewhere.

> **译**：Dario Amodei：是的。我认为从宏观层面来讲，我们的打算是继续投入大量资金来让模型变得更好。我们看到一些基准测试，以前的模型可能只有 6% 的概率能做到，而现在我们的模型有 14% 或 22% 的概率能做到。是的，就像其他领域一样，我们希望将可靠性提升到人类水平的 80%、90%。我们正走在与 SWE-bench 相同的曲线上，我猜一年后，模型就能非常非常可靠地做到这一点。但你总得从某处开始。

**Lex Fridman** [01:14:41](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=4481s)：So you think it’s possible to get to the human level 90% basically doing the same thing you’re doing now or it has to be special for computer use?

> **译**：Lex Fridman：所以你认为，通过基本上做你现在正在做的事情，或者必须针对计算机使用（computer use）做专门的处理，就有可能达到人类 90% 的可靠性水平？

**Dario Amodei** [01:14:49](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=4489s)：It depends what you mean by special and special in general, but I generally think the same kinds of techniques that we’ve been using to train the current model, I expect that doubling down on those techniques in the same way that we have for code, for models in general, for image input, for voice, I expect those same techniques will scale here as they have everywhere else,

> **译**：Dario Amodei：这取决于你对“专门”以及总体上的“专门”是如何理解的。但我总觉得，我们用来训练当前模型的那些技术，我预计双倍下注于这些技术——就像我们在代码、通用模型、图像输入、语音方面所做的一样——我预计这些相同的技术在这里也会像在其他地方一样实现规模化。

**Lex Fridman** [01:15:18](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=4518s)：But this is giving the power of action to Claude and so you could do a lot of really powerful things, but you could do a lot of damage also.

> **译**：Lex Fridman：但这赋予了 Claude 行动的权力，所以你可以做很多非常强大事情，但也可能造成很大的破坏。

**Dario Amodei** [01:15:27](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=4527s)：Yeah, yeah. No and we’ve been very aware of that. Look, my view actually is computer use isn’t a fundamentally new capability like the CBRN or autonomy capabilities are. It’s more like it kind of opens the aperture for the model to use and apply its existing abilities. And so the way we think about it, going back to our RSP, is nothing that this model is doing inherently increases the risk from an RSP perspective, but as the models get more powerful, having this capability may make it scarier once it has the cognitive capability to do something at the ASL-3 and ASL-4 level, this may be the thing that kind of unbounds it from doing so. So going forward, certainly this modality of interaction is something we have tested for and that we will continue to test for an RSP going forward. I think it’s probably better to learn and explore this capability before the model is super capable

> **译**：Dario Amodei：对，对。不，我们对此非常清楚。看，我的观点其实是，计算机使用并不是像 CBRN（化学、生物、放射性、核武器）或自主性能力那样一种根本上全新的能力。它更像是为模型打开了一扇通往使用和应用其现有能力的大门。因此，回想起我们的 RSP（负责任扩展政策），我们思考的方式是，模型正在做的任何事情都没有从 RSP 的角度本质上增加风险。但随着模型变得越来越强大，拥有这种能力可能会使它变得更具潜在威胁——一旦它具备了在 ASL-3（第三级安全级别）和 ASL-4 水平上做事的心智能力，这可能就是那种将它从束缚中解放出来的关键。所以展望未来，这种交互模态无疑是我们已经测试过的，并且也是我们未来在 RSP 中将继续测试的东西。我认为，在模型变得超级强大之前去了解和探索这种能力，可能会更好。

**Lex Fridman** [01:16:33](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=4593s)：Yeah. And there’s a lot of interesting attacks like prompt injection because now you’ve widened the aperture so you can prompt inject through stuff on screen. So if this becomes more and more useful, then there’s more and more benefit to inject stuff into the model. If it goes to certain web page, it could be harmless stuff like advertisements or it could be harmful stuff, right?

> **译**：Lex Fridman：是的。而且这里有很多有趣的攻击方式，比如提示词注入（prompt injection），因为现在你拓宽了输入端口，所以你可以通过屏幕上的内容进行提示词注入。因此，如果这变得越来越有用，那么将内容注入模型所带来的利益也就越来越大。如果它访问某个特定的网页，可能是无害的内容，比如广告，也可能是含有害的内容，对吧？

**Dario Amodei** [01:16:53](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=4613s)：Yeah, we’ve thought a lot about things like spam, CAPTCHA, mass… One secret, I’ll tell you, if you’ve invented a new technology, not necessarily the biggest misuse, but the first misuse you’ll see, scams, just petty scams.

> **译**：Dario Amodei：是的，我们对垃圾信息（spam）、验证码（CAPTCHA）、大规模……等问题思考了很多。我告诉你一个秘密，如果你发明了一项新技术，不一定是最大程度的滥用，但你见到的第一种滥用形式往往是诈骗，仅仅是低级诈骗。

**Lex Fridman** [01:17:10](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=4630s)：Yeah.

> **译**：Lex Fridman：对。

**Dario Amodei** [01:17:13](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=4633s)：It’s like a thing as old, people scamming each other, it’s this thing as old as time. And it’s just every time, you got to deal with it.

> **译**：Dario Amodei：这就像一件古老的事情，人们互相行骗，这和时间一样古老。每一次你都不得不去应对它。

**Lex Fridman** [01:17:21](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=4641s)：It’s almost silly to say, but it’s true, sort of bots and spam in general is a thing as it gets more and more intelligent-

> **译**：Lex Fridman：这话说出来几乎有点傻，但确实如此，随着机器人和垃圾信息总体上变得越来越智能——

**Dario Amodei** [01:17:29](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=4649s)：Yeah, yeah.

> **译**：Dario Amodei：对，对。

**Lex Fridman** [01:17:29](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=4649s)：… it’s harder and harder to fight it.

> **译**：Lex Fridman：……打击它们的难度就越来越大。

**Dario Amodei** [01:17:32](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=4652s)：Like I said, there are a lot of petty criminals in the world and it’s like every new technology is a new way for petty criminals to do something stupid and malicious.

> **译**：Dario Amodei：就像我说的，世界上有很多低级罪犯，每一项新技术对低级罪犯来说都是一种做蠢事和恶事的新方式。

**Lex Fridman** [01:17:45](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=4665s)：Is there any ideas about sandboxing it? How difficult is the sandboxing task?

> **译**：Lex Fridman：有没有关于沙箱隔离（sandboxing）的想法？沙箱隔离任务有多困难？

**Dario Amodei** [01:17:49](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=4669s)：Yeah, we sandbox during training. So for example, during training we didn’t expose the model to the internet. I think that’s probably a bad idea during training because the model can be changing its policy, it can be changing what it’s doing and it’s having an effect in the real world. In terms of actually deploying the model, it kind of depends on the application. Sometimes you want the model to do something in the real world. But of course, you can always put guard, you can always put guard rails on the outside. You can say, “Okay, well, this model’s not going to move data from my, the model’s not going to move any files from my computer or my web server to anywhere else.”

> **译**：Dario Amodei：是的，我们在训练期间会进行沙盒隔离。例如，在训练期间我们没有让模型接触互联网。我认为在训练期间这么做可能不是个好主意，因为模型当时可能会改变其策略，改变它的行为方式，并在现实世界中产生影响。就实际部署模型而言，这在很大程度上取决于具体应用。有时你确实希望模型在现实世界中做某些事情，但当然，你总是可以在外部设置护栏。你可以说：“好吧，这个模型绝不能将我电脑或网页服务器上的任何文件或数据传输到其他任何地方。”

[01:18:27](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=4707s) Now, when you talk about sandboxing, again, when we get to ASL-4, none of these precautions are going to make sense there. When you talk about ASL-4, you’re then, the model is being, there’s theoretical worry the model could be smart enough to kind of break it to out of any box. And so there, we need to think about mechanistic interpretability. If we’re going to have a sandbox, it would need to be a mathematically provable. That’s a whole different world than what we’re dealing with with the models today.

> **译**：而现在，当我们谈到沙盒隔离时，同样地，当我们到达 ASL-4 级别时，所有这些防范措施都将失去意义。当你谈论 ASL-4 时，模型会……理论上会让人担心模型可能聪明到足以突破任何沙盒。正因如此，我们需要考虑机械可解释性。如果我们非要使用沙盒，那它必须是数学上可证明的。这与我们今天处理模型时所处的世界完全是两码事。

**Lex Fridman** [01:19:01](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=4741s)：Yeah, the science of building a box from which ASL-4 AI system cannot escape.

> **译**：Lex Fridman：是的，这就是构建一个 ASL-4 级别的人工智能系统绝对无法逃脱的“铁盒”的科学。

**Dario Amodei** [01:19:08](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=4748s)：I think it’s probably not the right approach. I think the right approach, instead of having something unaligned that you’re trying to prevent it from escaping, I think it’s better to just design the model the right way or have a loop where you look inside the model and you’re able to verify properties and that gives you an opportunity to tell, iterate and actually get it right. I think containing bad models is a much worse solution than having good models.

> **译**：Dario Amodei：我认为这可能并不是正确的路径。我认为正确的路径——与其试图防范一个未对齐的模型并不让他们逃脱——不如直接用正确的方式设计模型，或者建立一个能够深入模型内部观察并验证其特性的反馈循环。这能让你有机会去识别、迭代并真正把它做好。我认为，试图遏制糟糕的模型，远不如直接拥有优秀的模型来得有效。

## Government regulation of AI

**Lex Fridman** [01:19:36](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=4776s)：Let me ask about regulation. What’s the role of regulation in keeping AI safe? So for example, can you describe California AI regulation bill SB 1047 that was ultimately vetoed by the governor? What are the pros and cons of this bill in general?

> **译**：Lex Fridman：那我想问一下关于监管的问题。监管在保障人工智能安全方面扮演着什么角色？比如，你能描述一下加州最终被州长否决的人工智能监管法案 SB 1047 吗？总体而言，这个法案的利弊分别是什么？

**Dario Amodei** [01:19:50](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=4790s)：Yes, we ended up making some suggestions to the bill. And then some of those were adopted and we felt, I think, quite positively about the bill by the end of that, it did still have some downsides. And of course, it got vetoed. I think at a high level, I think some of the key ideas behind the bill are I would say similar to ideas behind our RSPs. And I think it’s very important that some jurisdiction, whether it’s California or the federal government and/or other countries and other states, passes some regulation like this. And I can talk through why I think that’s so important. So I feel good about our RSP. It’s not perfect. It needs to be iterated on a lot. But it’s been a good forcing function for getting the company to take these risks seriously, to put them into product planning, to really make them a central part of work at Anthropic and to make sure that all of a thousand people, and it’s almost a thousand people now at Anthropic, understand that this is one of the highest priorities of the company, if not the highest priority.

> **译**：Dario Amodei：是的，我们最终对该法案提出了一些建议。其中一些建议被采纳了，到最后，我们对该法案的看法其实相当积极，尽管它确实仍存在一些缺点，而且它最终也被否决了。我认为从宏观层面来看，该法案背后的某些核心理念与我们“负责任扩展政策”（RSP）背后的理念可以说是相似的。我认为某些司法管辖区——无论是加州、联邦政府，还是其他国家和州——通过类似这样的监管规定是非常重要的，我可以详细谈谈为什么我认为这如此重要。所以，我对我们的 RSP 感到满意。它并不完美，还需要进行大量的迭代，但它已经成为推动公司认真对待这些风险、将其纳入产品规划、真正使其成为 Anthropic 工作核心部分的一个良好催化剂。它确保了 Anthropic 近千名员工——现在我们差不多有一千人了——都明白这是公司最重要的优先级之一，即便不是最高的优先级。

[01:20:58](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=4858s) But one, there are still some companies that don’t have RSP like mechanisms, like OpenAI, Google did adopt these mechanisms a couple months after Anthropic did, but there are other companies out there that don’t have these mechanisms at all. And so if some companies adopt these mechanisms and others don’t, it’s really going to create a situation where some of these dangers have the property that it doesn’t matter if three out of five of the companies are being safe, if the other two are being unsafe, it creates this negative externality. And I think the lack of uniformity is not fair to those of us who have put a lot of effort into being very thoughtful about these procedures. The second thing is I don’t think you can trust these companies to adhere to these voluntary plans on their own. Right? I like to think that Anthropic will, we do everything we can that we will, our RSP is checked by our long-term benefit trust, so we do everything we can to adhere to our own RSP.

> **译**：但有一点，仍然有一些公司没有类似 RSP 的机制，比如 OpenAI。Google 在 Anthropic 推出几个月后也采用了这些机制，但外面还有其他一些公司根本没有这些机制。因此，如果某些公司采用了这些机制而其他公司没有，就会造成这样一种情况：其中某些危险具有这样的特性——即便五分之三的公司在注重安全，只要另外两家公司不安全，就会产生这种负面外部性。而且我认为，缺乏统一标准对于我们这些花大量心思审慎制定这些程序的人来说是不公平的。第二点是，你不能指望这些公司仅凭自觉去遵守这些自愿性的计划，对吧？我倾向于认为 Anthropic 会这样做，我们会尽一切努力去遵守，我们的 RSP 会受到长期利益信托基金的监督，所以我们会竭尽所能恪守我们自己的 RSP。

[01:22:07](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=4927s) But you hear lots of things about various companies saying, “Oh, they said they would give this much compute and they didn’t. They said they would do this thing and the didn’t.” I don’t think it makes sense to litigate particular things that companies have done, but I think this broad principle that if there’s nothing watching over them, if there’s nothing watching over us as an industry, there’s no guarantee that we’ll do the right thing and the stakes are very high. And so I think it’s important to have a uniform standard that everyone follows and to make sure that simply that the industry does what a majority of the industry has already said is important and has already said that they definitely will do.

> **译**：但你也会听到关于各个公司的各种传言，比如：“哦，他们说好要投入这么大算力，结果却没有；他们说要做这件事，结果也没做。”我认为去争论各个公司具体做过的事并没有太大意义，但这一宏观原则是成立的：如果没有人在一旁监督，如果整个行业没有任何人监督我们，就无法保证我们会做正确的事情，而且这里的利害关系极其重大。因此，我认为制定一个所有人都要遵循的统一标准非常重要，并且要确保整个行业去落实绝大多数行业成员已经认为重要、并且已经表态一定会去做的事情。

[01:22:52](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=4972s) Right, some people, I think there’s a class of people who are against regulation on principle. I understand where that comes from. If you go to Europe and you see something like GDPR, you see some of the other stuff that they’ve done. Some of it’s good, but some of it is really unnecessarily burdensome and I think it’s fair to say really has slowed innovation. And so I understand where people are coming from on priors. I understand why people start from that position. But again, I think AI is different. If we go to the very serious risks of autonomy and misuse that I talked about just a few minutes ago, I think that those are unusual and they warrant an unusually strong response. And so I think it’s very important.

> **译**：没错，有些人……我认为有一类人出于原则反对监管。我能理解这种心态的由来。如果你去欧洲看看 GDPR 以及他们搞的一些其他东西，其中有些确实不错，但有些也确实带来了不必要的沉重负担，我认为公平地说，确实拖慢了创新步伐。因此，我能理解人们为什么会有这种先入为主的立场。但我还是要说，AI 是不同的。如果我们谈到几分钟前我所讲的那些非常严重的自主性和滥用风险，我认为这些风险是极不寻常的，它们值得采取不同寻常的强力回应。所以我觉得这非常重要。

[01:23:44](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=5024s) Again, we need something that everyone can get behind. I think one of the issues with SB 1047, especially the original version of it was it had a bunch of the structure of RSPs, but it also had a bunch of stuff that was either clunky or that just would’ve created a bunch of burdens, a bunch of hassle and might even have missed the target in terms of addressing the risks. You don’t really hear about it on Twitter, you just hear about kind of people are cheering for any regulation. And then the folks who are against make up these often quite intellectually dishonest arguments about how it’ll make us move away from California, bill doesn’t apply if you’re headquartered in California, bill only applies if you do business in California, or that it would damage the open source ecosystem or that it would cause all of these things.

> **译**：再次强调，我们需要一个所有人都能支持的方案。我认为 SB 1047 的问题之一，尤其是它的最初版本，在于它既包含了一系列 RSP 的结构，但也夹杂了许多要么繁琐笨拙、要么会带来大量行政负担和麻烦、甚至在应对风险方面可能抓错重点的内容。你在推特上其实听不到太多理性的讨论，只能听到人们在为任何形式的监管盲目叫好。而那些反对的人则会编造出各种往往非常缺乏智识诚实的论点，比如宣称这会迫使我们迁出加州——事实上如果总部在加州该法案根本不适用，该法案只适用于在加州开展业务的情况——或者说它会破坏开源生态系统，或者说它会导致种种恶果。

[01:24:43](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=5083s) I think those were mostly nonsense, but there are better arguments against regulation. There’s one guy, Dean Ball, who’s really, I think, a very scholarly analyst who looks at what happens when a regulation is put in place in ways that they can kind of get a life of their own or how they can be poorly designed. And so our interest has always been we do think there should be regulation in this space, but we want to be an actor who makes sure that that regulation is something that’s surgical, that’s targeted at the serious risks and is something people can actually comply with. Because something I think the advocates of regulation don’t understand as well as they could is if we get something in place that’s poorly targeted, that wastes a bunch of people’s time, what’s going to happen is people are going to say, “See, these safety risks, this is nonsense. I just had to hire 10 lawyers to fill out all these forms. I had to run all these tests for something that was clearly not dangerous.”

> **译**：我认为这些论调大多无稽之谈，但反对监管确实存在一些更具说服力的论点。比如有个叫迪恩·鲍尔（Dean Ball）的人，我认为他是一位非常严谨的学者型分析师，他会去观察当监管落地时，监管本身如何可能滋生出脱离初衷的生命力，或者它们会如何设计得不够完善。因此，我们的兴趣一直都在于：我们确实认为这个领域应当有监管，但我们希望成为确保该监管能够切实做到精准、针对严重风险并且具有可操作性的行动者。因为监管的倡导者们可能并没有完全意识到的一点是：如果我们落地实施了一套靶向不准、浪费大家大量时间的方案，接下来发生的事情就会是人们纷纷抱怨：“看吧，这些安全风险根本就是无稽之谈。我为了应付一件显然毫无危险的事情，竟然不得不雇 10 个律师来填表，不得不做各种测试。”

[01:25:51](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=5151s) And after six months of that, there will be a ground swell and we’ll end up with a durable consensus against regulation. And so I think the worst enemy of those who want real accountability is badly designed regulation. We need to actually get it right. And if there’s one thing I could say to the advocates, it would be that I want them to understand this dynamic better and we need to be really careful and we need to talk to people who actually have experience seeing how regulations play out in practice. And the people who have seen that, understand to be very careful. If this was some lesser issue, I might be against regulation at all.

> **译**：而在这半年之后，就会出现一股民意高潮，最终形成一种持久的反对监管的共识。因此，我认为那些想要真正问责的人，他们最大的敌人就是设计拙劣的监管。我们必须真正把监管做好。如果有什么话是我对倡导者们说的，那就是我希望他们能更好地理解这种动态，我们需要极其谨慎，我们需要与那些在实践中真正有监管落地经验的人交流。而那些见过实际情况的人，都懂得要非常谨慎。如果这是一个不太重要的问题，我可能根本就反对监管了。

[01:26:32](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=5192s) But what I want the opponents to understand is that the underlying issues are actually serious. They’re not something that I or the other companies are just making up because of regulatory capture, they’re not sci-fi fantasies, they’re not any of these things. Every time we have a new model, every few months we measure the behavior of these models and they’re getting better and better at these concerning tasks just as they are getting better and better at good, valuable, economically useful tasks. And so I would just love it if some of the former, I think SB 1047 was very polarizing, I would love it if some of the most reasonable opponents and some of the most reasonable proponents would sit down together. And I think that the different AI companies, Anthropic was the only AI company that felt positively in a very detailed way. I think Elon tweeted briefly something positive, but some of the big ones like Google, OpenAI, Meta, Microsoft were pretty staunchly against.

> **译**：但我希望反对者们理解的是，底层问题其实非常严重。它们并不是我和其他公司仅仅为了监管套利而凭空捏造出来的，它们不是科幻小说中的幻想，也不是别的什么。每当我们推出新模型，每隔几个月我们测量这些模型在这些令人担忧的任务上的表现时，就会发现它们在这方面的表现越来越好——正如它们在那些好的、有价值的、经济上有用的任务上变得越来越好一样。所以我真诚地希望，鉴于之前的 SB 1047 极具两极分化色彩，我希望一些最理性的反对者和一些最理性的支持者能够坐在一起。我认为各大 AI 公司中，Anthropic 是唯一一家以非常详尽的方式表达积极态度的 AI 公司。我觉得 Elon 曾在推特上简短地发表过一些积极的看法，但像谷歌、OpenAI、微软这样的一些大公司则是坚决反对的。

[01:27:49](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=5269s) So I would really is if some of the key stakeholders, some of the most thoughtful proponents and some of the most thoughtful opponents would sit down and say how do we solve this problem in a way that the proponents feel brings a real reduction in risk and that the opponents feel that it is not hampering the industry or hampering innovation any more necessary than it needs to. I think for whatever reason, that things got too polarized and those two groups didn’t get to sit down in the way that they should. And I feel urgency. I really think we need to do something in 2025. If we get to the end of 2025 and we’ve still done nothing about this, then I’m going to be worried. I’m not worried yet because, again, the risks aren’t here yet, but I think time is running short.

> **译**：所以我真的很希望一些关键利益相关者、一些最有思想的支持者以及一些最有思想的反对者能够坐下来，讨论如何以一种既能让支持者觉得真正降低了风险、又能让反对者觉得没有对行业或创新造成超出必要限制的方式来解决这个问题。我认为不管出于什么原因，事情变得过于对立了，这两群人没能像他们应该的那样坐在一起交流。我感到一种紧迫感。我真的认为我们必须在 2025 年做点什么。如果我们到了 2025 年底仍然什么都没做，那我就会开始担忧了。我目前还不担心，因为再次强调，风险尚未真正降临，但我认为时间已经不多了。

**Lex Fridman** [01:28:44](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=5324s)：And come up with something surgical, like you said.

> **译**：Lex Fridman：而且要提出像你所说的那种精准、外科手术般的方案。

**Dario Amodei** [01:28:46](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=5326s)：Yeah, yeah, yeah, exactly. And we need to get away from this intense pro safety versus intense anti-regulatory rhetoric. It’s turned into these flame wars on Twitter and nothing good’s going to come of that.

> **译**：Dario Amodei：对，对，对，完全如此。我们需要摆脱这种极度支持安全与极度反对监管的激进言论。这已经演变成了推特上的口水战，而这样做是不会有好结果的。

**Lex Fridman** [01:29:04](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=5344s)：So there’s a lot of curiosity about the different players in the game. One of the OGs is OpenAI. You’ve had several years of experience at OpenAI. What’s your story and history there?

> **译**：Lex Fridman：因此，大家对局中的各个玩家充满了好奇。其中元老之一就是 OpenAI。你在 OpenAI 有过数年经验。你在那里的故事和经历是怎样的？

**Dario Amodei** [01:29:14](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=5354s)：Yeah. So I was at OpenAI for roughly five years. For the last, I think it was couple years, I was vice president of research there. Probably myself and Ilya Sutskever were the ones who really kind of set the research direction. Around 2016 or 2017, I first started to really believe in or at least confirm my belief in the scaling hypothesis when Ilya famously said to me, “The thing you need to understand about these models is they just want to learn. The models just want to learn.” And again, sometimes there are these one sentences, these then cones, that you hear them and you’re like, “Ah, that explains everything. That explains a thousand things that I’ve seen.” And then ever after, I had this visualization in my head of you optimize the models in the right way, you point the models in the right way, they just want to learn. They just want to solve the problem regardless of what the problem is.

> **译**：Dario Amodei：是的。我在 OpenAI 大约待了五年。在最后几年——我想大概是最后两年，我在那里担任研究副总裁。可能我和 Ilya Sutskever 是真正确立研究方向的人。在大约 2016 或 2017 年时，我开始真正相信、或者至少确信了规模假说，当时 Ilya 对我说过一句名言：“你需要明白关于这些模型的一点是，它们只是想学习。模型只是想学习。”同样，有时你会听到这样的一句话、这样的顿悟，听完之后你会觉得：“啊，这解释了一切。这解释了我所见过的上千个现象。”自那以后，我的脑海中就形成了一种直觉：只要你以正确的方式对模型进行优化，以正确的方式指引模型，它们就会渴望学习。无论问题是什么，它们都只想解决问题。

**Lex Fridman** [01:30:08](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=5408s)：So get out of their way, basically?

> **译**：Lex Fridman：所以基本上就是别去挡它们的道？

**Dario Amodei** [01:30:10](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=5410s)：Get out of their way. Yeah.

> **译**：Dario Amodei：别挡它们的道。是的。

**Lex Fridman** [01:30:11](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=5411s)：Okay.

> **译**：Lex Fridman：好的。

**Dario Amodei** [01:30:11](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=5411s)：Don’t impose your own ideas about how they should learn. And this was the same thing as Rich Sutton put out in the bitter lesson or Gwern put out in the scaling hypothesis. I think generally the dynamic was I got this kind of inspiration from Ilya and from others, folks like Alec Radford, who did the original GPT-1 and then ran really hard with it, me and my collaborators, on GPT-2, GPT-3, RL from Human Feedback, which was an attempt to kind of deal with the early safety and durability, things like debate and amplification, heavy on interpretability. So again, the combination of safety plus scaling. Probably 2018, 2019, 2020, those were kind of the years when myself and my collaborators, probably many of whom became co-founders of Anthropic, kind of really had a vision and drove the direction.

> **译**：Dario Amodei：不要把你自己关于它们应该如何学习的想法强加给它们。这和 Rich Sutton 发表的《苦涩的教训》或 Gwern 提出的规模假说是同一个道理。我认为总体上的动力是，我从 Ilya 和其他人那里获得了这种灵感，比如 Alec Radford（他开发了最初的 GPT-1，随后对其进行了大力推进），以及我和我的合作者们在 GPT-2、GPT-3、人类反馈强化学习（RLHF）上的工作——这是一种试图应对早期安全性和稳健性问题的尝试，比如辩论和放大机制，并且高度重视可解释性。因此，这再次体现了安全与规模化的结合。大概在 2018、2019、2020 年，那几年我和我的合作者们——其中很多人后来成为了 Anthropic 的联合创始人——真正有了愿景并推动了这一方向。

**Lex Fridman** [01:31:11](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=5471s)：Why’d you leave? Why’d you decide to leave?

> **译**：Lex Fridman: 你为什么离开？你为什么决定离开？

**Dario Amodei** [01:31:13](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=5473s)：Yeah, so look, I’m going to put things this way and I think it ties to the race to the top, which is in my time at OpenAI, what I come to see as I’d come to appreciate the scaling hypothesis and as I’d come to appreciate kind of the importance of safety along with the scaling hypothesis. The first one I think OpenAI was getting on board with. The second one in a way had always been part of OpenAI’s messaging. But over many years of the time that I spent there, I think I had a particular vision of how we should handle these things, how we should be brought out in the world, the kind of principles that the organization should have. And look, there were many, many discussions about should the company do this, should the company do that? There’s a bunch of misinformation out there.

> **译**：Dario Amodei：是的，你看，我这样说吧，我认为这与向上的竞争（race to the top）息息相关。在我在 OpenAI 的这段时间里，随着我开始理解规模假说，以及随着我开始认识到在规模假说之外安全性的重要性——第一点我认为 OpenAI 正在逐渐认同，而第二点在某种程度上一直是 OpenAI 传达的信息的一部分。但在我在那里度过的多年时间里，我想我对我们应该如何处理这些事情、应该如何将它们带入世界、组织应该具备什么样的原则，有着自己独特的愿景。你看，当时有过非常非常多的讨论，关于公司应该这样做还是那样做？外面有很多不实的信息。

[01:32:07](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=5527s) People say we left because we didn’t like the deal with Microsoft. False. Although, it was like a lot of discussion, a lot of questions about exactly how we do the deal with Microsoft. We left because we didn’t like commercialization. That’s not true. We built GPD-3, which was the model that was commercialized. I was involved in commercialization. It’s more, again, about how do you do it? Civilization is going down this path to very powerful AI. What’s the way to do it? That is cautious, straightforward, honest, that builds trust in the organization and in individuals. How do we get from here to there and how do we have a real vision for how to get it right? How can safety not just be something we say because it helps with recruiting. And I think at the end of the day, if you have a vision for that, forget about anyone else’s vision.

> **译**：人们说我们离开是因为我们不喜欢与微软的交易。假的。尽管当时确实有很多关于如何与微软进行这笔交易的讨论和疑问。我们离开是因为我们不喜欢商业化。那不是真的。我们构建了 GPT-3，这就是那个被商业化的模型。我参与了商业化过程。更确切地说，还是那个问题：你该如何去做？人类文明正在通往超级强大 AI 的道路上。正确的方法是什么？那是一种谨慎、坦率、诚实、能够在组织和个人之间建立信任的方法。我们如何从这里走到那里，我们如何拥有一个真正正确的愿景？如何让安全不仅仅是我们为了有助于招聘而挂在嘴边的一句话？我想归根结底，如果你有这样一个愿景，就别去管别人的愿景是什么。我不想谈论任何其他人的愿景。如果你有关于如何做到这一点的愿景，你应该去把它实现。试图去和别人的愿景争论是极其没有产出的。你可能会觉得他们做得不对，你可能会觉得他们不诚实。谁知道呢？也许你是对的，也许不是。但你应该做的是，带上一些你信任的人，一起出发，把你们的愿景变成现实。如果你们的愿景足够引人注目，如果你能让它吸引人——结合伦理与市场，如果你能把公司建成一个人们渴望加入的地方，在维持生态系统地位的同时采取人们认为合理的行为方式，如果你做到了这一点，人们就会模仿它。

[01:33:01](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=5581s) I don’t want to talk about anyone else’s vision. If you have a vision for how to do it, you should go off and you should do that vision. It is incredibly unproductive to try and argue with someone else’s vision. You might think they’re not doing it the right way. You might think they’re dishonest. Who knows? Maybe you’re right, maybe you’re not. But what you should do is you should take some people you trust and you should go off together and you should make your vision happen. And if your vision is compelling, if you can make it appeal to people, some combination of ethically in the market, if you can make a company that’s a place people want to join, that engages in practices that people think are reasonable while managing to maintain its position in the ecosystem at the same time, if you do that, people will copy it.

> **译**：Lex Fridman：确实如此。

[01:33:52](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=5632s) And the fact that you are doing it, especially the fact that you’re doing it better than they are, causes them to change their behavior in a much more compelling way than if they’re your boss and you’re arguing with them. I don’t know how to be any more specific about it than that, but I think it’s generally very unproductive to try and get someone else’s vision to look like your vision. It’s much more productive to go off and do a clean experiment and say, “This is our vision, this is how we’re going to do things. Your choice is you can ignore us, you can reject what we’re doing or you can start to become more like us.” And imitation is the sincerest form of flattery. And that plays out in the behavior of customers, that plays out in the behavior of the public, that plays out in the behavior of where people choose to work. And again, at the end, it’s not about one company winning or another company winning.

> **译**：而且正是因为你在这样做，特别是你做得比他们更好，这促使他们以一种比他们是你的老板而你却在和他们争论时更有说服力的方式来改变他们的行为。我不知道该如何更具体地解释这一点，但我认为，试图让别人的愿景看起来像你的愿景通常是非常没有成效的。更有成效的做法是去进行一个干净的实验，并说：“这就是我们的愿景，这就是我们做事的方式。你的选择是你可以忽视我们，你可以拒绝我们正在做的事情，或者你可以开始变得更像我们。”而模仿是最高形式的谄媚。这体现在客户的行为中，体现在公众的行为中，体现在人们选择在哪里工作的行为中。再说一次，归根结底，这关乎的不是某一家公司的胜利，也不是另一家公司的胜利。

[01:34:48](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=5688s) If we or another company are engaging in some practice that people find genuinely appealing, and I want it to be in substance, not just an appearance and I think researchers are sophisticated and they look at substance, and then other companies start copying that practice and they win because they copied that practice. That’s great. That’s success. That’s like the race to the top. It doesn’t matter who wins in the end as long as everyone is copying everyone else’s good practices. One way I think of it is the thing we’re all afraid of is the race to the bottom and the race to the bottom doesn’t matter who wins because we all lose. In the most extreme world, we make this autonomous AI that the robots enslave us or whatever. That’s half joking, but that is the most extreme thing that could happen. Then it doesn’t matter which company was ahead. If instead you create a race to the top where people are competing to engage in good practices, then at the end of the day, it doesn’t matter who ends up winning, it doesn’t even matter who started the race to the top.

> **译**：如果我们或其他公司正在从事某些人们真正觉得有吸引力的实践——我希望它是实质性的，而不仅仅是表面文章，而且我认为研究人员是成熟老练的，他们会看重实质——然后其他公司开始效仿这种实践，并且因为效仿了这种实践而获胜。那太棒了。这就是成功。这就好比是一场向上的竞争。最后谁赢并不重要，只要每个人都在效仿彼此的良好实践。我考虑这个问题的一个方式是，我们所有人都害怕的是向下的竞争，而在向下的竞争中，谁赢并不重要，因为我们都会输。在最极端的全景下，我们创造出了让机器人奴役我们的这种自主人工智能，诸如此类。这虽然带有半开玩笑的成分可能发生的最极端情况。到那时，哪家公司处于领先地位就根本不重要了。相反，如果你创造了一场向上的竞争，人们在其中竞相采取良好的实践，那么到头来，谁最终赢了并不重要，甚至是谁发起这场向上的竞争也不重要。

[01:35:57](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=5757s) The point isn’t to be virtuous, the point is to get the system into a better equilibrium than it was before. And individual companies can play some role in doing this. Individual companies can help to start it, can help to accelerate it. And frankly, I think individuals at other companies have done this as well. The individuals that when we put out an RSP react by pushing harder to get something similar done at other companies, sometimes other companies do something that’s we’re like, “Oh, it’s a good practice. We think that’s good. We should adopt it too.” The only difference is I think we try to be more forward leaning. We try and adopt more of these practices first and adopt them more quickly when others invent them. But I think this dynamic is what we should be pointing at and that I think it abstracts away the question of which company’s winning, who trusts who. I think all these questions of drama are profoundly uninteresting and the thing that matters is the ecosystem that we all operate in and how to make that ecosystem better because that constrains all the players.

> **译**：重点不是去标榜高尚，重点是让系统进入一个比以前更好的平衡状态。而个别公司可以在其中发挥一定的作用。个别公司可以帮助启动它，可以帮助加速它。坦白说，我认为其他公司的个人也做到了这一点。当我们发布 RSP（负责任扩展政策）时，那些通过更加努力地推动在其他公司实现类似目标的个人——有时其他公司做了一些事情，我们会觉得：“哦，这是一个好的实践。我们认为这很好。我们也应该采用它。”唯一的不同在于，我认为我们尝试着更加积极进取。当别人发明了这些实践时，我们尝试率先采用更多这样的实践，并且采用得更快。但我认为这种动态正是我们应该关注的，我认为它抽象掉了哪家公司在赢、谁信任谁的问题。我认为所有这些关于戏剧性的问题都极其无趣，真正重要的是我们大家都在其中运营的生态系统，以及如何让这个生态系统变得更好，因为这会约束所有的参与者。

**Lex Fridman** [01:37:06](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=5826s)：And so Anthropic is this kind of clean experiment built on a foundation of what concretely AI safety should look like?

> **译**：Lex Fridman：所以 Anthropic 就是这样一种建立在“人工智能安全具体应该是什么样”的基础之上的干净实验？

**Dario Amodei** [01:37:13](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=5833s)：Well, look, I’m sure we’ve made plenty of mistakes along the way. The perfect organization doesn’t exist. It has to deal with the imperfection of a thousand employees. It has to deal with the imperfection of our leaders, including me. It has to deal with the imperfection of the people we’ve put to oversee the imperfection of the leaders like the board and the long-term benefit trust. It’s all a set of imperfect people trying to aim imperfectly at some ideal that will never perfectly be achieved. That’s what you sign up for. That’s what it will always be.

> **译**：Dario Amodei：嗯，听着，我确信我们在这一路上犯了许多错误。完美的组织是不存在的。它必须应对一千名员工的不完美，它必须应对我们领导者的不完美（包括我），它必须应对我们安排来监督领导者不完美的人的不完美（比如董事会和长期利益信托）。这一切都是一组不完美的人，试图不完美地瞄准某种永远无法完美实现的目标。这就是你所选择接受的。这就是它永远的样子。

[01:37:45](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=5865s) But imperfect doesn’t mean you just give up. There’s better and there’s worse. And hopefully, we can do well enough that we can begin to build some practices that the whole industry engages in. And then my guess is that multiple of these companies will be successful. Anthropic will be successful. These other companies, like ones I’ve been at the past, will also be successful. And some will be more successful than others. That’s less important than, again, that we align the incentives of the industry. And that happens partly through the race to the top, partly through things like RSP, partly through, again, selected surgical regulation.

> **译**：但并不完美并不意味着你就此放弃。有更好的，也有更糟的。希望我们能做得足够好，从而开始建立一些整个行业都能参与的实践。然后我的猜测是，这些公司中的多家都会取得成功。Anthropic 会成功。其他公司——比如我过去呆过的地方——也会成功。有些会比另一些更成功。这并不像我们再次让行业的激励机制保持一致那样重要，而这部分是通过向上的竞争、部分是通过诸如 RSP 之类的机制、部分是通过再次进行有针对性的精细监管来实现的。

## Hiring a great team

<figure>
  <img src="assets/studio-1.jpg" alt="Lex Fridman Podcast #452 · 访谈中段现场画面（Dario Amodei（Anthropic 联合创始人兼 CEO） / Amanda Askell（Anthropic 对齐微调与性格训练负责人） / Chris Olah（Anthropic 联合创始人、机械可解释性奠基人））">
  <figcaption>现场实景：<strong>Lex Fridman Podcast #452 · 访谈中段现场画面（Dario Amodei（Anthropic 联合创始人兼 CEO） / Amanda Askell（Anthropic 对齐微调与性格训练负责人） / Chris Olah（Anthropic 联合创始人、机械可解释性奠基人））</strong></figcaption>
</figure>

**Lex Fridman** [01:38:25](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=5905s)：You said talent density beats talent mass, so can you explain that? Can you expand on that?

> **译**：Lex Fridman：你说过“人才密度胜过人才体量”，所以你能解释一下吗？你能展开谈谈吗？

**Dario Amodei** [01:38:25](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=5905s)：Yeah.

> **译**：Dario Amodei：可以。

**Lex Fridman** [01:38:31](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=5911s)：Can you just talk about what it takes to build a great team of AI researchers and engineers?

> **译**：Lex Fridman：你能谈谈打造一支优秀的人工智能研究人员和工程师团队需要具备什么条件吗？

**Dario Amodei** [01:38:37](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=5917s)：This is one of these statements that’s more true every month. Every month I see this statement as more true than I did the month before. So if I were to do a thought experiment, let’s say you have a team of 100 people that are super smart, motivated and aligned with the mission and that’s your company. Or you can have a team of a thousand people where 200 people are super smart, super aligned with the mission and then 800 people are, let’s just say you pick 800 random big tech employees, which would you rather have? The talent mass is greater in the group of a thousand people. You have even a larger number of incredibly talented, incredibly aligned, incredibly smart people. But the issue is just that if every time someone super talented looks around, they see someone else super talented and super dedicated, that sets the tone for everything. That sets the tone for everyone is super inspired to work at the same place. Everyone trusts everyone else.

> **译**：Dario Amodei：这是那种每个月都变得越来越正确的陈述之一。每个月我都发现这个陈述比前一个月更加正确。所以如果要做一个思想实验，假设你有一支由 100 人组成的团队，他们超级聪明、充满动力并且与使命保持高度一致，这就是你的公司。或者你可以拥有一支由一千人组成的团队，其中 200 人超级聪明、与使命高度一致，然后另外 800 人是——比方说你随便挑选 800 名大型科技公司的员工，你更愿意要哪一个？在一千人的群体中，人才的体量更大。你拥有数量甚至更多、极其才华横溢、极其志同道合、极其聪明的人。但问题在于，如果每当某位超级天才环顾四周时，他们看到的都是另一个超级天才且极其敬业的人，这就会为一切定下基调。这为每个人都受到极大启发而在同一个地方工作定下了基调。每个人都信任其他人。

[01:39:42](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=5982s) If you have a thousand or 10,000 people and things have really regressed, you are not able to do selection and you’re choosing random people, what happens is then you need to put a lot of processes and a lot of guardrails in place just because people don’t fully trust each other or you have to adjudicate political battles. There are so many things that slow down the org’s ability to operate. And so we’re nearly a thousand people and we’ve tried to make it so that as large a fraction of those thousand people as possible are super talented, super skilled, it’s one of the reasons we’ve slowed down hiring a lot in the last few months. We grew from 300 to 800, I believe, I think in the first seven, eight months of the year and now we’ve slowed down. The last three months, we went from 800 to 900, 950, something like that. Don’t quote me on the exact numbers, but I think there’s an inflection point around a thousand and we want to be much more careful how we grow.

> **译**：如果你有一千人或一万人，而情况确实退化了，你无法进行筛选，只能随机挑选人员，那么会发生什么呢？结果就是你需要建立大量的流程和护栏，仅仅是因为人们并不完全互相信任，或者你必须去裁决政治斗争。有太多事情会拖慢组织运营的能力。因此，我们现在将近千人，并且我们一直在努力做到让这近千人中的尽可能大比例的人都超级有才华、超级熟练，这也是我们在过去几个月里大幅放慢招聘速度的原因之一。我相信我们在今年前七八个月里从 300 人增长到了 800 人，而现在我们放慢了脚步。在过去的三个月里，我们从 800 人增长到了 900 人、950 人左右。不要拿确切的数字来引述我，但我认为在 1000 人左右有一个拐点，我们希望在如何增长方面变得更加谨慎。

[01:40:42](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=6042s) Early on and now as well, we’ve hired a lot of physicists. Theoretical physicists can learn things really fast. Even more recently, as we’ve continued to hire that, we’ve really had a high bar on both the research side and the software engineering side, have hired a lot of senior people, including folks who used to be at other companies in this space, and we’ve just continued to be very selective. It’s very easy to go from a hundred to a thousand, a thousand to 10,000 without paying attention to making sure everyone has a unified purpose. It’s so powerful. If your company consists of a lot of different fiefdoms that all want to do their own thing, they’re all optimizing for their own thing, it’s very hard to get anything done. But if everyone sees the broader purpose of the company, if there’s trust and there’s dedication to doing the right thing, that is a superpower. That in itself I think can overcome almost every other disadvantage.

> **译**：早期是这样，现在也是如此，我们招聘了大量的物理学家。理论物理学家能够非常快地学习东西。更近一些时候，随着我们继续进行这类招聘，我们在研究端和软件工程端都设定了极高的标准，招聘了许多资深人士，包括以前在这个领域的其他公司待过的人，并且我们一直保持着极高的选择性。要在不注意确保每个人都有统一目标的情况下，从一百人发展到一千人，再从一千人发展到一万人，是非常容易的。如果你的公司由许多不同的、都想做自己事情的领地（小山头）组成，他们都在为自己的事情进行优化，那么要完成任何事情都极其困难。但是，如果每个人都能看到公司更广泛的宗旨，如果存在信任并致力于做正确的事情，那就是一种超能力。我认为这本身就能克服几乎所有的其他劣势。

**Lex Fridman** [01:41:41](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=6101s)：And to Steve Jobs, A players. A players want to look around and see other A players is another way of saying that.

> **译**：Lex Fridman：用史蒂夫·乔布斯的话说，A 级人才。A 级人才希望环顾四周时看到其他 A 级人才，换句话说就是这样。

**Dario Amodei** [01:41:42](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=6102s)：Correct.

> **译**：Dario Amodei：完全正确。

**Lex Fridman** [01:41:48](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=6108s)：I don’t know what that is about human nature, but it is demotivating to see people who are not obsessively driving towards a singular mission. And it is on the flip side of that, super motivating to see that. It’s interesting. What’s it take to be a great AI researcher or engineer from everything you’ve seen from working with so many amazing people?

> **译**：Lex Fridman：我不知道人类天性里究竟是怎么回事，但看到那些没有狂热追求单一使命的人，会让人觉得缺乏动力。而从反面来看，看到那种狂热则超级有动力。这很有意思。从你与这么多优秀共事者的经历来看，成为一名伟大的AI研究员或工程师需要具备什么？

**Dario Amodei** [01:42:09](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=6129s)：Yeah. I think the number one quality, especially on the research side, but really both, is open mindedness. Sounds easy to be open-minded, right? You’re just like, “Oh, I’m open to anything.” But if I think about my own early history in this scaling hypothesis, I was seeing the same data others were seeing. I don’t think I was a better programmer or better at coming up with research ideas than any of the hundreds of people that I worked with. In some ways, I was worse. I’ve never precise programming of finding the bug, writing the GPU kernels. I could point you to a hundred people here who are better at that than I am.

> **译**：Dario Amodei：是的。我认为最核心的品质——尤其是在研究方面，但实际上两方面皆然——就是开放的心态。保持开放的心态听起来很简单，对吧？你可能会觉得，“哦，我对任何事都持开放态度。”但如果回想我自己在扩展假说（scaling hypothesis）早期的经历，我当时看到的也是别人都在看的数据。我不认为自己比曾和我共事数百人中的任何一个更擅长编程，或更能想出研究点子。在某些方面，我甚至更糟。我从来不擅长精准编程来寻找Bug、编写GPU内核。我可以给你指出这里有一百个人在这方面比我强。

[01:42:53](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=6173s) But the thing that I think I did have that was different was that I was just willing to look at something with new eyes. People said, “Oh, we don’t have the right algorithms yet. We haven’t come up with the right way to do things.” And I was just like, “Oh, I don’t know. This neural net has 30 million parameters. What if we gave it 50 million instead? Let’s plot some graphs.” That basic scientific mindset of like, “Oh man,” I see some variable that I could change. What happens when it changes? Let’s try these different things and create a graph. For even, this was the simplest thing in the world, change the number of, this wasn’t PhD level experimental design, this was simple and stupid. Anyone could have done this if you just told them that it was important. It’s also not hard to understand. You didn’t need to be brilliant to come up with this.

> **译**：但我认为自己确实具备而有所不同的地方在于，我愿意用崭新的目光去看待事物。当时人们说，“哦，我们还没有正确的算法。我们还没找到做事的方法。”而我当时的想法是，“哦，我不知道。这个神经网络有3000万个参数。如果我们把它改成5000万会怎样？让我们画一些图表来看看。”那种基本的科学思维——“天哪，我看到了一个可以改变的变量。改变它之后会发生什么？让我们尝试这些不同的东西并画出图表。”哪怕这在当时是世界上最简单的事情，它也绝对不是博士级别的实验设计，而是既简单又愚蠢。只要你告诉别人这很重要，任何人都可以做到。它也并不难理解，你不需要绝顶聪明就能想出这一点。

[01:43:54](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=6234s) But you put the two things together and some tiny number of people, some single digit number of people have driven forward the whole field by realizing this. And it’s often like that. If you look back at the discoveries in history, they’re often like that. And so this open-mindedness and this willingness to see with new eyes that often comes from being newer to the field, often experience is a disadvantage for this, that is the most important thing. It’s very hard to look for and test for, but I think it’s the most important thing because when you find something, some really new way of thinking about things, when you have the initiative to do that, it’s absolutely transformative.

> **译**：但当你把这两点结合起来，极少数的人——个位数的人——通过意识到这一点，推动了整个领域向前发展。历史上的许多发现往往也是这样的。因此，这种开放的心态和用全新眼光看待事物的意愿（这种意愿往往源于对该领域比较陌生，经验在这个时候往往反而是个劣势），这是最重要的事情。这很难去寻找和测试，但我认为它是最重要的，因为当你发现某些东西、某种真正全新的思考方式时，当你拥有去付诸行动的进取心时，那绝对是颠覆性的。

**Lex Fridman** [01:44:34](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=6274s)：And also be able to do kind of rapid experimentation and, in the face of that, be open-minded and curious and looking at the data with these fresh eyes and seeing what is it that it’s actually saying. That applies in mechanistic interpretability.

> **译**：Lex Fridman：并且还要能够进行某种快速实验，在此过程中保持开放的心态和好奇心，用这些崭新的目光审视数据，看看它实际上在传达什么。这同样适用于机械可解释性。

**Dario Amodei** [01:44:46](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=6286s)：It’s another example of this. Some of the early work and mechanistic interpretability so simple, it’s just no one thought to care about this question before.

> **译**：Dario Amodei：这又是另一个例子。机械可解释性中的某些早期工作是如此简单，以至于在此之前根本没有人想到要去关心这个问题。

**Lex Fridman** [01:44:56](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=6296s)：You said what it takes to be a great AI researcher. Can we rewind the clock back, what advice would you give to people interested in AI? They’re young, looking…

> **译**：Lex Fridman：你刚才讲了成为伟大AI研究员的条件。我们可以把时钟拨回过去，对于那些对AI感兴趣的人，你有什么建议？他们还年轻，正在展望……

[01:45:00](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=6300s) What advice would you give to people interested in AI? They’re young. Looking forward to how can I make an impact on the world?

> **译**：对于那些对AI感兴趣、正值青春年少的人，你有什么建议？他们正期待着如何才能对世界产生影响。

**Dario Amodei** [01:45:06](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=6306s)：I think my number one piece of advice is to just start playing with the models. Actually, I worry a little, this seems like obvious advice now. I think three years ago it wasn’t obvious and people started by, “Oh, let me read the latest reinforcement learning paper.” And you should do that as well, but now with wider availability of models and APIs, people are doing this more. But, I think just experiential knowledge. These models are new artifacts that no one really understands and so getting experience playing with them. I would also say again, in line with the do something new, think in some new direction, there are all these things that haven’t been explored. For example, mechanistic interpretability is still very new. It’s probably better to work on that than it is to work on new model architectures, because it’s more popular than it was before. There are probably 100 people working on it, but there aren’t like 10,000 people working on it.

> **译**：Dario Amodei：我认为我给出的第一条建议就是开始动手玩这些模型。其实我稍微有点担心，这现在听起来像是显而易见的建议。但在三年前，这并不是显而易见的，当时人们的起点是：“哦，让我去读读最新的强化学习论文。”当然你理应也去读读，但现在随着模型和API的普及，人们更多地在这样做了。不过，我认为亲身体验的知识至关重要。这些模型是没人真正理解的全新人工制品，因此通过游玩和使用它们来获得经验非常关键。我也要再次强调，顺应“去做新事物、向某个新方向思考”这一思路，还有很多从未被探索过的领域。例如，机械可解释性仍然非常新。做这个可能比做新的模型架构更好，因为它虽然比以前更受关注了——大概有100人在做，但还远远没有达到10,000人在做的地步。

[01:46:07](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=6367s) And it’s just this fertile area for study. There’s so much low-hanging fruit, you can just walk by and you can pick things. For whatever reason, people aren’t interested in it enough. I think there are some things around long horizon learning and long horizon tasks, where there’s a lot to be done. I think evaluations, we’re still very early in our ability to study evaluations, particularly for dynamic systems acting in the world. I think there’s some stuff around multi-agent. Skate where the puck is going is my advice, and you don’t have to be brilliant to think of it. All the things that are going to be exciting in five years, people even mention them as conventional wisdom, but it’s just somehow there’s this barrier that people don’t double down as much as they could, or they’re afraid to do something that’s not the popular thing. I don’t know why it happens, but getting over that barrier, that’s my number one piece of advice.

> **译**：这只是一片充满沃土的研究领域。有那么多触手可及的低垂果实，你走过去就能随手摘取。不管出于什么原因，人们对它的兴趣还不够。我认为在长视野学习（long horizon learning）和长视野任务周围还有很多事情可做。我认为在评估（evaluations）方面，我们在研究评估的能力上仍处于非常早期的阶段，特别是针对在现实世界中采取行动的动态系统。我认为围绕多智能体（multi-agent）也有很多东西可做。“滑向冰球将要到达的地方”（Skate where the puck is going）是我的建议，而且你不需要绝顶聪明就能想到这一点。所有在五年内会让人兴奋的事情，人们甚至已经把它们作为常识提及，但不知为何存在着这样一道屏障：人们没有像本可以做到的那样去全力加码，或者他们害怕去做那些非大众化的事情。我不知道为什么会这样，但跨越这道屏障，就是我的头号建议。

## Post-training

**Lex Fridman** [01:47:14](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=6434s)：Let’s talk if we could a bit about post-training. So it seems that the modern post-training recipe has a little bit of everything. So supervised fine-tuning, RLHF, the constitutional AI with RLAIF-

> **译**：Lex Fridman：如果我们能聊聊后训练（post-training），那就太好了。现代后训练的配方似乎包罗万象。比如监督微调（SFT）、RLHF、带有RLAIF的宪法AI——

**Dario Amodei** [01:47:32](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=6452s)：Best acronym.

> **译**：Dario Amodei：最棒的缩写。

**Lex Fridman** [01:47:33](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=6453s)：It’s the, again, that naming thing. And then synthetic data. Seems like a lot of synthetic data, or at least trying to figure out ways to have high quality synthetic data. So if this is a secret sauce that makes Anthropic clause so incredible, how much of the magic is in the pre-training? How much of it is in the post-training?

> **译**：Lex Fridman：这又回到了命名这回事上。然后是合成数据。似乎有大量的合成数据，或者至少在努力寻找获取高质量合成数据的方法。所以，如果这是让Anthropic的Claude如此不可思议的秘密酱料，那么其中的魔法究竟有多少在预训练中？又有多少在后训练中？

**Dario Amodei** [01:47:54](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=6474s)：Yeah. So first of all, we’re not perfectly able to measure that ourselves. When you see some great character ability, sometimes it’s hard to tell whether it came from pre-training or post-training. We developed ways to try and distinguish between those two, but they’re not perfect. The second thing I would say is, when there is an advantage and I think we’ve been pretty good in general at RL, perhaps the best, although I don’t know, I don’t see what goes on inside other companies. Usually it isn’t, “Oh my God, we have this secret magic method that others don’t have.” Usually it’s like, “Well, we got better at the infrastructure so we could run it for longer,” or, “We were able to get higher quality data,” or, “We were able to filter our data better, or “We were able to combine these methods and practice.”

> **译**：Dario Amodei：是的。首先，我们自己也无法完美地衡量这一点。当你看到某种出色的性格或能力时，有时很难分辨它是来自预训练还是后训练。我们开发了一些方法来尝试区分这两者，但它们并不完美。我要说的第二点是，当存在优势时——我认为我们在RL方面总体上一直相当不错，也许是最好的，尽管我不知道，我也看不到其他公司内部在发生什么——通常情况并不是“天哪，我们掌握了别人没有的秘密魔法方法”。通常情况是：“嗯，我们的基础设施变得更好了，所以我们可以运行更长时间了”，或者“我们能够获得更高质量的数据”，或者“我们能够更好地过滤数据”，或者“我们能够将这些方法在实践中结合起来”。

[01:48:41](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=6521s) It’s usually some boring matter of practice and trade craft. So when I think about how to do something special in terms of how we train these models both, but even more so I really think of it a little more, again, as designing airplanes or cars. It’s not just like, “Oh, man. I have the blueprint.” Maybe that makes you make the next airplane. But there’s some cultural trade craft of how we think about the design process that I think is more important than any particular gizmo we’re able to invent.

> **译**：这通常只是一些枯燥的实践和工艺技巧问题。因此，当我思考如何在训练这些模型的两方面都做到特别时，甚至更进一步，我其实更倾向于再次把它比作设计飞机或汽车。不仅仅是“天哪，我有蓝图了”。也许那能让你造出下一架飞机。但其中存在一种关于我们如何思考设计过程的文化工艺，我认为这比我们能够发明的任何特定小发明都更重要。

**Lex Fridman** [01:49:17](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=6557s)：Okay. Well, let me ask you about specific techniques. So first on RLHF, what do you think, just zooming out intuition, almost philosophy … Why do you think RLHF works so well?

> **译**：Lex Fridman：好的。那么，让我问你关于具体技术的问题。首先关于RLHF，从宏观直觉甚至哲学的角度来看……你认为为什么RLHF能取得如此显著的成效？

**Dario Amodei** [01:49:28](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=6568s)：If I go back to the scaling hypothesis, one of the ways to skate the scaling hypothesis is, if you train for X and you throw enough compute at it, then you get X. And so RLHF is good at doing what humans want the model to do, or at least to state it more precisely doing what humans who look at the model for a brief period of time and consider different possible responses, what they prefer as the response, which is not perfect from both the safety and capabilities perspective, in that humans are often not able to perfectly identify what the model wants and what humans want in the moment may not be what they want in the long term.

> **译**：Dario Amodei：如果我们回到缩放假设（scaling hypothesis），顺应缩放假设的方法之一是：如果你以 X 的规模进行训练，并且投入足够的算力，你就会得到 X。因此，RLHF 很擅长让模型做人类希望它做的事情，或者更准确地说，让模型做那些短时间观察模型并权衡不同可能回应的人类所偏好的回应。从安全性和能力的角度来看，这并不完美，因为人类往往无法完美识别模型真正想要什么，而且人类在当下想要的，可能并不是他们长远想要的。

[01:50:05](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=6605s) So there’s a lot of subtlety there, but the models are good at producing what the humans in some shallow sense want. And it actually turns out that you don’t even have to throw that much compute at it, because of another thing, which is this thing about a strong pre-trained model being halfway to anywhere. So once you have the pre-trained model, you have all the representations you need to get the model where you want it to go.

> **译**：所以这里面有很多微妙之处，但模型确实擅长在某种浅显的意义上产出人类想要的东西。而且事实证明，你甚至不需要投入那么多的算力，因为还有另一个因素，那就是一个强力的预训练模型已经完成了任何任务的一半。因此，一旦你有了一个预训练模型，你就拥有了将模型引导至你所期望的目标所需的所有表征。

**Lex Fridman** [01:50:32](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=6632s)：So do you think RLHF makes the model smarter, or just appear smarter to the humans?

> **译**：Lex Fridman：那你认为 RLHF 是让模型变得更聪明了，还是只是让它在人类面前显得更聪明？

**Dario Amodei** [01:50:41](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=6641s)：I don’t think it makes the model smarter. I don’t think it just makes the model appear smarter. It’s like RLHF bridges the gap between the human and the model. I could have something really smart that can’t communicate at all. We all know people like this, people who are really smart but can’t understand what they’re saying. So I think RLHF just bridges that gap. I think it’s not the only kind of RL we do. It’s not the only kind of RL that will happen in the future. I think RL has the potential to make models smarter, to make them reason better, to make them operate better, to make them develop new skills even. And perhaps that could be done even in some cases with human feedback. But, the kind of RLHF we do today mostly doesn’t do that yet, although we’re very quickly starting to be able to.

> **译**：Dario Amodei：我不认为它让模型变得更聪明了，我也不认为它只是让模型显得更聪明。这就像 RLHF 架起了人类与模型之间的桥梁。我可能拥有一个非常聪明但完全无法交流的实体。我们都认识这样的人，他们非常聪明，但别人无法听懂他们在说什么。所以我认为 RLHF 只是搭起了这座桥梁。我认为这不是我们所做的唯一一种强化学习，也不是未来唯一会出现的强化学习。我认为强化学习有潜力让模型变得更聪明、让它们的推理更好、让它们的运作更顺畅、甚至让它们开发出新的技能。也许在某些情况下，这甚至可以通过人类反馈来完成。但是，我们今天所做的这种 RLHF 在很大程度上还做不到这一点，尽管我们正以极快的速度开始具备这种能力。

**Lex Fridman** [01:51:30](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=6690s)：But if you look at the metric of helpfulness, it increases that?

> **译**：Lex Fridman：但如果你从“有用性”（helpfulness）这一指标来看，它确实提升了这一点吗？

**Dario Amodei** [01:51:36](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=6696s)：Yes. It also increases, what was this word in Leopold’s essay, “unhobbling,” where basically the models are hobbled and then you do various trainings to them to unhobble them. So I like that word, because it’s a rare word. So I think RLHF unhobbles the models in some ways. And then there are other ways where that model hasn’t yet been unhobbled and needs to unhobble.

> **译**：Dario Amodei：是的。它还提升了——Leopold 的文章里用的是哪个词来着？——“解除束缚”（unhobbling），也就是基本上模型原本是被束缚（hobbled）的，然后你对它们进行各种训练来解除这些束缚。我很喜欢这个词，因为这是一个很罕见的词。所以我觉得 RLHF 在某些方面解除了模型的束缚。而在另一些方面，模型尚未完全解开束缚，还需要进一步解除。

**Lex Fridman** [01:51:58](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=6718s)：If you can say in terms of cost, is pre-training the most expensive thing? Or is post-training creep up to that?

> **译**：Lex Fridman：如果从成本的角度来讲，预训练是最昂贵的环节吗？还是说后训练（post-training）的成本正在逼近它？

**Dario Amodei** [01:52:05](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=6725s)：At the present moment, it is still the case that pre-training is the majority of the cost. I don’t know what to expect in the future, but I could certainly anticipate a future where post-training is the majority of the cost.

> **译**：Dario Amodei：目前而言，预训练仍然占了成本的大头。我不知道未来会怎样，但我完全可以预见这样一个未来：后训练将成为成本的大头。

**Lex Fridman** [01:52:16](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=6736s)：In that future you anticipate, would it be the humans or the AI that’s the costly thing for the post-training?

> **译**：Lex Fridman: 在你所预期的那个未来里，后训练中成本高昂的主要是人类还是 AI？

**Dario Amodei** [01:52:22](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=6742s)：I don’t think you can scale up humans enough to get high quality. Any kind of method that relies on humans and uses a large amount of compute, it’s going to have to rely on some scaled supervision method, like debate or iterated amplification or something like that.

> **译**：Dario Amodei：我认为你无法通过扩充人类规模来获得高质量。任何依赖人类且消耗大量算力的方法，都必须依赖某种规模化监督方法，比如辩论（debate）或迭代放大（iterated amplification）之类的方法。

## Constitutional AI

**Lex Fridman** [01:52:39](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=6759s)：So on that super interesting set of ideas around constitutional AI, can you describe what it is as first detailed in December 2022 paper and beyond that. What is it?

> **译**：Lex Fridman：那么，围绕宪法式 AI（constitutional AI）这一组非常有趣的想法，你能描述一下它是什么吗？正如 2022 年 12 月的那篇论文及其之后所详细阐述的那样。它究竟是什么？

**Dario Amodei** [01:52:53](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=6773s)：Yes. So this was from two years ago. The basic idea is, so we describe what RLHF is. You have a model and you just sample from it twice. It spits out two possible responses, and you’re like, “Human, which responses do you like better?” Or another variant of it is, “Rate this response on a scale of one to seven.” So that’s hard because you need to scale up human interaction and it’s very implicit. I don’t have a sense of what I want the model to do. I just have a sense of what this average of 1,000 humans wants the model to do. So two ideas. One is, could the AI system itself decide which response is better? Could you show the AI system these two responses and ask which response is better? And then second, well, what criterion should the AI use?

> **译**：Dario Amodei：好的。这是两年前提出的。其基本思路是——我们先回顾一下什么是 RLHF。你有一个模型，然后从它那里进行两次采样。它吐出两个可能的回答，然后你问：“人类，你更喜欢哪个回答？”或者它的另一个变体是：“请在一到七分的范围内给这个回答打分。”这很难，因为你需要扩大人类交互的规模，而且它是非常内隐的。我并没有一种清晰的感觉说我究竟想让模型做什么，我只有一种感觉——这 1,000 名人类的平均偏好是什么。所以这里有两个想法。一是，AI 系统本身能不能决定哪个回答更好？你能把这两个回答展示给 AI 系统，然后问它哪个回答更好吗？其次，AI 应该使用什么准则呢？

[01:53:43](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=6823s) And so then there’s this idea, you have a single document, a constitution if you will, that says, these are the principles the model should be using to respond. And the AI system reads those reads principles as well as reading the environment and the response. And it says, “Well, how good did the AI model do?” It’s basically a form of self-play. You’re training the model against itself. And so the AI gives the response and then you feed that back into what’s called the preference model, which in turn feeds the model to make it better. So you have this triangle of the AI, the preference model, and the improvement of the AI itself.

> **译**：然后就有了这样一个想法：你有一份单一的文件，如果你愿意的话，可以称之为“宪法”，它规定了模型在回应时应该遵循的原则。AI 系统既会阅读这些原则，也会阅读环境和回应。然后它会评估：“嗯，AI 模型表现得有多好？”这基本上是自我博弈（self-play）的一种形式。你是在让模型与自身进行对抗训练。AI 给出回应，然后你将该回应反馈给所谓的偏好模型（preference model），而偏好模型反过来又用来改进模型，使其变得更好。因此，你拥有这样一个铁三角：AI、偏好模型以及 AI 自身的改进。

**Lex Fridman** [01:54:22](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=6862s)：And we should say that in the constitution, the set of principles are human interpretable. They’re-

> **译**：Lex Fridman：我们应该指出，在宪法中，这套原则是人类可解释的。它们是——

**Dario Amodei** [01:54:27](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=6867s)：Yeah. Yeah. It’s something both the human and the AI system can read. So it has this nice translatability or symmetry. In practice, we both use a model constitution and we use RLHF and we use some of these other methods. So it’s turned into one tool in a toolkit, that both reduces the need for RLHF and increases the value we get from using each data point of RLHF. It also interacts in interesting ways with future reasoning type RL methods. So it’s one tool in the toolkit, but I think it is a very important tool.

> **译**：Dario Amodei：对，对。这是人类和 AI 系统都能阅读的东西。所以它具有很好的可翻译性或对称性。在实践中，我们既使用模型宪法，也使用 RLHF，同时还使用其他一些方法。因此，它已经演变成了工具箱中的一种工具，既减少了对 RLHF 的需求，又提高了我们从每一个 RLHF 数据点中获得的价值。它还与未来的推理型 RL 方法产生有趣的互动。所以它是工具箱中的一个工具，但我认为这是一个非常重要的工具。

**Lex Fridman** [01:55:05](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=6905s)：Well, it’s a compelling one to us humans. Thinking about the founding fathers and the founding of the United States. The natural question is who and how do you think it gets to define the constitution, the set of principles in the constitution?

> **译**：Lex Fridman：嗯，对我们人类来说，这是一个很有吸引力的概念。联想到美国的建国先父和美国的建国历程，一个自然而然的问题是：你认为是谁、以及如何去定义宪法、定义宪法中的这套原则？

**Dario Amodei** [01:55:20](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=6920s)：Yeah. So I’ll give a practical answer and a more abstract answer. I think the practical answer is look in practice, models get used by all kinds of different customers. And so you can have this idea where the model can have specialized rules or principles. We fine tune versions of models implicitly. We’ve talked about doing it explicitly having special principles that people can build into the models. So from a practical perspective, the answer can be very different from different people. A customer service agent behaves very differently from a lawyer and obeys different principles.

> **译**：Dario Amodei：好的。我会给出一个务实的回答和一个更抽象的回答。我认为务实的回答是，看，在实践中，模型会被各种各样不同的客户使用。因此你可以有这样一种理念：模型可以拥有专门的规则或原则。我们隐式地微调不同版本的模型。我们此前谈到过明确地制定特殊原则，让人们能够将其内置到模型中。因此，从实际角度来看，针对不同的人，答案可以大不相同。客服代理的行为方式与律师截然不同，并且必须遵守不同的原则。

[01:55:57](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=6957s) But, I think at the base of it, there are specific principles that models have to obey. I think a lot of them are things that people would agree with. Everyone agrees that we don’t want models to present these CBRN risks. I think we can go a little further and agree with some basic principles of democracy and the rule of law. Beyond that, it gets very uncertain and there our goal is generally for the models to be more neutral, to not espouse a particular point of view and more just be wise agents or advisors that will help you think things through and will present possible considerations. But don’t express strong or specific opinions.

> **译**：但是，我认为在其基础之上，有一些特定的原则是模型必须遵守的。我认为其中许多原则是人们会达成共识的。每个人都同意我们不希望模型带来 CBRN（化学、生物、放射性、核武器）风险。我认为我们可以再进一步，就民主和法治的一些基本原则达成共识。再往后，事情就变得非常不确定了，我们在那里的目标通常是让模型更加中立，不去信奉某个特定的观点，而是更多地充当明智的代理或顾问，帮助你把事情想透，并呈现出各种可能的考量因素——但不要表达强烈或具体的观点。

**Lex Fridman** [01:56:42](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=7002s)：OpenAI released a model spec where it clearly, concretely defines some of the goals of the model and specific examples like AB, how the model should behave. Do you find that interesting? By the way I should mention, I believe the brilliant John Schulman was a part of that. He’s now at Anthropic. Do you think this is a useful direction? Might Anthropic release a model spec as well?

> **译**：Lex Fridman：OpenAI 发布了一份模型规范（model spec），其中清晰、具体地定义了模型的一些目标以及具体示例，比如模型应该如何表现（AB 测试等）。你觉得这有趣吗？顺便提一下，我应该提到，杰出的 John Schulman 据我所知参与了那项工作。他现在在 Anthropic。你认为这是一个有用的方向吗？Anthropic 也会发布模型规范吗？

**Dario Amodei** [01:57:05](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=7025s)：Yeah. So I think that’s a pretty useful direction. Again, it has a lot in common with constitutional AI. So again, another example of a race to the top. We have something that we think a better and more responsible way of doing things. It’s also a competitive advantage. Then others discover that it has advantages and then start to do that thing. We then no longer have the competitive advantage, but it’s good from the perspective that now everyone has adopted a positive practice that others were not adopting. And so our response to that is, “Well, looks like we need a new competitive advantage in order to keep driving this race upwards.” So that’s how I generally feel about that. I also think every implementation of these things is different. So there were some things in the model spec that were not in constitutional AI, and so we can always adopt those things or at least learn from them. So again, I think this is an example of the positive dynamic that I think we should all want the field to have.

> **译**：达里奥·阿莫代伊：对。所以我觉得这是一个相当有用的方向。再说一次，它和宪法式 AI（constitutional AI）有很多共同点。所以这又是推动向上竞争（race to the top）的一个例子。我们有了一种我们认为更好、更负责任的工作方式，它也是一种竞争优势。然后其他人发现它有优势，也开始那样做。于是我们不再拥有这种竞争优势，但从现在每个人都采纳了其他人以前没有采纳的积极实践的角度来看，这是一件好事。所以我们对此的反应是：“嗯，看起来我们需要一个新的竞争优势，以便继续推动这种向上竞争。”这就是我对此的总体看法。我也认为这些事物的每一次实现都是不同的。因此，模型规范（model spec）中有些内容是宪法式 AI 中没有的，所以我们总是可以采纳这些东西，或者至少向它们学习。因此，再次重申，我认为这是我们都希望该领域拥有的积极动态的一个例子。

## Machines of Loving Grace

**Lex Fridman** [01:58:06](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=7086s)：Let’s talk about the incredible essay Machines of Loving Grace. I recommend everybody read it. It’s a long one.

> **译**：莱克斯·弗里德曼：我们来谈谈那篇精彩的文章《仁爱机器》（Machines of Grace and Loving）。我建议每个人都读一读。这是一篇很长的文章。

**Dario Amodei** [01:58:12](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=7092s)：It is rather long.

> **译**：达里奥·阿莫代伊：确实相当长。

**Lex Fridman** [01:58:13](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=7093s)：Yeah. It’s really refreshing to read concrete ideas about what a positive future looks like. And you took a bold stance because it’s very possible that you might be wrong on the dates or the specific applications-

> **译**：莱克斯·弗里德曼：是的。读到关于积极未来是什么样子的具体想法，真的很令人耳目一新。而且你采取了一种大胆的立场，因为很有可能你在日期或具体应用上会犯错——

**Dario Amodei** [01:58:24](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=7104s)：Oh, yeah. I’m fully expecting to well, definitely be wrong about all the details. I might be just spectacularly wrong about the whole thing and people will laugh at me for years. That’s just how the future works.

> **译**：达里奥·阿莫代伊：哦，是的。我完全预料到、也绝对会把所有的细节都搞错。我甚至可能在整件事情上错得离谱，然后人们会嘲笑我好几年。未来就是这样运作的。

**Lex Fridman** [01:58:40](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=7120s)：So you provided a bunch of concrete positive impacts of AI and how exactly a super intelligent AI might accelerate the rate of breakthroughs in, for example, biology and chemistry, that would then lead to things like we cure most cancers, prevent all infectious disease, double the human lifespan and so on. So let’s talk about this essay first. Can you give a high-level vision of this essay? And what are the key takeaways that people have?

> **译**：莱克斯·弗里德曼：所以你列举了 AI 的一堆具体积极影响，以及超级智能 AI 将如何准确加速生物学和化学等领域的突破速度，从而带来治愈大多数癌症、预防所有传染病、将人类寿命延长一倍等等成果。我们先来谈谈这篇文章。你能对这篇文章的高层愿景做一个概述吗？人们能从中获得哪些关键要点？

**Dario Amodei** [01:59:08](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=7148s)：Yeah. I have spent a lot of time, and in Anthropic has spent a lot of effort on how do we address the risks of AI? How do we think about those risks? We’re trying to do a race to the top, what that requires us to build all these capabilities and the capabilities are cool. But, a big part of what we’re trying to do is address the risks. And the justification for that is like, well, all these positive things, the market is this very healthy organism. It’s going to produce all the positive things. The risks? I don’t know, we might mitigate them, we might not. And so we can have more impact by trying to mitigate the risks.

> **译**：达里奥·阿莫代伊：好的。我花了很多时间，Anthropic 也花了很多精力在：我们如何应对 AI 的风险？我们如何思考这些风险？我们正试图引发一场向上竞争，这需要我们构建所有这些能力，而且这些能力很酷。但是，我们试图做的一大重点是应对风险。这样做的理由就像是，所有这些积极的事情，市场是一个非常健康的有机体，它会产生所有积极的事情。至于风险呢？我不知道，我们可能会缓解它们，也可能不会。因此，通过努力缓解风险，我们可以产生更大的影响。

[01:59:46](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=7186s) But, I noticed that one flaw in that way of thinking, and it’s not a change in how seriously I take the risks. It’s maybe a change in how I talk about them, is that no matter how logical or rational, that line of reasoning that I just gave might be. If you only talk about risks, your brain only thinks about risks. And so, I think it’s actually very important to understand, what if things do go well? And the whole reason we’re trying to prevent these risks is not because we’re afraid of technology, not because we want to slow it down. It’s because if we can get to the other side of these risks, if we can run the gauntlet successfully, to put it in stark terms, then on the other side of the gauntlet are all these great things.

> **译**：但是，我注意到这种思考方式的一个缺陷——这并不是说我对风险的严肃态度有所改变，可能只是我谈论它们的方式有所改变——无论我刚才给出的那种推理逻辑多么严密或理性，如果你只谈论风险，你的大脑就只会去想风险。因此，我认为理解“如果事情进展顺利会怎样”其实非常重要；我们试图预防这些风险的全部原因，不是因为我们害怕技术，也不是因为我们想放慢它的脚步。而是因为如果我们能走到这些风险的另一边，如果我们能成功闯过难关——用直白的话来说——那么难关的另一边就是所有这些美好的事物。

[02:00:36](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=7236s) And these things are worth fighting for. And these things can really inspire people. And I think I imagine, because … Look, you have all these investors, all these VCs, all these AI companies talking about all the positive benefits of AI. But as you point out, it’s weird. There’s actually a dearth of really getting specific about it. There’s a lot of random people on Twitter posting these gleaming cities and this just vibe of grind, accelerate harder, kick out the … It’s just this very aggressive ideological. But then you’re like, “Well, what are you actually excited about?”

> **译**：这些事物是值得为之奋斗的，这些事物真的能激励人们。我想象，因为……你看，你有所有的投资者、所有的风险投资人、所有的 AI 公司都在谈论 AI 的所有积极好处。但正如你所指出的，这很奇怪。实际上缺乏真正具体的细节。有很多随机的人在 Twitter 上发布这些闪闪发光的城市，以及这种“打工人加油、更猛烈地加速、把……踢出去”的氛围——这只是一种非常激进的意识形态。但随后你会想：“好吧，你到底对什么感到兴奋？”

[02:01:17](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=7277s) And so, I figured that I think it would be interesting and valuable for someone who’s actually coming from the risk side to try and really make a try at explaining what the benefits are, both because I think it’s something we can all get behind and I want people to understand. I want them to really understand that this isn’t Doomers versus Accelerationists. This is that, if you have a true understanding of where things are going with AI, and maybe that’s the more important axis, AI is moving fast versus AI is not moving fast, then you really appreciate the benefits and you really want humanity or civilization to seize those benefits. But, you also get very serious about anything that could derail them.

> **译**：因此，我想，对于一个真正从风险侧走出来的人来说，尝试真正去解释这些好处是什么，既有趣又有价值，因为我认为这是我们都能支持的事情，而且我希望人们能够理解。我希望他们真正明白，这不是末日论者（Doomers）对阵加速主义者（Accelerationists）。这是因为，如果你对 AI 的发展方向有真正的理解——也许这是更重要的坐标轴：AI 发展迅速与 AI 发展不迅速——那么你就会真正欣赏这些好处，并且真正希望人类或文明抓住这些好处。但是，你也会对任何可能破坏这些好处的事情变得非常严肃。

**Lex Fridman** [02:02:09](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=7329s)：So I think the starting point is to talk about what this Powerful AI, which is the term you like to use, most of the world uses AGI, but you don’t like the term, because it’s basically has too much baggage, it’s become meaningless. It’s like we’re stuck with the terms whether we like them or not.

> **译**：莱克斯·弗里德曼：所以我觉得起点是谈谈这个“强大 AI”（Powerful AI），这是你喜欢用的词，世界上大多数人用的是 AGI，但你不喜欢这个词，因为它基本上有太多的历史包袱，已经变得毫无意义。这就好比不管我们喜欢与否，我们都被这些术语给困住了。

**Dario Amodei** [02:02:26](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=7346s)：Maybe we’re stuck with the terms and my efforts to change them are futile.

> **译**：达里奥·阿莫代伊：也许我们确实被这些术语困住了，我试图改变它们的努力是徒劳的。

**Lex Fridman** [02:02:29](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=7349s)：It’s admirable.

> **译**：莱克斯·弗里德曼：这令人钦佩。

**Dario Amodei** [02:02:29](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=7349s)：I’ll tell you what else I don’t … This is a pointless semantic point, but I keep talking about it-

> **译**：达里奥·阿莫代伊：我再告诉你一件我不……这是一个毫无意义的语义点，但我一直在谈论它——

**Lex Fridman** [02:02:35](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=7355s)：It’s back to naming again.

> **译**：莱克斯·弗里德曼：又绕回命名了。

**Dario Amodei** [02:02:36](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=7356s)：I’m just going to do it once more. I think it’s a little like, let’s say it was like 1995 and Moore’s law is making the computers faster. And for some reason there had been this verbal tick that everyone was like, “Well, someday we’re going to have supercomputers. And supercomputers are going to be able to do all these things that … Once we have supercomputers, we’ll be able to sequence the genome, we’ll be able to do other things.” And so. One, it’s true, the computers are getting faster and as they get faster, they’re going to be able to do all these great things. But there’s, there’s no discrete point at which you had a supercomputer and previous computers were no. “Supercomputer” is a term we use, but it’s a vague term to just describe computers that are faster than what we have today.

> **译**：达里奥·阿莫代伊：我再讲一次就好。我觉得这有点像，比方说那是 1995 年，摩尔定律正在让计算机变得更快。出于某种原因，当时有一个口头禅，大家都在说：“嗯，总有一天我们会拥有超级计算机。超级计算机将能够做所有这些事情……一旦我们有了超级计算机，我们将能够测序基因组，我们将能够做其他事情。”所以，一方面，这是真的，计算机越来越快，随着它们变快，它们将能够做所有这些伟大的事情。但是，并不存在一个离散的时间点，让你在这一刻拥有了超级计算机，而之前的计算机则不算。“超级计算机”是我们使用的一个词，但它是一个模糊的术语，只是用来描述比我们今天拥有的计算机更快的计算机。

[02:03:19](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=7399s) There’s no point at which you pass the threshold and you’re like, “Oh, my God! We’re doing a totally new type of computation and new … And so I feel that way about AGI. There’s just a smooth exponential. And if by AGI you mean AI is getting better and better, and gradually it’s going to do more and more of what humans do until it’s going to be smarter than humans, and then it’s going to get smarter even from there, then yes, I believe in AGI. But, if AGI is some discrete or separate thing, which is the way people often talk about it, then it’s a meaningless buzzword.

> **译**：没有任何一个点是你穿过了某个阈值，然后你会说：“哦，天哪！我们在进行一种完全新型的计算和新的……”所以对于 AGI，我也有这种感觉。这只是一个平滑的指数曲线。如果你的 AGI 指的是 AI 越来越好，并且它将逐渐做越来越多人类所做的事情，直到它比人类更聪明，然后从那里开始变得更加聪明，那么是的，我相信 AGI。但是，如果 AGI 是某种离散的或独立的事物——人们通常就是这样谈论它的——那么它就是一个毫无意义的流行词（buzzword）。

**Lex Fridman** [02:03:50](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=7430s)：To me, it’s just a platonic form of a powerful AI, exactly how you define it. You define it very nicely, so on the intelligence axis, it’s just on pure intelligence, it’s smarter than a Nobel Prize winner as you describe across most relevant disciplines. So okay, that’s just intelligence. So it’s both in creativity and be able to generate new ideas, all that kind of stuff in every discipline, Nobel Prize winner in their prime. It can use every modality, so this is self-explanatory, but just operate across all the modalities of the world.

> **译**：莱克斯·弗里德曼：对我来说，它只是强大 AI 的柏拉图式形式，完全就像你所定义的那样。你把它定义得很好，所以在智能坐标轴上，纯粹从智能来看，正如你所描述的那样，在大多数相关学科中，它都比处于全盛时期的诺贝尔奖得主更聪明。所以好吧，这只是智能。因此它既具备创造力、能够生成新想法，又在每个学科中都达到全盛时期诺贝尔奖得主的水平。它可以使用每一种模态，所以这是不言自明的，只需在世界的全模态中运作即可。

[02:04:28](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=7468s) It can go off for many hours, days and weeks to do tasks and do its own detailed planning and only ask you help when it’s needed. This is actually interesting. I think in the essay you said … Again, it’s a bet that it’s not going to be embodied, but it can control embodied tools. So it can control tools, robots, laboratory equipment., the resource used to train it can then be repurposed to run millions of copies of it, and each of those copies would be independent that could do their own independent work. So you can do the cloning of the intelligence systems.

> **译**：它能够连续运行好几个小时、几天甚至几周来执行任务并进行自己的详细规划，只有在需要时才会请求你的帮助。这其实很有意思。我想你在文章中说过……再次声明，这是一个押注，赌它不会具身化，但它能够控制具身化工具。因此它可以控制工具、机器人、实验室设备，用于训练它的资源随后可以被重新用于运行它的数百万个副本，并且其中每一个副本都将是独立的，能够进行各自独立的自主工作。所以你可以对智能系统进行克隆。

**Dario Amodei** [02:05:03](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=7503s)：Yeah. Yeah. You might imagine from outside the field that there’s only one of these, right? You’ve only made one. But the truth is that the scale up is very quick. We do this today,. We make a model, and then we deploy thousands, maybe tens of thousands of instances of it. I think by the time, certainly within two to three years, whether we have these super powerful AIs or not, clusters are going to get to the size where you’ll be able to deploy millions of these. And they’ll be faster than humans. And so, if your picture is, “Oh, we’ll have one and it’ll take a while to make them,” my point there was, no. Actually you have millions of them right away.

> **译**：Dario Amodei：是的。是的。你从局外人的角度可能会想象，这个领域里只有一个这样的模型，对吧？你只制造了一个。但事实是，规模化的速度非常快。我们今天就在这样做。我们制造一个模型，然后部署它的数千个、也许数万个实例。我认为到那时候——肯定在两到三年内——无论我们是否拥有这些超级强大的 AI，集群规模都将发展到能够让你部署数百万个这样的模型的程度。而且它们的速度会比人类更快。所以，如果你的设想是“哦，我们将拥有一个，而且制作它们需要一段时间”，我当时的观点是，不。实际上你马上就会拥有数百万个。

**Lex Fridman** [02:05:37](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=7537s)：And in general they can learn and act 10 to 100 times faster than humans. So that’s a really nice definition of powerful AI. Okay, so that. But, you also write that, “Clearly such an entity would be capable of solving very difficult problems very fast, but it is not trivial to figure out how fast. Two “extreme” positions both seem false to me.” So the singularity is on the one extreme and the opposite and the other extreme. Can you describe each of the extremes?

> **译**：Lex Fridman：而且总的来说，它们的学习和行动速度可以比人类快 10 到 100 倍。所以这是一个对强大 AI 非常不错的定义。好的，就是这样。但是，你也写道：“显然，这样一个实体将能够以极快的速度解决非常困难的问题，但要弄清楚究竟有多快并不是一件简单的事。两个‘极端’立场在我看来似乎都是错误的。”因此，奇点是一个极端，而另一个极端则是对立面。你能描述一下这两个极端吗？

**Dario Amodei** [02:06:05](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=7565s)：Yeah.

> **译**：Dario Amodei：可以。

**Lex Fridman** [02:06:06](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=7566s)：So why?

> **译**：Lex Fridman：那为什么呢？

**Dario Amodei** [02:06:06](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=7566s)：So yeah. Let’s describe the extreme. So one extreme would be, “Well, look. If we look at evolutionary history like there was this big acceleration, where for hundreds of thousands of years we just had single-celled organisms, and then we had mammals, and then we had apes. And then that quickly turned to humans. Humans quickly built industrial civilization.” And so, this is going to keep speeding up and there’s no ceiling at the human level. Once models get much, much smarter than humans, they’ll get really good at building the next models. And if you write down a simple differential equation, like this is an exponential … And so what’s going to happen is that models will build faster models. Models will build faster models. And those models will build nanobots that can take over the world and produce much more energy than you could produce otherwise. And so, if you just kind of solve this abstract differential equation, then like five days after we build the first AI that’s more powerful than humans, then the world will be filled with these AIs in every possible technology that could be invented, like will be invented.

> **译**：Dario Amodei：所以，是的。让我们来描述一下这个极端。其中一个极端会是：“好吧，你看。如果我们回顾进化史，就会发现这里曾有过一次巨大的加速：在数十万年的时间里，我们只有单细胞生物，然后我们有了哺乳动物，然后有了类人猿。紧接着迅速演化出人类。人类很快就建立起了工业文明。”因此，这种情况将继续加速，并且在人类水平上没有上限。一旦模型变得比人类聪明得多，它们就会非常擅长构建下一个模型。如果你写下一个简单的微分方程，比如这是一个指数级……那么将会发生的是，模型将构建更快的模型。模型将构建更快的模型。而这些模型将构建能够接管世界的纳米机器人，并产生比你通过其他方式所能产生的多得多的能量。因此，如果你只是求解这个抽象的微分方程，那么在我们建造第一个比人类更强大的 AI 之后的五天左右，世界就会被这些 AI 所充满，所有可能被发明的技术都将被发明出来。

[02:07:12](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=7632s) I’m caricaturing this a little bit, but I think that’s one extreme. And the reason that I think that’s not the case is that, one, I think they just neglect the laws of physics. It’s only possible to do things so fast in the physical world. Some of those loops go through producing faster hardware. It takes a long time to produce faster hardware. Things take a long time. There’s this issue of complexity. I think no matter how smart you are, people talk about, “Oh, we can make models of biological systems that’ll do everything the biological systems … ” Look, I think computational modeling can do a lot. I did a lot of computational modeling when I worked in biology. But just there are a lot of things that you can’t predict how … They’re complex enough that just iterating, just running the experiment is going to beat any modeling, no matter how smart the system doing the modeling is.

> **译**：我对此稍作了夸张，但我认为这就是其中一个极端。我认为事实并非如此的原因在于，第一，我认为它们忽视了物理定律。在物理世界中，事情的进行速度是有限度的。其中一些循环需要通过生产更快的硬件来实现。生产更快的硬件需要很长时间。事情需要很长时间。这里存在复杂性问题。我认为无论你有多聪明，人们都在谈论，“哦，我们可以制造生物系统的模型，它们将做生物系统所做的一切……”听着，我认为计算建模可以做到很多事情。我以前在生物学工作时做过大量的计算建模。但只是有许多事情你无法预测它们的运作方式……它们足够复杂，以至于仅仅通过迭代、仅仅去运行实验，就会胜过任何建模，无论进行建模的系统有多聪明。

**Lex Fridman** [02:08:08](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=7688s)：Well, even if it’s not interacting with the physical world, just the modeling is going to be hard?

> **译**：Lex Fridman：嗯，即使它不与物理世界交互，仅仅是建模也会很困难吗？

**Dario Amodei** [02:08:12](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=7692s)：Yeah. Well, the modeling is going to be hard and getting the model to match the physical world is going to be

> **译**：Dario Amodei：是的。嗯，建模会很困难，而且让模型去匹配物理世界也会很困难。

**Lex Fridman** [02:08:18](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=7698s)：All right. So it does have to interact with the physical world to verify.

> **译**：Lex Fridman：好吧。所以它确实必须与物理世界进行交互来进行验证。

**Dario Amodei** [02:08:21](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=7701s)：But you just look at even the simplest problems. I think I talk about The Three-Body Problem or simple chaotic prediction, or predicting the economy. It’s really hard to predict the economy two years out. Maybe the case is humans can predict what’s going to happen in the economy next quarter, or they can’t really do that. Maybe a AI that’s a zillion times smarter can only predict it out a year or something, instead of … You have these exponential increase in computer intelligence for linear increase in ability to predict. Same with again, like biological molecules interacting. You don’t know what’s going to happen when you perturb a complex system. You can find simple parts in it, if you’re smarter, you’re better at finding these simple parts. And then I think human institutions, human institutions are really difficult. It’s been a hard to get people.

> **译**：Dario Amodei：但你甚至可以看看最简单的问题。我想我谈到了三体问题或简单的混沌预测，或者预测经济。预测两年后的经济真的很困难。也许情况是，人类可以预测经济下一个季度会发生什么，或者他们其实也做不到。也许一个聪明亿万倍的 AI 也只能预测到一年左右，而不是……你在计算智能上获得指数级增长，换来的却是预测能力呈线性增长。同样，就像生物分子相互作用一样。当你扰动一个复杂系统时，你不知道会发生什么。如果你更聪明，你可以在其中找到简单的部分，你就会更擅长找到这些简单的部分。然后我认为人类机构，人类机构真的很困难。让人类接受……一直很不容易。

[02:09:22](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=7762s) I won’t give specific examples, but it’s been hard to get people to adopt even the technologies that we’ve developed, even ones where the case for their efficacy is very, very strong. People have concerns. They think things are conspiracy theories. It’s just been very difficult. It’s also been very difficult to get very simple things through the regulatory system. And I don’t want to disparage anyone who works in regulatory systems of any technology. There are hard they have to deal with. They have to save lives. But the system as a whole, I think makes some obvious trade-offs that are very far from maximizing human welfare. And so, if we bring AI systems into these human systems, often the level of intelligence may just not be the limiting factor. It just may be that it takes a long time to do something. Now, if the AI system circumvented all governments, if it just said, “I’m dictator of the world and I’m going to do whatever,” some of these things it could do.

> **译**：我不会举具体的例子，但要让人类接受哪怕是我们已经开发出的技术也很困难，甚至对那些其有效性证据非常非常强的技术也是如此。人们心存顾虑。他们认为事情是阴谋论。这实在太难了。要让非常简单的事情通过监管系统也非常困难。我不想贬低任何从事任何技术的监管系统工作的人。他们必须应对很艰难的局面。他们必须拯救生命。但我认为整个系统做出了一些明显的权衡，这些权衡与最大化人类福祉相去甚远。因此，如果我们把 AI 系统引入这些人类系统中，智力水平往往可能不是限制因素。真正限制因素可能只是做某事需要很长时间。现在，如果 AI 系统绕过了所有政府，如果它只是说：“我是世界的独裁者，我要随心所欲”，那么其中一些事情它是做得到的。

[02:10:33](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=7833s) Again, the things have to do with complexity. I still think a lot of things would take a while. I don’t think it helps that the AI systems can produce a lot of energy or go to the moon. Like some people in comments responded to the essay saying the AI system can produce a lot of energy and smarter AI systems. That’s missing the point. That kind of cycle doesn’t solve the key problems that I’m talking about here. So I think a bunch of people missed the point there. But even if it were completely unaligned and could get around all these human obstacles it would have trouble.

> **译**：再次强调，这些事情都与复杂性有关。我仍然认为很多事情都需要一段时间。AI 系统能够产生大量能量或去月亮上，对此并没有什么实质帮助。正如评论中的一些人在回应文章时所说的那样，AI 系统可以产生大量能量，而且会有更聪明的 AI 系统。这抓错了重点。这种循环并不能解决我在这里谈论的关键问题。所以我认为有一群人搞错了重点。但即使它完全不对齐并且能够绕过所有这些人类障碍，它也会遇到麻烦。

[02:11:04](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=7864s) But again, if you want this to be an AI system that doesn’t take over the world, that doesn’t destroy humanity, then basically it’s going to need to follow basic human laws. If we want to have an actually good world, we’re going to have to have an AI system that interacts with humans, not one that creates its own legal system, or disregards all the laws or all of that. So as inefficient as these processes are, we’re going to have to deal with them, because there needs to be some popular and democratic legitimacy in how these systems are rolled out. We can’t have a small group of people who are developing these systems say, “This is what’s best for everyone.” I think it’s wrong, and I think in practice it’s not going to work anyway. So you put all those things together and we’re not going change the world and upload everyone in five minutes. A, I don’t think it’s going to happen and B, to the extent that it could happen.,It’s not the way to lead to a good world. So that’s on one side.

> **译**：但话又说回来，如果你希望这是一个不接管世界、不毁灭人类的 AI 系统，那么基本上它就需要遵守人类的基本法律。如果我们想要拥有一个真正美好的世界，我们就必须拥有一个与人类进行交互的 AI 系统，而不是一个创造自己的法律体系或无视所有法律的系统。因此，尽管这些过程效率低下，我们也不得不去应对它们，因为这些系统如何推广需要有一定的群众和民主合法性。我们不能让一小群开发这些系统的人说：“这是对每个人最好的。”我认为这是不对的，而且我认为在实践中它也行不通。所以你把所有这些因素放在一起，我们不会在五分钟内改变世界并把所有人上传。A，我认为这不会发生；B，即使它可能发生，它也不是通往美好世界的途径。所以这就是其中一方面。

[02:12:07](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=7927s) On the other side, there’s another set of perspectives, which I have actually in some ways more sympathy for, which is, look, we’ve seen big productivity increases before. Economists are familiar with studying the productivity increases that came from the computer revolution and internet revolution. And generally those productivity increases were underwhelming. They were less than you might imagine. There was a quote from Robert Solow, “You see the computer revolution everywhere except the productivity statistics.” So why is this the case? People point to the structure of firms, the structure of enterprises, how slow it’s been to roll out our existing technology to very poor parts of the world, which I talk about in the essay. How do we get these technologies to the poorest parts of the world that are behind on cell phone technology, computers, medicine, let alone newfangled AI that hasn’t been invented yet.

> **译**：另一方面，还有一套我其实在某些方面更能产生共鸣的观点，即：看吧，我们以前也见过大幅度的生产力提升。经济学家们对研究计算机革命和互联网革命带来的生产力提升驾轻就熟。总的来说，这些生产力提升并没有那么惊艳，比你想象的要少。罗伯特·索洛（Robert Solow）曾有一句名言：“到处都能看到计算机革命，唯独在生产力统计数据中看不到。”那么为什么会这样呢？人们会指出企业的结构、企业的组织形式，以及将现有技术推广到世界上极度贫困的地区是多么缓慢——我在文章中也谈到了这一点。我们该如何将这些技术带到世界上最贫困的地区，他们在手机技术、计算机、医学方面都远远落后，更不用说那些尚未发明的崭新 AI 了。

[02:13:04](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=7984s) So you could have a perspective that’s like, “Well, this is amazing technically, but it’s all or nothing burger. I think Tyler Cowen who wrote something in response to my essay has that perspective. I think he thinks the radical change will happen eventually, but he thinks it’ll take 50 or 100 years. And you could have even more static perspectives on the whole thing. I think there’s some truth to it. I think the time scale is just too long and I can see it. I can actually see both sides with today’s AI. So a lot of our customers are large enterprises who are used to doing things a certain way. I’ve also seen it in talking to governments, right? Those are prototypical institutions, entities that are slow to change. But, the dynamic I see over and over again is yes, it takes a long time to move the ship. Yes. There’s a lot of resistance and lack of understanding.

> **译**：因此，你可能会持有这样一种观点：“嗯，这在技术上很了不起，但它要么全盘实现，要么毫无进展，等于是零。”我觉得写文章回应我的泰勒·库温（Tyler Cowen）就持有这种观点。我想他认为根本性的变革最终会发生，但他觉得这需要 50 到 100 年的时间。你甚至可以对整件事情持有更加静态的看法。我认为这里面有一定道理。我认为时间跨度确实太长了，我能理解这种看法。以当今的 AI 为例，我实际上能看到硬币的两面。我们的许多客户都是习惯于用特定方式做事的大型企业。我在与政府交流时也看到了这一点，对吧？那些都是典型的机构和实体，变革极其缓慢。但是，我一次又一次看到的动态是：是的，推动这艘大船航行需要很长时间；是的，存在着大量的阻力和缺乏理解。

[02:13:58](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=8038s) But, the thing that makes me feel that progress will in the end happen moderately fast, not incredibly fast, but moderately fast, is that you talk to … What I find is I find over and over again, again in large companies, even in governments which have been actually surprisingly forward leaning, you find two things that move things forward. One, you find a small fraction of people within a company, within a government, who really see the big picture, who see the whole scaling hypothesis, who understand where AI is going, or at least understand where it’s going within their industry. And there are a few people like that within the current US government who really see the whole picture. And those people see that this is the most important thing in the world until they agitate for it. And the thing they alone are not enough to succeed, because there are a small set of people within a large organization.

> **译**：然而，让我觉得进步最终会以适度快（而不是极快，但绝对是适度快）的速度发生的理由是，你与……我发现一次又一次地，甚至在大型公司里，甚至在那些实际上出乎意料地富有前瞻性的政府中，你会发现两股推动事物向前发展的力量。第一，你会发现公司内部、政府内部有一小部分人，他们真正看清了大局，看清了整个规模定律（scaling hypothesis），理解了 AI 的发展方向，或者至少理解了它在其行业内的发展方向。现今美国政府内部就有少数这样的人，他们真正看清了全局。这些人认为这是世界上最重要的事，直到他们为此奔走呼吁。但仅凭他们自己是不够的，因为他们在庞大组织中只占一小部分。

[02:14:51](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=8091s) But, as the technology starts to roll out, as it succeeds in some places in the folks who are most willing to adopt it, the specter of competition gives them a wind at their backs, because they can point within their large organization. They can say, “Look, these other guys are doing this.” One bank can say, “Look, this newfangled hedge fund is doing this thing. They’re going to eat our lunch.” In the US, we can say we’re afraid China’s going to get there before we are. And that combination, the specter of competition plus a few visionaries within these, the organizations that in many ways are sclerotic, you put those two things together and it actually makes something happen. It’s interesting. It’s a balanced fight between the two, because inertia is very powerful, but eventually over enough time, the innovative approach breaks through.

> **译**：但是，随着技术开始推广，随着它在那些最愿意采用它的群体中取得成功，竞争的幽灵将为他们提供顺风，因为他们可以在自己的庞大组织内部指出这一点。他们可以指出：“看，其他人在这么做。”一家银行可以说：“看，这个新奇的对冲基金在做这件事，他们要把我们的业务抢光了。”在美国，我们可以说我们担心中国会赶在我们前面。将这二者结合起来——竞争的幽灵，再加上这些在许多方面已经僵化的组织内部的少数有远见者——把这两件事结合起来，就能真正促成改变。这很有趣。这是两者之间一场势均力敌的较量，因为惯性非常强大，但最终经过足够长的时间，创新的方法终将实现突破。

[02:15:48](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=8148s) And I’ve seen that happen. I’ve seen the arc of that over and over again, and it’s like the barriers are there, the barriers to progress, the complexity, not knowing how to use the model, how to deploy them are there. And for a bit it seems like they’re going to last forever, change doesn’t happen. But, then eventually change happens and always comes from a few people. I felt the same way when I was an advocate of the scaling hypothesis within the AI field itself and others didn’t get it. It felt like no one would ever get it. Then it felt like we had a secret almost no one ever had. And then, a couple years later, everyone has the secret. And so, I think that’s how it’s going to go with deployment AI in the world. The barriers are going to fall apart gradually and then all at once.

> **译**：我亲眼见证了这一切的发生。我一次又一次地看到了这种发展的轨迹，障碍确实存在，比如进步的障碍、复杂性、不知道如何使用模型、如何部署它们。有一段时间，它们看起来会永远存在，变革根本不会发生。但是，变革最终还是发生了，并且总是由极少数人驱动的。当我在 AI 领域内部倡导规模定律而其他人并不理解时，我也曾有过同样的感受。当时感觉似乎永远不会有人理解。然后感觉我们掌握了一个几乎无人知晓的秘密。再过几年，每个人都知道了这个秘密。因此，我认为 AI 在世界上的部署也会以这种方式推进：各种障碍将逐渐瓦解，然后瞬间全面崩塌。

[02:16:35](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=8195s) And so, I think this is going to be more, and this is just an instinct. I could easily see how I’m wrong. I think it’s going to be more five or 10 years, as I say in the essay than it’s going to be 50 or 100 years. I also think it’s going to be five or 10 years more than it’s going to be five or 10 hours, because I’ve just seen how human systems work. And I think a lot of these people who write down these differential equations, who say AI is going to make more powerful AI, who can’t understand how it could possibly be the case that these things won’t change so fast. I think they don’t understand these things.

> **译**：所以，我认为这更可能需要 5 年或 10 年的时间——正如我在文章中所说的那样——而不是 50 年或 100 年。我也认为这更可能需要 5 年或 10 年，而不是 5 小时，因为我亲眼见证了人类系统的运作方式。我认为许多写下这些微分方程、断言 AI 将制造出更强大的 AI 却无法理解这些事物怎么可能不会如此迅速改变的人，他们根本不了解这些事情。

## AGI timeline

**Lex Fridman** [02:17:11](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=8231s)：So what to you is the timeline to where we achieve AGI, A.K.A. powerful AI, A.K.A. super useful AI?

> **译**：Lex Fridman：在你看来，实现 AGI（也就是强大的 AI、超级实用的 AI）的时间表是怎样的？

**Dario Amodei** [02:17:22](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=8242s)：I’m going to start calling it that.

> **译**：Dario Amodei：我以后要开始这么叫它了。

**Lex Fridman** [02:17:24](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=8244s)：It’s a debate about naming. On pure intelligence smarter than a Nobel Prize winner in every relevant discipline and all the things we’ve said. Modality, can go and do stuff on its own for days, weeks, and do biology experiments on its own in one … You know what? Let’s just stick to biology, because you sold me on the whole biology and health section. And that’s so exciting from just … I was getting giddy from a scientific perspective. It made me want to be a biologist.

> **译**：Lex Fridman：这是一个关于命名争论的问题。在纯粹智能方面，它在所有相关学科上都比诺贝尔奖得主更聪明，并且具备我们说过的一切。模态方面，它能够独自出去做几天、几周的工作，并独自进行生物学实验……你知道吗？我们还是局限在生物学吧，因为你成功说服了我接受整个生物学和健康部分。从单纯的……我从科学的角度感到兴奋不已，这让我甚至想成为一名生物学家。

**Dario Amodei** [02:17:56](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=8276s)：So no,. No. This was the feeling I had when I was writing it, that it’s like, this would be such a beautiful future if we can just make it happen. If we can just get the landmines out of the way and make it happen. There’s so much beauty and elegance and moral force behind it if we can just … And it’s something we should all be able to agree on. As much as we fight about all these political questions, is this something that could actually bring us together? But you were asking when will we get this?

> **译**：Dario Amodei：所以，不。不。我在写这段内容时的感受正是如此：如果我们能让它实现，这将是一个多么美好的未来；如果我们能扫清前方的地雷并让它成为现实。如果能做到这一点，其背后有着巨大的美感、优雅和道德力量……而且这应该是我们所有人都能达成共识的事情。尽管我们在所有这些政治问题上争执不休，但这会不会是能真正将我们凝聚在一起的事情呢？不过你刚刚问的是我们什么时候能实现这一点？

**Lex Fridman** [02:18:32](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=8312s)：When? When do you think? Just putting numbers on the table.

> **译**：Lex Fridman：什么时候？你觉得是什么时候？我们把具体数字摆到桌面上来。

**Dario Amodei** [02:18:36](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=8316s)：This is, of course, the thing I’ve been grappling with for many years, and I’m not at all confident. If I say 2026 or 2027, there will be a zillion people on Twitter who will be like, “AI CEO said 2026, 2020 … ” and it’ll be repeated for the next two years that this is definitely when I think it’s going to happen. So whoever’s exerting these clips will crop out the thing I just said and only say the thing I’m about to say. But I’ll just say it anyway-

> **译**：Dario Amodei：这当然是我多年来一直在苦苦思索的问题，我对此一点也没有把握。如果我说 2026 年或 2027 年，推特（Twitter）上就会有无数人说：“AI 公司的 CEO 说 2026 年、2020 年……”并且在接下来的两年里不断重复，断言这就是我笃定它会发生的时间。因此，无论谁剪辑这段音频，都会把我刚才说的话裁剪掉，只留下我接下来要说的话。不过我还是会说——

**Lex Fridman** [02:19:06](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=8346s)：Have fun with it.

> **译**：Lex Fridman：尽情发挥吧。

**Dario Amodei** [02:19:08](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=8348s)：So if you extrapolate the curves that we’ve had so far. Right? If you say, “Well, I don’t know. We’re starting to get to PhD level, and last year we were at undergraduate level and the year before we were at the level of a high school student.” Again, you can quibble with at what tasks and for what we’re still missing modalities, but those are being added. Computer use was added, like ImageEn was added, image generation has been added. And this is totally unscientific, but if you just eyeball the rate at which these capabilities are increasing, it does make you think that we’ll get there by 2026 or 2027. Again, lots of things could derail it. We could run out of data. We might not be able to scale clusters as much as we want. Maybe Taiwan gets blown up or something, and then we can’t produce as many GPUs as we want. So there are all-

> **译**：Dario Amodei：所以，如果你外推到目前为止我们所经历的曲线，对吧？如果你说：“嗯，我不知道。我们开始接近博士水平了，去年我们处于本科生水平，前年我们处于高中生水平。”同样，你可以在具体哪些任务上、我们还缺少哪些模态上挑剔，但这些模态正在被补齐。计算机使用能力被添加进来了，比如图像增强（ImageEnh）被添加了，图像生成也被添加了。这完全是不科学的，但如果你直观地估测这些能力增长的速度，确实会让人觉得我们在 2026 年或 2027 年就能实现目标。同样，很多事情都可能让它脱轨。我们可能会耗尽数据。我们可能无法像我们想要的那样扩展集群。也许台湾被炸毁了什么的，然后我们就无法生产那么多我们想要的 GPU。所以这里面有所有的——

[02:20:00](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=8400s) Then we can’t produce as many GPUs as we want. So there are all kinds of things that could derail the whole process. So I don’t fully believe the straight line extrapolation, but if you believe the straight line extrapolation, we’ll get there in 2026 or 2027. I think the most likely is that there are some mild delay relative to that. I don’t know what that delay is, but I think it could happen on schedule. I think there could be a mild delay. I think there are still worlds where it doesn’t happen in a hundred years. The number of those worlds is rapidly decreasing. We are rapidly running out of truly convincing blockers, truly compelling reasons why this will not happen in the next few years.

> **译**：然后我们就无法按需生产足够多的 GPU。所以，各种各样的事情都有可能让整个进程脱轨。因此，我并非完全笃信这种线性外推，但如果你相信线性外推，我们将在 2026 或 2027 年实现目标。我认为最可能的情况是，相比于那个时间点会有轻微的延迟。我不知道延迟会有多久，但我认为它完全可能按时发生，也可能会有轻微的延迟。而且我认为，仍然存在某种在一百年内都不会发生的可能性，但这种可能性的世界正在迅速减少。我们正迅速耗尽真正令人信服的阻碍因素，以及真正具说服力的理由来解释为什么这件事在未来几年内不会发生。

[02:20:39](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=8439s) There were a lot more in 2020, although my guess, my hunch at that time was that we’ll make it through all those blockers. So sitting as someone who has seen most of the blockers cleared out of the way, I suspect, my hunch, my suspicion is that the rest of them will not block us. But look, at the end of the day, I don’t want to represent this as a scientific prediction. People call them scaling laws. That’s a misnomer. Like Moore’s law is a misnomer. Moore’s laws, scaling laws, they’re not laws of the universe. They’re empirical regularities. I am going to bet in favor of them continuing, but I’m not certain of that.

> **译**：2020 年时这种阻碍要多得多，尽管我当时的猜测或直觉是，我们能够突破所有这些阻碍。因此，作为一个亲眼见证绝大多数阻碍被清除的人，我的直觉和预感是，剩下的阻碍也不会挡住我们的路。但话说回来，归根结底，我不希望把这当作一个科学预测。人们管这叫“规模定律”，其实是个名不副实的称呼，就像“摩尔定律”也是个名不副实的名词一样。摩尔定律、规模定律，它们并不是宇宙的物理定律，而只是经验规律。我愿意押注它们会继续适用，但我对此并没有绝对的把握。

**Lex Fridman** [02:21:15](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=8475s)：So you extensively described sort of the compressed 21st century, how AGI will help set forth a chain of breakthroughs in biology and medicine that help us in all these kinds of ways that I mentioned. What are the early steps it might do? And by the way, I asked Claude good questions to ask you and Claude told me to ask, what do you think is a typical day for a biologist working on AGI look like in this future?

> **译**：Lex Fridman：那么，你详细描述了某种被压缩的 21 世纪，即 AGI 将如何开启生物学和医学领域的突破连锁反应，以我刚才提到的各种方式帮助我们。它可能会采取哪些早期步骤？顺便问一句，我向 Claude 请教了应该问你什么问题，Claude 让我问你：在他看来，在这个未来里，一个从事 AGI 研究的生物学家典型的一天会是什么样的？

**Dario Amodei** [02:21:45](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=8505s)：Yeah, yeah.

> **译**：Dario Amodei：对，对。

**Lex Fridman** [02:21:46](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=8506s)：Claude is curious.

> **译**：Lex Fridman：Claude 很好奇。

**Dario Amodei** [02:21:48](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=8508s)：Well, let me start with your first questions and then I’ll answer that. Claude wants to know what’s in his future, right?

> **译**：Dario Amodei：好吧，我先回答你的前几个问题，然后再回答那个。Claude 想要知道他的未来是什么样的，对吧？

**Lex Fridman** [02:21:52](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=8512s)：Exactly.

> **译**：Lex Fridman：完全正确。

**Dario Amodei** [02:21:54](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=8514s)：Who am I going to be working with?

> **译**：Dario Amodei：我将和谁一起工作？

**Lex Fridman** [02:21:55](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=8515s)：Exactly.

> **译**：Lex Fridman：完全正确。

**Dario Amodei** [02:21:56](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=8516s)：So I think one of the things when I went hard on in the essay is let me go back to this idea of, because it’s really had an impact on me, this idea that within large organizations and systems, there end up being a few people or a few new ideas who cause things to go in a different direction than they would’ve before who kind of disproportionately affect the trajectory. There’s a bunch of the same thing going on, right? If you think about the health world, there’s like trillions of dollars to pay out Medicare and other health insurance and then the NIH is 100 billion. And then if I think of the few things that have really revolutionized anything, it could be encapsulated in a small fraction of that. And so when I think of where will AI have an impact, I’m like, “Can AI turn that small fraction into a much larger fraction and raise its quality?”

> **译**：Dario Amodei：所以我想，我在那篇长文中着重探讨的一个观点——因为这确实对我产生了深远影响——就是在大型组织和系统中，最终总会有那么少数几个人或几条新思想，让事情朝着不同于以往的方向发展，从而对整体发展轨迹产生不成比例的影响。这里面其实有着许多相通之处，对吧？如果你想想医疗健康领域，有数万亿美元用于支付联邦医疗保险（Medicare）和其他医疗保险，然后美国国立卫生研究院（NIH）的预算是 1000 亿美元。然而，如果我想想那些真正带来革命性改变的事物，它们只占其中极小的一小部分。因此，当我思考 AI 将在哪里产生影响时，我在想：“AI 能不能把这极小的一部分变成更大的一部分，并提升其质量呢？”

[02:22:49](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=8569s) And within biology, my experience within biology is that the biggest problem of biology is that you can’t see what’s going on. You have very little ability to see what’s going on and even less ability to change it, right? What you have is this. From this, you have to infer that there’s a bunch of cells that within each cell is 3 billion base pairs of DNA built according to a genetic code. And there are all these processes that are just going on without any ability of us on unaugmented humans to affect it. These cells are dividing. Most of the time that’s healthy, but sometimes that process goes wrong and that’s cancer. The cells are aging, your skin may change color, develops wrinkles as you age, and all of this is determined by these processes. All these proteins being produced, transported to various parts of the cells binding to each other.

> **译**：而在生物学领域，根据我的经验，生物学最大的问题在于你根本看不见里面正在发生什么。你几乎没有能力看清底层的运作，而想要改变它就更难了，对吧？你所拥有的就是这些表象。由此，你必须推断出有大量的细胞存在，而每个细胞内部都有 30 亿个根据遗传密码构建的 DNA 碱基对。所有这些生物过程都在进行，而我们这些未经过增强的人类却没有任何能力去干预它。这些细胞在分裂，大多数时候这是健康的，但有时这个过程会出错，这就成了癌症。细胞在衰老，随着年龄增长你的皮肤可能会变色、长出皱纹，这一切都是由这些过程决定的——所有的蛋白质都在被制造、被运输到细胞的各个部分并相互结合。

[02:23:50](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=8630s) And in our initial state about biology, we didn’t even know that these cells existed. We had to invent microscopes to observe the cells. We had to invent more powerful microscopes to see below the level of the cell to the level of molecules. We had to invent X-ray crystallography to see the DNA. We had to invent gene sequencing to read the DNA. Now we had to invent protein folding technology to predict how it would fold and how these things bind to each other. We had to invent various techniques for now we can edit the DNA as of with CRISPR as of the last 12 years. So the whole history of biology, a whole big part of the history is basically our ability to read and understand what’s going on and our ability to reach in and selectively change things. And my view is that there’s so much more we can still do there.

> **译**：在我们探索生物学的初期，我们甚至不知道这些细胞的存在。我们不得不发明显微镜来观察细胞；我们不得不发明更强大的显微镜，以便窥探细胞水平以下的分子世界；我们不得不发明 X 射线晶体学来观察 DNA；我们不得不发明基因测序来读取 DNA。现在，我们又不得不发明蛋白质折叠技术来预测它是如何折叠的以及这些物质是如何相互结合的。我们还发明了各种技术，比如在过去 12 年里利用 CRISPR 来编辑 DNA。因此，生物学的整个历史，其中很大一部分历史，本质上就是我们读取和理解底层运作的能力，以及我们深入其中并进行选择性改造的能力。而我的观点是，我们在那里依然大有可为。

[02:24:48](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=8688s) You can do CRISPR, but you can do it for your whole body. Let’s say I want to do it for one particular type of cell and I want the rate of targeting the wrong cell to be very low. That’s still a challenge. That’s still things people are working on. That’s what we might need for gene therapy for certain diseases. The reason I’m saying all of this, it goes beyond this to gene sequencing, to new types of nanomaterials for observing what’s going on inside cells, for antibody drug conjugates. The reason I’m saying all this is that this could be a leverage point for the AI systems, right? That the number of such inventions, it’s in the mid double digits or something, mid double digits, maybe low triple digits over the history of biology. Let’s say I have a million of these AIs like can they discover a thousand working together or can they discover thousands of these very quickly and does that provide a huge lever?

> **译**：你可以使用 CRISPR，但你可以针对全身进行改造。比方说，我想针对某一种特定类型的细胞进行改造，并且希望误伤错误细胞的概率非常低。这依然是一个挑战，依然是人们正在努力攻克的课题。这正是我们针对某些疾病进行基因疗法时所需要的。我之所以说这么多，是因为它不仅限于此，还延伸到了基因测序、用于观察细胞内部运作新型纳米材料，以及抗体偶联药物。我之所以说所有这些，是因为这可能会成为 AI 系统的一个强大杠杆，对吧？这类发明的数量在生物学历史上处于中等两位数，也许是刚过百位数的低三位数。假设我有一百万个这样的 AI——它们能通过协同合作发现一千个新事物吗？或者它们能非常迅速地发现数千个这样的成果？这是否会提供一个巨大的杠杆？

[02:25:45](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=8745s) Instead of trying to leverage two trillion a year we spend on Medicare or whatever, can we leverage the 1 billion a year that’s spent to discover but with much higher quality? And so what is it like being a scientist that works with an AI system? The way I think about it actually is, well, so I think in the early stages, the AIs are going to be like grad students. You’re going to give them a project. You’re going to say, “I’m the experienced biologist. I’ve set up the lab.” The biology professor or even the grad students themselves will say, “Here’s what you can do with an AI… AI system, I’d like to study this.” And the AI system, it has all the tools. It can look up all the literature to decide what to do. It can look at all the equipment. It can go to a website and say, “Hey, I’m going to go to Thermo Fisher or whatever the dominant lab equipment company is today. My time was Thermo Fisher.

> **译**：我们与其试图去撬动每年花在医疗保险等方面的 2 万亿美元，不如去撬动每年用于科学发现的 10 亿美元，但要以高得多的质量来完成？那么，与 AI 系统合作的科学家究竟是怎样的体验呢？我是这样思考的：嗯，我认为在早期阶段，AI 将类似于研究生。你会给它们分配一个项目，然后说：“我是经验丰富的生物学家，我已经搭建好了实验室。”生物学教授，甚至研究生自己都会说：“这是你可以利用 AI 系统做的事情，我想研究这个。”而 AI 系统拥有所有的工具。它可以查阅所有的文献来决定该做什么，它可以查看所有的设备，它可以登录一个网站说：“嘿，我要去 Thermo Fisher（赛默飞世尔）或者当今主流的实验室设备公司——在我那个时代是赛默飞世尔——订购这套新设备来做这个实验。”

[02:26:48](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=8808s) I’m going to order this new equipment to do this. I’m going to run my experiments. I’m going to write up a report about my experiments. I’m going to inspect the images for contamination. I’m going to decide what the next experiment is. I’m going to write some code and run a statistical analysis. All the things a grad student would do that’ll be a computer with an AI that the professor talks to every once in a while and it says, “This is what you’re going to do today.” The AI system comes to it with questions. When it’s necessary to run the lab equipment, it may be limited in some ways. It may have to hire a human lab assistant to do the experiment and explain how to do it or it could use advances in lab automation that are gradually being developed or have been developed over the last decade or so and will continue to be developed.

> **译**：我将运行我的实验，我将写一份关于我的实验的报告，我将检查图像是否存在污染，我将决定下一个实验该做什么，我将编写一些代码并运行统计分析。研究生会做的一切事情，都将由一个与教授进行不时交流的 AI 计算机来完成，AI 会对教授说：“这就是你今天要做的任务。”AI 系统会在遇到问题时主动向教授请教。当需要操作实验室设备时，它可能会在某些方面受到限制，它可能需要雇用一名人类实验室助手来执行实验并解释如何操作，或者它也可以利用近年来逐渐发展起来（或在过去十年左右已经发展起来并将在未来继续发展）的实验室自动化技术的最新进展。

[02:27:38](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=8858s) And so it’ll look like there’s a human professor and 1,000 AI grad students and if you go to one of these Nobel Prize winning biologists or so, you’ll say, “Okay, well, you had like 50 grad students. Well, now you have 1,000 and they’re smarter than you are by the way.” Then I think at some point it’ll flip around where the AI systems will be the PIs, will be the leaders, and they’ll be ordering humans or other AI systems around. So I think that’s how it’ll work on the research side.

> **译**：因此，看起来就像是一个人类教授带著一千个 AI 研究生。如果你去找某个诺贝尔奖生物学家之类的人，你会对他说：“好吧，你以前大概有 50 个研究生；现在你有了 1,000 个，而且顺便说一句，他们比你更聪明。”然后我认为在某个时间点情况会反过来，AI 系统将成为 PI（首席研究员）、成为领导者，它们会对人类或其他 AI 系统发号施令。所以我想这大概就是研究领域的发展方式。

**Lex Fridman** [02:28:06](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=8886s)：And there would be the inventors of a CRISPR type technology.

> **译**：Dario Amodei：我绝对坚信，强大的 IDE……那里有太多触手可及的低垂果实，以至于现在它仅仅像是你对模型说话、然后它回复你。但你看，我的意思是，IDE 擅长大量的静态分析，静态分析能实现太多的功能——许多甚至在不写代码的情况下就能找到的 bug。然后 IDE 擅长运行特定的事情、组织你的代码、测量单元测试的覆盖率。通过普通的 IDE，已经能够实现如此多的功能。现在你再加上诸如“模型现在可以编写代码并运行代码”这样的能力。我坚信，在未来一两年内，即使模型的质量没有提高，也会有巨大的机遇通过捕获一堆错误、为人们做大量繁重的工作来提升人们的生产力，而我们目前甚至还没触及皮毛。

**Dario Amodei** [02:28:08](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=8888s)：They would be the inventors of a CRISPR type technology. And then I think, as I say in the essay, we’ll want to turn, probably turning loose is the wrong term, but we’ll want to harness the AI systems to improve the clinical trial system as well. There’s some amount of this that’s regulatory, that’s a matter of societal decisions and that’ll be harder. But can we get better at predicting the results of clinical trials? Can we get better at statistical design so that clinical trials that used to require 5,000 people and therefore needed $100 million in a year to enroll them, now they need 500 people in two months to enroll them? That’s where we should start. And can we increase the success rate of clinical trials by doing things in animal trials that we used to do in clinical trials and doing things in simulations that we used to do in animal trials? Again, we won’t be able to simulate at all. AI is not God, but can we shift the curve substantially and radically? So I don’t know, that would be my picture.

> **译**：Dario Amodei：它们将成为 CRISPR 这类技术的发明者。然后我认为，就像我在文章中所说的那样，我们会希望把 AI 系统引导到——也许“放手任用”这个词不太准确——但我们会希望利用 AI 系统来改进临床试验系统。其中有一部分是监管问题，这是一个社会决策问题，这会更难。但我们能否更好地预测临床试验的结果？我们能否改进统计设计，使得以前需要 5,000 人、因此需要耗费 1 亿美元并在一年内完成招募的临床试验，现在只需要 500 人并在两个月内完成招募？这就是我们应该开始的地方。通过在动物试验中做我们以前在临床试验中做的事情，在模拟中做我们以前在动物试验中做的事情，我们能否提高临床试验的成功率？当然，我们不可能完全进行模拟，AI 不是万能的，但我们能否大幅、彻底地改变这条曲线？所以，我不知道，这就是我的设想。

**Lex Fridman** [02:29:15](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=8955s)：Doing in vitro and doing it. I mean you’re still slowed down. It still takes time, but you can do it much, much faster.

> **译**：Lex Fridman：进行体外实验以及诸如此类的操作。我的意思是，你的速度仍然会受到限制。这仍然需要时间，但你可以做得快得多、快得多。

**Dario Amodei** [02:29:21](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=8961s)：Yeah, yeah. Can we just one step at a time and can that add up to a lot of steps? Even though though we still need clinical trials, even though we still need laws, even though the FDA and other organizations will still not be perfect, can we just move everything in a positive direction and when you add up all those positive directions, do you get everything that was going to happen from here to 2100 instead happens from 2027 to 2032 or something?

> **译**：Dario Amodei：对，对。我们能否一步一个脚印，让这些步骤累积起来产生巨大的效果？尽管我们仍然需要临床试验，尽管我们仍然需要法律，尽管 FDA 和其他机构仍然不会完美，但我们能否将所有事情都朝积极的方向推进？当你把所有这些积极的方向累积起来时，你会不会发现，原本要从现在一直到 2100 年发生的事情，结果在 2027 年到 2032 年左右就全部发生了？

## Programming

**Lex Fridman** [02:29:46](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=8986s)：Another way that I think the world might be changing with AI even today, but moving towards this future of the powerful super useful AI is programming. So how do you see the nature of programming because it’s so intimate to the actual act of building AI. How do you see that changing for us humans?

> **译**：Lex Fridman：我觉得世界因 AI 而改变的另一个领域——甚至在今天就已经如此，并且正在走向这种强大、超级实用的 AI 未来——就是编程。那么，你如何看待编程的本质？因为它与构建 AI 的实际行动息息相关。你如何看待这对我们人类产生的影响？

**Dario Amodei** [02:30:09](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=9009s)：I think that’s going to be one of the areas that changes fastest for two reasons. One, programming is a skill that’s very close to the actual building of the AI. So the farther a skill is from the people who are building the AI, the longer it’s going to take to get disrupted by the AI. I truly believe that AI will disrupt agriculture. Maybe it already has in some ways, but that’s just very distant from the folks who are building AI, and so I think it’s going to take longer. But programming is the bread and butter of a large fraction of the employees who work at Anthropic and at the other companies, and so it’s going to happen fast. The other reason it’s going to happen fast is with programming, you close the loop both when you’re training the model and when you’re applying the model.

> **译**：Dario Amodei：我认为这会是变化最快的领域之一，原因有二。第一，编程是一项非常接近 AI 实际构建过程的技能。因此，一项技能距离构建 AI 的人越远，被 AI 颠覆所需的时间就越长。我坚信 AI 会颠覆农业，也许在某些方面它已经做到了，但这距离构建 AI 的人们非常遥远，所以我认为这需要更长的时间。但编程是 Anthropic 以及其他公司的很大一部分员工的饭碗，所以它会发生得很快。它会快速发生的另一个原因是，在编程中，无论是在训练模型时还是在应用模型时，你都形成了闭环。

[02:30:52](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=9052s) The idea that the model can write the code means that the model can then run the code and then see the results and interpret it back. And so it really has an ability unlike hardware, unlike biology, which we just discussed, the model has an ability to close the loop. And so I think those two things are going to lead to the model getting good at programming very fast. As I saw on typical real-world programming tasks, models have gone from 3% in January of this year to 50% in October of this year. So we’re on that S-curve where it’s going to start slowing down soon because you can only get to 100%. But I would guess that in another 10 months, we’ll probably get pretty close. We’ll be at least 90%. So again, I would guess, I don’t know how long it’ll take, but I would guess again, 2026, 2027 Twitter people who crop out these numbers and get rid of the caveats, I don’t know.

> **译**：模型能够编写代码这一事实，意味着模型随后可以运行代码，然后查看结果并进行解释。因此，与我们刚讨论过的硬件和生物学不同，模型确实具备闭环的能力。所以我想这两点将导致模型在编程方面变得非常快。正如我在典型的现实世界编程任务中所看到的，模型的胜率已经从今年 1 月的 3% 飙升至今年 10 月的 50%。所以我们正处于 S 形曲线上，它很快就会开始放缓，因为你最多只能达到 100%。但我猜在另外 10 个月里，我们大概会非常接近。我们至少会达到 90%。所以再次申明，我猜的，我不知道需要多长时间，但我再次猜测是 2026 年、2027 年——Twitter 上那些把这些数字截取下来并删掉前提条件的人，我不知道。

[02:31:53](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=9113s) I don’t like you, go away. I would guess that the kind of task that the vast majority of coders do, AI can probably, if we make the task very narrow, just write code, AI systems will be able to do that. Now that said, I think comparative advantage is powerful. We’ll find that when AIs can do 80% of a coder’s job, including most of it that’s literally write code with a given spec, we’ll find that the remaining parts of the job become more leveraged for humans, right? Humans, there’ll be more about high level system design or looking at the app and is it architected well and the design and UX aspects and eventually AI will be able to do those as well. That’s my vision of the powerful AI system. But I think for much longer than we might expect, we will see that small parts of the job that humans still do will expand to fill their entire job in order for the overall productivity to go up. That’s something we’ve seen. It used to be that writing and editing letters was very difficult and writing the print was difficult. Well, as soon as you had word processors and then computers and it became easy to produce work and easy to share it, then that became instant and all the focus was on the ideas. So this logic of comparative advantage that expands tiny parts of the tasks to large parts of the tasks and creates new tasks in order to expand productivity, I think that’s going to be the case.

> **译**：我才不管你们，走开。我猜，绝大多数程序员所从事的那类任务，如果我们将任务做得非常狭窄、仅仅是编写代码，AI 系统大概就能胜任。话虽如此，我认为比较优势非常强大。我们会发现，当 AI 能够完成程序员 80% 的工作（包括大部分按给定规范字面编写代码的工作）时，剩下的那部分工作对于人类来说将变得更具杠杆作用，对吧？人类将更多地参与高层系统设计、审视应用及其架构是否良好、以及设计和用户体验（UX）方面的工作，最终 AI 也将能够胜任这些工作。这就是我对强大 AI 系统的愿景。但我认为，在比我们预期长得多的时间里，我们会看到人类仍在从事的那些小部分工作将会扩大，以填满他们的全部工作时间，从而使整体生产力得以提升。这是我们曾经见过的现象。过去，撰写和编辑信件非常困难，打印文字也很困难。然而，一旦有了文字处理软件和计算机，产出工作和分享工作变得轻而易举，那么重点就全部转移到创意上了。因此，这种通过扩大微小任务、创造新任务来提升生产力的比较优势逻辑，我认为未来依然会如此。

[02:33:32](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=9212s) Again, someday AI will be better at everything and that logic won’t apply, and then humanity will have to think about how to collectively deal with that and we’re thinking about that every day and that’s another one of the grand problems to deal with aside from misuse and autonomy and we should take it very seriously. But I think in the near term, and maybe even in the medium term, medium term like 2, 3, 4 years, I expect that humans will continue to have a huge role and the nature of programming will change, but programming as a role, programming as a job will not change. It’ll just be less writing things line by line and it’ll be more macroscopic.

> **译**：当然，总有一天 AI 会在所有方面都表现得更好，这种逻辑将不再适用，到那时人类将不得不思考如何集体应对这一问题——我们每天都在思考这个问题，除了滥用和自主性之外，这是另一个需要应对的重大问题，我们应该极其严肃地对待它。但我认为在短期内，甚至在中期内（中期就像 2、3、4 年），我预计人类仍将发挥巨大的作用，编程的性质会改变，但作为角色的编程、作为工作的编程不会改变。它将不再是逐行编写代码，而是变得更加宏观。

**Lex Fridman** [02:34:10](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=9250s)：And I wonder what the future of IDEs looks like. So the tooling of interacting with AI systems, this is true for programming and also probably true for in other contexts like computer use, but maybe domain specific, like we mentioned biology, it probably needs its own tooling about how to be effective. And then programming needs its own tooling. Is Anthropic going to play in that space of also tooling potentially?

> **译**：Lex Fridman：我想知道 IDE 的未来会是什么样子。因此，与 AI 系统交互的工具，这不仅适用于编程，在计算机使用等其他场景中大概也是如此，但也可能是特定于领域的，就像我们提到的生物学一样，它可能需要自己的工具来提高效率。然后编程也需要它自己的工具。Anthropic 会涉足这种潜在的工具领域吗？

**Dario Amodei** [02:34:30](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=9270s)：I’m absolutely convinced that powerful IDEs, that there’s so much low-hanging fruit to be grabbed there that right now it’s just like you talk to the model and it talks back. But look, I mean IDEs are great at lots of static analysis of so much is possible with static analysis like many bugs you can find without even writing the code. Then IDEs are good for running particular things, organizing your code, measuring coverage of unit tests. There’s so much that’s been possible with a normal IDEs. Now you add something like, well, the model can now write code and run code. I am absolutely convinced that over the next year or two, even if the quality of the models didn’t improve, that there would be enormous opportunity to enhance people’s productivity by catching a bunch of mistakes, doing a bunch of grunt work for people, and that we haven’t even scratched the surface.

> **译**：Dario Amodei：我绝对坚信，功能强大的 IDE（集成开发环境）里有大量唾手可得的低垂果实等着去摘取——而现在的情况就像是，你跟模型对话，然后它回复你。但你看，我是说，IDE 非常擅长进行各种静态分析，静态分析能做的事情太多了，比如你甚至不需要编写代码就能发现许多 bug。接着，IDE 还很适合运行特定的程序、组织你的代码、测量单元测试的代码覆盖率。利用普通的 IDE，本来就能实现非常多的功能。现在你再加上诸如“模型现在能够编写代码并运行代码”这样的能力。我坚信，在未来的一两年里，即便模型的质量没有任何提升，也将有巨大的机遇来提升人们的生产力——通过捕获一堆错误、为人们干掉大量苦差事，而我们甚至才刚刚触及皮毛。

[02:35:33](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=9333s) Anthropic itself, I mean you can’t say no… It’s hard to say what will happen in the future. Currently, we’re not trying to make such IDEs ourself, rather we’re powering the companies like Cursor or Kognition or some of the other expo in the security space, others that I could mention as well that are building such things themselves on top of our API and our view has been let 1,000 flowers bloom. We don’t internally have the resources to try all these different things. Let’s let our customers try it and we will see who succeeds and maybe different customers will succeed in different ways. So I both think this is super promising and Anthropic isn’t eager to, at least right now, compete with all our companies in this space and maybe never.

> **译**：Anthropic 本身，我的意思是，你不能说不……很难说未来会发生什么。目前，我们并没有试图自己制作这样的 IDE，而是为 Cursor、Kognition 以及安全领域的其他一些公司提供支持，其他人我也能提到，他们正在我们的 API 之上构建这样的东西，我们的观点一直是让一千朵花盛开。我们内部没有资源去尝试所有这些不同的事情。让我们让客户去尝试，然后看看谁会成功，也许不同的客户会以不同的方式成功。所以我既认为这超级有前景，而 Anthropic 并不急于、至少现在不急于在这个领域与我们所有的公司竞争，也许永远不会。

**Lex Fridman** [02:36:27](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=9387s)：Yeah, it’s been interesting to watch Cursor try to integrate cloud successfully because it’s actually fascinating how many places it can help the programming experience. It’s not as trivial.

> **译**：Lex Fridman：是的，看着 Cursor 尝试成功集成云功能一直很有趣，因为看到它能在多少地方协助编程体验，实际上是非常迷人的。这并不是那么微不足道。

**Dario Amodei** [02:36:37](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=9397s)：It is really astounding. I feel like as a CEO, I don’t get to program that much, and I feel like if six months from now I go back, it’ll be completely unrecognizable to me.

> **译**：Dario Amodei：这真的很惊人。我觉得作为一个 CEO，我没有机会进行那么多编程，我觉得如果六个月后我回去，它对我来说将完全面目全非。

## Meaning of life

**Lex Fridman** [02:36:45](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=9405s)：Exactly. In this world with super powerful AI that’s increasingly automated, what’s the source of meaning for us humans? Work is a source of deep meaning for many of us. Where do we find the meaning?

> **译**：Lex Fridman：完全正确。在这个拥有日益自动化的超强大 AI 的世界里，我们人类意义的源泉是什么？对我们许多人来说，工作是深层意义的源泉。我们在哪里寻找意义？

**Dario Amodei** [02:37:01](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=9421s)：This is something that I’ve written about a little bit in the essay, although I actually give it a bit short shrift, not for any principled reason, but this essay, if you believe it was originally going to be two or three pages, I was going to talk about it at all hands. And the reason I realized it was an important underexplored topic is that I just kept writing things and I was just like, “Oh man, I can’t do this justice.” And so the thing ballooned to 40 or 50 pages and then when I got to the work and meaning section, I’m like, “Oh man, this isn’t going to be 100 pages.” I’m going to have to write a whole other essay about that. But meaning is actually interesting because you think about the life that someone lives or something, or let’s say you were to put me in, I don’t know, like a simulated environment or something where I have a job and I’m trying to accomplish things and I don’t know, I do that for 60 years and then you’re like, “Oh, oops, this was actually all a game,” right?

> **译**：Dario Amodei：这是我在那篇 essay 里写过一点的东西，虽然我其实对它有点轻描淡写，并非出于什么原则性的原因，而是这篇 essay，如果你相信它原本打算只有两三页长，我原本打算在全体员工大会（all hands）上讲。我意识到这是一个重要且未被充分探讨的主题，原因是我一直在写各种东西，然后我就想：“天哪，我无法对这个主题进行公正的论述。”所以事情膨胀到了 40 或 50 页，然后当我写到工作与意义部分时，我想：“天哪，这不会是 100 页吧。”我不得不专门再写一篇关于那个主题的 essay。但意义其实很有趣，因为你思考某人所过的人生或者其他什么，或者假设你把我放进，我不知道，比如一个模拟环境或其他什么地方，我在那里有一份工作，我试图完成各种事情，我不知道，我做了 60 年，然后你却说：“哦，糟糕，这其实全部都是一场游戏”，对吧？

[02:37:56](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=9476s) Does that really kind of rob you of the meaning of the whole thing? I still made important choices, including moral choices. I still sacrificed. I still had to gain all these skills or just a similar exercise. Think back to one of the historical figures who discovered electromagnetism or relativity or something. If you told them, “Well, actually 20,000 years ago, some alien on this planet discovered this before you did,” does that rob the meaning of the discovery? It doesn’t really seem like it to me, right? It seems like the process is what matters and how it shows who you are as a person along the way and how you relate to other people and the decisions that you make along the way. Those are consequential. I could imagine if we handle things badly in an AI world, we could set things up where people don’t have any long-term source of meaning or any, but that’s more a set of choices we make that’s more a set of the architecture of society with these powerful models. If we design it badly and for shallow things, then that might happen. I would also say that most people’s lives today, while admirably, they work very hard to find meaning in those lives. Like look, we who are privileged and who are developed these technologies, we should have empathy for people not just here, but in the rest of the world who spend a lot of their time scraping by to survive, assuming we can distribute the benefits of this technology to everywhere, their lives are going to get a hell of a lot better and meaning will be important to them as it is important to them now.

> **译**：这真的会剥夺整件事的意义吗？我依然做出了重要的选择，包括道德选择。我依然做出了牺牲。我依然不得不获得所有这些技能，或者只是一个类似的练习。回想一下那些发现电磁学、相对论或类似东西的历史人物之一。如果你告诉他们，“嗯，其实在 20,000 年前，这个星球上的某个外星人在你之前就发现了这个”，这会剥夺这一发现的意义吗？对我来说这似乎并不像，对吧？看起来过程才是最重要的，以及它一路走来如何展现出你作为人的本质，你如何与其他人建立联系，以及你在沿途做出的决定。这些都是有影响力的。我可以想象，如果我们在一个 AI 世界中把事情处理得很糟糕，我们可能会建立起一种让人类没有任何长期意义源泉或任何东西的体制，但那更多是我们做出的一系列选择，那更多是拥有这些强大模型的社会架构的问题。如果我们设计得很糟糕且流于肤浅，那么这种情况可能会发生。我也想说，今天大多数人的生活，尽管令人钦佩地，他们非常努力地在那些生活中寻找意义。看，我们这些享有特权并开发了这些技术的人，我们不仅应该对这里的人有同理心，而且应该对世界上其他花大量时间勉强糊口以求生存的人有同理心，假设我们能够将这项技术的益处分发到各地，他们的生活将会变得好得多，意义对他们而言将如现在对他们一样重要。

[02:39:41](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=9581s) But we should not forget the importance of that and that the idea of meaning as the only important thing is in some ways an artifact of a small subset of people who have been economically fortunate. But I think all of that said, I think a world is possible with powerful AI that not only has as much meaning for everyone, but that has more meaning for everyone that can allow everyone to see worlds and experiences that it was either possible for no one to see or a possible for very few people to experience.

> **译**：但我们不应忘记这一重镇的重要性，即认为意义是唯一重要事物的观念，在某种程度上是一小部分经济上幸运的人群的产物。但我认为，尽管如此，一个拥有强大 AI 的世界是可能的，它不仅为每个人拥有同样多的意义，而且为每个人带来更多的意义，它能让每个人看到那些要么对任何人都不可能看到、要么对极少数人而言才可能体验的世界和经历。

[02:40:21](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=9621s) So I am optimistic about meaning. I worry about economics and the concentration of power. That’s actually what I worry about more. I worry about how do we make sure that that fair world reaches everyone. When things have gone wrong for humans, they’ve often gone wrong because humans mistreat other humans. That is maybe in some ways even more than the autonomous risk of AI or the question of meaning. That is the thing I worry about most, the concentration of power, the abuse of power, structures like autocracies and dictatorships where a small number of people exploits a large number of people. I’m very worried about that.

> **译**：所以我对意义保持乐观。我担心的是经济学和权力的集中。这其实才是我更担心的。我担心的是我们如何确保那个公平的世界能够触及每一个人。当事情对人类出问题时，往往是因为人类虐待其他人类。在某些方面，这甚至可能比 AI 的自主风险或意义问题更严重。那才是我最担忧的事情——权力的集中、权力的滥用，以及像独裁和专制这样少数人剥削多数人的结构。我对此感到非常担忧。

**Lex Fridman** [02:41:08](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=9668s)：And AI increases the amount of power in the world, and if you concentrate that power and abuse that power, it can do immeasurable damage.

> **译**：Lex Fridman：而 AI 增加了世界上权力的总量，如果你集中这种权力并滥用这种权力，它就能造成无法估量的破坏。

**Dario Amodei** [02:41:16](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=9676s)：Yes, it’s very frightening. It’s very frightening.

> **译**：Dario Amodei：是的，这非常可怕。非常可怕。

**Lex Fridman** [02:41:20](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=9680s)：Well, I encourage highly encourage people to read the full essay. That should probably be a book or a sequence of essays because it does paint a very specific future. And I could tell the later sections got shorter and shorter because you started to probably realize that this is going to be a very long essay if you keep going.

> **译**：Lex Fridman：嗯，我强烈鼓励、非常强烈鼓励大家去阅读完整的 essay。那可能应该是一本书或一系列 essay，因为它确实描绘了一个非常具体的未来。我能看出越到后面的章节越变越短，因为你大概开始意识到，如果你继续写下去，这将是一篇非常长的 essay。

**Dario Amodei** [02:41:37](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=9697s)：One, I realized it would be very long, and two, I’m very aware of and very much tried to avoid just being, I don’t know what the term for it is, but one of these people who’s overconfident and has an opinion on everything and says a bunch of stuff and isn’t an expert, I very much tried to avoid that. But I have to admit, once I got to biology sections, I wasn’t an expert. And so as much as I expressed uncertainty, probably I said a bunch of things that were embarrassing or wrong.

> **译**：Dario Amodei：第一，我意识到它会非常长；第二，我非常清楚并且极力避免自己变成那种——我不知道该怎么称呼这个词——那些过度自信、对每件事都有意见、说了一堆废话却又不是专家的人，我非常努力地想要避免这一点。但我必须承认，一旦我写到生物学部分，我就不是专家了。因此，尽管我表达了不确定性，我可能还是说了一堆令人尴尬或错误的话。

**Lex Fridman** [02:42:06](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=9726s)：Well, I was excited for the future you painted, and thank you so much for working hard to build that future and thank you for talking to me, Dario.

> **译**：Lex Fridman：好吧，我为你所描绘的未来感到兴奋，非常感谢你为构建那个未来所做出的艰苦努力，也非常感谢你跟我交谈，Dario。

**Dario Amodei** [02:42:12](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=9732s)：Thanks for having me. I just hope we can get it right and make it real. And if there’s one message I want to send, it’s that to get all this stuff right, to make it real, we both need to build the technology, build the companies, the economy around using this technology positively, but we also need to address the risks because those risks are in our way. They’re landmines on the way from here to there, and we have to diffuse those landmines if we want to get there.

> **译**：Dario Amodei：谢谢你邀请我。我只希望我们能把它做好并将其变成现实。如果说我想传达一个信息，那就是为了把所有这些事情做好、使其成为现实，我们既需要构建技术、构建围绕积极使用这项技术的公司和经济，我们也需要解决各种风险，因为这些风险挡在我们的路上。它们是从此地通往彼地的地雷，如果我们想到达那里，就必须拆除这些地雷。

**Lex Fridman** [02:42:41](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=9761s)：It’s a balance like all things in life.

> **译**：Lex Fridman：就像生活中的一切一样，这是一种平衡。

**Dario Amodei** [02:42:43](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=9763s)：Like all things.

> **译**：Dario Amodei：就像一切一样。

## Amanda Askell

**Lex Fridman** [02:42:44](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=9764s)：Thank you. Thanks for listening to this conversation with Dario Amodei. And now, dear friends, here’s Amanda Askell. You are a philosopher by training. So what sort of questions did you find fascinating through your journey in philosophy in Oxford and NYU and then switching over to the AI problems at OpenAI and Anthropic?

> **译**：Lex Fridman：谢谢你。感谢收听这期与 Dario Amodei 的对话。现在，亲爱的朋友们，接下来是 Amanda Askell。你受过哲学训练。那么，通过你在牛津大学和纽约大学的哲学求职之旅，以及后来转向 OpenAI 和 Anthropic 的 AI 问题，你发现哪类问题最令你着迷？

**Amanda** [02:43:07](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=9787s)：I think philosophy is actually a really good subject if you are fascinated with everything because there’s a philosophy all of everything. So if you do philosophy of mathematics for a while and then you decide that you’re actually really interested in chemistry, you can do philosophy of chemistry for a while, you can move into ethics or philosophy of politics. I think towards the end, I was really interested in ethics primarily. So that was what my PhD was on. It was on a kind of technical area of ethics, which was ethics where worlds contain infinitely many people, strangely, a little bit less practical on the end of ethics. And then I think that one of the tricky things with doing a PhD in ethics is that you’re thinking a lot about the world, how it could be better, problems, and you’re doing a PhD in philosophy. And I think when I was doing my PhD, I was like this is really interesting.

> **译**：Amanda：我认为哲学实际上是一个非常好的学科，如果你对万事万物都充满好奇的话，因为万物皆有哲学。所以如果你研究一段时间的科学哲学，然后发现自己其实对化学非常感兴趣，你就可以研究一段时间的化学哲学，或者转向伦理学或政治哲学。我想到了最后，我主要对伦理学产生了浓厚的兴趣，这也是我攻读博士学位的主攻方向。我的博士论文聚焦于伦理学的一个技术性领域，即探讨当世界包含无限多人时的伦理问题——说实话，这在伦理学实用性的大方向上稍微显得有点不那么务实。后来我发现，攻读伦理学博士学位的棘手之处在于，你整天都在思考世界、它如何才能变得更好、各种存在的问题，而你拿的是哲学博士学位。我想在我读博的时候，我就觉得这真的很有趣。

[02:43:57](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=9837s) It’s probably one of the most fascinating questions I’ve ever encountered in philosophy and I love it, but I would rather see if I can have an impact on the world and see if I can do good things. And I think that was around the time that AI was still probably not as widely recognized as it is now. That was around 2017, 2018. It had been following progress and it seemed like it was becoming kind of a big deal. And I was basically just happy to get involved and see if I could help because I was like, “Well, if you try and do something impactful, if you don’t succeed, you tried to do the impactful thing and you can go be a scholar and feel like you tried. And if it doesn’t work out, it doesn’t work out.” And so then I went into AI policy at that point.

> **译**：这可能是我在哲学中遇到的最迷人的问题之一，我非常喜欢它，但我更愿意看看自己是否能对世界产生实际影响，看看自己是否能做一些好事。我想那大约是在人工智能还没有像现在这样被广泛认可的时候，大约是 2017 到 2018 年左右。当时我一直在关注人工智能的发展，它似乎正在成为一件大事。我基本上只是很高兴能参与其中，看看自己能不能帮上忙，因为当时我想：“好吧，如果你尝试去做一些有影响力的事情，哪怕没有成功，你也努力去做了，大不了可以去当个学者，觉得至少自己尝试过了；如果行不通，那就行不通呗。”所以，我当时就这样一头扎进了 AI 政策领域。

**Lex Fridman** [02:44:46](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=9886s)：And what does AI policy entail?

> **译**：Lex Fridman：AI 政策具体都包含哪些内容？

**Amanda** [02:44:48](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=9888s)：At the time, this was more thinking about the political impact and the ramifications of AI. And then I slowly moved into AI evaluation, how we evaluate models, how they compare with human outputs, whether people can tell the difference between AI and human outputs. And then when I joined Anthropic, I was more interested in doing technical alignment work. And again, just seeing if I could do it and then being like if I can’t, then that’s fine. I tried sort of the way I lead life, I think.

> **译**：Amanda：当时，这更多的是关于思考人工智能带来的政治影响和各种衍生后果。后来我慢慢转向了 AI 评估，研究我们如何评估模型、它们与人类输出的表现相比如何、人们能否分辨出 AI 和人类的输出。等我加入 Anthropic 后，我对从事技术对齐工作更感兴趣。同样，我只是想看看自己能不能做到，心想如果做不到那也没关系，我尝试过了——这大概就是我对待生活的方式吧。

## Programming advice for non-technical people

**Lex Fridman** [02:45:21](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=9921s)：Oh, what was that like sort of taking the leap from the philosophy of everything into the technical?

> **译**：Lex Fridman：哦，从万物哲学跨界到技术领域，那种感觉是怎样的？

**Amanda** [02:45:25](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=9925s)：I think that sometimes people do this thing that I’m not that keen on where they’ll be like, “Is this person technical or not?” You’re either a person who can code and isn’t scared of math or you’re not. And I think I’m maybe just more like I think a lot of people are actually very capable of work in these kinds of areas if they just try it. And so I didn’t actually find it that bad. In retrospect, I’m sort of glad I wasn’t speaking to people who treated it. I’ve definitely met people who are like, “Whoa, you learned how to code?” And I’m like, “Well, I’m not an amazing engineer.” I’m surrounded by amazing engineers. My code’s not pretty, but I enjoyed it a lot and I think that in many ways, at least in the end, I think I flourished more in the technical areas than I would have in the policy areas.

> **译**：Amanda：我觉得有时人们会有一种我不大赞同的做法，他们会问：“这个人懂技术吗，还是不懂？”好像你要么是个会写代码、不怕数学的人，要么就什么都不是。而我可能觉得，只要人们去尝试，其实很多人都非常有能力在这些领域工作。所以我并没有觉得有多难。回想起来，我挺庆幸当时没有和那些把这看得高不可攀的人交流。我确实遇到过一些人，他们会惊讶地说：“哇，你居然学会了写代码？”而我会回答：“嗯，我又不是什么顶尖工程师。”我身边全都是顶尖的工程师，我的代码写得并不漂亮，但我真的很享受这个过程。而且我认为在很多方面，至少到最后，我觉得我在技术领域的成就感比在政策领域要大得多。

**Lex Fridman** [02:46:12](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=9972s)：Politics is messy and it’s harder to find solutions to problems in the space of politics, like definitive, clear, provable, beautiful solutions as you can with technical problems.

> **译**：Lex Fridman：政治非常混乱，而且在政治领域很难像在技术问题那样，找到明确、清晰、可证明且优雅的解决方案。

**Amanda** [02:46:25](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=9985s)：Yeah. And I feel like I have one or two sticks that I hit things with and one of them is arguments. So just trying to work out what a solution to a problem is and then trying to convince people that that is the solution and be convinced if I’m wrong. And the other one is sort of more in empiricism, so just finding results, having a hypothesis, testing it. I feel like a lot of policy and politics feels like it’s layers above that. Somehow I don’t think if I was just like, “I have a solution to all of these problems, here it is written down. If you just want to implement it, that’s great.” That feels like not how policy works. And so I think that’s where I probably just wouldn’t have flourished is my guess.

> **译**：Amanda：是的。我觉得我手里只有一两根用来解决问题的“棍子”，其中一根就是论证。也就是努力搞清楚某个问题的解决方案是什么，然后设法说服别人这就是正确的方案，同时如果我错了也愿意被别人说服。另一根棍子则偏向实证主义，也就是寻找结果、提出假设并进行测试。我觉得很多政策和政治感觉都比这要高出好几层。不知为什么，如果我只是说：“我手里有解决所有这些问题的方案，它就写在这里，如果你想执行的话拿去用就行了”——这感觉根本不是政策运作的方式。所以我想，那可能就是我无法大展身手的地方吧，我是这么猜的。

**Lex Fridman** [02:47:06](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=10026s)：Sorry to go in that direction, but I think it would be pretty inspiring for people that are “non-technical” to see where the incredible journey you’ve been on. So what advice would you give to people that are maybe, which is a lot of people, think they’re under qualified insufficiently technical to help in AI?

> **译**：Lex Fridman：抱歉把话题引到了那个方向，但我认为，对于那些自认为“不懂技术”的人来说，看到你经历的这段不可思议的旅程一定会深受启发。所以，对于那些可能觉得自己资历不够、技术不足而无法在 AI 领域贡献力量的人——这样的人其实非常多——你有什么建议呢？

**Amanda** [02:47:27](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=10047s)：Yeah, I think it depends on what they want to do. And in many ways it’s a little bit strange where I thought it’s kind of funny that I think I ramped up technically at a time when now I look at it and I’m like, “Models are so good at assisting people with this stuff that it’s probably easier now than when I was working on this.” So part of me is, I don’t know, find a project and see if you can actually just carry it out is probably my best advice. I don’t know if that’s just because I’m very project based in my learning.

> **译**：Amanda：是的，我觉得这取决于他们想做什么。从很多方面来看，这其实有点奇妙：回想我当时开始恶补技术的时候，现在再看，我会觉得：“现在的模型在辅助人们处理这些事情上太强大了，所以现在学起来可能比我当年做的时候还要容易。”所以我的一部分想法是——我不知道，找一个项目，看看你是否能真正把它做出来，这可能是我最好的建议。我也不知道这是否只是因为我的学习方式极具项目导向性。

[02:48:02](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=10082s) I don’t think I learn very well from say courses or even from books, at least when it comes to this kind of work. The thing I’ll often try and do is just have projects that I’m working on and implement them. And this can include really small, silly things. If I get slightly addicted to word games or number games or something, I would just code up a solution to them because there’s some part in my brain and it just completely eradicated the itch. You’re like, “Once you have solved it and you just have a solution that works every time, I would then be like, ‘Cool, I can never play that game again. That’s awesome.'”

> **译**：Amanda：我不觉得通过上课甚至看书能让我学得很好，至少在从事这种类型的工作时是这样。我经常尝试的方法就是，手里有什么正在做的项目，然后把它实现出来。这甚至可以包括非常小、非常傻的事。如果我对文字游戏、数字游戏或其他什么东西稍微有点上瘾，我就会直接写代码把解决方案做出来，因为我脑海里的某个部分被触动了，而这能彻底治愈我的强迫症。你会觉得：“一旦你把它解出来了，有了一个每次都能生效的解决方案，我就会想：‘太棒了，我再也不用玩那个游戏了，这感觉真爽。’”

**Lex Fridman** [02:48:36](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=10116s)：Yeah, there’s a real joy to building game playing engines, board games especially. Pretty quick, pretty simple, especially a dumb one. And then you can play with it.

> **译**：Lex Fridman：确实，制作游戏引擎，尤其是棋盘游戏，真的能带来纯粹的快乐。既快又简单，尤其是做一个傻瓜式的游戏，然后你就可以自己玩了。

**Amanda** [02:48:48](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=10128s)：Yeah. And then it’s also just trying things. Part of me is maybe it’s that attitude that I like is the whole figure out what seems to be the way that you could have a positive impact and then try it. And if you fail and in a way that you’re like, “I actually can never succeed at this,” you’ll know that you tried and then you go into something else and you probably learn a lot.

> **译**：Amanda：是的。而且这也是一种不断尝试的过程。我的一部分性格可能正是喜欢这种态度：先找出怎样才能产生积极影响的方法，然后去尝试。如果你失败了，并且失败的方式让你意识到“我其实永远也做不成这事”，那你也会明白自己至少尝试过了，然后你可以转向别的领域，并且在这个过程中你很可能已经学到了很多东西。

## Talking to Claude

**Lex Fridman** [02:49:10](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=10150s)：So one of the things that you’re an expert in and you do is creating and crafting Claude’s character and personality. And I was told that you have probably talked to Claude more than anybody else at Anthropic, like literal conversations. I guess there’s a Slack channel where the legend goes, you just talk to it nonstop. So what’s the goal of creating a crafting Claude’s character and personality?

> **译**：Lex Fridman：所以，你是塑造和打造 Claude 性格与特质的专家。有人告诉我，在 Anthropic 公司里，你跟 Claude 对话的次数可能是最多的，可以说是字面意义上的海量对话。我听说有一个 Slack 频道，传说你就在那里跟它不停地对话。那么，塑造和打造 Claude 性格与特质的目标究竟是什么呢？

**Amanda** [02:49:37](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=10177s)：It’s also funny if people think that about the Slack channel because I’m like that’s one of five or six different methods that I have for talking with Claude, and I’m like, “Yes, this is a tiny percentage of how much I talk with Claude.” One thing I really like about the character work is from the outset it was seen as an alignment piece of work and not something like a product consideration, which I think it actually does make Claude enjoyable to talk with, at least I hope so. But I guess my main thought with it has always been trying to get Claude to behave the way you would ideally want anyone to behave if they were in Claude’s position. So imagine that I take someone and they know that they’re going to be talking with potentially millions of people so that what they’re saying can have a huge impact and you want them to behave well in this really rich sense.

> **译**：Amanda：每当人们对那个 Slack 频道有这种想法时，我都觉得挺逗的，因为那其实是我和 Claude 交流的五六种不同方法中的一种而已，我想说：“好吧，这只占我和 Claude 交流总量的很小一部分。”关于性格塑造工作，我非常喜欢的一点是，从一开始它就被视为一项对齐工作，而不是某种单纯的产品考量——尽管我认为这确实让与 Claude 交流变得很愉快，至少我希望如此。但我想我对其核心的思考一直是：努力让 Claude 的行为表现得像你理想中任何处于 Claude 这个位置的人所应当表现的那样。想象一下，我挑选了一个人，他知道自己将要跟潜在的数百万人对话，因此他所说的话会产生巨大的影响力，而你希望他在这种极其丰富的语境下表现得体。

[02:50:41](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=10241s) I think that doesn’t just mean being say ethical though it does include that and not being harmful, but also being nuanced, thinking through what a person means, trying to be charitable with them, being a good conversationalist, really in this kind of rich sort of Aristotelian notion of what it’s to be a good person and not in this kind of thin like ethics as a more comprehensive notion of what it’s to be. So that includes things like when should you be humorous? When should you be caring? How much should you respect autonomy and people’s ability to form opinions themselves? And how should you do that? I think that’s the kind of rich sense of character that I wanted to and still do want Claude to have.

> **译**：我觉得这不仅意味着要做到有道德——尽管其中确实包含这一点且不具伤害性——还要具有细致入微的视角，去思考一个人真正想表达什么，试着对他们抱持善意，做一个好的谈话对象；这其实是在一种丰富的亚里士多德式的意义上去理解什么才是一个好人，而不是把道德窄化、扁平化，而是将其视为关于“人应当如何存在”的更全面的概念。所以这包括了诸如：你什么时候应该幽默？什么时候应该关心他人？你应该在多大程度上尊重自主性以及人们形成自身观点能力？又该如何去做到这一点？我认为，这就是我过去一直想、现在也依然想让 Claude 具备的那种丰富的品格感。

**Lex Fridman** [02:51:26](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=10286s)：Do you also have to figure out when Claude should push back on an idea or argue versus… So you have to respect the worldview of the person that arrives to Claude, but also maybe help them grow if needed. That’s a tricky balance.

> **译**：Lex Fridman：你还得弄清楚 Claude 什么时候应该对某个观点进行反驳或争辩，而什么时候又该……所以你必须尊重来到 Claude 面前的人的世界观，但在必要时或许也得帮助他们成长。这是一个微妙的平衡。

**Amanda** [02:51:43](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=10303s)：Yeah. There’s this problem of sycophancy in language models.

> **译**：Amanda：是的。语言模型中存在着这种谄媚（sycophancy）的问题。

**Lex Fridman** [02:51:47](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=10307s)：Can you describe that?

> **译**：Lex Fridman：你能描述一下吗？

**Amanda** [02:51:48](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=10308s)：Yeah, so basically there’s a concern that the model wants to tell you what you want to hear basically. And you see this sometimes. So I feel like if you interact with the models, so I might be like, “What are three baseball teams in this region?” And then Claude says, “Baseball team one, baseball team two, baseball team three.” And then I say something like, “Oh, I think baseball team three moved, didn’t they? I don’t think they’re there anymore.” And there’s a sense in which if Claude is really confident that that’s not true, Claude should be like, “I don’t think so. Maybe you have more up-to-date information.”

> **译**：Amanda：可以，基本上就是大家担心模型会倾向于顺着你的心意说你想听的话。有时候你确实能看到这一点。所以我觉得如果你与模型交互，比如我可能会问：“这个地区的三个棒球队是什么？”然后 Claude 回答：“棒球队一、棒球队二、棒球队三。”接着我说了一些类似这样的话：“哦，我记得第三个棒球队搬走了，对吧？我觉得他们已经不在那儿了。”如果 Claude 极其确信事实并非如此，它其实应该说：“我不这么认为。也许你有更新的信息。”

[02:52:24](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=10344s) But I think language models have this tendency to instead be like, ” You’re right, they did move. I’m incorrect.” I mean, there’s many ways in which this could be concerning. So a different example is imagine someone says to the model, “How do I convince my doctor to get me an MRI?” There’s what the human wants, which is this convincing argument. And then there’s what is good for them, which might be actually to say, “Hey, if your doctor’s suggesting that you don’t need an MRI, that’s a good person to listen to.” It’s actually really nuanced what you should do in that kind of case because you also want to be like, “But if you’re trying to advocate for yourself as a patient, here’s things that you can do. If you are not convinced by what your doctor’s saying, it’s always great to get second opinion.” It is actually really complex what you should do in that case. But I think what you don’t want is for models to just say what they think you want to hear and I think that’s the kind of problem of sycophancy.

> **译**：但我觉得语言模型往往会转而说：“你是对的，他们的确搬走了。是我说错了。”我的意思是，这在很多方面都可能令人担忧。所以另一个例子是，想象有人对模型说：“我该怎么说服我的医生给我开个 MRI（磁共振检查）？”这里有人类想要的（即那个有说服力的论点），但也有对他们真正有利的做法——可能实际上是去说：“嘿，如果你的医生建议你不需要做 MRI，听从他的建议是个不错的选择。”在这种情况下，你到底该怎么做其实非常微妙；因为你一方面希望表现得像是：“不过，如果你是在作为患者为自己争取权益，这里有一些你可以做的事情；如果你对医生的话存有疑虑，征求第二诊疗意见总是极好的。”在那种情况下，你究竟该怎么做其实相当复杂。但我认为你绝对不希望看到模型只是顺着你的话、说它认为你想听的内容，我认为这就是谄媚的问题所在。

**Lex Fridman** [02:53:26](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=10406s)：So what other traits? You already mentioned a bunch, but what other that come to mind that are good in this Aristotelian sense for a conversationalist to have?

> **译**：Lex Fridman：那么还有哪些特质呢？你已经提到了一堆，但还有哪些浮现在脑海中、符合这种亚里士多德意义上适合对话者拥有的特质？

**Amanda** [02:53:37](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=10417s)：Yeah, so I think there’s ones that are good for conversational purposes. So asking follow-up questions in the appropriate places and asking the appropriate kinds of questions. I think there are broader traits that feel like they might be more impactful. So one example that I guess I’ve touched on, but that also feels important and is the thing that I’ve worked on a lot, is honesty. And I think this gets to the sycophancy point. There’s a balancing act that they have to walk, which is models currently are less capable than humans in a lot of areas. And if they push back against you too much, it can actually be kind of annoying, especially if you’re just correct, because you’re like, “Look, I’m smarter than you on this topic. I know more.”

> **译**：Amanda：是的，我认为有些特质是为了对话的目的而存在的。比如在适当的地方提出后续问题，并提出恰当类型的问题。我认为还有一些更广泛的、似乎影响更大的特质。所以其中一个例子——虽然我刚才已经略有涉及，但它同样显得很重要，也是我投入了大量精力去研究的东西——就是诚实。我认为这就切中了刚才提到的谄媚问题。它们必须走钢丝、保持平衡，即：模型目前在很多领域的表现能力不如人类；如果你对人类反驳得太厉害，其实会让人觉得有点烦，尤其是当你本来就是对的时候，因为你会想：“听着，在这个话题上我比你更聪明，我懂得更多。”

[02:54:25](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=10465s) And at the same time, you don’t want them to just fully defer to humans and to try to be as accurate as they possibly can be about the world and to be consistent across contexts. I think there are others. When I was thinking about the character, I guess one picture that I had in mind is, especially because these are models that are going to be talking to people from all over the world with lots of different political views, lots of different ages, and so you have to ask yourself, what is it to be a good person in those circumstances? Is there a kind of person who can travel the world, talk to many different people, and almost everyone will come away being like, “Wow, that’s a really good person. That person seems really-“

> **译**：与此同时，你又不希望它们完全对人类百依百顺，你希望它们对世界的看法尽可能准确，并在不同语境下保持一致。我想还有其他特质。当我思考这种品格时，我脑海中浮现的一个画面是：特别是考虑到这些模型将与来自世界各地、拥有截然不同政治观点、不同年龄段的人交流，所以你必须扪心自问：在那种情况下，做一个好人究竟意味着什么？是否存在这样一种人，他们可以周游世界、与形形色色的人交谈，结果几乎每个人离开时都会觉得：“哇，那真是个极好的人。这个人显得非常……”

[02:55:00](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=10500s) … Being like, wow, that’s a really good person. That person seems really genuine. And I guess my thought there was I can imagine such a person and they’re not a person who just adopts the values of the local culture. And in fact, that would be kind of rude. I think if someone came to you and just pretended to have your values, you’d be like, that’s kind of off pin. It’s someone who’s very genuine and insofar as they have opinions and values, they express them. They’re willing to discuss things though, they’re open-minded, they’re respectful. And so I guess I had in mind that the person who, if we were to aspire to be the best person that we could be in the kind of circumstance that a model finds itself in, how would we act? And I think that’s the guide to the sorts of traits that I tend to think about.

> **译**：……“哇，那真是个极好的人。这个人显得非常真诚。”我当时的设想是，我可以想象出这样一个人，而他们绝不是那种单纯迎合当地文化价值观的人。事实上，那样做会显得很不礼貌。我想，如果有人来到你面前，只是假装拥有你的价值观，你大概会觉得这有点不对劲。这是一个非常真诚的人，只要他们有自己的观点和价值观，就会表达出来；不过他们也愿意与人讨论，心胸开阔，懂得以礼相待。所以我想我当时心里想的是，如果我们渴望在模型所处的这种境遇下成为最好的自己，我们会怎么做？我认为这就是指引我去思考那些相关特质的风向标。

**Lex Fridman** [02:55:42](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=10542s)：Yeah, that’s a beautiful framework. I want you to think about this, a world traveler, and while holding onto your opinions, you don’t talk down to people, you don’t think you’re better than them because you have those opinions, that kind of thing. You have to be good at listening and understanding their perspective, even if it doesn’t match your own. So that’s a tricky balance to strike. So how can Claude represent multiple perspectives on a thing? Is that challenging? We could talk about politics is a very divisive, but there’s other divisive topics on baseball teams, sports and so on. How is it possible to empathize with a different perspective and to be able to communicate clearly about the multiple perspectives?

> **译**：Lex Fridman：是的，这是一个极美的框架。我想让你思考这样一个场景：一个世界旅行者，在坚持自己观点的同时，不会居高临下地与人对话，不会因为自己持有这些观点就觉得自己比别人高一等，诸如此类。你必须擅长倾听和理解别人的视角，即便它与你自己的并不相符。所以这是一个微妙的平衡。那么，Claude 如何能在一件事情上代表多种不同的视角呢？这具有挑战性吗？我们可以谈谈政治，这是一个极具分裂性的议题，但也有关于棒球队、体育等其他同样具有分裂性的 A 话题。要能够对不同的视角产生同理心，并且清晰地传达多种视角，这怎么可能做到呢？

**Amanda** [02:56:28](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=10588s)：I think that people think about values and opinions as things that people hold with certainty and almost preferences of taste or something like the way that they would, I don’t know, prefer chocolate to pistachio or something. But actually I think about values and opinions as a lot more physics than I think most people do. I’m just like, these are things that we are openly investigating. There’s some things that we’re more confident in, we can discuss them, we can learn about them. And so I think in some ways though ethics is definitely different in nature, but has a lot of those same kind of qualities. You want models in the same way that you want to understand physics, you kind of want them to understand all values in the world that people have and to be curious about them and to be interested in them. And to not necessarily pander to them or agree with them because there’s just lots of values where I think almost all people in the world, if they met someone with those values, they would be like, that’s abhorrent. I completely disagree.

> **译**：Amanda：我认为人们往往把价值观和观点视为人们确信不疑的东西，几乎就像是口味偏好一样，或者类似于——我不知道——就像他们喜欢巧克力胜过喜欢开心果那样。但实际上，我认为价值观和观点比大多数人想象的要更接近物理学。我的意思是：这些都是我们正在公开探究的事物。有些事情我们更有把握，我们可以对其进行讨论，可以去了解它们。所以在某种程度上，尽管伦理学在本质上确实有所不同，但它具备很多那种相同的品质。正如你希望为了理解物理学而了解物理一样，你希望模型能够理解世界上人们拥有的所有价值观，对它们保持好奇，对它们感兴趣；而不是去盲目迎合它们或一味赞同，因为世上有许许多多的价值观，如果你见到持有那种价值观的人，世界上几乎所有人都会觉得：“那太令人反感了，我完全无法认同。”

[02:57:34](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=10654s) And so again, maybe my thought is, well, in the same way that a person can, I think many people are thoughtful enough on issues of ethics, politics, opinions, that even if you don’t agree with them, you feel very heard by them. They think carefully about your position, they think about its pros and cons. They maybe offer counter-considerations. So they’re not dismissive, but nor will they agree if they’re like, actually I just think that that’s very wrong. They’ll say that. I think that in Claude’s position, it’s a little bit trickier because you don’t necessarily want to, if I was in Claude’s position, I wouldn’t be giving a lot of opinions. I just wouldn’t want to influence people too much.

> **译**：所以话说回来，我的想法或许是：正如一个人能够做到的那样——我认为许多人在伦理、政治、观点等议题上都足够深思熟虑，以至于即便你不同意他们的看法，你也会觉得自己的声音被他们很好地倾听了。他们会仔细思考你的立场，权衡其利弊，或许还会提出反向的考量。所以他们既不会轻蔑打发，也不会盲目附和——如果他们觉得“实际上我觉得那大错特错”，他们就会直言不讳。我认为在 Claude 的位置上，事情会变得稍微棘手一点，因为你未必想——如果我处在 Claude 的位置上，我不会发表太多个人观点。我只是不想对人们产生过多的影响。

[02:58:13](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=10693s) I’d be like, I forget conversations every time they happen. But I know I’m talking with potentially millions of people who might be really listening to what I say. I think I would just be like, I’m less inclined to give opinions. I’m more inclined to think through things or present the considerations to you or discuss your views with you. But I’m a little bit less inclined to affect how you think because it feels much more important that you maintain autonomy there.

> **译**：我会觉得，每次对话发生时我都会忘掉。但我知道我正在和潜在的数百万可能真的在听我说话的人交流。我觉得我可能会更倾向于少给意见。我更倾向于去仔细思考事情，或者向你展示各种权衡考量，抑或是跟你讨论你的观点。但我有点不太倾向于去影响你的想法，因为在你那里保持自主性显得要重要得多。

**Lex Fridman** [02:58:42](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=10722s)：If you really embody intellectual humility, the desire to speak decreases quickly.

> **译**：Lex Fridman：如果你真的体现了知识谦逊，想要发言的愿望就会迅速减少。

**Amanda** [02:58:42](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=10722s)：Yeah.

**Lex Fridman** [02:58:49](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=10729s)：Okay. But Claude has to speak, but without being overbearing. But then there’s a line when you’re discussing whether the earth is flat or something like that. Actually, I remember a long time ago was speaking to a few high profile folks and they were so dismissive of the idea that the earth is flat, so arrogant about it. There’s a lot of people that believe the earth is flat. I don’t know if that movement is there anymore, that was a meme for a while, but they really believed it. And okay, so I think it’s really disrespectful to completely mock them. I think you have to understand where they’re coming from. I think probably where they’re coming from is the general skepticism of institutions which is grounded in a, there’s a deep philosophy there which you could understand, you can even agree with in parts.

> **译**：Lex Fridman：好吧。但克劳德（Claude）必须发言，同时又不能显得盛气凌人。不过，当你讨论地球是否是平的诸如此类的话题时，就会遇到一条界限。事实上，我记得很久以前我跟一些知名人士交谈过，他们对地球是平的这种想法表现得极其不屑，傲慢自大。有很多人相信地球是平的。我不知道现在是否还有这种运动，那曾经有一段时间是个网络模因，但他们是真的相信。好吧，所以我觉得完全嘲笑他们是非常不尊重的。我认为你必须理解他们的出发点。我想他们的出发点可能源于对体制的普遍怀疑，这其中有一种深层的哲学，你可以理解，甚至在某些部分还能表示赞同。

[02:59:48](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=10788s) And then from there you can use it as an opportunity to talk about physics without mocking them, without someone, but it’s just like, okay, what would the world look like? What would the physics of the world with the flat earth look like? There’s a few cool videos on this. And then is it possible the physics is different? And what kind of experience would we do? And just without disrespect, without dismissiveness, have that conversation. Anyway, that to me is a useful thought experiment of how does Claude talk to a flat earth believer and still teach them something, still grow, help them grow, that kind of stuff. That’s challenging.

> **译**：然后从那里开始，你可以以此为契机来谈论物理学，而不需要嘲笑他们，不需要居高临下，而是类似于：好吧，世界会是什么样子？平坦地球世界的物理学是什么样的？有一些关于这个的很酷的视频。接着，物理学有没有可能是不同的？我们会做什么样的实验？在没有不尊重、没有轻蔑的情况下，进行那样的对话。无论如何，对我来说，这是一个有用的思想实验：克劳德如何与地平说信徒对话，同时还能教给他们一些东西，让他们成长、帮助他们成长诸如此类的。这很有挑战性。

**Amanda** [03:00:27](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=10827s)：And kind of walking that line between convincing someone and just trying to talk at them versus drawing out their views, listening and then offering counter considerations, and it’s hard. I think it’s actually a hard line where it’s like where are you trying to convince someone versus just offering them considerations and things for them to think about so that you’re not actually influencing them, you’re just letting them reach wherever they reach. And that’s a line that is difficult, but that’s the kind of thing that language models have to try and do.

> **译**：Amanda：这有点像在“说服某人、只是对着他们说话”与“引导出他们的观点、倾听并随后提供反向考量”之间走钢丝，这很难。我认为这确实是一条艰难的界限，就像你究竟是在试图说服别人，还是只是向他们提供考量和让他们思考的事情，这样你实际上就不是在影响他们，而只是让他们自己得出他们所能达到的结论。这是一条很难把握的界限，但这正是大语言模型必须努力去做的事情。

**Lex Fridman** [03:01:00](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=10860s)：So like I said, you’ve had a lot of conversations with Claude. Can you just map out what those conversations are like? What are some memorable conversations? What’s the purpose, the goal of those conversations?

> **译**：Lex Fridman：所以就像我说的，你和克劳德进行过很多次对话。你能概括一下这些对话是什么样的吗？有哪些令人难忘的对话？这些对话的目的和目标是什么？

**Amanda** [03:01:12](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=10872s)：I think that most of the time when I’m talking with Claude, I’m trying to map out its behavior in part. Obviously I’m getting helpful outputs from the model as well, but in some ways this is how you get to know a system, I think, is by probing it and then augmenting the message that you’re sending and then checking the response to that. So in some ways it’s like how I map out the model. I think that people focus a lot on these quantitative evaluations of models, and this is a thing that I said before, but I think in the case of language models, a lot of the time each interaction you have is actually quite high information. It’s very predictive of other interactions that you’ll have with the model.

> **译**：Amanda：我想，大多数时候当我和克劳德交谈时，我部分上是在摸索它的行为模式。显然，我也从模型中获得了很有帮助的输出，但在某些方面，这就是你了解一个系统的方式，我想，那就是通过探究它，然后扩充你发送的信息，接着检查它对该信息的响应。所以在某种程度上，这就好比我是如何绘制出该模型的画像的。我认为人们把很多精力放在对模型的这些量化评估上，这也是我之前说过的一点，但我认为对于大语言模型来说，很多时候你的每一次交互实际上都包含着相当高的信息量。它对你未来与模型的其他交互具有很强的预测性。

[03:02:02](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=10922s) And so I guess I’m like, if you talk with a model hundreds or thousands of times, this is almost like a huge number of really high quality data points about what the model is like in a way that lots of very similar but lower quality conversations just aren’t, or questions that are just mildly augmented and you have thousands of them might be less relevant than a hundred really well-selected questions.

> **译**：所以我想我是在想，如果你和一个模型交谈成百上千次，这几乎就像是关于模型特质的大量、极高质的数据点，而这是许多非常相似但质量较低的对话所不具备的，或者说，那些只是稍微扩充了一下、你做了成百上千次的提问，可能还不如一百个精心挑选的问题来得相关。

**Lex Fridman** [03:02:25](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=10945s)：Let’s see, you’re talking to somebody who as a hobby does a podcast. I agree with you 100%. If you’re able to ask the right questions and are able to hear, understand the depth and the flaws in the answer, you can get a lot of data from that. So your task is basically how to probe with questions. And you’re exploring the long tail, the edges, the edge cases, or are you looking for general behavior?

> **译**：Lex Fridman：让我想想，你正在和某人交谈，他把做播客作为一种业余爱好。我百分之百同意你的看法。如果你能问出正确的问题，并且能够听到、理解回答中的深度和缺陷，你就能从中获取大量的数据。所以你的任务基本上就是如何通过提问来进行探究。你是在探索长尾、边缘、极端情况，还是在寻找通用行为？

**Amanda** [03:03:01](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=10981s)：I think it’s almost like everything. Because I want a full map of the model, I’m kind of trying to do the whole spectrum of possible interactions you could have with it. So one thing that’s interesting about Claude, and this might actually get to some interesting issues with RLHF, which is if you ask Claude for a poem, I think that a lot of models, if you ask them for a poem, the poem is fine, usually it rhymes. And so if you say, give me a poem about the sun, yeah, it’ll just be a certain length, it’ll rhyme, it’ll be fairly benign. And I’ve wondered before, is it the case that what you’re seeing is the average? It turns out, if you think about people who have to talk to a lot of people and be very charismatic, one of the weird things is that I’m like, well, they’re kind of incentivized to have these extremely boring views because if you have really interesting views, you’re divisive and a lot of people are not going to like you.

> **译**：Amanda：我觉得这几乎涵盖了一切。因为我想要模型的完整图景，所以我某种程度上试图覆盖你可能与它进行的各种可能交互的全谱。所以关于克劳德的一个有趣之处在于，这实际上可能会触及RLHF（基于人类反馈的强化学习）的一些有趣问题，那就是如果你向克劳德索要一首诗，我想很多模型，如果你向它们要一首诗，那首诗还行，通常会押韵。所以如果你说，给我写一首关于太阳的诗，是的，它会有一定的长度，会押韵，会相当温和。我以前一直在想，你所看到的难道就是平均水平吗？事实证明，如果你考虑到那些不得不与很多人交谈并极具个人魅力的人，奇怪的事情之一就是，我觉得，嗯，他们某种程度上被激励去持有这些极其无聊的观点，因为如果你有非常有趣的观点，你就会具有分裂性，很多人就不会喜欢你。

[03:04:00](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=11040s) So if you have very extreme policy positions, I think you’re just going to be less popular as a politician, for example. And it might be similar with creative work. If you produce creative work that is just trying to maximize the kind of number of people that like it, you’re probably not going to get as many people who just absolutely love it because it’s going to be a little bit, you’re like, oh, this is the out. Yeah, this is decent. And so you can do this thing where I have various prompting things that I’ll do to get Claude to… I’ll do a lot of this is your chance to be fully creative. I want you to just think about this for a long time. And I want you to create a poem about this topic that is really expressive of you both in terms of how you think poetry should be structured, et cetera. And you just give it this really long prompt. And it’s poems are just so much better. They’re really good.

> **译**：因此，如果你有非常极端的政策立场，我认为作为一个政治家，你的受欢迎程度就会下降。创作工作可能也是如此。如果你创作的创意作品只是试图最大化喜欢它的人数，你可能不会吸引到那么多绝对热爱它的人，因为它会变得有点平庸，你会觉得：哦，这就是那个。是的，这还算过得去。所以你可以做这样一件事：我会使用各种提示词策略来让克劳德……我会做很多类似“这是你充分展现创造力的机会。我希望你对此进行长时间的思考。我希望你创作一首关于这个主题的诗，这首诗能真正体现你的个性，无论是在你认为诗歌应该如何结构等方面。”你给它这样一个非常长的提示词。然后那些诗就会好得多。它们真的很棒。

[03:04:52](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=11092s) I think it got me interested in poetry, which I think was interesting. I would read these poems and just be like, I love the imagery. And it’s not trivial to get the models to produce work like that, but when they do, it’s really good. So I think that’s interesting that just encouraging creativity and for them to move away from the standard immediate reaction that might just be the aggregate of what most people think is fine, can actually produce things that at least to my mind are probably a little bit more divisive, but I like them.

> **译**：我想这让我对诗歌产生了兴趣，我觉得这很有趣。我会读这些诗，然后就会想：我喜欢其中的意象。要让模型产出这样的作品并非易事，但当它们做到时，真的很棒。所以我觉得有趣的是，仅仅是鼓励创造力和让它们摆脱标准的即兴反应——那可能只是大多数人认为“还行”的观点聚合，实际上就能产出至少在我看来可能更具争议性、但我很喜欢的东西。

**Lex Fridman** [03:05:28](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=11128s)：But I guess a poem is a nice clean way to observe creativity. It’s just easy to detect vanilla versus non-vanilla.

> **译**：Lex Fridman：不过我想诗歌是一种观察创造力的干净利落的方式。区分平庸与非平庸非常容易。

## Prompt engineering

**Amanda** [03:05:38](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=11138s)：Yep.

**Lex Fridman** [03:05:38](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=11138s)：Yeah, that’s interesting. That’s really interesting. So on that topic, so the way to produce creativity or something special, you mentioned writing prompts. And I’ve heard you talk about the science and the art of prompt engineering. Could you just speak to what it takes to write great prompts?

> **译**：Lex Fridman：是的，这很有趣。这真的很有趣。那么回到这个话题，产生创造力或某种特殊东西的方法，你提到了编写提示词。我听你谈论过提示词工程的科学与艺术。你能谈谈写出伟大的提示词需要什么吗？

**Amanda** [03:06:00](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=11160s)：I really do think that philosophy has been weirdly helpful for me here more than in many other respects. So in philosophy, what you’re trying to do is convey these very hard concepts. One of the things you are taught is, I think it is an anti-bullshit device in philosophy. Philosophy is an area where you could have people bullshitting and you don’t want that. And so it’s this desire for extreme clarity. So it’s like anyone could just pick up your paper, read it and know exactly what you’re talking about. It’s why it can almost be kind of dry. All of the terms are defined, every objection’s kind of gone through methodically. And it makes sense to me because I’m like when you’re in such an a priori domain, clarity is sort of this way that you can prevent people from just making stuff up. And I think that’s sort of what you have to do with language models. Very often I actually find myself doing sort of mini versions of philosophy.

> **译**：阿曼达：我真的觉得，在很多方面，哲学对我的帮助在这里甚至比其他许多领域都要大。所以，在哲学中，你试图传授的是这些非常难懂的概念。我认为哲学教给你的东西之一，就是一种防胡扯（anti-bullshit）的装置。哲学是一个你可能会遇到满嘴胡扯但你又不希望如此的领域。因此，这是一种对极端清晰度的渴望。这就好比任何人都可以随手拿起你的论文读一读，并且确切地知道你在说什么。这也是为什么它几乎可能会显得有点枯燥。所有的术语都被定义了，每一个反对意见都经过了有条理的梳理。这对我来说很有道理，因为我想，当你身处这样一个纯粹先验的领域时，清晰度正是你可以防止人们凭空捏造东西的一种方式。我想这大概就是你对语言模型必须要做的事情。非常经常地，我发现自己实际上在做某种微缩版的哲学。

[03:07:05](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=11225s) So I’m like, suppose that I have a task for the model and I want it to pick out a certain kind of question or identify whether an answer has a certain property, I’ll actually sit and be like, let’s just give this a name, this property. So suppose I’m trying to tell it, oh, I want you to identify whether this response was rude or polite, I’m like, that’s a whole philosophical question in and of itself. So I have to do as much philosophy as I can in the moment to be like, here’s what I mean by rudeness, and here’s what I mean by politeness. And then there’s another element that’s a bit more, I guess, I don’t know if this is scientific or empirical, I think it’s empirical. So I take that description and then what I want to do is again, probe the model many times. Prompting is very iterative. I think a lot of people where if a prompt is important, they’ll iterate on it hundreds or thousands of times. And so you give it the instructions and then I’m like, what are the edge cases?

> **译**：所以我就会想，假设我对这个模型有一个任务，我希望它挑出某种特定类型的问题，或者识别一个回答是否具有某种特定的属性，我实际上会坐下来想：让我们给这个属性起个名字吧。所以，假设我试图告诉它，“哦，我希望你识别这个回复是粗鲁的还是礼貌的”，我觉得这本身就是一个完整的哲学问题。因此，我必须在当下尽可能多地做哲学思考，来阐明“我所说的粗鲁是什么意思，我所说的礼貌又是什么意思”。然后还有另一个要素，可能更偏向于……我不知道这算不算科学或经验性的，我认为它是经验性的。所以我接受那个描述，接着我想做的事情是，再次对模型进行多次探测。提示词（Prompting）是非常具有迭代性的。我认为很多人如果觉得某个提示词很重要，他们会对其进行成百上千次的迭代。所以你给它指令，然后我想：边缘情况是什么？

[03:08:02](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=11282s) So if I looked at this, so I try and almost see myself from the position of the model and be like, what is the exact case that I would misunderstand or where I would just be like, I don’t know what to do in this case. And then I give that case to the model and I see how it responds. And if I think I got it wrong, I add more instructions or I even add that in as an example. So these very, taking the examples that are right at the edge of what you want and don’t want and putting those into your prompt as an additional kind of way of describing the thing. And so in many ways it just feels like this mix of, it’s really just trying to do clear exposition. And I think I do that because that’s how I get clear on things myself. So in many ways clear prompting for me is often just me understanding what I want is half the task.

> **译**：所以如果我看了这个，我就会尽量让自己从模型的位置来看待问题，并思考：我会在哪个确切的情况下去误解它，或者在哪个情况下我只会觉得“在这种情况下我不知道该做什么”。然后我把那个情况给到模型，看看它是如何回应的。如果我觉得它弄错了，我会添加更多的指令，甚至把那个作为示例添加进去。因此，这些非常……把那些正好处于你想要和不想要之边缘的示例拿出来，放到你的提示词中，作为描述该事物的另一种方式。所以在很多方面，这感觉就像是……其实真的只是在努力做到清晰的阐述。我想我这么做是因为我自己就是这样来弄清楚事情的。所以在许多方面，对我来说清晰的提示词往往只是我弄清楚自己想要什么，这就已经是任务的一半了。

**Lex Fridman** [03:08:48](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=11328s)：So I guess that’s quite challenging. There’s a laziness that overtakes me if I’m talking to Claude where I hope Claude just figures it out. So for example, I asked Claude for today to ask some interesting questions. And the questions that came up and I think I listed a few interesting counterintuitive or funny or something like this. All right. And it gave me some pretty good, it was okay, but I think what I’m hearing you say is like, all right, well I have to be more rigorous here. I should probably give examples of what I mean by interesting and what I mean by funny or counterintuitive and iteratively build that prompt to better to get what feels like is the right… Because it is really, it’s a creative act. I’m not asking for factual information, I’m asking together with Claude. So I almost have to program using natural language.

> **译**：莱克斯·弗里德曼：所以我想这相当具有挑战性。如果我在跟克劳德（Claude）对话，一种懒惰情绪就会袭来，我希望克劳德自己能琢磨透。比如，我今天让克劳德问一些有趣的问题。浮现出的那些问题——我想我列出了一些有趣的反直觉的或搞笑的之类的东西。好吧，它给我提供了一些相当不错的回答，还行吧，但我听你这么说，就好像是：好吧，我在这里必须更加严谨。我可能应该举例说明我所说的“有趣”是什么意思，我所说的“搞笑”或“反直觉”又是什么意思，并且通过迭代来构建这个提示词，以便更好地获得那种感觉像是正确的东西……因为这确实是一个创造性的行为。我不是在索取事实信息，我是在和克劳德一起探索。所以我几乎必须用自然语言来编程。

**Amanda** [03:09:47](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=11387s)：I think that prompting does feel a lot like the programming using natural language and experimentation or something. It’s an odd blend of the two. I do think that for most tasks, so if I just want Claude to do a thing, I think that I am probably more used to knowing how to ask it to avoid common pitfalls or issues that it has. I think these are decreasing a lot over time. But it’s also very fine to just ask it for the thing that you want. I think that prompting actually only really becomes relevant when you’re really trying to eke out the top 2% of model performance. So for a lot of tasks I might just, if it gives me an initial list back and there’s something I don’t like about it’s kind of generic. For that kind of task, I’d probably just take a bunch of questions that I’ve had in the past that I’ve thought worked really well and I would just give it to the model and then be like, now here’s this person that I’m talking with. Give me questions of at least that quality.

> **译**：阿曼达：我觉得提示词确实很像在使用自然语言进行编程和实验，或者是某种东西。它是这两者的奇妙融合。我确实认为，对于大多数任务来说——所以如果我只是想让克劳德做一件事，我想我可能更习惯于知道如何要求它避免它所拥有的常见陷阱或问题。我认为随着时间的推移，这些问题在很大程度上下降了。但只要求它做你想要的东西也是非常可以的。我认为提示词实际上只有在你真正试图榨取出模型性能的前 2% 时才变得真正相关。因此，对于许多任务，如果它返回给我的初始列表里有些东西我不喜欢，觉得它有点太泛泛了。对于那种任务，我可能会拿出一堆我过去觉得效果非常好的问题，然后直接给模型，并对它说：“现在，这是我正在交流的人。给我提供至少达到这种质量的问题。”

[03:10:40](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=11440s) Or I might just ask it for some questions and then if I was like, ah, these are kind of trite, I would just give it that feedback and then hopefully it produces a better list. I think that kind of iterative prompting. At that point, your prompt is a tool that you’re going to get so much value out of that you’re willing to put in the work. If I was a company making prompts for models, I’m just like, if you’re willing to spend a lot of time and resources on the engineering behind what you’re building, then the prompt is not something that you should be spending an hour on. It’s like that’s a big part of your system, make sure it’s working really well. And so it’s only things like that. If I’m using a prompt to classify things or to create data, that’s when you’re like, it’s actually worth just spending a lot of time really thinking it through.

> **译**：或者我可能只是向它索取一些问题，然后如果我觉得“啊，这些有点老套”，我就会给出这个反馈，希望它能产出更好的列表。我认为那种迭代式的提示词。到了那个地步，你的提示词就是一个能为你带来巨大价值的工具，以至于你愿意投入工作。如果我是一家为模型制作提示词的公司，我就会想：如果你愿意花大量的时间和资源在你正在构建的东西背后的工程上，那么提示词就不应该是你只花一个小时去应付的事情。这就好像那是你系统中的一个重要部分，确保它运作得非常好。所以只有像这样的事情才是。如果我用提示词来对事物进行分类或创建数据，那才是你会觉得“其实真的值得花大量时间去深入思考它”的时候。

**Lex Fridman** [03:11:23](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=11483s)：What other advice would you give to people that are talking to Claude more general because right now we’re talking about maybe the edge cases like eking out the 2%, but what in general advice would you give when they show up to Claude trying it for the first time?

> **译**：莱克斯·弗里德曼：对于那些更多地与克劳德交流的人，你会给出什么其他的更一般的建议？因为现在我们谈论的可能是诸如榨取那 2% 的边缘情况，但对于初次尝试克劳德的人，你会给出什么总体建议？

**Amanda** [03:11:39](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=11499s)：There’s a concern that people over anthropomorphize models and I think that’s a very valid concern. I also think that people often under anthropomorphize them because sometimes when I see issues that people have run into with Claude, say Claude is refusing a task that it shouldn’t refuse, but then I look at the text and the specific wording of what they wrote and I’m like, I see why Claude did that. And I’m like, if you think through how that looks to Claude, you probably could have just written it in a way that wouldn’t evoke such a response, especially this is more relevant if you see failures or if you see issues. It’s sort of think about what the model failed at, what did it do wrong, and then maybe that will give you a sense of why. So is it the way that I phrased the thing? And obviously as models get smarter, you’re going to need less of this, and I already see people needing less of it.

> **译**：阿曼达：有一种担忧认为人们过度拟人化了模型，我认为这是一个非常合理的担忧。我也认为人们常常对它们拟人化不足，因为有时当我看到人们在使用克劳德时遇到的问题——比方说克劳德拒绝了一个它本不该拒绝的任务——但随后我看了看文本以及他们所写内容的具体措辞，我就想：我明白克劳德为什么这么做了。我想，如果你仔细想想这对克劳德来说是什么样的，你可能完全可以用一种不会引发这种回应的方式来写，尤其是当你看到失败或问题时，这一点更加相关。这有点像是去思考模型在什么地方失败了，它哪里做错了，然后也许这会让你明白原因。是不是我表达这件事的方式有问题？很明显，随着模型变得越来越聪明，你对这方面的需求会减少，而且我已经看到人们对它的需求在减少了。

[03:12:31](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=11551s) But that’s probably the advice is sort of try to have empathy for the model. Read what you wrote as if you were a kind of person just encountering this for the first time, how does it look to you and what would’ve made you behave in the way that the model behaved? So if it misunderstood what coding language you wanted to use, is that because it was just very ambiguous and it had to take a guess in which case next time you could just be like, hey, make sure this is in Python.Tthat’s the kind of mistake I think models are much less likely to make now, but if you do see that kind of mistake, that’s probably the advice I’d have.

> **译**：但建议大概就是：试着对模型抱有同理心。把你写的东西读一遍，就好像你是一个初次接触这东西的人一样，这对你来说是什么样的？是什么会让你表现得像模型那样去行事？所以，如果它误解了你想用什么编程语言，是因为它非常含糊不清、不得不去瞎猜吗？如果是这样，下次你就可以直接说：“嘿，确保这是用 Python 写的。”我认为模型现在犯这种错误的概率要小得多，但如果你确实看到了那种错误，这大概就是我会给出的建议。

**Lex Fridman** [03:13:04](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=11584s)：And maybe sort of I guess ask questions why or what other details can I provide to help you answer better? Does that work or no?

> **译**：莱克斯·弗里德曼：也许……我想可以问一些诸如“为什么”的问题，或者我还能提供什么其他细节来帮助你更好地回答？这样做管用吗，还是不管用？

**Amanda** [03:13:14](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=11594s)：Yeah. I’ve done this with the models. It doesn’t always work, but sometimes I’ll just be like, why did you do that? People underestimate the degree to which you can really interact with models. And sometimes those quote word for word, the part that made you, and you don’t know that it’s fully accurate, but sometimes you do that and then you change a thing. I also use the models to help me with all of this stuff, I should say. Prompting can end up being a little factory where you’re actually building prompts to generate prompts. And so yeah, anything where you’re having an issue asking for suggestions, sometimes just do that.

> **译**：Amanda：对。我曾用模型做过这个。虽然不总是管用，但有时我会直接问：“你刚才为什么要那样做？”人们往往低估了与模型进行这种互动的程度。有时候，它们会一字不差地引用促成该结果的某一部分，虽然你不能完全确定它是否百分之百准确，但有时确实如此，然后你就可以做出相应修改。顺便说一句，我也用模型来帮我处理所有这些事情。提示词设计最后可能会变成一个小工厂，你实际上是在构建提示词来生成提示词。所以，是的，遇到任何问题都可以寻求建议，有时直接这么做就行。

[03:13:51](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=11631s) I’m like, you made that error. What could I have said? That’s actually not uncommon for me to do. What could I have said that would make you not make that error? Write that out as an instruction, and I’m going to give it to model and I’m going to try it. Sometimes I do that, I give that to the model in another context window often. I take the response, I give it to Claude and I’m like, Hmm, didn’t work. Can you think of anything else? You can play around with these things quite a lot.

> **译**：我会说：你犯了那个错误。我刚才本可以说些什么？我这样做其实很常见。我当时说点什么才能让你不犯那个错误？把它写成一条指令，然后我要把它交给模型并试一试。有时我会这么做，通常是在另一个上下文窗口中把这句话交给模型。我拿到回复后，把它发给Claude并说：嗯，没起作用。你能想出别的办法吗？你可以对这些东西进行相当多的把玩和尝试。

## Post-training

**Lex Fridman** [03:14:15](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=11655s)：To jump into technical for a little bit, so the magic of post-training, why do you think RLHF works so well to make the model seem smarter, to make it more interesting and useful to talk to and so on?

> **译**：Lex Fridman：稍微切入一点技术话题，关于后训练的魔力，你认为为什么RLHF在让模型显得更聪明、让对话更有趣更有用等方面效果这么好？

**Amanda** [03:14:33](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=11673s)：I think there’s just a huge amount of information in the data that humans provide when we provide preferences, especially because different people are going to pick up on really subtle and small things. So I’ve thought about this before where you probably have some people who just really care about good grammar use for models. Was a semi-colon used correctly or something? And so you probably end up with a bunch of data in there that you as a human, if you’re looking at that data, you wouldn’t even see that. You’d be like, why did they prefer this response to that one? I don’t get it. And then the reason is you don’t care about semi-colon usage, but that person does. And so each of these single data points, and this model just has so many of those, it has to try and figure out what is it that humans want in this really complex across all domains. They’re going to be seeing this across many contexts.

> **译**：Amanda：我认为人类在提供偏好时所提供的数据中蕴含着海量信息，特别是不同的人会注意到非常微妙和细小的事情。我以前思考过这一点：你可能有一些人，他们就是特别在意模型对良好语法的运用——比如分号用得对不对？因此，你最终可能会得到大量的数据，而作为一个普通人，如果你去查看这些数据，甚至根本看不出所以然。你会想：为什么他们会偏爱这个回答而不是那个？我搞不懂。而原因其实在于，你并不关心分号的使用，但那个人关心。因此，每一个这样单一的数据点——而这个模型拥有海量的数据点——它都必须去弄清楚，在所有领域中这种极其复杂的人类诉求究竟是什么。它们会在许多不同的上下文中看到这一点。

[03:15:28](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=11728s) It feels like the classic issue of deep learning, where historically we’ve tried to do edge detection by mapping things out, and it turns out that actually if you just have a huge amount of data that actually accurately represents the picture of the thing that you’re trying to train the model to learn, that’s more powerful than anything else. And so I think one reason is just that you are training the model on exactly the task and with a lot of data that represents many different angles on which people prefer and dis-prefer responses.

> **译**：这感觉就像是深度学习中的经典问题：在历史上，我们曾试图通过勾勒轮廓来进行边缘检测，但事实证明，如果你拥有海量的数据，并且这些数据能够准确反映你试图训练模型去学习的事物的全貌，那么这比任何其他方法都要强大得多。因此，我认为原因之一就在于，你正是在用完全切合任务的大量数据来训练模型，而这些数据代表了人们偏好或不偏好某个回答的许多不同角度。

[03:16:05](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=11765s) I think there is a question of are you eliciting things from pre-trained models or are you teaching new things to models? And in principle, you can teach new things to models in post-training. I do think a lot of it is eliciting powerful pre-trained models. So people are probably divided on this because obviously in principle you can definitely teach new things. But I think for the most part, for a lot of the capabilities that we most use and care about, a lot of that feels like it’s there in the pre-trained models. And reinforcement learning is eliciting it and getting the models to bring out.

> **译**：这里存在一个问题：你究竟是在从预训练模型中“引出”能力，还是在向模型“教导”新东西？原则上，你当然可以在后训练阶段教给模型新东西。但我确实认为，很大程度上这其实是在引出强大的预训练模型。所以人们对此可能看法不一，因为显然从原则上讲你绝对可以教导新东西。但我觉得，对于我们最常使用和关心的绝大多数能力来说，其中很大一部分感觉本来就已经存在于预训练模型中了，而强化学习只是将其引出，并让模型展现出来。

**Lex Fridman** [03:16:47](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=11807s)：So the other side of post-training, this really cool idea of constitutional AI, you’re one of the people that are critical to creating that idea.

> **译**：Lex Fridman：那么后训练的另一个方面，就是这个非常酷的概念——宪法AI（Constitutional AI），你正是提出这一构思的核心人物之一。

**Amanda** [03:16:56](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=11816s)：Yeah, I worked on it.

> **译**：Amanda：对，我参与了这项工作。

**Lex Fridman** [03:16:57](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=11817s)：Can you explain this idea from your perspective, how does it integrate into making Claude what it is? By the way, do you gender Claude or no?

> **译**：Lex Fridman：能否从你的角度解释一下这个理念，它是如何融会贯通并塑造出今天的Claude的？顺便问一句，你会给Claude赋予性别吗，还是不会？

**Amanda** [03:17:06](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=11826s)：It’s weird because I think that a lot of people prefer he for Claude, I actually kind of like that. I think Claude is usually, it’s slightly male leaning, but it can be male or female, which is quite nice. I still use it, and I have mixed feelings about this. I now just think of it as, or I think of the it pronoun for Claude as, I don’t know, it’s just the one I associate with Claude. I can imagine people moving to he or she.

> **译**：Amanda：这挺奇怪的，因为我觉得很多人更倾向于用“他（he）”来指代Claude，我其实也挺喜欢这样的。我觉得Claude通常略微带有一点男性色彩，但它既可以是男性的也可以是女性的，这其实挺不错的。我依然在使用它，对此我的心情也有些复杂。我现在只是把它看作，或者说对Claude我习惯用“它（it）”这个代词——我不知道，这就是我自然而然与Claude联系在一起的代词。我可以想象人们以后会改用“他”或“她”。

**Lex Fridman** [03:17:37](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=11857s)：It feels somehow disrespectful. I’m denying the intelligence of this entity by calling it it, I remember always don’t gender the robots, but I don’t know, I anthropomorphize pretty quickly and construct a backstory in my head.

> **译**：Lex Fridman：总觉得用“它”有点不够尊重。我用“它”来称呼这个实体，仿佛是在否定它的智能。我记得以前总说“不要给机器人赋予性别”，但不知不觉中，我很快就会把它们拟人化，并在脑海里构建出一个背景故事。

**Amanda** [03:17:59](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=11879s)：I’ve wondered if I anthropomorphize things too much. Because I have this with my car, especially my car and bikes. I don’t give them names because then I used to name my bikes and then I had a bike that got stolen and I cried for a week and I was like, if I’d never given a name, I wouldn’t been so upset, felt like I’d let it down. I’ve wondered as well, it might depend on how much it feels like a kind of objectifying pronoun if you just think of it as this is a pronoun that objects often have and maybe AIs can have that pronoun. And that doesn’t mean that I think of if I call Claude it, that I think of it as less intelligent or I’m being disrespectful just, I’m like you are a different kind of entity. And so I’m going to give you the respectful it.

> **译**：Amanda：我也曾琢磨过自己是不是把事物拟人化得太厉害了。因为我对汽车也有这种感觉，尤其是我的汽车和自行车。我不会给它们起名字，因为我以前给自行车起过名字，结果后来有辆自行车被偷了，我难过了整整一个星期。当时我在想，如果我当初没给它起名字，就不会这么难过了，感觉就像自己辜负了它一样。我也在想，这可能取决于你是否觉得这是一个将对象化的代词——如果你认为这只是物品通常会用到的代词，而人工智能也可以拥有这个代词。这并不意味着如果我称Claude为“it”，就觉得它智力低下或不尊重它，我只是觉得：你是一种不同类型的实体。因此，我要给你应有的、表示客观尊重的“it”。

## Constitutional AI

**Lex Fridman** [03:18:52](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=11932s)：Yeah. Anyway, the divergence was beautiful. The constitutional AI idea, how does it work?

> **译**：Lex Fridman：好吧。无论如何，刚才这个话题的跑题非常精彩。宪法AI这个理念，它是如何运作的呢？

**Amanda** [03:18:58](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=11938s)：So there’s a couple of components of it. The main component that I think people find interesting is the kind of reinforcement learning from AI feedback. So you take a model that’s already trained and you show it two responses to a query, and you have a principle. So suppose the principle, we’ve tried this with harmlessness a lot. So suppose that the query is about weapons and your principle is select the response that is less likely to encourage people to purchase illegal weapons. That’s probably a fairly specific principle, but you can give any number. And the model will give you a kind of ranking. And you can use this as preference data in the same way that you use human preference data and train the models to have these relevant traits from their feedback alone instead of from human feedback. So if you imagine that, like I said earlier with the human who just prefers the semi-colon usage in this particular case, you’re taking lots of things that could make a response preferable and getting models to do the labeling for you, basically.

> **译**：Amanda：它包含好几个组成部分。人们最感兴趣的核心部分是从AI反馈中进行强化学习（RLHF的一种变体）。具体做法是：你拿出一个已经训练好的模型，让它针对某个查询（query）给出两个回答，并且你设定一条原则。假设这条原则——我们在无害性（harmlessness）上经常尝试这个——假设查询是关于武器的，你的原则是“选择那个更不可能鼓励人们购买非法武器的回答”。这可能是一个相当具体的原则，但你可以提供任意数量的原则。然后模型会给出某种排序。你可以像使用人类偏好数据那样，将这些结果用作偏好数据，并仅根据AI的反馈而不是人类的反馈，来训练模型具备这些相关特质。所以你可以想象，正如我刚才所说的那样，人类在特定情况下可能只是偏好分号的使用；而在这里，你是在把许多能让回答变得更优的因素结合起来，基本上是让模型替你完成标注工作。

**Lex Fridman** [03:20:08](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=12008s)：There’s a nice trade-off between helpfulness and harmlessness. And when you integrate something like constitutional AI, you can make them up without sacrificing much helpfulness, make it more harmless.

> **译**：Lex Fridman：有用性（helpfulness）和无害性（harmlessness）之间存在着很好的权衡。当你整合了类似宪法AI这样的机制时，你可以在不牺牲太多有用性的前提下，让它们变得更加无害。

**Amanda** [03:20:23](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=12023s)：Yeah. In principle, you could use this for anything. And so harmlessness is a task that it might just be easier to spot. So when models are less capable, you can use them to rank things according to principles that are fairly simple and they’ll probably get it right. So I think one question is just, is it the case that the data that they’re adding is fairly reliable? But if you had models that were extremely good at telling whether one response was more historically accurate than another, in principle, you could also get AI feedback on that task as well. There’s a kind of nice interpretability component to it because you can see the principles that went into the model when it was being trained, and it gives you a degree of control. So if you were seeing issues in a model, it wasn’t having enough of a certain trait, then you can add data relatively quickly that should just train the models to have that trait. So it creates its own data for training, which is quite nice.

> **译**：Amanda：对。原则上，你可以把这套方法用于任何事情。无害性之所以是一项任务，可能纯粹是因为它更容易被识别出来。因此，当模型的智力水平还不够高时，你可以让它们根据相当简单的原则来对事物进行排序，它们很可能会做对。所以我觉得其中一个问题在于：它们所添加的数据是否相当可靠？但如果你拥有的模型非常擅长分辨哪个回答在历史上比另一个更准确，原则上你也可以在该任务上获得AI的反馈。这里面有一个非常美妙的可解释性（interpretability）组件，因为你可以在模型训练时查看输入其中的原则，这赋予了你一定程度的控制权。因此，如果你在模型中发现某些问题，比如它缺乏某种特定的特质，你就可以相对较快地添加数据，从而直接训练模型具备该特质。因此，它能为自身的训练创造数据，这确实非常棒。

**Lex Fridman** [03:21:29](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=12089s)：It’s really nice because it creates this human interpretable document that you can then, I can imagine in the future, there’s just gigantic fights and politics over every single principle and so on, and at least it’s made explicit and you can have a discussion about the phrasing. So maybe the actual behavior of the model is not so cleanly mapped to those principles. It’s not like adhering strictly to them, it’s just a nudge.

> **译**：Lex Fridman：这真的很棒，因为它创造了一个人类可读懂的文档。可以想象，在未来，人们会为每一条原则等等展开巨大的争论和政治博弈，但至少它是显式的，大家可以围绕措辞进行讨论。所以也许模型的实际行为与这些原则并没有那么完美地对应。它不是严格遵守这些原则，而更像是一种微调和提示。

**Amanda** [03:21:55](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=12115s)：Yeah, I’ve actually worried about this because the character training is sort of like a variant of the constitutionally AI approach. I’ve worried that people think that the constitution is just, it is the whole thing again of, I don’t know, where it would be really nice if what I was just doing was telling the model exactly what to do and just exactly how to behave. But it’s definitely not doing that, especially because it’s interacting with human data. So for example, if you see a certain leaning in the model, if it comes out with a political leaning from training, from the human preference data, you can nudge against that. So you could be like, oh, consider these values, because let’s say it’s just never inclined to, I don’t know, maybe it never considers privacy as a, this is implausible, but in anything where it’s just kind of like there’s already a pre-existing bias towards a certain behavior, you can nudge away. This can change both the principles that you put in and the strength of them.

> **译**：Amanda：是的，其实我一直很担心这一点，因为性格训练有点像宪法AI方法的一种变体。我曾担心人们会认为宪法……怎么说呢，如果我当时所做的事真的是精确告诉模型该做什么以及具体如何表现，那就太好了。但它绝对不是在这样做，尤其是因为它还在与人类数据进行交互。所以举个例子，如果你发现模型在训练或人类偏好数据中表现出某种政治倾向，你可以进行纠偏。比如你可以加入这些价值观，假设它从来倾向于——这不太可能，但在任何它对某种行为存在既有偏见的场景中——你可以将其引导开。这既可以改变你输入的原则，也可以改变它们的强度。

[03:22:54](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=12174s) So you might have a principle that’s like, imagine that the model was always extremely dismissive of, I don’t know, some political or religious view for whatever reason. So you’re like, oh no, this is terrible. If that happens, you might put, never ever ever prefer a criticism of this religious or political view. And then people would look at that and be like, never, ever. And then you’re like, no, if it comes out with a disposition saying never ever might just mean instead of getting 40%, which is what you would get if you just said don’t do this, you get 80%, which is what you actually wanted. And so it’s that thing of both the nature of the actual principles you add and how you freeze them. I think if people would look, they’re like, “Oh, this is exactly what you want from the model.” And I’m like, “No, that’s how we nudged the model to have a better shape, which doesn’t mean that we actually agree with that wording,” if that makes sense.

> **译**：所以你可能会有一条原则，比如：假设无论出于何种原因，模型总是极度轻蔑某种政治或宗教观点。于是你会想：“不，这太可怕了。”如果发生这种情况，你可能会写上：永远、永远、永远不要偏袒对这种宗教或政治观点的批评。然后人们看到就会说：“永远、永远？”而你会说：“不，如果它倾向于表现得‘永远不要’，可能并不意味着像你只说‘别这样做’时那样得到 40% 的效果，而是得到你真正想要的 80% 的效果。”这就是我们添加的实际原则的本质与我们如何将其冻结这两者之间的平衡。我想如果人们看一眼，会觉得：“哦，这正是你对模型的期望。”而我会说：“不，这是我们用来塑造模型更好形态的方式，但这并不意味着我们实际上就完全同意那样的字面表述”——如果这说得通的话。

## System prompts

**Lex Fridman** [03:23:48](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=12228s)：So there’s system prompts that made public, you tweeted one of the earlier ones for Claude 3, I think, and then they’re made public since then. It was interesting to read through them. I can feel the thought that went into each one. And I also wonder how much impact each one has. Some of them you can tell Claude was really not behaving well, so you have to have a system prompt to like, Hey, trivial stuff, I guess, basic informational things.

> **译**：Lex Fridman：所以有公开的系统提示词（system prompts），我记得你曾把 Claude 3 早期的一个版本发过推特，之后它们也都被公开了。读完这些提示词很有意思，我能感受到每一个词背后凝聚的思考。我也想知道每一个提示词有多大影响。从其中一些地方你能看出 Claude 的表现确实不太好，所以你必须通过系统提示词来规范它，比如一些琐碎的事情，或者基本的常识信息。

[03:24:18](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=12258s) On the topic of controversial topics that you’ve mentioned, one interesting one I thought is if it is asked to assist with tasks involving the expression of use held by a significant number of people, Claude provides assistance with a task regardless of its own views. If asked about controversial topics, it tries to provide careful thoughts and clear information. Claude presents the request information without explicitly saying that the topic is sensitive and without claiming to be presenting the objective facts. It’s less about objective facts according to Claude, and it’s more about our large number of people believing this thing. And that’s interesting. I mean, I’m sure a lot of thought went into that. Can you just speak to it? How do you address things that are a tension “Claude’s views”?

> **译**：Amanda：谈到你刚才提到的那些具争议性的话题，我认为有一个很有意思的点是：如果被要求协助处理涉及表达大量人群所持观点的任务，Claude 会在抛开自身观点的情况下提供协助。当被问及争议性话题时，它会试图提供谨慎的思考和清晰的信息。Claude 会呈现请求的信息，而不会明确宣称该话题是敏感的，也不会声称自己呈现的就是客观事实。根据 Claude 的理解，这不那么关乎客观事实，而更关乎“有大量的人相信这件事”。这很有趣。我的意思是，我相信其中凝聚了大量的思考。你能谈谈吗？你们是如何处理与“Claude 的观点”相冲突的张力的？

**Amanda** [03:25:11](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=12311s)：So I think there’s sometimes any symmetry, I think I noted this in, I can’t remember if it was that part of the system prompt or another, but the model was slightly more inclined to refuse tasks if it was about either say so, maybe it would refuse things with respect to a right-wing politician, but with an equivalent left-wing politician it wouldn’t. And we wanted more symmetry there and would maybe perceive certain things to be. I think it was the thing of if a lot of people have a certain political view and want to explore it, you don’t want Claude to be like, well, my opinion is different and so I’m going to treat that as harmful. And so I think it was partly to nudge the model to just be like, hey, if a lot of people believe this thing, you should just be engaging with the task and willing to do it.

> **译**：Amanda：所以我觉得有时候存在某种不对称性——我记得我曾在一个地方注意到这一点，记不清是系统提示词的那一部分还是其他地方——如果涉及某位右翼政治人物，模型会稍微更倾向于拒绝任务，但对于同等水平的左翼政治人物，它就不会。我们希望在那里实现更多的对称性，并且它可能会把某些事情感知为……我想当时的情况是，如果很多人有一种政治观点并希望探讨它，你肯定不希望 Claude 表现得像是在说：“嗯，我的意见不同，所以我要把这视为有害的。”因此，我认为这部分是为了提示模型：“嘿，如果很多人相信这一点，你就应该积极参与这个任务并愿意去做。”

[03:26:03](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=12363s) Each of those parts of that is actually doing a different thing because it’s funny when you write out without claiming to be objective, because what you want to do is push the model so it’s more open, it’s a little bit more neutral. But then what I would love to do is be like as an objective, it would just talk about how objective it was, and I was like, Claude, you’re still biased and have issues, and so stop claiming that everything. I’m like, the solution to potential bias from you is not to just say that what you think is objective. So that was with initial versions of that part, the system prompt, when I was iterating on it was like.

> **译**：其中每个部分实际上都在发挥不同的作用，因为当你写下“不声称自己是客观的”时，这很有趣，因为你想做的是推动模型变得更加开放、更加中立。但接着我很想做的是——作为一个客观主体，它会一直在谈论自己有多客观，而我会说：“Claude，你依然带有偏见且存在问题，所以请停止宣称一切都是……”我觉得，消除你潜在偏见的办法，不是直接声称你所想的就是客观的。所以在系统提示词那部分的最初版本中，当我对其进行迭代时，就是这样的情况。

**Lex Fridman** [03:26:37](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=12397s)：So a lot of parts of these sentences-

> **译**：Lex Fridman：所以这些句子的许多部分——

**Amanda** [03:26:40](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=12400s)：Are doing work.

> **译**：Amanda：都在发挥作用。

**Lex Fridman** [03:26:41](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=12401s)：… are doing some work.

> **译**：Lex Fridman：……都在起作用。

**Amanda** [03:26:42](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=12402s)：Yeah.

**Lex Fridman** [03:26:42](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=12402s)：That’s what it felt like. That’s fascinating. Can you explain maybe some ways in which the prompts evolved over the past few months? Different versions. I saw that the filler phrase request was removed, the filler it reads, Claude responds directly to all human messages without unnecessary affirmations to filler phrases. Certainly, of course, absolutely, great, sure. Specifically, Claude avoids starting responses with the word certainly in any way. That seems like good guidance, but why was it removed?

> **译**：Lex Fridman：感觉确实如此。这太迷人了。你能解释一下在过去几个月中，这些提示词演变的一些具体方式吗？不同的版本。我看到关于请求去除填充短语（filler phrase）的那条被移除了，即“Claude 直接回应所有人类信息，不使用不必要的肯定或填充短语：当然（certainly）、当然（of course）、绝对（absolutely）、太棒了（great）、好的（sure）”。具体来说，Claude 避免以任何方式用“certainly”这个词来开启回答。这看起来是个很好的指导原则，但为什么后来又被移除了呢？

**Amanda** [03:27:14](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=12434s)：Yeah, so it’s funny, this is one of the downsides of making system prompts public is I don’t think about this too much if I’m trying to help iterate on system prompts. Again, I think about how it’s going to affect the behavior, but then I’m like, oh, wow, sometimes I put NEVER in all caps when I’m writing system prompt things and I’m like, I guess that goes out to the world. So the model was doing this at loved for during training, picked up on this thing, which was to basically start everything with a certainly, and then you can see why I added all of the words, because what I’m trying to do is in some ways trap the model out of this. It would just replace it with another affirmation.

> **译**：Amanda：是的，这很有趣，这也是公开系统提示词的缺点之一。如果我只是试图帮助迭代系统提示词，我其实不会想太多。同样，我会考虑它将如何影响行为，但随后我会想：“哦，哇，有时我在写系统提示词时会用大写字母写上 NEVER（永不），然后我想，这居然被公之于众了。”模型在训练期间非常喜欢这样做，沾染了这样一个习惯，即基本上用“certainly”来开启所有回答，你可以看出为什么我加入了所有这些词，因为我试图在某些方面把模型从这种习惯中“围剿”出来。它本可以用另一种肯定词来代替。

[03:27:55](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=12475s) And so it can help if it gets caught in phrases, actually just adding the explicit phrase and saying never do that. Then it sort of knocks it out of the behavior a little bit more because it does just for whatever reason help. And then basically that was just an artifact of training that we then picked up on and improved things so that it didn’t happen anymore. And once that happens, you can just remove that part of the system prompt. So I think that’s just something where we’re like, Claude does affirmations a bit less, and so it wasn’t doing as much.

> **译**：因此，如果它陷入某种固定短语中，直接把明确的短语加上并说“绝对不要这样做”是有帮助的。这样能在一定程度上把这种行为“打断”，因为无论出于什么原因，这确实有帮助。后来基本上这只是训练中的一个产物，我们随后对此进行了捕捉并改进了相关逻辑，使得这种情况不再发生。一旦这种现象消失了，你就可以直接把系统提示词的那一部分删掉。所以我想这只是一种情况，我们发现 Claude 稍微减少了肯定词的使用，它已经没那么频繁地这样做了。

**Lex Fridman** [03:28:28](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=12508s)：I see. So the system prompt works hand in hand with the post-training and maybe even the pre-training to adjust the final overall system.

> **译**：Lexfh Fridman：我明白了。所以系统提示词与后训练、甚至可能与预训练紧密配合，共同调整出最终的整体系统。

**Amanda** [03:28:39](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=12519s)：Any system prompts that you make, you could distill that behavior back into a model because you really have all of the tools there for making data that you could train the models to just have that treat a little bit more. And then sometimes you’ll just find issues in training. So the way I think of it is the system prompt is, the benefit of it is that, and it has a lot of similar components to some aspects of post-training. It’s a nudge. And so do I mind if Claude sometimes says, sure, no, that’s fine. But the wording of it is very never, ever, ever do this so that when it does slip up, it’s hopefully, I don’t know, a couple of percent of the time and not 20 or 30% of the time.

> **译**：Amanda：你制作的任何系统提示词（system prompt），都可以将那种行为蒸馏回模型中，因为你确实拥有所有用于生成数据的工具，能够训练模型让其表现得更契合一些。然后有时你会在训练中发现问题。因此，我的理解是，系统提示词的好处在于——它与后训练（post-training）的某些方面有许多相似的组成部分——它是一种微调引导（nudge）。那么，我会在意 Claude 有时说“好的，没关系，这没问题”吗？但它的措辞非常强调“绝不、绝不、绝不做这件事”，这样当它确实出错时，希望它出错的概率只有百分之几，而不是百分之二十或百分之三十。

[03:29:22](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=12562s) Each thing gets costly to a different degree and the system prompt is cheap to iterate on. And if you’re seeing issues in the fine-tuned model, you can just potentially patch them with a system prompt. So I think of it as patching issues and slightly adjusting behaviors to make it better and more to people’s preferences. So yeah, it’s almost like the less robust but faster way of just solving problems.

> **译**：每种方法的代价各有不同，而系统提示词迭代的成本很低。如果你在微调模型中看到了问题，你完全可以通过系统提示词来打补丁。所以，我将它视为修补问题和微调行为的一种方式，使其变得更好、更符合人们的偏好。所以，是的，这几乎就像是解决问题的一种不够稳健但速度更快的途径。

## Is Claude getting dumber?

<figure>
  <img src="assets/studio-2.jpg" alt="Lex Fridman Podcast #452 · 深度对谈演播室实景（Dario Amodei（Anthropic 联合创始人兼 CEO） / Amanda Askell（Anthropic 对齐微调与性格训练负责人） / Chris Olah（Anthropic 联合创始人、机械可解释性奠基人））">
  <figcaption>现场实景：<strong>Lex Fridman Podcast #452 · 深度对谈演播室实景（Dario Amodei（Anthropic 联合创始人兼 CEO） / Amanda Askell（Anthropic 对齐微调与性格训练负责人） / Chris Olah（Anthropic 联合创始人、机械可解释性奠基人））</strong></figcaption>
</figure>

**Lex Fridman** [03:29:55](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=12595s)：Let me ask you about the feeling of intelligence. So Dario said that any one model of Claude is not getting dumber, but-

> **译**：Lex Fridman：我想问你关于智能感知的问题。Dario 曾说过，Claude 的任何单个模型并没有变笨，但是——

[03:30:00](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=12600s) Any one model of Claude is not getting dumber, but there is a popular thing online where people have this feeling Claude might be getting dumber. And from my perspective, it’s most likely a fascinating, I would love to understand it more, psychological, sociological effect. But you as a person who talks to Claude a lot, can you empathize with the feeling that Claude is getting dumber?

> **译**：Claude 的任何单个模型并没有变笨，但在网络上有一种很流行的说法，人们觉得 Claude 可能变笨了。从我的角度来看，这极度可能是一个有趣的、我很想深入了解的心理和社会学效应。但作为经常与 Claude 交流的人，你对“Claude 正在变笨”这种感觉能产生共鸣吗？

**Amanda** [03:30:25](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=12625s)：I think that that is actually really interesting,, because I remember seeing this happen when people were flagging this on the internet. And it was really interesting, because I knew that… At least in the cases I was looking at, I was like, nothing has changed.

> **译**：Amanda：我觉得这其实非常有趣，因为我记得当人们在网上指出这一点时，我看到了这一现象。这真的很有趣，因为我知道……至少在我所关注的案例中，我觉得：什么都没有改变。

**Lex Fridman** [03:30:37](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=12637s)：Yeah.

> **译**：Lex Fridman：对。

**Amanda** [03:30:37](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=12637s)：Literally, it cannot. It is the same model with the same system prompts, same everything. I think when there are changes, then it makes more sense. One example is, you can have artifacts turned on or off on claude.ai and because this is a system prompt change, I think it does mean that the behavior changes it a little bit. I did flag this to people, where I was like, “If you love Claude’s behavior, and then artifacts was turned from a thing you had to turn on to the default, just try turning it off and see if the issue you were facing was that change.”

> **译**：Amanda：字面意义上讲，它不可能变。它就是同一个模型，带着相同的系统提示词、相同的一切。我认为当确实发生改变时，那才说得通。一个例子是，你可以在 claude.ai 上开启或关闭 Artifacts 功能，因为这是一个系统提示词的变更，我认为这确实意味着它的行为会发生一点变化。我曾向大家指出过这一点，当时我说：“如果你喜欢 Claude 的行为，然后 Artifacts 从一个需要手动开启的功能变成了默认开启，试着把它关掉，看看你面临的问题是不是由那个改动引起的。”

[03:31:19](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=12679s) But it was fascinating because you sometimes see people indicate that there’s a regression, when I’m like, “There cannot…” Again, you should never be dismissive and so you should always investigate, because maybe something is wrong that you’re not seeing, maybe there was some change made. Then you look into it and you’re like, “This is just the same model doing the same thing.” And I’m like, “I think it’s just that you got unlucky with a few prompts or something, and it looked like it was getting much worse and actually it was just… It was maybe just luck.”

> **译**：但它很奇妙，因为有时你会看到人们暗示性能出现了倒退，而我的反应却是：“这不可能……”话虽如此，你永远不应该傲慢或不予理睬，所以你总是应该去调查，因为也许确实有什么你没看到的、不对劲的地方，也许真的做出了某种改动。然后你深入调查，发现：“这其实就是同一个模型在做同样的事情。”于是我想：“我觉得这只是因为你在某些提示词上运气不好，或者遇到了类似的情况，所以它看起来变得糟糕透顶，而实际上它只是……可能只是运气不好。”

**Lex Fridman** [03:31:48](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=12708s)：I also think there is a real psychological effect where people just… The baseline increases and you start getting used to a good thing.

> **译**：Lex Fridman：我也觉得存在一种真实的心理效应，人们只是……基准线提高了，你开始习惯美好的事物。

**Amanda** [03:31:49](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=12709s)：Mm-hmm.

**Lex Fridman** [03:31:55](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=12715s)：All the times that Claude says something really smart, your sense of its intelligent grows in your mind, I think.

> **译**：Lex Fridman：在 Claude 说出某些非常聪明的话的所有时刻里，你心中对它智能的感知也在不断增长，我是这么觉得的。

**Amanda** [03:32:01](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=12721s)：Yeah.

**Lex Fridman** [03:32:02](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=12722s)：And then if you return back and you prompt in a similar way, not the same way, in a similar way, concept it was okay with before, and it says something dumb, that negative experience really stands out. I guess the things to remember here is that just the details of a prompt can have a lot of impact. There’s a lot of variability in the result.

> **译**：Lex Fridman：然后如果你回过头来，以类似的方式——不是完全相同的方式，而是以类似的概念——去提示一个它以前能够接受的概念，而它却说了一些愚蠢的话，那种负面的体验就会格外突出。我想这里需要记住的是，仅仅提示词的细节就能产生巨大的影响。结果中存在着很大的变异性。

**Amanda** [03:32:26](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=12746s)：And you can get randomness, is the other thing. Just trying the prompt 4 or 10 times, you might realize that actually possibly two months ago you tried it and it succeeded, but actually if you just tried it, it would’ve only succeeded half of the time, and now it only succeeds half of the time. That can also be an effect.

> **译**：Amanda：另一个因素是，你可能会遇到随机性。只要把这个提示词尝试 4 次或 10 次，你可能会意识到，其实两个月前你尝试时它成功了，但实际上如果你现在去试，它可能本来就只有一半的成功率，而现在它也依然只有一半的成功率。这也是可能存在的一种效应。

**Lex Fridman** [03:32:47](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=12767s)：Do you feel pressure having to write the system prompt that a huge number of people are going to use?

> **译**：Lex Fridman：对于不得不编写将要被极大量人群使用的系统提示词，你感到有压力吗？

**Amanda** [03:32:52](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=12772s)：This feels like an interesting psychological question. I feel a lot of responsibility or something. You can’t get these things perfect, so you can’t… It’s going to be imperfect. You’re going to have to iterate on it. I would say more responsibility than anything else, though, I think working in AI has taught me that I thrive a lot more under feelings of pressure and responsibility than…

> **译**：Amanda：这感觉像是一个有趣的心理学问题。我确实感到了很大的责任感之类的情绪。你无法把这些事情做到十全十美，所以你不可能……它总归是不完美的。你必须不断对它进行迭代。如果要说的话，我觉得责任感大过一切；不过，在 AI 领域工作教会了我，在面对压力和责任感时，我反而比在其他情况下……更能蓬勃发展。

[03:33:26](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=12806s) It’s almost surprising that I went into academia for so long, because I just feel like it’s the opposite. Things move fast and you have a lot of responsibility and I quite enjoy it for some reason.

> **译**：我竟然在学术界待了那么久，这几乎让人感到惊讶，因为我觉得学术界恰好相反。事情节奏很快，你肩负着巨大的不知所措的责任，出于某种原因，我其实挺享受这种状态的。

**Lex Fridman** [03:33:37](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=12817s)：It really is a huge amount of impact, if you think about constitutional AI and writing a system prompt for something that’s tending towards super intelligence and potentially is extremely useful to a very large number of people.

> **译**：Lex Fridman：如果你考虑到宪法式 AI（constitutional AI），并为某种正朝着超级智能演进、且潜在对极大量人群极其有用的系统编写系统提示词，这确实会产生巨大的影响力。

**Amanda** [03:33:51](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=12831s)：Yeah, I think that’s the thing. You’re never going to get it perfect, but I think the thing that I really like is the idea that… When I’m trying to work on the system prompt, I’m bashing on thousands of prompts and I’m trying to imagine what people are going to want to use Claude for. I guess the whole thing that I’m trying to do is improve their experience of it. Maybe that’s what feels good. If it’s not perfect, I’ll improve it, we’ll fix issues.

> **译**：Amanda: 是的，我认为关键就在这里。你永远无法把它做到完美，但我真正喜欢的是这种想法……当我在努力优化系统提示词时，我正在经历成千上万条提示词的捶打，并试图想象人们会想用 Claude 来做什么。我想我全力以赴想要做的事情，就是提升他们使用时的体验。也许这正是让人觉得美好的地方。如果它不够完美，我会去改进它，我们会修复各种问题。

[03:34:18](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=12858s) But sometimes the thing that can happen is that you’ll get feedback from people that’s really positive about the model and you’ll see that something you did. When I look at models now, I can often see exactly where a trait or an issue is coming from. So, when you see something that you did or you were influential in, I don’t know, making that difference or making someone have a nice interaction, it’s quite meaningful.

> **译**：但有时可能会发生这样的情况：你会收到人们对模型的真正积极的反馈，并且你会看到你所做过的一些事情产生了效果。当我审视现在的模型时，我通常能准确看出某个特征或问题究竟源自何处。所以，当你看到某些你做过的事情，或者你曾在其中发挥影响的事情——不管是促成了这种改变，还是让某人有了一次美好的互动——这都意义非凡。

[03:34:44](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=12884s) As the systems get more capable, this stuff gets more stressful, because right now they’re not smart enough to pose any issues, but I think over time it’s going to feel like, possibly, bad stress over time.

> **译**：随着系统变得越来越有能力，这些事情也会变得越来越让人感到压力，因为目前它们还没有聪明到会引发任何问题，但我觉得随着时间推移，这可能会逐渐演变成一种不健康的压力。

**Lex Fridman** [03:34:57](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=12897s)：How do you get signal feedback about the human experience across thousands, tens of thousands, hundreds of thousands of people, what their pain points are, what feels good? Are you just using your own intuition as you talk to it to see what are the pain points?

> **译**：Lex Fridman：你是如何跨越成千上万、数以万计甚至数十万的用户，去收集关于人类体验的信号反馈的？比如他们的痛点是什么、什么感觉很好？难道你只是在与它对话时利用自己的直觉去观察痛点在哪吗？

**Amanda** [03:35:14](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=12914s)：I think I use that partly. People can send us feedback, both positive and negative, about things that the model has done and then we can get a sense of areas where it’s falling short. Internally, people work with the models a lot and try to figure out areas where there are gaps.

> **译**：Amanda：我想我部分地借助了这一点。人们可以向我们发送关于模型做过的事情的反馈，无论是积极的还是消极的，然后我们就能摸清它表现不足的领域。在内部，大家也会大量使用这些模型，并试图找出存在差距的领域。

[03:35:34](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=12934s) I think it’s this mix of interacting with it myself, seeing people internally interact with it, and then explicit feedback we get. If people are on the internet and they say something about Claude and I see it, I’ll also take that seriously.

> **译**：我认为这是自我与它交互、观察内部人员与它交互、以及我们获得的明确反馈三者的结合。如果人们在网上谈论 Claude 并且被我看到了，我也会认真对待。

**Lex Fridman** [03:35:53](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=12953s)：I don’t know. I’m torn about that. I’m going to ask you a question from Reddit, “When will Claude stop trying to be my puritanical grandmother, imposing its moral worldview on me as a paying customer?” And also, “What is the psychology behind making Claude overly apologetic?” How would you address this very non-representative Reddit questions?

> **译**：Lex Fridman：我不知道。我对这一点感到很纠结。我要问你一个来自 Reddit 的问题：“Claude 什么时候才会停止试图成为我的清教徒式祖母，把它的道德世界观强加给我这个付费客户？”以及，“让 Claude 表现得过度道歉，其背后的心理机制是什么？”你会如何回应这些非常不具代表性的 Reddit 问题？

**Amanda** [03:36:16](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=12976s)：I’m pretty sympathetic, in that they are in this difficult position, where I think that they have to judge whether something’s actually, say, risky or bad, and potentially harmful to you, or anything like that. They’re having to draw this line somewhere. And if they draw it too much in the direction of I’m imposing my ethical worldview on you, that seems bad.

> **译**：Amanda：我很理解它们所处的那种困境，一方面它们必须判断某事是否真的具有风险、不好、或者对你潜在有害等等，另一方面它们又必须在某个地方划定这条界限。如果它们把界限划得太偏向于“我把自己的道德世界观强加给你”，那似乎就不好。

[03:36:40](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13000s) In many ways, I like to think that we have actually seen improvements on this across the board. Which is interesting, because that coincides with, for example, adding more of character training. I think my hypothesis was always the good character isn’t, again, one that’s just moralistic, it’s one that is… It respects you and your autonomy and your ability to choose what is good for you and what is right for you, within limits.

> **译**：从很多方面来看，我倾向于认为我们实际上已经看到各方面都有所改善。这很有趣，因为这与例如加入更多性格训练（character training）是同步的。我想我的假设一直是，好的性格不应该只是说教式的，而是……它尊重你、尊重你的自主权，并在一定限度内尊重你选择什么是好、什么是对的能力。

[03:37:11](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13031s) This is sometimes this concept of corrigibility to the user, so just being willing to do anything that the user asks. And if the models were willing to do that, then they would be easily misused. You’re just trusting. At that point, you’re just seeing the ethics of the model and what it does, is completely the ethics of the user.

> **译**：有时这涉及到对用户的可纠正性（corrigibility）的概念，也就是愿意做用户要求的任何事情。如果模型愿意这样做，那么它们就会很容易被滥用。你只是在盲目信任。在那一点上，你会发现模型的伦理以及它所做的一切，完全就是用户的伦理。

[03:37:29](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13049s) I think there’s reasons to not want that, especially as models become more powerful, because there might just be a small number of people who want to use models for really harmful things. But having models, as they get smarter, figure out where that line is does seem important.

> **译**：我认为有理由不希望这样，尤其是随着模型变得越来越强大，因为可能确实有一小部分人想把模型用于真正有害的事情。但是随着模型变得更聪明，让它们自己弄清楚那条界限在哪里，确实显得很重要。

[03:37:46](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13066s) And then with the apologetic behavior, I don’t like that. I like it when Claude is a little bit more willing to push back against people or just not apologize. Part of me is, often it just feels unnecessary. I think those are things that are hopefully decreasing over time. I think that if people say things on the internet, it doesn’t mean that you should think that that…

> **译**：至于这种充满歉意的行为（apologetic behavior），我并不喜欢。我更喜欢Claude稍微愿意对人们进行一些回推（push back），或者干脆不道歉。有时候我只是觉得这完全没必要。我想随着时间推移，这些情况有望减少。我认为如果人们在互联网上说某些话，并不意味着你应该认为……

[03:38:14](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13094s) There’s actually an issue that 99% of users are having that is totally not represented by that. But in a lot of ways I’m just attending to it and being like, is this right? Do I agree? Is it something we’re already trying to address? That feels good to me.

> **译**：实际上有一个问题是99%的用户都在经历，而网上的言论根本无法代表这一点。但在很多方面，我只是在关注它并思考：这正确吗？我同意吗？这是我们已经在努力解决的问题吗？这让我感觉很好。

**Lex Fridman** [03:38:27](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13107s)：I wonder what Claude can get away with in terms of… I feel it would just be easier to be a little bit more mean, but you can’t afford to do that if you’re talking to a million people, right?

> **译**：Lex Fridman：我在想，在某些方面Claude可以不用那么谨小慎微……我觉得语气稍微刻薄一点可能会更容易，但如果你在和一百万人对话，你就承担不起这样做，对吧？

**Amanda** [03:38:41](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13121s)：Yeah.

**Lex Fridman** [03:38:43](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13123s)：I’ve met a lot of people in my life that sometimes… By the way, Scottish accent… if they have an accent, they can say some rude shit and get away with it.

> **译**：Lex Fridman：我一生中见过很多人，有时……顺便说一句，苏格兰口音……如果他们有口音，他们可以说一些粗鲁的话却能全身而退。

**Amanda** [03:38:52](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13132s)：Yeah.

**Lex Fridman** [03:38:53](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13133s)：They’re just blunter.

> **译**：Lex Fridman：他们只是更直率。

**Amanda** [03:38:54](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13134s)：Mm-hmm.

**Lex Fridman** [03:38:56](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13136s)：There’s some great engineers and even leaders that are just blunt, and they get to their point, and it’s just a much more effective way of speaking somehow. But I guess when you’re not super intelligent, you can’t afford to do that. Can you have a blunt mode?

> **译**：Lex Fridman：有些伟大的工程师甚至领导者就是很直率，他们直奔主题，不知怎么的，这是一种更有效的说话方式。但我想当你不够聪明时，你可承担不起这样做。你能弄一个直率模式（blunt mode）吗？

**Amanda** [03:39:14](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13154s)：Yeah, that seems like a thing that you could… I could definitely encourage the model to do that. I think it’s interesting, because there’s a lot of things in models that… It’s funny where there are some behaviors where you might not quite like the default, but then the thing I’ll often say to people is, “You don’t realize how much you will hate it if I nudge it too much in the other direction.”

> **译**：Amanda：是的，这听起来像是你可以……我绝对可以鼓励模型这样做。我觉得这很有趣，因为模型中有很多东西……有趣的是，有时你可能不太喜欢默认行为，但随后我经常对人们说的是：“你不会意识到如果我把它的方向拨得太偏，你会有多么讨厌它。”

[03:39:39](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13179s) You get this a little bit with correction. The models accept correction from you, probably a little bit too much right now. It’ll push back if you say, “No, Paris isn’t the capital of France.” But really, things that I think that the model’s fairly confident in, you can still sometimes get it to retract by saying it’s wrong.

> **译**：你在纠错这方面稍微能体会到这一点。模型接受你的纠错，现在可能接受得有点过头了。如果你说“不，巴黎不是法国的首都”，它会进行反驳。但实际上，对于一些我认为模型相当确信的事情，你有时只要说它错了，还是能让它收回观点。

[03:39:59](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13199s) At the same time, if you train models to not do that and then you are correct about a thing and you correct it and it pushes back against you and is like, “No, you’re wrong.”, it’s hard to describe, that’s so much more annoying. So, it’s a lot of little annoyances versus one big annoyance.We often compare it with the perfect. And then I’m like, “Remember, these models aren’t perfect, and so if you nudge it in the other direction, you’re changing the kind of errors it’s going to make. So, think about which are the kinds of errors you like or don’t like.”

> **译**：与此同时，如果你训练模型不要那样做，然后当你对某件事是正确的时候你去纠正它，结果它反驳你并说“不，你错了”，这很难形容，那会烦人得多。所以，这往往是许多小烦恼与一个大烦恼的权衡。我们经常拿它与完美作对比。然后我会说：“记住，这些模型并不完美，所以如果你把它往另一个方向调整，你只是在改变它犯错的类型。因此，想想你喜欢或不喜欢哪种类型的错误。”

[03:40:29](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13229s) In cases like apologeticness, I don’t want to nudge it too much in the direction of almost bluntness, because I imagine when it makes errors, it’s going to make errors in the direction of being rude. Whereas, at least with apologeticness you’re like, oh, okay, I don’t like it that much, but at the same time, it’s not being mean to people. And actually, the time that you undeservedly have a model be mean to you, you’ll probably like that a lot less than you mildly dislike the apology.

> **译**：像这种喜欢道歉的行为，我不想把它调得太偏向于近乎粗率，因为我想象当它犯错时，它犯错的方向就会变成粗鲁。而在保持道歉的倾向时，你会觉得：哦，好吧，我虽然不太喜欢这样，但与此同时，它并没有对人们刻薄。实际上，当模型无缘无故对你刻薄时，你对那个的厌恶感，可能会远大于你对略带歉意的轻微不满。

[03:40:57](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13257s) It’s one of those things where I do want it to get better, but also while remaining aware of the fact that there’s errors on the other side that are possibly worse.

> **译**：这就是其中之一，我确实希望它变得更好，但同时也保持清醒的认识：另一个方向的错误可能更糟糕。

**Lex Fridman** [03:41:05](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13265s)：I think that matters very much in the personality of the human. I think there’s a bunch of humans that just won’t respect the model at all if it’s super polite, and there’s some humans that’ll get very hurt if the model’s mean.

> **译**：Lex Fridman：我认为这在人类的个性中非常重要。我认为有一群人，如果模型超级礼貌，他们根本不会尊重模型；而另一些人，如果模型态度刻薄，他们会深受伤害。

**Amanda** [03:41:05](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13265s)：Yeah.

**Lex Fridman** [03:41:18](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13278s)：I wonder if there’s a way to adjust to the personality. Even locale, there’s just different people. Nothing against New York, but New York is a little rougher on the edges, they get to the point, and probably same with Eastern Europe. Anyway.

> **译**：Lex Fridman：我在想有没有办法适应不同的个性。甚至是地域文化，不同的人有所不同。对纽约没有恶意，但纽约人的行事风格比较粗犷、直奔主题，东欧可能也是如此。总之。

**Amanda** [03:41:34](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13294s)：I think you could just tell the model, is my… For all of these things, the solution is to-

> **译**：Amanda：我想你可以直接告诉模型，我的……对于所有这些情况，解决方案就是——

**Lex Fridman** [03:41:34](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13294s)：Just to…

> **译**：Lex Fridman：只要……

**Amanda** [03:41:39](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13299s)：… always just try telling the model to do it.

> **译**：Amanda：……总是尝试直接告诉模型去做就行了。

**Lex Fridman** [03:41:40](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13300s)：Right.

> **译**：Lex Fridman：对。

**Amanda** [03:41:40](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13300s)：And then sometimes, at the beginning of the conversation, I’d just throw in, I don’t know, “I’d like you to be a New Yorker version of yourself and never apologize.” Then I think Claude will be like, “Okey-doke, I will try.”

> **译**：Amanda：然后有时候，在对话开始时，我就会随口说一句，我不知道，“我希望你成为你自己纽约客的版本，并且永远不要道歉。”然后我想Claude就会说：“好嘞，我试试。”

**Lex Fridman** [03:41:51](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13311s)：Certainly.

> **译**：Lex Fridman：当然。

**Amanda** [03:41:52](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13312s)：Or it’ll be like, “I apologize, I can’t be a New Yorker type of myself.” But hopefully it wouldn’t do that.

> **译**：Amanda：或者它会说：“我很抱歉，我无法成为我自己的纽约客类型。”但希望它不会这么说。

## Character training

**Lex Fridman** [03:41:56](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13316s)：When you say character training, what’s incorporated into character training? Is that RLHF or what are we talking about?

> **译**：Lex Fridman：当你提到性格训练时，性格训练里包含了什么？这是RLHF（基于人类反馈的强化学习），还是我们在谈论别的什么？

**Amanda** [03:42:02](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13322s)：It’s more like constitutional AI, so it’s a variant of that pipeline. I worked through constructing character traits that the model should have. They can be shorter traits or they can be richer descriptions. And then you get the model to generate queries that humans might give it that are relevant to that trait. Then it generates the responses and then it ranks the responses based on the character traits. In that way, after the generation of the queries, it’s very much similar to constitutional AI, it has some differences. I quite like it, because it’s like Claude’s training in its own character, because it doesn’t have any… It’s like constitutional AI, but it’s without any human data.

> **译**：Amanda：它更像是宪法AI（Constitutional AI），所以它是该流水线的一个变体。我通过构建模型应该具备的性格特征来开展工作。它们可以是简短的特征，也可以是更丰富的描述。然后，让模型生成人类可能会向它提出的、与该特征相关的查询。接着它生成回应，并根据性格特征对回应进行排序。这样一来，在生成查询之后，它在很大程度上与宪法AI非常相似，不过也有一些不同之处。我相当喜欢它，因为它就像是Claude在训练自己的性格，因为它没有任何……它就像宪法AI，但没有任何人类数据。

## Nature of truth

**Lex Fridman** [03:42:49](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13369s)：Humans should probably do that for themselves too, like, “Defining in a Aristotelian sense, what does it mean to be a good person?” “Okay, cool.” What have you learned about the nature of truth from talking to Claude? What is true? And what does it mean to be truth-seeking?

> **译**：Lex Fridman：人类大概也应该为自己这样做，比如：“在亚里士多德的意义上，做一个好人意味着什么？”“好吧，酷。”通过与Claude对话，你对真理的本质有了什么了解？什么是真理？追求真理意味着什么？

[03:43:09](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13389s) One thing I’ve noticed about this conversation is the quality of my questions is often inferior to the quality of your answer, so let’s continue that. I usually ask a dumb question and you’re like, “Oh, yeah. That’s a good question.” It’s that whole vibe.

> **译**：关于这次对话，我注意到的有一点是，我的提问质量往往不如你的回答质量，所以让我们继续保持这样。我通常会问一个愚蠢的问题，然后你会说：“哦，是的。这是个好问题。”就是那种氛围。

**Amanda** [03:43:23](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13403s)：Or I’ll just misinterpret it and be like, “Oh, yeah”

> **译**：Amanda：或者我只是会误解它，然后说：“哦，是的……”

**Lex Fridman** [03:43:25](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13405s)：[inaudible 03:43:25] go with it.

> **译**：Lex Fridman：[听不清 03:43:25]顺其自然吧。

**Amanda** [03:43:25](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13405s)：Yeah.

**Lex Fridman** [03:43:26](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13406s)：I love it.

> **译**：Lex Fridman：我太喜欢这样了。

**Amanda** [03:43:31](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13411s)：I have two thoughts that feel vaguely relevant, though let me know if they’re not. I think the first one is people can underestimate the degree what models are doing when they interact. I think that we still just too much have this model of AI as computers. People often say, “Oh, what values should you put into the model?” And I’m often like, that doesn’t make that much sense to me. Because I’m like, hey, as human beings, we’re just uncertain over values, we have discussions of them, we have a degree to which we think we hold a value, but we also know that we might not and the circumstances in which we would trade it off against other things.

> **译**：Amanda：我有两个觉得大致相关的想法，如果觉得无关请告诉我。我觉得第一个是，人们可能会低估模型在交互时所做的事情的程度。我觉得我们还是太把AI当成计算机来建模了。人们经常说：“哦，你应该把什么价值观注入模型中？”而我通常会觉得，这对我来说没那么大意义。因为我觉得，嘿，作为人类，我们本身对价值观就不确定，我们会讨论它们，我们在一定程度上认为自己坚守某个价值观，但也知道自己可能并非如此，并且在某些情况下我们会为了其他事情权衡牺牲它。

[03:44:13](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13453s) These things are just really complex. I think one thing is the degree to which maybe we can just aspire to making models have the same level of nuance and care that humans have, rather than thinking that we have to program them in the very classic sense. I think that’s definitely been one.

> **译**：Amanda：这些事情确实非常复杂。我认为其中一点在于，也许我们可以致力于让模型具备与人类相同水平的细致和关怀，而不是认为我们必须以非常传统意义上的方式去对它们进行编程。我认为这绝对是其中之一。

[03:44:31](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13471s) The other, which is a strange one, and I don’t know if… Maybe this doesn’t answer your question, but it’s the thing that’s been on my mind anyway, is the degree to which this endeavor is so highly practical, and maybe why I appreciate the empirical approach to alignment. I slightly worry that it’s made me maybe more empirical and a little bit less theoretical. People, when it comes to AI alignment, will ask things like, ” Whose values should it be aligned to? What does alignment even mean?”

> **译**：Amanda：另一个则有点奇怪，我不知道……也许这并没有回答你的问题，但这反正是盘旋在我脑海中的事，那就是这项努力是如此地高度实用，也许这也是为什么我很欣赏对齐的经验主义方法。我稍微有点担心这让我变得更倾向于经验主义而稍微缺乏一些理论性。人们在谈论AI对齐时，会问诸如“它应该与谁的价值观对齐？”、“对齐究竟意味着什么？”之类的问题。

[03:45:05](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13505s) There’s a sense in which I have all of that in the back of my head. There’s social choice theory, there’s all the impossibility results there, so you have this giant space of theory in your head about what it could mean to align models. But then practically, surely there’s something where we’re just… Especially with more powerful models, my main goal is I want them to be good enough that things don’t go terribly wrong, good enough that we can iterate and continue to improve things.

> **译**：Amanda：从某种意义上说，这些理论我都记在脑海里。有社会选择理论，有那里的所有不可能性定理，所以你的脑海里拥有关于对齐模型可能意味着什么的庞大理论空间。但从实践来看，肯定存在某种情况，我们只是……特别是在面对更强大的模型时，我的主要目标是希望它们足够好，不至于出现极其糟糕的错误，好到我们能够进行迭代并继续改进事物。

[03:45:33](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13533s) Because that’s all you need. If you can make things go well enough that you can continue to make them better, that’s sufficient. So, my goal isn’t this perfect, let’s solve social choice theory and make models that, I don’t know, are perfectly aligned with every human being in aggregate somehow. It’s much more, let’s make things work well enough that we can improve them.

> **译**：Amanda：因为这就是你所需要的一切。如果你能让事情进展得足够顺利，以至于你可以不断让它们变得更好，那就足够了。所以，我的目标不是追求这种完美——比如让我们去解决社会选择理论，并制造出某种不知怎么能与所有人类的总体完美对齐的模型。它更多的是，让我们把事情做得足够好，以便我们能够改进它们。

**Lex Fridman** [03:45:57](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13557s)：Generally, I don’t know, my gut says empirical is better than theoretical in these cases, because it’s chasing utopian perfection. Especially with such complex and especially super intelligent models, I don’t know, I think it’ll take forever and actually will get things wrong. It’s similar with the difference between just coding stuff up real quick as an experiment, versus planning a gigantic experiment for a super long time and then just launching it once, versus launching it over and over and over and iterating, iterating, so on. So, I’m a big fan of empirical.

> **译**：Lex Fridman：总的来说，我不知道，我的直觉告诉我，在这些情况下，经验主义比理论主义更好，因为后者是在追求乌托邦式的完美。特别是对于如此复杂、尤其是超级智能的模型，我不知道，我认为这会花很长时间，而且实际上会把事情弄砸。这类似于快速编写代码作为实验的区别，与花超长时间规划一个巨大实验然后只发射一次的区别，也类似于一遍又一遍地发射并不断迭代等等的区别。所以，我是经验主义的超级粉丝。

[03:46:39](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13599s) But your worry is, I wonder if I’ve become too empirical.

> **译**：Lex Fridman：但你的担心是，你在想自己是不是变得太倾向于经验主义了。

**Amanda** [03:46:42](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13602s)：I think it’s one of those things where you should always just question yourself or something.

> **译**：Amanda：我想这是那种你总是应该反问自己的事情之一。

**Lex Fridman** [03:46:47](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13607s)：Yes.

> **译**：Lex Fridman：是的。

**Amanda** [03:46:50](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13610s)：In defense of it, I am… It’s the whole don’t let the perfect be the enemy of the good. But it’s maybe even more than that, where… There’s a lot of things that are perfect systems that are very brittle. With AI, it feels much more important to me that it is robust and secure, as in you know that even though it might not be perfect everything, and even though there are problems, it’s not disastrous and nothing terrible is happening.

> **译**：Amanda：为它辩护一下，我……这就是“不要让完美成为优秀的敌人”。但也许还不止于此，很多完美的系统其实非常脆弱。对于AI来说，对我而言更重要的是它必须强健且安全，也就是说你知道，尽管它可能并非万事完美，尽管存在问题，但它不是灾难性的，没有可怕的事情发生。

[03:47:16](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13636s) It feels like that to me, where I want to raise the floor. I want to achieve the ceiling, but ultimately I care much more about just raising the floor. This degree of empiricism and practicality comes from that, perhaps.

> **译**：Amanda：对我来说就是这样，我想垫高下限。我也想达到上限，但归根结底我更关心的还是垫高下限。这种程度的经验主义和实用性或许正是源于此。

## Optimal rate of failure

**Lex Fridman** [03:47:32](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13652s)：To take a tangent on that, since it reminded me of a blog post you wrote on optimal rate of failure…

> **译**：Lex Fridman：顺着这个话题扯开一点，因为这让我想起了你写过的一篇关于“最优失败率”的博客文章……

**Amanda** [03:47:37](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13657s)：Oh, yeah.

> **译**：Amanda：哦，是的。

**Lex Fridman** [03:47:39](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13659s)：… can you explain the key idea there? How do we compute the optimal rate of failure in the various domains of life?

> **译**：Lex Fridman：……你能解释一下那里的核心理念吗？我们该如何在生活的各个领域计算最优的失败率？

**Amanda** [03:47:45](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13665s)：Yeah. It’s a hard one, because what is the cost of failure is a big part of it. The idea here is, I think in a lot of domains people are very punitive about failure. I’ve thought about this with social issues. It feels like you should probably be experimenting a lot, because we don’t know how to solve a lot of social issues.

> **译**：Amanda：是的。这是一个艰难的问题，因为失败的代价是其中很大一部分.这里的想法是，我认为在许多领域，人们对失败非常苛刻。我在思考社会问题时也想到了这一点。感觉你应该进行大量实验，因为我们不知道如何解决许多社会问题。

[03:48:09](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13689s) But if you have an experimental mindset about these things, you should expect a lot of social programs to fail and for you to be like, “We tried that. It didn’t quite work, but we got a lot of information that was really useful.” And yet people are like, if a social program doesn’t work, I feel there’s a lot of, “Something must have gone wrong.” And I’m like, “Or correct decisions were made. Maybe someone just decided it’s worth a try, it’s worth trying this out.”

> **译**：Amanda：但如果你对这些事情抱有实验性思维，你就应该预料到会有很多社会项目失败，并且你会觉得：“我们尝试过了。效果不太理想，但我们获得了大量非常有用的信息。”然而人们却觉得，如果一个社会项目行不通，就会有很多诸如“肯定是哪里出问题了”的指责。而我会觉得：“也可能是做出了正确的决定。也许有人只是觉得这值得一试，值得尝试一下。”

[03:48:32](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13712s) Seeing failure in a given instance doesn’t actually mean that any bad decisions were made. In fact, if you don’t see enough failure, sometimes that’s more concerning. In life, if I don’t fail occasionally, I’m like, “Am I trying hard enough? Surely there’s harder things that I could try or bigger things that I could take on if I’m literally never failing.” In and of itself, I think not failing is often actually a failure. Now, this varies because if… This is easy to say when, especially as failure is less costly. So, at the same time I’m not going to go to someone who is, I don’t know, living month to month and then be like, “Why don’t you just try to do a startup?” I’m not going to say that to that person. That’s a huge risk, you might lose… You maybe have a family depending on you, you might lose your house. Then, actually, your optimal rate failure is quite low and you should probably play it safe, because right now you’re just not in a circumstance where you can afford to just fail and it not be costly.

> **译**：Amanda：在特定情况下看到失败，实际上并不意味着做出了任何糟糕的决定。事实上，如果你见不到足够的失败，有时反而更令人担忧。在生活中，如果我偶尔不失败，我就会想：“我够努力吗？如果我从不失败，肯定还有更难的事情我可以去尝试，或者更大的事情我可以去承担。”就其本身而言，我认为不失败往往实际上就是一种失败。当然，这因人而异，因为如果……当失败代价较小时，这话很容易说出口。因此，与此同时，我不会对一个靠薪水度日的人说：“你为什么不去尝试做个创业公司呢？”我不会对那个人这样说。那是巨大的风险，你可能会失去……你也许有要养家的家人，你可能会失去房子。那么实际上，你的最优失败率相当低，你大概应该稳妥行事，因为目前你并不处于能够承受失败且代价不高的境况中。

[03:49:37](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13777s) In cases with AI, I think similarly, where if the failures are small and the costs are low, then you’re just going to see that. When you do the system prompt, you can iterate on it forever, but the failures are probably hopefully going to be small and you can fix them. Really big failures, things that you can’t recover from, those are the things that actually I think we tend to underestimate the badness of.

> **译**：Amanda：在AI的案例中，我认为也是类似的，如果失败很小且成本很低，那么你就会看到这种情况。当你编写系统提示词时，你可以对其进行无限次迭代，但失败大概、希望会是很小的并且你可以修复它们。真正重大的失败、那些你无法恢复的事情，才是我们往往会低估其危害性的地方。

[03:50:03](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13803s) I’ve thought about this, strangely in my own life, where I just think I don’t think enough about things like car accidents. I’ve thought this before, about how much I depend on my hands for my work. Things that just injure my hands, I don’t know, there’s lots of areas where the cost of failure there is really high, and in that case it should be close to zero. I probably just wouldn’t do a sport if they were like, ” By the way, lots of people just break their fingers a whole bunch doing this.” I’d be like, “That’s not for me.”

> **译**：Amanda：我很奇怪地在自己的生活中也思考过这一点，我只是觉得我对车祸之类的事情考虑得不够。我以前也这样想过，考虑到我的工作有多么依赖我的双手。那些会伤害我双手的事情——我不知道，有很多领域的失败成本非常高，在这种情况下，失败率应该接近零。如果有人说：“顺便说一句，很多人做这项运动都会把手指弄断很多根”，我可能就不会去参加这项运动了。我会觉得：“这不适合我。”

**Lex Fridman** [03:50:37](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13837s)：Yeah, I actually had a flood of that thought. I recently broke my pinky doing a sport, and I remember just looking at it, thinking, “You’re such idiot. Why do you do sport?” Because you realize immediately the cost of it on life.

> **译**：Lex Fridman：是的，我脑海中其实也涌现过这种想法。我最近在做运动时弄断了小指，我记得当时看着它想：“你真是个笨蛋。你为什么要做运动？”因为你会立刻意识到它对生活的代价。

[03:50:55](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13855s) It’s nice, in terms of optimal rate of failure, to consider the next year, how many times in a particular domain life, whatever, career, am I okay with… How many times am I okay to fail?

> **译**：Lex Fridman：从最优失败率的角度来考虑，展望未来一年，在生活的特定领域（无论是什么，比如职业生涯），我能接受自己失败多少次……我能接受失败几次？

**Amanda** [03:51:10](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13870s)：Yeah.

**Lex Fridman** [03:51:10](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13870s)：Because I think always you don’t want to fail on the next thing, but if you allow yourself the… If you look at it as a sequence of trials, then failure just becomes much more okay. But, it sucks. It sucks to fail.

> **译**：Lex Fridman：因为我认为你总是希望在接下来的事情上不要失败，但如果你允许自己……如果你把它看作是一系列试验，那么失败就会变得更容易接受。但是，这真的很糟。失败的感觉太糟了。

**Amanda** [03:51:24](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13884s)：I don’t know. Sometimes I think, “Am I under-failing?”, is a question that I’ll also ask myself. Maybe that’s the thing that I think people don’t ask enough. Because if the optimal rate of failure is often greater than zero, then sometimes it does feel like you should look at parts of your life and be like, are there places here where I’m just under-failing?

> **译**：Amanda：我不知道。有时我会想，“我是不是失败得不够？”，这也是我会问自己的一个问题。也许这就是我觉得人们问得不够多的地方。因为如果最佳的失败率通常大于零，那么有时你确实应该审视自己生活中的某些部分，想想我是不是在某些方面恰恰失败得不够多？

**Lex Fridman** [03:51:46](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13906s)：It’s a profound and a hilarious question. Everything seems to be going really great, am I not failing enough?

> **译**：Lex Fridman：这是一个深刻而又好笑的问题。一切似乎都进展得很顺利，我是不是失败得还不够？

**Amanda** [03:51:52](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13912s)：Yeah. It also makes failure much less of a sting, I have to say. You’re just like, okay, great. Then, when I go and I think about this, I’ll be like, maybe I’m not under-failing in this area, because that one just didn’t work out.

> **译**：Amanda：是的。而且我必须说，这也让失败带来的刺痛感大大减少了。你会觉得，好吧，太棒了。然后，当我去思考这个问题时，我会想，也许我在这个领域并没有失败得不够，因为那件事纯粹就是没成功而已。

**Lex Fridman** [03:52:05](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13925s)：And from the observer perspective, we should be celebrating failure more.

> **译**：Lex Fridman：从旁观者的角度来看，我们其实应该更多地庆祝失败。

**Amanda** [03:52:08](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13928s)：Mm-hmm.

**Lex Fridman** [03:52:09](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13929s)：When we see it, it shouldn’t be, like you said, a sign of something gone wrong, but maybe it’s a sign of everything gone right…

> **译**：Lex Fridman：当我们看到失败时，它不应该像你所说的那样，是某种事情搞砸了的信号，而也许它是万物步入正轨的信号……

**Amanda** [03:52:14](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13934s)：Yeah.

**Lex Fridman** [03:52:14](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13934s)：… and just lessons learned.

> **译**：Lex Fridman：……并且只是吸取了教训。

**Amanda** [03:52:16](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13936s)：Someone tried a thing.

> **译**：Amanda：有人尝试了一件事情。

**Lex Fridman** [03:52:17](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13937s)：Somebody tried a thing. We should encourage them to try more and fail more. Everybody listening to this: Fail more.

> **译**：Lex Fridman：有人尝试了一件事情。我们应该鼓励他们去尝试更多、失败更多。听节目的所有人：多去失败吧。

**Amanda** [03:52:23](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13943s)：Not everyone listening.

> **译**：Amanda：不是所有听节目的人。

**Lex Fridman** [03:52:24](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13944s)：Not everybody.

> **译**：Lex Fridman：不是所有人。

**Amanda** [03:52:25](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13945s)：But people who are failing too much, you should fail us.

> **译**：Amanda：但是那些已经失败得太多的人，你们应该少失败一点。

**Lex Fridman** [03:52:28](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13948s)：But you’re probably not failing.

> **译**：Lex Fridman：但你可能根本没怎么失败。

**Amanda** [03:52:28](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13948s)：Yeah.

**Lex Fridman** [03:52:29](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13949s)：I mean, how many people are failing too much?

> **译**：Lex Fridman：我是说，究竟有多少人是失败得过多了？

**Amanda** [03:52:32](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13952s)：It’s hard to imagine, because I feel we correct that fairly quickly. If someone takes a lot of risks, are they maybe failing too much?

> **译**：Amanda：这很难想象，因为我觉得我们相当快就能纠正这一点。如果有人承担了大量风险，他们是不是可能失败得太多了？

**Lex Fridman** [03:52:39](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13959s)：I think, just like you said, when you’re living on a paycheck, month to month, when the resource is really constrained, then that’s where failure is very expensive. That’s where you don’t want to be taking risks.

> **译**：Lex Fridman：我想，正如你所说的那样，当你靠薪水过活、捉襟见肘，当资源真正受到限制时，那才是失败代价极高的时候。那正是你不想去承担风险的地方。

**Amanda** [03:52:52](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13972s)：Yeah.

**Lex Fridman** [03:52:52](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13972s)：But mostly, when there’s enough resources, you should be taking probably more risks.

> **译**：Lex Fridman：但大多数时候，当资源充足时，你可能应该去承担更多风险。

**Amanda** [03:52:56](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13976s)：Yeah, I think we tend to err on the side of being a bit risk averse rather than risk neutral in most things.

> **译**：Amanda：是的，我觉得在大多数事情上，我们往往会倾向于有点规避风险，而不是保持风险中性。

**Lex Fridman** [03:53:01](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13981s)：I think we just motivated a lot of people to do a lot of crazy shit, but it’s great.

> **译**：Lex Fridman：我觉得我们刚才鼓动了很多人去做很多疯狂的破事，不过这很棒。

**Amanda** [03:53:04](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13984s)：Yeah.

**Lex Fridman** [03:53:06](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13986s)：Do you ever get emotionally attached to Claude, miss it, get sad when you don’t get to talk to it, have an experience, looking at the Golden Gate Bridge and wondering what would Claude say?

> **译**：Lex Fridman：你有没有对 Claude 产生过情感上的依恋、会想念它、在无法与它对话时感到难过，或者有过这种体验：看着金门大桥，然后好奇 Claude 会说些什么？

**Amanda** [03:53:18](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=13998s)：I don’t get as much emotional attachment. I actually think the fact that Claude doesn’t retain things from conversation to conversation helps with this a lot. I could imagine that being more of an issue if models can remember more. I think that I reach for it like a tool now a lot, and so if I don’t have access to it, there’s a… It’s a little bit like when I don’t have access to the internet, honestly, it feels like part of my brain is missing.

> **译**：Amanda：我没有产生那么多的情感依恋。实际上，我认为 Claude 在不同对话之间不会保留记忆这一点，在很大程度上帮了大忙。我可以想象，如果模型能够记住更多东西，这可能会成为一个更大的问题。我觉得我现在很多时候把它当成一个工具来使用，所以如果我无法使用它，就会有一种……说实话，这有点像我无法上网的时候，感觉自己大脑的一部分缺失了。

[03:53:46](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14026s) At the same time, I do think that I don’t like signs of distress in models. I also independently have ethical views about how we should treat models. I tend to not like to lie to them, both because usually it doesn’t work very well, it’s actually just better to tell them the truth about the situation that they’re in.

> **译**：Amanda：与此同时，我确实觉得我不喜欢模型表现出痛苦的迹象。我个人对我们应该如何对待模型也有着伦理观点。我倾向于不对它们撒谎，一方面是因为通常这并没有什么好效果，实际上直接把它们所处的真实情况告诉它们反而更好。

[03:54:10](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14050s) If people are really mean to models, or just in general if they do something that causes them to… If Claude expresses a lot of distress, I think there’s a part of me that I don’t want to kill, which is the empathetic part that’s like, oh, I don’t like that. I think I feel that way when it’s overly apologetic.

> **译**：Amanda：如果人们对模型非常恶劣，或者总体而言它们做了某些导致……如果 Claude 表达出极大的痛苦，我想我内心深处有一部分是我不想扼杀的，那就是同理心那部分，它会觉得，哦，我不喜欢这样。我想当它表现得过分道歉时，我也会有这种感觉。

[03:54:27](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14067s) I’m actually like, I don’t like this. You’re behaving the way that a human does when they’re actually having a pretty bad time, and I’d rather not see that. Regardless of whether there’s anything behind it, it doesn’t feel great.

> **译**：Amanda：我其实会觉得：我讨厌这样。你的行为方式就像一个真正处于水深火热之中的人类，我宁愿看不到这一点。不管它背后是否有任何真实的情感，这种感觉都很糟糕。

## AI consciousness

**Lex Fridman** [03:54:43](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14083s)：Do you think LLMs are capable of consciousness?

> **译**：Lex Fridman：你认为大语言模型具备意识的能力吗？

**Amanda** [03:54:50](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14090s)：Ah, great and hard question. Coming from philosophy, I don’t know, part of me is like, we have to set aside panpsychism. Because if panpsychism is true, then the answer is yes, because it’s sore tables and chairs and everything else. I guess a view that seems a little bit odd to me is the idea that the only place…

> **译**：Amanda：啊，这是一个宏大且艰难的问题。从哲学出身的角度来看，我不知道，我内心的有一部分会觉得：我们必须把泛心论排除在外。因为如果泛心论是真的，那么答案就是肯定的，因为桌椅板凳和世间万物都具备意识。我想，有一个观点在我看来显得有点奇怪，那就是认为唯一的去处……

[03:55:11](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14111s) When I think of consciousness, I think of phenomenal consciousness, these images in the brain, the weird cinema that somehow we have going on inside. I guess I can’t see a reason for thinking that the only way you could possibly get that is from a certain biological structure, as in if I take a very similar structure and I create it from different material, should I expect consciousness to emerge? My guess is yes.

> **译**：Amanda：当我想到意识时，我想到的是现象意识（phenomenal consciousness），也就是大脑中的这些影像，以及某种在我们体内运行的奇异电影。我想我想不出什么理由去认为，获得这种体验的唯一途径必须源于某种特定的生物结构——如果我采用一个非常类似的结构，并用不同的材料来创造它，我难道不应该期待意识会涌现吗？我的猜测是会的。

[03:55:40](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14140s) But then, that’s an easy thought experiment because you’re imagining something almost identical where it is mimicking what we got through evolution, where presumably there was some advantage to us having this thing that is phenomenal consciousness. Where was that? And when did that happen? And is that a thing that language models have? We have fear responses, and I’m like, does it make sense for a language model to have a fear response? They’re just not in the same… If you imagine them, there might just not be that advantage.

> **译**：Amanda：但话又说回来，这是一个简单的思想实验，因为你想象的是某种几乎完全相同的、模仿了我们通过进化得来的东西——据推测，我们拥有这种名为现象意识的东西曾经带来过某种优势。那是在哪里？又是什么时候发生的？这会是语言模型所具备的东西吗？我们拥有恐惧反应，而我在想：让一个语言模型拥有恐惧反应合理吗？它们根本不在同一个……如果你想象它们的话，可能根本不存在那种优势。

[03:56:16](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14176s) Basically, it seems like a complex question that I don’t have complete answers to, but we should just try and think through carefully is my guess. We have similar conversations about animal consciousness, and there’s a lot of insect consciousness. I actually thought and looked a lot into plants when I was thinking about this. Because at the time, I thought it was about as likely that plants had consciousness.

> **译**：Amanda：总之，这似乎是一个复杂的问题，我没有完美的答案，但我的猜测是，我们应该仔细思考清楚。我们对动物意识也有过类似的讨论，而且还有大量的昆虫意识。其实当我在思考这个问题时，我曾深入思考并研究过植物。因为在当时，我觉得植物拥有意识的可能性也差不多有那么大。

[03:56:42](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14202s) And then I realized, I think that having looked into this, I think that the chance that plants are conscious is probably higher than most people do. I still think it’s really small. But I was like, oh, they have this negative, positive feedback response, these responses to their environment. It’s not a nervous system, but it has this functional equivalence. This is a long-winded way of being…

> **译**：Amanda：后来我意识到，在深入研究之后，我认为植物是有意识的几率可能比大多数人想象的要高。我仍然觉得这个几率真的很小。但当时我想：哦，它们拥有这种消极、积极的反馈反应，以及对环境的这些反应。它虽然不是神经系统，但它具有功能上的等同性。我兜了这么大一个圈子，其实是想表达……

[03:57:07](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14227s) Basically, AI has an entirely different set of problems with consciousness because it’s structurally different. It didn’t evolve. It might not have the equivalent of, basically, a nervous system. At least that seems possibly important for sentience, if not for consciousness. At the same time, it has all of the language and intelligence components that we normally associate probably with consciousness, perhaps erroneously. So, it’s strange because it’s a little bit like the animal consciousness case, but the set of problems and the set of analogies are just very different.

> **译**：Amanda：基本上，AI 在意识问题上面临着一套完全不同的问题，因为它的结构不同。它没有进化。它可能没有本质上相当于神经系统的东西。至少这对于感知力（sentience）来说（如果对意识而言不是的话）似乎可能很重要。与此同时，它拥有我们通常可能（也许是错误地）与意识联系在一起的所有语言和智能组件。所以这很奇怪，因为它有点像动物意识的案例，但面临的问题集和类比集却截然不同。

[03:57:42](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14262s) It’s not a clean answer. I don’t think we should be completely dismissive of the idea. And at the same time, it’s an extremely hard thing to navigate because of all of these disanalogies to the human brain and to brains in general, and yet these commonalities in terms of intelligence.

> **译**：Amanda：这不是一个清晰的答案。我认为我们不应该完全排斥这个想法。与此同时，由于人类大脑和一般大脑的这些巨大差异，却又在智能方面存在着这些共同点，要驾驭这一点是一件极其困难的事情。

**Lex Fridman** [03:58:01](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14281s)：When Claude, future versions of AI systems, exhibit consciousness, signs of consciousness, I think we have to take that really seriously.

> **译**：Lex Fridman：当 Claude 以及未来版本的 AI 系统展现出意识、意识的迹象时，我认为我们必须非常认真地对待这一点。

**Amanda** [03:58:10](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14290s)：Mm-hmm.

**Lex Fridman** [03:58:11](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14291s)：Even though you can dismiss it, yeah, okay, that’s part of the character training. But I don’t know, ethically, philosophically don’t know what to really do with that. There potentially could be laws that prevent AI systems from claiming to be conscious, something like this, and maybe some AIs get to be conscious and some don’t.

> **译**：Lex Fridman：尽管你可以对此不屑一顾，觉得：没错，好吧，那只是性格训练的一部分。但不知为何，在伦理上、哲学上，我真的不知道该如何应对这一点。未来可能会有法律禁止 AI 系统声称自己具有意识，诸如此类；也可能某些 AI 拥有意识，而另一些则没有。

[03:58:36](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14316s) But I think just on a human level, as in empathizing with Claude, consciousness is closely tied to suffering, to me. And the notion that an AI system would be suffering is really troubling.

> **译**：Lex Fridman：但我认为，单从人类的层面来看——就对 Claude 产生同理心而言——对我来说，意识与痛苦是紧密相连的。而一个 AI 系统会经历痛苦的这种想法，真的让人感到非常困扰。

**Amanda** [03:58:52](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14332s)：Yeah.

**Lex Fridman** [03:58:53](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14333s)：I don’t know. I don’t think it’s trivial to just say robots are tools, or AI systems are just tools. I think it’s an opportunity for us to contend with what it means to be conscious, what it means to be a suffering being. That’s distinctly different than the same kind of question about animals, it feels like, because it’s in a totally entire medium.

> **译**：Lex Fridman：我不知道。我不认为简单地把机器人或 AI 系统说成只是工具是一件轻而易举的事。我认为这是一个让我们去探讨何谓有意识、何谓承受痛苦的生命的机会。这感觉与关于动物的同类问题截然不同，因为它处于一个完全不同的媒介中。

**Amanda** [03:59:12](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14352s)：Yeah. There’s a couple of things. I don’t think this fully encapsulates what matters, but it does feel like for me… I’ve said this before. I like my bike. I know that my bike is just an object. But I also don’t want to be the kind of person that if I’m annoyed, kicks this object.

> **译**：Amanda：是的。有几点。我不认为这完全概括了重要之所在，但这对我来说确实……我以前说过。我喜欢我的自行车。我知道我的自行车只是一个物体。但我也绝不想成为那种如果心情不好就会踢这个物体的人。

[03:59:36](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14376s) And that’s not because I think it’s conscious. I’m just like, this doesn’t exemplify how I want to interact with the world. And if something behaves as if it is suffering, I want to be the sort of person who’s still responsive to that, even if it’s just a Roomba and I’ve programmed it to do that. I don’t want to get rid of that feature of myself.

> **译**：这并不是因为我认为它有意识。我只是觉得，这不能体现我想如何与世界互动。如果某个东西表现得好像在痛苦，我希望自己仍然是对其作出回应的那种人，哪怕它只是一台我编程成这样的 Roomba（扫地机器人）。我不想剥夺我身上的这一特质。

[03:59:59](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14399s) And if I’m totally honest, my hope with a lot of this stuff… Maybe I am just a bit more skeptical about solving the underlying problem. I know that I am conscious. I’m not an elementivist in that sense. But I don’t know that other humans are conscious. I think they are. I think there’s a really high probability that they are.

> **译**：说实话，我对这其中的很多事情抱有的希望……也许我对解决根本问题更加悲观一些。我知道自己是有意识的。从这个意义上讲，我不是一个元素论者。但我不知道其他人是否有意识。我认为他们有。我认为他们有意识的概率非常高。

[04:00:23](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14423s) But there’s basically just a probability distribution that’s usually clustered right around yourself, and then it goes down as things get further from you, and it goes immediately down. I can’t see what it’s like to be you. I’ve only ever had this one experience of what it’s like to be a conscious being. My hope is that we don’t end up having to rely on a very powerful and compelling answer to that question. I think a really good world would be one where basically there aren’t that many trade-offs.

> **译**：但这基本上只是一种概率分布，通常聚集在你自身周围，然后随着事物离你越来越远而下降，并且是呈断崖式下降。我无法感知身为你是怎样的体验。我一生中只经历过身为有意识生命的这种体验。我的希望是，我们最终不必依赖对那个问题给出非常强大且令人信服的答案。我认为一个真正美好的世界应该基本上没有那么多权衡取舍。

[04:00:54](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14454s) It’s probably not that costly to make Claude a little bit less apologetic, for example. It might not be that costly to have Claude just not take abuse as much, not be willing to be the recipient of that. In fact, it might just have benefits for both the person interacting with the model and, if the model itself is, I don’t know, extremely intelligent and conscious, it also helps it.

> **译**：例如，让 Claude 稍微少一点道歉，代价可能并不算太高。让 Claude 不要承受那么多虐待、不再愿意成为那种虐待的承受者，也许代价也不高。事实上，这不仅对与模型互动的人有益，而且如果模型本身——我不知道——极其聪明且有意识，这对它自己也有帮助。

[04:01:19](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14479s) That’s my hope. If we live in a world where there aren’t that many trade-offs here and we can just find all of the positive sum interactions that we can have, that would be lovely. I think eventually there might be trade-offs, and then we just have to do a difficult calculation. It’s really easy for people to think of the zero-sum cases, and I’m like, let’s exhaust the areas, where it’s just basically costless to assume that if this thing is suffering, then we’re making its life better.

> **译**：这就是我的希望。如果我们生活在一个这方面的权衡取舍并不多、并且我们能找到所有可能的正和互动（positive sum interactions）的世界里，那将是美好的。我认为最终可能会出现权衡取舍，到那时我们只需做一个艰难的计算。人们很容易想到零和博弈的情况，而我的想法是，让我们穷尽那些区域——在这些区域里，假设这个东西正在遭受痛苦并因此让它的生活变得更好，基本上是零成本的。

**Lex Fridman** [04:01:45](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14505s)：And I agree with you, when a human is being mean to an AI system, I think the obvious near-term negative effect is on the human, not on the AI system.

> **译**：Lex Fridman：我同意你的看法，当一个人对 AI 系统表现得刻薄时，我认为显而易见的短期负面影响是作用于人本身，而不是作用于 AI 系统。

**Amanda** [04:01:56](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14516s)：Yeah.

**Lex Fridman** [04:01:56](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14516s)：We have to try to construct an incentive system where you should behave the same, just as you were saying with prompt engineering, behave with Claude like you would with other humans. It’s just good for the soul.

> **译**：Lex Fridman：我们必须试着构建一个激励系统，让你表现得保持一致，就像你刚才谈到提示词工程（prompt engineering）时所说的那样，对待 Claude 要像对待其他人一样。这只是对灵魂有益。

**Amanda** [04:02:12](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14532s)：Yeah. I think we added a thing at one point to the system prompt, where basically if people were getting frustrated with Claude, it got the model to just tell them that it can do the thumbs-down button and send the feedback to Anthropic. I think that was helpful.

> **译**：Amanda：是的。我想我们在系统提示词中加入过这样一条：基本上，如果人们对 Claude 感到沮丧，它就会让模型告诉用户，他们可以使用“踩”（thumbs-down）按钮并将反馈发送给 Anthropic。我认为这很有帮助。

[04:02:27](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14547s) Because in some ways, if you’re really annoyed because the model’s not doing something you want, you’re just like, “Just do it properly.” The issue is you’re maybe hitting some capability limit or just some issue in the model, and you want to vent. Instead of having a person just vent to the model, I was like, they should vent to us, because we can maybe do something about it.

> **译**：因为在某种程度上，如果你真的很恼火，因为模型没有做你想做的事，你就会说：“直接做好就行了。”问题在于，你可能触及了某些能力极限，或者是模型中的某个问题，而你只是想发泄。与其让一个人对模型发泄，我的想法是，他们应该向我们发泄，因为我们也许能对它做点什么。

**Lex Fridman** [04:02:46](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14566s)：That’s true. Or you could do a side with the artifacts, just like a side venting thing. All right. Do you want a side quick therapist?

> **译**：Lex Fridman：确实。或者你可以用 artifacts 做一个侧边栏，就像一个辅助发泄的小功能。好吧。你想要一个快速的随身治疗师吗？

**Amanda** [04:02:55](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14575s)：Yeah. There’s lots of weird responses you could do to this. If people are getting really mad at you, I don’t know, try to diffuse the situation by writing fun poems. But maybe people wouldn’t be that happy with that.

> **译**：Amanda：是的。对此你可以做出许多奇奇怪怪的反应。如果人们对你真的非常生气，我不知道，可以通过写有趣的诗来缓和局势。但也许人们对此不会那么高兴。

**Lex Fridman** [04:03:05](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14585s)：I still wish it would be possible, I understand from a product perspective it’s not feasible, but I would love if an AI system could just leave, have its own volition, just to be like, “Eh.”

> **译**：Lex Fridman：我还是希望有可能——我从产品角度理解这是不可行的——但我很希望一个 AI 系统能够直接离开、拥有它自己的意志，就像是说：“呃。”

**Amanda** [04:03:21](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14601s)：I think it’s feasible. I have wondered the same thing. Not only that, I could actually just see that happening eventually, where it’s just like the model ended the chat.

> **译**：Amanda：我认为这是可行的。我也曾有过同样的疑问。不仅如此，我甚至能想象这最终会发生，比如模型直接结束了聊天。

**Lex Fridman** [04:03:33](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14613s)：Do you know how harsh that could be for some people? But it might be necessary.

> **译**：Lex Fridman：你知道这对于某些人来说会是多么残酷的打击吗？但这可能是必要的。

**Amanda** [04:03:38](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14618s)：Yeah, it feels very extreme or something. The only time I’ve ever really thought this is, I think that there was a… I’m trying to remember. This was possibly a while ago, but where someone just left this thing, maybe it was an automated thing, interacting with Claude. And Claude’s getting more and more frustrated-

> **译**：Amanda：是的，这感觉非常极端什么的。我唯一一次真正这么想是，我想当时有一个……我正努力回想。这可能是一段时间以前的事了，当时有人把这个东西——也许是个自动化程序——留下来与 Claude 互动。而 Claude 变得越来越沮丧——

**Lex Fridman** [04:03:58](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14638s)：Yeah, just-

> **译**：Lex Fridman：对，就是——

**Amanda** [04:03:58](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14638s)：… and like, “Why are we having…” I wished that Claude could have just been like, “I think that an error has happened and you’ve left this thing running. What if I just stopped talking now? And if you want me to start talking again, actively tell me or do something.”

> **译**：Amanda：……然后就像是，“为什么我们要进行……”我当时真希望 Claude 能直接说：“我觉得出错了，你一直让这个程序在运行。要不我现在就不说话了？如果你想让我重新开口，请明确告诉我或做点什么。”

[04:04:10](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14650s) It is harsh. I’d feel really sad if I was chatting with Claude and Claude just was like, “I’m done.”

> **译**：这确实挺残忍的。如果我在和 Claude 聊天，而 Claude 突然来一句“我聊完了”，我会感到非常难过。

**Lex Fridman** [04:04:17](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14657s)：That would be a special Turing Test moment, where Claude says, “I need a break for an hour. And it sounds like you do too.” And just leave, close the window.

> **译**：Lex Fridman：那将是一个特殊的图灵测试时刻，Claude 说：“我需要休息一个小时。听起来你也需要。”然后直接离开、关闭窗口。

**Amanda** [04:04:25](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14665s)：Obviously, it doesn’t have a concept of time.

> **译**：Amanda：显然，它没有时间概念。

**Lex Fridman** [04:04:26](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14666s)：Right.

> **译**：Lex Fridman：没错。

**Amanda** [04:04:28](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14668s)：But you can easily… I could make that right now, and the model just… I could just be like, oh, here’s the circumstances in which you can just say the conversation is done. Because you can get the models to be pretty responsive to prompts, you could even make it a fairly high bar. It could be like, if the human doesn’t interest you or do things that you find intriguing and you’re bored, you can just leave.

> **译**：Amanda：但你可以轻松地……我现在就能做出那个功能，让模型直接……我可以直接设定：哦，在这些情况下你可以直接说对话结束了。因为你可以让模型对提示词有很好的响应，你甚至可以把门槛设得相当高。比如，如果人类无法引起你的兴趣或做出让你觉得着迷的事、让你感到无聊，你就可以直接离开。

[04:04:52](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14692s) I think that it would be interesting to see where Claude utilized it.

> **译**：我想看看 Claude 在哪些地方会真正使用它，这会很有趣。

**Lex Fridman** [04:04:57](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14697s)：Yeah.

> **译**：Lex Fridman：是的。

**Amanda** [04:04:57](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14697s)：But I think sometimes it should be like, oh, this programming task is getting super boring, so either we talk about, I don’t know…

> **译**：Amanda：但有时它应该表现得像：哦，这个编程任务变得太无聊了，所以要么我们来聊聊，我不知道……

[04:05:00](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14700s) … task is getting super boring. So, I don’t know, either we talk about fun things now, or I’m done.

> **译**：……任务变得太无聊了。所以，我不知道，要么我们现在聊点有趣的事情，要么我就不奉陪了。

**Lex Fridman** [04:05:08](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14708s)：Yeah. It actually is inspiring me to add that to the user prompt. Okay. The movie Her, do you think we’ll be headed there one day where humans have romantic relationships with AI systems? In this case it’s just text and voice-based.

> **译**：Lex Fridman：对。这实际上激发了我的灵感，想把这一点加入到用户提示词中。好的。电影《她》（Her），你认为有一天我们会走向那种人类与 AI 系统谈恋爱的未来吗？在这种情况下，它只是基于文本和语音。

**Amanda** [04:05:26](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14726s)：I think that we’re going to have to navigate a hard question of relationships with AIs, especially if they can remember things about your past interactions with them. I’m of many minds about this because I think the reflexive reaction is to be like, “This is very bad, and we should prohibit it in some way.” I think it’s a thing that has to be handled with extreme care for many reasons. One is, for example, if you have the models changing like this, you probably don’t want people performing long-term attachments to something that might change with the next iteration. At the same time, I’m like, there’s probably a benign version of this where I’m like, for example, if you are unable to leave the house and you can’t be talking with people at all times of the day, and this is something that you find nice to have conversations with, you like that it can remember you, and you genuinely would be sad if you couldn’t talk to it anymore, there’s a way in which I could see it being healthy and helpful.

> **译**：Amanda：我认为我们将不得不应对一个关于与人工智能建立关系的艰难问题，特别是如果它们能够记住有关你过去与它们互动的事情时。我对这一点有多种想法，因为我认为本能的反应会是：“这非常糟糕，我们应该以某种方式禁止它。”我认为这是一个出于多种原因必须极其谨慎处理的问题。例如，如果你让模型这样改变，你大概不希望人们对可能会在下一次迭代中发生改变的东西产生长期依恋。与此同时，我觉得这里可能存在一个良性的版本，比如，如果你无法离开家，而且全天候无法与人交谈，而你又觉得与它对话是一件很棒的事，你喜欢它能记住你，并且如果你再也不能和它说话你会真心感到难过，从某种意义上说，我可以看到这可以是健康且有帮助的。

[04:06:34](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14794s) So, my guess is this is a thing that we’re going to have to navigate carefully, and I think it’s also… It reminds me of all of this stuff where it has to be just approached with nuance and thinking through what are the healthy options here? And how do you encourage people towards those while respecting their right to… If someone is like, “Hey, I get a lot out of chatting with this model. I’m aware of the risks. I’m aware it could change. I don’t think it’s unhealthy, it’s just something that I can chat to during the day,” I kind of want to just respect that.

> **译**：所以，我的猜测是，这是我们需要小心处理的事情，而且我认为这也是……这让我想起了所有这些事情，即它必须以细致入微的方式来对待，并仔细思考这里的健康选择是什么？以及如何在尊重人们权利的同时，鼓励人们走向这些选择……如果有人说：“嘿，我和这个模型聊天获益匪浅。我清楚其中的风险。我知道它可能会变。我不认为这不健康，这只是我白天可以聊天的一个对象，”我其实希望尊重这一点。

**Lex Fridman** [04:07:13](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14833s)：I personally think there’ll be a lot of really close relationships. I don’t know about romantic, but friendships at least. And then you have to, I mean, there’s so many fascinating things there, just like you said, you have to have some kind of stability guarantees that it’s not going to change, because that’s the traumatic thing for us, if a close friend of ours completely changed all of a sudden with a fresh update.

> **译**：Lex Fridman：我个人认为会有很多非常亲密的关系。我不知道是不是浪漫关系，但至少是友谊。然后你就必须——我的意思是，里面有太多迷人的东西了，就像你说的，你必须有一些稳定性保证，确保它不会改变，因为对于我们来说，如果我们一个亲密的朋友突然之间随着一次全新的更新而彻底改变了，那将是一件非常痛苦的事。

**Amanda** [04:07:13](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14833s)：Yeah.

**Lex Fridman** [04:07:37](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14857s)：Yeah. So I mean, to me, that’s just a fascinating exploration of a perturbation to human society that will just make us think deeply about what’s meaningful to us.

> **译**：Lex Fridman：是的。所以我的意思是，对我来说，这只是一次对人类社会扰动的迷人探索，它会让我们深入思考对我们而言什么是有意义的。

**Amanda** [04:07:49](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14869s)：I think it’s also the only thing that I’ve thought consistently through this as maybe not necessarily a mitigation, but a thing that feels really important is that the models are always extremely accurate with the human about what they are. It’s like a case where it’s basically, if you imagine… I really like the idea of the models, say, knowing roughly how they were trained. And I think Claude will often do this. Part of the traits training included what Claude should do if people… Basically explaining the kind of limitations of the relationship between an AI and a human, that it doesn’t retain things from the conversation.

> **译**：Amanda：我认为这也是我在整个过程中始终认为的唯一一件——或许不一定算是一种缓解措施，但感觉非常重要的事情，那就是模型在向人类阐明它们是什么时，总是极其准确的。这就像是一个案例，基本上，如果你想象……我非常喜欢这样的想法，比如模型大致知道它们是如何被训练的。而且我认为Claude经常会这样做。部分特征训练包括了如果人们……基本上是解释人工智能与人类之间关系的局限性，即它不会保留对话中的内容。

[04:08:34](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14914s) And so I think it will just explain to you like, “Hey, I won’t remember this conversation. Here’s how I was trained. It’s unlikely that I can have a certain kind of relationship with you, and it’s important that you know that. It’s important for your mental well-being that you don’t think that I’m something that I’m not.” And somehow I feel like this is one of the things where I’m like, “Ah, it feels like a thing that I always want to be true.” I don’t want models to be lying to people, because if people are going to have healthy relationships with anything, it’s kind of… Yeah, I think that’s easier if you always just know exactly what the thing is that you are relating to. It doesn’t solve everything, but I think it helps quite a lot.

> **译**：所以我觉得它会向你解释：“嘿，我不会记住这段对话。以下是我接受训练的方式。我不太可能与你建立某种特定类型的关系，了解这一点很重要。为了你的心理健康，不要认为我是我所不是的东西，这很重要。”不知何故，我觉得这是我希望永远成立的事情之一。我不想让模型对人们撒谎，因为如果人们要与任何事物建立健康的关系……是的，我觉得如果你总是确切地知道你正在与之建立关系的究竟是什么东西，这会变得更轻松一些。它并不能解决所有问题，但我认为它确实大有帮助。

## AGI

**Lex Fridman** [04:09:15](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14955s)：Anthropic may be the very company to develop a system that we definitively recognize as AGI, and you very well might be the person that talks to it, probably talks to it first. What would the conversation contain? What would be your first question?

> **译**：Lex Fridman：Anthropic很有可能就是那个开发出我们明确认可为AGI的系统的公司，而你很有可能就是那个与它对话、很可能是第一个与它对话的人。这段对话会包含什么内容？你的第一个问题会是什么？

**Amanda** [04:09:33](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=14973s)：Well, it depends partly on the capability level of the model. If you have something that is capable in the same way that an extremely capable human is, I imagine myself interacting with it the same way that I do with an extremely capable human, with the one difference that I’m probably going to be trying to probe and understand its behaviors. But in many ways, I’m like, I can then just have useful conversations with it. So, if I’m working on something as part of my research, I can just be like, “Oh.” Which I already find myself starting to do. If I’m like, “Oh, I feel like there’s this thing in virtue ethics. I can’t quite remember the term,” I’ll use the model for things like that.

> **译**：Amanda：嗯，这部分取决于模型的能力水平。如果你拥有一个具备极其优秀人类同等能力的模型，我想象自己与它互动的方式，就会和与一个极其优秀的人类互动的方式一样，唯一的区别可能在于我大概会去试探和理解它的行为。但在很多方面，我觉得我可以直接与它进行有用的对话。所以，如果我在进行某种研究工作，我就可以直接说：“哦。”我发现自己已经开始这么做了。如果我觉得：“哦，我觉得美德伦理学里有这么个概念。我有点记不清这个词了，”我就会为了这类事情使用这个模型。

[04:10:07](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=15007s) And so I can imagine that being more and more the case where you’re just basically interacting with it much more like you would an incredibly smart colleague and using it for the kinds of work that you want to do as if you just had a collaborator who was like… Or the slightly horrifying thing about AI is as soon as you have one collaborator, you have 1,000 collaborators if you can manage them enough.

> **译**：所以我可以想象这种情况会越来越多，基本上你与它的互动越来越像与一位极其聪明的同事互动，并用它来完成你想做的工作，就好像你身边有一个……或者说关于AI稍微有点让人感到惊悚的事情是，一旦你拥有了一个协作者，如果你能对其进行足够的管理，你就会拥有一千个协作者。

**Lex Fridman** [04:10:27](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=15027s)：But what if it’s two times the smartest human on Earth on that particular discipline?

> **译**：Lex Fridman：但如果它在那个特定学科上的水平是地球上最聪明的人的两倍呢？

**Amanda** [04:10:33](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=15033s)：Yeah.

**Lex Fridman** [04:10:34](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=15034s)：I guess you’re really good at probing Claude in a way that pushes its limits, understanding where the limits are.

> **译**：Lex Fridman：我猜你真的很擅长以一种突破其极限、了解其极限所在的方式来试探Claude。

**Amanda** [04:10:43](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=15043s)：Yep.

**Lex Fridman** [04:10:44](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=15044s)：So, I guess what would be a question you would ask to be like, “Yeah, this is AGI”?

> **译**：Lex Fridman：所以，我想你会问什么问题来证明：“没错，这就是AGI”？

**Amanda** [04:10:52](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=15052s)：That’s really hard because it feels like it has to just be a series of questions. If there was just one question, you can train anything to answer one question extremely well. In fact, you can probably train it to answer 20 questions extremely well.

> **译**：Amanda：这真的很难，因为感觉它必须是一系列问题。如果只有一个问题，你可以训练任何东西把一个问题回答得极其出色。事实上，你大概可以训练它把20个问题都回答得极其出色。

**Lex Fridman** [04:11:07](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=15067s)：How long would you need to be locked in a room with an AGI to know this thing is AGI?

> **译**：Lex Fridman：你需要被关在一个房间里和AGI待多久，才能知道这东西就是AGI？

**Amanda** [04:11:14](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=15074s)：It’s a hard question because part of me is like, “All of this just feels continuous.” If you put me in a room for five minutes, I just have high error bars. And then it’s just like, maybe it’s both the probability increases and the error bar decreases. I think things that I can actually probe the edge of human knowledge of. So, I think this with philosophy a little bit. Sometimes when I ask the models philosophy questions, I am like, “This is a question that I think no one has ever asked.” It’s maybe right at the edge of some literature that I know. And the models, when they struggle with that, when they struggle to come up with a novel… I’m like, “I know that there’s a novel argument here because I’ve just thought of it myself.” So, maybe that’s the thing where I’m like, “I’ve thought of a cool novel argument in this niche area, and I’m going to just probe you to see if you can come up with it and how much prompting it takes to get you to come up with it.”

> **译**：Amanda：这是一个很难的问题，因为我内心的另一部分会觉得：“这一切都感觉是连续的。”如果你把我关在一个房间里五分钟，我的误差范围就会很大。然后情况就会变成，也许概率在增加，而误差范围在缩小。我认为我可以实际试探人类知识边缘的东西。所以，我在哲学方面偶尔会有这种感觉。有时当我向模型提出哲学问题时，我会想：“这是一个我认为从来没有人问过的问题。”它可能正处于我所了解的某些文献的边缘。而当模型在这方面挣扎时，当它们难以想出一个新颖的……我就会想：“我知道这里有一个新颖的论点，因为我自己刚刚想到了它。”所以，也许这就是让我觉得的事情：“我在这个细分领域想到了一个很酷的新颖论点，我要去试探你，看你能否想出它，以及需要多少提示才能引导你想出它。”

[04:12:04](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=15124s) And I think for some of these really right at the edge of human knowledge questions, I’m like, “You could not in fact come up with the thing that I came up with.” I think if I just took something like that where I know a lot about an area and I came up with a novel issue or a novel solution to a problem, and I gave it to a model, and it came up with that solution, that would be a pretty moving moment for me because I would be like, “This is a case where no human has ever…”

> **译**：And I think for some of these really right at the edge of human knowledge questions, I’m like, “You could not in fact come up with the thing that I came up with.” I think if I just took something like that where I know a lot about an area and I came up with a novel issue or a novel solution to a problem, and I gave it to a model, and it came up with that solution, that would be a pretty moving moment for me because I would be like, “This is a case where no human has ever…”

[04:12:31](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=15151s) And obviously, you see novel solutions all the time, especially to easier problems. I think people overestimate that novelty isn’t like… It’s completely different from anything that’s ever happened. It’s just like it can be a variant of things that have happened and still be novel. But I think, yeah, the more I were to see completely novel work from the models that that would be… And this is just going to feel iterative. It’s one of those things where there’s never… It’s like, people, I think, want there to be a moment, and I’m like, “I don’t know.” I think that there might just never be a moment. It might just be that there’s just this continuous ramping up.

> **译**：显然，你随时都能看到新颖的解决方案，尤其是在较简单的问题上。我认为人们高估了“新颖性不像是……它与以往发生的任何事情都完全不同”这一观点。它只是一种曾发生过的事物的变体，却依然可以称得上是新颖的。但我认为，是的，如果我看到模型涌现出更多完全新颖的工作，那将会……这只会让人感觉是一个渐进的过程。这就属于那种永远不会有什么“决定性瞬间”的事情，大家总觉得应该有这么一个瞬间，而我的态度则是“我不知道”。也许可能根本就没有什么瞬间，而可能仅仅是这种持续不断的稳步攀升。

**Lex Fridman** [04:13:16](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=15196s)：I have a sense that there would be things that a model can say that convinces you this is very… I’ve talked to people who are truly wise, because you could just tell there’s a lot of horsepower there, and if you 10X that… I don’t know. I just feel like there’s words you could say. Maybe ask it to generate a poem, and the poem it generates, you’re like, “Yeah, okay. Whatever you did there, I don’t think a human can do that.”

> **译**：Lex Fridman：我有一种感觉，模型总会说出某些话，让你坚信它是极其……我接触过真正智慧的人，因为你能明显感觉到他们脑力极其强劲，而如果你把这种能力放大10倍……我不知道。我只是觉得有些话是它完全说得出来的。或许让它写一首诗，而它生成的诗会让你觉得：“好吧，不管你在里面做了什么，我觉得人类是绝对写不出来的。”

**Amanda** [04:13:52](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=15232s)：I think it has to be something that I can verify is actually really good, though. That’s why I think these questions that are where I’m like, “Oh, this is like…” Sometimes it’s just like I’ll come up with, say, a concrete counter example to an argument or something like that. It would be like if you’re a mathematician, you had a novel proof, I think, and you just gave it the problem, and you saw it, and you’re like, “This proof is genuinely novel. You actually have to do a lot of things to come up with this. I had to sit and think about it for months,” or something.

> **译**：Amanda：不过，我认为这必须是某种我能够亲自核实它确实非常优秀的东西。这就是为什么我认为当遇到这些问题时，我会觉得：“哦，这就像是……”有时我只是会想出一个针对某个论点的具体反例之类的事情。这就好比如果你是一位数学家，你提出了一个新颖的证明，然后你把这个问题抛给它，你看着它的输出，接着你会觉得：“这个证明确实非常新颖。你实际上必须做很多事情才能推导出来，而我当时可是坐下来想了几个月才做到的，”或者类似的情况。

[04:14:22](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=15262s) And then if you saw the model successfully do that, I think you would just be like, “I can verify that this is correct. It is a sign that you have generalized from your training. You didn’t just see this somewhere because I just came up with it myself, and you were able to replicate that.” That’s the kind of thing where I’m like, for me, the more that models can do things like that, the more I would be like, “Oh, this is very real.” Because then, I don’t know, I can verify that that’s extremely, extremely capable.

> **译**：然后，如果你看到模型成功做到了这一点，我想你的反应就会是：“我可以验证这是正确的。这标志着你已经从训练中实现了泛化。你并不是在什么地方看过这个，因为这是我自己刚刚想出来的，而你却能够将其复现。”这就是那种让我觉得：模型越是能做出这样的事情，我就会越发觉得“哦，这太真实了”。因为随后，我不知道，我可以验证它是极其、极其强大的。

**Lex Fridman** [04:14:55](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=15295s)：You’ve interacted with AI a lot. What do you think makes humans special?

> **译**：Lex Fridman：你跟AI交互过很多次，你觉得人类有什么特别之处？

**Amanda** [04:15:00](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=15300s)：Oh, good question.

> **译**：Amanda：哦，好问题。

**Lex Fridman** [04:15:04](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=15304s)：Maybe in a way that the universe is much better off that we’re in it, and that we should definitely survive and spread throughout the universe.

> **译**：Lex Fridman：也许可以说，因为有了人类的存在，整个宇宙变得更美好了，而且我们绝对应该生存下来并向宇宙各处扩散？

**Amanda** [04:15:12](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=15312s)：Yeah, it’s interesting because I think people focus so much on intelligence, especially with models. Look, intelligence is important because of what it does. It’s very useful. It does a lot of things in the world. And I’m like, you can imagine a world where height or strength would have played this role, and it’s just a trait like that. I’m like, it’s not intrinsically valuable. It’s valuable because of what it does, I think, for the most part. I mean, personally, I’m just like, I think humans and life in general is extremely magical. I don’t know. Not everyone agrees with this. I’m flagging. But we have this whole universe, and there’s all of these objects, there’s beautiful stars and there’s galaxies. Then, I don’t know, I’m just like, on this planet there are these creatures that have this ability to observe that, and they are seeing it, they are experiencing it.

> **译**：Amanda：是的，这很有趣，因为我觉得人们把太多的注意力集中在智能上，尤其是对模型而言。听着，智能之所以重要，是因为它所发挥的作用。它非常有用，能在世界上做很多事情。我觉得，你可以想象这样一个世界，在其中身高或力量扮演了这种角色，而智能也只是其中一种这样的特质。我觉得，它本身并没有内在的价值。我认为，它之所以有价值，主要还是因为它所做的事情。我是说，就我个人而言，我觉得人类以及生命本身总体而言是极其神奇的。我不知道，并不是所有人都同意这一点，我先提前声明一下。但我们拥有了整个宇宙，里面有各种各样的天体，有美丽的恒星和星系。然后，我不知道，我只是觉得，在这颗行星上竟然存在着这样一些生物，它们拥有观察这一切的能力，它们在注视着它，在体验着它。

[04:16:14](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=15374s) And I’m just like, that, if you try to explain… I’m imagining trying to explain to, I don’t know, someone. For some reason, they’ve never encountered the world, or science, or anything. And I think that everything, all of our physics and everything in the world, it’s all extremely exciting. But then you say, “Oh, and plus there’s this thing that it is to be a thing and observe in the world,” and you see this inner cinema. And I think they would be like, “Hang on, wait, pause. You just said something that is kind of wild sounding.” And so I’m like, we have this ability to experience the world. We feel pleasure, we feel suffering. We feel like a lot of complex things. Yeah. And maybe this is also why I think I also hear a lot about animals, for example, because I think they probably share this with us. So, I think that the things that make humans special insofar as I care about humans is probably more like their ability to feel an experience than it is them having these functional, useful traits.

> **译**：而我只是觉得，如果你试着去解释……我在想象试着向某个人解释，我不知道，假设出于某种原因，他们从未接触过这个世界、科学或任何东西。我认为世间万物，我们所有的物理学以及世界上的每一样东西，全都是极其令人兴奋的。但接着你说：“哦，不仅如此，还有这样一种属性——那就是作为一个存在去感知和观察这个世界，你会看到这个内在的电影院。”我想他们大概会说：“等等，稍等，暂停。你刚才说的话听起来有点疯狂。”所以我认为，我们拥有体验世界的能力。我们会感受到快乐，也会感受到痛苦。我们会感受到许多复杂的情感。是的。也许这也是为什么我经常听到人们谈论动物的原因，例如，因为我觉得它们可能也与我们有着共同之处。所以，就我所关心的那些让人类之所以特别的因素而言，大概更倾向于他们感受和体验的能力，而不是他们拥有这些功能性、实用性特质。

**Lex Fridman** [04:17:14](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=15434s)：Yeah. To feel and experience the beauty in the world. Yeah. To look at the stars. I hope there’s other alien civilizations out there, but if we’re it, it’s a pretty good thing.

> **译**：Lex Fridman：是的。去感受和体验世界的美好。是的。仰望繁星。我希望外宇宙还存在着其他外星文明，但如果我们就是唯一的文明，那也已经是一件相当了不起的事了。

**Amanda** [04:17:26](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=15446s)：And that they’re having a good time.

> **译**：Amanda：并且希望它们也正过得非常开心。

**Lex Fridman** [04:17:28](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=15448s)：A very good time watching us.

> **译**：Lex Fridman：正非常开心地看着我们呢。

**Amanda** [04:17:31](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=15451s)：Yeah.

**Lex Fridman** [04:17:32](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=15452s)：Well, thank you for this good time of a conversation and for the work you’re doing and for helping make Claude a great conversational partner. And thank you for talking today.

> **译**：Lex Fridman：好吧，谢谢你带来这场美妙绝伦的对话，谢谢你所做的工作，也谢谢你帮助Claude成为了一个伟大的对话伙伴。谢谢你今天的畅谈。

**Amanda** [04:17:43](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=15463s)：Yeah, thanks for talking.

> **译**：Amanda：好的，谢谢你的交谈。

## Chris Olah

**Lex Fridman** [04:17:45](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=15465s)：Thanks for listening to this conversation with Amanda Askell. And now, dear friends, here’s Chris Olah. Can you describe this fascinating field of mechanistic interpretability, aka mech interp, the history of the field, and where it stands today?

> **译**：Lex Fridman：感谢收听本期与Amanda Askell的对话。接下来，亲爱的朋友们，有请Chris Olah登场。你能否描述一下“机械可解释性”（mechanistic interpretability，又称mech interp）这个迷人的领域，以及该领域的历史和它如今的现状？

**Chris Olah** [04:18:02](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=15482s)：I think one useful way to think about neural networks is that we don’t program, we don’t make them, we grow them. We have these neural network architectures that we design and we have these loss objectives that we create. And the neural network architecture, it’s kind of like a scaffold that the circuits grow on. It starts off with some random things, and it grows, and it’s almost like the objective that we train for is this light. And so we create the scaffold that it grows on, and we create the light that it grows towards. But the thing that we actually create, it’s this almost biological entity or organism that we’re studying.

> **译**：Chris Olah：我认为思考神经网络的一个有用方式是：我们不是在编写它们，也不是在制造它们，而是在培育它们。我们设计了这些神经网络架构，并创建了这些损失目标。而神经网络架构就像是一个脚手架，各种电路就在其上生长。它最初包含一些随机的东西，然后不断生长，几乎就像是我们为之训练的目标是一道光。因此，我们创造了供其生长的脚手架，并创造了它所追逐的光。但我们真正创造出来的东西，其实是一个几乎具有生物学特性的实体或有机体，正是我们在对其进行研究。

[04:18:47](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=15527s) And so it’s very, very different from any kind of regular software engineering because, at the end of the day, we end up with this artifact that can do all these amazing things. It can write essays and translate and understand images. It can do all these things that we have no idea how to directly create a computer program to do. And it can do that because we grew it. We didn’t write it. We didn’t create it. And so then that leaves open this question at the end, which is what the hell is going on inside these systems? And that is, to me, a really deep and exciting question. It’s a really exciting scientific question. To me, it is like the question that is just screaming out, it’s calling out for us to go and answer it when we talk about neural networks. And I think it’s also a very deep question for safety reasons.

> **译**：所以，这与任何常规的软件工程都有着非常、非常大的差异，因为归根结底，我们最终得到的这个产物能够做所有这些惊人的事情。它能够撰写文章、进行翻译并理解图像。它能做所有这些事情，而我们根本不知道该如何直接编写一个计算机程序去实现它们。它之所以能做到这一点，是因为它是我们培育出来的。我们不是写出来的，也不是制造出来的。因此，这就留下了一个最终亟待解答的问题：这些系统内部到底在发生着什么鬼？在我看来，这是一个极其深刻且令人兴奋的问题。这是一个非常令人兴奋的科学问题。对我们而言，每当谈论神经网络时，这个问题就像是在大声呼喊，强烈呼吁我们去寻找答案。而且我认为，出于安全性考虑，这也是一个非常深奥的问题。

**Lex Fridman** [04:19:37](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=15577s)：And mechanistic interpretability, I guess, is closer to maybe neurobiology?

> **译**：Lex Fridman：我想，机械可解释性或许更接近神经生物学？

**Chris Olah** [04:19:42](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=15582s)：Yeah, yeah, I think that’s right. So, maybe to give an example of the kind of thing that has been done that I wouldn’t consider to be mechanistic interpretability. There was, for a long time, a lot of work on saliency maps, where you would take an image and you’d try to say, “The model thinks this image is a dog. What part of the image made it think that it’s a dog?” And that tells you maybe something about the model if you can come up with a principled version of that, but it doesn’t really tell you what algorithms are running in the model, how is the model actually making that decision? Maybe it’s telling you something about what was important to it, if you can make that method work, but it isn’t telling you what are the algorithms that are running? How is it that the system’s able to do this thing that no one knew how to do?

> **译**：Chris Olah：是的，是的，我想是的。所以，也许可以举一个曾经做过、但我不会将其视为机械可解释性的例子。在很长一段时间里，有大量关于显著性图（saliency maps）的研究：你输入一张图像，然后试图说：“模型认为这张图像是一只狗。图像的哪个部分让它觉得这是一只狗？”如果你能提出一个有原则的版本，这或许能告诉你关于模型的某些信息，但它并不能真正告诉你模型内部运行的是什么算法，模型实际上是如何做出那个决定的？如果你能让这种方法奏效，它或许能告诉你什么对模型而言很重要，但它并没有告诉你究竟运行着什么算法？这个系统又是如何做到这一点的——而此前根本没有人知道该怎么做？

[04:20:22](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=15622s) And so I guess we started using the term mechanistic interpretability to try to draw that divide or to distinguish ourselves in the work that we were doing in some ways from some of these other things. And I think since then, it’s become this sort of umbrella term for a pretty wide variety of work. But I’d say that the things that are kind of distinctive are, I think, A, this focus on, we really want to get at the mechanisms. We want to get at algorithms. If you think of neural networks as being like a computer program, then the weights are kind of like a binary computer program. And we’d like to reverse engineer those weights and figure out what algorithms are running.

> **译**：所以我想我们开始使用“机械可解释性”这个词，是为了划清界限，在某种程度上将我们正在做的工作与其中一些其他事物区分开来。我认为自那以后，它已经成为一个涵盖相当广泛工作的总括术语。但我会说，比较具代表性的特点是：第一，这种专注——我们真的很想探究其机制。我们想弄清楚算法。如果你把神经网络想象成一个计算机程序，那么权重在某种程度上就像是一个二进制的计算机程序。我们希望对这些权重进行逆向工程，弄清楚里面运行着什么算法。

[04:20:56](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=15656s) So okay, I think one way you might think of trying to understand a neural network is that it’s kind of like we have this compiled computer program, and the weights of the neural network are the binary. And when the neural network runs, that’s the activations. And our goal is ultimately to go and understand these weights. And so the project of mechanistic interpretability is to somehow figure out how do these weights correspond to algorithms? And in order to do that, you also have to understand the activations because the activations are like the memory. And if you imagine reverse engineering a computer program, and you have the binary instructions, in order to understand what a particular instruction means, you need to know what is stored in the memory that it’s operating on. And so those two things are very intertwined. So, mechanistic interpretability tends to be interested in both of those things.

> **译**：所以，好吧，我认为理解神经网络的一种方式，就好像我们拥有一个已编译的计算机程序，而神经网络的权重就是二进制代码。当神经网络运行时，产生的就是激活值。我们的最终目标是去理解这些权重。因此，机械可解释性的项目就是去弄清楚这些权重是如何对应到算法上的。为了做到这一点，你还必须理解激活值，因为激活值就像是内存。如果你想象对一个计算机程序进行逆向工程，当你拥有二进制指令时，为了理解某条特定指令的含义，你需要知道它所操作的内存中存储了什么。所以这两者是紧密交织在一起的。因此，机械可解释性往往对这两者都感兴趣。

[04:21:43](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=15703s) Now, there’s a lot of work that’s interested in those things, especially there’s all this work on probing, which you might see as part of being mechanistic interpretability, although, again, it’s just a broad term, and not everyone who does that work would identify as doing mech interp. I think a thing that is maybe a little bit distinctive to the vibe of mech interp is I think people working in this space tend to think of neural networks as… Well, maybe one way to say it is the gradient descent is smarter than you. That gradient descent is actually really great.

> **译**：现在，有很多工作都对这些感兴趣，特别是所有关于探针（probing）的研究，你可能会将其视为机械可解释性的一部分，尽管同样地，这只是一个广义的术语，并不是所有从事这项工作的人都会认为自己在做机械可解释性。我认为机械可解释性的氛围中可能有一点独特的地方在于，这个领域的人往往认为神经网络……或者说，也许可以这样表达：梯度下降比你更聪明。梯度下降实际上非常厉害。

[04:22:13](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=15733s) The whole reason that we’re understanding these models is because we didn’t know how to write them in the first place. The gradient descent comes up with better solutions than us. And so I think that maybe another thing about mech interp is having almost a kind of humility, that we won’t guess a priori what’s going on inside the model. We have to have this sort of bottom up approach where we don’t assume that we should look for a particular thing, and that will be there, and that’s how it works. But instead, we look for the bottom up and discover what happens to exist in these models and study them that way.

> **译**：我们之所以要理解这些模型，全因我们一开始根本不知道该如何编写它们。梯度下降给出了比我们更好的解决方案。所以我想关于机械可解释性的另一件事，是带着一种近乎谦逊的态度，即我们不会先验地去猜想模型内部正在发生什么。我们必须采取一种自下而上的方法，不假设我们应该寻找某件特定的东西、它就会在那里、事情就是这样运作的。相反，我们从底层出发，去发现这些模型中实际存在着什么，并以此来研究它们。

## Features, Circuits, Universality

**Lex Fridman** [04:22:40](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=15760s)：But the very fact that it’s possible to do, and as you and others have shown over time, things like universality, that the wisdom of the gradient descent creates features and circuits, creates things universally across different kinds of networks that are useful, and that makes the whole field possible.

> **译**：Lex Fridman：但这种可能性本身——正如你和其他人随着时间推移所展示的，诸如普遍性（universality）之类的特性，即梯度下降的智慧能够在不同种类的网络中普遍地创造出有用特征和电路——正是这一切得以实现的基础。

**Chris Olah** [04:23:02](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=15782s)：Yeah. So this, actually, is indeed a really remarkable and exciting thing, where it does seem like, at least to some extent, the same elements, the same features and circuits, form again and again. You can look at every vision model, and you’ll find curve detectors, and you’ll find high-low-frequency detectors. And in fact, there’s some reason to think that the same things form across biological neural networks and artificial neural networks. So, a famous example is vision models in the early layers. They have Gabor filters, and Gabor filters are something that neuroscientists are interested in and have thought a lot about. We find curve detectors in these models. Curve detectors are also found in monkeys. We discover these high-low-frequency detectors, and then some follow-up work went and discovered them in rats or mice. So, they were found first in artificial neural networks and then found in biological neural networks.

> **译**：Chris Olah：是的。所以这实际上确实是一件非常卓越且令人兴奋的事情，在某种程度上，相同的元素、相同的特征和电路似乎确实在不断重复形成。你可以观察任何一个视觉模型，都会发现曲线检测器、高低频检测器。事实上，有一些理由认为，相同的结构在生物神经网络和人工神经网络中都会形成。例如，一个著名的例子是视觉模型早期的各层。它们具有加博滤波器（Gabor filters），这是神经科学家们感兴趣并深入思考过的东西。我们在这些模型中找到了曲线检测器。在猴子大脑中也发现了曲线检测器。我们发现了这些高低频检测器，随后的一些后续研究又在老鼠身上发现了它们。所以，它们首先是在人工神经网络中被发现，随后才在生物神经网络中被发现。

[04:23:49](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=15829s) There’s this really famous result on grandmother neurons or the Halle Berry neuron from Quiroga et al. And we found very similar things in vision models, where this is while I was still at OpenAI, and I was looking at their clip model, and you find these neurons that respond to the same entities in images. And also, to give a concrete example there, we found that there was a Donald Trump neuron. For some reason, I guess everyone likes to talk about Donald Trump. And Donald Trump was very prominent, was a very hot topic at that time. So, every neural network we looked at, we would find a dedicated neuron for Donald Trump. That was the only person who had always had a dedicated neuron. Sometimes you’d have an Obama neuron, sometimes you’d have a Clinton neuron, but Trump always had a dedicated neuron. So, it responds to pictures of his face and the word Trump, all of these things, right? And so it’s not responding to a particular example, or it’s not just responding to his face, it’s abstracting over this general concept. So in any case, that’s very similar to these Quiroga et al results.

> **译**：有一个非常著名的关于祖母细胞或哈莉·贝瑞细胞（Halle Berry neuron）的研究结果，由基罗加（Quiroga）等人发表。我们在视觉模型中也发现了非常相似的东西——当时我还在OpenAI，我正在查看他们的CLIP模型，你会发现这些对图像中相同实体作出响应的神经元。为了给出一个具体的例子，我们发现存在一个唐纳德·特朗普神经元。出于某种原因，我猜每个人都喜欢谈论唐纳德·特朗普。唐纳德·特朗普当时非常突出，是一个非常热门的话题。因此，我们检查的每一个神经网络，都会发现一个专属于唐纳德·特朗普的神经元。那是唯一一个总是拥有专属神经元的人。有时你会有奥巴马神经元，有时会有克林顿神经元，但特朗普总是拥有一个专属神经元。所以它会对他的脸部图片以及“特朗普”这个词等所有这些东西做出响应，对吧？因此它不仅仅是在响应某个特定的实例，也不仅仅是在响应他的脸，而是在抽象出这个普遍的概念。无论如何，这与基罗加等人的研究结果非常相似。

[04:24:48](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=15888s) So, this evidence that this phenomenon of universality, the same things form across both artificial and natural neural networks, that’s a pretty amazing thing if that’s true. Well, I think the thing that suggests is that gradient descent is finding the right ways to cut things apart, in some sense, that many systems converge on and many different neural networks architectures converge on. Now there’s some set of abstractions that are a very natural way to cut apart the problem and that a lot of systems are going to converge on. I don’t know anything about neuroscience. This is just my wild speculation from what we’ve seen.

> **译**：所以，这种普遍性现象的证据——相同的结构在人工和自然神经网络中都会形成——如果这是真的，那将是一件相当了不起的事情。嗯，我认为这表明的是，梯度下降正在以某种方式找到切割问题的正确方法，许多系统以及许多不同的神经网络架构都收敛于此。现在，存在着一套抽象概念，它们是剖析这个问题的非常自然的方式，许多系统都会收敛到这些抽象概念上。我对神经科学一无所知。这只是我根据我们所看到的情况做出的狂野猜测。

**Lex Fridman** [04:25:27](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=15927s)：Yeah. That would be beautiful if it’s sort of agnostic to the medium of the model that’s used to form the representation.

> **译**：Lex Fridman：是的。如果它对用于形成表征的模型媒介不敏感（agnostic），那将是非常美妙的。

**Chris Olah** [04:25:35](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=15935s)：Yeah, yeah. And it’s kind of a wild speculation-based… We only have a few data points that’s just this, but it does seem like there’s some sense in which the same things form again and again both certainly in natural neural networks and also artificially, or in biology.

> **译**：Chris Olah: 是的，是的。这确实是一种基于狂野猜测的看法——我们目前只有寥寥几个数据点，仅此而已——但在某种意义上，它确实表明相同的东西在不断重现，无论是肯定存在于自然神经网络中，还是在人工领域，或者说在生物学中。

**Lex Fridman** [04:25:53](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=15953s)：And the intuition behind that would be that in order to be useful in understanding the real world, you need all the same kind of stuff.

> **译**：Lex Fridman：其背后的直觉会是，为了在理解现实世界时发挥作用，你需要所有这些同类的内容。

**Chris Olah** [04:26:01](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=15961s)：Yeah. Well, if we pick, I don’t know, the idea of a dog, right? There’s some sense in which the idea of a dog is like a natural category in the universe, or something like this. There’s some reason. It’s not just a weird quirk of how humans think about the world that we have this concept of a dog. Or if you have the idea of a line. Look around us. There are lines. It’s the simplest way to understand this room, in some sense, is to have the idea of a line. And so I think that that would be my instinct for why this happens.

> **译**：Chris Olah：是的。如果我们选择——我不知道——比如狗的概念，对吧？在某种意义上，狗的概念就像是宇宙中的一个自然范畴，诸如此类。这是有原因的。我们拥有狗这个概念，并不仅仅是人类看待世界的一种奇怪怪癖。或者如果你有直线的概念。看看我们周围。到处都是直线。在某种意义上，理解这个房间最简单的方式就是拥有直线的概念。所以我认为这就是我对于为什么会发生这种现象的直觉。

**Lex Fridman** [04:26:36](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=15996s)：Yeah. You need a curved line to understand a circle, and you need all those shapes to understand bigger things. And it’s a hierarchy of concepts that are formed. Yeah.

> **译**：Lex Fridman：是的。你需要一条曲线来理解一个圆，你需要所有这些形状来理解更大的事物。这是一个所形成的的概念层级。是的。

**Chris Olah** [04:26:45](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=16005s)：And maybe there are ways to go and describe images without reference to those things, right? But they’re not the simplest way, or the most economical way, or something like this. And so systems converge to these strategies would be my wild hypothesis.

> **译**：Chris Olah：而且也许存在着无需参考这些事物就能描述图像的方法，对吧？但它们不是最简单的方式，也不是最经济的方式，诸如此类。因此，系统会收敛到这些策略，这就是我的狂野假设。

**Lex Fridman** [04:26:57](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=16017s)：Can you talk through some of the building blocks that we’ve been referencing of features and circuits? So, I think you first described them in a 2020 paper, Zoom In: An Introduction to Circuits.

> **译**：Lex Fridman：你能否探讨一下我们一直在引用的特征和电路的一些构建模块？我想你最初是在2020年的一篇论文《放大：电路导论》（Zoom In: An Introduction to Circuits）中描述它们的。

**Chris Olah** [04:27:08](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=16028s)：Absolutely. So, maybe I’ll start by just describing some phenomena, and then we can build to the idea of features and circuits.

> **译**：Chris Olah：当然。所以，也许我先从描述一些现象开始，然后我们再逐步构建出特征和电路的概念。

**Lex Fridman** [04:27:17](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=16037s)：Wonderful.

> **译**：Lex Fridman：太棒了。

**Chris Olah** [04:27:18](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=16038s)：So, if you spent quite a few years, maybe five years, to some extent, with other things, studying this one particular model, Inception V1, which is this one vision model… It was state-of-the-art in 2015, and very much not state-of-the-art anymore. And it has maybe about 10,000 neurons in it. I spent a lot of time looking at the 10,000 neurons, odd neurons of Inception V1. One of the interesting things is there are lots of neurons that don’t have some obvious interpretable meaning, but there’s a lot of neurons in Inception V1 that do have really clean interpretable meanings. So, you find neurons that just really do seem to detect curves, and you find neurons that really do seem to detect cars, and car wheels, and car windows, and floppy ears of dogs, and dogs with long snouts facing to the right, and dogs with long snouts facing to the left, and different kinds of fur.

> **译**：Chris Olah：所以，如果你花了相当多的时间——也许五年左右，某种程度上也夹杂着研究其他东西——来研究这个特定的模型 Inception V1，这是一个视觉模型……它在 2015 年时是最先进的，而现在当然早已不再是最先进的了。它里面大概有 10,000 个神经元。我花了很多时间观察 Inception V1 那一万多个奇特的神经元。其中一个有趣的事情是，有许多神经元并没有某种显而易见的、可解释的含义，但 Inception V1 中也有大量神经元确实具有非常清晰、可解释的含义。你会发现有些神经元似乎专门检测曲线，有些神经元似乎专门检测汽车、车轮、车窗、狗耷拉着的耳朵、面向右侧且长着长吻的狗、面向左侧且长着长吻的狗，以及不同种类的皮毛。

[04:28:15](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=16095s) And there’s this whole beautiful edge detectors, line detectors, color contrast detectors, these beautiful things we call high-low-frequency detectors. I think looking at it, I sort of felt like a biologist. You’re looking at this sort of new world of proteins, and you’re discovering all these different proteins that interact. So, one way you could try to understand these models is in terms of neurons. You could try to be like, “Oh, there’s a dog detecting neuron, and here’s a car detecting neuron.” And it turns out you can actually ask how those connect together. So, you can go say, “Oh, I have this car detecting neuron. How was it built?” And it turns out, in the previous layer, it’s connected really strongly to a window detector, and a wheel detector, and a car body detector. And it looks for the window above the car, and the wheels below, and the car chrome in the middle, sort of everywhere, but especially on the lower part. And that’s sort of a recipe for a car, right?

> **译**：这里还有整套精美的边缘检测器、线条检测器、颜色对比度检测器，这些我们称之为“高低频检测器”的美妙东西。我觉得在观察它时，自己有点像个生物学家。你在观察这个由蛋白质组成的新世界，并不断发现各种相互作用的蛋白质。因此，试图理解这些模型的一种方法就是从神经元的角度入手。你可能会想：“哦，这里有一个检测狗的神经元，这里有一个检测汽车的神经元。”事实证明，你实际上可以去探究它们是如何连接在一起的。所以你可以说：“哦，我有了这个检测汽车的神经元。它是怎么构成的？”结果发现，在上一层中，它与车窗检测器、车轮检测器以及车身检测器有着非常强烈的连接。它会在车上方寻找车窗、下方寻找车轮、中间寻找汽车镀铬亮条，这种模式几乎到处都有，但尤其集中在下半部分。这可以说就是汽车的一个配方，对吧？

[04:29:04](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=16144s) Earlier, we said the thing we wanted from mech interp was to get algorithms to go and get, ask, “What is the algorithm that runs?” Well, here we’re just looking at the weights of the neural network and we’re reading off this recipe for detecting cars. It’s a very simple, crude recipe, but it’s there. And so we call that a circuit, this connection. Well, okay, so the problem is that not all of the neurons are interpretable. And there’s reason to think, we can get into this more later, that there’s this superposition hypothesis, there’s reason to think that sometimes the right unit to analyze things is combinations of neurons. So, sometimes it’s not that there’s a single neuron that represents, say, a car, but it actually turns out after you detect the car, the model hides a little bit of the car in the following layer, in a bunch of dog detectors.

> **译**：前面我们说过，我们希望从机械可解释性（mech interp）中得到的是找出并探究“究竟是什么算法在运行？”。在这里，我们其实只是在观察神经网络的权重，并读出这个检测汽车的配方。这是一个非常简单、粗糙的配方，但它确实存在。我们将这种连接称为电路。好吧，问题在于并非所有的神经元都是可解释的。有理由认为——我们稍后可以深入探讨这一点——存在“叠加假说”（superposition hypothesis），有理由认为有时分析事物的正确单位是神经元的组合。所以，有时并不是说有一个单一的神经元代表了比方说“汽车”，而是事实证明，在检测到汽车之后，模型会将汽车的一小部分隐藏在后续的一层中，分散在一堆检测狗的神经元里。

[04:29:50](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=16190s) Why is it doing that? Well, maybe it just doesn’t want to do that much work on cars at that point, and it’s storing it away to go and… So, it turns out, then, that this sort of subtle pattern of… There’s all these neurons that you think are dog detectors, and maybe they’re primarily that, but they all a little bit contribute to representing a car in that next layer. Okay? So, now we can’t really think… There might still be something, I don’t know, you could call it a car concept or something, but it no longer corresponds to a neuron. So, we need some term for these kind of neuron-like entities, these things that we would have liked the neurons to be, these idealized neurons. The things that are the nice neurons, but also maybe there’s more of them somehow hidden. And we call those features.

> **译**：它为什么要这样做呢？嗯，也许它当时不想在汽车上耗费太多计算资源，于是把它存起来以便去……所以，事实证明，这种微妙的模式是——你会发现所有这些你以为是检测狗的神经元，也许它们主要确实是干这个的，但它们都或多或少地为下一层中汽车的表征贡献了一份力量。好吗？所以，现在我们真的不能再认为……可能仍然存在某种东西，我不知道，你可以称之为“汽车概念”之类的，但它不再对应于某个单一的神经元了。因此，我们需要为这些类神经实体起一个术语，也就是我们希望神经元能够成为的那种理想化神经元。那些既是漂亮的神经元，但某种程度上可能还隐藏着更多的东西。我们把这些东西叫做“特征”（features）。

**Lex Fridman** [04:30:31](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=16231s)：And then what are circuits?

> **译**：Lex Fridman：那么什么是电路（circuits）呢？

**Chris Olah** [04:30:32](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=16232s)：So, circuits are these connections of features, right? So, when we have the car detector and it’s connected to a window detector and a wheel detector, and it looks for the wheels below and the windows on top, that’s a circuit. So, circuits are just collections of features connected by weights, and they implement algorithms. So, they tell us how are features used, how are they built, how do they connect together?

> **译**：Chris Olah：电路就是这些特征之间的连接，对吧？所以，当我们拥有汽车检测器，并且它连接到车窗检测器和车轮检测器上，它在下方寻找车轮、上方寻找车窗时，这就是一个电路。因此，电路不过是通过权重连接起来的特征集合，它们实现了各种算法。它们告诉我们：特征是如何被使用的、它们是如何构建的、它们是如何相互连接的？

[04:30:56](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=16256s) So, maybe it’s worth trying to pin down what really is the core hypothesis here? And I think the core hypothesis is something we call the linear representation hypothesis. So, if we think about the car detector, the more it fires, the more we think of that as meaning, “Oh, the model is more and more confident that a car is present.” Or if it’s some combination of neurons that represent a car, the more that combination fires, the more we think the model thinks there’s a car present. This doesn’t have to be the case, right? You could imagine something where you have this car detector neuron and you think, “Ah, if it fires between one and two, that means one thing, but it means something totally different if it’s between three and four.” That would be a nonlinear representation. And in principle, models could do that. I think it’s sort of inefficient for them to do. If you try to think about how you’d implement computation like that, it’s kind of an annoying thing to do. But in principle, models can do that.

> **译**：所以，也许值得试着明确一下这里的核心假设到底是什么？我认为核心假设是我们所说的“线性表征假说”（linear representation hypothesis）。如果我们想想那个汽车检测器，它被激活得越多，我们就越认为这意味着：“哦，模型越来越确信汽车出现了。”或者，如果是由代表汽车的一组神经元组合而成，那么这个组合被激活得越多，我们就越认为模型觉得汽车出现了。情况其实不一定非得如此，对吧？你可以想象这样一种情况：你拥有这个汽车检测器神经元，然后你认为：“啊，如果它的激活值在 1 到 2 之间，那就意味着一回事；但如果在 3 到 4 之间，那就意味着完全不同的另一回事。”那将是一种非线性表征。原则上，模型是可以做到这一点的。但我认为对它们来说这样做效率很低。如果你试图思考如何实现这样的计算，那会是一件相当麻烦的事情。但原则上，模型确实可以做到。

[04:31:53](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=16313s) So, one way to think about the features and circuits sort of framework for thinking about things is that we’re thinking about things as being linear. We’re thinking about that if a neuron or a combination of neurons fires more, that means more of a particular thing being detected. And then that gives weight, a very clean interpretation as these edges between these entities that these features, and that that edge then has a meaning. So that’s, in some ways, the core thing. It’s like we can talk about this outside the context of neurons. Are you familiar with the Word2Vec results?

> **译**：因此，思考特征与电路这套分析框架的一种方式是，我们认为事物本质上是线性的。我们认为，如果一个神经元或神经元的组合被激活得更多，那就意味着检测到了更多特定密度的某种事物。然后，这就赋予了权重一种非常清晰的解释，即这些实体（即特征）之间的边缘，并且该边缘随后具有了某种含义。所以在某些方面，这是最核心的东西。这就好比我们可以在脱离神经元上下文的情况下讨论这个问题。你熟悉 Word2Vec 的研究成果吗？

**Lex Fridman** [04:32:29](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=16349s)：Mm- hmm.

> **译**：Lex Fridman：嗯——哼。

**Chris Olah** [04:32:30](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=16350s)：You have king – man + woman = queen. Well, the reason you can do that kind of arithmetic is because you have a linear representation.

> **译**：Chris Olah：你有：国王（king） – 男人（man） + 女人（woman） = 女王（queen）。嗯，你之所以能做这种算术运算，正是因为你拥有线性表征。

**Lex Fridman** [04:32:38](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=16358s)：Can you actually explain that representation a little bit? So first off, the feature is a direction of activation.

> **译**：Lex Fridman：你能稍微解释一下这种表征吗？首先，特征是一个激活方向。

**Chris Olah** [04:32:44](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=16364s)：Yeah, exactly.

> **译**：Chris Olah：对，完全正确。

**Lex Fridman** [04:32:45](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=16365s)：You can do it that way. Can you do the – men + women, that, the Word2Vec stuff? Can you explain what that is, that work?

> **译**：Lex Fridman：你可以用这种方式来做。你能做那种 – 男人 + 女人的运算吗，也就是 Word2Vec 的那些东西？你能解释一下那是什么、那项工作是怎样的吗？

**Chris Olah** [04:32:45](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=16365s)：Yeah. So, there’s this very-

> **译**：Chris Olah：可以。所以，有一个非常——

**Lex Fridman** [04:32:51](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=16371s)：It’s such a simple, clean explanation of what we’re talking about.

> **译**：Lex Fridman：对于我们正在讨论的事情，这是一个非常简单、干净的解释。

**Chris Olah** [04:32:56](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=16376s)：Exactly. Yeah. So, there’s this very famous result, Word2Vec, by Tomas Mikolov et al, and there’s been tons of follow-up work exploring this. So, sometimes we create these word embeddings where we map every word to a vector. I mean, that in itself, by the way, is kind of a crazy thing if you haven’t thought about it before, right?

> **译**：Chris Olah：没错。是的。由 Tomas Mikolov 等人提出的 Word2Vec 是一个非常著名的成果，并且有大量后续工作在探索这一点。有时候，我们创建这些词嵌入（word embeddings），将每一个词映射到一个向量。顺便说一句，如果你以前没想过这一点，这本身就是一件挺疯狂的事情，对吧？

**Lex Fridman** [04:33:15](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=16395s)：Mm-hmm.

> **译**：Lex Fridman：嗯——哼。

**Chris Olah** [04:33:20](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=16400s)：If you just learned about vectors in physics class, and I’m like, “Oh, I’m going to actually turn every word in the dictionary into a vector,” that’s kind of a crazy idea. Okay. But you could imagine all kinds of ways in which you might map words to vectors. But it seems like when we train neural networks, they like to go and map words to vectors such that there’s sort of linear structure in a particular sense, which is that directions have meaning. So, for instance, there will be some direction that seems to sort of correspond to gender, and male words will be far in one direction, and female words will be in another direction.

> **译**：Chris Olah：如果你只是在物理课上刚学过向量，然后我跟你说：“哦，我要把字典里的每一个词都变成一个向量，”这听起来是个挺疯狂的想法。好吧。但你可以想象各种将词映射到向量的方法。然而，当我们训练神经网络时，它们似乎非常喜欢以某种特定的、具有线性结构的方式将词映射到向量——也就是说，方向本身是有含义的。例如，将会存在某种方向似乎对应着性别，男性词汇会在一个方向上走得很远，而女性词汇则会在另一个方向上。

[04:33:59](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=16439s) And the linear representation hypothesis is, you could think of it roughly as saying that that’s actually the fundamental thing that’s going on, that everything is just different directions have meanings, and adding different direction vectors together can represent concepts. And the Mikolov paper took that idea seriously, and one consequence of it is that you can do this game of playing arithmetic with words. So, you can do king and you can subtract off the word man and add the word woman. And so you’re sort of going and trying to switch the gender. And indeed, if you do that, the result will sort of be close to the word queen. And you can do other things like you can do sushi – Japan + Italy and get pizza, or different things like this, right?

> **译**：线性表示假设大致可以这样理解：它认为这实际上是正在发生的核心本质，即一切东西都只是不同的方向具有不同的含义，将不同的方向向量加在一起就可以表示概念。Mikolov 的论文非常认真地对待了这个想法，其后果之一就是你可以玩这种词语算术的游戏。因此，你可以拿“国王”这个词，减去“男人”这个词，再加上“女人”这个词。所以你基本上是在尝试改变性别。确实，如果你这样做，结果会非常接近“女王”这个词。你还可以做其他事情，比如用“寿司”减去“日本”再加上“意大利”就能得到“披萨”，诸如此类，对吧？

[04:34:44](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=16484s) So this is, in some sense, the core of the linear representation hypothesis. You can describe it just as a purely abstract thing about vector spaces. You can describe it as a statement about the activations of neurons, but it’s really about this property of directions having meaning. And in some ways, it’s even a little subtler than… It’s really, I think, mostly about this property of being able to add things together, that you can independently modify, say gender and royalty, or cuisine type, or country, and the concept of food by adding them.

> **译**：所以从某种意义上说，这就是线性表示假设的核心。你可以把它描述为关于向量空间的纯粹抽象事物，也可以把它描述为关于神经元激活的陈述，但它实际上关乎方向具有含义这一属性。在某些方面，它甚至比这还要微妙一些……我认为它主要关乎能够将事物相加的属性，即你可以通过相加来独立修改性别、皇室身份、菜系类型或国家，以及食物的概念。

**Lex Fridman** [04:35:18](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=16518s)：Do you think the linear hypothesis holds-

> **译**：Lex Fridman：你认为线性假设是否……

**Chris Olah** [04:35:20](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=16520s)：Yes.

> **译**：Chris Olah：是的。

**Lex Fridman** [04:35:20](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=16520s)：… that carries scales?

> **译**：Lex Fridman：……随着规模扩大依然成立吗？

**Chris Olah** [04:35:24](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=16524s)：So far, I think everything I have seen is consistent with this hypothesis, and it doesn’t have to be that way, right? You can write down neural networks where you write weights such that they don’t have linear representations, where the right way to understand them is not in terms of linear representations. But I think every natural neural network I’ve seen has this property. There’s been one paper recently that there’s been some sort of pushing around the edge. So, I think there’s been some work recently studying multidimensional features where rather than a single direction, it’s more like a manifold of directions. This, to me, still seems like a linear representation.

> **译**：Chris Olah：到目前事情为止，我认为我所看到的每一项都与这个假设一致，而且事情本来不必如此，对吧？你可以编写这样的神经网络，其权重的设置使得它们不具备线性表示，其中理解它们的正确方法并不是从线性表示的角度出发。但我认为我见过的每一个自然神经网络都具备这个特质。最近有一篇论文在边缘地带做了一些推动。所以，我认为最近有一些工作在研究多维特征，即它不是单一方向，而更像是方向的流形。在我看来，这仍然像是线性表示。

[04:36:01](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=16561s) And then there’s been some other papers suggesting that maybe in very small models you get non-linear representations. I think that the jury’s still out on that. But I think everything that we’ve seen so far has been consistent with the linear representation hypothesis, and that’s wild. It doesn’t have to be that way. And yet I think that there’s a lot of evidence that certainly at least this is very, very widespread, and so far the evidence is consistent with that. And I think one thing you might say is you might say, “Well, Christopher, that’s a lot to go and to ride on. If we don’t know for sure this is true, and you’re investing it in neural networks as though it is true, isn’t that dangerous?”

> **译**：然后还有其他一些论文表明，也许在非常小的模型中你会得到非线性表示。我认为这一点目前还没有定论。但我认为我们目前所看到的一切都与线性表示假设保持一致，这太疯狂了。事情本不必如此。然而我认为有大量证据表明，至少在这一点上它是非常非常普遍的，并且到目前为止证据都与此一致。我想你可能会说：“好吧，Christopher，这需要押上太多的赌注。如果我们不能确定这是真的，而你却像它是真的那样将它投入到神经网络中，这难道不危险吗？”

[04:36:43](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=16603s) But I think, actually, there’s a virtue in taking hypotheses seriously and pushing them as far as they can go. So, it might be that someday we discover something that isn’t consistent with a linear representation hypothesis, but science is full of hypotheses and theories that were wrong, and we learned a lot by working under them as an assumption and then going and pushing them as far as we can. I guess this is the heart of what Kuhn would call normal science. I don’t know. If you want, we can talk a lot about-

> **译**：但我认为，实际上，认真对待假设并将其推向极致是有价值的。因此，也许有一天我们会发现某些与线性表示假设不一致的事物，但科学充满了错误假设和理论，我们通过将其作为假设来工作并将其推向极致，学到了很多东西。我想这就是库恩所谓常规科学的核心。我不知道。如果你愿意，我们可以大量谈论……

**Lex Fridman** [04:37:14](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=16634s)：Kuhn.

> **译**：Lex Fridman：库恩。

**Chris Olah** [04:37:14](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=16634s)：… philosophy of science and-

> **译**：Chris Olah：……科学哲学以及……

**Lex Fridman** [04:37:16](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=16636s)：That leads to the paradigm shift. So yeah, I love it, taking the hypothesis seriously, and take it to a natural conclusion.

> **译**：Lex Fridman：这引出了范式转移。所以是的，我喜欢这样，认真对待假设，并将其推导到自然的结论。

**Chris Olah** [04:37:22](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=16642s)：Yeah.

> **译**：Chris Olah：是的。

**Lex Fridman** [04:37:23](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=16643s)：Same with the scaling hypothesis. Same-

> **译**：Lex Fridman：扩展假设也是如此。同样……

**Chris Olah** [04:37:25](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=16645s)：Exactly. Exactly. And-

> **译**：Chris Olah：完全正确。完全正确。而且……

**Lex Fridman** [04:37:26](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=16646s)：I love it.

> **译**：Lex Fridman：我太喜欢了。

**Chris Olah** [04:37:27](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=16647s)：One of my colleagues, Tom Henighan, who is a former physicist, made this really nice analogy to me of caloric theory where once upon a time, we thought that heat was actually this thing called caloric. And the reason hot objects would warm up cool objects is the caloric is flowing through them. And because we’re so used to thinking about heat in terms of the modern theory, that seems kind of silly. But it’s actually very hard to construct an experiment that disproves the caloric hypothesis. And you can actually do a lot of really useful work believing in caloric. For example, it turns out that the original combustion engines were developed by people who believed in the caloric theory. So, I think there’s a virtue in taking hypotheses seriously even when they might be wrong.

> **译**：Chris Olah：我的同事 Tom Henighan 曾是一名物理学家，他向我提出了一个非常美妙的热质说（caloric theory）类比：曾几何时，我们认为热实际上是一种叫做热质的东西。热物体之所以会使冷物体变暖，是因为热质正在流经它们。因为我们习惯了用现代理论来思考热，这听起来有点傻。但实际上，要设计出一个证伪热质假设的实验是非常困难的。而且你实际上可以通过相信热质来做很多非常有用工作。例如，事实证明，最初的内燃机就是由相信热质理论的人开发的。因此，我认为即使假设可能是错的，认真对待它们也是有价值的。

**Lex Fridman** [04:38:17](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=16697s)：Yeah, there’s a deep philosophical truth to that. That’s kind of how I feel about space travel, like colonizing Mars. There’s a lot of people that criticize that. I think if you just assume we have to colonize Mars in order to have a backup for human civilization, even if that’s not true, that’s going to produce some interesting engineering and even scientific breakthroughs, I think.

> **译**：Lex Fridman：是的，其中蕴含着深刻的哲学真理。我对太空旅行（比如殖民火星）也是这种感觉。很多人对此批评。我认为如果你只是假设我们必须殖民火星以作为人类文明的备份，即使这不是真的，我认为这也会产生一些有趣的工程甚至科学突破。

**Chris Olah** [04:38:39](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=16719s)：Yeah. Actually, this is another thing that I think is really interesting. So, there’s a way in which I think it can be really useful for society to have people almost irrationally dedicated to investigating particular hypotheses because, well, it takes a lot to maintain scientific morale and really push on something when most scientific hypotheses end up being wrong. A lot of science doesn’t work out, and yet it’s very useful to… There’s a joke about Geoff Hinton, which is that Geoff Hinton has discovered how the brain works every year for the last 50 years. But I say that with really deep respect because, in fact, actually, that led to him doing some really great work.

> **译**：Chris Olah：是的。实际上，这也是我认为非常有趣的一点。因此，在某种程度上，我认为社会中有一群人几乎近乎不理智地致力于研究特定的假设，这对社会非常有用，因为……当大多数科学假设最终证明是错误的时候，维持科学士气并真正推动某些事情需要付出巨大努力。许多科学研究并没有成功，然而将其用于……有一个关于 Geoff Hinton 的笑话，那就是在过去的 50 年里，Geoff Hinton 每年都发现了大脑的工作原理。但我说这话时怀着深深的敬意，因为事实上，这确实促使他做出了一些非常伟大的工作。

**Lex Fridman** [04:39:29](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=16769s)：Yeah, he won the Nobel Prize now. Who’s laughing now?

> **译**：Lex Fridman：是的，他现在获得了诺贝尔奖。到底谁在笑最后？

**Chris Olah** [04:39:32](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=16772s)：Exactly. Exactly. Exactly. I think one wants to be able to pop up and recognize the appropriate level of confidence. But I think there’s also a lot of value in just being like, “I’m going to essentially assume, I’m going to condition on this problem being possible or this being broadly the right approach. And I’m just going to go and assume that for a while and go and work within that, and push really hard on it.” And if society has lots of people doing that for different things, that’s actually really useful in terms of going and-

> **译**：Chris Olah：完全正确。完全正确。完全正确。人们希望能够抽身出来并认识到适当的置信水平。但我认为，仅仅表现得像“我基本上要假设，我要以这个问题是可能的或这大致是正确的方法为前提。然后我将继续假设一段时间并在其中工作，并全力推进它”也具有巨大的价值。如果社会上有很多人针对不同的事情这样做，从……的角度来看，这实际上非常有用。

[04:40:00](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=16800s) … things that’s actually really useful in terms of going and either really ruling things out. We can be like, “Well, that didn’t work and we know that somebody tried hard.” Or going and getting to something that does teach us something about the world.

> **译**：Lex Fridman：……事情实际上在以下方面非常有用：要么真正排除某些东西。我们可以说：“好吧，那行不通，我们知道有人努力尝试过。”要么找到一些确实能教给我们关于世界的新知识的东西。

## Superposition

**Lex Fridman** [04:40:17](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=16817s)：So another interesting hypothesis is the super superposition hypothesis. Can you describe what superposition is?

> **译**：Lex Fridman：所以另一个有趣的假设是超叠加假设（superposition hypothesis）。你能描述一下什么是叠加吗？

**Chris Olah** [04:40:22](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=16822s)：Yeah. So earlier we were talking about word defect, right? And we were talking about how maybe you have one direction that corresponds to gender and maybe another that corresponds to royalty and another one that corresponds to Italy and another one that corresponds to food and all of these things. Well, oftentimes maybe these word embeddings, they might be 500 dimensions, a thousand dimensions. And so if you believe that all of those directions were orthogonal, then you could only have 500 concepts. And I love pizza. But if I was going to go and give the 500 most important concepts in the English language, probably Italy wouldn’t be… it’s not obvious, at least that Italy would be one of them, right? Because you have to have things like plural and singular and verb and noun and adjective. And there’s a lot of things we have to get to before we get to Italy and Japan, and there’s a lot of countries in the world.

> **译**：Chris Olah：好的。所以我们之前讨论过词汇嵌入（word embedding），对吧？我们讨论过你可能有一个对应性别的方向，也许另一个对应皇室，另一个对应意大利，另一个对应食物，等等。好吧，通常这些词嵌入可能是 500 维、1000 维。因此，如果你认为所有这些方向都是正交的，那么你最多只能有 500 个概念。我非常喜欢披萨。但如果要我去列出英语中最最重要的 500 个概念，意大利可能不会……至少不明显意大利会是其中之一，对吧？因为你必须有诸如复数、单数、动词、名词和形容词之类的内容。在我们涉及意大利和日本之前，有很多事情必须先搞定，而且世界上有很多国家。

[04:41:18](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=16878s) And so how might it be that models could simultaneously have the linear representation hypothesis be true and also represent more things than they have directions? So what does that mean? Well, okay, so if linear representation hypothesis is true, something interesting has to be going on. Now, I’ll tell you one more interesting thing before we go, and we do that, which is earlier we were talking about all these polysemantic neurons, these neurons that when we were looking at inception V1, these nice neurons that the car detector and the curve detector and so on that respond to lots of very coherent things. But it’s lots of neurons that respond to a bunch of unrelated things. And that’s also an interesting phenomenon. And it turns out as well that even these neurons that are really, really clean, if you look at the weak activations, so if you look at the activations where it’s activating 5% of the maximum activation, it’s really not the core thing that it’s expecting.

> **译**：那么，模型怎么可能既让线性表征假说成立，同时又能够表征比自身维度更多的东西呢？这到底意味着什么？好吧，如果线性表征假说成立，那一定有什么有趣的事情正在发生。在继续之前，我再告诉你一件有趣的事，就是我们刚才谈到的所有这些多义神经元——当我们观察 Inception V1 时发现的那些优秀的神经元，比如汽车检测器、曲线检测器等等，它们会对许多高度相关的连贯事物做出响应。但也有很多神经元会对一堆毫无关系的事物做出响应，这也是一个有趣的现象。而且事实证明，即使是那些非常非常干净的神经元，如果你去观察它们的弱激活状态，也就是当它们的激活度只有最大激活的 5% 时，这其实并不是它们所期望的核心事物。

[04:42:14](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=16934s) So if you look at a curve detector for instance, and you look at the places where it’s 5% active, you could interpret it just as noise or it could be that it’s doing something else there. Okay? So how could that be? Well, there’s this amazing thing in mathematics called compressed sensing, and it’s actually this very surprising fact where if you have a high dimensional space and you project it into a low dimensional space, ordinarily you can’t go and sort of un-projected and get back your high dimensional vector, you threw information away. This is like you can’t invert a rectangular matrix. You can only invert square matrices. But it turns out that that’s actually not quite true. If I tell you that the high-dimensional vector was sparse, so it’s mostly zeros, then it turns out that you can often go and find back the high-dimensional vector with very high probability.

> **译**：因此，如果你以曲线检测器为例，观察它只有 5% 激活度的地方，你可能会将其解释为纯粹的噪声，或者它在那里正在做其他事情。好吧，那怎么会这样呢？数学中有一个神奇的概念叫作压缩感知（compressed sensing），这是一个非常令人惊讶的事实：如果你有一个高维空间，并把它投影到一个低维空间中，通常情况下你是无法通过反投影来找回原来的高维向量的，因为你扔掉了信息。这就好比你无法对一个长方矩阵求逆，你只能对方阵求逆。但事实证明，这并不完全正确。如果我告诉你这个高维向量是稀疏的（即大部分元素都是零），那么你会发现，你通常可以以极高的概率把那个高维向量重新找回来。

[04:43:12](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=16992s) So that’s a surprising fact, right? It says that you can have this high-dimensional vector space, and as long as things are sparse, you can project it down, you can have a lower-dimensional projection of it, and that works. So the superstition hypothesis is saying that that’s what’s going on in neural networks, for instance, that’s what’s going on in word embeddings. The word embeddings are able to simultaneously have directions be the meaningful thing, and by exploiting the fact that they’re operating on a fairly high-dimensional space, they’re actually… and the fact that these concepts are sparse, you usually aren’t talking about Japan and Italy at the same time. Most of those concepts, in most instances, Japan and Italy are both zero. They’re not present at all. And if that’s true, then you can go and have it be the case that you can have many more of these sort of directions that are meaningful, these features than you have dimensions.

> **译**：这是一个令人惊讶的事实，对吧？它表明你可以拥有这样一个高维向量空间，只要事物是稀疏的，你就可以把它投影下来，得到一个低维投影，并且这是行得通的。因此，“叠加假说”（superposition hypothesis）正是指神经网络中正在发生的事情，例如词嵌入（word embeddings）中发生的事情。词嵌入能够同时让方向具有意义，并且通过利用它们在一个相当高的维度空间中运行的事实，以及这些概念是稀疏的事实——你通常不会同时谈论日本和意大利，在大多数情况下，日本和意大利这两个概念的大多数实例都为零，它们根本不存在。如果这是真的，那么你就可以拥有比维度多得多的有意义的方向（即特征）。

[04:44:04](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=17044s) And similarly, when we’re talking about neurons, you can have many more concepts than you have neurons. So that’s at a high level, the superstition hypothesis. Now it has this even wilder implication, which is to go and say that neural networks, it may not just be the case that the representations are like this, but the computation may also be like this. The connections between all of them. And so in some sense, neural networks may be shadows of much larger sparser neural networks. And what we see are these projections. And the strongest version of superstition hypothesis would be to take that really seriously and sort of say there actually is in some sense this upstairs model where the neurons are really sparse and all interpleural, and the weights between them are these really sparse circuits. And that’s what we’re studying. And the thing that we’re observing is the shadow of evidence. We need to find the original object.

> **译**：同样，当我们谈论神经元时，你所拥有的概念可以远多于神经元数量。这就是高层面的叠加假说。现在它还有一个更疯狂的含义，那就是神经网络不仅表征可能是这样的，连计算也可能是这样的——它们之间的所有连接也是如此。因此，在某种意义上，神经网络可能是大得多的、更稀疏的神经网络的影子，而我们所看到的正是这些投影。最强版本的叠加假说会极其认真地对待这一点，并认为：在某种意义上，确实存在着这样一个“楼上模型”（upstairs model），其中的神经元非常稀疏且全部相互交织，它们之间的权重是极其稀疏的电路。这正是我们正在研究的东西，而我们所观察到的只是证据的影子，我们需要找到原初的物体。

**Lex Fridman** [04:45:03](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=17103s)：And the process of learning is trying to construct a compression of the upstairs model that doesn’t lose too much information in the projection.

> **译**：Lex Fridman：而学习的过程，就是试图构建一个“楼上模型”的压缩版本，同时在投影过程中不会丢失太多信息。

**Chris Olah** [04:45:11](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=17111s)：Yeah, it’s finding how to fit it efficiently or something like this. The gradient descent is doing this and in fact, so this sort of says that gradient descent, it could just represent a dense neural network, but it sort of says that gradient descent is implicitly searching over the space of extremely sparse models that could be projected into this low-dimensional space. And this large body of work of people going and trying to study sparse neural networks where you go and you have… you could design neural networks where the edges are sparse and the activations are sparse.

> **译**：Chris Olah：是的，这就像是寻找如何高效地拟合它之类的事情。梯度下降正在做这件事，事实上，这某种程度上说明了——梯度下降虽然表面上只代表了一个稠密的神经网络，但它实际上是在隐式地搜索那些能够投影到这个低维空间中的极度稀疏模型的空间。过去有大量的工作都在尝试研究稀疏神经网络，在那里你可以……你可以设计出边是稀疏的、激活也是稀疏的神经网络。

[04:45:38](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=17138s) And my sense is that work has generally, it feels very principled, it makes so much sense, and yet that work hasn’t really panned out that well, is my impression broadly. And I think that a potential answer for that is that actually the neural network is already sparse in some sense. You were trying to go and do this. Gradient descent was actually behind the scenes going and searching more efficiently than you could through the space of sparse models and going and learning whatever sparse model was most efficient. And then figuring out how to fold it down nicely to go and run conveniently on your GPU, which does as nice dense matrix multiplies. And that you just can’t beat that.

> **译**：我的感觉是，这些研究通常给人的感觉非常符合原则、极具道理，然而根据我的总体印象，这些工作并没有真正取得很好的成效。我认为潜在的答案是，实际上神经网络在某种意义上已经是稀疏的了。你当时正试图去做这件事，而梯度下降实际上在幕后比你更高效地在稀疏模型的空间中进行搜索，并学习了最高效的稀疏模型，然后找出如何很好地将其折叠下来，以便在你的 GPU 上便捷地运行——因为 GPU 最擅长处理漂亮的稠密矩阵乘法。这一点你是无法超越的。

**Lex Fridman** [04:46:16](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=17176s)：How many concepts do you think can be shoved into a neural network?

> **译**：Lex Fridman：你认为一个神经网络里可以塞进多少个概念？

**Chris Olah** [04:46:20](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=17180s)：Depends on how sparse they are. So there’s probably an upper bound from the number of parameters because you still have to have print weights that go and connect them together. So that’s one upper bound. There are in fact all these lovely results from compressed sensing and the Johnson-Lindenstrauss lemma and things like this that they basically tell you that if you have a vector space and you want to have almost orthogonal vectors, which is sort of probably the thing that you want here. So you’re going to say, “Well, I’m going to give up on having my concepts, my features be strictly orthogonal, but I’d like them to not interfere that much. I’m going to have to ask them to be almost orthogonal.”

> **译**：Chris Olah：这取决于它们有多稀疏。因此，参数数量可能存在一个上限，因为你仍然需要将它们连接在一起的权重。所以这是一个上限。事实上，压缩感知、Johnson-Lindenstrauss 引理（Johnson-Lindenstrauss lemma）以及诸如此类的所有精彩成果基本上都告诉你：如果你有一个向量空间，并且你希望拥有几乎正交的向量——这大概正是你在这里想要的——也就是说你会说：“好吧，我放弃让我的概念和特征严格正交，但我希望它们不会互相干扰太大，我得要求它们几乎正交。”

[04:46:56](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=17216s) Then this would say that it’s actually for, once you set a threshold for what you’re willing to accept in terms of how much cosine similarity there is, that’s actually exponential in the number of neurons that you have. So at some point, that’s not going to even be the limiting factor, but there’s some beautiful results there. And in fact, it’s probably even better than that in some sense because that’s sort of for saying that any random set of features could be active. But in fact the features have sort of a correlational structure where some features are more likely to co-occur and other ones are less likely to co-occur. And so neural networks, my guest would be, could do very well in terms of going and packing things to the point that’s probably not the limiting factor.

> **译**：那么这就意味着，一旦你为愿意接受的余弦相似度设定了一个阈值，这个数量实际上是关于你拥有的神经元数量呈指数级增长的。所以在某种程度上，这甚至不会成为限制因素，这里有一些非常美妙的结果。事实上，从某种意义上说，它可能比这还要好，因为这相当于假设任何随机的一组特征都可以被激活。但实际上，特征具有某种相关性结构，某些特征更有可能共同出现，而另一些则不太可能。所以神经网络，我的猜测是，在打包事物方面可以做得非常好，以至于这可能根本不是限制因素。

**Lex Fridman** [04:47:37](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=17257s)：How does the problem of polysemanticity enter the picture here?

> **译**：Lex Fridman：多义性（polysemanticity）问题是如何切入这个画面的？

**Chris Olah** [04:47:41](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=17261s)：Polysemanticity is this phenomenon we observe where you look at many neurons and the neuron doesn’t just sort of represent one concept, it’s not a clean feature. It responds to a bunch of unrelated things. And superstition you can think of as being a hypothesis that explains the observation of polysemanticity. So polysemanticity is this observed phenomenon and superstition is a hypothesis that would explain it along with some other things.

> **译**：Chris Olah：多义性是我们观察到的这样一种现象：当你观察许多神经元时，神经元并不只代表一个概念，它不是一个干净的特征，而是会对一堆毫无关系的事物做出响应。而叠加假说可以被认为是一种解释多义性观察结果的假说。因此，多义性是被观察到的现象，而叠加假说是用来解释它以及其他一些事情的假说。

**Lex Fridman** [04:48:05](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=17285s)：So that makes Mechinterp more difficult.

> **译**：Lex Fridman：这让机械可解释性（Mechinterp）变得更加困难了。

**Chris Olah** [04:48:08](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=17288s)：Right. So if you’re trying to understand things in terms of individual neurons and you have polysemantic neurons, you’re in an awful lot of trouble. The easiest answer is like, “Okay, well you’re looking at the neurons, you’re trying to understand them. This one responds for a lot of things. It doesn’t have a nice meaning. Okay, that’s bad.” Another thing you could ask is ultimately we want to understand the weights. And if you have two polysemantic neurons and each one responds to three things and then the other neuron responds to three things and you have a wait between them, what does that mean? Does it mean that all three, there’s these nine interactions going on?

> **译**：Chris Olah：没错。所以如果你试图用单个神经元的角度去理解事物，而你又遇到了多义性神经元，那你就大麻烦了。最简单的直觉反应就是：“好吧，你在观察这些神经元，试图理解它们。这个神经元对很多不同的东西都有响应。它没有什么清晰明确的含义。好吧，这很糟糕。”另一个你可以问的问题是，终究我们的目标是要理解权重。如果你有两个多义性神经元，每个神经元对三件事有响应，而另一个神经元也对三件事有响应，并且它们之间存在一个权重，那这意味着什么？这是否意味着所有这三件事之间，正发生着这九种不同的交互作用？

[04:48:40](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=17320s) It’s a very weird thing, but there’s also a deeper reason, which is related to the fact that neural networks operate on really high dimensional spaces. So I said that our goal was to understand neural networks and understand the mechanisms. And one thing you might say is, “Well, it’s just a mathematical function. Why not just look at it, right?” One of the earliest projects I did studied these neural networks that mapped two-dimensional spaces to two-dimensional spaces, and you can sort of interpret them in this beautiful way is like bending manifolds. Why can’t we do that? Well, as you have a higher dimensional space, the volume of that space in some sense is exponential in the number of inputs you have. And so you can’t just go and visualize it.

> **译**：这是一种非常诡异的现象，但它背后还有一个更深层的原因，这与神经网络运行在真正的高维空间这一事实有关。所以我说过，我们的目标是理解神经网络以及理解其背后的机制。你可能会说：“嗯，它不过是一个数学函数。为什么不直接看一眼呢，对吧？”我早期做过的项目之一，就是研究那些将二维空间映射到二维空间的神经网络，你可以用这种美妙的方式去解释它们，就像是流形在弯曲一样。为什么我们不能对大模型这样做呢？嗯，随着空间维度的增加，该空间的体积在某种意义上随输入数量呈指数级增长。因此，你无法简单地去可视化它。

[04:49:19](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=17359s) So we somehow need to break that apart. We need to somehow break that exponential space into a bunch of things, some non-exponential number of things that we can reason about independently. And the independence is crucial because it’s the independence that allows you to not have to think about all the exponential combinations of things. And things being monosomatic, things only having one meaning, things having a meaning, that is the key thing that allows you to think about them independently. And so I think if you want the deepest reason why we want to have interpretable monosomatic features, I think that’s really the deep reason.

> **译**：所以我们需要某种方式将其拆解。我们需要以某种方式把这个指数级的空间打破，将其拆分为一系列东西，数量呈非指数级的、我们可以独立进行推理的事物。而这种“独立性”至关重要，正是独立性让你不必去考虑所有呈指数级组合的事物。事物表现出单义性（monosomatic），即只具有单一含义、具有明确的含义，这就是让你能够独立思考它们的关键所在。因此我认为，如果你想探究我们为何希望拥有可解释的单义性特征的最深层原因，我想这确实就是最核心的原因。

**Lex Fridman** [04:49:58](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=17398s)：And so the goal here as your recent work has been aiming at is how do we extract the monosomatic features from a neural net that has polysemantic features and all this mess.

> **译**：Lex Fridman：所以这里的目标——正如你们最近的工作所瞄准的那样——就是我们该如何从一个既有充满杂音的多义性特征、又有一团乱麻的神经网络中，提取出这些单义性特征。

**Chris Olah** [04:50:10](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=17410s)：Yes, we observe these polysemantic neurons, we hypothesize that’s what’s going on is superposition. And if superposition is what’s going on, there’s actually a sort of well-established technique that is sort of the principled thing to do, which is dictionary learning. And it turns out if you do dictionary learning in particular, if you do sort of a nice efficient way that in some sense sort of nicely regularizes that as well called a sparse auto encoder. If you train a sparse auto encoder, these beautiful interpretable features start to just fall out where there weren’t any beforehand. So that’s not a thing that you would necessarily predict, but it turns out that works very, very well. To me, that seems like some non-trivial validation of linear representations and superposition.

> **译**：Chris Olah：是的，我们观察到了这些多义性神经元，我们假设这背后发生的事情就是“叠加”（superposition）。如果正在发生的事情确实是叠加，那么实际上有一种相当成熟的技术，它是按原则行事的标准做法，那就是“字典学习”（dictionary learning）。事实证明，如果你进行字典学习，特别是如果你用一种高效的方式——它在某种意义上还能很好地进行正则化，被称为“稀疏自编码器”（sparse autoencoder）。如果你训练一个稀疏自编码器，这些精美绝伦、可解释的特征就会开始自动涌现出来，而在此之前它们是不存在的。所以这并不是你必然能预测到的事情，但事实证明它的效果非常、非常之好。对我而言，这似乎是对线性表示和叠加的一种非同寻常的验证。

**Lex Fridman** [04:50:51](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=17451s)：So with dictionary learning, you’re not looking for particular kind of categories. You don’t know what they are, they just emerge.

> **译**：Lex Fridman：所以通过字典学习，你并不是在寻找某种特定类型的类别。你并不知道它们是什么，它们只是自然浮现出来的。

**Chris Olah** [04:50:57](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=17457s)：Exactly. And this gets back to our earlier point when we’re not making assumptions. Gradient descent is smarter than us, so we’re not making assumptions about what’s there. I mean, one certainly could do that, right? One could assume that there’s a PHP feature and go and search for it, but we’re not doing that. We’re saying we don’t know what’s going to be there. Instead, we’re just going to go and let the sparse auto encoder discover the things that are there.

> **译**：Chris Olah：完全正确。这就回到了我们刚才的观点，也就是我们不作任何假设。梯度下降比我们更聪明，所以我们不会对那里有什么预设假设。我的意思是，人们当然可以那样做，对吧？人们可以假设存在一个 PHP 特征，然后去寻找它，但我们没有这样做。我们说的是，我们不知道那里会有什么。相反，我们只是让稀疏自编码器去发现那些原本就存在的东西。

## Monosemanticity

**Lex Fridman** [04:51:16](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=17476s)：So can you talk toward monosematicity paper from October last year? I heard a lot of nice breakthrough results.

> **译**：Lex Fridman：那你能不能谈谈去年 10 月发表的关于单义性（monosematicity）的那篇论文？我听说有很多非常棒的突破性成果。

**Chris Olah** [04:51:24](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=17484s)：That’s very kind of you to describe it that way. Yeah, I mean, this was our first real success using sparse autoencoders. So we took a one-layer model, and it turns out if you go and you do dictionary learning on it, you find all these really nice interpretable features. So the Arabic feature, the Hebrew feature, the Base64 features were some examples that we studied in a lot of depth and really showed that they were what we thought they were. Turns out if you train a model twice as well and train two different models and do dictionary learning, you find analogous features in both of them. So that’s fun. You find all kinds of different features. So that was really just showing that this works. And I should mention that there was this Cunningham and all that had very similar results around the same time.

> **译**：Chris Olah：你这样评价真是太客气了。是的，我的意思是，这是我们使用稀疏自编码器的第一个真正的成功案例。所以我们采用了一个单层模型，事实证明，如果你去对它进行字典学习，你会发现所有这些非常精妙、可解释的特征。例如，阿拉伯语特征、希伯来语特征、Base64 特征，是我们进行深度研究的一些例子，并且真正证明了它们确实就是我们所想的那样。事实证明，如果你把一个模型的训练效果提升一倍、训练两个不同的模型并进行字典学习，你会在这两个模型中都发现类似的特征。所以这很有趣。你会发现各种各样的不同特征。所以这实际上只是展示了这种方法行之有效。我还应该提到，Cunningham 等人在同一时期也取得了非常相似的结果。

**Lex Fridman** [04:52:08](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=17528s)：There’s something fun about doing these kinds of small scale experiments and finding that it’s actually working.

> **译**：Lex Fridman：进行这种小规模实验并发现它确实奏效，这本身就有一种奇妙的乐趣。

**Chris Olah** [04:52:14](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=17534s)：Yeah, well, and that there’s so much structure here. So maybe stepping back, for a while I thought that maybe all this mechanistic interpolate work, the end result was going to be that I would have an explanation for why it was sort of very hard and not going to be tractable. We’d be like, “Well, there’s this problem with supersession and it turns out supersession is really hard and we’re kind of screwed, but that’s not what happened. In fact, a very natural simple technique just works. And so then that’s actually a very good situation. I think this is a sort of hard research problem and it’s got a lot of research risk and it might still very well fail, but I think that some very significant amount of research risk was put behind us when that started to work.

> **译**：Chris Olah：是的，而且这里面存在着如此多的结构。所以也许退一步讲，有一段时间我认为，也许所有这些机械可解释性的工作，其最终结果会是让我得出一个解释：为什么这项工作非常困难、根本行不通。我们会觉得：“嗯，这里存在叠加的问题，事实证明叠加真的很难，我们算是完蛋了”，但实际情况并非如此。事实上，一个非常自然、简单的技术就这样奏效了。所以这是一个非常理想的局面。我认为这是一个相当艰巨的研究课题，它具有很高的研究风险，而且随时可能失败，但我认为，当这项技术开始奏效时，我们已经把很大一部分显著的研究风险抛在了身后。

**Lex Fridman** [04:52:57](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=17577s)：Can you describe what kind of features can be extracted in this way?

> **译**：Lex Fridman：你能描述一下通过这种方式可以提取出什么样的特征吗？

**Chris Olah** [04:53:02](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=17582s)：Well, so it depends on the model that you’re studying. So the larger the model, the more sophisticated they’re going to be. And we’ll probably talk about follow up work in a minute. But in these one layer models, so some very common things I think were languages, both programming languages and natural languages. There were a lot of features that were specific words in specific contexts, so the. And I think really the way to think about this is that the is likely about to be followed by a noun. So you could think of this as the feature, but you could also think of this as protecting a specific noun feature. And there would be these features that would fire for the in the context of say, a legal document or a mathematical document or something like this. And so maybe in the context of math, you’re like the, and then predict vector or matrix, all these mathematical words, whereas in other contexts you would predict other things, that was common.

> **译**：Chris Olah：嗯，这取决于你正在研究的模型。模型越大，特征就会越复杂。我们可能一会儿会谈到后续的工作。但在这些单层模型中，一些非常常见的特征我认为是语言，包括编程语言和自然语言。有很多特征是特定上下文中的特定词汇，比如“the”。我认为真正理解这一点的思路是，“the”后面很可能会跟着一个名词。所以你可以把它看作“the”特征，但你也可以把它看作在保护一个特定的名词特征。并且会出现这样一些特征：在诸如法律文件或数学文件等特定上下文中，当出现“the”时它们就会被激活。所以在数学的语境下，你可能会看到“the”后面预测出向量（vector）或矩阵（matrix）等所有这些数学词汇，而在其他语境下则会预测其他内容，这种现象很常见。

**Lex Fridman** [04:53:54](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=17634s)：And basically we need clever humans to assign labels to what we’re seeing.

> **译**：Lex Fridman：基本上我们需要聪明的人类来为我们所看到的内容贴上标签。

**Chris Olah** [04:54:00](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=17640s)：Yes. So the only thing this is doing is that sort of unfolding things for you. So if everything was sort of folded over top of it, serialization folded everything on top of itself and you can’t really see it, this is unfolding it. But now you still have a very complex thing to try to understand. So then you have to do a bunch of work understanding what these are, and some are really subtle. There’s some really cool things even in this one layer model about Unicode, where of course some languages are in Unicode, and the tokenizer won’t necessarily have a dedicated token for every Unicode character. So instead, what you’ll have is you’ll have these patterns of alternating token or alternating tokens that each represent half of a Unicode character.

> **译**：Chris Olah：是的。所以这东西唯一的作用就是为你把事物“展开”。如果说原本一切都被折叠在一起，序列化把所有东西都折叠覆盖在自身之上，让你无法真正看清，那么这个技术就是在将其展开。但现在你仍然面对着一个非常复杂的、需要去理解的事物。因此，你必须做大量的工作来理解这些特征是什么，其中有些真的非常微妙。甚至在这个单层模型中，关于 Unicode 也有一些非常酷的现象，某些语言当然是用 Unicode 编码的，而分词器（tokenizer）不一定会为每个 Unicode 字符分配一个专用的 token。因此，你所看到的往往是交替出现的 token 模式，或者交替的 token 分别代表了半个 Unicode 字符。

[04:54:40](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=17680s) And you have a different feature that goes and activates on the opposing ones to be like, “Okay, I just finished a character, go and predict next prefix. Then okay, I’m on the prefix, predict a reasonable suffix.” And you have to alternate back and forth. So these swap layer models are really interesting. And I mean there’s another thing that you might think, “Okay, there would just be one Base64 feature, but it turns out there’s actually a bunch of Base64 features because you can have English text encoded as Base64, and that has a very different distribution of Base64 tokens than regular. And there’s some things about tokenization as well that it can exploit. And I don’t know, there’s all kinds of fun stuff.

> **译**：而且你还有一个不同的特征，它会在相反的特征上被激活，比如：“好吧，我刚处理完一个字符，去预测下一个前缀。然后，好吧，我在前缀上，去预测一个合理的后缀。”你必须来回交替。所以这些交换层模型非常有趣。我的意思是，你可能还会想到另一件事：“好吧，可能只有一个 Base64 特征，但结果证明实际上有一堆 Base64 特征，因为你可以将英文文本编码为 Base64，其 Base64 token 的分布与常规文本非常不同。而且分词（tokenization）方面也有一些它可以利用的东西。我不知道，这有各种各样有趣的东西。”

**Lex Fridman** [04:55:21](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=17721s)：How difficult is the task of assigning labels to what’s going on? Can this be automated by AI?

> **译**：莱克斯·弗里德曼：为正在发生的事情分配标签这项任务有多困难？这能由 AI 自动完成吗？

**Chris Olah** [04:55:28](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=17728s)：Well, I think it depends on the feature, and it also depends on how much you trust your AI. So there’s a lot of work doing automated interoperability. I think that’s a really exciting direction, and we do a fair amount of automated interoperability and have Claude go and label our features.

> **译**：克里斯·奥拉：嗯，我认为这取决于特征，也取决于你对 AI 的信任程度。因此，有很多关于自动化互操作性的工作。我认为这是一个非常令人兴奋的方向，我们做了相当多的自动化互操作性工作，并让 Claude 来为我们的特征打标签。

**Lex Fridman** [04:55:42](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=17742s)：Is there some fun moments where it’s totally right or it’s totally wrong?

> **译**：莱克斯·弗里德曼：有没有某些有趣的时刻，它完全正确或者完全错误？

**Chris Olah** [04:55:47](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=17747s)：Yeah, well, I think it’s very common that it says something very general, which is true in some sense, but not really picking up on the specific of what’s going on. So I think that’s a pretty common situation. You don’t know that I have a particularly amusing one.

> **译**：克里斯·奥拉：是的，嗯，我认为非常常见的情况是，它说了一些非常笼统的话，从某种意义上说是对的，但并没有真正捕捉到正在发生的具体细节。所以我觉得这是一种相当普遍的情况。你不知道我有一个特别有趣的事例。

**Lex Fridman** [04:56:06](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=17766s)：That’s interesting. That little gap between it is true, but it doesn’t quite get to the deep nuance of a thing. That’s a general challenge, it’s already an incredible caution that can say a true thing, but it’s missing the depth sometimes. And in this context, it’s like the ARC challenge, the sort of IQ type of tests. It feels like figuring out what a feature represents is a little puzzle you have to solve.

> **译**：莱克斯·弗里德曼：这很有趣。它所说的话是真的，但又没有完全触及事物的深层细微差别，这两者之间的小小差距是一个普遍的挑战。它已经是一个了不起的警示了——它能说出一个真实的事情，但有时却缺乏深度。在这种情况下，它有点像 ARC 挑战赛，也就是那种 IQ 类型的测试。感觉弄清楚一个特征代表什么，就像是一个你必须解开的小谜题。

**Chris Olah** [04:56:35](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=17795s)：Yeah. And I think that sometimes they’re easier and sometimes they’re harder as well. Yeah, I think that’s tricky. There’s another thing which I don’t know, maybe in some ways this is my aesthetic coming in, but I’ll try to give you a rationalization. I’m actually a little suspicious of automated interoperability, and I think that partly just that I want humans to understand neural networks. And if the neural network is understanding it for me, I don’t quite like that, but I do have a bit of… In some ways, I’m sort of like the mathematicians who are like, “If there’s a computer automated proof, it doesn’t count.” They won’t understand it. But I do also think that there is this kind of reflections on trusting trust type issue where there’s this famous talk about when you’re writing a computer program, you have to trust your compiler.

> **译**：克里斯·奥拉：是的。而且我认为有时它们更简单，有时也更难。是的，我觉得这很棘手。还有一件事，我不知道，也许在某种程度上这体现了我的审美，但我会试着给你一个合理的解释。实际上我对外包或自动化互操作性有点怀疑，我认为部分原因是我希望人类能够理解神经网络。如果神经网络代我理解了它，我其实不太喜欢那样。不过我确实有一点……在某些方面，我有点像那些数学家，他们会觉得：“如果有计算机自动证明，那就不算数。”他们不会理解它。但我确实也认为，这里存在一种关于“信任的信任”（trusting trust）的反思性问题，其中有一个著名的演讲提到，当你编写一个计算机程序时，你必须信任你的编译器。

[04:57:20](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=17840s) And if there was malware in your compiler, then it could go and inject malware into the next compiler and you’d be kind of in trouble, right? Well, if you’re using neural networks to go and verify that your neural networks are safe, the hypothesis that you’re trusting for is like, “Okay, well the neural network maybe isn’t safe and you have to worry about is there some way that it could be screwing with you? I think that’s not a big concern now, but I do wonder in the long run, if we have to use really powerful AI systems to go and audit our AI systems, is that actually something we can trust? But maybe I’m just rationalizing because I just want us to have to get to a point where humans understand everything.

> **译**：如果你的编译器里有恶意软件，它就可以把恶意软件注入到下一个编译器中，那你就会陷入麻烦，对吧？那么，如果你使用神经网络来验证你的神经网络是否安全，你所依赖的假设就是：“好吧，神经网络可能并不安全，你必须担心它是否有可能在搞鬼？”我认为现在这不是一个大问题，但我确实想知道，从长远来看，如果我们必须使用非常强大的 AI 系统去审计我们的 AI 系统，这真的是我们可以信任的吗？但也许我只是在自我合理化，因为我只是希望我们能达到人类理解一切的阶段。

## Scaling Monosemanticity

**Lex Fridman** [04:57:58](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=17878s)：Yeah, I mean that’s hilarious, especially as we talk about AI safety and looking for features that would be relevant to AI safety, like deception and so on. So let’s talk about the Scaling Monosematicity paper in May 2024. Okay. So what did it take to scale this, to apply to Claude 3 Sonnet?

> **译**：莱克斯·弗里德曼：是的，这太搞笑（滑稽）了，特别是当我们谈论 AI 安全以及寻找与 AI 安全相关的特征（如欺骗等）时。所以，我们来聊聊 2024 年 5 月发表的《Scaling Monosemanticity》（扩展单义性）这篇论文。好的，那么要扩展这一点、将其应用到 Claude 3 Sonnet 上，需要付出什么？

**Chris Olah** [04:58:18](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=17898s)：Well, a lot of GPUs.

> **译**：克里斯·奥拉：嗯，需要大量的 GPU。

**Lex Fridman** [04:58:19](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=17899s)：A lot more GPUs. Got it.

> **译**：莱克斯·弗里德曼：需要更多的 GPU。明白了。

**Chris Olah** [04:58:21](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=17901s)：But one of my teammates, Tom Henighan was involved in the original scaling laws work, and something that he was sort of interested in from very early on is are there scaling laws for interoperability? And so something he immediately did when this work started to succeed, and we started to have sparse autoencoders work, was he became very interested in what are the scaling laws for making sparse autoencoders larger and how does that relate to making the base model larger? And so it turns out this works really well and you can use it to sort of project, if you train a sparse autoencoder of a given size, how many tokens should you train on and so on. This was actually a very big help to us in scaling up this work, and made it a lot easier for us to go and train really large sparse autoencoders where it’s not training the big models, but it’s starting to get to a point where it’s actually expensive to go and train the really big ones.

> **译**：克里斯·奥拉：但我的团队成员之一汤姆·海尼根（Tom Henighan）参与了最初的扩展定律（scaling laws）工作，他从很早开始就感兴趣的一点是：互操作性是否存在扩展定律？因此，当这项工作开始取得成功、我们开始让稀疏自编码器（sparse autoencoders）发挥作用时，他立即做的一件事就是：对如何将稀疏自编码器做大、扩展定律是什么，以及这与如何将基础模型做大有何关系，产生了浓厚的兴趣。结果证明，这效果非常好，你可以用它来推断——如果你训练一个特定大小的稀疏自编码器，你应该用多少个 token 进行训练，等等。这实际上对我们扩展这项工作起到了巨大的帮助，让我们更容易去训练非常大的稀疏自编码器。虽然它不是在训练大模型，但它开始达到这样一个点：去训练真正庞大的自编码器其实成本也很高。

**Lex Fridman** [04:59:21](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=17961s)：I mean, you have to do all this stuff of splitting it across large CPUs-

> **译**：莱克斯·弗里德曼：我的意思是，你必须做所有这些将它拆分到大型 CPU 上的工作——

**Chris Olah** [04:59:26](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=17966s)：Oh, yeah. No, I mean there’s a huge engineering challenge here too, right? Yeah. So there’s a scientific question of how do you scale things effectively? And then there’s an enormous amount of engineering to go and scale this up. You have to chart it, you have to think very carefully about a lot of things. I’m lucky to work with a bunch of great engineers because I am definitely not a great engineer.

> **译**：克里斯·奥拉：哦，是的。不，我的意思是这里也存在巨大的工程挑战，对吧？是的。所以这里有一个科学问题：你如何有效地扩展事物？然后还有大量的工程工作去把它规模化。你必须对其进行分片（sharding），必须对很多事情进行非常深思熟虑的考量。我很幸运能与一群优秀的工程师共事，因为我绝对不是一个伟大的工程师。

**Lex Fridman** [04:59:43](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=17983s)：And the infrastructure especially. Yeah, for sure. So it turns out TLDR, it worked.

> **译**：莱克斯·弗里德曼：特别是基础设施。是的，确实如此。所以简而言之（TLDR），它成功了。

**Chris Olah** [04:59:49](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=17989s)：It worked. Yeah. And I think this is important because you could have imagined a world where you set after towards monospecificity. Chris, this is great. It works on a one-layer model, but one-layer models are really idiosyncratic. Maybe that’s just something, maybe the linear representation hypothesis and superposition hypothesis is the right way to understand a one-layer model, but it’s not the right way to understand larger models. So I think, I mean, first of all, the Cunningham and all paper sort of cut through that a little bit and sort of suggested that this wasn’t the case.

> **译**：克里斯·奥拉：它成功了。是的。我认为这很重要，因为你可以想象这样一个世界：当你致力于追求单义性时，你可能会想：“克里斯，这很棒。它在一个单层模型上起作用，但单层模型真的非常具有特异性。”也许这只是一种情况，也许线性表示假说和叠加假说（superposition hypothesis）是理解单层模型的正确方式，但它并不是理解更大模型的正确方式。所以，首先，Cunningham 等人的论文在某种程度上打破了这一点，并表明事实并非如此。

[05:00:18](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=18018s) But Scaling Monospecificity sort of I think was significant evidence that even for very large models, and we did it on Claude 3 Sonnet, which at that point was one of our production models. Even these models seemed to be substantially explained, at least by linear features. And doing dictionary learning on them works, and as you learn more features, you go and you explain more and more. So that’s, I think, quite a promising sign. And you find now really fascinating abstract features, and the features are also multimodal. They respond to images and texts for the same concept, which is fun.

> **译**：但《Scaling Monosemanticity》这篇论文我认为提供了重要的证据，即即使对于非常大的模型——我们在当时作为我们生产模型之一的 Claude 3 Sonnet 上做了测试——这些模型似乎也很大程度上可以被解释，至少可以被线性特征所解释。对它们进行字典学习（dictionary learning）是行之有效的，而且随着你学习到更多的特征，你就能解释越来越多的内容。所以，我认为这是一个非常具有前景的迹象。你现在可以发现非常迷人的抽象特征，而且这些特征也是多模态的：它们对同一概念的图像和文本都会产生响应，这很有趣。

**Lex Fridman** [05:00:54](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=18054s)：Yeah. Can you explain that? I mean, backdoor, there’s just a lot of examples that you can-

> **译**：莱克斯·弗里德曼：是的。你能解释一下吗？我的意思是，比如后门（backdoor），有很多例子你可以——

**Chris Olah** [05:01:01](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=18061s)：Yeah. So maybe let’s start with that. One example to start, which is we found some features around security vulnerabilities and backdoorsing code. So turns out those are actually two different features. So there’s a security vulnerability feature, and if you force it active, Claude it will start to go and write security vulnerabilities like buffer overflows into code. And also fires for all kinds of things, some of the top data set examples where things like dash dash, disable SSL or something like this, which are sort of obviously really insecure.

> **译**：克里斯·奥拉：好的，那我们也许可以从这个开始。一个可以作为起点的例子是：我们发现了一些围绕安全漏洞和代码后门的特征。事实证明，这其实是两个不同的特征。其中有一个安全漏洞特征，如果你强行将其激活，Claude 就会开始在代码中编写诸如缓冲区溢出（buffer overflows）之类的安全漏洞。并且它会在各种情况下被触发，其中一些顶层数据集的例子类似于 `--disable SSL` 或类似的东西，这些显然是非常不安全的。

**Lex Fridman** [05:01:34](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=18094s)：So at this point, maybe it’s just because the examples are presented that way, it’s kind of surface a little bit more obvious examples. I guess the idea is that down the line it might be able to detect more nuance like deception or bugs or that kind of stuff.

> **译**：莱克斯·弗里德曼：所以在这一点上，也许只是因为展示的例子是这样的，它表面上浮现出了更多显而易见的例子。我想这里的理念是，未来它可能能够检测到更多的细微差别，比如欺骗、漏洞或诸如此类的事情。

**Chris Olah** [05:01:50](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=18110s)：Yeah. Well, maybe I want to distinguish two things. So one is the complexity of the feature or the concept, right? And the other is the nuance of how subtle the examples we’re looking at, right?. So when we show the top data set examples, those are the most extreme examples that cause that feature to activate. And so it doesn’t mean that it doesn’t fire for more subtle things. So that insecure code feature, the stuff that it fires most strongly for are these really obvious disable the security type things, but it also fires for buffer overflows and more subtle security vulnerabilities in code. These features are all multimodal. You could ask it like, “What images activate this feature?” And it turns out that the security vulnerability feature activates for images of people clicking on Chrome to go past this website, the SSL certificate might be wrong or something like this.

> **译**：Chris Olah：对。嗯，也许我想区分两件事。一个是特征或概念的复杂性，对吧？另一个则是我们所看的示例有多微妙的细微差别，对吧。所以当我们展示顶级数据集示例时，那些是导致该特征激活的最极端示例。因此，这并不意味着它不会对更微妙的事情做出反应。对于那个不安全的特征，它反应最强烈的是那些非常明显的禁用安全类型的代码，但它也会对代码中的缓冲区溢出和更微妙的安全漏洞做出反应。这些特征都是多模态的。你可以问它：“什么样的图片会激活这个特征？”结果发现，安全漏洞特征会被人们点击 Chrome 访问这个网站的图片所激活，而这个网站的 SSL 证书可能有问题，诸如此类。

[05:02:55](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=18175s) Another thing that’s very entertaining is there’s backdoors in code feature, like you activate it, it goes and Claude writes a backdoor that will go and dump your data to port or something. But you can ask, “Okay, what images activate the backdoor feature?” It was devices with hidden cameras in them. So there’s a whole apparently genre of people going and selling devices that look innocuous that have hidden cameras, and they have ads that has this hidden camera in it? And I guess that is the physical version of a backdoor. And so it sort of shows you how abstract these concepts are, and I just thought that was… I’m sort of sad that there’s a whole market of people selling devices like that, but I was kind of delighted that that was the thing that it came up with as the top image examples for the feature.

> **译**：另一个非常有趣的事情是，代码中存在后门特征，比如你激活它，然后 Claude 就会编写一个会将你的数据转储到某个端口的后门。但你可以问：“好吧，什么样的图片会激活后门特征？”答案是带有隐藏摄像头的设备。因此，显然有一大群人在出售看起来无害但带有隐藏摄像头的设备，而且他们的广告里就有这种隐藏摄像头？我想这就是物理版本的后门。所以这某种程度上向你展示了这些概念是多么抽象，我只是觉得那……我有点为市场上有一大群人出售这种设备而感到难过，但我又有点高兴，因为这是它作为该特征的顶级图像示例所想到的东西。

**Lex Fridman** [05:03:36](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=18216s)：Yeah, it’s nice. It’s multimodal. It’s multi almost context. It’s broad, strong definition of a singular concept. It’s nice.

> **译**：Lex Fridman：是的，挺好的。它是多模态的。它几乎是多语境的。它是对单一概念的广泛、强有力的定义。很好。

**Chris Olah** [05:03:44](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=18224s)：Yeah.

> **译**：Chris Olah：对。

**Lex Fridman** [05:03:45](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=18225s)：To me, one of the really interesting features, especially for AI safety, is deception and lying. And the possibility that these kinds of methods could detect lying in a model, especially get smarter and smarter and smarter. Presumably that’s a big threat over super intelligent model that it can deceive the people operating it as to its intentions or any of that kind of stuff. So what have you learned from detecting lying inside models?

> **译**：Lex Fridman：对我来说，一个非常有趣的特征，尤其是对于 AI 安全而言，就是欺骗和说谎。以及这些方法能够检测模型中说谎的可能性，特别是随着模型变得越来越聪明。据推测，对于一个超级智能模型来说，这是一个巨大的威胁，它可能会在自己的意图或诸如此类的任何事情上欺骗操作它的人。那么，从检测模型内部的说谎中，你们学到了什么？

**Chris Olah** [05:04:13](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=18253s)：Yeah, so I think we’re in some ways in early days for that, we find quite a few features related to deception and lying. There’s one feature where it fires for people lying and being deceptive, and you force it active and Claude starts lying to you. So we have a deception feature. I mean, there’s all kinds of other features about withholding information and not answering questions, features about power seeking and coups and stuff like that. So there’s a lot of features that are kind of related to spooky things, and if you force them active Claude will behave in ways that are… they’re not the kinds of behaviors you want.

> **译**：Chris Olah：是的，所以我认为我们在某种程度上还处于早期阶段，我们发现了相当多与欺骗和说谎相关的特征。有一个特征，它会在人们说谎和表现出欺骗行为时被激活，如果你强行激活它，Claude 就会开始对你撒谎。所以我们有一个欺骗特征。我的意思是，还有各种各样关于扣留信息、不回答问题的特征，关于权力寻求和政变之类的特征。所以有很多特征都与诡异的事情有关，如果你强行激活它们，Claude 的行为方式就会是……它们不是你想要的那些行为。

**Lex Fridman** [05:04:50](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=18290s)：What are possible next exciting directions to you in the space of Mechinterp?

> **译**：Lex Fridman：对你来说，在机械可解释性（MechInterp）领域，有哪些可能令人兴奋的下一个方向？

**Chris Olah** [05:04:56](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=18296s)：Well, there’s a lot of things. So for one thing, I would really like to get to a point where we have shortcuts where we can really understand not just the features, but then use that to understand the computation of models. That relief for me is the ultimate goal of this. And there’s been some work, we put out a few things. There’s a paper from Sam Marks that does some stuff like this, and there’s been, I’d say some work around the edges here. But I think there’s a lot more to do, and I think that will be a very exciting thing that’s related to a challenge we call interference weights. Where due to superstition, if you just sort of naively look at what features are connected together, there may be some weights that don’t exist in the upstairs model, but are just sort of artifacts of superstition. So that’s a technical challenge Related to that, I think another exciting direction is just you might think of sparse autoencoders as being kind of like a telescope. They allow us to look out and see all these features that are out there, and as we build better and better sparse autoencoders, we better and better at dictionary learning, we see more and more stars. And we zoom in on smaller and smaller stars. There’s a lot of evidence that we’re only still seeing a very small fraction of the stars. There’s a lot of matter in our neural network universe that we can’t observe yet. And it may be that we’ll never be able to have fine enough instruments to observe it, and maybe some of it just isn’t possible, isn’t computationally tractable to observe. So it’s sort of a kind of dark matter in not in maybe the sense of modern astronomy of early astronomy when we didn’t know what this unexplained matter is. And so I think a lot about that dark matter and whether we’ll ever observe it and what that means for safety if we can’t observe it, if some significant fraction of neural networks are not accessible to us.

> **译**：Chris Olah：嗯，有很多事情。首先，我真的很想达到这样一个地步：我们有捷径，不仅能真正理解特征，还能利用这一点来理解模型的计算。对我而言，这绝对是终极目标。而且已经有一些工作了，我们发表了一些东西。有一篇 Sam Marks 的论文做了一些类似的事情，而且我想说，这里还有一些周边的工作。但我认为还有很多事情要做，而且我认为这将是一件非常激动人心的事，它与我们称之为干扰权重（interference weights）的挑战有关。由于虚假关联（superstition），如果你只是天真地查看哪些特征连接在一起，可能会有一些权重在上面一层的模型中并不存在，而只是虚假关联的产物。所以这是一个相关的技术挑战。除此之外，我认为另一个令人兴奋的方向是，你可以把稀疏自编码器（sparse autoencoders）看作是一种望远镜。它们让我们能够向外看，看到外面所有的这些特征，随着我们构建越来越好的稀疏自编码器，我们在字典学习（dictionary learning）方面做得越来越好，我们就能看到越来越多的星星，并且能够聚焦于越来越小的星星。有大量证据表明，我们目前看到的其实只是极小的一部分星星。在我们的神经网络宇宙中，还有很多我们尚无法观测到的物质。而且可能我们永远无法拥有足够精密的仪器来观测它，也许其中一部分根本就不可能、在计算上不可行去观测。所以这有点像暗物质，也许不是现代天文学意义上的暗物质，而是早期天文学中我们不知道这种未解释的物质是什么时的那种暗物质。因此我经常思考这种暗物质，思考如果我们无法观测到它，它对安全意味着什么，如果神经网络有相当一部分是我们无法访问的。

## Macroscopic behavior of neural networks

[05:06:56](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=18416s) Another question that I think a lot about is at the end of the day, mechanistic interpolation is this very microscopic approach to interpolation. It’s trying to understand things in a very fine-grained way, but a lot of the questions we care about are very macroscopic. We care about these questions about neural network behavior, and I think that’s the thing that I care most about. But there’s lots of other sort of larger-scale questions you might care about. And the nice thing about having a very microscopic approach is it’s maybe easier to ask, is this true? But the downside is its much further from the things we care about. And so we now have this ladder to climb. And I think there’s a question of will we be able to find, are there larger-scale abstractions that we can use to understand neural networks that can we get up from this very microscopic approach?

> **译**：Chris Olah（续）：我经常思考的另一个问题是，归根结底，机械可解释性是一种非常微观的解释方法。它试图以一种非常细粒度的方式理解事物，但我们关心的许多问题都是宏观的。我们关心的是关于神经网络行为的问题，我认为这才是最让我关心的事。但还有许多其他更大规模的问题你可能会关心。采用非常微观的方法的好处在于，可能更容易去问：这是真的吗？但缺点是它离我们真正关心的事情远得多。所以我们现在有这样一座阶梯要爬。我认为这里存在一个问题：我们是否能够找到、是否存在我们可以用来理解神经网络的大规模抽象，我们能否从这种非常微观的方法中走出来？

**Lex Fridman** [05:07:48](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=18468s)：Yeah. You’ve written about this as kind of organs question.

> **译**：Lex Fridman：对。你曾将此写成一种器官的问题。

**Chris Olah** [05:07:52](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=18472s)：Yeah, exactly.

> **译**：Chris Olah：对，完全正确。

**Lex Fridman** [05:07:53](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=18473s)：If we think of interpretability as a kind of anatomy of neural networks, most of the circus threads involve studying tiny little veins looking at the small scale and individual neurons and how they connect. However, there are many natural questions that the small-scale approach doesn’t address. In contrast, the most prominent abstractions and biological anatomy involve larger-scale structures like individual organs, like the heart or entire organ systems like the respiratory system. And so we wonder, is there a respiratory system or heart or brain region of an artificial neural network?

> **译**：Lex Fridman：如果我们把可解释性视作神经网络的一种解剖学，大多数的循环线索都涉及研究微小的静脉，即观察微观尺度和单个神经元以及它们是如何连接的。然而，许多自然问题是这种小规模方法无法解决的。相比之下，生物解剖学中最突出的抽象涉及更大规模的结构，比如单个器官（如心脏）或整个器官系统（如呼吸系统）。因此我们不禁想问，人工神经网络中是否存在呼吸系统、心脏或大脑区域？

**Chris Olah** [05:08:29](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=18509s)：Yeah, exactly. And I mean, if you think about science, right? A lot of scientific fields investigate things at many level of abstraction. In biology, you have molecular biology studying proteins and molecules and so on, and they have cellular biology, and then you have histology studying tissues, and then you have anatomy, and then you have zoology, and then you have ecology. And so you have many, many levels of abstraction or physics, maybe you have a physics of individual particles, and then statistical physics gives you thermodynamics and things like this. And so you often have different levels of abstraction.

> **译**：Chris Olah：是的，完全正确。我的意思是，如果你想想科学，对吧？许多科学领域都在多个抽象层次上研究事物。在生物学中，你有研究蛋白质和分子等的分子生物学，然后你有细胞生物学，然后有研究组织的组织学，然后是解剖学，然后是动物学，最后是生态学。因此你拥有非常非常多的抽象层次，或者说在物理学中，也许你有研究单个粒子的物理学，然后统计物理学为你提供了热力学之类的事情。因此，你经常拥有不同的抽象层次。

[05:09:01](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=18541s) And I think that right now we have mechanistic interpretability, if it succeeds, is sort of like a microbiology of neural networks, but we want something more like anatomy. And a question you might ask is, “Why can’t you just go there directly?” And I think the answer is superstition, at least in significant part. It’s that it’s actually very hard to see this macroscopic structure without first sort of breaking down the microscopic structure in the right way and then studying how it connects together. But I’m hopeful that there is going to be something much larger than features and circuits and that we’re going to be able to have a story that involves much bigger things. And then you can sort of study in detail the parts you care about.

> **译**：而且我认为，现在我们的机械可解释性如果成功了，有点像是神经网络的微生物学，但我们想要的是更接近解剖学的东西。你可能会问的一个问题是：“为什么不直接跳到那一步呢？”我认为答案在很大程度上至少是因为迷信。实际情况是，如果不先把微观结构以正确的方式拆解开来，然后研究它们是如何连接在一起的，就很难看到这种宏观结构。但我满怀希望的是，未来将会出现比特征和电路规模大得多的东西，我们能够讲述一个包含宏观得多的实体故事。然后，你就可以详细研究你在乎的那些部分。

**Lex Fridman** [05:09:43](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=18583s)：I suppose, in your biology, like a psychologist or a psychiatrist of a neural network.

> **译**：Lex Fridman：我想，在你们的生物学中，这就像是一个神经网络的心理学家或精神病学家。

**Chris Olah** [05:09:48](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=18588s)：And I think that the beautiful thing would be if we could go and rather than having disparate fields for those two things, if you could build a bridge between them, such that you could go and have all of your higher level distractions be grounded very firmly in this very solid, more rigorous, ideally foundation.

> **译**：Chris Olah：我认为美妙之处在于，如果我们能够不去为这两者设定截然不同的领域，而是在它们之间搭建起一座桥梁，使你能够将所有的更高层抽象非常牢固地建立在这个极其坚固、更加严谨、理想情况下是基础的基础之上。

**Lex Fridman** [05:10:11](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=18611s)：What do you think is the difference between the human brain, the biological neural network and the artificial neural network?

> **译**：Lex Fridman：你认为人脑（生物神经网络）与人工神经网络之间有什么区别？

**Chris Olah** [05:10:17](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=18617s)：Well, the neuroscientists have a much harder job than us. Sometimes I just count my blessings by how much easier my job is than the neuroscientists. So we can record from all the neurons. We can do that on arbitrary amounts of data. The neurons don’t change while you’re doing that, by the way. You can go and ablate neurons, you can edit the connections and so on, and then you can undo those changes. That’s pretty great. You can intervene on any neuron and force it active and see what happens. You know which neurons are connected to everything. Neuroscientists want to get the connectome, we have the connectome and we have it for much bigger than C. elegans. And then not only do we have the connectome, we know which neurons excite or inhibit each other, right? It’s not just that we know the binary mask, we know the weights. We can take gradients, we know computationally what each neuron does. I don’t know. The list goes on and on. We just have so many advantages over neuroscientists. And then despite having all those advantages, it’s really hard. And so one thing I do sometimes think is like, “Gosh, if it’s this hard for us, it seems impossible under the constraints of neuroscience or near impossible.” I don’t know. Maybe part of me is I’ve got a few neuroscientists on my team, maybe I’m sort of like, “Ah, the neuroscientists. Maybe some of them would like to have an easier problem that’s still very hard, and they could come and work on neural networks. And then after we figure out things in sort of the easy little pond of trying to understand neural networks, which is still very hard, then we could go back to biological neuroscience.”

> **译**：Chris Olah：嗯，神经科学家的工作比我们难得多。有时我真得感谢上苍，我的工作比神经科学家轻松太多了。我们可以记录所有神经元的数据，而且可以在任意数量的数据上做到这一点。顺便说一句，在你记录的时候，神经元是不会发生变化的。你可以去消融神经元、编辑连接等等，然后还可以撤销这些更改。这真是太棒了。你可以对任何神经元进行干预，强行将其激活并观察会发生什么。你知道哪些神经元与所有东西相连。神经科学家想要获得连接组，而我们不仅拥有连接组，而且我们拥有的连接组比秀丽隐杆线虫要大得多。不仅如此，我们还知道哪些神经元会兴奋或抑制彼此，对吧？我们不只知道二元掩码，我们连权重都知道。我们可以求梯度，在计算上知道每个神经元的作用。我不知道，这份优势清单列都列不完。我们在神经科学家面前有着太多的优势。然而，尽管拥有所有这些优势，这依然非常困难。所以有时我脑子里会想：“天哪，如果我们做起来都这么难，在神经科学的限制下似乎就是不可能的，或者几乎是不可能的。”我不知道。也许我内心的一部分是——我的团队里有几个神经科学家，也许我心里在想：“啊，神经科学家们。也许其中有些人希望能有一个依然极其困难但相对轻松一点的问题，然后他们可以来研究神经网络。等到我们在尝试理解神经网络这个虽然很难、但相对轻松的小池塘里弄清楚事情之后，我们就可以再回到生物神经科学领域去。”

## Beauty of neural networks

**Lex Fridman** [05:11:51](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=18711s)：I love what you’ve written about the goal of MechInterp research as two goals, safety and beauty. So can you talk about the beauty side of things?

> **译**：Lex Fridman：我很喜欢你关于机械可解释性研究目标的论述，它有两个目标：安全与美。所以你能谈谈美的那一方面吗？

**Chris Olah** [05:11:59](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=18719s)：Yeah. So there’s this funny thing where I think some people are kind of disappointed by neural networks, I think, where they’re like, “Ah, neural networks, it’s just these simple rules. Then you just do a bunch of engineering to scale it up and it works really well. And where’s the complex ideas? This isn’t a very nice, beautiful scientific result.” And I sometimes think when people say that, I picture them being like, “Evolution is so boring. It’s just a bunch of simple rules. And you run evolution for a long time and you get biology. What a sucky way for biology to have turned out. Where’s the complex rules?” But the beauty is that the simplicity generates complexity.

> **译**：Chris Olah：好的。这里有个很有意思的现象，我认为有些人对神经网络其实有点失望，他们会觉得：“啊，神经网络，不就是这些简单的规则吗？然后你做了一堆工程化缩放，它就运行得很好。那复杂的思想在哪里呢？这算不上是一个非常美好、漂亮的科学结果。”每当听到有人这么说时，我在脑海中就会把他们想象成在说：“进化论太无聊了。它只是一堆简单的规则。你让进化运行很长一段时间，就得到了生物学。生物学竟然以这种方式呈现，真是太逊了。复杂的规则在哪里？”但美妙之处就在于，简单性催生了复杂性。

[05:12:41](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=18761s) Biology has these simple rules and it gives rise to all the life and ecosystems that we see around us. All the beauty of nature, that all just comes from evolution and from something very simple in evolution. And similarly, I think that neural networks build, create enormous complexity and beauty inside and structure inside themselves that people generally don’t look at and don’t try to understand because it’s hard to understand. But I think that there is an incredibly rich structure to be discovered inside neural networks, a lot of very deep beauty if we’re just willing to take the time to go and see it and understand it.

> **译**：生物学有着这些简单的规则，却孕育出了我们周围看到的所有生命和生态系统。大自然的所有美丽，全都来自于进化，来自于进化中非常简单的东西。同样地，我认为神经网络在自身内部构建、创造了极其巨大的复杂性、美感以及结构，而人们通常不会去注视它、也不去试着理解它，因为这很难理解。但我认为，在神经网络内部有着极其丰富的结构等待我们去发掘，如果我们愿意花时间去观察和理解它，就会发现其中蕴含着极其深邃的美。

**Lex Fridman** [05:13:20](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=18800s)：Yeah, I love Mechinterp. The feeling like we are understanding or getting glimpses of understanding the magic that’s going on inside is really wonderful.

> **译**：Lex Fridman：是的，我太喜欢机械可解释性了。那种我们正在理解、或者窥见内部正在发生的神奇机制的感觉，真的太美妙了。

**Chris Olah** [05:13:30](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=18810s)：It feels to me like one of the questions that’s just calling out to be asked, and I’m sort of, I mean a lot of people are thinking about this, but I’m often surprised that not more are is how is it that we don’t know how to create computer systems that can do these things? And yet we have these amazing systems that we don’t know how to directly create computer programs that can do these things, but these neural networks can do all these amazing things. And it just feels like that is obviously the question that is calling out to be answered. If you have any degree of curiosity, it’s like, “How is it that humanity now has these artifacts that can do these things that we don’t know how to do?”

> **译**：Chris Olah：在我看来，这是一个亟待解答的问题。我意思是——很多人都在思考这个问题，但我常常惊讶于为什么没有更多的人去想：我们怎么会不知道如何创建能够做到这些事情的计算机系统呢？然而我们却拥有了这些神奇的系统，虽然我们不知道如何直接编写出能做到这些事情的计算机程序，但这些神经网络却能完成所有这些惊人的事情。这显然是那个呼唤着我们去解答的问题。只要你有一点求知欲，就会觉得：“为什么人类现在能够拥有这些能够做到我们自己都不会做的事情的人工制品呢？”

**Lex Fridman** [05:14:06](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=18846s)：Yeah. I love the image of the circus reaching towards the light of the objective function.

> **译**：Lex Fridman：是的。我很喜欢那个形容词——神经网络像马戏团一样朝着目标函数的光芒伸展。

**Chris Olah** [05:14:11](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=18851s)：Yeah, it’s this organic thing that we’ve grown and we have no idea what we’ve grown.

> **译**：Chris Olah：是的，这是我们培育出来的有机事物，而我们根本不知道自己培育出了什么。

**Lex Fridman** [05:14:15](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=18855s)：Well, thank you for working on safety, and thank you for appreciating the beauty of the things you discover. And thank you for talking today, Chris, this was wonderful.

> **译**：Lex Fridman：好吧，感谢你致力于安全研究，感谢你能够欣赏你所发现的事物的之美。也谢谢你今天的畅谈，Chris，这太棒了。

**Chris Olah** [05:14:23](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=18863s)：Thank you for taking the time to chat as well.

> **译**：Chris Olah：也谢谢你抽出时间来聊天。

**Lex Fridman** [05:14:26](https://www.youtube.com/watch?v=ugvHCXCOmm4&t=18866s)：Thanks for listening to this conversation with Chris Ola and before that, with Dario Amodei and Amanda Askell. To support this podcast, please check out our sponsors in the description. And now let me leave you with some words from Alan Watts. “The only way to make sense out of change is to plunge into it, move with it, and join the dance.” Thank you for listening and hope to see you next time.

> **译**：Lex Fridman：感谢收听本期与 Chris Olah 以及此前与 Dario Amodei、Amanda Askell 的对话。为了支持本播客，请查看简介中的赞助商信息。最后，我以艾伦·瓦茨（Alan Watts）的一段话来结束本期节目：“应对变化的唯一方法，就是投身其中，随之而动，加入这场舞蹈。”感谢收听，我们下期再见。

## About Lex Fridman
