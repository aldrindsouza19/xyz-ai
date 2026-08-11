# CPO + CTO Design Brief — product and technical principles

**Version 1.3 · 2026-08-06 · Founder-written, extended · Canonical**
*v1.1 added §CTO/Agentic layer and resolved six items from [design-gaps.md](design-gaps.md). v1.2 adds the case-archetype layer. v1.3 adds adoption mechanisms and a provisional exception rule, from external review. Original text unchanged; additions are marked.*
> ✅ **Conforms to MASTER-PLAN v6.0.** This is the execution layer beneath the plan: v6.0 says *what* and *for whom*; this says *how we build it and what we refuse to do*. Where it disagrees with v6.0, v6.0 wins.
>
> **Verification status (2026-08-06):** every mechanism cited below was checked against the source company's own materials — see [competitors/landscape.md](competitors/landscape.md). All four attributions are correct. Two notes carried into the text: Pace's AOPs are **validated at scale but not a differentiator**, and Delight's graduated autonomy means **our trust ladder is already a shipped commercial product**. Both remain the right design; neither is a moat.


---

## Purpose

Design and build so that:

1. The first vertical package is **consumer-grade, reliable, and cost-predictable**
2. Trust is **earned with math**, not sales language
3. The **platform can take a second vertical** without a rewrite
4. Engineering effort goes to the few topics that actually determine success

---

## Non-negotiables

1. **One block until trusted.** First package = one vertical + one critical path only. Written kill-list for everything else.
2. **Authority before UI.** Define allowed / must-ask / must-never actions before screens.
3. **Case state is the product.** Chat is optional.
4. **Allow-listed actions only.** No open-ended tool use on cash or compliance paths.
5. **Shadow is default; autopilot is earned by metrics.**
6. **Platform vs package boundary is sacred.** Vertical hacks stay in the package adapter layer.
7. **Eval is a product surface**, not a side script.
8. **Cost per case (model + tools + human exceptions) is a first-class metric.**
9. **If staff need training, the design failed.**
10. Steal **mechanisms** (AOPs, trust gates, audit, do-the-work), not enterprise packaging or concierge positioning.

---

## What to steal (mechanisms only)

| Mechanism | Source | Our use |
|-----------|--------|---------|
| Plain-English executable playbooks | **Pace** — *verified.* Their product **is** converting SOPs into "Agent Operating Procedures"; 250,000+ insurance workflows completed autonomously on $46M from Thrive and Sequoia | Versioned AOP per block. **Validated at scale, therefore not a differentiator** — Pace is the specific enterprise player that could move downmarket |
| Action boundaries + audit/trust loop | **Delight** — *verified.* "Trust OS": per-resolution audit trails, hard approval gates on financial limits, and **graduated autonomy where the agent earns independence through proven accuracy** | Allow-list + decision log + improve-from-failures. **Our trust ladder already exists commercially** — right design, not a moat |
| Own the outcome, not a copilot | **Lassie** — *verified.* $47M, 700+ practices, sits on top of existing practice-management software | Exception queue; agent completes or escalates |
| Authority map before interface | Agent-first design | Policy table drives runtime and UI |
| Inspectable steps / terminal states | Sapiom-style | Every case has visible path and recorded exit |

---

## CPO: product design order

### 0. Freeze scope

One vertical, one block (e.g. CWELCC submission **or** carrier application + chase). Success metric in one sentence: *verifiable external outcome + hours removed from the owner/admin.*

### 1. Authority map (document, not slide)

For each step of the block:

- Allowed actions
- Human approval required
- Never allowed
- Definition of done (external, checkable)

This document drives engineering. UI only exposes it.

### 2. Case-centric UX (light, not ops-console)

Home = case list. Case detail shows only:

- Status of required items
- What is missing
- Next action
- Agent proposal (if any)
- Accept / edit / reject / escalate
- Short history

Target: manager understands state in seconds. If it needs a walkthrough, cut fields.

### 3. Autonomy ladder with graduation math

Ship policy, not vibes:

| Mode | Rule of thumb to define before pilot |
|------|--------------------------------------|
| Shadow | Always on for new block / new AOP version |
| Suggest | e.g. ≥X% exact match on last N comparable cases, no critical misses |
| Autopilot | Stricter gate + only on named sub-steps; customer can force shadow |

Critical misses (wrong submit, wrong client, money error) reset the ladder for that path.

### 4. Onboarding budget

Design for **days to first shadow cases**, not weeks. No forward-deployed dependency. Setup checklist is part of the product.

### 5. Expansion rule

Inbound request handling and second blocks only after block #1 meets graduation metrics in production. New vertical = new package (AOP + adapters + eval set) on the same platform.

