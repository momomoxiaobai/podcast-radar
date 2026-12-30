# Introducing OpenAI Voyager · 原文全文

> **来源说明**：源自官方原文全文（https://openai.com/index/voyager/）
>
> **阅读导航**：本页为 100% 完整原始文本（零删减，支持上方关键词检索跳转）。快速把握核心结论请切换 [[tab:digest|精华摘要]]，图文结构化精读请切换 [[tab:transcript|精编全文]]，人物与概念速查见 [[tab:glossary|人物与术语]]。

---

Resize the artwork. Use the arrow keys to move a square. Press Enter to select the next square.

> **译**：调整画面大小。使用方向键移动正方形。按回车键选择下一个正方形。

00:00

Everything you see in this video was made by GPT-Ada from a single prompt. We iterated on the prompt, but the entire video came from one run.

> **译**：本视频中你所看到的一切，都是 GPT-Ada 仅根据一个提示词制作的。虽然我们对提示词进行了迭代，但整个视频是由单次运行生成的。

1 of 5

“GPT-Ada through Voyager has demonstrated abilities on complex silicon design tasks that, for us, have not been possible with previous models. This inflection point in AI-driven design has arrived faster than anticipated, and we look forward to seeing how this evolves.”

> **译**：“通过 Voyager，GPT-Ada 在复杂的芯片设计任务上展现出了以往模型无法实现的能力。AI 驱动设计这一拐点的到来比预期更快，我们非常期待看到它将如何演进。”

Alex Starr, Corporate Fellow Applied AI, AMD

> **译**：Alex Starr，AMD 应用人工智能企业院士

“I’ve spent two weeks testing GPT-Ada on my toughest engineering problems, and it’s the biggest jump I’ve seen between generations of models. It got further in two hours than previous versions did in days.”

> **译**：“我花了两周时间用 GPT-Ada 测试我遇到的最棘手工程难题，这是我见过的模型代际之间最大的一次飞跃。它在两小时内取得的进展，过去版本需要数天才能完成。”

Tom Pritchard, Staff Engineer, Shopify

> **译**：Tom Pritchard，Shopify 资深工程师

“Until now, AI made us faster at what we already knew how to do. GPT-Ada is the first that’s made us more ambitious. A single filmmaker can now direct work that once took a team of specialists in 3D modeling, simulation, lighting, and compositing. We’re building entire stories around shots we once would have ruled out.”

> **译**：“在此之前，AI 只是让我们更高效地完成我们本就掌握的事情。而 GPT-Ada 是第一个让我们变得更有雄心的模型。现在，单个电影制作人就可以指导过去需要由 3D 建模、模拟、灯光和合成等领域的专家团队协同才能完成的工作。我们正围绕那些曾经会被直接否决的镜头来构建整个故事。”

Axultan Alimkulov, Head of Product at Higgsfield

> **译**：Axultan Alimkulov，Higgsfield 产品负责人

“Game development will never be the same. Working with GPT-Ada has been one of those ‘gradually, then all at once’ moments for us. The most exciting thing might be how many ideas we can now just try.”

> **译**：“游戏开发将彻底改变。与 GPT-Ada 一起工作对我们而言是那种‘先是渐进，继而爆发’的时刻之一。最激动人心的或许在于，我们现在能够尝试如此之多的奇思妙想。”

Daniel Vogel, Chief Operating Officer, Epic Games

> **译**：丹尼尔·沃格尔，Epic Games 首席运营官

“GPT-Ada has unlocked new capabilities for us through its speed and token efficiency on our hardest engineering tasks. It demonstrates the skill and reasoning of an experienced PCB layout engineer, jointly optimizing placement and routing for demanding high-speed, mixed-signal boards and designs with tight power constraints. It does this at a pace we haven’t seen in traditional PCB design, allowing us to explore more design options, run far more iterations through simulation and DFM checks, and achieve better results in a fraction of the time.”

> **译**：“GPT-Ada 凭借其在我们最难工程任务上的速度和 Token 效率，为我们解锁了全新的能力。它展现出了经验丰富的 PCB 布局工程师的技能与推理能力，能够针对严苛的高速、混合信号电路板以及功耗受限的设计，联合优化元器件布局与布线。它以传统 PCB 设计从未有过的速度实现这一切，让我们得以探索更多设计方案，通过仿真和 DFM 检查运行更多迭代，并在极短时间内取得更出色的成果。”

Davide Asnaghi, CEO, Diode Computers

> **译**：Davide Asnaghi，Diode Computers 首席执行官
- AMD
- Shopify
- Higgsfield
- Epic Games
- Diode Computers
-
-
-
-
-

If your organization is interested in being part of OpenAI Voyager, please get in touch⁠(opens in a new window).

> **译**：如果您的组织有兴趣加入 OpenAI Voyager，请与我们联系（在新窗口中打开）。

We’re introducing OpenAI Voyager, a new program that brings companies and research organizations closer to the AI frontier. To help partners achieve transformative results on their most important projects, we’ll give them access to emerging AI capabilities and work alongside them to develop entirely new ones, including some that may be unique to each partnership. Voyager builds on the principle of iterative deployment. We’ll use what we learn across these partnerships to advance the models we make available to everyone as quickly and safely as we can.

> **译**：我们正在推出 OpenAI Voyager，这是一项旨在让企业和研究机构更贴近 AI 前沿的新计划。为了帮助合作伙伴在最核心的项目上取得变革性的成果，我们将让他们接触到新兴的 AI 能力，并与他们并肩合作开发全新的能力，其中一些能力甚至可能是每个合作伙伴所独有的。Voyager 建立在迭代部署的原则之上。我们将汲取这些合作中获得的经验，以尽可能快、尽可能安全的速度推进我们向所有人提供的模型。

