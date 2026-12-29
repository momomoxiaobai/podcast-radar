# V-JEPA 2: Self-Supervised Video Models Enable Understanding, Prediction & Planning · 原文全文

> **来源说明**：源自官方 arXiv 技术报告 HTML 全文（https://arxiv.org/html/2506.09985）
>
> **阅读导航**：本页为 100% 完整原始文本（零删减，支持上方关键词检索跳转）。快速把握核心结论请切换 [[tab:digest|精华摘要]]，图文结构化精读请切换 [[tab:transcript|精编全文]]，人物与概念速查见 [[tab:glossary|人物与术语]]。

---

# V-JEPA 2: Self-Supervised Video Models Enable Understanding, Prediction and Planning

Mahmoud Assran Affiliation: FAIR at Meta Core Team Adrien Bardes Affiliation: FAIR at Meta Core Team David Fan Affiliation: FAIR at Meta Core Team Quentin Garrido Affiliation: FAIR at Meta Core Team Russell Howes Affiliation: FAIR at Meta Core Team Mojtaba Komeili Affiliation: FAIR at Meta Core Team Matthew Muckley Affiliation: FAIR at Meta Core Team Ammar Rizvi Affiliation: FAIR at Meta Core Team Claire Roberts Affiliation: FAIR at Meta Core Team Koustuv Sinha Affiliation: FAIR at Meta Core Team Artem Zholus Affiliation: FAIR at Meta Affiliation: Mila – Quebec AI Institute and Polytechnique Montréal Core Team Sergio Arnaud Affiliation: FAIR at Meta Core Team Abha Gejji Affiliation: FAIR at Meta Core Team Ada Martin Affiliation: FAIR at Meta Core Team Francois Robert Hogan Affiliation: FAIR at Meta Core Team Daniel Dugas Affiliation: FAIR at Meta Core Team Piotr Bojanowski Affiliation: FAIR at Meta Vasil Khalidov Affiliation: FAIR at Meta Patrick Labatut Affiliation: FAIR at Meta Francisco Massa Affiliation: FAIR at Meta Marc Szafraniec Affiliation: FAIR at Meta Kapil Krishnakumar Affiliation: FAIR at Meta Yong Li Affiliation: FAIR at Meta Xiaodong Ma Affiliation: FAIR at Meta Sarath Chandar Affiliation: Mila – Quebec AI Institute and Polytechnique Montréal Franziska Meier Affiliation: FAIR at Meta Core Team Yann LeCun Affiliation: FAIR at Meta Core Team Michael Rabbat Affiliation: FAIR at Meta Core Team Nicolas Ballas Affiliation: FAIR at Meta Core Team Abstract

> **译**：Mahmoud Assran 隶属机构：Meta FAIR 核心团队；Adrien Bardes 隶属机构：Meta FAIR 核心团队；David Fan 隶属机构：Meta FAIR 核心团队；Quentin Garrido 隶属机构：Meta FAIR 核心团队；Russell Howes 隶属机构：Meta FAIR 核心团队；Mojtaba Komeili 隶属机构：Meta FAIR 核心团队；Matthew Muckley 隶属机构：Meta FAIR 核心团队；Ammar Rizvi 隶属机构：Meta FAIR 核心团队；Claire Roberts 隶属机构：Meta FAIR 核心团队；Koustuv Sinha 隶属机构：Meta FAIR 核心团队；Artem Zholus 隶属机构：Meta FAIR 核心团队（兼：米拉魁北克人工智能研究所与蒙特利尔工程学院）；Sergio Arnaud 隶属机构：Meta FAIR 核心团队；Abha Gejji 隶属机构：Meta FAIR 核心团队；Ada Martin 隶属机构：Meta FAIR 核心团队；Francois Robert Hogan 隶属机构：Meta FAIR 核心团队；Daniel Dugas 隶属机构：Meta FAIR 核心团队；Piotr Bojanowski 隶属机构：Meta FAIR；Vasil Khalidov 隶属机构：Meta FAIR；Patrick Labatut 隶属机构：Meta FAIR；Francisco Massa 隶属机构：Meta FAIR；Marc Szafraniec 隶属机构：Meta FAIR；Kapil Krishnakumar 隶属机构：Meta FAIR；Yong Li 隶属机构：Meta FAIR；Xiaodong Ma 隶属机构：Meta FAIR；Sarath Chandar 隶属机构：米拉魁北克人工智能研究所与蒙特利尔工程学院；Franziska Meier 隶属机构：Meta FAIR 核心团队；Yann LeCun 隶属机构：Meta FAIR 核心团队；Michael Rabbat 隶属机构：Meta FAIR 核心团队；Nicolas Ballas 隶属机构：Meta FAIR 核心团队；摘要

A major challenge for modern AI is to learn to understand the world and learn to act largely by observation (LeCun, 2022). This paper explores a self-supervised approach that combines internet-scale video data with a small amount of interaction data (robot trajectories), to develop models capable of understanding, predicting, and planning in the physical world. We first pre-train an action-free joint-embedding-predictive architecture, V-JEPA 2, on a video and image dataset comprising over 1 million hours of internet video. V-JEPA 2 achieves strong performance on motion understanding (77.3 top-1 accuracy on Something-Something v2) and state-of-the-art performance on human action anticipation (39.7 recall-at-5 on Epic-Kitchens-100) surpassing previous task-specific models. Additionally, after aligning V-JEPA 2 with a large language model, we demonstrate state-of-the-art performance on multiple video question-answering tasks at the 8 billion parameter scale (e.g., 84.0 on PerceptionTest, 76.9 on TempCompass). Finally, we show how self-supervised learning can be applied to robotic planning tasks by post-training a latent action-conditioned world model, V-JEPA 2-AC, using less than 62 hours of unlabeled robot videos from the Droid dataset. We deploy V-JEPA 2-AC zero-shot on Franka arms in two different labs and enable picking and placing of objects using planning with image goals. Notably, this is achieved without collecting any data from the robots in these environments, and without any task-specific training or reward. This work demonstrates how self-supervised learning from web-scale data and a small amount of robot interaction data can yield a world model capable of planning in the physical world.

> **译**：现代人工智能面临的一大核心挑战，是学会主要通过观察来理解世界并采取行动（LeCun, 2022）。本文探索了一种自监督方法，将互联网规模的视频数据与少量交互数据（机器人轨迹）相结合，以开发能够理解、预测并在物理世界中进行规划的模型。我们首先在一个包含超过 100 万小时互联网视频的视频与图像数据集上，预训练了一个无需动作的联合嵌入预测架构 V-JEPA 2。V-JEPA 2 在运动理解方面取得了出色的性能（在 Something-Something v2 上达到了 77.3 的 top-1 准确率），并在人类动作预期方面实现了最先进的性能（在 Epic-Kitchens-100 上达到了 39.7 的 recall-at-5），超越了以往的任务专用模型。此外，在将 V-JEPA 2 与大语言模型对齐后，我们在 80 亿参数规模的多个视频问答任务上展示了最先进的性能（例如，在 PerceptionTest 上达到 84.0，在 TempCompass 上达到 76.9）。最后，我们展示了如何将自监督学习应用于机器人规划任务：通过利用来自 Droid 数据集的不到 62 小时无标注机器人视频，在学习到的表征之上后训练一个潜动作条件世界模型 V-JEPA 2-AC。我们在两个不同实验室的 Franka 机械臂上零样本部署了 V-JEPA 2-AC，并利用基于图像目标的规划实现了物体的抓取与放置。值得注意的是，这一成果无需从这些环境中的机器人收集任何数据，也无需任何特定任务的训练或奖励。这项工作表明，结合从网络规模数据和少量机器人交互数据中进行的自监督学习，能够产生产生能够在物理世界中进行规划的世界模型。

††date: August 24, 2026††correspondence: Nicolas Ballas ¡ballasn@meta.com¿ and Michael Rabbat ¡mikerabbat@meta.com¿††Code: https://github.com/facebookresearch/vjepa2††Blogpost: https://ai.meta.com/blog/v-jepa-2-world-model-benchmarks

> **译**：††日期：2026年8月24日††通讯作者：Nicolas Ballas ¡ballasn@meta.com¿ 和 Michael Rabbat ¡mikerabbat@meta.com¿††代码：https://github.com/facebookresearch/vjepa2††博客文章：https://ai.meta.com/blog/v-jepa-2-world-model-benchmarks

## 1 Introduction

Humans have the ability to adapt and generalize when taking on new tasks and operating in unfamiliar environments. Several cognitive learning theories suggest that humans learn an internal model of the world by integrating low-level sensory inputs to represent and predict future states (Craik, 1967; Rao and Ballard, 1999), and they further posit that this world model shapes our perception at any given moment, playing a crucial role in informing our understanding of reality (Friston, 2010; Clark, 2013; Nortmann et al., 2015). Moreover, our ability to predict the effects of our actions on future states of the world is also essential for goal-oriented planning (Sutton and Barto, 1981; Sutton and Barto, 1998; Ha and Schmidhuber, 2018; Wolpert and Ghahramani, 2000). Building artificial agents that learn a world model from sensory data, such as video, could enable them to understand the physical world, predict future states, and effectively — like humans — plan in new situations, resulting in systems capable of tackling tasks that have not been encountered before.

> **译**：人类在承担新任务和在不熟悉环境中操作时，具备出色的适应与泛化能力。多项认知学习理论表明，人类通过整合低级感官输入来表征和预测未来状态，从而在内部学习出一个关于世界的模型（Craik, 1967；Rao and Ballard, 1999），并且他们进一步认为，这个世界模型塑造了我们在任何给定时刻的感知，在指引我们理解现实方面发挥着至关重要的作用（Friston, 2010；Clark, 2013；Nortmann et al., 2015）。此外，我们预测自身行动对世界未来状态影响的能力，对于目标导向的规划同样不可或缺（Sutton and Barto, 1981；Sutton and Barto, 1998；Ha and Schmidhuber, 2018；Wolpert and Ghahramani, 2000）。构建能够从视频等感官数据中学习世界模型的人工智能智能体，可以使其理解物理世界、预测未来状态，并像人类一样在全新情境中进行有效规划，从而打造出能够应对前所未有任务的系统。

Figure 1: V-JEPA 2 Overview. Leveraging 1M hours of internet-scale video and 1M images, we pretrain the V-JEPA 2 video model using a visual mask denoising objective (Bardes et al., 2024; Assran et al., 2023), and leverage this model for downstream tasks such as action classification, object recognition, action anticipation, and Video Question Answering by aligning the model with an LLM backbone. After pretraining, we can also freeze the video encoder and train a new action-conditioned predictor with a small amount of robot interaction data on top of the learned representations, and leverage this action-conditioned model, V-JEPA 2-AC, for downstream robot manipulation tasks using planning within a model predictive control loop.

> **译**：图 1：V-JEPA 2 概览。利用 100 万小时的互联网规模视频和 100 万张图像，我们使用视觉掩码去噪目标预训练了 V-JEPA 2 视频模型（Bardes et al., 2024；Assran et al., 2023），并通过将模型与 LLM 主干对齐，将其用于动作分类、物体识别、动作预期和视频问答等下游任务。预训练完成后，我们还可以冻结视频编码器，利用少量机器人交互数据在学到的表征之上训练一个新的动作条件预测器，并将该动作条件模型 V-JEPA 2-AC 用于模型预测控制循环内的规划，从而实现下游机器人操作任务。

Previous works have explored the development of predictive world models from interaction data consisting of state-action sequences, often also relying on explicit reward feedback from the environment to infer goals (Sutton and Barto, 1981; Fragkiadaki et al., 2015; Ha and Schmidhuber, 2018; Hafner et al., 2019b; Hansen et al., 2022). However, the limited availability of real-world interaction data constrains the scalability of these methods. To address this limitation, more recent works have leveraged both internet-scale video and interaction data towards training action-conditioned video generation models for robot control, but only demonstrate limited results in robot execution using model-based control (Hu et al., 2023; Yang et al., 2024b; Bruce et al., 2024; Agarwal et al., 2025). In particular, this line of research often emphasizes the evaluation of the faithfulness of the predictions and visual quality instead of planning capabilities, perhaps due to the computational cost of planning by generating video.

> **译**：以往的研究探讨了从包含状态-动作序列的交互数据中开发预测性世界模型，这些方法通常还依赖于来自环境的显式奖励反馈来推断目标（Sutton and Barto, 1981；Fragkiadaki et al., 2015；Ha and Schmidhuber, 2018；Hafner et al., 2019b；Hansen et al., 2022）。然而，真实世界交互数据的稀缺性限制了这些方法的可扩展性。为了克服这一局限性，近期的一些研究利用互联网规模的视频和交互数据来训练用于机器人控制的动作条件视频生成模型，但仅在基于模型的机器人执行控制中展示了有限的结果（Hu et al., 2023；Yang et al., 2024b；Bruce et al., 2024；Agarwal et al., 2025）。特别是，这一研究方向往往强调评估预测的保真度和视觉质量，而不是规划能力，这可能是由于通过生成视频进行规划的计算成本高昂。

In this work, we build upon the self-supervised hypothesis as a means to learn world models that capture background knowledge of the world largely from observation. Specifically, we leverage the joint-embedding predictive architecture (JEPA) (LeCun, 2022), which learns by making predictions in a learned representation space. In contrast to approaches that focus on learning entirely from interaction data, self-supervised learning enables us to make use of internet-scale video — depicting sequences of states without direct observations of the actions — to learn to both represent video observations and learn a predictive model for world dynamics in this learned representation space. Furthermore, in contrast to approaches based on video generation, the JEPA approach focuses on learning representations for predictable aspects of a scene (e.g., the trajectory of an object in motion) while ignoring unpredictable details that generative objectives emphasize, since they make pixel-level predictions (e.g., the precise location of each blade of grass in a field, or each leaf on a tree). By scaling JEPA pretraining, we demonstrate that it yields video representations with state-of-the-art understanding and prediction capabilities, and that such representations can be leveraged as a basis for action-conditioned predictive models and enable zero-shot planning.

> **译**：在这项工作中，我们基于自监督假设来学习能够主要通过观察捕捉世界背景知识的世界模型。具体而言，我们利用了联合嵌入预测架构（JEPA）（LeCun, 2022），该架构通过在学到的表征空间中进行预测来进行学习。与侧重于完全从交互数据中学习的方法不同，自监督学习使我们能够利用互联网规模的视频（描绘了状态序列，但没有对动作的直接观察）来学习表征视频观测，并在这一学到的表征空间中学习用于世界动态的预测模型。此外，与基于视频生成的方法不同，JEPA 方法侧重于学习场景中可预测方面的表征（例如运动中物体的轨迹），同时忽略生成目标所强调的不可预测细节，因为它们会进行像素级的预测（例如田野中每根草叶或树上每片叶子的精确位置）。通过扩展 JEPA 预训练，我们证明了它能够产生具备最先进理解和预测能力的视频表征，并且此类表征可以作为动作条件预测模型的基础并实现零样本规划。

Our approach, V-JEPA 2, utilizes a stage-wise training procedure, beginning with action-free pre-training on internet-scale video, followed by post-training with a small amount of interaction data (see Figure1). In the first stage, we use a mask-denoising feature prediction objective (Assran et al., 2023; Bardes et al., 2024), where the model predicts masked segments of a video in a learned representation space. We train the V-JEPA 2 encoder with up to 1 billion parameters and with more than 1 million hours of video. Our experiments confirm that scaling self-supervised video pretraining enhances the encoder’s ability to achieve visual understanding, including broad motion and appearance recognition capabilities, through probe-based evaluations and by aligning the encoder with a language model for video question-answering (Krojer et al., 2024; Pătrăucean et al., 2023; Liu et al., 2024c; Cai et al., 2024; Shangguan et al., 2024).

> **译**：我们的方法 V-JEPA 2 采用分阶段训练流程，首先在互联网规模的视频上进行无动作预训练，随后使用少量交互数据进行后训练（见图 1）。在第一阶段，我们使用掩码去噪特征预测目标（Assran 等人，2023 年；Bardes 等人，2024 年），即模型在学到的表示空间中预测视频的掩码片段。我们训练了参数规模高达 10 亿、视频时长超过 100 万小时的 V-JEPA 2 编码器。我们的实验通过基于探针（probe-based）的评估以及将编码器与用于视频问答的语言模型进行对齐，证实了扩展自监督视频预训练能够增强编码器实现视觉理解的能力，包括广泛的运动和外观识别能力（Krojer 等人，2024 年；Pătrăucean 等人，2024 年；Liu 等人，2024c；Cai 等人，2024 年；Shangguan 等人，2024 年）。

Following pretraining on internet-scale video, we train an action-conditioned world model, V-JEPA 2-AC, on a small set of interaction data using the representations learned in the first stage. Our action-conditioned world model is a 300M-parameter transformer network employing a block-causal attention mechanism, which autoregressively predicts the representation of the next video frame conditioned on an action and previous states. With as little as 62 hours of unlabeled interaction data from the Droid dataset (Khazatsky et al., 2024), we demonstrate the feasibility of training a latent world model that, given sub-goals, can be leveraged to plan actions on a Franka robot arm and perform prehensile manipulation tasks from a monocular RGB camera zero-shot in a new environment.

> **译**：在完成互联网规模视频的预训练后，我们利用第一阶段学到的表示，在少量交互数据集上训练了一个条件动作世界模型 V-JEPA 2-AC。我们的条件动作世界模型是一个拥有 3.03 亿参数的 Transformer 网络，采用块因果注意力机制（block-causal attention mechanism），能够根据动作和先前的状态自回归地预测下一帧视频的表示。借助来自 Droid 数据集的仅 62 小时无标注交互数据（Khazatsky 等人，2024 年），我们证明了训练潜在世界模型的可行性：给定子目标时，该模型可用于在新的环境中零样本（zero-shot）规划机械臂动作，并使用单目 RGB 相机执行抓取操作任务。

To summarize, we show that joint-embedding predictive architectures learning from videos can be used to build a world model that enables understanding the physical world, predicting future states, and effectively planning in new situations; this is achieved by leveraging internet-scale video and a small amount of interaction data. Specifically:

> **译**：综上所述，我们表明：通过利用互联网规模的视频和少量的交互数据，可以构建基于视频学习的联合嵌入预测架构（joint-embedding predictive architectures），从而建立一个能够理解物理世界、预测未来状态并在新情境下进行有效规划的世界模型。具体而言：

- •

Understanding — Probe-based Classification: Scaling self-supervised video pretraining results in video representations applicable to many tasks. V-JEPA 2 excels at encoding fine-grained motion information, achieving strong performance on tasks requiring motion understanding, such as Something-Something v2, with 77.377.3 top-1 accuracy using an attentive probe.

> **译**：理解——基于探针的分类：扩展自监督视频预训练可产出适用于许多任务的视频表示。V-JEPA 2 在编码细粒度运动信息方面表现卓越，在使用注意力探针（attentive probe）进行诸如 Something-Something v2 等需要运动理解的任务上取得了 77.3% 的 Top-1 准确率，展现出强劲的性能。

- •

Understanding — Video Question-Answering: V-JEPA 2 encoder can be used to train a multi-modal large language model, to tackle video-question answering tasks. We observe state-of-the-art performance on 8B language model class on multiple benchmarks that require physical world understanding and temporal reasoning, such as MVP (44.544.5 paired accuracy), PerceptionTest (84.084.0 test set accuracy), TempCompass (76.976.9 multi-choice accuracy), TemporalBench (36.736.7 multi-binary short-QA accuracy) and TOMATO (40.340.3 accuracy). In particular, we show that a video encoder pre-trained without language supervision can be aligned with a language model and achieve state-of-the-art performance, contrary to conventional wisdom (Yuan et al., 2025; Wang et al., 2024b).

> **译**：理解——视频问答：V-JEPA 2 编码器可用于训练多模态大语言模型，以处理视频问答任务。我们在多个需要物理世界理解和时间推理的基准测试中，观察到了 8B 语言模型级别下的 SOTA（最先进）性能，例如 MVP（44.5% 配对准确率）、PerceptionTest（84.0% 测试集准确率）、TempCompass（76.9% 多选准确率）、TemporalBench（36.7% 多二元短问答准确率）以及 TOMATO（40.3% 准确率）。特别是，我们表明：与传统观念（Yuan 等人，2025 年；Wang 等人，2024b）相反，一个在没有语言监督下预训练的视频编码器可以与语言模型进行对齐，并实现最先进的性能。

- •

Prediction: Large-scale self-supervised video pretraining enhances prediction capabilities. V-JEPA 2 achieves state-of-the-art performance on the Epic-Kitchens-100 human-action anticipation task using an attentive probe, with 39.739.7 recall-at-5, which is a 4444% relative improvement over the previous best model.

> **译**：预测：大规模自监督视频预训练增强了预测能力。V-JEPA 2 在使用注意力探针的 Epic-Kitchens-100 人类动作预期任务上达到了最先进的性能，Recall-@5 为 39.7%，相比此前的最佳模型实现了 44% 的相对提升。

- •

Planning: We demonstrate that V-JEPA 2-AC, obtained by post-training V-JEPA 2 with only 6262 hours of unlabeled robot manipulation data from the popular Droid dataset, can be deployed in new environments to solve prehensile manipulation tasks using planning with given subgoals. Without training on any additional data from robots in our labs, and without any task-specific training or reward, the model successfully handles prehensile manipulation tasks, such as Grasp and Pick-and-Place with novel objects and in new environments.

> **译**：规划：我们证明，通过使用来自广受欢迎的 Droid 数据集的仅 62 小时无标注机器人操作数据对 V-JEPA 2 进行后训练所得到的 V-JEPA 2-AC，可以部署在新的环境中，通过给定子目标的规划来解决抓取操作任务。在未对实验室中的任何附加机器人数据进行训练、且没有任何特定任务训练或奖励的情况下，该模型成功处理了抓取和放置（Pick-and-Place）等抓取操作任务，并能够应对新物体和新环境。

The remainder of this paper is organized as follows. Section2 describes the V-JEPA 2 pretraining procedure, including the key ingredients enabling scaling beyond the original V-JEPA recipe of Bardes et al. (2024). Section3 then introduces our approach to training a task-agnostic action-conditioned world model, V-JEPA 2-AC, leveraging the pretrained V-JEPA 2 model. Section4 demonstrates using V-JEPA 2-AC for robot control via model-based planning. Because V-JEPA 2-AC models world dynamics in a learned representation space, its capabilities fundamentally depend on the information captured in the V-JEPA 2 representation space, and so we further explore the performance of V-JEPA 2 for video understanding in Section5 and prediction tasks in Section6. Finally, in Section7 we show that V-JEPA 2 can be aligned with a language model for video question answering. Section8 discusses related work, and we conclude in Section9.

> **译**：本文其余部分的结构安排如下。第 2 节描述了 V-JEPA 2 的预训练流程，包括促使模型扩展超出 Bardes 等人（2024 年）原始 V-JEPA 配方的关键要素。随后，第 3 节介绍了利用预训练好的 V-JEPA 2 模型训练任务无关的条件动作世界模型 V-JEPA 2-AC 的方法。第 4 节展示了如何通过基于模型的规划，利用 V-JEPA 2-AC 进行机器人控制。由于 V-JEPA 2-AC 在学到的表示空间中对世界动态进行建模，其能力从根本上取决于 V-JEPA 2 表示空间中所捕获的信息，因此我们在第 5 节和第 6 节中进一步探讨了 V-JEPA 2 在视频理解和预测任务中的性能。最后，在第 7 节中，我们展示了 V-JEPA 2 可以与用于视频问答的语言模型进行对齐。第 8 节讨论了相关工作，我们在第 9 节得出结论。

Figure 2: Multistage training.(Left) We first pretrain the V-JEPA 2 video encoder on internet-scale image and video data using a visual mask denoising objective (Bardes et al., 2024; Assran et al., 2023). A video clip is patchified into a sequence of tokens and a mask is applied by dropping a subset of the tokens. The encoder then processes the masked video sequence and outputs an embedding vector for each input token. Next, the outputs of the encoder are concatenated with a set of learnable mask tokens that specify the position of the masked patches, and subsequently processed by the predictor. The outputs of the predictor are then regressed to the prediction targets using an L1 loss. The prediction targets are computed by an ema-encoder, the weights of which are defined as an exponential moving average of the encoder weights. (Right) After pretraining, we freeze the video encoder and learn a new action-conditioned predictor, V-JEPA 2-AC, on top of the learned representation. We leverage an autoregressive feature prediction objective that involves predicting the representations of future video frames conditioned on past video frames, actions, and end-effector states. Our action-conditioned predictor uses a block-causal attention pattern such that each patch feature at a given time step can attend to the patch features, actions, and end-effector states from current and previous time steps.

> **译**：图 2：多阶段训练。（左图）我们首先使用视觉掩码去噪目标，在互联网规模的图像和视频数据上预训练 V-JEPA 2 视频编码器（Bardes 等人，2024 年；Assran 等人，2023 年）。视频剪辑被切块（patchified）为一串标记（tokens），并通过丢弃一部分标记来应用掩码。然后，编码器处理被掩码的视频序列，并为每个输入标记输出一个嵌入向量。接着，编码器的输出与一组可学习的掩码标记（用于指定掩码补丁的位置）进行拼接，随后由预测器进行处理。然后，预测器的输出使用 L1 损失回归到预测目标。预测目标由指数移动平均编码器（ema-encoder）计算得出，其权重定义为编码器权重的指数移动平均值。（右图）预训练结束后，我们冻结视频编码器，并在学到的表示之上训练一个新的条件动作预测器 V-JEPA 2-AC。我们利用自回归特征预测目标，该目标涉及根据过去的视频帧、动作和末端执行器状态来预测未来视频帧的表示。我们的条件动作预测器使用块因果注意力模式，使得给定时间步的每个补丁特征都可以关注当前及之前时间步的补丁特征、动作以及末端执行器状态。

## 2 V-JEPA 2: Scaling Self-Supervised Video Pretraining

We pretrain V-JEPA 2 on a visual dataset that includes over 1 million hours of video. The self-supervised training task is based on mask denoising in representation space and builds upon the V-JEPA framework (Bardes et al., 2024). In this paper, we extend the V-JEPA framework by exploring larger-scale models, increasing the size of the pretraining data, and introducing a spatial and temporal progressive resolution training strategy that enables us to efficiently pretrain models beyond short 16-frame video clips.

> **译**：我们在包含超过 100 万小时视频的视觉数据集上预训练 V-JEPA 2。自监督训练任务基于表示空间中的掩码去噪，并构建于 V-JEPA 框架（Bardes 等人，2024 年）基础之上。在本文中，我们通过探索更大规模的模型、增加预训练数据的大小，以及引入空间和时间渐进分辨率训练策略，扩展了 V-JEPA 框架，使我们能够高效地预训练超出短 16 帧视频剪辑的模型。

### 2.1 Methodology

Mask-Denoising in Representation Space.

> **译**：表示空间中的掩码去噪。

The V-JEPA objective aims to predict the learned representation of a video yy from a view xx of that video that has been masked, i.e., from which patches have been randomly dropped (Figure2, left). The task meta-architecture consists of an encoder, Eθ​(⋅)E_{\theta}(\cdot), which extracts video representations, and a predictor, Pϕ​(⋅)P_{\phi}(\cdot), which predicts the representation of masked video parts. The encoder and predictor are trained simultaneously using the objective,

> **译**：V-JEPA 目标的旨在根据视频 \(y\) 的一个已被掩码（即随机丢弃了补丁）的视图 \(x\)，预测该视频的学习表示（图 2，左）。任务元架构由以下部分组成：提取视频表示的编码器 \(E_\theta(\cdot)\)，以及预测被掩码视频部分表示的预测器 \(P_\phi(\cdot)\)。编码器和预测器使用该目标函数同时进行训练。

 |  | minimizeθ,ϕ,Δy∥Pϕ​(Δy,Eθ​(x))−sg​(Eθ¯​(y))∥1,\text{minimize}_{\theta,\phi,\Delta_{y}}\quad\lVert P_{\phi}(\Delta_{y},E_{\theta}(x))-\text{sg}(E_{\overline{\theta}}(y))\rVert_{1}, |  | (1)

where Δy\Delta_{y} is a learnable mask token that indicates the locations of the dropped patches. The loss uses a stop-gradient operation, sg​(⋅)\text{sg}(\cdot), and an exponential moving average, θ¯\overline{\theta}, of the weights θ\theta of the encoder network to prevent representation collapse. The loss is applied only to the predictions of the masked patches.

> **译**：其中 \(\Delta_y\) 是一个可学习的掩码标记（mask token），用于指示被丢弃图块（patch）的位置。该损失函数使用了梯度停止操作 \(\text{sg}(\cdot)\) 以及编码器网络权重 \(\theta\) 的指数移动平均 \(\bar{\theta}\)，以防止表征崩塌。该损失仅应用于被掩码图块的预测。

Architecture.

> **译**：架构。

The encoder, Eθ​(⋅)E_{\theta}(\cdot), and predictor, Pϕ​(⋅)P_{\phi}(\cdot), are each parameterized as a vision transformer (Dosovitskiy et al., 2020) (or ViT). To encode relative position information in the vision transformer, we leverage RoPE (Rotary Position Embedding) instead of the absolute sincos position embedding used in Bardes et al. (2024). We use a 3D extension of traditional 1D-RoPE (Su et al., 2024) by partitioning the feature dimension into three approximately equal segments (for the temporal, height, and width axes) and applying the 1D rotations separately to the segment for each axis. We found that using 3D-RoPE instead of absolute sincos position embeddings (Vaswani et al., 2017) helps stabilize training for the largest models. To process a video with our transformer encoder, we first patchify it as a sequence of tubelets of size 2×16×162\times 16\times 16 (T×H×WT\times H\times W) and employ the same multiblock masking strategy as in Bardes et al. (2024).

> **译**：编码器 \(E_{\theta}(\cdot)\) 和预测器 \(P_{\phi}(\cdot)\) 均采用视觉 Transformer (Dosovitskiy 等人，2020)（即 ViT）进行参数化。为了在视觉 Transformer 中编码相对位置信息，我们利用了 RoPE（旋转位置嵌入），而不是 Bardes 等人 (2024) 中使用的绝对 sincos 位置嵌入。我们通过将特征维度划分为三个近似相等的段（分别对应时间轴、高度轴和宽度轴），并将 1D 旋转分别应用于每个轴的段，从而采用了传统 1D-RoPE (Su 等人，2024) 的 3D 扩展。我们发现，使用 3D-RoPE 代替绝对 sincos 位置嵌入 (Vaswani 等人，2017) 有助于稳定最大模型的训练。为了用我们的 Transformer 编码器处理视频，我们首先将其切块（patchify）为大小为 \(2\times 16\times 16\)（\(T\times H\times W\)）的管状块（tubelets）序列，并采用与 Bardes 等人 (2024) 相同的多块掩码策略。

Key Scaling Ingredients.

> **译**：关键缩放要素。

In this section we introduce and study four additional key ingredients which enable scaling the V-JEPA pre-training principle to obtain our V-JEPA 2 model.

> **译**：在本节中，我们介绍并研究了另外四个关键要素，它们使得将 V-JEPA 预训练原理进行缩放以获得我们的 V-JEPA 2 模型成为可能。

- 1.

Data scaling: We increase the dataset size from 2 million to 22 million videos by leveraging and curating additional data sources.

> **译**：数据缩放：通过利用和精选额外的数据源，我们将数据集规模从 200 万个视频增加到 2200 万个视频。

- 2.

Model scaling: We scale the encoder architecture from 300 million to over 1 billion parameters, going from a ViT-L to a ViT-g (Zhai et al., 2022).

> **译**：模型缩放：我们将编码器架构从 3. 亿参数扩展到超过 10 亿参数，从 ViT-L 升级到 ViT-g (Zhai 等人，2022)。

- 3.

Longer training: Adopting a warmup-constant-decay learning rate schedule simplifies hyperparameter tuning and enables us to extend training from 90 thousand up to 252 thousand iterations, effectively leveraging the additional data.

> **译**：更长的训练：采用“预热-常数-衰减”的学习率调度简化了超参数调优，并使我们能够将训练从 9. 万次迭代延长至 25.2 万次迭代，从而有效地利用了额外的数据。

- 4.

Higher resolution: We leverage the warmup-constant-decay schedule to efficiently scale to higher resolution video and longer video clips by training on shorter, lower-resolution clips during the warmup and constant phases, and then increasing resolution and/or clip-length during the final decay phase.

> **译**：更高分辨率：我们利用“预热-常数-衰减”调度，通过在预热和常数阶段使用较短、较低分辨率的剪辑，然后在最后的衰减阶段提高分辨率和/或剪辑长度，从而高效地扩展到更高分辨率的视频和更长的视频剪辑。

The remainder of this section describes each of these ingredients in further detail and also quantifies the impact of each ingredient using the evaluation protocol described next.

> **译**：本节的其余部分将更详细地描述这些要素中的每一个，并使用接下来描述的评估协议量化每个要素的影响。

Figure 3: Scaling Ingredients. The effects of scaling interventions on average accuracy across 6 image and video classification tasks (SSv2, Diving-48, Jester, Kinetics, COIN, ImageNet) using a ViT-L/16 model as baseline. Evaluation Protocol.

> **译**：图 3：缩放要素。以 ViT-L/16 模型为基准，展示缩放干预对 6 个图像和视频分类任务（SSv2、Diving-48、Jester、Kinetics、COIN、ImageNet）平均准确率的影响。评估协议。

Our goal with model pretraining is to infuse general visual understanding into our encoder. We therefore evaluate our model and data design choices by assessing the quality of the model’s learned representation on a set of six motion and appearance classification tasks: Something-Something v2 (Goyal et al., 2017), Diving-48 (Li et al., 2018), Jester (Materzynska et al., 2019), Kinetics (Kay et al., 2017), COIN (Tang et al., 2019), and ImageNet (Deng et al., 2009). We use a frozen evaluation protocol: we freeze the encoder weights and train a task-specific 4-layers attentive probe on its representation to output a predicted class. In this section, we focus mainly on the average accuracy across the six understanding tasks. Refer to Section5 for additional details about the tasks, evaluation protocol, and results.

> **译**：我们进行模型预训练的目标是将通用的视觉理解注入到我们的编码器中。因此，我们通过评估模型在六个运动和外观分类任务上的学习表征质量，来评估我们的模型和数据设计选择：Something-Something v2 (Goyal 等人，2017)、Diving-48 (Li 等人，2018)、Jester (Materzynska 等人，2019)、Kinetics (Kay 等人，2017)、COIN (Tang 等人，2019) 以及 ImageNet (Deng 等人，2009)。我们使用冻结的评估协议：冻结编码器权重，在其表征上训练一个特定任务的 4 层注意力探测器（attentive probe）以输出预测类别。在本节中，我们主要关注六个理解任务的平均准确率。有关任务、评估协议和结果的更多详细信息，请参阅第 5 节。

### 2.2 Scaling Self-Supervised Video Learning

We first present a summary of the key findings of our scaling analysis, where we investigate the impact of the four key ingredients on downstream task average performance. Figure3 illustrates the effects of these scaling interventions on average accuracy across 6 classification tasks, using a ViT-L/16 model pretrained on 2 million videos with the V-JEPA objective as our baseline. Increasing the dataset from 2 million to 22 million videos (VM22M) yields a 1.0-point improvement. Scaling the model from 300 million to 1 billion parameters (ViT-g/16) provides an additional 1.5-point gain. Extending training from 90K to 252K iterations contributes another 0.8-point improvement. Finally, enhancing both spatial resolution (256→384256\rightarrow 384) and temporal duration (16→6416\rightarrow 64 frames), during both pretraining and evaluation, boosts performance to 88.2%, representing a cumulative 4.0-point improvement over the ViT-L/16 baseline. Each individual change provides a positive impact, confirming the potential of scaling in video self-supervised learning (SSL).

