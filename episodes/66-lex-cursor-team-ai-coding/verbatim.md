# Lex Fridman × Cursor Team: Future of Programming with AI · 完整逐字稿

> **来源说明**：源自 Lex Fridman Podcast 官方英文完整逐字稿（https://lexfridman.com/cursor-team-transcript）
>
> **阅读导航**：本页为 100% 完整原始文本（零删减，支持上方关键词检索跳转）。快速把握核心结论请切换 [[tab:digest|精华摘要]]，图文结构化精读请切换 [[tab:transcript|精编文稿]]，人物与概念速查见 [[tab:glossary|人物与术语]]。

---


## Host of the Lex Fridman Podcast.

<figure>
  <img src="assets/cover.jpg" alt="Lex Fridman Podcast #447 · 开场演播室实景（Michael Truell / Sualeh Asif / Arvid Lunnemark）">
  <figcaption>现场实景：<strong>Lex Fridman Podcast #447 · 开场演播室实景（Michael Truell / Sualeh Asif / Arvid Lunnemark）</strong></figcaption>
</figure>




## Table of Contents



## Introduction


**Lex** `[00:00:00]`: The following is a conversation with the founding members of the Cursor team, Michael Truell, Sualeh Asif, Arvid Lunnemark, and Aman Sanger. Cursor is a code editor based on VS Code that adds a lot of powerful features for AI-assisted coding. It has captivated the attention and excitement of the programming and AI communities. So I thought this is an excellent opportunity to dive deep into the role of AI in programming. This is a super technical conversation that is bigger than just about one code editor. It&#8217;s about the future of programming and in general, the future of human AI collaboration in designing and engineering complicated and powerful systems. This is the Lex Fridman podcast. To support it, please check out our sponsors in the description. And now, dear friends, here&#8217;s Michael, Sualeh, Arvid and Aman.


## Code editor basics


**Lex** `[00:00:59]`: All right, this is awesome. We have Michael, Aman, Sualeh, Arvid here from the Cursor team. First up, big ridiculous question. What&#8217;s the point of a code editor?

**Michael** `[00:01:10]`: So the code editor is largely the place where you build software and today or for a long time, that&#8217;s meant the place where you text edit a formal programming language. And for people who aren&#8217;t programmers, the way to think of a code editor is a really souped up word processor for programmers, where the reason it&#8217;s souped up is code has a lot of structure. And so the &#8220;word processor,&#8221; the code editor can actually do a lot for you that word processors sort of in the writing space haven&#8217;t been able to do for people editing texts there.

**** `[00:01:42]`: And so that&#8217;s everything from giving you visual differentiation of the actual tokens in the code so you can scan it quickly to letting you navigate around the code base, sort of like you&#8217;re navigating around the internet with hyperlinks, you&#8217;re going to definitions of things you&#8217;re using to error checking to catch rudimentary bugs. And so traditionally that&#8217;s what a code editor has meant. And I think that what a code editor is is going to change a lot over the next 10 years as what it means to build software maybe starts to look a bit different.

**Lex** `[00:02:16]`: I think also a code editor should just be fun.

**Arvid** `[00:02:19]`: Yes, that is very important. That is very important. And it&#8217;s actually sort of an underrated aspect of how we decide what to build. A lot of the things that we build and then we try them out, we do an experiment and then we actually throw them out because they&#8217;re not fun. And so a big part of being fun is being fast a lot of the time. Fast is fun.

**Lex** `[00:02:42]`: Yeah, fast is&#8230; That should be a T-shirt.

**Michael** `[00:02:48]`: Fundamentally, I think one of the things that draws a lot of people to building stuff on computers is this insane iteration speed, where in other disciplines you might be sort of gate capped by resources or the ability&#8230; Even the ability to get a large group together and coding is this amazing thing where it&#8217;s you and the computer and that alone, you can build really cool stuff really quickly.


## GitHub Copilot


**Lex** `[00:03:09]`: So for people who don&#8217;t know, Cursor is this super cool new editor that&#8217;s a fork of VS Code. It would be interesting to get your explanation of your own journey of editors. I think all of you were big fans of VS Code with Copilot. How did you arrive to VS Code and how did that lead to your journey with Cursor?

**Aman** `[00:03:33]`: Yeah, so I think a lot of us&#8230; Well, all of us were originally [inaudible 00:03:39] users.

**Sualeh** `[00:03:39]`: Pure Vim.

**Aman** `[00:03:40]`: Pure Vim. Yeah. No Neovim, just Pure Vim and a terminal. And at least for myself, it was around the time that Copilot came out, so 2021 that I really wanted to try it. So I went into VS Code, the only code editor in which it was available, and even though I really enjoyed using Vim, just the experience of Copilot with VS Code was more than good enough to convince me to switch. And so that kind of was the default until we started working on Cursor.

**Lex** `[00:04:14]`: And maybe we should explain what Copilot does. It&#8217;s a really nice auto complete. As you start writing a thing, it suggests one or two or three lines how to complete the thing. And there&#8217;s a fun experience in that. You know like when you have a close friendship and your friend completes your sentences? When it&#8217;s done well, there&#8217;s an intimate feeling. There&#8217;s probably a better word than intimate, but there&#8217;s a cool feeling of holy shit, it gets me. And then there&#8217;s an unpleasant feeling when it doesn&#8217;t get you. And so there&#8217;s that kind of friction. But I would say for a lot of people, the feeling that it gets me overpowers that it doesn&#8217;t.

**Arvid** `[00:04:55]`: And I think actually one of the underrated aspects of Github Copilot is that even when it&#8217;s wrong, it&#8217;s a little bit annoying, but it&#8217;s not that bad because you just type another character and then maybe then it gets you, or you type another character and then it gets you. So even when it&#8217;s wrong, it&#8217;s not that bad.

**Sualeh** `[00:05:09]`: You can sort of iterate and fix it. I mean, the other underrated part of Copilot for me was just the first real AI product. So the first language model consumer product.

**Lex** `[00:05:21]`: So Copilot was kind of like the first killer app for LMs.

**Michael** `[00:05:25]`: Yeah. And the beta was out in 2021.

**Lex** `[00:05:29]`: Right. Okay. So what&#8217;s the origin story of Cursor?

**Michael** `[00:05:34]`: So around 2020, the scaling loss papers came out from OpenAI and that was a moment where this looked like clear predictable progress for the field where even if we didn&#8217;t have any more ideas, it looked like you could make these models a lot better if you had more compute and more data.

**Lex** `[00:05:49]`: By the way, we&#8217;ll probably talk for three to four hours on the topic of scaling loss. But just to summarize, it&#8217;s a paper in a set of papers in a set of ideas that say bigger might be better for model size and data size in the realm of machine learning.

**Sualeh** `[00:06:05]`: It&#8217;s bigger and better, but predictably better.

**Lex** `[00:06:08]`: Okay, that&#8217;s another topic of conversation.

**Arvid** `[00:06:10]`: Yes. Yeah.

**Michael** `[00:06:11]`: So around that time for some of us, there were a lot of conceptual conversations about what&#8217;s this going to look like? What&#8217;s the story going to be for all these different knowledge worker fields about how they&#8217;re going to be made better by this technology getting better? And then I think there were a couple of moments where the theoretical gains predicted in that paper started to feel really concrete and it started to feel like a moment where you could actually go and not do a PhD if you wanted to do useful work in AI. It actually felt like now there was this whole set of systems one could build that were really useful. And I think that the first moment we already talked about a little bit, which was playing with the early beta of Copilot, that was awesome and magical.

**** `[00:06:51]`: I think that the next big moment where everything kind of clicked together was actually getting early access to GPT-IV. So it was sort of end of 2022 was when we were tinkering with that model and the step-upping capabilities felt enormous. And previous to that, we had been working on a couple of different projects. Because of Copilot, because of scaling odds, because of our prior interest in the technology, we had been tinkering around with tools for programmers, but things that are very specific. So we were building tools for financial professionals who have to work within a Jupyter Notebook or playing around with can you do static analysis with these models?

**** `[00:07:29]`: And then the step-up in GPT- IV felt like, look, that really made concrete the theoretical gains that we had predicted before. It felt like you could build a lot more just immediately at that point in time. And also if we were being consistent, it really felt like this wasn&#8217;t just going to be a point solution thing. This was going to be all of programming was going to flow through these models and it felt like that demanded a different type of programming environment, a different type of programming. And so we set off to build that sort of larger vision around then.

**Sualeh** `[00:07:59]`: There&#8217;s one that I distinctly remember. So my roommate is an IMO Gold winner and there&#8217;s a competition in the US called the PUTNAM, which is sort of the IMO for college people and it&#8217;s this math competition. It&#8217;s exceptionally good. So Shengtong and Aman I remember, sort of June of 2022, had this bet on whether the 2024 June or July you were going to win a gold medal in the IMO with models.

**Lex** `[00:08:31]`: IMO is the International Math Olympiad.

**Sualeh** `[00:08:33]`: Yeah, IMO is International Math Olympiad. And so Arvid and I are both also competing in it. So it was sort of personal and I remember thinking, Matt, this is not going to happen. Even though I sort of believed in progress, I thought IMO Gold, Aman is delusional. And to be honest, I mean, I was, to be clear, very wrong. But that was maybe the most prescient bet in the group.

**Lex** `[00:09:05]`: So the new results from DeepMind, it turned out that you were correct.

**Arvid** `[00:09:11]`: Technically not.

**Aman** `[00:09:12]`: Technically incorrect but one point away.

**Michael** `[00:09:15]`: Aman was very enthusiastic about this stuff back then and before, Aman had this scaling loss T-shirt that he would wear around where it had the charts and the formulas on it.

**Lex** `[00:09:25]`: So you felt the AGI or you felt the scaling loss.

**Aman** `[00:09:28]`: Yeah, I distinctly remember there was this one conversation I had with Michael before I hadn&#8217;t thought super deeply and critically about scaling laws and he kind of posed the question, why isn&#8217;t scaling all you need or why isn&#8217;t scaling going to result in massive gains in progress? And I think I went through the stages of grief. There is anger, denial, and then finally at the end just thinking about it, acceptance. And I think I&#8217;ve been quite hopeful and optimistic about progress since. I think one thing I&#8217;ll caveat is I think it also depends on which domains you&#8217;re going to see progress. Math is a great domain especially formal theorem proving because you get this fantastic signal of actually verifying if the thing was correct. And so this means something like RL can work really, really well and I think you could have systems that are perhaps very superhuman in math and still not technically have AGI.


## Cursor


**Lex** `[00:10:27]`: Okay, so can we take it all the way to Cursor. And what is Cursor? It&#8217;s a fork of VS Code and VS Code is one of the most popular editors for a long time. Everybody fell in love with it. Everybody left Vim, I left DMAX for it. Sorry. So unified in some fundamental way the developer community. And then you look at the space of things, you look at the scaling laws, AI is becoming amazing and you decided okay, it&#8217;s not enough to just write an extension via VS Code because there&#8217;s a lot of limitations to that. If AI is going to keep getting better and better and better, we need to really rethink how the AI is going to be part of the editing process. And so you decided to fork VS Code and start to build a lot of the amazing features we&#8217;ll be able to talk about. But what was that decision like? Because there&#8217;s a lot of extensions, including Copilot, of VS Code that are doing sort of AI type stuff. What was the decision like to just fork VS Code?

**Michael** `[00:11:33]`: So the decision to do an editor seemed kind of self-evident to us for at least what we wanted to do and achieve because when we started working on the editor, the idea was these models are going to get much better, their capabilities are going to improve and it&#8217;s going to entirely change how you build software, both in a you will have big productivity gains but also radical and now the active building software is going to change a lot. And so you&#8217;re very limited in the control you have over a code editor if you&#8217;re a plugin to an existing coding environment and we didn&#8217;t want to get locked in by those limitations. We wanted to be able to just build the most useful stuff.

**Lex** `[00:12:08]`: Okay. Well then the natural question is, VS Code is kind of with Copilot a competitor, so how do you win? Is it basically just the speed and the quality of the features?

**Aman** `[00:12:20]`: Yeah, I mean I think this is a space that is quite interesting, perhaps quite unique where if you look at previous tech waves, maybe there&#8217;s kind of one major thing that happened and it unlocked a new wave of companies, but every single year, every single model capability or jump you get in model capabilities, you now unlock this new wave of features, things that are possible, especially in programming. And so I think in AI programming, being even just a few months ahead, let alone a year ahead makes your product much, much, much more useful. I think the Cursor a year from now will need to make the Cursor of today look obsolete. And I think Microsoft has done a number of fantastic things, but I don&#8217;t think they&#8217;re in a great place to really keep innovating and pushing on this in the way that a startup can.

**Lex** `[00:13:13]`: Just rapidly implementing features.

**Aman** `[00:13:16]`: Yeah. And kind of doing the research experimentation necessary to really push the ceiling.

**Sualeh** `[00:13:24]`: I don&#8217;t know if I think of it in terms of features as I think of it in terms of capabilities for programmers. As the new O1 model came out, and I&#8217;m sure there are going to be more models of different types, like longer context and maybe faster, there&#8217;s all these crazy ideas that you can try and hopefully 10% of the crazy ideas will make it into something kind of cool and useful and we want people to have that sooner. To rephrase, an underrated fact is we&#8217;re making it for ourself.

**** `[00:13:59]`: When we started Cursor, you really felt this frustration that models&#8230; You could see models getting better, but the Copilot experience had not changed. It was like, man, these guys, the ceiling is getting higher, why are they not making new things? They should be making new things. Where&#8217;s all the alpha features? There were no alpha features. I&#8217;m sure it was selling well. I&#8217;m sure it was a great business, but it didn&#8217;t feel&#8230; I&#8217;m one of these people that really want to try and use new things and there was no new thing for a very long while.

**Lex** `[00:14:35]`: Yeah, it&#8217;s interesting. I don&#8217;t know how you put that into words, but when you compare a Cursor with Copilot, Copilot pretty quickly started to feel stale for some reason.

**Arvid** `[00:14:45]`: Yeah, I think one thing that I think helps us is that we&#8217;re sort of doing it all in one where we&#8217;re developing the UX and the way you interact with the model at the same time as we&#8217;re developing how we actually make the model give better answers. So how you build up the prompt or how do you find the context and for a Cursor Tab, how do you train the model? So I think that helps us to have all of it the same people working on the entire experience [inaudible 00:15:17] .

**Sualeh** `[00:15:17]`: Yeah, it&#8217;s like the person making the UI and the person training the model sit like 18 feet away-

**Aman** `[00:15:24]`: Often the same person even.

**Sualeh** `[00:15:25]`: Yeah, often even the same person. You can create things that are sort of not possible if you&#8217;re not talking, you&#8217;re not experimenting.

**Lex** `[00:15:34]`: And you&#8217;re using, like you said, Cursor to write Cursor?

**Arvid** `[00:15:37]`: Of course.

**Michael** `[00:15:37]`: Oh yeah.

**Lex** `[00:15:38]`: Well let&#8217;s talk about some of these features. Let&#8217;s talk about the all-knowing the all-powerful praise be to the Tab, auto complete on steroids basically. So how does Tab work? What is Tab?

**Michael** `[00:15:53]`: To highlight and summarize at a high level, I&#8217;d say that there are two things that Cursor is pretty good at right now. There are other things that it does, but two things that it helps programmers with. One is this idea of looking over your shoulder and being a really fast colleague who can kind of jump ahead of you and type and figure out what you&#8217;re going to do next. And that was the original idea behind&#8230; That was kind of the kernel of the idea behind a good auto complete was predicting what you&#8217;re going to do next, but you can make that concept even more ambitious by not just predicting the characters after your Cursor but actually predicting the next entire change you&#8217;re going to make, the next diff, next place you&#8217;re going to jump to.

**** `[00:16:35]`: And the second thing Cursor is pretty good at right now too is helping you sometimes jump ahead of the AI and tell it what to do and go from instructions to code. And on both of those we&#8217;ve done a lot of work on making the editing experience for those things ergonomic and also making those things smart and fast.


## Cursor Tab


**Sualeh** `[00:16:54]`: One of the things we really wanted was we wanted the model to be able to edit code for us. That was kind of a wish and we had multiple attempts at it before we had a good model that could edit code for you. Then after we had a good model, I think there&#8217;ve been a lot of effort to make the inference fast for having a good experience, and we&#8217;ve been starting to incorporate&#8230; I mean, Michael sort of mentioned this ability to jump to different places and that jump to different places I think came from a feeling of once you accept an edit, it&#8217;s like man, it should be just really obvious where to go next. It&#8217;s like I&#8217;d made this change, the model should just know that the next place to go to is 18 lines down. If you&#8217;re a WIM user, you could press 18JJ or whatever, but why am I doing this? The model should just know it.

