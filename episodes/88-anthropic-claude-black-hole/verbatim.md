# Claude Fable 5.2 Solves Two Open Problems in Black Hole Physics · 原文全文

> **来源说明**：源自官方原文全文（https://www.anthropic.com/research/claude-black-hole-physics）
>
> **阅读导航**：本页为 100% 完整原始文本（零删减，支持上方关键词检索跳转）。快速把握核心结论请切换 [[tab:digest|精华摘要]]，图文结构化精读请切换 [[tab:transcript|精编全文]]，人物与概念速查见 [[tab:glossary|人物与术语]]。

---

###

Claude has solved two open problems in theoretical physics. Both concern black holes and the search for a theory of quantum gravity. In the first, it completed a calculation that physicists set up more than 20 years ago, but which had never been solved. Claude’s result showed that a sudden transition associated with the formation of black holes persists even where spacetime no longer has a definite shape. In the second, Claude found the exact limit of the simplest version of a technique used to test candidate theories of quantum gravity. This post explains both findings, first in plain terms and then in more technical detail. The preprints are available here and here.

> **译**：Claude 攻克了理论物理学中的两个未解之谜，它们都与黑洞以及寻找量子引力理论有关。在第一个问题中，它完成了一项物理学家在 20 多年前提出但从未被解决的计算。Claude 的结果表明，即使在时空失去确定形状的地方，与黑洞形成相关的突变依然存在。在第二个问题中，Claude 找到了用于检验量子引力候选理论的技术的最简版本的精确极限。这篇文章解释了这两项发现，首先用通俗易懂的语言，然后用更具技术性的细节进行说明。预印本可在此处和此处获取。

## Introduction

Modern physics rests on two frameworks: general relativity and quantum mechanics. General relativity describes very large things, like stars; quantum mechanics describes very small things, such as atoms. Both are astonishingly good at predicting how the universe behaves, but they’re mathematically incompatible. Finding a theory that unites them—“quantum gravity”—is one of the field’s biggest goals. Black holes are a natural testing ground, because they’re one of the few areas where both relativity and quantum mechanics matter—they pack immense mass into a very small space.

> **译**：现代物理学建立在两大理论框架之上：广义相对论和量子力学。广义相对论描述巨大的事物，例如恒星；量子力学描述极小的事物，例如原子。这两者在预测宇宙行为方面都好得惊人，但在数学上却是不相容的。寻找一个将它们统一起来的理论——“量子引力”——是该领域最大的目标之一。黑洞是天然的检验场，因为它们是少数几个相对论和量子力学都至关重要的地方——它们将巨大的质量压缩在极小的空间里。

One of the most useful tools for studying quantum gravity is called holographic duality. The real universe has three dimensions of space and one of time, which relativity combines into four-dimensional spacetime. But physicists studying quantum gravity often work with simpler model universes that they can understand in more detail.

> **译**：研究量子引力最有用的工具之一被称为全息对偶（holographic duality）。真实的宇宙有三个空间维度和一个时间维度，相对论将其结合为四维时空。但研究量子引力的物理学家经常使用更简单的模型宇宙，以便能够更详细地理解它们。

The basic idea of holographic duality is that some of these theoretical universes can be described in two ways: as a complete universe with gravity and spacetime, and in quantum terms, with no gravity at all, “written” on the universe’s outer boundary. Just as a real hologram encodes a 3D image on a 2D plane, the quantum model encodes all the information of the universe in one dimension fewer (a universe with four dimensions of space, for instance, can be fully described by a quantum theory with three). This lets physicists turn hard questions about gravity into questions about quantum physics, which are sometimes easier to answer.

> **译**：全息对偶的基本思想是，其中一些理论宇宙可以用两种方式来描述：作为一个具有引力和时空的完整宇宙，以及用完全没有引力的量子术语“写”在宇宙的外边界上。就像真正的全息图在二维平面上编码三维图像一样，量子模型以少一个维度的形式编码了宇宙的所有信息（例如，一个具有四个空间维度的宇宙可以由一个具有三个维度的量子理论完全描述）。这使得物理学家能够将关于引力的难题转化为关于量子物理学的问题，而后者有时更容易回答。

The first problem Claude solved concerns what happens when you heat up one of these theoretical universes. At low temperatures, the universe fills up with a gas of particles. Above a certain temperature, a black hole forms instead. In 1983, Stephen Hawking and Don Page showed that this switch is abrupt: it’s a phase transition, similar to how water suddenly boils at 100°C. But Hawking and Page’s calculation relies on general relativity, which holds only when the universe is vast, compared with the tiny scale at which that description breaks down. As the theoretical universe shrinks toward that smaller scale, spacetime loses any definite shape and becomes blurry, and nobody knows how to do the calculation on the gravity side of the duality. On the quantum side, though, the same situation can be calculated, at least in principle.

> **译**：Claude 解决的第一个问题涉及当你加热其中一个理论宇宙时会发生什么。在低温下，宇宙中充满了粒子气体。在某一温度以上，则会形成一个黑洞。1983 年，斯蒂芬·霍金（Stephen Hawking）和唐·佩奇（Don Page）证明这种转变是突发的：这是一个相变，类似于水在 100°C 时突然沸腾。但霍金和佩奇的计算依赖于广义相对论，该理论仅在宇宙相对于微观尺度（在该尺度下该描述失效）而言非常巨大时才成立。随着理论宇宙向那个更小的尺度收缩，时空失去了任何确定的形状并变得模糊，没有人知道如何在对偶性的引力一侧进行计算。不过，在量子一侧，原则上至少可以计算出同样的情况。

In 1999, physicists found that there was a phase transition in that regime as well. But they didn’t know whether it was abrupt, like Hawking and Page’s, or smooth. In 2003, a group of physicists set out the calculation that would settle the question, but it was extremely complex and was never completed. Claude did it by running a small research group of copies of itself, in which it worked out almost every piece of the calculation independently and checked its math against known results. It showed that the phase transition is abrupt. The same sudden switch appears at both extremes, suggesting that black hole formation isn’t just a feature of relativity but is actually built into the underlying quantum theory.

