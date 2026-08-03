# The Small Software Company — Master Plan
### For investors and the founding team · Version 2.0 · August 2026

---

## 1. In one paragraph

A small business owner describes a problem in plain language — *"I need to know when we're running low on oat milk"* — and ninety seconds later she has a working tool, shared with her two staff, that she never has to maintain. We do not generate code. Every tool is assembled from a library of components we wrote, reviewed, and operate. That one decision means a security patch reaches every customer in a single push, the AI never writes the security layer, a tool costs ~3× less to operate than any code-generating competitor — and structurally less to *fix*, because repair cost scales with defect classes, not customers — and we can promise what none of them structurally can: **it keeps working, and we own that.**

---

## 2. What changed, and what broke

**Creation is solved** — Lovable (~$500M ARR), Replit (~$525M ARR), Base44 (~$150M inside Wix), Google Opal free inside Gemini — and **63–80% of AI coding tool users now have no engineering background** (2025–26 surveys). Then the market reported what's missing:

| Signal | Value |
|---|---|
| AI-coding traffic, 12-week swing, H2 2025 (analytics panels) | **−76%**; Lovable +207% → −37% — a top-of-funnel novelty signal: Lovable's *ARR* grew $100M → $500M over the same window. Curiosity left; the need stayed |
| Non-technical user lifecycle (retention analyses) | Excitement wk 1 → doubt wk 3 → **abandoned by month 2** |
| Vibe-coded apps shipping with vulnerabilities (Veracode; OX; Escape.tech) | **45–65%**; ~45% contain a hardcoded secret (ShipSafe); AI-assisted repos leak secrets at 2× the rate (GitGuardian) |
| AI-traceable CVEs, Jan → Mar 2026 (Cloud Security Alliance) | **6 → 15 → 35 per month** |
| Frontier code both correct **and** secure (BaxBench; Veracode) | Best model ~**38%**; security pass rates stalled ~56% despite capability gains |

That last row kills the strategy the category runs on: **you cannot inspect security into AI-generated code after the fact.** Moltbook (AI-built; 1.5M tokens leaked) failed on missing access controls — the same class as the conventional-build Tea App breach (72K images): the failure mode is not new, it is being newly mass-produced.

> The industry spent billions making creation free, and produced a market where most non-technical users quit within eight weeks — not because the tool was never built, but because **nothing kept it running.**

---

## 3. Who we serve

**Small Software:** high individual value, 1–5 users, highly specific — the tool no software company will ever build because only three people need it. Beachhead: **micro-employers with 1–9 staff** (~5.8M in North America; trades, salons, cafés, daycares — the commercial core), **primary-income solopreneurs** (~12.7M; the learning engine), and **ops people in small orgs** (~1.4M; churches, schools, HOAs — the only segment with pre-aggregated buyers). Regulated verticals (PHI, payroll filing, tenant screening) are excluded by a policy gate at generation time.

**Not our user:** anyone whose first word is *"app."* They are Lovable's. If they say *"I need to keep track of…"* they are ours.

**The scope boundary:** *we build the tool a business runs **with**, not the platform a business is built **on**.* Hard caps in every tool — ≤25 members, ≤50,000 rows, ≤5 GB. Requests beyond that are refused with a redirect to Replit. This is deliberate: the entire cost structure works *only* because the workloads are tiny.

---

## 4. The one bet

> **A tool assembled from a platform-owned, security-reviewed component library — never from generated code — can cover enough of what micro-businesses need while staying homogeneous enough that one patch fixes every customer's tool at once, one failure taxonomy covers the whole fleet, one price can be honestly promised, and the AI never writes the security layer.**

Everything else is a consequence: fleet patchability (tools are manifests, not codebases), autonomous repair (bounded components → bounded failure classes), a survivable flat price (predictable LLM cost), and permissions the generation process cannot bypass (roles compile to database policies *beneath* the tool).

**The architectural invariant, in writing:** *no tool in the guaranteed fleet ever executes code outside the fleet-patchable component library.* It has a named owner, and the answer to exception requests is pre-decided: no. Demand we cannot cover leaves through the front door: **an honest referral plus free spec-and-data export** — safe precisely because the thesis makes it safe (if Lovable can serve this customer well, our thesis was false anyway). A separately-branded Workshop tier remains a *gated contingency*, not a commitment: it opens only after the coverage and third-tool gates resolve, and only through a design gate — data-isolated (export/import, never live workspace access or shared connector tokens), a breach in *any* tier counting against the trust metric, real unit economics, a staffed owner, and Phase-0-measured demand. Until that gate passes, the Workshop appears in no customer-facing copy.