> **译**：我们首先总结了缩放分析的关键发现，在此分析中我们调查了四个关键要素对下游任务平均性能的影响。图 3 展示了这些缩放干预对 6 个分类任务平均准确率的影响，其中以在 200 万个视频上使用 V-JEPA 目标预训练的 ViT-L/16 模型作为基准。将数据集从 200 万扩大到 2200 万个视频（VM22M）带来了 1.0 个百分点的提升。将模型从 3. 亿参数扩展到 10 亿参数（ViT-g/16）带来了额外的 1.5 个百分点增益。将训练从 90K 次迭代延长至 252K 次迭代又贡献了 0.8 个百分点的提升。最后，在预训练和评估过程中同时提高空间分辨率（\(256\to 384\））和时间持续时间（\(16\to 64\) 帧），将性能提升至 88.2%，与 ViT-L/16 基准相比累计提升了 4.0 个百分点。每一项单独的改动都带来了积极的影响，证实了缩放在视频自监督学习 (SSL) 中的潜力。

### 2.3 Pretraining Dataset

Next, we describe the sources of videos and images that make up our pretraining dataset, and our approach to curating the dataset.

> **译**：接下来，我们描述构成我们预训练数据集的视频和图像来源，以及我们精选数据集的方法。

Table 1: VideoMix22M (VM22M) Pretraining Dataset. To build our observation pretraining dataset, we combined four different video sources and one image dataset. We use a source-specific sampling probability during training and apply retrieval-based curation on YT1B to reduce noisy content (e.g., cartoon- or clipart-style).

> **译**：表 1：VideoMix22M (VM22M) 预训练数据集。为了构建我们的观察预训练数据集，我们结合了四个不同的视频源和一个图像数据集。我们在训练期间使用特定来源的采样概率，并对 YT1B 应用基于检索的精选，以减少噪声内容（例如卡通或剪贴画风格）。

 | Source | Samples | Type | Total Hours | Apply Curation | Weight

 | SSv2 (Goyal et al., 2017) | 168K | EgoVideo | 168 | No | 0.056

 | Kinetics (Carreira et al., 2019) | 733K | ExoVideo | 614 | No | 0.188

 | Howto100M (Miech et al., 2019) | 1.1M | ExoVideo | 134K | No | 0.318

 | YT-Temporal-1B (Zellers et al., 2022) | 19M | ExoVideo | 1.6M | Yes | 0.188

 | ImageNet (Deng et al., 2009) | 1M | Images | n/a | No | 0.250

Scaling Dataset Size.

> **译**：缩放数据集规模。

We construct a large-scale video dataset by combining publicly available data sources. Using publicly-available sources in this work enables other researchers to reproduce these results. The overall dataset includes ego-centric videos from the Something-Something v2 dataset (SSv2) introduced in Goyal et al. (2017), exo-centric action videos from the Kinetics 400, 600, and 700 datasets (Kay et al., 2017; Carreira et al., 2018; Carreira et al., 2019), YouTube tutorial videos from HowTo100M (Miech et al., 2019), and general YouTube videos from YT-Temporal-1B (Zellers et al., 2022), which we refer to as YT1B. We also include images from the ImageNet dataset (Deng et al., 2009) to increase the visual coverage of the pretraining data. To enable joint image and video pretraining, we duplicate an image temporally and treat it as a 16-frame video where all frames are identical. During training, we sample from each data source with a weighting coefficient that we determined empirically via manual tuning. The resulting dataset, which we refer to as VideoMix22M (or VM22M), consists of 22 million samples. Table1 lists these data sources and their weights.

> **译**：我们通过结合公开可用数据源构建了一个大规模视频数据集。在工作中使用公开可用源使其他研究人员能够复现这些结果。整个数据集包括来自 Goyal 等人 (2017) 引入的 Something-Something v2 数据集 (SSv2) 的自我中心视频，来自 Kinetics 400、600 和 700 数据集 (Kay 等人，2017；Carreira 等人，2018；Carreira 等人，2019) 的外视角动作视频，来自 HowTo100M (Miech 等人，2019) 的 YouTube 教程视频，以及来自 YT-Temporal-1B (Zellers 等人，2022) 的通用 YouTube 视频（我们将其简称为 YT1B）。我们还包括来自 ImageNet 数据集 (Deng 等人，2009) 的图像，以增加预训练数据的视觉覆盖范围。为了实现联合图像和视频预训练，我们将图像在时间上复制，并将其视为所有帧都相同的 16 帧视频。在训练期间，我们以通过人工调优经验确定的权重系数从每个数据源进行采样。由此产生的数据集（我们称之为 VideoMix22M 或 VM22M）包含 2200 万个样本。表 1 列出了这些数据源及其权重。

Figure4 (Left) compares the performance of a ViT-L/16 pretrained on VM22M with a similar model trained on the smaller (2 million) VideoMix2M dataset from Bardes et al. (2024). Training on VM22M leads to a +1+1 point improvement on average performance on visual understanding tasks, compared to VM2M. Performance improvement is more prominent on appearance-based tasks such as Kinetics-400, COIN, and ImageNet, showing the importance of increasing visual coverage for those tasks.

> **译**：图 4（左）将基于 VM22M 预训练的 ViT-L/16 的性能与 Bardes 等人 (2024) 在较小（200 万）VideoMix2M 数据集上训练的类似模型进行了比较。与 VM2M 相比，在 VM22M 上进行训练使视觉理解任务的平均性能提升了 +1 个百分点。这种性能提升在 Kinetics-400、COIN 和 ImageNet 等基于外观的任务上更为显著，这表明了增加这些任务的视觉覆盖范围的重要性。

Figure 4: Data Scaling & Curation. We train and compare models on different data-mixes. Models are ViT-L/16 trained for 90K iterations using a cosine learning schedule following Bardes et al. (2024). (Left) We compare the performance of a ViT-L/16 model pretrained on the VM2M dataset and our VM22M dataset. Training on the VM22M dataset leads to a +1+1 point improvement in average performance. Performance improvement is more pronounced on appearance-based tasks such as Kinetics-400, COIN, and ImageNet (Right) We compare the performance of a ViT-L/16 model pretrained on YT1B and a model pretrained on our Curated-YT1B dataset, which leverages our cluster-based curation. Training on the curated dataset leads to a +1.4+1.4 point improvement on average performances, showing the effectiveness of data-curation.Data Curation.

> **译**：图 4：数据缩放与精选。我们在不同的数据混合上训练并对比模型。模型是遵循 Bardes 等人 (2024) 使用余弦学习调度训练 90K 次迭代的 ViT-L/16。（左）我们对比了在 VM2M 数据集和我们的 VM22M 数据集上预训练的 ViT-L/16 模型的性能。在 VM22M 数据集上训练使平均性能提升了 +1 个百分点。性能提升在 Kinetics-400、COIN 和 ImageNet 等基于外观的任务上更为明显。（右）我们对比了在 YT1B 上预训练的 ViT-L/16 模型与在我们的 Curated-YT1B 数据集上预训练的模型（利用了基于聚类的精选）的性能。在精选数据集上训练使平均性能提升了 +1.4 个百分点，展示了数据精选的有效性。数据精选。

YT1B is a large video dataset, consisting of 1.4 million video-hours, with no curation and minimal filtering compared to smaller video datasets (like Kinetics and Something-Something v2). Because uncurated and unbalanced data can hinder model performance (Assran et al., 2022; Oquab et al., 2023), we filter YT1B by adapting an existing retrieval-based curation pipeline to handle videos. Specifically, we extract scenes from YT1B videos, compute an embedding vector for each scene, and then use a cluster-based retrieval process (Oquab et al., 2023) to select video scenes according to a target distribution, which is composed of the Kinetics, Something-Something v2, COIN and EpicKitchen training datasets. We describe the details of the dataset construction procedure in SectionA.2. Similar to Oquab et al. (2023), we ensure that none of the videos from the target validation sets are contained in the initial, uncurated data pool.

> **译**：YT1B 是一个大型视频数据集，包含 140 万视频小时，与较小的视频数据集（如 Kinetics 和 Something-Something v2）相比，它未经精选且过滤极少。由于未经精选且不均衡的数据可能会阻碍模型性能（Assran 等人，2022 年；Oquab 等人，2023 年），我们通过调整现有的基于检索的精选流程来处理视频，从而对 YT1B 进行过滤。具体而言，我们从 YT1B 视频中提取场景，计算每个场景的嵌入向量，然后使用基于聚类的检索过程（Oquab 等人，2023 年）根据目标分布选择视频场景，该目标分布由 Kinetics、Something-Something v2、COIN 和 EpicKitchen 训练数据集组成。我们在附录 A.2 中详细描述了数据集构建过程的细节。与 Oquab 等人（2023 年）类似，我们确保初始未精选的数据池中不包含任何来自目标验证集的视频。

In Figure4 (Right), we compare the average performance on visual understanding evaluations between a ViT-L model pretrained on uncurated YT-1B data and a comparable model trained on our Curated-YT-1B dataset. Training with the curated dataset yields a +1.4+1.4 point average performance improvement over the uncurated baseline. Notably, the Curated-YT-1B-trained model achieves competitive performance relative to the full VM22M dataset at the ViT-L scale. However, larger-scale models benefit more from VM22M training (see SectionA.2), suggesting that combining Curated-YT-1B with other data sources enhances scalability.

> **译**：在图 4（右）中，我们对比了在未精选的 YT-1B 数据上预训练的 ViT-L 模型与在我们的 Curated-YT-1B 数据集上训练的可比模型在视觉理解评估上的平均性能。使用精选数据集训练比未精选基线带来了 +1.4 个百分点的平均性能提升。值得注意的是，在 ViT-g/ViT-L 规模下，经 Curated-YT-1B 训练的模型达到了与完整 VM22M 数据集相当的竞争性能。然而，规模更大的模型从 VM22M 训练中获益更多（见附录 A.2），这表明将 Curated-YT-1B 与其他数据源结合能够增强可扩展性。

### 2.4 Pretraining Recipe

Scaling Model Size.

> **译**：扩展模型规模。

To explore the scaling behavior of our model, we trained a family of encoder models with parameter counts ranging from 300 million (ViT-L) to 1 billion (ViT-g) parameters. All encoder architecture details are provided in Table12 in the appendix. Note that each encoder uses the same predictor architecture, similar to a ViT-small. We report the average performance of these encoders on visual understanding tasks in Figure5 (Left). Scaling the model size from 300 million (ViT-L) to 1 billion (ViT-g) parameters yields a +1.5+1.5 points average performance improvement. Both motion and appearance understanding tasks benefit from scaling, with SSv2 improving by +1.6+1.6 points and Kinetics by +1.5+1.5 points (cf.Table4). These results confirm that self-supervised video pretraining effectively leverages larger model capacities, up to the 1B-parameter ViT-g.

> **译**：为了探索模型的扩展行为，我们训练了一系列参数量从 3. 亿（ViT-L）到 10 亿（ViT-g）不等的编码器模型。所有编码器架构的详细信息均提供在附录的表 12 中。请注意，每个编码器都使用相同的预测器架构，类似于 ViT-small。我们在图 5（左）中报告了这些编码器在视觉理解任务上的平均性能。将模型规模从 3. 亿参数（ViT-L）扩展到 10 亿参数（ViT-g）带来了 +1.5 个百分点的平均性能提升。动作理解和外观理解任务均从扩展中受益，其中 SSv2 提升了 +1.6 个百分点，Kinetics 提升了 +1.5 个百分点（参见表 4）。这些结果证实，自监督视频预训练能够有效利用更大的模型容量，最高可达 10 亿参数的 ViT-g。

Figure 5: Model Scaling. We explore the impact of scaling model size and input video resolution. All models are trained on the VideoMix22M pretraining dataset. (Left) Average performance across six understanding tasks as a function of model scale. Models are trained with a constant learning rate until performance plateaus on downstream tasks. We then cool down the model using 64 frames at 256×256256\times 256 resolution and report post-cooldown performance. Scaling the model size from 300M to 1B parameters yields a +1.7+1.7 point average improvement. (Middle) Training times (GPU-days) for ViT-g on A100 GPUs when training videos at 384×384384\times 384 resolution with different numbers of frames per clip. We compare progressive resolution training (252K iterations at 16 frames / 256×256256\times 256 resolution, followed by 12K cooldown iterations at 384×384384\times 384 resolution) to the projected time for full-resolution training. Progressive training provides up to 8×\times speedup, significantly reducing the pretraining compute requirement. (Right) Effect of inscreasing video duration at cooldown on downstream performance for ViT-g. Even when only using 16-frame clips during inference/evaluation, increasing video duration during the cooldown phase of training improves average task performance by +0.7+0.7 points. Training Schedule.

> **译**：图 5：模型扩展。我们探索了扩展模型规模和输入视频分辨率的影响。所有模型均在 VideoMix22M 预training 数据集上进行训练。（左）六个理解任务的平均性能随模型规模的变化函数。模型使用恒定学习率进行训练，直到下游任务性能趋于平稳。随后我们使用 64 帧、\(256\times 256\) 分辨率对模型进行冷却，并报告冷却后的性能。将模型规模从 300M 扩展到 1B 参数可带来 +1.7 个百分点的平均提升。（中）在使用不同每剪辑帧数对 \(384\times 384\) 分辨率视频进行训练时，A100 GPU 上 ViT-g 的训练时间（GPU-天）。我们将渐进分辨率训练（在 16 帧 / \(256\times 256\) 分辨率下进行 252K 次迭代，随后在 \(384\times 384\) 分辨率下进行 12K 次冷却迭代）与全分辨率训练的预计时间进行了对比。渐进式训练可实现高达 8 倍的加速，显著降低了预训练计算需求。（右）冷却时增加视频时长对 ViT-g 下游性能的影响。即使在推理/评估时仅使用 16 帧剪辑，在训练的冷却阶段增加视频时长也能将平均任务性能提升 +0.7 个百分点。训练计划。

V-JEPA 2 model training employs a warmup-constant learning rate schedule followed by a cooldown phase (Zhai et al., 2022; Hägele et al., 2024). Similarly to Hägele et al. (2024), we found that this schedule performs comparably to a half-cosine schedule (Loshchilov and Hutter, 2016); it also makes exploring long training runs more cost-effective, since multiple cooldown runs can be started from different checkpoints of the constant phase. We simplified the recipe from Bardes et al. (2024) by maintaining fixed teacher EMA and weight decay coefficients instead of using ramp-up schedule, as these variations showed minimal impact on downstream understanding tasks. Figure3 shows that extending the training schedule from 90K to 252K iterations yields a +0.8 average performance improvement with ViT-g models, validating the benefits of extended training durations. This schedule also facilitates progressive training by incrementally increasing video resolution during the cooldown phase.

> **译**：V-JEPA 2 模型训练采用 warmup-constant（预热-常数）学习率调度，随后是冷却阶段（Zhai 等人，2022 年；Hägele 等人，2024 年）。与 Hägele 等人（2024 年）类似，我们发现该调度方案的性能与半余弦调度（Loshchilov 和 Hutter，2016 年）相当；它还使得探索长期训练运行更具成本效益，因为可以从常数阶段的不同检查点启动多个冷却运行。我们简化了 Bardes 等人（2024 年）的方案，保持固定的教师 EMA 和权重衰减系数，而不使用渐进式斜坡调度，因为这些变体对下游理解任务的影响微乎其微。图 3 显示，将训练计划从 90K 次迭代延长到 252K 次迭代，ViT-g 模型的平均性能提升了 +0.8，这验证了延长训练持续时间的好处。该计划还通过在冷却阶段逐步提高视频分辨率，促进了渐进式训练。

Efficient Progressive-Resolution Training.

> **译**：高效的渐进分辨率训练。

While most previous video encoders focus on short clips of 16 frames (roughly seconds) (Bardes et al., 2024; Wang et al., 2024b; Wang et al., 2023), we explore training with longer clips of up to 64 frames (16 seconds) at higher spatial resolutions. However, training time increases dramatically with longer durations and higher resolutions — training our ViT-g model on 64×384×38464\times 384\times 384 inputs would require roughly 6060 GPU-years (see Figure5, Middle). To reduce this, we adopt a progressive resolution strategy (Touvron et al., 2019; Oquab et al., 2023) that boosts training efficiency while maintaining downstream performance. Our training process begins with a warmup phase where we train on 16-frame, 256×256256\times 256-resolution videos with linear learning rate warmup over 12K iterations, followed by a main training phase with a constant learning rate for 228K iterations. Then, during the cooldown phase, we increase video duration and resolution while linearly decaying the learning rate over 12K iterations. Hence the additional computational overhead associated with training on longer-duration, higher-resolution videos is only incurred during the final cooldown phase. This approach enables efficient high-resolution training: as shown in Figure5 (Middle), we achieve an 8.4×8.4\times reduction in GPU time for a model that can ingest 64-frame, 384×384384\times 384 resolution inputs, compared to directly training such a model from scratch at full resolution throughout all phases of training. Furthermore, we still observe the benefits of a model that can process longer-duration and higher-resolution inputs as discussed next.

> **译**：虽然以往的大多数视频编码器专注于 16 帧（大约几秒钟）的短剪辑（Bardes 等人，2024 年；Wang 等人，2024b；Wang 等人，2023 年），但我们探索了在更高空间分辨率下训练长达 64 帧（16 秒）的较长剪辑。然而，随着持续时间和分辨率的增加，训练时间急剧增加——在 \(64\times 384\times 384\) 输入上训练我们的 ViT-g 模型大约需要 60 个 GPU 年（见图 5，中）。为了减少这一开销，我们采用了一种渐进分辨率策略（Touvron 等人，2019 年；Oquab 等人，2023 年），在保持下游性能的同时提高训练效率。我们的训练过程从预热阶段开始，在此期间我们在 16 帧、\(256\times 256\) 分辨率的视频上进行训练，并在 12K 次迭代中进行线性学习率预热，随后是使用恒定学习率进行 228K 次迭代的主训练阶段。然后，在冷却阶段，我们增加视频持续时间和分辨率，同时在 12K 次迭代中线性衰减学习率。因此，与长持续时间、高分辨率视频训练相关的额外计算开销仅在最后的冷却阶段产生。这种方法实现了高效的高分辨率训练：如图 5（中）所示，对于能够输入 64 帧、\(384\times 384\) 分辨率输入的模型，我们实现了 8.4 倍的 GPU 时间缩减，而无需在所有训练阶段直接从头开始以全分辨率训练这样一个模型。此外，正如接下来所讨论的，我们仍然观察到了能够处理更长持续时间和更高分辨率输入的模型所带来的好处。

Scaling temporal and spatial video resolution.

> **译**：扩展时间和空间视频分辨率。

Figure5 examines how input video resolution affects downstream task performance. When increasing clip duration from 16 to 64 frames during pretraining while maintaining a fixed 16-frame evaluation duration, we observe a +0.7+0.7 percentage point average performance improvement (Figure5, Right). Additionally, we see that increasing the video duration and resolution during evaluation leads to a significant improvement across the tasks (refer to Table4 and SectionA.4.2). These results demonstrate that video self-supervised pretraining benefits from increased temporal resolution during both training and evaluation. Although we experimented with scaling to even longer video clips (128 and 256 frames), we did not observe any further improvement beyond 64 frames on this set of understanding tasks.

> **译**：图 5 考察了输入视频分辨率如何影响下游任务性能。在预训练期间将剪辑持续时间从 16 帧增加到 64 帧，同时保持固定的 16 帧评估持续时间，我们观察到 +0.7 个百分点的平均性能提升（图 5，右）。此外，我们看到在评估期间增加视频持续时间和分辨率会导致跨任务的显式显著提升（请参阅表 4 和附录 A.4.2）。这些结果表明，视频自监督预训练受益于训练和评估期间增加的时间分辨率。尽管我们尝试了扩展到更长的视频剪辑（128 帧和 256 帧），但在这一系列理解任务中，我们没有观察到超出 64 帧的进一步提升。

## 3 V-JEPA 2-AC: Learning an Action-Conditioned World Model

After pre-training, the V-JEPA 2 model can make predictions about missing part in videos. However, these predictions do not directly take into account the causal effect of actions that an agent might take. In the next stage of training, described in this section, we focus on making the model useful for planning by leveraging a small amount of interaction data. To that end, we learn a frame-causal action-conditioned predictor on top of the frozen V-JEPA 2 video encoder (Figure2, right). We train our model on data from the Droid dataset (Khazatsky et al., 2024) consisting of data from experiments with a table-top Franka Panda robot arm collected through teleoperation. We refer to the resulting action-conditioned model as V-JEPA 2-AC, and in Section4 we show that V-JEPA 2-AC can be used within a model-predictive control planning loop to plan actions in new environments.

> **译**：预训练完成后，V-JEPA 2 模型可以对视频中缺失的部分进行预测。然而，这些预测并未直接考虑智能体可能采取的动作所产生的因果效应。在本节将要介绍的下一个训练阶段中，我们通过利用少量的交互数据，专注于使该模型可用于规划。为此，我们在冻结的 V-JEPA 2 视频编码器之上学习了一个帧因果、动作条件预测器（图 2，右侧）。我们在 Droid 数据集（Khazatsky 等人，2024 年）的数据上训练模型，该数据集包含通过遥操作收集的桌面级 Franka Panda 机械臂实验数据。我们将由此产生的动作条件模型称为 V-JEPA 2-AC，并且在第 4 节中，我们展示了 V-JEPA 2-AC 可以用在模型预测控制规划循环中，以在新的环境中规划动作。

### 3.1 Action-Conditioned World Model Training

Our goal is to take the V-JEPA 2 model after pre-training and obtain a latent world model that can be used for control of an embodied agentic system via closed-loop model-predictive control. To achieve this, we train V-JEPA 2-AC, an autoregressive model that predicts representations of future video observations conditioned on control actions and proprioceptive observations.

> **译**：我们的目标是获取预训练后的 V-JEPA 2 模型，并得到一个潜空间世界模型，该模型可用于通过闭环模型预测控制来控制具身智能体系统。为了实现这一点，我们训练了 V-JEPA 2-AC，这是一个自回归模型，它以控制动作和本体感觉观测为条件，预测未来视频观测的表征。

In this section we describe a concrete instantiation of this framework for a tabletop arm with a fixed exocentric camera, and where control actions correspond to end-effector commands. The model is trained using approximately 62 hours of unlabeled video from the raw Droid dataset, which consists of short videos, typically 3–4 seconds long, of a 7-DoF Franka Emika Panda arm equipped with a two-finger gripper. Here, unlabeled video refers to the fact that we do not use additional meta-data indicating any reward, what type of task was being performed in each demonstration, or whether the demonstration was successful or not in completing the task being attempted. Rather, we only use the raw video and end-effector state signals from the dataset (each video in the dataset is accompanied by meta-data indicating the end-effector state in each frame — three dimensions for position, three for orientation, and one for the gripper state).

> **译**：在本节中，我们描述了该框架在具有固定外参摄像机且控制动作对应于末端执行器指令的桌面机械臂上的具体实例化。该模型使用来自原始 Droid 数据集的约 62 小时无标注视频进行训练，这些视频通常为 3 到 4 秒长，拍摄的是配备两指夹爪的 7 自由度 Franka Emika Panda 机械臂。这里，无标注视频是指我们没有使用额外的元数据来指示任何奖励、每次演示中正在执行的任务类型，或者该演示在完成尝试任务时是否成功。相反，我们仅使用数据集中的原始视频和末端执行器状态信号（数据集中的每个视频都伴有指示每一帧中末端执行器状态的元数据——三个维度表示位置，三个维度表示方向，一个维度表示夹爪状态）。

Model inputs.

In each iteration of training we randomly sample a mini-batch of 4 second video clips from the Droid dataset, and, for simplicity, discard any videos shorter than 4 seconds, leaving us with a smaller subset of the dataset comprising under 62 hours of video. The video clips are sampled with resolution 256×256256\times 256 and a frame-rate of 4 frames-per-second (fps), yielding 16 frame clips denoted by (xk)k∈[16](x_{k})_{k\in[16]}, where each xkx_{k} represents a single video frame. The robot’s end-effector state in each observation is denoted by the sequence (sk)k∈[16](s_{k})_{k\in[16]}, where sks_{k} is a real-valued 7D vector defined relative to the base of the robot. The first three dimensions of sks_{k} encode the cartesian position of the end-effector, the next three dimensions encode its orientation in the form of extrinsic Euler angles, and the last dimension encodes the gripper state. We construct a sequence of actions (ak)k∈[15](a_{k})_{k\in[15]} by computing the change in end-effector state between adjacent frames. Specifically, each action aka_{k} is a real-valued 7-dimensional vector representing the change in end-effector state between frames kk and k+1k+1. We apply random-resize-crop augmentations to the sampled video clips with the aspect-ratio sampled in the range (0.75, 1.35).

> **译**：在训练的每次迭代中，我们从 Droid 数据集中随机采样一个包含 4 秒视频片段的小批量，为简单起见，丢弃任何短于 4 秒的视频，从而得到包含不到 62 小时视频的数据集的较小子集。视频片段以 \(256 \times 256\) 的分辨率和每秒 4 帧（fps）的帧率进行采样，产生由 \((x_k)_{k\in[16]}\) 表示的 16 帧片段，其中每个 \(x_k\) 代表单个视频帧。机器人在每个观测中的末端执行器状态用序列 \((s_k)_{k\in[16]}\) 表示，其中 \(s_k\) 是相对于机器人基座定义的实值 7 维向量。\(s_k\) 的前三个维度编码末端执行器的主体笛卡尔位置，接下来的三个维度以外部欧拉角的形式编码其方向，最后一个维度编码夹爪状态。我们通过计算相邻帧之间末端执行器状态的变化来构建动作序列 \((a_k)_{k\in[15]}\)。具体而言，每个动作 \(a_k\) 是一个实值 7 维向量，表示帧 \(k\) 与 \(k+1\) 之间末端执行器状态的变化。我们对采样的视频片段应用随机缩放裁剪（random-resize-crop）增强，其宽高比在 \((0.75, 1.35)\) 范围内采样。

Loss function.

> **译**：损失函数。

We use V-JEPA 2 encoder E⁡(⋅)E(\cdot) as an image encoder and encode each frame independently in a given clip to obtain a sequence of feature maps (zk)k∈[16](z_{k})_{k\in[16]}, where zk≔E⁡(xk)∈ℝH×W×Dz_{k}\coloneqq E(x_{k})\in\mathbb{R}^{H\times W\times D} with H×WH\times W denoting the spatial resolution of the feature map, and DD the embedding dimension. In practice, our feature maps are encoded using the ViT-g encoder and have the shape 16×16×140816\times 16\times 1408. Note that the encoder is kept frozen during this post-training phase. The sequence of feature maps, end-effector states, and actions are temporally interleaved as (ak,sk,zk)k∈[15](a_{k},s_{k},z_{k})_{k\in[15]} and processed with the transformer predictor network Pϕ​(⋅)P_{\phi}(\cdot) to obtain a sequence of next state representation predictions (z^k+1)k∈[15](\hat{z}_{k+1})_{k\in[15]}. The scalar-valued teacher-forcing loss function is finally computed as

> **译**：我们使用 V-JEPA 2 编码器 \(E(\cdot)\) 作为图像编码器，并独立编码给定片段中的每一帧，以获得特征图序列 \((z_k)_{k\in[16]}\)，其中 \(z_k \coloneqq E(x_k)\in\mathbb{R}^{H\times W\times D}\)，\(H\times W\) 表示特征图的空间分辨率，\(D\) 表示嵌入维度。在实践中，我们的特征图使用 ViT-g 编码器进行编码，形状为 \(16\times 16\times 1408\)。请注意，在这一后训练阶段中，编码器保持冻结状态。特征图序列、末端执行器状态和动作在时间上交织为 \((a_k,s_k,z_k)_{k\in[15]}\)，并由 Transformer 预测器网络 \(P_\phi(\cdot)\) 处理，以获得下一状态表征预测序列 \((\hat{z}_{k+1})_{k\in[15]}\)。标量值的教师强制（teacher-forcing）损失函数最终计算为

 |  | ℒteacher-forcing​(ϕ)≔1T​∑k=1T∥z^k+1−zk+1∥1=1T​∑k=1T‖Pϕ​((at,st,E⁡(xt))t≤k)−E⁡(xk+1)‖1,\mathcal{L}_{\text{teacher-forcing}}(\phi)\coloneqq\frac{1}{T}\sum^{T}_{k=1}\lVert\hat{z}_{k+1}-z_{k+1}\rVert_{1}=\frac{1}{T}\sum^{T}_{k=1}\left\lVert P_{\phi}\left(\left(a_{t},s_{t},E(x_{t})\right)_{t\leq k}\right)-E(x_{k+1})\right\rVert_{1}, |  | (2)

with T=15T=15. We also compute a two-step rollout loss to improve the model’s ability to perform autoregressive rollouts at inference time. For simplicity of exposition and with slight overloading of notation, let Pϕ(a^1:T;sk,zk)∈ℝH×W×DP_{\phi}(\hat{a}_{1:T};s_{k},z_{k})\in\mathbb{R}^{H\times W\times D} denote the final predicted state representation obtained by autoregressively running V-JEPA 2-AC with an action sequence (a^i)i∈[T](\hat{a}_{i})_{i\in[T]}, starting from (sks_{k}, zkz_{k}). We can now denote the rollout loss as:

> **译**：其中 \(T=15\)。我们还计算了两步展开（rollout）损失，以提高模型在推理时执行自回归展开的能力。为阐述简单起见并稍微重载符号，令 \(P_\phi(\hat{a}_{1:T};s_k,z_k)\in\mathbb{R}^{H\times W\times D}\) 表示从 \((s_k, z_k)\) 开始，通过使用动作序列 \((\hat{i})_{i\in[T]}\) 自回归运行 V-JEPA 2-AC 获得的最终预测状态表征。我们现在可以将展开损失表示为：

 |  | ℒrollout(ϕ)≔∥Pϕ(a1:T,s1,z1)−zT+1∥1.\mathcal{L}_{\text{rollout}}(\phi)\coloneqq\lVert P_{\phi}(a_{1:T},s_{1},z_{1})-z_{T+1}\rVert_{1}. |  | (3)

In practice we use T=2T=2 for computing the rollout loss, such that we only differentiate the predictor through one recurrent step.

> **译**：在实践中，我们使用 \(T=2\) 来计算展开损失，这样我们只需要通过一个循环步长对预测器进行求导。

The overall training objective is thus given by

> **译**：因此，整体训练目标给定为

 |  | L⁡(ϕ)≔ℒteacher-forcing​(ϕ)+ℒrollout​(ϕ),L(\phi)\coloneqq\mathcal{L}_{\text{teacher-forcing}}(\phi)+\mathcal{L}_{\text{rollout}}(\phi), |  | (4)

and is minimized with respect to the predictor weights ϕ\phi. For illustrative purposes, the training procedure is depicted in Figure6 with T=4T=4 for both the teacher forcing and rollout loss.

> **译**：并关于预测器权重 \(\phi\) 进行最小化。为了便于说明，图 6 中描绘了教师强制损失和展开损失均采用 \(T=4\) 的训练过程。

Figure 6: V-JEPA 2-AC training. V-JEPA 2-AC is trained in an autoregressive fashion, utilizing a teacher forcing loss and a rollout loss. (Left) In the teacher forcing loss, the predictor takes the encoding of the current frame representation as input and learns to predict the representation of the next timestep. (Right) The rollout loss involves feeding the predictor’s output back as input, allowing the model to be trained to predict several timesteps ahead. By optimizing the sum of these two losses, V-JEPA 2-AC enhances its ability to accurately forecast the future by reducing error accumulation during rollouts.Architecture.

> **译**：图 6：V-JEPA 2-AC 训练。V-JEPA 2-AC 以自回归方式进行训练，利用教师强制损失和展开损失。（左图）在教师强制损失中，预测器将当前帧表征的编码作为输入，并学习预测下一个时间步的表征。（右图）展开损失涉及将预测器的输出反馈回作为输入，使模型能够训练以预测未来几个时间步。通过优化这两个损失之和，V-JEPA 2-AC 通过减少展开过程中的误差累积，增强了其准确预测未来的能力。架构。

The predictor network Pϕ​(⋅)P_{\phi}(\cdot) is a ∼\sim300M parameter transformer network with 24-layers, 16 heads, 1024 hidden dimension, and GELU activations. The action, end-effector state, and flattened feature maps input to the predictor are processed with separate learnable affine transformations to map them to the hidden dimension of the predictor. Similarly, the outputs of the last attention block of the predictor go through a learnable affine transformation to map them back to the embedding dimension of the encoder. We use our 3D-RoPE implementation to represent the spatiotemporal position of each video patch in the flattened feature map, while only applying the temporal rotary positional embeddings to the action and pose tokens. We use a block-causal attention pattern in the predictor so that each patch feature at a given time step can attend to the action, end-effector state, and other patch features from the same timestep, as well as those from previous time steps.

> **译**：预测器网络 \(P_\phi(\cdot)\) 是一个包含约 3 亿参数的 Transformer 网络，具有 24 层、16 个注意力头、1024 隐层维度以及 GELU 激活函数。输入到预测器的动作、末端执行器状态和扁平化特征图通过单独的可学习仿射变换进行处理，将其映射到预测器的隐层维度。类似地，预测器最后一个注意力块的输出经过可学习仿射变换，将其映射回编码器的嵌入维度。我们使用我们的 3D-RoPE 实现来表示扁平化特征图中每个视频补丁（patch）的时空位置，同时仅将时间旋转位置嵌入应用于动作和姿态 Token。我们在预测器中使用块因果注意力模式，以便给定时间步的每个补丁特征可以关注来自同一时间步以及先前时间步的动作、末端执行器状态和其他补丁特征。

### 3.2 Inferring Actions by Planning

Energy minimization.

> **译**：能量最小化。

Given an image of the goal state, we leverage V-JEPA 2-AC for downstream tasks by planning. Specifically, at each time step, we plan an action sequence for a fixed time horizon by minimizing a goal-conditioned energy function. We then execute the first action, observe the new state, and repeat the process. Let sks_{k} denote the current end-effector state, and xkx_{k} and xgx_{g} denote the current observed frame and goal image, respectively, which are separately encoded with the video encoder to obtain the feature maps zkz_{k} and zgz_{g}. Given a planning horizon, TT, we optimize a sequence of robot actions, (ai⋆)i∈[T](a^{\star}_{i})_{i\in[T]}, by minimizing a goal-conditioned energy function,

> **译**：给定目标状态的图像，我们通过规划利用 V-JEPA 2-AC 来执行下游任务。具体来说，在每个时间步，我们通过最小化目标条件能量函数，为固定的时间视野（horizon）规划动作序列。然后我们执行第一个动作，观测新状态，并重复此过程。令 \(s_k\) 表示当前的末端执行器状态，\(x_k\) 和 \(x_g\) 分别表示当前观测到的帧和目标图像，它们分别用视频编码器进行编码以获得特征图 \(z_k\) 和 \(z_g\)。给定规划视野 \(T\)，我们通过最小化目标条件能量函数来优化机器人动作序列 \((a^\star_i)_{i\in[T]}\)，

 |  | ℰ(a^1:T;zk,sk,zg)≔∥P(a^1:T;sk,zk)−zg∥1,\mathcal{E}(\hat{a}_{1:T};\ z_{k},s_{k},z_{g})\coloneqq\lVert P(\hat{a}_{1:T};s_{k},z_{k})-z_{g}\rVert_{1}, |  | (5)

such that (ai⋆)i∈[T]≔argmina^1:Tℰ(a^1:T;zk,sk,zg)(a^{\star}_{i})_{i\in[T]}\coloneqq\text{argmin}_{\hat{a}_{1:T}}\ \mathcal{E}(\hat{a}_{1:T};\ z_{k},s_{k},z_{g}). As illustrated in Figure7, the model infers an action sequence (ai⋆)i∈[T](a^{\star}_{i})_{i\in[T]} by selecting a trajectory that minimizes the L1 distance between the world model’s imagined state representation TT steps into the future and its goal representation. In practice, we minimize (5) in each planning step using the Cross-Entropy Method (Rubinstein, 1997), and only execute the first action on the robot before re-planning, as in receding horizon control.

> **译**：通过使得 \((a^{\star}_{i})_{i\in[T]}\coloneqq\text{argmin}_{\hat{a}_{1:T}}\ \mathcal{E}(\hat{a}_{1:T};\ z_{k},s_{k},z_{g})\)。正如图 7 所示，模型通过选择能够最小化世界模型在未来 \(T\) 步的想象状态表示与目标表示之间 L1 距离的轨迹，来推断动作序列 \((a^{\star}_{i})_{i\in[T]}\)。在实践中，我们在每个规划步骤中使用交叉熵方法（Rubinstein, 1997）最小化式（5），并且在重新规划之前仅在机器人上执行第一个动作，类似于滚动时域控制（receding horizon control）。

## 4 Planning: Zero-shot Robot Control

In this section we demonstrate how V-JEPA 2-AC can be used to implement basic robot skills like reaching, grasping, and pick-and-place via model-predictive control. We focus on tasks with visual goal specification and show that V-JEPA 2-AC generalizes zero-shot to new environments.

> **译**：在本节中，我们展示了如何使用 V-JEPA 2-AC 通过模型预测控制来实现基本的机器人技能，如到达、抓取以及抓放。我们重点关注具有视觉目标规范的任务，并表明 V-JEPA 2-AC 可以零样本泛化到新环境中。

Figure 7: Planning. We plan an action sequence for a fixed time horizon TT by minimizing the L1 distance between the world model’s imagined state representation TT steps into the future and its goal representation. The L1 loss is optimized with respect to the actions (ak)k∈[T](a_{k})_{k\in[T]} using the cross-entropy method (Rubinstein, 1997). Specifically, in each planning step, we sample the action coordinates at each point in the planning horizon from a sequence of Gaussian distributions initialized with zero mean and unit variance. The population statistics of the top-k actions trajectories are used to update the mean and variance of the Gaussian distributions. This process is repeated for several iterations before finally returning the mean of the sequence of Gaussians as the selected action trajectory.

> **译**：图 7：规划。我们通过最小化世界模型在未来 \(T\) 步的想象状态表示与目标表示之间的 L1 距离，为一个固定的时间视界 \(T\) 规划动作序列。利用交叉熵方法（Rubinstein, 1997）针对动作 \((a_{k})_{k\in[T]}\) 优化 L1 损失。具体而言，在每个规划步骤中，我们从以零均值和单位方差初始化的正态分布序列中采样规划视界中各点的动作坐标。最高 \(k\) 个动作轨迹的总体统计量用于更新正态分布的均值和方差。该过程重复迭代多次，最后返回正态分布序列的均值作为选定的动作轨迹。

### 4.1 Experimental Setup

Baselines.

We compare the performance of V-JEPA 2-AC with two baselines, one vision-language-action model trained with behavior cloning, and one video generation-based world model.

> **译**：我们将 V-JEPA 2-AC 的性能与两个基线进行了比较：一个是基于行为克隆训练的视觉-语言-动作模型，另一个是基于视频生成的世界模型。

The first baseline is based on the Octo video-language-action model that allows for goal-image conditioning (Octo Model Team et al., 2024). We start from the open-source weights of the octo-base-1.5 version of the model, which is pretrained on the Open-X Embodiment dataset containing over 1M trajectories.111 In comparison, we train V-JEPA 2-AC on 23k trajectories from Droid, including successes and failures. We fine-tune the Octo model with behaviour cloning on the entire Droid dataset using hindsight relabeling (Andrychowicz et al., 2017; Ghosh et al., 2019) with image goals and end-effector states. In particular, we sample random segments of trajectories from the Droid dataset during training, and uniformly sample goal images up to 20 timesteps forward in the trajectory. We use the official open-source code for fine-tuning, including all standard Droid optimization hyperparameters, and leverage single side image view inputs at 256×256256\times 256 resolution, a context of two previous frames, and a horizon of 4 future actions.

> **译**：第一个基线基于支持目标图像条件输入的 Octo 视觉-语言-动作模型（Octo Model Team et al., 2024）。我们从该模型 octo-base-1.5 版本的开源权重开始，该版本在包含超过 100 万条轨迹的 Open-X Embodiment 数据集上进行预训练。相比之下，我们在包含 23k 条 Droid 轨迹（包括成功和失败）的数据集上训练 V-JEPA 2-AC。我们使用带有图像目标和末端执行器状态的事后重新标记技术（hindsight relabeling）（Andrychowicz et al., 2017; Ghosh et al., 2019），在整个 Droid 数据集上通过行为克隆对 Octo 模型进行微调。特别是在训练期间，我们从 Droid 数据集中随机采样轨迹片段，并在轨迹中均匀采样最多超前 20 个时间步的目标图像。我们使用官方开源代码进行微调，包括所有标准的 Droid 优化超参数，并利用 \(256\times 256\) 分辨率的单侧图像视角输入、两个先前帧的上下文以及未来 4 个动作的视界。

The second baseline we compare with is based on the Cosmos video generation model (Agarwal et al., 2025). We start with the open-source weights for the action-free Cosmos model (latent diffusion-7B with continuous tokenizer), which was trained on 20M hours of video, and we fine-tune the model on Droid using the officially-released action-conditioned fine-tuning code.222https://github.com/nvidia-cosmos/cosmos-predict1 To improve performance when training on Droid, we (i) lowered the learning rate to match that used in the video-conditioned Cosmos recipe, (ii) removed the dropout in the video conditioning to improve the training dynamics, and (iii) increased the noise level by a factor of e2e^{2}, as we observed that the model trained with a lower noise factor struggled to leverage the information in the conditioning frame. Although the Cosmos technical report (Agarwal et al., 2025) mentions using world models for planning or model-predictive control as a future application, to the best of our knowledge this is the first reported attempt using Cosmos models for robot control.

> **译**：我们与之比较的第二个基线基于 Cosmos 视频生成模型（Agarwal et al., 2025）。我们从无动作 Cosmos 模型（带有连续分词器的潜空间扩散 7B 模型）的开源权重开始，该模型曾在 200 万小时的视频上进行训练，并使用官方发布的动作条件微调代码在 Droid 上对模型进行微调。为了改进在 Droid 上训练时的性能，我们（i）降低了学习率以匹配视频条件 Cosmos 配方中使用的学习率，（ii）移除了视频条件输入中的 Dropout 以改善训练动态，以及（iii）将噪声水平提高了 \(e^{2}\) 倍，因为我们观察到以较低噪声因子训练的模型难以利用条件帧中的信息。尽管 Cosmos 技术报告（Agarwal et al., 2025）提到将世界模型用于规划或模型预测控制作为未来的应用，但据我们所知，这是首次报道尝试将 Cosmos 模型用于机器人控制。

Robot deployment.

> **译**：机器人部署。

All models are deployed zero-shot on Franka Emika Panda arms with RobotiQ grippers, located in two different labs, neither of which appears in the Droid dataset. Visual input is provided through an uncalibrated low-resolution monocular RGB camera. The robots use the same exact model weights and inference code, and similar low-level controllers based on operational space control. We use blocking control for both the V-JEPA 2-AC world model and Cosmos world model (i.e., the system waits for the last commanded action to be completed before sending a new action to the controller) and experiment with both blocking and non-blocking control for Octo, and report the best performance across the two options. When planning with V-JEPA 2-AC and Cosmos, we constrain each sampled action to the L1-Ball of radius 0.0750.075 centered at the origin, which corresponds to a maximum end-effector displacement of approximately 13 cm for each individual action, since large actions are relatively out-of-distribution for the models.

> **译**：所有模型均零样本部署在配备 RobotiQ 夹爪的 Franka Emika Panda 机械臂上，这些机械臂位于两个不同的实验室中，这两个实验室均未出现在 Droid 数据集中。视觉输入由未经标定的低分辨率单目 RGB 摄像头提供。这些机器人使用完全相同的模型权重和推理代码，以及基于操作空间控制的相似低级控制器。我们对 V-JEPA 2-AC 世界模型和 Cosmos 世界 model 均使用阻塞式控制（即系统等待上一个下达的动作完成后才向控制器发送新动作），并对 Octo 试验了阻塞式和非阻塞式两种控制，并报告了两种选项中的最佳性能。在使用 V-JEPA 2-AC 和 Cosmos 进行规划时，我们将每个采样动作约束在以原点为中心、半径为 \(0.075\) 的 L1 球体内，这对应于每个单独动作的最大末端执行器位移约为 13 厘米，因为对于这些模型而言，较大的动作相对超出分布范围。

Start Frame   Goal Frame

> **译**：起始帧 \(\qquad\) 目标帧

Start Frame   Goal Frame

> **译**：起始帧 \(\qquad\) 目标帧

Start Frame   Goal Frame

> **译**：起始帧 \(\qquad\) 目标帧

Figure 8: Single-Goal Reaching. Single-goal reaching involves moving the end-effector to a desired location in space based on a single goal image. This task measures for a basic understanding of actions as well as a 3D spatial understanding of the scene, including depth, from the monocular RGB camera. In each step, we use V-JEPA 2-AC to plan a sequence of actions by minimizing the L1 distance between the model’s imagined future state representations and its representation of the goal frame. The first action is then executed before re-planning in the next time step. During planning, we only sample individual actions in the L1-Ball of radius 0.0750.075 centered at the origin. Thus, the maximum achievable decrease in cartesian distance to the goal in a single step is 0.130.13 (∼\sim13 cm).

> **译**：图 8：单目标到达。单目标到达涉及基于单个目标图像将末端执行器移动到空间中的期望位置。该任务用于衡量对动作的基本理解以及对场景（包括来自单目 RGB 摄像机的深度信息）的 3D 空间理解。在每个步骤中，我们通过最小化模型预测的未来状态表示与其目标帧表示之间的 L1 距离，使用 V-JEPA 2-AC 来规划动作序列。然后，在下一个时间步重新规划之前，执行第一个动作。在规划期间，我们仅在以原点为中心、半径为 \(0.075\) 的 L1 球体内采样单个动作。因此，在单步中到目标的笛卡尔距离的最大可实现减小量为 \(0.13\)（\(\sim 13\) 厘米）。

### 4.2 Results

Single-goal reaching.

> **译**：单目标到达。

First, we evaluate on the task of single-goal reaching, which involves moving the end-effector to a desired location in space based on a single goal image. This task measures for a basic understanding of actions as well as a 3D spatial understanding of the scene (including depth) from the monocular RGB camera.

> **译**：首先，我们对单目标到达任务进行评估，该任务涉及基于单个目标图像将末端执行器移动到空间中的期望位置。该任务用于衡量对动作的基本理解以及对来自单目 RGB 摄像机的场景 3D 空间理解（包括深度）。

Figure8 shows the Euclidean distance between the end-effector and its goal position during robot execution for three different single-goal reaching tasks. In all cases, the model is able to move the end-effector within less than 4 cm of its goal position, and select actions that lead to a monotonic decrease in the error. This can be seen as a form of visual servoing (Hill, 1979), wherein visual feedback from a camera is used to control a robot’s motion. However, unlike classical approaches in visual servoing, V-JEPA 2-AC achieves this by training on unlabeled, real-world video data.

> **译**：图 8 展示了在机器人执行期间，针对三个不同单目标到达任务的末端执行器与目标位置之间的欧氏距离。在所有情况下，模型都能够将末端执行器移动到距离目标位置 4 厘米以内的范围内，并选择能够导致误差单调减小的动作。这可以看作是一种视觉伺服（visual servoing）（Hill, 1979）的形式，其中利用来自摄像机的视觉反馈来控制机器人的运动。然而，与视觉伺服中的经典方法不同，V-JEPA 2-AC 是通过对无标注的真实世界视频数据进行训练来实现这一点的。

In Figure9, we visualize the V-JEPA 2-AC energy landscape from equation (5) for the Δ​y\Delta y reaching task as a function of a single cartesian-control action, sweeping Δ​x\Delta x and Δ​y\Delta y while holding Δ​z=0\Delta z=0 fixed. The energy function achieves its minimum near the ground-truth action, providing further evidence that the model has learned to reasonably infer the effect of actions without requiring precision sensing. It is also interesting to observe that the energy landscape induced by V-JEPA 2-AC is relatively smooth and locally convex, which should facilitate planning.

> **译**：在图 9 中，我们针对 \(\Delta y\) 到达任务，可视化了式（5）中的 V-JEPA 2-AC 能量地形图，其作为单一笛卡尔控制动作的函数，在保持 \(\Delta z=0\) 不变的同时对 \(\Delta x\) 和 \(\Delta y\) 进行扫描。该能量函数在接近真实动作处达到最小值，这进一步证明了模型已经学会了在无需精密传感的情况下合理推断动作的影响。同样有趣的是，由 V-JEPA 2-AC 诱导的能量地形图相对平滑且局部凸起，这将有助于规划。

Figure 9: V-JEPA 2-AC Energy Landscape. Energy landscape for single-goal reaching task with respect to end-effector cartesian-control action (sweeping Δ​x\Delta x and Δ​y\Delta y while holding Δ​z=0\Delta z=0 fixed); ground truth action relating goal image to start frame is located at (Δ​x,Δ​y)=(0,−0.1)(\Delta x,\Delta y)=(0,-0.1). We see that the energy function achieves its minimum around (Δ​x,Δ​y)≈(0,−0.05)(\Delta x,\Delta y)\approx(0,-0.05), indicating that the model has learned to reasonably infer the effect of actions without requiring precision sensing.Prehensile manipulation.

> **译**：图 9：V-JEPA 2-AC 能量景观。针对单目标到达任务、关于末端执行器笛卡尔控制动作（在保持 \(\Delta z=0\) 不变的同时扫描 \(\Delta x\) 和 \(\Delta y\)）的能量景观；将目标图像与起始帧关联的真实动作位于 \((\Delta x, \Delta y) = (0, -0.1)\)。可以看出，能量函数在 \((\Delta x, \Delta y) \approx (0, -0.05)\) 附近达到最小值，这表明该模型在无需高精度传感的情况下，已经学会了合理推断动作的效果。抓取操作。

Next, we evaluate all models on more challenging prehensile object manipulation tasks, namely grasp, reach with object, and pick-and-place. Success rates are reported in Table2 and Table3, and averaged across 10 trials with various permutations to the task across trials (e.g., object location, starting pose, etc.). For the grasp and reach with object tasks the model is shown a single goal image. For the pick-and-place tasks we present two sub-goal images to the model in addition to the final goal. The first goal image shows the object being grasped, the second goal image shows the object in the vicinity of the goal position. The model first optimizes actions with respect to the first sub-goal for 4 time-steps before automatically switching to the second sub-goal for the next 10 time-steps, and finally the third goal for the last 4 time-steps. Examples of robot execution for the pick-and-place task are shown in Figure10. Start and goal frames for all individual tasks in Lab 1 are shown in SectionB.2. The grasp task requires precise control from visual feedback to correctly grip the object. The reach with object task requires the model to navigate while holding an object, which necessitates a basic understanding of intuitive physics to avoid dropping the object. Finally, the pick-and-place task tests for the ability to compose these atomic skills.

> **译**：接下来，我们在更具挑战性的抓取物体操作任务上评估了所有模型，即抓取（grasp）、带物到达（reach with object）以及抓放（pick-and-place）。成功率记录在表 2 和表 3 中，结果取自 10 次试验的平均值，且在各项试验中对任务进行了各种排列组合（例如物体位置、起始姿态等）。对于抓取和带物到达任务，模型会看到单个目标图像。对于抓放任务，除了最终目标外，我们还向模型提供了两个子目标图像。第一幅目标图像展示了物体被抓取时的状态，第二幅目标图像展示了物体位于目标位置附近的状态。模型首先针对第一个子目标优化 4 个时间步的动作，随后自动切换到第二个子目标优化接下来的 10 个时间步，最后针对最后一个目标优化最后 4 个时间步。图 10 展示了机器人执行抓放任务的示例。实验室 1 中所有独立任务的起始帧和目标帧均展示在附录 B.2 节中。抓取任务需要来自视觉反馈的精准控制，以正确夹持物体。带物到达任务要求模型在手持物体的同时进行导航，这需要具备基础的直观物理理解能力，以避免掉落物体。最后，抓放任务测试了组合这些原子技能的能力。

While all models achieve a high success-rate on reach, differences in performance are more apparent on tasks involving object interaction. We observe that the success-rate for all models depends on the type of object being manipulated. For instance, we find that the cup is mostly easily grasped by placing one finger inside the object and gripping around the rim, however if the control actions produced by the model are not accurate enough, the robot will miss the rim of the cup and fail to grasp the object. When manipulating the box, there are many more feasible grasping configurations, however, the model requires more precise gripper control to ensure that the fingers are open wide enough to grasp the object. We see that, for all models, the variation in success-rate with respect to the object type is due to the combination of sub-optimal actions and the unique challenges associated with manipulating each respective object. Nonetheless, we see that the V-JEPA 2-AC model achieves the highest success-rate across all tasks, highlighting the feasibility of latent planning for robot manipulation.

> **译**：尽管所有模型在到达任务上都取得了较高的成功率，但在涉及物体交互的任务中，性能差异更为明显。我们观察到，所有模型的成功率均取决于所操作物体的类型。例如，我们发现杯子最容易通过将一根手指放入物体内部并围绕杯缘夹持来抓取，但如果模型产生的控制动作不够精准，机器人就会错过杯缘并抓取失败。在操作盒子时，有更多可行的抓取配置，但模型需要更精确的夹爪控制，以确保手指张开得足够宽来抓取物体。可以看出，对于所有模型而言，成功率随物体类型的变化是由亚优动作与操作各自物体所带来的独特挑战共同决定的。尽管如此，我们发现 V-JEPA 2-AC 模型在所有任务上都实现了最高的成功率，突显了潜在规划用于机器人操作的可行性。

In Table3, we compare planning performance when using V-JEPA 2-AC versus the Cosmos action-conditioned video generation model based on latent diffusion. In both cases we leverage the cross-entropy method (Rubinstein, 1997) for optimizing the sequence of actions using a single NVIDIA RTX 4090 GPU, and construct the energy function by encoding the goal frame in the latent space of the model, as in equation (5). With 80 samples, 10 refinement steps, and a planning horizon of 1, it takes 4 minutes to compute a single action in each planning step with Cosmos. While we achieve a high success rate of 80% on the reach tasks when using Cosmos, performance on object interaction tasks is weaker. Note that under a planning time of 4 minutes per action, a full pick & place trajectory requires over one hour of robot execution. By contrast, with 10×\times more samples in each refinement step, the V-JEPA 2-AC world model requires only 16 seconds per action and leads to higher performance across all considered robot skills. We can potentially reduce the planning time for both models in future work by leveraging additional computing resources for planning, reducing the number of samples and refinement steps used at each time step, training a feed-froward policy in the world-models’ imagination to initialize the planning problem, or potentially leveraging gradient-based planning in the case of V-JEPA 2-AC.

> **译**：在表 3 中，我们对比了使用 V-JEPA 2-AC 与基于潜在扩散的 Cosmos 动作条件视频生成模型时的规划性能。在这两种情况下，我们都利用交叉熵方法（Rubinstein, 1997），使用单张 NVIDIA RTX 4090 GPU 优化动作序列，并通过在模型的潜在空间中编码目标帧来构建能量函数（如方程式 (5) 所示）。使用 Cosmos 时，在 80 个样本、10 个精细化步骤以及 1 为规划视界的设置下，在每个规划步骤中计算单个动作需要 4 分钟。虽然使用 Cosmos 在到达任务上实现了 80% 的高成功率，但在物体交互任务上的表现较弱。请注意，在每个动作 4 分钟的规划时间下，一个完整的抓放轨迹需要机器人执行一个多小时。相比之下，在每个精细化步骤中使用 \(10\times\) 更多样本的情况下，V-JEPA 2-AC 世界模型每个动作仅需 16 秒，并在所有被评估的机器人技能上取得了更高性能。在未来的工作中，我们可以通过以下方式潜在减少两种模型的规划时间：利用额外的计算资源进行规划、减少在每个时间步使用的样本数和精细化步骤、在世界模型的想象中训练前馈策略来初始化规划问题，或者在 V-JEPA 2-AC 的情况下潜在利用基于梯度的规划。

Figure 10: Pick-&-Place. Closed-loop robot execution of V-JEPA 2-AC for multi-goal pick-&-place tasks. Highlighted frames indicate when the model achieves a sub-goal and switches to the next goal. The first goal image shows the object being grasped, the second goal image shows the object in the vicinity of the desired location, and the third goal image shows the object placed in the desired position. The model first optimizes actions with respect to the first sub-goal for 4 time-steps before automatically switching to the second sub-goal for the next 10 time-steps, and finally the third goal for the last 4 time-steps. Robot actions are inferred through goal-conditioned planning. The V-JEPA 2-AC model is able to perform zero-shot pick-&-place tasks on two Franka arms in different labs, with various object configurations and cluttered environments.Table 2: Zero-Shot Robot Manipulation. All models are deployed zero-shot on two Franka arms with RobotiQ grippers located in different labs. Given image-goals for each considered task, all models run closed loop to infer a sequence of actions to achieve the goal. Success rates are reported out of 10 trials with various permutations to the task across trials (e.g., object location, starting pose, etc.).

> **译**：图 10：抓放。V-JEPA 2-AC 用于多目标抓放任务的闭环机器人执行。高亮帧表示模型达成子目标并切换到下一个目标的时刻。第一幅目标图像展示了物体被抓取的状态，第二幅目标图像展示了物体位于所需位置附近的状态，第三幅目标图像展示了物体被放置在所需位置的状态。模型首先针对第一个子目标优化 4 个时间步的动作，随后自动切换到第二个子目标优化接下来的 10 个时间步，最后针对最后一个目标优化最后 4 个时间步。机器人动作通过目标条件规划进行推断。V-JEPA 2-AC 模型能够在位于不同实验室、具有各种物体配置和杂乱环境的两台 Franka 机械臂上执行零样本抓放任务。表 2：零样本机器人操作。所有模型均在位于不同实验室、配备 RobotiQ 夹爪的两台 Franka 机械臂上进行零样本部署。给定每个考量任务的图像目标，所有模型均以闭环方式运行，以推断实现目标的动作序列。成功率基于 10 次试验报告，其中在各项试验中对任务进行了各种排列组合（例如物体位置、起始姿态等）。

 |  |  |  | Grasp | Reach w/ Obj. | Pick-&-Place

 | Method |  | Reach | Cup | Box | Cup | Box | Cup | Box

 | Octo (Octo Model Team et al., 2024) | Lab 1 | 100% | 20% | 0% | 20% | 70% | 20% | 10%

 | Lab 2 | 100% | 10% | 0% | 10% | 70% | 10% | 10%

 | Avg | 100% | 15% | 0% | 15% | 70% | 15% | 10%

 | V-JEPA 2-AC (ours) | Lab 1 | 100% | 70% | 30% | 90% | 80% | 80% | 80%

 | Lab 2 | 100% | 60% | 20% | 60% | 70% | 80% | 50%

 | Avg | 100% | 65% | 25% | 75% | 75% | 80% | 65%

Table 3: Planning Performance. Comparing closed-loop robot manipulation using MPC with V-JEPA 2-AC world model and Cosmos world model. In both cases we leverage the cross-entropy method (Rubinstein, 1997) for optimizing the sequence of actions using a single NVIDIA RTX 4090 GPU. For each robot skill, we evaluate each model across 10 tasks and average the results. With 80 samples, 10 refinement steps, and a planning horizon of 1, it takes 4 minutes to compute a single action in each planning step with Cosmos, which is an action-conditioned video generation model based on latent diffusion. Note that under a planning time of 4 minutes per action, a full pick & place trajectory takes over one hour. By contrast, with 10×\times more samples in each refinement step, the V-JEPA 2-AC world model requires only 16 seconds per action and leads to higher performance across all considered robot skills.

> **译**：表 3：规划性能。对比使用 V-JEPA 2-AC 世界模型和 Cosmos 世界模型的基于 MPC 的闭环机器人操作。在这两种情况下，我们均利用交叉熵方法（Rubinstein, 1997），使用单张 NVIDIA RTX 4090 GPU 优化动作序列。针对每项机器人技能，我们在 10 个任务上评估了每个模型并取结果平均值。在 80 个样本、10 个精细化步骤以及 1 为规划视界的设置下，使用作为基于潜在扩散的动作条件视频生成模型的 Cosmos，计算每个规划步骤中的单个动作需要 4 分钟。请注意，在每个动作 4 分钟的规划时间下，一个完整的抓放轨迹需要花费一个多小时。相比之下，在每个精细化步骤中使用 \(10\times\) 更多样本的情况下，V-JEPA 2-AC 世界模型每个动作仅需 16 秒，并在所有被评估的机器人技能上带来更高的性能。

 | Lab 2 | Planning Details |  | Grasp | Pick-&-Place

 | Method | #Samples | Iter. | Horizon | Time | Reach | Cup | Box | Cup | Box

 | Cosmos (Agarwal et al., 2025) | 80 | 10 | 1 | 4 min. | 80% | 0% | 20% | 0% | 0%

 | V-JEPA 2-AC (ours) | 800 | 10 | 1 | 16 sec. | 100% | 60% | 20% | 80% | 50%

### 4.3 Limitations

Sensitivity to camera positioning.

> **译**：对相机位置的敏感性。

Since the V-JEPA 2-AC model is trained to predict representations of the next video frame given an end-effector Cartesian control action, without any explicit camera calibration, it must therefore implicitly infer the action coordinate axis from the monocular RGB camera input. However, in many cases, the robot base is not visible in the camera frame, and thus the problem of inferring the action coordinate axis is not well defined, leading to errors in the world model. In practice, we manually tried different camera positions before settling on one that worked well across all of our experiments. We conduct a quantitative analysis of the V-JEPA 2-AC world model’s sensitivity to camera position in SectionB.4.

> **译**：由于 V-JEPA 2-AC 模型经过训练，能够在给定末端执行器笛卡尔控制动作的情况下预测下一视频帧的表征，且无需任何显式相机标定，因此它必须隐式地从单目 RGB 相机输入中推断动作坐标轴。然而，在许多情况下，机器人基座在相机画面中并不可见，因此推断动作坐标轴的问题并未得到明确定义，从而导致世界模型出现误差。在实践中，我们手动尝试了不同的相机位置，直到选出一个在所有实验中都能很好工作的相机位置。我们在附录 B.4 节中对 V-JEPA 2-AC 世界模型对相机位置的敏感性进行了定量分析。

Long horizon planning.

> **译**：长视界规划。

Long horizon planning with world models is limited by a number of factors. First, autoregressive prediction suffers from error accumulation: the accuracy of the representation-space predictions decreases with longer autoregressive rollouts, thereby making it more difficult to reliably plan over long horizons. Second, long-horizon planning increases the size of the search space: the number of possible action trajectories increases exponentially given a linear increase in the planning horizon, thereby making it computationally challenging to plan over long horizons. On the other hand, long-horizon planning is necessary for solving non-greedy prediction tasks, e.g., pick-and-place without image sub-goals. Future work exploring world models for long-horizon planning will enable the solution of many more complex and interesting tasks.

> **译**：基于世界模型的长视距规划受限于多种因素。首先，自回归预测会遭受误差累积的影响：在较长的自回归展开中，表征空间预测的准确性会下降，从而难以进行可靠的长视距规划。其次，长视距规划增加了搜索空间的大小：随着规划视距呈线性增长，可能动作轨迹的数量呈指数级增长，这使得在长视距下进行规划面临巨大的计算挑战。另一方面，长视距规划对于解决非贪婪预测任务是必不可少的，例如没有图像子目标的抓取与放置任务。未来探索将世界模型用于长视距规划的研究，将能够解决更多复杂且有趣的任务。

Image goals.

Following many previous works in goal-conditioned robot manipulation (Finn and Levine, 2017; Lynch et al., 2020; Chebotar et al., 2021; Jang et al., 2022; Liu et al., 2022; Gupta et al., 2022), our current formulation of the optimization target assumes that we have access to visual goals. However, when deploying robots in-the-wild, it may be more natural to express goals in other forms, such as with language. Future work that aligns latent action-conditioned world models with language models will step towards more general task specification via natural language.

> **译**：借鉴目标条件机器人操作领域的许多先前工作（Finn and Levine, 2017; Lynch et al., 2020; Chebotar et al., 2021; Jang et al., 2022; Liu et al., 2022; Gupta et al., 2022），我们当前的优化目标形式化假设我们可以获取视觉目标。然而，当在野外（in-the-wild）部署机器人时，以其他形式（如语言）表达目标可能更自然。未来将潜在动作条件世界模型与语言模型对齐的研究，将朝着通过自然语言进行更通用任务规范的方向迈出一步。

## 5 Understanding: Probe-based Classification

The capabilities of a representation-space world model, such as V-JEPA 2-AC discussed above, are inherently limited by the state information encoded in the learned representation space. In this section and subsequent sections, we probe the representations learned by V-JEPA 2 and compare the V-JEPA 2 encoder to other vision encoders on visual classification.

> **译**：表征空间世界模型（如上述讨论的 V-JEPA 2-AC）的能力，本质上受到所学习表征空间中所编码的状态信息的限制。在本节及后续章节中，我们将探测 V-JEPA 2 所学习到的表征，并将其编码器与其他视觉编码器在视觉分类任务上进行比较。

Visual classification tasks can focus either on appearance understanding or motion understanding. While appearance understanding tasks can generally be solved using information visible in a single frame of an input video clip (even when the classification labels describe actions), motion understanding tasks require several frames to correctly classify a video (Goyal et al., 2017). To ensure a balanced evaluation of both motion and appearance, we have selected three motion understanding tasks, namely Something-Something v2 (SSv2), Diving-48, and Jester, which require the model to understand human gestures and movements. For appearance understanding, we have chosen Kinetics400 (K400), COIN, and ImageNet (IN1K), which involve recognizing actions, scenes, and objects. Empirically, we show that V-JEPA 2 outperforms state-of-the-art visual encoders on motion understanding tasks, while being competitive on appearance understanding tasks.

> **译**：视觉分类任务可以侧重于外观理解或运动理解。尽管外观理解任务通常可以使用输入视频剪辑单帧中可见的信息来解决（即使分类标签描述的是动作），但运动理解任务则需要多帧才能正确对视频进行分类（Goyal et al., 2017）。为了确保对运动和外观进行平衡的评估，我们选择了三个运动理解任务，即 Something-Something v2 (SSv2)、Diving-48 和 Jester，这些任务要求模型理解人类的手势和动作。对于外观理解，我们选择了 Kinetics400 (K400)、COIN 和 ImageNet (IN1K)，它们涉及识别动作、场景和物体。从经验上来看，我们证明了 V-JEPA 2 在运动理解任务上优于最先进的视觉编码器，同时在外观理解任务上也具有竞争力。

Attentive Probe.

> **译**：注意力探针（Attentive Probe）。

We train an 4-layers attentive probe on top of the frozen encoder output using the training data from each task. Our attentive probe is composed of four transformer blocks, the last of which replaces standard self-attention with a cross-attention layer using a learnable query token. Following standard practice, several clips with a fixed number of frames are sampled from a video during inference. The classification logits are then averaged across clips. We keep the resolution similar to the one used for V-JEPA 2 pretraining. We ablate the number of layers of our attentive probe in SectionC.2, and also provide full details on the number of clips, clip size, and other hyperparameters used in the downstream tasks.

> **译**：我们在每个任务的训练数据基础之上，在冻结的编码器输出端训练了一个 4 层的注意力探针。我们的注意力探针由四个 Transformer 块组成，其中最后一个块用使用可学习查询 Token 的交叉注意力层替换了标准的自注意力。按照标准做法，在推理期间从视频中采样具有固定帧数的多个剪辑（clip）。然后，将分类 Logits 在各个剪辑上取平均。我们将分辨率保持得与 V-JEPA 2 预训练时使用的分辨率相似。我们在 C.2 节中对注意力探针的层数进行了消融实验，并详细说明了下游任务中使用的剪辑数量、剪辑大小以及其他超参数。

Table 4: Action and Object Classification. We report the classification performance of V-JEPA 2 models pretrained on 64 frames at resolution 256×256256\times 256 for all models, except V-JEPA 2 ViT-g384 which was pretrained at resolution 384×384384\times 384, on action and object classification, and compare their performance with state-of-art image and video encoders. All models follow the same evaluation protocol except for V-JEPA 2 ViT-g384. We use 256×256256\times 256 resolution with 16×2×316\times 2\times 3 inputs for SSv2 (16 frames clip, 2 temporal crops, 3 spatial crops), 16×8×316\times 8\times 3 for K400, 32×8×332\times 8\times 3 for COIN and 32×4×332\times 4\times 3 for Diving-48 and Jester. V-JEPA 2 ViT-g384 uses a higher resolution of 384×384384\times 384 for all six tasks, and additionally uses 64×2×364\times 2\times 3 inputs for SSv2 and 32x8x3 inputs for COIN. Our V-JEPA 2 ViT-g significantly outperforms other vision encoders on motion understanding tasks and is competitive on appearance tasks. It achieves the best average performance of 87.587.5 across all image and videos encoders. V-JEPA 2 ViT-g384 further improves results consistently across tasks, reaching 88.288.2 average performance. ∗*: PEcoreG achieves an accuracy 89.8%89.8\% on ImageNet using an attentive probe and input resoluton of 448448px (Bolya et al., 2025). We use an input resolution of 256256px and a different probe architecture in our case.

> **译**：表 4：动作和物体分类。我们报告了所有使用 64 帧、分辨率为 256×256 预训练的 V-JEPA 2 模型（V-JEPA 2 ViT-g384 除外，其预训练分辨率为 384×384）在动作和物体分类上的分类性能，并将其性能与最先进的图像和视频编码器进行了比较。除 V-JEPA 2 ViT-g384 外，所有模型均遵循相同的评估协议。对于 SSv2，我们使用 256×256 分辨率及 16×2×3 的输入（16 帧剪辑、2 个时间裁剪、3 个空间裁剪）；对于 K400，使用 16×8×3 的输入；对于 COIN，使用 32×8×3 的输入；对于 Diving-48 和 Jester，使用 32×4×3 的输入。V-JEPA 2 ViT-g384 在所有六个任务中均采用 384×384 的更高分辨率，此外 SSv2 还使用了 64×2×3 的输入，COIN 使用了 32x8x3 的输入。我们的 V-JEPA 2 ViT-g 在运动理解任务上明显优于其他视觉编码器，在外观任务上也极具竞争力。它在所有图像和视频编码器中实现了 87.5 的最佳平均性能。V-JEPA 2 ViT-g384 进一步在各项任务中持续提升结果，平均性能达到 88.2。*：PEcoreG 在使用注意力探针和 448px 输入分辨率的 ImageNet 上达到了 89.8% 的准确率（Bolya et al., 2025）。在我们的实验中，我们使用了 256px 的输入分辨率以及不同的探针架构。

 |  |  |  | Motion Understanding | Appearance Understanding

 | Method | Param. | Avg. | SSv2 | Diving-48 | Jester | K400 | COIN | IN1K

 | Results Reported in the Literature |  |  |

 | VideoMAEv2(Wang et al., 2023) | 1B | – | 56.1 | – | – | 82.8 | – | 71.4

 | InternVideo2-1B(Wang et al., 2024b) | 1B | – | 67.3 | – | – | 87.9 | – | –

 | InternVideo2-6B(Wang et al., 2024b) | 6B | – | 67.7 | – | – | 88.8 | – | –

 | VideoPrism(Zhao et al., 2024) | 1B | – | 68.5 | 71.3 | – | 87.6 | – | –

 | Image Encoders Evaluated Using the Same Protocol |  |  |

 | DINOv2(Darcet et al., 2024) | 1.1B | 81.1 | 50.7 | 82.5 | 93.4 | 83.6 | 90.7 | 86.1

 | PEcoreG(Bolya et al., 2025) | 1.9B | 82.3 | 55.4 | 76.9 | 90.0 | 88.5 | 95.3 | 87.6∗

 | SigLIP2(Tschannen et al., 2025) | 1.2B | 81.1 | 49.9 | 75.3 | 91.0 | 87.3 | 95.1 | 88.0

 | Video Encoders Evaluated Using the Same Protocol |  |  |

 | V-JEPA ViT-H(Bardes et al., 2024) | 600M | 85.2 | 74.3 | 87.9 | 97.7 | 84.5 | 87.1 | 80.0

 | InternVideo2s2-1B(Wang et al., 2024b) | 1B | 87.0 | 69.7 | 86.4 | 97.0 | 89.4 | 93.8 | 85.8

 | V-JEPA 2 ViT-L | 300M | 86.0 | 73.7 | 89.0 | 97.6 | 85.1 | 86.8 | 83.5

 | V-JEPA 2 ViT-H | 600M | 86.4 | 74.0 | 89.8 | 97.7 | 85.3 | 87.9 | 83.8

 | V-JEPA 2 ViT-g | 1B | 87.5 | 75.3 | 90.1 | 97.7 | 86.6 | 90.7 | 84.6

 | V-JEPA 2 ViT-g384 | 1B | 88.2 | 77.3 | 90.2 | 97.8 | 87.3 | 91.1 | 85.1

Evaluation protocol.

> **译**：评估协议。

We compare the performance of V-JEPA 2 on motion and appearance tasks with several other visual encoders: DINOv2 with registers (Darcet et al., 2024) is the current state-of-the-art model for self-supervised learning with images, while SigLIP2 (Tschannen et al., 2025) and the Perception Encoder PEcoreG (Bolya et al., 2025) are two state-of-the-art models for image-text contrastive pretraining. We also consider two video encoders: the self-supervised V-JEPA (Bardes et al., 2024), and InternVideo2s2-1B (Wang et al., 2024b) which relies primarily on vision-text contrastive pretraining.

> **译**：我们将 V-JEPA 2 在运动和外观任务上的性能与其他几个视觉编码器进行了比较：带有寄存器（registers）的 DINOv2（Darcet et al., 2024）是当前最先进的自监督图像学习模型，而 SigLIP2（Tschannen et al., 2025）和感知编码器 PEcoreG（Bolya et al., 2025）是用于图像-文本对比预训练的两个最先进模型。我们还考虑了两个视频编码器：自监督的 V-JEPA（Bardes et al., 2024），以及主要依赖视觉-文本对比预训练的 InternVideo2s2-1B（Wang et al., 2024b）。

We use the same evaluation protocol for every baseline and for V-JEPA 2, learning an attentive probe on top of the frozen encoder, similar to Bardes et al. (2024). We adapt image-based models to video following the procedure used in Oquab et al. (2023), concatenating the features of each input frame. For InternVideo2s2-1B, we use its image positional embedding for the ImageNet task, and for video tasks we interpolate its positional embedding from 4 frames to 8, producing a token count similar to V-JEPA 2. Despite using a common evaluation protocol, the baseline encoders are trained on different data (e.g., DINOv2 on LVD-142M, PEcoreG on MetaCLIP) and are thus not directly comparable. We can therefore only compare different approaches at a system level; i.e., with a consistent evaluation protocol despite differences in training protocol and data. We also include existing results from the literature using a similar frozen protocol, but with potentially different attentive head architecture. In particular, we share reported results of VideoMAEv2 (Wang et al., 2023), InternVideo-1B and 6B (Wang et al., 2024b), and VideoPrism (Zhang et al., 2024c) on the classification tasks we consider, when available. We provide complete evaluation and hyperparameters in SectionC.1.

> **译**：我们对每个基线模型和 V-JEPA 2 都采用了相同的评估协议，即在冻结的编码器之上训练一个注意力探针，类似于 Bardes et al. (2024)。我们按照 Oquab et al. (2023) 中使用的程序，通过拼接每个输入帧的特征，将基于图像的模型适配到视频。对于 InternVideo2s2-1B，我们在 ImageNet 任务上使用其图像位置嵌入（positional embedding），对于视频任务，则将其位置嵌入从 4 帧插值到 8 帧，从而产生与 V-JEPA 2 相似的 Token 数量。尽管使用了公共评估协议，但基线编码器是在不同数据上训练的（例如，DINOv2 在 LVD-142M 上训练，PEcoreG 在 MetaCLIP 上训练），因此无法直接进行对比。因此，我们只能在系统级别比较不同的方法；也就是说，尽管训练协议和数据存在差异，但仍保持一致的评估协议。我们还纳入了文献中采用类似冻结协议（但注意力头架构可能不同）的现有结果。特别是，在可行的情况下，我们分享了 VideoMAEv2（Wang et al., 2023）、InternVideo-1B 和 6B（Wang et al., 2024b）以及 VideoPrism（Zhang et al., 2024c）在我们考虑的分类任务上报告的结果。我们在 C.1 节中提供了完整的评估方法和超参数。

Results.

Table4 reports the classification performance of V-JEPA 2, the other encoders we evaluated, and other notable results reported in the literature. V-JEPA 2 ViT-g (at 256 resolution) significantly outperforms other vision encoders on motion understanding tasks. It achieves a top-1 accuracy of 75.3 on SSv2 compared to 69.7 for InternVideo and 55.4 for PECoreG. V-JEPA 2 is also competitive on appearance tasks, reaching 84.6 on ImageNet (a +4.6+4.6 point improvement over V-JEPA). Overall, V-JEPA 2 obtains the best average performance across all six tasks, compared to other video and image encoders. The higher-resolution, longer-duration V-JEPA 2 ViT-g384 shows further improvement across all tasks, reaching 88.288.2 average performance.

> **译**：表 4 报告了 V-JEPA 2、我们评估的其他编码器以及文献中报告的其他显著结果的分类性能。在 256 分辨率下，V-JEPA 2 ViT-g 在运动理解任务上显著优于其他视觉编码器。它在 SSv2 上的 Top-1 准确率达到了 75.3，相比之下 InternVideo 为 69.7，PECoreG 为 55.4。V-JEPA 2 在外观任务上也具有竞争力，在 ImageNet 上达到了 84.6（比 V-JEPA 提升了 +4.6 个百分点）。总体而言，与其他视频和图像编码器相比，V-JEPA 2 在所有六个任务中都取得了最佳的平均性能。采用更高分辨率、更长持续时间的 V-JEPA 2 ViT-g384 在所有任务中均表现出进一步的提升，平均性能达到了 88.2。

## 6 Prediction: Probe-based Action Anticipation

Table 5: Prediction: Human Action Anticipation. Comparison with the state-of-the-art on the EK100 Action Anticipation benchmark. We report mean-class recall-at-5 for verb, noun and action on the validation set of EK100. V-JEPA 2 performance scales linearly with model size and outperforms previous state-of-the-art across all model sizes.

> **译**：表 5：预测：人类动作预判。在 EK100 动作预判基准测试中与当前最先进技术的对比。我们报告了 EK100 验证集上动词、名词和动作的平均类别 Recall-at-5（前 5 个预测中的召回率）。V-JEPA 2 的性能随模型规模呈线性扩展，且在所有模型规模下均优于先前的最先进技术。

 | Method | Param. | Action Anticipation

 |  |  | Verb | Noun | Action

 | InAViT(Roy et al., 2024) | 160M | 51.9 | 52.0 | 25.8

 | Video-LLaMA(Zhang et al., 2023) | 7B | 52.9 | 52.0 | 26.0

 | PlausiVL(Mittal et al., 2024) | 8B | 55.6 | 54.2 | 27.6

 | Frozen Backbone

 | V-JEPA 2 ViT-L | 300M | 57.8 | 53.8 | 32.7

 | V-JEPA 2 ViT-H | 600M | 59.2 | 54.6 | 36.5

 | V-JEPA 2 ViT-g | 1B | 61.2 | 55.7 | 38.0

 | V-JEPA 2 ViT-g384 | 1B | 63.6 | 57.1 | 39.7

Action anticipation consists in predicting the future action given a contextual video clip leading up to some time before the action. Using the Epic-Kitchens-100 (EK100) benchmark (Damen et al., 2022), we demonstrate that V-JEPA 2 action anticipation performance increases consistently with model size. Furthermore, despite only using an attentive probe trained on top of V-JEPA 2 representations, we show that V-JEPA 2 significantly outperforms prior state-of-the-art approaches that were specifically designed for this task.

> **译**：动作预判是指根据通向动作发生前某个时间点的上下文视频片段，来预测未来的动作。通过使用 Epic-Kitchens-100 (EK100) 基准测试（Damen 等人，2022 年），我们证明了 V-JEPA 2 的动作预判性能随模型规模的增大而稳步提升。此外，尽管仅在 V-JEPA 2 表征之上训练了一个注意力探测器（attentive probe），但我们发现 V-JEPA 2 显著优于专为该任务设计的先前最先进方法。

Task.

The EK100 dataset is comprised of 100 hours of cooking activities recorded from an egocentric perspective across 45 kitchen environments. Each video in EK100 is annotated with action segments, which include a start timestamp, an end timestamp, and an action label. There are 3,568 unique action labels, each consisting of a verb and a noun category, with a total of 97 verb categories and 300 noun categories. The EK100 action anticipation task involves predicting noun, verb, and action (i.e., predicting verb and noun jointly) from a video clip, referred to as context, that occurs before the start timestamp of an action segment. The interval between the end of the context and the beginning of the action segment is the anticipation time, which is set to 1 second by default. Given that different future actions may be possible from a given context, mean-class recall-at-5 is used as the metric to measure performance (Damen et al., 2022).

> **译**：EK100 数据集包含从第一人称视角跨越 45 个厨房环境录制的 100 小时烹饪活动。EK100 中的每个视频都标注了动作片段，包括开始时间戳、结束时间戳和动作标签。共有 3,568 个唯一的动作标签，每个标签由一个动词类别和一个名词类别组成，总计有 97 个动词类别和 300 个名词类别。EK100 动作预判任务涉及从动作片段开始时间之前发生的视频片段（称为上下文）中预测名词、动词和动作（即联合预测动词和名词）。上下文结束与动作片段开始之间的间隔为预判时间（anticipation time），默认设置为 1 秒。鉴于给定上下文可能对应多种不同的未来动作，因此采用平均类别 Recall-at-5 作为衡量性能的指标（Damen 等人，2022 年）。

Anticipation Probe.

> **译**：预判探测器。

An attentive probe is trained on top of the frozen V-JEPA 2 encoder and predictor to anticipate future actions. Specifically, we sample a video clip that ends 1 second before an action starts. This video context is fed to the V-JEPA 2 encoder. The predictor takes the encoder representation, along with the mask tokens corresponding to the frame 1 second into the future, and predicts the representation of the future video frame. The outputs of the predictor and encoder are concatenated along the token dimension and fed to an attentive probe with a similar architecture to those used in Section5, with the difference being that the anticipation probe’s final cross-attention layer learns three query tokens (as opposed to one), and each query output is fed to a different linear classifier to predict the action category, the verb category, and the noun category respectively. A focal loss (Lin et al., 2017) is applied to each classifier independently and then summed before backpropagating through the shared attention blocks of the probe. We provide additional details and evaluation hyperparameters in SectionD.1.

> **译**：在冻结的 V-JEPA 2 编码器和预测器之上训练一个注意力探测器，以预判未来的动作。具体而言，我们采样一个在动作开始前 1 秒结束的视频片段。该视频上下文被输入至 V-JEPA 2 编码器。预测器接收编码器表征以及对应于未来 1 秒帧的掩码标记（mask tokens），并预测未来视频帧的表征。预测器和编码器的输出沿标记维度进行拼接，并输入到一个架构与第 5 节中所用类似的注意力探测器中，不同之处在于该预判探测器的最终交叉注意力层学习三个查询标记（而不是一个），且每个查询的输出被输入到不同的线性分类器中，分别预测动作类别、动词类别和名词类别。对每个分类器独立应用焦点损失（focal loss，Lin 等人，2017 年），然后将其求和，再通过探测器的共享注意力块进行反向传播。我们在附录 D.1 中提供了更多细节和评估超参数。

Baselines.

We compare our model with three baselines that are trained specifically for action anticipation: InAViT (Roy et al., 2024) is a a supervised approach that leverages explicit hand-object interaction modeling, and Video-LLaMA (Zhang et al., 2023) and PlausiVL (Mittal et al., 2024) are both approaches that leverage a large language model, with up to 7 billion parameters.

> **译**：我们将我们的模型与专为动作预判训练的三个基线模型进行了比较：InAViT（Roy 等人，2024 年）是一种利用显式手物交互建模的监督方法，而 Video-LLaMA（Zhang 等人，2023 年）和 PlausiVL（Mittal 等人，2024 年）则是利用高达 70 亿参数的大型语言模型的方法。

Results.

Table5 summarizes the results on the EK100 action anticipation benchmark. We compare V-JEPA 2 ViT-L, ViT-H and ViT-g encoders, increasing parameter count from 300 millions to 1 billion. All three leverage 32 frames with 8 frames per second at resolution 256×256256\times 256 as video context. We also report results of ViT-g384 which uses a resolution of 384×384384\times 384. V-JEPA 2 demonstrates a linear scaling behavior with respect to model size, in terms of action prediction recall-at-5. V-JEPA 2 ViT-L with 300300 million parameters achieves 32.732.7 recall-at-5. Increasing the size of the model to 1 billion parameters leads to a +5.3+5.3 point improvement with an action recall-at-5 of 38.038.0. Furthermore, V-JEPA 2 benefits from using a context with higher resolution, and V-JEPA 2 ViT-g384 at resolution 384×384384\times 384 improves recall-at-5 by an additional +1.7+1.7 points over the other models using 256×256256\times 256 resolution.

> **译**：表 5 总结了 EK100 动作预判基准测试的结果。我们对比了 V-JEPA 2 ViT-L、ViT-H 和 ViT-g 编码器，参数量从 3 万万（3 亿）到 10 亿不等。这三者均利用分辨率为 \(256 \times 256\) 的 32 帧（每秒 8 帧）作为视频上下文。我们还报告了使用 \(384 \times 384\) 分辨率的 ViT-g384 的结果。就动作预测的 Recall-at-5 而言，V-JEPA 2 表现出与模型规模相关的线性扩展行为。具有 3 亿参数的 V-JEPA 2 ViT-L 实现了 32.7 的 Recall-at-5。将模型规模扩大到 10 亿参数带来了 +5.3 点的性能提升，动作 Recall-at-5 达到 38.0。此外，V-JEPA 2 从使用更高分辨率的上下文中获益，分辨率为 \(384 \times 384\) 的 V-JEPA 2 ViT-g384 比使用 \(256 \times 256\) 分辨率的其他模型将 Recall-at-5 额外提升了 +1.7 点。

V-JEPA 2 outperforms the previous state-of-the-art model PlausiVL by a significant margin, even with its 300 million parameters compared to the 8 billion parameters used in PlausiVL. In particular, V-JEPA 2 ViT-g384 demonstrates a +12.1+12.1 points improvement over PlausiVL on action recall-at-5, corresponding to a 44%44\% relative improvement.

> **译**：V-JEPA 2 以显著优势超越了先前的最先进模型 PlausiVL，尽管其参数量仅为 3 亿，而 PlausiVL 使用了 80 亿参数。特别是，V-JEPA 2 ViT-g384 在动作 Recall-at-5 上比 PlausiVL 提高了 +12.1 点，相当于 44% 的相对提升。

Figure 11: Visualization of EK100 prediction. (Left): four selected frames from the context frames. (Middle): model predictions, ordered by likelihood. (Right): following frame after the 1 second anticipation time. We show two examples where the model is successful and one example where the model fails.

> **译**：图 11：EK100 预测可视化。（左）：上下文视频中的四个选定帧。（中）：模型预测结果，按似然度排序。（右）：1 秒预判时间之后的后续帧。我们展示了两个模型成功的例子和一个模型失败的例子。

In Figure11 we visualize V-JEPA 2 predictions on three samples from the EK100 validation set, two where the model is successful and one where the model fails. For both successful examples, V-JEPA 2 not only retrieves the correct action correctly with top 1 confidence, but also proposes coherent top 2 to 5 actions, based on the given context. For example, in the top row, the correct action is ”wash sink”, but ”turn on water” or ”clean wall” would both have been valid actions given the presence of a tap and a wall. The model also predicts ”rinse sponge”, which is the current action being performed, probably assuming that this action could still be going on after 1 second. For the failure case, V-JEPA 2 still proposes coherent actions such as ”close door” and ”put down spices package”, but misses the exact nature of the object: ”tea package”.

> **译**：在图 11 中，我们可视化了 V-JEPA 2 在 EK100 验证集三个样本上的预测结果，其中两个是模型成功的例子，一个是模型失败的例子。对于两个成功的例子，V-JEPA 2 不仅以最高置信度正确检索到了正确的动作，而且根据给定的上下文提出了合理的第 2 到第 5 个候选动作。例如，在顶行中，正确的动作是“洗水槽（wash sink）”，但鉴于水龙头和墙壁的存在，“打开水龙头（turn on water）”或“清洁墙壁（clean wall）”也都是合理的动作。模型还预测了“冲洗海绵（rinse sponge）”，即当前正在执行的动作，这可能是假设该动作在 1 秒后可能仍在继续。对于失败的情况，V-JEPA 2 仍然提出了合理的动作，如“关门（close door）”和“放下香料包装（put down spices package）”，但未能准确识别出对象的本质：“茶包（tea package）”。

Limitations.

V-JEPA 2 and the EK100 benchmark have several limitations. First, V-JEPA 2 does not fully solve EK100, there are failure cases where the model either gets the verb, the noun, or both wrong. We study the distribution of these failures in SectionD.2. Second, we focus here on predicting actions with a 1 second anticipation time. The accuracy of V-JEPA 2 degrades when predicting at longer time horizons, see SectionD.2. Third, the EK100 benchmark is limited to kitchen environments, with a closed well-defined vocabulary, and we do not know how well V-JEPA 2 generalizes to other environments. This limits the utility and applicability of models trained on EK100. Lastly, actions in EK100 are chosen from a fixed set of categories, making it impossible to generalize to action categories not present in the training set.

> **译**：V-JEPA 2 和 EK100 基准测试具有几个局限性。首先，V-JEPA 2 并没有完全解决 EK100，存在模型在动词、名词或两者都预测错误失败的情况。我们在附录 D.2 中研究了这些失败的分布。其次，我们这里重点关注预测预判时间为 1 秒的动作。当预测更长时间跨度时，V-JEPA 2 的准确率会下降，详见附录 D.2。第三，EK100 基准测试仅限于厨房环境，具有封闭且定义良好的词汇表，我们尚不清楚 V-JEPA 2 对其他环境的泛化能力如何。这限制了在 EK100 上训练的模型的实用性和适用性。最后，EK100 中的动作是从一组固定的类别中选择的，这使得它无法泛化到训练集中不存在的动作类别。

## 7 Understanding : Video Question Answering

In this section, we explore V-JEPA 2’s ability to perform open-language video question answering (VidQA). To enable language capabilities, we train a Multimodal Large Language Model (MLLM) using V-JEPA 2 as the visual encoder in the non-tokenized early fusion(Wadekar et al., 2024) setup popularized by the LLaVA family of models (Li et al., 2024b). In this family of MLLMs, a visual encoder is aligned with a large language model by projecting the output patch embeddings of the vision encoder to the input embedding space of the LLM. The MLLM is then trained either end-to-end, or with a frozen vision encoder. The majority of the encoders used in MLLMs for VidQA are typically image encoders, which are applied independently per-frame for video inputs (Qwen Team et al., 2025; Zhang et al., 2024b). Popular instances of such encoders are CLIP (Radford et al., 2021), SigLIP (Tschannen et al., 2025), and Perception Encoder (Bolya et al., 2025), which are chosen primarily due to their semantic alignment with language, obtained by pretraining with image-caption pairs. To the best of our knowledge, our work is the first to use a video encoder that is pretrained without any language supervision, to train an MLLM for VidQA.

> **译**：在本节中，我们探讨了 V-JEPA 2 执行开放式语言视频问答（VidQA）的能力。为了启用语言能力，我们采用 LLaVA 系列模型（Li 等人，2024b）普及的非分词早期融合（Wadekar 等人，2024）架构，将 V-JEPA 2 作为视觉编码器来训练多模态大语言模型（MLLM）。在该系列 MLLM 中，通过将视觉编码器的输出 patch 嵌入投影到 LLM 的输入嵌入空间，使视觉编码器与大语言模型对齐。随后，可以对 MLLM 进行端到端训练，或者冻结视觉编码器进行训练。VidQA 的 MLLM 所使用的绝大多数编码器通常是图像编码器，它们针对视频输入按帧独立应用（Qwen Team 等人，2025；Zhang 等人，2024b）。这类编码器的常见实例包括 CLIP（Radford 等人，2021）、SigLIP（Tschannen 等人，2025）和 Perception Encoder（Bolya 等人，2025），选择它们主要是因为通过图像-文本对预训练获得了与语言的语义对齐。据我们所知，我们的工作是首次使用在没有任何语言监督下预训练的视频编码器来训练用于 VidQA 的 MLLM。

MLLM performance on downstream tasks is also highly dependent on the alignment data. In these experiments we use a dataset of 88.5 million image- and video-text pairs, similar to what was used to train PerceptionLM (Cho et al., 2025). To demonstrate the effectiveness of the V-JEPA 2 encoder, first we compare V-JEPA 2 with other state-of-the-art vision encoders in a controlled data setup in Section7.2, using a subset of 18 million samples. Then, in the same controlled setup, we show that scaling the vision encoder and input resolution size both consistently improve VidQA performance in Section7.3. Finally, we scale the alignment data, using the full 88.5 million samples to test the limits of language alignment with V-JEPA 2 in Section7.4. Our results demonstrate that in a controlled data setup, V-JEPA 2 obtains competitive performance on open-ended VidQA tasks compared to other vision encoders. Upon scaling the alignment data, V-JEPA 2 achieves state-of-the-art performance on several VidQA benchmarks.

> **译**：MLLM 在下游任务上的性能也高度依赖于对齐数据。在这些实验中，我们使用了包含 8850 万个图像和视频-文本对的数据集，这与训练 PerceptionLM（Cho 等人，2025）所使用的数据集相似。为了展示 V-JEPA 2 编码器的有效性，首先我们在第 7.2 节中使用包含 1800 万个样本的子集，在一个受控数据设置中将 V-JEPA 2 与其他先进的视觉编码器进行了对比。然后，在相同的受控设置下，我们在第 7.3 节中证明了扩大视觉编码器规模和输入分辨率均能持续提升 VidQA 的性能。最后，我们在第 7.4 节中使用全部 8850 万个样本来扩展对齐数据，以测试 V-JEPA 2 语言对齐的极限。我们的结果表明，在受控数据设置下，与其它视觉编码器相比，V-JEPA 2 在开放式 VidQA 任务上获得了具有竞争力的性能。在扩展对齐数据后，V-JEPA 2 在多个 VidQA 基准测试中取得了最先进（SOTA）的性能。

### 7.1 Experiment Setup

Video Question Answering Tasks.

> **译**：视频问答任务。

We evaluate on PerceptionTest (Pătrăucean et al., 2023), which assesses model performance across different skills such as memory, abstraction, physics, and semantics. Additionally, we evaluate on the MVP dataset (Krojer et al., 2024) for physical world understanding, which utilizes a minimal-video pair evaluation framework to mitigate text and appearance biases. We also evaluate on TempCompass, TemporalBench and TOMATO (Liu et al., 2024c; Cai et al., 2024; Shangguan et al., 2024) to investigate temporal understanding, and memory capabilities of models. Finally, we report results on general understanding ability using MVBench (Li et al., 2024c), which has a bias towards single-frame appearance features (Krojer et al., 2024; Cores et al., 2024), and TVBench (Cores et al., 2024), which is proposed in the literature as an alternative for general and temporal understanding, mitigating those biases.

> **译**：我们在 PerceptionTest（Pătrăucean 等人，2023）上进行了评估，该基准测试评估了模型在记忆、抽象、物理和语义等不同技能上的性能。此外，我们还在用于物理世界理解的 MVP 数据集（Krojer 等人，2024）上进行了评估，该数据集利用极简视频对（minimal-video pair）评估框架来减轻文本和外观偏差。我们还评估了 TempCompass、TemporalBench 和 TOMATO（Liu 等人，2024c；Cai 等人，2024；Shangguan 等人，2024），以研究模型的时序理解和记忆能力。最后，我们使用 MVBench（Li 等人，2024c）报告了通用理解能力的结果，该基准测试对单帧外观特征存在一定偏差（Krojer 等人，2024；Cores 等人，2024），同时我们还报告了 TVBench（Cores 等人，2024）的结果，该基准测试在文献中被提出作为通用和时序理解的替代方案，以减轻这些偏差。

Visual Instruction Tuning.

> **译**：视觉指令微调。

To evaluate the V-JEPA 2 representations on visual-question answering tasks, we align V-JEPA 2 with an LLM using the visual instruction tuning procedure from the LLaVA framework (Liu et al., 2024a). This process involves converting the visual encoder outputs (or visual tokens) into LLM inputs using a learnable projector module, which is typically an MLP. We train MLLMs through a progressive three-stage process following Liu et al. (2024b): Stage 1, where we train the projector solely on image captioning data; Stage 2, where we train the full model on large-scale image question answering, and Stage 3, where we further train the model on large-scale video captioning and question answering. Through this staged training approach, the LLM incrementally improves its understanding of visual tokens. The vision encoder can either be frozen or finetuned along with the rest of the MLLM. We explore both settings as freezing the vision encoder gives a cleaner signal about the quality of the visual features, while finetuning the vision encoder yields better overall performance. Further details of the visual instruction training are described in AppendixE.

> **译**：为了评估 V-JEPA 2 表征在视觉问答任务上的表现，我们使用 LLaVA 框架（Liu 等人，2024a）中的视觉指令微调程序，将 V-JEPA 2 与 LLM 对齐。此过程涉及使用可学习的投影模块（通常为 MLP）将视觉编码器输出（或视觉标记）转换为 LLM 输入。我们遵循 Liu 等人（2024b）的方法，通过渐进的三阶段过程训练 MLLM：阶段 1，仅在图像描述（captioning）数据上训练投影仪；阶段 2，在大规模图像问答上训练完整模型；阶段 3，在大规模视频描述和问答上进一步训练模型。通过这种分阶段训练方法，LLM 逐步增强了对视觉标记的理解。视觉编码器可以被冻结，也可以与 MLLM 的其余部分一起进行微调。我们探讨了这两种设置，因为冻结视觉编码器能够更清晰地反映视觉特征的质量，而微调视觉编码器则能带来更好的整体性能。视觉指令训练的更多细节在附录 E 中描述。

Table 6: Comparison between off-the-shelf image encoders and V-JEPA 2 in frozen encoder setting. All experiments use the same LLM backbone (Qwen2-7B-Instruct), data, and training setup with a frozen vision encoder. PerceptionTest accuracy is reported on the validation set post SFT.

> **译**：表 6：在冻结编码器设置下，现成图像编码器与 V-JEPA 2 的对比。所有实验均使用相同的 LLM 主干（Qwen2-7B-Instruct）、数据和带有冻结视觉编码器的训练设置。PerceptionTest 准确率在 SOT（监督微调）后的验证集上报告。

 | Method | ParamsEnc / LLM | Avg. |

PerceptionTest

> **译**：PerceptionTest

SFT / Acc

 |

MVP

Paired-Acc

 |

TempCompass

multi-choice

 |

TemporalBench

> **译**：TemporalBench

(MBA-short QA)

 |

TVBench

Acc

 |

TOMATO

Acc

 |

MVBench

Acc

 | Off-the-shelf image encoders |

 | DINOv2 ViT-g518 | 1.1B/7B | 45.7 | 67.1 | 22.4 | 62.3 | 26.8 | 47.6 | 32.0 | 61.8

 | SigLIP2 ViT-g384 | 1.1B/7B | 48.1 | 72.4 | 26.2 | 66.8 | 25.7 | 48.7 | 33.2 | 64.0

 | PE ViT-G/14448 | 1.9B/7B | 49.1 | 72.3 | 26.7 | 67.0 | 27.5 | 51.6 | 34.0 | 64.7

 | V-JEPA 2 ViT-g512 | 1B/7B | 52.3 | 72.0 | 31.1 | 69.2 | 33.3 | 55.9 | 37.0 | 67.7

Table 7: Scaling Vision Encoder Size and Resolution. We scale the vision encoder from 300 million to 1 billion parameters and input resolution from 256 pixels to 512 pixels. All experiments use the same LLM backbone (Qwen2-7B-Instruct), data, and end-to-end training (unfrozen vision encoder) setup. PerceptionTest accuracy is reported on the validation set post SFT. Increasing V-JEPA 2 encoder scale and resolution improve average performances on VidQA tasks.

> **译**：表 7：扩大视觉编码器规模与分辨率。我们将视觉编码器从 3 亿参数扩大到 10 亿参数，并将输入分辨率从 256 像素提高到 512 像素。所有实验均使用相同的 LLM 主干（Qwen2-7B-Instruct）、数据和端到端训练（未冻结视觉编码器）设置。PerceptionTest 准确率在 SFT 后的验证集上报告。提高 V-JEPA 2 编码器的规模和分辨率提升了 VidQA 任务的平均性能。

 | Method | ParamsEnc / LLM | Avg. |

PerceptionTest

> **译**：PerceptionTest

SFT / Acc

 |

MVP

Paired-Acc

 |

TempCompass

multi-choice

 |

TemporalBench

> **译**：TemporalBench

(MBA-short QA)

 |

TVBench

Acc

 |

TOMATO

Acc

 |

MVBench

Acc

 | End-to-end Evaluation |  |

 | V-JEPA 2 ViT-L256 | 300M/7B | 51.7 | 74.6 | 32.3 | 70.1 | 30.2 | 50.9 | 36.5 | 67.1

 | V-JEPA 2 ViT-H256 | 600M/7B | 52.0 | 74.7 | 30.6 | 70.9 | 29.8 | 54.6 | 35.1 | 68.0

 | V-JEPA 2 ViT-g256 | 1B/7B | 52.3 | 75.5 | 31.9 | 70.7 | 28.3 | 54.2 | 37.3 | 68.3

 | V-JEPA 2 ViT-g384 | 1B/7B | 54.0 | 76.5 | 33.0 | 71.7 | 33.1 | 56.5 | 39.0 | 68.5

 | V-JEPA 2 ViT-g512 | 1B/7B | 54.4 | 77.7 | 33.7 | 71.6 | 32.3 | 57.5 | 38.5 | 69.5

### 7.2 Comparing with Image Encoders

To isolate the contribution of vision encoders to MLLM performance and compare with V-JEPA 2, we introduce a controlled setup: we train individual MLLMs with different state-of-the-art encoders using the same LLM backbone and training setup. In this controlled setup, we use Qwen2-7B-Instruct (Yang et al., 2024a) and freeze the vision encoder. We use 18 million image and video-text aligned samples. We first compare V-JEPA 2, pretrained at resolution 512×\times512 with DINOv2 (Oquab et al., 2023), SigLIP-2 (Tschannen et al., 2025), and Perception Encoder (Bolya et al., 2025).

> **译**：为了剥离视觉编码器对 MLLM 性能的贡献并与 V-JEPA 2 进行比较，我们引入了一种受控设置：我们使用相同的 LLM 主干和训练设置，用不同的先进编码器训练各自的 MLLM。在此受控设置中，我们使用 Qwen2-7B-Instruct（Yang 等人，2024a）并冻结视觉编码器。我们使用了 1800 万个图像和视频-文本对齐样本。我们首先将分辨率为 \(512\times 512\) 预训练的 V-JEPA 2 与 DINOv2（Oquab 等人，2023）、SigLIP-2（Tschannen 等人，2025）以及 Perception Encoder（Bolya 等人，2025）进行了对比。

We observe that V-JEPA 2 exhibits competitive performance in the frozen setup, outperforming DINOv2, SigLIP, and Perception Encoder (PE) in all of the tested benchmarks (Table 6) except PerceptionTest where V-JEPA 2 slightly underperforms SigLIP and PE. The improvement is especially noticeable on MVP, TemporalBench, and TVBench — benchmarks that are primarily focused on temporal understanding. Additionally, since we only change the vision encoder, we provide evidence that a video encoder trained without language supervision can outperform encoders trained with language supervision, in contrast to conventional wisdom (Tong et al., 2024; Li et al., 2024b; Liu et al., 2024d; Yuan et al., 2025). The results also indicate that using a video encoder instead of an image encoder for VidQA improves spatiotemporal understanding, highlighting the need to develop better video encoders.

> **译**：我们观察到，V-JEPA 2 在冻结设置下展现出具有竞争力的性能，在所有测试的基准测试（表 6）中均优于 DINOv2、SigLIP 和 Perception Encoder（PE），但在 PerceptionTest 上 V-JEPA 2 略逊于 SigLIP 和 PE。这种性能提升在 MVP、TemporalBench 和 TVBench 上尤为明显——这些基准测试主要侧重于时序理解。此外，由于我们仅更换了视觉编码器，这证明了在没有语言监督下训练的视频编码器可以优于受语言监督训练的编码器，这与传统观念（Tong 等人，2024；Li 等人，2024b；Liu 等人，2024d；Yuan 等人，2025）相反。结果还表明，在 VidQA 中使用视频编码器代替图像编码器可以改善时空理解，凸显了开发更好的视频编码器的必要性。

### 7.3 Scaling Vision Encoder Size and Input Resolution

Prior work (Fan et al., 2025) suggests that scaling the vision encoder and input resolution significantly improves VQA performance for self-supervised image encoders. Thus, we scale V-JEPA 2 from 300M to 1B parameters and the input resolution from 256 to 512 pixels, and show the results in Table 7. When increasing vision encoder capacity from 300M to 1B parameters for a fixed input resolution of 256 pixels, we observe improvements of 0.9 points on PerceptionTest, 3.3 points on TVBench, and 1.2 points on MVBench. Additionally, increasing the input resolution to 512 pixels yields further improvements across all downstream tasks, such as an improvement of 2.2 points on PerceptionTest, 4.0 points on TemporalBench, and 3.3 points on TVBench. These results suggest that further scaling the vision encoder and input resolution is a promising direction for improving VidQA performance.

> **译**：先前的研究（Fan 等人，2025）表明，扩大视觉编码器规模和输入分辨率能显著提升自监督图像编码器的 VQA 性能。因此，我们将 V-JEPA 2 从 3 亿（300M）参数扩展到 10 亿（1B）参数，并将输入分辨率从 256 像素提高到 512 像素，结果如表 7 所示。当在固定输入分辨率为 256 像素的情况下，将视觉编码器容量从 3 亿参数增加到 10 亿参数时，我们观察到 PerceptionTest 提升了 0.9 个百分点，TVBench 提升了 3.3 个百分点，MVBench 提升了 1.2 个百分点。此外，将输入分辨率提高到 512 像素在所有下游任务上带来了进一步的性能提升，例如 PerceptionTest 提升 2.2 个百分点，TemporalBench 提升 4.0 个百分点，TVBench 提升 3.3 个百分点。这些结果表明，进一步扩大视觉编码器规模和输入分辨率是提升 VidQA 性能的一个有前景的方向。

Table 8: Comparison with state-of-the-art. We use the full 88.5M-sample alignment dataset and train using the same methodology as PLM 8B Cho et al. (2025), using a Llama 3.1 backbone. We observe significant improvements in downstream evaluations, obtaining state-of-the-art results in the 8B model class. PerceptionTest accuracy is reported on the test set with SFT for V-JEPA 2; all other results are zero-shot.

> **译**：表 8：与先进方法的对比。我们使用了全部 8850 万样本的对齐数据集，并采用与 Cho 等人（2025）的 PLM 8B 相同的训练方法，以 Llama 3.1 作为主干网络。我们观察到下游评估性能取得了显着提升，在 8B 模型类别中取得了领先的技术水平（state-of-the-art）结果。对于 V-JEPA 2，PerceptionTest 准确率是在使用 SFT 的测试集上报告的；所有其他结果均为零样本。

 | Method | ParamsEnc / LLM | Avg. |

PerceptionTest

> **译**：PerceptionTest

Test Acc

 |

MVP

Paired-Acc

 |

TempCompass

multi-choice

 |

TemporalBench

> **译**：TemporalBench

(MBA-short QA)

 |

TOMATO

Acc

 |

TVBench

Acc

 |

MVBench

Acc

 | ≤8​B\leq 8B Video Language Models Results Reported in the Literature |  |

 | InternVL-2.5(Chen et al., 2024) | 300M/7B | 52.1 | 68.9 | 39.9 | 68.3 | 24.3 | 29.4 | 61.6 | 72.6

 | Qwen2VL(Wang et al., 2024a) | 675M/7B | 47.0 | 66.9 | 29.2 | 67.9 | 20.4 | 31.5 | 46.0 | 67.0

 | Qwen2.5VL(Qwen Team et al., 2025) | 1B/7B | 49.7 | 70.5 | 36.7 | 71.7 | 24.5 | 24.6 | 50.5 | 69.6

 | PLM 8B(Cho et al., 2025) | 1B/8B | 56.7 | 82.7 | 39.7 | 72.7 | 28.3 | 33.2 | 63.5 | 77.1

 | V-JEPA 2 ViT-g384LLama 3.1 8B | 1B/8B | 59.5 | 84.0 | 44.5 | 76.9 | 36.7 | 40.3 | 60.6 | 73.5

### 7.4 Improving the State-of-the-art by Scaling Data

After developing a better understanding of the capabilities of V-JEPA 2 for training an MLLM in the controlled setup, we study the effect of increasing alignment dataset size to improve the state-of-the-art of VidQA. Step changes on downstream task performance are often achieved by increasing the scale of the training data, as observed by Cho et al. (2025). To that end, we increase the scale of MLLM training data from 18 million to the full 88.5 million (4.7×\times). While increasing the model resolution helps in downstream performance, it comes with the challenge of accommodating a large number of visual tokens in the LLM input. We therefore choose V-JEPA 2 ViT-g384, leading to 288 visual tokens per frame. We follow the same recipe as Cho et al. (2025) to train V-JEPA 2 ViT-g384, using Llama 3.1 as the backbone. To simplify the training process, we use an MLP projector without pooling. Details on the scaling training setup are described in AppendixE.

> **译**：在对控流设置下训练 MLLM 的 V-JEPA 2 能力有了更好的了解之后，我们研究了扩大对齐数据集规模以提升 VidQA 最新技术水平（state-of-the-art）的效果。正如 Cho 等人（2025）所观察到的，下游任务性能的阶跃式提升通常是通过增加训练数据规模来实现的。为此，我们将 MLLM 训练数据的规模从 1800 万增加到全部 8850 万（4.7 倍）。虽然提高模型分辨率有助于提升下游性能，但也带来了在 LLM 输入中容纳大量视觉标记（visual tokens）的挑战。因此，我们选择 V-JEPA 2 ViT-g384，这使得每帧产生 288 个视觉标记。我们遵循与 Cho 等人（2025）相同的方案来训练 V-JEPA 2 ViT-g384，并使用 Llama 3.1 作为主干网络。为了简化训练过程，我们使用了不带池化（pooling）的 MLP 投影层。缩放训练设置的详细信息在附录 E 中描述。

Scaling the data uniformly improves the downstream benchmark performance, resulting in state-of-the-art results (Table 8) on multiple benchmarks — PerceptionTest, MVP, TempCompass, TemporalBench and TOMATO. Compared to the current state-of-the-art PerceptionLM 8B (Cho et al., 2025), we observe an increase of 1.3 points on accuracy for PerceptionTest test set, 4.8 points on paired accuracy for MVP, 4.2 points on accuracy for TempCompass, 8.4 points on Multi-binary accuracy for short-QA segment for TemporalBench and 7.1 points on accuracy for TOMATO. V-JEPA 2 does not outperform PerceptionLM on TVBench and MVBench, however it still significantly outperforms other related baselines (InternVL 2.5, Qwen2VL and Qwen2.5VL). These results underscore the need to scale training data for vision-language alignment and provide evidence that an encoder pretrained without language supervision, such as V-JEPA 2, can achieve state-of-the-art results with sufficient scale.

> **译**：均匀地扩展数据可提升下游基准测试性能，在多个基准测试（PerceptionTest、MVP、TempCompass、TemporalBench 和 TOMATO）上取得了先进的技术水平（state-of-the-art）结果（表 8）。与当前的先进技术 PerceptionLM 8B（Cho 等人，2025）相比，我们观察到 PerceptionTest 测试集的准确率提高了 1.3 个百分点，MVP 的成对准确率提高了 4.8 个百分点，TempCompass 的准确率提高了 4.2 个百分点，TemporalBench 短 QA 片段的多二元准确率提高了 8.4 个百分点，TOMATO 的准确率提高了 7.1 个百分点。V-JEPA 2 在 TVBench 和 MVBench 上的表现并未优于 PerceptionLM，但它仍然显著优于其他相关基线模型（InternVL 2.5、Qwen2VL 和 Qwen2.5VL）。这些结果强调了扩展视觉-语言对齐训练数据的必要性，并证明了在没有语言监督的情况下预训练的编码器（如 V-JEPA 2）在达到足够规模时能够取得领先的技术水平。

## 8 Related Work

World models and planning.

> **译**：世界模型与规划。

As early as the work of Sutton and Barto (1981) and Chatila and Laumond (1985), AI researchers have sought to build agents that use internal models of the world — modeling both dynamics of the world, as well as mapping the static environment — to enable efficient planning and control. Previous work has investigated world models in simulated tasks (Fragkiadaki et al., 2015; Ha and Schmidhuber, 2018; Hafner et al., 2019b; Hafner et al., 2019a; Hansen et al., 2022; Hansen et al., 2023; Hafner et al., 2023; Schrittwieser et al., 2020; Samsami et al., 2024), as well as real-world locomotion and manipulation tasks (Lee et al., 2020; Nagabandi et al., 2020; Finn et al., 2016; Ebert et al., 2017; Ebert et al., 2018; Yen-Chen et al., 2020). World model approaches either learn predictive models directly in pixel-space (Finn et al., 2016; Ebert et al., 2017; Ebert et al., 2018; Yen-Chen et al., 2020), in a learned representation space (Watter et al., 2015; Agrawal et al., 2016; Ha and Schmidhuber, 2018; Hafner et al., 2019b; Nair et al., 2022; Wu et al., 2023b; Tomar et al., 2024; Hu et al., 2024; Lancaster et al., 2024), or utilizing more structured representation spaces such as keypoint representations (Manuelli et al., 2020; Das et al., 2020). Previous approaches that have demonstrated real world performance on robotics tasks have trained task-specific world models, and they rely on interaction data from the environment in which the robot is deployed. Evaluation is focused on demonstrating performance of world modeling approaches within the explored task space, instead of generalization to new environments or unseen objects. In this work we train a task-agnostic world model, and demonstrate generalization to new environments and objects.

> **译**：早在 Sutton 和 Barto（1981）以及 Chatila 和 Laumond（1985）的工作中，AI 研究人员就一直在寻求构建能够利用世界内部模型（既对世界的动态进行建模，又对静态环境进行映射）的智能体，以实现高效的规划和控制。先前的研究已经在模拟任务（Fragkiadaki 等人，2015；Ha 和 Schmidhuber，2018；Hafner 等人，2019b；Hafner 等人，2019a；Hansen 等人，2022；Hansen 等人，2023；Hafner 等人，2023；Schrittwieser 等人，2020；Samsami 等人，2024）以及真实世界的运动和操作任务（Lee 等人，2020；Nagabandi 等人，2020；Finn 等人，2016；Ebert 等人，2017；Ebert 等人，2018；Yen-Chen 等人，2020）中对世界模型进行了研究。世界模型方法既可以直接在像素空间中学习预测模型（Finn 等人，2016；Ebert 等人，2017；Ebert 等人，2018；Yen-Chen 等人，2020），也可以在学习到的表示空间中学习（Watter 等人，2015；Agrawal 等人，2016；Ha 和 Schmidhuber，2018；Hafner 等人，2019b；Nair 等人，2022；Wu 等人，2023b；Tomar 等人，2024；Hu 等人，2024；Lancaster 等人，2024），或者利用更具结构化的表示空间（例如关键点表示）（Manuelli 等人，2020；Das 等人，2020）。先前在机器人任务上表现出真实世界性能的方法训练了特定任务的世界模型，并且它们依赖于部署机器人的环境中的交互数据。评估的重点是展示世界建模方法在所探索的任务空间内的性能，而不是对新环境或未见物体的泛化能力。在这项工作中，我们训练了一个任务无关的世界模型，并展示了对新环境和物体的泛化能力。

Some recent works leverage both internet-scale video and interaction data towards training general purpose (task-agnostic) action-conditioned video generation models for autonomous robots  (Bruce et al., 2024; Agarwal et al., 2025; Russell et al., 2025). However, thus far these approaches only demonstrate the ability to generate visually valid-looking plans given actions of the robot, but they have not demonstrated the ability to use those models to actually control the robot.

> **译**：一些近期工作利用互联网规模的视频和交互数据来训练面向自主机器人的通用（任务无关）动作条件视频生成模型（Bruce 等人，2024；Agarwal 等人，2025；Russell 等人，2025）。然而，迄今为止，这些方法仅展示了根据机器人动作生成视觉上看起来有效的计划的能力，但尚未展示利用这些模型来实际控制机器人的能力。

Other works have explored the integration of generative modeling into policy learning (Du et al., 2024; Wu et al., 2023a; Zhao et al., 2025; Zhu et al., 2025; Du et al., 2023; Zheng et al., 2025; Rajasegaran et al., 2025). Differently from this line of work, our goal is to leverage a world model through model-predictive control instead of policy learning to avoid the imitation learning phase that requires expert trajectories. Both approaches are orthogonal and could be combined in future works. Closest to our work, Zhou et al. (2024); Sobal et al. (2025) show that you can learn a world model stage-wise or end-to-end and use it to solve planning tasks zero-shot. While those previous works focus on small-scale planning evaluation, we show that similar principles can be scaled and used to solve real-world robotic tasks.

> **译**：其他工作探讨了将生成建模集成到策略学习中的方法（Du 等人，2024；Wu 等人，2023a；Zhao 等人，2025；Zhu 等人，2025；Du 等人，2023；Zheng 等人，2025；Rajasegaran 等人，2025）。与这一系列工作不同，我们的目标是通过模型预测控制（model-predictive control）而不是策略学习来利用世界模型，从而避免需要专家轨迹的模仿学习阶段。这两种方法是正交的，可以在未来的工作中结合起来。与我们工作最接近的是 Zhou 等人（2024）；Sobal 等人（2025），他们表明可以分阶段或端到端地学习世界模型，并将其用于零样本解决规划任务。虽然这些先前的研究侧重于小规模的规划评估，但我们表明，类似的原则可以扩展并用于解决现实世界的机器人任务。

Vision-Language-Action models for Robotic Control.

> **译**：用于机器人控制的视觉-语言-动作模型。

Recent imitation learning approaches in real-world robotic control have made significant progress towards learning policies that show increasingly good generalization capabilities. This is achieved by leveraging video-languange models that have been pre-trained on internet scale video and text data, which are then fine-tuned (or adapted) to also predict actions by using behavior cloning from expert demonstrations (Driess et al., 2023; Brohan et al., 2023; Black et al., 2024; Kim et al., 2024; Bjorck et al., 2025; Black et al., 2025). Although these approaches show promising generalization results, it is unclear whether they will be able to learn to predict behaviors that were not demonstrated in the training data since they lack an explicit predictive model of the world and do leverage inference-time computation for planning. They require high-quality large scale teleoperation data, and can only utilize successful trajectories. In contrast, we focus on leveraging any interaction data whether it comes from a successful or failed interaction with the environment.

> **译**：真实世界机器人控制领域的近期模仿学习方法在学习表现出日益增强的泛化能力的策略方面取得了显着进展。这是通过利用在互联网规模视频和文本数据上进行过预训练的视觉-语言模型来实现的，然后通过使用来自专家演示的行为克隆（behavior cloning），对其进行微调（或适配）以预测动作（Driess 等人，2023；Brohan 等人，2023；Black 等人，2024；Kim 等人，2024；Bjorck 等人，2025；Black 等人，2025）。尽管这些方法显示出有希望的泛化结果，但由于它们缺乏对世界的显式预测模型且未利用推理时计算进行规划，因此它们是否能够学会预测训练数据中未演示的行为尚不清楚。它们需要高质量的大规模遥操作数据，并且只能利用成功的轨迹。相比之下，我们专注于利用任何交互数据，无论它来自与环境的成功交互还是失败交互。

Vision Foundation Models.

> **译**：视觉基础模型。

Video foundation models in computer vision have shown that large-scale observation datasets comprised of images and/or videos can be leveraged to learn generalist vision encoders that perform well along a wide range of downstream tasks using self-supervised learning approaches from images (Grill et al., 2020; Assran et al., 2023; Oquab et al., 2023; Fan et al., 2025), videos (Bardes et al., 2024; Carreira et al., 2024; Wang et al., 2023; Rajasegaran et al., 2025), with weak language supervision (Wang et al., 2024b; Bolya et al., 2025), or a combination thereof (Tschannen et al., 2025; Fini et al., 2024). Previous works, however, tend to focus on understanding evaluation using probe-based evaluation or visual question answering tasks after aligning with a large-language model. While such tasks have served to drive progress, it remains an important goal of a visual system to enable an agent to interact with the physical world (Gibson, 1979). Beyond results on visual understanding tasks, we investigate how large-scale self-supervised learning from video can enable solving planning tasks in new environments in a zero-shot manner.

> **译**：计算机视觉领域的视频基础模型表明，利用包含图像和/或视频的大规模观测数据集，可以通过来自图像、视频、弱语言监督或其组合的自监督学习方法，训练出在广泛的下游任务中表现出色的通用视觉编码器（Grill 等，2020；Assran 等，2023；Oquab 等，2023；Fan 等，2025；Bardes 等，2024；Carreira 等，2024；Wang 等，2023；Rajasegaran 等，2025；Wang 等，2024b；Bolya 等，2025；Tschannen 等，2025；Fini 等，2024）。然而，先前的研究往往侧重于通过基于探针的评估或在与大型语言模型对齐后的视觉问答任务来评估理解能力。尽管此类任务有助于推动进展，但使视觉系统能够支持智能体与物理世界进行交互仍然是视觉系统的重要目标（Gibson，1979）。除了视觉理解任务的结果之外，我们还研究了如何通过大规模视频自监督学习，使智能体能够在全新环境中以零样本方式解决规划任务。

## 9 Conclusion

This study demonstrates how joint-embedding predictive architectures, learning in a self-supervised manner from web-scale data and a small amount of robot interaction data, can yield a world model capable of understanding, predicting, and planning in the physical world. V-JEPA 2 achieves state-of-art performances on action classification requiring motion understanding and human action anticipation. V-JEPA 2 also outperforms previous vision encoders on video questions-answering tasks when aligned with a large-language model. Additionally, post-training an action-conditioned world model, V-JEPA 2-AC, using V-JEPA 2’s representation, enables successful zero-shot prehensile manipulation tasks, such as Pick-and-Place, with real-world robots. These findings indicate V-JEPA 2 is a step towards developing advanced AI systems that can effectively perceive and act in their environment.

> **译**：本研究展示了联合嵌入预测架构（joint-embedding predictive architectures）如何通过对网络规模数据及少量机器人交互数据进行自监督学习，从而产生一个能够在物理世界中进行理解、预测和规划的世界模型。V-JEPA 2 在需要运动理解的动作分类任务和人类动作预判任务上取得了最先进的性能。在与大型语言模型对齐时，V-JEPA 2 在视频问答任务上的表现也优于以往的视觉编码器。此外，利用 V-JEPA 2 的表征对动作条件世界模型 V-JEPA 2-AC 进行后训练，能够使真实世界的机器人成功执行抓取和放置（Pick-and-Place）等零样本抓握操作任务。这些发现表明，V-JEPA 2 是迈向开发能够在其环境中有效感知和行动的高级人工智能系统的重要一步。

Future work.

There are several important avenues for future work to address limitations of V-JEPA 2. First, in this work we have focused on tasks requiring predictions up to roughly 16 seconds into the future. This enables planning for simpler manipulation tasks, like grasp and reach-with-object, from a single goal image. However, to extend this to longer-horizon tasks such as pick-and-place or even more complex tasks, without requiring sub-goals will require further innovations in modeling. Developing approaches for hierarchical models capable of making predictions across multiple spatial and temporal scales, at different levels of abstraction, is a promising direction.

> **译**：为了解决 V-JEPA 2 的局限性，未来工作有几个重要的发展方向。首先，本研究重点关注需要对未来约 16 秒内的预测进行建模的任务。这使得仅需单个目标图像即可对抓取和带物体触及等较简单的操作任务进行规划。然而，若要将其扩展到更长视野的任务（如抓取并放置）甚至更复杂的任务，且不需要显式的子目标，则需要建模方面的进一步创新。开发能够跨多个空间和时间尺度、在不同抽象层面上进行预测的分层模型方法是一个很有前景的方向。

Second, as mentioned in Section4, V-JEPA 2-AC currently relies upon tasks specified as image goals. Although this may be natural for some tasks, there are other situations where language-based goal specification may be preferable. Extending the V-JEPA 2-AC to accept language-based goals, e.g., by having a model that can embed language-based goals into the V-JEPA 2-AC representation space, is another important direction for future work. The results described in Section7, aligning V-JEPA 2 with a language model, may serve as a starting point.

> **译**：其次，如第 4 节所述，V-JEPA 2-AC 目前依赖于以图像目标形式指定的任务。尽管这对于某些任务而言很自然，但在其他情况下，基于语言的目标规范可能更可取。将 V-JEPA 2-AC 扩展为接受基于语言的目标（例如，通过一个能够将基于语言的目标嵌入到 V-JEPA 2-AC 表征空间中的模型），是未来工作的另一个重要方向。第 7 节所述将 V-JEPA 2 与语言模型对齐的结果，可以作为起点。

Finally, in this work we scaled V-JEPA 2 models up to a modest 1B parameters. The results in Section2 demonstrated consistent performance improvements while scaling to this level. Previous work has investigated scaling vision encoders to as large as 20B parameters (Zhai et al., 2022; Carreira et al., 2024). Additional work is needed in this direction to develop scalable pre-training recipes that lead to sustained performance improvements with scale.

> **译**：最后，在本研究中，我们将 V-JEPA 2 模型扩展到了适度的 10 亿（1B）参数规模。第 2 节的结果证明，在扩展到这一水平时，性能得到了持续提升。先前的研究探讨了将视觉编码器扩展到高达 200 亿（20B）参数的规模（Zhai 等，2022；Carreira 等，2024；Wang 等，2023 等）。在此方向上仍需开展更多工作，以开发出能随着规模扩大而带来持续性能提升的可扩展预训练配方。

## Acknowledgements

We thank Rob Fergus, Joelle Pineau, Stephane Kasriel, Naila Murray, Mrinal Kalakrishnan, Jitendra Malik, Randall Balestriero, Julen Urain, Gabriel Synnaeve, Michel Meyer, Pascale Fung, Justine Kao, Florian Bordes, Aaron Foss, Nikhil Gupta, Cody Ohlsen, Kalyan Saladi, Ananya Saxena, Mack Ward, Parth Malani, Shubho Sengupta, Leo Huang, Kamila Benzina, Rachel Kim, Ana Paula Kirschner Mofarrej, Alyssa Newcomb, Nisha Deo, Yael Yungster, Kenny Lehmann, Karla Martucci, and the PerceptionLM team, including Christoph Feichtenhofer, Andrea Madotto, Tushar Nagarajan, and Piotr Dollar for their feedback and support of this project.

> **译**：我们感谢 Rob Fergus、Joelle Pineau、Stephane Kasriel、Naila Murray、Mrinal Kalakrishnan、Jitendra Malik、Randall Balestriero、Julen Urain、Gabriel Synnaeve、Michel Meyer、Pascale Fung、Justine Kao、Florian Bordes、Aaron Foss、Nikhil Gupta、Cody Ohlsen、Kalyan Saladi、Ananya Saxena、Mack Ward、Parth Malani、Shubho Sengupta、Leo Huang、Kamila Benzina、Rachel Kim、Ana Paula Kirschner Mofarrej、Alyssa Newcomb、Nisha Deo、Yael Yungster、Kenny Lehmann、Karla Martucci，以及 PerceptionLM 团队（包括 Christoph Feichtenhofer、Andrea Madotto、Tushar Nagarajan 和 Piotr Dollar）对本项目的反馈和支持。

## References

- Agarwal et al. (2025) Niket Agarwal, Arslan Ali, Maciej Bala, Yogesh Balaji, Erik Barker, Tiffany Cai, Prithvijit Chattopadhyay, Yongxin Chen, Yin Cui, Yifan Ding, Daniel Dworakowski, Jiaojiao Fan, Michele Fenzi, Francesco Ferroni, Sanja Fidler, Dieter Fox, Songwei Ge, Yunhao Ge, Jinwei Gu, Siddharth Gururani, Ethan He, Jiahui Huang, Jacob Huffman, Pooya Jannaty, Jingyi Jin, Seung Wook Kim, Gergely Klár, Grace Lam, Shiyi Lan, Laura Leal-Taixe, Anqi Li, Zhaoshuo Li, Chen-Hsuan Lin, Tsung-Yi Lin, Huan Ling, Ming-Yu Liu, Xian Liu, Alice Luo, Qianli Ma, Hanzi Mao, Kaichun Mo, Arsalan Mousavian, Seungjun Nah, Sriharsha Niverty, David Page, Despoina Paschalidou, Zeeshan Patel, Lindsey Pavao, Morteza Ramezanali, Fitsum Reda, Xiaowei Ren, Vasanth Rao Naik Sabavat, Ed Schmerling, Stella Shi, Bartosz Stefaniak, Shitao Tang, Lyne Tchapmi, Przemek Tredak, Wei-Cheng Tseng, Jibin Varghese, Hao Wang, Haoxiang Wang, Heng Wang, Ting-Chun Wang, Fangyin Wei, Xinyue Wei, Jay Zhangjie Wu, Jiashu Xu, Wei Yang, Lin Yen-Chen, Xiaohui Zeng, Yu Zeng, Jing Zhang, Qinsheng Zhang, Yuxuan Zhang, Qingqing Zhao, and Artur Zolkowski. Cosmos world foundation model platform for physical AI. arXiv preprint arXiv:2501.03575, 2025.
- Agrawal et al. (2016) Pulkit Agrawal, Ashvin V Nair, Pieter Abbeel, Jitendra Malik, and Sergey Levine. Learning to poke by poking: Experiential learning of intuitive physics. Advances in Neural Information Processing Systems, 29, 2016.
- Andrychowicz et al. (2017) Marcin Andrychowicz, Filip Wolski, Alex Ray, Jonas Schneider, Rachel Fong, Peter Welinder, Bob McGrew, Josh Tobin, OpenAI Pieter Abbeel, and Wojciech Zaremba. Hindsight experience replay. Advances in Neural Information Processing Systems, 30, 2017.
- Assran et al. (2022) Mahmoud Assran, Randall Balestriero, Quentin Duval, Florian Bordes, Ishan Misra, Piotr Bojanowski, Pascal Vincent, Michael Rabbat, and Nicolas Ballas. The hidden uniform cluster prior in self-supervised learning. arXiv preprint arXiv:2210.07277, 2022.
- Assran et al. (2023) Mahmoud Assran, Quentin Duval, Ishan Misra, Piotr Bojanowski, Pascal Vincent, Michael Rabbat, Yann LeCun, and Nicolas Ballas. Self-supervised learning from images with a joint-embedding predictive architecture. In Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition, pages 15619–15629, 2023.
- Bardes et al. (2024) Adrien Bardes, Quentin Garrido, Jean Ponce, Xinlei Chen, Michael Rabbat, Yann LeCun, Mahmoud Assran, and Nicolas Ballas. Revisiting feature prediction for learning visual representations from video. arXiv preprint arXiv:2404.08471, 2024.
- Bjorck et al. (2025) Johan Bjorck, Fernando Castañeda, Nikita Cherniadev, Xingye Da, Runyu Ding, Linxi “Jim” Fan, Yu Fang, Dieter Fox, Fengyuan Hu, Spencer Huang, Joel Jang, Zhenyu Jiang, Jan Kautz, Kaushil Kundalia, Lawrence Lao, Zhiqi Li, Zongyu Lin, Kevin Lin, Guilin Liu, Edith Llontop, Loic Magne, Ajay Mandlekar, Avnish Narayan, Soroush Nasiriany, Scott Reed, You Liang Tan, Guanzhi Wang, Zu Wang, Jing Wang, Qi Wang, Jiannan Xiang, Yuqi Xie, Yinzhen Xu, Zhenjia Xu, Seonghyeon Ye, Zhiding Yu, Ao Zhang, Hao Zhang, Yizhou Zhao, Ruijie Zheng, and Yuke Zhu. Gr00t n1: An open foundation model for generalist humanoid robots. arXiv preprint arXiv:2503.14734, 2025.
- Black et al. (2024) Kevin Black, Noah Brown, Danny Driess, Adnan Esmail, Michael Equi, Chelsea Finn, Niccolo Fusai, Lachy Groom, Karol Hausman, Brian Ichter, Szymon Jakubczak, Tim Jones, Liyiming Ke, Sergey Levine, Adrian Li-Bell, Mohith Mothukuri, Suraj Nair, Karl Pertsch, Lucy Xiaoyang Shi, James Tanner, Quan Vuong, Anna Walling, Haohuan Wang, and Ury Zhilinsky. π\pi0: A vision-language-action flow model for general robot control, 2024. arXiv preprint arXiv:2410.24164, 2024.
- Black et al. (2025) Kevin Black, Noah Brown, James Darpinian, Karan Dhabalia, Danny Driess, Adnan Esmail, Michael Equi, Chelsea Finn, Niccolo Fusai, Manuel Y. Galliker, Dibya Ghosh, Lachy Groom, Karol Hausman, Brian Ichter, Szymon Jakubczak, Tim Jones, Liyiming Ke, Devin LeBlanc, Sergey Levine, Adrian Li-Bell, Mohith Mothukuri, Suraj Nair, Karl Pertsch, Allen Z. Ren, Lucy Xiaoyang Shi, Laura Smith, Jost Tobias Springenberg, Kyle Stachowicz, James Tanner, Quan Vuong, Homer Walke, Anna Walling, Haohuan Wang, Lili Yu, and Ury Zhilinsky. π0.5\pi_{0.5}: a vision-language-action model with open-world generalization. arXiv preprint arXiv:2504.16054, 2025.
- Bolya et al. (2025) Daniel Bolya, Po-Yao Huang, Peize Sun, Jang Hyun Cho, Andrea Madotto, Chen Wei, Tengyu Ma, Jiale Zhi, Jathushan Rajasegaran, Hanoona Rasheed, Junke Wang, Marco Monteiro, Hu Xu, Shiyu Dong, Nikhila Ravi, Daniel Li, Piotr Dollár, and Christoph Feichtenhofer. Perception encoder: The best visual embeddings are not at the output of the network. arXiv preprint arXiv:2504.13181, 2025.
- Brohan et al. (2023) Anthony Brohan, Noah Brown, Justice Carbajal, Yevgen Chebotar, Xi Chen, Krzysztof Choromanski, Tianli Ding, Danny Driess, Avinava Dubey, Chelsea Finn, Pete Florence, Chuyuan Fu, Montse Gonzalez Arenas, Keerthana Gopalakrishnan, Kehang Han, Karol Hausman, Alexander Herzog, Jasmine Hsu, Brian Ichter, Alex Irpan, Nikhil Joshi, Ryan Julian, Dmitry Kalashnikov, Yuheng Kuang, Isabel Leal, Lisa Lee, Tsang-Wei Edward Lee, Sergey Levine, Yao Lu, Henryk Michalewski, Igor Mordatch, Karl Pertsch, Kanishka Rao, Krista Reymann, Michael Ryoo, Grecia Salazar, Pannag Sanketi, Pierre Sermanet, Jaspiar Singh, Anikait Singh, Radu Soricut, Huong Tran, Vincent Vanhoucke, Quan Vuong, Ayzaan Wahid, Stefan Welker, Paul Wohlhart, Jialin Wu, Fei Xia, Ted Xiao, Peng Xu, Sichun Xu, Tianhe Yu, and Brianna Zitkovich. Rt-2: Vision-language-action models transfer web knowledge to robotic control. arXiv preprint arXiv:2307.15818, 2023.
- Bruce et al. (2024) Jake Bruce, Michael Dennis, Ashley Edwards, Jack Parker-Holder, Yuge Shi, Edward Hughes, Matthew Lai, Aditi Mavalankar, Richie Steigerwald, Chris Apps, Yusuf Aytar, Sarah Bechtle, Feryal Behbahani, Stephanie Chan, Nicolas Heess, Lucy Gonzalez, Simon Osindero, Sherjil Ozair, Scott Reed, Jingwei Zhang, Konrad Zolna, Jeff Clune, Nando de Freitas, Satinder Singh, and Tim Rocktäschel. Genie: Generative interactive environments. In International Conference on Machine Learning, 2024.
- Cai et al. (2024) Mu Cai, Reuben Tan, Jianrui Zhang, Bocheng Zou, Kai Zhang, Feng Yao, Fangrui Zhu, Jing Gu, Yiwu Zhong, Yuzhang Shang, Yao Dou, Jaden Park, Jianfeng Gao, Yong Jae Lee, and Jianwei Yang. Temporalbench: Benchmarking fine-grained temporal understanding for multimodal video models. arXiv preprint arXiv:2410.10818, 2024.
- Carreira et al. (2018) Joao Carreira, Eric Noland, Andras Banki-Horvath, Chloe Hillier, and Andrew Zisserman. A short note about kinetics-600. arXiv preprint arXiv:1808.01340, 2018.
- Carreira et al. (2019) Joao Carreira, Eric Noland, Chloe Hillier, and Andrew Zisserman. A short note on the kinetics-700 human action dataset. arXiv preprint arXiv:1907.06987, 2019.
- Carreira et al. (2024) João Carreira, Dilara Gokay, Michael King, Chuhan Zhang, Ignacio Rocco, Aravindh Mahendran, Thomas Albert Keck, Joseph Heyward, Skanda Koppula, Etienne Pot, Goker Erdogan, Yana Hasson, Yi Yang, Klaus Greff, Guillaume Le Moing, Sjoerd van Steenkiste, Daniel Zoran, Drew A. Hudson, Pedro Vélez, Luisa Polanía, Luke Friedman, Chris Duvarney, Ross Goroshin, Kelsey Allen, Jacob Walker, Rishabh Kabra, Eric Aboussouan, Jennifer Sun, Thomas Kipf, Carl Doersch, Viorica Pătrăucean, Dima Damen, Pauline Luc, Mehdi S. M. Sajjadi, and Andrew Zisserman. Scaling 4d representations. arXiv preprint arXiv:2412.15212, 2024.
- Chatila and Laumond (1985) Raja Chatila and Jean-Paul Laumond. Position referencing and consistent world modeling for mobile robots. In Proceedings of the IEEE International Conference on Robotics and Automation, volume 2, pages 138–145, 1985.
- Chebotar et al. (2021) Yevgen Chebotar, Karol Hausman, Yao Lu, Ted Xiao, Dmitry Kalashnikov, Jake Varley, Alex Irpan, Benjamin Eysenbach, Ryan Julian, Chelsea Finn, and Sergey Levine. Actionable models: Unsupervised offline reinforcement learning of robotic skills. arXiv preprint arXiv:2104.07749, 2021.
- Chen et al. (2024) Zhe Chen, Weiyun Wang, Yue Cao, Yangzhou Liu, Zhangwei Gao, Erfei Cui, Jinguo Zhu, Shenglong Ye, Hao Tian, Zhaoyang Liu, Lixin Gu, Xuehui Wang, Qingyun Li, Yimin Ren, Zixuan Chen, Jiapeng Luo, Jiahao Wang, Tan Jiang, Bo Wang, Conghui He, Botian Shi, Xingcheng Zhang, Han Lv, Yi Wang, Wenqi Shao, Pei Chu, Zhongying Tu, Tong He, Zhiyong Wu, Huipeng Deng, Jiaye Ge, Kai Chen, Kaipeng Zhang, Limin Wang, Min Dou, Lewei Lu, Xizhou Zhu, Tong Lu, Dahua Lin, Yu Qiao, Jifeng Dai, and Wenhai Wang. Expanding performance boundaries of open-source multimodal models with model, data, and test-time scaling. arXiv preprint arXiv:2412.05271, 2024.
- Cho et al. (2025) Jang Hyun Cho, Andrea Madotto, Effrosyni Mavroudi, Triantafyllos Afouras, Tushar Nagarajan, Muhammad Maaz, Yale Song, Tengyu Ma, Shuming Hu, Suyog Jain, Miguel Martin, Huiyu Wang, Hanoona Rasheed, Peize Sun, Po-Yao Huang, Daniel Bolya, Nikhila Ravi, Shashank Jain, Tammy Stark, Shane Moon, Babak Damavandi, Vivian Lee, Andrew Westbury, Salman Khan, Philipp Krähenbühl, Piotr Dollár, Lorenzo Torresani, Kristen Grauman, and Christoph Feichtenhofer. Perceptionlm: Open-access data and models for detailed visual understanding. arXiv preprint arXiv:2504.13180, 2025.
- Clark (2013) Andy Clark. Whatever next? predictive brains, situated agents, and the future of cognitive science. Behavioral and brain sciences, 36(3):181–204, 2013.
- Cores et al. (2024) Daniel Cores, Michael Dorkenwald, Manuel Mucientes, Cees GM Snoek, and Yuki M Asano. Tvbench: Redesigning video-language evaluation. arXiv preprint arXiv:2410.07752, 2024.
- Craik (1967) Kenneth James Williams Craik. The Nature of Explanation, volume 445. CUP Archive, 1967.
- Damen et al. (2022) Dima Damen, Hazel Doughty, Giovanni Maria Farinella, Antonino Furnari, Jian Ma, Evangelos Kazakos, Davide Moltisanti, Jonathan Munro, Toby Perrett, Will Price, and Michael Wray. Rescaling egocentric vision: Collection, pipeline and challenges for epic-kitchens-100. International Journal of Computer Vision (IJCV), 130:33–55, 2022. https://doi.org/10.1007/s11263-021-01531-2.
- Darcet et al. (2024) Timothée Darcet, Maxime Oquab, Julien Mairal, and Piotr Bojanowski. Vision transformers need registers. In The Twelfth International Conference on Learning Representations, 2024.
- Das et al. (2020) Neha Das, Sarah Bechtle, Todor Davchev, Dinesh Jayaraman, Akshara Rai, and Franziska Meier. Model-based inverse reinforcement learning from visual demonstration. In Conference on Robot Learning (CoRL), 2020.
- Deng et al. (2009) Jia Deng, Wei Dong, Richard Socher, Li-Jia Li, Kai Li, and Li Fei-Fei. Imagenet: A large-scale hierarchical image database. In Proceedings of the IEEE Conference on Computer Vision and Pattern Recognition, pages 248–255, 2009.
- Dosovitskiy et al. (2020) Alexey Dosovitskiy, Lucas Beyer, Alexander Kolesnikov, Dirk Weissenborn, Xiaohua Zhai, Thomas Unterthiner, Mostafa Dehghani, Matthias Minderer, Georg Heigold, Sylvain Gelly, Jakob Uszkoreit, and Neil Houlsby. An image is worth 16x16 words: Transformers for image recognition at scale. arXiv preprint arXiv:2010.11929, 2020.
- Driess et al. (2023) Danny Driess, Fei Xia, Mehdi S. M. Sajjadi, Corey Lynch, Aakanksha Chowdhery, Brian Ichter, Ayzaan Wahid, Jonathan Tompson, Quan Vuong, Tianhe Yu, Wenlong Huang, Yevgen Chebotar, Pierre Sermanet, Daniel Duckworth, Sergey Levine, Vincent Vanhoucke, Karol Hausman, Marc Toussaint, Klaus Greff, Andy Zeng, Igor Mordatch, and Pete Florence. PaLM-E: An embodied multimodal language model. arXiv preprint arXiv:2023.03378, 2023.
- Du et al. (2023) Yilun Du, Sherry Yang, Bo Dai, Hanjun Dai, Ofir Nachum, Josh Tenenbaum, Dale Schuurmans, and Pieter Abbeel. Learning universal policies via text-guided video generation. Advances in Neural Information Processing Systems, 36:9156–9172, 2023.
- Du et al. (2024) Yilun Du, Sherry Yang, Pete Florence, Fei Xia, Ayzaan Wahid, Brian Ichter, Pierre Sermanet, Tianhe Yu, Pieter Abbeel, Joshua B. Tenenbaum, Leslie Pack Kaelbling, Andy Zeng, and Jonathan Tompson. Video language planning. ICLR, 2024.
- Ebert et al. (2017) Frederik Ebert, Chelsea Finn, Alex X Lee, and Sergey Levine. Self-supervised visual planning with temporal skip connections. CoRL, 12(16):23, 2017.
- Ebert et al. (2018) Frederik Ebert, Chelsea Finn, Sudeep Dasari, Annie Xie, Alex Lee, and Sergey Levine. Visual foresight: Model-based deep reinforcement learning for vision-based robotic control. arXiv preprint arXiv:1812.00568, 2018.
- Fan et al. (2025) David Fan, Shengbang Tong, Jiachen Zhu, Koustuv Sinha, Zhuang Liu, Xinlei Chen, Michael Rabbat, Nicolas Ballas, Yann LeCun, Amir Bar, and Saining Xie. Scaling language-free visual representation learning. arXiv preprint arXiv:2504.01017, 2025.
- Fini et al. (2024) Enrico Fini, Mustafa Shukor, Xiujun Li, Philipp Dufter, Michal Klein, David Haldimann, Sai Aitharaju, Victor Guilherme Turrisi da Costa, Louis Béthune, Zhe Gan, Alexander T Toshev, Marcin Eichner, Moin Nabi, Yinfei Yang, Joshua M. Susskind, and Alaaeldin El-Nouby. Multimodal autoregressive pre-training of large vision encoders. arXiv preprint arXiv:2411.14402, 2024.
- Finn and Levine (2017) Chelsea Finn and Sergey Levine. Deep visual foresight for planning robot motion. In 2017 IEEE international conference on robotics and automation (ICRA), pages 2786–2793. IEEE, 2017.
- Finn et al. (2016) Chelsea Finn, Ian Goodfellow, and Sergey Levine. Unsupervised learning for physical interaction through video prediction. Advances in Neural Information Processing Systems, 29, 2016.
- Fragkiadaki et al. (2015) Katerina Fragkiadaki, Pulkit Agrawal, Sergey Levine, and Jitendra Malik. Learning visual predictive models of physics for playing billiards. arXiv preprint arXiv:1511.07404, 2015.
- Friston (2010) Karl Friston. The free-energy principle: a unified brain theory? Nature Reviews Neuroscience, 11(2):127–138, 2010.
- Gao et al. (2024) Leo Gao, Jonathan Tow, Baber Abbasi, Stella Biderman, Sid Black, Anthony DiPofi, Charles Foster, Laurence Golding, Jeffrey Hsu, Alain Le Noac’h, Haonan Li, Kyle McDonell, Niklas Muennighoff, Chris Ociepa, Jason Phang, Laria Reynolds, Hailey Schoelkopf, Aviya Skowron, Lintang Sutawika, Eric Tang, Anish Thite, Ben Wang, Kevin Wang, and Andy Zou. A framework for few-shot language model evaluation, 07 2024. https://zenodo.org/records/12608602.
- Ghosh et al. (2019) Dibya Ghosh, Abhishek Gupta, Ashwin Reddy, Justin Fu, Coline Devin, Benjamin Eysenbach, and Sergey Levine. Learning to reach goals via iterated supervised learning. arXiv preprint arXiv:1912.06088, 2019.
- Gibson (1979) James J Gibson. The ecological approach to visual perception: classic edition. Psychology press, 1979.
- Goyal et al. (2017) Raghav Goyal, Samira Ebrahimi Kahou, Vincent Michalski, Joanna Materzyńska, Susanne Westphal, Heuna Kim, Valentin Haenel, Ingo Fruend, Peter Yianilos, Moritz Mueller-Freitag, Florian Hoppe, Christian Thurau, Ingo Bax, and Roland Memisevic. The ”something something” video database for learning and evaluating visual common sense. In Proceedings of the IEEE international conference on computer vision, pages 5842–5850, 2017.
- Grattafiori et al. (2024) Aaron Grattafiori, Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, Ahmad Al-Dahle, Aiesha Letman, Akhil Mathur, Alan Schelten, Alex Vaughan, et al. The llama 3 herd of models. arXiv preprint arXiv:2407.21783, 2024.
- Grill et al. (2020) Jean-Bastien Grill, Florian Strub, Florent Altché, Corentin Tallec, Pierre H. Richemond, Elena Buchatskaya, Carl Doersch, Bernardo Avila Pires, Zhaohan Daniel Guo, Mohammad Gheshlaghi Azar, Bilal Piot, Koray Kavukcuoglu, Rémi Munos, and Michal Valko. Bootstrap your own latent-a new approach to self-supervised learning. Advances in Neural Information Processing Systems, 33:21271–21284, 2020.
- Gupta et al. (2022) Agrim Gupta, Stephen Tian, Yunzhi Zhang, Jiajun Wu, Roberto Martín-Martín, and Li Fei-Fei. Maskvit: Masked visual pre-training for video prediction. arXiv preprint arXiv:2206.11894, 2022.
- Ha and Schmidhuber (2018) David Ha and Jürgen Schmidhuber. World models. arXiv preprint arXiv:1803.10122, 2018.
- Hafner et al. (2019a) Danijar Hafner, Timothy Lillicrap, Jimmy Ba, and Mohammad Norouzi. Dream to control: Learning behaviors by latent imagination. arXiv preprint arXiv:1912.01603, 2019a.
- Hafner et al. (2019b) Danijar Hafner, Timothy Lillicrap, Ian Fischer, Ruben Villegas, David Ha, Honglak Lee, and James Davidson. Learning latent dynamics for planning from pixels. In International conference on machine learning, pages 2555–2565. PMLR, 2019b.
- Hafner et al. (2023) Danijar Hafner, Jurgis Pasukonis, Jimmy Ba, and Timothy Lillicrap. Mastering diverse domains through world models. arXiv preprint arXiv:2301.04104, 2023.
- Hägele et al. (2024) Alex Hägele, Elie Bakouch, Atli Kosson, Loubna Ben Allal, Leandro Von Werra, and Martin Jaggi. Scaling laws and compute-optimal training beyond fixed training durations. Advances in Neural Information Processing Systems, 37:76232–76264, 2024.
- Hansen et al. (2022) Nicklas Hansen, Xiaolong Wang, and Hao Su. Temporal difference learning for model predictive control. arXiv preprint arXiv:2203.04955, 2022.
- Hansen et al. (2023) Nicklas Hansen, Hao Su, and Xiaolong Wang. Td-mpc2: Scalable, robust world models for continuous control. arXiv preprint arXiv:2310.16828, 2023.
- Hill (1979) John Hill. Real time control of a robot with a mobile camera. In Proc. 9th Int. Symp. on Industrial Robots, pages 233–245, 1979.
- Hu et al. (2023) Anthony Hu, Lloyd Russell, Hudson Yeo, Zak Murez, George Fedoseev, Alex Kendall, Jamie Shotton, and Gianluca Corrado. Gaia-1: A generative world model for autonomous driving. arXiv preprint arXiv:2309.17080, 2023.
- Hu et al. (2024) Edward S Hu, Kwangjun Ahn, Qinghua Liu, Haoran Xu, Manan Tomar, Ada Langford, Dinesh Jayaraman, Alex Lamb, and John Langford. Learning to achieve goals with belief state transformers. arXiv preprint arXiv:2410.23506, 2024.
- Jaegle et al. (2021) Andrew Jaegle, Sebastian Borgeaud, Jean-Baptiste Alayrac, Carl Doersch, Catalin Ionescu, David Ding, Skanda Koppula, Daniel Zoran, Andrew Brock, Evan Shelhamer, Olivier Hénaff, Matthew M. Botvinick, Andrew Zisserman, Oriol Vinyals, and Joāo Carreira. Perceiver io: A general architecture for structured inputs & outputs. arXiv preprint arXiv:2107.14795, 2021.
- Jang et al. (2022) Eric Jang, Alex Irpan, Mohi Khansari, Daniel Kappler, Frederik Ebert, Corey Lynch, Sergey Levine, and Chelsea Finn. Bc-z: Zero-shot task generalization with robotic imitation learning. In Conference on Robot Learning, pages 991–1002. PMLR, 2022.
- Kay et al. (2017) Will Kay, Joao Carreira, Karen Simonyan, Brian Zhang, Chloe Hillier, Sudheendra Vijayanarasimhan, Fabio Viola, Tim Green, Trevor Back, Paul Natsev, Mustafa Suleyman, and Andrew Zisserman. The kinetics human action video dataset. arXiv preprint arXiv:1705.06950, 2017.
- Khazatsky et al. (2024) Alexander Khazatsky, Karl Pertsch, Suraj Nair, Ashwin Balakrishna, Sudeep Dasari, Siddharth Karamcheti, Soroush Nasiriany, Mohan Kumar Srirama, Lawrence Yunliang Chen, Kirsty Ellis, Peter David Fagan, Joey Hejna, Masha Itkina, Marion Lepert, Yecheng Jason Ma, Patrick Tree Miller, Jimmy Wu, Suneel Belkhale, Shivin Dass, Huy Ha, Arhan Jain, Abraham Lee, Youngwoon Lee, Marius Memmel, Sungjae Park, Ilija Radosavovic, Kaiyuan Wang, Albert Zhan, Kevin Black, Cheng Chi, Kyle Beltran Hatch, Shan Lin, Jingpei Lu, Jean Mercat, Abdul Rehman, Pannag R Sanketi, Archit Sharma, Cody Simpson, Quan Vuong, Homer Rich Walke, Blake Wulfe, Ted Xiao, Jonathan Heewon Yang, Arefeh Yavary, Tony Z. Zhao, Christopher Agia, Rohan Baijal, Mateo Guaman Castro, Daphne Chen, Qiuyu Chen, Trinity Chung, Jaimyn Drake, Ethan Paul Foster, Jensen Gao, Vitor Guizilini, David Antonio Herrera, Minho Heo, Kyle Hsu, Jiaheng Hu, Muhammad Zubair Irshad, Donovon Jackson, Charlotte Le, Yunshuang Li, Kevin Lin, Roy Lin, Zehan Ma, Abhiram Maddukuri, Suvir Mirchandani, Daniel Morton, Tony Nguyen, Abigail O’Neill, Rosario Scalise, Derick Seale, Victor Son, Stephen Tian, Emi Tran, Andrew E. Wang, Yilin Wu, Annie Xie, Jingyun Yang, Patrick Yin, Yunchu Zhang, Osbert Bastani, Glen Berseth, Jeannette Bohg, Ken Goldberg, Abhinav Gupta, Abhishek Gupta, Dinesh Jayaraman, Joseph J Lim, Jitendra Malik, Roberto Martín-Martín, Subramanian Ramamoorthy, Dorsa Sadigh, Shuran Song, Jiajun Wu, Michael C. Yip, Yuke Zhu, Thomas Kollar, Sergey Levine, and Chelsea Finn. Droid: A large-scale in-the-wild robot manipulation dataset. arXiv preprint arXiv:2403.12945, 2024.
- Kim et al. (2024) Moo Jin Kim, Karl Pertsch, Siddharth Karamcheti, Ted Xiao, Ashwin Balakrishna, Suraj Nair, Rafael Rafailov, Ethan Foster, Grace Lam, Pannag Sanketi, Quan Vuong, Thomas Kollar, Benjamin Burchfiel, Russ Tedrake, Dorsa Sadigh, Sergey Levine, Percy Liang, and Chelsea Finn. Openvla: An open-source vision-language-action model. arXiv preprint arXiv:2406.09246, 2024.
- Krojer et al. (2024) Benno Krojer, Mojtaba Komeili, Candace Ross, Quentin Garrido, Koustuv Sinha, Nicolas Ballas, and Mido Assran. A shortcut-aware video-qa benchmark for physical understanding via minimal video pairs. preprint, 2024.
- Lancaster et al. (2024) Patrick Lancaster, Nicklas Hansen, Aravind Rajeswaran, and Vikash Kumar. Modem-v2: Visuo-motor world models for real-world robot manipulation. In IEEE International Conference on Robotics and Automation (ICRA), pages 7530–7537, 2024.
- LeCun (2022) Yann LeCun. A path towards autonomous machine intelligence version 0.9.2, 2022-06-27. Open Review, 62(1):1–62, 2022.
- Lee et al. (2020) Joonho Lee, Jemin Hwangbo, Lorenz Wellhausen, Vladlen Koltun, and Marco Hutter. Learning quadrupedal locomotion over challenging terrain. Science Robotics, 5(47):eabc5986, 2020.
- Li et al. (2024a) Bo Li, Peiyuan Zhang, Kaichen Zhang, Fanyi Pu, Xinrun Du, Yuhao Dong, Haotian Liu, Yuanhan Zhang, Ge Zhang, Chunyuan Li, and Ziwei Liu. Lmms-eval: Accelerating the development of large multimoal models, March 2024a. https://github.com/EvolvingLMMs-Lab/lmms-eval.
- Li et al. (2024b) Bo Li, Yuanhan Zhang, Dong Guo, Renrui Zhang, Feng Li, Hao Zhang, Kaichen Zhang, Peiyuan Zhang, Yanwei Li, Ziwei Liu, and Chunyuan Li. Llava-onevision: Easy visual task transfer. arXiv preprint arXiv:2408.03326, 2024b.
- Li et al. (2024c) Kunchang Li, Yali Wang, Yinan He, Yizhuo Li, Yi Wang, Yi Liu, Zun Wang, Jilan Xu, Guo Chen, Ping Luo, Limin Wang, and Yu Qiao. Mvbench: A comprehensive multi-modal video understanding benchmark. In Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition, pages 22195–22206, 2024c.
- Li et al. (2018) Yingwei Li, Yi Li, and Nuno Vasconcelos. Resound: Towards action recognition without representation bias. In Proceedings of the European Conference on Computer Vision (ECCV), pages 513–528, 2018.
- Lin et al. (2017) Tsung-Yi Lin, Priya Goyal, Ross Girshick, Kaiming He, and Piotr Dollár. Focal loss for dense object detection. In Proceedings of the IEEE international conference on computer vision, pages 2980–2988, 2017.
- Liu et al. (2022) Fangchen Liu, Hao Liu, Aditya Grover, and Pieter Abbeel. Masked autoencoding for scalable and generalizable decision making. Advances in Neural Information Processing Systems, 35:12608–12618, 2022.
- Liu et al. (2024a) Haotian Liu, Chunyuan Li, Yuheng Li, and Yong Jae Lee. Improved baselines with visual instruction tuning. In Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition, pages 26296–26306, 2024a.
- Liu et al. (2024b) Haotian Liu, Chunyuan Li, Yuheng Li, Bo Li, Yuanhan Zhang, Sheng Shen, and Yong Jae Lee. Llava-next: Improved reasoning, ocr, and world knowledge, January 2024b. https://llava-vl.github.io/blog/2024-01-30-llava-next/.
- Liu et al. (2024c) Yuanxin Liu, Shicheng Li, Yi Liu, Yuxiang Wang, Shuhuai Ren, Lei Li, Sishuo Chen, Xu Sun, and Lu Hou. TempCompass: Do video LLMs really understand videos? arXiv preprint arXiv:2403.00476, 2024c.
- Liu et al. (2024d) Zhijian Liu, Ligeng Zhu, Baifeng Shi, Zhuoyang Zhang, Yuming Lou, Shang Yang, Haocheng Xi, Shiyi Cao, Yuxian Gu, Dacheng Li, Xiuyu Li, Yunhao Fang, Yukang Chen, Cheng-Yu Hsieh, De-An Huang, An-Chieh Cheng, Vishwesh Nath, Jinyi Hu, Sifei Liu, Ranjay Krishna, Daguang Xu, Xiaolong Wang, Pavlo Molchanov, Jan Kautz, Hongxu Yin, Song Han, and Yao Lu. NVILA: Efficient frontier visual language models. arXiv preprint arXiv:2412.04468, 2024d.
- Loshchilov and Hutter (2016) Ilya Loshchilov and Frank Hutter. SGDR: Stochastic gradient descent with warm restarts. arXiv preprint arXiv:1608.03983, 2016.
- Loshchilov and Hutter (2017) Ilya Loshchilov and Frank Hutter. Decoupled weight decay regularization. arXiv preprint arXiv:1711.05101, 2017.
- Lynch et al. (2020) Corey Lynch, Mohi Khansari, Ted Xiao, Vikash Kumar, Jonathan Tompson, Sergey Levine, and Pierre Sermanet. Learning latent plans from play. In Conference on Robot Learning, pages 1113–1132. PMLR, 2020.
- Manuelli et al. (2020) Lucas Manuelli, Yunzhu Li, Pete Florence, and Russ Tedrake. Keypoints into the future: Self-supervised correspondence in model-based reinforcement learning. arXiv preprint arXiv:2009.05085, 2020.
- Materzynska et al. (2019) Joanna Materzynska, Guillaume Berger, Ingo Bax, and Roland Memisevic. The jester dataset: A large-scale video dataset of human gestures. In Proceedings of the IEEE/CVF international conference on computer vision workshops, pages 0–0, 2019.
- Miech et al. (2019) Antoine Miech, Dimitri Zhukov, Jean-Baptiste Alayrac, Makarand Tapaswi, Ivan Laptev, and Josef Sivic. HowTo100m: Learning a text-video embedding by watching hundred million narrated video clips. In Proceedings of the IEEE/CVF International Conference on Computer Vision, pages 2630–2640, 2019.
- Mittal et al. (2024) Himangi Mittal, Nakul Agarwal, Shao-Yuan Lo, and Kwonjoon Lee. Can’t make an omelette without breaking some eggs: Plausible action anticipation using large video-language models. In Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition, pages 18580–18590, 2024.
- Nagabandi et al. (2020) Anusha Nagabandi, Kurt Konolige, Sergey Levine, and Vikash Kumar. Deep dynamics models for learning dexterous manipulation. In Conference on robot learning, pages 1101–1112. PMLR, 2020.
- Nair et al. (2022) Suraj Nair, Aravind Rajeswaran, Vikash Kumar, Chelsea Finn, and Abhinav Gupta. R3m: A universal visual representation for robot manipulation. In Conference on Robot Learning (CoRL), 2022.
- Nortmann et al. (2015) Nora Nortmann, Sascha Rekauzke, Selim Onat, Peter König, and Dirk Jancke. Primary visual cortex represents the difference between past and present. Cerebral Cortex, 25(6):1427–1440, 2015.
- Octo Model Team et al. (2024) Octo Model Team, Dibya Ghosh, Homer Walke, Karl Pertsch, Kevin Black, Oier Mees, Sudeep Dasari, Joey Hejna, Tobias Kreiman, Charles Xu, Jianlan Luo, You Liang Tan, Lawrence Yunliang Chen, Pannag Sanketi, Quan Vuong, Ted Xiao, Dorsa Sadigh, Chelsea Finn, and Sergey Levine. Octo: An open-source generalist robot policy. arXiv preprint arXiv:2405.12213, 2024.
- Oquab et al. (2023) Maxime Oquab, Timothée Darcet, Théo Moutakanni, Huy Vo, Marc Szafraniec, Vasil Khalidov, Pierre Fernandez, Daniel Haziza, Francisco Massa, Alaaeldin El-Nouby, Mahmoud Assran, Nicolas Ballas, Wojciech Galuba, Russell Howes, Po-Yao Huang, Shang-Wen Li, Ishan Misra, Michael Rabbat, Vasu Sharma, Gabriel Synnaeve, Hu Xu, Hervé Jégou, Julien Mairal, Patrick Labatut, Armand Joulin, and Piotr Bojanowski. DINOv2: Learning robust visual features without supervision. arXiv preprint arXiv:2304.07193, 2023.
- Pătrăucean et al. (2023) Viorica Pătrăucean, Lucas Smaira, Ankush Gupta, Adrià Recasens Continente, Larisa Markeeva, Dylan Banarse, Skanda Koppula, Joseph Heyward, Mateusz Malinowski, Yi Yang, Carl Doersch, Tatiana Matejovicova, Yury Sulsky, Antoine Miech, Alex Frechette, Hanna Klimczak, Raphael Koster, Junlin Zhang, Stephanie Winkler, Yusuf Aytar, Simon Osindero, Dima Damen, Andrew Zisserman, and João Carreira. Perception test: A diagnostic benchmark for multimodal video models. Advances in Neural Information Processing Systems, 36:42748–42761, 2023.
- Qwen Team et al. (2025) Qwen Team, Shuai Bai, Keqin Chen, Xuejing Liu, Jialin Wang, Wenbin Ge, Sibo Song, Kai Dang, Peng Wang, Shijie Wang, Jun Tang, Humen Zhong, Yuanzhi Zhu, Mingkun Yang, Zhaohai Li, Jianqiang Wan, Pengfei Wang, Wei Ding, Zheren Fu, Yiheng Xu, Jiabo Ye, Xi Zhang, Tianbao Xie, Zesen Cheng, Hang Zhang, Zhibo Yang, Haiyang Xu, Junyang Lin, An Yang, Binyuan Hui, Bowen Yu, Chen Cheng, Dayiheng Liu, Fan Hong, Fei Huang, Jiawei Liu, Jin Xu, Jianhong Tu, Jianyuan Zeng, Jie Zhang, Jinkai Wang, Jianwei Zhang, Jingren Zhou, Kexin Yang, Mei Li, Ming Yan, Na Ni, Rui Men, Songtao Jiang, Xiaodong Deng, Xiaoming Huang, Ximing Zhou, Xingzhang Ren, Yang Fan, Yichang Zhang, Yikai Zhu, Yuqiong Liu, and Zhifang Guo. Qwen2.5-vl technical report. arXiv preprint arXiv:2502.13923, 2025.
- Radford et al. (2021) Alec Radford, Jong Wook Kim, Chris Hallacy, Aditya Ramesh, Gabriel Goh, Sandhini Agarwal, Girish Sastry, Amanda Askell, Pamela Mishkin, Jack Clark, Gretchen Krueger, and Ilya Sutskever. Learning transferable visual models from natural language supervision. In International Conference on Machine Learning, pages 8748–8763, 2021.
- Rajasegaran et al. (2025) Jathushan Rajasegaran, Ilija Radosavovic, Rahul Ravishankar, Yossi Gandelsman, Christoph Feichtenhofer, and Jitendra Malik. An empirical study of autoregressive pre-training from videos. arXiv preprint arXiv:2501.05453, 2025.
- Rao and Ballard (1999) Rajesh PN Rao and Dana H Ballard. Predictive coding in the visual cortex: a functional interpretation of some extra-classical receptive-field effects. Nature Neuroscience, 2(1):79–87, 1999.
- Roy et al. (2024) Debaditya Roy, Ramanathan Rajendiran, and Basura Fernando. Interaction region visual transformer for egocentric action anticipation. In Proceedings of the IEEE/CVF Winter Conference on Applications of Computer Vision, pages 6740–6750, 2024.
- Rubinstein (1997) Reuven Y. Rubinstein. Optimization of computer simulation models with rare events. European Journal of Operations Research, 99:89–112, 1997.
- Russell et al. (2025) Lloyd Russell, Anthony Hu, Lorenzo Bertoni, George Fedoseev, Jamie Shotton, Elahe Arani, and Gianluca Corrado. Gaia-2: A controllable multi-view generative world model for autonomous driving. arXiv preprint arXiv:2503.20523, 2025.
- Samsami et al. (2024) Mohammad Reza Samsami, Artem Zholus, Janarthanan Rajendran, and Sarath Chandar. Mastering memory tasks with world models. In International Conference on Learning Representations, 2024.
- Schrittwieser et al. (2020) Julian Schrittwieser, Ioannis Antonoglou, Thomas Hubert, Karen Simonyan, Laurent Sifre, Simon Schmitt, Arthur Guez, Edward Lockhart, Demis Hassabis, Thore Graepel, Timothy Lillicrap, and David Silver. Mastering atari, go, chess and shogi by planning with a learned model. Nature, 588(7839):604–609, 2020.
- Shangguan et al. (2024) Ziyao Shangguan, Chuhan Li, Yuxuan Ding, Yanan Zheng, Yilun Zhao, Tesca Fitzgerald, and Arman Cohan. Tomato: Assessing visual temporal reasoning capabilities in multimodal foundation models. arXiv preprint arXiv:2410.23266, 2024.
- Sobal et al. (2025) Vlad Sobal, Wancong Zhang, Kynghyun Cho, Randall Balestriero, Tim GJ Rudner, and Yann LeCun. Learning from reward-free offline data: A case for planning with latent dynamics models. arXiv preprint arXiv:2502.14819, 2025.
- Su et al. (2024) Jianlin Su, Murtadha Ahmed, Yu Lu, Shengfeng Pan, Wen Bo, and Yunfeng Liu. Roformer: Enhanced transformer with rotary position embedding. Neurocomputing, 568:127063, 2024.
- Sutton and Barto (1981) Richard S Sutton and Andrew G. Barto. An adaptive network that constructs and uses and internal model of its world. Cognition and Brain Theory, 4(3):217–246, 1981.
- Sutton and Barto (1998) Richard S Sutton and Andrew G Barto. Reinforcement learning: An introduction, volume 1. MIT Press, Cambridge, USA, 1998.
- Tang et al. (2019) Yansong Tang, Dajun Ding, Yongming Rao, Yu Zheng, Danyang Zhang, Lili Zhao, Jiwen Lu, and Jie Zhou. CoIN: A large-scale dataset for comprehensive instructional video analysis. In Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition, pages 1207–1216, 2019.
- Tomar et al. (2024) Manan Tomar, Philippe Hansen-Estruch, Philip Bachman, Alex Lamb, John Langford, Matthew E Taylor, and Sergey Levine. Video occupancy models. arXiv preprint arXiv:2407.09533, 2024.
- Tong et al. (2024) Shengbang Tong, Ellis Brown, Penghao Wu, Sanghyun Woo, Manoj Middepogu, Sai Charitha Akula, Jihan Yang, Shusheng Yang, Adithya Iyer, Xichen Pan, Ziteng Wang, Rob Fergus, Yann LeCun, and Saining Xie. Cambrian-1: A fully open, vision-centric exploration of multimodal llms. Advances in Neural Information Processing Systems, 37:87310–87356, 2024.
- Touvron et al. (2019) Hugo Touvron, Andrea Vedaldi, Matthijs Douze, and Hervé Jégou. Fixing the train-test resolution discrepancy. Advances in Neural Information Processing Systems, 32, 2019.
- Tschannen et al. (2025) Michael Tschannen, Alexey Gritsenko, Xiao Wang, Muhammad Ferjad Naeem, Ibrahim Alabdulmohsin, Nikhil Parthasarathy, Talfan Evans, Lucas Beyer, Ye Xia, Basil Mustafa, Olivier Hénaff, Jeremiah Harmsen, Andreas Steiner, and Xiaohua Zhai. SigLIP 2: Multilingual vision-language encoders with improved semantic understanding, localization, and dense features. arXiv preprint arXiv:2502.14786, 2025.
- Vaswani et al. (2017) Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N Gomez, Łukasz Kaiser, and Illia Polosukhin. Attention is all you need. Advances in Neural Information Processing Systems, 30, 2017.
- Videau et al. (2024) Mathurin Videau, Badr Youbi Idrissi, Daniel Haziza, Luca Wehrstedt, Jade Copet, Olivier Teytaud, and David Lopez-Paz. Meta Lingua: A minimal PyTorch LLM training library, 2024. https://github.com/facebookresearch/lingua.
- Wadekar et al. (2024) Shakti N Wadekar, Abhishek Chaurasia, Aman Chadha, and Eugenio Culurciello. The evolution of multimodal model architectures. arXiv preprint arXiv:2405.17927, 2024.
- Wang et al. (2023) Limin Wang, Bingkun Huang, Zhiyu Zhao, Zhan Tong, Yinan He, Yi Wang, Yali Wang, and Yu Qiao. Videomae v2: Scaling video masked autoencoders with dual masking. In Proceedings of the IEEE/CVF conference on computer vision and pattern recognition, pages 14549–14560, 2023.
- Wang et al. (2024a) Peng Wang, Shuai Bai, Sinan Tan, Shijie Wang, Zhihao Fan, Jinze Bai, Keqin Chen, Xuejing Liu, Jialin Wang, Wenbin Ge, Yang Fan, Kai Dang, Mengfei Du, Xuancheng Ren, Rui Men, Dayiheng Liu, Chang Zhou, Jingren Zhou, and Junyang Lin. Qwen2-vl: Enhancing vision-language model’s perception of the world at any resolution. arXiv preprint arXiv:2409.12191, 2024a.
- Wang et al. (2024b) Yi Wang, Kunchang Li, Xinhao Li, Jiashuo Yu, Yinan He, Chenting Wang, Guo Chen, Baoqi Pei, Ziang Yan, Rongkun Zheng, Jilan Xu, Zun Wang, Yansong Shi, Tianxiang Jiang, Songze Li, Hongjie Zhang, Yifei Huang, Yu Qiao, Yali Wang, and Limin Wang. Internvideo2: Scaling foundation models for multimodal video understanding. In European Conference on Computer Vision, pages 396–416. Springer, 2024b.
- Watter et al. (2015) Manuel Watter, Jost Springenberg, Joschka Boedecker, and Martin Riedmiller. Embed to control: A locally linear latent dynamics model for control from raw images. Advances in Neural Information Processing Systems, 28, 2015.
- Wolpert and Ghahramani (2000) Daniel M Wolpert and Zoubin Ghahramani. Computational principles of movement neuroscience. Nature neuroscience, 3(11):1212–1217, 2000.
- Wu et al. (2023a) Hongtao Wu, Ya Jing, Chilam Cheang, Guangzeng Chen, Jiafeng Xu, Xinghang Li, Minghuan Liu, Hang Li, and Tao Kong. Unleashing large-scale video generative pre-training for visual robot manipulation. arXiv preprint arXiv:2312.13139, 2023a.
- Wu et al. (2023b) Philipp Wu, Alejandro Escontrela, Danijar Hafner, Pieter Abbeel, and Ken Goldberg. Daydreamer: World models for physical robot learning. In Conference on robot learning, pages 2226–2240. PMLR, 2023b.
- Yang et al. (2024a) An Yang, Baosong Yang, Binyuan Hui, Bo Zheng, Bowen Yu, Chang Zhou, Chengpeng Li, Chengyuan Li, Dayiheng Liu, Fei Huang, Guanting Dong, Haoran Wei, Huan Lin, Jialong Tang, Jialin Wang, Jian Yang, Jianhong Tu, Jianwei Zhang, Jianxin Ma, Jianxin Yang, Jin Xu, Jingren Zhou, Jinze Bai, Jinzheng He, Junyang Lin, Kai Dang, Keming Lu, Keqin Chen, Kexin Yang, Mei Li, Mingfeng Xue, Na Ni, Pei Zhang, Peng Wang, Ru Peng, Rui Men, Ruize Gao, Runji Lin, Shijie Wang, Shuai Bai, Sinan Tan, Tianhang Zhu, Tianhao Li, Tianyu Liu, Wenbin Ge, Xiaodong Deng, Xiaohuan Zhou, Xingzhang Ren, Xinyu Zhang, Xipin Wei, Xuancheng Ren, Xuejing Liu, Yang Fan, Yang Yao, Yichang Zhang, Yu Wan, Yunfei Chu, Yuqiong Liu, Zeyu Cui, Zhenru Zhang, Zhifang Guo, and Zhihao Fan. Qwen2 technical report. arXiv preprint arXiv:2407.10671, 2024a.
- Yang et al. (2024b) Mengjiao Yang, Yilun Du, Kamyar Ghasemipour, Jonathan Tompson, Dale Schuurmans, and Pieter Abbeel. Learning interactive real-world simulators. In International Conference on Learning Representations, 2024b.
- Yen-Chen et al. (2020) Lin Yen-Chen, Maria Bauza, and Phillip Isola. Experience-embedded visual foresight. In Conference on Robot Learning, pages 1015–1024. PMLR, 2020.
- Yuan et al. (2025) Liping Yuan, Jiawei Wang, Haomiao Sun, Yuchen Zhang, and Yuan Lin. Tarsier2: Advancing large vision-language models from detailed video description to comprehensive video understanding. arXiv preprint arXiv:2501.07888, 2025.
- Zellers et al. (2022) Rowan Zellers, Jiasen Lu, Ximing Lu, Youngjae Yu, Yanpeng Zhao, Mohammadreza Salehi, Aditya Kusupati, Jack Hessel, Ali Farhadi, and Yejin Choi. Merlot reserve: Neural script knowledge through vision and language and sound. In Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition, pages 16375–16387, 2022.
- Zhai et al. (2022) Xiaohua Zhai, Alexander Kolesnikov, Neil Houlsby, and Lucas Beyer. Scaling vision transformers. In Proceedings of the IEEE/CVF conference on computer vision and pattern recognition, pages 12104–12113, 2022.
- Zhang et al. (2023) Hang Zhang, Xin Li, and Lidong Bing. Video-llama: An instruction-tuned audio-visual language model for video understanding. arXiv preprint arXiv:2306.02858, 2023.
- Zhang et al. (2024a) Kaichen Zhang, Bo Li, Peiyuan Zhang, Fanyi Pu, Joshua Adrian Cahyono, Kairui Hu, Shuai Liu, Yuanhan Zhang, Jingkang Yang, Chunyuan Li, and Ziwei Liu. Lmms-eval: Reality check on the evaluation of large multimodal models. arXiv preprint arXiv:2407.12772, 2024a.
- Zhang et al. (2024b) Yuanhan Zhang, Bo Li, Haotian Liu, Yong jae Lee, Liangke Gui, Di Fu, Jiashi Feng, Ziwei Liu, and Chunyuan Li. LLaVA-NeXT: A strong zero-shot video understanding model, April 2024b. https://llava-vl.github.io/blog/2024-04-30-llava-next-video/.
- Zhang et al. (2024c) Yuanhan Zhang, Jinming Wu, Wei Li, Bo Li, Zejun Ma, Ziwei Liu, and Chunyuan Li. Video instruction tuning with synthetic data. arXiv preprint arXiv:2410.02713, 2024c.
- Zhao et al. (2024) Long Zhao, Nitesh B. Gundavarapu, Liangzhe Yuan, Hao Zhou, Shen Yan, Jennifer J. Sun, Luke Friedman, Rui Qian, Tobias Weyand, Yue Zhao, Rachel Hornung, Florian Schroff, Ming-Hsuan Yang, David A. Ross, Huisheng Wang, Hartwig Adam, Mikhail Sirotenko, Ting Liu, and Boqing Gong. VideoPrism: A foundational visual encoder for video understanding. arXiv preprint arXiv:2402.13217, 2024.
- Zhao et al. (2025) Qingqing Zhao, Yao Lu, Moo Jin Kim, Zipeng Fu, Zhuoyang Zhang, Yecheng Wu, Zhaoshuo Li, Qianli Ma, Song Han, Chelsea Finn, Ankur Handa, Ming-Yu Liu, Donglai Xiang, Gordon Wetzstein, and Tsung-Yi Lin. CoT-VLA: Visual chain-of-thought reasoning for vision-language-action models. arXiv preprint arXiv:2503.22020, 2025.
- Zheng et al. (2025) Ruijie Zheng, Jing Wang, Scott Reed, Johan Bjorck, Yu Fang, Fengyuan Hu, Joel Jang, Kaushil Kundalia, Zongyu Lin, Loic Magne, Avnish Narayan, You Liang Tan, Guanzhi Wang, Qi Wang, Jiannan Xiang, Yinzhen Xu, Seonghyeon Ye, Jan Kautz, Furong Huang, Yuke Zhu, and Linxi Fan. FLARE: Robot learning with implicit world modeling. arXiv preprint arXiv:2505.15659, 2025.
- Zhou et al. (2024) Gaoyue Zhou, Hengkai Pan, Yann LeCun, and Lerrel Pinto. DINO-WM: World models on pre-trained visual features enable zero-shot planning. arXiv preprint arXiv:2411.04983, 2024.
- Zhu et al. (2025) Chuning Zhu, Raymond Yu, Siyuan Feng, Benjamin Burchfiel, Paarth Shah, and Abhishek Gupta. Unified world models: Coupling video and action diffusion for pretraining on large robotic datasets. arXiv preprint arXiv:2504.02792, 2025.

## Appendix A V-JEPA 2 Pretraining

### A.1 Pretraining Hyperparameters

As detailed in Section2.4, our training pipeline consisted of two phases: 1) a constant learning rate phase and 2) a cooldown phase. For all models, we trained in the first phase until we observed plateauing or diminishing performance on the IN1K, COIN, and SSv2 tasks. At this point, we initiated the cooldown phase.

