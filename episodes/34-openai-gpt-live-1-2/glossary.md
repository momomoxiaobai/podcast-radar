# 人物与术语

## 关键人物与机构

| 人物 / 机构 | 身份背景 | 本期角色 |
| :--- | :--- | :--- |
| **OpenAI** | 国际前沿人工智能研究实验室与产品公司 | `GPT-Live-1.2` 与 `GPT-Live-1.2 Quip` 的研发与发布方、本文官方作者，推动全双工语音向原生全双工视频演进 |
| **Alihan Zihna** | Fin 资深机器学习科学家（Staff Machine Learning Scientist） | 披露 AI 客服产品 Fin Voice 接入 `GPT-Live-1.2` 后，语音生成幻觉较 `GPT-Live-1.1` 降低一个数量级、回答可靠性提升约 20% |
| **Mehmet Aydar** | HubSpot 软件工程师（Software Engineer） | 实测验证 `GPT-Live-1.2` 将口头对话转化为业务行动的可靠性，在 80 项口头请求中成功委派 79 项给 Breeze 执行 CRM 操作 |
| **Bridget Ma** | Sable 技术团队成员（Member of Technical Staff） | 披露团队为 AI 员工 Aidan 配备虚拟点击器以同步操作浏览器，接入 `GPT-Live-1.2` 后点击与对话合拍的时机准确率高达 94% |
| **Maneeha Ejaz** | noon E-Commerce 应用 AI 首席产品经理（Lead PM – Applied AI） | 反馈中东电商语音导购 Mike 响应更快，能利落应对用户中途改口与打断，并显著提升跨阿拉伯语方言的数字识别准确率 |
| **Mike Buckley** | Be My Eyes 首席执行官（CEO） | 评价 `GPT-Live-1.2` 实时视频正赋予盲人及低视力群体更大的日常生活独立性，涵盖辅导孩子作业、穿搭妆容反馈与提醒出租车到达 |
| **Danielle** | Be My Eyes 视障用户 | 分享作为盲人首次在实时视频引导下完成对称「轻烟熏眼妆」的实测自述，强调此前从未有模型反应快到足以提供这种自由 |
| **Be My Eyes** | 连接盲人/低视力群体与明眼志愿者及 AI 视觉辅助的无障碍应用 | `GPT-Live-1.2` 实时视频在残障赋权领域的核心实测合作伙伴 |
| **Fin / HubSpot / Sable / noon** | 四家率先接入 `GPT-Live-1.2` API 的一线商业伙伴 | 分别在智能语音客服（Fin Voice）、CRM 自动化（Breeze）、AI 员工控屏（Aidan）与多方言语音电商（Mike）场景提供真实生产实测背书 |
| **Thinking Machines Lab（TML）** | 国际前沿 AI 研究实验室 | 制定了本次视频评测沿用的 `ProactiveVideoQA`、`Charades` 与 `RepCount-A` 三项流式评测协议，其 `TML-Interaction-Small` 亦作为对标基线 |
| **Google（Gemini 4 Live / Duplex 1 / Live 1）** | 国际头部 AI 实验室及其多模态实时视听模型族 | 本次视听双赛道最核心的竞品参照；`Gemini 4 Live (High)` 以 62.0% 在 `OmniInteract` 微弱领先，`Gemini Live Duplex 1` 抗噪得 81.0%* |
| **xAI（Grok Voice 3.0）** | 国际前沿 AI 公司及其语音对话模型 | 本次语音基准对标模型，以 96.2%* 在 `Full-Duplex-Bench 1.5` 打断与附和维度以 0.7 个百分点险胜 `GPT-Live-1.2`（95.5%） |
| **Inkling Interaction & Muse Realtime Voice** | 实时交互与语音对话赛道代表模型 | `Inkling Interaction` 在 `ProactiveVideoQA` 以 52.3% 与 `GPT-Live-1.2` 并列第一，英文 `τ-Voice 2.0` 达 88.4%；`Muse Realtime Voice` 达 83.8% |
| **Artificial Analysis & τ-bench** | 独立语音与多模态评测榜单平台 | 提供本次语音评测所引用的公开分数来源（涵盖 `τ-Voice 2.0`、`τ-Entity` 及 `Full-Duplex-Bench` 子类拆解榜单） |

## 核心技术与概念

