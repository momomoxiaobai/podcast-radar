# 张小珺 #139 × 苏煜：Agent 的综述与 OpenClaw Moment · 完整逐字稿

> **来源说明**：源自《张小珺 Jùn｜商业访谈录》完整校读实录（`139. 【Agent的综述】和苏煜聊Agent技术史、OpenClaw Moment、边界的消弭和社会的辐射`）
>
> **阅读导航**：本页为 100% 完整原始文本（零删减，支持上方关键词检索跳转）。快速把握核心结论请切换 [[tab:digest|精华摘要]]，图文结构化精读请切换 [[tab:transcript|精编文稿]]，人物与概念速查见 [[tab:glossary|人物与术语]]。

---

## 完整正文实录

139. 【Agent的综述】和苏煜聊Agent技术史、OpenClaw Moment、边界的消弭和社会的辐射

原音视频时长：02:17:48

来源：https://www.xiaoyuzhoufm.com/episode/69f3857a5c60a99573fea0c2

00:00:00

Hello， 大家好！ 我是小珺。前面在福利和广密〔人名存疑〕的节目中，我们深入的揭示了AI的进化，从第一幕Chat走向了第二幕Agent。可以说，Agent是2026年的高频词。

那关于agent，我一直非常希望，能够深入到技术的原理层，给大家做一次有关agent的技术讲解,能够让我们一起非常清晰的了解技术的脉络。今天我邀请的是俄亥俄州立大学计算机系教授,也是创业公司Neo Cognition的创始人苏煜。苏煜是少数见证过agent演化史的学者,研究方向是language agent。

我们从更长周期复盘了Agent的技术演进史,尤其是最近三年Language Agent的快速进化。此外,苏煜也是2025年斯隆研究奖的得主。那接下来是我们对Agent的技术综述。祝大家五一假期学习快乐,期待2026年我们和AI共同进步。

这个阶段一个很好的总结，实际上是一本书叫做……它也是这个AI这整个领域的一个非常重要的一本书，叫做Artificial Intelligence A Modern Approach。这应该是很多很多人的对AI的入门书籍。也是我的AI的入门书籍

就ChatGPT moment，它是标志这个LLM这个范式的变化；而OpenClaw这个moment，它是标志着agent这种尤其是更高度自动化的，或者是这种personal agent的这个范式的变化。

这些东西都是在快速的converge，最后at the end of the day，大家想要的就是一个universal digital agent。我之所以会提到，就是这些boundary都在消弭，其实也是跟coding有关系的。

哈喽苏老师，因为最近OpenClaw非常热，我很想借着这个机会，来聊聊一个叫agent的综述。因为你在这个领域已经非常长时间了，那我们今天就来做一个技术话题的播客。能不能还是请你先做一个简单的自我介绍，并且讲讲你的过往的经历？

小珺好，大家好，非常开心今天来这边跟大家聊一聊。我叫苏煜，是湖南人，是在清华计算机读的本科，之后来美国这边读的PhD，后来去了Ohio State OSU当老师，然后是开启了一个叫做OSU NLP Group。

对比较关注agent或LM的人来说，可能大家应该会见过比较多我们做的工作，包括agent这边，尤其是在computer user agent，就是用电脑的这些agent上面，我们可能做过像很多很早期的工作，像Mind2Web，像SeeAct，然后LLM-Planner。然后在更加广义的LM上，做过像MMMU就是这个multimodal LLM可能用的算是最广的benchmark。然后去年的话，我是搬来了硅谷这边，开始了一家新的公司叫做Neocognition，主要是做agent相关的research，就是研究。

得先叠个甲，就是可能难以避免，就会讲很多的中英混杂，但会尽量就，如果我知道怎么翻译的话，会尽量的翻译一下。

好的。

好的。

就agent这个事情，我觉得肯定不是一个新的话题，它是就贯穿AI的始终的。就是从AI最开始的时候，其实大家就在讨论agent的问题。

一个简单的定义的话，我觉得可以是这个样子。因为agent的定义，它是就每个人都有自己的定义，是这个真的很大的一个问题。但对于我来说，我觉得agent首先它应该是entity，就是它是一个实体，它有它的boundary，而不是一个这个发散的没有边界的东西，就是它是一个有界的，对吧？然后呢，它是需要在外界环境在某一种环境当中去工作。第三个要素是，它在这个环境工作，并不是在那随机的游荡，对吧？它是要去进行叫做goal-directed activities，就是它是有目的性的，它带有目的性的去进行各种各样的活动，以达成这些目的。所以我觉得如果满足这三个要素的话，就可以称作一个agent。其实你如果想的话，在这个概念它其实是对于所有的动物，它都符合这个定义。

所以所有的动物，它都是agent，尤其是人，它可能是有最先进的智能的agent。所以在AI刚开始发展的时候，比如1940年到1960年间，的AI的鸿蒙时期，所以那个时候大家想要做的就是，怎么去构建这样的人造的artificial intelligence，能去模仿人的这样的agent的行为。从那个最开始的时候，其实agent它这个概念就是一直在的，但它没有特别的成为显学，因为大家就发现，你要做一个这样的一个完备的agent，是非常非常难的一件事情。

就是对于当时的技术条件来说，是过度的去追求这样的一个终结的目标，是没有太大意义的，而且对于领域的发展，是比较contraproductive，比较有反效果的。所以后来这个AI这个领域，就进行了比较大的分化，分化成各种子领域。最近就包括这种计算机视觉，这个自然语言处理，这个逻辑相关的这种reasoning，这些都是从那个时候分出来的。当然最近这个又有一个这个叫分久必合， 合久必分。就最近所有这些领域，又有一个重新归拢的一个趋势。当然那个就是后话了。

但是我们可以聊一聊，就是最早的这些agent，我觉得可能应该算是叫做logical agent，就是这种基于逻辑的智能体。

那个大概是在1950年代到1990年代，是这个AI整个领域的主旋律，对吧？ 可能大家还记得，像这种专家系统，就是你有一个一定的逻辑语言，比如说一阶谓词逻辑。然后你可以去采访各领域的专家，把他们的这些知识，写成这个逻辑语言能表达的形式。然后你再有，一个基于逻辑的一个叫做Inference Engine，就是这种推理的引擎。然后有一个新的问题来了之后，你就可以去进行基于你已有的这些知识，去进行逻辑的推演，然后看能不能得到一个答案。这个就是，早年这个AI最早形态的这个能work的agent，基于逻辑的agent。结果大家也知道，就是这个，大家发现这一套方法它是有很大的局限性的。这是直接导致了这个当时最大的一次AI winter吧，就是80年代到90年代那一波AI winter，就是专家系统它不能deliver它的promise。

通过这个为引的话，其实我们可以再谈一谈，就是agent他到底要做成一件什么事情？什么样是一个好的agent？我觉得agent的核心问题是，他生活在一个很复杂的世界里面。那最复杂就是我们的现实世界，我们要这个agent，他要学会怎么去适应并且利用这个世界的复杂性，以达成他的目的。

他的目的可以是像人一样，是生存和繁衍，也可以是可能更局部的目的，比如说怎么挣钱，怎么去明天能吃一顿饱饭，对吧？那为了达成这样的目标，他需要，我觉得至少两项广义上的能力，我叫做一项是memory，第二项是autonomy。这些都是广义上的。它memory的，或者记忆的话，它包括知识的表达，包括你怎么获取知识，怎么更新知识，怎么遗忘知识。而这个知识也是广义上的，它包括这种就语义的知识，也包括就这种我们日常记忆的，但也可以是就是这种更加像过程性的，比如说怎么学会骑自行车，这样的memory。但这一整块，我们都可以叫做memory，因为对于人来说，他们储存的方式是没有本质区别的。

这些东西，都是存在我们的这个叫做神经突触里面的，就人所有学到的东西，它都是memory。而另一块，那一大块能力，就agent需要的就是autonomy，就是这种自主性、自动化。它包括perception，就是你怎么去感知这个世界；包括reasoning，你怎么去基于你的感知，基于你有的知识去做推理；包括你这个decision making，就基于你的推理，你怎么去做各种重要的决策；然后到最后的action，就你的这些决策，怎么去反映到这个外界环境里面。

那显然，这个autonomy它跟memory也是就是一体两面的关系，你的memory是你的autonomy的这个整个的基础。那这一套框架，就基本上我们可以用来去讨论所有的agent，包括人，human agent。

那你像早期的这些基于逻辑的agent，它在这个两个方面都是非常受限的。

他的memory，他的记忆，他有的就只是一个有限集的，一个叫做logical statement，就这种基于逻辑的一些陈述。他的这个记忆的他这个memory，他这个knowledge的，这个表达能力expressiveness，也因此是非常受限的。他就是被他的这个逻辑语言的这个表达能力，给绑得住的。就世界上绝大部分的东西，都是没法用这些简单的逻辑来表达的。虽然后来大家就尝试了各种像这种高阶逻辑，模糊逻辑fuzzy logic，或者是这种probabilistic logic，但那个是解决了很小部分的问题。然后它的autonomy，它所有能做的事情，就是take a question，然后用这种基于逻辑的这个inference engine，去做一些推理，得到一个答案。这是它全部的这个autonomy。

那因为他的表达能力受限的话，他的autonomy是非常受限的。那最大的问题，其实对于这个早期的这些专家系统来说，后来大家发现，是这个knowledge acquisition的这个bottleneck，就你要去获得这些知识太难了。那当时主要就是依靠这些工程师，去给这些领域专家去做采访，然后想办法把这些采访的内容，就是怎么能去写成这些逻辑语言的形式。

那个过程是非常痛苦，而且非常低效，并且非常这个，就是能达到效果也非常有限。所以这个就是最早期的这个agent的形态，60年代到80年代，对，到90年代吧。

这个阶段一个很好的总结，实际上是一本书叫做……它也是这个AI这整个领域的一个非常重要的一本书，叫做Artificial Intelligence a Modern Approach。

这应该是很多很多人对AI的入门书籍。也是我的AI的入门书籍它是Stuart Russell和Peter Norvig写的，第一版好像是95年的时候发布的，大概就很好的总结了到那个时间为止所有的这些AI的发展。其中就是Stuart Russell，他其实就跟我提过，虽然大家觉得这个好像是一本AI的书，但实际上它本质上是一本关于agent的书。他的书的第一章就是来讲，什么是一个intelligent agent。只是现在大家有点遗忘了这个事情。所以Stuart他就会非常强调，实际上这个agent它并不是一个新的概念，整个AI领域一直是关心的这个问题。

OK，所以这个大概就大概cover到了可能90到2000年代，大概是90年到2000年，那个时候，其他种类的agent也开始有了比较大的发展。像robotics那边，就机器人那边有一些比较重要的发展，然后包括这种基于neural network，就基于神经网络的机器学习的方法，有了比较重要的发展。比如说这个back propagation，我记得好像是不是85年的时候，这个开始

开始出现变得比较popular。但大概是到2000年之后，觉得agent是有了一些比较实质的一些变化。大概是分两部分，一部分是比较high profile的，可能是这种neural agent，就基于神经网络的agent，尤其是在这个深度强化学习的这个literature里面，就deep reinforcement learning。

这个方面有很多的代表作，比如说这个AlphaGo，对吧？然后包括各种这些主要是用来玩游戏的，就是各种的游戏，当时大家都试过了。那些Atari game，就那些比较简单的像街机一样的游戏，然后到这个像这个Dota，到星际，都是一些我喜欢玩的游戏。然后到时候大家都用AI把他们给解决了一点。但你如果看就是这种Deep RL的这些agent，

然后你从这个memory和这个autonomy的角度，来分析它们的话，你会发现其实还是很受限的。一般它们就是一个它的主体，这些agent主体，就是一个很小的一个神经网络，可能几十million，或者顶多到一百millionparameter，就是大概一亿parameter这个量级，就是绝大部分都比这个要小很多。在当时还是非常大，在今天标准来说，就是非常非常小。然后它们要做的这些网络要做的事情，也非常的单一。

然后它的autonomy，那也是非常简单。你有一个画面作为输入，你可能还有一点点历史，然后你去跑一下你的这个，你是一个前馈的神经网络，你跑一个pass，就从输入变成一个输出。你再去take that action，你的环境就会发生变化，然后你再去重复这个过程。

