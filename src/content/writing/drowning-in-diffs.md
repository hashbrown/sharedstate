---
title: "Drowning In Diffs"
summary: Code review is where it hurts, not where it's broken.
section: posts
featured: true
status: building
created: 2026-12-12
updated: 2026-12-12
version: '0.2'
cover:
  src: https://media.alloneof.me/writing/drowning-in-diffs/the-great-wave-v1.jpg?v=1
  alt: A towering blue wave curls over small boats, with Mount Fuji in the distance.
---
Every engineering team I talk to has the same complaint right now, and it usually arrives as a number. The number of open pull requests. The number of hours spent in reviews. The thousand-line diffs nobody wants to open.

We're in the middle of a real paradigm shift. The role of the software engineer as we've known it is being displaced, faster than most of us expected. Nobody has agreed on a definition, but everyone adopting AI in engineering is somewhere on a curve that runs from autocomplete to automated factory. At that far end is what the internet loudly promises: agents turning specs into shipped software while people design and govern the system around them.

Most teams are nowhere near that end. They're in the early stages: one engineer working with one agent session in their editor. And they're already drowning in review.

You don't need a software factory to hit this wall. Dan Shapiro, in his essay "The Five Levels," describes one of the middle stages bluntly: "You spend your days reviewing code. So much code. Your life is diffs." The numbers back him up. Brian Houck of DX reports that at Meta, significant lines of code per human-landed diff rose 106% in a year. And review doesn't just slow down as changes grow; it stops working. As engineers at Augment put it: "You get a 1000-line PR, you leave zero comments. You get a 40-line PR, you leave five."

The clearest example I've seen: a reviewer was handed a dependency update with a green build, but checked out the branch and ran it locally anyway. It's easy to call that irrational. But that reviewer is on the hook for the service when something goes wrong, and running it themselves is the only protection they believe in. I'll come back to them.

The first response is to add an AI reviewer, and plenty of teams have one now. What's striking is that the problem doesn't go away.  Every team eventually arrives ath this question: if the build is green and the AI reviewer approves, would we let it merge? Across the industry, the answer is mostly "not yet". AI review is nearly always adopted as "advice-only", with a human still approving. At Wealthfront, for example, a pull request can't merge without a person's approval, the AI review only leaves comments and can't hold a merge up or let one through. Actually merging with no human happens only for narrow, low-risk changes at a handful of companies.

We added a reviewer but the review didn't move. The humans kept their seat at the gate. Why?

## Review was never one job

Start with what we're actually measuring. We talk about too many pull requests, but a pull request is cheap. What's expensive is a human review, because it costs attention. The real problem is that nearly every PR gets the same human review, whatever its risk. The lever isn't fewer PRs. It's fewer PRs that need a human.

Why does every PR get a human? Because review is doing several jobs at once, and catching bugs is the smallest of them. Houck cites Microsoft research finding that only about 14% of review comments concern defects, even though most developers name defect-finding as the reason they review. The rest is knowledge sharing, awareness, ownership, teaching, design debate and accountability. Meta ran into this when it let automation review its low-risk diffs. The results looked good, and its own team still flagged that knowledge transfer might quietly erode.

Here's what I keep coming back to. Most developers don't think of review as a bundle of jobs. But each of us prizes a different part of it, shaped by our own values, fears and identity. Now picture a leader watching throughput stall. They say "we need to lighten review,". What they mean is that people can give each PR less of their attention, because an AI reviewer now covers much of what a human used to check. But what each person in the room hears is that the part they care about is being taken away. That's where the pushback starts, and why the conversation goes sideways.

If review is a bundle, the useful question is what's in it, and which parts actually need a person.

## Four roots

When I pulled those jobs apart, they sorted into four roots.

- **Verification.** Do we believe it works?
- **Agreement.** Is this the right solution?
- **Understanding.** Does anyone still know how this system works?
- **Control.** Who decides, given who is accountable?

Each root a need that code review supplies, but most of the answers don't live in the pull request. The pull request is just where we've been looking.

