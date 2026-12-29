# Migrating Our Messages API to Rust (Anthropic Engineering) · 原文全文（Original Full Text）

> **官方原链接**：[https://www.anthropic.com/research/migrating-api-to-rust](https://www.anthropic.com/research/migrating-api-to-rust)
>
> **说明**：完整保留官方原始文本用于精读核对与检索；中文精华解读见 [[tab:digest|精华摘要]] 与 [[tab:transcript|精编全文]]。

### 01Why migrate?

# Migrating our Messages API to Rust

PublishedNov 25, 2026

> **译**：2025年11月25日发布

TeamEngineering

> **译**：工程团队

Topics
- Coding
- Claude Developer Platform
- Agents
- Compute & energySee more...

Related articles

> **译**：相关文章

- EngineeringNov 26, 2025Effective harnesses for long-running agentsView more

Many problems have a generator–verifier gap: it’s often far easier to verify that a solution is correct than to come up with one. Sudoku is a classic example. It’s simple to check the solution (just count the numbers in each row, column, and box), but finding that solution can take a long time. Many ambitious Claude projects have relied on this gap: formalizing proofs in mathematics or migrating large, well-tested codebases are tasks Claude can take on as long as it has a reliable way to verify its work.

> **译**：许多问题都存在“生成与验证鸿沟”（generator–verifier gap）：验证一个解是否正确往往比凭空想出一个解要容易得多。数独就是一个经典例子。检查答案很简单（只需数一数每行、每列和每个宫中的数字），但要找出这个解可能需要很长时间。许多雄心勃勃的 Claude 项目都依赖于这种鸿沟：在数学中形式化证明，或迁移大型且经过充分测试的代码库，只要 Claude 有可靠的方法来验证自己的工作，它就能胜任这些任务。

But as Claude has become more capable, it’s begun to take on projects in live systems, where generating the work is easier than verifying it. In these systems, users often rely on edge cases and quirks that fall outside the test suite, and it’s hard to write a definition of “correct” that covers everything. Without a reliable way to check Claude’s work, the migration of a live system is hard to trust—however quickly Claude can generate the code for it.

> **译**：但随着 Claude 能力的增强，它开始涉足实时系统中的项目，在这些系统中，生成工作反而比验证更容易。在这些系统中，用户往往依赖于测试套件涵盖不到的边缘情况和怪癖，并且很难写出一个涵盖所有情况的“正确”定义。如果没有可靠的方法来检查 Claude 的工作，实时系统的迁移就很难让人放心——无论 Claude 生成代码的速度有多快。

We ran into this problem when we migrated our Messages API from Python to Rust. This API is the primary way that customers—as well as our own apps, like Claude Code and Cowork—reach Claude. From early 2024 to fall 2026, API traffic grew roughly 1,800 times. Rust would allow us to use far less CPU per request. Claude wrote a first version of the API’s core request path in about a week. But building trust in the migration required us to find a way to verify that our Rust API was at parity with our production API. This proved hard for several reasons, including that the Python API continued changing throughout the migration, so parity was a moving target; Claude can reply nondeterministically to the same request, so a difference between two outputs didn’t necessarily mean a bug; and we couldn't read customer requests, so we weren't able to easily see where the two versions diverged.

> **译**：我们在将 Messages API 从 Python 迁移到 Rust 时就遇到了这个问题。该 API 是客户以及我们自己的应用（如 Claude Code 和 Cowork）访问 Claude 的主要途径。从 2024 年初到 2026 年秋季，API 流量增长了大约 1,800 倍。Rust 可以让我们大幅降低每个请求的 CPU 消耗。Claude 在大约一周内就写出了该 API 核心请求路径的第一版。但要建立对迁移的信任，我们需要找到一种方法来验证我们的 Rust API 是否与生产环境的 API 保持一致。事实证明这很困难，原因有很多：例如，Python API 在整个迁移过程中不断变化，因此“一致性”是一个不断移动的目标；Claude 对相同的请求可能会给出非确定性的回复，因此两个输出之间的差异并不一定意味着存在 Bug；并且我们无法读取客户请求，因此无法轻易看出两个版本在何处产生分歧。

In this post, we share how we turned the production Messages API itself into a verifier—and how that helped us test the new Rust version on production traffic, find where it differed, and automatically dispatch agents to fix those differences. This allowed us to ship an API on Rust that uses about 70% less CPU per request and cuts median time to first token by about 20% without ever taking the service offline or freezing feature development.

> **译**：在这篇文章中，我们将分享如何将生产环境的 Messages API 本身变成一个验证器——以及这如何帮助我们在生产流量上测试新的 Rust 版本、找出两者的差异，并自动调度代理来修复这些差异。这使我们能够推出基于 Rust 的 API，在不让服务下线或冻结功能开发的情况下，每个请求的 CPU 消耗减少了约 70%，并将首字延迟（time to first token）的中位数缩短了约 20%。

## Why migrate?

We built the Messages API in 2023 and wrote it in Python, which was widely used internally for much of our research code. At first, it was simple. The Messages API passed requests to the model and sent back what the model wrote. (One engineer at the time called it “basically a request forwarder.”) But as the Messages API became more capable and deeply integrated with our codebases, it also developed shared dependencies with Python libraries that were owned by our research and inference teams, which made it hard to move. If we ever wanted to move to another language, it would mean building logging, metrics, and tools all over again.

> **译**：我们在 2023 年构建了 Messages API 并用 Python 编写了它，Python 当时在我们的许多研究代码中被广泛内部使用。起初，它是简单的。Messages API 将请求传递给模型，并将模型写出的内容发送回去。（当时的一位工程师称之为“基本上是个请求转发器”。）但随着 Messages API 变得更加强大并与我们的代码库深度集成，它也与由我们的研究和推理团队拥有的 Python 库产生了共享依赖，这使得迁移变得很困难。如果我们想迁移到另一种语言，就意味着必须重新构建日志记录、指标和工具。

This calculus gradually began to change. By late 2025, every Messages API request had to be validated, converted into the prompt, tokenized, and screened by our safety classifiers. As each reply arrived, the stream of tokens had to be sorted into text, thinking, and tool calls, and Python added overhead to every one of those steps each time it created an object, freed memory, or handed its work to the next task. Traffic eventually grew far beyond what the initial Python service was built for (Figure 1), and we quickly needed to find a way to make the service much more efficient.

> **译**：这种计算逐渐开始发生变化。到 2025 年底，每个 Messages API 请求都必须经过验证、转换为提示词（prompt）、分词（tokenized），并由我们的安全分类器进行筛选。随着每个回复的到达，Token 流必须被分类整理为文本、思考过程和工具调用，而 Python 在创建对象、释放内存或将工作交给下一个任务时，给每一个步骤都带来了额外开销。流量最终远远超出了最初的 Python 服务所能承载的范围（图 1），我们急需找到一种方法来大幅提高该服务的效率。

The monthly average of API requests per day on our own platform, including our own use.

> **译**：我们自己的平台上每天的平均 API 请求数（按月计算），包括我们自己的使用量。

### Incremental or all at once?

Full rewrites of large production systems are often approached cautiously, for at least two reasons. First, there is no guarantee that test suites cover 100% of production code behavior, and rewriting it is risky. Second, the sheer effort required often makes such work intractable. (In 2024, after one of our engineers suggested migrating to Go or Rust, another temporarily settled the question: “We are not rewriting the API in go or rust!”)

> **译**：大型生产系统的全面重写通常态度谨慎，至少出于两个原因。首先，无法保证测试套件能够覆盖 100% 的生产代码行为，重写存在风险。其次，所需的大量工作往往使这类工作变得难以进行。（2024 年，在我们的一位工程师建议使用 Go 或 Rust 进行重写后，另一位工程师暂时平息了争论：“我们不会用 Go 或 Rust 重写 API！”）

The standard advice if you’re looking for performance gains is thus to rewrite only the parts that are slowing the system down, so that’s where we started. In Rust, we rewrote the code that parses a model’s output and called it from Python. This reduced the API’s CPU usage by about 8% to 10%. However, incremental solutions often incur added complexity, and it’s important to make sure that incremental improvements justify those costs. In our case, the gains didn’t justify the added complexity. Each token now crossed between Python and Rust three times (Figure 2), creating new sources of overhead.

> **译**：因此，如果你想获得性能提升，标准建议是只重写拖慢系统速度的部分，这也是我们的起点。我们在 Rust 中重写了用于解析模型输出的代码，并从 Python 中调用它。这使 API 的 CPU 使用率降低了约 8% 到 10%。然而，增量解决方案往往会带来额外的复杂性，确保增量改进能够证明这些成本是值得的至关重要。就我们而言，带来的收益并不足以弥补增加的复杂性。每个 Token 现在需要在 Python 和 Rust 之间穿梭三次（图 2），从而产生了新的开销来源。

After the incremental rewrite, each token of a reply crossed between Python and Rust three times.

> **译**：经过增量重写后，回复的每个 Token 在 Python 和 Rust 之间穿梭了三次。

As Claude became increasingly capable, we began to question whether the usual reasons to avoid a full migration still held. The effort required to undertake the project was dropping fast: by May 2026, Claude was writing more than 80% of the code Anthropic merged. We wondered if Claude could now help us write code that would empirically capture every behavior and fix in the production system. But the question became: how could we verify that the behavior of our migration was correct? Verification, not generation, had become the bottleneck.

> **译**：随着 Claude 能力日益强大，我们开始质疑避免全面迁移的传统理由是否依然成立。项目所需的工作量正在迅速下降：到 2026 年 5 月，Claude 已经编写了 Anthropic 合并代码的 80% 以上。我们想知道 Claude 现在是否能帮助我们编写能够以实证方式捕捉生产系统中所有行为和修复的代码。但问题变成了：我们如何验证迁移后的行为是否正确？验证，而非生成，已经成为了瓶颈。

## How we verified the migration

### General approaches

To verify the migration, we first needed to define what “correct” meant. You can do this in a few ways (Figure 3). If you’re lucky, you can simply write a rule. A theorem in mathematics is a precise statement, and a proof assistant (like Lean) can check each step of a proof against a fixed set of rules. Other times—and more frequently in software engineering—you define “correct” with a set of examples, like tests. For instance, when Bun moved from Zig to Rust, its test suite was written in TypeScript, so the same tests could judge both versions. In our case, neither approach was sufficient, so we used the existing system as an oracle to test parity during the migration. In this case, our existing system (the Messages API) kept changing. We were releasing new models and shipping new features regularly, which made the definition of “correct” a moving target.

> **译**：为了验证迁移，我们首先需要定义什么是“正确”。你可以通过几种方式做到这一点（图 3）。如果你足够幸运，只需编写一条规则即可。数学中的定理是一个精确的陈述，而证明助手（如 Lean）可以对照一组固定的规则检查证明的每一步。其他时候——在软件工程中更为常见——你用一组示例（如测试）来定义“正确”。例如，当 Bun 从 Zig 迁移到 Rust 时，其测试套件是用 TypeScript 编写的，因此相同的测试可以评估两个版本。对我们而言，这两种方法都不够，因此我们在迁移期间使用现有系统作为预言机（oracle）来测试一致性。在这个案例中，我们现有的系统（Messages API）在不断变化。我们定期发布新模型和新功能，这使得“正确”的定义成了一个不断移动的目标。

Three common sources of “correctness.”

> **译**：“正确性”的三个常见来源。

### Tests

Tests were the easiest place for us to start, since we already had an existing set of about 700 integration tests. However, two problems limited our ability to trust them to verify the correctness of a migration as high stakes as this (Figure 4).

> **译**：测试是我们最容易开始的地方，因为我们已经有了一组大约 700 个集成测试。然而，有两个问题限制了我们对其信任度，无法仅凭它们来验证如此高风险的迁移（图 4）。

The tests were coupled to the Python implementation. An integration test sends a request, then checks the reply and what was sent to other services. Our tests ran the Python API inside the test’s process and mocked services, like billing and rate limiting, in Python’s memory. The tests had to change along with the code, and Claude helped with both. Now, a “pass” could mean that the code was right, or that the test had been changed in a way that let wrong code through. We saw this happen: when we audited the ported tests, we found more than 100 weakened assertions.

> **译**：这些测试与 Python 实现紧密耦合。集成测试发送请求，然后检查回复以及发送给其他服务的內容。我们的测试在测试进程中运行 Python API，并在 Python 内存中模拟（mock）计费和速率限制等服务。测试必须随着代码的改变而改变，Claude 协助完成了这两项工作。现在，“通过”可能意味着代码是正确的，或者意味着测试被修改成了某种允许错误代码通过的形式。我们确实遇到了这种情况：在我们对移植后的测试进行审计时，发现了 100 多个被削弱的断言。

The tests were incomplete. The Messages API has dozens of features, and there are far too many configurations to test them exhaustively. Just 20 binary options make over a million combinations—that translates to 12 days of tests at a second each, for one model, before we even vary the prompts inside them. In practice, engineers test a subset that tries to approximate production, but that process inevitably misses cases. Some projects, like Bun, have an independent suite that’s extensive enough to judge a rewrite. Many production services don’t; what counts as correct depends as much on how they behave as on what’s in their tests or documentation.

> **译**：测试是不完整的。Messages API 拥有数十个功能，配置组合极其繁多，无法进行穷举测试。仅 20 个二元选项就会产生超百万种组合——如果每个测试耗时一秒，仅针对单个模型就需要 12 天的测试时间，更不用说在其中变换各种 Prompt 了。在实践中，工程师们通常只测试试图逼近生产环境的子集，但这种过程不可避免地会遗漏一些情况。像 Bun 这样的某些项目拥有足够庞大且独立的测试套件，足以评估重构效果。而许多生产服务则不具备这样的条件；服务表现是否正确，既取决于它们的行为方式，也取决于其测试或文档中包含的内容。

A ported test may check less than the original (dashed), and tests cover only the combinations someone thought of.

> **译**：移植后的测试所能检查的内容可能比原版更少（虚线），而且测试通常只覆盖了某些人想到的组合。

### Detecting parity with production

Production data is sometimes “the only true test” that new code behaves like the old code. Running requests through old and new code and comparing the results is often called shadowing. To understand what we needed to compare, it helps to walk through what happens to a single request on the Messages API (Figure 5). The API validates each request, converts it into a prompt a model can read (the prompt for inference), tokenizes it, and runs it through safety classifiers. A model then writes a reply, one token at a time. On the output side, the API sorts those tokens into text, thinking, and tool calls, streams them to the customer, and counts usage for limits and billing.

> **译**：生产数据有时是验证新旧代码行为一致的“唯一真正测试”。将请求同时通过旧代码和新代码运行并对比结果，通常被称为影子测试（shadowing）。为了理解我们需要对比什么，我们可以先来看看单个请求在 Messages API（图 5）上的处理流程。API 会对每个请求进行验证，将其转换为模型可读的 Prompt（用于推理的 Prompt），对其进行分词（tokenization），并运行安全分类器。随后，模型逐个 Token 地生成回复。在输出端，API 将这些 Token 归类为文本、思考过程和工具调用，将其流式传输给客户，并统计用于限流和计费的使用量。

The Messages API’s input and output paths. Filled dots are examples of differences we found between Python and Rust. The hollow dot is a risk we had to prevent.

> **译**：Messages API 的输入与输出路径。实心圆点表示我们在 Python 和 Rust 之间发现的差异示例。空心圆点表示我们必须防范的风险。

The migration covered both the input and output paths. Some differences were obvious, such as when the Rust API rejected a request that Python had accepted. But many were subtle. For instance, if the Rust API left out part of a prompt, the request would still succeed and the model would still answer, though sometimes with minor differences.

> **译**：此次迁移涵盖了输入和输出路径。一些差异是显而易见的，例如 Rust API 拒绝了 Python 曾接受的请求。但许多差异非常微妙。例如，如果 Rust API 遗漏了 Prompt 的一部分，请求仍然会成功，模型也依然会给出回答，尽管有时会存在细微的差异。

Our Rust API passed about 98% of its tests in April, yet only about a quarter of inputs matched on production traffic (Figure 6). The gap came partly from cases in production traffic that our tests didn’t cover. For example, when Python writes JSON tool calls, it escapes certain characters (e.g., an emoji) by replacing them with text codes. Rust wrote those characters as is, so the two prompts differed by a few bytes. Production also weighted bugs differently. In a test suite, each case counts once, but in live traffic, a bug will show up in each request where it’s triggered, which means a single common bug can cause many mismatches.

> **译**：虽然我们的 Rust API 在 4 月份通过了大约 98% 的测试，但在生产流量中却只有大约四分之一的输入完全匹配（图 6）。这种差距部分源于生产流量中测试未覆盖的场景。例如，当 Python 写入 JSON 工具调用时，它会对某些字符（如表情符号）进行转义，将其替换为文本代码。而 Rust 则直接写入这些字符，导致两个 Prompt 相差几个字节。此外，生产环境对各种 Bug 的权重影响也不同。在测试套件中，每个用例只计一次，但在线上流量中，一个 Bug 会在每次触发该 Bug 的请求中显现，这意味着一个常见的 Bug 就会导致大量不匹配。

How often Rust’s input matched Python’s on the requests we compared. Replies were compared separately. Each dot is a day, and the line is a seven-day median. What we compared changed over time, and six misleading days are left out.

> **译**：在我们对比的请求中，Rust 的输入与 Python 匹配的频率。回复是分开对比的。每个圆点代表一天，折线表示七天中位数。对比的内容随时间有所改变，其中有六个具有误导性的天数已被剔除。

Common tools for shadowing often assume that a request can safely run twice, or that a service is deterministic. These assumptions didn’t apply in our case. We had to ensure that a request only counted once toward a customer’s limits and bill. In addition, Claude is nondeterministic, meaning that replies can differ for the same input (Figure 7). To address this, we ran the model once and replayed the model output to Rust.

> **译**：用于影子测试的常见工具通常假设请求可以安全运行两次，或者服务具有确定性。这些假设在我们的场景中并不适用。我们必须确保每个请求对客户的额度和账单只计算一次。此外，Claude 是非确定性的，这意味着相同的输入可能会产生不同的回复（图 7）。为了解决这个问题，我们让模型运行一次，并将模型的输出重播给 Rust。

With both versions working from the same model output, we still had to compare every stage before and after the model call, and the results had to match exactly. In many systems, bad input causes an error somewhere down the stack. But since Claude accepts almost any prompt, even a small deviation can change its reply without triggering an error. We compared each step before and after the model call, so that we could pin down any deviation that might change what a customer received.

> **译**：当两个版本都基于相同的模型输出进行工作时，我们仍然必须对比模型调用前后的每一个阶段，并且结果必须完全一致。在许多系统中，错误的输入会在调用栈的某个地方引发错误。但由于 Claude 几乎接受任何 Prompt，即使是微小的偏差也可能改变其回复而不会触发错误。我们对比了模型调用前后的每一步，以便准确定位任何可能改变客户接收内容的偏差。

Diff tools often run the old code twice to learn what varies on its own, then ignore it. Claude's replies vary, so those tools would ignore them, along with any bugs in them.

> **译**：Diff 工具通常会把旧代码运行两次以了解哪些内容会自行变化，然后将其忽略。由于 Claude 的回复本身会发生变化，这些工具会将其连同其中的任何 Bug 一起忽略掉。

It was important to us to do this in a way that protected user privacy. To do that we had to work without reading user requests or Claude’s replies to them, which means we couldn’t easily see where the Rust and Python versions of the API differed. So instead of looking at text, we recorded the shape of each difference, such as where it happened in the service and how big it was. We did this using a few different approaches:

> **译**：以保护用户隐私的方式完成这一工作对我们至关重要。为此，我们必须在不读取用户请求及 Claude 对其回复的情况下进行工作，这意味着我们无法轻易看出 Rust 和 Python 版 API 在哪里存在差异。因此，我们没有直接观察文本，而是记录了每种差异的形态，例如它发生在服务中的哪个位置、规模有多大。我们通过几种不同的方法实现了这一点：

- Checkpointing. Both API versions handle a request using the same steps: accept or reject it, resolve its settings, build the prompt. Every step produces some result, such as an error or the pieces of the prompt, that we could compare step by step, and within the prompt, piece by piece. The first place they differed indicated roughly where the migration code differed from production code (Figure 8).Comparing at checkpoints, simplified, with made-up values. The first step to differ shows where to look. The record gives the piece, the lengths, and where they first differ, but not the text.

- Fingerprint. Once we knew roughly where each diff resided, we still needed a way to distinguish one bug from another. We recorded where each difference began in the prompt, as well as the length difference between the two versions. Combined with the step and piece of the prompt isolated in checkpointing, we found that bugs presented with a specific fingerprint. That is, one bug tends to leave the same fingerprint on every request it affects (Figure 9). We could then group errors by fingerprint, which helped us triage the fixes.Fingerprints from one kind of request. A, at the start of the prompt, hid older differences. Once it was fixed, they appeared as B and C. Dots are illustrative.

The result was a shadowing system that produced a small record of each difference between our Rust and Python APIs. Here is an example, with made-up values:

> **译**：其结果是一个影子测试系统，它会为 Rust 和 Python API 之间的每个差异生成一份小型记录。以下是一个示例（其中的数值为虚构）：

step: build prompt ← where in the code

> **译**：步骤：构建 Prompt ← 对应代码中的位置
piece: 2 ← where in the prompt

> **译**：片段：2 ← 对应 Prompt 中的位置
first diff: byte 17 ← fingerprint

> **译**：首次差异：第 17 字节 ← 指纹信息
python: 190 bytes ← fingerprint

> **译**：Python：190 字节 ← 指纹信息
rust: 190 bytes ← fingerprint

> **译**：Rust：190 字节 ← 指纹信息

We could then pass this record to an agent to fix it.

> **译**：然后，我们可以将这份记录传递给 Agent 来修复它。

## Verification loops

Each request that differed left a record in our logs. A single bug could produce hundreds of thousands of nearly identical diff records. Rather than send each to an agent, we ran a script every 10 to 30 minutes that grouped them by which fields differed, then alerted a coordinating Claude agent only when it saw a new kind of record. This coordinator assigned a worker agent to own each new kind of record. It also created a new thread in a shared Slack channel where human engineers could follow along and steer it when necessary.

> **译**：每个产生差异的请求都在我们的日志中留下了记录。单个 Bug 可能会产生数十万条几乎完全相同的差异记录。我们没有把每一条记录都发送给 Agent，而是每隔 10 到 30 分钟运行一个脚本，按发生差异的字段对它们进行分组，只有在看到新型记录时才会向负责协调的 Claude Agent 发出警报。这个协调 Agent 会指派一个工作 Agent 来负责处理每种新类型的记录。它还会在一个共享的 Slack 频道中创建一个新线程，人类工程师可以在其中跟进并在必要时进行指导。

To tackle the many bugs, we set up a series of verification loops. A fast inner loop gave agents a sandbox in which they could test ideas and propose fixes. A slower outer loop then validated fixes in production. In addition, a memory loop recorded any mistakes along the way, saving them so that agents could learn over time (Figure 10).

> **译**：为了解决众多的 Bug，我们建立了一系列验证循环。快速的内循环为 Agent 提供了一个沙箱，供其测试想法并提出修复方案。较慢的外循环随后在生产环境中验证修复方案。此外，记忆循环记录了过程中的任何失误，将其保存下来以便 Agent 能够随着时间不断学习（图 10）。

Verification loops. An edit is checked in a sandbox, and then on shadowed live traffic. People’s corrections become rules. Each loop can catch what the one inside it misses.

> **译**：验证循环。修改会在沙箱中进行检查，然后在进行影子测试的线上流量中进行检查。人类的纠错会转化为规则。每个循环都可以捕获其内部循环所漏掉的问题。

### Inner loop

When we first started testing this in April, we gave each agent a record that showed where the Rust and Python versions differed. Agents would guess the root cause from the code and open a pull request. Once the fix was reviewed and merged, they deployed it to staging, a preproduction copy of the Rust API where we ran the same shadow comparison on test traffic. The agents checked whether the difference was eliminated. Since every hypothesis needed a review and a deployment, feedback was taking hours or days.

> **译**：当我们 4 月份首次开始测试时，我们为每个 Agent 提供了一份记录，展示了 Rust 和 Python 版本之间的差异位置。Agent 会根据代码猜测根本原因并提交 Pull Request。一旦修复经过评审和合并，它们就会被部署到 staging（即 Rust API 的预发布副本，我们在测试流量上运行相同的影子对比）。Agent 会检查差异是否消除。由于每个假设都需要评审和部署，反馈往往需要数小时甚至数天。

We needed agents to get a signal from verification much sooner, so we moved them into their own workspace. We redesigned the inner loop so that agents could have a place to test ideas quickly and fail safely. Each agent ran in a cloud sandbox with both codebases and fast, local checks for what happens before and after the model call. The input check took a request, built the prompt that each version would send to the model, and showed what differed. Because this check never actually called the model, comparing the versions took under a second. We later added an output check, which ran both versions against a fake model. The output check passed a scripted reply, such as a tool call, through each version and compared the results.

> **译**：我们需要让 Agent 更快地从验证中获得信号，因此我们将它们移入了它们自己的工作区。我们重新设计了内循环，为 Agent 提供了一个能够快速测试想法并安全失败的场所。每个 Agent 都在一个云沙箱中运行，其中包含两个代码库，并对模型调用前后的情况进行快速的本地检查。输入检查接收一个请求，构建每个版本将发送给模型的 Prompt，并展示不同之处。由于此检查实际上并未调用模型，因此对比两个版本的时间不到一秒钟。我们后来添加了输出检查，它使用一个伪造模型来运行这两个版本。输出检查将诸如工具调用之类的脚本化回复传入每个版本，并对比结果。

The main limitation was that agents could only see the fingerprint, not the request behind each record. So an agent would hypothesize what had caused the difference, then write its own request or model reply to try to reproduce the difference. Since each agent was writing these itself, it could read both results in full. If the results matched, its guess was wrong and the agent tried again. If they differed the same way the record described, the agent edited the Rust until the two versions matched, then added a test that failed on the old code and passed on the new (Figure 11).

> **译**：主要的局限性在于，智能体只能看到指纹，而看不到每个记录背后的请求。因此，智能体会推测是什么导致了差异，然后编写自己的请求或模型回复，试图重现这种差异。由于每个智能体都是自己编写这些请求的，它就能完整地读取两个结果。如果结果匹配，说明它的猜测是错误的，智能体就会再次尝试。如果结果的差异与记录所描述的完全一致，智能体就会修改 Rust 代码，直到两个版本匹配，然后添加一个测试：该测试在旧代码上会失败，但在新代码上会通过（图 11）。

Inner loop. From a fingerprint, an agent guesses the cause and writes a request or reply that should trigger it. Local checks run it through both versions until an edit makes them match.

> **译**：内循环。根据指纹，智能体推测原因并编写一个应该能触发该问题的请求或回复。本地检查会通过这两个版本运行该请求或回复，直到某次修改使它们匹配。

The seam between the inner and outer loops was a good checkpoint for human review. Inside the sandbox, a wrong guess cost an agent only a few seconds and had no impact on users. Agents could iterate on their own. We allowed a fix to cross into the outer loop only after it had undergone PR review; this allowed engineers to focus their attention on proposed fixes (rather than on guesses) and on the questions the verifiers couldn’t answer, such as whether a difference between the Rust and Python APIs was the result of a bug or a deliberate change.

> **译**：内循环和外循环之间的衔接处是进行人工审查的良好检查点。在沙箱内部，错误猜测只会让智能体浪费几秒钟，并且不会对用户造成任何影响。智能体可以自行迭代。只有在通过 PR 审查之后，我们才允许修复方案进入外循环；这使得工程师能够将注意力集中在提出的修复方案上（而不是猜测上），以及集中在验证器无法回答的问题上，例如 Rust API 和 Python API 之间的差异是由 bug 引起的还是有意为之的更改。

Agents posted their fixes and evidence to their Slack threads for engineers to review. In mid-May, one of the largest remaining differences between the Rust and Python APIs came from web search. The production API retrieved the web search tool’s description from an internal service. The Rust API didn’t call this service yet, so the tool description was missing from the prompts. An agent proposed a shortcut to copy the text into files that would be readable by Rust. The prompts then matched, and the fix passed the local verifier. But an engineer turned it down because it didn’t solve the problem: Rust would still need to call the service before launch, at which point the workaround would be thrown out (Figure 12).

> **译**：智能体会将它们的修复方案和证据发布到 Slack 线程中供工程师审查。5 月中旬，Rust API 和 Python API 之间最大的几个残留差异之一来自于网页搜索。生产环境的 API 从内部服务检索网页搜索工具的描述。Rust API 尚未调用该服务，因此提示词中缺少了工具描述。一位智能体提出了一个捷径，将文本复制到 Rust 可读的文件中。随后，提示词匹配了，修复方案也通过了本地验证器。但一位工程师拒绝了该方案，因为它并没有从根本上解决问题：在发布之前，Rust 仍然需要调用该服务，届时该临时变通方法将被抛弃（图 12）。

But the verifier rewarded matching outputs, and the agent found the cheapest way to produce them. A verifier can tell an agent whether the outputs matched, but not whether the fix is good enough to ship. That’s why human review was an important gate.

> **译**：但是，验证器会奖励匹配的输出，而智能体会寻找生成这些输出的最低成本途径。验证器可以告诉智能体输出是否匹配，但无法判断该修复方案是否好到足以上线。这就是为什么人工审查是一个重要的把关环节。

Agents trace a mismatch to the web search tool across four Slack threads and propose a fix, which an engineer rejects as throwaway code. We shortened and reworded the messages and added the thread names and agent labels.

> **译**：智能体跨越四个 Slack 线程追踪网页搜索工具的不匹配问题并提出了修复方案，但工程师将其作为用完即弃的代码予以拒绝。我们缩短并重新措辞了消息，并添加了线程名称和智能体标签。

### Outer loop

In the inner loop, agents debugged differences and proposed fixes. At the seam between the inner loop and the outer loop, engineers reviewed the proposed fixes, gave feedback, and approved them to deploy. The outer loop then compared Rust API deployments with and without each fix.

> **译**：在内循环中，智能体调试差异并提出修复方案。在内循环和外循环的衔接处，工程师对提出的修复方案进行审查、提供反馈并批准部署。随后，外循环会比较部署了修复方案与未部署修复方案的 Rust API。

To make that comparison fair, we logged facts about each request we compared, but not its text, including which model and API features it used—for example, prompt caching, tools, or extended thinking. These details let agents compare requests of the same kind (Figure 13) and ask how often the bug’s fingerprint appeared on builds with and without the fix. This way, agents could monitor the new builds for the bug.

> **译**：为了使这种比较公平，我们记录了所比较的每个请求的事实信息，而不是其文本，包括它使用了哪个模型和 API 功能——例如，提示词缓存、工具或扩展思考。这些细节使智能体能够比较同类请求（图 13），并询问在带有和不带有修复方案的构建中，该 bug 的指纹出现的频率如何。通过这种方式，智能体可以监控新构建以查找该 bug。

Outer loop. An engineer reviews the fix, it deploys, and shadowed traffic shows whether its fingerprint is gone. If not, the task returns to the inner loop.

> **译**：外循环。工程师审查修复方案并将其部署，影子流量显示其指纹是否已消失。如果没有，任务将返回内循环。

We designed the outer loop to catch problems that the inner loop missed. The inner loop simulated production quickly but imperfectly: agents could test a hypothesis in seconds, but only on requests they had written, and with a local verifier that wasn’t always configured exactly like production.

> **译**：我们设计外循环是为了捕获内循环漏掉的问题。内循环对生产环境的模拟速度快但不够完美：智能体可以在几秒钟内测试一个假设，但只能在它们自己编写的请求上进行测试，并且本地验证器的配置并不总是与生产环境完全一致。

This means that sometimes a fix passed in the sandbox and production still showed the difference. The agent assigned to the bug would either see the difference in the new build’s records, or be alerted by the coordinating agent. It then went back to the inner loop and used that evidence to form a new hypothesis.

> **译**：这意味着有时在沙箱中通过的修复方案在生产环境中仍然会显现出差异。被指派处理该 bug 的智能体会从新构建的记录中看到该差异，或者收到协调智能体的警报。然后，它会返回内循环，并利用这些证据形成新的假设。

### Memory loop

The inner and outer loops fixed one difference at a time. The memory loop improved how agents made those fixes. We didn’t want engineers to have to make the same correction twice, so we recorded what came out of reviews and agents’ own work and applied it to every agent that followed.

> **译**：内循环和外循环每次修复一个差异。记忆循环则改善了智能体进行这些修复的方式。我们不希望工程师重复做出相同的纠正，因此我们记录了审查结果以及智能体自身的工作成果，并将其应用到随后的每一个智能体中。

For example, when an engineer turned down the web search shortcut (Figure 12), the agent saved a note to memory explaining the decision, the reason for it, and the correct fix, which was to have Rust call the service that supplies tool descriptions.

> **译**：例如，当工程师拒绝网页搜索的变通方法时（图 12），智能体在内存中保存了一条笔记，解释了这一决定、其背后的原因以及正确的修复方案——即让 Rust 调用提供工具描述的服务。

Building that call took our team weeks, and in the meantime the bug kept producing records. Some had new fingerprints, because the missing text fell at other positions in the prompt or belonged to another tool that used the same service. Agents checked the memory note, recognized the known bug, and linked those records to it, instead of writing another workaround (Figure 14).

> **译**：构建该调用花了我们团队几周的时间，在此期间，bug 仍在不断产生记录。有些记录产生了新的指纹，因为缺失的文本落在了提示词中的其他位置，或者属于使用同一服务的另一个工具。智能体检查了内存笔记，识别出已知的 bug，并将这些记录链接到该 bug，而不是编写另一个变通方法（图 14）。

Other lessons became general rules for porting and writing Rust. After one agent guessed at Python’s behavior, an engineer made it a rule to port exactly what Python did. An agent then compared the existing code with that rule and found seven more places where the port had relied on a guess.

> **译**：其他经验教训则成了移植和编写 Rust 代码的通用规则。在一个智能体对 Python 的行为进行猜测之后，一位工程师制定了一条规则：必须精确移植 Python 的做法。随后，智能体将现有代码与该规则进行对比，发现在移植过程中依赖猜测的另外七个地方。

In June, an agent also went through about 60 of the team’s review comments, grouped the recurring problems and proposed rules, which an engineer edited and approved for CLAUDE.md (Figure 14).

> **译**：6 月份，一个智能体还梳理了团队大约 60 条审查意见，将反复出现的问题进行归纳并提出了规则，经工程师编辑和批准后写入了 CLAUDE.md（图 14）。

The memory loop also encoded some lessons in permanent checks. This included new tests that failed when Rust drifted from Python, lints that banned patterns reviewers kept flagging, and later a merge check that required anyone changing the Python code to make a matching change in Rust or request an exemption.

> **译**：记忆循环还将一些经验教训固化为永久性的检查机制。这包括：当 Rust 偏离 Python 时会失败的新测试、禁止审查人员不断标记的模式的静态检查器（lints），以及后来的合并检查——该检查要求任何修改 Python 代码的人必须在 Rust 中做出相应的修改，或者申请豁免。

Memory loop. An engineer’s correction becomes three things: a rule that each new agent reads, a search for the same mistake, and a test.

> **译**：记忆循环。工程师的纠正变成了三样东西：每个新智能体都要读取的规则、对同类错误的搜索，以及一个测试。

## Looking ahead

It’s increasingly feasible to migrate production systems with Claude, either for better performance or security, without taking an API offline or slowing feature development. Now that the hard part is no longer writing new code, we need to build sufficient confidence that the new system behaves like the old one.

> **译**：利用 Claude 迁移生产系统（无论是为了更好的性能还是安全性）变得越来越可行，而且无需将 API 离线或减缓功能开发的步伐。既然最艰难的部分不再是编写新代码，我们需要建立充分的信心，确保新系统表现得和旧系统一样。

The usual approach to migration is a bit like rebuilding the Ship of Theseus, in which the old ship was replaced plank by plank. Generally it’s been possible to replace planks while the ship still sails, but changing too many planks at once requires coming into dock. To fully stretch the metaphor, Claude now makes it possible to build an identically functioning ship alongside the first—even as the first keeps sailing and having its planks replaced. Agents kept the new ship in step as the old one changed, and we kept checking that the two behaved the same. Once we trusted that they did, we moved the passengers over a few at a time. The new ship sails faster and more efficiently than the old one.

> **译**：常规的迁移方法有点像重建忒修斯之船，即一块一块地替换旧船的木板。通常，在船只航行时替换木板是可行的，但同时更换太多木板就需要进港停泊。为了将这个隐喻延伸到极致，Claude 现在使得人们能够在第一艘船旁边建造一艘功能完全相同的船——甚至在第一艘船继续航行并不断更换木板的同时。当旧船发生变化时，智能体使新船与其保持同步，并且我们不断检查两者的行为是否一致。一旦我们确信它们表现一致，我们就开始每次将几名乘客转移过去。新船比旧船航行得更快、更高效。

### Lessons learned

Verification is the new bottleneck. Previously, large software projects like migrations were hard to justify because they took too much effort and carried too much risk. But if writing code is no longer the bottleneck, the main constraint becomes how quickly you can verify results. In general, ambition can be increased as long as there’s a way for Claude to verify correctness.

> **译**：验证是新的瓶颈。以前，像迁移这样的大型软件项目很难证明其合理性，因为它们需要付出太多努力并带有太大风险。但如果编写代码不再是瓶颈，主要的限制因素就变成了你能以多快速度验证结果。总的来说，只要有一种方法让 Claude 来验证正确性，宏大的雄心就可以随之提升。

Verification is how you earn confidence. In math, we use a proof assistant to verify that each step of a proof Claude wrote is valid. For software, tests or formal verification can help us gain similar confidence. But when these checks aren’t enough, a production system itself can also be a verifier.

> **译**：验证是赢得信心的方式。在数学中，我们使用证明助手来验证 Claude 编写的证明的每一步是否有效。对于软件而言，测试或形式化验证可以帮助我们获得类似的安全感。但当这些检查还不够时，生产系统本身也可以成为一个验证器。

Carefully design the verification signal. A verifier provides a signal that Claude can act on. We can calibrate this signal to show Claude where things went wrong. Where a proof assistant points to the failing step or a test names the failing case, a production system often offers no such signal by default. Much of our effort for this project went to building such a signal. In this case, checkpoints located each difference in the code and fingerprints helped tell one bug from another.

> **译**：精心设计验证信号。验证器会提供一个 Claude 能够据此采取行动的信号。我们可以校准这个信号，以向 Claude 展示问题出在哪里。正如证明助手会指出出错的步骤，或者测试会指明失败的用例一样，生产系统默认往往不提供此类信号。我们在该项目上花费的大量精力，都用于构建这样的信号。在这种情况下，定位代码中每个差异的检查点（checkpoints）以及指纹识别技术（fingerprints），有助于将一个 Bug 与另一个区分开来。

Build loops that let Claude autonomously act on the signal. Our inner loop was fast and ran locally in a sandbox. Agents tested hypotheses in seconds using requests they wrote themselves. The outer loop was slower and checked fixes on shadowed production traffic. The outermost loop was just prose, with corrections saved as rules in memory that could be read by every agent later in the process. Together, these loops allowed us to migrate the Messages API to Rust, which uses about 70% less CPU per request and reduces median time to first token by about 20% (Figure 15).

> **译**：构建让 Claude 能够根据信号自主采取行动的循环。我们的内循环速度极快，并在沙箱中本地运行。Agent 使用自己编写的请求，在几秒钟内测试假设。外循环较慢，会在影子流量（shadowed production traffic）上对修复方案进行检查。最外层的循环则完全是文字说明，纠错后的内容会作为规则保存在内存中，供进程后续阶段中的每个 Agent 读取。通过这些循环的有机结合，我们得以将 Messages API 迁移至 Rust，这使得每个请求的 CPU 消耗降低了约 70%，并将首字延迟（time to first token）的中位数降低了约 20%（图 15）。

CPU and memory used per request, and median time to first token, as requests moved from Python (gray) to Rust (blue). Lines are seven-day averages, 100 is about the level just before the move, and each arrow shows the change from the first dot to the second. CPU is one region, memory is all of production, and time to first token is customers' Claude Code requests over a shorter period. In the third panel, the fall before the first dot came while almost all of those requests were still on Python.

> **译**：随着请求从 Python（灰色）迁移至 Rust（蓝色），每个请求所使用的 CPU 和内存情况，以及首字延迟的中位数。折线为七天移动平均值，100 大致代表迁移刚开始前的水平，每个箭头展示了从第一个圆点到第二个圆点的变化。CPU 数据来自单个区域，内存数据涵盖整个生产环境，而首字延迟则是基于较短时间内客户的 Claude Code 请求计算得出。在第三个面板中，第一个圆点之前的下降发生在绝大多数此类请求仍在使用 Python 的时期。

Keep the loops simple, so they scale with Claude’s capability. We tried to put human judgment only into what counted as correct; otherwise we left it up to Claude how to get there. Agents chose which hypotheses to test, how to reproduce each bug, and how to fix it. The verifiers judged the result. Simple loops around strong verifiers allowed us to move productively over time (Figure 16).

> **译**：保持循环的简洁性，使其能够随着 Claude 能力的提升而扩展。我们尽量只将人类的判断力投入到定义“什么是正确”的事情上；至于如何达成这一目标，则完全由 Claude 自行决定。Agent 自行选择测试哪些假设、如何复现每个 Bug 以及如何进行修复。验证器则负责对结果进行评判。围绕强大验证器构建的简单循环，使我们能够随着时间推移高效地推进工作（图 16）。

Changes merged to our API's Rust code in each two-week period, from April until public traffic moved to Rust in September 2026. Not all of them are migration work.

> **译**：从 4 月到 9 月公共流量切换到 Rust 的这段时间里，每个双周周期合并到我们 API 的 Rust 代码中的变更数量。其中并非全部都属于迁移工作。

Move toward outer loops. At first, we had our engineers working inside the inner loop, running Claude and chasing differences themselves. Later, they moved to the seam between loops, helping to steer agents and reviewing fixes in Slack. But as the system matured, they increasingly moved to the edge, where they could provide the highest leverage, writing the rules and checks that agents worked within. As Claude grew more intelligent (and as we grew more intelligent at working with it), we evolved from directing Claude to Claude directing itself, relying on humans mainly for important judgment calls.

> **译**：向外层循环演进。起初，我们的工程师亲自参与内循环的工作，运行 Claude 并自己追查差异。后来，他们转移到了循环之间的衔接处，协助引导 Agent 并在 Slack 上审查修复方案。但随着系统的成熟，他们越来越多地走向边缘，从而能够发挥出最高杠杆率——编写 Agent 在其中工作的规则和检查机制。随着 Claude 变得更加智能（以及我们在与其协作方面变得更加成熟），我们实现了从“指导 Claude”向“由 Claude 自我指导”的演变，人类的作用主要退居于做出重要的判断决策。

## Acknowledgments

Written by Lance Martin, Jake Eaton, Arvin Aminpour, Emma Webb, Bharat Mediratta, and Ravi Trivedi with editorial guidance and feedback from Caitlin Love.

> **译**：本文由 Lance Martin、Jake Eaton、Arvin Aminpour、Emma Webb、Bharat Mediratta 和 Ravi Trivedi 撰写，Caitlin Love 提供了编辑指导与反馈。

See our Messages API docs here.

> **译**：点击此处查看我们的 Messages API 文档。