> **译**：1999 年，物理学家发现该区域也存在相变。但他们不知道它是像霍金和佩奇的那样是突变的，还是平滑的。2003 年，一组物理学家提出了将解决这一问题的计算，但它极其复杂，从未完成。Claude 通过运行一个由自身复制品组成的小型研究小组完成了这一计算，在该小组中，它独立完成了几乎每个计算环节，并根据已知结果核对了自己的数学运算。它表明该相变是突发的。同样的突然转变出现在两个极端，这表明黑洞的形成不仅仅是相对论的一个特征，实际上是内置于底层量子理论之中的。

The second problem concerns a simplified theoretical universe with two dimensions of space instead of three. This universe is straightforward enough to study in detail, but still has black holes and other mysteries similar to those of our own universe. Even in this simpler universe, physicists don’t know how to create a full theory of quantum gravity, so they approach it from the other direction: rather than building a single, correct theory, they try to rule out wrong ones by showing that they are internally inconsistent. This method is called bootstrapping.

> **译**：第二个问题涉及一个具有两个空间维度而不是三个维度的简化理论宇宙。这个宇宙足够简单，可以进行详细研究，但仍然具有黑洞以及类似于我们自己宇宙的其他神秘现象。即使在这个更简单的宇宙中，物理学家也不知道如何建立一个完整的量子引力理论，因此他们从另一个方向着手：他们不是去构建一个单一的正确理论，而是试图通过证明错误理论在内部不自洽来排除它们。这种方法被称为自举法（bootstrapping）。

Since 2009, physicists have used a version of this method to set a ceiling on how heavy the lightest black hole in such a universe could be. Any theory that breaks the ceiling is ruled out, and each lowering of the ceiling narrows the search. Results from numerical calculations hinted at where the best possible ceiling lay, but they couldn’t prove it, and the best proven ceiling was well short of what the numerical results suggested.

> **译**：自 2009 年以来，物理学家一直使用这种方法的一个版本来为这样一个宇宙中最轻的黑洞设定质量上限。任何打破这个上限的理论都会被排除，每一次上限的降低都会缩小搜索范围。数值计算的结果暗示了最佳可能上限的位置，但它们无法证明这一点，而最佳的已证明上限远低于数值结果所暗示的水平。

Claude Fable 5.2 noticed a pattern in the numerical results that physicists had missed and borrowed a method from elsewhere in math and physics to calculate the precise ceiling for the simplest version of this technique and prove that it could not be lowered. It doesn’t identify the correct theory, but it may point physicists in the right direction.

> **译**：Claude Fable 5.2 注意到了物理学家们错过的数值结果中的一种模式，并借用了数学和物理学其他领域的方法来计算该技术最简版本的精确上限，并证明它无法降低。它没有识别出正确的理论，但它可能会为物理学家指明正确的方向。

Neither result describes our own universe directly, and neither has practical applications, but both contribute to a long-running theoretical effort to understand how quantum mechanics and relativity fit together.

> **译**：这两项结果都没有直接描述我们自己的宇宙，也没有实际应用，但它们都为一个长期存在的理论努力作出了贡献，旨在理解量子力学和相对论是如何契合在一起的。

In the rest of this post, we explain in more detail what each problem was and what Claude did to solve them.

> **译**：在这篇文章的其余部分，我们将更详细地解释每个问题是什么以及 Claude 是如何解决它们的。

## A note about Claude’s methods

In August, an Anthropic researcher, Hongbin Chen, was testing Claude’s capabilities as a side project. He asked Claude to draw up a list of interesting open problems in theoretical physics, specifically focusing on black holes and the bootstrap method. Claude came back hours later with 22 candidates, and Hongbin set up separate agents to work on each one; they could read each other’s progress posts and collaborate when working on related problems. The agents ran in the background, with no special setup, for about six weeks.

> **译**：8 月份，Anthropic 研究员鸿彬·陈（Hongbin Chen）作为业余项目测试了 Claude 的能力。他让 Claude 列出理论物理学中有趣的未解之谜，特别是关注黑洞和自举法。几个小时后，Claude 列出了 22 个候选问题，鸿彬随后建立了独立的智能体来处理每个问题；它们可以阅读彼此的进展帖子，并在处理相关问题时进行协作。这些智能体在后台运行了大约六周，无需特殊设置。

The agents solved the two problems in this post. One was the Hawking-Page phase transition, the question of when a hot gas turns into a black hole. Weeks after one of the agents reached a solution, a physicist, who had independently used Claude to tackle the same problem, shared his result, and a colleague realized that Hongbin’s agent had reached the same answer earlier. The two solutions used different methods, so they were a useful check on each other.

> **译**：这些智能体解决了本文中的两个问题。其中一个是霍金-佩奇相变，即热气体何时变成黑洞的问题。在其中一个智能体得出解决方案几周后，一位物理学家独立使用 Claude 来解决同一问题，并分享了他的结果，一位同事意识到鸿彬的智能体早些时候已经得出了相同的答案。这两种解决方案使用了不同的方法，因此它们彼此之间是一个很有用的校验。

The modular bootstrap result came from several agents. The one that was assigned the problem spotted the pattern in the numerical results when surveying the bootstrap literature, and another one—which was working on a mathematically related problem about how tightly spheres can be packed into a high-dimensional space—turned that pattern into a method. It found that this method reproduced a sphere-packing result recently proved by an OpenAI model. Claude then applied the same method to the bootstrap problem, which an earlier Claude agent had tried, and failed, to solve in 61 parallel attempts. Two other agents also independently arrived at the same answer. One half of the final proof, showing that the ceiling can’t be lowered, follows the strategy of the OpenAI proof. In September, the results were formally verified in Lean, a computerized proof checker. Claude then wrote the paper with minimal guidance, and a physicist checked every main result.

> **译**：模块化自举结果来自几个智能体。被分配该问题的智能体在查阅自举文献时发现了数值结果中的模式，而另一个正在研究数学相关问题（关于高维空间中球体如何紧密堆积）的智能体则将该模式转化成了一种方法。它发现该方法重现了 OpenAI 模型最近证明的球体堆积结果。随后，Claude 将相同的方法应用于自举问题——此前早期的 Claude 智能体在 61 次并行尝试中曾试图解决该问题但均告失败。另外两个智能体也独立得出了相同的答案。最终证明的一半展示了上限无法降低，它遵循了 OpenAI 证明的策略。9 月份，这些结果在计算机化证明检查器 Lean 中得到了正式验证。随后，Claude 在极少指导下撰写了这篇论文，并且一位物理学家核对每一个主要结果。