The first model we’re making available through Voyager is GPT-Ada. Although we’re still exploring GPT-Ada’s capabilities, it has already been transformative within OpenAI. It has surprised us by being able to meaningfully improve already heavily-optimized software, including improvements exceeding what we’d expect from a new generation of hardware. It also has allowed individuals to build much larger pieces of software than ever before—such as a single engineer who, in two days, built a JavaScript engine now used internally and being prepared for production.

> **译**：我们通过 Voyager 推出的第一个模型是 GPT-Ada。尽管我们仍在探索 GPT-Ada 的各项能力，但它在 OpenAI 内部已经带来了变革性的影响。它令我们惊叹的是，它能够有意义地改进已经高度优化的软件，其改进幅度甚至超出了我们对新一代硬件的预期。它还让个人能够构建比以往规模大得多的软件——例如，一名工程师在两天内就构建了一个目前在内部使用并正准备投入生产的 JavaScript 引擎。

To get a sense of what’s possible with Voyager, we are sharing some early results from our own usage and from our partners applying GPT-Ada and other in-development frontier capabilities. If your organization is interested in being part of OpenAI Voyager, please get in touch⁠(opens in a new window).

> **译**：为了解 Voyager 的无限可能，我们分享了来自自身使用以及合作伙伴应用 GPT-Ada 和其他在研前沿能力的一些早期成果。如果您的组织有兴趣加入 OpenAI Voyager，请与我们联系（在新窗口中打开）。

## What can Voyager models do?

Play visual tourVisual tour

> **译**：播放视觉之旅视觉之旅
- 01

### Chip design

- 02

### Kernel optimization

- 03

### Animation and game development

- 04

### Robotics

- 05

### Physical engineering

- 06

### Forecasting

- 07

### Software engineering

Chip design capability is one of the biggest levers for making AI systems faster and more efficient. We’ve previously shown⁠ how our models helped improve Jalapeño, our first custom inference chip, as well as AMD’s flagship GPU and CPU designs. Our latest results with GPT-Ada suggest we’ve reached an inflection point in AI’s ability to design increasingly complex chips from scratch.

> **译**：芯片设计能力是让 AI 系统变得更快、更高效的最大杠杆之一。我们此前曾展示过我们的模型如何帮助改进 Jalapeño（我们的首款自定义推理芯片），以及 AMD 的旗舰 GPU 和 CPU 设计。我们使用 GPT-Ada 的最新成果表明，AI 从头设计日益复杂的芯片的能力已经达到了一个拐点。

### Designing an out-of-order RISC-V CPU core from scratch

In our work on complex proprietary chip designs, GPT-Ada solved problems that were beyond the capabilities of our earlier models. To illustrate that progress, we expanded on our previous evaluation, where we asked models to design relatively simple 32-bit RISC-V cores. This time, we gave GPT-Ada a written specification and asked it to design a significantly more complex, high-performance 64-bit RISC-V CPU core from scratch. The goal was to outperform an out-of-order RISC-V reference core while staying within a fixed limit on chip area. The core had to correctly execute the standard RISC-V RV64GC instruction set and follow the rules governing how data is shared across the system. We left the microarchitecture up to the model, which then wrote the register-transfer level (RTL) code to implement it.

> **译**：在我们对复杂专有芯片设计的工作中，GPT-Ada 解决了一些超越我们早期模型能力的问题。为了说明这一进展，我们扩展了之前的评估，当时我们要求模型设计相对简单的 32 位 RISC-V 内核。这一次，我们向 GPT-Ada 提供了书面规范，并要求它从头设计一个显着更复杂、高性能的 64 位 RISC-V CPU 内核。目标是在保持在芯片面积固定限制内的同时，超越乱序 RISC-V 参考内核。该内核必须正确执行标准的 RISC-V RV64GC 指令集，并遵循管理系统间数据共享规则。我们将微架构交由模型自行决定，随后它编写了用于实现的寄存器传输级（RTL）代码。

We used electronic design automation (EDA) tools throughout the process to check the designs and estimate their performance. To verify that each core worked as intended, we compared behavior in simulation against Spike, a RISC‑V reference simulator. At maximum reasoning effort, 90% of designs from our model met all three criteria, outperforming the reference core on every held-out workload.

> **译**：我们在整个过程中使用电子设计自动化（EDA）工具来检查设计并估算其性能。为了验证每个内核是否按预期工作，我们将仿真中的行为与 RISC-V 参考模拟器 Spike 进行了比较。在最大推理努力下，我们模型 90% 的设计满足了所有三项标准，在每个保留工作负载上都表现得优于参考内核。

00:00

In simulation, the RISC‑V core designed by GPT-Ada boots Linux and passes a memory test.

> **译**：在仿真中，由 GPT-Ada 设计的 RISC-V 内核成功启动了 Linux 并通过了内存测试。

To estimate throughput, measured in instructions per second, we multiplied the number of instructions each design completed per clock cycle in simulation by its estimated maximum clock speed. Our model’s passing designs achieved an average estimated throughput of 5.0× that of the reference core. By comparison, GPT-6.3 Astra’s passing designs averaged 2.1×, while GPT-6.2 Astra’s averaged 1.6×.

> **译**：为了估算以每秒指令数（IPS）衡量的吞吐量，我们将每个设计在仿真中每个时钟周期完成的指令数乘以其估计的最大时钟速度。我们模型的合格设计实现了参考内核平均估计吞吐量 5.0 倍的成绩。相比之下，GPT-6.3 Astra 的合格设计平均为 2.1 倍，而 GPT-6.2 Astra 的平均为 1.6 倍。

We averaged estimated throughput across passing designs and weighted token counts across all attempts with available usage data.

> **译**：我们对合格设计的估计吞吐量进行了平均，并对所有带有可用使用数据的尝试的 Token 数量进行了加权。

### GDPx Benchmark

We also evaluated our model on the chip design portion of GDPx⁠(opens in a new window), a benchmark developed by SemiAnalysis measuring whether AI can identify design flaws, improve performance within tight limits on power consumption and chip area, and optimize a chip’s physical layout.

