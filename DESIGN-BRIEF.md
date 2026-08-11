# CPO + CTO Design Brief — product and technical principles

**Version 1.0 · 2026-08-06 · Founder-written · Canonical**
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

### Reliability surfaces (required in v1)

- Full decision audit (who / what / when / policy version)
- Shadow replay on historical cases
- Exception queue with owner
- Force-shadow kill switch per block
- Connector health + reconciliation (assume events are incomplete)
- AOP version pin per case

### Cost control

- Allow-list + per-case and per-tenant budgets
- Prefer deterministic checks before LLM steps
- Log **model + tool + exception-handling time** cost
- Alert on cost outliers (hard cases must not silently destroy package margin)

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

### Tier 1 — before / during first shadow pilot

1. **Context engineering** — compaction, structured notes, selective retrieval, avoid context rot on multi-day cases
2. **Allow-listed tools + policy enforcement** — schemas, gates, “cannot call what isn’t listed”
3. **Stateful case runtime** — durable execution, idempotency, multi-day chase that survives restart
4. **Agent eval harness** — golden cases, match vs external outcome, failure clusters, graduation metrics
5. **Connectors + reconciliation** — auth rotation, polling, write audit, brittle portals
6. **Multi-tenant isolation** — data, memory, logs, credentials

### Tier 2 — right after first live shadow

7. **Sandboxing** — execution workers, browser isolation, policy sandbox for AOP rollout
8. **Human-in-the-loop systems** — approval queue, blast radius, undo, notifications
9. **Cost observability** — per-case budgets, anomaly detection
10. **Document intelligence** — extraction with reviewable fields, checklist completeness
11. **Memory write policies** — what may be stored firm-side vs package-side

### Tier 3 — after one vertical is trusted

12. Sub-agents under one case manager
13. Policy-as-code / compliance exports (SOC2 path, residency)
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
Freeze block. Write AOP v0 + authority map. Case schema, audit schema, allow-list schema. Kill-list published.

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

---

## Bottom line

**CPO:** Freeze one block, write authority and graduation math, design a light case-centric control surface, refuse expansion until metrics pass.

**CTO:** Build an allow-listed, durable, audited case runtime with strict package boundaries, real eval, cost budgets, and three sandboxes. Master context engineering, policy enforcement, connectors/reconciliation, and tenant isolation before framework tourism.

The product is not an agent chat. The product is **trusted completion of one verifiable critical path**, cheap enough to sell as a fixed package, structured enough to clone into the next vertical.
