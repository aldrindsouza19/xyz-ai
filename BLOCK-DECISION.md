# Block decision + pilot rules

**Status: DRAFTED 2026-08-29 — awaiting founder signature. One line (§5) needs an afternoon of verification before it can be signed.**
> ✅ **Conforms to MASTER-PLAN v6.0.** Until this sheet is filled, the 90-day sequence, the eval set, the connectors, the submission research and the archetype design are all speculative — they are plans for an unchosen product. **Nothing in the build starts before this is signed.**

**Six lines. All of them are decisions, none is research.** The first four can be settled in one meeting; the fifth needs an afternoon of reading a counterparty's terms; the sixth is a list you write in ten minutes and then defend for a year.

---

## 1. The block

> ### ⛔ CHILDCARE REJECTED BY THE FOUNDER, 2026-08-29 — on the cash-poor objection, which was the risk this sheet itself flagged as fatal.
> The counterparty analysis below still stands and was the best of the five; it was simply attached to buyers without budget. **There is a real problem in childcare and we are not solving it first.** Live candidates are now **restoration** (uncontested in our landscape, jobs at $10–100K+, carrier as counterparty — the childcare logic minus the fatal flaw) and **dental claim rejection-and-recovery** (budget proven at 4–10% of collections, but Lassie at $47M and Tali already compliant). **The deciding input is access to a live restoration firm.** Retained below as reasoning, not as a decision.
>
> **Vertical:** ~~Licensed childcare, British Columbia first.~~ **SUPERSEDED — see above.**
> **Critical path:** **The monthly provincial funding submission** — CWELCC fee reduction, CCFRI, ECE Wage Enhancement, and the attendance/enrolment reporting they all depend on. One path, four claims that share a data spine.
> **In one sentence:** *"We take over **the monthly provincial funding submission** for **licensed BC childcare operators**, end to end, and it is done when **the ministry has accepted that month's submission without a correction request.**"*

**Why this one, on the sheet's own three criteria:**

| Criterion | Why childcare wins |
|---|---|
| **Uniform procedure** | **The strongest counterparty score of all five candidates.** A provincial ministry authored the spec, adjudicates correctness, and imposes it *identically on every licensed centre in the province.* This is the criterion we said predicts whether a package generalises — and no other candidate comes close. Ontario becomes a package variant, not a rewrite |
| **Verifiable outcome** | Accepted / adjusted / rejected, with a dated ministry response. Externally graded, never self-graded |
| **Access** | The buyer is an owner-operator of a small kids-facing business in the Tri-Cities, managing parent billing and provincial paperwork — **the founder is that persona**, in that network, in that city. Licensed centres are a public list |

**And the competitive reason, which is the one that actually decides it:**

> **Every other candidate has a funded incumbent already inside it.** Dental has **Lassie** — $47M from a16z, aimed at *exactly* this block ("high-volume dental admin labour") — plus **Tali**, Canadian, SOC 2 Type II, PHIPA/PIPEDA with Canadian residency, already shipping government-and-insurance form automation. Insurance and advisory have **Focal**. Nobody is in Canadian childcare funding administration, and the reason is structural: **CWELCC does not exist in the United States**, so the funded US entrants cannot casually walk in. It is the only one of the five where our lack of scale is not immediately fatal.

**The objection this loses on, stated plainly:** *money per account.* Dental billing outsourcing runs at 4–10% of collections — thousands per month per practice. Childcare has no comparable anchor and government-funded centres are cash-poor. **This is the real risk and it is why the block is the whole funding path rather than one form**, and why multi-site operators (3–8 centres, one admin drowning) are the intended first customer rather than the single independent centre.

> **The kill trigger, set in advance:** if week-one discovery shows a single-site centre spends **under 10 hours a month** on this path, the block is wrong. Switch to **dental claim rejection-and-recovery** and accept the fight with Lassie, because at 4–10% of collections that fight is at least worth having.

Candidates, from v6.0: clinic/dental billing and claims submissions · childcare CWELCC monthly funding submission · insurance brokerage carrier application and document chase · mortgage brokerage lender application and follow-up · restoration insurance claim preparation and submission.

**Choose on:** how fast we can get inside the real work (access beats theory), how verifiable the outcome is, and how uniform the procedure is across firms. **Not** on market size — every one of these is big enough.

## 2. Success metric

> **One sentence:** **"The centre's monthly provincial funding submission is accepted by the ministry with no correction request, on or before the deadline, in at least 95% of months — and the person who used to prepare it spends under 30 minutes on it."**

Both halves are load-bearing. **Ministry acceptance** is the external outcome — the counterparty grades us, we never grade ourselves. **Under 30 minutes** is the hours figure the price is 20% of, and it can only be captured cleanly during shadow, before anything is automated.

Format: *verifiable external outcome + hours removed from the owner or admin.* If it cannot be measured from the counterparty's response and a clock, it is not the metric.

## 3. Exception ownership for the pilot

> **Provisional rule (recommended default):** the customer's staff own exceptions. We measure exception **minutes per case** and build the exception taxonomy from what they handle. Ownership is revisited only once we have real rates.
> **Accepted / changed to:** **Accepted unchanged.** The centre's staff own exceptions for the pilot. We instrument **exception minutes per case** and build the taxonomy from what they actually handle. Ownership is revisited only when we have real rates — not before, and not in the sales conversation.