---

## CTO: technical design

### Platform vs package

| Layer | Contents | Rule |
|-------|----------|------|
| **Platform** | Auth, tenant isolation, case model, allow-list runtime, approval engine, audit log, memory boundaries, cost budgets, workflow durability, web app shell, eval runner | No vertical if/else |
| **Package** | AOP, field maps, connector adapters, checklists, escalation rules, golden cases | All vertical-specific code lives here |

Connector hacks for a portal or spreadsheet convention are **package adapters**, never platform core.

### Runtime loop (every case step)

1. Load bounded context: case state + relevant AOP slice + firm memory (policy-limited)
2. Propose next action **from allow-list only**
3. Enforce mode (shadow / suggest / autopilot) + human gates
4. Execute idempotently where possible
5. Write decision + result to audit log
6. Update structured case notes (context management)
7. On override: store firm-private correction; candidate package change goes through human review only

### Submission model (added v1.1)

Browser automation is the *implementation*, and it works. The open question was never capability, it was **permission**, and it has three parts that must be answered per block before that block is chosen:

1. **Terms.** Does the counterparty's portal permit automated access? Several explicitly do not. A breach risks **the customer's account**, not ours — their licence to operate, suspended.
2. **Party of record.** The submission is made by the licensed professional. We never become the filer. Sessions are **attended or explicitly authorised**, never a background job under stored credentials we could use without them.
3. **Sanctioned path.** Ask whether an API, partner programme or data-exchange standard exists before automating the screen. Where one does, use it; the screen is the fallback, not the default.

Hard rule: **we do not defeat bot detection or CAPTCHAs.** If a portal actively blocks automation, that is the counterparty saying no, and the honest product there is preparation-to-submit with a human filing.

### Exception queue: discovery vs ownership (added v1.1)

Two different questions, and only the first is answered.

**Discovery — solved by shadow.** Shadow mode is exactly where the exception set is learned: what the agent gets wrong, what the humans do differently, which cases are genuinely irregular. Every failure in shadow is free. This is the mechanism, and it works.

**Ownership — provisional rule for the pilot (added v1.3).** After shadow, a residual share of cases will always need a human; that is what "exception" means. Whose human is a real fork: the customer's staff keeps our margin clean but weakens "we own the outcome"; ours honours the promise but adds a labour line the package price must cover, compounding with every customer unless the exception rate keeps falling.

**We do not need the final philosophy to start. We need a rule.** For the pilot:

> **The customer's staff own exceptions. We measure exception minutes per case and build the exception taxonomy from what they handle. Ownership is revisited only once we have real rates from real cases.**

This is deliberately the conservative side of the fork — it keeps the pilot honest about what the software actually removes, and it produces the two numbers (rate and minutes) that the ownership decision needs. **Without a provisional rule the margin arithmetic is fiction**, because "20% of hours saved" cannot be reasoned about while the labour line is undefined. Note the consequence and say it plainly to the pilot customer: during the pilot we own the *completion*, they still own the *exceptions*.

### Reliability surfaces (required in v1)

- Full decision audit (who / what / when / policy version)
- Shadow replay on historical cases
- **Two-signal eval (added v1.1).** The human's approve/edit/reject is the **immediate** signal and is available the same day — that is what makes the ladder workable without waiting weeks. The counterparty's verdict is the **delayed** signal, joined to the case when it lands. Immediate measures *agreement*; delayed measures *correctness*, and the delayed signal's real job is to prove the immediate one can be trusted. Where they diverge, the human is approving something the counterparty rejects, and that path is demoted retroactively.
- Exception queue with owner
- Force-shadow kill switch per block
- Connector health + reconciliation (assume events are incomplete)
- AOP version pin per case

### Agentic layer — required mechanisms (added v1.1)

The brief's Tier 1 list covers context, policy, durability, eval, connectors and tenancy. Seven mechanisms were missing. The first two are the ones that break things quietly.

**1. Input trust boundary.** The agent reads email, documents and portal pages — all attacker- or accident-controlled content — and then acts on a cash path. A model processes system prompt, user instruction, retrieved document and tool output as **one undifferentiated stream**, with no built-in way to tell which came from a trusted source. The established defence is structural: a **privileged channel** for our instructions and the AOP, and an **untrusted data channel** for anything that arrived from outside, which may inform a proposal but may never change the agent's goal or expand its action set. Our allow-list is already the strongest control we have here — an injected instruction cannot call a tool that is not listed — and that is worth stating as a security property rather than leaving it implicit. Add pattern detection on ingested content and treat any instruction-shaped text inside a client document as data to be surfaced, never followed.

