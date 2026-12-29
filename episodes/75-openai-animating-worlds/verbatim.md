# Animating Worlds (OpenAI) · 原文全文

> **来源说明**：源自官方原文全文（https://openai.com/index/animating-worlds/）
>
> **阅读导航**：本页为 100% 完整原始文本（零删减，支持上方关键词检索跳转）。快速把握核心结论请切换 [[tab:digest|精华摘要]]，图文结构化精读请切换 [[tab:transcript|精编全文]]，人物与概念速查见 [[tab:glossary|人物与术语]]。

---

What you are about to see was created by humans using one of our Voyager models.

> **译**：你即将看到的内容是由人类使用我们的 Voyager 模型之一创作的。

00:00

Scroll to continue

> **译**：滚动以继续

# Animating worlds

A deeper preview of how artists can use AI to create and refine fully editable animations.

> **译**：关于艺术家如何利用 AI 创建和精炼完全可编辑动画的更深入预览。

We’re sharing a deeper preview of how artists can use our most advanced models to help them create fully editable animations. One of the things that excites us most about building more intelligent models is the possibility of helping more people make something beautiful. Advances in coding and tool use have made it possible for these models to build and animate entire worlds, while giving artists precise control over everything from the lighting of a scene to the timing of a character’s smile.

> **译**：我们正在分享一个更深入的预览，展示艺术家如何使用我们最先进的模型来帮助他们创建完全可编辑的动画。在构建更智能模型的过程中，令我们最兴奋的事情之一就是有可能帮助更多人创作出美丽的事物。编程和工具使用方面的进展使这些模型能够构建和动画化整个世界，同时让艺术家能够精确控制从场景光照到角色微笑时机的每一个细节。

Through OpenAI Voyager⁠, we’re giving select companies and research organizations earlier access to these most advanced AI capabilities.

> **译**：通过 OpenAI Voyager，我们正向部分精选公司和研究机构提供对这些最先进 AI 功能的早期访问权限。

One of the first models in the program is GPT‑Ada, a model that can write code and use professional 3D tools to create the characters, environments, and camera movements that make up an animated film. Because artists can edit each of these elements independently, they can revisit their creative decisions throughout production, experiment with different directions, and preserve the details of a scene they want to keep.

> **译**：该计划中的首批模型之一是 GPT-Ada，这是一个能够编写代码并使用专业 3D 工具来创建构成动画电影的角色、环境和镜头运动的模型。由于艺术家可以独立编辑这些元素中的每一个，他们可以在整个制作过程中重新审视自己的创意决策，试验不同的方向，并保留场景中想要保留的细节。

## Animation studies

The opening film and the following studies offer a first look at how artists can use our models for animation. Each study explores a different aspect of the creative process, from building detailed environments and animating characters to experimenting with composition, lighting, and camera movement.

> **译**：开场影片和随后的研究初步展示了艺术家如何利用我们的模型进行动画制作。每项研究都探讨了创作过程的不同方面，从构建细致的场景、为角色赋予动画，到尝试构图、光照和镜头运动。

Use the arrow keys to choose a film, then press Enter to compare the render and mesh.

> **译**：使用方向键选择影片，然后按回车键对比渲染图与网格。

## From code to screen

Building an animated world requires reasoning about how objects move, how light interacts with different materials, and how changes in one part of a scene affect everything around it. Our models can use code to simulate these interactions.

> **译**：构建一个动画世界需要推理物体如何运动、光线如何与不同材质交互，以及场景某一部分的变化如何影响周围的一切。我们的模型可以利用代码来模拟这些交互。

The same underlying 3D world can be adapted for other creative projects. In game development⁠, for example, we’ve used GPT‑Ada to turn the world of an animated film into a playable game, giving players the freedom to explore environments and interact with characters beyond the original story.

> **译**：同样的底层 3D 世界可以适配到其他创意项目中。例如，在游戏开发中，我们曾使用 GPT-Ada 将动画电影的世界转化为可玩的游戏，让玩家能够自由探索环境，并在原故事之外与角色互动。

