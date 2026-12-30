# Introducing GPT-Live-1.2 with Full-Duplex Video · 原文全文

> **来源说明**：源自官方原文全文（https://openai.com/index/introducing-gpt-live-1-2/）
>
> **阅读导航**：本页为 100% 完整原始文本（零删减，支持上方关键词检索跳转）。快速把握核心结论请切换 [[tab:digest|精华摘要]]，图文结构化精读请切换 [[tab:transcript|精编全文]]，人物与概念速查见 [[tab:glossary|人物与术语]]。

---

December 18, 2026

ReleaseProduct

> **译**：产品发布

# Introducing GPT‑Live‑1.2 with full-duplex video

A new voice model that can listen, speak, and see—all at the same time

> **译**：一个能够同时倾听、说话和观看的全新语音模型

We’re introducing GPT‑Live‑1.2, our smartest and most natural-sounding voice model yet, with native support for full-duplex video.

> **译**：我们推出了迄今为止最智能、语音听感最自然的模型 GPT-Live-1.2，并原生支持全双工视频。

With GPT‑Live‑1.2, ChatGPT can listen, speak, and see all at once with the same natural back-and-forth you’re used to with earlier GPT‑Live models. Live video is particularly useful for things like step-by-step guidance, proactive feedback, and translating written text. For example, you can point your camera at furniture you’re assembling and get live updates during each step of the process, or translate street signage while traveling abroad.

> **译**：借助 GPT-Live-1.2，ChatGPT 可以同时进行听、说、看，带来与早期 GPT-Live 模型同样自然流畅的互动体验。实时视频在分步指导、主动反馈以及翻译书面文本等场景下尤其有用。例如，你可以将镜头对准正在组装的家具，在整个组装过程的每一步获取实时更新，或者在出国旅行时翻译街头路标。

You’re always in control of what ChatGPT sees – the camera is only active when you turn on live video to ask questions about the world around you. You can also share your phone screen with ChatGPT and talk through what’s currently visible, like a car insurance form you’re filling out or finding your way around a new app.

> **译**：你始终对 ChatGPT 所看到的内容拥有完全控制权——只有当你主动开启实时视频、以便就周围的世界提问时，摄像头才会处于激活状态。你还可以与 ChatGPT 共享手机屏幕，并直接讨论当前屏幕上可见的内容，例如正在填写的汽车保险表单或探索新应用时的导航。

GPT‑Live‑1.2 is now the default voice model for Plus, Pro, Business, and Enterprise users in ChatGPT, and includes live video and screen sharing on iOS and Android. It also powers voice in Codex and calls with your dot. GPT‑Live‑1.2 Quip is the default voice model for Free and Go users in ChatGPT. It brings better intelligence than GPT‑Live‑1.1 alongside improved audio perception and instruction following to our most accessible plans. We’re also launching 15 new voices in English (UK, India, Australia, Ireland), Egyptian Arabic, Mandarin Chinese, Spanish (Spain), and Turkish, bringing a total of 41 unique voices across 11 languages to ChatGPT.

> **译**：目前，GPT-Live-1.2 已成为 ChatGPT 中 Plus、Pro、Business 和 Enterprise 用户的默认语音模型，并在 iOS 和 Android 端支持实时视频与屏幕共享。它还为 Codex 中的语音以及 your dot 的通话提供支持。GPT-Live-1.2 Quip 是 ChatGPT 中 Free 和 Go 用户的默认语音模型，它为我们最普及的版本带来了超越 GPT-Live-1.1 的智能水平、以及改进后的音频感知和指令遵循能力。此外，我们还在英语（英国、印度、澳大利亚、爱尔兰）、埃及阿拉伯语、普通话、西班牙语（西班牙）和土耳其语中推出了 15 种新声音，使 ChatGPT 支持的语言达到 11 种、共计 41 种独特的语音。

Developers can now use GPT‑Live‑1.2 in the OpenAI API, including full-duplex video capabilities. We’re also launching 10 new voices in the API across Turkish, Mandarin, Spanish, Korean, Egyptian Arabic, and Indian English—bringing the total number of API voices you can choose to 40.

> **译**：开发者现在可以在 OpenAI API 中使用 GPT-Live-1.2，其中包括全双工视频功能。我们还在 API 中推出了覆盖土耳其语、普通话、西班牙语、韩语、埃及阿拉伯语和印度英语的 10 种新声音，使你可供选择的 API 语音总数达到 40 种。

## Native full-duplex video

