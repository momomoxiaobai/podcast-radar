# Bringing Real-Time Security Oversight to AI Agents (Google DeepMind) · 原文全文

> **来源说明**：源自官方原文全文（https://blog.google/innovation-and-ai/models-and-research/google-deepmind/security-oversight-ai-agents/）
>
> **阅读导航**：本页为 100% 完整原始文本（零删减，支持上方关键词检索跳转）。快速把握核心结论请切换 [[tab:digest|精华摘要]]，图文结构化精读请切换 [[tab:transcript|精编全文]]，人物与概念速查见 [[tab:glossary|人物与术语]]。

---

## 官方全文

DeepMind brings real-time security to AI agents

# Bringing real-time security oversight to AI agents

Dec 22, 2026

Today, Google DeepMind shared an early assessment of its built-in security oversight agent — an active defense that inspects agent actions before they run. Pairing rule-based code and Google tools like Open Source Insights with selective AI reasoning, it cut successful prompt injections by nearly 3x alongside existing safeguards in Gray Swan AI testing on Gemini 3.8 Flash, and let nearly 99% of actions across Google’s live internal workflows pass uninterrupted. Read the full post and white paper.

Posted in:

##  Related stories

 Google DeepMind

###  How we got Gemini back to the frontier

 By News from Google Team  AI

###  Google’s 2026 year in review: Research breakthroughs for the agentic era

 By James Manyika & Koray Kavukcuoglu & Demis Hassabis  Google.org

###  A new fund to help scientists validate AI-generated ideas

 By Leslie Yeh  Google DeepMind

###  Introducing EmbeddingGemma for Biomedicine

 By Pranav Palleti & Shanfeng Zhang

---

## Full DeepMind Technical Post (https://deepmind.google/blog/bringing-real-time-security-oversight-to-ai-agents/)

Real-time security oversight for autonomous AI agents — Google DeepMindSkip to main content December 21, 2026 Responsibility & Safety

# Bringing real-time security oversight to AI agents

Pushmeet Kohli and Raluca Ada Popa

Read the technical paperShare

Securing agent actions by combining AI reasoning, classic security rules, and Google security ecosystem tools

Unlike traditional chatbots, autonomous AI agents take real actions—running commands, reading external content, and accessing files across multi-step workflows. That creates a new attack surface: adversaries can hide malicious instructions inside ordinary content an agent encounters, such as a web page, document, or code repository, tricking it into misusing its own permissions to exfiltrate data or run unauthorized code.

Because static security rules struggle with open-ended tasks and standalone AI monitors can themselves be fooled, defending agents calls for a hybrid approach—pairing rule-based code and security tools with selective AI reasoning.

That’s why today we’re sharing an early assessment of Google DeepMind’s built-in security oversight agent, along with a technical white paper that describes how it defends against prompt injection attacks.

Working alongside Google DeepMind’s existing model-level and system-level safeguards, our security oversight agent is an active defense that governs what an autonomous agent does before it acts—inspecting real actions across multi-step workflows rather than just checking prompts and outputs.

Routine work passes silently, detected threats are designed to be blocked automatically, and high-stakes moves—like sending data to an unfamiliar site or deleting unsaved work—are designed to pause for approval or stop outright.

It already protects tens of millions of live internal developer actions at Google, and we’ve begun an initial rollout for individuals in Google Antigravity’s Auto mode—starting with key actions like running commands and accessing web links—as well as for code execution in the Gemini app.

## Key results

Across live deployment, adversarial testing, and third-party evaluations, the security oversight agent cuts successful attacks while keeping workflows moving:

- 4x fewer attacks than a purely AI-based monitor: When an adversarial agent targeted the system directly using an external open-source attack framework, attacks went through 4x less often than with a purely AI-based monitor.
- Nearly 3x fewer attacks in third-party testing: In Gray Swan AI evaluations on an agent using Gemini 3.8 Flash, pairing it with existing safeguards cut successful prompt injection attacks by nearly 3x compared to those safeguards alone.
- Increased resilience to automated red-teaming attacks: In tests based on our recent red-teaming research—where coordinated groups of AI agents collaborate to craft indirect prompt injection attacks—it cut successful attacks against an agent in half.
- Low interruption in live workflows: While helping catch attacks, the system lets nearly 99% of actions across Google’s live internal workflows pass without interruption.

## Advancing a key component of our defense-in-depth stack

Even before introducing this security oversight agent, Google had already built a range of defense-in-depth protections for AI agents, guided by our AI Control Roadmap. Across our agentic systems, those layers include model-level safeguards, AI-based monitoring across multiple layers, isolation and sandboxing, data loss prevention policies, and identity and access controls—tailored to each product's architecture.

This work advances one specific layer of that stack. As the results above show, it strengthens our ability to help detect and block risky agent actions while reducing unnecessary interruptions—bringing us closer to autonomous agents people can rely on safely while keeping humans in control.

## How it works: a hybrid, execution-time defense

Fixed security rules handle well-defined risks clearly but struggle with open-ended actions; standalone AI monitors reason more flexibly, yet can still make mistakes, lose context on long tasks, or get misled by hidden instructions.

The key advance behind our security oversight agent is to invoke AI selectively. Rather than delegating end-to-end security decisions to a single, monolithic AI monitor, it invokes AI for targeted tasks when needed and makes the majority of decisions in code—making those decisions more reliable and harder to evade.

As needed, our security oversight agent also calls out to constantly updated Google tools like Open Source Insights to help block known malicious code before it runs. It can also track where files and data come from within a session to help catch multi-step attacks—and helps guard against everyday mistakes like accidentally deleting project files or running a hard-to-reverse command.

Together, these checks make up the broader security oversight agent—evaluated end to end in our testing, and rolling out gradually across select internal and external products.

## What’s next

No single safeguard stops every attack, and strengthening these defenses remains an active area of research. We’ll continue expanding security oversight gradually across Google Antigravity and the Gemini app—stay tuned for more to come. Read the full architecture, benchmark results, and open research questions in our white paper.

## Acknowledgements

This work was co-led by Laurent Simon, Krishnamurthy (Dj) Dvijotham, and Kamalika Chaudhuri. We acknowledge the core security oversight agent team—Niklas Lauffer, Shuo Li, Julien Piet, Mayank Rathee, Francesco Pinto, Pramod Kaushik Mudrakarta, and Ruben Brunk—and thank Jen Ozmen, Lesly Miculicich, Long T Le, and Patrick Kon for their key contributions. We are also grateful to our product and engineering partners Michael Li, Rahul Sridhar, Nihal Balani, and Youssef Khalil for their collaboration. This project was sponsored and advised by Pushmeet Kohli, Raluca Ada Popa, and Four Flynn.

## Related posts

### Securing the future of AI agents

June 2026Responsibility & SafetyLearn more

### Advancing Gemini's security safeguards

May 2025Responsibility & SafetyLearn more