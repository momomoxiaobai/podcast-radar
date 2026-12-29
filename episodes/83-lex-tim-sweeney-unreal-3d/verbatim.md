# Lex Fridman × Tim Sweeney: Unreal Engine & Future of 3D Worlds · 完整逐字稿

> **来源说明**：源自 Lex Fridman Podcast 官方英文完整逐字稿（https://lexfridman.com/tim-sweeney-transcript）
>
> **阅读导航**：本页为 100% 完整原始文本（零删减，支持上方关键词检索跳转）。快速把握核心结论请切换 [[tab:digest|精华摘要]]，图文结构化精读请切换 [[tab:transcript|精编文稿]]，人物与概念速查见 [[tab:glossary|人物与术语]]。

---

## Host of the Lex Fridman Podcast.

<figure>
  <img src="assets/cover.jpg" alt="Lex Fridman Podcast #467 · 开场演播室实景（Tim Sweeney / Lex Fridman）">
  <figcaption>现场实景：<strong>Lex Fridman Podcast #467 · 开场演播室实景（Tim Sweeney / Lex Fridman）</strong></figcaption>
</figure>

## Table of Contents

## Episode highlight

**Tim Sweeney** `[00:00:00]`: Humans are by far the hardest part of computer graphics because millions of years of evolution have given us dedicated brain systems to detect patterns in faces and infer emotions and intent because cavemen had to, when they see a stranger, determine whether they were likely friendly or they might be trying to kill them. And so people in the world have extraordinarily detailed expectations of a face and we can notice imperfections, especially perfections arising from computer graphics limitations. Okay, one part is capturing humans and so [inaudible 00:00:33] really advanced, dedicated hardware that puts a human in a capture sphere with dozens of cameras in them taking high resolution, high frame rate video of them as they go through a range of motions. And then capturing the human face is complicated because the nuanced detail of our faces and how all the muscles and sinews and fat work together to give us different expressions.

> **译**：蒂姆·斯威尼：人类可以说是计算机图形学中最难攻克的部分，因为数百万年的进化赋予了我们专门的脑系统，用于检测面部模式并推断情绪与意图。这是因为原始人在遇到陌生人时，必须判断对方是友善还是可能想杀了他们。因此，世人对人脸有着极其细致的期望，我们能注意到任何瑕疵，尤其是那些源于计算机图形学局限性的不完美。好吧，一方面是捕捉人类，因此需要非常先进的专用硬件，将人置于一个装有几十个摄像头的捕捉球中，在他们经历各种动作时拍摄高分辨率、高帧率的视频。然后捕捉人脸非常复杂，因为我们面部的细微细节，以及所有的肌肉、肌腱和脂肪如何共同作用来呈现不同的表情，这一切都极其繁复。

**** `[00:00:53]`: So it&#8217;s not only about the shape of a person&#8217;s face, but it&#8217;s also about the entire range of motion that they might go through. So that&#8217;s the data problem. There&#8217;s a lot of other problems with computer graphics. There&#8217;s technology for rendering hair, which is really hard. Because you can&#8217;t render every&#8230; Again, we know the laws of physics. It would be easy to just render every hair. It would just be a billion times too slow. So you need approximations that capture the net effect of hair on rendering and on pixels without calculating every single interaction of every light with every strand of hair. That&#8217;s one part of it. There&#8217;s detailed features for different parts of faces. There&#8217;s subsurface scattering because we think of humans as opaque, but really our skin, light travels through it. It&#8217;s not completely opaque, and the way in which light travels through skin has a huge impact on our appearance.

**** `[00:01:38]`: And this is why there&#8217;s no way you can paint a mannequin to look realistic for a human. It&#8217;s just a solid surface and we&#8217;ll never have the sort of detail you see.

**Lex Fridman** `[00:01:48]`: That kind of blew my mind, thinking through that. I think I heard that sort of the oiliness of the skin creates very specific, nuanced, complex reflections and then some light is absorbed and travels through the skin and that creates textures that our human eye is able to perceive and it creates the thing that we consider human, whatever that is. All of that, while considering all the muscles involved in making the nuanced expression, just the subtle squinting of the eyes or the subtle formation of a smile, it&#8217;s the subtlety of human faces that you have to capture, like the difference between a real smile and a fake smile, but the way to show beginning of a formation of a smile that actually reveals a deep sadness, all of that, when I watch a human face, I can read that. I could see that you have to have the tools that, in real time, can render something like that, and that&#8217;s incredibly difficult.

> **译**：莱克斯·弗里德曼：这真让我大开眼界。我好像听说过，皮肤的油润度会产生非常特定、细腻且复杂的反光，然后一部分光线被吸收并穿透皮肤，从而产生人眼能够感知的质感，并造就了我们认为是“人”的东西，无论那是什么。所有这一切，在考虑到所有参与制造细腻表情的肌肉时，仅仅是眼睛微微眯起或微笑的微妙形成，都是你必须捕捉的人脸微妙之处——比如真笑与假笑的区别，或者通过展现一个实际上透露出内心深处的悲伤的微笑雏形。所有这些，当我看着一张人脸时，我都能够读懂。我能看出你必须拥有能够实时渲染这种效果的工具，这可以说是极其困难的。

**Tim Sweeney** `[00:02:50]`: That&#8217;s right. Getting faces right requires the interplay of literally dozens of different systems and aspects of computer graphics. And if any one of them is wrong, your eye is completely drawn to that and you find it on the wrong side of Uncanny Valley.

> **译**：蒂姆·斯威尼：没错。要把人脸做好，需要几十个不同的系统和计算机图形学方面的相互作用。只要其中任何一个环节出错了，你的目光就会完全被它吸引，并发现它落在了“恐怖谷”的错误一侧。

## Introduction

**Lex Fridman** `[00:03:06]`: The following is a conversation with Tim Sweeney, a legendary video game programmer, founder and CEO of Epic games that created many incredible games and technologies, including the Unreal Engine and Fortnite, which both revolutionized the video game industry and the experience of playing and creating video games. This is the Lex Fridman podcast. To support it, please check out our sponsors in the description. And now, dear friends, here&#8217;s Tim Sweeney.

> **译**：莱克斯·弗里德曼：接下来是对蒂姆·斯威尼的访谈。他是一位传奇的电子游戏程序员、Epic Games 的创始人兼CEO，该公司创造了许多令人惊叹的游戏和技术，包括虚幻引擎和《堡垒机》，这两者都彻底革新了电子游戏产业以及游玩和创作电子游戏的体验。这里是莱克斯·弗里德曼播客。为了支持本节目，请查看说明栏中的赞助商。现在，亲爱的朋友们，有请蒂姆·斯威尼。

**Lex Fridman** `[00:03:06]`: When did you first fall in love with computers and maybe with programming?

> **译**：莱克斯·弗里德曼：你是什么时候第一次爱上计算机的？或许还有编程？

## 10,000 hours programming

**Tim Sweeney** `[00:03:42]`: I had a brother, Steve Sweeney, who 16 years older than me, and at some point when I was a little kid, he went off to work in California for a tech company and he&#8217;d gotten one of the first IBM PCs. And so for one summer, I think I was about 11, I went to visit him in California. It was my first trip away from my family just to hang out with him and he had this brand new IBM computer and I learned to program over the course of a few days in BASIC. I was just blown away with the capabilities of computers at the time. It was unbelievable what they could accomplish, and I just was hooked from that point onward and very much wanted to be a programmer.

> **译**：蒂姆·斯威尼：我有一个哥哥叫史蒂夫·斯威尼（Steve Sweeney），比我大16岁。在我很小的时候，他去加州的一家科技公司工作，并且买回了最早的 IBM PC 之一。因此，大约在我11岁那年的某一个夏天，我去加州看望他。那是我的第一次离开家人的旅行，纯粹为了和他待在一起。他有一台崭新的 IBM 计算机，我在几天之内通过 BASIC 学会了编程。当时我对计算机的能力感到大为震撼。它们能完成的事情简直不可思议，从那一刻起我就彻底迷上了，非常渴望成为一名程序员。

**Lex Fridman** `[00:04:19]`: Do you remember what you wrote in BASIC? Is it a video game type thing? Is it like for loop, some numerical thing? Do you remember?

> **译**：莱克斯·弗里德曼：你还记得你在 BASIC 里写了什么吗？是一个电子游戏类型的程序？还是像 for 循环之类的某种数值计算？你还记得吗？

**Tim Sweeney** `[00:04:27]`: Yeah, it&#8217;s funny. I have a perfectly vivid memory of all of the first things I learned to program. I have a hard time remembering people&#8217;s names, but code really sticks with me. Every step and every challenge, there were lessons learned, some of which I&#8217;ve come to realize were just like me getting over some learning hurdles. But other things were actually shortcomings of programming languages and the realization that there are actually better ways than what a programmer is learning to program for their first time. A lot of what they&#8217;re facing isn&#8217;t the challenge of learning a new art. It&#8217;s friction introduced by failures of programming language design. And so I&#8217;ve constantly come back to those early lessons there as I&#8217;ve progressed and done more and more things including building programming languages.

> **译**：蒂姆·斯威尼：对，这挺有意思的。我对所有最早学会编程的东西有着极其生动的记忆。我很难记住别人的名字，但代码却深深印在我的脑海里。每一个步骤和每一个挑战，都有所收获，其中一些我后来意识到只是我克服了一些学习障碍。但另一些则是编程语言本身的缺陷，并让我意识到其实有比程序员初学编程时所学的方法更好的途径。他们面临的很多问题并不是学习新艺术的挑战，而是编程语言设计失败所引入的摩擦。因此，当我不断前进、做了越来越多事情（包括构建编程语言）时，我总是不断回想起那些早期的经验教训。

**Lex Fridman** `[00:05:11]`: Yeah, the friction and the pain is the guide to learning in programming. If I were to describe programming journey that&#8217;d be marked by pain and that pain, you shouldn&#8217;t escape the pain. The pain is instructive for you to understand programming languages. But do you remember what kind of stuff you were writing at that time? Just the early programs?

> **译**：莱克斯·弗里德曼：对，摩擦和痛苦是编程学习的向导。如果要我描述编程之旅，那就是由痛苦标志着的，而你不应该逃避这种痛苦。这种痛苦具有教益，能让你理解编程语言。不过你还记得当时你在写什么样东西吗？就那些早期的程序？

**Tim Sweeney** `[00:05:35]`: Yeah. In the early days, I wrote a little bit of everything. I wrote some games. The first game I wrote on the Apple II was, since I only knew how to program in text mode, the computer would throw asterisks across the screen, they&#8217;d flow from left to right, and you&#8217;d have a parenthesis on the right-hand side of the screen and it looks like a baseball mitt and you&#8217;re supposed to catch the asterisks. That was my very first game. It took about a couple hours to build and tune, and I went from there. But I built a lot of things. I built databases at different points. I built a programming language and a full compiler for a language like Pascal because I didn&#8217;t know where you went to buy one of those. So I made my own. And one of fun things at that time was bulletin boards.

> **译**：蒂姆·斯威尼：是的。在早期，我几乎什么都写了一点。我写了一些游戏。我在 Apple II 上写的第一个游戏是：由于我当时只懂得在文本模式下编程，计算机会在屏幕上抛出星号，它们从左向右流动，屏幕右侧有一个括号看起来像棒手套，你的任务是去接住这些星号。那可以说是我的第一个游戏。它花了我大约几个小时来构建和调整，我就是从那里开始的。但我构建了很多东西。我在不同阶段构建过数据库。我还为一个类似 Pascal 的语言构建了一个编程语言和完整的编译器，因为我当时不知道去哪里买那种东西。所以我自己做一个。当时觉得很有趣的一件事就是电子公告板（BBS）。

**** `[00:06:17]`: Before we had the internet in the hands of consumers, you used your modem and you dialed into a local phone number and connected to whoever was running the computer there. And every town or city had hundreds of these bulletin boards run by different people with their own personalities and themes. And so I spent a lot of time building a bulletin board program and learning how to deal with database management and user interface and dealing with multiple users concurrently and things. And so, I don&#8217;t know, I&#8217;d probably spend about 10 or 15,000 hours writing code just on my own as a kid between age 10 and age 20 before I actually shipped a program to the outside world.

## Advice for young programmers

**Lex Fridman** `[00:06:56]`: 10 to 15,000 hours. What was the value of the hours as a kid you put in in programming that led to the success you&#8217;ve had in later life? Maybe this is by way of advice to younger people in terms of how they allocate the hours of their early life.

> **译**：莱克斯·弗里德曼：1万到1.5万个小时。作为一个孩子，你投入在编程中的这些小时，其价值是什么？它如何引导了你后来在生活中的成功？也许这可以作为给年轻人关于如何分配他们早期的生活时间的建议。

**Tim Sweeney** `[00:07:12]`: Yeah, it&#8217;s not just hours. It&#8217;s really striving to learn, to understand what knowledge you have, what knowledge you lack, and to continually do experiments and work on projects that improve your knowledge base. And I didn&#8217;t do this with a great amount of structure or planning. I was rather just going from project to project, doing things that I thought would be fun and cool. And with each project I learned new things, learning about how to store and manage data, learning how to deal with advanced data structures, how to write complex programs that have deeply nested data and control flow. Each one of those provide a lesson which were later essential. In 1991, I released my first game and over the course of that decade went from zero commercial releases to the first generation Unreal Engine. But this was largely just using the knowledge that I&#8217;d built up over the previous decade, just doing fun hobby projects. And if I hadn&#8217;t done all of that work, there&#8217;s no way I could have ever built the things that came later.

> **译**：蒂姆·斯威尼：是的，这不仅仅是时间。真正重要的是努力去学习，去理解你拥有什么知识、缺乏什么知识，并不断进行实验、从事能改善你知识库的项目。我这样做时并没有太多的结构或规划。我只是从一个项目跳到另一个项目，做那些我认为好玩、酷炫的事情。通过每一个项目，我都学到了新的东西：学习如何存储和管理数据，学习如何处理高级数据结构，如何编写具有深度嵌套数据和控制流的复杂程序。每一个这样的项目都提供了日后必不可少的经验教训。1991年，我发布了我的第一款游戏，在那十年里，我从零个商业发布走到了第一代虚幻引擎。但这在很大程度上只是利用了我过去十年通过做有趣的业余项目所积累的知识。如果我没有做所有这些工作，我是绝不可能构建出后来那些事物的。

**Lex Fridman** `[00:08:15]`: All the experimentation and all the exploration somehow contributed, somehow made sense later on. All of that is integrated somehow in the stuff you build. It&#8217;s funny how life works. The pieces kind of come together eventually.

> **译**：莱克斯·弗里德曼：所有的实验和探索不知何故都作出了贡献，不知何故在后来都变得意义重大。所有这些都以某种方式融入了你所构建的东西中。生活的工作方式真是奇妙。各种碎片最终总会汇聚到一起。

**Tim Sweeney** `[00:08:32]`: Yeah, there are definitely karate kid moments because all this time I was learning math in high school and in college I studied mechanical engineering. And so you learn all kinds of math, vector calculus and vector math and matrices and all of these related fields, physics and stress and strain and how to deal with complex physical systems. And yeah, I wasn&#8217;t really sure how engineers would actually make use of that knowledge. Do you just forget about it when you actually go off to do work or do you write down equations on paper? It was actually not clear as an early engineering student what you do, but when I started writing the first generation Unreal Engine and I was dealing with 3DMS, I was like, wait, I know this stuff. I learned this. And so suddenly like the karate kid, you get to paint the fence and wax the car and suddenly put all the pieces together into a 3D engine based on a whole lot of accumulated programming language and math knowledge, often knowledge gained without ever anticipating that I might use it in that way.

> **译**：Tim Sweeney：是的，这绝对有一种《小子难缠》里的时刻，因为那段时间我一直在高中和大学学习数学，大学时我学的是机械工程。所以你会学到各种各样的数学，比如向量微积分、向量数学、矩阵以及所有这些相关领域，还有物理学、应力与应变，以及如何处理复杂的物理系统。是的，我当时其实并不确定工程师们究竟会如何应用这些知识——你在真正去工作时会把它们忘掉，还是会在纸上写下方程？作为一名初出茅庐的工程系学生，你其实并不清楚该怎么做，但当我开始编写第一代虚幻引擎（Unreal Engine）并处理3D数学时，我想：等等，这些东西我懂，我学过。于是，突然之间，就像《小子难缠》里那样，你得去刷栅栏、打蜡擦车，然后突然把所有这些通过积累的编程语言和数学知识拼凑在一起，构建出一个3D引擎——而这些知识往往是在你完全没有预料到会以这种方式使用它们的时候学到的。

**Lex Fridman** `[00:09:37]`: Also, I think what&#8217;s useful is over and over learning a hard thing and then showing to yourself that you can do it, that you can learn a hard thing. So then when you come to having to write a 3D engine in ways that haven&#8217;t been done before, you&#8217;re like, I&#8217;ve been here. I&#8217;ve been here in this experience, I don&#8217;t know what to do, but we&#8217;ll figure it out. We&#8217;ll learn. I&#8217;ll learn all the necessary components. So just not being afraid of something new.

> **译**：Lex Fridman：另外，我认为有用的一点是，一次又一次地去攻克一个难题，然后向自己证明你确实能做到，你能学会一个难题。所以当你日后需要以从未有过的方式去编写一个3D引擎时，你会想：我经历过这个。我有过这样的经验，虽然现在不知道该怎么做，但我们会搞定的，我们会学会的。我会学完所有必要的组件。所以，就是不要对新事物感到恐惧。

**Tim Sweeney** `[00:10:10]`: That&#8217;s right. And constantly striving to make connections between these fields and look for their applications. Long after I chipped Unreal Engine, it was like going back through an engineering textbook and looking at, oh yeah, I used that, I used that, I used that. And then I got to the section on eigenvalues. I&#8217;m like, I don&#8217;t know what the hell this is. But it turns out eigenvectors and eigenvalues were the critical breakthrough that made the Google search engine technology work and stand apart from the rest because they found if you threw all the links that exist into the web and links from and to different sites and you put them in a giant matrix and you conclude it, you found a dominant eigenvalues.

> **译**：Tim Sweeney：没错。并且要不断努力在这些领域之间建立联系，寻找它们的应用场景。在推出虚幻引擎很久之后，我再去翻阅工程教科书，就会发现：“哦，对，我用过那个，我用过那个，我用过那个……”然后当我翻到特征值（eigenvalues）那一节时，我想：“这到底是个什么鬼？”但事实证明，特征向量（eigenvectors）和特征值正是让谷歌（Google）搜索引擎技术得以运作并脱颖而出的关键突破口，因为他们发现，如果你把互联网上存在的所有链接、不同网站之间指向和被指向的链接全部扔进一个巨大的矩阵中，然后进行计算，你就能找到一个主导特征值。

**** `[00:10:46]`: Then those eigenvectors described the best search results for different things. And so constantly picking up knowledge and looking for ways to put it together is the thing to do. And if you aspire to be a programmer, you&#8217;ve got to write a lot of code and you&#8217;ve got to continually learn new things and improve. And if you want to be an artist, you&#8217;ve got to continually draw artwork of all styles and all kinds and constantly push yourself to learn more and more, because you never know exactly what you&#8217;re going to end up doing in the long run, but the more knowledge you have and the more skills, the more chance you have putting it together and being successful.

**Lex Fridman** `[00:11:20]`: And whether you&#8217;re a programmer or an artist, you should probably take linear algebra, even though it doesn&#8217;t make sense at the time.

> **译**：Lex Fridman：所以不管你是程序员还是艺术家，你大概都应该学一下线性代数，尽管它在当时看起来毫无意义。

**Tim Sweeney** `[00:11:25]`: I found getting an engineering degree and then never working in an engineering field, just being a computer programmer, was immensely valuable. I went to University of Maryland, which for some disciplines it&#8217;s kind of known as a party school, but they worked the engineers to death, worked really hard. And if you learn any engineering discipline, you learn massive amounts of math and you learn the rigor of problem solving, not just what you find from the Wikipedia article, but going through all of the exercises of solving complex problems and building up series of solutions to derive in an answer. It&#8217;s valuable and it embodies the knowledge that you need as a programmer. And people often go to university and think, okay, my goal here is to get good grades, so I get a diploma and I prove to an employer that I&#8217;m valuable.

> **译**：Tim Sweeney：我发现获得一个工程学位，然后不从事工程领域的工作，仅仅做一个计算机程序员，是一笔巨大的财富。我去了马里兰大学（University of Maryland），在某些学科里它有点被认为是个“派对学校”，但他们把工科生折腾得要命，学业极其繁重。如果你学习任何工程学科，你就会学到大量的数学知识，并学会严谨的问题解决方式——不仅仅是从维基百科文章里找到答案，而是通过经历解决复杂问题的全过程，并建立一系列解决方案来推导出一个答案。这非常宝贵，它体现了你作为一名程序员所需的知识。人们经常去上大学，然后想：“好吧，我这里的目标是取得好成绩，这样我才能拿到文凭，向雇主证明我是有价值的。”

**** `[00:12:11]`: No, that&#8217;s just kind of the superficial bookkeeping of the university. The real purpose of all of this is to learn, and whether you learn formally or you learn on your own, it&#8217;s the learnings that are really valuable in a career. And especially if you&#8217;re going to be entrepreneurial, it&#8217;s really knowing the stuff that matters and not having the diplomas. There&#8217;s ever more pressure to rebuild society more and more around credentials. Do you have this certificate? Do you have that proof? But companies that are focused on just building great products and doing great things gravitate towards people who do the great work.

**Lex Fridman** `[00:12:48]`: Yeah, one of the great things about youth is there&#8217;s more freedom. There&#8217;s just more time to learn. And people when they go to high school, they sometimes think, wow, I can&#8217;t wait to get out of this and be an adult and be free. But it&#8217;s not quite freedom. When you get a job and you start a family, all wonderful things, but you get more and more busy and less and less time to learn in the general sense, learn whatever the hell you want. That is a wonderful time in life, the teenage years, the early-twenties, the twenties when you could just learn random shit.

> **译**：Lex Fridman：是的，年轻的一大美好之处就在于拥有更多的自由。你就是有更多的时间去学习。人们上高中时，有时会想：“哇，我等不及要离开这里，成为一个成年人并获得自由了。”但其实并没有那么自由。当你找到工作、组建家庭时——所有这些都是美好的事情——你会变得越来越忙，用于以通常的意义去学习、去学习任何你想学的破玩意的自由时间也越来越少。那是生命中一段美好的时光，青少年的岁月、二十出头、二十多岁的年纪，你可以随便去学各种乱七八糟的东西。

**Tim Sweeney** `[00:13:25]`: Yeah, and I think this is something that&#8217;s kind of changing in America. There&#8217;s so much focus on grades and homework and structure around kids&#8217; lives. When I was growing up, my mom would feed me and my neighbors&#8217; moms would feed them breakfast and they&#8217;d be like, well, be back by dark.

> **译**：Tim Sweeney：是的，我认为这在美国正在发生一些变化。现在大家太关注成绩、家庭作业以及围绕孩子们生活的各种结构化安排了。我成长的时候，我妈妈会给我做早饭，邻居们的妈妈也会给他们做早饭，然后他们就会说：“行了，天黑前回来就行。”

**** `[00:13:45]`: And, yeah, we&#8217;d go out and we&#8217;d play and we&#8217;d do all sorts of things. We&#8217;d explore the woods, we&#8217;d build go-karts, we&#8217;d salvage old pieces of electronics and build what we thought were our spacecraft control panels for the fake spaceships we were building as play, and we&#8217;d have an enormous amount of freedom. And from basically being a little kid through the time I went off to college, I had an enormous amount of free time. Some people just use that and waste it, and watched TV. Some people socialized and some people really got into serious projects. So many people at all times were doing cool things. I was programming, I was learning to build things.

**** `[00:14:27]`: Before I was releasing games to the world, I&#8217;d be having neighborhood folks over to play the things I was working on and check them out. And sometimes they&#8217;re impressed and sometimes they weren&#8217;t, and they&#8217;d have their own projects and often we&#8217;d have spare time jobs and everybody was entrepreneurial. Everybody had a side gig. Sometimes you&#8217;d go around and mow people&#8217;s lawns or you&#8217;d rake the leaves up and earn money. And the freedom there and the organic learning that occurred there, I think, is something that is really critical to the American experience that I worry is increasingly going away as society is ever more protective and sheltering and makes it harder to get these experiences.

## Video games in the 80s and 90s

**Lex Fridman** `[00:15:07]`: So on the video game side, when did you first fall in love with video games?

> **译**：Lex Fridman：那么在电子游戏方面，你是什么时候第一次爱上电子游戏的？

**Tim Sweeney** `[00:15:13]`: I&#8217;ve had a funny relationship with games because my real aspiration has always been to program cool stuff. And I get more enjoyment out of programming than anything else in the world. And so my first really two formative experience with games were playing this game called Adventure for the Atari 2,600. It was like you move this dot around the screen and picked up objects like swords and fought dragons and invaded castles and solved puzzles. Very, very simple iconic stuff rather than realistic graphics. And then the other game that I really got immersed in was Zork, which was a text adventure game. It would tell you where you are and what you see and you type in commands like go north or pick up sword or open door and explore a world that way. So the game didn&#8217;t have any graphics, but in your mind you had this elaborate picture of what you were seeing there, and it really brought in [inaudible 00:16:09] inspired imagination more than other things.

> **译**：Tim Sweeney：我和游戏有着一段很有趣的关系，因为我真正的志向一直是编写酷炫的东西。相比世界上任何事情，我从编程中获得的乐趣都要多得多。所以，我对游戏的最初两个真正对我产生塑造作用的经历是：一款名为雅达利2600（Atari 2600）上的《冒险》（Adventure）的游戏。它的玩法就像是在屏幕上移动一个小点，捡起宝剑之类的物品，与恶龙战斗、闯入城堡并解决谜题——是非常非常简单、具有标志性的东西，而不是写实的画面。然后，另一款让我真正沉浸其中的游戏是《佐克传奇》（Zork），那是一款文本冒险游戏。它会告诉你你在哪里、你看到了什么，然后你输入诸如“向北走”、“拿起宝剑”或“打开门”之类的命令，并以这种方式探索一个世界。所以这款游戏没有任何图形画面，但在你的脑海中，你对所看到的景象有着一幅极其精细的画面，相比其他事物，它真正调动并激发了人们的想象力。

**** `[00:16:11]`: And playing those games led me to go off and want to learn to program everything that I saw there. And that drove a lot of my programming. I learned how to move a player around the screen. I learned how to build a design tool so I could build castles and save them off and then play them in a game. And I realized there was a separation between the tools that you use to build a game and the game itself, and that the more powerful tools you had, the more creativity you could unleash in yourself or others.

**** `[00:16:36]`: And I learned all the programming techniques that supported games, how to parse text, pick up sword and go north. How do you make that sentence into an actual series of commands on the computer? And that was really, really exciting. I have to say, until the time that Fortnite came out, I played video games primarily to learn what they were doing, so that I could go off and do that myself. I&#8217;d sit down when Wolfenstein came out and then Doom came out. I&#8217;d go through it and look at it Pixel by Pixel, I&#8217;d move the mouse very slightly and look exactly what was happening to figure out.

**Lex Fridman** `[00:17:10]`: That&#8217;s funny. That&#8217;s great.

> **译**：Lex Fridman：太有趣了。这太棒了。

**Tim Sweeney** `[00:17:10]`: What technique was being used there? And that was a puzzle solving at a grand scale, and it was so fun.

> **译**：Tim Sweeney：那里用的是什么技术？那是一种宏大尺度上的解谜，而且太有趣了。

## Epic Games origin story

**Lex Fridman** `[00:17:16]`: So take me there in the early 90s, so you launched Epic Games in 1991, so the writing of your first big video game ZZT, what was it like? What was the technical challenges? What were the psychological challenges of building that?

> **译**：Lex Fridman：那么带我回到20世纪90年代初，你在1991年创办了Epic Games，编写你的第一款大型电子游戏《ZZT》时，那段经历是怎样的？有哪些技术挑战？构建这款游戏在心理上又面临着哪些挑战？

**Tim Sweeney** `[00:17:36]`: It was a funny project because I didn&#8217;t start out to build a video game. I&#8217;d just moved from an Apple II, so my brother bought my family an Apple II right after I&#8217;d visit him in California. So I&#8217;ve been programming on that for a few years, learned a lot of techniques, but weren&#8217;t many Apple II users around still by the time that cycle came to an end. [inaudible 00:17:56] so I&#8217;d just gotten an IBM PC of my own and was learning to program and I realized I needed a text editor. So I started writing a text editor. A text editor is a program to edit text files. You have logic to move the cursor around and let people type things and backspace and delete and do all of those mundane actions. And one night I&#8217;d finished it up and I was like, well, okay, I have a text editor, but this is pretty boring.

> **译**：Tim Sweeney：这是一个很有趣的项目，因为我一开始并不是为了做电子游戏才开始的。我当时刚从Apple II转型——自我去加州拜访我哥哥之后，他给我家里买了一台Apple II。所以我在那台机器上编程了好几年，学到了很多技术，但当那个周期走到尽头时，身边已经没有多少Apple II用户了。［听不清 00:17:56］因此我刚刚拥有了自己的IBM PC并正在学习编程，然后我意识到我需要一个文本编辑器。于是我开始编写一个文本编辑器。文本编辑器是一个用于编辑文本文件的程序，里面包含了让光标四处移动、让人类输入字符、退格、删除以及执行所有这些日常操作的逻辑。有一天晚上我把它写完了，然后我想：“好吧，我有了一个文本编辑器，但这太无聊了。”

**** `[00:18:20]`: And so I made the cursor into a smiley face character and I had the different characters you could place in this document perform different gameplay actions. Some would be walls and some would kill you, and some would be moving objects that could fly around the screen. And so this text editor I made evolved into a little game editor. So I was building these levels for a game. And I put a lot of time into building an editor and a primitive set of objects, about 20 or 30 different objects. Enough to build a really cool and compelling game, but not so many that players would lose track of what they&#8217;re seeing.

**** `[00:18:51]`: I started off just building different game levels. The idea is you&#8217;d be on a series of board, they&#8217;d be connected by going north [inaudible 00:18:59], the end of the current board would take you to a new one if it was open or maybe it was blocked and then you couldn&#8217;t go there. I built this [inaudible 00:19:05] game world around that, and this was the game that became ZZT and I was having fun with it, building it and playing it, but I didn&#8217;t know if it would really work. So I did this experiment. I&#8217;d started inviting neighbors over. Some adults, some kids of all different ages and I sat them down in front of it and say it, like, here&#8217;s the game I made, figure it out.

**** `[00:19:23]`: And I had to force myself not to tell them what they need to do because I really wanted to learn if they were able to discover it all for themselves. Today we would call this a user experience test, and there&#8217;s a whole field of research around user experience research, but back then it was just inviting some kids over to play the game. I took notes about what they got stuck on and what they enjoyed and where they felt bored and just iteratively polished the game until I felt it was good then and I put it out and released it on, well, this was before the internet, so there were bulletin boards. I uploaded it to a bunch of local bulletin boards, and from there it started spreading because the way to build up cred for bulletin board users was to upload new files and to claim that, hey, I was the first that brought this to you.

**** `[00:20:06]`: And so there was a natural tendency of the software to spread. And I decided to use the shareware model, so I didn&#8217;t just build this one game. I built a trilogy of three games. And I released the first one for free and I said, hey, if you like this, buy the two sequels. And I included my parents&#8217; mailing address and said, send us $30 and you can get the sequels to this game. And the checks started coming in within a few days and I was getting three or four orders a day. I was making a hundred dollars a day. I&#8217;m like, woo, I&#8217;m rich. Because being a 20-year-old, that was a pretty big deal.

**Lex Fridman** `[00:20:43]`: What did that feel like, just getting money and probably feeling this immense success from something you&#8217;ve created?

> **译**：Lex Fridman：那种感觉是怎样的？仅仅是赚到钱，并且大概能感受到一种由你创造的事物所带来的巨大成功感？

**Tim Sweeney** `[00:20:51]`: Well, I&#8217;ve looked at money always just as a tool to help you fund accomplishing cool things and having enough to do the things you want to do is the critical thing. It&#8217;s always been just very utilitarian, but the knowledge that other people all around the country and then a month later, all around the world, were playing the game, that was mind-boggling that me, the solo kid who&#8217;d put out a game on a local bulletin board, could be doing international business and shipping discs all over the world to players because the software was spreading on its own, it was just magical.

> **译**：Tim Sweeney：嗯，我一直把钱仅仅看作是一种工具，用来帮助你资助完成那些酷炫的事情，而且拥有足够的钱去做你想做的事才是至关重要的。它一直都非常实用，但是一想到全国各地的人，以及一个月后世界各地的人都在玩这款游戏，这简直太令人匪夷所思了。我这个在一个本地公告板（BBS）上发布游戏的孤独小子，竟然能够开展国际业务，并把光盘寄给全世界各地的玩家，因为这款软件在靠它自己传播，这简直就像是魔法一样。

**** `[00:21:27]`: And that was a new thing for software. That did not happen with mechanical devices. You manufactured one, you sold it to somebody and they had it, and that was it. But software could spread. That was just really cool to see. And it made me realize there was really no upward limit on the [inaudible 00:21:40] for a business like that. We saw Microsoft as the big juggernaut company at the time, but it was like, hey, if Epic does games good enough, we could accomplish what they&#8217;ve got accomplished with operating systems. And the sky was the limit. And I think this is the age we live in now. It&#8217;s, you don&#8217;t have to be an industrialist manufacturing physical products, anybody who builds anything digitally, if it&#8217;s good enough, you can reach the entire world and build the next Microsoft or Meta or Apple or Google or Epic Games.

**Lex Fridman** `[00:22:12]`: That&#8217;s such a cool origin story though. You started out building a text editor, so you&#8217;re looking at this project, you&#8217;re playing around with it, you building up the tools. And that&#8217;s such an inspiring moment because a lot of us start out building a project and to allow yourself to see the potential pivots, the potential trajectories that can go is really nice. To sit back, allow yourself to be bored and like, ah, I&#8217;m going to go this way. I mean, that&#8217;s like a crossroads. You came to a crossroads. I mean, you built compilers, you design your own programming language, you built compilers, databases, all these things you&#8217;ve mentioned, and you started building a text editor and then here it came to this crossroad, I&#8217;m going to make this fun. And then from there, one of the most legendary gaming companies was created. It&#8217;s kind of cool. That&#8217;s an inspiring thing for sort of developers. Be open to the possibility of creating something you didn&#8217;t plan to create and just go with it. Right? That&#8217;s cool.

> **译**：Lex Fridman：不过，这段起源故事真的很酷。你最初是从编写文本编辑器起步的，所以你看着这个项目，把玩着它，并亲手打造这些工具。这是一个非常激励人心的时刻，因为我们很多人都是从开发一个项目开始的，而能够让自己看到潜在的转向、潜在的发展轨迹，真的是一件很棒的事情。往后靠一靠，允许自己感到无聊，然后心想：“啊，我要走这条路。”我的意思是，这就像是一个十字路口，你来到了十字路口。你编写过编译器，设计过自己的编程语言，编写过编译器、数据库，你刚才提到的所有这些东西，而你从编写文本编辑器开始，然后迎来了这个十字路口——我打算把它做成好玩的。从那以后，最传奇的游戏公司之一诞生了。这真的很酷。对于开发者来说，这是一种鼓舞人心的体验：要对创造意料之外事物的可能性保持开放的心态，顺其自然就好，对吧？这太酷了。

**Tim Sweeney** `[00:23:20]`: Yeah, and it was a bunch of learnings emerged really quickly there. The neat thing I did with ZZT was I didn&#8217;t just release the game, I also released the editor with it. I&#8217;d built this tool so I could make these ZZT boards that people could play, but I also gave it to all of the players themselves. And 30 years later, I still run into people when I go to a game industry event, it was like I grew up playing ZZT and here&#8217;s an adult who grew up playing my game. And it was because it enabled anybody to become a creator too. It had this old board editor and it also had a little scripting language, so you could learn a little bit of programming in it too. And it kind of impressed, and it really set a formative principle of Epic, which was that the company&#8217;s mission is to make awesome entertainment, but also awesome tools and to share those tools with everybody so that they can build their own amazing things too.

> **译**：Tim Sweeney：是的，当时很多经验和教训一下子涌现出来。我在制作《ZZT》时做得很妙的一点是，我不但发布了游戏，还把编辑器一起发布了。我打造这个工具是为了制作人们可以游玩的《ZZT》关卡，但我也把这个工具交给了所有的玩家自己。30年后的今天，当我参加游戏行业活动时，依然会遇到有人对我说：“我是玩着《ZZT》长大的。”而眼前的这位成年人正是玩着我的游戏长大的一代。这是因为它让任何人都能成为创作者。它既有一个老式的关卡编辑器，还有一个小型脚本语言，所以你还可以在里面学到一点编程知识。这给人留下了深刻印象，并确立了Epic的一个核心原则：公司的使命不仅是制作精彩的娱乐内容，还要打造棒极了的工具，并与所有人分享这些工具，这样他们也能构建出属于自己的精彩作品。

**** `[00:24:11]`: And when we got into Unreal Engine a few years later, the interplay between us building a game and us building a tool, tools that were widely used by others, was a critical part of that. And I think that&#8217;s the sole reason that Epic has been massively successful. And actually the reason that we&#8217;ve survived all of this time is by serving both creators and gamers. We&#8217;ve been able to weather the ups and downs of the game industry. It&#8217;s a brutal place for companies. We&#8217;ve been able to survive every financial downturn, and sometimes the engine&#8217;s been funding the business because we didn&#8217;t have a game. And sometimes the games have been funding the business. And it really set a principle in our culture that&#8217;s persevered and is continually bought to the forefront.

**Lex Fridman** `[00:24:53]`: But on the editor front, that&#8217;s such a fascinating philosophy that you always allow people to create their own worlds. You have an engine from which you simulate the world that the game is in. You have the actual game, and you also have the freedom for creators to create various, in Fortnite, islands of their own. With everything you ship, that freedom to create is always there. That&#8217;s really interesting.

> **译**：Lex Fridman：但在编辑器方面，这种始终允许人们创造自己世界的哲学真是太迷人了。你拥有一个引擎，用来模拟游戏所在的物理世界；你拥有实际的游戏，同时你也赋予了创作者在《Fortnite》（堡垒之夜）中自由创造各种属于他们自己的岛屿的权力。伴随着你发布的每一款产品，这种创作的自由始终都在。这真的非常有趣。

**Tim Sweeney** `[00:25:23]`: Yeah, and it&#8217;s something we aim to do more and more fully over time. In the course of building Fortnite, we&#8217;ve built a lot of other tools. They&#8217;re useful for us too because it&#8217;s not just a game powered by Unreal Engine, but it&#8217;s also a social ecosystem where people can make friends and voice chat and get together and party. So we&#8217;ve opened up all of those social features into Epic Online services, and we give them away to all developers for free because we all benefit from growth and that user base. And our goal is ultimately to build the company&#8217;s products and the same technology that we share with everybody else, and to hope that foster a bigger and bigger ecosystem over time where everybody benefits.

> **译**：Tim Sweeney：是的，这也是我们随着时间的推移越发想要彻底实现的目标。在开发《Fortnite》的过程中，我们构建了许多其他工具。这些工具对我们自己也很有用，因为它不仅是一款由虚幻引擎驱动的游戏，还是一个社交生态系统，人们可以在这里交友、进行语音聊天、聚会并组队。因此，我们已经将所有这些社交功能开放到了Epic在线服务（Epic Online Services）中，并且免费提供给所有开发者，因为我们都能从生态的增长和庞大的用户基础中受益。我们的最终目标是构建公司的产品，以及我们与所有人共享的相同技术，并希望随着时间的推移，这能培育出一个越来越大的生态系统，让每个人都从中受益。

**Lex Fridman** `[00:26:03]`: If we could just linger on the 90s, so you said bulletin boards, maybe you can explain what that&#8217;s like and also explain the birth of the internet, what that was like. What was the internet like in the 90s?

> **译**：Lex Fridman：如果我们能停留在20世纪90年代的话——你提到了公告牌系统（BBS），也许你可以解释一下那是什么样的，并解释互联网的诞生是怎样的。90年代的互联网是什么样的？

**Tim Sweeney** `[00:26:16]`: So the internet is a funny thing. It started out as this defense department research project called the ARPANET, the Advanced Research Project Agency Network. And it was kind of like this revered secret thing that became more and more open as they connected universities. Universities connected to the internet in the mid-nineteen eighties. And so if you&#8217;re at a prestigious institution with access to computers, you could get on there, but the consumer back then, we just had these modems, this thing you plug into your phone line and it dials up on a phone number and then it sends wild sound effects over the telephone line to send digital signals back and forth.

> **译**：Tim Sweeney：互联网是一件很有意思的事情。它最初是国防部的一个研究项目，叫做ARPANET（高级研究计划署网络）。它有点像那种备受尊崇的秘密项目，随着大学的接入，它变得越来越开放。大学是在20世纪80年代中期接入互联网的。所以，如果你身处能够接触到计算机的知名机构，你就能连上去；但当时的消费者只有调制解调器，也就是那种插入电话线、通过电话号码进行拨号，然后在电话线上发出疯狂的音效来回发送数字信号的设备。

**** `[00:26:55]`: And these were really slow. The first modem I had was 300 boards. That means 30 characters per second of data. So you&#8217;re sitting there watching a sentence slowly emerge character by character as you&#8217;re going online, but that&#8217;s how we got online and we talked with each other. So you dial up to a local bulletin board, it&#8217;ll be run by a person. Usually they have a computer or two sitting in their kitchen or something that&#8217;s running the bulletin board, and they have a small community of a few hundred users all competing to connect to that one phone line. It was often busy and you couldn&#8217;t get in. And the more popular bulletin boards were hardest to get to.

**Lex Fridman** `[00:27:29]`: Nice.

> **译**：Lex Fridman：太棒了。

**Tim Sweeney** `[00:27:29]`: But you had all kinds of communities develop, and you could see there was the programming communities where people talked about programming. There was the news and events community. I lived in the outskirts of Washington DC so that was a big thing. But then there was the pirate community where they&#8217;re sharing pirated Apple II games and very different community ethos and mantras out there, but all really nice and also very small. These bulletin boards couldn&#8217;t grow to the size of Facebook because your phone line couldn&#8217;t take that many calls. And then later in the 1990s, the internet, which had been fostered in these colleges that started opening up to the public and anybody could connect to it. And suddenly the world took on life of its own. It became much, much easier to reach a global audience faster.

> **译**：Tim Sweeney：但当时发展出了各种各样的社群，你可以看到有讨论编程的编程社群，还有新闻与活动社群。我住在华盛顿特区郊外，所以那是一件大事。然后还有盗版社群，他们在分享盗版的Apple II游戏，那里有着截然不同的社群精神和口号，但都非常棒，而且规模也很小。这些公告牌系统无法长到像Facebook那么大，因为你的电话线承受不了那么多通话。后来到了20世纪90年代，原本在这些大学里培育的互联网开始向公众开放，任何人都可以连接到它。刹那间，世界展现出了它自己的生命力。以更快的速度触及全球受众变得容易得多了。

**Lex Fridman** `[00:28:16]`: And you would start shipping games to the internet, which is a bit of a crazy thing to do because you&#8217;re supposed to have a physical copy, but to post on the internet is pretty innovative. Even shareware is pretty innovative.

> **译**：Lex Fridman：而且你开始将游戏发布到互联网上，这在当时是一件有点疯狂的事情，因为你本该拥有实体拷贝，但把游戏发布到互联网上是非常创新的，甚至连共享软件（shareware）也非常创新。

**Tim Sweeney** `[00:28:31]`: Yeah, it&#8217;s been a funny transition for the game business. Epic started out making shareware games, distribute it digitally, but as the first 3D games took off like Wolfenstein and Doom from id Software, and then Unreal from us took off to reach a huge audience of millions of users, we had to go into retail stores. So we worked with a retail publisher and they made a box and they put CD-ROMs in the box, and then the world started transitioning back to digitally. And that transition didn&#8217;t start well, right? The initial transition of gaming to digital was all but torrent, all piracy and the other horror stories about games that would sell a hundred thousand copies but have 2 million users because most people pirated it.

> **译**：Tim Sweeney：是的，这对游戏行业来说是一次有趣的转型。Epic最初是靠制作共享软件游戏起家的，通过数字方式进行分发；但随着id Software的《Wolfenstein》（德军总部）和《Doom》（毁灭战士）等第一批3D游戏腾飞，以及我们自己的《Unreal》（虚幻）腾飞并触及数百万用户的庞大受众时，我们不得不进驻零售商店。因此，我们与零售发行商合作，他们制作了包装盒并在盒子里放入了CD-ROM，随后世界又开始向数字化转型。而那次转型开局并不顺利，对吧？游戏初期的数字化转型几乎全是BT种子和各种盗版，还有其他关于游戏的恐怖故事：明明只卖出了十万份拷贝，却拥有两百万用户，因为大多数人都去盗版了。

**** `[00:29:15]`: And then Steam came along and introduced digital distribution and made digital distribution of legit games so convenient that most players moved away from piracy towards that, and their practices were then followed by others, and the early digital industry took form.

## Indie game development

**Lex Fridman** `[00:29:33]`: Yeah, it&#8217;s fascinating. I mean, pirates do lead the way for innovation, the same as the story of Spotify. Basically, I think, most people when they derive value from things like video games, want to pay for those video games, they just want it to be easy. And so the same thing with music, with Spotify. But maybe just staying on the 90s, there are going to be a lot of indie game developers who will listen to us talking today. Can you go back to that mindset and try to derive some wisdom and advice to those folks when you were just a solo developer or maybe just a small group of people creating your early games that eventually became this huge gaming company. But in the early days, what were you going through? What were the ups and downs? What did it take to stay strong and persevere?

> **译**：Lex Fridman：是的，这太迷人了。我的意思是，盗版确实引领了创新的方向，就像Spotify的故事一样。基本上我认为，大多数人在从电子游戏等事物中获得价值时，都愿意为这些游戏付费，他们只是希望过程能够简便。音乐也是如此，比如Spotify。不过，还是停留在90年代的话，今天会有很多独立游戏开发者在听我们的对话。你能回到那种心态，试着为那些人提炼一些智慧和建议吗？当时你还只是一个独立开发者，或者只是一小群人，在创作那些日后发展成这家庞大游戏公司的早期游戏。但在早期，你经历了什么？有哪些起起落落？是什么支撑着你保持坚强并坚持下来的？

**Tim Sweeney** `[00:30:31]`: Well, one of the critical things that Epic always worked hard to do was to make something different that nobody else was doing, and to try to satisfy a small audience rather than competing globally with the game juggernauts. Back in the 1990s, Epic was new, but Electronic Arts and Activision and the other big publishers had been around for a decade, and they were huge companies. It had giant retail distribution networks. If I tried to make a game and then convinced them to publish it, I doubt I could have had a chance. And I doubt that even if I had made a successful game, that I would&#8217;ve made much money from it, though they might have. And so the really unique angle to Epic then was shareware. And that was just the idea that if we distribute our game differently, then we can reach a much larger audience than these bigger competitors by virtue of this first episode of the game being free.

> **译**：蒂姆·斯威尼：嗯，Epic 一直以来努力去做的一件关键事情，就是去做别人没在做的不一样的东西，并且去满足一小部分受众，而不是跟那些游戏巨头在全球范围内正面竞争。在 20 世纪 90 年代，Epic 还是一家新公司，但艺电（Electronic Arts）、动视（Activision）和其他大发行商已经存在了十年之久，它们是体量庞大的巨头，拥有巨大的零售分发网络。如果我当时尝试做一款游戏，然后说服他们去发行，我怀疑自己根本不会有什么机会。而且我怀疑，即便我做成了一款成功游戏，我也赚不到多少钱——虽然他们或许能赚到。所以，Epic 当时真正独特的角度是共享软件（shareware）。这个理念很简单：如果我们用不同的方式分发游戏，那么凭借游戏的第一关是免费的这一优势，我们就能触及比这些大竞争对手大得多的受众群。

**** `[00:31:24]`: It was kind of the advent of what later became free to play. And the logic of that is just as true now as it was then. It&#8217;s, if the thing is free and anybody can get into it, then it&#8217;s going to spread from friend to friend as people bring their real world friends into the games they&#8217;re playing and you have the opportunity to build up a community around that. So the other lesson there was just minimize the friction of people getting into your game, make it easy to get into and make it fun. I think the other, well, I was very fortunate. ZZT was a funny game. It was not much like any other game. It had much worse graphics because it was all just text characters, smiley faces and other Greek letters and things participating in this game simulation.

**** `[00:32:09]`: They were kind of iconic representations of characters rather than real ones. And this was decades into the age of real graphical games with interesting graphics. And so it wasn&#8217;t even trying to compete in that area, but it was able to compete in a different area, which is that it wasn&#8217;t just the three games that I&#8217;d made and shipped as a trilogy that were successful and drove the success of the product. It was the fact that I released an editor and there was a whole community around it. And you see that trend has repeated itself, like there was, ZZT was one of it. Before that, there was Bill Budge&#8217;s Pinball construction set. That was a 1980s Apple game that let users build their own pinball tables. And since then, you&#8217;ve had some of the world&#8217;s most successful games follow that path. Like Minecraft, you can build your own stuff.

**** `[00:32:52]`: Roblox, now Fortnite Creative and Unreal Editor for Fortnite. Games that become platforms for other people to build stuff was a real opportunity. I think the big thing to realize for indie developers right now is there&#8217;s massive, massive competition in every major genre, and it&#8217;s very unlikely that unless you just happen to be the world&#8217;s best at a particular thing that you&#8217;re going to release a game in an existing highly competitive genre and win. A much better chance of success is in releasing something that hasn&#8217;t been done before. Being really unique and reaching an audience, even if big or medium size or small, reaching an audience and becoming really popular with that, making some money from it, and being able to reinvest and then expand towards your ultimate dream. I think the one shot go from idea to commercial success at massive scale is a lot less likely than the multistep process of continually build better and better stuff over time until you get into a position of excellence.

**Lex Fridman** `[00:33:54]`: And constantly try to do something that others aren&#8217;t doing.

> **译**：莱克斯·弗里德曼：并且不断尝试去做别人没在做的事情。

**Tim Sweeney** `[00:33:58]`: Yeah, that&#8217;s right. Because if you look at every market, there&#8217;s a few markets where the current leader&#8230;

> **译**：蒂姆·斯威尼：对，没错。因为如果你看看各个市场，会发现有少数几个市场，目前的领头羊……

**** `[00:34:03]`: Look at every market. There&#8217;s a few markets where the current leader came late to the space, usually because the prior leader failed so horribly. But most of the time the company that&#8217;s succeeding and winning in a market is the first or second entrant there. They&#8217;ve just continually buoyed their success.

**Lex Fridman** `[00:34:20]`: Great advice and fascinating. But on a human level, was it lonely, was it scary, you sitting there as a developer?

> **译**：莱克斯·弗里德曼：很棒的建议，而且令人着迷。但从人性的层面来说，你作为一个开发者独自坐在那里，会觉得孤独吗，会感到害怕吗？

**Tim Sweeney** `[00:34:29]`: I&#8217;d say it was the opposite of lonely because the thing that spurred me to actually release this was seeing kids playing the game in my neighborhood and having fun and being like, &#8220;This is really good.&#8221; And seeing them enjoying it and laughing and pointing at the screen and getting together and just wanting to play more.

> **译**：蒂姆·斯威尼：我觉得恰恰相反，因为促使我真正发布这款游戏的动力，是看到我邻居的孩子们在玩这款游戏，他们玩得很开心，并且说：“这真的太棒了。”看到他们乐在其中、开怀大笑、指着屏幕、聚在一起，并且只想玩更多。

**Lex Fridman** `[00:34:47]`: That&#8217;s awesome.

> **译**：莱克斯·弗里德曼：这太棒了。

**Tim Sweeney** `[00:34:49]`: And the human element was always pervasive because I did not only receive orders, but people would actually write letters. We wrote letters back then in the 1990s. People would say how much they were enjoying the game and how their kids were playing the game and so on and so on. So it felt very connected.

> **译**：蒂姆·斯威尼：这种人与人之间的连接一直无处不在，因为我收到的不仅是订单，人们还会写信。在 20 世纪 90 年代，我们是写信的。人们会表达他们有多喜欢这款游戏，他们的孩子是怎么玩这款游戏的，诸如此类。所以感觉联系非常紧密。

**** `[00:35:06]`: And I think a lot of businesses have to make scary decisions because you&#8217;re spending potentially all of the money you have to take a shot at something that you&#8217;re not sure will succeed. I was very fortunate starting a business like this because it didn&#8217;t really need any capital. The capital is well, it&#8217;s several thousand dollars in computers I&#8217;d bought by mowing lawns. And it wasn&#8217;t much risk. If that hadn&#8217;t succeeded, I guess I could have figured out how people get mechanical engineering jobs and pursued that. But once it took off and once the orders started coming in and people started writing letters saying they were enjoying the game, I knew I was going to go all out and try to build a company there and succeed and that was going to be my big goal.

## Unreal Engine

**Lex Fridman** `[00:35:48]`: So I&#8217;m sure people know, but Epic Games was created in 1991 and went on to transform the gaming industry several times, one of which is Unreal Engine. So let&#8217;s talk through the origin story of that. You said that when Wolfenstein and Doom came out, that changed everything, so take me to that moment.

> **译**：莱克斯·弗里德曼：所以大家肯定都知道，Epic Games 创立于 1991 年，后来多次颠覆了游戏行业，其中之一就是虚幻引擎（Unreal Engine）。那我们来聊聊它的起源故事吧。你说过，当《德军总部》（Wolfenstein）和《毁灭战士》（Doom）问世时，一切都变了，所以请带我回到那个时刻。

**Tim Sweeney** `[00:36:11]`: Yeah, that was a very interesting time. Epic had, after my first couple of games that had recruited developers, usually college students, high school students who were just working on their own, had real skills but didn&#8217;t have an outlet for their work, Epic had been matchmaking the best artists and programmers together from all over the world. Like Chaz Jackrabbit was Cliff Bleszinski, a high school kid in California, had made a really cool adventure game together with Arjan Brussee, a demo coder from Holland, who would make amazing graphical stuff and had built a 2D game engine. They had connected them together, and a musician, Robert Allen in California. And by telephone and modem and so on we were building these little 2D games and having quite a lot of success. There were a bunch of people making thousands of dollars a month while they were still students in royalties from the games the Epic was producing and by coordinating with people and publishing through shareware.

> **译**：蒂姆·斯威尼：对，那是一个非常有趣的时期。在我最初的几款游戏之后，Epic 招募了一些开发者——通常是独自进行创作的大学生或高中生，他们具备真正的技能，但没有作品的发布渠道。Epic 一直在撮合来自世界各地的最优秀的美术师和程序员。比如查斯·杰克兔（Chaz Jackrabbit）就是克利夫·布莱斯津斯基（Cliff Bleszinski），他是加州的一个高中生，与来自荷兰的演示码农（demo coder）阿扬·布鲁斯（Arjan Brussee）合作制作了一款非常酷的冒险游戏。阿扬能做出惊艳的图形效果，并构建了一个 2D 游戏引擎。我们把他们撮合在了一起，还有加州的音乐人罗伯特·艾伦（Robert Allen）。通过电话、调制解调器等等，我们在构建这些小型 2D 游戏，并取得了相当大的成功。当时有一群人，在他们还是学生的时候，通过 Epic 制作的游戏版税以及通过协调人员并通过共享软件发布，每个月能赚几千美元。

**** `[00:37:07]`: And that was all going great. The company had a little office and we were copying floppy disks and mailing them out. But when Wolfenstein came out, we realized the future of gaming is going to be 3D. There had been a lot of experiments in 3D before that hadn&#8217;t been great. There were 3D renderings of mazes that were not in real time, and you were always looking north, south, east or west, and then there were vector graphics with little wire frames moving around and things. But Wolfenstein was the first game that was fast enough, running at 30 frames per second, it really felt immersive. It felt like you were there. You were in this Castle Wolfenstein fighting Nazis. And that was a really amazing and immersive experience.

**** `[00:37:51]`: 3D graphics were pretty primitive then and software followed shockingly fast with Doom, which was a much, much more capable 3D engine, which had stairs and though it was still what we call two and a half D, it was environments that were very realistic, textures that were very realistic, a form of lighting that was approximate, but incredibly realistic. And just such great artistry and sound effects that it feeled completely visceral and real. You might look at it today from our point of view of a modern game player with 20 teraflops of computing power in your device and say, &#8220;Oh, that&#8217;s not very impressive.&#8221; But it was amazing at the time.

**Lex Fridman** `[00:38:33]`: I mean for me, just sorry to pause on that, I think Wolfenstein was one of the most amazing moments of my own life. Just being able to, like you said, in real time move about a three-dimensional world. I just remember just moving around just in what is that feeling like? I mean, you feel transported into another world.

> **译**：莱克斯·弗里德曼：我的意思是，抱歉在这个时候打断一下，我觉得《德军总部》是我自己一生中最奇妙的时刻之一。能够像你说的，在三维世界中实时移动。我只记得四处走动，那种感觉是什么样的？我的意思是，你会觉得自己被传送到了另一个世界。

**Tim Sweeney** `[00:39:01]`: You feel that you&#8217;re there.

> **译**：蒂姆·斯威尼：你会觉得自己就在那里。

**Lex Fridman** `[00:39:02]`: Yeah.

> **译**：莱克斯·弗里德曼：对。

**Tim Sweeney** `[00:39:03]`: Especially when you turn the lights down in your room and you turn the sound up on your speakers and it will scare you. And you&#8217;ll feel like that fireball that&#8217;s coming at you is going to kill you. That was an amazing time. Because we hadn&#8217;t experienced that before. There was nothing like that. You&#8217;d watch a movie, a scary movie or whatever. It was just this thing that was happening. This was you. This was you in a 3D world.

> **译**：蒂姆·斯威尼：特别是当你把房间里的灯调暗，把扬声器的音量调大时，它会吓到你。你会觉得那个向你飞来的火球真的会杀了你。那是一段美妙的时光。因为我们以前从未经历过那种体验。没有什么东西是这样的。你看电影，恐怖电影或其他什么，那只是一件正在发生的事情。而这个是你。这是你在 3D 世界里。

**Lex Fridman** `[00:39:30]`: So how did that change Epic, this realization that the future of gaming is going to be 3D?

> **译**：莱克斯·弗里德曼：那么，这种意识到游戏未来将是 3D 的认知，是如何改变 Epic 的呢？

**Tim Sweeney** `[00:39:35]`: Well, at first I was really depressed.

> **译**：蒂姆·斯威尼：嗯，一开始我真的非常沮丧。

**Lex Fridman** `[00:39:37]`: Yeah.

> **译**：莱克斯·弗里德曼：是啊。

**Tim Sweeney** `[00:39:37]`: Because the wizardry of Doom especially was so incredible that I gave up on programming for six months. I was like, &#8220;I&#8217;m never be able to compete with this. I have no idea what we&#8217;re going to do. We&#8217;ll just keep making 2D games and hope that the business goes on.&#8221; But that was the nature of Carmack&#8217;s wizardry. He had done things that were not just one innovation leap ahead, but a dozen simultaneously, interplaying in a way that you couldn&#8217;t pick them apart into their component pieces.

> **译**：蒂姆·斯威尼：因为《毁灭战士》展现出的神仙级技巧实在太不可思议了，以至于我放弃了六个月的编程。当时我想：“我永远无法与之竞争。我不知道我们要怎么办。我们还是继续做 2D 游戏，希望业务能继续下去吧。”但这就是卡马克（Carmack）那种神级技术的本质。他所做的事情不仅仅领先了一个创新代际，而是同时领先了十几个，并且以一种你无法将其拆解为各个独立组成部分的方式交织在一起。

**** `[00:40:05]`: But funny thing happened, Michael Abrash, long timer in computer graphics that wrote a book on the techniques for 3D graphics and texture mapping, and he wrote some articles in one of the programming magazines of the day and explained it and showed assembly code to do texture mapping, drawing these 3D graphics on the screen, and it was actually really simple stuff. I was like, &#8220;Oh, I can do that.&#8221; And so a bunch of us at Epic independently went off and started writing our own 3D graphics code to figure it out. And we found at one point we had a number of people dabbling in this, doing different parts of it, and at that point we decided, &#8220;Okay, 3D graphics and 3D gaming is going to completely change the world. We need to go all in on this.&#8221; And so we took the best people from our best 2D game development teams and put them all together to make a 3D game. We didn&#8217;t really know what we were doing at the time. None of us had ever chipped a 3D game and most of us were still learning, but everybody was trying different disciplines to see what they were best at. And it was a combination of a bunch of people who came together to make Unreal.

**** `[00:41:09]`: I&#8217;d initially volunteered to make the 3D editor for the thing, and James Schmalz had made Epic Pinball. Epic Pinball, now that wasn&#8217;t a crazy game. This was one of the 2D shareware games. He made it while he was in college and he was making like $30,000 a month from the royalties from this game.

**Lex Fridman** `[00:41:25]`: Wow.

> **译**：莱克斯·弗里德曼：哇。

**Tim Sweeney** `[00:41:26]`: Because everybody had wanted an awesome pinball game. It was massively successful. But he was a multi-disciplinary person. He wrote the code for the game, the art for the game, and did basically everything. And the code was 30,000 lines of assembly language. And so he was initially going to write the 3D engine and I was going to write the editor and he sent me his code so I could integrate it into the editor and it was like this giant pile of assembly code. I was like, &#8220;Hmm. Why don&#8217;t I just write this myself?&#8221; And so James instead started going off and building 3D models and 3D animations using the tools at the time.

> **译**：蒂姆·斯威尼：因为每个人都想要一款精彩绝伦的弹球游戏。它取得了巨大的成功。但他是一个多面手。他编写了游戏代码、游戏美术，基本上包办了一切。而代码有 3 万行汇编语言。所以他最初打算写 3D 引擎，而我来写编辑器，他把代码发给我以便我能将其集成到编辑器里，结果那是一堆巨大的汇编代码。我想：“嗯……为什么我不自己写一个呢？”于是詹姆斯（James）开始着手使用当时的工具构建 3D 模型和 3D 动画。

**** `[00:42:00]`: And so Cliff had done a lot of design work and built the levels on Jazz Jackrabbit, went off and started learning basics of level design. And so I was writing this editor and Cliff Bleszinski was customer number one for it, starting to go off and build levels, and James Schmalz was joining awesome creatures, sending them to me, I&#8217;d get them implemented in game. Then we brought in an animator to bring them into life and we brought in more and more people until at the peak of Unreal One development we had about 20 people working on it, which was a huge team for the time, and it was really stretching Epic&#8217;s finances nearly to the breaking point. We barely survived and almost ran out of money a number of times, but somehow we always pulled through.

**** `[00:42:38]`: And it was a crazy project because it was three and a half years of development on a game that we always thought was six months from shipping. And it was like three and a half years of 70 or 80 hour weeks for most everybody working on the project, not even knowing what problems we&#8217;d need to solve next because we were so immersed in the current ones.

**Lex Fridman** `[00:43:00]`: Were there moments when you were losing hope that this might take too long and the company will run out of money?

> **译**：莱克斯·弗里德曼：有没有那么几个时刻，你开始失去希望，觉得这可能会花太长时间，公司会把钱花光？

**Tim Sweeney** `[00:43:08]`: We were always very financially stressed, so I was continually worried about that. I had total confidence that we&#8217;d work out all the technical and artistic problems because we knew the pieces and it was largely a matter of typing code in and solving some problems. And we knew we could ship a version of it. And the thing that was continually really interesting was the ongoing discovery of new techniques as we went. Because at the time Quake had shipped it had a little bit of dynamic lighting, Unreal really pushed dynamic lighting much higher than anybody else had done before, using colored dynamic lights with some shadow casting capabilities statically or moving lights without shadows and figured out how to do a volumetric fog so you could have foggy areas that were full of lights and you get the kind of glow of the lights standing out in the fog and affecting the appearance of the level.

> **译**：蒂姆·斯威尼：我们的财务压力一直非常大，所以我一直在担心这一点。但我坚信我们能解决所有技术和艺术上的问题，因为我们了解各个模块，这在很大程度上只是敲代码和解决一些问题的事情。而且我们知道我们可以发布一个版本。真正持续引人入胜的是，随着我们的推进，不断发现新的技术。因为在《雷神之锤》（Quake）发布时，它带有一点动态光照，而《Unreal》（虚幻）则将动态光照推到了比以往任何人都要高的水平，它通过静态地使用彩色动态光源以及一些阴影投射功能，或者实现没有阴影的移动光源，并摸索出了如何制作体积雾（volumetric fog），让你能够拥有充满灯光的雾气区域，从而让灯光的辉光在雾气中脱颖而出，并影响关卡的整体外观。

**** `[00:44:04]`: A whole lot of amazing techniques came together to build a game that made a number of leaps ahead of the state of the art at the time. Yeah, it was really crazy. But I think most companies wouldn&#8217;t have survived that, but the sheer talent of the people involved made it possible. And Epic has often done things that most companies will have failed at and we succeed not because of awesome management or awesome planning or awesome financing, but because of the sheer talent and willpower of the people involved to make it happen.

**Lex Fridman** `[00:44:38]`: What about the interdisciplinary aspect of it? Like you said, sort of artists, engineers or programmers, designers, all of them working together. What was that, the 20 people, what was the dynamic there like working insane hours? What was it like to make a team like that work together well as an orchestra to actually deliver the game?

> **译**：莱克斯·弗里德曼：那它的跨学科协作方面呢？就像你说的，美术师、工程师或程序员、设计师，所有这些人都在一起工作。那是一种什么样的状态，20 个人，那种疯狂加班的工作氛围是怎样的？要让这样一个团队像交响乐团一样完美配合来真正交付一款游戏，是一种什么样的体验？

**Tim Sweeney** `[00:45:04]`: Yeah, that&#8217;s one of the really unique things that exist in gaming. Not in normal big tech companies, which are just engineering and business driven, but gaming really does require all of the best people across all the creative disciplines working together. And Epic had grown organically by recruiting people with awesome talent. We always had a limited budget. We could never pay to bid up people with salaries and hire them away by paying them more. We just had to find awesome people who were at the beginning of their career and put them together.

> **译**：Tim Sweeney：对，这是游戏行业非常独特的一点。普通的科技大公司通常只由工程和商业驱动，而游戏行业真正需要所有创意学科中最优秀的人才紧密协作。Epic 一直是通过招募极具天赋的人才来自然成长的。我们始终预算有限，从不能靠砸高薪去把别人挖过来，我们只能寻找那些正处于职业生涯起点、才华横溢的人，然后把他们凝聚在一起。

**** `[00:45:37]`: And so everybody was very new to this and didn&#8217;t have any assumptions about how companies worked. And so you put all of these people together and it was really a constant interplay of talent as people were learning how to work together as a team. Nobody had management experience. Most people hadn&#8217;t chipped a game before they worked with Epic. And we were figuring it out as we went.

**** `[00:46:02]`: But it was a constant iterative cycle. We&#8217;d make several new versions of the game every day, be a new compile, introduce a new feature or fix some bugs, get it to the artists, artists improve their levels, continue building stuff, and then we see what they&#8217;re doing in their levels and like, &#8220;Oh, I see what you need now.&#8221; We&#8217;d constantly be improving the tools and just the iterative process and the speed at which that improves products is the critical element to success in games. The slower the iteration cycle, if you make a build every week and you prove, you go through one iteration every week, you&#8217;re going to be way way way worse by the end of your project than a game company that makes new stuff every day. And that was the magic that happened together and there was really nothing but passion and everybody&#8217;s individual dedication to it that made it work.

**Lex Fridman** `[00:46:49]`: I heard you still program, but how much programming were you doing back then? You mentioned the hours, probably insane hours, so it&#8217;d be almost fun to talk about your setup, what a day in the life of Tim Sweeney in the &#8217;90 when you were building Unreal looked like.

> **译**：Lex Fridman：我听说你现在还在写代码，但那时候你写多少代码？你提到了工作时间，那可能极其疯狂，所以聊聊你的配置、1990 年代你开发《虚幻》（Unreal）时 Tim Sweeney 的日常生活大概是什么样，应该会挺有意思的。

**Tim Sweeney** `[00:47:07]`: Well, we&#8217;d all gravitated towards a work schedule that maximized productivity. And that usually meant waking up late. Usually we&#8217;d get to work around noon, usually work till like 2:00 A.M. or so, 3:00 A.M. sometimes.

> **译**：Tim Sweeney：嗯，我们当时都倾向于选择一种能让生产力最大化的工作日程。这通常意味着起得很晚。我们通常在中午左右去上班，有时一直工作到凌晨 2 点或 3 点左右。

**Lex Fridman** `[00:47:24]`: Nice.

> **译**：Lex Fridman：好家伙。

**Tim Sweeney** `[00:47:24]`: And I didn&#8217;t have anything else going on in my life so it was really just work and sleep and occasional eating. I found I always needed eight or nine hours of sleep a night. Without good sleep, I would just become a zombie and wouldn&#8217;t be nearly at my best. So I always needed to get sleep. But I didn&#8217;t need anything else going on. The programming itself was so energizing and enthralling. So it was three and a half years of that during the project. Mostly spent programming. I would say probably 60 hours a week of programming, five hours a week of coordinating with other people and iterating and sitting down with them and looking at what&#8217;s going on on screen and figuring out what they needed. Maybe five hours of business stuff. And there was a good division of labor then. Didn&#8217;t have a big executive team, but it was basically myself running the techno and development part of the company and Mark Rein running the business part of it, doing deals and maxing out his credit card and going around the world bringing in sources of revenue to keep the company funded.

> **译**：Tim Sweeney：而且我当时生活里没有其他事情，所以真的就只有工作、睡觉，外加偶尔吃点东西。我发现我每晚总是需要睡八到九个小时。要是没有充足的睡眠，我就会变成行尸走肉，完全发挥不出最佳状态。所以我总是需要保证睡眠。但我不需要其他任何分心的事。编程本身就极具活力、引人入胜。项目期间的三年半时间基本都是这样，大部分时间都在编程。我可以说，大概每周有 60 小时在写代码，每周有 5 小时用于和别人协调、迭代，坐在一起看屏幕上发生了什么、弄清楚他们需要什么。大概有 5 小时处理商务事务。当时的劳动分工很明确，我们没有庞大的高管团队，基本上就是我负责公司的技术和开发部分，马克·雷恩（Mark Rein）负责商务部分，去谈交易、刷爆信用卡、跑遍全球寻找资金来源以维持公司运转。

**Lex Fridman** `[00:48:27]`: What programming language are we talking about? C? You mentioned there&#8217;s this pile of assembly. What was your decision in choosing the programming language that Unreal Engine would be written in?

> **译**：Lex Fridman：我们当时谈的是什么编程语言？C 语言？你提到过有一堆汇编语言。你当时决定用什么编程语言来编写《虚幻引擎》？

**Tim Sweeney** `[00:48:39]`: I&#8217;d grown up learning with Pascal as my favorite language.

> **译**：Tim Sweeney：我从小是学 Pascal 长大的，那是我最喜欢的语言。

**Lex Fridman** `[00:48:42]`: Nice.

> **译**：Lex Fridman：不错。

**Tim Sweeney** `[00:48:43]`: In order to just get maximum performance and get the latest operating system features, I had to move to C for my second game, Jill of the Jungle, little Nintendo-style platformer. And so when I started Unreal Engine, it was on 16-bit windows using the C programming language. And over the course of the first year moved to 32-bit, using these DOS extenders and then using Windows NT, and I moved to the C++ language and just because it simplified the code so much went from a really complicated pile of code to a much simpler one making that transition. And so almost the entirety of Unreal Engine development, about two and a half years of it, was all on C++, 32-bit, completely state-of-the-art then. Like 32-bit protected mode was kind of a magical thing having come from the days when computers were much less reliable and crashed all the time.

> **译**：Tim Sweeney：为了获得极致的性能并使用最新的操作系统特性，我在开发我的第二款游戏——一款类似任天堂风格的小平台跳跃游戏《丛林吉尔》（Jill of the Jungle）时，不得不转向了 C 语言。因此，当我开始研发《虚幻引擎》时，它是在 16 位 Windows 上使用 C 语言编写的。在第一年的时间里，它过渡到了 32 位，先是使用 DOS 扩展器，然后使用 Windows NT，接着我转向了 C++ 语言。仅仅是因为它极大地简化了代码，通过这次过渡，代码从一堆非常复杂的代码变成了一套简单得多的代码。因此，《虚幻引擎》几乎所有的开发工作——大约两年半的时间——全都是在 32 位 C++ 上进行的，这在当时完全是最先进的。就像 32 位保护模式（32-bit protected mode）是一种神奇的东西一样，因为我们经历过电脑极其不可靠、经常崩溃的年代。

**Lex Fridman** `[00:49:38]`: Yeah and turned out to be a pretty good bet because C++ out of all of those languages ended up being the dominant performance-oriented language that survives to this day.

> **译**：Lex Fridman：对，事实证明这是一个相当不错的押注，因为在所有这些语言中，C++ 最终成为了延续至今、主导性能的语言。

**Tim Sweeney** `[00:49:50]`: Yeah, yeah. It&#8217;s because it solves all the problems at scale. Often through manual pain, but always solves them.

> **译**：Tim Sweeney：对，对。这是因为它在宏大的规模下解决了所有问题。通常是通过手动带来的痛苦，但它总是能解决。

**Lex Fridman** `[00:49:59]`: Yeah.

> **译**：Lex Fridman：对。

**Tim Sweeney** `[00:49:59]`: And a lot of other languages do better in a lot of theoretical aspects and are better for some usage cases, but you can&#8217;t do everything and that&#8217;s very limiting.

> **译**：Tim Sweeney：许多其他语言在许多理论方面表现更好，更适合某些使用场景，但你不能用它们做所有事情，这就非常受局限。

**Lex Fridman** `[00:50:10]`: All right, so ridiculous questions, but did you have one monitor, two monitors? Were you picking on the keyboard?

> **译**：Lex Fridman：好吧，问个荒谬的问题，你当时用的是一台显示器还是两台？你是用键盘敲代码吗？

**Tim Sweeney** `[00:50:21]`: Okay.

> **译**：Tim Sweeney：好吧。

**Lex Fridman** `[00:50:21]`: Were you picking on the chair? What are we talking about? Let&#8217;s paint a picture.

> **译**：Lex Fridman：你是坐在椅子上敲的吗？我们在谈论什么？给我们描绘一下画面吧。

**Tim Sweeney** `[00:50:26]`: Okay. I went through a big transition there.

> **译**：Tim Sweeney：好吧，我在那方面经历过一次重大转变。

**Lex Fridman** `[00:50:27]`: Okay, great.

> **译**：Lex Fridman：好的，太棒了。

**Tim Sweeney** `[00:50:27]`: So I started out being pretty lazy. I had a bunch of, I bought used computers because you would often get them at half the price of a new one. They&#8217;d be good enough. So I had this old 486 I was developing on, I guess it was a 15-inch monitor at the time. It was a poor workstation setup but it was very economical. So as we started on Unreal, I realized that I had to write a ton of code. I had to write at absolute maximum productivity, so I had to rearrange my entire life around delivering maximum output. And so at that point I realized actually spending money on getting good equipment was a good investment. And we&#8217;re not talking about millions of dollars here or billions if you&#8217;re building a GPU farm, we&#8217;re just talking about buying some basic hardware. And so I bought the biggest CRT you could buy at the time, because this was a CRT. It was 24 inches, it weighed like a 100 pounds. I had back pain for a week after I installed it. But it got me 1920 by 1200.

> **译**：Tim Sweeney：我一开始其实挺偷懒的。我买了很多二手电脑，因为你经常能以新电脑一半的价格买到它们，而且也足够好。所以当时我用了一台旧的 486 电脑进行开发，我猜当时用的是一台 15 英寸的显示器。那是一个很差的工作站配置，但非常经济。因此，当我们开始做《虚幻》时，我意识到我必须编写大量的代码。我必须以绝对最大的生产力来写代码，所以我不得不重新调整我的整个生活，以实现最大产出。就在那时，我意识到把钱花在购买好设备上其实是一笔好投资。我们这里可不是在谈论几百万美元，更不是像建造 GPU 集群那样动辄数十亿，我们只是在讨论买一些基本的硬件。于是我买下了当时能买到的最大 CRT 显示器，因为这台是 CRT（显像管）显示器。它有 24 英寸，重达 100 磅。装好后我的背痛了一个星期。但它让我的分辨率达到了 1920×1200。

**Lex Fridman** `[00:51:24]`: Wow. Nice.

> **译**：Lex Fridman：哇，太棒了。

**Tim Sweeney** `[00:51:24]`: View in 1996.

> **译**：Tim Sweeney：1996 年时的视野。

**Lex Fridman** `[00:51:24]`: State of the art.

> **译**：Lex Fridman：最先进的科技。

**Tim Sweeney** `[00:51:28]`: In 1996 that was pretty cool. So I&#8217;d upgraded to a 90 megahertz Pentium and did a of programming on that. It was on the 90 megahertz print. These were the main consumer computers at the time and I&#8217;d optimized the Unreal Engine software renderer on that. The Pentium was the first superscaler architecture in consumer computing. It could run up to two instructions a time. And if you wrote your assembly code very carefully, you could get absolute maximum throughput. So I&#8217;d gotten my texture mapping code down to six CPU cycles, comprising 11 instructions, and that was required for every pixel on the screen, and that was just enough performance to deliver that. But Dell came out with these new workstations and Intel had just launched the Pentium Pro, the first out of order processor. And so I basically bought the absolute maximum configuration that money can buy. It cost $7,000. I had a gigabyte of memory in 1996.

> **译**：Tim Sweeney：在 1996 年，那确实相当酷。所以我升级到了一台 90 兆赫兹（MHz）的奔腾（Pentium）处理器，并在上面做了大量的编程。这正是当时的主流消费级电脑，我在上面优化了《虚幻引擎》的软件渲染器。奔腾是消费级计算中第一个超标量架构（superscaler architecture）。它一次可以运行多达两条指令。如果你非常仔细地编写汇编代码，就能获得绝对最大的吞吐量。所以我把纹理映射代码压榨到了 6 个 CPU 周期，包含 11 条指令，屏幕上的每一个像素都需要这个开销，这刚好提供了足够的性能来渲染出画面。但戴尔（Dell）推出了新款工作站，英特尔刚刚发布了奔腾 Pro（Pentium Pro），即第一个乱序执行处理器。所以我基本上买下了金钱能买到的最高配置。它花了 7000 美元。我在 1996 年就拥有了 1 GB 的内存。

**Lex Fridman** `[00:52:25]`: Wow.

> **译**：Lex Fridman：哇。

**Tim Sweeney** `[00:52:25]`: And a 200 megahertz CPU. So it tripled the speed of compiles and just made me massively more productive. So that&#8217;s what I was using throughout Unreal Engine development and chipped with that.

> **译**：Tim Sweeney：以及一个 200 兆赫兹（MHz）的 CPU。所以编译速度直接翻了三倍，让我的生产力呈指数级大幅提升。这就是我在整个《虚幻引擎》开发过程中一直在使用并伴随它完成开发的装备。

**Lex Fridman** `[00:52:37]`: By the way, people in the &#8217;90s would&#8217;ve been blown away by this workstation. I love it. Yeah, yeah. In writing, were you considering the hardware much? Was there a sense, so for people who don&#8217;t know Unreal Engine, rendering, I guess, is all software. Doesn&#8217;t use the hardware. But were you trying to optimize, as I understand, maybe you can correct me, but were you trying to optimize to the hardware at all?

> **译**：Lex Fridman：顺便说一句，90 年代的人对这台工作站绝对会惊叹不已。我太喜欢了。对，对。在编写代码时，你对硬件的考量多吗？对于那些不了解《虚幻引擎》的人来说，我猜渲染全都是靠软件实现的，没有使用硬件。但你当时是否在努力针对硬件进行优化？我理解的也许对，也许你可以纠正我：你当时究竟有没有尝试去做任何硬件层面的优化？

**Tim Sweeney** `[00:53:02]`: Well, at the time. So we did most Unreal Engine development before the first real GPUs came out. The 3dfx Voodoo 1, the first GPU that actually delivered serious performance compared to software rendering, the first GPU that was really gainful came in in the end of the development and we supported it really quickly, but it was not the target all along. And so development was focused on just building. There are two parts of the engine. There&#8217;s all of the gameplay systems that manage the simulation and physics and so on. That&#8217;s all written in very high level C++ code. And maintainability is as much of a goal as performance because we had to build massive amounts of systems over time.

> **译**：蒂姆·斯威尼：嗯，当时的开发情况是这样的。我们在第一款真正意义上的GPU问世之前，就已经完成了绝大部分虚幻引擎（Unreal Engine）的开发。3dfx Voodoo 1是第一款与软件渲染相比真正带来强劲性能、真正意义上实现突破的GPU，它在开发周期的末期加入进来，我们也非常迅速地为之提供了支持，但它自始至终都不是我们最初锁定的目标平台。因此，早期的开发核心完全聚焦于引擎本身的构建。引擎主要分为两个部分：一部分是管理模拟、物理效果等各种游戏玩法的系统，这部分全部是用非常高级的C++代码编写的。而且，代码的可维护性与性能同样重要，因为随着时间推移，我们必须构建海量的系统。

**** `[00:53:46]`: But one thing that was really bottleneck was graphics. The cost of rendering a single pixel was really high, and so you had to do everything you possibly could to optimize the rendering of pixels on screen. And so we were talking about how many CPU cycles. When you say your CPU runs at a gigahertz or whatever, it&#8217;s a billion instructions per second. How many instructions do you need to run to get a pixel on screen? And so there was a constant challenge to optimize that down. And there was also a competition among all of the graphics programmers who&#8217;d often send emails bragging to each other about what new technique they&#8217;ve discovered to try to get the cost down. And Abrash&#8217;s original articles took 12 CPU cycles to render a pixel and everybody else had figured out how to get it to down to six or sometimes even four cycles. That involved lots of different trade-offs of caching and memory hierarchy and so on.

**** `[00:54:39]`: It was just like a magical time where a human could actually understand exactly what the CPU was doing under the hood and could write code that exactly targeted that. And that&#8217;s largely lost now. When we talk about optimization in software now, it&#8217;s largely about heuristics and statistically this memory access is likely to hit the cache and this algorithm is faster than that algorithm because CPUs now have such advanced out-of-order execution that you really can&#8217;t micromanage what&#8217;s happening on an instruction-by-instruction basis. You can only manage the aggregate performance of code. And so there&#8217;s kind of this lost art. Some people miss it, some people don&#8217;t, in which the programmer had absolute control over the machine and could work miracles in special cases if you tried.

**Lex Fridman** `[00:55:27]`: It seems like there&#8217;s still value to that art when it comes to GPUs and ASICs. So basically trying to understand the nuances of the hardware and how to truly, truly optimize it, whether it&#8217;s for machine learning applications or for ultra-realistic real-time graphics applications. Is that true?

> **译**：莱克斯·弗里德曼：在处理GPU和ASIC时，这种底层艺术似乎依然具有极高的价值。也就是说，基本上需要去深刻理解硬件的细微差别，以及如何真正、彻底地对其进行优化，无论是针对机器学习应用，还是超逼真的实时图形应用。是这样吗？

**Tim Sweeney** `[00:55:48]`: Yeah, that&#8217;s absolutely so. The optimization problems have just moved around.

> **译**：蒂姆·斯威尼：是的，完全如此。优化问题只是换了个地方继续存在而已。

**Lex Fridman** `[00:55:55]`: Yeah.

> **译**：莱克斯·弗里德曼：对。

**Tim Sweeney** `[00:55:55]`: In a system like Nanite, the virtualized micropolygon geometry system that Brian Karis, a brilliant engineer with Epic built, was just one of those multi-year optimization efforts that required him understanding everything from the highest levels to the lowest levels of the hardware to figure out how to make this breakthrough technique work in a way that was actually maximally performant on GPUs.

> **译**：蒂姆·斯威尼：像Nanite这样的系统——由Epic才华横溢的工程师布赖恩·卡里斯（Brian Karis）构建的虚拟化微多边形几何体系统——就是那种历时多年的优化工作之一。它要求工程师必须精通从最高层到最底层硬件的一切细节，才能琢磨出如何让这项突破性技术落地，并在GPU上实现真正的极致性能。

**Lex Fridman** `[00:56:23]`: And so Nanite is the system, will jump around in time. That takes us to today with Unreal Engine 5, that&#8217;s the system that does the geometry.

> **译**：莱克斯·弗里德曼：所以Nanite就是那个系统——我们可能会在时间线上跳跃一下，把话题带到今天的虚幻引擎5（Unreal Engine 5）——这就是负责处理几何体的系统。

**Tim Sweeney** `[00:56:32]`: Yeah.

> **译**：蒂姆·斯威尼：是的。

**Lex Fridman** `[00:56:32]`: So rendering the world sort of geometrically. There&#8217;s many layers to this. We&#8217;ll probably talk, sneak up to each of those, but one, you have to actually create the geometry of the world around you and do that in real time and really efficiently and there&#8217;s a bunch of different ways to optimize that. Can you just speak to it?

> **译**：莱克斯·弗里德曼：所以它是以几何体的方式来渲染世界的。这其中包含许多层级，我们可能稍后会逐一触及。首先，你必须实时且极其高效地创建出周围世界的几何体，而这里面有各种各样不同的优化方法。你能具体讲讲吗？

**Tim Sweeney** `[00:56:49]`: Yeah. With the advanced art tools we have today, it&#8217;s really easy to create a scene with billions of polygons. The hard part is how to render it efficiently, because you can&#8217;t render billions of polygons in a frame. Basically, you want to render an image that&#8217;s indistinguishable from the full detailed geometry, if you rendered it, at ridiculous cost. And so the challenge is how to simplify every component of the rendering, the geometry, the lighting, and so on down to real time techniques. They&#8217;re efficient. they capture a realistic view of what&#8217;s around you. And so when an object is up close to you, you want to render it with a lot more polygons than when it&#8217;s far away. But one of the cool principles of mathematics is the Nyquist sampling theorem that says if you&#8217;re trying to reconstruct a signal, there&#8217;s a limit to the amount of data you need to bother capturing. If you want to render a texture at a certain resolution, then you never need more than twice the pixels than in the texture that you have on the screen. And that&#8217;s called the Nyquist limit.

> **译**：蒂姆·斯威尼：可以。借助我们今天拥有的先进艺术工具，创建一个包含数十亿个多边形的场景非常容易。难点在于如何高效地渲染它们，因为你不可能在单帧里渲染几十亿个多边形。基本上，你的目标是渲染出一幅在视觉上与拥有完整详细几何体的画面完全无法区分的图像，如果用全精度渲染的话，代价将高得离谱。因此，面临的挑战是如何将渲染的每一个组件——几何体、光照等等——简化为高效的实时技术，使其既能高效运行，又能捕捉到周围环境的真实视觉效果。所以，当一个物体离你很近时，你希望用比它远时多得多的多边形来渲染它。数学中有一个很酷的原理叫做奈奎斯特采样定理（Nyquist sampling theorem），它指出：如果你试图重建一个信号，你所需要捕获的数据量其实是有一个上限的。如果你想以某种特定分辨率渲染纹理，那么你永远不需要超过屏幕上纹理像素两倍的像素量，这被称为奈奎斯特极限（Nyquist limit）。

**** `[00:57:49]`: And so one of the challenges of computer graphics is given the need to render objects at extreme close-up distances and extreme far away distances, you always want to be able to generate the right amount of geometry so that you have enough to be indistinguishable from reality, but not any more than necessary. And with geometry, the idea is that if you render two triangles per pixel, you should get an image that is indistinguishable from thousands of triangles per pixel. If you render less than two triangles per pixel, you&#8217;re going to start to see visible artifacts of the loss.

**** `[00:58:22]`: And GPUs have this amazing hardware in a lot of different pipelines, but it&#8217;s all very fixed function. There&#8217;s pixel shader hardware, there&#8217;s geometry processing hardware, and then there&#8217;s triangle rasterization hardware. And one of the limits of GPUs is that the triangle rasterizers are built for pretty large triangles. If you&#8217;re building a triangle or rendering a triangle with 10 pixels, that&#8217;s pretty efficient. But if you&#8217;re building or rendering a triangle with one pixel, it&#8217;s very inefficient. So one of the breakthroughs Brian made was to design an entire pipeline for avoiding the rasterization hardware in the GPU and just going straight to pixels and calculating what should be done with that pixel as a result of some ray tracing and geometry intersection calculations done in a pixel shader. So instead of using the triangle pipeline, we&#8217;re just using pixel pipeline.

**Lex Fridman** `[00:59:09]`: Wow.

> **译**：莱克斯·弗里德曼：哇。

**Tim Sweeney** `[00:59:09]`: And getting a better result.

> **译**：蒂姆·斯威尼：从而能获得更好的结果。

**Lex Fridman** `[00:59:12]`: Because of the limitations of the triangle rasterizer in the GPUs. That&#8217;s fascinating. Because as you described, you need the tiny triangles for the detail for the stuff that&#8217;s up close. I mean, this might seem obvious to people, but it&#8217;s not just stuff up close. It&#8217;s like it depends where you&#8217;re looking. The human eye and the human focus and the human attention mechanism defines how much detail you want to show because the thing that the human is likely to be giving attention to, you want that to be super high resolution and everything else, including due to distance, can have less geometry and less texture, less information in it.

> **译**：莱克斯·弗里德曼：这是由于GPU中三角形光栅化器（rasterizer）的局限性所致。太迷人了！正如你所描述的，为了展现近处物体的细节，你需要微小的三角形。我的意思是，这对外行人来说可能显而易见，但这不仅取决于离得有多近，还取决于你在看哪里。人眼、人类的焦点以及人类的注意力机制，决定了你想展现多少细节。因为人类最有可能关注的东西，你希望它的分辨率超级高；而其他一切东西，包括由于距离产生的视觉衰减，都可以拥有更少的几何体、更少的纹理以及更少的信息量。

**Tim Sweeney** `[00:59:56]`: Yeah. Yeah, that&#8217;s right. But there&#8217;s a lot of challenges like that. It turns out it&#8217;s a lot easier to render one frame that looks perfect than it is to render a series of frames in motion that look perfect. A lot of the problems with the earlier algorithms that aspired to do the sort of things was popping. You&#8217;d be running some number of triangles for a while and then you&#8217;d switch to a different number of triangles and you&#8217;d see a visible transition and the screen would look like it got shaken up. It&#8217;s a disturbing artifact that distracts you from the game. So one of the magical trade-offs of Nanite was how to avoid all of the visible transitions and get them down to a point where though they exist statistically, they&#8217;re not really perceptible to a person looking at it.

> **译**：蒂姆·斯威尼：对，是的，完全正确。但这里面有很多类似的挑战。事实证明，渲染一帧完美的画面要比渲染一连串处于运动中且看起来完美的帧容易得多。早期那些企图实现类似效果的算法，存在很多“突变”（popping）的问题。你可能在一段时间内渲染着一定数量的三角形，然后突然切换到另一个数量的三角形，屏幕上就会出现一个清晰可见的过渡，画面看起来就像被晃动了一下。这是一种令人不安的瑕疵，会让人从游戏中分心。因此，Nanite的神奇权衡之一，就在于如何消除所有这些肉眼可见的过渡，并将其压缩到这样一个程度：尽管它们在统计学上确实存在，但对于观察它的人来说，几乎是完全无法察觉的。

**Lex Fridman** `[01:00:38]`: You look at something like Nanite, I mean, there&#8217;s a nice blog post, there&#8217;s nice descriptions about the details, but you can tell even under the details, there&#8217;s just incredible engineering that goes on. It&#8217;s so cool. It&#8217;s so cool how underneath this, the actual experience of beautiful detailed scenery, there&#8217;s just incredible engineering to bring to you simulation, ultra realistic simulation, of reality in real time, like lights changing everything. And then it just takes you back to that feeling I had with Wolfenstein, but more. And you can completely lose yourself in that world, and you would forget that this real world exists. What is the real world anyway? So that coupling of great engineering and great storytelling in terms of just feeling is super cool. It&#8217;s great to know. It&#8217;s great to know that there&#8217;s these teams behind it. And it&#8217;s cool that you&#8217;re also releasing a bunch of details around it, at least for folks like me. It&#8217;s inspiring to see.

> **译**：莱克斯·弗里德曼：当你看到像Nanite这样的技术时——我的意思是，网上有一篇很棒的博客文章，也有对细节很好的描述，但你能感觉到，即便在这些细节之下，也凝聚着令人难以置信的宏大工程。太酷了。在呈现精美细腻场景的实际体验背后，竟然蕴含着如此不可思议的工程技术，能够为你实时带来现实世界的模拟、超逼真的模拟，比如光影随之变化等等，这真的太酷了。这让我想起了当年玩《德军总部》（Wolfenstein）时的那种感觉，但更加震撼。你可以完全沉浸在那个世界里，甚至会忘记这个现实世界真实存在。话说回来，什么是现实世界？所以，伟大的工程学与伟大的情感叙事之间的这种结合真是太酷了。很高兴能了解这些，也很高兴知道有这样一群团队在背后默默付出。而且，能够把许多细节公之于众，至少对像我这样的人来说，真的非常鼓舞人心。

## Technical details of Unreal Engine

**** `[01:01:45]`: Unreal Engine is this fascinating creation. It&#8217;s a big, bold, crazy bet that you&#8217;ve made. Maybe it&#8217;s good to actually explain what Unreal Engine is for people sort of outside this world. I would say it transformed the gaming industry. But that was a big bet in 1995, that most of the effort would be on creating the gaming engine, not the game.

**Tim Sweeney** `[01:02:12]`: Yeah. A new engine is a big bundle of code and tools, a huge software package that provides all the functions you need to build any sort of a 3D graphics application. Game developers use it to make games and that&#8217;s the predominant use. But it&#8217;s also used in Hollywood film and television production to create 3D scenery in real time for production sets, to do a pre-visualization. It&#8217;s used by car makers to visualize their cars before they&#8217;re constructed or manufactured. It&#8217;s used by architects to preview buildings before they&#8217;re made and industrial designers of all sorts. And it provides all of the 3D simulation features you need, both for creating highly realistic 3D graphics, but also physics and interactions between objects and making things happen like you might see in the real world. And supports a huge variety of styles, from Pixar stylized movies to cell shading to photorealism. And it can be used for anything that needs real-time 3D graphics.

> **译**：蒂姆·斯威尼：是的。一个新引擎是一个庞大的代码和工具集合，是一个巨大的软件包，它提供了你构建任何类型的3D图形应用程序所需的所有功能。游戏开发者用它来制作游戏，这也是它最主要的应用场景。但它也被广泛应用于好莱坞的电影和电视制作中，用于为片场实时创建3D布景以及进行预可视化（pre-visualization）。它被汽车制造商用于在汽车制造或量产之前进行可视化预览；被建筑师用于在建筑建造前预览建筑物；也被各种各样的工业设计所使用。它提供了你所需的所有3D模拟功能，不仅适用于创建高度逼真的3D图形，还适用于物理模拟、物体之间的交互，以及让各种事物像现实世界中那样运转。它支持极其多样化的风格，从皮克斯（Pixar）风格化的动画、卡通渲染（cell shading）到照片级真实感（photorealism），任何需要实时3D图形的场景都可以使用它。

**Lex Fridman** `[01:03:17]`: Including humans that populate those three-dimensional worlds. And we&#8217;ll probably talk a bunch of the details involved in the process of creating ultra realistic humans, because we humans care about how other humans look and how they convey emotion and express, how they speak, all that kind of stuff. But so yes, it&#8217;s the 3D objects that are static, the 3D objects that are dynamic, and on the dynamic front, including humans that are ultra dynamic.

> **译**：莱克斯·弗里德曼：甚至包括那些填充这些三维世界的虚拟人类。我们可能接下来会讨论创建超逼真人类过程中涉及的许多细节，因为我们人类非常在意其他人类的外表、他们如何传达情感和表达、他们如何说话，诸如此类的方方面面。所以是的，既有静态的3D对象，也有动态的3D对象，而在动态方面，则包括了那些超级动态的人类。

**** `[01:03:53]`: So all of that. You have to create this engine that&#8217;s simulates that world, this beautiful world that we know and love. But you&#8217;re early, so here you see Doom and you&#8217;re trying to create this world and trying to create an engine that would not just power Unreal the video game, but future video games. So how do you go about it? What are you thinking? And I should sort of linger on that. That is a crazy bet that we&#8217;re going to build an engine as a company.

**Tim Sweeney** `[01:04:27]`: Yeah. Well, the philosophy began with ZZT and continued onward. We&#8217;re not just building a game for players to play. We&#8217;re also building tools that could be used for building that game or any other game and catering to all of the artists and designers who had used the tool. And so that philosophy started at the very early parts of Uinreal development. I was building the tools for level designers like Cliff Bleszinksi and artists like James Schmalz. And as we began marketing the game, thinking it was six months away, we were constantly releasing screenshots and things like that. Other companies started calling us and saying they wanted to build 3D games too, but they didn&#8217;t have the expertise for that and they wanted to license our 3D engine.

> **译**：蒂姆·斯威尼：嗯。其实，这种哲学始于《ZZT》，并一直延续至今。我们不只是在为玩家开发一款游戏，同时也是在打造能够用来制作这款游戏乃至任何其他游戏的工具，并服务于所有使用该工具的美术师和设计师。因此，这种哲学在虚幻（Unreal）开发的极早期就已经确立了。当时我正在为像克里夫·巴斯辛斯基（Cliff Bleszinski）这样的关卡设计师以及像詹姆斯·施马尔茨（James Schmalz）这样美术师开发工具。当我们开始对游戏进行营销、以为还有六个月就能完成时，我们不断地发布截图之类的东西。其他公司开始打电话给我们，说他们也想制作 3D 游戏，但他们缺乏这方面的专业知识，因此希望获得我们 3D 引擎的授权。

**** `[01:05:16]`: And this was one of the coolest pivots in Epic&#8217;s history. MicroProse called up Mark Rein, our pice President and long time business guy, and said they wanted to license our engine. And Mark Rein was like, &#8220;What? You what you want to license what? An engine? What engine?&#8221; And they explained to him what they wanted to license. He said, &#8220;Oh, that engine. Yeah, yeah, that&#8217;s very expensive.&#8221;

**** `[01:05:38]`: But this was one of the critical things that kept Epic going through that three and a half years. We were starting to license our engine out to other developers. MicroProse took two licenses and we got in half a million dollars from that. And a company, GT Interactive, licensed our engine to build another game and we got paid for that. And so we had this revenue stream funding the development of Unreal Engine from other games that were being built by other developers. And because they were the lifeline for the company, we took the engine business very seriously from the start. We set up mailing lists so that our partners could ask us questions. And all the developers and artists working on our games were participating in helping customers. Everybody took that very seriously because it was our funding source. And that&#8217;s kind of set this dual spirit of Epic of building technology and supporting game developers simultaneous with building games and supporting gamers. It&#8217;s continued onward and just grown over time.

## Constructive solid geometry

**Lex Fridman** `[01:06:36]`: Can you just go back to that, you programming. What are some interesting technical challenges you had to overcome? You mentioned dynamic lighting, create this three-dimensional world and try to figure out the puzzle of how you actually do that at a time when nobody, Carmack and you, doing this kind of thing. It&#8217;s a totally open Wild West. So what are some interesting technical challenges you have to try to solve?

> **译**：莱克斯·弗里德曼：你能回到你当时编程的那段经历吗？你克服了哪些有趣的技术挑战？你提到了动态光照，要创建一个三维世界，并且在当时——无论是卡马克还是你，大家都在做这种事情，完全是一片未知的蛮荒西部——去摸索如何实际做到这一点的难题。所以，你不得不尝试解决哪些有趣的技术挑战？

**Tim Sweeney** `[01:07:06]`: There&#8217;s a lot. Some of them are visible on screen and some are behind the scenes and still require a lot of innovation. All of the graphical techniques were really interesting challenges. And Unreal Engine in those early days went a lot further than the Quake engine and building environments using constructive solid geometry with a real-time editor. And that was a really interesting technical challenge. The idea is building is extremely tedious if you are only adding objects to the world. If you want to build a door, then you need to add like a dozen different pieces of door frames and add a bunch of different walls together to fit together in the right shape. It sure would be easier if you could just start with a wall and subtract the door out. And so we had this way of adding geometry to the world and subtracting geometry and the engine would perform all of the calculations on that. And this is something that I&#8217;d been anticipating was possible for-

> **译**：蒂姆·斯威尼：有很多。有些在屏幕上清晰可见，有些则在幕后，依然需要大量的创新。所有的图形技术其实都是非常有趣的挑战。在早期，虚幻引擎比雷神之锤（Quake）引擎走得更远，它利用带有实时编辑器的构造实体几何（CSG）来构建环境。这是一个非常有趣的技术挑战。因为如果你只是往世界里添加对象，构建过程就会变得极其繁琐。如果你想建一扇门，你就得添加十几种不同的门框部件，还要把一堆不同的墙壁组合在一起来拼成正确的形状。如果你能直接从一面墙开始，然后把门“减”掉，那肯定会容易得多。所以我们想出了这样一种方法：向世界添加几何体，并减去几何体，引擎会对这些进行所有的计算。这是我一直预料到有可能实现的——

**** `[01:08:03]`: This is something that I&#8217;d been anticipating was possible for a long time, but when I finally got around to it took this 30-hour coding session to figure out all of the special cases of the code that needed to be implemented to make that work. In the course of 30 hours, I got constructive solid geometry up and running.

**** `[01:08:18]`: I started doing that, handed it to James Schmaltz the next time we were together and it&#8217;s like, &#8220;Okay, I think you&#8217;re cheating here.&#8221; You create a giant Taurus and then add another giant Taurus interlocked with it and then subtracted a cylinder from it and created this really advanced composite object with just three operations. He was like, &#8220;Whoa, I can&#8217;t believe this.&#8221; It&#8217;s like, &#8220;Yeah, we figured it out.&#8221; That was cool to see it for the first time. It was probably the first time somebody had done constructive solid geometry in real-time, but it was also a really useful artist tool that all the artists appreciated immediately began making use of.

**Lex Fridman** `[01:08:52]`: Can you actually speak to that, the 30-hour session? I mean, this is not, from everything I know about computational geometry, doing this kind of thing from your perspective is not, that&#8217;s not easy. What is it? The uncertainty, the open questions involved. I mean, even just on the algorithm front, how to do that efficiently and then plus, the usual programming thing of debugging, like suffering through the trickiness of it. We don&#8217;t have really, at that time, you don&#8217;t have the tooling to really visualize everything that&#8217;s going on really well. You&#8217;re probably using some crappy editor, I mean, there&#8217;s just a lot of friction here, so the 30 hour session is one that&#8217;s probably rough. It&#8217;s a rough one.

> **译**：莱克斯·弗里德曼：你能具体谈谈那个 30 小时的连续编程吗？我的意思是，从我所了解的计算几何学来看，从你的角度来做这种事情绝非易事。那是什么体验？其中涉及的不确定性和未知问题。我的意思是，仅仅在算法层面，如何高效地做到这一点，再加上编程常有的调试工作，比如忍受其中的棘手与折磨。当时你们其实并没有很好的工具来直观地展现正在发生的一切。你可能在用某个很烂的编辑器，这里面存在着极大的摩擦，所以 30 小时的连续编程大概非常艰难。那是一次硬仗。

**Tim Sweeney** `[01:09:44]`: Your brain works in different ways and depending on your state, right? There are some things that require really working on a problem fresh, where you&#8217;ve put together a bunch of logical pieces and now you just need to write a whole lot of code to make it all work together and plumb a whole lot of data between a whole lot of different algorithms. I think our brains have vastly more horsepower than we&#8217;re able to directly access by thinking of what code to type next. After you&#8217;ve been working for a very long time, you can get into a sleep-deprived state where you have much more direct access to that low-level knowledge.

> **译**：蒂姆·斯威尼：你的大脑会以不同的方式运作，这取决于你的状态，对吧？有些事情需要你以完全饱满的精神去解决，在那里你把一堆逻辑片段拼凑在一起，现在你只需要编写大量的代码来让它们协同工作，并在大量不同的算法之间穿针引线、传递大量的数据。我认为我们大脑拥有的算力，远超我们通过思考“接下来该敲什么代码”所能直接调用的水平。在你长时间工作之后，你会进入一种睡眠剥夺状态，这时你可以更直接地访问到那种底层知识。

**Lex Fridman** `[01:10:25]`: That&#8217;s great.

> **译**：莱克斯·弗里德曼：太棒了。

**Tim Sweeney** `[01:10:26]`: Yeah, because there are symptoms that are well-studied of sleep deprivation. One of them is short-term memory loss. You&#8217;re working without the easy recall of the code you just typed, but your brain is then freed to think about other problems. I built up this intuition over a very long period of time. The foundation for the subject is the binary space partitioning tree. This data structure invaded by a computer. Graphics researcher, Bruce Naylor. Carmack had picked up on that and had used the technique in Doom to really great effect. I&#8217;d picked up on that and no one really was using this technique for all of its graphics and rendering, but it was just additive geometry everywhere and it had a lot of overlapping polygons and it was pretty inefficient.

> **译**：蒂姆·斯威尼：是的，因为睡眠剥夺有一些经过充分研究的症状。其中之一就是短期记忆丧失。你在工作时无法轻易回想起刚刚敲下的代码，但你的大脑因此得到了解放，去思考其他问题。我在很长一段时间里积累了这种直觉。这个主题的基础是二叉空间分割树（BSP 树）。这种数据结构是由计算机图形学研究员布鲁斯·内勒（Bruce Naylor）发明的。卡马克注意到了这一点，并在《毁灭战士》（Doom）中非常成功地应用了这一技术。我也注意到了这一点，虽然当时没有人真正把这项技术用于所有的图形和渲染，但当时到处都是累加几何体，它包含大量重叠的多边形，效率其实相当低下。

**** `[01:11:13]`: I had the idea that if we had a BSP tree, there was a really efficient way to do constructive solid geometry. To do that, you had to break down the ways that different pieces of geometry can fit together. I&#8217;d broken it down into 14 different cases and most of them are pretty simple, cranked them out. Anyways, I got towards the end there were some pretty complicated things like, &#8220;Well, how do you deal with coplanar polygons? They&#8217;re in the same plane and pointing in the same direction versus the other direction. In what cases should you keep them in? What cases should you eliminate them,&#8221; and so on and so on to create really efficient geometry output and just plowing through it eventually through mostly a deduction, but some trial and error too. Sometimes you just have to try the possibilities and see what works. Yeah, I cranked it out and it worked, and the next day I came in kind of weary and I was like, &#8220;Oh, wow, this actually did work. It wasn&#8217;t just a dream.&#8221;

**Lex Fridman** `[01:12:04]`: You&#8217;re considering the edge cases also. I mean, that&#8217;s the problem with geometry is like there&#8217;s probably just going to be all kinds of weird polygons that you have to &#8230; So you&#8217;re thinking imagining the edge cases and trying to see how do I not create inefficiencies in this algorithm while still considering the edge cases, allowing for the edge cases?

> **译**：莱克斯·弗里德曼：你还得考虑各种边界情况（edge cases）。我的意思是，几何学的问题就在于，总会有各种各样奇奇怪怪的多边形需要你去处理……所以你必须思考和想象这些边界情况，并设法弄清楚：如何在考虑并允许这些边界情况的同时，又不在算法中产生低效？

**Tim Sweeney** `[01:12:24]`: Yeah, it&#8217;s pretty easy to write software that&#8217;s like 99% correct. It&#8217;s the 1% that&#8217;s the really hard part and where the devil lies in the details.

> **译**：蒂姆·斯威尼：是的，编写 99% 正确的软件其实挺容易的。那剩下的 1% 才是真正困难的部分，也是魔鬼藏在细节中的地方。

## Dynamic lighting

<figure>
  <img src="assets/studio-1.jpg" alt="Lex Fridman Podcast #467 · 访谈中段现场画面（Tim Sweeney / Lex Fridman）">
  <figcaption>现场实景：<strong>Lex Fridman Podcast #467 · 访谈中段现场画面（Tim Sweeney / Lex Fridman）</strong></figcaption>
</figure>

**Lex Fridman** `[01:12:35]`: What about lighting? Is there other interesting-

> **译**：莱克斯·弗里德曼：那光照呢？还有其他有趣的——

**Tim Sweeney** `[01:12:37]`: Well, the funny answer is we know the laws of physics, so it&#8217;s actually really easy to do everything in computer graphics, but the direct solution of the laws of physics is immensely slow. What we&#8217;re finding are approximations rather than complete solutions because you need something that&#8217;s a million times faster than the brute force answer.

> **译**：蒂姆·斯威尼：嗯，一个有趣的答案是，我们知道物理定律，所以在计算机图形学中做任何事情其实都非常容易，但直接求解物理定律慢得不可思议。我们找到的往往是近似解，而不是完整的解，因为你需要一种比暴力破解快上百万倍的方法。

**Lex Fridman** `[01:12:58]`: We should say that the physics of the scene is you just take a bunch of photons and bounce them around. That&#8217;s how light works. That&#8217;s going to be very inefficient because there&#8217;s a lot of bouncing and a lot of photons.

> **译**：莱克斯·弗里德曼：我们应该说明一下，场景的物理学其实就是带上一群光子并让它们四处反弹。光就是这样工作的。但这会非常低效，因为有太多的反弹和太多的光子。

**Tim Sweeney** `[01:13:11]`: Yeah, photon tracing is the subject matter that does brute force calculation of pixels on a screen from all of the light in the scene, and it works and it&#8217;s correct, and it just is an implementation of laws of physics and it&#8217;s millions or billions of times slower than what we do. Carmack had figured out how to do really cool lighting algorithms, including real-time lighting with objects moving around, and I hadn&#8217;t taken it very far. With Unreal Engine, I realized we don&#8217;t have nearly enough computing performance on our CPU to compute the light of every pixel on the screen from all of the light sources that affect it. Yeah, we were at a six-cycle texture mapper and we couldn&#8217;t afford 30 more cycles for lighting, and so the answer had to be some approximation. The one that Carmack had picked up on in the quake engine was lightmapping. If we, instead of calculating all the lighting on every pixel, what if we made a big texture that we placed over all of the walls in the scene that was wallpaper, and what if we say at every foot, we&#8217;re going to compute a lighting value for just that one foot grid on the object rather than computing it everywhere. Then, well, if we just linear interpolate that over the course of it, get a lighting solution that actually works pretty well and is fast enough to work. A lot of Unreal Engine&#8217;s lighting techniques were based on lightmapping. We introduced colored lighting, so you could have colored light sources. Then we realized, &#8220;Oh, since we&#8217;re doing this and we&#8217;re doing it on light maps, we can actually do some pretty expensive calculations, hundreds of cycles since we&#8217;re only calculating it for every one foot of world space rather than every pixel.&#8221;

> **译**：蒂姆·斯威尼：是的，光子追踪（photon tracing）就是这样一个主题：它对场景中的所有光线进行暴力计算，从而算出屏幕上的像素。它确实管用而且结果正确，它只是物理定律的一种实现，但它比我们所做的事情要慢上百万甚至数十亿倍。卡马克已经摸索出了如何编写非常酷的光照算法，包括带有物体运动的实时光照，而我当时还没把它推进得很远。通过虚幻引擎，我意识到我们的 CPU 上根本没有足够的计算性能来计算屏幕上每个像素的光照——无法承受所有影响它的光源带来的计算量。是的，我们当时处于六个时钟周期的纹理映射器阶段，根本承担不起为光照多花 30 个时钟周期的开销，所以答案必须是某种近似。卡马克在雷神之锤引擎中采用的方法是光照贴图（lightmapping）。如果我们不计算每个像素的所有光照，而是制作一张大纹理，把它像壁纸一样贴在场景中的所有墙壁上，如果我们规定每隔一英尺，仅针对对象上的那一个一英尺网格计算一个光照值，而不是到处都进行计算。然后，如果我们对它进行线性插值，就能得到一个效果相当不错且速度快到足以运行的光照解。虚幻引擎的许多光照技术都是基于光照贴图的。我们引入了彩色光照，所以你可以拥有有颜色的光源。然后我们意识到：“哦，既然我们在这样做，而且是在光照贴图上做的，那我们其实可以做一些计算开销相当大的运算——比如数百个时钟周期的运算，因为我们只需为世界空间中每隔一英尺计算一次，而不是为每个像素计算。”

**** `[01:14:49]`: We introduced a whole bunch of elaborate lighting effects like torch flickering and the caustic effects of water bouncing off of a surface and so on, pulsing lights and blinking lights and everything else, and created a system. I created a system for compositing them together. If you had an arbitrary number of light sources, they could all do that. Then I implemented a shadowing algorithm. If you cast a ray from a light to a point on a surface and see whether it intersects any other geometry, if it doesn&#8217;t intersect, then the light hits the object. If it does intersect, then the light hits something else first and that pixel on the object should be dark. I built a real-time version of this and it ran at about a half a frame a second. I was running around at half a frame a second, shooting out light projectiles and looking at dynamic lighting, and it was like, someday computers will be fast enough for this, but not today. I made a non-real-time version that pre-calculates all the lighting and realized, &#8220;Oh wait, if you pre-calculated the shadowing on an object, you can still apply the lighting dynamically as long as the light&#8217;s not moving.&#8221; You could do torch flickering with shadows and figured out all the cases of dynamic and static lighting that were actually practical on a computer at the time and expose them to artists. This was the wonderful thing. I was just typing in these old features, exposing them to artists, and every day they&#8217;d find like a dropdown with some more lighting options available to them, and they&#8217;d start using them and they&#8217;d do things that I never thought possible.

**** `[01:16:18]`: This was always the coolest thing as a programmer building an engine, you might think you know the implications of the feature you&#8217;re building, but artists are so clever that you&#8217;ll always find that you&#8217;ve built the capability of doing vastly more than you ever anticipated as they start to use combinations of features together in concert to do ever more amazing things.

**Lex Fridman** `[01:16:36]`: That&#8217;s the genius of artists, is they&#8217;re given constraints and within those constraints they create something you could have never possibly imagined given the constraints. That&#8217;s such a beautiful coupling between engineering and artistry and art.

> **译**：艺术家真正的天才之处就在于，他们被赋予了各种限制，却能在这些限制之内创造出你在此之前绝对无法想象的东西。这是工程学与艺术性、艺术之间极其美妙的结合。

**Tim Sweeney** `[01:16:51]`: That&#8217;s right, and it&#8217;s timeless. What would the Renaissance painters do with paints and what do the early game artists do with early engines, everybody&#8217;s figuring out the capabilities of their medium and you&#8217;re seeing a revolution.

> **译**：确实如此，而且这是永恒的。文艺复兴时期的画家们会如何使用颜料，早期游戏美术师又会如何使用早期的引擎，每个人都在摸索自己所用媒介的极限，而你正在见证一场革命。

## Volumetric fog

**Lex Fridman** `[01:17:05]`: This is blowing my mind. This is so fun. What about fog? You mentioned fog. How do you even do fog? You mentioned Unreal, so the first version had fog.

> **译**：这太震撼了，太有意思了。那雾呢？你提到了雾。雾到底是怎么实现的？你提到了虚幻引擎，所以第一版就已经有雾了。

**Tim Sweeney** `[01:17:16]`: Yeah, it was a funny thing. This graphics hardware company had just started up in Finland and they released a screenshot of what their GPU was doing, and they showed a scene filled with volumetric fog. They had a foggy room with some light sources in it. When that happens in the real world, what you see are glows around the lights as the light brightens the fog around it, but the brightening of the fog diminishes over time because the fog absorbs some lighting. The further you get away from the light, the more fall off there is. We have a bunch of colored lights overlapping together in a space like that. The effect is just absolutely magical, like being out on a foggy light with street lamps above. It&#8217;s something that&#8217;s surreal and looked just beautiful. I was like, &#8220;Oh my God, they figured out how to do real-time volumetric fog. I have to figure it out myself.&#8221; That was another 30-hour coding session.

> **译**：对，这挺有意思的。当时芬兰刚成立了一家图形硬件公司，他们发布了一张GPU渲染效果的截图，展示了一个充满体积雾的场景。那是一个有雾的房间，里面有一些光源。在现实世界中，当这种情况发生时，你会看到光源周围有光晕，因为光线照亮了周围的雾，但随着距离增加，这种照亮效果会逐渐减弱，因为雾会吸收一部分光线。你离光源越远，光衰减就越厉害。当我们在这样的空间里有多个彩色光源重叠在一起时，效果简直绝了，就像置身于上方有路灯的雾夜中一样。那种感觉超现实而且美极了。我当时想：“天哪，他们竟然搞懂了如何实现实时体积雾，我也必须把它研究出来。”于是又开启了一场持续30小时的编程鏖战。

**Lex Fridman** `[01:18:07]`: Nice.

> **译**：太棒了。

**Tim Sweeney** `[01:18:08]`: At the core I realized, okay, what&#8217;s happening here is we have this lighting function saying that light at a particular point in space is falling off with the inverse square of the light, the distance from the light source, right? The inverse square is all from Isaac Newton, which applies to lighting. I had to realize that the way the fog interacted with the light was that you calculate the view from your eye&#8217;s position to a point on a surface in the world. It&#8217;s going through fog and you&#8217;re accumulating more and more light as a function of the amount of light illuminating the fog at that point in time.

> **译**：核心在于我意识到，好吧，这里发生的情况是，我们有一个光照函数，表明空间中特定点的光强随着与光源距离的平方成反比而衰减，对吧？平方反比定律完全源自艾萨克·牛顿，它同样适用于光照。我必须认识到，雾与光交互的方式是：你要计算从你的视点到世界中表面某一点的视线。光线穿过雾气，而你则根据该时刻照亮雾气的光量，不断累积越来越多的光。

**** `[01:18:41]`: Well, I&#8217;d studied that in mechanical engineering without even knowing it. That&#8217;s the line integral. You have an integral over a line of some function. Well, this is exactly what it&#8217;s for. It&#8217;s for accumulating the values of a function over a continuous space and time. I did a bunch of math and realized that, oh wow, the integral. Then I looked in a reference book of all the integrals, and thankfully people have solved them all. I realized the integral of this transformed one over R-squared turns out to be solved by the arc tangent of R. If you calculate some parameters based on the position of the eye and the position of the surface point you&#8217;re ultimately seeing, then you calculate exactly how much fog you can accumulate from that. Of course, you can&#8217;t do that per pixel because that&#8217;s hundreds of cycles on CPU time. What we had to do is calculate volumetric fog on something equivalent to a light map, but calculating fog every square meter in the world. We had enough performance for that, built volumetric lighting and gave it to the artists and they started building magically detailed levels with volumetric fog in real time. Then decades later, I was talking to one of the engineers who&#8217;d worked on that hardware and asked about their volumetric fog and told them how it inspired me to figure out how to do it in real time myself. He was like, &#8220;Oh no, we cheated. We just rendered it out of 3D Studio Max.&#8221;

**Lex Fridman** `[01:20:06]`: That&#8217;s awesome. That is so awesome. That is so inspiring on so many levels that you saw that maybe it&#8217;s possible even if it was kind of smoke and mirrors, and then you actually made it happen. It&#8217;s so inspiring to hear these kinds of stories when there&#8217;s so much uncertainty and you figure out and so many constraints and you figure out how to bring it to life in real time and create this world that Unreal did. Maybe if we could just pause, since you mentioned John Carmack a few times, as a fellow pioneer in the game industry at that time, what do you admire about John?

> **译**：太棒了。这简直太棒了，在许多层面上都极具启发性——你看到了这种可能性（尽管当时它有点像障眼法），然后你真的把它实现了。听到这样充满不确定性和种种限制的故事，当你摸索出如何在实时中将其变为现实并创造出虚幻引擎所成就的世界时，真的非常鼓舞人心。也许我们可以暂停一下，既然你多次提到了约翰·卡马克——作为那个时代游戏行业的另一位先驱，你最佩服约翰的什么地方？

## John Carmack

**Tim Sweeney** `[01:20:43]`: John singularly has this intense dedication to getting the best result from his code and having absolutely no attachment to passcode and some of the legendary things he did. The end result was an absolute breakthrough in real-time computer graphics, weren&#8217;t his first try. They were like his seventh or eighth try after he&#8217;d done something time and time again, tried it, found a better approach, thrown out the old one, built it again, and continually rewrite his code until he found the absolute best solution to a problem. I think that stands as a lesson for every programmer to pick up on. When something is really, really important, its performance is absolutely critical to the product or its quality or its capabilities. Just iterate on it until you&#8217;ve achieved perfection and don&#8217;t settle for the first or second solution is good enough.

> **译**：约翰有着一种非同寻常的执着，他极度致力于从代码中榨取出最好的结果，并且对旧代码没有任何恋栈之情，他做过的一些传奇事情也是如此。最终带来实时计算机图形学绝对突破的成果，往往并非他的首次尝试。那往往是他一遍又一遍地尝试了六七次之后的结果——不断尝试、寻找更好的方法、抛弃旧方案、重新构建，并不断重构代码，直到找到针对某个问题的绝对最佳解决方案。我认为这对每个程序员来说都是一堂宝贵的课。当某件事情极其重要、其性能对产品、质量或功能至关重要时，就不断进行迭代，直到达到完美，千万不要满足于“第一 or 第二种方案还凑合”的心态。

**Lex Fridman** `[01:21:40]`: The result of that both you and him sort of define the future of gaming, of gaming worlds. It&#8217;s so beautiful to see. It&#8217;s just fascinating. It&#8217;s inspiring because under so much uncertainty, under so many constraints, you figure out a way. That actually continues to this day because yes, the hardware is improved incredibly, but in order to create an ultra realistic, highly dynamic, real time rendering of the world around us, it&#8217;s still really, really difficult. There&#8217;s all these kinds of optimization, like you mentioned. Maybe you can speak to that Unreal Engine One journey from one to 5.5 or .6 now. For 30 years, you&#8217;ve been creating virtual worlds. What&#8217;s it like evolving a game engine for those 30 years when the hardware under you is improving exponentially? What are some things that changed and what are some universal truths that have not changed?

> **译**：这种结果导致你和他差不多共同定义了游戏以及游戏世界的未来。看到这一幕真是太美妙了，令人着迷。它极具启发意义，因为在巨大的不确定性和重重限制之下，你们总能找到出路。这种精神实际上一直延续至今，因为虽说硬件已经取得了难以置信的进步，但为了创造出对我们周围世界的超真实、高动态、实时渲染，依然非常非常困难。正如你所提到的，这里面涉及各种各样的优化。也许你可以谈谈虚幻引擎从1代一路走到如今5.5或5.6的历程。在过去的30年里，你一直在创造虚拟世界。当底层的硬件呈指数级增长时，花费30年时间演进一个游戏引擎是怎样一种体验？其中有哪些事情变了，又有哪些亘古不变的真理没有变？

## Evolution of Unreal Engine

**Tim Sweeney** `[01:22:50]`: It&#8217;s been an astonishing experience. Nobody 30 years ago had anticipated that we&#8217;d see the performance gains in hardware that we&#8217;ve actually seen in that timeframe. It&#8217;s something like 100,000 times higher CPU performance between multiple cores and higher clock rates and more parallelism. If we had that in aviation, then we&#8217;d be taking a trip to neighboring stars.

> **译**：这是一段令人惊叹的经历。30年前，没有人预料到我们在这一时间段内能看到硬件性能实现如此巨大的飞跃。多核、更高时钟频率以及更强并行性带来的CPU性能提升大约达到了10万倍。如果我们在航空领域也能取得这样的进步，那么我们现在就已经去邻近的恒星旅行了。

**Lex Fridman** `[01:23:12]`: Alpha Centauri, yeah.

> **译**：比如半人马座阿尔法星，是的。

**Tim Sweeney** `[01:23:13]`: Exactly, and in graphics, it&#8217;s been even more so. It&#8217;s something like literally 10 million times more net usable GPU performance than we had back running on a Pentium 90 CPU all in 30 years. It&#8217;s really made me appreciate that over the generations, some areas of our engine development have absolutely kept up with that technology, and the rendering team that works on Unreal Engine are the real miracle workers there. Just about every generation of Unreal, we&#8217;ve replaced most of the rendering code and the different leaders in different points and times, and the different luminaries have built systems that were absolutely rethought and optimized for the latest generation of hardware.

> **译**：确实如此，而在图形领域则更是夸张。与当年运行在奔腾90 CPU上的时代相比，如今实际可用的净GPU性能在短短30年内字面意义上提升了大约1000万倍。这真让我深切体会到，在历代发展中，我们引擎开发的某些领域绝对紧跟了这一技术步伐，而负责虚幻引擎的渲染团队才是真正的奇迹创造者。几乎在每一代虚幻引擎中，我们都替换掉了大部分渲染代码，在不同时期，不同的领袖和行业泰斗们构建出了针对最新一代硬件进行彻底重构和优化的系统。

**** `[01:24:03]`: Unreal Engine One was built for software rendering and then the Voodoo One came along late in the cycle and we had support for it, but it wasn&#8217;t fully capable and utilized. Unreal Engine Two was about bringing all of the latest GPU hardware acceleration features to the engine and keeping forward and building some new features like vehicles and a few other capabilities. All this was in the early GPU era before GPUs had really broken out of everybody&#8217;s expectations and more That breakout occurred with DirectX Nine and the capabilities of programmable shaders. Once you had control of writing code, running on the GPU that could color every pixel on the screen, and that GPU code was literally a factor of 100 times faster than the equivalent code I wrote a few years earlier on the Pentium 90.

**** `[01:24:55]`: DirectX Nine Generation was a godsend, and Andrew Scheidecker longtime Epic Luminary wrote the core of the Unreal Engine Three render around real-time pixel shading, real-time lighting, being able to do dynamic shadows using several different techniques and multi-thread the render to support bits of the early dual core CPUs that were starting to show up at the time. It was a massive, massive graphical upgrade. Unreal Engine Four, made a number of improvements and just continued to add features to make more and more give artists more and more options for lighting and for geometry that created realism.

**** `[01:25:40]`: Then I think probably our biggest single level of a leap came with Unreal Engine Five with a Nanite Micropolygon geometry solution and with Lumen Global Illumination Lighting Solution, which I think really bridged the gap from game-ish computer graphics to total observable photorealism for artists who wanted to create that. That&#8217;s been the evolution and the progress on the graphics side is absolutely astonishing as it is on the audio side in a number of other areas. Parts of the engine also, haven&#8217;t changed all that much since the version I wrote and shipped in 1998. The file management system has been optimized a number of times, but it hasn&#8217;t been completely rethought. The networking system, the ways that clients and servers talk together and negotiate game State is still an evolution of the thing I wrote and it&#8217;s feeling kind of dated now. You still see networking bugs in Fortnite where for some reason when you&#8217;re spectating, you&#8217;re not seeing some parameters update. Well, that&#8217;s because of the lossful nature of that networking model.

**** `[01:26:51]`: The biggest limitation that&#8217;s built up over time is the single-threaded nature of game simulation in Unreal Engine. We run a single-threaded simulation. If you have a 16 core CPU, we&#8217;re using one core for game simulation and running with the complicated game logic because single-threaded programming is orders of magnitude easier than multi-threaded programming. We didn&#8217;t want to burden either ourselves or our partners or the community with the complications of multi-threading. Over time that becomes an increasing limitation. We&#8217;re really thinking about and working on the next generation of technology and being on Unreal Engine Six. That&#8217;s the generation we&#8217;re actually going to address a number of the really core limitations that have been with us over the history of Unreal Engine and get those on a better foundation that the modern world deserves, given everything that&#8217;s been learned in the field of computing in that timeframe.

**Lex Fridman** `[01:27:46]`: That&#8217;s a terrifyingly challenging engineering problem. It seems like every version of Unreal Engine, the amazing teams behind it are willing to just throw away most of the code, or maybe I&#8217;m being a little bit too dramatic, but basically throw away the old approaches, like you mentioned with Carmack and start again, like with Nanite and Lumen, just keep optimizing to the current hardware, but even rethinking how it&#8217;s all done going from single-threaded to multi-threaded. Oh boy, that&#8217;s terrifying.

> **译**：这是一个令人望而生畏、极具挑战性的工程难题。看起来虚幻引擎的每个版本背后，那些出色的团队都愿意直接扔掉大部分代码——也许我有点夸张了，但基本上就是抛弃旧的方法，就像你刚才提到卡马克那样重新开始，比如Nanite和Lumen，不仅持续针对当前硬件进行优化，甚至从单线程转向多线程，彻底重新思考这一切是如何完成的。天哪，这太可怕了。

## Unreal Engine 5

**** `[01:28:25]`: That&#8217;s in part, we&#8217;ll talk about it, why maybe you have to rethink even the programming language that&#8217;s being used to rethink a lot of things. That&#8217;s fascinating. Can we just stick on Unreal Engine Five? I watched a bunch of stuff, but the state of Unreal in GDC 2024. I was just giggling with excitement watching some of this stuff. If we can talk about different things here just to nerd out a little bit. People should go watch this video. They talked about the dirt. The ultra-realistic, and this is for Marvel 1943, which is kind of putting the Marvel universe into Nazi-occupied France in the winter. There&#8217;s snow, and that&#8217;s a moment in history. That&#8217;s a very intense moment in history, and it really creates a feeling and puts you there. There&#8217;s so much to that, including the snow.

**** `[01:29:31]`: Just looking at the dirt is a really nice way to show how do you add a lot of details to the scene in real time that gives this experience infinite detail? This is real, this is super real. Then I think in the talk they describe what&#8217;s entailed in the generation of the geometry, what&#8217;s entailed in the lighting, all that kind of stuff. Maybe can you speak about dirt? What are the components for people who might not know in creating this ultra-realistic, the texture, the lighting, the geometry, all of that, how Nanite, how Lumen all come together in this beautiful orchestra to paint in real time, the dirt in Nazi-occupied France in 1943?

**Tim Sweeney** `[01:30:30]`: Yeah, there&#8217;s a lot happening here on screen. The real hero of this image isn&#8217;t Epic. It&#8217;s the artists and technical artists who work together to build this environment. Because the reason we showed it at GDC was it went way, way beyond what we realized the system was capable of doing, largely because of their brilliance. This is the magic of computer graphics. There&#8217;s not one feature that makes this cool. There&#8217;s a dozen technical features that each interplay, and because of the ways that they interplay with each other, you really don&#8217;t &#8230; It&#8217;s hard to actually identify the individual components of it.

> **译**：是的，屏幕上正在发生很多事情。这张图片的真正英雄不是Epic，而是那些协同构建这个环境的美术师和技术美术师。我们在GDC上展示它的原因在于，它远远超出了我们原本意识到系统所能达到的极限，这在很大程度上归功于他们的才华。这就是计算机图形学的魅力所在。并不是某一个单一功能让它显得如此酷炫，而是十几个技术特性相互交织、相互作用，正因为它们彼此交互的方式，你其实很难……很难真正把其中的各个独立组件单独剥离出来看待。

**** `[01:31:05]`: One thing that&#8217;s happening here that&#8217;s really critical, oh yeah, now we&#8217;re seeing it being turned off, &#8217;cause the lighting happening. The Lumen lighting system that&#8217;s powering the scene is doing different kinds of lighting calculations at different scales. This was the work of Daniel Wright following a decade of moving the state-of-the-art of lighting forward. His theory, which was rather controversial at the time, was that if you have enough levels of lighting calculation, then you can get everything global illumination working everywhere from the absolute highest levels of a scene that buildings are casting correct shadows, all the way down to details like you see on the dirt here, all working in concert and without distinguishable boundaries. There&#8217;s a good decade of foundational work there to make the lighting work. In particular, when you see the very detailed shadows interplaying between the ice and the dirt there, there&#8217;s screen space sliding. There&#8217;s actually shadow calculation going on, not based on the world, but on the pixels on the screen because that is the only way that we could possibly do these calculations fast enough, running them on a pixel shader.

**Lex Fridman** `[01:32:21]`: Yeah, watch this. Watch, when you add the objects, when you add the textures, the different layering, all the shadows that have to be computed. Boy.

> **译**：是的，看这个。看，当你添加物体、添加纹理、不同的图层、所有需要计算的阴影时。天哪。

**Tim Sweeney** `[01:32:32]`: That shadowing is an amazing thing. The reason that works is counterintuitive. When somebody first explained it to me, I was like, &#8220;That&#8217;s really clever, but I don&#8217;t think that will work,&#8221; but it does work because if you observe the positions of incoming lights and the Z-coordinates of the different pixels on the screen, you can figure out how your geometry there is likely to occlude other geometry. Even though it&#8217;s only an approximation and isn&#8217;t perfect, it looks perfectly good to the human eye and gives you the subtle shadowing that you see in a scene like this that makes it look highly realistic. The shadowing influences other things.

> **译**：蒂姆·斯威尼：这种阴影效果非常惊艳。它能起作用的原因其实有点反直觉。起初有人跟我解释时，我觉得“这确实很巧妙，但我不认为它能行得通”，但它确实管用——如果你观察入射光的位置以及屏幕上不同像素的 Z 坐标，就能推断出那里的几何体可能会如何遮挡其他几何体。尽管这只是一种近似，并不完美，但它在人眼中看起来极其逼真，能呈现出此类场景中那种让画面显得高度逼真的细腻阴影。阴影反过来又会影响其他效果。

**** `[01:33:11]`: There&#8217;s also, some really interesting things happening with the color here, and I&#8217;m not even sure what&#8217;s causing it looks like color is bleeding from some parts of the snow onto other parts of the snow. It looks like there&#8217;s some subsurface scattering going on. I&#8217;m not even sure if that&#8217;s being used in this scene. Then there&#8217;s a material layering system for laying down layers of material, dirt and snow and other things all making that work. Then there&#8217;s the light bouncing off of the geometry, which is another system for lighting on top of the global illumination system.

**Lex Fridman** `[01:33:47]`: What about reflections too? Does that count as the light bounce? There&#8217;s a light bouncing off of stuff to light it up in different interesting ways, but then there&#8217;s also, actually literal reflections in We&#8217;re looking at a puddle in the dirt.

> **译**：莱克斯·弗里德曼：那反光呢？这算不算光线反弹？有些光线在物体间反弹，以各种有趣的方式照亮场景，但另一方面，我们也实实在在地看到了反射——比如我们在泥地里看到的水坑。

**Tim Sweeney** `[01:34:01]`: Yeah, yeah, that&#8217;s right, but the engine supports a number of different reflection techniques. One is calculating basically textures that reflect the capture, all the lighting in the scene, and then bouncing that off of texture maps. You can see different lights bouncing off of different pixels in different ways. Then there&#8217;s individual lighting casting reflections off of things too. A lot of this is under the control of designers. One of the things that&#8217;s a yet to do problem for the future is that you don&#8217;t just press a few buttons and this kind of scene magically appears.

> **译**：蒂姆·斯威尼：对，对，没错，不过引擎支持多种不同的反射技术。一种基本上是计算能够反射场景中所有光照捕捉结果的纹理，然后将其从纹理贴图中反射出去。你可以看到不同的光线以不同的方式从不同的像素上反射开来。此外，独立的光源也会在物体上投射出反射。这里面很大一部分工作需要由设计师来掌控。目前还存在的一个未来待解决的问题是，你不能仅仅按下几个按钮，这种场景就能凭空魔术般地出现。

**** `[01:34:33]`: This is a lot of work from some highly skilled people, not only building out this particular scene, but then setting up the material layers so that you get the dirt with the ice layered on top and all the reflections working. They had to make a number of technical art decisions to make this work. If a novice who hadn&#8217;t worked very hard built that kind of scene like this, it wouldn&#8217;t look nearly as good. One of the challenges we have is to make building this kind of quality level even easier and more seamless and automatic. You&#8217;d like to just build a scene and say, &#8220;Use this material here and have this appearance come out of it.&#8221;

**Lex Fridman** `[01:35:06]`: Yeah. I mean, once you create the scene, you could do things. I remember where they said, &#8220;Can you turn off the headlights?&#8221; I forget. You could control the lighting. I mean, all of this, we should say, this is dynamic. You can change the position of the light. You can turn on the lights and off the lights. That&#8217;s incredible. This is all real time, the geometry, the lighting, the textures, all of it, real time.

> **译**：莱克斯·弗里德曼：对。我的意思是，一旦你创建好了场景，你就可以做各种事情。我记得他们当时说：“你能把车头灯关掉吗？”我记不清了。你可以控制光照。我的意思是，所有这些——我们必须说明——都是动态的。你可以改变光源的位置，可以开灯，也可以关灯。这太不可思议了。这全都是实时的，几何体、光照、纹理，全部都是实时的。

**Tim Sweeney** `[01:35:35]`: This is the power of awesome technical art, three decades of feature development. You have to give credit, also, to the 20 teraflops of graphics performance that Nvidia is delivering.

> **译**：蒂姆·斯威尼：这就是顶级技术美术的力量，也是三十年功能演进的成果。当然，这也得归功于英伟达提供的每秒 20 万亿次（20 teraflops）的图形性能。

**Lex Fridman** `[01:35:48]`: Thanks, Nvidia.

> **译**：莱克斯·弗里德曼：谢谢英伟达。

**Tim Sweeney** `[01:35:51]`: 90 megahertz to this, 90 megahertz is 90 megaflops. This is 20 teraflops. That&#8217;s a big change.

> **译**：蒂姆·斯威尼：从当年的 90 兆赫兹（90 megahertz）到现在的水平——90 兆赫兹也就是 90 兆次浮点运算（megaflops）。现在则是 20 万亿次浮点运算。这是一个巨大的改变。

**Lex Fridman** `[01:35:58]`: That&#8217;s a lot. One of the other things that they talk about in the presentation is about snow. If you&#8217;re talking about 1943 Nazi Germany in the winter, you have to create a feeling, one of which is the season, the winter, the cold, and you can have to cover everything in snow. Here shown is the ability to control how much snow covers the objects. The ability to do that for the artist is incredible, just to control how much snow is in the scene dynamically like that. That&#8217;s cool.

> **译**：莱克斯·弗里德曼：确实非常巨大。他们在演示中谈到的另一个内容是关于雪。如果你谈论的是 1943 年冬天的纳粹德国，你就必须营造出一种氛围，其中之一就是季节、冬天的寒冷，你必须把所有东西都覆盖上雪。这里展示的是控制物体被多少雪覆盖的能力。对于美术师来说，能够做到这一点简直不可思议，只需这样动态地控制场景中有多少雪。这太酷了。

**Tim Sweeney** `[01:36:40]`: Yeah.

> **译**：蒂姆·斯威尼：是的。

**Lex Fridman** `[01:36:41]`: That&#8217;s really cool.

> **译**：莱克斯·弗里德曼：这真的很酷。

**Tim Sweeney** `[01:36:41]`: It&#8217;s a cool system for material layering and a dozen pieces coming together here. You also, notice there&#8217;s fogginess and there&#8217;s some hot objects emanating fog. An artist did that, that didn&#8217;t just arise automatically.

> **译**：蒂姆·斯威尼：这是一个用于材质分层的很酷的系统，这里有十几个部分完美结合在了一起。你还会注意到，这里有雾气，还有一些散发雾气的炽热物体。这是美术师制作出来的，并不是自动生成的。

**Lex Fridman** `[01:36:54]`: That&#8217;s called material layering. An artist creates the different materials and are able to layer the scene with it.

> **译**：莱克斯·弗里德曼：这被称为材质分层。美术师创建不同的材质，并能够用它们对场景进行分层。

**Tim Sweeney** `[01:37:02]`: Yeah, layer materials on top of each other and see how much of each material should be protruding in different places with the engine handling transitions and things like that.

> **译**：蒂姆·斯威尼：对，将材质一层层叠加在一起，并观察每种材质在不同地方应该凸显出多少，同时由引擎来处理过渡等效果。

**Lex Fridman** `[01:37:10]`: That&#8217;s on top of the geometry that creates the structure of the scene and all the occlusions that have to be computed. Okay. I got to go to the other one that was just blowing my mind, which is smoke. Let me see. That. Look at that. Yeah. There&#8217;s a fire in a trash can with the smoke and the shadows, the lighting and the shadows interplaying on the smoke. This is real time.

> **译**：莱克斯·弗里德曼：这建立在构建场景结构及其所有必须计算的遮挡关系的几何体之上。好了，我得去看另一个让我大开眼界的特效，那就是烟雾。让我想想。看那个。看那个。太棒了。垃圾桶里燃起了一场火，伴随着烟雾，光影在烟雾中相互交织。这也是实时的。

**Tim Sweeney** `[01:37:48]`: Yeah, that&#8217;s all real time.

> **译**：蒂姆·斯威尼：对，全都是实时的。

**Lex Fridman** `[01:37:49]`: What the hell? How do you do that? How do you do the smoke?

> **译**：莱克斯·弗里德曼：搞什么鬼？你们是怎么做到的？这个烟雾是怎么做出来的？

**Tim Sweeney** `[01:37:55]`: Well, there&#8217;s a really powerful particle system underneath. It&#8217;s providing the technological foundations for this sort of thing, but there&#8217;s awesome artistry on top of that and an awesome physics engine powering it. It&#8217;s hard to tell exactly which piece is doing what, but you have several different particle systems there. There&#8217;s one for the fire, and then there&#8217;s another one for the smoke coming out of it. The really interesting thing happening with the smoke here is that it&#8217;s occluding light. There&#8217;s calculation of how the light should diminish as it travels through smoke. You&#8217;re seeing the lighting on the smoke being the really interesting thing. There have been a lot of attempts, but this was the first demo where I felt like this kind of smoke had really no longer looked like a video game. It looked like just a burning trash can, billowing out dark smoke. Yeah, it&#8217;s the artist&#8217;s sophistication. It&#8217;s a very, very, very large part of it.

> **译**：蒂姆·斯威尼：嗯，它的底层是一个非常强大的粒子系统，为这类效果奠定了技术基础，但在其之上还有惊人的艺术功底以及驱动它的强大物理引擎。很难准确说清到底是哪个部分在起什么作用，但那里有好几个不同的粒子系统。一个用于火焰，另一个用于从中冒出的烟雾。这里烟雾最有趣的地方在于它会遮挡光线。系统会计算光线在穿过烟雾时应该如何衰减。你会发现烟雾上的光照效果非常吸引人。过去有过很多尝试，但这第一次让我觉得这种烟雾看起来不再像电子游戏了。它看起来就像是一个真正的燃烧着的垃圾桶，滚滚涌出黑烟。没错，美术师的高超造诣在其中占了非常、非常、非常大的比重。

**Lex Fridman** `[01:38:54]`: Yeah, again, it&#8217;s the interplay between the tooling and the artists. Yeah, like that. I could watch that for a long time. There&#8217;s something magical sitting around a fire in real life and just watching the fire and the smoke. I mean, humans have been doing that for, I don&#8217;t know, hundreds of thousands of years maybe. Then that same, I was just staring at that, and I wish the people would just stop talking and I could just watch the fire infinitely. I mean, that&#8217;s immersion. That&#8217;s like I want to be in there, I want to sit around that trash can with the fire and the smoke and watch and maybe warm myself because I was also feeling cold because of the snow. You&#8217;re like, you really get immersed into the thing. I mean, it&#8217;s so beautiful. It&#8217;s true art. It&#8217;s true art. It&#8217;s just really wonderfully done.

> **译**：莱克斯·弗里德曼：对，这又一次体现了工具和美术师之间的相互作用。对，就像那样。我可以看这个看很久。现实生活中围坐在火堆旁、静静看着火焰和烟雾有一种神奇的魅力。我的意思是，人类已经这样做，我不知道，也许有几十万年了。然后我就一直盯着那个画面，真希望大家能别说话了，让我可以无限期地看这团火焰。我的意思是，这就是沉浸感。这就好比我想置身其中，我想和那个冒烟的火堆坐在一起，看着它，也许还能取暖，因为看着雪我也觉得有点冷。你会真正沉浸在那种氛围中。我的意思是，太美了。这是真正的艺术。这是真正的艺术。真的做得太棒了。

## Creating realistic humans

**** `[01:39:45]`: Okay, so I got to ask you about the humans. We talked about what&#8217;s it like to create the scenes, but creating realistic humans is really tough. Can you speak to that? How to create ultra-realistic humans? You have an actor behind this to convey emotion, show the nuances and details of the faces, and maybe this is a good opportunity to also mention metahuman creator, that&#8217;s part of Unreal Engine.

**Tim Sweeney** `[01:40:14]`: Yeah, that&#8217;s right. Humans are, by far, the hardest part of computer graphics because millions of years of evolution have given us dedicated brain systems to detect patterns in faces and infer emotions and intent because cavemen had to, when they see a stranger determine whether they were likely friendly or they might be trying to kill them.

> **译**：蒂姆·斯威尼：对，确实如此。在计算机图形学中，人类可以说是最难攻克的部分，因为数百万年的进化赋予了我们专门的脑系统，用以检测面部特征模式、推断情绪和意图——因为远古人类在遇到陌生人时，必须判断对方是友好还是可能想杀死他们。

**** `[01:40:35]`: Humans, we people in the world have extraordinarily detailed expectations of a face, and we can notice imperfections, especially perfections arising from computer graphics limitations. It becomes by far the hardest problem. The metahumans effort is part of a decades-long initiative that Vladimir Mostilovic, the most talented digital humans visionary in the world, has been working on for generations and generations of games, serving individual clients around the game industry for a while. Then joining Epic as part of the three-lateral team and leading now a worldwide effort to build all of the technologies required to make digital humans realistic.

**** `[01:41:18]`: One part is capturing humans. We&#8217;ve got really advanced dedicated hardware that puts a human in a capture sphere with dozens of cameras in them, taking high-resolution, high-frame-rate video of them as they go through a range of motions. Then capturing the human face is complicated because the nuanced detail of our faces and how all of the muscles and sinews and fat work together to give us different expressions. It&#8217;s not only about the shape of a person&#8217;s face, but it&#8217;s also about the entire range of motion that they might go through. Capturing one human requires a few hours of capture work in a dedicated environment like that. Then thousands of hours of processing work to capture a precise and real-time replicatable version of that human in the environment, and so one of the things that &#8230;

**** `[01:42:03]`: &#8230; that human in the environment. One of the things that&#8217;s done is just capturing an actor or actress in the real world and then using them in a video game. But the much more interesting thing going on is capturing thousands of humans to form a dataset whose goal is to encompass the entire range of faces in all of humanity, so going around every culture, every continent, every age and every face variety and capturing representative people so the entire range of faces is represented.

**** `[01:42:29]`: Then being able to combine and merge those together to enable recreating an arbitrary face that the system&#8217;s never seen before. One of the ideas is capture giant amounts of this high-precision data and then you use it to reconstruct a face at a consumer level, like maybe take an iPhone photo of somebody&#8217;s face and then capture a very accurate depiction of that, not by synthesizing it then and there on that device, but by combining all the known details of human faces to accurately capture the most accurate representation of that. That&#8217;s the data problem.

**** `[01:43:03]`: There&#8217;s a lot of other problems with computer graphics. There&#8217;s technology for rendering hair, which is really hard because you can&#8217;t render every, again, we know the laws of physics. It would be easy to just render every hair. It would just be a billion times too slow. You need approximations that capture the net effect of hair on rendering and on pixels without calculating every single interaction of every light with every strand of hair. That&#8217;s one part of it.

**** `[01:43:27]`: There&#8217;s detailed features for different parts of faces. There&#8217;s subsurface scattering because we think of humans as opaque, but really our skin is light travels through it. It&#8217;s not completely opaque. The way in which light travels through skin has a huge impact on our appearance. This is why there&#8217;s no way you can paint a mannequin to look realistic for a human. It&#8217;s just a solid surface and we&#8217;ll never have the sort of detail you see.

**Lex Fridman** `[01:43:52]`: We should actually just linger on that. That kind of blew my mind thinking through that. I think I heard that the oiliness of the skin creates very specific nuanced, complex reflections, and then some light is absorbed and travels through the skin and that creates, would it be fair to say micro shadows or something? It creates textures that are humanized, able to perceive and it creates the thing that we consider human, whatever that is. You have to compute both that, the reflection, how light interacts with the oiliness of the skin and how it is also absorbed in, and all of that while considering all the muscles involved in making the nuanced expression, just the subtle squinting of the eyes or the subtle formation of a smile.

> **译**：莱克斯·弗里德曼：我们其实应该在这个话题上多停留一会儿。深入思考这一点让我感到大受震撼。我听说皮肤的油腻感会产生非常具体、细腻且复杂的反射，同时一部分光线会被吸收并穿过皮肤，从而产生——把这称为微阴影之类的准确吗？它创造出了人类能够感知的人性化纹理，并构成了我们所认为的“人”（无论那到底是什么）。你既要计算反射、光线如何与皮肤的油腻感相互作用以及它如何被吸收，还要考虑到所有参与制造细腻表情的肌肉，比如眼睛微微眯起的细微动作或微笑的微妙形成。

**** `[01:44:44]`: It&#8217;s a stupid, annoying subtlety of human faces that you have to capture, the difference between a real smile and a fake smile. Man, I love human faces. I love humans in general. But the way to show the beginning of a formation of a smile that actually reveals a deep sadness, all of that. When I watch a human face, I can read that. I can see that. Again, this is the engineering and the artist. You have to have the tools that in real time can render something like that and that&#8217;s incredibly difficult. But anyway, sorry. There&#8217;s a lot of this kind of complexity in even just the lighting of a face.

**Tim Sweeney** `[01:45:23]`: That&#8217;s right. Getting faces right requires the interplay of literally dozens of different systems and aspects of computer graphics. If any one of them is wrong, your eye is completely drawn to that and you find it on the wrong side of uncanny valley. The level of perfection needed in this area is vastly, vastly higher than world rendering or grass or any of these other things. If the shadows on a work of architecture are slightly wrong, you&#8217;re pretty [inaudible 01:45:53] with it actually. Your brain doesn&#8217;t really care that much. But if anything wrong with a human, it&#8217;s totally jarring.

> **译**：正是如此。要完美呈现面部，需要几十个不同的计算机图形学系统和维度的相互配合。只要其中任何一个环节出错，你的眼睛就会立刻察觉，并落入恐怖谷效应。这一领域所需的完美程度，远比世界渲染、草地渲染或任何其他东西要高得多。如果建筑作品上的阴影稍微有点不对，你其实还能勉强接受，大脑并不会太在意。但如果人类的面部有任何不对劲的地方，就会显得极其违和。

**Lex Fridman** `[01:46:01]`: Can you speak more to the creation of digital humans with MetaHuman, both on the editor side and sort of bringing it to life side? It seems like because I&#8217;ve watched a bunch of videos, a bunch of individual developers doing it, it&#8217;s not too difficult to bring a human to life using the tooling that Unreal Engine editor provides.

> **译**：你能不能多讲讲如何利用 MetaHuman 创作数字人，包括编辑器端以及让它们栩栩如生的这一端？因为我看过不少视频，很多独立开发者都在做，使用虚幻引擎编辑器提供的工具让数字人变得生动似乎并不是太难。

**Tim Sweeney** `[01:46:24]`: There are two main tools. Compared to the old days where every face was created by hand by an artist from scratch, one is the MetaHuman creator tool for creating faces where you have a huge number of parameters you can adjust to create a unique human by adjusting all the different capabilities of them. You can then get that with MetaHuman creator into Unreal Engine. Then you can add all kinds of computer graphics features there in the engine. You could add clothing using the cloth simulation system and you can adjust the hair and all these other parameters on the thing.

> **译**：这里主要有两个工具。相比过去每个面部都需要美术师从头到尾手工制作的年代，其中一个是 MetaHuman Creator 工具，用于创建面部，你可以在其中通过调整各种不同的参数来调节出无数独特的面部。之后，你可以通过 MetaHuman Creator 将其导入虚幻引擎中，然后你可以在引擎中添加各种计算机图形学特性。比如你可以使用布料模拟系统添加服装，还可以调整头发以及其他各种参数。

**** `[01:46:59]`: Then there&#8217;s MetaHuman Animator, a tool for animating a human based on a facial capture, which can be done on a device as simple as an iPhone and transfers the captured animation to the human you want, which is not straightforward. If the actor has one face shape and the character on screen has another face shape, the translation that needs to be done from the actor to the face is actually really sophisticated and non-obvious. If you just applied it literally, then it would be completely wrong from your point of view.

**** `[01:47:27]`: Those are the main tools that people are using now. Then within the Unreal Engine, then you have a face and you can do absolutely anything you want to it. You could also, if you decide to go outside of the MetaHuman geometry pipeline, you could build your own face, like any creature of any sort, and then use the animation tools to animate it. But this is 30 years into a project that&#8217;s probably like 50 years in total to get to absolute photorealism and controllability for absolutely everything. There&#8217;s vast amounts of work still to do, and we don&#8217;t feel like we&#8217;ve solved the problem at all. We&#8217;ve just given artists a big productivity multiplier and a quality multiplier, but this is not in a state that we would say is done.

**Lex Fridman** `[01:48:07]`: Nevertheless, I&#8217;ve seen people use it really effectively. I saw it almost like plugins, maybe external services where you can get the faces to approximate the mouth movements required to speak a thing. That&#8217;s a really useful feature.

> **译**：尽管如此，我确实看到人们非常有效地使用它。我看到它几乎就像插件或某种外部服务，你可以用它让面部近似模拟说话所需的嘴唇运动。这是一个非常实用的功能。

**Tim Sweeney** `[01:48:25]`: That&#8217;s right. When you have an artist or actor in your studio and you&#8217;re recording a specific performance, you can just capture their facial motion and apply it. But if all you have is a voice recording or you&#8217;re generating a voice recording or it&#8217;s parametric or procedural or AI generated, then you need the system to translate that speech not only to movement of the mouth and lips, but also to facial expressions and the whole intent. When we&#8217;re speaking, it&#8217;s our whole face that&#8217;s active and emoting in different ways and not just a mechanical motion of the pieces.

> **译**：完全正确。当你的工作室里有美术师或演员并且在录制特定的表演时，你可以直接捕捉他们的面部动作并应用到角色上。但如果你手上只有一段录音，或者你正在生成一段录音，亦或是它是参数化、程序化或由人工智能生成的，那么你需要系统不仅将语音转化为嘴巴和嘴唇的运动，还要转化为面部表情和整体意图。当我们说话时，是我们整个面部都在积极活跃并以各种方式传达情绪，而不仅仅是各个面部组件的机械运动。

## Lumen global illumination

**Lex Fridman** `[01:48:55]`: We spoke a bit about Nanai, so the magic behind the virtual eye geometry system, but can you speak a little bit to Lumen and in general what it takes to dynamically light in all the complicated ways, the faces, the scenes that we discussed. What are some interesting things to you that made the magic of it happen?

> **译**：我们之前稍微聊了一下 Nanai（编者注：应为 Nanite），也就是虚拟化多边形几何体系统背后的魔力，但你能不能稍微聊聊 Lumen，以及总体而言，要以所有这些复杂的方式对我们讨论过面部和场景进行动态光照，到底需要付出什么？在你看来，有哪些有趣的因素促成了这种魔力的实现？

**Tim Sweeney** `[01:49:15]`: Lumen is a system for global illumination, meaning it&#8217;s supposed to calculate the interaction of light with the entire scene in a way that mimics reality. The first generation of engines that did lighting just said, &#8220;Well, the light casts light and the surfaces it hits are lit and the surfaces it doesn&#8217;t directly hit are dark, and that&#8217;s just all the techniques we have.&#8221; You&#8217;d have an area that wasn&#8217;t hit by any light being completely black.

> **译**：Lumen 是一个全局光照系统，也就是说它旨在以模拟现实的方式计算光线与整个场景的相互作用。第一代渲染引擎在处理光照时只会简单地说：“好吧，光源会发光，它照到的表面是亮的，没有直接照到的表面是暗的，这就是我们拥有的全部技术。”你会发现一个完全没有被任何光线照到的区域会变得一片漆黑。

**** `[01:49:41]`: But in reality, light bounces around the entire scene dynamically. When a light hits a red wall, then most of the blue and green light is absorbed, but the red light reflects off and now is hitting other things. If you have a red wall with a white floor, light is bouncing off of the red wall into the floor, and now the floor is being turned red. The entire bouncing of light around the scene through multiple bounces is the critical challenge to solve here.

**** `[01:50:09]`: Again, laws of physics are known and so the complete solution to this, it was written down in the 1950s, I think. The real magic here in Lumen is this system that Daniel Wright developed over the course of many years based on ideas formed over a longer period of time to calculate the way lighting bounces around at different scales ranging from the scale of miles or kilometers down to the scale of pixels and millimeters. To not only calculate at each level, but integrate it seamlessly at each level to give the appearance of completely seamless and accurate lighting. Previous techniques were highly specialized and artists had to make a decision for each light about exactly what it did. The goal, and a lot of the practice with it right now is you build a scene, you place lights in it, and it just works to make it that much easier.

**Lex Fridman** `[01:51:02]`: I mean, we&#8217;re watching, I&#8217;d recommend people go to this blog post, look at that. It&#8217;s a dynamically, we should say that so there&#8217;s the indoors and the outdoors, and to be able to dynamically compute the impact of outdoor light, just look at that. Look at how gorgeous that is. It&#8217;s just the lighting like look, we&#8217;re looking now at an image of a cave. External light lighting the intricate complexity of the insides of a cave. Look at that.

> **译**：我的意思是，我们现在正在观看——我建议大家去看这篇博客文章，亲眼瞧瞧。这是一个动态的……我们应该指出这一点，这里有室内和室外，为了能够动态计算室外光的影响，你们只要看一眼就知道了。看看它是多么的华丽。这就是光照效果，看，我们现在看到的是一个洞穴的画面。外部的光线照亮了洞穴内部错综复杂的复杂结构。看那个。

**Tim Sweeney** `[01:51:31]`: Light in the real world goes through a lot of bounces and the effects of it are very subtle, but when they&#8217;re not there, you miss them. Often a person can&#8217;t point out why a scene is wrong, but they know it looks wrong, and it&#8217;s the lack of the subtle lighting cues that we&#8217;re seeing here.

> **译**：现实世界中的光线会经过多次反弹，其效果非常微妙，但当它们不存在时，你就会有所缺失。通常人们可能说不出为什么一个场景看起来不对劲，但他们就是知道它看起来不对，这就是我们在这里看到的那些微妙光照线索的缺失。

**Lex Fridman** `[01:51:46]`: For great, because we mentioned for great video games, but also for great films, lighting can make a film, and we&#8217;re just looking at sort of a very dramatic lighting of a scene. I can imagine stepping into the scene. It&#8217;s exciting, it&#8217;s terrifying, and all of that has to do with light, the interplay between light and darkness. It&#8217;s incredible. It&#8217;s really, truly, truly incredible. Light is everything. Then to put the power of the tooling in the hands of an artist, that is really special.

> **译**：太棒了，因为我们刚才提到这不仅对优秀的游戏至关重要，对优秀的电影同样如此，光照可以成就一部电影，而我们现在看到的正是一种非常戏剧化的场景光照。我能想象自己踏入这个场景中的情景。它令人兴奋，又让人感到敬畏，这一切都与光、光与暗之间的相互作用息息相关。这太不可思议了。真的、真的、真的很不可思议。光就是一切。然后把这些强大的工具交到美术师手中，这确实非常特别。

**Tim Sweeney** `[01:52:16]`: The industry has gone through a massive evolution and there&#8217;s so many supporting systems to make this awesome, and always artists.

> **译**：整个行业已经经历了巨大的演变，有这么多的支撑系统让这一切变得如此精彩，而这一切的背后永远离不开美术师。

**Lex Fridman** `[01:52:25]`: We&#8217;re looking at reflections on smooth surfaces. Oh boy. Oh boy, look at how gorgeous that is.

> **译**：我们现在看到的是光滑表面上的反射。天哪。天哪，看看这有多华丽。

**Tim Sweeney** `[01:52:35]`: That&#8217;s right.

> **译**：正是如此。

**Lex Fridman** `[01:52:36]`: Wow.

> **译**：哇。

**Tim Sweeney** `[01:52:36]`: You have to appreciate the algorithms are doing quite a lot here. You can have a scene with a huge number of not just lights, but also bright objects that reflect light off of them. Every one of those has to be captured in the reflections in order for it to be realistic. You can&#8217;t calculate every photon in the scene. You need really detailed approximations, and that&#8217;s the field of computer graphics. It&#8217;s about increasingly effective approximations of the laws of physics, which are just totally intractable.

> **译**：你必须承认，这里的算法确实发挥了非常巨大的作用。在一个场景中，你不仅有大量的光源，还有大量能够反射光线的明亮物体。为了达到逼真的效果，每一个这样的细节都必须在反射中被捕捉到。你不可能去计算场景中的每一个光子。你需要非常详细的近似计算，而这就是计算机图形学领域的范畴。它关乎对完全无法直接精确计算的物理定律进行越来越高效的近似。

**Lex Fridman** `[01:53:04]`: But the result of that graphics is a feeling, is an experience by the viewer. It&#8217;s just to me as a fan of, well, let&#8217;s say beauty in the world, it&#8217;s exciting that we can create that synthetically, artificially, via graphics. That just, it blows wide open the possibilities of storytelling.

> **译**：但这种图形学技术带来的结果是一种情感，是观众的一种体验。作为一个……嗯，可以说是对世间美丽事物充满喜爱的人，我感到非常兴奋的是，我们可以通过图形学、以合成和人工的方式创造出这种美。这彻底打开了叙事可能性的广阔大门。

## Movies

**** `[01:53:25]`: Outside of video games, a lot of people are using Unreal Engine for movies, for films, and big congrats. I saw War is Over, a short film that was made with Unreal Engine, won an Oscar. You can add that to the resume. That&#8217;s huge, an Oscar-winning film made with Unreal Engine. What do you see as the future of the use of Unreal Engine in creating stories in the film industry?

**Tim Sweeney** `[01:53:57]`: Increasing capabilities and productivity. The limiting factor in every one of these businesses is cost, and the more the engine can make their jobs easier, the more power that brings them. One of the big revolutions we&#8217;ve seen in Hollywood is the moving away from doing computer graphics integration into a human scene with green screens to moving to these large LED wall panels where they&#8217;re displaying real-time computer graphics powered by the Unreal Engine. That&#8217;s a massive improvement in quality.

> **译**：不断提升的能力和生产力。每一个这类业务中的限制因素都是成本，引擎越能让他们的工作变得轻松，带给他们的赋能就越大。我们在好莱坞看到的重大变革之一，就是告别了在绿幕辅助下将计算机图形学集成到真人场景中的做法，转而采用这些大型 LED 墙面板，在上面显示由虚幻引擎驱动的实时计算机图形学。这是一个画质上的巨大飞跃。

**** `[01:54:29]`: You can recognize the old green screen movies because the lighting on the characters is just wrong. As much as they try to fix it up, it never really works. But when you&#8217;re filming in front of an LED panel with LED light emitters in front of you as well, the actor not only picks up all of the lighting from the actual natural scene that they&#8217;re supposed to appear in the movie, but they also can look around and see it, and they&#8217;re aware of exactly what set they&#8217;re acting in, and just the overall end result is that much higher. It&#8217;s as much because the actors are able to do their jobs better seeing the scene they&#8217;re in because the technology is enabling a better lighting calculation and a better interplay of virtual light and real-world light to make the end result awesome.

**Lex Fridman** `[01:55:09]`: There&#8217;s a lot of excitement around generative AI. What do you think is the future of the interplay between what a human artist creates and what an AI system can create in Unreal Engine?

> **译**：外界对生成式人工智能有很多的狂热与兴奋。你认为人类美术师创作的内容与人工智能系统在虚幻引擎中创作的内容之间，未来的相互交织会是怎样的？

**Tim Sweeney** `[01:55:23]`: I think a lot of people in the industry are overly optimistic about the rate of progress of AI for video and other things like that. The real problem is consistency, like spurting out an image is really high quality, but with video over the course of seeing all the AI approaches have consistency issues going from one place to another. I don&#8217;t think that those will just be remedied easily. Fundamentally, AI just doesn&#8217;t have anything resembling an understanding of the entire scene they&#8217;re in, the entire arc of the movie or plot they&#8217;re in and the entirety of the world around them and how it might affect the scene. Whereas game engines have that exactly where they need to be. I think what we&#8217;re going to see in the space of world-class high-quality productions isn&#8217;t just everybody moves to AI and a large part of the human creatives contributing to that are obsolete. I think what we&#8217;re going to see is AI becoming a multiplying force on the power of human creatives, making them able to create better stuff more quickly and with higher quality end results.

> **译**：蒂姆·斯威尼：我认为行业里很多人对视频等领域人工智能的发展速度过于乐观。真正的问题在于一致性，比如生成单张图片时质量很高，但在观看整个视频的过程中，你会发现所有人工智能方法在场景过渡时都存在一致性问题。我不认为这些问题能轻易得到解决。根本上说，人工智能对它们所处的整个场景、所处的整个电影或剧情发展脉络以及周围整个世界及其对场景的影响，完全没有类似人类那样的理解。而游戏引擎恰好在需要的地方具备这种能力。我认为，在世界级的高质量制作领域，我们不会看到所有人仅仅转向人工智能，而大量人类创作者因此被淘汰；相反，我们会看到人工智能成为人类创作者能力的倍增器，使他们能够更快速地创作出更好、最终质量更高的成果。

**** `[01:56:28]`: I think unlike the fields of generative 2D art and generative text, I think the future of AI is much more complex and nuanced. I think your interview with Mark Zuckerberg conducted in VR was a really good first example of this. You did this VR discussion. It was capturing your faces and then rendering a completely 3D computer graphics model of your faces. Then the end result was patched up by an AI image enhancer that was able to add an awful lot of the missing subtleties that are lost by normal computer graphics rendering. That&#8217;s the first step.

**** `[01:57:05]`: You can imagine the output of Unreal Engine being enhanced by an AI pixel shading post processor is one thing. You can imagine creation of objects being enhanced, especially mashing up high quality objects that have already been created, like Epic&#8217;s Quixel team went around the world and scanned tens of thousands of real world objects at extremely high levels of quality. They have everything from rocks to trees to archeological finds and so on, all captured there. We have an awesome library of them on the fab content site. What&#8217;s missing is the ability to create arbitrary amounts of new content. I think using data like that and AI to create completely new trees that meet your specification from all of the knowledge that has built up of high quality scan trees, it&#8217;s going to be a really valuable thing.

**** `[01:57:55]`: But I don&#8217;t see this reducing the need for people or the role of people. Rather, I think it actually is probably an enhancer on that. I can&#8217;t help but think when I go on Amazon and Netflix to watch a movie there&#8217;s an awful lot of linear content and most of it isn&#8217;t very good because of the limitations of the media and the budgets and of other things. If we can use AI as an enhancer on that, then everybody&#8217;s going to have even more opportunity than they have now. Every single technological revolution has changed the way that people work, but it&#8217;s ultimately created more opportunity for people. The pundits predicting that this might be the last, but I think just the opposite. I&#8217;m an optimist on this and an optimist that it&#8217;s going to create opportunity for everyone.

**Lex Fridman** `[01:58:40]`: Do you think it will be possible to generate, so use generative AI to create dynamic objects, like you mentioned trees, in the Unreal Engine world to create meshes and textures and empower the creator to create faster, use meta knobs like hyperparameters versus very nuanced, where you can control much faster the look of a face, the look of a tree, all that kind of stuff?

> **译**：莱克斯·弗里德曼：你认为是否有可能利用生成式人工智能，在虚幻引擎世界中创建动态对象（比如你提到的树木），来生成网格和纹理，赋能创作者以更快的速度创作，并使用超参数等元旋钮而非极其繁琐的调节方式，从而极其迅速地控制一张脸、一棵树乃至各种事物的外观？

**Tim Sweeney** `[01:59:10]`: I think that&#8217;s the central challenge of the next decade of game engines and AI for content creation of all sorts, because you have two very different models to the world that are emerging. There&#8217;s the scene graph, the technical term we use to describe the set of all of the objects in the world in a 3D world maintained by Unreal Engine or another engine. In the videos you saw, it&#8217;s the rocks and the trees and the snow and the bridge and the people and all of these things. Each one has enormous amounts of data attached to it. Some are like texture maps, some are sound files, some are animation files and enormous amounts of detail all stored there in that procedural and in this precise computer graphics representation that enables rendering it from any perspective with any settings and so on. It&#8217;s a completely general system that has complete context about the state of the world at any point. You can always precisely reproduce it. If you play the same scene 10 times in a row, it&#8217;s always the same. It&#8217;s never randomly changing. You&#8217;re like, &#8220;Oh no, why did this character&#8217;s face change midstream?&#8221;

> **译**：蒂姆·斯威尼：我认为这是未来十年游戏引擎和各类内容创作人工智能的核心挑战，因为目前正在涌现出两种截然不同的世界模型。一种是场景图，这是我们用来描述3D世界中所有对象集合的技术术语，由虚幻引擎或其他引擎维护。在你看到的视频中，它包括岩石、树木、雪、桥梁、人物以及所有这些元素。每个元素都附带大量数据，有些是纹理贴图，有些是声音文件，有些是动画文件，所有这些海量细节都存储在这种程序化且精确的计算机图形表示中，从而能够从任何视角、采用任何设置等进行渲染。这是一个完全通用的系统，在任何时候都拥有关于世界状态的完整上下文。你总是可以精准地重现它。如果你连续播放同一个场景十次，结果总是完全相同的，绝不会随机改变。你不会发出这样的感叹：“天哪，为什么这个角色的脸在播放途中变了？”

**** `[02:00:14]`: But it&#8217;s also rather limited because you have to build everything manually. That&#8217;s costly and it&#8217;s time-consuming. It requires expertise. Then you have this other model of the world, which is what AI sees or thinks. If we could peer into what&#8217;s really happening in its parameters, there&#8217;s something like the mushy connections of neurons in a brain. It has a vast amount of knowledge about the world and about graphics and about images and about people and about everything else. It&#8217;s stored in a human incomprehensible form, but it can be extracted through queries like asking it to produce an image from a prompt or a video from a prompt or whatever.

**** `[02:00:50]`: But the huge problem with that is it&#8217;s very mushy data. We don&#8217;t know how to give it a command that will give us a precise result. If it produces one image one time and we change our prompt slightly, it might produce something completely different. We are unable to art-direct it. It&#8217;s this completely untamed tool. I think when we figure out more and more ways to merge these and connect these two together, you can imagine AI enhancing the process of content creation in a traditional scene representation. You can imagine the scene representation being shared with the AI so the AI not only sees a prompt, but also here&#8217;s a list of all of the objects in the world and the characteristics and so on. It can learn more about how those objects should move and interact.

**** `[02:01:35]`: If you get a constant feedback cycle going back and forth between an engine and AI, then I think you can get the best of both worlds, stable scenes, but also the higher productivity of being able to get content out and the ability to select specific parts of it and art-direct those and to have those art-direction stick and be recognized as part of this permanent scene representation.

**Lex Fridman** `[02:01:57]`: I can&#8217;t wait until AI can operate not in the space of pixels, but in the space of scene graphs, creating objects in the scene graph, whether it&#8217;s like you mentioned, audio or any of the things that you mentioned about that empower the creator. That&#8217;s a super exciting future. I wonder if you could speak to a fear that people have on this topic of artists, engineers are losing their jobs, being replaced by AI. Are there words of hope that you could offer them?

> **译**：莱克斯·弗里德曼：我迫不及待地想看到人工智能不再操作像素空间，而是操作场景图空间，在场景图中创建各种对象——无论是你提到的音频，还是你所说的赋能创作者的种种功能。那将是一个极其令人兴奋的未来。我想知道，你如何看待人们针对这个话题产生的一种恐惧，即艺术家和工程师会失业、被人工智能取代？你能为他们提供一些充满希望的话语吗？

**Tim Sweeney** `[02:02:32]`: This is certainly the most extreme example of it because AI is just so far ahead of prior technologies, but similar fears were had in every other industry. There&#8217;s a fear that digital music synthesis would obsolete musicians. There was a very brief period of time in which songs with digital music instruments, like the early Minimoogs and Yamaha synthesizers weren&#8217;t allowed to win certain music industry awards because they weren&#8217;t considered real music. Then over time, the people were educated and realized these are just instruments people are playing and they&#8217;re controlling them the same way they did before. There are similar questions about is computer art built in Photoshop really art, or is it just goofy computer stuff? I think nowadays digital artists have gained respect. I think if you look at just the tools that have existed in Photoshop, some of them are pretty sophisticated and nowadays they have AI features. But I think AI is ultimately going to be another tool in the artist&#8217;s tool set.

> **译**：蒂姆·斯威尼：这当然是其中最极端的例子，因为人工智能比以往的技术领先太多，但各行各业其实都曾有过类似的恐惧。曾有人担心数字音乐合成会淘汰音乐家。在一段非常短暂的时间里，使用数字乐器（如早期的Minimoogs和雅马哈合成器）创作的歌曲不被允许赢得某些音乐界奖项，因为它们不被认为是真正的音乐。但随着时间推移，人们逐渐受到教育，认识到这些不过是人们演奏的乐器，他们和过去一样在对其进行控制。关于用Photoshop创作的电脑艺术究竟算不算真正的艺术，还是只是无聊的电脑把戏，也曾有过类似的疑问。我认为如今数字艺术家已经赢得了尊重。如果你看看Photoshop中现有的各种工具，其中一些相当复杂，而且如今它们也具备了人工智能功能。但我认为，人工智能最终只会成为艺术家工具箱中的又一个工具。

**** `[02:03:33]`: I think it&#8217;s going to become a more powerful directable and human serving tool in the future. I think a lot of the alienation comes from the prompt either being immensely powerful at giving you an entire creation, but then being completely unwilling to let you control the nuances of it. That feels alienating. You give it an image, but you&#8217;re like, replace the image of this part of it with this thing or make that object green and it just, it can&#8217;t do it. Often it can&#8217;t be convinced with any number of words in the prompt. That makes it feel like the computer is taking control away from us, humans and artists, and is refusing to do what we want and has its own opinions. It feels like a competitor.

**** `[02:04:14]`: I think when we have much, much, much more nuanced control of it and artists can join and just like let&#8217;s enhance this object, do this, do that, do that, it&#8217;ll feel like some of the tools that exist in Photoshop, which are in some ways compared to a paintbrush or superpowers already. AI will come to feel like that too, and will increasingly serve creators creating and enhancing a work in a way that feels just a natural extension of their own bodies and minds.

**Lex Fridman** `[02:04:40]`: Of course, there is a real human pain to layoffs and there&#8217;s a hype around AI and then companies might try to implement AI systems, and in so doing, layoff a bunch of folks and the pain that those folks feel is real. I think there&#8217;s always going to be pain with these kinds of transformation that&#8217;s happening and it&#8217;s a terrible pain. Pain in general in the human experience is terrible.

> **译**：莱克斯·弗里德曼：当然，裁员给人类带来的痛苦是真实的，市场上也存在围绕人工智能的炒作，企业可能会试图部署人工智能系统，并在这一过程中裁掉大批员工，这些员工所感受到的痛苦是真切的。我认为，伴随着这种正在发生的变革，总会产生痛苦，而且这是一种可怕的痛苦。总体而言，人类体验中的痛苦是可怕的。

**** `[02:05:08]`: But I think I&#8217;m personally excited by the human AI collaboration as you&#8217;ve described in this whole process. I think if you just keep being open to using the tools, constantly trying the cutting edge tools, how they can make you more productive, how can they empower you as a creator, as an artist, or as an engineer, I think you&#8217;re going to just keep winning.

**Tim Sweeney** `[02:05:32]`: There&#8217;s a lot of complicated trends underway. It can be hard to break them down and distinguish them. I think a lot of people like the theories that get the biggest traction on social media often don&#8217;t capture the real underlying motive forces at play there. But I think AI involved in code production will probably create a net benefit for the need for humanity to be involved in coding. It may change parts of jobs. I don&#8217;t think it&#8217;s going to obsolete anybody who&#8217;s willing to learn new ways of doing things. It&#8217;s always been this way.

> **译**：蒂姆·斯威尼：当下正在发生许多复杂的趋势。要把它们剖析清楚并加以区分并不容易。我认为，许多人在社交媒体上获得最多关注的那些理论，往往并没有抓住其中真正的底层驱动力。但我认为，参与代码生成的人工智能可能会为人类对编程参与的需求带来净收益。它可能会改变工作的某些部分，但我认为它不会淘汰任何愿意学习新做事方法的人。情况一直都是如此。

**** `[02:06:05]`: I think that there&#8217;s also a lot of over hype in AI. AI is really great at spewing out code that does something that a million GitHub repositories already do because it&#8217;s learned the underlying pattern. It&#8217;s notoriously hard to get to do something new that hasn&#8217;t been done before, especially when it&#8217;s a complex task. The bigger amount of code you ask AI for, the more it leaves you with just a mess of code that sort of works. Then that&#8217;s the problem with code, it like 99% works, but the 1%, it might be harder to get to 100% with AI than with hand coding. Everybody who&#8217;s looking at this topic should actually try using the coding assistants on hard problems and see how they do there.

**Lex Fridman** `[02:06:43]`: I think for me personally, it makes it more fun and faster to generate boiler play code so I can focus on the harder decisions, harder big picture decisions and harder innovative decisions and all that kind of stuff, and just makes programming more fun for me because I feel less lonely. Even when it gives the wrong code, I get like, &#8220;Oh, okay, well that&#8217;s a way to do it. That&#8217;s interesting.&#8221; Then you could talk to it. Maybe that shows something about the programming experience that it is in part sometimes a bit lonely.

> **译**：莱克斯·弗里德曼：就我个人而言，这让生成样板代码变得更有趣、更快捷，从而让我能够专注于更困难的决策、更困难的大局决策以及更困难的创新决策等，这让编程对我来说变得更有趣，因为我感觉不再那么孤单。哪怕它给出的代码是错的，我也会觉得：“哦，好吧，这也是一种实现方式，挺有意思的。”然后你可以跟它对话。也许这恰恰说明了编程体验的某些特质，即它有时确实有些孤独。

**Tim Sweeney** `[02:07:20]`: The topic of boilerplate code is an interesting one because the mere existence of boilerplate code is a failure of programming language and of the idea of creating software modules. You ask AI to create a sorting function, great. Now you have another sorting function that might be buggy alongside the million others that different people have written. It would be better to have a sorting function that&#8217;s been written and tested and optimized and everybody relies on it. More modular software I think will actually reduce the opportunity of AI because people doing programming work will largely be solving unique problems. They&#8217;re actually hard problems in themselves and not just connecting other widgets.

> **译**：蒂姆·斯威尼：关于样板代码的话题非常有趣，因为样板代码的单纯存在本身就是编程语言以及创建软件模块这一理念的失败。你让人工智能去创建一个排序函数，很好。现在你身边又多了一个可能带有bug的排序函数，而不同的人已经写了一百万个这样的函数。更好的做法是拥有一个已经编写、测试、优化好且所有人都依赖的排序函数。我认为，更加模块化的软件实际上会减少人工智能的用武之地，因为从事编程工作的人将主要去解决独特的问题。这些问题本身确实很困难，而不仅仅是连接其他的微件。

## Simulating reality

**Lex Fridman** `[02:07:59]`: I think as in many cases, AI will just help improve the human systems by shining a mirror to ourselves. I have to apologize for the pothead question ahead of time, but you&#8217;ve been, let&#8217;s talk about the metaverse broadly. You&#8217;ve been a big proponent of the idea of the metaverse. We&#8217;ll talk more specifically what that means today, but we&#8217;ve been talking about simulating reality better and better and better. The pothead question is what does it take to simulate reality to the level we see around us today? How far away from that are we to simulate this ultra-realistic, immersive fun reality that earth is? What does it take?

> **译**：莱克斯·弗里德曼：我想和很多情况一样，人工智能将通过为我们提供一面镜子，来帮助改进人类系统。我得先为这个有些异想天开的问题道个歉，但我们来广义地谈谈元宇宙。你一直是元宇宙理念的坚定倡导者。我们稍后会更具体地探讨这意味着什么，但我们一直在讨论如何把现实模拟得越来越逼真。这个异想天开的问题是：要将现实模拟到我们今天周围所见的那种水平，需要具备什么条件？我们距离模拟地球这种超现实、沉浸式、充满乐趣的现实还有多远？这需要什么条件？

**Tim Sweeney** `[02:08:45]`: We&#8217;re going to get shockingly close over the coming years, certainly less than 20 years. If you look at the progress, what areas where we have achieved total photorealism and what areas where we fall short, we&#8217;re getting very close in all non-human interactions you see in the world walking through a jungle or a city, all the lighting, it&#8217;s very close, and that might be just a few years away. But then all of the problems that involve humans, human dialogue and intent have a much, much, much higher bar that they need to meet to satisfy our brains and convince us that they&#8217;re realistic or real. I think that&#8217;s going to be the primary challenge of graphics development and simulation development over the coming decade.

> **译**：Tim Sweeney：在接下来的几年里，我们将会以惊人的速度接近这一目标，肯定不到 20 年。如果你看看技术进展、我们在哪些领域实现了完全的光线真实感、又在哪些领域有所欠缺，就会发现：在世上所有非人类的交互中——比如走过一片丛林或是一座城市，所有的光照效果——我们都已经非常接近了，这或许只需短短几年就能实现。但随后，所有涉及人类、人类对话以及人类意图的问题，都需要跨越一个极高、极高、极高的门槛，才能满足我们大脑的需求，并说服我们它们是逼真的或真实的。我认为这将是未来十年图形学开发和模拟开发面临的首要挑战。

**Lex Fridman** `[02:09:27]`: The realistic humans, that&#8217;s going to be the bottom line. Visual and behavior too, so everything?

> **译**：Lex Fridman：逼真的人类，这才是根本所在。视觉和行为也一样，所以是方方面面？

**Tim Sweeney** `[02:09:35]`: Yeah, I was asked about this about 10 years ago, and I said that even if you gave us an infinite amount of computing power, we couldn&#8217;t simulate realistic humans because we simply don&#8217;t have the algorithms. We have no idea how to simulate human intelligence. That was absolutely the case then, but it&#8217;s not really true anymore. What we&#8217;re seeing with generative text AI is not only at a level that you could say that it&#8217;s actually doing a pretty good job of simulating a human, at least humans at the text level, not at the emotional level yet, but at least at the level of words spoken and find more and more ways of training on more and more scenarios that you might have a very, very compelling human simulation going on in the next five years even. I&#8217;m not saying it&#8217;s a good idea, but I think the arc of the technology is inextricably heading in that way, and it&#8217;s heading at a shocking rate.

> **译**：Tim Sweeney：是的，大约 10 年前有人问过我这个问题，当时我说：即便你给我们提供无限的算力，我们也无法模拟出逼真的人类，因为我们根本没有相应的算法。我们完全不知道该如何模拟人类智能。当时确实如此，但现在情况已经大不一样了。我们从生成式文本 AI 身上看到的不仅仅是——你可以说它在模拟人类方面其实做得相当不错，至少在文本层面是如此，虽然在情感层面还不行，但至少在所说的话语层面上，它正在寻找越来越多的方法，通过越来越多的场景来进行训练。甚至在未来五年内，你就有可能获得一个非常、非常有说服力的人类模拟。我并不是说这是一个好主意，但我认为这项技术的发展轨迹正不可避免地朝着这个方向前进，而且正以令人震惊的速度推进。

**Lex Fridman** `[02:10:27]`: We don&#8217;t say this enough, but the current state of LLMs, I mean if you put Alan Turing in conversation with chat GPT, I mean it really passes the Turing test, like almost definitively passes the Turing test. Of course, we keep raising the bar. Well, the Turing test is not a real test, it&#8217;s not a useful test, whatever. We just keep raising the bar for AI where it&#8217;s always going to be lesser than. But you have increasingly ultra-realistic faces and bodies combined with increasingly moving and powerful full of emotion, speech, text.

> **译**：Lex Fridman：我们对此的讨论还不够多，但就 LLM 的当前现状而言——我是说，如果你让阿兰·图灵与 ChatGPT 对话，它真的通过了图灵测试，几乎可以说是绝对通过了图灵测试。当然，我们一直在不断提高门槛。好吧，图灵测试并不是一个真正的测试，也不是一个有用的测试，随便怎么说吧。我们只是不断提高对 AI 的要求，让它永远处于被贬低的一方。但你拥有的是日益超现实的面孔和身体，与日益生动、强大且充满情感的语音和文本相结合。

**** `[02:11:09]`: I work with this amazing company called Level Labs that does text-to-speech well. There&#8217;s companies that specialize in bringing text to life. That&#8217;s going to increase different companies to do that very well. Then all of a sudden you have this synthetically created scene where a human is speaking and you&#8217;re moved to the point of tears because of the scene, beautifully lit face in the full darkness, the emotion, the drama of the scene. I think so you&#8217;re saying five, 10 years, maybe 20?

**Tim Sweeney** `[02:11:42]`: Yeah, absolutely. We&#8217;ll definitely see it in our lifetimes.

> **译**：Tim Sweeney：是的，完全如此。我们绝对会在有生之年看到这一点。

**Lex Fridman** `[02:11:46]`: Increasing the level of potheadness in my question. Do you think we might live in a simulation? If we do or don&#8217;t, how hard would it be to build such a simulation where we&#8217;re fully convinced we&#8217;re in it?

> **译**：Lex Fridman：我的问题里包含的科幻色彩越来越浓了。你认为我们有可能生活在模拟世界中吗？无论我们是否身处其中，要构建这样一个让我们深信不疑的模拟世界，究竟有多难？

**Tim Sweeney** `[02:12:03]`: Well, I don&#8217;t think that these questions are necessarily unanswerable. I think I&#8217;d like to see more actual effort to ascertain what is the underlying mechanism of the universe. I don&#8217;t think we&#8217;re here for no reason at all. I think the world&#8217;s a pretty cool place, and the fact that we can exist and know the laws of physics and especially the standard model of physics and all of the parameters that lead to these atoms and life evolving in the presence of thermodynamic gradients, that&#8217;s really cool. I think it&#8217;s a worthy field to study more about that holistically.

> **译**：Tim Sweeney：嗯，我不认为这些问题必然是无法回答的。我觉得我更希望看到更多的实际努力去探究宇宙的底层机制究竟是什么。我不认为我们来到这里是毫无理由的。我认为世界是一个非常酷的地方，我们能够存在并了解物理定律——尤其是标准物理模型，以及所有促使这些原子和生命在热力学梯度下演化的参数——这真的很酷。我认为，从整体上深入研究这些内容是一个非常有价值的领域。

**** `[02:12:37]`: I don&#8217;t know. The question of are we living in a simulation ourselves always boils down to, well, if we are living in a simulation, what are they living in? Because at some point there has to be some base reality. One of the philosophical theories that was put forth seriously was that there&#8217;s no physical reality. If you have a system of equations such as the laws of physics, then all possible evolutions of dynamical systems under those equations kind of have a physical reality. We just are kind of a manifestation of laws of math rather than needing an actual universe around us. I don&#8217;t know. I like dabbling in that philosophy. As we get AI becoming smarter and smarter and we get closer and closer to really capturing the full laws of physics, these questions become quite a lot more compelling.

**Lex Fridman** `[02:13:23]`: You start to think if we&#8217;re not living in a simulation, what are the things about this reality that are not simulatable? What are the big mysteries around us? It feels like the physics is simulatable. It feels like a lot of the incredible stuff that we talked about, while super nice, seems simulatable. But then there&#8217;s the flame of consciousness, the feeling of it, whatever that is that lights up in our eyes as humans. Maybe that&#8217;s not simulated. Maybe that is the thing. Maybe that&#8217;s a thread that connects to the explanation of the mechanism, as you said, of the universe that&#8217;s really important to understand and we&#8217;re completely clueless about that mechanism. I mean, a lot of the religious texts sneak up on what that mechanism is, but we&#8217;re still mostly clueless. We only have these leaps of faith and believe in what that mechanism might be.

> **译**：Lex Fridman：你开始思考，如果我们不是生活在模拟中，那么这个现实中究竟有哪些东西是无法被模拟的？我们周围有哪些巨大的谜团？感觉物理学是可以被模拟的。感觉我们讨论过的许多不可思议的事情，虽然非常美好，但也似乎是可以被模拟的。但随后便有了意识之火，那种感觉——无论它是什么——在我们人类的眼中闪烁。也许那不是模拟出来的。也许那才是关键所在。也许那就是一条将我们连接到对宇宙机制（正如你所说的那样）的解释的线索，理解这一点真的非常重要，而我们对这种机制却完全一无所知。我是说，许多宗教文本都在隐约探讨这种机制究竟是什么，但我们大多仍然毫无头绪。我们只有这些信仰的飞跃，去相信这种机制可能是什么。

**Tim Sweeney** `[02:14:16]`: The whole idea of nested simulations, perhaps given sufficiently advanced technology is kind of mooted such that if you wanted to simulate another reality, you&#8217;re kind of just actually creating the reality. You&#8217;re doing quantum mechanical operations that would produce the same result anyway, and you&#8217;re running them at full performance. It&#8217;s not really a nested simulation, it&#8217;s just another thing that&#8217;s happening in the universe. That would be interesting.

> **译**：Tim Sweeney：嵌套模拟的整个概念，或许在拥有足够先进的技术时就成了一个伪命题——如果你想模拟另一个现实，你其实就是在创造那个现实。你所做的量子力学操作无论如何都会产生相同的结果，而且你是以全性能在运行它们。这其实并不是什么嵌套模拟，它只是宇宙中正在发生的另一件实实在在的事情。这就很有意思了。

**** `[02:14:44]`: But I think it&#8217;s ultimately a theological question. Because it&#8217;s no longer cool to deal with theology as part of science, there&#8217;s not been much work on that. You can&#8217;t publish results on those topics in a respected physics journal. I think that it&#8217;s kind of been set aside. But it&#8217;s interesting to note that the laws of quantum mechanics themselves have a place for God or souls or whatever external source of input you might want to attach to such a thing and that there&#8217;s this idea of quantum waves function collapse, that when we look at a quantum system evolving in perfect superposition of many possibilities and you go to observe it, you actually just see a specific possibility in the multi-slit experiment. The light ultimately ends up being observed going through one slit or the other. That&#8217;s a place where there&#8217;s this random number of being injected into everything around us, trillions of trillions of trillions of times per second, and everything we&#8217;re observing. If you want to attach some external input, well there&#8217;s a place.

**Lex Fridman** `[02:15:46]`: It could be seriously accessible to the rigors of science, but we just know so little there.

> **译**：Lex Fridman：这完全可以经受科学严谨性的检验，但我们在那方面的了解实在太少了。

**Tim Sweeney** `[02:15:52]`: It&#8217;s funny. In that area, we know nothing more than cavemen knew whatsoever. We know the laws of quantum mechanics and we have computers that may be soon more advanced than we are.

> **译**：Tim Sweeney：这很有趣。在这个领域，我们的了解甚至比当年的山顶洞人还要少。我们掌握了量子力学定律，并且我们拥有的计算机可能很快就会比我们还要先进。

**** `[02:16:03]`: Computers that may be soon more advanced than we are, but we just don&#8217;t have any answers to the fundamental questions about life, the universe, and everything.

**Lex Fridman** `[02:16:13]`: Do you think, sort of more practically, do you think we&#8217;ll create video games, video game worlds of the metaverse variety in which humans will want to stay? So I mean, to me, this kind of discussion of a simulated reality, the real test of immersion is not wanting to go back to the real world. As a perfectly healthy, excited, normal human being, choosing to stay in that world, how hard is that, do you think?

> **译**：Lex Fridman：从更实际的角度来看，你认为我们会创造出元宇宙级别的电子游戏世界吗？人类会愿意在其中留连忘返？也就是说，在我看来，这种关于模拟现实的讨论，沉浸感的真正考验在于不愿意回到现实世界中去。作为一个完全健康、充满激情、正常的普通人，选择留在那样的世界里，你觉得这有多难？

**Tim Sweeney** `[02:16:48]`: Well, I think the technology is coming and then there&#8217;s a human question of should we go that far?

> **译**：Tim Sweeney：嗯，我认为技术正在到来，接下来则是人类层面的问题：我们应该走得那么远吗？

**Lex Fridman** `[02:16:54]`: Should we? Yeah.

> **译**：Lex Fridman：我们应该吗？是的。

**Tim Sweeney** `[02:16:56]`: Yeah, certainly as a game developer ourselves, Epic doesn&#8217;t aspire to that. We make fun games.

> **译**：Tim Sweeney：是的，当然作为游戏开发商本身，Epic 并没有那样的野心。我们制作有趣的游戏。

**Lex Fridman** `[02:17:01]`: Yeah.

> **译**：Lex Fridman：对。

**Tim Sweeney** `[02:17:01]`: And the ultimate manifestation that we found is fun games that people play together to have fun in between work and the other things in their real lives. But as the simulations get more and more realistic and the capabilities become more and more real, I think we have to ask ourselves some hard questions about how should humanity operate in that space? What are the limits that we should go to and what are the limits we should set?

> **译**：Tim Sweeney：我们所发现的终极表现形式，就是人们在工作之余以及现实生活中的其他事务之间，能够聚在一起开心游玩的好游戏。但随着模拟变得越来越逼真，功能变得越来越真实，我认为我们必须向自己提出一些严峻的问题：人类应该如何在那个空间中运作？我们应该设立什么样的极限，又应该设定哪些边界？

**Lex Fridman** `[02:17:23]`: Yeah, I think there&#8217;s going to be some hard questions, and I think maybe I&#8217;m just being human centric here, but there should probably be some legal bounds on two things, sort of not creating a reality in which humans would want to stay too long, sort of yeah, focusing more on the game side, and more importantly, not creating simulations of humans that could suffer. To me, as we talked about creating ultra-realistic humans, eventually that means creating humans that can suffer, that can fall in love and experience heartbreak and loss, they can fear death. And the more you simulate that to the full reality of the human condition, the more you get to this place where you have a simulated humans that is able to suffer.

> **译**：Lex Fridman：是的，我认为会有一些棘手的问题。也许我在这里只是以人类为中心，但可能应该对两件事设立一些法律界限：一是不要创造一个让人类想要停留太久的现实——嗯，是的，把重点更多地放在游戏本身；更重要的是，不要创造能够承受痛苦的人类模拟。对我来说，正如我们讨论过的创造超现实人类一样，最终这意味着创造出能够感知痛苦、能够坠入爱河、体验心碎与失落、能够畏惧死亡的人类。你将这种模拟推向人类生存状况的完全现实的程度越高，你就越会走到这样一个地步：你拥有了一个能够承受痛苦的模拟人类。

**** `[02:18:23]`: And I think legally speaking, I think you have to get to a place where that&#8217;s not allowed. There is a line you can&#8217;t cross, and that&#8217;s a hard thing for humans to deal with. That&#8217;s going to be some interesting Supreme Court cases. Once you create a human sufficiently realistic to where they can suffer, means that human could be tortured and do terrible things to that human that&#8217;s artificial, quote, unquote but boy, that still feels wrong. I don&#8217;t know what that is, but it feels wrong to torture a simulated human. Now when you play a video game and it&#8217;s a shooter and everybody&#8217;s having fun, that doesn&#8217;t feel wrong, but there&#8217;s a line and that&#8217;s going to be a fascinating line for the Supreme Court to explore. Oh man, what an exciting future we&#8217;re living in. Huh?

**Tim Sweeney** `[02:19:28]`: Yeah. I think the thing to appreciate is game developers have just generally been on the good-spirited side of things. If you look at the worst things that people do in popular video games today, it&#8217;s like what? You rob a bank in GTA? But it&#8217;s clearly fictional and all in fun and not serious and over the top. I think yeah, as things get more realistic, especially simulation of humans, yeah, there are some hard questions that will have to be answered there. But I think the thing that all game developers need to remember is we&#8217;re here to make people&#8217;s lives better by entertaining them, providing them with fun and a diversion from other things and being a part of their lives and not trying to be too big or being too much and not trying to provide an alternate to reality, but to just provide a fun source of entertainment like the many other things that people do for fun.

> **译**：蒂姆·斯威尼：是的。我觉得大家需要理解的是，游戏开发者总体上一直站在充满善意的一边。如果你看看今天人们在热门电子视频游戏中所做的最糟糕的事情，那会是什么？在《侠盗猎车手》（GTA）里抢劫银行？但那显然是虚构的，纯属娱乐，一点也不严肃，而且极其夸张。我觉得随着事物变得越来越逼真，特别是对人类的模拟，确实会有一些必须回答的艰难问题。但我认为所有游戏开发者都需要记住的是，我们来这里是通过娱乐人们来让他们的生活变得更好，为他们提供乐趣以及对其他事情的消遣，成为他们生活的一部分，而不是试图变得过于宏大或沉重，也不是试图提供现实的替代品，而只是像人们为了乐趣而做的许多其他事情一样，提供一个有趣的娱乐来源。

## Metaverse

**Lex Fridman** `[02:20:22]`: So you spoken, like I mentioned about the metaverse for many years. Let&#8217;s step back. What is the metaverse? And speaking of fun, Fortnite, just hundreds of millions of people just enjoying themselves in this huge scale social game. You could call it a metaverse. Maybe you can describe the different flavors, the layers of how you see what the metaverse is.

> **译**：莱克斯·弗里德曼：你之前谈到过，正如我所提到的，关于元宇宙已经很多年了。让我们退一步来看。什么是元宇宙？说到乐趣，堡垒之夜让数以亿计的人在这个规模巨大的社交游戏中尽情享受。你可以称之为元宇宙。也许你可以描述一下你对元宇宙的看法有哪些不同的风格和层级。

**Tim Sweeney** `[02:20:52]`: The metaverse is an idea who stock price goes up and down depending on who says what on what day, and some have an ability to drive it way down by opening their mouths, but ultimately this is about multiplayer social gaming experiences, you and your friends getting together in a 3D world and having fun together in any way you want. If you&#8217;re playing Fortnite Battle Royale, in my view, that is capturing the essence of the metaverse, and it&#8217;s especially in Fortnite when we got Sony on board so that all players on all platforms in Fortnite could play together, could voice chat together, and could be part of a single game experience, it really took on a new nature, which was not just like a multiplayer game with Heritage from Doom, but also a true social experience between you and your friends. And Fortnite Battle Royale is just one manifestation of that. Another one is Rec Room: VR, where you&#8217;re standing around in VR with friends playing billiards and or shooting hoops or doing other light entertainment things.

> **译**：蒂姆·斯威尼：元宇宙是一个股价会根据某人在某天说了什么而上下波动的概念，有些人甚至可以通过开口说话把股价狠狠压下去，但归根结底，这是关于多人社交游戏体验的，你和你的朋友聚在一个 3D 世界里，以任何你想要的方式一起享受乐趣。如果你在玩《堡垒之夜》大逃杀（Fortnite Battle Royale），在我看来，这就捕捉到了元宇宙的精髓。特别是当我们在《堡垒之夜》中让索尼加入进来，使得所有平台上的所有玩家都可以在《堡垒之夜》中一起游玩、一起进行语音聊天、并成为单一游戏体验的一部分时，它真的呈现出一种全新的特质，它不仅是一款继承自《毁灭战士》（Doom）的多人游戏，也是你和朋友之间真正的社交体验。《堡垒之夜》大逃杀只是其中的一种表现形式。另一种是《Rec Room: VR》，你在虚拟现实（VR）中和朋友们站在一起打台球、投篮或者进行其他轻松的娱乐活动。

**** `[02:21:54]`: I think every game that has a huge number of players who play together socially as part of their entertainment lives, yeah, I think is really getting at the core essence of the aspiration for the metaverse. And we&#8217;re still in the very early days of it. I was on the internet in like 1992 or so, and it was a pretty bare bones thing. And I think when we look back at the state of gaming today, we&#8217;ll realize that there&#8217;s a lot further to go to get to the ultimate version of it, but I think it&#8217;s all on track. And I think it was the time we released Fortnite Battle Royale and started playing together. All of the people at Epic and squads and experiencing that world that we realized that this trend was afoot and that we needed to do everything we could to bring in other creators so that anybody could pile on to the work we were doing by creating their own worlds through Fortnite, Creative and UEFN, and creating more games and more genres that people could play and ever expanding the repertoire of fun.

## Fortnite

**Lex Fridman** `[02:22:57]`: Yeah, I would love to sort of talk about different aspects of that a little bit more because Epic has created a lot of amazing games, Unreal Tournament, Gears of War, but the game that I think is fair to say that transformed the gaming industry was Fortnite, Fortnite Battle Royale especially. Can you explain the origin story of Fortnite?

> **译**：莱克斯·弗里德曼：是的，我很想更多地讨论这方面的不同方面，因为 Epic 创造了许多精彩的游戏，比如《虚幻竞技场》（Unreal Tournament）、《战争机器》（Gears of War），但我认为公平地说，彻底改变游戏行业的还得是《堡垒之夜》，尤其是《堡垒之夜》大逃杀。你能解释一下《堡垒之夜》的起源故事吗？

**Tim Sweeney** `[02:23:16]`: Well, Fortnite has humble beginnings. In 2011, we just been in the final days of finishing one of the Gears of War games, and we wanted to explore ideas for new games, and we&#8217;d had a general idea that we would like to build some smaller games, online games and or to learn more about yeah, that space and not just have one single massive game in production at all times and only one. And so everybody in the company was given a week to form a team and work with whichever co-workers they wanted and build a game using Unreal Engine so you can actually build something pretty interesting in a week. And one of the teams built the very first version of what became Fortnite. The very first version of it had a different art style, but it had the idea at the core that you&#8217;re going to build forts by day using this building system. Then night would come and you&#8217;d defend the forts against zombies, and the longer you could go, the more elaborate forts you could build and the more survival waves you could withstand, and it would get cooler and cooler with time.

> **译**：蒂姆·斯威尼：嗯，《堡垒之夜》有着卑微的起步。在 2011 年，我们刚刚完成《战争机器》系列之一的最后阶段工作，我们想要探索新游戏的创意，而且我们有一个大致的想法：我们希望构建一些更小的游戏、在线游戏，或者更多地了解那个领域，而不是永远只生产一款单一且巨大的游戏。因此，公司里的每个人都被给予了一周的时间来组建团队，和他们想合作的任何同事一起，使用虚幻引擎构建一款游戏——你实际上可以在一周内构建出非常有趣的东西。其中一个团队构建了后来成为《堡垒之夜》的最初版本。它的最早版本有着不同的美术风格，但核心理念是：白天你利用这个建造系统建造堡垒，到了夜晚你就要守卫堡垒抵御僵尸。你能坚持的时间越长，就能建造越复杂的堡垒，就能经受住越多的生存波次，而且随着时间推移它会变得越来越酷。

**Lex Fridman** `[02:24:20]`: Nice.

> **译**：莱克斯·弗里德曼：不错。

**Tim Sweeney** `[02:24:21]`: And that game was in development for a very long time. We always saw the potential, just the building aspect of it was incredibly fun, but we made different pivots at different times. At one point we had moved to the current Fortnite art style away from kind of more of a realistic style, made it more in the Pixar vein of cool stylized characters.

> **译**：蒂姆·斯威尼：这款游戏开发了很长一段时间。我们一直看到了它的潜力，单是建造这一方面就具有难以置信的乐趣，但我们在不同时期进行了不同的调整。有一段时间，我们从更偏向真实的风格转向了当前的《堡垒之夜》美术风格，使其更带有皮克斯（Pixar）那种炫酷风格化角色的韵味。

**Lex Fridman** `[02:24:43]`: What was that decision like? Because what you mentioned Gears of War is this incredible, like shows off the graphics to the fullest, different than the artistic style of Fortnite. It&#8217;s amazing that the same company would make this fun, silly graphic style of Fortnite.

> **译**：莱克斯·弗里德曼：那是个什么样的决定？因为你提到的《战争机器》是如此令人惊叹，将图形展现得淋漓尽致，这与《堡垒之夜》的艺术风格截然不同。同一家公司能制作出《堡垒之夜》这种有趣、滑稽的图形风格，真是太神奇了。

**Tim Sweeney** `[02:25:01]`: People come to Epic because they want to work with the best people in the world, and artists bring a lot of different personal art aspirations and style capabilities, and many of them are very multi-talented in British photoreal content or highly stylized content. And a lot of the best artists on Fortnite were a lot of the best artists on Gears of War too, change styles, but continue doing awesome work. We&#8217;d realized that Fortnite could be really mainstream and it could be a game people play for a long time. And so having a more visually pleasing art style that&#8217;s not as stressful as a Call of Duty game where you&#8217;re constantly like pixel hunting in a dark scene for somebody&#8217;s rifle scope. That was the goal. So a few of the artists got through into find a new art style and we moved to it and at different points it evolved towards being kind of like a light MMO like Destiny with rather complex RPG and stat systems.

> **译**：蒂姆·斯威尼：人们来到 Epic 是因为他们想与世界上最优秀的人共事，而艺术家们带来了许多不同的个人艺术追求和风格能力，他们当中许多人在逼真内容或高度风格化内容方面都多才多艺。《堡垒之夜》上的许多顶尖艺术家也是《战争机器》上的许多顶尖艺术家，他们改变了风格，但继续做着棒极了的工作。我们意识到《堡垒之夜》可以非常大众化，它可以是一款人们能玩很长时间的游戏。因此，拥有一个在视觉上更讨喜、不像《使命召唤》（Call of Duty）那样让人神经紧绷的美术风格——在那种游戏中你必须不断在黑暗场景中像素级搜寻某人的步枪瞄准镜——这就是我们的目标。于是几位艺术家探索并确定了一种新的美术风格，我们就转向了它，并且在不同的阶段，它演变成了一种类似于《命运》（Destiny）这样轻量级的 MMO，带有相当复杂的 RPG 和数值系统。

**** `[02:25:50]`: And that evolved into kind an MMO like tower defense game. MMO only ended up persistence of items and stats, which became Fortnite: Save the World mode, which we launched in early 2017, and it was a moderate success. It paid its budget and we come out ahead. And then at the same time the Battle Royale genre was booming, PUBG had just come out. Tons of people at Epic were playing at. They were like, &#8220;Oh, this would be so cool if it had Fortnite building.&#8221;

**** `[02:26:18]`: And so we assembled a team in a war room, like 30 people in one big room, and they worked insanely hard for four weeks to build Battle royale. So the nice thing is all of the content for Fortnite had been built over the previous seven years. They had a huge library of content but no game play of the type they wanted. So they had to build it all in that four weeks and ship it. And that put Epic on an exponential growth curve where we went from 300 employees to thousands of employees and went from about a $100 million in revenue to billions of dollars in revenue and became the center of the gaming world at the time.

## Scaling

**Lex Fridman** `[02:26:54]`: Can you actually speak to the technical challenge of going from mostly a not online large scale gaming platform to being able to support with Battle Royale, a huge number of people playing with each other at the same exact time. What&#8217;s the technical, four weeks. What&#8217;s the technical challenges there that had to be overcome?

> **译**：莱克斯·弗里德曼：你能不能谈谈这样的技术挑战：从一个基本上不是在线大规模游戏平台的形态，转变为能够通过“大逃杀”模式支持海量玩家在同一精确时间一起游戏的形态？其中的技术难点是什么？四周的时间里，需要克服的技术挑战有哪些？

**Tim Sweeney** `[02:27:17]`: Since 2012, we&#8217;ve been building online backend system to support player accounts and log in and all of the different systems there needed to make a multiplayer game. And we&#8217;d been building them to be scalable, and by some miracle, we built them stably enough that they were able to scale up. And so the online team who was responsible for patching that code, spent a year of intense work getting it to scale from 40,000 concurrent users to 15 million concurrent users.

> **译**：蒂姆·斯威尼：自 2012 年以来，我们一直在构建在线后端系统，以支持玩家账号、登录以及构建多人游戏所需的所有不同系统。我们一直将它们构建为可扩展的，并且通过某种奇迹，我们将它们的稳定性做得足够好，使其能够扩展。因此，负责修补该代码的在线团队花费了一年的高强度工作，将其并发用户数从 4 万扩展到 1500 万。

**Lex Fridman** `[02:27:45]`: Yeah, I mean they&#8217;re scaling. They&#8217;re scaling. That&#8217;s a lot.

> **译**：莱克斯·弗里德曼：是的，我的意思是它们在扩展。它们正在扩展。这可是个巨大的数字。

**Tim Sweeney** `[02:27:49]`: That&#8217;s immense. But they&#8217;ve done such an awesome job of building the foundations that found it was tractable, it was doable. If they hadn&#8217;t done that, then the company would&#8217;ve died. Fortnite just wouldn&#8217;t have been playable and the whole thing would&#8217;ve failed.

> **译**：蒂姆·斯威尼：这太庞大了。但他们在构建基础方面做得太棒了，使得这一切变得可行、可以做到。如果他们没有做到这一点，那么公司就会倒闭。《堡垒之夜》根本无法游玩，整个项目都会失败。

**Lex Fridman** `[02:28:03]`: I mean, there&#8217;s just so much detail there. That makes all the difference because I mean, that&#8217;s what Spotify has talked about that, like the latency. It&#8217;s like how quickly you can deliver the song changes the product from being this shitty thing that I&#8217;d rather pirate the songs to. This is good enough to where I really enjoy the experience, I want to use it. So yeah, that&#8217;s really important, to create an experience for 15 million concurrent users to where it&#8217;s not lagging or it actually works. Right. Is there something you could say to sort of, like how difficult that is to pull off?

> **译**：莱克斯·弗里德曼：我的意思是，里面有太多的细节了。这带来了截然不同的结果，因为就像 Spotify 所讨论的那样，延迟——比如你交付歌曲的速度有多快——能把这个产品从一个“我宁愿去盗版这些歌曲的垃圾东西”变成“这足够好以至于我真的很享受这种体验、我想要使用它”。所以，是的，这真的非常重要，为 1500 万并发用户创造一种没有延迟、或者说切实可行的体验。对吧？你能不能稍微谈谈，要实现这一点到底有多难？

**Tim Sweeney** `[02:28:50]`: The trend nowadays for building online services is microservices. There&#8217;s not one big server that handles all of the interactions with Fortnite. There&#8217;s game servers running 100 player game instances for each Battle Royale session, and then there&#8217;s an account server and many instances of it all talking to a shared database, and there&#8217;s hundreds of different microservices talking to each other. And so scaling is a matter of identifying what are the bottlenecks in that system and making sure that each one can scale and has enough redundancy to be able to handle the load. Thank God for Amazon Web Services and cloud hosting because Epic went to 15 million concurrent users without buying any server hardware.

> **译**：蒂姆·斯威尼：现在构建在线服务的潮流是微服务。并没有一个巨型服务器来处理与《堡垒之夜》相关的所有互动。相反，有游戏服务器为每场“大逃杀”对局运行着 100 名玩家的游戏实例，还有一个账户服务器及其多个实例，它们都在与一个共享数据库进行通信，并且有数百种不同的微服务在彼此交互。因此，扩容的核心在于识别系统中的瓶颈，并确保每一个组件都能扩展、具备足够的冗余来应对负载。非常感谢亚马逊云科技（AWS）和云托管，因为 Epic 在没有购买任何服务器硬件的情况下，就将并发用户数推到了 1500 万。

**** `[02:29:33]`: We were able to just call up Amazon and say, we need more. And there was a period of time there where Fortnite was undergoing this exponential growth and we&#8217;d find one week we ran out of servers in Brazil during a heavy weekend of play, and next week we had an even heavier weekend of play and there were servers to handle it. Somebody at Amazon had drop shipped millions of dollars of server hardware into Brazil and turned it on just in time for Fortnite to need it. And yeah, there are a lot of unsung heroes in that story, many of whom we have never heard of.

**Lex Fridman** `[02:30:05]`: Yeah, I mean behind AWS, many unsung heroes. There&#8217;s like so much of those folks who run the modern internet, all the incredible services, the games, the services that we take for granted are currently being run on AWS or were originally and Google Cloud and so on. Yeah. Can you speak to how much money Fortnite made? So this is one of the greatest successes in the history of video games also.

> **译**：莱克斯·弗里德曼：对，我是说在 AWS 背后，有很多无名英雄。那些运营现代互联网的大量团队、所有那些不可思议的服务、游戏以及我们习以为常的服务，目前都在 AWS 上运行，或者最初就是在 AWS、谷歌云（Google Cloud）等平台上运行的。能谈谈《堡垒之夜》赚了多少钱吗？这也是电子游戏史上最伟大的成功之一。

**Tim Sweeney** `[02:30:36]`: Fortnite makes billions of dollars a year, and that&#8217;s the majority of Epic&#8217;s revenue, that we have a robust business around Unreal Engine licensing, Rocket League and Fall Guys, and some other tools like the Fab content marketplace. But the majority of it is Fortnite because we&#8217;ve chosen to reinvest heavily in building what we think is the future of technology. We&#8217;re spending more every year than we&#8217;re making. And for a bit of time we were spending over a billion dollars a year more than we were making, and we found that to be unsustainable. And we went through some painful layoffs at that time, and then we stabilized and now we&#8217;re spending several hundred million dollars a year more than we&#8217;re making, which we can very well afford to do because we have billions of dollars in the bank.

> **译**：蒂姆·斯威尼：《堡垒之夜》每年创造数十亿美元的收入，这也是 Epic 收入的大头，此外我们围绕虚幻引擎（Unreal Engine）授权、《火箭联盟》（Rocket League）、《糖豆人》（Fall Guys）以及 Fab 内容市场等其他工具建立起了稳健的业务。但大头依然是《堡垒之夜》，因为我们选择把资金大量重新投入到我们认为代表着技术未来的建设中。我们每年花费的资金甚至超过了我们赚到的。有一段时间，我们每年的花销比收入多出十多亿美元，我们发现这不可持续。当时我们经历了一波痛苦的裁员，之后业务稳定了下来，现在我们每年的花销依然比收入多出几亿美元，而我们完全能够承担这一点，因为我们的银行账户里有数十亿美元。

**** `[02:31:20]`: Thanks to a combination of the profits we made when we were a very small company with a very big game and because of investment we&#8217;ve raised. We&#8217;re not an oil well pumping oil out of the ground where we discovered oil. We are growing to be a future technology powerhouse. And we think the 3D space and the future of real-time 3D simulations is going to be one of the major facets of technology for humanity. And we&#8217;re all in investing in that.

**Lex Fridman** `[02:31:45]`: Yeah, it&#8217;s exciting to see that investing in a long-term future, sort of taking the risk of doing the research and defining the next chapter of Epic. So using the successes of the day to invest into the successes of tomorrow, that might look very different, completely different. And part of that is investing in the developments, the research and the innovation in the Unreal Engine.

> **译**：莱克斯·弗里德曼：是的，看到这种对长远未来的投资、承担进行研究并定义 Epic 下一个篇章的风险，确实令人振奋。用今天的成功去投资明天的成功——明天的成功看起来可能会非常不同、完全不同。其中的一部分，就是投资虚幻引擎的开发、研究和创新。

**Tim Sweeney** `[02:32:08]`: That&#8217;s right. We&#8217;re a company that can start working on a project knowing that we won&#8217;t reach fruition or make any money from it at all for three years, four years, five years. We&#8217;re totally okay with that. And that&#8217;s the cycle that&#8217;s fueled our growth over time. It&#8217;s constantly investing in the future and being a serious company that&#8217;s doing serious R&#038;D side by side with shipping and maintaining products and earning money from them.

> **译**：蒂姆·斯威尼：正是如此。我们是一家可以开始着手一个项目、并且知道在三四年甚至五年内都不会看到成果或赚到任何钱的公司。我们对此完全坦然。正是这种循环推动了我们一路以来的增长。它意味着不断投资未来，并成为一家严肃认真的公司，在发货、维护产品并从中赚钱的同时，并行开展严肃的研发工作。

**Lex Fridman** `[02:32:34]`: So can you speak to, I mean there&#8217;s several directions here. So one of them, sort of the future evolution of this idea of the metaverse, so potentially creating communities. So Fortnite is this incredible, huge community of humans interacting, but your vision is to go outside of just one game. So what is the kinds of standards that you&#8217;re thinking about building such that people can sort of have an identity and almost travel between games and that kind of thing?

> **译**：莱克斯·弗里德曼：那么你能谈谈——这里有几个不同的方向。其中之一，就是元宇宙这个概念的未来演进方向，也就是潜在地建立各种社群。所以《堡垒之夜》是一个庞大得不可思议、由人类互动构成的巨大社群，但你的愿景是超越单一游戏的范畴。那么，你正在考虑构建什么样的标准，好让人们拥有某种身份，并且几乎能够在不同的游戏之间穿梭，诸如此类？

**Tim Sweeney** `[02:33:11]`: Let me start with the present of gaming and why it sucks.

> **译**：蒂姆·斯威尼：让我先从游戏行业的现状以及它为什么糟糕开始说起。

**Lex Fridman** `[02:33:15]`: That&#8217;s a good start. Sure.

> **译**：莱克斯·弗里德曼：这倒是个不错的切入点。请说。

**Tim Sweeney** `[02:33:17]`: Fortnite is an awesome thing. You go into Fortnite, there&#8217;s 100 million monthly active users there, a huge number of your own friends are there, you can play with them, go from experience to experience seamlessly without leaving the app. There are 100,000 different islands you can play on, and some of them are really awesome and they&#8217;re constant new ones coming out and constant things to do. If you want to play Roblox, all right, you quit out of the Fortnite app, you launch the Roblox app, different program, different friend system, different account names, your username in Fortnite and your username in Roblox are different names and they&#8217;re not connected to each other. So you have to remake all of your friends and then find different things to play. And now the controls are different. So you have to relearn how the joystick, mouse, keyboard, controller works in that experience and you have to go from place to place and you buy some stuff in Fortnite and it&#8217;s really cool and you can use it anywhere in Fortnite.

> **译**：蒂姆·斯威尼：《堡垒之夜》是个了不起的产品。你进入《堡垒之夜》，里面有 1 亿月活跃用户，你的很多朋友也都在那里，你可以和他们一起玩，在不离开应用的情况下无缝地从一个体验切换到另一个体验。里面有 10 万个不同的岛屿供你游玩，其中一些真的很棒，而且源源不断有新岛屿推出，总有新鲜事可做。如果你想玩《罗布乐思》（Roblox），好吧，你得退出《堡垒之夜》应用，启动《罗布乐思》应用——这是个不同的程序、不同的好友系统、不同的账户名，你在《堡垒之夜》里的用户名和在《罗布乐思》里的用户名是不同的名字，彼此之间没有任何关联。所以你必须重新添加所有的好友，然后再去寻找不同的游戏内容。现在连操作方式也变了，你必须重新学习摇杆、鼠标、键盘或手柄在该体验中是如何工作的，你得从一个地方辗转到另一个地方；你在《堡垒之夜》里买了一些东西，它真的很酷，你可以在《堡垒之夜》的任何地方使用它。

**** `[02:34:06]`: And then you go in Roblox and you don&#8217;t have that stuff, you have to buy different stuff. And that stuff only works in Roblox. And same with Call of Duty. It&#8217;s another isolated place. And same with World of Warcraft, and same with League of Legends. And every place you go is its own unique place, different friends, different account names, different people, and there&#8217;s no social cohesion between them at all. And a long time ago, consoles set out to solve this problem by creating their console-wide friend system in account. So your friend on PlayStation in one game is your friend on PlayStation in another game, but only on PlayStation. If you&#8217;re on Xbox, you can&#8217;t see PlayStation friends. And so you have two basically orthogonal and cross-cutting divisions of the world into fiefdoms, which were not created with bad intentions but arose and are separated isolated islands.

**** `[02:34:54]`: One is the platforms and they&#8217;re social services, Xbox, PlayStation, Nintendo, Steam, Epic if yet it to the list. And the other is these different games people play. And because of this weird historical artifact, we&#8217;re left in a world where people can&#8217;t seamlessly move from games to games, bringing their friends and their stuff. So the solution to this is to federate and connect all of the systems together. All of the players on all of the different platforms can be recognized by their name and put the at sign in it so your Xbox names and your Fortnite or Epic names and your Steam names can all live together and interoperate together in a single space. So unifying the social ecosystems is one thing that needs to happen. Next and bigger challenges to unify the economies too. Now, I&#8217;m not talking about a sword you have and World of Warcraft should work in Fortnite.

**Lex Fridman** `[02:35:47]`: Yeah.

> **译**：莱克斯·弗里德曼：对。

**Tim Sweeney** `[02:35:49]`: Every game&#8217;s going to have its own gameplay rules and a lot of games are going to have stuff that only works in them. But there&#8217;s a huge set of games that have in common the idea of a cosmetic system that does not affect gameplay outcomes but is purely cool looks and cool appearances. Most of the major multiplayer games have them. And if you look at games, you could probably bundle together about 70% of them and say they&#8217;re similar enough that they could actually interoperate, that you could own an outfit in Fortnite, own an outfit in Roblox, and own the same outfit in maybe Call of Duty and maybe 100 or 200 other games and actually expect they would work together. And you find other kinds of items are probably interoperable too. Like Fortnite has car outfits, so you can buy different appearances of a car. And when you find a physical car in the world of Fortnite, if you&#8217;re the first person to get into it in that session, boom, it takes on your chosen car cosmetic and now you have a cool car that&#8217;s identifiable as yours.

> **译**：蒂姆·斯威尼：每款游戏都会有它自己的玩法规则，而且许多游戏都会拥有只在各自游戏里生效的道具。但有一大批游戏都有一个共同的概念，那就是外观系统（cosmetic system）——它不会影响游戏的胜负结果，而纯粹关乎炫酷的外观和造型。大多数主流的多人游戏都有这种系统。如果你审视这些游戏，大概可以把其中 70% 的游戏归为一类，认为它们的相似度高到足以实现互操作性：比如你在《堡垒之夜》里拥有一套皮肤，在《罗布乐思》里拥有一套皮肤，甚至在《使命召唤》（Call of Duty）以及另外 100 到 200 款游戏中拥有同一套皮肤，并且切实期望它们能跨平台通用。你会发现其他类型的物品大概也具备互操作性。例如《堡垒之夜》有载具皮肤，你可以购买汽车的不同外观。而当你在《堡垒之夜》的世界里找到一辆实体汽车时，如果你是该局对战中第一个上车的人，砰！它就会采用你所选定的汽车皮肤，现在你就有了一辆辨识度极高、属于你自己的酷炫汽车。

**** `[02:36:54]`: We realized early on with Fortnite that the key to making Fortnite work as a creator economy was to open up the revenue from the item shop to all of those sources of engagement. Right. There are two big things happening in Fortnite that make it work as a product and as a business. One is the game modes, Fortnite Battle Royale, and all of the user modes and everything else are sources of engagement. People play there because it&#8217;s super fun and because they&#8217;re playing there, they&#8217;re willing to buy cool stuff to make their character look cooler. And so you have all of these sources of engagement, but the sources of engagement don&#8217;t make money directly. You can&#8217;t spend money in Fortnite Battle Royale to buy a game item. The gameplay is not paid to win, and it&#8217;s all just a game. So we make money from the item shop and the item shop only adjusts because of the sources of engagement. If you weren&#8217;t playing Battle Royale, trust me, nobody would want to buy a Fortnite outfit. If you weren&#8217;t playing any Fortnite games, why would you buy Fortnite outfits?

**** `[02:37:50]`: And so you have all the revenue in this item shop economy and all of the engagement in this engagement economy. And the thing that magically makes the Fortnite creator economy works is revenue sharing, item shop spending according to sources of engagement by engagement. If you buy an item and you&#8217;ve played 40% of your time in Battle Royale and 60% of your time in these user modes, the amount you spent, the portion of that that&#8217;s profit can be separated out and paid out to all the different creators who participate in that economy. And that&#8217;s why Fortnite scaled up to a $400 million creator economy so far, and it&#8217;s growing.

**Lex Fridman** `[02:38:23]`: It&#8217;s amazing.

> **译**：莱克斯·弗里德曼：这太惊艳了。

**Tim Sweeney** `[02:38:25]`: One of the really critical things we aim to do in designing that is ensure it&#8217;s a creator economy that could scale to other companies, other ecosystems and say right now we have many industry standards bodies, one standardized game ratings, age ratings of games, another standardized file formats for the web, another standardizing file formats for 3D, like Khronos Groups in The Metaverse Standards Forum. If we had a standards body standardized what are portable outfits in games, game outfits you could buy in one game that work in another, what are their dimensions and what are their capabilities and what can you do and what can&#8217;t you do and so on. Then you could have an item economy where every game agrees to respect each other&#8217;s item purchases of that sort and revenue is shared between ecosystems as well.

> **译**：蒂姆·斯威尼：我们在设计这一理念时旨在实现的一个至关重要的目标，就是确保它是一个能够扩展到其他公司、其他生态系统的创作者经济。可以说，目前我们拥有许多行业标准机构，一个标准化了游戏评级、游戏的年龄分级；另一个标准化了网页的文件格式；还有一个标准化了 3D 的文件格式，比如科纳斯组织（Khronos Group）以及元宇宙标准论坛（The Metaverse Standards Forum）。如果我们能有一个标准机构来规范游戏中的便携式皮肤——即你在一个游戏里购买、能在另一个游戏里使用的游戏皮肤——它们的尺寸是什么、功能是什么、你能做什么、不能做什么等等，那么你就可以拥有一套道具经济体系，让每个游戏都同意尊重彼此这类道具的购买行为，并且在不同生态系统之间实现收入共享。

**Lex Fridman** `[02:39:15]`: That would be incredible. That would be so amazing. First of all, it seems silly maybe for people who don&#8217;t play video games, but an outfit is an important, if an outfit can be persistent across video games, I mean, I don&#8217;t know. What&#8217;s the purpose of life? Why do we wear clothing? Clothing is a part of our identity. It&#8217;s how we present ourselves to the world. I wear this stupid suit and tie. It feels good. It feels good when I put it on. And even the other outfit, I have two outfits, this and then a black t-shirt and jeans, and it feels good to wear that. It feels like me when I look in the mirror. Okay, I know that guy.

> **译**：莱克斯·弗里德曼：那将是不可思议的。那会太惊人了。首先，对于不玩电子游戏的人来说，这听起来可能有点傻，但一套外观（皮肤）非常重要。如果一套皮肤能够在不同的电子游戏中持续存在，我的意思是，我不知道。人生的意义是什么？我们为什么要穿衣服？服装是我们身份的一部分，是我们向世界展示自己的方式。我穿着这套愚蠢的西装打着领带，感觉很不错。当我穿上它的时候感觉很好。即使是另一套衣服，我有两套行头：这套，以及一件黑色 T 恤加牛仔裤，穿上它们感觉也很好。当我照镜子时，我觉得那就是我。好吧，我认识那个家伙。

**** `[02:39:59]`: And to be able to have that outfit go from game to game to game maybe across the years, that would be wonderful. I wonder if you could just even comment, could there also be another standardization about the value sort of for more complicated items? So take a sword from Diablo and transfer to a gun in Fortnite, but based on the value, some generic concept of money. So the value of a thing in one game versus the value of a thing in another game where you&#8217;re almost operating in a space of value versus the actual items. Or is that already getting too general?

**Tim Sweeney** `[02:40:46]`: I think this can be done. Yeah. We did a lot of analysis of the Fortnite economy and found that some Fortnite experiences lead to or correlate with higher spending than others. And Battle Royale is relatively strong in that area because you see your character from behind and see all of your other characters from the front, and you have lots of opportunities to really see who you are and to emote and to interact with other players. And a lot of games have that characteristic.

> **译**：Tim Sweeney：我觉得这是可以做到的。是的。我们对《堡垒之夜》的经济系统进行了大量分析，发现某些《堡垒之夜》体验比其他体验更容易带来或关联更高的消费。大逃杀在这方面相对较强，因为你可以从背后看到自己的角色，从正面看到所有其他角色，你有很多机会真正看清自己是谁、表达情感并与其他玩家互动。许多游戏都具备这一特征。

**** `[02:41:22]`: One funny anomaly stood out. There was this game that was one of the big breakthroughs in Fortnite, Only Up. It&#8217;s a game where you&#8217;re just climbing up and up by following paths of stacks of objects and things. It was just stupid fun. Everybody loved, but we found people weren&#8217;t spending a lot of money on outfits when they were playing Only Up. And it&#8217;s kind of intuitive actually. You&#8217;re not seeing other players. If you see anything, you&#8217;re seeing their butt as you&#8217;re trying to catch up to them jumping from object to object and they&#8217;re above you. And so it wasn&#8217;t a mode that shut off outfits very much, but you can determine the economic correlation between a game mode and spending.

**Lex Fridman** `[02:42:02]`: That&#8217;s so fascinating. I mean, Fortnite is this gigantic economy where you could do those kinds of studies, you can understand markets, digital markets as they emerge amongst humans and what they value. And from that value, you can probably have a very stable kind of money that emerges.

> **译**：Lex Fridman：这太迷人了。我的意思是，《堡垒之夜》是一个巨大的经济体，你可以在其中开展这类研究，你可以理解市场、随着人类涌现的数字市场以及他们的价值所在。而从这些价值中，你很可能会孕育出一种非常稳定的货币。

## Game economies

<figure>
  <img src="assets/studio-2.jpg" alt="Lex Fridman Podcast #467 · 深度对谈演播室实景（Tim Sweeney / Lex Fridman）">
  <figcaption>现场实景：<strong>Lex Fridman Podcast #467 · 深度对谈演播室实景（Tim Sweeney / Lex Fridman）</strong></figcaption>
</figure>

**Tim Sweeney** `[02:42:18]`: Yeah, I think so. You don&#8217;t need an alternate currency system. Unfortunately, a bunch of ideas have been conflated because people are trying to hype up different things. But this idea of large-scale multiplayer social gaming, that notion of the metaverse, there&#8217;s 600 to 800 million people playing that kind of game every month. So you know that&#8217;s real and that&#8217;s happening and it&#8217;s very much underway. VR has a much smaller audience. I don&#8217;t think you need VR to have anything like this. VR is hardware that may or may not enhance the experience for some usage cases. For some it will probably be better and for some it will probably be worse, but certainly there&#8217;s not any set of Battle Royale players flocking to VR.

> **译**：Tim Sweeney：是的，我也这么认为。你不需要备用货币系统。不幸的是，由于人们试图炒作不同的事物，许多观点被混为一谈了。但这种大规模多人社交游戏的理念，也就是元宇宙的概念，每个月有6.0亿到8.0亿人在玩这类游戏。所以你知道这是真实的，正在发生，而且正在大力推进中。VR的受众要小得多。我不认为你需要VR来拥有类似这样的东西。VR是一种硬件，对于某些使用场景来说，它可能会也可能不会增强体验。对某些场景来说可能更好，对某些场景来说可能更糟，但可以肯定的是，没有任何大逃杀玩家群体会蜂拥投向VR。

**** `[02:43:02]`: And the other thing is NFT is trying to equate digital or cryptocurrency to the metaverse. It&#8217;s like, well, it&#8217;s just a way of denoting money or value exchange. You can do that with money or you can do it with NFTs or whatever, but there&#8217;s nothing about this future digital economy that fundamentally requires cryptocurrency or whatever. What you need is interoperability. Interoperability can happen through a blockchain, it can happen through a database, it can happen through standards bodies with defining standards and protocols. And we&#8217;ve been doing it for hundreds of years since the railroads were standardized. And it&#8217;s not something that totally requires a novel technological solution.

## Standardizing the Metaverse

**Lex Fridman** `[02:43:44]`: Yeah, I mean, even on the topic of cryptocurrency, it&#8217;s very frustrating. Blockchain and crypto is a really powerful technology that I think can enable a lot of the things that we&#8217;re talking about, but so many people use it to try to make money to create these bubbles and the hype and the meme coins and the so on and so forth that becomes much less about, that drifts far away and rapidly from things that are actually of value, which is the experience of playing Fortnite and how you look when you play Battle Royale. I mean, it sounds ridiculous to say, but it&#8217;s true. But that&#8217;s valuable. That&#8217;s like you have gold in the physical space. We know that holds value. How your outfit looks like in Fortnite, that as you&#8217;re saying, provably holds value. And so you want to connect like a standard definition of money value to that and not let it become this hype thing, which NFTs that you mentioned are just become that. It quickly drifts away into the land of people trying to buy and sell and trying to make money versus staying close to the thing that people actually value.

> **译**：Lex Fridman：是的，我的意思是，即使在加密货币这个话题上，这也非常令人沮丧。区块链和加密技术是一项非常强大的技术，我认为它能够实现我们正在谈论的许多事情，但太多人利用它来赚钱、制造这些泡沫、炒作、Meme币等等，以至于它变得越来越不……迅速且远远偏离了那些真正有价值的东西，也就是玩《堡垒之夜》的体验以及你在玩大逃杀时的外观。我的意思是，说出来听起来很荒谬，但这是真的。但这很有价值。这就像你在物理空间拥有黄金一样。我们知道这具有价值。正如你所说，你在《堡垒之夜》中的服装外观证明了其价值。因此，你希望将货币价值的标准定义连接到它上面，而不要让它变成这种炒作的东西，你提到的NFT就变成了那样。它迅速滑向了人们试图买卖和赚钱的领域，而没有保持贴近人们真正重视的事物。

**** `[02:45:07]`: Forget the money. It&#8217;s more about exchanging valuable experiences or things of value. So you can play Fortnite and then go to another video game and continue the valuable experience and then come back to Fortnite and do that kind of thing. So you&#8217;re saying there might be a way to do that to basically create standards the way the web has different standards for displaying websites and all this kind of stuff, or the communication that&#8217;s required on the networking side. So all the different standards that make the web work, there need to be those kinds of standards. What would those standards look like to enable the metaverse?

**Tim Sweeney** `[02:45:52]`: We need a lot of different things. The one area where the standards bodies have been very successful in creating working standards implemented by all of the major engines today is in low level file formats for data interchange. The web has PNG files for 2D images and MP3 files for audio, and 3D has the Pixar USD file format, the Universal Scene Description, which is a description of the scene graph, the entire set of objects in the scene and all of their parameters so that any engine that supports those features could import that and then render the same scene as the engine they came from. Large parts of this work across Unreal Engine and Unity and Blender and all of these 3D packages of different sorts.

> **译**：Tim Sweeney：我们需要许多不同的东西。标准组织在创建由当今所有主流引擎实现的运作标准方面非常成功的一个领域，就是用于数据交换的底层文件格式。网络有用于2D图像的PNG文件和用于音频的MP3文件，而3D则有Pixar的USD文件格式——通用场景描述（Universal Scene Description），它是对场景图、场景中的整套对象及其所有参数的描述，以便任何支持这些功能的引擎都可以导入它，然后渲染出与其来源引擎相同的场景。这其中的大部分工作都可以在虚幻引擎（Unreal Engine）、Unity、Blender以及各种不同类型的3D软件包之间跨平台运作。

**** `[02:46:35]`: And there&#8217;s the GLTF texture format, which stores textures and geometry and other low level data for 3D objects. When you see a Fortnite character, that file format together with the image file formats can store their static appearance, the shape of their body, even their animations and their different poses and the appearance of them, the different standard file formats could store all the sounds they make in their emotes, but we&#8217;re still missing a bunch of pieces. The biggest missing piece is the programming language that&#8217;s at the center of standardizing the metaverse.

**** `[02:47:09]`: Now, if you look at the web, the web is a combination of a bunch of different technologies. The two biggest ones are HTML, which describes the 2D scene graph or the 2D layout of controls and objects on the webpage. But that&#8217;s just static data. It&#8217;s just a non-moving, non-animating webpage. And then you have the JavaScript programming language, which is used to manipulate that, to display things to the user and to implement anything you could implement in code. So it&#8217;s a little programming language that runs in your web browser and the metaverse needs something that performs that similar role.

**** `[02:47:44]`: But the metaverse and 3D gaming in general needs something that&#8217;s rather more powerful, more safe, more scalable, and more capable than JavaScript because the metaverse is actually a more difficult technical problem than a webpage. A webpage like an app is just a single bundle of code and content that somebody, a company has prepared and they release it and it stays exactly what it is until they release a new version and it&#8217;s upgraded from version to version as it goes. But the metaverse needs to be a composite of code and content built by millions of different people that could potentially form a seamless world together.

**Lex Fridman** `[02:48:25]`: Yes, it&#8217;s fully distributed, collaborative. First of all, also the amount of data, I mean, it doesn&#8217;t have to be that way, but websites are showing very little information. The metaverse even when it looks like something like Fortnite, just the amount of information that&#8217;s conveyed in the scene graph as the individual players are collaborating is a huge, huge, huge amount.

> **译**：Lex Fridman：是的，它是完全分布式、协作式的。首先，还有数据量，我的意思是，它不一定非得如此，但网页显示的信息非常少。即使元宇宙看起来像《堡垒之夜》这样的东西，单是在各个玩家协作时场景图中所传达的信息量就是一个极其巨大的数字。

**Tim Sweeney** `[02:48:54]`: Yeah, the highest detail of Fortnite updates amount to about 60 gigabytes of data, and that&#8217;s just a small part of what exists in the Fortnite Creative economy. And if you look at what this might be in a decade as standards emerge, you might have exabytes of data out there. Fortnite Better Royale is I don&#8217;t think the ultimate manifestation of gameplay that will ever be invented. What we&#8217;ve seen time and time again is that as we gain more technical capabilities, graphics gets more capable, CPUs become more performant, web services become ever more scalable. We&#8217;ve seen new genres of games that emerged that weren&#8217;t possible before, and Doom ushered in the era of deathmatch. The first time 3D multiplayer game was even possible at all. The early Battle Royale games starting about 10 years or 15 years ago. Only became possible back then. You couldn&#8217;t have built one 20 years ago because you just couldn&#8217;t have rendered an environment that&#8217;s as large as a VR game with that many players, with that level of interaction and performance. It was just not possible to run it. So you got a certain level of technical&#8230;

> **译**：Tim Sweeney：是的，《堡垒之夜》最高细节的更新内容大约有60GB的数据，而这只是《堡垒之夜》创意经济中存在的内容的一小部分。如果你看看随着标准的出现，这在十年后会变成什么样，外面可能会有EB级（Exabytes）的数据。《堡垒之夜》大逃杀我不认为是有史以来会被发明的终极游戏表现形式。我们一次又一次看到的是，随着我们获得更多技术能力、图形变得更强大、CPU性能变得更高、网络服务变得愈发可扩展，我们看到了以前不可能实现的新游戏类型涌现出来。毁灭战士（Doom）开启了生死决斗（Deathmatch）时代——这是历史上第一次真正有可能出现3D多人游戏。大约在10年或15年前开始的早期大逃杀游戏在当时才变得可行。你20年前是无法建造这样一款游戏的，因为你根本无法渲染出像VR游戏那样庞大、拥有如此多玩家、具备那种互动水平和性能的环境。它当时根本无法运行。所以你获得了某种程度的技术……

**** `[02:50:03]`: &#8230; Not possible to run it. So you got a certain level of technical capabilities and the genre came out that proved to be by far the best shooter genre ever invented. But I think there are numerous, numerous more genres, some of which are better than any of the existing ones that will be invented as we get more and more capabilities. Some of the capabilities we&#8217;re lacking now are the ability to build environments and game simulations that span more work than a single company can possibly create. And you see the birth of that idea in Fortnite and Roblox where there are tens of thousands of creators, each building content, and users are playing meaningful amounts of it all. And so there&#8217;s an ecosystem that&#8217;s scaled larger than a company, but it&#8217;s still very much you go into one island and you play that creator&#8217;s work.

**** `[02:50:42]`: The other direction of its scalability is putting more and more of people&#8217;s work together in a seamless, continuous play space for games where that makes sense. You can imagine a game taking place in an environment that is the size of a continent or earth in which you can go from place to place and then see different areas which are maintained by different people. And so you go into different spaces. The game rules are customized according to that, and you can go from experience to experience. And instead of having just one company&#8217;s authorship ever present wherever you are, you&#8217;d see, you&#8217;d be driving a car built by one person, carrying weapons built by 20 other people, and taking place in a simulation in an environment that&#8217;s built by thousands of other people, and working for separate companies or their own entrepreneurs, or indies, or enthusiasts all working together simultaneously.

**** `[02:51:37]`: And we totally lack the programming foundations for that. The kinds of code you would need to write now to make that happen are just not practical. And so we&#8217;re investing massively in building new programming language technologies around Verse and our proposed standards for future metaverse programming that we hope will solve those kinds of problems and make that kind of world possible.

## Verse programming language

**Lex Fridman** `[02:52:00]`: So first of all, that&#8217;s a super exciting future where it&#8217;s not hundreds or thousands, it&#8217;s millions of creators that can just create different, small, or big elements of a world as big as earth. Just if you sort of close your eyes and imagine that world, that&#8217;s really exciting, where it&#8217;s not a centralized company controlling the release of a particular island or so on, it&#8217;s people constantly dynamically modifying all the islands of reality in this digital world.

> **译**：Lex Fridman：所以首先，这是一个超级令人兴奋的未来，不是数百或数千，而是数百万创作者可以轻松创造出大如地球的世界中的各种小型或大型元素。只要你闭上眼睛想象那个世界，就会觉得非常激动人心——不是某家中心化公司在控制特定岛屿的发布等等，而是人们在这个数字世界中不断动态地修改现实的所有岛屿。

**** `[02:52:37]`: So if you could speak to some of the technologies that can enable that. You mentioned the Verse programming language. First of all, also, how legit is it for you, CEO of Epic Games to be a co-author? The programming language theorists are losing their mind. So a co-author on a paper that&#8217;s describing some of the nuanced details of a programming language. So maybe you could speak to this programming language called Verse. It&#8217;s a functional logic language. What are some cool features of Verse?

**Tim Sweeney** `[02:53:13]`: Verse is a programming language that we&#8217;re building for large scale simulation programming. It&#8217;s designed to make it easy to write code that can scale up to not only you building a Fortnite island, but you building modules or components that can be used by millions of other programmers and co-exist in a huge environment, and also can scale up to a huge scale simulation. Some games will be small. Battle Royale might find that a hundred players is actually optimal. It might be that a thousand player version of Battle Royale would be worse, but I bet there are a thousand, million, and tens of million player experiences there are even better than that, that will yet to be discovered.

> **译**：Tim Sweeney：Verse是我们正在构建的用于大规模模拟编程的编程语言。它的设计旨在让编写代码变得容易，这些代码不仅能扩展到让你构建一个《堡垒之夜》岛屿，还能让你构建可被数百万其他程序员使用并在庞大环境中并存的模块或组件，同时还能扩展到超大规模模拟。有些游戏会很小。大逃杀可能会发现一百名玩家其实是最佳状态。千人版的大逃杀可能会更糟，但我敢说，还有成千上万、数百万甚至数千万玩家的体验会比那更好，这还有待我们去发掘。

**Lex Fridman** `[02:53:57]`: Wait a minute, tens of millions of players together?

> **译**：Lex Fridman：等一下，数千万玩家在一起？

**Tim Sweeney** `[02:54:03]`: Sure, we&#8217;ve had Fortnite events that have attracted 15 million concurrent users, but the fact that they&#8217;re all divided up into servers with a hundred players each for those events isn&#8217;t really a positive. It&#8217;s just a limitation of the technology.

> **译**：Tim Sweeney：当然，我们举办过的《堡垒之夜》活动曾吸引过1500万并发用户，但他们在这些活动中都被划分到每台服务器一百名玩家的事实并不是什么积极的事情。这只是技术的局限性。

**** `[02:54:18]`: Tracing back to Unreal Engine 1 and its single threading decisions, if we could build a concert where all the concert participants, potentially tens of millions of them, could participate together simultaneously and see that there&#8217;s that massive a crowd, and they could all do interesting things and interact with each other, that would be way cooler.

**Lex Fridman** `[02:54:36]`: Sorry, I&#8217;m just loading it in, just imagining together in one scene graph, 10 million people interacting. What a cool world that is.

> **译**：Lex Fridman：抱歉，我只是在消化这个概念，想象一下在一张场景图中，10百万人（1000万人）同时互动。这是多么酷的一个世界啊。

**Tim Sweeney** `[02:54:49]`: Sure. Well, 10 million people, you have less than 10 million pixels on your screen, so what does the Nyquist Sampling Theorem say? It says that you don&#8217;t need full overhead for every player. You need to render the players who are around you and some approximation of everything else.

> **译**：Tim Sweeney：当然。嗯，1000万人，你屏幕上的像素还不到1000万，那么奈奎斯特采样定理（Nyquist Sampling Theorem）是怎么说的？它说你不需要为每个玩家都提供完整的开销。你只需要渲染你周围的玩家以及其他所有事物的某种近似效果。

**Lex Fridman** `[02:55:01]`: Yeah, but there&#8217;s also a networking component. You&#8217;re speaking to the rendering, but oh boy.

> **译**：Lex Fridman：是的，但还有一个网络组件。你在谈论渲染，但天哪。

**Tim Sweeney** `[02:55:10]`: There&#8217;s a lot of work that has to happen there, but this is what we do for a living. We solve hard problems.

> **译**：Tim Sweeney：那里有很多工作要做，但这正是我们的谋生之道。我们解决难题。

**Lex Fridman** `[02:55:12]`: I understand.

> **译**：Lex Fridman：我明白。

**Tim Sweeney** `[02:55:13]`: because if they&#8217;re easy then other people could have solved them already.

> **译**：Tim Sweeney：因为如果它们很简单，别人早就把它们解决了。

**Lex Fridman** `[02:55:16]`: That&#8217;s really cool though. Just sort of the possibility, the vision of that is really cool.

> **译**：Lex Fridman：不过这真的很酷。单单是这种可能性和愿景就真的很酷。

**** `[02:55:21]`: Even a hundred thousand people or like 10,000 together just, I mean, there&#8217;s a reason in the physical world when you go to a concert and you have all those people around you, that energy, or you go to a football game, that energy is unlike anything else. And if you can bring that energy to the digital world, that&#8217;s amazing.

**** `[02:55:43]`: But anyway, sorry, what, on the technology side of bringing that to life on the programming language side, can you continue, as I rudely interrupt you, talking about Verse?

**Tim Sweeney** `[02:55:55]`: Verse is a functional logic language because we think that that&#8217;s the way to make the most simple and powerful language simultaneously. Back in the 1970s, the programming language designer who built Pascal, one of the early programming languages, Niklaus Wirth or Nicholas Wirth as Americans might call him, stated this principle that programming language should achieve a high degree of power, not by having a lot of features, but by having a small number of features that work together and can be composed together arbitrarily so that you have to learn a relatively small set of things and then the real knowledge comes as you learn ways to combine them to achieve bigger and bigger programs.

> **译**：Tim Sweeney：Verse 是一门函数式逻辑语言，因为我们认为这是同时实现最简单和最强大语言的途径。早在 20世纪 70年代，构建了早期编程语言之一 Pascal 的编程语言设计者尼克劳斯·维尔特（Niklaus Wirth，或者美国人可能叫他 Nicholas Wirth）提出了这样一个原则：编程语言应该通过拥有少量能够协同工作并可任意组合的特征，而不是通过拥有大量特征来实现高度的强健性，这样你只需要学习相对较少的一套东西，而真正的知识则来自于你学会如何组合它们以实现越来越大的程序。

**** `[02:56:41]`: And so there&#8217;s a long history to the field of programming languages, but in the 1950s, the first programming language designers got together and built the first standardized language called ALGOL. And there was this meeting in 1956, very few people even know about it, but it&#8217;s where all the major foundations of modern programming languages were decided on, that the C family of languages inherited. And so we&#8217;re very much living in a world that was defined by them. And thankfully they got a whole lot of things right. They defined how functions should work, how variables should work, and how recursion should work. Thank God they got those things right, but they got a few things wrong. And Verse is trying to fix those. And that&#8217;s the functional logic part of it.

**** `[02:57:22]`: The interesting thing about functional logic languages is that in an old school language, an expression produces a value. In a functional logic language, an expression can produce zero, one, or multiple values. And if it produces zero values, we might say it fails, and if it produces one value, we say it succeeds. And if it produces multiple values, it&#8217;s providing a set of values you could iterate over.

**** `[02:57:45]`: And so there are a bunch of features in today&#8217;s programming languages that were defined in an ad hoc way without really thinking this through, this zero, one, or many values way. And that&#8217;s the problem that functional logic languages address. And the most basic example is an if statement in a programming language. If some condition holds, then do this thing, otherwise do that thing. And in a language today, this is done with variables of type boolean or expressions that produce booleans. We have boolean variables that are either true or false. We have expressions that evaluate to booleans. And so you can express a condition as a bunch of these features together, but you&#8217;ve lost any computation you&#8217;ve done in doing that boolean expression evaluation.

**** `[02:58:28]`: So in a functional logic language, your condition wouldn&#8217;t do that. It would either succeed and produce a value or it would fail. If it succeeds, it goes to the then branch. Your operation succeeded, now you&#8217;re running this one batch of code. And if your expression failed, then you go to the else branch. But the exciting thing about that is your expression that succeeds or fails can produce values and bind variables that are then accessed by the then branch. So you can write a conditional where you can only get to the inside of the condition, to the then, if a bunch of variables have successfully been bound to variables. So it lets you test if some conditions hold and then use the results of those tests. And that gives you a much higher level of reliability.

**** `[02:59:11]`: And then a for loop in a traditional language, it&#8217;s just a bunch of imperative code that&#8217;s woven together to produce a bunch of values iteratively. It&#8217;s rather awkward to do complicated things in for loops. And so you often end up with either ever more complicated constructs built to work around that like iterators and other things. The idea of functional logic languages is your for loop can just produce multiple values. And if it produces zero values, you&#8217;ve got to reiterate zero iterations, and it produces a bunch of values you&#8217;ve got to go through all of those as your iterations.

**** `[02:59:41]`: Rather than having a bunch of nested loops, you can write arbitrary things that look like SQL queries in a condition or in a for loop that bind a bunch of variables, do a bunch of tests, produce a series of results in some order that you&#8217;re iterating over, and then you can handle all of them and produce a result. So you gain the power of SQL queries, large complex queries that are data structures in a language that is much simpler in which your code is just performing simple iterative operations. And so it gives you the best of databases and of regular programming in a much more uniform way. And the power of this is now users can write functions that not only produce a value, you can write functions that might fail. And so you can write a function that answers a question. The answer can be either yes and my value is this, or no. And you can combine these together into arbitrary queries.

**** `[03:00:35]`: And I feel like the funny thing is that this is not how C++ works. And so when we have Epic programmers moving over from C++ and writing their first Verse code, they try to write C++ code in Verse style and it actually ends up being convoluted code that&#8217;s worse than good C++ or good Verse. When we see&#8230; But after a few months they get up to speed and they&#8217;re writing really awesome code that&#8217;s tighter and more compact than before. And with users who&#8217;ve never programmed before, but are learning programming for the first time in the context of Fortnite, it&#8217;s really fascinating. You see these users are learning this as, it becomes their intuition. They just assume programming works this way. And they&#8217;re writing way more advanced and interesting for loops and conditions than we&#8217;re often writing internally because they&#8217;ve grokked the core concepts.

**Lex Fridman** `[03:01:21]`: Yeah, you said a lot of really interesting stuff. First of all, it&#8217;s very interesting that there&#8217;s a bunch of people, a lot of people learning programming for the first time with Verse, which is a very different way to look at programming. And in some deep sense, as you&#8217;re saying, a very intuitive way to learn programming.

> **译**：Lex Fridman：是的，你讲了很多非常有趣的内容。首先，非常有趣的是，有一群人、很多人正在通过 Verse 第一次学习编程，这是一种非常不同的编程视角。从某种深层次的意义上说，正如你所说，这是一种非常直观的编程学习方式。

**** `[03:01:41]`: But there&#8217;s a lot of properties about this being a logical language, one of which, we&#8217;ll maybe speak also about confluence, but also correctness. So being able to prove the correctness of a code, it&#8217;s basically easier to write bug free code.

**** `[03:02:06]`: Can you just speak to that and the importance of that when you&#8217;re building the metaverse?

**Tim Sweeney** `[03:02:12]`: Yeah, right. So the challenge with the metaverse is first of all that it&#8217;s a huge base of code that&#8217;s evolving over time and written by many authors. So you might see every second a new module is updated somewhere. And you expect in this live ever running simulation that never shuts down for everything to upgrade live in place. And so, one critical component that is the ability to release an update to something you&#8217;ve already published and be sure that it&#8217;s backwards compatible with the one that you&#8217;ve already released. And that&#8217;s essentially a type checking problem, checking that your new interface is backwards compatible with your old one. And that comes down to the type system of the language. There&#8217;s been a lot of very interesting research on type systems over the years, most of which hasn&#8217;t ever made it into the C++ programming language unfortunately.

> **译**：Tim Sweeney：是的，没错。因此，元宇宙面临的挑战首先在于它是一个不断演进、由众多作者编写庞大代码库。所以你可能会看到每秒钟都有某个地方的新模块在更新。而且你期望在这个永不关闭的实时运行模拟中，一切都能在原地实时升级。因此，一个关键组件就是能够向你已经发布的内容发布更新，并确保它与你之前发布的内容向后兼容。这本质上是一个类型检查问题，即检查你的新接口是否与旧接口向后兼容。这归结为该语言的类型系统。多年来，关于类型系统有很多非常有趣的研究，不幸的是，其中大部分从未进入 C++ 编程语言中。

**** `[03:03:01]`: But you see several branches of that whole field, one of the really interesting things that Java and C# did in the early days, and then later abandoned and didn&#8217;t bother update, was defining a very rigorous set of rules for if you publish a module with one set of types today, then what changes can you make to that module for your future updates to it that don&#8217;t break backwards compatibility? And that&#8217;s a problem for type checking. Like, say you have a function that promises to return some integer, well, in the future you could say that returns some natural number because every natural number is an integer. So that&#8217;s a backwards compatible change, but you can&#8217;t say it returns a rational number because some rational numbers are not integers. So the system ought to reject that kind of change.

**** `[03:03:43]`: But the much, much, much more interesting thing about type checking, it was the realization, it was actually made in the 1930s that if you design a programming language type system in a very particular way, then it becomes not only useful for expressing types of variables, the traditional thing every type system does is say like, &#8220;Variable X is of type integer.&#8221; But if you design a type system in a certain way, then your types can express theorems, like mathematical theorems. The Pythagorean theorem is a cool one, but one theorem you might have in a program is like the theorem that this function takes an array of integers and returns an array of the same integers, but the result is sorted. If you express that as a theorem and you follow this system of type theory, then you can actually require that anybody who writes that sorting function to prove that it has actually sorted its result. And so you have types or theorems, and values constructed a certain way can be proofs of those theorems.

**** `[03:04:46]`: And nowadays in mathematical literature, you see more and more theorems are being proven mechanically. Mathematicians are proving theorems in a way that is verified by computer to be a correct proof. In the old days of math, people would write down like language. If you look at all of Euclid&#8217;s theorems, it was just language. It was just writing in ancient Greek to say the steps of the proof to convince the reader that the thing is true.

**** `[03:05:08]`: Starting in the 1930s, mathematicians moved towards rigorous formal proofs in which there is a series of steps that can be mechanically verified, that they&#8217;re proving things. And when mathematicians say they&#8217;ve done a computer proof of a theorem, what they really mean is they&#8217;ve written a program in a proof language, like Lean is a theorem prover, Coq is a theorem prover, and there are several others. It means they&#8217;ve written a mechanical proof in that language that a computer has checked so that it&#8217;s impossible to lie. If you say that you&#8217;ve proven a thing and the computer verifies it, then it&#8217;s definitely true.

**** `[03:05:44]`: And this is a feature of mathematical proof languages, but it&#8217;s also an idea that&#8217;s making its way into programming languages gradually over time. And our aim for Verse is to be the first mainstream programming language that fully adopts that approach and that technique. And not only adopts it but adopts it in a way that&#8217;s really user-friendly, so you don&#8217;t have to do that. And the idea of this is that you want gradually more information to be incorporated in the types of variables. The property you want of a programming language is that if your compiler accepts your program, and doesn&#8217;t beep and tell you there is an error, then your program should work. Now there are all kinds of ways humans can make mistakes there so that we&#8217;ll never achieve that ideal, but we can get closer and closer to it by having more and more language features that enable the compiler to catch more human coding errors and tell the user what went wrong.

**** `[03:06:37]`: And that becomes extremely important in the metaverse, the cost of fixing a bug that&#8217;s made it through to runtime and is in users&#8217; hands, the cost of fixing a bug in a shipping program is hundreds of times higher than fixing a bug that you&#8217;ve just observed as you&#8217;re running your code yourself. When it&#8217;s running on your computer, you just fix a line of code and your bug&#8217;s fixed. When you have to fix it live, you have to release a patch, you have to release patch notes, you have to test the patch, you have to check for all the other bugs that might have been introduced, and everything becomes vastly, vastly more expensive. So the real aim of the Verse program and approach is to catch all of these errors at compile time and make the metaverse a very reliable place.

**Lex Fridman** `[03:07:18]`: Do you see a world where like at compile time you could prove that the program is correct in some sense of correctness?

> **译**：Lex Fridman：你是否能预见这样一个世界：在编译时，你就能在某种正确性意义上证明程序的正确性？

**Tim Sweeney** `[03:07:25]`: Proving things becomes combinatorially harder as they get larger, right?

> **译**：Tim Sweeney：随着程序的增大，证明事情的难度会呈组合级增长，对吧？

**Lex Fridman** `[03:07:29]`: Right.

> **译**：Lex Fridman：没错。

**Tim Sweeney** `[03:07:29]`: And so the really important thing about this whole field is that you should be able to adopt these capabilities gradually and apply it where you really need it. Like, if you&#8217;re writing something like a cryptography algorithm, that&#8217;s a good place to prove stuff. If you&#8217;re writing a data decompressor that&#8217;s going to be used by an entire ecosystem, like proving that doesn&#8217;t overrun memory is actually really important. And a lot of the reason that security vulnerabilities happen today is because in a different language a compiler could have caught, were not caught in C because it just doesn&#8217;t have this feature.

> **译**：Tim Sweeney：所以整个领域真正重要的是，你应该能够逐步采用这些功能，并在真正需要的地方应用它。比如，如果你在编写类似密码学的算法，那将是一个证明的好地方。如果你在编写一个将被整个生态系统使用的数据解压器，证明它不会发生内存溢出其实真的非常重要。今天之所以发生很多安全漏洞，很大程度上是因为在另一种语言中编译器本可以捕获的问题，在 C 语言中却没有被捕获，因为它恰好没有这个功能。

**** `[03:08:04]`: But we shouldn&#8217;t see this as scary. Everybody working in a typed language like C, or C#, or Java is proving theorems all the time. If you have a variable of type integer and you assign some value to it, you&#8217;ve proven to the compiler that that value was an integer because otherwise it would have rejected it. And so as we add more and more advanced proofs, we&#8217;ll get compositional properties flying out of our systems that they&#8217;re easy to use and people prefer to use.

**** `[03:08:32]`: If we might think in the future where we have AI helping us write certain kinds of code, the big problem with AI is you ask it to do something, ask to write a fragment of code that does something, it might give you a perfectly valid fragment of code that compiles but does the wrong thing. And if we had languages where you could say, &#8220;Write a function that sorts this array and prove that it did that,&#8221; it could actually write the proof. And if the compiler didn&#8217;t beep with it, you could trust that it was actually sorting the array. And otherwise you could go back to the AI and say, &#8220;Well, that didn&#8217;t work.&#8221; But getting to the point where we know that our programs do what we say they&#8217;re going to do or think they&#8217;re going to do is a very important thing.

**Lex Fridman** `[03:09:12]`: And by the way, I should mention that you sent me a note about Curry-Howard correspondence, which I went down a rabbit hole, and that&#8217;s a whole fascinating field which shows the mathematical relationship between programs and proofs.

> **译**：Lex Fridman：顺便说一句，我应该提到你给我发过关于柯里-霍华德同构（Curry-Howard correspondence）的便签，我为此深入研究了一番，这是一个非常迷人的领域，它展示了程序与证明之间的数学关系。

**Tim Sweeney** `[03:09:25]`: That&#8217;s right. This is a result from the 1930s. It&#8217;s one of the most important results of computer science that almost nobody knows about, but they did this rigorous breakdown of type systems and the 1930s formulation of programming, and established that everything you can prove in mathematical logic you can prove within a type system if it has certain features.

> **译**：Tim Sweeney：完全正确。这是 20世纪 30年代的一个成果。这是计算机科学中最重要却几乎无人知晓的成果之一，但他们对类型系统和 20世纪 30年代的编程形式化进行了严谨的剖析，并确立了如果你具备某些特征，数学逻辑中所有能证明的东西都可以在类型系统中得到证明。

**** `[03:09:51]`: And if you break down what is a proof? Well, a proof that integers exist is some integer, like five is a proof that integers exist. So when you have something like var X int, and you say &#8220;X = 5&#8221;, well you&#8217;re proving to the compiler that 5 is an integer. That comes as a secondhand nature, but you can prove more advanced things. If you want to prove that a pair of things are true, like theorem A is true and theorem B is true, then you need to provide a pair of values, one that proves theorem A and one that proves theorem B, and that&#8217;s the conjunctive law of proofs. And there&#8217;s a disjunctive law too.

**** `[03:10:23]`: And then there&#8217;s an implication law for proofs. And it turns out that that&#8217;s really satisfied by functions. When you write a function in programming language, you&#8217;re saying, &#8220;If you give me this thing, I will give you that thing.&#8221; If you&#8217;ve given me a parameter of type something, then I&#8217;ll give you a result of some other type. And if you write that, by writing that function, you&#8217;re proving that given one of these things, you can produce another thing. And that&#8217;s a proof of an implication. With only like seven laws, you can construct all of mathematical logic in a type system.

**** `[03:10:54]`: And one of the important things for programming languages that hasn&#8217;t been given enough attention is some aspects of programming languages are just subjective. They&#8217;re just machinations of the programming language designer. And Guido van Rossum decided that Python should support indentation in a certain way. And as long as you&#8217;re dealing with things like human notation and naming of things, there&#8217;s always going to be that subjective layer.

**** `[03:11:18]`: But there are other parts of programming languages that are not subjective but should be fundamental. And when you look at type systems, there is a way to do type systems that gives you mathematical proofs. And every other way of type systems that doesn&#8217;t give you mathematical proofs is just worse and should ultimately be rejected.

**** `[03:11:38]`: And so I think one of the jobs of computing is to identify what we actually done right in the past and what have we done wrong. And for everything we&#8217;ve done wrong, actually going back and fixing it. Otherwise, we just keep accumulating so much cruft that our systems eventually are crushed under their own complexity.

**** `[03:11:54]`: And there have been massive announcements of horrible vulnerabilities in software and services over the past year. It turns out some nation-state backdoored a bunch of TELECO&#8217;s surveillance systems for wiretaps, like huge problem there. But ultimately when you break it down, it&#8217;s probably because of some buffer overrun in some C program. These decisions about programming languages have long-term implications.

**Lex Fridman** `[03:12:21]`: It&#8217;s really fascinating that in building these systems that hundreds of millions of people use, you&#8217;re rethinking about how do you actually build it from first principles.

> **译**：Lex Fridman：确实非常迷人，在构建这些有数亿人使用的系统时，你正在从第一性原理重新思考如何真正构建它。

**** `[03:12:29]`: So I should mention that Verse&#8217;s primary design goal is it should be simple enough to learn as a first-time programmer, general enough for writing any kind of code and data, productive in the context of building, iterating, and shipping a project in a team setting, statically verified to catch as many categories of runtime problems as possible, compile time as we were talking about, performant for real-time open-world multiplayer games. We didn&#8217;t really quite talk about performance. Maybe I could ask you about that in a second. Complete so that every feature of the language supports programmer abstraction over that feature, timeless, built for the needs of today and for foreseeable future needs.

**** `[03:13:08]`: And then there&#8217;s some design goals that we talked about, that is strongly typed. Multi-paradigm to use the best of functional programming, object-oriented programming, imperative programming so it&#8217;s as deterministic as possible. If you run it over and over, it runs in the exact same way. Failable expressions, as you talked about. It&#8217;s super fascinating, there&#8217;s so many cool features in this. Speculative execution, concurrency.

## Concurrency

**** `[03:13:33]`: Maybe can you talk about concurrency? What is it about Verse that allows for concurrency at the scale that you need?

**Tim Sweeney** `[03:13:41]`: This is the one biggest technical problem that we&#8217;re working to solve in this generation, and that is taming concurrency so that any ordinary programmer can achieve it by just writing ordinary code.

> **译**：Tim Sweeney：这是我们这一代人正在努力解决的最大技术问题，那就是驾驭并发性，以便任何普通程序员只需编写普通代码就能实现它。

**Lex Fridman** `[03:13:57]`: It&#8217;s hard, yeah.

> **译**：Lex Fridman：这很难，是的。

**Tim Sweeney** `[03:13:59]`: Programming on a single-threaded computer is hard enough, but it is completely predictable. If you have a language that&#8217;s deterministic and you&#8217;re on the same code, over and over, it&#8217;s always going to do exactly the same thing and there&#8217;s no unpredictability about what might happen, right? You&#8217;re reading and writing variables in some order and you&#8217;re always going to see it behave the same.

> **译**：Tim Sweeney：在单线程计算机上编程已经够难了，但它是完全可预测的。如果你有一种确定性的语言，并且你在相同的代码上反复运行，它总是会做完全相同的事情，而且对于可能发生的事情没有任何不可预测性，对吧？你以某种顺序读取和写入变量，并且你总是会看到它的行为保持一致。

**** `[03:14:19]`: The problem is when you introduce multiple threads or multiple nodes in a data center, all working together on a single problem, is that they each want to read and write different pieces of data, and change of the state of the world as they go. And still almost all concurrency in real-world programs today is achieved manually. Programmers are writing this code that might run in multiple threads very, very carefully so that they are negotiating among each thread to get access to data in a way that&#8217;s going to give them predictable results.

**** `[03:14:53]`: And it&#8217;s incredibly hard. It&#8217;s so hard that we&#8217;ve in five generations of Unreal Engine, every single generation decided we&#8217;re not going to try to scale up all of our gameplay code to multiple threads manually. It&#8217;s just much, much, much too likely to go wrong, not only for ourselves, but for every partner company who licenses Unreal Engine and tries to use it for building a game. It&#8217;s just a massive foot gun.

**** `[03:15:17]`: There&#8217;s a variety of solutions to concurrency that are all rather suboptimal. One attempted solution was like, just don&#8217;t try to solve this problem at all. Let&#8217;s break our program down into microservices. And almost all online websites of massive scale like amazon.com work with hundreds of microservices where different servers negotiate with each other by sending messages to each other. And by programmers writing those things very carefully, they eventually get to being able to take your orders and not make a mess of them reliably.

**** `[03:15:48]`: But this is totally not scalable to the metaverse where you have millions of programmers who are mostly not going to be computer scientists. They&#8217;re mostly going to be hobbyists, and enthusiasts, and first time programmers doing stuff for fun. That&#8217;s never going to work for them because they&#8217;ll never be able to envision all of the different dependencies between different computations they&#8217;re running in parallel.

**** `[03:16:07]`: But it turns out that there was an amazing foundational work done in 1980s that was made very real by a paper on Haskell concurrency. Composable Memory Transactions is the name of the paper. And it describes the system for transactional updates to programs. And the idea of a transaction is a transaction is a block of code that does a bunch of operations on memory, it might read, it might write, it might process an order, it might accept an order or reject an order. It might transfer money between one bank account and another. It might make conditional decisions like, &#8220;Oh, you asked to transfer a hundred dollars from your account to this guy&#8217;s account. We&#8217;re going to see if you have a hundred dollars. If you don&#8217;t, we&#8217;re going to reject it. And if you have a hundred dollars, we&#8217;re going to take a hundred dollars out of your account and add it to this other guy&#8217;s account.&#8221;

**** `[03:16:56]`: Without transactions, if everybody&#8217;s just randomly adding and subtracting each other&#8217;s bank balances, then you might have somebody read a bank balance, subtract a hundred dollars and write it out. But in the meantime, somebody has written something else in the meantime. So you might get inconsistent bank balances arising if you don&#8217;t have a way of ensuring that these all run in a specific order.

**** `[03:17:16]`: So the idea of transactions is its way of dividing an entire program into updates, self-contained updates that do an arbitrary amount of computation but must run in a single threaded manner. And in the case of a game engine, that&#8217;s a gameplay object update. When you&#8217;re playing Fortnite, you see a gameplay object. Every other player is a gameplay object. Every enemy is a gameplay object. Every rocket, and projectile, and car, and thing you see moving around and interacting, it&#8217;s not just a fixed static part of the world. That&#8217;s a separate game object. And each of those objects is updated at a rate of one update per frame at 60 frames per second.

**** `[03:17:52]`: And so then in the course of Fortnite Battle Royale gameplay, you have tens of thousands of object updates happening every frame with a hundred players. In a simulation with billions of players, you&#8217;d have a whole lot more than that.

**Lex Fridman** `[03:18:04]`: So right now that&#8217;s done single-threaded?

> **译**：Lex Fridman：所以目前那是单线程完成的？

**Tim Sweeney** `[03:18:05]`: Yeah, that&#8217;s done single-threadedly in each game session. This is why Fortnite has a hundred players limitation. If you absolutely maxed out a server, maybe today you could get it up to 140 or something, but it&#8217;s not going to thousands, or millions, or billions.

> **译**：Tim Sweeney：是的，每个游戏会话都是单线程完成的。这就是为什么《堡垒之夜》有一百名玩家的限制。如果你把服务器彻底压榨到极致，也许今天你能把它提高到 140人左右，但它不可能达到几千、几百万或数十亿。

**** `[03:18:18]`: And so what we need is a technique for magically automatically scaling our code to that. And transactions are the idea. And the idea is a transaction is a granule of code that runs its entirety. And so the idea of this transactional memory concept is that we&#8217;re going to have programmers write completely ordinary code that reads and writes variables in the completely ordinary way, and they&#8217;re not going to have to worry about concurrency at all. And then the system, like today, a program, a computer just runs your program. There&#8217;s no amount of speculation going on at the programming language level.

**** `[03:18:50]`: The idea of transactions is since we have a bunch of operations we need to know we apply, we apply a large set of them concurrently, but instead of each one reading and writing from global memory shared by all, in which case they might be reading, and writing, and contending with each other for the same data, and might be doing contradictory things to it, we&#8217;re going to track all of our writes locally. We&#8217;re not going to write changes out to global memory. We&#8217;re going to keep track of it in a buffer that&#8217;s just for that one transaction. So it&#8217;s going to look to that code exactly as if it&#8217;s running on the global system affecting global game state, but it&#8217;s going to be isolated to just that one transaction. And it&#8217;s going to be set aside and buffered up for consideration later. We&#8217;re going to run tens, or hundreds, or thousands of the updates concurrently. We&#8217;re going to see which ones had read-write conflicts. Because if two transactions don&#8217;t read and write any of the same data, then you could have run them in either order or simultaneously, and it wouldn&#8217;t have changed the end result.

**Lex Fridman** `[03:19:51]`: Yeah, the order doesn&#8217;t matter. This is so fascinating. To imagine this kind of system arbitrarily concurrent running millions of updates in parallel of gameplay objects, that&#8217;s the thing that enables the thing that we&#8217;re talking about, which is tens of millions of people together in one scene.

> **译**：Lex Fridman：是的，顺序并不重要。这太迷人了。想象这种类型的系统能够任意并发地并行运行数百万个游戏对象的更新，这正是实现我们正在讨论的事情的关键所在，也就是数千万人在一个场景中欢聚一堂。

**Tim Sweeney** `[03:20:13]`: Yeah, exactly. And the key is that you&#8217;re running these updates speculatively, and you&#8217;re not committing their changes to memory until you&#8217;re sure that they&#8217;re free of conflicts. So you might update 10,000 objects, you might find 9,000 of them were conflict-free. So you apply those 9,000 updates to memory, and they could have run in any order and it wouldn&#8217;t have changed the result.

> **译**：Tim Sweeney：是的，完全正确。关键在于你是以推测的方式运行这些更新的，并且在确保它们没有冲突之前，你不会将它们的更改提交到内存中。所以你可能会更新 10,000个对象，然后发现其中 9,000个是没有冲突的。于是你将这 9,000个更新应用到内存中，它们可以以任何顺序运行且不会改变结果。

**Lex Fridman** `[03:20:33]`: That&#8217;s so cool.

> **译**：Lex Fridman：这太酷了。

**Tim Sweeney** `[03:20:34]`: Now there&#8217;s a thousand objects left over. Now you have to run those again, try them, maybe interleave in a different way to get them to eventually commit to memory. And in the meantime, you just throw all of their computations away and redo them later.

> **译**：Tim Sweeney：现在还剩下 1,000个对象。此时你必须再次运行它们，进行尝试，或许以不同的方式交错执行，以便最终将它们提交到内存中。与此同时，你只需丢弃它们的所有计算结果，稍后再重新做一遍。

**** `[03:20:47]`: And by doing this, removing this from being a programming problem for the programmer to deal with, to being a language problem for us language designers to deal with. And we&#8217;re moving a vast amount of pain that would be imposed on a million people, instead to a vast amount of pain imposed on a small number of people to have to actually make this work.

**Lex Fridman** `[03:21:07]`: That&#8217;s amazing. That&#8217;s really incredible.

> **译**：Lex Fridman：太棒了。这真的令人难以置信。

## Unreal Engine 6

**** `[03:21:09]`: So what&#8217;s the state of things with Verse? And I guess what you&#8217;re outlining is if, and hopefully it is successful, this will be a big part of Unreal Engine 6. So what&#8217;s the timeline? Where do we stand today?

**Tim Sweeney** `[03:21:23]`: Well, there&#8217;s a lot going on in parallel. The key thing with Verse is that we have been specifying what we think is the ultimate version of the language with all of the features we want, whereas we&#8217;ve been shipping more modest versions of language over time, and we&#8217;ve released dozens of updates to it over the past year and a half.

> **译**：Tim Sweeney：嗯，有很多事情在并行发生。Verse 的关键之处在于，我们一直在指定我们认为的该语言的终极版本，其中包含我们想要的所有功能，与此同时我们随着时间不断发布该语言的更精简版本，在过去一年半里已经发布了数十次更新。

**** `[03:21:44]`: And the idea is that the shipping version that gains more and more features over time, but each maintaining backwards compatibility with old versions, and each continuing to improve and approach the ultimate version of it as we go. And we&#8217;ve been doing this experiment entirely within the world of Unreal Editor for Fortnite for now. We want to test this and iterate with Fortnite creators in just the metaverse usage case before we make it available to all of our partners using Unreal Engine for all of their projects. And the idea is to iteratively improve it and build it out. Because right now UEFN has relatively few features for programming. It needs a lot more. And everything we add makes the world a much better place for Fortnite creators.

**** `[03:22:23]`: And we&#8217;re adding major, major new APIs every few months throughout the course of this year. Whereas Unreal Engine licensees who are building standalone games already have access to the full engine through C++. They have massive, massive expectations of an API. And so we can&#8217;t release this to them until we&#8217;ve built up all of the essential features that they&#8217;ll need for building their gameplay in the future.

**** `[03:22:45]`: And so we have these two different tendrils of progress. There&#8217;s Unreal Engine 5 for game developers, and there&#8217;s Unreal Engine 5 targeting the Fortnite community. And there&#8217;s different bits of development that are only in one area of it that aren&#8217;t applied to [inaudible 03:23:00]. Not all of the Unreal Engine 5 features are actually available in Fortnite because some of them we haven&#8217;t figured out or haven&#8217;t gotten to the point where we can deploy them to all seven platforms in a platform-independent way.

**** `[03:23:10]`: And so the place where all of these different threads of development come together is Unreal Engine 6. And it&#8217;s a few years away. We don&#8217;t have an exact timeframe, but we could be seeing preview versions of it perhaps two to three years from now. And we&#8217;re making continuous progress towards it.

**Lex Fridman** `[03:23:27]`: So that&#8217;s really nice. So there&#8217;s this ultimate version of a language that you&#8217;re constantly working on and thinking through, and there&#8217;s the shipped version of the language that&#8217;s used by a large number of people, but still in the constrained environments of the Unreal Editor for Fortnite, so for the Fortnite game. And then there awaits the more general Unreal Editor on Unreal Engine for the lessons learned in the Fortnite context to be integrated in the more general context of creating simulated worlds for all-

> **译**：Lex Fridman：这真的很棒。所以一方面有一个你一直在不断开发和思考的语言终极版本，另一方面有该语言的已发布版本，它被大量的人使用，但仍然在《堡垒之夜》虚幻编辑器（Unreal Editor for Fortnite）即《堡垒之夜》游戏的受限环境中。紧接着等待着的是更通用的虚幻引擎虚幻编辑器，以便将在《堡垒之夜》语境中吸取的经验教训整合到为所有……创造模拟世界的更广泛语境中。

**** `[03:24:03]`: &#8230; general context of creating simulated worlds for all kinds of games, including Fortnite. It&#8217;s a really nice setup because you&#8217;re both&#8230; it&#8217;s a testing ground of the language in Fortnite and you&#8217;re keeping an eye on what the ultimate thing will look like also necessary to deliver all the features that we mentioned. Brilliant.

**Tim Sweeney** `[03:24:19]`: Yeah. The aim for UE 6 is to bring the best of both worlds together, a much easier gameplay programming for the Fortnite community and for licensees. More scalability to large- scale simulations of all sorts. Greater ease of use, meaning it will be easier to hire programmers who are familiar with and experienced with a thing, but also ensure that every game developer has the full deployment capabilities so that they can build a game once and then ship it anywhere.

> **译**：蒂姆·斯威尼：是的。虚幻引擎 6 的目标是将两全其美结合起来，为 Fortnite 社区和被授权者带来更轻松的游戏编程，为各种大规模模拟带来更好的可扩展性。更高的易用性意味着招募熟悉并有相关经验的程序员将变得更容易，同时也能确保每个游戏开发人员都具备完整的部署能力，从而能够构建一次游戏，然后将其发布到任何地方。

**** `[03:24:47]`: The ultimate version of this enables a game developer to build a game of any sort, either or simultaneously both ship it into Fortnite as a Fortnite island that players can go into bringing their Fortnite items and cosmetics and interoperate properly or ship as a standalone game or both. And if they ship as a standalone game, they shouldn&#8217;t be missing out on the open economy either because, in this timeframe, we&#8217;ll have opened up the Fortnite item economy to third-party developers of all sort.

**** `[03:25:17]`: Hopefully, there is standards body, but there might be multiple phases of it so that if you choose to ship a standalone game, you can still choose to have Fortnite items work in your game and have your game items work in Fortnite and have your item economy integrated with the overall metaverse economy and solve a really core problem that&#8230; of the game industry that Matthew Ball has been documenting over the past few years.

## Indie game developers

**Lex Fridman** `[03:25:40]`: Yeah, by the way, Matthew Ball has been really helpful. He&#8217;s a great&#8230; He wrote a really great book that I recommend people check out. There&#8217;s an updated version. Let me just ask for because, again, there&#8217;s a bunch of indie developers listening to this. I saw that a lot of solo developers out there that are using Unreal Engine, that they&#8217;re basically creating video games solo.

> **译**：莱克斯·弗里德曼：是的，顺便说一句，Matthew Ball 一直非常乐于助人。他是一位伟大的……他写了一本非常棒的书，我建议大家去看看。现在有一个更新的版本。让我问一下，因为同样有许多独立开发者在听这个节目。我看到外面有很多独立开发者在使用虚幻引擎，他们基本上是独自在创作电子游戏。

**** `[03:25:59]`: I saw&#8230; can highly recommend. It&#8217;s great. Choo-Choo Charles. It&#8217;s a great video game. Gavin Eisenbeisz, he&#8230; a great guy. He solo created this game that&#8217;s, I think, quite popular. I believe he says he used visuals. He didn&#8217;t even use C++, he used visual scripting. He used blueprints-

**Tim Sweeney** `[03:26:21]`: Yeah.

> **译**：蒂姆·斯威尼：是的。

**Lex Fridman** `[03:26:21]`: &#8230; to create it. Okay. So I mean all that to say people should go check it out, support indie developers, support Gavin, and support everybody liked that. I think it&#8217;s important to say because there&#8217;s so much genius and artistry out there that we want to support the crazy dreamers out there.

> **译**：莱克斯·弗里德曼：……来创作它。好吧。我的意思是，这一切都表明大家应该去看看、支持独立开发者、支持 Gavin 以及所有这样的人。我认为这很重要，因为外面有如此多的天才和艺术才华，我们想要支持那些疯狂的梦想家。

**** `[03:26:37]`: Anyway, all that to say, what are the ways you think Epic can support indie developers like that? People like Gavin give them superpowers to create games from which they can make, at the very least, enough money that they can keep doing their art.

**Tim Sweeney** `[03:26:56]`: Well, that&#8217;s really about productivity because to be successful with a game, you have to have a great game. If you&#8217;re targeting a&#8230; If you&#8217;re building a type of game that nobody&#8217;s ever built before, you might be able to build a smaller, simpler game than if you&#8217;re competing in a massive genre that has huge expectations. But it&#8217;s all about enabling somebody to do that in a reasonable amount of time they can spend and to be able to finish it and chip it and maintain it successfully. The tools are a big part of that.

> **译**：蒂姆·斯威尼：嗯，这其实关乎生产力，因为要在游戏中获得成功，你必须拥有一款优秀的游戏。如果你在针对……如果你在构建一种前所未有人构建过的游戏，你或许可以构建一个比在竞争激烈、期望极高的大型游戏品类中更小、更简单的游戏。但这完全是为了让某人能够在他们能够投入的合理时间内完成这一切，并能够成功完成、发布和维护它。工具是其中的一个重要部分。

**** `[03:27:22]`: Having the tools be as productive as possible. But there are a lot of other facets as well like having a content marketplace is a big thing. Just off the shelf, piles of content, some free, some paid, built by other creators can enable a small indie team to build a big game and just be able to focus on the unique content of the game. Being able to write their gameplay and lay out their environments the way they want but not have to build every tree and rock because somebody has already built one, and theirs is probably perfectly suitable for your game.

**** `[03:27:56]`: And over time, there&#8217;ll be more and more. There&#8217;s also a lot of indie developers living as content creators. They&#8217;ll be releasing content on Fab Marketplace or the Unity Asset store and earn living for that. But specialization of labor is a really, really valuable thing. And the early days, pretty much one person would build one game. That&#8217;s how a lot of the games were built in the 1980s.

**** `[03:28:16]`: Over time, you had a separation where artists became specialized and then programmers and then gameplay programmers and engine programmers. Now you have technical artists, and you have dozens of different specialties contributing to a AAA 3D game now. And the more we can modularize those bits of content so you could get something off the shelf rather than having to build it or have to come&#8230; engine synthesize it for you, the more we can enable creators to create stuff fast and successfully.

## Apple

**Lex Fridman** `[03:28:46]`: So we should talk about the fact that, amongst many other things, you&#8217;ve been philosophically and spiritually battling monopolies in general, one of which is sort of the Apple marketplace that charges 30% from developers. Can you speak about this, this idea that you believe that Apple and other companies, Valve, should not be charging that kind of revenue cut?

> **译**：莱克斯·弗里德曼：所以我们应该谈谈这样一个事实：除了许多其他事情之外，你在哲学上和精神上一直在与各种垄断现象做斗争，其中之一就是向开发者收取 30% 抽成的苹果应用商店。你能谈谈这个吗？你认为苹果和其他公司（如 Valve）不应该收取这种收入抽成。

**Tim Sweeney** `[03:29:23]`: Sure. Well, let&#8217;s start from a very basic principle of computing. The first computer I owned was an Apple II Plus designed by Steve Wozniak and marketed by Apple, and then an IBM PC. And in those days, anybody could write code. Your computer literally turned on with a programming language prompt in front of you. You had to actually do work to not write a program and to instead run somebody else&#8217;s program. That was incredibly empowering. And anybody could write a program, and anybody could put it on a floppy disk.

> **译**：蒂姆·斯威尼：当然。好吧，让我们从计算的一个非常基础的原则开始。我拥有的第一台计算机是由史蒂夫·沃兹尼亚克设计、苹果营销的 Apple II Plus，然后是一台 IBM PC。在那些日子里，任何人都可以编写代码。你的计算机启动时，面前直接就是一个编程语言提示符。你实际上必须付出努力才不至于去编写程序，而是去运行别人的程序。这赋予了人们难以置信的力量。任何人都可以编写程序，任何人都可以把它放在软盘上。

**** `[03:29:51]`: Anybody could share it with their friends. Anybody could make copies of that and put it in a store. They could sell it. They could build a business around it. And they were completely able to, without seeking any big tech corporation&#8217;s permission, do however they want. Even from IBM. Remember, IBM was the dominant computer company on Earth at the time that they released IBM PC as an open platform. And, yeah, so it&#8217;s really been firmly implanted in my mind that this is&#8230; this was a magical and wonderful time of unmatched economic progress for technology in the entire world.

**** `[03:30:29]`: And over time, the big companies have realized that they could shut down and just block software makers from releasing software on their own and block software makers from doing business with customers directly. And I&#8217;ve always viewed this practice as terribly abusive because when you buy a computer you spend&#8230; or a phone, you spend good money on it. It&#8217;s your money you spent on that phone and now you own that phone. And there&#8217;s absolutely no reason that Apple should block you from installing apps from other developers directly if you want, going to their webpage or writing your own apps without their permission and running them yourself without having to get a developer account, without having to go through their bureaucracy.

**** `[03:31:16]`: And there&#8217;s no reason that any consumer who gets an app shouldn&#8217;t be able to do business directly with the developer of the consumer. You already bought that phone, why should Apple be adding a 30% junk fee to all commerce you do, and why do they selectively apply it to some things and not others? I&#8217;ve always viewed this as deeply abusive and that it shuts down the competitive engine that once fueled the app and software economy. It&#8217;s still a vibrant, competitive engine on Windows and on the internet, but it&#8217;s no longer with mobile apps because these stores have popped up, and they don&#8217;t provide any useful value to the user.

**** `[03:31:55]`: Yes, they&#8217;re a search function to find software, but there&#8217;s no reason other companies couldn&#8217;t build a better one. And I bet if you had Steam or if you had Valve build Steam for iPhone, I bet Steam for iPhone would be a much better app store than the iOS App Store, and a lot of people would use it, and that Apple would be forced to build a better app store in competition and that everybody would improve their products as a result. But Apple and Google shutting down the competitive engine that drives the software economy has massive implications for everything. And one of them is reshaping the nature of mobile apps to be really offensive to gamer sensibilities.

**** `[03:32:32]`: If you call [inaudible 03:32:33] console, the best console games you see listed in the store&#8230; on the storefronts, the best console games that you see reviewed are awesome games that really have a lot of creative merit. The ones that sell the best are really enormous values for their money, and they&#8217;re product of an immense amount of work. You don&#8217;t see that on iPhone. The top apps on iPhone or the top games on iPhone at almost all times are these ridiculously greedy, high-monetizing whale games, which are pervaded with pay-to-win and loot box practices. They have a sort of a legalized form of gambling, and these games are not driven by fun. They&#8217;re driven by manipulation of the players to greedy ends.

**Lex Fridman** `[03:33:17]`: Yeah.

> **译**：莱克斯·弗里德曼：是的。

**Tim Sweeney** `[03:33:18]`: And it&#8217;s very hard for the fund-based games to actually succeed there. And the cost of operating these online games now are enormously high. So you have a game that&#8217;s based on fun. It&#8217;s not loot-box- heavy. You have to pay 30% of your revenue to Apple in order to just get access to the platform. And 30% is way, way, way more than most game companies make in profits right now. And so, if they&#8230; that fee is more than the profit from a natural company, then they can only stay in business by raising prices.

> **译**：蒂姆·斯威尼：而且，以资金为基础的游戏很难在那里真正成功。现在运营这些在线游戏的成本高得惊人。所以你有一款以趣味为基础的游戏，它并不依赖于大量的战利品箱。为了获得平台的访问权限，你必须将 30% 的收入交给苹果。30% 远远、远远、远远超过了大多数游戏公司现在的利润率。因此，如果他们……这笔费用超过了一家正常公司的利润，那么他们只能通过提高价格来维持业务。

**** `[03:33:48]`: So these 30% fees are raising prices of all digital goods. It&#8217;s just inflationary is a force in the economy. That&#8217;s just the first drag tax. But then to reach users, when a user searches for&#8230; Before Apple blocked Fortnite on iOS, when a user searched for Fortnite, the first result was always some competing game that&#8217;s utterly anti-user. Like you search for Steam for a game, and if that game&#8217;s on Steam, it&#8217;s the first result always because Steam&#8217;s not getting inshittified with advertising. Apple is, and they do that so they can make even more than 30%.

**** `[03:34:22]`: So, if you want to be the search&#8230; the first search result for your game, you&#8217;re probably paying more like 45%. If you want to reach users on social media, you&#8217;re paying another 20%. So, literally, something like 70% of the revenue for your game is just going into junk fees to acquire users and get them in your game. And the money that&#8217;s left over is only enough to fund these games with rather abusive practices that do not look to normal gamers like games for the most part.

**** `[03:34:47]`: Now, there are some exceptions. There are some great games on iOS, and there&#8217;s some games with good practices, but the engine has been really corrupted in a way that competition would fix. If you unleashed lots of competing stores on iOS, then you&#8217;d have lots of awesome options, and you&#8217;d have much better deals and much better prices.

**Lex Fridman** `[03:35:04]`: I had a quick chat with Matthew. He asked me to ask you this question of why don&#8217;t more companies fight Apple in the way openly and totally as Epic has been? What makes you Epic so unique in this regard? And I should say, I think everything you said I agree with fully. I think what Apple is doing is just wrong.

> **译**：莱克斯·弗里德曼：我和 Matthew 进行了简短的交谈。他让我问你这个问题：为什么没有更多公司像 Epic 那样公开、彻底地与苹果对抗？是什么让你（Epic）在这方面如此独特？我必须说，我认为你所说的一切我都完全赞同。我认为苹果正在做的事情是完全错误的。

**** `[03:35:26]`: I think Apple, in many dimensions, is an incredible company. They have brought so much good for the world. In this regard, I just think it&#8217;s straight-up wrong what they&#8217;re doing that they&#8217;re not providing the value of 30%. And even if they were the monopolization, the centralized control without competition is wrong. Anyway, why are you fearlessly Apple on this and other companies don&#8217;t seem to want to step up?

**Tim Sweeney** `[03:35:58]`: All companies are terrified of Apple because Apple can destroy their business. Epic was in a unique position with Fortnite, first of all, having the biggest game in the world at the time we started the fight with Apple. And second of all, having a majority of our users playing on PC and console meant that if we lost access to iOS during a fight, then we would still be able to survive. That set Epic apart. Spotify, Facebook, you name the top 10 mobile apps, I think none of them would be able to survive without Apple. Literally, their business would be destroyed if Apple blocked access to them.

> **译**：蒂姆·斯威尼：所有公司都对苹果感到恐惧，因为苹果可以摧毁它们的业务。首先，Epic 处于独特的位置，因为在与苹果开始斗争时，我们拥有世界上最大、最火的游戏 Fortnite。其次，我们的绝大多数用户都在 PC 和主机上游玩，这意味着如果在斗争期间我们失去了对 iOS 的访问权限，我们仍然能够生存下来。这让 Epic 与众不同。Spotify、Facebook，随便挑出前十大移动应用，我认为它们中没有一个能够在没有苹果的情况下生存下来。如果苹果阻止对它们的访问，它们的业务将会被字面意义上摧毁。

**** `[03:36:40]`: And Apple is incredibly clear with developers that they&#8217;re willing to deprive all users of access to any app if they get in a fight. And if you look at how they dealt with Epic, they were not just legally maneuvering with the intent of winning the court case against us. They were also sending a message to all developers in the world. &#8220;We will destroy your business, or we will try our best if you fight us.&#8221; And a very small number of vocal developers have been willing to speak up, and Apple was actually refrained from crushing their businesses when they weren&#8217;t violating any Apple policies.

**** `[03:37:18]`: And that took a bit of discipline, which I think is also amount of calculation by Apple. They couldn&#8217;t survive being seen as the company killer, that, &#8220;If you criticize this will crush your company.&#8221; But the other thing Apple has that they can and will readily deploy against every developer is soft power. When they take 30%, and advertising is so expensive, soft power by Apple like approving your updates faster or slowing down all of your updates by a couple of weeks can also have a dramatic effect on your ability to compete successfully.

**** `[03:37:51]`: And Apple, it&#8217;s a very long history of playing cat-and-mouse games with developers. It&#8217;s like, what, a developer isn&#8217;t in Apple&#8217;s good graces, so just slow down the updates. So they&#8217;ve been slowing down updates for several major tech companies, sometimes for weeks, sometimes for months, without all going under the radar because everybody&#8217;s afraid to challenge them publicly. And so, Apple&#8217;s wielding a soft power can change a company&#8217;s economics for the worse enough to deter almost any public company.

**** `[03:38:19]`: And Epic is in the fight because I firmly believe that something like the metaverse will only arise. It&#8217;s something like a billion-plus user real-time 3D social ecosystem that grows to encompass potentially all or most major games by all major developers tied together into an open economy where they all participate as peers, and they all compete to give users the best deals, and they grow and do business with their customers directly. That thing can only exist if the and Google gatekeeping monopolies are lifted.

**** `[03:38:55]`: And it&#8217;s not just the 30% fees. 30% fees are economically ruinous, but they impose other levels of control. Apple prevents all web browsers on iOS from implementing web standards better than Apple does. So, Apple has really limited data storage capabilities and 3D graphics capabilities on the iOS web APIs. So APIs, you can access from web apps running within a web browser, and that&#8217;s to intentionally cripple those apps to ensure that they can&#8217;t possibly compete with native apps.

**** `[03:39:27]`: And by depriving web apps of those features, they prevent web apps from being competing with native apps. Well, Apple, if they treat the metaverse the way they treat the web, they&#8217;ll say, &#8220;You can only use Apple&#8217;s metaverse engine. Unreal Engine is disallowed.&#8221; And then they can impose all of their own limitations on the metaverse to force all commerce through Apple or force it to be so uncompetitive and lousy that it can&#8217;t compete.

**** `[03:39:51]`: And they have this giant array of these anti-competitive techniques that they use to disadvantage other app developers, saying only Apple can build certain kinds of apps or only Apple can integrate certain features in Europe, even where the DMA law requires Apple to allow competing stores, they say, &#8220;A store can only be a store. You can&#8217;t build a store into Facebook, you can&#8217;t build a social network into a store.

**** `[03:40:13]`: A store must only be a store because a store that&#8217;s more than a store might be able to compete with us more effectively.&#8221; It&#8217;s just a giant&#8230; To use the Soviet term, it&#8217;s a defense in depth strategy where they&#8217;ve constructed a massive series of barriers. Each are fatal to any attempt to compete so that even if one barrier is overcome, the others remain in place and shut down the whole scheme.

**** `[03:40:34]`: And that&#8217;s playing out in Europe, where Apple has enabled us to launch the Epic Game Store but has made it so difficult and uncompetitive both for Epic and for clients who we want to do business with that it has no chance of success until the European Union starts to really enforce the DMA law and impose harsh and serious penalties on Apple to force compliance.

**Lex Fridman** `[03:40:56]`: I think it should be said, once again, I think it&#8217;s wrong what they&#8217;re doing there and I hope there&#8217;s public pressure and government pressure for them to open up the platform. I believe, as a person who loves Apple, I believe this is also good for Apple. There&#8217;s the natural thing in companies to want to close and control and crush competition, but Apple is full of brilliant engineers, open it up and win. It&#8217;s going to create the right kind of competitive incentive to make the Apple Store better to make&#8230; because they&#8217;re great at creating great interfaces, but competition will sharpen the sword. I mean, it is just going to make everything much better. So I do hope there&#8217;s a lot of public pressure, and I appreciate that you&#8217;re speaking out in this way, sort of putting that pressure and letting people know it&#8217;s okay to say that this is wrong.

> **译**：莱克斯·弗里德曼：我认为应该再次重申，我认为他们在那里做的事情是错误的，我希望有公众压力和政府压力迫使他们开放平台。作为一个热爱苹果的人，我认为这对苹果也是有好处的。公司有一种自然的倾向，想要封闭、控制和压制竞争，但苹果充满了才华横溢的工程师，开放它并赢得胜利。这将产生正确的竞争激励，让苹果商店变得更好，使……因为他们在创造出色的界面方面非常在行，但竞争会磨砺宝剑。我的意思是，这会让一切都变得更好。所以我确实希望有很大的公众压力，并且我很感激你以这种方式直言不讳，施加这种压力，并让人明白说这是不对的并没有错。

**Tim Sweeney** `[03:41:58]`: Thanks. Competition makes everybody better. You have a monopoly that&#8217;s forced to compete. Suddenly, the monopoly&#8217;s products get much better, the offerings to consumers get much better. You see so many areas where Apple could be the best, but what they have is just really, really lousy, and it&#8217;s this old guard of leadership who is clinging to these old policies, turning themselves into the enemy of every developer, every regulator, and I think it&#8217;s ultimately massively to their detriment.

> **译**：蒂姆·斯威尼：谢谢。竞争让每个人都变得更好。一个被迫竞争的垄断企业，突然之间，垄断企业的产品变得好得多，向消费者提供的产品也变得好得多。你看到了很多领域，苹果本可以成为最棒的，但他们拥有的东西却非常、非常糟糕，这是一群固守旧政策的老派领导层，把自己变成了每一个开发者和监管机构的敌人，我认为这最终对他们自己极其有害。

**** `[03:42:24]`: And I can&#8217;t wait for a new generation to come in and paint a bright path to the future. We were&#8230; Epic was an awesome partner to Apple for more than a decade of demos and partnership and technology usage together, and we did amazing things together. I&#8217;d love nothing more than to have that Apple. I mean, and bringing back Steve Wozniak&#8217;s original views. Just the Apple II was such an amazing thing. It&#8217;s a completely open platform.

**Lex Fridman** `[03:42:51]`: Mm-hmm.

> **译**：莱克斯·弗里德曼：嗯-hmm。

**Tim Sweeney** `[03:42:52]`: The manual to the Apple II included a listing for all the ROMs, the source code to the ROMs. You could understand exactly what was happening there, and you could learn from it. It included a hardware schematic of the entire computer so you could learn how to make a peripheral and plug it in an open ecosystem, and that&#8217;s the awesome Apple. That company would be the best company in the world again. I think the current one is just on the wrong side of history and needs to change.

> **译**：蒂姆·斯威尼：Apple II 的手册中包含所有 ROM 的列表，即 ROM 的源代码。你可以准确理解那里发生了什么，并从中学习。它包含了整台计算机的硬件原理图，以便你了解如何制作外设并将其插入一个开放的生态系统中，这才是那个令人惊叹的苹果。那家公司将再次成为世界上最好的公司。我认为现在这家公司正处于历史错误的一边，需要做出改变。

## Epic Games Store

**Lex Fridman** `[03:43:17]`: Well, I hope Epic and Apple find a path forward together and flourishing together, and Apple embraces competition better. One of the things I admire about this conversation that you mentioned, Steam a bunch, with kind word supportive and basically never mentioned Epic Game Store. I love that. So I really love that. It really embodies the fact that you want variety, you want freedom for people to choose the best thing, and, in so doing, create this large network of humans interacting freely with each other. Okay.

> **译**：莱克斯·弗里德曼：嗯，我希望 Epic 和苹果能找到一条共同前进、共同繁荣的道路，并且苹果能更好地拥抱竞争。我钦佩这次谈话的一点是，你多次提到了 Steam，言辞中充满了支持，而基本没有提到 Epic 游戏商城。我喜欢这一点。所以我真的很喜欢它。它真正体现了这样一个事实：你想要多样性，你想要人们自由选择最好的东西的自由，并在这样做的过程中，建立起这个人类彼此自由互动的大型网络。好吧。

**** `[03:43:55]`: That said, one of the competitive pressures that Epic has created a few years ago was by launching the Epic Game Store. And instead of Steam&#8217;s 30% revenue cut, you went with 12% revenue cut creating the competitive pressure saying, &#8220;Listen, this shouldn&#8217;t be that high of a cut,&#8221; which I thought was amazing. This is a brilliant idea, and I think it still is a brilliant idea. It&#8217;s wonderful. Now, in preparing for this conversation, I looked on the internet, and I saw there&#8217;s a lot of criticism of EGS, Epic Game Store. First of all, I should say, the internet is full of drama and criticism. There&#8217;s not enough celebrating of awesome shit.

**** `[03:44:46]`: That if I can ask the internet as a blob one request, can we just celebrate awesome shit and also criticize, but just like there&#8217;s not enough celebration. Anyway, the two directions of criticism is just straight up, &#8220;The launcher interface is clunky and lacks a lot of the features of Steam.&#8221; And then the second set of criticism is the exclusive contracts which were made with some of the games that are on Epic Game Store. So, first, huge props on the 12%. Maybe you could speak to the vision of that. And second, can you comment on those two criticisms?

**Tim Sweeney** `[03:45:31]`: Sure, yeah. I think one of the reasons that people characterize the Epic Games Launcher is clunky is because the Epic Games Launcher is clunky, and we need to improve this. There&#8217;s a lot of work going on there, and I wish we&#8217;d gotten better at addressing quality-of-life features and prioritize them above all of the other features because Steam has 15 years of built-up work by many of the best programmers in the whole industry working on that, a much larger team working on Steam and a lot more time working on it.

> **译**：蒂姆·斯威尼：当然，是的。我认为人们将 Epic 游戏启动器描述为笨拙的原因之一，是因为 Epic 游戏启动器确实很笨拙，我们需要对此进行改进。那里的工作有很多，我希望我们在解决生活质量功能并将它们置于所有其他功能之上时能做得更好，因为 Steam 拥有全行业许多最优秀的程序员长达 15 年的积累，有一个更大的团队在为 Steam 工作，并且在上面投入了更多的时间。

**** `[03:46:09]`: And so we&#8217;ve had to make a lot of prioritization decisions about what do we support with the Epic Game Store and when, and a lot of the time, it&#8217;s been supporting commercial features like merchandising, offering multiple versions of a game for sale, and offering upgrades from the regular edition, the deluxe edition, and other things that partners work and other priorities have been quality of life and launcher load times and other things. And we&#8217;ve not put enough emphasis on the quality of life features. We&#8217;ve recognized this very clearly multiple times and we&#8217;ve gone through multiple refactorings, but that&#8217;s definitely been a disappointment to us and to a lot of users. And I think one thing we had to&#8230; it took us a while to realize was it&#8217;s not ununiform. Depending on your proximity to a CDN and the size of your game collection, it can be either awesome or really clunky. And the users for whom it&#8217;s really clunky are the people. I think [inaudible 03:47:04] large part of the complaints.

**Lex Fridman** `[03:47:05]`: They&#8217;re going to speak up. And I should also say that the Steam Launcher, for a long time from my memory, but also just looking online, was also very clunky in the beginning.

> **译**：Lex Fridman：他们会畅所欲言的。而且我也应该说，根据我的记忆以及在线查询的情况，Steam 启动器在早期其实也非常笨重。

**Tim Sweeney** `[03:47:15]`: Yeah. And one of the criticisms of Epic Game Store from the beginning was, &#8220;You don&#8217;t have all of the features of Steam,&#8221; but we very much don&#8217;t want to have all of the features of Steam. Steam has forums dedicated to your game, and we decide we don&#8217;t want to create forums. And our partners, when we talk to them, generally didn&#8217;t want us to create Epic Game Store forums for their games because there&#8217;s already channels that they prefer to them.

> **译**：Tim Sweeney：是的。Epic 游戏商城（Epic Games Store）从一开始受到的批评之一就是“你们没有 Steam 的所有功能”，但我们其实非常不想拥有 Steam 的所有功能。Steam 拥有专属的游戏论坛，而我们决定不建立论坛。而且我们的合作伙伴在与我们交流时，通常也不希望我们为他们的游戏创建 Epic 游戏商城论坛，因为他们已经有了更偏爱的渠道。

**** `[03:47:36]`: There&#8217;s social media and a number of platforms, and there&#8217;s Reddit, and there&#8217;s lots of places for gamers to discuss their game, and they prefer those discussions to be there. And so it&#8217;s very much not our goal to mimic everything of Steam, but we do want to have all of the convenience features that makes it easy and fun to use [inaudible 03:47:54] Steam. So there&#8217;s a long journey ahead. But we continue to reinvest it, and we&#8217;re working to build a multi-billion dollar business there and think we&#8217;ll succeed.

**** `[03:48:04]`: Already, the Epic Game Store supports an immense amount of Epic games commerce in Fortnite on PC. Now, on Android and iOS and the European Union too. So it&#8217;s a forever facet of the industry, and we are never losing heart in it. And we think, at some point, I really feel that the benefits of the Epic Games approach are going to outweigh the benefits of the Steam approach, especially as gaming becomes multi-platform. One of the things that really sucks for all gamers is that you have a lot of friends in the real world.

**** `[03:48:37]`: Some have&#8230; Everyone has different platforms. Your Steam friends aren&#8217;t connected to your Xbox friends, and they&#8217;re not connected to your PlayStation friends or your Nintendo friends. And so you&#8217;re very much bottling up PC gaming into kind of a hard-core group of PC-only folks and making all of the other aspects of it difficult. A lot of games have flocked towards Discord, which is a mess in itself because can now your Steam name is not your Discord name, and that&#8217;s not your PlayStation name.

**** `[03:49:01]`: And so now you have three&#8230; two people in a game, and they have four different identities, and that sucks. Our aim for that is with Epic online services, and the social systems that we built for Fortnite opened up to all developers to have cross-platform social features be super easy and free for all developers. This is not something we&#8217;re trying to gatekeep or rent-seek on or lock people into. It&#8217;s just a way that we&#8217;re making social gaming easier for everybody.

**** `[03:49:29]`: As more and more games follow the Fortnite approach of being multi-platform, especially multiplayer games, Metcalfe&#8217;s Law is a very real phenomena in the industry. It&#8217;s the thing that&#8217;s upending some games and causing growth in other games. It is the number one trend for pervading the world of gaming today. And it says that your game is quadratically more valuable the more percentage of a user&#8217;s real-world friends they can connect to.

**** `[03:49:55]`: Your game vastly benefits by connecting all of its players together and not segregating them off into different online platform populations and so on. And so I think the future trend is in that direction. I wish Valve had opened up Steamworks to just work on all platforms. They could have easily done it. We did it. But they seem to be using it as a lever to keep people locked into the Steam PC Game Store.

**** `[03:50:20]`: And that&#8217;s going to be a long-running battle because there&#8217;s always a very toxic group of Steam users who they even created an entire sub-Reddit dedicated to criticizing Epic and our store, and they create basically harassment campaigns at times against developers who use Epic online services. Developers do that so they can their players across platforms and have friends across platform and voices across platforms, but suddenly, that&#8217;s trying to be turned into a negative.

**Lex Fridman** `[03:50:52]`: It&#8217;s clear that Epic wants developers to win, wants gamers to win, and wants Steam to do awesome also. And in the competition between Steam and Epic Game Store, create awesome stuff together. I mean, there just&#8230; it&#8217;s obvious to me if you don&#8217;t read this stuff online, but online, it&#8217;s like there is just negativity that I don&#8217;t think is constructive in general.

> **译**：Lex Fridman：显然，Epic 希望开发者赢，希望玩家赢，也希望 Steam 做得同样出色。在 Steam 与 Epic 游戏商城的竞争中，大家共同创造出不起的内容。我的意思是，如果你不看网上的这些言论，这就显而易见；但在网上，却存在着一些我认为总体上毫无建设性的消极情绪。

**** `[03:51:24]`: I actually give a big sort of positive thank you and props for the push to multi-platform that was always there with&#8230; for Fortnite, perhaps before the pressure that Epic created on breaking the barriers of Xbox and PlayStation and PC and being multi-platform. I got a chance to play with Fortnite a little bit with you and all the people in the group. By the way, awesome interface, audio chat really fun. But you could see a couple of PC folks, a PlayStation person, the Xbox person all together.

**** `[03:52:02]`: We can&#8217;t really tell what they&#8217;re using except for a little icon and it&#8217;s nice. It&#8217;s like all these barriers that we&#8217;ve created with these platforms are gone. Poof. And you creating the pressure with Epic Game Store and just everything you&#8217;re doing with Fortnite platform, it&#8217;s really nice. There&#8217;s no reason to create these silos because, ultimately, you should put the gamer first and let everybody interact with actual real-life friends and make new friends across the entire network of humans. So anyway, thank you for that. Thank you for creating that pressure.

**Tim Sweeney** `[03:52:38]`: Thanks. Yeah, that was an interesting time. Sony had her long-running policy preventing cross-platform play, and we had a long series of conversations, which got pretty harsh towards the end. But Sony ultimately came around, and they opened up PlayStation, and through a series of private conversations, they did the right thing. Not only that, our partnership with Sony has increased since that argument back in 2018, and we&#8217;ve gotten closer and closer and done ever more things with Sony.

> **译**：Tim Sweeney：谢谢。是的，那是一段有趣的时光。索尼长期以来一直奉行阻止跨平台联机的政策，我们进行了长的一系列对话，到最后气氛变得相当严厉。但索尼最终回心转意，开放了 PlayStation，通过一系列私下沟通，他们做了正确的事情。不仅如此，自从 2018 年那场争论以来，我们与索尼的合作关系进一步加深，我们走得越来越近，与索尼共同做了更多的事情。

**** `[03:53:11]`: Brand IP, like the character from God of War, and other games coming into Fortnite and all kinds of crossovers. Massive Unreal Engine adoption and Sony for making games for making movies at Sony Pictures. Music partnerships with Sony Music. That&#8217;s been an absolutely wonderful relationship, and I think that stands as an awesome example of a company that, because of historic reasons, got stuck with a policy that no longer made sense for the future.

**** `[03:53:38]`: And following a serious discussion with a close partner righted it, and did an awesome thing, and now Sony is much better off, and Epic&#8217;s better off, and all game developers are better off and the whole console industry, I think, it&#8217;s a lot stronger now than it would&#8217;ve been if these silos [inaudible 03:53:54] to be playing out. And despite the kind of potential concern that maybe blocking platform play with Xbox gave Sony an advantage, Sony has actually grown in market share relative to Xbox since that time.

**** `[03:54:07]`: And so you can&#8217;t say that anything but goodness came of that time. And I think a better version of Apple would&#8217;ve received&#8230; The email I sent to senior Apple management and been like, &#8220;Huh, there&#8217;s an issue here. We should have a discussion. We should reconsider this. We should listen.&#8221; And, yeah, they didn&#8217;t. And that&#8217;s why we&#8217;re in the midst of a five-year battle with Apple and in the&#8230; hopefully still the early days of a 15-plus year partnership with Sony.

**Lex Fridman** `[03:54:38]`: Come on, Apple, we love you, Apple. Do a little bit better. The second line of criticism that I mentioned, the exclusive contracts with some of the games, can you just speak to that because, in so much of the journey of Epic, you&#8217;ve been sort of against exclusivity?

> **译**：Lex Fridman：拜托，Apple，我们爱你，Apple。稍微做得更好一点吧。我提到的第二类批评是关于某些游戏的独占合约，你能谈谈这个吗，因为在 Epic 的整个发展历程中，你其实一直是反对独占的？

**Tim Sweeney** `[03:54:54]`: Let&#8217;s back up and talk about the principles at work here. Apple forcing other companies to use their payment service is a cursive decision by Apple. But if Apple convinced other developers to use their payment service by offering benefits or a better deal or funding or any other positive incentive, then that would be perfectly fine. One is preventing competition, and the other is actual competition.

> **译**：Tim Sweeney：让我们回过头来谈谈这里起作用的原则。Apple 强迫其他公司使用其支付服务，这是 Apple 的一项强权决策。但如果 Apple 通过提供福利、更好的协议、资金或任何其他积极的激励措施来说服其他开发者使用其支付服务，那将是完全可以接受的。一个是阻止竞争，而另一个是真正的竞争。

**** `[03:55:26]`: Epic has never forced any developer into any sort of exclusivity relationship. Rather, we&#8217;ve offered developers payment or incentives or marketing or any number of things of value to them in exchange for coming to our store exclusively, and it&#8217;s their game. So it&#8217;s entirely and rightfully up to them to decide how to distribute it and to make the decisions about their business. It&#8217;s their game.

**** `[03:55:53]`: If they want to distribute it through Steam, they can. If they want to distribute it through Epic exclusively, they can. If they want to distribute it through both, then they could do that as well. And if we pay them money or other things of value in exchange for them coming exclusively to the Epic Game Store, I think that&#8217;s their right. And this isn&#8217;t an example of Epic, an underdog with a tiny fraction of Steam&#8217;s market share, working to proactively compete with Steam by offering a better supply of games.

**** `[03:56:21]`: And some consumers who prefer Steam might prefer that the game be on Steam, but the developer in each case is decided that they believe they would benefit more by doing this exclusive deal in exchange for benefits than by being on Steam. One of the key exhibits in the Epic-Google trial was its opening exhibit, which was trying to point out to the jury in the trial the benefits of exclusives. Imagine a new store popping up. The store has a big sign outside of it, &#8220;We&#8217;re the new store. We have everything that the other store has, and it&#8217;s at the same price.&#8221;

**** `[03:56:58]`: Are you going to go to the new store? No. Nobody&#8217;s going to switch from Steam if Steam has all of the same games as the competing store and everything&#8217;s priced in just the same. And so, we looked at initially two ways of competing with Steam strongly. We wanted to sell games at a better price than Steam by agreeing on the amount of money we pay each game developer. If we&#8217;re going to&#8230; If the game&#8217;s going to sell for $50 and we take 12%, we&#8217;d actually lower the price and potentially even lose some money to offer a better deal.

**** `[03:57:29]`: Well, we tried to pursue this, but very quickly, every developer told us that they wouldn&#8217;t agree to better pricing because if they did, then Steam would stop giving them marketing featuring and benefits, and the console makers would be mad, and all their relationships would be harmed. And so there&#8217;s an undercurrent of powerful platforms and ecosystems encouraging developers not to compete on price. So, not being able to compete on price, we decided to compete on by doing exclusive deals, and we-

**** `[03:58:03]`: We decided to compete on supply by doing exclusive deals, and we signed a lot of them. Paid developers lots and lots of money. I think we distributed over a billion dollars in net expenditures to developers beyond the revenue we actually made from games in order to get a whole lot of exclusive games. Some are successful, some weren&#8217;t. Borderlands did awesomely on the Epic Games tour, and we and Gearbox felt that it did just as well through Epic as it would&#8217;ve done on Steam because the players who wanted Borderlands wanted Borderlands and they came and got it. Whereas a lot of other games, some smaller games especially that didn&#8217;t have a dedicated audience that was absolutely going to play the game, typically benefited from exposure on Steam. They were reaching an audience that wouldn&#8217;t have reached organically. And so some of them in the end, we and they concluded that they did worse by being on the Epic Games tour exclusively in terms of reaching fewer customers.

**** `[03:58:52]`: And we had these limited time exclusives. When they ran out, they put their games on Steam and lots of data was gathered to understand what worked. And this worked well for some games, didn&#8217;t work for other games, but companies seeking to compete, especially underdogs seeking to compete, have to offer some unique value, have to offer something that&#8217;s not available through the competitors. And I get that Steam users they just prefer using Steam and buying games on Steam, want to have their library in one place don&#8217;t like this. But you&#8217;re never going to have competition for better deals if you don&#8217;t support the competitive mechanisms that allow competitors to come about. And I think if Valve were forced through Epic Games Store&#8217;s success to compete with Epic Games Store, then developers would be getting a better deal. Consumers would be getting a better deal, and these 30% fees would be driven down quite a lot towards the actual costs that are required to support the stores.

**Lex Fridman** `[03:59:46]`: Yeah, I mean there&#8217;s a lot to be said there. I&#8217;ve gotten to watch Spotify try to do this with podcasts, enter as the underdog into the space and try to attract, they made exclusive deals with, for example, with Joe Rogan, where the podcast would only be published on Spotify. I personally think long-term, what I would love to see for EGS, for Epic Games Store, is to not do any exclusivity, similar to what Spotify is doing now. Even with Joe Rogan, they let go, it&#8217;s wide open. And instead compete on the space of just the non-clunkiness of the interface, because the foundation of what Epic Games Store represent with 12% is just philosophically. So you&#8217;re also competing on the sort spiritual realm of what it stands for ethically.

> **译**：Lex Fridman：是的，我的意思是这其中有很多话要说。我曾看着 Spotify 试图在播客领域这样做，作为弱势挑战者进入该领域并试图吸引受众，他们与乔·罗根（Joe Rogan）等人达成了独家协议，例如该播客只能在 Spotify 上发布。我个人认为从长远来看，我希望 EGS（Epic 游戏商城）做的是不做任何独占，类似于 Spotify 现在所做的那样。即使是对于乔·罗根，他们也放开了，完全公开。相反，要在界面不笨重的空间中进行竞争，因为 Epic 游戏商城以 12% 的抽成所代表的基础在哲学上就是如此。所以你也是在它所代表的道德精神领域进行竞争。

**** `[04:00:49]`: That&#8217;s also a really powerful way to win. Now that there&#8217;s enough number of people using Epic Games Store to drift away, to move away from exclusivity, it&#8217;s understandable that it&#8217;s needed for the competition for the underdog to enter the scene, but it goes against the freedom, the free spirit of choice that I think you represent in a lot of the decisions you&#8217;ve made, which is making the games cross-platform and just, yes, giving freedom to the developers, giving freedom to the gamers to choose. So in that way, I think exclusivity a little bit goes against that.

**Tim Sweeney** `[04:01:30]`: Well, here&#8217;s the conundrum. The exercise of soft power by all of the competing stores has made it intractable for almost any developer to offer a better price through the Epic Games Store than through Steam. You can imagine that if the effective Epic revenue sharing 12% to developers was that games just cost 22% less on Epic Games&#8230; Sorry, 18% less on Epic Games Store, that that would actually start to reshape consumer behavior significantly. People would start coming here for the better deals. But I feel like Steam giving developers nasty phone calls and so on, when they propose to do that, prevents developers from passing on savings to consumer.

> **译**：Tim Sweeney：嗯，这里的难题在于。所有竞争商店行使软实力的方式，使得几乎没有任何开发者能够通过 Epic 游戏商城提供比通过 Steam 更优惠的价格。你可以想象，如果 Epic 对开发者的实际分成是 12%，即游戏在 Epic 游戏商城上的售价便宜 22%……抱歉，在 Epic 游戏商城上便宜 18%，那么这实际上将开始显着重塑消费者的行为。人们会开始因为更优惠的价格来到这里。但我觉得 Steam 在开发者提议这样做时给他们打不友好的电话等等，阻止了开发者将节省的成本让利给消费者。

**** `[04:02:15]`: Then what&#8217;s the mechanism that drives users away from the incumbent store to the store that offers a better deal? If basically developers are fearful of competing on price through stores, what can possibly be done to get a dominant store with something like 90% of revenue share among multi-publisher stores in line so that a much, much smaller store can compete? I think some answer is required there. A better UI is great. Steam is super polished. Epic Games Store in time will hopefully be as polished. How does that overcome the fact that your entire library over the past 15 years is there, if developers have been afraid to exercise their own economic interests? Because it&#8217;s in a developer&#8217;s interest to sell on Epic and get 18% more of the revenue. I think there&#8217;s a real power to incumbents. It&#8217;s very hard to overcome for just being there and being as good.

**Lex Fridman** `[04:03:25]`: Ultimately, where I hope it converges to is less exclusivity and where the competition can be the kind I love the most, which is on the UI, on the experience, and then on the Steam side, on the 12%. So it can go from 30% and start to support the developer by lowering it from 30% closer to 12%. So anyway, I&#8217;m a big supporter and I don&#8217;t like the criticism of Epic Games Store, but I also have to say that I don&#8217;t love the exclusivity, but I understand the reality of the world is that you have to have some mechanism to get people to switch, or not to switch, but to at least get some of their games to try out, to experience, to allocate some of their library to the underdog. So I totally understand and hope the UI keeps improving.

> **译**：Lex Fridman：归根结底，我希望它收敛到的方向是减少独占，并且竞争可以成为我最喜欢的类型，即在用户界面上、在体验上，然后在 Steam 这一边，在 12% 的抽成上。因此它可以从 30% 开始，并通过将抽成从 30% 降低到接近 12% 来开始支持开发者。无论如何，我是一个坚定的支持者，我虽然不喜欢对 Epic 游戏商城的批评，但我也不得不说我并不喜欢独占，但我理解世界的现实是，你必须有一些机制来让人改变，或者说不是改变，而是至少让他们的一些游戏来尝试、体验，将他们的部分游戏库分给这个弱势挑战者。所以我完全理解，并希望用户界面能不断改进。

**Tim Sweeney** `[04:04:30]`: Thanks. One more bit on that exclusivity point is that when we told Google that we were going to launch Fortnite outside of Google Play and go into competition with them, they viewed exclusivity as such a powerful competitive force that they went around to the top 30 publishers and paid out hundreds of millions of dollars-

> **译**：Tim Sweeney：谢谢。关于独占这一点，还有一点要说的是，当我们告诉 Google 我们将在 Google Play 之外推出《堡垒之夜》（Fortnite）并与他们展开竞争时，他们认为独占是一种如此强大的竞争力量，以至于他们找到前 30 名发行商，并支付了数亿美元……

**Lex Fridman** `[04:04:52]`: Oh, boy.

> **译**：Lex Fridman：哦，天哪。

**Tim Sweeney** `[04:04:52]`: &#8230; to them in order to agree not to do exclusive deals with competitors. And that was called Project Hug. H-U-G. Hold developers close. And that was one of the major pieces of evidence on which the jury found their practices to be illegal and anti-competitive. And the one more data point on that, we talk about 30% and there&#8217;s always a lot of people defending Steam. &#8220;Well of course they have more costs because they have more features than Epic.&#8221; We have data on that that&#8217;s very detailed. The all-in cost of operating the Google Play Store, stocking it, maintaining it, the software, the entire ecosystem is around 6% of revenue. So in a competitive market, would a company whose cost is 6% be able to charge 30%? Absolutely not. And Apple&#8217;s costs are similar. Apple runs an even more efficient and lean operation than Google. So their costs are also likely in the range of 6% all in. They market up from 6% to 30%. Only a monopoly can do that. Look at competitive businesses, they have a margin of a few percentage. The numbers there are strikingly supportive of just outright anti-competitive market distortions.

> **译**：Tim Sweeney：……给他们，以换取他们同意不与竞争对手达成独占协议。这被称为“抱抱计划”（Project Hug，H-U-G，意为紧密团结开发者）。这是陪审团裁定他们的做法非法且具有反竞争性的主要证据之一。关于这一点，还有一个数据点，我们讨论的是 30% 的抽成，总是有很多人在为 Steam 辩护：“嗯，当然他们的成本更高，因为他们比 Epic 有更多的功能。”我们有非常详细的关于这方面的成本数据。运营 Google Play 商城、上架、维护、软件以及整个生态系统的全包成本约为收入的 6%。因此，在一个竞争激烈的市场中，一家成本为 6% 的公司能够收取 30% 的费用吗？绝对不能。Apple 的成本也类似。Apple 运营的效率甚至比 Google 还要高、还要精简。因此，他们的全包成本也可能在 6% 的范围内。他们将价格从 6% 标记到 30%。只有垄断企业才能做到这一点。看看竞争激烈的企业，它们的利润率只有几个百分点。这些数字惊人地支持了彻头彻尾的反竞争市场扭曲。

## Future of gaming

**Lex Fridman** `[04:06:16]`: Okay. What do you think is the future of the gaming industry? So well you&#8217;ve said to me a bunch of exciting stuff about indie developers, so do, what are called AAA video game companies, so these big gaming companies, do they have a future? What is their role? How do you see in the next five, 10, 20 years the evolution of these big companies and indie developers?

> **译**：Lex Fridman：好的。你认为游戏行业的未来是什么？你曾向我透露过很多关于独立开发者的令人兴奋的事情，那么，所谓的 3A 级视频游戏公司，即这些大型游戏公司，它们还有未来吗？它们扮演什么角色？在接下来的五、十年、二十年里，你如何看待这些大公司和独立开发者的演变？

**Tim Sweeney** `[04:06:42]`: Yeah, there&#8217;s one constant in gaming that I think the industry manages to lose sight of from time to time astonishingly, and that&#8217;s fun. And people play games for fun.

> **译**：Tim Sweeney：是的，游戏界有一个常数，我认为这个行业时不时会惊人地忽视它，那就是“乐趣”。人们玩游戏是为了获得乐趣。

**Lex Fridman** `[04:06:51]`: Yes.

> **译**：Lex Fridman：是的。

**Tim Sweeney** `[04:06:51]`: Our whole job is to deliver fun. And when you look at a lot of the games that failed recently, they just didn&#8217;t deliver fun or they didn&#8217;t deliver fun in a manner that was nearly competitive with the other sources of fun just in people&#8217;s lives. And so at a basic level, we don&#8217;t need a terribly complicated theory to explain a lot of the malaise in the game industry. There&#8217;s just been a degradation of the capabilities of a lot of publishers, partly because of competition for talent. Companies like really vibrant game businesses like Epic or Riot or others, are hiring the best developers and accumulating them. And big tech companies are hiring the best game developers because there&#8217;s super talent there.

> **译**：Tim Sweeney：我们的全部工作就是传递乐趣。当你回顾最近失败的许多游戏时，它们就是没有提供乐趣，或者它们提供乐趣的方式与人们生活中其他乐趣来源相比根本没有竞争力。因此，在最基本的层面上，我们不需要一个极其复杂的理论来解释游戏行业中的许多萎靡不振。只是许多发行商的能力退化了，部分原因是对人才的竞争。像 Epic 或 Riot 这样充满活力的游戏业务公司正在聘用最优秀的开发者并积累他们。而大型科技公司也在聘用最优秀的游戏开发者，因为那里有超级人才。

**** `[04:07:32]`: And so in some cases the companies aren&#8217;t competing robustly or getting worse, they&#8217;re making games that are less fun. I think everything else that&#8217;s happened is kind of a sideshow to that. There&#8217;s always political drama and so on, but I think the just the core is a failure to deliver fun, and the nature of fun is changing. It turns out that playing a game together with your friends in a really socially engaging way with voice chat is just way more fun than playing a solitary game for the most part. And there are exceptions to that, but I think we&#8217;re seeing much, much more playtime shifting towards games you&#8217;re playing together with your friends. And not just random internet strangers who happen to play that game too, but the people you actually know in the real world. And that&#8217;s certainly been the case with me and with almost everybody I know who&#8217;s playing Fortnite or similar games.

**** `[04:08:21]`: And that has really significant effects in reshaping the whole game business because a single player game, if you have 20 people with 20 different opinions of which game to play, each one might buy a different single player game. But in a multiplayer game, if there are 20 games out, and each one might have their own completely individual preference and each one were independently choosing which game to play, each one might buy a different game, but they&#8217;re all realizing that they want to play together. And so what players are doing increasingly is playing a game they like and accept together with their friends, even if it&#8217;s not the game that every one of them might be preferring to play themselves. And that&#8217;s certainly the case in different Fortnite groups I play with from time to time. It&#8217;s like one player might have been preferring to play COD, one might have been preferring League of Legends, somebody else, something completely random, but it&#8217;s just so fun to play together, we&#8217;re doing that.

**** `[04:09:17]`: And that means that there&#8217;s really strong Metcalfe&#8217;s Law effect, in which games which are able to attract a large percentage of your friends are more able to attract you and not only attract, but also retain. And so I think Matthew Ball&#8217;s analysis of this over the years has really documented the trend towards, you can call it the metaverse or you can call it large scale multiplayer social gaming, he&#8217;s really documented this trend. And over the past year or so, it&#8217;s taken a really, really strong turn towards increasing rate of change, increasing numbers of players coming to Fortnite. We hit an all time high of 110 million monthly active users about a year ago.

**Lex Fridman** `[04:09:57]`: That&#8217;s crazy.

> **译**：Lex Fridman：太疯狂了。

**Tim Sweeney** `[04:09:59]`: Another close to peak this time. Roblox is bigger than ever, and this trend is players consolidating into multiplayer experiences that they play together. And we&#8217;re seeing another trend overlaid with that, which is like when an awesome single player game comes out or a smaller multiplayer game comes out, people often will treat it as a vacation. They&#8217;ll go off and play that game for a while, then come back. And I think Wukong was an awesome example of that, a wonderful game from a brilliant team in China. They made a game that&#8217;s like no Western players had really seen that type of thing done before and it was awesome and it did well, but most players play it for a while and move back on. And that can be lucrative. But a business that&#8217;s building that kind of game is going to have to build a new one every few years and build a business around that, while the other games continue to accrete users.

> **译**：Tim Sweeney：这次又是接近巅峰。Roblox 比以往任何时候都更加火爆，这个趋势反映出玩家正在向他们一起游玩的多人游戏体验靠拢。我们还看到了另一个与之叠加的趋势：当一款出色的单机游戏或较小的多人游戏推出时，人们通常会把它当成一次“度假”，去玩上一段时间，然后再回来。我认为《黑神话：悟空》就是一个极好的例子，这是来自中国一个才华横溢团队的精彩游戏。他们制作了一种西方玩家此前从未真正见见过的那种游戏，它非常棒而且表现出色，但大多数玩家玩了一段时间后又回到了原来的游戏。这当然可以很赚钱，但制作这类游戏的商业公司必须每隔几年就开发一款新游戏并围绕它构建业务，而其他游戏则在不断吸引并留住用户。

**** `[04:10:45]`: But when you have a large number of gamers migrating to a small number of games, the effect of that is increasing revenue for those games, increasing reinvestment. And there are things that Epic can do with a team of thousands of people building Fortnite internally, and tens of thousands contributing to Fortnite as independent creators. There are just things that can happen with that level of investment that can&#8217;t happen in a smaller game. And so there&#8217;s somewhat of an increasing winner-take-all dynamic where the biggest games reinvest more to make their games more fun, to gain fun at a faster rate than other games. And the industry is changing around that.

**** `[04:11:25]`: So I think the lesson for the game industry now is that there are really two big opportunities being pursued. There are big games, or games that have the potential to be really big multiplayer experiences that keep players around indefinitely for very long periods of time, and then there are just really good and small-scale games that people are taking a break from their big games for. And the trend there is going to be towards efficiently developing those games. You can&#8217;t build one of those games with a $300 million budget, but if you can do it with a $40 million budget, you can make a lot of money. So I think that&#8217;s the main reshaping going on and think that it creates a rather bleak outlook for a lot of the category of single-player games that don&#8217;t have a huge audience to reach. But this is just one of the really trends of restructuring the business around the technology and changes of the day.

## Greatest games ever made

**Lex Fridman** `[04:12:17]`: Okay, this is going to be a ridiculous question, but aside from the games you&#8217;ve created, what are some of the greatest video games ever created to you? What video games have been either impactful to you in your life or maybe you&#8217;ve seen created and you&#8217;re like, &#8220;Huh, that&#8217;s a beautiful art piece.&#8221; It could be in a totally different realm. Obviously for me, I return often to the single-player domain of role-playing games of the Elder Scrolls series Skyrim. That was like a world that they created, a recent game, Baldur&#8217;s Gate 3, that was a really incredible piece of work and art and doing a lot of innovative stuff, again in the single-player domain. Is there games like that outside the ones you&#8217;ve created?

> **译**：Lex Fridman：好吧，这个问题可能会显得有点荒谬，但除了你自己创造的游戏之外，对你而言，有哪些是有史以来最伟大的电子游戏？有哪些电子游戏对你的生活产生过影响，或者你看到它们被创造出来时会感叹：“哼，这是一件美丽的艺术品。”它可以完全属于不同的领域。显然，对我自己来说，我经常回归到角色扮演游戏的单机领域，比如《上古卷轴5：天际》。那是一个他们创造的世界；还有最近的游戏《博德之门3》，那真是一部令人难以置信的作品和艺术品，在单机领域同样做了很多创新。除了你亲手创造的游戏之外，还有这样的游戏吗？

**Tim Sweeney** `[04:13:07]`: I&#8217;m most impressed with the games that have created what appears to be a full living, breathing world. Games that give you the sense that you&#8217;re just a part of it and there&#8217;s a lot more happening and there&#8217;s always more. And it gives you the sense that you could go anywhere and do anything. Even though these games really do have finite limitations and there are places you can&#8217;t go, really creating that sense of wonder is just a magical thing. Like Zelda: Breath of the Wild.

> **译**：Tim Sweeney：我对那些创造出看似完整、生动、有呼吸感的世界的游戏印象最深。这些游戏让你觉得你只是其中的一部分，里面还有更多的事情在发生，而且永远有新鲜感。它给你一种你可以去任何地方、做任何事情的感觉。尽管这些游戏确实有其有限的局限性，有些地方你无法到达，但真正能创造出那种惊叹感是一件非常神奇的事情。比如《塞尔达传说：旷野之息》。

**Lex Fridman** `[04:13:39]`: Oh yeah.

> **译**：Lex Fridman：哦，是的。

**Tim Sweeney** `[04:13:40]`: Skyrim, Red Dead Redemption.

> **译**：Tim Sweeney：还有《天际》、《荒野大镖客》。

**Lex Fridman** `[04:13:42]`: Red Dead is great. Yeah.

> **译**：Lex Fridman：荒野大镖客太棒了。是的。

**Tim Sweeney** `[04:13:43]`: It&#8217;s like there&#8217;s an entire ecology simulator in there. I have a high school classmate that got into studying river ecology and he was commenting on, &#8220;This is one of the very few games that&#8217;s hydrologically sound.&#8221; They actually went to the effort of shaping the rivers to follow erosion dynamics and so on. The attention to detail, and there&#8217;s something there that&#8217;s big. It&#8217;s been funny journeying through the industry. I last designed a game in 1992. I&#8217;m not a game designer. I have a very open-minded view that the best game genre that will ever exist has not yet been invented. And as we get more technological capabilities and creatives people use that and hopefully empowered by higher productivity tools and so on that we&#8217;ll see more and more cool things emerge that we&#8217;d never dreamed possible. And the idea of a world simulator is actually really interesting there. It&#8217;s been tried a lot. It&#8217;s usually extremely slow and expensive to create, but over time, maybe we&#8217;ll get better at that and that will be a thing too.

> **译**：Tim Sweeney：就好像里面有一个完整的生态模拟器。我有一个高中同学后来去研究了河流生态学，他曾评论说：“这是极少数在水文上符合逻辑的游戏之一。”他们甚至煞费苦心地塑造河流，使其遵循侵蚀动力学等等。这种对细节的关注，其中蕴含着巨大的能量。回顾我在行业中的历程挺有趣的，我上一次设计游戏还是在 1992 年。我并不是一个游戏设计师。我有一个非常开放的观点，即有史以来最好的游戏类型尚未被发明。随着我们获得更多的技术能力，创意人员将利用这些能力，并且在更高生产力工具等的赋能下，我们希望看到越来越多的、我们曾经梦想不到的炫酷事物涌现出来。而世界模拟器的概念在其中其实非常有趣。人们已经尝试过很多次了，创建它的成本通常极高且极其缓慢，但随着时间推移，也许我们会在这方面做得更好，那也将成为现实。

**Lex Fridman** `[04:14:49]`: You said so many interesting things there. New City Builders.

> **译**：Lex Fridman：你在那里说了太多有趣的事情。比如新的城市建造游戏。

**Tim Sweeney** `[04:14:52]`: Yeah, civilization. It&#8217;s just mind-boggling that they&#8217;re building a game with that depth that can evolve so dependent on your actions.

> **译**：Tim Sweeney：是的，比如《文明》。能够构建一款具备如此深度、并且能够根据你的行动不断演进的游戏，真是令人匪夷所思。

**Lex Fridman** `[04:14:59]`: To do that, that scale of world, but to where you can step into it and be in it. I think Red Dead is a great example, but to do Red Dead Redemption in a way where you can walk around with friends at a large scale. And I guess what you have given so many years to is creating the tools that enable the artist to give that attention to detail that Red Dead does on several of the things. And once you do, there&#8217;s something magical about that. Once you give that attention to detail. I don&#8217;t know what it is, but the love of the artist comes through somehow and you can feel the care that they put into it.

> **译**：Lex Fridman：要做到这一点，要达到那种世界规模，同时还能让你亲自步入其中、身临其境。我认为《荒野大镖客》就是一个很好的例子，但如果能以一种让你能够与朋友在大规模范围内四处走动的方式来重现《荒野大镖客》……我想你多年来一直致力于为艺术家提供工具，让他们能够在多个方面展现出《荒野大镖客》那样的对细节的关注。一旦你做到了这一点，就会有一种神奇的东西从中诞生。一旦你给予了这种对细节的关怀，我不知道那是什么，但艺术家的爱会以某种方式透过作品传递出来，你能感受到他们倾注其中的心血。

**Tim Sweeney** `[04:15:52]`: That&#8217;s right. The best games have a soul. You can really sense it. Like Call of Duty has a very different soul than Fortnite, and it just kind of exudes not only in what you see in the game, but also in how players interact with it and interact with each other online. That&#8217;s a really fascinating thing I wish would be studied more.

> **译**：Tim Sweeney：没错。最优秀的游戏都是有灵魂的。你真的能感觉到。比如《使命召唤》的灵魂与《堡垒之夜》截然不同，它不仅流露在你所看到的画面中，还体现在玩家与游戏的互动方式以及他们在网上的互动方式中。这是一个非常迷人的现象，我希望人们能对它进行更多的研究。

**Lex Fridman** `[04:16:09]`: I think we talked about the soul on several fronts, right? I wish it would be studied more.

> **译**：Lex Fridman：我想我们在几个方面都谈到了灵魂，对吧？我希望人们能对它进行更多研究。

**Tim Sweeney** `[04:16:14]`: Yeah. These little game design decisions that the designers make have a profound impact on what players think of the game and see in the game. Fortnite Battle Royale always had a sense of mystery to it. You&#8217;re on this island, but you&#8217;re not sure exactly what&#8217;s happening here. There are all these houses, they&#8217;re abandoned. Why? And I&#8217;m not the secret holder, I&#8217;m not on the design team, I experience Fortnite as a player, but it really exudes a lot of that and a good spiritedness as well, because even when you&#8217;re eliminated in Fortnite, there&#8217;s not blood spurts and there&#8217;s not gibs, you&#8217;re just teleported out of the simulation. And often you end up losing the game in a way that&#8217;s hilarious enough that actually you&#8217;re laughing at it or you&#8217;re like respect to that player who just won because that was clever. And it creates a very different dynamic than these other games where players tend to be very positive towards each other.

> **译**：Tim Sweeney：是的。设计师所做的这些微小的游戏设计决策，对玩家如何看待游戏以及在游戏中看到什么有着深远的影响。《堡垒之夜》大逃杀模式一直带有一种神秘感。你身处这个岛上，但你并不确定这里到底发生了什么。这里有这么多的房子，它们都被废弃了。为什么？我不是秘密的掌握者，我也不在设计团队里，我只是作为一名玩家体验《堡垒之夜》，但它确实散发着很多这种神秘感，同时也充满了良好的精神风貌。因为即使你在《堡垒之夜》中被淘汰，也没有血腥四溅，也没有尸块横飞，你只是被传送出了模拟世界。而且你输掉游戏的方式往往足够搞笑，以至于你会对此哑然失笑，或者你会觉得：“向刚刚获胜的那名玩家致敬，因为那太聪明了。”它营造了一种与众不同的动态，让玩家之间往往倾向于保持非常积极的互动。

**** `[04:17:09]`: One of the things I like to do in Fortnite just to kind of gauge how the game is going, is I play fill squads, get match made with three other random players and play a game together. Sometimes they have voice chat, sometimes they don&#8217;t. And back when our matchmaking regions were bigger, I learned a little bit of battlefield Spanish so I could speak with the people who were down-

**Lex Fridman** `[04:17:27]`: Battlefield Spanish.

> **译**：Lex Fridman：……（注：此处原文提及Battlefield Spanish，上下文延续）

**Tim Sweeney** `[04:17:29]`: &#8230; as far south as Mexico City. And the positivity of the interactions there among every kind of person you might ever meet online were really quite impressive and completely unlike what you would see in a game like Call of Duty, where it&#8217;s always everybody&#8217;s got to be an edgelord.

> **译**：Tim Sweeney：……一直向南延伸到墨西哥城。那里每个人（无论你在网上可能遇到什么样的人）之间的互动都充满了正能量，这确实令人印象深刻，并且完全不同于你在《使命召唤》这样的游戏中看到的景象——在那里，每个人都觉得自己必须表现得很激进（edgelord）。

## GTA 6 and Rockstar Games

**Lex Fridman** `[04:17:49]`: I love online gaming culture. I have to ask you because it&#8217;s kind of like one of the legendary games is Grand Theft Auto. Speaking of the worlds that are just like&#8230; I mean, that&#8217;s its own thing, right? That&#8217;s that world, the characters, the style, the edginess, all of that. But the interesting thing about Grand Theft Auto VI to me that I want to ask you about is they took forever. It&#8217;s the six-month thing that you mentioned before. There&#8217;s some games like that just take years to bring to the conclusion. What can you say about that process that you eventually were able to take unreal to completion? If you were to look from the outside, why does it take Grand Theft Auto that long or other companies to take the games to conclusion? And what I mean, just insight into what that process is like.

> **译**：Lex Fridman：我非常喜欢在线游戏文化。我不得不问你，因为其中有一款传奇游戏就是《侠盗猎车手》（Grand Theft Auto）。说到那些宛如……我的意思是，那本身就是一种独特的存在，对吧？那个世界、那些角色、那种风格、那种剑走偏锋的锐利感，所有这一切。但《侠盗猎车手 6》最让我感兴趣、也我想问你的地方在于，他们花了太久的时间。这就是你之前提到的那六个月的规律。有些游戏就是需要花费好几年的时间才能最终完成。关于这个过程——你最终成功将《Unreal》（虚幻）带向了完成——你能说些什么？如果从外部来看，为什么《侠盗猎车手》或者其他公司需要花这么长时间才能完成游戏？我的意思是，能否让我们深入了解一下那个过程究竟是怎样的？

**Tim Sweeney** `[04:18:52]`: Making games is very hard, and especially when you&#8217;re pushing the boundaries of something. With Grand Theft Auto, it&#8217;s just the realism and feeling that you&#8217;re in this huge city and that anything can happen and it&#8217;s all living and breathing and you&#8217;re just a part of it. The level with which Rockstar has brought quality to that genre is astonishing. And when you&#8217;re building something at a level of quality and detail that&#8217;s never been achieved before, you can&#8217;t predict how long it will take. Whatever problems you&#8217;re solving today to get to the next iteration of quality on it, you don&#8217;t know what new problems that will unlock. And often you fix one thing and make it super realistic, and that just highlights the unrealism of other things that you then need to fix.

> **译**：蒂姆·斯威尼：制作游戏非常艰难，尤其是当你正在突破某种技术的边界时。以《侠盗猎车手》（Grand Theft Auto）为例，其精髓就在于那种真实感，以及让你感觉自己置身于一个庞大城市中、任何事情都可能发生、一切都在活生生地呼吸，而你只是其中的一部分。Rockstar在这个类型中达到的品质高度令人惊叹。当你正在构建一个前所未有的品质和细节水平的作品时，你根本无法预测它需要花多长时间。无论你今天解决的是什么问题、以便将其推向下一个品质迭代，你都无法预知这会引发什么样的新问题。通常你修复了一个问题并让它变得超级逼真，这反而会突显出其他地方的不真实感，然后你又得去解决那些问题。

**** `[04:19:37]`: I think the thing that always comes to mind is that shipping a game is easy if you don&#8217;t have a high quality standard, we also won&#8217;t have much success. What we&#8217;ve seen from Rockstar is they take a long time, but they ship amazing games and it&#8217;s worth it in the end, right? A bad game is bad forever. A late good game eventually is released and is good.

**Lex Fridman** `[04:20:01]`: Do you ever feel, like Rockstar is a good example of that, the pressure of delivering quality? Epic has not missed recently that I&#8217;m aware of, in terms of delivering quality. You feel the pressure of that that you&#8217;re not allowed misses?

> **译**：莱克斯·弗雷德曼：你有没有感受到——比如Rockstar就是一个很好的例子——交付高品质的压力？据我所知，Epic在交付高品质方面最近一直没有失手过。你会感受到那种“绝不允许失误”的压力吗？

**Tim Sweeney** `[04:20:19]`: We certainly do. Everybody&#8217;s often working very much to the last minute to make something excellent. And it&#8217;s really hard with these fast delivery timeframes because you really have to get a lot of stuff up and running before you can judge it, like a new Fortnite season holistically. It&#8217;s not until the last month or so that you really know what you&#8217;ve built and you really understand it. And if any late breaking problems emerge in balance or anything else, it&#8217;s usually towards the end. And that usually leads to a rapid push to fix it. And then other lessons, you can only learn live and from experience. And that means accepting a game that it&#8217;s a live experience and it&#8217;s also an experiment and it&#8217;s going to continually be improving. And at any time, there&#8217;s some things that some people don&#8217;t like and you learn from it and you improve it and you move on.

> **译**：蒂姆·斯威尼：我们 certainly do. 每个人往往都在拼到最后一分钟，力求把事情做到极致。在这么快的交付周期下，这真的很难，因为你必须先把大量的东西搭建并运行起来，然后才能全面地去评估它，比如一个全新的《堡垒之夜》赛季。直到最后一个月左右，你才真正知道自己建造了什么，也才能真正理解它。如果在平衡性或其他方面出现任何临近发布才暴露的问题，通常也都是在这个时候。这通常会导致大家进行一波紧急冲刺去修复它。此外，还有一些教训，你只能通过现场运营和亲身经验来学习。这意味着你必须接受这样一件事：游戏不仅是一个实时运营的体验，它也是一场实验，并且会不断改进。在任何时候，总会有某些人不喜欢某些东西，而你要从中汲取教训、加以改进，然后继续前行。

## Hope for the future

**Lex Fridman** `[04:21:12]`: Let me ask you a big philosophical question. So you&#8217;ve created these gigantic worlds that bring so much fun to humanity, but you also get to learn about humanity. What gives you hope about us humans, about the future of humans, about the future of humanity?

> **译**：莱克斯·弗雷德曼：让我问你一个宏大的哲学问题。你创造了这些巨大的世界，为人类带来了如此多的快乐，但你同时也能借此了解人类。关于我们人类，关于人类的未来，关于人类文明的未来，是什么让你感到希望？

**Tim Sweeney** `[04:21:34]`: I see two contrasting worlds that have been brought about in the digital age. One is the world of social networks and people typing at each other and just massive negativity and politics and hucksterism and creation by engagement often promoting negativity and toxicity. That&#8217;s a harsh world that I think is a step backwards in many ways. I think that the foundation of the world is actually a little bit shaky because of just the social dynamic that those platforms have brought on. But then I compare that with the good spiritedness of what&#8217;s happening online when you&#8217;re connected to real people. Actually playing Fortnite, playing Fortnite fill squads with people you&#8217;ve never met before and never talked to, and just judging what human connections develop there and whether they&#8217;re positive, I found those to be really, really excellent and endearing.

> **译**：蒂姆·斯威尼：我看到了数字时代带来的两个截然不同的世界。一个是社交网络的世界，人们在上面互相敲击键盘，充斥着大量的负能量、政治、哗众取宠，而且通过互动来获取关注的机制往往也在宣扬负面和毒性。这是一个严酷的世界，我认为它在许多方面都是一种倒退。我认为这个世界的基石其实有点动摇，仅仅是因为这些平台所带来的社会动态。但随后，当把它与你在网上与真人相连时所感受到的那种纯粹、善良的精神相比——比如实际上在玩《堡垒之夜》时，和那些你从未谋面、从未交谈过的人一起玩“填补小队”（fill squads），去观察那里发展出了什么样的人际连接、它们是否积极——我发现那些连接真的非常非常棒、非常讨人喜欢。

**** `[04:22:28]`: I think the lesson from all of that is that humans talking to humans and being together in the real world or a virtual world, is a naturally empathetic medium, which naturally leads to bonding, and though conflict sometimes occurs, it&#8217;s just generally so much more promoting of our social norms and good interactions between people and positivity promoting. Whereas the typing angry messages thing at each other as a self-reinforcing negative dynamic that&#8217;s negative. And I think you look at social media and you look at gaming that is increasingly social, and I couldn&#8217;t see a bigger divide between any two medium as I see there in terms of the actual social dynamics. One super positive, one super toxic at times.

**Lex Fridman** `[04:23:18]`: Yeah, that&#8217;s actually really&#8230; The text-based medium. Now, that could even be around gaming. You could look at Discord, it could be real toxic in text, but you place humans together in the real world here in the room, I very rarely see humans not get along in the physical space. And the degree to which you can create a digital space, like a metaverse type of space where it&#8217;s sufficiently immersive, where you feel the other person, the empathy comes out, and then the joy that&#8217;s derived from the empathy comes out. And it&#8217;s just a reminder that humans&#8230; I don&#8217;t know, that humans are good and they want to see the good in others. They want to share the goodness. And then when they get in that group together, there&#8217;s love there.

> **译**：莱克斯·弗雷德曼：是的，这其实真的很……基于文本的媒介。现在，这甚至可能围绕着游戏展开。你可以看看Discord，它在文本层面可能会非常有毒性。但是，当你把人类聚集在现实世界的同一个房间里时，我极少看到人类在实体空间里处不来。而当你能创造一个数字空间（比如元宇宙类型的空间，它具有足够的沉浸感，能让你感受到对方，让同理心自然流露，进而迸发出由同理心带来的快乐）时，这真是一个提醒：人类……我不知道，人类是善良的，他们希望看到他人身上好的一面，他们想要分享这份善良。当他们聚集成这样一个群体时，那里就充满了爱。

**** `[04:24:12]`: Now, they might talk shit about some other group, this is the dark side of humans, but together in terms of the dynamics of that group is joyful. So yeah, that gives me hope as well. And the more degree which we can create those worlds online that make it super easy for us to connect in that empathic way, the better. And I am grateful that you are pushing the boundaries of what&#8217;s possible in creating such worlds. And I&#8217;m grateful that you would talk with me today, Tim. This is amazing and it&#8217;s an honor to talk to you.

**Tim Sweeney** `[04:24:46]`: Oh, thank you very much. It&#8217;s been fun.

> **译**：蒂姆·斯威尼：哦，非常感谢。这很有趣。

**Lex Fridman** `[04:24:49]`: Thanks for listening to this conversation with Tim Sweeney. To support this podcast, please check out our sponsors in the description. And now let me leave you some words from Benjamin Franklin. &#8221; We do not stop playing because we grow old. We grow old because we stop playing.&#8221; Thank you for listening. I hope to see you next time.

> **译**：莱克斯·弗雷德曼：感谢收听这场与蒂姆·斯威尼的对话。为了支持本播客，请查看简介中的赞助商。现在，让我用本杰明·富兰克林的话来结束本期节目：“我们不会因为变老而停止玩耍，我们是因为停止玩耍才变老的。”感谢收听，希望我们下次再见。

## About Lex Fridman