GPT‑Live‑1 introduced a full-duplex audio architecture, allowing the model to listen and speak at the same time. GPT‑Live‑1.2 extends this architecture to live video — enabling the model to listen, speak, and see all at once.

> **译**：GPT-Live-1 引入了全双工音频架构，允许模型同时进行倾听和说话。GPT-Live-1.2 将该架构延伸至实时视频——使模型能够同时进行倾听、说话和观看。

During voice conversations in ChatGPT, the model continuously processes speech and video frames from your camera or shared phone screen. At the same time, it determines when to speak or when to delegate more complex reasoning tasks to our frontier models. This lets the model do things like troubleshoot hardware issues, translate written text, or give visual feedback, all in real time.

> **译**：在 ChatGPT 的语音对话过程中，模型会持续处理来自你的相机或共享屏幕的语音与视频帧。同时，它会自主判断何时开口说话，或何时将更复杂的推理任务分派给我们的前沿模型。这使得模型能够实时完成诸如排查硬件问题、翻译书面文本或提供视觉反馈等任务。

## Improved intelligence and naturalness

GPT‑Live‑1.2 is much better at reasoning through what you’ve said and following your instructions, including things like how detailed responses should be and when and how it should chime in. Conversations also feel more natural and expressive, with more authentic and consistent accents across a wide range of languages. Even in noisy environments, it can distinguish between speakers, keep track of who said what, and recognize when it’s being addressed.

> **译**：GPT-Live-1.2 在理解你的发言以及遵循指令（包括响应的详细程度、以及何时以何种方式插话等）方面的能力显著增强。对话也显得更加自然和富有表现力，在广泛的语言范围内具有更地道、更连贯的口音。即使在嘈杂的环境中，它也能区分不同的发言者、追踪谁说了什么，并识别出何时是在对自己说话。

## Evaluations

GPT‑Live‑1.2 scored higher than or tied every other model we evaluated on 4 out of 5 video benchmarks.

> **译**：在 5 个视频基准测试中的 4 个上，GPT-Live-1.2 的得分高于或追平了我们评估的所有其他模型。

GPT‑Live‑1.2 also scored higher than every other model on 4 out of 5 voice benchmarks.

> **译**：在 5 个语音基准测试中的 4 个上，GPT-Live-1.2 的得分也高于所有其他模型。

All scores in both tables are percentages. A dash means we don’t report a comparable score.

> **译**：两个表格中的所有得分均为百分比。破折号（-）表示我们没有报告可比的得分。

## Show ChatGPT what you see

Live video in ChatGPT enables use cases that weren’t possible with voice alone. ChatGPT can now see the world around you and proactively respond to what it sees in real-time, making it particularly useful for answering questions, solving problems with step-by-step guidance, learning with proactive feedback, and translating written text.

> **译**：ChatGPT 中的实时视频实现了仅靠语音无法完成的使用场景。ChatGPT 现在能够观察你周围的世界，并实时对所见内容做出主动响应，这使其在回答问题、通过分步指导解决问题、借助主动反馈进行学习以及翻译书面文本时特别有用。

Answer questions about the world around you

> **译**：解答关于你周围世界的各种问题

ChatGPT can help you follow your curiosity and answer questions about your surroundings. You can point it at a plant you want to identify, a city landmark you want to learn more about, or a parking sign you’re trying to decipher.

> **译**：ChatGPT 可以帮助你顺应好奇心，解答关于周边环境的各种问题。你可以将镜头对准想要识别的植物、希望深入了解的城市地标，或是试图解读的停车标志。

To use live video in ChatGPT, start a voice conversation and click the video icon in the top right corner. Once a live video session has started, you can have a conversation with ChatGPT about what your camera sees.

> **译**：要在 ChatGPT 中使用实时视频，请启动语音对话并点击右上角的视频图标。一旦实时视频会话启动，你就可以与 ChatGPT 就相机所看到的画面展开对话。

Troubleshoot problems with step-by-step guidance

> **译**：通过分步指导排查并解决问题

ChatGPT can also guide you through solving everyday problems, such as troubleshooting a broken dishwasher, replacing a flat tire, or learning a new recipe. Show it what you see, and it can walk you through what to do step-by-step.

> **译**：ChatGPT 还可以引导你解决日常问题，例如排查故障洗碗机、更换爆胎或学习新食谱。将你看到的画面展示给它，它就能一步步指导你该怎么做。

Learn something new

> **译**：学习新知识

Full-duplex video lets ChatGPT listen, speak, and see simultaneously, so it can proactively chime in when it makes sense. During an intensive yoga session, it could react at the very moment when your form in a specific pose starts to waver.

