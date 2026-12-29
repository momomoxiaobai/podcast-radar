# EP 21 · 拆解 2.8T 开源旗舰 Kimi K3：混合注意力美学、多教师蒸馏与大模型的“忒修斯之船”

> 《张小珺 Jùn｜商业访谈录》第 152 期（2026-08-26 · 2 小时 4 分钟）深度论文领读精编：清华大学博士候选人、RetNet / YOCO 核心作者孙宇涛串联十余篇经典论文，全方位拆解 2.8T 总参 / 104B 激活开源 MoE 模型 Kimi K3 的架构谱系、多教师蒸馏与软硬协同极简基建。

![领读 Kimi K3 技术报告封面图：2.8T 开源 MoE 的架构演进、多教师蒸馏与软硬协同](./assets/cover.svg)

## 文档导航

- **[精华摘要（digest.md）](./digest.md)** — 3,300+ 字高密度核心提炼，含 4 张原研矢量信息图与 K3 架构选型对照表。
- **[精编文稿（transcript.md）](./transcript.md)** — 10,800+ 字完整六章对话精编，系统核校全部专业术语与论文脉络。
- **[完整逐字稿（verbatim.md）](./verbatim.md)** — 约 4 万字零删节校读实录，支持关键词检索与原话核对。
- **[人物与术语（glossary.md）](./glossary.md)** — 16 组关键人物/研究机构与 18 项核心架构、算法及 Infra 术语速查。
- **原始归档**：[zhangxiaojun-transcripts](https://github.com/learner20230724/zhangxiaojun-transcripts) · [小宇宙单集 #152](https://www.xiaoyuzhoufm.com/episode/6a8eadd61352af56ff3c6017)

## 一句话导读

从 2017 年起航的 Transformer 就像一艘在航行中不断替换船板的“忒修斯之船”：Kimi K3 在 3:1 混合注意力、NoPE 1M 外推、块级注意力残差、Latent MoE、SiTU-GLU 与 OPD 多教师合版上集百家之长，而真正让它跨上新台阶的，是**敢把单次激活参数拉高超 3 倍至 104B 并有效训通的战略魄力，以及用省通信架构反哺极简分布式系统的全局工程品味**。

## 核心看点速览

| 议题模块 | 核心结论与一手细节 | 对应章节 |
| :--- | :--- | :--- |
| **效率转向与个人三部曲** | 大模型架构研究从“卷性能”转向“降推理成本”；孙宇涛复盘 RetNet（块递归）、YOCO（共享一份 KV Cache）与 Universal YOCO（仅在线性段做 Loop）。 | [第一章](./transcript.md#ch-1) |
| **注意力美学与硬件账本** | 线性五代扩容至 KDA（通道衰减 + 16-Tile BF16 下界）；3:1 搭配 Gated MLA；解析 DeepSeek V4 弃 MLA（与 Sparse/MTP 冲突）及 K3 暂不上 Sparse 的 Blackwell 算账逻辑。 | [第二章](./transcript.md#ch-2) |
| **残差与 MoE 稳定护栏** | Block Attention Residual 推理近乎免费；Latent MoE 降维分发省推理关键路径通信；双矩阵连乘必加 RMSNorm、SiTU-GLU 软裁剪封异常值、苏剑林 QB 值域直方图实现第一层均衡。 | [第三章](./transcript.md#ch-3) |
| **预训练逆潮流与 1M 长文** | 坚持全 Muon 下的 Native Vision 原生训；打破全行业 WSD 惯性回归 Cosine Decay；破除 RoPE 迷思，用 Cohere 的 NoPE 撤除全注意力位置编码直扩 1M 上下文。 | [第四章](./transcript.md#ch-4) |
| **OPD 合版与投机解码** | 高精度预训 + SFT 引入 QAT；源自微软亚研院 MiniLLM 的 OPD 反向 KL 将异构专项 RL 化作同构多教师合版；解析小米 TileRT + D-Flash 冲刺 1000 TPS 的接口启示。 | [第五章](./transcript.md#ch-5) |
| **轻量 Infra 与终局“暴论”** | KDA 双层 CP、MoonEP 卡级均衡、FP8 卸载、Shared Expert 单批掩盖甩掉 DualPipe；对比 DeepSeek V4 性价比与 K3 智能上限分化，抛出纯 LLM 进入渐进改良期的终局判断。 | [第六章](./transcript.md#ch-6) |
