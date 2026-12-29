# Reconstructing Molecular Structures with AI (OpenAI) · 原文全文

> **来源说明**：源自官方原文全文（https://openai.com/index/reconstructing-molecular-structures-with-ai/）
>
> **阅读导航**：本页为 100% 完整原始文本（零删减，支持上方关键词检索跳转）。快速把握核心结论请切换 [[tab:digest|精华摘要]]，图文结构化精读请切换 [[tab:transcript|精编全文]]，人物与概念速查见 [[tab:glossary|人物与术语]]。

---

December 10, 2026

ResearchPublication

> **译**：研究出版物

# Reconstructing molecular structures with AI

Benchmark suggests GPT‑6.2 Astra can reconstruct molecular structures from experimental cryo-electron microscopy data, demonstrating results comparable to those of experts.

> **译**：基准测试表明，GPT-6.2 Astra 能够从实验冷冻电镜数据中重建分子结构，展现出与专家相媲美的结果。

Read the preprint(opens in a new window)

> **译**：阅读预印本（在新窗口中打开）

Accelerating breakthroughs across life sciences will be a defining impact of AGI. If developed and deployed effectively, AI has the potential to amplify the work of scientists and help bring new medicines to patients faster.

> **译**：加速生命科学领域的突破将是通用人工智能（AGI）具有决定性意义的影响。如果开发和部署得当，AI 有望放大科学家的工作，并帮助更快地将新药带给患者。

Benchmarks are critical to understanding where AI can contribute and where further improvements are needed.

> **译**：基准测试对于了解 AI 能够在哪些地方做出贡献以及在哪些方面需要进一步改进至关重要。

We are introducing CryoAnalysisBench, focused on understanding how GPT‑6.2 Astra can contribute to the study of molecular structures, work that underpins drug discovery work across the industry. The research specifically looks at where AI agents built on these frontier models have practical utility.

> **译**：我们正在推出 CryoAnalysisBench，旨在了解 GPT-6.2 Astra 如何为分子结构研究做出贡献——这项工作支撑着整个行业的药物发现工作。该研究具体探讨了基于这些前沿模型构建的 AI 智能体在何处具有实际效用。

## Introducing CryoAnalysisBench

Understanding biological processes and disease depends on knowing the structures of the molecules that underpin them. Scientists use cryo-electron microscopy (cryo-EM) to visualize large molecular structures of biological complexes in near-native conditions. Turning microscope data into a structure requires substantial computation and expert judgment. Analyzing cryo-EM data can take weeks, limiting how quickly scientists can turn experimental data into biological understanding.

> **译**：理解生物学过程和疾病有赖于了解支撑它们的分子结构。科学家使用冷冻电子显微镜（冷冻电镜，cryo-EM）在近天然条件下可视化生物复合物的大型分子结构。将显微镜数据转化为结构需要大量的计算和专家判断。分析冷冻电镜数据可能需要数周时间，这限制了科学家将实验数据转化为生物学理解的速度。

In this blog, we are demonstrating the capability of AI agents to independently carry out much of the cryo-EM analysis. GPT‑6.2 Astra can reconstruct density maps from raw microscope movies and build atomic models from supplied maps and protein sequences. GPT‑6.2 Astra approached or matched the performance of experts without relying on specialized software such as RELION or Coot, suggesting that the GPT‑6.2 family of models has intrinsic reasoning capabilities over raw cryo-EM data.

> **译**：在本篇博客中，我们展示了 AI 智能体独立完成大部分冷冻电镜分析的能力。GPT-6.2 Astra 能够从原始显微镜动态影像中重建密度图，并从提供的密度图和蛋白质序列构建原子模型。GPT-6.2 Astra 在不依赖 RELION 或 Coot 等专业软件的情况下，接近或达到了专家的性能，这表明 GPT-6.2 系列模型对原始冷冻电镜数据具有内在的推理能力。