The film couldn’t load.

> **译**：影片无法加载。

Loading…

Example direction

> **译**：示例方向

Carry a red scarf from a market stall to a mountain goat’s horns.

> **译**：将一条红围巾从集市摊位带到山羊的角上。

Drapescarf/costume.py:27

26def draw(s,times):27p,q = map(cloth,times)28n,m = normals(p),normals(q)29s.mesh(p,TRI,mat,end=q,normal=n,normal_end=m,uv=UV)

Drapescarf/costume.py:29

26def draw(s,times):27p,q = map(cloth,times)28n,m = normals(p),normals(q)29s.mesh(p,TRI,mat,end=q,normal=n,normal_end=m,uv=UV)

Camerashot.py:211

208def eye(t):210at = _boom(t)211az, el = np.radians(_head(t))215focal = _zoom(t) / 36.

Ikat patternscarf/costume.py:10

9def scarf(s):10color, feature = ikat.swatch()

Example direction

> **译**：示例方向

Carry a red scarf from a market stall to a mountain goat’s horns.

> **译**：将一条红围巾从集市摊位带到山羊的角上。

- Drapescarf/costume.py

26def draw(s,times):27p,q = map(cloth,times)28n,m = normals(p),normals(q)29s.mesh(p,TRI,mat,end=q,normal=n,normal_end=m,uv=UV)

- Camerashot.py

208def eye(t):210at = _boom(t)211az, el = np.radians(_head(t))215focal = _zoom(t) / 36.

- Ikat patternscarf/costume.py

9def scarf(s):10color, feature = ikat.swatch()

SceneMaterialsFilm

> **译**：场景材质胶片

GPT‑Ada choreographed the forces acting on the scarf, and the physics simulation worked out how the fabric would respond throughout its journey. Even the moment it catches on the goat’s horns happens within that same continuous simulation.

> **译**：GPT-Ada 精心编排了作用于围巾的各种力，而物理仿真则计算出了整个过程中布料将如何做出反应。甚至连围巾挂在山羊角上的那一刻，也是在同一个连续的仿真过程中发生的。

The film couldn’t load.

> **译**：影片无法加载。

Loading…

Example direction

> **译**：示例方向

Follow a handrail down to a city beneath the ice.

> **译**：沿着扶手一路向下，通往冰层之下的城市。

Handrailsshot/rail.cpp:440

> **译**：Handrailsshot/rail.cpp:440

440barrier(r,in);441barrier(r,out);

> **译**：barrier(r, in); barrier(r, out);

Handrailsshot/rail.cpp:441

> **译**：Handrailsshot/rail.cpp:441

440barrier(r,in);441barrier(r,out);

> **译**：barrier(r, in); barrier(r, out);

Platformshot/station.cpp:396

> **译**：Platformshot/station.cpp:396

395Station kit(s);396kit.build(Build(a),portSign(s));397a.finish(s).place(s,translate({-17,14,268})*rotateZ(8*deg));

> **译**：Station kit(s); kit.build(Build(a), portSign(s)); a.finish(s).place(s, translate({-17, 14, 268}) * rotateZ(8 * deg));

Cameracamera.py:200

> **译**：Cameracamera.py:200

196lens = zoom_at(t) * breathing200return Camera(track(t), rotation,201lens=lens, aperture=lens/5., inv_focus=focus)

> **译**：lens = zoom_at(t) * breathing200return Camera(track(t), rotation, lens=lens, aperture=lens/5., inv_focus=focus)

Ice wallsshot/ice.cpp:16

> **译**：Ice wallsshot/ice.cpp:16

15return scene.add(Material{16.inside=Medium::ice,.shader=Shader::wall17});

> **译**：返回 scene.add(Material{inside=Medium::ice,.shader=Shader::wall});

Example direction

> **译**：示例方向

Follow a handrail down to a city beneath the ice.

> **译**：沿着扶手一路向下，通往冰层之下的城市。

- Handrailsshot/rail.cpp

440barrier(r,in);441barrier(r,out);