**2. Upstream rule-change detection.** The AOP encodes a counterparty's procedure. That counterparty changes forms, thresholds and required fields without telling us. Version-pinning the AOP per case tells us *which* version ran; it does not tell us the *world* moved. Required: a monitored source per block (guideline page, form version, portal notice), a diff alert, and an automatic move to shadow for that path on change. **Without this, every case fails at once and the first signal is a rejection.**

**3. Machine self-verification before submission.** Approval gates are human. Add a deterministic pre-flight — required fields present, totals reconcile, dates in range, attachments match the checklist, no contradiction with case history — that runs **before** anything reaches a person. Cheap, deterministic, and it removes the class of error that erodes trust fastest: the obviously-incomplete submission.

**4. Event-driven resumption.** A case sleeps for six days waiting on a document, then an email arrives. Durable execution keeps the case alive; what is also needed is a wake-up path that re-establishes just enough context to act, plus **timers on every waiting state** so nothing sleeps forever.

**5. Planning policy — AOP-driven by default.** The runtime says *propose from allow-list only* but never says how the next step is chosen. Default: the AOP determines the next step, and the model fills, judges and drafts inside it. The model does not free-plan on a compliance path. Any deviation is an exception, not a decision.

**6. Reproducibility.** Shadow replay and audit both assume a decision can be reconstructed. Record model, model version, prompt, retrieved context, AOP version and inputs per decision. **Model upgrades are a behaviour change on a compliance path** — the AOP is version-pinned per case, so the model must be too, and the eval set re-runs on any bump before it reaches production.

**7. Escalation timing.** An exception queue with no clock is a silently broken product. Every escalation carries an owner, an age and a breach alert.

**Entity resolution (also missing, and it is the "wrong client" defence).** *Which* case does this email, document or portal notice belong to? Design: match on strong identifiers first — case, claim, policy or file number — carried in every message we send so replies self-identify. Fall back to scored matching on weaker signals with an explicit confidence threshold: above it, act; below it, escalate. **The model never guesses which case it is.** "Wrong client" is one of the three named critical misses; this is its mechanism.

### Context engineering — the specific techniques (added v1.1)

"Context engineering" was Tier 1 item 1 without content. The current practice is four levers, used together: **Write** (structured notes and external checkpoints outside the context window, re-read on demand), **Select** (load tools and context just-in-time rather than all at once), **Compress** (compaction, triggered early rather than when the window is nearly full; tool-result clearing is the lightest-touch form), and **Isolate** (sub-agents for separable workstreams). Two cautions from the same literature: compaction can silently drop safety constraints along with old turns, so **policy and authority must be re-asserted after every compaction, never summarised**; and compaction quality should be validated rather than assumed.

### Cost control

- Allow-list + per-case and per-tenant budgets
- Prefer deterministic checks before LLM steps
- Log **model + tool + exception-handling time** cost
- Alert on cost outliers (hard cases must not silently destroy package margin)

### Adoption: staff resistance is a failure mode, not a UX footnote (added v1.3)

Non-negotiable #9 — *if staff need training, the design failed* — is necessary and **not sufficient**. It assumes that a simple enough product gets used. Lassie's finding is different and more uncomfortable: staff often **prefer** the manual workflow because it feels *"simpler and more controllable."* The messy process is theirs; the new one arrives from the owner.

Three things follow, and none of them is interface polish:

- **The person whose work is being automated is not the buyer.** The owner signs. The admin lives with it, and can slow-walk, ignore suggestions, or route around the case view without ever saying no.
- **Shadow mode can read as surveillance.** An agent silently recording what you would have done, so the owner can see the difference, is a performance review if framed carelessly.
- **Loss of judgment is a real objection, not a false one.** In these blocks the experienced person's judgment is genuinely load-bearing, and they know it.

**Three pilot rules, minimum:**

1. **Owner-champion requirement.** We do not start a pilot without a named sponsor — owner or lead — who will review shadow output themselves and set the norm that the team works from the case view. **No champion, no pilot.** Without one, resistance wins by default and we will read the result as a product failure.
2. **Staff-visible value during shadow.** Shadow must pay the staff, not only the owner's future business case. Frame and build it as *fewer repeat chases, fewer missing documents found late, less rework, a clear view of what is still outstanding.* Never as *"the assistant is learning how you work."* Same mechanism, opposite reception.
3. **A kill switch they trust and can reach.** Force-shadow or pause, for their block, obvious and immediate, usable **without asking us**. If staff believe they can stop it when it is wrong, resistance drops sharply. If they suspect it will keep going anyway, they will fight it — and they will win, because they control the inputs.

