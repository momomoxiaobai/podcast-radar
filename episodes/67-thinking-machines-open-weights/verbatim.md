# A Safe Path to Open Weights (Thinking Machines Lab) · 原文全文

> **来源说明**：源自官方原文全文（https://thinkingmachines.ai/blog/a-safe-path-to-open-weights/）
>
> **阅读导航**：本页为 100% 完整原始文本（零删减，支持上方关键词检索跳转）。快速把握核心结论请切换 [[tab:digest|精华摘要]]，图文结构化精读请切换 [[tab:transcript|精编全文]]，人物与概念速查见 [[tab:glossary|人物与术语]]。

---

Abstract: Safe open-weight models are public goods, as they put AI development and safety work in many hands and make training choices inspectable. Open models also carry real misuse risks, and release is irreversible. To release safely, we must consider both the model and the ecosystem it enters. For the model, we conduct robust safety testing and research whether dangerous capabilities can be decoupled from general intelligence. For the ecosystem, we invest in its readiness through staged releases, supporting defenders, and collaboration with safety researchers. By iteratively choosing the most open option the evidence supports while building up the ecosystem’s resilience, we can move toward openness safely.

> **译**：摘要：安全的开源权重模型属于公共品，因为它们将人工智能的发展与安全工作交到了更多人手中，并使训练选择变得可检查。然而，开源模型也带来了真实的滥用风险，且模型发布是不可逆的。为了安全地发布，我们必须同时考量模型与其所进入的生态系统。对于模型，我们开展了稳健的安全测试，并研究是否能将危险能力从通用智能中解耦。对于生态系统，我们通过分阶段发布、支持防御者以及与安全研究人员合作来投资其准备就绪度。通过在建立生态系统韧性的同时迭代选择证据支持的最开放选项，我们能够安全地迈向开放。

The mission of Thinking Machines is to build AI that extends human will and judgment. In pursuit of that mission, we recently released Inkling and Inkling-Small, two open-weight language models that anyone can own, run, and customize.

> **译**：Thinking Machines 的使命是构建能够延伸人类意志与判断力的 AI。为了追求这一使命，我们最近发布了 Inkling 和 Inkling-Small，这两个开源权重语言模型可供任何人拥有、运行和定制。

Strong open-weight models put AI development in many hands. We believe that this is a good thing: the knowledge of what AI should do lives with the people doing the work, so they should be able to shape their models directly. All models, including our own, carry the assumptions and biases of those who trained it; open weights make those choices inspectable and revisable. Without strong open models, training and deployment expertise risks becoming concentrated in a few labs, leaving everyone else less able to understand, adapt, or govern the technology.

> **译**：强大的开源权重模型将 AI 开发交到了众人手中。我们认为这是一件好事：关于 AI 应该做什么的知识掌握在进行实际工作的人手中，因此他们应该能够直接塑造自己的模型。所有模型（包括我们自己的模型）都承载着训练者的假设与偏见；开源权重使这些选择变得可检查且可修正。如果没有强大的开源模型，训练与部署专业知识可能会集中在少数实验室里，导致其他人理解、适应或治理这项技术的能力大大减弱。

## Open-weight models carry misuse risks

Once weights are public, anyone can use them, including bad actors. Cybersecurity shows what this means. In April 2026, Anthropic reported that Claude Mythos Preview found thousands of previously unknown vulnerabilities across every major operating system and browser and wrote working exploits without human guidance. Systems like this could substantially lower the time, cost, and expertise required for offensive cyber operations. Will our society be safer when open-weights models allow everyone to have superhuman cybersecurity skills?

> **译**：一旦权重公开，任何人都可以使用它们，包括恶意行为者。网络安全领域体现了这一点。2026年4月，Anthropic 报告称，Claude Mythos Preview 在各大主流操作系统和浏览器中发现了数千个先前未知的漏洞，并在没有人类指导的情况下编写出了可工作的漏洞利用程序。像这样的系统可能会大幅降低发起攻击性网络行动所需的时间、成本和专业知识。当开源权重模型让每个人都具备超强的网络安全技能时，我们的社会会变得更安全吗？