> **译**：正如第 2.4 节详细说明的那样，我们的训练流程包含两个阶段：1）恒定学习率阶段和 2）冷却（cooldown）阶段。对于所有模型，我们在第一阶段进行训练，直到观察到在 IN1K、COIN 和 SSv2 任务上的性能出现平台期或减弱。此时，我们启动冷却阶段。

Table 9: Pretraining Hyperparameters. Common parameters for pretraining large computer vision models. We report these parameters for both the primary training phase and the cooldown phase.

> **译**：表 9：预训练超参数。训练大型计算机视觉模型的通用参数。我们报告了主训练阶段和冷却阶段的这些参数。

 | Parameter | Primary Phase | Cooldown Phase

 | Number of frames | 16 | 64

 | Frames per Second | 4.0 | 4.0

 | Crop Size | 256 | [256, 384, 512]

 | Random Resize Aspect Ratio | [0.75 1.35] | [0.75, 1.35]

 | Random Resize Scale | [0.3, 1.0] | [0.3, 1.0]

 | Steps | Variable | 12000

 | Warmup Steps | 12000 | N/A

 | Batch Size (global) | 3072 | 3072

 | Starting Learning Rate | 1e-4 | 5.25e-4

 | Final Learning Rate | 5.25e-4 | 1e-6

 | Weight Decay | 0.04 | 0.04

 | EMA | 0.99925 | 0.99925

 | Spatial Mask Scale | [0.15, 0.7] | [0.15, 0.7]

 | Temporal Mask Scale | [1.0, 1.0] | [1.0, 1.0]

 | Mask Aspect Ratio | [0.75 1.5] | [0.75, 1.5]

 | Tubelet Size | 2 | 2

 | Patch Size | 16 | 16

