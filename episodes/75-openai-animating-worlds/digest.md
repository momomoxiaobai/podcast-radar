# OpenAI GPT-Ada：当 AI 用代码与 3D 引擎「编写」可编辑动画世界

> **原文**：[Animating worlds](https://openai.com/index/animating-worlds/)（OpenAI Official Research Preview）
>
> **作者**：OpenAI
>
> **原发布**：2026-12-23
>
> **收录更新**：2026-12-29
>
> **阅读说明**：这里是精华摘要，按原文六大脉络完整展开的技术细节、Python/C++ 源码剖析、42 支动画研究全名录及 72 轨音频拆解见 [[tab:transcript|精编全文]]，官方英文全文见 [[tab:verbatim|原文全文]]，核心项目、研究作品与技术术语速查见 [[tab:glossary|人物与术语]]。

<figure><img src="assets/cover.svg" alt="OpenAI GPT-Ada 官方研究预览封面图：Mesh 网格与 Render 成片对照、GPT-Ada 3D 世界内核与三大核心成果"><figcaption>图 1：OpenAI Voyager 首秀模型 GPT-Ada 通过编写代码并调用专业 3D 工具，将 AI 动画推进至「全元素独立可编辑、物理真实仿真、同源资产直通游戏与声效」的新阶段。</figcaption></figure>

2026 年 12 月 23 日，OpenAI 发布重磅交互式研究预览 **《Animating worlds》**，首次深入展示旗下早期前沿项目 **OpenAI Voyager** 的首批代表模型之一——**GPT-Ada**[^1]。与传统端到端逐像素生成的视频路线截然不同，GPT-Ada 的底层突破来自**代码编写（coding）与工具调用（tool use）能力的跃升**：它不是在二维画布上「猜」出下一帧光影，而是直接编写 Python 与 C++ 代码、驱动专业 3D 制作工具，从零构建动画影片所需的角色、场景环境、物理交互与摄影机运动。

这带来了影视与动画工业长期渴求的核心变革——**完全可编辑性（fully editable animations）**。因为场景里的每一个要素都以真实的 3D 网格、材质着色器、物理模拟与镜头代码形式独立存在，艺术家既能精准控制从一束环境光到角色微笑时机的微小细节，也能在整个制作周期中随时推翻或回改既有决策、尝试截然不同的创意方向，同时完好保留场景中希望留存的每一处工艺细节[^1]。

从开篇两分钟的机器人物语蒙太奇（以两台机器人打羽毛球拉开帷幕），到 **42 支支持 Render / Mesh 逐帧对照的动画研究短片**、**5 组公开代码锚点的跨尺度物理仿真**、**《The Carry》11 轮连续对话场景重构**，再到 **《The Manta Express》72 条无损分轨的物理同步声效系统**，OpenAI 完整勾勒出一套让个体艺术家与小型团队也能驾驭电影级 3D 世界的全新生产范式。

## 1. 范式转向：GPT-Ada 用代码与专业 3D 工具构建「同源可复用」世界

在《Animating worlds》的开篇，OpenAI 旗帜鲜明地阐明了研究初心：打造更智能的模型最令人振奋之处，在于帮助更多人创造美好的作品[^1]。通过 **OpenAI Voyager** 早期体验计划，OpenAI 正向精选企业与研究机构提前开放最前沿的 AI 能力，而 **GPT-Ada** 正是该计划首批亮相的核心模型之一。

> “Advances in coding and tool use have made it possible for these models to build and animate entire worlds, while giving artists precise control over everything from the lighting of a scene to the timing of a character’s smile.”
> —— OpenAI，《Animating worlds》（2026-12-23）

构建一个可信的动画世界，本质上是在持续推理三件事：**物体如何运动、光线如何与不同材质相互作用、以及场景某一处的改动如何连锁影响周围一切**。GPT-Ada 通过编写程序代码对这些物理与光学交互进行显式仿真，从而把整个场景解耦为独立可控的资产轨道。

<figure><img src="assets/fig-1.svg" alt="从代码到银幕：GPT-Ada 如何把导演指令编译为四条独立可编辑轨道并输出动画与同源游戏"><figcaption>图 2：GPT-Ada 将导演意图拆解为几何、物理、光学、镜头四条独立代码轨，经 Scene / Materials / Film 三态检视后，同一底层 3D 世界可无缝复用至动画成片与可玩交互游戏。</figcaption></figure>

这种「代码即世界」的架构带来了两项深远的工程红利：

1. **非破坏性全流程编辑与网格级透明**：在页面核心板块 **「Animation studies（动画研究）」** 中，OpenAI 一次性放出 **42 支主题各异的短片研究**（涵盖《First Snow on Mars》《Mausoleum at Halicarnassus》《The dragon in the wind》《The Last Millimetre》等），观众可随时切换 **Render（最终渲染）与 Mesh（三维网格）** 视图，直观验证画面背后货真价实的拓扑结构、布景构图、灯光布局与角色表演[^2]。
2. **跨媒介零重建复用——从动画直通可玩游戏**：由于底层沉淀的是完整的 3D 世界而非一次性扁平视频，同一世界资产可直接适配其他创意媒介。OpenAI 在文中明确提到，在其同步推进的 **游戏开发（Next-generation game development）** 探索中，团队已经使用 GPT-Ada **将一部动画影片的 3D 世界直接转化为可玩游戏**，让玩家跳出原有线性剧本，自由探索环境并与角色展开实时交互[^1]。

## 2. 从代码到银幕：五组跨尺度物理仿真如何以 Python 与 C++ 驱动真实世界

在 **「From code to screen（从代码到银幕）」** 章节中，OpenAI 揭开了 GPT-Ada 的工程底牌：完整展示五组标准时长均为 **30.0 秒** 的交互式技术研究——**《Provenance》《Linea》《Votive》《Refuge》《Fall》**[^3]。每组研究均允许观众沿时间轴逐层切换 **Scene（线框场景）→ Materials（材质着色）→ Film（最终成片）** 三态视图，并同步高亮驱动对应元素的真实代码行。

这五组案例横跨十余个空间数量级——从 `0.14 mm` 的亚毫米级露珠表面张力，一路延展至木星行星级风暴云层中的上千万条光路追踪，甚至在冰下城市案例中出现了 **C++ 与 Python 混合编排**：

| 研究作品 | 导演指令（Example Direction） | 关键源码与语言 | 核心物理 / 光学仿真突破 | 规格参数 |
| :--- | :--- | :--- | :--- | :--- |
| **《Provenance》** | 将一条红围巾从集市摊位卷飞至山羊角上 | Python：`scarf/costume.py`（布料与伊卡特纹样）、`shot.py`（运镜） | 编排作用于围巾的受力场，由**单一连续布料物理仿真**自然解算出飘飞与精准挂住山羊角的瞬间 | 1440×810 · 24fps · 720 帧（30s） |
| **《Linea》** | 沿扶手一路下潜至冰层之下的水下城市 | **C++ & Python 混编**：`shot/rail.cpp`、`station.cpp`、`ice.cpp`、`camera.py` | 跨 **900 万网格单元**仿真水下洋流以计算电梯尾流中的气泡轨迹，并追踪**玻璃窗双表面**的光线折射与反射 | 1440×720 · 30fps · 900 帧（30s） |
| **《Votive》** | 从一滴露珠起幅，拉远揭示云端之城 | Python：`dew/macro.py`（叶片）、`dew/skin.py`（弯液面）、`world/glide.py`（跟焦） | 以 **0.14 毫米分辨率**联合仿真重力与表面张力，同步纳入风力导致的叶片弯曲形变，定格水滴挣脱瞬态 | 1440×720 · 24fps · 720 帧（30s） |
| **《Refuge》** | 让两只蓝色小鸟在生锈机械内部筑巢 | Python：`refuge/mech/collar.py`（机壳与锌螺栓）、`refuge/rain.py`（毫米级坐标） | 精准建模工业倒角与螺栓坐标系，并以**四类独立仿真纤维**构建鸟巢，每种纤维具备各自的刚度与空气阻力 | 1440×810 · 24fps · 720 帧（30s） |
| **《Fall》** | 让一座空间站坠入木星风暴云层 | Python：`fall/station.py`（环/辐条/三翼帆）、`fall/production.py`（行星大气） | 计算**超过 1200 万条模拟光路**渲染闪电照亮木星云层，并求解翼帆断裂瞬间的线速度与自旋，仿真其翻滚轨迹 | 1440×768 · 24fps · 720 帧（30s） |

<figure><img src="assets/fig-2.svg" alt="跨越十个数量级：五组代码到银幕研究的物理仿真尺度谱"><figcaption>图 3：五组「代码到银幕」研究从 0.14 mm 露珠表面张力延展至木星雷暴云层千万光路，展现 GPT-Ada 借助程序化建模与物理求解器确保复杂交互一致性的核心能力。</figcaption></figure>

透过这批公开代码片段，可以清晰窥见 GPT-Ada 的工程水准远非「拼凑玩具脚本」：在《Provenance》中，它显式调用 `cloth` 映射相邻时间步的顶点位置与法向量以处理运动模糊与 UV 贴图，并引入 `ikat.swatch()` 生成传统伊卡特织物纹理；在《Linea》中，它一边用 C++ 的 `translate({-17,14,268})*rotateZ(8*deg)` 拼装模块化站台套件与 `Medium::ice` 介质着色器，一边在 `camera.py` 里为镜头加入真实摄影机的「呼吸效应（`zoom_at(t) * breathing`）」与倒数焦距参数；在《Refuge》中，代码注释甚至清晰写明机匣底部的硬安装面（`# The cassette. Hard plane underneath to mount to`），将雨滴中心精确锚定到三维坐标 `[-.61755, -.89157, .5585]` 的锌螺栓边角上[^3]。

## 3. 让场景真正属于艺术家：《The Carry》11 轮对话迭代与随时手工接管

如果说代码与仿真确立了 3D 世界的「物理骨架」，那么 **「Making a scene your own（让场景真正属于你）」** 展示的则是艺术家如何与 GPT-Ada 高效协作[^4]。创作者无需一次性把所有设定写死，而是可以先向模型输入自己的视觉设计稿、描述脑海中的画面、检视生成结果，再通过多轮自然语言跟进指令逐项精修；在任何节点，创作者都既可以继续用对话微调同一场景，也可以**随时直接接管底层工程文件进行手工编辑**。

OpenAI 以短片 **《The Carry》**（亦位列 42 支研究片单，全称 *Storeys — The Carry*）作为完整实证：团队先让 GPT-Ada 从「恐龙视角」想象角色 **Salt** 走向 **Bell** 的世界，随后在同一镜头序列上连续发起 **11 轮递进式修改**（覆盖 0 至 445 帧的 11 个切点）：

- **第 01–04 轮（重构大环境与气象）**：依次下达「用日落照亮山谷」→「让山谷长满树木」→「引入一场暴雨」→「让红尘席卷沙丘」，光影、植被、天气与地貌逐层切换而主线叙事不散；
- **第 05–09 轮（雕琢角色解剖与涂装）**：从「加入飞雪与羽毛头冠」→「为头冠增添铜质脊刺」→「赋予恐龙三只角（使 Salt 化身为三角龙）」→「改为单根弯角配颈盾」→「将体表斑纹绘为蓝色」，精细操控生物结构与表面纹理；
- **第 10–11 轮（镜头焦段与材质彻底转型）**：先「推近至眼部特写」调整景别叙事，最终一举指令「将恐龙变为机械体（Metal armor）」，让 Salt 在同一动态镜头中彻底重塑为金属机械造物[^4]。

## 4. 声音同步上线：《The Manta Express》72 轨物理声效与人机混音台

画面之外，OpenAI 证实了同样的一套「场景级推理能力」已经完整延伸至音频领域[^5]。在 **「Sound on（开启声音）」** 章节中，模型能够理解画面中正在发生的物理事件，将环境声、拟音（Foley）与角色细微动作严丝合缝地对齐到屏幕运动的时机与物理特性上；艺术家同样可以先用提示词快速尝试不同声景，再对单条音轨进行手工微调。

> “The same ability to reason about what’s happening in a scene extends to sound, helping match sound effects to the action on screen, down to the timing and physics of each movement. Artists can use prompts to experiment with different sounds, then fine-tune individual details by hand.”
> —— OpenAI，《Animating worlds》（2026-12-23）

最具说服力的例证是 30 秒交互式演示 **《The Manta Express》（24fps，720 帧）**。观众不仅可以在混音界面里单击任意声源试听单次触发，还能点击 **Solo（独奏）** 沿时间轴追踪整条音轨的动态变化。拆解其底层编排，短短 30 秒片段共由 **72 条无损 FLAC 分轨** 精密构成：

1. **55 条独立场景声效（划分为 13 个空间与叙事分组）**：从宏观海域环境（远海浪涛、海面波浪、车站回声、鱼群呼唤、码头吱嘎、水压涡流），到海洋巨物与微粒（巨型魔鬼鱼振翅压力与翼尖哨音、发光浮游生物噼啪颤音、小鳐鱼鱼鳍），再到机械与人物极致细节——海底电车车顶螺栓、黄铜水流、磁力刹车片、女孩指尖初触玻璃的细微摩擦声与凝露滴落、羊毛袖口摩擦、呼吸轻叹与惊呼轻笑，乃至最后潜水员帆布袖管、头盔气阀与气泡上升声，每一处声源皆与画面帧区严格绑定；
2. **9 套一键切换的风格化配乐**：覆盖单簧管与竖琴（*Curious*）、模拟合成器（*Dreamy*）、交响冒险（*Triumphant*）、摇摆爵士（*Mischievous*）、独奏钢琴大提琴（*Wistful*）、波萨诺瓦（*Carefree*）、微型圆舞曲（*Whimsical*）、日本筝与竹笛（*Tender*）以及童话奇幻（*Magical*）；
3. **5 语种站台广播人声与自动闪避（Ducking）**：在第 `19.7s–23.3s` 窗口内，支持在英式女中音、美式男低音、巴西葡萄牙语、普通话与法语五条广播间即时切换，并自动触发配乐与音效的平滑音量闪避（attack/release 曲线），呈现完整混音工业标准[^5]。

<figure><img src="assets/fig-3.svg" alt="人机协同精修双视图：The Carry 11 轮迭代轨道与 The Manta Express 55 轨同步声效混音台"><figcaption>图 4：左侧展示《The Carry》从环境气候、生物解剖到眼部特写与机甲重塑的三环 11 轮演进；右侧还原《The Manta Express》30 秒内 55 条物理声效、9 套配乐与 5 语广播闪避的精准时序对齐。</figcaption></figure>

## 原文还深入探讨了

- **开篇与终章的首尾视觉叙事**：页面以一支两分钟人类与 Voyager 模型共创的动画蒙太奇开场（首帧为两台机器人对打羽毛球），并在文末以一段第一人称攀登者动画收尾——透过攀登者双眸，冰镐紧扣陡峭雪坡，最终登顶山脊俯瞰茫茫雪峰，象征人类创作者借助新工具攀向此前难以触及的高度。
- **42 支动画研究的多元题材版图**：从历史遗迹（《Mausoleum at Halicarnassus》《Pharos》《AKHET》）、太空探索（《First Snow on Mars》《For Artemis》《Occultation》）到微观物理与生活诗意（《Crocus · Weight》《The Last Millimetre》《The Pear Thief》《The Birthday Machine》），42 支短片共同测试了 GPT-Ada 在不同艺术风格与镜头语言下的表达边界。
- **与一线动画师从零共创并直面模型短板**：OpenAI 坦承，动画师从研究伊始便深度介入，不仅指引了工具的实用方向，更直接暴露了当前模型的不足之处（where our models are useful and where they fall short）。
- **赋能个体艺术家与小型团队及 Voyager 合作通道**：面向未来，OpenAI 的核心研究目标在于探索如何让独立创作者和小团队承接过去远超人力与预算边界的宏大项目，并在全制作流程中赋予艺术家更充分的试错自由；目前正通过 **OpenAI Voyager** 开放表单持续招募影视与动画行业合作伙伴共同塑造下一代工具[^1]。

---

[^1]: OpenAI, *Animating worlds*（2026-12-23），开篇导语与「Looking ahead」章节：介绍 OpenAI Voyager 早期访问计划、首批模型 GPT-Ada 通过编程与专业 3D 工具生成完全可编辑动画的理念，以及在游戏开发（`openai.com/index/next-generation-game-development/`）中将动画世界转化为可玩游戏的跨媒介实践。
[^2]: 源自原文「Animation studies」交互式画廊：包含 42 支独立动画短片研究，支持通过键盘方向键选片并按回车键实时对比最终渲染画面（Render）与三维网格（Mesh）。
[^3]: 源自原文「From code to screen」五组交互式代码与渲染拆解（*Provenance*、*Linea*、*Votive*、*Refuge*、*Fall*），含全部 Python/C++ 源码高亮锚点、Scene/Materials/Film 三态视图及 900 万网格单元、0.14 毫米精度、4 类仿真纤维、>1200 万条光路等官方量化数据。
[^4]: 源自原文「Making a scene your own」章节及《The Carry》（Salt & Bell）11 轮连续提示词演化交互模块（含 01: Sunset 至 11: Metal armor 全部指令与剪辑帧序列）。
[^5]: 源自原文「Sound on」章节及《The Manta Express》30 秒（24fps）交互式分轨混音器（包含 55 条分属 13 组的场景声效轨、9 套配乐曲风、5 语种站台广播及自动闪避混音参数）。