它其实里面就没有太多的复杂的这些perception，也基本没有reasoning，或者说它的reasoning推理是非常隐式的。它就是在你这个神经网络的一次这个forward pass的这个过程中，它当然是做了一些推理，这是一个隐式的，而且这个compute非常受限的一个推理。就是它对于不管多么复杂的情况，它所能用到的这个计算量这个compute，就是一个forward pass，对吧？而人显然不是这样的，就是我们对于不同的情况，它的复杂度的不同，我们就会我们这个推理的这个计算量显然是不同的。这个是这种neural agent，就是它在这个memory这个autonomy上，都是还是，虽然比以前的这些logical agent已经要强很多了，但还是相对来说非常受限。

它的通用性有提高吗？相对于logical agent。

我觉得，它的通用性的提高可能体现在两个方面。一个方面是，会开始有你去训练同样的一个neural network，它可以去玩不同的游戏。比如说你这个Atari系列，它就有可能几百个不同的游戏，或者几千个，它都可以去玩。另一方面是，你在用相同的一套方法，去玩各种不同的游戏。你可能用去玩Atari的这个方法，这个网络的架构，和去玩这个AlphaGo它的架构，可能也差不太多。

所以这个主要是体现在这两个方面。但是如果你说的泛化性，指的是像人一样，就是你随便扔到一个什么样的环境里面，然后他就自己就可以学会，能做得很好，那种泛化性是……而且是非常的这种sample efficient，就是你不需要多少的这些训练的数据量。这个是DeepRL另外的一大问题，就是它的这个sample efficiency，至少当时来说，是非常糟糕的。你可能就一个简单的游戏，就要可能几百万的，这个玩几百万盘才能学会。

为什么这个时候，大家会把游戏当做一个训练agent的一个环境，或者说一个帮主〔词语存疑〕？

我没有去真的做过那种agent，所以我的答案可能不一定非常的完备。如果让我来猜的话，我觉得可能Demis，就是Google DeepMind的这个负责人，他是对于游戏非常情有独钟的，然后他也是Deep RL的代表人物。所以这可能有这种个人偏好的部分，当然也有很多这种非常实际的一些原因。比如说，刚刚我们聊到这个deep RL它的sample inefficiency的问题，那游戏这种高度可重复的这些虚拟的环境，它就是天然就适合去解决，或者至少提供一个解法，就是对这个data abundance的问题。还有其他的一些原因，比如说你这个，

你就是输入输出的这个高度受限和简单性，实际上也是很适合当时的这些技术的。所以这个是neural agent主要的发展，是在2000年尤其是2010年之后的这段时间吧。然后另一方面，

但Neural Agent这个时候，它是我们说它就是输入输出都比较的单一，它的scope比较小。那另一方面，去试着去扩大这个scope的输入输出的宽度的这个effort，叫做Semantic Parsing。中文可能叫做语义解析，这个是主要是NLP，就是Natural Language Processing这边的人在做的。它的本质上要做的事情，就是把任何的人说的话，能转化成一种叫做formal meaning representation，其实就是能转化成一种机器能读懂的一个语义的表达。那这个例子可以是，背后可以是一个知识图谱，你可以是一个数据库，你可以是，一个网站呢。就是各种，如果用户说了一个什么东西的话，你希望能把它自动的转成在这个相应的环境里面，机器能够读懂的形式。

这个也是主要的能追溯到更早就2000年以前，但是主要的发展，也是可能在2000年之后。它其实就跟neural agent实际上就有很互补的关系，neural agent它关注的是怎么做深，就是怎么去能通过大量data去学会说，这个在这个受限的环境里面，怎么把这个事情给做好；而semantic parsing关注的是怎么去做得更广，而且是能去解决像这种communication，包括这种语言的perceptionunderstanding这些问题。其实它也涉及到这个action的问题。

00:20:00

就如果你能把这些语言转换成机器能读懂的形式的话，那它也就包括，就是你能去命令机器去做各种各样的事情。所以它这个Semantic Parsing，也一定程度上是去扩大了这个Agent它的这个Action Space。我PhD阶段的主要是做Semantic Parsing，所以我对那一块会比较了解。

而且当时其实有很多，就是后来在LLM在Agent这一边，其实做的有起到比较大作用的人，其实这个都是Semantic Parsing出身。像Percy Percedale〔人名存疑〕，就是Stanford，然后Luke Zettlemoyer，是这个在University of Washington。他在Meta团队做了Roberta，包括以前在AI2做了Elmo。Elmo是在这个GPT之前的，这个language model。就是GPT，应该是在很大程度上是受到这些工作的启发的。然后跟年轻一代，比如说港大的Tao Yu，包括我们这边，就我跟那个OSU另外的这个孙欢老师，就我们这些都是做Semantic Parsing出身的，但现在都是在可能在LM在Agent这边有一些比较大的作用。所以这个我觉得，可能也许是，就跟这两个问题之间有一些很深的联系，也是有一些关系的。

所以这个大概是到2020年以前，大概是这些neural agent啊，Semantic parsing啊，就比较蓬勃发展的时期。大概到2020年以后，然后尤其是2022年，就ChatGPT出来之后，这个landscape就完全不一样了。这些新一代的agent，

就我个人认为，是应该叫做language agent，就语言驱动的智能体。就我们包括这个24年的时候，我跟Diyi Yang，姚顺宇和那个Tao Yu，我们还专门做了一个tutorial，来定义这个事情，来讲为什么这个应该叫做language agent。因为这一代agent它基于LLM，它最大的不同是在于，它可以用Language作为一个scaffold，作为一个脚手架，来去做他的所有事情。包括他的perception就这种language understanding，这样使得这个人跟这个agent，他交互的形式就灵活得多了。然后包括用language作为 reasoning，

就现在我可以这个，就所谓的chain of thought，就对于不同的task，我不需要用同样的这些compute了。如果这个任务比较复杂，我就可以多产生一些token。那每产生一个token，它都是一个forward pass，它就都是a certain amount of compute。那这其实上就达到了一个adaptive computing，就是一个有弹性的，这种自适应的推理的这样的一个效果。而这个，language，就语言也是就，他能做这个事情的这个脚手架嘛。

嗯，他是一个拐杖或者是一个工具手段。

对，我觉得脚手架还是比较，虽然这个中文听起来比较奇怪，但是还确实是一个这个比较贴切的一个脚手架。嗯，对，scaffold。

然后同时也包括action。语言，基本上是一个非常全能的一个行动，去take action的一个媒介。语言也包括这些formal language，包括这些machine language，那你就基本上可以在一些digital world里面，做各种各样的事情。所以他在从autonomy的角度，这个语言这个language model，就极大的去扩大了这个agent的这个autonomy的程度。那你从memory的角度，就是这个，大模型，大语言模型的训练过程，它也是一个塑造memory的过程，而且是一个以语言为脚手架，因为它的这个训练数据主要是语言，以语言为脚手架，去形成一个通过一个压缩的手段，去形成一个对于这个世界的一个表示的过程。我觉得at least在早年的时候，大家还没有太理解这个事情，还会觉得说这个language model，它就是比如说所谓的就是这种随机鹦鹉，就是只是在去模仿人类的这些语言，去做一些statistical prediction。但实际上，现在我们越来越理解说就是它实际上在大语言模型训练的过程，它是一个压缩，然后是从这个语言这些surface form，压缩成一个meaning representation，一个对于这个世界的这个model，一个representation的过程。这个representation，它当然也是直接驱动了这个刚刚我们聊到所有这些autonomy的各个方面。

所以这是为什么我们认为，这个应该叫做language agent，因为language它的defining feature。

那这个language agent这个发展，那就说来话长了。就是最近我们经常说，现在AI就是在，we live in a compressed timeline，就是现在每一年甚至每一个月，这个AI的这个发展是以前可能你要十年才能达到的这种发展。我觉得这点还挺有意思的，因为它其实跟人类的这个，或者是整个自然界的这个演化历史，是有一些微妙的相似之处的。

我们大概地球上的生物，经过了可能几亿年到十几亿年的演化，就从最早的有机物开始出现为界的话。但这么长的时间，比如说你可能花了十亿年，甚至更长的时间，才有这种真核细胞生物的出现。但如果你再放到可能哺乳动物的出现，就从真核细胞生物到哺乳动物，中间可能又经过了十亿年。就哺乳动物可能是，可能两亿年还是四亿年之前才出现。但如果看这个人类的这个进化，对，这个像Homo sapiens，就Homo这个Genus，就是这个界门纲目科属种这个属，Homo这个属，它是没记错的话，可能是两百多万年前开始出现的。

然后Homo sapiens呢，它就时间就更短，就是这个我们这个智人这个种，那就时间更短。本身Homo sapiens它的这个进化史，在整个进化史来说，就已经是沧海一粟，就非常小的一个阶段。但是呢，Homo sapiens的进化史，如果你分在语言出现之前和语言出现之后，这个进化的速度的话，它又是一个翻天覆地的变化。你想这个，但尤其是最近的五六千年，实际上是人类整个文明大爆炸式的发展的时候，对吧？

所以language在这里面，是起到极其重要的作用。回头之后，我们聊到这个可能聊到一些世界模型到底我们需不需要语言这些的时候，可以进一步的去细聊。但是就是在人类的演化里面，这个语言是起到一个爆炸式的加速剂的这样的一个作用。而现在在agent的演化，在AI的演化过程中，好像又是一个类似的一个效果。

所以我之前23年的时候，写过一篇我的第一篇博客。当时我觉得就是这个有很多这些念头，有点这种不吐不快的一个感觉。所以当时写的第一篇博客叫做，Language Agents A Critical Evolutionary Step for Artificial Intelligence。就我觉得就是从进化的，从evolution的角度来看，这可能是一个非常标志性的一个节点。

我有一个问题，就是语义解析和language agent，它们本质区别是什么呀？因为language它就是已经存续很久的一个媒介，为什么之前大家没有想到，要把它应用在AI的训练里呢，或者agent的训练里呢？

我觉得可能这么说不是特别准确。就把language用在AI或者agent训练这个事情，它是一直在发生的。从某种意义上来说，就natural language processing，就NLP整个领域，就是要做这个事情，对吧？只是在LLM出来之前，

大家能做的事情，相对来说比较有限，因为那个foundation不在那边。所以比如说当时做Semantic Parsing，那可能每次就是做某一个特定的环境，比如说一系列特定的数据库，或者某一个特定的知识图谱，或者某一个特定的网站，大概这样子。那LM出现之后，它相当于是，提供了一个非常强的prior，就非常强的先验，它内置了这样的一个基于语言的世界模型，使得你可以去产生这样的language agent，你可以放到任何一个环境里面，它可以开始至少是reasonably的，去产生一些行为。

那个是它本质的不同。

对，你也讲到，就是过去三年的发展速度可能比过去几十年还要快，你能不能讲讲，language agent在过去三年是怎么演化的？

好的，好的。当然我在这一段历史，就有意思的工作太多了，我肯定是不能去一一覆盖到，但我肯定会比较bias的，因为我对于就是就我做的这些相关的agent工作会更了解一些，因为我做的更多还是，这种像computer user agents，所以我可能会结合就我个人的一些经历，来讲一讲。

我觉得最早这边比较有代表性的，我觉得应该还是算是这个chain of thought，就是COT这个paper，那个大概是2022年初出现的。因为像刚刚我们聊到，这个语言它是包括这种COT能带来这种adaptive computing，这种adaptive reasoning，这个是一个非常本质的一个不同。然后我觉得顺宇是做ReAct，那个是可能22年末，可能十月份左右出来的，那个时间上，就是把COT就是给给扩展到这样的一个，因为COT当时做的时候主要还是一些偏这种做数学题啊，这些reasoning的这些环境。然后ReAct实际上就是把COT，扩展到一个有外部环境的这样更像agent的一个setting。那你就是有一个外界环境，然后你有一个agent，每一步这个agent会去，会去perceive，会去感知这个环境的状态，然后去做一个COT类型的一个reasoning，去做一个决定下一步的action，然后再去take the action，去改变这个环境的状态。所以ReAct的本质上是这样子的，就是想法很简单，但实际上就影响力是还是相当深远的。我觉得这也是这个agent里面很多这些工作的特点，就是你可能去看他的整个的这个技术本身，会觉得这个东西好简单，

