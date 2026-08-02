# Master Plan v3 — The Small Software Company
**August 2026 · Supersedes Master_Plan_Revised.docx · For early investors and the foundational team**

*This version incorporates: the August 2026 competitive analysis, five design modules (component framework, market sizing, chat interaction model, technical architecture, metrics/roadmap/team), and a five-lens adversarial investor review. Where the review overturned a prior position, this document adopts the correction and says so.*

---

## 1. The Opportunity — Restated for August 2026

Every platform shift mints consumer giants. AI is the biggest shift yet — and three years in, the creation problem is solved. Lovable ($500M ARR), Replit ($525M ARR), and Base44 ($150M ARR inside Wix) proved that anyone can describe software and get it. 84% of AI coding tool users now have no engineering background.

Then the market told us what's actually missing. Global AI coding traffic fell 76% in twelve weeks. Lovable's growth swung from +207% to −37%. The non-technical user's lifecycle is now documented: excitement in week one, doubt in week three, **abandonment by month two**. The "$20/month tool" costs $200/month to keep alive by day 90. 45–62% of AI-generated code ships with vulnerabilities; AI-traceable CVEs went 6 → 15 → 35 per month across Q1 2026.

The creation land-grab is over and it produced a graveyard. What no one has built is the thing that comes after creation: **small software that stays alive** — deployed, shared, maintained, and secured for people who will never open a repo, at a price that never surprises them.

**Small Software:** high individual value, ultra-low user count (1–5 people), highly specific. An ingredient tracker with restock reminders. A job board for a three-person trades crew. A client intake tool for a solo bookkeeper. The tool appears, runs, is shared like a document — and someone other than the user is accountable when it breaks.

---

## 2. The One Bet

*The previous plan claimed five edges. The investor review demonstrated they are one bet with several names. We state it as one bet, because that is what it is.*

> **A tool assembled from a platform-owned, security-reviewed component library — never from generated code — can cover enough of what micro-businesses need (≥70% of first requests) while staying homogeneous enough that one patch fixes every customer's tool at once, one failure taxonomy covers the whole fleet, one price can be honestly promised, and the AI never writes the security layer.**

Everything else is downstream:

| Consequence | Why it follows |
|---|---|
| **Fleet patchability** — patch one component, fix 100,000 tools, zero user action | Tools are manifests over shared components, not snowflake codebases |
| **Autonomous repair** — a finite failure taxonomy that machines can work | Bounded component set → bounded failure classes |
| **A survivable flat price** | Constrained assembly moves LLM cost from ~$3.00 to ~$0.60/tool-month and makes it predictable |
| **Security by construction** | The model has no syntax in which to write an auth check, a SQL string, or a secret |
| **Multi-user permissions as platform primitives** | Roles and row-ownership are compiled beneath the generated layer, not written per-app |

**The durable claim — the one that does not expire:**

> **"When a flaw is found — by anyone, in anything — we fix every customer in one push. They send a blog post."**

**The customer-facing sentence — the one a buyer repeats to another buyer:**

> **"The AI decides WHAT your tool does. It never decides HOW your data is protected."**

*Order matters. The first sentence is the argument; the second is the packaging. Leading with the second invites the strongest objection available (§2, "what we no longer claim") — that models are getting better at security, so the moat has an expiry date. Leading with the first is invariant to model quality, and gets more valuable as models improve.*

**The architectural invariant, in writing:** *No tool ever executes code outside the fleet-patchable component library.* This invariant has a named owner (the founding Component Librarian, §13) and a pre-decided escalation path for the first customer who asks for an exception: the answer is no, with a referral to Lovable or Replit. The previous plan's Phase 3 ("progressively open generation") is deleted. Widening means **library expansion** — more reviewed components, richer composition — never open codegen. The moment arbitrary generated code enters one tool, that tool leaves the patch pipeline, breaks the price envelope, and voids the compliance claim. If we ever ship per-tool codegen, we are Lovable with worse distribution.