> **译**：全双工视频让 ChatGPT 能够同时听、说、看，因此它可以在合适的时候主动插话。例如在进行高强度的瑜伽练习时，它能在你特定体式的姿势开始摇晃的那一瞬间做出反应。

Translate written text

> **译**：翻译书面文本

When traveling somewhere you don’t speak the language, ChatGPT with live video can be particularly helpful with translating restaurant menus, navigating street signage, or explaining museum signs.

> **译**：当你前往不熟悉当地语言的地方旅行时，带有实时视频功能的 ChatGPT 在翻译餐厅菜单、看懂街头路标或解释博物馆说明牌时会非常有用。

Share your screen

> **译**：共享你的屏幕

Screen sharing lets you talk to ChatGPT about an app, document, or anything else on your phone screen. For example, if you’re exploring a new app or trying to change an unfamiliar phone setting, you can share your screen and have ChatGPT guide you through it as you go.

> **译**：屏幕共享让你能够与 ChatGPT 讨论应用、文档或手机屏幕上的任何其他内容。例如，当你正在探索一个新应用或尝试更改不熟悉的手机设置时，你可以共享屏幕，让 ChatGPT 在你操作的同时进行实时指导。

To share your screen, open the + menu during a voice conversation and select “Share screen.”

> **译**：要共享屏幕，请在语音对话期间打开“+”菜单并选择“共享屏幕”。

## Build audio-visual agents with the OpenAI API

GPT‑Live‑1.2 with live video is available in the OpenAI API, enabling developers to build voice agents that can hear, speak, and see at the same time. For example, an agent can guide a customer through connecting the right cables on a new router, while a software agent can follow a user’s shared screen and walk them through creating their first dashboard.

> **译**：带有实时视频功能的 GPT-Live-1.2 现已登陆 OpenAI API，赋能开发者构建能够同时听、说、看到的语音智能体。例如，智能体可以指导客户在新的路由器上连接正确的电缆，而软件智能体可以跟随用户的共享屏幕，指导他们创建第一个仪表盘。

For more control over the pace of conversation, developers can also adjust how quickly the model responds with the new speech_eagerness parameter. Turn it up for faster back-and-forth exchanges, or down to give users more time to pause and think.

> **译**：为了更好地控制对话节奏，开发者还可以通过新的 `speech_eagerness` 参数调整模型的响应速度。将其调高可实现更快速的来回交流，调低则可给用户留出更多暂停和思考的时间。

1 of 4

“GPT‑Live‑1.2 has made Fin Voice noticeably more reliable. In our tests, it reduced hallucinations in voice generation by an order of magnitude and improved answer reliability by about 20% compared to GPT‑Live‑1.1.”

> **译**：“GPT-Live-1.2 让 Fin Voice 的可靠性有了显著提升。在我们的测试中，与 GPT-Live-1.1 相比，它将语音生成中的幻觉率降低了一个数量级，并将答案可靠性提高了大约 20%。”

—Alihan Zihna, Staff Machine Learning Scientist, Fin

> **译**：Alihan Zihna，Fin 资深机器学习科学家

“What impressed us about GPT‑Live‑1.2 was how reliably it turned conversation into action. In our tests, GPT‑Live‑1.2 successfully delegated 79 of 80 spoken requests to Breeze for action in the CRM.”

> **译**：“让我们印象深刻的是，GPT-Live-1.2 能如此可靠地将对话转化为行动。在我们的测试中，GPT-Live-1.2 成功将 80 个语音请求中的 79 个委派给 Breeze 以在 CRM 中执行。”

—Mehmet Aydar, Software Engineer, HubSpot

> **译**：Mehmet Aydar，HubSpot 软件工程师

“We gave Aidan, our AI employee, a virtual clicker to coordinate live browser actions while leading a call. What impressed us about GPT‑Live‑1.2 was how naturally it timed those actions to the conversation, clicking at the right moment without breaking flow. In our early tests, Aidan got that timing right 94% of the time, a significant leap from what we saw with GPT‑Live‑1.1.”

> **译**：“我们给了我们的 AI 员工 Aidan 一个虚拟点击器，以便在通话过程中协调实时浏览器操作。GPT-Live-1.2 让我们印象深刻的是它能如此自然地将这些操作与对话时间同步，在正确的时机点击而不会打断对话流程。在我们早期的测试中，Aidan 的时机把握准确率达到了 94%，这比我们在 GPT-Live-1.1 上看到的有了显著飞跃。”

—Bridget Ma, Member of Technical Staff, Sable

> **译**：Bridget Ma，Sable 技术团队成员

