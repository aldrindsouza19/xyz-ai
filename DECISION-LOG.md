# Decision Log — every question asked, answered, and where it landed
**Updated 2026-08-02 · Companion to [canonical-facts.yaml](canonical-facts.yaml)**

Organised by theme, not chronology. Each entry: **the question → the answer → where it lives → status.**
Status key: **SETTLED** (decided, in the docs) · **OPEN** (needs your call — see [OPEN-DECISIONS.md](OPEN-DECISIONS.md)) · **EVIDENCE** (resolves only via a Phase 0 experiment).

---

## A. Strategy and positioning

**A1 · Who are our users — "replace the company" vs "tool the operator"?**
Polsia, Paperclip and General Intelligence sell *the absence of a company* to someone who wants to become one. We sell a tool to someone who already **is** one and is drowning. *Their user wants to be a company; ours already is one.* Segments A (micro-employer, commercial core), B (solopreneur, learning engine), C (ops person, distribution unlock). Not our user: developers, product founders, anyone whose first word is "app."
→ MASTER-PLAN §3 · **SETTLED**

**A2 · What is the one bet?**
Constrained assembly from a platform-owned component library, covering ≥70% of first requests while staying homogeneous enough that one patch fixes every tool. Five "edges" were one bet with several names; presenting them as diversified defensibility was the error.
→ MASTER-PLAN §4 · **SETTLED**

**A3 · Does per-tool pricing make us just another SaaS company?**
No — the complaint about 5–15 subscriptions isn't "many line items," it's four things: each product is 90% wrong for her, **per-seat pricing punishes her for having employees**, she can't change any of it, and they don't talk to each other. We fix all four. *People are free, tools are paid*: a 5-person business on 8 SaaS at $30/seat pays ~$1,200/mo; here, $67. And the incentive inverts — a SaaS vendor earns by keeping you on the product; we earn by keeping your tool alive.
→ MASTER-PLAN §17 · **SETTLED**

**A4 · If the maintenance thesis is false, is there no value?**
The *wedge* dies, not the company. The machinery is dual-use: the same telemetry that detects "your reorder job stopped firing" detects "nobody has logged a delivery since Tuesday." The product shifts from *"we keep it working"* to *"we keep it useful"* — and **only we can make that intervention**, because only we run the tool. What genuinely kills it is K1 (D90AR < 35% with no fixable cause): that says the tools aren't useful at all, and neither mechanism helps.
→ MASTER-PLAN §22 · **EVIDENCE (E0)**

**A5 · Doesn't constrained generation mean we're betting against "build anything"?**
We're betting it doesn't *reach this customer*. That market is solved, funded, and converging on free. The argument is cost and complexity: open generation COGS $5.73–6.33/tool-month vs $1.77 constrained *(corrected 2026-08-03: registry `econ.cogs_open`)* — ~72–78% vs ~94% infra+inference GM at the ladder. **Base44's implied sub-30% standalone margin while charging metered is the public proof the open path doesn't clear.** Plus: at this end optionality is a tax, and the pattern (Photoshop→Instagram, HTML→Wix, Postgres→Airtable) says the constrained product is usually the bigger business. And as models improve, generation commoditizes — moving differentiation *to operation*.
→ MASTER-PLAN §5 · **SETTLED**

**A6 · What if investors say models will get better at security, so the moat expires?**
Concede the trend outright. Separate three conflated claims: *the model writes secure code* (improving), *the deployed system is secure* (mostly config/topology/secrets/access), *when a flaw is found someone can fix every deployment* (**not a model-capability question**). Security is a property of **operations over time** — Log4Shell wasn't a code-generation failure. The comeback: *"You just described a model finding vulnerabilities in infrastructure humans wrote and reviewed for years. That's my argument."*
→ MASTER-PLAN §4 · **SETTLED** — the panel's verifiers called this the best thinking in the corpus

