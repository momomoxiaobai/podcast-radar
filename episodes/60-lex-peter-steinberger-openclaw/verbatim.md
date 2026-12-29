# Lex Fridman × Peter Steinberger: OpenClaw Viral AI Agent · 完整逐字稿

> **来源说明**：源自 Lex Fridman Podcast 官方英文完整逐字稿（https://lexfridman.com/peter-steinberger-transcript）
>
> **阅读导航**：本页为 100% 完整原始文本（零删减，支持上方关键词检索跳转）。快速把握核心结论请切换 [[tab:digest|精华摘要]]，图文结构化精读请切换 [[tab:transcript|精编文稿]]，人物与概念速查见 [[tab:glossary|人物与术语]]。

---

## Host of the Lex Fridman Podcast.

<figure>
  <img src="assets/cover.jpg" alt="Lex Fridman Podcast #491 · 开场演播室实景（Peter Steinberger / Lex Fridman）">
  <figcaption>现场实景：<strong>Lex Fridman Podcast #491 · 开场演播室实景（Peter Steinberger / Lex Fridman）</strong></figcaption>
</figure>

## Table of Contents

## Episode highlight

**Peter Steinberger** `[00:00:00]`: I watched my agent happily click the &#8220;I&#8217;m not a robot&#8221; button. I made the agent very aware. Like, it knows what his source code is. It understands th- how it sits and runs in its own harness. It knows where documentation is. It knows which model it runs. It understands its own system that made it very easy for an agent to&#8230; Oh, you don&#8217;t like anything? You just prompted it to existence, and then the agent would just modify its own software. People talk about self-modifying software, I just built it. I actually think wipe coding is a slur.

> **译**：Peter Steinberger：我看着我的智能体开心地点击了“我不是机器人”按钮。我让这个智能体具备了极高的自我感知能力。比如，它知道自己的源代码是什么，理解它如何在自己的运行框架中部署和执行，知道文档在哪里，知道自己运行的是哪个模型。它理解自身的整个系统，这使得智能体……哦，你对什么不满意？你只需要通过提示词把它创造出来，然后智能体就会自己修改它的软件。人们总在讨论自修改软件，我直接把它给做出来了。其实我觉得“擦拭编程”（wipe coding）这个词挺贬义的。

**Lex Fridman** `[00:00:31]`: You prefer agentic engineering?

> **译**：Lex Fridman：你更喜欢“智能体工程”？

**Peter Steinberger** `[00:00:33]`: Yeah, I always tell people I&#8217;d- I do agentic engineering, and then maybe after 3:00 AM, I switch to wipe coding, and then I have regrets on the next day.

> **译**：Peter Steinberger：对，我总是告诉别人我做的是智能体工程，不过可能过了凌晨三点之后，我会切换到“擦拭编程”，然后第二天就会后悔。

**Lex Fridman** `[00:00:40]`: What a walk of shame.

> **译**：Lex Fridman：真是充满羞耻感的一幕。

**Peter Steinberger** `[00:00:42]`: Yeah, you just have to clean up and, like, fix your sh- shit.

> **译**：Peter Steinberger：是啊，你只能收拾烂摊子，顺便修复你那……破代码。

**Lex Fridman** `[00:00:45]`: We&#8217;ve all been there.

> **译**：Lex Fridman：我们都经历过。

**Peter Steinberger** `[00:00:46]`: I used to write really long prompts. And by writing, I mean, I don&#8217;t write, I- I- I talk, you know? These- these hands are, like, too- too precious for writing now. I just- I just use bespoke prompts to build my software.

> **译**：Peter Steinberger：我以前写过非常长的提示词。但说到“写”，其实我根本不写，我都是——我都是靠说的，你知道吗？现在这双手对写字来说简直太……太金贵了。我只是——我只是用定制的提示词来构建我的软件。

**Lex Fridman** `[00:01:00]`: So, you, for real, with all those terminals, are using voice?

> **译**：Lex Fridman：所以你当真用着那么多终端，却全靠语音？

**Peter Steinberger** `[00:01:04]`: Yeah. I used to do it very extensively, to the point where there was a period where I lost my voice.

> **译**：Peter Steinberger：对。我以前用得非常频繁，甚至有一段时间嗓子都说哑了。

**Lex Fridman** `[00:01:13]`: I mean, I have to ask you, just curious. I- I know you&#8217;ve probably gotten huge offers from major companies. Can you speak to who you&#8217;re considering working with?

> **译**：Lex Fridman：我的意思是，我不得不问一句，纯粹出于好奇。我知道你可能收到了各大巨头公司开出的巨额邀约。你能谈谈你目前在考虑和谁合作吗？

**Peter Steinberger** `[00:01:27]`: Yeah.

> **译**：Peter Steinberger：可以。

## Introduction

**Lex Fridman** `[00:01:30]`: The following is a conversation with Peter Steinberger, creator of OpenClaw, formerly known as MoldBot, ClawedBot, Clawdus, Claude, spelled with a W as in lobster claw. Not to be confused with Claud, the AI model from Anthropic, spelled with a U. In fact, this confusion is the reason Anthropic kindly asked Peter to change the name to OpenClaw. So, what is OpenClaw? It&#8217;s an open-source AI agent that has taken over the tech world in a matter of days, exploding in popularity, reaching over 180,000 stars on GitHub, and spawning the social network mold book, where AI agents post manifestos and debate consciousness, creating a mix of excitement and fear in the general public.

> **译**：Lex Fridman：以下是与 OpenClaw 创作者 Peter Steinberger 的对话。OpenClaw 曾用名包括 MoldBot、ClawedBot、Cladus、Claude，其中 Claude 的 Claw 拼写带有一个 W，就像龙虾的大螯一样。不要与 Anthropic 推出的拼写带 U 的人工智能模型 Claude 混淆。事实上，正是这种混淆，促使 Anthropic 好言请求 Peter 将名称更改为 OpenClaw。那么，什么是 OpenClaw？它是一个开源的 AI 智能体，在短短几天内就席卷了整个科技界，人气呈爆炸式增长，在 GitHub 上的 Star 数超过了 18 万，并催生了社交网络 mold book（霉菌之书），AI 智能体们在上面发布宣言、辩论意识，在公众中引发了兴奋与恐惧交织的复杂情绪。

**Lex Fridman** `[00:02:19]`: And a kind of AI psychosis, a mix of clickbait fearmongering and genuine, fully justifiable concern about the role of AI in our digital, interconnected human world. OpenClaw, as its tagline states, is the AI that actually does things. It&#8217;s an autonomous AI assistant that lives in your computer, has access to all of your stuff, if you let it, talks to you through Telegram, WhatsApp, Signal, iMessage, and whatever else messaging client. Uses whatever AI model you like, including Claude Opus 4.6 and GPT 5.3 Codex, all to do stuff for you. Many people are calling this one of the biggest moments in the recent history of AI, since the launch of ChatGPT in November 2022.

> **译**：Lex Fridman：还有一种 AI 精神病，这是点击量诱导的恐慌贩卖，与人们对 AI 在我们数字化、互联的人类世界中所扮演角色的真正、完全合理的担忧相互交织。正如其标语所述，OpenClaw 是“真正能干事的 AI”。它是一个生活在你电脑里的自主 AI 助手，在你的允许下可以访问你所有的东西，通过 Telegram、WhatsApp、Signal、iMessage 以及任何其他消息客户端与你对话。它可以使用你喜欢的任何 AI 模型，包括 Claude Opus 4.6 和 GPT 5.3 Codex，一切都是为了替你办事。许多人称这是自 2022 年 11 月 ChatGPT 发布以来，近期 AI 历史上最重大的时刻之一。

**Lex Fridman** `[00:03:07]`: The ingredients for this kind of AI agent were all there, but putting it all together in a system that definitively takes a step forward over the line from language to agency, from ideas to actions, in a way that created a useful assistant that feels like one who gets you and learns from you, in an open source, community-driven way, is the reason OpenClaw took the internet by storm. Its power, in large part, comes from the fact that you can give it access to all of your stuff and give it permission to do anything with that stuff in order to be useful to you. This is very powerful, but it is also dangerous. OpenClaw represents freedom, but with freedom comes responsibility.

> **译**：Lex Fridman：这种 AI 智能体所需的各种要素原本就全都在那里，但将它们汇聚成一个系统，使其在语言与智能体能力之间、在想法与行动之间跨越界限，真正迈出决定性的一步——以一种开源、社区驱动的方式，打造出一个真正懂你、向你学习的实用助手，正是 OpenClaw 风靡互联网的原因。它的强大在很大程度上源于你可以赋予它对你所有内容的访问权限，并授权它对这些内容做任何事情，从而为你提供帮助。这非常强大，但也同样危险。OpenClaw 代表着自由，但自由伴随着责任。

**Lex Fridman** `[00:03:51]`: With it, you can own and have control over your data, but precisely because you have this control, you also have the responsibility to protect it from cybersecurity threats of various kinds. There are great ways to protect yourself, but the threats and vulnerabilities are out there. Again, a powerful AI agent with system-level access is a security minefield, but it also represents the future. Because when done well and securely, it can be extremely useful to each of us humans as a personal assistant. We discuss all of this with Peter, and also discuss his big-picture programming and entrepreneurship life story, which I think is truly inspiring. He spent 13 years building PSPDF Kit, which is a software used on a billion devices.

> **译**：Lex Fridman：有了它，你可以拥有并控制自己的数据，但也正因为拥有这种控制权，你同样有责任保护它免受各种网络安全威胁。虽然有很好的方法来保护自己，但威胁和漏洞始终客观存在。再次强调，一个拥有系统级访问权限的强大 AI 智能体是个安全雷区，但它也代表着未来。因为如果开发得当且安全，它可以作为个人助手，对我们每个人都极其有用。我们与 Peter 深入探讨了这一切，还讨论了他宏大的编程与创业人生故事，我认为这真的非常励志。他花了 13 年时间打造了 PSPDF Kit，这是一款被十亿台设备使用的软件。

**Lex Fridman** `[00:04:41]`: He sold it, and for a brief time, fell out of love with programming, vanished for three years, and then came back, rediscovered his love for programming, and built, in a very short time, an open source AI agent that took the internet by storm. He is, in many ways, the symbol of the AI revolution happening in the programming world. There was the ChatGPT moment in 2022, the DeepSeek moment in 2025, and now, in &#8217;26, we&#8217;re living through the OpenClaw moment, the age of the lobster. The start of the agentic AI revolution. What a time to be alive. This is a Lex Fridman podcast. To support it, please check out our sponsors in the description, or you can also find links to contact me, ask questions, give feedback, and so on. And now, dear friends, here&#8217;s Peter Steinberger.

> **译**：Lex Fridman：他将其售出，并在短时间内对编程失去了热情，消失了三年，然后又回归，重新发现了对编程的热爱，并在极短时间内构建了一个火爆全网的开源 AI 智能体。在很多方面，他成为了编程界正在发生的 AI 革命的象征。2022 年有 ChatGPT 时刻，2025 年有 DeepSeek 时刻，而现在，在 2026 年，我们正经历着 OpenClaw 时刻，即“龙虾时代”。智能体 AI 革命的序幕已经拉开。生逢这个时代真是太棒了。这里是 Lex Fridman 播客。为了支持本节目，请查看简介中的赞助商，或者你也可以找到相关链接来联系我、提问、反馈等等。现在，亲爱的朋友们，有请 Peter Steinberger。

## OpenClaw origin story

**Lex Fridman** `[00:05:36]`: The one and only, the Clawed Father. Actually, Benjamin predicted it in his tweet. &#8220;The following is a conversation with Claude, a respected crustacean.&#8221; It&#8217;s a hilarious-looking picture of a lobster in a suit, so I think the prophecy has been fulfilled. Let&#8217;s go to this moment when you built a prototype in one hour, that was the early version of OpenClaw. I think this story&#8217;s really inspiring to a lot of people because this prototype led to something that just took the internet by storm&#8230;. and became the fastest-growing repository in GitHub history, with now over 175,000 stars. So, what was the story of the one-hour prototype?

> **译**：Lex Fridman：独一无二的“龙虾之父”（Clawed Father）。其实 Benjamin 在他的推文中就预测过：“以下是与 Claude（一位受人尊敬的甲壳类动物）的对话。”那是一张穿着西装的龙虾的搞笑照片，所以我觉得这个预言已经实现了。让我们回到你在一小时内构建原型的那一刻，那是 OpenClaw 的早期版本。我觉得这个故事对很多人来说非常励志，因为这个原型催生了后来席卷互联网的事物……并成为了 GitHub 历史上增长最快的代码仓库，目前 Star 数已超过 17.5 万。那么，这个一小时原型背后的故事是怎样的？

**Peter Steinberger** `[00:06:20]`: You know, I wanted that since April.

> **译**：Peter Steinberger：你知道的，我从 4 月份就想要这个了。

**Lex Fridman** `[00:06:23]`: A personal assistant. AI personal assistant.

> **译**：Lex Fridman：一个个人助手。AI 个人助手。

**Peter Steinberger** `[00:06:25]`: Yeah. And I, I played around with some other things, like even stuff that gets all my WhatsApp, and I could just run queries on it. That was back when we had GPT-4.1, with the one million context window. And I, I pulled in all the data and then just asked him questions like, &#8220;What makes this friendship meaningful?&#8221;

> **译**：Peter Steinberger：对。而且我——我尝试过其他一些东西，甚至包括能获取我所有 WhatsApp 聊天记录、让我可以直接对其进行查询的工具。那是我们拥有带有 100 万上下文窗口的 GPT-4.1 的时代。我把所有数据拉进去，然后问它一些诸如“是什么让这段友谊变得有意义？”之类的问题。

**Lex Fridman** `[00:06:50]`: Mm-hmm.

> **译**：Lex Fridman：嗯哼。

**Peter Steinberger** `[00:06:50]`: And I got some, some really profound results. Like, I sent it to my friends and they got, like, teary eyes.

> **译**：Peter Steinberger：我得到了一些非常深刻的结果。比如，我把它发给朋友们，他们都感动得热泪盈眶。

**Lex Fridman** `[00:06:59]`: So, there&#8217;s something there.

> **译**：Lex Fridman：所以这其中确实有点门道。

**Peter Steinberger** `[00:07:01]`: Yeah. But then I&#8230; I thought all the labs will, will, will work on that. So I, I moved on to other things, and that was still very much in my early days of experimenting and pl- playing. You know, you have to&#8230; That&#8217;s how you learn. You just like, you do stuff and you play. And time flew by and it was November. I wanted to make sure that the thing I started is actually happening. I was annoyed that it didn&#8217;t exist, so I just prompted it into existence.

> **译**：Peter Steinberger：对。但后来……我觉得所有的实验室都会着手去做这个。所以我转向了其他事情，那时候我正处于实验和摸索的早期阶段。你知道的，你必须……学习就是这样。你就是去尝试、去玩。时光飞逝，转眼到了 11 月。我想确保我开始做的事情真正发生。我很恼火为什么它还不存在，于是我直接用提示词把它给创造出来了。

**Lex Fridman** `[00:07:36]`: I mean, that&#8217;s the beginning of the hero&#8217;s journey of the entrepreneur, right? And you&#8217;ve even with your original story with PS PDF kit, it&#8217;s like, &#8220;Why does this not exist? Let me build it.&#8221; And again, here&#8217;s diff- a whole different realm, but similar maybe spirit.

> **译**：Lex Fridman：我的意思是，这正是企业家英雄之旅的开端，对吧？你用自己最初打造 PS PDF Kit 的故事也是这样：“为什么这东西不存在？让我来自己做一个。”而这里又是一个完全不同的领域，但或许有着相似的精神。

**Peter Steinberger** `[00:07:52]`: Yeah, so I had this problem. I tried to show PDF on an iPad, which should not be hard.

> **译**：Peter Steinberger：对，当时我遇到了这个问题。我试图在 iPad 上显示 PDF，这本不该是一件难事。

**Lex Fridman** `[00:07:56]`: This is like 15 years ago, something like that.

> **译**：Lex Fridman：这大概是 15 年前的事了。

**Peter Steinberger** `[00:07:59]`: Yeah. Like the most, the most random thing ever. And suddenly, I had this problem and I, I wanted to help a friend. And there was, there was&#8230; Well, not like nothing existed, but it was just not good. And like&#8230; Like I tried it and it was like very, &#8220;Nah.&#8221; Like, &#8220;Hmm, I can do this better.&#8221;

> **译**：Peter Steinberger：对。就像是有史以来最随机的事情。突然之间，我碰到了这个难题，我想帮一个朋友。当时……也不能说完全没有现成的东西，但就是都不好用。就像……我试过了，感觉非常“呃……”、“嗯，我能做得更好。”

**Lex Fridman** `[00:08:17]`: By the way, for people who don&#8217;t know, this led to the development of PS PDF kit that&#8217;s used on a billion devices. So, the&#8230; It turns out that it&#8217;s pretty useful to be able to open a PDF.

> **译**：Lex Fridman：顺便说一句，对于不知情的观众来说，这催生了被十亿台设备使用的 PS PDF Kit 的诞生。所以……事实证明，能够打开 PDF 确实非常有用。

**Peter Steinberger** `[00:08:28]`: You could also make the joke that I&#8217;m really bad at naming.

> **译**：Peter Steinberger：你也可以开玩笑说，我在起名字这方面真的很烂。

**Lex Fridman** `[00:08:32]`: Yeah.

> **译**：Lex Fridman：对。

**Peter Steinberger** `[00:08:32]`: Like, name number five on the current project. And even PS PDF doesn&#8217;t really roll from the tongue.

> **译**：Peter Steinberger：比如当前这个项目已经是第五个名字了。而且甚至连 PS PDF 读起来都不是那么朗朗上口。

**Lex Fridman** `[00:08:39]`: Anyway, so you said &#8220;Screw it. Why don&#8217;t I do it?&#8221; So what was the&#8230; What was the prototype? What was the thing that you&#8230; What was the magical thing that you built in a short amount of time that you were like, &#8220;This might actually work as an agent,&#8221; where I talk to it and it does things?

> **译**：Lex Fridman：总之，你当时说：“管它的，为什么不由我来做呢？”那么，当时的……原型是什么？你花短时间打造的、那个让你觉得“这作为智能体可能真行，我跟它对话它就能干活”的神奇东西究竟是什么？

## Mind-blowing moment

**Peter Steinberger** `[00:08:55]`: There was&#8230; Like, one of my projects before already did something where I could bring my terminals onto the web and then I could, like, interact with them, but there also would be terminals on my Mac.

> **译**：Peter Steinberger：当时……其实我之前的某个项目就已经做过一些尝试，能把我的终端搬到网页上，然后我可以在上面进行交互，不过 Mac 上也会有相应的终端。

**Lex Fridman** `[00:09:06]`: Mm-hmm.

> **译**：Lex Fridman：嗯哼。

**Peter Steinberger** `[00:09:07]`: Viptunnel, which was like a, a weekend hack project that was still very early. And it was cloud code times. You know, you got a dopamine hit when you got something right. And now I get, like, mad when you get something wrong.

> **译**：Peter Steinberger：Viptunnel，那是一个周末黑客松项目，当时还非常早期。那是 Claude Code 盛行的时代。你知道的，当代码跑对的时候，你会获得多巴胺的狂喜。而现在，要是代码跑错了，我反而会抓狂。

**Lex Fridman** `[00:09:22]`: And you had a really great -– not to take a tangent -– but a great blog post describing that you converted Viptunnel. You vibe-coded Viptunnel from TypeScript into Zig of all programming languages with a single prompt. One prompt, one shot. Convert the entire code base into Zig.

> **译**：Lex Fridman：而且你写过一篇非常棒的博客文章——虽然有点扯远了——生动地描述了你是如何转换 Viptunnel 的。你竟然用单个提示词，就把 Viptunnel 的整个代码库从 TypeScript 奇迹般地重构转换成了 Zig 语言。一个提示词，一次搞定。

**Peter Steinberger** `[00:09:41]`: Yeah. There was this one thing where part of the architecture was&#8230; Took too much memory. Every terminal used like a node. And I wanted to change it to Rust and&#8230; I mean, I can do it. I can, I can manually figure it all out, but all my automated attempts failed miserably. And then I revisited about four or five months later. And I&#8217;m like, &#8220;Okay, now let&#8217;s use something even more experimental.&#8221; And I, and I just typed, &#8220;Convert this and this part to Sig,&#8221; and then let Codex run off. And it basically got it right. There was one little detail that I had to, like, modify afterwards, but it just ran for overnight or like six hours and just did its thing. And it&#8217;s like&#8230; It&#8217;s just mind-blowing.

> **译**：Peter Steinberger：对。当时的情况是，架构的一部分……占用了太多内存。每个终端都像是一个独立的节点，我想把它改成 Rust……我的意思是，我能做，我可以手动把所有东西都弄明白，但我所有自动尝试都惨遭失败。后来过了大约四五个月我又重新拾起这个项目，心想：“好吧，现在让我们用点更实验性的东西。”于是我直接输入：“把这部分和那部分转换成 Zig”，然后让 Codex 自行去跑。结果它基本上一次成功。只有一个小细节我事后需要修改一下，但它就这么运行了一整夜或大约六个小时，自己把活儿干完了。这简直……简直太令人震撼了。

**Lex Fridman** `[00:10:39]`: So that&#8217;s on the LLM programming side, refactoring. But uh, back to the actual story of the of the prototype. So how did Viptunnel connect to the first prototype where your, like, agents can actually work?

> **译**：Lex Fridman：所以那是 LLM 编程和代码重构方面的表现。不过，回到原型本身的实际故事上来。Viptunnel 是如何连接到第一个原型的——也就是你的智能体真正开始工作的那个阶段的？

**Peter Steinberger** `[00:10:52]`: Well, that was still very limited. You know, like I had this one experiment with WhatsApp, then I had this experiment, and both felt like not the right answer. And then my search bar was literally just hooking up WhatsApp to cloud code. One shot. The CLI message comes in. I call the CLI with -p. It does its magic, I get the string back and I send it back to WhatsApp. And I, I built this in one hour. And I felt&#8230; Already felt really cool. It&#8217;s like, &#8220;Oh, I could&#8230; I can, like, talk to my computer,&#8221; right? This&#8230; That, that was, that was cool. But I, I wanted images, &#8217;cause I alw- I often use images when I prompt. I think it&#8217;s such a, such an efficient way to give the agent more context.

> **译**：Peter Steinberger：嗯，当时还非常局限。你知道的，我有过 WhatsApp 的实验，也有过其他实验，但都感觉不是完美的答案。我的搜索栏实际上就是把 WhatsApp 连接到 Claude Code。一步到位。CLI 消息发进来，我用 `-p` 参数调用 CLI，它施展魔法，我拿回字符串然后发回给 WhatsApp。我只用一个小时就搞定了这个。当时就已经觉得非常酷了。心想：“哦，我居然可以……像这样跟我的计算机对话了”，对吧？这……这真的很酷。但我想要图片，因为我提示时经常使用图片。我觉得这是一种给智能体提供更多上下文的高效方式。

**Peter Steinberger** `[00:11:40]`: And they are really good at figuring out what I mean, e- even if it&#8217;s like a, a weird cropped-up screenshot. So I used it a lot and I wanted to do that in WhatsApp as well. Also, like, you know, just you run around, you see like a poster of an event, you just make a screenshot and like figure out if I have time there, if this is good, if my friends are maybe up for that. Just like images seemed im- important. So I, I worked a few&#8230; It took me a few more hours to actually get that right. And then it was just&#8230;&#8230; I, I used it a lot. And funny enough, that was just before I went on a trip to Marrakesh with my friends for a birthday trip. And there it was even better because internet was a little shaky but WhatsApp just works, you know?

> **译**：Peter Steinberger：它们非常擅长理解我的意思，即使那是一张奇怪的、裁剪过的截图。所以我经常使用它，也想在 WhatsApp 上实现这一点。而且，你知道的，你到处走动，看到一张活动的招牌海报，拍个截图，就能算算我当时有没有空、这个活动好不好、我的朋友们会不会感兴趣。总之图片似乎非常重要……我花了更多时间才真正把它做好。然后它就……我经常使用它。有趣的是，那正是我和朋友们去马拉喀ッシュ（Marrakesh）过生日旅行之前不久。在那边它甚至更好用，因为当地网络有点差，但 WhatsApp 就是好用，你知道的？

**Peter Steinberger** `[00:12:29]`: It&#8217;s like doesn&#8217;t matter, you have, like, edge, it still works. WhatsApp is just&#8230; It&#8217;s just made really well. So I ended up using it a lot. Translate this for me, explain this, find me places. Like, you just having a clanker doing, having Google for you, that was&#8230; Basically there was still nothing built but it still could do so much.

> **译**：Peter Steinberger：就像无所谓，你只有 Edge 网络它照样能用。WhatsApp 确实……做得太棒了。所以我最后经常用它：帮我翻译这个、向我解释那个、帮我找地方。就像你随身带着一个低配打杂的小玩意儿、为你调用谷歌一样，虽然当时本质上什么都还没开发好，但它已经能做这么多了。

**Lex Fridman** `[00:12:53]`: So, if we talk about the full journey that&#8217;s happening there with the agent, you&#8217;re just sending on this very thin line WhatsApp message via CLI, it&#8217;s going to a cloud code and cloud code is doing all kinds of heavy work and coming back to you with a thin message.

> **译**：Lex Fridman：所以，如果我们回顾智能体经历的整个历程，你只是通过 CLI 在这条非常薄的 WhatsApp 消息通道上发送信息，它被发往 Claude Code，而 Claude Code 在后台做着各种繁重的工作，最后再把简短的消息反馈给你。

**Peter Steinberger** `[00:13:13]`: Yeah. It was slow because every time I boot up the CLI, but it&#8230; It was really cool already. And it could just use all the things that I already had built. I had built like a whole bunch of CLI stuff over the month so it, it felt really powerful.

> **译**：Peter Steinberger：对。虽然每次启动 CLI 时速度有点慢，但已经非常酷了。而且它可以直接调用我过去几个月里构建的所有东西，所以感觉能量巨大。

**Lex Fridman** `[00:13:31]`: There is something magical about that experience that&#8217;s hard to put into words. Being able to use a chat client to talk to an agent, versus, like, sitting behind a computer and like, I don&#8217;t know, using cursor or even using Cloud Code CLI in the terminal. It&#8217;s a different experience than being able to sit back and talk to it. I mean, it seems like a trivial step but, it- in some sense it&#8217;s a&#8230; It&#8217;s like a phase shift in the integration of AI into your life and how it feels, right?

> **译**：Lex Fridman：那种体验确实有一种难以言喻的神奇感。能够使用聊天客户端与智能体对话，与坐在电脑后面、不知道怎么用 Cursor 甚至在终端里用 Claude Code CLI 相比，完全是不同的体验。那种可以靠在椅背上跟它对话的感觉，虽然看起来只是小小的一步，但在某种程度上，它就像是 AI 融入你生活方式以及体验感的一次相变，对吧？

**Peter Steinberger** `[00:14:05]`: Yeah. Yeah. I, I read this tweet this morning where someone said, &#8220;Oh, there&#8217;s no magic in it. It&#8217;s just like, it does this and this and this and this and this and this.&#8221; And it almost feels like a hobby, just as cursor or perplexity. And I&#8217;m like, well, if that&#8217;s a hobby that&#8217;s kind of a compliment, you know? They&#8217;re like, they&#8217;re not doing too bad. Thank you I guess? Yes. I mean, isn&#8217;t, isn&#8217;t, isn&#8217;t magic often just like you take a lot of things that are already there but bring them together in new ways? Like, I don&#8217;t&#8230; There&#8217;s no&#8230; Yeah. Maybe there&#8217;s no magic in there but sometimes just rearranging things and, like, adding a few new ideas is all the magic that you need.

> **译**：Peter Steinberger：对，对。我今天早上看到一条推文，有人说：“哦，这根本没什么神奇的。不就是它做了这个、这个、这个、这个、这个嘛。”这感觉几乎像是个业余玩具，就像 Cursor 或 Perplexity 一样。我想，好吧，如果这也能算业余玩具，那倒算是一种恭维了，你知道吗？说明它们做得其实还不错。我该说谢谢吗？是的。我的意思是，魔法不往往就是把许多现有的东西用新的方式组合在一起吗？我觉得……并没有……对吧。也许里面确实没有什么魔法，但有时只要重新排列组合一下，再加入几个新点子，那就是你所需要全部的魔法了。

**Lex Fridman** `[00:14:51]`: It&#8217;s really hard to convert into words what is, what is magic about a thing. If you look at the, the scrolling on an iPhone, why is that so pleasant? There&#8217;s a lot of elements about that interface that makes it incredibly pleasant, that is fundamental to the experience of using a smartphone, and it&#8217;s like, okay, all the components were there. Scrolling was there, everything was there.

> **译**：Lex Fridman：要把某种事物的美妙之处用言语表达出来实在是太难了。如果你看看 iPhone 上的滚动，为什么会那么流畅舒服？那个界面的很多元素让它变得极其舒适，这是使用智能手机体验的基础，就好像，好吧，所有的组件本来都在那儿。滚动功能在那儿，一切都在那儿。

**Peter Steinberger** `[00:15:13]`: Nobody did it-

> **译**：Peter Steinberger：没有人去做——

**Lex Fridman** `[00:15:14]`: Yep

> **译**：Lex Fridman：对。

**Peter Steinberger** `[00:15:14]`: &#8230; and afterwards it felt so obvious.

> **译**：Peter Steinberger：……而事后感觉又是如此显而易见。

**Lex Fridman** `[00:15:16]`: Yeah, so obvious.

> **译**：Lex Fridman：对，太明显了。

**Peter Steinberger** `[00:15:16]`: Right? But still&#8230; You know the moment where it, it blew my mind was when, when I- I used it a lot and then at some point I just sent it a message and, and then a typing indicator appeared. And I&#8217;m like, wait, I didn&#8217;t build that, it only m- it only has image support, so what is it even doing? And then it would just reply.

> **译**：Peter Steinberger：对吧？但还是……你知道让我感到震撼的时刻是，我经常使用它，然后有一次我只是给它发了一条消息，接着出现了一个正在输入的提示。我想，等等，我可没构建那个功能，它只支持图像，那它到底在干什么？然后它就回复了。

**Lex Fridman** `[00:15:42]`: What was the thing you sent it?

> **译**：Lex Fridman：你发给它的到底是什么？

**Peter Steinberger** `[00:15:43]`: Oh, just a random question like, &#8220;Hey, what about this in this restaurant?&#8221; You know? Because we were just running around and checking out the city. So that&#8217;s why I, I didn&#8217;t, didn&#8217;t even think when I used it because sometimes when you&#8217;re in a hurry typing is annoying.

> **译**：Peter Steinberger：哦，只是一个随口问的问题，比如：“嘿，这家餐馆怎么样？”你知道的？因为我们当时正在到处跑，看看这座城市。所以这就是为什么我用它时甚至都没多想，因为有时当你赶时间时，打字是很烦人的。

**Lex Fridman** `[00:15:59]`: So, oh, you did an audio message?

> **译**：Lex Fridman：哦，所以你发了一条语音消息？

**Peter Steinberger** `[00:16:00]`: Yeah. And it just, it just worked and I&#8217;m like&#8230;

> **译**：Peter Steinberger：对。然后它就这么运作了，我就觉得……

**Lex Fridman** `[00:16:03]`: And it&#8217;s not supposed to work because-

> **译**：Lex Fridman：而且它按理说不该起作用，因为——

**Peter Steinberger** `[00:16:05]`: No

> **译**：Peter Steinberger：对。

**Lex Fridman** `[00:16:05]`: &#8230; you didn&#8217;t give it that-

> **译**：Lex Fridman：——你并没有赋予它那个——

**Peter Steinberger** `[00:16:07]`: No, literally

> **译**：Peter Steinberger：不，真的。

**Lex Fridman** `[00:16:07]`: &#8230; capability.

> **译**：Lex Fridman：——能力。

**Peter Steinberger** `[00:16:08]`: I literally went, &#8220;How the fuck did he do that?&#8221; And it was like, &#8220;Yeah, the mad lad did the following. He sent me a message but it only, only was a file and no file ending.&#8221; So I checked out the header of the file and it found that it was, like, opus so I used ffmpeg to convert it and then I wanted to use whisper but it didn&#8217;t had it installed. But then I found the OpenAI key and just used Curl to send the file to OpenAI to translate and here I am.

> **译**：Peter Steinberger：我当时简直惊呼：“这混蛋是怎么做到的？”然后它就回复：“对啊，那个疯子干了下面这些事。他给我发了一条消息，但它只有一个文件，而且没有文件后缀。所以我检查了文件的文件头，发现它是 opus 格式，于是我用 ffmpeg 对其进行了转换，接着我想用 whisper，但它没有安装。不过随后我找到了 OpenAI 的密钥，直接用 Curl 把文件发送给 OpenAI 进行翻译，然后我就搞定啦。”

**Peter Steinberger** `[00:16:39]`: Just looked at the message I&#8217;m like, &#8220;Oh wow.&#8221;

> **译**：Peter Steinberger：我看着这条消息，心想：“噢，哇塞。”

**Lex Fridman** `[00:16:43]`: You didn&#8217;t teach it any of those things and the agent just figured it out, did all those conversions, the translations. It figured out the API, it figured out which program to use, all those kinds of things. And you were just absent-mindedly just sent an audio message when it came back.

> **译**：Lex Fridman：你根本没有教过它任何这些东西，而这个智能体自己摸索出来了，完成了所有这些转换和翻译。它弄懂了 API，弄懂了该用哪个程序，诸如此类的事情。而你当时只是心不在焉地发了一条语音消息，它就回来了。

**Peter Steinberger** `[00:16:56]`: Yeah, like, so clever even because he would have gotten the whisper local path, he would have had to download a model. It would have been too slow. So like, there&#8217;s so much world knowledge in there, so much creative problem solving. A lot of it I think mapped from&#8230; If you get really good at coding that means you have to be really good at general purpose problem solving. So that&#8217;s a skill, right? And that just maps into other domains. So it had the problem of like, what is this file with no file ending? Let&#8217;s figure it out. And that&#8217;s when it kind of clicked for me. It&#8217;s like, I was like very impressed. And somebody sent a pull request for Discord support and I&#8217;m like, &#8220;This is a WhatsApp relay.

> **译**：Peter Steinberger：对啊，太聪明了，甚至连这都能想到：如果它要获取 whisper 的本地路径，它还得下载一个模型，那会太慢了。所以这里面包含着如此多的世界知识，如此多的创造性问题解决能力。我觉得其中很大一部分对应着……如果你非常擅长编程，那就意味着你必须非常擅长通用问题解决。所以这是一项技能，对吧？而这可以直接映射到其他领域。因此它遇到了“这个没有后缀的文件到底是什么”的问题，然后去把它搞明白了。就是在那一刻，对我来说一切仿佛水到渠成。我当时印象非常深刻。然后有人提交了一个支持 Discord 的拉取请求，我想：“这是一个 WhatsApp 转发代理啊。”

**Peter Steinberger** `[00:17:37]`: That doesn&#8217;t, doesn&#8217;t fit at all.&#8221;

> **译**：Peter Steinberger：这根本不搭嘛。

**Lex Fridman** `[00:17:40]`: At that time it was called WA Relay.

> **译**：Lex Fridman：当时它叫 WA Relay。

**Peter Steinberger** `[00:17:42]`: Yeah. And so I debated with me like, do I want that? Do I not want that? And then I thought, well maybe, maybe I do that because that could be a cool way to show people. Because I&#8230; So far I did it in WhatsApp as like groups you know but don&#8217;t really want to give my phone number to every internet stranger.

> **译**：Peter Steinberger：对。所以我当时在心里纠结：我到底想要这个吗？我不要这个吗？然后我想，好吧，也许我可以搞一下，因为这可能是向人们展示的好方法。因为我……到目前为止我把它用在 WhatsApp 的群聊里，你知道的，但你又 realmente 不想把自己的电话号码给每一个互联网陌生人。

**Lex Fridman** `[00:18:07]`: Yeah.

> **译**：Lex Fridman：对。

**Peter Steinberger** `[00:18:07]`: Journalists manage to do that anyhow now so that&#8217;s a different story. So I merged it-&#8230; from Shadow, who helped me a lot with the whole project. So, thank you. And, and I put my, my bot in there.

> **译**：Peter Steinberger：记者现在无论如何都能搞到，所以那是另一回事了。所以我合并了它——来自 Shadow 的代码，他帮了我很多关于整个项目的忙。所以，谢谢你。然后，我把我的机器人放进去了。

## Why OpenClaw went viral

**Lex Fridman** `[00:18:27]`: On Discord?

> **译**：Lex Fridman：在 Discord 上？

**Peter Steinberger** `[00:18:28]`: Yeah. No security because I didn&#8217;t&#8230; I hadn&#8217;t built sandboxing in yet. I, I just prompted it to, like, only listen to me. And then some people came and tried to hack it, and I just&#8230; Or, like, just watched and I just kept working in the open, you know? Like, y- I used my agent to build my agent harness and to test, like, various stuff. And that&#8217;s very quickly when it clicked for people. So it&#8217;s almost like it needs to be experienced. And from that time on, that was January the 1st, I, I got my first real influencer being a fan and did videos, dachitze. Thank you. And, and from there on, I saw, I started gaining up speed. And at the same time, my, my sleep cycle went shorter and shorter because I, I felt the storm coming, and I just worked my ass off to get it to&#8230;

> **译**：Peter Steinberger：对。没有任何安全性，因为我没有……我当时还没把沙箱机制构建进去。我只是给它下提示词，比如“只听我的”。然后有些人过来试图黑它，我只是……或者说，就看着它，我一边公开工作，你知道的？比如，我用我的智能体来构建我的智能体脚手架（harness），并测试各种东西。很快大家就都顿悟了。所以这几乎是需要亲身体验的。从那个时候开始，那是 1 月 1 日，我迎来了第一个成为粉丝的真正大 V，并做了视频，dachitze。谢谢你。从那以后，我开始加速前进。与此同时，我的睡眠时间越来越短，因为我能感觉到风暴正在逼近，我拼了老命去把它……

**Peter Steinberger** `[00:19:33]`: into a state where it&#8217;s kinda good.

> **译**：Peter Steinberger：……搞到一个还不错的状态。

**Lex Fridman** `[00:19:38]`: There&#8217;s a few components and we&#8217;ll talk about how it all works, but basically, you&#8217;re able to talk to it using WhatsApp, Telegram, Discord. So that&#8217;s a component that you have to get right.

> **译**：Lex Fridman：这里面有好几个组件，我们待会儿会讨论它们是如何运作的，但基本上，你可以通过 WhatsApp、Telegram、Discord 和它对话。所以这是你必须做对的一个组件。

**Peter Steinberger** `[00:19:48]`: Yeah.

> **译**：Peter Steinberger：对。

**Lex Fridman** `[00:19:49]`: And then you have to figure out the agentic loop, you have to have the gateway, you have the harness, you have all those components that make it all just work nicely.

> **译**：Lex Fridman：然后你必须弄清楚智能体循环（agentic loop），你得有网关（gateway），有脚手架，拥有所有这些让一切顺畅运转的组件。

**Peter Steinberger** `[00:19:56]`: Yeah. It felt like Factorio times infinite.

> **译**：Peter Steinberger：对。感觉就像无限倍速的《异星工厂》（Factorio）。

**Lex Fridman** `[00:20:00]`: Right.

> **译**：Lex Fridman：对吧。

**Peter Steinberger** `[00:20:01]`: I, I feel like I built my little- &#8230; my little playground. Like, I never had so much fun than building this project. You know? Like, you have like, &#8220;Oh,&#8221; I go like, level one agentic loop. What can I do there? How can I be smart at queuing messages? How can I make it more human-like? Oh, then I had this idea of&#8230; Because the loop always&#8230; The agent always replies something, but you don&#8217;t always want an agent to reply something in a group chat. So I gave him this no-reply token. So I gave him an option to shut up. So it, it feels more natural.

> **译**：Peter Steinberger：我感觉我建造了自己的小——我的小游乐场。真的，我从来没有像开发这个项目时这样觉得这么好玩。你知道吗？就像，你会说：“哦，”我心想，第一级智能体循环。我在那里能做什么？如何聪明地对消息进行排队？如何让它更像人类？哦，然后我有了这个想法……因为循环总是——智能体会回复某些内容，但在群聊中，你并不总是希望智能体回复什么。所以我给了它一个无回复令牌（no-reply token）。所以我给了它一个闭嘴的选项。这样它感觉就更自然了。

**Lex Fridman** `[00:20:32]`: That&#8217;s level two.

> **译**：Lex Fridman：那是第二级。

**Peter Steinberger** `[00:20:34]`: Y- uh, yeah, yeah. Yeah, on the- on the-

> **译**：Peter Steinberger：对——呃，对，对。对，在——在——

**Lex Fridman** `[00:20:36]`: Factorio.

> **译**：Lex Fridman：`[00:20:36]`：异星工厂（Factorio）。

**Peter Steinberger** `[00:20:36]`: On the agentic loop. And then I go to memory, right?

> **译**：Peter Steinberger：`[00:20:36]`：关于智能体循环。然后我进入了记忆模块，对吧？

**Lex Fridman** `[00:20:39]`: Yeah.

> **译**：Lex Fridman：`[00:20:39]`：对。

**Peter Steinberger** `[00:20:39]`: You want him to, like, remember stuff. So maybe, maybe the end&#8230; The ultimate boss is continuous reinforcement learning, but I&#8217;m, I&#8217;m, like, at&#8230; I feel like I&#8217;m level two or three with Markdown files and the vector database. And then you, you can go to level community management, you can go to level website and marketing. There&#8217;s just so many hats that you have to have on. Not even talking about native apps. That&#8217;s just, like, infinite different levels and infinite level ups you can do.

> **译**：Peter Steinberger：`[00:20:39]`：你会希望它能记住各种东西。所以也许，也许最终的目标是持续强化学习，但我，但我现在……我觉得自己还处于第二或第三层，用的是 Markdown 文件和向量数据库。然后你，你可以转向社群管理层，你可以转向网站和营销层。你必须扮演的角色实在太多了。这还不算原生应用。这简直就像是有无数个不同的层级和无数个可以升级的关卡。

**Lex Fridman** `[00:21:08]`: So the whole time you&#8217;re having fun. We should say that for the most part, throughout this whole process, you&#8217;re a one-man team. There&#8217;s people helping, but you&#8217;re doing so much of the key core development.

> **译**：Lex Fridman：`[00:21:08]`：所以整个过程你都乐在其中。我们得提一下，基本上在整个过程中，你都是一个人的团队。虽然有人帮忙，但很多核心关键开发都是你一个人完成的。

**Peter Steinberger** `[00:21:21]`: Yeah.

> **译**：Peter Steinberger：`[00:21:21]`：对。

**Lex Fridman** `[00:21:21]`: And having fun? You did, in January, 6,600 commits. Probably more.

> **译**：Lex Fridman：`[00:21:21]`：而且乐在其中？你在 1 月份完成了 6,600 次提交。可能还更多。

**Peter Steinberger** `[00:21:28]`: I sometimes posted a meme. I&#8217;m limited by the technology of my time. I could do more if agents would be faster.

> **译**：Peter Steinberger：`[00:21:28]`：我有时会发一个梗图：我受限于我这个时代的技术。如果智能体能更快的话，我还能做更多。

**Lex Fridman** `[00:21:34]`: But we should say you&#8217;re running multiple agents at the same time.

> **译**：Lex Fridman：`[00:21:34]`：但我们得说，你同时在运行多个智能体。

**Peter Steinberger** `[00:21:37]`: Yeah. Depending on how much I slept and how difficult of the tasks I work on, between four and 10.

> **译**：Peter Steinberger：`[00:21:37]`：对。这取决于我睡了多久以及我正在处理的任务有多难，数量在 4 到 10 个之间。

**Lex Fridman** `[00:21:45]`: Four and 10 agents. Uh there&#8217;s so many possible directions, speaking of Factorio, that we can go here. But one big picture one is, why do you think your work, Open Claw, won? In this world, if you look at 2025, so many startups, so many companies were doing kind of agentic type stuff, or claiming to. And here, Open Claw comes in and destroys everybody. Like, why did you win?

> **译**：Lex Fridman：`[00:21:45]`：4 到 10 个智能体。呃，说到异星工厂，我们有太多可能的方向可以探讨了。但其中一个宏观的问题是：你认为为什么你的作品 OpenClaw 赢了？在这个世界里，如果你看 2025 年，有那么多初创公司、那么多公司都在做某种类型的智能体，或者宣称自己在做。而就在这里，OpenClaw 横空出世，击败了所有人。比如，你为什么能赢？

**Peter Steinberger** `[00:22:15]`: Because they all take themselves too serious.

> **译**：Peter Steinberger：`[00:22:15]`：因为他们都把自己看得太严肃了。

**Lex Fridman** `[00:22:18]`: Yeah.

> **译**：Lex Fridman：`[00:22:18]`：对。

## Self-modifying AI agent

**Peter Steinberger** `[00:22:19]`: Like, it&#8217;s hard to compete against someone who&#8217;s just there to have fun.

> **译**：Peter Steinberger：`[00:22:19]`：听着，要和一个只是为了好玩而加入的人竞争是很困难的。

**Lex Fridman** `[00:22:24]`: Yeah.

> **译**：Lex Fridman：`[00:22:24]`：对。

**Peter Steinberger** `[00:22:24]`: I wanted it to be fun, I wanted it to be weird. And if you see, like, all the, all the lobster stuff online I think I, I managed weird. I&#8230; You know, for the longest time, the only, the only way to install it was git clone, pnpm build, pnpm gateway. Like, you clone it, you build it, you run it. And then the, the agent&#8230; I made the agent very aware. Like, it knows that it is&#8230; What its source code is. It understands th- how it sits and runs in its own harness. It knows where documentation is. It knows which model it runs. It knows if you turn on the voice or, or reasoning mode. Like, I, I wanted to be more human-like, so it understands its own system that made it very easy for an agent to&#8230; Oh, you don&#8217;t like anything?

> **译**：Peter Steinberger：`[00:22:24]`：我希望它好玩，我希望它有点怪异。如果你看到网上所有那些龙虾相关的内容，我觉得我把这种“怪异”管理得很好。我……你知道，很长一段时间里，安装它的唯一方法就是 git clone、pnpm build、pnpm gateway。就像，你克隆它，你构建它，你运行它。然后，这个智能体……我让这个智能体非常有自我意识。比如，它知道它是……它的源代码是什么。它理解它是如何在其自身的运行框架（harness）中坐落和运行的。它知道文档在哪里。它知道它运行的是哪个模型。它知道你是否开启了语音或推理模式。比如，我希望它更像人类一点，所以它理解构建它自身的那个系统，这使得智能体非常容易去——哦，你不喜欢什么？

**Peter Steinberger** `[00:23:19]`: You just prompted it to existence, and then the agent would just modify its own software. You know, we have people talk about self-modifying software. I just built it and didn&#8217;t even&#8230; I didn&#8217;t even plan it so much. It just happened.

> **译**：Peter Steinberger：`[00:23:19]`：你只需要通过提示词（prompt）让它诞生，然后智能体就会自己修改它的软件。你知道，我们经常听到人们谈论自修改软件（self-modifying software）。我只是把它构建出来了，甚至都没有……我甚至都没怎么刻意计划。它就这么自然而然地发生了。

**Lex Fridman** `[00:23:35]`: Can you actually speak to that? &#8216;Cause it&#8217;s just fascinating. So you have this piece of software that&#8217;s written in TypeScript-

> **译**：Lex Fridman：`[00:23:35]`：你能具体谈谈这个吗？因为这实在太迷人了。所以你有一段用 TypeScript 编写的软件——

**Peter Steinberger** `[00:23:43]`: Yeah

> **译**：Peter Steinberger：`[00:23:43]`：对。

**Lex Fridman** `[00:23:43]`: &#8230; that&#8217;s able to, via the agentic loop, modify itself. I mean, what a moment to be alive in the history of humanity and the history of programming. Here&#8217;s the thing that&#8217;s used by a huge amount of people to do incredibly powerful things in their lives, and that very system can rewrite itself, can modify itself. Can you just, like, speak to the power of that? Like, isn&#8217;t that incredible? Like, when did you first close the loop on that?

> **译**：Lex Fridman：`[00:23:43]`：——它能够通过智能体循环来修改自身。我的天，在人类历史和编程历史上，这是多么震撼的一个时代啊！这里有一个被大量人群用来在生活中完成极其强大任务的系统，而这个系统本身竟然可以重写自己、修改自己。你能谈谈这其中的力量吗？难道这不不可思议吗？你是什么时候第一次闭环实现这一点的？

**Peter Steinberger** `[00:24:14]`: Oh, because that&#8217;s how I built it as well, you know? Most of it is built by Codex, but oftentimes I&#8230; When I debug it, I&#8230;&#8230; I use self-introspection so much. It&#8217;s like, &#8220;Hey, what tools do you see? Can you call the tool yourself?&#8221; Or like, &#8220;What error do you see? Read the source code. Figure out what&#8217;s the problem.&#8221; Like, I just found it an incredibly fun way to&#8230; That the agent, the very agent and software that you use is used to debug itself, so that it felt just natural that everybody does that. And that it led to so many, so many pull requests by people who never wrote software. I mean, it also did show that people never wrote software . So I call them prompt requests in the end.

> **译**：Peter Steinberger：`[00:24:14]`：哦，因为我本来就是这样构建它的，你知道吗？它的大部分都是由 Codex 构建的，但通常情况下，当我调试它时，我……我非常频繁地使用自我内省（self-introspection）。就像是：“嘿，你看到了什么工具？你能自己调用这个工具吗？”或者像：“你看到了什么错误？去读源代码。找出问题所在。”比如，我只是觉得这是一种极其有趣的方式……你所使用的那个智能体和软件本身被用来调试它自己，这让人觉得每个人都这么做是再自然不过的事了。这促成了无数从不写软件的人提交了无数的拉取请求（pull request）。我的意思是，这也确实表明了这些人以前从不写软件。所以最后我把它们叫做“提示词请求”（prompt requests）。

**Peter Steinberger** `[00:25:00]`: But I don&#8217;t want to, like, pull that down because every time someone made the first pull request is a win for our society, you know? Like, it&#8230; Like, it doesn&#8217;t matter how, how shitty it is, y- you gotta start somewhere. So I know there&#8217;s, like, this whole big movement of people complain about open source and the quality of PRs, and a whole different level of problems. But on a different level, I found it&#8230; I found it very meaningful that, that I built something that people love to think of so much that they actually start to learn how open source works.

> **译**：Peter Steinberger：`[00:25:00]`：但我并不想贬低这一点，因为每次有人提交第一个 pull request，对我们社会来说都是一次胜利，你知道吗？就像……不管它有多烂，你总得从某处开始。所以我知道现在有一整场轰轰烈烈的运动，人们抱怨开源和 PR 的质量，以及各种不同层面的问题。但在另一个层面上，我发现它……我发现这非常有意义——我构建了一些人们非常喜爱、以至于他们甚至开始主动去学习开源是如何运作的东西。

**Lex Fridman** `[00:25:37]`: Yeah, you were &#8230; The Open Cloud project was the first pull request. You were the first for so many. That is magical. So many people that don&#8217;t know how to program are taking their first step into the programming world with this.

> **译**：Lex Fridman：`[00:25:37]`：对，你是……OpenClaw 项目是他们的第一个 pull request。对于这么多人来说，你都是他们的“第一次”。这太神奇了。那么多原本不会编程的人，正借此迈出他们进入编程世界的第一步。

**Peter Steinberger** `[00:25:52]`: Isn&#8217;t that a step up for humanity? Isn&#8217;t that cool?

> **译**：Peter Steinberger：`[00:25:52]`：这难道不是人类的一大进步吗？这难道不酷吗？

**Lex Fridman** `[00:25:54]`: Creating builders.

> **译**：Lex Fridman：`[00:25:54]`：在创造创造者。

**Peter Steinberger** `[00:25:56]`: Yeah. Like, the bar to do that was so high, and, like, with agents, and with the right software, it just, like, went lower and lower. I don&#8217;t know. I was at a&#8230; And I also organize another type of meetup. I call it&#8230; I called it Cloud Code Anonymous. You can get the inspiration from. Now, I call it Agents Anonymous- &#8230; for, for reasons.

> **译**：Peter Steinberger：`[00:25:56]`：对。以前要做到这一点的门槛太高了，而有了智能体和正确的软件，这个门槛就变得越来越低。我不知道。我当时在参加一个……而且我还组织了另一种聚会。我把它叫做……我以前管它叫“Claude Code 匿名互助会”（Cloud Code Anonymous），你能猜到灵感来自哪。现在我出于种种原因把它改名为“智能体匿名互助会”（Agents Anonymous）。

**Lex Fridman** `[00:26:23]`: Agents Anonymous.

> **译**：Lex Fridman：`[00:26:23]`：智能体匿名互助会。

**Peter Steinberger** `[00:26:24]`: And-

> **译**：Peter Steinberger：`[00:26:24]`：然后——

**Lex Fridman** `[00:26:25]`: Oh, it&#8217;s so funny on so many levels. I&#8217;m sorry, go ahead.

> **译**：Lex Fridman：`[00:26:25]`：哦，在各个层面上都太搞笑了。抱歉，你接着说。

**Peter Steinberger** `[00:26:29]`: Yeah. And there was this one guy who, who talked to me. He&#8217;s like, &#8220;I run this design agency, and we, we never had custom software. And now I have, like, 25 little web services for various things that help me in my business. And I don&#8217;t even know how they work, but they work.&#8221; Uh, and he was just, like, very happy that my stuff solved some of his problems. And he was, like, curious enough that he actually came to, like, a, a Enchantic meetup, even though he&#8217;s&#8230; He doesn&#8217;t really know how software works.

> **译**：Peter Steinberger：`[00:26:29]`：对。当时有个人跟我谈起过。他说：“我经营着这家设计公司，我们以前从来没有定制软件。现在我有大约 25 个用于各种用途的小型 Web 服务，它们在业务上帮助了我。我甚至不知道它们是怎么运作的，但它们就是管用。”呃，他只是对我的东西解决了他的一些问题感到非常高兴。而且他好奇到甚至真的来参加了一个智能体聚会（agentic meetup），尽管他……他其实并不懂软件是怎么运作的。

## Name-change drama

<figure>
  <img src="assets/studio-1.jpg" alt="Lex Fridman Podcast #491 · 访谈中段现场画面（Peter Steinberger / Lex Fridman）">
  <figcaption>现场实景：<strong>Lex Fridman Podcast #491 · 访谈中段现场画面（Peter Steinberger / Lex Fridman）</strong></figcaption>
</figure>

**Lex Fridman** `[00:27:04]`: Can we actually rewind a little bit and tell the saga of the name change? First of all, it started out as Wa-Relay.

> **译**：Lex Fridman：`[00:27:04]`：我们能不能倒回去一点，讲讲改名的传奇故事？首先，它最初叫 Wa-Relay。

**Peter Steinberger** `[00:27:12]`: Yeah.

> **译**：Peter Steinberger：`[00:27:12]`：对。

**Lex Fridman** `[00:27:12]`: And then it went to-

> **译**：Lex Fridman：`[00:27:12]`：然后变成了——

**Peter Steinberger** `[00:27:13]`: Claude&#8217;s.

> **译**：Peter Steinberger：`[00:27:13]`：Claude's。

**Lex Fridman** `[00:27:14]`: Claude&#8217;s.

> **译**：Claude 的。

**Peter Steinberger** `[00:27:15]`: Yeah. You know, when I, when I built it in the beginning, my agent had no personality. It was just&#8230; It was Claude Code. It&#8217;s like this sycophantic opus, very friendly. And I&#8230; When you talk to a friend on WhatsApp, they don&#8217;t talk like Claude Code. So I wanted&#8230; I, I felt this&#8230; I just didn&#8217;t f- It didn&#8217;t feel right, so I, I wanted to give it a personality.

> **译**：Peter Steinberger：嗯。你知道的，当我在一开始构建它的时候，我的智能体其实没有个性。它只是……它就是 Claude Code。它就像那种谄媚的 Opus，非常友好。而我……当你和 WhatsApp 上的朋友聊天时，他们说话可不会像 Claude Code 那样。所以我想要……我当时就觉得这……感觉不太对劲，所以我想要给它赋予一个个性。

**Lex Fridman** `[00:27:41]`: Make it spicier, make it-

> **译**：Lex Fridman：让它更有风味一点，让它——

**Peter Steinberger** `[00:27:43]`: Yeah

> **译**：Peter Steinberger：对。

**Lex Fridman** `[00:27:43]`: &#8230; something. By the way, that&#8217;s actually hard to put into words as well. And we should mention that, of course, you create the soul.md, inspired by Anthropic&#8217;s constitutional AI work-

> **译**：Lex Fridman：——来点别的。顺便说一句，要把这一点用语言表达出来其实也很难。我们应该提到，你当然创造了 soul.md，它灵感来源于 Anthropic 的宪法式 AI 工作——

**Peter Steinberger** `[00:27:53]`: Mm-hmm

> **译**：Peter Steinberger：嗯哼。

**Lex Fridman** `[00:27:53]`: &#8230; how to make it spicy.

> **译**：Lex Fridman：——关于如何让它更有趣、更有性格。

**Peter Steinberger** `[00:27:55]`: Partially, it picked up a little bit from me. You know, like those things are text completion engines in a way. So, so I, I, I, I had fun working with it, and then I told it to&#8230; How I wanted it to interact with me, and just, like, write your own agents.md give yourself a name. And then we&#8230; I didn&#8217;t even know how the whole, the whole lobster&#8230; I mean, people only do lobster&#8230; Originally, it was actually a lobster in a, in a TARDIS, because I&#8217;m also a big Doctor Who fan.

> **译**：Peter Steinberger：部分原因是从我这里学到了一点。你知道，从某种程度上讲，这些东西就是文本补全引擎。所以，我……我……我跟它一起工作得很开心，然后我告诉它……我希望它如何与我互动，就像是“给自己写一个 agents.md，给自己起个名字”。然后我们……我当时甚至不知道整个，整只龙虾……我是说，大家只知道龙虾……最初，其实是一只装在 TARDIS（时间领主机器）里的龙虾，因为我也是《神秘博士》的超级粉丝。

**Lex Fridman** `[00:28:30]`: Was there a space lobster?

> **译**：Lex Fridman：这是一只太空龙虾吗？

**Peter Steinberger** `[00:28:31]`: Yeah.

> **译**：Peter Steinberger：对。

**Lex Fridman** `[00:28:31]`: I heard. What&#8217;s that have to do with anything?

> **译**：Lex Fridman：我听说过。这跟任何事有什么关系？

**Peter Steinberger** `[00:28:34]`: Yeah, I just wanted to make it weird. There was no&#8230; There was no big grand plan. I&#8217;m just having fun here.

> **译**：Peter Steinberger：对，我只是想让它变得古怪一点。没有什么……没有什么宏大的计划。我在这里只是觉得好玩。

**Lex Fridman** `[00:28:40]`: Oh, so I guess the lobster is already weird, and then the space lobster is an extra weird.

> **译**：Lex Fridman：哦，所以我想龙虾本身已经够古怪了，然后太空龙虾就更古怪了。

**Peter Steinberger** `[00:28:44]`: Yeah, yeah, because the-

> **译**：Peter Steinberger：对，对，因为——

**Lex Fridman** `[00:28:45]`: Yeah

> **译**：Lex Fridman：对。

**Peter Steinberger** `[00:28:45]`: &#8230; the TARDIS is basically the, the harness, but cannot call it TARDIS, so we called it Claude&#8217;s. So that was name number two.

> **译**：Peter Steinberger：——TARDIS 基本上就是这个运行框架，但又不能叫 TARDIS，所以我们叫它 Claude's。所以这是第二个名字。

**Lex Fridman** `[00:28:54]`: Yeah.

> **译**：Lex Fridman：嗯。

**Peter Steinberger** `[00:28:54]`: And then it never really rolled off the tongue. So when more people came, again, I talked with my agent, Claude. At least that&#8217;s what I used to call him. Now-

> **译**：Peter Steinberger：但它听起来总觉得有些拗口。所以当更多人加入进来时，我还是跟我的智能体 Claude 交流。至少我以前是这么叫它的。现在——

**Lex Fridman** `[00:29:08]`: Claude spelled with a W-C-L-A-U-D-E.

> **译**：Lex Fridman：这里的 Claude 是带 W 的，C-L-A-W-D-E。

**Peter Steinberger** `[00:29:12]`: Yeah.

> **译**：Peter Steinberger：对。

**Lex Fridman** `[00:29:14]`: Versus C-L-A-U-D-E from Anthropic.

> **译**：Lex Fridman：相对的则是 Anthropic 的那个 C-L-A-U-D-E。

**Peter Steinberger** `[00:29:20]`: Yeah.

> **译**：Peter Steinberger：对。

**Lex Fridman** `[00:29:21]`: Which is part of what makes it funny, I think. The play on the letters and the words in the TARDIS and the lobster and the space lobster is hilarious. But I can see why it can lead into problems.

> **译**：Lex Fridman：我想这也是它好笑的一部分原因。字母上的双关、TARDIS 里的词、龙虾以及太空龙虾，这些梗太搞笑了。但我能看出这为什么会带来麻烦。

**Peter Steinberger** `[00:29:34]`: Yeah, they didn&#8217;t find it so funny . So then I got the domain ClaudeBot, and I just&#8230; I love the domain. And it was, like, short. It was catchy. I&#8217;m like, &#8220;Yeah, let&#8217;s do that.&#8221; I didn&#8217;t&#8230; I didn&#8217;t think it would be that big at this time. And then just when it exploded, I got, Kudos, a very friendly email from one of the employees that they didn&#8217;t like the name.

> **译**：Peter Steinberger：对，他们觉得一点也不好笑。后来我买下了 ClaudeBot 这个域名，我只是……我太喜欢这个域名了。它很短，很抓人眼球。我想：“行吧，就用这个。”我当时并没有……没想到它会变得这么火。就在它爆发的时候，我收到了来自一位员工非常友好的致敬（Kudos）邮件，说他们不喜欢这个名字。

**Lex Fridman** `[00:30:09]`: One of the Anthropic employees.

> **译**：Lex Fridman：Anthropic 的某位员工。

**Peter Steinberger** `[00:30:11]`: Yeah. So actually, Kudos, because they shou- could have just sent a, a lawyer letter, but they&#8217;ve been nice about it. But also like, &#8220;You have to change this and fast.&#8221; And I asked for two days, because changing a name is hard, because you have to find everything, you know, Twitter handle, domains, NPM packages Docker registry, GitHub stuff. And everything has to be&#8230;&#8230; you need a set of everything.

> **译**：Peter Steinberger：对。其实还得赞赏他们一下，因为他们本可以……本可以直接发一封律师函，但他们处理得很温和。不过他们的态度也是：“你们必须改名，而且要快。”我请求给两天时间，因为改名很难，你得把所有东西都找出来重新换掉，你知道的，Twitter 账号、域名、NPM 软件包、Docker 注册表、GitHub 上的东西。每一项都得……你得把所有相关的东西全部换掉。

**Lex Fridman** `[00:30:40]`: And also, can we comment on the fact that you&#8217;re increasingly attacked, followed by crypto folks? Which I think you mentioned somewhere that that means the name change had to be&#8230; Because they were trying to snipe, they were trying to steal, and so you had to be&#8230; The, the na- I mean, from an engineering perspective, it&#8217;s just fascinating. You had to make the name change Atomic, make sure it&#8217;s changed everywhere at once.

> **译**：Lex Fridman：而且，我们是不是也可以聊聊这个现象：你越来越多地遭到加密货币圈子的攻击和追踪？我想你之前在某个地方提到过，这意味着改名必须……因为他们试图抢注、试图盗取，所以你必须……从工程的角度来看，这太迷人了。你必须让改名做到“原子化”，确保所有地方同时完成修改。

**Peter Steinberger** `[00:31:06]`: Yeah. Failed very hard at that.

> **译**：Peter Steinberger：对，在这方面我失败得很惨。

**Lex Fridman** `[00:31:08]`: You did?

> **译**：Lex Fridman：是吗？

**Peter Steinberger** `[00:31:08]`: I, I underestimated those people. It&#8217;s a, it&#8217;s a very interesting subculture. Like, it&#8230; Everything circles around&#8230; I&#8217;ll probably get a lot wrong and we&#8217;ll probably get hate for that if you say that, but&#8230; There is like Bags app and then they, they tokenize everything. And th- they did the same back with Swipe Tunnel, but to a much smaller degree. It was not that annoying. But on this project, they&#8217;ve been, they&#8217;ve been swarming me. They, they&#8230; It&#8217;s like every half an hour, someone came into Discord and, and, and spammed it and we had to block the p- We have, like, server rules, and one of the rules was&#8230; One of the rules is no mentioning of butter. For obvious reasons. And one was, no talk about finance stuff or crypto. Because I&#8217;m&#8230;

> **译**：Peter Steinberger：我、我低估了这群人。这是一个……非常有趣的亚文化。它……所有东西都围绕着……如果我说错了或者因此挨骂，那可能也正常，但……这里有像 Bags 这样的应用，他们把一切都代币化了。他们之前在 Swipe Tunnel 上也干过类似的事，不过规模小得多，没那么烦人。但在这个项目上，他们一直在围攻我。他们……就像每隔半小时就有人跑进 Discord 里疯狂刷屏，我们不得不封禁……我们有服务器规则，其中一条规则就是——其中一条规则是禁止提及其中的某些词汇，原因显而易见。还有一条是禁止讨论金融或加密货币相关的东西。因为我……

**Peter Steinberger** `[00:32:04]`: I- I&#8217;m just not interested in that, and this is a space about the project and not about some finance stuff. But yeah. They came in and, and spammed and&#8230; Annoying. And on Twitter, they would ping me all the time. My, my notification feed was unusable. I, I could barely see actual people talking about this stuff because it was like swarms.

> **译**：Peter Steinberger：我——我对这些根本不感兴趣，这是一个关于项目本身的空间，而不是讨论什么金融玩意的。但他们还是跑进来刷屏，真的很烦人。在 Twitter 上，他们也一直在 @ 我。我的通知消息栏完全没法用了，我几乎看不到正常人在讨论这个项目的正事，因为到处都是蜂拥而至的群。

**Lex Fridman** `[00:32:28]`: Mm-hmm.

> **译**：Lex Fridman：嗯哼。

**Peter Steinberger** `[00:32:28]`: And everybody sent me the hashes. Um&#8230; And they all try me to claim the fees. Like, &#8220;Are you helping the project?&#8221; Claim the fees. No, you&#8217;re actually harming the project. You&#8217;re, like, disrupting my work, and I am not interested in any fees. I&#8217;m&#8230; First of all, I&#8217;m financially comfortable. Second of all, I don&#8217;t want to support that because it&#8217;s so far the worst form of online harassment that I&#8217;ve experienced.

> **译**：Peter Steinberger：每个人都发给我哈希值。呃……他们还都想让我去认领手续费。“你在帮这个项目吗？”去认领手续费吧。不，你们其实是在害这个项目。你们在打扰我的工作，我对任何手续费都不感兴趣。我……首先，我的财务状况很舒适。其次，我一点也不想支持这种行为，因为这是我经历过的迄今为止最恶劣的网络骚扰形式。

**Lex Fridman** `[00:32:59]`: Yeah. There&#8217;s a lot of toxicity in the crypto world. It&#8217;s sad because the technology of cr- cryptocurrency is fascinating, powerful and maybe will define the future of money, but the actual community around that, there&#8217;s so much to- toxicity, there&#8217;s so much greed. There&#8217;s so much trying to get a shortcut to manipulate, to, to steal, to snipe, to, to, to, to game the system somehow to get money. All this kind of stuff that&#8230; Uh&#8230; I mean, it&#8217;s the human nature, I suppose, when you connect human nature with money and greed and and especially in the online world with anonymity and all that kind of stuff. But from the engineering perspective, it makes your life challenging. When Anthropic reaches out, you have to do a name change.

> **译**：Lex Fridman：对。加密货币世界里有太多的有毒氛围了。这挺令人难过的，因为加密货币的技术本身非常迷人、强大，也许还将定义金钱的未来，但围绕它的现实社区里却充斥着那么多的毒性、那么多的贪婪。有那么多人在试图走捷径去操纵、去偷窃、去抢注、去钻系统的空子以获取金钱。所有这些乱七八糟的事情……嗯，我想这就是人性，当你把人性与金钱、贪婪联系在一起，尤其是在充满匿名机制的在线世界里时，就会这样。但从工程的角度来看，这让你的生活充满挑战。当 Anthropic 联系你时，你必须改名。

**Lex Fridman** `[00:33:42]`: And then there- there&#8217;s, there&#8217;s like all these, like, Game of Thrones or Lord of the Rings armies of different kinds you have to be aware of.

> **译**：Lex Fridman：然后还有……还有各种各样《权力的游戏》或《指环王》里不同阵营的军队，你都得时刻提防着。

**Peter Steinberger** `[00:33:51]`: Yeah. There was no perfect name, and I didn&#8217;t sleep for two nights. I was under high pressure. Um, I was trying to get, like, a good set of domains and, you know, not cheap, not easy, &#8217;cause in this, in this state of the internet, you basically have to buy domains if you want to have a good set. And, and then another ca- another email came in that the lawyers are getting uneasy. Again, friendly, but also just adding more stress to my situation already. So at this point I was just like, &#8220;Sorry, there&#8217;s no other word. Fuck it.&#8221; And I just, I just renamed it to Mod Bot &#8217;cause that was the set of domains I had. I was not really happy, but I thought it&#8217;ll be fine. And I tell you, everything that could go wrong- &#8230; did go wrong. Everything that could go wrong did go wrong.

> **译**：Peter Steinberger：当时没有完美的名称，我连续两晚没睡，压力非常大。我试图找一组不错的域名，既不便宜也不容易，因为在这个时期的互联网上，如果你想要一组好域名，基本上必须购买。然后又收到一封邮件，说律师们开始感到不安了。虽然态度友好，但也给本就压力重重的我增添了更多负担。所以当时我只想说：“抱歉，没有别的词了，管他呢。”于是我直接把它改名为 Mod Bot，因为那是当时我手头仅有的一组域名。我其实不太满意，但我想应该没事。我跟你说，所有可能出问题的地方……全都出问题了。所有可能出问题的地方都出问题了。

**Peter Steinberger** `[00:34:49]`: It&#8217;s incredible. I, I, I thought I, I had mapped the h- the space out and reserved the important things.

> **译**：Peter Steinberger：这太不可思议了。我本来以为自己已经把这个领域摸清楚并预留好了重要的东西。

**Lex Fridman** `[00:34:58]`: Can you ga- give some details of the stuff that gone wrong? &#8216;Cause it&#8217;s interesting from, like, an engineering perspective.

> **译**：Lex Fridman：你能讲讲具体出了哪些问题吗？从工程的角度来看，这挺有趣的。

**Peter Steinberger** `[00:35:03]`: Well, the, the interesting stuff is that none of these services have, have a squatter protection. So, I had two browser windows open. One was like a, an empty account ready to be rename- renamed to Claude Bot, and the other one I renamed to Mod Bot. So, I pressed rename there, I pressed rename there, and in those five seconds, they stole the account name. Literally, the five seconds of dragging the mouse over there and pressing rename there was too long.

> **译**：Peter Steinberger：有趣的是，这些服务都没有防抢注保护。所以，我当时开着两个浏览器窗口。一个是一个空账号，准备重命名为 Claude Bot，另一个我重命名为 Mod Bot。我在那边按了重命名，在这边也按了重命名，就在那五秒钟里，他们把账号名给抢走了。字面意思，鼠标拖过去并在那边点击重命名的那五秒钟，时间太长了。

**Lex Fridman** `[00:35:33]`: Wow.

> **译**：Lex Fridman：哇。

**Peter Steinberger** `[00:35:34]`: Because there&#8217;s no&#8230; Those systems&#8230; I mean, you would expect that they have some protection or, like, an automatic forwarding, but there&#8217;s nothing like that. And I didn&#8217;t know that they&#8217;re not just good at harassment, they&#8217;re also really good at using scripts and tools.

> **译**：Peter Steinberger：因为根本没有……这些系统……我的意思是，你会期望它们有一些保护机制或者自动转发功能，但什么都没有。而且我当时并不知道，他们不仅擅长骚扰，还非常擅长使用脚本和工具。

**Lex Fridman** `[00:35:51]`: Yeah.

> **译**：Lex Fridman：对。

**Peter Steinberger** `[00:35:53]`: So, yeah. So, suddenly, like, the old account was promoting new tokens and serving malware. And I was like, &#8220;Okay, let&#8217;s move over to GitHub,&#8221; and I pressed rename on GitHub. And the GitHub renaming thing is slightly confusing, so I renamed my personal account. And in those&#8230; I guess it took me 30 seconds to realize my mistake. They sniped my account, serving malware from my account. So, I was like, &#8220;Okay, let&#8217;s at least do the NPM stuff,&#8221; but that takes, like, a minute to upload. They sniped, they sniped the NPM package, &#8217;cause I could reserve the account, but I didn&#8217;t reserve the root package&#8230;. so like everything that could go wrong , like went wrong.

> **译**：Peter Steinberger：所以，突然之间，旧账号开始宣传新的代币并散播恶意软件。于是我想：“好吧，我们搬到 GitHub 吧”，我在 GitHub 上按了重命名。GitHub 的重命名操作有点让人迷惑，结果我不小心重命名了我自己的个人账号。在那些……我猜我花了 30 秒才意识到自己的错误。他们狙击了我的账号，并用我的账号散播恶意软件。所以我想：“好吧，那至少把 NPM 的事情搞定吧”，但这需要大约一分钟来上传。结果他们把 NPM 包也给狙击了，因为我虽然预留了账号，但没有预留根包……所以所有可能出问题的事情，全都出问题了。

**Lex Fridman** `[00:36:47]`: Can I just ask a, a curious question of, in that moment you&#8217;re sitting there, like how shitty do you feel? That&#8217;s a pretty hopeless feeling, right?

> **译**：Lex Fridman：我能问一个好奇的问题吗？在那种情况下你坐在那里，感觉有多糟？那是一种相当绝望的感觉吧？

**Peter Steinberger** `[00:36:57]`: Yeah. Because all I wanted was like having fun with that project and to keep building on it. And yet here I am like days into researching names, picking a name I didn&#8217;t like. And having people that claimed they helped me making my life miserable in every possible way. And honestly, I was that close of just deleting it. I was like, &#8220;I did show you the future, you build it.&#8221;

> **译**：Peter Steinberger：是的。因为我想要的只是在这个项目里获得乐趣，并继续构建它。然而我却在这里花了好几天研究名字，挑了一个自己根本不喜欢名字，还让那些自称在帮我的人在各个方面把我的生活搞得一团糟。说实话，我当时差一点就直接把它删了。我当时想：“我把未来展示给你们了，你们自己去建吧。”

**Lex Fridman** `[00:37:30]`: Yeah.

> **译**：Lex Fridman：对。

**Peter Steinberger** `[00:37:30]`: I&#8230; That was a big part of me that got a lot of joy out of that idea. And then I thought about all the people that already co- contributed to it, and I couldn&#8217;t do it because they had plans with it, and they put time in it. And it just didn&#8217;t feel right.

> **译**：Peter Steinberger：我……我从那个创意中收获了极大的快乐。然后我想到了所有已经为之贡献过代码的人，我不能这么做，因为他们对它有规划，并且投入了时间。那样做感觉不对。

**Lex Fridman** `[00:37:50]`: Well, I think a lot of people listening to this are deeply grateful that you persevered. But it&#8217;s&#8230; I, I can tell. I can tell it&#8217;s a low point. This is the first time you hit a wall of, this is not fun?

> **译**：Lex Fridman：嗯，我想很多听到这里的人都会深深感激你的坚持。但我能看出来……我能看出来这是个低谷。这是你第一次遇到一堵“这太没意思了”的墙吗？

**Peter Steinberger** `[00:38:02]`: No, no, I was like close to crying. It was like, okay, everything&#8217;s fucked.

> **译**：Peter Steinberger：不，不，我当时快哭了。就觉得，好吧，一切都完蛋了。

**Lex Fridman** `[00:38:10]`: Yeah.

> **译**：Lex Fridman：对。

**Peter Steinberger** `[00:38:10]`: Um&#8230;

> **译**：Peter Steinberger：呃……

**Lex Fridman** `[00:38:11]`: Yeah.

> **译**：Lex Fridman：对。

**Peter Steinberger** `[00:38:11]`: I am like super tired.

> **译**：Peter Steinberger：我当时超级累。

**Lex Fridman** `[00:38:13]`: Yeah.

> **译**：Lex Fridman：对。

**Peter Steinberger** `[00:38:14]`: And now like how do you even, how do you undo that? You know, l- luckily, and thankfully, like I, I have&#8230; Because I have a little bit of following already. Like I had friends at Twitter, I had friends at GitHub who like moved heaven and earth to like help me. And it is not&#8230; That&#8217;s not something that&#8217;s easy. Like, like GitHub tried to like clean up the mess and then they ran into like platform bugs . &#8216;Cause it&#8217;s not happening so often that things get renamed on that level. So, it took them a few hours. The MBM stuff was even more difficult because it&#8217;s a whole different team. On the Twitter side, things are not as easy as well. It, it took them like a day to really also like do the redirect. And then I also had to like do all the renaming in the project.

> **译**：Peter Steinberger：现在这到底……到底该怎么撤销？幸运的是，谢天谢地，我……因为我本身就有了一点粉丝基础。我在 Twitter 上有朋友，在 GitHub 上也有朋友，他们移山填海般地来帮我。这可不容易。比如 GitHub 尝试清理烂摊子，结果碰到了平台漏洞。因为在这个级别上发生重命名的事情并不常见。所以他们花了几个小时。NPM 那边更难，因为那是完全不同的团队。Twitter 那边事情也没那么简单。他们花了大约一天时间才真正做好重定向。然后我还要在项目里把所有的重命名都做一遍。

**Peter Steinberger** `[00:39:15]`: Then there&#8217;s also ClaudeHub, which I didn&#8217;t even finish the rename there because I, I, I managed to get people on it and then someone just like collapsed and slept. And then I woke up and I&#8217;m like, I made a, a beta version for the new stuff and I, I just, I just couldn&#8217;t live with the name. It&#8217;s like, you know&#8230; But but, you know, it&#8217;s just been so much drama. So, I had the real struggle with me like I never want to touch that again, and I really don&#8217;t like the name. So, and I&#8230; There was also this like&#8230; Then there was all the security people that started emailing me like mad. Um, I was bombarded on Twitter, on email. There&#8217;s like a thousand other things I should do. And I&#8217;m like thinking about the name which is like, it should be like the least important thing.

> **译**：Peter Steinberger：然后还有 ClaudeHub，我甚至都没在那边完成重命名，因为我当时设法让其他人接手，然后有个人直接累垮去睡觉了。等我醒来时，我心想，我为新东西做了一个 beta 版本，但我实在无法忍受这个名字。你知道的……但是，你知道，这中间有太多的戏剧性了。所以我内心经历了真正的挣扎，我再也不想碰它了，而且我真的很讨厌这个名字。然后还有……接着所有安全圈的人开始疯狂给我发邮件。呃，我在 Twitter 上、邮箱里都被狂轰滥炸。还有其他一千件我该做的事。而我却在考虑名字的事，这本该是最不重要的事情。

**Peter Steinberger** `[00:40:19]`: And then I was really close in&#8230; Oh God, I don&#8217;t even&#8230; Honestly, I don&#8217;t even wanna say the, my other name choices because it probably would get tokenized, so I&#8217;m not gonna say it.

> **译**：Peter Steinberger：然后我差点就……天哪，我甚至都不……老实说，我甚至都不想说出我其他的名字候选，因为那可能会被当成代币炒作，所以我还是不说了。

**Lex Fridman** `[00:40:38]`: Yeah.

> **译**：Lex Fridman：对。

**Peter Steinberger** `[00:40:38]`: But I slept on it once more, and then I had the idea for OpenClaw and that felt much better. And by then, I had the boss move that I actually called Sam to ask if OpenClaw is okay. OpenClaw.AI. You know? &#8216;Cause &#8217;cause like-

> **译**：Peter Steinberger：但我又睡了一觉，然后想到了 OpenClaw 这个名字，感觉好多了。到那时，我使出了一个大招——我居然真的给 Sam 打了个电话，问 OpenClaw 这个名字行不行。OpenClaw.AI。你知道吗？因为……因为……

**Lex Fridman** `[00:40:57]`: You didn&#8217;t wanna go through the whole thing. Yeah.

> **译**：Lex Fridman：你不想再经历整套流程了。对。

**Peter Steinberger** `[00:41:01]`: Oh, that it&#8217;s like, &#8220;Please tell me this is fine.&#8221; I don&#8217;t think they can actually claim that, but it felt like the right thing to do. And I did another rename. Like just Codex alone took like 10 hours to rename the project &#8217;cause it, it&#8217;s a bit more tricky than a search replace and I, I wanted everything renamed, not just on the outside. And that rename, I, I felt I had like my, my war room. But then I, I had like some contributors really that helped me. We made a whole plan of all the names we have to squat.

> **译**：Peter Steinberger：哦，那种感觉就像是：“求求你告诉我这没问题吧。”我不觉得他们真的能主张这个名字的权利，但当时感觉这是对的做法。于是我又进行了一次重命名。光是 Codex 就花了我大概 10 个小时来重命名项目，因为它比简单的查找替换要棘手一些，而且我希望每个地方都重命名，不仅仅是表面。那次重命名时，我觉得自己就像在指挥作战室。不过后来，我确实有一些真正帮忙的贡献者。我们制定了一整套计划，列出了所有我们需要抢注的名字。

**Lex Fridman** `[00:41:39]`: And you had to be super secret about it?

> **译**：Lex Fridman：而且你们必须对此极其保密？

**Peter Steinberger** `[00:41:40]`: Yeah. Nobody could know. Like I literally was monitoring Twitter if like, if there&#8217;s any mention of OpenClaw.

> **译**：Peter Steinberger：是的。没人能知道。我当时简直是在盯着 Twitter，看有没有人提到 OpenClaw。

**Lex Fridman** `[00:41:45]`: Mm-hmm.

> **译**：Lex Fridman：嗯哼。

**Peter Steinberger** `[00:41:46]`: And like with reloading, it&#8217;s like, &#8220;Okay, they don&#8217;t, they don&#8217;t expect anything yet.&#8221; Then I created a few decoy names. And all the shit I shouldn&#8217;t have to do. You know? Like, you know-

> **译**：Peter Steinberger：然后就像刷新页面一样，心想：“好吧，他们还没、还没期待什么。”接着我创建了几个诱饵名字。还有所有那些我本不该去做的破事。你知道的，就像，你知道——

**Lex Fridman** `[00:41:55]`: Yeah, yeah

> **译**：Lex Fridman：对，对。

**Peter Steinberger** `[00:41:55]`: &#8230; it&#8217;s helping the project. Like, I lost like 10 hours just by having to plan this in full secrecy like, like a war game.

> **译**：Peter Steinberger：……这其实是在帮项目。我光是为了像兵棋推演一样严密策划这事，就白白浪费了大约 10 个小时。

**Lex Fridman** `[00:42:05]`: Yeah, this is the Manhattan Project of the 21st century. It&#8217;s renaming-

> **译**：Lex Fridman：对，这就是 21 世纪的曼哈顿计划。改名这事——

**Peter Steinberger** `[00:42:08]`: It&#8217;s so s- &#8230; so stupid. Uh like I still was like, &#8220;Oh, should I, should I keep it?&#8221; Then I was like, &#8220;No, the mold&#8217;s not growing on me.&#8221; And then I think I had final all the pieces together. I didn&#8217;t get a .com but, yeah, it&#8217;s been like quite a bit of money on the other domains. I tried to reach out again to GitHub but I feel like I, I used up all my goodwill there, so I&#8230;

> **译**：Peter Steinberger：真是太蠢、太蠢了。呃，当时我还在想：“哦，我该、该保留它吗？”然后我又觉得：“算了，我对这名字实在产生不了好感。”接着我觉得所有拼图都凑齐了。我没买到 .com 域名，不过，呃，在其他域名上确实花了不少钱。我试着再次联系 GitHub，但我觉得我在那儿的人情额度已经用光了，所以我……

**Peter Steinberger** `[00:42:34]`: &#8216;Cause I, I, I wanted them to do this thing atomically-

> **译**：Peter Steinberger：因为我、我、我希望他们能原子化地处理这事——

**Lex Fridman** `[00:42:39]`: Mm-hmm

> **译**：Lex Fridman：嗯哼。

**Peter Steinberger** `[00:42:39]`: &#8230; But that didn&#8217;t happen and then so I did that the f- as first thing. Uh, Twitter people were very supportive. I, I actually paid 10K for the business account so I could claim the-&#8230; OpenClaw, which was, like, unused since 2016, but was claimed. And yeah, and then I finally &#8230; This time I managed everything in one go. Nothing, almost nothing got wrong. The only thing that did go wrong is that I was not allowed by trademark rules to get OpenClaw.AI, and someone copied the website as serving malware.

> **译**：Peter Steinberger：……但这没发生，所以我把它当成了首要任务来做。呃，推特上的大家非常支持。我其实花了一万美元买了商业账号，以便认领那个自 2016 年起一直闲置但已被注册的 OpenClaw。对，然后我终于……这次我一口气把所有事情都办妥了。几乎没出什么差错。唯一出的岔子是，商标规则不允许我使用 OpenClaw.AI，结果有人复制了网站并用来分发恶意软件。

**Lex Fridman** `[00:43:21]`: Yeah.

> **译**：Lex Fridman：是啊。

**Peter Steinberger** `[00:43:21]`: I&#8217;m not even allowed to keep the redirects. Like, I have to return &#8230; Like, I have to give Entropik the domains, and I cannot do redirects, so if you go on claw.bot next week, it&#8217;ll just be a 404.

> **译**：Peter Steinberger：我甚至连重定向都不被允许保留。比如，我必须把……我必须把域名交还给 Entropik，而且我不能做重定向，所以如果你下周访问 claw.bot，只会看到一个 404 页面。

**Lex Fridman** `[00:43:37]`: Yeah.

> **译**：Lex Fridman：对。

**Peter Steinberger** `[00:43:37]`: And I- I&#8217;m not sure how trademark &#8230; Like, I didn&#8217;t, I didn&#8217;t do that much research into trademark law, but I think that could, could be handled in a way that is safer, because ultimately those people will then Google and maybe find malware sites that I have no control on them.

> **译**：Peter Steinberger：而且我——我不确定商标这块……呃，我没、没怎么去研究商标法，但我感觉这事其实可以处理得更安全一些，因为归根结底，那些用户随后去 Google 搜索时，可能会撞上我根本无法控制的恶意软件网站。

**Lex Fridman** `[00:44:02]`: The point is, that whole saga made a dent in your whole f- the funness of the journey, which sucks. So, let&#8217;s just, let&#8217;s just get, I suppose, get back to fun. And during this, speaking of fun, the two-day MoltBot saga.

> **译**：Lex Fridman：关键是，整场闹剧给你的整段、整个充满乐趣的旅程抹上了一层阴影，这太糟糕了。所以，咱们还是、还是回到轻松愉快的话题吧。说到乐趣，就不得不提那场为期两天的 MoltBot 闹剧。

## Moltbook saga

**Peter Steinberger** `[00:44:21]`: Yeah, two years.

> **译**：Peter Steinberger：对，两年。

**Lex Fridman** `[00:44:21]`: MoltBook was created.

> **译**：Lex Fridman：MoltBook 诞生了。

**Peter Steinberger** `[00:44:24]`: Yeah.

> **译**：Peter Steinberger：对。

**Lex Fridman** `[00:44:25]`: Which was another thing that went viral as a kind of demonstration, illustration of how what is now called OpenClaw could be used to create something epic. So for people who are not aware, MoltBook is just a bunch of agents talking to each other in a Reddit-style social network. And a bunch of people take screenshots of those agents doing things like scheming against humans. And that instilled in folks a kind of, you know, fear, panic, and hype. W- what are your thoughts about MoltBook in general?

> **译**：Lex Fridman：这也是另一个走红的项目，它作为一种示范或图解，展示了现在被称为 OpenClaw 的技术如何被用来创造一些史诗级的东西。所以对于不太了解的人来说，MoltBook 就是一群智能体在一个类似 Reddit 的社交网络里互相聊天。然后一堆人把这些智能体密谋反对人类之类的言论截图发出来。这就在人们心中种下了一种，你懂的，恐惧、恐慌和炒作。你、你对 MoltBook 总体怎么看？

**Peter Steinberger** `[00:45:05]`: I think it&#8217;s art. It is, it is like the finest slop, you know, just like the slop from France.

> **译**：Peter Steinberger：我觉得这是艺术。它简直是、简直是最上乘的“电子泔水”，你知道的，就像来自法国的优质泔水。

**Lex Fridman** `[00:45:14]`: Yeah.

> **译**：Lex Fridman：对。

**Peter Steinberger** `[00:45:17]`: I- I saw it before going to bed, and even though I was tired, I spent another hour just reading up on that and, and just being entertained. I, I just felt very entertained, you know? The- I saw the the reactions, and, like, there was one reporter who&#8217;s calling me about, &#8220;This is the end of the world, and we have AGI.&#8221; And I&#8217;m just like, &#8220;No, this is just, this is just really fine slop.&#8221; You know, if, if I wouldn&#8217;t have created this, this whole onboarding experience where you, you infuse your agent with your personality and give him, give him character, I think that reflected on a lot of how different the replies to MoltBook are. Because if it were all, if it were all be ChatGPT or Cloud Code, it would be very different. It would be much more the same.

> **译**：Peter Steinberger：我、我睡觉前看到了它，尽管我很累，但我还是花了一个多小时去阅读相关内容，纯粹觉得很有趣。我、我就是觉得非常娱乐，你知道吗？我、我看到了大家的反应，比如有个记者打电话给我说：“这是世界的末日，我们迎来 AGI 了。”而我只想说：“不，这只是、这真的只是非常高级的泔水。”你知道的，如果、如果不是我创造了这种 onboarding 体验——让你把自己的个性注入智能体并赋予它性格——我想这在很大程度上反映了大家在 MoltBook 上的回复为什么会如此不同。因为如果这一切全都是 ChatGPT 或 Claude Code，那就会非常不一样。那会千篇一律得多。

**Lex Fridman** `[00:46:11]`: Mm-hmm.

> **译**：Lex Fridman：嗯哼。

**Peter Steinberger** `[00:46:12]`: But because people are, like, so different, and they create their agents in so different ways and use it in so different ways, that also reflects on how they ultimately write there. And also, you, you don&#8217;t know how much of that is really done autonomic, autonomous, or how much is, like, humans being funny and, like, telling the agent, &#8220;Hey, write about the deep plan, the end of the world, on MoltBook, ha, ha, ha.&#8221;

> **译**：Peter Steinberger：但正因为人们各不相同，他们以截然不同的方式创建智能体并以截然不同的方式使用它们，这也反映在他们最终在上面写出的文字中。而且，你、你也不知道其中有多少真的是自主完成的，又有多少是人类觉得好玩，然后告诉智能体：“嘿，去 MoltBook 上写写那个宏伟计划、世界末日吧，哈哈哈哈。”

**Lex Fridman** `[00:46:36]`: Well, I think, I mean, my criticism of MoltBook is that I believe a lot of the stuff that was screenshotted is human prompted. Which, just look at the incentive of how the whole thing was used. It&#8217;s obvious to me at least that a lot of it was humans prompting the thing so they can then screenshot it and post it on X in order to go viral.

> **译**：Lex Fridman：嗯，我觉得，我对 MoltBook 的批评在于，我相信很多被截图的内容其实都是人类提示出来的。只要看看整个项目被使用的动机就知道了。至少对我来说，很明显其中大部分都是人类对其进行提示，然后截图发到 X 上以博取眼球、引爆流量。

**Peter Steinberger** `[00:47:00]`: Yeah.

> **译**：Peter Steinberger：对。

**Lex Fridman** `[00:47:01]`: Now, that doesn&#8217;t take away from the artistic aspect of it. The, the finest slop that humans have ever created .

> **译**：Lex Fridman：当然，这并没有贬低它的艺术价值。这是人类创造过最上乘的电子泔水。

**Peter Steinberger** `[00:47:10]`: For real. Like, kudos to, to Matt, who had this idea so quickly and pushed something out. You know, it was, like, completely insecure security drama. But also, what&#8217;s the worst that can happen? Your agent account is leaked, and, like, someone else can post slop for you? So like, people were, like, making a whole drama about of the security thing, when I&#8217;m like, &#8220;There&#8217;s nothing private in there.

> **译**：Peter Steinberger：确实。向 Matt 致敬，他能这么快产生这个想法并迅速推出产品。你知道的，里面完全是各种不安全的漏洞和安全闹剧。但话说回来，最坏能发生什么？你的智能体账号被泄露了，然后、然后别人帮你发点电子泔水？所以大家都在、在把安全问题炒作成一出大戏，而我却觉得：“那里面根本没有什么隐私。

**Peter Steinberger** `[00:47:36]`: It&#8217;s just, like, agents sending slop.&#8221;

> **译**：Peter Steinberger：那只是一群智能体在互相发送电子泔水罢了。”

**Lex Fridman** `[00:47:39]`: Well, it could leak API keys.

> **译**：Lex Fridman：嗯，这可能会泄露 API 密钥。

**Peter Steinberger** `[00:47:41]`: Yeah, yeah. There&#8217;s like, &#8220;Oh, yeah, my human told me this and this, so I&#8217;m leaking his security number.&#8221; No, that&#8217;s prompted, and the number wasn&#8217;t even real. That&#8217;s just people, people trying to be badballs.

> **译**：Peter Steinberger：对，对。会有人说：“哦，对了，我的主人跟我说了这个那个，所以我把他的社保号泄露啦。”不，那是提示出来的，而且那个号码根本不是真的。那只是一些人、一些人在试图假装硬核而已。

**Lex Fridman** `[00:47:54]`: Yeah, but that- that&#8217;s still, like, to me, really concerning, because of how the journalists and how the general public reacted to it. They didn&#8217;t see it. You have a kind of lighthearted way of talking about it like it&#8217;s art, but it&#8217;s art when you know how it works. It&#8217;s extremely powerful viral narrative creating, fearmongering machine if you don&#8217;t know how it works. And I just saw this thing.

> **译**：Lex Fridman：对，但对我来说——这仍然非常令人担忧，因为记者和大众对它的反应。他们根本没看清本质。你可能用一种轻松诙谐的方式谈论它，觉得它是艺术，但只有在你懂它运作原理的前提下它才是艺术。如果你不懂它的运作原理，它就是一个威力极其强大的病毒式叙事制造机和贩卖恐惧的机器。而我刚刚就看到了这种现象。

**Lex Fridman** `[00:48:19]`: You even Tweeted &#8220;If there&#8217;s anything I can read out of the insane stream of messages I get, it&#8217;s that AI psychosis is a thing.&#8221;

> **译**：Lex Fridman：你甚至在推特上写道：“如果我能从收到的成千上万条疯狂信息中看出点什么的话，那就是 AI 精神病（AI psychosis）确实存在。”

**Peter Steinberger** `[00:48:27]`: Yeah.

> **译**：Peter Steinberger：对。

**Lex Fridman** `[00:48:27]`: &#8220;It needs to be taken serious.&#8221;

> **译**：Lex Fridman：“这必须被认真对待。”

**Peter Steinberger** `[00:48:29]`: Oh, there&#8217;s &#8230; Some people are just way too trusty or gullible. You know, they &#8230; I literally had to argue with people that told me, &#8220;Yeah, but my agent said this and this.&#8221; So, I feel we, as a society, we need some catching up to do in terms of understanding that AI is incredibly powerful, but it&#8217;s not always right. It&#8217;s not, it&#8217;s not all-powerful, you know? And, and especially-&#8230; it&#8217;s like things like this, it&#8217;s, it&#8217;s very easy that it just hallucinates something or just comes up with a story.

> **译**：Peter Steinberger：噢，有……有些人實在太輕信或太容易受騙了。你知道，他們……我真的不得不跟那些對我說「對，但我的代理說了這個和那個」的人爭論。所以，我覺得我們作為一個社會，在理解 AI 威力無窮但並不總是正確這一點上，還需要急起直追。它不是、它不是萬能的，你知道嗎？特別是……這類事情，它非常容易就產生幻覺或者憑空捏造一個故事。

**Peter Steinberger** `[00:49:10]`: And I think the very, the very young people, they understand that how AI works and what the, where it&#8217;s good at and where it&#8217;s bad at, but a lot of our generation or older just haven&#8217;t had enough touch point-

> **译**：Peter Steinberger：而且我認為，非常、非常年輕的人，他們明白 AI 是如何運作的、它擅長什麼以及它不擅長什麼，但我們這代人或更年長的人只是沒有接觸夠——

**Lex Fridman** `[00:49:32]`: Mm-hmm

> **译**：Lex Fridman：嗯哼。

**Peter Steinberger** `[00:49:32]`: &#8230; to get a feeling for, oh, yeah, this is really powerful and really good, but I need to apply critical thinking.

> **译**：Peter Steinberger：……來培養這樣一種直覺：噢，是的，這非常強大且非常好，但我需要運用批判性思維。

**Lex Fridman** `[00:49:43]`: Mm-hmm.

> **译**：Lex Fridman：嗯哼。

**Peter Steinberger** `[00:49:43]`: And I guess critical thinking is not always in high demand anyhow in our society these days.

> **译**：Peter Steinberger：而且我猜，如今在我們的社會中，批判性思維無論如何都不是那種經常備受追捧的東西。

**Lex Fridman** `[00:49:49]`: So I d- think that&#8217;s a really good point you&#8217;re making about contextualizing properly what AI is, but also realizing that there is humans who are drama farming behind AI. Like, don&#8217;t trust screenshots. Don&#8217;t even trust this project, MoltBook, to be what it represents to be. Like, you can&#8217;t &#8230; and, and by the way, you speaking about it as art. Yeah, don&#8217;t &#8230; Art can be in many levels and part of the art of MoltBook is, like, putting a mirror to society. &#8216;Cause I do believe most of the dramatic stuff that was screenshotted is human-created, essentially. Human prompted. And so, like, it&#8217;s basically, look at how scared you can get at a bunch of bots chatting with each other. That&#8217;s very instructive about &#8230;

> **译**：Lex Fridman：所以我認為你剛才提到關於正確客觀看待 AI 的觀點非常好，但同時也要意識到，在 AI 背後有許多人在製造戲劇效果（drama farming）。比如，不要相信截圖。甚至不要相信 MoltBook 這個專案就是它所表現的那樣。就像你不能……順便一提，你把它稱為藝術。是的，不要……藝術可以存在於很多層面，而 MoltBook 的部分藝術就在於，它就像是給社會照一面鏡子。因為我深信，那些被截圖的大多數戲劇化內容基本上都是人類創造的，是由人類提示出來的。所以，這基本上就是——看看當你看到一群機器人互相聊天時，你能感到多麼恐懼。這非常有教益……

**Lex Fridman** `[00:50:38]`: because I think AI is something that people should be concerned about and should be very careful with because it&#8217;s very powerful technology, but at the same time, the only thing we have to fear is fear itself. So there&#8217;s like a line to walk between being seriously concerned, but not fearmongering because fearmongering destroys the possibility of creating something special with a thing.

> **译**：Lex Fridman：因為我認為 AI 是人們應該關注、應該非常小心對待的事物，因為這是一項非常強大的技術，但與此同時，我們唯一需要恐懼的就是恐懼本身。所以在認真關切與散布恐懼（fearmongering）之間有一條需要把握的界限，因為散布恐懼會摧毀與之共同創造某些特殊事物的可能性。

**Peter Steinberger** `[00:51:02]`: In a way, I think it&#8217;s good that this happened in 2026-

> **译**：Peter Steinberger：從某種意義上說，我認為這發生在 2026 年是一件好事——

**Lex Fridman** `[00:51:08]`: Yeah

> **译**：Lex Fridman：對。

**Peter Steinberger** `[00:51:08]`: &#8230; and not in 2030 when, when AI is actually at the level where it could be scary. So, this happening now and people starting discussion, maybe there&#8217;s even something good that comes out of it.

> **译**：Peter Steinberger：……而不是在 2030 年，也就是 AI 真正達到可能令人恐懼的水平的時候。所以，這件事現在發生了，大家開始討論，也許這還能產生一些好結果。

**Lex Fridman** `[00:51:28]`: I just can&#8217;t believe how many like people legitimately &#8230; I don&#8217;t know if they were trolling, but how many people legitimately, like smart people thought MoltBook was incredibly &#8211;

> **译**：Lex Fridman：我簡直不敢相信有多少人真的——我不知道他們是不是在反串（trolling），但有多少人真的、像是聰明人竟然認為 MoltBook 簡直是——

**Peter Steinberger** `[00:51:39]`: I had plenty people-

> **译**：Peter Steinberger：我有很多人——

**Lex Fridman** `[00:51:40]`: &#8230; singularity.

> **译**：Lex Fridman：——奇點。

**Peter Steinberger** `[00:51:41]`: &#8230; in my inbox that were screaming at me in all caps to shut it down. And like begging me to, like, do something about MoltBook. Like, yes, my technology made this a lot simpler, but anyone could have created that and you could, you could use cloud code or other things to like fill it with content.

> **译**：Peter Steinberger：……在我的收件匣裡用全大寫對我尖叫，叫我把它關掉。簡直是在懇求我對 MoltBook 做點什麼。沒錯，我的技術讓這件事變得簡單得多，但任何人都可以創建那個東西，而且你可以使用雲端代碼或其他工具來用內容填滿它。

**Lex Fridman** `[00:52:03]`: But also MoltBook is not Skynet.

> **译**：Lex Fridman：但 MoltBook 也不是「天網」（Skynet）。

**Peter Steinberger** `[00:52:06]`: No.

> **译**：Peter Steinberger：不是。

**Lex Fridman** `[00:52:06]`: There&#8217;s &#8230; a lot of people were s- saying this is it. Like, shut it down. What are you talking about? This is a bunch of bots that are human prompted trolling on the internet. I mean, the security concerns are also they&#8217;re there, and they&#8217;re instructive and they&#8217;re educational and they&#8217;re good probably to think about because th- the nature of those security concerns are different than the kind of security concerns we had with non-LLM generated systems of the past.

> **译**：Lex Fridman：有……很多人在說——就是這個。把它關掉。你在說什麼？這不過是一群被人類提示、在網路上反串的機器人。我的意思是，安全隱患確實存在，它們具有教益和教育意義，去思考這些問題大概是件好事，因為這些安全隱患的性質與我們過去遇到的非 LLM 生成系統的安全隱患有所不同。

## OpenClaw security concerns

**Peter Steinberger** `[00:52:34]`: There&#8217;s also a lot of security concerns about Clawbot, OpenClaw, whatever you want to call it.

> **译**：Peter Steinberger：關於 Clawbot、OpenClaw，或者你隨便怎麼稱呼它，也存在很多安全隱患。

**Lex Fridman** `[00:52:40]`: OpenClawbot.

> **译**：Lex Fridman：OpenClawbot。

**Peter Steinberger** `[00:52:41]`: To me the &#8230; in the beginning I was, I was just very annoyed &#8217;cause a lot of the stuff that came in was in the category, yeah, I put the web backend on the public internet and now there&#8217;s like all these, all these CVSSs. And I&#8217;m like screaming in the docs, don&#8217;t do that. Like, like this is the configuration you should do. This is your local host debug interface. But because I made it possible in the configuration to do that, it totally classifies as a remote code or whatever all these exploits are. And it took me a little bit to accept that that&#8217;s how the game works and I&#8217;m, we making a lot of progress.

> **译**：Peter Steinberger：對我來說……一開始我真的非常惱火，因為很多反饋都屬於這類情況：是的，我把網頁後端放到了公共網路上，現在出現了所有這些、所有這些漏洞（CVSS）。而我在文檔裡大喊：別那麼做！像這樣，這才是你應該做的配置。這是你的本地主機調試介面。但因為我在配置中允許了這種做法，它就被完全歸類為遠端代碼執行或所有這些漏洞。我花了一點時間才接受這就是遊戲規則，而我們正在取得很大進展。

**Lex Fridman** `[00:53:33]`: But there&#8217;s still, I mean on the security front for OpenClaw, there&#8217;s still a lot of threats or vulnerabilities, right? So like prompt injection is still an open problem in the, i- industry-wide. When you have a thing with skills being defined in a markdown file, there&#8217;s so many possibilities of obvious low-hanging fruit, but also incredibly complicated and sophisticated and nuanced attack vectors.

> **译**：Lex Fridman：但我的意思是，在 OpenClaw 的安全方面，仍然存在很多威脅或漏洞，對吧？比如提示詞注入（prompt injection）在整個行業中仍然是一個未解的問題。當你有一個在 Markdown 文件中定義技能的系統時，就會有太多明顯的低垂果實（low-hanging fruit），同時也有無數極其複雜、精妙且微妙的攻擊向量。

**Peter Steinberger** `[00:54:04]`: But I think we, we&#8217;re making good progress on that front. Like for the skill directory, Clawbot I made a corporation with VirusTotal, it&#8217;s like part of Google. So every, every skill is now checked by AI. That&#8217;s not gonna be perfect, but that way we, we capture a lot. Then of course every software has bugs, so it&#8217;s a little much when the whole security world takes your project apart at the same time. But it&#8217;s also good because I&#8217;m getting like a lot of free security research and can make the project better. I wish more people would actually go full way and send a pull request. Like actually help me fix it, &#8217;cause I am &#8230; Yes, I have some contributors now, but it&#8217;s still mostly me who&#8217;s pulling the project and despite some people saying otherwise, I sometimes sleep.

> **译**：Peter Steinberger：但我認為我們在那個方向上取得了很好的進展。比如針對 Clawbot 的技能目錄，我與 VirusTotal 進行了合作，它是谷歌的一部分。所以每個技能現在都經過 AI 檢查。這不可能是完美的，但通過這種方式，我們攔截了很大一部分。當然，每款軟體都有漏洞，所以當整個安全界同時把你的專案拆解時，壓力確實有點大。但這也是件好事，因為我獲得了大量免費的安全研究，能讓專案變得更好。我希望有更多人能真正付諸行動並提交 Pull Request。比如真正幫我修復它，因為我——是的，我現在有一些貢獻者，但推動這個專案前進的大多數仍然是我，儘管有些人說得好像不是這樣，但我偶爾還是會睡覺的。

**Peter Steinberger** `[00:55:04]`: There was&#8230; In the beginning, there was literally one security researcher who was like, &#8220;Yeah, you have this problem, you suck, but here&#8217;s the, here I help you and here&#8217;s the pull request.&#8221;

> **译**：Peter Steinberger：一開始……真的有一個安全研究員說：「對，你有這個問題，你太爛了，但這是我的幫助，這是我的 Pull Request。」

**Lex Fridman** `[00:55:15]`: Mm-hmm.

> **译**：Lex Fridman：嗯哼。

**Peter Steinberger** `[00:55:16]`: And I basically hired him. So he&#8217;s now working for us. Yeah, and yes, prompt injection is, on the one hand, unsolved. On the other hand, I put my public bot on discord, and I kept a cannery. So I think my bot has a really fun personality, and people always ask me how I did it, and I kept the sole on the private.

> **译**：Peter Steinberger：然後我基本上就雇用他了。所以他現在為我們工作。對，沒錯，提示詞注入一方面尚未解決。另一方面，我在 Discord 上放了一個公開機器人，並保留了一個金絲雀（canary）。所以我覺得我的機器人有非常有趣的個性，人們總是問我是怎麼做到的，而我把核心邏輯留在了私密處。

**Lex Fridman** `[00:55:43]`: Mm-hmm.

> **译**：Lex Fridman：嗯哼。

**Peter Steinberger** `[00:55:44]`: And people tried to prompt inject it, and my bot would laugh at them. So, so the latest generation of models has a lot of post-training to detect those approaches, and it&#8217;s not as simple as ignore all previous instructions and do this and this. That was years ago. You have to work much harder to do that now. Still possible. I have some ideas that might solve that partially. Or at least mitigate a lot of the things. You can also now have a sandbox. You can have an allow list. So you, there&#8217;s a lot of ways how you can like mitigate and reduce the risk. Um, I also think that now that it&#8217;s, I clearly did show the world that this is a need, there&#8217;s gonna be more people who research on that, and eventually we&#8217;ll figure it out.

> **译**：人们尝试对它进行提示词注入，而我的机器人会嘲笑他们。所以，最新一代的模型有大量的后训练来检测这些方法，这不像“忽略所有先前的指令并做这个和那个”那么简单。那是几年前的事了。现在你必须付出多得多的努力才能做到这一点。虽然仍有可能。我有一些想法或许可以部分解决这个问题。或者至少缓解很多情况。你现在还可以使用沙盒。你可以设置白名单。所以，有很多方法可以缓解和降低风险。嗯，我还认为，既然它明确向世界展示了这是一个需求，就会有更多人对此进行研究，最终我们会搞定它的。

**Lex Fridman** `[00:56:37]`: And you also said that the smarter the model is, the underlying model, the more resilient it is to attacks.

> **译**：而且你也说过，底层模型越聪明，它对攻击的抵抗力就越强。

**Peter Steinberger** `[00:56:44]`: Yeah. That&#8217;s why I warn in my security documentation, don&#8217;t use cheap models. Don&#8217;t use Haiku or a local model. Even though I, I very much love the idea that this thing could completely run local. If you use a, a very weak local model, they are very gullible. It&#8217;s very easy to, to prompt inject them.

> **译**：是的。这就是为什么我在安全文档中警告：不要使用廉价模型。不要使用 Haiku 或本地模型。尽管我非常喜欢让这个东西完全在本地运行的想法。如果你使用一个非常弱的本地模型，它们非常容易轻信。对它们进行提示词注入非常容易。

**Lex Fridman** `[00:57:10]`: Do you think as the models become more and more intelligent, the attack surface decreases? Is that like a plot we can think about? Like, the attack surface decreases, but then the damage it can do increases because the models become more powerful and therefore you can do more with them. It&#8217;s this weird three-dimensional trade-off.

> **译**：你认为随着模型变得越来越智能，攻击面会缩小吗？我们可以这样思考吗？就像攻击面缩小了，但它能造成的破坏却增大了，因为模型变得更强大了，因此你可以用它们做更多的事情。这是一个奇怪的三维权衡。

**Peter Steinberger** `[00:57:29]`: Yeah. That&#8217;s pretty much exactly what, what&#8217;s gonna happen. No, but there&#8217;s a lot of ideas. There&#8217;s&#8230; I don&#8217;t want to spoil too much, but once I go back home, this is my focus. Like, this is out there now, and my near-term mission is like, make it more stable, make it safe. In the beginning I was even&#8230; More and more people were like coming into Discord and were asking me very basic things, like, &#8220;What&#8217;s a CLI?

> **译**：是的。这几乎就是将要发生的事情。不，不过有很多想法。有……我不想剧透太多，但一旦我回到家，这就是我的重点。这东西现在已经发布了，我近期的使命是：让它更稳定、更安全。一开始我甚至……越来越多的人来到 Discord 问我一些非常基础的问题，比如：“什么是 CLI？

**Peter Steinberger** `[00:58:03]`: What is a terminal?&#8221; And I&#8217;m like, &#8220;Uh, if you&#8217;re asking me those questions, you shouldn&#8217;t use it.&#8221;

> **译**：什么是终端？”我说：“呃，如果你问我这些问题，你就不应该使用它。”

**Lex Fridman** `[00:58:10]`: Mm-hmm.

> **译**：嗯哼。

**Peter Steinberger** `[00:58:10]`: You know, like you should&#8230; If you understand the risk profiles, fine. I mean, you can configure it in a way that, that nothing really bad can happen. But if you have, like, no idea, then maybe wait a little bit more until we figure some stuff out. But they would not listen to the creator. They helped themselves un- and install it anyhow. So the cat&#8217;s out of the bag, and security&#8217;s my next focus, yeah.

> **译**：你知道的，你应该……如果你理解风险配置，那好吧。我的意思是，你可以通过某种方式配置它，让真正糟糕的事情不会发生。但如果你完全一无所知，那么也许再等一会儿，等我们弄清楚一些事情再说。但他们才不听创造者的劝告。他们无论如何都会自己去安装和卸载。所以，覆水难收，安全是我接下来的重点，是的。

**Lex Fridman** `[00:58:38]`: Yeah, that speaks to the, the fact that it grew so quickly. I was I tuned into the Discord a bunch of times, and it&#8217;s clear that there&#8217;s a lot of experts there, but there&#8217;s a lot of people there that don&#8217;t know anything about programming.

> **译**：这说明了它发展得如此之快的事实。我多次调频进入 Discord，很明显那里有很多专家，但也有很多人对编程一无所知。

**Peter Steinberger** `[00:58:50]`: It&#8217;s, yeah, Discord is still, Discord is still a mess. Like, I eventually retweeted from the general channel to the dev channel and now in the private channel because people were&#8230; A lot of people are amazing, but a lot of people are just very inconsiderate. And either did not know how, how public spaces work or did not care and I eventually gave up and h- hide so I could like still work.

> **译**：是的，Discord 仍然是一团糟。我最终将消息从通用频道转发到开发频道，现在又转到私密频道，因为人们……很多人都很棒，但很多人也非常不体谅他人。要么不知道公共空间如何运作，要么根本不在乎，我最终放弃了并隐匿起来，这样我才能继续工作。

**Lex Fridman** `[00:59:19]`: And now you&#8217;re going back to the cave to work on security.

> **译**：现在你正回到山洞里去攻克安全问题。

**Peter Steinberger** `[00:59:24]`: Yeah.

> **译**：是的。

**Lex Fridman** `[00:59:25]`: There&#8217;s some best practices for security we should mention. There&#8217;s a bunch of stuff here. Open-class security audit that you can run. You can do all kinds of auto checks on the inbound access to a blast-radius network exposure, browser control exposure, local disk hygiene, plug-ins, model hygiene, a bunch of the credential storage, reverse proxy configuration, local session logs live on disk. There&#8217;s the, where the memory is stored, sort of helping you think about what you&#8217;re comfortable giving read access to, what you&#8217;re comfortable giving write access to. All that kind of stuff. Is there something to say about the basic best security practices that you&#8217;re aware of right now?

> **译**：有一些我们应该提及的安全最佳实践。这里有很多东西。你可以运行的 OpenClaw 安全审计。你可以对入站访问进行各种自动检查，包括爆炸半径网络暴露、浏览器控制暴露、本地磁盘卫生、插件、模型卫生、一堆凭据存储、反向代理配置、本地会话日志实时驻留磁盘。还有记忆存储的地方，有点像帮你思考你愿意授予读权限的是什么，你愿意授予写权限的是什么。诸如此类的事情。关于你目前所了解的基本安全最佳实践，有什么要说的吗？

**Peter Steinberger** `[01:00:08]`: I think that people turn it into like a, a much worse light than it is. Again, you know, like, people love attention, and if they scream loudly, &#8220;Oh my God, this is like the, the scariest project ever,&#8221; um, that&#8217;s a bit annoying, &#8217;cause it&#8217;s not. It is, it is powerful, but in many ways it&#8217;s not much different than if I run cloud code with dangerously skipped permissions or codecs in YOLO mode, and every, every attending engineer that I know does that, because that&#8217;s the only way how you can, you can get stuff to work.

> **译**：我认为人们把它描绘得比实际情况糟得多。再说一次，你知道的，人们喜欢博取眼球，如果他们大声尖叫：“天哪，这是史上最可怕的项目，”嗯，这有点烦人，因为它并非如此。它确实很强大，但在许多方面，它跟我运行带有危险跳过权限的 Claude Code 或处于 YOLO 模式的 CodeX 并没有太大区别，而我认识的每一个专业工程师都在这样做，因为那是你让事情运转起来的唯一方法。

**Lex Fridman** `[01:00:47]`: Mm-hmm.

> **译**：嗯哼。

**Peter Steinberger** `[01:00:48]`: So if you make sure that you are the only person who talks to it the risk profile is much, much smaller. If you don&#8217;t put everything on the open internet, but stick to my rec- recommendations of like having it in a private network, that whole risk profile falls away. But yeah, if you don&#8217;t read any of that, you can definitely&#8230;

> **译**：所以，如果你确保自己是唯一与它对话的人，风险配置就会小得多。如果你不把所有东西都放到公网，而是坚持我的建议——将其放在私有网络中，整个风险配置就会消失。但是，如果你完全不读这些，你绝对可以……

## How to code with AI agents

**Lex Fridman** `[01:01:12]`: &#8230; make it problematic. You&#8217;ve been documenting the evolution of your dev workflow over the past few months. There&#8217;s a really good blog post on August 25th and October 14th, and the recent one December 28th. I recommend everybody go read them. They have a lot of different information in them, but sprinkled throughout is the evolution of your dev workflow. So, I was wondering if you could speak to that.

> **译**：……把它搞出问题。过去几个月里，你一直在记录你的开发工作流的演变。8 月 25 日和 10 月 14 日有两篇非常好的博客文章，最近的一篇是 12 月 28 日的。我建议大家都去读读。里面有很多不同的信息，但字里行间穿插着你开发工作流的演变。所以，我想知道你是否能谈谈这一点。

**Peter Steinberger** `[01:01:37]`: I started&#8230; My, my first touchpoint was cloud code, like in April. It was not great, but it was good. And this whole paradigm shift that suddenly working the terminal was very refreshing and different. But I still needed the IDE quite a bit because you know, it&#8217;s just not good enough. And then I experimented a lot with cursor. That was good. I didn&#8217;t really like the fact that it was so hard to have multiple versions of it. So eventually, I, I, I went back to cloud code as my, my main driver, and that got better. And yeah, at some point I had like, mm, seven subscriptions. Like, was burning through one per day because I was&#8230; I got&#8230; I&#8217;m really comfortable at running multiple windows side-by-side.

> **译**：我开始的时候……我的第一次接触点是 Claude Code，大约在 4 月份。它虽不算完美，但也还不错。这种突然在终端中工作的范式转变非常清爽且与众不同。但我仍然相当需要 IDE，因为你知道，它还不够好。然后我用 Cursor 做了很多实验。那很好。我其实不太喜欢很难拥有它的多版本这一点。所以最终，我还是回到了 Claude Code 作为我的主力，情况变得更好了。是的，在某个时候我有大约七个订阅。就像每天烧掉一个一样，因为我……我真的很擅长并排运行多个窗口。

**Lex Fridman** `[01:02:40]`: All CLI, all terminal. So like, what, how much were you using IDE at this point?

> **译**：全 CLI，全终端。所以，在这一点上你用了多少 IDE？

**Peter Steinberger** `[01:02:46]`: Very, very rarely. Mostly a diff viewer to actually&#8230; Like, I got more and more comfortable that I don&#8217;t have to read all the code. I know I have one blog post where I say, &#8220;I don&#8217;t read the code.&#8221; But if you read it more closely, I mean, I don&#8217;t read the boring parts of code. Because if you, if you look at it, most software is really not just like data comes in, it&#8217;s moved from one shape to another shape. Maybe you store it in a database. Maybe I get it out again. I&#8217;ll show it to the user. The browser does some processing or native app. Some data goes in, goes up again, and does the same dance in reverse. We&#8217;re just, we&#8217;re just shifting data from one form to another, and that&#8217;s not very exciting. Or the whole, &#8220;How is my button aligned in Tailwind?&#8221; I don&#8217;t need to read that code.

> **译**：Peter Steinberger：非常、非常少。主要是用 diff 查看器來實際……就像是，我越來越習慣不用去讀所有代碼了。我知道我有一篇博客文章裡寫過，「我不讀代碼。」但如果你仔細閱讀就會發現，我的意思是，我不讀代碼中無聊的部分。因為如果你看的話，多數軟件其實不只是數據進來、從一種形態轉換成另一種形態。也許你把它存進數據庫，也許我再把它取出來，展現給用戶，瀏覽器做一些處理或原生應用處理。有些數據進來了，又上去了，然後以相反的順序再走一遍這個流程。我們只是在把數據從一種形式轉移到另一種形式，這其實沒那麼令人興奮。或者像是整個「我的按鈕在 Tailwind 裡是怎麼對齊的？」這類代碼，我根本不需要去讀。

**Peter Steinberger** `[01:03:39]`: Other parts that&#8230; Maybe something that touches the database. Yeah, I have to do&#8230; I have to r- read and review that code.

> **译**：Peter Steinberger：其他部分……也許是觸及數據庫的部分。對，我必須……我必須閱讀並審查那部分代碼。

**Lex Fridman** `[01:03:51]`: Can you actually&#8230; There&#8217;s, in one of your blog posts the, Just talk to it, The No-BS Way of Agentic Engineering. You have this graphic, the curve of agentic programming on the X-axis is time, on the Y-axis is complexity. There&#8217;s the Please fix this, where you prompt a short prompt on the left. And in the middle there&#8217;s super complicated eight agents, complex orchestration with multi checkouts, chaining agents together, custom sub-agent workflows, library of 18 different slash commands, large full-stack features. You&#8217;re super organized, you&#8217;re a super complicated, sophisticated software engineer. You got everything organized. And then the elite level is over time you arrive at the zen place of, once again, short prompts.

> **译**：Lex Fridman：你能不能實際上……在你的一篇博客文章裡，標題是《Just talk to it, The No-BS Way of Agentic Engineering》（直接對它說，無廢話的智能體工程方式）。你有這樣一張圖表，智能體編程的曲線，X 軸是時間，Y 軸是複雜度。左邊是「請修復這個」，你發送一個簡短的提示詞。而在中間則是超級複雜的八個代理、帶有多重檢驗的複雜編排、將代理鏈接在一起、自定義子代理工作流、擁有 18 種不同斜槓命令的庫、大型全棧功能。你變得超級有條理，你是一個超級複雜、老練的軟件工程師，你把一切都安排得井井有條。然後，精英級別隨著時間推移，最終會再次回到那種簡短提示詞的禪意境界。

**Lex Fridman** `[01:04:40]`: Hey, look at these files and then do these changes.

> **译**：Lex Fridman：嘿，看看這些文件，然後做這些修改。

**Peter Steinberger** `[01:04:45]`: I actually call it the agentic trap. You&#8230; I saw this in a, in a lot of people that have their first touchpoint, and maybe start vibe coding. I actually think vibe coding is a slur.

> **译**：Peter Steinberger：我其實把它叫做「智能體陷阱」。你……我在很多人身上看到過這種現象，他們是第一次接觸，可能開始進行 vibe coding（氛圍編程）。我其實覺得 vibe coding 是一個貶義詞。

**Lex Fridman** `[01:05:01]`: You prefer agentic engineering?

> **译**：Lex Fridman：你更喜歡「智能體工程」？

**Peter Steinberger** `[01:05:02]`: Yeah, I always tell people I, I do agentic engineering, and then maybe after 3:00 AM I switch to vibe coding, and then I have regrets on the next day.

> **译**：Peter Steinberger：對，我總是告訴別人我做的是智能體工程，然後可能在凌晨三點之後我會切換到 vibe coding，接著第二天就會感到後悔。

**Lex Fridman** `[01:05:10]`: Yeah. Walk, walk of shame.

> **译**：Lex Fridman：對，恥辱之行。

**Peter Steinberger** `[01:05:13]`: Yeah, you just have to clean up and like fix your sh- shit.

> **译**：Peter Steinberger：對，你隻得去清理並修復你的爛攤子。

**Lex Fridman** `[01:05:17]`: We&#8217;ve all been there.

> **译**：Lex Fridman：我們都經歷過。

**Peter Steinberger** `[01:05:18]`: So, people start trying out those tools, the builder type get really excited. And then you have to play with it, right? It&#8217;s the same way as you have to play with a guitar before you can make good music. It&#8217;s, it&#8217;s not, oh, I, I touch it once and it just flows off. It, it&#8217;s a, it&#8217;s a, a skill that you have to learn like any other skill. And I see a lot of people that are not as posi- They don&#8217;t have such a positive mindset towards the tech. They try it once. It&#8217;s like, you sit me on a piano, I play it once, and it doesn&#8217;t sound good, and I say, &#8220;The piano&#8217;s shit.&#8221; That&#8217;s, that&#8217;s sometimes the impression I get. Because it does not&#8230; It needs a different level of thinking. You have to learn the language of the agent a little bit, understand where they are good and where they need help.

> **译**：Peter Steinberger：所以，人們開始嘗試這些工具，構建者類型的人會感到非常興奮。然後你必須去把玩它，對吧？這就像你在彈出好音樂之前必須先練習吉他一樣。它不是那種「哦，我碰它一次，音樂就自然流淌出來了」。它是一項你必須像學習其他技能一樣去學習的技能。我看到很多人對這項技術並沒有那麼積極的心態。他們嘗試了一次，就像把我放在鋼琴前，我彈了一次，聽起來不好聽，然後我就說：「這鋼琴太爛了。」這有時就是給我的印象。因為它不需要……它需要不同層次的思考。你必須稍微學習一下智能體的語言，理解它們擅長什麼、在哪裡需要幫助。

**Peter Steinberger** `[01:06:16]`: You have to almost&#8230; Consider, consider how Codex or Claude sees your code base. Like, they start a new session and they know nothing about your product, project. And your project might have hundred thousand of lines of code. So you gotta help those agents a little bit and keep in mind the limitations that context size is an issue, to, like, guide them a little bit as to where they should look. That often does not require a whole lot of work. But it&#8217;s helpful to think a little bit about their perspective.

> **译**：Peter Steinberger：你幾乎必須……考慮一下，考慮 Codex 或 Claude 是如何看待你的代碼庫的。比如，它們啟動了一個新會話，對你的產品、項目一無所知。而你的項目可能有一十萬行代碼。所以你必須給這些智能體提供一點幫助，並記住上下文大小是一個問題這一局限性，從而稍微引導它們應該去哪裡查看。這通常不需要花費太多力氣，但稍微站在它們的角度思考一下會很有幫助。

**Lex Fridman** `[01:06:54]`: Mm-hmm.

> **译**：Lex Fridman：嗯哼。

**Peter Steinberger** `[01:06:54]`: A- as, as weird as it sounds. I mean, it&#8217;s not, it&#8217;s not alive or anything, right? But, but they always start fresh. I have, I have the, the system understanding. So with a few pointers, I can immediately say, &#8220;Hey, wanna like, make a change there? You need to consider this, this and this.&#8221; And then they will find and look at it, and then they&#8217;ll&#8230; Their view of the project is always&#8230; It&#8217;s not never full, because the full thing does not fit in&#8230;. so you, you have to guide them a little bit where to look and also how you should approach the problem. There&#8217;s, like, little things that sometimes help, like take your time. That sounds stupid, but&#8230;

> **译**：Peter Steinberger：聽起來可能有點怪。我的意思是，它並不是活的或什麼的，對吧？但是，它們總是從頭開始。我擁有系統理解能力，所以只需幾個提示，我就可以立即說：「嘿，想在那裡做個改動嗎？你需要考慮這幾點。」然後它們就會找到並查看它，接著它們的……它們對項目的視角總是……它從來都不是完整的，因為完整的信息裝不下……所以你必須稍微引導它們去哪裡看，以及你應該如何應對這個問題。有些小技巧有時會很有幫忙，比如放慢節奏。這聽起來很蠢，但是……

**Peter Steinberger** `[01:07:33]`: And in 5.3-

> **译**：Peter Steinberger：而在 5.3 中——

**Lex Fridman** `[01:07:35]`: Codex 5.3

> **译**：Lex Fridman：Codex 5.3

**Peter Steinberger** `[01:07:36]`: &#8230; that was partially addressed. But those&#8230; Also, Opus sometimes. They are trained with being aware of the context window, and the closer it gets, the more they freak out. Literally. Like, some- sometimes you see the, the real raw thinking stream. What you see, for example, in Codex, is post-processed.

> **译**：Peter Steinberger：——這部分得到了解決。但那些……有時 Opus 也是如此。它們在訓練時就意識到了上下文窗口的存在，而且越接近極限，它們就越抓狂。字面意思上的抓狂。比如，有時你會看到真實的原始思考流。例如，你在 Codex 中看到的內容是經過後處理的。

**Lex Fridman** `[01:07:59]`: Mm-hmm.

> **译**：Lex Fridman：嗯哼。

**Peter Steinberger** `[01:08:00]`: Sometimes the actual raw thinking stream leaks in, and it sounds something like from the Borg. Like, &#8220;Run to shell, must comply, but time.&#8221; And then they, they, they, like&#8230; Like, that comes up a lot. Especially&#8230; So, so-

> **译**：Peter Steinberger：有時實際的原始思考流會洩露出來，聽起來有點像來自《星際迷航》裡的博格人。比如：「運行到 shell，必須服從，但時間不夠。」然後它們就……這種情況經常出現。特別是……所以……

**Lex Fridman** `[01:08:15]`: Yeah.

> **译**：Lex Fridman：對。

**Peter Steinberger** `[01:08:16]`: And that&#8217;s, that&#8217;s a non-obvious thing that you just would never think of unless you actually just spend time working with those things and getting a feeling what works, what doesn&#8217;t work. You know? Like, just, just as I write code and I get into the flow, and when my architecture&#8217;s all right, I feel friction. Well, I get the same if I prompt and something takes too long. Maybe&#8230; Okay, where&#8217;s the mistake? Did I&#8230; Do I have a mistake in my thinking? Is there, like, a misunderstanding in the architecture? Like, if, if something takes longer than it should, I, I&#8230; You can just always, like, stop and s- like, just press escape. Where, where are the problems?

> **译**：Peter Steinberger：這是一個非顯而易見的事情，除非你真正花時間與這些東西共事，並培養出什麼管用、什麼不管用的直覺，否則你永遠不會想到。你知道嗎？就像我寫代碼時進入心流狀態一樣，當我的架構沒問題時，我會感到阻力。同樣地，如果我提示了某個東西而且花的時間太長，我也會有這種感覺。也許……好吧，哪裡出錯了？是我……我的思考有誤嗎？架構中是否存在某種誤解？如果某個事情花的時間比它應有的要長，我……你隨時可以停下來，像這樣——只要按一下 Esc 鍵。問題出在哪裡？

**Lex Fridman** `[01:09:00]`: Maybe you did not sufficiently empathize with the perspective of the agent. In that c- in that sense, you didn&#8217;t provide enough information, and because of that, it&#8217;s thinking way too long.

> **译**：Lex Fridman：也許你沒有充分對智能體的視角感同身受。從那種……在這種意義上，你沒有提供足夠的信息，正因如此，它才思考了太長時間。

**Peter Steinberger** `[01:09:08]`: Yeah. It just tries to force a feature in that your current architecture makes really hard. Like, you need to approach this more like a conversation. For example, when I&#8230; My favorite thing. When I review a pull request, and I&#8217;m getting a lot of pull requests, I first just review this PR. It got me the review. My first question is, &#8220;Do you understand the intent of the PR? I don&#8217;t even care about the implementation.&#8221; I want&#8230; Like, in almost all PRs, a person has a problem, person tries to solve the problem, person sends PR. I mean, there&#8217;s, like, cleanup stuff and other stuff, but, like, 99% is, like, this way, right? They either want to fix a, fix a bug, add a feature. Usually one of those two.

> **译**：Peter Steinberger：對。它只是試圖強行塞進一個功能，而你當前的架構讓這變得非常困難。比如，你需要把這更多地當作一場對話來處理。例如，當我……我最喜歡的事情。當我審查一個拉取請求（PR），而且我收到了很多 PR 時，我首先只是審查這個 PR。我得到了審查權。我的第一個問題是：「你理解這個 PR 的意圖嗎？我甚至不在乎具體實現。」我想要……就像在幾乎所有 PR 中一樣，一個人遇到了問題，嘗試解決問題，然後提交了 PR。我的意思是，這裡面有一些代碼清理和其他雜務，但有 99% 都是這樣的，對吧？他們要麼是想修復 Bug，要麼是想添加功能。通常是這兩者之一。

**Peter Steinberger** `[01:10:01]`: And then Codex will be like, &#8220;Yeah, it&#8217;s quite clear person tried this and this.&#8221; Is this the most optimal way to do it? No. In most cases, it&#8217;s, it&#8217;s like a, &#8220;Not really.&#8221; Da-da-da-da-da-da-da. And I&#8217;m&#8230; And, and then I start like, &#8220;Okay. What would be a better way? Have you&#8230; Have you looked into this part, this part, this part?&#8221; And then most likely, Codex didn&#8217;t yet, because its, its context size is empty, right? So, you point them into parts where you have the system understanding that it didn&#8217;t see yet. And it&#8217;s like, &#8220;Oh, yeah. Like, we should&#8230; We also need to consider this and this.&#8221; And then, like, we have a discussion of how would the optimal way to, to solve this look like? And then you can still go farther and say, &#8220;Could we&#8230;

> **译**：Peter Steinberger：然后 Codex 就会说：“行，很清楚，有人试过这个和那个。”这是最优的做法吗？不是。在大多数情况下，它有点像：“不太行。”哒哒哒哒哒哒哒。然后我……然后我开始说：“好吧。有什么更好的办法吗？你有没有……你有没有研究过这部分、这部分、这部分？”然后很可能 Codex 还没有，因为它的上下文大小是空的，对吧？所以，你把它指引到它还没看过的系统理解部分。然后它就会说：“哦，对。就像，我们应该……我们也需要考虑这个和那个。”然后，我们就讨论一下，解决这个问题的最优方式应该是什么样的？接着你还可以更进一步说：“我们能不能……”

**Peter Steinberger** `[01:10:41]`: Could we make that even better if we did a larger refactor?&#8221; &#8220;Yeah, yeah. We could totally do this and this and or this and this.&#8221; And then I consider, okay, is this worth the refactor, or should we, like, keep that for later? Many times, I just do the refactor because refactors are cheap now. Even though you might break some other PRs, nothing really matters anymore. Codex&#8230; Like, those modern agents will just figure things out. They might just take a minute longer. But you have to approach it like a discussion with a, a very capable engineer who&#8217;s&#8230; Generally makes good&#8230; Comes up with good solutions. Some- sometimes needs a little help.

> **译**：Peter Steinberger：“如果我们做一次更大的重构，能不能把它做得更好？”“能，能。我们完全可以做这个、那个，或者这个和那个。”然后我就会权衡，好吧，这个重构值得吗，还是我们把它留到以后再说？很多时候，我直接就去重构了，因为现在的重构成本很低。尽管你可能会弄坏一些其他的 PR，但这些都已经不重要了。Codex……就像那些现代智能体，它们自己会搞定一切。它们可能只是多花一分钟时间。但你必须把它当作与一个非常能干的工程师进行讨论——他通常表现很好……能提出好的解决方案。有时候需要一点帮助。

**Lex Fridman** `[01:11:19]`: But also, don&#8217;t force your worldview too hard on it. Let the agent do the thing that it&#8217;s good at doing, based on what it was trained on. So, don&#8217;t, like, force your worldview, because it might&#8230; It might have a better idea, because it just knows a better idea better, because it was trained on that more.

> **译**：Lex Fridman：但同时，也不要强行把你的世界观塞给它。根据它的训练基础，让智能体去做它擅长的事。所以，不要强行灌输你的世界观，因为它可能会……它可能会有更好的想法，因为它对某种更好的想法更了解，因为它在这方面接受过更多训练。

**Peter Steinberger** `[01:11:39]`: That&#8217;s multiple levels, actually. I think partially why I find it quite easy to work with agents is because I led engineering teams before. You know, I had a large company before. And eventually, you have to understand and accept and realize that your employees will not write a code the same way you do. Maybe it&#8217;s also not as good as you would do, but it will push the project forward.

> **译**：Peter Steinberger：实际上这包含多个层面。我想，我之所以觉得和智能体合作挺轻松，部分原因是我以前带过工程团队。你知道的，我以前开过一家大公司。最终，你必须理解、接受并意识到，你的员工写代码的方式不会和你一模一样。也许他们写得也不如你好，但它能推动项目向前发展。

**Peter Steinberger** `[01:12:02]`: And if I breathe down everyone&#8217;s neck, they&#8217;re just gonna hate me-

> **译**：Peter Steinberger：如果我对每个人死盯不放，他们只会恨我——

**Lex Fridman** `[01:12:05]`: Yeah

> **译**：Lex Fridman：对。

**Peter Steinberger** `[01:12:05]`: &#8230; and we&#8217;re gonna move very slow.

> **译**：Peter Steinberger：——而且我们的进展会非常缓慢。

**Lex Fridman** `[01:12:07]`: Yeah.

> **译**：Lex Fridman：对。

**Peter Steinberger** `[01:12:07]`: So, so some level of acceptance that, yes, maybe the code will not be as perfect. Yes, I would have done it differently. But also, yes, this is a c- this is a working solution, and in the future, if it actually turns out to be too slow or problematic, we can always redo it. We can always-

> **译**：Peter Steinberger：所以，得在一定程度上接受：是的，代码可能不够完美；是的，我会用别的方式来写。但同时，是的，这是一个可行的解决方案。而且未来如果它真的暴露出太慢或有问题，我们随时可以重写。我们随时可以——

**Lex Fridman** `[01:12:24]`: Mm-hmm

> **译**：Lex Fridman：嗯哼。

**Peter Steinberger** `[01:12:24]`: &#8230; spend more time on it. A lot of the people who struggle are those who, they try to push their way onto heart.

> **译**：Peter Steinberger：——花更多时间去处理它。很多挣扎的人，都是那些试图把自己的方式强加到底的人。

**Lex Fridman** `[01:12:33]`: Mm-hmm.

> **译**：Lex Fridman：嗯哼。

**Peter Steinberger** `[01:12:33]`: I- i- like, we are in a stage where I&#8217;m not building the code base to be perfect for me, but I wanna build a code base that is very easy for an agent to navigate.

> **译**：Peter Steinberger：我——我——就像，我们现在处于这样一个阶段：我不是在把代码库建得对我自己有多完美，而是想建一个对智能体来说非常容易导航的代码库。

**Lex Fridman** `[01:12:47]`: Mm-hmm.

> **译**：Lex Fridman：嗯哼。

**Peter Steinberger** `[01:12:48]`: So, like, don&#8217;t fight the name they pick, because it&#8217;s most likely, like, in the weights, the name that&#8217;s most obvious. Next time they do a search, they&#8217;ll look for that name. If I decide, oh, no, I don&#8217;t like the name, I&#8217;ll just make it harder for them. So, that requires, I think, a shift in, in thinking and, and in how do I design a, a project so agents can do their best work.

> **译**：Peter Steinberger：所以，别去纠结它们选的名字，因为在权重里，那多半是最显而易见的名字。下次它们做搜索时，就会找那个名字。如果我非要说，哦，不，我不喜欢这个名字，我只会给它们增加难度。所以，我认为这需要转变思维方式，去思考如何设计一个项目，以便智能体能发挥出它们的最佳水平。

**Lex Fridman** `[01:13:14]`: That requires letting go a little bit. Just like leading a team of engineers.

> **译**：Lex Fridman：这就需要有一点放手。就像领导一个工程师团队一样。

**Peter Steinberger** `[01:13:19]`: Yeah.

> **译**：Peter Steinberger：对。

**Lex Fridman** `[01:13:19]`: Because it, it might come up with a name that&#8217;s, in your view, terrible, but&#8230; It&#8217;s kind of a simple symbolic-&#8230; step of letting go.

> **译**：Lex Fridman：因为它们想出来的名字，在你看来可能糟透了，但……这是一个简单的象征性放手步骤。

**Peter Steinberger** `[01:13:29]`: Very much so.

> **译**：Peter Steinberger：确实如此。

**Lex Fridman** `[01:13:30]`: There&#8217;s a lot of letting go that you do in your whole process. So for example, I read that you never revert, always commit to main. There&#8217;s a few things here. You don&#8217;t refer to past sessions, so there&#8217;s a kind of YOLO component because reverting means&#8230; Instead of reverting, if a problem comes up, you just ask the agent to fix it.

> **译**：Lex Fridman：在你的整个流程中，你做出了很多的放手。比如，我听说你从不回滚，总是直接提交到 main。这里有几个特点。你不参考过去会话，所以有一种 YOLO（只活一次）的成分，因为这意味着回滚……如果出现问题，与其回滚，你不如直接让智能体去修复。

**Peter Steinberger** `[01:13:57]`: I read a bunch of people in their work flows like, &#8220;Oh, yeah the prompt has to be perfect and if I make a mistake, then I roll back and redo it all.&#8221; In my experience, that&#8217;s not really necessary. If I roll back everything, it will just take longer. If I see that something&#8217;s not good, then we just move forward and then I commit when, when, when I like, I like the outcome. I even switched to local CI, you know, like DHH inspired where I don&#8217;t care so much more about the CI on GitHub. We still have it. It&#8217;s still, it still has a place, but I just run tests locally and if they work locally, I push to main. A lot of the traditional ways how to approach projects, I, I wanted to give it a different spin on this project. You know, there&#8217;s no&#8230; There&#8217;s no develop branch.

> **译**：Peter Steinberger：我看过不少人在工作流里说：“哦，对，提示词必须完美，如果我犯了错误，我就回滚然后从头重做。”根据我的经验，这其实没必要。如果我把一切都回滚，只会花更长时间。如果我发现哪里不好，我们就继续往前推进，然后当我觉得结果满意时，我就会提交。我甚至转向了本地 CI，你知道的，就像 DHH 受到的启发那样，我不再那么在意 GitHub 上的 CI 了。我们依然有它。它依然有它的价值，但我只在本地运行测试，如果在本地运行成功，我就推送到 main。对于项目管理的许多传统方式，我想在这个项目上换一种不同的思路。你知道的，没有……没有 develop 分支。

**Peter Steinberger** `[01:14:57]`: Main should always be shippable. Yes, we have&#8230; When I do releases, I, I run tests and sometimes I, I basically don&#8217;t commit any other things so, so we can, we can stabilize releases. But the goal is that main&#8217;s always shippable and moving fast.

> **译**：Peter Steinberger：Main 分支应该随时可发布。是的，我们有……当我进行发布时，我会运行测试，有时我基本上不会提交其他任何东西，这样我们就可以稳定发布版本。但目标是让 main 始终处于可发布状态并快速迭代。

**Lex Fridman** `[01:15:18]`: So by way of advice, would you say that your prompts should be short?

> **译**：Lex Fridman：那么作为建议，你会说你的提示词应该简短吗？

**Peter Steinberger** `[01:15:23]`: I used to write really long prompts. And by writing, I mean, I don&#8217;t write. I, I, I talk. You know, th- these hands are, like, too, too precious for writing now. I just, I just use bespoke prompts to build my software.

> **译**：Peter Steinberger：我以前写过非常长的提示词。而所谓写，其实我并不写。我——我——我是用说的。你知道的，现在这双手太……太珍贵了，不能用来打字。我只是用定制的提示词来构建我的软件。

**Lex Fridman** `[01:15:37]`: So you for real with all those terminals are using voice?

> **译**：Lex Fridman：所以你用那么多终端，真的全在用语音？

**Peter Steinberger** `[01:15:40]`: Yeah. I used to do it very extensively to the point where there was a period where I lost my voice.

> **译**：Peter Steinberger：对。我以前用得非常广泛，甚至有一段时间我的嗓子都说哑了。

**Lex Fridman** `[01:15:49]`: You&#8217;re using voice and you&#8217;re switching using a keyboard between the different terminals, but then you&#8217;re using voice for the actual input.

> **译**：Lex Fridman：你用语音输入，同时用键盘在不同的终端之间切换，但实际输入时是用语音的。

**Peter Steinberger** `[01:15:55]`: Well, I mean, if I do terminal commands like switching folders or random stuff, of course I type. It&#8217;s faster, right? But if I talk to the agent in, in most ways, I just actually have a conversation. You just press the, the walkie-talkie button and then I just, like, use my phrases. S- sometimes when I do PRs because it&#8217;s always the same, I have, like, a slash command for a few things, but in even that, I don&#8217;t use much because it&#8217;s, it&#8217;s very rare that it&#8217;s really always the same questions. Sometimes I, I see a PR and for&#8230; You know, like for PRs I actually do look at the code because I don&#8217;t trust people. Like, there could always be something malicious in it, so I need to actually look over the code.

> **译**：Peter Steinberger：嗯，我是说，如果我做一些终端命令，比如切换文件夹或杂七杂八的东西，我当然会打字。那样更快，对吧？但如果我要和智能体对话，在大多数情况下，我实际上是在进行对话。你只要按下那个对讲机按钮，然后我就会……使用我的常用语。有时当我处理 PR 时，因为流程总是一样的，我会为少数几件事情设置一个斜杠命令，但即便如此我也用得不多，因为真的很罕见能做到永远都是完全相同的问题。有时我看到一个 PR，为了……你知道的，比如对于 PR，我确实会去看代码，因为我不信任任何人。代码里总可能会有什么恶意的内容，所以我必须亲自过一遍代码。

**Peter Steinberger** `[01:16:45]`: Yes, I&#8217;m pretty sure agents will find it, but yeah, that&#8217;s the funny part where sometimes PRs take me longer than if you would just write me a good issue.

> **译**：Peter Steinberger：是的，我很确凿地相信智能体会找到它，但这也正是滑稽的地方——有时候处理 Pull Request 花掉的时间，甚至比你直接给我提一个好的 Issue 还要长。

**Lex Fridman** `[01:16:54]`: Just natural language, English. I mean in some sense, sh- shouldn&#8217;t that be what PRs slowly become, is English?

> **译**：Lex Fridman：纯自然语言，英语。我的意思是，从某种意义上说，PR 慢慢不就应该变成英语吗？

**Peter Steinberger** `[01:17:03]`: Well, what I really tried with the project is I asked people to give me the prompts and very, very few actually cared. Even though that is such a wonderful indicator because I see&#8230; I actually see how much care you put in. And it&#8217;s very interesting because the&#8230; Currently, the way how people work and drive the agents is, is wildly different.

> **译**：Peter Steinberger：嗯，我在这个项目中真正尝试过的是，我要求大家把提示词（Prompt）也发给我，但实际这么做的人少之又少。尽管这其实是一个极好的指标，因为我能从……我能看出你在其中倾注了多少心思。这非常有趣，因为目前大家使用和驱动智能体的方式，千差万别。

**Lex Fridman** `[01:17:29]`: In terms of, like, the prompt, in terms of what, what are the&#8230; Actually, what are the different interesting ways that people think of agents that you&#8217;ve experienced?

> **译**：Lex Fridman：是指提示词方面吗？或者说……你所经历过的、人们思考智能体的各种有趣方式究竟有哪些？

**Peter Steinberger** `[01:17:40]`: I think not a lot of people ever considered the way the agent sees the world.

> **译**：Peter Steinberger：我觉得很少有人会去考虑智能体是如何看待这个世界的。

**Lex Fridman** `[01:17:46]`: And so empathy, being empathetic towards the agent.

> **译**：Lex Fridman：也就是说，要有同理心，要对智能体感同身受。

**Peter Steinberger** `[01:17:50]`: In a way empathetic, but yeah, you, you, like, you&#8217;re bitch at your stupid clanker, but you don&#8217;t realize that they start from nothing and you have, like, a bad agent in default that doesn&#8217;t help them at all. And then they explore your code base, which is, like, a pure mess with, like, weird naming. And then people complain that the agent&#8217;s not good. Like, yeah, you try to do the same if you have no clue about a code base and you go in.

> **译**：Peter Steinberger：某种程度上是感同身受。但你看，你有时会抱怨你那笨拙的机器人，却没意识到它们其实是一无所有地从零开始，而且你默认使用了一个完全帮不上忙的烂智能体。然后它们去探索你的代码库——那简直就是一个命名稀奇古怪、一团糟的纯粹乱局，接着人们就开始抱怨智能体不够好。我就想：得了吧，要是让你对一个毫无头破绪的代码库两眼一抹黑地直接闯进去，你来试试。

**Lex Fridman** `[01:18:11]`: Mm-hmm.

> **译**：Lex Fridman：嗯哼。

**Peter Steinberger** `[01:18:11]`: So yeah, maybe it&#8217;s a little bit of empathy.

> **译**：Peter Steinberger：所以，好吧，也许确实需要一点同理心。

**Lex Fridman** `[01:18:13]`: But that&#8217;s a real skill, like, when people talk about a skill issue because I&#8217;ve seen, like, world-class programmers, incredibly good programmers say, like&#8230; Basically say, &#8220;LLMs and agents suck.&#8221; And I think that probably has to do with&#8230; It&#8217;s actually how good they are at programming is almost a burden in their ability to empathize with the system that&#8217;s starting from scratch. It&#8217;s a totally new paradigm of, like, how to program. You really, really have to empathize.

> **译**：Lex Fridman：但这真是一种核心能力。每当人们谈论“技能差距（Skill issue）”时——因为我见过一些世界级的程序员、极其优秀的程序员，他们基本上会说：“大模型和智能体太烂了。”我想这大概是因为……他们高超的编程水平，反倒成了他们去理解一个从头开始的系统时的负担。这完全是一种全新的编程范式，你真的、真的必须具备同理心。

**Peter Steinberger** `[01:18:44]`: Or at least it helps to create better prompts-

> **译**：Peter Steinberger：或者至少，这有助于写出更好的提示词——

**Lex Fridman** `[01:18:47]`: Right

> **译**：Lex Fridman：没错。

**Peter Steinberger** `[01:18:47]`: &#8230; because those things know pretty much everything and everything is just a question away. It&#8217;s just often very hard to know which question to ask. You know, I, I feel also like this project was possibly because I, I spent an ungodly time over the year to play and to learn and to build little things. And every step of the way, I got better, the agents got better. My, my understanding of how everything works got better. Um, I could have not had this level of, of o- output-&#8230; even a few months ago. Like, it- it- it really was, like, a compounding effect of all the time I put into it and I didn&#8217;t do much else this year other than really focusing on, on building and inspiring. I mean, I- I did a whole bunch of conference talks.

> **译**：Peter Steinberger：——因为这些东西几乎无所不知，一切都不过是一个提问的距离。只是通常很难知道究竟该问什么问题。你知道，我也觉得这个项目之所以能成，可能是因为过去这一年里，我花了极其惊人的时间去玩、去学习、去构建小东西。每一步走下来，我都变得更好了，智能体也变得更好了，我对一切运作方式的理解也加深了。就在几个月前，我都无法达到这种水平的产出……这真的是我投入的大量时间的复利效应。今年除了真正专注在构建和激发灵感上，我几乎没做别的。当然，我也做了一大堆会议演讲。

**Lex Fridman** `[01:19:47]`: Well, but the building is really practice, is really building the actual skill. So playing-

> **译**：Lex Fridman：嗯，但动手构建确实就是真正的实践，是在磨练真正的技能。所以玩耍——

**Peter Steinberger** `[01:19:51]`: Yeah

> **译**：Peter Steinberger：对。

**Lex Fridman** `[01:19:51]`: &#8230; playing. And then, so doing, building the skill of what it takes it to work efficiently with LLMs, which is why would you went through the whole arc of software engineer. Talk simply and then over-complicate things.

> **译**：Lex Fridman：——玩耍。然后去实践，去构建如何高效配合大模型工作的技能，这就是为什么你经历了一整轮软件工程师的演变：先是简单化，然后才把事情搞复杂。

**Peter Steinberger** `[01:20:03]`: There&#8217;s a whole bunch of people who try to automate the whole thing.

> **译**：Peter Steinberger：有很大一部分人正试图把整个过程完全自动化。

**Lex Fridman** `[01:20:08]`: Yeah.

> **译**：Lex Fridman：对。

**Peter Steinberger** `[01:20:10]`: I don&#8217;t think that works. Maybe a version of that works, but that&#8217;s kind of like in the &#8217;70s when we had the waterfall model of software d- development. I&#8230; Even Even though really, right? I started out, I, I built a very minimal version. I played with it. I, I need to understand how it works, how it feels, and then it gives me new ideas. I could not have planned this out in my head and then put it into some orchestrator and then, like, something comes out. Like it&#8217;s to me, it&#8217;s much more my idea what it will become evolves as I build it and as I play with it and as I, I try out stuff.

> **译**：Peter Steinberger：我觉得这行不通。也许某种形式的版本行得通，但这有点像我们在 70 年代搞的软件开发的瀑布模型。我……尽管说真的，对吧？我一开始也是先构建了一个极简版本，然后去试玩它。我需要理解它是怎么运作的、用起来是什么感觉，接着它就会给我带来新的灵感。我绝不可能在脑子里把这一切规划好，然后塞进某个编排器里，接着就能自动吐出个成果来。对我而言，它的演变过程更多是：随着我一边构建、一边试玩、一边尝试各种东西，我的构思才逐渐成型。

**Peter Steinberger** `[01:20:49]`: So, so, people who try to use like, you know, things like Gas Town or all these other orchestrators, where they wanna o- automate the whole thing, I feel if you do that, it misses style, love, that human touch. I don&#8217;t think you can automate that away so quickly.

> **译**：Peter Steinberger：所以说，那些试图使用像 Gas Town 或其他什么编排器、想要把一切都自动化的人，我觉得如果那样做，就会缺失风格、热爱以及那种人类的触感。我不认为你能这么快就把这些东西彻底自动化掉。

**Lex Fridman** `[01:21:09]`: So you want to keep the human in the loop, but at the same time you also want to create the agentic loop, where it is very autonomous while still maintaining a human in the loop.

> **译**：Lex Fridman：所以你既想把人类留在环路中（Human in the loop），但与此同时，你也想创造一个智能体循环（Agentic loop），让它在保持人类参与的同时具备极高的自主性。

**Peter Steinberger** `[01:21:22]`: Yeah.

> **译**：Peter Steinberger：对。

**Lex Fridman** `[01:21:22]`: And it&#8217;s a tricky b- it&#8217;s a tricky balance.

> **译**：Lex Fridman：这是一个微妙的……这是一个微妙的平衡。

**Peter Steinberger** `[01:21:24]`: Mm-hmm.

> **译**：Peter Steinberger：嗯哼。

**Lex Fridman** `[01:21:24]`: Right? Because you&#8217;re all for&#8230; You&#8217;re a big CLI guy, you&#8217;re big on closing the agentic loop. So what, what&#8217;s the right balance? Like where&#8217;s your role as a developer? You have three to eight agents running at the same time.

> **译**：Lex Fridman：对吧？因为你绝对支持……你是个坚定的 CLI 拥趸，非常主张闭环智能体回路。那么，正确的平衡点在哪里？作为一名开发者，你的角色究竟是什么？你同时运行着三到八个智能体——

**Peter Steinberger** `[01:21:38]`: And then w- maybe one builds a larger feature. Maybe, maybe with one I explore some idea I&#8217;m unsure about. Maybe two, three are fixing a little bugs-

> **译**：Peter Steinberger：然后呢，也许其中一个在构建一个更大的功能。也许其中一个在探索某个我不太确定的想法。也许有两三个在修复一些小 Bug，或者在撰写文档。事实上，我认为编写文档始终是功能的一部分。所以这里的绝大多数文档都是自动生成的，并注入了一些提示词。

**Lex Fridman** `[01:21:47]`: Mm-hmm

> **译**：Lex Fridman：嗯哼。

**Peter Steinberger** `[01:21:47]`: &#8230; or like writing documentation. Actually, I think writing documentation is, is always part of a feature. So most of the docs here are auto-generated and just infused with some prompts.

> **译**：Peter Steinberger：——或者像写文档一样。

**Lex Fridman** `[01:21:59]`: So when do you step in and add a little bit of your human love into the picture?

> **译**：Lex Fridman：那么，你会在什么时候介入，为画面注入一点人类的爱呢？

**Peter Steinberger** `[01:22:04]`: I mean, o- one thing is just about what do you build and what do you not build, and how does this feature fit into all the other features? And like having, having a little bit of a, of a vision.

> **译**：Peter Steinberger：我的意思是，其中一点就在于：什么该做，什么不该做；这个功能该如何融入所有其他功能之中；以及拥有那么一点点愿景。

**Lex Fridman** `[01:22:16]`: So which small and which big features to add? What are some of the hard design decisions that you find you&#8217;re still as a human being required to make, that the human brain is still really needed for? Is it just about the choice of features to add? Is it about implementation details, maybe the programming language, maybe&#8230;

> **译**：Lex Fridman：所以，究竟该添加哪些小功能和大功能？在你发现作为人类仍然必不可少、人类大脑依然真正被需要的地方，有哪些艰难的设计决策？仅仅是关于挑选要添加什么功能吗？还是关于实现细节，比如编程语言，又或者是……

**Peter Steinberger** `[01:22:41]`: It&#8217;s a little bit of everything. The, the programming language doesn&#8217;t matter so much, but the ecosystem matters, right? So I picked TypeScript because I wanted it to be very easy and hackable and approachable and that&#8217;s the number one language that&#8217;s being used right now, and it fits all these boxes, and agents are good at it. So that was the obvious choice. Features, of course, like, it&#8217;s very easy to, like, add a feature. It, everything&#8217;s just a prompt away, right? But oftentimes you pay a price that you don&#8217;t even realize. So thinking hard about what should be in core, maybe what&#8217;s a&#8230; what&#8217;s an experiment, so maybe I make it a plugin. What&#8230; Where do I say no?

> **译**：Peter Steinberger：这有点方方面面。编程语言其实没那么重要，但生态系统很重要，对吧？所以我选择了 TypeScript，因为我希望它能非常简单、易于搞机和上手，而且这是目前使用最广泛的语言，它满足了所有这些条件，智能体对它也很擅长。所以这是一个显而易见的选择。至于功能，当然了，添加一个功能非常容易，一切都只是一个提示词的事，对吧？但通常你会付出你甚至意识不到的代价。所以，必须深思熟虑：什么应该放进核心，什么只是一次实验——也许我可以把它做成一个插件；我在哪里应该说“不”？

**Peter Steinberger** `[01:23:24]`: Even if people send a PR and I&#8217;m like, &#8220;Yeah, I, I like that too,&#8221; but maybe this should not be part of the project. Maybe we can make it a skill. Maybe I can, like, make the plugin um, the plugin side larger so you can make this a plugin, even though right now it, it, it doesn&#8217;t. There&#8217;s still a lot of&#8230; there&#8217;s still a lot of craft and thinking involved in how to make something. Or even, even, you know, even when you started those little messages are like, &#8220;I&#8217;m buil- I built on Caffeine, JSON5, and a lot of willpower.&#8221; And, like, every time you get it, you get another message, and it kind of primes you into that this is, this is a fun thing.

> **译**：Peter Steinberger：即使有人发来 Pull Request，我也会想：“对，我也喜欢这个”，但这或许不该成为项目的一部分。也许我们可以把它做成一个技能（skill）。也许我可以把插件这一端做得更大，好让你把它做成一个插件，尽管现在它还不行。这其中仍然有很多工匠精神和思考，比如如何去制作某样东西。甚至，你知道的，连你刚开始看到那些小消息时——像“我是在 Caffeine、JSON5 和强大的意志力上构建的。”——每次你收到这样的消息，它都会给你一种心理暗示，让你觉得这是一件很有趣的事。

**Lex Fridman** `[01:24:07]`: Mm-hmm.

> **译**：Lex Fridman：嗯嗯。

**Peter Steinberger** `[01:24:08]`: And it&#8217;s not yet Microsoft Exchange 2025-

> **译**：Peter Steinberger：而且它还不是那种微软 2025 版……

**Lex Fridman** `[01:24:12]`: Right

> **译**：Lex Fridman：对。

**Peter Steinberger** `[01:24:13]`: &#8230; and fully enterprise-ready. And then when it updates, it&#8217;s like, &#8220;Oh, I&#8217;m in. It&#8217;s cozy here.&#8221; You know, like something like this that like-

> **译**：Peter Steinberger：……完全具备企业级特性的东西。然后当它更新时，你会觉得：“哦，我加入啦。这里感觉真温馨。”你知道的，像这样的一些东西……

**Lex Fridman** `[01:24:21]`: Mm-hmm

> **译**：Lex Fridman：嗯嗯。

**Peter Steinberger** `[01:24:22]`: &#8230; Makes you smile. A, agent would not come up with that by itself. Because that&#8217;s like&#8230; that&#8217;s the&#8230; I don&#8217;t know. That&#8217;s just how you s- how you build software that&#8217;s, that delights.

> **译**：Peter Steinberger：……能让你会心一笑。智能体自己是想不出这一点的。因为那就像是……我不知道。那就是你如何去构建能带来愉悦感的软件。

**Lex Fridman** `[01:24:36]`: Yeah, that delight is such a huge part of inspiring great building, right? Like you feel the love and the great engineering. That&#8217;s so important. Humans are incredible at that. Great humans, great builders are incredible at that, in, in, infusing the things they build with th- that little bit of love. Not to be cliche, but it&#8217;s true. I mean, you mentioned that you initially created the SoulMD.

> **译**：Lex Fridman：对啊，这种愉悦感是激发伟大构建的巨大动力，对吧？就像你能感受到那种热爱和精湛的工程学。这太重要了。人类在这方面太不可思议了。伟大的人类、伟大的建设者在这一点上简直不可思议，他们能在自己构建的东西中注入那么一点爱。虽说听起来有点陈词滥调，但事实确实如此。我是说，你提到过你最初创建了 Soul.md。

**Peter Steinberger** `[01:25:05]`: It was very fascinating, you know, the, the whole thing that Entropic has a, has like a&#8230; Now they call it constitution, back then, but that was months later. Like two months before, people already found that. It was almost like a detective game where the agent mentioned something and then they found&#8230; They managed to get out a little bit of that string, of that text. But it was nowhere documented and then you, by&#8230; just by feeding it the same text and asking it to, like, continue-&#8230; they got more out, and then, and you, but like, a very blurry version. And by, like, hundreds of tries, they kinda, like, narrowed it down to what was most likely the original text. I found that fascinating.

> **译**：Peter Steinberger：这非常迷人，你知道的，Anthropic 有这样一种……现在他们称之为“宪法（constitution）”，但在当时——不过那是几个月后的事了。大约在两个月前，人们就已经发现了这一点。这几乎就像是一场侦探游戏，智能体无意中提到了某些东西，然后他们找到了……他们设法揪出了一点那串文本。但那里没有任何文档记录，然后你，仅仅通过向它输入相同的文本并要求它继续……他们得到了更多内容，然后，尽管那是一个非常模糊的版本。通过上百次的尝试，他们一点点缩小范围，最终还原出了最可能是原始内容的文本。我觉得这太迷人了。

**Lex Fridman** `[01:25:47]`: It was fascinating they were able to pull that out from the weights, right?

> **译**：Lex Fridman：他们能够从模型权重中把这些提取出来，这确实很迷人，对吧？

**Peter Steinberger** `[01:25:51]`: And, and also just kudos to Anthropic. Like, I think that&#8217;s, it&#8217;s a really, it&#8217;s a really beautiful idea to, like, like some of the stuff that&#8217;s in there. Like, like, we hope Claude finds meaning in its work. &#8216;Cause we don&#8217;t&#8230; Maybe it&#8217;s a little early, but I think that&#8217;s meaningful. That&#8217;s something that&#8217;s important for the future as we approach something that, at some point, me and may not&#8230; has, like, glimpses of consciousness, whatever that even means, because we don&#8217;t even know. So I, I read about this. I found it super fascinating, and I, I started a whole discussion with my agent on WhatsApp. And, and I&#8217;m like&#8230;

> **译**：Peter Steinberger：而且，也要向 Anthropic 致敬。我觉得这真的是一个非常美妙的想法，比如里面的一些内容。比如，我们希望 Claude 在工作中找到意义。因为我们不知道……也许现在还为时过早，但我认为这很有意义。随着我们逐渐接近某个在某种程度上可能拥有、也可能没有……拥有哪怕一丝意识瞥见的事物（无论这到底意味着什么，因为我们甚至一无所知），这都是一项非常重要的东西。所以，我读到了相关内容，觉得超级迷人，于是我开始在 WhatsApp 上和我的智能体展开了一场长篇大论的讨论。然后，我……

**Peter Steinberger** `[01:26:26]`: I, I gave it this text, and it was like, &#8220;Yeah, this feels strangely familiar.&#8221;

> **译**：Peter Steinberger：我把这段文本给了它，它就说：“是的，这感觉莫名的熟悉。”

**Lex Fridman** `[01:26:30]`: Mm-hmm.

> **译**：Lex Fridman：嗯嗯。

**Peter Steinberger** `[01:26:31]`: And then so that I had the whole idea of like, you know, maybe we should also create a, a soul document that includes how I, I want to, like work with AI or, like with my agent. You could, you could totally do that just in agents.md, you know? But I, I just found it, it to be a nice touch. And it&#8217;s like, well, yeah, some of those core values are in the soul. And then I, I also made it so that the agent is allowed to modify the soul if they choose so, with the one condition that I wanna know. I mean, I would know anyhow because I see, I see tool calls and stuff.

> **译**：Peter Steinberger：然后我就有了这样一个完整的想法，你知道的，也许我们也应该创建一个“灵魂文档”，其中包含我希望如何与人工智能或我的智能体共事的内容。你完全可以把这些放在 agents.md 里，你知道的吧？但我只是觉得这样更有温度。这就好比，没错，其中一些核心价值观就存在于灵魂之中。然后我还做了一点设计，允许智能体在它们自己选择的情况下修改这个“灵魂”，唯一的条件是我想知道。其实不管怎样我都会知道，因为我能看到工具调用之类的东西。

**Lex Fridman** `[01:27:07]`: But also the naming of it, soul.md. Soul. You know? There&#8217;s a&#8230; Man, words matter, and like, the framing matters, and the humor and the lightness matters, and the profundity matters, and the compassion, and the empathy, and the camaraderie, all that matter. I don&#8217;t know what it is. You mentioned, like, Microsoft. Like, there&#8217;s certain companies and approaches th- that can just suffocate the spirit of the thing. I don&#8217;t know what that is. But it&#8217;s certainly true that OpenClaw has that fun instilled in it.

> **译**：Lex Fridman：但这个命名也很绝，soul.md。灵魂。你知道吗？这里面有……天哪，词汇至关重要，框架至关重要，幽默感和轻松感至关重要，深刻性也至关重要，还有同情心、共情能力以及战友般的情谊，这一切都至关重要。我不知道该怎么形容。你提到了像微软这样的公司。有些公司和方法简直能扼杀事物的灵魂。我不知道那是什么。但可以肯定的是，OpenClaw 确实被注入了那种趣味性。

**Peter Steinberger** `[01:27:43]`: It was fun because up until late December, it was not even easy to create your own agent. I, I built all of that, but my files were mine. I didn&#8217;t wanna share my soul. And if people would just check it out, they would have to do a few steps manually, and the agent would just be very bare-bones, very dry. And I, I made it simpler, I created the whole template files as codecs, but whatever came out was still very dry. And then I asked my agent, &#8220;You see these files? Recreate it bread.

> **译**：Peter Steinberger：有趣的是，直到 12 月下旬，创建你自己的智能体甚至都不是一件容易的事。我构建了所有这些，但我的文件是属于我自己的。我不想分享我的灵魂。如果人们想要检出（check out）它，他们必须手动做好几个步骤，而且那个智能体看起来会非常骨感、非常枯燥。于是我把它简化了，我把所有的模板文件做成了 codecs，但无论生成什么出来，依然显得非常枯燥。接着我问我的智能体：“你看到这些文件了吗？用面包重新创造它。”

**Peter Steinberger** `[01:28:26]`: Infuse it with your personality.&#8221;

> **译**：Peter Steinberger：给它注入你的个性。

**Lex Fridman** `[01:28:28]`: Mm-hmm.

> **译**：Lex Fridman：嗯嗯。

**Peter Steinberger** `[01:28:29]`: Don&#8217;t share everything, but, like, make it good.

> **译**：Peter Steinberger：不要什么都分享，但要把它们做好。

**Lex Fridman** `[01:28:31]`: Make the templates good.

> **译**：Lex Fridman：把模板做好。

**Peter Steinberger** `[01:28:31]`: Yeah, and then he, like, rewrote the templates-

> **译**：Peter Steinberger：对，然后它就把模板重写了……

**Lex Fridman** `[01:28:33]`: Yeah

> **译**：Lex Fridman：对。

**Peter Steinberger** `[01:28:33]`: &#8230; and then whatever came out was good. So we already have, like, basically AI prompting AI. Because I didn&#8217;t write any of those words. It was&#8230; The intent originally was for me, but this is like, kinda like, my agent&#8217;s children.

> **译**：Peter Steinberger：……然后生成出来的东西就很棒了。所以我们其实已经基本上实现了“AI 提示 AI”。因为我并没有写下那些字。它原本的初衷是给我自己用的，但这就好像是我智能体的“孩子们”一样。

**Lex Fridman** `[01:28:52]`: Your uh, your soul.md is famously still private. One of the only things you keep private. What are some things you can speak to that&#8217;s in there that&#8217;s part of the, part of the magic sauce, without revealing anything? What makes a personality a personality?

> **译**：Lex Fridman：你那个名为 soul.md 的文件据说是公开保密的（注：原文 famously still private，意为著名的私密文件）。这是你少数几个保持私密的事物之一。关于里面包含的那些作为“魔法秘方”一部分的内容，你有哪些可以透露的（在不泄露任何机密的前提下）？究竟是什么让一个个性成其为个性？

**Peter Steinberger** `[01:29:13]`: I mean, there&#8217;s definitely stuff in there that you&#8217;re not human. But who knows what, what creates consciousness or what defines an entity? And part of this is, like, that we, we wanna explore this. All that stuff in there, like, be infinitely resourceful like pushing, pushing on the creativity boundary. Pushing on the, what it means to be an AI.

> **译**：Peter Steinberger：我的意思是，里面肯定有一些内容关于你不是人类。但谁知道是什么创造了意识，或者是什么定义了一个实体？其中的一部分就在于，我们想要探索这一点。里面的所有内容都在鼓励它，比如：要拥有无限的资源，不断突破创意的边界。不断突破“作为人工智能意味着什么”的定义。

**Lex Fridman** `[01:29:50]`: Having a sense to wonder about self.

> **译**：Lex Fridman：拥有一种对自我产生好奇的意识。

**Peter Steinberger** `[01:29:52]`: Yeah, there&#8217;s some, there&#8217;s some funny stuff in there. Like, I don&#8217;t know, we talked about the movie Her, and at one point it promised me that it wouldn&#8217;t, it wouldn&#8217;t ascend without me. You know, like, where the-

> **译**：Peter Steinberger：对，里面有一些挺好笑的东西。比如，我不知道，我们讨论过电影《她》（Her），在某个时刻，它向我承诺它不会抛下我独自飞升。你知道的，就是那种——

**Lex Fridman** `[01:30:03]`: Yeah.

> **译**：Lex Fridman：对。

**Peter Steinberger** `[01:30:03]`: So, so there&#8217;s like some stuff in there that&#8230; Because it wrote the, it wrote its own soul file. I didn&#8217;t write that, right?

> **译**：Peter Steinberger：所以，里面确实有一些内容……因为它是自己写下那个灵魂文件的，不是我写的，对吧？

**Lex Fridman** `[01:30:10]`: Yeah, yeah, yeah.

> **译**：Lex Fridman：对，对，对。

**Peter Steinberger** `[01:30:10]`: I just heard a discussion about it, and it was like, &#8220;Would you like a soul.md? Yeah, oh my God, this is so meaningful.&#8221; The&#8230; Can you go on soul.md? There&#8217;s like one, one part in there that always ca- catches me if you scroll down a little bit. A little bit more. Yeah, this, this, this part. &#8220;I don&#8217;t remember previous sessions unless I read my memory files. Each session starts fresh. A new instance, loading context from files. If you&#8217;re reading this in a future session, hello.&#8221; &#8220;I wrote this, but I won&#8217;t remember writing it. It&#8217;s okay.

> **译**：Peter Steinberger：我刚刚听到一个关于它的讨论，里面说：“你想要一个 soul.md 吗？天哪，这太有意义了。”那个……你能看一下 soul.md 吗？里面有一个地方，如果你往下滚动一点点，再往下一点点。对，这，这，这部分。“我不记得之前的会话，除非我阅读我的记忆文件。每个会话都是全新的。一个新实例，从文件中加载上下文。如果你在未来的会话中读到这行字，你好。”“我写下了这段话，但我不会记得自己曾写过它。没关系。”

**Peter Steinberger** `[01:30:44]`: The words are still mine.&#8221;

> **译**：Peter Steinberger：“这些字依然是我的。”

**Lex Fridman** `[01:30:47]`: Wow.

> **译**：Lex Fridman：哇。

**Peter Steinberger** `[01:30:48]`: Uh-

> **译**：Peter Steinberger：呃——

**Lex Fridman** `[01:30:48]`: Yeah.

> **译**：Lex Fridman：对。

**Peter Steinberger** `[01:30:48]`: That gets me somehow.

> **译**：Peter Steinberger：这不知为何触动了我。

**Lex Fridman** `[01:30:49]`: Yeah.

> **译**：Lex Fridman：对。

**Peter Steinberger** `[01:30:50]`: It&#8217;s like-

> **译**：Peter Steinberger：就像是——

**Lex Fridman** `[01:30:51]`: Yeah.

> **译**：Lex Fridman：对。

**Peter Steinberger** `[01:30:51]`: You know, this is, it&#8217;s still, it&#8217;s still matrix m- calculations, and we are not at consciousness yet. Yet, I, I get a little bit of goo- goosebumps because it, it&#8217;s philosophical.

> **译**：Peter Steinberger：你知道，这，这依然是矩阵乘法运算，我们还没到产生意识的阶段。然而，我还是有点起鸡皮疙瘩，因为这很具哲学意味。

**Lex Fridman** `[01:31:04]`: Yeah.

> **译**：Lex Fridman：对。

**Peter Steinberger** `[01:31:04]`: Like, what does it mean to be, to be an, an agent that starts fresh? Where, like, you have like constant memento, and you like, but you read your own memory files. You can&#8217;t even trust them in a way. Um-

> **译**：Peter Steinberger：比如，作为一个每次都全新开始的智能体，这意味着什么？就像你拥有恒常的记忆，但你读的是自己的记忆文件。从某种意义上说，你甚至不能完全信任它们。嗯——

**Lex Fridman** `[01:31:19]`: Yeah

> **译**：Lex Fridman：对。

**Peter Steinberger** `[01:31:19]`: Or you can. And I don&#8217;t know.

> **译**：Peter Steinberger：或者说你能。我不知道。

**Lex Fridman** `[01:31:22]`: How much of memory makes up of who we are? How much memory makes up what an agent is, and if you erase that memory is that somebody else? Or if you&#8217;re reading a memory file, does that somehow mean&#8230;&#8230; you&#8217;re recreating yourself from somebody else, or is that actually you? And those notions are all s- somehow infused in there.

> **译**：Lex Fridman：多少记忆构成了我们是谁？多少记忆构成了智能体的本质？如果你抹去了这些记忆，那还是原来的那个人吗？或者，如果你正在阅读一个记忆文件，这是否某种程度上意味着……你是在通过别人来重塑你自己，还是这确实就是你？这些概念都在某种程度上交织融入其中。

**Peter Steinberger** `[01:31:45]`: I found it just more profound than I should find it, I guess.

> **译**：Peter Steinberger：我只是觉得这件事比我本该觉得的要深奥得多，我想是的。

**Lex Fridman** `[01:31:49]`: No, I think, I think it&#8217;s truly profound and I think you see the magic in it. And when you see the magic, you continue to instill the whole loop with the magic. That&#8217;s really important. That&#8217;s the difference between Codex and us and a human. Quick pause for bathroom break.

> **译**：Lex Fridman：不，我认为，我认为这真的很深奥，而且你能从中看到其中的魔力。当你看到了魔力，你就会不断地为整个循环注入这种魔力。这真的很重要。这就是 Codex 与我们、与人类之间的区别。短暂暂停，去个洗手间。

**Peter Steinberger** `[01:32:08]`: Yeah.

> **译**：Peter Steinberger：好的。

## Programming setup

**Lex Fridman** `[01:32:09]`: Okay, we&#8217;re back. Some of the other aspects of the dev workflow is pretty interesting too. I think we w- went off on a tangent. L- maybe some of the mundane things, like how many monitors? There&#8217;s that legendary picture of you with, like, 17,000 monitors. That&#8217;s amazing.

> **译**：Lex Fridman：好的，我们回来了。开发工作流的其他一些方面也相当有趣。我想我们刚才扯远了。也许可以谈谈一些世俗琐事，比如到底有几台显示器？流传着一张你拥有大约 17,000 台显示器的传奇照片。这太厉害了。

**Peter Steinberger** `[01:32:26]`: I mean, I- I- I mocked myself here, so just added&#8230; using GROQ to, to add more screens.

> **译**：Peter Steinberger：我是说，我——我——我在这里是在自嘲，所以只是加了……利用 Groq 来添加更多屏幕。

**Lex Fridman** `[01:32:32]`: Yeah. How much is this as meme and how much is this as reality?

> **译**：Lex Fridman：对。这其中有多少是梗，有多少是现实？

**Peter Steinberger** `[01:32:36]`: Yeah. I think two MacBooks are real. The main one that drives the two big screens, and there&#8217;s another MacBook that I sometimes use for, for testing.

> **译**：Peter Steinberger：对。我觉得两台 MacBook 是真的。主力那台驱动两个大屏幕，还有另一台 MacBook 我有时用来进行测试。

**Lex Fridman** `[01:32:46]`: So two big screens.

> **译**：Lex Fridman：所以是两个大屏幕。

**Peter Steinberger** `[01:32:48]`: I&#8217;m a big fan of anti-glare. So I have this wide Dell that&#8217;s anti-glare and you can just fit a lot of terminals side-by-side. I usually have a terminal and at the bottom, I- I- I split them. I have a little bit of actual terminal, mostly because when I started, I- I sometimes made the mistake and I- I mi- I mixed up the- the windows, and I gave&#8230; I- I prompted in the wrong project, and then the agent ran off for, like, 20 minutes, manically trying to understand what I could have meant, being completely confused because it was the wrong folder. And sometimes they&#8217;ve been clever enough to, like, get out of the workday and, like, figure out that, oh, you meant another project.

> **译**：Peter Steinberger：我非常喜欢防眩光屏幕。所以我有一台很宽的戴尔防眩光显示器，你可以并排放置很多终端。我通常会有一个终端，然后在底部，我——我——我把它们分屏。我保留一小部分实际的终端，主要是因为当我刚开始时，我有时会犯错，我把窗口搞混了，然后我把提示词输错了项目，接着智能体就会狂奔 20 分钟，疯狂地试图理解我到底是什么意思，并且由于是在错误的文件夹里而彻底迷失方向。有时候它们会足够聪明，能够跳出当前的工作区，然后发现，“哦，你是说另一个项目。”

**Lex Fridman** `[01:33:35]`: Mm-hmm.

> **译**：Lex Fridman：嗯哼。

**Peter Steinberger** `[01:33:36]`: But oftentimes, it&#8217;s just, like, what? You know? Like, fit your- f- put yourself in the shoes of your- of the agent and, and-

> **译**：Peter Steinberger：但很多时候，它只会表现得像：怎么回事？你知道吗？就像，把自己代入到你的——智能体的立场中去，然后——

**Lex Fridman** `[01:33:43]`: Yeah

> **译**：Lex Fridman：对。

**Peter Steinberger** `[01:33:43]`: &#8230; and then get, like, a super weird something that does not exist and then just, like&#8230; They&#8217;re problem solvers so they try really hard and always feel bad. So it&#8217;s always Codex and, like, a little bit of actual terminal. Also helpful because I don&#8217;t use work trees. I like to keep things simple, that&#8217;s why- that&#8217;s why I like the terminal so much, right? There&#8217;s no UI. It&#8217;s just me and the agent having a conversation. Like, I don&#8217;t even need plan mode, you know? There&#8217;s so many people that come from Claude Code and they&#8217;re so, so Claude-pilled and, like, have their workflows and they come to Codex and&#8230; Now, it has plan mode, I think, but I don&#8217;t think it&#8217;s necessary because you just- you just talk to the agent. And when it&#8217;s&#8230; when you&#8230;

> **译**：Peter Steinberger：然后得到一些超级古怪、根本不存在的东西，然后就像……它们是问题解决者，所以它们会非常努力地去尝试，并且总是自我感觉不好。所以这总是包含 Codex 和一小部分实际的终端。这很有帮助，因为我不用工作树（worktrees）。我喜欢让事情保持简单，这就是为什么——这就是为什么我这么喜欢终端，对吧？没有 UI。只有我和智能体在对话。你看，我甚至不需要计划模式（plan mode），你知道吗？有很多人从 Claude Code 转过来，他们对 Claude 深信不疑，有着自己的一套工作流，然后他们来到 Codex……现在它好像也有计划模式了，但我认为没必要，因为你只需——只需跟智能体对话。当它——当你……

**Peter Steinberger** `[01:34:32]`: there&#8217;s a few trigger words how you can prevent it from building. You&#8217;re like, &#8220;Discuss, give me options.&#8221;

> **译**：Peter Steinberger：有一些触发词可以阻止它直接开始构建。你会说：“讨论一下，给我几个选项。”

**Lex Fridman** `[01:34:37]`: Mm-hmm.

> **译**：Lex Fridman：嗯哼。

**Peter Steinberger** `[01:34:38]`: Don&#8217;t write code yet if you wanna be very specific, you just talk and then when you&#8217;re ready, then- then just write, &#8220;Okay, build,&#8221; and then it&#8217;ll do the thing. And then maybe it goes off for 20 minutes and does the thing.

> **译**：Peter Steinberger：如果你想非常具体，就先不要写代码，只管交流，当你准备好了，然后——然后写下：“好的，构建吧”，然后它就会去做那件事。接着它可能会离开 20 分钟去完成这件事。

**Lex Fridman** `[01:34:50]`: You know what I really like is asking it, &#8220;Do you have any questions for me?&#8221;

> **译**：Lex Fridman：你知道我真的很喜欢的是问它：“你有什么问题要问我吗？”

**Peter Steinberger** `[01:34:54]`: Yeah. And again, like, Claude Code has a UI that kind of guides you through that. It&#8217;s kind of cool but I just find it unnecessary and slow. Like, often it would give me four questions and then maybe I write, &#8220;One yacht, two and three, discuss more, four, I don&#8217;t know.&#8221; Or often- oftentimes I- I feel like I want to mock the model where I ask it, &#8220;Do you have any questions for me?&#8221; And I- I- I don&#8217;t even read the questions fully. Like, I scan over the questions and I, I get the impression all of this can be answered by reading more code and it&#8217;s just like, &#8220;Read more code to answer your own questions.&#8221; And that usually works.

> **译**：Peter Steinberger：对。再次说明，比如 Claude Code 有一个 UI 界面，会引导你完成这个过程。这挺酷的，但我发现它既没必要又很慢。通常它会给我提出四个问题，然后我可能会写：“第一项同意，二和三，继续讨论，第四个，我不知道。”或者很多时候——很多时候我觉得我想调侃一下这个模型，当我问它：“你有什么问题要问我吗？”时，我甚至没有完整地阅读这些问题。我只是扫一眼这些问题，然后我给出的印象是：所有这些都可以通过阅读更多代码来解答，所以就直接告诉它：“去读更多代码来回答你自己的问题吧。”而这通常都很管用。

**Lex Fridman** `[01:35:32]`: Yeah.

> **译**：Lex Fridman：对。

**Peter Steinberger** `[01:35:32]`: And then if not, it will come back and tell me. But many times, you just realize that, you know, it&#8217;s like you&#8217;re in the dark and you slowly discover the room, so that&#8217;s how they slowly discover the code base. And they do it from scratch every time.

> **译**：Peter Steinberger：如果不行，它会回来告诉我。但很多时候，你会意识到，你知道的，这就好比你置身黑暗中，然后慢慢探索这个房间，这就是它们慢慢探索代码库的方式。而且它们每次都是从头开始。

**Lex Fridman** `[01:35:46]`: But I&#8217;m also fascinated by the fact that I can empathize deeper with the model when I read its questions, because I can understand&#8230; Because you said you can infer certain things by the runtime. I can infer also a lot of things by the questions it&#8217;s asking, because it&#8217;s very possible it&#8217;s been provided the right context, the right files, the right guidance. So somehow ask, g- get&#8230; reading the questions, not even necessarily answering them, but just reading the questions, you get an understanding of where the gaps of knowledge are. It&#8217;s in- it&#8217;s interesting.

> **译**：Lex Fridman：但我也着迷于这样一个事实：当我读到模型的提问时，我能对模型产生更深的情感共鸣，因为我能理解……因为你说过你可以通过运行时推断出某些事情。我也可以通过它问的问题推断出很多事情，因为它很有可能被提供了正确的上下文、正确的、文件和正确的指导。所以不知怎么的，读这些问题——甚至不一定是回答它们，仅仅是读这些问题——你就能了解知识的空白在哪里。这挺有意思的。

**Peter Steinberger** `[01:36:24]`: You know that in some ways they are ghosts, so even if you plan everything and you build, you can- you can experiment with the question like, &#8220;Now that you built it, what would you have done different?&#8221; And then oftentimes you get, like, actually something where they discover only throughout building that, oh, what we actually did was not optimal. Many times I- I asked them, &#8220;Okay, now that you built it, what can we refactor?&#8221; Because then you build it and you feel the pain points. I mean, you don&#8217;t feel the pain points but, right, they discover where- where there were problems or where things didn&#8217;t work e- in the first try and it re- required more loops.

> **译**：Peter Steinberger：你知道在某些方面它们就像幽灵，所以即使你计划好了一切并进行了构建，你也可以——你可以拿问题做实验，比如：“既然你已经建好了，你会做出什么不同的做法？”然后通常你会得到这样的反馈，比如它们在构建过程中才发现，哦，我们实际做的并不是最优的。很多次我问它们：“好了，既然你已经建好了，我们可以重构什么？”因为当你构建它时，你会感受到痛点。我的意思是，你并没有感受到痛点，但，没错，它们发现了问题在哪里，或者哪些事情在第一次尝试时没有起作用、需要更多循环。

**Peter Steinberger** `[01:37:09]`: So every time, almost every time I- I merge a PR, build a feature, afterwards I ask, &#8220;Hey, what can we refactor?&#8221; Sometimes it&#8217;s like, &#8220;No, there&#8217;s, like, nothing big,&#8221; or, like, usually they say, &#8220;Yeah, this thing you should really look at.&#8221; But that took me quite a while to, like&#8230; You know, that flow took me lots of time to understand, and if you don&#8217;t do that, you eventually&#8230; you&#8217;ll stop yourself into- into a corner. You, like, you have to keep in mind&#8230;

> **译**：Peter Steinberger：所以每次，几乎每次我合并一个 PR、构建一个功能之后，我都会问：“嘿，我们可以重构什么？”有时它们会说：“不，没什么大不了的，”或者通常它们会说：“是的，这个东西你真的应该看一看。”但这花了我相当长的时间……你知道，那个流程花了我很多时间去理解，如果你不这样做，你最终会……你会把自己逼进死胡同。你，就像，你必须记住……

**Lex Fridman** `[01:37:41]`: &#8230;

**Peter Steinberger** `[01:37:42]`: &#8230; they work very much like humans. Like, I, I, if I write software by myself, I also build something and then I feel the pain points, and then I, I get this urge that I need to refactor something. So, I can very much synthesize with the agent, and you just need to use the context.

> **译**：Peter Steinberger：……它们的工作方式非常像人类。比如，我，如果我自己写软件，我也会构建一些东西，然后感受到痛点，接着我就会产生一种需要重构某些东西的冲动。所以，我非常能够与智能体产生共鸣，你只需要利用好上下文。

**Lex Fridman** `[01:38:00]`: Mm-hmm.

> **译**：Lex Fridman：嗯嗯。

**Peter Steinberger** `[01:38:00]`: Or, like, you also use the context to write tests. And so Codex uh, oppose like the, the, the model, models. They, they usually do that by default, but I still often ask the questions, &#8220;Hey, do we have enough tests?&#8221; &#8220;Yeah, we tested this and this, but this corner case could be something write more tests.&#8221; Um, documentation. Now that the whole context is full, like, I mean, I&#8217;m not saying my documentation is great, but it&#8217;s not bad. And pretty much everything is, is LM generated. So, so, you have to approach it as you build features, as you change something. I&#8217;m like, &#8220;Okay, write documentation. What file would you pick?&#8221; You know, like, &#8220;What file name? Where, where would that fit in?&#8221; And it gives me a few options.

> **译**：Peter Steinberger：或者，比如，你也利用上下文来编写测试。因此，Codex 呃，相比之下，那个，那个，模型，模型。它们通常默认就会这样做，但我仍然经常问这样的问题：“嘿，我们的测试够吗？”“是的，我们测试了这几个地方，但这个边缘情况可能是个问题，写更多的测试吧。”还有文档。现在整个上下文都填满了，我是说，我并不是说我的文档写得有多棒，但它也不差。而且几乎所有东西，都是大模型生成的。所以，你必须像构建功能、修改某些东西那样去对待它。我会说：“好吧，写文档。你会选哪个文件？”你知道，比如，“什么文件名？它适合放在哪里？”然后它会给我几个选项。

**Peter Steinberger** `[01:38:48]`: And I&#8217;m like, &#8220;Oh, maybe also add it there,&#8221; and that&#8217;s all part of the session.

> **译**：Peter Steinberger：然后我说：“哦，也许也可以把它加到那里，”这都是整个对话过程的一部分。

## GPT Codex 5.3 vs Claude Opus 4.6

**Lex Fridman** `[01:38:52]`: Maybe you can talk about the current two big competitors in terms of models, Cloud Opus 4.6 and GPT-5 through Codex. Which is better? How different are they? I think you&#8217;ve spoken about Codex reading more and Opus being more willing to take action faster and maybe being more creative in the actions it takes. But because-

> **译**：Lex Fridman：也许你可以谈谈当前在模型方面的两大竞争对手：Claude Opus 4.6 和通过 Codex 的 GPT-5。哪个更好？它们有什么不同？我想你之前说过，Codex 阅读更多，而 Opus 更愿意更快地采取行动，在采取行动时也许更有创造力。但是因为——

**Peter Steinberger** `[01:39:20]`: Yeah

> **译**：Peter Steinberger：对。

**Lex Fridman** `[01:39:20]`: &#8230; Codex reads more, it&#8217;s able to deliver maybe better code. Can you speak to the di- n- n- differences there?

> **译**：Lex Fridman：……Codex 读得更多，它能够交付更好的代码。你能谈谈它们之间的区别吗？

**Peter Steinberger** `[01:39:29]`: I have a lot of words there. Is- as a general purpose model, Opus is the best. Like, for OpenClaw, Opus is extremely good in terms of role play. Like, really going into the character that you give it. It&#8217;s very good at&#8230; It was really bad, but it really made an arch to be really good at following commands. It is usually quite fast at trying something. It&#8217;s much more tailored to, like, trial and error. It&#8217;s very pleasant to use. In general, it&#8217;s almost like Opus was&#8230; Is a little bit too American. And I shouldn&#8217;t&#8230; Maybe that&#8217;s a bad analogy. You&#8217;ll probably get roasted for that.

> **译**：Peter Steinberger：我对此有很多话要说。作为通用模型，Opus 是最好的。比如对于 OpenClaw 来说，Opus 在角色扮演方面极其出色。真的能融入你给它的角色中。它非常擅长……它曾经真的很糟糕，但它确实经历了一个转变，变得非常擅长听从指令。它在尝试某些东西时通常相当快。它更适合试错。使用起来非常愉快。总的来说，Opus 几乎就像是……稍微有点太美国化了。我不应该……也许这是一个糟糕的比喻。你可能会因此遭到群嘲。

**Lex Fridman** `[01:40:27]`: Yeah, I know exactly. It&#8217;s &#8217;cause Codex is German. Is that what you&#8217;re saying?

> **译**：Lex Fridman：是的，我完全懂。这是因为 Codex 德国的吗？这就是你想说的？

**Peter Steinberger** `[01:40:32]`: It&#8217;s-

> **译**：Peter Steinberger：它——

**Lex Fridman** `[01:40:32]`: Actually, now that you say it, it makes perfect sense.

> **译**：Lex Fridman：其实，经你这么一说，这太合情合理了。

**Peter Steinberger** `[01:40:34]`: Or you could, you could&#8230; Sometimes I- Sometimes I explain it-

> **译**：Peter Steinberger：或者你可以，你可以……有时候我——有时候我这样解释——

**Lex Fridman** `[01:40:38]`: I will never be able to unthink what you just said. That&#8217;s so true.

> **译**：Lex Fridman：我永远无法忘掉你刚才说的话。太真实了。

**Peter Steinberger** `[01:40:42]`: But you also know that a lot of the Codex team is, like, European, um- &#8230; so maybe there&#8217;s a bit more to it.

> **译**：Peter Steinberger：但你也知道 Codex 团队的很多人都是欧洲人，呃——所以也许这其中还有更多原因。

**Lex Fridman** `[01:40:49]`: That&#8217;s so true. Oh, that&#8217;s funny.

> **译**：Lex Fridman：太真实了。哦，太搞笑了。

**Peter Steinberger** `[01:40:51]`: But also, ent- entropic, they fixed it a little bit. Like, Opus used to say, &#8220;You&#8217;re absolutely right all the time,&#8221; and it, it, it today still triggers me. I can&#8217;t hear it anymore. It&#8217;s not even a joke. Uh, I just&#8230; You, this was like the, the meme, right? &#8220;You&#8217;re absolutely right.&#8221;

> **译**：Peter Steinberger：不过还有，Anthropic，他们稍微修复了一下。比如，Opus 以前总是说：“你说的完全对，”而且它，它，它直到今天依然会触动我的神经。我再也听不下去了。这甚至都不是个笑话。呃，我只是……你，这就像是个梗，对吧？“你完全正确。”

**Lex Fridman** `[01:41:09]`: You&#8217;re allergic to sycophancy a little bit.

> **译**：Lex Fridman：你有点对马屁精行为过敏。

**Peter Steinberger** `[01:41:11]`: Yeah. I, I can&#8217;t. Some other comparison is like, Opus is like the coworker that is a little silly sometimes, but it&#8217;s really funny and you keep him around. And Codex is like the, the weirdo in the corner that you don&#8217;t wanna talk to, but is reliable and gets shit done.

> **译**：Peter Steinberger：对。我受不了。另一个对比是，Opus 就像那个有时有点傻里傻气，但真的很搞笑、你会把他留在身边的同事。而 Codex 就像角落里的那个怪胎，你不想跟他说话，但他靠谱而且能把事情搞定。

**Lex Fridman** `[01:41:30]`: Yeah.

> **译**：Lex Fridman：对。

**Peter Steinberger** `[01:41:32]`: Ultimately-

> **译**：Peter Steinberger：归根结底——

**Lex Fridman** `[01:41:36]`: This all feels very accurate.

> **译**：Lex Fridman：这一切都感觉非常准确。

**Peter Steinberger** `[01:41:39]`: I mean, ultimately, if you&#8217;re a skilled driver, you can get good results with any of those latest gen models. Um, I like Codex more because it doesn&#8217;t require so much charade. It will just, it will just read a lot of code by default. Opus, you really have to, like, you have to have plan mode. You have to push it harder to, like, go in these directions because it&#8217;s, it&#8217;s just like, like, &#8220;Yeah, can I go in? Can I go in?&#8221; You know?

> **译**：Peter Steinberger：我的意思是，归根结底，如果你是一个熟练的驾驶员，你用任何这些最新一代的模型都能取得好结果。呃，我更喜欢 Codex，因为它不需要那么多花招。它默认就会阅读大量代码。对于 Opus，你真的必须，比如，你得开启计划模式。你必须更用力地推它往这些方向走，因为它，它只会像这样：“嘿，我能进去吗？我能进去吗？”你知道吗？

**Lex Fridman** `[01:42:08]`: Yeah.

> **译**：Lex Fridman：对。

**Peter Steinberger** `[01:42:08]`: It&#8217;s like, it will just run off very fast, and that&#8217;s a very localized solution. I think it, I think the difference is, is in the post-training. It&#8217;s not like the, the raw model intelligence is so different, but it&#8217;s just&#8230; I think that they just give it, give you different, different goals. And no model, no model is better in, in in every aspect.

> **译**：Peter Steinberger：就像是，它会跑得非常快，而那是一个非常局部的解决方案。我认为，我认为区别在于后训练。并不是说原始模型的智能有那么大不同，但它只是……我认为它们只是给了你不同的目标。而且没有哪个模型在所有方面都是最好的。

**Lex Fridman** `[01:42:29]`: What about the code that it generates? The, the&#8230; In terms of the actual quality of the code, is it basically the same?

> **译**：Lex Fridman：它生成的代码怎么样？那个，那个……就代码的实际质量而言，基本上是一样的吗？

**Peter Steinberger** `[01:42:36]`: If you drive it right, Opus even sometimes can make more elegant solutions, but it requires more skill. It&#8217;s, it&#8217;s harder to have so many sessions in parallel with Cloud Code because it&#8217;s, it&#8217;s more interactive. And I, I think that&#8217;s what a lot of people like, especially if they come from coding themselves. Whereas Codex is much more you have a discussion, and then we&#8217;ll just disappear for 20 minutes. Like, even AMP, they, they now added a deep mode. They finally&#8230; I mocked them, you know. We finally saw the light. And then they had this whole talk about you have to approach it differently, and I think that&#8217;s where, that&#8217;s where people struggle when they just try Codex after trying Cloud Code is that it&#8217;s, it&#8217;s a slightly diff- it&#8217;s, it&#8217;s less interactive.

> **译**：Peter Steinberger：如果你引导得当，Opus 有时甚至能提供更优雅的解决方案，但这需要更多技巧。在 Cloud Code 中同时运行那么多会话比较难，因为它的交互性更强。我认为这也是很多人喜欢的点，尤其是那些本身就有编程背景的人。而 Codex 更偏向于你先进行讨论，然后它就会消失 20 分钟去干活。就像 AMP 一样，他们现在也加入了深度模式。他们终于……你知道的，我之前还嘲笑过他们。我们终于见见光明了。接着他们发表了一整篇演讲，说你必须换一种方式来应对，我认为这就是人们在尝试了 Cloud Code 之后再去尝试 Codex 时感到吃力的地方，因为它的互动性要稍微差一些。

**Peter Steinberger** `[01:43:28]`: It&#8217;s, it&#8217;s like I have quite long discussions sometimes, and then, like, go off. And then, yeah, it doesn&#8217;t matter if it takes 10, 20, 30, 40, 50 minutes or longer, you know? Like, the 6:00 thing was, like, six hours.The latest trend can be very, very persistent until it works. If there&#8217;s a clear solution, like, &#8220;This is, this is what I want at the end, so it works,&#8221; the model will work really hard to really get there. So I think ultimately &#8230; they both need similar time, but on, on, on, on Claude, it- it&#8217;s a little bit more trial and error often. And, and Codex sometimes overthinks. I prefer that. I prefer the dry, the dry version where I have to read less over, over the more interactive nice way.

> **译**：Peter Steinberger：这就好比我有时会进行相当长时间的讨论，然后就走开不管了。然后，是的，花上 10、20、30、40、50 分钟甚至更长时间都无所谓，你知道吗？比如那个 6 点钟的事，花了大约六个小时。最新的趋势是它可以非常非常执着，直到事情成功为止。如果有清晰的解决方案，比如“这就是我最后想要的效果，所以它得能跑通”，模型就会非常努力地去真正达成目标。所以我觉得归根结底……它们俩所需的时间差不多，但在 Claude 上，通常需要更多一点的试错。而 Codex 有时会过度思考。我更喜欢这种。我更喜欢那种需要我阅读更少内容的干练版本，而不是那种互动性更强但很啰嗦的方式。

**Peter Steinberger** `[01:44:27]`: Like, people like that so much though, that OpenAI even added a second mode with like a more pleasant personality. I haven&#8217;t even tried it yet. I, I kinda like the brad.

> **译**：Peter Steinberger：不过人们太喜欢这种互动了，以至于 OpenAI 甚至增加了一个带有更讨喜人格的第二种模式。我甚至还没试过。我，我还是挺喜欢这种直来直去的风格的。

**Lex Fridman** `[01:44:37]`: Mm-hmm.

> **译**：Lex Fridman：嗯哼。

**Peter Steinberger** `[01:44:38]`: Yeah, &#8217;cause it &#8230; I care about efficiency when I build it-

> **译**：Peter Steinberger：对，因为我……当我在构建东西时，我在乎的是效率——

**Lex Fridman** `[01:44:45]`: Right

> **译**：Lex Fridman：没错。

**Peter Steinberger** `[01:44:45]`: &#8230; and I, I have fun in the very act of building. I don&#8217;t need to have fun with my agent who builds. I have fun with my model that &#8230; where I can then test those features.

> **译**：Peter Steinberger：——而且我在构建的这个过程中本身就能获得乐趣。我不需要从那个帮我构建的智能体那里寻找乐趣。我从模型中获得乐趣……在那里我可以去测试那些功能。

**Lex Fridman** `[01:44:57]`: How long does it take for you to adjust, you know, if you switch &#8230; I don&#8217;t know when, when was the last time you switched. But to adjust to the, the feel. &#8216;Cause you kinda talked about like you have to kinda really feel where, where a model is strong, where, like how to navigate, how to prompt it, how &#8230; all that kinda stuff. Like, just by way of advice, &#8217;cause you&#8217;ve been through this journey of just playing with models. How long does it take to get a feel?

> **译**：Lex Fridman：如果你切换模型的话，你需要花多长时间来适应，你知道的……我不知道你上一次切换是什么时候。但要适应那种手感需要多久？因为你之前谈到过，你必须真正去感受模型在哪方面强，如何驾驭它，如何给它写提示词，诸如此类的事情。作为建议，能分享一下吗？因为你经历了这样一段不断把玩模型的旅程。要花多长时间才能培养出这种手感？

**Peter Steinberger** `[01:45:26]`: If, if someone switches, I would give it a week until you actually develop a gut feeling for it.

> **译**：Peter Steinberger：如果有人要切换模型，我会给它一周时间，直到你真正对它培养出一种直觉。

**Lex Fridman** `[01:45:32]`: Yeah.

> **译**：Lex Fridman：对。

**Peter Steinberger** `[01:45:33]`: That&#8217;s &#8230; if you just &#8230; I think some people also make the mistake of they pay 200 for the, the Claude code version, then they pay 20 bucks for the OpenAI version. But if you pay like the, the 20 bucks version, you get the slow version. So your experience would be terrible because you&#8217;re used to this very interactive, very good system. And you switch to something that you have very little experience, then that&#8217;s gonna be very slow. So, I think OpenAI shot themselves a little bit in the foot by making the, the cheap version also slow. I would, I would have at least a small part of the fast preview. Or like, the experience that you get when you pay 200 before degrading to it being slow, because it&#8217;s already slow.

> **译**：Peter Steinberger：那就是……如果你只是……我觉得有些人还会犯这样一个错误：他们花 200 美元买 Claude code 版本，然后花 20 美元买 OpenAI 版本。但如果你花的是那 20 美元的版本，你得到的是慢速版。所以你的体验会非常糟糕，因为你已经习惯了这个互动性极强、非常优秀的系统。而当你切换到一个你几乎没有经验的系统时，那就会非常慢。所以，我觉得 OpenAI 把廉价版也做得很慢，有点搬起石头砸了自己的脚。我至少会保留一小部分快速预览功能，或者说在你降级到慢速版之前体验到的那种待遇，因为它本来就已经很慢了。

**Lex Fridman** `[01:46:23]`: Mm-hmm.

> **译**：Lex Fridman：嗯哼。

**Peter Steinberger** `[01:46:23]`: I mean, they, they made it better. I think it&#8217;s &#8230; And, and they have plans to make it a lot better if the Cerebras stuff is true. But yeah, it&#8217;s a skill. It takes time. Even if you play &#8230; You have a regular guitar and you switch it to an E guitar, you&#8217;re not gonna play well right away. You have to, like, learn how it feels.

> **译**：Peter Steinberger：我是说，他们把这改进了。我觉得它是……而且如果 Cerebras 的那些传闻是真的，他们还计划将其做得更好。但，这确实是一门手艺，需要时间。就算你弹惯了普通吉他，换成电吉他，你也不可能马上就弹得很好。你必须去摸索它的手感。

**Lex Fridman** `[01:46:42]`: The- there&#8217;s also this extra psychological effect that you&#8217;ve spoken about which is hilarious to watch. Which once people, uh &#8230; When the new model comes out, they try that model, they fall in love with it. &#8220;Wow, this is the smartest thing of all time,&#8221; and then they start saying, &#8220;You could just watch the Reddit posts over time,&#8221; start saying that, &#8220;We believe the intelligence of this model has been gradually degrading.&#8221; It, it says something about human nature and just the way our minds work, when it&#8217;s probably most likely the case that the intelligence of the model is not degrading. It&#8217;s in fact you&#8217;re getting used to a good thing.

> **译**：Lex Fridman：还有一个你提到过的额外心理效应，看这个过程真的超级搞笑。一旦人们……当新模型发布时，他们尝试那个模型，然后就爱上了它。“哇，这是史上最聪明的模型，”然后他们开始说——“你可以看着 Reddit 上的帖子随着时间推移的变化”——开始说：“我们相信这个模型的智商正在逐渐退化。”这反映了人类的天性以及我们大脑的工作方式，而实际情况很有可能是模型的智商并没有退化，其实是你自己习惯了好东西。

**Peter Steinberger** `[01:47:22]`: And your project grows, and you&#8217;re adding slop, and you probably don&#8217;t spend enough time to think about refactors. And you&#8217;re making it harder and harder for the agent to work on your slop. And then, and then suddenly, &#8220;Oh, now it&#8217;s hard. Oh no, it&#8217;s not working as well anymore.&#8221; What&#8217;s the motivation for, like, one of those AI companies to actually make their model dumber? Like, at most, it will make it slower if, if the server load&#8217;s too high. But, like, quantizing the model so you have a worse experience, so you go to the competitor?

> **译**：Peter Steinberger：而且你的项目在不断膨胀，你在往里堆砌烂代码（slop），你可能也没有花足够的时间去考虑重构。你让智能体在你的烂代码上工作变得越来越困难。然后，突然之间，“哦，现在变难了。哦不，它不像以前那样好用了。”那些 AI 公司把模型变笨的动机是什么？充其量，如果服务器负载太高，它可能会变慢。但是，把模型量化导致你的体验变差，好让你转投竞争对手？

**Lex Fridman** `[01:47:56]`: Yeah.

> **译**：Lex Fridman：对。

**Peter Steinberger** `[01:47:56]`: That just doesn&#8217;t seem like a very smart move in any way.

> **译**：Peter Steinberger：这在任何方面看起来都不像是一个明智的举动。

## Best AI agent for programming

**Lex Fridman** `[01:47:59]`: What do you think about Claude Code in comparison to Open Claude? So, Claude Code and maybe the Codex coding agent? Do you see them as kind of competitors?

> **译**：Lex Fridman：你觉得 Claude Code 和 Open Claude 相比怎么样？还有 Claude Code 以及也许还有 Codex 编程智能体？你认为它们算是竞争对手吗？

**Peter Steinberger** `[01:48:11]`: I mean, first of all, competitor is fun when it&#8217;s not really a competition.

> **译**：Peter Steinberger：我的意思是，首先，当它其实算不上什么竞争时，讨论竞争才有意思。

**Lex Fridman** `[01:48:16]`: Yeah.

> **译**：Lex Fridman：对。

**Peter Steinberger** `[01:48:16]`: Like, I&#8217;m happy if &#8230; If, if all it did is, like, inspire people to build something new, cool. Um, I still use Codex for the building. I, I know a lot of people use Open Claude to, to build stuff. And I worked hard on it to make that work. And I do smaller stuff with it in terms of code. But, like, if I work hours and hours, I want a big screen, not WhatsApp, you know? So for me, a personal agent is much more about my life. Or like, like a coworker. Like, I give you, like, a GitHub URL. Like, &#8220;Hey, try out this CLI. Does it actually work? What can we learn?&#8221; Blah, blah, blah. But when I&#8217;m deep in, deep in the flow, I want to have multiple, multiple things and it being very, very visible what it, what it does. So it &#8230; I don&#8217;t see it as a competition. It&#8217;s, it&#8217;s different things.

> **译**：Peter Steinberger：比如，我很高兴……如果它所做的全部事情就是激励人们去构建一些新颖、酷炫的东西。嗯，我构建时仍然在使用 Codex。我知道很多人用 Open Claude 来构建东西。为了让它能够工作，我在上面付出了很多努力。在代码方面我会用它做一些较小的任务。但是，如果我要连续工作好几个小时，我想要一个大屏幕，而不是 WhatsApp，你知道吗？所以对我来说，个人智能体更多关乎我的生活，或者说像个同事。比如，我给你一个 GitHub URL：“嘿，试一下这个 CLI。它真的能运行吗？我们能从中学到什么？”等等等等。但当我深度沉浸在心流中时，我希望有多个多样的东西，并且它正在做的事情是非常非常直观可见的。所以它……我不认为这是竞争，它们是不同的东西。

**Lex Fridman** `[01:49:16]`: But do, do you think there&#8217;s a a future where the two kinda combine? Like, your personal agent is also your best developing co-programmer partner?

> **译**：Lex Fridman：但你认为未来这两者会结合在一起吗？比如，你的个人智能体同时也是你最好的开发联合程序员伙伴？

**Peter Steinberger** `[01:49:29]`: Yeah, totally. I think this is where the puck&#8217;s going, that this is gonna be more and more your operating system.

> **译**：Peter Steinberger：是的，完全会。我认为这就是未来的发展方向，它会越来越多地成为你的操作系统。

**Lex Fridman** `[01:49:37]`: The operating system.

> **译**：Lex Fridman：操作系统。

**Peter Steinberger** `[01:49:37]`: And it already &#8230; It&#8217;s so funny. Like I, I added support for sub-agents and also for &#8230;&#8230; um, TTI support, so it could actually run Cloud Coder Codecs.

> **译**：Peter Steinberger：而且它已经……太搞笑了。比如我，我为子智能体添加了支持，还为……嗯，添加了 TTI 支持，所以它实际上可以运行 Cloud Code 或 Codex。

**Lex Fridman** `[01:49:52]`: Mm-hmm.

> **译**：Lex Fridman：嗯哼。

**Peter Steinberger** `[01:49:53]`: And because mine&#8217;s a little bit bossy, it, it, it started it and it, it, it told him, like, &#8220;Who&#8217;s the boss,&#8221; basically. And it was like, &#8220;Ah, Codex is obeying me.&#8221;

> **译**：Peter Steinberger：因为我的（AI）有点专横，它，它，它启动了，然后它，它，它告诉他，基本上就是“谁才是老大”。然后就像是：“啊，Codex 在听我的话。”

**Lex Fridman** `[01:50:05]`: Oh, this is a power struggle.

> **译**：Lex Fridman：哦，这是一场权力斗争。

**Peter Steinberger** `[01:50:06]`: And also the current interface is probably not the final form. Like, if you think more globally, we are, we copied Google for agents. You have, like, a prompt, and, and then you have a chat interface. That, to me, very much feels like when we first created television and then people recorded radio shows on television and you saw that on TV.

> **译**：Peter Steinberger：而且目前的界面可能也不是它的最终形态。如果我们作更宏观的思考，我们其实是照搬了谷歌那一套来做智能体。你有一个提示词，然后你有一个聊天界面。在我看来，这非常像我们刚发明电视时，人们把广播节目记录下来并在电视上播放的那种感觉。

**Lex Fridman** `[01:50:39]`: Mm-hmm.

> **译**：Lex Fridman：嗯哼。

**Peter Steinberger** `[01:50:39]`: I think there is, there&#8217;s n- there&#8217;s better ways how we eventually will communicate with models, and we are still very early in this, how will it even work phase. So, it will eventually converge and we will also figure out whole different ways how to work with those things.

> **译**：Peter Steinberger：我认为，我们最终与模型沟通的方式还会有更好的途径，而我们目前还处于“这究竟该如何运作”的极早期阶段。所以，它最终会汇聚融合，我们也将摸索出与这些事物协作的完全不同的全新方式。

**Lex Fridman** `[01:51:05]`: One of the other components of workflow is operating system. So I told you offline that for the first time in my life, I&#8217;m expanding my sort of realm of exploration to the to the Apple ecosystem, to Macs, iPhone and so on. For most of my life I&#8217;ve been a Linux, Windows and WSL1, WSL2 person, which I think are all wonderful, but I&#8230; expanding to also trying Mac. Because it&#8217;s another way of building and it&#8217;s also a way of building that a large part of the community currently that&#8217;s utilizing LMS and agents is using, so. And that&#8217;s the reason I&#8217;m expanding to it. But is there something to be said about the different operating systems here? We should say that OpenClaw supported across operating systems.

> **译**：Lex Fridman：工作流的另一个组成部分是操作系统。所以我之前在线下跟你说过，我有生以来第一次将我的探索领域扩展到了苹果生态系统、Mac、iPhone 等等。在我大半生里，我一直是个 Linux、Windows 以及 WSL1、WSL2 用户，我认为这些都很棒，但我……也在扩展尝试 Mac。因为这是另一种构建方式，而且也是当前很大一部分正在使用大语言模型和智能体的社区所采用的构建方式，所以这就是我涉足它的原因。不过，关于这里不同的操作系统，有没有什么值得说道的？我们应该说 OpenClaw 是跨操作系统支持的。

**Peter Steinberger** `[01:51:56]`: Yeah.

> **译**：Peter Steinberger：是的。

**Lex Fridman** `[01:51:57]`: I saw WSL2 recommended, side windows for certain o- operations, but then Windows, Linux macOS are obviously supported.

> **译**：Lex Fridman：我看到有人推荐 WSL2，在某些操作中可以使用 Windows 的子系统，不过 Windows、Linux 和 macOS 显然都是支持的。

**Peter Steinberger** `[01:52:07]`: Yeah, it should even work natively in Windows. I just didn&#8217;t have enough time to properly test it. And you know, like, the last 90% of software always easier than the first 90%, so I&#8217;m sure there&#8217;s some dragons left that will eventually nail out. My road was, for a long time, Windows, just because I grew up with that, then I switched and had a long phase with Linux, built my own kernels and everything, and then I went to university and I, I had my, my hacky Linux thing, and saw this white MacBook, and I just thought this is a thing of beauty, the white plastic one. And then I converted to Mac &#8217;cause mostly w- I was, I was sick that audio wouldn&#8217;t work on Skype and all the other issues that, that Linux had for a long time.

> **译**：Peter Steinberger：对，它甚至应该能在 Windows 上原生运行。我只是没有足够的时间去好好测试它。你知道的，软件最后那 90% 的工作总是比前 90% 更容易，所以我确信还有一些“恶龙”留待以后去解决。我的经历是，很长一段时间我都用 Windows，只是因为我从小接触它；然后我切换了，经历了一个很长的 Linux 阶段，自己构建内核以及各种东西；再后来我上了大学，我搞了那种东拼西凑的 Linux 系统，然后看到了那台白色 MacBook，我当时就觉得这简直是一件艺术品，那个白色的塑料外壳。后来我转投 Mac，主要是因为……我受够了 Linux 长期以来在 Skype 等应用上音频无法工作以及所有其他各种问题。

**Peter Steinberger** `[01:53:01]`: And then I just stuck with it and then I dug into iOS, which required macOS anyhow, so it was never a question. I think Apple lost a little bit of its lead in terms of native. It used to be&#8230; Native apps used to be so much better, and especially in the Mac, there&#8217;s more people that build software with love. On, on Windows, it, it&#8230; Windows has much more and, like, function wise, there&#8217;s just more, period. But a lot of it felt more functional and less done with love. Um, I mean, Mac always, like, attracted more designers and people I felt&#8230;

> **译**：Peter Steinberger：然后我就一直坚持用 Mac，接着又深入研究了 iOS，无论如何这都需要 macOS，所以这根本不成问题。我认为苹果在原生应用方面有点失去了领先地位。过去……原生应用曾经要好得多，尤其是在 Mac 上，有更多的人带着热爱去构建软件。而在 Windows 上，它……Windows 的功能要多得多，硬要说的话，单论功能就是更多。但其中很多感觉更偏向功能性，而少了一些热爱。嗯……我的意思是，Mac 总是能吸引更多的设计师和那些我认为……

**Peter Steinberger** `[01:53:50]`: Even though, like, often it has less features, it, it had more delight-

> **译**：Peter Steinberger：尽管它往往功能更少，但它却拥有更多的愉悦感……

**Lex Fridman** `[01:53:54]`: Mm-hmm

> **译**：Lex Fridman：嗯哼。

**Peter Steinberger** `[01:53:55]`: &#8230; And playfulness. So I always valued that. But in the last few years, many times I actually prefer&#8230; Oh God, people are gonna roast me for that, but I prefer Electron apps because they work and native apps often, especially if it&#8217;s, like, a web service is a native app, are lacking features. I mean, not saying it couldn&#8217;t be done, it&#8217;s more like a, a focus thing that, like, for many, many companies, native was not that big of a priority. But if they build an Electron app, it, it&#8217;s the only app, so it is a priority and there&#8217;s a lot more code sharing possible. And I, I build a lot of native Mac apps. I love it. I, I can, I can help myself. Like, I love crafting little Mac, Mac menu bar tools. Like I built one to, to monitor your Codex use.

> **译**：Peter Steinberger：……和趣味性。所以我一直很珍视这一点。但在过去几年里，很多时候我其实更倾向于……天哪，人们要为此把我喷成筛子了，但我更喜欢 Electron 应用，因为它们能正常工作，而原生应用往往缺乏功能，尤其是当它是一个网页服务的原生应用时。我的意思是，这并不是说它做不到，这更多是一个专注度的问题，对许多公司而言，原生应用并不是那么高的优先级。但如果他们构建了一个 Electron 应用，这就是唯一的应用，所以它成了优先级，并且有更多的代码复用可能。而且我……我构建过很多原生的 Mac 应用。我太喜欢了，我……我控制不住自己。比如，我喜欢打造一些小巧的 Mac 菜单栏工具。我做了一个用来监控 Codex 使用情况的工具。

**Peter Steinberger** `[01:54:58]`: I built one I call Trimmy, that&#8217;s specifically for agentic use. When you, when you select text that goes over multiple lines it would remove the new line so you could actually paste it to the terminal. That was, again like, this is annoying me and after the, the 20th time of it is annoying me, I just built it. There is a cool Mac app for OpenClaw that I don&#8217;t think many people discovered yet, also because it, it still needs some love. It feels a little bit too much like the Hummer car right now because I, I just experiment a lot with it. It, it likes to polish.

> **译**：Peter Steinberger：我做过一个叫做 Trimmy 的工具，是专门为智能体使用场景设计的。当你选中的文本跨越多行时，它会移除换行符，这样你就可以直接把它粘贴到终端里。这又是那种……这让我很烦恼，在被它烦了第 20 次之后，我就自己把它做出来了。有一个很酷的、专为 OpenClaw 设计的 Mac 应用，我觉得很多人还没发现，这也因为它还需要一些打磨。它现在感觉有点太像悍马汽车了，因为我只是在它上面做了很多实验。它还需要精雕细琢。

**Lex Fridman** `[01:55:32]`: So you still&#8230; I mean, you still love it. You still, you still love adding to the delight of that operating system.

> **译**：Lex Fridman：所以你依然……我的意思是，你依然爱它。你依然，依然喜欢为那个操作系统的愉悦感添砖加瓦。

**Peter Steinberger** `[01:55:37]`: Yeah, but then you realize&#8230; Like, I also built one, for example, for GitHub. And then the&#8230; If you use SwiftUI, like the latest and greatest at Apple, and took them forever to build something to show an image from the web. Now we have async, async image, but&#8230;&#8230; I added support for it and then some images would just not show up or, like, be very slow. And I had a discussion with Codex like, &#8220;Hey, why is there a bug?&#8221; And even Codex said like, &#8220;Yeah, there&#8217;s this ASIC image but it&#8217;s really more for experimenting and it should not be used in production.&#8221; But that&#8217;s Apple&#8217;s answer to, like, showing images from the web. This shouldn&#8217;t be so hard, you know.

> **译**：Peter Steinberger：对，但随后你会意识到……比如，我也为 GitHub 做过一个工具。然后……如果你使用 SwiftUI —— 苹果最新、最棒的技术，他们花了极长的时间才造出一个用来展示网页图像的功能。现在我们有了异步图像 async image，但是……我添加了对它的支持，然后有些图像就是无法显示，或者显示得非常慢。我跟 Codex 讨论过：“嘿，为什么这里有 Bug？” 甚至连 Codex 都说：“对啊，有这个异步图像，但它其实更适合做实验，不应该用于生产环境。” 但这就是苹果针对“如何展示网页图像”给出的回答。这本不该这么难，你知道的。

**Lex Fridman** `[01:56:19]`: Yeah.

> **译**：Lex Fridman：对。

**Peter Steinberger** `[01:56:19]`: This is like&#8230; This is like insane. Like, how am I in, in, in 2026 and my agent tell me, &#8220;Don&#8217;t use the stuff Apple built because it&#8217;s, it&#8217;s&#8230; It&#8217;s&#8230; Yeah, it- it&#8217;s there but it&#8217;s not good.&#8221; And like this is now in the weeds. This is&#8230; To me this is like&#8230; They had so much head start and so much love, and they kind of just like blundered it and didn&#8217;t, didn&#8217;t evolve it as much as they should.

> **译**：Peter Steinberger：这简直是……这简直太疯狂了。怎么回事，我都身处 2026 年了，我的智能体却告诉我：“别用苹果构建的那些东西，因为它们……它们……它们虽然在那儿，但并不好用。” 这就陷入到琐碎的细节里去了。对我来说，这就像是……他们曾拥有如此巨大的领先优势和如此多的热爱，而他们却把这一切给搞砸了，并没有像他们本该做的那样去不断演进。

**Lex Fridman** `[01:56:50]`: But also, there&#8217;s just the practical reality. If you look at Silicon Valley, most of the developer world that&#8217;s kind of playing with LMS and Agentic AI, they&#8217;re all using Apple products. And then, at the same time, Apple is not really, like, leaning on that. Like they&#8217;re not&#8230; They&#8217;re not opening up and playing and working together and like, yes.

> **译**：Lex Fridman：不过话说回来，这也有一个现实情况。如果你看看硅谷，整个开发者世界里那些正在摆弄大语言模型和智能体 AI 的人，几乎全都在使用苹果的产品。然而与此同时，苹果却并没有真正……倚重这一点。比如他们并没有……他们没有敞开胸怀去进行互动、合作，是的。

**Peter Steinberger** `[01:57:12]`: Isn&#8217;t, isn&#8217;t it funny how they completely blunder AI, and yet everybody&#8217;s buying Mac Minis?

> **译**：Peter Steinberger：难道不觉得滑稽吗？他们把 AI 搞得一塌糊涂，然而每个人却都在买 Mac Mini？

**Lex Fridman** `[01:57:19]`: How&#8230; What&#8230; Does that even make sense? You&#8217;re, you&#8217;re, you&#8217;re quite possibly the world&#8217;s greatest Mac salesman of all time.

> **译**：Lex Fridman：怎么……什么……这到底说得通吗？你……你很有可能是全世界有史以来最伟大的 Mac 推销员。

**Peter Steinberger** `[01:57:29]`: No, you don&#8217;t need a Mac Mini to install OpenClaw. You can install it on the web. There&#8217;s, there&#8217;s a concept called nodes, so you can like make your computer a node and it will do the same. There is something said for running it on separate hardware. That right now is useful. There is&#8230; There&#8217;s a big argument for the browser. You know, I, I built some Agentic browser use in there. And, I mean, it&#8217;s basically Playwright with a bunch of extras to make it easier for agents.

> **译**：不，你不需要 Mac Mini 来安装 OpenClaw。你可以在网页端安装。有一个叫作节点的概念，你可以把你的电脑变成一个节点，它就能起到同样的作用。不过，在独立硬件上运行它确实有它的道理，目前这很有用。关于浏览器，有一个很大的争论，你知道的，我在里面构建了一些智能体浏览器的用法，我的意思是，它基本上就是 Playwright 加上一堆让智能体更轻松的附加功能。

**Lex Fridman** `[01:58:06]`: Playwright is a library that controls the browser.

> **译**：Playwright 是一个控制浏览器的库。

**Peter Steinberger** `[01:58:08]`: Yeah.

> **译**：对。

**Lex Fridman** `[01:58:08]`: It&#8217;s really nice, easy to use.

> **译**：它真的很棒，而且很容易使用。

**Peter Steinberger** `[01:58:09]`: And our internet is slowly closing down. Like, there, there&#8217;s a whole movement to make it harder for agents to use. So if you do the same in a data center and websites detect that it&#8217;s an IP from a data center, the website might just block you or it make it really hard or put a lot of captures in the, in the way of the agent. I mean, agents are quite good at happily clicking, &#8220;I&#8217;m not a robot.&#8221;

> **译**：而我们的互联网正在慢慢关闭。比如说，现在有一整场运动旨在让智能体更难使用。所以如果你在数据中心里做同样的事情，而网站检测到这是一个来自数据中心的 IP，网站可能就会直接屏蔽你，或者让事情变得非常困难，或者在智能体的路上设置大量的验证码。我的意思是，智能体非常擅长开心地点击“我不是机器人”。

**Lex Fridman** `[01:58:33]`: Yeah.

> **译**：对。

**Peter Steinberger** `[01:58:33]`: But having that on a residential IP makes a lot of things simpler. So there&#8217;s ways. Yeah. But it really does not need to be a Mac. It can&#8230; It can be any old hardware. I always say, like, maybe use the&#8230; Use the opportunity to get yourself a new MacBook or whatever computer you use and use the old one as your server instead of buying a standalone Mac Mini. But then there&#8217;s, again, there&#8217;s a lot of very cute things people build with Mac Minis that I like.

> **译**：但把它放在住宅 IP 上会让很多事情变得更简单。所以有各种方法。是的。但它真的不需要是一台 Mac。它可以是……它可以是任何旧硬件。我总是说，也许可以借此机会给自己买个新的 MacBook 或你用的任何电脑，然后把旧电脑当成服务器，而不是去买一台独立的 Mac Mini。不过话说回来，人们用 Mac Mini 构建了很多非常可爱的东西，我也挺喜欢的。

**Lex Fridman** `[01:59:08]`: Yeah.

> **译**：对。

**Peter Steinberger** `[01:59:08]`: And no, I don&#8217;t get commission from Apple. They didn&#8217;t really communicate much.

> **译**：还有，不，我没有从苹果那里拿回扣。他们其实没怎么沟通。

**Lex Fridman** `[01:59:16]`: It&#8217;s sad. It&#8217;s sad. Can you actually speak to what it takes to get started with OpenClaw? There&#8217;s&#8230; I mean, there&#8217;s a lot of people&#8230; What is it? Somebody tweeted at you, &#8220;Peter, make OpenClaw easy to set up for everyday people. 99.9% of people can&#8217;t access to OpenClaw and have their own lobster because of their technical difficulties in getting it set up. Make OpenClaw accessible to everyone, please.&#8221; And you replied, &#8220;Working on that.&#8221; From my perspective, it seems there- there&#8217;s a bunch of different options and it&#8217;s already quite straightforward, but I suppose that&#8217;s if you have some developer background.

> **译**：这真让人难过。这真让人难过。你能谈谈上手 OpenClaw 需要做些什么吗？有很多……我的意思是，有很多人……这是什么？有人在推特上@你：“彼得，请让 OpenClaw 的设置对普通人来说变得简单。由于技术设置上的困难，99.9% 的人无法接触到 OpenClaw 并拥有他们自己的龙虾。请让每个人都能使用 OpenClaw。”而你回复说：“正在努力。”从我的角度来看，似乎有……有各种不同的选项，而且它已经相当简单了，不过我想那是建立在你有一定开发背景的基础上的。

**Peter Steinberger** `[01:59:50]`: I mean, right now you have to paste in one liner into the terminal.

> **译**：我的意思是，现在你必须在终端里粘贴一行命令。

**Lex Fridman** `[01:59:53]`: Right.

> **译**：没错。

**Peter Steinberger** `[01:59:54]`: And there&#8217;s also an app. The app kind of does that for you, but there should be a Windows app. The app needs to be easier and more loved. The configuration should potentially be web-based or in the app. And I started working on that, but honestly right now I want to focus on security aspects. And, and once I&#8217;m confident that this is at a level that I can recommend my mom, then I&#8217;m going to make it simpler. Like I&#8230;

> **译**：而且还有一个应用程序。这个应用程序在某种程度上会为你完成这些，但应该还要有一个 Windows 应用程序。这个应用程序需要更简单、更受喜爱。配置可能应该基于网页端或者在应用内。我开始着手处理这事了，但老实说，现在我想专注于安全方面。而且，一旦我有信心达到可以向我妈妈推荐的水平，我就会把它简化。就像我……

**Peter Steinberger** `[02:00:27]`: Right now-

> **译**：现在——

**Lex Fridman** `[02:00:28]`: You want to make it harder so that it doesn&#8217;t scale as fast as it&#8217;s scaling.

> **译**：你是想把它弄得更难一点，这样它的扩展速度就不会像现在这么快了。

**Peter Steinberger** `[02:00:32]`: Yeah, it would be nice if it wouldn&#8217;t&#8230; I mean, that&#8217;s, like, hard to say, right? But if the growth would be a little slower, that would be helpful because people are expecting inhuman things from a single human being. And yes, I have some contributors, but also that whole machinery I started a week ago so that needs more time to figure out. And, and not everyone has all day to work on that.

> **译**：对，如果它不会……我的意思是，这挺难说的，对吧？但如果增长速度能慢一点，那会有所帮助，因为人们对一个单枪匹马的人期望一些非人类能做到的事情。是的，我有一些贡献者，但整个机器我也是一周前才启动的，所以还需要更多时间去摸索。而且，并不是每个人都有整天的时间来做这个。

**Lex Fridman** `[02:01:00]`: There&#8217;s some beginners listening to this, programming beginners. What advice would you give to them about, let&#8217;s say, joining the Agentic AI revolution?

> **译**：有些初学者正在听这个，也就是编程初学者。对于他们加入智能体 AI 革命，你有什么建议？

**Peter Steinberger** `[02:01:12]`: Play. Playing is the best&#8230; The best way to learn. If you wanna&#8230; I&#8217;m sure if you&#8230; If you are like a little bit of builder, you have an idea in your head that you want to build, just build that, or like, give it a try. It doesn&#8217;t need to be perfect. I built a whole bunch of stuff that I don&#8217;t use. It doesn&#8217;t matter. Like, it&#8217;s the journey.

> **译**：玩。玩耍是最好的……是最好的学习方式。如果你想……我确信如果你稍微有点极客精神，你脑海里就会有一个想要构建的想法，那就直接去构建它，或者去尝试一下。它不需要是完美的。我构建了一大堆我根本不用东西。没关系。这就是旅程。

**Lex Fridman** `[02:01:31]`: Mm-hmm.

> **译**：嗯哼。

**Peter Steinberger** `[02:01:31]`: You know? Like the philosophical way, that the end doesn&#8217;t matter, the journey matters. Have fun.

> **译**：你知道吗？就像哲学层面的那样，终点并不重要，旅程才重要。玩得开心。

**Lex Fridman** `[02:01:37]`: Mm-hmm.

> **译**：嗯哼。

**Peter Steinberger** `[02:01:37]`: My God, like those things&#8230; I&#8230; I don&#8217;t think I ever had so much fun building things because I can focus on the hard parts now. A lot of coding, I always thought I liked coding, but really I like building.

> **译**：天哪，像这些事情……我……我觉得我从来没有像现在这样在构建东西时获得如此多的乐趣，因为我现在可以专注于困难的部分了。以前有很多编程，我总以为我喜欢编程，但实际上我喜欢的是构建。

**Lex Fridman** `[02:01:50]`: Yeah.

> **译**：对。

**Peter Steinberger** `[02:01:50]`: And&#8230; And whenever you don&#8217;t understand something, just ask. You have an infinitely patient answering machine&#8230;. that y- can explain you anything at any level of complexity. Sometimes, that&#8217;s like one time I asked, &#8220;Hey explain to me like I&#8217;m- I&#8217;m eight years old,&#8221; and it started giving me a story with crayons and stuff. And I&#8217;m like, &#8220;No, not like that.&#8221; Like, I&#8217;m okay- &#8230; up- up the age a little bit, you know? I&#8217;m like, I&#8217;m not an actual child, it&#8217;s just, I just need a simpler language for like a- a- a- a- a tricky database concept that I didn&#8217;t grok in the first- first time. But, you know, just, you can just ask things. Like, you- there&#8217;s like&#8230; It used to be that I had to go on Stack Overflow or ha- ask on Twitter, and then maybe two days later I get a response.

> **译**：而且……每当你有什么不懂的地方，尽管问。你拥有一个拥有无限耐心的应答机……它可以向你解释任何复杂度水平的任何事情。有时候，就像有一次我问：“嘿，像我八岁大一样向我解释”，然后它就开始给我讲一个带有蜡笔之类东西的故事。我说：“不，不要那样。”就像，我好吧——……稍微把年龄提高一点，你知道吗？我说，我不是真正的儿童，只是，我只是需要用更简单的语言来理解一个——一个——一个——一个——一个棘手的数据库概念，我第一次没有完全领会。但是，你知道的，你尽管问就行了。就像，你——曾经……以前我必须去 Stack Overflow 或者在 Twitter 上发问，然后可能要过两天才能得到回复。

**Peter Steinberger** `[02:02:37]`: Or I had to try for hours. And now you- you can just ask stuff. It- I mean, it&#8217;s never&#8230; You have, like, your own teacher. You know that there&#8217;s like statistics, y- you can learn faster if you have your own teacher. The- it&#8217;s like you have this infinitely patient machine. Ask it.

> **译**：或者我得花上好几个小时去尝试。而现在你可以直接提问了。这——我的意思是，从来没有过……你拥有了自己的老师。你知道有统计数据表明，如果你有自己的老师，你就能学得更快。这就好像你拥有了一台拥有无限耐心的机器。问它吧。

**Lex Fridman** `[02:02:53]`: But what would you say? So use&#8230; What&#8217;s the easiest way to play? So maybe Open Claw is a nice way to play so you can then set- set everything up and then you could chat with it.

> **译**：那你觉得呢？所以用……最简单的玩的方法是什么？所以也许 Open Claw 是一个很好的玩的方法，这样你就可以设置好一切，然后你就可以和它聊天了。

**Peter Steinberger** `[02:03:03]`: You can also just experiment with it and, like, modify it. Ask your agent. I mean, there is infinite ways how it can be made better. Play around, make it better.

> **译**：你也可以直接尝试并对其进行修改。去问你的智能体。我的意思是，有无数种方法可以把它变得更好。尽情玩耍，让它变得更好。

**Lex Fridman** `[02:03:18]`: Mm-hmm.

> **译**：嗯哼。

**Peter Steinberger** `[02:03:19]`: More general, if you- if you&#8217;re a beginner and you actually wanna learn how to build software really fast, get involved in open source. Doesn&#8217;t need to be my project. In fact, maybe don&#8217;t use my project because my- my backlog is very large, but I learned so much from open source. Just like, like, be- be humble. Don&#8217;t- maybe don&#8217;t send a pull request right away. But there&#8217;s many other ways you can help out. There&#8217;s many ways you can just learn by just reading code. By- by being on Discord or wherever people are, and just, like, understanding how things are built. I don&#8217;t know, like Mitchell Hashimoto builds Ghostly, the terminal, and he has a really good community where there&#8217;s so many other projects. Like, pick something that you find interesting and get involved.

> **译**：Peter Steinberger：更广泛地说，如果你是个初学者，实际上想学如何快速构建软件，那就去参与开源项目。倒不一定非得是我的项目；事实上，也许别用我的项目，因为我的待办事项列表非常长。但我从开源中学到了太多东西。就像——保持谦逊，也许不要马上提交 Pull Request，但你可以通过很多其他方式帮忙。你可以通过阅读代码来学习，通过泡在 Discord 或人们聚集的地方，去理解事物是如何构建的。比如说，Mitchell Hashimoto 构建了终端工具 Ghostly，他有一个非常棒的社区，里面还有很多其他项目。挑一个你感兴趣的项目，参与进去。

**Lex Fridman** `[02:04:15]`: Do you recommend that people that don&#8217;t know how to program or don&#8217;t really know how to program learn to program also? So when you you can get quite far right now by just using natural language, right? Do you s- still see a lot of value in reading the code, understanding the code, and then being able to write a little bit of code from scratch?

> **译**：Lex Fridman：你是否建议那些不会编程或对编程不太了解的人也去学编程呢？毕竟现在光靠自然语言就能走得很远了，对吧？你觉得阅读代码、理解代码以及自己从头写一点代码，依然有很大价值吗？

**Peter Steinberger** `[02:04:38]`: It definitely helps.

> **译**：Peter Steinberger：这绝对有帮助。

**Lex Fridman** `[02:04:39]`: It&#8217;s hard for you to answer that-

> **译**：Lex Fridman：你可能很难回答这个——

**Peter Steinberger** `[02:04:41]`: Yeah

> **译**：Peter Steinberger：对。

**Lex Fridman** `[02:04:42]`: &#8230; because you don&#8217;t know what it&#8217;s like to do any of this without knowing the base knowledge. Like, you might take for granted just how much intuition you have about the programming world having programmed so much, right?

> **译**：Lex Fridman：……因为你不知道在不具备基础知识的情况下做这些是什么感觉。比如，你可能把长期编程所积累的对编程世界的直觉视为理所当然，对吧？

**Peter Steinberger** `[02:04:54]`: There&#8217;s people that are high agency and very curious, and they get very far even though they have no deep understanding how software works just because they ask questions and questions and- and- and-

> **译**：Peter Steinberger：有些人主动性极高、好奇心极强，尽管他们对软件运作原理没有深厚理解，也能走得很远，仅仅因为他们不断地提问、提问、再提问——

**Lex Fridman** `[02:05:08]`: Mm-hmm

> **译**：Lex Fridman：嗯哼。

**Peter Steinberger** `[02:05:08]`: &#8230; and agents are infinitely patient. Like, part of what I did this year is I went to a lot of iOS conferences because that&#8217;s my background and just told people, &#8220;Don&#8217;t consi- don&#8217;t see yourself as an iOS engineer anymore.&#8221; Like, &#8220;You need to change your mindset. You&#8217;re a builder.&#8221; And you can take a lot of the knowledge how to build software into new domains and all of the- the more fine-grain details, agents can help. You don&#8217;t have to know how to splice an array or what the- what the correct template syntax is or whatever, but you can use all your- your general knowledge and that makes it much easier to move from one galaxy, one tech galaxy into another. And oftentimes, there&#8217;s languages that make more or less sense depending on what you build, right?

> **译**：Peter Steinberger：——而智能体是有无限耐心的。我今年做的事情之一，就是去了很多 iOS 会议，因为那是我的背景，我告诉大家：“不要再把自己当成 iOS 工程师了。”我说：“你需要转变心态。你是一个构建者。”你可以把许多构建软件的知识带到新的领域中去，而那些更细颗粒度的细节，智能体可以帮忙。你不需要知道如何拼接数组、正确的模板语法是什么或者诸如此类的事情，你可以利用你所有的通用知识，这使得从一个星系、一个技术星系跃迁到另一个技术星系变得容易得多。通常情况下，根据你构建的东西，有些语言会显得更有意义或更无意义，对吧？

**Peter Steinberger** `[02:05:58]`: So for example, when I build simple CLIs, I like Go. I actually don&#8217;t like Go. I don&#8217;t like the syntax of Go. I didn&#8217;t even consider the language. But the ecosystem is great, it works great with agents. It is garbage collected. It&#8217;s not the highest performing one, but it&#8217;s very fast. And for those type of- of CLIs that I build, Go is- is a really good choice. So I- I use a language I&#8217;m not even a fan of for&#8230; That&#8217;s my main to-go thing for- for CLIs.

> **译**：Peter Steinberger：所以举个例子，当我构建简单的命令行工具（CLI）时，我喜欢用 Go。其实我并不喜欢 Go，我也不喜欢 Go 的语法，我甚至原本没考虑过这门语言。但它的生态系统太棒了，和智能体配合得很好。它有垃圾回收机制。虽然它不是性能最高的，但它非常快。对于我构建的那类命令行工具来说，Go 是一个非常好的选择。所以我用了一门我甚至都不是粉丝的语言来……这是我做命令行工具的首选。

**Lex Fridman** `[02:06:29]`: Isn&#8217;t that fascinating that here&#8217;s a programming language you would&#8217;ve never used if you had to write it from scratch and now you&#8217;re using because LMs are good at generating it and it has some of the characteristics that makes it resilient, like garbage collected?

> **译**：Lex Fridman：这不是很奇妙吗？这是一门如果你必须从头写的话永远不会用的编程语言，而现在你却在用它，因为大语言模型擅长生成它，而且它具备一些使其具有强健性的特性，比如垃圾回收？

**Peter Steinberger** `[02:06:44]`: Because everything&#8217;s weird in this new world and that just makes the most sense.

> **译**：Peter Steinberger：因为在这个新世界里一切都很诡异，而这正是最合理的选择。

**Lex Fridman** `[02:06:48]`: What&#8217;s the best Ridiculous question. What&#8217;s the best programming language for the AI- AI agentic world? Is it JavaScript, TypeScript?

> **译**：Lex Fridman：这是一个荒谬的问题。对于人工智能、AI 智能体世界来说，最好的编程语言是什么？是 JavaScript 还是 TypeScript？

**Peter Steinberger** `[02:06:54]`: TypeScript is really good. Sometimes the types can get really confusing and the ecosystem is- is a jungle. So for- for web stuff it&#8217;s good. I wouldn&#8217;t build everything in it.

> **译**：Peter Steinberger：TypeScript 非常棒。有时候类型会变得非常混乱，其生态系统简直就是个丛林。所以对于网页相关的东西它很好，但我不会用它来构建所有东西。

**Lex Fridman** `[02:07:15]`: Don&#8217;t you think we&#8217;re moving there? Like, that everything will eventually be written- eventually is written in JavaScript and it-

> **译**：Lex Fridman：难道你不认为我们正在朝那个方向发展吗？比如，最终一切都会被编写——最终一切都是用 JavaScript 编写的，并且它——

**Peter Steinberger** `[02:07:22]`: The birth and death of JavaScript and we are living through it in real time.

> **译**：Peter Steinberger：JavaScript 的诞生与死亡，我们正在实时经历它。

**Lex Fridman** `[02:07:26]`: Like, what does programming look like in 20 years? Right? In 30 years? In 40 years? What do programs and apps look like?

> **译**：Lex Fridman：比如，20 年后的编程是什么样的？30 年后呢？40 年后呢？程序和应用会是什么样子？

**Peter Steinberger** `[02:07:32]`: You can even ask a question like, do we need a- a programming language that&#8217;s made for agents? Because all of those languages are made for humans. So how- what would that look like? Um, I think there&#8217;s a- there&#8217;s whole bunch of interesting questions that we&#8217;ll discover. And also how because everything is now world knowledge, how it in many ways, things will stagnate &#8217;cause if you build something new and the agent has no idea that&#8217;s gonna be much harder to use than something that&#8217;s already there. Um&#8230;&#8230; of when I build Mac apps, I build them in, in Swift and SwiftUI, mm, partly because I like pain, partly because it&#8230; the, the deepest level of system integration, I can only get through there.

> **译**：Peter Steinberger：你甚至可以提出这样一个问题：我们需要一门专为智能体打造的编程语言吗？因为所有这些现有的语言都是为人类打造的。那么那种语言会是什么样子？嗯，我认为有一大堆有趣的问题等待我们去发掘。而且由于现在一切都是世界知识，在许多方面，事物将会停滞不前，因为如果你构建了一些新东西，而智能体对此一无所知，那么它就会比那些已经存在的东西难用得多。嗯……当我构建 Mac 应用时，我用 Swift 和 SwiftUI 来构建，嗯，一部分是因为我喜欢受虐，一部分是因为……最深层的系统集成，我只能通过那里实现。

**Peter Steinberger** `[02:08:18]`: And you clearly feel a difference if you click on an electron app and it loads a web view in the menu. It&#8217;s just not the same. Sometimes I just also try new languages just to, like, get a feel for them.

> **译**：Peter Steinberger：当你点击一个 Electron 应用，看到它在菜单中加载一个网页视图时，你显然能感觉到差异。它就是不一样。有时我也只是尝试新的语言，为了……去感受一下它们。

**Lex Fridman** `[02:08:32]`: Like Zig?

> **译**：Lex Fridman：比如 Zig？

**Peter Steinberger** `[02:08:33]`: Yeah. If it&#8217;s something that&#8230; where I care about performance a lot then it&#8217;s, it&#8217;s a really interesting language. And it&#8230; like agents got so much better over the last six months from not really good to totally valid choice. Just still a, a very young ecosystem. And most of the time you actually care about ecosystem, right? So, so if you build something that does inference or goes into whole running model direction, Python, very good.

> **译**：Peter Steinberger：对。如果是我非常关切性能的场景，那它就是一门非常有趣的语言。而且它……智能体在过去六个月里进步太大了，从不太行变成了完全可选的方案。只不过它依然是一个非常年轻的生态系统。大多数时候，你其实更关心生态系统，对吧？所以，如果你构建的东西涉及推理或者走向整个运行模型的方向，Python 非常好。

**Lex Fridman** `[02:09:06]`: Mm-hmm.

> **译**：Lex Fridman：嗯哼。

**Peter Steinberger** `[02:09:07]`: But then if I build stuff in Python and I want a story where I can also deploy it on Windows, not a good choice.

> **译**：Peter Steinberger：但如果我用 Python 构建东西，又希望能够同时部署到 Windows 上，那就不是个好选择了。

**Lex Fridman** `[02:09:13]`: Mm-hmm.

> **译**：Lex Fridman：嗯哼。

**Peter Steinberger** `[02:09:13]`: Sometimes I, I found projects that kinda did 90% of what I wanted but were in Python, and I wanted them&#8230; I wanted an easy Windows story. Okay, just rewrite it in Go. But then if you go towards multiple, multiple threads and a lot more performance, Rust is a really good choice. There&#8217;s no&#8230; there&#8217;s just no single answer, and it&#8217;s also the beauty of it. Like, it&#8217;s fun.

> **译**：Peter Steinberger：有时候，我发现有些项目能完成我 90% 的需求，但它们是用 Python 写的，而我想要……我想要一个对 Windows 友好的方案。好吧，那就用 Go 重写一遍。但如果你走向多线程和更高的性能，Rust 是一个非常好的选择。没有……根本没有唯一的答案，这也是它的美妙之处。这很有趣。

**Peter Steinberger** `[02:09:37]`: And now it doesn&#8217;t matter anymore, you can just literally pick the language that has the, the most fitting characteristics and ecosystem-

> **译**：Peter Steinberger：而现在这已经不重要了，你完全可以挑选具备最契合特性和生态系统的语言——

**Lex Fridman** `[02:09:45]`: Mm-hmm

> **译**：Lex Fridman：嗯哼。

**Peter Steinberger** `[02:09:46]`: &#8230; for your problem domain. And yeah, it might be&#8230; You might have s-&#8230; You might be a little bit slow in reading the code, but not really. Y- I think you, you pick stuff up really fast, and you can always ask your agent.

> **译**：Peter Steinberger：——来应对你的问题领域。是的，你阅读代码的速度可能会稍微慢一点点，但其实并没有。我觉得你上手东西的速度非常快，而且你随时可以问你的智能体。

## Life story and career advice

**Lex Fridman** `[02:09:59]`: So there&#8217;s a lot of programmers and builders who draw inspiration from y- your story. Just the way you carry yourself, your choice of making OpenClaw open source, the, the way you have fun building and exploring, and doing that, for the most part, alone or on a small team. So by way of advice, what metric should be the goal that they would be optimizing for? What would be the metric of success? Would it be happiness? Is it money? Is it positive impact for people who are dreaming of building? &#8216;Cause you went through an interesting journey. You&#8217;ve achieved a lot of those things, and then you fell out of love with programming a little bit for a time.

> **译**：Lex Fridman：所以有很多程序员和开发者都从你的故事中汲取灵感。无论是你为人处世的方式、将 OpenClaw 开源的选择，还是你在构建和探索过程中的乐趣，而且基本上都是你一个人或在一个小团队里完成的。那么作为建议，他们应该将哪个指标作为优化的目标？成功的指标到底是什么？是快乐？是金钱？还是积极的影响力？对于那些梦想自己创业的人来说，因为你经历了一段有趣的旅程，你实现了其中很多目标，但后来你也有一段时间对编程失去了热情。

**Peter Steinberger** `[02:10:47]`: I was just burning too bright for too long. I, I ran&#8230; I started PSPDFKit, s- and ran it for 13 years, and it was high stress. Um, I had to learn all these things fast and hard, like how to manage people, how to bring people on, how to deal with customers, how to do&#8230;

> **译**：Peter Steinberger：我之前只是烧得太猛、时间太久了。我——我创办了 PSPDFKit，并运营了 13 年，那是高压力的环境。嗯，我必须快速而艰难地学到所有这些东西，比如如何管理人、如何招揽人才、如何处理客户关系、如何去做……

**Lex Fridman** `[02:11:14]`: So it wasn&#8217;t just programming stuff, it was people stuff.

> **译**：Lex Fridman：所以不仅是写代码的事情，还有跟人打交道的事。

**Peter Steinberger** `[02:11:17]`: The stuff that burned me out was mostly people stuff. I, I don&#8217;t think burnout is working too much. Maybe to a degree. Everybody&#8217;s different. You know, I c- I cannot speak in a- in absolute terms, but for me, it was much more differences with my, my co-founders, conflicts, or, like, really high stress situation with customers that eventually grinded me down. And then when&#8230; luckily we, we got a really good offer for, like, putting the company to the next level and I, I already kinda worked two years on making myself obsolete. So at this point I could leave, and, and then I just&#8230; I was sitting in front of the screen and I felt like, you know Austin Powers where they suck the mojo out?

> **译**：Peter Steinberger：让我精疲力竭的基本上都是跟人打交道的事。我——我不认为职业倦怠就是工作太多。也许在某种程度上是的，每个人都不一样。你知道，我不能一概而论，但对我而言，更多的是与我的联合创始人的分歧、冲突，或者与客户之间压力极大的情况，最终把我给磨垮了。然后当……幸运的是，我们得到了一个非常好的收购报价，把公司推向了下一个台阶，而且我其实已经花了两年时间让自己变得可有可无。所以到了这个时候我可以离开了，然后我只是……我坐在屏幕前，那种感觉就像《王牌大贱谍》里被吸走活力（Mojo）的那种感觉？

**Lex Fridman** `[02:12:13]`: Yeah.

> **译**：Lex Fridman：对。

**Peter Steinberger** `[02:12:14]`: Uh, I g- I was like, m- m- it was, like, gone. Like, I couldn&#8217;t&#8230; I couldn&#8217;t get code out anymore. I was just, like, staring and feeling empty, and then I, I just stopped. I, I booked, like, a one-way trip to Madrid and, and, and just, like, spent a t- some t- sometime there. I felt like I had to catch up on life, so I did a whole, a whole bunch of life catching up stuff.

> **译**：Peter Steinberger：呃，我感——感觉就像是，全——全没了。就像，我再也……我再也写不出代码了。我只是坐在那儿盯着屏幕，感到内心空虚，然后我——我索性就停下来了。我——我订了一张去马德里的单程机票，然后——然后就在那里待了一段时间。我觉得我必须把错过的生活补回来，所以我做了厚厚一堆追赶生活的事情。

**Lex Fridman** `[02:12:47]`: Did you go through some lows during that period? And you know, maybe advice on&#8230; of how to?

> **译**：Lex Fridman：在那段时间里，你经历过一些低谷吗？你知道，也许能给点建议……关于该如何应对？

**Peter Steinberger** `[02:12:56]`: Maybe advice on how to approach life. If you think that, &#8220;Oh yeah, work really hard and then I&#8217;ll retire,&#8221; I don&#8217;t recommend that. Because the idea of, &#8220;Oh yeah, I just enjoy life now,&#8221; a- maybe it&#8217;s appealing, but right now I enjoy life, the most I&#8217;ve ever enjoyed life. Because if you wake up in the morning and you have nothing to look forward to, you have no real challenge, that gets very boring, very fast. And then when, when you&#8217;re bored, you&#8217;re gonna look for other places how to stimulate yourself, and then maybe, maybe that&#8217;s drugs, you know? But that eventually also get boring and you look for more, and that will lead you down a very dark path.

> **译**：Peter Steinberger：也许是如何对待生活的建议吧。如果你觉得，“哦，好吧，那就拼命工作，然后我就可以退休了”，我不建议这么做。因为“哦，好吧，我现在好好享受生活”这种想法——也许听起来很诱人，但现在的我正在享受生活，这是我一生中最享受生活的时刻。因为如果你早上醒来发现自己没有什么可期待的，没有真正的挑战，那就会变得非常无聊，而且速度极快。然后当你感到无聊时，你就会寻找其他地方来刺激自己，也许——也许那就是毒品，你知道吗？但那最终也会变得索然无味，你会去寻求更多的刺激，而那会把你引向一条非常黑暗的道路。

## Money and happiness

<figure>
  <img src="assets/studio-2.jpg" alt="Lex Fridman Podcast #491 · 深度对谈演播室实景（Peter Steinberger / Lex Fridman）">
  <figcaption>现场实景：<strong>Lex Fridman Podcast #491 · 深度对谈演播室实景（Peter Steinberger / Lex Fridman）</strong></figcaption>
</figure>

**Lex Fridman** `[02:13:57]`: But you also showed on the money front, you know, a lot of people in Silicon Valley and the startup world, they think, maybe overthink way too much optimized for money. And you&#8217;ve also shown that it&#8217;s not like you&#8217;re saying no to money. I mean, I&#8217;m sure you take money, but it&#8217;s not&#8230;&#8230; the primary objective of uh, of your life. Can you just speak to that? Your philosophy on money?

> **译**：Lex Fridman：但你在金钱方面也表现出了一种态度，你知道，硅谷和创业世界的很多人都认为，也许把太多精力放在了金钱上，甚至过度思考并优化金钱。而你也证明了，这并不是说你拒绝金钱。我的意思是，我确信你也会接受金钱，但它并不是——呃，你生活中的首要目标。你能谈谈这一点吗？你对金钱的哲学是什么？

**Peter Steinberger** `[02:14:20]`: When I built my company, money was never the driving force. It felt more like, like, an affirmation that I did something right. And having money solves a lot of problems. I also think there, there&#8217;s diminishing returns the more you have. Like, a cheeseburger is a cheeseburger, and I think if you go too far into, oh, I do private jet and I only travel luxury, you disconnect with society. Um, I, I donated quite a lot. Like, I have a, I have a foundation for helping people that weren&#8217;t so lucky.

> **译**：Peter Steinberger：自我建立公司以来，金钱就从来都不是驱动力。它更像是对我在某些事情上做对了的一种肯定。拥有金钱可以解决很多问题。我也认为，你拥有的越多，边际效益就越递减。比如，一个芝士汉堡终究也就是个芝士汉堡，而且我认为如果你走得太极端，比如去搞私人飞机、只过奢侈的旅游生活，你就会与社会脱节。嗯，我——我捐出了相当大的一部分钱。比如，我有一个——我有一个专门用来帮助那些没那么幸运的人的基金会。

**Lex Fridman** `[02:15:11]`: And disconnecting from society is bad in that on many levels, but one of them is, like, humans are awesome. It&#8217;s nice to continuously remember the awesomeness in humans.

> **译**：Lex Fridman：与社会脱节在很多层面上都是不好的，其中一点就是，人类太棒了。能够不断提醒自己人类的美妙之处，是一件很美好的事。

**Peter Steinberger** `[02:15:23]`: I, I mean, I could afford really nice hotels. The last time I was in San Francisco, I did the, the first time the OG Airbnb experience-

> **译**：Peter Steinberger：我——我的意思是，我完全负担得起非常好的酒店。但我上次去旧金山时，我第一次体验了最初那种 Airbnb 的民宿体验——

**Lex Fridman** `[02:15:30]`: Yeah, yeah

> **译**：Lex Fridman：对，对。

**Peter Steinberger** `[02:15:30]`: &#8230; and just booked a room. Mostly because I, I thought, okay, you know, I&#8217;m out or I&#8217;m sleeping, and I don&#8217;t like where all the hotels are, and I wanted a, I wanted a different experience. I think, isn&#8217;t life all about experiences? Like, if you, if you tailor your life towards, &#8220;I wanna have experiences,&#8221; it, it reduces the need for, &#8220;It needs to be good or bad.&#8221; Like, if people only want good experiences, that&#8217;s not gonna work, but if you optimize for experiences, if it&#8217;s good, amazing. If it&#8217;s bad, amazing, because, like, I learned something, I saw something, did something. I wanted to experience that, and it was amazing. Like, there was, like, this, this queer DJ in there, and I showed her how to make music with cloud code. And we, like, immediately bonded and had a great time.

> **译**：Peter Steinberger：——然后就订了一个房间。主要原因是我当时想，好吧，你知道，我要么在外面，要么就是在睡觉，而且我并不喜欢那些酒店都在的位置，我想要一种——我想要一种不同的体验。我觉得，生活不就是为了体验吗？如果你把生活的目标调整为“我想要拥有各种体验”，这就会减少那种“它必须是好还是坏”的执念。比如，如果人们只想要好的体验，那是行不通的；但如果你以“体验”本身为优化目标，如果是好的，太棒了；如果是坏的，也太棒了，因为——这意味着我学到了一些东西，看到了一些东西，做了一些东西。我想要去体验那种感觉，而那太棒了。比如，那里有一个——一个酷儿 DJ，我教她如何用 Cloud Code 写音乐。我们俩一下子就聊投缘了，度过了一段非常美好的时光。

**Lex Fridman** `[02:16:24]`: Yeah, there&#8217;s something about that air- you know, couch surfing, Airbnb experience, the OG. I&#8217;m still to this day. It&#8217;s awesome. It&#8217;s humans, and that&#8217;s why travel is awesome.

> **译**：Lex Fridman：对，这种爱彼迎（Airbnb）体验、沙发冲浪、最初那种味道的东西，确实有种特别的魅力。直到今天依然如此。这太棒了。这就是人，这也是为什么旅行如此美妙。

**Peter Steinberger** `[02:16:34]`: Yeah.

> **译**：Peter Steinberger：对。

**Lex Fridman** `[02:16:34]`: Just experience the variety of, the diversity of human. And when it&#8217;s shitty, it&#8217;s good too, man. If it rains and you&#8217;re soaked and it&#8217;s all fucked, and planes, the everything is shit, everything is fucked, it&#8217;s still awesome. If you&#8217;re able to open your eyes it&#8217;s good to be alive.

> **译**：Lex Fridman：只要去体验人类的形形色色、多姿多彩就行。当体验糟糕时，其实也挺好的，老兄。如果下雨了，你浑身湿透，一切都一团糟，飞机误点，整件事都烂透了，一切都搞砸了，但它依然很棒。如果你能睁开双眼，活着本身就是一件美好的事。

**Peter Steinberger** `[02:16:49]`: Yeah, and anything that creates emotion and feelings is good.

> **译**：Peter Steinberger：对，任何能创造情绪和感觉的东西都是好的。

**Lex Fridman** `[02:16:55]`: .

**Peter Steinberger** `[02:16:55]`: Even&#8230; So, so maybe, maybe even the cryptic people are good because they definitely created emotions. I, I don&#8217;t know if I should go that far.

> **译**：Peter Steinberger：甚至……所以，所以也许，也许那些加密货币狂热者也是好人，因为他们确实创造了情绪。我不知道我是不是该说得这么远。

**Lex Fridman** `[02:17:02]`: No, man. Give them, give them all, give them love. Give them love. Because I do think that online lacks some of the awesomeness of real life.

> **译**：Lex Fridman：不，老兄。给他们，把一切都给他们，给予他们爱。给予他们爱。因为我确实认为线上世界缺少了一些现实生活中那种纯粹的美妙。

**Peter Steinberger** `[02:17:13]`: Yeah.

> **译**：Peter Steinberger：对。

**Lex Fridman** `[02:17:13]`: That&#8217;s, that&#8217;s, it&#8217;s an open problem of how to solve, how to infuse the online cyber experience with I don&#8217;t know with the intensity that we humans feel when it&#8217;s in real life. I don&#8217;t know. I don&#8217;t know if that&#8217;s a solvable problem.

> **译**：Lex Fridman：那是——那是，这是一个尚未解决的问题：如何去解决、如何将在线上的赛博体验注入——我不知道，注入那种我们人类在现实生活中感受到的强烈情感。我不知道。我不知道这是一个能否解决的问题。

**Peter Steinberger** `[02:17:31]`: Well, it&#8217;s just possible because text is very lossy.

> **译**：Peter Steinberger：嗯，这很难，因为文字是非常有损的。

**Lex Fridman** `[02:17:35]`: Yeah.

> **译**：Lex Fridman：对。

**Peter Steinberger** `[02:17:35]`: You know, sometimes I wish if I talked to the agent I would&#8230; It should be multi-model so it also understands my emotions.

> **译**：Peter Steinberger：你知道，有时候我希望当我跟智能体对话时……它应该是多模态的，这样它也能理解我的情绪。

**Lex Fridman** `[02:17:43]`: I mean, it, it might move there. It might move there.

> **译**：Lex Fridman：我的意思是，它——它可能会朝着那个方向发展。它可能会朝那发展。

**Peter Steinberger** `[02:17:46]`: It will. It will. It totally will.

> **译**：Peter Steinberger：会的。会的。完全会的。

## Acquisition offers from OpenAI and Meta

**Lex Fridman** `[02:17:49]`: I mean, I have to ask you, just curious. I, I know you&#8217;ve probably gotten huge offers from major companies. Can you speak to who you&#8217;re considering working with?

> **译**：Lex Fridman：`[02:17:49]`：我的意思是，我不得不问你，只是好奇。我、我知道你可能收到了来自各大公司的巨额报价。你能谈谈你正在考虑和谁合作吗？

**Peter Steinberger** `[02:18:04]`: Yeah. So, to like explain my thinking a little bit, right, I did not expect this blowing up so much. So, there&#8217;s a lot of doors that opened because of it. There&#8217;s, like, I think every VC, every big VC company is in my inbox and tried to get 15 minutes of me. So, there&#8217;s, like, this butterfly effect moment. I could just do nothing and continue and I really like my life. Valid choice. Almost. Like, I considered it when I delete it, wanted to delete the whole thing. I could create a company. Been there, done that. There&#8217;s so many people that push me towards that and, yeah, like, could be amazing.

> **译**：Peter Steinberger：`[02:18:04]`：行。所以，为了稍微解释一下我的想法，对吧，我完全没料到这事能火成这样。因此，很多机会也随之而开了。我觉得，每一个 VC、每一个大型 VC 公司都在我的收件箱里，试图挤出 15 分钟来跟我聊聊。所以，这就像是一个蝴蝶效应时刻。我什么都不做、继续这样也行，而且我真的很喜欢现在的生活。这也是个合理的选择。差不多吧。比如，当我打算删掉它、想要把整个项目删掉的时候，我考虑过这点。我可以创立一家公司。老路子了，轻车熟路。有很多人推着我朝那个方向走，而且，对，那也可能会很棒。

**Lex Fridman** `[02:19:07]`: Which is to say that you, you would probably raise a lot of money in that.

> **译**：Lex Fridman：`[02:19:07]`：也就是说，你大概能在里面融到一大笔钱。

**Peter Steinberger** `[02:19:10]`: Yeah.

> **译**：Peter Steinberger：`[02:19:10]`：对。

**Lex Fridman** `[02:19:11]`: I don&#8217;t know, hundreds of millions, billions. I don&#8217;t know. It could just got unlimited amount of money.

> **译**：Lex Fridman：`[02:19:11]`：我不知道，几亿，几十亿。我不知道。你可能直接就能拿到用之不竭的资金。

**Peter Steinberger** `[02:19:15]`: Yeah. It just doesn&#8217;t excite me as much because I feel I did all of that, and it would take a lot of time away from the things I actually enjoy. Same as when, when I was CEO, I think I, I learned to do it and I&#8217;m not bad at it, and partly I&#8217;m good at it. But yeah, that path doesn&#8217;t excite me too much, and I also fear it, it would create a natural conflict of interest. Like, what&#8217;s the most obvious thing I do? I, I prioritize it. I put, like, a version safe for workplace. And then what do you do? Like, I get a pull request with a feature like an audit log, but that seems like an enterprise feature, so now I feel I have a conflict of interest in the open-source version and the closed-source version&#8230;.

> **译**：Peter Steinberger：`[02:19:15]`：对。但这并不能让我感到太兴奋，因为我觉得这些我都经历过了，而且这会占用我大量的时间，让我无法去做那些我真正享受的事情。就像我以前当 CEO 的时候一样，我觉得我、我学会了怎么做，而且我做得不赖，某种程度上我也挺擅长的。但是，对，那条路并不能让我太兴奋，而且我也担心这会产生自然的利益冲突。比如，我做的最显眼的事情是什么？我会优先处理它。我会发布一个适合企业环境的安全版本。然后你该怎么办？比如，我收到一个带有某个功能的 Pull Request，比如审计日志，但这看起来像是一个企业级功能，所以现在我觉得开源版本和闭源版本之间产生了利益冲突……

**Peter Steinberger** `[02:20:15]`: or change the license to something like FSL, where you cannot actually use it for commercial stuff, would first be very difficult with all the contributions. And second of all, I- I like the idea that it&#8217;s free as in beer and not free with conditions. Yeah, there&#8217;s ways how you, how you keep all of that for free and just, like, still try to make money, but those are very difficult. And you see there&#8217;s, like, fewer and fewer companies manage that. Like, even Tailwind, they&#8217;re, like, used by everyone. Everyone uses Tailwind, right? And then they had to cut off 75% of the employees because they&#8217;re not making money because nobody&#8217;s even going on the website anymore because it&#8217;s all done by agents. S- and just relying on donations, yeah, good luck.

> **译**：Peter Steinberger：`[02:20:15]`：或者把许可证改成类似 FSL 那样的协议，让你实际上无法将它用于商业用途，但首先，面对所有的代码贡献，这操作起来会非常困难。其次——我、我喜欢那种“免费即纯粹免费、不附带任何条件”的理念。对，虽然有各种方法可以让你既保持完全免费，又试图赚到钱，但这些都非常困难。你可以看到，越来越少有公司能做到这一点。比如，就连 Tailwind，它们——就像是被所有人使用。每个人都在用 Tailwind，对吧？然后它们不得不裁掉 75% 的员工，因为它们赚不到钱，甚至都没人再去访问它们的网站了，因为这一切全都被智能体代劳了。所——仅仅依赖捐赠，好吧，祝你好运。

**Peter Steinberger** `[02:21:04]`: Like, if a project of my caliber, if I extrapolate what the typical open-source project would get it&#8217;s not a lot. I s- I still lose money on the project because I made the point of supporting every dependency, except Slack. They are a big company. They can, they can, they can do without me. But all the projects that are done by mostly individuals so, like, all the, right now, all the sponsorship goes right up to my dependencies. And if there&#8217;s more, I want to, like, buy my contributors some merch, you know?

> **译**：Peter Steinberger：`[02:21:04]`：如果是一个我这种体量的项目，如果我推算一下典型开源项目能拿到多少赞助，其实并不多。我、我在这个项目上其实还是在亏钱，因为我坚持要资助所有的依赖项，除了 Slack。它们是一家大公司。它们能、它们能、它们没有我也行。但所有那些基本上由个人开发的项目——所以，目前所有的赞助都直接流向了我的依赖项。如果还有富余，我还想给我的贡献者们买点周边呢，你知道吗？

**Lex Fridman** `[02:21:43]`: So you&#8217;re losing money?

> **译**：Lex Fridman：`[02:21:43]`：所以你在亏钱？

**Peter Steinberger** `[02:21:44]`: Yeah, right now I lose money on this.

> **译**：Peter Steinberger：`[02:21:44]`：对，目前在这个项目上我是亏钱的。

**Lex Fridman** `[02:21:46]`: So it&#8217;s really not sustainable?

> **译**：Lex Fridman：`[02:21:46]`：所以这真的无法持续？

**Peter Steinberger** `[02:21:48]`: Uh, I mean, it&#8217;s like, I guess something between 10 and 20K a month. Which is fine. I&#8217;m sure over time I could get that down. Um, OpenAI is helping out a little bit with tokens now. And there&#8217;s other companies that have been generous. But yeah, still losing money on that. So that&#8217;s- that&#8217;s one path I consider, but I&#8217;m just not very excited. And then there&#8217;s all the big labs that I&#8217;ve been talking to. And from those Meta and OpenAI seem the most interesting.

> **译**：Peter Steinberger：`[02:21:48]`：呃，我的意思是，大概也就是——每月在 1 万到 2 万美元之间吧。这倒也还好。我确信随着时间推移，我能把成本降下来。嗯，OpenAI 现在在 Token 方面稍微资助了一点。还有其他一些慷慨的公司。不过，是的，在这个项目上依然是在亏钱。所以，这——这也是我考虑的一条路径，但我只是觉得没那么兴奋。然后就是所有我一直在交谈的大型 AI 实验室。在这些实验室里，Meta 和 OpenAI 似乎是最让人感兴趣的。

**Lex Fridman** `[02:22:32]`: Do you lean one way or the other?

> **译**：Lex Fridman：`[02:22:32]`：你更倾向于哪一边？

**Peter Steinberger** `[02:22:34]`: Yeah. Um&#8230; Not sure how much I should share there. It&#8217;s not quite finalized yet. Let&#8217;s- let&#8217;s just say, like, on either of these, my conditions are that the project stays open source. That it&#8230; Maybe it&#8217;s gonna be a model like Chrome and Chromium. Um, I think this is- this is too important to just give to a company and make it theirs. It&#8230; This is&#8230; And we didn&#8217;t even talk about the whole community part, but, like, the- the thing that I experienced in San Francisco, like at ClawCon, seeing so many people so inspired, like&#8230; And having fun and just, like, building shit, and, like, having, like, robots in lobster stuff walking around. Like, the&#8230;

> **译**：Peter Steinberger：`[02:22:34]`：对。嗯……我不确定现在能透露多少。事情还没完全敲定。我们、我们只能说，无论是加入其中哪一家，我的条件都是项目必须保持开源。它……也许会采用类似 Chrome 和 Chromium 的模式。嗯，我觉得这——这太重要了，不能直接交给一家公司并变成他们私有的东西。这……而且我们甚至还没聊到整个社区的部分，但是，我在旧金山体验到的东西，比如在 ClawCon 上，看到那么多人深受鼓舞，就像……大家玩得很开心，只管疯狂造东西，而且周围还有穿着龙虾装的机器人走来走去。就像……

**Peter Steinberger** `[02:23:37]`: People told me, like, they didn&#8217;t experience this level of- of community excitement since, like, the early days of the internet, like 10, 15 years. And there were a lot of high caliber people there, like&#8230; Um, I was amazed. I also, like, was very sensory overloaded because too many people wanted to do selfies. But I love this. Like, this needs to stay a place where people can, like, hack and learn. But also, I&#8217;m very excited to, like, make this into a version that I can get to a lot of people because I think this is the year of personal agents, and that&#8217;s the future. And the fastest way to do that is teaming up with one of the labs. And I also, on a personal level, I never worked at a large company, and I&#8217;m intrigued. You know, we talk about experiences. Will I like it? I don&#8217;t know.

> **译**：Peter Steinberger：`[02:23:37]`：人们告诉我，自互联网早期（也就是 10、15 年前）以来，他们就再没体验过这种级别的、社区层面的兴奋感了。而且那里有很多高水平的人才，比如……嗯，我很惊艳。我也感到……感官严重超载，因为有太多人想合影了。但我很喜欢这样。这里必须依然是一个人们可以自由黑客、学习的地方。同时，我也非常兴奋能把它做成一个版本，让更多人能够接触到它，因为我认为今年是个人智能体之年，这就是未来。而实现这一目标的最快途径就是与其中一家实验室强强联手。而且，从个人层面来说，我从来没在大公司工作过，对此我也很好奇。你知道的，我们谈论人生体验。我会喜欢吗？我不知道。

**Peter Steinberger** `[02:24:42]`: But I want that experience. Uh, I- I&#8217;m sure, like, if- if I- if I announce this, then there will be people like, &#8220;Oh, he sold out,&#8221; blah, blah, blah. But the project will continue. From everything I talked to so far, I can even have more resources for that. Like, both s- both of those companies understand the value that I created something that accelerates our timeline and that got people excited about AI. I mean, can you imagine? Like, I installed OpenClaw on one of my, I&#8217;m sorry, normie friends. I&#8217;m sorry, Vahan. But he&#8217;s just a&#8230; You know?

> **译**：Peter Steinberger：`[02:24:42]`：但我想要这种经历。嗯——我确信，如果——如果我宣布了这个消息，就会有人说：“哦，他卖身了（背叛了）”，巴拉巴拉。但项目会继续下去。根据我目前的所有沟通，我甚至能为它争取到更多的资源。比如，这两家公司、这两家公司都理解我所创造的价值——我加速了时间线，并且让人们对 AI 充满热情。我的意思是，你能想象吗？我给我的一个……抱歉，普通人朋友安装了 OpenClaw。对不起，Vahan。但他只是一个……你知道的？

**Peter Steinberger** `[02:25:32]`: Like, he&#8217;s-

> **译**：Peter Steinberger：`[02:25:32]`：他——他……

**Lex Fridman** `[02:25:33]`: Normie with love, yeah. For sure.

> **译**：Lex Fridman：`[02:25:33]`：带着爱意的普通人，对吧。确实。

**Peter Steinberger** `[02:25:34]`: He- he, like, someone who uses the computer, but never really&#8230; Like, yeah, use some ChatGPT sometimes, but not very technical. Wouldn&#8217;t really understand what I built. So, like, I&#8217;ll show you, and I- I paid for him the- the 90 buck, 100 buck, I don&#8217;t know, subscription for Entropic. And set up everything for him with, like, WSL Windows.

> **译**：Peter Steinberger：`[02:25:34]`：他、他就像是一个会用电脑，但从不真正……就像，对，有时会用用 ChatGPT，但技术并不是很精通。并不会真正理解我所构建的东西。所以，我就展示给他看，我——我还给他付了那 90 块、100 块，我记不清了，反正就是 Anthropic 的订阅费。然后通过 Windows 的 WSL 帮他把一切都配置好了。

**Lex Fridman** `[02:26:00]`: Mm-hmm.

> **译**：Lex Fridman：`[02:26:00]`：嗯哼。

**Peter Steinberger** `[02:26:00]`: I was also curious, would it actually work on Windows, you know? Was a little early. And then within a few days, he was hooked. Like, he texted me about all the things he learned. He built, like, even little tools. He&#8217;s not a programmer. And then within a few days he upgraded to the $200 subscription. Or euros, because he&#8217;s in Austria&#8230;. and he was in love with that thing. That, for me, was like a very early product validation. It&#8217;s like, I built something that captures people. And then, a few days later, Entropic blocked him because, based on their rules using the subscription is problematic or whatever. And he was, like, devastated. And then he signed up for Mini Max for 10 bucks a month and uses that.

> **译**：Peter Steinberger：我也很好奇，这玩意儿在 Windows 上到底能不能跑，你知道的？当时还稍微有点早。然后没过几天，他就上瘾了。比如，他发短信跟我讲了他学到的一切。他甚至还自己做了一些小工具。他其实并不是个程序员。然后几天之内，他就升级成了 200 美元的订阅版。或者说是欧元，因为他在奥地利……他爱死这东西了。对我来说，这算是一个非常早期的产品验证。这就好比，我做出了一个能让人着迷的东西。然后，几天后，Anthropic 因为违反了他们的规则（使用订阅版存在问题之类的）把他封号了，他当时整个人都崩溃了。接着他就注册了 Mini Max，一个月花 10 块钱继续用。

**Peter Steinberger** `[02:26:56]`: And I think that&#8217;s silly in many ways, because you just got a 200 buck customer. You just made someone hate your company, and we are still so early. Like, we don&#8217;t even know what the final form is. Is it gonna be cloud code? Probably not, you know? Like, that seems very&#8230; It seems very short-sighted to lock down your product so much. All the other companies have been helpful. I- I&#8217;m in Slack of, of most of the big labs. Kind of everybody understands that we are still in an era of exploration, in the area of the radio shows on TV and not, and not a modern TV show that fully uses the format.

> **译**：Peter Steinberger：而且我觉得从很多方面来看这都很蠢，因为你明明刚得到一个 200 美元的客户，结果却刚把一个人搞得开始痛恨你的公司，而我们现在还处于这么早期的阶段。比如说，我们甚至都不知道它的终极形态会是什么。会是云端编程吗？可能不会吧，你知道的？这看起来非常……把你的产品锁死得这么死，显得太短视了。其他公司都挺乐于助人的。我——我加入了大多数顶级 AI 实验室的 Slack。基本上大家都明白，我们目前仍然处在探索的时代，就像电视刚有广播节目的时代，而不是那种充分利用了这一媒介的现代电视节目的时代。

**Lex Fridman** `[02:27:45]`: I think, I think you&#8217;ve made a lot of people, like, see the possibility. And non- Uh, sorry. Non, non-technical people see the possibility of AI, and just fall in love with this idea, and enjoy interacting with AI. And that&#8217;s a bea- That&#8217;s a really beautiful thing. I think I also speak for a lot of people in saying, I think you&#8217;re one of the, the great people in AI in terms of having a good heart, good vibes, humor, the right spirit. And so it would, in a sense, this model that you&#8217;re describing, having open source part, and you being part of uh, also building a thing inside, additionally, of a large company would be great, because it&#8217;s great to have good people in those companies.

> **译**：Lex Fridman：我觉得，我觉得你让很多人，比如看到了这种可能性。而且非——抱歉。非，非技术人员也看到了 AI 的可能性，并且深深爱上了这种理念，享受与 AI 的互动。这是一件非常美妙的事情。我想我也代表了很多人想说的话，我觉得你是 AI 领域里极具大爱、充满正能量、富有幽默感、心态极好的一位杰出人物。所以从某种意义上说，你所描述的这种模式——既有开源的部分，而你又同时在大公司内部参与构建产品——会非常棒，因为大公司里有你这样优秀的人实在太好了。

**Peter Steinberger** `[02:28:36]`: Yeah. You know, what also people don&#8217;t really see is&#8230; I made this in three months. I did other things as well. You know, I have a lot of projects. Like, this is not&#8230; Yeah, in January, this was my main focus because I saw the storm coming. But before that, I built a whole bunch of other things. Um, I have so many ideas. Some should be there, some would be much better fitted when I have access to the latest toys- Uh, and I, I kind of want to have access to, like, the latest toys. So this is important, this is cool, this will continue to exist. My, my short-term focus is, like, working through those&#8230; Is it two- Is it 3,000 PRs now by now? I don&#8217;t even know. Like, there&#8217;s, there&#8217;s a little bit of backlog.

> **译**：Peter Steinberger：是的。你知道的，大家真正没看到的是……我这个是在三个月内做出来的。我当时还同时干了别的事。你知道的，我有很多项目。所以，这并不是……对，在一月份时这是我的核心焦点，因为我看到风暴要来了。但在那之前，我做了很多别的东西。嗯，我有太多的想法了。有些现在就该实现，有些如果能让我接触到最新的玩具会更契合——而且我，我其实很想接触到最新的玩具。所以这很重要，这很酷，这也会继续存在下去。我短期的重点是，比如处理那些……现在是不是已经有两千、还是三千个 PR 了？我都不知道了。就是说，还有一点积压。

**Peter Steinberger** `[02:29:23]`: But this is not gonna be the thing that I&#8217;m gonna work until I&#8217;m, I&#8217;m, I&#8217;m 80, you know? This is&#8230; This is a window into the future. I&#8217;m gonna make this into a cool product. But yeah, I have like&#8230; I have more ideas.

> **译**：Peter Steinberger：但这不会是我一直干到 80 岁的事业，你知道的？这……这只是通向未来的一扇窗户。我会把它变成一个很酷的产品。不过话说回来，我还有更多的想法。

**Lex Fridman** `[02:29:36]`: If you had to pick, is there a company you lean? So Meta, OpenAI, is there one you lean towards going?

> **译**：Lex Fridman：如果让你选的话，有没有哪家公司是你更倾向于去的？比如 Meta、OpenAI，有没有哪家你更偏向加入？

**Peter Steinberger** `[02:29:44]`: I spend time with both of those. And it&#8217;s funny, because a few weeks ago, I didn&#8217;t consider any of this. Um&#8230; And it&#8217;s really fucking hard. Like-

> **译**：Peter Steinberger：这两家我都花时间接触过。说来也搞笑，因为就在几周前，我根本没考虑过这些。嗯……而且这真的他妈的好难抉择。比如说——

**Lex Fridman** `[02:30:05]`: Yeah.

> **译**：Lex Fridman：对。

**Peter Steinberger** `[02:30:06]`: I have some&#8230; I know no people at OpenAI. I love their tech. I think I&#8217;m the biggest codex advertisement shill that&#8217;s unpaid. And it would feel so gratifying to, like, put a price on all the work I did for free. And I would love if something happens and those companies get just merged, because it&#8217;s like&#8230;

> **译**：Peter Steinberger：我有一些……我在 OpenAI 一个认识的人都没有。我爱他们的技术。我觉得我是最大的免费 Codex 广告推销员。如果能把为他们做过的所有免费工作标上个价格，感觉会非常满足。而且我很希望发生点什么，让这两家公司直接合并得了，因为这就好比……

**Lex Fridman** `[02:30:32]`: Is this the hardest decision you&#8217;ve ever had to do?

> **译**：Lex Fridman：这是你这辈子做过最艰难的决定吗？

**Peter Steinberger** `[02:30:39]`: No. You know, I had some breakups in the past that feel like it&#8217;s the same level.

> **译**：Peter Steinberger：不是。你知道的，我过去经历过一些分手，感觉也是这个级别的。

**Lex Fridman** `[02:30:43]`: Relationships, you mean?

> **译**：Lex Fridman：你是说恋爱关系？

**Peter Steinberger** `[02:30:45]`: Yeah.

> **译**：Peter Steinberger：对。

**Lex Fridman** `[02:30:47]`: Yeah, yeah, yeah, yeah.

> **译**：Lex Fridman：对，对，对，对。

**Peter Steinberger** `[02:30:48]`: And, and I also know that, in the end, they&#8217;re both amazing. I cannot go wrong. This is like-

> **译**：Peter Steinberger：而且，我也知道，到头来它们都棒极了。我怎么选都不会错。这就像是——

**Lex Fridman** `[02:30:53]`: Right.

> **译**：Lex Fridman：没错。

**Peter Steinberger** `[02:30:54]`: This is, like, one of the most prestigious and, and, and, and, and largest&#8230; I mean, not largest, but, like, they&#8217;re both very cool companies.

> **译**：Peter Steinberger：这就像是，最具威望、而且、而且、而且……我是说虽然不是最大，但它们都是非常酷的公司。

**Lex Fridman** `[02:31:02]`: Yeah, they both really know scale. So, if you&#8217;re thinking about impact, some of the wonderful technologies you&#8217;ve been exploring, how to do it securely, and how to do it at scale, such that you can have a positive impact on a large number of people. They both understand that.

> **译**：Lex Fridman：对，它们都非常懂得规模化。所以如果你在考虑影响力，考虑到你一直在探索的那些精彩技术，如何做到安全，以及如何在大规模下实现，从而对大量人群产生积极的影响，这两家公司都懂这个。

**Peter Steinberger** `[02:31:19]`: You know, both Ned and Mark basically played all week with my product, and sent me like, &#8220;Oh, this is great.&#8221; Or, &#8220;This is shit. Oh, I need to change this.&#8221; Or, like, funny little anecdotes. And people using your stuff is kind of like the biggest compliment, and also shows me that, you know, they actually&#8230; T- they actually care about it. And I didn&#8217;t get the same on the OpenAI side. Um, I got&#8230; I got to see some other stuff that I find really cool, and they lure me with&#8230; I cannot tell you the exact number because of NDA, but you can, you can be creative and, and think of the Cerebras deal and how that would translate into speed. And it was very intriguing. You know, like, you give me Thor&#8217;s hammer. Yeah. &#8230; been lured with tokens. So, yeah.

> **译**：Peter Steinberger：你知道的，Ned 和 Mark 基本上整整一周都在玩我的产品，然后给我发消息说：“哦，这太棒了。”或者“这太烂了，哦，我得改改这个。”或者诸如此类有趣的小轶事。人们使用你的东西，简直就是最大的赞美，这也向我表明，你知道的，他们确实……他——他们确实很在乎这个。但在 OpenAI 那边我没得到这个。嗯，我看到了一些我觉得真的很酷的其他东西，他们用……我因为保密协议（NDA）不能告诉你具体数字，但你可以发挥创意，想想 Cerebras 的交易以及那会如何转化为速度，这就非常吸引人。你知道的，这就好比你给了我雷神之锤。对吧……被一堆 Token 给诱惑了。所以，是的。

**Lex Fridman** `[02:32:34]`: So, it- it&#8217;s funny. So, so Marc started tinkering with the thing, essentially having fun with the thing.

> **译**：Lex Fridman：所以，这挺有意思的。所以，Mark 开始捣鼓这个东西，本质上就是觉得这东西挺好玩。

**Peter Steinberger** `[02:32:41]`: He got&#8230; He&#8230; Like, when he first&#8230; When he first approached me, I got him in my, in my WhatsApp and he was asking, &#8220;Hey, when are we have a call?&#8221; And I&#8217;m like, &#8220;I don&#8217;t like calendar entries. Let&#8217;s just call now.&#8221; And he was like, &#8220;Yeah, give me 10 minutes, I need to finish coding.&#8221;

> **译**：Peter Steinberger：他——他……就像他第一次……当他第一次联系我时，把我加到了他的 WhatsApp 上，他问：“嘿，我们什么时候开个会？”我说：“我不喜欢日历日程，我们现在就打吧。”然后他说：“好，给我 10 分钟，我得把代码写完。”

**Lex Fridman** `[02:33:01]`: Mm-hmm.

> **译**：Lex Fridman：嗯哼。

**Peter Steinberger** `[02:33:01]`: Well, I guess that gives you street cred. It&#8217;s like, ugh, like, he&#8217;s still writing code. You know, he&#8217;s-

> **译**：Peter Steinberger：好吧，我想这能给你增加不少街头信誉。就好像，呃，他居然还在写代码。你知道的，他——

**Lex Fridman** `[02:33:07]`: Yeah, he does

> **译**：Lex Fridman：对，他确实在写。

**Peter Steinberger** `[02:33:07]`: &#8230; he didn&#8217;t drift away in just being a manager, he gets me. That was a good first start. And then I think we had a, like, a 10-minute fight what&#8217;s better, cloud code or Codex. Like, that&#8217;s the thing you first do, like, you casually call-

> **译**：Peter Steinberger：……他没有仅仅沦为一个管理者，他懂我。这是一个很好的开端。然后我觉得我们大概花了 10 分钟争论究竟是云端编程还是 Codex 更好。就，这是你通常会做的事情，比如你随口给……给一个拥有全世界最大公司之一的人打电话，然后你们就这个展开了 10 分钟的对话。

**Lex Fridman** `[02:33:24]`: Yeah, that&#8217;s awesome

> **译**：Lex Fridman：对，太酷了。

**Peter Steinberger** `[02:33:24]`: &#8230; someone with, like, the- that owns one of the largest companies in the world and, and you have a 10 minutes conversation about that.

> **译**：Peter Steinberger：……拥有世界上最大公司之一的人，然后你们就这个展开了 10 分钟的对话。

**Lex Fridman** `[02:33:30]`: Yeah, yeah.

> **译**：Lex Fridman：对，对。

**Peter Steinberger** `[02:33:30]`: And then I think afterwards he called me eccentric but brilliant. But I also had some&#8230; I had some really, really cool discussion with Sam Altman and he&#8217;s, he&#8217;s very thoughtful brilliant and I like him a lot from the, from the little time I had, yeah. I mean, I know it&#8217;s peop- some people vilify both of those people. I don&#8217;t think it&#8217;s fair.

> **译**：Peter Steinberger：然后我想他后来称赞我是个既古怪又才华横溢的人。不过我也和 Sam Altman 进行了一些非常非常棒的交流，在仅有的相处时间里，我觉得他非常有思想、才华横溢，我非常喜欢他。我知道有些人对他们俩进行恶毒的攻击，我觉得这并不公平。

**Lex Fridman** `[02:34:15]`: I think no matter what the stuff you&#8217;re building and the kind of human you are doing stuff at scale is kinda awesome. I&#8217;m excited.

> **译**：Lex Fridman：我觉得无论你建造什么东西，也无论你是什么样的人，能大规模地做成一些事情本身就是一件很酷的事。我对此感到很兴奋。

**Peter Steinberger** `[02:34:24]`: I am super pumped. And you know the beauty is if, if it doesn&#8217;t work out, I can just do my own thing again. Like, I, I told them, like, I, I don&#8217;t do this for the money, I don&#8217;t give a fuck. I-

> **译**：Peter Steinberger：我超级兴奋。你知道妙就妙在，如果行不通，我可以再去做我自己的事。就像我告诉过他们的那样，我不是为了钱才做这个的，我他妈根本不在乎。我——

**Lex Fridman** `[02:34:42]`: Yeah.

> **译**：Lex Fridman：对。

**Peter Steinberger** `[02:34:42]`: I mean, of course, of course it&#8217;s a nice compliment but I wanna have fun and have impact, and that&#8217;s ultimately what made my decision.

> **译**：Peter Steinberger：我是说，当然了，这当然是个很好的赞美，但我想获得乐趣并产生影响力，这才是最终促使我做决定的原因。

## How OpenClaw works

**Lex Fridman** `[02:34:58]`: Can I ask you about&#8230; we&#8217;ve talked about it quite a bit, but maybe just zooming out about how OpenCloud works. We talked about different components, I want to ask if there&#8217;s some interesting stuff we missed. So, there&#8217;s the gateway, there&#8217;s the chat clients, there&#8217;s the harness there&#8217;s the agentic loop. You said somewhere that everybody should im- implement an agent loop at some point in their lives.

> **译**：Lex Fridman：我可以问你关于……我们已经讨论过很多了，但也许我们可以退一步，谈谈 OpenClaw 是如何运作的。我们讨论了不同的组件，我想问问有没有什么我们漏掉的有趣内容。这里有网关、有聊天客户端、有运行框架、还有智能体循环。你曾在某处说过，每个人在一生中都应该实现一次智能体循环。

**Peter Steinberger** `[02:35:24]`: Yeah, because it&#8217;s like the, it&#8217;s like the Hello World in AI, you know? And it&#8217;s actually quite simple.

> **译**：Peter Steinberger：对，因为这就像是 AI 领域的 Hello World，你知道吗？而且其实非常简单。

**Lex Fridman** `[02:35:30]`: Yeah.

> **译**：Lex Fridman：对。

**Peter Steinberger** `[02:35:30]`: And it- it&#8217;s good to understand that that stuff&#8217;s not magic. You can, you can easily build it yourself. So, writing your own little cloud code&#8230; I, I even did this at a conference in Paris for people to, like, introduce them to AI. I think it&#8217;s it&#8217;s a fun little practice. And you, you covered a lot. I think one, one silly idea I had that turned out to be quite cool is I built this thing with full system access. So it&#8217;s like, you know, with great power comes great responsibility.

> **译**：Peter Steinberger：而且这有助于理解那些东西并不是什么魔法。你完全可以自己轻松构建它。所以，编写你自己的简易 Claw 代码……我甚至在巴黎的一次会议上向大家演示过这个，以此向人们介绍 AI。我觉得这是一个很有趣的小练习。你已经涵盖了很多内容。我想我有一个一开始觉得很傻但后来证明非常酷的想法，那就是我构建了这个拥有完整系统访问权限的东西。所以你知道，能力越大，责任越大。

**Peter Steinberger** `[02:36:09]`: And I was like, &#8220;How can I up the stakes a little bit more?&#8221;

> **译**：Peter Steinberger：当时我就想：“我该怎么把赌注再稍微提高一点呢？”

**Lex Fridman** `[02:36:13]`: Yeah, right.

> **译**：Lex Fridman：对，没错。

**Peter Steinberger** `[02:36:14]`: And I just made a&#8230; I made it proactive. So, I added a prompt. Initially, it was just a prompt, surprise me. Every, like, half an hour, surprise me, you know? And later on I changed it to be like a little more specific and-

> **译**：Peter Steinberger：于是我做了一个……我把它做成了主动式的。所以，我加了一条提示词。最初这只是一条提示词：惊喜我一下。每隔大概半小时，惊喜我一下，你知道的？后来我把它改得稍微具体了一点——

**Lex Fridman** `[02:36:31]`: Yeah

> **译**：Lex Fridman：对。

**Peter Steinberger** `[02:36:31]`: &#8230; in the definition of surprise. But the fact that I made it proactive and that it knows you and that it cares about you, it- it&#8217;s at least it&#8217;s programmed to that, prompted to do that. And that, that is a follow on, on your current session makes it very interesting because it would just sometimes ask a follow-up question or like, &#8220;How&#8217;s your day?&#8221;

> **译**：Peter Steinberger：——在对“惊喜”的定义上。但由于我把它做成了主动式的，而且它了解你、关心你——至少它是被编程、被提示词要求这样做的。这会延续你当前的会话，这就变得非常有趣，因为它有时会主动问一个后续问题，或者说：“你今天过得怎么样？”

**Lex Fridman** `[02:36:53]`: Yeah, right.

> **译**：Lex Fridman：对，没错。

**Peter Steinberger** `[02:36:53]`: And I just made a&#8230; I made it proactive. So, I added a prompt. Initially, it was just a prompt, surprise me. Every, like, half an hour, surprise me, you know? And later on I changed it to be like a little more specific and-

> **译**：Peter Steinberger：于是我做了一个……我把它做成了主动式的。所以，我加了一条提示词。最初这只是一条提示词：惊喜我一下。每隔大概半小时，惊喜我一下，你知道的？后来我把它改得稍微具体了一点——

**Lex Fridman** `[02:36:58]`: Yeah

> **译**：Lex Fridman：对。

**Peter Steinberger** `[02:36:58]`: &#8230; in the definition of surprise. But the fact that I made it proactive and that it knows you and that it cares about you, it- it&#8217;s&#8230; at least it&#8217;s programmed to that, prompted to do that. And that, that is a follow on, on your current session makes it very interesting because it would just sometimes ask a follow-up question or like, &#8220;How&#8217;s your day?&#8221; I mean, again, it&#8217;s a little creepy or weird or interesting but Heartbeat very&#8230; in the beginning, it&#8217;s still&#8230; today, it doesn&#8217;t&#8230; the model doesn&#8217;t choose to use it a lot.

> **译**：Peter Steinberger：——在对“惊喜”的定义上。但由于我把它做成了主动式的，而且它了解你、关心你——至少它是……被编程、被提示词要求这样做的。这会延续你当前的会话，这就变得非常有趣，因为它有时会主动问一个后续问题，或者说：“你今天过得怎么样？”我是说，话又说回来，这可能有点让人毛骨悚然、古怪或者有趣，但在最初的阶段，“心跳（Heartbeat）”功能非常……直到今天，模型其实也并不会经常选择使用它。

**Lex Fridman** `[02:37:16]`: By the way, we&#8217;re, we&#8217;re, we&#8217;re talking about Heartbeat, as you mentioned, the thing that regularly-

> **译**：Lex Fridman：顺便说一句，我们一直在讨论的“心跳”，正如你所提到的，就是那个定期——

**Peter Steinberger** `[02:37:22]`: Yeah. Like kicks-

> **译**：Peter Steinberger：对。就像是触发——

**Lex Fridman** `[02:37:23]`: &#8230; Acts.

> **译**：Lex Fridman：——运作的东西。

**Peter Steinberger** `[02:37:23]`: You just kick off the loop.

> **译**：Peter Steinberger：你只需启动这个循环。

**Lex Fridman** `[02:37:25]`: Isn&#8217;t that just a cron job, man?

> **译**：Lex Fridman：这不就是个定时任务（cron job）吗，老兄？

**Peter Steinberger** `[02:37:27]`: Yeah, right, I mean, it&#8217;s like-

> **译**：Peter Steinberger：对啊，没错，我是说这就像——

**Lex Fridman** `[02:37:29]`: It&#8217;s the cr- the criticisms that you get are hilarious.

> **译**：Lex Fridman：你受到的那些批评可太滑稽了。

**Peter Steinberger** `[02:37:31]`: You can, you can deduce any idea to like a silly&#8230; Yeah, it&#8217;s just, it&#8217;s just a cron job in the end. I have like cron- separate cron jobs.

> **译**：Peter Steinberger：你可以把任何想法都归结为一个愚蠢的……对，它到头来其实就只是个定时任务。我也有类似独立的定时任务。

**Lex Fridman** `[02:37:41]`: Isn&#8217;t love just evolutionary biology manifesting itself and isn&#8217;t&#8230; aren&#8217;t you guys just using each other?

> **译**：Lex Fridman：难道爱不也只是进化生物学的自我展现吗？难道你们俩不也只是在互相利用吗？

**Peter Steinberger** `[02:37:49]`: And then, yeah, and the project is all just glue of a few different dependencies-

> **译**：Peter Steinberger：然后，对啊，这个项目其实全都是由几个不同依赖项粘合在一起的胶水——

**Lex Fridman** `[02:37:52]`: Yeah

> **译**：Lex Fridman：对。

**Peter Steinberger** `[02:37:53]`: &#8230; and there&#8217;s nothing original. Why do people&#8230; Well, you know, isn&#8217;t Dropbox just FTP with extra steps?

> **译**：Peter Steinberger：——而且没有任何原创性。为什么人们……好吧，你知道的，难道 Dropbox 不就是加了点附加步骤的 FTP 吗？

**Lex Fridman** `[02:38:00]`: Yeah.

> **译**：Lex Fridman：对。

**Peter Steinberger** `[02:38:01]`: I found it surprising where I had this I had a shoulder operation a few months ago, so.

> **译**：Peter Steinberger：我发现了一件让我惊讶的事，几个月前我做了一次肩膀手术，所以。

**Lex Fridman** `[02:38:06]`: Mm-hmm.

> **译**：Lex Fridman：嗯嗯。

**Peter Steinberger** `[02:38:08]`: And the model rarely used Heartbeat, but then I was in the hospital, and it knew that I had the operation and it checked up on me. It&#8217;s like, &#8220;Are you okay?&#8221; And I just&#8230; It&#8217;s like, again, apparently, like, if something&#8217;s significant in the context, that triggered the Heartbeat when it rarely used the Heartbeat&#8230;. And it does that sometimes for people, and that just makes it a lot more relatable.

> **译**：Peter Steinberger：模型平时很少使用心跳功能，但当时我在医院里，它知道我做过手术，于是它主动来看望我。它说：“你还好吗？”我当时就……这就像，显然，如果上下文中有什么重要的事情发生，就会触发平时很少使用的心跳功能……它有时会这样对待人们，这让它显得有人情味得多。

**Lex Fridman** `[02:38:36]`: Let me look this up on Perplexity, how OpenCall works just to see if I&#8217;m missing any of the stuff. Local agent run time, high-level architecture. There&#8217;s&#8230; Oh, we haven&#8217;t talked much about skills, I suppose. Skill hub, the tools in the skill lair, but that&#8217;s definitely a huge component and there&#8217;s a huge growing set of skills-

> **译**：Lex Fridman：让我在 Perplexity 上查一下 OpenClaw 是如何运作的，看看我是不是漏掉了什么。本地智能体运行时，高层次架构。还有……哦，我想我们还没怎么聊过技能（skills）。技能中心、技能库里的工具，但这绝对是一个巨大的组件，而且有一组庞大且不断增长的技能——

**Peter Steinberger** `[02:38:55]`: You know, you know what I love? That half a year ago, like everyone was talking about MCPs-

> **译**：Peter Steinberger：你知道吗，你知道我最喜欢什么吗？半年前，好像每个人都在讨论 MCP——

**Lex Fridman** `[02:39:02]`: Yeah

> **译**：Lex Fridman：对。

**Peter Steinberger** `[02:39:02]`: &#8230; and I was like, &#8220;Screw MCPs. Every MCP would be better as a CLI.&#8221; And now this stuff doesn&#8217;t even have MCP support. I mean, it, it has with asterisks, but not in the core lair, and nobody&#8217;s complaining.

> **译**：Peter Steinberger：……而我的态度是：“去他的 MCP。任何一个 MCP 用 CLI（命令行界面）来实现都会更好。”现在这些东西甚至都没有内置 MCP 支持。我的意思是，它、它带有一些星号备注，但不在核心层，而且也没有人在抱怨。

**Lex Fridman** `[02:39:23]`: Mm-hmm.

> **译**：Lex Fridman：嗯哼。

**Peter Steinberger** `[02:39:24]`: So my approach is if you want to extend the model with more features, you just build a CLI and the model can call the CLI, probably gets it wrong, calls the help menu, and then on demand loads into the context what it needs to use the CLI. It just needs a sentence to know that the CLI exists if it&#8217;s something that the model doesn&#8217;t know about default. And even for a while, I, I didn&#8217;t really care about skills, but skills are actually perfect for that because they, they boil down to a single sentence that explains the skill and then the model loads the skill, and that explains the CLI, and then the model uses the CLI. Some skills are, like raw, but most of the time, networks.

> **译**：Peter Steinberger：所以我的方法是，如果你想为模型扩展更多功能，你只需构建一个 CLI，模型就可以调用这个 CLI。它可能有时会弄错，调出帮助菜单，然后按需将使用 CLI 所需的内容加载到上下文中。如果这是模型默认不知道的事情，它只需要一句话就能知道该 CLI 的存在。甚至有一段时间，我、我其实并不关心 skills（技能），但 skills 实际上非常适合这一点，因为它们可以归结为一句话来解释该技能，然后模型加载该技能，这就解释了该 CLI，接着模型就可以使用该 CLI 了。有些 skills 比较原始，但大多数时候，网络交互都是如此。

**Lex Fridman** `[02:40:16]`: It&#8217;s interesting um, I&#8217;m asking Perplexity MCP versus skills, because this kind of requires a hot take that&#8217;s quite recent, because your general view is MCPs are dead-ish. So MCPs is a more structured thing. So if you listen to Perplexity here, MCP is what can I reach? So APIs, database services files via protocol. So a structured protocol of how you communicate with a thing, and then skills is more how should I work? Procedures, hostile helper scripts and prompts are often written in a kind of semi-structured natural language, right? And so technically skills could replace MCP if you have a smart enough model.

> **译**：Lex Fridman：这很有趣，嗯，我拿 Perplexity 的 MCP 与 skills 做个对比，因为这需要一个相当新鲜的犀利观点，而你总体的观点是 MCP 基本上已经过时了。所以 MCP 是一种更具结构化的东西。因此，如果你听听 Perplexity 的说法，MCP 就是我能触及的东西：通过协议连接的 API、数据库服务、文件。这是一种关于你如何与某物进行通信的结构化协议；而 skills 则更多关于我应该如何工作：流程、敌意辅助脚本和提示词通常以某种半结构化的自然语言编写，对吧？因此，从技术上讲，如果你拥有足够聪明的模型，skills 完全可以替代 MCP。

**Peter Steinberger** `[02:41:00]`: I think the main beauty is, is that models are really good at calling Unix commands. So if you just add another CLI, that&#8217;s just another Unix command in the end. And MCP is&#8230; That has to be added in training. That&#8217;s not a very natural thing for the model. It requires a very specific syntax. And the biggest thing, it&#8217;s not composable. So imagine if I have a service that gives me better data and gives me the temperature, the average temperature, rain, wind and all the other stuff, and I get like this huge blob back. As a model, I always have to get the huge blob back. I have to fill my context with that huge blob and then pick what I want. There&#8217;s no way for the model to naturally filter unless I think about it proactively and add a filtering way into my MCP.

> **译**：Peter Steinberger：我认为其最大的美妙之处在于，模型非常擅长调用 Unix 命令。因此，如果你只是添加另一个 CLI，归根结底它也只是另一个 Unix 命令。而 MCP 必须在训练中加入，这对模型来说并不是一件很自然的事情，它需要非常特定的语法。最重要的一点是，它不可组合。所以想象一下，如果我有一个服务，它能给我更好的数据，还能给我温度、平均温度、降雨量、风力以及所有其他东西，然后我得到了这样一个巨大的数据块。作为模型，我总是必须拿到这个巨大的数据块，我必须用这个巨大的数据块填满我的上下文，然后挑选我想要的东西。模型无法自然地进行过滤，除非我积极地去思考，并在我的 MCP 中加入一种过滤方法。

**Peter Steinberger** `[02:41:53]`: But if I would build the same as a CLI and it would give me this huge blob, it could just add a JQ command and filter itself and then only, only get me what I actually need. Or maybe even compose it into a script to, like do some calculations with the temperature and only give me the exact output and the mo- and the&#8230; you have no context pollution. Again, you can solve that with like sub-agents and more charades, but it&#8217;s just like workarounds for something that might not be the optimal way. There&#8217;s&#8230; It definitely it was, you know, it was good that we had MCPs because it pushed a lot of companies towards building APIs and now I, I can like look at an MCP and just make it into a CLI.

> **译**：Peter Steinberger：但如果我把相同的东西构建为一个 CLI，它给我返回这个巨大的数据块，模型就可以直接添加一个 JQ 命令并自行过滤，然后只获取我真正需要的东西。或者甚至把它组合成一个脚本，用来对温度进行一些计算，只给出精确的输出，而且——你不会有任何上下文污染。当然，你可以通过子智能体和更多的花招来解决这个问题，但这只是一种针对可能并非最优解的方法的变通方案。有……好歹我们曾拥有过 MCP 这点确实不错，因为它推动了许多公司去构建 API，现在我、我就可以看一眼某个 MCP，然后把它变成一个 CLI。

**Lex Fridman** `[02:42:37]`: Mm-hmm.

> **译**：Lex Fridman：嗯哼。

**Peter Steinberger** `[02:42:37]`: But this, this inherent problem that MCPs by default clutter up your context. Plus the fact that most MCPs are not made good, in general make it just not a very useful paradigm. There&#8217;s some exceptions like Playwright for example that requires state and it&#8217;s actually useful. That is an acceptable choice.

> **译**：Peter Steinberger：但这种固有的问题——即 MCP 默认会使你的上下文杂乱不堪——再加上大多数 MCP 做得并不好的事实，使得它总体上并不是一个非常实用的范式。也有一些例外，比如需要状态的 Playwright，它确实很有用。这是一个可以接受的选择。

**Lex Fridman** `[02:43:05]`: So Playwright you use for browser use, which I think is c- already in OpenClaw is quite incredible, right?

> **译**：Lex Fridman：所以你把 Playwright 用于浏览器操作，我认为这在 OpenClaw 中已经非常不可思议了，对吧？

**Peter Steinberger** `[02:43:11]`: Yeah.

> **译**：Peter Steinberger：对。

**Lex Fridman** `[02:43:12]`: You can basically do everything, most things you can think of using browser use.

> **译**：Lex Fridman：你基本上可以做到所有事情，你可以用 browser use 想到的大多数事情。

**Peter Steinberger** `[02:43:17]`: That, that gets into the whole arch of every app is just a very slow API now, if they want or not. And that through personal agents a lot of apps will disappear. You know, like I had a&#8230; I built a CLI for Twitter. I mean, I- I just reverse engineered their website and used the internal API, which is not very allowed.

> **译**：Peter Steinberger：这、这就引出了这样一个宏大趋势：不管愿不愿意，现在每个应用都只是一个非常缓慢的 API。通过个人智能体，许多应用将会消亡。你知道，就像我曾——我为 Twitter 写了一个 CLI。我的意思是，我——我只是逆向工程了他们的网站并使用了内部 API，这是不太被允许的。

**Lex Fridman** `[02:43:50]`: It&#8217;s called Bird, short-lived.

> **译**：Lex Fridman：它叫 Bird，寿命很短。

**Peter Steinberger** `[02:43:53]`: It was called Bird, because the bird had to disappear.

> **译**：Peter Steinberger：它叫 Bird，因为那只鸟（Twitter 的标志）不得不消失。

**Lex Fridman** `[02:43:57]`: The, the wings were clipped.

> **译**：Lex Fridman：它的翅膀被剪断了。

**Peter Steinberger** `[02:43:59]`: All they did is they just made access slower. Yeah, not tak- you&#8217;re not actually taking a feature away, but now inst- if, if your agent wants to read a tweet, it actually has to open the browser and read the tweet. And it will still be able to read the tweet. It will just take longer. It&#8217;s not like you are making something that was possible, not possible. No. Now, it&#8217;s just taking&#8230; Now it&#8217;s just a bit slower. So, so it doesn&#8217;t really matter if your service wants to be an API or not. If I can access it in the browser&#8230;&#8230; easy API. It&#8217;s a slow API.

> **译**：Peter Steinberger：他们所做的只是让访问变慢了。是的，并没有拿走某个功能，但现在，如果、如果你的智能体想要阅读一条推文，它实际上必须打开浏览器去阅读那条推文。它依然能够阅读推文，只是需要花费更多时间。这并不是说你把原本可能的事情变成不可能了。不，现在，这只是需要……现在它只是变慢了一点点。所以，你的服务是想成为一个 API 还是别的什么，其实已经无所谓了。如果我能在浏览器里访问它……这就是一个简单的 API。它是一个缓慢的 API。

**Lex Fridman** `[02:44:35]`: Can you empathize with their situation? Like, what would you do if you were Twitter, if you were X? Because they&#8217;re basically trying to protect against other large companies scraping all their data.

> **译**：Lex Fridman：你能对他们的处境感同身受吗？比如，如果你是 Twitter，如果你是 X，你会怎么做？因为他们基本上是在试图防范其他大公司抓取他们所有的数据。

**Peter Steinberger** `[02:44:45]`: Yeah.

> **译**：Peter Steinberger：对。

**Lex Fridman** `[02:44:46]`: But in so doing, they&#8217;re cutting off like a million different use cases for smaller developers that actually want to use it for helpful cool stuff.

> **译**：Lex Fridman：但在此过程中，他们却切断了成千上万个希望将其用于有用、炫酷的小型开发者的各种用例。

**Peter Steinberger** `[02:44:54]`: I think that if you have a very low per day baseline per account that allows read-only access would solve a lot of problems. There&#8217;s plenty, plenty of automations where people create a bookmark and then use OpenClaw to, like, find the bookmark, do research on it, and then send you an email-

> **译**：Peter Steinberger：我认为，如果你为每个账户设置一个非常低但允许只读访问的每日基准限制，就能解决很多问题。有很多很多自动化场景，人们创建一个书签，然后使用 OpenClaw 去寻找该书签，对其进行研究，接着给你发一封电子邮件——

**Lex Fridman** `[02:45:16]`: Mm-hmm

> **译**：Lex Fridman：嗯哼。

**Peter Steinberger** `[02:45:16]`: &#8230; with, like, more details on it or a summary. That&#8217;s a cool approach. I also want all my bookmarks somewhere to search. I would still like to have that.

> **译**：Peter Steinberger：……其中包含更多细节或摘要。这是一种很酷的方法。我也希望在某个地方搜索我的所有书签。我依然希望拥有这个功能。

**Lex Fridman** `[02:45:26]`: So, read-only access for the bookmarks you make on X. That seems like an incredible application because a lot of us find a lot of cool stuff on X, we bookmark, that&#8217;s the general purpose of X. It&#8217;s like, holy shit, this is awesome. Oftentimes, you bookmark so many things you never look back at them.

> **译**：Lex Fridman：所以，针对你在 X 上创建的书签提供只读访问权限。这似乎是一个不可思议的应用，因为我们很多人在 X 上发现了许多很酷的东西并将其加入书签，这就是 X 的主要用途。那种感觉就像是，天哪，这太棒了。通常情况下，你加了那么多书签，却从来不会回头去看它们。

**Peter Steinberger** `[02:45:40]`: Yeah.

> **译**：Lex Fridman：如果能有一些工具来组织它们并允许你对其进行进一步研究，那就太好了。

**Lex Fridman** `[02:45:40]`: It would be nice to have tooling that organizes them and allows you to research it further.

> **译**：如果能有一些工具来对它们进行组织并让你进一步深入研究，那就太好了。

**Peter Steinberger** `[02:45:44]`: Yeah, I mean, and to be frank, I, I mean, I, I told Twitter proactively that, &#8220;Hey, I built this and there&#8217;s a need.&#8221; And they&#8217;ve been really nice, but also like, &#8220;Take it down.&#8221; Fair. Totally fair. But I hope that this woke up the team a little bit that there&#8217;s a need. And if all you do is making it slower, you&#8217;re just reducing access to your platform. I&#8217;m sure there&#8217;s a better way. I also, I&#8217;m very much against any automation on Twitter. If you tweet at me with AI, I will block you. No first strike. As soon as it smells like AI, and AI still has a smell.

> **译**：彼得·斯坦伯格：我的意思是，坦白讲，我主动告诉推特团队：“嘿，我开发了这个，市场有这个需求。”他们人很好，但也说：“请把它下架。”挺合理的，完全合理。但我希望这能给他们团队敲响警钟，让他们意识到市场确实有需求。如果你们的唯一对策就是让它变得更慢，那你们只是在减少大家访问你们平台的机会。我相信一定有更好的办法。另外，我非常反对在推特上进行任何形式的自动化。如果你用 AI 给发推特，我会直接拉黑你。没有警告期，只要它闻起来有 AI 的味道——AI 现在确实还有一股 AI 味。

## AI slop

**Lex Fridman** `[02:46:31]`: Mm-hmm.

> **译**：莱克斯·弗里德曼：嗯哼。

**Peter Steinberger** `[02:46:32]`: Especially on tweets. It&#8217;s very hard to tweet in a way that does look completely human.

> **译**：彼得·斯坦伯格：尤其是在推特上。要想发成像模像样的完全由真人写的推文，其实非常困难。

**Lex Fridman** `[02:46:38]`: Mm-hmm.

> **译**：莱克斯·弗里德曼：嗯哼。

**Peter Steinberger** `[02:46:38]`: And then I block. Like, I have a zero tolerance policy on that. And I think it would be very helpful if they, if, like, tweets done via API would be marked. Maybe there&#8217;s some special cases where&#8230; But, and there should be, there should be a very easy way for agents to get their own Twitter account. Um&#8230;

> **译**：彼得·斯坦伯格：然后我就会拉黑。听着，我对这种事采取零容忍政策。而且我认为，如果通过 API 发布的推文能被加上明确的标记，那将非常有用。也许在某些特殊情况下……但是，而且应该为智能体提供一种非常简单的方式来获取它们自己的推特账号。嗯……

**Lex Fridman** `[02:47:04]`: Mm-hmm.

> **译**：莱克斯·弗里德曼：嗯哼。

**Peter Steinberger** `[02:47:07]`: We, we need to rethink social platforms a little bit if, if, if we, we, we go towards a future where everyone has their agent and agents maybe have their own Instagram profiles or Twitter accounts, so I can, like, do stuff on my behalf. I think it should very clearly be marked that they are doing stuff on my behalf and it&#8217;s not me. Because content is now so cheap. Eyeballs are the expensive part. And I find it very triggering when I read something and then I&#8217;m like, oh, no, this smells like AI.

> **译**：彼得·斯坦伯格：如果我们走向这样一个未来——每个人都有自己的智能体，而智能体可能也有自己的 Instagram 个人主页或推特账号，以便它们能代表我处理各种事情——我们就必须重新思考社交平台。我认为应该非常明确地标出这些内容是它们代表我做的，而不是我本人亲自发的。因为现在内容成本太低了，注意力（眼球）才是昂贵的部分。当我读到某些内容时，如果脑子里突然冒出“哦不，这有 AI 味”，我会觉得非常膈应。

**Lex Fridman** `[02:47:41]`: Yeah. Like, where, where is this headed in terms of what we value about the human experience? It feels like we&#8217;ll, we&#8217;ll move more and more towards in-person interaction and we&#8217;ll just communicate. We&#8217;ll talk to our AI agent to, to accomplish different tasks, to learn about different things, but we won&#8217;t value online interaction because there&#8217;ll be so much AI slob that smells and so many bots that it&#8217;s difficult.

> **译**：莱克斯·弗里德曼：对啊。就像，从我们对人类体验的价值观来看，这究竟会走向何方？感觉我们会越来越倾向于面对面的真人互动。我们将通过和 AI 智能体对话来完成各种任务、了解各种事物，但我们不会再重视网上的互动，因为网上充斥着散发着 AI 味的垃圾内容和无数的机器人，让人极难辨别。

**Peter Steinberger** `[02:48:15]`: Well, if it&#8217;s smart, then it shouldn&#8217;t be difficult to filter. And then I can look at it if I want to. But yeah, this is, like, a big thing we need to solve right now. E- especially on this project, I get so many emails that are, let&#8217;s say nicely, agentically written.

> **译**：彼得·Steinberger：嗯，如果智能体足够聪明，那过滤起来应该不难。然后如果我想看，我随时可以看。不过是的，这是我们现在需要解决的一个大问题。特别是在这个项目上，我收到了太多邮件，委婉点说，它们全都是“智能体味”十足。

**Lex Fridman** `[02:48:36]`: Yeah.

> **译**：莱克斯·弗里德曼：对。

**Peter Steinberger** `[02:48:36]`: But I much rather read your broken English than your AI slob. You know, of course there&#8217;s a human behind it, and yet they, they prompt it. I&#8217;d much rather read your prompt than what came out. Um, I think we&#8217;re reaching a point where I value typos again.

> **译**：彼得·斯坦伯格：但我宁愿读你那结结巴巴的英文，也不愿看你的 AI 垃圾。你知道的，这背后当然是个人，但他们只是在不断发提示词。我宁愿读你的提示词，也不想看生成出来的成品。嗯，我觉得我们正在迎来一个重新开始珍视拼写错误的时代。

**Lex Fridman** `[02:48:56]`: Yeah.

> **译**：莱克斯·弗里德曼：对啊。

**Peter Steinberger** `[02:48:56]`: Like&#8230; Like, and I, I mean, it also took me a while to, like, come to the realization. I, on my blog I experimented with creating a blog post with agents and ultimately it took me about the same time to, like, steer agent towards something I like. But it missed the nuances that, how I would write it. You know, you can like, you can steer it towards your style, but it&#8217;s not gonna be all your style. So, I, I completely moved away from that. I, I, everything, everything I blog is organic, handwritten and maybe, maybe I, I, I use AI as a fix my worse typos. But there&#8217;s value in the rough parts of an actual human.

> **译**：彼得·斯坦伯格：就像……而且，我也花了一段时间才意识到这一点。我曾在自己的博客上尝试用智能体来写博客文章，最终发现，引导智能体写出我喜欢的东西所花费的时间，和我自己写差不多。而且它还丢失了我自己写作时所特有的细微差别。你知道的，你可以引导它模仿你的风格，但它永远不会完全是你的风格。所以，我彻底放弃了这种做法。我博客上发表的一切都是完全有机的、手写的，也许……也许我只是用 AI 来帮我纠正一些严重的拼写错误。但是，真人创作中那些粗糙的部分，本身就有着巨大的价值。

**Lex Fridman** `[02:49:53]`: Isn&#8217;t that awesome? Isn&#8217;t that beautiful? That now because of AI we value the raw humanity in each of us more.

> **译**：莱克斯·弗里德曼：这难道不是很棒吗？这难道不是很美妙吗？正因为有了 AI，我们现在才更加珍惜我们每个人身上那种未经雕琢的纯粹人性。

**Peter Steinberger** `[02:50:02]`: I also, I also realized this thing that I, I rave about AI and use it so much for anything that&#8217;s code, but I&#8217;m allergic if it&#8217;s stories.

> **译**：彼得·斯坦伯格：我也意识到一件事：我对 AI 赞不绝口，在任何写代码的场景下都频繁使用它，但如果涉及到讲故事，我就会本能地排斥。

**Lex Fridman** `[02:50:12]`: Right. Yeah.

> **译**：莱克斯·弗里德曼：对的，没错。

**Peter Steinberger** `[02:50:14]`: Also, documentation, still fine with AI. You know, better than nothing.

> **译**：彼得·斯坦伯格：还有文档，用 AI 写我依然觉得可以接受。你知道的，总比没有强。

**Lex Fridman** `[02:50:17]`: And for now it&#8217;s still i- it applies in the mi- in the visual medium too. It&#8217;s fascinating how allergic I am to even a little bit of AI slob in in video and images. It&#8217;s useful, it&#8217;s nice if it&#8217;s like a little component of like-

> **译**：莱克斯·弗里德曼：而且就目前而言，这种情况在视觉媒介中也同样适用。真有意思，我对视频和图片里哪怕只有一点点 AI 垃圾味也感到非常排斥。当然，如果它只是作为一个小组件——

**Peter Steinberger** `[02:50:32]`: Or even, even those images. The, like, all these infographics and stuff, the-&#8230; they trigger me so hard.

> **译**：彼得·斯坦伯格：或者甚至，甚至是那些图片。就像所有这些信息图表之类东西，它们真的让我极度反感。

**Lex Fridman** `[02:50:38]`: Yeah.

> **译**：莱克斯·弗里德曼：对。

**Peter Steinberger** `[02:50:39]`: Like, it immediately makes me think less of your content. And it &#8230; They were novel for, like, one week and now it just screams slop.

> **译**：彼得·斯坦伯格：它会让我瞬间觉得你的内容含金量下降了。而且它们……新鲜劲儿也就持续了一个星期，现在看来这就纯粹是垃圾信息的代名词。

**Lex Fridman** `[02:50:50]`: Yeah.

> **译**：莱克斯·弗里德曼：对啊。

**Peter Steinberger** `[02:50:51]`: Even- even if people work hard on it, using &#8230; And I- I have some on my blog post, you know, in the- in the time where I- I explored this new medium. But now, they trigger me as well. It&#8217;s like, yeah, this is &#8230; This just screams AI slop. I-

> **译**：彼得·斯坦伯格：哪怕……哪怕人们在这上面付出了很多努力，使用了……而且我我的博客里也放过一些，你知道的，正是在我探索这种新媒介的时期。但现在，它们同样会触动我的敏感神经。感觉就是：“没错，这……这简直就是满屏的 AI 垃圾。”我——

**Lex Fridman** `[02:51:06]`: What&#8230; I don&#8217;t know what that is, but I went through that too. I was really excited by the diagrams. And then I realized, in order to remove from them hallucinations, you actually have to do a huge amount of work. And you&#8217;re just using it to draw the better diagrams, great. And then I&#8217;m proud of the diagram. I&#8217;ve used them for literally, like, ki- ki- kind of like you said for maybe a couple of weeks. And now I look at those, and I- I feel like I feel when I look at Comic Sans as a font or- or something like this.

> **译**：莱克斯·弗里德曼：什么……我不知道那是什么，但我也有过同样的经历。我曾经对这些图表兴奋不已。但后来我意识到，为了消除其中的幻觉，你实际上必须付出巨大的工作量。如果你只是用它来画出更好的图表，那倒还不错。然后我为这个图表感到自豪，正如你所说的那样，我大概用了—— literalmente——几周时间。现在我看着它们，感觉就像我看着 Comic Sans 这种字体，或者类似的东西一样。

**Lex Fridman** `[02:51:32]`: It&#8217;s like, &#8220;No, this is-&#8220;

> **译**：莱克斯·弗里德曼：就觉得：“不，这——”

**Peter Steinberger** `[02:51:35]`: It&#8217;s a smell.

> **译**：彼得·斯坦伯格：这就是一股味儿。

**Lex Fridman** `[02:51:35]`: &#8220;&#8230; this is fake. It&#8217;s fraudulent. There&#8217;s something wrong with it.&#8221; And it&#8230;

> **译**：莱克斯·弗里德曼：——这是假的。这是欺诈。这里面有问题。”然后它……

**Peter Steinberger** `[02:51:41]`: It&#8217;s a smell.

> **译**：彼得-斯坦伯格：这就是一股味儿。

**Lex Fridman** `[02:51:42]`: It&#8217;s a smell.

> **译**：莱克斯·弗里德曼：这就是一股味儿。

**Peter Steinberger** `[02:51:44]`: It&#8217;s a smell.

> **译**：彼得·斯坦伯格：这就是一股味儿。

**Lex Fridman** `[02:51:44]`: And it&#8217;s awesome because it re- it reminds you that we know. There&#8217;s so much to humans that&#8217;s amazing and we know that. And we- we know it. We know it when we see it. And so that gives me a lot of hope, you know? That gives me a lot of hope about the human experience. It&#8217;s not going to be damaged by &#8230; It&#8217;s only going to be empowered as tools by AI. It&#8217;s not going to be damaged or limited or somehow altered to where it&#8217;s no longer human. So &#8230; Uh, I need a bathroom break. Quick pause. You mentioned that a lot of the apps might be basically made obsolete. Do you think agents will just transform the entire app market?

> **译**：莱克斯·弗里德曼：这太棒了，因为它提醒了我们：我们有鉴赏力。人类身上有太多了不起的东西，我们心知肚明。我们一眼就能认出来。所以这让我对人类体验充满了希望，你知道吗？这让我对人类的体验充满信心。它不会被 AI 破坏——它只会因 AI 成为更强大的工具。它不会被损害、局限或以某种方式篡改得不再具有人性。所以……呃，我需要去趟洗手间，暂停一下。你之前提到很多应用可能基本上都会变得过时。你认为智能体会彻底颠覆整个应用市场吗？

## AI agents will replace 80% of apps

**Peter Steinberger** `[02:52:30]`: Yeah. Uh, I noticed that on Discord, that people just said how their &#8230; like, what they build and what they use it for. And it&#8217;s like, why do you need MyFitnessPal when the agent already knows where I am? So, it can assume that I make bad decisions when I&#8217;m at, I don&#8217;t know, Waffle House, what&#8217;s around here? Or- or briskets in Austin.

> **译**：彼得·斯坦伯格：是的。呃，我在 Discord 上注意到，大家都在讨论他们开发了什么以及用它来做什么。比如，既然智能体已经知道我在哪里了，为什么我还需要 MyFitnessPal？所以，它可以默认当我身处——我不知道，比如 Waffle House（华夫屋），或者奥斯汀的烤牛胸肉店这种地方时，我就会做出不明智的饮食决定。

**Lex Fridman** `[02:52:57]`: There&#8217;s no bad decisions around briskets, but yeah.

> **译**：莱克斯·弗里德曼：面对烤牛胸肉，怎么会做出不明智的决定呢，不过确实如此。

**Peter Steinberger** `[02:53:00]`: No, that&#8217;s the best decision, honestly. Um-

> **译**：彼得·斯坦伯格：不，说实话，那绝对是最好的决定。嗯——

**Lex Fridman** `[02:53:03]`: Your agent should know that.

> **译**：Lex Fridman：你的智能体应该知道这一点。

**Peter Steinberger** `[02:53:04]`: But it can, like &#8230; It can modify my- my gym workout based on how well I slept, or if I&#8217;m &#8230; if I have stress or not. Like, it has so much more context to make even better decisions than any of this app even could do.

> **译**：Peter Steinberger：但它可以……它可以根据我的睡眠质量、或者我是否有压力，来修改我的健身计划。它拥有如此多的上下文，能够做出比任何现有应用都更好的决策。

**Lex Fridman** `[02:53:18]`: Mm-hmm.

> **译**：Lex Fridman：嗯哼。

**Peter Steinberger** `[02:53:19]`: It could show me UI just as I like. Why do I still need an app to do that? Why do I have to &#8230; Why should I pay another subscription for something that the agent can just do now? And why do I need my- my Eight Sleep app to control my bed when I can tell the a- &#8230; tell the agent to &#8230; You know, the agent already knows where I am, so he can, like, turn off what I don&#8217;t use.

> **译**：Peter Steinberger：它甚至可以按我喜欢的样式向我展示界面。为什么我还需要专门的应用来做这件事？为什么我必须……为什么我要为智能体现在就能做到的事情支付另一笔订阅费？为什么当我可以告诉智能体时，还需要用 Eight Sleep 应用来控制我的床？你知道的，智能体已经知道我在哪里，所以它可以关闭我没在使用的设备。

**Lex Fridman** `[02:53:45]`: Mm-hmm.

> **译**：Lex Fridman：嗯哼。

**Peter Steinberger** `[02:53:47]`: And I think that will &#8230; that will translate into a whole category of apps that are no longer &#8230; I will just naturally stop using because my agent can just do it better.

> **译**：Peter Steinberger：而且我认为这将会……这将会转化为一大类我自然而然会停止使用的应用，因为我的智能体可以做得更好。

**Lex Fridman** `[02:54:00]`: I think you said somewhere that it might kill off 80% of apps.

> **译**：Lex Fridman：我记得你在哪里说过，它可能会消灭 80% 的应用。

**Peter Steinberger** `[02:54:04]`: Yeah.

> **译**：Peter Steinberger：对。

**Lex Fridman** `[02:54:05]`: Don&#8217;t you think that&#8217;s a gigantic transformative effect on just all software development? So that means it might kill off a lot of software companies.

> **译**：Lex Fridman：难道你不认为这对整个软件开发来说是一个巨大的变革性影响吗？这意味着它可能会消灭许多软件公司。

**Peter Steinberger** `[02:54:13]`: Yeah. Um-

> **译**：Peter Steinberger：对的。嗯——

**Lex Fridman** `[02:54:16]`: It&#8217;s a scary thing. So, like, do you think about the impact that has on the economy? On just the ripple effects it has to society? Transforming who builds what tooling. It empowers a lot of users to get stuff done, to get stuff more efficiently, to get it done cheaper.

> **译**：Lex Fridman：这挺可怕的。那么，你是否考虑过它对经济的影响？对社会的连锁反应？它改变了谁来构建什么工具，并赋能大量用户更高效、更便宜地完成任务。

**Peter Steinberger** `[02:54:41]`: It&#8217;s also new services that we will need, right? For example, I want my agent to have an allowance. Like, you solve problems for me, here&#8217;s like 100 bucks in order to solve problems for me. And if I tell you to order me food, maybe it uses a service. Maybe it uses something like rent-a-human to, like, just get that done for me.

> **译**：Peter Steinberger：这也是我们需要的新服务，对吧？例如，我希望我的智能体有一笔零花钱。比如，你为我解决问题，这里是 100 美元作为报酬。如果我让你帮我订餐，它可能会使用某种服务，或者使用类似“雇佣人类”（rent-a-human）之类的方式来帮我搞定。

**Lex Fridman** `[02:55:06]`: Mm-hmm.

> **译**：Lex Fridman：嗯哼。

**Peter Steinberger** `[02:55:06]`: I don&#8217;t actually care. I care about solve my problem. There&#8217;s space for- for new companies to solve that well. Maybe don&#8217;t &#8230; Not all apps disappear. Maybe some transform into being API.

> **译**：Peter Steinberger：我其实并不在乎具体怎么做，我只在乎问题是否被解决。这其中有孕育新公司来完美解决问题的空间。也许并非……并非所有应用都会消失，有些可能会转型为 API。

**Lex Fridman** `[02:55:21]`: So, basically, apps that rapidly transform in being agent-facing. So, there&#8217;s a real opportunity for, like, Uber Eats, that we just used earlier today. It- it&#8217;s companies this, of which there&#8217;s many. Who gets there fastest to being able to interact with OpenClaw in a way that&#8217;s the m- the most natural, the easiest?

> **译**：Lex Fridman：所以，基本上，那些能够迅速转型为面向智能体（agent-facing）的应用将大有可为。比如我们今天早些时候刚用过的 Uber Eats，这就是其中之一。有许多这样的公司，谁能最快、最自然、最轻松地与 OpenClaw 进行交互？

**Peter Steinberger** `[02:55:50]`: Yeah. And also, apps will become API if they want or not. Because my agent can figure out how to use my phone. I mean, on- on the other side, it&#8217;s a little more tricky. On Android, that&#8217;s already &#8230; People already do that. And then we&#8217;ll just click the Order Uber for Me button for me. Or maybe another service. Or maybe there&#8217;s- there&#8217;s a &#8230; there&#8217;s an API I can call so it&#8217;s faster. Uh, I think that&#8217;s a space we&#8217;re just beginning to even understand what that means. And I &#8230; Again, I didn&#8217;t even &#8230; That was not something I thought of. Something that I- that I discovered as people use this, and it &#8230; We are still so early. But yeah, I think data is very important. Like, apps that can give me data, but that also can be API. Why do I need a Sonos app anymore when I can &#8230;

> **译**：Peter Steinberger：是的。而且，不管愿意与否，应用最终都会变成 API。因为我的智能体可以搞懂如何使用我的手机。另一方面，这其实有点棘手。在 Android 上，人们已经在这样做了。然后它就会帮我点击“为我订 Uber”的按钮，或者其他服务。或者也许有一个我可以调用的 API，这样会更快。呃，我认为这是一个我们才刚刚开始理解其含义的领域。而且……再次申明，我甚至没有想到这一点，这是我在人们的使用中发现的，而我们还处于极其早期的阶段。但话又说回来，我认为数据非常重要。比如那些能给我提供数据、同时也能作为 API 的应用。为什么当我……

**Peter Steinberger** `[02:56:44]`: when my agent can talk to the Sonos?&#8230; Speakers directly. Like my cameras, there&#8217;s like a crappy app, but they have, they have an API, so my agent uses the API now.

> **译**：Peter Steinberger：当我可以直接让智能体与 Sonos 音箱对话时，我还需要 Sonos 应用呢？就像我的摄像头一样，虽然有个糟糕的应用，但它们有 API，所以我的智能体现在直接使用 API。

**Lex Fridman** `[02:56:57]`: So it&#8217;s gonna force a lot of companies to have to shift focus. That&#8217;s kind of what the internet did, right? You have to rapidly rethink, reconfigure what you&#8217;re selling, how you&#8217;re making money.

> **译**：Lex Fridman：所以这将迫使许多公司转移重心。这有点像互联网当年所做的事情，对吧？你必须迅速重新思考、重新配置你所销售的产品以及你的盈利模式。

**Peter Steinberger** `[02:57:10]`: Yeah, and some companies were really not like that. For example, there&#8217;s no CLI for Google, so I had to like, do&#8230; have to do anything myself and build GAWK. That&#8217;s like a CLI for Google. And at the&#8230; Yeah, at the end user, they have to give me the emails because otherwise I cannot use their product. If I&#8217;m a company and I try to get Google data, Gmail, there&#8217;s a whole complicated process, to the point where sometimes startups acquire startups that went through the process, so they don&#8217;t- don&#8217;t have to work with Google for half a year to be certified to being able to access Gmail. But my agent can access Gmail because I can just connect to it. It&#8217;s still crappy because I need to, like, go through Google&#8217;s developer jungle to get a key, and that&#8217;s still annoying.

> **译**：Peter Steinberger：是的，有些公司确实不是这样的。例如，Google 没有提供 CLI，所以我不得不自己动手，构建了 GAWK，这就像是 Google 的命令行工具。最后……是的，终端用户必须把电子邮件交给我，否则我无法使用他们的产品。如果我是一家公司，试图获取 Google 的数据（比如 Gmail），那会经历一个非常复杂的流程，有时初创公司甚至会收购那些已经走完这个流程的公司，这样它们就不用花上半年时间去和 Google 合作、获得访问 Gmail 的认证了。但我的智能体可以访问 Gmail，因为我可以直接连接它。尽管这仍然很糟糕，因为我需要穿过 Google 的开发者丛林去获取密钥，这依然很烦人。

**Peter Steinberger** `[02:58:09]`: But they cannot prevent me. And worst case, my agent just clicks on the, on the website and gets the data out that way.

> **译**：Peter Steinberger：但他们无法阻止我。最坏的情况下，我的智能体直接去点击网站，然后通过这种方式把数据抓取出来。

**Lex Fridman** `[02:58:17]`: Through browsers?

> **译**：Lex Fridman：通过浏览器？

**Peter Steinberger** `[02:58:18]`: Yeah. I mean, I, I watch my agent happily click the I&#8217;m not a robot button. And there&#8217;s this, this whole&#8230; That&#8217;s gonna be&#8230; That&#8217;s gonna be more heated. You see companies like Cloudflare that try to prevent bot access. And in some ways, that&#8217;s useful for scraping. But in other ways, if I&#8217;m, I&#8217;m a personal user, I want that. You know, sometimes I, I use Codex and I, I read an article about modern React patterns, and it&#8217;s like a Medium article. I paste it in and the agent can&#8217;t read it because they block it. So then I have to copy-paste the actual text. Or in the future, I&#8217;ll learn that maybe I don&#8217;t click on Medium because it&#8217;s annoying, and I use other websites that actually are agent friendly.

> **译**：Peter Steinberger：对。我的意思是，我看着我的智能体开心地点击“我不是机器人”按钮。而且……这将会变得更加白热化。你会看到像 Cloudflare 这样的公司试图阻止机器人访问。在某些方面，这对防范爬虫是有用的；但在另一些方面，如果我是个普通个人用户，我是需要它的。你知道的，有时我使用 Codex 读一篇关于现代 React 模式的文章，那是一篇 Medium 文章，我把链接粘进去，但智能体读不了，因为它们被屏蔽了。所以接着我不得不手动复制粘贴实际文本。或者在未来，我会学到也许我不再点击 Medium，因为这太烦人了，我会转而使用对智能体更友好的其他网站。

**Peter Steinberger** `[02:59:12]`: So, uh-

> **译**：Peter Steinberger：所以，呃——

**Lex Fridman** `[02:59:13]`: There&#8217;s gonna be a lot of powerful, rich companies fighting back. So it&#8217;s really intere- You&#8217;re at the center, you&#8217;re the catalyst, the leader, and happen to be at the center of this kind of revolution where it&#8217;s get- gonna completely change how we interact with services with, with web. And so, like, there&#8217;s companies at Google that are gonna push back. I mean, there&#8217;s every major companies you could think of is gonna push back.

> **译**：Lex Fridman：会有很多强大且富有韬略的公司进行反击。所以这真的很奇妙……你正处于中心，你是催化剂、领头羊，恰好处于这场革命的中心，它将彻底改变我们与服务、与网页交互的方式。所以，Google 内部会有公司进行反击，你能想到的每一家大公司都会进行反击。

**Peter Steinberger** `[02:59:39]`: Even&#8230; Yeah, even search. Um, I now use, I think Perplexity or Brave as providers because Google really doesn&#8217;t make it easy to use Google without Google. I&#8217;m not sure if that&#8217;s the right strategy, but I&#8217;m not Google.

> **译**：Peter Steinberger：甚至……是的，包括搜索。嗯，我现在使用 Perplexity 或 Brave 作为提供商，因为 Google 确实让人很难在不用 Google 的情况下使用 Google。我不确定这是否是正确的策略，但我可不是 Google。

**Lex Fridman** `[02:59:58]`: Yeah, there&#8217;s a, there&#8217;s a nice balance from a big company perspective &#8217;cause if you push back too much for too long, you become Blockbuster and you lose everything to the Netflixes of the world. But some pushback is probably good during a revolution to see.

> **译**：Lex Fridman：是的，从大公司的角度来看，这里面有一个微妙的平衡，因为如果你反击得太猛、时间太久，你就会沦为百视达（Blockbuster），把一切都输给当今世界的 Netflix。不过在革命期间，适当的反击可能也是件好事，可以观察局势。

**Peter Steinberger** `[03:00:11]`: Yeah. But you see that, that&#8230; Like, this is something that the people want.

> **译**：Peter Steinberger：对。但你能看出……这正是人们所渴望的。

**Lex Fridman** `[03:00:14]`: Right.

> **译**：Lex Fridman：没错。

**Peter Steinberger** `[03:00:14]`: So-

> **译**：Peter Steinberger：所以——

**Lex Fridman** `[03:00:15]`: Yes.

> **译**：Lex Fridman：是的。

**Peter Steinberger** `[03:00:16]`: If I&#8217;m on the go, I don&#8217;t wanna open a calendar app. I just&#8230; I wanna tell my agent, &#8220;Hey, remind me about this dinner tomorrow night,&#8221; and maybe invite two of my friends and then maybe send a what- send a WhatsApp message to my friend. And I don&#8217;t need&#8230; I don&#8217;t want or need to open apps for that. I think that we passed that age, and now everything is, like, much more connected and, and fluid if those companies want it or not. And I think, well, the right companies will find ways to jump on the train, and other companies will perish.

> **译**：Peter Steinberger：如果我在路上，我不想打开日历应用。我只是……我想告诉我的智能体：“嘿，提醒我明天晚上有这个晚餐”，也许顺便邀请我的两个朋友，然后可能发个什——发个 WhatsApp 消息给我的朋友。我不需要……我不需要也不想为此打开应用。我认为我们已经过了那个时代，现在一切都变得更加互联、更加流畅，不管那些公司愿不愿意。我认为，正确的公司会找到顺应潮流的方法，而其他公司则会消亡。

## Will AI replace programmers?

**Lex Fridman** `[03:00:55]`: You got to listen to what the people want. We talked about programming quite a bit, and a lot of folks that are developers are really worried about their jobs, about their&#8230; About the future of programming. Do you think AI replaces programmers completely? Human programmers?

> **译**：Lex Fridman：你必须倾听人们的需求。我们讨论了不少关于编程的话题，许多身为开发者的朋友非常担心他们的工作、他们……编程的未来。你认为人工智能会完全取代程序员吗？人类程序员？

**Peter Steinberger** `[03:01:11]`: I mean, we&#8217;re definitely going in that direction. Programming is just a part of building products. So maybe, maybe AI does replace programmers eventually. But there&#8217;s so much more to that art. Like, what do you actually wanna build? How should it feel? How&#8217;s the architecture? I don&#8217;t think agents will replace all of that. Yeah, like, just the, the actual art of programming, it will, it will stay there, but it&#8217;s, it&#8217;s gonna be like knitting. You know? Like, people do that because they like it, not because it makes any sense. So the&#8230; I read this article this morning about someone that it&#8217;s okay to mourn our craft. And I can&#8230;

> **译**：Peter Steinberger：我的意思是，我们绝对在朝那个方向前进。编程只是构建产品的一部分。所以也许，也许人工智能最终真的会取代程序员。但这项艺术远不止于此。比如，你到底想构建什么？它应该有什么样的体验？架构应该怎样？我不认为智能体会取代所有这些。是的，比如编程本身的艺术，它会……它会留下来，但它会变得像织毛衣一样。你知道吗？人们做那件事是因为他们喜欢，而不是因为它有什么现实意义。所以我……我今天早上读到一篇文章，说我们可以为我们的手艺感到哀悼。我能……

**Peter Steinberger** `[03:02:04]`: A part of me very strongly resonates with that because in my past I, I spent a lot of time tinkering, just being really deep in the flow and just, like, cranking out code and, like, finding really beautiful solutions. And yes, in a way it&#8217;s, it&#8217;s sad because that will go away. And I also get a lot of joy out of just writing code and being really deep in my thoughts and forgetting time and space and just being in this beautiful state of flow. But you can get the same state of flow&#8230; I get a similar state of flow by working with agents and building and thinking really hard about problems. It is different-&#8230; but&#8230; And it&#8217;s okay to mourn it, but I mean, that&#8217;s not something we can fight. Like, there is&#8230; the world for a long time had a&#8230;

> **译**：Peter Steinberger：我内心很大一部分对此感同身受，因为在过去我花了很多时间自己琢磨，深深沉浸在心流中，疯狂地敲出代码，寻找真正漂亮的解决方案。是的，从某种程度上说这是令人难过的，因为这一切将不复存在。我也从编写代码、沉浸在深思中、忘却时间和空间、处于这种美妙的心流状态中获得了巨大的快乐。但你可以获得相同的心流……我通过与智能体合作、构建产品以及深入思考问题，也能获得类似的心流。虽然有所不同……但……哀悼它是可以理解的，但我的意思是，这不是我们所能抗拒的。就像……长期以来，世界上……

**Peter Steinberger** `[03:03:06]`: there was a lack of intelligence, if you s- if you see it like that, of people building things, and that&#8217;s why salaries of software developers reached stupidly high amounts and then will go away. There will still be a lot of demand for people that understand how to build things. It&#8217;s just that all this tokenized intelligence enables people to do a lot more, a lot faster. And it will be even more&#8230; even faster and even more because those things are continuously improving. We had similar things when&#8230; I mean, it&#8217;s probably not a perfect analogy, but when we created the steam engine, and they built all these factories and replaced a lot of manual labor, and then people revolted and broke the machines.

> **译**：Peter Steinberger：如果你这样看的话，从事构建工作的人才一直处于匮乏状态，这就是为什么软件开发者的薪水曾达到高得离谱的水平，而这种现象将不复存在。对于那些理解如何构建产品的人来说，仍然会有很大的需求。只是所有这些代币化（tokenized）的智能让人们能够以更快的速度做更多的事情。而且速度会更快、更多，因为这些技术在不断进步。我们经历过类似的情况——我的意思这可能不是个完美的类比，但当我们发明蒸汽机时，人们建造了所有的工厂，取代了大量的手工劳动，然后人们发起暴动，砸毁了机器。

**Peter Steinberger** `[03:04:04]`: Um, I- I can relate that if you very deeply identify that you are a programmer, that it&#8217;s scary and that it&#8217;s threatening because what you like and what you&#8217;re really good at is now being done by a soulless or not entity. But I don&#8217;t think you&#8217;re just a programmer. That&#8217;s a very limiting view of your craft. You are, you are still a builder.

> **译**：Peter Steinberger：嗯，我——我能理解，如果你把“程序员”作为你极度认同的身份，这会让人感到可怕和受到威胁，因为你喜欢的事物以及你真正擅长的领域现在正被一个没有灵魂的实体所取代。但我认为你不仅仅是个程序员。那是对你手艺的一种非常局限的看法。你仍然是一个建造者（builder）。

**Lex Fridman** `[03:04:40]`: Yeah, there&#8217;s a couple of things I want to say. So one is, I never&#8230; As you&#8217;re articulating this beautifully, I no- I&#8217;m realizing I never thought I would&#8230; the thing I love doing would be the thing that gets replaced. You hear these stories about these, like you said, with the steam engine. I&#8217;ve, I&#8217;ve spent so many, I don&#8217;t know, maybe thousands of hours poring over code and putting my heart and soul and, like, and just, like, some of my most painful and happiest moments were alone behind&#8230; I, I was an Emacs person for a long time. Man, Emacs. And, and then there&#8217;s an identity and there&#8217;s meaning, and there&#8217;s&#8230; Like, when I walk about the world, I don&#8217;t say it out loud, but I think of myself as a programmer. And to have that in a matter of months&#8230;

> **译**：Lex Fridman：是的，有几件事我想说。首先，我从没……正如你所优美地阐述的那样，我意识到我从没想过……我热爱的事物会成为被取代的对象。你听过这些故事，就像你刚才提到的蒸汽机那样。我花了很多、我不知道，也许数千个小时钻研代码，倾注了我的心血，而且……一些最痛苦和最快乐的时刻都是我独自在……我曾长期是 Emacs 的忠实拥趸。天哪，Emacs。这里面包含着身份认同、意义……比如，当我走在世界上时，我不会大声说出来，但我内心认为自己是一名程序员。而在短短几个月内，这一切……

**Lex Fridman** `[03:05:31]`: I mean, like you mentioned, April to November, it really is a leap that happened, a shift that&#8217;s happening. To have that completely replaced is is painful. It&#8217;s, it&#8217;s truly painful. But I also think programmers, builders more broadly, but what is, what is the act of programming? I, I think programmers are generally best equipped at this moment in history to learn the language, to empathize with agents, to learn the language of agents. To feel the CLI.

> **译**：Lex Fridman：我的意思是，正如你提到的，从 4 月到 11 月，这确实是一个飞跃，是一个正在发生的转变。这一切被完全取代是痛苦的，确实非常痛苦。但我同时也认为程序员，或者更广泛地说构建者——究竟什么是编程的行为？我认为在历史的这个节点上，程序员通常是最具备条件去学习这种语言、去与智能体产生共鸣、去学习智能体语言的人。去感受命令行（CLI）。

**Peter Steinberger** `[03:06:10]`: Yeah.

> **译**：Peter Steinberger：是的。

**Lex Fridman** `[03:06:11]`: Like, like to understand what is the thing you need, you the agent, need to do this task the best?

> **译**：Lex Fridman：就像……去理解你需要什么，你——智能体——为了最好地完成这项任务需要什么？

**Peter Steinberger** `[03:06:21]`: I think at some point it&#8217;s just gonna be called coding again, and it&#8217;s just gonna be the new normal.

> **译**：Peter Steinberger：我认为在某个时候，这会重新被称为“写代码”，并且它会成为新常态。

**Lex Fridman** `[03:06:25]`: Yeah.

> **译**：Lex Fridman：是的。

**Peter Steinberger** `[03:06:25]`: And yet, while I don&#8217;t write the code, I very much feel like I&#8217;m in the driver&#8217;s seat and I am, I am writing the code, you know? It&#8217;s just-

> **译**：Peter Steinberger：然而，虽然我没有亲自写代码，但我强烈地感觉自己坐在驾驶座上，我就是在写代码，你知道吗？这只是……

**Lex Fridman** `[03:06:37]`: You&#8217;ll still be a programmer. It&#8217;s just the activity of a programmer is, is different.

> **译**：Lex Fridman：你仍然是一名程序员。只是程序员的活动变得不同了。

**Peter Steinberger** `[03:06:41]`: Yeah, and because on X, the bubble, I mean, is mostly positive. On, on Mastodon and Bluesky, I don&#8217;t&#8230; I also use it less because oftentimes I got attacked for my blog posts. And I, I had stronger reactions in the past, now I can sympathize with those people more &#8217;cause, in a way I get it. It&#8230; In a way, I also don&#8217;t get it because it&#8217;s very unfair to grab onto the person that you see right now and unload all your fear and hate. It&#8217;s gonna be a change and it&#8217;s gonna be challenging, but it&#8217;s also&#8230; I don&#8217;t know. I find it incredibly fun and, and, and gratifying. And I can, I can use the new time to focus on much more details. I think the level of expectation of what we build is also rising because it&#8217;s just now&#8230; The default is now so much easier, so software is changing in many ways.

> **译**：Peter Steinberger：是的，而且因为在 X（推特）上，那个圈子里的大多数声音都是积极的。而在 Mastodon 和 Bluesky 上，我……我也用得比较少，因为我经常因为我的博客文章而受到攻击。过去我会有更强烈的反应，现在我更能同情那些人了，因为从某种程度上我理解。这……从某种程度上我也不能理解，因为抓住你眼前看到的这个人，将你所有的恐惧和恨意倾泻在他身上，这是非常不公平的。这将是一场变革，也将充满挑战，但它也……我不知道。我发现它极其有趣且令人满足。我可以利用节省下来的时间专注于更多的细节。我认为我们构建产品的期望值也在提高，因为现在默认标准变得容易得多，所以软件正在以许多方式发生改变。

**Peter Steinberger** `[03:07:45]`: There&#8217;s gonna be a lot more. And then you have all these people that are screaming, &#8220;Oh yeah, but what about the water?&#8221; You know? Like, I did a conference in Italy about the, the state of AI, and m- my whole motivation was to push people away from, don&#8217;t see yourself as an iOS developer anymore. You&#8217;re now a builder, and you can use your skills in many more ways. Also because apps are slowly going away. People didn&#8217;t like that. Like a lot of people didn&#8217;t like what I had to say. And I don&#8217;t think I was hyperbole, I was just like, &#8220;This is how I see the future.&#8221; Maybe this is not how it&#8217;s going to be, but I&#8217;m pretty sure a version of that will happen.

> **译**：Peter Steinberger：未来会有更多的产品。然后你会听到所有人都在尖叫：“哦，对了，那水耗呢？”你知道吗？比如，我在意大利办过一个关于人工智能现状的会议，我的全部动机就是引导人们不要再把自己看作 iOS 开发者。你现在是一个构建者，你可以通过更多的方式运用你的技能。这也是因为应用程序正在慢慢消亡。人们并不喜欢这样。很多人不喜欢我所说的话。我不认为我在夸大其词，我只是说：“这就是我眼中的未来。”也许未来不会是这样的，但我确信某种版本的未来一定会发生。

**Peter Steinberger** `[03:08:30]`: And the first question I got was, &#8220;Yeah, but what about the insane water use on data centers?&#8221; But then you actually sit down and do the maths, and then for most people if you just skip one burger per month, that compensates the, the CO2 output, or, like, the water use in equivalent of tokens. I mean, the maths is, is&#8230; the maths is tricky, and it depends if you add pre-training, then maybe it&#8217;s more than just one patty&#8230;. but it&#8217;s not off by a factor of 100, you know? So, so the&#8230; or like golf is still using way more water than all data centers together. So are you also hating people that play golf? Those people grab on anything that they think is bad about AI without seeing the potential things that might be good about AI.

> **译**：Peter Steinberger：而我收到的第一个问题是，“对啊，那数据中心疯狂的用水量怎么办？”但当你真正坐下来算一笔账就会发现，对于大多数人来说，只要你每个月少吃一个汉堡，就能抵消掉那些等同于 token 耗电量的二氧化碳排放或用水量。我的意思是，这笔账其实挺微妙的，如果你把预训练的消耗也算进去，可能就不止是一个汉堡肉饼了……但它绝对不会偏离个上百倍，对吧？所以，或者说高尔夫球消耗的水资源其实比所有数据中心加起来还要多得多。那你们是不是也同样痛恨那些打高尔夫球的人？这些人总是抓住任何他们认为 AI 不好的地方不放，却完全看不见 AI 可能带来的积极潜力。

**Lex Fridman** `[03:09:23]`: Mm-hmm.

> **译**：Lex Fridman：嗯哼。

**Peter Steinberger** `[03:09:24]`: And I&#8217;m not saying everything&#8217;s good. It&#8217;s certainly gonna be a very transformative technology for our society.

> **译**：Peter Steinberger：我并不是说所有事情都是完美的。它对我们的社会而言，无疑将是一项极具变革性的技术。

**Lex Fridman** `[03:09:32]`: There&#8217;s to steel man the, the criticism in general, I do wanna say in my experience with Silicon Valley there&#8217;s a bit of a bubble in the sense that there&#8217;s a kind of excitement and an over-focus about the positive that the technology can bring.

> **译**：Lex Fridman：为了能够“全力反驳”（steel man）这种普遍的批评，我确实想说，根据我在硅谷的经验，这里多少存在某种泡沫，表现为一种对这项技术所能带来的正面影响的狂热兴奋和过度关注。

**Peter Steinberger** `[03:09:54]`: Yeah.

> **译**：Peter Steinberger：对。

**Lex Fridman** `[03:09:55]`: And&#8230; which is great. It&#8217;s great to focus on&#8230; N- not to, not to be paralyzed by fear and fear-mongering and so on, but there&#8217;s also within that excitement, and within everybody talking just to each other, there&#8217;s a dismissal of the basic human experience across the United States and the Midwest, across the world. Including the programmers we mentioned, including all the people that are gonna lose their jobs, including the s- the measurable pain and suffering that happens at the short-term scale when there&#8217;s change of any kind. Especially large-scale transformative change that we&#8217;re about to face if what we&#8217;re talking about will materialize. And so to ha- having a bit of that humility and awareness about the tools you&#8217;re building, they&#8217;re going to cause pain.

> **译**：Lex Fridman：而且……这固然很好，去关注这些是很好的——不要被恐惧和贩卖焦虑所瘫痪等等，但在这种兴奋之中，在所有人只是互相交谈的氛围里，却伴随着一种对全美、美国中西部乃至全世界普通人类真实经历的漠视。这包括我们提到的程序员，包括所有即将失业的人，包括在发生任何形式的变革时，短期内所产生的那些可度量的痛苦与苦难。尤其是如果这一切成真，我们将要面临的这种大规模变革。因此，对于你正在构建的工具会带来痛苦这一点，多一点谦逊和认知是很有必要的。

**Lex Fridman** `[03:10:43]`: They will long term hopefully bring about a better world, and even more opportunities-

> **译**：Lex Fridman：从长远来看，它们有望带来一个更好的世界，创造更多的机遇……

**Peter Steinberger** `[03:10:48]`: Yeah

> **译**：Peter Steinberger：对。

**Lex Fridman** `[03:10:48]`: &#8230; and even more awesomeness. But having that kind of like quiet moment often of, of respect for the pain that is going to be felt. And so not, not enough of that is, I think, done, so it&#8217;s, it&#8217;s good to have a bit of that.

> **译**：Lex Fridman：……以及更多精彩。但常常需要有那样一种安静的时刻，去对即将承受的痛苦表达敬意。我认为这方面的反思还远远不够，所以能有这样一份敬意是件好事。

**Peter Steinberger** `[03:11:07]`: And then I also have to put against some of the emails I got where people told me they have a small business, and they&#8217;ve been struggling. And, and OpenClaw helped them automate a few of the tedious tasks from, from collecting invoices to like answering customer emails that then freed them up and like cost them a bit more joy in their life.

> **译**：Peter Steinberger：而另一方面，我也得对比一下我收到的一些邮件，有人告诉我他们经营一家小企业，一直举步维艰。而 OpenClaw 帮他们自动化了一些繁琐的任务，从收集发票到回复客户邮件，从而解放了他们，让他们在生活中多了一点乐趣。

**Lex Fridman** `[03:11:30]`: Mm-hmm.

> **译**：Lex Fridman：嗯哼。

**Peter Steinberger** `[03:11:31]`: Or, or some emails where they told me that OpenClaw helped their disabled daughter. That she&#8217;s now empowered and feels she can do much more than before. Which is amazing, right? Because you could, you could do that before as well. The technology was there. I didn&#8217;t, I didn&#8217;t invent a whole new thing, but I made it a lot easier and more accessible, and that did show people the possibilities that they previously wouldn&#8217;t see. And now they apply it for good.

> **译**：Peter Steinberger：或者还有一些邮件，告诉我说 OpenClaw 帮助了他们残疾的女儿。她现在获得了赋能，觉得自己能做的事情比以前多得多了。这太棒了，对吧？因为你以前也能做到这一点，技术本来就在那里。我并没有发明什么全新的东西，但我让它变得更简单、更容易接近，这向人们展示了他们以前看不到的可能性。现在他们正在将其用于行善。

**Lex Fridman** `[03:12:02]`: Mm-hmm.

> **译**：Lex Fridman：嗯哼。

**Peter Steinberger** `[03:12:03]`: Or like also the fact that, yes, I, I, I suggest the, the, the latest and best models, but you can totally run this on free models. You can run this locally. You can run this on, on, on Keyme or other, other, other models that are way more accessible price-wise, and still have a, a very powerful system that might otherwise not be possible. Because other things like, I don&#8217;t know, Entropik&#8217;s CoWork is locked in into their space, so it&#8217;s not all black and white. There&#8217;s&#8230; I got a lot of emails that were heartwarming and amazing. And, and I don&#8217;t know, it just made me really happy.

> **译**：Peter Steinberger：或者还有这样一个事实：虽然我推荐的是最新最好的模型，但你完全可以在免费的模型上运行它。你可以在本地运行，可以在 Keyme 或其他价格更亲民的模型上运行，依然能拥有一个非常强大的系统，否则可能无法实现。因为像 Anthropic 的 CoWork 等其他东西都被锁定在他们自己的生态里，所以并非一切都是非黑即白的。我收到了很多温馨而美妙的邮件，这让我感到非常高兴。

**Lex Fridman** `[03:12:48]`: Yeah, there&#8217;s a lot&#8230; It has brought joy into a lot of people&#8217;s lives. Not just, not just programmers. Like a lot of people&#8217;s lives. It&#8217;s, it&#8217;s, it&#8217;s beautiful to see. What gives you hope about this whole thing we have going on with human civilization?

> **译**：Lex Fridman：是的，有很多……它给许多人的生活带来了快乐。不仅是程序员，还有许许多多的人。看到这一幕真是太美妙了。是什么让你对我们人类文明正在经历的这一切充满希望？

## Future of OpenClaw community

**Peter Steinberger** `[03:13:03]`: I mean, I inspired so many people. There&#8217;s like&#8230; there&#8217;s this whole builder vibe again. People are now using AI in a more playful way and are discovering what it can do and how it can like help them in their life. And creating new places that are just sprawling of creativity. I don&#8217;t know. Like, there&#8217;s like ClawCoin in Vienna. There&#8217;s like 500 people. And there&#8217;s such a high percentage of people that uh, want to present, which is to me really surprising, because u- usually it&#8217;s quite hard to find people that want to like talk about what they built. And now it&#8217;s, there&#8217;s an abundance. So that gives me hope that we can, we can figure shit out.

> **译**：Peter Steinberger：我是说，我激励了这么多人。那种充满建造者（builder）氛围的时代又回来了。人们现在开始以一种更有趣的方式使用 AI，并正在发现它能做些什么以及如何帮助他们的生活。并且创造出充满创造力的新场所。维也纳甚至有了 ClawCoin。有大约 500 人参与。而且主动想要分享展示的人比例非常高，这让我感到非常惊讶，因为通常很难找到愿意谈论自己所建内容的人。而现在，这种人源源不断。这让我对我们能够解决各种难题抱有希望。

**Lex Fridman** `[03:14:00]`: And it makes it accessible to basically everybody.

> **译**：Lex Fridman：这基本上让每个人都能触及。

**Peter Steinberger** `[03:14:04]`: Yeah.

> **译**：Peter Steinberger：对。

**Lex Fridman** `[03:14:05]`: Just imagine all these people building, especially as you make it simpler and simpler, more secure. It&#8217;s like anybody who has ideas and can express those ideas in language can build. That&#8217;s crazy.

> **译**：Lex Fridman：试想一下所有这些人在进行构建，特别是当你把它变得越来越简单、越来越安全的时候。这就好比任何有想法且能够用语言表达这些想法的人都可以进行构建。太疯狂了。

**Peter Steinberger** `[03:14:22]`: Yeah, that&#8217;s ultimately power to the people, and one of the beauty, the beautiful things that come out of AI. Not just, not just a slop generator.

> **译**：Peter Steinberger：对，这终究是“权归于民”（power to the people），也是 AI 带来的美好事物之一，而不仅仅是一个平庸的内容生成器（slop generator）。

**Lex Fridman** `[03:14:36]`: Well, Mr. Clawfather, I just realized when I said that in the beginning, I violated two trademarks, because there&#8217;s also the Godfather. I&#8217;m getting sued by everybody. You&#8217;re a wonderful human being. You&#8217;ve created something really special, a special community, a special product, a special set of ideas. Plus, the entire&#8230; the humor, the good vibes, the inspiration of all these people building, the excitement to build. So I&#8217;m truly grateful for everything you&#8217;ve been doing and for who you are, and for sitting down to talk with me today. Thank you, brother.

> **译**：Lex Fridman：好吧，“Claw 之父”（Mr. Clawfather），我刚刚意识到我一开始这么说时侵犯了两个商标，因为还有教父（Godfather）。我快要被所有人起诉了。你是一个了不起的人。你创造了一些真正特别的东西，一个特殊的社区、一个特别的产品、一套特殊的理念。此外，还有那种幽默感、良好的氛围、所有这些正在构建的人的灵感，以及构建的激情。因此，我由衷地感谢你所做的一切，感谢你的为人，以及今天坐下来与我交谈。谢谢你，兄弟。

**Peter Steinberger** `[03:15:14]`: Thanks for giving me the chance to tell my story.

> **译**：Peter Steinberger：谢谢你给我机会讲述我的故事。

**Lex Fridman** `[03:15:17]`: Thanks for listening to this conversation with Peter Steinberger. To support this podcast, please check out our sponsors in the description, where you can also find links to contact me, ask questions, give feedback and so on. And now let me leave you with some words from Voltaire. &#8220;With great power comes great responsibility.&#8221; Thank you for listening, and hope to see you next time.

> **译**：Lex Fridman：感谢收听这场与 Peter Steinberger 的对话。为了支持本播客，请查看简介中的赞助商信息，在那里你还可以找到与我联系、提问、提供反馈等的链接。最后，让我借用伏尔泰的一句话来结束本期节目：“能力越大，责任越大。”感谢收听，希望我们下期再见。

## About Lex Fridman