“Our customers talk to Mike, noon’s voice shopping assistant, the way they’d talk to a person - in their own language and changing their minds mid-sentence. In our tests, GPT‑Live‑1.2 was faster, handled interruptions and corrections cleanly, and was noticeably more accurate with Arabic numbers across dialects, so customers get exactly what they asked for.”

> **译**：“我们的客户与 noon 的语音购物助手 Mike 交谈时，就像与真人交谈一样自然——使用他们自己的语言，并且在句子中间改变主意。在我们的测试中，GPT-Live-1.2 速度更快，能干净利落地处理打断和纠错，并且在不同方言的阿拉伯数字识别上明显更准确，因此客户能准确买到他们想要的东西。”

—Maneeha Ejaz, Lead PM – Applied AI, noon E-Commerce

> **译**：Maneeha Ejaz，noon 电商应用 AI 首席产品经理
-
-
-
-

## Building on our commitment to empower everyone

One of the most meaningful applications of realtime AI models is empowering people with disabilities. Skydive⁠ is a recent example of how AI can help those with limited mobility navigate their computers and get things done using only their voice. Similarly, GPT‑Live‑1.2 with live video can help people who are blind or have low vision navigate the world more independently.

> **译**：实时 AI 模型最有意义的应用之一就是赋能残障人士。Skydive 是 AI 如何帮助行动不便的人士仅凭声音导航电脑并完成任务的最新例证。同样，带有实时视频功能的 GPT-Live-1.2 可以帮助盲人或视力受损人士更独立地在世界中出行。

Be My Eyes is an app that connects people who are blind or have low vision with sighted volunteers and AI-powered visual assistance. They have been testing GPT‑Live‑1.2 to help users get real-time guidance about their surroundings and complete everyday tasks with confidence.

> **译**：Be My Eyes 是一款将盲人或视力受损人士与明眼志愿者及 AI 视觉辅助连接起来的应用。他们一直在测试 GPT-Live-1.2，以帮助用户获得有关周围环境的实时指导，并满怀信心地完成日常任务。

“Be My Eyes is on a mission to make the world more accessible to people who are blind or have low vision. GPT‑Live‑1.2 gives people greater independence in everyday life — by helping a parent work through homework with their child, offering feedback on an outfit or makeup for a night out with friends, or letting someone know when their taxi pulls up.”

> **译**：“Be My Eyes 的使命是让世界对盲人或视力受损人士更加无障碍。GPT-Live-1.2 在日常生活中赋予了人们更大的独立性——通过帮助父母陪孩子写作业、为外出与朋友聚会的盛装打扮或化妆提供反馈，或者在出租车驶到时提醒用户。”

—Mike Buckley, CEO, Be My Eyes

> **译**：Mike Buckley，Be My Eyes 首席执行官

“The way I approach makeup as a blind person has always, always been to research the life out of whatever look I'm trying out. Today, live video walked me through a lighter smoky eye. I've never done one that minimal before, and this was a brand new selection of eyeshadow colors. It guided me correctly, advised me on very light product placement because pressed powder is a nightmare, and it made sure I was symmetrical. There has been no model that can react quickly enough to do this before. I'm so impressed. More than that, I am deeply moved. I've avoided eyeshadow palettes for my whole life. This will change people's lives who have never had this freedom before.”

> **译**：“作为一名盲人，我对待化妆的方式一直是尽可能彻底地研究我尝试的任何妆容。今天，实时视频指导我化了一个较淡的烟熏妆。我从未画过如此简约的妆容，而且这是一组全新的眼影配色。它指导得很正确，在非常轻微的产品落位上给我提供了建议（因为压盘眼影简直是场噩梦），并确保了我的左右对称。以前没有任何模型的反应速度能快到足以做到这一点。我印象太深刻了。不仅如此，我内心深处深受感动。我一生都在避开眼影盘。这将改变那些从未拥有过这种自由的人的生活。”

—Danielle, Be My Eyes user

> **译**：Danielle，Be My Eyes 用户

## Safety

GPT‑Live‑1.2 builds on the safety training and safeguards of our previous voice models and introduces additional protections designed specifically for live video. We trained the model to recognize cues from video inputs and take potential risks into account when responding.

> **译**：GPT-Live-1.2 建立在我们先前语音模型的安全训练和防护措施基础之上，并引入了专门针对实时视频设计的额外保护。我们训练模型识别来自视频输入的线索，并在响应时将潜在风险考虑在内。

We expanded our audio safety evaluations to better reflect everyday conversations, including how the model handles sensitive topics and interacts with teens.