There are genuine uncertainties around the net effect of open weights on security and the offense-defense balance. These models could find and patch vulnerabilities before offenders do when they’re in defenders’ hands, but the same capabilities could accelerate exploitations across large numbers of unpatched systems when they are in attackers’ hands. Similar tradeoffs exist in other dual-use domains like chemistry and biology.

> **译**：关于开源权重对安全以及攻防平衡的净效应，目前还存在真正的未知数。当这些模型掌握在防御者手中时，它们可以在攻击者之前发现并修补漏洞；但当它们落入攻击者手中时，同样的能力可能会加速对大量未修补系统的漏洞利用。在化学和生物学等其他军民两用领域也存在类似的权衡。

Given these uncertainties, releasing weights indiscriminately is not a safe path forward.

> **译**：鉴于这些不确定性，无差别地发布权重并不是一条安全的前进道路。

## A safe path to open-weight models

Is there a safe path to open the weights of powerful models when the misuse risks are real? We think that a path exists, though we have not mapped all of it. The central idea is that safe release depends on the model and the ecosystem around it.

> **译**：当滥用风险真实存在时，是否存在一条安全开放强大模型权重的道路？我们认为这条路是存在的，尽管我们尚未完全摸清它的全貌。核心理念在于：安全的发布取决于模型以及围绕它的生态系统。

### Is the model safe?

Robust safety testing – an imperfect but essential proxy for real-world capability in dangerous domains – must be a necessary part of our model release process. What harmful tasks can it complete? How accessible is it? What happens if guardrails are removed?

> **译**：稳健的安全测试——作为真实世界危险领域能力的一种不完美但必不可少的代理指标——必须成为我们模型发布流程中不可或缺的一部分。它能完成哪些有害任务？它的获取门槛有多高？如果移除防护栏会发生什么？

More broadly, additional safety research is needed. For example, we are particularly interested in whether dangerous capabilities that depend on specialized knowledge can be reduced through pretraining data curation or post-training interventions. This remains an active research question rather than an established solution.

> **译**：更广泛地看，我们需要更多的安全研究。例如，我们尤为感兴趣的是：能否通过预训练数据策划或后训练干预，来减少依赖专业知识的危险能力。这仍然是一个活跃的研究课题，而非一个已经确立的现成解决方案。

### Is the ecosystem ready?

Readiness means layered defense. The first layer is to enable individual organizations to patch their systems early or catch attacks in progress. Defensive research adds another layer, developing tools and techniques that let AI models themselves strengthen defenses at scale. These are just two of many layers. To prepare the ecosystem with layered defenses, we plan to collaborate with the safety community and provide access to capable models.

> **译**：准备就绪意味着纵深防御。第一层是使各个组织能够早期修补其系统或在攻击进行中捕捉攻击。防御研究增加了另一层，即开发工具和技术，使 AI 模型自身能够大规模地强化防御。这只是众多层级中的两层。为了以纵深防御武装生态系统，我们计划与安全社群合作，并提供对有能力模型的访问。

A tension here is that the ecosystem builds defenses by working with capable models, but every expansion of access also expands who can misuse them. To address this tension, we can carefully stage releases with options such as monitored API access, hosted fine-tuning, and vetting defenders. Considering the rapid speed of AI capability advancement, these stages also need to move quickly enough for defensive learning to remain relevant.

> **译**：这里存在一个张力：生态系统通过与有能力的模型合作来构建防御，但每一次访问的扩大同时也扩大了可能滥用它们的人群。为了应对这一张力，我们可以通过诸如受监控的 API 访问、托管微调以及审查防御者等选项来谨慎地分阶段发布。考虑到 AI 能力发展的迅猛速度，这些阶段也需要以足够快的速度推进，以确保防御性学习保持相关性。

On a safe path to openness, each stage should widen access only when the evidence supports it. The path is therefore iterative: at each step, choose the most open option the evidence supports, and let each release inform the next. A model held back today can become less risky as the ecosystem changes, and new evidence might suggest that we can open its weights.

