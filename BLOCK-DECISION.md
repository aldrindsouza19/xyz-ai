# Block decision + pilot rules

**Status: DRAFTED 2026-08-29 — awaiting founder signature. One line (§5) needs an afternoon of verification before it can be signed.**
> ✅ **Conforms to MASTER-PLAN v6.0.** Until this sheet is filled, the 90-day sequence, the eval set, the connectors, the submission research and the archetype design are all speculative — they are plans for an unchosen product. **Nothing in the build starts before this is signed.**

**Six lines. All of them are decisions, none is research.** The first four can be settled in one meeting; the fifth needs an afternoon of reading a counterparty's terms; the sixth is a list you write in ten minutes and then defend for a year.

---

## 1. The block

> **Vertical:** **Dental practices and clinics, Canada.** *(Founder decision, 2026-08-29.)*
> **Critical path:** **Claim rejection-and-recovery** — not initial submission. Initial submission is already automated by practice management software; the unsolved, expensive, hated part is what happens *after* the insurer says no.
> **In one sentence:** *"We take over **the rejected, short-paid and pended claim queue** for **Canadian dental practices and clinics**, end to end, and it is done when **the claim is paid in full or written off with a documented reason.**"*

**The path:** insurer responds → rejected / short-paid / pended → diagnose the reason code → correct → resubmit → chase → reconcile against payment.

**Why this block, and it is not the reason we used for the last two candidates:**

| Reason | |
|---|---|
| **The front door is already commoditised** | Founder's insight, 2026-08-29. Avoca proved that whoever owns the front office has a funded bridge into the back office. In dental the phone and the schedule are **already owned by practice management software and a crowded receptionist-tool field — none of it positioned to walk into claim adjudication.** The money path here is not downstream of anyone's beachhead |
| **Budget is proven, not hypothesised** | Dental billing outsourcing runs at **4–10% of collections or $4–12/claim**. We are not creating a budget line, we are displacing a known one |
| **Leakage, not acquisition** | A short-paid claim is margin lost on work already delivered and paid for. Invisible, which is why it is unautomated |
| **External adjudication** | The insurer pays or does not, with a dated EOB. Never self-graded |

> ### ⚠️ The trade we are accepting, stated so nobody discovers it later
> **This is the most contested of the five verticals.** **Lassie** holds $47M from a16z aimed at "high-volume dental admin labour" — our block. **Tali** is Canadian, SOC 2 Type II, PHIPA/PIPEDA-compliant with Canadian residency, was selected for the Canada Health Infoway scribe programme, and already ships government and insurance form automation. **We are trading an uncontested block for a proven budget, and taking a direct fight in an isolated block over an adjacent giant with a bridge into ours.** That is the correct trade, and it is still a trade.

