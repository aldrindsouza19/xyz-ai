# Interview guide — mapping a vertical onto the case model

**v0.1 · 2026-08-11 · Living document — updated every QA session**
> ✅ **Conforms to MASTER-PLAN v6.0** and [DESIGN-BRIEF](../DESIGN-BRIEF.md) v1.3. Written to be used in the room. Every question exists to fill a specific field or settle a specific design decision, and each is tagged with what it feeds.
>
> **Sync rule:** these three documents move together — [tech](tech-requirements.md) · [product & UX](product-requirements.md) · [interview guide](interview-guide.md). Every requirement carries an ID and a source. If one changes, check the other two in the same edit.

**Source key:** `M1.1` = Module 1 item 1 (case state) · `QA` = founder QA session · `FIELD-01` = interview 01, the financial planning firm

---

## How to use this

This is **not** the labour-block discovery interview ([customer-interviews.md](../customer-interviews.md) is that one, and it comes first). This is the **second conversation**, after a block is chosen: mapping how that vertical's reality fits the case model, so we can write the AOP and the schema.

Bring the field list in section B. Walk it. Where they say *"that doesn't apply"* or *"we have three of those"*, that is the finding.

---

## A. The five questions that shape everything

| ID | Question | Fills |
|---|---|---|
| **Q-01** | **"Walk me through one complete piece of this work, start to finish. When does it begin, and how do you know it's finished?"** — then: *is that one thing, or several?* | **What is one case.** The grain decision. `T-04` |
| **Q-02** | **"Tell me every way one of these starts."** Push for all of them: a client calls, an email arrives, a portal notifies you, a date rolls over, a colleague hands it over | **Triggers.** `T-26`, `P-08` |
| **Q-03** | **"Who or what is this work *about*?"** A person, a household, a business, a property, a child, a job site | **The entity.** `T-01` |
| **Q-04** | **"How do you know two pieces of paper are about the same client?"** What number, what reference, what do you actually look at | **Identifiers and resolution.** `T-02`, `T-27` |
| **Q-05** | **"Who decides it was done correctly, and how do you find out?"** | **The adjudication event.** Confirms the vertical qualifies at all |

## B. The field walk — groups explained, and what to ask

For each group: what it is, why we need it, and the question that fills it.

### 1. Identity
*Which entity this is about, and every way the outside world refers to them.*
> **Ask:** "What identifiers exist for a client here — a policy number, a file number, an account, a health number? Which one is reliable? Which one changes? What do you do when a document arrives with only a name on it?"
> **Watch for:** identifiers that only exist *after* submission. Those cannot be used to create or match, only to attach later.

### 2. Position
*Which procedure this case follows, which version of it, and where it has got to.*
> **Ask:** "Is the process the same for every client, or are there variants? What makes one different — the product, the client's situation, the counterparty?"
> **Watch for:** variants that are really separate blocks, and variants that are really archetypes.

### 3. The checklist
*Every item that must be collected or produced, and the state of each.*
> **Ask:** "What has to be gathered before this can be submitted? Does that list change depending on anything? Who supplies each item — the client, you, a third party?" Then: **"Can one document satisfy two different files?"**
> **Watch for:** the answer to the last question. It decides whether artefacts sit on the entity (`T-05`) and whether the product ever asks a client twice.

### 4. External state
*What was submitted, to whom, when, their reference, and their verdict.*
> **Ask:** "What exactly do you send, and how? What comes back, in what form, and how long does it take? What are all the possible answers — approved, denied, returned for more information, partial?"
> **Watch for:** verdicts that arrive by email rather than in a portal, and verdicts with no notification at all.

### 5. Timers
*What each case is waiting on, since when, and when to chase.*
> **Ask:** "When you're waiting on someone, how long before you chase? Is that a rule, a feeling, or a deadline someone else set? What happens if it's late — does anything actually go wrong?"
> **Watch for:** *"there's no urgency"* — the founder's answer. Soft deadlines mean the value is cycle time, not penalty avoidance, and that changes the pitch.

### 6. Decisions
*Every proposal, what the human did with it, and why.*
> **Ask:** "Where in this do you use judgment that you wouldn't want handed to anyone junior?"
> **Watch for:** the step they protect. That step is guidance-only forever. the founder's was the affordability read.

### 7. Mode and meters
*Autonomy level per step; cycle time and exception minutes.*
> **Ask:** "If something did this for you, which parts would you want to see before it happened, and which would you be happy to just find done?"
> **Watch for:** the answer differs by step, which is why mode is per-path (`T-15`).

## C. Exceptions and change

