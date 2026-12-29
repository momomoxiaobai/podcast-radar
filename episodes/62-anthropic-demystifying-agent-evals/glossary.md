# 人物与术语

## 关键人物与机构

| 人物 / 机构 | 身份背景 | 本文角色 |
| :--- | :--- | :--- |
| **Mikaela Grace、Jeremy Hadfield、Rodrigo Olivares、Jiri De Jonghe** | Anthropic Engineering 核心工程与评估成员 | 本篇官方工程长文四位共同署名作者，系统总结 Anthropic 内部与前沿客户的智能体评估实战方法论 |
| **Anthropic Engineering 内部贡献者团队** | 包含 David Hershey、Gian Segato、Mike Merrill、Alex Shaw、Nicholas Carlini、Ethan Dixon、Pedram Navid、Jake Eaton、Alyssa Baum、Lina Tawfik、Karen Zhou、Alexander Bricken、Sam Kennedy、Robert Ying 等署名致谢成员 | 推动 Anthropic 内部评估基础设施、轨迹审读工具链及各产品线评测实践落地的跨团队协作者 |
| **Claude Code & Claude Agent SDK** | Anthropic 自研编程智能体脚手架与官方开发套件 | 贯穿全篇的核心内部样本：早期靠用户反馈快跑，随后补齐简洁度、文件编辑与过度工程化评估；其核心原语亦用于构建长程脚手架，并赋能非研发岗位用 PR 贡献评估任务 |
| **Claude Opus 4.5** | Anthropic 前沿旗舰大语言模型 | 文中多项实证主角：在 `τ2-bench` 发现政策合规漏洞给出更优解；在 `CORE-Bench` 修复评分 Bug 并放松脚手架后由 `42%` 飙至 `95%`；在 `Qodo` 智能体评估中展现长程能力跃升 |
| **Claude for Chrome** | Anthropic 浏览器操控智能体产品 | 演示电脑操作智能体在“DOM 提取（快但高 Token）”与“视觉截图（偏慢但省 Token）”之间通过专项评估优化工具选择的工程实践 |
| **Descript** | AI 视频剪辑软件与编辑智能体团队 | 围绕“别搞砸、按要求做、做得好”三维度搭建评估，从人工评审演进至产品定标 + LLM 评分 + 定期人工校准，并行运营质量基准与回归两套套件 |
| **Bolt AI** | AI 应用生成与全栈编程智能体团队 | 在产品已有广泛用户基础后，仅用 3 个月补建出“静态分析 + 浏览器智能体实测应用 + LLM 指令遵循裁判”的完整自动评估流水线 |
| **Qodo** | AI 代码审查初创公司 | 评估饱和与单步评估失真的典型例证：旧单步编码基准低估了 `Opus 4.5`，重建面向智能体的评估框架后才清晰测出长程复杂任务的增益 |
| **METR** | AI 能力与前沿风险评估研究机构 | 在时间跨度基准中曾查出阈值错配 Bug——题干要求优化至某阈值而评分器要求严格超过，反噬老实遵从指令的模型 |
| **五大主流评估框架** | `Harbor`（容器化跨云大规模评测，承载 `Terminal-Bench 2.0`）、`Braintrust`（离线评估+生产可观测+`autoevals`）、`LangSmith`、`Langfuse`（开源自托管）与 `Arize Phoenix / AX` | 原文附录盘点的开源与商业工具生态，帮助团队快速选型基础设施、将精力集中在高质量考题与评分器迭代 |
| **合作客户与生态伙伴** | `iGent`、`Cognition`、`Bolt`、`Sierra`、`Vals.ai`、`Macroscope`、`PromptLayer`、`Stripe`、`Shopify` 及 `Terminal Bench` 团队 | 原文末尾致谢的外部前沿合作伙伴，其生产环境部署经验共同沉淀为本文跨场景最佳实践 |

## 核心技术与概念