**What we no longer claim:**
- ~~"Uptime as the product"~~ — Replit shipped App Monitoring (Apr 29, 2026) and Auto-Protect (Apr 22, 2026): detection, notification, diagnosis, and patch generation. Four of five components of the old E1, ninety days before this plan. What Replit structurally cannot ship is the fifth: **autonomous application** — applying an unreviewed patch to 50M snowflake codebases with no test coverage would destroy their users' apps. Our claim is *autonomous fleet patching*, and we will prove it publicly (§10).
- ~~"We fix it before you notice"~~ — unhonest for semantic failures (the total that omits tax, the reminder in the wrong timezone), which no health check can see. Our claim: **whole categories of error are unrepresentable** (components carry invariants — the money component knows tax, the schedule component owns timezones, writes are idempotent by construction), and what can break, we detect and repair fleet-wide.
- ~~"Lovable and Replit can't copy this because their users are developers"~~ — falsified by our own data (84% non-technical). The real reason they can't copy it: **they cannot keep the fleet homogeneous.** Their product *is* the exportable codebase; the moment a user can edit or export, fleet patchability is gone for that tool. A constrained tier inside an open product is a demo, not a service. Wix/Base44 is the competitor with no such dilemma — we beat them on the operational commitment (autonomous patching, priced warranty, published alive-rate), not on constraint.
- ~~"AI writes insecure code, therefore we are safer"~~ — **we concede the trend outright.** Model code quality is improving and will keep improving; a thesis that requires AI to stay bad at security has an expiry date, and a sophisticated investor will price that in. Three claims were being conflated: *"the model writes secure code"* (improving — conceded), *"the deployed system is secure"* (mostly configuration, deployment topology, secrets, dependency chain, and access control — only partly a model question), and *"when a flaw is found, someone can fix every deployment"* (**not a model-capability question at all**). Security is not a property of code at generation time; it is a property of **operations over time** — perfect code at T is vulnerable at T+1 when a dependency CVE lands or a new attack class invalidates a previously correct pattern. Log4Shell was not a code-generation failure. So the durable claim is remediation topology, not model distrust; the two supporting legs that also don't expire are **accountability** (a shop owner wants a responsible party, not probabilistically-secure software — a business-model claim) and **provable configuration** (multi-tenant isolation, row-level access, secrets, egress allowlists cannot be centrally proven correct across millions of snowflake codebases at any model quality).

---

## 2b. Why Constrained Wins At This End — The Argument

*The most common objection is not technical. It is: "the market is going toward 'build anything,' and you are betting against it." The answer is cost and complexity, and it is arithmetic, not philosophy.*

### We are not betting against "build anything." We are betting that it doesn't reach this customer.

"Build anything" is **already solved, well funded, and about to be free.** Lovable ($12B talks), Replit ($9B), Base44 inside Wix, and Google Opal at zero price inside Gemini. Entering that race means competing on model quality against firms with 10–100× our capital, at a price converging on free. It is the most crowded position in software.

It is also **empirically broken at the low end**: 84% of users are non-technical, AI-coding traffic fell 76% in twelve weeks, abandonment lands at month two, 45–62% of generated code ships with vulnerabilities. The dream works for developers and prototypes. It does not work for a person with three employees and no capacity to own a codebase.

### The cost argument: the price point dictated the architecture

At 1–5 users per tool, open generation's economics do not close.

| Cost line (per tool-month) | Open generation | Constrained assembly |
|---|---|---|
| Generation, amortized, incl. failed retries | ~$0.60 | ~$0.35 |
| **LLM for changes + repair loops** | **~$3.00** | **~$0.60** |
| **Idle runtime** (container vs. row in a shared interpreter) | **~$4.53** | **~$0.12** |
| Database, storage, monitoring | ~$2.10 | ~$0.70 |
| Failure surface | unbounded | 10 enumerable classes |
| Patch cost | **O(customers)** | **O(defect classes)** |
| **Total COGS** | **~$7.35** | **~$1.30–2.20** |

On a $29 product that is roughly the difference between ~75% and ~25% gross margin. The empirical proof is public: **Base44 backed out of Wix's Q1 2026 financials implies a standalone gross margin under 30% — while charging metered credits that pass cost through to the user.** The open path does not clear even for the category leader, subsidized, with the cost passed on.

> **You cannot serve a three-person business at $29/month with open generation. The constraint is not a philosophical preference — it is what the arithmetic permits.**

### The complexity argument: at this end, every choice is a cost

Willingness to absorb complexity scales with the payoff. A developer building a product absorbs enormous complexity, because the payoff is a business. A dry cleaner tracking jobs absorbs approximately zero, because the payoff is twenty minutes a day.

So at the low end, **optionality is a tax.** "Build anything" maximizes choices; this customer needs choices minimized. The product that wins here is the one that removes decisions — and a system that can only build 468 shapes makes far better decisions inside them than a system that can build anything and must be told which.

### The historical pattern: the constrained product is usually the bigger business

Every platform shift produces an unconstrained professional tool *and* a constrained consumer product. The constrained one is not lagging on a trend line — it is a different market that opens **because** the unconstrained one exists and is too hard.

| Unconstrained | Constrained | Which was bigger |
|---|---|---|
| Photoshop | Instagram | Instagram |
| HTML + hosting | Squarespace / Wix | Wix |
| Postgres | Airtable | different market entirely |
| Final Cut Pro | TikTok | TikTok |
| Native mobile SDKs | no-code app builders | broader by user count |

### The trend argument, inverted

As models improve, generation gets cheaper and more commoditized — which moves differentiation **from generation to operation.** Better models make this position stronger, not weaker: they commoditize the axis we are deliberately not competing on, and they produce more deployed software that someone has to keep alive.

### The honest counter, stated first