| 术语 | 通俗解释 |
| :--- | :--- |
| **GPT-Live-1.2（Astra 6.3）** | OpenAI 于 2026-12-18 发布的新一代全双工语音与实时视频模型，作为 ChatGPT 付费档、Codex、Dots 默认引擎并登陆 API，复杂推理时动态委派后端 `GPT-6.3 Astra` |
| **GPT-Live-1.2 Quip** | 面向 ChatGPT Free 与 Go 用户的普惠默认语音模型，智能、听觉感知与指令遵循全面超越上一代旗舰 `GPT-Live-1.1`，但在嘈杂背景人声抑制（18.5%）上与旗舰版（94.0%）有所分层 |
| **原生全双工视频（Native Full-Duplex Video）** | 在 `GPT-Live-1` 全双工音频基础上的架构延伸，使模型能够同时连续吞吐语音流与相机/屏幕视频帧，并实时决定开口时机或后台委派推理，彻底打破「说完再等」串行模式 |
| **Advanced Voice（已退役）** | OpenAI 早期驱动 ChatGPT 实时视频与屏幕共享的旧版语音架构，已于 2026 年 12 月早些时候正式退役，现由 `GPT-Live-1.2` 全面接棒且在视频安全评测中实现反超 |
| **前沿推理委派（Delegation to Frontier Models）** | `GPT-Live-1.2` 维持低延迟自然对话的同时，遇到硬件排障、复杂表单分析或跨系统工具调用时异步委派给后端 `GPT-6.3 Astra` 深度求解，结果返回后无缝口语播报的协同架构 |
| **`speech_eagerness`** | OpenAI API 为 `GPT-Live-1.2` 新增的对话节奏控制参数：调高可获得更敏捷紧凑的快节奏问答，调低则给予用户更宽裕的停顿与思考空间，防止过早抢话 |
| **手机屏幕共享（Screen Sharing）** | ChatGPT 移动端语音通话内置的视觉交互功能（点击 `+` 菜单选择「Share screen」），允许模型实时观看用户屏幕上的车险表单、陌生应用界面或系统设置并分步口头指导 |
| **多说话人分辨与寻址识别** | 模型在嘈杂环境及旁白干扰下区分不同发言者、追踪「谁说了什么」并判断对方是否正在向自己讲话的能力，是 `GPT-Live-1.2` 抗噪飙升至 94.0% 的关键支撑 |
| **ProactiveVideoQA（PAUC@0.5）** | 衡量流式视频模型能否在恰当时机主动出声回应画面变化的核心基准；`GPT-Live-1.2` 全量得 52.3%（与 `Inkling` 并列第一），在 `WEB+EGO` 子集得 50.6%（领先 `Gemini 4 Live` 的 49.8%） |
| **Charades & RepCount-A** | 遵循 Thinking Machines Lab 流式评测协议的两项视频理解基准，分别检验时序动作定位（mean temporal IoU，37.7%）与重复动作实时计数（±1 误差准确率，44.7%） |
| **OmniInteract（global IA-QTF1）** | 衡量实时多模态综合交互质量的公开视频基准；`GPT-Live-1.2` 取得 61.5%，仅以 0.5 个百分点微弱落后于 `Gemini 4 Live (High)` 的 62.0% |
| **AV-SpeakerBench（流式改造版）** | 衡量多说话人视听匹配能力的基准；OpenAI 将题干与选项合成为语音并连同原视频音轨同步流式输入，`GPT-Live-1.2` 拿下 80.0%，大幅领先 `Gemini Live Duplex 1`（54.4%） |
| **τ-Voice 2.0 & τ-Entity（pass³）** | `τ-bench` 体系下的语音代理基准：`τ-Voice 2.0` 覆盖多语（88.3%）与英文（91.3%）任务；`τ-Entity (pass³)` 要求在全部三种声学条件下零失误捕获姓名邮箱等实体，`GPT-Live-1.2` 从 `1.1` 的 34.0% 跃升至 60.8% |
| **Full-Duplex-Bench 1.5** | 衡量全双工对话动力学的核心基准，分为「打断与附和」（95.5%，两项等权）及「旁白对话与背景人声」（94.0%，较前代暴涨 34.0 个百分点，两项等权）两大维度 |
| **Skydive** | OpenAI 近期发布的无障碍项目，帮助行动受限人群仅用语音操控电脑完成日常事务；与本次 `GPT-Live-1.2` 赋能视障群体构成一脉相承的包容性技术路线 |
| **视听双轨安全评测与 System Card** | OpenAI 面向实时多模态升级的安全验证体系（详见 `deploymentsafety.openai.com/gpt-live-1-2`），涵盖青少年互动与敏感话题音频评测，以及结合实拍影像与合成影像的新增视频安全评测 |
| **Codex 语音与 Dots 通话** | 除 ChatGPT 主端外同步切换至 `GPT-Live-1.2` 的两项 OpenAI 产品入口，分别承载开发编程语音协作与 Dots 实时语音通话体验 |
| **实时视频三类已知局限** | OpenAI 在发布文末坦诚披露的当前边界：模型在使用实时视频时仍可能漏看快速移动动作、误读小号印刷文字，或在分步指导中误判用户已完成实际被跳过的步骤 |