**A7 · Is the endgame a $12B company or an $80–200M acquisition?**
Stated openly rather than argued away. World 1: $250–450M ARR / $2–5B EV. World 2 (utility): $60–120M ARR / $250–700M — an excellent founder outcome, below a fund's bar. Most probable on adequate execution: strategic acquisition. The large second act: selling the fleet-reliability layer as infrastructure *beneath* other builders.
→ MASTER-PLAN §23 · **SETTLED (disclosed)**

**A8 · Does the Lassie playbook (vertical-first, like dental) change our positioning?**
Adopt the *playbook*, refuse the *product shape*. Lassie proves vertical trust networks + autonomous outcomes + usage pricing win SMB — all of which we already hold (franchise channel, fleet patching, per-living-tool warranty). But Lassie's depth targets a vertical's ONE standardized workflow (homogeneous across 200K practices); ours targets the idiosyncratic residual no vertical agent will build. **Complementary: they replace the back office, we replace the whiteboard.** Execution consequences: (1) verticalize *distribution and blueprints*, never the runtime — serial vertical packs on one fleet; (2) run E1 coverage *per-vertical* (in-vertical Zipf is steeper — the credible route past the 62%-vs-70% gap); (3) unregulated verticals only (their dental wedge is on our exclusion list); (4) tripwire on any vertical agent shipping a general tools builder.
→ MARKET-SIGNALS §9, competitive-analysis addendum, MASTER-PLAN §10–11 · **SETTLED (positioning) / EVIDENCE (per-vertical E1)**

**A9 · Where do we sit in Sequoia's copilot/autopilot frame — and the 6:1 services-budget question?**
Three-layer answer: (1) our customer's work was never outsourced — no budget line exists for the oat-milk count, and Sequoia's own priority map has no row for micro-business tooling (fourth independent unclaimed-layer confirmation); (2) **we are an autopilot for exactly one service — software-keeping**: "the MSP autopilot for businesses too small to have ever had an MSP" (IT managed services is on their map at $100B+; MSPs stop at mid-market) — adopt this language; (3) the labor budget arrives through **automations as micro-autopilots** (the reorder digest replaces the morning check), component-by-component, architecture unchanged — the honest second act. Watch: MSP autopilots descending (Edra/Serval).
→ MARKET-SIGNALS §10, MASTER-PLAN §11 ceilings · **SETTLED (positioning)**

**A10 · Are tools the product, or the substrate for agent labor? (founder, 2026-08-03)**
The unbiased pass conceded three instances of motivated reasoning in prior analysis and validated the connection: per-vertical, tools converge via blueprint packs → agents calling the tools automate the reps → labor pricing (~20× the tool anchor) → K4's expansion gap closes. Architecture extends without codegen (agents invoke declared actions only). Six risks named, incl. the two-sided race and non-undoable external side effects. → **OPEN as D5**; MARKET-SIGNALS §11–12; refined 2026-08-03 to **pack-first**, concretized 2026-08-04 as **DojoOS** — then discovered the founder already BUILT DojoOS v1 in Mar–Apr 2026 (~/CodeNinjas/DojoOS: ~17K lines, agent layer over external substrates, approval-gated, SOP-grounded). Customer #0 predates the strategy; v2 = same agents on the tool substrate (see dojo-os.md) (vertical pack as front door → agents on pack workflows → bespoke tail behind the door; standardized-first forced by agent evaluability) · **OPEN (D5)**