**** `[00:17:54]`: So the idea was you just press Tab, it would go 18 lines down and then show you the next edit and you would press Tab, so as long as you could keep pressing Tab. And so the internal competition was, how many Tabs can we make someone press? Once you have the idea, more abstractly, the thing to think about is how are the edits zero entropy? So once you&#8217;ve expressed your intent and the edit is&#8230; There&#8217;s no new bits of information to finish your thought, but you still have to type some characters to make the computer understand what you&#8217;re actually thinking, then maybe the model should just sort of read your mind and all the zero entropy bits should just be like tabbed away. That was sort of the abstract version.

**Aman** `[00:18:42]`: There&#8217;s this interesting thing where if you look at language model loss on different domains, I believe the bits per byte, which is a kind of character normalize loss for code is lower than language, which means in general there are a lot of tokens in code that are super predictable, a lot of characters that are super predictable. And this is I think even magnified when you&#8217;re not just trying to auto complete code, but predicting what the user&#8217;s going to do next in their editing of existing code. And so the goal of Cursor Tab is let&#8217;s eliminate all the low entropy actions you take inside of the editor. When the intent is effectively determined, let&#8217;s just jump you forward in time, skip you forward.

**Lex** `[00:19:22]`: Well, what&#8217;s the intuition and what&#8217;s the technical details of how to do next Cursor prediction? That jump, that&#8217;s not so intuitive I think to people.

**Aman** `[00:19:31]`: Yeah. I think I can speak to a few of the details on how to make these things work. They&#8217;re incredibly low latency, so you need to train small models on this task. In particular, they&#8217;re incredibly pre-fill token hungry. What that means is they have these really, really long prompts where they see a lot of your code and they&#8217;re not actually generating that many tokens. And so the perfect fit for that is using a sparse model, meaning an MOE model. So that was one breakthrough we made that substantially improved its performance at longer context. The other being a variant of speculative decoding that we built out called speculative edits. These are two, I think, important pieces of what make it quite high quality and very fast.

**Lex** `[00:20:20]`: Okay, so MOE [inaudible 00:20:22], the input is huge, the output is small.

**Aman** `[00:20:24]`: Yeah.

**Lex** `[00:20:25]`: Okay. So what else can you say about how to make&#8230; Does caching play a role-

**Aman** `[00:20:30]`: Oh, caching plays a huge role. Because you&#8217;re dealing with this many input tokens, if every single keystroke that you&#8217;re typing in a given line you had to rerun the model on all of those tokens passed in, you&#8217;re just going to one, significantly degrade latency, two, you&#8217;re going to kill your GPUs with load. So you need to design the actual prompts you use for the model such that they&#8217;re caching aware. And then yeah, you need to reuse the KV cache across requests just so that you&#8217;re spending less work, less compute.

**Lex** `[00:21:04]`: Again, what are the things that Tab is supposed to be able to do in the near term, just to linger on that? Generate code, fill empty space, also edit code across multiple lines and then jump to different locations inside the same file and then-

**Sualeh** `[00:21:25]`: Hopefully jump to different files also. So if you make an edit in one file and maybe you have to go to another file to finish your thought, it should go to the second file also.

**Arvid** `[00:21:36]`: The full generalization is next action prediction. Sometimes you need to run a command in the terminal and it should be able to suggest the command based on the code that you wrote too, or sometimes you actually need to&#8230; It suggests something, but it&#8217;s hard for you to know if it&#8217;s correct because you actually need some more information to learn. You need to know the type to be able to verify that it&#8217;s correct. And so maybe it should actually take you to a place that&#8217;s the definition of something and then take you back so that you have all the requisite knowledge to be able to accept the next completion.

**Lex** `[00:22:13]`: So providing the human the knowledge.

**Arvid** `[00:22:15]`: Yes.

**Lex** `[00:22:17]`: Right.

**Arvid** `[00:22:17]`: Yeah.

**Lex** `[00:22:19]`: I just gotten to know a guy named Primeagen who I believe has an&#8230; You can order coffee via SSH.

**Aman** `[00:22:28]`: Oh yeah.

**Arvid** `[00:22:29]`: We did that.

**Sualeh** `[00:22:30]`: We did that.

**Lex** `[00:22:31]`: So can also the model do that and provide you with caffeine? Okay. So that&#8217;s the general framework.

**Michael** `[00:22:39]`: Yeah. And the magic moment would be if&#8230; Programming is this weird discipline where sometimes the next five minutes, not always, but sometimes the next five minutes of what you&#8217;re going to do is actually predictable from the stuff you&#8217;ve done recently. And so can you get to a world where that next five minutes either happens by you disengaging and it taking you through? Or maybe a little bit more of just you seeing next step what it&#8217;s going to do and you&#8217;re like, okay, that&#8217;s good, that&#8217;s good, that&#8217;s good, that&#8217;s good, and you can just sort of tap, tap through these big changes.


## Code diff


**Lex** `[00:23:09]`: As we&#8217;re talking about this, I should mention one of the really cool and noticeable things about Cursor is that there&#8217;s this whole diff interface situation going on. So the model suggests with the red and the green of here&#8217;s how we&#8217;re going to modify the code, and in the chat window you can apply and it shows you the diff and you can accept the diff. So maybe can you speak to whatever direction of that?

**Sualeh** `[00:23:32]`: We&#8217;ll probably have four or five different kinds of diffs. So we have optimized the diff for the auto complete, so that has a different diff interface than when you&#8217;re reviewing larger blocks of code. And then we&#8217;re trying to optimize another diff thing for when you&#8217;re doing multiple different files. And at a high level, the difference is for when you&#8217;re doing auto- complete, it should be really, really fast to read. Actually it should be really fast to read in all situations, but in auto-complete your eyes are focused in one area, you can&#8217;t be in too many&#8230; The humans can&#8217;t look in too many different places.

**Lex** `[00:24:15]`: So you&#8217;re talking about on the interface side?

**Sualeh** `[00:24:17]`: On the interface side. So it currently has this box on this side. So we have the current box, and it you tries to delete code in some place and tries to add other code, it tries to show you a box on the side.

**Aman** `[00:24:28]`: You can maybe show it if we pull it up in Cursor.com. This is what we&#8217;re talking.

**Sualeh** `[00:24:33]`: So that box-

**Aman** `[00:24:33]`: Exactly here.

**Sualeh** `[00:24:35]`: It was like three or four different attempts at trying to make this thing work where first the attempt was this blue crossed out line. So before it was a box on the side, it used to show you the code to delete by showing you Google Docs style, you would see a line through it and then you would see the new code. That was super distracting. And then we tried many different&#8230; There was deletions, there was trying the red highlight.

**** `[00:25:05]`: Then the next iteration of it, which is sort of funny, you would hold the, on Mac, the option button. So it would sort of highlight a region of code to show you that there might be something coming. So maybe in this example, the input and the value would all get blue. And the blue was to highlight that the AI had a suggestion for you. So instead of directly showing you the thing, it would just hint that the AI had a suggestion and if you really wanted to see it, you would hold the option button and then you would see the new suggestion. And if you release the option button, you would then see your original code.

**Lex** `[00:25:47]`: So by the way, that&#8217;s pretty nice, but you have to know to hold the option button.

**Aman** `[00:25:51]`: Yeah.

**Lex** `[00:25:51]`: And by the way, I&#8217;m not a Mac user, but I got it. Option. It&#8217;s a button I guess you people have.

**Sualeh** `[00:26:00]`: Again, it&#8217;s just not intuitive. I think that&#8217;s the key thing.

**Aman** `[00:26:03]`: And there&#8217;s a chance this is also not the final version of it.

**Arvid** `[00:26:07]`: I am personally very excited for making a lot of improvements in this area. We often talk about it as the verification problem where these diffs are great for small edits. For large edits or when it&#8217;s multiple files or something, it&#8217;s actually a little bit prohibitive to review these diffs. So there are a couple of different ideas here. One idea that we have is, okay, parts of the diffs are important. They have a lot of information. And then parts of the diff are just very low entropy. They&#8217;re the same thing over and over again. And so maybe you can highlight the important pieces and then gray out the not so important pieces. Or maybe you can have a model that looks at the diff and sees, oh, there&#8217;s a likely bug here. I will mark this with a little red squiggly and say, you should probably review this part of the diff. Ideas in that vein I think are exciting.

**Lex** `[00:27:11]`: Yeah, that&#8217;s a really fascinating space of UX design engineering. So you&#8217;re basically trying to guide the human programmer through all the things they need to read and nothing more, optimally.

**Arvid** `[00:27:25]`: And you want an intelligent model to do it. Currently, diff algorithms, they&#8217;re just like normal algorithms. There&#8217;s no intelligence. There&#8217;s intelligence that went into designing the algorithm, but then you don&#8217;t care if it&#8217;s about this thing or this thing as you want the model to do this.

**Sualeh** `[00:27:47]`: So I think the general question is like, man, these models are going to get much smarter. As the models get much smarter, changes they will be able to propose are much bigger. So as the changes gets bigger and bigger and bigger, the humans have to do more and more and more verification work. It gets more and more and more&#8230; You need to help them out. I don&#8217;t want to spend all my time reviewing code.

**Lex** `[00:28:15]`: Can you say a little more across multiple files [inaudible 00:28:19]?

**Aman** `[00:28:20]`: Yeah. I mean, so GitHub tries to solve this with code review. When you&#8217;re doing code review, you&#8217;re reviewing multiple diffs across multiple files. But like Arvid said earlier, I think you can do much better than code review. Code review kind of sucks. You spend a lot of time trying to grok this code that&#8217;s often quite unfamiliar to you and it often doesn&#8217;t even actually catch that many bugs. And I think you can significantly improve that review experience using language models, for example, using the kinds of tricks that Arvid had described of maybe pointing you towards the regions that actually matter. I think also if the code is produced by these language models and it&#8217;s not produced by someone else&#8230; The code review experience is design for both the reviewer and the person that produced the code. In the case where the person that produced the code is a language model, you don&#8217;t have to care that much about their experience and you can design the entire thing around the reviewer such that the reviewer&#8217;s job is as fun, as easy, as productive as possible. I think that feels like the issue with just naively trying to make these things look like code review. I think you can be a lot more creative and push the boundary on what&#8217;s possible.

**Arvid** `[00:29:43]`: And just one idea there is, I think ordering matters. Generally, when you review a PR, you have this list of files and you&#8217;re reviewing them from top to bottom, but actually, you actually want to understand this part first because that came logically first, and then you want to understand the next part and you don&#8217;t want to have to figure out that yourself, you want a model to.

**Arvid** `[00:30:00]`: And you don&#8217;t want to have to figure out that yourself. You want a model to guide you through the thing.

**Lex** `[00:30:06]`: And is the step of creation going to be more and more natural language, is the goal versus with actual writing the book?

**Arvid** `[00:30:12]`: I think sometimes. I don&#8217;t think it&#8217;s going to be the case that all of programming will be natural language, and the reason for that is if I&#8217;m pair programming with Sualeh and Sualeh is at the computer and the keyboard, and sometimes if I&#8217;m driving, I want to say to Sualeh, &#8220;Hey, implement this function,&#8221; and that works. And then sometimes it&#8217;s just so annoying to explain to Sualeh what I want him to do, and so I actually take over the keyboard and I show him. I write part of the example and then it makes sense and that&#8217;s the easiest way to communicate. And so I think that&#8217;s also the case for AI. Sometimes the easiest way to communicate with the AI will be to show an example and then it goes and does the thing everywhere else.

**** `[00:30:54]`: Or sometimes if you&#8217;re making a website for example, the easiest way to show to the AI what you want is not to tell it what to do but drag things around or draw things, and maybe eventually we will get to brain machine interfaces or whatever and you can understand what you&#8217;re thinking. And so I think natural language will have a place. I think it will definitely not be the way most people program most of the time.


## ML details

<figure>
  <img src="assets/studio-1.jpg" alt="Lex Fridman Podcast #447 · 访谈中段现场画面（Michael Truell / Sualeh Asif / Arvid Lunnemark）">
  <figcaption>现场实景：<strong>Lex Fridman Podcast #447 · 访谈中段现场画面（Michael Truell / Sualeh Asif / Arvid Lunnemark）</strong></figcaption>
</figure>



**Lex** `[00:31:20]`: I&#8217;m really feeling the AGI with this editor. It feels like there&#8217;s a lot of machine learning going on underneath. Tell me about some of the ML stuff that makes it all work?

**Aman** `[00:31:31]`: Where Cursor really works via this ensemble of custom models that we&#8217;ve trained alongside the frontier models that are fantastic at the reasoning intense things. And so Cursor Tab for example, is a great example of where you can specialize this model to be, even better than even frontier models if you look at evals on the task we set it at. The other domain, which it&#8217;s surprising that it requires custom models but it&#8217;s necessary and works quite well, is in Apply. So I think these models are&#8230; The frontier models are quite good at sketching out plans for code and generating rough sketches of the change, but actually, creating diffs is quite hard for frontier models, for your training models. You try to do this with Sonnet, with o1, any frontier model and it really messes up stupid things like counting line numbers, especially in super, super large files. And so what we&#8217;ve done to alleviate this is we let the model sketch out this rough code block that indicates what the change will be and we train a model to then Apply that change to the file.

**Lex** `[00:32:42]`: And we should say that Apply is the model looks at your code, it gives you a really damn good suggestion of what new things to do. And the seemingly for humans trivial step of combining the two, you&#8217;re saying is not so trivial.

**Sualeh** `[00:32:59]`: Contrary to popular perception, it is not a deterministic algorithm.

**Aman** `[00:33:03]`: Yeah, I think you see shallow copies of apply elsewhere and it just breaks most of the time because you think you can try to do some deterministic matching and then it fails at least 40% of the time and that just results in a terrible product experience. I think in general, this regime of you are going to get smarter and smarter models. So one other thing that Apply lets you do is it lets you use fewer tokens with the most intelligent models. This is both expensive in terms of latency for generating all these tokens and cost. So you can give this very, very rough sketch and then have your model models go and implement it because it&#8217;s a much easier task to implement this very, very sketched out code. And I think that this regime will continue where you can use smarter and smarter models to do the planning and then maybe the implementation details can be handled by the less intelligent ones. Perhaps you&#8217;ll have maybe o1, maybe it&#8217;ll be even more capable models given an even higher level plan that is recursively applied by sauna and then the apply model.

**Sualeh** `[00:34:16]`: Maybe we should talk about how to make it fast if you like. Fast is always an interesting detail.

**Arvid** `[00:34:21]`: Fast is good.

**Lex** `[00:34:22]`: Yeah, how do you make it fast?

**Aman** `[00:34:25]`: Yeah, so one big component of making it fast is speculative edits. So speculative edits are a variant of speculative decoding, and maybe it&#8217;d be helpful to briefly describe speculative decoding. With speculative decoding, what you do is you can take advantage of the fact that most of the time, and I&#8217;ll add the caveat that it would be when you&#8217;re memory bound in language model generation, if you process multiple tokens at once, it is faster than generating one token at a time. So this is the same reason why if you look at tokens per second with prompt tokens versus generated tokens, it&#8217;s much much faster for prompt tokens.

**** `[00:35:09]`: So what we do is instead of using what speculative decoding normally does, which is using a really small model to predict these draft tokens that your larger model will then go in and verify, with code edits, we have a very strong prior of what the existing code will look like and that prior is literally the same exact code. So you can do is you can just feed chunks of the original code back into the model, and then the model will just pretty much agree most of the time that, &#8220;Okay, I&#8217;m just going to spit this code back out.&#8221; And so you can process all of those lines in parallel and you just do this with sufficiently many chunks. And then eventually you&#8217;ll reach a point of disagreement where the model will now predict text that is different from the ground truth original code. It&#8217;ll generate those tokens and then we will decide after enough tokens match the original code to re- start speculating in chunks of code.

**** `[00:36:02]`: What this actually ends up looking like is just a much faster version of normal editing code. So it looks like a much faster version of the model rewriting all the code. So we can use the same exact interface that we use for diffs, but it will just stream down a lot faster.

