# The Small Software Company — Master Plan
### For investors and the founding team · Version 2.0 · August 2026

---

## 1. In one paragraph

A small business owner describes a problem in plain language — *"I need to know when we're running low on oat milk"* — and ninety seconds later she has a working tool, shared with her two staff, that she never has to maintain. We do not generate code. Every tool is assembled from a library of components we wrote, reviewed, and operate. That one decision means a security patch reaches every customer in a single push, the AI never writes the security layer, running a tool costs 3–6× less than any code-generating competitor, and we can promise what none of them structurally can: **it keeps working, and we own that.**

---

## 2. What changed, and what broke

**Creation is solved** — Lovable (~$500M ARR), Replit (~$525M ARR), Base44 (~$150M inside Wix), Google Opal free inside Gemini — and **84% of AI coding tool users now have no engineering background** (2026 surveys). Then the market reported what's missing:

| Signal | Value |
|---|---|
| AI-coding traffic, 12-week swing, early 2026 (analytics panels) | **−76%**; Lovable +207% → −37% |
| Non-technical user lifecycle (retention analyses) | Excitement wk 1 → doubt wk 3 → **abandoned by month 2** |
| AI-generated code shipping with vulnerabilities (Veracode; OX Security) | **45–62%**; 72% contain a hardcoded secret |
| AI-traceable CVEs, Jan → Mar 2026 (Cloud Security Alliance) | **6 → 15 → 35 per month** |
| Frontier code both secure **and** functional (July 2026 study) | **24–36%**; a dedicated security review lifts it only to 47–56% |

That last row kills the strategy the category runs on: **you cannot inspect security into AI-generated code after the fact** — Moltbook (1.5M tokens leaked) and the Tea App (72K images) both failed on missing access controls.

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

**The architectural invariant, in writing:** *no tool in the guaranteed fleet ever executes code outside the fleet-patchable component library.* It has a named owner, and the answer to exception requests is pre-decided: no. Demand we cannot cover graduates to a separately-branded **Workshop tier** — open generation, best-effort, honestly priced, carrying none of the warranty — which exists so a maturing customer walks upstairs instead of out, and never shares the core's brand promise, price, or patch pipeline. If the Workshop ever becomes the product, we are Lovable with worse distribution; capping it (~15% of engineering) is a governance rule, not a hope.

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
| **Runtime** | **$0.63** (scale-to-zero microVM) | **$0.12** (row in a shared interpreter) |
| Database, storage, monitoring | $2.10 | $0.70 |
| **Total** | **$6.33** | **$1.77** |
| Patch cost | O(customers) | **O(defect classes)** |

**3.6× on the total, 5× on the LLM line** — using the *scale-to-zero* competitor baseline deliberately, so the advantage survives their best case (5.8× against always-on containers). At $29: **78% vs 94% gross margin on infrastructure and inference.** Fully loaded, human support is the swing — and where fleet patching bends the curve from ~$0.80 to ~$0.05/tool-month, because a defect class seen three times becomes a code fix while codebase-per-user support stays linear in customers forever. The public proof: Base44's implied standalone gross margin, backed out of Wix's Q1 2026 filings, is **under 30% while charging metered credits.**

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

**What they shipped that we respect.** Replit's App Monitoring and Auto-Protect (April 2026): detection, alerts, diagnosis, *agent-prepared* patches — four of five pieces of maintenance-as-product. The fifth they structurally cannot ship: **autonomous application.** Auto-Protect emails each patch for two-click human review — per project, opt-in, defaults off — because unreviewed patches across 50M unique codebases would be fleet suicide. A dry cleaner will never click "review and republish." A 6–9 month lead, not a permanent moat — which is why a signed distribution partner precedes the seed round (§10).

