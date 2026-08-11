# Customer Interviews — the instrument

**2026-08-06 · For the founder · Targets under MASTER-PLAN v6.0: clinic/dental · childcare · insurance brokerage · mortgage brokerage · restoration**
> ⚠️ **Written against MASTER-PLAN v4.1–v5.0. Not yet reconciled with v6.0.**
> Still valid: the Lassie/Probook teardown, the three-move question sequence, the 90-minute running order, the adjudication section, the two-week ask. **Stale:** the target list in the subtitle — real estate is out; clinics/dental and mortgage brokerage are in.
> **v6.0 wins on every disagreement.** Read [MASTER-PLAN.md](MASTER-PLAN.md) first; treat anything here that contradicts it as stale.


The pitch has been drifting toward *"we integrate with your tools."* That is how you sell to an enterprise, where a buyer owns a systems budget and integration is the deliverable. A small business owner does not buy integration. **They buy hours back, or a job that stops being theirs at 11pm.** Lassie and Probook both understood this, and both built the company on it. This document turns that into an instrument you can run in three conversations.

---

## 1. What Lassie and Probook actually did

### They sold labour, and said so in plain words

Lassie's own framing of their message is **"tens of hours of labor you can't find"** — not automation, not AI, not integration. Their founder's line for the competitive set is the most useful sentence either company has produced:

> **"The incumbent was named Betty and she quit two weeks ago. That's the incumbent."**

Their numbers are all labour: ~200 admin hours per practice per month, of which insurance payment reconciliation alone is **80–100 hours**; ~$200,000 a year in administrative labour per practice across ~160,000 US dental practices; 70% still receiving insurance payments by paper check. And the pain is described as a *person* problem, not a software problem — when the front-office assistant quits, the dentist either absorbs the work or sees fewer patients. Pelle's observation is the whole pitch: *"the doctor themselves with their Harvard degree sits there till midnight and it makes them hate their job."*

Probook's numbers are the same shape from the other side: Del-Air went **from 22 dispatchers to 10** on 15,000+ calls a month; Anthony from 16 to 8 with a 20% higher average ticket; one operator more than doubled productivity from 10 to 22 techs per dispatcher. Their own summary of the value is *"operators add points to their EBITDA."* Headcount and margin. Not features.

### They owned one hard decision, not a broad surface

This is the part that most directly challenges our current plan. a16z's stated thesis for backing Probook:

> Vertical AI wins by **"owning the hardest, most central decision in the business and building outward from it."**

For Probook that decision is dispatch — *"which technician goes to which job, in what order, at what time"* — and a16z's point is that for three years almost everyone building AI for the trades **skipped it**, chasing visible top-funnel work instead, which produced *"a stack of disconnected point solutions, each owning a sliver of the customer, none of them talking to each other."* Probook won by taking the hard one. Lassie did the identical thing: not "dental admin," but insurance payment reconciliation, the single largest and most hated block inside the 200 hours.

**Our §2 currently promises connect + fill the gaps + automate.** That is a surface, not a decision. The purpose of these three interviews is to find, for each vertical, the one decision or block that is hardest, most central, most hated, and most measurable — and to lead with that rather than with breadth.

### They did the job by hand before they built anything

Lassie's founders did not run a survey. They asked their first customer to let them work in the practice:

> *"We first listened to all his problems. Then we went back to him and said: 'I think we can fix your problems, but we need to come work for you 9-to-5 to actually do the job.'"*

Then they flew to roughly a hundred practices in person — Kansas City, Dallas, a suburb in Kentucky — to run implementations themselves and learn what activation actually looked like. Probook's founder had six summers pressure-washing with his dad and time inside a $40M HVAC business; Sequoia's reason for backing him was explicitly *"most founders building for the trades have never worked in them. George has."*

**You have this for the dojo and nowhere else.** For every one of the five verticals you are currently an outsider, and an hour of conversation is not a substitute for doing the work. Which is why the most important thing in this document is the ask in §5.

### They charged the first customer

Lassie were, in their own words, *adamant about charging even the very first customer* — specifically to validate that practices would **pay** rather than merely complain. Their pricing is work-based: *"Lassie gets paid when it does work for your office."*

**This is in direct tension with your framing question**, and the tension is productive rather than fatal — see §3.

### Two hard-won details worth stealing