**Sualeh** `[00:36:21]`: And then the advantage is that while it&#8217;s streaming, you can just also start reviewing the code before it&#8217;s done so there&#8217;s no big loading screen. Maybe that is part of the advantage.

**Lex** `[00:36:36]`: So the human can start reading before the thing is done.

**Sualeh** `[00:36:39]`: I think the interesting riff here is something like&#8230; I feel like speculation is a fairly common idea nowadays. It&#8217;s not only in language models. There&#8217;s obviously speculation in CPUs and there&#8217;s speculation for databases and there&#8217;s speculation all over the place.


## GPT vs Claude


**Lex** `[00:36:54]`: Well, let me ask the ridiculous question of which LLM is better at coding? GPT, Claude, who wins in the context of programming? And I&#8217;m sure the answer is much more nuanced because it sounds like every single part of this involves a different model.

**Aman** `[00:37:12]`: I think there&#8217;s no model that Pareto dominates others, meaning it is better in all categories that we think matter, the categories being speed, ability to edit code, ability to process lots of code, long context, a couple of other things and coding capabilities. The one that I&#8217;d say right now is just net best is Sonnet. I think this is a consensus opinion. o1&#8217;s really interesting and it&#8217;s really good at reasoning. So if you give it really hard programming interview style problems or lead code problems, it can do quite well on them, but it doesn&#8217;t feel like it understands your rough intent as well as Sonnet does. If you look at a lot of the other frontier models, one qualm I have is it feels like they&#8217;re not necessarily over&#8230; I&#8217;m not saying they train on benchmarks, but they perform really well in benchmarks relative to everything that&#8217;s in the middle. So if you tried on all these benchmarks and things that are in the distribution of the benchmarks they&#8217;re evaluated on, they&#8217;ll do really well. But when you push them a little bit outside of that, Sonnet is I think the one that does best at maintaining that same capability. You have the same capability in the benchmark as when you try to instruct it to do anything with coding.

**Lex** `[00:38:38]`: Another ridiculous question is the difference between the normal programming experience versus what benchmarks represent? Where do benchmarks fall short, do you think, when we&#8217;re evaluating these models?

**Sualeh** `[00:38:49]`: By the way, that&#8217;s a really, really hard, critically important detail of how different benchmarks are versus real coding, where real coding, it&#8217;s not interview style coding. Humans are saying half-broken English sometimes and sometimes you&#8217;re saying, &#8220;Oh, do what I did before.&#8221; Sometimes you&#8217;re saying, &#8220;Go add this thing and then do this other thing for me and then make this UI element.&#8221; And then it&#8217;s just a lot of things are context dependent. You really want to understand the human and then do what the human wants, as opposed to this&#8230; Maybe the way to put it abstractly is the interview problems are very well specified. They lean a lot on specification while the human stuff is less specified.

**Michael** `[00:39:50]`: I think that this benchmark question is both complicated by what Sualeh just mentioned, and then also what Aman was getting into is that even if you&#8230; There&#8217;s this problem of the skew between what can you actually model in a benchmark versus real programming, and that can be sometimes hard to encapsulate because it&#8217;s real programming&#8217;s very messy and sometimes things aren&#8217;t super well specified what&#8217;s correct or what isn&#8217;t. But then it&#8217;s also doubly hard because of this public benchmark problem. And that&#8217;s both because public benchmarks are sometimes hill climbed on, then it&#8217;s really, really hard to also get the data from the public benchmarks out of the models.

**** `[00:40:28]`: And so for instance, one of the most popular agent benchmarks, SWE-Bench, is really, really contaminated in the training data of these foundation models. And so if you ask these foundation models to do a SWE-Bench problem, but you actually don&#8217;t give them the context of a code base, they can hallucinate the right file pass, they can hallucinate the right function names. And so it&#8217;s also just the public aspect of these things is tricky.

**Aman** `[00:40:53]`: In that case, it could be trained on the literal issues or pull requests themselves, and maybe the labs will start to do a better job or they&#8217;ve already done a good job at decontaminating those things, but they&#8217;re not going to omit the actual training data of the repository itself. These are all some of the most popular Python repositories. SimPy is one example. I don&#8217;t think they&#8217;re going to handicap their models on SimPy and all these popular Python repositories in order to get true evaluation scores in these benchmarks.

**Michael** `[00:41:24]`: I think that given the dirts in benchmarks, there have been a few interesting crutches that places that build systems with these models or build these models actually use to get a sense of are they going the right direction or not. And in a lot of places, people will actually just have humans play with the things and give qualitative feedback on these. One or two of the foundation model companies, they have people who that&#8217;s a big part of their role. And internally, we also qualitatively assess these models and actually lean on that a lot in addition to private emails that we have.

**Arvid** `[00:41:56]`: It&#8217;s like the vibe.

**Lex** `[00:41:57]`: The vibe, yeah, the vibe.

**Arvid** `[00:41:59]`: It&#8217;s like the vibe.

**Lex** `[00:42:00]`: The vibe benchmark, human benchmark, the humans. You pull in the humans to do a vibe check.

**Arvid** `[00:42:05]`: Yeah.

**Lex** `[00:42:06]`: Okay. That&#8217;s what I do. Just reading online forums and Reddit and X. Well, I don&#8217;t know how to properly load in people&#8217;s opinions because they&#8217;ll say things like, &#8220;I feel like Claude or GPT has gotten dumber,&#8221; or something. They&#8217;ll say, &#8220;I feel like&#8230;&#8221; And then I sometimes feel like that too, but I wonder if it&#8217;s the model&#8217;s problem or mine.

**Aman** `[00:42:34]`: With Claude, there&#8217;s an interesting take I heard where I think AWS has different chips and I suspect they have slightly different numerics than Nvidia GPUs, and someone speculated that Claude&#8217;s degraded performance had to do with maybe using the quantized version that existed on AWS Bedrock versus whatever was running on Anthropics GPUs.

**Lex** `[00:43:00]`: I interview a bunch of people that have conspiracy theories. I&#8217;m glad you spoke to this conspiracy.

**Sualeh** `[00:43:06]`: Well, it&#8217;s not like conspiracy theory as much as humans. Humans are humans and there&#8217;s these details-

**Lex** `[00:43:14]`: Yes.

**Sualeh** `[00:43:14]`: And you&#8217;re doing this queasy amount of flops and chips are messy and man, you can just have bugs. It&#8217;s hard to overstate how hard bugs are to avoid.


## Prompt engineering


**Lex** `[00:43:28]`: What&#8217;s the role of a good prompt in all of this? We mentioned that benchmarks have really structured, well-formulated prompts. What should a human be doing to maximize success and what&#8217;s the importance of what the humans&#8230; You wrote a blog post on&#8230; You called it Prompt Design.

**Arvid** `[00:43:50]`: Yeah, I think it depends on which model you&#8217;re using, and all of them are slightly different and they respond differently to different prompts, but I think the original GPT-4 and the original [inaudible 00:44:07] models last year, they were quite sensitive to the prompts, and they also had a very small context window. And so we have all of these pieces of information around the code base that would maybe be relevant in the prompt. You have the docs, you have the files that you add, you have the conversation history, and then there&#8217;s a problem like how do you decide what you actually put in the prompt and when you have a limited space? And even for today&#8217;s models, even when you have long context, filling out the entire context window means that it&#8217;s slower. It means that sometimes the model actually gets confused and some models get more confused than others.

**** `[00:44:43]`: And we have this one system internally that we call Preempt, which helps us with that a little bit. And I think it was built for the era before where we had 8,000 token contact windows. And it&#8217;s a little bit similar to when you&#8217;re making a website. You want it to work on mobile, you want it to work on a desktop screen, and you have this dynamic information which you don&#8217;t have. For example, if you&#8217;re designing a print magazine, you know exactly where you can put stuff. But when you have a website or when you have a prompt, you have these inputs and then you need to format them to always work, even if the input is really big, then you might have to cut something down. And so the idea was, okay, let&#8217;s take some inspiration. What&#8217;s the best way to design websites? Well, the thing that we really like is React and the declarative approach where you use JSX in JavaScript, and then you declare, &#8220;This is what I want and I think this has higher priority or this has higher Z index than something else.&#8221;

**** `[00:45:56]`: And then you have this rendering engine in web design. It&#8217;s like Chrome, and in our case it&#8217;s a preempt renderer, which then fits everything onto the page. And as you declare, decide what you want and then it figures out what you want. And so we have found that to be quite helpful and I think the role of it has shifted over time where initially it was to fit to these small context windows. Now it&#8217;s really useful because it helps us with splitting up the data that goes into the prompt and the actual rendering of it. And so it&#8217;s easier to debug because you can change the rendering of the prompt and then try it on old prompts because you have the raw data that went into the prompt, and then you can see, &#8220;Did my change actually improve it for this entire eval set?&#8221;

**Lex** `[00:46:45]`: So do you literally prompt with JSX?

**Aman** `[00:46:48]`: Yes. Yes.

**Arvid** `[00:46:48]`: Yeah. So it looks like react. There are components. We have one component that&#8217;s a file component and it takes in the cursor. Usually there&#8217;s one line where the cursor is in your file and that&#8217;s probably the most important line because that&#8217;s the one you&#8217;re looking at. And so then you can give priorities. So that line has the highest priority, and then you subtract one for every line that is farther away. And then eventually when it&#8217;s rendered, it figures out how many lines can actually fit and it centers around that thing.

**Lex** `[00:47:17]`: That&#8217;s amazing.

**Aman** `[00:47:18]`: And you can do other fancy things where if you have lots of code blocks from the entire code base, you could use retrieval and things like embedding and re-ranking scores to add priorities for you through these components.

**Lex** `[00:47:30]`: So should humans when they ask questions, also try to use something like that? Would it be beneficial to write JSX in the problem or the whole idea is this should be loose and messy?

**Arvid** `[00:47:43]`: I think our goal is that you should just do whatever is the most natural thing for you, and then our job is to figure out how do we actually retrieve the relative event things so that your thinking actually makes sense?

**Lex** `[00:47:56]`: Well, this is the discussion I had with Aravind of Perplexity is his whole idea is you should let the person be as lazy as he wants. That&#8217;s a beautiful thing, but I feel like you&#8217;re allowed to ask more of programmers, right?

**Arvid** `[00:48:14]`: Yes.

**Lex** `[00:48:14]`: So if you say, &#8220;Just do what you want,&#8221; humans are lazy. There&#8217;s a tension between just being lazy versus provide more as be prompted&#8230; Almost like the system pressuring you or inspiring you to be articulate. Not in terms of the grammar of the sentences, but in terms of the depth of thoughts that you convey inside the prompts.

**Aman** `[00:48:39]`: I think even as a system gets closer to some level of perfection, often when you ask the model for something, not enough intent is conveyed to know what to do. And there are a few ways to resolve that intent. One is the simple thing of having the model just ask you, &#8220;I&#8217;m not sure how to do these parts based on your query. Could you clarify that?&#8221; I think the other could be maybe if there are five or six possible generations, &#8220;Given the uncertainty present in your query so far, why don&#8217;t we just actually show you all of those and let you pick them?&#8221;

**Lex** `[00:49:19]`: How hard is it for the model to choose to talk back versus generally&#8230; It&#8217;s hard, how deal with the uncertainty. Do I choose to ask for more information to reduce the ambiguity?

**Sualeh** `[00:49:36]`: So one of the things we do, it&#8217;s like a recent addition, is try to suggest files that you can add. And while you&#8217;re typing, one can guess what the uncertainty is and maybe suggest that maybe you&#8217;re writing your API and we can guess using the commits that you&#8217;ve made previously in the same file that the client and the server is super useful and there&#8217;s a hard technical problem of how do you resolve it across all commits? Which files are the most important given your current prompt? And we&#8217;re still initial version is ruled out and I&#8217;m sure we can make it much more accurate. It&#8217;s very experimental, but then the idea is we show you, do you just want to add this file, this file, this file also to tell the model to edit those files for you?

**** `[00:50:37]`: Because if maybe you&#8217;re making the API, you should also edit the client and the server that is using the API and the other one resolving the API. So that would be cool as both there&#8217;s the phase where you&#8217;re writing a prompt and there&#8217;s&#8230; Before you even click, &#8220;Enter,&#8221; maybe we can help resolve some of the uncertainty.


## AI agents


**Lex** `[00:50:54]`: To what degree do you use agentic approaches? How useful are agents?

**Arvid** `[00:50:59]`: We think agents are really, really cool.

**Lex** `[00:50:59]`: Okay.

**Arvid** `[00:51:03]`: I think agents, it&#8217;s like resembles like a human&#8230; You can feel that you&#8217;re getting closer to AGI because you see a demo where it acts as a human would and it&#8217;s really, really cool. I think agents are not yet super useful for many things. I think we&#8217;re getting close to where they will actually be useful. And so I think there are certain types of tasks where having an agent would be really nice. I would love to have an agent. For example, if we have a bug where you sometimes can&#8217;t Command+C and Command+V inside our chat input box, and that&#8217;s a task that&#8217;s super well specified. I just want to say in two sentences, &#8220;This does not work, please fix it.&#8221; And then I would love to have an agent that just goes off, does it, and then a day later, I come back and I review the thing.

**Lex** `[00:52:02]`: You mean it goes, finds the right file?

**Arvid** `[00:52:05]`: Yeah, it finds the right files, it tries to reproduce the bug, it fixes the bug and then it verifies that it&#8217;s correct. And this could be a process that takes a long time. And so I think I would love to have that. And then I think a lot of programming, there is often this belief that agents will take over all of programming. I don&#8217;t think we think that that&#8217;s the case because a lot of programming, a lot of the value is in iterating, or you don&#8217;t actually want to specify something upfront because you don&#8217;t really know what you want until you have seen an initial version and then you want to iterate on that and then you provide more information.

**** `[00:52:43]`: And so for a lot of programming, I think you actually want a system that&#8217;s instant, that gives you an initial version instantly back and then you can iterate super, super quickly.

**Lex** `[00:52:52]`: What about something like that recently came out, replica agent, that does also setting up the development environment and solving software packages, configuring everything, configuring the databases and actually deploying the app. Is that also in the set of things you dream about?

**Arvid** `[00:53:09]`: I think so. I think that would be really cool. For certain types of programming, it would be really cool.

**Lex** `[00:53:15]`: Is that within scope of Cursor?

**Arvid** `[00:53:17]`: Yeah, we aren&#8217;t actively working on it right now, but it&#8217;s definitely&#8230; We want to make the programmer&#8217;s life easier and more fun and some things are just really tedious and you need to go through a bunch of steps and you want to delegate that to an agent. And then some things you can actually have an agent in the background while you&#8217;re working. Let&#8217;s say you have a PR that&#8217;s both backend and frontend, and you&#8217;re working in the frontend and then you can have a background agent that doesn&#8217;t work and figure out what you&#8217;re doing. And then when you get to the backend part of your PR, then you have some initial piece of code that you can iterate on. And so that would also be really cool.

**Lex** `[00:53:58]`: One of the things we already talked about is speed, but I wonder if we can just linger on that some more in the various places that the technical details involved in making this thing really fast. So every single aspect of Cursor, most aspects of Cursor feel really fast. Like I mentioned, the Apply is probably the slowest thing. And for me from&#8230; I&#8217;m sorry, the pain on Arvid&#8217;s face as I say that.

**Arvid** `[00:54:22]`: I know. It&#8217;s a pain. It&#8217;s a pain that we&#8217;re feeling and we&#8217;re working on fixing it.

**Lex** `[00:54:27]`: Yeah, it says something that feels&#8230; I don&#8217;t know what it is, like one second or two seconds, that feels slow. That means that actually shows that everything else is just really, really fast. So is there some technical details about how to make some of these models, how to make the chat fast, how to make the diffs fast? Is there something that just jumps to mind?

**Aman** `[00:54:49]`: Yeah. So we can go over a lot of the strategies that we use. One interesting thing is cache warming. And so what you can do is if as the user&#8217;s typing, you can have&#8230; You&#8217;re probably going to use some piece of context and you can know that before the user&#8217;s done typing. So as we discussed before, reusing the KV cache results in lower latency, lower costs, cross requests. So as the user starts typing, you can immediately warm the cache with let&#8217;s say the current file contents, and then when they press enter, there&#8217;s very few tokens it actually has to pre-fill and compute before starting the generation. This will significantly lower TTFT.

**Lex** `[00:55:30]`: Can you explain how KV cache works?

**Aman** `[00:55:33]`: Yeah, so the way transformers work.

**Lex** `[00:55:37]`: I like it.