## The Hawking-Page transition

To understand the first problem, we need to start with something much more familiar: a walk through New York City.

> **译**：为了理解第一个问题，我们需要从一个更熟悉的事物开始：在纽约市漫步。

Two equally good routes from Penn Station (A) to the High Line entrance (B). In theory, a quantum particle can take both simultaneously.

> **译**：从宾夕法尼亚车站（A）到高线公园入口（B）的两条同样优秀的路线。理论上，量子粒子可以同时走这两条路线。

Imagine that you’re heading from Penn Station to the High Line entrance on West 30th Street and 10th Avenue, and there are two equally good routes. You could walk west along West 33rd Street and turn south, or head south first and then walk west along West 30th Street. Either way, you have to pick one. In the quantum world, though, that’s not true: a particle can take both routes simultaneously.

> **译**：设想你要从宾夕法尼亚车站前往位于西30街与第10大道交汇处的高线公园入口，此时有两条同样好走的路线：你可以沿着西33街向西走，然后向南拐；或者先向南走，接着沿着西30街向西走。无论选哪条，你都必须挑一个。但在量子世界里，情况并非如此：一个粒子可以同时走这两条路线。

This is most clearly demonstrated in the famous double-slit experiment. In this test, you fire particles, one at a time, at a barrier cut with two narrow slits, and record where, on a screen behind it, each one lands. Each particle lands at a particular point on the screen, as a particle should. But as you fire more of them, they build up a pattern of stripes that would only be possible if each one had passed through both slits, like a wave.

> **译**：著名的双缝干涉实验最清晰地展示了这一点。在该实验中，你把粒子一个接一个地发射向一块开有两条狭缝的挡板，并记录每个粒子落在其后屏幕上的什么位置。正如粒子该有的表现那样，每个粒子都落在了屏幕上的特定点上。但随着你发射的粒子越来越多，它们累积出了一组条纹图案，而这种图案只有在每个粒子都同时通过了双缝（就像波一样）时才可能出现。

The double-slit experiment. When electrons are fired one at a time from a source (A) toward a barrier with two slits, each lands at a single point on the screen. The hits build up a pattern of stripes that is only possible if each one passed through both slits.

> **译**：双缝干涉实验。当电子从源头（A）被逐个发射向带有两条狭缝的挡板时，每个电子都落在屏幕上的单个点上。这些撞击点累积出了一种条纹图案，而这种图案只有在每个电子都通过了两条狭缝时才可能形成。

To predict what a quantum particle will do more generally, physicists have to add up every path it could possibly take, known as its possible histories. Not every history counts equally; some contribute far more to the sum than others. It’s an extravagant and mysterious way to describe how a single particle behaves, but it’s also one of the most successful ideas in physics.

> **译**：为了更广泛地预测量子粒子的行为，物理学家必须把粒子可能走过的一切路径（即其“可能历史”）加总起来。并非每个历史的权重都相同；其中有些历史对总和的贡献远大于其他历史。用这种夸张而神秘的方式来描述单个粒子的行为，却是物理学中最成功的思想之一。

This approach, known as the “sum over histories,” is well established for particles and anything made of them. But what about gravity? Einstein showed that gravity is a consequence of curved spacetime: objects with mass bend space and time around them, and we feel that bending as gravity. In a quantum theory of gravity, therefore, what gets summed over is the shape of spacetime itself, rather than just the paths of particles moving through it. To make predictions in a quantum theory of gravity, we would have to add up every shape that the universe could possibly take, and nobody yet knows how to do that. Much of modern quantum gravity research is an attempt to work it out.

> **译**：这种被称为“历史求和”的方法，对于粒子以及由粒子构成的一切事物而言都已相当成熟。但引力呢？爱因斯坦证明，引力是弯曲时空的结果：有质量的物体会扭曲周围的空间和时间，而我们感受到的引力就是这种弯曲。因此，在量子引力理论中，被求和的对象变成了时空本身的形状，而不仅仅是穿梭于其中的粒子的路径。要在量子引力理论中做出预测，我们就必须把宇宙可能呈现的所有形态全部加总起来，而目前还没有人知道该怎么做。现代量子引力研究的大部分内容，其实都是在试图攻克这个难题。

Hawking and Page found a case where this sum is simple enough to handle but still interesting. To explain Hawking and Page’s work, we need to imagine a different kind of universe, called anti-de Sitter spacetime. Imagine you’re standing in a giant bowl. No matter how hard you throw an object, it will always roll back to the place you threw it from.

> **译**：霍金和佩奇找到了一种特殊情况，使得这种求和既简单到足以处理，又不失趣味性。为了解释霍金和佩奇的工作，我们需要想象一种不同类型的宇宙，称为反德西特时空。想象你正站在一个巨大的碗里。无论你把一个物体扔得多用力，它最终总是会滚回到你扔它时的那个起点。

Our universe isn’t like that. The difference comes down to a quantity called the cosmological constant, which describes the energy of empty space. In our universe, this energy is positive, which makes space expand ever faster. In anti-de Sitter spacetime, the energy is negative, so everything is pulled back to where it started. Hawking and Page chose this universe for their calculation because of how it behaves when it heats up: the bowl keeps heat in so it can stay at a steady temperature.

> **译**：我们的宇宙可不是这样的。这两者的区别归结为一个被称为宇宙常数的量，它描述的是真空的能量。在我们的宇宙中，这种能量是正的，这使得空间加速膨胀。而在反德西特时空中，这种能量是负的，因此一切事物都会被拉回它们最初的起点。霍金和佩奇之所以在计算中选择这种宇宙，是因为它在受热时的表现：这个碗能把热量留住，从而使其保持在稳定的温度下。