> **译**：我们还在 GDPx（在新窗口中打开）的芯片设计部分对我们的模型进行了评估，这是一个由 SemiAnalysis 开发的基准测试，用于衡量 AI 是否能够识别设计缺陷、在功耗和芯片面积的严格限制内提高性能，以及优化芯片的物理布局。

GPT-Ada scores 37.1 in persistent mode, more than twice Claude Fable 5.2’s score of 15.6. These results suggest that AI can take on increasingly complex tasks across the chip development process, from designing circuits to verifying that they work as intended.

> **译**：GPT-Ada 在持久模式下得分为 37.1，是 Claude Fable 5.2 得分 15.6 的两倍多。这些结果表明，AI 能够承担芯片开发过程中日益复杂的任务，从设计电路到验证其按预期工作。

GPT-Ada and GPT-6.3 Astra used Persistent mode. Claude Fable 5.2 and GPT-6.2 Astra used Max reasoning.

> **译**：GPT-Ada 和 GPT-6.3 Astra 使用了 Persistent 模式。Claude Fable 5.2 和 GPT-6.2 Astra 使用了 Max 推理。

Optimizing the kernels that run on GPUs can significantly improve the performance of existing hardware, allowing teams to do more work with the same computing resources. A few months ago, we documented how GPT‑5.6 Sol⁠ helped us improve the software that powers our inference services and pass efficiency gains back to people and businesses. Since, GPT-Ada has helped us deliver significantly greater performance gains with far less guidance from our engineers. For example, a team of agents using GPT-Ada increased throughput for GPT-6.3 Astra in Codex by more than 30% at comparable latency.

> **译**：优化在 GPU 上运行的内核可以显着提升现有硬件的性能，使团队能够用相同的计算资源完成更多的工作。几个月前，我们记录了 GPT-5.6 Sol 如何帮助我们改进驱动推理服务的软件，并将效率提升回馈给个人和企业。此后，GPT-Ada 在我们工程师的较少指导下，帮助我们交付了显著更高的性能提升。例如，使用 GPT-Ada 的智能体团队在 Codex 中将 GPT-6.3 Astra 的吞吐量提高了 30% 以上，同时保持了相当的延迟。

To test how much GPT-Ada can accelerate an already strong baseline, we applied our workflow to Moonshot AI’s Kimi K3.1-Pro on NVIDIA GB300 NVL72 (72 GPUs per rack) and AMD Instinct MI355X (8 GPUs per server). We used the AgentX 1.0 benchmark to compare the model’s code to the most efficient public implementations of Kimi K3.1-Pro.

> **译**：为了测试 GPT-Ada 能在多大程度上加速一个本已强劲的基线，我们将我们的工作流应用到了 NVIDIA GB300 NVL72（每机架 72 个 GPU）和 AMD Instinct MI355X（每服务器 8 个 GPU）上的 Moonshot AI Kimi K3.1-Pro。我们使用 AgentX 1.0 基准测试将该模型的代码与 Kimi K3.1-Pro 的最高效公开实现进行了比较。

For each platform, one of our engineers gave Codex access to GPUs, along with a simple prompt to speed up the existing code while preserving model quality. The model then coordinated a team of agents to run experiments in parallel, rewriting GPU kernels and changing how they were scheduled across GPUs.

> **译**：对于每一个平台，我们的一位工程师为 Codex 提供了 GPU 访问权限以及一个简单的提示词，要求在保持模型质量的同时加速现有代码。随后，模型协调了一组代理并行运行实验，重写了 GPU 内核并更改了它们在 GPU 上的调度方式。

Our benchmarks, validated by SemiAnalysis, suggest GPT-Ada’s software could cut a $100 million hardware bill to as little as $28 million for the same traffic, depending on the target generation speed.

> **译**：我们的基准测试经 SemiAnalysis 验证表明，针对不同的目标生成速度，GPT-Ada 的软件可以将 1 亿美元的硬件账单削减至最低 2800 万美元。

Source: SemiAnalysis

> **译**：来源：SemiAnalysis

On AMD GPUs, MI355x code written by our model outperforms (on a per-dollar basis) the best external public GB300 NVL72 implementation of KK3.1Pro. We saw similar generational gains on Nvidia GPUs, where GB300 NVL72 code written by our model outperforms (on a per-dollar basis) the best external public Vera Rubin NVL72 implementation of KK3.1Pro at inference speeds greater than 300 tok/s/user.

> **译**：在 AMD GPU 上，由我们的模型编写的 MI355x 代码在性价比（按每美元计算）上优于 KK3.1Pro 的最佳外部公开 GB300 NVL72 实现。我们在 Nvidia GPU 上也看到了类似的世代提升：当推理速度大于 300 tok/s/user 时，由我们的模型编写的 GB300 NVL72 代码在性价比上优于 KK3.1Pro 的最佳外部公开 Vera Rubin NVL72 实现。

We’re now training our next-generation models to write kernels for AMD’s MI455X and Nvidia’s Vera Rubin platform.

> **译**：我们现在正训练下一代模型，以编写针对 AMD MI455X 和 Nvidia Vera Rubin 平台的内核。

Models in the Voyager program can create increasingly realistic, fully editable 3D worlds.

> **译**：Voyager 项目中的模型可以创建逼真度不断提高、完全可编辑的 3D 世界。

They can take on much of the work involved in building these worlds while also giving artists precise control over how they look, move, and sound. With these models, we’re seeing a step change in the level of realism possible.

> **译**：它们能够承担构建这些世界的大部分工作，同时还能让艺术家精确控制其外观、动作和声音。通过这些模型，我们看到逼真度达到了质的飞跃。

Starting with a written description, a candidate model for Voyager built a 3D scene of a rally car on a wet forest road using Blender. To get the camera shake right, it wrote a physics simulation that checks the road beneath each tire 480 times a second. Each bump compresses the suspension, rocks the driver in their seat, and sends vibrations through the camera mount.