- **Resistance is behavioural, not technical.** Lassie's co-founder found that staff often *prefer* the manual paper workflow, finding it *"simpler and more controllable than navigating digital interfaces."* The person whose job you are automating is in the room, and they may resist even when the owner is sold.
- **Onboarding is where the business dies.** Lassie quotes 1–2 weeks for a practice already set up for electronic payments, and **up to 8 weeks** for one converting from paper checks. Ask about the equivalent conversion cost in every vertical, because it is the difference between a good demo and a real business.
- **Distribution is associations and study clubs**, not LinkedIn or cold outreach, because these owners are not reachable that way. Your Code Ninjas owners' group is exactly this asset for franchises; ask each interviewee what theirs is.

---

## 2. Why SMB is a different buyer

Worth holding in your head during all three conversations, because it changes what a good answer sounds like:

| | Enterprise | Our buyer |
|---|---|---|
| Who decides | A committee with a systems budget | One person, who is also the operator |
| What they buy | Capability, integration, roadmap | **Hours, and the end of a job they hate** |
| How they evaluate | Pilot, procurement, security review | Does it work on my actual files this week |
| What kills the deal | Compliance, integration risk | Onboarding effort, and being made to feel stupid |
| Who does the work today | A team, a vendor, an outsourcer | **The owner at night, or someone who just quit** |

The practical consequence: **do not describe an integration in any of these interviews.** They do not care that we write back to their CRM. They care that nobody has to.

---

## 3. Your framing question, sharpened

> *"If you could hand some work to someone else, for free, what would it be?"*

Keep it — it is a genuinely good instrument because removing price removes the reflex to answer with what they think they can afford, and it surfaces the true pain ranking. But it has one failure mode: **people answer aspirationally.** They name what sounds reasonable, or what they feel guilty about, not what actually eats their week. And it is exactly the free framing Lassie deliberately refused, because "would you like this for free" tests nothing about willingness to pay.

So use it as the **opener of a three-move sequence**, never on its own:

1. **The free question** — gets the wish list, and the ranking.
2. **"When did you last try to get that off your plate?"** — converts a wish into evidence. Did they hire someone, use a VA, buy a tool, ask a family member, work the weekend? **A pain nobody has ever spent money or effort on is not a real pain.**
3. **"What did that cost, and why isn't it solved?"** — gets the number, and the reason the obvious solution failed. That reason is your product spec.

Then, at the very end and only after they have described real work, the price test that Lassie insisted on: *"If this ran for you next month, what would you expect to pay — and what would it have to do before you'd pay anything at all?"* You are not selling. You are checking that the pain has a price attached.

---

## 4. The interview, in order

Ninety minutes if they'll give it. Record with permission. **Do not describe the product before the last ten minutes.** The moment you pitch, they start being polite, and every answer after that is worthless.

### A. Reconstruct last week (25 min) — the most valuable section

Do not ask what they *usually* do. Ask them to walk through **last week, day by day**, and take real notes.

- Walk me through Monday. What was the first thing you touched, and what was the last?
- What did you do after hours, and how many nights?
- What did you personally do that you think is beneath your role?
- What got done late, or not at all, and what happened as a result?
- Who else touches this work? What do they get paid? How long have they been there?
- **What broke last week?** What did you have to redo?

You want hours, names, wages and specific incidents. If you leave with adjectives, the interview failed.

### B. The free question and its follow-ups (15 min)

As in §3. Then push for specificity: *"Say I did that for you starting Monday. What exactly would land in my inbox, how often, and how would you know I did it right?"* The answer to "how would you know I did it right" is the single most useful sentence in the whole interview, because it is the acceptance criterion for an agent.

### C. The adjudication question (15 min) — our own instrument

This is the one nobody else asks, and it directly tests the criterion the whole company is selected on. **Every vertical we chose was chosen because a counterparty tells you when you got it wrong.** Confirm it exists, and find out how expensive it is.

- What gets **sent back, rejected, denied or held** by an insurer / the ministry / the board / the brokerage?
- How often? What does one rejection cost you, in time and in money?
- How long until you find out?
- Who fixes it, and how many go around twice?
- Do you keep the history of what was submitted and what came back? Where?

**If they cannot name a rejection event, this vertical fails our own criterion** and that is a genuinely valuable negative result. If they can, ask whether they'd let you run their last hundred against it — that is §5.

### D. The trust boundary (15 min)

- What would you never let software do without you looking at it first?
- What would you be comfortable with it *drafting*, if you pressed send?
- Has software ever done something on your behalf that you regretted? What happened?
- Who else would have to be okay with this — a partner, your office manager, your licensing body, the franchisor?
- If it got something wrong, who is on the hook?

Expect the behavioural resistance Lassie found. Ask directly: *"if this took over that work, how would [the person who does it now] feel about it?"*

