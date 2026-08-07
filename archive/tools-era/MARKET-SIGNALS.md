# Market Signals — 8090, Chamath, and Where the Market Is Heading
**2026-08-03 · Three research streams (8090.ai · Chamath's public record 2024–26 · the broader "AI eats SaaS" narrative), synthesized against our structural bets. Full stream reports in git history; every claim below carries its source in the streams.**

> ⚠️ **AS OF 2026-08-06: HISTORICAL (tools era, Aug 2026).** This document is market research gathered during the **tools-era** and the pivot. Sections on Lassie, Sequoia services-as-software, the context flywheel and the D5 analysis are still the reasoning behind V4; the AI-builder competitive material and every price reference are superseded.
> Current documents: [MASTER-PLAN.md](../../MASTER-PLAN.md) (v4.1), [context-architecture.md](../../context-architecture.md), [agent-architecture.md](../../agent-architecture.md). See [README.md](../../README.md) for what is current and what is history.

---

## 1. The bottom line

**Yes — we are structurally on the right path, and the confidence can be located precisely.** The research triangulates onto our position three independent ways:

1. **The layer map.** Capital has stratified the AI-software stack into three layers: **CREATION** is mega-funded and commoditizing (Cursor's $60B exit; Lovable $13.2B on $500M ARR — with documented try-pay-churn at the low end). **VERIFICATION** is the fast-funding second wave (CodeRabbit $60M, Antithesis $105M, Braintrust $80M, Greptile $25M). **OPERATION/MAINTENANCE is validated as a problem and essentially unclaimed at venture scale** — ~300% maintenance-cost ballooning within 18 months, a live rescue-gig economy from $30, Team8 naming reliability "the defining infrastructure problem of 2026" — with exactly one funded operator (8090, at $1M+ ACV) and a handful of pre-seeds and agencies. **We occupy the only unclaimed layer, and the one funded player in it is segment-disjoint by structure, not by choice.**
2. **The failure-mode map.** Every documented pathology of the codegen path — 45% vulnerability rates, 69 vulns across 15 identical vibe-built apps, the "80% wall" where auth/data-integrity/edge cases eat all the effort, month-two abandonment — is a mechanism our architecture *removes by construction* rather than mitigates.
3. **The direction of travel.** Pricing is migrating off seats (seat-based NRR 95% vs 108% usage-based; Atlassian's first-ever seat decline; **Salesforce rebuilding its price book around completed work units**) — and a living tool *is* a work product. Generation commoditizes; differentiation moves to operation — our axis.

What the research **cannot** confirm is the two-sided empirical core: that 1–9-person demand exists at $29 (E2), and that homogeneity actually collapses cost-per-touch (E3). The plan already sequences exactly those two proofs before any irreversible engineering. **The evidence gaps and the gate design match — which is the definition of structurally on the right path.**

---

## 2. Chamath's thesis — five stages, and where it lands relative to us

| Stage | Claim | Source |
|---|---|---|
| Jan 2024 | 8090 as incubator: enterprise software clones "80% feature-complete at a 90% discount," AI + offshoring | X announcement |
| Dec 2024 | The $5T "Software Industrial Complex" shrinks ~10× to ~$500B as AI collapses build cost | Annual letter |
| Jan 2026 | The "Great SaaS Meltdown" call — followed by real carnage: $285–300B single-day wipeouts, $1T+ cumulative, software forward P/E ~39× → ~21× | All-In; market data |
| Apr 2026 | AI breaks the terminal-value assumption carrying 60–80% of tech equity value; *"a product replicable in weeks is no moat"* | Letter / X |
| May–Jul 2026 | Softening into **bifurcation**: the low end of SaaS "basically finished," systems-of-record "quite safe" — plus the new bear angle on AI costs themselves: **"tokenmaxxing," enterprise token costs doubling every ~45 days** for ~5% productivity gains | All-In / X |

**The part that matters most for us:** his answer to what replaces SaaS is **not vibe coding** — he calls the app-builders **"slopware"** with a documented try-pay-churn pattern. It is *industrialized, governed AI software production*: requirements/code/tests/docs as one governed object, person-independent, fully auditable, **with the factory owner accountable for production failures** (*"When the system breaks in production, who takes the call? We do."*). And his value-accrual map: models are commoditized electricity (~52× price spread per "barrel of intelligence"); value accrues to what is built on top and **who is accountable**.

**He is seeing the same problem.** Maintenance (his own line: *90%+ of all code work is maintaining and migrating existing systems*), governance, accountability. He is solving it for the Fortune 500 at $1M+ a year. We are solving it for the dry cleaner at $29 a month — and, critically, with a mechanism he doesn't have (§4).

---

## 3. What 8090 actually is (facts over marketing)

- **Two pivots in 18 months:** discount-clone incubator (Jan 2024, with offshoring) → custom AI-built enterprise shop → **Software Factory** platform + managed enterprise delivery (Sept 2025→). The original 80/90 framing and the offshoring are gone from all current messaging.
- **Two motions today:** self-serve SaaS at **$200/user/month + tokens billed separately** (≤50 seats) — note: *seat licenses plus metered tokens, from the man who declared both dead* — and **Enterprise managed delivery from $1M/yr** ("designed, built, hosted by us… fully managed"), reportedly retaining codebase IP.
- **$135M Series A (June 2026), led by Salesforce Ventures** — the arch SaaS-bear funded by the arch incumbent — Chamath as full-time CEO (his first operating role since Facebook), Sina Sojoodi CTO.
- **Claims:** $20M+ 2025 bookings, "clear shot at $100M+" 2026 (unaudited); customers EY, CMS, Bissell, Dompé, AdaptHealth, Palmetto; the EY.ai PDLC channel to tens of thousands of consultants. Every performance metric (80× delivery, 95% test coverage, $20M saved) is company- or partner-sourced, with internal inconsistencies (100K vs 300K CMS rules in their own materials). **No published SLAs, SOC 2, or FedRAMP despite "we take the call" marketing.**
- **AI spend tripled since Nov 2025, trending $10M+/yr** — breaking their own 90%-cheaper story and prompting a public migration off Cursor over token costs.

---

## 4. The bets, tested

| Our bet | Verdict | The evidence in one line |
|---|---|---|
| **Constrained assembly, never codegen** | **STRONGLY ALIGNED** | Every documented codegen pathology is removed by construction; the market's loudest AI booster converged on governed, anti-vibe production at enterprise scale; even Base44 deprecated custom backend functions |
| **Maintenance as the wedge** | **STRONGLY ALIGNED** | *"Making apps is table stakes; keeping them alive is the open problem"* is the 2026 consensus phrase; 90%-of-code-is-maintenance is now a Chamath quote, not our claim; the strongest datapoint is the *anti*-Chamath rebuttal (Chase Roberts: vendors win via cross-customer iteration; DIY maintenance is chronically underestimated) — **our business model, argued by the opposing camp** |
| **Fleet homogeneity as the moat** | **STRONGLY ALIGNED** | The research supplies the control experiments: 8090 = accountability *without* homogeneity → forced to $1M+ ACV services (O(customers) cost). Autonoma/Autessa/agencies = maintenance of heterogeneous artifacts → stuck at pre-seed/agency scale. Replit's own copy concedes autonomous fleet patching is impossible over snowflakes. **Nobody attempts homogeneous assembly at the low end — the layer's whitespace and our moat are the same fact** |
| **Micro-business segment (1–9)** | **ALIGNED** | 8090 is structurally incapable of serving a 9-person business ("untouched whitespace… at 1000× our price point"); demand is forming one size class up (PYMNTS: 20–70-employee firms cancelling per-seat SaaS for AI-built alternatives, saving 40–80%; Gartner: $234B of app spend exposed to agentic arbitrage by 2030) — expansion adjacency, not beachhead blur |
| **Per-living-tool pricing** | **STRONGLY ALIGNED** | Pricing is migrating from humans to work products (Salesforce's price book; seat NRR 95 vs 108); and the market's documented pain is **cost unpredictability** — tokenmaxxing, Microsoft churning Claude Code over token costs, Base44 credit complaints. 8090 charging *seats + token passthrough* proves honest flat pricing is genuinely differentiated, not table stakes |
| **Evidence before platform** | **STRONGLY ALIGNED** | 8090 is the cautionary tale at $135M scale: pitch scaled before evidence, two pivots, all major PE firms evaluated → zero hired, unit economics discovered after scaling. The public record's two flagship surveys point in opposite directions (Retool 35%-replaced/78%-plan-more vs internal-AI-builds falling 47%→24%) — E0–E3 measure precisely what the record can't settle |
| **Referral-first graduation; Workshop gated** | **ALIGNED** | Chamath's try-pay-churn charts show what the build-anything funnel does to non-technical users; routing the uncoverable share out honestly is moat-protective. 8090 supplies the anti-pattern: blaming buyers (*"B and C companies run by C and D players"*) instead of routing them |

---

## 5. What 8090 validates for us — and the five warnings

**Validates:** (1) the sale is *outcomes + accountability*, not code — their resonant packaging is our pitch at 1000× the price, and Salesforce Ventures paid $135M for it; (2) anti-vibe, governed production is the credible position — *"the software-factory concept is now a commonplace expectation"* is category air cover; (3) the maintenance framing is legitimized at maximum volume; (4) the segment boundary is structural — EY channel, $1M ACV, compliance buyers; nothing they own transfers down-market except brand and capital; (5) their pricing validates ours negatively (seats + token passthrough); (6) their ownership split (customer keeps business logic; 8090 keeps the factory) mirrors our spec-export/platform split.

**Warnings:**
1. **⚠️ THE GRAVITY WARNING — load-bearing.** Accountability businesses drift up-market when per-customer cost doesn't collapse. 8090 went from "cheap software for everyone" to $1M+ engagements in 18 months because *"we take the call" is expensive over heterogeneous artifacts.* If our cost-per-touch doesn't fall as modeled ($7.20 → $0.45/tool-month), the same gravity applies at $29 and we become an unprofitable agency. **Treat any E3 miss as structural, not operational — E3 is the single most load-bearing experiment in the company.**
2. **AI-cost fragility.** Their spend tripled toward $10M+/yr and broke their own cost story. Flat pricing transfers that variance to *us* — the constrained-COGS bound and the change allowance are solvency infrastructure, not fine print.
3. **Credibility debt.** Every 8090 metric is self-reported and internally inconsistent; "we take the call" has no published SLA or certification behind it. For a trust-selling company, **verifiable artifacts — the attested alive-rate dashboard, public patch write-ups, SOC 2 — are cheap differentiation. Never ship a claim shaped like theirs.**
4. **Down-market threat: LOW as constituted** *(inference)* — every structural force points up-market. The realistic vector is acquisition of a low-end player, not organic descent. Tripwires logged (§6).
5. **The bifurcation quote will be thrown at us.** *"The low end of the market is basically finished"* — own it first: it indicts low-end **per-seat SaaS vendors**, the incumbents whose death creates our vacuum, not micro-business demand for managed tools.

---

## 6. The operation layer — who else is in it (new to our competitive map)

| Player | Position | Status |
|---|---|---|
| **8090 Labs** | Enterprise build-and-operate anchor; $135M A (Salesforce Ventures) | **Segment-disjoint control group** at $1M+ ACV |
| **Autonoma** (SF) | Agents that generate and auto-maintain tests for vibe-coded apps — the closest stated thesis to our wedge, but heterogeneous-artifact and dev-facing | Pre-seed |
| **Autessa** | "Maintenance layer" for internal AI apps; markets around month-six drift | Early |
| **Redwerk · Fora Soft** | Agencies productizing vibe-code rescue ("Lovable App Bug Fixing," auth/payments/race-condition cleanups) | Services |
| **Upwork/Fiverr rescue gigs** | From $30/gig | Demand signal, not competitor |
| **Verification wave** (CodeRabbit, Antithesis, Braintrust, Greptile, Graphite) | Adjacent, dev-facing | $25–105M rounds |
| **Watch-list** | Lovable Cloud / Replit deployments — hosting absorption without operational accountability | **Tripwire: an accountability move by either** |

**Tripwires set:** any Autonoma/Autessa institutional round · any Lovable/Replit "we maintain it" language · any 8090 SMB motion or low-end acquisition · Team8-style reliability-layer theses converting into funded companies.

---

## 7. Positioning changes adopted from this research

1. **8090 reframed as our control group, not a competitor** — governed production *without* fleet homogeneity collapsed to $1M-ACV services; E3 is the experiment separating our claim from their outcome. This pre-answers "isn't Chamath already doing this?"
2. **Anti-tokenmaxxing pricing line** added to the business model: flat per-tool with free repairs is the structural answer to the market's documented cost-unpredictability anxiety.
3. **The bifurcation quote pre-loaded** in the market section — owned before an investor throws it.
4. **"Verifiable vs claimed accountability"** adopted as the standing line against all services players: they say "we take the call" with zero published SLAs; we publish the attested alive-rate dashboard and the patch log. The Phase-1 public fleet-patch is a *positioning event*, not just engineering.
5. **Operation-layer players added to [competitive-analysis.md](competitive-analysis.md)** with tripwires.
6. **PYMNTS 20–70-employee substitution evidence** logged as expansion adjacency — proof one size class up, not beachhead blur.
7. **House rule 5 reaffirmed with new evidence:** never lead with "AI writes insecure code" (BaxBench's ~38% is a moving number); lead with patch topology — remediation is model-independent.

---

## 8. Quotable ammunition (verified, dated, for the deck and the partner meeting)

- *"The low end of the market is basically finished."* — Chamath, All-In, May 2026. **Aimed at the per-seat incumbents we replace; own it first.**
- *90%+ of all code work is maintaining and migrating existing systems.* — Chamath, Apr 2026. **The maintenance wedge, in the bear's own voice.**
- *"People try, pay, churn."* — Chamath on codegen platforms, Oct 2025. **Why we refuse the customer whose first word is "app."**
- *"A product replicable in weeks is not a moat."* — Chamath, 2025 letter. **Why ours is a homogeneous fleet plus a public trust record, not a feature list.**
- *Making apps is table stakes; keeping them alive is the open problem.* — the 2026 consensus phrase.
- Seat-based NRR **95%** vs usage-based **108%** (Benchmarkit) · Salesforce repricing to **completed work units** · maintenance costs balloon **~300%** in 18 months · 63% of developers report debugging AI code takes longer than writing it would have.


---

## 9. The Lassie signal — vertical labor agents (added 2026-08-03)

**What Lassie is** ([a16z Series A memo](https://www.a16z.news/p/investing-in-lassie), [Sacra](https://sacra.com/c/lassie/)): AI agents that autonomously run dental back-office — ingest insurer remittances, match payments to claims, apply contractual adjustments, post into Dentrix/Eaglesoft/Open Dental, reconcile via Plaid — **98% of posting autonomous**, staff touch only exceptions. $47M total (a16z-led $35M A, Jun 2026; Rampell + Olivia Moore), 700+ practices in 49 states, $10M+ annualized revenue, ~250K hours of labor/year. **Usage/workflow-priced, not per-seat.** Grew through dental study groups and peer referrals — hundreds of customers before the first sales hire. Expansion thesis: dental → broader medical admin → "the small business that runs itself."

**The a16z frame:** *"AI agents change the unit of value from software to labor."* Vertical depth is the moat — payer edges, EHR integrations, HIPAA, "a knowledge layer that is difficult to recreate."

### What transfers to us — three things, all of them GTM and architecture we already have

1. **Vertical trust networks are how micro-businesses buy.** Study groups, conferences, practitioner dinners, referrals — zero paid acquisition to hundreds of customers. This is our partner-first conclusion proven in an adjacent segment, and our franchise-systems channel is the same mechanism (a franchisor broadcast = a study group with a mandate).
2. **The blueprint layer IS our verticalization surface.** Our architecture already separates structure (12 horizontal patterns — the fleet) from vocabulary (blueprints — the vertical). A "Lassie-style" vertical motion for us is **vertical blueprint packs + vertical distribution + vertical proof (published per-vertical alive rate)** — serial verticals on ONE homogeneous fleet, never per-vertical codebases.
3. **Per-vertical demand is steeper than horizontal demand.** The Zipf exponent inside one vertical (a trades crew's jobs look like other trades crews') is higher than across all SMB — which means **verticalizing Phase 0 is the most credible route to closing the 62%-vs-70% coverage gap.** E1 should be sampled and gated per-vertical, with the freeze decision per-vertical.

### What does NOT transfer — the trap to name before an investor does

- **Lassie automates a vertical's STANDARDIZED core workflow** — the one process (insurance remittance) that is identical across 200K practices, high-value, compliance-laden. That homogeneity is why months-embedded domain depth pays. **Our territory is the opposite end: the idiosyncratic residual** — the lab-case tracker, the equipment log, the training checklist — different in every business, which no vertical agent will ever build because each instance is worthless to their model. **Complementary layers, not competitors: Lassie replaces the back office; we replace the whiteboard.** A dental practice can run both.
- **Verticalizing the PRODUCT would kill us.** Lassie's depth = local Windows agents, per-payer edges, per-EHR integrations, HIPAA — each vertical is close to a new company. That is O(verticals) cost, the same disease as O(customers) codebases; our economics exist because the fleet is one. Verticalize distribution and vocabulary; never the runtime.
- **Their wedge is excluded from ours by design.** Dental/PHI is on our regulated-exclusion list. The Lassie playbook for us runs in unregulated verticals: trades, salons, cafés, field services.

### What it validates

- **Autonomous-not-copilot wins the SMB UX** (98% autonomous posting ≈ our autonomous fleet patching vs Replit's review-and-republish).
- **Outcome pricing over seats** (usage/workflow-priced labor ≈ our per-living-tool warranty). The per-seat collapse arrives from both ends.
- **The squeeze:** vertical agents eat the standardized workflows from above; we serve the unstandardizable tail from below; horizontal per-seat SMB SaaS is caught in the middle — which is exactly Chamath's "low end is finished," now with a mechanism.

### The watch-item

If a Lassie-class company (or its salon/restaurant/home-services clones — Olivia Moore names those verticals explicitly) ships a **general custom-tools builder** as a feature, it reaches our segment carrying vertical trust. Their economics push against it (bespoke long-tail tools don't fit usage-priced labor, and they lack fleet machinery — the same force that pushed 8090 up-market), but it is the sharpest convergence vector yet named. **Tripwire added:** any vertical labor agent announcing "build your own tools/apps" or a marketplace of practice-specific mini-apps.

### The six lessons from the thread (verbatim source: founder-shared screenshot), mapped

| # | Lassie lesson | Our position | Status |
|---|---|---|---|
| 1 | Humans-in-the-loop don't scale, but teach you what should become software (founders processed billing themselves) | Phase 0 concierge — now also logging **what owners refuse to delegate** (the trust map), not just automation cost | ✅ Structural, upgraded |
| 2 | Ship at ≥95% of a workflow; don't over-invest in the last 2%; better models pick up the tail | Refusal ladder + auto-heal trajectory + trend-inversion; **adopted as a shipping rule: a blueprint reaches GA only when the tool does the whole daily job without a human** | ✅ Structural, rule promoted |
| 3 | Onboard only where the agent takes a meaningful share day-one; poor fit → humans, one-offs, offboarding | The underwriting rule + escalation valve — Lassie is this mechanism proven at $10M ARR; Phase 0 qualification tightened from "did they use it" to **"does the tool own a daily rep?"** | ✅ Structural, qualifier tightened |
| 4 | SMB onboarding must feel like Stripe/Coinbase, not enterprise software | Chat-to-tool-in-a-minute + brokered OAuth + one-tap F4 re-auth + TTFRU metric — designed, unproven; **setup-completion-rate per connector added as a Phase 0 metric** | ⚠️ Designed, needs proof |
| 5 | Models don't know the work — SOPs + historical data + staff corrections form the knowledge layer | Maps 1:1: **blueprints-from-SOPs + workspace history + W-table corrections**; franchise systems hand us formal SOPs at broadcast scale (the asset Lassie assembled practice-by-practice) | ✅ Structural — and the anti-build-anything argument |
| 6 | Main Street has no LinkedIn: build the customer data layer (owners, systems, intent signals) before the sales motion; peers are the only proof | Franchisor = a pre-built customer data layer; beyond franchises, **the vertical account map is a named Phase 1 GTM deliverable** (owner + current systems + intent signals — a job posting for an office manager is the intent signal); peer proof = published per-vertical alive rate | ✅ Aligned, deliverable named |

**Five of six are already structural in our plan; the sixth is designed but unproven** — notable because Lassie learned these empirically at $10M ARR while ours came from adversarial review. Convergent evolution across segments is the strongest form of playbook validation.

### Chamath cluster (early-Jul → Aug 2026), reconstructed from verified posts

Token costs doubling every ~45 days for ~5% gains; his own benchmark that a governed harness around an open model ran **16.4× cheaper** than a frontier model alone; "vibing isn't tolerated" on systems that run banking/power/healthcare. Read together: **model quality is asymptoting while cost compounds → value migrates to the governed harness, the knowledge layer, and the operator** — the side of the stack both Lassie (workflow knowledge) and we (fleet operation) occupy. His enterprise focus and Lassie's regulated-vertical focus leave our unregulated micro-business layer exactly as open as the layer map (§1) showed.


---

## 10. The Sequoia frame — "Services: The New Software" (added 2026-08-03)

**The thesis** ([Sequoia](https://sequoiacap.com/article/services-the-new-software/)): *"The next $1T company will be a software company masquerading as a services firm."* **Copilots** sell tools to professionals; **autopilots** sell outcomes and capture the services budget — *"for every dollar spent on software, six are spent on services."* Playbook: wedge into **outsourced** work (budget line + outcome-buying habit exist) → nail distribution → expand toward insourced work as *"today's judgement becomes tomorrow's intelligence."* Moat: accumulated proprietary outcome data. Lassie is the model autopilot; their priority map spans insurance brokerage ($140–200B) through **IT Managed Services ($100B+ — Edra, Serval)**.

### Where we sit — the question this forces, answered in three layers

**The investor question: "you sell $29 tools; Sequoia says the money is the 6× labor budget — why are you on the wrong side of the ratio?"**

1. **Our customer's work was never outsourced.** The playbook wedges into outsourced work precisely because a budget line exists. Nobody outsources the oat-milk count or the shift board — too small, too idiosyncratic, entangled with the owner's day. Sequoia's map has **no row for micro-business operational tooling** — the same unclaimed-layer finding, from a fourth independent source.
2. **We ARE an autopilot — for exactly one service: software-keeping.** In their grammar we sell the *outcome* "your tool keeps working," flat-priced. The substituted service is software maintenance itself — today bought from rescue gigs, agencies, or not at all (month-two death). IT Managed Services is on their own map at $100B+; MSPs stop at the mid-market. **Our position in their coordinates: the MSP autopilot for businesses too small to have ever had an MSP** — outsourced-work wedge, outcome pricing, fragmented un-consolidatable market. Stronger language than "we sell small software"; adopt it.
3. **The labor budget arrives through automations, not codegen.** "The outsourced task is the wedge; the insourced work is the long-term TAM" maps onto the library: **automations are micro-autopilots** — the reorder digest *replaces* the morning stock check, not just records it. The migration from tool budget to labor budget happens component-by-component (ThresholdAlert → RecurrenceTrigger → AssignmentRouter → invoice chasing), fleet-patchable, architecture unchanged. This is the honest second act for the ceilings section.

### Confirmations
- The copilot→autopilot **innovator's dilemma** (*"selling the work means cutting their own customers out of doing it"*) is our Replit argument in Sequoia's words — build-anything sells the ability to build-and-maintain; becoming the maintainer means owning the liability their model avoids.
- **"Every additional jurisdiction deepens the data moat"** names what the failure taxonomy is: each defect class learned once, applied fleet-wide — O(classes) IS the compounding-outcomes moat, alongside the refusal-labeled corpus and the trust-boundary log.
- **Outcome pricing over seats** — third independent confirmation (Salesforce price book, Lassie usage pricing, now Sequoia).
- **"Today's judgement becomes tomorrow's intelligence"** — the models-improve objection restated; our concession-plus-pivot (remediation topology is model-invariant) stands and should borrow this phrasing when conceding.

### Watch items (added to tripwires)
- **MSP autopilots descending** — Edra/Serval-class companies moving below the mid-market would arrive with the same outcome grammar; same tripwire class as Lassie clones.
- Any vertical autopilot expanding from *doing a workflow* into *shipping general tools* beside it.


---

## 11. The founder's connection — tools as substrate, agents as the product (added 2026-08-03; unbiased pass)

**The critique that landed:** tools-for-outcomes appeals to the masses but the value anchor is a whiteboard, not wages — our own corpus prices the ceiling ($60–120M World-2; ~$599–713/customer/yr) while Lassie earns ~$14K/practice/yr, a ~20× gap that is a value-anchor difference, not execution. Three pieces of prior analysis are hereby flagged as motivated reasoning: "never-outsourced" answered why autopilots skip the residual, not whether the residual carries venture dollars; "automations as micro-autopilots" was buried as a year-five second act; the "five of six lessons structural" scorecard graded playbook, not business model.

**The thesis (founder's):** the tool is the substrate — state, permissions, action space. The product on top is labor: **agents that get work done by calling the tools**, converging per-vertical because the blueprint pack gives every customer's tools the same shape.

**Why it is architecturally ours:** zero new codegen; the invariant extends verbatim (the agent decides WHICH declared action, never what an action may do — typed, CEL-guarded, audited, undoable); the tool IS the written-down knowledge Lassie had to excavate per practice, on our own native substrate with no integration tax; and it repairs K4 — labor revenue is an expansion path that does not depend on the third-tool rate.

**The same skepticism applied (no cheerleading):** (1) the two-sided race — a Lassie-clone can bolt tools onto its agent, funded 20× faster per customer; our asymmetry is that the governed substrate is month-1 architecture for us and a rewrite for them, but it is a second front; (2) agent work has non-undoable external side effects (a wrong supplier order is not a wrong row) — a new failure class, needing draft-for-approval and spend caps before any promise; (3) "trained to work on this" must mean per-workflow replayable evals and Lassie's ≥95% ship gate, or it is agent-washing; (4) two SKUs reintroduce pricing complexity against the flat-bill story; (5) scope for 3–6 people — only sequenced entry is honest; (6) evidence: zero — but the concierge IS the agent (manual fulfilment of 2–3 workflows through the tools, really invoiced) measures flavour-2 WTP with no engineering.

**Disposition: OPEN-DECISIONS D5** (tools-only · committed two-flavour · gated two-flavour). Recommendation on file: gated two-flavour — spine unchanged, blueprint pack doubles as agent action space and eval set, concierge labor-service arm added to Phase 0.


---

## 12. The context flywheel — four more comps complete the D5 mechanism (added 2026-08-03)

**The founder's question:** *"if we have tools and we understand the context of the business, can't we just automate the workflow — where the tools are called, and the system has already learned?"* Four companies, read together, supply the mechanism and the failure mode:

| Company | Proof |
|---|---|
| **Rillet** (a16z; AI-native ERP, "system of action not record") | The substrate thesis at mid-market: **automation follows from owning the system of record** — their agents work because the ledger is theirs. Our tools are the system of record for businesses that never had one |
| **Probook** ($40M, Sequoia + a16z; AI dispatch for home services, 90% of interactions automated, dispatchers 22→10, in-person deployment, "came up in the trades") | The Lassie playbook running **in our vertical family** — today at "America's largest home service brands" (170+ technicians), not 1–9 crews, but the direction of travel is down. **Named-company tripwire** |
| **Town** ($73M; pivoted from SMB tax service → "the AI assistant that learns how you work" over email/calendar/desktop) | The context-learning pitch verbatim — and the warning: **context without an owned workflow substrate** forces you onto exhaust (ambiguous) and platforms you don't own (Google/Microsoft). Our context arrives through our own typed substrate |
| **11x** (a16z; AI SDRs — TechCrunch 3/2025: 70–80% churn, disputed logos, demo-vs-production gap, CEO out) | **Proof by failure:** agent-first + no owned substrate + open action space + no ground truth = production collapse. The anti-pattern our sequencing exists to avoid |

**"Understanding," de-mystified — five artifacts that accumulate as a byproduct of tool use:** the schema (what the business runs on) · the creation transcript (what she said she wanted) · the audit log (who does what, when — process mining on typed events) · corrections (every undo is a labeled error) · the trust-boundary log (what she declined to delegate). Lassie assembled this by sitting in offices; Town infers it from email; **we get it typed, labeled, and permissioned as data exhaust from flavour 1.** A tool action is a labeled event; an email is a guess.

**The graduated-autonomy ladder (the safe mechanism, per workflow, per customer):**
`L0 RECORD` (tool tracks, humans act — context accumulates) → `L1 SUGGEST` ("It's Tuesday — usual reorder is 6 cartons. Send?" — one tap; nothing external without it; every approval is labeled data) → `L2 AUTOPILOT` (offered only after N clean approvals for THIS workflow in THIS account; spend caps, draft-for-approval on external sends, undo where undo exists). The ≥95% gate becomes empirical per account, not only a benchmark; the agent can only ever call **declared tool actions** — the bounded action space 11x never had.

**Constraint discovered:** our data posture commits "no training on tenant data." Reconciliation required in writing before flavour 2: **per-account personalization** (this business's patterns, serving this business) ≠ model training; **cross-customer learning is structural/aggregate only** (which workflow *types* automate; component-level priors) — never content. A DPA sentence to write now.

**Tripwires updated:** Probook (or peers) moving below ~20-technician operations · Town-class context assistants adding structured workflow tools · unchanged: Lassie-clone tools-builders, MSP-autopilot descent.
