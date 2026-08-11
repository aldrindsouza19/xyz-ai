# Interview 01 — Rise Above Finance (Ivan Chen)

**Date:** 2026-08-06 · **Vertical:** insurance / holistic financial planning (CA) · **Status:** round 1 complete, qualitative only
**Interviewer:** Aldrin · **Subject:** Ivan Chen, co-founder, Head of Financial Planning / COO · **Relationship:** friend
**Instrument:** [customer-interviews.md](../customer-interviews.md) · **Raw notes:** the founder's in-line answers, reproduced verbatim below as `> Ivan:`
> 📄 **Field evidence — does not go stale.** One note: §2.4's risk was recorded against the backtest mechanism, which v6.0 no longer commits to.


> **Verdict in one line:** the labour block is real and named — *client follow-up and document collection* — but the interview produced **no hours, no dollars, and no answer to the two-week ask**, and it surfaced one finding that damages a load-bearing assumption elsewhere in the corpus. Round 2 is required before any pilot decision.

---

## 1. The company

Rise Above Finance — *"your financial family doctor"* — founded ~2020 by Ivan Chen and Enoch Weng, serving Alberta, British Columbia and Ontario. 1,000+ clients (2023), team of ~7–8. Holistic planning that integrates insurance, investments, accounting and legal, plus a newer group-benefits line for growing businesses; segments are families/professionals, retirement/estate, and business owners. Ivan's background is unusually deep for our purposes: London Life advisor, Vancity in-house investment specialist, Freedom 55 para-planner, then Sun Life director training advisors — he has seen the placement process from both the advisor and the carrier side.

> Ivan: *"Most of the operation — meaning client handling and getting them the right insurance product, and submitting the client information — is done by Jonathan and Ivan."*

Two people carry the operational load in a firm of eight. That concentration is what makes the block worth attacking, and it also caps how much labour there is to free.

---

## 2. Findings

### 2.1 The block, in his words

Asked what he'd hand off for free, the answer was immediate and one phrase long:

> Ivan: **"client follow up"**

And on where the week actually goes:

> Ivan: *"Most of the time goes on follow-up with the client, and collecting necessary information to fill in the insurance portal to get the quote."*

> Ivan (on client data chase): **"This is the most tedious part."**

That is consistent across three separate questions, which is as strong as qualitative signal gets. **The wedge candidate is document and information collection from clients, plus the chasing around it** — not the multi-carrier packaging our hypothesis led with.

### 2.2 Our primary hypothesis was partly wrong, and the reason matters

We went in predicting the worst block was *multi-carrier application packaging + underwriting follow-up*. The packaging half is wrong, and Ivan explained why in the most valuable passage of the interview:

> Ivan: *"This is done manually on the insurance companies' portal, each insurance company has their own portal. When he enters the numbers into the system, he understands the client — whether they can afford this or not. So there seems to be a special client persona — which is personal touch. And most likely this is where they tweak the numbers."*

**The quoting step is where the judgment lives.** Entering the numbers is not data entry that happens to be manual; it is how the advisor forms a view of the client and adjusts. Automating it would remove the thinking, not the labour. Aldrin's own read in the notes is the right one and should become product policy:

> *"We would need a 'client persona' model where the insurance broker has some kind of guidance. But the action taken here must be solely done by the insurance broker."*

This maps cleanly onto the existing architecture: the persona/affordability model is **L3 decision policy surfaced as guidance**, and the act stays behind a permanent human tap. It is also a customer stating our trust boundary for us, unprompted — worth quoting back to them in any pilot proposal.

Ivan also flagged that this is likely **not uniform across brokers**, which is a caution on how much of the vertical pack generalizes at this step.

### 2.3 The renewal loop — a second, cleaner candidate

> Ivan: *"The renewal process is interesting. Ivan or the broker gets an email which has the details about the renewal, and Ivan then has to reach out to the client and explain it to them. If there is anything they would like to challenge — meaning 'why am I charged so much' — Ivan has to write back to the insurance broker for the reason, and **they take a week to come back**."*

This is a better-shaped workflow than it first appears: a triggering event (the carrier email), a drafting task (explain the change in client-appropriate language), a query task (formulate the challenge back to the carrier), and a **measurable one-week latency** with an open loop that has to be tracked. It is also low blast radius — everything is a draft Ivan sends.

