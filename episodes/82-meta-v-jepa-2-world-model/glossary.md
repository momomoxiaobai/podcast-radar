# 人物与术语

## 关键人物与机构

| 人物 / 机构 | 身份背景 | 本期角色 |
| :--- | :--- | :--- |
| **Meta FAIR（Fundamental AI Research）** | Meta 旗下基础人工智能研究实验室，联合 Mila 与 Polytechnique Montréal 合作 | V-JEPA 2 与 V-JEPA 2-AC 技术报告发布方，同步开源全部权重、训练代码与评测管线（`facebookresearch/vjepa2`） |
| **Mahmoud Assran & Adrien Bardes** | Meta FAIR 核心研究员，分别领衔 I-JEPA（2023）与初代 V-JEPA（2024） | 本研究共同核心主创，主导将潜空间掩码预测从图像与短视频推进至百万小时规模与十亿参数级世界模型 |
| **Nicolas Ballas & Michael Rabbat** | Meta FAIR 资深研究科学家与项目负责人 | 本论文通讯作者（`ballasn@meta.com`、`mikerabbat@meta.com`），统筹自监督视频表征缩放与世界模型全栈研究 |
| **Yann LeCun（杨立昆）** | 图灵奖得主、Meta 首席 AI 科学家、JEPA 理论奠基人 | 论文核心团队成员；2022 年在《A Path Towards Autonomous Machine Intelligence》提出 JEPA 与潜空间世界模型路线，本研究是其在真机操控与视频大模型上的首次全面规模化验证 |
| **Franziska Meier** | Meta FAIR 机器人与具身智能资深研究员 | 论文核心团队成员，领衔机器人学习与控制方向，支撑 V-JEPA 2-AC 在双实验室 Franka 机械臂上的零样本闭环部署 |
| **David Fan、Quentin Garrido、Russell Howes、Mojtaba Komeili 等** | Meta FAIR 核心研发团队（共 30 位作者，含 Koustuv Sinha、Artem Zholus、Matthew Muckley、Sarath Chandar 等） | 分别负责无语言视觉扩展、YT1B 聚类数据清洗、EK100 动作预判、8B 视频问答对齐及 DROID 真机规划验证 |
| **DROID（Distributed Robot Interaction Dataset）** | 斯坦福、伯克利等机构联合发布的开源真实桌面机械臂遥操作数据集 | V-JEPA 2-AC 唯一的机器人后训练数据源：仅取其左外置单目视角中 4 秒以上的无标注原始视频（不足 62 小时、约 2.3 万条含成败轨迹） |
| **Octo（octo-base-1.5）** | UC Berkeley 等开源的通用视觉-语言-动作（VLA）模仿学习策略模型 | 真机零样本规划的核心 VLA 对标基线：经 100 万条 Open-X 轨迹预训练并在完整 DROID 上事后重标注微调，抓放成功率（`10%–15%`）大幅落后于 V-JEPA 2-AC（`65%–80%`） |
| **NVIDIA Cosmos（7B 连续潜在扩散模型）** | 英伟达发布的物理 AI 视频生成世界基础模型平台（预训练自 2,000 万小时视频） | 真机操控的核心视频生成世界模型对标基线；本论文首次将其动作微调版本跑通真机 MPC，单步耗时 4 分钟且抓放为 `0%`，凸显潜空间规划 `15×` 提速优势 |
| **PerceptionLM (PLM 8B) & Perception Encoder (PE)** | Meta 同门发布的开源多模态视频语言模型与图文对比视觉编码器（PEcoreG 达 1.9B） | 本研究在视觉分类与 8B 视频问答中的核心对标与对齐管线参照；V-JEPA 2 在五项时序物理问答上刷新了 PLM 8B 保持的 SOTA |
| **DINOv2 & SigLIP 2** | Meta 自监督图像编码器标杆（DINOv2）与 Google 多语种图文对比编码器（SigLIP 2） | 既作为视觉分类与受控 VidQA 的关键静态图像对标基线，DINOv2 ViT-L 还被直接用于 YT1B 3.16 亿场景的嵌入提取与聚类清洗 |
| **InternVideo2 & PlausiVL** | 上海人工智能实验室等研发的视频图文大模型（1B/6B）及专用动作预判大语言模型（8B） | 前者为动作分类重要视频对标；后者为 EK100 动作预判前 SOTA（`27.6`），被仅 300M 冻结底座的 V-JEPA 2 ViT-L（`32.7`）正面超越 |

## 核心技术与概念