> **译**：barrier(r, in); barrier(r, out);

- Platformshot/station.cpp

395Station kit(s);396kit.build(Build(a),portSign(s));397a.finish(s).place(s,translate({-17,14,268})*rotateZ(8*deg));

> **译**：Station kit(s); kit.build(Build(a), portSign(s)); a.finish(s).place(s, translate({-17, 14, 268}) * rotateZ(8 * deg));

- Cameracamera.py

196lens = zoom_at(t) * breathing200return Camera(track(t), rotation,201lens=lens, aperture=lens/5., inv_focus=focus)

> **译**：lens = zoom_at(t) * breathing200return Camera(track(t), rotation, lens=lens, aperture=lens/5., inv_focus=focus)

- Ice wallsshot/ice.cpp

15return scene.add(Material{16.inside=Medium::ice,.shader=Shader::wall17});

> **译**：返回 scene.add(Material{inside=Medium::ice,.shader=Shader::wall});

SceneMaterialsFilm

> **译**：场景材质胶片

GPT‑Ada simulated underwater currents across 9 million grid cells to calculate how bubbles move through the lift’s wake. It also traced how light bends and reflects at both surfaces of a glass window.

> **译**：GPT-Ada 模拟了 900 万个网格单元中的水流，以计算气泡在升力尾流中的运动方式。它还追踪了光线如何在玻璃窗的两个表面发生折射和反射。

The film couldn’t load.

> **译**：影片无法加载。

Loading…

Example direction

> **译**：示例方向

Start with a drop of dew and pull back to reveal a city in the clouds.

> **译**：从一滴露珠开始，拉远镜头以展现云端之城。

Leaf bladedew/macro.py:27

> **译**：叶片露珠/macro.py:27

27hem.tailor(leaf,mark)28v = Varnish(leaf,mark)29p,rel,n,tris = blade.mesh(leaf)

> **译**：27hem.tailor(leaf,mark)28v = Varnish(leaf,mark)29p,rel,n,tris = blade.mesh(leaf)

Leaf bladedew/macro.py:29

> **译**：叶片露珠/macro.py:29

27hem.tailor(leaf,mark)28v = Varnish(leaf,mark)29p,rel,n,tris = blade.mesh(leaf)

> **译**：27hem.tailor(leaf,mark)28v = Varnish(leaf,mark)29p,rel,n,tris = blade.mesh(leaf)

Focusworld/glide.py:119

> **译**：Focusworld/glide.py:119

117def camera(t):119D = focus(t)123return Camera.lens(position(t), basis, mm=mm, focus=1/D, fstop=mm/aperture)

> **译**：117def camera(t):119D = focus(t)123return Camera.lens(position(t), basis, mm=mm, focus=1/D, fstop=mm/aperture)

Dropletdew/skin.py:204

> **译**：Dropletdew/skin.py:204

202M = poise.matrix(poise.times)203for i,s in enumerate(take):204s.place(B,f'meniscus{i}',M,poise.times)

> **译**：202M = poise.matrix(poise.times)203for i,s in enumerate(take):204s.place(B,f'meniscus{i}',M,poise.times)

Example direction

> **译**：示例方向

Start with a drop of dew and pull back to reveal a city in the clouds.

> **译**：从一滴露珠开始，拉远镜头以展现云端之城。

- Leaf bladedew/macro.py

27hem.tailor(leaf,mark)28v = Varnish(leaf,mark)29p,rel,n,tris = blade.mesh(leaf)

> **译**：27hem.tailor(leaf,mark)28v = Varnish(leaf,mark)29p,rel,n,tris = blade.mesh(leaf)

- Focusworld/glide.py

117def camera(t):119D = focus(t)123return Camera.lens(position(t), basis, mm=mm, focus=1/D, fstop=mm/aperture)

> **译**：117def camera(t):119D = focus(t)123return Camera.lens(position(t), basis, mm=mm, focus=1/D, fstop=mm/aperture)

- Dropletdew/skin.py