**Aman** `[00:55:41]`: One of the mechanisms that allow transformers to not just independently&#8230; The mechanism that allows transformers to not just independently look at each token, but see previous tokens are the keys and values to attention. And generally, the way attention works is you have at your current token some query, and then you&#8217;ve all the keys and values of all your previous tokens, which are some kind of representation that the model stores internally of all the previous tokens in the prompt. And by default, when you&#8217;re doing a chat, the model has to, for every single token, do this forward pass through the entire model. That&#8217;s a lot of matrix multiplies that happen, and that is really, really slow.

**** `[00:56:23]`: Instead, if you have already done that and you stored the keys and values and you keep that in the GPU, then when I&#8230; Let&#8217;s say I have to sort it for the last N tokens. If I now want to compute the output token for the N+1nth token, I don&#8217;t need to pass those first N tokens through the entire model because I already have all those keys and values. And so you just need to do the forward pass through that last token. And then when you&#8217;re doing attention, you&#8217;re reusing those keys and values that have been computed, which is the only kind of sequential part or sequentially dependent part of the transformer.

**Lex** `[00:56:59]`: Is there higher level caching of caching of the prompts or that kind of stuff that could help?

**Aman** `[00:57:05]`: I see. Yeah. There&#8217;s other types of caching you can do. One interesting thing that you can do for Cursor Tab is you can basically predict ahead as if the user would&#8217;ve accepted the suggestion and then trigger another request. And so then you&#8217;ve cached, you&#8217;ve done the speculative. It&#8217;s a mix of speculation and caching, right? Because speculating what would happen if they accepted it. And then you have this value that is cached this suggestion. And then when they press tab, the next one would be waiting for them immediately. It&#8217;s a clever heuristic/trick that uses a higher level caching and can give the&#8230; It feels fast despite there not actually being any changes in the model.

**Sualeh** `[00:57:54]`: And if you can make the KV cache smaller, one of the advantages you get is like maybe you can speculate even more. Maybe you can guess, &#8220;Here&#8217;s the 10 things that could be useful, predict the next 10,&#8221; and then it&#8217;s possible the user hits the one of the 10. It&#8217;s much higher chance than the user hits the exact one that you showed them. Maybe they type in other character and hit something else in the cache. So there&#8217;s all these tricks where&#8230; The general phenomena here is, I think it&#8217;s also super useful for RL is maybe a single sample from the model isn&#8217;t very good, but if you predict 10 different things, turns out that one of the 10 that&#8217;s right is the probability is much higher. There&#8217;s these passive K curves and part of RL, what RL does is you can exploit this passive K phenomena to make many different predictions.

**** `[00:58:53]`: And one way to think about this, the model knows internally has some uncertainty over which of the key things is correct or which of the key things does the human wants? When we RL our Cursor Tab model, one of the things we&#8217;re doing is we&#8217;re predicting which of the 100 different suggestions the model produces is more amenable for humans? Which of them do humans more like than other things? Maybe there&#8217;s something where the model can predict very far ahead versus a little bit, maybe somewhere in the middle. And then you can give a reward to the things that humans would like more and punish the things that it would like, and then train the model to output the suggestions that humans would like more. You have these RL loops that are very useful that exploit these passive K curves. Aman, maybe can go into even more detail.

**Aman** `[00:59:48]`: Yeah, it is a little different than speed, but technically, you tie it back in because you can get away with the smaller model if you RL your smaller model and it gets the same performance as the bigger one.

**Aman** `[01:00:00]`: &#8230; as the bigger one. So while I was mentioning stuff about KV, about reducing the size of your KV cache, there are other techniques there as well that are really helpful for speed. So kind of back in the day, all the way two years ago, people mainly use multi-head attention, and I think there&#8217;s been a migration towards more efficient attention schemes like group query or multi-query attention, and this is really helpful for then with larger batch sizes being able to generate the tokens much faster. The interesting thing here is this now has no effect on that time to first token pre-fill speed. The thing this matters for is now generating tokens. And why is that? Because when you&#8217;re generating tokens, instead of being bottlenecked by doing these super parallelizable matrix multiplies across all your tokens, you&#8217;re bottlenecked by how quickly&#8230; For a long context with large batch sizes, by how quickly you can read those cache, keys, and values.

**** `[01:01:07]`: And so then that&#8217;s memory bandwidth, and how can we make this faster? We can try to compress the size of these keys and values. So multi-query attention is the most aggressive of these. Where normally with multi-head attention, you have some number of, quote, unquote, &#8220;attention heads&#8221; and some number of query heads. Multi-query just preserves the query heads, gets rid of all the key value heads. So there&#8217;s only one kind of key value head, and there&#8217;s all the remaining query heads. With group query, you instead preserve all the query heads and then your keys and values are&#8230; There are fewer heads for the keys and values, but you&#8217;re not reducing it to just one. But anyways, the whole point here is you&#8217;re just reducing the size of your KV cache.

**Arvid** `[01:02:00]`: And then there is MLA.

**Aman** `[01:02:02]`: Yeah, multi-latent. That&#8217;s a little more complicated. And the way that this works is it kind of turns the entirety of your keys and values across all your heads into this one latent vector that has then kind of expanded in for its time.

**Sualeh** `[01:02:19]`: But MLA is from this company called DeepSeek. It&#8217;s quite an interesting algorithm. Maybe the key idea is in both MQA and in other places, what you&#8217;re doing is you&#8217;re reducing the number of KV heads. And the advantage you get from that is there&#8217;s less of them, but maybe the theory is that you actually want a lot of different&#8230; You want each of the keys and values to actually be different. So one way to reduce the size is you keep one big shared vector for all the keys and values and then you have smaller vectors for every single token. So that you can store the only the smaller thing as some sort of low-rank reduction, and the low-rank reduction, well, that&#8230; At the end of the time, when you eventually want to compute the final thing, remember that your memory band, which means that you still have some compute left that you can use for these things. And if you can expand the latent vector back out and somehow this is far more efficient because you&#8217;re reducing&#8230; For example, maybe you&#8217;re reducing vec 32 or something like the size of the vector that you&#8217;re keeping.

**Aman** `[01:03:37]`: Yeah, there&#8217;s perhaps some richness in having a separate set of keys and values and query that kind of pairwise match up versus compressing that all into one in that interaction at least.

**Lex** `[01:03:51]`: Okay, and all of that is dealing with being memory bound. I mean, ultimately, how does that map to the user experience? Trying to get the-

**Aman** `[01:04:02]`: Yeah. The two things that it maps to is you can now make your cache a lot larger because you&#8217;ve less space allocated for the KV cache. You can maybe cache a lot more aggressively in a lot more things, so you get more cache hits, which are helpful for reducing the time to first token for the reasons that were kind of described earlier. And then the second being, when you start doing inference with more and more requests and larger and larger batch sizes, you don&#8217;t see much of a slowdown as it&#8217;s generating the tokens at the speed of that.

**Sualeh** `[01:04:31]`: Well, it also allows you to make your prompt bigger for certain-

**Aman** `[01:04:34]`: Yeah. Yeah, so the size of your KV cache is both the size of all your prompts multiplied by the number of prompts being processed in parallel. So you could increase either those dimensions, right? The batch size or the size of your prompts without degrading the latency of generating tokens.


## Running code in background


**Lex** `[01:04:51]`: Arvid, you wrote a blog post Shadow Workspace: Iterating on Code in the Background. So what&#8217;s going on [inaudible 01:04:59]?

**Arvid** `[01:04:58]`: So to be clear, we want there to be a lot of stuff happening in the background, and we&#8217;re experimenting with a lot of things. Right now, we don&#8217;t have much stuff happening other than the cache warming or figuring out the right context that goes into your command key prompts for example. But the idea is if you can actually spend computation in the background, then you can help the user maybe at a slightly longer time horizon than just predicting the next few lines that you&#8217;re going to make. But actually in the next 10 minutes, what are you going to make? And by doing it in background, you can spend more computation doing that. And so the idea of the Shadow Workspace that we implemented, and we use it internally for experiments is that to actually get advantage of doing stuff in the background, you want some kind of feedback signal to give back to the model because otherwise you can get higher performance by just letting the model think for longer, and so o1 is a good example of that.

**** `[01:06:03]`: But another way you can improve performance is by letting the model iterate and get feedback. And so one very important piece of feedback when you&#8217;re a programmer is the language server, which is this thing, it exists for most different languages, and there&#8217;s a separate language server per language. And it can tell you, &#8220;You&#8217;re using the wrong type here,&#8221; and then gives you an error, or it can allow you to go to definition and sort of understands the structure of your code. So language servers are extensions developed by&#8230; There is a TypeScript language server developed by the TypeScript people, a Rust language server developed by the Rust people, and then they all interface over the language server protocol to VS Code. So that VS Code doesn&#8217;t need to have all of the different languages built into VS Code but rather you can use the existing compiler infrastructure.

**Lex** `[01:06:52]`: For linting purposes, what-

**Arvid** `[01:06:52]`: It&#8217;s for linting. It&#8217;s for going to definition and for seeing the right types that you&#8217;re using.

**Lex** `[01:06:59]`: So it&#8217;s doing type checking also.

**Arvid** `[01:07:01]`: Yes, type checking and going to references. And that&#8217;s like when you&#8217;re working in a big project, you kind of need that. If you don&#8217;t have that, it&#8217;s really hard to code in a big project.

**Lex** `[01:07:12]`: Can you say, again, how that&#8217;s being used inside Cursor, the language server protocol communication thing?

**Arvid** `[01:07:20]`: So it&#8217;s being used in Cursor to show to the programmer just like in VS Code, but then the idea is you want to show that same information to the models, the IM models, and you want to do that in a way that doesn&#8217;t affect the user because you want to do it in background. And so the idea behind the Shadow Workspace was, okay, one way we can do this is we spawn a separate window of Cursor that&#8217;s hidden, and so you can set this flag in it and like turn it&#8217;s hidden. There is a window but you don&#8217;t actually see it. And inside of this window, the AI agents can modify code however they want as long as they don&#8217;t save it because it&#8217;s still the same folder and then can get feedback from the linters and go to definition and iterate on their code.

**Lex** `[01:08:04]`: So literally run everything in the background as if&#8230; Right, maybe even run the code.

**Arvid** `[01:08:10]`: So that&#8217;s the eventual version and that&#8217;s what you want. And a lot of the blog post is actually about how do you make that happen because it&#8217;s a little bit tricky. You want it to be on the user&#8217;s machine so that it exactly mirrors the user&#8217;s environment. And then on Linux, you can do this cool thing where you can actually mirror the file system and have the AI make changes to the files, and it thinks that it&#8217;s operating on the file level, but actually, that&#8217;s stored in memory and you can create this kernel-like extension to make it work. Whereas on Mac and Windows, it&#8217;s a little bit more difficult, but it&#8217;s a fun technical problem, so that&#8217;s why.

**Aman** `[01:08:57]`: One may be hacky but interesting idea that I like is holding a lock on saving. And so basically, you can then have the language model kind of hold the lock on saving to disk and then instead of you operating in the ground truth version of the files that are saved to disk, you actually are operating what was the Shadow Workspace before and these unsaved things that only exist in memory that you still get linter errors for, and you can code in. And then when you try to maybe run code, it&#8217;s just like there&#8217;s a small warning that there&#8217;s a lock, and then you kind of will take back the lock from the language server if you&#8217;re trying to do things concurrently or from the Shadow Workspace if you&#8217;re trying to do things concurrently.


## Debugging


**Lex** `[01:09:31]`: That&#8217;s such an exciting future by the way. It&#8217;s a bit of a tangent, but to allow a model to change files, it&#8217;s scary for people but it&#8217;s really cool, to be able to just let the agent do a set of tasks and you come back the next day and kind of observe like it&#8217;s a colleague or something like that.

**Aman** `[01:09:52]`: And I think there may be different versions of runability where, for the simple things where you&#8217;re doing things in the span of a few minutes on behalf of the user as they&#8217;re programming, it makes sense to make something work locally in their machine. I think for the more aggressive things where you&#8217;re making larger changes that take longer periods of time, you&#8217;ll probably want to do this in some sandbox remote environment and that&#8217;s another incredibly tricky problem of how do you exactly reproduce or mostly reproduce to the point of it being effectively equivalent for running code the user&#8217;s environment with this remote sandbox.

**Sualeh** `[01:10:27]`: I&#8217;m curious what kind of agents you want for coding? Do you want them to find bugs? Do you want them to implement new features? What agents do you want?

**Lex** `[01:10:36]`: So by the way, when I think about agents, I don&#8217;t think just about coding. I think so for this particular podcast, there&#8217;s video editing and a lot of&#8230; If you look in Adobe, a lot&#8230; There&#8217;s code behind. It&#8217;s very poorly documented code, but you can interact with Premiere, for example, using code, and basically all the uploading, everything I do on YouTube, everything as you could probably imagine, I do all of that through code and including translation and overdubbing, all of this. So I envision all of those kinds of tasks. So automating many of the tasks that don&#8217;t have to do directly with the editing, so that. Okay, that&#8217;s what I was thinking about. But in terms of coding, I would be fundamentally thinking about bug finding, many levels of kind of bug finding and also bug finding like logical bugs, not logical like spiritual bugs or something. Ones like big directions of implementation, that kind of stuff.

**Sualeh** `[01:11:38]`: Magical [inaudible 01:11:39] and bug finding.

**Aman** `[01:11:40]`: Yeah. I mean, it&#8217;s really interesting that these models are so bad at bug finding when just naively prompted to find a bug. They&#8217;re incredibly poorly calibrated.

**Arvid** `[01:11:51]`: Even the smartest models.

**Aman** `[01:11:52]`: Exactly, even o1.

**Lex** `[01:11:53]`: How do you explain that? Is there a good intuition?

**Aman** `[01:11:58]`: I think these models are really strong reflection of the pre-training distribution, and I do think they generalize as the loss gets lower and lower, but I don&#8217;t think the loss and the scale is quite&#8230; The loss is low enough such that they&#8217;re really fully generalizing on code. The things that we use these things for, the frontier models that they&#8217;re quite good at, are really code generation and question answering. And these things exist in massive quantities in pre-training with all of the code in GitHub on the scale of many, many trillions of tokens and questions and answers on things like stack overflow and maybe GitHub issues.

**** `[01:12:39]`: And so when you try to push one of these things that really don&#8217;t exist very much online, like for example, the Cursor Tab objective of predicting the next edit given the edits done so far, the brittleness kind of shows. And then bug detection is another great example, where there aren&#8217;t really that many examples of actually detecting real bugs and then proposing fixes and the models just kind of really struggle at it. But I think it&#8217;s a question of transferring the model in the same way that you get this fantastic transfer from pre-trained models just on code in general to the Cursor Tab objective. You&#8217;ll see a very, very similar thing with generalized models that are really good at code to bug detection. It just takes a little bit of kind nudging in that direction.

**Sualeh** `[01:13:25]`: Look to be clear, I think they sort of understand code really well. While they&#8217;re being pre-trained, the representation that&#8217;s being built up almost certainly like somewhere in the stream, the model knows that maybe there&#8217;s something sketchy going on. It sort of has some sketchiness but actually eliciting the sketchiness to actually&#8230; Part of it is that humans are really calibrated on which bugs are really important. It&#8217;s not just actually saying there&#8217;s something sketchy. It&#8217;s like it&#8217;s this sketchy trivial, it&#8217;s this sketchy like you&#8217;re going to take the server down.

**** `[01:14:04]`: Part of it is maybe the cultural knowledge of why is a staff engineer is good because they know that three years ago someone wrote a really sketchy piece of code that took the server down and as opposed to maybe you just&#8230; This thing is an experiment. So a few bugs are fine, you&#8217;re just trying to experiment and get the feel of the thing. And so if the model gets really annoying when you&#8217;re writing an experiment, that&#8217;s really bad, but if you&#8217;re writing something for super production, you&#8217;re writing a database. You&#8217;re writing code in Postgres or Linux or whatever. You&#8217;re Linus Torvalds. It&#8217;s sort of unacceptable to have even an edge case and just having the calibration of how paranoid is the user and like-

**Aman** `[01:14:51]`: But even then if you&#8217;re putting in a maximum paranoia, it still just doesn&#8217;t quite get it.

**Sualeh** `[01:14:57]`: Yeah, yeah. Yeah.


## Dangerous code