If free platform tools cover the *simple* half of use cases, our addressable set shrinks to the *complex* half — which constrained assembly handles worst. This is objection №20 and it is not solvable, only measured: **the coverage test must discount jobs Opal already does free.** If we only clear 70% by counting those, the number is inflated.

---

## 3. The Product — Three Layers

**Layer 1 — The Experience.** Describe a problem in plain language, in chat; receive a working, shareable tool in about a minute. The tool is a link/PWA; chat is the creation and support surface. Multi-user from birth: Owner/Manager/Member/Viewer plus row-level ownership, granted like a Google Doc ("let Priya edit, let Sam only add entries"). No configuration. No surprise bills. "No accounts" is an *experience* claim — no signup form, no password before value — not an architecture claim; identity is a durable internal principal from the first message (§14).

**Layer 1b — The Workspace (your tools know each other).** Shared business entities — Customers, Staff, Suppliers, Items, Locations — live at the **account** level and are *referenced, not copied* by individual tools. The Job Board and the Invoice Chaser see the same customer list; the Stock Tracker and the Supply Order see the same suppliers. `ToolSpec` declares `uses: [workspace.customer]`; access resolves as role-in-tool × role-in-workspace through the same compiler.

*Why this is a first-class layer and not a later feature:*
1. **It is the consolidation wedge, actually delivered.** Segment B's complaint is not "many line items" — it is *"5–15 subscriptions that don't talk to each other."* Without shared entities we ship a nicer version of the same fragmentation, and the wedge stays rhetorical.
2. **It is the only concrete mechanism we have against the low-frequency risk (§12, K4).** Today tool #3 costs the same effort as tool #1. With a workspace, tool #3 arrives pre-populated with her customers and staff — **cheaper to create and more valuable than tool #1.** That is a lever on the third-tool rate, which is the number the company hinges on.
3. **It is nearly free for us and structurally impossible for Lovable.** Their tools are separate codebases with separate databases; joining data means writing an integration. Ours are rows in one table under one account, already governed by a compiled policy layer — cross-tool reference is a *permission* question, not an engineering one. This is a moat property nobody has claimed.
4. **It is a month-one decision.** Retrofitting shared entities across live tools is the same class of migration disaster as retrofitting multi-tenancy: re-parenting rows and guessing ownership, where a wrong guess is a leak.

*Tested in Phase 0 by hand-building the concierge cohort's second and third tools on shared data and measuring the effect on third-tool rate — the cheapest possible read on the plan's biggest risk.*

**Layer 2 — The Fleet Control Plane (the moat).** The component library, its compiler, the health engine, the failure taxonomy, the recovery ladder, and fleet-wide patching. Tools are declarative manifests (`ToolSpec`); 100,000 tools are 100,000 rows, not 100,000 codebases. Sandboxing and cost observability are **bought** (Cloudflare Workers for Platforms, E2B, Langfuse, ClickHouse) — the previous plan called these "the hardest technical domain"; they are line items. The four things a competitor cannot buy: the spec registry and compiler, the permission compiler, the data gateway, and the health/repair engine.

**Layer 3 — Cost Underwriting (the pricing weapon).** Per-tool, per-stage cost attribution — generation including failed loops, runtime, in-tool AI, repair, human support — from day one. Not a product domain (Langfuse/Portkey/OpenMeter shipped that); an **underwriting capability**: it is what lets us promise a flat, legible price and decline or reprice the tools we cannot keep alive at it. The one proprietary piece is the per-tool cost *predictor*.

---

## 4. Who We Serve

| Segment | NA size | Job | Role in plan |
|---|---|---|---|
| **A. Micro-employer, 1–9 staff** (trades, salon, café, daycare, service firms) | ~5.8M | Jobs, inventory, shifts, deposits, client history — currently on a whiteboard | **Commercial core.** Highest revenue/customer ($730/yr), best retention, only segment that exercises multi-user |
| **B. Primary-income solopreneur** | ~12.7M | Client tracker, invoice chaser, intake, proposals — consolidating 5–15 single-purpose subscriptions | **Learning engine.** Cheapest to reach and instrument; weakest LTV (business churn). Do not build the model on B |
| **C. Ops person in a small org** (church admin, school coordinator, HOA, nonprofit) | ~1.4M | Sign-ups, rosters, approvals | **Distribution unlock.** Only segment with pre-aggregated buyers — one diocese/association is hundreds of accounts. Partnership pilot runs in parallel with launch, not after |

**Not our user:** developers, founders building products, anyone whose first word is "app." If they say "app," they are Lovable's. If they say "I need to keep track of…" they are ours.

### The scope boundary — stated precisely, because the pitch is ambiguous without it

> **We build the tool a business runs *with*. We do not build the platform a business is built *on*.**

"Production-ready" in this document means **reliable for its 1–5 users** — not scalable to thousands. The caps are architectural and declared in every `ToolSpec`: **≤25 members, ≤50,000 rows, ≤5 GB.** A tool that outgrows them is *graduated* to a dedicated shard (expected <0.5% of tools), and a request that arrives already needing more is refused at rung R5 with a redirect to Lovable or Replit.

