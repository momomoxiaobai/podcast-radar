# 75 · OpenAI GPT-Ada：当 AI 用代码与 3D 引擎「编写」可编辑动画世界

> OpenAI Voyager 早期研究预览《Animating worlds》深度精编：GPT-Ada 如何以 Python/C++ 代码与专业 3D 工具构建全要素可编辑动画世界、42 支 Render/Mesh 对照动画研究、5 组跨尺度物理仿真源码拆解、《The Carry》11 轮对话迭代与手工接管，以及《The Manta Express》72 轨物理同步声效与跨媒介游戏复用。

![OpenAI GPT-Ada 官方研究预览封面图：Mesh 网格与 Render 成片对照、GPT-Ada 3D 世界内核与三大核心成果](./assets/cover.svg)

- **阅读导航**：[精华摘要（digest.md）](./digest.md) · [精编全文（transcript.md）](./transcript.md) · [原文全文（verbatim.md）](./verbatim.md) · [人物与术语（glossary.md）](./glossary.md)
- **原始出处**：[Animating worlds](https://openai.com/index/animating-worlds/)（OpenAI Official Research Preview）
- **原发布**：2026-12-23 ｜ **更新时间**：2026-12-29

## 核心速览

2026 年 12 月 23 日，OpenAI 发布交互式研究预览 **《Animating worlds》**，重点展示早期前沿计划 **OpenAI Voyager** 的首批代表模型 **GPT-Ada**。借助代码编写与工具调用能力的跃升，GPT-Ada 能够直接编写 Python 与 C++ 代码、驱动专业 3D 工具构建角色、场景、物理交互与摄影机运动，使动画中的每一处要素皆可独立编辑，并支持将同一底层 3D 世界无缝转化为可玩交互游戏。

## 核心亮点与关键指标

| 维度 | 核心机制 / 演示作品 | 关键事实与量化指标 |
| :--- | :--- | :--- |
| **核心模型与范式** | **OpenAI Voyager** 首批代表模型 **GPT-Ada** | 以代码与专业 3D 工具构建**完全可编辑动画**，支持独立修改灯光、角色微笑时机等细节，并可将同一 3D 世界转为**可玩游戏** |
| **动画研究画廊** | **Animation studies** 交互画廊 | 共 **42 支**独立命名短片研究，支持 **Render（最终渲染）与 Mesh（三维网格）** 实时对比检视 |
| **代码到银幕仿真** | *Provenance* / *Linea* / *Votive* / *Refuge* / *Fall*（各 30s） | **900 万流体网格**与双面玻璃折射（C++ & Python 混编）、**0.14 mm** 露珠表面张力、**4 类刚度/风阻纤维**、**>1200 万条雷暴光路**与连续布料/断帆物理 |
| **人机协同迭代** | **《The Carry》**（Salt & Bell 恐龙视角） | 同一镜头连续 **11 轮对话精修**（01 日落至 11 机械装甲），全周期可随时回改并**手工接管**编辑 |
| **物理同步声效** | **《The Manta Express》**（30s · 24fps） | **72 条无损分轨**：**55 条场景物理音效**（13 组，支持单点试听与 Solo 追踪）+ **9 套配乐** + **5 语种站台广播**（19.7s–23.3s 自动闪避） |

## 目录资产

- **原创结构化 SVG 封面与信息图（4 张，Teal 主题，0 QA 警告）**：
  - `assets/cover.svg`：GPT-Ada Mesh/Render 对照封面、双向人机核心与三大核心成果（760×420）
  - `assets/fig-1.svg`：从导演指令经 GPT-Ada 编译为四条独立代码轨、Scene/Materials/Film 三态检视到动画与同源游戏双输出的流水线图
  - `assets/fig-2.svg`：横跨 `10⁻⁴ m` 至 `10⁷ m` 的五组「代码到银幕」物理仿真对数尺度谱系图
  - `assets/fig-3.svg`：《The Carry》三环 11 轮画面迭代轨道与《The Manta Express》55 轨音效/9 配乐/5 语广播混音时间轴双视图