**Superseded on this sheet:** ~~licensed childcare, BC~~ (rejected 2026-08-29 — best counterparty score of the five, attached to buyers with no budget) · ~~restoration~~ (rejected 2026-08-29 — sits directly on Avoca's expansion path, defended only by a substrate advantage that does not pay out for two years).

## 2. Success metric

> **One sentence:** **"Dollars recovered from the rejection and short-pay queue each month, with at least X% of recoverable claims paid in full within 60 days — and the office manager spends under 2 hours a month on that queue."**

Both halves are load-bearing. **Insurer payment against a dated EOB** is the external outcome — the counterparty grades us, never ourselves. **Under 2 hours** is the labour figure the price is a percentage of, and **it can only be captured cleanly during shadow**, before anything is automated.

**X is unset and is a founder decision** once we have a baseline recovery rate from a real practice. Setting it before we have seen a real queue would be inventing a number.

Format:## 3. Exception ownership for the pilot

> **Provisional rule (recommended default):** the customer's staff own exceptions. We measure exception **minutes per case** and build the exception taxonomy from what they handle. Ownership is revisited only once we have real rates.
> **Accepted / changed to:** **Accepted unchanged.** The centre's staff own exceptions for the pilot. We instrument **exception minutes per case** and build the taxonomy from what they actually handle. Ownership is revisited only when we have real rates — not before, and not in the sales conversation.

This is the conservative side of the fork, deliberately. It keeps the pilot honest about what the software actually removes, and it produces the two numbers the permanent decision needs. **Say it plainly to the pilot customer: we own the completion, they still own the exceptions.**

## 4. Adoption rules

> **Named owner-champion at the pilot firm:** **The practice owner or office manager — whoever personally owns accounts receivable and can name last month's write-off number from memory.** Named in writing before the pilot starts. *No champion, no pilot* is enforced, not aspirational.
> **What shadow gives the staff, in their words:** **"You stop writing off claims you could have collected."** Never "the assistant is learning how you work" — that sentence tells a billing coordinator they are training their replacement, and it is banned from every screen and every conversation.
> **Kill switch they can reach without asking us:** **A force-shadow toggle in the web app, on the block, one click, no confirmation dialog, immediate, without contacting us.** Reachable at 2am, and visible before they ever need it — a kill switch discovered during the incident is not a kill switch.

## 5. Submission permission for this block

> ### 🔴 Still the one line that is NOT decided — and the dental version is harder than the childcare version was.
>
> **Sanctioned path exists?** **UNVERIFIED.** Canadian dental claims move over **CDAnet**, administered by the Canadian Dental Association, with practices connecting through certified practice-management software rather than directly. Whether a third party may transmit on a practice's behalf, and under what certification, is unknown. Some insurers also run their own provider portals with separate terms.
> **Terms permit automated access?** **UNVERIFIED.**
> **Submitting party of record:** **The practice.** Always the dentist or the practice entity — a claim is made by the provider and cannot be assigned to us.
>
> **The task:** establish whether CDAnet certification is open to a third party, whether a delegated billing-agent role exists (the outsourced billing firms charging 4–10% must be operating under *some* sanctioned path — **find out which one, because that is our route**), and what each major insurer's portal terms say about automated access.
>
> **Plan for the likely answer.** If there is no path for us to transmit, **the product is preparation-to-resubmit with the practice filing**, and *"we own the outcome"* is reworded before any customer hears it. **We never defeat bot detection, and we do not discover this after building.**

## 6. Infrastructure decisions that cannot be deferred

> **Data residency:** **Canada, mandatory, no configurable alternative.** This is now **patient health information** — PHIPA in Ontario, PIPA in BC, PIPEDA federally. Canadian cloud region from the first deployment. Not a setting, not a roadmap item, not a per-customer option.
> **Audit-evidence trail from day one:** **Append-only event log from the first commit** — actor, action, timestamp, case, before/after, on every write including our own. **Start collecting evidence now; book the audit later.**
>
> **⚠️ This got materially more expensive with the dental decision.** Childcare data was enrolment records. Dental is PHI, and **Tali already holds SOC 2 Type II with Canadian residency** — which means buyers will ask us for it *by comparison*, not out of diligence. The compliance clock moved from prudent to **blocking**, and it starts the day the controls start operating, not the day we book the auditor.
>
> **And: the harness must be interpreted definitions, not application code (T-128).** AOPs, checks, extractors and archetypes stored and versioned as data the runtime reads. On this list because **it cannot be retrofitted** — extracting them from branching code later is a rewrite.

## 7. Kill-list — what we are deliberately not building

> **Not building, and saying so out loud:**
>
> 1. **The other four verticals.** No childcare, no insurance brokerage, no mortgage brokerage, no restoration — including for a customer who asks and has money.
> 2. **Initial claim submission.** Practice management software already does it. We start where the insurer says no.
> 3. **Any second clinic block.** Not scheduling, not recall, not treatment planning, not the front desk, not patient communication. **The front office is explicitly out — it is where Avoca-class competition lives and it is not our block.**
> 4. **A system of record.** We do not replace or duplicate the practice management system. We run a path across it.
> 5. **Clinical anything.** No notes, no scribing, no coding suggestions. That is Tali's ground and it carries a different regulatory burden.
> 6. **A mobile app.** A simple web app, per v6.0.
> 7. **Autopilot on anything touching a patient or money.** Permanent human approval, per §3 of the plan.
> 8. **Integrations nobody asked for.** A connector is built when a pilot customer's workflow needs it, never speculatively.
>
**This list exists because the second block will be requested before the first one has metrics** — usually by a prospect waving a cheque — and a written list is the only thing that survives that conversation.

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