**Lex** `[01:14:58]`: I mean, but this is hard for humans too to understand which line of code is important, which is not. I think one of your principles on a website says if a code can do a lot of damage, one should add a comment that say, &#8220;This line of code is dangerous.&#8221;

**Arvid** `[01:15:17]`: And all caps, repeated 10 times.

**Lex** `[01:15:20]`: No, you say for every single line of code inside the function you have to&#8230; And that&#8217;s quite profound, that says something about human beings because the engineers move on, even the same person might just forget how it can sink the Titanic a single function. You might not intuit that quite clearly by looking at the single piece of code.

**Arvid** `[01:15:42]`: Yeah. And I think that one is partially also for today&#8217;s AI models where if you actually write dangerous, dangerous, dangerous in every single line, the models will pay more attention to that and will be more likely to find bugs in that region.

**Lex** `[01:16:00]`: That&#8217;s actually just straight up a really good practice of labeling code of how much damages can do.

**Arvid** `[01:16:08]`: Yeah. I mean, it&#8217;s controversial. Some people think it&#8217;s ugly. Sualeh does not like it.

**Sualeh** `[01:16:14]`: Well, I think it&#8217;s&#8230; In fact, I actually think this is one of the things I learned from Arvid is sort of aesthetically I don&#8217;t like it, but I think there&#8217;s certainly something where it&#8217;s useful for the models and humans just forget a lot, and it&#8217;s really easy to make a small mistake and cause&#8230; Just bring down the server. Of course, we test a lot and whatever, but there&#8217;s always these things that you have to be very careful.

**Aman** `[01:16:42]`: Yeah, like with just normal docstrings, I think people will often just skim it when making a change and think, &#8220;Oh, I know how to do this,&#8221; and you really need to point it out to them so that doesn&#8217;t slip through.

**Lex** `[01:16:55]`: Yeah. You have to be reminded that you could do a lot of damage that&#8217;s like we don&#8217;t really think about that. You think about, &#8220;Okay, how do I figure out how this works so I can improve it?&#8221; You don&#8217;t think about the other direction that it could-

**Arvid** `[01:17:09]`: Until we have formal verification for everything, then you can do whatever you want and you know for certain that you have not introduced a bug if the proof pass.

**Aman** `[01:17:18]`: Well, concretely, what do you think that future would look like?

**Arvid** `[01:17:22]`: I think people will just not write to tests anymore, and the model will suggest&#8230; You write a function, the model will suggest a spec, and you review the spec. And in the meantime, smart reasoning model computes a proof that the implementation follows the spec, and I think that happens for most functions.

**Michael** `[01:17:44]`: Do you think this gets at a little bit some of the stuff you were talking about earlier with the difficulty of specifying intent for what you want with software, where sometimes it might be because the intent is really hard to specify, it&#8217;s also then going to be really hard to prove that it&#8217;s actually matching whatever your intent is?

**Arvid** `[01:17:58]`: You think that spec is hard to generate?

**Michael** `[01:18:01]`: Yeah, or just for a given spec, maybe you can&#8230; I think there is a question of, can you actually do the formal verification? Is that possible? I think that there&#8217;s more to dig into there, but then also-

**Arvid** `[01:18:15]`: Even if you have the spec?

**Sualeh** `[01:18:16]`: If you have the spec-

**Michael** `[01:18:19]`: Even if you have the spec, is the spec written in natural language? Or is it-

**Arvid** `[01:18:21]`: No, [inaudible 01:18:21] the spec would be formal.

**Aman** `[01:18:24]`: But how easier would that be [inaudible 01:18:26]?

**Michael** `[01:18:27]`: Okay. So then I think that you care about things that are not going to be easily well specified in the spec language.

**Arvid** `[01:18:30]`: I see, I see.

**Michael** `[01:18:31]`: Would be maybe an argument against formal verification is all you need.

**Aman** `[01:18:36]`: The worry is there&#8217;s this massive document-

**Michael** `[01:18:39]`: [inaudible 01:18:39] replacing something like unit tests, sure.

**Arvid** `[01:18:41]`: Yeah, yeah. I think you can probably also evolve the spec languages to capture some of the things that they don&#8217;t really capture right now. I don&#8217;t know. I think it&#8217;s very exciting.

**Lex** `[01:18:54]`: And you&#8217;re speaking not just about single functions, you&#8217;re speaking about entire code bases.

**Arvid** `[01:19:00]`: I think entire code bases is harder, but that is what I would love to have and I think it should be possible. And because you can even&#8230; There&#8217;s a lot of work recently where you can prove formally verified down to the hardware, so through the&#8230; You formally verify the C code and then you formally verify through the GCC compiler and then through the Verilog down to the hardware. And that&#8217;s incredibly big system, but it actually works. And I think big code bases are sort of similar in that and they&#8217;re like multi-layered system. And if you can decompose it and formally verify each part, then I think it should be possible. I think this specification problem is a real problem, but&#8230;

**Aman** `[01:19:39]`: How do you handle side effects or how do you handle, I guess, external dependencies like calling the Stripe API?

**Sualeh** `[01:19:46]`: Maybe Stripe would write a spec for their API.

**Aman** `[01:19:49]`: But you can&#8217;t do this for everything. Can you do this for everything you use? How do you do it for&#8230; If there&#8217;s a language&#8230; Maybe people will use language models as primitives in the programs they write, and there&#8217;s a dependence on it and how do you now include that?

**Arvid** `[01:20:02]`: I think you might be able to prove that still.

**Aman** `[01:20:05]`: Prove what about language models?

**Arvid** `[01:20:07]`: I think it feels possible that you could actually prove that a language model is aligned for example, or you can prove that it actually gives the right answer.

**Sualeh** `[01:20:20]`: That&#8217;s the dream.

**Lex** `[01:20:21]`: Yeah, that is&#8230; I mean, if it&#8217;s possible. That&#8217;s your I have a dream speech. If it&#8217;s possible, that will certainly help with making sure your code doesn&#8217;t have bugs and making sure AI doesn&#8217;t destroy all human civilization. So the full spectrum of AI safety to just bug finding. So you said the models struggle with bug finding. What&#8217;s the hope?

**Sualeh** `[01:20:44]`: My hope initially is, and I can let Michael chime in too, but it was like it should first help with the stupid bugs. It should query quickly, catch the stupid bugs off by one error is like&#8230; Sometimes you write something in a comment and do the other way. It&#8217;s very common. I do this. I write less than in a comment and I maybe write the greater than or something like that. And the model is like, &#8220;Yeah, you looks sketchy. You sure you want to do that?&#8221; But eventually, it should be able to catch harder bugs too.

**Michael** `[01:21:16]`: Yeah. And I think that it&#8217;s also important to note that this is&#8230; Having good bug, finding models feels necessary to get to the highest reaches of having AI do more and more programming for you, where you&#8217;re going to&#8230; If AI is building more and more of the system for you, you need to not just generate but also verify. And without that, some of the problems that we&#8217;ve talked about before with programming, with these models will just become untenable. So it&#8217;s not just for humans like you write a bug, I write a bug, find the bug for me, but it&#8217;s also being able to verify the AI&#8217;s code and check it is really important.

**Arvid** `[01:21:52]`: Yeah. And then how do you actually do this? We have had a lot of contentious dinner discussions of how do you actually train a bug model, but one very popular idea is it&#8217;s kind of potentially easy to introduce a bug than actually finding the bug. And so you can train a model to introduce bugs in existing code and then you can train a reverse bug model then that can find bugs using this synthetic data. So that&#8217;s one example, but there are lots of ideas for how to [inaudible 01:22:22].

**Michael** `[01:22:23]`: You can also do a bunch of work not even at the model level of taking the biggest models and then maybe giving them access to a lot of information that&#8217;s not just the code. It&#8217;s kind of a hard problem to stare at a file and be like, &#8220;Where&#8217;s the bug?&#8221; And that&#8217;s hard for humans often, right? And so often you have to run the code and being able to see things like traces and step through a debugger, there&#8217;s another whole other direction where it tends toward that.

**** `[01:22:46]`: It could also be that there are two different product form factors here. It could be that you have a really specialty model that&#8217;s quite fast that&#8217;s running in the background and trying to spot bugs. And it might be that sometimes sort of to Arvid&#8217;s earlier example about some nefarious input box bug. It might be that sometimes you want to like&#8230; You know there&#8217;s a bug, you&#8217;re not just checking hypothesis free, you&#8217;re like, &#8220;This is a problem, I really want to solve it,&#8221; and you zap that with tons and tons and tons of compute, and you&#8217;re willing to put in $50 to solve that bug or something even more.

**Lex** `[01:23:12]`: Have you thought about integrating money into this whole thing? I would pay probably a large amount of money if you found a bug or even generated code that I really appreciated. I had a moment a few days ago when I started using Cursor where it generated perfect three functions for interacting with the YouTube API to update captions for localization in different languages. The API documentation is not very good and the code across, if I&#8230; I googled it for a while. I couldn&#8217;t find exactly, there&#8217;s a lot of confusing information, and Cursor generated perfectly.

**** `[01:23:53]`: I just sit back, I read the code, I was like, &#8220;This is correct. I tested it, it&#8217;s correct.&#8221; I was like, &#8220;I want to tip.&#8221; I want a button that goes, &#8220;Here&#8217;s $5.&#8221; One that&#8217;s really good just to support the company and support what the interface is. And the other is that probably sends a strong signal like good job. So there&#8217;s this much stronger signal than just accepting the code. You just actually send a strong good job. That and for bug finding, obviously, there&#8217;s a lot of people that would pay a huge amount of money for a bug bounty thing, right? You guys think about that?

**Arvid** `[01:24:33]`: Yeah, it&#8217;s a controversial idea inside the company. I think it sort of depends on how much you believe in humanity almost. I think it would be really cool if you spend nothing to try to find a bug. And if it doesn&#8217;t find a bug, you spend $0. And then if it does find a bug and you click accept, then it also shows in parentheses like $1. And so you spend $1 to accept the bug. And then of course, there&#8217;s a worry like okay, &#8220;We spent a lot of computation, maybe people will just copy paste.&#8221; I think that&#8217;s a worry. Then there is also the worry that introducing money into the product makes it&#8230; It doesn&#8217;t feel as fun anymore. You have to think about money. And all you want to think about is the code, and so maybe it actually makes more sense to separate it out, and you pay some fee every month, and then you get all of these things for free.

**Lex** `[01:25:29]`: But there could be a tipping component which is not like it cost this-

**Arvid** `[01:25:32]`: Yes, but it still has that dollar symbol. I think it&#8217;s fine, but I also see the point where maybe you don&#8217;t want to introduce it.

**Aman** `[01:25:40]`: Yeah, I was going to say the moment that feels like people do this is when they share it. When they have this fantastic example, they just share it with their friends.

**Michael** `[01:25:46]`: There is also a potential world where there&#8217;s a technical solution to this like honor system problem too, where if we can get to a place where we understand the output of the system more, I mean, to the stuff we were talking about with error checking with the LSP and then also running the code. But if you could get to a place where you could actually somehow verify, &#8220;Oh, I have fixed the bug,&#8221; maybe then the bounty system doesn&#8217;t need to rely on the honor system too.


## Branching file systems


**Lex** `[01:26:09]`: How much interaction is there between the terminal and the code? How much information is gained from if you run the code in the terminal? Can you do a loop where it runs the code and suggests how to change the code? If the code and runtime gets an error? Is right now there&#8217;s separate worlds completely? I know you can do control K inside the terminal to help you write the code.

**Aman** `[01:26:35]`: You can use terminal context as well inside of check command K kind of everything. We don&#8217;t have the looping part yet, so we suspect something like this could make a lot of sense. There&#8217;s a question of whether it happens in the foreground too or if it happens in the background like what we&#8217;ve been discussing.

**Lex** `[01:26:52]`: Sure. The background&#8217;s pretty cool. I could be running the code in different ways. Plus there&#8217;s a database side to this, which how do you protect it from not modifying the database, but okay.

**Sualeh** `[01:27:03]`: I mean, there&#8217;s certainly cool solutions there. There&#8217;s this new API that is being developed for&#8230; It&#8217;s not in AWS, but it certainly&#8230; I think it&#8217;s in PlanetScale. I don&#8217;t know if PlanetScale was the first one to you add it. It&#8217;s this ability sort of add branches to a database, which is like if you&#8217;re working on a feature and you want to test against the broad database, but you don&#8217;t actually want to test against the broad database, you could sort of add a branch to the database. And the way they do that is they add a branch to the write-ahead log. And there&#8217;s obviously a lot of technical complexity in doing it correctly. I guess database companies need new things to do. They have good databases now. And I think turbopuffer, which is one of the databases we use, is going to add maybe branching to the write-ahead log. So maybe the AI agents will use branching, they&#8217;ll test against some branch, and it&#8217;s sort of going to be a requirement for the database to support branching or something.

**Aman** `[01:28:10]`: It would be really interesting if you could branch a file system, right?

**Sualeh** `[01:28:13]`: Yeah. I feel like everything needs branching. It&#8217;s like-

**Aman** `[01:28:13]`: Yeah.

**Lex** `[01:28:17]`: Yeah. The problem with the multiverse, right? If you branch on everything that&#8217;s like a lot.

**Sualeh** `[01:28:24]`: There&#8217;s obviously these super clever algorithms to make sure that you don&#8217;t actually use a lot of space or CPU or whatever.

**Lex** `[01:28:32]`: Okay. This is a good place to ask about infrastructure. So you guys mostly use AWS, what are some interesting details? What are some interesting challenges? Why&#8217;d you choose AWS? Why is AWS still winning? Hashtag.

**Arvid** `[01:28:45]`: AWS is just really, really good. It is really good. Whenever you use an AWS product, you just know that it&#8217;s going to work. It might be absolute hell to go through the steps to set it up.

**Lex** `[01:29:02]`: Why is the interface so horrible?

**Sualeh** `[01:29:04]`: Because it&#8217;s-

**Arvid** `[01:29:05]`: It&#8217;s just so good. It doesn&#8217;t need to-

**Lex** `[01:29:06]`: It&#8217;s the nature of winning.

**Sualeh** `[01:29:09]`: I think it&#8217;s exactly. It&#8217;s just nature they&#8217;re winning.

**Arvid** `[01:29:11]`: Yeah, yeah. But AWS we can always trust, it will always work. And if there is a problem, it&#8217;s probably your problem. Yeah.


## Scaling challenges

<figure>
  <img src="assets/studio-2.jpg" alt="Lex Fridman Podcast #447 · 深度对谈演播室实景（Michael Truell / Sualeh Asif / Arvid Lunnemark）">
  <figcaption>现场实景：<strong>Lex Fridman Podcast #447 · 深度对谈演播室实景（Michael Truell / Sualeh Asif / Arvid Lunnemark）</strong></figcaption>
</figure>



**Lex** `[01:29:20]`: Okay. Is there some interesting challenges to&#8230; You guys are pretty new startup to scaling, to so many people and-

**Michael** `[01:29:29]`: Yeah, I think that it has been an interesting journey adding each extra zero to the request per second. You run into all of these with the general components you&#8217;re using for caching and databases, run into issues as you make things bigger and bigger, and now we&#8217;re at the scale where we get into overflows on our tables and things like that. And then also there have been some custom systems that we&#8217;ve built. For instance, our retrieval system for computing, a semantic index of your code base and answering questions about a code base that have, continually, I feel like been one of the trickier things to scale.

**Michael** `[01:30:00]`: &#8230; that have continually, I feel like, been one of the trickier things to scale.

**Sualeh** `[01:30:04]`: I have a few friends who are super senior engineers and one of their lines is, it&#8217;s very hard to predict where systems will break when you scale them. You can try to predict in advance, but there&#8217;s always something weird that&#8217;s going to happen when you add these extras here. You thought through everything, which you didn&#8217;t actually think through everything. But I think for that particular system, we&#8217;ve&#8230; So for concrete details, the thing we do is obviously we upload when&#8230; We chunk up all of your code, and then we send up the code for embedding and we embed the code. And then we store the embeddings in a database, but we don&#8217;t actually store any of the code. And then there&#8217;s reasons around making sure that we don&#8217;t introduce client bugs because we&#8217;re very, very paranoid about client bugs. We store much of the details on the server. Everything is encrypted.