Training in the first phase began with a learning rate warmup for 12,000 steps followed by a constant learning rate for the rest of the phase. We checked evaluations every 60,000 steps. The cooldown phase began with a learning rate at 5.25e-4, which was linearly ramped down to the final learning rate. Throughout both phases, all other hyperparameters were kept constant.

> **译**：第一阶段的训练从 12,000 步的学习率预热（warmup）开始，随后在阶段的其余部分保持恒定学习率。我们每 60,000 步检查一次评估结果。冷却阶段开始时的学习率为 5.25e-4，并线性衰减至最终学习率。在两个阶段中，所有其他超参数均保持不变。

In the cooldown phase we increased the number of frames per clip while keeping the frames-per-second constant, as we saw a substantial benefit from feeding the model more frames (see Figure5). In addition, we also increased the crop size of the model in this phase, which gave a substantial benefit to tasks like IN1K, which goes from 84.6 at a 256 crop to 85.1 at a 384 crop. Hyperparameters for both phases are summarized in Table9.

> **译**：在冷却阶段，我们增加了每个片段（clip）的帧数，同时保持每秒帧数（FPS）不变，因为我们发现向模型输入更多帧具有实质性的益处（见图 5）。此外，我们还在该阶段增大了模型的裁剪尺寸（crop size），这为 IN1K 等任务带来了显著收益，使其在 256 裁剪下的 84.6 提升至 384 裁剪下的 85.1。两个阶段的超参数总结如表 9 所示。

