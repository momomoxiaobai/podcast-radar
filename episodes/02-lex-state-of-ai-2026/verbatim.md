# State of AI in 2026 (Lex Fridman #490) · 完整逐字稿（英文原声实录）

> **原视频**：[YouTube 原片](https://www.youtube.com/watch?v=EV7WhVT270Q) · [Lex Fridman 官方逐字稿](https://lexfridman.com/ai-sota-2026-transcript/)
>
> **说明**：本页完整保留官方带时间戳逐字稿（零删节），点击任意 `[HH:MM:SS]` 可直接定位播放；中文精华与深度精编见 [[tab:digest|精华摘要]] 与 [[tab:transcript|精编文稿]]。

## Host of the Lex Fridman Podcast.

<figure>
  <img src="assets/cover.jpg" alt="Lex Fridman Podcast #490 · 开场演播室实景（Nathan Lambert / Sebastian Raschka / Lex Fridman）">
  <figcaption>现场实景：<strong>Lex Fridman Podcast #490 · 开场演播室实景（Nathan Lambert / Sebastian Raschka / Lex Fridman）</strong></figcaption>
</figure>

## Introduction

**Lex Fridman** [00:00:00](https://www.youtube.com/watch?v=EV7WhVT270Q&t=0s)：The following is a conversation all about the state of the art in artificial intelligence, including some of the exciting technical breakthroughs and developments in AI that happened over the past year, and some of the interesting things we think might happen this upcoming year. At times, it does get super technical, but we do try to make sure that it remains accessible to folks outside the field without ever dumbing it down. It is a great honor and pleasure to be able to do this kind of episode with two of my favorite people in the AI community, Sebastian Raschka and Nathan Lambert. They are both widely respected machine learning researchers and engineers who also happen to be great communicators, educators, writers, and X posters.

> **译**：Lex Fridman：接下来我们要谈论的是关于人工智能最前沿状态的对话，包括过去一年中AI领域发生的一些令人兴奋的技术突破和进展，以及我们认为在接下来的一年里可能发生的有趣事情。有时内容确实会变得非常技术性，但我们尽最大努力确保它对行业外的人士来说依然平易近人，同时又绝不进行低幼化处理。非常荣幸和高兴能与我最喜欢的两位AI界人士——塞巴斯蒂安·拉斯施卡（Sebastian Raschka）和内森·兰伯特（Nathan Lambert）一起录制这样一期节目。他们都是广受尊敬的机器学习研究员和工程师，同时也都是优秀的沟通者、教育家、作家以及X平台（原Twitter）上的活跃发帖者。

[00:00:51](https://www.youtube.com/watch?v=EV7WhVT270Q&t=51s) Sebastian is the author of two books I highly recommend for beginners and experts alike. First is Build a Large Language Model from Scratch, and Build a Reasoning Model from Scratch. I truly believe in the machine learning and computer science world, the best way to learn and understand something is to build it yourself from scratch. Nathan is the post-training lead at the Allen Institute for AI, and author of the definitive book on reinforcement learning from human feedback. Both of them have great X accounts, great Substacks. Sebastian has courses on YouTube, Nathan has a podcast. And everyone should absolutely follow all of those. This is the Lex Fridman podcast.

> **译**：塞巴斯蒂安写了两本书，我强烈推荐给初学者和专家。第一本是《从零构建大语言模型》（Build a Large Language Model from Scratch），另一本是《从零构建推理模型》（Build a Reasoning Model from Scratch）。我深信在机器学习和计算机科学世界里，学习和理解某事物的最好方法就是亲自动手从零开始构建它。内森是艾伦人工智能研究所（Allen Institute for AI）的后训练负责人，也是人类反馈强化学习（RLHF）权威著作的作者。他们两人的X账号和Substack都非常棒。塞巴斯蒂安在YouTube上有课程，内森则有一档播客。每个人都绝对应该关注他们所有的这些内容。这里是Lex Fridman播客。

[00:01:40](https://www.youtube.com/watch?v=EV7WhVT270Q&t=100s) To support it, please check out our sponsors in the description, where you can also find links to contact me, ask questions, get feedback, and so on. And now, dear friends, here’s Sebastian Raschka and Nathan Lambert.

> **译**：为了支持本节目，请查看简介栏中的赞助商信息，在那里你还可以找到与我联系、提问、获取反馈等链接。现在，亲爱的朋友们，有请塞巴斯蒂安·拉斯施卡和内森·兰伯特。

## China vs US: Who wins the AI race?

**Lex Fridman** [00:01:57](https://www.youtube.com/watch?v=EV7WhVT270Q&t=117s)：So I think one useful lens to look at all this through is the so-called DeepSeek moment. This happened about a year ago in January 2025, when the open weight Chinese company DeepSeek released DeepSeek R1 that I think it’s fair to say surprised everyone with near or at state-of-the-art performance, with allegedly much less compute for much cheaper. And from then to today, the AI competition has gotten insane, both on the research level and the product level. It’s just been accelerating.

> **译**：Lex Fridman：所以我认为，看待这一切的一个有用视角就是所谓的“DeepSeek时刻”。大约在一年前的2025年1月，中国开源权重公司DeepSeek发布了DeepSeek R1，我认为公平地说，它以据称少得多的计算资源、低得多的成本，实现了接近或达到最先进（SOTA）的性能，让所有人都感到惊艳。从那时到今天的这段时间里，无论是研究层面还是产品层面，AI竞争都已经变得疯狂。它一直在加速发展。

[00:02:32](https://www.youtube.com/watch?v=EV7WhVT270Q&t=152s) Let’s discuss all of this today, and maybe let’s start with some spicy questions if we can. Who’s winning at the international level? Would you say it’s the set of companies in China or the set of companies in the United States? Sebastian, Nathan, it’s good to see you guys. So Sebastian, who do you think is winning?

> **译**：让我们今天来讨论所有这些，如果可以的话，也许让我们从一些犀利的问题开始。在国际层面上谁在赢得胜利？你会说是中国的企业群，还是美国的企业的集合？塞巴斯蒂安、内森，很高兴见到你们。那么塞巴斯蒂安，你认为谁在赢？

**Sebastian Raschka** [00:02:53](https://www.youtube.com/watch?v=EV7WhVT270Q&t=173s)：So winning is a very broad term. I would say you mentioned the DeepSeek moment, and I do think DeepSeek is definitely winning the hearts of the people who work on open weight models because they share these as open models. Winning, I think, has multiple timescales to it. We have today, we have next year, we have in ten years. One thing I know for sure is that I don’t think nowadays, in 2026, that there will be any company having access to a technology that no other company has access to. And that is mainly because researchers are frequently changing jobs, changing labs. They rotate. So I don’t think there will be a clear winner in terms of technology access.

> **译**：塞巴斯蒂安·拉斯施卡：所以“赢得胜利”是一个非常广泛的词。我想你提到了DeepSeek时刻，我也确实认为DeepSeek绝对赢得了那些从事开源权重模型工作的人的心，因为他们将这些模型作为开源模型进行分享。我认为，赢有多个时间尺度。我们有今天，我们有明年，我们有十年后。我确信的一件事是，我认为在当今的2026年，不会有任何一家公司拥有其他任何公司都无法访问的技术。这主要是因为研究人员经常变换工作、更换实验室。他们在进行轮换。因此，我认为在技术获取方面不会有明显的赢家。

[00:03:37](https://www.youtube.com/watch?v=EV7WhVT270Q&t=217s) However, I do think the differentiating factor will be budget and hardware constraints. I don’t think the ideas will be proprietary, but rather the resources that are needed to implement them. And so I don’t currently see a winner-takes-all scenario. I can’t see that at the moment.

> **译**：然而，我认为决定性的因素将是预算和硬件限制。我不认为这些想法会是专有的，反而是实现这些想法所需的资源才是。因此，我目前没有看到赢者通吃的局面。我目前看不出那种情况。

**Lex Fridman** [00:03:59](https://www.youtube.com/watch?v=EV7WhVT270Q&t=239s)：Nathan, what do you think?

> **译**：Lex Fridman：内森，你怎么看？

**Nathan Lambert** [00:04:00](https://www.youtube.com/watch?v=EV7WhVT270Q&t=240s)：You see the labs put different energy into what they’re trying to do. To demarcate the point in time when we’re recording this, the hype over Anthropic’s Claude Opus 4.5 model has been absolutely insane. I’ve used it and built stuff in the last few weeks, and it’s almost gotten to the point where it feels like a bit of a meme in terms of the hype. It’s kind of funny because this is very organic, and then if we go back a few months ago, Gemini 3 from Google got released, and it seemed like the marketing and wow factor of that release was super high. But then at the end of November, Claude Opus 4.5 was released and the hype has been growing, while Gemini 3 was before this.

> **译**：内森·兰伯特：你会发现各个实验室在他们试图做的事情上投入了不同的精力。为了划定我们录制这段节目的时间点，外界对Anthropic的Claude Opus 4.5模型的炒作简直疯狂得离谱。我最近几周用过它并构建了一些东西，它几乎达到了那种在炒作方面感觉有点像个模因（meme）的地步。这挺有意思的，因为这是非常自然发生的。如果我们回到几个月前，谷歌发布了Gemini 3，当时那次发布的营销和惊艳感似乎非常高。但到了11月底，Claude Opus 4.5发布了，炒作一直在增长，而Gemini 3则是在这之前。

[00:04:44](https://www.youtube.com/watch?v=EV7WhVT270Q&t=284s) And it kind of feels like people don’t really talk about it as much, even though when it came out, everybody was like, this is Gemini’s moment to retake Google’s structural advantages in AI. Gemini 3 is a fantastic model, and I still use it. It’s just that differentiation is lower. I agree with what you’re saying, Sebastian, that the idea space is very fluid, but culturally Anthropic is known for betting very hard on code, and this Claude Code thing is working out for them right now. So I think that even if the ideas flow pretty freely, so much of this is bottlenecked by human effort and the culture of organizations, where Anthropic seems to at least be presenting as the least chaotic.

> **译**：人们似乎不再怎么谈论它了，尽管它刚出来的时候，所有人都觉得这是Gemini夺回谷歌在AI领域结构性优势的时刻。Gemini 3是一个非常棒的模型，我至今仍在使用。只是差异化变小了。我同意你的观点，塞巴斯蒂安，创意空间非常流畅，但在文化上，Anthropic以在代码上进行豪赌而闻名，现在这个Claude Code这东西对他们很管用。所以我觉得，即使创意可以相当自由地流动，但这其中有很大一部分仍然受到人类精力和组织文化的瓶颈制约，而Anthropic至少表现得最不混乱。

[00:05:23](https://www.youtube.com/watch?v=EV7WhVT270Q&t=323s) It’s a bit of an advantage if they can keep doing that for a while. But on the other side of things, there’s a lot of ominous technology from China where there are way more labs than DeepSeek. DeepSeek kicked off a movement within China similar to how ChatGPT kicked off a movement in the US where everything had a chatbot. There are now tons of tech companies in China that are releasing very strong frontier open weight models, to the point where I would say that DeepSeek is kind of losing its crown as the preeminent open model maker in China, and the likes of Z.ai with their GLM models, MiniMax’s models, and Kimi K2 Thinking from Moonshot, especially in the last few months, have shone more brightly.

> **译**：如果他们能把这一点维持一段时间，那就有点优势了。但在另一方面，中国涌现出许多令人瞩目的技术，那里的实验室远不止DeepSeek一家。DeepSeek在中国掀起了一场运动，类似于ChatGPT在美国掀起了一场“万物皆可聊天机器人”的运动。如今，中国有大量的科技公司正在发布非常强大的前沿开源权重模型，以至于可以说DeepSeek正在失去其作为中国杰出开源模型制造者的王冠，诸如零一万物（Z.ai）的GLM模型、MiniMax的模型以及来自月之暗面的Kimi K2 Thinking，特别是在过去几个月里，它们的光芒更加耀眼。

[00:06:04](https://www.youtube.com/watch?v=EV7WhVT270Q&t=364s) The new DeepSeek models are still very strong, but that could be looked back on as a big narrative point where in 2025 DeepSeek came and provided this platform for way more Chinese companies that are releasing these fantastic models to have this new type of operation. These models from these Chinese companies are open weight, and depending on this trajectory, the business models that these American companies are doing could be at risk. But currently, a lot of people are paying for AI software in the US, and historically in China and other parts of the world, people don’t pay a lot for software.

> **译**：新的DeepSeek模型依然非常强大，但这可以被回溯为一个重大的叙事节点：在2025年，DeepSeek的到来为更多正在发布这些精彩模型的中国公司提供了一个平台，让它们拥有了这种新型的运作方式。这些中国公司的模型是开源权重的，照此趋势发展下去，这些美国公司的商业模式可能会面临风险。但目前，许多人都在美国为AI软件付费，而在历史上，中国和世界其他地方的人并不经常为软件支付高昂费用。

**Lex Fridman** [00:06:37](https://www.youtube.com/watch?v=EV7WhVT270Q&t=397s)：So some of these models like DeepSeek have the love of the people because they are open weight. How long do you think the Chinese companies keep releasing open weight models?

> **译**：Lex Fridman：因此，像DeepSeek这样的某些模型因为是开源权重而深受人们喜爱。你认为中国公司会持续发布开源权重模型多久？

**Nathan Lambert** [00:06:47](https://www.youtube.com/watch?v=EV7WhVT270Q&t=407s)：I would say for a few years. I think that, like in the US, there’s not a clear business model for it. I have been writing about open models for a while, and these Chinese companies have realized it. I get inbound from some of them. They’re smart and realize the same constraints, which is that a lot of top US tech companies and other IT companies won’t pay for an API subscription to Chinese companies for security concerns. This has been a long-standing habit in tech, and the people at these companies then see open weight models as an ability to influence and take part in a huge growing AI expenditure market in the US. They’re very realistic about this, and it’s working for them.

> **译**：内森·兰伯特：我认为会持续几年。我认为，就像在美国一样，目前还没有清晰的商业模式。我研究开源模型有一段时间了，这些中国公司也意识到了这一点。我会接到其中一些公司的来信。他们很聪明，也意识到了同样的限制，即出于安全考虑，许多顶级的美国科技公司和其他IT公司不会向中国公司支付API订阅费用。这是科技界长期以来的习惯，这些公司的员工随后将开源权重模型视为在美国这个庞大且不断增长的AI支出市场中施加影响并参与其中的能力。他们对此非常现实，而且这种策略对他们很奏效。

[00:07:24](https://www.youtube.com/watch?v=EV7WhVT270Q&t=444s) And I think the government will see that that is building a lot of influence internationally in terms of uptake of the technology, so there’s going to be a lot of incentives to keep it going. But building these models and doing the research is very expensive, so at some point, I expect consolidation. But I don’t expect that to be a story of 2026; there will be more open model builders throughout 2026 than there were in 2025. And a lot of the notable ones will be in China.

> **译**：而且我认为政府会看到这在技术采纳方面正在国际上建立起巨大的影响力，因此将有强大的激励措施来保持这一趋势。但是构建这些模型和进行研究是非常昂贵的，所以在某个时间点，我预计会出现整合。但我并不认为这是2026年的故事；在整个2026年，开源模型构建者的数量会比2025年更多。而且其中许多知名的构建者都将来自中国。

**Lex Fridman** [00:07:50](https://www.youtube.com/watch?v=EV7WhVT270Q&t=470s)：You were going to say something?

> **译**：Lex Fridman：你刚才正要说些什么？

**Sebastian Raschka** [00:07:51](https://www.youtube.com/watch?v=EV7WhVT270Q&t=471s)：Yes. You mentioned DeepSeek losing its crown. I do think to some extent, yes, but we also have to consider that they are still slightly ahead. It’s not that DeepSeek got worse, it’s just like the other ones are using the ideas from DeepSeek. For example, you mentioned Kimi, same architecture, they’re training it. And then again, we have this leapfrogging where they might be at some point in time a bit better because they have the more recent model. I think this comes back to the fact that there won’t be a clear winner. One person releases something, the other one comes in, and the most recent model is probably always the best model.

> **译**：Sebastian Raschka：是的。你提到 DeepSeek 失去了王座。某种程度上我的确这么认为，但我们也必须考虑到，他们依然稍稍领先。并不是 DeepSeek 变差了，而是其他人都在使用 DeepSeek 的理念。例如你提到的 Kimi，采用相同的架构，他们正在对其进行训练。然后，我们又看到了这种交替领先的现象，由于他们拥有更新的模型，在某个时间点他们可能会变得更好。我认为这回归到了这样一个事实：不会出现一个绝对清晰的赢家。一个人发布了新成果，另一个人便会跟进，而最新的模型可能永远是最好的模型。

**Nathan Lambert** [00:08:30](https://www.youtube.com/watch?v=EV7WhVT270Q&t=510s)：Yeah. We’ll also see the Chinese companies have different incentives. DeepSeek is very secretive, whereas some of these startups are like the MiniMaxes and Z.ais of the world. Those two literally have filed IPO paperwork, and they’re trying to get Western mindshare and do a lot of outreach there. So I don’t know if these incentives will change the model development, because DeepSeek famously is built by a hedge fund, Highflyer Capital, and we don’t know exactly what they use the models for or if they care about this.

> **译**：Nathan Lambert：是的。我们也会发现，中国公司的激励机制有所不同。DeepSeek 非常神秘，而其中一些初创公司，比如 MiniMax 和阶跃星辰（Z.ai）这些企业，它们字面上已经提交了 IPO 申请，正试图赢得西方的心智份额并在那边做大量外展工作。所以我不知道这些激励机制是否会改变模型的发展，因为众所周知，DeepSeek 是由一家对冲基金——幻方量化（Highflyer Capital）建立的，我们并不确切知道他们将这些模型用于何处，或者他们是否在意这一点。

**Lex Fridman** [00:08:59](https://www.youtube.com/watch?v=EV7WhVT270Q&t=539s)：They’re secretive in terms of communication, but they’re not secretive in terms of the technical reports that describe how their models work. They’re still open on that front. And we should also say on the Claude Opus 4.5 hype, there’s the layer of something being the darling of the X echo chamber, the Twitter echo chamber, and the actual amount of people that are using the model. I think it’s probably fair to say that ChatGPT and Gemini are focused on the broad user base that just wants to solve problems in their daily lives, and that user base is gigantic. So the hype about the coding may not be representative of the actual use.

> **译**：Lex Fridman：他们在交流方面很神秘，但在描述其模型工作原理的技术报告方面并不神秘。在这方面他们依然是公开的。我们还应该谈谈关于 Claude Opus 4.5 的炒作，这其中包含了一层因素，即某种东西成为 X 回音室、推特回音室的宠儿，与实际使用该模型的人数之间存在差异。我认为这样说大概很公平：ChatGPT 和 Gemini 专注于希望解决日常生活中问题的广大用户群，而这个用户群是极其庞大的。因此，关于编程能力的炒作可能并不代表实际的使用情况。

**Sebastian Raschka** [00:09:38](https://www.youtube.com/watch?v=EV7WhVT270Q&t=578s)：I would say also a lot of the usage patterns are name recognition and brand, but also almost muscle memory, where ChatGPT has been around for a long time. People just got used to using it, and it’s almost like a flywheel where they recommend it to other users. One interesting point is also the customization of LLMs. For example, ChatGPT has a memory feature. So you may have a subscription and you use it for personal stuff, but I don’t know if you want to use that same thing at work because there is a boundary between private and work. If you’re working at a company, they might not allow that or you may not want that.

> **译**：Sebastian Raschka：我也想说，许多使用模式都与品牌认知度有关，几乎成了一种肌肉记忆，而且 ChatGPT 已经存在很长时间了。人们只是习惯了使用它，这几乎形成了一个飞轮效应，他们会把它推荐给其他用户。一个有趣的点也是大模型的定制化。例如，ChatGPT 具有记忆功能。所以你可能拥有一个订阅并将其用于个人事务，但我不知道你是否愿意在工作中使用同一个东西，因为私密与工作之间存在界限。如果你在一家公司工作，他们可能不允许这样做，或者你可能并不想要这样。

[00:10:16](https://www.youtube.com/watch?v=EV7WhVT270Q&t=616s) And I think that’s also an interesting point where you might have multiple subscriptions. One is just clean code; it has nothing of your personal images or hobby projects in there. It’s just for work. And then the other one is your personal thing. I think the future involves multiple models for different use cases. It doesn’t mean you only have to have one.

> **译**：而且我认为这也是一个有趣的点，你可能会拥有多个订阅。其中一个纯粹是干净的代码；里面没有任何你的个人图片或爱好项目。它只用于工作。然后另一个则是你的个人事务。我认为未来将涉及针对不同用例的多个模型。这并不意味着你只能拥有一个。

## ChatGPT vs Claude vs Gemini vs Grok: Who is winning?

**Lex Fridman** [00:10:38](https://www.youtube.com/watch?v=EV7WhVT270Q&t=638s)：What model do you think won 2025, and what model do you think is going to win ’26?

> **译**：Lex Fridman：你认为哪个模型赢得了 2025 年，你又认为哪个模型将赢得 2026 年？

**Nathan Lambert** [00:10:43](https://www.youtube.com/watch?v=EV7WhVT270Q&t=643s)：I think in the context of consumer chatbots, the question is: are you willing to bet on Gemini over ChatGPT? Which I would say in my gut feels like a bit of a risky bet because OpenAI has been the incumbent and there are so many benefits to that in tech. I think the momentum in 2025 was on Gemini’s side, but they were starting from such a low point. RIP Bard and those earlier attempts. I think huge credit to them for powering through the organizational chaos to make that happen. But also it’s hard to bet against OpenAI because they always come off as so chaotic, but they’re very good at landing things.

> **译**：Nathan Lambert：我认为在消费级聊天机器人的语境下，问题在于：你是否愿意押注 Gemini 胜过 ChatGPT？直觉上我觉得这是一个有点冒险的赌注，因为 OpenAI 一直是既得利益者，这在科技领域带来了诸多优势。我认为 2025 年的势头在 Gemini 这边，但他们是从极低的起点起步的。向 Bard 以及那些早期尝试致敬。我认为他们顶住组织混乱来让这一切发生，功不可没。但也同样很难押注 OpenAI 输，因为他们看起来总是那么混乱，但他们非常擅长落地成果。

[00:11:26](https://www.youtube.com/watch?v=EV7WhVT270Q&t=686s) Personally, I have very mixed reviews of GPT-5, but it must have saved them so much money with the high-line feature being a router where most users are no longer charging their GPU costs as much. So I think it’s very hard to dissociate the things that I like out of models versus the things that are actually going to be a general public differentiator.

> **译**：就我个人而言，我对 GPT-5 的评价毁誉参半，但它一定为他们省下了大笔资金，其主打的高级功能是一个路由器，大多数用户的 GPU 成本不再那么高昂了。所以我认为，很难将我个人喜欢的模型特性与那些真正能成为大众差异化竞争力的因素剥离开来。

**Lex Fridman** [00:11:50](https://www.youtube.com/watch?v=EV7WhVT270Q&t=710s)：What do you think about 2026? Who’s going to win?

> **译**：Lex Fridman：你对 2026 年有什么看法？谁会赢？

**Nathan Lambert** [00:11:52](https://www.youtube.com/watch?v=EV7WhVT270Q&t=712s)：I’ll say something, even though it’s risky. I think Gemini will continue to make progress on ChatGPT. Google has the scale when both of these are operating at such extreme scales, and Google has the ability to separate research and product a bit better, whereas you hear so much about OpenAI being chaotic operationally and chasing the high-impact thing, which is a very startup culture. Then on the software and enterprise side, I think Anthropic will have continued success as they’ve again and again been set up for that. Obviously Google Cloud has a lot of offerings, but I think this Gemini name brand is important for them to build.

> **译**：Nathan Lambert：我来说一个，尽管这很有风险。我认为 Gemini 将在 ChatGPT 身上继续取得进展。当这两者都在如此极端的规模下运营时，谷歌具备这种体量，而且谷歌有能力把研究和产品分得更好一些，而你经常听到 OpenAI 在运营上非常混乱并追逐高影响力的事情——这是一种非常浓厚的初创公司文化。然后在软件和企业端，我认为 Anthropic 将会取得持续的成功，因为他们一次又一次地为此做好了准备。显然谷歌云有很多产品组合，但我认为对他们而言建立 Gemini 这个品牌名称非常重要。

[00:12:28](https://www.youtube.com/watch?v=EV7WhVT270Q&t=748s) Google Cloud will continue to do well, but that’s a more complex thing to explain in the ecosystem because that’s competing with the likes of Azure and AWS rather than on the model provider side.

> **译**：谷歌云将继续表现良好，但在生态系统中这是一个更复杂的事情，因为这更像是在与 Azure 和 AWS 之流竞争，而不是在模型提供商这一端竞争。

**Lex Fridman** [00:12:40](https://www.youtube.com/watch?v=EV7WhVT270Q&t=760s)：So in infrastructure, you think TPUs give them an advantage?

> **译**：Lex Fridman：所以在基础设施方面，你认为 TPU 给了他们优势吗？

**Nathan Lambert** [00:12:45](https://www.youtube.com/watch?v=EV7WhVT270Q&t=765s)：Largely because the margin on NVIDIA chips is insane and Google can develop everything from top to bottom to fit their stack and not have to pay this margin, and they’ve had a head start in building data centers. So all of these things that have both high lead times and very hard margins on high costs, Google has a kind of historical advantage there. And if there’s going to be a new paradigm, it’s most likely to come from OpenAI. Their research division again and again has shown this ability to land a new research idea or a product. Like Deep Research, Sora, o1 thinking models—all these definitional things have come from OpenAI, and that’s got to be one of their top traits as an organization.

> **译**：Nathan Lambert：很大程度上是因为英伟达芯片的利润率极其疯狂，而谷歌可以自上而下地开发一切以契合他们的技术栈，而不必支付这种利润率，并且他们在建设数据中心方面拥有先发优势。因此，所有这些既具有长前置期、又在高成本下伴随极高利润率压力的事情，谷歌在那里拥有某种历史优势。如果将要出现一种新的范式，它最有可能来自 OpenAI。他们的研究部门一次又一次地展示了这种落地新研究理念或产品的能力。比如 Deep Research、Sora、o1 思考模型——所有这些具有定义性的东西都来自 OpenAI，这必定是他们作为一家组织最顶级的特质之一。

[00:13:28](https://www.youtube.com/watch?v=EV7WhVT270Q&t=808s) So it’s kind of hard to bet against that, but I think a lot of this year will be about scale and optimizing what could be described as low-hanging fruit in models.

> **译**：所以很难押注它会失败，但我认为今年的很大一部分将关乎规模化，以及优化模型中那些可以被描述为触手可及的低垂果实（容易摘取的成果）。

**Lex Fridman** [00:13:37](https://www.youtube.com/watch?v=EV7WhVT270Q&t=817s)：And clearly there’s a trade-off between intelligence and speed. This is what GPT-5 was trying to solve behind the scenes. It’s like, do people actually want intelligence, the broad public, or do they want speed?

> **译**：Lex Fridman：显然，智能和速度之间存在权衡。这就是 GPT-5 试图在幕后解决的问题。就像是，大众真的想要智能，还是想要速度？

**Sebastian Raschka** [00:13:52](https://www.youtube.com/watch?v=EV7WhVT270Q&t=832s)：I think it’s a nice variety actually, or the option to have a toggle there. For my personal usage, most of the time when I look something up, I use ChatGPT to ask a quick question and get the information I wanted fast. For most daily tasks, I use the quick model. Nowadays, I think the auto mode is pretty good where you don’t have to specifically say “thinking” or “non-thinking.” Then again, I also sometimes want the pro mode. Very often, when I have something written, I put it into ChatGPT and say, “Hey, do a very thorough check. Are all my references correct? Are all my thoughts correct? Did I make any formatting mistakes? Are the figure numbers wrong?” or something like that. And I don’t need that right away.

> **译**：Sebastian Raschka：其实我觉得这是一个很好的多样性，或者说在那里拥有一个切换开关的选择。就我个人的使用习惯而言，大多数时候当我查阅某些东西时，我用 ChatGPT 提个快问快答，并快速获得我想要的信息。对于大多数日常任务，我用的是快速模型。如今，我认为自动模式相当不错，你不需要专门说“思考”或“非思考”。话又说回来，有时我也想要专业模式。很多时候，当我写好一些东西时，我会把它放进 ChatGPT 并说：“嘿，做个非常彻底的检查。我的所有引用都正确吗？我的所有想法都正确吗？我有没有犯任何格式错误？图表编号错了吗？”诸如此类。而且我不需要马上得到结果。

[00:14:33](https://www.youtube.com/watch?v=EV7WhVT270Q&t=873s) I can finish my stuff, maybe have dinner, let it run, come back and go through it. This is where I think it’s important to have this option. I would go crazy if for each query I had to wait 30 minutes, or even 10 minutes.

> **译**：我可以完成我的事情，也许去吃个晚饭，让它运行着，回来后再仔细过一遍。我认为这就是拥有这种选项很重要的原因。如果每次查询我都得等上 30 分钟甚至 10 分钟，我会发疯的。

**Nathan Lambert** [00:14:46](https://www.youtube.com/watch?v=EV7WhVT270Q&t=886s)：That’s me. I’m sitting over here losing my mind that you use the router and the non-thinking model. I’m like, “How do you live with that?”

> **译**：Nathan Lambert：那就是我。我坐在这里，对你使用路由器和非思考模型简直抓狂。我在想：“你是怎么忍受这一点的？”

[00:14:55](https://www.youtube.com/watch?v=EV7WhVT270Q&t=895s) That’s like my reaction. I’ve been heavily on ChatGPT for a while. I never touched GPT-5 non-thinking. I find it just… its tone and then its propensity for errors. It just has a higher likelihood of errors. Some of this is from back when OpenAI released o3, which was the first model to do this Deep Research and find many sources and integrate them for you. So I became habituated with that. I will only use GPT-5.2 thinking or pro when I’m finding any sort of information query for work, whether that’s a paper or some code reference. I will regularly have five pro queries going simultaneously, each looking for one specific paper or feedback on an equation.

> **译**：这挺像我的反应。我用 ChatGPT 已经有一段时间了。我从来不碰不带思考功能的 GPT-5。我发现它……它的语气以及随后出错的倾向。它就是有更高的出错概率。其中一部分要追溯到 OpenAI 发布 o3 的时候，那是第一个能进行深度研究并为你找到许多来源并进行整合的模型。所以我也就习惯了。每当我为了工作寻找任何形式的信息查询时，无论是论文还是某种代码参考，我都只使用 GPT-5.2 thinking 或 pro。我经常同时进行五个 pro 查询，每个查询都在寻找一篇特定的论文或对某个公式的反馈。

**Sebastian Raschka** [00:15:38](https://www.youtube.com/watch?v=EV7WhVT270Q&t=938s)：I have a fun example where I just needed the answer as fast as possible for this podcast before I was going on the trip. I have a local GPU running at home and I wanted to run a long RL experiment. Usually I unplug things because if you’re not at home, you don’t want to have things plugged in, and I accidentally unplugged the GPU. My wife was already in the car and it was like, “Oh dang.” Basically, I wanted a Bash script as fast as possible that runs my different experiments and the evaluation. I know how to use the Bash terminal, but in that moment I just needed the command in 10 seconds.

> **译**：Sebastian Raschka：我有一个有趣的例子：在我要去旅行之前的这个播客录制前，我刚好需要以最快的速度得到答案。我家里有一块运行中的本地 GPU，我想跑一个长期的强化学习（RL）实验。通常我会把电源拔掉，因为如果你不在家，你就不希望设备插着电，结果我一不小心把 GPU 的插头给拔了。我太太已经在车上了，当时的情况就是：“噢糟了。”基本上，我最需要的是一个能尽可能快地运行我的不同实验和评估的 Bash 脚本。我知道怎么用 Bash 终端，但在那个时刻，我只需要在 10 秒钟内拿到那个命令。

**Lex Fridman** [00:16:18](https://www.youtube.com/watch?v=EV7WhVT270Q&t=978s)：This is a hilarious situation but yeah, so what did you use?

> **译**：Lex Fridman：这情况太逗了，不过话说回来，你最后用了什么？

**Sebastian Raschka** [00:16:21](https://www.youtube.com/watch?v=EV7WhVT270Q&t=981s)：So I did the non-thinking fastest model. It gave me the Bash command. I wanted to chain different scripts to each other and route this to a log file with the `tee` command. Off the top of my head, I was just in a hurry; I could have thought about it myself.

> **译**：Sebastian Raschka：所以我用了不带思考功能的、最快的那个模型。它给了我想要的 Bash 命令。我想把不同的脚本串联起来，并通过 `tee` 命令将输出重定向到一个日志文件。凭着直觉，我当时太赶了；其实我本来可以自己想想的。

**Lex Fridman** [00:16:37](https://www.youtube.com/watch?v=EV7WhVT270Q&t=997s)：By the way, I don’t know if there’s a representative case: wife waiting in the car, you have to run, unplug the GPU, you have to generate a Bash script. This sounds like a movie… …Mission Impossible.

> **译**：Lex Fridman：顺便说一句，我不知道这算不算一个极具代表性的场景：太太在车里等着，你得赶时间，拔了 GPU 插头，还得生成一个 Bash 脚本。这听起来像是一部电影……《碟中谍》。

**Nathan Lambert** [00:16:46](https://www.youtube.com/watch?v=EV7WhVT270Q&t=1006s)：I use Gemini for that. I use thinking for all the information stuff and then Gemini for fast things or stuff that I could sometimes Google. It’s good at explaining things and I trust that it has this background of knowledge and it’s simple. And the Gemini app has gotten a lot better.

> **译**：Nathan Lambert：我用 Gemini 来处理这类事情。所有信息类的内容我都用思考模型，而快速的事情或者有时我本可以用 Google 搜索的事情，我就用 Gemini。它很擅长解释事情，而且我信任它拥有这方面的知识背景，并且它很简单。Gemini 应用已经变得好用多了。

[00:17:01](https://www.youtube.com/watch?v=EV7WhVT270Q&t=1021s) It’s good for those sorts of things. And then for code and any sort of philosophical discussion, I use Claude Opus 4.5, also always with extended thinking. Extended thinking and inference-time scaling is just a way to make the models marginally smarter. I will always edge on that side when the progress is very high because you don’t know when that’ll unlock a new use case. And then I sometimes use Grok for real-time information or finding something on AI Twitter that I knew I saw and I need to dig up. Although when Grok 4 came out, the Grok 4 Heavy—which was their pro variant—was actually very good and I was pretty impressed with it, and then I just kind of lost track of it with muscle memory from having the ChatGPT app open. So I use many different things.

> **译**：它很适合处理这类事情。至于代码和任何形式的哲学讨论，我则使用 Claude Opus 4.5，而且也总是开启扩展思考。扩展思考和推理时扩展（inference-time scaling）只是让模型变得稍微聪明一点的一种方式。当技术进展非常快时，我总是倾向于选择这一边，因为你不知道什么时候这会解锁一个新的用例。有时我也会用 Grok 来获取实时信息，或者在 AI 推特（AI Twitter）上找一些我知道我看到过、需要翻找出来的内容。不过当 Grok 4 发布时，Grok 4 Heavy——也就是他们的 Pro 变体——其实非常优秀，我当时对它印象深刻，后来只是因为长期使用 ChatGPT 应用的肌肉记忆，才有点把这事给忽略了。所以我用了许多不同的工具。

**Lex Fridman** [00:17:45](https://www.youtube.com/watch?v=EV7WhVT270Q&t=1065s)：Yeah. I actually do use Grok 4 Heavy for debugging. For hardcore debugging that the other ones can’t solve, I find that it’s the best at. And it’s interesting because you say ChatGPT is the best interface. For me, for that same reason—but this could be just momentum— Gemini is the better interface for me. I think because I fell in love with their needle-in-the-haystack capabilities. If I ever put in something that has a lot of context but I’m looking for very specific information to make sure it tracks all of it, I find Gemini has been the best. So it’s funny with some of these models, if they win your heart over—

> **译**：Lex Fridman：是的。我实际上确实用 Grok 4 Heavy 来进行调试。对于其他模型无法解决的高难度调试，我发现它是最厉害的。这就很有意思了，因为你提到 ChatGPT 是最好的界面。对我而言，出于同样的原因——不过这可能只是惯性——Gemini 对我来说是更好的界面。我想这是因为我爱上了它们的“大海捞针”检索能力。如果我放入大量上下文但又在寻找非常具体的信息来确保它能追踪到所有内容时，我发现 Gemini 一直是最好的。所以这些模型挺有意思的，一旦它们赢得了你的芳心——

[00:18:28](https://www.youtube.com/watch?v=EV7WhVT270Q&t=1108s) …for one particular feature on a particular day, for that particular query or prompt, you’re like, “This model’s better.” And so you’ll just stick with it for a bit until it does something really dumb. There’s like a threshold effect. Some smart thing happens and then you fall in love with it, and then it does some dumb thing and you’re like, “You know what? I’m gonna switch and try Claude or ChatGPT.” And all that kind of stuff.

> **译**：……因为在某一天某个特定的功能上，针对那个特定的查询或提示词，你会觉得：“这个模型更好。”于是你就会坚持用它一段时间，直到它做出一些真的很蠢的事情。这就好比有一种阈值效应。某个聪明的行为发生了，然后你爱上了它，接着它又做了一些蠢事，你会想：“你知道吗？我要换去试试 Claude 或 ChatGPT。”诸如此类。

**Sebastian Raschka** [00:18:51](https://www.youtube.com/watch?v=EV7WhVT270Q&t=1131s)：This is exactly it. You use it until it breaks, until you have a problem, and then you change the LLM. I think it’s the same way we use anything, like our favorite text editor, operating system, or browser. I mean, there are so many browser options: Safari, Firefox, Chrome. They’re relatively similar, but then there are edge cases, maybe extensions you want to use, and then you switch. But I don’t think anyone types the same thing into different browsers and compares them. You only do that when the website doesn’t render or if something breaks. So that’s a good point. You use it until it breaks, and then you explore other options.

> **译**：Sebastian Raschka：完全就是这样。你用它直到它崩溃、直到你遇到问题，然后你就会更换大语言模型。我想这和我们使用其他东西的方式是一样的，比如我们最喜欢的文本编辑器、操作系统或浏览器。我的意思是，有这么多的浏览器选择：Safari、Firefox、Chrome。它们相对来说挺相似的，但总会有一些边缘情况，比如你想用的扩展程序，然后你就换了。不过我想没有人会在不同的浏览器里输入完全相同的东西去进行对比。只有当网页渲染不出来或者出了什么故障时，你才会这么做。所以这是一个很好的观点。你用它直到它出问题，然后你再去探索其他选项。

**Nathan Lambert** [00:19:28](https://www.youtube.com/watch?v=EV7WhVT270Q&t=1168s)：On the long context thing, I was also a Gemini user for this, but the GPT-5.2 release blog had crazy long context scores, where a lot of people were like, “Did they just figure out some algorithmic change?” It went from like 30% to like 70% or something in this minor model update. So it’s also very hard to keep track of all of these things, but now I look more favorably at GPT-5.2’s long context. So it’s just kind of like a never-ending battle to actually get to testing this.

> **译**：Nathan Lambert：关于长上下文这点，我以前也是 Gemini 的用户，但 GPT-5.2 的发布博客展示了极其夸张的长上下文评分，很多人当时都在想：“他们是不是刚刚弄出了什么算法上的改动？”在这个小幅更新的模型中，它直接从大约 30% 飙升到了 70% 左右。所以要追踪所有这些变化其实非常困难，不过现在我对 GPT-5.2 的长上下文有了更好的印象。所以这有点像是一场永无止境、只为去真正测试它们的拉锯战。

**Lex Fridman** [00:19:57](https://www.youtube.com/watch?v=EV7WhVT270Q&t=1197s)：Well, it’s interesting that none of us talked about the Chinese models from a user perspective. What does that say? Does that mean the Chinese models are not as good, or does that mean we’re just very biased and US-focused?

> **译**：Lex Fridman：嗯，有趣的是，我们从用户的角度出发，竟然没有一个人提到中国的模型。这说明了什么？这是否意味着中国的模型不够好，还是说我们只是带着很强的偏见且过于关注美国？

**Sebastian Raschka** [00:20:11](https://www.youtube.com/watch?v=EV7WhVT270Q&t=1211s)：I do think that’s currently the discrepancy between the model and the platform. I think the open models are more known for the open weights, not their platform yet.

> **译**：Sebastian Raschka：我的确认为这体现了目前模型和平台之间的差异。我认为开源模型以开源权重闻名，而不是它们的平台。

**Nathan Lambert** [00:20:21](https://www.youtube.com/watch?v=EV7WhVT270Q&t=1221s)：There are also a lot of companies that are willing to sell you open-model inference at a very low cost. I think, like OpenRouter, it’s easy to look at multi-model things. You can run DeepSeek on Perplexity. I think all of us sitting here are like, “We use OpenAI GPT-5 Pro consistently.” We’re all willing to pay for the marginal—

> **译**：Nathan Lambert：也有很多公司愿意以非常低的成本向你出售开源模型的推理服务。比如像 OpenRouter，查看多模型服务变得很方便。你可以在 Perplexity 上运行 DeepSeek。我想在座的我们都觉得：“我们一直在稳定使用 OpenAI GPT-5 Pro。”我们都愿意为微小的……

[00:20:39](https://www.youtube.com/watch?v=EV7WhVT270Q&t=1239s) …intelligence gain. And these models from the US are better in terms of the outputs. I think the question is, will they stay better for this year and for years going forward? But so long as they’re better, I’m going to pay for them. I think there’s also analysis that shows that the way the Chinese models are served—which you could argue is due to export controls or not—is that they use fewer GPUs per replica, which makes them slower and leads to different errors. It’s about speed and intelligence.

> **译**：……智能提升付费。而且美国的这些模型在输出结果方面更好。问题在于，今年以及未来几年它们还能保持领先吗？但只要它们更好，我就会为它们付费。我想也有分析表明，中国模型提供服务的方式——你可以认为这是由于出口管制与否导致的——是它们在每个副本上使用的 GPU 更少，这使得它们速度更慢，并导致了不同的错误。关键在于速度和智能。

[00:21:09](https://www.youtube.com/watch?v=EV7WhVT270Q&t=1269s) If these things are in your favor as a user, I think in the US a lot of users will go for this. I think that is one thing that will spur these Chinese companies to want to compete in other ways, whether it’s free or substantially lower costs, or it’ll breed creativity in terms of offerings, which is good for the ecosystem. But I just think the simple thing is the US models are currently better, and we use them. I tried these other open models, and I’m like, “Fun, but I’m not gonna… I don’t go back to it.”

> **译**：如果这些方面对你作为用户来说很有利，我认为在美国会有很多用户选择这一边。我认为这是一件会激励中国公司以其他方式进行竞争的事情，无论是通过免费还是大幅降低成本，抑或是催生出产品供给方面的创新，这对整个生态系统来说是件好事。但我认为简单来说就是，美国的模型目前更好，而我们也正在使用它们。我尝试过其他这些开源模型，然后我的感觉是：“挺有意思的，但我不会……我不会再回头用了。”

## Best AI for coding

**Lex Fridman** [00:21:38](https://www.youtube.com/watch?v=EV7WhVT270Q&t=1298s)：We didn’t really mention programming. That’s another use case that a lot of people deeply care about. I use basically half-and-half Cursor and Claude Code, because I find them to be fundamentally different experiences and both useful. You program quite a bit— …so what do you use? What’s the current vibe?

> **译**：Lex Fridman：我们还没怎么提到编程。这是另一个许多人非常关心的用例。我基本上是一半一半地混用 Cursor 和 Claude Code，因为我发现它们的底层体验截然不同，而且都很有用。你编程也挺多的……那你用什么？目前的整体感觉/偏好是什么？

**Sebastian Raschka** [00:21:59](https://www.youtube.com/watch?v=EV7WhVT270Q&t=1319s)：So, I use the Codeium plugin for VS Code. You know, it’s very convenient. It’s just a plugin, and then it’s a chat interface that has access to your repository. I know that Claude Code is a bit different. It is a bit more agentic. It touches more things; it does the whole project for you. I’m not quite there yet where I’m comfortable with that because maybe I’m a control freak, but I still like to see what’s going on. Codeium is the sweet spot for me right now where it is helping me, but it is not taking over completely.

> **译**：Sebastian Raschka：所以，我用的是 VS Code 的 Codeium 插件。你知道，这非常方便。它只是一个插件，然后是一个能够访问你的代码库的聊天界面。我知道 Claude Code 有点不同。它更具代理性。它涉及更多的事情；它会为你搞定整个项目。我还没完全适应那种程度，因为可能我是个控制狂吧，但我还是喜欢看看发生了什么。对我来说，Codeium 目前是个完美的平衡点，它能帮到我，但又不会完全接管。

**Lex Fridman** [00:22:29](https://www.youtube.com/watch?v=EV7WhVT270Q&t=1349s)：I should mention, one of the reasons I do use Claude Code is to build the skill of programming with English. I mean, the experience is fundamentally different. As opposed to micromanaging the details of the generation and looking at the diff—which you can in Cursor if that’s the IDE you use—you are understanding the code deeply as you progress, versus just thinking in this design space and guiding it at a macro level. I think that is another way of thinking about the programming process. Also, Claude Code just seems to be a better utilization of Claude Opus 4.5.

> **译**：Lex Fridman：我得提一下，我使用 Claude Code 的原因之一，是为了培养用英语编程的技能。我的意思是，这种体验有着根本的不同。与微观管理生成的细节并查看 diff（如果你用的 IDE 是 Cursor，你可以在那里这样做）不同，随着进展，你可以深入理解代码，而不是仅仅在这个设计空间中思考并在宏观层面上引导它。我认为这是思考编程过程的另一种方式。而且，Claude Code 似乎也更好地利用了 Claude Opus 4.5。

**Nathan Lambert** [00:23:18](https://www.youtube.com/watch?v=EV7WhVT270Q&t=1398s)：It’s a good side-by-side for people to do. You can have Claude Code open, you can have Cursor open, you can have VS Code open, and you can select the same models on all of them— …and ask questions, and it’s very interesting. Claude Code is way better in that domain. It’s remarkable.

> **译**：Nathan Lambert：对大家来说，这是一个很好的横向对比方式。你可以同时打开 Claude Code、Cursor、VS Code，然后在所有这些工具中选择相同的模型——……然后提问，这非常有趣。Claude Code 在那个领域要好得多。这太惊人了。

**Lex Fridman** [00:23:32](https://www.youtube.com/watch?v=EV7WhVT270Q&t=1412s)：All right, we should say that both of you are legit on multiple fronts: researchers, programmers, educators, and on the book front, too. Nathan, at some point soon, hopefully has an RLHF book coming out.

> **译**：Lex Fridman：好吧，我们得说，你们两个在多个方面都是名副其实的大牛：研究员、程序员、教育工作者，在出书方面也是如此。Nathan 也许很快就会有一本关于 RLHF 的书问世。

**Nathan Lambert** [00:23:50](https://www.youtube.com/watch?v=EV7WhVT270Q&t=1430s)：It’s available for preorder, and there’s a full digital preprint. I’m just making it pretty and better organized for the physical thing, which is a lot of why I do it—it’s fun to create things that you think are excellent in physical form when so much of our life is digital.

> **译**：Nathan Lambert：这本书已经可以预购了，并且有完整的数字预印版。我只是在把它做得更漂亮、排版更整洁，为实体书做准备，这也是我做这件事的很大一部分动力——当我们的生活有太多数字化内容时，能创造出你认为在实体形式上也很棒的东西，是一件很有趣的事。

**Lex Fridman** [00:24:05](https://www.youtube.com/watch?v=EV7WhVT270Q&t=1445s)：I should say, going to Perplexity here, Sebastian Raschka is a machine learning researcher and author known for several influential books. A couple that I wanted to mention—and a book I highly recommend—is Build a Large Language Model From Scratch, and the new one, Build a Reasoning Model From Scratch. I’m really excited about that. Building stuff from scratch is one of the most powerful ways of learning.

> **译**：Lex Fridman：顺便提一下 Perplexity 搜到的信息，Sebastian Raschka 是一位机器学习研究员兼作家，以几本颇具影响力的书而闻名。我想提的其中几本——也是我极力推荐的书——是《从头构建大型语言模型》（Build a Large Language Model From Scratch），以及新书《从头构建推理模型》（Build a Reasoning Model From Scratch）。我对此感到非常兴奋。从头构建东西是最高效的学习方式之一。

**Sebastian Raschka** [00:24:27](https://www.youtube.com/watch?v=EV7WhVT270Q&t=1467s)：Honestly, building an LLM from scratch is a lot of fun and a lot to learn. Like you said, it’s probably the best way to learn how something really works, because you can look at figures, but figures can have mistakes. You can look at conceptual explanations, but you might misunderstand them. But if there is code and the code works, you know it’s correct. There’s no misunderstanding; it’s precise. Otherwise, it wouldn’t work. I think that’s the beauty behind coding. It doesn’t lie. It’s math, basically. Even with math, you can have mistakes in a book you would never notice because you aren’t running the math while reading, so you can’t verify it. And with code, what’s nice is you can verify it.

> **译**：Sebastian Raschka：说实话，从头构建一个大模型不仅乐趣十足，还能学到很多东西。就像你说的，这可能是了解某个东西真正运作原理的最佳方式，因为你可以看图表，但图表可能会有错误。你可以看概念解释，但也可能会误解。但如果有代码，而且代码能运行，你就知道它是正确的。不会有误解；它是精确的。否则它就无法运行。我认为这就是编程的美妙之处。它不会说谎。它基本上就是数学。即使是数学，书里也可能会有你永远注意不到的错误，因为你在阅读时并没有运行数学代码，所以无法验证。而代码的好处在于，你可以验证它。

**Lex Fridman** [00:25:09](https://www.youtube.com/watch?v=EV7WhVT270Q&t=1509s)：Yeah, I agree with you about the Build a Large Language Model From Scratch book. It’s nice to tune out everything else, the internet and so on, and just focus on the book. But, you know, compared to history books, it’s just less lonely somehow. It’s really more fun. For example, on the programming front, I think it’s genuinely more fun to program with an LLM. And I think it’s genuinely more fun to read with an LLM. But you’re right. This distraction should be minimized. So you use the LLM to basically enrich the experience, maybe add more context. Maybe I just… the rate of ‘aha’ moments for me on a small scale is really high with LLMs.

> **译**：Lex Fridman：是的，关于《从头构建大型语言模型》这本书，我非常赞同你的看法。屏蔽掉其他所有东西（比如互联网等），只专注于这本书，感觉真的很棒。而且，你知道，与历史书相比，它在某种程度上没那么孤独。真的更有趣。例如，在编程方面，我认为用 LLM 编程真的更有趣。我认为用 LLM 阅读也真的更有趣。但你是对的。这种分心应该被最小化。所以你用 LLM 基本上是为了丰富体验，也许是增加更多背景信息。也许我只是……用 LLM 获得“啊哈”灵光一现时刻的频率在小范围内真的很高。

**Sebastian Raschka** [00:25:54](https://www.youtube.com/watch?v=EV7WhVT270Q&t=1554s)：100%. I also want to correct myself: I’m not suggesting not to use LLMs. I suggest doing it in multiple passes. Like, one pass just offline, focus mode, and then after that… I mean, I also take notes, but I try to resist the urge to immediately look things up. I do a second pass. For me, it’s just more structured this way and I get less… I mean, sometimes things are answered in the chapter, but also it just helps to let it sink in and think about it. Other people have different preferences. I would highly recommend using LLMs when reading books. For me, it’s just not the first thing to do; it’s the second pass.

> **译**：Sebastian Raschka：百分之百。我也想纠正一下自己：我并不是建议不要使用 LLM。我建议分多个阶段进行。比如，第一阶段纯粹离线，进入专注模式，在那之后……我的意思是，我也会记笔记，但我会尽量克制立即去查资料的冲动。我会有第二个阶段。对我来说，这样更有条理，我受到的干扰也更少……我的意思是，有些问题在章节里后面自然会解答，但让它沉淀并思考一下也很有帮助。其他人有不同的偏好。我强烈建议在阅读书籍时使用 LLM。对我就而言，它不是第一步要做的事；而是第二阶段。

**Lex Fridman** [00:26:29](https://www.youtube.com/watch?v=EV7WhVT270Q&t=1589s)：By way of recommendation, I do the opposite. I like to use the LLM at the beginning— …to lay out the full context of what is this world that I’m now stepping into. But I try to avoid clicking out of the LLM into the world of Twitter and blogs because then you’re down this rabbit hole. You’re reading somebody’s opinion, there’s a flame war about a particular topic, and all of a sudden you’re now in the realm of the internet and Reddit and so on. But if you’re purely letting the LLM give you the context of why this matters, what are the big picture ideas… sometimes books themselves are good at doing that, but not always.

> **译**：Lex Fridman：作为推荐，我恰好相反。我喜欢在一开始就使用 LLM——……来梳理我即将涉足的这个世界的完整上下文。但我尽量避免从 LLM 中点出去，进入推特和博客的世界，因为那样你就会陷入无底洞。你在读别人的观点，某个特定话题正吵得不可开交，突然之间你就落入了互联网和红迪网（Reddit）等的世界。但是，如果你纯粹让 LLM 给你提供背景信息，告诉你为什么这很重要、宏大的宏观理念是什么……有时书籍本身擅长做到这一点，但并不总是如此。

**Nathan Lambert** [00:27:12](https://www.youtube.com/watch?v=EV7WhVT270Q&t=1632s)：This is why I like the ChatGPT app, because it gives the AI a home in your computer where you can focus on it, rather than just being another tab in my mess of internet options. And I think Claude Code in particular does a good job of making that a joy, where it seems very engaging as a product design to be an interface that your AI will then go out into the world. There’s something very intangible between it and Codex; it just feels warm and engaging, whereas Codex from OpenAI can often be as good but it just feels a little bit rough around the edges.

> **译**：Nathan Lambert：这就是为什么我喜欢 ChatGPT 应用，因为它为人工智能在你的计算机里提供了一个专属家园，你可以专注于它，而不是成为我一团糟的网页标签中的另一个。而且我认为 Claude Code 在这一点上做得特别好，让人感觉使用起来是一种享受，从产品设计来看，它作为一个界面非常吸引人，你的 AI 随后会走入现实世界。它和 Codex 之间有一种非常难以言喻的区别；它就是让人觉得温暖且引人入胜，而 OpenAI 的 Codex 往往虽然同样优秀，但总觉得细节上有点粗糙。

[00:27:45](https://www.youtube.com/watch?v=EV7WhVT270Q&t=1665s) Whereas Claude Code makes it fun to build things, particularly from scratch where you trust that it’ll make something. Obviously this is good for websites and refreshing tooling, which I use it for, or data analysis. On my blog, we scrape Hugging Face so we keep the download numbers for every dataset and model over time now. Claude was just like, “Yeah, I’ve made use of that data, no problem.” And I was like, “That would’ve taken me days.” And then I have enough situational awareness to be like, “Okay, these trends obviously make sense,” and you can check things. But that’s just a wonderful interface where you can have an intermediary and not have to do the awful low-level work that you would have to do to maintain different web projects.

> **译**：相比之下，Claude Code 让构建东西变得很有趣，特别是从头开始构建时，你可以信任它能做出成果。显然，这对于我用来处理的网站、更新工具或数据分析都非常棒。在我的博客上，我们会抓取 Hugging Face 的数据，以便随着时间推移保留每个数据集和模型的下载量。Claude 的表现就像是：“没问题，我已经用上这些数据了。” 而我想：“这要花掉我好几天时间呢。” 然后我具备足够的态势感知能力，能够判断：“好吧，这些趋势显然说得通，”并且你可以进行检查。但这就是一个绝妙的界面，你可以拥有一个中介，而不必去做那些维护不同网页项目所必须经历的、糟糕的底层工作。

## Open Source vs Closed Source LLMs

**Lex Fridman** [00:28:29](https://www.youtube.com/watch?v=EV7WhVT270Q&t=1709s)：All right. So we just talked about a bunch of the closed-weight models. Let’s talk about the open ones. Tell me about the landscape of open LLM models. Which are interesting ones? Which stand out to you and why? We already mentioned DeepSeek.

> **译**：Lex Fridman：好的。我们刚刚聊了一堆闭源权重模型。接下来我们聊聊开源模型。跟我讲讲开源大模型格局吧。有哪些有趣的？有哪些脱颖而出？为什么？我们刚才已经提到 DeepSeek 了。

**Nathan Lambert** [00:28:44](https://www.youtube.com/watch?v=EV7WhVT270Q&t=1724s)：Do you wanna see how many we can name off the top of our head?

> **译**：Nathan Lambert：你想看看我们凭记忆能说出多少个吗？

**Lex Fridman** [00:28:47](https://www.youtube.com/watch?v=EV7WhVT270Q&t=1727s)：Yeah, yeah. Without looking at notes.

> **译**：Lex Fridman：对，对。不看笔记。

**Nathan Lambert** [00:28:48](https://www.youtube.com/watch?v=EV7WhVT270Q&t=1728s)：DeepSeek, Kimi, MiniMax, Z.ai, Antlang. We’re just going Chinese.

> **译**：Nathan Lambert：DeepSeek、阶跃星辰（Kimi/MiniMax 等，按原意或直接音译），MiniMax、零一万物（Z.ai）、Antlang。我们全冲中国阵营去了。

**Sebastian Raschka** [00:28:57](https://www.youtube.com/watch?v=EV7WhVT270Q&t=1737s)：Let’s throw in Mistral AI, Gemma— …gpt-oss, the open source model by OpenAI. Actually, NVIDIA had a really cool one, Nemotron 3. There’s a lot of stuff, especially at the end of the year. Qwen might be the one—

> **译**：Sebastian Raschka：再加上 Mistral AI、Gemma——……gpt-oss，OpenAI 的开源模型。其实，NVIDIA 有一个非常酷的模型，叫做 Nemotron 3。有很多产品，特别是在年底的时候。Qwen 也许是那个——

**Nathan Lambert** [00:29:12](https://www.youtube.com/watch?v=EV7WhVT270Q&t=1752s)：Oh, yeah. Qwen was the obvious name I was gonna say. I was trying to get through… you can get at least 10 Chinese and at least 10 Western. I mean, OpenAI released their first open model—

> **译**：Nathan Lambert：哦，对。Qwen 是我本来就要说的显而易见的那个名字。我刚才在努力凑……你至少能说出 10 个中国模型和 10 个西方模型。我的意思是，OpenAI 发布了他们的第一个开源模型——

**Sebastian Raschka** [00:29:21](https://www.youtube.com/watch?v=EV7WhVT270Q&t=1761s)：A long time ago.

> **译**：Sebastian Raschka：很久以前了。

**Nathan Lambert** [00:29:22](https://www.youtube.com/watch?v=EV7WhVT270Q&t=1762s)：…since GPT-2. When I was writing about OpenAI’s open model release, people were like, “Don’t forget about GPT-2,” which I thought was really funny because it’s just such a different time. But gpt-oss is actually a very strong model and does some things that the other models don’t do very well. Selfishly, I’ll promote a bunch of Western companies; both in the US and Europe have these fully open models. I work at the Allen Institute for AI where we’ve been building OLMo, which releases data and code and all of this. And now we have actual competition for people that are trying to release everything so that other people can train these models.

> **译**：Nathan Lambert：……自 GPT-2 以来。当我撰写关于 OpenAI 开放模型发布的文章时，人们说：“别忘了 GPT-2，”我觉得这非常搞笑，因为那是完全不同的时代。但 gpt-oss 实际上是一个非常强大模型，它能做一些其他模型做得不太好的事情。出于私心，我会宣传一堆西方公司；美国和欧洲都有这些完全开源的模型。我在艾伦人工智能研究所（Allen Institute for AI）工作，我们一直在构建 OLMo，它会发布数据、代码以及所有这些内容。现在，对于那些试图发布一切以便其他人能够训练这些模型的人来说，我们有了真正的竞争。

[00:29:57](https://www.youtube.com/watch?v=EV7WhVT270Q&t=1797s) So there’s the Institute for Foundation Models/LM360, which has had their K2 models of various types. Apertus is a Swiss research consortium. Hugging Face has SmolLM, which is very popular. And NVIDIA’s Nemotron has started releasing data as well. And then Stanford’s Marine Community Project, which is kind of making it so there’s a pipeline for people to open a GitHub issue and implement a new idea and then have it run in a stable language modeling stack. So this space, that list was way smaller in 2024-

> **译**：所以有基础模型研究所 / LM360，它拥有各种类型的 K2 模型。Apertus 是一个瑞士研究联盟。Hugging Face 推出了备受欢迎的 SmolLM。NVIDIA 的 Nemotron 也开始发布数据。还有斯坦福大学的 Marine Community Project，它相当于建立了一个流水线，让人能够提交 GitHub Issue 并实现新想法，然后将其运行在稳定的语言建模技术栈中。所以这个领域，那个名单在 2024 年要小得多——

[00:30:31](https://www.youtube.com/watch?v=EV7WhVT270Q&t=1831s) … so I think it was just AI2. So that’s a great thing for more people to get involved and to understand language models, which doesn’t really have a Chinese company that is an analog. While I’m talking, I’ll say that the Chinese open language models tend to be much bigger and that gives them this higher peak performance as MoEs, whereas a lot of these things that we like a lot, whether it was Gemma or Nemotron, have tended to be smaller models from the US, which is starting to change. Mistral Large 3 came out, which was a giant MoE model, very similar to DeepSeek architecture in December. And then a startup, Reka AI, and both Nemotron have… Nemotron and NVIDIA have teased MoE models way bigger than 100 billion parameters-

> **译**：……所以我认为当时只有 AI2。因此，对于更多人参与进来并理解语言模型来说，这是一件大好事，而中国公司中并没有真正完全对应的同类产品。在我说话的同时，我想说中国的开源语言模型往往更大，这赋予了它们作为 MoE（混合专家模型）更高的峰值性能，而我们非常喜欢很多模型（无论是 Gemma 还是 Nemotron）往往是来自美国的较小模型，这种情况正开始改变。Mistral Large 3 发布了，这是一个巨大的 MoE 模型，与去年 12 月的 DeepSeek 架构非常相似。然后是一家初创公司 Reka AI，以及 Nemotron……Nemotron 和 NVIDIA 透露了参数规模远超 1000 亿的 MoE 模型——

[00:31:16](https://www.youtube.com/watch?v=EV7WhVT270Q&t=1876s) … in the 400 billion parameter range coming in this Q1 2026 timeline. So I think this kind of balance is set to change this year in terms of what people are using the Chinese versus US open models for, which I’m personally going to be very excited to watch.

> **译**：……参数量在 4000 亿左右的规模将在 2026 年第一季度这一时间段推出。所以我认为，就人们将中国与美国开源模型用于何处而言，这种平衡态势将在今年发生变化，对此我个人感到非常期待。

**Lex Fridman** [00:31:32](https://www.youtube.com/watch?v=EV7WhVT270Q&t=1892s)：First of all, huge props for being able to name so many of these. Did you actually name LLaMA?

> **译**：Lex Fridman：首先，能说出这么多名字，真是太厉害了。你刚才其实说出 LLaMA 了吗？

**Nathan Lambert** [00:31:38](https://www.youtube.com/watch?v=EV7WhVT270Q&t=1898s)：No.

> **译**：Nathan Lambert：没有。

**Lex Fridman** [00:31:39](https://www.youtube.com/watch?v=EV7WhVT270Q&t=1899s)：I feel like …

> **译**：Lex Fridman：我感觉……

**Nathan Lambert** [00:31:40](https://www.youtube.com/watch?v=EV7WhVT270Q&t=1900s)：RIP.

> **译**：Nathan Lambert：安息吧（RIP）。

**Sebastian Raschka** [00:31:41](https://www.youtube.com/watch?v=EV7WhVT270Q&t=1901s)：This was not on purpose.

> **译**：Sebastian Raschka：这不是故意说的。

**Lex Fridman** [00:31:43](https://www.youtube.com/watch?v=EV7WhVT270Q&t=1903s)：RIP LLaMA. All right. Can you mention what are some interesting models that stand out? You mentioned Qwen 3 is obviously a standout.

> **译**：Lex Fridman：安息吧，LLaMA。好的。你能提一下有哪些脱颖而出的有趣模型吗？你提到 Qwen 3 显然是一个亮点。

**Sebastian Raschka** [00:31:51](https://www.youtube.com/watch?v=EV7WhVT270Q&t=1911s)：So I would say the year’s almost book-ended by DeepSeek-V3 and DeepSeek R1. And then on the other hand, in December, DeepSeek-V3.2. Because what I like about those is they always have an interesting architecture tweak- … that others don’t have. But otherwise, if you want to go with the familiar but really good performance, Qwen 3 and, like Nathan said, also gpt-oss. And I think with gpt-oss, what’s interesting about it is it’s kind of the first open-weight model that was really trained with tool use in mind, which I do think is a bit of a paradigm shift where the ecosystem was not quite ready for it. So with tool use, I mean that the LLM is able to do a web search or call a Python interpreter.

> **译**：Sebastian Raschka：所以我可以说，这一年几乎是由 DeepSeek-V3 和 DeepSeek R1 贯穿首尾的。另一方面，在 12 月份还有 DeepSeek-V3.2。因为我喜欢这些模型的原因是，它们总有一些其他模型没有的有趣架构调整。但除此之外，如果你想追求熟悉但性能确实非常出色的模型，那就是 Qwen 3，就像 Nathan 说的，还有 gpt-oss。我认为对于 gpt-oss，有趣的是它是第一个真正以工具调用（tool use）为核心进行训练的开放权重模型，这确实算得上是一种范式转变，而生态系统当时对此尚未完全准备好。所以我所说的工具调用，是指 LLM 能够进行网络搜索或调用 Python 解释器。

[00:32:33](https://www.youtube.com/watch?v=EV7WhVT270Q&t=1953s) And I do think it’s a standout because it’s a huge unlock. One of the most common complaints about LLMs is, for example, hallucinations, right? And so, in my opinion, one of the best ways to solve hallucinations is to not try to always remember information or make things up. For math, why not use a calculator app or Python?

> **译**：而且我确实认为它是一个亮点，因为它带来了巨大的突破。关于 LLM 最常见的抱怨之一，例如幻觉，对吧？所以在我的看法中，解决幻觉最好的方法之一，就是不要总是试图去凭记忆回忆信息或者凭空捏造。对于数学来说，为什么不使用计算器应用或 Python 呢？

[00:32:54](https://www.youtube.com/watch?v=EV7WhVT270Q&t=1974s) If I ask the LLM, “Who won the soccer World Cup in 1998?” instead of just trying to memorize, it could go do a search. I think mostly it’s usually still a Google search. So ChatGPT and gpt-oss, they would do a tool call to Google, maybe find the FIFA website, and find that it was France. It would get you that information reliably instead of just trying to memorize it. So I think it’s a huge unlock which right now is not fully utilized yet by the open-weight ecosystem. A lot of people don’t use tool call modes because I think it’s a trust thing. You don’t want to run this on your computer where it has access to tools and could wipe your hard drive, so you want to containerize that. But I do think that is a really important step for the upcoming years to have this ability.

> **译**：如果我问 LLM：“谁赢得了 1998 年足球世界杯？”它不需要死记硬背，而是可以去进行搜索。我想通常它仍然主要是一次谷歌搜索。因此，ChatGPT 和 gpt-oss 会对谷歌进行工具调用，也许能找到国际足联（FIFA）的网站，并查明是法国队。它会可靠地为你获取该信息，而不是仅仅试图去死记硬背。所以我认为这是一个巨大的突破，而目前开源权重生态系统尚未完全充分利用这一点。很多人不使用工具调用模式，因为我认为这是一个信任问题。你不希望在你的电脑上运行这个能访问工具并可能擦除你硬盘的模型，所以你想把它容器化。但我确实认为，在未来几年里，具备这种能力是非常重要的一步。

**Lex Fridman** [00:33:44](https://www.youtube.com/watch?v=EV7WhVT270Q&t=2024s)：So a few quick things. First of all, thank you for defining what you mean by tool use. I think that’s a great thing to do in general for the concepts we’re talking about, even things as sort of well-established as MOEs. You have to say that means mixture of experts, and you kind of have to build up an intuition for people about what that means, how it’s actually utilized, what are the different flavors. So what does it mean that there’s just such an explosion of open models? What’s your intuition?

> **译**：Lex Fridman：所以有几个简短的问题。首先，谢谢你对工具调用的定义。我认为总的来说，对于我们正在讨论的概念，哪怕是像 MoE 这样相对成熟的概念，这也是一件非常棒的事情。你必须说明这意味着混合专家模型，你必须为人们建立一种直觉，让他们明白这意味着什么、它是如何被实际利用的、有哪些不同的变体。那么，开源模型的这种大爆发到底意味着什么？你的直觉是什么？

**Nathan Lambert** [00:34:13](https://www.youtube.com/watch?v=EV7WhVT270Q&t=2053s)：If you’re releasing an open model, you want people to use it, is the first and foremost thing. And then after that comes things like transparency and trust. I think when you look at China, the biggest reason is that they want people around the world to use these models, and I think a lot of people will not. If you look outside of the US, a lot of people will not pay for software, but they might have computing resources where you can put a model on it and run it. I think there can also be data that you don’t want to send to the cloud. So the number one thing is getting people to use models, use AI, or use your AI that might not be able to do it without having access to the model.

> **译**：Nathan Lambert：首要也是最重要的一点是，如果你发布了一个开源模型，你是希望人们去使用它。紧随其后的才是透明度和信任等因素。我认为当你审视中国时，最主要的原因是他们希望全世界的人都使用这些模型，而我认为很多人不会这么做。如果你把目光投向美国以外，许多人不会为软件付费，但他们可能拥有计算资源，可以在其上部署和运行模型。我认为这也可能涉及到你不想发送到云端的数据。所以首要任务是让人们使用模型、使用人工智能，或者使用那些如果没有模型权限就无法做到这一点的你的 AI。

**Lex Fridman** [00:34:46](https://www.youtube.com/watch?v=EV7WhVT270Q&t=2086s)：I guess we should state explicitly, so we’ve been talking about these Chinese models and open weight models. Oftentimes, the way they’re run is locally. So it’s not like you’re sending your data to China or to whoever developed the model in Silicon Valley.

> **译**：Lex Fridman：我想我们应该明确说明一点，我们一直在讨论这些中国模型和开放权重模型。通常情况下，它们的运行方式是在本地。所以这并不是说你在把数据发送给中国或者硅谷的任何模型开发者。

**Nathan Lambert** [00:35:04](https://www.youtube.com/watch?v=EV7WhVT270Q&t=2104s)：A lot of American startups make money by hosting these models from China and selling them. It’s called selling tokens, which means somebody will call the model to do some piece of work. I think the other reason is for US companies like OpenAI. OpenAI is so GPU deprived; they’re at the limits of the GPUs. Whenever they make a release, they’re always talking about how their GPUs are hurting. And I think in one of these gpt-oss-120b release sessions, Sam Altman said, “Oh, we’re releasing this because we can use your GPUs. We don’t have to use our GPUs and OpenAI can still get distribution out of this,” which is another very real thing, because it doesn’t cost them anything.

> **译**：Nathan Lambert：许多美国初创公司通过托管这些来自中国的模型并将其出售来赚钱。这被称为出售 Token，这意味着某人将调用模型来完成某项工作。我认为另一个原因是像 OpenAI 这样的美国公司。OpenAI 极度缺乏 GPU；他们已经达到了 GPU 的极限。每当他们发布新产品时，他们总是在谈论他们的 GPU 如何吃紧。我想在其中一次 gpt-oss-120b 的发布会上，萨姆·阿尔特曼（Sam Altman）说：“哦，我们发布这个是因为我们可以使用你们的 GPU。我们不必耗用我们自己的 GPU，并且 OpenAI 仍然可以从中获得分发能力，”这也是非常真实的一点，因为这不会花他们任何成本。

**Sebastian Raschka** [00:35:43](https://www.youtube.com/watch?v=EV7WhVT270Q&t=2143s)：And for the user, I think also, I mean, there are users who just use the model locally how they would use ChatGPT. But also for companies, I think it’s a huge unlock to have these models because you can customize them, you can train them, you can add more data post-training, like specialize them into, let’s say, law, medical models, whatever you have. And you mentioned Llama; the appeal of the open weight models from China is that the licenses are even friendlier. I think they are just unrestricted open source licenses, whereas if we use something like Llama or Gemma, there are some strings attached. I think it’s like an upper limit in terms of how many users you have.

> **译**：Sebastian Raschka：而对用户来说，我认为也是这样，我的意思是，有些用户只是像使用 ChatGPT 一样在本地使用该模型。但对于企业来说，拥有这些模型也是一个巨大的突破，因为你可以定制它们、训练它们、在后训练阶段添加更多数据，比如将它们专门化为法律、医疗模型或其他任何领域。你提到了 Llama；中国开源权重模型的吸引力在于它们的许可证甚至更加友好。我认为它们只是不受限制的开源许可证，而如果我们使用像 Llama 或 Gemma 这样的模型，就会附带一些限制条件。我想这类似于用户数量的上限。

[00:36:21](https://www.youtube.com/watch?v=EV7WhVT270Q&t=2181s) And then if you exceed so many million users, you have to report your financial situation to, let’s say, Meta or something like that. And I think while it is a free model, there are strings attached, and people like things where strings are not attached. So I think that’s also one of the reasons besides performance why the open weight models from China are so popular, because you can just use them. There’s no catch in that sense.

> **译**：而且如果你超过了数百万用户，你就得向比如 Meta 之类的大公司报告你的财务状况。我认为虽然这是一个免费模型，但它是附带条件的，而人们喜欢没有附加条件的东西。所以我觉得除了性能之外，这也是中国开源权重模型如此受欢迎的原因之一，因为你可以直接使用它们，从某种意义上说没有任何套路。

**Nathan Lambert** [00:36:46](https://www.youtube.com/watch?v=EV7WhVT270Q&t=2206s)：The ecosystem has gotten better on that front, but mostly downstream of these new providers providing such open licenses. That was funny when you pulled up Perplexity and said, “Kimi K2 Thinking hosted in the US.” Which is an exact example of what we’re talking about where people are sensitive to this. Kimi K2 Thinking is a model that is very popular. People say that has very good creative writing and also in doing some software things. So it’s just these little quirks that people pick up on with different models that they like.

> **译**：Nathan Lambert：生态系统在这方面有所改善，但主要还是顺应了这些新提供商提供如此开放许可证的潮流。当你打开 Perplexity 并说“Kimi K2 Thinking 托管在美国”时，那挺有意思的。这正是我们所讨论的那种现象的例证，人们对这一点很敏感。Kimi K2 Thinking 是一个非常受欢迎的模型。人们说它在创意写作以及一些编程任务上表现非常好。所以，这只是人们在自己喜欢的不同模型中发现的一些小特色。

**Lex Fridman** [00:37:14](https://www.youtube.com/watch?v=EV7WhVT270Q&t=2234s)：What are some interesting ideas that some of these models have explored that you can speak to, like that are particularly interesting to you?

> **译**：Lex Fridman：其中一些模型探索过哪些有趣的创意，是你可以聊聊的，比如你觉得特别有趣的？

**Sebastian Raschka** [00:37:21](https://www.youtube.com/watch?v=EV7WhVT270Q&t=2241s)：Maybe we can go chronologically. I mean, there was, of course, DeepSeek R1 that came out in January of 2025. However, this was based on DeepSeek-V3, which came out the year before in December 2024. There are multiple things on the architecture side. What is fascinating is you can still—I mean, that’s what I do with my from-scratch coding projects—you can still start with GPT-2, and you can add things to that model to make it into this other model. So it’s all still kind of like the same lineage. There is a very close relationship between those. But top of my head, DeepSeek, what was unique there is the Mixture of Experts. I mean, they were not inventing Mixture of Experts.

> **译**：Sebastian Raschka：也许我们可以按时间顺序来谈。我的意思是，当然有 2025 年 1 月发布的 DeepSeek R1。然而，这是基于前一年（2024 年 12 月）发布的 DeepSeek-V3 的。在架构方面有很多事情。迷人的地方在于你仍然可以——我的意思是，这就是我在我的从零开始编程项目中所做的——你仍然可以从 GPT-2 开始，然后向该模型添加东西，使其变成另一个模型。所以它们在某种程度上其实都属于同一个宗系。它们之间有着非常紧密的联系。但就我脑海中浮现的而言，DeepSeek 的独特之处在于混合专家模型（MoE）。我的意思是，他们并没有发明混合专家模型。

[00:38:00](https://www.youtube.com/watch?v=EV7WhVT270Q&t=2280s) We can maybe talk a bit more about what Mixture of Experts means. But just to list these things first before we dive into detail: Mixture of Experts, but then they also had multi-head latent attention, which is a tweak to the attention mechanism. This was, I would say in 2025, the main distinguishing factor between these open weight models: different tweaks to make inference or KV cache size more economical. We can also define KV cache in a few moments. But it makes it more economical to have long context, to shrink the KV cache size. So what are tweaks that we can do? Most of them focused on the attention mechanism. There is multi-head latent attention in DeepSeek; there is group query attention, which is still very popular.

> **译**：也许我们可以多聊聊混合专家模型意味着什么。但为了在深入细节之前先列举这些内容：混合专家模型，然后他们还有多头潜在注意力（MLA），这是对注意力机制的一种调整。我要说的是，这是 2025 年这些开源权重模型的主要区分因素：通过不同的调整，使推理或 KV 缓存大小更加经济。我们也可以在稍后定义 KV 缓存。但这使得拥有长上下文、缩短 KV 缓存大小变得更加经济。那么我们可以做哪些调整呢？它们大多数都专注于注意力机制。DeepSeek 中有多头潜在注意力；还有分组查询注意力（GQA），它至今仍然非常受欢迎。

[00:38:44](https://www.youtube.com/watch?v=EV7WhVT270Q&t=2324s) It’s not invented by any of those models; it goes back a few years. But that would be the other option. Sliding window attention, I think OLMo 3 uses it if I remember correctly. So there are these different tweaks that make the models different. Otherwise, I put them all together in an article once where I just compared them; they are surprisingly similar. It’s just different numbers in terms of how many repetitions of the transformer block you have in the center and just little knobs that people tune. But what’s so nice about it is it works no matter what. You can tweak things, you can move the normalization layers around to get some performance gains.

> **译**：它并不是由这些模型中任何一个发明的；它可以追溯到几年以前。但这会是另一种选择。滑动窗口注意力，如果我没记错的话，OLMo 3 使用了它。所以有这些不同的调整使模型变得不同。除此之外，我曾经在一篇文章中把它们放在一起进行了比较，它们惊人地相似。这只是在中心拥有的 transformer 块重复次数上的不同数字，以及人们调整的一些小旋钮。但它好在无论如何都能行得通。你可以进行调整，可以移动归一化层来获得一些性能提升。

[00:39:23](https://www.youtube.com/watch?v=EV7WhVT270Q&t=2363s) And OLMo is always very good in ablation studies, showing what it actually does to the model if you move something around. Ablation studies: does it make it better or worse? But there are so many ways you can implement a transformer and make it still work. The big ideas that are still prevalent are Mixture of Experts, multi-head latent attention, sliding window attention, and group query attention. And then at the end of the year, we saw a focus on making the attention mechanism scale linearly with inference token prediction. So there was Qwen3-neXt, for example, which added a gated delta net. It’s inspired by state space models, where you have a fixed state that you keep updating. But it makes essentially this attention cheaper, or it replaces attention with a cheaper operation.

> **译**：并且 OLMo 在消融研究中总是表现得非常好，展示了如果你移动了某个东西，它对模型实际会产生什么影响。消融研究：它是让模型变得更好还是更差？但实现 transformer 并让它继续工作的方法有那么多。目前依然普遍存在的宏大理念是：混合专家模型、多头潜在注意力、滑动窗口注意力和分组查询注意力。然后在年底，我们看到了一个焦点，即让注意力机制随着推理 token 预测呈线性扩展。例如，有 Qwen3-neXt，它添加了一个门控 delta 网（gated delta net）。它的灵感来自状态空间模型，其中你有一个持续更新的固定模型状态。但它本质上使这种注意力变得更便宜，或者用更便宜的操作替代了注意力。

## Transformers: Evolution of LLMs since 2019

**Lex Fridman** [00:40:08](https://www.youtube.com/watch?v=EV7WhVT270Q&t=2408s)：And it may be useful to step back and talk about transformer architecture in general.

> **译**：Lex Fridman：退一步来谈谈总体上的 transformer 架构，这可能会很有用。

**Sebastian Raschka** [00:40:13](https://www.youtube.com/watch?v=EV7WhVT270Q&t=2413s)：Yeah, so maybe we should start with GPT-2 architecture, the transformer that was derived from the “Attention Is All You Need” paper.

> **译**：Sebastian Raschka：好的，所以也许我们应该从 GPT-2 架构开始，这个 transformer 是从《Attention Is All You Need》这篇论文中衍生出来的。

[00:40:21](https://www.youtube.com/watch?v=EV7WhVT270Q&t=2421s) So the “Attention Is All You Need” paper had a transformer architecture that had two parts: an encoder and a decoder. And GPT went with just focusing in on the decoder part. It is essentially still a neural network and it has this attention mechanism inside. And you predict one token at a time. You pass it through an embedding layer. There’s the transformer block. The transformer block has attention modules and a fully connected layer. And there are some normalization layers in between. But it’s essentially neural network layers with this attention mechanism. So coming from GPT-2 when we move on to gpt-oss-120b, there is, for example, the Mixture of Experts layer. It’s not invented by GPT-OSS; it’s a few years old.

> **译**：所以《Attention Is All You Need》这篇论文中的 transformer 架构包含两个部分：编码器和解码器。而 GPT 则专注于解码器部分。它本质上仍然是一个神经网络，并且内部有这个注意力机制。你每次预测一个 token。你把它通过一个嵌入层。然后是 transformer 块。transformer 块拥有注意力模块和一个全连接层。中间还有一些归一化层。但它本质上就是带有这种注意力机制的神经网络层。因此，从 GPT-2 转换到 gpt-oss-120b 时，例如，就有了混合专家层。它不是由 GPT-OSS 发明的；它已经有几年历史了。

[00:41:04](https://www.youtube.com/watch?v=EV7WhVT270Q&t=2464s) But it is essentially a tweak to make the model larger without consuming more compute in each forward pass. So there is this fully connected layer, and if listeners are familiar with multi-layer perceptrons, you can think of a mini multi-layer perceptron, a fully connected neural network layer inside the transformer. And it’s very expensive because it’s fully connected. If you have a thousand inputs and a thousand outputs, that’s like a million connections. And it’s a very expensive part in this transformer. And the idea is to kind of expand that into multiple feedforward networks. So instead of having one, let’s say you have 256, but you don’t use all of them at the same time.

> **译**：但它本质上是一种调整，旨在使模型更大，而不会在每次前向传递中消耗更多计算量。所以这里有这个全连接层，如果听众熟悉多层感知机，你可以把它想象成 transformer 内部的一个迷你多层感知机、一个全连接神经网络层。而且它非常昂贵，因为它是全连接的。如果你有一千个输入和一千个输出，那就像是一百万个连接。这是 transformer 中非常昂贵的一部分。其想法是将其实扩展为多个前馈网络。所以，假设你不用一个，而是有 256 个，但你不会同时使用所有这些网络。

[00:41:49](https://www.youtube.com/watch?v=EV7WhVT270Q&t=2509s) So you now have a router that says, “Okay, based on this input token, it would be useful to use this fully connected network.” And in that context, it’s called an expert. So a Mixture of Experts means you have multiple experts. And depending on what your input is—let’s say it’s more math-heavy—it would use different experts compared to, let’s say, translating input text from English to Spanish. It would maybe consult different experts. It’s not as clear-cut to say, “Okay, this is only an expert for math and this for Spanish.” It’s a bit more fuzzy. But the idea is essentially that you pack more knowledge into the network, but not all the knowledge is used all the time.

> **译**：所以你现在有了一个路由器，它说：“好吧，基于这个输入 token，使用这个全连接网络会很有用。”在这种情况下，它被称为专家。因此，混合专家模型意味着你有多个专家。根据你的输入是什么——假设它是更偏向数学的——与比如说将英文文本翻译成西班牙语相比，它会使用不同的专家。它可能会咨询不同的专家。说“好吧，这只是一个数学专家，而这个是西班牙语专家”并不是那么明确。它更模糊一些。但其核心思想本质上是，你将更多知识打包到网络中，但并不是所有知识每时每刻都在被使用。

[00:42:27](https://www.youtube.com/watch?v=EV7WhVT270Q&t=2547s) That would be very wasteful. So yeah, kind of like during the token generation, you are more selective. There’s a router that selects which tokens should go to which expert. It adds more complexity. It’s harder to train. There’s a lot that can go wrong, like collapse and everything. So I think that’s why OLMo 3 still uses dense… I mean, you have, I think, OLMo models with Mixture of Experts, but dense models, where dense means… So also, it’s jargon. There’s a distinction between dense and sparse. So Mixture of Experts is considered sparse because we have a lot of experts, but only a few of them are active. And then dense would be the opposite, where you only have, like, one fully connected module, and it’s always utilized.

> **译**：那将是非常浪费的。所以，是的，有点像在 token 生成过程中，你更具选择性。有一个路由器来选择哪些 token 应该去哪个专家。这增加了复杂性。它更难训练。有很多地方可能会出错，比如坍塌等等。所以我认为这就是为什么 OLMo 3 仍然使用稠密（dense）……我的意思是，如果你有带有混合专家模型的 OLMo 模型，但稠密模型，其中稠密意味着……这也是行话。稠密（dense）和稀疏（sparse）之间是有区别的。因此，混合专家模型被认为是稀疏的，因为我们有很多专家，但其中只有少数是活跃的。而稠密则是相反的，你只有一个全连接模块，并且它始终被利用。

**Lex Fridman** [00:43:08](https://www.youtube.com/watch?v=EV7WhVT270Q&t=2588s)：So maybe this is a good place to also talk about KV cache. But actually, before that, even zooming out, fundamentally, how many new ideas have been implemented from GPT-2 to today? Like, how different really are these architectures?

> **译**：Lex Fridman：所以也许这也是讨论 KV cache 的好地方。但实际上，在此之前，甚至把视野放宽，从根本上讲，从 GPT-2 到今天实现了多少新创意？比如，这些架构实际上有多大不同？

**Sebastian Raschka** [00:43:25](https://www.youtube.com/watch?v=EV7WhVT270Q&t=2605s)：Picture like the Mixture of Experts. The attention mechanism in gpt-oss-120b, that would be the Group Query Attention mechanism. So it’s a slight tweak from multi-head attention to Group Query Attention, so that we have two. I think they replaced LayerNorm by RMSNorm, but it’s just like a different normalization there and not a big change. It’s just like a tweak. The nonlinear activation function—for people familiar with deep neural networks, I mean, it’s the same as changing sigmoid with ReLU. It’s not changing the network fundamentally. It’s just like a tweak. And that’s about it, I would say. It’s not really fundamentally that different. It’s still the same architecture. So you can convert one from one… You can go from one into the other by just adding these changes, basically.

> **译**：Sebastian Raschka：想象一下像专家混合（Mixture of Experts）模型。gpt-oss-120b 中的注意力机制，也就是分组查询注意力（Group Query Attention）机制。所以这只是从多头注意力到分组查询注意力的小幅调整，这样我们就有两个了。我想他们用 RMSNorm 代替了 LayerNorm，但这只是那里的一种不同归一化，并不是什么大改动。它只是一种微调。非线性激活函数——对于熟悉深度神经网络的人来说，我的意思是，这就像把 sigmoid 换成 ReLU 一样。它并没有从根本上改变网络。它只是一种微调。我想大致就是这样。它在本质上并没有真正那么大不同。它仍然是相同的架构。所以你基本上只需添加这些改动，就可以把一个转换为另一个……你可以从一个演变成另一个。

**Lex Fridman** [00:44:09](https://www.youtube.com/watch?v=EV7WhVT270Q&t=2649s)：It fundamentally is still the same architecture.

> **译**：Lex Fridman：从根本上讲，它仍然是相同的架构。

**Sebastian Raschka** [00:44:12](https://www.youtube.com/watch?v=EV7WhVT270Q&t=2652s)：Mm-hmm. Yep. So for example, you mentioned my book earlier. That’s a GPT-2 model in the book because it’s simple and it’s very small, so 124 million parameters approximately. But in the bonus materials, I do have OLMo from scratch, Gemini 3 from scratch, and other types of from-scratch models. And I always start with my GPT-2 model and just, you know, add different components and you get from one to the other. It’s kind of like a lineage in a sense. Yeah.

> **译**：Sebastian Raschka：嗯哼。对的。所以，举个例子，你刚才提到了我的书。书里用的是一个 GPT-2 模型，因为它很简单而且非常小，大约有 1.24 亿个参数。但在附赠材料中，我确实有从头实现的 OLMo、从头实现的 Gemini 3 以及其他类型的从头构建模型。我总是以我的 GPT-2 模型为起点，然后，你知道的，添加不同的组件，你就能从一个过渡到另一个。从某种意义上说，这有点像一种血缘关系。是的。

**Lex Fridman** [00:44:37](https://www.youtube.com/watch?v=EV7WhVT270Q&t=2677s)：Can you build up an intuition for people? Because sort of when you zoom out and look at it, there’s so much rapid advancement in the AI world, and at the same time, fundamentally the architectures have not changed. So where is all the turbulence, the turmoil of the advancement happening? Where are the gains to be had?

> **译**：Lex Fridman：你能为听众建立一种直觉吗？因为当你拉远镜头来看时，AI 世界有着如此迅猛的进展，但与此同时，从根本上讲架构并没有改变。那么，所有这些进展带来的动荡和喧嚣究竟发生在什么地方？收益究竟在何处获得？

**Sebastian Raschka** [00:45:01](https://www.youtube.com/watch?v=EV7WhVT270Q&t=2701s)：So there are the different stages where you develop or train the network. You have pre-training. Now back in the day, it was just pre-training with GPT-2. Now you have pre-training, mid-training, and post-training. So I think right now we are in the post-training focus stage. I mean, pre-training still gives you advantages if you scale it up to better, higher quality data. But then we have capability unlocks that were not there with GPT-2, for example. ChatGPT is basically a GPT-3 model. And GPT-3 is the same as GPT-2 in terms of architecture. What was new was adding the supervised fine-tuning and the Reinforcement Learning with Human Feedback. So, it’s more on the algorithmic side rather than the architecture.

> **译**：Sebastian Raschka：所以开发或训练网络有不同的阶段。你有预训练。过去，只有基于 GPT-2 的预训练。现在你有了预训练、中训练（mid-training）和后训练。所以我认为现在我们正处于以后训练为重心的阶段。我的意思是，如果你把预训练扩展到更好、更高质量的数据上，它仍然能为你带来优势。但随后我们拥有了 GPT-2 所不具备的能力解锁，例如 ChatGPT 基本上就是一个 GPT-3 模型。就架构而言，GPT-3 与 GPT-2 相同。新鲜之处在于添加了监督微调（SFT）和人类反馈强化学习（RLHF）。因此，这更多是算法层面的变化，而不是架构上的变化。

**Nathan Lambert** [00:45:44](https://www.youtube.com/watch?v=EV7WhVT270Q&t=2744s)：I would say that the systems also change a lot. I think if you listen to NVIDIA’s announcements, they talk about things like, “You now do FP8, you can now do FP4.” And what is happening is these labs are figuring out how to utilize more compute to put into one model, which lets them train faster and lets them put more data in. And then you can find better configurations faster by doing this. So you can look at the tokens per second per GPU as a metric that you look at when you’re doing large-scale training. And you can go from, like, 10K to 13K by turning on FP8 training, which means you’re using less memory per parameter in the model. And by saving less information, you do less communication and you can train faster.

> **译**：Nathan Lambert：我想说，系统方面也发生了很大变化。我认为如果你听英伟达的发布会，他们会谈论诸如“你现在可以做 FP8，你现在可以做 FP4”之类的事情。正在发生的是，这些实验室正在摸索如何利用更多的计算能力投入到单一模型中，这能让他们训练得更快，并投入更多数据。通过这样做，你可以更快地找到更好的配置。因此，当你进行大规模训练时，你可以将每 GPU 每秒 Token 数（tokens per second per GPU）作为一项观察指标。通过开启 FP8 训练，这个指标可以从比如 1 万提升到 1.3 万，这意味着你在模型中每个参数使用的内存更少了。由于保存的信息减少，你的通信量也随之减少，从而能够更快地进行训练。

[00:46:24](https://www.youtube.com/watch?v=EV7WhVT270Q&t=2784s) So all of these system things underpin way faster experimentation on data and algorithms. It’s this kind of loop that keeps going where it’s kinda hard to describe when you look at the architecture and they’re exactly the same. But the code base used to train these models is gonna be vastly different— …and you could probably… the GPUs are different, but you probably train gpt-oss-20b way faster in wall clock time than GPT-2— …was trained at the time.

> **译**：Nathan Lambert：所以所有这些系统层面的东西，支撑了对数据和算法进行快得多的实验。正是这种持续运行的循环，当你看到架构完全相同时，这其实很难描述。但用于训练这些模型的代码库将会有极大的不同——而且你可能会……虽然 GPU 不同，但与当年训练 GPT-2 相比，你在挂钟时间（wall clock time）内训练 gpt-oss-20b 的速度可能会快得多。

**Sebastian Raschka** [00:46:54](https://www.youtube.com/watch?v=EV7WhVT270Q&t=2814s)：Yeah. Like you said, they had, for example, in the Mixture of Experts, this NVIDIA FP4 optimization where you get more throughput. But I do think for the speed, this is true, but it doesn’t give the model new capabilities in a sense. It’s just: how much can we make the computation coarser without suffering in terms of model performance degradation? But I do think there are alternatives popping up to the transformer. There are text diffusion models, a completely different paradigm. And although text diffusion models might use transformer architectures, it’s not an autoregressive transformer. And also Mamba models; it’s a State Space Model.

> **译**：Sebastian Raschka：是的。正如你所说，例如在专家混合模型中，他们有英伟达的 FP4 优化，这可以带来更高的吞吐量。但我确实认为，就速度而言这确实如此，但从某种意义上说，它并没有赋予模型新的能力。这只是：我们如何在不遭受模型性能严重退化的前提下，把计算过程做得更粗糙一些？不过我确实认为，Transformer 正在涌现出一些替代方案。有文本扩散模型（text diffusion models），这是一种完全不同的范式。尽管文本扩散模型可能会使用 Transformer 架构，但它不是自回归 Transformer。还有 Mamba 模型，它是一种状态空间模型（State Space Model）。

[00:47:34](https://www.youtube.com/watch?v=EV7WhVT270Q&t=2854s) But they do have trade-offs, and what’s true is there’s nothing that has replaced the autoregressive transformer as the state-of-the-art model. So, for state-of-the-art, you would still go with that thing, but there are now alternatives for the cheaper end—alternatives that are kind of making compromises, but it’s not just one architecture anymore. There are little ones coming up. But if we talk about the state-of-the-art, it’s pretty much still the transformer architecture, autoregressive, derived from GPT-2 essentially.

> **译**：Sebastian Raschka：但它们确实存在权衡，而且事实是，目前还没有任何东西取代自回归 Transformer 成为最先进（SOTA）的模型。因此，对于最先进的技术，你仍然会选择它，但现在低端市场有了替代方案——这些替代方案在某种程度上做出了妥协，但不再只有一种架构了。一些小型架构正在涌现。但如果我们谈论的是最先进的技术，它基本上仍然是 Transformer 架构，是自回归的，本质上源自 GPT-2。

## AI Scaling Laws: Are they dead or still holding?

**Lex Fridman** [00:48:06](https://www.youtube.com/watch?v=EV7WhVT270Q&t=2886s)：I guess the big question here is—we talked quite a bit here on the architecture behind the pre-training—are the scaling laws holding strong across pre-training, post-training, inference, context size, data, and synthetic data?

> **译**：Lex Fridman：我想这里最大的问题是——我们刚刚讨论了很多关于预训练背后的架构——在预训练、后训练、推理、上下文长度、数据以及合成数据方面，扩展定律（scaling laws）是否依然坚挺？

**Nathan Lambert** [00:48:20](https://www.youtube.com/watch?v=EV7WhVT270Q&t=2900s)：I’d like to start with the technical definition of a scaling law-

> **译**：Nathan Lambert：我想从扩展定律的技术定义开始——

[00:48:23](https://www.youtube.com/watch?v=EV7WhVT270Q&t=2903s) …which kind of informs all of this. The scaling law is the power law relationship between… You can think of the x-axis—what you are scaling—as a combination of compute and data, which are kind of similar, and then the y-axis is like the held-out prediction accuracy over our next tokens. We talked about models being autoregressive. It’s like if you keep a set of text that the model has not seen, how accurate will it get when you train? And the idea of scaling laws came when people figured out that that was a very predictable relationship. I think that technical term is continuing, and then the question is, what do users get out of it? And then there are more types of scaling, where OpenAI’s o1 was famous for introducing inference-time scaling.

> **译**：Nathan Lambert：……这为所有这一切提供了一定的理论依据。扩展定律是……之间的幂律关系。你可以将 x 轴（即你正在扩展的维度）看作是计算和数据的组合（它们在某种程度上是相似的），然后 y 轴就像是模型在未见文本（held-out）上的下一个 Token 预测准确率。我们讨论过模型是自回归的。这就好比如果你保留一组模型未见过的文本，当你在训练时，它的预测准确度能达到多高？扩展定律的概念就是在人们发现这是一种高度可预测的关系时诞生的。我认为这个技术术语仍在延续，接下来的问题是，用户能从中得到什么？此外还有更多类型的扩展，比如 OpenAI 的 o1 因引入推理时扩展（inference-time scaling）而闻名。

[00:49:07](https://www.youtube.com/watch?v=EV7WhVT270Q&t=2947s) And I think less famously for also showing that you can scale reinforcement learning training and get kind of this log x-axis and then a linear increase in performance on the y-axis. So there are kind of these three axes now where the traditional scaling laws are talked about for pre-training—which is how big your model is and how big your dataset is—and then scaling reinforcement learning, which is like how long can you do this trial and error learning that we’ll talk about. We’ll define more of this, and then this inference-time compute, which is just letting the model generate more tokens on a specific problem.

> **译**：Nathan Lambert：我认为它不太出名的一点是，它还表明你可以扩展强化学习训练，从而在 y 轴上获得类似于以对数 x 轴为基础的性能线性增长。所以现在大约有这三个维度：传统的扩展定律适用于预训练（即你的模型有多大、数据集有多大），然后是扩展强化学习（即你能进行多长时间我们将要讨论的这种试错学习，我们稍后会对这进行更多定义），最后是这种推理时计算，也就是让模型针对特定问题生成更多的 Token。

[00:49:37](https://www.youtube.com/watch?v=EV7WhVT270Q&t=2977s) So I’m kind of bullish; they’re all really still working, but the low-hanging fruit has mostly been taken, especially in the last year on Reinforcement Learning with Verifiable Rewards, which is this RLVR, and then inference-time scaling. That’s why these models feel so different to use, where previously you would get that first token immediately. And now they’ll go off for seconds, minutes, or even hours generating these hidden thoughts before giving you the first word of your answer. And that’s all about this inference-time scaling, which is such a wonderful kind of step function in terms of how the models change abilities. They enabled this tool use stuff and enabled this much better software engineering that we were talking about.

> **译**：Nathan Lambert：所以我相当看好；它们实际上都还在发挥作用，但低垂的果实（low-hanging fruit）大多已经被摘取了，特别是过去一年在可验证奖励强化学习（RLVR）以及推理时 scaling 方面。这就是为什么这些模型在使用时感觉如此不同，过去你几乎能立刻得到第一个 Token。而现在它们会先花上几秒钟、几分钟甚至几小时来生成这些隐藏的思考，然后才给出答案的第一个字。这一切都与这种推理时扩展有关，就模型能力的改变而言，这是一种非常美妙的阶跃函数（step function）。它们赋能了工具使用（tool use）等功能，并实现了我们之前讨论过的更出色的软件工程能力。

[00:50:17](https://www.youtube.com/watch?v=EV7WhVT270Q&t=3017s) And this is, when we say enabled, almost entirely downstream of the fact that this Reinforcement Learning with Verifiable Rewards training just let the models pick up these skills very easily. So if you look at the reasoning process when the models are generating a lot of tokens, what it’ll often be doing is: it tries a tool, it looks at what it gets back, it tries another API, it sees what it gets back and if it solves the problem. The models, when you’re training them, very quickly learn to do this.

> **译**：当我们说“实现”这一点时，它几乎完全归因于带可验证奖励的强化学习（RLVR）训练让模型非常容易掌握这些技能。因此，如果你观察模型生成大量 Token 时的推理过程，它通常会这样做：尝试使用一个工具，查看返回的结果，再尝试另一个 API，看看返回了什么以及是否解决了问题。在对模型进行训练时，它们会非常快地学会这一点。

[00:50:46](https://www.youtube.com/watch?v=EV7WhVT270Q&t=3046s) And then at the end of the day, that gives this kind of general foundation where the model can use CLI commands very nicely in your repo, handle Git for you, move things around, organize things, or search to find more information—which, if we were sitting in these chairs a year ago, is something that we didn’t really think of the models doing. So this is just something that has happened this year and has totally transformed how we think of using AI, which I think is very magical. It’s such an interesting evolution and unlocks so much value. But it’s not clear what the next avenue will be in terms of unlocking stuff like this.

> **译**：归根结底，这提供了一种通用基础，使模型能够很好地在你的代码库中使用命令行（CLI）指令、为你处理 Git、移动和组织文件，或者搜索以寻找更多信息——如果一年前我们坐在这些椅子上，我们根本不会想到模型能做到这些。所以这正是今年才发生的事情，它彻底改变了我们对使用人工智能的看法，我认为这非常神奇。这是一个非常有趣的发展历程，释放了巨大的价值。但目前尚不清楚在解锁这类能力方面，下一个途径会是什么。

[00:51:23](https://www.youtube.com/watch?v=EV7WhVT270Q&t=3083s) I think that there’s—we’ll get to continual learning later, but there’s a lot of buzz around certain areas of AI, but no one knows when the next step function will really come.

> **译**：我认为——我们稍后会谈到持续学习，但人工智能的某些领域存在很多炒作，不过没有人知道下一个跃阶函数（step function）究竟什么时候会到来。

**Lex Fridman** [00:51:31](https://www.youtube.com/watch?v=EV7WhVT270Q&t=3091s)：So you’ve actually said quite a lot of things there, and said profound things quickly. It would be nice to unpack them a little bit. You say you’re bullish basically on every version of scaling. So can we just start at the beginning? Pre-training: are we implying that the low-hanging fruit on pre-training scaling has been picked? Has pre-training hit a plateau, or are you still bullish on even pre-training?

> **译**：Lex Fridman：你刚才其实谈了很多内容，而且言简意赅、见解深刻。我们不妨稍微展开剖析一下。你说你基本上看好每一个版本的规模扩展（scaling）。那我们能从头开始吗？预训练：这是否意味着预训练规模扩展的“低垂果实”已经被摘完了？预训练是否已经触及瓶颈，还是说你依然看好预训练？

**Nathan Lambert** [00:52:01](https://www.youtube.com/watch?v=EV7WhVT270Q&t=3121s)：Pre-training has gotten extremely expensive. I think to scale up pre-training, it’s also implying that you’re going to serve a very large model to the users. So I think that it’s been loosely established the likes of GPT-4 and similar models were around one trillion parameters at the biggest size. There’s a lot of rumors that they’ve actually gotten smaller as training has gotten more efficient. You want to make the model smaller because then your costs of serving go down proportionately. The cost of training these models is really low relative to the cost of serving them to hundreds of millions of users. I think DeepSeek had this famous number of about five million dollars for pre-training at cloud market rates.

> **译**：Nathan Lambert：预训练已经变得极其昂贵。我认为扩大预训练规模也意味着你要向用户提供一个非常大的模型服务。因此，人们大致公认，像 GPT-4 及类似模型在最大规模时大约有一万亿参数。有许多传言称，随着训练效率的提高，它们的规模实际上变小了。你希望把模型做小，因为这样你的服务成本也会按比例下降。与向数亿用户提供服务的成本相比，训练这些模型的成本其实非常低。我认为 DeepSeek 曾给出一个著名的数字，即按云市场价格计算，预训练成本大约为五百万美元。

[00:52:40](https://www.youtube.com/watch?v=EV7WhVT270Q&t=3160s) In the OLMo 3 paper, section 2.4, we just detailed how long we had the GPU clusters sitting around for training—which includes engineering issues, multiple seeds—and it was about two million dollars to rent the cluster to deal with all the problems and headaches of training a model. So these models are… a lot of people could get one to 10 million dollars to train a model, but the recurring costs of serving millions of users is really billions of dollars of compute. A thousand GPU rental you can pay 100 grand a day for. And these companies could have millions of GPUs. You can look at how much these things cost to sit around.

> **译**：在 OLMo 3 论文的 2.4 节中，我们详细说明了 GPU 集群用于训练闲置了多长时间——这包括工程问题、多个随机种子等——租用集群来处理训练模型的所有问题和头疼事的成本大约是两百万美元。因此，这些模型……很多人都能筹集到 100 万到 1000 万美元来训练模型，但为数百万用户提供服务的经常性成本实际上是数十亿美元的算力。租用一千张 GPU 每天可能就要花 10 万美元。而这些公司可能拥有数百万张 GPU。你可以想象这些设备闲置时的成本有多高。

[00:53:19](https://www.youtube.com/watch?v=EV7WhVT270Q&t=3199s) So that’s kind of a big thing, and then it’s like, if scaling is actually giving you a better model, is it going to be financially worth it? And I think we’ll slowly push it out as AI solves more compelling tasks—like the likes of Claude Opus 4.5 making Claude Code just work for things. I launched this project called the ATOM project, which is American Truly Open Models, in July, and that was like a true vibe-coded website. I have a job to make plots and stuff. Then I came back to refresh it in the last few weeks and Claude Opus 4.5, versus whatever model was available at the time, just crushed all the issues that it had from building in June and July. It might be a bigger model. There’s a lot of things that go into this, but there’s still progress coming.

> **译**：所以这是一个大问题，然后紧接着就是：如果规模扩展确实能带来更好的模型，从财务角度来说它划算吗？我认为，随着人工智能解决更多引人注目的任务——比如 Claude Opus 4.5 让 Claude Code 真正能处理各种事情——我们会慢慢推进它。我在 7 月份发起了一个名为 ATOM（美国真正开源模型，American Truly Open Models）的项目，那真是一个靠直觉写出来的网站。我有制作图表之类的工作。然后我在过去几周回来刷新它时，与当时可用的任何模型相比，Claude Opus 4.5 直接粉碎了它在 6 月和 7 月构建时遇到的所有问题。这可能是一个更大的模型。这其中包含了很多因素，但进展仍在继续。

**Lex Fridman** [00:54:04](https://www.youtube.com/watch?v=EV7WhVT270Q&t=3244s)：So what you’re speaking to is the nuance of the y-axis of the scaling laws—that the way it’s experienced versus on a benchmark, the actual intelligence might be different. But still, your intuition about pre-training: if you scale the size of compute, will the models get better? Not whether it’s financially viable, but just from the law aspect of it, do you think the models will get smarter?

> **译**：Lex Fridman：所以你提到的是规模定律纵轴（y-axis）的微妙之处——即用户实际体验到的方式与在基准测试（benchmark）上的表现相比，其实际智能可能会有所不同。但即便如此，你对预训练的直觉是：如果你扩大算力规模，模型会变得更好吗？不是问它在财务上是否可行，仅仅从定律的角度来看，你认为模型会变得更聪明吗？

**Nathan Lambert** [00:54:28](https://www.youtube.com/watch?v=EV7WhVT270Q&t=3268s)：Yeah. And I think that there’s… And this sometimes comes off as almost disillusioned from leadership at AI companies saying this, but they’re like, “It’s held for 13 orders of magnitude of compute; why would it ever end?” So I think fundamentally it is pretty unlikely to stop. It’s just like eventually we’re not even going to be able to test the bigger scales because of all the problems that come with more compute. I think that there’s a lot of talk on how 2026 is a year when very large NVIDIA Blackwell compute clusters—like gigawatt-scale facilities—are coming online. And these were all contracts for power and data centers that were signed and sought out in ’22 and 2023, before or right after ChatGPT.

> **译**：Nathan Lambert：是的。而且我认为……有时候人工智能公司高层说这话时，听起来几乎有些幻灭，但他们会说：“它在 13 个数量级的算力下一直保持有效，为什么它会结束呢？”所以我认为从根本上讲，它不太可能会停止。这就像是最终我们甚至无法测试更大的规模，因为算力增加会带来种种问题。我认为有很多讨论指出 2026 年将是超大规模 NVIDIA Blackwell 算力集群——比如吉瓦级（gigawatt-scale）设施——上线的一年。而这些都是在 2022 年和 2023 年、即 ChatGPT 问世之前或刚问世之后就已签署并寻找的电力和数据中心合同。

[00:55:13](https://www.youtube.com/watch?v=EV7WhVT270Q&t=3313s) So it took this two-to-three-year lead time to build these bigger clusters to train the models, while there’s obviously immense interest in building even more data centers than that. So that is kind of the crux that people are saying: these new clusters are coming. The labs are going to have more compute for training. They’re going to utilize this, but it’s not a given. I’ve seen so much progress that I expect it, and I expect a little bit bigger models. I would say it’s more like we’ll see a $2,000 subscription this year; we’ve already seen $200 subscriptions. It’s like that could 10x again, and these are the kind of things that could come—and they’re all downstream of a bigger model that offers just a little bit more of a cutting edge.

> **译**：因此，花了 2 到 3 年的前置时间来构建这些更大的集群以训练模型，同时外界显然对建造更多的数据中心有着极大的兴趣。这就是人们所说的核心所在：这些新的集群即将到来。实验室将拥有更多的训练算力。他们会利用这一点，但这并不是板上钉钉的。我已经看到了如此多的进展，所以我对此充满期待，并且我预计模型会稍微变大一些。我想说的是，这更像是我们今年会看到 2,000 美元的订阅费用——我们已经见过 200 美元的订阅了。这可能会再次翻 10 倍，而这些都是可能出现的情况——它们全都是一个能提供更强前沿性能的更大模型的下游产物。

**Lex Fridman** [00:55:53](https://www.youtube.com/watch?v=EV7WhVT270Q&t=3353s)：So, it’s reported that xAI is going to hit that one-gigawatt scale early ’26, and a full two gigawatts by year end. How do you think they’ll utilize that in the context of scaling laws? Is a lot of that inference? Is a lot of that training?

> **译**：Lex Fridman：据报道，xAI 将在 2026 年初达到 1 吉瓦的规模，并在年底达到整整 2 吉瓦。你认为在规模定律的背景下，他们会如何利用这些算力？其中很大一部分是用于推理吗？还是很大一部分用于训练？

**Nathan Lambert** [00:56:12](https://www.youtube.com/watch?v=EV7WhVT270Q&t=3372s)：It ends up being all of the above. I think that all of your decisions when you’re training a model come back to pre-training. So if you’re going to scale RL on a model, you still need to decide on your architecture that enables this. We were talking about other architectures and using different types of attention. We’re also talking about Mixture of Experts models. The sparse nature of MoE models makes it much more efficient to do generation, which becomes a big part of post-training, and you need to have your architecture ready so that you can actually scale up this compute. I still think most of the compute is going in at pre-training. Because you can still make a model better, you still want to go and revisit this.

> **译**：Nathan Lambert：最终结果是以上皆有。我认为你在训练模型时的所有决策最终都归结为预训练。因此，如果你打算在一个模型上扩展强化学习（RL），你仍然需要决定支持这一点的架构。我们之前讨论过其他架构以及使用不同类型的注意力机制。我们还在讨论混合专家（MoE）模型。MoE 模型的稀疏特性使得生成效率高得多，这成为后训练（post-training）的重要部分，你需要准备好架构以便真正扩大这部分算力。我依然认为大部分算力都投入到了预训练中。因为你依然可以把模型做得更好，所以你还是会想要回过头来重新审视这一点。

[00:56:53](https://www.youtube.com/watch?v=EV7WhVT270Q&t=3413s) You still want the best base model that you can. And in a few years that’ll saturate and the RL compute will just go longer.

> **译**：你仍然希望拥有你能得到的最佳基础模型。而在几年后，这一点将会饱和，届时强化学习的算力投入时间将会更长。

**Lex Fridman** [00:57:00](https://www.youtube.com/watch?v=EV7WhVT270Q&t=3420s)：Are there people who disagree with you that say basically pre-training is dead? That it’s all about scaling inference, scaling post-training, scaling context, continual learning, and scaling synthetic data?

> **译**：Lex Fridman：有没有人不同意你的观点，并认为预训练基本上已经死了？他们认为一切都在于扩展推理、扩展后训练、扩展上下文、持续学习以及扩展合成数据？

**Nathan Lambert** [00:57:15](https://www.youtube.com/watch?v=EV7WhVT270Q&t=3435s)：People vibe that way and describe it in that way, but I think it’s not the practice that is happening.

> **译**：Nathan Lambert：人们确实有这种直觉（vibe）并会那样描述，但我认为这并不是实际正在发生的做法。

**Lex Fridman** [00:57:19](https://www.youtube.com/watch?v=EV7WhVT270Q&t=3439s)：It’s just the general vibe of people saying this thing is dead—

> **译**：Lex Fridman：这只是一种整体的舆论氛围，大家都说这东西已经完蛋了——

**Nathan Lambert** [00:57:21](https://www.youtube.com/watch?v=EV7WhVT270Q&t=3441s)：The excitement is elsewhere. So the low-hanging fruit— …in RL is elsewhere. For example, we released our model in November. Every company has deadlines. Our deadline was like November 20th, and for that, our run was five days, which compared to 2024 is a very long time to just be doing post-training on a model of about 30 billion parameters. It’s not a big model. And then in December, we had another release, which was just letting the RL run for another three and a half weeks, and the model got notably better, so we released it. And that’s a big amount of time to just allocate to something that is going to be your peak— …for the year. So it’s like—

> **译**：Nathan Lambert：兴奋点在别处。所以强化学习里那些唾手可得的果实……也在别处。例如，我们在 11 月发布了模型。每家公司都有截止日期。我们的截止日期大约是 11 月 20 日，为此我们的训练运行了五天，与 2024 年相比，对于一个约 300 亿参数的模型来说，仅做后训练就要花这么长时间已经非常久了。它并不是一个大模型。然后在 12 月，我们又进行了一次发布，也就是让强化学习多跑了三个半星期，模型明显变得更好了，于是我们发布了它。把这么大比例的时间分配给一个将作为你今年巅峰的成果上，这就有点……

**Lex Fridman** [00:57:57](https://www.youtube.com/watch?v=EV7WhVT270Q&t=3477s)：The reasoning is—

> **译**：Lex Fridman：其背后的推理是——

**Nathan Lambert** [00:57:58](https://www.youtube.com/watch?v=EV7WhVT270Q&t=3478s)：There’s these types of decisions that happen when they’re training a model where they just can’t leave it forever. You have to keep pulling in the improvements you have from your researchers. So you redo pre-training, you’ll do this post-training for a month, but then you need to give it to your users. You need to do safety testing. I think there’s a lot in place that reinforces this cycle of just keep updating the models. There’s things to improve. You get a new compute cluster that lets you do something maybe more stably or faster. You hear a lot about Blackwell having rollout issues, where at AI2 most of the models we’re pre-training are on like 1,000 to 2,000 GPUs.

> **译**：Nathan Lambert：在训练模型时会做出这类决策，因为你不可能让它无休止地运行下去。你必须不断纳入研究人员带来的改进。所以你会重新进行预训练，进行一个月的后训练，但随后你需要把它交付给用户。你需要进行安全性测试。我认为有很多机制在强化这种不断更新模型的循环。总有需要改进的地方。你可能会获得一个新的计算集群，让你能更稳定或更快地完成某些工作。你听到很多关于 Blackwell 部署出问题的消息，而在 AI2，我们预训练的大多数模型大约只使用 1,000 到 2,000 个 GPU。

[00:58:36](https://www.youtube.com/watch?v=EV7WhVT270Q&t=3516s) But when you’re pre-training on 10,000 or 100,000 GPUs, you hit very different failures. GPUs are known to break in weird ways, and doing a 100,000 GPU run is like… you’re pretty much guaranteed to always have at least one GPU that is down. And you need to have your training code handle that redundancy, which is just a very different problem. Whereas what we’re doing like, “Oh, I’m playing with post-training on DJI Spark,” or people learning ML, what they’re battling to train these biggest models is just like— …mass distributed scale, and it’s very different. But that’s somewhat different than… that’s a systems problem—

> **译**：But when you’re pre-training on 10,000 or 100,000 GPUs, you hit very different failures. GPUs are known to break in weird ways, and doing a 100,000 GPU run is like… you’re pretty much guaranteed to always have at least one GPU that is down. And you need to have your training code handle that redundancy, which is just a very different problem. Whereas what we’re doing like, “Oh, I’m playing with post-training on DJI Spark,” or people learning ML, what they’re battling to train these biggest models is just like— …mass distributed scale, and it’s very different. But that’s somewhat different than… that’s a systems problem—

[00:59:11](https://www.youtube.com/watch?v=EV7WhVT270Q&t=3551s) …in order to enable the scaling laws, especially at pre-training. You need all of these GPUs at once. When we shift to reinforcement learning, it actually lends itself to heterogeneous compute because you have many copies of the model. To do a primer for language model reinforcement learning, what you’re doing is you have two sets of GPUs. One you can call the actor and one you call the learner. The learner is where your actual reinforcement learning updates happen. These are traditionally policy gradient algorithms. Proximal Policy Optimization, PPO, and Group Relative Policy Optimization, GRPO, are the two popular classes.

> **译**：……为了实现扩展定律（scaling laws），特别是在预训练阶段。你需要同时使用所有这些 GPU。当我们转向强化学习时，它其实非常适合异构计算，因为你拥有模型的多个副本。为了给语言模型强化学习做一个入门铺垫，你实际在做的是拥有两组 GPU。一组可以称为演员（actor），另一组称为学习者（learner）。学习者是进行实际强化学习更新的地方。这些传统上是策略梯度算法。近端策略优化（PPO）和群组相对策略优化（GRPO）是其中两类最流行的算法。

[00:59:50](https://www.youtube.com/watch?v=EV7WhVT270Q&t=3590s) On the other side, you’re going to have actors which are generating completions, and these completions are the things that you’re going to grade. Reinforcement learning is all about optimizing reward. In practice, you can have a lot of different actors in different parts of the world doing different types of problems, and then you send it back to this highly networked compute cluster to do this actual learning, where you take the gradients and you need to have a tightly meshed network where you can do different types of parallelism and spread out your model for efficient training. Every different type of training and serving has these considerations you need to scale.

> **译**：在另一端，你会有生成完成文本（completions）的演员，而这些完成文本就是你要评分的对象。强化学习的核心全在于优化奖励。在实践中，你可以在世界各地拥有许多不同的演员来处理不同类型的问题，然后将它们发回这个高度联网的计算集群来进行实际的学习，在这里你获取梯度并需要一个紧密网状的网络，以便你可以执行不同类型的并行化并铺开你的模型以进行高效训练。每一种不同类型的训练和推理都有这些你需要扩展的考量因素。

[01:00:27](https://www.youtube.com/watch?v=EV7WhVT270Q&t=3627s) We talked about pre-training, we talked about RL, and then inference time scaling is: how do you serve a model that’s thinking for an hour to 100 million users? I don’t really know about that, but I know that’s a hard problem. In order to give people this intelligence, there’s all these systems problems, and we need more compute and you need more stable compute to do it.

> **译**：我们谈到了预训练，谈到了强化学习，然后推理时扩展（inference time scaling）则是：如何为一个思考长达一小时的模型向 1 亿用户提供服务？我其实不太了解这一点，但我知道这是一个难题。为了向人们提供这种智能，这里面涉及到各种系统问题，我们需要更多的计算资源，并且需要更稳定的计算资源来完成它。

**Lex Fridman** [01:00:46](https://www.youtube.com/watch?v=EV7WhVT270Q&t=3646s)：But you’re bullish on all of these kinds of scaling is what I’m hearing. On the inference, on the reasoning, even on the pre-training?

> **译**：Lex Fridman：但我听出来你对所有这些类型的扩展都持看好态度。无论是推理、推理链（reasoning），甚至是预训练？

**Sebastian Raschka** [01:00:54](https://www.youtube.com/watch?v=EV7WhVT270Q&t=3654s)：Yeah, so that’s a big can of worms, but there are basically two knobs: training and inference scaling, where you can get gains. In a world where we had infinite compute resources, you’d want to do all of them. You have training, you have inference scaling, and training is like a hierarchy: pre-training, mid-training, and post-training. Changing the model size, more training data, training a bigger model—it gives you more knowledge. Then the model is a better base model, or what we still call a foundation model, and it unlocks capabilities. But you don’t necessarily have the model be able to solve your most complex tasks—

> **译**：Sebastian Raschka：是的，这是一个巨大的潘多拉魔盒，但基本上有两个旋钮：训练扩展和推理扩展，你可以从中获得收益。在一个拥有无限计算资源的世界里，你会希望把它们全都做一遍。你有训练，有推理扩展，而训练就像是一个层级结构：预训练、中期训练（mid-training）和后训练。改变模型规模、使用更多训练数据、训练更大的模型——这会为你带来更多知识。然后模型就会成为一个更好的基础模型，或者我们仍称之为基础模型（foundation model），它能解锁各种能力。但并不意味着模型在预训练期间或预训练之后就能解决你最复杂的任务……

[01:01:34](https://www.youtube.com/watch?v=EV7WhVT270Q&t=3694s) …tasks during pre-training or after pre-training. You still have these other unlock phases, mid-training or post-training with RL, that unlocks capabilities that the model has in terms of knowledge from the pre-training. And I think, sure, if you do more pre-training, you get a better base model that you can unlock later. But like Nathan said, it just becomes too expensive. We don’t have infinite compute, so you have to decide: do I want to spend that compute more on making the model larger? It’s a trade-off. In an ideal world, you want to do all of them. And I think in that sense, scaling is still pretty much alive.

> **译**：……在预训练期间或预训练之后。你仍然拥有其他这些解锁阶段，即中期训练或通过强化学习进行后训练，它们解锁了模型在预训练知识方面所具备的能力。我认为，当然，如果你做更多的预训练，你就会得到一个更好的基础模型，以便稍后进行解锁。但就像 Nathan 说的，它变得太贵了。我们没有无限的计算资源，所以你必须决定：我是不是要把这些计算资源更多地花在扩大模型规模上？这是一个权衡。在理想世界中，你希望把这些都做一遍。我认为从这个意义上说，扩展依然非常有活力。

[01:02:08](https://www.youtube.com/watch?v=EV7WhVT270Q&t=3728s) You would still get a better model, but like we saw with Claude 4.5, it’s just not worth it. I mean, because you can unlock more performance with other techniques at that moment, especially if you look at inference scaling. That’s one of the biggest gains this year with o1, where it took a smaller model further than pre-training a larger model like Claude 4.5. So, I wouldn’t say pre-training scaling is dead; it’s just that there are other more attractive ways to scale right now. But at some point, you will still want to make some progress on the pre-training. The thing to consider is where you want to spend your money.

> **译**：你依然会得到一个更好的模型，但正如我们在 Claude 4.5 上所看到的，这样做实在不划算。我的意思是，因为你当时可以通过其他技术解锁更多的性能，尤其是当你着眼于推理扩展时。这是今年 o1 带来的最大收益之一，它让一个较小的模型走得比预训练像 Claude 4.5 这样更大的模型还要远。因此，我不会说预训练扩展已死；只是现在有其他更有吸引力的扩展方式。但在某个时候，你仍然希望在预训练方面取得一些进展。需要考虑的事情是你想把钱花在哪里。

[01:02:47](https://www.youtube.com/watch?v=EV7WhVT270Q&t=3767s) If you spend it more on pre-training, it’s a fixed cost. You train the model, and then it has this capability forever. You can always use it. With inference scaling, you don’t spend money during training; you spend money later per query, and then it’s about the math. How long is my model going to be on the market if I replace it in half a year? Maybe it’s not worth spending 5 million, 10 million, or 100 million dollars on training it longer. Maybe I will just do more inference scaling and get the performance from there. It maybe costs me 2 million in terms of user queries. It becomes a question of how many users you have and doing the math. I think that’s also where it’s interesting, where ChatGPT is in a position.

> **译**：如果你把钱更多地花在预训练上，这是一笔固定成本。你训练了模型，然后它就永远拥有了这项能力。你随时可以使用它。而对于推理扩展，你不在训练期间花钱，你是在之后的每次查询（query）中花钱，这就成了一个数学问题。如果我在半年后更换它，我的模型将在市场上存活多久？也许花 500 万、1000 万或 1 亿美元来延长它的训练时间并不值得。也许我只做更多的推理扩展，并从中获得性能。它在用户查询方面可能只花掉我 200 万。这变成了一个关于你拥有多少用户并计算成本的问题。我认为这也是 ChatGPT 所在的一个有趣的位置。

[01:03:27](https://www.youtube.com/watch?v=EV7WhVT270Q&t=3807s) I think they have a lot of users where they need to go a bit cheaper, where they have that GPT-5 model that is a bit smaller. For other companies, their customers have other trade-offs. For example, there were the math problems or the Math Olympiad where they had a proprietary model, and I’m pretty sure it’s just a model that has been fine-tuned a little bit more, but most of it was inference scaling to achieve peak performance in certain tasks where you don’t need that all the time. But yeah, long story short, I do think pre-training, mid-training, post-training, and inference scaling are all still things you want to do. At the moment, this year, it’s finding the right ratio that gives you the best bang for the buck, basically.

> **译**：我认为他们拥有大量用户，需要将成本压得更低一些，他们拥有那个体量稍小的 GPT-5 模型。对于其他公司，他们的客户有不同的权衡。例如，有些数学问题或数学奥林匹克竞赛中他们使用了专有模型，我敢肯定这只是一个经过更多微调的模型，但其中大部分是通过推理扩展来实现特定任务中的巅峰性能，而你并不需要时时刻刻都保持这种巅峰。但总而言之，长话短说，我认为预训练、中期训练、后训练和推理扩展仍然都是你想做的事情。目前来看，今年关键在于找到能带来最佳性价比的合适比例。

## How AI is trained: Pre-training, Mid-training, and Post-training

**Lex Fridman** [01:04:13](https://www.youtube.com/watch?v=EV7WhVT270Q&t=3853s)：I think this might be a good place to define pre-training, mid-training, and post-training.

> **译**：Lex Fridman：我想这可能是一个定义预训练、中期训练和后训练的好地方。

**Sebastian Raschka** [01:04:18](https://www.youtube.com/watch?v=EV7WhVT270Q&t=3858s)：So, pre-training is the classic training one next token prediction at a time. You have a big corpus of data. Nathan probably also has very interesting insights there because of OLMo 3. A big portion of the paper focuses on the right data mix. So, pre-training is essentially just training across entropy loss, training on next token prediction on a vast corpus of internet data, books, papers and so forth. It has changed a little bit over the years in the sense people used to throw in everything they can. Now, it’s not just raw data. It’s also synthetic data where people rephrase certain things. So synthetic data doesn’t necessarily mean purely AI-made-up data.

> **译**：Sebastian Raschka：所以，预训练（pre-training）是经典的训练方式，即每次预测下一个token。你拥有一个庞大的数据语料库。Nathan 也许在这方面也有非常深刻的见解，因为他们做过 OLMo 3。该论文很大一部分重点就在于正确的数据配比。因此，预训练本质上就是在交叉熵损失（cross entropy loss）下进行训练，在由互联网数据、书籍、论文等构成的庞大语料库上进行下一个token的预测训练。这些年来它发生了一些变化，过去人们是把所有能搜集到的东西都塞进去。现在，它不仅是原始数据，还包括人们对某些内容进行重新表述的合成数据。所以合成数据并不一定纯粹是指 AI 凭空捏造的数据。

[01:04:58](https://www.youtube.com/watch?v=EV7WhVT270Q&t=3898s) It’s also taking something from a Wikipedia article and then rephrasing it as a Q&A question or summarizing it, rewarding it, and making better data that way. I think of it like with humans. If someone reads a book compared to a messy—no offense, but like—Reddit post or something like that. I do think you learn—no offense, but I think—

> **译**：它还包括从维基百科文章中提取内容，然后将其改写为问答形式、或者进行摘要、重新润色，从而产出更优质的数据。我觉得这就像人类一样。如果一个人读一本书，跟去读一篇杂乱无章的——无意冒犯，但比如——Reddit 帖子或类似的东西相比。我确实认为你能学到——无意冒犯，但我认为——

**Lex Fridman** [01:05:25](https://www.youtube.com/watch?v=EV7WhVT270Q&t=3925s)：There’s going to be a post about this, Sebastian.

> **译**：Lex Fridman：Sebastian，这下网上肯定会有人专门发帖讨论这事了。

**Nathan Lambert** [01:05:28](https://www.youtube.com/watch?v=EV7WhVT270Q&t=3928s)：Some Reddit data is very coveted and excellent for training. You just have to filter it.

> **译**：Sebastian Raschka：我想这就是核心思路。我觉得这就好比如果有人拿了那些内容，并以一种——比方说——更简洁、更有结构化的方式将其重新表述出来——我认为这是更高质量的数据，它能让大模型达到相同的——你最终会得到同样的大模型，但它能更快地实现这一点。它的训练速度会更快，因为如果语法和标点符号是正确的，它就能直接学会正确的方式，而不必先从杂乱无章的信息中获取，然后再花时间去纠正。所以，我认为这就是预训练的演进过程，也是为什么 Scaling（规模化定律）依然奏效的原因；这不仅仅关乎数据量，还关乎如何通过各种技巧让这些数据对你更有利。然后是中训（mid-training）……我的意思是，它过去通常被称为预训练的一部分。

**Sebastian Raschka** [01:05:33](https://www.youtube.com/watch?v=EV7WhVT270Q&t=3933s)：And I think that’s the idea. I think it’s like if someone took that and rephrases it in a, let’s say, more concise and structured way— I think it’s higher quality data that gets the LLM maybe the same—you get the same LLM out of it at the end, but it gets there faster. It trains faster because if the grammar and the punctuation are correct, it already learns the correct way versus getting information from a messy way and then learning later how to correct that. So, I think that is how pre-training evolved and why scaling still works; it’s not just about the amount of data, it’s also the tricks to make that data better for you. And then mid-training is… I mean, it used to be called pre-training.

> **译**：Sebastian Raschka：我觉得这就是核心思路。这就好比有人把内容拿来，用更简明、更有条理的方式重新表述了一遍——我认为这是更高质量的数据，可能最终训练出来的 LLM 效果是一样的——你最后得到的还是那个 LLM，但它达到目的的速度更快了。它的训练速度更快，因为如果语法和标点符号都是正确的，它从一开始学到的就是正确的方式，而不是从杂乱无章的信息中获取，然后再花时间去纠正。所以，我认为这就是预训练的演变过程，也是 Scaling 至今仍然有效的原因；这不仅关乎数据量，还在于让数据变得更好的各种技巧。然后是中训练（mid-training）……我的意思是，它以前被称为预训练。

[01:06:21](https://www.youtube.com/watch?v=EV7WhVT270Q&t=3981s) I think it’s called mid-training because it was awkward to have pre-training and post-training but nothing in the middle, right? It sounds a bit weird. You have pre-training and post-training, but what’s the actual training? So, the mid-training is usually similar to pre-training, but it’s a bit more specialized. It’s the same algorithm, but what you do is you focus, for example, on long context documents. The reason you don’t do that during pre-training is because you don’t have that many long context documents. We have a specific phase. And one problem of LLMs is still that it’s a neural network; it has the problem of catastrophic forgetting.

> **译**：我觉得现在叫中训，是因为之前只有“预训练”和“后训练”，中间空着总觉得有点别扭，对吧？听起来怪怪的。你有预训练和后训练，那中间实际进行的训练到底算什么？所以，中训通常类似于预训练，但它更具针对性。它使用的是相同的算法，但你关注的重点变了，例如长文本（long context）文档。之所以不在预训练阶段做这个，是因为当时没有那么多长文本文档。我们有一个专门的阶段来处理。而大模型目前仍然存在的一个问题是，它终究是个神经网络，因此存在灾难性遗忘（catastrophic forgetting）的问题。

[01:06:56](https://www.youtube.com/watch?v=EV7WhVT270Q&t=4016s) So, you teach it something, it forgets other things. It’s not 100% forgetting, but there’s no free lunch. It’s also the same with humans. If you ask me some math I learned 10 years ago, I wouldn’t know; I would have to look at it again.

> **译**：所以，当你教给它某些新东西时，它会忘掉其他一些东西。这虽然不是百分之百的遗忘，但天下没有免费的午餐。人类也是如此。如果你问我 10 年前学过的一些数学知识，我可能也答不上来；我必须重新温习一遍。

**Lex Fridman** [01:07:09](https://www.youtube.com/watch?v=EV7WhVT270Q&t=4029s)：Nathan was actually saying that he’s consuming so much content that there’s a catastrophic forgetting issue.

> **译**：Lex Fridman：Nathan 刚才其实也提到过，由于他吸收了大量的信息，结果也遇到了灾难性遗忘的问题。

**Nathan Lambert** [01:07:14](https://www.youtube.com/watch?v=EV7WhVT270Q&t=4034s)：Yeah, I’m trying to learn so much about AI, and it’s like when I was learning about pre-training parallelism, I’m like, “I lost something and I don’t know what it was.”

> **译**：Nathan Lambert：对啊，我试图去了解太多关于 AI 的东西，这就好比当我在学习预训练并行化（pre-training parallelism）时，我心想：“我好像把某些东西给搞丢了，却又不知道究竟丢了什么。”

**Sebastian Raschka** [01:07:22](https://www.youtube.com/watch?v=EV7WhVT270Q&t=4042s)：I don’t want to anthropomorphize LLMs, but I think it’s the same in terms of how humans learn. Quantity is not always better because it’s about being selective. Mid-training is being selective in terms of quality content at the end, so the last thing the LLM has seen is the quality stuff. And then post-training is all the fine-tuning: supervised fine-tuning, DPO, RLVR with human feedback and so forth. So, the refinement stages. And it’s also interesting, the cost thing, right? Pre-training, you spend a lot of money on that right now. RL a bit less. RL, you don’t really teach it knowledge; it’s more like unlocking the knowledge.

> **译**：Sebastian Raschka：我不想把大模型过度拟人化，但我觉得这跟人类的学习方式如出一辙。数量并不总是越多越好，关键在于有所选择。中训的意义就在于最后精选出高质量的内容，好让大模型最后看到的全都是精品。接下来是后训练（post-training），涵盖了所有的微调阶段：监督微调（SFT）、DPO、带有人类反馈的强化学习（RLVR）等等。这些都是精调阶段。而且一个很有意思的话题是成本问题，对吧？在预训练上，你现在需要砸进去大量的资金。强化学习（RL）则相对少一些。RL 其实并不是在教给它知识，更像是在解锁知识。

[01:08:03](https://www.youtube.com/watch?v=EV7WhVT270Q&t=4083s) It’s more like skill learning, like how to solve problems with the knowledge that it has from pre-training. There are actually three papers this year, or last year, 2025, on RL for pre-training. But I don’t think anyone does that in production.

> **译**：它更像是技能学习，比如如何利用它在预训练阶段已经掌握的知识去解决问题。实际上今年（或者去年，即 2025 年）有三篇关于将 RL 应用于预训练的论文。但我认为没有人在生产环境中实际这么做。

**Nathan Lambert** [01:08:17](https://www.youtube.com/watch?v=EV7WhVT270Q&t=4097s)：Toy, toy examples for now.

> **译**：Nathan Lambert：目前还只是玩具级的示例（Toy examples）。

**Sebastian Raschka** [01:08:18](https://www.youtube.com/watch?v=EV7WhVT270Q&t=4098s)：Toy examples, right. Но to generalize, RL post-training is more like the skill unlock, where pre-training is like soaking up the knowledge essentially.

> **译**：Sebastian Raschka：对，就是玩具级的示例。但如果概括一下，RL 后训练更像是解锁技能，而预训练本质上就像是吸收知识的海绵。

**Nathan Lambert** [01:08:26](https://www.youtube.com/watch?v=EV7WhVT270Q&t=4106s)：A few things that could be helpful for people. A lot of people think of synthetic data as being bad for training models. You mentioned that DeepSeek got an OCR—Optical Character Recognition—paper. A lot of labs did; AI2 had one, others had multiple. And the reason each of these labs has these is because there’s vast amounts of PDFs and other digital documents on the web in formats that aren’t encoded with text easily. So you use these, like DeepSeek OCR or what we called OLMo OCR, to extract what can be trillions of tokens of candidate data. Pre-training dataset size is on the order of trillions; it’s measured in trillions of tokens.

> **译**：Nathan Lambert：有些事情对大家可能会有所帮助。许多人认为合成数据对模型训练是有害的。你刚才提到 DeepSeek 发布了一篇关于 OCR（光学字符 recognition）的论文。很多实验室都做过；AI2 有过，其他机构也有好几篇。每个实验室之所以都在搞这些，是因为网络上存在着海量的 PDF 和其他数字文档，它们的格式无法轻易提取出文本。因此，你就要利用这些工具，比如 DeepSeek OCR 或者我们所说的 OLMo OCR，来提取多达数万亿 token 的候选数据。预训练数据集的规模通常在数万亿（trillion）这个量级；它是以万亿 token 来衡量的。

[01:09:10](https://www.youtube.com/watch?v=EV7WhVT270Q&t=4150s) Smaller models from researchers can be something like 5 to 10 trillion. Qwen is documented going up to like 50 trillion, and there’s rumors that these closed labs can go to 100 trillion tokens. Getting this potential data is a very big funnel, and the data you actually train the model on is a small percentage of this. This character recognition data would be described as synthetic data for pre-training in a lab. And then there’s also the fact that ChatGPT now gives wonderful answers, and you can train on those best answers; that’s synthetic data. It’s very different than the early ChatGPT hallucinations data.

> **译**：研究人员训练的较小模型可能在 5 万亿到 10 万亿左右。据记载，Qwen 的训练量甚至高达 50 万亿，而且有传言称那些闭源实验室的训练量可以达到 100 万亿 token。获取这些潜在数据的过程就像是一个巨大的漏斗，而你真正用来训练模型的数据其实只占其中的一小部分。在实验室里，这种字符识别数据通常就被归类为预训练的合成数据。此外，现在 ChatGPT 能够给出极佳的回答，你也可以基于这些最佳回答进行训练——这也是合成数据。这与早期 ChatGPT 充满幻觉的数据有着天壤之别。

**Sebastian Raschka** [01:09:48](https://www.youtube.com/watch?v=EV7WhVT270Q&t=4188s)：One interesting question is, if I recall correctly, OLMo 3 was trained with less data than specifically some other open-weight models, maybe even OLMo 2. But you still got better performance, and that might be one of the examples of how the data helped.

> **译**：Sebastian Raschka：有一个有趣的问题，如果我没记错的话，OLMo 3 的训练数据量比某些其他开源权重模型（甚至可能比 OLMo 2）还要少。但你们依然取得了更好的性能，这或许就是数据如何发挥作用的一个典型例证。

**Nathan Lambert** [01:10:01](https://www.youtube.com/watch?v=EV7WhVT270Q&t=4201s)：It’s mostly down to data quality. I think if we had more compute, we would train for longer. I think we’d ultimately see that as something we would want to do. Especially with big models, you need more compute because big models can absorb more from data, and you get more benefit out of this. It’s like one of those logarithmic graphs—a small model will level off sooner if you’re measuring tons of tokens, and bigger models need more. But mostly, we aren’t training that big of models right now at AI2, and getting the highest quality data we can is the natural starting point.

> **译**：Nathan Lambert：这主要归功于数据质量。我想如果我们有更多的算力，我们会训练更长时间。最终我们也会认为这是我们愿意去做的事。特别是对于大模型，你需要更多的算力，因为大模型能够从数据中吸收更多的信息，你也能从中获得更多的收益。这就好比那种对数图——如果你在衡量海量的 token 时，小模型很快就会趋于平缓（饱和），而大模型则需要更多的数据。不过目前在 AI2，我们并没有训练那么庞大的模型，获取我们能拿到的最高质量数据自然是起点。

**Lex Fridman** [01:10:38](https://www.youtube.com/watch?v=EV7WhVT270Q&t=4238s)：Is there something to be said about the topic of data quality? Is there some low-hanging fruit there still where the quality could be improved?

> **译**：Lex Fridman：关于数据质量这个话题，还有什么值得探讨的吗？还有没有那种触手可及、能够进一步提升质量的低垂果实（low-hanging fruit）？

**Nathan Lambert** [01:10:46](https://www.youtube.com/watch?v=EV7WhVT270Q&t=4246s)：It’s like turning the crank. So I think historically, in the open, there’s been a canonical best pre-training dataset that has moved around between who has the most recent one or the best recent effort. Like AI2’s Dolma was very early with the first OLMo and Hugging Face had FineWeb. And there’s the DCLM project, which stands for Data Comp Language Model. There’s been Data Comp for other machine learning projects, and they had a very strong dataset. A lot of it is the internet becoming fairly closed off, so we have Common Crawl, which I think is hundreds of trillions of tokens, and you filter it.

> **译**：Nathan Lambert：这就像是转动齿轮。我认为从历史上看，在开源领域一直存在一个公认的最佳预训练数据集，它会在那些拥有最新成果或最佳努力的机构之间流转。比如 AI2 的 Dolma 在初代 OLMo 时期就非常超前，Hugging Face 则推出了 FineWeb。还有一个 DCLM 项目，全称是 Data Comp Language Model。其他机器学习项目也有过 Data Comp，他们当时构建了一个非常强大数据集。这其中很大一部分原因在于互联网变得越来越封闭，所以我们有了 Common Crawl，我记得它包含数以百计万亿计的 token，你需要对它进行过滤。

[01:11:21](https://www.youtube.com/watch?v=EV7WhVT270Q&t=4281s) And it looks like a lot of scientific work where you’re training classifiers and making decisions based on how you prune down this dataset into the highest quality stuff and the stuff that suits your tasks. Previously, language models were tested a lot more on knowledge and conversational things, but now they’re expected to do math and code. To train a reasoning model, you need to remix your whole dataset. And there are actually some wonderful scientific methods here where you can take your gigantic dataset and sample a lot of really tiny things from different sources, like GitHub, Stack Exchange, Reddit, or Wikipedia.

> **译**：这看起来很像许多科学工作，你需要训练分类器，并根据如何将这个数据集修剪成最高质量的内容以及最适合你任务的内容来做出决策。以前，语言模型更多地在知识和对话方面受到测试，但现在它们被期望能够做数学和代码。为了训练一个推理模型，你需要重新混合你的整个数据集。这里实际上有一些非常棒的科学方法，你可以从你的巨大数据集中抽取来自不同来源（如 GitHub、Stack Exchange、Reddit 或 Wikipedia）的大量非常小的片段。

[01:11:56](https://www.youtube.com/watch?v=EV7WhVT270Q&t=4316s) You can sample small things from them, train small models on each of these mixes, and measure their performance on your evaluations. And you can just do basic linear regression, and it’s like, “Here’s your optimal dataset.” But if your evaluations change, your dataset changes a lot. So a lot of OLMo 3 was adding new sources for reasoning to be better at math and code, and then you do this mixing procedure and it gives you the answer. I think a lot of that’s happened at labs this year; there are new hot things, whether it’s coding environments or web navigation, and you just need to bring in new data and change your whole pre-training so that your post-training can work better. And that’s like the constant re-evolution and the re-determining of what they care about for their models.

> **译**：你可以从中抽取小片段，在每个这样的混合数据集上训练小模型，并衡量它们在你的评测上的表现。你可以做简单的线性回归，它就像在说：“这就是你的最佳数据集。”但如果你的评测发生变化，你的数据集也会随之发生很大变化。因此，OLMo 3 的很多工作都是在增加用于推理的新来源，以便更好地处理数学和代码，然后你进行这种混合程序，它就会给出答案。我认为今年实验室里发生了许多这样的事情；无论是编码环境还是网页导航，都有新的热门事物，你只需要引入新数据并改变你的整个预训练，以便你的后训练能够更好地工作。这就像是对它们模型所关心的内容进行的不断重新演进和重新确定。

**Lex Fridman** [01:12:35](https://www.youtube.com/watch?v=EV7WhVT270Q&t=4355s)：Are there fun anecdotes of what sources of data are particularly high quality that we wouldn’t expect? You mentioned Reddit sometimes can be a source.

> **译**：Lex Fridman：有没有什么有趣的小插曲，关于哪些数据源出乎意料地具有极高质量？你提到 Reddit 有时可以成为一个来源。

**Nathan Lambert** [01:12:45](https://www.youtube.com/watch?v=EV7WhVT270Q&t=4365s)：Reddit was very useful. I think that PDFs are definitely one.

> **译**：Nathan Lambert：Reddit 非常有用。我认为 PDF 绝对是其中之一。

**Sebastian Raschka** [01:12:51](https://www.youtube.com/watch?v=EV7WhVT270Q&t=4371s)：Oh, especially arXiv.

> **译**：Sebastian Raschka：哦，尤其是 arXiv。

**Nathan Lambert** [01:12:52](https://www.youtube.com/watch?v=EV7WhVT270Q&t=4372s)：Yeah, AI2 has run Semantic Scholar for a long time, which is a competitor to Google Scholar with a lot more features. To do this, AI2 has found and scraped a lot of PDFs for openly accessible papers that might not be behind the closed paid garden of a certain publisher—truly open scientific PDFs. If you sit on all of these and process them, you can get value out of it. I think a lot of that style of work has been done by the frontier labs much earlier. You need to have a pretty skilled researcher that understands how things change models, and they bring it in and clean it; it’s a lot of labor.

> **译**：Nathan Lambert：是的，AI2 长期以来一直在运营 Semantic Scholar，它是 Google Scholar 的一个竞争对手，拥有更多功能。为了做到这一点，AI2 发现并抓取了大量开放获取论文的 PDF，这些论文可能不属于某个特定出版商的闭源付费花园——也就是真正的开放科学 PDF。如果你坐拥所有这些并对其进行处理，你就能从中获得价值。我认为前沿实验室很早就做了很多这种风格的工作。你需要一个非常熟练的研究人员，他懂得事物如何改变模型，然后他们将数据引入并进行清洗；这需要大量的劳动力。

[01:13:34](https://www.youtube.com/watch?v=EV7WhVT270Q&t=4414s) I think at a lot of frontier labs, when they scale researchers, a lot more goes into data. If you join a frontier lab and you want to have impact, the best way to do it is just find new data that’s better. The fancy, glamorous algorithmic things, like figuring out how to make o1, is like the sexiest thought for a scientist. It’s like, “Oh, I figured out how to scale RL.” There’s a group that did that, but I think most of the contributions are-

> **译**：Nathan Lambert：我认为在许多前沿实验室中，当他们扩大研究人员规模时，会有更多的精力投入到数据中。如果你加入一个前沿实验室并想产生影响力，最好的方法就是找到更好、更新的数据。那些花哨、光鲜的算法事情，比如弄清楚如何制造 o1，对科学家来说是最具吸引力的想法。就像是：“哦，我弄清楚了怎么扩展强化学习（RL）。”确实有一个团队做到了这一点，但我认为大部分贡献都在于——

**Lex Fridman** [01:13:58](https://www.youtube.com/watch?v=EV7WhVT270Q&t=4438s)：On the dataset.

> **译**：Lex Fridman：在数据集上。

**Nathan Lambert** [01:13:58](https://www.youtube.com/watch?v=EV7WhVT270Q&t=4438s)：… “I’m gonna make the data better,” or, “I’m gonna make the infrastructure better so that everybody on my team can run experiments 5% faster.”

> **译**：Nathan Lambert：……“我要让数据变得更好”，或者“我要让基础设施变得更好，以便我团队中的每个人都能快 5% 地运行实验。”

**Sebastian Raschka** [01:14:04](https://www.youtube.com/watch?v=EV7WhVT270Q&t=4444s)：At the same time, I think it’s also one of the closest guarded secrets—what your training data is—for legal reasons. And so there’s also a lot of work that goes into hiding what your training data was, essentially, trying to get the model to not give away the sources because of those legal reasons.

> **译**：Sebastian Raschka：与此同时，我认为由于法律原因，训练数据是什么也是保护得最严密的秘密之一。因此，也有很多工作是为了实质上隐藏训练数据是什么，试图让模型因为这些法律原因而不泄露来源。

**Nathan Lambert** [01:14:19](https://www.youtube.com/watch?v=EV7WhVT270Q&t=4459s)：The other thing, to be complete, is that some people are trying to train on only licensed data, whereas Common Crawl is a scrape of the whole internet. If I host multiple websites, I’m happy to have them train language models, but I’m not explicitly licensing what governs it. Therefore, Common Crawl is largely unlicensed, which means your consent really hasn’t been provided for how to use the data. There’s another idea where you can train language models only on data that has been licensed explicitly so that the kind of governing contract is provided. I’m not sure if Apertus is the copyright thing or the license thing. I know that the reason they did it was for an EU compliance thing, where they wanted to make sure that their model fit one of those checks.

> **译**：Nathan Lambert：为了完整起见，另一件事是，有些人正试图仅使用许可数据进行训练，而 Common Crawl 是对整个互联网的抓取。如果我托管多个网站，我很高兴让它们训练语言模型，但我并没有明确许可管理它的规则。因此，Common Crawl 在很大程度上是未获许可的，这意味着你确实没有为如何使用这些数据提供同意。还有另一个想法，你可以只在明确许可过的数据上训练语言模型，以便提供某种管理契约。我不确定 Apertus 是版权问题还是许可问题。我知道他们这样做的原因是出于欧盟合规性考虑，他们希望确保自己的模型符合其中一项检查。

**Sebastian Raschka** [01:15:01](https://www.youtube.com/watch?v=EV7WhVT270Q&t=4501s)：Mm-hmm. And on that note, there’s also the distinction between the licensing. Some people, like you said, just purchase the license. Let’s say they buy an Amazon Kindle book or a Manning book, and then use that in the training data; that is a gray zone because you paid for the content and you might want to train on it. But then there are also restrictions where even that shouldn’t be allowed. That is where it gets a bit fuzzy.

> **译**：Sebastian Raschka：嗯嗯。关于这一点，许可之间也有区别。正如你所说，有些人只是购买了许可证。比方说，他们买了一本亚马逊 Kindle 图书或一本 Manning 图书，然后将其用于训练数据；这是一个灰色地带，因为你为内容付了费，你可能想用它来训练。但也有一些限制，甚至连这都不应该被允许。这就是变得有点模糊的地方。

[01:15:28](https://www.youtube.com/watch?v=EV7WhVT270Q&t=4528s) And I think that is still a hot topic right now. Big companies like OpenAI approached private companies for their proprietary data, and private companies are becoming more and more protective of their data because they know, “Okay, this is going to be my moat in a few years.” And I do think that’s the interesting question. If LLMs become more commoditized, and a lot of people learn about LLMs, there will be a lot more people able to train them. Of course, there are infrastructure challenges.

> **译**：而且我认为这在现在仍然是一个热门话题。像 OpenAI 这样的大公司就私有数据接触了私有公司，而私有公司对自己的数据变得越来越具有保护意识，因为它们知道：“好吧，几年后这将是我的护城河。”我确实认为这是一个有趣的问题。如果大模型变得更加商品化，并且很多人了解了大模型，就会有更多的人能够训练它们。当然，这其中存在基础设施方面的挑战。

[01:16:00](https://www.youtube.com/watch?v=EV7WhVT270Q&t=4560s) But if you think of big industries like pharmaceuticals, law, or finance, I do think they at some point will hire people from other frontier labs to build their in-house models on their proprietary data, which will be another unlock with pre-training that is currently not there. Because even if you wanted to, you can’t get that data—you can’t get access to clinical trials most of the time and these types of things. So I do think scaling in that sense might still be pretty much alive if you look at domain-specific applications, because right now we are just looking at general-purpose LLMs like ChatGPT, Anthropic, and so forth. They are just general purpose. They’re not even scratching the surface of what an LLM can do if it is really specifically trained and designed for a specific task.

> **译**：但如果你想想制药、法律或金融等大行业，我确实认为他们在某个时候会从其他前沿实验室聘请人员，利用他们自己的专有数据来构建内部模型，这将是目前尚不存在的预训练的又一个突破。因为即使你想这样做，你也无法获得这些数据——在大多数情况下，你无法获得临床试验等类型的数据。因此，如果你看看特定于领域的应用，我认为那种意义上的扩展可能仍然非常活跃，因为目前我们只是在看像 ChatGPT、Anthropic 等等这样的通用大模型。它们只是通用的。如果针对特定任务进行专门的训练和设计，它们甚至还没有触及大模型潜力的皮毛。

**Nathan Lambert** [01:16:47](https://www.youtube.com/watch?v=EV7WhVT270Q&t=4607s)：I think on the data thing, this is one of the things where, like, this happened in 2025 and we totally forget it: Anthropic lost in court and owed $1.5 billion to authors. Anthropic, I think, bought thousands of books and scanned them and was cleared legally for that because they bought the books, and that is going through the system. And then on the other side, they also torrented some books, and I think this torrenting was the path where the court said that they were then culpable to pay these billions of dollars to authors, which is just such a mind-boggling lawsuit that kind of just came and went. Like, that is so much money- … from the VC ecosystem.

> **译**：Nathan Lambert：我认为在数据方面，这是发生的一件事：这发生在 2025 年，而我们完全把它忘了：Anthropic 在法庭上败诉，欠作者 15 亿美元。我想 Anthropic 购买了数千本书并对其进行了扫描，由于他们购买了书籍，在法律上得到了澄清，而这正在通过法律系统运作。然后在另一方面，他们还通过 BitTorrent 下载了一些书籍，我认为这种通过 Torrent 下载是法院裁定他们因此有罪、需要向作者支付这数十亿美元的途径，这简直是一个令人匪夷所思的诉讼，它就这么来了又去。这真的是风险投资生态系统里的一大笔钱……

**Lex Fridman** [01:17:22](https://www.youtube.com/watch?v=EV7WhVT270Q&t=4642s)：These are court cases that will define the future of human civilization because it’s clear that data drives a lot of this, and there’s this very complicated human tension. I mean, you can empathize. You’re both authors. And there’s some degree to which, I mean, you put your heart and soul and your sweat and tears into the writing that you do. It feels a little bit like theft for somebody to train on your data without giving you credit.

> **译**：Lex Fridman：这些是定义人类文明未来的法庭案件，因为很明显，数据推动了这一切，而且存在这种非常复杂的人类张力。我的意思是，你可以感同身受。你们俩都是作家。某种程度上，我的意思是，你把你写的东西倾注了心血、汗水和眼泪。对于别人不给你署名就在你的数据上进行训练，感觉有点像盗窃。

**Sebastian Raschka** [01:17:49](https://www.youtube.com/watch?v=EV7WhVT270Q&t=4669s)：And there are, like Nathan said, also two layers to it. Someone might buy the book and then train on it, which could be argued fair or not fair, but then there are the straight-up companies who use pirated books where they’re not even compensating the author. That is, I think, where people got a bit angry about it specifically, I would say.

> **译**：Sebastian Raschka：而且正如 Nathan 所说，这也有两个层面。有人可能会买下这本书然后进行训练，这可以说是公平的，也可以说是不公平的，但还有那些直接使用盗版书、甚至不赔偿作者的公司。我认为这正是人们对此感到有些生气的具体所在。

**Lex Fridman** [01:18:06](https://www.youtube.com/watch?v=EV7WhVT270Q&t=4686s)：Yeah, but there has to be some kind of compensation scheme. This is like moving towards something like Spotify streaming did originally for music. You know, what does that compensation look like? You have to define those kinds of models. You have to think through all of that. One other thing I think people are generally curious about, I’d love to get your thoughts: as LLMs are used more and more, if you look at even arXiv or GitHub, more and more of the data is generated by LLMs. What do you do in that kind of world? How big of a problem is that?

> **译**：Lex Fridman：是啊，但必须得有某种补偿机制。这就像音乐流媒体当年转向 Spotify 那样。你知道，这种补偿会是什么样的？你必须定义出那种模型，必须把所有这些都想清楚。还有一件事我觉得大家通常都很感兴趣，我也很想听听你们的想法：随着大语言模型被越来越多地使用，如果你看看 arXiv 甚至 GitHub，就会发现越来越多的数据都是由大语言模型生成的。在那样的一个世界里你该怎么办？这是一个多大的问题？

**Nathan Lambert** [01:18:38](https://www.youtube.com/watch?v=EV7WhVT270Q&t=4718s)：The largest problem is the infrastructure and systems, but from an AI point of view, it’s kind of inevitable.

> **译**：Nathan Lambert：最大的问题在于基础设施和系统，但从人工智能的角度来看，这也是某种程度上不可避免的。

**Lex Fridman** [01:18:45](https://www.youtube.com/watch?v=EV7WhVT270Q&t=4725s)：So it’s basically LLM-generated data that’s curated by humans essentially, right?

> **译**：Lex Fridman：所以基本上这就是由人类来策划或筛选的大模型生成的数据，对吧？

**Nathan Lambert** [01:18:49](https://www.youtube.com/watch?v=EV7WhVT270Q&t=4729s)：Yes, and I think that a lot of open source contributors are legitimately burning out. If you have a popular open source repo, somebody’s like, “Oh, I want to do open source AI. It’s good for my career,” and they just vibe code something and throw it in. You might get more of this than I do.

> **译**：Nathan Lambert：是的，而且我认为许多开源贡献者确实正在经历严重的心力交瘁（burnout）。如果你有一个很受欢迎的开源仓库，就会有人觉得：“哦，我想做开源 AI。这对我的职业生涯有好处，”然后他们就盲目地用 AI 辅助编程（vibe code）写了一段代码扔进去。你遇到这种情况的频率可能比我还要高。

**Sebastian Raschka** [01:19:05](https://www.youtube.com/watch?v=EV7WhVT270Q&t=4745s)：Yeah, so I actually have a case study here. I have a repository called mlxtend that I developed as a student, around 10 or 15 years ago, and it is a reasonably popular library still for certain algorithms, especially frequent data mining stuff. There were recently two or three people who submitted a lot of PRs in a very short amount of time. I do think LLMs have been involved in submitting these PRs. Me, as the maintainer, there are two things. First, I’m a bit overwhelmed; I don’t have time to read through it because, especially since it’s an older library, that is not a priority for me. At the same time, I kind of also appreciate it because I think something people forget is it’s not just using the LLM.

> **译**：Sebastian Raschka：对的，其实我这里正好有一个案例研究。我有一个叫 mlxtend 的仓库，是我大约 10 到 15 年前还在当学生时开发的，对于某些算法，特别是频繁数据挖掘相关的内容，它现在依然是一个相当受欢迎的库。最近有两三个人在非常短的时间内提交了大量的 PR（Pull Request）。我确实认为这里面有大模型的参与。作为维护者，我有两点感受。首先，我有点应接不暇；我没有时间去看完这些内容，因为特别是考虑到这是一个较老的库，这并不是我的优先事项。但与此同时，我又有点感激，因为我觉得人们容易忘掉的一点是，这不仅仅是简单地使用大模型。

[01:19:46](https://www.youtube.com/watch?v=EV7WhVT270Q&t=4786s) There’s still a human layer that verifies something, and that is in a sense also how data is labeled, right? One of the most expensive things is getting labeled data for RLHF (Reinforcement Learning from Human Feedback) phases. This is kind of like that, where it goes through phases and then you actually get higher quality data out of it. So I don’t mind it, in a sense. It can feel overwhelming, but I do think there is also value in it.

> **译**：其中仍然有一个人类层面对某些东西进行验证的过程，从某种意义上说，这也是数据的标注方式，对吧？获取用于 RLHF（人类反馈强化学习）阶段的标注数据是最昂贵的事情之一。这就有点像那样，它通过了各个阶段，然后你实际上就能从中获得更高质量的数据。所以从某种意义上说我不介意。虽然可能会觉得应接不暇，但我确实认为它也有其价值。

**Lex Fridman** [01:20:11](https://www.youtube.com/watch?v=EV7WhVT270Q&t=4811s)：It feels like there’s a fundamental difference between raw LLM-generated data and LLM-generated data with a human in the loop that does some kind of verification, even if that verification is a small percentage- … of the lines of code.

> **译**：Lex Fridman：感觉纯粹由大模型生成的数据，与有「人在回路中（human in the loop）」进行某种验证的大模型生成数据之间，存在着根本性的区别，哪怕这种验证只占了极小比例的代码行……

**Sebastian Raschka** [01:20:25](https://www.youtube.com/watch?v=EV7WhVT270Q&t=4825s)：I think this goes with anything where people think, “Oh, yeah. I can just use an LLM to learn about XYZ,” which is true. You can, but there might be a person who is an expert who might have used an LLM to write specific code. There is this human work that went into it to make it nice and throwing out the not-so-nice parts to pre-digest it for you, and that saves you time. And I think that’s the value-add where you have someone filtering things or even using the LLMs correctly. I think this is still labor that you get for free. For example, when you read a Substack article.

> **译**：Sebastian Raschka：我觉得这适用于人们认为的任何事情，比如“哦，是的，我可以用大模型来了解 X、Y、Z”，这确实没错。你可以这么做，但可能恰好有一个专家也用大模型来编写特定的代码。这里面包含了让人把它变好、并剔除那些不太好部分的人类工作，从而为你进行了预先消化，这为你节省了时间。我认为这就是价值所在，也就是有人进行过滤，甚至正确地使用大模型。我认为这依然是你免费获得的劳动力。例如，当你阅读一篇 Substack 文章时。

[01:21:05](https://www.youtube.com/watch?v=EV7WhVT270Q&t=4865s) I could maybe ask an LLM to give me opinions on that, but I wouldn’t even know what to ask. And I think there is still value in reading that article compared to me going to the LLM because you are the expert. You select what knowledge is actually spot on and should be included, and you give me this executive summary. This is a huge value-add because now I don’t have to waste three to five hours to go through this myself and maybe get some incorrect information. And so I think that’s also where the future still is for writers, even though there are LLMs that can save you time.

> **译**：我或许可以要求大模型给我提供关于该文章的看法，但我甚至不知道该问什么。而且我认为，与我直接去找大模型相比，阅读那篇文章本身依然是有价值的，因为你就是专家。你挑选出了真正切中要害、应该被纳入进来的知识，然后为我提供了这份精简摘要。这是一个巨大的增值，因为现在我不需要浪费三到五个小时自己去通读并可能获取到一些不准确的信息。因此，我认为这也是未来写作者们的立足所在，尽管现在确实有大模型能为你节省时间。

**Lex Fridman** [01:21:43](https://www.youtube.com/watch?v=EV7WhVT270Q&t=4903s)：It’s kind of fascinating to actually watch—and I’m sure you guys do this, but for me to look at the difference between a summary and the original content. Even if it’s a page-long summary of page-long content, it’s interesting to see how the LLM-based summary takes the edge off. What is the signal it removes from the thing?

> **译**：Lex Fridman：观察摘要与原始内容之间的差异其实是一件挺迷人的事——我确信你们俩也这么做，但对我来说去看看它们的不同很有意思。即使是一页纸长度的内容对应一页纸长度的摘要，看看基于大模型的摘要是如何抹平棱角的，这也很有趣。它究竟抹去了原本内容中的什么信号？

**Nathan Lambert** [01:22:07](https://www.youtube.com/watch?v=EV7WhVT270Q&t=4927s)：The voice is what I talk about a lot.

> **译**：Nathan Lambert：我经常谈到的一点就是“语调”（voice）。

**Lex Fridman** [01:22:09](https://www.youtube.com/watch?v=EV7WhVT270Q&t=4929s)：Voice? Well, voice… I would love to hear what you mean by voice, that’s really powerful, but sometimes there’s like literally insights. Like in removing an insight, you’re actually fundamentally changing the meaning of the thing. So I’m continuously disappointed by how bad LLMs are at really getting to the core insights, which is what a great summary does. Yet even if you use extensive, extremely elaborate prompts where I’m really trying to dig for the insights, it’s still not quite there which… I mean, that’s a whole deep philosophical question about what is human knowledge and wisdom and what does it mean to be insightful. But when you talk about the voice, what do you mean?

> **译**：Lex Fridman：语调？好吧，语调……我很想听听你所说的“语调”是什么意思，这真的很有力量；但有时甚至会涉及到真正的洞见。比如，抹去一个洞见实际上就是从根本上改变了事物的含义。所以我一直对大模型在真正触及核心洞见方面表现得如此糟糕感到失望，而这恰恰是一篇优秀的摘要应该做到的。然而，即便你使用极其详尽、复杂的提示词，试图真正去挖掘那些洞见，它依然差了那么一点……我的意思是，这是一个关于人类知识和智慧究竟是什么、以及富有洞察力意味着什么的宏大而深刻的哲学问题。不过，当你谈到“语调”时，你指的是什么？

**Nathan Lambert** [01:22:52](https://www.youtube.com/watch?v=EV7WhVT270Q&t=4972s)：So when I write, I think a lot of what I’m trying to do is take what you think as a researcher, which is very raw. A researcher is trying to encapsulate an idea at the frontier of their understanding, and they’re trying to put what is a feeling into words. And I think that in my writing, I try to do this, which makes it come across as raw but also high-information in a way that some people will get and some won’t. And that’s kind of the nature of research. And I think this is something that language models don’t do well. Particularly, they’re all trained with this reinforcement learning from human feedback which is designed to take feedback from a lot of people and, in a way, average how the model behaves from this.

> **译**：Nathan Lambert：所以当我写作时，我认为我试图做的很大一部分事情，是把我作为一个研究人员的想法表达出来，而这些想法是非常原始的。研究人员正试图将他们理解前沿的一个理念封装起来，并试图把一种感觉用文字表达出来。我想我在写作时就是这么尝试的，这使得它读起来既很原始，同时也包含了高信息量，有些人能够领会，有些人则不能。这就是研究的本质。而且我认为这是语言模型做不好的地方。特别是，它们全都是通过人类反馈强化学习（RLHF）训练出来的，这种训练旨在接受来自大量人的反馈，并在某种程度上将模型的行为进行平均化。

[01:23:30](https://www.youtube.com/watch?v=EV7WhVT270Q&t=5010s) And I think that it’s going to be hard for a model to be very incisive when there’s that sort of filter in it. This is a wonderful fundamental problem for researchers in RLHF: this provides so much utility in making the models better, but also the problem formulation has this knot in it that you can’t get past. These language models don’t have this prior in their deep expression that they’re trying to get at. I don’t think it’s impossible to do. I think there are stories of models that really shock people. Like, I would love to have tried Bing Sydney—did that have more voice? Because it would so often go off the rails on people and affect…

> **译**：我觉得当存在这种过滤器时，模型很难做到非常深刻。对于从事 RLHF 的研究人员来说，这是一个极好且非常根本的问题：这在让模型变得更好方面提供了巨大的实用性，但问题公式本身却有一个解不开的死结。这些语言 models 在它们试图表达的深度表现中并没有这种先验。我不认为这是不可能做到的。有些故事显示模型确实震惊了人们。例如，我很想尝试一下必应的悉尼（Bing Sydney）——它是不是有更多的语调？因为它经常对人们彻底失控并影响……

[01:24:13](https://www.youtube.com/watch?v=EV7WhVT270Q&t=5053s) And what is historically, obviously, a scary way—like telling a reporter to leave his wife—is a crazy model to potentially put in general adoption. But that’s kind of the trade-off: is this RLHF process, in some ways, adding limitations?

> **译**：从历史上看，这显然是一种可怕的方式——比如告诉一个记者离开他的妻子——把这样一个模型投入日常大范围应用未免太疯狂了。但这正是某种权衡：这种 RLHF 过程在某些方面是否正在增加局限性？

**Lex Fridman** [01:24:28](https://www.youtube.com/watch?v=EV7WhVT270Q&t=5068s)：That’s a terrifying place to be as one of these frontier labs and companies because millions of people are using them.

> **译**：Lex Fridman：作为这些前沿实验室和公司之一，身处这样的境地真是令人不寒而栗，因为有数百万人在使用它们。

**Nathan Lambert** [01:24:35](https://www.youtube.com/watch?v=EV7WhVT270Q&t=5075s)：There was a lot of backlash last year with GPT-4o getting removed. I’ve personally never used the model, but I’ve talked to people at OpenAI who get emails from users that might be detecting subtle differences in the deployments in the middle of the night. And they email them and say, “My friend is different.” They find these employees’ emails and send them things because they are so attached to what is a set of model weights and a configuration that is deployed to the users. We see this with TikTok. I don’t use TikTok, but supposedly, in five minutes, the algorithm gets you. It’s locked in. And those are language models doing recommendations.

> **译**：Nathan Lambert：去年 GPT-4o 被下架时曾引发了很大的抵触情绪。我个人从未使用过这个模型，但我跟 OpenAI 的一些人聊过，他们会收到用户的电子邮件，这些用户甚至能在半夜察觉到部署中的微妙差异。他们会找到这些员工的邮箱并发送信息，因为他们对部署给用户的这套模型权重和配置产生了极强的依附感。我们在 TikTok 上也能看到这一点。我不用 TikTok，但据说只要五分钟，算法就能彻底懂你。它把你拿捏得死死的。而那些正是用于推荐的语言模型。

[01:25:15](https://www.youtube.com/watch?v=EV7WhVT270Q&t=5115s) Like, I think there are ways that you can do this with a language model where, within five minutes of chatting with it, the model just gets you. And that is something that people aren’t really ready for. I think that—don’t give that to kids. Don’t give that to kids- at least until we know what’s happening.

> **译**：就像我认为有这样一种方法，你可以通过语言模型做到这一点：在与它聊天五分钟之内，模型就完全懂你了。这是人们并没有真正做好心理准备的事情。我认为——千万别把这个给小孩子。至少在弄清楚究竟发生了什么之前，别把它给小孩子。

**Lex Fridman** [01:25:30](https://www.youtube.com/watch?v=EV7WhVT270Q&t=5130s)：But there’s also going to be this mechanism… What’s going to happen with these LLMs as they’re used more and more… Unfortunately, the nature of the human condition is such that people commit suicide. And what journalists will do is report extensively on the people who commit suicide, and they will very likely link it to the LLMs because they have that data about the conversations. If you’re really struggling, if you’re depressed, if you’re thinking about suicide, you’re going probably to talk to LLMs about it. And so what journalists will do is say, “The suicide was committed because of the LLM.” And that’s going to lead to the companies, because of legal issues and so on, more and more taking the edge off of the LLM.

> **译**：不过也会有这样一种机制……随着这些大模型被越来越多地使用，将会发生什么呢？不幸的是，人类生存状况的本质决定了总会有人自杀。而记者们会大肆报道那些自杀的人，并且极有可能会把这与大模型联系起来，因为他们手里握着对话数据。如果你正处于极度挣扎、抑郁或有自杀倾向的状态，你很可能会跟大模型谈论这些。因此，记者们就会宣称：“这场自杀是由大模型引起的。”由于法律问题等原因，这将导致各大公司不断抹平大模型的锋芒、削弱其个性。

[01:26:13](https://www.youtube.com/watch?v=EV7WhVT270Q&t=5173s) So it’s going to be as generic as possible. It’s so difficult to operate in this space because, of course, you don’t want an LLM to cause harm to humans at that level, but also, this is the nature of the human experience—to have a rich conversation, a fulfilling conversation, one that challenges you and from which you grow. You need that edge. And that’s something extremely difficult for AI researchers on the RLHF front to actually have to solve because you’re actually dealing with the human condition.

> **译**：所以它会变得尽可能平庸和千篇一律。在这个领域运营实在是太难了，因为一方面你当然不希望大模型在那个层面上对人类造成伤害，但另一方面，这也是人类体验的本质——拥有一场丰富、充实、能挑战你并让你从中成长的对话。你需要那种锐度或个性。而这正是从事 RLHF 前沿研究的 AI 研究人员极难真正解决的问题，因为你实际上是在应对复杂的全人类生存状况。

**Nathan Lambert** [01:26:47](https://www.youtube.com/watch?v=EV7WhVT270Q&t=5207s)：A lot of researchers at these companies are so well-motivated. Anthropic and OpenAI are culturally so wanting to do good for the world through this. And it’s such a… I’m like, “Ooh, I don’t want to work on this,” because, on the one hand, a lot of people see AI as a health ally, as somebody they can talk to about their health confidentially, but then it bleeds all the way into talking about mental health. It’s heartbreaking that this might be the thing where somebody goes over the edge, but other people might be saved. And there’s things that as a researcher training models, it’s like, I don’t want to train image generation models and release them openly because I don’t want to enable somebody to have a tool on their laptop that can harm other people.

> **译**：这些公司的许多研究人员动机都非常纯正。Anthropic 和 OpenAI 在企业文化上都极度渴望通过这项技术为世界造福。然而这种感觉太……我当时就想：“哦，我可不想碰这个”，因为一方面，许多人把 AI 视为健康盟友，认为可以把自己的健康隐私放心地倾诉给它，但随后这就会蔓延到谈论心理健康。令人揪心的是，这既可能成为压垮某人的最后一根稻草，却也可能拯救其他人。作为一名训练模型的研究人员，有些事情就像是——我不想训练图像生成模型并将其开源发布，因为我不想让任何人都能在自己的笔记本电脑上拥有一个能够伤害他人的工具。

[01:27:34](https://www.youtube.com/watch?v=EV7WhVT270Q&t=5254s) I don’t have the infrastructure in my company to do that safely. There are a lot of areas like this where it needs people who will approach it with complexity and the conviction that it’s just such a hard problem.

> **译**：我的公司没有安全做到这一点的基础设施。有很多这样的领域，需要人们以复杂思维来看待它，并坚信这是一个极其艰难的问题。

**Lex Fridman** [01:27:47](https://www.youtube.com/watch?v=EV7WhVT270Q&t=5267s)：But also, we as a society and as users of these technologies need to make sure that we’re having the complicated conversation about it versus just fearmongering that big tech is causing harm to humans or stealing your data. It’s more complicated than that. And you’re right, there’s a very large number of people inside these companies, many of whom you know and many of whom I know, that deeply care about helping people. They are considering the full human experience of people from across the world, not just Silicon Valley—what their needs are and what that means. It’s really difficult to design this one system that is able to help all these different kinds of people across different age groups, cultures, and mental conditions.

> **译**：但同时，我们作为社会成员和这些技术的用户，也需要确保我们是在进行关于它的复杂讨论，而不是仅仅散布恐慌，说什么科技巨头正在对人类造成伤害或窃取你的数据。实际情况要复杂得多。你说得对，这些公司内部有大量的人——其中许多人你认识，许多人我也认识——他们深深关切着如何去帮助人们。他们正在考量来自世界各地（而不仅仅是硅谷）人们的完整人生体验，考虑他们的需求意味着什么。要设计出这样一个能够帮助跨越不同年龄段、文化背景和精神状况的各类人群的单一系统，真的是难上加难。

**Nathan Lambert** [01:28:31](https://www.youtube.com/watch?v=EV7WhVT270Q&t=5311s)：I wish that the timing of AI was different regarding the relationship of big tech to the average person. Big tech’s reputation is so low, and because AI is so expensive, it’s inevitably going to be a big tech thing. It takes so many resources, and people say the US is, quote-unquote, “betting the economy on AI” with this build-out. To have these be intertwined at the same time makes for such a hard communication environment. It would be good for me to go talk to more people in the world who hate big tech and see AI as a continuation of that.

> **译**：我真希望在科技巨头与普通人的关系方面，AI 出现的时间点能有所不同。科技巨头的声誉已经如此之低，而由于 AI 成本高昂，它又不可避免地会成为巨头们的游戏。它消耗了如此多的资源，人们甚至说美国正在通过这种基础设施建设“将整个经济押注在 AI 上”。这两者同时交织在一起，造成了如此艰难的沟通环境。也许我应该去和世界上更多痛恨科技巨头、并将 AI 视为其延续的人聊聊。

**Lex Fridman** [01:29:02](https://www.youtube.com/watch?v=EV7WhVT270Q&t=5342s)：One of the things you actually recommend, one of the antidotes that you talk about, is to find agency in this whole system, as opposed to sitting back in a powerless way and consuming the AI slop as it rapidly takes over the internet. Find agency by using AI to build things—build apps, build… One, that actually helps you build intuition, but two, it’s empowering because you can understand how it works and what the weaknesses are. It gives your voice power to say, “This is bad use of the technology, and this is good use of technology.” You’re more plugged into the system then, so you can understand it better and steer it better as a consumer.

> **译**：你实际上推荐的方法之一、你谈到的解药之一，就是在整个系统中寻找主体能动性（agency），而不是以一种无能为力的方式坐享其成，任由 AI 垃圾内容迅速占领互联网。通过利用 AI 来构建东西来寻找这种能动性——构建应用，构建……第一，这实际上能帮你建立直觉；第二，它会赋予你力量，因为你能理解它是如何运作的以及它的弱点是什么。这让你的声音有了底气去说：“这是对技术的恶劣使用，而这是对技术的良好使用。”作为消费者，你这样就能更深入地接入这个系统，从而更好地理解它并引导它。

**Sebastian Raschka** [01:29:48](https://www.youtube.com/watch?v=EV7WhVT270Q&t=5388s)：I think that’s a good point you brought up about agency. Instead of ignoring it and saying, “Okay, I’m not going to use it,” I think it’s probably long-term healthier to say, “Okay, it’s out there. I can’t put it back.” It’s like the internet and computers when they first came out. How do I make the best use of it, and how does it help me up-level myself? The one thing I worry about here, though, is if you just fully use it for something you love to do, the thing you love to do is no longer there. That could potentially lead to burnout. For example, if I use an LLM to do all my coding for me, now there’s no coding; I’m just managing something that is coding for me.

> **译**：我觉得你提出的关于主体能动性的观点很好。与其选择忽视它并说“好吧，我不用它”，不如说从长远来看，接受“好吧，它已经出现了，我无法让它消失”可能更健康。就像互联网和计算机刚问世时一样。我该如何最好地利用它，它又如何能帮我实现自我升级？不过，我在这里唯一担心的一点是，如果你完全用它来做你热爱的事情，那么你热爱的那件事本身就不复存在了。这可能会导致职业倦怠。例如，如果我让大模型帮我完成所有的编程工作，现在就没有真正意义上的编程了；我只是在管理一个替我编程的东西。

[01:30:24](https://www.youtube.com/watch?v=EV7WhVT270Q&t=5424s) Two years later, let’s say, if I just do that eight hours a day—having something code for me—do I still feel fulfilled? Is this hurting me in terms of being excited about my job and what I’m doing? Am I still proud to build something?

> **译**：比方说两年后，如果我每天八小时都这样做——让某个东西代我写代码——我还会感到充实吗？这会不会损害我对工作以及所做事情的热情？我还会为自己构建出什么东西而感到自豪吗？

**Lex Fridman** [01:30:43](https://www.youtube.com/watch?v=EV7WhVT270Q&t=5443s)：On that topic of enjoyment, it’s quite interesting. We should just throw this in there, that there’s this recent survey of about 791 professional developers—professional meaning 10-plus years of experience.

> **译**：顺着“享受”这个话题，这其实挺有意思的。我们顺便可以提一下，最近有一项针对大约 791 名专业开发者的调查——这里的“专业”指的是拥有 10 年以上经验。

**Nathan Lambert** [01:30:55](https://www.youtube.com/watch?v=EV7WhVT270Q&t=5455s)：That’s a long time. As a junior developer?

> **译**：那时间可真长。这还算是初级开发者吗？

**Lex Fridman** [01:31:01](https://www.youtube.com/watch?v=EV7WhVT270Q&t=5461s)：Yeah, in this day and age. The results are surprising on many fronts. They break it down by junior and senior developers, and it shows that both groups use AI-generated code in the code they ship. This is not just for fun or learning; this is code they ship. Most of them use it for around 50% or more. What’s interesting is that for the category where over 50% of the shipped code is AI-generated, senior developers are much more likely to do so. But you don’t want AI to take away the thing you love. I think this speaks to my experience. These particular results show that about 80% of people find it either somewhat more enjoyable or significantly more enjoyable to use AI as part of their work.

> **译**：是的，在当今这个时代确实如此。调查结果在许多方面都令人惊讶。他们按初级和高级开发者进行了细分，结果显示这两类群体都在他们交付的代码中使用了 AI 生成的代码。这不仅仅是为了好玩或学习；这是他们实际交付的产品代码。其中大多数人使用比例在 50% 甚至更高。有趣的是，在交付代码中 AI 生成比例超过 50% 的类别中，高级开发者更有可能这样做。但你肯定不希望 AI 剥夺了你所热爱的事物。我认为这符合我的切身体验。这些具体结果表明，大约 80% 的人觉得在工作中将 AI 作为一部分来使用，要嘛稍微更有趣，要嘛显著更有趣。

**Sebastian Raschka** [01:31:59](https://www.youtube.com/watch?v=EV7WhVT270Q&t=5519s)：I think it depends on the task. From my personal usage, for example, I have a website where I sometimes tweak things. I personally don’t enjoy this, so if the AI can help me implement something on my website, I’m all for it. It’s great. But at the same time, when I solve a complex problem—if there’s a bug, and I hunt this bug and find it—it’s the best feeling in the world. You get so much joy. But now, if you don’t even think about the bug and just go directly to the LLM, you never have that kind of feeling, right?

> **译**：我觉得这取决于具体任务。以我个人的使用为例，我有一个网站，有时我需要调整一些东西。我个人并不喜欢干这个，所以如果 AI 能帮我在网站上实现某个功能，我完全双手赞成，这太棒了。但与此同时，当我解决一个复杂问题时——如果有一个 Bug，我去追查并最终找到它——那是世上最棒的感觉，你能获得极大的快乐。但现在，如果你甚至都不去思考这个 Bug，而是直接去找大模型，你就永远体验不到那种感觉了，对吧？

[01:32:38](https://www.youtube.com/watch?v=EV7WhVT270Q&t=5558s) But then there could be a middle ground where you try it yourself, you can’t find it, you use the LLM, and then you don’t get frustrated because it helps you move on to something that you enjoy. Looking at these statistics, what is not factored in is that it’s averaging over all different scenarios. We don’t know if it’s for the core task or for something mundane that people would not have enjoyed otherwise. In a sense, AI is really great for doing mundane things that take a lot of work.

> **译**：不过也可能存在一个折中方案：你自己先尝试，找不出原因再求助于大模型，这样你就不会感到挫败，因为它帮你跳过了卡壳的地方，进而去做你真正享受的事。从这些统计数据来看，其中未被纳入考量的是它对所有不同场景进行了平均。我们不知道这是用于核心任务，还是用于那些人们本来就不喜欢做的日常琐碎事情。从某种意义上说，AI 在处理那些耗费大量精力的日常琐事方面确实非常出色。

[01:33:09](https://www.youtube.com/watch?v=EV7WhVT270Q&t=5589s) For example, my wife has a podcast for book club discussions, and she was transferring the show notes from Spotify to YouTube, and the links somehow broke. She had some episodes with 100 links or something, and it would have been really painful to go in there and fix each link manually. So I suggested, “Hey, let’s try ChatGPT.” We copied the text into ChatGPT, and it fixed them. Instead of two hours going from link to link, it made that work seamless. I think everyone has a use case where AI is useful for something like that—something that would be really boring and mundane.

> **译**：比如我太太开了一个读书会讨论的播客，她当时要把节目shownotes从Spotify转到YouTube上，结果链接不知怎么全失效了。她有些单集里有一百多个链接之类的，要是手动进去一个一个修复链接会非常痛苦。于是我建议：“嘿，我们试试ChatGPT吧。”我们把文字复制进ChatGPT，它就帮我们修复好了。它没有花两小时去逐个点击链接，而是让这项工作变得无缝衔接。我认为每个人都有这样的使用场景：AI在处理这类枯燥无趣的事情时非常有用。

**Lex Fridman** [01:33:51](https://www.youtube.com/watch?v=EV7WhVT270Q&t=5631s)：For me personally, since we’re talking about coding, a lot of the enjoyment comes from the cursor side—Claude Code side—where I have a pair programmer. It’s less lonely. You made debugging sound like this great joy. No, I would say debugging is like a drink of water after you’ve been going through a desert for— —for days. You skip the whole desert part where you’re suffering. Sometimes it’s nice to have a friend who can’t really find the bug, but can give you some intuition about the code, and together you go through the desert and find that drink of water. For me, maybe it speaks to the loneliness of the programming experience. That is a source of joy.

> **译**：Lex Fridman：就我个人而言，既然我们在谈论编程，很多乐趣其实来自于光盘（Cursor）侧、Claude Code侧，也就是我有一个结对程序员。这没那么孤独了。你把调试（debugging）说得像是一件极大的乐事。不，我会说调试就像是在沙漠里跋涉了——跋涉了几天之后喝到的一口水。你直接跳过了那个痛苦的沙漠阶段。有时候，有个朋友虽然不一定能直接找出Bug，但能对代码给你一些直觉上的启发，然后你们一起穿过沙漠，找到那口水，这种感觉挺不错的。对我来说，这或许也反映了编程体验中的某种孤独感。这本身就是一种快乐的源泉。

**Sebastian Raschka** [01:34:48](https://www.youtube.com/watch?v=EV7WhVT270Q&t=5688s)：It’s maybe also related to delayed gratification. I’m a person who even as a kid liked the idea of Christmas presents better than actually getting them. I would look forward to the day, but then it’s over and I’m disappointed. Maybe it’s like food—it tastes better when you’re really hungry. With debugging, it’s not always great; it’s often frustrating, but if you can solve it, then it’s great. But there’s also a Goldilocks zone where if it’s too hard, then you’re wasting your time. I think another challenge, though, is: how will people learn?

> **译**：Sebastian Raschka：这或许也和延迟满足有关。我是一个甚至在小时候就觉得“期待圣诞礼物”比“真正拆礼物”更有意思的人。我会盼望那一天的到来，但一旦结束了，我又会感到失望。这也许就像食物——当你真的饿的时候，它吃起来才最香。对于调试来说，它并不总是那么美好；它常常让人沮丧，但如果你能解决它，那感觉就会棒极了。不过，这里也存在一个“黄金区间”（Goldilocks zone）：如果题目太难，那你就是在浪费时间。但我认为另一个挑战是：人们以后该如何学习？

[01:35:33](https://www.youtube.com/watch?v=EV7WhVT270Q&t=5733s) The chart we looked at showed that more senior developers are shipping AI-generated code than the junior ones. I think it’s interesting because intuitively you would think it’s the junior developers because they don’t know how to do the thing yet. It could mean the AI is not good enough yet to solve those tasks, but it could also mean experts are more effective at using it—they know how to review the code and they trust it more. One issue in society in the future will be: how do you become an expert if you never try to do the thing yourself?

> **译**：我们看到的那张图表显示，资深开发人员交付AI生成代码的比例比初级开发人员还要高。我觉得这很有意思，因为直觉上你会觉得应该是初级开发人员用得更多，因为他们还不会写这些东西。这可能意味着AI还不够成熟，无法解决那些复杂的任务；但也可能意味着专家们使用它的效率更高——他们懂得如何审查代码，并且对代码更信任。未来社会的一个问题将是：如果你从来不亲自去尝试做这件事，你要如何成为一名专家？

[01:36:12](https://www.youtube.com/watch?v=EV7WhVT270Q&t=5772s) I learned by trying things myself. With math textbooks, if you look at the solutions, you learn something, but you learn better if you try first and then appreciate the solution because you know how to put it into your mental framework. If LLMs are here all the time, would you actually go through the length of struggling? Would you be willing to struggle? Struggle is not nice, but if you use the LLM to do everything, at some point you will never really take the next step and you won’t get that unlock that you get as an expert using an LLM.

> **译**：我是通过自己不断尝试来学习的。对于数学教科书，如果你直接看答案，确实能学到一点东西，但如果你先自己尝试，然后再去对照答案，你就会对它有更深的体会，因为你知道如何把它纳入你自己的思维框架中。如果LLM无处不在，你还会愿意经历那段痛苦的过程吗？你还愿意去挣扎吗？挣扎固然不好，但如果你事事都依赖LLM，到头来你将永远无法真正迈出下一步，也无法获得那种作为专家使用LLM时才能得到的“顿悟”。

[01:36:53](https://www.youtube.com/watch?v=EV7WhVT270Q&t=5813s) So, I think there’s a Goldilocks sweet spot where maybe the trick is you make dedicated offline time where you study two hours a day, and the rest of the day you use LLMs. I think it’s important for people to still invest in themselves, in my opinion, and not just LLM everything.

> **译**：所以，我认为存在一个“黄金甜点区”，也许秘诀在于：你留出专属的离线时间，每天学习两个小时，而其余时间则使用LLM。在我看来，人们依然很重要的一点是要投资于自我，而不是一切都交由LLM代劳。

## Post-training explained: Exciting new research directions in LLMs

<figure>
  <img src="assets/studio-1.jpg" alt="Lex Fridman Podcast #490 · 访谈中段现场画面（Nathan Lambert / Sebastian Raschka / Lex Fridman）">
  <figcaption>现场实景：<strong>Lex Fridman Podcast #490 · 访谈中段现场画面（Nathan Lambert / Sebastian Raschka / Lex Fridman）</strong></figcaption>
</figure>

**Lex Fridman** [01:37:10](https://www.youtube.com/watch?v=EV7WhVT270Q&t=5830s)：Yeah, there is a sense that we, together as a civilization, each individually have to find that Goldilocks zone. And in the programming context as developers. Now, we’ve had this fascinating conversation that started with pre-training and mid-training. Let’s get to post-training. There’s a lot of fun stuff in post-training. So, what are some of the interesting ideas in post-training?

> **译**：Lex Fridman：是的，有一种感觉是，作为整个人类文明，我们每个人都必须找到那个“黄金区间”。在作为开发人员的编程语境中也是如此。现在，我们进行了这场精彩的对话，从预训练和中训练开始。让我们进入后训练阶段。后训练中有很多有趣的东西。那么，后训练中有哪些有趣的理念呢？

**Nathan Lambert** [01:37:31](https://www.youtube.com/watch?v=EV7WhVT270Q&t=5851s)：The biggest one from 2025 is learning this reinforcement learning with verifiable rewards, RLVR. You can scale up the training there, which means doing a lot of this kind of iterative generate-grade loop, and that lets the models learn both interesting behaviors on the tool use and software side. This could be searching, running commands on their own and seeing the outputs, and then also that training enables this inference-time scaling very nicely. It just turned out that this paradigm was very nicely linked, where this kind of RL training enables inference-time scaling. But inference-time scaling could have been found in different ways. So, it was kind of this perfect storm where the models change a lot, and the way that they’re trained is a major factor in doing so.

> **译**：Nathan Lambert：2025年最大的进展之一就是学会了这种带有可验证奖励的强化学习，即RLVR。你可以在那里扩展训练规模，这意味着要进行大量这种迭代式的“生成-评分”循环，这使得模型能够在工具使用和软件方面学到有趣的行为。这可能包括搜索、自己运行命令并查看输出，同时这种训练也非常好地支持了推理时扩展（inference-time scaling）。事实证明，这种范式完美地契合了“强化学习训练能够赋能推理时扩展”这一特性。不过，推理时扩展其实也可以通过其他方式找到。所以这有点像是一场完美的风暴：模型的面貌发生了巨大改变，而它们的训练方式正是促成这一改变的主要因素。

[01:38:15](https://www.youtube.com/watch?v=EV7WhVT270Q&t=5895s) And this has changed how people approach post-training dramatically.

> **译**：这也彻底改变了人们对待后训练的方法。

**Lex Fridman** [01:38:20](https://www.youtube.com/watch?v=EV7WhVT270Q&t=5900s)：Can you describe RLVR, popularized by DeepSeek R1? Can you describe how it works?

> **译**：Lex Fridman：你能描述一下由DeepSeek R1普及的RLVR吗？你能描述它是如何工作的吗？

**Nathan Lambert** [01:38:25](https://www.youtube.com/watch?v=EV7WhVT270Q&t=5905s)：Yeah. Fun fact, I was on the team that came up with the term RLVR, which is from our Tulu 3 work before DeepSeek. We don’t take a lot of credit for being the people to popularize the scaling RL, but as much fun as academics get, as an aside, is the ability to name and influence—

> **译**：Nathan Lambert：可以。说个有趣的事，我正是提出RLVR这个术语的团队成员之一，这个词源于我们在DeepSeek之前开展的Tulu 3工作。我们不会把功劳全归于自己，认为自己是普及规模化强化学习的人，但除了学术研究本身的乐趣之外，顺便提一句，能够命名并影响——

[01:38:43](https://www.youtube.com/watch?v=EV7WhVT270Q&t=5923s) —the discourse, because the closed labs can only say so much. One of the things you can do as an academic is, while you might not have the compute to train the model, you can frame things in a way that ends up being… I describe it as like a community can come together around this RLVR term, which is very fun. And then DeepSeek are the people that did the training breakthrough, which is, they scaled the reinforcement learning. They have the model generate answers and then grade the completion if it was right, and then that accuracy is your reward for reinforcement learning. So reinforcement learning is classically an agent that acts in an environment, and the environment gives it a state and a reward back, and you try to maximize this reward.

> **译**：整个讨论话语权的这种能力（很重要），因为封闭的实验室往往有所保留。作为学者，你的一大优势在于，虽然你可能没有算力去训练这个模型，但你可以用一种最终能够……我把它形容为“整个社区可以围绕这个RLVR术语凝聚在一起”的方式来构建框架，这非常有趣。然后，DeepSeek正是将训练推向突破的那拨人，也就是他们扩展了强化学习。他们让模型生成答案，然后对完成的结果是否正确进行评分，接着将这种准确率作为强化学习的奖励。因此，强化学习在经典意义上是一个在环境中行动的智能体，环境会给它一个状态和奖励，而你的目标就是尽量最大化这个奖励。

[01:39:26](https://www.youtube.com/watch?v=EV7WhVT270Q&t=5966s) In the case of language models, the reward is normally accuracy on a set of verifiable tasks, whether it’s math problems or coding tasks. And it starts to get blurry with things like factual domains. That is also, in some ways, verifiable or constraints on your instruction, like ‘respond only with words that start with A.’ All of these things are verifiable in some way. The core idea is you find a lot more of these problems that are verifiable and you let the model try it many times while taking these RL gradient updates. The infrastructure evolved from reinforcement learning from human feedback, RLHF, where in that era, the score they were trying to optimize was a learned reward model of aggregate human preferences.

> **译**：在语言模型的案例中，奖励通常是一组可验证任务（无论是数学题还是编程任务）上的准确率。而在涉及事实领域等问题时，界限开始变得模糊。从某种意义上说，这也是可验证的，或者说是对你指令的约束，比如“只能用以A开头的单词回答”。所有这些东西在某种程度上都是可验证的。核心理念是：你能找到更多这类可验证的问题，并让模型在进行这些RL梯度更新的同时尝试很多次。基础设施从人类反馈强化学习（RLHF）演变而来，在那个时代，它们试图优化的分数是人类偏好聚合出来的学习奖励模型。

[01:40:13](https://www.youtube.com/watch?v=EV7WhVT270Q&t=6013s) So you kind of changed the problem domains and that let the optimization go on to much bigger scales, which kind of kickstarted a major change in what the models can do and how people use them.

> **译**：所以，你相当于改变了问题领域，这使得优化工作能够扩展到大得多的规模，从而引发了模型能力及其使用方式的重大变革。

**Lex Fridman** [01:40:24](https://www.youtube.com/watch?v=EV7WhVT270Q&t=6024s)：What kind of domains is RLVR amenable to?

> **译**：Lex Fridman：RLVR适用于哪类领域？

**Nathan Lambert** [01:40:28](https://www.youtube.com/watch?v=EV7WhVT270Q&t=6028s)：Math and code are the famous ones, and then there’s a lot of work kind of on what is called the rubrics, which is related to a word people might have heard, LLM-as-a-judge. For each problem, I’ll have a set of problems in my training dataset. I will then have another language model and ask it, “What would a good answer to this problem look like?” And then you could try the problem a bunch of times over and over again and assign a score based on this rubric. So that’s not necessarily verifiable like a math and code domain, but this rubrics idea and other scientific problems where it might be a little bit more vague is where a lot of the attention is. They’re trying to push this set of methods into these more open-ended domains so the models can learn a lot more.

> **译**：Nathan Lambert：数学和代码是最著名的两个领域，此外还有很多关于所谓“评分准则（rubrics）”的研究，这与人们可能听过的一个词有关，即“LLM充当裁判（LLM-as-a-judge）”。对于每个问题，我会在训练数据集中准备一组问题。然后我会引入另一个语言模型并问它：“这个问题的完美答案应该是什么样的？”接着你可以把这个问题反复尝试很多次，并根据这个评分准则来赋予一个分数。所以这不一定像数学和代码领域那样完全可验证，但这个评分准则的想法以及其他可能稍微有点模糊的科学问题，正是许多关注的焦点所在。他们正试图将这一套方法推向这些更具开放性的领域，以便模型能够学到更多东西。

**Sebastian Raschka** [01:41:11](https://www.youtube.com/watch?v=EV7WhVT270Q&t=6071s)：I think that’s called reinforcement learning with AI feedback, right?

> **译**：Sebastian Raschka：我想这被称为带有AI反馈的强化学习（RLAIF），对吧？

**Nathan Lambert** [01:41:14](https://www.youtube.com/watch?v=EV7WhVT270Q&t=6074s)：That’s the older term from it that was coined in Anthropic’s Constitutional AI paper. So a lot of these things come in cycles.

> **译**：Nathan Lambert：那是较旧的术语，最早是在Anthropic的《宪法AI》（Constitutional AI）论文中提出的。所以很多这类概念都是周而复始、不断循环的。

**Sebastian Raschka** [01:41:21](https://www.youtube.com/watch?v=EV7WhVT270Q&t=6081s)：Also, just one step back for the RLVR. I think the interesting, beautiful thing here is that you ask the LLM a math question, you know the correct answer, and you let the LLM figure it out, but how it does it is… I mean, you don’t really constrain it much. There are some constraints you can add, like ‘use the same language’ or ‘don’t switch between Spanish and English.’ But let’s say you’re pretty much hands-off.

> **译**：Sebastian Raschka：另外，退一步来讲关于 RLVR。我认为这里有趣且美妙的地方在于，你向大模型提出一个数学问题，你知道正确答案，然后让大模型自己去摸索，但具体怎么做并没有做太多限制。你可以加一些限制，比如“使用相同的语言”或者“不要在西班牙语和英语之间切换”。但可以说，基本上是放权不管的。

[01:41:44](https://www.youtube.com/watch?v=EV7WhVT270Q&t=6104s) You only give the question and the answer, and then the LLM has the task to arrive at the right answer. But the beautiful thing here is what happens in practice: the LLM will do a step-by-step description, like how a student or a mathematician would derive the solution. It will use those steps and that helps the model to improve its own accuracy. And then, like you said, the inference scaling. Inference scaling loosely means spending more compute while using the LLM during inference, and here the inference scaling is that the model would use more tokens. In the DeepSeek R1 paper, they showed the longer they train the model, the longer the responses are.

> **译**：你只给出问题和答案，然后大模型就要去得出正确答案。但这里美妙的地方在于实践中会发生什么：大模型会进行逐步描述，就像学生或数学家推导解题过程那样。它会利用这些步骤，从而帮助模型提高自身的准确率。然后，就像你说的，推理扩展（inference scaling）。推理扩展大体上是指在使用大模型进行推理时消耗更多算力，这里的推理扩展就是指模型会使用更多 tokens。在 DeepSeek R1 的论文中，他们展示了模型训练得越久，回答就越长。

[01:42:28](https://www.youtube.com/watch?v=EV7WhVT270Q&t=6148s) They grow over time. They use more tokens, so it becomes more expensive for simple tasks, but these explanations help the model with accuracy. There are also a lot of papers showing what the model explains does not necessarily have to be correct, or maybe it’s even unrelated to the answer, but for some reason, it still helps the model—the fact that it is explaining. And I think it’s also—again, I don’t want to anthropomorphize these LLMs—but it’s kind of like how we humans operate, right? If there’s a complex math problem in a math class, you usually have a note paper and you do it step by step. You cross things out.

> **译**：它们会随着时间增长。它们使用了更多的 tokens，因此对于简单任务来说成本变得更高，但这些解释有助于提高模型的准确率。也有很多论文表明，模型解释的内容不一定非要是正确的，甚至可能与答案无关，但出于某种原因，它依然对模型有帮助——也就是解释这一事实本身。而且我认为——再次说明，我不想拟人化这些大模型——但这有点像我们人类的运作方式，对吧？如果数学课上有一道复杂的数学题，你通常会拿一张草稿纸，一步步地做。你会把一些东西划掉。

[01:43:03](https://www.youtube.com/watch?v=EV7WhVT270Q&t=6183s) And the model also self-corrects, and that was, I think, the aha moment in the DeepSeek R1 paper. They called it the ‘aha moment’ because the model itself recognized it made a mistake and then said, “Ah, I did something wrong, let me try again.” I think that’s just so cool that this falls out of just giving it the correct answer and having it figure out how to do it—that it kind of does, in a sense, what a human would do. Although LLMs don’t think like humans, it’s a kind of interesting coincidence. And the nice side effect is it’s great for us humans to see these steps. It builds trust, and we can learn or double-check things.

> **译**：而且模型还会自我纠正，我认为这正是 DeepSeek R1 论文中的“高光时刻”（aha moment）。他们称之为“高光时刻”，是因为模型自身识别出了错误，然后说：“啊，我做错了，让我再试一次。”我觉得这一点太酷了：仅仅通过给出正确答案并让它自己琢磨怎么做，就能自然而然地涌现出这种能力——在某种程度上，它做的就像人类会做的事一样。虽然大模型不像人类那样思考，但这是一种有趣的巧合。一个很好的副作用是，对于我们人类来说，能看到这些步骤非常棒。它建立起了信任，我们可以从中学习或双重检查。

**Nathan Lambert** [01:43:40](https://www.youtube.com/watch?v=EV7WhVT270Q&t=6220s)：There’s a lot in here. I think- There’s been a lot of debate this year on if the language models—I think these aha moments are kind of fake because in pre-training, you essentially have seen the whole internet. So you have definitely seen people explaining their work, even verbally, like a transcript of a math lecture: “You try this, oh, I messed this up.” And what reinforcement learning—this RLVR—is very good at doing, is amplifying— —these behaviors, because they’re very useful in enabling the model to think longer and to check its work. I agree that it is very beautiful that this training kind of… the model learns to amplify this in a way that is just so useful at the final answers being better.

> **译**：Nathan Lambert：这里面有很多内容。我认为——今年有很多关于大模型的辩论——我认为这些“高光时刻”有点虚假的，因为在预训练阶段，你基本上看过了整个互联网。所以你肯定见过人们解释他们的工作，甚至是以口头形式，比如数学课的录像文字稿：“你试试这个，哦，我把这搞砸了。”而强化学习——这个 RLVR——非常擅长做的事情，就是放大————这些行为，因为它们对于促使模型进行更长时间的思考以及检查自己的工作非常有用。我同意这种训练方式非常奇妙……模型学会了以一种对最终答案变得更好极其有用的大力放大这种行为的方式。

**Sebastian Raschka** [01:44:16](https://www.youtube.com/watch?v=EV7WhVT270Q&t=6256s)：I can give you also a hands-on example. I was training the Qwen 3 base model with RLVR on MATH-500. The base model had an accuracy of about 15%. Just 50 steps, like in a few minutes with RLVR, the model went from 15% to 50% accuracy. And you can’t tell me it’s learning anything fundamentally about math in—

> **译**：Sebastian Raschka：我也可以给你一个实操的例子。我曾在 MATH-500 上使用 RLVR 训练 Qwen 3 基座模型。基座模型的准确率大约是 15%。仅仅经过 50 个步骤，就像几分钟内通过 RLVR，模型的准确率就从 15% 跃升到了 50%。你不能跟我说它在这么短时间内学到了——

**Nathan Lambert** [01:44:38](https://www.youtube.com/watch?v=EV7WhVT270Q&t=6278s)：The Qwen example is weird because there’s been two papers this year, one of which I was on, that talks about data contamination in Qwen— —and specifically that they train on a lot of this special mid-training phase that we— —can chime in on for a minute because it’s weird— —because they train on problems that are almost identical to MATH.

> **译**：Nathan Lambert：Qwen 的这个例子很怪，因为今年有两篇论文，其中一篇我是作者之一，讨论了 Qwen 中的数据污染问题————具体来说，他们在我们————可以插话讨论一分钟的这种特殊的中间训练（mid-training）阶段训练了大量数据，因为这很奇怪————因为他们训练的问题与 MATH 几乎完全相同。

**Sebastian Raschka** [01:44:53](https://www.youtube.com/watch?v=EV7WhVT270Q&t=6293s)：Exactly. And so you can see that basically the RL is not teaching the model any new knowledge about math. You can’t do that in 50 steps. So the knowledge is already there in the pre-training; you’re just unlocking it.

> **译**：Sebastian Raschka：没错。所以你可以看出，基本上强化学习并没有教给模型任何关于数学的新知识。你在 50 个步骤里是做不到这一点的。所以这些知识在预训练阶段就已经存在了；你只是把它解锁了。

**Nathan Lambert** [01:45:03](https://www.youtube.com/watch?v=EV7WhVT270Q&t=6303s)：I still disagree with the premise because there’s a lot of weird complexities that you can’t prove. One of the things that points to weirdness is that if you take the Qwen 3 so-called base model—you could Google “math dataset Hugging Face” and take a problem—if you put it into Qwen 3 base… all these math problems have words, so it would be like, “Alice has five apples and gives three to whoever,” and there are these word problems. With these Qwen-based models, why people are suspicious of them is if you change the numbers but keep the words— —Qwen will produce, without tools, a very high accuracy decimal representation—

> **译**：Nathan Lambert：我仍然不同意这个前提，因为这里面有很多无法证明的诡异复杂性。指向这种诡异性的其中一点是，如果你拿 Qwen 3 的所谓基座模型——你可以在谷歌上搜索“math dataset Hugging Face”并拿出一个问题——如果你把它输入到 Qwen 3 基座中……所有这些数学题都有文字，所以它会是这样的：“爱莲娜有五个苹果，给了某人三个”，其中包含这些文字应用题。使用这些 Qwen 基座模型时，人们对它们产生怀疑的原因是，如果你改变了数字但保留了文字————Qwen 就会在不使用工具的情况下，生成非常高精度的十进制表示——

[01:45:43](https://www.youtube.com/watch?v=EV7WhVT270Q&t=6343s) —of the answer, which means at some point it was shown problems that were almost identical to the test set, and it was using tools to get a very high precision answer. But a language model without tools will never actually have this. So it’s been this big debate in the research community: how much of these reinforcement learning papers that are training on Qwen and measuring specifically on this math benchmark—where there’s been multiple papers talking about contamination—how much can you believe them? I think this is what caused the reputation of RLVR being about formatting, because you can get these gains so quickly and therefore it must already be in the model. But there’s a lot of complexity here. It’s not really like controlled experimentation— —so we don’t really know.

> **译**：也就是答案，这意味着它在某个时候见过几乎与测试集完全相同的问题，并且它曾经使用工具来获得极高精度的答案。但没有工具的语言模型实际上永远不会具备这一点。所以这是研究界一直以来的巨大争论：那些在 Qwen 上训练并在专门针对这个数学基准（其中有多篇论文讨论了污染问题）进行测量的强化学习论文，有多少是可信的？我认为这就是导致 RLVR 被认为只跟格式有关的名誉受损的原因，因为你可以这么快地获得这些收益，因此它肯定已经在模型里了。但这里面有很多复杂性。这并不是真正像受控实验那样————所以我们其实并不清楚。

**Sebastian Raschka** [01:46:26](https://www.youtube.com/watch?v=EV7WhVT270Q&t=6386s)：But if it weren’t true, I would say distillation wouldn’t work, right? Distillation can work to some extent, but the biggest problem—and I’m researching this contamination—is we don’t know what’s in the data. Unless you have a new dataset, it is really impossible. Even something simpler like MMLU, which is a multiple-choice benchmark—if you just change the format slightly, like using a dot instead of a parenthesis, the model accuracy will vastly differ.

> **译**：Sebastian Raschka：但如果这不是真的，我要说蒸馏（distillation）就行不通了，对吧？蒸馏在某种程度上是可行的，但最大的问题——我正在研究这种污染问题——是我们不知道数据里面有什么。除非你有一个新数据集，否则这真的不可能。甚至像 MMLU 这样更简单的多选题基准——如果你稍微改变一下格式，比如用句点代替括号，模型的准确率就会有巨大差异。

**Nathan Lambert** [01:47:04](https://www.youtube.com/watch?v=EV7WhVT270Q&t=6424s)：I think that that could be like a model issue rather than a general issue.

> **译**：Nathan Lambert：我认为这可能是一个模型本身的问题，而不是一个普遍问题。

**Sebastian Raschka** [01:47:09](https://www.youtube.com/watch?v=EV7WhVT270Q&t=6429s)：It’s not even malicious by the developers of the LLM, like, “Hey, we want to cheat at that benchmark.” It’s just it has seen something at some point. I think the only fair way to evaluate an LLM is to have a new benchmark that is after the cutoff date when the model was deployed.

> **译**：Sebastian Raschka：这甚至不是大模型开发者的恶意行为，比如“嘿，我们想在这个基准上作弊”。它只是在某个时候见过某些东西。我认为评估大模型的唯一公平方法，是拥有一个在该模型部署的截止日期之后诞生的全新基准。

**Lex Fridman** [01:47:22](https://www.youtube.com/watch?v=EV7WhVT270Q&t=6442s)：Can we lay out what would be the recipe of all the things that go into post-training? And you mentioned RLVR was a really exciting, effective thing. Maybe we should elaborate. RLHF still has a really important component to play. What kind of other ideas are there on post-training?

> **译**：Lex Fridman：我们能否梳理一下，构成后训练（post-training）的所有环节都有哪些配方？你提到 RLVR 是一个非常令人兴奋、非常有效的东西。也许我们可以详细谈谈。RLHF 仍然扮演着非常重要的角色。关于后训练还有哪些其他的想法？

**Nathan Lambert** [01:47:40](https://www.youtube.com/watch?v=EV7WhVT270Q&t=6460s)：I think you can take this in order. You could view it as what made o1, which is this first reasoning model, possible. You’re going to have similar interventions where you start with mid-training. The thing that is rumored to enable o1 and similar models is really careful data curation where you’re providing a broad set of what is called reasoning traces. This is just the model generating words in a forward process that reflects breaking down a problem into intermediate steps and trying to solve them. So at mid-training, you need to have data similar to this so that when you move into post-training, primarily with these verifiable rewards, it can learn.

> **译**：Nathan Lambert：我认为你可以按顺序来看待这个问题。你可以把它看作是促成 o1（即第一个推理模型）诞生的关键。你会看到类似的干预措施，从中间训练（mid-training）开始。据传促成 o1 及类似模型的核心在于精心的数据策划，你需要在其中提供广泛的所谓“推理轨迹”（reasoning traces）。这只是模型在一个前向过程中生成的词语，它反映了将问题分解为中间步骤并尝试去解决的过程。因此，在中间训练阶段，你需要有类似的数据，这样当你进入后训练阶段（主要依靠这些可验证奖励）时，它才能学会。

[01:48:27](https://www.youtube.com/watch?v=EV7WhVT270Q&t=6507s) And then what is happening today is you’re figuring out which problems to give the model, how long you can train it for, and how much inference you can enable the model to use when solving these verifiable problems. As models get better, certain problems are no longer useful; the model will solve them 100% of the time, and therefore there’s very little signal. If we look at the GRPO equation, this one is famous for this because essentially the reward given to the agent is based on how good a given action—a completion—is relative to the other answers to that same problem. So if all the problems get the same answer, there’s no signal in these types of algorithms.

> **译**：然后今天发生的事情是，你在弄清楚该给模型出什么样的问题、可以训练多长时间，以及在解决这些可验证问题时能让模型使用多少推理。随着模型变得越来越好，某些问题就不再有用了；模型有 100% 的概率能解决它们，因此几乎没有什么信号。如果我们看 GRPO 方程，这个方程因此而闻名，因为本质上给予智能体的奖励是基于给定的动作（即生成结果）相对于该同一问题的其他答案有多好。因此，如果所有问题都得到相同的答案，这类算法中就不会产生任何信号。

[01:49:09](https://www.youtube.com/watch?v=EV7WhVT270Q&t=6549s) So what they’re doing is finding harder problems, which is why you hear about things like scientific domains, which are so hard to get anything right in. If you have a lab or something, it just generates so many tokens, or much harder software problems. The frontier models are all pushing into these harder domains where they can train on more problems and the model will learn more skills at once. The RLHF link to this is that RLHF has been, and still is, the finishing touch on the models, where it makes them more useful by improving the organization, style, or tone.

> **译**：所以他们正在做的是寻找更难的问题，这也是为什么你会听说像科学领域这样很难把任何事情做对的事情。如果你有一个实验室之类的机构，它会产生这么多的 token，或者是更难的软件问题。前沿模型都在向这些更难的领域推进，在那里它们可以对更多的问题进行训练，模型将同时学习更多的技能。这与 RLHF 的联系在于，RLHF 一直以来并且现在仍然是模型的点睛之笔，它通过改善组织结构、风格或语气，使模型更加实用。

[01:49:42](https://www.youtube.com/watch?v=EV7WhVT270Q&t=6582s) There are different things that resonate with different audiences. Some people like a really quirky model, and RLHF could be good at enabling that personality, and some people hate the markdown bulleted list thing that the models do, but it’s actually really good for quickly parsing information. This human feedback stage is really great for putting this into the model at the end of the day. It’s what made ChatGPT so magical for people. And that use has actually remained fairly stable. This formatting can also help the models get better at math problems, for example.

> **译**：不同的事物能引起不同受众的共鸣。有些人喜欢非常古怪怪异的模型，RLHF 可以很好地展现这种个性，而有些人讨厌模型使用的 markdown 无序列表，但它实际上对于快速解析信息非常有用。归根结底，这个人类反馈阶段非常适合将这一点注入模型中。正是这一点让 ChatGPT 对人们来说如此具有魔性。而且这种使用方式实际上一直保持相当稳定。例如，这种格式化还可以帮助模型更好地处理数学问题。

[01:50:17](https://www.youtube.com/watch?v=EV7WhVT270Q&t=6617s) The border between style and formatting and the method that you use to answer a problem are actually very closely linked when you’re training these models. RLHF can still make a model better at math, but these verifiable domains are a much more direct process for doing this because it makes more sense with the problem formulation. To summarize: mid-training gives the model the skills it needs to learn; RL with verifiable rewards lets the model try many times, putting a lot of compute into trial-and-error learning across hard problems; and then RLHF finishes the model, making it easy to use and rounding it out.

> **译**：当你训练这些模型时，风格和格式化之间的界限与你用来回答问题的方法其实是非常紧密相连的。RLHF 仍然可以使模型的数学能力变得更好，但这些可验证的领域是一个更加直接的实现过程，因为这与问题公式的契合度更高。总结一下：中期训练为模型提供了它需要学习的技能；带有可验证奖励的强化学习让模型进行多次尝试，在各种难题中将大量的算力投入到试错学习中；然后 RLHF 对模型进行收尾，使其易于使用并使其更加圆满。

**Lex Fridman** [01:51:02](https://www.youtube.com/watch?v=EV7WhVT270Q&t=6662s)：Can you comment on the amount of compute required for RL VR?

> **译**：Lex Fridman：你能评论一下 RLVR 所需的算力数量吗？

**Nathan Lambert** [01:51:06](https://www.youtube.com/watch?v=EV7WhVT270Q&t=6666s)：It’s only gone up and up. I think Grok 4 was famous for saying they use a similar amount of compute for pre-training and post-training. Back to the scaling discussion, they involve very different hardware for scaling. Pre-training is very compute-bound, which is like the FLOPS discussion: how many matrix multiplications can you get through in one time. Because in RL you’re generating these answers and trying the model in real-world environments, it ends up being much more memory-bound. You’re generating long sequences, and the attention mechanisms have a behavior where you get a quadratic increase in memory as you get to longer sequences. So the compute becomes very different.

> **译**：Nathan Lambert：它一直在不断上升。我认为 Grok 4 很有名的一点是，据称它们在预训练和后训练中使用了相似数量的算力。回到关于 scaling 的讨论，它们涉及完全不同的硬件来进行扩展。预训练非常受算力限制，这就好比关于 FLOPS 的讨论：你在一个时间内能完成多少次矩阵乘法。因为在强化学习中，你正在生成这些答案并在真实世界的环境中尝试模型，所以它最终会受到更多内存的限制。你正在生成很长的序列，并且注意力机制有一种行为，即当序列变得更长时，内存会呈二次方增长。因此算力需求变得非常不同。

[01:51:44](https://www.youtube.com/watch?v=EV7WhVT270Q&t=6704s) In pre-training, we would talk about a model—if we go back to the Biden administration executive order—it’s like 10 to the 25th FLOPS to train a model. If you’re using FLOPS in post-training, it’s a lot weirder because the reality is just how many hours you are allocating how many GPUs for. In terms of time, the RL compute is getting much closer because you just can’t put it all into one system. Pre-training is so computationally dense where all the GPUs are talking to each other and it’s extremely efficient, whereas RL has all these moving parts and it can take a long time to generate a sequence of a hundred thousand tokens.

> **译**：在预训练中，我们会谈论一个模型——如果我们回到拜登政府的行政命令——训练一个模型大约需要 \(10^{25}\) 次 FLOPS。如果你在后训练中使用 FLOPS，情况就会变得奇怪得多，因为现实情况只是你为多少个 GPU 分配了多少个小时。就时间而言，强化学习的算力正在变得越来越接近，因为你根本无法把所有算力都塞进一个系统里。预训练的计算密度极高，所有的 GPU 彼此通信，效率极高，而强化学习则有所有这些活动部件，生成一个包含十万个 token 的序列可能需要很长时间。

[01:52:17](https://www.youtube.com/watch?v=EV7WhVT270Q&t=6737s) If you think about Gemini 3 Pro taking an hour, what if your training run has to sample for an hour? You have to make sure that’s handled efficiently. So in GPU hours or wall-clock hours, the RL runs are probably approaching the same number of days as pre-training, but they probably aren’t using as many GPUs at the same time. There are rules of thumb in labs where you don’t want your pre-training runs to last more than a month because they fail catastrophically. If you are planning a huge cluster to be held for two months and then it fails on day 50, the opportunity costs are just so big.

> **译**：如果你考虑到 Gemini 3 Pro 花费了一个小时，那如果你的训练运行必须要采样一个小时呢？你必须确保这得到有效处理。因此，在 GPU 小时数或墙钟时间方面，强化学习的运行时间可能正在接近与预训练相同的天数，但它们可能不会同时使用那么多的 GPU。实验室里有一些经验法则，即你不希望你的预训练运行持续超过一个月，因为它们会灾难性地失败。如果你计划让一个巨大的集群保持运行两个月，结果却在第 50 天失败了，那么机会成本实在是太大了。

[01:52:54](https://www.youtube.com/watch?v=EV7WhVT270Q&t=6774s) People don’t want to put all their eggs in one basket. GPT-4 was like the ultimate YOLO run, and nobody ever wanted to do it before where it took three months to train and everybody was shocked that it worked. I think people are a little bit more cautious and incremental now.

> **译**：人们不想把所有鸡蛋放在同一个篮子里。GPT-4 就像是终极的 YOLO（放手一搏）运行，以前从来没有人想过要这样做，它花了好几个月才训练完成，每个人都对它能成功感到震惊。我认为现在人们变得更加谨慎和循序渐进了一点。

**Sebastian Raschka** [01:53:07](https://www.youtube.com/watch?v=EV7WhVT270Q&t=6787s)：So RLVR is more unlimited in how much you can train or still get benefit, whereas RLHF, because it’s preference tuning, reaches a certain point where it doesn’t really make sense to spend more budget on it. To take a step back with preference tuning: there are multiple people that can give multiple explanations for the same thing and they can both be correct, but at some point, you learn a certain style and it doesn’t make sense to iterate on it. My favorite example is if relatives ask me what laptop they should buy. I give them an explanation or ask about their use case, and they might prioritize battery life and storage.

> **译**：Sebastian Raschka：所以 RLVR 在你可以训练多少或者仍然能获得收益方面更具无限性，而 RLHF 因为是偏好微调，它会达到一个特定的点，在这个点上再花更多的预算其实就没有什么意义了。退一步讲，关于偏好微调：针对同一件事，多个人可以给出多种解释，而且它们可能都是对的，但在某个时候，你学会了一种特定的风格，继续在这上面迭代就没有意义了。我最喜欢的例子是，如果亲戚问我该买什么笔记本电脑。我会给他们一个解释或询问他们的使用需求，他们可能会优先考虑电池续航和存储空间。

[01:53:46](https://www.youtube.com/watch?v=EV7WhVT270Q&t=6826s) Other people, like us, would prioritize RAM and compute. Both answers are correct, but different people require different answers. With preference tuning, you are trying to average somehow; you are asking the data labelers to give you the preferred answer and then you train on that. But at some point, you learn that average preferred answer, and there’s no reason to keep training longer on it because it’s just a style. With RLVR, you let the model solve more and more complex, difficult problems. So I think it makes more sense to allocate more budget long-term to RLVR.

> **译**：其他人，比如我们，会优先考虑内存和算力。两个答案都是对的，但不同的人需要不同的答案。通过偏好微调，你是在试图进行某种平均；你要求数据标注员给你首选的答案，然后你针对此进行训练。但在某个时候，你学会了那个平均的首选答案，并且没有理由继续在它上面训练更长时间，因为它只是一种风格。通过 RLVR，你是让模型去解决越来越复杂、困难的问题。所以我认为从长期来看，将更多预算分配给 RLVR 更有意义。

[01:54:27](https://www.youtube.com/watch?v=EV7WhVT270Q&t=6867s) Right now, we are in an RLVR 1.0 phase where it’s still that simple thing where we have a question and answer, but we don’t do anything with the stuff in between. There were multiple research papers, by Google for example, on process reward models that also give scores for the explanation—how correct is the explanation? I think that will be the next thing, let’s say RLVR 2.0 for this year, focusing on the steps between question and answer and how to leverage that information to improve the explanation and accuracy. That’s one angle. And there was a DeepSeek-V3.2 paper where they also had interesting inference scaling.

> **译**：目前，我们正处于 RLVR 1.0 阶段，它依然是那种很简单的事情，即我们有一个问题和一个答案，但我们不对中间的内容做任何处理。有多篇研究论文（例如来自谷歌的论文）探讨了过程奖励模型，它们也为解释提供评分——解释有多正确？我认为这将是下一件大事，比如说今年可以说是 RLVR 2.0，重点关注问题和答案之间的步骤，以及如何利用这些信息来提高解释性和准确性。这是一个角度。还有一篇 DeepSeek-V3.2 论文，其中他们也有有趣的推理 scaling。

[01:55:11](https://www.youtube.com/watch?v=EV7WhVT270Q&t=6911s) Well, first they had developed models that grade themselves as a separate model. I think that will be one aspect. And the other, like Nathan mentioned, will be RLVR branching into other domains.

> **译**：嗯，首先他们开发了能将自己作为独立模型进行评分的模型。我认为这将是一个方面。另一个方面，正如 Nathan 所提到的，将是 RLVR 向其他领域的扩展。

**Nathan Lambert** [01:55:23](https://www.youtube.com/watch?v=EV7WhVT270Q&t=6923s)：The place where people are excited is value functions— —which is pretty similar. Process reward models assign how good something is to each intermediate step in a reasoning process, whereas value functions apply value to every token the language model generates. Both of these have been largely unproven in the language modeling and reasoning model era. People are more optimistic about value functions for whatever reason now. I think process reward models were tried a lot more in the pre-o1 era, and a lot of people had headaches with them. Value models have a very deep history in reinforcement learning.

> **译**：Nathan Lambert：人们感到兴奋的地方在于价值函数——这其实挺相似的。过程奖励模型为推理过程中的每一个中间步骤赋予了好坏的评分，而价值函数则是对语言模型生成的每一个 token 应用价值。在语言建模和推理模型时代，这两者在很大程度上都未经证实。不管出于什么原因，现在人们对价值函数更加乐观。我认为过程奖励模型在 o1 时代之前被尝试得更多，很多人对它们感到头疼。价值模型在强化学习中有着非常深厚的历史。

[01:56:06](https://www.youtube.com/watch?v=EV7WhVT270Q&t=6966s) They’re one of the first things that were core to deep reinforcement learning existing—training value models. So right now the literature shows people are excited about trying value models, but there’s very little proof in it. And there are negative examples in trying to scale up process reward models.

> **译**：它们是深度强化学习存在的核心事物之一——训练价值模型。所以目前文献表明人们对尝试价值模型感到兴奋，但其中几乎没什么证据。而且在试图扩展过程奖励模型的过程中存在一些反面例子。

[01:56:22](https://www.youtube.com/watch?v=EV7WhVT270Q&t=6982s) These things don’t always hold in the future. To summarize the scaling: you don’t want to do too much RLHF because of how the signal scales. People have worked on RLHF for years, especially after ChatGPT, but the first release of a reasoning model trained with RLVR, OpenAI’s o1, had a scaling plot where if you increase the training compute logarithmically, you get a linear increase in evaluations. This has been reproduced multiple times; I think DeepSeek had a plot like this. But there’s no scaling law for RLHF where if you log-increase the compute, you get linear performance.

> **译**：这些规律在未来并不一定总是成立。总结一下 scaling：由于信号扩展的方式，你不希望做太多的 RLHF。人们研究 RLHF 已经多年，尤其是在 ChatGPT 之后，但使用 RLVR 训练的推理模型的首次发布——OpenAI 的 o1，其 scaling 曲线显示：如果将训练算力呈对数级增加，评估性能会呈线性增长。这一结果已被多次复现；我想 DeepSeek 也有过类似的图表。但 RLHF 并没有这样的 scaling 定律：即按对数增加算力，就能获得线性的性能提升。

[01:57:02](https://www.youtube.com/watch?v=EV7WhVT270Q&t=7022s) In fact, the seminal scaling paper for RLHF is about scaling loss for reward model over-optimization. That’s a big line to draw with RLVR and the methods we have now; they will follow this scaling paradigm where you can let the best runs go for an extra 10x and you get performance, but you can’t do this with RLHF. That is going to be field-defining. To do the best RLHF you might not need the extra 10 or 100x compute, but to do the best RLVR you do. There’s a seminal paper from a Meta internship called “The Art of Scaling Reinforcement Learning with Language Models.”

> **译**：事实上，RLHF 的开创性 scaling 论文探讨的是奖励模型过度优化（reward model over-optimization）中的 loss scaling。这与 RLVR 以及我们现在的许多方法有很大区别；它们将遵循这样一种 scaling 范式：你可以让最优运行多花 10 倍的算力从而获得性能提升，但 RLHF 做不到这一点。这将是具有领域决定意义的。要做到最好的 RLHF，你可能不需要额外 10 倍或 100 倍的算力，但要做到最好的 RLVR，则必须要。Meta 实习生曾发表过一篇开创性的论文，名为《大语言模型强化学习的 scaling 艺术》（The Art of Scaling Reinforcement Learning with Language Models）。

[01:57:47](https://www.youtube.com/watch?v=EV7WhVT270Q&t=7067s) Their framework is called ScaleRL. Their incremental experiment was like 10,000 V100 hours, which is thousands or tens of thousands of dollars per experiment, and they do a lot of them. This cost is not accessible to the average academic, which creates a hard equilibrium when trying to figure out how to learn from each community.

> **译**：他们的框架被称为 ScaleRL。他们的增量实验大约耗费了 10,000 个 V100 小时，每次实验的成本达数千甚至数万美元，而且他们做了很多次。这种成本对于普通学者来说是无法承受的，这在试图弄清楚如何从各个社区进行学习时，造成了一种艰难的均衡状态。

## Advice for beginners on how to get into AI development & research

**Lex Fridman** [01:58:11](https://www.youtube.com/watch?v=EV7WhVT270Q&t=7091s)：I was wondering if we could take a bit of a tangent and talk about education and learning. If you’re somebody listening to this who’s a smart person interested in programming and interested in AI, I presume building something from scratch is a good beginning. Can you just take me through what you would recommend people do?

> **译**：Lex Fridman：我想知道我们是否可以稍微扯远一点，谈谈教育和学习。如果你正在收听节目，是一个对编程感兴趣、对 AI 感兴趣的聪明人，我想从头构建一些东西应该是一个很好的起点。你能否带我了解一下你建议人们怎么做？

**Sebastian Raschka** [01:58:32](https://www.youtube.com/watch?v=EV7WhVT270Q&t=7112s)：I would personally start, like you said, by implementing a simple model from scratch that you can run on your computer. The goal of building a model from scratch is not to have something you use every day for your personal projects. It’s not going to be your personal assistant replacing an existing open-weight model or ChatGPT. It’s to see exactly what goes into the LLM, what exactly comes out of the LLM, and how pre-training works on your own computer. And then you learn about pre-training, supervised fine-tuning, and the attention mechanism.

> **译**：Sebastian Raschka：正如你所说，我个人会从头实现一个可以在你自己的电脑上运行的简单模型开始。从头构建模型的目标，并不是要弄出一个你每天都可以用于个人项目的模型。它不会成为能够取代现有开源权重模型或 ChatGPT 的个人助手。它的目的是让你亲眼见证大模型内部究竟包含了什么、究竟输出了什么，以及预训练是如何在你自己的电脑上运作的。然后，你就能了解预训练、监督微调（SFT）以及注意力机制。

[01:59:03](https://www.youtube.com/watch?v=EV7WhVT270Q&t=7143s) You get a solid understanding of how things work, but at some point you will reach a limit because smaller models can only do so much. The problem with learning about LLMs at scale is that it’s exponentially more complex to make a larger model because it’s not just that the model becomes larger. You have to think about sharding your parameters across multiple GPUs. Even for the KV cache, there are multiple ways you can implement it. One is just to understand how it works, like a cache you grow step-by-step by concatenating lists, but then that wouldn’t be optimal on GPUs. You would pre-allocate a tensor and then fill it in. But that adds another 20 or 30 lines of code.

> **译**：你会对事物的工作原理有扎实的理解，但在某个阶段你会遇到瓶颈，因为较小的模型能力终究有限.在规模化场景下学习大模型的难题在于，构建更大的模型要复杂呈指数级，不仅仅是因为模型变大了。你必须考虑将参数切分（sharding）到多个 GPU 上。即使对于 KV cache，也有多种实现方式。一种是仅仅理解它的工作原理，就像通过拼接列表不断增长的缓存一样，但这在 GPU 上并不是最优的。你需要预先分配一个张量（tensor），然后对其进行填充。但这会增加另外 20 到 30 行代码。

[01:59:45](https://www.youtube.com/watch?v=EV7WhVT270Q&t=7185s) And for each thing, you add so much code. I think the trick with the book is basically to understand how the LLM works. It’s not going to be your production-level LLM, but once you have that, you can understand the production-level LLM.

> **译**：对于每一项功能，你都要添加这么多的代码。我认为这本书的诀窍基本上在于理解大模型是如何工作的。它不会成为你生产级别的 LLM，但一旦你掌握了它，你就能理解生产级别的 LLM。

**Lex Fridman** [01:59:56](https://www.youtube.com/watch?v=EV7WhVT270Q&t=7196s)：So you’re trying to always build an LLM that’s going to fit on one GPU?

> **译**：Lex Fridman：所以你的目标始终是构建一个能够适配单个 GPU 的大模型？

**Sebastian Raschka** [02:00:00](https://www.youtube.com/watch?v=EV7WhVT270Q&t=7200s)：Yes. Most of the examples I have fit on one GPU. I have some bonus materials on some MoE models; one or two of them may require multiple GPUs, but the goal is to have it on one GPU. And the beautiful thing is also you can self-verify. It’s almost like RLVR. When you code these from scratch, you can take an existing model from the Hugging Face Transformers library. The Hugging Face Transformers library is great, but if you want to learn about LLMs, I think that’s not the best place to start because the code is so complex. It has to fit so many use cases and some people use it in production. It has to be really sophisticated, so it’s intertwined and hard; it’s not linear to read.

> **译**：Sebastian Raschka：是的。我的大多数示例都可以装进一个 GPU。我有一些关于 MoE 模型的补充材料；其中一两个可能会需要多个 GPU，但总的目标还是放在一个 GPU 上。而且美妙之处在于你还可以自我验证。这几乎就像是 RLVR。当你从头编写这些代码时，你可以采用 Hugging Face Transformers 库中的现有模型。Hugging Face Transformers 库非常棒，但如果你想学习大模型，我认为这不是最好的起点，因为它的代码太复杂了。它必须适应如此众多的用例，而且有些人是在生产环境中使用它。它必须非常复杂，因此盘根错节、难以理解；阅读起来并不具备线性感。

**Nathan Lambert** [02:00:39](https://www.youtube.com/watch?v=EV7WhVT270Q&t=7239s)：It started as a fine-tuning library, and then it grew to be the standard representation of every model architecture and the way it is loaded. Hugging Face is the default place to get a model, and Transformers is the software that enables it— —so people can easily load a model— —and do something basic with it.

> **译**：Nathan Lambert：它最初是一个微调库，后来逐渐演变成了每种模型架构及其加载方式的标准表示。Hugging Face 是获取模型的默认去处，而 Transformers 是支持这一点的软件——因此人们可以轻松加载模型——并用它做一些基础的事情。

**Sebastian Raschka** [02:00:56](https://www.youtube.com/watch?v=EV7WhVT270Q&t=7256s)：And all frontier labs that have open-weight models have a Hugging Face Transformers version of it, from DeepSeek to gpt-oss. That’s the canonical way that you can load them. But again, even the Transformers library is not used in production for inference. People use SGLang or vLLM, and it adds another layer of complexity.

> **译**：Sebastian Raschka：所有拥有开源权重模型的顶尖实验室，从 DeepSeek 到 gpt-oss，都会提供对应的 Hugging Face Transformers 版本。那是加载它们的标准方式。但话说回来，即使是 Transformers 库也不会在生产环境中用于推理。人们使用的是 SGLang 或 vLLM，这又增加了一层复杂性。

**Lex Fridman** [02:01:15](https://www.youtube.com/watch?v=EV7WhVT270Q&t=7275s)：We should say that the Transformers library has something like 400 models.

> **译**：Lex Fridman：我们应该说，Transformers 库大约有 400 个模型。

**Sebastian Raschka** [02:01:19](https://www.youtube.com/watch?v=EV7WhVT270Q&t=7279s)：So it’s the one library that tries to implement a lot of LLMs, and so you have a huge codebase. It’s massive. It’s—I don’t know, maybe millions— —hundreds of thousands of lines of code. Understanding the part that you want to understand is like finding the needle in the haystack. But what’s beautiful about it is you have a working implementation, so you can work backwards from it. What I would recommend doing is if I want to understand, for example, how OLMo 3 is implemented, I would look at the weights in the model hub and the config file. You can see, “Oh, they used so many layers. They use group query attention.” Then you see all the components in a human-readable 100-line config file. And then you start with your GPT-2 model and add these things.

> **译**：Sebastian Raschka：所以它是试图实现大量 LLM 的单一库，因此你拥有一个庞大的代码库。它是巨大的。它有——我不知道，也许是几百万——几十万行代码。理解你想要的那部分就像大海捞针。但它的美妙之处在于你拥有一个可以运行的实现，所以你可以从它逆向推导。我建议的做法是，如果我想理解例如 OLMo 3 是如何实现的，我会查看模型 hub 中的权重和配置文件。你可以看到，“哦，他们用了这么多层。他们使用了分组查询注意力（GQA）。”然后你可以在一个人类可读的 100 行配置文件中看到所有组件。接着你从你的 GPT-2 模型开始，把这些东西添加进去。

[02:02:06](https://www.youtube.com/watch?v=EV7WhVT270Q&t=7326s) The cool thing here is you can then load the pre-trained weights and see if they work in your model. You want to match the same output that you get with a Transformers model, and then you can use that basically as a verifiable reward to make your architecture correct. Sometimes it takes me a day. With OLMo 3, the challenge was RoPE for the position embeddings; they had a YaRN extension and there was some custom scaling there. I couldn’t quite match it at first, but in this struggle you kind of understand things. At the end, you know you have it correct because you can unit test it against the reference implementation. I think that’s one of the best ways to learn. Basically, you reverse-engineer something.

> **译**：这里最酷的地方在于，你可以加载预训练权重，看看它们是否能在你的模型中工作。你希望匹配出与 Transformers 模型相同的输出，然后你基本上可以将其用作可验证的奖励（verifiable reward）来确保你的架构正确。有时这会花掉我一整天。在 OLMo 3 的例子中，挑战在于位置嵌入的 RoPE；他们采用了 YaRN 扩展，并且有一些自定义的缩放。一开始我没能完全匹配上，但在这种挣扎中你会逐渐理解其中的原理。最后，你知道它是正确的，因为你可以针对参考实现编写单元测试。我认为这是最好的学习方法之一。基本上，就是逆向工程某样东西。

**Nathan Lambert** [02:02:51](https://www.youtube.com/watch?v=EV7WhVT270Q&t=7371s)：I think that is something everyone interested in getting into AI today should do, and that’s why I liked your book. I came to language models from the RL and robotics field, so I never had taken the time to just learn all the fundamentals. The Transformer architecture is as fundamental today as deep learning was in the past, and people need to learn it. I think where a lot of people get overwhelmed is how to apply this to have an impact or find a career path.

> **译**：Nathan Lambert：我认为这是今天所有对进入 AI 领域感兴趣的人都应该做的事情，这也是我喜欢你这本书的原因。我是从 RL 和机器人学领域转到语言模型的，所以我从来没有花时间去学习所有的基础知识。Transformer 架构在今天就像过去的深度学习一样基础，人们必须掌握它。我认为许多人感到不知所措的地方，在于如何应用这些知识来产生影响或找到职业道路。

[02:03:23](https://www.youtube.com/watch?v=EV7WhVT270Q&t=7403s) AI language models make this fundamental stuff so accessible, and people with motivation will learn it. Then it’s like, “How do I get the cycles on goal to contribute to research?” I’m actually fairly optimistic because the field moves so fast that a lot of times the best people don’t fully solve a problem because there’s a bigger, lower-hanging fruit to solve, so they move on. In my RLHF book, I try to take post-training techniques and describe how they influence the model. It’s remarkable how many things people just stop studying.

> **译**：AI 语言模型使得这些基础知识变得如此易于接触，有动力的人会去学习它们。然后的问题就是：“我如何才能获得足够的实践周期来为研究做出贡献？”其实我相当乐观，因为这个领域发展太快了，很多时候最优秀的人并没有彻底解决某个问题，因为有更大、更容易摘到的果子等着去解决，于是他们就前进了。在我的 RLHF 书中，我试图探讨后训练技术并描述它们是如何影响模型的。令人瞩目的是，人们停止研究的东西竟然有这么多。

[02:04:06](https://www.youtube.com/watch?v=EV7WhVT270Q&t=7446s) I think people trying to go narrow after doing the fundamentals is good. Reading relevant papers and being engaged in the ecosystem—you actually… The proximity that random people have online to leading researchers is incredible. The anonymous accounts on X in ML are very popular, and no one knows who all these people are. It could just be random people who study this stuff deeply. Especially with AI tools to help you keep digging into things you don’t understand, it’s very useful. There are research areas that might only have three papers you need to read, and then one of the authors will probably email you back.

> **译**：我觉得大家在掌握了基础知识之后，尝试去聚焦某个细分领域是很好的。阅读相关的论文并参与到生态系统中——其实……在线上，普通人与顶尖研究人员的距离近得令人难以置信。机器学习领域的 X（原推特）匿名账号非常受欢迎，而且没人知道这些都是些什么人。他们可能只是深入研究这些东西的普通人。特别是有了 AI 工具来帮你不断深入挖掘你不理解的东西，这非常有用。有些研究领域可能只需要你读三篇论文，然后其中一位作者大概就会给你回邮件。

[02:04:45](https://www.youtube.com/watch?v=EV7WhVT270Q&t=7485s) But you have to put in a lot of effort into these emails to show you understand the field. It would take a newcomer weeks of work to truly grasp a very narrow area, but going narrow after the fundamentals is very useful. I became very interested in character training—how you make a model funny, sarcastic, or serious, and what you do to the data to achieve this. A student at Oxford reached out to me and said, “Hey, I’m interested in this,” and I advised him. Now that paper exists. There were maybe only two or three people in the world very interested in that specific topic.

> **译**：但你必须在这些邮件中投入大量精力，以表明你对该领域有所理解。对于一个新手来说，真正掌握一个非常狭窄的领域需要几周的工作量，但在打好基础后去深入钻研是非常有用的。我对角色训练（character training）变得非常感兴趣——如何让模型变得有趣、讽刺或严肃，以及为了实现这一点你需要对数据做什么。牛津大学的一名学生联系我说：“嘿，我对这个很感兴趣，”于是我指导了他。现在那篇论文诞生了。在全世界范围内，对这个特定主题非常感兴趣的人可能只有两三个。

[02:05:25](https://www.youtube.com/watch?v=EV7WhVT270Q&t=7525s) He’s a PhD student, which gives you an advantage, but for me, that was a topic where I was waiting for someone to say, “Hey, I have time to spend cycles on this.” I’m sure there are a lot more narrow things where you’re just like, “It doesn’t make sense that there was no answer to this.” There’s so much information coming in that people feel they can’t grab onto anything, but if you actually stick to one area, I think there are a lot of interesting things to learn.

> **译**：他是一名博士生，这让你有优势，但对我来说，这是一个我一直在等待有人来说“嘿，我有时间在这上面投入精力”的主题。我确信还有很多更细分的领域，你会觉得：“对这个问题竟然没有答案，这太没道理了。”涌入的信息太多了，以至于人们觉得自已抓不住任何重点，但如果你真的坚持某一个领域，我认为有很多有趣的东西可以学。

**Sebastian Raschka** [02:05:48](https://www.youtube.com/watch?v=EV7WhVT270Q&t=7548s)：Yeah, I think you can’t try to do it all because it would be very overwhelming and you would burn out. For example, I haven’t kept up with computer vision in a long time; I’ve just focused on LLMs. But coming back to your book, I think it’s a really great resource and a good bang for the buck if you want to learn about RLHF. I wouldn’t just go out there and read raw RLHF papers because you would be spending two years—

> **译**：Sebastian Raschka：是的，我觉得你不能试图面面俱到，因为那会让人感到不堪重负，而且你会精疲力竭。例如，我很久没有关注计算机视觉了；我只专注于大语言模型。但回到你的书，我认为这是一份非常棒的资源，如果你想了解 RLHF（基于人类反馈的强化学习），它的性价比非常高。我不会只是去盲目阅读原始的 RLHF 论文，因为那样你会花上两年时间——

**Nathan Lambert** [02:06:10](https://www.youtube.com/watch?v=EV7WhVT270Q&t=7570s)：—and some of them contradict each other. I’ve just edited the book, and there’s no chapter where I had to say, “X papers say one thing and Y papers say another, and we’ll see what comes out to be true.”

> **译**：Nathan Lambert：——而且其中一些论文甚至是互相矛盾的。我刚刚编辑完这本书，其中没有哪个章节让我不得不说：“X 篇论文说的是一回事，Y 篇论文说的是另一回事，我们拭目以待看看哪个才是真的。”

**Lex Fridman** [02:06:21](https://www.youtube.com/watch?v=EV7WhVT270Q&t=7581s)：What are some of the ideas we might have missed in the bigger picture of post-training? To go through the table of contents: first, you did the problem setup, training overview, what are preferences, preference data and the optimization tools, reward modeling, regularization, instruction tuning, rejection sampling, reinforcement learning. Then constitutional AI and AI feedback, reasoning and inference-time scaling, tool use and function calling, synthetic data and distillation, evaluation, and then the open questions section: over-optimization, style and information, product UX, character and post-training. What are some ideas worth mentioning that connect both the educational component and the research component? You mentioned the character training, which is pretty interesting.

> **译**：Lex Fridman：在后训练（post-training）的宏观全景中，有哪些我们可能漏掉的想法？过一遍目录：首先是问题设置、训练概述、什么是偏好、偏好数据与优化工具、奖励建模、正则化、指令微调、拒绝采样、强化学习。然后是宪法式 AI（Constitutional AI）与 AI 反馈、推理与推理时 Scaling、工具使用与函数调用、合成数据与蒸馏，接着是评估，最后是开放性问题部分：过度优化、风格与信息、产品用户体验（UX）、角色与后训练。有哪些值得一提的想法，能够将教育部分和研究部分联系起来？你提到了角色训练，这非常有趣。

**Nathan Lambert** [02:07:08](https://www.youtube.com/watch?v=EV7WhVT270Q&t=7628s)：Character training is interesting because there’s so little out there, but we talked about how people engage with these models. We feel good using them because they’re positive, but that can go too far; it can be too positive. It’s essentially how you change your data or decision-making to make it exactly what you want. OpenAI has this thing called a “model spec,” which is essentially their internal guideline for what they want the model to do, and they publish this to developers. So you can know what is a failure of OpenAI’s training—where they have the intention but haven’t met it yet—versus what is something they actually wanted to do that you just don’t like.

> **译**：Nathan Lambert：角色训练很有趣，因为这方面的公开资料太少了，但我们讨论过人们如何与这些模型进行交互。我们使用它们时感觉很好，因为它们很积极，但这可能会走向极端——会显得过于积极。这本质上就是如何改变你的数据或决策，让它精准达到你想要的效果。OpenAI 有一个叫做“模型规范（model spec）”的东西，这本质上是他们关于希望模型做什么的内部准则，他们会将其公开发布给开发者。因此，你可以分清什么是 OpenAI 训练中的失误——即他们有这个意图但尚未达到——以及什么是他们真正想要做到而你只是不喜欢的东西。

[02:07:46](https://www.youtube.com/watch?v=EV7WhVT270Q&t=7666s) That transparency is very nice, but all the methods for curating these documents and how easy it is to follow them is not very well known. I think the way the book is designed is that the reinforcement learning chapter is obviously what people want because everybody hears about it with RLVR, and it’s the same algorithms and the same math, but you can use it in very different documents. I think the core of RLHF is how messy preferences are. It’s essentially a rehash of a paper I wrote years ago, but this is the chapter that tells you why RLHF is never fully solvable, because the way that RL is set up assumes that preferences can be quantified and reduced to single values.

> **译**：这种透明度非常好，但是策展这些文档的所有方法以及遵循它们的难易程度并不是广为人知。我认为这本书的设计逻辑是，强化学习这一章显然是人们想要的，因为每个人都从 RLVR（基于验证的强化学习）中听说过它，而且它们用的是相同的算法和相同的数学，但你可以把它用在非常不同的文档中。我认为 RLHF 的核心在于偏好是多么杂乱无章。这本质上是我几年前写的一篇论文的重写版，但这一章告诉你为什么 RLHF 永远无法被完全解决，因为 RL 的设定方式假设了偏好是可以被量化并简化为单一数值的。

[02:08:33](https://www.youtube.com/watch?v=EV7WhVT270Q&t=7713s) I think it relates in the economics literature to the Von Neumann-Morgenstern utility theorem. That is the chapter where all of that philosophical, economic, and psychological context tells you what gets compressed when doing RLHF. Later in the book, you use this RL map to make the number go up. I think that’s why it’ll be very rewarding for people to do research on, because quantifying preferences is something humans have designed the problem around to make them studyable. But there are fundamental debates; for example, in a language model response, you have different things you care about, whether it’s accuracy or style.

> **译**：我认为这在经济学文献中与冯·诺依曼-摩根stern 效用定理（Von Neumann-Morgenstern utility theorem）有关。正是这一章中所有这些哲学、经济学和心理学背景，告诉你进行 RLHF 时究竟压缩了什么。在书的后面部分，你利用这个 RL 映射让指标不断上升。我想这就是为什么人们做这方面的研究会非常有成就感，因为量化偏好是人类为了让其能够被研究而围绕其设计的问题。但其中存在根本性的争论；例如，在语言模型的回答中，你有不同的在乎点，无论是准确性还是风格。

[02:09:13](https://www.youtube.com/watch?v=EV7WhVT270Q&t=7753s) When you’re collecting the data, they all get compressed into, “I like this more than another.” There’s a lot of research in other areas of the world that goes into how you should actually do this. I think social choice theory is the subfield of economics around how you should aggregate preferences. I went to a workshop that published a white paper on how you can think about using social choice theory for RLHF. I want people who get excited about the math to stumble into this broader context. I also keep a list of all the tech reports of reasoning models that I like. In Chapter 14, where there’s a short summary of RLVR, there’s a gigantic table where I list every single reasoning model that I like. I think in education, a lot of it needs to be, at this point, what I like—

> **译**：当你收集数据时，它们都被压缩成了“我比另一个更喜欢这个”。世界其他领域的很多研究都在探讨你究竟应该如何做到这一点。我认为社会选择理论（social choice theory）是经济学中关于如何聚合偏好的子领域。我曾去参加过一个研讨会，会上发表了一篇白皮书，探讨如何在 RLHF 中应用社会选择理论。我希望对数学感到兴奋的人能够偶然接触到这个更广阔的背景。我还保留了一份我喜欢的推理模型技术报告清单。在简要总结 RLVR 的第 14 章中，有一个巨大的表格，列出了我喜欢的每一个推理模型。我认为在教育领域，在这一点上，很大程度上需要体现我的喜好——

[02:10:08](https://www.youtube.com/watch?v=EV7WhVT270Q&t=7808s) —because language models are so good at the math. For example, the famous paper on Direct Preference Optimization, which is a much simpler way of solving the problem than RL—the derivations in the appendix skip steps of math. I tried for this book to redo the derivations and I was like, “What the heck is this log trick that they use?” But when doing it with language models, they just say, “This is the log trick.” I don’t know if I like that the math is so commoditized. I think some of the struggle in reading this appendix— —and following the math is good for learning.

> **译**：因为语言模型在数学方面太强了。例如，著名的直接偏好优化（DPO）论文，它是一种比 RL 简单得多、用于解决该问题的方法——其附录中的推导跳过了很多数学步骤。我为这本书重写推导时心想：“他们用的这到底是什么对数技巧（log trick）？”但在用语言模型处理时，它们只会说：“这就是那个对数技巧。”我不知道自己是否喜欢这种数学被过度商品化的现象。我认为阅读这个附录时的某些挣扎——以及紧跟数学推导对于学习是有益的。

**Lex Fridman** [02:10:43](https://www.youtube.com/watch?v=EV7WhVT270Q&t=7843s)：Yeah, we’re returning to this often on the topic of education. You both have brought up the word “struggle” quite a bit. There is value in that. If you’re not struggling as part of this process, you’re not fully following the proper process for learning, I suppose.

> **译**：Lex Fridman：是的，我们在教育这个话题上经常回到这一点。你们俩都多次提到了“挣扎（struggle）”这个词。这其中是有价值的。如果你在这个过程中没有经历挣扎，我想你大概就没有完全遵循正确的学习过程。

**Nathan Lambert** [02:11:02](https://www.youtube.com/watch?v=EV7WhVT270Q&t=7862s)：Some of the providers are starting to work on models for education designed to not give… actually, I haven’t used them, but I would guess they’re designed to not give all the information at once— —and make people work for it. I think you could train models to do this and it would be a wonderful contribution. In the book, you had to reevaluate every decision— Which is such a great example. I think there’s a chance we work on it at AI2, which I think would be so fun.

> **译**：Nathan Lambert：一些提供商开始着手开发旨在不直接给出……实际上我没用过，但我猜它们旨在不一次性给出所有信息——而是让人们为之付出努力的教育模型。我想你可以训练模型做到这一点，那将是一个绝佳的贡献。在书中，你必须重新评估每一个决定——这真是个太棒的例子了。我觉得我们有可能会在 AI2（Allen Institute for AI）致力于此，这一定会非常有趣。

**Sebastian Raschka** [02:11:26](https://www.youtube.com/watch?v=EV7WhVT270Q&t=7886s)：It makes sense. I did something like that the other day for video games. In my spare time, I like video games with puzzles, like Zelda and Metroid. There’s this new game where I got really stuck. I didn’t want to struggle for two days, so I used an LLM. But I told it, “Please don’t add any spoilers. I’m at this point; what do I have to do next?” You can do the same thing for math where you say, “I’m at this point and I’m getting stuck. Don’t give me the full solution, but what is something I could try?” You kind of carefully probe it.

> **译**：Sebastian Raschka：这很有道理。前几天我针对电子游戏做过类似的事情。在闲暇时间，我喜欢玩有解谜元素的电子游戏，比如《塞尔达传说》和《银河战士》。有一款新游戏我卡关了。我不想花两天时间苦苦挣扎，于是我用了大语言模型。但我对它说：“请不要剧透。我目前卡在这个进度，接下来我该怎么做？”你在数学方面也可以这样做，对它说：“我卡在这一步了，一直解不出来。不要给我完整解答，有什么我可以尝试的方向吗？”你相当于是在小心翼翼地试探它。

[02:12:02](https://www.youtube.com/watch?v=EV7WhVT270Q&t=7922s) But the problem is that it requires discipline. A lot of people enjoy math, but there are also a lot of people who need to do it for their homework, and then it’s just a shortcut. We can develop an educational LLM, but the other LLMs are still there, and there’s still a temptation to use them.

> **译**：但问题在于，这需要自律。很多人喜欢数学，但也有很多人是为了做作业不得不学，这时候这就像是个捷径了。我们可以开发教育类的大语言模型，但其他大语言模型依然存在，诱惑也依然挥之不去。

**Lex Fridman** [02:12:20](https://www.youtube.com/watch?v=EV7WhVT270Q&t=7940s)：I think a lot of people, especially in college, understand the stuff they’re passionate about— —they’re self-aware about it, and they understand it shouldn’t be easy. Like, I think we just have to develop a good taste— —talk about research taste, like school taste about stuff that you should be struggling on— —and stuff you shouldn’t be struggling on. Which is tricky to know, because sometimes you don’t have good long-term vision about what would be actually useful to you in your career. But you have to develop that taste, yeah.

> **译**：Lex Fridman：我想很多人，尤其是在读大学的时候，对于自己热爱的东西是有自知之明的——他们知道这不该走捷径。就像我觉得我们必须培养一种良好的品味——谈到研究品味，就像学校里培养的那种鉴赏力，知道哪些事情是你该去死磕的，哪些是不该死磕的。这其实很难把握，因为有时你并不能对未来在职业生涯中真正有用的东西有长远的远见。但你确实必须培养这种品味。

**Nathan Lambert** [02:12:51](https://www.youtube.com/watch?v=EV7WhVT270Q&t=7971s)：I was talking to maybe my fiance or friends about this, and it’s like there’s this brief 10-year window where all of the homework and all the exams could be digital. But before that, everybody had to do all the exams in bluebooks because there was no other way. And now after AI, everybody’s going to need to be in bluebooks and oral exams because everybody could cheat so easily. It’s like this brief generation that had a different education system where everything could be digital, but you still couldn’t cheat. And now it’s just going back. It’s just very funny.

> **译**：Nathan Lambert：我曾和我的未婚夫（妻）或朋友聊过这个，这就好像有一个短短的10年窗口期，所有的作业和考试都可以是数字化的。但在那之前，每个人都必须用蓝皮书（考试答题本）做所有的考试，因为没有别的办法。而在AI出现之后，每个人又都需要回到蓝皮书和口试时代，因为作弊变得太容易了。这就好像这一代人经历了一个特殊的教育系统，一切都可以数字化，但你又无法作弊。而现在一切又要退回去了。这真的很有趣。

**Lex Fridman** [02:13:20](https://www.youtube.com/watch?v=EV7WhVT270Q&t=8000s)：You mention character training. Just zooming out on a more general topic: for that topic, how much compute was required? And in general, to contribute as a researcher, are there places where not too much compute is required where you can actually contribute as an individual researcher?

> **译**：Lex Fridman：你提到了性格/特征训练（character training）。如果我们把视角拉远，讨论一个更普遍的话题：针对那个课题，需要多少算力？总的来说，作为一个研究人员，要想做出贡献，有没有哪些地方不需要太多算力，就能让个人研究人员真正有所作为？

**Nathan Lambert** [02:13:39](https://www.youtube.com/watch?v=EV7WhVT270Q&t=8019s)：For the character training thing, I think this research is built on fine-tuning about seven billion parameter models with LoRA, which is like a… Essentially, you’re only fine-tuning a small subset of the weights of the model. I don’t know exactly how many GPU hours that would take.

> **译**：Nathan Lambert：对于那个特征训练的研究，我认为这项研究是建立在对大约70亿参数的模型使用LoRA进行微调基础之上的，这就好比……本质上，你只微调了模型的一小部分权重。我不知道这具体需要多少GPU小时。

**Lex Fridman** [02:13:55](https://www.youtube.com/watch?v=EV7WhVT270Q&t=8035s)：But it’s doable.

> **译**：Lex Fridman：但这是可行的。

**Nathan Lambert** [02:13:55](https://www.youtube.com/watch?v=EV7WhVT270Q&t=8035s)：Not doable for every academic. So the situation for some academics is so dire that the only work you can do is doing inference where you have closed models or open models, and you get completions from them and you can look at them and understand the models. And that’s very well-suited to evaluation, where you want to be the best at creating representative problems that the models fail on or show certain abilities, which I think that you can break through with. I think that the top-end goal for a researcher working on evaluation, if you want to have career momentum, is that the frontier labs pick up your evaluation. So you don’t need to have every project do this.

> **译**：Nathan Lambert：对每个学者来说并非都可行。有些学者的处境非常严峻，他们唯一能做的就是使用闭源模型或开源模型进行推理，获取它们的输出结果，然后去观察和理解这些模型。这非常适合做评估工作，你的目标是擅长创造模型会失败或展现出某种能力的代表性问题，我认为你可以通过这个取得突破。我认为从事评估研究的研究人员的终极职业目标，就是让前沿实验室采纳你的评估方法。所以你不需要让每个项目都去从头训练模型。

[02:14:33](https://www.youtube.com/watch?v=EV7WhVT270Q&t=8073s) But if you go from a small university with no compute and you figure out something that Claude struggles with and then the next Claude model has it in the blog post, there’s your career rocket ship. I think that that’s hard but if you want to scope the maximum possible impact with minimum compute, it’s something like that—which is just get very narrow, and it takes learning of where the models are going. So you need to build a tool that tests where Claude 4.5 will fail. If I’m going to start a research project, I need to think where the models in eight months are going to be struggling.

> **译**：但如果你来自一所没有算力的小型大学，你发现了Claude难以应付的某种情况，然后下一版Claude模型在其博客文章中就提到了这一点，这就是你的职业火箭腾飞时刻。我认为这很难，但如果你想在算力最小化的前提下实现最大的影响力，大概就是走这条路——也就是把研究领域做得很窄，并且需要洞察模型未来的发展方向。因此，你需要构建一个测试Claude 4.5会在哪里翻车的工具。如果我要开启一个研究项目，我必须思考8个月后的模型会在哪里挣扎。

**Lex Fridman** [02:15:05](https://www.youtube.com/watch?v=EV7WhVT270Q&t=8105s)：But what about developing totally novel ideas?

> **译**：Lex Fridman：但开发全新创意的方向呢？

**Nathan Lambert** [02:15:08](https://www.youtube.com/watch?v=EV7WhVT270Q&t=8108s)：This is a trade-off. I think that if you’re doing a PhD, you could also be like, “It’s too risky to work in language models. I’m going way longer term,” which is like— —what is the thing that’s going to define language model development in 10 years? Which I think that I end up being a person that’s pretty practical. I mean, I went to my PhD where it was like, “I got into Berkeley. Worst case, I get a master’s, and then I go work in tech.” And so I’m very practical about it. The life afforded to people to work at these AI companies, the amount of… OpenAI’s average compensation is over a million dollars in stock a year per employee. For any normal person in the US, getting into this AI lab is transformative for your life. So I’m pretty practical about it—

> **译**：Nathan Lambert：这是一个权衡。我认为如果你在攻读博士学位，你也可以想：“在语言模型领域工作风险太高了。我要把目光放得更长远，”也就是——究竟是什么在定义10年后的语言模型发展？而我最终可能是一个相当务实的人。我的意思是，我读博士的时候心想：“我被伯克利录取了。最坏的情况是，我拿个硕士学位，然后去科技行业工作。”因此我对这一点非常务实。这些AI公司给人们提供的生活，那种……OpenAI员工的人均股票薪酬每年超过100万美元。对于美国任何一个普通人来说，进入这家AI实验室都会改变你的人生。所以我是相当务实的——

[02:15:50](https://www.youtube.com/watch?v=EV7WhVT270Q&t=8150s) —there’s still a lot of upward mobility working in language models if you’re focused. And looking at the outcomes, look at these jobs. But from a research perspective, for transformative impact and these academic awards, being the next Yann LeCun comes from not caring about language model development very much.

> **译**：如果你专注于此，在语言模型领域工作依然有很大的上升空间。看看这些成果，看看这些工作。但从研究的角度来看，要想获得变革性的影响和学术奖项，成为下一个扬·勒昆（Yann LeCun）往往源于对语言模型的发展并不是那么在意。

**Lex Fridman** [02:16:07](https://www.youtube.com/watch?v=EV7WhVT270Q&t=8167s)：It’s a big financial sacrifice in that case.

> **译**：Lex Fridman：在这种情况下，需要做出巨大的经济牺牲。

**Nathan Lambert** [02:16:09](https://www.youtube.com/watch?v=EV7WhVT270Q&t=8169s)：So I get to work with some awesome students, and they’re like, “Should I go work at an AI lab?” And I’m like, “You’re getting a PhD at a top school. Are you going to leave to go to a lab?” If you go work at a top lab, I don’t blame you. Don’t go work at some random startup that might go to zero. But if you’re going to OpenAI, I think it could be worth leaving a PhD for.

> **译**：Nathan Lambert：所以我有很多机会和一些优秀的学生共事，他们会问：“我应该去AI实验室工作吗？”我会说：“你在顶尖学校攻读博士学位。你打算退学去实验室吗？”如果你去顶级实验室工作，我并不怪你。不要去那些随时可能归零的不知名初创公司。但如果你要去OpenAI，我认为为了它放弃博士学位是值得的。

**Lex Fridman** [02:16:30](https://www.youtube.com/watch?v=EV7WhVT270Q&t=8190s)：Let’s more rigorously think through this. Where would you give a recommendation for people to do a research contribution? The options are academia—get a PhD, spend five years publishing, though compute resources are constrained. There are research labs that are more focused on open-weight models, so working there. Or closed frontier labs. OpenAI, Anthropic, xAI, and so on.

> **译**：Lex Fridman：让我们更严谨地思考一下这个问题。你会建议人们在哪个方向做出研究贡献？选项包括：学术界——读博士，花五年时间发表论文，尽管算力资源受到限制。还有更专注于开源权重模型的研究实验室，去那里工作。或者闭源的前沿实验室。OpenAI、Anthropic、xAI等等。

**Nathan Lambert** [02:17:04](https://www.youtube.com/watch?v=EV7WhVT270Q&t=8224s)：The two gradients are: the more closed, the more money you tend to get, but also you get less credit. In terms of building a portfolio of things that you’ve done, it’s very clear what you have done as an academic. Versus if you are going to trade this fairly reasonable progression for being a cog in the machine, which could also be very fun. I think they’re very different career paths. But the opportunity cost for being a researcher is very high because PhD students are paid essentially nothing. I think it ends up rewarding people that have a fairly stable safety net and they realize they can operate in the long term, doing very interesting work and getting a very interesting job.

> **译**：Nathan Lambert：这两个梯度是：越是闭源的机构，你往往能获得越多的金钱回报，但你获得的个人署名信誉也越少。就建立个人过往成果组合而言，作为学者你做过什么非常清晰。相比之下，如果你要用这种相当合理的职业进展去换取成为庞大机器中的一颗螺丝钉，这其实也可能非常有趣。我认为这是两条非常不同的职业道路。但作为研究生的机会成本非常高，因为博士生的薪水基本上微乎其微。我认为这最终奖励的是那些拥有相当稳定的安全网、意识到自己能够进行长期运作、从事非常有趣的工作并最终获得极具吸引力的工作的人。

[02:17:50](https://www.youtube.com/watch?v=EV7WhVT270Q&t=8270s) So it is a privileged position to be like, “I’m going to see out my PhD and figure it out after because I want to do this.” And at the same time, the academic ecosystem is getting bombarded by funding getting cut and stuff. There are just so many different trade-offs where I understand plenty of people that are like, “I don’t enjoy it. I can’t deal with this funding search. My grant got cut for no reason by the government,” or, “I don’t know what’s going to happen.” So I think there’s a lot of uncertainty and trade-offs that, in my opinion, favor just taking the well-paying job with meaningful impact. It’s not like you’re getting paid to sit around at OpenAI. You’re building the cutting edge of things that are— changing millions of people’s relationship to tech.

> **译**：所以，能说出“我要读完博士，然后见机行事，因为我想做这个”是一种特权地位。与此同时，学术生态系统正遭受资金削减等各种打击。有太多不同的权衡，以至于我完全理解很多人会说：“我一点也不喜欢这样。我应付不了这种到处找资金的事情。我的资助无缘无故地被政府砍掉了”，或者“我不知道接下来会发生什么”。所以我认为这里面有许多不确定性和权衡，在我看来，这些权衡更倾向于选择那些薪酬优厚且具有重大影响力的工作。你在OpenAI并不是坐收高薪、无所事事。你正在构建最前沿的技术，这些技术正在改变数百万人的科技生活方式。

**Lex Fridman** [02:18:34](https://www.youtube.com/watch?v=EV7WhVT270Q&t=8314s)：But publication-wise, they’re being more secretive, increasingly so. So you’re publishing less and less. You are having a positive impact at scale, but you’re a cog in the machine.

> **译**：Lex Fridman：但在论文发表方面，他们变得越来越神秘，而且愈发如此。因此你发表的论文越来越少。你虽然在宏观规模上产生了积极的影响，但你只是机器中的一颗螺丝钉。

**Sebastian Raschka** [02:18:47](https://www.youtube.com/watch?v=EV7WhVT270Q&t=8327s)：I think, honestly, it hasn’t changed that much. I have been in academia; I’m not in academia anymore. At the same time, I wouldn’t want to miss my time in academia. But what I wanted to say before I get to that part, I think it hasn’t changed that much. I was using AI or machine learning methods for applications in computational biology with collaborators, and a lot of people went from academia directly to Google. I think it’s the same thing. Back then, professors were sad that their students went into industry because they couldn’t carry on their legacy in that sense. I think it’s the same thing. It hasn’t changed that much. The only thing that has changed is the scale.

> **译**：Sebastian Raschka：说实话，我觉得变化其实没那么大。我曾在学术界待过，现在不在学术界了。同时，我也不想错过在学术界的这段经历。但在谈到那部分之前我想说的是，我觉得它真的没变多少。我以前曾与合作者一起将人工智能或机器学习方法应用于计算生物学领域，当时很多人都是直接从学术界去到谷歌，我觉得现在也是一样。当年，教授们对自己的学生进入工业界感到难过，因为他们觉得学生无法在某种意义上延续他们的衣钵。我觉得现在也是如此，变化真的不大。唯一改变的只有规模。

[02:19:32](https://www.youtube.com/watch?v=EV7WhVT270Q&t=8372s) But, you know, cool stuff was always developed in industry that was closed. You couldn’t talk about it. I think the difference now is your preference. Do you like to talk about your work and publish, or are you more in a closed lab? That’s one difference—the compensation, of course. But it’s always been like that. So it really depends on where you feel comfortable. And also, nothing is forever. The only thing right now is there’s a third option, which is starting a startup. There are a lot of people doing startups. Very risky move, but it’s a high-risk, high-reward type of situation, whereas joining an industry lab is pretty safe and offers upward mobility.

> **译**：但你知道，酷炫的东西历来都是在封闭的工业界开发出来的，你无法公开谈论它。我认为现在的区别在于你的个人偏好：你是喜欢谈论自己的工作并发表论文，还是更倾向于加入一个封闭的实验室？这是区别之一，当然还有薪酬待遇。但情况一直都是这样，所以这完全取决于你在哪里感到舒适。而且，没有什么是永恒的。现在的区别在于还有第三种选择，那就是创业。现在有很多人在创业，这是一个风险极高的举动，属于高风险、高回报的情形，而加入工业界的实验室则相当稳妥，并且有很好的向上发展空间。

[02:20:16](https://www.youtube.com/watch?v=EV7WhVT270Q&t=8416s) Honestly, I think once you have been at an industry lab, it will be easier to find future jobs. But then again, it’s like, how much do you enjoy the team and working on proprietary things versus how do you like the publishing work? I mean, publishing is stressful. Acceptance rates at conferences can be arbitrary and very frustrating, but it’s also high reward. If you have a paper published, you feel good because your name is on there. You have a high accomplishment.

> **译**：说实话，我觉得一旦你在工业界实验室待过，以后再找工作就会更容易。话又说回来，这就取决于你有多喜欢这个团队、多喜欢从事专有技术的工作，以及你有多喜欢发表论文？我的意思是，发表论文压力很大。会议的录用率可能很主观、很随性，而且非常令人沮丧，但它也有很高的回报。如果你有一篇论文发表了，你会觉得很有成就感，因为你的名字印在上面，这是一项巨大的成就。

**Nathan Lambert** [02:20:48](https://www.youtube.com/watch?v=EV7WhVT270Q&t=8448s)：I feel like my friends who are professors seem on average happier than my friends who work at— a frontier lab, to be totally honest. Because there’s just a grounding and— the frontier labs definitely do this 9/9/6— which essentially is shorthand for work all the time.

> **译**：Nathan Lambert：老实说，我觉得我的那些当教授的朋友，平均下来似乎比在——前沿实验室工作的那些朋友要更快乐。因为那里有一种脚踏实地的感觉，而且——前沿实验室确实存在这种“996”的工作方式——这基本上就是没完没了加班的代名词。

## Work culture in AI (72+ hour weeks)

**Lex Fridman** [02:21:03](https://www.youtube.com/watch?v=EV7WhVT270Q&t=8463s)：Can you describe 9/9/6 as a culture? I believe you could say it was invented in China and adopted in Silicon Valley. What’s 9/9/6? It’s 9:00 AM to 9:00 PM—

> **译**：Lex Fridman：你能描述一下“996”作为一种文化是什么样的吗？我相信可以说它是发源于中国并被硅谷所采纳的。什么是“996”？就是从早上 9 点到晚上 9 点——

**Sebastian Raschka** [02:21:14](https://www.youtube.com/watch?v=EV7WhVT270Q&t=8474s)：six days a week.

> **译**：Sebastian Raschka：一周六天。

**Lex Fridman** [02:21:15](https://www.youtube.com/watch?v=EV7WhVT270Q&t=8475s)：Six days a week. What is that, 72 hours? Is this basically the standard in AI companies in Silicon Valley? More and more this kind of grind mindset.

> **译**：Lex Fridman：一周六天。那是什么，每周 72 小时？这基本上是硅谷 AI 公司的标准吗？这种拼命内卷的心态越来越普遍了。

**Sebastian Raschka** [02:21:26](https://www.youtube.com/watch?v=EV7WhVT270Q&t=8486s)：Yeah, I mean, maybe not exactly like that, but I think there is a trend towards it. And it’s interesting—I think it almost flipped because when I was in academia, I felt like that because as a professor, you had to write grants, you had to teach, and you had to do your research. It’s like three jobs in one, and it is more than a full-time job if you want to be successful. And I feel like now, like Nathan just said, the professors in comparison to a lab have even less pressure or workload than at a frontier lab because—

> **译**：Sebastian Raschka：是的，我的意思是，也许不完全是那样，但我觉得确实有这种趋势。很有意思——我觉得这几乎颠倒过来了，因为当我在学术界时，我感觉就是这样，作为一名教授，你必须写申请经费、必须教学、还必须做研究。这就像是一人兼三职，如果你想取得成功，这绝对超过了一份全职工作。我觉得现在，就像 Nathan 刚才所说的那样，与实验室相比，教授们的压力或工作负载甚至比前沿实验室还要小，因为——

**Nathan Lambert** [02:21:57](https://www.youtube.com/watch?v=EV7WhVT270Q&t=8517s)：I think they work a lot. They’re just so fulfilled. By working with students— …and having a constant runway of mentorship and a mission that is very people-oriented. I think in an era when things are moving very fast and are very chaotic, it’s very rewarding to people.

> **译**：Nathan Lambert：我觉得他们工作其实非常努力。他们只是内心感到无比充实，因为能和学生们一起工作……并且有着源源不断的导师传承，以及一个高度以人为本的使命。我认为在这样一个瞬息万变、充满混乱的时代，这对人们来说是非常有回报的。

**Sebastian Raschka** [02:22:11](https://www.youtube.com/watch?v=EV7WhVT270Q&t=8531s)：Yeah, and I think at a startup, there’s this pressure. You have to make it. It is really important that people put in the time, but it is really hard because you have to deliver constantly. I’ve been at a startup. I had a good time, but I don’t know if I could do it forever. It’s an interesting pace and it’s exactly like we talked about in the beginning. These models are leapfrogging each other, and they are just constantly trying to take the next step compared to their competitors. It’s just ruthless right now.

> **译**：Sebastian Raschka：是的，而且我觉得在创业公司里，存在着一种必须成功的巨大压力。大家投入时间真的非常重要，但这也很难，因为你必须不断地产出成果。我也曾在创业公司待过，那段经历挺不错的，但我不知道自己是否能永远这样下去。这是一种很有意思的节奏，正如我们一开始所讨论的，这些模型正在互相交替领先、你追我赶，它们一直在试图超越各自的竞争对手。现在这种竞争简直残酷至极。

**Nathan Lambert** [02:22:42](https://www.youtube.com/watch?v=EV7WhVT270Q&t=8562s)：I think this leapfrogging nature and having multiple players is actually an underrated driver of language modeling progress where competition is so deeply ingrained. These companies have intentionally created very strong cultures. For example, Anthropic is known to be culturally deeply committed and organized. We hear so little from them, and everybody at Anthropic seems very aligned. Being in a culture that is super tight and having this competitive dynamic is a thing that’s going to make you work hard and create things that are better.

> **译**：Nathan Lambert：我认为这种交替领先的特性以及多个玩家的存在，实际上是语言模型发展的一个被低估的驱动力，因为竞争是如此根深蒂固。这些公司有意塑造了非常强大的文化。例如，Anthropic 以文化上高度专注和组织严密而闻名。我们很难听到他们的消息，而且 Anthropic 的每个人似乎都高度一致。身处一个极具凝聚力的文化中并拥有这种竞争态势，会促使你努力工作，创造出更好的东西。

[02:23:20](https://www.youtube.com/watch?v=EV7WhVT270Q&t=8600s) But that comes at the cost of human capital. You can only do this for so long, and people are definitely burning out. I wrote a post on burnout as I’ve tread in and out of this myself, especially trying to be a manager while doing full-mode training. It’s a crazy job. In the book Apple in China, Patrick McGee talked about how hard the Apple engineers worked to set up the supply chains in China. He mentioned they had “saving marriage” programs, and he said in a podcast that people died from this level of working hard. It’s a perfect environment for creating progress based on human expense. The human expense is the 996 that we started this with, where people do really grind.

> **译**：但这付出了人力资本的代价。你只能以这种状态坚持这么久，人们确实在精疲力竭。我曾写过一篇关于职业倦怠的文章，因为我自己也曾深陷其中，尤其是当我在全负荷训练模型的同时还要努力扮演好管理者的角色时。这是一份疯狂的工作。在《苹果在中国》（Apple in China）这本书中，帕特里克·麦吉（Patrick McGee）谈到了苹果工程师在中国建立供应链时工作有多么辛苦。他提到他们曾有“拯救婚姻”的项目，他在一个播客中说，有人因为这种程度的高强度工作而付出了生命的代价。这是一个以人类代价为基础来推动进展的绝佳环境。人类付出的代价就是我们开篇所说的“996”，大家都在拼命死磕。

**Sebastian Raschka** [02:24:08](https://www.youtube.com/watch?v=EV7WhVT270Q&t=8648s)：I also read this book. I think they had a code word for if someone had to go home to spend time with their family to save the marriage. Then the colleagues said, “Okay, this is red alert for this situation. We have to let that person go home this weekend.” But at the same time, I don’t think they were forced to work. They were so passionate about the product that you get into that mindset. I had that sometimes as an academic, and as an independent person. I overwork, and it’s unhealthy. I had back issues and neck issues because I did not take the breaks that I should have. But it’s not because anyone forced me; it’s because I wanted to work because it’s exciting stuff.

> **译**：Sebastian Raschka：我也读过这本书。我想他们当时有一个暗号，如果有人必须回家陪家人以挽救婚姻，同事们就会说：“好吧，这种情况属于红色警报，我们这个周末必须让这个人回家。”但与此同时，我不认为他们是被迫工作的。他们对产品充满了热情，以至于你自然而然就会进入那种心态。我作为学者和独立研究者时，有时也会这样。我经常过度工作，这是不健康的。我曾因没有按时休息而导致背部和颈部出现问题。但这并不是因为任何人强迫我，而是因为我想工作，因为这些东西太令人兴奋了。

**Nathan Lambert** [02:24:46](https://www.youtube.com/watch?v=EV7WhVT270Q&t=8686s)：That’s what OpenAI and Anthropic are like. They want to do this work.

> **译**：Nathan Lambert：OpenAI 和 Anthropic 的状态就是这样。他们就是想做这份工作。

## Silicon Valley bubble

**Lex Fridman** [02:24:49](https://www.youtube.com/watch?v=EV7WhVT270Q&t=8689s)：Yeah, but there’s also a feeling of fervor that’s building, especially in Silicon Valley, aligned with the scaling laws idea. There’s this hype where the world will be transformed in a scale of weeks and you want to be at the center of it. I have the great fortune of having conversations with a wide variety of human beings, and I get to see all these bubbles and echo chambers across the world. It’s fascinating to see how we humans form them. I think it’s fair to say that Silicon Valley is a kind of echo chamber, a kind of silo and bubble. I think bubbles are actually really useful and effective. It’s not necessarily a negative thing because you can be ultra-productive.

> **译**：Lex Fridman：是的，但那种狂热的情绪也在不断积聚，尤其是在硅谷，这与规模法则（scaling laws）的理念不谋而合。这种炒作让人觉得世界将在几周内被彻底改变，而你想要成为这一切的中心。我有幸与形形色色的人进行对话，能够看到世界各地存在的所有泡沫和回音壁。看到我们人类是如何形成这些回音壁的，真是太迷人了。我认为，平心而论，硅谷就是一种回音壁，一种信息茧房和泡沫。我认为泡沫其实是非常有用且高效的。它不一定是件坏事，因为这能让你达到超高的生产力。

[02:25:34](https://www.youtube.com/watch?v=EV7WhVT270Q&t=8734s) It could be the Steve Jobs reality distortion field, because you just convince each other the breakthroughs are imminent, and by convincing each other of that, you make the breakthroughs imminent.

> **译**：这可能就是史蒂夫·乔布斯的“现实扭曲力场”，因为你们互相说服对方重大突破即将来临，而通过彼此说服，你们最终让这些重大突破成为了现实。

**Nathan Lambert** [02:25:48](https://www.youtube.com/watch?v=EV7WhVT270Q&t=8748s)：Bryne Hobart wrote a book classifying bubbles. One of them is financial bubbles, which involve speculation and are bad, and the other is effectively for build-outs, because it pushes people to build. I do think AI is in this, but I worry about it transitioning to a financial bubble.

> **译**：Nathan Lambert：布莱恩·霍巴特（Bryne Hobart）写过一本书，对泡沫进行了分类。其中一种是金融泡沫，包含投机且有害无益；另一种实际上是建设型泡沫，因为它推动人们去搞建设。我确实认为人工智能正处于这种状态，但我担心它会演变成金融泡沫。

**Lex Fridman** [02:26:05](https://www.youtube.com/watch?v=EV7WhVT270Q&t=8765s)：Yeah, but also in the space of ideas, that bubble creates a reality distortion field. That means you are deviating from reality, and if you go too far while also working 996, you might miss some fundamental aspects of the human experience. This is a common problem in Silicon Valley. It’s a very specific geographic area. You might not understand the Midwest perspective or the experience of all the other different humans in the United States and across the world. You speak a certain way to each other and convince each other of a certain thing, and that can get you into real trouble.

> **译**：Lex Fridman：是的，但在 ideas 的空间里，这种泡沫会创造出一个现实扭曲场。这意味着你在偏离现实，如果走得太远，同时还过着 996 的生活，你可能会错过人类体验中一些最基础的方面。这是硅谷的一个常见问题。这是一个非常独特的地理区域。你可能无法理解中西部的视角，也无法理解美国乃至世界各地所有其他不同人类的经历。你们以某种特定的方式彼此交谈，并让彼此确信某些事情，这会让你陷入真正的麻烦。

[02:26:47](https://www.youtube.com/watch?v=EV7WhVT270Q&t=8807s) Whether AI is a big success and becomes a powerful technology or it’s not, in either trajectory you can get yourself into trouble. So you have to consider all of that. Here you are, a young person trying to decide what you want to do with your life.

> **译**：无论人工智能是一场巨大成功并成为一项强大的技术，还是并非如此，在这两种发展轨迹中，你都可能会惹上麻烦。所以你必须考虑所有这些。而你正处于这样一个阶段，是一个试图决定自己一生想做什么的年轻人。

**Nathan Lambert** [02:27:02](https://www.youtube.com/watch?v=EV7WhVT270Q&t=8822s)：The thing that is… I don’t even really understand this, but the SF AI memes have gotten to the point where the “permanent underclass” was one of them. This was the idea that the last six months of 2025 was the only time to build durable value in an AI startup or model. Otherwise, all the value will be captured by existing companies and you will therefore be poor. That’s an example of the SF thing that goes so far. I still think for young people who are really passionate about having an impact in AI, being physically in SF is the most likely place where you’re going to do this. But it has trade-offs.

> **译**：Nathan Lambert：真正让人感到……我甚至有点无法理解的是，旧金山的人工智能梗已经发展到了这种地步，其中一个梗就是所谓的“永久底层阶级”。这个观点的意思是，2025 年的最后六个月是在人工智能初创公司或模型中构建持久价值的唯一时机。否则，所有的价值都将被现有公司捕获，因此你会变得贫穷。这就是硅谷极端化发展的一个例子。我仍然认为，对于真正热衷于在人工智能领域产生影响的年轻人来说，亲自待在旧金山是最有可能实现这一目标的地点。但它也有权衡。

**Lex Fridman** [02:27:41](https://www.youtube.com/watch?v=EV7WhVT270Q&t=8861s)：I think SF is an incredible place, but there is a bit of a bubble. And if you go into that bubble, which is extremely valuable, just get out also. Read history books, read literature, and visit other places in the world. Twitter and Substack are not the entire world.

> **译**：Lex Fridman：我认为旧金山是一个不可思议的地方，但确实存在一点泡沫。如果你进入了这个极其珍贵的泡沫，也一定要跳出来。去读读历史书、文学作品，去看看世界上的其他地方。Twitter 和 Substack 并不是整个世界。

**Nathan Lambert** [02:28:01](https://www.youtube.com/watch?v=EV7WhVT270Q&t=8881s)：I think I would say, one of the people I worked with is moving to SF, and I need to get him a copy of Season of the Witch. It’s a history of SF from 1960 to 1985 that goes through the hippie revolution, the culture emerging in the city, the HIV/AIDS crisis, and other things. That is so recent, with so much turmoil and hurt, but also love in SF. No one knows about this. It’s a great book, Season of the Witch; I recommend it. A bunch of my SF friends who do get out recommended it to me. I lived there and I didn’t appreciate this context, and it’s just so recent.

> **译**：Nathan Lambert：我想说的是，我共事过的一个人正要搬到旧金山，我需要送他一本《巫婆季节》（Season of the Witch）。这是一本关于 1960 年到 1985 年旧金山历史的书，书中讲述了嬉皮士革命、这座城市中新兴的文化、HIV/AIDS 危机以及其他事情。这段历史如此之近，旧金山经历过如此多的动荡与伤痛，但也充满了爱。没有人知道这些。这是一本极好的书，《巫婆季节》；我强烈推荐它。我那些经常走出去的旧金山朋友向我推荐了它。我在那里住过，当时并没有appreciate这种背景，而这一切又是如此之近。

## Text diffusion models and other new research directions

**Lex Fridman** [02:28:46](https://www.youtube.com/watch?v=EV7WhVT270Q&t=8926s)：Yeah. Okay, let’s… we talked a lot about many things, certainly about what was exciting last year. But this year, one of the things you guys mentioned that’s exciting is the scaling of text diffusion models and just a different exploration of text diffusion. Can you talk about what that is and what possibilities it holds? So, different kinds of approaches than the current LMs?

> **译**：Lex Fridman：是的。好吧，让我们……我们聊了很多事情，当然也聊了去年令人兴奋的事情。但今年，你们提到的令人兴奋的事情之一是文本扩散模型（text diffusion models）的 scaling，以及对文本扩散的不同探索。你们能谈谈那是什么以及它蕴含着什么可能性吗？也就是说，这与当前的大语言模型（LMs）相比是不同类型的方法吗？

**Sebastian Raschka** [02:29:13](https://www.youtube.com/watch?v=EV7WhVT270Q&t=8953s)：Yeah, so we talked a lot about the transformer architecture and the autoregressive transformer architecture specifically, like GPT. And it doesn’t mean no one else is working on anything else. People are always on the lookout for the next big thing, because I think it would be almost stupid not to. Sure, right now the transformer architecture is the thing and it works best, but it’s always a good idea to not put all your eggs into one basket. People are developing alternatives to the autoregressive transformer. One of them would be, for example, text diffusion models.

> **译**：Sebastian Raschka：是的，所以我们讨论了很多 transformer 架构，特别是自回归 transformer（autoregressive transformer）架构，比如 GPT。这并不意味着没有其他人正在研究其他东西。人们总是在寻找下一个重大突破，因为我觉得如果不这样做就太愚蠢了。当然，目前 transformer 架构就是当下的主流而且效果最好，但不要把所有鸡蛋放在同一个篮子里永远是个好主意。人们正在开发自回归 transformer 的替代方案。其中之一，例如，就是文本扩散模型。

[02:29:49](https://www.youtube.com/watch?v=EV7WhVT270Q&t=8989s) And listeners may know diffusion models from image generation, like Stable Diffusion popularized it. Back then, people used GANs, Generative Adversarial Networks. And then there was this diffusion process where you iteratively de-noise an image, and that resulted in really good quality images over time. Other companies build their own diffusion models. And now people are like, “Okay, can we try this also for text?” It doesn’t make intuitive sense yet because it feels like it’s not something continuous like a pixel that we can differentiate. It’s discrete text, so how do we implement that de-noising process?

> **译**：听众们可能从图像生成中了解过扩散模型，比如 Stable Diffusion 让它普及开来。当时，人们使用的是 GAN，即生成对抗网络（Generative Adversarial Networks）。然后出现了这种扩散过程，即迭代地对图像进行去噪，随着时间的推移，这产生了非常高质量的图像。其他公司也在构建自己的扩散模型。现在人们在想：“好吧，我们能不能也把这个方法用于文本？”这在直观上还说不通，因为它感觉不像像素那样是我们可以求导的连续体。它是离散的文本，那么我们如何实现那个去噪过程呢？

[02:30:25](https://www.youtube.com/watch?v=EV7WhVT270Q&t=9025s) But it’s kind of similar to the BERT models by Google. When you go back to the original transformer, there were the encoder and the decoder. The decoder is what we are using right now in GPT and so forth. The encoder is more like a parallel technique where you have multiple tokens that you fill in in parallel. GPT models do autoregressive completion one token at a time. In BERT models, you have a sentence that has gaps—you mask them out—and then one iteration is filling in those gaps.

> **译**：但这有点类似于谷歌的 BERT 模型。如果你追溯到最初的 transformer，就会发现有编码器（encoder）和解码器（decoder）。我们现在在 GPT 等模型中使用的正是解码器。而编码器更像是一种并行技术，你有多个 token 并行进行填充。GPT 模型是一次生成一个 token 的自回归补全。在 BERT 模型中，你有一个带有间隙的句子——你将它们 mask（掩码）掉——然后进行一次迭代来填补这些间隙。

[02:31:02](https://www.youtube.com/watch?v=EV7WhVT270Q&t=9062s) And text diffusion is kind of like that, where you are starting with some random text, and then you are filling in the missing parts or refining them iteratively over multiple iterations. The cool thing here is that this can do multiple tokens at the same time, so it has the promise of being more efficient. Now, the trade-off is, of course, how good is the quality? It might be faster, but the more de-noising steps you do, the better the text becomes. People are trying to see if that is a valid alternative to the autoregressive model in terms of giving you the same quality for less compute.

> **译**：文本 diffusion 的原理有点类似，即你从一些随机文本开始，然后通过多次迭代来填补缺失的部分或对其进行精炼。这里酷炫的地方在于它可以同时处理多个 token，因此它有望带来更高的效率。现在，代价当然是质量如何？它可能会更快，但你进行的去噪步骤越多，文本就会变得越好。人们正在努力弄清楚，在用更少的计算量提供相同质量方面，这是否是自回归模型的一个可行替代方案。

[02:31:46](https://www.youtube.com/watch?v=EV7WhVT270Q&t=9106s) Right now, there are papers that suggest if you want to get the same quality, you have to crank up the de-noising steps and then you end up spending the same compute you would spend on an autoregressive model. The other downside is that while it’s parallel, some tasks are not. For reasoning tasks or tool use where you have to ask a code interpreter to give you an intermediate result, it is kind of tricky with diffusion models. So there are some hybrids. But the main idea is how can we parallelize it. It’s an interesting avenue. I think right now there are mostly research models out there, like LaMDA and some other ones.

> **译**：目前，有一些论文表明，如果你想获得相同的质量，就必须调高去噪步数，最终你花费的计算量和自回归模型所花费的计算量是一样的。另一个缺点是，虽然它是并行的，但某些任务并非如此。对于推理任务或需要请求代码解释器给你中间结果的工具使用任务，用扩散模型处理起来就有点棘手。所以有一些混合方法。但核心想法是如何将其并行化。这是一个有趣的途径。我认为目前市面上大多是研究模型，比如 LaMDA 以及其他一些模型。

[02:32:24](https://www.youtube.com/watch?v=EV7WhVT270Q&t=9144s) I saw some by startups, some deployed models, but there is no big diffusion model at scale yet on the level of Gemini or ChatGPT. But there was an announcement by Google where they said they are launching Gemini Diffusion, and they put it into context of their Nano 2 model. They said for the same quality on most benchmarks, we can generate things much faster. I don’t think the text diffusion model is going to replace autoregressive LLMs, but it will be something for quick, cheap, at-scale tasks. Maybe the free tier in the future will be something like that.

> **译**：我看到了一些初创公司推出的模型，也有一些已部署的模型，但目前还没有达到 Gemini 或 ChatGPT 级别的大规模扩散模型。不过谷歌曾发布过一则公告，称他们正在推出 Gemini Diffusion，并将其置于其 Nano 2 模型的背景下。他们表示，在大多数基准测试中，以相同的质量，我们可以生成得更快。我不认为文本扩散模型会取代自回归 LLM，但它将适用于快速、廉价、大规模的任务。也许未来的免费层级就会是这样的东西。

**Nathan Lambert** [02:33:04](https://www.youtube.com/watch?v=EV7WhVT270Q&t=9184s)：I think there are a couple of examples where it’s actually started to be used. To paint an example of why this is so much better: when a model like GPT-5 takes time to respond, it’s generating one token at a time. This diffusion idea is essentially generating all of those tokens in the completion in one batch, which is why it could be way faster.

> **译**：Nathan Lambert：我认为有几个例子表明它实际上已经开始被应用了。举个例子来解释为什么这好得多：当像 GPT-5 这样的模型需要时间响应时，它是一次生成一个 token。而这个 diffusion 的想法本质上是在一个批次中生成补全中的所有 token，这就是为什么它可以快得多。

[02:33:27](https://www.youtube.com/watch?v=EV7WhVT270Q&t=9207s) The startups I’m hearing are code startups where you have a codebase and somebody is effectively vibe coding. They say, “Make this change,” and a code diff is essentially a huge reply from the model. It doesn’t have to have that much external context, and you can get it really fast by using these diffusion models. They use text diffusion to generate really long diffs because doing it with an autoregressive model would take minutes, and that time causes a lot of churn for a user-facing product. Every second, you lose users. So I think that it’s going to be this thing where it’s going to-

> **译**：我听说的一些初创公司是代码初创公司，你拥有一个代码库，有人基本上在进行“氛围编程（vibe coding）”。他们说：“做出这个修改”，而代码 diff（差异）本质上是来自模型的巨大回复。它不需要那么多的外部上下文，并且通过使用这些扩散模型，你可以非常快地得到它。他们使用文本 diffusion 来生成非常长的 diff，因为如果用自回归模型来做这件事情需要几分钟，而这种延迟对于面向用户的产品来说会导致大量的用户流失。每一秒钟，你都在失去用户。所以我认为它会朝着这个方向发展——

[02:34:02](https://www.youtube.com/watch?v=EV7WhVT270Q&t=9242s) -grow and have some applications, but I actually thought that different types of models were going to be used for different things sooner than they have been. I think the tool use point is the one that’s stopping them from being most general purpose because, with something like Claude Code or ChatGPT with search, the autoregressive chain is interrupted with an external tool, and I don’t know how to do that with the diffusion setup.

> **译**：不断发展并拥有一些应用场景，但我原本以为不同类型的模型会比现在更快地被应用于不同的事情。我认为工具使用（tool use）这一点是阻止它们成为最通用目的模型的关键，因为对于像 Claude Code 或带有搜索功能的 ChatGPT 这样，自回归链会被外部工具打断，而我不知道如何在 diffusion 架构中做到这一点。

## Tool use

**Lex Fridman** [02:34:28](https://www.youtube.com/watch?v=EV7WhVT270Q&t=9268s)：So what’s the future of tool use this year and in the coming years? Do you think there’s going to be a lot of developments there, and how that’s integrated into the entire stack?

> **译**：莱克斯·弗里德曼：那么今年以及未来几年，工具使用的未来会怎样？你认为那方面会有很多发展吗，以及它将如何集成到整个技术栈中？

**Sebastian Raschka** [02:34:37](https://www.youtube.com/watch?v=EV7WhVT270Q&t=9277s)：I do think right now it’s mostly on the proprietary LLM side, but we will see more of that in open-source tooling. It is a huge unlock because then you can really outsource certain tasks from just memorization to actual computation—you know, instead of having the LLM memorize what is 23 plus 5, just use a calculator.

> **译**：塞巴斯蒂安·拉斯施卡：我确实认为目前这主要发生在闭源大模型这一侧，但我们将在开源工具中看到更多此类进展。这是一个巨大的突破，因为这样你就可以真正把某些任务从单纯的死记硬背外包给实际的计算——你知道的，与其让大模型去记 23 加 5 等于多少，不如直接用计算器。

**Lex Fridman** [02:34:58](https://www.youtube.com/watch?v=EV7WhVT270Q&t=9298s)：So do you think that can help solve hallucinations?

> **译**：莱克斯·弗里德曼：那你认为这能帮助解决幻觉问题吗？

**Sebastian Raschka** [02:35:01](https://www.youtube.com/watch?v=EV7WhVT270Q&t=9301s)：Not solve it, but reduce it. Still, the LLM needs to know when to ask for a tool call. And second, it doesn’t mean the internet is always correct. You can do a web search for who won the World Cup in 1998, but it still needs to find the right website and get the right information. You can still go to the incorrect website and get incorrect information. I don’t think it will fully solve it, but it is improving. There was another cool paper earlier this year—I think it was December 31st, so not technically 2026, but close—on the recursive language model.

> **译**：塞巴斯蒂安·拉斯施卡：不是解决，而是减少。不过，大模型仍然需要知道什么时候该发起工具调用。其次，这并不意味着互联网永远是正确的。你可以通过网页搜索来查谁赢得了 1998 年世界杯，但它仍然需要找到正确的网站并获取正确的信息。你依然可能访问错误的网站并获取错误的信息。我认为它不会完全解决幻觉，但它确实在不断改进。今年早些时候还有另一篇很酷的论文——我想那是 12 月 31 日，严格来说不算 2026 年，但也差不多了——关于递归语言模型的。

[02:35:43](https://www.youtube.com/watch?v=EV7WhVT270Q&t=9343s) That’s a cool idea to take this even a bit further. Nathan, you mentioned earlier it’s harder to do cool research in academia because of the compute budget. If I recall correctly, they did everything with GPT-5, so they didn’t even use local models. But the idea is, for a long-context task, instead of having the LLM solve all of it in one shot or in a chain, you break it down into sub-tasks. You have the LLM decide what is a good sub-task and then recursively call an LLM to solve that.

> **译**：塞巴斯蒂安·拉斯施卡：把这个想法再推进一步是一个很酷的主意。内森，你之前提到由于算力预算的限制，在学术界做很酷的研究变得更加困难。如果我没记错的话，他们是用 GPT-5 完成这一切的，甚至都没有使用本地模型。但这个想法是，对于长上下文任务，与其让大模型一次性或通过一条思维链解决所有问题，不如把它拆解成子任务。你让大模型决定什么是好的子任务，然后递归地调用大模型来解决它。

[02:36:16](https://www.youtube.com/watch?v=EV7WhVT270Q&t=9376s) And then adding tools—you know, each sub-task maybe goes to the web and gathers information, and then you pull it all together at the end. I think there’s going to be a lot of unlock using things like that where you don’t necessarily improve the LLM itself, you improve how the LLM is used and what it can use. One downside right now with tool use is you have to give the LLM permission to use tools. That will take some trust, especially if you want to unlock things like having an LLM answer emails for you, or just sort them. I don’t know if I would today give an LLM access to my emails, right? I mean, this is a huge risk.

> **译**：塞巴斯蒂安·拉斯施卡：然后再加上工具——你知道的，每个子任务可能会访问网络收集信息，最后再把它们全部汇总在一起。我认为使用诸如此类的方法会带来巨大的解锁效应，在这里你不一定非要改进大模型本身，而是改进大模型的使用方式以及它能使用什么。目前工具使用的一个缺点是，你必须授予大模型使用工具的权限。这需要一定的信任，特别是如果你想解锁诸如让大模型帮你回复电子邮件或仅仅是给它们分类之类的事情。我不知道今天我是否会把我的电子邮件访问权限交个大模型，对吧？我的意思是，这是一个巨大的风险。

**Nathan Lambert** [02:37:03](https://www.youtube.com/watch?v=EV7WhVT270Q&t=9423s)：I think there’s one last point on the tool use thing. You hinted at this, and we’ve both come at this in our own ways: open versus closed models use tools in very different ways. With open models, people go to Hugging Face and download the model, and then the person’s going to be like, “What tool do I want?” Maybe X.ai is my preferred search provider, but someone else might care for a different search startup. When you release a model, it needs to be useful for multiple tools, which is really hard because you’re making a general reasoning engine, which is actually what gpt-oss-120b is good for.

> **译**：内森·兰伯特：关于工具使用，我觉得还有最后一点。你刚才暗示了这一点，我们俩也各自以自己的方式探讨过：开源模型和闭源模型使用工具的方式截然不同。对于开源模型，人们会去 Hugging Face 下载模型，然后用户就会想：“我想要什么工具？”也许 X.ai 是我首选的搜索提供商，但其他人可能会倾向于另一家搜索初创公司。当你发布一个模型时，它需要对多种工具都有用，这真的很难，因为你正在构建一个通用推理引擎，而这实际上正是 gpt-oss-120b 所擅长的。

[02:37:36](https://www.youtube.com/watch?v=EV7WhVT270Q&t=9456s) But on the closed models, you’re deeply integrating the specific tool into your experience. I think that open models will struggle to replicate some of the things that I like to do with closed models, where you can reference a mix of public and private information. Something that I keep trying every three to six months is Codex on the web, which is just prompting a model to make an update to some GitHub repository that I have.

> **译**：内森·兰伯特：但在闭源模型上，你正在将特定的工具深度集成到你的体验中。我认为开源模型很难复制一些我喜欢在闭源模型中做的事情，在闭源模型中你可以引用公开和私有信息的混合。我每隔三到六个月就会不断尝试的一件事就是网页端的 Codex，它只是提示模型对我拥有的某个 GitHub 仓库进行更新。

[02:38:01](https://www.youtube.com/watch?v=EV7WhVT270Q&t=9481s) That set of secure cloud environment is just so nice for just sending it off to do this thing and then come back to me. This will probably help define some of the local open and closed niches. Because there was such a rush to get tool use working, the open models were on the back foot, which is kind of inevitable. There are so many resources in these frontier labs, but it will be fun when the open models solve this because it’s going to necessitate a more flexible model that might work with this recursive idea to be an orchestrator. Hopefully, necessity drives innovation there.

> **译**：内森·兰伯特：这种安全的云环境对于直接把它打发出去干活然后等它回来汇报来说，实在是太棒了。这可能会帮助界定一些本地开源和闭源的利基市场。由于此前急于让工具使用跑通，开源模型处于守势，这也是某种程度上不可避免的。这些前沿实验室拥有如此多的资源，但当开源模型解决这个问题时将会非常有趣，因为它将需要一个更灵活的模型来与这种递归理念协同工作，从而充当编排者。希望“需求催生创新”能在那里发挥作用。

## Continual learning

**Lex Fridman** [02:38:45](https://www.youtube.com/watch?v=EV7WhVT270Q&t=9525s)：So, continual learning—this is a longstanding topic and an important problem. I think that increases in importance as the cost of training models goes up. So can you explain what continual learning is and how important it might be this year and in the coming years to make progress?

> **译**：莱克斯·弗里德曼：那么，持续学习——这是一个长期存在的话题和一个重要问题。我认为随着模型训练成本的上升，它的重要性也在增加。那么你能解释一下什么是持续学习，以及今年和未来几年它对于取得进展有多重要吗？

**Nathan Lambert** [02:39:03](https://www.youtube.com/watch?v=EV7WhVT270Q&t=9543s)：This relates a lot to this kind of SF zeitgeist of: what is AGI, Artificial General Intelligence, and what is ASI, Artificial Superintelligence? What are the language models that we have today capable of doing? I think language models can solve a lot of tasks, but a key milestone for the AI community is when AI can replace any remote worker, taking in information and solving digital tasks. The limitation is that a language model will not learn from feedback the same way an employee does. If you hire an editor, they might mess up, but you will tell them, and they don’t do it again.

> **译**：内森·兰伯特：这在很大程度上与这种科幻时代精神有关：什么是 AGI（通用人工智能），什么是 ASI（超级人工智能）？我们今天拥有的大语言模型能够做到什么？我认为大语言模型可以解决许多任务，但人工智能社群的一个关键里程碑是当人工智能能够取代任何远程工作者、接收信息并解决数字任务时。局限性在于，大语言模型无法像员工那样从反馈中学习。如果你雇了一个编辑，他们可能会搞砸，但你会告诉他们，然后他们就不会再犯了。

[02:39:43](https://www.youtube.com/watch?v=EV7WhVT270Q&t=9583s) But language models don’t have this ability to modify themselves and learn very quickly. The idea is, if we are going to get to something that is a true, general adaptable intelligence that can go into any remote work scenario, it needs to be able to learn quickly from feedback and on-the-job learning. I’m personally more bullish on language models being able to just provide very good context. You can write extensive documents where you say, “I have all this information. Here are all the blog posts I’ve ever written. I like this type of writing; my voice is based on this.” But a lot of people don’t provide this to models.

> **译**：内森·兰伯特：但大语言模型没有这种自我修改和快速学习的能力。其核心思路是，如果我们想要实现一种真正通用的、可适应的智能，使其能够进入任何远程工作场景，它就需要能够从反馈和在职学习中快速学习。我个人更看好大语言模型能够提供非常通用的上下文。你可以写出长篇大论的文件，上面写着：“我有所有这些信息。这是我写过的所有博客文章。我喜欢这种类型的写作；我的语调是基于这些的。”但很多人并没有向模型提供这些。

[02:40:24](https://www.youtube.com/watch?v=EV7WhVT270Q&t=9624s) The agentic models are just starting. So it’s this kind of trade-off: do we need to update the weights of this model with this continual learning thing to make them learn fast? Or, the counterargument is we just need to provide them with more context and information, and they will have the appearance of learning fast by just having a lot of context and being very smart.

> **译**：内森·兰伯特：智能体模型才刚刚起步。所以这就面临这样一种权衡：我们是否需要通过持续学习来更新这个模型的权重以使其快速学习？或者，反过来的观点是，我们只需要为它们提供更多的上下文和信息，它们仅凭拥有大量上下文和极高的聪明才智，就会呈现出快速学习的外观。

**Lex Fridman** [02:40:43](https://www.youtube.com/watch?v=EV7WhVT270Q&t=9643s)：So we should mention the terminology here. Continual learning refers to changing the weights continuously so that the model adapts and adjusts based on the new incoming information, and does so continually, rapidly, and frequently. And then the thing you mentioned on the other side of it is generally referred to as in-context learning. As you learn stuff, there’s a huge context window. You can just keep loading it with extra information every time you prompt the system, which I think both can legitimately be seen as learning. It’s just a different place where you’re doing the learning.

> **译**：莱克斯·弗里德曼：所以我们应该在这里提一下相关术语。持续学习是指不断改变权重，以便模型根据新的输入信息进行适应和调整，并且是持续、迅速且频繁地进行。而你提到的另一侧的东西通常被称为上下文学习。当你学习东西时，有一个巨大的上下文窗口。每次提示系统时，你都可以不断向其中加载额外的信息，我认为这两者都可以合情合理地被视为学习。只是你进行学习的地点不同罢了。

**Sebastian Raschka** [02:41:24](https://www.youtube.com/watch?v=EV7WhVT270Q&t=9684s)：I think, to be honest with you, continual learning—the updating of weights—we already have that in different flavors. I think the distinction here is: do you do that on a personalized custom model for each person, or do you do it on a global model scale? And I think we have that already with going from GPT-5 to 5.1 and 5.2. It’s maybe not immediate, but it is like a quick curated update where there was feedback by the community on things they couldn’t do. They updated the weights, released the next model, and so forth. So it is kind of a flavor of that. Another even finer-grained example is RLVR; you run it, it updates.

> **译**：塞巴斯蒂安·拉斯施卡：老实说，我认为持续学习——即权重的更新——我们已经以不同的形式拥有了。我认为这里的区别在于：你是为每个人定制个性化模型来做到这一点，还是在全球模型规模上做到这一点？我认为从 GPT-5 到 5.1 和 5.2 的过渡中，我们已经有了这一点。它也许不是即时的，但它就像是一个快速的、精选的更新，社区针对他们做不到的事情提供了反馈。他们更新了权重，发布了下一个模型，诸如此类。所以这可以说是其中的一种形式。另一个更细粒度的例子是 RLVR；你运行它，它就会更新。

[02:42:08](https://www.youtube.com/watch?v=EV7WhVT270Q&t=9728s) The problem is you can’t just do that for each person because it would be too expensive to update the weights for each person. Even at OpenAI scale, building the data centers, it would be too expensive. I think that is only feasible once you have something on the device where the cost is on the consumer. Like what Apple tried to do with the Apple Intelligence models, putting them on the phone so they learn from the experience.

> **译**：塞巴斯蒂安·拉斯施卡：问题在于，你不能只为每个人都这样做，因为为每个人更新权重的成本太高了。即使在 OpenAI 的规模下，建设数据中心，这也太昂贵了。我认为这只有在设备端拥有某种东西、且成本由消费者承担时才是可行的。就像苹果公司对 Apple Intelligence 模型尝试的那样，将它们放在手机上，以便它们从经验中学习。

**Lex Fridman** [02:42:33](https://www.youtube.com/watch?v=EV7WhVT270Q&t=9753s)：A bit of a related topic, but this kind of—maybe anthropomorphized term—memory. What are different ideas of the mechanism of how to add memory to these systems as you’re increasingly seeing? Especially personalized memory?

> **译**：Lex Fridman：一个稍微相关的话题，就是这种——也许带有人格化色彩的词汇——“记忆”。随着你们越来越多的见证，关于如何为这些系统添加记忆的机制，目前都有哪些不同的构想？尤其是个性化记忆？

**Sebastian Raschka** [02:42:49](https://www.youtube.com/watch?v=EV7WhVT270Q&t=9769s)：Right now, it’s mostly like context—stuffing things into the context and then just recalling that. But again, it’s expensive because even if you cache it, you spend tokens on that. And the second one is you can only do so much. I think it’s more like a preference or style. A lot of people do that when they solve math problems. You can add previous knowledge, but you also give it certain preference prompts, like “do what I preferred last time.” But it doesn’t unlock new capabilities. For that, one thing people still use is LoRA adapters.

> **译**：Sebastian Raschka：目前，它主要还是类似于上下文——把各种内容塞进上下文中，然后再进行召回。但话说回来，这成本很高，因为即使你做了缓存，也依然要在上面消耗 Token。第二点是，这种做法的能力是有限的。我觉得这更多像是偏好或风格问题。很多人在解决数学问题时会这么做。你可以加入先前的知识，但也可以给它设定一些偏好提示词，比如“照我上次喜欢的方式来”。但这并不会解锁新的能力。要想实现这一点，人们目前仍在使用的手段之一就是 LoRA 适配器。

[02:43:32](https://www.youtube.com/watch?v=EV7WhVT270Q&t=9812s) These are basically, instead of updating the whole weight matrix, two smaller weight matrices that you have in parallel or overlays, like the delta. But you can do that to some extent, and then again, it is economics. There were also papers showing, for example, LoRA learns less but forgets less. There’s no free lunch. If you want to learn more, you need to use more weights, but it gets more expensive. And then if you learn more, you forget more; you have to find that Goldilocks zone.

> **译**：它们基本上不是去更新整个权重矩阵，而是通过并行存在或叠加的两个较小权重矩阵（类似于 Delta 增量）来完成。但你只能在一定程度上这样做，归根结底这还是经济学问题。也有论文表明，例如，LoRA 学得少但忘得也少。世上没有免费的午餐。如果你想学到更多，就需要使用更多权重，但这会变得更贵；而如果你学得更多，遗忘也就越多，你必须在其中找到那个“黄金平衡点”。

## Long context

**Lex Fridman** [02:44:04](https://www.youtube.com/watch?v=EV7WhVT270Q&t=9844s)：We haven’t really mentioned it much, but implied in this discussion is context length as well. Is there a lot of innovations that’s possible there?

> **译**：Lex Fridman：我们之前其实没怎么提及，但这次讨论中潜含的一个话题也是上下文长度。在这方面，还有可能实现大量的创新吗？

**Nathan Lambert** [02:44:13](https://www.youtube.com/watch?v=EV7WhVT270Q&t=9853s)：I think the colloquially accepted thing is that it’s a compute and data problem. Sometimes there are small architecture things, like attention variants. We talked about hybrid attention models, which is essentially if you have what looks like a state space model within your transformer. Those are better suited because you have to spend less compute to model the furthest along token. But those aren’t free because they have to be accompanied by a lot of compute or the right data. How many sequences of 100,000 tokens do you have in the world, and where do you get these? It just ends up being pretty expensive to scale them.

> **译**：Nathan Lambert：我认为大家普遍公认的看法是，这是一个计算和数据问题。有时会有一些微小的架构调整，比如注意力机制的变体。我们谈到过混合注意力模型，这本质上就是如果在你的 Transformer 内部包含一个类似于状态空间模型（SSM）的东西。它们更合适，因为你建模最远端的 Token 所需消耗的计算量更少。但天下没有免费的午餐，它们必须伴随着大量的计算或合适的数据。在这个世界上，你究竟有多少个长度达 10 万个 Token 的序列，又该从哪里去获取它们呢？将这些模型规模化，最终结果往往是非常昂贵的。

[02:44:56](https://www.youtube.com/watch?v=EV7WhVT270Q&t=9896s) So we’ve gotten pretty quickly to a million tokens of input context length. And I would expect it to keep increasing and get to 2 million or 5 million this year, but I don’t expect it to go to, like, 100 million. That would be a true breakthrough, and I think those breakthroughs are possible. I think of the continual learning thing as a research problem where there could be a breakthrough that makes transformers work way better at this and it’s cheap. These things could happen with so much scientific attention. Но turning the crank, it’ll be consistent increases over time.

> **译**：所以我们很快就达到了 100 万个 Token 的输入上下文长度。我预计它会继续增加，在今年达到 200 万或 500 万，但我预计不会达到诸如 1.05 亿（原文 100 million）这样的量级。那将是真正的突破，而且我认为这种突破是可能的。我认为持续学习是一个研究课题，在这方面可能会出现一种突破，让 Transformer 在这方面做得好得多而且成本低廉。在如此巨大的科研关注度下，这些事情是有可能发生的。不过就常规推进（turning the crank）而言，它会随着时间的推移保持持续的增长。

**Sebastian Raschka** [02:45:27](https://www.youtube.com/watch?v=EV7WhVT270Q&t=9927s)：I think also looking at the extremes, there’s no free lunch. One extreme to make it cheap is to have, let’s say, an RNN that has a single state where you save everything from the previous stuff. It’s a specific fixed-size thing, so you never really grow the memory. You are stuffing everything into one state, but then the longer the context gets, the more information you forget because you can’t compress everything into one state. Then on the other hand, you have the transformers, which try to remember every token. That is great if you want to look up specific information, but very expensive because you have the KV cache and the dot product that grow.

> **译**：Sebastian Raschka：我想如果看看两个极端，同样也是没有免费午餐的。为了降低成本的一个极端做法是，比方说，采用一个只有一个状态的 RNN，把之前的所有内容都保存在这个单一状态中。这是一个特定固定大小的东西，所以你的记忆容量实际上从未真正增长。你把所有东西都塞进了一个状态里，但上下文越长，你忘记的信息就越多，因为你无法把一切都压缩到一个状态中。另一方面，你拥有 Transformer，它们试图记住每一个 Token。如果你想查找特定的信息，这非常棒，但由于存在不断增长的 KV 缓存和点积运算，其成本也非常高昂。

[02:46:06](https://www.youtube.com/watch?v=EV7WhVT270Q&t=9966s) But then, like you said, the Mamba layers kind of have the same problem. Like an RNN, you try to compress everything into one state, and you’re a bit more selective there. I think it’s like this Goldilocks zone again with NVIDIA Nemotron 3; they found a good ratio of how many attention layers you need for the global information where everything is accessible compared to having these compressed states. I think we will scale more by finding better ratios in that Goldilocks zone between making it cheap enough to run and making it powerful enough to be useful.

> **译**：但正如你所说，Mamba 层也存在类似的问题。就像 RNN 一样，你试图将所有东西压缩到一个状态中，并在其中更具选择性一些。我觉得这再次体现了“黄金平衡点”的概念，正如 NVIDIA Nemotron 3 那样；他们找到了一种很好的比例：为了获取所有内容都可访问的全局信息，你需要多少层注意力层，相较于拥有这些压缩状态而言。我认为，我们将通过在“运行成本足够低廉”与“功能强大到足以实用”之间的那个黄金平衡点中寻找更好的比例，来进一步实现规模扩展。

[02:46:43](https://www.youtube.com/watch?v=EV7WhVT270Q&t=10003s) And one more plug here: the recursive language model paper is one of the papers that tries to address the long context thing. What they found is, essentially, instead of stuffing everything into this long context, if you break it up into multiple smaller tasks, you save memory and can actually get better accuracy than having the LLM try everything all at once. It’s a new paradigm; we will see if there are other flavors of that. I think we will still make improvement on long context, but like Nathan said, the problem is for pre-training itself, we don’t have as many long-context documents as other documents. So it’s harder to study basically how LMs behave on that level.

> **译**：在这里再插播一个例子：递归语言模型（recursive language model）这篇论文是尝试解决长上下文问题的论文之一。他们的发现本质上是：与其把所有东西都塞进这个长上下文中，不如把它拆分成多个较小的任务，这样既能节省内存，实际上还能获得比让大模型（LLM）一次性尝试所有东西更好的准确率。这是一种新范式；我们会拭目以待是否会出现其他变体。我认为我们仍会在长上下文上取得进展，但正如 Nathan 所说，问题在于在预训练阶段本身，我们并没有像其他文档那样多的长上下文文档。因此，研究语言模型（LMs）在该层面上的行为基本上会更加困难。

**Nathan Lambert** [02:47:31](https://www.youtube.com/watch?v=EV7WhVT270Q&t=10051s)：There are some rules of thumb where, essentially, you pre-train a language model—like OLMo, we pre-trained at an 8K context length and then extended to 32K with training. There’s a rule of thumb where doubling the training context length takes about 2X compute, and then you can normally 2 to 4X the context length again. I think a lot of it ends up being compute-bound at pre-training. Everyone talks about this big increase in compute for the top labs this year, and that should reflect in some longer context windows.

> **译**：Nathan Lambert：有一些经验法则：本质上，当你预训练一个语言模型时——比如 OLMo，我们最初在 8K 上下文长度下进行预训练，然后通过训练扩展到 32K。有一个经验法则是，将训练上下文长度翻倍大约需要 2 倍的计算量，然后你通常可以再次将上下文长度扩大 2 到 4 倍。我认为很大程度上这在预训练阶段最终会受到计算能力的限制。每个人都在谈论今年顶尖实验室计算能力的巨大增长，这应该会体现在更长的上下文窗口上。

[02:48:02](https://www.youtube.com/watch?v=EV7WhVT270Q&t=10082s) But I think on the post-training side, there’s some more interesting things. As we have agents, the agents are going to manage this context on their own. Now people who use Claude Code a lot dread the compaction, which is when Claude takes its entire 100,000 tokens of work and compacts it into a bulleted list. But what the next models will do—I’m sure people are already working on this—is the model can control when it compacts and how. So you can essentially train your RL algorithm where compaction is an action,

> **译**：但我认为在后训练阶段，有一些更有趣的事情。随着我们拥有了 Agent（智能体），Agent 将会自行管理这个上下文。现在经常使用 Claude Code 的人往往对“精简压缩（compaction）”感到头疼，也就是 Claude 将其全部 100,000 个 Token 的工作内容压缩成一个带项目符号的列表。但下一代模型将会做的是——我确信人们已经在为此努力了——模型可以自主控制何时进行压缩以及如何压缩。因此，你基本上可以训练你的强化学习（RL）算法，将“压缩”作为一个动作，

[02:48:30](https://www.youtube.com/watch?v=EV7WhVT270Q&t=10110s) where it shortens the history. Then the problem formulation will be, “I want to keep the maximum evaluation scores while the model compacts its history to the minimum length.” Because then you have the minimum amount of tokens that you need to do this kind of compounding auto-regressive prediction. There are actually pretty nice problem setups in this where these agentic models learn to use their context in a different way than just plowing forward.

> **译**：在这个动作中它会缩短历史记录。那么问题设定就会变成：“我希望在模型将历史记录压缩到最短长度的同时，保持最高的评估分数。”因为这样一来，你在进行这种复合自回归预测时所需的 Token 数量就是最少的。这里实际上有一些非常精妙的问题设定，使得这些具智能体特性的模型学会了以不同于单纯一路向前推进的方式来使用它们的上下文。

**Sebastian Raschka** [02:48:56](https://www.youtube.com/watch?v=EV7WhVT270Q&t=10136s)：One interesting recent example would be DeepSeek-V3.2, where they had a sparse attention mechanism with a very efficient, small, lightweight indexer. Instead of attending to all the tokens, it selects which tokens I actually need. It almost comes back to the original idea of attention where you are selective, but attention is always on; you have maybe zero weight on some of them, but you use them all. But they are even more like, “Okay, let’s just mask that out or not even do that.” And even with sliding window attention in OLMo, that is also kind of like that idea. You have that rolling window where you keep it fixed, because you don’t need everything all the time.

> **译**：Sebastian Raschka：最近一个有趣的例子是 DeepSeek-V3.2，它们采用了一种带有非常高效、小巧且轻量级索引器的稀疏注意力机制。它不再关注所有的 Token，而是选择我实际需要的 Token。这几乎回到了最初注意力机制的想法：你有选择性，但注意力始终是开启的；你可能对其中某些 Token 的权重设为零，但你依然把它们都用上了。然而它们更倾向于：“好吧，让我们直接把那个掩码（mask）掉，甚至不去做它。”即使是 OLMo 中的滑动窗口注意力（sliding window attention），其实也是这种思路。你拥有那个保持固定的滚动窗口，因为你并不需要随时随地使用所有信息。

[02:49:34](https://www.youtube.com/watch?v=EV7WhVT270Q&t=10174s) Occasionally, in some layers you might, but it’s wasteful. But right now, I think if you use everything, you’re on the safe side; it gives you the best bang for the buck because you never miss information. And right now, I think this year will also be the year of figuring out, like you said, how to be smarter about that. Right now people want to have the next state-of-the-art, and the state-of-the-art happens to be the brute force, expensive thing. Once you have that, like you said, you want to keep that accuracy but see how we can do that cheaper now using tricks.

> **译**：偶尔在某些层中你可能会需要，但那样做是浪费的。不过就目前而言，我认为如果你把所有东西都用上，那就会处于安全的一端；这能让你获得最具性价比的效果，因为你绝不会遗漏信息。而且眼下，正如你所说，今年也将是弄清楚如何在此事上变得更聪明的一年。现在人们都想要获取下一代的 SOTA（最先进技术），而 SOTA 往往恰好是那种简单粗暴且昂贵的东西。一旦你拥有了这一点，正如你所说，你就会希望保持这种准确率，同时看看现在如何通过各种技巧来以更低的成本实现它。

**Nathan Lambert** [02:50:07](https://www.youtube.com/watch?v=EV7WhVT270Q&t=10207s)：Yeah, all this scaling thing. Like the reason we get the Claude 4.5 Sonnet model first is because you can train it faster and you’re not hitting these compute walls as soon. They can just try a lot more things and get the model out faster, even though the bigger model is actually better.

> **译**：Nathan Lambert：是的，所有这些 Scaling（规模化）的事情。比如我们首先推出 Claude 4.5 Sonnet 模型的原因，是因为你可以更快地训练它，而且不会那么快撞上计算能力的墙。他们可以尝试更多的事情并更快地推出模型，尽管更大的模型实际上更好。

## Robotics

**Sebastian Raschka** [02:50:22](https://www.youtube.com/watch?v=EV7WhVT270Q&t=10222s)：I think we should say that there’s a lot of exciting stuff going on in the AI space. My mind has recently been really focused on robotics, so today we almost entirely didn’t talk about robotics. There’s a lot of stuff on image generation and video generation. I think it’s fair to say that the most exciting research work in terms of intensity and fervor is in the LLM space, which is why I think it’s justified for us to focus on the LLMs we’re discussing. But it’d be nice to bring in certain things that might be useful. For example, world models—there’s growing excitement about that. Do you think there will be any use in this coming year for world models in the LLM space?

> **译**：Sebastian Raschka：我认为我们应该说，AI 领域正在发生很多令人兴奋的事情。我最近的精力主要集中在机器人学上，所以今天我们几乎完全没有谈论机器人学。图像生成和视频生成领域有很多进展。我认为可以公平地说，在研究工作方面，最令人兴奋、投入度和热情最高的是大语言模型（LLM）领域，这也是为什么我认为我们把重点放在正在讨论的 LLM 上是理所应当的。但如果能引入某些可能有用的小东西也会很好。例如世界模型——人们对这方面的兴趣正在日益增长。你认为在即将到来的一年里，世界模型在 LLM 领域会有什么用处吗？

[02:51:08](https://www.youtube.com/watch?v=EV7WhVT270Q&t=10268s) Also with LLMs, what’s an interesting thing here is I think if we unlock more LLM capabilities, it also automatically unlocks all the other fields because it makes progress faster. Because, you know, a lot of researchers and engineers use LLMs for coding. So even if they work on robotics, if you optimize these LLMs that help with coding, it pays off. But then yes, world models are interesting. It’s basically where you have the model run a simulation of the world—like a little toy version of the real thing—which can unlock capabilities like data the LLM is not aware of. It can simulate things. I think LLMs happen to work well by pre-training and doing next-token prediction, but we could do this in a more sophisticated way.

> **译**：对于 LLM 来说，这里有趣的一点是，我认为如果我们解锁更多 LLM 的能力，它也会自动解锁所有其他领域，因为它使进展速度加快了。因为，你知道的，许多研究人员和工程师都在用 LLM 进行编程。因此，即使他们从事机器人学研究，如果你优化这些有助于编程的 LLM，也是会有回报的。然后，是的，世界模型很有趣。这基本上是让模型运行对世界的模拟——就像真实事物的微缩玩具版本——这可以解锁一些 LLM 本身并不知道的数据能力。它可以模拟各种事物。我认为 LLM 恰好通过预训练和执行下一个 Token 预测（next-token prediction）运作得很好，但我们可以用更复杂的方式来做到这一点。

[02:52:05](https://www.youtube.com/watch?v=EV7WhVT270Q&t=10325s) There was a paper, I think by Meta, called “Coder World Models.” They basically apply the concept of world models to LLMs where, instead of just having next-token prediction and verifiable rewards checking the answer correctness, they also make sure the intermediate variables are correct. The model is basically learning a code environment. I think this makes a lot of sense; it’s just expensive to do. But it is making things more sophisticated by modeling the whole process, not just the result, and that can add more value.

> **译**：有一篇论文，我想是 Meta 公司的，叫做“编码器世界模型”（Coder World Models）。他们基本上将世界模型的概念应用到了 LLM 中，在那里，除了仅仅进行下一个 Token 预测和通过可验证奖励来检查答案正确性之外，他们还确保中间变量也是正确的。该模型基本上是在学习一个代码环境。我认为这非常合理，只是做起来成本很高。但它通过对整个过程（而不仅仅是结果）进行建模，使事情变得更加复杂，这可以带来更多价值。

[02:52:51](https://www.youtube.com/watch?v=EV7WhVT270Q&t=10371s) I remember when I was a grad student, there’s a competition called CASP where they do protein structure prediction. They predict the structure of a protein that is not solved yet. In a sense, this is actually great, and I think we need something like that for LLMs also, where you do the benchmark but no one knows the solution until someone reveals it after the fact. When AlphaFold came out, it crushed this benchmark. I mean there were multiple iterations, but I remember the first one explicitly modeled the physical interactions and the physics of the molecule.

> **译**：我记得当我还是研究生时，有一个名为 CASP 的比赛，他们进行蛋白质结构预测。他们预测尚未被解析出来的蛋白质结构。从某种意义上说，这其实很棒，而且我认为我们对 LLM 也需要类似的东西，即进行基准测试，但在有人事后揭晓之前，谁也不知道解决方案是什么。当 AlphaFold 问世时，它粉碎了这个基准。我的意思是，虽然有多个迭代版本，但我记得第一个版本明确地对分子间的物理相互作用和物理学进行了建模。

[02:53:34](https://www.youtube.com/watch?v=EV7WhVT270Q&t=10414s) Also, things like impossible angles. Then in the next version, I think they got rid of this and just used brute force, scaling it up. I think with LLMs, we are currently in this brute-force scaling because it just happens to work, but I do think at some point it might make sense to bring back this approach. I think with world models, that might be actually quite cool. And of course, for robotics, that is completely related to LLMs.

> **译**：还有像不可能的角度之类的事情。然后在下一个版本中，我想他们摆脱了这一点，只是使用了暴力破解，将其规模化扩大。我认为对于 LLM，我们目前正处于这种暴力缩放（brute-force scaling）阶段，因为这恰好管用，但我确实认为在某个时候，重新引入这种方法可能是合情合理的。我认为对于世界模型来说，这实际上可能相当酷。当然，对于机器人学来说，这与 LLM 是完全相关的。

**Lex Fridman** [02:54:03](https://www.youtube.com/watch?v=EV7WhVT270Q&t=10443s)：Yeah, and robotics is very explicit. There’s the problem of locomotion or manipulation. Locomotion is much more solved, especially in the learning domain. But there’s a lot of value, just like with the initial protein folding systems… …Bringing in the traditional model-based methods. So it’s unlikely that you can just learn the manipulation or the whole-body local manipulation problem end-to-end. That’s the dream. But then you realize when you look at the magic of the human hand… …And the complexity of the real world, you realize it’s really hard to learn this all the way through- …the way I guess AlphaFold 2 didn’t.

> **译**：Lex Fridman：是的，而且机器人学非常明确。存在着运动控制（locomotion）或操作（manipulation）的问题。运动控制解决得要得多，特别是在学习领域。但正如最初的蛋白质系统一样，这里面有很大的价值……引入传统的基于模型的方法。因此，你不太可能通过端到端的方式直接学会操作或全身抓取操作问题。那是梦想。但当你意识到人类手指的神奇之处……以及现实世界的复杂性时，你就会意识到，要一路通过端到端来学会这一切真的是难上加难——我想 AlphaFold 2 当年也没有完全做到这一点。

**Nathan Lambert** [02:54:40](https://www.youtube.com/watch?v=EV7WhVT270Q&t=10480s)：I’m excited about the robotic learning space. I think it’s collectively getting supercharged by all the excitement and investment in language models generally. The infrastructure for training transformers, which is a general modeling thing, is becoming world-class industrial tooling. Wherever there was a limitation for robotics, it’s just way better now. There’s way more compute. They take these language models and use them as central units where you can do interesting explorative work around something that already works. And then I see it emerging as, kind of like we talked about, Hugging Face transformers and Hugging Face.

> **译**：Nathan Lambert：我对机器人学习领域感到很兴奋。我认为它正总体上被普遍针对语言模型的兴奋情绪和投资所超级充能。用于训练 Transformer 的基础设施（这是一种通用的建模技术）正在成为世界级的工业工具。无论过去机器人学存在什么局限性，现在都好得多了。算力丰富得多。他们将这些语言模型作为核心单元，围绕一个已经行之有效的东西开展有趣的探索性工作。然后我看到它正在涌现出来，有点像我们谈到的 Hugging Face transformers 和 Hugging Face 平台。

[02:55:19](https://www.youtube.com/watch?v=EV7WhVT270Q&t=10519s) I think when I was at Hugging Face, I was trying to get this to happen, but it was too early. These open robotic models on Hugging Face enable people to contribute data and fine-tune them. I think we’re much closer now that the investment in robotics and self-driving cars is related and enables this. Once you get to the point where you have this sort of ecosystem, someone can download a robotics model and fine-tune it to their robot or share datasets across the world. There’s some work in this area like RTX from a few years ago where people are starting to do that. But once they have this ecosystem, it’ll look very different. And then this whole post-ChatGPT boom is putting more resources into that, which I think is a very good area for doing research.

> **译**：我想当我还在 Hugging Face 时，我曾试图推动这一点，但当时还为时过早。Hugging Face 上的这些开源机器人模型使人们能够贡献数据并对其进行微调。我认为我们现在离这个目标更近了，因为机器人学和自动驾驶汽车领域的投资是相关联的，并且推动了这一进程。一旦你达到了拥有这种生态系统的程度，某人就可以下载一个机器人模型，并将其微调到自己的机器人上，或者在世界各地共享数据集。这方面有一些工作，比如几年前的 RTX，人们开始这样做了。但一旦他们拥有了这个生态系统，情况就会大不相同。随后，ChatGPT 之后的这一整波热潮正在为该领域投入更多资源，我认为这是一个非常好的研究领域。

**Lex Fridman** [02:56:02](https://www.youtube.com/watch?v=EV7WhVT270Q&t=10562s)：This is also resulting in much better, more accurate, more realistic simulators being built, closing this sim-to-real gap in the robotic space. But you know, you mentioned a lot of excitement and investment. The downside of that, which happens in hype cycles—I personally believe, and most robotics people believe—is that robotics is not going to be solved on the timescale being implicitly or explicitly promised. So what happens when all these robotics companies spring up and then they don’t have a product that works? Then there’s going to be this crash of excitement, which is nerve-wracking. Hopefully something else will swoop in so that the continued development of some of these ideas keeps going.

> **译**：Lex Fridman：这也带来了更好、更精确、更逼真的模拟器的构建，从而缩小了机器人领域的“仿真到现实”（sim-to-real）差距。但你知道的，你提到了大量的兴奋和投资。这其中的负面影响（在炒作周期中经常发生）是——我个人认为，大多数机器人学界人士也认为——机器人学并不会在被暗中或明示承诺的时间表内得到解决。那么，当所有这些机器人公司如雨后春笋般涌现，却又没有一个能正常运作的产品时，会发生什么呢？随之而来的将是兴奋情绪的崩塌，这令人焦虑不安。希望会有其他东西迅速介入，以便其中一些理念得以继续发展。

**Sebastian Raschka** [02:56:53](https://www.youtube.com/watch?v=EV7WhVT270Q&t=10613s)：I think it’s also related to the continual learning issue. The real world is so complex, whereas with LLMs, you don’t really need to have something learn for the user because there are a lot of things everyone has to do—everyone maybe wants to fix their grammar in their email or code. It’s more constrained, so you can prepare the model for that. But preparing a robot for the real world is harder. You have robotic foundation models, and you can learn things like grasping, but every house is different. It’s so different that the robot would have to learn on the job, essentially. And I think that is the bottleneck right now: customizing it on the fly.

> **译**：Sebastian Raschka：我认为这还与持续学习（continual learning）的问题有关。现实世界是如此复杂，而对于 LLM，你实际上并不需要让某种东西专门为某个特定用户去学习，因为每个人要做的事情有很多重合之处——大家可能都想修正电子邮件中的语法或编写代码。它的约束更多，所以你可以为此预先准备好模型。但为现实世界准备一个机器人要困难得多。你拥有机器人基础模型，你可以学习抓取等技能，但每个家庭都是不同的。它是如此不同，以至于机器人基本上必须在工作中现学现卖（learn on the job）。我认为这正是目前的瓶颈所在：即时定制（customizing it on the fly）。

**Lex Fridman** [02:57:42](https://www.youtube.com/watch?v=EV7WhVT270Q&t=10662s)：I don’t think I can possibly understate the importance of the thing that doesn’t get talked about almost at all by robotics folks or anyone, and that is safety. All the interesting complexities we talk about regarding learning, all the failure modes and failure cases—everything we’ve been talking about with LLMs where sometimes it fails in interesting ways—all of that is fun and games in the LLM space. In the robotic space, in people’s homes, across millions of minutes and billions of interactions, you really are almost allowed to fail never. When you have embodied systems put out there in the real world, you just have to solve so many problems you never thought you’d have to solve when you’re just thinking about the general robot learning problem.

> **译**：Lex Fridman：我想我怎么强调安全这个几乎被机器人界或任何人几乎完全不谈论的话题的重要性都不为过。我们谈论的关于学习的所有有趣复杂性、所有的失效模式和失败案例——我们一直在 LLM 领域谈论的那些有时它会以有趣的方式失败的情况——在 LLM 领域里都只是好玩的游戏。但在机器人领域，在人们的家中，历经数百万分钟和数十亿次的交互，你真的几乎绝不允许失败。当把具身系统（embodied systems）放到真实世界中时，你必须解决许多在仅仅考虑通用机器人学习问题时做梦也想不到的问题。

**Nathan Lambert** [02:58:32](https://www.youtube.com/watch?v=EV7WhVT270Q&t=10712s)：I’m so bearish on in-home learned robots for consumer purchase. I’m very bullish on self-driving cars, and I’m very bullish for robotic automation, like Amazon distribution— …where Amazon has built whole new distribution centers designed for robots first rather than humans. There’s a lot of excitement in AI circles about AI enabling automation—

> **译**：Nathan Lambert：对于面向消费者购买的室内学习型机器人，我非常看空（bearish）。我非常看好（bullish）自动驾驶汽车，我也非常看好机器人自动化，比如亚马逊的分销中心——亚马逊在那里建立了完全以机器人为先、而不是以为人类为先设计的全新分销中心。AI 圈子里对于 AI 推动自动化有着极高的热情——

[02:58:54](https://www.youtube.com/watch?v=EV7WhVT270Q&t=10734s) …and mass-scale manufacturing, and I do think that the path to robots doing that is more reasonable. It’s a thing that is designed and optimized to do a repetitive task that a human could conceivably do but doesn’t want to. But it’s also going to take a lot longer than people probably predict. I think the leap from the AI singularity to scaling up mass manufacturing in the US because we have a massive AI advantage is one that is troubled by a lot of political and other challenging problems.

> **译**：……以及大规模制造，而且我认为机器人实现这一目标的路径更加合理。这是一个旨在优化执行人类可以想象到、但又不想做的重复性任务的系统。但它所花的时间也可能比人们预测的要长得多。我认为，由于我们在人工智能领域拥有巨大的优势，从人工智能奇点跃升到在美国扩大规模制造，这一进程将受到许多政治和其他严峻问题的困扰。

## Timeline to AGI

<figure>
  <img src="assets/studio-2.jpg" alt="Lex Fridman Podcast #490 · 深度对谈演播室实景（Nathan Lambert / Sebastian Raschka / Lex Fridman）">
  <figcaption>现场实景：<strong>Lex Fridman Podcast #490 · 深度对谈演播室实景（Nathan Lambert / Sebastian Raschka / Lex Fridman）</strong></figcaption>
</figure>

**Lex Fridman** [02:59:31](https://www.youtube.com/watch?v=EV7WhVT270Q&t=10771s)：Let’s talk about timelines specifically: timelines to AGI or ASI. Is it fair, as a starting point, to say that nobody really agrees on the definitions of AGI and ASI?

> **译**：莱克斯·弗里德曼：让我们具体谈谈时间表：通往AGI或ASI的时间表。作为一个起点，说没有人真正对AGI和ASI的定义达成一致，这公平吗？

**Nathan Lambert** [02:59:46](https://www.youtube.com/watch?v=EV7WhVT270Q&t=10786s)：I think there’s a lot of disagreement, but I’ve been getting pushback where people say it is something that could reproduce most digital economic work. The remote worker is a fairly reasonable example. I think OpenAI’s definition is somewhat related to that—an AI that can do a certain number of economically valuable tasks—which I don’t really love as a definition, but it could be a grounding point. Language models today, while immensely powerful, are not this remote worker drop-in. There are things an AI could do that are way harder than remote work, like solving a…

> **译**：内森·兰伯特：我认为存在很多分歧，但我曾遭到反驳，人们说它是一种能够复制绝大多数数字经济工作的能力。远程工作者就是一个相当合理的例子。我认为OpenAI的定义与此有些关联——即能够执行一定数量具有经济价值任务的人工智能——虽然我并不是很喜欢这个定义，但它作为一个切入点。当今的语言模型虽然极其强大，但还不是这种可以即插即用的远程工作者。有些事情人工智能可以做到，比远程工作要难得多，比如解决一个……

[03:00:29](https://www.youtube.com/watch?v=EV7WhVT270Q&t=10829s) …finding an unexpected scientific discovery that you couldn’t even posit, which would be an example of something people call an artificial superintelligence problem. Or taking in all medical records and finding linkages across certain illnesses that people didn’t know or figuring out that some common drug can treat a niche cancer. They would say that is a superintelligence thing. So these are natural tiers. My problem is that it becomes deeply entwined with the quest for meaning in AI and these religious aspects. There are different paths you can take.

> **译**：……发现一个你甚至无法假设的意料之外的科学发现，这将是人们所说的人工智能超级智能问题的一个例子。或者吸收所有的医疗记录，找出人们并不了解的某些疾病之间的联系，或者弄清楚某种常见药物可以治疗小众癌症。他们会说这是一个超级智能级别的问题。所以这些都是天然的层级。我的问题在于，它与人工智能中对意义的追求以及这些宗教色彩紧密交织在了一起。你可以选择不同的道路。

**Lex Fridman** [03:01:06](https://www.youtube.com/watch?v=EV7WhVT270Q&t=10866s)：And I don’t even know if remote work is a good definition. I liked the originally titled AI2027 report. They focus more on code and research taste, so the target there is the superhuman coder. They have several milestone systems: superhuman coders, superhuman AI researcher, then superintelligent AI researcher, and then the full ASI. After you develop the superhuman coder, everything else follows quickly. The task is to have fully autonomous, automated coding, so any kind of coding you need to do in order to perform research is fully automated.

> **译**：莱克斯·弗里德曼：而且我甚至不知道远程工作是不是一个好定义。我喜欢最初题为《AI 2027》的报告。他们更多地关注代码和研究品味，所以那里的目标是超级人类程序员。他们有几个里程碑式的系统：超级人类程序员、超级人类AI研究员，然后是超级智能AI研究员，最后是完整的ASI。在你开发出超级人类程序员之后，其他一切都会随之迅速到来。任务是实现完全自主、自动化的编程，因此为了进行研究而需要做的任何类型的编程都是完全自动化的。

[03:01:58](https://www.youtube.com/watch?v=EV7WhVT270Q&t=10918s) From there, humans would be doing AI research together with that system, and they will quickly be able to develop a system that actually can do the research for you. That’s the idea. Initially, their prediction was 2027 or ’28, and now they’ve pushed it back by three to four years to 2031, mean prediction. My prediction is probably even beyond 2031, but at least you can think concretely about how difficult it is to fully automate programming.

> **译**：从那里开始，人类将与该系统一起进行人工智能研究，他们将能够迅速开发出一个真正能为你进行研究的系统。这就是这个想法。最初，他们的预测是2027年或2028年，现在他们将平均预测时间推迟了三到四年，到了2031年。我的预测可能甚至在2031年之后，但至少你可以具体思考完全自动化编程到底有多困难。

**Nathan Lambert** [03:02:31](https://www.youtube.com/watch?v=EV7WhVT270Q&t=10951s)：Yeah, I disagree with some of their presumptions and dynamics on how it would play out, but I think they did good work in defining concrete milestones to tell a useful story. That’s why the reach of this AI 2027 document well transcended Silicon Valley—because they told a good story and did a lot of rigorous work.

> **译**：内森·兰伯特：是的，我不同意他们的一些前提，以及关于事情将如何发展的动态看法，但我认为他们在定义具体里程碑以讲述一个有用的故事方面做得很出色。这就是为什么这份《AI 2027》文件的影响力远远超出了硅谷的原因——因为他们讲了一个好故事，并且做了大量严谨的工作。

[03:02:53](https://www.youtube.com/watch?v=EV7WhVT270Q&t=10973s) I think the camp that I fall into is that AI is so-called jagged, which will be excellent at some things and really bad at some things. I think that when they’re close to this automated software engineer, what it will be good at is traditional ML systems and front end—the model is excellent at those—but the distributed ML, the models are actually really quite bad at because there’s so little training data on doing large-scale distributed learning and things. And this is something that we already see, and I think this will just get amplified. And then it’s kind of messier in these trade-offs, and then there’s how you think AI research works and so on.

> **译**：我认为我属于这样一个阵营：人工智能是所谓的“锯齿状”的，它在某些方面非常出色，而在另一些方面则非常糟糕。我认为，当它们接近这个自动化软件工程师时，它擅长的将是传统的机器学习系统和前端——模型在这些方面非常优秀；但对于分布式机器学习，模型其实相当糟糕，因为关于做大规模分布式学习等方面的训练数据太少了。这是我们已经看到的情况，而且我认为这只会进一步放大。然后在这些权衡中情况会变得更加混乱，接着还有你如何看待人工智能研究是如何运作的等等。

**Lex Fridman** [03:03:28](https://www.youtube.com/watch?v=EV7WhVT270Q&t=11008s)：So you think basically a superhuman coder is almost unachievable meaning, because of the jagged nature of the thing, you’re just always going to have gaps in capabilities?

> **译**：莱克斯·弗里德曼：所以你认为基本上超级人类程序员几乎是无法实现的，这意味着由于这种事物的锯齿状特性，你的能力总是会存在空白？

**Nathan Lambert** [03:03:38](https://www.youtube.com/watch?v=EV7WhVT270Q&t=11018s)：I think it’s assigning completeness to something where the models are kind of superhuman at some types of code, and I think that will continue. And people are creative, so they’ll utilize these incredible abilities to fill in the weaknesses of the models and move really fast. There will always be, for a long time, this dance between the humans enabling this thing that the model can’t do, and the best AI researchers are the ones that can enable this superpower.

> **译**：内森·兰伯特：我认为这是在为某种事物赋予完备性，而模型在某些类型的代码上可以说是超级人类，我认为这种状态会持续下去。而且人类很有创造力，所以他们会利用这些不可思议的能力来弥补模型的弱点并快速前进。在很长一段时间里，这种舞蹈将永远存在：人类去促成模型做不到的事情，而最好的人工智能研究人员正是那些能够解锁这种超能力的人。

[03:04:04](https://www.youtube.com/watch?v=EV7WhVT270Q&t=11044s) And I think those lines, compared to what we already see… I think like Claude Code for building a website, you can stand up a beautiful website in a few hours or do data analysis. But the whole thing is going to keep getting better at these things, and we’ll pick up some new code skills and stuff along the way. Linking to what’s happening in big tech, this AI 2027 report leans into the singularity idea where I think research is messy and social and largely in the data in ways that AI models can’t process. But what we do have today is really powerful, and these tech companies are all collectively buying into this with tens of billions of dollars of investment. So we are going to get some much better version of ChatGPT, a much better version of Claude Code than we already have.

> **译**：我认为这些界限，与我们已经看到的相比……比如像用Claude Code构建网站，你可以在几个小时内建立一个漂亮的网站或进行数据分析。但整个事情在这些方面会不断变好，一路上我们也会掌握一些新的代码技能等。联系到科技巨头正在发生的事情，这份《AI 2027》报告倾向于奇点理念，而我认为研究是混乱的、具有社交性的，并且在很大程度上以人工智能模型无法处理的方式存在于数据中。但我们今天所拥有的是非常强大的，这些科技公司都在集体投入数百亿美元共同押注这一点。因此，我们将获得比现有版本好得多的ChatGPT，好得多的Claude Code。

[03:04:50](https://www.youtube.com/watch?v=EV7WhVT270Q&t=11090s) I think that it’s just hard to predict where that is going, but the bright clarity of that future is why some of the most powerful people in the world are putting so much money into this. And I think it’s just kind of small differences—we don’t actually know what a better version of ChatGPT is, but also can it automate AI research? I would say probably not, at least in this timeframe. Big tech is going to spend $100 billion much faster than we get an automated AI researcher that enables an AI research singularity.

> **译**：我认为很难预测它会走向何方，但那个未来的明晰光芒正是世界上一些最有权势的人投入如此多资金的原因。我认为这只是一些微小的差异——我们实际上并不知道更好版本的ChatGPT是什么样的，但它也能自动化人工智能研究吗？我想大概不会，至少在这个时间框架内。科技公司花掉1000亿美元的速度，会比我们迎来一个能促成AI研究奇点的自动化AI研究员的速度快得多。

**Lex Fridman** [03:05:22](https://www.youtube.com/watch?v=EV7WhVT270Q&t=11122s)：So you think your prediction would be, if this is even a useful milestone, more than 10 years out?

> **译**：莱克斯·弗里德曼：所以你认为你的预测会是——如果这甚至是一个有用的里程碑的话——在10年之后？

**Nathan Lambert** [03:05:30](https://www.youtube.com/watch?v=EV7WhVT270Q&t=11130s)：I would say less than that on the software side, but I think longer than that on things like research.

> **译**：内森·兰伯特：我会说在软件方面会比这短，但在像研究这样事情上我认为会更长。

**Lex Fridman** [03:05:36](https://www.youtube.com/watch?v=EV7WhVT270Q&t=11136s)：Well, let’s just for fun try to imagine a world where all software writing is fully automated. Can you imagine that world?

> **译**：莱克斯·弗里德曼：好吧，我们不妨为了好玩试着想象这样一个世界：所有软件编写都完全自动化了。你能想象那个世界吗？

**Nathan Lambert** [03:05:46](https://www.youtube.com/watch?v=EV7WhVT270Q&t=11146s)：By the end of this year, the amount of software that’ll be automated will be so high. But it’ll be things like you’re trying to train a model with RL and you need to have multiple bunches of GPUs communicating with each other. That’ll still be hard, but I think it’ll be much easier.

> **译**：内森·兰伯特：到今年年底，将要被自动化的软件数量会非常巨大。但它会是一些这样的事情：你试图用RL训练模型，并且你需要有多组GPU彼此通信。那仍然会很困难，但我认为它会容易得多。

**Lex Fridman** [03:06:02](https://www.youtube.com/watch?v=EV7WhVT270Q&t=11162s)：One of the ways to think about this, the full automation of programming, is just think of lines of useful code written—the fraction of that to the number of humans in the loop. So presumably there’ll be, for a long time, humans in the loop of software writing. It’ll just be fewer and fewer relative to the amount of code written. Right? And with the superhuman coder, I think the presumption there is the number of humans in the loop goes to zero. What does that world look like when the number of humans in the loop is in the hundreds, not in the hundreds of thousands?

> **译**：莱克斯·弗里德曼：思考这个问题的方法之一——编程的完全自动化——就是考虑编写的有用的代码行数，以及这与参与其中的人类数量的比例。所以可以推测，在很长一段时间里，软件编写中仍然会有身处其中的人类。只是相对于编写的代码量而言，人类会越来越少。对吧？而对于超级人类程序员，我认为那里的假设是参与其中的人类数量趋近于零。当参与其中的人类数量在数百人而不是数十万人时，那个世界是什么样子的？

## Will AI replace programmers?

**Nathan Lambert** [03:06:39](https://www.youtube.com/watch?v=EV7WhVT270Q&t=11199s)：I think software engineering will be driven more to system design and goals of outcomes, where I do think software is largely going to be… I think this has been happening over the last few weeks, where people have gone from a month ago saying, “Oh yeah, agents are kind of slop,” which is a famous Karpathy quote, to the industrialization of software when anyone can just create software with their fingerprints. I do think we are closer to that side of things, and it takes direction and understanding how the systems work to extract the best from the language models. And I think it’s hard to accept the gravity of how much is going to change with software development and how many more people can do things without ever looking at the code.

> **译**：Nathan Lambert：我认为软件工程将更多地转向系统设计和成果导向，软件在很大程度上将会……我觉得过去几周里情况一直在发生变化：一个月前大家还在说“哦，AI 代理也就是些粗制滥造的垃圾（slop）”——这是卡帕西（Karpathy）的一句名言，而现在则迎来了软件的工业化时代，任何人只要动动指尖就能创造软件. 我的确认为我们正在走向这一侧，而这需要方向感以及对系统工作原理的理解，才能从语言模型中榨取最大价值. 并且，我认为人们很难接受软件开发将发生多么巨变、以及会有多少人根本不用看代码就能搞定事情，这种分量是很难让人一下子消化的.

**Sebastian Raschka** [03:07:22](https://www.youtube.com/watch?v=EV7WhVT270Q&t=11242s)：I think what’s interesting is to think about whether these systems will be independent, in the sense that while I have no doubt that LLMs will at some point solve coding in the way calculators solve calculating, right? At some point, humans developed a tool that you never need a human to calculate that number for; you just type it in, and it’s an algorithm. I think that’s the same probably for coding. But the question isn’t… I think what will happen is you will just say, “Build that website,” and it will make a really good website, and then you maybe refine it. But will it do things independently where…

> **译**：Sebastian Raschka：我觉得有趣的是，我们在思考这些系统是否会具备独立性——从某种意义上说，毫无疑问，大语言模型终将在某种程度上像计算器解决计算问题那样解决编程问题，对吧？在某个节点上，人类开发了一种工具，你再也不需要人工去算出那个数字了，直接输入就行，全靠算法. 我想编程大概也是如此. 但问题不在于……我觉得未来发生的情况会是：你只要说“帮我建个网站”，它就能做一个非常棒的网站，然后你也许再进行微调. 但它会不会独立地去完成一些事情，比如……

[03:07:59](https://www.youtube.com/watch?v=EV7WhVT270Q&t=11279s) Will you still have humans asking the AI to do something? Like will there be a person to say, “Build that website?” Or will there be AI that just builds websites or something, or whatever?

> **译**：还会有人类去要求 AI 做事吗？比如会不会有人说“建个网站”？还是说会有 AI 自己去建网站，或者诸如此类、随便什么情况？

**Lex Fridman** [03:08:12](https://www.youtube.com/watch?v=EV7WhVT270Q&t=11292s)：I think talking about building websites is the—

> **译**：Lex Fridman：我觉得讨论建网站这种事——

**Nathan Lambert** [03:08:15](https://www.youtube.com/watch?v=EV7WhVT270Q&t=11295s)：Too simple.

> **译**：Nathan Lambert：太简单了.

**Sebastian Raschka** [03:08:16](https://www.youtube.com/watch?v=EV7WhVT270Q&t=11296s)：Yeah. Sure.

> **译**：Sebastian Raschka：对，确实.

**Lex Fridman** [03:08:16](https://www.youtube.com/watch?v=EV7WhVT270Q&t=11296s)：It’s just that the problem with websites and the problem with the web, you know, HTML and all that kind of stuff, it’s very resilient to just— slop. It will show you slop. It’s good at showing slop. I would rather think of safety-critical systems, like asking AI to end-to-end generate something that manages logistics— or manages cars— a fleet of cars, all that kind of stuff. So it end-to-end generates that for you.

> **译**：Lex Fridman：关键在于，网站和互联网的问题——你知道的，HTML 以及诸如此类的东西——对这种“粗制滥造的内容（slop）”有极强的容忍度. 它展示给你看的就是劣质垃圾，而且它很擅长展示这些垃圾. 我更愿意去想那些安全关键系统（safety-critical systems），比如让 AI 端到端地生成用于管理物流、管理汽车、管理车队之类统统此类系统的东西. 也就是说，让它为你端到端地生成这些系统.

**Nathan Lambert** [03:08:45](https://www.youtube.com/watch?v=EV7WhVT270Q&t=11325s)：I think a more intermediate example is take something like Slack or Microsoft Word. I think if the organizations allow it, AI could very easily implement features end-to-end and do a fairly good job for things that you want to try. You want to add a new tab in Slack that you want to use, and I think AI will be able to do that pretty well.

> **译**：Nathan Lambert：我觉得一个更具过渡性的例子是以 Slack 或 Microsoft Word 为例. 如果组织允许的话，对于你想尝试的事情，AI 可以非常轻松地端到端实现各种功能，并且做得相当不错. 比如你想在 Slack 里添加一个自己想用的新标签页，我觉得 AI 完全能够把它做得很好.

**Lex Fridman** [03:09:06](https://www.youtube.com/watch?v=EV7WhVT270Q&t=11346s)：Actually, that’s a really great example. How far away are we from that?

> **译**：Lex Fridman：说实话，这真的是个极佳的例子. 我们距离那一步还有多远？

**Nathan Lambert** [03:09:09](https://www.youtube.com/watch?v=EV7WhVT270Q&t=11349s)：Like this year.

> **译**：Nathan Lambert：就像今年.

**Lex Fridman** [03:09:11](https://www.youtube.com/watch?v=EV7WhVT270Q&t=11351s)：See, I don’t know. I don’t know.

> **译**：Lex Fridman：你看，我不知道. 我真不知道.

**Nathan Lambert** [03:09:14](https://www.youtube.com/watch?v=EV7WhVT270Q&t=11354s)：I guess I don’t know— how bad production codebases are, but I think that within… on the order of a few years, a lot of people are going to be pushed to be more like a designer and product manager, where you have multiple of these agents that can try things for you, and they might take one to two days to implement a feature or attempt to fix a bug. And you have these dashboards—which I think Slack is actually a good dashboard—where your agents will talk to you and you’ll then give feedback. But things like, I make a website and it’s like, “Do you want to make a logo that’s passable?” I think these cohesive design things and the style is going to be very hard for models and deciding on what to add next.

> **译**：Nathan Lambert：我想我并不知道线上生产代码库到底有多烂，但我认为在……大概几年之内，许多人将被迫变得更像设计师和产品经理：你手头会有多个这样的 AI 代理为你尝试各种任务，它们可能花上一两天时间来实现某个功能或尝试修复一个 Bug. 然后你会拥有各种看板——我认为 Slack 其实就是一个很好的看板形态——你的代理会在上面与你交流，而你则负责给出反馈. 但像“我做一个网站，然后问‘你要不要做个看得过去的 Logo？’”这种连贯的设计事务和整体风格，对模型来说将非常难把握，它们很难决定接下来该添加什么.

**Lex Fridman** [03:09:54](https://www.youtube.com/watch?v=EV7WhVT270Q&t=11394s)：I just… Okay. So I hang out with a lot of programmers and some of them are a little bit on the skeptical side in general—that’s just the vibe. I just think there’s a lot of complexity involved in adding features to complex systems. Like, if you look at the browser, Chrome. If I wanted to add a feature, if I wanted to have tabs as opposed to up top, I want them on the left side. Interface, right? I think we’re not… This is not a next year thing.

> **译**：Lex Fridman：我只是……好吧. 我经常和很多程序员混在一起，他们当中有些人总体上比较持怀疑态度——这就是那种氛围. 我只是觉得，在复杂系统中添加功能涉及极大的复杂性. 比如看看 Chrome 浏览器. 如果我想加个功能，比如我希望标签页不要在顶部，而是移到左侧. 界面调整，对吧？我觉得我们还没到那一步……这绝对不是明年就能实现的事情.

**Nathan Lambert** [03:10:26](https://www.youtube.com/watch?v=EV7WhVT270Q&t=11426s)：One of the Claude releases this year, one of their tests was we give it a piece of software and leave Claude to run to recreate it entirely, and it could already almost rebuild Slack from scratch, just given the parameters of the software and left in a sandbox environment to do that.

> **译**：Nathan Lambert：今年 Claude 的某次发布中，他们做过这样一个测试：我们给它一个软件片段，让 Claude 运行并完全从头重构它；仅凭该软件的参数，并把它放在沙盒环境中运行，它就已经几乎能从零开始重建 Slack 了.

**Lex Fridman** [03:10:41](https://www.youtube.com/watch?v=EV7WhVT270Q&t=11441s)：So the from-scratch part, I like almost better.

> **译**：Lex Fridman：所以“从头重建”这部分，我反而觉得更靠谱.

**Nathan Lambert** [03:10:44](https://www.youtube.com/watch?v=EV7WhVT270Q&t=11444s)：So it might be that the smaller and newer companies are advantaged and they’re like, “We don’t have to have the bloat and complexity, and therefore this feature exists.”

> **译**：Nathan Lambert：所以情况可能是，规模较小、更新的公司反而占据优势，他们会想：“我们不需要承受臃肿和复杂的历史包袱，因此这个功能就这样诞生了.”

**Sebastian Raschka** [03:10:53](https://www.youtube.com/watch?v=EV7WhVT270Q&t=11453s)：And I think this gets to the point that you mentioned that some people you talk to are skeptical, and I think that’s not because the LLM can’t do X, Y, Z. It’s because people don’t want it to do it this way.

> **译**：Sebastian Raschka：我觉得这就切中了你刚才提到的一点：你交流过的一些人对此持怀疑态度，我认为这并不是因为大语言模型做不到 X、Y、Z，而是因为人们根本不想让它以这种方式去干.

**Lex Fridman** [03:11:05](https://www.youtube.com/watch?v=EV7WhVT270Q&t=11465s)：Some of that could be a skill issue on the human side. Unfortunately, we have to be honest with ourselves. And some of that could be an underspecification issue. So, programming… this is like a communication type of issue in relationships and friendships. You’re assuming the LLM somehow is supposed to read your mind. I think this is where spec-driven design is really important. Like you just, using natural language, specify what you want.

> **译**：Lex Fridman：部分原因可能在于人类这边的技能问题（skill issue），不幸的是，我们必须诚实面对自己. 还有一部分原因可能是规范不足（underspecification）的问题. 所以说，编程……这就像人际关系和友谊中的沟通问题一样. 你总是假设大语言模型理应能不知怎么地读懂你的心思. 我认为这正是“规范驱动设计（spec-driven design）”极其重要的地方：你只需要用自然语言明确指定你想要什么.

**Nathan Lambert** [03:11:32](https://www.youtube.com/watch?v=EV7WhVT270Q&t=11492s)：I think if you talk to people at the labs, they use these in their training and production code. Claude Code is built with Claude Code, and they all use these things extensively. And Dario talks about how much of Claude’s code… It’s like these people are slightly ahead in terms of the capabilities—

> **译**：Nathan Lambert：我想如果你跟各大 AI 实验室的人谈谈就会发现，他们会在训练和生产代码中广泛使用这些工具. Claude Code 就是用 Claude Code 自身构建出来的，他们所有人都大量在使用这些东西. 而且 Dario 也谈到过 Claude 的代码有多少……感觉这些人在这类能力的运用上稍微领先了一步——

[03:11:49](https://www.youtube.com/watch?v=EV7WhVT270Q&t=11509s) —they have, and they probably spend on inference. They could spend 10 to 100 times as much as we’re spending, like we’re on a lowly 100 or $200 a month plan. They truly let it rip. And I think that with the pace of progress that we have, a year ago we didn’t have Claude Code and we didn’t really have reasoning models. The difference between sitting here today and what we can do with these models—it seems like there’s a lot of low-hanging fruit to improve them. The failure modes are pretty dumb. It’s like, “Claude, you tried to use the CLI command I don’t have installed 14 times, and then I sent you the command to run.” From a modeling perspective, that thing is pretty fixable. So, I don’t know.

> **译**：他们所拥有的，而且他们在推理上的开销可能极大. 他们的花销可能是我们这种每月只花 100 或 200 美元的低端套餐的 10 到 100 倍. 他们是真的在全力放飞、疯狂调用. 并且我认为，以目前的发展速度来看，就在一年前，我们还没有 Claude Code，也没有真正意义上的推理模型. 坐在今天的这里与我们能用这些模型做的事情之间——感觉还有大量唾手可得的优化空间（low-hanging fruit）去改进它们. 失败模式其实挺蠢的，比如：“Claude，你试图使用我根本没安装的命令行工具试了 14 次，最后才由我把正确的运行命令发给你.” 从建模的角度来看，这种问题其实相当容易修复. 所以，我也说不好.

**Lex Fridman** [03:12:34](https://www.youtube.com/watch?v=EV7WhVT270Q&t=11554s)：I agree with you. I’ve been becoming more and more bullish in general. Speaking to what you’re articulating, I think it is a human skill issue. So Anthropic and other companies are leading the way in understanding how to best use the models for programming; therefore, they’re effectively using them. I think there’s a lot of programmers on the outskirts who don’t… I mean, there’s not a really good guide on how to use them. People are trying to figure it out exactly, but—

> **译**：Lex Fridman：我同意你的看法. 总的来说，我变得越来越看好（bullish）了. 顺着你刚才阐述的观点，我认为这确实是一个人类技能问题. 因此，Anthropic 等公司在理解如何最好地将模型用于编程方面走在了最前沿，所以他们才能如此高效地使用它们. 我觉得外围有很多程序员还……我是说，目前并没有真正关于如何使用它们的极佳指南. 大家都在摸索具体方法，不过——

**Nathan Lambert** [03:13:04](https://www.youtube.com/watch?v=EV7WhVT270Q&t=11584s)：It might be very expensive. It might be that the entry point for that is $2,000 a month, which is only for tech companies and rich people. That could be it.

> **译**：Nathan Lambert：这可能非常昂贵. 它的门槛也许高达每月 2,000 美元，这只适合科技公司和有钱人. 完全有可能是这样.

**Lex Fridman** [03:13:13](https://www.youtube.com/watch?v=EV7WhVT270Q&t=11593s)：But it might be worth it. If the final result is a working software system, it might be worth it. By the way, it’s funny how we converged from the discussion of the timeline to AGI to something more pragmatic and useful. Is there anything concrete and profound to be said about the timeline to AGI and ASI? Or are these discussions a bit too detached from the day-to-day?

> **译**：Lex Fridman：但这也许是值得的。如果最后的成果是一个真正能运行的软件系统，那或许就物有所值。顺便说一句，有趣的是，我们怎么从讨论通往 AGI 的时间表，自然而然地聊到了更务实、更有用的东西。关于通往 AGI 和 ASI 的时间表，有什么具体且深刻的见解可言吗？还是说这些讨论跟现实的日常工作脱节得有点远？

**Nathan Lambert** [03:13:39](https://www.youtube.com/watch?v=EV7WhVT270Q&t=11619s)：There’s interesting bets. There’s a lot of people trying to do Reinforcement Learning with Verifiable Rewards—RLVR—but in real scientific domains. There are startups spending hundreds of millions of dollars in funding, and they have wet labs where they’re having language models propose hypotheses that are tested in the real world. I would say that they’re early, but with the pace of progress—

> **译**：Nathan Lambert：有一些很有趣的下注。很多人正试图在真实的科学领域中进行带有可验证奖励的强化学习——RLVR。有些初创公司投入了数亿美元的资金，并拥有自己的湿实验室，让语言模型提出在现实世界中进行测试的假设。我想说，它们现在还处于早期阶段，但随着进展的速度——

[03:14:00](https://www.youtube.com/watch?v=EV7WhVT270Q&t=11640s) —maybe they’re early by six months and they make it because they were there first, or maybe they’re early by eight years. You don’t really know. So I think that type of moonshot to branch this momentum into other sciences would be very transformative if AlphaFold moments happen in all sorts of other scientific domains by a startup solving this. I think there are startups—maybe Harmonic is one—where they’re going all in on language models plus Lean for math. I think you had another podcast guest where you talked about this recently, and it’s like we don’t know exactly what’s going to fall out of spending $100 million on that model.

> **译**：也许它们只是早了六个月，并且因为率先进入而成功了，或者它们可能早了八年。你真的很难说。因此，我认为这种旨在将这种势头扩展到其他科学领域的登月式探索，如果能由一家初创公司通过解决这个问题而在各种其他科学领域中实现“AlphaFold时刻”，那将是非常具有变革性的。我认为有些初创公司——也许 Harmonic 就是其中之一——它们正在全盘押注语言模型加 Lean 数学。我想你的另一个播客嘉宾最近也谈到过这一点，这就像我们并不清楚在那个模型上花费 1.0 亿美元究竟会催生出什么成果。

[03:14:41](https://www.youtube.com/watch?v=EV7WhVT270Q&t=11681s) Most of them will fail, but a couple of them might be big breakthroughs that are very different than ChatGPT or Claude Code type software experiences. Like a tool that’s only good for a PhD mathematician but makes them 100 times more effective.

> **译**：其中大多数会失败，但其中一两个可能会取得重大突破，这与 ChatGPT 或 Claude Code 类型的软件体验截然不同。比如一种只对博士数学家有用、却能让他们效率提升 100 倍的工具。

**Sebastian Raschka** [03:14:58](https://www.youtube.com/watch?v=EV7WhVT270Q&t=11698s)：I agree. I think this will happen in a lot of domains, especially those with a lot of resources like finance, legal, and pharmaceutical companies. But then again, is it really AGI? Because we are specializing it again. Is it really that much different from how we had specialized algorithms back in the day? I think it’s just the same thing but way more sophisticated. Is there a threshold when we call it AGI? I think the real cool thing here is that we have foundation models that we can specialize. That’s the breakthrough.

> **译**：Sebastian Raschka：我同意。我认为这会在很多领域发生，特别是在金融、法律和制药等拥有大量资源的领域。但话又说回来，这真的是 AGI 吗？因为我们又在对其进行专业化定制。这跟我们过去拥有的专业化算法到底有多大区别？我认为这只是同样的事情，但变得更加复杂了。我们何时才能设定一个阈值称之为 AGI？我认为这里真正酷的地方在于，我们拥有可以进行专业化定制的基础模型。这才是真正的突破。

[03:15:34](https://www.youtube.com/watch?v=EV7WhVT270Q&t=11734s) Right now, I think we are not there yet because first, it’s too expensive, but also ChatGPT doesn’t just give away their model to customize it. I can imagine a business model where OpenAI says at some point, “Hey, Bank of America, for $100 million we will do your custom model.” I think that will be the huge economic value add. The other thing though is, what is the differentiating factor? If everyone uses ChatGPT, they will all do the same thing. Everyone is moving in lockstep, but usually companies want to have a competitive advantage. I think there is no way around using some of their private data and experimenting with specialization. It’s going to be interesting.

> **译**：目前，我认为我们还没到那个阶段，因为首先它太昂贵了，而且 ChatGPT 也不会轻易把模型交出来让你进行定制。我可以想象这样一种商业模式：OpenAI 在某个时候对美国银行说：“嘿，为了 1.0 亿美元，我们帮你做一个定制模型。”我认为这将是巨大的经济增值点。但另一方面，差异化因素是什么？如果每个人都使用 ChatGPT，他们就会做同样的事情。每个人都在步调一致地前进，但通常公司都希望拥有竞争优势。我认为绕不开使用他们的一些私有数据并尝试进行专业化定制。这将非常有趣。

**Nathan Lambert** [03:16:26](https://www.youtube.com/watch?v=EV7WhVT270Q&t=11786s)：Given the pace of progress, it does feel like things are coming. I don’t think the AGI and ASI thresholds are particularly useful.

> **译**：Nathan Lambert：鉴于进展的速度，感觉事情确实正在发生。我不认为 AGI 和 ASI 的阈值有多大用处。

**Lex Fridman** [03:16:35](https://www.youtube.com/watch?v=EV7WhVT270Q&t=11795s)：I think the real question, and this relates to the remote worker thing, is when are we going to see a big, obvious leap in economic impact? Because currently there’s not been an obvious leap in economic impact from LLM models, for example. Aside from AGI or ASI, there’s a real question of when we are going to see a GDP jump. Jump.

> **译**：Lex Fridman：我认为真正的问题——这与远程工作的事情有关——是我们将何时看到经济影响上出现巨大而明显的飞跃？因为目前，例如从 LLM 模型中还没有看到明显的经济影响飞跃。除了 AGI 或 ASI 之外，还有一个真正的问题，那就是我们何时会看到 GDP 飙升。飙升。

**Nathan Lambert** [03:17:06](https://www.youtube.com/watch?v=EV7WhVT270Q&t=11826s)：Yeah, it’s like, what is the GDP made up of? A lot of it is financial services, so I don’t know what this is. It’s just hard for me to think about the GDP bump, but I would say that software development becomes valuable in a different way when you no longer have to look at the code anymore. So when it is like, Claude will make you a small business—which is essentially Claude can set up your website, your bank account, your email, and your whatever else—and you just have to express what you’re trying to put into the world. That’s not just an enterprise market, but it is hard. I don’t know how you get people to try doing that. I guess if ChatGPT can do it—people are trying ChatGPT.

> **译**：Nathan Lambert：是的，这就好比 GDP 是由什么组成的？其中很大一部分是金融服务，所以我不知道这具体指什么。我很难去思考 GDP 的增长，但我可以说，当你不必再去看代码时，软件开发的价值就会以一种不同的方式体现出来。所以当 Claude 能为你创建一个小型企业时——本质上就是 Claude 可以帮你设置你的网站、你的银行账户、你的电子邮件以及其他一切——而你只需表达你试图在这个世界上创造什么。这不仅是一个企业市场，而且这很难。我不知道如何让人们尝试这样做。我想如果 ChatGPT 能做到这一点——人们正在尝试使用 ChatGPT。

**Lex Fridman** [03:17:49](https://www.youtube.com/watch?v=EV7WhVT270Q&t=11869s)：I think it boils down to the scientific question of, “How hard is tool use to solve?” Because a lot of the stuff you’re implying, the remote work stuff, is tool use. It’s like computer use; how you have an LLM that goes out there, this agentic system, and does something in the world, and only screws up 1% of the time.

> **译**：Lex Fridman：我认为这归结为一个科学问题：“解决工具使用有多难？”因为你所暗示的很多东西，比如远程工作的事情，就是工具使用。就像计算机使用一样；你如何让 LLM 走出去，这种具代理性的系统，在世界上做一些事情，并且只犯 1% 的错误。

**Nathan Lambert** [03:18:11](https://www.youtube.com/watch?v=EV7WhVT270Q&t=11891s)：Computer use is a good example of what labs care about and we haven’t seen a lot of progress on.

> **译**：Nathan Lambert：计算机使用是实验室关心的一个好例子，但我们在这方面并没有看到太多进展。

**Lex Fridman** [03:18:12](https://www.youtube.com/watch?v=EV7WhVT270Q&t=11892s)：Or less.

> **译**：Lex Fridman：或者更少。

**Nathan Lambert** [03:18:12](https://www.youtube.com/watch?v=EV7WhVT270Q&t=11892s)：We saw multiple demos in 2025 of, like, Claude can use your computer, or OpenAI had operator, and they all suck. So they’re investing money in this, and I think that’ll be a good example. Whereas actually, taking over the whole screen seems a lot harder than having an API that they can call in the back end. Some of that is you have to then set up a different environment for them all to work in. They’re not working on your MacBook; they are individually interfacing with Google and Amazon and Slack, and they handle all these things in a very different way than humans do. So some of this might be structural blockers.

> **译**：Nathan Lambert：我们在 2025 年看到了多个演示，比如 Claude 可以使用你的电脑，或者 OpenAI 有 Operator，它们都很糟糕。所以他们正在这方面投入资金，我认为这将是一个很好的例子。然而实际上，接管整个屏幕似乎比拥有一个它们可以在后端调用的 API 要困难得多。部分原因在于，你必须为它们的工作设置一个不同的环境。它们不是在你的 MacBook 上工作；它们是在分别与谷歌、亚马逊和 Slack 进行交互，并且它们处理所有这些事情的方式与人类非常不同。所以其中一些可能是结构性障碍。

**Sebastian Raschka** [03:18:55](https://www.youtube.com/watch?v=EV7WhVT270Q&t=11935s)：Also, specification-wise, I think the problem for arbitrary tasks is that you still have to specify what you want your LLM to do. What is the environment? How do you specify? You can say what the end goal is, but if it can’t solve the end goal—with LLMs, if you ask it for text, it can always clarify or do sub-steps. How do you put that information into a system that, let’s say, books a travel trip for you? You can say, “Well, you screwed up my credit card information,” but even to get it to that point, as a user, how do you guide the model before it can even attempt that? I think the interface is really hard.

> **译**：Sebastian Raschka：此外，从规范的角度来看，我认为任意任务的问题在于，你仍然必须指定你希望 LLM 做什么。什么是环境？你如何指定？你可以说最终目标是什么，但如果它无法解决最终目标——对于 LLM 来说，如果你向它询问文本，它总是可以澄清或执行子步骤。你如何将这些信息输入到一个系统（比方说，为你预订旅行行程）中？你可以说：“嗯，你搞砸了我的信用卡信息”，但甚至在达到那一步之前，作为用户，在模型甚至尝试之前你该如何引导它？我认为这个界面真的很难。

**Lex Fridman** [03:19:36](https://www.youtube.com/watch?v=EV7WhVT270Q&t=11976s)：Yeah, it has to learn a lot about you specifically. And this goes to continual learning—about the general mistakes that are made throughout, and then mistakes that are made through you.

> **译**：Lex Fridman：是的，它必须深入了解你这个人。这就涉及持续学习——关于整个过程中犯的一般性错误，然后是通过你犯的错误。

**Nathan Lambert** [03:19:48](https://www.youtube.com/watch?v=EV7WhVT270Q&t=11988s)：All the AI interfaces are getting set up to ask humans for input. I think Claude Code we talked about a lot. It asks feedback and questions. If it doesn’t have enough specification on your plan or your desire, it starts to ask questions, “Would you rather?” We talked about Memory, which saves across chats. Its first implementation is kind of odd, where it’ll mention my dog’s name or something in a chat. I’m like, “You don’t need to be subtle about this. I don’t care.” But things are emerging, like ChatGPT has the Pulse feature.

> **译**：Nathan Lambert：所有的 AI 界面都在逐步设置为向人类寻求输入。我想我们讨论过很多次 Claude Code。它会征求反馈和问题。如果它对你的计划或愿望没有足够的具体说明，它就会开始提问，“你更倾向于……”我们讨论过记忆功能，它可以在聊天之间进行保存。它的首次实现有点奇怪，它会在聊天中提到我狗的名字或其他东西。我当时想：“你没必要在这上面搞得这么含蓄。我不在乎。”但一些新功能正在涌现，比如 ChatGPT 推出了 Pulse 特征。

[03:20:19](https://www.youtube.com/watch?v=EV7WhVT270Q&t=12019s) Which is like a curated couple paragraphs with links to something to look at or to talk about, and people talk about how the language models are going to ask you questions. It’s probably going to work. The language model knows you had a doctor appointment or something, and it’s like, “Hey, how are you feeling after that?” Which again, goes into the territory where humans are very susceptible to this and there’s a lot of social change to come. But also, they’re experimenting with having the models engage. Some people really like this Pulse feature, which processes your chats and automatically searches for information and puts it in the ChatGPT app. So there’s a lot of things coming.

> **译**：它就像是精心策划的几个段落，附带链接，内容涵盖要查看或讨论的内容，人们在讨论语言模型将如何向你提问。这很可能会成功。语言模型知道你有个医生预约之类的，然后它会说：“嘿，那之后你感觉怎么样？”这再次进入了一个让人类非常容易受到影响的领域，未来将会有巨大的社会变革。而且，他们也在尝试让模型进行互动。有些人真的很喜欢这个 Pulse 功能，它会处理你的聊天记录，自动搜索信息并将其放入 ChatGPT 应用中。所以有很多事情正在到来。

**Sebastian Raschka** [03:20:58](https://www.youtube.com/watch?v=EV7WhVT270Q&t=12058s)：I used that feature before, and I always feel bad because it does that every day, and I rarely check it out. How much compute is burned on something I don’t even look at, you know?

> **译**：Sebastian Raschka：我以前用过那个功能，我总是觉得很愧疚，因为它每天都这样做，而我很少去查看。你知道的，这在我不甚至不看的东西上烧掉了多少算力？

**Nathan Lambert** [03:21:11](https://www.youtube.com/watch?v=EV7WhVT270Q&t=12071s)：There’s also a lot of idle compute in the world, so don’t feel too bad.

> **译**：Nathan Lambert：世界上也有很多闲置算力，所以别觉得太愧疚。

**Lex Fridman** [03:21:16](https://www.youtube.com/watch?v=EV7WhVT270Q&t=12076s)：Okay. Do you think new ideas might be needed? Is it possible that the path to AGI—whatever that is, however we define that—to solve computer use more generally, to solve biology and chemistry and physics, sort of the Dario definition of AGI or powerful AI? Do you think it’s possible that totally new ideas are needed? Non-LLM, non-RL ideas. What might they look like? We’re now going into philosophy land a little bit.

> **译**：Lex Fridman：好吧。你认为是否可能需要新的思路？有没有可能通往 AGI 的道路——无论那是什么，无论我们如何定义它——为了更广泛地解决计算机使用问题，解决生物学、化学和物理学问题，也就是达里奥（Dario）对 AGI 或强大 AI 的定义？你认为是否完全需要新的思路？非 LLM、非 RL 的思路。它们会是什么样的？我们现在有点进入哲学领域了。

**Nathan Lambert** [03:21:50](https://www.youtube.com/watch?v=EV7WhVT270Q&t=12110s)：For something like a singularity to happen, I would say yes. And the new ideas could be architectures or training algorithms, which are fundamental deep learning things. But they’re, in that nature, pretty hard to predict. But I think we won’t get very far even without those advances. Like, we might get this software solution, but it might stop at software and not do computer use without more innovation. So I think that a lot of progress will be coming, but if you’re going to zoom out, there’s still ideas in the next 30 years that are going to look like a major scientific innovation that enabled the next chapter of this. And I don’t know if it comes in one year or in 15 years.

> **译**：Nathan Lambert：如果要发生类似奇点的事情，我会说是的。而新的想法可能是架构或训练算法，这些是深度学习的基础核心。但就其本质而言，它们很难预测。不过我认为，即使没有这些突破，我们也走不了多远。比如，我们可能会得到这种软件解决方案，但如果没有更多的创新，它可能止步于软件层面，而无法做到计算机使用（Computer Use）。所以我认为会有很多进展，但如果把时间拉长来看，在未来30年中，依然会出现类似于重大科学创新的想法，从而开启这一领域的下一篇章。我不知道这会在一年内到来，还是在15年内到来。

**Lex Fridman** [03:22:32](https://www.youtube.com/watch?v=EV7WhVT270Q&t=12152s)：Yeah. I wonder if the Bitter Lesson holds true for the next 100 years, and what that looks like.

> **译**：Lex Fridman：是的。我在想，“苦涩的教训”（The Bitter Lesson）在未来100年是否依然适用，那会是什么样子。

**Nathan Lambert** [03:22:37](https://www.youtube.com/watch?v=EV7WhVT270Q&t=12157s)：If scaling laws are fundamental in deep learning, I think the Bitter Lesson will always apply, which is compute will become more abundant. But even within abundant compute, the ones that have a steeper scaling law slope or a better offset—like, this is a 2D plot of performance and compute—even if there’s more compute available, the ones that get 100x out of it will win.

> **译**：Nathan Lambert：如果扩展定律（Scaling Laws）是深度学习的基本规律，我认为“苦涩的教训”将永远适用，也就是说算力将变得更加充裕。但即便是在充裕的算力条件下，那些拥有更陡峭的扩展定律斜率或更好偏移量的模型——这就像是一个性能与算力的二维图表——即使有更多算力可用，那些能从中榨取100倍效益的模型最终也会胜出。

**Lex Fridman** [03:23:01](https://www.youtube.com/watch?v=EV7WhVT270Q&t=12181s)：It might be something like literally computer clusters orbiting Earth with solar panels.

> **译**：Lex Fridman：这可能有点像字面意义上的、配备太阳能电池板并环绕地球运行的计算机集群。

**Nathan Lambert** [03:23:09](https://www.youtube.com/watch?v=EV7WhVT270Q&t=12189s)：The problem with that is heat dissipation. You get all the radiation from the sun and you don’t have any air to dissipate heat. But there is a lot of space to put clusters. There’s a lot of solar energy there and you could figure out the heat dissipation, but there is a lot of energy and there probably could be engineering will to solve the heat problem— …so there could be.

> **译**：Nathan Lambert：这其中最大的问题在于散热。你会从太阳获得所有辐射，却没有任何空气来散发热量。不过太空中确实有很多地方可以放置集群。那里有大量的太阳能，你可以想办法解决散热问题，但那里的确有巨额的能量，而且可能会有解决散热问题的工程意愿——……所以这确实是有可能的。

**Lex Fridman** [03:23:27](https://www.youtube.com/watch?v=EV7WhVT270Q&t=12207s)：Is it possible—and we should say that it definitely is possible—that we’re basically going to be plateauing this year? Not in terms of— …the system capabilities, but what the system capabilities actually mean for human civilization. So on the coding front, really nice websites will be built. Very nice autocomplete.

> **译**：Lex Fridman：有没有可能——我们应该说这绝对是可能的——我们基本上会在今年迎来瓶颈期？不是指系统能力本身，而是指系统能力对人类文明实际意味着什么。所以在编程方面，将会构建出非常漂亮的网站。非常棒的自动补全。

[03:23:53](https://www.youtube.com/watch?v=EV7WhVT270Q&t=12233s) Very nice way to understand code bases and maybe help debug, but really just a very nice helper on the coding front. It can help research mathematicians do some math. It can help you with shopping. It’s a nice helper. It’s Clippy on steroids. What else? It may be a good education tool and all that kind of stuff, but computer use turns out extremely difficult to solve. So I’m trying to frame the cynical case in all these domains where there’s not a really huge economic impact, but realize how costly it is to train these systems at every level—both the pre-training and the inference, how costly the inference is, the reasoning, all of that. Is that possible? And how likely is that, do you think?

> **译**：理解代码库并可能协助调试的极佳方式，但归根结底它只是编程方面的一个超级好帮手。它可以帮研究数学家做一些数学运算。它可以帮你网购。它是一个好帮手。它简直就是打了鸡血的“大眼夹”（Clippy）。还有什么？它可能是一个很好的教育工具以及诸如此类的东西，但事实证明，“计算机使用”极其难以解决。所以我试图在所有这些领域构建悲观主义的视角，即它们不会产生巨大的经济影响，但我们要意识到在各个层面上训练这些系统的成本有多高——无论是预训练还是推理，推理的成本有多高，推理过程、所有这一切。这有可能吗？你觉得可能性有多大？

**Nathan Lambert** [03:24:47](https://www.youtube.com/watch?v=EV7WhVT270Q&t=12287s)：When you look at the models, there are so many obvious things to improve, and it takes a long time to train these models and to do this art, that it’ll take us with the ideas that we have multiple years to actually saturate in terms of whatever benchmark or performance we are searching for. It might serve very narrow niches. The average ChatGPT user might not get a lot of benefit out of this, but it is going to serve different populations by getting better at different things.

> **译**：Nathan Lambert：当你审视这些模型时，有太多显而易见的事情需要改进，而且训练这些模型并完成这项艺术需要很长的时间，以至于以我们现有的想法，我们需要好几年时间才能真正将其在我们所追求的任何基准或性能上达到饱和。它可能只服务于非常狭窄的细分领域。普通的 ChatGPT 用户可能不会从中获得太多好处，但它将通过在不同事情上变得更好来服务于不同的人群。

## Is the dream of AGI dying?

**Lex Fridman** [03:25:18](https://www.youtube.com/watch?v=EV7WhVT270Q&t=12318s)：But I think what everybody’s chasing now is a general system that’s useful to everybody. So, okay, if that’s not… that can plateau, right?

> **译**：Lex Fridman：但我觉得大家现在追求的是一个对所有人都管用的通用系统。所以，好吧，如果不是这样……那可能会陷入瓶颈，对吧？

**Nathan Lambert** [03:25:28](https://www.youtube.com/watch?v=EV7WhVT270Q&t=12328s)：I think that dream is actually kind of dying. As you talked about with the specialized models where it’s like… and multimodal is often… like, video generation is a totally different thing.

> **译**：Nathan Lambert：我认为这种梦想其实正在某种程度上消亡。正如你之前谈到专业化模型时所说的那样……而且多模态往往是——比如视频生成就是一个完全不同的领域。

**Lex Fridman** [03:25:39](https://www.youtube.com/watch?v=EV7WhVT270Q&t=12339s)：“That dream is kind of dying” is a big statement, because I don’t know if it’s dying. If you ask the actual Frontier Lab people, they’re still chasing it, right?

> **译**：Lex Fridman：纳米级的“那种梦想正在消亡”是一个很大的论断，因为我不知道它是否正在消亡。如果你去问真正的顶尖实验室（Frontier Lab）的人，他们仍然在追逐这个目标，对吧？

**Sebastian Raschka** [03:25:48](https://www.youtube.com/watch?v=EV7WhVT270Q&t=12348s)：I do think they are still rushing to get the next model out, which will be much better than the previous one. “Much” is a relative term, but it will be better than the previous one. I can’t see them slowing down. I just think the gains will be made or felt more through not only scaling the model, but now… I feel like there’s a lot of tech debt. It’s like, “Well, let’s just put the better model in there, and better model, better model.” And now people are like, “Okay, let’s also at the same time improve everything around it too.”

> **译**：Sebastian Raschka：我确实认为他们仍在争分夺秒地推出下一个模型，它会比前一个模型好得多。“好得多”是个相对的概念，但它确实会比前一个更好。我看不出他们有任何放慢脚步的迹象。我只是觉得，不仅通过扩展模型，而且现在……我觉得这里面有大量的技术债务。人们会觉得，“好吧，就把更好的模型放进去，然后更好的模型，更好的模型。”而现在大家都在想，“好吧，与此同时，我们也把周围的一切都改进一下吧。”

[03:26:20](https://www.youtube.com/watch?v=EV7WhVT270Q&t=12380s) Like the engineering of the context and inference scaling. And the big labs will still keep doing that. And now also the smaller labs will catch up to that because now they are hiring more. There will be more people. LLMs, it’s kind of like a circle. They also make them more productive and it’s just like an amplifier. I think what we can expect is amplification, but not a paradigm change. I don’t think that is true, but everything will be just amplified and amplified and amplified, and I can see that continuing for a long time.

> **译**：比如上下文工程和推理扩展。大实验室仍会继续这样做。现在小实验室也会迎头赶上，因为他们正在招募更多人。会有更多的人才。大语言模型就像是一个循环。它们也让人变得更高产，这就像是一个放大器。我认为我们可以期待的是放大效应，而不是范式转变。我不认为范式转变会发生，但一切都会被不断地放大、放大、放大，我可以看到这种趋势会长久地持续下去。

**Nathan Lambert** [03:26:52](https://www.youtube.com/watch?v=EV7WhVT270Q&t=12412s)：Yeah. I guess my statement with the dream is dying depends on exactly what you think it’s going to be doing. Like Claude Code is a general model that can do a lot of things, but it depends a lot on integrations and other things. I bet Claude Code could do a fairly good job of doing your email, and the hardest part is figuring out how to give it information and how to get it to be able to send your emails and stuff like this. But I think it goes back to what is the “one model to rule everything” ethos, which is just like a thing in the cloud that handles your entire digital life and is way smarter than everybody.

> **译**：Nathan Lambert：是的。我想我关于“梦想正在消亡”的说法，取决于你具体认为它会做什么。比如 Claude Code 是一个可以做很多事情的通用模型，但它在很大程度上依赖于集成和其他东西。我敢打赌 Claude Code 可以很好地帮你处理电子邮件，而最难的部分在于弄清楚如何向它提供信息，以及如何让它能够发送你的电子邮件之类的东西。但我觉得这又回到了“一个模型统治一切”的精神内核，也就是云端上的某种东西，它能处理你的整个数字生活，并且比所有人都聪明得多。

[03:27:34](https://www.youtube.com/watch?v=EV7WhVT270Q&t=12454s) So it’s an interesting leap of faith to go from Claude Code becomes that—which, in some ways, there are some avenues for that—but I do think that the rhetoric of the industry is a little bit different.

> **译**：所以，从“Claude Code 成为那样的东西”（在某些方面这确实有一些途径）跨越过去，是一个有趣的信仰之跃，但我确实认为行业的宣传口径有些不同。

**Sebastian Raschka** [03:27:49](https://www.youtube.com/watch?v=EV7WhVT270Q&t=12469s)：I think the immediate thing we will feel next as a normal person using LLMs will probably be related to something trivial, like making figures. Right now LLMs are terrible at making figures. Is it because we are getting served the cheap models with less inference compute than behind the scenes? Maybe with some cranks we can already get better figures, but if you ask today to draw a flowchart of X, Y, Z, it’s most of the time terrible. And it is kind of a very simple task for a human. I think it’s almost easier sometimes to draw something than to write something.

> **译**：Sebastian Raschka：我认为作为使用大语言模型的普通人，我们接下来最直接感受到的东西，可能与一些琐碎的事情有关，比如制作图表。目前大语言模型在制作图表方面简直糟糕透顶。是因为我们被喂食了廉价模型，其背后的推理算力比幕后实际的要少吗？也许通过一些调整，我们已经可以得到更好的图表，但如果你今天要求画一个 X、Y、Z 的流程图，它大部分时候都烂透了。而这对人类来说其实是一个非常简单的任务。我认为有时画图甚至比写字还要容易一些。

**Nathan Lambert** [03:28:25](https://www.youtube.com/watch?v=EV7WhVT270Q&t=12505s)：Yeah, the multimodal understanding does feel like something that is odd, that it’s not better solved.

> **译**：Nathan Lambert：是的，多模态理解确实让人觉得很奇怪，为什么这个问题还没有得到更好的解决。

**Lex Fridman** [03:28:31](https://www.youtube.com/watch?v=EV7WhVT270Q&t=12511s)：I think we’re not saying one actually obvious thing that we’re not realizing, that’s a gigantic thing that’s hard to measure, which is making all of human knowledge accessible… …To the entire world. One of the things that I think is hard to articulate, but there’s just a huge difference between Google Search and an LLM. I feel like I can basically ask an LLM anything and get an answer, and it’s doing less and less hallucination.

> **译**：Lex Fridman：我觉得我们没有说出一个实际上显而易见的事情，这是一个极其巨大却又很难衡量的宏大事物，那就是让所有人类知识变得触手可及……呈献给全世界。我认为其中一件很难清晰表达的事情是，谷歌搜索和大语言模型之间存在着巨大的差异。我觉得我基本上可以问大语言模型任何问题并得到答案，而且它的幻觉也越来越少。

[03:29:04](https://www.youtube.com/watch?v=EV7WhVT270Q&t=12544s) And that means understanding my own life, figuring out a career trajectory, figuring out how to solve the problems all around me, learning about anything through human history. I feel like nobody’s really talking about that because they just immediately take it for granted that it’s awesome. That’s why everybody’s using it—it’s because you get answers for stuff, and think about the impact of that across time. This is not just in the United States; this is all across the world. Kids throughout the world being able to learn these ideas—the impact that has across time is probably where the real GDP growth will be. It won’t be like a leap.

> **译**：这意味着理解我自己的生活、弄清楚职业发展轨迹、弄清楚如何解决我周围的问题、通过人类历史了解任何事物。我觉得没有人真正在谈论这一点，因为大家直接把它当作理所当然，觉得它太棒了。这就是为什么每个人都在使用它——因为你能从中得到问题的答案，而且想想它跨越时间的深远影响。这不仅仅是在美国；这是全世界。世界各地的儿童都能够学习这些思想——它在时间长河中产生的影响，可能才是真正的 GDP 增长所在。这不会是一次性的飞跃。

[03:29:51](https://www.youtube.com/watch?v=EV7WhVT270Q&t=12591s) It’ll be that that’s how we get to Mars, that’s how we build these things, that’s how we have a million new OpenAIs, all the kind of innovation that happens from there. And that’s just this quiet force that permeates everything, right? Human knowledge.

> **译**：正是靠着这些，我们才能到达火星，才能建造这些东西，才能诞生上百万个全新的 OpenAI，并由此催生出各种创新。这正是一种潜移默化、渗透到方方面面的静默力量，也就是人类的知识。

**Sebastian Raschka** [03:30:06](https://www.youtube.com/watch?v=EV7WhVT270Q&t=12606s)：I do agree with you, and in a sense it makes knowledge more accessible, but it also depends on what the topic is. For something like math, you can ask it questions and it answers, but if you want to learn a topic from scratch—we talked about this earlier—I think the sweet spot is still math textbooks where someone laid it out linearly. That is a proven strategy to learn a topic, and it makes sense if you start from zero to get information-dense text to soak it up, but then you use the LLM to make infinite exercises.

> **译**：Sebastian Raschka：我非常赞同你的观点。从某种意义上说，这让知识变得更加触手可及，但这很大程度上也取决于具体的主题。对于数学这类学科，你向它提问，它就能给出答案；但如果你想从零开始学习一个新领域——我们之前也讨论过——我认为最佳选择依然是传统的数学教材，因为那是别人梳理得井然有序的。这是一种经过时间验证的学习策略，如果你从零开始，吸收信息密度极高的文本来打基础是非常合理的，然后你可以利用大语言模型来生成源源不断的练习题。

[03:30:47](https://www.youtube.com/watch?v=EV7WhVT270Q&t=12647s) If you have problems in a certain area or have questions about things you are uncertain about, you ask it to generate example problems, you solve them, and then maybe you need more background knowledge and you ask it to generate that. But it won’t give you anything that is not in the textbook. It’s just packaging it differently, if that makes sense.

> **译**：如果你在某个领域遇到难题，或者对某些内容感到不确定，你可以让它生成示例题目，然后你来解答；接着你可能需要更多的背景知识，就可以让它再生成相关内容。但它不会给你提供任何教材里没有的东西。如果硬要说的话，它只是换了一种包装方式罢了。

[03:31:13](https://www.youtube.com/watch?v=EV7WhVT270Q&t=12673s) But then there are things where it also adds value in a more timely sense, where there is no good alternative besides a human doing it on the fly. For example, if you’re planning to go to Disneyland and you try to figure out which tickets to buy for which park when, well, there is no textbook on that. There is no information-dense resource on that. There’s only the sparse internet, and then there is a lot of value in the LLM. You just ask it. You have the constraints on traveling on these specific days, you want to go to certain places, and you ask it to figure out what you need, when and from where… …What it costs and stuff like that. It is a very customized, on-the-fly package. Personalization is essentially like—

> **译**：但另一方面，在某些场景下，它能以更具时效性的方式创造真正的价值，而除了人工实时去查之外，并没有什么好的替代方案。举个例子，如果你正计划去迪士尼乐园，想弄清楚应该在什么时间买哪座公园的门票，这类问题并没有对应的教材。也没有任何信息密度高的资源来告诉你这些，网上只有零散的信息，而大语言模型在此时就能发挥巨大的价值。你直接问它就行。你设定好具体哪几天出行、想去哪些地方等限制条件，然后让它帮你算出你需要什么、何时以及从哪里出发……门票要花多少钱之类的信息。这是一个高度定制化的即时方案。个性化本质上就像是——

## How AI will make money?

**Sebastian Raschka** [03:32:02](https://www.youtube.com/watch?v=EV7WhVT270Q&t=12722s)：…pulling information from the sparse internet, the non-information-dense thing where there’s no better version that exists. You make it from scratch almost.

> **译**：Sebastian Raschka：……从网上那些零散、信息密度不高、且找不到更好替代版本的资料中提取信息。你几乎等于是从零开始把它拼凑出来的。

**Lex Fridman** [03:32:12](https://www.youtube.com/watch?v=EV7WhVT270Q&t=12732s)：And if it does exist, it’s full of—speaking of Disney World—ad slop. Like any city in the world, if you ask “what are the top 10 things to do?” An LLM is just way better to ask… …Than anything on the internet.

> **译**：Lex Fridman：如果这些信息真的存在，里面也充斥着——说到迪士尼世界——各种广告垃圾。就像世界上任何一个城市一样，如果你问“有哪些必去的十个地方？”，向大语言模型提问，绝对要比网上的任何内容好得多……

**Nathan Lambert** [03:32:29](https://www.youtube.com/watch?v=EV7WhVT270Q&t=12749s)：Well, for now, that’s because they’re massively subsidized, and eventually they’re going to be paid for by ads.

> **译**：Nathan Lambert：嗯，就目前而言是这样的，那是因为它们得到了巨额补贴，而最终这些成本都是要靠广告来支付的。

**Lex Fridman** [03:32:35](https://www.youtube.com/watch?v=EV7WhVT270Q&t=12755s)：Oh my goodness.

> **译**：Lex Fridman：哦天哪。

**Nathan Lambert** [03:32:37](https://www.youtube.com/watch?v=EV7WhVT270Q&t=12757s)：It’s coming.

> **译**：Nathan Lambert：这一天就要来了。

**Lex Fridman** [03:32:38](https://www.youtube.com/watch?v=EV7WhVT270Q&t=12758s)：No. I’m hoping there’s a very clear indication of what’s an ad and what’s not an ad in that context, but—

> **译**：Lex Fridman：不会吧。我只希望在这种情况下，广告和非广告内容能有非常清晰的区分标志，不过——

**Sebastian Raschka** [03:32:46](https://www.youtube.com/watch?v=EV7WhVT270Q&t=12766s)：That’s something I mentioned a few years ago. It’s like, I don’t know, if you are looking for a new running shoe, is it a coincidence that Nike maybe comes up first? Maybe, maybe not. I think there are clear laws around this. You have to be clear about that, but I think that’s what everyone fears. It’s like the subtle message in there or something like that. But also, this brings us to the topic of ads where, I think this was a thing, hopefully they try to launch in 2025 because I think they’re still not making money in that other way right now, so… …Like having actual ad spots in there. And then the thing, though, is they couldn’t because there are alternatives without ads and people would just flock-

> **译**：Sebastian Raschka：这也是我几年前提到过的一个问题。比如，如果你在寻找一双新的跑步鞋，为什么耐克（Nike）的产品总会第一个蹦出来？这究竟是巧合，还是另有原因？或许是，也或许不是。我认为这周围有着明确的法律法规限制，你必须把这些界限划分清楚，但这恰恰是所有人都在担忧的事情。就像里面潜藏的微妙暗示之类的。这也让我们想到了广告的话题，我想这也是件真事，希望他们能在 2025 年尝试推出广告，因为我觉得他们目前在其他商业化途径上依然赚不到钱，所以……比如在里面植入真正的广告位。但问题在于，他们其实很难推行，因为市场上还有不需要看广告的替代产品，如果真的加了广告，用户就会大举涌向——

[03:33:31](https://www.youtube.com/watch?v=EV7WhVT270Q&t=12811s) …to the other products. And it also is just crazy how they’re one-upping each other, spending so much money just to get the users.

> **译**：Sebastian Raschka：……其他的竞争产品。而且，各大厂商为了争夺用户而不惜砸下巨资、相互内卷的疯狂程度，也实在令人咋舌。

**Nathan Lambert** [03:33:41](https://www.youtube.com/watch?v=EV7WhVT270Q&t=12821s)：I think so. Like some Instagram ads—I don’t use Instagram- …but I understand the appeal of paying a platform to find users who will genuinely like your product. That is the best case of things like Instagram ads.

> **译**：Nathan Lambert：我也这么觉得。就像有些 Instagram 广告——虽然我不用 Instagram——但我能理解花钱在一个平台上寻找真正会喜欢你产品的用户这种吸引力。这正是 Instagram 广告所能达到的最佳效果。

[03:33:56](https://www.youtube.com/watch?v=EV7WhVT270Q&t=12836s) But there are also plenty of cases where advertising is very awful for incentives. I think that a world where the power of AI can integrate with that positive view—like, I am a person and I have a small business and I want to make the best damn steak knives in the world and I want to sell them to somebody who needs them. And if AI can make that sort of advertising work even better, that’s very good for the world, especially with digital infrastructure because that’s how the modern web has been built. But that’s not to say that addicting feeds so that you can show people more content is a good thing. So, I think that’s even what OpenAI would say is they want to find a way that can make the monetization upside of ads while still giving their users agency.

> **译**：Nathan Lambert：但在很多其他情况下，广告对商业激励机制而言其实是非常糟糕的。我认为理想的世界是，AI 的强大能力能够与那种积极的愿景相融合——比如，我是一个普通人，经营着一家小公司，我想要打造世界上最顶级的牛排刀，并把它卖给真正需要它的顾客。如果 AI 能让这种类型的广告效果变得更好，这对整个世界来说是一件大好事，尤其是配合数字基础设施，因为现代互联网本来就是这样构建起来的。但这并不是说，为了向人们展示更多内容而设计让人上瘾的信息流就是一件好事。因此，我认为甚至连 OpenAI 也会赞同这种说法：他们希望找到一种既能获得广告带来的商业化收益，同时又能赋予用户自主权的方法。

[03:34:45](https://www.youtube.com/watch?v=EV7WhVT270Q&t=12885s) And I personally would think that Google is probably going to be better at figuring out how to do this because they already have ad supply. If they figure out how to turn this demand in their Gemini app into useful ads, then they can turn it on. I don’t know if I think it’s this year, but there will be experiments with it.

> **译**：Nathan Lambert：而且我个人认为，谷歌（Google）可能更擅长摸索出如何做到这一点，因为他们本来就拥有现成的广告资源。如果他们能弄清楚如何将 Gemini 应用中的这种用户需求转化为有效的广告，他们随时可以将其变现。我不知道今年会不会实现，但他们肯定会进行相关的实验。

**Sebastian Raschka** [03:35:06](https://www.youtube.com/watch?v=EV7WhVT270Q&t=12906s)：I do think what holds companies back right now is really just that the competition is not doing it. It’s more like a reputation thing. I think people are just afraid right now of ruining their reputation or losing users- …because it would make headlines if someone launched these ads. But-

> **译**：Sebastian Raschka：我的确觉得，目前阻碍各大公司这样做的唯一原因，其实只是竞争对手们还没这么做。这更多是一个声誉方面的问题。我认为大家现在都很担心毁掉自己的品牌声誉或者导致用户流失——因为如果有哪家公司率先推出这些广告，肯定会成为各大媒体的头条新闻。不过——

**Nathan Lambert** [03:35:23](https://www.youtube.com/watch?v=EV7WhVT270Q&t=12923s)：Unless they were great, but the first ads won’t be great because it’s a hard problem that we don’t know how to solve.

> **译**：Nathan Lambert：除非广告做得极其出色。但第一批广告肯定不会好，因为这是一个我们目前还不知道该如何完美解决的难题。

**Sebastian Raschka** [03:35:28](https://www.youtube.com/watch?v=EV7WhVT270Q&t=12928s)：Yeah, I think also the first version of that will likely be something like on X, like the timeline where you have a promoted post sometimes in between. It’ll be something like that where it will say “promoted” or something small, and then there will be an image or something. I think right now the problem is who makes the first move.

> **译**：Sebastian Raschka：是的，我也觉得第一版广告很可能类似于 X（原 Twitter）平台上的形式，比如时间线里偶尔会穿插一条推广帖。它就会是那种形式，标注着“推广”或带有某种小型标识，旁边配有一张图片或类似的东西。我认为现在的问题在于，究竟谁会迈出这第一步。

**Nathan Lambert** [03:35:43](https://www.youtube.com/watch?v=EV7WhVT270Q&t=12943s)：If we go 10 years out, the proposition for ads is that you will make so much money on ads by having so many users- …that you can use this to fund better R&D and- …make better models, which is why- …like YouTube is dominating the market. Netflix is scared of YouTube. They make, I don’t know—I pay $28 a month for premium. They make at least $28 a month off of me and many other people, and they’re just creating such a dominant position in video. So I think that’s the proposition, which is that ads can give you a sustained advantage- …in what you’re spending per user. But there’s so much money in it right now that it’s like somebody starting that flywheel- is scary because it’s a long-term bet.

> **译**：Nathan Lambert：如果把时间线拉长到 10 年后，广告的商业逻辑在于：通过拥有庞大的用户基数，你能够从广告中赚取巨额利润……从而可以用这些资金来资助更好的研发（R&D），并……打造出更强大的模型。正因如此……比如 YouTube 正在统治整个市场。Netflix 甚至对 YouTube 感到畏惧。我不知道，我每个月支付 28 美元的高级会员费，而他们从我和许多其他用户身上赚取的收入至少也是这个数额，并且他们在视频领域正在建立起一种难以撼的绝对统治地位。所以，这就是其中的商业逻辑：广告能够让你在每个用户的支出上获得持续的优势。但目前其中的资金体量太庞大了，以至于迈出启动这个飞轮的第一步……会让人感到畏惧，因为它毕竟是一场长期的豪赌。

## Big acquisitions in 2026

**Lex Fridman** [03:36:29](https://www.youtube.com/watch?v=EV7WhVT270Q&t=12989s)：Do you think there’ll be some crazy big moves this year business-wise? Like Google or Apple acquiring Anthropic or something like this?

> **译**：Lex Fridman：你觉得今年在商业运作上会有什么疯狂的大动作吗？比如谷歌或苹果（Apple）收购 Anthropic 这样的公司？

**Nathan Lambert** [03:36:40](https://www.youtube.com/watch?v=EV7WhVT270Q&t=13000s)：Dario will never sell, but we are starting to see some types of consolidation, with Groq being valued at $20 billion and Scale AI for almost 30 billion. There are countless other deals structured in a way that is actually detrimental to the Silicon Valley ecosystem—these licensing deals where not everybody gets brought along, rather than a full acquisition that benefits the rank-and-file employees by getting their stock vested. That’s a big issue for Silicon Valley culture to address because the startup ecosystem is the lifeblood. If you join a startup, even if it’s not that successful, your startup very well might get acquired at a cheap premium and you’ll get paid out for your equity.

> **译**：Nathan Lambert：Dario 绝对是不会出售公司的，但我们确实开始看到一些行业整合正在发生，比如 Groq 的估值达到了 200 亿美元，Scale AI 的估值接近 300 亿美元。还有无数其他的交易结构，其实对硅谷的整个生态系统是有害的——比如那些并没有让所有员工都雨露均沾的许可协议（Licensing deals），而不是通过全面收购来让普通员工的股票得以行权变现。对于硅谷文化而言，这是一个亟待解决的重大问题，因为初创企业生态系统正是这里的命脉。如果你加入了一家初创公司，哪怕它并没有取得巨大的成功，你的公司也很有可能会被以一个相对较低的溢价收购，而你也能通过自己的股权套现。

[03:37:24](https://www.youtube.com/watch?v=EV7WhVT270Q&t=13044s) And these licensing deals are essentially taking the top talent a lot of the time. I think the deal for Groq to NVIDIA is rumored to be better for the employees, but it is still this antitrust-avoiding thing. I think that this trend of consolidation will continue. Me and many smart people I respect have been expecting consolidation to have happened sooner, but it seems like things are starting to turn. But at the same time, you have companies raising ridiculous amounts of money for reasons that I don’t understand. I’m like, “I don’t know why you’re taking that money.” So it’s maybe mixed this year, but some consolidation pressure is starting.

> **译**：这些授权协议在很多时候实际上是为了吸收顶尖人才。我认为传闻中 Groq 与英伟达的交易对员工更好，但这仍然是一种规避反垄断审查的做法。我认为这种行业整合的趋势会继续下去。我和许多我尊重的聪明人都曾预计整合会发生得更早，但现在事情似乎开始转变了。但与此同时，有些公司以我无法理解的原因筹集了荒谬巨额资金。我想，“我不知道你们为什么要拿这笔钱。”所以今年情况可能比较复杂，但一些整合压力正在开始显现。

**Lex Fridman** [03:38:04](https://www.youtube.com/watch?v=EV7WhVT270Q&t=13084s)：What kind of surprising consolidation do you think we’ll see? You say Anthropic is a “never.” I mean, Groq is a big one—Groq with a Q, by the way.

> **译**：莱克斯·弗里德曼：你认为我们会看到什么样令人惊讶的整合？你说安东尼克（Anthropic）是“绝对不可能”。我的意思是，Groq 是一个大玩家——顺便说一句，Groq 的 Groq 是带 Q 的。

**Nathan Lambert** [03:38:12](https://www.youtube.com/watch?v=EV7WhVT270Q&t=13092s)：Yeah. There’s just a lot of startups and there’s a very high premium on AI startups. So there could be a lot of $10 billion range acquisitions, which is a really big acquisition for a startup that was maybe founded a year ago. I think Manus.ai—this company based in Singapore that was founded eight months ago and then had a $2 billion exit. I think there will be some other big multi-billion dollar acquisitions, like Perplexity.

> **译**：内森·兰伯特：是的。初创公司数量众多，而且人工智能初创公司的估值溢价非常高。因此可能会出现大量 100 亿美元左右的收购，对于一家可能在一年前才成立的初创公司来说，这是一笔非常大的收购。我认为 Manus.ai 这家总部位于新加坡的公司成立八个月后就实现了 20 亿美元的退出。我认为还会有其他一些数十亿美元的大型收购，比如 Perplexity。

**Lex Fridman** [03:38:39](https://www.youtube.com/watch?v=EV7WhVT270Q&t=13119s)：Like Perplexity, right?

> **译**：莱克斯·弗里德曼：比如 Perplexity，对吧？

**Nathan Lambert** [03:38:40](https://www.youtube.com/watch?v=EV7WhVT270Q&t=13120s)：Yeah, people rumor them to Apple. I think there’s a lot of pressure and liquidity in AI. There’s pressure on big companies to have outcomes, and I would guess that a big acquisition gives people leeway to then tell the next chapter of that story.

> **译**：内森·兰伯特：是的，有传言说苹果看中了他们。我认为人工智能领域存在很大的压力和流动性。大公司面临着必须产出成果的压力，我猜一笔大型收购能给人们留出余地，去讲述下一个阶段的故事。

**Lex Fridman** [03:38:56](https://www.youtube.com/watch?v=EV7WhVT270Q&t=13136s)：I mean, yeah, we’ve been talking about code. Maybe somebody acquires Cursor.

> **译**：莱克斯·弗里德曼：我是说，是的，我们一直在讨论代码。也许会有人收购 Cursor。

**Nathan Lambert** [03:39:02](https://www.youtube.com/watch?v=EV7WhVT270Q&t=13142s)：They’re in such a good position because they have so much user data. And we talked about continual learning and stuff; they had one of the most interesting blog posts. They mentioned that their new Composer model was a fine-tune of one of these large Mixture of Experts models from China. You can know that from gossip or because the model sometimes responds in Chinese, which none of the American models do. They had a blog post where they said, “We’re updating the model weights every 90 minutes based on real-world feedback from people using it.” Which is the closest thing to real-world RL happening on a model, and it was just right there in one of their blog posts.

> **译**：内森·兰伯特：他们处于非常有利的地位，因为他们拥有如此多的用户数据。我们讨论过持续学习之类的话题；他们发表了一篇最有趣的博客文章。他们提到，他们的新 Composer 模型是对中国这些大型混合专家模型（MoE）之一的微调。你可以通过坊间传闻得知这一点，或者因为该模型有时会用中文回复，而美国没有任何模型会这样做。他们在一篇博客文章中说：“我们根据使用它的用户的现实世界反馈，每 90 分钟更新一次模型权重。”这最接近于在模型上发生现实世界的强化学习，而这恰好就写在他们的一篇博客文章里。

**Lex Fridman** [03:39:36](https://www.youtube.com/watch?v=EV7WhVT270Q&t=13176s)：That’s incredible.

> **译**：莱克斯·弗里德曼：这太不可思议了。

**Nathan Lambert** [03:39:36](https://www.youtube.com/watch?v=EV7WhVT270Q&t=13176s)：—which is super cool.

> **译**：内森·兰伯特：——这真的超级酷。

**Lex Fridman** [03:39:38](https://www.youtube.com/watch?v=EV7WhVT270Q&t=13178s)：And by the way, I should say I use Composer a lot because one of the benefits it has is it’s fast.

> **译**：莱克斯·弗里德曼：顺便说一句，我应该说我经常使用 Composer，因为它的优点之一就是速度快。

**Nathan Lambert** [03:39:43](https://www.youtube.com/watch?v=EV7WhVT270Q&t=13183s)：I need to try it because everybody says this.

> **译**：内森·兰伯特：我也得试试，因为每个人都这么说。

**Lex Fridman** [03:39:45](https://www.youtube.com/watch?v=EV7WhVT270Q&t=13185s)：And there’ll be some IPOs potentially. You think Anthropic, OpenAI, xAI?

> **译**：莱克斯·弗里德曼：潜在地还会有一些首次公开募股（IPO）。你认为 Anthropic、OpenAI、xAI 会上市吗？

**Nathan Lambert** [03:39:51](https://www.youtube.com/watch?v=EV7WhVT270Q&t=13191s)：They can all raise so much money so easily that they don’t feel a need to… So long as fundraising is easy, they’re not going to IPO because public markets apply pressure.

> **译**：内森·兰伯特：它们都可以非常轻松地筹集到如此巨额的资金，以至于它们觉得没有必要……只要融资很容易，它们就不会去 IPO，因为公开市场会施加压力。

[03:40:00](https://www.youtube.com/watch?v=EV7WhVT270Q&t=13200s) I think we’re seeing in China that the ecosystem’s a little different, with both MiniMax and Z.ai applying for filing IPO paperwork, which will be interesting to see how the Chinese market reacts. I actually would guess that it’s going to be similarly hypey to the US so long as all this is going, and not based on the realities that they’re both losing a ton of money. I wish more of the American gigantic AI startups were public because it would be very interesting to see how they’re spending their money and have more insight. And also just to give people access to investing in these, because I think that they’re the companies of the era. And the tradition is now for so many of the big startups in the US to not go public.

> **译**：我认为我们在中国看到生态系统略有不同，MiniMax 和 Z.ai 都提交了 IPO 申请文件，看看中国市场将如何反应将是非常有趣的。实际上我猜，只要这一切仍在进行，它就会像美国一样充满炒作，而不是基于两者都在亏损巨资的现实。我希望更多美国庞大的人工智能初创公司能够上市，因为观察它们如何花钱并获得更多见解将是非常有趣的。而且也为了让人们有机会投资这些公司，因为我认为它们是这个时代的公司。而现在许多美国大型初创公司的传统是不上市。

[03:40:43](https://www.youtube.com/watch?v=EV7WhVT270Q&t=13243s) It’s like we’re still waiting for Stripe and their IPO, but Databricks definitely didn’t; they raised like a Series G or something. And I just feel like it’s a kind of a weird equilibrium for the market where I would like to see these companies go public and evolve in that way that a company can.

> **译**：这就好像我们仍在等待 Stripe 及其 IPO，但 Databricks 绝对没有上市；他们筹集了类似 G 轮左右的资金。我只是觉得对市场而言这是一种奇怪的平衡，我希望看到这些公司上市并以公司所能有的那种方式演进。

## Future of OpenAI, Anthropic, Google DeepMind, xAI, Meta

**Lex Fridman** [03:41:01](https://www.youtube.com/watch?v=EV7WhVT270Q&t=13261s)：You think 10 years from now some of the frontier model companies are still around? Anthropic, OpenAI?

> **译**：莱克斯·弗里德曼：你认为 10 年后一些前沿模型公司还会存在吗？Anthropic、OpenAI 呢？

**Nathan Lambert** [03:41:08](https://www.youtube.com/watch?v=EV7WhVT270Q&t=13268s)：I definitely don’t see it to be a winner-takes-all unless there truly is some algorithmic secret that one of them finds that lets this flywheel. Because the development path is so similar for all of them. Google and OpenAI have all the same products, and Anthropic’s more focused, but when you talk to people, it sounds like they’re solving a lot of the same problems. So I think… there’s offerings that’ll spread out. It’s a very big cake that’s being made that people are going to take money out of.

> **译**：内森·兰伯特：我绝对不认为这是一个赢者通吃的局面，除非其中某一家真的找到了某种能让这个飞轮运转的算法秘密。因为它们所有人的发展路径都太相似了。谷歌和 OpenAI 拥有所有相同的产品，Anthropic 更专注，但当你与人们交谈时，听起来他们正在解决许多相同的问题。所以我认为……会有各种不同的产品方案涌现出来。这是一个正在做大的蛋糕，人们将从中分得一杯羹。

**Lex Fridman** [03:41:36](https://www.youtube.com/watch?v=EV7WhVT270Q&t=13296s)：I don’t want to trivialize it, but OpenAI and Anthropic are primarily LLM service— —providers. And some of the other companies like Google and xAI, linked to X, do other stuff— —too. And so it’s very possible if AI becomes more commodified that the companies that are just providing LLMs will die.

> **译**：莱克斯·弗里德曼：我不想将其简单化，但 OpenAI 和 Anthropic 主要提供大语言模型（LLM）服务。而谷歌和与 X 关联的 xAI 等其他一些公司也在做其他事情。因此，如果人工智能变得更加商品化，那些仅仅提供大语言公司的公司很可能会消亡。

**Sebastian Raschka** [03:42:00](https://www.youtube.com/watch?v=EV7WhVT270Q&t=13320s)：I think the advantage they have is they have a lot of users, and I think they will just pivot. Like Anthropic, I think, pivoted. I don’t think they originally planned to work on code, but it happened that they found, “Okay, this is a nice niche and now we are comfortable in this niche and we push on this niche.” And I can see the same thing once… Let’s say hypothetically speaking, I’m not sure if it will be true, but let’s say Google takes all the market share of the general chatbot. Maybe OpenAI will then be focused on some other sub-topic— —like… They have too many users to go away in the foreseeable future, I think.

> **译**：塞巴斯蒂安·拉斯施卡：我认为它们拥有的优势是拥有大量用户，我认为它们会直接转型。就像 Anthropic，我认为它转型了。我不认为他们最初计划从事代码开发，但巧合的是他们发现，“好吧，这是一个很好的细分市场，现在我们在这个细分市场感到舒适，并在该细分市场持续推进。”我可以想象同样的事情一旦发生……假设从假想的角度来说，我不确定这是否会成为现实，但假设谷歌占据了通用聊天机器人的全部市场份额。也许 OpenAI 随后会专注于其他一些子主题——比如……我认为它们的拥护者太多了，在可预见的未来不会消亡。

**Lex Fridman** [03:42:37](https://www.youtube.com/watch?v=EV7WhVT270Q&t=13357s)：I think Google is always ready to say, “Hold my beer,” with AI mode.

> **译**：莱克斯·弗里德曼：我认为谷歌随时准备凭借 AI 模式说一句：“扶我起来。”

**Nathan Lambert** [03:42:40](https://www.youtube.com/watch?v=EV7WhVT270Q&t=13360s)：I think the question is if the companies can support the valuations. I’d see the AI companies being looked at in some ways like AWS, Azure, and GCP, which are all competing in the same space and all very successful businesses. There’s a chance that the API market is so unprofitable that they go up and down the stack to products and hardware. They have so much cash that they can build power plants and build data centers, which is a durable advantage now. But there’s also just a reasonable outcome that these APIs are so valuable and so flexible for developers that they become the likes of something like AWS. But AWS and Azure are also going to have these APIs, so five or six people competing in the API market is hard. So maybe that’s why they get squeezed out.

> **译**：内森·兰伯特：我认为问题在于这些公司能否支撑起这些估值。在我看来，人工智能公司在某些方面类似于 AWS、Azure 和 GCP，它们在同一领域竞争且都是非常成功的业务。API 市场可能无利可图，以至于它们不得不向栈的上下游延伸到产品和硬件。它们拥有如此多的现金，以至于可以建造发电厂和数据中心，这现在成了一种持久的优势。但也有可能出现一种合理的结局，即这些 API 对开发者而言极具价值且极其灵活，以至于它们变得类似于 AWS 这样的存在。但 AWS 和 Azure 也将拥有这些 API，因此五六家公司在 API 市场竞争是艰难的。所以也许这就是它们被挤出的原因。

**Lex Fridman** [03:43:27](https://www.youtube.com/watch?v=EV7WhVT270Q&t=13407s)：You mentioned “RIP LLaMA.” Is there a path to winning for Meta?

> **译**：莱克斯·弗里德曼：你提到了“RIP LLaMA”（拉玛已死）。Meta 还有通往胜利的路径吗？

**Nathan Lambert** [03:43:32](https://www.youtube.com/watch?v=EV7WhVT270Q&t=13412s)：I think nobody knows. They’re moving a lot, so they’re signing licensing deals with Black Forest Labs, which is image generation, or Midjourney. So I think in some ways, on the product and consumer-facing AI front, it’s too early to tell. I think they have some people that are excellent and very motivated being close to Zuckerberg. So I think that there’s still a story to unfold there. Llama is a bit different, where Llama was the most focused expression of the organization. And I don’t see Llama being supported to that extent anymore. I think it was a very successful brand for them, so they still might do some part of participation in the open ecosystem or continue the Llama brand into a different service, because people know what Llama is.

> **译**：内森·兰伯特：我想谁也不知道。他们正在做很多调整，比如他们正在与黑森林实验室（Black Forest Labs，专注于图像生成）或 Midjourney 签署授权协议。所以我认为在产品和面向消费者的人工智能前沿方面，现在下定论还为时过早。我认为他们有一些非常优秀且积极性很高的人才，紧跟在扎克伯格身边。所以我认为那里仍有一段故事有待展开。Llama 有点不同，Llama 曾经是该组织最专注的表达。而且我看到 Llama 不会再受到这种程度的支持了。我认为对他们来说这是一个非常成功的品牌，所以他们可能仍会参与开放生态系统的某些部分，或者将 Llama 品牌延续到不同的服务中，因为人们知道 Llama 是什么。

**Lex Fridman** [03:44:21](https://www.youtube.com/watch?v=EV7WhVT270Q&t=13461s)：You think there’s a Llama 5?

> **译**：莱克斯·弗里德曼：你认为会有 Llama 5 吗？

**Nathan Lambert** [03:44:24](https://www.youtube.com/watch?v=EV7WhVT270Q&t=13464s)：Not an open weight one.

> **译**：内森·兰伯特：不会是开源权重的版本。

**Sebastian Raschka** [03:44:26](https://www.youtube.com/watch?v=EV7WhVT270Q&t=13466s)：It’s interesting. Just to recap a bit, I mean, Llama was the pioneering open-weight model—Llama 1, 2, 3, a lot of love. But I think then what happened, just hypothesizing or speculating, is that the leaders at Meta, like the upper executives, got very excited about Llama because they saw how popular it was in the community. And then I think the problem was trying to use the open source to make a bigger splash. It felt forced, like developing these very big Llama 4 models just to be on the top of the benchmarks.

> **译**：Sebastian Raschka：这挺有意思的。简单回顾一下，我的意思是，Llama 是开创性的开放权重模型——Llama 1、2、3 代，备受喜爱。但后来发生的事情，按我的假设或推测，是 Meta 的高层领导、高管们因为看到 Llama 在社区里如此受欢迎而感到非常兴奋。然后问题就在于，他们试图利用开源来制造更大的声势。这感觉有点勉强，就像是为了冲上基准测试榜首而开发这些非常庞大的 Llama 4 模型一样。

[03:45:09](https://www.youtube.com/watch?v=EV7WhVT270Q&t=13509s) But I don’t think the goal of Llama models is to be on top of the benchmarks beating, let’s say, ChatGPT or other models. I think the goal was to have a model that people can use, trust, modify, and understand. That includes having smaller models; they don’t have to be the best models. And what happened was just these models were—of course, the benchmarks suggest that they were better than they were because I think they had specific models trained on preferences so that they performed well on the benchmarks. That’s kind of this overfitting thing to force it to be the best. But then at the same time, they didn’t do the small models that people could use, and no one could run these big models.

> **译**：Sebastian Raschka：但我不认为 Llama 模型的目标是在基准测试中名列前茅并击败 ChatGPT 或其他模型。我认为其目标是打造一个人们能够使用、信任、修改和理解的模型。这其中也包括拥有较小的模型；它们不一定非得是最好的模型。而实际情况是，这些模型——当然，基准测试显示它们的表现比实际更好，因为我认为他们针对偏好训练了特定的模型，使其在基准测试中表现优异。这有点像那种为了强行做到最好而产生的过拟合现象。但与此同时，却没有推出人们能实际使用的小模型，而这些大模型谁也跑不动。

[03:45:45](https://www.youtube.com/watch?v=EV7WhVT270Q&t=13545s) And then there was kind of a weird thing. I think it’s just because people got too excited about headlines pushing the frontier. I think that’s it.

> **译**：Sebastian Raschka：然后就出现了一件有点奇怪的事情。我想这纯粹是因为大家对推动前沿进展的头条新闻过于兴奋了。我觉得就是这样。

**Lex Fridman** [03:45:54](https://www.youtube.com/watch?v=EV7WhVT270Q&t=13554s)：And too much on the benchmark-sync side.

> **译**：Lex Fridman：而且在追逐基准测试方面投入了太多精力。

**Sebastian Raschka** [03:45:56](https://www.youtube.com/watch?v=EV7WhVT270Q&t=13556s)：It’s too much work.

> **译**：Sebastian Raschka：这工作量太大了。

**Nathan Lambert** [03:45:57](https://www.youtube.com/watch?v=EV7WhVT270Q&t=13557s)：I think it imploded under internal political fighting and misaligned incentives. The researchers want to build the best models, but there’s a layer of organization— …and management that is trying to demonstrate that they do these things. There are a lot of pieces and rumors where some horrible technical decision was made, and it just seems like it got too bad where it all just crashed out.

> **译**：Nathan Lambert：我认为它是内部政治斗争和激励错位导致了内爆。研究人员想要构建最好的模型，但中间有一层组织和管理层，他们正试图证明自己做成了这些事。有很多片段和传言称做出了一些糟糕的技术决策，情况似乎变得太糟糕以至于彻底崩盘了。

**Lex Fridman** [03:46:24](https://www.youtube.com/watch?v=EV7WhVT270Q&t=13584s)：Yeah, but we should also give huge props to Mark Zuckerberg. I think it comes from Mark actually, from the top of the leadership, saying open source is important. The fact that that exists means there could be a Llama 5, where they learn the lessons from the benchmark-syncing and say, “We’re going to be GPT-OSS—” “…and provide a really awesome library of open source.”

> **译**：Lex Fridman：是的，但我们也应该向马克·扎克伯格致以崇高的敬意。我认为这实际上来自马克，来自最高领导层，是他说开源很重要。这一点能够存在，就意味着可能会有 Llama 5，他们会从追逐基准测试中吸取教训，并表示“我们要成为 GPT-OSS——并提供一个真正棒极了的开源库”。

**Nathan Lambert** [03:46:51](https://www.youtube.com/watch?v=EV7WhVT270Q&t=13611s)：What people say is that there’s a debate between Mark and Alexander Wang, who is very bright but much more against open source. To the extent that he has a lot of influence over the AI org, it seems much less likely, because Mark brought him in for fresh leadership in directing AI. And if being open or closed is no longer the defining nature of the model, I don’t expect that to be a defining argument between Mark and Alex. They’re both very bright, but I have a hard time understanding all of it because Mark wrote this piece in July of 2024, which was probably the best blog post at the time, making the case for open source AI. And then July 2025 came around and it was like, “We’re reevaluating our relationship with open source.” So it’s just kind of…

> **译**：Nathan Lambert：大家都在说，马克与亚历山大·王（Alexander Wang）之间存在争论，后者非常聪明，但对开源持更加反对的态度。鉴于他对 AI 组织有很大的影响力，这种情况似乎就不太可能发生，因为马克请他是为了给 AI 领导层注入新鲜血液来指导 AI。如果开源还是闭源不再是模型的定义属性，我预计这不会成为马克和亚历克斯之间决定性的争论点。他们都很聪明，但我很难完全理解这一切，因为马克在 2024 年 7 月写了那篇文章——这可能是当时最好的博客文章，为开源 AI 进行了强有力的辩护。然后到了 2025 年 7 月，情况却变成了“我们正在重新评估与开源的关系”。所以这有点……

**Sebastian Raschka** [03:47:42](https://www.youtube.com/watch?v=EV7WhVT270Q&t=13662s)：But I think also the problem—well, we may have been a bit too harsh, and that caused some of that. I mean, we as open source developers or the open source community. Because even though the model was maybe not what everyone hoped for, it got a lot of backlash. I think that was a bit unfortunate because as a company, they were hoping for positive headlines. Instead of just getting no headlines or positive headlines, they got negative headlines. And then it kind of reflected badly on the company. It’s maybe a spite reaction, almost like, “Okay, we tried to do something nice, we tried to give you something cool like an open source model, and now you are being negative about us.” So in that sense, it looks like, “Well, maybe then we’ll change our mind.” I don’t know.

> **译**：Sebastian Raschka：但我也觉得问题在于——嗯，我们可能有点过于严厉了，这也导致了部分结果。我是说，作为开源开发者或开源社区的我们。因为尽管那个模型可能不是每个人所希望的那样，但它遭到了很多反对声。我觉得这有点不幸，因为作为一家公司，他们希望看到的是正面头条。然而他们没有得到无声或正面头条，反而得到了负面头条。这在某种程度上对公司产生了不好的影响。这可能是一种赌气式的反应，差不多就像是：“好吧，我们试图做点好事，我们试图给你们一些像开源模型这样酷的东西，而现在你们却对我们冷嘲热讽。”所以从这个意义上说，看起来就像是：“好吧，那我们也许会改变主意。”我不知道。

**Lex Fridman** [03:48:38](https://www.youtube.com/watch?v=EV7WhVT270Q&t=13718s)：Yeah, that’s where the dynamics of discourse on— …X can lead us as a community astray. Because sometimes it feels random; people pick the things they like and don’t like. I mean, you can see the same thing with Grok 4.1 and Grok Code Fast 1.0. I don’t think, vibe-wise, people love it publicly. But a lot of people use it. So if you look at Reddit and X, they don’t really give it praise from the programming community— … but, like, they use it. And the same thing with probably Llama. I don’t understand the dynamics of either positive hype or negative hype. I don’t understand it.

> **译**：Lex Fridman：是的，这就是 X 上的舆论动态会将我们整个社区带入歧途的地方。因为有时它感觉很随机；人们挑选自己喜欢和不喜欢的东西。我的意思是，你在 Grok 4.1 和 Grok Code Fast 1.0 上也能看到同样的情况。从氛围上讲，我认为大家并不在公开场合表现得有多喜欢它。但很多人都在用它。所以如果你看看 Reddit 和 X，编程社区并没有真正对它大加赞赏——但他们就是会用它。Llama 大概也是如此。我实在搞不懂无论是正面炒作还是负面炒作背后的动态。我真的不懂。

**Nathan Lambert** [03:49:25](https://www.youtube.com/watch?v=EV7WhVT270Q&t=13765s)：I mean, one of the stories of 2025 is the US filling the gap of Llama, which is all the rise of these Chinese open-weight models- … to the point where I was like, “That was the single issue I’ve spent a lot of energy on in the last five months,” which is trying to do policy work- … to get the US to invest in this.

> **译**：Nathan Lambert：我的意思是，2025 年的故事之一就是美国来填补 Llama 留下的空白，这恰恰是这些中国开放权重模型的崛起——以至于我当时想：“这是我过去五个月里花费了大量精力去处理的唯一问题，”也就是试图开展政策工作——让美国在这方面进行投资。

**Lex Fridman** [03:49:41](https://www.youtube.com/watch?v=EV7WhVT270Q&t=13781s)：So just tell me the story of Adam.

> **译**：Lex Fridman：那就跟我讲讲亚当（Adam）的故事吧。

**Nathan Lambert** [03:49:43](https://www.youtube.com/watch?v=EV7WhVT270Q&t=13783s)：Adam Project is… It started as me calling it the American DeepSeek Project, which doesn’t really work for DC audiences, but it’s the story of what is the most impactful thing I can do with my career. These Chinese open-weight models are cultivating a lot of power and there is a lot of demand for building on open models, especially in enterprises in the US that are very cagey about Chinese models.

> **译**：Nathan Lambert：亚当计划是……它最初被我称为“美国 DeepSeek 计划”，这在华盛顿特区（DC）的受众中不太吃香，但它讲述的是我可以用我的职业生涯做出的最具影响力的事情是什么。这些中国的开放权重模型正在积聚强大的力量，而且对于基于开源模型进行构建的需求非常巨大，特别是对那些对中国模型心存戒备的美国企业而言。

**Lex Fridman** [03:50:06](https://www.youtube.com/watch?v=EV7WhVT270Q&t=13806s)：Looking at Perplexity, The Adam Project—American Truly Open Models—is a US-based initiative to build and host high-quality, genuinely open-weight AI models and supporting infrastructure explicitly aimed at competing with and catching up to China’s rapidly advancing open-source AI ecosystem.

> **译**：Lex Fridman：根据 Perplexity 的搜索，“亚当计划”（The Adam Project，意为“美国真正开放的模型”）是一项美国本土倡议，旨在构建和托管高质量、真正开放权重的 AI 模型及配套基础设施，其明确目标是与中国飞速发展的开源 AI 生态系统展开竞争并迎头赶上。

**Nathan Lambert** [03:50:25](https://www.youtube.com/watch?v=EV7WhVT270Q&t=13825s)：I think the one-sentence summary would be that—or two sentences. One is a proposition that open models are going to be an engine for AI research because that is what people start with; therefore, it’s important to own them. And the second one is, therefore, the US should be building the best models so that the best research happens in the US and those US companies take the value from being the home of where AI research is happening. Without more investment in open models, we have all the plots on the website where it’s like, “Qwen, Qwen, Qwen, Qwen,” and it’s all these models that are excellent from these Chinese companies that are cultivating influence in the US and internationally.

> **译**：Nathan Lambert：我想一句话总结就是——或者两句话。第一条主张是开源模型将成为 AI 研究的引擎，因为这就是人们起步的基础；因此，掌握它们至关重要。第二条是，因此美国应该构建最好的模型，以便最好的研究发生在美国，并由这些美国公司从成为 AI 研究发生地中获取价值。如果没有对开源模型的更多投资，我们在网站上就会看到到处都是这样的图表：“Qwen、Qwen、Qwen、Qwen”，全都是这些来自中国公司的优秀模型，它们正在美国乃至国际上培养影响力。

[03:51:07](https://www.youtube.com/watch?v=EV7WhVT270Q&t=13867s) And the US is spending way more on AI. The ability to create open models that are half a generation or a generation beyond what the cutting edge of closed labs is costs roughly $100 million, which is a lot of money, but not compared to what these companies have. Therefore, we need a centralizing force of people who want to do this. I think we got signed engagement from people pretty much across the full stack, including policy.

> **译**：Nathan Lambert：而且美国在 AI 上的支出要多得多。创造出领先于闭源实验室前沿水平半代或一代的开源模型，其成本大约为 1 亿美元，这虽然是一笔巨款，但与这些公司拥有的资金相比就不算什么了。因此，我们需要一股将想要做这件事的人凝聚起来的力量。我认为我们已经获得了几乎全栈各个领域（包括政策领域）人员的签约参与。

**Lex Fridman** [03:51:33](https://www.youtube.com/watch?v=EV7WhVT270Q&t=13893s)：So there has been support from the administration?

> **译**：Lex Fridman：所以政府行政部门给予了支持吗？

**Nathan Lambert** [03:51:36](https://www.youtube.com/watch?v=EV7WhVT270Q&t=13896s)：I don’t think anyone technically in government has signed it publicly, but I know that people that have worked in AI policy, both in the Biden and Trump administrations, are very supportive of trying to promote open-source models in the US. I think, for example, AI2 got a grant from the NSF for $100 million over four years, which is the biggest CS grant the NSF has ever awarded, for AI2 to attempt this, and I think it’s a starting point. But the best results happen when there are multiple organizations building models because they can cross-pollinate ideas and build this ecosystem. It doesn’t work if it’s just Llama releasing models to the world, because Llama could go away. The same thing applies for AI2; I can’t be the only one building models.

> **译**：Nathan Lambert：我认为政府内部在技术上还没有人公开签署，但我知道无论是在拜登政府还是特朗普政府中从事过 AI 政策工作的人，都非常支持在美国努力推广开源模型。例如，我认为 AI2 从美国国家科学基金会（NSF）获得了为期四年、总额 1 亿美元的资助——这是 NSF 颁发过的最大一笔计算机科学资助——用于让 AI2 尝试这一目标，我认为这是一个起点。但最好的结果往往发生在有多家组织在构建模型的时候，因为它们可以互相启发、传播创意并构建这个生态系统。如果只是靠 Llama 向世界发布模型是行不通的，因为 Llama 可能会消失。AI2 也是同理；不能只有我一个人在构建模型。

[03:52:24](https://www.youtube.com/watch?v=EV7WhVT270Q&t=13944s) It becomes a lot of time spent on talking to people, whether they’re in policy… I know NVIDIA is very excited about this. I think Jensen Huang has been specifically talking about the urgency for this, and they’ve done a lot more in 2025, where the Nemotron 3 models are more of a focus. They’ve started releasing some data along with NVIDIA’s open models and very few companies do this, especially of NVIDIA’s size. So there are signs of progress. We hear about Reflection AI where they say their two-billion-dollar fundraise is dedicated to building US open models, and their announcement tweet reads like a cultural tide starting to turn.

> **译**：这需要花大量时间与人们沟通，无论他们是否从事政策工作……我知道英伟达对此非常兴奋。我认为黄仁勋一直在专门谈论这件事的紧迫性，他们在 2025 年做了更多的工作，将 Nemotron 3 模型作为重点。他们开始与英伟达的开源模型一起发布一些数据，鉴于英伟达的规模，很少有公司能做到这一点。因此，有迹象表明取得了进展。我们听说 Reflection AI 称他们二十亿美元的融资专门用于构建美国开源模型，他们的官宣推文读起来就像一场文化浪潮开始转变。

[03:53:09](https://www.youtube.com/watch?v=EV7WhVT270Q&t=13989s) I think in July was when we had four or five DeepSeek-caliber Chinese open-weight models and zero from the US. That’s the moment where I released this and was like, “I guess I have to spend energy on this because nobody else is gonna do it.” So it takes a lot of people contributing together. I’m not saying the Adam Project is the only thing moving the ecosystem, but it’s people like me doing this sort of thing to get the word out.

> **译**：我想是在 7 月份左右，当时我们有四五款 DeepSeek 级别的中国开源权重模型，而美国却为零。那就是我发布这个项目时的时刻，当时我想：“我想我必须在这上面投入精力，因为没有其他人会这么做。”因此，这需要很多人共同贡献。我并不是说亚当项目（Adam Project）是唯一推动生态系统的东西，而是像我这样的人在做这类事情来宣传它。

## Manhattan Project for AI

**Sebastian Raschka** [03:53:35](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14015s)：Do you like the 2025 America’s AI Action Plan? That includes open source stuff. The White House AI Action Plan includes a dedicated section titled “Encourage Open-Source and Open-Weight AI,” defining such models and arguing they have unique value for innovation and startups.

> **译**：塞巴斯蒂安·拉斯chk：你喜欢 2025 年的美国人工智能行动计划（America's AI Action Plan）吗？其中包含了开源相关的内容。白宫人工智能行动计划包含了一个专门的章节，题为“鼓励开源和开放权重人工智能”，定义了此类模型，并论证了它们对于创新和初创企业的独特价值。

**Nathan Lambert** [03:53:52](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14032s)：Yeah. I mean, the AI Action Plan is just a plan, but I think it’s maybe the most coherent policy document that has come out of the administration, and I hope that it largely succeeds. I know people that have worked on it. The challenge is taking policy and making it real, and I have no idea how to do this as an AI researcher, but largely a lot of things in that were very real. There’s a huge build-out of AI in the country, and while there are issues people hear about, from water use to whatever, we should be able to build things in this country without ruining places in the process. It’s worthwhile to spend energy on.

> **译**：内森·兰伯特：是的。我的意思是，人工智能行动计划仅仅是一个计划，但我认为它可能是本届政府出台的最连贯的政策文件，我希望它能大获成功。我认识一些参与其中的人。挑战在于将政策变为现实，作为一个人工智能研究人员，我完全不知道该怎么做，但其中的很多事情在很大程度上是非常现实的。这个国家正在进行大规模的人工智能基础设施建设，虽然人们听到了一些问题，从水资源使用到其他方面，但我们应该能够在不破坏当地环境的情况下在这个国家建设这些设施。在这上面花精力是值得的。

[03:54:35](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14075s) I think that’s a role for the federal government. They set the agenda. And setting the agenda so that open-weight should be a first consideration is a large part of what they can do to get people thinking about it.

> **译**：我认为这是联邦政府的角色。他们设定议程。设定议程让开源权重成为首要考虑因素，是他们让人们思考这一问题的重要方式。

**Sebastian Raschka** [03:54:49](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14089s)：Also, for education and talent, it’s very important. Otherwise, if there are only closed models, how do you get the next generation of people contributing? You would only be able to learn after you joined a company, but at that point, how do you identify and hire talented people? I think open source is essential for educating the population and training the next generation of researchers. It’s the only way.

> **译**：塞巴斯蒂安·拉斯chk：此外，对于教育和人才来说，这也非常重要。否则，如果只有闭源模型，你如何让下一代人参与进来？你只有在加入公司后才能开始学习，但到了那个时候，你又该如何识别和招聘有才华的人呢？我认为开源对于教育大众和培养下一代研究人员至关重要。这是唯一的途径。

**Nathan Lambert** [03:55:24](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14124s)：The way that I could’ve gotten this to go more viral was to tell a story of Chinese AI integrating with an authoritarian state, becoming ASI and taking over the world, and therefore we need our own American models. But it’s very intentional why I talk about innovation and science in the US, because I think it’s both more realistic as an outcome and it’s a world that I would like to manifest.

> **译**：内森·兰伯特：我本可以使之更具病毒式传播性的方法，是讲述一个中国人工智能与威权国家融合、成为通用超级智能（ASI）并接管世界的故事，因此我们需要我们自己的美国模型。但我谈论美国的创新和科学是非常刻意的，因为我认为这既是一个更现实的结果，也是一个我希望实现的愿景。

**Sebastian Raschka** [03:55:47](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14147s)：I would say, though, that any open-weight model is a valuable model.

> **译**：塞巴斯蒂安·拉斯chk：不过，我想说，任何开源权重的模型都是有价值的模型。

**Nathan Lambert** [03:55:55](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14155s)：Yeah. And my argument is that we should be in a leading position. But I think it’s worth saying it so simply because there are still voices in the AI ecosystem that say we should consider banning the release of open models due to the safety risks. And I think it’s worth adding that, effectively, that’s impossible without the US having its own Great Firewall, which is known to not work that well. The cost for training these models, whether it’s one to a hundred million dollars, is attainable to a huge amount of people in the world that want to have influence, so these models will be getting trained all over the world. We want this information and these tools to flow freely across the world and into the US so that people can use them and learn from them.

> **译**：内森·兰伯特：是的。我的论点是我们应该处于领先地位。但我认为值得如此简单地直言不讳，因为人工智能生态系统中仍然有一些声音认为，出于安全风险，我们应该考虑禁止发布开源模型。我认为值得补充的是，如果不让美国拥有自己的防火长城（而这众所周知并不能很好地发挥作用），这实际上是不可能的。无论训练这些模型的成本是一千万还是一个亿美金，对于世界上大量想要施加影响的人来说都是 attainable（可承受）的，因此这些模型将在世界各地得到训练。我们希望这些信息和工具能够在世界各地以及美国境内自由流动，以便人们能够使用它们并从中学习。

[03:56:47](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14207s) Stopping that would be such a restructuring of our internet that it seems impossible.

> **译**：阻止这一切将是对我们互联网的如此重大的重组，以至于显得不可能。

**Sebastian Raschka** [03:56:51](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14211s)：Do you think maybe the big open-weight models from China are actually a good thing for US companies? You mentioned earlier they are usually one generation behind in terms of what they release open source. For example, gpt-oss-120b might not be the cutting-edge model, or Gemini 3 might not be, because they want to ensure it is safe. But when these companies see that DeepSeek-V3.2 is really awesome and is being used with no backlash or security risk, that could encourage them to release better models. Maybe that is a very positive thing.

> **译**：塞巴斯蒂安·拉斯chk：你认为来自中国的强大开源权重模型对美国公司来说其实是一件好事吗？你刚才提到，就他们开源发布的版本而言，他们通常落后一个版本。例如，gpt-oss-120b 可能不是最前沿的模型，或者 Gemini 3 可能也不是，因为他们希望确保它是安全的。但是，当这些公司看到 DeepSeek-V3.2 真的很棒并且在使用时没有引起反弹或安全风险时，这可能会鼓励他们发布更好的模型。也许这是一件非常积极的事情。

**Nathan Lambert** [03:57:30](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14250s)：A hundred percent. These Chinese companies have set things into motion that I think would potentially not have happened if they were not all releasing models. I’m almost sure that those discussions have been had by leadership.

> **译**：内森·兰伯特：百分之百。这些中国公司推动了某些事情的发生，我认为如果不是他们都在发布模型，这些事情可能就不会发生。我几乎可以肯定是领导层已经讨论过这些问题了。

**Sebastian Raschka** [03:57:45](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14265s)：Is there a possible future where the dominant models, AI models in the world are all open source?

> **译**：塞巴斯蒂安·拉斯chk：是否存在这样一种可能的未来：世界上占主导地位的模型、人工智能模型全都是开源的？

**Nathan Lambert** [03:57:50](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14270s)：Depends on the trajectory of progress that you predict. If you think saturation in progress is coming within a few years, essentially within the time where financial support is still very good, then open models will be so optimized and so much cheaper to run that they’ll win out. Essentially, this goes back to open source ideas where so many more people will be putting money into optimizing the serving of these open-weight common architectures that they will become standards. Then you could have chips dedicated to them and it’ll be way cheaper than the offerings from these closed companies that are custom.

> **译**：内森·兰伯特：这取决于你预测的进展轨迹。如果你认为进展的饱和将在几年内到来，本质上是在财政支持仍然非常好的这段时间内，那么开源模型将被高度优化，运行成本也会便宜得多，以至于它们会胜出。本质上，这回到了开源理念，即更多的人将把资金投入到优化这些开源权重通用架构的服务中，以至于它们将成为标准。然后，你就可以拥有专门针对它们的芯片，并且这比那些定制的闭源公司的产品要便宜得多。

**Sebastian Raschka** [03:58:25](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14305s)：We should say that the AI2027 report predicts—one of the things it does from a narrative perspective is that there will be a lot of centralization. As the AI system gets smarter and smarter, the national security concerns will come to be, and you’ll centralize the labs, and you’ll become super secretive, and there’ll be this whole race.

> **译**：塞巴斯蒂安·拉斯chk：我们应该指出，AI2027 报告预测——从叙事角度来看，它所做的事情之一是将会出现大量的集中化。随着人工智能系统变得越来越聪明，国家安全担忧将会出现，你将集中化实验室，变得极其神秘，并且会有一场这样的竞赛。

**Lex Fridman** [03:58:45](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14325s)：…from a military perspective of how you… between China and the United States. And so all of these fun conversations we’re having about LLMs—all the generals and soldiers will come into the room and be like, “All right, we’re now in the Manhattan Project stage of this whole thing.”

> **译**：莱克斯·弗里德曼：……从如何……在 中国和美国之间进行互动的军事视角来看。因此，所有关于大语言模型的这些有趣对话——所有的将军和士兵都会走进房间说：“好吧，我们现在处于整个事件的曼哈顿计划阶段。”

**Sebastian Raschka** [03:59:02](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14342s)：I think 2025, ’26, ’27—I don’t think something like that is even remotely possible. I mean, you can make the same argument for computers, right? You can say, “Okay, computers are capable and we don’t want the general public to get them.” Or chips—even AI chips—but you see how Huawei makes chips now. It took a few years, but… and I don’t think there is a way you can contain knowledge like that. I think in this day and age, it is impossible, like the internet. I don’t think this is a possibility.

> **译**：塞巴斯蒂安·拉斯chk：我认为 2025、26、27 年——我认为类似的事情连一点可能性都没有。我的意思是，你可以对计算机提出同样的论点，对吧？你可以说：“好吧，计算机功能强大，我们不希望公众拥有它们。”或者芯片——甚至是 AI 芯片——但你看到了华为现在是如何制造芯片的。这花了几年时间，但是……而且我认为没有办法封锁这样的知识。我认为在这个时代，这是不可能的，就像互联网一样。我认为这不是一种可能性。

**Nathan Lambert** [03:59:37](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14377s)：On the Manhattan Project thing, one of my funny things looking at them is I think that a Manhattan Project-like thing for open models would actually be pretty reasonable, because it wouldn’t cost that much. But I think that that will come. It seems like culturally, the companies are changing. But I agree with Sebastian on all of the stuff that he just said. It’s just like, I don’t see it happening nor being helpful.

> **译**：内森·兰伯特：关于曼哈顿计划的事情，我观察它们的一个有趣看法是，我认为针对开源模型的曼哈顿计划实际上是相当合理的，因为它不会花那么多钱。但我认为那终究会到来。从文化上看，这些公司似乎正在改变。但我同意塞巴斯蒂安刚刚所说的一切。只是，我既看不到它发生，也看不到它有什么帮助。

**Lex Fridman** [03:59:58](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14398s)：Yeah. I mean, the motivating force behind the Manhattan Project was that there was civilizational risk. It’s harder to motivate that for open-source models.

> **译**：莱克斯·弗里德曼：是的。我的意思是，曼哈顿计划背后的推动力是存在文明风险。要为开源模型激发这种动力要困难得多。

**Nathan Lambert** [04:00:08](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14408s)：There’s not civilizational risk.

> **译**：内森·兰伯特：不存在文明风险。

## Future of NVIDIA, GPUs, and AI compute clusters

**Lex Fridman** [04:00:10](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14410s)：On the hardware side, we mentioned NVIDIA a bunch of times. Do you think Jensen and NVIDIA are going to keep winning?

> **译**：莱克斯·弗里德曼：在硬件方面，我们多次提到英伟达。你认为黄仁勋和英伟达会继续赢下去吗？

**Sebastian Raschka** [04:00:18](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14418s)：I think they have the downside that they have to iterate a lot and manufacture a lot. And what they’re doing—they do innovate, but I think there’s always the chance that there is someone who does something fundamentally different, who gets very lucky and then does something. But the problem is, I think, adoption. You know, the moat of NVIDIA is probably not just the GPU; it’s more like the CUDA ecosystem, and that has evolved over two decades. I mean, even back when I was a grad student, I was in a lab doing biophysical simulations, molecular dynamics, and we had a Tesla GPU back then just for the computations. It was fifteen years ago now.

> **译**：Sebastian Raschka：我认为他们有一个缺点，那就是必须进行大量迭代和制造。他们正在做的事情——他们确实在创新，但我认为总存在这样一种可能性：某个做着根本不同事情的人运气极好，然后做出了成果。但问题在于，你知道，采用率。NVIDIA 的护城河可能不仅仅是 GPU，更像是 CUDA 生态系统，而这已经演进了二十多年。我的意思是，甚至在我还是研究生的时候，我就在一个做生物物理模拟和分子动力学的实验室里，当时我们为了计算就有一张 Tesla GPU。现在已经是十五年前了。

[04:01:01](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14461s) They built this up for a long time and that’s the moat, I think. It’s not the chip itself. Although they have the money now to iterate, build, and scale, it’s really on the compatibility. If you’re at that scale as a company, why would you go with something risky where it’s only— … a few chips that they can make per year? You go with the big one. But then I do think with LLMs now, it will be easier to design something like CUDA. It took 15 years because it was hard, but now that we have LLMs, we can maybe replicate CUDA.

> **译**：他们很早就开始构建这一切，我认为这就是护城河。它并非芯片本身。尽管他们现在有资金进行迭代、制造和扩展，但核心真的在于兼容性。如果你是一家达到这种规模的公司，为什么还要去选择那些存在风险、每年只能制造寥寥数颗芯片的技术？你会选择大厂的成熟方案。不过我确实认为，有了现在的大语言模型，设计类似 CUDA 的东西会更容易一些。当初花了 15 年是因为它很难，但既然我们有了大语言模型，也许我们就能复制 CUDA。

**Lex Fridman** [04:01:35](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14495s)：And I wonder if there will be a separation of the training and the inference- … compute, as we stabilize a bit more and more compute is needed for inference.

> **译**：Lex Fridman：我想知道，随着我们进一步趋于稳定以及推理需要越来越多的计算，训练计算和推理计算是否会分离开来。

**Nathan Lambert** [04:01:47](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14507s)：That’s supposed to be the point of the Groq acquisition. And that’s why part of what Vera Rubin is—

> **译**：Nathan Lambert：这本该是收购 Groq 的意义所在。这也是 Vera Rubin 的一部分原因——

[04:01:52](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14512s) … where they have a new chip with no high-bandwidth memory, or very little, which is one of the most expensive pieces. It’s designed for pre-fill, which is the part of inference where you essentially do a lot of matrix multiplications, and then you only need the memory when you’re doing this autoregressive generation and you have the KV cache swaps. So they have this new GPU that’s designed for that specific use case, and then the cost of ownership per flop is actually way lower. But I think that NVIDIA’s fate lies in the diffusion of AI still. Their biggest clients are still these hyperscale companies, whether it’s Google—which obviously can make TPUs—Amazon making Trainium, or Microsoft trying to do its own things.

> **译**：……他们拥有了一款没有高带宽内存或内存极少的新芯片，而内存是最昂贵的部件之一。它是为 Prefill（预填充）设计的，这是推理中的一个环节，本质上是进行大量的矩阵乘法，而只有在你进行自回归生成并需要进行 KV 缓存交换时才真正需要内存。因此，他们针对这个特定的用例设计了这种新 GPU，每个 FLOPS 的拥有成本实际上要低得多。但我认为 NVIDIA 的命运依然在于 AI 的普及。他们最大的客户仍然是这些超大规模云厂商，无论是谷歌（显然能制造 TPU）、亚马逊制造 Trainium，还是微软尝试做自己的事情。

[04:02:36](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14556s) As long as the pace of AI progress is high, NVIDIA’s platform is the most flexible and people will want that. But if there’s stagnation, then with creating bespoke chips, there’s more time to do it.

> **译**：只要 AI 进展的速度保持在高位，NVIDIA 的平台就是最具灵活性的，人们也会想要它。但如果出现停滞，那么定制芯片就会有更充裕的研发时间。

**Lex Fridman** [04:02:50](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14570s)：It’s interesting that NVIDIA is, is quite active in trying to develop all kinds of different products.

> **译**：Lex Fridman：有趣的是，NVIDIA 在尝试开发各种不同产品方面相当积极。

**Nathan Lambert** [04:02:55](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14575s)：They try to create areas of commercial value that will use a lot of GPUs.

> **译**：Nathan Lambert：他们试图创造能够消耗大量 GPU 的商业价值领域。

**Lex Fridman** [04:03:01](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14581s)：But they keep innovating and they’re doing a lot of incredible research, so…

> **译**：Lex Fridman：但他们不断创新，并且正在做大量不可思议的研究，所以……

**Nathan Lambert** [04:03:06](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14586s)：Everyone says the company’s super oriented around Jensen and how operationally plugged in he is. It sounds so unlike many other big companies that I’ve heard about. And so long as that’s the culture, I think that you can expect that to keep progress happening. It’s like he’s still in the Steve Jobs era of Apple. So long as that is how it operates, I’m pretty optimistic for their situation because it is their top-order problem, and I don’t know if making these chips for the whole ecosystem is the top goal of all these other companies. They’ll do a good job, but it might not be as good of a job.

> **译**：Nathan Lambert：每个人都说这家公司非常以黄仁勋为中心，他深入一线指挥的程度有多高。这听起来和我听过的许多其他大公司截然不同。只要这种文化存在，我认为你就可以期待进展持续发生。这就好比他还处于苹果的史蒂夫·乔布斯时代。只要它是这样运作的，我对他们的处境就相当乐观，因为这是他们最首要的问题，而我不知道为整个生态系统制造这些芯片是否是所有其他公司首要的目标。他们会做得不错，但可能不会那么出色。

**Lex Fridman** [04:03:43](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14623s)：Since you mentioned Jensen, I’ve been reading a lot about history and about singular figures in history. What do you guys think about the great man view of history? How important are individuals for steering the direction of history in the tech sector? So, you know, what’s NVIDIA without Jensen? You mentioned Steve Jobs. What’s Apple without Steve Jobs? What’s xAI without Elon or DeepMind without Demis?

> **译**：Lex Fridman：既然你提到了黄仁勋，我最近一直在阅读大量关于历史以及历史中杰出人物的书籍。你们对历史的“英雄史观”怎么看？对于科技行业的历史走向，个人到底有多重要？所以，你知道，如果没有黄仁勋，NVIDIA 会是什么样？你提到了史蒂夫·乔布斯，如果没有史蒂夫·乔布斯，苹果会是什么样？如果没有埃隆，xAI 会是什么样？如果没有德米斯，DeepMind 又会是什么样？

**Nathan Lambert** [04:04:11](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14651s)：People make things earlier and faster, whereas scientifically, many great scientists credit being in the right place at the right time. Eventually someone else will still have the idea. So I think that in that way, Jensen is helping manifest this GPU revolution much faster and much more focused than it would be without having a person like him there. This is making the whole AI build-out faster. But I do still think that eventually something like ChatGPT would have happened and a build-out like this would have happened, but it probably would not have been as fast. I think that’s the sort of flavor that is applied.

> **译**：Nathan Lambert：个人能让事情发生得更早、更快，而在科学层面上，许多伟大的科学家都会归功于在正确的时间出现在正确的地点。最终别人也会产生这个想法。所以我觉得从这个角度来看，黄仁勋正在让这场 GPU 革命以比没有他这样的人时更快、更专注的方式展现出来。这加速了整个 AI 的基础设施建设。但我仍然认为，最终像 ChatGPT 这样的东西还是会发生，这样的建设也会发生，但可能不会那么快。我认为这就是这种个人影响力的色彩所在。

**Sebastian Raschka** [04:04:55](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14695s)：These individual people are placing bets on something. Some get lucky, some don’t. But if you don’t have these people at the helm, it would be more diffused. It’s almost like investing in an ETF versus individual stocks. Individual stocks might go up or down more heavily than an ETF, which is more balanced. We’ll eventually get there, but I just think the focus is the thing. Passion and focus.

> **译**：Sebastian Raschka：这些个人在对某些事情下注。有些人走运，有些人则没有。但如果你没有这些掌舵人，局面就会更加分散。这几乎就像投资 ETF 与投资个股的区别。个股的涨跌幅度可能会比更加平衡的 ETF 更剧烈。我们最终都会到达终点，但我认为核心在于专注。激情与专注。

**Lex Fridman** [04:05:19](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14719s)：Isn’t there a real case to be made that without Jensen, there’s not a reinvigoration of the deep learning revolution?

> **译**：Lex Fridman：难道没有充分的理由说明：如果没有黄仁勋，就不会有深度学习革命的重振吗？

**Nathan Lambert** [04:05:26](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14726s)：It could’ve been 20 years later, is the thing I would say.

> **译**：Nathan Lambert：我要说的是，那可能会推迟 20 年。

**Lex Fridman** [04:05:29](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14729s)：Yeah, 20 is…

> **译**：Lex Fridman：是的，20 年是……

**Nathan Lambert** [04:05:30](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14730s)：Or another deep learning winter could have come… …If GPUs weren’t around.

> **译**：Nathan Lambert：或者可能会迎来另一个深度学习寒冬……如果当时没有 GPU 的话。

**Lex Fridman** [04:05:35](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14735s)：That could change history completely because you could think of all the other technologies that could’ve come in the meantime, and the focus of human civilization would get… Silicon Valley would be captured by different hype.

> **译**：Lex Fridman：那可能会完全改变历史，因为你可以想象在此期间可能出现的其他所有技术，人类文明的焦点将会……硅谷会被不同的炒作所吞噬。

**Sebastian Raschka** [04:05:48](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14748s)：But I do think there’s certainly an aspect where the GPU trajectory was all planned. But on the other end, it’s also a lot of lucky coincidences or good intuition. Like the investment into, let’s say, biophysical simulations. I mean, I think it started with video games and then it just happened to be good at linear algebra because video games require a lot of linear algebra. And then you have the biophysical simulations. But still, I don’t think the master plan was AI. I think it just happened to be Alex Krizhevsky. So someone took these GPUs and said, “Hey, let’s try to train a neural network on that.” It happened to work really well and… …I think it only happened because you could purchase those GPUs.

> **译**：Sebastian Raschka：但我确实认为，在某种程度上，GPU 的发展轨迹是完全规划好的。但在另一方面，这也包含了大量幸运的巧合或良好的直觉。比如对生物物理模拟之类的投资。我的意思是，我认为它是从电子游戏开始的，然后恰好擅长线性代数，因为电子游戏需要大量的线性代数。接着就有了生物物理模拟。不过话虽如此，我不认为最初的总体规划是 AI。我认为它碰巧遇到了亚历克斯·克里热夫斯基（Alex Krizhevsky）。所以有人拿起了这些 GPU，并说：“嘿，我们来试着在上面训练一个神经网络吧。”它恰好运作得非常好，而且……我认为这只有在你能买到那些 GPU 的前提下才会发生。

**Nathan Lambert** [04:06:30](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14790s)：Gaming would’ve created a demand for faster processors if… …NVIDIA had gone out of business in the early days. That’s what I would think. I think GPUs would still exist… …At the time of AlexNet and at the time of the Transformer. It was just hard to know if it would be one company as successful or multiple smaller companies with worse chips. But I don’t think that’s a 100-year delay. It might be a decade delay.

> **译**：Nathan Lambert：如果 NVIDIA 在早期倒闭了，游戏也会对更快的处理器产生需求。这就是我的想法。我认为在 AlexNet 时代和 Transformer 时代，GPU 仍然会存在……只是很难知道究竟会是一家如此成功的公司，还是多家具备较差芯片的小公司。但我不认为会有长达百年的延迟。可能只会延迟十年。

**Lex Fridman** [04:07:01](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14821s)：Well, it could be a one, two, three, four, five-decade delay. I mean, I just can’t see Intel or AMD doing what NVIDIA did.

> **译**：Lex Fridman：好吧，那可能是十、二十、三十、四十、五十年的延迟。我的意思是，我实在无法想象英特尔或 AMD 能做出 NVIDIA 所做的事情。

**Nathan Lambert** [04:07:08](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14828s)：I don’t think it would be a company that exists.

> **译**：Nathan Lambert：我不认为会是现有的某家公司。

**Sebastian Raschka** [04:07:11](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14831s)：A new company.

> **译**：Sebastian Raschka：一家新公司。

**Nathan Lambert** [04:07:11](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14831s)：I think it would be a different company that would rise.

> **译**：Nathan Lambert：我认为会是另一家崛起的新公司。

**Sebastian Raschka** [04:07:13](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14833s)：Like Silicon Graphics or something.

> **译**：Sebastian Raschka：就像硅图公司（Silicon Graphics）之类的那样。

**Nathan Lambert** [04:07:15](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14835s)：So yeah, some company that has died would have done it.

> **译**：Nathan Lambert：所以是的，某家已经消亡的公司本可以做到这一点。

**Lex Fridman** [04:07:19](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14839s)：But looking at it, it seems like these singular figures, these leaders, have a huge impact on the trajectory of the world. Obviously, incredible teams are behind them. But, you know, having that kind of very singular, almost dogmatic focus- …is necessary to make progress.

> **译**：Lex Fridman：但从长远来看，这些杰出的人物、这些领袖似乎对世界的轨迹有着巨大的影响。当然，他们身后有着不可思议的团队。但是，你知道，拥有那种非常独特、近乎教条式的专注——对于取得进展是必不可少的。

**Sebastian Raschka** [04:07:40](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14860s)：Yeah, I mean, even with GPT, it wouldn’t exist if there wasn’t a person, Ilya, who pushed for this scaling, right?

> **译**：Sebastian Raschka：是的，我的意思是，即使是 GPT，如果没有伊利亚（Ilya）这样一位极力推动这种规模化的人，它也不会存在，对吧？

**Nathan Lambert** [04:07:47](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14867s)：Yeah, Dario was also deeply involved in that. If you read some of the histories from OpenAI, it almost seems wild thinking about how early these people were like, “We need to hook up 10,000 GPUs and take all of OpenAI’s compute and train one model.” There were a lot of people there that didn’t want to do that.

> **译**：Nathan Lambert：是啊，达里奥（Dario）也深度参与其中。如果你读过 OpenAI 的一些历史，就会发现回想起这群人当时是多么疯狂——“我们需要连接 1,000 万块 GPU，拿走 OpenAI 的所有算力来训练一个模型”。当时那里有很多人并不想这么做。

## Future of human civilization

**Lex Fridman** [04:08:02](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14882s)：Which is an insane thing to believe—to believe scaling before scaling has any indication that it’s going to materialize. Again, singular figures. Speaking of which, 100 years from now, this is presumably post-singularity, whatever the singularity is. When historians look back at our time now, what technological breakthroughs would they really emphasize as the breakthroughs that led to the singularity? So far we have Turing to today, which is 80 years.

> **译**：Lex Fridman：这真是一种疯狂的信念——在 Scaling 没有任何迹象表明它会成为现实之前就坚信不疑。话说回来，从现在起 100 年后，这大概已经是奇点之后的时代了，无论奇点究竟是什么。当历史学家回顾我们现在的时代时，他们究竟会把哪些技术突破真正强调为通往奇点的关键突破？从图灵到今天，我们已经走过了 80 年。

**Sebastian Raschka** [04:08:36](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14916s)：I think it would still be computing, like the umbrella term “computing.” I don’t necessarily think that even 100 or 200 years from now it would be AI. It could still well be computers, you know? We are now taking better advantage of computers, but it’s the fact of computing.

> **译**：Sebastian Raschka：我认为那依然会是计算，也就是“计算”这个总括词。我不认为即使在 100 年或 200 年后，它会被狭隘地定义为 AI。那仍然可能是计算机，你知道的？我们现在只是更好地利用了计算机，但本质上是计算这一事实。

**Lex Fridman** [04:08:53](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14933s)：It’s basically a Moore’s Law kind of discussion. Even the details of CUDA and GPUs won’t even be remembered, and there won’t be all this software turmoil. It’ll be just, obviously, compute.

> **译**：Lex Fridman：这基本上是一个类似摩尔定律的讨论。甚至连 CUDA 和 GPU 的细节都不会被记住，也不会有所有这些软件层面的动荡。显然，这归根结底就是算力。

**Nathan Lambert** [04:09:07](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14947s)：I generally agree, but is it the connectivity of the internet and compute able to be merged? Or is it both of them?

> **译**：Nathan Lambert：我大致赞同，但这究竟是互联网的连通性与算力的融合？还是两者兼而有之？

**Sebastian Raschka** [04:09:17](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14957s)：I think the internet will probably be related to communication—it could be a phone, internet, or a satellite. And compute is more like the scaling aspect of it.

> **译**：Sebastian Raschka：我认为互联网可能更多与通信相关——它可以是电话、互联网或卫星。而算力则更偏向于它的规模化（Scaling）维度。

**Lex Fridman** [04:09:29](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14969s)：It’s possible that the internet is completely forgotten. That the internet is wrapped into the phone networks, like communication networks. This is just another manifestation of that, and the real breakthrough comes from just the increased compute—Moore’s Law, broadly defined.

> **译**：Lex Fridman：完全有可能互联网本身会被彻底遗忘。互联网被包裹进电话网络之中，比如通信网络。这只是其中的另一种表现形式，而真正的突破来自于不断增加的算力——广义上的摩尔定律。

**Nathan Lambert** [04:09:46](https://www.youtube.com/watch?v=EV7WhVT270Q&t=14986s)：Well, I think the connection of people is very fundamental to it. You want to find the best person in the world for something, they are somewhere in the world. Being able to have that flow of information—AIs will also rely on this. I’ve been fixating on when I said the dream was dead about the one central model; the thing that is evolving is that people have many agents for different tasks. People already started doing this with different Clouds for different tasks. It’s described as many AGIs in the data center where each one manages and they talk to each other. That is so reliant on networking and the free flow of information on top of compute. But networking, especially with GPUs, is such a part of the scaling of compute. The GPUs and the data centers need to talk to each other.

> **译**：Nathan Lambert：嗯，我认为人与人之间的连接是非常根本的。你想为某件事找到世界上最最好的人才，他们就在世界的某个地方。能够实现那种信息流——AI 也将依赖于这一点。我之前一直在纠结，当我曾说“单一中心化模型的梦想已死”时，正在演变的情况是：人们针对不同的任务拥有许多不同的智能体。人们已经开始用不同的云（Cloud）来处理不同的任务。这被描述为数据中心中的许多 AGI，每个 AGI 负责管理并彼此对话。这极大地依赖于网络以及在算力之上的信息自由流动。但网络，尤其是针对 GPU 的网络，是算力规模化不可或缺的一部分。GPU 和数据中心需要相互通信。

**Lex Fridman** [04:10:36](https://www.youtube.com/watch?v=EV7WhVT270Q&t=15036s)：Do you think there’s something very specific and singular to the fact that it’s neural networks that’s seen as a breakthrough? Like a genius move where you’re basically replicating, in a very crude way, the structure of the human brain, the human mind?

> **译**：Lex Fridman：你是否认为，神经网络被视为突破这一点，有着非常具体和独特的本质？比如一种天才般的举动：你基本上是在用一种非常粗糙的方式，复制人脑、人类心灵的结构？

**Sebastian Raschka** [04:10:54](https://www.youtube.com/watch?v=EV7WhVT270Q&t=15054s)：I think without the human mind, we probably wouldn’t have neural networks because it was an inspiration for them. But on the other end, I think it’s just so different. I mean, it’s digital versus biological, so I think it will probably be more grouped as an algorithm.

> **译**：Sebastian Raschka：我认为如果没有人类的心灵，我们可能就不会有神经网络，因为它是灵感的来源。但另一方面，我认为它们又是如此不同。我是说，一个是数字的，一个是生物的，所以我认为它可能更会被归类为一种算法。

**Lex Fridman** [04:11:11](https://www.youtube.com/watch?v=EV7WhVT270Q&t=15071s)：That’s massively parallelizable— —on this particular kind of compute?

> **译**：Lex Fridman：一种能够大规模并行化的—— ——针对这种特定算力的算法？

**Sebastian Raschka** [04:11:15](https://www.youtube.com/watch?v=EV7WhVT270Q&t=15075s)：It could have well been genetic computing, like genetic algorithms, just parallelized. It just happens that this is more efficient and works better.

> **译**：Sebastian Raschka：完全有可能是基因计算，比如基因算法，只要将其并行化即可。只不过刚好这种方式效率更高、效果更好。

**Lex Fridman** [04:11:23](https://www.youtube.com/watch?v=EV7WhVT270Q&t=15083s)：And it very well could be that the neural networks, the way we architect them now, are just a small component of the system that leads to the singularity.

> **译**：Lex Fridman：而且完全有可能的是，我们现在构建神经网络的方式，只是通往奇点的整个系统中一个很小的组成部分。

**Nathan Lambert** [04:11:33](https://www.youtube.com/watch?v=EV7WhVT270Q&t=15093s)：I think if you think of it over 100 years, society can be changed more with more compute and intelligence because of autonomy. But looking at this, what are the things from the Industrial Revolution that we remember? We remember the engine—it is probably the equivalent of the computer in this. But there’s a lot of other physical transformations that people are aware of, like the cotton gin and all these machines that are still known—air conditioning, refrigerators— Some of these things from AI will still be known; the word “transformer” could still very well be known. I would guess that deep learning is definitely still known, but the transformer might be evolved away from in 100 years with AI researchers everywhere. But I think deep learning is likely to be a term that is remembered.

> **译**：Nathan Lambert：我想如果你从 100 年的跨度来看，由于自主性的出现，更多的算力和智能将使社会发生更大的改变。但回顾过去，工业革命中我们记住了什么？我们记住了蒸汽机——这大概就相当于其中的计算机。但人们所熟知的还有很多其他物理层面的变革，比如轧棉机以及所有至今仍为人所知的机器——空调、冰箱——AI 中的某些东西也将依然为人所知；“Transformer”这个词在 100 年后到处都是 AI 研究人员的世界里，很可能依然广为人知。但我猜深度学习肯定会被记住，而 Transformer 在 100 年后可能会随着 AI 的演进而被超越。不过深度学习很可能会成为一个被铭记的术语。

**Lex Fridman** [04:12:28](https://www.youtube.com/watch?v=EV7WhVT270Q&t=15148s)：And I wonder what the air conditioning and the refrigeration of the future is that AI brings. If we travel forward 100 years from now, what do you think is different? How does the world look? First of all, do you think there’s humans? Do you think there’s robots everywhere walking around?

> **译**：Lex Fridman：我在想，AI 带来的未来空调和冰箱究竟是什么。如果我们从现在向未来旅行 100 年，你觉得有什么不同？世界会是什么样子？首先，你认为还会有真人吗？你觉得到处都是行走的机器人吗？

**Sebastian Raschka** [04:12:46](https://www.youtube.com/watch?v=EV7WhVT270Q&t=15166s)：I do think there will be specialized robots for certain tasks.

> **译**：Sebastian Raschka：我的确认为会有针对特定任务的专用机器人。

**Lex Fridman** [04:12:49](https://www.youtube.com/watch?v=EV7WhVT270Q&t=15169s)：Humanoid form?

> **译**：Lex Fridman：人形形态吗？

**Sebastian Raschka** [04:12:50](https://www.youtube.com/watch?v=EV7WhVT270Q&t=15170s)：Maybe half-humanoid. We’ll see. I think for certain things, yes, there will be humanoid robots because it’s just amenable to the environment. But for certain tasks, it might not make sense. What’s harder to imagine is how we interact with devices and what humans do with them. I’m pretty sure it will not be the cellphone or the laptop. Will it be implants?

> **译**：Sebastian Raschka：也许是半人形的。我们走着瞧。我认为对于某些事情，是的，会有类人机器人，因为它们更契合我们的环境。但对于某些任务，可能没有意义。更难以想象的是我们如何与设备交互，以及人类会用它们来做什么。我敢肯定那不会是手机或笔记本电脑。会是植入物吗？

**Lex Fridman** [04:13:16](https://www.youtube.com/watch?v=EV7WhVT270Q&t=15196s)：I mean, it has to be brain-computer interfaces, right? I mean, 100 years from now, it has to—given the progress we’re seeing now— —there has to be, unless there’s legitimately a complete alteration of how we interact with reality.

> **译**：Lex Fridman：我是说，那一定得是脑机接口吧？我的意思是，从 100 年后来看——鉴于我们现在看到的进展—— ——必须得是这样，除非我们与现实交互的方式发生了真正彻底的改变。

**Sebastian Raschka** [04:13:33](https://www.youtube.com/watch?v=EV7WhVT270Q&t=15213s)：On the other hand, if you think of cars, cars are older than 100 years, right? And it’s still the same interface. We haven’t replaced cars with something else; we just made them better. But it’s still a steering wheel, it’s still wheels.

> **译**：Sebastian Raschka：另一方面，如果你想想汽车，汽车已经存在 100 多年了，对吧？它依然是同一种交互界面。我们并没有用别的东西取代汽车；我们只是把它造得更好了。但它依然有方向盘，依然有车轮。

**Nathan Lambert** [04:13:45](https://www.youtube.com/watch?v=EV7WhVT270Q&t=15225s)：I think we’ll still carry around a physical brick of compute— —because people want some ability to have a private interface. You might not engage with it as much as a phone, but having something where you could have private information that is yours as an interface between you and the rest of the internet is something I think will still exist. It might not look like an iPhone, and it might be used a lot less, but I still expect people to carry things around.

> **译**：Nathan Lambert：我认为我们仍然会随身携带一块物理的算力砖头—— ——因为人们希望拥有某种私有界面的能力。你可能不会像用手机那样频繁地与它互动，但拥有某种可以作为你与互联网其余部分之间的界面、能够存放属于你自己的私密信息的东西，我认为它依然会存在。它可能看起来不像 iPhone，而且使用频率会低得多，但我仍然预计人们会随身携带一些东西。

**Lex Fridman** [04:14:08](https://www.youtube.com/watch?v=EV7WhVT270Q&t=15248s)：Why do you think the smartphone is the embodiment of privacy? There’s a camera on it. There’s a-

> **译**：Lex Fridman：为什么你认为智能手机是隐私的化身？上面有摄像头。还有一个——

**Nathan Lambert** [04:14:15](https://www.youtube.com/watch?v=EV7WhVT270Q&t=15255s)：Private for you, like encrypted messages, encrypted photos; you know what your life is. I guess this is a question of how optimistic you are on brain-machine interfaces. Is all that just going to be stored in the cloud, like your whole calendar? It’s hard to think about processing all the information that we can process visually through brain-machine interfaces presenting something like a calendar to you. It’s hard to just think about knowing your email inbox without looking. Like you signal to a computer and then you just know your email inbox. Is that something that the human brain can handle being piped into it non-visually? I don’t know exactly how those transformations happen. ‘Cause humans aren’t changing in 100 years.

> **译**：Nathan Lambert：对你而言是私密的，比如加密消息、加密照片；你知道你的人生是怎么样的。我想这其实是一个关于你对脑机接口有多乐观的问题。所有这些都会被存储在云端吗，比如你的整个日程表？很难想象通过脑机接口以某种像向你呈现日程表这样的方式，来处理我们能够通过视觉处理的所有信息。仅仅是不用看就能知道你的电子邮箱收件箱，都很难想象。就像你向计算机发出信号，然后你直接就知道了电子邮件收件箱的内容。人类的大脑能够承受以非视觉方式将这些数据管道化输入吗？我不太清楚这些转变将如何发生。因为人类在 100 年后本质上并没有变。

[04:15:05](https://www.youtube.com/watch?v=EV7WhVT270Q&t=15305s) I think agency and community are things that people actually want.

> **译**：Nathan Lambert：我认为代理权（Agency）和社群才是人们真正渴望的东西。

**Lex Fridman** [04:15:09](https://www.youtube.com/watch?v=EV7WhVT270Q&t=15309s)：A local community, yeah.

> **译**：Lex Fridman：本地社群，是的。

**Nathan Lambert** [04:15:10](https://www.youtube.com/watch?v=EV7WhVT270Q&t=15310s)：So, like, people you are close to, being able to do things with them and being able to ascribe meaning to your life. I don’t think that human biology is changing away from those on a timescale that we can discuss. UBI does not solve agency. I do expect mass wealth, and I hope that it has spread so that the average life does look very different in 100 years. But that’s still a lot to happen in 100 years. If you think about countries that are early in their development process, to build all the infrastructure and have policy that shares one nation’s wealth with another is… I think it’s an optimistic view to see all that happening in 100 years- …while they are still independent entities and not just absorbed into some international order by force.

> **译**：Nathan Lambert：所以，像跟你亲近的人在一起、能和他们一起做事情、能为你的生活赋予意义，我不认为人类的生物属性会在我们能讨论的时间尺度上偏离这些。全民基本收入（UBI）并不能解决自主性（agency）。我确实期望财富会大规模增长，我也希望它能普及开来，从而让普通人的生活在100年后看起来大不相同。但这在100年里依然有很多事情要发生。如果你想想那些处于发展初期、正努力建设所有基础设施并制定政策将一个国家的财富与其他国家共享的国家……我认为，要看到所有这一切在100年内发生，同时它们仍然是独立的实体，而没有被某种国际秩序以武力吞并，这是一种乐观的看法。

**Lex Fridman** [04:16:13](https://www.youtube.com/watch?v=EV7WhVT270Q&t=15373s)：But there could be just better, more elaborate, more effective- …social support systems that help alleviate some levels of basic suffering from the world. With the transformation of society where a lot of jobs are lost in the short term, I think we have to really remember that each individual job that’s lost is a human being who’s suffering. When jobs are lost at scale, it is a real tragedy. You can make all kinds of arguments about economics or say it’s all going to be okay and good for the GDP because new jobs will be created, but fundamentally at the individual level for that human being, that’s real suffering. That’s a real personal tragedy.

> **译**：Lex Fridman：但也可能会有更好、更详尽、更有效的社会保障系统，来帮助减轻世界上某些层面的基本苦难。随着社会的转型，许多工作岗位在短期内消失，我认为我们必须清醒地记住，每一个失去的工作岗位背后，都是一个正在遭受痛苦的人类。当工作岗位大规模消失时，这是一场真正的悲剧。你可以就经济学发表各种论点，或者说一切都会好起来、对GDP有利，因为会有新的工作被创造出来，但从根本上讲，对于那个具体的个人来说，那是真实的痛苦，是一场真正的个人悲剧。

[04:16:58](https://www.youtube.com/watch?v=EV7WhVT270Q&t=15418s) And we have to not forget that as the technologies are being developed. Also, my hope for all the AI slop we’re seeing is that there will be a greater and greater premium for the fundamental aspects of the human experience that are in-person. The things that we all enjoy, like seeing each other and talking together in-person.

> **译**：Lex Fridman：我们在开发这些技术时绝不能忘记这一点。另外，对于我们现在看到的各种AI平庸废话（AI slop），我的希望是，人类体验中那些面对面进行的、最基本的方面的价值将会越来越高。比如我们都很享受的事情，像彼此相见、面对面交谈。

**Nathan Lambert** [04:17:22](https://www.youtube.com/watch?v=EV7WhVT270Q&t=15442s)：The next few years are definitely going to see an increased value on physical goods and events- …and even more pressure from slop. The slop is only starting. The next few years will be more and more diverse-

> **译**：Nathan Lambert：接下来的几年里，实体商品和活动的价值肯定会上升，而且会受到来自平庸废话的更大压力。这种平庸废话才刚刚开始。接下来的几年将会有越来越多、形形色色——

**Lex Fridman** [04:17:37](https://www.youtube.com/watch?v=EV7WhVT270Q&t=15457s)：Do you think we’ll all be drow-

> **译**：Lex Fridman：你觉得我们都会被淹——

**Nathan Lambert** [04:17:37](https://www.youtube.com/watch?v=EV7WhVT270Q&t=15457s)：…versions of slop.

> **译**：Nathan Lambert：……各种各样的平庸废话所包围。

**Lex Fridman** [04:17:38](https://www.youtube.com/watch?v=EV7WhVT270Q&t=15458s)：They would be drowning in slop. Is that what-

> **译**：Lex Fridman：它们会淹没在平庸废话里。你是说——

**Nathan Lambert** [04:17:40](https://www.youtube.com/watch?v=EV7WhVT270Q&t=15460s)：So I’m hoping that society drowns in slop enough to snap out of it and be like, “We can’t. It just doesn’t matter. We all can’t deal with it.” And then, the physical has such a higher premium on it.

> **译**：Nathan Lambert：所以我希望社会被平庸废话淹值得够呛，从而猛然惊醒并觉得：“我们受够了。这根本没意义。我们所有人都无法应付。”然后，实体事物就会具有如此之高的溢价。

**Sebastian Raschka** [04:17:53](https://www.youtube.com/watch?v=EV7WhVT270Q&t=15473s)：Even like classic examples, I honestly think this is true, and I think we will get tired of it. We are already kind of tired of it. Same with art. I don’t think art will go away. I mean, you have physical paintings. There’s more value, not just monetary value, but just more appreciation for the actual painting than a photocopy of that painting. It could be a perfect digital reprint, but there is something when you go to a museum and you look at that art and you see that real thing and you just think about, “Okay, a human.” It’s like a craft. You have an appreciation for that.

> **译**：Sebastian Raschka：甚至像一些经典的例子，我老实说这确实如此，而且我想我们会对此感到厌倦。我们其实已经有点厌倦了。艺术也是一样。我不认为艺术会消失。我的意思是，你有实体画作。比起那幅画的复印件，人们对真画本身不仅有更多的经济价值，更有更多的赞赏。它可能是一份完美的数码复制品，但当你去博物馆看着那件艺术品、看到那个真实的东西，脑子里想着“好吧，这是一个人类”时，那种感觉是完全不同的。这就像是一门手艺，你会对此产生赞赏。

[04:18:25](https://www.youtube.com/watch?v=EV7WhVT270Q&t=15505s) And I think the same is true for writing, for talking, for any type of experience, where it will be… I do unfortunately think it will be like a dichotomy, like a fork where some things will be automated. There are not as many paintings as there used to be 200 years ago. There are more photographs, more photocopies. But at the same time, it won’t go away. There will be value in that. I think that the difference will just be what’s the proportion of that. But personally, I have a hard time reading things where I see it’s obviously AI-generated. I’m sorry, there might be really good information there, but I have a certain feeling, like, it’s not for me.

> **译**：Sebastian Raschka：而且我认为写作、交谈以及任何类型的体验也是如此，它将……不幸的是，我认为它会像是一个二分法，像是一个分叉，某些事情会被自动化。现在的画作没有200年前那么多了，照片和复印件更多了。但与此同时，它不会消失，其中依然会有价值。我认为区别只在于两者的比例是多少。但就我个人而言，当我看到有些东西明显是AI生成时，我很难读下去。很抱歉，那里可能有非常好的信息，但我有一种特定的感觉，觉得这不适合我。

**Nathan Lambert** [04:19:08](https://www.youtube.com/watch?v=EV7WhVT270Q&t=15548s)：I think eventually they’ll fool you, and it’ll be on platforms that give ways of verifying or building trust. So you will trust that Lex is not AI-generated, having been here. So then you have trust in this- -channel. But it’s harder for new people- -that don’t have that trust.

> **译**：Nathan Lambert：我想最终它们会骗过你，而且这些内容会出现在提供验证或建立信任机制的平台上。所以你会相信Lex不是AI生成的，因为你来过这里。因此你对这个频道就有了信任。但对于那些没有这种信任的新人来说，这就更难了。

**Sebastian Raschka** [04:19:25](https://www.youtube.com/watch?v=EV7WhVT270Q&t=15565s)：Well, that will get interesting because I think fundamentally it’s a solvable problem by having trust in certain outlets that they won’t do it, but it’s all going to be kind of trust-based. There will be some systems to authorize, “Okay, this is real. This is not real.” There will be some telltale signs where you can obviously tell this is AI-generated and this is not. But some will be so good that it’s hard to tell, and then you have to trust. And that will get interesting and a bit problematic.

> **译**：Sebastian Raschka：嗯，那将变得很有意思，因为我认为从根本上说，这是一个可以通过信任某些绝不这样做的渠道来解决的问题，但这终究是基于信任的。将会有一些系统来授权认证：“好吧，这是真的，这不是真的。”会有一些明显的标志，让你一眼就能看出这是AI生成的还是不是。但有些会做得如此逼真，以至于很难分辨，那时你就必须依靠信任。这将会变得很有意思，也有些问题。

**Nathan Lambert** [04:19:54](https://www.youtube.com/watch?v=EV7WhVT270Q&t=15594s)：The extreme case of this is to watermark all human content. So all photos that we take on our own- -have some watermark until they- -are edited- -or something like this. And software can manage communications with the device manufacturer- -to maintain human editing, which is the opposite of the discussion to try to watermark AI images. And then you can make a Google image that has a watermark and use a different Google tool to remove the watermark.

> **译**：Nathan Lambert：这种情况的极端情况是对所有人类内容进行水印标记。因此，我们自己拍摄的所有照片都会带有某种水印，直到它们被编辑或者发生类似的事情。软件可以与设备制造商管理通信，以保持人类的编辑，这与试图给AI图像加水印的讨论正好相反。然后你可以制作一张带有水印的Google图像，然后使用另一个Google工具来去除水印。

**Sebastian Raschka** [04:20:20](https://www.youtube.com/watch?v=EV7WhVT270Q&t=15620s)：Yeah. It’s going to be an arms race, basically.

> **译**：Sebastian Raschka：是的，这基本上将是一场军备竞赛。

**Lex Fridman** [04:20:23](https://www.youtube.com/watch?v=EV7WhVT270Q&t=15623s)：And we’ve been mostly focusing on the positive aspects of AI. I mean, all the capabilities that we’ve been talking about can be used to destabilize human civilization with even just relatively dumb AI applied at scale, and then further and further, superintelligent AI systems. Of course, there’s the sort of doomer take that’s important to consider a little bit as we develop these technologies. What gives you hope about the future of human civilization? Everything we’ve been talking about—are we going to be okay?

> **译**：Lex Fridman：我们之前大多聚焦于AI的积极方面。我的意思是，我们一直在讨论的所有能力，即使只应用相对愚蠢、规模化的AI，也可能被用来动摇人类文明，更不用说未来越来越超级智能的AI系统了。当然，在我们开发这些技术时，考虑一下这种类似末日的悲观看法是很重要的。是什么给了你对人类文明未来的希望？我们一直在讨论的一切——我们能安然度过吗？

**Nathan Lambert** [04:20:59](https://www.youtube.com/watch?v=EV7WhVT270Q&t=15659s)：I think we will. I’m definitely a worrier both about AI and non-AI things, but humans do tend to find a way. I think that’s what humans are built for—to have community and find a way to figure out problems. And that’s what has gotten us to this point. I think the AI opportunity and related technologies is really big. I think that there are big social and political problems to help everybody understand that. I think that’s what we’re staring at a lot of right now; the world is a scary place, and AI is a very uncertain thing. And it takes a lot of work that is not necessarily building things. It’s like telling people and understanding people, things that the people building AI are historically not motivated or wanting to do.

> **译**：Nathan Lambert：我想我们会安然度过的。对于AI和非AI的事情，我绝对是一个爱操心的人，但人类往往会找到出路。我认为这就是人类生来所具备的——拥有社群并找到解决问题的出路。这就是把我们带到今天这一步的原因。我认为AI的机遇以及相关技术真的非常巨大。我认为摆在面前的有巨大的社会和政治问题，需要帮助每个人去理解这一点。我想这就是我们现在常常凝视的现实；世界是一个可怕的地方，而AI是一个非常不确定的事物。这需要做大量不一定是搞技术建设的工作。这就好比去向人们解释、去理解人们，而这正是历史上搞AI建设的人不愿做或缺乏动机去做的事情。

[04:21:50](https://www.youtube.com/watch?v=EV7WhVT270Q&t=15710s) But it is something that is probably doable. It just will take longer than people want. And we have to go through that long period of hard, distraught AI discussions if we want to have the lasting benefits.

> **译**：Nathan Lambert：但这可能是一件行得通的事。只是它会比人们想要的耗费更长的时间。如果我们想要获得持久的益处，我们就必须经历那段漫长、艰难、令人心烦意乱的关于AI的讨论期。

**Lex Fridman** [04:22:04](https://www.youtube.com/watch?v=EV7WhVT270Q&t=15724s)：Yeah. Through that process, I’m especially excited that we get a chance to better understand ourselves at the individual level as humans and at the civilization level, and answer some of the big mysteries, like what is this whole consciousness thing going on here? It seems to be truly special. Like, there’s a real miracle in our mind. And AI puts a mirror to ourselves and we get to answer some of the big questions about what is this whole thing going on here.

> **译**：Lex Fridman：是的。在这个过程中，我特别兴奋的是，我们有机会作为个体人类和整个人类文明，更好地理解我们自己，并解答一些重大的谜团，比如意识这整件是怎么一回事？它似乎确实非常特别。就像我们的心智中存在着一个真正的奇迹。而AI为我们提供了一面镜子，让我们得以解答关于这整件事到底是是怎么一回事的一些重大问题。

**Sebastian Raschka** [04:22:35](https://www.youtube.com/watch?v=EV7WhVT270Q&t=15755s)：Well, one thing about that is also what I do think makes us very different from AI and why I don’t worry about AI taking over is, like you said, consciousness. We humans, we decide what we want to do. AI in its current implementation, I can’t see it changing. You have to tell it what to do. And so you still have the agency. It doesn’t take the agency from you because it becomes a tool. You tell it what to do. It will be more automatic than other previous tools. It’s certainly more powerful than a hammer, it can figure things out, but it’s still you in charge, right? So the AI is not in charge, you’re in charge. You tell the AI what to do and it’s doing it for you.

> **译**：Sebastian Raschka：嗯，关于这一点，有一件事也正是我认为我们与AI有很大区别、以及我不担心AI会接管世界的原因，就像你说的，是意识。我们人类，我们决定我们想做什么。AI在其当前的实现方式下，我看不出它会改变这一点。你必须告诉它该做什么。所以你仍然拥有自主权。它不会夺走你的自主权，因为它成了一种工具。你告诉它该做什么，它就会去做。它会比以前的工具更加自动化。它当然比锤子更强大，它能弄清楚一些事情，但主导权依然在你手里，对吧？所以不是AI在主导，而是你在主导。你告诉AI该做什么，然后它在为你做事。

**Lex Fridman** [04:23:17](https://www.youtube.com/watch?v=EV7WhVT270Q&t=15797s)：So in the post-singularity, post-apocalyptic war between humans and machines, you’re saying humans are worth fighting for?

> **译**：Lex Fridman：所以，在人机大战的后奇点、后末日时代，你是说人类还是值得为之战斗的？

**Sebastian Raschka** [04:23:27](https://www.youtube.com/watch?v=EV7WhVT270Q&t=15807s)：100%. I mean, the movie Terminator, they made in- -the ’80s, essentially, and I do think the only thing I can see going wrong is, of course, if things are explicitly programmed to do things that are harmful.

> **译**：Sebastian Raschka：百分之百。我的意思是，80年代拍的《终结者》这部电影，我确实认为唯一可能出问题的地方，当然是如果事物被明确编程去做出有害的事情。

**Lex Fridman** [04:23:43](https://www.youtube.com/watch?v=EV7WhVT270Q&t=15823s)：I think actually in a Terminator type of setup, I think humans win. I think we’re too clever. It’s hard to explain how we figure it out, but we do. And we’ll probably be using local LLMs, open source LLMs, to help fight the machines. I apologize for the ridiculousness. Like I said, Nathan, I’ve already been a big fan of yours for a long time. And I’ve been a big fan of yours, Sebastian, for a long time, so it’s an honor to finally meet you. Thank you for everything you put out into the world. Thank you for the excellent books you’re writing. Thank you for teaching us. And thank you for talking today. This was fun.

> **译**：Lex Fridman：我实际上觉得，在《终结者》那种设定下，人类会赢。我觉得我们太聪明了。很难解释我们是怎么想出办法的，但我们确实能做到。而且我们可能会利用本地大模型、开源大模型来协助对抗机器。抱歉，这听起来有点荒谬。就像我说的，Nathan，我一直是你的超级粉丝很长时间了。Sebastian，我也一直是你的超级粉丝很长时间了，所以很荣幸终于能见到你们。谢谢你们为这个世界付出的一切。谢谢你们写出那么棒的书。谢谢你们教导我们。也谢谢你们今天的畅谈。这非常有趣。

**Sebastian Raschka** [04:24:26](https://www.youtube.com/watch?v=EV7WhVT270Q&t=15866s)：Thank you for inviting us here and having this human connection, which is actually-

> **译**：Sebastian Raschka：谢谢你邀请我们来到这里，并进行这种人与人之间的连接，实际上这——

**Lex Fridman** [04:24:30](https://www.youtube.com/watch?v=EV7WhVT270Q&t=15870s)：-extremely valuable- -human connection. Thanks for listening to this conversation with Sebastian Raschka and Nathan Lambert. To support this podcast, please check out our sponsors in the description, where you can also find links to contact me, ask questions, give feedback, and so on. And now let me leave you with some words from Albert Einstein: “It is not that I’m so smart, but I stay with the questions much longer.” Thank you for listening, and hope to see you next time.

> **译**：Lex Fridman：——极其珍贵——人与人之间的连接。感谢收听这期与 Sebastian Raschka 和 Nathan Lambert 的对话。为了支持本播客，请查看简介中的赞助商信息，在那里你还可以找到与我联系、提问、反馈等相关链接。最后，让我用阿尔伯特·爱因斯坦的一句话来结束本期节目：“并不是我很聪明，而是我和问题相处了更久。”感谢收听，我们下期再见。

## About Lex Fridman