**The durable claim:** *"When a flaw is found — by anyone, in anything — we fix every customer in one push. They send a blog post."*
**The claim a buyer repeats:** *"The AI decides WHAT your tool does. It never decides HOW your data is protected."*

**On "models will get better at security":** conceded — and it doesn't touch the moat, because three claims get conflated: *the model writes secure code* (improving), *the deployed system is secure* (mostly configuration, secrets, access control), and *when a flaw is found, someone can fix every deployment* — **not a model-capability question at all.** Log4Shell was not a code-generation failure. Better models produce *more* deployed software needing remediation, making the remediation topology more valuable, not less.

---

## 5. Why constrained beats "build anything" — for this customer

**We are not betting against "build anything." We are betting it doesn't reach this customer.** That market is solved, funded at 10–100× our capital, and converging on free. It is also empirically broken at the low end (§2). The argument for constraint is cost and complexity — arithmetic, not philosophy.

**The cost argument** — infrastructure and inference per tool-month (human support reconciled below):

| Per tool-month | Open generation | Constrained assembly |
|---|---|---|
| Generation, amortized incl. failed retries | $0.60 | $0.35 |
| **LLM for changes + repair loops** | **$3.00** | **$0.60** |
| Runtime | $0.03–0.63 (scale-to-zero — *parity*; per-tool runtime is cheap for everyone) | $0.12 (row in a shared interpreter) |
| Database, storage, monitoring | $2.10 | $0.70 |
| **Total** | **$5.73–6.33** | **$1.77** |
| Patch cost | O(customers) | **O(defect classes)** |

**~3.3–3.6× on the total, 5× on the LLM line — and none of it from runtime**, which we concede is near-parity in the scale-to-zero case: the durable cost advantage is the LLM line (a declared Phase-0 measurand) and, above all, **patch topology** — O(defect classes) versus O(customers). At $29: **~78% vs 94% gross margin on infrastructure and inference.** Fully loaded, human support is the swing — and where fleet patching bends the curve from **$7.20 to $0.45 per tool-month** (0.80 → 0.05 touches at $9/touch), because a defect class seen three times becomes a code fix while codebase-per-user support stays linear in customers forever. Current public evidence: Base44's implied standalone gross margin, backed out of Wix's Q1 2026 filings, is **under 30% while charging metered credits** — a build-phase snapshot Wix guides to improve, which is why our own E3 gate measures rather than assumes.

**The market has run our control experiment.** Chamath's 8090 sells exactly our promise — *"designed, built, hosted, maintained by us; when it breaks, we take the call"* — to the Fortune 500, and was forced to **$1M+ per year within 18 months**, because accountability over *heterogeneous* codebases costs O(customers). That is our one bet's prediction, confirmed at $135M of Salesforce Ventures' money: governed production without fleet homogeneity cannot be cheap. E3 is the experiment that separates our curve from their outcome. Meanwhile the market's loudest pricing pain is *unpredictability* — enterprise token costs doubling every ~45 days ("tokenmaxxing"), Base44's credit complaints — and the one funded operator in our layer charges *seats plus metered tokens*. Honest flat pricing is differentiation, not table stakes.

**The complexity argument:** willingness to absorb complexity scales with payoff. A developer absorbs a lot — the payoff is a business. A dry cleaner absorbs approximately zero — the payoff is twenty minutes a day. At this end **optionality is a tax**; the product that wins removes decisions (Photoshop→Instagram, HTML→Wix, Postgres→Airtable — the constrained product is a different market that opens *because* the unconstrained one is too hard). And the trend inverts in our favor: as models improve, generation commoditizes, moving differentiation to *operation* — the axis we occupy. The honest counter, stated first: if free tools (Opal) cover the simple half of demand, our set shrinks to the complex half — so our coverage test discounts jobs Opal already does free.

---

## 6. How we differ from Replit, Lovable, and Base44

> **They produce a codebase per user. We produce a row per user.**

| | Replit / Lovable / Base44 | Us |
|---|---|---|
| Unit of deployment | A codebase | A declarative manifest |
| Runtime cost per idle tool-month | ~$0.63–4.53 | **~$0.12** |
| A security fix reaches customers by | Emailing a patch to review | **One deploy, zero user action** |
| Cost of fixing a defect | O(customers) | **O(defect classes)** |
| Failure space | Any bug in any program | **10 enumerable classes** |
| Who writes the auth layer | The model, per app | **Nobody — compiled from a role matrix** |
| Scale direction | **Up** — one app, many users | **Out** — many apps, few users each |
| Their user | An ambition to build | **An annoyance to kill** |