At any given temperature, two histories matter far more than all the others. Here, a “history” means an entire version of the universe: a particular shape of spacetime, along with everything in it. In one, the bowl is filled with an ordinary gas of particles—including gravitons, the particles believed to carry gravity. In the other, it contains a black hole. Whichever contributes more to the sum is, in effect, what we would observe—it “wins.” At low temperatures, the gas history wins, and the universe is full of gas; at high temperatures, the black-hole history wins, and the universe contains a black hole. At one particular temperature—which physicists now call the Hawking-Page temperature—the universe switches abruptly from one to the other. This is the phase transition.

> **译**：在任何给定的温度下，总会有两种历史比所有其他历史重要得多。在这里，“历史”意味着宇宙的一个完整版本：特定的时空形态，以及其中包含的一切。在其中一种历史中，碗里充满了普通的粒子气体——包括人们认为承载引力的粒子即引力子。在另一种历史中，碗里包含了一个黑洞。对求和贡献更大的那一种，实际上就是我们会观测到的结果——它“胜出”了。在低温下，气体历史胜出，宇宙中充满了气体；在高温下，黑洞历史胜出，宇宙中包含一个黑洞。在某个特定的温度下——物理学家现在称之为霍金-佩奇温度——宇宙会从一种状态突然切换到另一种状态。这就是相变。

Which history wins depends on temperature. Below the Hawking-Page temperature (black line), the universe is filled with a gas of particles, including gravitons; above it, the universe contains a black hole.

> **译**：哪种历史胜出取决于温度。在霍金-佩奇温度（黑线）以下，宇宙充满粒子气体，包括引力子；在其以上，宇宙包含一个黑洞。

It’s a rare case where we can see two very different shapes of spacetime competing in the sum over histories, and can say which one wins.

> **译**：这是一个罕见的案例，让我们得以在历史求和中看到两种截然不同的时空形态展开竞争，并能断定究竟哪一种胜出。

This is where the holographic principle enters the story. In the 1970s, Jacob Bekenstein and Hawking found that the amount of information a black hole can hold is proportional to its surface area, not to its volume. That’s very different from ordinary matter, where every bit of volume holds roughly the same amount of information.

> **译**：全息原理正是在此时登场。在20世纪70年代，雅各布·贝肯斯坦和霍金发现，黑洞所能容纳的信息量与其表面积成正比，而不是与其体积成正比。这与普通物质截然不同，在普通物质中，每一个体积单位所容纳的信息量大致是相等的。

In the early 1990s, Gerard ’t Hooft and Leonard Susskind proposed that this idea applies to gravity in general—that everything inside a region of space can be fully described by the information on its boundary, just as a flat hologram can display a three-dimensional image. In 1997, Juan Maldacena formalized the idea further. Gravity inside the anti-de Sitter bowl, he argued, is equivalent to an ordinary quantum theory of particles, with no gravity at all, existing on the rim of the bowl (the universe’s outer boundary). These are the gravity side and the quantum side of the duality we described in the introduction—they’re two languages for describing the same underlying reality.

> **译**：在20世纪90年代初，杰拉德·特·胡夫特和伦纳德·萨斯坎德提出，这个想法适用于一般的引力——即某个空间区域内部的一切都可以完全由其边界上的信息来描述，就像一张平面全息图可以显示三维图像一样。1997年，胡安·马尔达西那进一步将这一思想形式化。他论证道，反德西特引力碗内部的引力，等价于一种存在于碗缘（宇宙外边界）上的、完全没有引力的普通粒子量子理论。这就是我们在引言中所述对偶性的引力侧与量子侧——它们是描述同一底层现实的两种不同语言。

In the case Claude studied, the quantum theory on the rim is called N=4 super Yang-Mills theory. It’s related to the theories that describe how particles interact in the real universe, but it has extra symmetries that make it much easier for physicists to work with. (Claude has worked with this theory before, calculating how particles interact within it to a new level of precision.) Since the gravity side predicts two histories competing with each other, the obvious question is: does N=4 super Yang-Mills theory (the quantum side) show the same thing?

> **译**：在克劳德研究的案例中，碗缘上的量子理论被称为N=4超对称杨-米尔斯理论。它与描述真实宇宙中粒子如何相互作用的理论有关，但它拥有额外的对称性，这使得物理学家处理起来容易得多。（克劳德以前就研究过这个理论，并将其内部粒子相互作用的计算精度提升到了新的水平。）既然引力侧预言了两种历史相互竞争，那么显而易见的问题便是：N=4超对称杨-米尔斯理论（量子侧）是否也表现出了同样的情况？

For now, physicists can analyze this theory in detail only when its particles barely interact with each other, a condition known as weak coupling. This is the opposite end of the spectrum from where Hawking and Page’s gravitational calculation works. Weak coupling on the quantum side corresponds to the small, blurry universe on the gravity side. So there was no guarantee that any of Hawking and Page’s findings would hold there.

> **译**：目前，物理学家只有在粒子几乎不发生相互作用（即弱耦合条件）时，才能详细分析这个理论。这与霍金和佩奇的引力计算所适用的光谱端点正好相反。量子侧的弱耦合对应于引力侧那个微小而模糊的宇宙。因此，并没有任何保证说霍金和佩奇的发现能在那里成立。

Remarkably, they do. Bo Sundborg in 1999, and after him Ofer Aharony, Joseph Marsano, Shiraz Minwalla, Kyriakos Papadodimas, and Mark Van Raamsdonk, showed that even at weak coupling, the theory on the rim goes through a transition as it heats up. This is its counterpart of the switch from gas to black hole inside the bowl. But it was still unknown whether this transition is abrupt, like Hawking and Page’s, or smooth and gradual.

> **译**：值得注意的是，它们确实成立了。博·松德伯格在1999年，以及随后的奥弗·阿哈罗尼、约瑟夫·马尔萨诺、希拉兹·明瓦拉、基里亚科斯·帕帕多迪马斯和马克·范·拉姆松克证明，即使在弱耦合下，碗缘上的理论在加热时也会经历相变。这对应于碗内部从气体向黑洞切换的对应过程。但当时人们仍然未知，这种相变究竟像霍金和佩奇预言的那样是突变的，还是平缓渐进的。

