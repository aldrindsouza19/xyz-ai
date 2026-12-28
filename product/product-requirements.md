# Product and experience requirements

**v0.1 · 2026-08-11 · Living document — updated every QA session**
> ✅ **Conforms to MASTER-PLAN v6.0** and [DESIGN-BRIEF](../DESIGN-BRIEF.md) v1.3. Written as product manager and consumer-grade UX designer. What the operator sees, and the experience rules that outrank a feature request.
>
> **Sync rule:** these three documents move together — [tech](tech-requirements.md) · [product & UX](product-requirements.md) · [interview guide](interview-guide.md). Every requirement carries an ID and a source. If one changes, check the other two in the same edit.

**Source key:** `M1.1` = Module 1 item 1 (case state) · `QA` = founder QA session · `FIELD-01` = interview 01, the financial planning firm

---

## A. The governing principle

> **The record is the trust surface; the agent is the labour.**
>
> Two tests establish this. *If the agent vanished but the case view stayed accurate*, would they still pay? Probably a little — nobody today can answer "which of my forty open files is waiting on what, and for how long." *If the agent were perfect but the case view were wrong*, would they stay? No, and fast — because **the record is the only thing they can check the agent against.** The agent's work is invisible; the case view is the evidence of it.
>
> **Consequence: build the record to be right first and let the agent fill it.** Never let the record fall out of the agent's logs as a side effect.

| ID | Requirement | Source |
|---|---|---|
| **P-01** | **Shadow mode must render an accurate, useful case view even though the agent is not acting.** This makes shadow valuable on day one rather than a free trial the customer has to be talked into — and it is the single strongest answer to the adoption problem | QA |

## B. The two screens

| ID | Requirement | Source |
|---|---|---|
| **P-02** | **Home is a case list**, sorted so anything needing the operator is at the top. Columns: entity · what it is waiting on · how long · next action · status | M1.1 |
| **P-03** | Filters mirror how they already think, not how we store it: *waiting on the client · waiting on the counterparty · needs my approval · stalled* | M1.1 |
| **P-04** | **Case detail shows exactly five things**: checklist with per-item state · what is missing · the proposed next action · accept / edit / reject / escalate · short history. If it needs a sixth, cut a field instead | M1.1 |
| **P-05** | **Every waiting item shows how long it has been waiting, prominently.** This is the number that makes the product feel alive and the spreadsheet feel dead | M1.1 |
| **P-06** | **No AOP selector, no step selector, no configuration surface for the operator.** If a childcare director is asked to choose a procedure version, we have built enterprise software and lost | QA |
| **P-07** | Target: a manager understands case state **in seconds**. If it needs a walkthrough, cut fields — do not write a tooltip | DESIGN-BRIEF |

## C. Creation and identity

| ID | Requirement | Source |
|---|---|---|
| **P-08** | **Case creation requires no form.** A case appears because something happened — an application was opened, an email arrived, the month rolled over | M1.1 |
| **P-09** | The **unmatched tray** is the one and only place a human assigns identity. It shows ranked candidates and a confidence score, and it is a designed screen with a clock — **not an error state** | M1.1 |
| **P-10** | **Never ask a client twice for the same document.** The visible consequence of artefacts living at entity level, and the single most recognisable improvement to the person doing the chasing | QA, FIELD-01 |

## D. Adoption — staff, not just the buyer

| ID | Requirement | Source |
|---|---|---|
| **P-11** | Value is framed and built for the person doing the work: **fewer repeat chases, fewer gaps found late, less rework, a clear view of what is outstanding.** Never *"the assistant is learning how you work"* — same mechanism, opposite reception | DESIGN-BRIEF v1.3 |
| **P-12** | **Force-shadow kill switch reachable by staff without contacting us.** If they believe they can stop it, resistance drops; if they suspect it continues regardless, they fight it and they win, because they control the inputs | DESIGN-BRIEF v1.3 |
| **P-13** | **"Flag this step"** available from any case in one click, capturing the case as evidence. The operator is never blocked: they flag, override, and carry on | QA |
| **P-14** | **Flag turnaround is visible to the person who raised it.** *"You told us Tuesday, it shipped Thursday"* is what keeps them using the product instead of routing around it | QA |
| **P-15** | Pilot precondition, not a product feature: a **named owner-champion** who reviews shadow output themselves. No champion, no pilot | DESIGN-BRIEF v1.3 |

## E. The flag loop is a product surface, not a support queue

> **The compounding failure:** no visible response → staff work around it → work happens outside the case view → the record is wrong → the trust surface breaks → abandonment. Every step follows from the one before, and it starts with silence.