This is a deliberate boundary, not an omission. The entire cost structure — shared spec interpreter, tools-as-rows, ~$0.12/tool-month idle — **works only because the workloads are tiny.** Serving scalable, customer-facing, business-critical services would require per-tenant infrastructure, autoscaling, capacity planning, and the fleet of infrastructure-managing agents that implies. That is Replit's business, it costs what Replit costs, and it cannot be delivered at $29/month. Anyone reading the plan and picturing "a platform you could build a startup on" is picturing the wrong company.

**Removed from beachhead until the compliance gate exists (§14):** dental practices and any PHI/regulated-data vertical. Naming a PHI vertical while pitching security as the moat was an error.

**Qualifying pool: ~20M North American operators** (SBA/ISED-derived; see the market model). The largest unvalidated assumption: that a non-technical operator can describe her problem well enough in plain text to get a working tool. Phase 0 measures exactly this.

---

## 5. Market — Honest Numbers

*The old TAM ($300–400B global SMB SaaS spend) is retired. It was a displacement number, and we are not displacing anyone — the restaurant owner keeps her POS and payroll; the tracker replaces a whiteboard. This is new spend, and new-spend TAMs are smaller and grow faster.*

**Bottom-up (revenue terms):** 20M NA qualifying operators × attach × tools/customer × price × 12.

| | Conservative | **Base** | Aggressive |
|---|---|---|---|
| Attach at maturity | 5% | **10%** | 18% |
| Tools per paying customer | 1.8 | **2.6** | 4.0 |
| NA SAM (annual revenue) | $324M | **~$1.2B** | ~$5.0B |
| Global revenue TAM (~120M reachable SMEs) | $2.5B | **~$7B** | $23B |

*(Base case shown at the blended realized price of ~$19/tool-month; the §8 pricing raises the first-tool price, which lifts these numbers ~15–25% if it holds.)*

**Top-down check:** observed paying-customer ARPU in this category is $42–63/mo (Base44, Lovable) to $175/mo (Replit, consumption-billed). Our base case (~$49–57/mo per customer) sits inside the band — with deliberately truncated tails, much higher intended conversion (intent-driven, not curiosity-driven funnel), and longer months-alive as the entire bet.

**Two worlds** (resolved by Phase 0):

| | **World 1 — Platform** (≥30% build a 3rd tool) | **World 2 — Utility** (2–3 tools, forever) |
|---|---|---|
| NA SAM | ~$1.4B | ~$1.0B |
| Customers for $100M ARR | ~146K | ~209K |
| NDR | 105–120% | 85–95% |
| Growth | Logos + expansion | **Logos only, forever** |
| Likely multiple | 8–12× ARR | 4–6× ARR |

