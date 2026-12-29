# 28 · 逃出硅谷催眠：谢赛宁七小时长谈世界模型、AMI Labs 与两次拒绝 Ilya

> **节目**：《张小珺 Jùn｜商业访谈录》第 133 期（2026-03-16 发布 · 录制于 2026 年春节纽约 · 全长 6 小时 45 分钟）
>
> **嘉宾**：谢赛宁（NYU 纽约大学助理教授、上海交大 ACM 班、AMI Labs 联合创始人兼 CSO）｜**主持**：张小珺
>
> **原档**：[小宇宙原节目](https://www.xiaoyuzhoufm.com/episode/69b77577f8b8079bfa8eb837) · [GitHub 校读全文归档](https://github.com/learner20230724/zhangxiaojun-transcripts)

![逃出硅谷催眠：谢赛宁七小时深度访谈与 AMI Labs 世界模型封面图](assets/cover.svg)

2026 年春节大雪中的纽约，华人青年科学家谢赛宁完成了人生首次播客专访，历时近七个小时。恰逢他与图灵奖得主杨立昆（Yann LeCun）等共同创立 **AMI Labs**（官宣 10.3 亿美元种子轮、35 亿美元 / 30 亿欧元投前估值，首日巴黎、纽约、蒙特利尔、新加坡四城联动），他系统剖白了自己十二年坚守表征学习的底层逻辑，犀利指出“硅谷已被大语言模型催眠”“LLM 永不会死，但终将凋零”，并首次详述两次拒绝 Ilya Sutskever、在 FAIR 随何恺明习得的硬核科研心法、与李飞飞共探空间智能，以及用“反向 OpenAI”撬动物理世界模型的非共识豪赌。

## 阅读导航

- [精华摘要（digest.md）](./digest.md) — 4 大核心洞察、1 张世界模型四路线对比表、4 张原创架构与思想谱系图解
- [精编文稿（transcript.md）](./transcript.md) — 按时间轴精编为 6 大章节（含 `#ch-1`–`#ch-6` 锚点），完整保留故事、数据与金句交锋
- [完整逐字稿（verbatim.md）](./verbatim.md) — 95,000+ 字零删节七小时校读实录全文
- [人物与术语（glossary.md）](./glossary.md) — 20 组关键人物/机构与 19 个核心技术及哲学概念速查

## 核心看点一览

| 主题 | 核心结论 | 对应图解 |
| :--- | :--- | :--- |
| **Word Model vs World Model** | LLM 实为强监督学习 $P(y)$ 且反 Bitter Lesson；世界模型仿人脑 20W 滤波机制，将 $10^9$ bit/s 连续物理信号压缩至潜在空间做 $(s_t,a_t)\to s_{t+1}$ 预测与规划 | [图 1：两条智能范式分叉](assets/fig-1.svg) |
| **AMI Labs 与“反向 OpenAI”** | 硅谷封闭打榜抽干科研氧气；AMI 锚定“70% 执行 + 30% 探索”黄金区，借四城中枢与 Mastercard 式草根联盟联动医院、千传感器引擎等隐形物理世界 | [图 2：AMI 定位与反向飞轮](assets/fig-2.svg) |
| **表征学习十二年谱系** | 拒绝 Ilya 两次、随何恺明练就高 Baseline 与 Excel 找梯度；从 DSN/HED、ResNeXt/MoCo/MAE、ConvNeXt、DiT（孕育 Sora）至 Cambrian、REPA/RAE，始终只扎一根树根 | [图 3：十二年思想谱系](assets/fig-3.svg) |
| **无限游戏与“放开维特根斯坦”** | 科研优化上界 Max 而非均值；自比克洛普“普通人电池”；用晚年维特根斯坦“语言游戏”归位物理实践，以宇宙计算机的终极答案“42”作结 | [封面图：全景框架](assets/cover.svg) |