| ID | Requirement | Source |
|---|---|---|
| **P-16** | A flag has a **visible lifecycle**: immediate acknowledgement with a reference · a status the flagger can see (received / reviewing / shipped / declined) · notification when it ships, **showing what changed** | QA |
| **P-17** | **Declines carry a reason.** *"We checked — it's correct, because X"* builds more trust than silence, and costs one sentence | QA |
| **P-18** | The firm can see **its own flags** and what happened to them. Contribution is visible to the people who contributed | QA |
| **P-19** | Flag-to-resolution turnaround is **measured**, and it is a leading indicator of adoption health | QA |

## F. Channels

| ID | Requirement | Source |
|---|---|---|
| **P-20** | Channel setup is a **connection step, not configuration** — *"connect your email", "connect your text number"* — same shape as connecting an accounting system. This is why it does not violate P-06 | QA |
| **P-21** | **Consent and opt-out state is visible per client**, and a withdrawn channel is visibly unavailable rather than silently skipped | QA |
| **P-22** | When a message fails to deliver, **the operator sees it on the case** — not buried in a log. A silent bounce is indistinguishable from a client ignoring you, and they need different responses | QA |

## F2. The admin surface, and its limits

| ID | Requirement | Source |
|---|---|---|
| **P-23** | Onboarding **is**: connect systems, confirm people and roles, confirm counterparties from a package list, register bounded private rules. Onboarding **is not**: define fields, design a workflow, add or reorder steps, edit an AOP | QA |
| **P-24** | **Never require a button press for the product to learn.** Overrides are captured silently; the flag button exists to capture *intent and reason*, not to be the learning channel | QA |
| **P-25** | **Uncertain proposals are visibly marked in the case view**, so the operator knows where to look first rather than reviewing everything equally | QA |

## F3. The correction experience — how a user actually contributes

> **The design rule: the override *is* the interaction.** Nothing about improving the product may cost the operator a separate task. Everything below is either free or one tap, and none of it blocks.

| ID | Requirement | Source |
|---|---|---|
| **P-26** | **The edit is the capture.** the founder adds "two years of tax returns" to the checklist and saves. That is the whole required interaction — the typed diff is recorded silently | QA |
| **P-27** | **Reason capture is one tap, after the save, and dismissible.** A small row of preset chips — *missing for this client type · client-specific · the counterparty requires it · our firm always does this · other*. Never a form, never a blocker. This is what supplies the reason code that makes clustering fast | QA |
| **P-28** | **If they tap "our firm always does this", offer the private rule inline**: *"Always add this for self-employed clients? [Yes, for our firm] [Just this case]"*. Bounded private-rule registration at the exact moment of intent — the only moment they will ever be willing to do it | QA |
| **P-29** | An **Improvements view** shows what this firm has changed or flagged, its status, and what shipped. Grouped by outcome, not by ticket. It is a contribution record, not a support queue | QA |
| **P-30** | **When a change ships, tell them in the workflow, not in an inbox.** On the next case where it applies: *"Checklist updated — tax returns now included for self-employed clients. You suggested this on 4 August."* **In-context, at the moment they see the benefit** — which is worth more than any email and costs less attention | QA |

## F4. AOP review by practitioners

| ID | Requirement | Source |
|---|---|---|
| **P-31** | A practitioner must be able to **read and check the AOP against reality without reading code**. Practitioner validation is the quality mechanism for the whole package; if only engineers can read it, it is only ever checked by people who do not know the job | Research |
| **P-32** | When an AOP version is in **canary**, the operator is not told which cases are on which version — they see a consistent product. Canary is our concern, not theirs | Research |

## F5. Three interfaces, none of them a workflow builder

| ID | Requirement | Source |
|---|---|---|
| **P-33** | **AOP authoring UI — internal only.** Visual, validated, versioned. We author AOPs and need tooling; the customer never sees it | QA |
| **P-34** | **AOP review UI — for the practitioner.** Renders the AOP as *their* procedure, in their language, and lets them say "that is wrong." **Review, never edit.** This is the highest-leverage interface we have not built, because it is how an AOP gets validated by someone who actually knows the job | QA |
| **P-35** | **Correction chips — for the operator.** Already specified (P-27, P-28). This is procedure extraction one override at a time | QA |

**Still not built, deliberately:** a step editor, a workflow designer, or any surface where a customer defines their own procedure.

## F6. Onboarding — four steps, none of them configuration

