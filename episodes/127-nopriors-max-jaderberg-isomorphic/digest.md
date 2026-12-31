# 走出湿实验物理时钟：Isomorphic Labs 总裁 Max Jaderberg 拆解 AI 制药复利引擎、30% 大鼠魔咒与多药向量疗法

> **原节目**：[No Priors — Powering AI-Driven Drug Discovery with President of Isomorphic Labs Max Jaderberg](https://www.youtube.com/watch?v=IiKf3BgBezE)（YouTube 原片，全长 `39 分钟`）
>
> **嘉宾**：Max Jaderberg（Isomorphic Labs 总裁兼创始团队成员，前 Google DeepMind 资深研究员）｜**主持**：Elad Gil（*No Priors* 联合主持人、Color 联合创始人、生物学博士）
>
> **原发布**：2026-11-12 ｜ **收录更新**：2026-12-31
>
> **阅读说明**：本页为高密度精华摘要；按时间轴展开的六章图文深编见 [[tab:transcript|精编文稿]]，100% 英文原声带时间戳实录见 [[tab:verbatim|完整逐字稿]]，关键人物、核心术语与双语金句速查见 [[tab:glossary|人物与术语]]。

<figure>
  <img src="assets/cover.jpg" alt="No Priors 访谈封面：Isomorphic Labs 总裁 Max Jaderberg 肖像与 Isomorphic Labs 标识，主题聚焦 AI 能否削减新药研发成本">
  <figcaption>图 1：<em>No Priors</em> 访谈封面——Isomorphic Labs 总裁 Max Jaderberg 与主持 Elad Gil 展开 39 分钟高密度对谈，直击“AI 能否削减新药研发成本（Can AI Cut Drug Cost?）”，全面揭秘 Alphabet 支持的这家 AI 制药领军者如何重构新药发现范式。</figcaption>
</figure>

2026 年 11 月，由 Alphabet 支持、源自 Google DeepMind 与 **Demis Hassabis** 战略构想的 **Isomorphic Labs** 总裁 **Max Jaderberg** 做客 *No Priors*。面对同为生物学博士、曾创立基因组公司 Color 的主持人 **Elad Gil** 围绕成本结构、临床失败率与湿实验闭环的连环拷问，这位曾主导 2014 年牛津 ImageNet 冠军网络、亲历 AlphaGo 与 AlphaStar 的深度强化学习老将，首次系统披露了 Isomorphic Labs 的底层技术哲思与商业打法，给出五条结构性判断：

1. **制药“反摩尔定律”的病根在于经验试错与知识零复利**：数十年来论文与数据暴涨 **10–20 倍**、模态极大丰富，单药成本却涨至 **15 亿美元**、周期拉长至 **15 年**，年均获批新药却几乎持平。根源在于制药业始终靠实体合成与湿实验筛选试错，低垂果实摘尽后，孤岛项目经验难以迁移；唯有底层 AI 基础模型能带来**跨靶点规模复利**。
2. **北极星不是造更快的移液机器人，而是“彻底走出物理世界”**：自动化湿实验终究撞上化学反应与细胞培养天数等**物理时钟上限**。Isomorphic 在所有核心模拟模型排行榜上都画有一条**“实验精度虚线”**——越过虚线后，高频迭代彻底转入硅基计算（in silico），人类**去现实世界只为验证，而非试错**。
3. **破解 14.5 亿美元临床黑洞，必须打破“大鼠 30% 预测魔咒”**：单药总成本中约 **96.7%**（12 年、14.5 亿美元）沉没于临床高淘汰率，因未预测毒性、脱靶效应与靶点机制毒性直到人体才暴露。沿用 50–70 年的大鼠毒性金标准对人体临床毒性预测力仅约 **30%**；破局在于**主动生成无偏数据**触发 Data Scaling Laws，并融合体外终点、**类器官 / 器官芯片**与 AI 直测人体毒性。
4. **组织采用“1:5”跨学科矩阵，商业坚持“不卖 Token”双轨制**：市场几乎没有现成“AI 制药大师”，公司以“**5 名核心 AI 建模配 1 名资深生化专家**”组建攻坚小组，双线攻克 **AlphaFold++ 核心模拟**与**核心推理模型**，严防团队追逐“虚假指标（smoke metrics）”。商业上绝不卖模型或 Token，而是自用引擎推进**肿瘤、免疫与炎症管线**，并与药企联手攻克僵持 **10–20 年**的难解靶点。
5. **迈向“多药向量鸡尾酒疗法”，五年内迎来底层工具阶跃**：传统药物因分子不够纯净、伤肝且易互斥而难联用；AI 精密去毒将解锁同时调控“**一整个靶点向量**”的复杂组合疗法，攻克如 **RAS** 等致癌“根节点”与肿瘤耐药突变。Max 断言：若 **5 年内**疾病生物学预测与低毒分子设计未能实现巨大阶跃，他将深感失望——终局正指向消除晚年 10–20 年机能衰败，同步延展**健康寿命（Healthspan）**与衰老根因。

---

## 一、从牛津“误入”深度学习到破解制药反摩尔定律

Max Jaderberg 的履历恰是深度学习向生命科学渗透的缩影。工科出身的他几乎“阴差阳错”在 **AlexNet（2012 年）诞生前夕** 进入牛津攻读计算机视觉博士（[04:10](https://www.youtube.com/watch?v=IiKf3BgBezE&t=250s)）。目睹 AlexNet 爆发后，他专程与 **Yann LeCun** 探讨卷积神经网络（CNN），将其引入牛津核心研究并斩获 **2014 年 ImageNet 冠军**（[04:30](https://www.youtube.com/watch?v=IiKf3BgBezE&t=270s)、[04:48](https://www.youtube.com/watch?v=IiKf3BgBezE&t=288s)）。随后他创办计算机视觉即服务公司，融资时找上刚把 DeepMind 卖给 Google 的 **Demis Hassabis** 要天使投资——Demis 却反问：“为什么不干脆来 DeepMind 解决 AGI？”连“什么是 AGI”都不懂的 Max 就此在 2014 年并入 DeepMind（[05:06](https://www.youtube.com/watch?v=IiKf3BgBezE&t=306s)、[05:16](https://www.youtube.com/watch?v=IiKf3BgBezE&t=316s)）。

2018–2019 年间，亲历早期生成式模型、语言模型与 **AlphaGo**、**AlphaStar** 等强化学习突破后，Max 意识到即便尚未抵达 AGI，人类已手握强大工具箱，关键是该瞄准什么终极难题（[02:11](https://www.youtube.com/watch?v=IiKf3BgBezE&t=131s)、[02:31](https://www.youtube.com/watch?v=IiKf3BgBezE&t=151s)）。恰逢 **AlphaFold** 最初的火种燃起——它首次证明深度学习能在有意义的生物学空间实现泛化（[02:59](https://www.youtube.com/watch?v=IiKf3BgBezE&t=179s)）。Demis 与 Max 确信“攻克所有疾病”需要独立公司、跨学科文化与极速执行力，**Isomorphic Labs** 于 **2021 年** 正式成立（[03:44](https://www.youtube.com/watch?v=IiKf3BgBezE&t=224s)）。

面对制药业悖论——论文与数据暴涨 **10–20 倍**、新模态层出不穷，但单药成本飙升至 **15 亿美元**、周期拉长至 **15 年**，年获批数却原地踏步，除因疫情崛起的 Moderna 外，自 1980 年代 **Regeneron、Vertex、Amgen** 后近 **40 年** 再未诞生新的 500 亿美元级大药企（[05:50](https://www.youtube.com/watch?v=IiKf3BgBezE&t=350s)、[09:01](https://www.youtube.com/watch?v=IiKf3BgBezE&t=541s)）——Max 给出双重归因：

- **经验试错撞上复杂度天花板**（[06:37](https://www.youtube.com/watch?v=IiKf3BgBezE&t=397s)、[07:52](https://www.youtube.com/watch?v=IiKf3BgBezE&t=472s)）：百年前靠偶然撞见药效（如**阿司匹林**与**对乙酰氨基酚**长期不知机理），今天本质仍是“提假设—造实体—湿实验筛选”。细胞是超高维混沌系统，分子空间组合爆炸，有限资金与时间已基本摘尽经验法的**“低垂果实”**（[08:27](https://www.youtube.com/watch?v=IiKf3BgBezE&t=507s)）。
- **孤岛研发缺乏规模复利**（[09:57](https://www.youtube.com/watch?v=IiKf3BgBezE&t=597s)、[10:51](https://www.youtube.com/watch?v=IiKf3BgBezE&t=651s)）：传统药企把每个靶点当成割裂的定制科研，前药经验极难加速后药。通用 AI 基础模型则把每次探索沉淀进底层引擎，在跨疾病、跨靶点、跨模态中首次释放研发**复利规模经济**。

<figure>
  <img src="assets/fig-1.svg" alt="制药范式跃迁：传统经验试错与 Isomorphic AI 复利引擎对比">
  <figcaption>图 2：传统经验试错与 Isomorphic AI 复利引擎对比——通用基础模型打破“一靶一孤岛”的研发割裂，将主动生成数据、模拟推理进化与多管线实战反馈编织成跨疾病复利飞轮。</figcaption>
</figure>

---

## 二、越过“实验精度虚线”：硅基计算优先 vs 自动化湿实验

在组织建设上，Max 坦言市场上几乎不存在“AI 制药世界级复合专家”（即便存在也未采用 Isomorphic 架构）（[12:14](https://www.youtube.com/watch?v=IiKf3BgBezE&t=734s)）。因此公司坚持两端顶尖招聘——一面招揽零生物背景但怀抱使命的纯 AI 顶尖人才，主攻 **AlphaFold++ 核心模拟模型** 与 **核心推理模型**；一面吸纳资深生物与化学家，在内部文化熔炉中孵化复合科学家（[12:25](https://www.youtube.com/watch?v=IiKf3BgBezE&t=745s)、[14:09](https://www.youtube.com/watch?v=IiKf3BgBezE&t=849s)）。其核心小组沿用与 Elad 创办 Color 高度相似的 **“1:5”配比**——约 **5 名 AI 建模配 1 名领域专家**，确保算法绝不追逐脱离成药价值的**“虚假指标（smoke metrics）”**（[13:30](https://www.youtube.com/watch?v=IiKf3BgBezE&t=810s)、[13:53](https://www.youtube.com/watch?v=IiKf3BgBezE&t=833s)）。

面对 **Anthropic 在旧金山筹建湿实验室** 所代表的自动化机器人闭环热潮（对比写代码即时测试与生物实验苦等 **3 周** 的反馈滞后），Max 亮出极具辨识度的判断（[14:48](https://www.youtube.com/watch?v=IiKf3BgBezE&t=888s)、[24:44](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1484s)）：

| 关键维度 | 传统经验试错 / 常规药企 | 自动化湿实验路线（机器人闭环） | Isomorphic Labs 硅基优先范式 |
| :--- | :--- | :--- | :--- |
| **核心瓶颈认知** | 靠人工筛选扩大通量，寄望偶然命中 | 压低物理接口摩擦，加速湿实验循环 | **根本瓶颈是物理时钟本身**（化学反应与细胞培养天数）（[15:21](https://www.youtube.com/watch?v=IiKf3BgBezE&t=921s)、[25:19](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1519s)） |
| **数据获取方式** | 依赖历史研发被动沉淀的偏斜数据库 | 通过机器人湿实验不断试错采集 | **主动生成无偏专有数据**，触发 Data Scaling Laws（[19:54](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1194s)、[20:25](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1225s)） |
| **人体毒性评估** | 沿用 50–70 年的大鼠模型（预测力仅 **~30%**） | 加快传统动物或体外筛选吞吐量 | 融合体外终点 + **类器官 / 器官芯片** + AI 直测人体毒性（[21:30](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1290s)、[22:05](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1325s)） |
| **现实世界角色** | 全流程试错，直至临床 I–III 期暴露毒性 | 物理世界承担高频反馈迭代主循环 | 越过**“实验精度虚线”**后，**去现实世界只为验证，而非试错**（[16:45](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1005s)、[25:57](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1557s)） |
| **生态与资产边界** | 孤岛式外包或重资产自建，难复用 | 重资本投入机器人实验硬件闭环 | **AI 引擎与专有数据 100% 自研自持**；实验侧联动全球 CRO 与创新平台（[23:13](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1393s)） |

Max 肯定自动化实验室的价值，但指出物理世界终究受制于自然法则——**合成分子必须等待化学反应，培养细胞必须苦等数日**（[25:19](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1519s)、[25:25](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1525s)）。因此 Isomorphic 效仿现代工程全面转向 CAD，在内部所有排行榜划出一条**“实验精度虚线”**（[16:45](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1005s)）：正如 AlphaFold 省去数月乃至数年的 X 射线晶体学实验，一旦模拟“超能力”跨过虚线，绝大部分迭代便可在计算机内完成，现实世界只需用极少轮次做高命中率验证。

---

## 三、拆解 14.5 亿美元临床黑洞与 30% 大鼠毒性魔咒

针对 Elad 最犀利的算账式追问——单药 **15 年 / 15 亿美元** 账单中，早期发现与动物实验仅占 **2–3 年、约 5,000 万美元**，真正烧钱的是 **12 年、14.5 亿美元** 的临床试验，AI 能削减多少？（[17:19](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1039s)、[17:38](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1058s)）——Max 点出均摊高成本的根源正是**临床高淘汰率**（[18:12](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1092s)）。传统药物在进入患者前几乎“盲飞”，直到临床才撞上三大暗礁：未预测毒性、误伤他靶的脱靶效应，以及精准命中靶点却因机制本身诱发的毒副作用（[18:27](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1107s)）。

<figure>
  <img src="assets/fig-2.svg" alt="新药临床成本黑洞、30% 大鼠毒性魔咒与实验精度虚线机制">
  <figcaption>图 3：15 亿美元单药成本中逾 96% 沉没于临床阶段的“不可见失败”；打破大鼠仅 ~30% 人体毒性预测力的局限，并让模拟引擎越过“实验精度虚线”，是 Isomorphic 压缩临床淘汰率的核心抓手。</figcaption>
</figure>

对此，曾“在小鼠身上治愈癌症几百次却无法转化到人”的 Elad 深表共鸣（[20:40](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1240s)）。Max 给出警醒数据：**沿用 50–70 年的大鼠动物毒理金标准，对人体临床毒性的预测率仅约 30%**（[21:30](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1290s)）。他冷幽默反问：“如果我的 AI 科学家拿来一个 30% 预测率的‘绝妙模型’，我只会说‘再努把力吧’。”（[21:36](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1296s)）因此 Isomorphic 不仅建模分子结合，更全面建模细胞运作、疾病生物学与人体毒理（[19:16](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1156s)）；过去 **5 年** 通过**主动生成无偏专有数据**收获显著 **Data Scaling Laws**，并融合**体外实验终点**、**类器官与器官芯片**及 AI 预测模型，力图直接逼近真实人体临床毒性（[20:25](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1225s)、[22:05](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1325s)）。

---

## 四、不卖 Token 的双轨商业、多药向量疗法与长寿终局

商业边界上，Max 毫不含糊：**引擎 100% 自研，绝不出售或授权模型，也不按 Token 收费**，全部留作内部直接造药（[26:26](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1586s)）。双轨并行推进：一是**全资自研管线**，虽底层引擎不限疾病、靶点与模态，内部现阶段重点主攻**肿瘤、免疫与炎症**，瞄准惠及多类适应症的**“根节点”**靶点（[27:23](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1643s)、[27:51](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1671s)）；二是**药企合作**，承接对方深耕 **10–20 年** 难破僵局的最硬靶点（[26:48](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1608s)）。

他以 **Revolution Medicines** 泛 RAS/KRAS 抑制剂 **daraxonrasib** 为例——该药大幅改善晚期胰腺癌生存并在肿瘤大会获全场起立鼓掌，突破了盘踞文献 **30 年** 的 RAS 堡垒（[28:30](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1710s)、[28:54](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1734s)）。然而肿瘤极易突变逃逸，顺着 Elad 提出的 HIV 鸡尾酒疗法类比，Max 点破多药联用受限的技术死结（[29:58](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1798s)）：传统分子往往带有残余毒性或肝脏负担，叠加即引发致命**药物相互作用（DDI）**。借助 AI 将每个分子精密工程化至无肝毒、零互斥，人类便能设计出同时调控**“一整个靶点向量”**的复杂组合疗法，彻底封死肿瘤突变逃逸（[30:49](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1849s)）。

<figure>
  <img src="assets/fig-3.svg" alt="Isomorphic Labs 1:5 跨学科组织、不卖 Token 双轨商业与多药向量疗法架构">
  <figcaption>图 4：Isomorphic Labs 从底层组织到终局疗法的战略闭环——以 1:5 跨学科单元驱动模拟与推理引擎，借“不卖 Token”双轨管线直击根节点靶点，最终解锁无毒多靶点向量协同疗法。</figcaption>
</figure>

面对监管博弈（Elad 援引杨森制药创始人 **Paul Janssen** 与二战**丘吉尔**撤除障碍 **9 个月** 商业化**弗莱明**青霉素的典故），Max 坚持**患者安全永远核心**，同时主张按疾病风险承受度（晚期癌症 vs 轻度慢性炎症）动态权衡；公司正与 **FDA** 及全球监管机构紧密合作，力图以 AI 新药未来**统计学上显著更高的成功率与安全性**反向推动监管演进（[32:29](https://www.youtube.com/watch?v=IiKf3BgBezE&t=1949s)、[33:50](https://www.youtube.com/watch?v=IiKf3BgBezE&t=2030s)）。虽未给出首个临床硬日期，他明确证实多款候选药进展顺利，公司已**积极扩建临床开发团队**备战人体试验（[34:26](https://www.youtube.com/watch?v=IiKf3BgBezE&t=2066s)、[34:45](https://www.youtube.com/watch?v=IiKf3BgBezE&t=2085s)）。

尾声围绕“80% 癌症何时可治”与长寿命题（消除癌症与心脏病仅延寿 **5–7 年**，基因敲除却可令果蝇小鼠延寿 **20–30%**、秀丽隐杆线虫健康延寿 **3 倍**），Max 给出郑重承诺：

> “快进到哪怕只是 **5 年后**，如果人类对疾病生物学的预测性理解还没有实现大规模阶跃，我们设计更精准、毒性低得多的分子的能力还没有实现大规模阶跃，**那我真的会非常失望**。”（[35:00](https://www.youtube.com/watch?v=IiKf3BgBezE&t=2100s)）

在他眼中，即便活到八九十岁，最后 **10–20 年** 仍常因骨骼肌肉衰退与一次跌倒而失去行动与心理健康（[37:15](https://www.youtube.com/watch?v=IiKf3BgBezE&t=2235s)）；AI 制药终将双管齐下，既攻克重大顽疾以最大化**健康寿命（Healthspan）**，亦直击细胞与干细胞区室退化的**衰老根因**（[38:15](https://www.youtube.com/watch?v=IiKf3BgBezE&t=2295s)）。

---

## 编辑说明

- **信源与校核**：本文严格依据 *No Priors* 2026 年 11 月 12 日访谈（YouTube ID `IiKf3BgBezE`，39 分钟）一手完整英文逐字稿（406 条带时间戳片段）核验精编；原语音识别误差（如 `Max Yadberg`、`Demis Osabis`、`Yan Lokun`、`Drax and Rassive / K-Raz`、`since ritual`、`sealigans / doosophala`、`Stems are compartments`、`Asian community`、`human clinical talks`、`by petting` 等）已据上下文严格还原。
- **结构提示**：本片无中插赞助广告；如需逐句对照 100% 英文原声，请切换至 [[tab:verbatim|完整逐字稿]]。