On current evidence **World 2 is more likely** (the micro-business job set is finite; ultra-specific tools close jobs rather than open them; Glide's own 1/3/unlimited price ladder is the tell). World 2 is not failure — it is a different company: front-loaded pricing, acquisition-dominant GTM, marketing-heavy org. The worlds differ ~30% in market size and enormously in mechanics and multiple.

**The valuation is retention.** LTV swings **9.4×** ($107 → $1,011) as Day-90 Alive Rate moves from the category baseline (0.35) to best case (0.85), on identical pricing. At D90AR < 0.70, paid acquisition is unaffordable (CAC ceiling $75–140 vs. $200–500 market rates) — which is why distribution is partner-led (§9), not paid.

**Honest ceiling, stated before an investor states it:** World 1 executed well: **$250–450M ARR by year 7–8, $2–5B enterprise value.** World 2: **$60–120M ARR ceiling, $250–700M value** — an excellent founder outcome, below a fund's $10B-return bar. The genuinely large second act, for which architecture is reserved: selling the fleet-reliability layer as infrastructure *underneath* other builders' output. The most probable exit if we execute only adequately: strategic acquisition by Shopify/Square/Intuit/Wix at $80–200M — we plan for the larger outcome while acknowledging this one exists.

---

## 6. Competition — Updated Board

| Player | Position (Aug 2026) | What they own | What they cannot do |
|---|---|---|---|
| **Replit** | 50M users, $525M ARR, $9B. **App Monitoring (Apr 29) + Auto-Protect (Apr 22)**: uptime checks, alerts, agent-diagnosed root cause, agent-prepared patches — human-reviewed, per-project, opt-in | Creation + deploy + now detection/diagnosis | **Autonomous application.** Unreviewed patches on 50M snowflake codebases would be fleet suicide. A dry cleaner will never click "review and republish" |
| **Lovable** | 8M users, ~$500M ARR, talks at $12B | Brand, full-stack codegen | Fleet operations of any kind — every user owns a unique codebase; no shared patch, no shared test, no bounded support cost |
| **Base44 / Wix** | 2M+ users, ~$150M ARR. Bundled DB/auth/hosting. **Added code export** to answer lock-in criticism; implied standalone gross margin sub-30% *while charging metered credits* | The closest analog + Wix's SMB distribution. **The real competitor** — no innovator's dilemma; template curation is 20-year muscle memory | The operational commitment: no priced warranty, no autonomous repair, no published alive rate; export move runs *away* from fleet homogeneity |
| **Google Opal / OpenAI Apps / Anthropic Cowork** | Free or bundled; Opal inside Gemini with agent steps | Zero-price creation at planetary distribution | Durable multi-user tools with data, roles, and an accountable operator. Platform owners commoditize creation; they do not sign warranties to consumers. Their free tier is our top-of-funnel: they normalize "describe → get a thing," then hand us the aftermath |
| **Vertical SaaS** (Jobber, Housecall Pro, Square, Toast) | Own the search terms and the operator's wallet | The comparison set for price and trust | The long tail of specific jobs — their product is 90% wrong for a specific need at $200/mo |
| **Agent-company thesis** (Polsia, Paperclip, GIC) | Different axis: replace the company vs. tool the operator | Our investors' attention | Our users. Watch Paperclip: budgets + audit logs + heartbeat scheduling ≈ 60% of a control plane |

**The true incumbent in the beachhead is "no software at all"** — the whiteboard, the notebook, the group chat. That makes this category-creation GTM, which is exactly why the channel partner (§9), not paid search, is the plan.

---

## 7. The Edges — Restated and Ranked

1. **Fleet homogeneity** *(the asset).* One library, one taxonomy, one patch pipeline. Warranty cost O(defect classes), not O(customers). Proven publicly with one fleet-wide patch event (§10).
2. **Security by construction** *(the sellable expression — never the load-bearing argument).* AI never writes auth, queries, or secrets — it has no syntax for them. Structurally eliminates the classes behind Moltbook (1.5M tokens leaked) and Tea App (72K images): OWASP A03, A02, A05, A07, A08 by construction. Honest framing: *we do not claim AI writes insecure code; we claim AI never writes the security-relevant code at all — and when a flaw is found anyway, we are the only ones who can fix every deployment at once.* If challenged on model improvement, the answer is the §2 concession plus the pivot to remediation topology; never defend the premise that AI stays bad at security.
3. **A priced warranty, not unlimited insurance** *(the offer, corrected in §8).* Predictable price, legible allowance, our retries never billed.
4. **Multi-user from birth** *(the retention primitive — no longer claimed as a growth engine).* Roles beneath the generated layer; the thing Glide/Softr ceiling out on and single-player-with-a-link architectures cannot retrofit. The viral-loop claim is demoted to a measured hypothesis: invitees are employees, not buyers; operator-to-operator spread is real but is community GTM, not a product loop. Instrumented from user one (non-owner → own-tool rate; gate ≥15% by day 60).
5. **Channel-native creation** *(a per-market decision, no longer an edge).* **North America launches web PWA + SMS.** WhatsApp — BSP integration, template approvals, Meta dependency — is deferred to India expansion, saving roughly an engineer-quarter in year one. The chat interaction model (spec §3) is channel-agnostic.

---

## 8. Pricing — The Priced Warranty

*The previous "flat price per living tool: building free, fixing free, changing free" was an unlimited-claims insurance contract with no deductible, no exclusions, and no underwriting — refuted by our own citation (GitHub moved Copilot to usage-based billing because flat was negative on the heaviest 10%). The category's real complaint is unpredictability, not metering. Users read a rate limit as fairness; they read a credit meter as a trap.*

**The offer:**

- **First tool: $29/month. Additional tools: $19, tools 5+: $12.** Billed as one line ("3 tools — $67/month"). Annual default (2 months free) — takes payment processing from 5.4% to 0.6% on a micro-ticket and attacks monthly churn simultaneously.
- **People are free. Tools are paid.** Unlimited members/viewers (~$0.10–0.30/mo marginal cost) — the cheapest possible differentiator against per-seat SaaS.
- **A generous, legible allowance:** 20 changes and unlimited *repairs* per tool per month. **Repairs are always free and always ours** — we never bill our own model's retries or failures; that is the flag in the ground. A *change* (new field, new rule, new view) draws on the allowance. The boundary is written and shown in-product. Hitting the cap triggers a conversation, never a bill.
- **The underwriting rule:** we may decline or re-tier a tool we cannot keep alive at the price (measured by the cost predictor), stated in plain terms before purchase. An insurer that cannot decline a risk is not an insurer.
- **Free tier:** first tool free for 30 days — time-capped, not capability-capped (free-forever at ~$2.20/mo COGS is a $205 effective CAC against a ~$140 ceiling). Free tier: 1 tool, 1 user, no public intake links, no notifications.
- **Free generation is a CAC line, not a COGS line:** budgeted, cohort-attributed, circuit-breakered. At ~$0.50–1.50 per constrained creation and measured conversion, cost per paying account through free creation (~$33 modeled) beats any paid channel available to us — *if* capped. One viral "free unlimited AI builder" post must hit a breaker, not a wallet.
- **Dunning:** day 0 in-chat notice → day 7 read-only → day 30 export-only → day 90 delete; owner *and* members notified; ownership transfer exists as a primitive.
- **Export, committed publicly:** all tenant data as CSV/JSON, self-serve, free, on every plan, forever; the ToolSpec as readable YAML with a published grammar. We indicted Base44 for lock-in; our architecture is *more* locked-in (there is no code to export), so the data-and-spec commitment is louder. **We price on uptime, not hostage-taking.**

**Cost basis (constrained assembly, base case):** ~$1.30–2.20 COGS per tool-month → ~85% gross margin at the median. The gates that keep it true (§11): p95 account cost ≤45% of price, p99 ≤100%, human touches < 0.10/tool-month. Gross-margin floor at the 90th-percentile *account*: 20%.

---

## 9. Distribution — A Partner, Not a Pipe

*The previous plan diagnosed that Base44 was worth $3.5M standalone and $150M inside Wix — then named a channel (WhatsApp) instead of a channel partner. Corrected.*

1. **Franchise systems first.** ~800K US franchise units; 1–10 staff each; near-identical operating procedures across a system; a franchisor with a mandate and a broadcast channel to every unit. One relationship = thousands of near-identical deployments of the same 5–10 blueprints — which also concentrates the coverage problem into its easiest form. **The founder operates a CodeNinjas franchise and has direct access to this world. Milestone: one signed LOI or paid pilot with a franchisor or franchise association before the seed round.**
2. **Bookkeepers and accountants** — the actual trusted advisors of micro-business; each touches dozens to hundreds of operators.
3. **Segment C aggregators** — dioceses, school districts, HOA management companies, nonprofit associations.
4. **POS/accounting marketplaces** (Square, Toast, Clover, QuickBooks, Xero) — later; they are also acquirers.
5. **The share loop** — real but supporting: measured, not assumed.

Paid acquisition is not in the year-one plan at all; it is unaffordable below D90AR 0.70 and unnecessary above a working partner motion.

---

## 10. The Path

*The single largest correction from the investor review: the previous plan scheduled the experiments that decide whether this is a company behind 12–18 months of irreversible engineering. Inverted. The cheap tests run first; the platform is built against their evidence.*

### Phase 0 — Concierge Uptime (Months 0–4) · ~$350–500K total
No platform. A chat number (SMS/web) + PWA, tools hand-assembled behind the curtain on rented infrastructure (Airtable/Softr/retool-class + scripts), real isolation and permissions, full telemetry and a shadow cost ledger from message one.

**Runs all four company-deciding experiments simultaneously:**

| Experiment | Design | Gate | Date |
|---|---|---|---|
| **E0. Abandonment autopsy** (first, ~$10–20K, 3 weeks) | **Split sample, reported separately and never pooled: 25 builder-community abandoners + 25 field-recruited micro-business operators** who abandoned any operational tool (the builder communities are the population §4 explicitly disowns — pooling them is a validity failure no sample size fixes). Pre-registered codebook, two raters, κ ≥ 0.75, multi-cause rule, agreed with the third party before fieldwork. Blind coding into: *(a) it broke or gave wrong answers · (b) I stopped needing it · (c) slower than my old way · (d) couldn't get it to do the new thing · **(e) maintaining it cost more than it saved me***. **Plus the causal arm: split the Phase 0 concierge cohort into proactive-maintenance vs. break-fix-on-request and read differential D90AR at day 90** — that is the experiment that actually tests the thesis, and it costs concierge labour, not research budget | **Report (a), (d) and (e) separately — never summed.** (a) tests the maintenance thesis; (d) is a *coverage* failure that feeds E1 and argues **against** a small library; (e) is the tinkering-burden hypothesis. **(a) < 30% → the maintenance thesis is wrong** → redesign around usefulness and engagement **before any platform code**. **(e) > 25% → the enemy is fiddling, not breakage** — the change allowance becomes a product feature rather than a pricing device, and the roadmap prioritises "fewer decisions" over "faster repair." Also decides the co-founder (§13) | Sep 2026 |
| **E1. Coverage test** | 500 verbatim requests (concierge intake, paid gig postings, field intercepts, forums, partners); two independent raters vs. the draft library, κ ≥ 0.75 | **≥70% covered** → freeze 12-pattern/34-component architecture. 55–70% → one expansion cycle, re-measure. <55% → constrained thesis dead; re-plan as vertical template business | Oct 31, 2026 |
| **E2. Third tool** | 100+ activated owners (segments A+B), 90 days, concierge-fulfilled. **Split-arm: half the cohort gets tools 2 and 3 built on shared workspace entities (inherited customers/staff/suppliers), half gets standalone tools** | **≥30% build a 3rd tool** → platform business. <30% with D90AR >55% → **mandated pivot** to utility pricing/GTM (not a kill). <15% AND D90AR <45% → kill. **Secondary read: does the workspace arm beat the standalone arm on third-tool rate and time-to-third-tool?** If yes, workspace is confirmed as a month-1 architecture commitment | Dec 15, 2026 |
| **E3. Cost & touch reality** | Shadow ledger per tool: generation, edits, runtime, support minutes | Median GM ≥65%, p90-account GM ≥20%, touches <0.20/tool-month at concierge; modification p95 token cost measured (the number that decides whether the Base44 sub-30% margin comparable binds us) | Dec 2026 |

Every manual intervention is logged as a future automation ticket with an estimated automation cost — the concierge *is* the requirements spec for the platform.

### Phase 1 — The Factory and the Survival Spine (Months 5–12)
40–60 reviewed components; the constrained generator (ToolSpec pipeline, spec §5); health engine, failure taxonomy F1–F10, recovery ladder through component rollback; fleet recompile in CI; **flat-with-allowance billing on empirical COGS**; one geography (NA), one channel (web+SMS), one vertical to start.
**Ships the public proof:** one real vulnerability or dependency break remediated across 100% of live tools in a single push, zero user action, with a write-up — paired with a measured head-to-head vs. Replit App Monitoring (mean time to detection, mean time to **unattended** repair) on an injected fault set. The moat, made visible, within six months of platform start.
*Exit:* 2,000 living tools; coverage ≥70% live; auto-heal ≥65%; D90AR ≥50%; touches ≤0.30/tool-month.
*Explicitly not built:* open generation, WhatsApp, iOS/Android, enterprise anything, autonomous rollback on stateful tools (forward-fix only until the migration algebra is proven).

### Phase 2 — Shareable by Default (Months 13–18)
Invite flows, role legibility, the franchise/association partner integration, template gallery seeded from real anonymized tools. *Exit:* 12,000 living tools; share rate ≥45%; partner arm CAC payback ≤9 months; D90AR ≥55%.

### Phase 3 — Trust as Product (Months 19–24)
Public D90AR dashboard with third-party attestation; published component security review; SLA with service credits; SOC 2 Type I. *Exit:* 40,000 living tools; auto-heal ≥80%; fixed-before-noticed ≥80%; touches ≤0.06.

### Phase 4 — Widen the Aperture (Month 25+)
More components (never open codegen), India/WhatsApp entry as a deliberate second product decision (Khatabook's lesson priced in: Indian micro-merchants pay for money movement, not tools — entry requires a payments-adjacent wedge), localized pricing. Gate: no surface widens unless its failure classes are already covered by the heal loop.

---

## 11. Metrics

**North star (internal): Net Living Accounts** — accounts with ≥1 tool receiving a human, **non-owner** session in the trailing 7 days. *(Denominated per account, not per vendor-defined tool — under per-tool pricing, tool-denominated aliveness let us grade our own homework.)*

**Published truth metric: Day-90 Alive Rate** — audit-proof definition (spec §6): cohort frozen at day 14 in an append-only manifest; qualifying use = human-initiated session with a read or write, staff/synthetic/cron excluded; deleted-after-activation counts dead; suspended-for-nonpayment counts dead; annual third-party attestation. Natural ceiling ~70–75% (some tools legitimately finish their job — reported as *Retired-Complete*). Category baseline we attack: 10–15%.

**The most important internal number for the first twelve months: involuntary vs. voluntary tool death.** Involuntary share *is* the measured size of the maintenance wedge — instrumented from user one, because failure classification cannot be retrofitted onto a live cohort.

Counter-metrics against every gaming vector (denominator-shrinking, notification-farmed "use," toy-tool farming) are specified in the spec. Targets at M6/M12/M24, including: D90AR 45→55→65%, auto-heal 40→70→85%, touches 0.8→0.25→0.05/tool-month, contribution margin/tool −$4 → +$6 → +$13.

---

## 12. What Would Make Us Stop

| # | Kill criterion | Threshold | Date |
|---|---|---|---|
| K0 | Maintenance thesis false | Autopsy: breakage+extensibility <40% of abandonment | Sep 2026 — **before platform code** |
| K1 | Tools don't stay alive | D90AR <35% at ≥2,000 tools, no fixable cause | Jun 30, 2027 |
| K2 | Coverage fails | Live coverage <55% | Mar 31, 2027 |
| K3 | Healing doesn't scale | Auto-heal <55% frequency-weighted | Sep 30, 2027 |
| K4 | Neither habit nor utility | Third-tool <15% AND D90AR <45% | **Dec 15, 2026** — the fastest, cheapest kill |
| K5 | The tail eats the price | CM negative at ≥10K tools, p95 cost >100% of price, no surviving fix | Dec 31, 2027 |
| K6 | Trust failure | Any cross-tenant breach; or second material security incident within 90 days | Any time |
| K7 | No channel | No arm with CAC payback <18 months at ≥5K tools | Jun 30, 2027 |
| K8 | Platform owners close the gap | Free managed persistence + multi-user + uptime at parity, our D90AR edge <10 points | +12 months from their ship |

**Mandated pivot (not a kill):** third-tool <30% while D90AR >55% → World 2. Pricing front-loads, expansion revenue is struck from the model, acquisition becomes the company. Confusing this with failure would mean overspending on retention that was never the constraint.

---

## 13. Team

**The co-founder decision is made by E0 data, not preference:** breakage ≥40% of abandonment → a systems/appsec co-founder who has personally built and been on call for a multi-tenant authorization layer (the pitch is "trust us with your data"; a Head-of-Product résumé does not underwrite that alone). Breakage <30% → a GTM co-founder with SMB self-serve experience at 10K+ customer scale. **On the cap table before the round.**

First hires after: Runtime & Reliability engineer (has carried a pager; can name their worst outage and the structural fix) · **Component Librarian** (a named permanent role — owns the library, the constraints, and the invariant; visibly opinionated about saying no) · Conversational-surface product engineer · **Head of Tool Health** (support ops as a product function — every escalation becomes a component fix or heal rule; hired *before* growth) · Product security engineer (hire 5, not 8) · Growth engineer (partner integrations, loops) · Data/cost engineer (the ledger is underwriting) · Non-technical-HCI designer.

**Founder position, stated for diligence:** solo founder; Head of Product day job with IP-clearance position documented before the raise; direct SMB operating access through a CodeNinjas franchise (the distribution asset, now in the plan); full-time upon funding.

---

## 14. Trust, Compliance, and the Legal Perimeter

- **Acceptable-use policy + generation-time policy gate** before the first customer: the JobFrame is classified against a prohibited/restricted list at pipeline stage 1. Prohibited: PHI/clinical, payroll filing, tenant screening, debt collection, employee surveillance, immigration-status data, anything moving money we'd be liable for. Restricted verticals get an honest "we can't build that yet" + waitlist.
- **Identity:** internal principal ID as primary key; phone/channel as entry point only. Progressive hardening: step-up verification for Owner/admin actions, re-verification after 30-day dormancy or device change (number recycling is real: ~66% of recycled numbers retain live links to prior owners), session revocation not link revocation, immutable audit trail. Shared-device reality of micro-business is designed for, not wished away.
- **Data protection:** processor posture, earned — no tenant payloads in telemetry, no training on tenant data, click-through DPA + published sub-processor list from day one. **Compliance as a feature:** every tool that collects third-party data auto-generates a privacy notice; DSAR export/delete are platform primitives. Region-pinned data, per-tool encryption keys, crypto-shred deletion.
- **Public intake links** (forms filled by the operator's customers) are the highest-risk surface: separate domain, mandatory consent line, rate limits, upload hashing, published abuse@ with an SLA.
- **Liability:** ToS with a 12-month-fees cap, no-warranty-of-fitness for regulated use, written free-fix vs. change boundary; tech E&O/cyber conversation with a broker *now* — the underwriter's questions are free diligence.
- **Correlated risk owned honestly:** fleet homogeneity means one bad component patch is every customer's incident at once. Mechanisms, not intentions: numeric rollout rings (internal → 1%@72h → 10% → 50% → GA) with auto-halt on cross-tenant telemetry anomaly; a continuous RLS-escape fuzzer in CI; a fleet-patch rollback plan rehearsed before the first fleet patch; independent authz/tenancy pen review as a condition of the seed.

---

## 15. Capital Plan

**Now → seed:** $350–500K (angel/pre-seed) funds Phase 0 in full — the four experiments, the concierge cohort, the coverage corpus, legal perimeter, and the identity design. Kill gates K0 and K4 fire inside this envelope; the maximum loss on a dead thesis is ~$500K and seven months, not $4M and two years.

**Seed (Q1 2027), raised against evidence, not narrative:** the autopsy number, the coverage number, the third-tool number, the touch/COGS numbers, one signed distribution LOI, and the named co-founder. Sized to Phase 1–2 (~$4–6M, 8–10 people, 20 months). If the evidence says World 2, the raise is sized and structured for a utility business honestly — smaller, profitable-leaning — rather than force-fitting a platform story.

---

## 16. The Invitation, Unchanged in Spirit

We are looking for people bored with the current shape of AI products who want the harder problem: not making software easy to create — that happened — but making it safe to *depend on* for people who have never had software of their own. The problems are unglamorous: isolation, migrations, failure taxonomies, cost ledgers, saying no to the request that would break the fleet. They are the problems that decide whether a shop owner can trust the system with her business.

We are not building a better chat window, and we are no longer even building a factory. We are building the **utility**: the layer that keeps a billion small tools alive. Welcome.