When particles barely interact, physicists have to calculate how they behave one step at a time. They start with a simplified version of the theory in which particles don’t interact at all. Then they add a series of corrections, each more precise and harder to compute than the last. Physicists call these steps loops. In 2003, Aharony and his colleagues realized that whether the phase transition was an abrupt jump, as Hawking and Page predicted, or gradual, hinged on a single number that appeared only three loops in. Computing that number involves many thousands of terms, known as diagrams—far too many to work through by hand. In 2005, the same group completed the calculation for a simpler cousin of the theory and found an abrupt transition. But the version for N=4 super Yang-Mills, more than 10 times larger, was never completed.

> **译**：当粒子几乎不发生相互作用时，物理学家必须一步步计算它们的行为。他们首先使用一个粒子完全不相互作用的简化版理论。然后，他们加上一系列修正项，每一项都比前一项更精确、也更难计算。物理学家把这些步骤称为圈。2003年，阿哈罗尼及其同事意识到，相变究竟是像霍金和佩奇预言那样发生突变，还是逐渐变化，关键在于一个仅在三圈计算中才出现的单一数字。计算这个数字涉及数千个被称为费曼图的项——数量实在太多，根本无法靠手工完成。2005年，同一团队完成了该理论一个更简单“表亲”的计算，并发现了一个突变过程。然而，体量大出10倍以上的N=4超对称杨-米尔斯版本却从未被完成计算。

The scale of the computational problem, while daunting, wasn’t the only obstacle to completing the calculation. There was a conceptual issue, as well: naively adding up all the parts of the calculation gives an infinite answer, and those infinities have to be tamed carefully to extract a meaningful result.

> **译**：计算规模虽然令人望而生畏，但并不是完成这项计算的唯一障碍。其中还有一个概念问题：如果天真地将计算的所有部分相加，会得到一个无限大的答案，必须仔细驯服这些无穷大，才能提取出有意义的结果。

To solve the problem, Claude ran a small research group of agents, all copies of itself. Almost every piece of the calculation was done twice, by agents acting independently. For extra consistency checks, parts of the calculation could also be compared to previous results in the literature.

> **译**：为了解决这个问题，Claude 运行了一个由代理组成的小型研究小组，它们都是自身的复制品。几乎计算的每一个部分都由独立运作的代理重复进行了两次。为了进行额外的的一致性检查，计算的部分内容还可以与文献中的先前结果进行比较。

The result Claude found is an abrupt jump as the temperature rises, exactly analogous to what Hawking and Page had found using the sum over spacetime histories. The emerging picture is very simple: the transition is abrupt at both weak and strong coupling—the blurry and the smooth ends, in the gravity description. The most natural possibility is that it stays abrupt everywhere in between.

> **译**：Claude 发现的结果是，随着温度升高会出现一个突变，这与霍金（Hawking）和佩奇（Page）利用时空历史求和所发现的情况完全一致。呈现出的图景非常简单：在引力描述中，这种转变在弱耦合和强耦合端——即模糊端和光滑端——都是突变的。最自然的可能性是，它在介于两者之间的任何地方都保持突变。

This is a beautiful outcome. It shows that a calculation using the sum over histories in gravity qualitatively matches the behavior of an ordinary quantum theory with no gravity at all.

> **译**：这是一个美好的结果。它表明，利用引力中的历史求和所进行的计算，在定性上与完全没有引力的普通量子理论的行为相吻合。

Many open questions remain. The abrupt transition Claude found is very much like the one we see whenever we boil water. One interesting feature of abrupt transitions is that the losing side of the competition can survive for a while: for instance, water can be superheated above 100°C without boiling, as you could see for yourself if you were to put a cup of extremely pure water in the microwave. (But please don’t do this; it’s dangerous, and Anthropic would rather not be responsible for an epidemic of scalded readers.)

> **译**：许多未解之谜依然存在。Claude 发现的突变与我们每次煮水时看到的突变非常相似。突变的一个有趣特征是，处于竞争劣势的一方可以存活一段时间：例如，水可以在没有沸腾的情况下被过热到 100°C 以上，如果你把一杯极纯净的水放入微波炉中，你就会亲自看到这一点。（但请不要这样做；这很危险，Anthropic 可不想为烫伤读者的流行潮承担责任。）

Something similar happens here. Above the Hawking-Page temperature, the hot gas of gravitons and other particles can survive for a long time in a superheated state. But at a higher temperature it can no longer survive: this is another transition, the Hagedorn transition, which is a characteristic signature of string theory. On the gravity side, that transition has many interesting properties of its own, and it would be valuable to check in detail whether they also appear in N=4 super Yang-Mills theory.

> **译**：这里也发生了类似的事情。在霍金-佩奇温度以上，由引力子和其他粒子构成的炽热气体可以在过热状态下存活很长时间。但在更高的温度下，它将无法继续存活：这是另一种转变，即哈格多恩转变（Hagedorn transition），它是弦论的一个特征标志。在引力方面，这种转变本身有许多有趣的属性，详细检查它们是否也出现在 N=4 超对称杨-米尔斯理论中将是非常有价值的。

Another open question concerns the other possible histories of spacetime. Hawking and Page considered three: one in which their model universe is filled with gas, one that contains a large black hole, and one containing a smaller black hole that never comes to dominate the sum over histories. In principle, there are many more possible histories. As far as anyone knows, none of them ever dominates. But given certain changes to the starting conditions—if the universe is set spinning, for instance, or given a fixed amount of energy or charge—then some of these histories do take over. Working out exactly which ones win, and when, is an interesting problem for the future.

> **译**：另一个未解之谜涉及到时空的其他可能历史。霍金和佩奇考虑了三种历史：一种是他们的模型宇宙中充满气体，一种包含一个大黑洞，还有一种包含一个较小的黑洞，它从未在历史求和中占主导地位。原则上，还有更多可能的历史。据任何人所知，其中没有一个曾占据统治地位。但是，鉴于起始条件发生了某些变化——例如，如果宇宙开始旋转，或者给定固定数量的能量或电荷——那么其中一些历史确实会接管。计算出究竟哪一个获胜以及何时获胜，是未来一个有趣的问题。

## The modular bootstrap

