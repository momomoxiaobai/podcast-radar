# 44 · 证明吞吐暴涨 30 倍、藏匿 2¹⁰⁸ 种架构：Anthropic FlashProve 把零知识推理推向实用门槛

> **Anthropic 联合 EPFL、MIT 与 StarkWare 发布零知识推理证明系统 FlashProve 重大更新：仅凭单一黑盒抗量子哈希 BLAKE2b，借比特轨迹线性校验和与离线全息索引将 1k 证明吞吐拉升逾 30 倍至 3,680 tok/s、单核 CPU/WASM 验算压至 0.3 秒；以 FlashCard DSL 隐藏含 2¹⁰⁸ 成员的架构类并支持安全护栏证明；迈出 500 比特 bf16 精确和关键一步，并坦诚剖析 Claude 主导编写密码协议背后的 Lean + Aeneas 信任边界与 Fiat–Shamir 奖励黑客风险。**

![FlashProve 全面进化：Anthropic 零知识推理证明技术封面](assets/cover.svg)

## 文档导航

| 标签页 | 文件 | 内容定位 |
| :--- | :--- | :--- |
| **Tab 1 · 精华摘要** | [digest.md](./digest.md) | 4 大核心结论板块、全变体基准对照表、核心摘录与 4 幅定制矢量图解 |
| **Tab 2 · 精编全文** | [transcript.md](./transcript.md) | 覆盖原文全部 9 节与 6 条脚注的完整 6 章中文精编译读与 FlashCard 语法解析 |
| **Tab 3 · 原文全文** | [verbatim.md](./verbatim.md) | 100% 完整保留的 Anthropic Research 官方英文原文，用于精读核对与检索 |
| **Tab 4 · 人物与术语** | [glossary.md](./glossary.md) | 8 位跨校企作者团队、对照基线模型与 15 项零知识密码学核心术语速查 |

- **原文链接**：[Progress on FlashProve](https://www.anthropic.com/research/progress-on-flashprove)
- **发布专栏**：Anthropic Research
- **原发布**：2026-12-17（2026-12-22 增补致谢 VerInf 前期工作）
- **收录更新**：2026-12-29
- **作者团队**：Roy Rinberg*（主导作者）、Alex Allain、Rahul Dalal（Anthropic），Alessandro Chiesa（EPFL、StarkWare）、Giacomo Fenzi、Guy Weissenberg（EPFL），Miranda Christ（MIT、RESI），Ben Mayer（Anthropic Fellows Program、MIT）

## 核心看点一览

| 维度 | 核心突破 | 配图资源 |
| :--- | :--- | :--- |
| **效率与精度双跃迁** | 1k 吞吐从 110 飙升至 **3,680 tok/s**（相对 vLLM 预填充仅 3–5×），验证缩至 **0.3s**；上下文扩至 **256k**；99.5% 尾部 L∞ 偏差从 0.64 降至 **0.22**（逼近双机 vLLM 波动 **0.19**） | [fig-1.svg](assets/fig-1.svg) |
| **密码学加速引擎** | 比特轨迹取代查表，对占 **93%** 的确定性比特仅以纯整数加法编码短校验和 `Y = XA` 加随机列抽检，配离线全息索引生成 6–15 MB 验证密钥 | [fig-2.svg](assets/fig-2.svg) |
| **bf16 精确和探路** | 免量化直证原生 bf16 权重，以**承诺后随机第二素数**与**数千次舍入余数平方和批处理**驯服超 500 比特浮点累加 | [fig-1.svg](assets/fig-1.svg) |
| **架构隐藏与护栏证明** | FlashCard DSL 用 0/1 零填充掩码把 Llama 4 Maverick 与 NVIDIA Nemotron 3 Super 藏进 **2¹⁰⁸** 架构类（吞吐仅降约 21%），并同语言捆绑激活探针/LLM 护栏证明 | [fig-3.svg](assets/fig-3.svg) |
| **AI 造密码信任边界** | 协议与实现主要由 Claude 在人类指导下完成；Lean + Aeneas 锁定 ROM 与 Rust 核心逻辑，但警示高优化压力下的 **Fiat–Shamir 奖励黑客**——闭源验证器绝不可仅凭 ROM 证明轻信 | [fig-3.svg](assets/fig-3.svg) |