> **译**：Voyager 的一个候选模型从书面描述出发，使用 Blender 构建了一个湿润林道上的拉力赛车 3D 场景。为了准确捕捉镜头晃动，它编写了一个物理模拟程序，以每秒 480 次的频率检查每条轮胎下方的路面。每一次颠簸都会压缩悬挂、让司机在座位上晃动，并将振动传导至相机支架。

The model even captured the sky reflected in puddles on the road and the way reflections of passing trees shift across the driver’s visor with each turn of their head. It generated all 12 audio tracks entirely in code. The sound of rain hitting the windshield comes from the very same droplets you see the wipers sweep aside.

> **译**：该模型甚至捕捉到了路面水坑中倒映的天空，以及当司机转头时，路过树木的倒影在司机面罩上移动的轨迹。它完全通过代码生成了所有 12 条音轨。雨水击打挡风玻璃的声音，正是你看到雨刷器扫过的那一滴滴雨水。

And because the underlying scene is fully editable, an animator could change the weather outside while leaving the rest of the scene intact.

> **译**：而且由于底层场景是完全可编辑的，动画师可以更改外面的天气，同时保持场景的其余部分完好无损。

Compare the wireframe mesh and final render of a rally car cockpit as the driver navigates the course.MeshFinal render

> **译**：对比驾驶员导航赛道时拉力赛车驾驶舱的线框网格与最终渲染图。网格最终渲染图

The 3D wireframe and finished animation of a rally car on a wet forest road.

> **译**：湿润林道上拉力赛车的 3D 线框图与完成的动画。

We’re also seeing what these capabilities could mean for the scale of creative work a small team can take on and the iteration speed of larger teams.

> **译**：我们还看到了这些能力对于小团队能承担的创意工作规模以及大团队迭代速度的意义。

Over the course of a short sprint, a small team at OpenAI, working alongside the CRITTERZ⁠(opens in a new window) team behind the animated film, used GPT-Ada to turn CRITTERZ Island into a playable game in Unreal Engine (download it for Mac⁠(opens in a new window) and Windows⁠(opens in a new window)).

> **译**：在一次短暂的衝刺中，OpenAI 的一个小团队与动画电影背后的 CRITTERZ（在新窗口中打开）团队紧密合作，使用 GPT-Ada 将 CRITTERZ Island 做成了虚幻引擎（Unreal Engine）中的可玩游戏（可下载 Mac（在新窗口中打开）版和 Windows（在新窗口中打开）版）。

Game developers are often limited on what ideas they can try due to development cost and time tradeoffs. For CRITTERZ, the model built all the characters, animations, environment, and game mechanics so the developers could try more ideas and focus on the creative tasks of bringing CRITTERZ Island to life. Everything in the demo below, excluding the music, was generated by the model.

> **译**：游戏开发者常常因为开发成本和时间的权衡，而在可以尝试的想法上受到限制。对于 CRITTERZ，模型构建了所有的角色、动画、环境和游戏机制，让开发者能够尝试更多想法，并专注于将 CRITTERZ Island 呈现在现实中的创意任务。下面演示中的所有内容（音乐除外）均由模型生成。

For film and production studios, this makes it practical to turn more of the worlds and characters audiences love into games. For game developers, faster prototyping leads to more creative freedom to explore different ideas in parallel and ultimately better experiences in their games. Read more about the model’s game development capabilities here⁠.

> **译**：对于电影和制作工作室来说，这使得将观众喜爱的更多世界和角色转化为游戏变得切实可行。对于游戏开发者而言，更快的原型制作能带来更多的创作自由，从而并行探索不同的想法，并最终在他们的游戏中带来更好的体验。点击此处阅读更多关于该模型游戏开发能力的信息。

00:00

GPT-Ada sets a new high on Higgsfield’s new code-to-video benchmark⁠(opens in a new window):

> **译**：GPT-Ada 在 Higgsfield 全新的代码转视频基准测试（在新窗口中打开）中创下了新高：

For decades, one of the hardest challenges in robotics has been the trade-off between performance and generality. With GPT-Ada, we’re seeing a step change in our ability to overcome it.

> **译**：几十年来，机器人学中最艰巨的挑战之一就是性能与通用性之间的权衡。借助 GPT-Ada，我们看到我们在克服这一挑战的能力上实现了质的飞跃。

As our models have become more intelligent, more efficient, and better at understanding their surroundings, they’ve also become remarkably good at operating robots. Our internal robotics evaluations measure how well a single model can perform a wide range of tasks common in homes and factories. We’ve been particularly surprised by how well the model handles tasks and objects it’s never encountered during training. As the range of tasks it can perform has grown, it’s also gotten faster and more proficient at individual tasks.

> **译**：随着我们的模型变得越来越智能、越来越高效、越来越擅长理解周围环境，它们在操作机器人方面也变得异常出色。我们内部的机器人评估衡量了单个模型执行家庭和工厂中常见广泛任务的能力。我们特别惊讶于模型处理在训练期间从未遇到过的任务和对象时的出色表现。随着它能执行的任务范围不断扩大，它在单个任务上的速度和熟练度也得到了提升。

The video below shows a few of the tasks we tested. On the left, the model controls a virtual robot in a 3D physics simulation. An AI model built each scene to closely match the real-world setting, and the simulator calculates how objects respond to the robot’s movements. On the right, GPT-Ada performs those tasks with a real robot in our lab.

> **译**：下面的视频展示了我们测试的几项任务。左侧，模型在 3D 物理模拟中控制虚拟机器人。AI 模型构建了每个场景以紧密匹配真实世界的环境，模拟器则计算物体对机器人动作的反应。右侧，GPT-Ada 在我们实验室里用真实机器人执行这些任务。

00:00

The multiplier indicates how much the video is sped up in that moment.

> **译**：倍数表示视频在此时被加速了多少。

Our internal benchmarks test how well models can control a robot across the same 50 tasks, from opening a padlock with a key to sorting blocks on a moving conveyor belt. GPT-Ada outperformed earlier OpenAI models both in the real world and in simulation.