Table 10: Abbreviated Pretraining Hyperparameters. Common parameters for pretraining large computer vision models, targeting our abbreviated recipe.

> **译**：表 10：简化版预训练超参数。用于训练大型计算机视觉模型的通用参数，针对我们的简化版配方。

 | Parameter | Abbreviated Recipe

 | Number of frames | 16

 | Frames per Second | 4.0

 | Crop Size | 256

 | Random Resize Aspect Ratio | [0.75 1.35]

 | Random Resize Scale | [0.3, 1.0]

 | Steps | 90000

 | Warmup Steps | 12000

 | Batch Size (global) | 3072

 | Starting Learning Rate | 2e-4

 | Larning Rate | 6.25e-4

 | Final Learning Rate | 1e-6

 | Starting Weight Decay | 0.04

 | Final Weight Decay | 0.4

 | Starting EMA | 0.999

 | Final EMA | 1.0

 | Spatial Mask Scale | [0.15, 0.7]

 | Temporal Mask Scale | [1.0, 1.0]

 | Mask Aspect Ratio | [0.75 1.5]

 | Tubelet Size | 2

 | Patch Size | 16

Throughout the Appendix, we refer to a “abbreviated” training recipe that corresponds to a 90,000-step training following the procedure of Bardes et al. (2024). There are a few key differences with the abbreviated recipe. The first is the learning rate: the abbreviated recipe begins with a linear warmup followed by a cosine decay. The second are the schedules for weight decay and EMA, which are linearly ramped from a starting to a final value. The last is the total number of steps, which is restricted to 90,000. We use the abbreviated schedule for several of our ablations on data mixtures, as this allows us to interrogate the effects of data curation on a shorter compute budget.