但在这个正确的时间点，能有这个正确的insight，去想到并且做出来这个对应的工作，其实不容易的。然后那个时候是我开始当老师第二年第三年的样子，在OSU，然后也是我们组开始从Semantic Parsing往Agent的转向的时候。

我们做的第一个工作叫做LLM-Planner，是22年底的时候，就差不多是跟ChatGPT同一时间出来的。应该算是最早的用LLM来做这种robot planning，就这种embody agent planning的这个工作之一。然后到在同一时间，我们其实开始做了另外的工作，就是Mind2Web。

Mind2Web，应该是第一个基于LLM的Web Agent，或者Computer User Agent。因为ChatGPT是2022年11月发布，我们大概是在2022年10月份开始做这个工作，到2023年初的时候去发布的。但在这个之间就大概就我们可以按年份来算，就是2022年，就还是属于这个最早的时候，所以就可能有代表性的工作大概就是那几个。

包括那个Robotics那边，还有一个叫做SayCan的工作，是Google那边出来的，那个是应该算是公认的这个LM for Robot Planning的第一个有代表性的工作。然后到23年的时候，2月份有一个很重要的工作，叫做Toolformer，是第一个用这个LM来做tool use的工作。那个是Meta出来的，Luke Zettlemoyer，就是我们之前提到做Semantic Parsing的老师，也是这个工作的主要的lead之一。虽然agent那个时候还没有形成一个很火的概念，但是这个工作当时已经产生了非常大的影响。当时我仍还在微软兼职，当时这个paper是微软的CTO Satya，在全公司传阅的一个工作。

我觉得Satya敏锐地看到了，就是这个工作虽然它看起来简单，但它会有非常强的这种implications，尤其是对于像微软的这样的一个偏enterprise的这个business来说，当这些大模型能开始用各种现成的tool的时候，它的意义就完全不一样。所以这是Toolformer，大概是二三年初，二三年二月份的时候。之后就开始出现，一些早期的更像现在agent的形态的东西了。比如说，二三年三月的时候，出了一个很有名的一个开源的项目，叫做auto GPT。我不知道现在还有多少人记得，在当时，它的火爆程度就跟OpenClaw现在的火爆程度差不太多。当时是很快的就冲到了，10万，然后现在可能是有18万的，这样的一个GitHub stars，就是跟这个OpenClaw现在的这个GitHub star也是没有差太远的。但在那个时间，这个是闻所未闻，GitHub历史上，就是这个star数涨得最快的repo，没有之一。而他做的事情就很简单，就是把这个，这个LM就包成了一个agent的一个外壳，然后好像看上去他就能去做任何的事情。当然实际上就是，他能做什么事情非常非常少。大家跟OpenClaw现在可能也有一些类似，那个时候，好像有其实像类似AutoGPT的这样的火爆的agent的repo，还有其他几个。比如说另外一个有代表性的，好像叫做AI engineer，号称是第一个这样的全自动的AI engineer。他有意思的点是，最后他是发展成了一个公司，

叫做Lovable，是现在vibe coding这个算是有代表性的公司之一。然后时间到23年下半年的时候，有意思的点是，早期的这些工作全是text-based，就只是基于文本的。但到23年下半年，就年中的时候吧，GP4O〔型号存疑〕开始出现了，这是第一个真的能打的一个多模态的模型。

然后也是agent的全面向多模态转向的时间点。当时我们，是先release的Mind2Web，那个是text-only的。然后在GPT-4出来之后，我们就开始做多模态的，或者是基于视觉的agent。其实同期做了两个工作，一个是MMMU，是第一个multimodal LLM的benchmark，现在也是算是这一块最标准的benchmark。然后在做MMMU的同时，我们开始做另外一个工作叫做SeeAct，就是这样的multi-model的webagent，也是基于GPU4后〔型号存疑〕的。

那个时候GPT-4甚至都没有API，所以我们自己hack的一个工具，就是把它的这个基于网页的这个界面，给它包装成的一个API，使得我们可以去做这个MMMU和SeeAct的这些实验。反正到时候还挺有意思的。然后SeeAct之后，就是这些有些computer user agent，就绝大部分应该基本都是vision based，或者至少是hybrid。同期还有几个工作比较有代表性的，比如说这个，

CMU，就Graham Neubig他们团队，做了Web Arena，那是23年7月份吧，反正就比Mind2Web可能晚一个月的样子。那也是做Web Agents，但是是Mind2Web它的这个想做的更多是，这个我们叫做Generalist Agent，就是你去任何的一个网站，你要它去做什么事情，它都可以去帮你去做。而Web Arena还是稍微更传统一点，它更像是那种RL的Environment。

所以他就做了几个网站的这种full replica，就是这种simulate的几个网站，然后让这个agent在这里面去做事情。这个其实也挺好的，就是因为如果真的要去真的这种live website上面去做，你就会有各种各样的问题，包括这些网站会变的问题，包括这些legal的问题。所以web arena，其实提供了这样的一个更加可复现的一个环境，所以影响力也是很大的。

然后到24年的时候，你看早期的这些agent，它都其实主要是web based的。到24年的时候开始出现，就更像desktop和mobile这些环境的agent，比如说，Tao Yu他们组做的os world，算是这里面非常有代表性的。

那个是可能是24年三四月份的时候，主要是desktop。然后同时我们没有讲太多的，实际上是另外的一个很重要的agent的一支，就这些coding agent。你讲SWE-bench，可能也是大概二三年，没记错的话，可能二三年下半年左右出来的。然后那个是就引领了这整个coding agent的这个发展。当然我没有特别仔细的去track，就那边的这个时间线，所以可能就聊的会少一点。

但到24年OS World，然后包括这个比如24年下半年的时候，我们做了一个比较有代表性的工作，叫做UGround。但实际上他这个名字比较奇怪，但实际上他推的事情就是说，这些agent他应该use computers like humans do，

就是他应该像人一样去用电脑。人的embodiment是什么样的，agent就应该是什么样。那人的embodiment是怎么样？就是每一步我们就是，去做一个visual perception，就我们去看一下这个当前的屏幕，对吧？然后再去做一些reasoning，在这个屏幕上去take some action，还是这种pixel level的，比如说就点击这个地方，或者是在那个地方去type something，这样的一些action。这个embodiment，它跟之前的这个computer user agent的embodiment，是很不一样的。因为之前的agent还是会去用像这些html，就这种text-based representation。那在之后在UGround之后，这个你像Claude computer use，你像这个openAI的operator，他们其实采用的embodiment都是像UGround一样的embodiment，就是visual perception加pixel level actions。

包括现在就是最近这个Claude Cowork和Claude Code，他们开始出现这个支持这种Desktop，这个Computer Use的功能，或者包括Claude in Browser in Chrome，他们其实都是这样的一个Embodiment。Claude Computer Use，其实也是那个时间点出来，大概就是24年10月份的样子。然后到25年的话，像OpenAI就开始出Operator，包括ChatGPT Agents。然后可能25年上半年，在Cursor的这个影响下，这个，开始出来Claude Code。然后到2025年下半年的时候，因为这个基模的coding能力的发展，这个Claude Code开始以极其恐怖的速度大爆发。尤其是如果你是在硅谷这边，因为当时我刚好搬来的硅谷这边，就能明显的感觉到，大概是OPUS 4.5出来之后，大家对于整个coding的感知和实践，都发生了翻天覆地的变化。而那个变化，可能就是在那么一两个月之间就发生了，就基本上已经不自己写代码了。

00:40:00

对。

当然这个要去diffuse，它要扩散到其他的地方，硅谷之外，它还需要花一点时间，但是这个速度是非常恐怖的。然后你到其实OpenClaw出来，也就是二五年底十一月份这样子，当然它真正火爆，好像是要到今年二月份的时候吧。大概这个language agent，就是蜻蜓点水的一个总结，一个时间线，我觉得大概就是这样。

之前你们把language agent又分为了，web agent，computer use agent，coding agent，是这么划分的吗？但好像现在到了这个时间点，大家对于coding agent的感知是最强的，它的火爆的程度也是最强的。

我觉得是也不是。

早期的时候，我们是有一些划分，但我一直觉得这种划分是比较临时性的。对，你会分它是browser use，还是desktop use，还是mobile use。然后你还会分它是不是GUI的，它是不是基于这种图形界面的，还是它是基于这个text-based representation的，或者是它是coding，然后tool use，就coding加tool use的。

但at the end of the day，就是最后这些东西都是在快速的converge。最后at the end of the day，大家想要的就是一个universal digital agent，我就是一个可以在这个digital world里面，做人能做到所有事情，甚至做得更好的这样的一个agent。然后这些它是browser还是desktop还是mobile，它是这个GUI还是CLI，还是text这些API，还是coding，其实只是a means to an end，它只是一种手段，而且是一个这个boundary正在快速消弭的这些手段。

到今天，你觉得它消弭到什么程度了，以及你怎么认知coding？

我觉得这两个问题，其实还真是很相关的。其实一方面，这方面不得不佩服Dario，就Anthropic的CEO，就他在这两项把握的非常准。coding，他是非常fundamental，他就是这个至少对于digital world来说，而且我觉得不仅限于digital world，他是这个最根本性的这个fabric，这个building layer，就是你所有的东西都能用code来表达。另一方面是，我之所以会提到就是这些boundary都在消弭，其实也是跟coding有关系的。就我觉得是coding会来主导，去打破这些boundary。

你这样比如说简单来说，你说GUI，你是要GUI，还是要这个这个text-based，这些CLI或者是API，那你完全可以用coding的形式，去把它们变成等价的。因为你GUI你本身，其实是就是通过code的render而来的。对，这个大概就是讲到这个程度吧，再往深的讲，当然之后如果我们想要聊这个GUI和CLI到底有什么区别，这个我们也可以再展开聊一聊。

我在想，你刚才说就是你们之前做过一个tutorial，把当前的agent叫做language agent，那今天它会叫coding agent，那么今天的定义会发生变化吗？

不会。首先，就programming language它本身就是language，就language它从来不是只是说自然语言，它是一切符号化的，包括编程语言，包括这些diagram，就是图表化的语言，包括手势，这些都是language。是很多所有这些基本都是自然语言的一个衍生物derivative，所以language其实包括了coding作为一个language的。对，这个基本不会有异议的，coding它就是叫programming language。

所以有点像自然语言是人类的脚手架，coding是机器的脚手架，他们的表达形式，他们的表达是不一样的。

可以这么说，但最后，我其实倾向于，就不会去，有太强的区分。因为你最后所有的language，它其实要达到的目的都是一样的，就是一个去描述和去操纵这个世界的一种工具，包括沟通的工具。那不管它是physical world还是digital world，而且coding其实也不会仅限于digital world。

programming language它作为一个formal language，就是一个它当然是有它的一些独特的性质，但我觉得从agent的角度来说，可能这些性质它并不是一个特别本质的区别。所以我一般，可能不会特别刻意的去区分这两个东西。

苏老师，你是怎么进入agent这个研究领域的？

像之前讲到，这个Semantic Parsing到Agent的这个转变，所以那个时代的那个转变，实际上也就是我个人的研究的这个转变。当然是，可能因为我做Semantic Parsing这个背景，所以导致就是算是可能最早去转做Agent的这个research group之一，所以做的一些比较早期的工作。我觉得再往深去揪的话，

可能跟我个人的兴趣，也是挺有关系的。为什么我会去做Semantic Parsing？因为Semantic Parsing它是一个，在当时的，即使是在NLP来说，就NLP它当时它就也不算是这个人工智能这些子领域里面最火的方向或者显学。因为那个时候可能还是Computer Vision，Machine Learning，就是这种是更加显学一点。但我在NLP里面，我还偏偏选了Semantic Parsing。

Semantic Parsing其实在NLP，我觉得当时也可以是说上是一个niche area，就是一个比较小众的领域。甚至我知道，就是有一些NLP的老师，他会跟他的这个学生说，你做什么topic都可以，但不要去做Semantic Parsing。其实因为那个其实做的人会比较少，就你就会导致一系列的问题，就可能你的paper更难被接受，可能你这个citation也会比较少，但是我当时还是选择做Semantic Parsing，