| 术语 | 精准释义（基于原文） |
| :--- | :--- |
| **任务（Task）与试验（Trial）** | `Task` 是具明确输入与成功标准的单道测试用例；`Trial` 是对该任务的一次独立执行尝试，因大模型存在随机性，每题通常需运行多次试验。 |
| **轨迹（Transcript / Trajectory）** | 单次试验全过程的完整档案，含模型输出、推理、工具调用与中间返回结果；在 Anthropic API 中即评估结束时的完整 `messages` 数组。 |
| **结果（Outcome）** | 试验结束时外部环境里的真实终态（例如 SQL 数据库里是否真正生成预订记录），与智能体口头宣称“已完成”形成本质区分。 |
| **评估框架（Evaluation harness）与智能体脚手架（Agent harness / Scaffold）** | 前者是并发跑题、记轨迹、判分与汇总的测试基础设施；后者是包裹模型执行工具循环的系统外壳。评估智能体时测的是底层模型与脚手架的耦合整体。 |
| **三类评分器（Code / Model / Human Graders）** | 代码评分器快且客观但对变体脆弱；模型评分器灵活能评开放语义但需人工校准；人工评分器是金标准却昂贵缓慢，实战常以混合策略协同。 |
| **能力评估（Capability evals）与回归评估（Regression evals）** | 能力评估从低通过率起步驱动团队爬坡；回归评估维持近 `100%` 防止回退。能力评估达到高通过率后可“毕业”并入持续回归套件。 |
| **`pass@k` 与 `pass^k`** | 度量非确定性的互补双指标：`pass@k` 为 `k` 次尝试至少成功 1 次的概率（趋近 `100%`）；`pass^k` 为全部 `k` 次均成功的概率（如单次 `75%` 时 `pass^3 ≈ 42%`），严守面向用户的一致性。 |
| **参考解（Reference Solution）** | 已知能够通过某道任务全部评分器的标准工作产出，用于证明考题确实可解并反向校验评分器配置无误；面对前沿模型时 `0% pass@100` 往往指向题目或评分器缺陷。 |
| **欠触发与过触发（Undertriggering / Overtriggering）** | 智能体该调用工具时没调用（欠触发）或不该调用时盲目调用（过触发）；`Claude.ai` 联网搜索通过构建正反均衡的问题集在二者之间寻求精确平衡。 |
| **隔离洁净环境（Isolated Clean Environment）** | 每次试验必须从无残留状态的全新环境起步，杜绝共享资源导致的相关性失败，也防止模型翻看前序试验残留 `git` 历史记录“泄题”。 |
| **测结果而非卡死路径（Grade Outcome, Not Path）** | 避免死板校验预设工具调用顺序而误伤模型创造出的合理新解法；优先验收最终产物与环境状态，并在多步任务中引入**部分得分（Partial credit）**刻画连续进展。 |
| **多维隔离裁判与 `Unknown` 退路** | 提升 LLM-as-judge 可靠性的两项实战手法：按清晰量表为每个维度部署彼此隔离的独立裁判，并显式允许信息不足时返回 `"Unknown"` 以抑制幻觉。 |
| **对齐审计智能体（Alignment Auditing Agents）** | Anthropic 内部采用“双模型用户模拟”架构的前沿压测系统，通过长程、对抗式多轮对话检验目标模型在复杂交互中的安全与对齐边界。 |
| **评估饱和（Eval Saturation）** | 智能体攻克题库全部可解任务（如 `SWE-Bench Verified` 从 `30%` 冲破 `80%`）后失去进步区分度的现象，容易掩盖底层模型的真实跃升。 |
| **评估驱动开发（Eval-Driven Development）** | 在智能体尚不具备目标能力前即先写出低通过率能力评估，既倒逼产品需求清晰化，也在新模型发布后第一时间验明对未来能力的押注是否兑现。 |
| **瑞士奶酪模型（Swiss Cheese Model）** | 借自安全工程的多层纵深防线理念：将自动化评估、生产监控、A/B 测试、用户反馈、人工轨迹审读与系统化人工研究六层错位叠加，互补各自盲区。 |
| **主流智能体基准家族** | 覆盖四大智能体的代表基准：编码类 `SWE-bench Verified` / `Terminal-Bench`；对话类 `τ-Bench` / `τ2-Bench`；研究类 `BrowseComp`；电脑操作类 `WebArena` / `OSWorld`；以及科研复现基准 `CORE-Bench`。 |