| 术语 | 通俗解释 |
| :--- | :--- |
| **JEPA（联合嵌入预测架构，Joint-Embedding Predictive Architecture）** | 由 Yann LeCun 提出的自监督世界模型范式：不在像素空间硬重构画面，而是在抽象表征空间预测缺失或未来状态，主动过滤掉草叶纹理等不可预测噪声，专注物理与运动规律 |
| **潜空间掩码去噪（Mask-Denoising in Representation Space）** | V-JEPA 2 第一阶段核心目标：对视频管块（`2×16×16`）施加多块遮挡，用预测器结合可学习掩码 Token $\Delta_y$ 回归完整视频在 EMA 教师编码器（加 `stop-grad`）中的 L1 特征 |
| **EMA 教师编码器与 Stop-Grad** | 目标分支权重取上下文编码器权重的指数移动平均（`EMA = 0.99925`）并切断梯度回传，是防止纯潜空间预测退化为恒定常数（表征塌陷）的核心防线 |
| **3D-RoPE（三维旋转位置编码）** | 将每个 Token 特征通道均分为时间（$T$）、高度（$H$）、宽度（$W$）三段并分别施加 1D 旋转位置编码，取代绝对正余弦编码，显著稳住 1B ViT-g 模型的长程训练 |
| **VideoMix22M（VM22M）与聚类检索清洗** | 由 SSv2、Kinetics、HowTo100M、ImageNet 与清洗版 YT1B 拼成的 2,200 万样本库；将 YT1B 切出 3.16 亿场景、经 DINOv2 聚成 150 万簇后按目标分布筛留 21 万簇（1.15 亿场景），防止第 600 epoch 后模型退化 |
| **WCD 调度与渐进式高分降温（Progressive Resolution）** | 采用「预热-恒定-线性衰减」调度：前 240K 步在 `16 帧 · 256px` 低算力高速预训练，仅在最后 12K 步降温阶段扩至 `64 帧 · 384px`，避开约 60 GPU-年开销并实现 **`8.4×`** 提速 |
| **V-JEPA 2-AC（动作条件世界模型）** | 冻结 1B ViT-g 逐帧提取 `16×16×1408` 特征图，在上方用不足 62 小时无标注 DROID 视频训练的 300M 参数、24 层自回归预测器，将 7 维机械臂状态与动作交错输入以预测下一帧潜表征 |
| **块因果注意力（Block-Causal Attention）** | V-JEPA 2-AC 预测器的注意力掩码模式：第 $t$ 步的所有空间特征 Patch 可相互关注并关注当前及历史步（$\le t$）的动作、末端位姿与视觉特征，但严格屏蔽未来时间步 |
| **教师强制与两步推演联合损失（Teacher Forcing + Rollout Loss）** | 后训练双 L1 目标：`Teacher Forcing`（$T=15$）以真实历史监督单步预测，`2-Step Rollout`（$T_r=2$）把模型自身输出回灌再预测一步并穿透反向传播，有效遏制多步自回归误差漂移 |
| **能量最小化规划与 CEM 滚动时域控制（MPC）** | 不训练任何策略网络，而是用交叉熵方法（800 样本 × 10 轮迭代）搜索令想象状态与目标图像表征 L1 距离 $\mathcal{E}$ 最小的动作序列，每次仅执行第一步并闭环重规划 |
| **L1 球动作约束（L1-Ball Constraint）** | CEM 采样时强制单步 7 维动作落在原点半径 `0.075` 的 L1 球内（对应末端最大单步位移约 `13 cm`），防止优化器搜出超出训练分布的失真大幅动作 |
| **4 层注意力探针与多层特征融合（Attentive Probe）** | 冻结编码器后挂载的 3 层自注意力 + 1 层可学习查询交叉注意力轻量分类头；在 Diving-48 与 Jester 上融合 4 个深浅编码层特征，可把 Diving-48 精度直接拉高 `+3.8` 点 |
| **EK100 动作预判与 Focal Loss** | Epic-Kitchens-100 要求仅看动作前 1 秒截止的 32 帧第一视角视频预测未来动作（3,568 类）；V-JEPA 2 拼接编码器与未来 1 秒预测器输出，配 3 个查询 Token 与 Focal Loss 取得 `39.7` Recall@5（+44%） |
| **非分词早融合与 Dynamic $S^2$ 切片** | LLaVA 式多模态对齐架构：用投影器直接把 V-JEPA 2 视觉 Patch 送入 LLM；静态图采用改进的 Dynamic $S^2$ 多瓦片原生分辨率切片，克服直接复制静帧丢失细节的短板 |
| **最小视频对基准（MVP）与直觉物理透视解码器** | MVP 通过极细微差异视频对消除单帧与文本捷径；附录 B.3 另训确定性 ViT-L 前馈像素解码器透视 2-AC 想象，经开爪/闭爪反事实检验印证其具备物体恒常性与重力直觉 |
| **相机摆位旋转矩阵自校准（SVD Calibration）** | 附录 B.4 通过 `35°–85°` 扫角发现未标定单目相机的坐标推断误差近似为条件数 `1.5` 的纯二维旋转矩阵 $W^\star \approx UV^\top$，揭示机械臂靠随机运动即可实现无监督自校准 |