| ID | Question | Fills |
|---|---|---|
| **Q-06** | **"What gets sent back, and why?"** Get every reason, with rough frequency and what it costs to fix | Exception taxonomy → the authority map's must-ask column |
| **Q-07** | **"When it comes back wrong, who fixes it and how long does it take?"** | Exception ownership evidence, cost per case |
| **Q-08** | **"When the rules change, how do you find out?"** A bulletin, an email, a rejected file, a colleague | Rule-change monitoring source (`T-23`) |
| **Q-09** | **"Has a submission ever been wrong after it went in? What did you have to do?"** | Withdrawal/correction procedure — usually there is no undo |
| **Q-10** | **"Who is allowed to submit this?"** Must it be the licensed person, and does anyone check | Submission model, party of record |
| **Q-11** | **"If a step in this process were wrong or missing, what would you want to do about it?"** | Validates the flag → review → version loop (`T-22`) rather than assuming it |

## C2. Channels and contact

| ID | Question | Fills |
|---|---|---|
| **Q-12** | **"How do you actually reach clients — email, text, phone, something else? Does it vary by client, or by how urgent it is?"** | Firm-level channel connections (`T-38`) |
| **Q-13** | **"Has a client ever asked you not to contact them a particular way? What did you do about it?"** | Entity-level consent state (`T-41`, `P-21`) |
| **Q-14** | **"When you send something and hear nothing back — how do you know it even arrived?"** | Delivery status and the silent-bounce failure (`T-40`, `P-22`) |
| **Q-15** | **"Who does the message come from — you personally, a shared inbox, the firm?"** | Sender identity, and whether the agent can send as anyone at all |

## C3. Learning and uncertainty

| ID | Question | Fills |
|---|---|---|
| **Q-16** | **"If something we did was wrong, would you tell us — or just fix it and carry on?"** Most people say fix and carry on. That is the honest answer and it is why overrides must be captured silently (`T-42`) | Validates that the loop cannot depend on the flag button |
| **Q-17** | **"When you're not sure about something in this process, what do you actually do — ask someone, look it up, or make a call and move on?"** | Maps the human's own uncertainty behaviour, which is the behaviour the agent has to imitate (`T-49`) |

## C4. Building AOP v0

| ID | Question | Fills |
|---|---|---|
| **Q-18** | **"Show me the last three you did — walk me through each one, clicking through what you actually clicked."** Not a description; the real thing | The state machine and the step list |
| **Q-19** | **"Where do the rules for this come from — is there a document, a portal page, a bulletin you get?"** | The authoritative source, and the rule-change monitoring point |
| **Q-20** | **"If I did this and got one thing wrong, which thing would be worst?"** | Critical-miss definitions and the must-ask column |
| **Q-21** | **"Which parts of this are the same for every firm doing it, and which are just how you do it?"** | The package/tenant split — the single most important boundary in the build |

## C5. Running a capture session

Not a question list — a session protocol.

- **Three real cases, not a demo.** A walkthrough of what they'd *like* to do is worth nothing.
- **Ask them to narrate throughout.** Explain that you want the reasoning, not just the clicks. This is the single highest-value instruction in the session.
- **Interrupt only to ask "why did you do that?"** — never to correct or suggest.
- **Redaction on and visible**, and show them what was captured before it is used anywhere.
- **Afterwards, ask the one question capture cannot answer:** *"Of those three, none went wrong. Tell me about one that did."*

## D. Numbers to leave with

Not optional — these are the pilot's baseline and the price depends on them.

- Cases per month, per firm
- Minutes per case, split by who does them
- How many cases come back, and how often twice
- Days from start to verdict, today
- What one stalled case costs

---


## Filling the authority map — Q-22 to Q-26

> **The four inputs that cannot be derived from outside (T-164).** Ask these in the practice, about their own last three months — never in the abstract.

| ID | Question | What it fills |
|---|---|---|
| **Q-22** | *"Walk me through the last claim that came back rejected. What did you change, and did you check with anyone before sending it back?"* | The real **allowed** column — what staff already do without asking is the honest baseline, and it is almost always wider than anyone would state as policy |
| **Q-23** | *"Which parts of a claim can your billing person change on their own, and which ones need the dentist?"* | **Where the administrative/clinical line actually falls** — the lowest-confidence row in the draft map |
| **Q-24** | *"Who signs off on a resubmission? Does that change with the dollar amount? Who can write one off?"* | **P-50's role routing.** Listen for the threshold — it is rarely written down and always exists |
| **Q-25** | *"Tell me about a claim that went out wrong. What happened, and what did you change afterwards?"* | **The must-never column, written from experience rather than from our imagination.** Every practice has this story. It is the single most valuable question on this page |
| **Q-26** | *"Has an insurer ever come back to you about how something was coded?"* | Whether the **upcoding risk (T-161)** is theoretical here or something they have personally been near. Their reaction also tells you how the prohibition should be explained in the sale |

## Open interview questions

- How to ask about hours without it feeling like a time-and-motion study — the framing matters more than the question.
- Whether to walk the field list with the owner or with the person who does the work. Probably the second, with the owner present.