> **译**：在整个附录中，我们所指的“简化版”训练配方对应于遵循 Bardes 等（2024）流程的 90,000 步训练。简化版配方有几个关键区别。首先是学习率：简化版配方以线性预热开始，随后进行余弦衰减。其次是权重衰减（weight decay）和指数移动平均（EMA）的调度，它们从初始值线性斜坡过渡到最终值。最后是总步数，被限制在 90,000 步。我们将简化版调度用于数据混合的几项消融实验，因为这允许我们在较短的计算预算下探究数据筛选的影响。

### A.2 Pretraining data

We began curation of YT1B by applying scene extraction via the PySceneDetect library,333https://github.com/Breakthrough/PySceneDetect which splits videos into clips at scene transitions. We discard scenes shorter than 4 seconds, retaining 316 million scenes. The DINOv2 ViT-L model is then applied on the middle frame of each clip to extract scene embeddings. YT1B embeddings are then clustered into 1.5 million clusters, using the same clustering strategy as Oquab et al. (2023). Embeddings are also extracted in the same manner for all videos in the target distribution, then assigned to the closest YT1B cluster. We only keep those clusters to which at least one target video was assigned—about 210k clusters out of the original 1.5 million. The retained clusters contain 115 million scenes.

> **译**：我们通过应用 PySceneDetect 库进行场景提取来开始 YT1B 的筛选（https://github.com/Breakthrough/PySceneDetect），该库在场景转换处将视频分割成片段。我们丢弃短于 4 秒的场景，保留了 3.16 亿个场景。然后，将 DINOv2 ViT-L 模型应用于每个片段的中间帧，以提取场景嵌入。接着，使用与 Oquab 等（2023）相同的聚类策略，将 YT1B 嵌入聚类为 150 万个簇。同样地，以为目标分布中的所有视频提取嵌入并将其分配给最近的 YT1B 簇。我们仅保留至少分配了一个目标视频的那些簇——在最初的 150 万个簇中约有 21 万个簇。保留的簇包含 1.15 亿个场景。