The cleanest way to see this is with a code change where only one root is in play. Security matters at any company, and when you're a security company it's critical. This year the frontier labs launched major cyber defense efforts (Anthropic's Glasswing and OpenAI's Daybreak), and the number of vulnerabilities reported (and patched) has exploded. In my org, that means teams now update tens of services and libraries every day. On top of the extra PRs from our AI-enabled developers, there's a pile of automated dependency PRs that can't wait.

A dependency update has no design to agree on and no knowledge to share. It's pure verification. Why not just auto-merge the green build? Here's a story that changed how I think about it. Unbeknownst to the engineering team, and likely never mentioned in any changelog or release notes, a routine update quietly switched a third-party library's default logging to debug. Combined with the service's own logging config, it also started emitting stack traces. Every test passed. In production, memory use jumped and work took twice as long. It was hard to track down. There's another lesson and blog post here about how trivial costs explode at scale.  But the point to our story is that no reviewer reading that diff could have seen it. The diff was a version number.

That one was loud, and it's the outlier. The usual failure is quiet. It emerges somewhere else in the product and arrives later as a customer report of something wrong, so far removed from that dependency update that even Kevin Bacon couldn't connect them.&#32;

I've started asking engineers to frame a fear like this in two dimensions: consequence and probability. What's the consequence of a bad dependency bump, how likely is it, and does a human reviewing it change either one? Reading the diff doesn't. Running it locally might catch something once, but it can't scale to tens of updates a day, and a laptop never shows behavior under production load. That's the reviewer from earlier. It buys comfort, not protection. The protection they need doesn't live in the PR at all.

The dependency update is the clean example.  Feature work is where the roots tangle. The move is to untangle them and meet each one where it belongs, starting with the most mechanical.

## Verification: confidence has to come from somewhere

Everyone agrees verification is the answer, and almost nobody says what it is. Here's the working definition I use: verification is any evidence, gathered anywhere in a change's life, that the change does what was intended in the real system. Build-time tests are part of it. So are contract checks, replaying real traffic against the old and new versions, canaries, synthetic events and watching behavior after release. It isn't a stage, and it isn't the same as testing.

Build-time tests fall short for a structural reason. In a system of services passing events to each other, the important behavior emerges between the services, and tests robust enough to cover that make builds slow and brittle. Distrusting a green build isn't fussy. It's rational.

With that definition, confidence can come from four places: before merge, at merge, during rollout and after release. Most teams I see lean hard on the first two. Review is quietly carrying the load of the two that are missing. That's why an AI reviewer doesn't fix it. It adds another reader at merge, not new evidence. Review can only get lighter as verification gets real. And agents make this more urgent: when the same agent writes the code and its tests, the tests share the code's blind spots, and confidence in the green build erodes.

The objection I hear most is that we can never have enough checks to be confident. That holds checks to a bar the code review never met. Review didn't catch the logging change, and it rarely catches the quiet failures; those surface later, when a customer notices. So the fair comparison isn't checks against a perfect reviewer. It's checks against a reviewer who mostly sees version numbers and summaries.

The gap is also narrower than it sounds. Once someone notices a production problem, most teams can already trace it back to the change. What's missing is anything that notices first, and that's what "after release" lacks. You don't need the end state to start closing it. Turn each escaped problem into a known input with a known outcome, and run that set at the PR. Replaying real traffic can come later. Each step pays on its own. Many of the best practices aren't new. Google has used differential testing for years: run the trusted version and the changed version on the same inputs and compare the outputs. Parallel testing anyone? We've been doing that for over 30 years.

What would let us say yes to the green-and-approved merge? Evidence beyond the diff, in the places review was covering for, and proof that a bad change can be caught and contained faster than a reviewer would have. Anthropic lets low-risk changes merge with no human once the checks are green, starting strict and loosening with evidence, and reports that merged PRs more than doubled while the share reverted fell by more than 40%. Augment's guidance suggests a rule I like: when a class of change causes a revert, it drops back to needing a human until the gap is fixed. The lane tightens itself. Teams that only "fix forward" can use DORA's newer rework rate in place of reverts.

Verification can tell you a change works. It can't tell you it was the right change.