Rather than relying on established cryo-EM software, Astra developed its own computational methods, writing code and using intermediate results to guide its analysis. It processed thousands of raw movies, performed motion correction, picked and classified particles, and refined densities and atomic models. On some datasets, it completed analyses in just a few hours.

> **译**：Astra 没有依赖现有的冷冻电镜软件，而是开发了自己的计算方法，通过编写代码并利用中间结果来指导分析。它处理了数千部原始影像，执行了运动校正，挑选并分类了颗粒，并精细化了密度图和原子模型。在某些数据集上，它仅在几个小时内就完成了分析。

To assess these capabilities systematically, we built CryoAnalysisBench with Ligo Biosciences: a benchmark of 100 tasks that span map reconstruction, atomic model building, and local resolution improvement. CryoAnalysisBench evaluates the agents’ outputs against expert-produced structures across a diverse set of molecular complexes.

> **译**：为了系统地评估这些能力，我们与 Ligo Biosciences 合作构建了 CryoAnalysisBench：一个包含 100 个任务的基准测试，涵盖了密度图重建、原子模型构建和局部分辨率提升。CryoAnalysisBench 在一组多样化的分子复合物上，将智能体的输出与专家生成的结构进行评估。

## Agentic cryo-EM analysis with GPT‑6.2 Astra

Cryo-EM allows scientists to determine molecular structures by imaging particles in a thin layer of ice. The microscope records noisy, two-dimensional images of particles in different orientations. To reconstruct a density map, scientists must recover the molecule’s structure from terabytes of noisy images. They repeatedly inspect intermediate results and adjust the analysis, deciding which particles to retain, which symmetries to apply and whether further refinement improves the map. Once the map is sufficiently detailed, scientists can build an atomic model that fits the density, describing the positions of individual atoms within the molecular complex. These steps require substantial computation and expert judgment, and can take weeks of work.

> **译**：冷冻电镜允许科学家通过对薄冰层中的颗粒进行成像来测定分子结构。显微镜记录下处于不同方向的颗粒的噪声二维图像。为了重建密度图，科学家必须从太字节（TB）级的噪声图像中恢复分子的结构。他们需要反复检查中间结果并调整分析，决定保留哪些颗粒、应用哪些对称性，以及进一步的精细化是否能改善密度图。一旦密度图足够详细，科学家就可以构建一个契合该密度的原子模型，描述分子复合物中各个原子的位置。这些步骤需要大量的计算和专家判断，并且可能需要数周的工作量。

One of GPT‑6.2 Astra’s trajectories, from raw microscope movies of the 20S proteasome to a 2.2 Å map that matches the experts’ resolution. Astra completes an end-to-end map reconstruction in hours, writing its own code for each step.

> **译**：GPT-6.2 Astra 的其中一条处理轨迹：从 20S 蛋白酶体（20S proteasome）的原始显微镜影像到与专家分辨率相匹配的 2.2 Å 密度图。Astra 在数小时内完成了端到端的密度图重建，并为每个步骤编写了自己的代码。

We asked GPT‑6.2 Astra to autonomously reconstruct density maps from raw microscope movies and build atomic models from supplied maps and protein sequences. We explored how AI agents analyze data with and without specialized cryo-EM software, allowing us to test both their ability to use existing tools and their ability to develop the processing software themselves.

> **译**：我们要求 GPT-6.2 Astra 从原始显微镜影像中自主重建密度图，并从提供的密度图和蛋白质序列构建原子模型。我们探讨了 AI 智能体在有或没有专业冷冻电镜软件的情况下的数据分析方式，从而得以测试它们使用现有工具的能力以及自行开发处理软件的能力。

Astra used intermediate results to direct its analysis, making decisions about particle selection, symmetry and refinement. In runs without specialized cryo-EM packages such as RELION, it wrote the software it needed for motion correction, classification and reconstruction. On some datasets, it produced maps that matched the experts’ reported resolution, including the examples shown above. Given density maps and protein sequences, Astra also built atomic models, placing protein chains into the density and checking their geometry.