### 2.4 The finding that hurts: they cannot keep the file

> Ivan: *"There would be some files. But legally they are not allowed to keep information on the system once the insurance is done. Need to figure out how we can get this information and better understanding of the workflow."*

**This is a direct hit on `arch.backtest_first`.** The backtest — run the agent against the customer's last 100–200 adjudicated files and show them how it would have done — is currently the strongest pre-sale mechanism in [agent-architecture.md](../agent-architecture.md) §8 and is written into MASTER-PLAN §7 as a proof commitment. If a financial-planning firm is required to purge client information after placement, the historical corpus may not exist in this vertical, or exists only in a degraded form.

It does not kill the mechanism. Three things need checking before we conclude anything, and none were checked in round 1:

1. **What exactly is the obligation?** Retention rules for advisors are usually the opposite of purge-on-completion — provincial insurance-council and MFDA/CIRO-style record-keeping rules generally *require* retention for years. It is plausible Ivan is describing a carrier portal restriction, a dealer/MGA policy, or a privacy practice rather than a legal purge. **We must not build a plan on a second-hand summary of a compliance rule.**
2. **Would a metadata-only backtest work?** Outcomes, timelines, document checklists and rejection reasons without client PII may be enough to measure the agent, and may sit outside whatever the restriction is.
3. **Does shadow mode substitute?** If history genuinely is unavailable, R1 shadow (agent decides on live work, nothing happens, we compare) becomes the *only* pre-trust evidence path in this vertical — which raises the value of shadow and lengthens time-to-proof.

**Action: this is now the highest-priority open question for this account, and a named risk against the backtest thesis generally.** Recorded as `risk.backtest_data_availability`.

### 2.5 The pain has no external deadline

> Ivan: *"There is no urgency for the client."*

Asked what got done late and what the consequence was, the honest answer was: nothing forces it. That is a genuine weakness in the pain profile. There is no carrier deadline, no funding clawback, no licensing penalty pushing the work — the cost lands entirely on Ivan's and Jonathan's evenings and on deals moving slowly. It is a real cost, but it is a *soft* one, and soft costs convert to purchase decisions less reliably than hard ones. Round 2 must find whether slow follow-up loses business, because "we close X% more if we follow up in 2 days instead of 10" is a hard number and "it's tedious" is not.

### 2.6 Adjudication was not tested — so the vertical criterion is unverified here

> Ivan (on what gets sent back, declined or held by carriers): *"Not looked into detail here."*

The adjudication section is the one instrument we have for testing `market.vertical_criterion`, and it did not run. We *believe* insurance brokerage has clean external adjudication (the carrier binds, declines, or requests more information), but for this customer we have not confirmed frequency, cost, or latency. **Until that is answered, Rise Above is an unvalidated instance of the criterion, not a proof of it.**

### 2.7 Systems — and a prior of ours that was wrong

| Layer | What they actually run |
|---|---|
| Quoting / illustration | **One portal per carrier, entered manually.** No comparison tool identified — *"not sure how they do comparison"* |
| Application submission | Carrier portal; client signs |
| Client record | **None.** Zoho CRM is lead management only |
| Documents | **Google Drive**, plus Excel trackers |
| Client communication / follow-up | **Email, WhatsApp, text** — three unstructured channels |
| Email / office | **Gmail and Google Workspace — not Microsoft 365** |
| E-signature | Zoho Sign / DocuSign |
| Accounting | QuickBooks |
| Marketing, calendar | Zoho |
| SOPs | Exist. Document requirements vary **by product and by client age/setup** |
| Automation tooling | None (no Power Automate) |
| **Credential ownership** | **Ivan holds and manages all credentials** |

Three consequences.

**(a) The O365 prior was wrong.** We had assumed Microsoft 365 as the adjacent stack for professional services; this firm is Google + Zoho + QuickBooks. Do not assume the office stack; ask.

**(b) There is no system of record, and that is good news twice over.** Nobody owns the client picture today — it is scattered across Drive, Excel, Gmail, WhatsApp and text. That is exactly the L1 unified business record, greenfield, with no incumbent to displace and no vendor whose terms can revoke it. It also means the "integrate, don't compete" framing barely applies here: there is nothing to compete with.