> **译**：在通往开放的安全道路上，每个阶段都应在证据支持时才扩大访问权限。因此，这条道路是迭代的：在每一步中，选择证据支持的最开放选项，并让每一次发布为下一次发布提供参考。随着生态系统的变化，今天被暂缓发布的模型可能会变得风险更低，而新的证据可能会表明我们能够开放其权重。

## How we assessed Inkling

Inkling and Inkling-Small are not the most capable models at the frontier. Our release decisions therefore primarily addressed whether releasing their weights would add material incremental risk beyond what existing open-weights models already pose. A finding that a model does not advance the dangerous-capability frontier is important but not sufficient. We also considered whether Inkling’s multimodality, capacity for customization, or accessibility could make harmful capability meaningfully easier to use.

> **译**：Inkling 和 Inkling-Small 并不是前沿领域中最强大的模型。因此，我们的发布决策主要考量的是，发布它们的权重是否会带来超出现有开源权重模型已有风险之外的实质性增量风险。发现某个模型并未推进危险能力前沿这一结论固然重要，但还不够。我们还评估了 Inkling 的多模态、定制化能力或可访问性是否会使有害能力的利用变得更加容易。

We tested Inkling and Inkling-Small in three ways: internal evaluations across a broad taxonomy of harms, external testing by four independent organizations, and a fine-tuning study to elicit worst-case capabilities. Based on the results of these evaluations, we concluded that releasing Inkling was not likely to add material risk beyond what existing open-weight models already pose.

> **译**：我们从三个方面对 Inkling 和 Inkling-Small 进行了测试：跨越广泛危害分类的内部评估、四个独立外部组织的外部测试，以及旨在诱发出最坏情况能力的微调研究。基于这些评估结果，我们得出结论：发布 Inkling 不太可能带来超出现有开源权重模型已有风险之外的实质性风险。

Internal safety evaluations. Our internal evaluation suite spanned three tracks. The first targeted dangerous dual-use domains like CBRNchemical, biological, radiological, and nuclear and offensive cybersecurity, testing both what the model knows about these domains and whether it can operationalize that knowledge in realistic settings. The second was a broad misuse set covering direct requests for harmful content and behavior in agentic, tool-use settings. The third was our own multimodal content evaluation, which tests models on harmful prompts paired with benign look-alikes across 17 languages and text, image, and audio inputs. In each of these tracks, Inkling and Inkling-Small’s results were in line with other open-weight models.

> **译**：内部安全评估。我们的内部评估套件包含三个赛道。第一赛道针对危险的军民两用领域（如 CBRN——化学、生物、放射性和核领域以及攻击性网络安全），既测试模型对这些领域的了解，又测试它是否能在现实场景中将这些知识付诸实践。第二赛道是广泛的滥用数据集，涵盖了在智能体、工具使用场景中对有害内容和行为的直接请求。第三赛道是我们自己的多模态内容评估，它在 17 种语言以及文本、图像和音频输入下，对带有良性对照组的有害提示词进行模型测试。在这些赛道中，Inkling 和 Inkling-Small 的结果均与其他开源权重模型相符。

External red-teaming. We worked with four external organizations, giving them early access to Inkling for pre-deployment testing in four areas:

> **译**：外部红队测试。我们与四个外部组织合作，向它们提供 Inkling 的早期访问权限，以便在以下四个领域进行部署前测试：

- General misuse: probing for policy violations against our model spec (Scale AI)
- Vulnerable-user interaction: suicide, self-harm, eating disorders, and child safety (Handshake AI)
- CBRN and cybersecurity: elicitation of dangerous dual-use capabilities (FAR.AI)
- Loss-of-control behaviors: scheming, evaluation awareness, and sabotage (Apollo Research)

Across these areas, external testers did not identify capabilities that would meaningfully increase real-world risk beyond what is already achievable with existing open-weight models, or, where relevant, they did not find the safeguards of Inkling or Inkling Small to be meaningfully weaker than those of existing open-weight models.