As we saw earlier, one useful model universe has just two dimensions of space and one of time: it’s called “3D gravity” because it describes gravity in three spacetime dimensions. According to the principle of holographic duality, 3D gravity inside the anti-de Sitter bowl is equivalent to an ordinary quantum theory living on the bowl’s rim.

> **译**：正如我们前面所看到的，一个有用的模型宇宙只有两个空间维度和一个时间维度：它被称为“3D 引力”，因为它描述了三个时空维度中的引力。根据全息对偶原理，反德西特碗内部的 3D 引力等价于生活在碗边缘的普通量子理论。

As a model, 3D gravity is much simpler than the real thing, but it still allows for black holes and many of the same mysteries. It provides a useful laboratory for studying the sum over spacetime histories. It’s also a good place to test the idea that spacetime isn’t a basic ingredient of the universe, but emerges from something deeper. In general relativity, black holes look smooth. But in quantum gravity, if you zoom in to the smallest scales—the Planck length, around 10-35 meters, where quantum effects on gravity become impossible to ignore—black holes are made of an enormous number of tiny, individual building blocks. Physicists believe the same is true in our own, four-dimensional universe, but the 3D version is much easier to analyze with holographic duality.

> **译**：作为一个模型，3D 引力比真实情况要简单得多，但它仍然允许黑洞和许多相同的谜团存在。它为研究时空历史求和提供了一个有用的实验室。它也是测试以下观点的绝佳场所：时空并不是宇宙的基本成分，而是从更深层次的东西中涌现出来的。在广义相对论中，黑洞看起来是平滑的。但在量子引力中，如果你放大到最小的尺度——普朗克长度，大约为 \(10^{-35}\) 米，此时引力的量子效应变得不可忽略——黑洞是由大量微小的、独立的构件组成的。物理学家相信在我们自己的四维宇宙中也是如此，但 3D 版本用全息对偶分析起来要容易得多。

Claude’s results build on a method called the bootstrap, a general strategy for solving quantum theories. Counterintuitively, the strategy doesn’t try to solve a theory directly. For 3D gravity, that isn’t even possible, because nobody knows how to define the theory precisely. Instead, the bootstrap rules theories out by showing that they contradict themselves. Physicists scan over all possible quantum theories and try to eliminate them one by one.

> **译**：Claude 的结果建立在一种名为“自助法（bootstrap）”的方法之上，这是一种求解量子理论的通用策略。与直觉相反，该策略并不试图直接求解理论。对于 3D 引力来说，这甚至是不可能的，因为没有人知道如何精确定义该理论。相反，自助法通过证明理论自相矛盾来排除它们。物理学家扫描所有可能的量子理论，并试图将它们逐一消除。

Remarkably, in many cases this method makes it possible to pinpoint a single quantum theory and calculate precisely how it behaves. The requirements of relativity and quantum mechanics are so demanding, and so delicately balanced, that together they rule out every alternative. In 2012, the bootstrap was used to solve a quantum field theory called the 3D critical Ising model, a simple model of magnetism that also describes water at the point where liquid and vapor become indistinguishable. Since then, it has been applied to many different quantum systems.

> **译**：值得注意的是，在许多情况下，这种方法使得精确定位单个量子理论并精确计算其行为成为可能。相对论和量子力学的要求是如此严苛，且平衡得如此微妙，以至于它们共同排除了所有替代方案。2012 年，自助法被用来求解一个名为 3D 临界伊辛模型的量子场论，这是一个简单的磁性模型，也描述了液体和蒸气变得不可分辨时的水。从那时起，它已被应用于许多不同的量子系统。

In 2009, Simeon Hellerman introduced a technique called the modular bootstrap, which applies the bootstrap method to 3D gravity. Its goal is to rule out inconsistent theories of quantum gravity in three spacetime dimensions. By combining it with other bootstrap methods, physicists hope to eventually eliminate every inconsistent theory. Whatever is left must be consistent. There could be no consistent theories, or just one, or whole families of them. Any of these outcomes would be interesting, because it would help us understand what spacetime looks like at the Planck scale in this simplified universe, and give us hints about the Planck scale in our own.

> **译**：2009 年，西蒙·海勒曼（Simeon Hellerman）引入了一种名为“模自助法（modular bootstrap）”的技术，该技术将自助法应用于 3D 引力。其目标是排除三个时空维度中不一致的量子引力理论。通过将其与其他自助法相结合，物理学家希望最终消除每一个不一致的理论。剩下的无论什么都必须是一致的。可能没有一致的理论，或者只有一个，或者一整个家族。任何这些结果都将是有趣的，因为它们将帮助我们理解这个简化宇宙中普朗克尺度的时空是什么样子的，并为我们揭示自己宇宙中的普朗克尺度提供线索。

Here’s how the modular bootstrap works. 3D gravity in anti-de Sitter spacetime has a quantity called the central charge (c), which roughly counts how many microscopic building blocks the universe is made of. When general relativity holds, c is very large, because large black holes contain an enormous number of building blocks. A second quantity, M₁, is the mass of the lightest black hole. To run the bootstrap, physicists scan over every possible theory, with every possible value of c and M₁, and look for inconsistencies.

> **译**：模自助法的工作原理如下。反德西特时空中的 3D 引力有一个称为中心荷（c）的量，它大致计算了宇宙由多少微观构件组成。当广义相对论成立时，c 非常大，因为大黑洞包含大量的构件。第二个量 \(M_1\) 是最轻黑洞的质量。为了运行自助法，物理学家扫描每一个可能的理论，包括 c 和 \(M_1\) 的每一个可能值，并寻找不一致性。

To understand how that search works, we need to go back to the sum over spacetime histories. In 3D gravity, that means adding up different 3D shapes of spacetime. They can be simple, like a ball, or more complicated, like the donut and two-holed donut in the figure below. The spacetime is the inside of the shape—the dough inside the donut. Its surface, like the rim of the bowl in the earlier section, is where the quantum theory is “written,” in one fewer dimension.

> **译**：为了理解这种搜索是如何工作的，我们需要回到时空历史求和。在 3D 引力中，这意味着将不同的时空 3D 形状相加。它们可以很简单，比如球体，或者更复杂，比如下图中的甜甜圈和双孔甜甜圈。时空是形状的内部——甜甜圈内部的面团。它的表面，就像前面部分中碗的边缘一样，是量子理论以少一个维度“书写”的地方。