> **译**：我们扩大了音频安全评估的范围，以更好地反映日常对话，包括模型如何处理敏感话题以及与青少年互动。

For video, we added video-input safety training and developed new evaluations using both filmed and synthetic footage.

> **译**：在视频方面，我们增加了视频输入安全训练，并使用实拍素材和合成素材开发了新的评估方法。

GPT‑Live‑1.2 outperformed GPT‑Live‑1.1 on most of our audio safety evaluations. It also outperformed Advanced Voice Mode on our video safety evaluations. GPT‑Live‑1.2 Quip was broadly on par with the safety performance of GPT‑Live‑1.1 Quip. You can read more about safety testing in the GPT‑Live 1.2 system card⁠(opens in a new window).

> **译**：在绝大多数音频安全评估中，GPT-Live-1.2 的表现优于 GPT-Live-1.1。在我们的视频安全评估中，它的表现也优于高级语音模式（Advanced Voice Mode）。GPT-Live-1.2 Quip 的安全性能总体上与 GPT-Live-1.1 Quip 相当。您可以在 GPT-Live 1.2 系统卡（在新窗口中打开）中阅读更多关于安全测试的信息。

## Availability & limitations

GPT‑Live‑1.2 is now the default voice model in ChatGPT, Codex, and Dots for all Plus, Pro, Business, and Enterprise users. GPT‑Live‑1.2 Quip is now the default voice model for Free and Go users in ChatGPT.

> **译**：对于所有 Plus、Pro、Business 和 Enterprise 用户，GPT-Live-1.2 现已成为 ChatGPT、Codex 和 Dots 中的默认语音模型。对于 ChatGPT 中的 Free 和 Go 用户，GPT-Live-1.2 Quip 现已成为默认语音模型。

Live video and screen sharing are now available in ChatGPT on iOS and Android for all Plus, Pro, Business, and Enterprise users. These features are no longer powered by Advanced Voice, which we retired earlier this month.

> **译**：对于所有 Plus、Pro、Business 和 Enterprise 用户，实时视频和屏幕共享现已在 iOS 和 Android 上的 ChatGPT 中推出。这些功能不再由我们于本月早些时候退役的高级语音（Advanced Voice）驱动。

Developers can build with GPT‑Live‑1.2 in the OpenAI API. See our developer documentation⁠(opens in a new window) for implementation details and examples.

> **译**：开发者可以在 OpenAI API 中使用 GPT-Live-1.2 进行构建。请参阅我们的开发者文档（在新窗口中打开）以了解实现细节和示例。

While using live video, the model may make mistakes, such as missing quick movements, misreading small text, or claiming you completed a step you actually skipped. We’ll continue to work on improving the live video experience over time.

> **译**：在使用实时视频时，模型可能会犯错，例如漏掉快速动作、误读小字，或者声称你完成了某个你实际上跳过了的步骤。我们将继续致力于随着时间的推移不断改善实时视频体验。

- 2026

## Author

OpenAI

## Evaluation notes

-

1. For video, unless otherwise noted, competitor scores are sourced from their respective blog posts or original research papers. We evaluated Gemini Live Duplex 1 through the Gemini Live API with default system instructions and medium thinking level.

-

2. ProactiveVideoQA, Charades, and RepCount-A follow the streaming evaluation protocols described by Thinking Machines Lab.

-

3. Gemini 4 Live reports results only on the WEB+EGO subset of ProactiveVideoQA. On the same subset, GPT-Live-1.2 scores 50.6%.

-

4. We adapted AV-SpeakerBench for streaming evaluation by synthesizing speech for the instructions, questions, and answer choices and streaming each video with its original audio.

-

5. For voice, we used published scores from Artificial Analysis⁠(opens in a new window) and τ-bench⁠(opens in a new window). We ran additional evaluations to fill gaps. An asterisk (*) marks our runs on non-OpenAI models.

-

6. On τ-Entity⁠(opens in a new window) (pass³), a task passes only if the model captures the correct name, email address or other detail in all three audio conditions.

-

7. We gave interruptions and backchannels⁠(opens in a new window) equal weight.

-

8. We gave side conversations and background speech⁠(opens in a new window) equal weight.

## Keep reading

View allChatGPT for Financial Services

> **译**：查看所有金融服务版 ChatGPT

Dec 22, 2026

Introducing OpenAI Voyager

> **译**：推出 OpenAI Voyager

Dec 21, 2026

Introducing GPT-6.2 Cyber

> **译**：推出 GPT-6.2 Cyber

Dec 21, 2026
