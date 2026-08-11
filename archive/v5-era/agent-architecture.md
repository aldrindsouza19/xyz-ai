# Agent Architecture — the buildable spec for V4.1

**2026-08-06 · v1.0 · For the founding product and engineering team**
> ⚠️ **Written against MASTER-PLAN v4.1–v5.0. Not yet reconciled with v6.0.**
> Still valid: the layer model, the action space, the autonomy ladder, governance, the case desk, build-vs-buy. **Stale:** the vertical list (real estate is out, clinics/dental and mortgage brokerage are in), the messaging-first interface (v6.0 says a simple web app), backtest-first as a commitment, and the weeks 1–12 sequence, which assumed franchises as vertical #1.
> **v6.0 wins on every disagreement.** Read [MASTER-PLAN.md](MASTER-PLAN.md) first; treat anything here that contradicts it as stale.

*Companion to [MASTER-PLAN.md](MASTER-PLAN.md) (what we sell) and [context-architecture.md](context-architecture.md) (what an agent must know). This document specifies what we build.*

---

## 0. What this replaces, and what survives

[product-technical-spec.md](archive/tools-era/product-technical-spec.md) was written for the tools-era product: a natural-language request compiles to a declarative `ToolSpec`, a shared runtime interprets it, 100,000 tools are 100,000 rows. **Sections 1–3 of that document survive intact** — the component library, the compiler and IR, multi-tenancy, the permission model, the self-healing control plane. They are the substrate and nothing here contradicts them.

**What changes is the product built on top.** The monetizing object is no longer a tool a customer runs; it is a **workflow an agent runs**, inside a governed action space, in a vertical where a counterparty adjudicates whether it was right. Sections 4–5 of the old spec (product/GTM, market model, pricing) are superseded by MASTER-PLAN v4.1 and by this document.

**The architectural invariant is unchanged and now covers more surface.** No agent ever executes generated code, and no agent ever calls a raw API. Agents select from a **declared, typed, allowlisted action space**; that space contains both tool actions (our components) and connector actions (platform-authored integrations). Both are patched centrally: one upstream change is one fix for every customer. This is table stakes for a hosted product rather than a differentiator, and it is stated here as an engineering requirement, not a competitive claim.

---

## 1. Design references, and why these two