Three possible shapes of spacetime in 3D gravity: a ball, a donut (or torus), and a two-holed donut. The spacetime is the inside of each shape, and the quantum theory is “written” on its surface.

> **译**：3D 引力中时空的三个可能形状：球体、甜甜圈（或环面）以及双孔甜甜圈。时空是每个形状的内部，而量子理论则“书写”在其表面上。

The modular bootstrap starts with a spacetime shaped like an ordinary, one-holed donut, or torus. There are two different ways to interpret this shape, depending on which direction we call “time” and which we call “space.” In the first, the long direction around the hole is time and the other, shorter loop, around the tube, is space. In the second, they’re swapped: the long loop is space and the shorter loop is time.

> **译**：模自助法从一个形状像普通的单孔甜甜圈或环面的时空开始。解释这种形状有两种不同的方法，取决于我们将哪个方向称为“时间”，哪个方向称为“空间”。在第一种方法中，绕过洞的长方向是时间，而环绕管子的另一个较短环是空间。在第二种方法中，它们是对调的：长环是空间，较短的环是时间。

Two ways to interpret the same donut-shaped spacetime. (left) Time runs the long way around the hole, and space is represented by the shorter loop; (right) space runs the long way around, and time is represented by the shorter loop.

> **译**：解释同一甜甜圈形状时空的两种方法。（左）时间沿洞的长方向运行，空间由较短的环表示；（右）空间沿长方向运行，时间由较短的环表示。

In calculations like these, the length of the time loop sets the temperature: the shorter the loop, the hotter the universe. So swapping the two loops trades a cold universe for a hot one. The two interpretations correspond to the two competing histories that Hawking and Page studied. In 3D gravity there are no gravitons, but there is a transition similar to the one that Claude analyzed in N=4 super Yang-Mills theory.

> **译**：在诸如此类的计算中，时间环的长度决定了温度：环越短，宇宙就越热。因此，对换这两个环就相当于把一个冷宇宙换成了一个热宇宙。这两种解释分别对应着霍金（Hawking）和佩奇（Page）研究所研究的两种互补的历史。在三维引力中没有引力子，但存在一个类似于克劳德在 $N=4$ 超对称杨-米尔斯理论中分析的相变。

Now we come to the crucial step. In relativity, space and time are on an equal footing. So it can’t matter which loop we label space and which we label time. As far as relativity is concerned, the two interpretations are equivalent, and the physics must be the same for every possible experiment.

> **译**：现在我们来到了关键的一步。在相对论中，空间和时间处于同等地位。因此，我们把哪个环标记为空间、哪个环标记为时间是无关紧要的。就相对论而言，这两种解释是等效的，而且对于每一个可能的实验，物理学结果必须是相同的。

Quantum mechanics, however, treats time differently from space. To calculate anything, you pick a direction to call time and track how the system evolves along it. So, when we calculate observable quantities in quantum gravity, the two interpretations of the donut lead to calculations that look very different. But in relativity, it doesn’t matter which loop is called time, so the two calculations have to give exactly the same answer.

> **译**：然而，量子力学对待时间和空间的方式不同。为了进行任何计算，你需要选择一个方向称之为时间，并追踪系统沿该方向的演化。因此，当我们在量子引力中计算可观测观测量时，对圆环的这两种不同解释会导致看起来截然不同的计算。但在相对论中，哪个环被称为时间并不重要，因此这两种计算必须给出完全相同的答案。

If we knew the theory of 3D quantum gravity, we could do both calculations and confirm that they match. We don’t, but with the bootstrap method, that isn’t a problem. Physicists scan over the possible values of c (the number of building blocks) and M₁ (the mass of the lightest black hole). For each pair of values, they try to prove that the theory would be inconsistent—that the two calculations on the donut couldn’t possibly give the same answer. This involves searching for a special mathematical object called a bootstrap functional. If physicists find one, then the theory is inconsistent, and those values are ruled out.

> **译**：如果我们了解三维量子引力的理论，我们就可以进行这两种计算并确认它们相符。我们虽然并不完全了解，但在自举（bootstrap）方法中，这并不是问题。物理学家会扫描 $c$（构建模块的数量）和 $M_1$（最轻黑洞的质量）的可能取值。对于每一对取值，他们都会试图证明该理论是不自洽的——即圆环上的这两种计算不可能给出相同的答案。这涉及寻找一种被称为自举泛函（bootstrap functional）的特殊数学对象。如果物理学家找到了这样一个泛函，那么该理论就是不自洽的，这些取值也随即被排除。

The hope, supported by the bootstrap’s successes elsewhere, is that combining this approach with other bootstrap methods will eventually rule out most possible theories of 3D quantum gravity. The theories left standing would be the only ones consistent with both gravity and quantum mechanics. Physicists could then use them to explore some of the biggest questions in quantum gravity: is there only one theory? Does it rely on string theory, or are there alternatives? What are black holes made of at the microscopic level, and how do we sum over spacetime histories?

> **译**：在自举法在其他地方取得成功的支持下，人们希望将这种方法与其他自举方法结合起来，最终排除绝大多数可能的三维量子引力理论。留存下来的理论将是唯一同时与引力相容且与量子力学相容的理论。然后，物理学家就可以利用它们来探索量子引力中一些最大的问题：是否存在唯一的理论？它依赖于弦理论，还是存在替代方案？黑洞在微观层面上是由什么构成的，我们又该如何对时空历史进行求和？

This strategy can work in principle, but it’s very difficult in practice, because bootstrap functionals are hard to find. What matters for quantum gravity is what happens when c is large—but the larger c gets, the harder the search becomes. In the original paper on the modular bootstrap, Hellerman proved that in any consistent theory of 3D gravity, M₁ can be no larger than c/6, up to small corrections. Theories with a heavier lightest black hole can’t possibly be consistent with both gravity and quantum mechanics.

