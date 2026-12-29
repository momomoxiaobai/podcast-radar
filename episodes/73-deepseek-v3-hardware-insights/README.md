# 73 · 2,048 张 H800 训出前沿基座：DeepSeek-V3 软硬件协同账本与下一代 AI 芯片路线图

> **原文**：[Insights into DeepSeek-V3: Scaling Challenges and Reflections on Hardware for AI Architectures](https://arxiv.org/abs/2505.09343) · DeepSeek-AI（ISCA ’25，DOI: `10.1145/3695053.3731412`）  
> **作者**：DeepSeek-AI 团队（Yuqing Wang、Liyue Zhang 通讯作者，Wenfeng Liang、Chenggang Zhao 等 15 位作者）  
> **原发布**：2025-05-14 ｜ **收录更新**：2026-12-29  
> **快速导航**：[精华摘要](./digest.md) · [精编全文](./transcript.md) · [原文全文](./verbatim.md) · [人物与术语](./glossary.md)

![DeepSeek-V3 软硬件协同设计封面：从模型算法到集群硬件的三环同心架构](assets/cover.svg)

## 一句话导读

DeepSeek-AI 在顶级计算机体系结构会议 **ISCA ’25** 罕见公开了用 **2,048 张 NVIDIA H800 GPU** 训出 671B 前沿基座 **DeepSeek-V3** 的完整软硬件协同账本：凭借 **MLA** 将单 token KV 缓存压低至 `70.272 KB`（LLaMA-3.1 405B 的 1/7.28），借 **DeepSeekMoE** 将单 token 训练算力削至 `250 GFLOPS`（仅 405B 稠密模型的约十分之一），靠 **MTP** 实现 `1.8×` 解码提速并用公式量化出 **400G IB（67 TPS）** 与 **GB200 NVL72（~1,200 TPS）** 的 18 倍带宽鸿沟；更毫不避讳地剖析了 Hopper **FP22 累加截断**、自研 **LogFMT** 因 `50%–100%` 软开销被迫雪藏、H800 **4:1 节点限流路由**背后牺牲 `20 个 SM` 的痛点，以及 **八平面两层 Fat-Tree（MPFT）** 以 `$4.39k/卡` 降本 `41%` 却跑出与单平面持平 MFU（`43.73%`）的工程奇迹，最终向全球芯片与网络厂商递交了一份涵盖 **FP32 累加/原生 MX、Scale-Up/Out 融合 I/O Die、低延迟 RoCE + CPO、抗静默错误诊断套件、RAR 硬件保序与 3D 堆叠 DRAM** 的下一代 AI 硬件演进蓝图。

## 核心内容导航

| 章节 | 对应论文章节 | 核心看点 | 关键配图 |
| :--- | :--- | :--- | :--- |
| **第一章** | §1 & §2.1–2.2 | 2,048 张 H800 破局万卡竞赛；内存年增 >1000% vs HBM <50%；MLA `70.272 KB` KV 缓存与 MoE `250 GFLOPS`（表 1–2）；万元消费卡 KTransformers 近 20 TPS | `cover.svg` / `orig-1.png` |
| **第二章** | §2.3–2.4 | 双微批重叠与 PD 分离；400G IB（`14.76 ms` / `67 TPS`）vs GB200 NVL72（`0.82 ms` / `~1,200 TPS`）理论推演；MTP `80%–90%` 接受率（`1.8×`）；16B/230B `<0.25%` 分级验证 | `fig-1.svg` |
| **第三章** | §3.1–3.2 | 首个开源 FP8 训练框架（`1×128`/`128×128`、DeepGEMM）；Hopper 截断至 `FP22` 与 CUDA Core 搬运；Blackwell MX 组缩放；自研 LogFMT-8/10Bit 与 `50%–100%` 软编解码痛点 | `fig-2.svg` |
| **第四章** | §4.1–4.5 | H800 NVLink `400 GB/s` 造就 `4:1` 带宽差；弃用训练 TP、启用 DualPipe/DeepEP；256 专家分 8 组限流 `≤4` 节点；牺牲 `20 个 SM` 的代价与 Scale-Up/Out 融合四大建议 | `fig-2.svg` |
| **第五章** | §5.1–5.2 | 八平面两层 Fat-Tree（MPFT）+ 3FS 独立存储面；`$4.39k/卡` 较 FT3 降本 `41%`（表 3）；2,048 卡 MFU `43.73% ≈ 43.68%`（表 4）；IB vs RoCE 延迟（表 5）、AR/VOQ 改 RoCE 与 IBGDA | `orig-2.png` / `fig-3.svg` |
| **第六章** | §6 & §7 | 静默数据损坏（SDC）与厂商标配诊断套件；CPU `>4 GHz` 与 `1 TB/s` 内存带宽；CPO/CBFC 智能光网；PSN 与 RAR 硬件保序；在网多播/归约/LogFMT；SeDRAM 3D 堆叠与 SoW | `fig-3.svg` |

## 文档结构

- [`digest.md`](./digest.md) — **Tab 1 · 精华摘要**：凝练四大核心结论、表 1–5 汇总对比账本、精选原话、6 条溯源脚注、2 张论文官方原图与 4 张珊瑚橙主题定制 SVG 信息图
- [`transcript.md`](./transcript.md) — **Tab 2 · 精编全文**：六章完整中文精译与深度公式/架构拆解，忠实还原全论文七大章节与全部五张实测数据表
- [`verbatim.md`](./verbatim.md) — **Tab 3 · 原文全文**：100% 完整保留 arXiv 官方 HTML 英文论文原件用于精读核对与检索
- [`glossary.md`](./glossary.md) — **Tab 4 · 人物与术语**：11 组关键人物/机构/系统与 16 项核心软硬件协同概念速查表
- `meta.json` — 结构化元数据与精确字数、图表统计