**** `[01:31:08]`: So one of the technical challenges is always making sure that the local index, the local code base state is the same as the state that is on the server. The way, technically, we ended up doing that is, for every single file you can keep this hash, and then for every folder you can keep a hash, which is the hash of all of its children. You can recursively do that until the top. Why do something complicated? One thing you could do is you could keep a hash for every file and every minute, you could try to download the hashes that are on the server, figure out what are the files that don&#8217;t exist on the server. Maybe you just created a new file, maybe you just deleted a file, maybe you checked out a new branch, and try to reconcile the state between the client and the server.

**** `[01:31:57]`: But that introduces absolutely ginormous network overhead both on the client side. Nobody really wants us to hammer their WiFi all the time if you&#8217;re using Cursor. But also, it would introduce ginormous overhead on the database. It would be reading these tens of terabytes database, approaching 20 terabytes or something data base every second. That&#8217;s just crazy. You definitely don&#8217;t want to do that. So what you do, you just try to reconcile the single hash, which is at the root of the project. And then if something mismatches, then you go, you find where all the things disagree. Maybe you look at the children and see if the hashes match. If the hashes don&#8217;t match, go look at their children and so on. But you only do that in the scenario where things don&#8217;t match. For most people, most of the time, the hashes match.

**Lex** `[01:32:50]`: So it&#8217;s like a hierarchical reconciliation-

**Sualeh** `[01:32:53]`: Yeah.

**Lex** `[01:32:53]`: &#8230; of hashes-

**Sualeh** `[01:32:53]`: Something like that.

**Aman** `[01:32:54]`: Yeah, it&#8217;s called a Merkle tree.

**Lex** `[01:32:56]`: Yeah, Merkle. Yeah. Yeah, this is cool to see that you have to think through all these problems.

**Sualeh** `[01:33:03]`: The reason it&#8217;s gotten hard is just because the number of people using it and some of your customers have really, really large code bases to the point where&#8230; We originally reordered dark code base, which is big, but it&#8217;s just not the size of some company that&#8217;s been there for 20 years and has a ginormous number of files and you want to scale that across programmers. There&#8217;s all these details where building the simple thing is easy, but scaling it to a lot of people, a lot of companies is obviously a difficult problem, which is independent of, actually&#8230; so that there&#8217;s part of this scaling. Our current solution is also coming up with new ideas that, obviously, we&#8217;re working on, but then scaling all of that in the last few weeks, months.

**Aman** `[01:33:48]`: Yeah. There are a lot of clever things, additional things that go into this indexing system. For example, the bottleneck in terms of costs is not soaring things in the vector database or the database. It&#8217;s actually embedding the code. You don&#8217;t want to re-embed the code base for every single person in a company that is using the same exact code except for maybe they&#8217;re a different branch with a few different files or they&#8217;ve made a few local changes. Because again, embeddings are the bottleneck, you can do this one clever trick and not have to worry about the complexity of dealing with branches and the other databases where you just have some cash on the actual vectors computed from the hash of a given chunk. So this means that when the nth person at a company goes and embed their code base, it&#8217;s really, really fast. You do all this without actually storing any code on our servers at all. No code data is stored. We just store the vectors in the vector database and the vector cache.

**Lex** `[01:34:45]`: What&#8217;s the biggest gains at this time you get from indexing the code base? Just out of curiosity, what benefit do users have? It seems like longer term, there&#8217;ll be more and more benefit, but in the short term, just asking questions of the code base, what&#8217;s the usefulness of that?

**Arvid** `[01:35:06]`: I think the most obvious one is just, you want to find out where something is happening in your large code base, and you have a fuzzy memory of, &#8220;Okay, I want to find the place where we do X,&#8221; but you don&#8217;t exactly know what to search for in a normal text search. So you ask a chat, you hit command enter to ask with the code base chat. And then very often, it finds the right place that you were thinking of.

**Aman** `[01:35:33]`: Like you mentioned, in the future, I think there&#8217;s only going to get more and more powerful, where we&#8217;re working a lot on improving the quality of our retrieval. I think the ceiling for that is really, really much higher than people give the credit for.

**Lex** `[01:35:46]`: One question that&#8217;s good to ask here, have you considered and why haven&#8217;t you much done local stuff to where you can do the&#8230; It seems like everything was just discussed as exceptionally difficult to do. To go to the cloud, you have to think about all these things with the caching and the large code base where a large number of programmers are using the same code base. You have to figure out the puzzle of that. A lot of it, most software just does this heavy computational stuff locally. So have you considered doing embeddings locally?

**Arvid** `[01:36:18]`: Yeah, we thought about it, and I think it would be cool to do it locally. I think it&#8217;s just really hard. One thing to keep in mind is that some of our users use the latest MacBook Pro, but most of our users, more than 80% of our users are in Windows machines, which many of them are not very powerful. So local models really only works on the latest computers, and it&#8217;s also a big overhead to build that in. So even if we would like to do that, it&#8217;s currently not something that we are able to focus on. I think there are some people that do that, and I think that&#8217;s great, but especially as models get bigger and bigger and you want to do fancier things with bigger models, it becomes even harder to do it locally.

**Sualeh** `[01:37:07]`: Yeah. It&#8217;s not a problem of weaker computers. It&#8217;s just that for example, if you&#8217;re some big company, you have big company code base. It&#8217;s just really hard to process big company code base even on the beefiest MacBook Pros. It&#8217;s not even a matter of if you&#8217;re just a student or something. I think if you&#8217;re the best programmer at a big company, you&#8217;re still going to have a horrible experience. If you do everything locally where you could do it and scrape by, but again, it wouldn&#8217;t be fun anymore.

**Aman** `[01:37:40]`: Yeah. Like at approximate nearest neighbors and this massive code base is going to just eat up your memory and your CPU, and it&#8217;s based off of that. That&#8217;s just that. Let&#8217;s talk about also the modeling side where, as Arvid said, there are these massive headwinds against local models where one, things that seem to move towards MOEs, which one benefit is maybe their more memory bandwidth bound, which plays in favor of local versus using GPUs or using Nvidia GPUs. But the downside is, these models are just bigger in total, and they&#8217;re going to need to fit, often not even on a single node but multiple nodes. There&#8217;s no way that&#8217;s going to fit inside of even really good MacBooks. I think especially for coding, it&#8217;s not a question as much of, does it clear some bar of the model&#8217;s good enough to do these things and then we&#8217;re satisfied? Which may be the case for other problems and maybe where local models shine, but people are always going to want the best, the most intelligent, the most capable things, and that&#8217;s going to be really, really hard to run for almost all people, locally.

**Sualeh** `[01:38:51]`: Don&#8217;t you want the most capable model? You want [inaudible 01:38:55] too?

**Aman** `[01:38:56]`: And also o1-

**Lex** `[01:38:58]`: I like how you&#8217;re pitching me.

**Aman** `[01:39:00]`: o1 is another-

**Lex** `[01:39:00]`: Would you be satisfied with an inferior model? Listen, yes, I&#8217;m one of those, but there&#8217;s some people that like to do stuff locally, especially like&#8230; Really, there&#8217;s a whole obviously open source movement that resists. It&#8217;s good that they exist actually because you want to resist the power centers that are growing our-

**Arvid** `[01:39:20]`: There&#8217;s actually an alternative to local models that I am particularly fond of. I think it&#8217;s still very much in the research stage, but you could imagine to do homomorphic encryption for language model inference. So you encrypt your input on your local machine, then you send that up, and then the server can use loss of computation. They can run models that you cannot run locally on this encrypted data, but they cannot see what the data is, and then they send back the answer and you decrypt the answer and only you can see the answer. So I think that&#8217;s still very much research and all of it is about trying to make the overhead lower because right now, the overhead is really big, but if you can make that happen, I think that would be really, really cool, and I think it would be really, really impactful because I think one thing that&#8217;s actually worrisome is that, as these models get better and better, they&#8217;re going to become more and more economically useful.

**** `[01:40:18]`: So more and more of the world&#8217;s information and data will flow through one or two centralized actors. And then there are worries about, there can be traditional hacker attempts, but it also creates this scary part where if all of the world&#8217;s information is flowing through one node in plaintext, you can have surveillance in very bad ways. Sometimes that will happen for&#8230; Initially, will be good reasons. People will want to try to protect against bad actors using AI models in bad ways, and then you will add in some surveillance code. And then someone else will come in and you&#8217;re on a slippery slope, and then you start doing bad things with a lot of the world&#8217;s data. So I am very hopeful that we can solve homomorphic encryption for-

**Lex** `[01:41:11]`: Yeah, and-

**Arvid** `[01:41:12]`: &#8230; language model inference.

**Lex** `[01:41:12]`: &#8230; doing privacy, preserving machine learning. But I would say, that&#8217;s the challenge we have with all software these days. It&#8217;s like there&#8217;s so many features that can be provided from the cloud and all us increasingly rely on it and make our life awesome. But there&#8217;s downsides, and that&#8217;s why you rely on really good security to protect from basic attacks. But there&#8217;s also only a small set of companies that are controlling that data, and they obviously have leverage and they could be infiltrated in all kinds of ways. That&#8217;s the world we live in. So it&#8217;s-

**Sualeh** `[01:41:43]`: Yeah, the thing I&#8217;m just actually quite worried about is the world where&#8230; Anthropic has this responsible scaling policy where we&#8217;re the low ASLs, which is the Anthropic security level or whatever of the models. But as we get to ASL-3, ASL-4, whatever models which are very powerful&#8230; But for mostly reasonable security reasons, you would want to monitor all the prompts. But I think that&#8217;s reasonable and understandable where everyone is coming from. But man, it&#8217;d be really horrible if all the world&#8217;s information is monitored that heavily, it&#8217;s way too centralized. It&#8217;s like this really fine line you&#8217;re walking where on the one side, you don&#8217;t want the models to go rogue. On the other side, humans like&#8230; I don&#8217;t know if I trust all the world&#8217;s information to pass through three model providers.

**Aman** `[01:42:44]`: Why do you think it&#8217;s different than cloud providers?

**Arvid** `[01:42:47]`: Because I think a lot of this data would never have gone to the cloud providers in the first place where this is often&#8230; You want to give more data to the AI models, you want to give personal data that you would never have put online in the first place to these companies or to these models. It also centralizes control where right now, for cloud, you can often use your own encryption keys, and AWS can&#8217;t really do much. But here, it&#8217;s just centralized actors that see the exact plain text of everything.


## Context


**Lex** `[01:43:31]`: Yeah. On the topic of a context, that&#8217;s actually been a friction for me. When I&#8217;m writing code in Python, there&#8217;s a bunch of stuff imported. You could probably intuit the kind of stuff I would like to include in the context. How hard is it to auto figure out the context?

**Michael** `[01:43:51]`: It&#8217;s tricky. I think we can do a lot better at computing the context automatically in the future. One thing that&#8217;s important to note is, there are trade-offs with including automatic context. So the more context you include for these models, first of all, the slower they are and the more expensive those requests are, which means you can then do less model calls and do less fancy stuff in the background. Also, for a lot of these models, they get confused if you have a lot of information in the prompt. So the bar for accuracy and for relevance of the context you include should be quite high. Already, we do some automatic context in some places within the product. It&#8217;s definitely something we want to get a lot better at. I think that there are a lot of cool ideas to try there, both on the learning better retrieval systems, like better embedding models, better rerankers.

**** `[01:44:48]`: I think that there are also cool academic ideas, stuff we&#8217;ve tried out internally, but also the field is grappling with writ large about, can you get language models to a place where you can actually just have the model itself understand a new corpus of information? The most popular talked about version of this is can you make the context windows infinite? Then if you make the context windows infinite, can you make the model actually pay attention to the infinite context? And then after you can make it pay attention to the infinite context to make it somewhat feasible to actually do it, can you then do caching for that infinite context? You don&#8217;t have to recompute that all the time. But there are other cool ideas that are being tried, that are a little bit more analogous to fine-tuning of actually learning this information in the weights of the model. It might be that you actually get a qualitative lead different type of understanding if you do it more at the weight level than if you do it at the in-context learning level.

**** `[01:45:37]`: I think the jury&#8217;s still a little bit out on how this is all going to work in the end? But in the interim, us as a company, we are really excited about better retrieval systems and picking the parts of the code base that are most relevant to what you&#8217;re doing, and we could do that a lot better.

**Aman** `[01:45:52]`: One interesting proof of concept for the learning this knowledge directly in the weights is with VS Code. So we&#8217;re in a VS Code fork and VS Code. The code is all public. So these models in pre-training have seen all the code. They&#8217;ve probably also seen questions and answers about it. And then they&#8217;ve been fine-tuned and RLHFed to be able to answer questions about code in general. So when you ask it a question about VS Code, sometimes it&#8217;ll hallucinate, but sometimes it actually does a pretty good job at answering the question. I think this is just by&#8230; It happens to be okay, but what if you could actually specifically train or post-train a model such that it really was built to understand this code base?

**** `[01:46:38]`: It&#8217;s an open research question, one that we&#8217;re quite interested in. And then there&#8217;s also uncertainty of, do you want the model to be the thing that end-to-end is doing everything, i.e. it&#8217;s doing the retrieval in its internals and then answering a question, creating the code, or do you want to separate the retrieval from the frontier model, where maybe you&#8217;ll get some really capable models that are much better than the best open source ones in a handful of months? And then you&#8217;ll want to separately train a really good open source model to be the retriever, to be the thing that feeds in the context to these larger models.

**Lex** `[01:47:14]`: Can you speak a little more to post-training a model to understand the code base? What do you mean by that? Is this a synthetic data direction? Is this-

**Aman** `[01:47:23]`: Yeah, there are many possible ways you could try doing it. There&#8217;s certainly no shortage of ideas. It&#8217;s just a question of going in and trying all of them and being empirical about which one works best. One very naive thing is to try to replicate what&#8217;s done with VS Code and these frontier models. So let&#8217;s continue pre-training. Some kind of continued pre-training that includes general code data but also throws in of the data of some particular repository that you care about. And then in post-training, meaning in&#8230; Let&#8217;s just start with instruction fine-tuning. You have a normal instruction fine-tuning data set about code. Then you throw in a lot of questions about code in that repository.

**** `[01:48:07]`: So you could either get ground truth ones, which might be difficult or you could do what you hinted at or suggested using synthetic data, i.e. having the model ask questions about various recent pieces of the code. So you take the pieces of the code, then prompt the model or have a model propose a question for that piece of code, and then add those as instruction fine-tuning data points. And then in theory, this might unlock the model&#8217;s ability to answer questions about that code base.


## OpenAI o1


**Lex** `[01:48:39]`: Let me ask you about OpenAI o1. What do you think is the role of that kind of test time compute system in programming?

**Aman** `[01:48:47]`: I think test time compute is really, really interesting. So there&#8217;s been the pre-training regime which will, as you scale up the amount of data and the size of your model, get you better and better performance both on loss and then on downstream benchmarks and just general performance. So we use it for coding or other tasks. We&#8217;re starting to hit a bit of a data wall. Meaning, it&#8217;s going to be hard to continue scaling up this regime. So scaling up test time compute is an interesting way, if now increasing the number of inference time flops that we use but still getting&#8230; Yeah, as you increase the number of flops you use inference time getting corresponding improvements in the performance of these models. Traditionally, we just had to literally train a bigger model that always used that many more flops, but now, we could perhaps use the same size model and run it for longer to be able to get an answer at the quality of a much larger model.

**** `[01:49:46]`: So the really interesting thing I like about this is there are some problems that perhaps require 100 trillion parameter model intelligence trained on 100 trillion tokens. But that&#8217;s maybe 1%, maybe 0.1% of all queries. So are you going to spend all of this effort, all of this compute training a model that costs that much and then run it so infrequently? It feels completely wasteful when instead you get the model that can&#8230; You train the model that is capable of doing the 99.9% of queries, then you have a way of inference time running it longer for those few people that really, really want max intelligence.

**Lex** `[01:50:28]`: How do you figure out which problem requires what level of intelligence? Is that possible to dynamically figure out when to use GPT-4, when to use a small model and when you need the o1?

**Aman** `[01:50:44]`: Yeah, that&#8217;s an open research problem, certainly. I don&#8217;t think anyone&#8217;s actually cracked this model routing problem quite well. We have initial implementations of this for something like Cursor Tab, but at the level of going between 4o sonnet to o1, it&#8217;s a bit trickier. There&#8217;s also a question like, what level of intelligence do you need to determine if the thing is too hard for the four level model? Maybe you need the o1 level model. It&#8217;s really unclear.

**Lex** `[01:51:19]`: But you mentioned this. So there&#8217;s a pre-training process then there&#8217;s post-training, and then there&#8217;s test time compute. Is that fair to separate? Where&#8217;s the biggest gains?