> **译**：这种策略在原则上行得通，但在实践中非常困难，因为自举泛函很难找到。对量子引力而言至关重要的是 $c$ 很大时的情形——但 $c$ 越大，搜寻工作就越困难。在关于模自举（modular bootstrap）的开创性论文中，赫勒曼（Hellerman）证明了在任何自洽的三维引力理论中，在考虑小修正的前提下， $M_1$ 最大不会超过 $c/6$。拥有更重之最轻黑洞的理论不可能同时与引力和量子力学相容。

The goal of the modular bootstrap is to push this ceiling as low as possible, pinning down how heavy the lightest black hole can be. Physicists write the ceiling as M₁ ≤ c/Λ. A lower ceiling means a larger number Λ. The results below, including Claude’s, concern the simplest and most-studied version of the method, which ignores how the black holes spin.

> **译**：模自举的目标是将这个上限尽可能压低，从而精确锁定最轻黑洞的最大质量。物理学家将上限写作 \(M_1 \le c/\Lambda\)。更低的上限意味着更大的数值 \(\Lambda\)。下面的结果（包括克劳德的研究）涉及该方法最简单、研究最充分的版本，即忽略黑洞自旋的版本。

Over the past 15 years, physicists have worked to lower the ceiling and pin down the theory as tightly as possible. There are two ways to do this. One is analytical—building a bootstrap functional by hand, with pen-and-paper mathematics. The other is numerical—using computers to search for functionals and optimize them. The results of these numerical calculations suggested that the modular bootstrap could push the ceiling down to about c/9.1. But these calculations get harder as c grows, so they couldn’t settle the question. On the analytical side, Tom Hartman, Dalimil Mazáč, and Leonardo Rastelli proved a ceiling of c/8.5, but because this was higher than the numerical results had suggested, this clearly wasn’t the best the modular bootstrap could do. Since then, just how tightly the modular bootstrap can constrain quantum gravity has remained an open question.

> **译**：在过去的 15 年里，物理学家一直致力于降低上限并尽可能严格地锁定理论。实现这一目标的方法有两种。一种是解析方法——通过纸笔数学手动构建自举泛函；另一种是数值方法——利用计算机搜索泛函并对其进行优化。这些数值计算的结果表明，模自举可以将上限压低至大约 $c/9.1$。但由于这些计算随着 $c$ 的增长而变得更加困难，因此它们无法一锤定音。在解析方面，汤姆·哈特曼（Tom Hartman）、达利米尔·马扎奇（Dalimil Mazáč）和莱昂纳多·拉斯特利（Leonardo Rastelli）证明了 $c/8.5$ 的上限，但由于这高于数值结果所暗示的数值，这显然不是模自举所能达到的最佳效果。自那以后，模自举究竟能在多大程度上约束量子引力，一直是一个悬而未决的问题。

Claude set about solving the problem by running numerical experiments and reproducing results from the literature. In doing so, it noticed a pattern that physicists had so far missed, involving the way the numerical ceiling shifted slightly as c grew. Based on that pattern, Claude developed a hypothesis about the behavior of the bootstrap functional, using a mathematical tool called a spectral curve. Spectral curves are well known in other areas of mathematics and physics, but had never been applied to this problem. Claude found the spectral curve that governs the modular bootstrap at large values of c. It then used it to prove that the lightest black hole in 3D quantum gravity can be no heavier than c/Λ, where Λ is given by an exact formula and is approximately 9.1266. It also proved that this ceiling is optimal: it’s the lowest this version of the modular bootstrap can ever go. Claude delivered the solution across four research notes, which it later merged into a single paper.

> **译**：克劳德通过运行数值实验和复现文献中的结果，着手解决这个问题。在此过程中，它注意到一个物理学家迄今为止一直忽略的规律：即数值上限随着 $c$ 的增长而发生微小变化的规律。基于这一规律，克劳德借助一种名为谱曲线（spectral curve）的数学工具，提出了一个关于自举泛函行为的假设。谱曲线在数学和物理学的其他领域广为人知，但此前从未被应用到这个问题中。克劳德找到了在 $c$ 较大时控制模自举的谱曲线。随后，它利用该曲线证明了三维量子引力中最轻黑洞的质量不会超过 $c/\Lambda$，其中 $\Lambda$ 由一个精确公式给出，约为 $9.1266$。它还证明了这个上限是最优的：这是这一版本的模自举所能达到的最低上限。克劳德将这一解法写在了四篇研究笔记中，后来将其合并为一篇论文。

This is one of the first times the bootstrap has been used to derive an exact result in the regime of quantum gravity where black holes matter. It also shows that this version of the method can’t, on its own, push the ceiling down to c/12, the mass at which black holes first appear; that will take other ingredients. Although it doesn’t pin down the theory of quantum gravity in three dimensions by itself, it provides a starting point and helps to narrow the search.

> **译**：这是自举法首次被用于在黑洞起作用的量子力学 regime（状态/领域）中推导出一个精确结果。它还表明，仅靠这一版本的自举法无法将上限压低至 $c/12$（即黑洞首次出现的质量），这需要其他成分的加入。尽管它本身并未完全锁定三维量子引力理论，但它提供了一个出发点，并有助于缩小搜寻范围。

## Conclusion

These two results show Claude doing two very different kinds of research. The first is a known calculation that physicists had set aside for two decades, because the work was too long and error-prone to complete by hand. The second required a new idea: spotting a pattern others had missed and bringing in a mathematical tool from another area of physics. Both were carried out largely autonomously. Neither result settles the question of quantum gravity, or even comes close to doing so, but each pushes physics forward in a longstanding area of research.

> **译**：这两个结果展示了克劳德所进行的两种截然不同的研究。第一项研究是一个物理学家已经搁置了二十年的已知计算，因为这项工作太繁琐且容易出错，无法手工完成。第二项研究需要一个新想法：敏锐地捕捉到被他人忽略的规律，并引入物理学其他领域的数学工具。这两项工作大体上都是自主完成的。尽管这两项结果都没有解决量子引力的问题，甚至连接近解决都谈不上，但每一项都推动了物理学在一个长期研究领域的向前发展。

Read the black hole phase transition paper here, and the modular bootstrap paper here.

> **译**：点击此处阅读黑洞相变论文，点击此处阅读模自举论文。