**Our export answer** (the moat and the customer's exit being the same variable): all data as CSV/JSON plus the tool definition as readable YAML — free, every plan, forever. Data-and-spec export is not runnable-code export; homogeneity survives, and *"your data is always yours; the tool runs on us"* wins the trust argument Base44 just conceded.

---

## 7. The product, briefly

**Creation is a conversation.** One clarifying question — about *people*, not fields, because multi-user cannot be retrofitted: `"stock at my cafe, we keep running out of oat milk"` → *"Who else needs to use it — just you, or staff too?"* → a working tool at a link in about a minute. Employees use it by texting (`"2 crates tomatoes, 40"` → logged, with one-tap undo). When something breaks, the fix arrives before the complaint, in the same thread.

**Coverage comes from structure, not templates.** Demand over *vocabulary* ("ingredient," "client," "shift") is an infinite long tail; demand over *structure* ("record events, aggregate, alert on a threshold") is a power law with 12–30 heads — Glide needs 540 templates because four of its inventory templates are one structure. Our library: 34 components composing into 12 patterns ≈ **468 distinct tool structures** over unlimited vocabulary, with 40 pre-wired blueprints for the common jobs. **Stated plainly: our model forecasts ~62% of first requests served cleanly at launch (~74% with accepted degradations), against an architecture-freeze gate of 70% — the gap is 12–18 additional patterns and roughly a two-month delta, and the E1 coverage test (§11) decides which library ships.** When we can't build something, the user still leaves with something: the closest working version, a decomposition, a dated waitlist (only against a committed roadmap date), a graduation to the Workshop tier, or an honest referral to Lovable. Refusal rate is a KPI (8–15%) — near zero means we're shipping tools we can't keep alive.

**Tools know each other.** Shared workspace entities — Customers, Staff, Suppliers — live at the account level, referenced not copied: the Job Board and the Invoice Chaser see the same customer list. That is the consolidation wedge delivered (*"5–15 subscriptions that don't talk to each other"*), and it makes tool #3 cheaper and more valuable than tool #1 — our one concrete lever on purchase frequency. Free for us; impossible for codebase-per-user architectures without writing integrations.

**Connectors:** Gmail *and Outlook/Microsoft 365*, both calendars, SMS, Stripe (the operator holds the account; we never touch funds), Sheets/CSV. Base44 has no native Microsoft 365 connector — and trades, clinics, and professional services, our commercial core, run Microsoft. Connector auth expiry is the top cause of silent tool death in this category, so liveness is checked hourly with one-tap re-auth in chat.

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

**$29 first tool · $19 additional · $12 from the fifth** — one invoice line, annual default. **People are free; tools are paid**: unlimited members and viewers, so a 5-person business that would pay ~$1,200/month across 8 per-seat SaaS products pays $67 here. A legible allowance (20 changes per tool per month; hitting it starts a conversation, never a bill) — and **repairs are always free and always ours: we never bill our own model's retries**, which is the loudest complaint against credit-priced competitors inverted into the pitch: *we get paid when your tool works, not when it breaks.* Plus an underwriting rule (we may decline or re-tier a tool we cannot keep alive at the price) and the public export commitment (§6).

---

## 10. Market and distribution

Sized bottom-up in revenue terms at the actual price ladder — not addressable-spend fiction; she keeps her POS and payroll, and the tracker replaces a whiteboard:

| 20M NA qualifying operators × | Conservative | **Base** | Aggressive |
|---|---|---|---|
| attach / tools per customer | 5% / 1.8 | **10% / 2.6** | 18% / 4.0 |
| **NA SAM (annual revenue)** | $0.5B | **$1.4B** | $3.7B |
| Global TAM (~120M reachable SMEs) | — | **~$8B** | — |

**$100M ARR ≈ 140K customers at ~$713/year.** The number that matters more than size: **customer lifetime value swings ~9× on the 90-day alive rate alone** — retention *is* the valuation, which is why the maintenance layer is the company. At target retention and fully-loaded margin the sustainable CAC ceiling is **$183–219** — paid acquisition is viable but thin, so distribution leads with partners: **franchise systems first** (~800K US units running near-identical procedures; one franchisor broadcast channel per system; the founder operates a CodeNinjas franchise and has direct access — one signed LOI precedes the seed round), then bookkeepers and accountants, then aggregated small-org buyers. The Base44 lesson makes this non-optional: ~$3.5M ARR standalone became ~$150M inside Wix. The product didn't get 40× better; it got attached to distribution.

---

## 11. The path — evidence before platform

The four tests that decide whether this is a company run **before** the irreversible engineering. All dates are relative to funding close (T+0); direct experiment cost is ~$40K inside a funded phase that also carries salaries, rented infrastructure, and the legal perimeter.

**Phase 0 — Concierge (T+0 → T+5, ~$350–500K).** No platform: tools hand-assembled behind a chat thread on rented infrastructure with real isolation and permissions; every manual intervention logged with an estimated automation cost — the concierge *is* the platform's requirements spec. It measures abandonment cause, coverage, third-tool rate, and generation/support cost directly; runtime cost and heal rates it only estimates, and the Phase 0 report says so.

| Gate | Test | Threshold | When |
|---|---|---|---|
| **E0** | Abandonment autopsy — 25 builder-community + 25 field-recruited abandoners, coded blind, reported separately | *"It broke"* < 30% → the maintenance thesis is wrong → redesign before any platform code. Also selects the co-founder profile | T+2 mo |
| **E1** | Coverage — 500 verbatim requests vs. the draft library, two raters, κ ≥ 0.75, Opal-free jobs discounted | ≥70% → freeze at 12 patterns · 55–70% (the forecast band) → one expansion cycle, re-measure · <55% → constrained thesis dead | T+3 mo |
| **E2** | Third tool — 100+ activated owners, 90 days, split-arm on shared workspace | ≥30% → platform business · <30% with alive-rate >55% → mandated pivot to utility pricing (not a kill) | T+7 mo |
| **E3** | Cost & touch — shadow ledger per tool | Fully-loaded median GM ≥65%; p90-account GM ≥20% | T+7 mo |

**Phase 1 — The factory and the survival spine (T+5 → T+12).** 40–60 components, the constrained generator, health engine, failure taxonomy, fleet recompile, billing on measured costs. Ships the public proof: **one real vulnerability remediated across 100% of live tools in a single push, with a write-up** — plus a measured head-to-head against Replit App Monitoring on mean time to *unattended* repair. Explicitly not built: open generation, native apps, autonomous rollback on stateful tools.

**Phase 2 — Shareable by default (T+13 → 18).** Invite flows, the franchise partner integration, template gallery from real anonymized tools.
**Phase 3 — Trust as product (T+19 → 24).** Public alive-rate dashboard with third-party attestation, SLA with service credits, SOC 2.
**Phase 4 — Widen (T+25 →).** Library expansion only — the invariant never relaxes; India/WhatsApp as a deliberate second product decision.

**The honest ceilings, so no one discovers them later:** executed well in the expansion world, $250–450M ARR and a $2–5B outcome; in the utility world (customers keep 2–3 tools forever — currently the likelier read), $60–120M ARR and $250–700M; the most probable result on merely adequate execution is a strategic acquisition by the SMB platform that should have built this. The large second act, for which the architecture is reserved: selling the fleet-reliability layer *beneath* the build-anything platforms — if Lovable and Replit generate millions of apps nobody can maintain, the maintenance layer gains a second customer: them.

---

*Deeper material: [product-technical-spec.md](product-technical-spec.md) (buildable detail) · [investor-panel-verdict.md](investor-panel-verdict.md) (five-lens adversarial review and how each objection was resolved) · [DECISION-LOG.md](DECISION-LOG.md) (every question asked and answered) · [OPEN-DECISIONS.md](OPEN-DECISIONS.md).*
