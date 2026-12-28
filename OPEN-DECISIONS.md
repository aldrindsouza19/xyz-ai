# Open Decisions — Your Call, Not Mine

> ⚠️ **Re-based against MASTER-PLAN v6.0 (2026-08-06).** The founder's redraft answered or retired several of these. Current status:
>
> | | Status under v6.0 |
> |---|---|
> | **D6** the ask | **Still open.** The memo carries a placeholder |
> | **D7** DojoOS outcome table | **Still open, and now optional** — v6.0 does not cite DojoOS as evidence. Produce it or drop the claim |
> | **D8** install rights in a franchisor-run system | **Downgraded.** Franchises are an entry point, not vertical #1 |
> | **D9** buyer-facing document | **Still open**, and now easier: v6.0 states pricing and the data commitment |
> | **D10** the name | **Still open** |
> | **D11** re-derive the economics | **Superseded** by `econ.v6_pricing` — the 20% rule replaces the refusal to publish. It is unvalidated |
> | **D12** this firm as design partner | **Still open.** Round 2 outstanding |
> | **D13** which vertical is second | **Superseded.** v6.0 names five verticals and says sequencing is empirical |
> | **NEW** | Verify Pace, Strala, Anterior, Tali, TaxGPT before quoting them |
> | **NEW** | Validate the 20% rule and the hours figure it multiplies |
>
> Everything below predates v6.0 and is kept as the decision record.