**Why they can't follow.** Lovable's product *is* the codebase — portability is marketed as a feature; constraining generation deletes what they sell. Replit's identity is "you can do anything here"; a restricted runtime is the negation of an IDE for 50M users. Base44/Wix — the real competitor, already bundled and non-technical-first — just **added code export** to answer lock-in criticism, moving *away* from homogeneity. The precise claim: not that they can't constrain generation, but that **they cannot guarantee the fleet stays homogeneous** — the moment a user can edit or export, fleet patching is gone for that tool, and they cannot police it.

**What they shipped that we respect.** Replit has shipped security releases in three consecutive months (App Monitoring, Auto-Protect, Security Agent, Security Center 2.0 with cross-project bulk triage, Package Firewall): detection, alerts, diagnosis, agent-prepared patches — four of five pieces of maintenance-as-product, and the review flow is now bulk-triaged. The fifth they still have not shipped, and their own copy says why: *"the project owner only needs to review and republish"* — **autonomous application** across 50M unique codebases would be fleet suicide. A dry cleaner will never click "review and republish." But the lead clock started in April 2026 and is being actively spent — which is why a signed distribution partner precedes the seed round (§10). One counter-finding we cite before an investor does: Base44 *deprecated* custom backend functions in March 2026 — on the generation axis it moved **toward** constraint. What it cannot do is retract export: every exported tool permanently leaves the patchable fleet, and export is now their public answer to lock-in.