**A11 · D5 DECIDED — the pivot to tools+workflows (2026-08-05).**
Founder called it: workflow-automation-led, value = work-hours-freed-in-$, packaged (bookkeeping+inventory+staffing) not per-seat; segmentation F(ranchise) > S(tructured verticals: daycares/mortgage/insurance brokers — regulatory gates required) > U(nstructured); one-messaging-agent operation as the adoption principle (friend's doc); competitive set rebuilt around vertical SaaS incumbents (the cold reader). See OPEN-DECISIONS D5, FEEDBACK-LOG F1–F3. V4 rewrite pending with `outward-docs` skill.
→ **DECIDED** · **D5.2 integrate-don't-compete added 2026-08-05; V4 + INVESTOR-MEMO written under outward-docs skill; V3 archived.** Pricing facts from the tools era (per-living-tool ladder) are superseded pending the pilot-priced suite model

---

## B. Product design

**B1 · What makes it agentic if we only use templates?**
The agency moved, it didn't disappear. Five genuinely hard agentic jobs remain: elicitation (turning "we keep running out of oat milk" into a structured JobFrame, asking the *one* right question), planning across ~468 structures, conversational routing and CRUD extraction, repair reasoning (diagnose → choose a rung → regenerate a fragment against original intent → verify), and behavioural anomaly detection on tiny-n baselines. What the AI *doesn't* do is write auth checks and SQL — never the interesting part.
→ MASTER-PLAN §7–8 · **SETTLED**

**B2 · How does the template/component framework guarantee coverage?**
**Constrain structure, leave vocabulary free.** Vocabulary is an infinite long tail; structure is a power law with 12–30 heads. Glide needs 540 templates because four inventory templates are *one structure*. Four layers: 20 primitives → 34 components → 12 patterns → 40 blueprints — **78 structural compositions** *(corrected from a mode-multiplied 468: registry `count.structures`)*. Coverage derived from five weighted evidence streams (paid gig postings 2×, concierge intake 1.5×, galleries 1×, forums 0.5×).
→ product-technical-spec §2 · **SETTLED (design)** / **EVIDENCE (E1 coverage test)**

**B3 · What is the 70% coverage gate and why is it a gate on the *architecture*?**
Because the decision is irreversible: committing to constrained assembly commits you to the invariant, the moat, the pricing, and the self-healing. If coverage is too low the whole stack is wrong — and you'd find out after building it. Five pre-committed outcomes from ≥70% (freeze) down to <55% flat (thesis-level miss → hybrid tier). κ ≥ 0.75 between raters is an *admissibility precondition*: if raters can't agree, no number is quotable.
→ product-technical-spec §2.4 · **EVIDENCE (Oct 31 2026)** · ⚠️ see standing note below

**B4 · How do we flag a new use case mid-conversation and ship it later?**
Rung R4 of the degradation ladder: *"Card payments go live October 14th. I've put you on the list."* Hard rule: **R4 may only state a date the roadmap has actually committed** — a fake date converts churn into a trust event with delayed detonation. Behind it: every request writes a structure signature → nightly clustering → weekly Coverage Council → build → **manifest-level auto-upgrade means existing tools gain it with no user action** → waitlist notified. We go back and *finish* the tools we half-built; Lovable can't.
→ product-technical-spec §2.5, §2.6 · **SETTLED**

**B5 · Should we scrape SaaS and Base44 templates to build a category library?**
Scrape for **evidence**, yes (it's stream S1). Build **per category**, no — that's the vocabulary trap that produces 5,000 templates and still misses the specific thing. Normalise everything to *structure signatures* first. Weight paid gig briefs 2× (demand with a price attached) over galleries 1× (supply-side). Galleries best populate the **blueprint** layer, which is pure config. Caveat: a gallery shows what vendors *published*, not what customers *ran*. A franchise system's actual SOPs beat any scrape.
→ product-technical-spec §2.1 · **SETTLED**

**B6 · With multiple tools, how does chat know which one the user means?**
Governing principle: **reads may be inferred, writes must be addressed, structure changes must be confirmed** — blast radius sets the bar, not confidence. Six-layer ladder: identity/ACL (candidate set built *before* the model sees anything) → deterministic binding (quoted reply, buttons, deep links — ~60% of traffic, $0) → explicit naming → schema-signature match → recency prior → cheap classifier → ask with buttons. **Route on margin between candidates, not absolute confidence.** Universal 24h undo substitutes for confirmation. Targets: <8% disambiguation, <0.1% wrong-tool writes, **zero** cross-tool exposure.
→ product-technical-spec §3 · **SETTLED**

**B7 · How do the user's tools talk to each other?**
They didn't — "cross-tool" appeared *only* as threat F1. **We designed the wall and never designed the door.** Now the **Workspace layer**: shared account-level entities (Customers, Staff, Suppliers, Items) referenced not copied; permission = role-in-tool ∩ role-in-workspace. Trivial for us (rows in one table under one policy layer), structurally impossible for Lovable (separate codebases, separate databases). **Month-1 irreversible decision** — and the one concrete lever on the third-tool rate.
→ MASTER-PLAN §9, product-technical-spec §6.14 · **SETTLED (design)** / **EVIDENCE (E2 split-arm)**

**B8 · What about connectors — Gmail, Outlook, calendars?**
Was a real gap. Now P0 at launch: Gmail + **Microsoft 365/Outlook mail**, Google + **Outlook Calendar**, SMS, Stripe (Connect Standard — operator holds the relationship, we never touch funds), Sheets/CSV. **Base44's managed connectors (incl. Outlook/M365) are gated to its $50/mo plan; ours are included at $29** *(corrected 2026-08-03 — an earlier version claimed absence; that was wrong: registry `fact.base44_connectors`)* — and a large share of trades, clinics and professional services run Microsoft. Connectors are platform-authored components under the invariant: secrets never in a ToolSpec, egress allowlisted and proxy-enforced, OAuth brokered centrally. **Auth expiry (F4) is the single largest cause of silent tool death** — hence hourly liveness probing and one-tap re-auth in the chat thread.
→ MASTER-PLAN §11, product-technical-spec §6.15 · **SETTLED**

**B9 · Is this local/small-scale, or production-ready scalable services?**
Explicitly the former, and it's a boundary not an oversight. **"We build the tool a business runs *with*. We do not build the platform a business is built *on*."** Caps: ≤25 members, ≤50k rows, ≤5GB. Beyond → graduate to a dedicated shard (<0.5%); arriving already needing more → refuse with a redirect. The entire cost structure works **only** because workloads are tiny; scalable services need per-tenant infra and infrastructure-managing agents, which is Replit's business and can't be delivered at $29/month.
→ MASTER-PLAN §3 · **SETTLED** *(raised by a reviewer; exposed real ambiguity in "production-ready")*

---

## C. Technical

**C1 · How does maintenance work at scale?**
A tool is a row, not a codebase — so "inspect all 100,000" is a query. Fleet recompile in CI catches breakage *before a user touches it*. Six-dimension health vector computed regardless of usage. Ten enumerable failure classes. **Alerts fire on classes, never instances** — one broken tool never pages a human; pages must stay flat as tool count grows 10×. Ticket termination rule: a class seen 3× becomes an automation ticket. Support output is code, not resolved tickets. Metric: **Tools Repaired per Engineer-Hour**, target >500 by M18.
→ product-technical-spec §1.6 · **SETTLED**

**C2 · What does "automatic recovery — restart, rollback, retry, repair" mean?**
Six rungs: retry (idempotency-keyed, most incidents die here) → reroute → **spec** rollback → component pin for the cohort → fragment regeneration (LLM, gated by the auto-generated conformance suite) → human, class-level only. **The hard limit: you can roll back code; you cannot roll back six days of double-counted inventory.** Rollback is always spec-rollback with data preservation; stateful tools get **forward-fix only**.
→ product-technical-spec §1.6.3 · **SETTLED** (repair budget still OPEN — see D2)

**C3 · Why does constrained generation make self-healing possible at all?**
You cannot auto-repair arbitrary code — the failure space is unbounded and every codebase is a snowflake. With a bounded library you get a **finite, enumerable failure taxonomy**. It is not merely a safety choice; it is the *precondition* for the maintenance promise, for predictable cost, and for the compliance claim. Break that link and three other things fall — which is why it's one bet.
→ MASTER-PLAN §4 · **SETTLED**

**C4 · What does "restricted runtime" mean?**
A runtime deliberately stripped of capability: no filesystem, no arbitrary network, no shell, no `eval`, no package installs, bounded memory and time. Ours is **CEL** — non-Turing-complete, provably terminating, statically type-checked. Why it's the negation of an IDE: Replit's promise is *"you can do anything here."* Shipping a restricted runtime means telling 50M users the thing they came for is switched off. Not an engineering limitation — an identity contradiction.
→ product-technical-spec §1.2.1 · **SETTLED**

**C5 · What compliance claims can we make, and why can't open-codegen platforms?**
Five, each provable only because we control every data path: *residency* (region assigned at provisioning, per-tool key in a regional KMS) · *deletion* (crypto-shred invalidates backups and replicas at once) · *access* (authz compiled to RLS, every allow **and** deny logged) · *sub-processors* (declared egress **enforced by proxy**, not documented) · *breach scope* ("who was affected" is a SQL query, not an unanswerable question across 8M codebases). Commercially load-bearing: it's what makes a DPA signable — and a signable DPA is what a franchisor's counsel asks for. The turn: **compliance as a feature** — auto-generate a privacy notice for every tool collecting third-party data; ship DSAR export/delete as primitives.
→ product-technical-spec §1.8, §6.3 · **SETTLED**

**C6 · Multi-tenant isolation — in plain terms?**
Paperclip is a house you own: self-hosted, one company's data, nobody else's to leak. We're an apartment building with 100,000 units on one master key system — one bad `WHERE` clause shows the dentist the café's customers, simultaneously, each with separate notification duties. "They have no multi-tenancy problem" means **they skipped the hardest and most dangerous part.** Our defence sits in the database, not the app: cross-tenant leakage requires a Postgres RLS bug, not an LLM bug.
→ product-technical-spec §1.4 · **SETTLED**

**C7 · Does Paperclip monitor with agents? Is that what we do?**
Two meanings of "agent" sat next to each other. Paperclip's product *is* a fleet of AI agents and it monitors *those*. We monitor **the software that got produced**. Paperclip watches factory workers; we watch products in customers' hands. And **our health monitoring is deliberately not agentic** — synthetic probes, compile checks, heartbeats, SLO checks. The LLM enters only at rung 5 and in semantic-drift classification. *You don't want a probabilistic system deciding whether a deterministic one is healthy.*
→ product-technical-spec §1.6.1 · **SETTLED**

**C8 · What does "copy the shape" from Paperclip mean?**
Copy the *primitives and their semantics* — not code, not license. Three, each right: **per-unit budget with hard enforcement + auto-pause** (not "alert at 80%" — *stop*), **immutable audit trace** (reconstruct causality without trusting the system that failed), **heartbeat lifecycle** (most monitoring detects errors; heartbeats detect **silence** — a 6am job that just stops produces no error). Value is design time, not implementation time. The negative signal matters equally: if a side project ships these, **they're table stakes — don't pitch them.** Don't copy their agent-org-chart ontology; our unit is a *tool*.
→ product-technical-spec §1.7 · **SETTLED**

---

## D. Commercial

**D1 · How does pricing work when someone has to pay token prices?**
**The pricing model dictated the architecture, not the other way around.** Constrained assembly: generation ~$0.50–1.50 (vs $4–6 open agent loops), idle runtime **~$0.12/tool-month vs ~$4.53 for a container**, total COGS ~$1.30–2.20 against a $29 first tool. Honest caveat: the p50/p95 cost of a *modification* is unmeasured — nobody has that number — and it's a two-week Phase 0 measurement that decides whether the pricing holds.
→ MASTER-PLAN §5, §17 · **SETTLED (structure)** / **OPEN (D2, D4)**

**D2 · Raise, or build a PoC and bootstrap?**
Both, in order. ~$350–500K pre-seed funds Phase 0 — concierge, no platform, tools hand-assembled. *That is the PoC.* Seed in Q1 2027 against four numbers and one signed LOI, not a narrative. Deliberately not bootstrapping to a platform first: that's the sequencing death the panel called the most likely cause of failure.
→ MASTER-PLAN §26 · **SETTLED**

**D3 · Isn't our biggest competitor people self-hosting open source?**
Half right, and the half that's right is a reason to prefer Segment A. A dry cleaner will not self-host — she doesn't know what Docker is. For technically-curious solopreneurs it's real competition. But **the true incumbent is "no software at all"** — the whiteboard, the notebook, the group chat. That makes this category-creation GTM, which is why the plan runs on partners rather than paid search.
→ MASTER-PLAN §18–19 · **SETTLED**

**D4 · Does the strategy change TAM/SAM/SOM?**
Yes, dramatically. The $300–400B SMB-SaaS TAM is **retired** — it's a displacement number and we displace nobody. Rebuilt bottom-up in *revenue* terms: NA SAM ~$1.2B, global TAM ~$7B, SOM y5 ~$100M ARR. And the finding that matters more than the size: **LTV swings 9.4× on Day-90 Alive Rate alone.** Retention is the valuation.
→ MASTER-PLAN §10 · **SETTLED — recomputed at the ladder 2026-08-03** (NA SAM ~$1.4B; ~140K customers for $100M ARR; registry `market.na_sam`, `market.som_y5`)

**D5 · How do we prevent people spending all their time maintaining their custom tools?**
Raised by a reviewer, and it named a failure mode our experiment couldn't detect: *"the tinkering cost more than it saved."* Distinct from breakage, from stopping needing it, and from coverage failure. Now **autopsy category (e)**, with its own gate: **(e) > 25% → the enemy is fiddling, not breakage**, and the roadmap prioritises *fewer decisions* over *faster repair*. Current answer: constrained composition means less to fiddle *with*, the change allowance is deliberate friction, and the target user doesn't *want* to tinker. Note the reviewer's observation was about **engineers** building internal tooling — the population most likely to tinker and least like our user, which is why E0 now splits the sample.
→ MASTER-PLAN §20 (E0) · **EVIDENCE (Sep 2026)**

---

## E. Process and governance

**E1 · Are the investor objections addressed?**
21 objections, typed A (structural) / B (sequenced) / C (disclosed). **Claimed 14 structural; verification found 6.** Three claimed fixes were not mitigations at all (the invariant, the priced warranty, the north star) — each asserted a fix the operational document contradicted. Corrected in place rather than quietly amended.
→ investor-panel-verdict §5 · **SETTLED (register)** / **OPEN (D1, D2)**

**E2 · How do we keep the documents from contradicting each other?**
[canonical-facts.yaml](canonical-facts.yaml) is the single source of truth; `tools/check_consistency.py` scans live documents for superseded values and reports file:line. False positives are suppressed by exemption markers, fenced code blocks, and a meta-document list (review docs quote stale values by design). Change protocol and AI instructions in [CLAUDE.md](CLAUDE.md); history in [CHANGELOG.md](CHANGELOG.md).
→ **SETTLED**

---

## F. Resolved founder decisions

**F1 · D1 = Option B, GATED (revised 2026-08-03 after adversarial review) — referral-first; the Workshop is a contingency that must earn its existence**

*The original F1 claimed five carried assets. Under adversarial review, one survived. The revision below is the vetted version; the original is in git history.*

**What actually carries into any future open tier:**
1. **The graduation funnel — SURVIVES, unsized.** Pre-acquired demand is real: a Workshop customer would arrive with account, billing, trust, and a demonstrated need (they outgrew a working tool). But corpus-derived bounds put plausible volume at low hundreds of projects/year at month 24 and ~0 during Phase 0–1 — so it is a *Phase-0 count* (R5 refusals with stated willingness-to-pay per 100 activated owners), never an assumed asset.
2. **The refusal-labeled demand corpus — FRAGMENT.** Lovable/Replit hold generation transcripts at 100–1000× our volume; what only we hold is the *refusal-labeled* map of constrained demand — valuable for the coverage flywheel, marginal for open generation (graduating demand sits where our map is thinnest by definition).
3. ~~Workspace gravity~~ — **FAILED.** The spec forbids it (workspace-as-API is scoped out; the Gateway accepts only declared paths from an active ToolSpec), and building it would break "authorization in one audited place" for exactly the graduated cohort. **Resolution: the isolation horn, in writing.** A Workshop app receives the customer's data via the free spec+data export (import, not live access), plus billing and identity continuity — no live `workspace_record` access, no shared connector tokens (handing brokered Gmail/Stripe tokens to best-effort generated code instantiates our own "compromised connector" threat actor as a feature). The cost — a graduated app loses live sync — is the honest difference between a warranted tool and a best-effort build.
4. ~~Cost predictor + telemetry~~ — **FAILED.** The predictor is trained on constrained assembly; the pricing thesis says the two cost distributions are categorically different — both cannot be true. Open-gen cost modeling is a new build, and the monitoring comparator is Replit (parity-minus), not Lovable.
5. ~~Brand asymmetry~~ — **RECAST as separation REQUIREMENTS:** separate brand, separate price, separate DPA, an infrastructure boundary, and an explicit K6 ruling that a cross-tenant breach in ANY tier counts — customers and counsel will not parse a brand boundary inside one corporate entity.

**The operative decision: referral-first.** The month-9 graduation need is real (fifth-request coverage ~55% — our best customers hit the wall first), and it is served *today* by an honest referral plus free export at ~zero engineering cost and zero K6 surface. The referral is safe precisely because the thesis makes it safe: if Lovable can serve this customer well, the thesis was false anyway. A standing Workshop commitment additionally fails on staffing (~0.8 FTE against a codegen pipeline + sandboxing + monitoring + cost estimation) and on gate integrity — it quietly converts E1's failure branch into a pressure valve (route uncovered demand to Workshop, declare coverage solved), dulling the company's single most important gate.

**The opening gate (all five, or it stays shut):** (a) the isolation model above · (b) the K6 any-tier ruling · (c) real unit economics and a price · (d) a staffed owner — which means honestly revisiting the 15% cap, since 15% of a 5-person team is nobody · (e) the Phase-0 demand count. **Failure-side tripwire once open:** revenue ≈ 0 while consuming engineering or support attention by a named date → it closes. Leading indicators tracked from day one: share of new-customer starts, engineering tickets tagged Workshop, graduation-vs-churn-to-competitor rate.
→ OPEN-DECISIONS (status), canonical-facts `arch.invariant` + `workshop.status`, spec R5 + header · **SETTLED (gated)**

**F2 · D2 = Option C — the boundary is written, the budget is monthly.**
[policies/repair-change-boundary.md](policies/repair-change-boundary.md): a repair restores what the tool already promised; a change makes it promise something new; evaluated against spec + audit log + creation transcript, never the customer's wording; default-to-repair tiebreak; 20 adversarial worked examples (W1–W20, including the transcript-outranks-spec case and the de-minimis case); monthly repair budget (12 attempts / $1.50, burst 3 per incident) degrading to human triage, never a bill; quarterly self-audit that binds us harder than the customer. Phase 0 measures marginal change cost on ten concierge tools and re-derives the "20" from observed p90 before billing launches.
→ policies/, canonical-facts `price.allowance`, spec cost-intelligence section · **SETTLED**

---

## Standing notes

- ⚠️ **On B3:** the spec's own coverage forecast (62% clean) sits **below** its architecture-freeze gate (≥70%). As written, the plan expects to miss its own gate and doesn't say so. Not cosmetic — see OPEN-DECISIONS.
- The four Phase 0 numbers (E0 autopsy, E1 coverage, E2 third-tool, E3 cost/touch) plus one signed distribution LOI are the only things that close the remaining open objections. Everything else is planning.