202M = poise.matrix(poise.times)203for i,s in enumerate(take):204s.place(B,f'meniscus{i}',M,poise.times)

> **译**：202M = poise.matrix(poise.times)203for i,s in enumerate(take):204s.place(B,f'meniscus{i}',M,poise.times)

SceneMaterialsFilm

> **译**：场景材质胶片

To capture the moment a raindrop breaks free, the model simulated gravity and surface tension at a resolution of 0.14 millimeters, even accounting for how the wind impacts the leaf’s bend.

> **译**：为了捕捉雨滴挣脱束缚的那一刻，模型以 0.14 毫米的分辨率模拟了重力和表面张力，甚至将风对叶片弯曲的影响也计算在内。

The film couldn’t load.

> **译**：影片无法加载。

Loading…

Example direction

> **译**：示例方向

Give two birds a place to nest inside a rusting machine.

> **译**：在生锈的机器内部为两只鸟提供一个筑巢的地方。

Housingrefuge/mech/collar.py:84

> **译**：Housing refuge/mech/collar.py:84

80# The cassette. Hard plane underneath to mount to84case = g.plate(body, .171, .019, rounding=.038,pitch=.060)

> **译**：# 卡带。下方用于安装的硬质平面 case = g.plate(body, .171, .019, rounding=.038, pitch=.060)

Fastenerrefuge/mech/collar.py:128

> **译**：Fastener refuge/mech/collar.py:128

128foot.add(g.lathe(shoulder,rounding=.0008,segments=38), 'ore')129foot.bolts([[0,0,.039]], .026, "zinc")

> **译**：128foot.add(g.lathe(shoulder,rounding=.0008,segments=38), '矿石')129foot.bolts([[0,0,.039]], .026, "锌")

Fastenerrefuge/mech/collar.py:129

> **译**：Fastener refuge/mech/collar.py:129

128foot.add(g.lathe(shoulder,rounding=.0008,segments=38), 'ore')129foot.bolts([[0,0,.039]], .026, "zinc")

> **译**：128foot.add(g.lathe(shoulder,rounding=.0008,segments=38), '矿石')129foot.bolts([[0,0,.039]], .026, "锌")

Raindroprefuge/rain.py:23

> **译**：Raindrop refuge/rain.py:23

23Bolt = np.array([-.61755,-.89157, .5585])84def _center(h, x, y):85return Bolt + np.array([x, y,-h])*.001

> **译**：23Bolt = np.array([-.61755,-.89157, .5585])84def _center(h, x, y):85return Bolt + np.array([x, y,-h])*.001

Raindroprefuge/rain.py:85

> **译**：Raindroprefuge/rain.py:85

23Bolt = np.array([-.61755,-.89157, .5585])84def _center(h, x, y):85return Bolt + np.array([x, y,-h])*.001

> **译**：23Bolt = np.array([-.61755,-.89157, .5585])84def _center(h, x, y):85return Bolt + np.array([x, y,-h])*.001

Example direction

> **译**：示例方向

Give two birds a place to nest inside a rusting machine.

> **译**：在生锈的机器内部为两只鸟提供一个筑巢的地方。

- Housingrefuge/mech/collar.py

80# The cassette. Hard plane underneath to mount to84case = g.plate(body, .171, .019, rounding=.038,pitch=.060)

> **译**：# 卡带。下方用于安装的硬质平面 case = g.plate(body, .171, .019, rounding=.038, pitch=.060)

- Fastenerrefuge/mech/collar.py

128foot.add(g.lathe(shoulder,rounding=.0008,segments=38), 'ore')129foot.bolts([[0,0,.039]], .026, "zinc")

> **译**：128foot.add(g.lathe(shoulder,rounding=.0008,segments=38), '矿石')129foot.bolts([[0,0,.039]], .026, "锌")

- Raindroprefuge/rain.py

23Bolt = np.array([-.61755,-.89157, .5585])84def _center(h, x, y):85return Bolt + np.array([x, y,-h])*.001

> **译**：23Bolt = np.array([-.61755,-.89157, .5585])84def _center(h, x, y):85return Bolt + np.array([x, y,-h])*.001