> **译**：Astra 利用中间结果来指导其分析，对颗粒选择、对称性和精细化做出决策。在没有 RELION 等专业冷冻电镜软件包的运行中，它编写了运动校正、分类和重建所需的软件。在某些数据集上，它生成的密度图与专家报告的分辨率相匹配，包括上面显示的示例。给定密度图和蛋白质序列，Astra 还构建了原子模型，将蛋白质链放入密度中并检查其几何构型。

These results suggest that GPT models can reason directly over raw cryo-EM data. As AI agents continue to improve at cryo-EM processing, they could take on much of the time-consuming analysis for researchers, from implementing processing methods to interpreting intermediate results.

> **译**：这些结果表明，GPT 模型能够直接对原始冷冻电镜数据进行推理。随着 AI 智能体在冷冻电镜处理方面的不断改进，它们可以承担研究人员中耗时的大部分分析工作，从实现处理方法到解释中间结果。

## Inside CryoAnalysisBench

CryoAnalysisBench assesses AI agents on 100 tasks across a diverse set of molecular complexes. These cover map reconstruction, model building, local resolution improvement and the end-to-end workflow from raw movies to an atomic model. Agents have access to scientific computing libraries, with or without specialized cryo-EM software such as RELION, along with varying amounts of scientific context.

> **译**：CryoAnalysisBench 在一组多样化的分子复合物的 100 个任务上评估 AI 智能体。这些任务涵盖了密度图重建、模型构建、局部分辨率提升，以及从原始影像到原子模型的端到端工作流。智能体可以访问科学计算库（带或不带 RELION 等专业冷冻电镜软件），并具有数量不等的科学背景信息。

For each task, an agent is given an instruction, data, and a set of scientific tools. It is launched in an isolated container with no internet access, where it performs the task autonomously. The agent’s outputs are graded against an expert-produced structure.

> **译**：对于每个任务，智能体会获得一条指令、数据和一组科学工具。它在没有互联网连接的隔离容器中启动，并自主执行任务。智能体的输出将与专家生成的结构进行评分对比。

The three charts group the same 100 tasks by workflow, symmetry, and type of complex. Fifty tasks test map reconstruction, 30 test model building from a density map, 10 cover the full workflow from raw movies to an atomic model, and 10 test local resolution improvement.

> **译**：这三张图表按工作流、对称性和复合物类型对相同的 100 个任务进行了分组。其中 50 个任务测试密度图重建，30 个测试从密度图构建模型，10 个涵盖从原始影像到原子模型的完整工作流，还有 10 个测试局部分辨率提升。

The difficulty of cryo-EM workflows can vary enormously and depends on many properties of the complex, including its size, symmetry and conformational heterogeneity. Accordingly, CryoAnalysisBench contains a very diverse set of complexes. The benchmark spans every class of point-group symmetry, and the complexes range in mass from 40 kDa to 3.4 MDa, plus an entire adenovirus particle. CryoAnalysisBench contains membrane proteins, viruses, ribosomes, amyloid fibrils and many other types of complex.

> **译**：冷冻电镜工作流的难度可能差异巨大，并取决于复合物的许多属性，包括其大小、对称性和构象异质性。因此，CryoAnalysisBench 包含了一组非常多样化的复合物。该基准测试跨越了点群对称性的每一类，复合物的质量从 40 kDa 到 3.4 MDa 不等，外加一个完整的腺病毒颗粒。CryoAnalysisBench 包含膜蛋白、病毒、核糖体、淀粉样纤维以及许多其他类型的复合物。

## Results

