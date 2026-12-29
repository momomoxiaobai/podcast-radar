# OpenAI GPT-Ada：当 AI 用代码与 3D 引擎「编写」可编辑动画世界（精编全文）

> **原文**：[Animating worlds](https://openai.com/index/animating-worlds/)（OpenAI Official Research Preview）
>
> **作者**：OpenAI
>
> **原发布**：2026-12-23
>
> **收录更新**：2026-12-29
>
> **章节直达**：[第一章 序幕与愿景：OpenAI Voyager、GPT-Ada 与可编辑动画的起点](#ch-1) · [第二章 动画研究图谱：42 支短片与 Render / Mesh 对照检视](#ch-2) · [第三章 从代码到银幕（上）：布料、冰下流体与 0.14 毫米露珠的源码拆解](#ch-3) · [第四章 从代码到银幕（下）：锈机四类纤维、木星千万光路与同源游戏复用](#ch-4) · [第五章 人机共创实战：《The Carry》11 轮场景演化与手工接管工作流](#ch-5) · [第六章 物理声效与未来展望：《The Manta Express》72 轨声学拆解与 Voyager 共创生态](#ch-6)
>
> **阅读说明**：本文严格依据 OpenAI 官方发布页完整正文及交互式模块数据按六章结构深度精编，完整收录全部 42 支动画研究片名、五组「从代码到银幕」研究的原始 Python/C++ 代码块与物理参数、《The Carry》11 轮迭代指令与剪辑帧点，以及《The Manta Express》55 条音效、9 套配乐与 5 语广播全景拆解；快速把握核心结论请看 [[tab:digest|精华摘要]]，官方英文原始文本见 [[tab:verbatim|原文全文]]，项目模型与专业术语速查见 [[tab:glossary|人物与术语]]。

<figure><img src="assets/cover.svg" alt="OpenAI GPT-Ada 官方研究预览封面图：Mesh 网格与 Render 成片对照、GPT-Ada 3D 世界内核与三大核心成果"><figcaption>图 1：OpenAI Voyager 早期计划代表模型 GPT-Ada 借助代码编写与专业 3D 工具调用，构建可全要素独立编辑的动画世界，并同步打通跨媒介游戏复用与物理级声效制作。</figcaption></figure>

2026 年 12 月 23 日，OpenAI 正式推出高度互动化的研究预览专题 **《Animating worlds》**，副标题直指核心命题：**「深入预览艺术家如何借助 AI 创作并精修完全可编辑的动画（A deeper preview of how artists can use AI to create and refine fully editable animations）」**。整篇专题以人类创作者使用 Voyager 模型制作的开篇蒙太奇短片启幕，随后层层剖开 **GPT-Ada** 如何用 Python 与 C++ 代码调用专业 3D 制作工具，将自然语言导演构想转化为真实可编辑的三维网格、多尺度物理仿真、多轮对话精修流水线以及与动作严丝合缝的物理级多轨声效。

以下按原文叙事脉络分六章展开完整精编，忠实保留所有代码片段、数值规格、交互研究清单与官方原话。

## 第一章 序幕与愿景：OpenAI Voyager、GPT-Ada 与可编辑动画的起点

*对应原文小节：开篇短片与正文导语（Opening Film & Introduction）*

### 1.1 开篇宣言与两分钟蒙太奇

进入《Animating worlds》专题，映入眼帘的并非抽象的技术图表，而是一句克制却分量十足的署名前言：

> “What you are about to see was created by humans using one of our Voyager models.”
> （你即将看到的一切，均由人类创作者借助我们的 Voyager 系列模型之一制作而成。）

紧随其后的是一支时长两分钟的动画短片蒙太奇——开篇首幕便由**两台正在对打羽毛球的机器人**拉开序幕，随后快速切换多组质感迥异、光影细腻的三维动画片段（官方社媒封面则选取了沙滩上一条巨龙的经典画面：左侧呈现点状线框轮廓，右侧过渡为全彩渲染成片，直观隐喻从结构框架到成片世界的跃迁）。

在导语中，OpenAI 开门见山地阐释了这一研究背后的核心驱动力：打造更智能的模型最令人兴奋的前景之一，就是**帮助更多人创造出美好的事物（the possibility of helping more people make something beautiful）**。而真正让这一愿景从概念走入动画工业现实的，并非单纯堆砌像素预测，而是大模型在**代码编写（coding）与工具调用（tool use）**两大能力上的质变突破。依托这两项能力，前沿模型如今已经能够构建并驱动一整座动画世界的运转，同时把极为精细的控制权交还给艺术家——**上至整座场景的布光氛围，下至角色嘴角一抹微笑的精确时机**。

### 1.2 OpenAI Voyager 与首批模型 GPT-Ada

为将这一前沿能力尽早交到真实创作者与产业一线手中，OpenAI 依托 **OpenAI Voyager** 早期接入计划，向精选合作企业与研究机构提前开放其最先进的 AI 能力。而本次预览的主角 **GPT-Ada**，正是 Voyager 计划中首批亮相的核心模型之一。

OpenAI 对 GPT-Ada 的能力边界给出了极为清晰的定义：它是一款**能够编写代码并使用专业 3D 工具，从而创建构成一部动画影片的角色（characters）、环境（environments）与摄影机运动（camera movements）的模型**。与生成后难以局部微调、牵一发而动全身的「黑盒像素视频」根本不同，GPT-Ada 产出的每一个构成要素都具备**独立可编辑性（edit each of these elements independently）**。这种架构直接改写了动画制片的迭代逻辑：

- **全程可回溯决策**：艺术家可以在制片流程的任何阶段回头审视并修改早期的创意决定，而无需整段推倒重来；
- **低成本探索多条方向**：能够快速尝试截然不同的风格、天气、布景或角色设计方案；
- **无损保留既有工艺细节**：在改动场景局部要素时，可以稳妥锁定并保留画面中已经打磨满意的细节。

<figure><img src="assets/fig-1.svg" alt="从代码到银幕：GPT-Ada 如何把导演指令编译为四条独立可编辑轨道并输出动画与同源游戏"><figcaption>图 2：GPT-Ada 的核心生产范式——将艺术家导演指令通过代码与专业 3D 工具解耦为几何、物理、光学、镜头四条可编辑轨道，经 Scene / Materials / Film 三态检视后，同一底层 3D 世界可直接衍生出动画成片与可玩游戏。</figcaption></figure>

## 第二章 动画研究图谱：42 支短片与 Render / Mesh 对照检视

*对应原文小节：Animation studies（动画研究画廊）*

### 2.1 Render 与 Mesh 实时切换：让三维结构无处遁形

紧接导语，OpenAI 推出名为 **「Animation studies（动画研究）」** 的大型交互画廊。官方说明指出，开篇短片与随后这组研究首次全面展示了艺术家如何将 Voyager 模型应用于动画创作；每一支研究都专门聚焦创作流程中的一个切面——从搭建高度精细的复杂场景环境、赋予角色鲜活动作表演，到反复试验构图、灯光与摄影机调度。

这一板块最具工程说服力的交互设计，体现在页面给出的一句操作提示上：

> “Use the arrow keys to choose a film, then press Enter to compare the render and mesh.”
> （使用方向键挑选一支短片，然后按下回车键，对比最终渲染画面与三维网格。）

允许观众对每一支展映短片实时切入 **Mesh（三维多边形网格）** 视图并与 **Render（最终成片渲染）** 对照，等于向动画与 CG 行业直接亮明底牌：这些画面绝非二维平面上的视觉幻觉，其背后拥有完整的几何拓扑、空间纵深、角色绑定结构与真实摄影机透视关系。

### 2.2 全部 42 支动画研究完整名录与题材横截面

根据专题底层交互画廊的完整编目，OpenAI 在这一板块一次性公开了 **42 支独立命名的动画研究短片**（均配备 Render 成片与 Mesh 网格对照轨道）。按题材气质与视觉探索维度梳理，这 42 支短片构成了极为宽广的艺术实验矩阵：

| 探索主题维度 | 收录短片原名（共 42 支，按完整编目归类） | 创作测试焦点 |
| :--- | :--- | :--- |
| **宏大文明、建筑与历史奇观** | *AKHET*、*Mausoleum at Halicarnassus*、*Pharos*、*Inside the Colossus*、*The Sun Stair*、*Glassworks*、*Sun Clock — second cut* | 大尺度古建与奇观体量建模、玻璃与石材光影折射、史诗构图 |
| **太空、天文与科幻前沿** | *First Snow on Mars*、*For Artemis*、*Occultation*、*Reserve / Pressure*、*Soundings* | 异星地貌降雪、天体掩星光学、工业压力舱与深空尺度调度 |
| **交通、机械与工业节奏** | *Nocturne for Jointed Rail*、*Short Haul*、*Hold Short*、*Freeboard*、*The Birthday Machine*、*The Polishers* | 铁轨夜景运镜、航运吃水与海面互动、精密机械联动与表面磨损 |
| **叙事角色与生物表现** | *Storeys — The Carry*、*The dragon in the wind*、*The Moon Fisher*、*The Pear Thief*、*The Lodger*、*The Roar*、*Pip Pip*、*Curtain Call* | 角色情绪与肢体节奏、神兽/恐龙动态、戏剧化表演与舞台调度 |
| **微观物理、时间与诗意瞬间** | *A Summer in One Turn*、*Again.*、*Armistice*、*At Attention*、*Crocus · Weight*、*Hold*、*Imago*、*Keeping*、*Marks*、*One Eighth*、*One Little Job*、*Proof*、*The Last Millimetre*、*The Morning Line*、*The Old Road*、*The Real Prize* | 植物承重微变、亚毫米级距离张力、季节轮转与克制凝练的短片节奏 |

值得注意的是，表中收录的 *Storeys — The Carry* 正是后文「Making a scene your own」章节中接受 11 轮深度对话重构的恐龙短片；而 *The dragon in the wind* 亦与专题封面「线框与全彩对半分屏的沙滩巨龙」遥相呼应。这批 42 支短片共同证明，代码驱动 3D 路线不仅能驾驭写实硬表面工业机械，同样能够胜任风格化叙事、有机生物、奇观建筑与抒情小品。

## 第三章 从代码到银幕（上）：布料、冰下流体与 0.14 毫米露珠的源码拆解

*对应原文小节：From code to screen（前三大技术研究：Provenance / Linea / Votive）*

### 3.1 为什么动画世界需要「代码仿真」而非纯画面猜测

进入全篇技术含金量最高的 **「From code to screen（从代码到银幕）」** 章节，OpenAI 点破了构建可信动画世界的本质难题：

> “Building an animated world requires reasoning about how objects move, how light interacts with different materials, and how changes in one part of a scene affect everything around it. Our models can use code to simulate these interactions.”
> （构建一个动画世界，需要持续推理物体如何运动、光线如何与不同材质相互作用，以及场景中某一处的变化如何影响其周围的一切。我们的模型能够使用代码来模拟这些交互。）

为了直观证明 GPT-Ada 如何把一句简洁的导演构想编译为货真价实的 3D 场景与物理求解代码，OpenAI 精心设计了五组标准时长均为 **30.0 秒** 的交互式案例。每一组案例均配备三条逐层递进的检视标签——**Scene（场景几何与运镜线框）→ Materials（材质与介质着色）→ Film（完整光照与特效成片）**——并在时间轴对应节点同步亮出驱动画面的真实源码与行号。下面我们率先深度拆解前三组研究。

### 3.2 研究一：《Provenance》——单一连续布料仿真与伊卡特纹样（1440×810 · 24fps · 720 帧）

- **导演指令**：*Carry a red scarf from a market stall to a mountain goat’s horns.*（让一条红围巾从集市摊位飘飞，最终落到一只山羊的角上。）
- **银幕画面脉络**：一抹红色沿着素描般展开的围巾褶皱漫延开来；阵风将其从木质栏杆上卷起，掠过集市摊位的遮阳篷，最终稳稳勾挂在山羊弯角之上。
- **核心技术解析**：OpenAI 指出，在这一镜头中，GPT-Ada 首先通过程序编排作用于红围巾上的各类外部风力与受力场，随后交由**物理仿真器自行解算整段旅程中织物的动态响应**。最关键的一点在于：**就连围巾精准缠挂在山羊角上的那一刻，也完全自然发生在这套同一且不间断的连续仿真（same continuous simulation）之中**，而非后期强行拼接或手工穿帮掩饰。

页面同步披露了三处来自 Python 工程文件的核心源码锚点：

1. **布料网格与运动法线插值（`scarf/costume.py`，第 26–29 行，高亮第 27、29 行，标签 Drape）**：
```python
def draw(s,times):
    p,q = map(cloth,times)
    n,m = normals(p),normals(q)
    s.mesh(p,TRI,mat,end=q,normal=n,normal_end=m,uv=UV)
```
这段代码在每个快门时间窗口 `times` 内同步映射起止两端的布料顶点位置 `p, q` 及其法向量 `n, m`，并连同三角面索引 `TRI`、材质 `mat` 与纹理坐标 `UV` 一并提交至渲染网格，从而天然保证了高速飘飞布料的精准动态模糊与平滑着光。

2. **摇臂与焦段运镜函数（`shot.py`，第 208–215 行，高亮第 211 行，标签 Camera）**：
```python
def eye(t):
    at = _boom(t)
    az, el = np.radians(_head(t))
    focal = _zoom(t) / 36.
```
摄影机被封装为显式时间函数 `eye(t)`，由摇臂轨迹 `_boom(t)`、转化为弧度的云台方位角与俯仰角 `_head(t)`，以及以 36mm 全画幅为基准归一化的焦距 `_zoom(t) / 36.` 共同驱动。

3. **传统伊卡特织物色样（`scarf/costume.py`，第 9–10 行，高亮第 10 行，标签 Ikat pattern）**：
```python
def scarf(s):
    color, feature = ikat.swatch()
```
借助程序化纹理模块 `ikat.swatch()`，围巾的色彩与织造肌理特征同样实现了参数化定义，便于随时替换花色而不影响物理运动。

### 3.3 研究二：《Linea》——C++/Python 混编、900 万流体网格与双面玻璃折射（1440×720 · 30fps · 900 帧）

- **导演指令**：*Follow a handrail down to a city beneath the ice.*（沿着一根扶手一路向下，探入冰层之下的城市。）
- **银幕画面脉络**：两道金属扶手在上下站台之间蜿蜒盘旋，幽蓝光线照亮周遭高耸的冰井井壁；镜头随即潜入冰下水底之城，掠过一扇透出暖光的窗户，窗内有人影正向外挥手致意。
- **核心技术解析**：《Linea》是五组研究中唯一采用 **30fps（共 900 帧）** 且罕见展示 **C++ 与 Python 双语混编** 的高复杂度场景。为还原水下升降梯高速潜行时的流体细节，**GPT-Ada 在多达 900 万个网格单元（9 million grid cells）上运行了水下洋流仿真**，据此精确计算气泡如何在电梯尾流中翻涌穿行；在光学渲染侧，模型进一步**追踪了光线在玻璃窗内外两个表面上的折射弯曲与反射路径**，令透过水体望向温暖室内的视觉质感浑然天成。

其公开的四处跨语言源码锚点，展现了极高的工业级场景组织水准：

1. **双侧护栏构建（`shot/rail.cpp`，C++，第 440–441 行，标签 Handrails）**：
```cpp
barrier(r,in);
barrier(r,out);
```
2. **模块化站台装配与刚体空间变换（`shot/station.cpp`，C++，第 395–397 行，高亮第 396 行，标签 Platform）**：
```cpp
Station kit(s);
kit.build(Build(a),portSign(s));
a.finish(s).place(s,translate({-17,14,268})*rotateZ(8*deg));
```
通过 C++ 站台组件套件 `Station kit(s)` 组装结构与港口标识 `portSign(s)`，再以精确矩阵变换 `translate({-17,14,268}) * rotateZ(8*deg)` 落位至水下三维空间。

3. **带呼吸效应的电影镜头建模（`camera.py`，Python，第 196–201 行，高亮第 200 行，标签 Camera）**：
```python
lens = zoom_at(t) * breathing
return Camera(track(t), rotation,
              lens=lens, aperture=lens/5., inv_focus=focus)
```
这段 Python 运镜代码甚至显式引入了真实电影定焦/变焦镜头的「呼吸效应（`breathing`）」系数、固定光圈比 `lens/5.` 以及倒数焦距 `inv_focus=focus`，追求真实光学质感。

4. **冰体内部介质着色器（`shot/ice.cpp`，C++，第 15–17 行，高亮第 16 行，标签 Ice walls）**：
```cpp
return scene.add(Material{
    .inside=Medium::ice, .shader=Shader::wall
});
```
直接声明材质内部填充介质为物理冰介质 `Medium::ice` 并绑定墙体着色器 `Shader::wall`，由底层渲染器精确处理蓝光在冰墙内的穿透与散射。

### 3.4 研究三：《Votive》——0.14 毫米露珠表面张力与大尺度跟焦拉远（1440×720 · 24fps · 720 帧）

- **导演指令**：*Start with a drop of dew and pull back to reveal a city in the clouds.*（从一滴露珠起幅，不断向后拉远，揭示云海中的高城。）
- **银幕画面脉络**：素描叶片渐次染上翠绿，细密叶脉透过晶莹的露珠折射显现；水滴沿叶面滚向叶尖，短暂悬垂片刻后挣脱坠落；镜头顺势大跨度后拉，越过枝叶，层层叠叠的阶梯高塔在翻滚云海间拔地而起。
- **核心技术解析**：要令一颗即将滴落的微小露珠既不显得像刚性玻璃球，又具备饱满真实的垂坠张力，物理尺度必须下探至微米与亚毫米级。OpenAI 披露，为精准定格水滴挣脱叶尖的瞬间，**GPT-Ada 以 0.14 毫米的空间分辨率（a resolution of 0.14 millimeters）联合仿真了重力与液体表面张力，甚至将微风吹拂导致的叶片弯曲形变（how the wind impacts the leaf’s bend）同步耦合进求解过程**。

三组 Python 源码分别锚定宏观叶片、光学对焦与微观液滴：

1. **叶片剪裁、表层光泽与网格生成（`dew/macro.py`，第 27–29 行，标签 Leaf blade）**：
```python
hem.tailor(leaf,mark)
v = Varnish(leaf,mark)
p,rel,n,tris = blade.mesh(leaf)
```
2. **微距至远景的连续焦点牵引（`world/glide.py`，第 117–123 行，高亮第 119 行，标签 Focus）**：
```python
def camera(t):
    D = focus(t)
    return Camera.lens(position(t), basis, mm=mm, focus=1/D, fstop=mm/aperture)
```
随着相机位置 `position(t)` 从微距露珠平滑滑移至宏大云城，对焦距离 `D = focus(t)` 实时改写透镜倒数焦距 `1/D` 与景深光圈值 `fstop=mm/aperture`，完成从浅景深微距到深景深全景的电影级过渡。

3. **液滴弯液面时序姿态矩阵（`dew/skin.py`，第 202–204 行，高亮第 204 行，标签 Droplet）**：
```python
M = poise.matrix(poise.times)
for i,s in enumerate(take):
    s.place(B,f'meniscus{i}',M,poise.times)
```
通过 `poise.matrix` 逐帧放置名为 `meniscus{i}` 的弯液面（meniscus）几何形变序列，细腻还原水珠在表面张力拉扯下由圆润过渡为颈缩断裂的完整动态。

<figure><img src="assets/fig-2.svg" alt="跨越十个数量级：五组代码到银幕研究的物理仿真尺度谱"><figcaption>图 3：从 0.14 毫米的露珠弯液面到木星行星级雷暴云层的千万条光路，五组「代码到银幕」研究横跨十余个空间数量级，展示程序化物理求解对复杂动画场景的支撑力。</figcaption></figure>

## 第四章 从代码到银幕（下）：锈机四类纤维、木星千万光路与同源游戏复用

*对应原文小节：From code to screen（后两大技术研究：Refuge / Fall 及跨媒介游戏延展）*

### 4.1 研究四：《Refuge》——工业精度建模与四类独立纤维鸟巢（1440×810 · 24fps · 720 帧）

- **导演指令**：*Give two birds a place to nest inside a rusting machine.*（在一台生锈的废弃机器内部，为两只小鸟造一处筑巢安身之地。）
- **银幕画面脉络**：几何线条勾勒出一枚边角悬垂着雨滴的金属螺栓；雨滴坠落后，青苔顺着下方的线缆悄然蔓生；树木环绕着一座斑驳生锈的废弃机器人拔节生长，而在机器人胸腔内部，两只蓝色小鸟正细致铺垫着它们的鸟巢。
- **核心技术解析**：《Refuge》聚焦工业硬表面精细建模与有机软体材料的强烈质感反差。在鸟巢筑造环节，**GPT-Ada 并非简单贴上一张干草贴图，而是跨四种模拟纤维类型（four types of simulated fibers）对筑巢材料进行了显式物理可视化，且每一种纤维均拥有各自独立的刚度（stiffness）与空气阻力（air resistance）参数**，使纤细草茎与绒毛在微风与小鸟动作下呈现出真实层次感。

其开源展示的两组 Python 代码，体现出近似 CAD 机械工程的严谨坐标管理：

1. **机匣底座与车削矿石/镀锌螺栓部件（`refuge/mech/collar.py`，第 80–84、128–129 行，标签 Housing & Fastener）**：
```python
# The cassette. Hard plane underneath to mount to
case = g.plate(body, .171, .019, rounding=.038,pitch=.060)
```
```python
foot.add(g.lathe(shoulder,rounding=.0008,segments=38), 'ore')
foot.bolts([[0,0,.039]], .026, "zinc")
```
代码中的注释直接交代了机械装配逻辑——「机匣，下方为用于安装的刚性平面」，并以毫米级倒角半径 `rounding=.0008`、38 分段车削回转体 `g.lathe` 赋予 `'ore'` 矿石金属质感，再于精确位置拧入 `"zinc"` 镀锌螺栓。

2. **紧扣螺栓边缘的雨滴坐标锚点（`refuge/rain.py`，第 23、84–85 行，标签 Raindrop）**：
```python
Bolt = np.array([-.61755, -.89157, .5585])
def _center(h, x, y):
    return Bolt + np.array([x, y, -h])*.001
```
雨滴的初始生成中心并非肉眼大致摆放，而是直接以五位小数精度的三维向量 `Bolt` 为基准原点，按 `0.001`（毫米级）偏移量严格计算水滴相对螺栓边角的悬垂位置。

### 4.2 研究五：《Fall》——木星雷暴 1200 万条光路与断裂翼帆翻滚（1440×768 · 24fps · 720 帧）

- **导演指令**：*Send a space station falling through Jupiter’s clouds.*（让一座空间站坠落穿过木星的浓厚云层。）
- **银幕画面脉络**：几何线框依次勾勒出巨型空间站的环形轮体、放射状辐条与三片巨型翼帆；空间站坠入被闪电不断劈亮的木星风暴云海，一处结构接头骤然闪起警报红光，其中一片翼帆在狂暴气流中猛然撕裂脱落，整座空间站随之剧烈翻滚坠落。
- **核心技术解析**：这一镜头将尺度直接推至行星大气级别，同时叠加了极端体积光照与刚体动力学断裂两大难点。OpenAI 披露：**GPT-Ada 共计计算了超过 1200 万条模拟光路（more than 12 million simulated light paths）**，用以渲染风暴深处闪电爆发如何从内部层层照亮木星厚重云带；与此同时，在翼帆扯断的千钧一发之际，**模型精确求解了断裂瞬间翼帆的瞬时线速度与自旋速度（speed and spin at the instant it broke loose）**，以此作为初始边界条件自然推演出断裂翼帆随后的翻滚轨迹。

两组 Python 代码锚点清晰展示了「结构模块化组装」与「行星级大气烘焙」的分工：

1. **空间站轮环、弯曲辐条与三翼帆装配（`fall/station.py`，第 35–41、68–70 行，标签 Station wheel / Spokes / Sails）**：
```python
b = Builder(stock)
b.install(wheel.ring)
self.hoop = b.group()
```
```python
b = Builder(stock)
b.install(hub.rotor)
self.spokes = bend.spokes(b.group())
```
```python
self.chassis.add(g,t0,t1)
for i in range(3):
    g.place(self.sails.wing(i,t0,t1))
```
2. **行星大气与云带色板创建（`fall/production.py`，第 80–82 行，高亮第 82 行，标签 Atmosphere）**：
```python
self.station = station.Station()
self.planet = atmos.create(device,quality.bake,palette.air,palette.pigments)
```
通过统一的 `atmos.create` 接口在指定计算设备与烘焙精度 `quality.bake` 下，结合气体散射色板 `palette.air` 与木星云带色素 `palette.pigments` 构建整颗气态巨行星的体积大气层。

### 4.3 五组研究背后的深层红利：同一底层 3D 世界直通可玩游戏

在「From code to screen」的导语部分，OpenAI 特别点出了这种「代码构建真实 3D 世界」路线超越单一电影媒介的战略外溢价值：

> “The same underlying 3D world can be adapted for other creative projects. In game development, for example, we’ve used GPT-Ada to turn the world of an animated film into a playable game, giving players the freedom to explore environments and interact with characters beyond the original story.”
> （同一个底层 3D 世界可以直接适配至其他创意项目。例如在游戏开发领域，我们已经利用 GPT-Ada 将一部动画影片的世界转化为可玩游戏，赋予玩家超越原始剧本的自由，去探索场景环境并与角色展开互动。）

当动画不再只是被「烘烤死」的二维像素流，而是一整套包含三维几何、物理材质、光照环境与可交互实体的程序化世界时，电影与游戏之间横亘数十年的资产重建鸿沟便开始真正消融——一部动画短片杀青之日，也就是一座可探索交互游戏世界诞生之时。

## 第五章 人机共创实战：《The Carry》11 轮场景演化与手工接管工作流

*对应原文小节：Making a scene your own（《The Carry》连续对话迭代演示）*

### 5.1 「对话迭代 + 手工接管」的混合创作循环

如果说代码和物理引擎保证了 3D 世界的「骨架扎实」，那么一线艺术指导最关心的问题便是：**在创意反复推敲的日常制片中，如何既享受自然语言的高效探索，又不失去对画面的终极掌控？**

OpenAI 在 **「Making a scene your own（让场景真正属于你）」** 章节给出了明确的协作工作流：随着场景逐步成型，艺术家可以与 GPT-Ada 展开来回往复的协作——**先输入自己的视觉设计方案、描述脑海中的艺术构想、审看模型渲染出的阶段性成果，再通过连续跟进提示词（follow-up prompts）逐一雕琢局部细节**。尤为关键的是，艺术家绝不被锁死在聊天框里：**他们既可以继续通过对话在同一场景上迭代，也可以随时接管底层工程并亲自手工编辑（keep refining the same scene through conversation or take over and edit it by hand）**。

### 5.2 《The Carry》全流程拆解：11 轮提示词如何重塑同一镜头

为了演示这种非破坏性精修的颗粒度，OpenAI 选取了短片 **《The Carry》**（即前文 42 支研究片单中的 *Storeys — The Carry*）作为核心案例。团队最初请 GPT-Ada **从一只恐龙的视角想象世界**——画面主线是角色 **Salt** 走向 **Bell**；随后在不破坏主线行动与场景延续性的前提下，研究团队在同一序列的 11 个连续剪辑帧切点（第 0 帧至第 445 帧）上依次下达了 **11 条递增式自然语言修改指令**，实现了从环境气候、生物演化到景别焦段与全身材质的完整变奏：

| 步序与标签 | 起始帧点 | 官方英文原指令（Prompt） | 中文指令与画面核心变更 | 调控维度 |
| :---: | :---: | :--- | :--- | :--- |
| **01: Sunset** | 第 0 帧 | *Light the valley at sunset.* | 用日落余晖照亮整座山谷 | 全局光影与色温 |
| **02: Trees** | 第 52 帧 | *Fill the valley with trees.* | 让山谷间长满郁郁葱葱的树木 | 植被生态与场景密度 |
| **03: Rain** | 第 107 帧 | *Bring in a rainstorm.* | 引入一场倾盆暴雨 | 动态气象与湿润质感 |
| **04: Red dust** | 第 169 帧 | *Sweep red dust across the dunes.* | 让漫天红尘席卷沙丘 | 大气粒子与地貌切换 |
| **05: Snow and feathers** | 第 241 帧 | *Add snow and a feathered crest.* | 加入漫天飞雪，并为恐龙添上羽毛头冠 | 气候叠加 + 角色局部解剖 |
| **06: Copper spines** | 第 272 帧 | *Add copper spines to the crest.* | 在头冠之上增添铜质金属脊刺 | 精细几何部件与金属材质 |
| **07: Three horns** | 第 303 帧 | *Give the dinosaur three horns.* | 赋予恐龙三只角（Salt 化身为三角龙） | 物种级头部结构重塑 |
| **08: Horn and frill** | 第 334 帧 | *Give it a curved horn and a frill.* | 改塑为单根弯曲独角配宽大颈盾 | 角色轮廓的精准替换 |
| **09: Blue markings** | 第 364 帧 | *Paint the markings blue.* | 将角色体表斑纹涂绘为蓝色 | 局部贴图与色彩设计 |
| **10: Eye close-up** | 第 402 帧 | *Zoom in on the eye.* | 将摄影机焦段推近至眼部特写 | 镜头景别与情绪聚焦 |
| **11: Metal armor** | 第 445 帧 | *Make the dinosaur mechanical.* | 将整只恐龙彻底重塑为机械装甲造物 | 角色整体风格与材质跃迁 |

官方对这段演示的叙事总结凝练而富有画面感：**「随着地貌不断变幻，Salt 一步步走向 Bell；Salt 先是化身为一只三角龙，继而长出单根弯曲独角，最终以一具机械体之姿现身银幕。」** 这种在保持角色走位、叙事关系与镜头连续性的前提下，自由解耦并重配灯光、气象、解剖结构、涂装纹理乃至景别与材质体系的能力，正是传统生成式视频难以企及、却最贴合商业影视美术指导日常审片习惯的核心价值。

## 第六章 物理声效与未来展望：《The Manta Express》72 轨声学拆解与 Voyager 共创生态

*对应原文小节：Sound on（《The Manta Express》交互混音器）与 Looking ahead（展望与终章）*

### 6.1 从视觉物理到听觉物理：让声音精确咬合每一帧动作

在 **「Sound on（开启声音）」** 章节，OpenAI 揭示了代码级世界推理能力的另一重大延伸——**声音设计**。官方指出，模型推理「场景中正在发生什么」的同源能力如今已经扩展到音频维度，能够**将声音效果精准匹配到银幕上的动作，细化至每一个动作发生的时间节点与物理特性（down to the timing and physics of each movement）**。同样遵循人机协同原则，艺术家既可以先用自然语言提示词试验不同声景风格，也可以随后介入对单条音效细节进行手工微调。

<figure><img src="assets/fig-3.svg" alt="人机协同精修双视图：The Carry 11 轮迭代轨道与 The Manta Express 55 轨同步声效混音台"><figcaption>图 4：左侧汇总《The Carry》从外圈环境气候、中圈生物形态到内核眼部特写与机械重构的 11 步演进；右侧解构《The Manta Express》30 秒内 55 条场景声效、9 套配乐与 5 语广播的物理级时序同步与自动闪避机制。</figcaption></figure>

### 6.2 《The Manta Express》深度拆解：30 秒内的 72 条无损分轨世界

为让读者亲耳检验这套声音推理系统的精细度，OpenAI 在页面内嵌了一台针对 30 秒动画短片 **《The Manta Express》（24fps，共计 720 帧）** 的完整交互式多轨混音器。观众可以单击任意声源名称单独试听一次触发效果，也可以开启 **Solo（独奏）** 模式，随着画面播放实时追踪某一条孤立音轨在整片中的起伏变化。

深度剖析《The Manta Express》的完整混音工程编排，短短 30 秒竟由高达 **72 条无损 `.flac` 分轨文件** 协同驱动（除全局波形与母带轨道外，精准涵盖 **55 条独立场景音效、9 套可切换配乐风格与 5 语种站台广播人声**）：

#### 一、55 条独立场景物理音效（横跨 13 个空间与角色分组）

每一条音效均严格绑定画面帧区间（`0–720f`），颗粒度细微到令人惊叹：

| 声学分组（共 13 组） | 音轨数 | 涵盖独立物理声源明细与主要活跃帧段 |
| :--- | :---: | :--- |
| **Open water（外海与车站水体）** | 3 | 远海浪涛（0–720f）、海面波浪（0–464f）、水下车站穹顶回声（497–720f） |
| **Reef & pier（礁石与码头）** | 4 | 鱼群游动（0–55f）、鱼群鸣叫（2–39f）、码头木结构吱嘎（46–86f）、珊瑚礁鸣响（418–456f） |
| **Water currents（水下洋流）** | 3 | 深水压迫感（0–444f）、旋转涡流（0–450f）、掠过视野的水中微粒（7–592f） |
| **Giant manta（巨型魔鬼鱼）** | 4 | 宽翼划水压力（24–653f）、翼缘颤动（63–520f）、翼尖划水哨音（26–521f）、鳃裂水流冲刷（69–148f） |
| **Glowing plankton（发光浮游生物）** | 2 | 细密浮游菌落噼啪微响（69–700f）、浮游发光颤音（101–679f） |
| **Tram（海底电车车厢）** | 5 | 车顶螺栓震动（5–720f）、车灯与锁扣声（27–208f）、水流拂过黄铜车体（0–720f）、车轮转向架铿锵声（110–453f）、车厢减震弹簧（459–565f） |
| **Magnetic rail（磁力轨道与制动）** | 4 | 制动开关合闸（513–565f）、磁力刹车片吸附（513–720f）、铁轨低频嗡鸣（513–720f）、轨道支架传震（537–594f） |
| **Little ray（伴游小鳐鱼）** | 4 | 小鳐鱼鳍片拍水（181–571f）、鳍缘哨音（181–569f）、小鳐鱼呼吸鳃声（201–508f）、闪亮尾流微光声（192–419f） |
| **Fingertip on glass（指尖触碰车窗玻璃）** | 4 | 初次轻触（232–269f）、指尖擦玻细微吱响（232–327f）、手指平滑滑过玻璃（232–327f）、窗面凝露滑落（233–328f） |
| **Girl at the window（窗边女孩细节与情绪）** | 9 | 手握扶手（200–296f）、羊毛袖口摩挲（199–720f）、鞋底踮脚轻踏地板（244–287f），以及 6 段逐层递进的人声气息——思索轻吸（155–232f）、轻柔呼气（271–323f）、惊叹倒吸气（311–357f）、抿嘴咯咯轻笑（342–419f）、认出熟人时的惊喜屏息（589–649f）、开怀大笑（694–720f） |
| **Diving suits（水下潜水服动作）** | 4 | 帆布袖管摩擦（577–720f）、手套轻按胸口（622–663f）、潜水靴蹬离推起（629–679f）、双手交握拧动（614–720f） |
| **Helmets & air（潜水头盔与呼吸气阀）** | 6 | 孩童潜水员笑声（590–720f）与排气气泡（592–720f）、成人潜水员惊叹（608–720f）、排气气泡（654–720f）与温柔哼笑（704–720f）、呼吸调节气阀启闭（613–720f） |
| **Water around the divers（潜水员周身水波）** | 3 | 水流向上托举涌动（620–720f）、孩童潜水员挥手水声（606–720f）、成人潜水员挥手水声（606–720f） |

从第 232 帧女孩指尖贴上玻璃激起的那一声极轻「Glass squeak」，到第 513 帧海底电车驶入车站触发的「制动开关→磁力刹车→铁轨嗡鸣→支架传震」四重连锁机械音，再到第 590 帧后潜水员头盔内传出的笑声、呼吸气阀与气泡上浮声，这 55 条分轨精准还原了一座专业电影杜比混音棚的 Foley 拟音水准。

#### 二、9 套风格化配乐与 5 语种站台广播的智能闪避（Ducking）

除了 55 条写实物理音效，《The Manta Express》还展示了音乐情绪与多语种人声混音的一键重塑能力：

- **9 套独立配乐风格（Soundtrack Music）**：创作者可在九种截然不同的音乐气质间自由切换——*Curious*（单簧管与竖琴 · *Passenger*）、*Dreamy*（模拟合成器 · *Drift Current*）、*Triumphant*（交响冒险 · *All Aboard*）、*Mischievous*（摇摆爵士 · *The Stowaway*）、*Wistful*（独奏钢琴与大提琴 · *After the Last Train*）、*Carefree*（波萨诺瓦 · *Sunny Side*）、*Whimsical*（微型圆舞曲 · *Clockwork Reef*）、*Tender*（日本筝与竹笛 · *Paper Boats*）以及 *Magical*（童话奇幻 · *Flying Lessons*）。
- **5 语种车站广播人声与自动闪避（PA Voices & Ducking）**：当海底电车在约 **19.7 秒至 23.3 秒** 减速进站时，系统支持即时切换五条不同语言与声线的站台广播——**英式暖女中音（Warm alto, `en-GB`，19.89s–22.59s）**、**美式深沉男低音（Deep bass, `en-US`，19.79s–21.35s）**、**巴西葡萄牙语（Português, `pt-BR`，19.68s–23.08s）**、**中文普通话（Mandarin, `zh`，19.77s–21.65s）** 以及 **法语（Français, `fr`，19.67s–23.31s）**。更精细的是，针对每一套配乐与每一条广播语种的起止时机，混音系统均配置了专属的起音（attack，0.32s–0.52s）与释放（release，0.46s–0.72s）闪避包络，在广播响起瞬间自动压低配乐与环境音效，广播落音后丝滑回升，呈现出完备的后期工业混音控制力。

### 6.3 面向未来：与动画师共创，赋能个体创作者与小团队

在文章尾声 **「Looking ahead（展望未来）」**，OpenAI 回归对「人」本身的致敬，以坦诚克制的口吻总结了这项研究的来路与去向：

> “Animators have helped shape this research from the beginning, showing us where our models are useful and where they fall short. As we continue this research, we want to understand how these capabilities can help individual artists and small teams take on projects that were previously beyond their reach, and give artists more freedom to experiment throughout production.”
> （从一开始，动画师就一直在帮助塑造这项研究，向我们指出模型在哪些地方切实有用，又在哪些地方尚存不足。随着研究不断推进，我们希望深入理解这些能力如何帮助个体艺术家与小型团队承接过去遥不可及的项目，并在整个制作流程中赋予艺术家更大的探索与实验自由。）

OpenAI 表示，团队正继续通过 **OpenAI Voyager** 与有意共同探索并塑造这些前沿能力的合作伙伴深化协作，并向所有希望了解最新模型如何支持动画与电影创作的从业者开放了合作联络通道（`openai.com/form/voyager/`）。

专题的最后一帧，落回一支充满象征意味的静音/有声第一人称收尾短片：**透过一位攀登者的双眼，两把冰镐牢牢凿入陡峭雪坡，攀登者奋力登上一道山脊，眼前豁然展开绵延无际的皑皑雪峰**。正如这组攀登镜头所隐喻的——当 AI 从模糊地「涂抹像素」转向用代码、三维网格、真实物理与精密声学去协助人类搭建世界，个体创作者与小型团队手中的「冰镐」，或许终于够到了过去只有顶级工业制片厂才敢仰望的那座雪山之巅。