因为当时候，有一个比较bother我的问题，就是我发现好像大家，在这个有点要成为电脑的，或者这种digital world的slave，叫奴隶的这种感觉。这些软件，这些网站，变得越来越复杂，你可能你要去甚至复杂到一个程度，就是对于一般的人来说，你要去上课，你可能要花几年的时间。

就好像人在开始变成电脑的奴隶。我觉得这个事情好像不应该是这个样子的。就是我当时，我PhD defense的时候，就还有一句，我觉得现在想想可能有点比较中二的一个宣言，叫做Let machines understand human thinking，Don't let humans think like machines。就是让机器去理解人的语言，理解人的这个想法，而不是让人去像机器一样思考。但当时这个后者，就是已经在持续发生的事情。随着这个digital world进一步的这种高度的specialization的发生，就高度的这些分工，这些特异化，就导致，人要随之去变得这种特异化，那产生的这样的一个很大的问题。所以这是为什么我会去做Semantic Parsing，那其实也是为什么在这个LM出现之后，或者是在ChatGPT出现之前，为什么我会开始做这种Language Agent，它本质上都是要去实现这样的一个目标，只是现在就是你用的这些技术用的手段稍微不同。

刚才我们也提到，现在OpenClaw非常的火爆，就OpenClaw有带来什么新的范式的变化吗？它有把agent更往前推一步吗？

先聊这个还挺好的，因为它跟我们刚刚聊的事情，实际上承接的还挺相关的。我觉得在就我现在回顾的话，其实OpenClaw moment，它和这个ChatGPT moment，是有非常多相似的地方。

那ChatGPT moment，它是怎么样的？它是底层的技术，其实已经开始变得ready，就底层的技术就LLM这个事情，其实已经在ChatGPT出来之前，其实已经发展了好几年了。就是从这个大概18年BERT出来，到这个后来的像什么ELMO19年，然后到可能GPT-1可能也是19年，到GPT-2，GPT-3，

GPT-3其实是ChatGPT的前身了。这个LM，其实它已经发展的比较ready了，然后OpenAI在ChatGPT做的事情，是把这个底层模型去fine tune了一下，就让它变得更像一个Chatbot，然后把这个Chatterbot给直接release给这个General Public，让他们来试。它底层的技术，实际上是没有太大的变化的，更多是一个交互形式的变化。但这个交互形式的变化，反而是这个整个事情的这个导火索一样，因为大家突然发现，原来这个LM已经这么厉害了，就是你去随便跟他说什么，他好像都能似是而非的给你一个回答，

那一下就导致了，这个所谓的ChatGPT Moment。而这个其实当时OpenAI他们自己也是非常的surprised，就是那些那些，就是做这个单纯的研究员们，也没有想到说，我把这个东西变成一个Chatbot，就大家就一下子这么喜欢。但实际上，这个ChatGPT的成功，其实导致了后来OpenAI内部的一些问题，比如说Ilya，它这个，主导的这些fundamental research，和那个偏applied的这个ChatGPT那边的一些摩擦，后来可能甚至导致的，这个后来这个OpenAI的这个Sam Altman的这个整个宫变的这样的一个这个事情。不过那个就是后话了。

那OpenClaw，它其实也是类似的，就agent在OpenClaw之前，其实已经有很大的发展了，就是技术上，它已经是变得ready了。包括coding的发展，包括其他agent的这些设计范式的一些发展，就大部分做agent的人，去看OpenClaw的这个code base的话，可能会有一种nothing is new here，就这地方没有什么创新的这种感觉，

但实际上，它也是一个交互形式的一个深刻的变化。之前大家做agent都会比较的克制，因为agent这个事情它就是能像人一样去做各种各样的事情的话，那它是很危险的，它是能去产生各种各样，就是harmful的行为，所以大家，去给这些agent，不管是给他们的scope，还是给他的各种permission，都会很小心。尤其是学术界的人，或者是大公司的人，大家都得很小心负面的影响。

OpenClaw其实一方面，是它的这个交互形式的变化，比如说它这个让你可以在WhatsApp啊，像这些即时通讯软件里面，去跟它进行交互。然后它有一个自己独立的一个环境，所以它是24小时always on，就这种形态上的变化。另一方面，实际上也是这个用现在大家喜欢讲的一个词，就是它是YOLO it，它就不管这些permission这些safety，反正所有东西都给我打开，然后你知道这些agent想干嘛就干嘛，然后把这个release出去，因为它是开源的。如果你是做一个闭源的东西，然后要这样的一些permission，这样yolo的话，那会出大问题的。但因为它是开源的，所以它实际上是这些问题会相对小一点。然后大家就去给它各种各样的permission之后，发现原来这个agent已经这么厉害了，已经可以做这么多不同的事情了。

所以它跟ChatGPT Moment，在这些方面来说是非常类似的。而且我相信就再过两年来看，它的这个影响力可能也会是一个类似的规模。就ChatGPT Moment，它是标志这个LLM这个范式的变化，而OpenClaw这个Moment，它是标志着agent这种，尤其是更高度自动化的，或者是这种personal agent的这个范式的变化。

它会带来什么后续反应？

后续反应其实现在已经非常明显了。虽然它这个爆火也才一两个月的时间，但已经是，我觉得很深刻的去改变了各个科技公司的行为，包括他们的整个的技术路线。

Anthropic这边，这个Claude Code这个，去各种抄OpenClaw里面的各种feature。但我觉得可能抄也不准确，就是没有OpenClaw，我觉得Claude Code里面也会自然而然的去加上这些feature，只是这个更像是一个催化剂的一个作用。然后包括这个OpenAI，它的整个全面的转向，就是去砍掉各种各种实验性的东西，然后去，focus在agent，focus在productivity，coding。包括NVIDIA老黄还说，现在每一个企业都要有一个Claw strategy。包括国内的各个大厂，在这个方面的动作都是非常快的，然后这个也势必会很快的辐射到普罗大众。

然后可能就是最近的各种一定程度上，就最近看到各种裁员的新闻，就是跟大家对于整个这个agent的能力的perception，是我觉得是有一些很大的关系的。

我自己有感觉，不知道对不对，我感觉在中国，OpenClaw的火热程度要比美国更高。

我觉得这感觉是对的，但美国这边也很火，但只是它的火主要限于开发者群体，或者说就是离技术离tech比较近的这些人。所以大家，还是在研究怎么把这个事情可以做得更深。而中国可能就属于，我觉得这也是这个两边舆论的，或者是这种科技辐射形式的，一个一贯的一个比较明显的一个pattern的不同。中国就更加出圈，我觉得可能更加全民化一点，对吧？就是街头巷尾，包括什么各地政府都开始推，突然一下子都是开始聊OpenClaw，可能就是说它的叙事是不太一样的，美国这边仍然是一个，

美国没有吗？

在Tech圈之外，我觉得辐射是远远没有中国这么大的。当然也有人会调侃说，只要我学的慢，就不用再学了，可能OpenClaw也会是那样子。我还听说国内会有那种，家里面儿女就工作比较忙，没有时间，然后家里的老人，就拿着电脑去，比如说去这些event，去找人去帮忙装OpenClaw。确实挺有意思的。

我觉得这可能跟中国的这个技术基因，也是有关系的。就除了这种舆论这个模式的不同，就中国一向是在，就前端技术的应用上就应用层，它动作是很快的，对吧？像Eric Schmidt，就是Google的前CEO，他其实专门聊过这一点，就是这个是一个很有意思的洞察，就美国在应用层一般就慢很多，

而这其实，我觉得在AI时代是一个很大的优势。因为现在我们面临的情况是，就是基础模型，它的intelligence，它的智能其实已经超过了一个临界点，就是对于很多的有用的事情来说，it's good enough，对吧？那它就有了商业价值了。

但是我们现在缺的是，有这些人有足够的洞察，有足够的执行力，去发现这些价值，去抓住这些价值。我觉得这一点上，我觉得可能中国是有很大的优势的。当然这个过程肯定会有一些浪费，比如说有些人可能先花钱去装了OpenClaw，发现没什么用，然后又花钱找人卸载，对吧？但是对于社会整体来说，我觉得仍然是一个很积极的发展。

对，但最后我觉得，可能对于agent作为一个agent的一个researcher，就一个研究者来说，我觉得就是从这个OpenClaw moment，到这个我们刚刚讲的这个对社会的深刻影响，要真的发生，我们还是有很多工作要做的。就我们要让这些agent变得真正的好用，容易用，因为你现在用OpenClaw它的门槛还是很高的，大部分人可能是很难从这里面找到价值的。

我们需要让每个有独特想法和洞察的人，都能把这个真的转换成可以产生价值的agent。所以我觉得这可能说的有点大，但我确实尤其是看最近各种这些裁员的新闻的时候，我觉得还是很有感触的。因为现在这个技术进步太快了，如果我们一不小心，可能确实job displacement，就是这种失业的速度，可能会远超新的工作机会产生的速度，

那社会可能是会出现比较大的问题的。所以作为agent的研究员来说，我觉得我们是需要去让这些agent变得真正的好用，容易用，然后每个人都能去把他的想法变成实践。这样其实可以是一定程度上去推动这种技术的民主化，而不是说，就是让这个核心的技术，因为它门槛比较高，所以就只能被少数的巨头去垄断，这个样子。

01:00:00

所以我觉得肯定是普通人的机会，当然也是AI researcher的责任。

你刚才说，中国一直在应用端，在技术平权上，可能更能代表它的技术基因，那你觉得在这种大模型的产品上，它依然还是需要是一个模型公司来做产品吗？依然是拥有模型的公司，在产品端能够有优势，对吗？

因为今天Cloud这种做应用的公司，最后也都被模型公司给吞掉了，当然是收购。

这是个好问题。我觉得不尽然。就如果说你要做的是一个，这可能跟我个人的理念有一些关系，

就如果你要做的是一个非常通用的一个东西，就你想成为这个整个digital world，整个电子世界的唯一入口，这种通用超级通用的agent，那这个东西它是更适合某些公司来做的。但是我不觉得那个是唯一的机会，因为这个世界是非常复杂的，

这个世界不是一个世界，它是由可能几百万个小世界组成的。每一个小世界，要做到真正的产生价值，它需要的是specialization，需要是这样去specialize，to become expert，成为专家级的这种agent。这是可能这种大模型公司是很难做的，因为他们天然，因为很多东西，经济上来说，并不是他们有比较优势的东西。

然后开始了一家新的创业公司。

对对，公司叫做Neocognition。Neo就是NEO，就是Neocortex，这个是新，就new的意思。然后我们的定位是一个agent research lab，就是所有跟智能体跟agent相关的问题，如果我们觉得是有意思，或者是可能跟最终解决agent这个问题有关系的话，就我们可能都会有兴趣去做。所以这个是比较长期的scope，但短期来说，

中长期来说，可能是更多的是关注刚刚我们提到一个关键词，叫做specialization，或者specialized intelligence，而不是general intelligence，就不是通用智能，因为现在AI，它就是到了一个阶段，是我们的通用智能很强了，尤其是在Digital World里面，你让它随便给它一个什么，你就给这个Claude Code，你给这个Progressive Computer〔专名存疑〕，最近也那个不错的，或者OpenClaw，你随便给它一个问题，它可能都能自己去琢磨琢磨，然后可能大概有一个百分之六七十的概率，也许它能跟你做对了，如果它不是一个高度专业性，然后它有这个必要的信息的话。

那其实我们现在缺的是specialized intelligence。就是你要去当你这种通用智能变得廉价，变成这个标配的时候，那它的differentiation，实际上是来自于specialization。就像我之前提到说这个世界实际上是由几百万个小世界组成的，每一个职业，每一个domain，每一个profession，到每一个公司，甚至到每一个环境，比如每一个软件，每一个网站，它其实都是自己的一个小世界。而这些世界加起来的entropy，是几乎无限的，就你不可能有一个a single agent，就是一个单一的一个agent，或一个单一的模型，它能去capture到所有的这些entropy。所以你势必会有一个，是有一个适应，一个adaptation，和一个specialization的过程。