We used CryoAnalysisBench to evaluate how well GPT‑6.2 Astra could reconstruct density maps and build atomic models across a diverse set of molecular complexes. On three standard specimens, Astra’s corrected half-map resolutions were within 0.1 Å of the deposited resolutions. It reached 1.50 Å for apoferritin, 1.76 Å for β-galactosidase and 2.03 Å for the 20S proteasome. Astra also reconstructed more challenging targets, reaching 3.17 Å for the 150 kDa influenza hemagglutinin trimer and 3.09 Å for the 110 kDa nitrite reductase.

> **译**：我们使用 CryoAnalysisBench 来评估 GPT-6.2 Astra 在各种不同的分子复合物中重建密度图和构建原子模型的能力。在三个标准样本上，Astra 校正后的半图分辨率与存入的分辨率相差在 0.1 Å 以内。它对脱辅基铁蛋白（apoferritin）达到了 1.50 Å，对 β-半乳糖苷酶（β-galactosidase）达到了 1.76 Å，对 20S 蛋白酶体达到了 2.03 Å。Astra 还重建了更具挑战性的目标，对 150 kDa 的流感病毒血凝素（hemagglutinin）三聚体达到了 3.17 Å，对 110 kDa 的亚硝酸盐还原酶达到了 3.09 Å。

On atomic model building, Astra is consistently strong at tracing the backbone and placing residues, from 60 kDa transport proteins to large assemblies such as the 360 kDa catalytic head of ATP synthase, even without access to model-building tools such as Coot. In over 80% of the complexes, its backbone closely matched the deposited structure (Cα lDDT of at least 0.85). In some cases, Astra’s model geometry also matched that of an expert-built structure, such as the huntingtin–HAP40 and SPT–ORM1 models which had fewer steric clashes and better overall MolProbity scores than the deposited structures.

> **译**：在原子模型构建方面，从 60 kDa 的转运蛋白到诸如 360 kDa 的 ATP 合成酶催化头等大型装配体，Astra 在骨架追踪和残基放置方面始终表现强劲，即使在无法使用 Coot 等模型构建工具的情况下也是如此。在超过 80% 的复合物中，其骨架与存入的结构高度吻合（Cα lDDT 至少为 0.85）。在某些情况下，Astra 的模型几何构型甚至与专家构建的结构相匹配，例如 huntingtin–HAP40 和 SPT–ORM1 模型，它们比存入的结构具有更少的空间冲突（steric clashes）和更好的总体 MolProbity 得分。

Astra did not rely on specialized tools such as RELION or Coot to succeed on CryoAnalysisBench. All the examples above were produced in the standard Codex harness, with no internet access and no specialized tools. On map reconstruction, Astra took about half as long on average when it had no access to specialized tools. It wrote its own GPU-native analysis software, such as GPU-accelerated motion correction, classification and refinement, which often allowed it to reach expert resolution in just a few hours.

> **译**：Astra 在 CryoAnalysisBench 上取得成功，并没有依赖 RELION 或 Coot 等专业工具。上述所有示例均在标准的 Codex 框架下生成，且全程无互联网访问和专用工具。在图谱重建方面，当 Astra 无法访问专业工具时，其耗时平均缩短了约一半。它自主编写了 GPU 原生的分析软件，例如 GPU 加速的运动校正、分类和精修，这通常使其能够在短短几个小时内达到专家级分辨率。

In some less successful cases, Astra made early decisions that hurt its performance throughout the rest of the analysis. Improving how AI agents evaluate intermediate results and revisit those decisions will be important for making their performance more reliable.

> **译**：在一些不太成功的案例中，Astra 做出了早期决策，从而损害了其在后续分析中的整体表现。改进 AI 剂评估中间结果并重新审视这些决策的方式，对于提高其性能的可靠性至关重要。

Six of GPT‑6.2 Astra’s maps (blue) and the deposited maps (violet), drawn to one scale; each pair is shown from the same view, as in Figure 1. Each panel shows the reward, Astra’s corrected half-map resolution at FSC 0.143, and the deposited resolution.