| ID | Requirement | Source |
|---|---|---|
| **P-36** | **1. Connect** — email, calendar, drive, CRM, and any counterparty system that permits it | QA |
| **P-37** | **2. Observe** — *"record yourself doing three of these."* Redaction on by default, visibly on, and the practitioner can see what was captured before it is used | Research |
| **P-38** | **3. Confirm** — *here is what we saw: these systems, these people, these steps.* Correct anything wrong. **This is the practitioner review UI (P-34) doing double duty**, which makes it the first interface to build | QA |
| **P-39** | **4. Shadow starts.** No configuration screen appears at any point in this sequence | QA |
| **P-40** | Because shadow runs at level-3 access, **a customer with no API access can still start.** Never let "they have no integrations" disqualify a pilot — it changes the ramp, not the possibility | QA |

## F7. Getting artefacts in, without an integration

| ID | Requirement | Source |
|---|---|---|
| **P-41** | Three ways in, none requiring an install: **drag onto the case** · **forward to the case's own email address** · **connected drive**. No desktop agent watching folders in v1 | QA |
| **P-42** | **The per-case email address is the escape hatch that makes the product work everywhere.** Any document, from any system, from a phone, without us having built anything for that system | QA |
| **P-43** | **Buy capture tooling from firm #1** *(revised 2026-08-11 — the earlier "wait until firm #4" was wrong on the arithmetic).* Per-seat SaaS against a day of founder time, and the structured output feeds our model directly over API/MCP, which removes the transcription pass entirely rather than just tidying it | Research |
| **P-43b** | **Capture the narration separately.** Screenshot-and-text capture tools do not record audio, so run the session on a recorded call alongside. **The call gives the *why*, the capture tool gives the *what*, aligned by timestamp.** Both are near-free and neither substitutes for the other | Research |

## F8. The shadow experience

| ID | Requirement | Source |
|---|---|---|
| **P-44** | **The extension is a heads-up display first, an observer second.** A side panel showing case state *inside the counterparty's portal* delivers the record's value at the moment of need, on day one, with no automation promised. The pitch: *"install once — it shows you where each file stands while you work, it learns while it watches, and later it does the work with you"* | QA |
| **P-45** | **In shadow, the proposal is revealed only after the human has acted** — never before. Anchoring destroys the measurement, and the reveal-after moment is also the natural place to say *"actually that's wrong, because…"* | QA |
| **P-46** | Cases in shadow appear **normally** in the case list with a small mode chip. Shadow is not a separate section of the product — the record is already the value | QA |
| **P-47** | A **per-step comparison view**: what you did, what we would have done, match or differ. Available in the web app and in the extension panel | QA |
| **P-48** | **A weekly digest**, in plain numbers, ending with where the agent most often differs. This is what makes graduation a conversation the customer starts | QA |

## G. What we will not build

Configuration screens · an AOP editor · a workflow designer · per-customer checklist builders · anything that makes the customer responsible for the procedure. **All of these turn the product back into a project**, which is the exact trap the plan exists to avoid.

---


## The authority map as an interface — Module 1, item 3

> **The screens are a rendering of the authority map.** Written before any UI, because otherwise authority becomes an accident of a design session.

| ID | Requirement | Source |
|---|---|---|
| **P-49** | **Each authority column implies exactly one surface.** *Must-ask* → an approve / edit / reject surface. *Allowed* → an after-the-fact reveal surface, so nothing the agent did on its own is ever a surprise. *Must-never* → **no surface at all**; it must not appear greyed out, disabled or "available on request", because a visible-but-blocked control reads as a feature we are withholding rather than a line we do not cross | Module 1.3 |
| **P-50** | **Must-ask names a role, not "a human."** The approver differs by consequence — a billing coordinator on a $40 administrative resubmission, the practice owner on anything above a dollar threshold. **Routing every approval to one person makes approval a rubber stamp within a week** | Module 1.3 |
| **P-51** | **Where a must-never boundary is reached, the product explains rather than blocks silently.** The agent surfaces *"this claim looks like it was coded wrong — this is for the dentist to decide"* and routes it. A dead end with no explanation reads as a broken product; a routed hand-off reads as judgement | Module 1.3 |
| **P-52** | **Graduation from must-ask to allowed is visible to the customer before it happens, never after.** The ladder is a trust mechanism, and a permission that widens without the customer noticing destroys exactly the trust it was meant to build | Module 1.3 |

## Open product questions

- What does the operator see when the agent is in shadow — the proposal, or nothing? Showing it builds trust but invites "why didn't you just do it."
- Does the case list need a per-person view (my cases) before roles exist? Probably yes even in a firm of two.
- Where does hours-baseline capture live in the UI without feeling like a timesheet?