Add to the weekly risk list: **staff route around the case view** — early signal is cases progressing in the system with no corresponding agent proposal viewed.

### Case archetypes — the non-personal context layer (added v1.2)

**Yes, and it does more than help context.** But call it a **case archetype**, not a client persona — the name decides what people put in it. "Persona" invites a person; "archetype" invites a *shape of case*.

An archetype is a recurring case pattern described in **procedural** attributes: which documents the counterparty will require, the usual order, the common stumbling points, the typical timeline, what normally comes back for correction, and which decisions the professional usually makes at each fork. *"Self-employed applicant, income evidenced by two years of returns, no prior claims, mid-range coverage"* is an archetype. A named individual is not.

**Two layers, and the boundary matters more than the idea:**

| | Package archetypes | Firm profile |
|---|---|---|
| Scope | Shared across all customers in the vertical | Private to one tenant |
| Content | Procedural patterns, human-reviewed, anonymised | This firm's preferences — which insurers it uses most, how its checklist bends, its escalation habits |
| Crosses firms | Yes | **Never** |

That is the same line v6.0 already draws. **An archetype is precisely what "human-reviewed, anonymised structural pattern" means in practice** — so this is not a new data policy, it is the mechanism the existing one implies.

**It fills four holes, not one:**

1. **It is the comparability class the graduation gate needs.** The gate reads *"≥X% exact match on the last N **comparable** cases."* Comparable was undefined. **The archetype defines it.** Without this, the gate silently compares a routine renewal with a complex first placement.
2. **Context selection.** Load the AOP slice and checklist for *this* archetype rather than everything. That is the "Select" lever, done properly.
3. **Cold start.** A new customer's first cases have no firm memory. Archetypes come from the package, so **customer 2 starts stronger than customer 1** — which is condition (b) of the stated moat, and until now had no mechanism.
4. **Exception prediction.** Archetype → known failure modes → the "must-ask" column of the authority map.

**Four guardrails, and the second is not optional:**

- **Minimum cohort.** No archetype is derived from fewer than *N* cases across *M* firms. In a small firm, a specific enough pattern is a person.
- **Only attributes the counterparty's own rules already use.** In insurance, mortgage and health, an archetype that encodes protected characteristics — or proxies for them, such as postal code — is a legal problem before it is an ethical one, and mortgage carries explicit fair-lending exposure. Age is a legitimate underwriting factor because the insurer's published rules use it; a neighbourhood is not. **Archetypes describe the paperwork, not the person.**
- **Guidance only, never a decision.** The customer stated this boundary himself: *"we would need a client-persona model where the broker has some kind of guidance — but the action taken here must be solely done by the broker."* The archetype tells the agent what to collect and what to expect. It never tells the professional what to advise, and it never sets a price or a recommendation.
- **Archetypes drift.** They are derived from history, so a rule change invalidates them. They are version-pinned like the AOP and re-reviewed on any upstream rule change.

### The two-store rule (carried forward from the v5-era context work)

Retrieval context and authoritative context are **different systems**, and conflating them is the main way a fluent agent produces a wrong submission.

- **Semantic store** — the AOP, procedure text, guidance, exception notes. Retrieval-based. Approximate is useful; noise is tolerable.
- **Authoritative store** — identifiers, amounts, dates, statuses, entitlements, live case state. Typed, versioned, **queried at the moment of action**.

**No identifier, amount, date or status ever reaches the model as retrieved prose.** It is fetched as a typed value and either used in a deterministic step or presented as a field the model may read but not restate. This is the rule that stops a model reciting last month's total from a summary it read three steps ago.

### Memory policy

- Case memory: short-lived, structured notes
- Firm memory: private to tenant
- Package patterns: human-reviewed, anonymised only
- No customer data into foundation-model training

### Sandboxes (three, concrete)

1. **Execution sandbox** — tool runners isolated; secrets not in prompts
2. **Browser/portal sandbox** — per-tenant sessions, fully logged, least privilege
3. **Policy sandbox** — new AOP versions shadow-only until eval gates pass

---

> **One reconciliation with v6.0.** This brief keeps *shadow replay on historical cases* as a reliability surface, and schedules a backtest in days 43–70. v6.0 dropped backtest-against-history as a **plan commitment** and proves trust through shadow → suggestions → autopilot. Both can be true: backtest is an *engineering technique* we use where historical cases exist, not a promise we make to a buyer. Note interview 01 flagged that one firm may not retain client files after a case closes, which would remove the historical set in that vertical.

## Technical moat (realistic)

Not “better model.” Not “more integrations.”

