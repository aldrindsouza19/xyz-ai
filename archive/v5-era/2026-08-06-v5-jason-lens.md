# v5.0 read through Jason's lens

**2026-08-06 · Internal adversarial review · NOT outside feedback**
> 🗄️ **Historical.** This reviewed MASTER-PLAN v5.0, which the founder replaced with v6.0 on 2026-08-06. Several findings were addressed by the redraft itself. Kept as a record of the critique.


> ⚠️ **This is a simulation, not evidence.** It was written by the same author who wrote v5.0, applying Jason's recorded criteria from [FEEDBACK-LOG F1 and F4](../FEEDBACK-LOG.md) and the cold-read panel (F5). **It does not belong in FEEDBACK-LOG and must never be cited as something Jason said.** An author reviewing their own document is the weakest form of review there is. The real version costs one email.

Jason's standing criteria, from the record: can a working developer restate it after one read · are the competitors the software small businesses actually run · why not just do this by hand in Airtable · stop overbuilding, take it to customers · the moat is relationships, customers, taste and execution speed, not technology · founder-market fit is the thing a VC buys.

---

## His four original complaints — status

| | Complaint (v3) | v5.0 |
|---|---|---|
| 1 | *"Did you just send me AI generated slop?"* — wants one concise paragraph on the main idea | **Fixed.** Opening paragraph is plain and the category-diagram sentence is gone and linted |
| 2 | Competitors are the software small businesses actually run — Vagaro, Toast, Jobber, Brightwheel | **Fixed and then some.** §6 names them, plus their shipped assistants, plus Focal in our own first trade |
| 3 | Split the document by audience | **Half fixed.** The memo exists. But see objection A |
| 4 | *"You can do a lot of this by hand in Airtable or Glide"* | **Argued, not settled.** §8 names the wall. See objection B |

---

## What he would say about v5.0

### A. *"It still says 'for the founding team' and there is no team in it."*

His sharpest structural point from the panel, and **v5.0 does not fix it.** No names. No headcount. No who-writes-what. No weeks. No budget. §9 is a direction, not a plan. The build sequence lives in `agent-architecture.md`, which this document does not tell him to go read for that purpose.

So the document with "for the founding team" in the header is still a well-written investor narrative. Either retitle it, or add the section only a founding team needs: who does what, what gets built in the first twelve weeks, what we are deliberately not building, and what the open arguments are.

**Verdict: real, unfixed, cheap to fix.**

### B. *"You promised me the DojoOS numbers two versions ago."*

§4 says, in bold: *"What we owe every reader and do not yet publish…"* He read a version of that sentence in v4.1 too.

His line would be that writing "we owe you numbers" twice is worse than writing it once, because the second time it stops reading as candour and starts reading as a habit. **Either produce the table or stop putting DojoOS forward as evidence.** It is the only real asset in the document and it is still described entirely in inputs — several years of data, a few thousand records, a low monthly opex — none of which is an outcome.

**Verdict: real. This is D7 and it has been open since the cold-read panel.**

### C. *"You've narrowed to five and you still haven't picked one."*

§4 lists five trades, then says the second is undecided. He would count: one prototype, one interview, zero paying customers, five trades, nine sections. **The plan grew faster than the evidence.**

He would also point out that §4's honesty about D13 is the right instinct pointed at the wrong reader — a founding team resolves that in a meeting, it doesn't publish the indecision in the plan.

**Verdict: fair. The openness is right for now, but it has a short shelf life.**

### D. *"This is still overbuilt."* — his signature critique

Shadow mode. An autonomy ladder with four rungs. Declared action spaces. Approval queues. Action logs. A reviewed component library. A gate with a denominator and a flagging test. **For a company with zero customers that has not yet done the job by hand once.**

The counter is real — in a regulated trade you cannot retrofit governance, and Focal's compliance posture proves the bar. But he would say: none of that is needed for the two weeks of doing an insurance broker's document chasing by hand, which is the next actual step, and which nobody has done yet.

**Verdict: partly fair. The architecture is defensible; leading with it in the founding-team document is not.**

### E. **The objection I think he would actually spend the hour on — and the plan does not answer it.**

§2 names the first block for insurance as *"collecting the information and documents a client has to supply before a quote can be prepared, then chasing them until they arrive."*

> *"That's not a software problem. The bottleneck is the client, not the broker. The medical hasn't come back because the guy hasn't been to the doctor. What exactly does your AI do about that — send more reminders? He already sends reminders. You've picked the block that is most annoying, not the block that is most automatable."*

This is the strongest objection available against v5.0 and **there is no answer in the document.** The honest answers, none of which are written down yet:

- The work is not only chasing. It is knowing *which* documents this product and this client's age and situation require (the founder has a written procedure for that), assembling them, checking them for completeness, and keeping the case moving. The reminder is the visible tip.
- Time-to-complete is measurable and probably the real value: if a file closes in nine days instead of twenty-four, the firm places more business with the same two people.
- But **we do not have that number**, because round 1 produced no hours, no cycle times, and no closure rates.

**Verdict: unanswered, and it is a round-2 question before it is a document question.** It also directly threatens the choice of block.

### F. *"How is this different from Focal, in one sentence?"*

§6 answers honestly — Focal is built around the meeting, our block runs over the following days — and then says we have not verified it. He would accept the honesty and then ask the follow-up:

> *"So the differentiator is a thing you think they don't do, and the guy you'd sell to sent you their website. What happens if they ship it next quarter?"*

There is no answer to that in the document either. The real one is the founder-market-fit argument in §5, which applies to franchises and **not** to insurance — which is the same conclusion §5 already reaches, and which argues for franchises first more strongly than the plan currently states.

**Verdict: the document is honest about the gap and silent about the consequence.**

### G. Smaller things he would flag

- **§2's staff examples are invented.** *"The Patel medical came back"* is a plausible sentence nobody has said to us. the founder's actual channels are email, text and WhatsApp — **with the client, not the staff.** The one-interface story is told from the staff side, but the interview says the chasing happens on the client side. Worth checking whether the interface story survives contact with the workflow.
- **§7 still has no price and no raise.** He is not an investor and he noticed last time.
- **§3's third property — "the same specification applies to every firm"** — is contradicted by our own interview, where the founder said the judgment step is *not* uniform across brokers. §3 covers this ("what differs between firms is smaller") but a careful reader who has seen the interview will spot the tension.
- **"One interface instead of a stack of logins"** is good. He would like it.

---

## What he would say at the end

Probably a version of what he said the first time, softened because the writing is much better: *the document is good now, the evidence is not.* One prototype without published outcomes, one interview without numbers, five trades, zero paying customers, and a competitor in the trade you were about to enter who was introduced to you by your own prospect.

His prescription would be short: **stop editing the document. Go do the two weeks of work by hand, and come back with hours.**

---

## The three things worth doing before this goes to a real reader

1. **Produce the DojoOS outcome table (D7)** or remove DojoOS as an evidence claim. It cannot stay in its current state through another version.
2. **Answer objection E in round 2, not in prose** — cycle time per file, how many files stall, what a stalled file costs. If the answer is "the client is the bottleneck and nothing changes that," the block is wrong and we should know it before building anything.
3. **Decide whether this document is for the founding team or for investors** and make it one of them. If founding team: add names, twelve weeks, budget, and the open arguments. If investors: retitle it and let `agent-architecture.md` be the team document.

**And then send it to the actual Jason.** This review is worth exactly one email's worth of postage and no more.