This is the conservative side of the fork, deliberately. It keeps the pilot honest about what the software actually removes, and it produces the two numbers the permanent decision needs. **Say it plainly to the pilot customer: we own the completion, they still own the exceptions.**

## 4. Adoption rules

> **Named owner-champion at the pilot firm:** **The owner-operator or centre manager — the person who personally loses the evening when the submission is late.** Named in writing before the pilot starts. *No champion, no pilot* is enforced, not aspirational.
> **What shadow gives the staff, in their words:** **"You stop finding out in week three that a claim was short."** Not "the assistant is learning how you work" — that sentence tells a staff member they are training their replacement, and it is banned from every screen and every conversation.
> **Kill switch they can reach without asking us:** **A force-shadow toggle in the web app, on the block, one click, no confirmation dialog, effective immediately and without contacting us.** They can reach it at 2am. It is visible before they ever need it — a kill switch discovered during the incident is not a kill switch.

## 5. Submission permission for this block

> ### 🔴 This is the one line that is NOT yet decided, and it must be before signature.
>
> **Sanctioned path exists?** **Presumed none — UNVERIFIED.** BC's childcare funding portals are assumed to be human-facing web submission with no published API or partner programme. *This has not been checked.*
> **Terms permit automated access?** **UNVERIFIED.** Requires reading the portal's terms of use.
> **Submitting party of record:** **The centre.** Always the licensee, never us — a funding claim is made by the licence holder and cannot be assigned.
>
> **The task, and it is an afternoon:** read the terms of the actual submission portal and confirm three things — whether automated submission is permitted, whether a delegated-access role exists for a bookkeeper or third-party administrator, and what the correction procedure is when a submission is wrong.
>
> **Plan for the likely answer.** If there is no sanctioned path, **the product for this block is preparation-to-submit with the centre filing**, and the sentence *"we own the outcome"* is reworded before any customer hears it. That is not a failure case — a delegated-administrator role is common in provincial systems and is a perfectly good path — but **we never defeat bot detection, and we do not discover this after building.**
> **If the answer is no:** the product for this block is preparation-to-submit with a human filing, and *"we own the outcome"* is reworded before anyone hears it.

## 6. Infrastructure decisions that cannot be deferred

> **Data residency:** **Canada, mandatory, no configurable alternative.** Children's enrolment data plus provincial funding claims — there is no version of this where the data sits in a US region. Canadian cloud region from the first deployment. **Not a setting, not a roadmap item, not a per-customer option.**
> **Audit-evidence trail from day one:** **Append-only event log from the first commit** — actor, action, timestamp, case, before/after, on every write including our own. **Start collecting the evidence now; book the audit later.** Tali already holds SOC 2 Type II — an enterprise buyer's questionnaire cannot be answered retroactively, and the clock only counts from the day the controls started operating.
>
> **Add: the harness must be interpreted definitions, not application code (T-128).** AOPs, checks, extractors and archetypes are stored and versioned as data the runtime reads. This belongs on this list because **it cannot be retrofitted** — extracting them out of branching code later is a rewrite. Everything in §M of the tech requirements depends on getting this right before the first line.

## 7. Kill-list — what we are deliberately not building

> **Not building, and saying so out loud:**
>
> 1. **The other four verticals.** No dental, no insurance brokerage, no mortgage brokerage, no restoration — including for a customer who asks and has money.
> 2. **Any second childcare block.** Not parent billing, not waitlist management, not staff scheduling, not licensing inspections. **One block.**
> 3. **A system of record.** We do not store what the centre's existing software stores. We run a path across it.
> 4. **Ontario, or any second province,** until BC has a signed customer with metrics.
> 5. **A mobile app.** A simple web app, per v6.0.
> 6. **Autopilot on anything touching money or a parent.** Permanent human approval, per §3 of the plan.
> 7. **Integrations nobody asked for.** A connector is built when a pilot customer's actual workflow needs it, never speculatively.
>
> **This list exists because the second block will be requested before the first one has metrics** — usually by a prospect waving a cheque — and a written list is the only thing that survives that conversation.

Everything not in the chosen block. Write it down and publish it, because the second block will be requested before the first one has metrics, and the written list is the only thing that survives that conversation.

---

## What this unlocks the moment it is signed

| Then | Becomes possible |
|---|---|
| AOP v0 + authority map | From real procedures, for a real block |
| Case schema, audit schema, allow-list schema | The three objects in [study-plan](study-plan.md) Module 1 |
| Eval set | 20–50 historical cases *of that block* — or live shadow only, if the firm cannot retain files |
| Hours-baseline capture | Designed into the shadow interface **before** shadow starts, because that is the only clean baseline we ever get |
| Submission and compliance research | Scoped to **one** counterparty instead of a five-vertical programme |

## What stays parked until after the first shadow case

Communication-design depth · package promotion criteria · the full roles matrix · sub-agents · multi-vertical compliance · everything in [design-gaps](design-gaps.md) Tier C.

---

**The honest framing:** the thinking is ahead of the commitment. Every further refinement of mechanism is polish on a plan for a product nobody has chosen yet. This sheet is the cheapest thing in the repository and the only one that changes that.