那怎么去更好的去model，去抓住，去学会这个specialization这个过程，那是我们研究的重点。

你倾向于认为，有哪些小世界，你们会重点去做哪些方向呢？

我们比较horizontal，所以就不会说就是只会去focus在某几个vertical，这个样子。但自然来说的话，我觉得会偏enterprise一些，

就是因为Enterprise里面，会对于这个深度，对于这个agent的这个能力的深度，会有更高的要求。所以现在，不是大家会鼓吹一个词，叫做SaaSpocalypse，

就是这种软件，整个软件的末日论的这样一个说法，说这些SaaS的。我觉得是也不是吧，就是软件的估值逻辑，确实是在变化的，就是它的margin是在被迅速的压缩的，这是为什么他们股价下跌这么厉害。但很多软件，还是有很大的存在的价值的。就我不觉得是，我们真的会去用agent去，

替代或者重写所有的软件，那个事情是不太会发生的。当然它不代表就是软件，这个作为这个business，它还有那么大的一个margin，所以那个是现在主要的一个变化。另一方面，我觉得一方面当然是有这些AI native的公司，在试着去取代这些SaaS公司，软件公司，但另一方面，这些软件公司其实也是在非常积极的去自救，

去agent化，要去把它，其实是本质上是想把它从，因为软件，它本质上是一个tool，是一个工具。而现在大家想要的是结果，是labor，是这个像AI employee。所以现在这些软件公司，就是在试着转型，从一个tool转成一个labor market，就他在他的平台上，以他的软件为平台，可以去直接交付结果。就是谁赢谁输，就是AI native，包括这些frontier model company会赢，还是这些SaaS company会赢，或者是最后达成一个equilibrium，这个还不好说。但因为这个事情，实际就是今年才开始发生。

你们最近是不是刚完成了一笔融资？这个融资规模是多大？美国市场现在好融钱吗？

这个是个好问题，但我可以先聊聊，就是我们自己，我们是融了我们的seed round，就是种子轮，然后融了4000万美金吧，应该算是比较大的一个种子轮。

但这个on average，这些公司是融资越来越难，包括这些VC firms，其实很多，也是在两极分化。他就是大家都说就是处于中间的这些VC firms，实际上是现在是会是比较struggle。但你要么就变成一个mega fund，像A16Z这样，或者light speed，然后他们也很多去会去是投他growth stage；要么，你就变成一个boutique firm，就高度这种vertical的一些，你通过关系，通过你的deep knowledge，可以有一个edge的地方。还挺有意思的吧。

好融吗？过程中你们弄了几个月？

我觉得去年七八月份才，就创立的公司嘛，然后到今年三月份，就将将六个月，应该还说还算还算顺利吧，嗯。

相较于大部分人来说，可能我们还算比较幸运，因为我们在这个尤其是agent方面，就是做过比较多的工作，反正大家还相对来说比较认可吧。

投资人现在看的是哪些啊？看你过往的工作？

过往的工作是一方面。当然这个过往的工作，也分不同的类型，比如说你如果是这个在Frontier Lab，然后有比较长时间的核心的贡献，它的这个估值逻辑又很不一样。然后也看着这个thesis到底是什么，因为现在这个space太chaotic了，太混乱了，同时这个做成之后，还是有，很大的商业价值的，再然后，这个OpenAI和Anthropic，它轻易不能去copy的。所以你会需要有很多的这些因素。

我相信很多投资人都问过你这个问题，就是你做的事情为什么大厂不能做呀？为什么一定要作为一个创业公司去做呢？也就是你说的为什么OpenAI不能copy？

我觉得它根本原因，是在于你要做的事情有多难。

就以前我们因为我们组做很多的这些benchmark，就是我做benchmark的时候，包括你比如说去那个上次那个gpt5.4release的时候，可能他们用了20来个benchmark，有三个可能都是我们组的学生做的。就是我做benchmark的时候，我就喜欢强调一点，叫做，construct validity，或者叫做ecological validity，就你的benchmark，它evaluate的事情，应该跟你最后你想要这个AI system达到的效果，就是产生实际价值的那个事情，应该要高度正相关的。那如果你能保证这一点的话，那你这个benchmark就会有很大的价值，以及有很长时间的这个生命周期。那我觉得做公司也是一样的，

就是你要选择一个赛道，如果这个被解决，不管是被你解决，还是被OpenAI Anthropic解决，它都会给整个人类社会带来一个根本性的变化，它上限非常高。那如果是这样的一个赛道的话，它势必就不会只有一两家player，

因为它几乎是一个无限上限的这样一个space，那它就可以容纳更多的player。像我们现在想做的事情，比如说这种我们叫做specialized intelligence，或者是这种expert agent，就我们希望能把这些通用的agent，能去有一套这种学习的方法，可以让他去快速的specialize，成为各个领域的专家。

那这个事情，首先一，非常非常难。至少现在没有任何人能打包票说，这个我知道该怎么解决。二，就是如果能真的做到的话，它的这个对社会的影响，它的经济价值，会非常非常高。

所以在这些前提下，那这个竞争的话，它就不是那么值得担心的事情了。因为它就价值这么高，就潜力这么大，但是这个uncertainty又那么高，就其实就势必会导致它会有不同的技术路线，去实现这个事情，而没有人能达到说哪一个技术路线是对的。

也有点像这个Robotics吧，对吧？因为Robotics现在现状，就之所以大家能有那么多的startup，融那么多的钱，那么高的估值，很多甚至都完全没有任何的交付的这个情况下，就因为一，这个space它的想象空间非常非常大。二，它的uncertainty非常高，没有人能打包票说，不管他是做VLA也好，做这个world model也好，做这个，其他就是以硬件为主导的一些技术路线也好，没有人能打包票说，我这个就是对的。所以就在这两个因素的这个驱动下，就是大家就会去play some crazy bets。我觉得现在这个我们这边这个agent这边的话，也是一个类似的一个情况。

你们现在选择什么样的技术路线？

当然现在还没法说特别多的细节，但可以在一个比较high level聊一聊。我们刚刚其实聊到了一个词很多次，就叫做world model。

就world model，它是一个非常非常重要，但又非常非常广的一个概念。当然现在大家提到world model，相信你在很多的访谈里面，也聊到过这个话题，但大家就肯定会倾向于是说，就是一个vision based model，尤其是关于一个physical world的一个model，然后它可以主要去做这种next frame prediction，做video prediction，或者是去做一些3D reconstruction，三维的重建，或者是在这个过程中，学到可能一些latent variables，像JEPA一样的model。然后用这个来不是去做reconstruction，而是去做planning，做一些其他的prediction。但它整体上来说，大家都是比较vision focused，因为主要去来推这些的人也是主要以computer vision的人为主。但是这个是很重要的工作，也是现在obviously，就是LLM欠缺的能力。

这方面的这些bets，是非常值得的。但另外一方面来说，就world model，它不仅仅是限于那个样子的world model。我觉得是，一定程度上是整个human intelligence最重要的概念。就我对world model的这个定义，可能比这个大部分人都要来的要广。你想象就是举个简单的例子，比如说我们大学刚毕业的时候，去了一个公司实习，

第一天开始工作，完全不知道这个工作的内容是什么样的，这个公司是什么样的。但我可以很快地，在这个learning on the job，就是在这个工作的过程中，去持续地学习。我学习了很多很多的内容，我学习了公司的组织架构是怎么样的，它表面上的这个org chart是怎么样的，包括它实际的org chart是怎么样的，到底谁说了话管事，到底我做什么事情要去找谁来批准，包括我这个工作需要的各种软件，它是怎么用的，在这个软件上做这个事情会有什么样的结果，包括我要去做的各种工作流，包括我这个跟人与人之间的整个mental model，叫所谓theory of mind。

所有的这些，其实都是world model的一部分。就是你这个工作，你这个公司，它形成了这样的一个小世界，一个microworld。而我们持续学习的过程，是从这个一个intern变成一个专家的过程，就是去构建a model of this micro world的过程，对吧？但这个model，它显然不是一个video model，但vision当然是里面很重要的一部分，但显然也有更多的部分，它是天然就是符号化的，symbolic的，甚至有一些就非符号化也非vision的部分。但它最后归根结底，就是我们持续学习，学到的东西，是这样一个specialized world model。而这个也是现在agent，他的学习最欠缺的部分。

这是为什么你现在用很多的agent，虽然他好像乍一用觉得非常的强大，让他做一个什么事，他都能做到似是而非，可能百分之六七十的概率能做对，但百分之三四十那个，就不知道因为什么原因，就失败了。但是人不是这样的，如果我们是正在成为了某一个事情的专家的话，那我们就基本上是百分之百能做对。这个是因为我们有这样的一个specialization的过程，我们学会了对于这个工作，对于这个领域的所有的这些ins and outs。

然后在我们成为专家这个过程里面，我们会变得更加的reliable，做事情的成功率更高，而且这个稳定性更高。同时，我们也会变得更加的快，也会变得更加的cost effective。这个恰恰是现在agent面临最大的这些挑战，它又不reliable，也不efficient，还特别的贵，就要消耗frontier model特别多tokens，所以，这是为什么我觉得，这样的一个learning to specialize，by learning the world model，of work，是现在可能最大的机会之一。

我可以粗糙的理解，比如说你会做一个公司HR，做一个公司的财务，做一个公司的法务，就是做这种在公司角色中承担不一样的角色的人吗？

嗯，可以。当然，这个产生这些specialized agent，就这些specialized agent的本身，或者叫做expert agent好了，它本身不是我们的目标。我们的目标，是要去研究出来这一套学习的方法，continual learning的方法，使得我们可以给定任何的domain，给定任何的职业，给定任何的环境，它可以去学出来这样的一个expert agent。

就现在的agent的训练方式，不足以训练出来这种expert agent？

不足以。

现在agent，主要两个训练方式。一个是模型厂做的，那个是以RL为主，就RL post training，包括可能会去做很多的这些synthetic environment，RL gyms。但就RL，它能做到的这种持续学习的效果，和人的这种持续学习，显然是天壤之别，但不管是学习的速度上也好，它的准确性也好，它的学习的内容和范畴也好，都是很不一样的。

然后另外一种学习的方式，可能就像OpenClaw里面一样，或者Claude Code里面，就是这种skills这些一样，更学术化一点，可能叫做non-parametric learning，叫你去一些做一些非参数化的一些学习。现在主要就是以一些MD files为主，就你这些什么soul.md skill.md，然后现在在逐渐的演变到，就是到这个harness level。最近会有一些工作，像metaharness，autoharness，就是想用这种非符号化的学习方法，去重写这些，或者去提高这些harness。我一直对non-parametric，是很有热情的。

01:20:00

我相信这non-parametric learning，它还有很大的空间，但就是，它光靠non-parametric，它的这个上限也会是比较有限的。

我觉得照现在的这两个范式，都还没有很好的去解决这个问题吧。

最近也有另外一个词很热，就是continual learning，或者叫online learning，这个会是你定义的新的学习方式吗？

我觉得可能这个事情是这样子的。continual learning，它是一个含义特别广的词，不同人会有很不一样的用法。但其实比如说最早的时候，我们都说continual learning的时候，是一个很受限的一个用法。就是说一个模型，我知道我已经学会了一些task，然后现在想让他去学一些新的task，新的任务，我怎么能在学会新的任务的前提下，不要去忘掉已有的任务。那也是最经典的，这个machine learning里面continual learning的setting，

但是现在这个用法就五花八门了。你的personalization，是一种continual learning。你这个recursive self-improvement，就是你怎么去用这一代的模型，去更好的去develop下一代的模型，包括这个OpenClaw那样子的，也是一种continual learning。包括RL这个post training，也是一种continual learning。现在用法就非常多样化了。但我觉得可能对于我个人而言，我更关心的是，你说continual learning或者持续学习，你到底学了什么？

你学习的目标是什么？那对我来说，现在这个literature里面的这个最大的gap，就是我认为这个学习的目标应该是一个world model。就你的持续学习的目的，是为了去更好的学会一个广义的world model。所以这是可能就是把这两个很火热的词，联系到一起的方式，就world model和continual learning，我觉得它们本质上是一件事情。

这些概念和human intelligence有什么关系吗？和人类智能。

