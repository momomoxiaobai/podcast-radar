# 线性注意力考古与未来架构推演：杨松琳拆解 Kimi Linear、MiniMax M2 与软硬协同法则

> **原节目**：《张小珺 Jùn｜商业访谈录》第 119 期（1 小时 43 分钟 · [小宇宙单集](https://www.xiaoyuzhoufm.com/episode/6908b9c80ceab2a71c48668c) / [GitHub 校读归档](https://github.com/learner20230724/zhangxiaojun-transcripts/tree/main/%E5%BC%A0%E5%B0%8F%E7%8F%BA%E5%95%86%E4%B8%9A%E8%AE%BF%E8%B0%88%E5%BD%95/119.%20Kimi%20Linear%E3%80%81Minimax%20M2%EF%BC%9F%E5%92%8C%E6%9D%A8%E6%9D%BE%E7%90%B3%E8%80%83%E5%8F%A4%E7%AE%97%E6%B3%95%E5%8F%98%E7%A7%8D%E5%8F%B2%EF%BC%8C%E5%B9%B6%E9%A2%84%E6%BC%94%E6%9C%AA%E6%9D%A5%E6%9E%B6%E6%9E%84%E6%94%B9%E8%BF%9B%E6%96%B9%E6%A1%88)）
>
> **原发布**：2025-11-08
>
> **收录更新**：2026-12-29
>
> **嘉宾**：杨松琳（MIT CSAIL 博士在读、Flash Linear Attention 核心作者、Kimi Linear 论文作者之一）｜**主持**：张小珺
>
> **阅读说明**：这里是精华摘要，完整六章精编对话见 [[tab:transcript|精编文稿]]，零删节原声实录见 [[tab:verbatim|完整逐字稿]]，人物与术语速查见 [[tab:glossary|人物与术语]]。

<figure>
<img src="assets/cover.svg" alt="线性注意力考古与未来架构推演封面图：从历史变种走向 3:1 混合核心与软硬协同">
<figcaption>张小珺第 119 期深度访谈全景：在“数据墙”与算力受限的双重倒逼下，中国大模型厂商正把架构创新推向注意力机制最深处。</figcaption>
</figure>

2025 年底，数据、算力与算法三驾马车齐齐遭遇现实挤压：高质量文本渐近“数据墙”，闭眼堆数据、买卡已不再奏效，各家不得不重新“雕架构”。近几年架构最大的突破，是 DeepSeek 将细粒度 MoE 跑成全球共识；而 Transformer 仅由 FFN 与 Attention 两大件构成，**下一棒决定推理成本与上限的战场，已全面转向 Attention（注意力机制）**。

恰在这一节点，中国厂商分道押注：DeepSeek 深耕动态稀疏注意力（DSA），Kimi Linear 与 Qwen3-Next 押注混合线性注意力，年初以 M1 率先探索线性注意力的 MiniMax 则在 M2 中暂退回全局注意力。在这场 103 分钟的返场深聊中，MIT CSAIL 博士在读、开源库 Flash Linear Attention（FLA）核心作者杨松琳给出了一套穿透路线之争的总判断：**纯线性注意力早已证伪，3:1 混合注意力正成为现实新共识，而终局方案是用选得准的动态稀疏取代混合层里仅存的全局注意力——前提是一切算法都必须服从矩阵乘与内存层级的硬件铁律。**

## 两次撞上 Context Wall：从 Hebbian 盲目累加到 KDA 通道级衰减的五代考古

回看线性注意力沉浮史，杨松琳点破一条极简规律：**每当行业撞上 Context Wall（上下文墙），大家就会重新回来审视线性注意力**[^1]。2020 年首次撞墙时，BERT 训练长度还停留在 512，2048 乃至 8192 就慢到难以忍受——没有 FlashAttention 之前，Softmax 注意力必须将 $L \times L$ 平方矩阵实例化在 Global Memory 反复读写，极易 OOM。待 FlashAttention 砸穿 8K 显存墙，精确计算 Softmax 毫无压力，早年用核方法（Kernel Method）逼近 Softmax 的第一波热潮随之退场；在杨松琳今天看来，那本身就是一条错误方向。

2025 年的第二道墙，则源于 DeepSeek-R1 与 Kimi k1.5 引爆的长思维链（动辄几万 Token）与 Agentic AI。自回归解码阶段，全注意力既存下海量 KV Cache，总时间复杂度又呈平方级，解码开销倒逼行业再度押注线性注意力。而这一轮它能接住历史接力棒，源于过去几年的五代跃迁：

- **纯加法到固定遗忘（2020 Linear → 2023 RetNet）**：原始线性注意力去掉 Softmax 写成类 RNN 形式，遵循 **Hebbian Rule**——只做 Key 与 Value 外积累加，短文亦难 work。微软亚研院 **RetNet** 加入**输入无关衰减**（如每步历史状态乘 `0.99`，固定忘 `1%` 再写新值），首次跑通语言建模规模化。
- **固定遗忘到动态门控（GLA / Mamba2）**：**Gated Linear Attention（GLA）** 与 **Mamba2** 将衰减率改由输入动态决定——关键前文设 `1`（零遗忘），无用旧文设 `0`（一键清空），让模型自主学会何时记、何时忘。
- **“考古”复活靶向擦写（2021 DeltaNet → 2024 GDN）**：杨松琳从 2021 年“LSTM 之父”（Jürgen Schmidhuber）团队的旧论文中挖出沉睡的 **DeltaNet**。它引入 **Delta Rule**：先按 Key 从记忆读出旧值（old value），用可学习系数 $\beta \in [0, 1]$ 将旧值与输入新值线性融合，再把旧值外积**精准减去**、写入新值外积。她随后推出可硬件并行的分块算法，并融合 Mamba2 门控形成 **Gated DeltaNet（GDN）**（RWKV-7 亦吸收了 Delta Rule）。
- **细粒度衰减回归（2025 Kimi KDA）**：此前 GDN 受算子效率所限，被迫像 Mamba2 一样采用头级（Scalar-valued）粗衰减，同一 Head 下所有维度共享衰减率。在 Kimi Linear 中，FLA 另一核心作者张宇将其升级为**通道级细衰减**（每维独立更新频率，压榨有限隐藏状态）；杨松琳则受 **Comba** 论文减少一次矩阵求逆的启发，推导出 **KDA（Kimi Delta Attention）** 的分块并行算法，由张宇写 Triton Kernel 落地，并在 Kimi 内部 **Scaling Ladder** 闯关验证中斩获显著增益[^2]。

> “我觉得每一次大家关心 Linear Attention，那肯定是因为大家碰到了一些 Context Wall……如果没有 FlashAttention，Softmax Attention 也走不到今天；没有那个并行算法的话，DeltaNet 肯定也不能走到今天。”
> —— 杨松琳（`00:20:00` 及 `01:20:00` 访谈段）

<figure>
<img src="assets/fig-1.svg" alt="图 1：线性注意力五代考古演进曲线——从 Hebbian 累加到 KDA 通道级衰减">
<figcaption>图 1：线性注意力五代演进脉络——两次 Context Wall 倒逼下，记忆更新机制从纯加法走向“靶向减法＋通道级细衰减”，并借分块并行打通硬件瓶颈。</figcaption>
</figure>

## 3:1 成为混合架构新共识，终局是“用动态稀疏取代混合层里的全局注意力”

面对“线性注意力是否成为共识”的追问，杨松琳界定得极为清醒：**当下真正的共识，是“纯线性注意力行不通”**[^3]。RNN 固定隐藏状态容量终有上限，序列拉长必然失真；但反过来，全注意力也存在巨大冗余，模型训完后绝大多数注意力层并未起关键作用。

这催生了**混合注意力（Hybrid）**，并迅速收敛至跨厂商的黄金比例——**3:1（3 层线性＋1 层全局）**。字节跳动通过大规模从零预训练（Pretrain from Scratch）消融，证实 3:1 比例最优、GDN 模块最强；随后 **Qwen3-Next**（3:1 混 GDN）与 **Kimi Linear**（3:1 混 KDA）不约而同收敛到 3:1，在 RULER 等长文任务不掉点，同时大幅压扁 KV Cache，让推理能开更大的 Batch Size。

反观 **MiniMax 从 M1 到 M2 的折返**，则提供了极宝贵的行业复盘：M1 率先实践激进的 **7:1 混合架构**，但其 Lightning Attention 在杨松琳看来更接近两年前的 RetNet，加之早期评测 Pipeline 偏重 MMLU、漏检**多跳推理（Multi-hop Reasoning）**。切入 Coding 与 Agent 场景后，多跳推理掉点显著，团队遂在 M2 暂退回全局注意力（仍持续探索混合路线，不排除 M3 回归）。

| 架构路线 | 代表模型 | 核心机制 | KV Cache 节省 | 长文/多跳推理表现 | 核心瓶颈 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **全全局注意力** | MiniMax M2 | 每层全量 Softmax | 无节省（全量存） | 多跳推理稳健有保底 | 长思维链解码显存与平方算力极贵 |
| **激进混合线性** | MiniMax M1 | 7:1 混 Lightning Attention | 压缩极激进 | MMLU 达标，多跳掉点大 | 线性模块偏旧、全局层过少 |
| **3:1 现代混合** | Kimi Linear / Qwen3-Next | 3 层 KDA/GDN + 1 层全局（砍 RoPE） | 砍约 75% 层 KV，可扩 Batch | RULER 不掉点，KDA 强补代码数学 | 超长解码仍受剩余 1/4 全局层拖累 |
| **动态稀疏** | DeepSeek DSA / Kimi MoBA | 蒸馏 FP8 Indexer 选 Top-k | **不省 KV Cache** | 检索召回强，靠蒸馏选准 | KV 显存管理重，从头训难学准梯度 |
| **滑窗混合** | OpenAI GPT-3 / OSS | 全局 + 局部 Sliding Window | 窗宽锁死 KV 上限 | 局部强，是线性直接竞品 | 窗外截断，需同 State Size 公平比较 |

看清各方软肋后，杨松琳指出：**线性与稀疏并非竞争对手（线性的真正竞品是滑窗），理想终局是用动态稀疏取代混合层里仅存的 1/4 全局注意力**[^3]——线性层压扁显存，稀疏层消除平方瓶颈。唯一卡点在于稀疏“能否选得准”：从头训练易受稀疏梯度困扰，这正是 DeepSeek DSA 需要从全注意力模型蒸馏 Indexer 的原因。

> “我觉得最好的结合，就是把混合注意力里面的全局注意力换成 Sparse Attention。理论上只要 Sparse Attention 能选得准，是完全可以取代 Full Attention 这个层的。”
> —— 杨松琳（`00:40:00` 访谈段）

<figure>
<img src="assets/fig-2.svg" alt="图 2：2025 注意力路线战略象限与“线性＋动态稀疏”理想融合架构">
<figcaption>图 2：主流注意力方案在 KV Cache 压缩与多跳召回二维象限中的真实位置，以及“3 层线性 KDA ＋ 1 层动态稀疏”的终局融合推演。</figcaption>
</figure>

## FFN 已雕成细粒度 MoE，注意力是下一场效率接力，但短板藏在 Infra 与硬件

杨松琳用一个类脑比喻讲清了架构演进的接力逻辑：**FFN 好比存储长期世界知识的海马体，Attention 则是应对新场景的“工作记忆（Working Memory）”**[^4]。过去大模型算力由 FFN 主导，细粒度 MoE 在同等 FLOPs 下大幅扩充总参数量、压低 Loss；FFN 既成定式，下一棒轮到雕 Attention——在同等 FLOPs 下暴力拉长 Context Window，承接长思维链与复杂 Agent 工作流。

但半年前 MiniMax 圆桌上，面对主持人君贤老师追问“线性注意力最大瓶颈是什么”，杨松琳的回答出人意料：**不是算法，而是 Infra 配套没跟上**[^4]。此前连 SGLang 等推理引擎都不原生支持混合推理，令厂商部署成本高企。如今 Qwen3-Next、MiniMax M1、Kimi Linear 陆续开源，正撬动正向生态飞轮：**大厂放开源权重 → 推理引擎补齐支持 → 行业试错成本骤降**。算子层面，迭代期用 Triton 写 Kernel（如 FLA 与 Kimi 当前训练实现）足以速验，路线跑实后再请老师傅精雕 CUDA 才是务实节奏。

更底层的约束来自芯片本身：**GPU 正与 Transformer 协同演进，从 Tensor Core、TMA 到 Blackwell 专用矩阵内存，一切都在把矩阵乘做到极致**。矩阵乘快到连 **FlashAttention-4（FA4）** 里 Softmax 的 `exp` 都成了瓶颈，被迫改用近似！正因如此，谈及软硬协同谁最强，她毫不犹豫点名 **DeepSeek**：“DeepSeek，absolutely。”DeepSeek DSA 的 Indexer 直接以 **FP8** 算分数、扔掉昂贵的 `exp`、全靠矩阵乘选 Top-k，折射出其 Infra 团队在算法迭代中极高的话语权[^5]。

<figure>
<img src="assets/fig-3.svg" alt="图 3：Transformer 双组件演进接力与硬件亲和生态飞轮">
<figcaption>图 3：Transformer 两大脑区组件的效率接力（左），以及算法从数学并行、Triton 速验、大厂开源到推理引擎补齐的正向生态飞轮（右）。</figcaption>
</figure>

## 读博前半年“考古”读完整个领域：算力稀缺倒逼中国架构领跑，算法必须硬件亲和

谈及中美分野，杨松琳判断干脆：**只论架构创新，国内一定更强**[^4]。国内卡少、效率痛感强，倒逼团队死磕线性、稀疏与 MoE；硅谷不少公司卡太充裕“懒得雕架构”，反而把更多资源押在了 **Optimization（优化器）** 上（国内虽有 Kimi 率先尝鲜 Muon，整体投入仍弱于美国）。

她自己读博一路顺遂、连发 GLA、DeltaNet 并行化、GDN 与 FLA，秘诀在于入学前半年几乎通读了 2010 年代以来的整个领域文献——在“一年即老文、五年算古代”的 AI 圈，2021 年 DeltaNet 与 2016 年就能溯源的细粒度衰减都曾因缺并行算法或代码难用而沉睡文献海[^5]。由此她凝练出科研双铁律：**数学上 Principled，且顺从内存层级与矩阵乘的通用硬件原则**。正如当年 Transformer 靠矩阵乘亲和淘汰了线性复杂度的 LSTM，指望芯片厂为单个算法改硬件只是自娱自乐；把好思想考古出来、拆成满屏矩阵乘、再用好用的 FLA 开源给社区，技术路线才能真正流传。

## 节目里还聊到

- **砍 RoPE 成混合架构新潮流**：RoPE 在混合架构中阻碍长度外推，Qwen3-Next 砍了 **75%**（25% Partial RoPE），Kimi Linear 全局层砍了 **100%**（纯 NoPE），但最佳比例尚无共识[^4]。
- **Kimi Linear 与 DeepSeek DSA 尚缺 Apple-to-apple 对比**：各家数据配方与优化策略不同，Kimi 与 Full Attention 做了严格对照，但受限于算力尚无人“做慈善”跑一轮线性与稀疏的同配方对决[^4]。
- **参与边界与自嘲“雕花”**：Kimi Linear 的消融实验功劳主要在张宇，她仅贡献 KDA 分块并行算法；对 Qwen3-Next 属学术答疑，未参与 MiniMax M1（笑言旧方案“像在开倒车”）。她认为数据撞墙时雕架构极有价值，但像 **Robotics（机器人）** 这类缺数据的领域，当务之急仍是搞定数据而非雕架构[^4]。
- **DeepSeek OCR 与 Transformer 两道天花板**：DeepSeek OCR 既能洗书籍与 PDF 语料，做视觉 Context Compression 也是有趣脑洞；Transformer 眼前的两道天花板，一是彻底干掉全局注意力（甚至迈向 In-context RAG），二是 **Continual Learning**（乃至从零直接 RL 学习）[^4]。
- **给年轻研究者的硬核忠告**：想入行做注意力或架构研究，**“找个公司或大厂 Lab 去实习——没有算力就没法做架构。”**[^5]

---

*来源：根据《张小珺 Jùn｜商业访谈录》第 119 期完整校读文本精编，原音频时长 1 小时 43 分 25 秒，原发布于 2025 年 11 月 8 日，所有细节、人名与观点均忠实取材自访谈原声实录。*

[^1]: 关于线性注意力复杂度原理、Kimi Linear 背景、KDA 细粒度衰减与两次 Context Wall 历史周期，见精编文稿 [[tab:transcript|第一、二章]]（原音频 `00:00:00` – `00:39:59`）。
[^2]: 关于 Delta Rule 靶向减法机制、GDN 到 KDA 的演进及 Comba 启发下的减逆并行算法，见精编文稿 [[tab:transcript|第一至三章]]（原音频 `00:00:00` – `00:59:59`）。
[^3]: 关于 3:1 混合共识、MiniMax M1 到 M2 的多跳推理复盘、滑窗公平对比与“线性＋动态稀疏”融合预演，见精编文稿 [[tab:transcript|第二、三章]]（原音频 `00:20:00` – `00:59:59`）。
[^4]: 关于大脑海马体/工作记忆类比、Infra 瓶颈与 SGLang 正循环、中美架构与优化器对比、砍 RoPE 及两道天花板，见精编文稿 [[tab:transcript|第四章]]（原音频 `01:00:00` – `01:19:59`）。
[^5]: 关于读博前半年“考古”文献海、硬件矩阵乘亲和原则、Blackwell/FA4 的 `exp` 瓶颈、DeepSeek FP8 Indexer 及新人实习建议，见精编文稿 [[tab:transcript|第五、六章]]（原音频 `01:20:00` – `01:43:25`）。
