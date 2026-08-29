# Design brief — gaps and research agenda

**2026-08-06 · Analysis of [DESIGN-BRIEF.md](DESIGN-BRIEF.md) v1.0 → resolved into v1.1 against [MASTER-PLAN.md](MASTER-PLAN.md) v6.0 and everything learned to date**
> ✅ **Conforms to MASTER-PLAN v6.0.**
>
> **STATUS after DESIGN-BRIEF v1.1 (same day):** **RESOLVED** — A3 submission model, A4 entity resolution, A5 compliance moved to Tier 0, B1 two-signal eval, B2 baseline capture moved into days 1–21, plus seven agentic-layer mechanisms added that were missing entirely. **STILL OPEN** — A1 which block (decision), A2 *ownership* of the exception queue (decision; discovery is solved by shadow), B3 document extraction tier, B4 communication design, B5 onboarding mechanics (downgraded — we learn this by doing it), B6 roles, B7 model strategy (partly resolved by reproducibility), C1–C5.
>
> This file does not change the brief. It lists what the brief does not yet cover, ranked by what it blocks, and separates **decisions** (cheap, yours) from **research** (needs work).

The brief is strong on governance, boundaries and sequencing. Its gaps cluster in one place: **the brief assumes the block is chosen and the outside world will cooperate.** Most of what is missing sits at the boundary between our system and the counterparty that grades the work — which is exactly where this product lives.

---

## Tier A — blocks the first line of code

### A1. The block is never chosen · **decision, not research**
§0 says *"one vertical, one block (e.g. CWELCC submission **or** carrier application + chase)."* Everything downstream depends on which: the AOP, the authority map, the connectors, the eval set, the golden cases, the 30-day sequence. The brief is a plan for building *a* thing, not *the* thing. **Nothing in Tier 1 can start until this is answered**, and it is a one-meeting decision, not a study.

### A2. Nobody owns the exception queue · **decision + research**
Cost per case includes *"human exceptions"* and reliability requires an *"exception queue with owner."* The brief never says **whose** human. This is the single largest economic fork in the document:

- **Customer's staff handle exceptions** → we are software, margin is clean, but the value claim shrinks because they still do the hard cases.
- **We handle exceptions** → we own the outcome as v6.0 promises, but we are a services business with a labour line, and the 20% package price has to cover it. This is what killed most "AI + human in the loop" companies, and it is why margin leak is on the weekly risk list without a mechanism behind it.

**Research:** how Lassie, Strala (an AI-native third-party administrator) and Delight actually staff exceptions, and what it does to their gross margin. Strala is the purest case — they reimagined the TPA model, so their structure is the answer to this question written down.

### A3. Submission rights are assumed, never established · **research, urgent**
The entire product ends in a submission to an external party. The brief covers *brittle portals* as an engineering topic and a *browser/portal sandbox* as isolation. **It never asks whether we are permitted to submit at all.** Per block: is there an API? A partner programme? Is third-party submission allowed under the professional's credentials? Who is the submitting party of record? Does the counterparty's terms of use prohibit automation?

We already know this is not theoretical — lender portals do not expose third-party writes to broker software, and the earlier work quarantined "assisted portal automation" as its own connector class with the licensed professional as submitting party. **The brief lost that distinction.** If the answer for the chosen block is "not permitted," the product is a preparation tool, not a completion tool, and v6.0's *"we own the outcome"* has to be reworded.

### A4. Entity resolution is absent · **research + design**
Which client, which case, which child, which claim, which policy. The runtime loop begins *"load bounded context: case state…"* and never says how the right case is identified from an inbound email, a scanned document, or a portal notification. Earlier work found this to be the largest source of wrong autonomous action, and it is not a model-quality problem — it needs a deterministic resolver with a confidence threshold and an escalation path below it. A "wrong client" error is one of the three named critical misses; the brief lists the failure without designing the defence.

### A5. Compliance is Tier 3 and should be Tier 0 · **decision, informed by known research**
Item 13 is *"policy-as-code / compliance exports (SOC2 path, residency)"* — after one vertical is trusted. But we established that **SOC 2 Type II is a clock, not a document** (months of evidenced operating controls) and **Canadian data residency is an architecture decision taken before building, not a setting.** Both Focal and Tali hold SOC 2 Type II with Canadian residency today, in two of our five verticals. Three of the five candidate blocks touch health data, children's data or financial data.

**This is the clearest internal contradiction in the brief.** Residency and the audit-evidence trail have to be decided in the first 21 days or they cost a re-platform later.

---

## Tier B — blocks the pilot

### B1. Ground truth arrives late, and the eval design ignores it · **research**
The graduation gate is *"≥X% exact match on the last N comparable cases."* But the external verdict — funding released, application accepted, claim approved — can arrive **days or weeks after** the agent acted. A CWELCC submission is verified before funding is released; a renewal query took a week to come back in interview 01.