对，有非常深的关系。那刚刚我们举了一个这种一个human intern怎么变成expert这个过程，但我们可以讲得更深入一点，就是从这种神经层面，从这种neurobiological的层面，这个事情到底是怎么发生的？那这也是其实我们公司这个名字的来源。它里面最重要的就学习对于人类来说，最重要的部分，叫做neocortex，就是这种新皮层。

这大概占据了我们大脑的70%。但Neocortex这个东西，很有意思，它是从进化上来说，它是非常晚出现的，它就是在哺乳动物里面才出现，可能大概两亿多年以前，而且早期哺乳动物的Neocortex，是非常非常小的。然后可能一直到比如说大猩猩之类的，容量才开始急剧的增大，然后到人的时候，这个就是比较登峰造极了，就是这个Neocortex占这个整个大脑的比例。

那它这个进化时间这么短，就意味着，它其实就是Neocortex它到底是在做什么，它到底起一个什么作用，这个事情实际上是对于研究人脑来说，可能最重要的课题，但直到现在，我们也没有完全去解决这个事情，但我们可以有一些有意思的hypothesis，或者一些theory和一些事实。有一个事实是，因为它进化的它是这样的一个这么新的一个进化，就导致它其实没有那么长的时间，去做太复杂的，或者太高度特异化的事情。

它不像我们大脑的其他部分，就是如果看其他部分什么脑干这些，海马体这些，小脑这些东西，它都是进化了很长很长时间，就远在哺乳动物之前，就它们都是高度特异化的。但Neocortex不是，Neocortex它进化的时间短，但是它同时要做的事情又特别多。就我们所有的跟智能有关的东西，我们都会去导到Neocortex，从视觉，语言，听觉，逻辑推理，所有这些事情，planning。它就天然的会导致可能从进化来说，最有效的方法，就是你去找到一个general enough learning machinery，然后一个结构，可以去承载这样的learning machinery，然后再把它重复很多遍。

那这样的，可能你就在演化上，就不需要花太多的时间，然后你在这个DNA的这个encoding上，你也不需要花太多的这个space，因为你DNA也没有那么大的space。那从Neocortex的这个解剖结构来说，它其实也确实是这样子的。就你会发现虽然你功能上这个Neocortex有很多的分区，比如视觉区，听觉区，这个感知区这样子，但它们从解剖结构来说，都是高度相似的，它都会有一个叫单元结构，叫做 cortical column，这种皮质柱。你大概你这个人脑，就是有一个这样的一个皮质柱，它大概分这么几层的这种细胞结构，这些细胞大概都是这样的一个连接的结构。然后你再把这个皮质柱重复大概15万次，大概这个人脑大概有15万个这样的皮质柱组成，那好像在这个方面，就解释得通了。

那剩下的问题，就是这个单个的皮质柱到底在做什么？为什么它这样的一个相同的结构，它可以去，特异化成这个不同的功能？他的这个结构上是怎么样的，和他的这个learning machinery是怎么样的？他这个方面当然有很多theory，但我觉得对于我个人来说，最有意思也是最convincing的theory，实际上是说这个一个cortical column，他就是在学他的整个的这个结构的设计，就是为学习world model做准备的，但是广义上的world model。

这个方面，就是有一本比较新的书，是Jeff Hawkins写的，叫做A Thousand Brains of Intelligence，中文可能翻译叫做千脑智能。它还是一个比较新的一个theory，但我觉得是在这个方面，可能算是走到最远的之一。他就说这个每一个皮质柱，他就是在学这个world model，然后这个world model它不限于这种physical world，就包括你的所有这些语言，所有这些数学系统，

包括这些我们人造出来各种抽象的概念，什么是民主，什么是法治，这些东西它都是这个world model的一部分。然后每一个皮质柱里面，可能有几百个这些小小的world model，然后这个15万个皮质柱里面，它就可能每一个concept，它都是在不同的皮质柱里面有多个world model，然后最后这些world model就主导的这整个perception， reasoning，这个decision making的过程。当然这边我们可能没法讲得太深，但这样的world model这个概念，对于我们人的这种持续学习中间，是有非常非常深，甚至可能就是同样一件事情，非常深的一个联系。即使我们不buy，就是这个Jeff Hawkins这个理论，但是人的这个持续学习，学习出来这个所谓的，cognitive maps，或者conceptual framework，这个事情实际上是very well established。但是这个是现在我们做agent或者做AI的持续学习，我们还远远没有解决的事情。这是为什么我们叫做neo cortex，其实就我们叫neo cognition，就neo就是从neo cortex来的。

我前段时间，跟谢赛宁也聊了一期，就是world model。他的整体的观点都比较仿LLL〔识别存疑〕嘛，当然他也觉得语言需要，但他整体的观点是还觉得需要有更多的表征。那你觉得world model需不需要language？你怎么看world model和语言的关系？

OK，这个是一个可以聊得非常学术的一个话题，可以看看这个从什么角度切入会比较好。

几个角度吧。第一，是我觉得包括这个Chris Manning，他最近其实做了一个podcast，他也在聊这个问题。就是我跟他在这个方面，是观点是很相近的，就language，vision非常重要，这个在Neocortex里面，这个视觉区域是最大的，而且是远远大过其他地方。但最后，尤其是在人类社会里面，你要产生价值，它最大的来源还是language。之前我们其实聊到过，就是language，它在人的这个evolution的过程里面，它起的很大的一个作用，对吧？就Chris Manning有一个说法，是说这个人和猩猩，就我们的这个智能和这个civilization，有这么天翻地覆的不同。

但并不是因为我们比猩猩的这个视力，或者是这个visual perception更加的敏锐，对吧？其实我们的视力，大概率是不如大猩猩的，甚至不如世界上的很多很多的动物。就我们的视力不是最好的，听力不是最好的，这个感知不是最好的，运动能力不是最好，但我们的语言是独一无二的，而这是这个导致我们这些文明和这些intelligence正不同的根本原因。

再讲得更深一点的话，有一本书另外一本书很有意思，是这个Terence Deacon写的，但这本书可能比较老了，可能是一九九几年，它叫做The Symbolic Species。论证的是，为什么符号，就symbolic，symbols，对于人这么重要，或者是对于整个Homo genus这么重要。他那本书主要想讲的是，从这个Homo genus的这个祖先，transform到这个Homo genus这个过程，是怎么发生的？他认为这个过程，实际上是一个symbol，就符号和人大脑，co-evolution的过程。

是我们开始先有了，这种符号的这种abstract representation，这一反过来，又去产生了进化的压力，去让我们的大脑去随之产生这个相应的变化，使得它能去更好的去服务，去产生这种符号化的表达。

而这个事情它很可怕，因为它是一个相当于自己开了一局新的游戏这种感觉，你知道吧？就是大家其他人还在那，这个慢悠悠的进化呢，就其他的物种。然后突然这个HomoGenus这边，它开启了一个叫做Symbolic的一个新赛道，这个新赛道它是自循环的，它产生了一个，新的一个进化压力，这个进化压力是更偏这种cultural的。他是说，OK，就现在我们这个部族，已经有了积攒下来的这些符号化的一些东西，那这个是语言，就是导致它可以去跨越这种时空的界限，去传递信息，并且这个时空既是当下的时空，就是这个空间，然后包括当下的时间，也是代际间的时间。就你可以口口相传，把这些信息都给传下去。这就产生了一个很大的一个，并且非常快速的一个进化压力。就是如果你不能，你的下一代不能去很好的去适应这个语言的环境的话，你就没有那么大的生存优势，你就会被淘汰。那这个就是真的是，在进化上新开了一个赛道，然后导致了我们现在这个Homo一路到Homo sapiens的这个进化的这个快速通道。所以语言它远远不是，或者是以语言为代表的整个符号化的表达，它远远不是说只是我作为一种communication的工具那么简单。

你们可能，我们还能继续展开讲讲。就也有些其实在现代来说，就是最近的研究上，也有一些很有意思的东西。比如说有一个很有名的研究，是MIT的这个，是叫，它的last name我有点不太记得了，但是它first name是F，就是它是一个这种神经学，这个cognitive science这边一个很有名的老师。然后他做了一系列的工作，就是在论证一个事情，叫做，就是说通过你可以做一些FMRI之类的一些扫描，然后发现在人脑里面，就是你自然的会觉得，就是语言和这个思维，它是高度相关的，就是语言是思维的载体。但他通过一些研究发现，可能并不是这样子的，就是因为你像语言的话，其实在人脑里面有两个主要的区域，一个叫做Wernicke area，维尼克区域，另外一个叫做Broca’s area，叫做布洛卡区，就一个负责language comprehension，一个负责，language production，就是一个输入一个输出。然后他会发现说，其实即使在我们让一些人去做一些很复杂的这些需要reasoning的一些thought process的这些task的时候，这些语言区域，也并不会被点亮，就并不会有很强的反应。就是他这样去论证说，这个language它可能没有那么重要。这个可能也是大家会用的一个argument，就是language它跟这个thought，它都是可以分开的。

但是另外一方面来说，可能就是你对于这种individual thought，就我自己在想一些事情，它这个language可能没有那么重要，因为我其实已经，就我整个学习的过程，人的学习的过程，实际上就是把这些东西去internalize的过程，去内化的过程，就把它一开始需要language作为脚手架的这些知识这些内容，给它内化到一些，这个神经跟神经之间的直接连接，就不需要通过language了。

这是人的这个学习的一个很重要的一个过程。这也是更远一点讲，就实际上就是我们睡觉的时候，就会做梦啊，然后包括这个海马体，在这个过程这种short term memory到long term memory之间的转换，这个过程起的关键作用，里面都是很相关的。所以it's ok，就是这个language和thought，确实是可以分开的，但它不代表说，在你形成就你达到这个内化的这个过程中，language没有起至关重要的作用。

就是你在你这个人的这个学习过程中，即使你做一个个体的学习过程中，这个language，它实际上是起了很重要的脚手架的这个作用，之后你才内化形成的这些representation。另外一个方面，就是如果我们跳开这个个体的层面，我们考虑整个human civilization，任何你能想到的尖端的，甚至非尖端的这些工业，这些industry，这些domain，每一个都是符号化的，符号化的language，diagram，programming language，这些东西是现代文明存在的根基。就是你任何你要去在这个现代文明里面去产生价值的东西，都很难离开符号化的表达。

所以我之前在推特上说过一句话，然后这个Chris Manning也是高度赞同的，就是说这个你可能这种individual thought doesn't need language，但是civilization needs language。所以这种可能就我们把视角放得更远一点，不管是放到civilization的层面，还是放到这个进化演化的层面，就这个language和这个，都是至关重要的。

所以你还是坚定认为，语言对于不管是大语言模型，还是world model来说，都很重要。

对，这是为什么我们部分原因，就是为什么我们要叫做language agent。就即使之后有一天，可能底层的这个模型，它不是一个LLM，可能是一个some kind of world model in the future，但是这样的一个以language为根本的，去理解世界，去做推理，去跟世界交互的这个能力，是我觉得是不可能消失的。

你们定义现在的agent叫language agent，是不是说明未来的agent它就叫agent？language agent可能也是一个过渡的阶段？

有可能，但它过渡不代表它会消失，而是说它会演化到一个阶段，就是大家已经习以为常了。这个大家已经接受，就是language它就是一个，就是agent应该有的一种能力，一种根本的能力，所以这个词就变得redundant，所以我就叫它agent就好了。

最近有很多，关于未来人机交互，以及agent和computer use，agent和computer交互方式讨论，你怎么看呀？

这个肯定是我想的比较多的一个问题。因为像之前聊这个language agent的history的时候，我们也聊过，就我们很多的工作，其实都是在去研究这agent，他到底应该怎么样去跟digital world交互。他是应该用text based，还是应该用这种vision based，这样偏GUI的，还是其他的方式，

然后最近其实有很多的讨论，答案是一个很明显的no，GUI不会消失，因为人还需要GUI，因为我们整个设计，整个进化出来，它就是一个visual animal。

就我们的这个我们的大脑，就是它是这样的编码的，It's wired that way。包括你就会看到有很多这种HCI，就是人机交互这些study，就会去说出来，如果你是去这么去visualize这个同样的这个事情，这个人的这个大脑的这个反应速度，理解速度，就会快零点几秒，大概是这样子。所以GUI它这个东西，是不会消失的，而且它也有很多其他，