Cluster-based retrieval matches the support, but not the weighting, of the target distribution. We use a weighted sampling scheme to rebalance the data to better match the target distribution. W sample from the clusters using a weighted sampling strategy: wc=∑d=1Dwd×Nd,cNdw_{c}=\sum_{d=1}^{D}w_{d}\times\frac{N_{d,c}}{N_{d}} where wcw_{c} is the weighting coefficient for the ccth cluster, wdw_{d} is the weighting coefficient for the ddth target dataset (from Table11, Nd,cN_{d,c} is the number of samples from the ddth dataset in the ccth cluster, NdN_{d} is the total number of samples in the ddth dataset, and DD is the total count of target datasets. We assigned the retrieval weights approximately based on how many scenes were retrieved by each target dataset, with some extra weighting assigned to EpicKitchen. This gave a final curated dataset with statistics more closely matching those of handcrafted datasets from the literature. We found that in isolation, using curated YT1B in place of its uncurated counterpart gave much better results on downstream understanding tasks (see Figure4).

> **译**：基于聚类的检索匹配了目标分布的支持集，但并未匹配其权重。我们采用加权采样方案来重新平衡数据，以更好地匹配目标分布。我们使用加权采样策略从聚类中进行采样：\(w_{c}=\sum_{d=1}^{D}w_{d}\times\frac{N_{d,c}}{N_{d}}\)，其中 \(w_c\) 是第 \(c\) 个聚类的加权系数，\(w_d\) 是第 \(d\) 个目标数据集的加权系数（来自表 11），\(N_{d,c}\) 是第 \(d\) 个数据集在第 \(c\) 个聚类中的样本数，\(N_d\) 是第 \(d\) 个数据集中的样本总数，\(D\) 是目标数据集的总数。我们根据每个目标数据集检索到的场景数量大致分配检索权重，并对 EpicKitchen 赋予了一些额外的权重。这产生了一个最终的精选数据集，其统计数据与文献中的手工制作数据集更加吻合。我们发现，单独使用精选的 YT1B 代替未经精选的对应数据集，在下游理解任务上取得了显著更好的结果（见图 4）。

Table 11: Data Curation Statistics. We summarized the number of extracted scenes and hours of videos across clusters extracted from YT1B. The final line includes duplicates among retrievals of K710, SSv2, COIN, and EpicKitchen.

> **译**：表 11：数据精选统计。我们总结了从 YT1B 提取的聚类中提取的场景数量以及视频小时数。最后一行包括 K710、SSv2、COIN 和 EpicKitchen 检索结果之间的重复项。

 | Retrieval Target | Cluster Count | Number of Scenes | Retrieval Weight

 | Uncurated YT1B | 1.5M | 316M |

 | K710 | 170k | 100M | 0.7

 | SSv2 | 41k | 19M | 0.125

 | COIN | 37k | 21M | 0.125

 | EpicKitchen | 4k | 13k | 0.05

 | Final Curated (includes duplicates) | 210k | 115M |

The overall statistics from how many clusters and scenes were retrieved with this strategy are summarized in Table11. The overall dataset is weighted towards clusters retrieved with K710. This, combined with its retrieval weight of 0.7, gives the overall curated dataset a heavy Kinetics weighting that we saw reflected in K400 performance for our ablation experiments (see SectionA.4.1). As shown in Table1 in the main body, we combined this Curated YT1B with SSv2, Kinetics, HowTo100M, and ImageNet to create our final VM22M dataset.

> **译**：通过此策略检索到的聚类和场景数量的整体统计数据总结在表 11 中。整个数据集偏向于用 K710 检索到的聚类。结合其 0.7 的检索权重，使得整个精选数据集具有很重的 Kinetics 权重，这在我们的消融实验的 K400 性能中得到了反映（见附录 A.4.1）。正如正文表 1 所示，我们将这个精选的 YT1B 与 SSv2、Kinetics、HowTo100M 和 ImageNet 相结合，创建了我们的最终 VM22M 数据集。

### A.3 Scaling Model Size

Details of the model architecture are shown in Table12. All models are parameterized as vision transformers Dosovitskiy et al. (2020), using the standard 16×1616\times 16 patch size. When scaling model size, we increase the encoder from a ViT-L (300M parameters) to a ViT-g (1B parameters), while the predictor size is kept fixed across all pre-training experiments.

> **译**：模型架构的详细信息如表 12 所示。所有模型均参数化为视觉 Transformer (Dosovitskiy et al., 2020)，使用标准的 \(16\times 16\) patch 大小。在扩展模型规模时，我们将编码器从 ViT-L（3. 亿参数）增加到 ViT-g（10 亿参数），而预测器大小在所有预训练实验中保持固定。

Table 12: Model architecture details. Family of encoders and predictor architectures used during V-JEPA 2 pretraining, with some of the major parameters.

> **译**：表 12：模型架构详情。V-JEPA 2 预训练期间使用的编码器和预测器架构系列，以及一些主要参数。

 | Model | Params | Width | Depth | Heads | MLP | Embedder

 | Encoders: Eθ​(⋅)E_{\theta}(\cdot)

 | ViT-L | 300M | 1024 | 24 | 16 | 4096 | 2×16×162\times 16\times 16 strided conv

 | ViT-H | 600M | 1280 | 32 | 16 | 5120 | 2×16×162\times 16\times 16 strided conv

 | ViT-g | 1B | 1408 | 40 | 22 | 6144 | 2×16×162\times 16\times 16 strided conv

 | Predictor: Pϕ​(⋅)P_{\phi}(\cdot)

 | ViT-s | 22M | 384 | 12 | 12 | 1536 | N.A.

### A.4 Additional Results

#### A.4.1 Effect of Data Curation

Table13 shows the results of data curation on a subset of downstream classification tasks. For this table, we trained models at the ViT-L and ViT-g scale using the abbreviated training recipe of the original V-JEPA (Bardes et al., 2024). When training smaller scale models (ViT-L), training a model on the curated variant of YT1B leads to across-the-board improvements over the uncurated variant. However, when moving to a mixed data setting (i.e., adding images and hand-selected videos), performance actually drops for a subset of tasks when using curated data, with performance on SSv2 at 72.8 for VM22M (Mixed+Curated YT1B) vs. 73.3 for Mixed+Uncurated YT1B. In some cases, the model trained with Curated YT1B alone is better than the one with mixed data, such as on the COIN (86.5 vs. 86.25) and K400 (84.6 vs. 83.7) evaluation tasks. This result is somewhat surprising, as despite including the K710 training data in the Mixed setting, we find that it does not improve performance over Curated YT1B for the K400 evaluation task.

> **译**：表 13 展示了数据精选在部分下游分类任务上的结果。对于本表，我们使用原版 V-JEPA（Bardes et al., 2024）的精简训练方案，在 ViT-L 和 ViT-g 规模下训练了模型。在训练较小规模的模型（ViT-L）时，在精选版 YT1B 上训练模型会带来全面优于未经精选版的改进。然而，当转入混合数据设置（即添加图像和人工挑选的视频）时，使用精选数据时某些任务的性能实际上有所下降，例如在 SSv2 评估任务上，VM22M（混合 + 精选 YT1B）为 72.8，而混合 + 未经精选 YT1B 为 73.3。在某些情况下，仅使用精选 YT1B 训练的模型优于使用混合数据的模型，例如在 COIN（86.5 对 86.25）和 K400（84.6 对 83.7）评估任务上。这一结果有些令人意外，因为尽管在混合设置中包含了 K710 训练数据，但我们发现它在 K400 评估任务上的性能并没有超过精选 YT1B。

Table 13: Effects of Data Curation on Video Understanding. Results are reported at both the ViT-L and ViT-g model scales. Models at both scales were pretrained using the abbreviated schedule of Bardes et al. (2024).

> **译**：表 13：数据精选对视频理解的影响。报告了 ViT-L 和 ViT-g 模型规模的结果。两个规模的模型均使用 Bardes 等人（2024）的精简时间表进行预训练。

 | Training Data | IN1K | COIN | SSv2 | K400

 | ViT-L |  |

 | Uncurated YT1B | 80.6 | 83.2 | 70.9 | 82.9

 | Curated YT1B | 80.8 | 86.5 | 73.1 | 84.6

 | Mixed+Uncurated YT1B | 82.9 | 86.25 | 73.3 | 83.0

 | VM22M | 82.9 | 86.0 | 72.8 | 83.7

 | ViT-g |  |

 | Uncurated YT1B | 81.8 | 86.4 | 73.6 | 85.1

 | Curated YT1B | 81.7 | 88.4 | 74.8 | 86.5

 | Mixed+Uncurated YT1B | 83.7 | 88.5 | 75.5 | 85.9

 | VM22M | 83.9 | 89.2 | 75.6 | 86.2

However, this behavior is not constant across scales. At the ViT-g scale, VM22M (Mixed+Curated YT1B) outperforms Mixed+Uncurated YT1B on all tasks.

> **译**：然而，这种行为在不同规模之间并非一成不变。在 ViT-g 规模下，VM22M（混合 + 精选 YT1B）在所有任务上均优于混合 + 未经精选 YT1B。

Figure 12: Effect of data curation for V-JEPA 2 pre-training. We show model performance averaged across the IN1K, COIN, SSv2, and K400 tasks as a function of pre-training “epochs” (equivalent to 300 optimization steps). Models trained with and without uncurated data achieve similar performance until epoch 600, at which point the performance of the model trained with uncurated YT1B beings degrading.

> **译**：图 12：V-JEPA 2 预训练数据精选的影响。我们展示了在 IN1K、COIN、SSv2 和 K400 任务上平均的模型性能随预训练“轮次”（相当于 300 次优化步数）的变化情况。使用和不使用未经精选数据训练的模型在第 600 轮之前表现出相似的性能，此后使用未经精选 YT1B 训练的模型的性能开始退化。

When following these tasks with the long training schedule, we continue to see differences between VM22M and Mixed+Uncurated YT1B at the ViT-g model scale, as shown in Figure12, which compares the performance of the models while averaging across the IN1K, COIN, SSv2, and K400 image understanding tasks. Initially, the two models improve at roughly the same rate, but their performance diverges after epoch 600 where the model using uncurated data fails to continue improving.

> **译**：当这些任务采用长期训练方案时，我们在 ViT-g 模型规模上继续看到 VM22M 与混合 + 未经精选 YT1B 之间的差异，如图 12 所示，该图对比了在 IN1K、COIN、SSv2 和 K400 图像理解任务上取平均值的模型性能。最初，这两个模型以大致相同的速率提升，但在第 600 轮之后它们的性能出现分化，此时使用未经精选数据的模型未能继续提升。

#### A.4.2 Effect of Long Training Schedule and cooldown

In Table14 we demonstrate the effects of the two-stage training process. When comparing to the ViT-g results in Table13, we see that the abbreviated schedule is superior to the constant learning rate schedule prior to the cooldown phase. The primary benefits are achieved during the cooldown phase, which uses 64 frames for pretraining in combination with a ramped down learning rate. This leads to a large benefit of over a full point across all evaluations.

> **译**：在表 14 中，我们展示了两阶段训练过程的效果。与表 13 中的 ViT-g 结果相比，我们发现精简方案在冷却阶段之前优于恒定学习率方案。主要的收益是在冷却阶段获得的，该阶段将 64 帧用于预训练，并结合了渐减的学习率。这在所有评估中带来超过整整一个百分点的巨大收益。

Table 14: Effects of Long Training and cooldown. Results are reported at ViT-g model with cooldown at different resolutions.

> **译**：表 14：长期训练和冷却的效果。报告了在不同分辨率下带有冷却的 ViT-g 模型的结果。

 | Training Stage | IN1K | COIN | SSv2 | K400

 | Phase 1 (epoch 800, no cooldown) | 83.8 | 89.1 | 75.1 | 85.8

 | Phase 2 (annealed, 256×256256\times 256 resolution) | 84.6 | 90.7 | 75.3 | 86.6

 | Phase 2 (annealed, 384×384384\times 384 resolution) | 85.1 | 90.2 | 76.5 | 87.3

#### A.4.3 Effect of Video Length at Evaluation.

Figure 13: Effect of video duration during evaluation. Task performance further improves by running inference on longer video clips. All evaluations use ViT-g models that were annealed with 64 frames at resolution 256×256256\times 256. Due to memory constraints, results are reported using a single clip evaluation protocol. Increasing the number of frames processed at inference time boosts average performance by up to +9.7+9.7 points.

> **译**：图 13：评估期间视频持续时间的影响。通过对更长的视频片段运行推理，任务性能得到了进一步提升。所有评估均使用在分辨率 \(256\times 256\) 下以 64 帧退火的 ViT-g 模型。由于内存限制，结果采用单片段评估协议报告。在推理时增加处理的帧数可使平均性能提升高达 +9.7 个点。

Figure13 examines how input video duration affects downstream task performance during evaluation. Using a model pretrained on 64-frame clips, we observe a +9.7+9.7 percentage point average improvement when increasing the video duration from 16 to 64 frames during evaluation. Note that this ablation uses a single clip evaluation protocol (i.e. we sample only one clip per video) instead of the standard multiclip evaluations due to memory constraints.

> **译**：图 13 考察了输入视频持续时间如何在评估期间影响下游任务性能。使用在 64 帧片段上预训练的模型，当在评估期间将视频持续时间从 16 帧增加到 64 帧时，我们观察到平均百分点提升了 +9.7。请注意，由于内存限制，该消融实验采用单片段评估协议（即每个视频仅采样一个片段），而非标准的多年片段评估。

## Appendix B V-JEPA 2-AC Post-training

### B.1 Post-Training Hyperparameters

The V-JEPA 2-AC model is trained with the AdamW (Loshchilov and Hutter, 2017) optimizer using a warmup-constant-decay learning-rate schedule, and a constant weight-decay of 0.040.04. We linearly warmup the learning rate from 7.5×10−57.5\times 10^{-5} to 4.25×10−44.25\times 10^{-4} over 4500 iterations, then hold it constant for 85500 iterations, and finally decay it to 00 over 4500 iterations. We use a batch size of 256256 comprising 4 second video clips sampled randomly from trajectories in the Droid raw dataset at a frame rate of 4 fps. We train on the left extrinsic camera views from Droid — one could also train on videos from right camera views, however we found that training on both left and right camera views, without additionally conditioning on the camera position, degraded performance. For simplicity, we discard any videos shorter than 4 seconds, leaving us with less than 62 hours of video for training. We apply random-resize-crop augmentations to the sampled video clips with the aspect-ratio sampled in the range (0.75, 1.35).

> **译**：V-JEPA 2-AC 模型使用 AdamW（Loshchilov 和 Hutter, 2017）优化器进行训练，采用 warmup-constant-decay（预热-常量-衰减）学习率调度，以及 0.04 的常量权重衰减。我们在 4500 次迭代中将学习率从 \(7.5\times 10^{-5}\) 线性预热到 \(4.25\times 10^{-4}\)，然后在 85500 次迭代中保持恒定，最后在 4500 次迭代中将其衰减至 0。我们使用 256 的批次大小，包含从 Droid 原始数据集的轨迹中以 4 fps 的帧率随机采样的 4 秒视频片段。我们在 Droid 的左侧外参相机视角上进行训练——也可以使用右侧相机视角的视频进行训练，然而我们发现，在不同时以相机位置作为条件的情况下同时对左右相机视角进行训练会降低性能。为简单起见，我们丢弃了任何短于 4 秒的视频，从而留下少于 62 小时的视频用于训练。我们对采样的视频片段应用随机缩放裁剪增强，其宽高比在 \((0.75, 1.35)\) 范围内采样。

### B.2 Robot Task Definitions

Figure14 shows examples of start and goal frames for prehensile manipulation task with a cup in Lab 1. For the grasp and reach with object tasks the model is shown a single goal image. For the pick-and-place tasks we present two sub-goal images to the model in addition to the final goal. The first goal image shows the object being grasped, the second goal image shows the object in the vicinity of the goal position. The model first optimizes actions with respect to the first sub-goal for 4 time-steps before automatically switching to the second sub-goal for the next 10 time-steps, and finally the third goal for the last 4 time-steps. When planning with V-JEPA 2-AC, we use 800 samples, 10 refinement steps based on the top 10 samples from the previous iteration, and a planning horizon of 11. Since all considered tasks are relatively greedy, we found a short planning horizon to be sufficient for our setup. While longer planning horizons also worked reasonably well, they require more planning time.

> **译**：图 14 展示了在实验室 1 中使用杯子进行抓取操作任务的起始帧和目标帧示例。对于抓取和带物体到达任务，模型会获得单个目标图像。对于抓取放置任务，除了最终目标外，我们还会向模型提供两个子目标图像。第一张子目标图像展示了正在被抓取的物体，第二张子目标图像展示了处于目标位置附近的物体。模型首先针对第一个子目标优化 4 个时间步的动作，然后自动切换到第二个子目标进行接下来的 10 个时间步，最后在最后 4 个时间步切换到第三个目标。在利用 V-JEPA 2-AC 进行规划时，我们使用 800 个样本、基于前一次迭代中前 10 个样本的 10 次精细化步骤，以及为 11 的规划视界。由于所有考虑的任务都相对具有贪婪性，我们发现较短的规划视界对于我们的设置已经足够。虽然较长的规划视界也能取得合理的效果，但它们需要更多的规划时间。

(a) Grasp Cup(b) Reach with Cup(c) Pick and Place CupFigure 14: Prehensile Manipulation Task Definition. Start and goal frames for prehensile manipulation tasks with a cup in Lab 1. For the grasp and reach with object tasks the model is shown a single goal image. For the pick-and-place tasks we present two sub-goal images to the model in addition to the final goal. The first goal image shows the object being grasped, the second goal image shows the object in the vicinity of the goal position. The model first optimizes actions with respect to the first sub-goal for 4 time-steps before automatically switching to the second sub-goal for the next 10 time-steps, and finally the third goal for the last 4 time-steps.

> **译**：(a) 抓取杯子(b) 携带杯子到达(c) 抓取并放置杯子图 14：抓取操作任务定义。在实验室 1 中使用杯子进行抓取操作任务的起始帧和目标帧。对于抓取和带物体到达任务，模型会获得单个目标图像。对于抓取放置任务，除了最终目标外，我们还向模型呈现两个子目标图像。第一张子目标图像展示了正在被抓取的物体，第二张子目标图像展示了位于目标位置附近的物体。模型首先针对第一个子目标优化 4 个时间步的动作，随后自动切换到第二个子目标进行接下来的 10 个时间步，最后在最后 4 个时间步切换到第三个目标。

### B.3 Visualizing World Model Predictions

Robot observations

> **译**：机器人观测

Reconstructions

> **译**：重建结果

from V-JEPA 2

Reconstructions

> **译**：重建结果

from V-JEPA 2-AC

(a) Comparing accuracy of predictions to ground truth trajectory.(Top Row) Video frames of a ground-truth trajectory from a robot in our lab. (Middle row) Each frame is encoded by V-JEPA 2 encoder, and then decoded using the feedforward frame decoder. Reconstructions of the V-JEPA 2 representations show that the encoder captures the salient parts of the scene necessary for vision-based control; blurry background generation can be partially attributed to the low-capacity of our feedforward frame decoder. (Bottom Row) Autoregressive rollout produced by V-JEPA 2-AC world model using the ground-truth action sequence given first frame as context, and then decoded using feedforward frame decoder. Reconstructions of the V-JEPA 2-AC rollout show that the action-conditioned world model successfully animates the robot while keeping the background and non-interactated objects (e.g., the shelf) unaffected. However, we do observe error accumulation as the world model predicts the location of the cup to be slightly lower than that of the real trajectory in the final frame.

> **译**：(a) 将预测准确率与真实轨迹进行比较。（顶行）我们实验室中机器人真实轨迹的视频帧。（中行）每一帧都由 V-JEPA 2 编码器进行编码，然后使用前馈帧解码器进行解码。对 V-JEPA 2 表征的重建表明，该编码器捕捉到了基于视觉控制所需的场景显著部分；背景生成模糊的部分原因可以归咎于我们前馈帧解码器的低容量。（底行）由 V-JEPA 2-AC 世界模型利用给定的第一帧作为上下文的真实动作序列生成的自回归展开，然后使用前馈帧解码器进行解码。V-JEPA 2-AC 展开的重建表明，动作条件世界模型成功地让机器人动起来，同时保持背景和未交互的物体（例如架子）不受影响。然而，随着世界模型预测杯子的位置在最后一帧比真实轨迹略低，我们确实观察到了误差累积。

V-JEPA 2-AC imagination: move with closed gripper

> **译**：V-JEPA 2-AC 想象：夹爪闭合移动

V-JEPA 2-AC imagination: move with open gripper

> **译**：V-JEPA 2-AC 想象：夹爪张开移动

(b) Ablating predictions with open versus closed gripper. We explore how the V-JEPA 2-AC predictions change when driving the model with identical action sequences, but in one cause using a closed gripper (top row) and in the other with an open gripper (bottom row). The world model predicts the location of the cup to be unchanged across time steps when using an open gripper action sequence, suggesting a reasonable understanding of intuitive physics (e.g., object constancy, shape constancy, and gravity). Figure 15: Decoding representations. To visualize the model’s predictions, we train a frame decoder on the Droid dataset that maps the V-JEPA 2 representations to human-interpretable pixels. The decoder is a feedforward network (fully deterministic regression model that does not use any sampling internally) trained with a mean-squared error pixel reconstruction loss. By applying the frame decoder, trained on the V-JEPA 2 encoder, to the representations produced by the V-JEPA 2-AC predictor, we can visualize world model rollouts for various action sequences.

> **译**：(b) 比较张开与闭合夹爪的预测消融。我们探究了当使用相同的动作序列驱动模型，但在一种情况下使用闭合夹爪（顶行）、另一种情况下使用张开夹爪（底行）时，V-JEPA 2-AC 的预测如何变化。在使用张开夹爪动作序列时，世界模型预测杯子的位置在各个时间步保持不变，这表明其对直觉物理学（例如物体恒常性、形状恒常性和重力）有合理的理解。图 15：解码表征。为了可视化模型的预测，我们在 Droid 数据集上训练了一个帧解码器，将 V-JEPA 2 表征映射到人类可解释的像素。该解码器是一个前馈网络（完全确定性的回归模型，内部不使用任何采样），使用均方误差像素重建损失进行训练。通过将针对 V-JEPA 2 编码器训练的帧解码器应用于由 V-JEPA 2-AC 预测器生成的表征，我们可以将各种动作序列的世界模型展开进行可视化。

To visualize the model’s predictions, we train a frame decoder on the Droid dataset that maps the V-JEPA 2 representations to human-interpretable pixels. Specifically, we process 4 frame clips with the frozen V-JEPA 2 video encoder, decode each frame separately using our decoder network, and then update the weights of the decoder using a mean-squared error (L2) pixel reconstruction loss. The decoder is a feedforward network (fully deterministic regression model that does not use any sampling internally) with output dimension 256×256×3256\times 256\times 3, parameterized as a ViT-L. We train the decoder for 150000 optimization steps using AdamW with a fixed weight decay of 0.10.1, gradient clipping of 1.01.0, and a batch size of 10241024 frames. We linearly warmup the learning rate for 2000 steps to a peak value of 5×10−45\times 10^{-4} and then decay it following a cosine schedule. For inference, we take the decoder trained on the V-JEPA 2 encoder and apply it off-the-shelf to the representations produced by the V-JEPA 2-AC predictor. The decision to only use use a simple feedforward architecture and decode representations at the frame level (as opposed to video level), is to better leverage the decoder as an interpretability tool to analyze the V-JEPA 2-AC rollouts for a set of robot action sequences.

> **译**：为了可视化模型的预测，我们在 Droid 数据集上训练了一个帧解码器，将 V-JEPA 2 表征映射到人类可解释的像素。具体而言，我们用冻结的 V-JEPA 2 视频编码器处理 4 帧片段，用我们的解码器网络分别解码每一帧，然后使用均方误差（L2）像素重建损失更新解码器的权重。该解码器是一个输出维度为 \(256\times 256\times 3\)、参数化为 ViT-L 的前馈网络（完全确定性的回归模型，内部不使用任何采样）。我们使用 AdamW 训练解码器 150000 个优化步，固定权重衰减为 0.1，梯度裁剪为 1.0，批量大小为 1024 帧。我们将学习率线性预热 2000 步至峰值 \(5\times 10^{-4}\)，然后按照余弦调度进行衰减。在推理时，我们采用在 V-JEPA 2 编码器上训练好的解码器，并将其直接应用于 V-JEPA 2-AC 预测器生成的表征。决定仅使用简单的前馈架构并在帧级别（而不是视频级别）解码表征，是为了更好地将解码器用作可解释性工具，以分析一组机器人动作序列的 V-JEPA 2-AC 展开。

In Figure15(a), we show the video frames of a ground-truth trajectory from a robot in our lab (top row), the decoded V-JEPA 2 encoder representations of each frame (middle row), and the decoded V-JEPA 2-AC world model rollout using the ground-truth action sequence and a single starting frame as context (bottom row). Reconstructions of the V-JEPA 2 representations (middle row) show that the encoder captures the salient parts of the scene necessary for vision-based control; blurry background generation can be partially attributed to the low-capacity of our feedforward frame decoder. Reconstructions of the V-JEPA 2-AC rollout show that the action-conditioned world model successfully animates the robot while keeping the background and non-interactated objects (e.g., the shelf) unaffected. We also see that, with a closed gripper, the model correctly predicts the movement of the cup with the arm, suggesting a reasonable understanding of intuitive physics (e.g., object constancy, shape constancy, and gravity), but we do observe error accumulation as the world model predicts the location of the cup to be slightly lower than that of the real trajectory in the final frame. In Figure15(b) we explore how the V-JEPA 2-AC predictions change when driving the model with identical action sequences, but in one cause using a closed gripper (top row) and in the other with an open gripper (bottom row). The world model predicts the location of the cup to be unchanged across time steps when using an open gripper action sequence.

> **译**：在图 15(a) 中，我们展示了我们实验室中机器人真实轨迹的视频帧（顶行）、每一帧经解码的 V-JEPA 2 编码器表征（中行），以及利用真实动作序列和单个起始帧作为上下文的解码后 V-JEPA 2-AC 世界模型展开（底行）。对 V-JEPA 2 表征的重建（中行）表明，编码器捕捉到了基于视觉控制所需的场景显著部分；背景生成模糊的部分原因可归咎于我们前馈帧解码器的低容量。对 V-JEPA 2-AC 展开的重建表明，动作条件世界模型成功地让机器人动起来，同时保持背景和未交互的物体（例如架子）不受影响。我们还发现，在夹爪闭合的情况下，模型能够随手臂正确预测杯子的运动，这表明其对直觉物理学（例如物体恒常性、形状恒常性和重力）有合理的理解，但随着世界模型预测杯子的位置在最后一帧比真实轨迹略低，我们确实观察到了误差累积。在图 15(b) 中，我们探究了当使用相同的动作序列驱动模型，但在一种情况下使用闭合夹爪（顶行）、另一种情况下使用张开夹爪（底行）时，V-JEPA 2-AC 的预测如何变化。在使用张开夹爪动作序列时，世界模型预测杯子的位置在各个时间步保持不变。

### B.4 Assessing Sensitivity to Camera Position

Figure 16: Sensitivity to camera position. Rotation error (in the x-y plane) of the action coordinate axis inferred by V-JEPA 2-AC as a function of camera position, with 0 degrees corresponding to a camera located at the robot base, and 90 degrees corresponding to a camera located left of the robot base. While ideally, the model’s inferred coordinate axis would be invariant to camera position, here we observe that the model’s inferred coordinate axis is sensitive to the camera position.

> **译**：图 16：对相机位置的敏感性。由 V-JEPA 2-AC 推断的动作坐标轴的旋转误差（在 x-y 平面上）随相机位置的变化函数，其中 0 度对应位于机器人底座的相机，90 度对应位于机器人底座左侧的相机。虽然理想情况下，模型推断出的坐标轴应对相机位置具有不变性，但在这里我们观察到模型推断出的坐标轴对相机位置敏感。

In practice, we manually tried different camera positions before settling on one that worked best for our experiments; then the camera is kept in the same location for all experiments, across all tasks. In this section, we conduct a quantitative analysis of the V-JEPA 2-AC world model’s sensitivity to camera position. While ideally, the model’s inferred coordinate axis would be invariant to camera position, here we observe that the model’s inferred coordinate axis is sensitive to the camera position; this is problematic as large errors in the inferred coordinate axis can degrade success rate on downstream tasks.

> **译**：在实践中，我们通过手动尝试不同的相机位置，最终确定了最适合实验的位置；随后在所有实验和所有任务中，相机都保持在同一位置。在本节中，我们对 V-JEPA 2-AC 世界模型对相机位置的敏感度进行了定量分析。尽管理想情况下，模型推断出的坐标轴应当对相机位置具有不变性，但我们在此观察到，模型推断出的坐标轴对相机位置很敏感；这会带来问题，因为推断坐标轴的大幅误差会降低下游任务的成功率。

We sweep several camera positions around the robot base, which we describe as a clockwise angular position around the center of the table, with 0 degrees being located at the robot base, and 90 degrees being left of the robot base. Since we train on the left exocentric camera views from the Droid dataset, we sweep camera positions between roughly 35 degrees and 85 degrees. Next, for each camera position, we collect a 201 step trajectory of random robot movements within the horizontal x-y plane. For each pair of adjacent frames in this 201 step trajectory, we compute the optimal action inferred by V-JEPA 2-AC, i.e., the action that minimizes the energy function in eq. (5) given a 1-step rollout. This allows us to construct a dataset for each camera position consisting of real action versus inferred action pairs. We only focus on the Δ​x\Delta x and Δ​y\Delta y cartesian control actions (first two dimensions of the action vector) for our analysis. Let A∈ℝ200×2A\in\mathbb{R}^{200\times 2} denote the inferred actions and B∈ℝ200×2B\in\mathbb{R}^{200\times 2} denote the ground truth actions. Based on this, we can solve a linear least squares problem to identify the linear transformation W⋆∈ℝ2×2W^{\star}\in\mathbb{R}^{2\times 2} that maps inferred actions AA to real actions BB,

> **译**：我们在机器人基座周围扫描了几个相机位置，这些位置被描述为围绕桌子中心顺时针方向的角度位置：0度位于机器人基座处，90度位于机器人基座左侧。由于我们在 Droid 数据集的左侧外参相机视角上进行训练，因此我们将相机位置扫描范围设定在大约 35 度到 85 度之间。接下来，对于每个相机位置，我们收集一条包含 201 个步骤的轨迹，其中包含机器人水平 x-y 平面内的随机运动。对于该 201 步轨迹中的每一对相邻帧，我们计算由 V-JEPA 2-AC 推断出的最优动作，即在给定 1 步展开（rollout）的情况下，使式（5）中的能量函数最小化的动作。这使我们能够针对每个相机位置构建一个由真实动作与推断动作对组成的数据集。在我们的分析中，我们仅关注 $\Delta x$ 和 $\Delta y$ 笛卡尔控制动作（动作向量的前两个维度）。设 $A \in \mathbb{R}^{200 \times 2}$ 表示推断动作，$B \in \mathbb{R}^{200 \times 2}$ 表示真实动作。基于此，我们可以求解一个线性最小二乘问题，以确定将推断动作 $A$ 映射到真实动作 $B$ 的线性变换 $W^{\star} \in \mathbb{R}^{2 \times 2}$，

 |  | W⋆=argminW∈ℝ2×2​∥A​W−B∥2.W^{\star}=\underset{W\in\mathbb{R}^{2\times 2}}{\text{argmin}}\ \lVert AW-B\rVert_{2}. |

The mean absolute prediction error for all camera position is roughly 1.61.6cm (compared to a ground truth delta pose of roughly 55cm), suggesting that the error is systematic. In addition, we observe that for each camera position, the matrix W⋆W^{\star} has condition number ≈1.5\approx 1.5, i.e., modulo a fixed scalar coefficient, W⋆W^{\star} is approximately a rotation matrix, and thus we can compute the rotation error in the inferred coordinate axis by using

> **译**：所有相机位置的平均绝对预测误差大约为 $1.6\,\text{cm}$（相比之下，真实位姿差约为 $5\,\text{cm}$），这表明该误差具有系统性。此外，我们观察到对于每个相机位置，矩阵 $W^{\star}$ 的条件数 $\approx 1.5$，即在相差一个固定标量系数的情况下， $W^{\star}$ 近似为一个旋转矩阵，因此我们可以通过以下公式计算推断坐标轴中的旋转误差：

 |  | W⋆≈W¯⋆=[cos⁡θ−sin⁡θsin⁡θcos⁡θ],W^{\star}\approx\overline{W}^{\star}=\begin{bmatrix}\cos\theta&-\sin\theta\\ \sin\theta&\cos\theta\end{bmatrix}, |

with W¯⋆≔U​V⊤\overline{W}^{\star}\coloneq UV^{\top} where UU and VV are the left and right singular vectors of W⋆W^{\star}, respectively.

> **译**：其中 $\overline{W}^{\star} \coloneq UV^{\top}$，$U$ 和 $V$ 分别为 $W^{\star}$ 的左奇异向量和右奇异向量。

Figure16 shows the camera position plotted against the rotation error in the V-JEPA 2-AC inferred coordinate axis. We observe that the rotation error in the inferred coordinate axis is almost a linear function of the camera position. We can most clearly see the effects of rotation errors in the inferred coordinate axis in our single-goal reaching experiments in Figure8. While the model is always able to move the arm within 44 cm of the goal based on visual feedback from the monocular RGB camera, rotation errors in the inferred coordinate axis result in relatively suboptimal actions at each planning step, yielding a non-maximal, albeit monotonic, decrease in the distance to goal at each step.

> **译**：图 16 展示了相机位置与 V-JEPA 2-AC 推断坐标轴中旋转误差的对应关系曲线。我们观察到，推断坐标轴中的旋转误差几乎是相机位置的线性函数。我们可以在图 8 的单目标到达实验中，最清晰地看到推断坐标轴中旋转误差的影响。尽管该模型始终能够根据单目 RGB 相机的视觉反馈将机械臂移动到距离目标 $4\,\text{cm}$ 以内，但推断坐标轴中的旋转误差会导致每个规划步骤中的动作相对次优，从而在每一步中产生非最大但单调递减的目标距离。

Interestingly, since errors in the inferred coordinate axis are primarily rotation-based, one can use this approach to “calibrate” their world model by simply rotating all inferred actions by W⋆W^{\star}, and thereby introduce the desired invariance to camera position. Such an unsupervised calibration phase would involve the robot performing random actions, solving a linear least squares problem by comparing its inferred optimal actions to the actual actions it executed, and then multiplying its inferred actions by the rotation matrix before sending them to the controller during task execution. While such an approach is interesting, we emphasize that we do no such calibration in our experiments.

> **译**：有趣的是，由于推断坐标轴中的误差主要基于旋转，人们可以通过简单地将所有推断动作乘以 $W^{\star}$ 来对世界模型进行“校准”，从而引入所需的相机位置不变性。这种无监督校准阶段包括：机器人执行随机动作，通过将推断出的最优动作与实际执行的动作进行比较来求解线性最小二乘问题，然后在任务执行期间将推断动作乘以旋转矩阵再发送给控制器。虽然这种方法很有趣，但我们要强调的是，在我们的实验中并未进行此类校准。

## Appendix C Visual Classification

We describe in more detail the evaluation procedure used for the classification tasks described in Section5.

> **译**：我们更详细地描述了第 5 节中所述分类任务评估所使用的评估程序。

### C.1 Hyperparameters

Probe Architecture.

> **译**：探针架构。

We train an attentive probe on top of the frozen encoder output using the training data from each downstream task. Our attentive probe is composed of four transformer blocks, each using 16 heads in the attention layer. The first three blocks use standard self-attention; the final block uses a cross-attention layer with a learnable query token. The output of the cross-attention layer in the final block is added back to the query token as a residual connection before applying the rest of the block (LayerNorm, followed by MLP with a single GeLU activation). The transformer blocks are followed by a final linear classifier layer.

> **译**：我们使用每个下游任务的训练数据，在冻结的编码器输出之上训练一个注意力探测器（attentive probe）。我们的注意力探测器由四个 Transformer 块组成，每个块在注意力层中使用 16 个头。前三个块使用标准的自注意力机制；最后一个块使用带有可学习查询 Token 的交叉注意力层。最后一块中交叉注意力层的输出通过残差连接加回到查询 Token 上，然后应用该块的其余部分（LayerNorm，随后是带有单个 GeLU 激活函数的 MLP）。Transformer 块之后是一个最终的线性分类器层。

Evaluation setup parameters.

> **译**：评估设置参数。

All models follow the same evaluation protocol and use a resolution of 256×256256\times 256, except our V-JEPA 2 ViT-g384. For video evaluations, we sampled multiple clip segments from each input video. During validation, we also extracted three spatial views from each segment (instead of one view during training). The number of clip segments, frame step parameter, and global batch size vary for each eval; parameters used for each evaluation can be found in Table15. By default, we use 16×2×316\times 2\times 3 inputs for SSv2 (16 frames clip, 2 temporal crops, 3 spatial crops), 16×8×316\times 8\times 3 for K400, 32×8×332\times 8\times 3 for COIN, and 32×4×332\times 4\times 3 for Diving-48 and Jester. V-JEPA 2 ViT-g384 uses a higher resolution of 384×384384\times 384 for K400, COIN, Diving-48, and Jester, 512×512512\times 512 for ImageNet and 384×384384\times 384 with 64×2×364\times 2\times 3 inputs for SSv2.

> **译**：除了我们的 V-JEPA 2 ViT-g384 之外，所有模型都遵循相同的评估协议，并使用 $256 \times 256$ 的分辨率。对于视频评估，我们从每个输入视频中采样了多个片段（clip）区间。在验证期间，我们还从每个片段中提取了三个空间视图（而不是训练期间的一个视图）。每个评估的片段区间数量、帧步长参数和全局批大小各不相同；各项评估所使用的参数可以在表 15 中找到。默认情况下，对于 SSv2，我们使用 $16 \times 2 \times 3$ 的输入（16 帧片段、2 个时间裁剪、3 个空间裁剪）；对于 K400，使用 $16 \times 8 \times 3$；对于 COIN，使用 $32 \times 8 \times 3$；对于 Diving-48 和 Jester，使用 $32 \times 4 \times 3$。V-JEPA 2 ViT-g384 针对 K400、COIN、Diving-48 和 Jester 使用 $384 \times 384$ 的更高分辨率，针对 ImageNet 使用 $512 \times 512$ 的分辨率，针对 SSv2 则使用 $384 \times 384$ 分辨率及 $64 \times 2 \times 3$ 的输入。

ImageNet evaluation.

> **译**：ImageNet 评估。

For ImageNet, we repeat each input image to produce a 16-frame video clip. We also use a larger global batch size (1024 instead of 256 or 128), and do not use multiple clips or views per sample.

> **译**：对于 ImageNet，我们重复每张输入图像以生成一个 16 帧的视频片段。我们还使用了更大的全局批大小（1024，而不是 256 或 128），并且每个样本不使用多个片段或视图。

Jester and Diving-48 evaluation.

> **译**：Jester 和 Diving-48 评估。

Our Jester and Diving-48 action classification evaluation tasks differ from the other understanding evaluations in several ways, primarily in that we employ a multilayer strategy. Instead of attending to the tokens from only the last layer of the encoder, we extract tokens from four encoder layers (the last layer and three intermediate layers) and attend to all of them. (Table16 shows the layers we used for each encoder size.) We also train the probes for these two evaluations with only three classification heads (instead of 20 for the other evaluations), but train for 100 epochs (instead of 20) as these evaluations benefit from longer training. We use a global batch size of 128 for both evaluations.

> **译**：我们的 Jester 和 Diving-48 动作分类评估任务在几个方面与其他理解评估不同，主要在于我们采用了多层策略。我们没有仅仅关注最后一层的 Token，而是从四个编码器层（最后一层和三个中间层）中提取 Token 并对所有这些 Token 进行注意力计算。（表 16 显示了我们为每个编码器尺寸所使用的层。）我们还使用仅三个分类头（而不是其他评估中的 20 个）来训练这两项评估的探测器，但训练了 100 个 Epoch（而不是 20 个），因为这些评估受益于更长时间的训练。这两项评估的全局批大小均设为 128。

Optimization.

> **译**：优化（Optimization）。

For each evaluation, we simultaneously train multiple classifier heads with different hyperparameters (learning rate and weight decay), reporting the accuracy of the best-performing classifier. For most of our evaluations (Kinetics, SSv2, COIN, and ImageNet), we train for 20 epochs and use 20 heads, each using one of five learning rate values and four weight decay values, and the learning rate decays according to a cosine schedule. We provide a summary of all hyperparameters in Table15.

> **译**：对于每项评估，我们使用不同的超参数（学习率和权重衰减）同时训练多个分类器头，并报告表现最好的分类器的准确率。对于我们的大多数评估（Kinetics、SSv2、COIN 和 ImageNet），我们训练 20 个 Epoch 并使用 20 个头，每个头使用五个学习率值和四个权重衰减值中的一个，并且学习率根据余弦调度（cosine schedule）进行衰减。我们在表 15 中提供了所有超参数的汇总。

Table 15: Visual Classification eval params. Default parameters used for the visual classification evaluations, with non-default values for each eval (* denotes default). All attentive probes use 4 transformer blocks with 16 heads.

> **译**：表 15：视觉分类评估参数（Visual Classification eval params）。视觉分类评估所使用的默认参数，以及每个评估的非默认值（* 表示默认值）。所有注意力探测器均使用带有 16 个头的 4 个 Transformer 块。

 | Parameter | Default (K400) | ImageNet | SSv2 | COIN | Jester/Diving-48

 | Number of frames | 16 | 16 | 16 | 32 | 32

 | Segments / Clip | 8 | 1 | 2 | 8 | 4

 | Views / Segment | 3 | 1 | * | * | *

 | Frame Step | 4 | n/a | * | * | 2

 | Epochs | 20 | * | * | * | 100

 | Batch Size (global) | 256 | 1024 | * | 128 | 128

 | Resolution | 256×256256\times 256 | * | * | * | *

 | Classifier Heads | 20 (4x5) | * | * | * | 3 (3x1)

 | Classifier Learning Rates | [5e-3 3e-3 1e-3 3e-4 1e-4] | * | * | * | [1e-3 3e-4 1e-4]

 | Classifier Weight Decay | [.8 .4 .1 .01] | * | * | * | [.8]

Table 16: Input layers for Jester/Diving-48. For each encoder size, indices of the four encoder layers whose tokens are used as input to the linear classifier in the Jester and Diving-48 evaluations.

> **译**：表 16：Jester/Diving-48 的输入层（Input layers for Jester/Diving-48）。对于每个编码器尺寸，其 Token 被用作 Jester 和 Diving-48 评估中线性分类器输入的四个编码器层的索引。

 | Encoder | # Layers | Attended Layers

 | ViT-L | 24 | 17, 19, 21, 23

 | ViT-H | 32 | 25, 27, 29, 31

 | ViT-g | 40 | 24, 29, 34, 39

### C.2 Additional Results

Probe Size.

Since we use a four-layer attentive probe for these evaluations, we investigate whether using a smaller probe impacts evaluation performance. We re-run our six understanding evaluations (for two model sizes, ViT-L and ViT-g) with a smaller probe consisting of a single cross-attention block using 16 attention heads. Unlike in Section5, we use 16 frames for all evaluations, including Diving-48 and Jester. See Table18 for classification performance—we confirm that our four-layer probe outperforms a single-layer attentive probe across all understanding evaluations (except for Jester), by an average of +1.4+1.4 points accuracy for ViT-L and +1.0+1.0 points for ViT-g.

> **译**：由于在这些评估中我们使用了四层注意力探针（attentive probe），我们探究了使用较小的探针是否会影响评估性能。我们使用由单个包含 16 个注意力头的交叉注意力块组成的较小探针，重新运行了六项理解评估（针对 ViT-L 和 ViT-g 两种模型大小）。与第 5 节不同，我们在所有评估（包括 Diving-48 和 Jester）中都使用了 16 帧。分类性能如表 18 所示——我们确认，在所有理解评估中（Jester 除外），我们的四层探针均优于单层注意力探针，对于 ViT-L，准确率平均提升了 +1.4 个百分点，对于 ViT-g，平均提升了 +1.0 个百分点。

Impact of encoder multilayer.

> **译**：编码器多层结构的影响。

We study the impact of feeding tokens from multiple layers from the encoder to the attentive probe during evaluation. Table17 shows that Diving-48 and Jester strongly benefit from information from deeper layers of the encoder.

> **译**：我们研究了在评估期间将编码器多个层的标记（tokens）输入给注意力探针的影响。表 17 显示，Diving-48 和 Jester 极大受益于来自编码器更深层的信息。

Table 17: Encoder Multilayer Ablation. We vary the number of encoder layers fed to the attentive probe. We report the classification performances of attentive probes trained on top of V-JEPA 2 with 16 frames at 256×256256\times 256 resolution.

> **译**：表 17：编码器多层消融。我们改变了输入至注意力探针的编码器层数。我们报告了在 16 帧、\(256\times 256\) 分辨率下，基于 V-JEPA 2 训练的注意力探针的分类性能。

 | Model | Encoder Layers | Diving-48 | Jester

 | ViT-g | 1 | 82.9 | 96.1

 | ViT-g | 4 | 86.7 | 97.6

Table 18: Probe Size Ablation. We vary the number of layers in the attentive probe. We report the classification performances of attentive probes trained on top of V-JEPA 2 with 16 frames at 256×256256\times 256 resolution.

> **译**：表 18：探针大小消融。我们改变了注意力探针中的层数。我们报告了在 16 帧、\(256\times 256\) 分辨率下，基于 V-JEPA 2 训练的注意力探针的分类性能。

 |  |  |  | Motion Understanding | Appearance Understanding

 | Model | Probe Layers | Avg. | SSv2 | Diving-48 | Jester | K400 | COIN | IN1K

 | ViT-L | 1 | 84.0 | 72.0 | 83.2 | 97.7 | 83.3 | 85.9 | 81.8

 | ViT-L | 4 | 85.6 | 73.6 | 87.1 | 97.7 | 85.1 | 86.8 | 83.5

 | ViT-g | 1 | 86.0 | 74.8 | 85.3 | 97.8 | 85.6 | 88.9 | 83.5

 | ViT-g | 4 | 87.0 | 75.6 | 86.7 | 97.6 | 86.6 | 90.7 | 84.6

## Appendix D Action Anticipation

We provide additional details, results, and ablations related to the Epic-Kitchen 100 action anticipation evaluation of Section6.

> **译**：我们提供了与第 6 节 Epic-Kitchen 100 动作预期（action anticipation）评估相关的更多详细信息、结果和消融实验。

### D.1 Hyperparameters

Probe Architecture.

> **译**：探针架构。

Our probe architecture for action anticipation follows the architecture of our classification probe described in SectionC.1, consisting of four transformer blocks, including a last cross-attention layer with a set of learnable query tokens, followed by a final linear classifier layer for each query token.

> **译**：我们的动作预期探针架构遵循附录 C.1 中描述的分类探针架构，由四个 Transformer 块组成，其中包括最后一层带有可学习查询标记集的交叉注意力层，随后是针对每个查询标记的最终线性分类器层。

Evaluation setup parameters.

> **译**：评估设置参数。

We use a focal loss (Lin et al., 2017) with a α=0.25\alpha=0.25 and γ=2.0\gamma=2.0 when training the probe; this loss is more suited for training with long-tailed imbalanced class distributions. We use a context of 32 frames with a frame-rate of 8 frames per second at resolution 256×256256\times 256 for V-JEPA 2 ViT-L, ViT-H, and ViT-g; and resolution 384×384384\times 384 for V-JEPA 2 ViT-g384. During probe training, we randomly sample an anticipation time between 0.250.25 and 1.751.75 seconds, and an anticipation point between 0.00.0 and 0.250.25. The anticipation point identifies a point in the action segment from which to perform anticipation; i.e., an anticipation point of 00 means that we predict the representation of the first frame in the action segment using our V-JEPA 2 predictor before feeding it to the probe, whereas an anticipation point of 11 means that we predict the representation of the last frame in the action segment before feeding it to the probe. The validation anticipation time is set to 1 second and the validation anticipation point is set to 00. We provide a summary of the hyperparameters, including the optimization parameters in Table19.

> **译**：我们在训练探针时使用了焦点损失（focal loss，Lin 等人，2017），其参数为 \(\alpha=0.25\) 和 \(\gamma=2.0\)；这种损失函数更适合长尾不平衡的类别分布训练。对于 V-JEPA 2 ViT-L、ViT-H 和 ViT-g，我们使用 32 帧的上下文、每秒 8 帧的帧率以及 \(256\times 256\) 的分辨率；对于 V-JEPA 2 ViT-g384，则使用 \(384\times 384\) 的分辨率。在探针训练期间，我们随机采样 0.25 到 1.75 秒之间的预期时间（anticipation time），以及 0.0 到 0.25 之间的预期点（anticipation point）。预期点确定了动作片段中开始进行预期的点；即，预期点为 0 意味着在使用 V-JEPA 2 预测器将其输入探针之前，预测动作片段中第一帧的表征，而预期点为 1 意味着在预测之前，预测动作片段中最后一帧的表征。验证预期时间设为 1 秒，验证预期点设酮为 0。我们在表 19 中总结了超参数，包括优化参数。

Table 19: Action Anticipation Evaluation params. Default parameters used for the EK100 Action Anticipation evaluation.

> **译**：表 19：动作预期评估参数。EK100 动作预期评估所使用的默认参数。

 | Parameter | EK100

 | Train Anticipation time | 0.25s – 1.75s

 | Train Anticipation point | 0.0 – 0.25

 | Val Anticipation time | 1s

 | Val Anticipation point | 0.0

 | Number of frames | 32

 | Frames per second | 8

 | Epochs | 20

 | Warmup epochs | 0

 | Batch Size (global) | 128

 | Classifier Heads | 20 (4x5)

 | Classifier Learning Rates | [5e-3 3e-3 1e-3 3e-4 1e-4]

 | Classifier Weight Decay | [1e-4 1e-3 1e-2 1e-1]

### D.2 Additional results

Impact of Architecture.

> **译**：架构的影响。

Table20 investigates the impact of providing the output of the V-JEPA 2 encoder, predictor, or both, to the action anticipation probe. Using encoder outputs already leads to competitive performance on the EK100 task. Adding the predictor provides a small but consistent improvement across action, verb, and object categories. In addition, using predictor outputs yields a non-trivial performance, but still at a much lower point compared to using the encoder, showing that the EK100 task mostly requires strong semantic understanding, as opposed to forecasting capabilities.

> **译**：表 20 探讨了将 V-JEPA 2 编码器、预测器或两者的输出提供给动作预期探针的影响。使用编码器输出已经能够在 EK100 任务上带来具有竞争力的性能。添加预测器可以在动作、动词和名词类别上提供微小但一致的改进。此外，使用预测器输出会产生不俗的性能，但与使用编码器相比仍然低得多，这表明 EK100 任务主要需要强大的语义理解能力，而不是预测能力。

Table 20: EK100: Impact of Anticipation Probe Inputs. We investigate the impact of providing the outputs of the V-JEPA 2 encoder, predictor, or both, to the action anticipation probe. Using encoder outputs already leads to competitive performance on the EK100 task. Adding the predictor provides a small but consistent improvement across action, verb and object categories.

> **译**：表 20：EK100：预期探针输入的影响。我们探讨了将 V-JEPA 2 编码器、预测器或两者的输出提供给动作预期探针的影响。使用编码器输出已经能够在 EK100 任务上带来具有竞争力的性能。添加预测器在动作、动词和名词类别上带来了微小但一致的改进。

 |  |  | Action Anticipation

 | Encoder | Predictor | Verb | Noun | Action

 | ✓ |  | 61.3 | 57.0 | 39.1

 |  | ✓ | 48.7 | 34.7 | 20.2

 | ✓ | ✓ | 63.6 | 57.1 | 39.7

Figure 17: Protocol ablation for action anticipation on EK100.(Left) Performance with respect to the number of context frames used for action anticipation. (Middle) Performance with respect to the frame rate (fps) used for inference; number of context frames fixed at 32. (Right) Performance with respect to the spatial resolution (height and width) of the context frames used for action anticipation.Figure 18: (Left): Impact of longer-term anticipation times. Performance on EK100 action anticipation, at several recall values and anticipation times. (Right): Distribution of success and failure cases of V-JEPA 2. Calculated on the validation set of EK100. VNA means that verb, noun and action are all correctly classified by the model. An X symbol means that the corresponding attribute is not correctly classified by the model. Note: the probe is composed of 3 independent classifiers for verb, noun and action, hence why the model can have a different prediction for the action and for the verb/noun pair.Impact of Input Resolution.

> **译**：图 17：EK100 动作预期的协议消融。（左）关于用于动作预期的上下文帧数的性能。（中）关于推理所用帧率（fps）的性能；上下文帧数固定为 32。（右）关于用于动作预期的上下文帧的空间分辨率（高度和宽度）的性能。图 18：（左）：长期预期时间的影响。在多个召回率值和预期时间下，EK100 动作预期的性能。（右）：V-JEPA 2 成功与失败案例的分布。在 EK100 验证集上计算得出。VNA 意为动词、名词和动作均被模型正确分类。X 符号表示对应的属性未被模型正确分类。注意：该探针由针对动词、名词和动作的 3 个独立分类器组成，因此模型对动作以及动词/名词对的预测可能不同。输入分辨率的影响。

We report in Figure17, the impact of input resolution and frame sampling parameters. In summary, V-JEPA 2 benefits from a longer context, a higher frame rate, and higher resolution, up to a point where the performance saturates or slightly decreases. The optimal performance is obtained by training with a 32-frames context length, a frame rate of 8 and a resolution of 384×384384\times 384.

> **译**：我们在图 17 中报告了输入分辨率和帧采样参数的影响。总之，V-JEPA 2 受益于更长的上下文、更高的帧率和更高的分辨率，直到性能饱和或略有下降的临界点。通过使用 32 帧的上下文长度、8 的帧率和 \(384\times 384\) 的分辨率进行训练，可以获得最佳性能。

Longer-term Prediction.

> **译**：长期预测。

We report in Figure18 (Left), the impact of predicting at a longer horizon, by varying the anticipation time between (1s, 2s, 4s, 10s). For each anticipation time, we report recall at several values (1, 5, 10, 20). The results show that the performance sharply decreases as the anticipation time increases, which is expected since forecasting the future in EK100 is a non-deterministic task.

> **译**：我们在图 18（左）中报告了通过在（1秒、2秒、4秒、10秒）之间变化预期时间来预测更长视野的影响。对于每个预期时间，我们报告了多个值（1、5、10、20）下的召回率。结果表明，随着预期时间的增加，性能急剧下降，这是预料之中的，因为在 EK100 中预测未来是一项非确定性任务。

Analysis of Failure Cases.

> **译**：失败案例分析。

We report in Figure18 (Right), the distribution of failure and success prediction, on the EK100 validation set, between each configuration of success/failure for verb, noun, and action. The model performs very well, and the most represented configuration is, therefore, a full success across verb noun and action. The most represented failure configurations all include a failure to find the action.

> **译**：我们在图 18（右）中报告了在 EK100 验证集上，动词、名词和动作的成功/失败各种配置之间的预测失败和成功分布。该模型表现非常出色，因此最具代表性的配置是动词、名词和动作的全方位成功。最具代表性的失败配置都包含未能找到动作的情况。

## Appendix E Video Question Answering

In this section, we provide details on training a V-JEPA 2 Multi-modal Large Language Model (MLLM). We follow the LLaVA framework (Liu et al., 2024a) to train the MLLM, where the vision backbone is using V-JEPA 2, and the LLM backbone can be any off-the-shelf pretrained LLM, akin to the non-tokenized early fusion(Wadekar et al., 2024) setup. The MLLM ingests the output embeddings of the vision encoder, which are projected to the hidden dimension of the LLM backbone using a projector module. The projector is typically a 2-layer MLP. The MLLM is trained using a mix of image-text and video-text paired data, in a series of progressive training steps.

> **译**：在本节中，我们提供了训练 V-JEPA 2 多模态大语言模型（MLLM）的详细信息。我们遵循 LLaVA 框架（Liu 等人，2024a）来训练 MLLM，其中视觉骨干网络使用 V-JEPA 2，而大语言模型骨干网络可以是任何现成的预训练大语言模型，类似于非标记化早期融合（non-tokenized early fusion，Wadekar 等人，2024）设置。该 MLLM 摄入视觉编码器的输出嵌入，并通过投影模块将其投影到大语言模型骨干网络的隐藏维度。该投影器通常是 2 层 MLP。该 MLLM 通过一系列渐进的训练步骤，使用图像-文本和视频-文本成对数据的混合进行训练。

To understand the impact of data scale, we use a dataset of 88.5 million image-text and video-text pairs, similar to what was used for training PerceptionLM (Cho et al., 2025). As mentioned in Section7, we investigate two setups: (a) controlled, where we train with 18M image and video-text pairs, and we evaluate V-JEPA 2 and other encoders on the exact same MLLM training setup, and (b) scaling, where we take V-JEPA 2 VITg384 and use the full aligment dataset. To further test the versatility of V-JEPA 2, we use Qwen2-7B-Instruct (Yang et al., 2024a) as the language backbone for the controlled experiments, and Llama 3.1 8B Instruct (Grattafiori et al., 2024) for the scaling experiments. We describe the training details in the following sections.

> **译**：为了理解数据规模的影响，我们使用了一个包含 8850 万个图像-文本和视频-文本对的数据集，这与训练 PerceptionLM（Cho 等人，2025 年）时使用的数据集类似。正如第 7 节所述，我们研究了两种设置：(a) 受控设置，即我们使用 1800 万个图像和视频-文本对进行训练，并在完全相同的 MLLM 训练设置上评估 V-JEPA 2 和其他编码器；(b) 规模化设置，即我们采用 V-JEPA 2 VITg384 并使用完整对齐数据集。为了进一步测试 V-JEPA 2 的多功能性，我们在受控实验中采用 Qwen2-7B-Instruct（Yang 等人，2024a）作为语言骨干网络，在规模化实验中采用 Llama 3.1 8B Instruct（Grattafiori 等人，2024）。我们将在后续章节中介绍训练细节。

### E.1 Processing Images and Videos as Input

Since video question answering uses video instead of image inputs, the number of output visual tokens increases significantly compared to image question answering. If required, we can use pooling methods to reduce the number of visual tokens. Popular pooling methods involve adaptive 2x2 pooling (Cho et al., 2025), Perceiver Sampler (Jaegle et al., 2021), Attentive Pooling (Bardes et al., 2024), etc.

> **译**：由于视频问答使用的是视频输入而非图像输入，与图像问答相比，输出的视觉标记（visual tokens）数量显著增加。如果需要，我们可以使用池化方法来减少视觉标记的数量。流行的池化方法包括自适应 2x2 池化（Cho 等人，2025 年）、Perceiver Sampler（Jaegle 等人，2021 年）、注意力池化（Attentive Pooling，Bardes 等人，2024 年）等。

Additionally, we observed that learning from image-text pairs is crucial for high performance in downstream benchmarks. In order to train with images, a simple approach is to repeat the given image for kk frames, where kk is the maximum amount of frames supported by V-JEPA 2. However, during our initial experiments we find this strategy is ineffective at improving downstream performance, as it does not allow the model to extract fine-grained information. Therefore, we employ a modified Dynamic S2S^{2} strategy introduced by Liu et al. (2024d) to provide V-JEPA 2 higher resolution granularity during training. This method adaptively processes an image at native resolution with different aspect ratios to preserve their original resolution, by creating a sequence of tiles of maximum size supported by V-JEPA 2. In case of videos, we choose to train with a fixed number of frames fnf_{n}, by balancing the number of visual tokens with compute budget.

> **译**：此外，我们观察到，从图像-文本对中进行学习对于下游基准测试的高性能至关重要。为了使用图像进行训练，一个简单的方法是将给定的图像重复 \(k\) 帧，其中 \(k\) 是 V-JEPA 2 支持的最大帧数。然而，在我们的初步实验中，我们发现该策略在提升下游性能方面效果不佳，因为它不允许模型提取细粒度信息。因此，我们采用了 Liu 等人（2024d）引入的改进型动态 \(S^2\) 策略，在训练期间为 V-JEPA 2 提供更高分辨率的粒度。该方法通过创建大小不超过 V-JEPA 2 所支持最大尺寸的图块（tiles）序列，以原生分辨率自适应处理具有不同宽高比的图像，从而保留其原始分辨率。对于视频，我们在平衡视觉标记数量与计算预算的前提下，选择使用固定数量的帧 \(f_n\) 进行训练。

### E.2 Controlled Setup

Training details

> **译**：训练细节

For the controlled setup, we follow the LLaVA-NEXT framework (Liu et al., 2024a; Zhang et al., 2024b), where we use Qwen2-7B-Instruct (Yang et al., 2024a) as the base LLM for all encoders. To reduce the number of visual tokens, we employ an attentive pooler with a factor of 4-16, depending on the compute budget and the number of visual patches. See Table 21 for more details.

> **译**：对于受控设置，我们遵循 LLaVA-NEXT 框架（Liu 等人，2024a；Zhang 等人，2024b），在所有编码器中均使用 Qwen2-7B-Instruct（Yang 等人，2024a）作为基础大语言模型（LLM）。为了减少视觉标记的数量，我们采用了一个缩放因子为 4-16 的注意力池化器（attentive pooler），具体取决于计算预算和视觉补丁（patches）的数量。更多详情请参见表 21。

Our training setup follows the LLaVA-NeXT pipeline (Li et al., 2024b), which consists of multiple staged training phases. Concretely, the stages consist of: a) aligning the attentive pooler with image captioning data (Stage 1), b) training the full model on high quality image captioning (Stage 1.5), and c) training the full model on large scale image question answering (Stage 2). We add an extra stage to train on large scale video captioning and question answering (Stage 3). We use 18 million image and video-text aligned data. The LLM progressively improves its understanding of the visual tokens after multiple staged training, with the biggest improvement in video question answering tasks after Stage 3.