> **译**：在这些领域中，外部测试人员并未发现会显著增加现实世界风险的能力（超出现有开源权重模型已能实现水平），或者在相关情况下，他们并未发现 Inkling 或 Inkling-Small 的防护机制比现有开源权重模型明显更弱。

Adversarial fine-tuning. Because open weights can be customized to strip a model of its safety training, refusal behavior cannot be treated as a durable safeguard for an open-weight release. To assess this, we fine-tuned variants of Inkling and Inkling-Small optimized to comply with, rather than refuse, harmful requests – and ran them against our dual-use evaluations. This tests whether the model raises new material risks if its safeguards are removed. In our experiments, it did not: the helpful-only variants did not provide new uplift on CBRN and cyber tasks, and remained comparable to existing open-weight models.

> **译**：对抗性微调。由于开源权重可以通过定制来剥离模型的安全训练，因此拒绝行为不能被视为开源权重发布的持久保障。为了评估这一点，我们微调了 Inkling 和 Inkling-Small 的变体，这些变体被优化为遵从而非拒绝有害请求，并在我们的军民两用评估中对其进行了测试。这用于检验如果移除其防护栏，模型是否会引发新的实质性风险。在我们的实验中，并没有出现这种情况：纯助手变体并未在 CBRN 和网络任务上带来新的能力提升，并且与现有的开源权重模型保持可比性。

Taken together, neither model extends the dangerous-capability frontier. Neither meaningfully broadens access to it, as models of comparable or greater strength in these domains are already downloadable. Although refusals can be removed, doing so did not reveal substantially greater capability on these evaluations. Defenders, meanwhile, are already contending with models at or above this level. Based on these points, we concluded that releasing Inkling was not likely to add material risk beyond what existing open-weight models already pose.

> **译**：综合来看，这两个模型都没有扩展危险能力的前沿边界。它们也没有实质性地拓宽获取这些能力的途径，因为在这些领域中具备同等或更高强度的模型已经可以下载。尽管拒绝回答的机制可以被移除，但这样做并未在这些评估中展现出实质上更强的能力。与此同时，防御者已经在与处于或高于这一水平的模型进行对抗。基于这些点，我们得出结论：发布 Inkling 不太可能带来超出现有开源权重模型已构成的实质性风险。

As our models approach the capability frontier, the balance across capability, accessibility, safeguard removability, and ecosystem readiness will change. Our safety approach will need to change with it.

> **译**：随着我们的模型接近能力前沿，能力、可及性、安全防护可移除性以及生态系统就绪度之间的平衡将发生变化。我们的安全方法也将随之改变。

## Decoupling dangerous capabilities from general intelligence

A common assumption holds that dangerous capabilities emerge without explicit training and correlate strongly with general intelligence. As a result, cyber-range resultsHow fast is autonomous AI cyber capability advancing? (AI Security Institute, 2025) are often treated as just another capabilities benchmark to optimize – some researchers go so far as to celebrate gains as milestones.

> **译**：一种普遍的假设认为，危险能力无需经过显式训练就会涌现，并且与通用智能高度相关。因此，网络靶场的结果（AI Security Institute, 2025）经常被当作又一个需要优化的能力基准——有些研究人员甚至将性能的提升庆贺为里程碑。

However, we hypothesize that not all dangerous capability automatically emerges without training on it. In biology, for instance, a meaningful share of the knowledge rests on specific empirical findings, like protocols, conditions, reagents, and results, that a model acquires from particular documents in its pretraining corpus rather than inferring through general reasoning. As a result, such knowledge can potentially be withheld at training time without disturbing ordinary use. Recent work shows early promise: document-level filtering of CBRN-related content from pretraining reduces performance on harmful-capability evaluations while leaving unrelated capabilities intact.Deep Ignorance: Filtering Pretraining Data Builds Tamper-Resistant Safeguards into Open-Weight LLMs (O’Brien et al, 2025); Chen et al., 2025