## Agreement: move the conversation closer to the decision

Big work usually gets designed up front. It's the small and medium changes that skip design and land the debate in the PR, which I've come to think of as a design smell. When that happens, the design debate and the merge gate are the same event. Every design opinion blocks a merge, and the whole team shows up for the debate.

With AI, the cost isn't rework anymore, because redoing code is cheap. The cost is attention and waiting. Thoughtworks CTO Rachel Laycock has the cleanest statement of the fix I've found: "If feedback is valuable, don't remove it. Move it closer to the decision it is informing."

There's a trap here. AI-written PR descriptions are much richer now, and that helps. But a summary written after the coding is derived from the code itself, so it will always agree with it. Only something written before \[intent, spec, plan], can show the gap between what was asked for and what was built. And AI makes documents as cheap as code, so a polished design doc no longer proves anyone thought hard.

The best version of this I've seen grew bottom-up. A team lost a few long-tenured engineers, mined their old PR comments, and built a review skill that looks at a change from their point of view. That's the pattern: every design debate on a PR can become a design check, and whatever a person catches once gets caught automatically from then on. The next step is to point that same knowledge at the plan, so a service's known design issues come up before any code is written.

What would let us say yes to the green build? The approach is agreed before the code existed, in a plan or spec the change can be checked against, so the merge gate only confirms the change matches what was agreed. Augment's version: "Ticket to PR is the wrong aspiration. It should be ticket to spec, spec to PR." The gate isn't a design meeting.

Say the change works and the approach was agreed. Does anyone still understand the system it changed?

## Understanding: review the model, not the diff

This is the subtlest root, and the one where I have the fewest answers.

People hold on to review because they believe it's where the team keeps its understanding of the system. For years it was the only place, because documentation was missing, scattered or stale. Where I've seen teams struggle most is when a small team owns many services, and some of those services no longer have anyone who feels like the expert. A PR goes to the whole team, and the team pools what each person half remembers.

AI is making this harder in a quieter way. One engineering manager describes three engineers who used to share one feature and review each other's work. Now each works on a feature of their own and reviews the others' without the context: "It is hard to review a PR without context, so you spend time trying to understand what is going on." And how do they compensate? They ask the AI instead of each other. As collaboration wanes, shared understanding goes with it. A small Anthropic trial points the same way: people who delegated to AI understood less afterward than people who asked it to explain.

But reading a diff is a weak way to understand anything. Review supplies the feeling of shared understanding more than the understanding itself. Margaret-Anne Storey has a name for what builds up when this need goes unmet: cognitive debt. It builds fastest when people only watch. Annie Vella points to studies from aviation and process control: people who only monitor keep seeing but stop comprehending.

> "We need engineers to understand systems, not diffs."

The target isn't every service in every head, which is the unstated goal of whole-team review. It's a couple of people with a working model of each service. A working model is what lets someone notice that something is off.