So the eval harness needs two distinct signals: **immediate** (did the agent's proposal match what the human did?) and **delayed** (did the counterparty accept it?), joined later, with the ladder able to *retroactively demote* a path when delayed verdicts come back bad. The brief has one notion of matching and no concept of verdict latency. **This is the most technically interesting gap in the document.**

### B2. Hours saved is never measured, and the price depends on it · **design**
Pricing is 20% of *average annual hours that block consumes*. Cost per case is a first-class metric; **hours saved is not measured anywhere.** Without before/after time capture built into the product, we cannot set the package price, justify it at renewal, or prove the core value claim. That is a product surface, not a spreadsheet — and it needs to exist during shadow mode, when the human is still doing the work and the baseline is observable. **Shadow mode is the only moment we will ever have a clean baseline.** If we do not instrument it then, the number is gone.

### B3. Document extraction is Tier 2; for these blocks it is the input · **research**
For every candidate block the raw material is documents — a medical report, an attendance record, an invoice, damage photos, a lender's income verification. Item 10 places document intelligence *after* the first live shadow. For a submission product, extraction accuracy **is** the completion rate. Needs a per-document-type accuracy target and a reviewable-fields design before shadow, not after.

### B4. No communication design, and the chase runs on it · **design + research**
The block includes *"follow-ups needed to collect required details and documents."* Unspecified: which channel, from which address or number, whose identity is on the message, what happens with replies, opt-out handling, and whether those messages are part of the client record the firm must retain. Interview 01 found the chase runs over **email, text and WhatsApp — with the client, not the staff.** Deliverability and identity are product decisions with regulatory edges.

### B5. Onboarding has a budget but no mechanism · **design**
*"Days to first shadow case"* with *"setup checklist is part of the product."* What is on the checklist is never stated: credentials for which systems, historical cases for the eval set, the firm's variant of the procedure, staff accounts, the authority map confirmed with the owner. Lassie's number is 1–2 weeks when a practice is already electronic and **up to 8 weeks** when it is converting from paper. Onboarding is where SMB deals die, and it is one line in the brief.

### B6. No roles or permissions · **design**
v6.0 sells *unlimited staff access*. The authority map is per **step**, not per **person**. Who may approve a submission, who may only view, who may override the agent, and who receives the escalation. A one-person firm and an eight-person firm are different products here.

### B7. Model strategy is one sentence · **research**
*"Prefer deterministic checks before LLM steps"* is the whole of it. Missing: which models for which steps, routing and fallback, and — most importantly — **what happens on a model upgrade.** A silent behaviour change on a compliance path is exactly the failure the audit log exists to catch, and there is no policy for re-running the eval set on a model version bump. The AOP is version-pinned per case; the model is not.

---

## Tier C — blocks the second customer or the second vertical

### C1. No withdrawal or correction procedure for a wrong submission · **research**
Undo appears under human-in-the-loop, Tier 2. But **external submissions frequently cannot be undone** — a filed claim, a submitted funding claim, an application at a lender. What exists instead is a correction or withdrawal procedure defined by the counterparty, which differs per block. "Blast radius" is named in the brief without the per-block reality behind it. This is also the liability question a buyer will ask.

### C2. Staff resistance is assumed away · **research**
The only adoption principle is *"if staff need training, the design failed."* Necessary, not sufficient. Lassie's co-founder found staff often **prefer** the manual paper workflow because it feels *"simpler and more controllable."* The person whose work is being automated is in the room and may resist even when the owner has bought. No mechanism addresses this.

### C3. Data retention and deletion are unspecified · **research**
Memory policy covers *where* data may live (case, firm, package) but not **how long**, or what happens on deletion request or contract end. Interview 01 raised a firm that believes it cannot retain client files after a case closes — unverified, but if true it constrains both the eval set and firm memory. Retention is also a regulated question in three of the five verticals.

### C4. Package promotion has a process but no criteria · **design**
*"Candidate package change goes through human review only"* and *"safe promotion of package improvements from anonymised patterns."* The governance is right. Missing: **what qualifies a firm-private correction to become a package change** — how many firms, how much agreement, what regression test against existing customers. This is the mechanism that makes customer 2 start stronger than customer 1, which is condition (b) of the stated moat. Without criteria, the moat's own precondition is undefined.

### C5. No team, no build capacity · **decision**
Same gap as the plan. A 90-day sequence with no statement of who executes it. Tier 1 alone — context engineering, policy enforcement, durable case runtime, eval harness, connectors, multi-tenant isolation — is not a solo 90 days.

---

## Scope note (added after external review)

**Every research item below is scoped to the chosen block, not to all five verticals.** Submission rights, exception taxonomy, rule-change sources, withdrawal procedures and compliance architecture are per-counterparty questions. Running them as a general multi-vertical programme contradicts the master plan's own commercial posture — consumer-grade, days not weeks, no forward-deployed army — and it is how a two-person team spends a quarter on analysis. One block, one counterparty, one set of answers.

## What I would research first, and why

| # | Research | Why it is first | Effort |
|---|---|---|---|
| 1 | **Submission rights for the chosen block** (A3) | Can invalidate "we own the outcome." Everything else is wasted if we cannot submit | Days — read the counterparty's terms and ask one practitioner |
| 2 | **Exception ownership economics** (A2) | Decides whether this is software or services, and whether 20% covers it. Strala's TPA structure is the closest published answer | Days — desk research on Strala, Lassie, Delight |
| 3 | **Delayed-verdict eval design** (B1) | The graduation gate does not currently work on a real timeline. Most interesting technical problem in the brief | A week — design, not discovery |
| 4 | **Canadian compliance architecture** (A5) | A decision that gets expensive if deferred. Focal and Tali have both published their posture; copy the shape | Days |
| 5 | **Exception taxonomy for the chosen block** (implied by A2, C1) | You cannot write the authority map's "must-ask" column without knowing what actually goes wrong. Comes from practitioners, not the web | Interviews |
| 6 | **Onboarding mechanics of the comparables** (B5) | Lassie publishes 1–2 weeks vs 8 weeks. Understanding what makes the difference tells us what to build into the checklist | Days |

### Added to the agenda by DESIGN-BRIEF v1.1 and v1.2

The mechanisms and guardrails added since this analysis was written each carry their own open questions. None blocks Module 1 study; all block the build.

| # | Topic | The open question | Type |
|---|---|---|---|
| 7 | **Input trust boundary** | What is the actual detection layer on ingested documents and email, beyond the allow-list bounding damage? Which of the 2026 defence patterns are production-ready versus research | Research |
| 8 | **Upstream rule-change detection** | What is the monitored source per block — a guideline page, a form version number, a portal notice? Is there a feed, or is this scraping and diffing? Per block | Research |
| 9 | **Machine self-verification** | What is the pre-flight checklist per block, and where does it come from — the counterparty's own validation rules if they publish them | Research + practitioner |
| 10 | **Event-driven resumption** | Durable-execution options and what "re-establish minimum context" means concretely. Off-the-shelf or ours | Research |
| 11 | **Reproducibility + model pinning** | What must be recorded to reconstruct a decision exactly, and what the re-eval policy is on a model bump | Design |
| 12 | **Escalation timing** | What SLA a small firm can actually meet — theirs or ours, depending on item 2 | Design + practitioner |
| 13 | **Case archetypes: minimum cohort** | What N and M make an archetype non-identifying in a firm of eight. This is a privacy question with a real answer | Research |
| 14 | **Case archetypes: permitted attributes** | Which attributes the counterparty's own published rules already use — the fair-lending and human-rights line, per vertical. **Mortgage carries explicit exposure** | Research, legal-adjacent |
| 15a | **Runtime: build or buy** | Sapiom-class managed runtimes sell typed step graphs, retries, schedules, per-attempt traces and mandate enforcement — a large share of Tier 1. Three acceptance criteria before adopting: an agent must be liftable (ordinary code in our repo, runnable against stubs, demonstrated exit), metered-capability cost must be modelled against the fixed package price, and **connectors for the chosen block's counterparty systems stay ours** — otherwise an upstream change puts our customers in someone else's fix queue | Research + decision |
| 16 | **Consent law for chase messages** | Canada's anti-spam rules apply to commercial electronic messages. Chasing documents for an application the client initiated is *probably* covered by existing-relationship provisions — but the product sends on the firm's behalf and "probably" is not good enough. Needs a real answer before any outbound message ships | Research, legal-adjacent |
| 15b | **Sapiom mandate enforcement location** | Their mandate declares what an agent may use, spend and where approval is needed, enforced before execution. **Verify whether that check runs in-process with the agent or externally.** In-process is materially weaker than a gateway (T-66) and changes the build-vs-buy answer for the approval layer | Research, quick |
| 17 | **Outsourced-services incumbents per vertical** | Our landscape is entirely software. Dental billing outsourcing is **4–10% of collections or $4–12/claim**; Canadian healthcare BPO is $25–45/hr. **For a clinic already outsourcing, we displace a known budget line at a known price** rather than creating one. Never modelled | Research |
| 18 | **Eval-set decay with account tenure** | Edge cases grow with customer count **and with time on the account** — business change, rule change, seasonal cases, rare scenarios surfacing after a year. The eval set built at onboarding goes stale and nothing notices | Design |
| 15 | **Package promotion criteria** | How many firms, how much agreement, what regression test before a private correction becomes a package change | Design |

**Two things are decisions rather than research and cost nothing but a meeting:** which block (A1), and who owns the exception queue (A2's second half). **Both gate everything in Tier A.**

**And one correction the brief should absorb regardless:** move compliance and data residency out of Tier 3 into the first three weeks. It contradicts what we already know about the bar in these verticals, and it is the only item here where the brief argues against its own evidence.