**Aman** `[01:51:31]`: Well, it&#8217;s weird because test time compute, there&#8217;s a whole training strategy needed to get test time compute to work. The other really weird thing about this is outside of the big labs and maybe even just OpenAI, no one really knows how it works. There&#8217;ve been some really interesting papers that show hints of what they might be doing. So perhaps they&#8217;re doing something with tree search using process reward models. But yeah, I think the issue is we don&#8217;t quite know exactly what it looks like, so it would be hard to comment on where it fits in. I would put it in post-training, but maybe the compute spent for this kind of&#8230; forgetting test time compute to work for a model is going to dwarf pre-training eventually.

**Lex** `[01:52:18]`: So we don&#8217;t even know if o1 is using just chain of thought or we don&#8217;t know how they&#8217;re using any of these? We don&#8217;t know anything?

**Aman** `[01:52:27]`: It&#8217;s fun to speculate.

**Lex** `[01:52:30]`: If you were to build a competing model, what would you do?

**Aman** `[01:52:35]`: Yeah. So one thing to do would be, I think you probably need to train a process reward model, which is&#8230; So maybe we can get into reward models and outcome reward models versus process reward models. Outcome reward models are the traditional reward models that people are trained for language modeling, and it&#8217;s just looking at the final thing. So if you&#8217;re doing some math problem, let&#8217;s look at that final thing. You&#8217;ve done everything and let&#8217;s assign a grade to it, how likely we think&#8230; What&#8217;s the reward for this outcome? Process reward models instead try to grade the chain of thought. So OpenAI had preliminary paper on this, I think, last summer where they use human labelers to get this pretty large several hundred thousand data set of creating chains of thought. Ultimately, it feels like I haven&#8217;t seen anything interesting in the ways that people use process reward models outside of just using it as a means of affecting how we choose between a bunch of samples.

**** `[01:53:36]`: So what people do in all these papers is they sample a bunch of outputs from the language model, and then use the process reward models to grade all those generations alongside maybe some other heuristics and then use that to choose the best answer. The really interesting thing that people think might work and people want to work is tree search with these process reward models. Because if you really can grade every single step of the chain of thought, then you can branch out and explore multiple paths of this chain of thought and then use these process reward models to evaluate how good is this branch that you&#8217;re taking.

**Lex** `[01:54:14]`: Yeah. When the quality of the branch is somehow strongly correlated with the quality of the outcome at the very end, so you have a good model of knowing which branch to take. So not just in the short term, in the long term?

**Aman** `[01:54:26]`: Yeah. The interesting work that I think has been done is figuring out how to properly train the process&#8230; Or the interesting work that has been open sourced and people I think talk about is how to train the process reward models, maybe in a more automated way. I could be wrong here, could not be mentioning some papers. I haven&#8217;t seen anything super that seems to work really well for using the process reward models creatively to do tree search and code.

**Lex** `[01:54:52]`: This is an AI safety, maybe a bit of a philosophy question. So OpenAI says that they&#8217;re hiding the chain of thought from the user, and they&#8217;ve said that that was a difficult decision to make. Instead of showing the chain of thought, they&#8217;re asking the model to summarize the chain of thought. They&#8217;re also in the background saying they&#8217;re going to monitor the chain of thought to make sure the model is not trying to manipulate the user, which is a fascinating possibility. But anyway, what do you think about hiding the chain of thought?

**Michael** `[01:55:21]`: One consideration for OpenAI, and this is completely speculative, could be that they want to make it hard for people to distill these capabilities out of their model. It might actually be easier if you had access to that hidden chain of thought to replicate the technology, because pretty important data, like seeing the steps that the model took to get to the final results.

**Lex** `[01:55:39]`: So you could probably train on that also?

**Michael** `[01:55:42]`: And there was a mirror situation with this, with some of the large language model providers, and also this is speculation, but some of these APIs used to offer easy access to log probabilities for all the tokens that they&#8217;re generating and also log probabilities over the prompt tokens. And then some of these APIs took those away. Again, complete speculation, but one of the thoughts is that the reason those were taken away is if you have access to log probabilities similar to this hidden chain of thought, that can give you even more information to try and distill these capabilities out of the APIs, out of these biggest models and to models you control. As an asterisk on also the previous discussion about us integrating o1, I think that we&#8217;re still learning how to use this model. So we made o1 available in Cursor because when we got the model, we were really interested in trying it out. I think a lot of programmers are going to be interested in trying it out.

**** `[01:56:40]`: o1 is not part of the default Cursor experience in any way up, and we still haven&#8217;t found a way to yet integrate it into the editor in a way that we reach for every hour, maybe even every day. So I think that the jury&#8217;s still out on how to use the model, and we haven&#8217;t seen examples yet of people releasing things where it seems really clear like, oh, that&#8217;s now the use case. The obvious one to turn to is maybe this can make it easier for you to have these background things running, to have these models and loops, to have these models be agentic. But we&#8217;re still discovering,

**Sualeh** `[01:57:22]`: To be clear, we have ideas. We just need to try and get something incredibly useful before we put it out there.

**Aman** `[01:57:29]`: But it has these significant limitations. Even barring capabilities, it does not stream. That means it&#8217;s really, really painful to use for things where you want to supervise the output. Instead, you&#8217;re just waiting for the wall text to show up. Also, it does feel like the early innings of test time, compute and search where it&#8217;s just a very, very much a v0, and there&#8217;s so many things that don&#8217;t feel quite right. I suspect in parallel to people increasing the amount of pre-training data and the size of the models and pre-training and finding tricks there, you&#8217;ll now have this other thread of getting search to work better and better.

**Lex** `[01:58:13]`: So let me ask you about strawberry tomorrow eyes. So it looks like GitHub Copilot might be integrating o1 in some kind of way, and I think some of the comments are saying, does this mean Cursor is done? I think I saw one comment saying that.

**Arvid** `[01:58:35]`: It&#8217;s a time to shut down Cursor. Yeah.

**Lex** `[01:58:36]`: Time to shut down Cursor.

**Arvid** `[01:58:38]`: [inaudible 01:58:38].

**Lex** `[01:58:39]`: Thank you. So is it time to shut down Cursor?

**Michael** `[01:58:41]`: I think this space is a little bit different from past software spaces over the 2010s, where I think that the ceiling here is really, really, really incredibly high. So I think that the best product in three to four years will just be soon much more useful than the best product today. You can wax poetic about moats this and brand that and this is our advantage, but I think in the end, just if you stop innovating on the product, you will lose. That&#8217;s also great for startups, that&#8217;s great for people trying to enter this market because it means you have an opportunity to win against people who have lots of users already by just building something better. So I think over the next few years, it&#8217;s just about building the best product, building the best system. That both comes down to the modeling engine side of things, and it also comes down to the editing experience.

**Aman** `[01:59:37]`: Yeah, I think most of the additional value from Cursor versus everything else out there is not just integrating the new model fast like o1. It comes from all of the depth that goes into these custom models that you don&#8217;t realize are working for you in every facet of the product, as well as the really thoughtful UX with every single feature.


## Synthetic data


**Lex** `[02:00:01]`: All right. From that profound answer-

**Lex** `[02:00:01]`: All right, from that profound answer, let&#8217;s descend back down to the technical. You mentioned you have a taxonomy of synthetic data.

**Aman** `[02:00:08]`: Oh yeah.

**Lex** `[02:00:09]`: Can you please explain?

**Aman** `[02:00:10]`: Yeah, I think there are three main kinds of synthetic data. So what is synthetic data, first? So there&#8217;s normal data, like non-synthetic data, which is just data that&#8217;s naturally created, i.e. usually it&#8217;ll be from humans having done things. So from some human process you get this data. Synthetic data, the first one would be distillation. So having a language model, output tokens or probability distributions over tokens, and then you can train some less capable model on this.

**** `[02:00:45]`: This approach is not going to get you a more capable model than the original one that has produced the tokens, but it&#8217;s really useful for if there&#8217;s some capability you want to elicit from some really expensive high-latency model. You can then distill that down into some smaller task-specific model.

**** `[02:01:04]`: The second kind is when one direction of the problem is easier than the reverse. So a great example of this is bug detection, like we mentioned earlier, where it&#8217;s a lot easier to introduce reasonable-looking bugs than it is to actually detect them. And this is probably the case for humans too. And so what you can do, is you can get a model that&#8217;s not trained in that much data, that&#8217;s not that smart, to introduce a bunch of bugs and code. And then you can use that to then train&#8230; Use the synthetic data to train a model that can be really good at detecting bugs.

**** `[02:01:42]`: The last category I think is, I guess the main one that it feels like the big labs are doing for synthetic data, which is producing text with language models that can then be verified easily. So extreme example of this is if you have a verification system that can detect if language is Shakespeare level, and then you have a bunch of monkeys typing and typewriters. You can eventually get enough training data to train a Shakespeare-level language model.

**** `[02:02:12]`: And I mean this is very much the case for math where verification is actually really, really easy for formal languages. And then what you can do, is you can have an okay model, generate a ton of rollouts, and then choose the ones that you know have actually proved the ground truth theorems, and train that further.

**** `[02:02:34]`: There&#8217;s similar things you can do for code with lead code like problems, where if you have some set of tests that you know correspond to if something passes these tests, it actually solved problem. You could do the same thing where you verify that it&#8217;s passed the test and then train the model in the outputs that have passed the tests.

**** `[02:02:51]`: I think it&#8217;s going to be a little tricky getting this to work in all domains, or just in general. Having the perfect verifier feels really, really hard to do with just open-ended miscellaneous tasks. You give the model or more long horizon tasks, even in coding.

**Lex** `[02:03:09]`: That&#8217;s because you&#8217;re not as optimistic as Arvid. But yeah, so yeah, that third category requires having a verifier.

**Aman** `[02:03:17]`: Verification, it feels like it&#8217;s best when you know for a fact that it&#8217;s correct. And then it wouldn&#8217;t be like using a language model to verify. It would be using tests or formal systems.

**Michael** `[02:03:28]`: Or running the thing too. Doing the human form of verification, where you just do manual quality control.

**Aman** `[02:03:34]`: Yeah.

**Michael** `[02:03:34]`: But the language model version of that, where it&#8217;s running the thing and it actually understands the output.

**Aman** `[02:03:39]`: Yeah. No, that&#8217;s-

**Michael** `[02:03:41]`: I&#8217;m sure it&#8217;s somewhere in between.

**Aman** `[02:03:41]`: Yeah. I think that&#8217;s the category that is most likely to result in massive gains.


## RLHF vs RLAIF


**Lex** `[02:03:48]`: What about RL with feedback side RLHF versus RLAIF? What&#8217;s the role of that in getting better performance on the models?

**Aman** `[02:04:00]`: Yeah. So RLHF is when the reward model you use is trained from some labels you&#8217;ve collected from humans giving feedback. I think this works if you have the ability to get a ton of human feedback for this kind of task that you care about.

**** `[02:04:21]`: RLAIF is interesting because you&#8217;re depending on&#8230; This is actually, it&#8217;s depending on the constraint that verification is actually a decent bit easier than generation. Because it feels like, okay, what are you doing? Are you using this language model to look at the language model outputs and then prove the language model? But no, it actually may work if the language model has a much easier time verifying some solution than it does generating it. Then you actually could perhaps get this kind of recursive loop. But I don&#8217;t think it&#8217;s going to look exactly like that.

**** `[02:04:56]`: The other thing you could do, that we kind of do, is a little bit of a mix of RLAIF and RLHF, where usually the model is actually quite correct and this is the case of precursor tap picking between two possible generations of what is the better one. And then it just needs a little bit of human nudging with only on the order 50, 100 examples to align that prior the model has with exactly with what you want.

**** `[02:05:29]`: It looks different than I think normal RLHF where you&#8217;re usually training these reward models in tons of examples.


## Fields Medal for AI


**Lex** `[02:05:35]`: What&#8217;s your intuition when you compare generation and verification or generation and ranking? Is ranking way easier than generation?

**Aman** `[02:05:45]`: My intuition would just say, yeah, it should be. This is going back to&#8230; Like, if you believe P does not equal NP, then there&#8217;s this massive class of problems that are much, much easier to verify given proof, than actually proving it.

**Lex** `[02:06:03]`: I wonder if the same thing will prove P not equal to NP or P equal to NP.

**Arvid** `[02:06:10]`: That would be really cool.

**Lex** `[02:06:11]`: That&#8217;d be a whatever Field&#8217;s Medal by AI. Who gets the credit? Another the open philosophical question.

**Michael** `[02:06:19]`: Whoever prompted it.

**Sualeh** `[02:06:24]`: I&#8217;m actually surprisingly curious what a good bet for one AI will get the Field&#8217;s Medal will be. I actually don&#8217;t have-

**Michael** `[02:06:31]`: Isn&#8217;t this Aman&#8217;s specialty?

**Sualeh** `[02:06:33]`: I don&#8217;t know what Aman&#8217;s bet here is.

**Lex** `[02:06:35]`: Oh, sorry, Nobel Prize or Field&#8217;s Medal first?

**Sualeh** `[02:06:37]`: Field&#8217;s Medal-

**Aman** `[02:06:38]`: Oh, Field&#8217;s Medal level?

**Arvid** `[02:06:39]`: Field&#8217;s Medal comes first, I think.

**Sualeh** `[02:06:41]`: [inaudible 02:06:41].

**Lex** `[02:06:41]`: Field&#8217;s Medal comes first. Well, you would say that, of course.

**Arvid** `[02:06:44]`: But it&#8217;s also this isolated system you verify and&#8230;

**Lex** `[02:06:47]`: Sure.

**Sualeh** `[02:06:48]`: I don&#8217;t even know if I-

**Arvid** `[02:06:49]`: You don&#8217;t need to do [inaudible 02:06:50].

**Aman** `[02:06:50]`: I feel like I have much more to do there. It felt like the path to get to IMO was a little bit more clear. Because it already could get a few IMO problems and there was a bunch of low-hanging fruit, given the literature at the time, of what tactics people could take. I think I&#8217;m, one, much less versed in the space of theorem proving now. And two, less intuition about how close we are to solving these really, really hard open problems.

**Lex** `[02:07:15]`: So you think you&#8217;ll be Field&#8217;s Medal first? It won&#8217;t be in physics or in-

**Sualeh** `[02:07:20]`: Oh, 100%. I think that&#8217;s probably more likely. It is probably much more likely that it&#8217;ll get in. Yeah, yeah, yeah. Well I think it both to&#8230; I don&#8217;t know, BSD, which is a Birch and Swinnerton-Dyer conjecture, or [inaudible 02:07:33] iPods, or any one of these hard math problems are just actually really hard. It&#8217;s sort of unclear what the path to get even a solution looks like. We don&#8217;t even know what a path looks like, let alone [inaudible 02:07:47].

**Arvid** `[02:07:47]`: And you don&#8217;t buy the idea this is just like an isolated system and you can actually have a good reward system, and it feels like it&#8217;s easier to train for that.

**Aman** `[02:07:56]`: I think we might get Field&#8217;s Medal before AGI.

**Sualeh** `[02:07:59]`: I mean, I&#8217;d be very happy. I&#8217;d be very happy. But I don&#8217;t know if I&#8230; I think 2028, 2030.

**Lex** `[02:07:59]`: For Field&#8217;s Medal?

**Sualeh** `[02:08:09]`: Field&#8217;s Medal.

**Lex** `[02:08:11]`: All right. It feels like forever from now, given how fast things have been going.


## Scaling laws


**** `[02:08:17]`: Speaking of how fast things have been going, let&#8217;s talk about scaling laws. So for people who don&#8217;t know, maybe it&#8217;s good to talk about this whole idea of scaling laws. What are they, where&#8217;d you think stand, and where do you think things are going?

**Aman** `[02:08:34]`: I think it was interesting. The original scaling laws paper by open AI was slightly wrong. Because I think of some issues they did with learning right schedules. And then Chinchilla showed a more correct version. And then from then people have again deviated from doing the compute optimal thing. Because people start now optimizing more so for making the thing work really well given an inference budget.

**** `[02:08:59]`: And I think there are a lot more dimensions to these curves than what we originally used, of just compute number of parameters and data. Like inference compute is the obvious one. I think context length is another obvious one. So let&#8217;s say you care about the two things of inference compute and then context window, maybe the thing you want to train, is some kind of SSM. Because they&#8217;re much, much cheaper and faster at super, super long context. And even if, maybe it was 10 X more scaling properties during training, meaning you spend 10 X more compute to train the thing to get the same level of capabilities, it&#8217;s worth it. Because you care most about that inference budget for really long context windows. So it&#8217;ll be interesting to see how people play with all these dimensions.