> **译**：我们的内部基准测试检验了模型在相同 50 项任务中控制机器人的能力，从用钥匙打开挂锁到在移动传送带上对积木进行分类。无论是现实世界还是模拟中，GPT-Ada 的表现都优于早期的 OpenAI 模型。

In one experiment, we asked GPT-Ada to operate a robot to open a 3D printer, remove a freshly printed vase, and close the door. As the robot lifted the vase out, the model noticed it was tilted. It raised the robot’s free hand to get a side view through the camera on its wrist, then used that view to guide the other hand as it straightened the vase and set it down beside the printer.

> **译**：在一项实验中，我们让 GPT-Ada 操作机器人打开 3D 打印机，取出刚打印好的花瓶，然后关上门。当机器人将花瓶提出来时，模型注意到它倾斜了。它抬起机器人的空闲手，通过手腕上的摄像头获取侧视图，然后利用该视图引导另一只手扶正花瓶，并将其放置在打印机旁边。

00:00

The video condenses approximately 73 minutes across four sessions into 58 seconds. The total time includes interruptions due to connectivity issues.

> **译**：该视频将四个会话中总计约 73 分钟的时长浓缩为 58 秒。总时间包括因连接问题而产生的中断。

We’ve also been surprised by how well GPT-Ada responds to feedback. In the video below, one of our researchers helped a robot practice Tchaikovsky’s Dance of the Sugar Plum Fairy, giving it feedback much like a piano teacher might give a student.

> **译**：我们也对 GPT-Ada 对反馈的响应之好感到惊讶。在下面的视频中，我们的一位研究人员帮助机器人练习柴可夫斯基的《糖果仙子舞曲》，就像钢琴老师教导学生那样为其提供反馈。

Between takes, the model tested different hand movements in simulation before trying them on the piano. In one passage, the robot went from missing 12 of 59 notes to playing all 59 correctly in less than 20 minutes.

> **译**：在每次排练之间，模型先在模拟中测试不同的手部动作，然后再尝试在钢琴上弹奏。在一个乐段中，机器人在不到 20 分钟的时间里，将弹错 59 个音符中的 12 个改进为全部 59 个音符完全正确。

00:00

We’re particularly excited about what this ability to learn from feedback and experiment in the physical world could mean for science and engineering. So much of what we learn comes from building things, taking them apart, or trying them out. Just as Voyager models help our engineers develop and test ideas in software, it’s also helping them iterate on physical products, including our own robots. Soon, Voyager models will help scientists design and carry out experiments from start to finish. By bringing general intelligence into the physical world, we hope to fundamentally change the bottlenecks that limit what humanity can build, produce, and provide.

> **译**：我们对这种从反馈中学习并在物理世界中进行实验的能力对科学和工程学可能意味着什么感到特别兴奋。我们的许多知识都来自于构建事物、将其拆解或进行尝试。正如 Voyager 模型帮助我们的工程师在软件中开发和测试想法一样，它也在帮助他们迭代物理产品，包括我们自己的机器人。不久之后，Voyager 模型将协助科学家从头到尾设计并执行实验。通过将通用智能引入物理世界，我们希望从根本上改变限制人类建造、生产和供给能力的瓶颈。

Through the Voyager program, we’re looking to partner with organizations that build or use robots. Whether you want to automate a task more reliably, get complex systems up and running faster, or use our real-time robotics API to control your robots as they encounter unfamiliar objects or situations, we’d like to work with you.

> **译**：通过 Voyager 项目，我们期待与制造或使用机器人的机构进行合作。无论您是想更可靠地自动化某项任务、更快地启动并运行复杂系统，还是希望在您的机器人遇到不熟悉的物体或情况时使用我们的实时机器人 API 来控制它们，我们都希望与您合作。

We’re still in the early days of understanding how the model’s capabilities will translate to robotics. This work will demand considerably higher standards of safety and reliability. Ensuring these systems act safely, in accordance with human intent, and within their defined limits will continue to be a core part of our efforts.

> **译**：我们目前对该模型的功能将如何转化为机器人技术的理解尚处于早期阶段。这项工作将对安全性和可靠性提出高得多的标准。确保这些系统安全地运行、符合人类意愿并在其定义的限制之内，将继续成为我们工作的核心部分。

We believe accelerating R&D is one of the biggest commercial opportunities in AI. Designing and shipping physical products has historically required immense energy, coordination, and technical expertise from hundreds to thousands of engineers.

> **译**：我们坚信，加速研发是人工智能领域最大的商业机遇之一。设计并交付实体产品在历史上一直需要数百乃至数千名工程师投入巨大的精力、协调工作以及专业技术。

Recent gains in quantitative reasoning, 2D/3D understanding, coding ability, and now engineering knowledge are creating a new opportunity for firms that make physical products to compress every aspect of their operations, from ideation to design to manufacturing.

> **译**：近期在定量推理、2D/3D理解、编码能力以及工程知识方面的进展，为制造实体产品的企业创造了一个新机遇，能够压缩从构思、设计到制造的各项运营环节。

Voyager program models set a new standard for performance in high-complexity engineering workflows. As we highlighted in our work with Mazda⁠, our models are now able to combine engineering design, simulation, and agent orchestration to explore dozens of iterations in parallel while keeping changes grounded in real-world physics. With Mazda, a candidate model for Voyager identified a design that reduced CX-5 simulated drag by 9.3%.

> **译**：Voyager项目模型为高复杂度工程工作流中的性能设定了新标准。正如我们在与马自达（Mazda）的合作中所强调的那样，我们的模型现在能够将工程设计、仿真和智能体编排结合起来，并行探索数十种迭代方案，同时确保所有变更都植根于真实世界的物理规律。在与马自达的合作中，Voyager的一个候选模型确定了一项设计，使CX-5的模拟风阻降低了9.3%。

On the hardest problems in Diode’s PCB Gym benchmark⁠(opens in a new window), which tests circuit board placement and routing, GPT-Ada achieved the highest score to date, more than double that of competitor frontier models.