**Our export answer** (the moat and the customer's exit being the same variable): all data as CSV/JSON plus the tool definition as readable YAML — free, every plan, forever. Data-and-spec export is not runnable-code export; homogeneity survives, and *"your data is always yours; the tool runs on us"* wins the trust argument Base44 just conceded.

---

## 7. The product, briefly

**Creation is a conversation.** One clarifying question — about *people*, not fields, because multi-user cannot be retrofitted: `"stock at my cafe, we keep running out of oat milk"` → *"Who else needs to use it — just you, or staff too?"* → a working tool at a link in about a minute. Employees use it by texting (`"2 crates tomatoes, 40"` → logged, with one-tap undo). When something breaks, the fix arrives before the complaint, in the same thread.

**Coverage comes from structure, not templates.** Demand over *vocabulary* ("ingredient," "client," "shift") is an infinite long tail; demand over *structure* ("record events, aggregate, alert on a threshold") is a power law with 12–30 heads — Glide needs 540 templates because four of its inventory templates are one structure. Our library: 34 components composing into 12 patterns — **78 distinct structural compositions** over unlimited vocabulary, with 40 pre-wired blueprints for the common jobs. **Stated plainly: our model forecasts ~62% of first requests served cleanly at launch (~74% with accepted degradations), against an architecture-freeze gate of 70% — the gap is 12–18 additional patterns and roughly a two-month delta, and the E1 coverage test (§11) decides which library ships.** When we can't build something, the user still leaves with something: the closest working version, a decomposition, a dated waitlist (only against a committed roadmap date), or an honest referral to Lovable or Replit with their data and tool definition exported free. Refusal rate — R5 refusals as a share of first requests, with per-phase bands derived from the coverage model — is a KPI, not a failure: near zero means we're shipping tools we can't keep alive.

**Tools know each other.** Shared workspace entities — Customers, Staff, Suppliers — live at the account level, referenced not copied: the Job Board and the Invoice Chaser see the same customer list. That is the consolidation wedge delivered (*"5–15 subscriptions that don't talk to each other"*), and it makes tool #3 cheaper and more valuable than tool #1 — our one concrete lever on purchase frequency. Free for us; impossible for codebase-per-user architectures without writing integrations.

**Connectors:** Gmail *and Outlook/Microsoft 365*, both calendars, SMS, Stripe (the operator holds the account; we never touch funds), Sheets/CSV — **included at $29.** Base44 ships a comparable catalog but gates managed connectors behind its $50/month plan; for a trades or clinic owner on Microsoft 365, our packaging is the difference between a line item and a doubling. Connector auth expiry is the top cause of silent tool death in this category, so liveness is checked hourly with one-tap re-auth in chat.

---

## 8. The technical decisions that matter

*Decision-level only; the buildable detail is in the [technical specification](product-technical-spec.md).*

1. **Tools are data.** The AI emits a declarative document (`ToolSpec`); a deterministic compiler turns it into database policies, schedules, and UI; one shared runtime interprets it. 100,000 tools are 100,000 rows. This single decision produces the $0.12 runtime cost, the fleet patch, and the finite failure taxonomy — and it is the wall: per-tool codegen anywhere voids all three.

2. **The only expression surface is a non-Turing-complete language** (CEL — provably terminating, statically type-checked). There is no `code` field. The model cannot write a loop, a query, or a network call, because the language it writes in has no syntax for them.

3. **Authorization is layered, and we say which layer enforces what.** The tenant boundary — the failure that must never happen — is enforced *in the database* (row-level security, forced on from the first migration): cross-tenant leakage requires a Postgres bug, not an LLM bug. Fine-grained rules (per-role column masks) live in the one audited Data Gateway that is the only path to tenant data. Before any tool activates, an auto-generated suite attempts every *denied* action and asserts the denial — **a tool never proven to deny is never activated.**

4. **Security posture, honestly split.** Genuinely eliminated by construction: injection (no generated SQL) and supply chain (no dependency installation — the npm vector per-tool codegen inherits by design). *Concentrated, not eliminated*: auth, crypto, configuration — one platform flaw is every tenant at once, which is why component rollout runs through canary rings with automatic halt, and an independent tenancy penetration review is a seed-round condition. The honest claim is stronger than the inflated one: authorization exists in exactly one audited place, and that place can be patched fleet-wide in hours.

5. **Self-healing, limits stated.** Health is checked on a cadence regardless of usage — a tool nobody opened in five days still gets compiled against the current fleet, so breakage is caught *before* the user touches it. Ten failure classes; a recovery ladder from retry to component rollback to human. The limits: code rolls back, six days of corrupted data does not (stateful tools are forward-fix only), and no health check sees a total that omits tax — so the primary defense is component *invariants* (the money component knows tax; the schedule component owns timezones; writes are idempotent), making whole error categories unrepresentable rather than detected. Alerts fire on classes, never instances: pages stay flat as tools grow 10×.

6. **We buy everything a vendor does better** — sandboxing, models, database, telemetry, payments — and build only the four things that cannot be bought: the spec compiler, the permission compiler, the Data Gateway, and the health/repair engine.

---

## 9. Business model

**$29 first tool · $19 additional · $12 from the fifth** — one invoice line, annual default. **People are free; tools are paid** — every member and viewer free, up to the 25-person tool cap. The honest comparable: a six-person trades crew pays $329–468/month fully loaded for field-service SaaS; here the same crew runs three tools for $67. A legible allowance (20 changes per tool per month; hitting it starts a conversation, never a bill) — and **repairs are always free and always ours: we never bill our own model's retries**, which is the loudest complaint against credit-priced competitors inverted into the pitch: *we get paid when your tool works, not when it breaks.* Plus an underwriting rule (we may decline or re-tier a tool we cannot keep alive at the price) and the public export commitment (§6).

---

## 10. Market and distribution

Sized bottom-up in revenue terms at the actual price ladder — not addressable-spend fiction; she keeps her POS and payroll, and the tracker replaces a whiteboard:

| 20M NA qualifying operators × | Conservative | **Base** | Aggressive |
|---|---|---|---|
| attach / tools per customer | 5% / 1.8 | **10% / 2.6** | 18% / 4.0 |
| **NA SAM (annual revenue)** | $0.5B | **$1.4B** | $3.7B |
| Global TAM (~120M reachable SMEs) | — | **~$8B** | — |

**$100M ARR ≈ 140K customers (~$713/yr) in the expansion world, or ~167K (~$599/yr) in the utility world — currently the likelier read.** The number that matters more than size: **customer lifetime value swings ~9× on the 90-day alive rate alone** — retention *is* the valuation, which is why the maintenance layer is the company. The CAC arithmetic, stated honestly: at *steady-state* retention the sustainable ceiling is $183–219, but at the retention this plan actually projects before month 24 (45–65% alive) it is **$67–98 against a $200–500 market rate** — so partner-first distribution is a *necessity for the entire funded period*, not a preference: **franchise systems first** (~800K US units running near-identical procedures; one franchisor broadcast channel per system; the founder operates a CodeNinjas franchise and has direct access — one signed LOI precedes the seed round), then bookkeepers and accountants, then aggregated small-org buyers. The Base44 lesson makes this non-optional: ~$3.5M ARR standalone became ~$150M inside Wix. The product didn't get 40× better; it got attached to distribution. One quote to own before it is thrown at us: Chamath's *"the low end of the market is basically finished"* indicts low-end **per-seat SaaS vendors** — the incumbents whose death creates our vacuum — not micro-business demand for managed tools; the same analyst puts 90%+ of all code work in maintenance, which is the wedge.

---

## 11. The path — evidence before platform

The four tests that decide whether this is a company run **before** the irreversible engineering. All dates are relative to funding close (T+0); direct experiment cost is ~$40K inside a funded phase that also carries salaries, rented infrastructure, and the legal perimeter.

**Phase 0 — Concierge (T+0 → T+5, ~$350–500K).** No platform: tools hand-assembled behind a chat thread on rented infrastructure with real isolation and permissions; every manual intervention logged with an estimated automation cost — the concierge *is* the platform's requirements spec. It measures abandonment cause, coverage, third-tool rate, and generation/support cost directly; runtime cost and heal rates it only estimates, and the Phase 0 report says so.

| Gate | Test | Threshold | When |
|---|---|---|---|
| **E0** | Abandonment autopsy — 25 builder-community + 25 field-recruited abandoners, coded blind, reported separately | *"It broke"* < 30% → the maintenance thesis is wrong → redesign before any platform code. Also selects the co-founder profile | T+2 mo |
| **E1** | Coverage — 500 verbatim requests vs. the draft library, two raters, κ ≥ 0.75, Opal-free jobs discounted | ≥70% → freeze at 12 patterns · 55–70% (the forecast band) → one expansion cycle, re-measure · <55% → constrained thesis dead | T+3 mo |
| **E2** | Third tool — 100+ activated owners, 90 days, split-arm on shared workspace; **the cohort pays the real price ladder via manual invoicing** (unpaid pilots inflate every retention number) | ≥30% → platform business · <30% with alive-rate >55% → mandated pivot to utility pricing (not a kill) | T+7 mo |
| **E3** | Cost & touch — shadow ledger per tool | Fully-loaded median GM ≥65%; p90-account GM ≥20% | T+7 mo |

Phase 0 also runs the **Workshop sizing count** — R5 refusals with stated willingness-to-pay per 100 activated owners, plus post-refusal outcome (stayed / churned / went to a competitor) — the pre-committed gate that decides whether an in-house open tier ever earns its existence over referral.

**Phase 1 — The factory and the survival spine (T+5 → T+12).** 40–60 components, the constrained generator, health engine, failure taxonomy, fleet recompile, billing on measured costs. Ships the public proof: **one real vulnerability remediated across 100% of live tools in a single push, with a write-up** — plus a measured head-to-head against Replit App Monitoring on mean time to *unattended* repair. This is a positioning event as much as engineering: the operation layer's services players sell *claimed* accountability ("we take the call" — with no published SLA or certification anywhere in the category); we sell **verifiable** accountability — an attested alive-rate dashboard and a public patch log. Explicitly not built: open generation, native apps, autonomous rollback on stateful tools.

**Phase 2 — Shareable by default (T+13 → 18).** Invite flows, the franchise partner integration, template gallery from real anonymized tools.
**Phase 3 — Trust as product (T+19 → 24).** Public alive-rate dashboard with third-party attestation, SLA with service credits, SOC 2.
**Phase 4 — Widen (T+25 →).** Library expansion only — the invariant never relaxes; India/WhatsApp as a deliberate second product decision.

**The honest ceilings, so no one discovers them later:** executed well in the expansion world, $250–450M ARR and a $2–5B outcome; in the utility world (customers keep 2–3 tools forever — currently the likelier read), $60–120M ARR and $250–700M; the most probable result on merely adequate execution is a strategic acquisition by the SMB platform that should have built this. The large second act, for which the architecture is reserved: selling the fleet-reliability layer *beneath* the build-anything platforms — if Lovable and Replit generate millions of apps nobody can maintain, the maintenance layer gains a second customer: them.

---

*Deeper material: [product-technical-spec.md](product-technical-spec.md) (buildable detail) · [investor-panel-verdict.md](investor-panel-verdict.md) (five-lens adversarial review and how each objection was resolved) · [DECISION-LOG.md](DECISION-LOG.md) (every question asked and answered) · [OPEN-DECISIONS.md](OPEN-DECISIONS.md).*