Two things help. Record intent and decisions when the code is made, where people and agents can find them. And make understanding active. Geoffrey Litt calls understanding [the new bottleneck](https://www.geoffreylitt.com/2026/07/02/understanding-is-the-new-bottleneck), and his [explain-diff](https://gist.github.com/geoffreylitt/a29df1b5f9865506e8952488eac3d524) tool turns a change into an explanation and a quiz. His rule is "I won't send code to others until I can pass the quiz." When I first came across this I immediately thought, why not flip review around: the AI reviewer states its understanding of the change, and the person who knows the service corrects it. We review not only the change, but the understanding.

This also gives seniors a better job. Checking lines is work a tool can do. Judging whether a change fits the system is work only they can do. As Laycock says, "We need engineers to understand systems, not diffs."

Still, my instinct is that "knowing the code" is losing value. With AI, I can recover most of what I need from the code, the PRs and old tickets. Hand-offs between people were always lossy anyway. But I also keep an eye out for disconfirming evidence.  So I appreciate this counterweight from Houck: "AI should absolutely reduce the time we spend reviewing code. It just shouldn't reduce the amount we learn from it."&#x20;

Ok, there's my gap: you can't query for a question you don't know to ask, and that's what a working model is for. Rajiv Pant calls it the 2 AM test: when something breaks in the middle of the night, does anyone understand the system well enough to reason about it? How much longer will they need to? I don't think that's settled.

What would let us say yes to that green build? Someone with a working model of the service has seen what changed, through an explanation rather than by reading every line, and the change's intent is recorded where others can find it later.&#x20;

Even with checks, plans and understanding in place, some people still won't let go. Why?

## Control: On the hook, off the brake

Our final root is the one nobody likes to talk about. Review is the last place engineers get some control back over how their code gets written. It's also the last brake on the pace of change. That's why people cling to review while complaining about it.  And for the people who really want less AI-written code, adding it to the review process sounds like taking off the brake and slamming on the gas. Put plainly: we take away your control and leave you on the hook for the results.

I think about this through the lens of incentives. It's often said that culture is what people do when nobody is watching. That may be true, but says nothing of how that evolved. I think culture is what incentives do to your system. More starkly, it's the organization's response, what gets punished and what gets rewarded. With code reviews, the incentive is blunt. When something breaks, the author and approvers are the ones on the hook. Give people the blame without the control, and they'll take control back wherever they still can. Review is that place.&#x20;

So the answer isn't asking people to give up control. It's moving where control happens: from patrolling each pull request to shaping the guardrails every change has to pass. People stay accountable, but for the guardrails working, not for every line that runs between them. And the most skeptical seniors should be the ones who set the bar for what the guardrails require.

Laycock makes the case for why. The wariest good developers aren't afraid of the code. They know that "built is not the same as working in production." In her words: "Telling them to be less cautious misses the point. They need to be on the team that maps it."

What would let us say yes to the green build? The people on the hook set the lane's rules in advance and can tighten them. One engineering leader at Twingate described putting a named owner and a second reviewer on every AI-generated change. Intercom brought in its auditors before scaling, let any engineer ask for a human, and labeled and logged every AI approval. More than 19% of its PRs now merge with no human, with zero reverts of AI-approved PRs in its pilot. Anthropic adds that a bot approval never fills a human slot.

## Where to start

None of this is a prescription, but a few starting points keep showing up. None are new.

Start with the cleanest root. First shrink the stream: of 35,364 vulnerabilities published in the first half of 2026, only 85 were on the known-exploited list, according to one vendor's count. Then pick one narrow class of change, like dependency updates, and define a lane where it merges with no human once its checks pass. Start strict and loosen with evidence. Laycock calls the broader version review by exception: keep human review for big architectural changes, sensitive boundaries, changes with a large blast radius and anything someone isn't confident about.

Then build three loops. Every escaped problem becomes a behavior check. Every design debate becomes a design check. Every corrected misunderstanding becomes recorded context for the service.

Let each team write its own bar for what's worth a reviewer's time, visible in the repo. Most slop isn't bad faith; it's oversized changes from people still learning to steer. A bar answers that, for any PR, whoever or whatever wrote it. Team autonomy works when norms can live in people's heads, but agents can't read heads. So the price of continued autonomy is now writing the norms down.

And measure to see, not to judge. Time to first review, review time and rounds show how the process behaves. They don't measure people.

There's common ground here even with the people most attached to review. What makes AI contributions safe does the same for those from us humans. Nobody wants slop. Everybody wants better checks.

## The tip of the iceberg

Go back to the curve of the AI journey. Every root we untangled is also a requirement for climbing it. Autonomy is gated by verification. Delegation is gated by agreement written down as specs. Participation is gated by understanding. Trust is gated by control moving from the gate to the guardrails.

That's why I think code review is the tip of the iceberg. It's where the pain shows up first, but it's a proxy for the real work. Meet the four needs where they belong, and you've unblocked review and the climb at the same time.

Green build - merged.

<section class="writing-footnotes" aria-labelledby="footnotes">

## Footnotes

[*The Great Wave*](https://www.metmuseum.org/art/collection/search/36491) by Katsushika Hokusai. Public domain. The Metropolitan Museum of Art (JP10), ca. 1830–32.

</section>