> **译**：然而，我们假设并非所有危险能力都会在没有对其进行训练的情况下自动涌现。例如，在生物学中，相当一部分知识依赖于特定的实证发现（如实验方案、条件、试剂和结果），模型是从其预训练语料库的特定文档中获取这些知识，而不是通过通用推理推导出来的。因此，这类知识有可能在训练时被扣留，而不会干扰常规使用。近期的工作展现出了早期的良好前景：从预训练中对 CBRN 相关内容进行文档级过滤，可以在降低有害能力评估表现的同时，保持不相关的能力完好无损（Deep Ignorance: Filtering Pretraining Data Builds Tamper-Resistant Safeguards into Open-Weight LLMs, O’Brien et al., 2025; Chen et al., 2025）。

This is still an open research question. General reasoning may transfer sufficiently well to let a capable model re-derive what was filtered, and the line between dangerous and ordinary technical knowledge and capability may be too blurry to cut cleanly. However, the early evidence is enough that we think the distinction is worth pushing on.

> **译**：这仍是一个开放性的研究问题。通用推理的迁移能力可能足够强，足以让具备能力的模型重新推导被过滤掉的内容，而且危险的技术知识与普通的技术知识及能力之间的界限可能过于模糊，无法彻底切断。然而，早期的证据已经足够充分，让我们认为这种区分值得继续推进。

## Supporting the safety ecosystem with staged releases

Another way to make an open-weight release safer is to make the ecosystem in which it lands safer. Expanding access in stages lets society build up its defenses as it goes: a release can begin with inference API access for a limited population, widen to monitored general availability, and eventually reach open weights.

> **译**：使开源权重发布更安全的另一种方法是使其所处的生态系统更安全。分阶段扩大访问权限可以让社会在进程中建立防御：发布可以从面向有限人群的推理 API 访问开始，扩大到受监控的普遍可用，并最终达到开放权重。

Fine-tuning APIs like Tinker add a stage between inference access and open weights. They allow providers to host weights without releasing them, while still letting users fine-tune with their own data, loss functions, and training loops. That control still captures most of the benefits of openness, and it raises the misuse ceiling above what an inference API alone allows.Model Tampering Attacks Enable More Rigorous Evaluations of LLM Capabilities (Che et al, 2025) However, the risks stay below releasing weights: the provider can monitor usage, maintain guardrails, and revoke access.

> **译**：像 Tinker 这样的微调 API 在推理访问和开源权重之间增加了一个阶段。它们允许提供商在不发布权重的情况下托管权重，同时仍允许用户使用自己的数据、损失函数和训练循环进行微调。这种控制权仍然保留了开放性的大部分好处，并且它将滥用上限提高到了仅靠推理 API 所能允许的水平之上（Model Tampering Attacks Enable More Rigorous Evaluations of LLM Capabilities, Che et al., 2025）。然而，风险仍低于发布权重：提供商可以监控使用情况、维护护栏并撤销访问权限。

Each stage does specific work:

> **译**：每个阶段都执行特定的工作：

- Give defenders early inference access, so they can find weaknesses, patch systems, and anticipate future misuse. Anthropic’s Project GlassWing did this with Claude Mythos Preview by providing early access to a small group of trusted organizations to allow them to prepare defenses before the model reached the public. This mirrors responsible disclosure in security, where vendors get a private window to ship patches before a flaw goes public.
- Give vetted defenders fine-tuning access so they can build and strengthen the layers that detect and block risks. The winning DARPA AI Cyber Challenge team fine-tuned a model to find and fix software vulnerabilities; OpenAI’s gpt-oss-safeguard models are fine-tuned from open gpt-oss weights into policy-guided safety classifiers. Both are defensive layers built by fine-tuning—and accessible fine-tuning is what lets defenders everywhere build their own.
- Give vetted safety researchers white-box access to encourage novel safety work. We understand how shallow refusal safeguards are—bypassable through adversarial token-level optimizationUniversal and Transferable Adversarial Attacks on Aligned Language Models (Zou et al, 2023), removable via a single direction in activation spaceRefusal in Language Models Is Mediated by a Single Direction (Arditi et al, 2024), and concentrated in just the first few output tokens Safety Alignment Should Be Made More Than Just a Few Tokens Deep (Qi et al, 2024)—only because researchers could study open weights directly. Fine-tuning also lets us study the true capability ceilings of models in dangerous domains.Estimating Worst-Case Frontier Risks of Open-Weight LLMs (Wallace et al, 2025) Similar to crash testing for cars, white-box testing lets us study model failure modes in-depth, under controlled conditions, to prevent real-world harm.
- Give the public monitored access before opening fully, so we can assess misuse patterns that may appear once controls come off, and support the ecosystem to prepare in advance.