01:40:00

就是包括做validation，去做，去win trust，去做auditing，各方面的这些实际的好处。另外一个方面，可能就是那agent到底要不要GUI？那可能yes，GUI will stay，但是agent并不需要GUI，我们可能就用命令行，用这个API就好了。这里面其实可能就有几个可能延伸出去的方向，第一个是，从实际的角度，如果是being pragmatic，那这个GUI显然是短期不会消失的，短期甚至是长期，是会一直需要用GUI的。因为就是这种图形化接口，作为这个整个digital world的，这个叫所谓的de facto interface，就是它是事实上的这个interface。所以就是所有绝大部分99%的，这个digital world里面的东西，都是有已经有GUI，可以通过GUI去交互的。而且这个GUI，它并不是只是交互，它在这个整个设计的过程中，它已经去encode了很多的这些相关的knowledge，constraints, business logic. Right.

Especially in these long-tail scenarios. Because for those software companies, they may have the technology to rewrite all of these things into CLI. But for long-tail, it's not possible. And for agents, because text is primary.

Right? It's a kind of one-dimensional expression. But there will be a lot of things that it means that it's not optimal. It's not the most efficient. Visual, it's two-dimensional, even higher-dimensional. So a lot of things, in fact, you just use this visual to express something more complicated, or some more complicated relationships. Using visual to express is more efficient. This is another aspect.

然後最後，我覺得可能是要算一筆，就是這種經濟帳，和這個人性的帳。我覺得這個也是，很有意思的一個地方。

Semantics.〔机器候选存疑〕

OK.〔机器候选存疑〕

This society is not so work. It's not like I come out and say I have a new set of standards. It has these benefits. The whole world will listen to you and rewrite their things. Unless you have this very strong motivation at various levels, these incentives. But this is very difficult to exist at the level of the whole world. Then you like deliberate adoption. It actually has such an incentive because it is suitable for people.

Right? Because people need to use it on purpose, so everyone uses it on purpose. But now, for example, I came up with a standard called MCP. Or I came up with a standard that allows everyone to write CLI. And then you expect all industries to adopt this in the next few years. This is almost impossible. Right? This is human society. It doesn't work that way. And this also involves other things. For example, there are so many of these big companies.

Banking, all kinds of key infrastructure, are all based on the COBOL system from decades ago. This thing won't change that fast. Another thing is, actually, you can count it as an economy. A lot of things, even if you can prove that you are a thing, for example, CLI, for agents, it is the best in the world. If you are all CLI, it will be better. Even so, it doesn't mean it is the best in all aspects.

你在很多的地方， 就是它的局部最优解， 就是它已有的这个solution， It's good enough， 它不需要去换成CLI。 所以我觉得大概我的想法， 是这几个方面吧。 所以我不觉得说， 就不管是从这个 GUI会不会消失也好， 从agent要不要GUI也好， 以及这个经济， 人类社会怎么运转， 这个人性是怎么样的也好， 我不觉得说，这个 CLI会全面的取代GUI。

你觉得Agent到今天为止， 它发展到什么阶段？ 它的关键瓶颈是什么呀？ 你觉得2026年Agent， 大家会以核心解决的问题是什么呀？ 是self-learning， 是memory，还是什么？

Actually, if we summarize the content we are discussing now, you will find that these things are all the same thing. That is, the memory we are discussing, the self-learning, the continued learning, the world model we are discussing, the specialization, specializing intelligence, how to become expert agents. But if it is based on what we just discussed, in fact, all these things are the same thing, right?

Self-learning or continual learning is one thing. And this world model is what he wants to learn. Specialization and becoming an expert agent is what he wants to achieve. And when he achieves this result, he will bring a lot of benefits. It's the most lacking thing for the current agent. For example, reliability. For example, speed.

OpenClaw is already so popular.

I think from a technical point of view, or from a frontier point of view, continuing learning, self-learning, is the main melody. As for the way of continuing learning, is it like what I said, continuing learning based on the world model? This is probably one of the bets. But we may see many different bets. This is also an interesting place.

And this is actually closely related to how fast the whole agent technology can be.

Reliability, speed, costActually, these are all the results of the previous questions.

你觉得现在这些大厂,不管是美国的大厂还是中国的大厂,他们bet的东西在agent上有什么不一样吗？ 他们都在bet什么样？

觉得曾经不太一样,但现在都在高度的统一了。 一方面是，就Anthropic现在是一家独大，然后又给大家打了个样嘛， 所以现在这个，大家都在,至少在很多方面，可能是在抄作业。

This is a big difference between this year and last year, right? Last year was still different. Before last year or at the end of last year, this was not so clear. But I think there will be some new bets coming out. Like Anthropic, OpenAI. Anthropic, of course, now everything has to be done. As long as it's related to productivity, they will do it. And OpenAI is now counting here. Google,I think Google is a bit unclear. On the one hand, they seem to have a strong modeling ability, and they have the best eco-system. On the other hand, they seem to have a lack of adoption in terms of life. So maybe there are some deeper things in it that I haven't seen clearly. Lack of applications. Then there are some interesting ones, like XAI. Before, Lao Ma has been... Actually, he is...This is one of his biggest bets.

So it's not a specially established org called MicroHard, which is the translation of Microsoft. It's actually going to be a computer user agent, and replace all of these softwares, and do all of the knowledge work. It should be a big investment. But recently, because of the turmoil within xAI, it should be quite affected. But technically, I think it's likely to use a line similar to Tesla.

Because Tesla FSD, it actually has a proven path, which is a relatively small model, visual, this kind of video-based, to directly do end-to-end modeling. At least it's a different bet. I don't know if it will succeed, good luck, but at least it's a relatively interesting bet.

And then there are some other interesting bets. For example, I know Jeff Bezos.

He recently opened a new company. He is going back to the position of operator. He is the co-CEO. His name is Project Prometheus. Prometheus. Actually, they are more low-key. But they probably have 6 to 7 billion dollars. 6 to 7 billion dollars. And what they are going to do is... Actually, there is a lot of part of computer use agent.manufacturing.这种物流啊，这种基建啊，这个这种工厂啊，这个in general，因为那个是Bezos比较擅长的部分。

然后像国内其实有很多这个很好的工作，像这个ByteDance那边，这个UI-TARS系列，然后包括到后来到豆包手机，是好像是叫这个名字，然后秦宇佳那边，就是做的挺多事情的。再包括智普那边，智普其实做agent的，是尤其这种computer user agent，是开始的挺早的，这种AutoGLM系列，就我们之间，可能还算是有一些渊源，因为我跟唐杰唐老师，也认识很多年了，之前经常会去清华做报告什么的。然后当时还是二三年可能夏天的时候，这个我们当时刚做完Mind2Web，然后就去去清华讲了一下，然后大家都很感兴趣，然后就开始了一些agent上面的合作。然后当时还一起做了一个work，叫做agent bench，也是算是agent最早的benchmark之一。然后后来他们可能那个，就agent这一块，也做了越来越多了。但是现在OpenClaw之后，应该是我觉得大家应该都有自己的Claw strategy了吧。

现在的agent呢，我觉得他的做任务的时候，可靠性还是，就不稳定嘛，特别是一些长程任务。你觉得怎么能够提高他的稳定性，可靠性，甚至说安全？

对，again，就是我觉得这些其实都是，一个world modeling的问题，或者是一个这个能力上的问题。就是因为他对这些事情不熟，因为他没有学过，但即使做过，他也没有一个有效的方式，把它给像人一样去学会，成为一个part of my expertise，

所以它才会导致这些不稳定，导致这些这个就甚至是某一些安全问题。因为你想一个就对于人来说也是，intern，就更容易去犯这些安全方面的错误，但你一个老师傅就不会，对吧？就因为我已经学会了，我已经知道了，就是做这些事情容易有安全风险，做哪些事情是安全的。但是security稍微有点不一样，security是更加这种worst case scenario，

就是它需要更专门的方法。但很多safety的问题，实际上是对于agent来说，是归根结底是一个能力问题。

为什么现在越来越多的researcher，都选择自己创业，来继续做自己的research，而不选择在学校，也不选择在像OpenAI这样的组织？

好问题。当然这是我个人观点，我不代表其他的老师。从我个人来说，我当然是非常喜欢学校，之前就是为什么我会在学校当那么多年老师。之前我是在微软有全职工作的，当时的收入可能就比学校的工资要高三四倍了，更别说现在的这个gap了。但我还是很果断的，就是去学校了，因为对于我来说，就没有什么需要犹豫的。

我是一个可能兴趣很多的人，就是会有各种各样的奇怪的想法，可能同时间有十个东西我想做。那我在微软或者在OpenAI其他地方，那可能我也能做，但我只能做一个事情或者两个事情，但我想要同时做十个事情，那这个学校就是这个最好的去做这些，这个相较于就是钱来说，收入上来说，我觉得是对我要重要的多的事情，所以其实就没有什么好犹豫的。其实从学校到自己创业，我觉得还本质上是相同的原因。就是你知道我们这一代，可能有点算是，算最早做agent的这拨人，

然后就经历了这个完整的周期，是早期的时候，它更像是一个proof of concept的阶段，就是早期验证的阶段。那很多时候，它就是你有一个idea，你去通过精巧的低成本的方式，把这个idea给证明出来了，然后去说给大家，然后就是产生了你的这个对整个领域的发展，就是起到的比较不错的作用。

但到从25年我觉得开始的话，我们已经度过了那个阶段了，那大部分真的有意思的，尤其是agent相关的idea，它需要的资源，就这资源包括这个钱上的资源，就是你要去GPU的资源，你要去用大量的这些API的资源，到你这种人上的资源，就是你要有足够强的团队，能去快速的去试错，去执行，它跟学校的这个，基因是不太匹配的，我觉得是很重要的原因吧。就是为什么在这个时间点，其实就有很多的老师，就出来自己创业，或者是去做一些别的事情。

你现在创业半年，你自己感觉怎么样？

感觉还不错，当然是，跟学校的节奏，所以我觉得还挺好的。

为什么你说，学术界和创业有根本性不同？

可能因为我们Neocognition，它还是一个research lab性质，所以就相对来说还好一点。但如果你是一个正常的startup的话，那你的这个整个incentive structure，就是会完全不一样。你要去快速地做市场的验证，你要去怎么去please customers，去please investors，去这个，找到product market fit，并且快速的去scale。所以它本质上是一个，它是要去一个做深做尖，产生一个wedge的一个过程。然后你要去deal with的这些population的这个persona，也是非常不一样。但在学术界的话，这些constraints会少非常多吧，尤其是如果你没有太大的funding上的压力，就是你有足够的funding，做你想做的research的话，那这个你的day to day，是会非常不一样的。

当然我觉得，还是有很多互通的地方，在某种程度上，确实是跟去管一个startup是类似的。

你刚才说，你属于关联性比较强的人，这跟你自己的成长环境和成长经历有关系吗？

我觉得有，但这个是可以有意思的聊一聊。就我从小，不是一个那种典型的，就是学习好的孩子，其实是相当非典型的。就我是属于那种，会凌晨三点钟，从家里偷偷溜出来，去网吧玩游戏的那种。甚至网吧那个时候一般还没有开门，然后会去敲网吧的后门，然后这个老板睡觉的地方，然后他给我开门，然后让我去玩，然后玩到七点再去上学的那种，

然后就从小就是，这些玩的方面，可能哪样都没耽误吧。但可能有一件事情，是我觉得对我印象比较大，就坚持的很好的，就是读书。从小就非常喜欢读书，读任何，就我们家里有的书，只要它是纸质的东西，我就会拿起来读，不管是历史也好，甚至政治的东西也好，或者故事会也好，言情小说也好，都喜欢读。然后在读书这个过程中，就会，读书它本身就是一个构造世界的过程，对吧？就你通过文字，去在脑海中构造出的那么一个一个的世界，并且去构造出来这个各个世界之间的关联，就那个事情是对我影响很大的。当然为什么我喜欢读书，这个我已经想不起来了。

读书这个事情对我的学习和人格的养成，我觉得是非常重要。

02:00:00