> ## D5 — Product shape: tools-as-substrate + agents-as-labor **(DECIDED 2026-08-05: the pivot is called)**
> **Founder's decision, in the founder's words:** *"tools + workflows (autonomous agents) for SMB — it's where you can capture long LTV and easy conversion. Value = work hours freed (in $). This is the answer to tools being abandoned in two months... a slight pivot from providing tools to tools+workflow — give automation for SMB. Bookkeeping + inventory + staffing etc. packaged together, instead of separate SaaS seats... the argument shifts from token cost consumption to humans paid per hour."* Adopted as (c)+pack-first+ladder, now workflow-led. **Market segmentation adopted:** (F) franchises — SOPs given, DojoOS the vehicle; (S) structured verticals owning standardized workflows + existing vertical software (daycares, mortgage brokers, insurance brokers — ⚠️ each needs the AUP/regulatory gate walked: children's data, KYC/financial privacy, E&O); (U) unstructured long tail — tools-first, later. Priority F > S > U. **Interface principle adopted (friend's research, XYZ Product & Strategy doc):** employees operate ALL tools through ONE messaging agent (messages, voice notes, photos) — never N apps; "imagine they create 10 softwares — employees will be drowned" — build & operate conversationally are the two capabilities, and the second is the adoption unlock. Propagation to master plan V4 pending (with the new outward-docs skill applied).
> **D5.2 (2026-08-05, DECIDED): INTEGRATE, DON'T COMPETE.** Incumbent vertical SaaS (Vagaro/Boulevard, Toast/Square, Jobber/Housecall, Brightwheel, HubSpot) are rails, not rivals: the assistant acts IN their systems via official APIs/MCP (HubSpot's MCP connector marketplace is live); our tools exist only for the gaps between rails. Architectural note: third-party actions enter the SAME governed action space as tool actions — platform-authored connector actions, declared/typed/allowlisted/audited, approval-laddered — so the invariant holds (agents call declared actions, never raw APIs), and connector maintenance is fleet-patchable (one upstream API change = one connector patch for every customer: what was then called the O(classes) moat extended to the integration layer — **corrected 2026-08-06: this is operational control, not a moat; see `pitch.fleet_patching_not_a_moat`**). Named risks: incumbents' own agents (HubSpot Breeze — single-silo today), API/ToS dependence, partner-program gating (e.g., Toast). Marketplaces double as distribution. **V4 written under this posture; V3 archived as archive/MASTER-PLAN-v3-tools-era.md.**
> Raised by the founder connecting Lassie + Sequoia to our own ceiling numbers: the tool's value anchor is a whiteboard (~$713/customer/yr ceiling), labor's anchor is wages (Lassie ~$14K/practice/yr). Thesis: tools are the substrate (state + permissions + typed action space); the monetizing product is **agents that do the vertical's reps by calling the tools** — zero codegen, invariant intact, K4's missing expansion path restored. Full unbiased analysis incl. six named risks: MARKET-SIGNALS §11.
> **Options:** (a) tools-only as planned (honest $60–120M utility ceiling) · (b) two-flavour committed now (story value, scope risk, front-runs the gates) · **(c) two-flavour as thesis with the agent flavour gated — recommended**: Phase-0 spine unchanged; add the **concierge labor-service arm** (manually fulfil 2–3 workflows through the tools, really invoiced — measures flavour-2 WTP at zero engineering); engineered agents gated on per-workflow eval ≥95% + external-side-effect blast-radius design + measured WTP.
>
> **REFINEMENT (2026-08-03, founder dialogue) — "pack-first": the concrete shape of (c).** Enter the vertical from the standardized side, not the bespoke side. The front door is the **vertical pack** — the 8–12 blueprint workflow tools a salon/trades crew actually runs on, live in an hour, customized within pattern bounds — not "describe your problem." Consequences: conversion is immediate (she recognizes her business; the Lassie meaningful-share-day-one rule); the coverage gate moves off the front door onto *expansion* requests; the value anchor moves from one whiteboard ($29) to the vertical's operating stack (pack pricing); "describe a tool" becomes the differentiator *inside* the product (the thing vertical SaaS cannot copy) rather than the product itself; and the maintain-moat aims at load-bearing workflow tools, where the warranty is actually worth paying for. Sequencing: **pack (standardized workflows) → agents on pack workflows (evaluable, ≥95% gate, wages-anchored $) → bespoke tail (human-operated, maintained, no agent promise)** — with simple individual tools retained as the $29 self-serve low end. Standardized-first is forced by the agent flavour: only repeatable workflows can be evaluated.
>
> **MECHANISM (2026-08-03, second founder dialogue) — the context flywheel + graduated autonomy.** "Understanding the business" = five artifacts accumulating as byproducts of tool use (schema, creation transcript, audit log, corrections, trust-boundary log) — the operating manual Lassie assembled by hand, generated automatically on our own typed substrate (vs Town inferring from email exhaust on platforms it doesn't own). Automation then climbs a per-workflow, per-customer ladder: **L0 record → L1 suggest (one-tap approve; approvals = labeled data; nothing external without the tap) → L2 autopilot (earned after N clean approvals; spend caps; draft-for-approval on external sends)**. The agent only ever calls declared tool actions — the bounded action space 11x lacked (70–80% churn, demo-vs-production gap). Comps: Rillet (own the record → embed the agents), Probook ($40M, dispatch automation in our vertical family — named tripwire), Town (context-layer pivot, substrate warning), 11x (anti-pattern). **Constraint: reconcile with the 'no training on tenant data' commitment — per-account personalization yes; cross-customer learning structural/aggregate only; DPA sentence required before any L1 ships.**
> **FURTHER CONCRETIZATION (2026-08-04) — DojoOS as the Phase-0 vehicle** ([dojo-os.md](dojo-os.md)) — **and it turns out to already exist**: the founder built a working DojoOS in Mar–Apr 2026 (~17K lines, 5 of 8 agents implemented, 5,200-passage SOP knowledge base, approval-gated recommendations, corrections-become-rules learning) four months before this strategy was written. Its documented data-quality gaps (CSV exports, email-parsing a no-API CRM) are the empirical case for the tool-substrate thesis; its bespoke n=1 shape is the O(customers) problem the fleet solves. DojoOS v2 = those agents re-grounded on the tool substrate. Run pack+context+autonomy against ONE franchise system with the founder's own CodeNinjas dojo as customer #0 (SOPs pre-written and contractually standardized — the context-acquisition problem skipped by construction; recruitment cost zero; peer franchisees as cohort #1; franchisor as SOP source + broadcast channel). Three gates before it leaves the founder's dojo: franchisor approved-vendor politics (own dojo → peers → blessing), IP hygiene (tools around the SOPs, never reproducing the manual), and generalization (systems #2–3 = the LOI milestone). The horizontal trio (bookkeeping-lite→accountant-feed, staffing, inventory) is the amortized spine of every pack — deliberately NOT led standalone (Bench collapse; QBO/Homebase kill zone); vertical workflows differentiate each pack.
> **Blocked on this decision:** master-plan §4/§9/§11 language, §7 front-door framing, Phase-0 experiment list (incl. re-basing Phase 0 on customer #0), pricing architecture (pack bundle vs à-la-carte ladder). Not yet written into the canonical plan.

> ## D6–D10 — Opened 2026-08-06 by the cold-read panel (FEEDBACK-LOG F5). Five things only the founder can answer.
> The panel's prose fixes are applied (CHANGELOG 1.4). These five are not writing problems.
>
> **D6 — The ask.** The investor memo has no raise amount, no runway, no use of funds, no market size. Two readers said it cannot be modelled or forwarded; the non-investor noticed too. *"We will not publish numbers we haven't charged"* is a good principle for the **price** and an excuse for the **ask**. Owed: one line — "raising $X for N months to run both pilots to $Y in signed pilot revenue" — plus the three things it buys. A placeholder is in the memo marking the hole.
>
> **D7 — The DojoOS outcome table.** *(Data exists; only the founder can pull it.)* Every reader asked the same first question and the documents answer none of it: per system, do we **read or write**, under **what credential** (sanctioned app install, personal access token, or scraped session — this one is load-bearing, because if DojoOS reaches the franchisor's HubSpot through an unsanctioned credential then the central thesis of authorized write access is unproven even at n=1), months in production, actions executed, actions overridden by a human, and **hours freed with the measurement stated**. If a number doesn't exist, we publish that it doesn't. The line count is already deleted.
>
> **D8 — The HubSpot install-rights test.** *(An afternoon. Highest business consequence of anything in the panel.)* Can a franchisee install a third-party app into the franchisor-run portal, or does that permission belong to corporate? If corporate, cohort #1 is one enterprise sale to the slowest buyer and §4's sequence inverts — franchisor first, or wedge relocated to systems the franchisee owns outright (own QuickBooks, own Google/Meta ad accounts, own messaging). Everything in the GTM sits on this and it is untested.
>
> **D9 — The third document (for the buyer).** We have one document at two lengths and neither serves a buyer. The HVAC owner is being asked to give an AI write access to every customer's name, address, phone, service history and card on file, plus QuickBooks — and the only sentence in the corpus about data safety was the one that was technically wrong (now fixed). Owed: one page in the vertical's own vocabulary — a price range, one flow end to end, and plain English on where the data lives, who sees it, what it is never used for, what insurance we carry, and the red button (*"one text saying STOP and it does nothing until you say otherwise"*). Related: the master plan still says "For the founding team" over zero names, zero build order, zero budget — either write that document or retitle this one.
>
> **D13 — Is insurance/financial planning still vertical #1? (Opened 2026-08-06 after the Focal teardown.)**
> **CLOSED 2026-08-29 — the block is dental practices and clinics, the claim rejection-and-recovery queue.** Founder decision, on the reasoning that the dental front door is already commoditised so the money path is not downstream of anyone's beachhead. Childcare (no budget) and restoration (sits on Avoca's expansion path) were considered and rejected. Full sheet: [BLOCK-DECISION.md](BLOCK-DECISION.md). ~~Earlier recommendation, retained for the record: licensed childcare, BC, monthly provincial funding submission.~~ Reasoning in full on the [block decision sheet](BLOCK-DECISION.md). The short version: it has the strongest counterparty score of the five (a ministry authored the spec, adjudicates it, and imposes it identically on every centre in the province), and it is **the only candidate without a funded incumbent already inside the block** — dental has Lassie at $47M aimed precisely at it plus Tali already compliant in Canada, insurance and advisory have Focal. The structural reason it is empty is that **CWELCC has no US equivalent**, so the funded US entrants cannot walk in.
> **What it loses on, and the pre-set kill trigger:** money per account. Under 10 hours/month at a single site in week-one discovery and the block is wrong — switch to dental claim rejection-and-recovery, where D15's 4–10%-of-collections anchor makes the harder fight worth having.
> We picked it on the counterparty criterion, before knowing what was in it. [Focal](https://meetwithfocal.com/) is now in it with **the compliance bar cleared** (SOC 2 Type II, a dedicated Toronto data centre, published no-training commitment, PIPEDA consent design), **dealer-level distribution** (advisors at Manulife, IPC, Financial Horizons, IA Private Wealth, WorldSource, CI Financial — and in Canadian advice the dealer often approves the advisor's stack, which is the D8 gatekeeper problem with a competitor already inside it), **an identical message** (*"they didn't need another tool, they needed their time back"*), and **overlapping features** (form-filling on autopilot, intake forms, application auto-fill, KYC/onboarding, Zoho integration). See [competitors/focal.md](competitors/focal.md).
> **The alternative already on our own list is restoration.** It has the strongest adjudication signal of the five — the supplement is a money decision made by a third party on every single job — **no equivalent competitor found**, and none of the PIPEDA-grade personal-data burden. `risk.compliance_bar_regulated_verticals` is the cost we would defer by leading there.
> **Options.** (a) Insurance first anyway, differentiating on the multi-day document chase and the carrier-portal work Focal appears not to touch — but that is a bet on a competitor's roadmap, and it requires the compliance clock to start now. (b) **Restoration first, the founder as design partner #1 rather than customer #1** — we still get the SOP, the two weeks by hand, and the founder-market-fit story, at a fraction of the compliance exposure, while we learn the vertical properly. (c) Franchise first, as originally sequenced, using our own centre.
> **This is not a reason to walk away from the founder.** The access is clean, the relationship is real, and he is the best context source available. It is a reason to be precise about whether he is customer #1 or design partner #1, because those are different commitments with different costs. **Decide after round 2, not before.**

> **D12 — Is the financial planning firm the first external design partner? (Opened 2026-08-06 after interview 01.)**
> The block is named and confirmed three ways — **client follow-up and document collection** — the credentials are clean (the founder owns every login, no dealer or MGA gatekeeper, which is the *opposite* of the D8 problem), there is no system of record to displace, an SOP already exists, and the relationship buys us access to the real workflow. That is a stronger access position than our own dojo.
> Against it: **round 1 produced no numbers.** No hours, no wages, no rejection frequency, no willingness-to-pay, and **no recorded answer to the two-week ask.** The adjudication section never ran, so `market.vertical_criterion` is unverified for this account. The pain has no external deadline (*"there is no urgency for the client"*), so it is a soft cost. And a firm of eight may not be able to pay enough to matter.
> **New as of 2026-08-06:** [Focal](https://meetwithfocal.com/) — $5M-funded, "the AI assistant for Canadian financial advisors", already doing intake forms, application auto-fill and follow-up drafting, integrated with Zoho — partially occupies the block we identified here, in this country, with advisor-insider investors behind it (`fact.focal_insurance`). That does not disqualify the account; it raises the bar on what we must be able to do that Focal does not, and it makes round 2 more urgent, not less.
> **Recommendation: run round 2 with the other partner present before deciding**, and treat them as a **co-development partner and context source first, revenue customer second.** The three things to extract, in order: the document-collection SOP (product × client age/setup → required documents — the most valuable artifact available from this relationship), two weeks inside the real workflow, and a real answer on data retention (`risk.backtest_data_availability`). Charge something small from day one anyway, exactly because the friendship makes it easy not to — that was Lassie's discipline and it is the only way to know the pain has a price.

> **D14–D16 — Opened 2026-08-11 by an AI-native services operator's critique** ([research](research/2026-08-11-ai-native-services-strategy-gaps.md)).
>
> **D14 — Adopt "no exception may resolve as a human SOP" as a non-negotiable?** *(Free, and I would take it.)* An exception resolves as a package change, an archetype split, a firm-private rule, or an explicit no-change — **never as an instruction handed to a servicing team.** The operator's claim: SOPs given to humans are how reliability decays invisibly as you scale, because each one is debt that appears on no balance sheet. This also reframes D12/A2 — the question is less *whose staff* handles exceptions than **whether an exception terminates in code or in an instruction.**
>
> **D17 — Is the counterparty criterion the only viable block shape? (Opened 2026-08-29 by the Avoca find.)** Our selection rule says pick blocks where an external counterparty authored the spec and adjudicates correctness. **Avoca picked a block with no external adjudicator at all — nobody grades whether a call was booked correctly except Avoca — and raised $125M+ at $1B with 800+ customers.** The rule was adopted as a *defensibility* argument, not a *market* argument, and that distinction was never made explicit. It should be: high-volume blocks with an obvious in-house metric are a second viable shape, and we have been screening them out without deciding to.
>
> **Split the two readings and it resolves.** As a **defensibility** rule it holds — external adjudication gives verifiable outcomes, a real eval signal, transferable learning, and a package that genuinely improves across customers. As a **market-selection** rule it is wrong, and it has been silently filtering out whole categories.
>
> | | External adjudication (us) | Internal metric (Avoca) |
> |---|---|---|
> | Feedback speed | Weeks | Minutes |
> | Defensibility | High | Low |
> | Sale | Hard | Easy |
> | Volume | Small | Enormous |
>
> **Avoca chose speed and volume and used $125M as the moat; we chose slow feedback and structural defensibility with no capital.** That is the actual strategic bet. **D17 is whether we made it deliberately or inherited it from a criterion written for a different purpose.**
>
> **Does not reopen dental** — dental was chosen on the beachhead argument, not this one. It governs what comes next: vertical #2, block #2, and whether a front-office-shaped product is ever allowed on the roadmap. Left unexamined, we keep screening out categories without noticing.

> **D15 — Price against the outcome rather than the hours?** Dental billing outsourcing charges **4–10% of collections**; our formula on a comparable practice yields roughly **$180/month**. Hours are the cost we remove; collections are the value we protect, and **we chose the smaller number to take a percentage of.** `econ.v6_pricing` is yours and canonical — this is a flag, not an edit, and the 20% was always labelled unvalidated.
>
> **D16 — Who owns the edge case: PM, forward-deployed engineer, or support?** We have no org design. **Founder's objection, accepted: an FDE is not cost-effective at our account size** — $150–250K loaded against customers paying hundreds to low thousands a month. Palantir's model works at million-dollar contracts; ours is not that shape.
> **Proposed answer: neither FDE nor support — the capture is the forward deployment.** An FDE's real job is noticing what is different about a customer, and we instrument that instead of staffing it: every override, rejection and stall captured automatically at zero marginal cost per account, with **one person converting clusters into harness changes on a weekly cadence.** That is why our economics can work where a services business needs bodies on site — they staff observation, we automate it.
> **The condition attached:** this only holds if capture quality is genuinely good. If it is not, we fall back to putting people on accounts and the unit economics break. **Capture quality is therefore an org-model dependency, not just a product concern.** Still the founder's call, but this is the version I would defend.

> **D11 — Re-derive the economics, or keep refusing to. (Opened 2026-08-06 by a registry audit.)**
> `price.first_tool` was marked SUPERSEDED at the D5.2 pivot and **its `propagates_to` was never discharged.** Thirteen downstream facts still stand as canonical while describing the dead product: `price.ladder`, `price.allowance`, `econ.cogs_*`, `econ.gross_margin`, `econ.arpu_customer_month`, `econ.max_cac`, `econ.ltv_swing`, `econ.cost_ratio`, `econ.margin_basis`, `metric.north_star`, `metric.d90ar`, `market.na_sam`, `market.qualifying_pool`. This is the exact failure CLAUDE.md §2 step 4 exists to prevent — it happened at the pivot instead of at a price change, which is why the linter never caught it (it detects stale *values*, not superseded *concepts*).
> They are now quarantined behind a banner in the registry, with `econ.v4_pricing_position` as the current canonical answer. **The decision is what happens next.** (a) Leave them quarantined and continue to publish no numbers until the first pilot invoices exist — consistent with what MASTER-PLAN §6 already promises, and the honest answer when an investor asks for ARPU. (b) Build a V4 economic model on assumptions, clearly labelled as assumptions, so D6's ask has arithmetic behind it. **(a) is the default and is defensible; (b) becomes necessary the moment D6 needs a number.** What is *not* acceptable is the current state persisting silently, where a stranger reading the registry finds a fully-derived $29 economy for a product we no longer sell.

> **D10 — The name.** "XYZ" is **Block's NYSE ticker**, and Block owns Square, which per F5 is now our most direct competitor and appears by name in both documents. Two readers stopped on it. If it is a placeholder, fine, but it needs to stop being one before anything goes out.


> **STATUS UPDATE (2026-08-02): all four decisions are now made.**
> - **D1 → Option B, GATED** (revised 2026-08-03 after the CTO/CPO/investor review): the operative graduation path is **referral + free spec/data export**; the Workshop tier is a *contingency* behind a 5-condition opening gate (isolation model, K6 any-tier ruling, unit economics, staffed owner, Phase-0 demand count) and appears in no customer-facing copy until that gate passes. Of the five originally-claimed carried assets, one survived review (the graduation funnel, unsized); the vetted rationale is DECISION-LOG F1.
> - **D2 → Option C** (both mechanisms). Monthly per-tool repair-compute budget degrading to human triage, never a bill, PLUS the written boundary: [policies/repair-change-boundary.md](policies/repair-change-boundary.md) — 20 worked examples, default-to-repair tiebreak, Phase 0 measurement obligation.
> - **D3 → resolved earlier** (gates re-based to funding close).
> - **D4 → resolved earlier** (economics recomputed at the $29 ladder).
> The sections below are retained as the decision record (written after the adversarial verification pass, Aug 2, 2026 — the option analyses are historical; the banner above is current).

Four things the verification surfaced that I deliberately did **not** decide, because they are strategy and pricing calls, not consistency fixes. Everything else from the audit is either already corrected or is mechanical cleanup listed in [consistency-audit.md](archive/tools-era/consistency-audit.md).

---

## D1 — Does the escape hatch exist, or doesn't it?

**The finding.** Your spec asserted the architectural invariant absolutely (*"no tool ever executes code outside the fleet-patchable component library… the pre-decided answer to the first exception request is no"*) and then, in three other places, scheduled its violation: Phase 4 shipped "semi-open generation," Tier-1 was described as a "custom expression escape hatch," and risk 1 carried a written trigger — *"below 50% coverage, pull the tier-1 escape hatch to M5."*

**What I did provisionally:** enforced the invariant. Phase 4 is now "library expansion only"; Tier-1 is a **performance tier running platform-authored component code only**; the M5 trigger is deleted and replaced with a pointer to the K2 hybrid-tier decision (a separate, cheaper, explicitly unsupported product line that carries no uptime guarantee).

**Why it's yours:** a written contingency to breach the invariant under pressure is proof the "no" was never pre-decided — but *having no contingency at all* is also a real risk if coverage comes back at 50%. The two honest positions are:

- **(a) Absolute invariant.** One product, one guarantee. If coverage fails, you re-plan as a vertical template business with a smaller SOM. Strongest moat story, highest thesis risk.
- **(b) Two product lines.** Guaranteed constrained product + unsupported open product, sold as visibly different things with different prices and different promises. Preserves optionality; costs you the "one fleet" simplicity in the pitch and doubles the surface you operate.

**What you cannot have** is (a) in the deck and (b) in the spec. That is the version that gets caught.

---

## D2 — Is the repair side capped?

**The finding.** The priced warranty caps *changes* (20/month) and leaves *repairs* explicitly uncapped ("always free and always ours"). Three consequences the verification found:

1. The **fix-vs-change boundary is now financially load-bearing for the first time** — and it is *customer-classified*. She supplies the free-text classification and has a strict monetary incentive to say "it's broken." Under the old everything-free offer, misclassification was costless. The mitigation created the moral hazard it was meant to close.
2. **The boundary document does not exist** anywhere in 2,300+ lines. Three separate places assert it exists or is needed.
3. The only repair breaker is **daily** (3 regenerations/tool/24h), which permits ~90 model repair loops per month — a theoretical $378/month of free work on a $29 tool.

**Options:**
- **(a)** Keep "repairs always free" (it is your strongest trust claim) but add a **monthly repair-compute budget** per tool that degrades to human triage rather than to a bill. Preserves the promise; bounds the tail.
- **(b)** Define the boundary tightly with 15–20 adversarial worked examples and a **default-to-repair tiebreak**, then cost the default.
- **(c)** Both. This is what I'd do — (a) bounds the money, (b) bounds the arguments.

**Non-negotiable either way:** measure the marginal cost of a change on ten concierge tools in Phase 0. The verification's sharpest line is that "20" was chosen by exactly the method the panel condemned — *written before a single loss-frequency observation existed.* It's a two-week measurement.

---

## D3 — When does the clock start?

**The finding.** Phase 0 is dated three incompatible ways — "Months 0–4," "Aug–Dec 2026," and "~$500K and seven months" (a 1.75× ambiguity in burn rate, inside the sentence that carries the whole sequencing mitigation). And K4's Dec 15, 2026 gate requires a 90-day cohort window opening ~Sep 16 — six weeks from now, pre-seed unraised, you still holding a day job.

**The verification's verdict: K4's date is unreachable as written.**

**Options:**
- **(a) Re-date everything from funding close**, not document publication, and accept that K4 lands in Q1 2027. Then say plainly: *"$500K buys E0 and E1; E2 needs a bridge."* Honest, and it keeps the gate real.
- **(b) Hold the dates** and shrink the E2 cohort to what a part-time founder can actually hand-fulfil (~30–40 owners), accepting wider error bars and disclosing them.

Either is defensible. **Silently keeping Dec 15 is not** — a gate that slips is worth less than no gate, by this register's own standard.

---

## D4 — Re-run the money at $29

**The finding, and it may be good news.** Raising the price from $19 to $29/$19/$12 invalidated every downstream number in both documents and **none were re-run.** Still computed at $19: NA SAM ($1.19B), the two-worlds table, the LTV-vs-D90AR table, the $140 max CAC, segment revenue, CM/LT, and the entire five-year path to $100M ARR.

The two documents even disagree about the size of their own uplift (master plan says ~15–25%, spec says ~20–30%; actual is **+20.2%**, $49.40 → $59.40 per customer-month at 2.6 tools).

**Why this might matter strategically:** at the plan's own claimed 85% gross margin, the max CAC lands near **$239** — *inside* the $150–250 PLG band the spec itself cites. The conclusion that "paid acquisition is unaffordable below D90AR 0.70," which is the stated reason GTM is partner-first, **may no longer hold.** The revision may have partly solved the CAC objection by arithmetic and neither document knows it.

**Also to resolve in the same pass:** four incompatible gross-margin figures for the same product — 86%, 88%, ~85%, and 60% — where the **60% is the one driving every LTV, CAC-ceiling and GTM decision.** And both COGS tables omit payment processing entirely (~$0.65–1.57/account-month against a stated total COGS of $1.27–2.20), plus the "5.4% → 0.6%" annual-billing claim is wrong — 0.6% is unreachable on Stripe cards; the honest figure is ~3.2%, or commit to ACH and say so.

**This is one focused modelling session and it changes a strategic conclusion. I'd do it before anything else.**

---

## Everything else

The remaining ~15 consistency items in [consistency-audit.md](archive/tools-era/consistency-audit.md) are mechanical: one component count (currently stated four ways), one canary specification (contradicted twice in its own document), one coverage gate (κ is 0.75 in three places and 0.7 in a fourth), one roadmap (living-tool counts contradict six times inside a single document), disambiguating "Month 1," retiring the E1/E2/E3 double namespace (strategic edges vs. Phase-0 experiments), the F1 collision (transient infra vs. company-ending data exposure), and propagating the "fixed-before-noticed" deletion — which survives as an ≥80% phase gate in five places after being deleted from the pitch as dishonest.

Say the word and I'll do that sweep.

**One item from that list is worth pulling forward, because it isn't cosmetic:** the spec's own coverage forecast is **62% clean / 73.8% servable** against an architecture-freeze gate of **≥70% covered**. As written, *the plan expects to miss its own gate and does not say so.* Either the gate moves, the forecast moves, or you state the expected outcome openly and pre-commit to the 55–70% branch.