**Compounding moat:**  
**vertical AOP + allow-listed runtime + outcome-linked execution traces + eval gates + package reuse**

That only becomes a moat if:

- Traces link proposal → decision → **external verifiable result**
- Customer 2 starts from a stronger package than customer 1
- Trust ladder is enforced in software

AOPs without eval and runtime teeth are documentation, not moat.

---

## Engineering topics to master (order matters)

### Tier 0 — decided before any code (added v1.1)

**Data residency and the audit-evidence trail.** A SOC 2 Type II audit is a clock, not a document: it needs months of evidenced, operating controls. Canadian data residency is chosen before the first deployment, not configured after. Both Focal and Tali already hold SOC 2 Type II with Canadian residency in two of our five verticals, and three candidate blocks touch health, children's or financial data. Deferring this to Tier 3 costs a re-platform.

### Tier 1 — before / during first shadow pilot

1. **Context engineering** — compaction, structured notes, selective retrieval, avoid context rot on multi-day cases
2. **Allow-listed tools + policy enforcement** — schemas, gates, “cannot call what isn’t listed”
3. **Stateful case runtime** — durable execution, idempotency, multi-day chase that survives restart
4. **Agent eval harness** — golden cases, match vs external outcome, failure clusters, graduation metrics
5. **Connectors + reconciliation** — auth rotation, polling, write audit, brittle portals
6. **Multi-tenant isolation** — data, memory, logs, credentials
7. **Entity resolution** — deterministic identifier matching, confidence threshold, escalate below it
8. **Input trust boundary** — privileged instruction channel vs untrusted data channel

### Tier 2 — right after first live shadow

7. **Sandboxing** — execution workers, browser isolation, policy sandbox for AOP rollout
8. **Human-in-the-loop systems** — approval queue, blast radius, undo, notifications
9. **Cost observability** — per-case budgets, anomaly detection
10. **Document intelligence** — extraction with reviewable fields, checklist completeness
11. **Memory write policies** — what may be stored firm-side vs package-side

### Tier 3 — after one vertical is trusted

12. Sub-agents under one case manager
13. Policy-as-code / compliance **exports** — *(the SOC 2 evidence trail and data residency moved to Tier 0, see below)*
14. Safe promotion of package improvements from anonymised patterns
15. Rate limits, queues, month-end bursts

### 30-day learning/build sequence

1. Case state model + allow-list schema
2. Context note scheme for one multi-day block
3. Eval set of 20–50 real historical cases
4. Shadow-only runner + audit log
5. Minimal case UI (list/detail/approve)
6. Tenant isolation + cost log
7. Only then: more connectors / portal automation

---

## First 90 days (execution)

**Days 1–21**  
Freeze block. Write AOP v0 + authority map. Case schema, audit schema, allow-list schema. Kill-list published. **Added v1.1:** decide data residency and the audit-evidence trail; answer the three submission-permission questions for the chosen block; decide who owns the exception queue; instrument hours-baseline capture *before* shadow starts, because shadow is the only moment a clean baseline exists.

**Days 22–42**  
Minimal connectors. Shadow agent on historical + live cases. Case UI v1. Eval harness v1. Cost logging.

**Days 43–70**  
Backtest; cluster failures; fix AOP/adapters. Exception queue. Force-shadow. First pilot pure shadow. Graduation metrics written into config.

**Days 71–90**  
Suggest mode only on paths that pass gates. Onboarding path measured in days. Package-improvement review process (human-only). No second vertical.

---

## Risks to watch weekly

| Risk | Early signal |
|------|----------------|
| Scope creep | Second block requested and accepted before metrics |
| Soft autopilot | Graduation without numeric gate |
| Platform pollution | Vertical if/else in core runtime |
| Fake consumer-grade | Training call required to use case UI |
| Margin leak | Exception labour not tracked in cost per case |
| Prompt-only AOP | No eval linkage to external outcomes |
| Security theater | Portal credentials in agent context |
| **Staff route around the product** | **Cases progress in the system with no agent proposal viewed** |
| **No owner-champion** | **Shadow output reviewed only by us, never by the customer** |

---

## Bottom line

**CPO:** Freeze one block, write authority and graduation math, design a light case-centric control surface, refuse expansion until metrics pass.

**CTO:** Build an allow-listed, durable, audited case runtime with strict package boundaries, real eval, cost budgets, and three sandboxes. Master context engineering, policy enforcement, connectors/reconciliation, and tenant isolation before framework tourism.

The product is not an agent chat. The product is **trusted completion of one verifiable critical path**, cheap enough to sell as a fixed package, structured enough to clone into the next vertical.