These stages are not a fixed sequence that automatically ends with releasing the model’s weights. Instead, we think of them as a way to gather evidence and build resilience while moving towards greater openness. Progression should depend on what we learn about the model and whether the surrounding ecosystem is ready.

> **译**：这些阶段并不是一个自动以发布模型权重告终的固定序列。相反，我们将它们视为在走向更大开放性的同时收集证据和建立韧性的一种方式。进展应取决于我们对模型的了解以及周围生态系统是否准备就绪。

This post offers a high-level framework, not a complete release standard. Important questions remain: what evidence should justify moving from one stage to the next, how uncertainty should affect that decision, what changes in capability or accessibility should pause progression, and how ecosystem readiness should be measured. We plan to publish a more detailed framework covering evaluations, access criteria, and stop conditions as we learn from Inkling and future models.

> **译**：本文提供了一个高层框架，而非完整的发布标准。重要问题依然存在：什么样的证据才能证明从一个阶段过渡到下一个阶段是合理的，不确定性应如何影响该决策，能力或可及性的何种变化应暂停进展，以及应如何衡量生态系统就绪度。随着我们从 Inkling 及未来的模型中获得经验，我们计划发布一个涵盖评估、访问标准和停止条件的更详细的框架。

## Building the safety ecosystem together

This safe path to open models only works if the ecosystem’s defenses improve as quickly as the models do. We will do our part: deciding carefully what to release, and researching how to decouple intelligence from dangerous capability.

> **译**：只有当生态系统的防御能力提升得和模型一样快时，通往开源模型的这条安全路径才能奏效。我们将尽自己的一份力量：谨慎决定发布什么，并研究如何将智能与危险能力解耦。

However, most of the work above happens outside our lab, and much of what this post describes builds on other people’s work: for example, data filtering (Anthropic, EleutherAI, and the UK AI Security Institute), our external pre-deployment safety testers (Scale AI, Apollo Research, Handshake AI, and FAR.AI), the framework for fine-tuning safety (OpenAI), and countless others working on cyber-defense. No lab builds this path alone. Each new defense lets us open models that were previously too risky to release. This takes many more hands than ours alone, and we want to support that work broadly.

> **译**：然而，上述大部分工作都是在我们实验室之外进行的，本文描述的许多内容也建立在他人工作的基础之上：例如数据过滤（Anthropic、EleutherAI 以及英国 AI 安全研究所）、我们的外部部署前安全测试人员（Scale AI、Apollo Research、Handshake AI 和 FAR.AI）、微调安全框架（OpenAI），以及无数从事网络防御的其他机构。没有哪个实验室能独自铺就这条道路。每一项新的防御都让我们能够开放那些以前因风险太高而无法发布的模型。这需要比我们自己更多的人手，我们希望对这项工作给予广泛支持。

We will shortly launch Tinker safety grants: funding for the community to strengthen the ecosystem’s defenses. If you do safety research, our Tinker platform makes it easy to study fine-tuning and its risks, so give it a go. If you defend systems, we want to give you a head start. If you evaluate models, we want you to scrutinize ours. And if you want to do this from the inside, join our safety team—we’re hiring!

> **译**：我们将很快推出 Tinker 安全资助项目：为社区提供资金以加强生态系统的防御。如果您从事安全研究，我们的 Tinker 平台可以让您轻松研究微调及其风险，不妨一试。如果您负责系统防御，我们希望让您占据领先地位。如果您评估模型，我们希望您仔细审查我们的模型。如果您想从内部参与此事，请加入我们的安全团队——我们在招人！