**Oscilar** ([oscilar.com](https://oscilar.com/)) is the closest existing proof that this architecture works. It is an agentic risk platform for financial institutions — 100+ institutions including SoFi, MoneyGram and Nuvei, tens of billions of decisions a year, 120K+ requests/sec at sub-100ms. Its **Agent Hub** coordinates 30+ narrow specialized agents (identity verification, account takeover, payment fraud, first-party fraud, scam detection, disputes, AML L1, SAR narratives, sanctions, PEP, CTR, credit explainability, analytics, rule recommendation, test generation) across fraud, credit, onboarding and AML **on a unified data layer**, and — the phrase that matters most to us — they are **"trained on your SOPs and risk context."**

Their stated design position is the same as ours: *you cannot fix fragmented risk infrastructure by adding another no-code UI to it; the architecture itself is the problem.* And their autonomy posture is the one this corpus already committed to: agents have **"partial autonomy"** operating **"within established parameters, data sources, and governance rules"**; the rule-recommendation agent produces **"recommended change packages"** that are **"never enforced automatically"**; every change passes a documented review pipeline checking bias and disparate impact, model drift, approval authority, and version control.

**Why banking, and why it transfers.** Oscilar works because banking has precisely the three properties we selected verticals for: the specification is externally authored (regulation, card-network rules), correctness is externally adjudicated (chargebacks, defaults, SAR outcomes, audit findings), and the spec is identical across institutions. **Oscilar is the existence proof for our vertical criterion, in the most regulated market there is.** Insurance brokerage, restoration supplements, CWELCC funding submissions and MLS compliance are the same shape with smaller customers and no enterprise sales cycle. That is the whole company in one sentence.

**Sapiom** ([agent.studio](https://www.sapiom.ai/products/studio/)) is the runtime reference and a build-vs-buy candidate: typed step graphs with explicit retries, signals, schedules and per-attempt traces; agents as ordinary TypeScript on `@sapiom/agent` in our own repo; capabilities called through `ctx.sapiom`; a declared **mandate** per agent (what it can use, what it can spend, where it needs approval) enforced before execution; templates to scaffold from. See §8.

---

## 2. The architecture in one page

| # | Layer | Owns | Buy or build |
|---|---|---|---|
| **L9** | **Surface** | One messaging assistant (text, voice note, photo) + web console | Build (thin) |
| **L8** | **Evaluation & adjudication** | Backtests, shadow comparison, first-pass acceptance, drift | **Build — this is the product's credibility** |
| **L7** | **Case & exception desk** | Scored, explained, routed escalations; the 5% that stops | Build |
| **L6** | **Governance & autonomy** | Autonomy ladder, change packages, approval authority, versioning, audit | **Build — never outsource** |
| **L5** | **Agent hub** | Many narrow agents, each with mandate + context manifest + action subset | Build (scaffold from templates) |
| **L4** | **Workflow runtime** | Typed step graphs, retries, schedules, signals, traces | **Buy (Sapiom) or build** |
| **L3** | **Action space** | Declared, typed, allowlisted tool actions + connector actions | Build — the invariant lives here |
| **L2** | **Context store** | L0–L6 context ladder, per-workflow manifests, TTLs | **Build — the moat** |
| **L1** | **Unified business record** | Entity resolution; the vertical's data dictionary as canonical schema | **Build — the moat** |
| **L0** | **Connectors & ingest** | Per-tenant credentials, webhooks + reconciliation, ToS-safe boundary | Build for our verticals' systems |

Read it against Oscilar and the mapping is one-to-one: their unified data layer is L1+L2, their policies and workflows are L3+L4, their Agent Hub is L5, their governance pipeline is L6, their case management is L7, their backtest/A-B/shadow deployment is L8. **The difference is the customer.** They sell this to a risk team with a budget; we sell it to an owner who never sees any of it, through L9.

---

## 3. L0 — Connectors and ingest

Per plan §3, access is uneven and several platforms are gated. The spec must assume partial access as the normal case, not the failure case.

**Platform access, as researched (desk research against published developer docs, not applications filed).** Moved here from MASTER-PLAN §3 in v5.0, because it is engineering detail rather than narrative:

| Platform | Third-party write access | Gate | Our status |
|---|---|---|---|
| HubSpot | Yes | App install needs Super Admin or App Marketplace Access; re-consent on new scopes. **In a franchisor-run portal, that permission is corporate's.** | Untested — D8 |
| QuickBooks | Yes | Production keys require Intuit legal, technical and security assessment incl. third-party scan | Not applied |
| Jobber | Yes | Draft apps cut off at **5 paying accounts**; past that, marketplace review | Not applied |
| Square | Yes | Self-serve; 30-day tokens, renewal recommended weekly | Not applied |
| Toast | Yes | Partner application + certification; scoped to shared customers; history of revenue-share terms | Not applied |
| Vagaro | Per-merchant | Business must request it, 5–7 day wait, $10/mo, **and must use Vagaro card processing** | Blocked for merchants on other processors |
| Boulevard | Premier/Enterprise tier only | Base-plan single-location salons have no API | Not enterable at the low end |
| Brightwheel | No public program | Bespoke partnerships only | **Not enterable. Childcare is gated until this changes.** |

When a platform says no: the business's own systems remain available (its accounting, its ad accounts, its messaging, its files) and our gap tools are unconditionally ours. A closed platform costs us that platform's data, not the customer.

**Connector contract.** Every connector declares: the actions it exposes (typed inputs and outputs), the OAuth scopes each action requires, its rate budget, its webhook topics, its reconciliation query, and its **data class** per field — `owned` (our tools, owner-authored SOPs, approval history) or `mirrored` (contacts, appointments, transactions retrieved from a platform under its terms). Nothing that is `mirrored` may become a load-bearing promise, because a terms revision can delete it; the Slack/Glean precedent in `fact.platform_tos_risk` is the case to design against.

**Credential handling.** Per-tenant token storage with rotation, and a re-consent path that assumes the owner will not answer an email — so re-consent is requested *in the assistant thread* where they already are. Square tokens expire in 30 days; treat 7-day refresh as the default cadence. HubSpot call budgets are shared with every other app in the customer's portal, so we plan for a quota we do not control.

**Ingest is at-least-once and sometimes never.** Every workflow that depends on an event also has a reconciliation poll. This is not optional and it is where most of the "one engineer, permanently" from plan §7 actually goes.

**Assisted portal automation** is a separate, quarantined connector class for counterparty systems with no third-party API — lender submission portals, some provincial funding portals. It runs under the licensed professional's own credentials, with them as submitting party of record, in an attended or explicitly-authorized session, never as a background job, and never storing a credential we could use without them. It is specified here so nobody builds it accidentally as if it were an API connector.

---

## 4. L1 — The unified business record

Oscilar's leverage comes from resolving devices, users, IPs, phones, addresses and transactions into one customer view. Ours comes from the same move on a smaller, messier stack.

**The vertical's data dictionary is the canonical schema.** We do not invent an object model per customer. Insurance brokerage adopts ACORD/CSIO field semantics; real estate adopts the RESO Data Dictionary (1,700+ fields, 3,100+ lookups, and it already handles local extensions in a standardized way — copy that pattern); restoration adopts Xactimate line-item structure plus the assigning program's case model; Canadian childcare adopts CWELCC enrolment and attendance categories; franchises adopt the franchisor's object model. **Per-tenant mapping is a thin adapter, not a new schema.** This is what makes the second customer in a vertical cheap and it is the concrete form of "the platform generalizes."

**Entity resolution is a first-class service, not a prompt.** "The Johnson file" resolves to exactly one record or the agent stops. Resolution runs deterministically over identifiers with a confidence score; below threshold it is an L7 escalation, never a guess. Per `arch.context_ladder`, wrong-record action is the largest source of wrong autonomous action and it is not fixed by a better model.

---

## 5. L2 — Context store

Implements [context-architecture.md](context-architecture.md) §3. Two stores, deliberately separate:

**Semantic store** (L0–L2, L4 of the context ladder): documents, SOPs, procedure text, exception guidance. Retrieval-based. Noise tolerable.

**Authoritative store** (L1, L3, L5): identifiers, amounts, dates, statuses, entitlements, decision policy, live state. Typed, versioned, queried at act-time. **No value from this store is ever passed to a model as retrieved prose.** It is fetched, typed, and either used in a deterministic step or presented to the model as a structured field it may read but not restate.

**Per-workflow context manifest.** Each workflow declares which context slices it needs, from which layer, with what TTL, and what happens when a slice is stale (default: degrade to suggest-only, never proceed on stale state). The manifest is versioned; a decision record cites the manifest version that produced it.

**L6 feedback trace** is written automatically on every interaction: suggestion, edit, approval, override, outcome, and — where it exists — the counterparty's adjudication. This is the asset. It is also exportable to the customer per plan §6, and both of those are true at once.

---

## 6. L3–L5 — Action space, runtime, and the agent hub

### The action space (L3)

An agent may only invoke declared actions. Each action declares: typed input/output schema, the connector or component that fulfils it, side-effect class (`read` / `internal-write` / `external-write` / `money`), blast radius, reversibility and undo procedure, required approval level, and rate/spend caps. The invariant is enforced here mechanically: there is no path from an agent to a raw HTTP call.

### The runtime (L4)

Typed step graph per workflow with explicit retries, schedules, signals and per-attempt traces. Every attempt is recorded whether it succeeded, failed, or was abandoned.

### The agent hub (L5) — and a correction to how we describe ourselves

MASTER-PLAN §2 says the staff message *one assistant*. That is true of the **surface** and false of the **architecture**, and we should be precise internally because it changes what we build. Oscilar's central design choice is 30+ **narrow** agents on a shared data layer rather than one general agent, and their results depend on it. Ours should be the same:

> **One surface. Many bounded agents. Each agent owns one workflow in one vertical.**

An agent is a manifest, not a personality:

```
agent:
  id: restoration.supplement_preparer
  vertical: restoration
  workflow: supplement
  mandate:                      # what it may use, spend, and where it must stop
    actions: [xactimate.read_estimate, docs.read_moisture_log,
              photos.query, supplement.draft, case.escalate]
    external_write: false       # drafts only; submission is a human action at L1 autonomy
    spend_cap: <per-run token/capability budget>
  context_manifest: restoration/supplement@v3
  escalation_boundary: restoration/supplement/exceptions@v2
  eval_set: restoration/supplement/backtest@2024-2026
  autonomy: shadow              # see §7
```

Agent-to-agent coordination is explicit and logged, never implicit. An agent that needs something outside its mandate raises a case; it does not widen its own scope.

**Named agents for the first two verticals** (the vertical pack's spine):

*Restoration:* intake and assignment · scope drafter · **supplement preparer** (highest-value; the densest adjudication event) · documentation completeness checker (moisture logs, photo coverage) · program-compliance checker · invoice and AR follow-up.
*Franchise (our dojo):* trial-class follow-up · enrollment pipeline · schedule and staffing · KPI narrative · parent-communication drafter · franchisor-reporting assembler.

Each is small, evaluable, and separately gated. That is the point.

---

## 7. L6 — Governance and the autonomy ladder

The corpus already has L0 record → L1 suggest → L2 autopilot. **It is missing the rung that makes the whole thing safe to sell, and Oscilar has it: shadow.**

| Rung | Agent does | Human does | External effect | Exit condition |
|---|---|---|---|---|
| **R0 · Record** | Observes, writes context | Works normally | None | Context manifest populated, entity resolution above threshold |
| **R1 · Shadow** | Decides, and logs what it *would* have done | Works normally, unaware | **None** | Agreement with the human decision, and backtest performance, both above the workflow's bar |
| **R2 · Suggest** | Proposes; one tap to accept | Approves, edits, or rejects | Only after the tap | Approved-with-no-edit rate over the last 20 executions, by workflow type, above bar — *and* the flagging test below |
| **R3 · Autopilot** | Acts within caps | Reviews exceptions and the digest | Yes, capped, reversible, logged | — (continuous monitoring; auto-demotes on drift) |

**Shadow is the most valuable rung and the cheapest to sell.** It produces real accuracy numbers on the customer's real work, with zero risk to them, before anyone has to trust us. It is also how we get honest gate data at customer #1 instead of after customer #10.

**Rules that hold at every rung:**

- **Customer-visible and money-touching actions never reach R3 silently.** Per plan §7, nothing texts a customer or sends an invoice without a tap, in any mode. R3 for those classes means the *preparation* is autonomous and the *release* is not.
- **The flagging test.** Of the cases a human overrode, what share did the agent flag as uncertain first? A workflow that is confidently wrong does not promote regardless of its approval rate. This is the gate that can actually fail.
- **Change packages, never auto-enforced.** Any change to a policy, threshold, prompt, context manifest or action set is a reviewable package with a diff, a rationale, the eval delta, and an approver. Oscilar's phrasing is the standard to meet.
- **Auto-demotion.** Drift, a spike in overrides, a counterparty rejection cluster, or a stale context slice demotes a workflow one rung automatically and tells the owner why.
- **Every autonomous action writes a decision record**: inputs, resolved entities, policy version, context manifest version, model and routing, confidence, the action taken, the alternative not taken, and the undo handle. This is what a CWELCC audit, an E&O question, or a supplement dispute is answered with. In these verticals explainability is not a nicety, it is the deliverable.

---

## 8. L7–L8 — Case desk and evaluation

**Case desk (L7).** Escalations arrive scored, explained and routed by type and severity, with the context the human needs already assembled and a recommended action they can accept or override. Every case resolution is training data for L6 of the context ladder. The design target is that the exception surface is where the owner spends their time and the rest is invisible.

**Evaluation (L8) — the part that makes our accuracy claim honest.**

1. **Backtest before go-live.** In the structured verticals the customer has history with known outcomes: the last 200 supplements and whether each was approved, the last 500 submissions and whether each bound, twelve months of funding submissions and which were held. **Run the agent against that history before it touches live work.** This is only possible because of the adjudication property, it is the strongest possible pre-sale demo, and it costs us nothing but compute.
2. **Shadow comparison** (R1 above) on live work.
3. **First-pass acceptance by the counterparty** as the headline live metric, per `metric.first_pass_acceptance`. Approval rate is the fallback where no adjudicator exists.
4. **Generated test cases** per workflow, adversarially weighted toward the exception boundary — Oscilar ships a TestGen agent for exactly this and it is the right idea. The exception set is where trust dies, so it is where coverage must be densest.
5. **Drift monitoring** on every promoted workflow, wired to auto-demotion.

---

## 9. Build vs buy

**Buy the runtime. Own the context, the action space, the governance, and the evaluation.**

| Buy (Sapiom or equivalent) | Own, permanently |
|---|---|
| Step-graph execution, retries, schedules, signals | L1 unified record and entity resolution |
| Per-attempt traces | L2 context store and manifests |
| Mandate/budget enforcement primitives | L3 action space and the invariant |
| Model routing | L6 governance, ladder, change control |
| Template scaffolding | L8 evaluation and the adjudication corpus |

Three conditions before adopting, unchanged from context-architecture.md §4 and restated here as engineering acceptance criteria: (a) an agent must be liftable — ordinary TypeScript in our repo, runnable against stubs, with a demonstrated exit path; (b) metered-capability cost must be modelled against the bounded-COGS claim in plan §6 before either goes to an investor; (c) **connectors for our verticals' defining systems stay ours** — carrier portals, Xactimate, MLS/RESO, provincial funding portals, the franchisor stack — because if their capabilities are our connectors, we lose operational control of the layer our verticals actually depend on — when an upstream API changes, we would be waiting on someone else's queue.

---

## 10. Build sequence

The panel's fair criticism was that a document labelled *for the founding team* had no build order. This is it. Weeks are from a funded start; the dojo work is already partly done.

**Weeks 1–4 — one workflow, end to end, in our own dojo.** Trial-class follow-up. L0 connector to the franchisor stack (pending the D8 install-rights answer), L1 record for students and trials, L2 manifest, three actions, one agent, R0→R1. Deliverable: shadow agreement numbers on our own real trials.

**Weeks 5–8 — the second workflow and the first external pilot.** Prove replication cost inside one vertical, and get the D8 answer into the architecture rather than around it. R1→R2 on workflow one.

**Weeks 9–12 — the second vertical, backtest-first.** Restoration supplement. Do not build the connector first; **run the backtest against a partner's historical supplements first**, because if the agent cannot match history on paper there is no point wiring anything. This inverts the usual order and it is the cheapest possible falsification of the whole thesis.

Running throughout: the governance layer (L6) is built in week 1, not retrofitted. It is the thing that cannot be added later.

---

## 11. Open technical questions

1. **D8 (install rights)** blocks the L0 design for the franchise vertical. Everything else in weeks 1–4 assumes an answer.
2. **Cross-customer learning versus the no-training-on-tenant-data commitment.** Structural and aggregate learning only; per-account personalization yes. The DPA sentence must exist before any R2 ships. Unchanged from the D5 mechanism note, now load-bearing at R1 because shadow generates comparison data.
3. **Where the vertical's rulebook lives and who maintains it.** Lender criteria, carrier program rules and funding guidelines change on their own clocks. Is that a per-tenant context slice, a shared vertical asset we maintain, or a subscription we buy? This is either our hardest moat or our largest hidden cost and it should be decided deliberately.
4. **Undo semantics for external writes.** Reversibility is declared per action, but several counterparty systems have no undo. For those the answer is a stronger pre-flight, not a weaker promise.
5. **Sapiom adoption** pending the three acceptance criteria in §9.

**Sources:** [Oscilar](https://oscilar.com/) · [Oscilar platform](https://oscilar.com/platform) · [Oscilar on agentic AI](https://oscilar.com/blog/agentic-ai-oscilar) · [Agent Hub launch](https://www.prnewswire.com/news-releases/oscilar-launches-agent-hub-the-first-unified-ai-agent-platform-spanning-fraud-compliance-credit-and-onboarding-302789709.html) · [Sapiom agent.studio](https://www.sapiom.ai/products/studio/) · [Sapiom capabilities](https://docs.sapiom.ai/capabilities/)