### E. Systems, last and briefly (10 min)

Only now. And ask about it as plumbing, not as value.

- What do you log into on a normal day? Which one do you hate?
- Who set it up, and who fixes it when it breaks?
- Has anyone connected them to each other? What happened?
- **Do you own that account, or does someone else?** (Franchisor, brokerage, head office, the software vendor.) This is the D8 question in every vertical.

### F. Close (10 min)

Only here do you say what you're building, in one sentence, in their language, using their words from section A. Then the ask in §5, then: *"who else should I talk to?"* — because Lassie's distribution was word-of-mouth inside professional associations, and yours will be too.

---

## 5. The ask that actually matters

At the end of each interview, make Lassie's ask:

> **"Would you let me do that job for you, by hand, for the next two weeks? Free, no software, no commitment. I just want to do the actual work."**

This is not a nice-to-have. It is the highest-value thing available to you right now, for four reasons:

1. It converts an opinion into a fact. What people say they do and what the work actually is are different, always.
2. It produces the context corpus — the SOPs, the decision rules, the exception cases — that [context-architecture.md](context-architecture.md) says is the moat and the hardest thing to acquire. Doing the job *is* the acquisition method.
3. It gets you the historical files for the **backtest** in [agent-architecture.md](agent-architecture.md) §8, which is the strongest pre-sale demo we have.
4. It is the founder-market-fit story for these verticals, which you currently do not have outside the dojo. "I ran a broker's renewals by hand for two weeks" is worth more in a pitch than any architecture diagram.

If they say no to two weeks, ask for one day. If they say no to a day, ask to sit and watch for two hours. If they say no to that, the pain is not real and you have learned something cheap.

---

## 6. What you should walk out with

One page per interview. If any row is blank, the interview is not finished.

| | |
|---|---|
| Hours per week on the worst block, and who does them | |
| That person's wage, and whether the seat has turned over | |
| **The one decision or block that is hardest and most hated** | |
| What they've already tried, and what it cost | |
| The rejection/adjudication event, its frequency and its cost | |
| How they'd know the work was done right | |
| What they'd never delegate | |
| Who owns the system logins | |
| The onboarding/conversion cost (their version of Lassie's 8 weeks) | |
| Their association, group chat, or study club | |
| Answer to the two-week ask | |

---

## 7. Hypotheses to falsify, per vertical

Go in with a guess and let them correct you. Being wrong out loud is faster than being vague.

**Insurance broker.** My prior: the worst block is **renewals and remarketing** — re-keying the same client data into several carrier portals to re-quote, against a deadline, every month, forever. Runners-up: certificates of insurance on demand, endorsements, and chasing documents out of clients. Adjudication is clean and constant: the carrier binds, declines, or bounces the submission. ACORD/CSIO means the data shape is standard. *Falsify by asking what they'd hire a second person for tomorrow if they could find one.*

**Daycare (Canada).** My prior: the worst block is **funding and compliance paperwork** — monthly enrolment and attendance submissions under CWELCC, verified before money is released, plus subsidy files, parent receipts, and licensing documentation, all done by a director who would rather be with children. Adjudication is the strongest of the three: **funding released or held**, with a two-year retention obligation behind it. Runner-up: waitlist and enrolment communication. *Falsify by asking what happens when a submission is questioned, and who handles it.*

**Real estate brokerage.** My prior: the worst block is **transaction file compliance** — assembling and correcting the file the brokerage's back office reviews, plus listing data entry into MLS fields. Adjudication: the file is kicked back, or the listing is rejected. Weaker on labour concentration than the other two, because agents are independent and pain is spread thin — which is itself worth learning early. *Falsify by asking who chases them for missing documents, and how often.*

Across all three, the question that decides whether we have a business: **"What would you hire someone to do tomorrow if you could find them?"** That is Lassie's whole market in one sentence, and it is the one to leave the room with.

**Sources:** [Lassie](https://www.lassie.ai/) · [Founder-Led Sales Stories: Lassie](https://founderledsalesstories.substack.com/p/lassie-from-flying-to-100-dental) · [Pelle & Renken on replacing admin labour](https://finance.biggo.com/news/0713b820b6c145e1) · [Probook](https://www.probook.ai/) · [a16z: Investing in Probook](https://a16z.com/announcement/investing-in-probook/) · [Fortune on Probook](https://fortune.com/2026/06/23/exclusive-this-startup-wants-to-be-the-ai-brain-for-home-services-and-it-just-raised-40-million-from-sequoia-and-a16z/)