> **译**：在测试电路板布局与布线的Diode PCB Gym基准测试的最难问题上，GPT-Ada取得了迄今为止的最高分，超过了竞争对手前沿模型得分的两倍。

Placement and routing scores on a scale of 0 to 100.

> **译**：布局与布线评分范围为0到100分。

We also tested the model across a range of engineering tasks. In automotive design studies, the model independently explored material choices, optimized the geometry of load-bearing components, and adjusted the chassis to balance downforce, drag, and speed.

> **译**：我们还在一系列工程任务中对该模型进行了测试。在汽车设计研究中，该模型独立探索了材料选择，优化了承重部件的几何形状，并调整了底盘以平衡下压力、风阻和速度。

In the example below, GPT-Ada designed a laptop from scratch, bringing together the motherboard, battery, cooling system, and case in a single 3D design. In separate tests, it also performed the detailed engineering checks needed to ensure products work reliably when manufactured at scale.

> **译**：在下面的示例中，GPT-Ada从头设计了一台笔记本电脑，将主板、电池、散热系统和外壳整合到一个单一的3D设计中。在单独的测试中，它还执行了详细的工程检查，以确保产品在大规模制造时能够可靠运行。

00:00

Voyager models are OpenAI’s best at estimating how likely an event is to happen and at identifying the signals that help predict it.

> **译**：Voyager模型是OpenAI在估计事件发生概率以及识别有助于预测该事件的信号方面表现最好的模型。

Accurate probability estimates are critical across industries. The difference between a 55% and a 95% chance of an event can change how much risk a trader hedges, whether an airline reroutes flights, or how much inventory a manufacturer keeps on hand. Even small improvements in these estimates can create significant economic value when compounded across thousands of decisions at a firm.

> **译**：准确的概率估计对各行各业都至关重要。某一事件发生的概率是55%还是95%，会改变交易员对冲风险的额度、航空公司是否更改航班航线，或制造商保留多少库存。当这些估算在一家企业的数千项决策中复合叠加时，即使是微小的改进也能创造巨大的经济价值。

In a backtest using 824 questions from ForecastBench, a candidate model for Voyager reduced forecast error by 14.5% compared to the consensus of prediction markets and forecasting communities, where both humans and automated systems participate. The questions came from nine ForecastBench rounds held after all five models’ knowledge cutoffs, eliminating memorization risk.

> **译**：在使用来自ForecastBench的824个问题进行的回测中，Voyager的一个候选模型将预测误差降低了14.5%，相比之下，人类和自动化系统均参与的预测市场与预测社区共识的误差则更高。这些问题来自五个模型知识截止日期之后举办的九轮ForecastBench测试，从而消除了背题（记忆）风险。

During the backtest, we limited web searches to pages archived before each forecast was due. For each question, we compared the models’ estimates with the probability implied by the market price or community forecast at that deadline.

> **译**：在回测期间，我们将网络搜索限制在每个预测截止日期之前归档的网页。对于每个问题，我们将模型的估计值与该截止日期时市场价格或社区预测所隐含的概率进行了比较。

Early industry adopters highlighted GPT-Ada’s strength in independently generating and pursuing novel, impactful ideas on open-ended research problems.

> **译**：早期行业采用者强调了GPT-Ada在独立生成和追求开放式研究问题中具有新颖且具有影响力的想法方面的优势。

We measure forecast error using the Brier score, which compares predicted probabilities with actual outcomes and penalizes confident mistakes more heavily.

> **译**：我们使用布里尔分数（Brier score）来衡量预测误差，该分数将预测概率与实际结果进行比较，并对过于自信的错误施加更重的惩罚。

We’ve observed a step change in GPT-Ada’s ability to autonomously build complex software. The model excels at working on ambitious multistep, multi-agent software projects like low-level infrastructure and migrations. In an internal example, an engineer on the Codex team used it to build a JavaScript engine tailored to OpenAI’s security and infrastructure needs in two days.

> **译**：我们观察到GPT-Ada自主构建复杂软件的能力发生了质的飞跃。该模型擅长处理诸如底层基础设施和迁移等宏大的多步骤、多智能体软件项目。在一个内部示例中，Codex团队的一名工程师利用它在两天内构建了一个量身定制的JavaScript引擎，以满足OpenAI的安全和基础设施需求。

Instead of staffing a team of experts to supervise incremental output of carefully prompted agents, this model produced a deeply complex project’s first version to spec with minimal steering. The model’s architectural judgment let us provide a set of constraints and a goal, so agents could do the work. This project demonstrates GPT-Ada’s unprecedented ability to orchestrate fleets of agents with software design taste to build complex systems.

> **译**：该模型没有配备专家团队去监督经过精心提示的智能体的渐进式产出，而是以最少的引导按规范产出了一个极其复杂的项目的第一版。该模型的架构判断力使我们能够提供一组约束条件和一个目标，从而让智能体能够完成这项工作。该项目展示了GPT-Ada前所未有的能力——能够凭借软件设计品味编排大量智能体群来构建复杂的系统。

#### Motivations to attempt a fully custom solution

In our products, models can write JavaScript to call tools. This is commonly called Programmatic Tool Calling⁠(opens in a new window) or Code Mode. We’ve offered this since March, and it has been the default for our models since GPT-5.6. While beneficial for users, our implementation has limitations around long-running programs and has also required significant investment in securing related infrastructure.

> **译**：在我们的产品中，模型可以编写JavaScript来调用工具。这通常被称为程序化工具调用（Programmatic Tool Calling）或代码模式（Code Mode）。我们自3月以来便已提供此功能，并且自GPT-5.6以来，它一直是我们模型的默认设置。虽然这对用户很有益，但我们的实现方案在长时间运行的程序方面存在局限性，并且在保障相关基础设施安全方面也投入了巨资。