**Lex** `[02:09:47]`: So yeah, I mean you speak to the multiple dimensions, obviously. The original conception was just looking at the variables of the size of the model as measured by parameters, and the size of the data as measured by the number of tokens, and looking at the ratio of the two.

**Aman** `[02:09:59]`: Yeah.

**Lex** `[02:10:00]`: And it&#8217;s kind of a compelling notion that there is a number, or at least a minimum. And it seems like one was emerging. Do you still believe that there is a kind of bigger is better?

**Aman** `[02:10:15]`: I mean I think bigger is certainly better for just raw performance.

**Sualeh** `[02:10:21]`: And raw intelligence.

**Aman** `[02:10:22]`: And raw intelligence. I think the path that people might take, is&#8230; I&#8217;m particularly bullish on distillation. And how many knobs can you turn to, if we spend a ton, ton of money on training, get the most capable cheap model. Really, really caring as much as you can. Because the naive version of caring as much as you can about inference time compute, is what people have already done with the Llama models. Or just over-training the shit out of 7B models on way, way, way more tokens than is essential optimal.

**** `[02:10:54]`: But if you really care about it, maybe the thing to do is what Gamma did, which is let&#8217;s not just train on tokens, let&#8217;s literally train on minimizing the KL divergence with the distribution of gemma 27B, right? So knowledge distillation there. And you&#8217;re spending the compute of literally training this 27 billion parameter model on all these tokens, just to get out this, I don&#8217;t know, smaller model.

**Lex** `[02:11:20]`: And the distillation gives you just a faster model, smaller means faster.

**Aman** `[02:11:23]`: Yeah. Distillation in theory is, I think, getting out more signal from the data that you&#8217;re training on. And it&#8217;s perhaps another way of getting over, not completely over, but partially helping with the data wall. Where you only have so much data to train on, let&#8217;s train this really, really big model on all these tokens and we&#8217;ll distill it into this smaller one. And maybe we can get more signal per token for this much smaller model than we would&#8217;ve originally if we trained it.

**Lex** `[02:11:51]`: So if I gave you $10 trillion, how would you spend it? I mean you can&#8217;t buy an island or whatever. How would you allocate it in terms of improving the big model versus maybe paying for HF in the RLHF? Or-

**Aman** `[02:12:09]`: Yeah, yeah. I think there&#8217;s a lot of these secrets and details about training these large models that I just don&#8217;t know, and are only privy to the large labs. And the issue is, I would waste a lot of that money if I even attempted this, because I wouldn&#8217;t know those things. Suspending a lot of disbelief and assuming you had the know- how, or if you&#8217;re saying you have to operate with the limited information you have now-

**Lex** `[02:12:37]`: No, no, no. Actually, I would say you swoop in and you get all the information, all the little heuristics, all the little parameters, all the parameters that define how the thing is trained.

**Aman** `[02:12:49]`: Mm-hmm.

**Lex** `[02:12:50]`: If we look in how to invest money for the next five years in terms of maximizing what you called raw intelligence-

**Sualeh** `[02:12:57]`: I mean, isn&#8217;t the answer really simple? You just try to get as much compute as possible. At the end of the day all you need to buy, is the GPUs. And then the researchers can find all&#8230; You can tune whether you want to pre-train a big model or a small model.

**Aman** `[02:13:15]`: Well this gets into the question of are you really limited by compute and money, or are you limited by these other things?

**Sualeh** `[02:13:22]`: I&#8217;m more privy to Arvid&#8217;s belief that we&#8217;re sort of idea-limited, but there&#8217;s always that like-

**Arvid** `[02:13:27]`: But if you have a lot of compute, you can run a lot of experiments.

**Lex** `[02:13:32]`: So you would run a lot of experiments versus use that compute to trend a gigantic model?

**Arvid** `[02:13:38]`: I would, but I do believe that we are limited in terms of ideas that we have.

**Aman** `[02:13:44]`: I think yeah, because even with all this compute and all the data you could collect in the world, I think you really are ultimately limited by not even ideas, but just really good engineering. Even with all the capital in the world, would you really be able to assemble&#8230; There aren&#8217;t that many people in the world who really can make the difference here. And there&#8217;s so much work that goes into research that is just pure, really, really hard engineering work. As a very hand-wavy example, if you look at the original Transformer paper, how much work was joining together a lot of these really interesting concepts embedded in the literature, versus then going in and writing all the codes, maybe the CUDA kernels, maybe whatever else. I don&#8217;t know if it ran them GPUs or TPUs. Originally such that it actually saturated the GPU performance. Getting GNOME Azure to go in and do all this code. And GNOME is probably one of the best engineers in the world.

**** `[02:14:43]`: Or maybe going a step further, like the next generation of models, having these things&#8230; Like getting model parallelism to work, and scaling it on thousands of, or maybe tens of thousands of V100s, which I think GBDE-III may have been. There&#8217;s just so much engineering effort that has to go into all of these things to make it work. If you really brought that cost down to maybe not zero, but just made it 10 X easier, made it super easy for someone with really fantastic ideas, to immediately get to the version of the new architecture they dreamed up, that is getting 50, 40% utilization on their GPUs, I think that would just speed up research by a ton.

**Sualeh** `[02:15:27]`: I mean I think if you see a clear path to improvement, you should always take the low-hanging fruit first, right? I think probably OpenAI and all the other labs that did the right thing to pick off the low-hanging fruit. Where the low-hanging fruit is like, you could scale up to a GPT-4.25 scale and you just keep scaling, and things keep getting better. And as long as&#8230; There&#8217;s no point of experimenting with new ideas when everything is working. And you should sort of bang on and to try to get as much as much juice out of the possible. And then maybe when you really need new ideas for&#8230; I think if you&#8217;re spending $10 trillion, you probably want to spend some&#8230; Then actually reevaluate probably your idea a little bit at that point.

**Aman** `[02:16:15]`: I think all of us believe new ideas are probably needed to get all the way there to AGI. And all of us also probably believe there exist ways of testing out those ideas at smaller scales, and being fairly confident that they&#8217;ll play out. It&#8217;s just quite difficult for the labs in their current position to dedicate their very limited research and engineering talent to exploring all these other ideas, when there&#8217;s this core thing that will probably improve performance for some decent amount of time.


## The future of programming


**Lex** `[02:16:56]`: But also, these big labs like winning. So they&#8217;re just going wild. Okay, so big question, looking out into the future: You&#8217;re now at the center of the programming world. How do you think programming, the nature of programming changes in the next few months, in the next year, in the next two years and the next five years, 10 years?

**Michael** `[02:17:20]`: I think we&#8217;re really excited about a future where the programmer is in the driver&#8217;s seat for a long time. And you&#8217;ve heard us talk about this a little bit, but one that emphasizes speed and agency for the programmer and control. The ability to modify anything you want to modify, the ability to iterate really fast on what you&#8217;re building. And this is a little different, I think, than where some people are jumping to in the space, where I think one idea that&#8217;s captivated people, is can you talk to your computer? Can you have it build software for you? As if you&#8217;re talking to an engineering department or an engineer over Slack. And can it just be this sort of isolated text box? And part of the reason we&#8217;re not excited about that, is some of the stuff we&#8217;ve talked about with latency, but then a big piece, a reason we&#8217;re not excited about that, is because that comes with giving up a lot of control.

**** `[02:18:19]`: It&#8217;s much harder to be really specific when you&#8217;re talking in the text box. And if you&#8217;re necessarily just going to communicate with a thing like you would be communicating with an engineering department, you&#8217;re actually advocating tons of really important decisions to this bot. And this kind of gets at, fundamentally, what engineering is. I think that some people who are a little bit more removed from engineering might think of it as the spec is completely written out and then the engineers just come and they just implement. And it&#8217;s just about making the thing happen in code and making the thing exist. But I think a lot of the best engineering, the engineering we enjoy, involves tons of tiny micro decisions about what exactly you&#8217;re building, and about really hard trade-offs between speed and cost and just all the other things involved in a system. As long as humans are actually the ones designing the software and the ones specifying what they want to be built, and it&#8217;s not just like company run by all AIs, we think you&#8217;ll really want the human in a driver&#8217;s seat dictating these decisions.

**** `[02:19:26]`: And so the jury&#8217;s still out on what that looks like. I think that one weird idea for what that could look like, is it could look like you can control the level of abstraction you view a code base at. And you can point at specific parts of a code base that&#8230; Like, maybe you digest a code base by looking at it in the form of pseudocode. And you can actually edit that pseudocode too, and then have changes get made down at the sort of formal programming level. And you can gesture at any piece of logic in your software component of programming. You keep the inflow text editing component of programming, you keep the control of, you can even go down into the code, you can go at higher levels of abstraction, while also giving you these big productivity gains.

**Lex** `[02:20:14]`: It&#8217;d be nice if you can go up and down the abstraction stack.

**Michael** `[02:20:18]`: Yeah. And there are a lot of details to figure out there that&#8217;s sort of like a fuzzy idea. Time will tell if it actually works. But these principles of control and speed in the human in the driver&#8217;s seat, we think are really important. We think for some things like Arvid mentioned before, for some styles of programming, you can hand it off chatbot-style. If you have a bug that&#8217;s really well specified. But that&#8217;s not most of programming, and that&#8217;s also not most of the programming we think a lot of people value.

**Lex** `[02:20:43]`: What about the fundamental skill of programming? There&#8217;s a lot of people, like young people right now kind of scared, because they love programming, but they&#8217;re scared about, &#8220;Will I be able to have a future if I pursue this career path?&#8221; Do you think the very skill of programming will change fundamentally?

**Michael** `[02:21:04]`: I actually think this is a really, really exciting time to be building software. We remember what programming was like in 2013, 2012, whatever it was. And there was just so much more cruft and boilerplate and looking up something really gnarly. And that stuff still exists. It&#8217;s definitely not at zero. But programming today is way more fun than back then. It&#8217;s like we&#8217;re really getting down to the delight concentration. And all the things that really draw people to programming, for instance, this element of being able to build things really fast and speed and also individual control, all those are just being turned up a ton.

**** `[02:21:49]`: And so I think it&#8217;s going to be a really, really fun time for people who build software. I think that the skills will probably change too. I think that people&#8217;s taste and creative ideas will be magnified. And it will be maybe less, a little bit, about boilerplate text editing. Maybe even a little bit less about carefulness, which I think is really important today if you&#8217;re a programmer. I think it&#8217;ll be a lot more fun.

**Lex** `[02:22:13]`: What do you guys think?

**Arvid** `[02:22:15]`: I agree. I&#8217;m very excited to be able to change&#8230; One thing that happened recently, was we wanted to do a relatively big migration to our code base. We were using AsyncLocalStorage in Node.js, which is known to be not very performant, and we wanted to migrate to a context object. And this is a big migration and affects the entire code base. [inaudible 02:22:38] and I spent, I don&#8217;t know, five days working through this, even with today&#8217;s AI tools. And I am really excited for a future where I can just show a couple of examples and then the AI applies that to all of the locations. And then it highlights, &#8220;Oh, this is a new example, what should I do?&#8221; And then I show exactly what to do there. And then that can be done in 10 minutes. And then you can iterate much, much faster. Then you don&#8217;t have to think as much upfront and stand at the blackboard and think, &#8220;Exactly how are we going to do this, because the cost is so high?&#8221; But you can just try something first and you realize, &#8220;Oh, this is not actually exactly what I want.&#8221; And then you can change it instantly again after. And so yeah, I think being a programmer in the future is going to be a lot of fun.

**Aman** `[02:23:26]`: Yeah, I really like that point about&#8230; It feels like a lot of the time with programming, there are two ways you can go about it. One is you think really hard, carefully upfront about the best possible way to do it and then you spend your limited time of engineering to actually implement it. But I must refer just getting in the code and taking a crack at seeing how it lays out and then iterating really quickly on that. That feels more fun.

**Lex** `[02:23:55]`: Yeah, just speaking to generate the boilerplate, is great. So you just focus on the nuanced, difficult design decisions. Migration, I feel like this is a cool one. It seems like a larger language models is able to basically translate for one program language to another. Or translate, migrate in the general sense of what migrate is. But that&#8217;s in the current moment. So mean the fear has to do with, okay, as these models get better and better, then you&#8217;re doing less and less creative decisions. And is it going to kind of move to a place where you&#8217;re operating in the design space of natural language where natural language is the main programming language? And I guess I could ask that by way of advice. If somebody&#8217;s interested in programming now, what do you think they should learn? You guys started in some Java and I forget the&#8230; Oh, some PHP.

**Michael** `[02:23:56]`: PHP.

**Arvid** `[02:23:56]`: PHP.

**Michael** `[02:24:53]`: Objective-C.

**Lex** `[02:24:54]`: Objective-C. There you go. I mean in the end, we all know JavaScript was going to win and not TypeScript. It&#8217;s going to be like vanilla JavaScript. It&#8217;s just going to eat the world and maybe live with PHP. And I mean it also brings up the question of, I think Don Knuth has this idea that some percent of the population is geeks, and there&#8217;s a particular kind of psychology in mind required for programming. And it feels like more and more that expands the kind of person that should be able to, can do great programming, might expand.

**Aman** `[02:25:32]`: I think different people do programming for different reasons. But I think the true, maybe the best programmers, are the ones that really love, just absolutely love programming. For example, there are folks on our team who literally when they get back from work, they go and then they boot up cursor and then they start coding on their side projects for the entire night. And they stay up until 3:00 a.m. doing that. And when they&#8217;re sad, they said, &#8220;I just really need to code.&#8221; And I think there&#8217;s that level of programmer where this obsession and love of programming, I think makes, really, the best programmers. And I think these types of people will really get into the details of how things work.

**Lex** `[02:26:29]`: I guess the question I&#8217;m asking, that exact programmer, let&#8217;s think about that person. When the super tab, the super awesome praise be the tab succeeds, and you keep pressing tab-

**Sualeh** `[02:26:42]`: That person in the team loves cursor tab more than anybody else, right?

**Arvid** `[02:26:45]`: Yeah. And it&#8217;s also not just&#8230; Pressing tab is just pressing tab. That&#8217;s the easy way to say it in the catchphrase. But what you&#8217;re actually doing when you&#8217;re pressing tab, is that you&#8217;re injecting intent all the time while you&#8217;re doing it. Sometimes you&#8217;re rejecting it, sometimes you&#8217;re typing a few more characters. And that&#8217;s the way that you&#8217;re sort of shaping the things that&#8217;s being created. And I think programming will change a lot to just, &#8220;What is it that you want to make?&#8221;

**Sualeh** `[02:27:17]`: It&#8217;s sort of higher bandwidth. The communication to the computer just becomes higher and higher bandwidth as opposed to just typing as much lower bandwidth than communicating intent.

**Lex** `[02:27:27]`: I mean, this goes to your manifesto titled Engineering Genius. &#8220;We are an applied research lab building extraordinary productive human AI systems.&#8221; So speaking to this hybrid element.

**** `[02:27:41]`: &#8220;To start, we&#8217;re building the engineer of the future, a human AI programmer that&#8217;s an order of magnitude more effective than any one engineer. This hybrid engineer will have effortless control over their code base and no low entropy keystrokes. They will iterate at the speed of their judgment, even in the most complex systems. Using a combination of AI and human ingenuity they will outsmart and out engineer the best pure AI systems. We are a group of researchers and engineers.

**** `[02:28:12]`: We build software and models to invent at the edge of what&#8217;s useful and what&#8217;s possible. Our work has already improved the lives of hundreds of thousands of programmers.&#8221;

**** `[02:28:21]`: And on the way to that, we&#8217;ll at least make programming more fun. So thank you for talking today.

**Arvid** `[02:28:26]`: Thank you.

**Michael** `[02:28:27]`: Thanks for having us.

**Aman** `[02:28:27]`: Thank you.

**Sualeh** `[02:28:28]`: Thank you.

**Lex** `[02:28:29]`: Thanks for listening to this conversation with Michael, Sualeh, Arvid and Aman. To support this podcast. Please check out our sponsors in the description. And now let me leave you with a random, funny and perhaps profound programming code I saw on Reddit. Nothing is as permanent as a temporary solution that works. Thank you for listening and hope to see you next time.


## About Lex Fridman