SceneMaterialsFilm

> **译**：场景材质胶片

GPT‑Ada was able to visualize the nesting material across four types of simulated fibers, each with its own stiffness and air resistance.

> **译**：GPT-Ada 能够可视化四种模拟纤维中的筑巢材料，每种纤维都具有各自的刚度和空气阻力。

The film couldn’t load.

> **译**：影片无法加载。

Loading…

Example direction

> **译**：示例方向

Send a space station falling through Jupiter’s clouds.

> **译**：让一座空间站坠入木星的云层中。

Station wheelfall/station.py:36

> **译**：Wheelfall/station.py:36

35b = Builder(stock)36b.install(wheel.ring)37self.hoop = b.group()

> **译**：35b = Builder(stock)36b.install(wheel.ring)37self.hoop = b.group()

Spokesfall/station.py:41

> **译**：Spokesfall/station.py:41

39b = Builder(stock)40b.install(hub.rotor)41self.spokes = bend.spokes(b.group())

> **译**：39b = Builder(stock)40b.install(hub.rotor)41self.spokes = bend.spokes(b.group())

Sailsfall/station.py:70

> **译**：Sailsfall/station.py:70

68self.chassis.add(g,t0,t1)69for i in range(3):70g.place(self.sails.wing(i,t0,t1))

> **译**：68self.chassis.add(g,t0,t1)69for i in range(3):70g.place(self.sails.wing(i,t0,t1))

Atmospherefall/production.py:82

> **译**：Atmospherefall/production.py:82

80self.station = station.Station()82self.planet = atmos.create(device,quality.bake,palette.air,palette.pigments)

> **译**：80self.station = station.Station()82self.planet = atmos.create(device,quality.bake,palette.air,palette.pigments)

Example direction

> **译**：示例方向

Send a space station falling through Jupiter’s clouds.

> **译**：让一座空间站坠入木星的云层中。

- Station wheelfall/station.py

35b = Builder(stock)36b.install(wheel.ring)37self.hoop = b.group()

> **译**：35b = Builder(stock)36b.install(wheel.ring)37self.hoop = b.group()

- Spokesfall/station.py

39b = Builder(stock)40b.install(hub.rotor)41self.spokes = bend.spokes(b.group())

> **译**：39b = Builder(stock)40b.install(hub.rotor)41self.spokes = bend.spokes(b.group())

- Sailsfall/station.py

68self.chassis.add(g,t0,t1)69for i in range(3):70g.place(self.sails.wing(i,t0,t1))

> **译**：68self.chassis.add(g,t0,t1)69for i in range(3):70g.place(self.sails.wing(i,t0,t1))

- Atmospherefall/production.py

80self.station = station.Station()82self.planet = atmos.create(device,quality.bake,palette.air,palette.pigments)

> **译**：80self.station = station.Station()82self.planet = atmos.create(device,quality.bake,palette.air,palette.pigments)

SceneMaterialsFilm

> **译**：场景材质胶片

GPT‑Ada calculated more than 12 million simulated light paths to render how the lightning illuminated the clouds. The model also calculated the sail’s speed and spin at the instant it broke loose, simulating how it would tumble.

> **译**：GPT-Ada 计算了超过 1200 万条模拟光路，以渲染闪电如何照亮云层。该模型还计算了帆在脱落瞬间的速度和自转，从而模拟其翻滚的动态。

## Making a scene your own

Artists can go back and forth with GPT‑Ada as a scene takes shape, input their visual designs, describing what they have in mind, reviewing the results, and refining individual details through follow-up prompts.

> **译**：在场景成型过程中，艺术家可以与 GPT-Ada 持续互动、输入他们的视觉设计、描述构想、查看结果，并借助后续提示词细化单个细节。

In one animation, we asked GPT‑Ada to imagine the world from a dinosaur’s point of view. From there, we explored changes to the lighting, weather, camera angles, and even the dinosaur’s appearance. Artists can keep refining the same scene through conversation or take over and edit it by hand.