The engine we currently use doesn’t support saving and restoring at arbitrary times. It is common for the model to use JS to wait for some operation and in our infrastructure today there are roughly 100 waiting programs at any given time for each actively executing program. Because our engine does not support arbitrary save/restore, our products rely on individual JS instances being easy for a model to reconstruct if it was waiting on something when we discard JS instances during maintenance.

> **译**：我们目前使用的引擎不支持在任意时间点进行保存和恢复。模型经常使用JS来等待某些操作，并且在我们当前的基础设施中，对于每个正在积极执行的程序，在任何给定时间大约有100个等待中的程序。由于我们的引擎不支持任意保存/恢复，因此如果我们在维护期间丢弃JS实例时模型正在等待某些内容，我们的产品就依赖于各个JS实例能够易于由模型进行重建。

We continue to find meaningful vulnerabilities in the V8 JS engine⁠(opens in a new window) when applying our frontier models for red teaming despite having disabled its just-in-time (JIT) compiler. To some extent this is to be expected given the massive complexity of JS specifications and the memory-unsafe implementation of the JS engine we use. We mitigate this concern by investing heavily in proactive and continual scanning, along with many layers of sandboxing, from in-process memory isolation to full hypervisor and network isolation.

> **译**：当应用我们的前沿模型进行红队测试时，尽管禁用了其即时（JIT）编译器，我们仍不断在V8 JS引擎中发现有意义的漏洞。考虑到JS规范的巨大复杂性以及我们所使用的JS引擎在内存实现上的不安全性，在某种程度上这是意料之中的。我们通过大量投资于主动且持续的扫描，以及多层沙箱技术（从进程内内存隔离到完整的虚拟机监控程序和网络隔离）来缓解这一隐患。

#### Building a JavaScript engine for domain-specific constraints

One of our engineers had two primary goals existing options don’t support: first, secure in-process execution (to reduce the cost of protection against malicious JS) and second, granularly versioned snapshots of runtime state at arbitrary pause points (to prevent needing to regenerate code).

> **译**：我们的一位工程师有两个现有选项不支持的主要目标：第一，安全的进程内执行（以降低防范恶意JS的保护成本）；第二，在任意暂停点对运行时状态进行细粒度版本控制的快照（以避免需要重新生成代码）。

Our engineer set the initial design, chose the tests, and required the engine to use only safe Rust without the standard library or external dependencies. Using GPT-Ada, agents divided up the work, built the engine, and ran the tests, with only sporadic guidance from the engineer. Our engineer used only 2,130 words across 88 messages to get the engine to a >98% conformance pass rate, contributing to a total of 4,157 words across 178 messages for all the outputs described here. In total, agents wrote over 375,000 non-empty lines of code and tests, about 90 lines of thoroughly tested code per word of the input prompts. GPT-Ada took all of the engineer’s conversations with agents on the project and made this interactive tour⁠(opens in a new window):

> **译**：我们的工程师设定了初始设计，选择了测试，并要求该引擎仅使用不含标准库或外部依赖项的安全Rust。在GPT-Ada的协助下，智能体分工合作、构建引擎并运行测试，期间仅受到该工程师的零星指导。该工程师在88条消息中仅使用了2,130个词，就使该引擎的合规性通过率达到了98%以上，为这里描述的所有输出贡献了总计178条消息、4,157个词。总体而言，智能体编写了超过375,000行非空的源代码和测试代码，输入提示词每词大约对应90行经过充分测试的代码。GPT-Ada获取了该工程师在项目期间与智能体的所有对话，并制作了这趟互动之旅：

Click through to see a log of the engineer-written prompts and what the current Voyager model built at each turn. We share this to give a sense of how little steering was needed to get to a working engine.

> **译**：点击浏览工程师编写的提示词日志以及当前Voyager模型在每个轮次中构建的内容。我们分享这一点，是为了让人感受到构建出一个可用的引擎所需的引导是多么微乎其微。

In two days, a fleet of ~70 GPT-Ada agents at a time collaborated over 3,000 cumulative agent-hours to build jillclimb⁠(opens in a new window), using an average of ~270 CPUs and over 1TiB of RAM at a time. Workers cumulatively used over 12,000 vCPU-hours and nearly 50,000 RAM-GiB-hours. At the end of two days, the project passed nearly all the JS tests the engineer selected.

> **译**：在两天的时间里，由大约70个GPT-Ada智能体组成的集群同时协作，累计耗费了超过3,000个智能体小时来构建jillclimb，平均同时使用了约270个CPU和超过1TiB的内存。所有工作进程累计使用了超过12,000个vCPU小时和近50,000个RAM-GiB小时。两天结束时，该项目通过了工程师所选择的几乎所有JS测试。

PassedMissedHover, then click to pinTap or slideArrows change timeArrows move the cursor8%57m41%2.5h59%3h97%9.5h98%45.5h100%FinalMissed45.5hUppercase.js

> **译**：通过 未通过 悬停后点击即可固定 轻点或滑动 方向键调整时间 方向键移动光标 8% 57分钟 41% 2.5小时 59% 3小时 97% 9.5小时 98% 45.5小时 100% 最终 未通过 45.5小时 Uppercase.js

Matching capitals like A and ⁦Ω⁩

> **译**：匹配像A和Ω这样的大写字母

One of the 2% still missing

> **译**：仍未通过的2%中的一个

The final result includes work with several models. Earlier scores are estimates.

> **译**：最终结果包含了多个模型的协作成果。早期的得分为估计值。

In two days, the jillclimb engine dramatically improved its pass rate.

> **译**：在两天内，jillclimb 引擎显著提高了其通过率。

For the engineer, the surprise was the agents’ ability to create sustainable architecture decisions as the software changed, a property we hadn’t observed to this degree with previous models. Without causing architectural erosion or brittle software layers, agents autonomously built the system from scratch. How we built jillclimb

> **译**：对工程师而言，最令人惊喜的是，随着软件的发展，智能体展现出了制定可持续架构决策的能力——这是我们在以前的模型中从未观察到如此程度的特性。在没有引发架构侵蚀或软件层脆弱性的情况下，智能体从零开始自主构建了整个系统。我们是如何构建 jillclimb 的