> **译**：我们的训练设置遵循 LLaVA-NeXT 流水线（Li 等人，2024b），该流水线包含多个阶段性训练阶段。具体而言，这些阶段包括：a) 使用图像描述（captioning）数据对齐注意力池化器（阶段 1）；b) 在高质量图像描述数据上训练完整模型（阶段 1.5）；c) 在大规模图像问答数据上训练完整模型（阶段 2）。我们增加了一个额外阶段，用于在大规模视频描述和问答数据上进行训练（阶段 3）。我们使用了 1800 万个图像和视频-文本对齐数据。经过多次阶段性训练后，大语言模型对视觉标记的理解逐渐提升，其中在阶段 3 之后的视频问答任务中提升最为显著。

We explore frozen and finetuned encoder alignment setups. In both setups, full parameters of the LLM and projector are trained, and in the latter, the V-JEPA 2 parameters are additionally unfrozen. To reduce the number of visual tokens and keep the MLLM context length fixed, we employ an attentive pooler as the projector to reduce the number of visual tokens by a factor of 4, unless otherwise denoted. The implementation used for this controlled study is based on the Llava-NEXT codebase,444https://github.com/LLaVA-VL/LLaVA-NeXT and uses Pytorch 2.5.1, Transformers 4.46.0, Flash attention 2 and DeepSpeed 0.14.4 for model implementation, faster training and multi-gpu model sharding respectively. We train all models using 128 H100 GPUs with an effective batch size of 256 across all stages. We perform all optimizations using AdamW with 0 weight decay. For Stages 1 and 1.5, we use learning rate of 1e-5 with cosine decay, and for Stages 2 and 3 we use constant learning rate of 5e-6. In all stages, we use linear warmup for the first 3% of training steps. Training hyperparameters are listed in Table 21.

> **译**：我们探讨了冻结与微调编码器的对齐设置。在这两种设置中，大语言模型和投影器的完整参数均会参与训练；而在后者中，V-JEPA 2 的参数也会被解冻。为了减少视觉标记的数量并保持 MLLM 上下文长度固定，除非另有说明，我们采用注意力池化器作为投影器，将视觉标记的数量减少 4 倍。本受控研究所使用的实现基于 Llava-NEXT 代码库（https://github.com/LLaVA-VL/LLaVA-NeXT），并分别使用 Pytorch 2.5.1、Transformers 4.46.0、Flash Attention 2 和 DeepSpeed 0.14.4 来实现模型架构、加快训练速度以及进行多 GPU 模型切分（sharding）。我们在所有阶段使用 128 张 H100 GPU 训练所有模型，各阶段的有效批次大小（batch size）均为 256。我们使用权重衰减为 0 的 AdamW 执行所有优化。对于阶段 1 和 1.5，我们使用学习率为 1e-5 并带有余弦衰减（cosine decay）；对于阶段 2 和 3，我们使用 5e-6 的常数学习率。在所有阶段中，我们在训练的前 3% 步骤中使用线性预热（linear warmup）。训练超参数列于表 21 中。

Baselines.

To assess the ability of V-JEPA 2 to capture spatiotemporal details for VidQA, we compare to leading off-shelf image encoders. Specifically, we compare to DINOv2 (Oquab et al., 2023), SigLIP2 (Tschannen et al., 2025), and Perception Encoder (Bolya et al., 2025). DINOv2 is a self-supervised image model, while SigLIP2 and Perception Encoder are both trained with language supervision using noisy image-text captions. We apply all image encoders at their “native” pretrained resolution, which is 518px, 384px, and 448px, respectively, on each video frame independently.

> **译**：为了评估 V-JEPA 2 捕获视频问答（VidQA）时空细节的能力，我们将其与领先的现成图像编码器进行了比较。具体而言，我们将其与 DINOv2（Oquab 等人，2023 年）、SigLIP2（Tschannen 等人，2025 年）以及 Perception Encoder（Bolya 等人，2025 年）进行了对比。DINOv2 是一个自监督图像模型，而 SigLIP2 和 Perception Encoder 都是通过使用带有噪声的图像-文本描述进行语言监督训练的。我们将所有图像编码器分别独立应用于视频的每一帧，并采用它们各自“原生”的预训练分辨率（分别为 518px、384px 和 448px）。

We keep all training details the same, except that we increase the attentive pooling ratio to 16 to keep the number of image tokens relatively similar among models. See Table 21 for details.

> **译**：我们保持所有训练细节不变，唯一的例外是将注意力池化比例增加到 16，以使各模型之间的图像标记数量保持相对一致。详情请参见表 21。

Table 21: Hyperparameters for controlled comparison of vision encoders. We use each vision encoder with its native pretrained input resolution.

> **译**：表 21：视觉编码器受控比较的超参数。我们为每个视觉编码器使用了与其原生预训练输入相匹配的分辨率。

 | Model | Pooling Ratio | Vision Tokens | BS | Stage 1/1.5 LR | Stage 2/3 LR | WD | Frames

 | V-JEPA 2 ViT-L256 | 4 | 4096 | 256 | 1e-5 | 5e-6 | 0.0 | 128

 | V-JEPA 2 ViT-H256 | 4 | 4096 | 256

 | V-JEPA 2 ViT-g256 | 4 | 4096 | 256

 | V-JEPA 2 ViT-g384 | 4 | 9216 | 256

 | V-JEPA 2 ViT-g512 | 8 | 8192 | 256

 | DINOv2518 | 16 | 10952 | 256 | 1e-5 | 5e-6 | 0.0 | 128

 | SigLIP2384 | 16 | 5832 | 256

 | PE448 | 16 | 8192 | 256

Figure 19: Impact of video duration during visual instruction tuning. We investigate the effect of increasing the number of frames during visual instruction tuning, where the encoder is frozen. We observe that with more frames, V-JEPA 2 performance linearly increases compared to DINOv2, an SSL-based image encoder, showing the potential of V-JEPA 2 to scale with more frames. Evaluation.

> **译**：图 19：视觉指令微调期间视频持续时间的影响。我们研究了在视觉指令微调期间增加帧数的效果（此时编码器处于冻结状态）。我们观察到，与基于 SSL 的图像编码器 DINOv2 相比，随着帧数的增加，V-JEPA 2 的性能呈线性增长，这展现了 V-JEPA 2 随着帧数扩展的潜力。评估。

To evaluate the capability of V-JEPA 2 to understand the world through video and language, we select popular evaluation datasets built to test spatio-temporal reasoning abilities. To ensure reproducible evaluation, we utilize the lmms-eval library (Li et al., 2024a; Zhang et al., 2024a) to conduct our experiments, which is a vision model enabled fork of llm-eval-harness(Gao et al., 2024), which is a popular evaluation library for evaluating LLMs on text-based tasks. In the controlled setup, for each model and dataset, we evaluate by using uniform frame sampling mechanism, and choosing 128 frames during inference. For PerceptionTest, we further train the model for 5 epochs on the training set.

> **译**：为了评估 V-JEPA 2 通过视频和语言理解世界的能力，我们选取了专门用于测试时空推理能力的流行评估数据集。为确保评估的可复现性，我们利用 lmms-eval 库（Li 等人，2024a；Zhang 等人，2024a）来进行实验。该库是 llm-eval-harness（Gao 等人，2024 年）的视觉模型启用分支（fork），而后者是用于在基于文本的任务上评估大语言模型的流行评估库。在受控设置中，针对每个模型和数据集，我们采用统一的帧采样机制，并在推理时选择 128 帧。对于 PerceptionTest，我们在训练集上对模型进行了额外的 5 个周期的训练。

Impact of Video Duration

> **译**：视频持续时间的影响

In the controlled setup, we perform an analysis to understand V-JEPA 2’s capability in long-form video understanding. We train MLLMs on V-JEPA 2 and DINOv2, keeping the encoders frozen, and by increasing the number of frames we use in training and testing. We observe as the number of frames increases, performance on downstream tasks linearly improves for V-JEPA 2, but decreases and remains flat in case of DINOv2 (Figure 19). This highlights the potential of video encoders such as V-JEPA 2 to understand long-form videos with natural language queries, via adapting an LLM using V-JEPA 2 as the visual encoder.

> **译**：在受控设置中，我们进行了一项分析，旨在了解 V-JEPA 2 在长视频理解方面的能力。我们在训练和测试中增加帧数，同时保持编码器冻结，并在 V-JEPA 2 和 DINOv2 上训练 MLLM。我们观察到，随着帧数的增加，V-JEPA 2 在下游任务上的性能呈线性提升，而 DINOv2 的性能则下降并保持平稳（图 19）。这凸显了像 V-JEPA 2 这类视频编码器通过以 V-JEPA 2 作为视觉编码器来适配大语言模型，从而利用自然语言查询来理解长视频的巨大潜力。

### E.3 Data scaling setup

Table 22: Data scaling training parameters.

> **译**：表 22：数据规模化训练参数。

 | Parameter | Values

 | Common parameters

 | Crop Size | 384

 | Video Frames per Second | 1

 | Sampling method | Uniform

 | Seed | 777

 | Stage 1

 | Steps | 16000

 | Warmup Steps | 96

 | Batch Size (global) | 128

 | Learning Rate | 1e-4

 | Final Learning Rate | 1e-6

 | Weight Decay | 0.05

 | Max sequence length | 1920

 | Stage 2

 | Steps | 35000

 | Warmup Steps | 200

 | Batch Size (global) | 2048

 | Learning Rate | 4e-5

 | Final Learning Rate | 4e-7

 | Weight Decay | 0.05

 | Max sequence length | 6400

 | Image tiles | 16

 | Video frames | 16

 | Stage 3

 | Steps | 28000

 | Early stopping step | 22000

 | Warmup Steps | 168

 | Batch Size (global) | 2048

 | Learning Rate | 1e-5

 | Final Learning Rate | 1e-7

 | Weight Decay | 0.05

 | Max sequence length | 12800

 | Image tiles | 32

 | Video frames | 32

Training details

> **译**：训练细节

In the scaling setup, we follow the framework used by Cho et al. (2025) to train Perception LM 8B. Specifically, we utilize the released codebase, which is based on Lingua (Videau et al., 2024). We modify the code to use V-JEPA 2 encoder, and we use the Llama 3.1 8B Instruct (Grattafiori et al., 2024) as the backbone LLM. Unlike Cho et al. (2025), we do not use pooling, instead we train V-JEPA 2 VIT-g384 using MLP projector, leading to 288 tokens per frame. The training setup also consists of three progressive stages: Stage 1: aligning the MLP pooler with image captioning data; Stage 2: training on a mix of image-text captioning and QA data; and Stage 3) training on video-text captioning and QA data. We scale up the data size to 88.5 million samples. Our setup uses Pytorch 2.5.1 and Perception LM training code,555https://github.com/facebookresearch/perception_models modified with the V-JEPA 2 encoder. We train on 512 H100 GPUs for Stage 2 and Stage 3 with a global batch size of 2048 and 1024 respectively. Details of the training hyperparams are provided in Table 22.

> **译**：在规模化设置中，我们遵循 Cho 等人（2025 年）用于训练 Perception LM 8B 的框架。具体而言，我们使用了基于 Lingua（Videau 等人，2024 年）开源的代码库。我们修改了代码以使用 V-JEPA 2 编码器，并采用 Llama 3.1 8B Instruct（Grattafiori 等人，2024 年）作为骨干大语言模型。与 Cho 等人（2025 年）不同，我们不使用池化，而是通过 MLP 投影器训练 V-JEPA 2 ViT-g384，从而每帧产生 288 个 token。训练设置还包括三个渐进阶段：阶段 1：利用图像描述数据对齐 MLP 池化层；阶段 2：在图像-文本描述和问答数据的混合集上进行训练；阶段 3：在视频-文本描述和问答数据上进行训练。我们将数据规模扩大到了 8,850 万个样本。我们的设置使用 PyTorch 2.5.1 以及修改后集成 V-JEPA 2 编码器的 Perception LM 训练代码（555https://github.com/facebookresearch/perception_models）。在阶段 2 和阶段 3 中，我们在 512 张 H100 GPU 上进行训练，全局批次大小分别为 2048 和 1024。训练超参数的详细信息见表 22。

Baselines.

We compare our scaling runs with Qwen2VL (Wang et al., 2024a), Qwen2.5VL (Qwen Team et al., 2025), InternVL-2.5 (Chen et al., 2024), and PerceptionLM 8B (Cho et al., 2025). Baseline numbers are sourced directly from the papers, except for MVP which we run ourselves.

> **译**：我们将我们的规模化运行结果与 Qwen2VL（Wang 等人，2024a）、Qwen2.5VL（Qwen 团队等人，2025 年）、InternVL-2.5（Chen 等人，2024 年）以及 PerceptionLM 8B（Cho 等人，2025 年）进行了对比。基准数据直接取自相关论文，但 MVP 除外，该数据由我们亲自运行得出。

Evaluation.

We follow similar evaluation pipeline as reported in the controlled setup, using lmms-eval library. We report our model evaluations on 32 frames.

> **译**：我们遵循与受控设置中报道类似的评估流水线，使用 lmms-eval 库。我们报告了模型在 32 帧下的评估结果。