> **译**：GPT‑6.2 Astra 的六张图谱（蓝色）与存放的图谱（紫色），按同一比例绘制；每对图谱均从相同的视角展示，如图 1 所示。每个面板展示了奖励、Astra 在 FSC 0.143 处的校正半图分辨率以及存放的分辨率。

Astra’s reward and time on 30 map-reconstruction tasks in Codex, with and without RELION installed.

> **译**：在安装与未安装 RELION 的情况下，Astra 在 Codex 的 30 个图谱重建任务上的奖励与耗时。

The half-map resolution of GPT‑6.2 Astra’s and GPT‑6.2 Sol’s maps in Codex without RELION against the experts’ resolution on each map task.

> **译**：在未安装 RELION 的 Codex 环境下，GPT‑6.2 Astra 与 GPT‑6.2 Sol 的图谱半图分辨率与各项图谱任务中专家分辨率的对比。

## Continuing the exponential growth in cryo-EM

Our results suggest that frontier AI agents are approaching practical utility in cryo-EM. Astra can carry out complex analysis workflows, make decisions based on intermediate results and develop its own processing software. Although Astra has mainly shown expert-level performance on easier complexes, these capabilities point toward a future in which scientists can delegate more of the analysis that currently requires sustained expert attention.

> **译**：我们的结果表明，前沿 AI 智能体正在接近冷冻电镜领域的实际实用价值。Astra 能够执行复杂的分析工作流、根据中间结果做出决策并开发自己的处理软件。尽管 Astra 主要在较简单的复合物上展现出了专家级的性能，但这些能力预示着这样一个未来：科学家可以委派更多目前需要持续人工专家关注的分析工作。

As AI agents become more reliable, they could reduce the time and effort scientists spend analyzing cryo-EM data, making it practical to study a wider range of molecular complexes. This could help researchers understand how these complexes function, how those functions are disrupted in disease and how treatments might restore them.

> **译**：随着 AI 智能体变得更加可靠，它们可以减少科学家分析冷冻电镜数据所花费的时间和精力，从而使研究更广泛的分子复合物成为可能。这有助于研究人员理解这些复合物的功能、这些功能在疾病中是如何被破坏的，以及治疗手段如何恢复它们。

Total entries released through each year, 2000–2025. Source: RCSB PDB.

> **译**：2000 年至 2025 年间每年发布的条目总数。来源：RCSB PDB。

The number of structures determined by cryo-EM has grown rapidly following advances in electron microscopes, sample preparation, data collection and processing, which expanded what the method can resolve. AI agents could help sustain and accelerate this growth by reducing the time and effort required to analyze each new dataset.

> **译**：随着电子显微镜、样品制备、数据采集和处理技术的进步，冷冻电镜测定的结构数量呈现出迅猛增长，这拓展了该方法的分辨能力。AI 智能体可以通过减少分析每个新数据集所需的的时间和精力，来帮助维持并加速这一增长。

Astra’s ability to develop its own processing software suggests that AI agents could also contribute to improving the methods scientists use. Together with continued experimental progress, faster and more reliable analysis could allow scientists to turn far more experimental data into structural knowledge, expanding the scale of structural biology.

> **译**：Astra 开发自身处理软件的能力表明，AI 智能体还可以为改进科学家使用的方法做出贡献。结合持续的实验进展，更快、更可靠的分析将使科学家能够将更多的实验数据转化为结构知识，从而扩大结构生物学的规模。

- 2026
- GPT

## Author

OpenAI

## Keep reading

View allMeasuring how AI agents handle everyday wet-lab science

> **译**：查看全部衡量 AI 智能体如何处理日常湿实验室科学工作

Nov 6, 2026

Science at the Frontier: How Scientists Use ChatGPT

> **译**：前沿科学：科学家如何使用 ChatGPT

Nov 16, 2026

Broadening access to AI for scientists

> **译**：拓宽科学家使用 AI 的途径

Nov 16, 2026