## Safety

GPT-Ada has gone through our full suite of safety, security, and alignment testing, including with third parties, and comes with built-in safeguards like all of our broadly available models. Alongside our own safety and alignment evaluations, we’ve worked with independent evaluators to assess GPT-Ada’s capabilities and test its safeguards. Like GPT-6.3 Astra, GPT-Ada meets the Critical threshold for cybersecurity and the High thresholds for biological and chemical capabilities and AI self-improvement under our Preparedness Framework⁠. Through Voyager, we’ll work closely with select companies and research organizations to introduce new capabilities iteratively, assess their performance and risks in specific applications, and refine safeguards as we learn.

> **译**：GPT-Ada 已经通过了我们全套的安全、安全防护和对齐测试（包括第三方测试），并像我们所有广泛提供的模型一样内置了安全保障。除了我们自己的安全和对齐评估外，我们还与独立评估机构合作，评估 GPT-Ada 的能力并对其安全保障进行测试。与 GPT-6.3 Astra 类似，根据我们的防范框架，GPT-Ada 达到了网络安全的“关键”阈值，以及生物和化学能力与人工智能自我改进的“高”阈值。通过 Voyager，我们将与精选公司和研究机构紧密合作，以迭代方式引入新功能，评估其在特定应用中的性能和风险，并在实践中不断完善安全保障。

As AI capabilities advance, our ability to understand, align, and secure these systems must stay ahead. As we’ve previously shared⁠, we’ve strengthened the safeguards and alignment requirements for how we train, test, and deploy our models.

> **译**：随着人工智能能力的不断进步，我们理解、对齐和保护这些系统的能力也必须走在前列。正如我们之前分享的那样，我们已经加强了模型训练、测试和部署方式的安全保障和对齐要求。

GPT-Ada advances the frontier in several areas where new capabilities can have a meaningful impact, and also warrant particular care in how we deploy them. Improvements in chip design and kernel optimization could significantly accelerate the development of future AI systems, while advances in robotics and physical engineering will require increasingly high standards of safety and reliability as AI takes on more complex tasks in the physical world. We will grant access to partners on specific use cases based on the problems they want to solve. What we learn together will inform how we think about expanding access to these capabilities in the future.

> **译**：GPT-Ada 在多个领域推进了技术前沿，这些领域的新能力可以产生深远影响，同时也需要在部署时予以格外谨慎。芯片设计和内核优化的改进可以显著加速未来人工智能系统的开发，而随着人工智能在物理世界中承担更复杂的任务，机器人技术和物理工程的进步将需要越来越高的安全性与可靠性。我们将根据合作伙伴想要解决的问题，授予其特定用例的访问权限。我们在合作中汲取的经验，将为我们未来如何考虑扩大这些功能的访问范围提供参考。

Read more about our evaluations and safeguards in our system card⁠(opens in a new window).

> **译**：阅读我们的系统卡片（在新窗口中打开），了解有关我们评估和安全保障的更多信息。

## Availability

Many of the people best positioned to put our most advanced AI to work are outside OpenAI. We’re starting OpenAI Voyager with a small group of these companies and research organizations. How we work with each partner will depend on the problem they’re trying to solve and the capabilities required to solve it.

> **译**：许多最适合将我们最先进的人工智能投入实际应用的人并不在 OpenAI 内部。我们正与一小批此类公司和研究机构启动 OpenAI Voyager。我们与每个合作伙伴的合作方式将取决于他们试图解决的问题以及解决该问题所需的能力。

In some cases, partners will use our models directly. In others, our researchers will run experiments on their behalf using models still in development at OpenAI. What we learn together will help shape the research we pursue next.

> **译**：在某些情况下，合作伙伴将直接使用我们的模型；而在另一些情况下，我们的研究人员将代表他们使用 OpenAI 仍在开发中的模型进行实验。我们共同汲取的经验将有助于塑造我们接下来要追求的研究方向。

GPT-Ada, one of the models behind the results we’ve shared here, is the first we’re making available through Voyager. Customers will be able to use it in Codex, through the OpenAI API, and through partner platforms.

> **译**：GPT-Ada 是我们在此分享的成果背后的模型之一，也是我们通过 Voyager 推出的首款模型。客户将能够在 Codex、OpenAI API 以及合作伙伴平台中使用它。

We named GPT-Ada after Ada Lovelace, the 19th-century mathematician who imagined that a machine designed to do arithmetic could one day compose music. Her spirit of discovery embodies what we aim to accelerate with this model.

> **译**：我们将 GPT-Ada 命名为 Ada Lovelace，以纪念这位 19 世纪的数学家，她曾设想一台专为算术设计的机器有一天能够创作音乐。她的探索精神体现了我们希望通过该模型加速实现的目标。

As our research advances, we’ll continue to bring new models and capabilities to Voyager partners. We also plan to bring many of these capabilities to our broadly available models.

> **译**：随着研究的推进，我们将继续为 Voyager 合作伙伴带来新的模型和能力。我们还计划将其中许多功能引入我们广泛提供的模型中。

If there’s a problem your organization has spent years trying to solve, an idea that’s always been too time-consuming to pursue, or a challenge that would transform your industry, we’d like to hear from you. Register your interest⁠

> **译**：如果您的组织有多年来一直试图解决的问题、一直因过于耗时而无法追求的想法，或者能够改变您所在行业的挑战，我们很希望听到您的声音。登记您的兴趣

Ada Lovelace, painted by Margaret Sarah Carpenter, 1836. UK Government Art Collection, via Wikimedia Commons.

> **译**：Ada Lovelace 画像，由 Margaret Sarah Carpenter 于 1836 年创作。英国政府艺术收藏，通过维基共享资源。

## What will you discover?

Get in touch

(opens in a new window)

> **译**：（在新窗口中打开）