**(c) The credential answer is the opposite of the franchise problem.** Ivan owns the logins. There is no dealer, MGA or head office gatekeeper to negotiate with, which is the D8 blocker that could invert the whole CodeNinjas go-to-market. **On access, this is a materially easier first customer than our own dojo.**

### 2.8 Trust boundary — stated by the customer

> Ivan: *"There needs to be a human in the loop."* · Review is already practised, gated by *"the complexity of the product."* · *"Partners are OK with this."*

Nothing here conflicts with the autonomy ladder. The interesting detail is that their existing human-review threshold is **product complexity**, which is a ready-made rung boundary: simple products could reach suggest/autopilot sooner than complex ones. That is a per-workflow autonomy policy the customer already runs manually.

---

## 3. What we did not get

The walk-away one-pager is mostly empty, and it should be said plainly rather than papered over.

| Item | Status |
|---|---|
| Hours per week on the block, and who does them | **Missing** |
| Cost of that person; turnover history | **Missing** |
| What they have already tried, and what it cost | **Missing** — the second and third moves of the free-question sequence were not run |
| Rejection/adjudication frequency and cost | **Missing** (§2.6) |
| How they would know the work was done right | **Missing** — this is the agent's acceptance criterion |
| Onboarding/conversion cost equivalent | **Missing** |
| Association / study group / peer network | **Missing** |
| **Answer to the two-week ask** | **Not recorded** |
| Client-facing consequence of slow follow-up | **Missing** (§2.5) |

Round 1 established *what* the block is. It did not establish *how big*, *what it costs*, *how we'd be judged*, or *whether he'll let us do it*. Those are the four things a pilot decision needs.

---

## 4. Round 2 — the agenda

Ninety minutes, ideally with **Jonathan present**, since he does the work.

1. **Quantify the block.** For the last 10 completed placements: how many touches to collect documents, over how many days, on which channels, and how much of that was Ivan versus Jonathan. Ask to watch one live.
2. **The retention question, properly.** Not "are you allowed to keep it" but *"show me what exists 12 months after a placement, and tell me who told you what you can keep."* Get the actual rule — carrier, dealer, regulator or practice. This determines whether the backtest exists in this vertical.
3. **Adjudication.** What comes back from carriers, how often, how long it takes, what it costs. Run the section that didn't run.
4. **The commercial reality of slow follow-up.** Of applications started, how many stall or die, and what would change if follow-up were same-day.
5. **The document SOP.** Get the actual checklist logic — product × client age/setup → required documents. **This is the single most valuable artifact available from this relationship**, because it is L2 procedure written down and it is the thing an agent needs to run the block.
6. **The two-week ask.** Make it explicitly, and record the answer.
7. **Willingness to pay**, framed as Lassie framed it: what would this have to do before you'd pay anything at all.
8. **Ask about Focal directly.** *"Have you come across Focal? Has anyone on the team tried it?"* [Focal](https://meetwithfocal.com/) is an AI assistant for Canadian financial advisors, $5M raised, which already completes intake forms, auto-fills applications and drafts follow-up emails, and integrates with Zoho — the CRM Rise Above runs. It overlaps part of the block Ivan named. His answer is a free competitive read: if he has never heard of it, distribution in this vertical is still open; if he has tried it and dropped it, the reason is our specification; if he is using it, the block we picked is already partly served and we need a different entry point.

---

## 5. Recommendation

**Treat Rise Above as the leading candidate for first external design partner, not yet as a committed pilot.**

What makes them strong: a named, repeatedly-confirmed labour block; a two-person concentration of that labour; clean credential ownership with no gatekeeper; no incumbent system of record to displace; an existing SOP; a friendly relationship that buys us access to the real workflow; and a counterpart who has seen both sides of underwriting and will be a high-quality source of truth on what "good" looks like.

What is unproven: the size of the block in hours and dollars; whether the adjudication signal our whole vertical thesis depends on actually exists here; whether historical files exist for a backtest; whether soft, deadline-free pain converts to payment; and whether a firm of eight can pay enough to matter.

The honest framing for our own planning: this is a **co-development partner and context source** first, and a revenue customer second. The output we most want from them is the document-collection SOP, two weeks inside the real workflow, and a clear answer on data retention — in that order. Charging something small from day one, as Lassie insisted on, remains the right discipline even here, precisely because the relationship makes it easy not to.
