---
title: "Understanding \"The Bitter Lesson\""
summary: Just as Moore's Law made computation abundant and brute-force methods beat hand-crafted solutions, AI capability is now becoming abundant—so we should architect systems to leverage improving AI rather than encoding workarounds for current limitations.
section: posts
status: shipped
published: 2025-10-12
version: '1.0'
cover:
  src: https://media.alloneof.me/writing/understanding-the-bitter-lesson/cover-v1.jpg
  alt: Close-up of an Intel 486DX2 processor with gold wires surrounding the exposed silicon die.
---
If you've been following AI developments, you may have heard references to "The Bitter Lesson" - a concept that's become increasingly relevant as we make decisions about how to adopt AI in our organization. Let me break down what it means and why it should influence our approach to solving today's software engineering problems.

## The Original Bitter Lesson: When Brute Force Wins

In 2019, AI researcher Rich Sutton wrote an influential essay observing a pattern that kept repeating across 70 years of AI research. The pattern is simple but profound:

> When a resource becomes abundant enough, brute-force methods that leverage that resource beat carefully hand-crafted solutions.

For decades, the scarce resource was computation. So researchers built systems encoding their deep expertise:

- Chess programs with grandmaster-level strategic knowledge
- Computer vision systems with carefully designed feature detectors
- Speech recognition with hand-tuned phonetic models

These approaches worked well and felt satisfying to build. But then Moore's Law made computation cheap, and something "bitter" happened: simple brute-force approaches won.

Sutton's examples:

- **Chess**: Deep Blue's brute-force search (evaluating 200 million positions/second) crushed systems with elegant chess knowledge
- **Computer Vision**: Deep learning networks trained on massive datasets beat decades of hand-crafted feature engineering
- **Go**: AlphaGo's self-play learning (millions of games against itself) dominated systems built on human Go expertise

The lesson is bitter because it means our clever human insights matter less than we'd like to think. When the constraining resource becomes abundant, general methods that can leverage it will win.

## The Modern Version: AI Capability as the New Abundant Resource

Here's the key insight: **The same pattern is happening again, but the abundant resource has shifted from raw computation to AI capability itself.**

Just as Moore's Law made computation predictably cheaper, AI capabilities are improving at a remarkable pace. Tasks that required extensive prompt engineering 18 months ago now just work. Models from early 2024 that struggled with complex reasoning are now easily handled by current models. The capability curve is steep and consistent.

And this creates the exact same strategic dilemma we saw with Moore's Law:

**The "Hand-Crafted" Approach (1990s Redux):**

- "Current AI isn't reliable enough, so we'll build elaborate guardrails"
- "We'll map our processes in detail and create structured workflows"
- "We'll have humans validate every AI output"
- "We'll build workarounds for current AI limitations"

This produces better results *today*. It feels responsible and professionally satisfying.

**The "Brute Force AI" Approach:**

- "Let's design systems that can leverage improving AI capability"
- "Focus on outcomes, let AI figure out the process"
- "Accept current imperfections because capability is improving monthly"
- "Build feedback loops that automatically get better as models improve"

This might be messier today, but it's optimized for the resource that's becoming abundant.

## History Repeating: The Bitter Business Lesson

In the 1990s, companies faced a choice:

- Optimize for current computing constraints (careful, efficient code)
- Or assume Moore's Law would continue (build for abundant computation)

Companies that bet on abundant computation won. They could move faster, iterate more, and their solutions got better automatically as hardware improved.

We're at the exact same inflection point, but with **AI capability** as the abundant resource instead of raw computing power.

Companies building elaborate structures around today's AI limitations are like 1990s developers hand-optimizing assembly code. They're solving the wrong problem. When AI capability doubles (again), their carefully crafted workarounds become technical debt.

Meanwhile, companies designing for abundant AI capability will ride the improvement curve upward. Their systems get better every time a new model drops. Their architecture captures the value of improvement rather than encoding current limitations.

**This is compound interest for AI.** Small architectural decisions today determine whether you capture exponential improvements or fight against them.

## What This Means for Software Engineering

The strategic question isn't "Is AI good enough today?" It's "Are we architecting for abundant AI capability?"

Just as you wouldn't optimize code for 1995 hardware constraints in 1998, we shouldn't optimize our systems for 2024 AI constraints in 2025.

**Concretely, this means:**

1. **Stop optimizing for current AI limitations** - Those limitations will be gone in 6-12 months. Every workaround you build becomes technical debt.
2. **Design for capability improvement** - Build systems that automatically get better when models improve. If you're hard-coding logic to work around AI weaknesses, you're doing it wrong.
3. **Embrace "brute force AI" where appropriate** - Sometimes the right answer is "let AI figure it out" rather than "encode our process knowledge." Just like brute-force search beat chess expertise.
4. **Take calculated risks now** - Being 80% good today with a path to 99% is better than being 95% good today with nowhere to go. The improvement curve matters more than current performance.
5. **Build feedback loops, not guardrails** - Systems that learn from outcomes will improve with AI capability. Systems that encode current-state guardrails will ossify.

## The Stakes

Understanding Moore's Law in the 1990s was a strategic advantage. Companies that got it could make architectural bets that seemed crazy to competitors but paid off massively.

Understanding that AI capability is the new abundant resource is today's equivalent strategic insight.

The companies that win will be those that position themselves to capture improvement, not those that optimize for current constraints.

The lesson is bitter because it means careful, responsible engineering around today's AI limitations might be exactly the wrong move. But it's better to learn this lesson from Sutton's essay than from being outcompeted by companies that did.

<section class="writing-footnotes" aria-labelledby="footnotes">

## Footnotes

[*Intel 486DX2 processor die*](https://commons.wikimedia.org/wiki/File:80486dx2-large.jpg) photographed by Matt Gibbs, with the die prepared by Matt Britt. [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). Resized and recompressed for the cover.

</section>