> **译**：在一段动画中，我们让 GPT-Ada 从恐龙的视角去想象这个世界。在此基础上，我们探索了对光照、天气、镜头角度乃至恐龙外观的调整。艺术家可以通过对话不断润色同一场景，也可以直接接管并手动编辑。

Light the valley at sunset.

> **译**：用日落的余晖照亮山谷。

Fill the valley with trees.

> **译**：在山谷中填满树木。

Bring in a rainstorm.

> **译**：引入一场暴雨。

Sweep red dust across the dunes.

> **译**：让红尘横扫沙丘。

Add snow and a feathered crest.

> **译**：添加雪花和羽冠。

Add copper spines to the crest.

> **译**：为羽冠添加铜质棘刺。

Give the dinosaur three horns.

> **译**：赋予恐龙三只角。

Give it a curved horn and a frill.

> **译**：赋予它弯曲的角和颈盾。

Paint the markings blue.

> **译**：将斑纹涂成蓝色。

Zoom in on the eye.

> **译**：特写眼睛。

Make the dinosaur mechanical.

> **译**：将恐龙机械化。

01: Sunset02: Trees03: Rain04: Red dust05: Snow and feathers06: Copper spines07: Three horns08: Horn and frill09: Blue markings10: Eye close-up11: Metal armorThe Carry

> **译**：01：日落 02：树木 03：雨 04：红尘 05：雪与羽毛 06：铜质棘刺 07：三只角 08：角与颈盾 09：蓝色斑纹 10：眼睛特写 11：金属装甲 The Carry

Salt approaches Bell as the landscape changes. Salt becomes a Triceratops, grows a single curved horn and finally appears as a machine.

> **译**：当场景发生变化时，萨尔特（Salt）走近贝尔（Bell）。萨尔特变成了一只三角龙，长出一只弯曲的角，最后以机器人的形态出现。

- Light the valley at sunset.
- Fill the valley with trees.
- Bring in a rainstorm.
- Sweep red dust across the dunes.
- Add snow and a feathered crest.
- Add copper spines to the crest.
- Give the dinosaur three horns.
- Give it a curved horn and a frill.
- Paint the markings blue.
- Zoom in on the eye.
- Make the dinosaur mechanical.

## Sound on

The same ability to reason about what’s happening in a scene extends to sound, helping match sound effects to the action on screen, down to the timing and physics of each movement. Artists can use prompts to experiment with different sounds, then fine-tune individual details by hand.

> **译**：这种对场景中正在发生的事情进行推理的能力也延伸到了声音领域，有助于将音效与屏幕上的动作相匹配，精确到每个动作的时机和物理特性。艺术家可以通过提示词尝试不同的声音，然后通过手动微调各个细节。

## The Manta Express

00:00:0000:30:00

###

Select a name to hear it once. Use Solo to follow the track.Loading mix…

> **译**：选择一个名称以听取一次。使用“独奏”（Solo）来跟踪该音轨。正在加载混音……

## Looking ahead

Animators have helped shape this research from the beginning, showing us where our models are useful and where they fall short.

> **译**：动画师从一开始就协助塑造了这项研究，向我们展示了模型的优势所在以及它们的不足之处。

As we continue this research, we want to understand how these capabilities can help individual artists and small teams take on projects that were previously beyond their reach, and give artists more freedom to experiment throughout production.

> **译**：随着我们继续这项研究，我们希望了解这些能力如何帮助独立艺术家和小团队承接以往他们力所能及之外的项目，并在整个制作过程中赋予艺术家更多自由去进行试验。

We’re continuing that work with partners interested in exploring and shaping these capabilities with us through OpenAI Voyager⁠. If you’re interested in exploring how our latest models could support your work in animation and film, we’d love to hear from you⁠.

> **译**：我们将通过 OpenAI Voyager 继续与那些有兴趣探索和塑造这些能力的合作伙伴开展合作。如果您有兴趣探索我们的最新模型如何为您的动画和电影工作提供支持，我们期待您的联系。

- Get in touch

00:00