然后这个可能也是因为这种比较奇特的成长经历吧，我确实玩上面没耽误，但是可能学习最后也没耽误。反正就从小学一路到高考啊，大学啊，就成绩都还挺好的。我当时是高考的时候，是就我可能是属于这种性格，平时有点这个不是特别的一门心思的扑在学习上，到需要的时候就真上的那种，就是一旦知道，有一个比较明确的一个考验在那，那可能就会在我认为需要的这个时间点上，开始就全力的去准备。所以最后可能不管是这个中考啊，还是到这个比如说当时湖南省这个自主招生，清华自主招生第一届还是第二届，当然是，应该是，虽然我是一个很小的县城出身的，这个教育资源，其实说不上多好。

但当时应该是这个自主招生，然后可能我们全校，就最后一共也就分了两个名额，然后跟像长沙的那些名校比，就差很远。但我最后可能也是发挥的还挺好的，就是准备的也比较充分，然后可能是，那个全省前几名的这个样子，然后是，所以就清华是相当于是，有自主招生这种降30分录取那样，就是最高的那一档。

当然其实最后没用上，但他给我这个可能高考的时候，就是起了很大的一个心理上的作用，就好像觉得有这种back up的感觉，所以这个对心态挺好的。所以当时高考应该也是湖南省前十，去的清华，然后就拿了奖学金。这个对我很重要，因为这个我们家庭条件并不算特别好，所以这个奖学金，是这个有很大的帮助。

然后这个过程，可能就养成了这样的一种性格吧，就是一方面是，就是有事的时候可以拼；另一方面，是从这个人性的底色来说，可能是属于那种不知道该怎么形容，就我自己形容的话，可能会叫做混不吝。

不觉得说，这些东西，它会它有那么大的所谓，就好像，我要因为要什么东西，我就那个吃也吃不好，睡也睡不好，就一定要得到。就很多事情，我觉得就没有那么所谓。然后另外一方面呢，我又知道说，如果我真的想要一个事情，I put my mind to it，I put my effort to it，大概率是能够做到的。所以大概就有这样一个奇妙的一个结合，这样的一个，觉得性格确实是对我影响非常深，也体现在我整个做研究的过程，PhD的过程，包括做老师的这个过程，甚至可能包括现在这个创业的过程里面。

所以创业失败了会干嘛？

如果创业失败了，就再去换个地方做research吧。

我听就是也做neo lab的人说，其实美国，你们其实创业的安全垫还挺高的，对吧？

这可能确实是美国一个……

对，退出的方式有很多，而且VC和大厂之间，就有很多的关系，VC可能投了你，他也会想办法帮你找后路。

hopefully，这个我不确定，但hopefully。做这个事情，其实也没有太想什么后路不后路这些事情，这可能也跟我这种混不吝这个性格有点关系。我觉得这个是在这个时间点应该做的事情，是正确的事情，那就做吧，就也不用去想这个后路会怎么样。

你纠结了多久？

可以说从来没有纠结。就我一直很知道就是我是会去做一个startup的，因为我觉得就agent的这个事情，真的要去，做到一定程度之后，就它的这个research和production是分不开的。就比如说现在我们的一个，就之前讲的这所有这些continual learning，这个specialization，一个底层逻辑是，我相信这个最大的learning signal，接下来这个agent learning signal，来自于continual learning from deployment。

你需要去这些真实环境里面去学习，持续学习。那你这个前提，是你得有deployment，你才有learning。那你在学校，是很难做这样的deployment。所以我一直知道，就是我是会开始做agent research之后，就是早晚会去做startup，这只是时间点和技术方向的这个选择。

因为我们确实做agent比较早，那可能很早就几年前，可能我们就能出来做一个startup，那可能是one of the very first，agent startups。但是我们没有去选择在那个时间点做，就说不上是纠结，而是在一直想的一个问题，就是到底什么时候做，到底做什么。

我是到这个，因为我一直之前一直觉得没有ready，这个从整体的这个大环境的这个技术根基没有ready，到我自己的对于整个这个agent的这个事情的想法，也没有ready。

但是就可能就直到，这个25年年初年中的样子，我觉得是终于看到了，底层技术也开始变得ready，包括这些LM，就各方面tool use，coding跟能力提高，multimodal，到这个，就我对agent这个整个事情，它的现状是什么，它的bottleneck到底在哪，我觉得是有了一个更深刻的认知，所以就出来做了这个事情。

基于你这么长时间的agent研究历史，你们对agent未来的发展提出几个预测。

好问题。你觉得是技术上的预测，还是这个对社会影响上的预测？我觉得技术上来说，我相信continual learning是会被解决的，而且是未来几年的时间，然后这会导致agent非常广泛的应用，渗透到社会的各个角落，那会根本性的改变很多行业的这种生产关系。

那这样的改变，到底是一个可控的改变，还是一个不可控的改变，这实际上是我们现在每一个人的，尤其是在做这些AI Research的人的责任。

现在最大的一个，我觉得大家的一个concern，就有些人可能会担心说，这个所谓的existential risks，就是这些AI，它会hit singularity，它会这个快速的自我迭代，然后远超人类智能，然后去消灭或者取代人类。我觉得这个是，在可预见的未来，我是看不到这个可能性，因为其实那个，那个事情，它很大程度上，它不是只是intelligence问题，它是更高层面的一个能力的缺失，是这种所谓的innate goals，这种intention，这种生存压力的这个缺失。至少在现在，我没有看到，有是往AI里面注入这些，这些原生的目标，这些原生的intention的这个可能的方式。那他们现在所有的目的，都是人为赋予的。但是AI确实会带来很大的实际，上的对社会的影响，那最大的之一，可能就确实就是job displacement，就这种生产力结构的变化。

如果你真的是，这个AI agent，能大规模的去取代这个人类的，尤其是这些knowledge worker的工作，然后你又不能，一方面，你不能产生足够多的这个新的岗位，去承载这个displaced workforce；另一方面，你又没有去产生好的，这种收益分配的机制，再分配的机制，去给社会兜底，而这个大部分收益，都是由几家比如说头部的公司，或者是借资本去获得的话，那这个是会对社会产生极大的影响。这个是我认为是真正的concern。

那对于AI researcher来说，我觉得我们每一个人都是有责任的，怎么能去尽到自己的这个，就一份力量，去……这可能说的稍微有点矫情，但是我觉得是确实是这个一个非常真实的一个感受吧，就是怎么能去尽到自己的一份力量，去防止这个事情的发生，或者减小它的影响，这是每个人都需要思考的问题。

就要从我的角度来说，我觉得可能很重要的一件我们可以做的事情，是怎么去democratize，access，to frontier，agent capabilities，就是让agent这个事情，就尤其powerful的这种expert level，agent这个事情，变得不是门槛很高，你需要有这种头部公司的那种资本，那种资源才能做的事情，他如果有好的想法，他有他的这个独特的洞察，他能去有这个非常accessible的这个技术的手段……

一个全球范围内你喜欢的食物？

喜欢的食物，火锅吧。

基于所有读过的书，推荐两本必读书。

我觉得一本肯定是很明确的，就是有本书，叫做A Brief History of Intelligence。但可能现在已经有点变成这个，这个每个人都会提的书了。其实这本书是他在刚出的时候，23年刚出的时候，就买了，当时就马上读完，然后去推荐给就实验室的所有学生，说你们都应该要读这本书。这个是把AI和这个Evolution，和这个Neuroscience，结合的最好的，但又最通俗易懂的书。甚至包括这个其实有我自己的一些research的工作，都是直接受这本书的影响。比如说他这个书里面有一个章节，叫做Mice in the Imaginarium，还有一个章节，叫做这种Learning by Trial and Error。Mice in the Imaginarium，其实就是说这个老鼠怎么用这个想象力，对这个世界建模，来指导它的决策。然后后面我们写的一个paper，就叫做LLMs in the Imaginarium，是去learning tools through simulated trial and error，实际上是受这个上面一些观点的直接影响。

第二本书的话，但我最近是比较喜欢，这个A Thousand Brains那本书，因为其实我觉得是看到的对于这个人脑到底是怎么work的，一个非常大胆的一个theory，虽然它这里面各种evidence，还非常的早期，非常的粗浅，但我觉得至少是，因为我是很喜欢生物，很喜欢读，就你可能从这个访谈过程你能看出来，就很喜欢去了解这些生物相关的东西的人。在我基于我现在的这些阅读的话，我觉得这本书的这个theory，是非常make sense的。

你心目中，影响AI进程的几篇论文是哪些？

你说主要focus在这个近期，比如说近十年的，还是这个整个历史？你要整个历史的话，你看第一篇那个Neuron的那个论文，好像是一九四几年，是一个，不太记得他们的名字了。当时他们是想用这个，想用一个computational model，来去当时是在neuroscience那边，开始有了对于这个单个neuron的一些工作机制的一些理解，然后他想用一个computational的方法，去capture这个过程。那就直接导致后面的这个，所有的这些neuron network，或者是整个的这种，Biologically inspired的这些AI的发展，所以那个我觉得是非常根本的。

当然你像图灵老爷子的这些工作，就不说了。你叫backpropagation，Hinton他们的工作，虽然可能不一定是这个formulation最早的工作，但毫无疑问，是把他这个大众化popularize的工作，当然是有非常深的影响。然后到AlexNet，就是这个整个Neural Network的文艺复兴。到这个Word2Vec是13年，就AlexNet是12年，Word2Vec是13年，是重新把Neural Network引入了language processing。

在那个之前，就是大家整个NLP，对于Neural Network，是可以说是一个嗤之以鼻的状态。那13年也是我就PhD，就我开始做AI做这个相关的工作的时候，所以对我的影响其实非常深。

然后你到这个18年BERT，也是一个有很深远的影响的工作。虽然现在因为GPT的发展，就大家对于BERT，很多年轻一代可能不知道了，但那个其实上，是真正第一个大规模的work的这样的一个foundation model for language，然后去引领的整个language processing这个工作范式的变化。

到17年transformer，of course，这个everyone knows that。到14年这个attention，就现在这个transformer，它并不是这个凭空冒出来的嘛。就transformer里面的这些主要的机制，其实都是之前的paper来的。你像这个14年，就attention这种selective attention机制，是14年的两篇paper，一篇这种sequence to sequence modeling，一篇是那个nyu他们那边做的这个，这种做Machine Translation的，从那边来的。然后后来Transformer这边，变成了这种Full Self-Attention，然后包括这个Transformer里面这些Shortcut的Connection，这些Residual Connection，那当然是从ResNet来的。或者ResNet，它也是从之前的更早一些Paper，一些Highway Network那些来的。这些都是Connected。然后你再到这个GPT系列，对吧？这个ChatGPT，对这个整个领域，甚至是超过AI领域的这个深远的影响，然后导致了整个这个产业的这个新的格局。当然你像其他像chain of thought呀，Toolformer呀，他们都是有各自的影响吧。大概就是这些一下子想到的。

一下想到了好多。基于你当下的认知，一个关键的重要的bet是什么？

重要的bet，那就是all the way continual learning，all the way world modeling。

你听过我的播客没有？你听过哪些？

听过挺多的，对，尤其是以前我时间还更多一点的时候，经常听的。最近是时间更少一点，创业之前。最近赛宁的这个，听过部分，对，七个小时确实有点长，一直听了两次都还是没有听完。这个之前记得有杨植麟的，对吧？然后有这个顺宇的，然后还有一些更偏创业相关的。

我们的工作室，叫做语言即世界工作室，当你第一次听到这个名字的时候，你会想一些什么呀？

我想这个就是，that's the truth。这个就是就能看出来，就是我对于语言，对于世界，这个都是，对啊，that's my belief。所以这个名字写得非常好。

不知道这一段你要不要录进去，就是我个人的经历，完全没有对大家，尤其对小朋友，有不良引导的意思。这种玩游戏翘课，或者是这种高强度的玩游戏，并不是一件值得提倡的事情。

好了，今天的节目就是这样。这里是商业访谈录，是一档由语言即世界工作室出品的深度访谈节目。你可以到公众号关注我们的工作室，获取更多的信息。我们的公众号，是语言即世界，Language is world。我们希望和你一起，从这里探索新的世界。
