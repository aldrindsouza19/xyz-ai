# Context Architecture — what an agent must know to act correctly, and where we get it

**2026-08-06 · Working document · Founder input (vertical segmentation) + technical derivation**
> ⚠️ **Written against MASTER-PLAN v4.1–v5.0. Not yet reconciled with v6.0.**
> Still valid: the counterparty criterion, the L0–L6 context ladder, the two-store rule, the HubSpot Context teardown, the Sapiom build-vs-buy split. **Stale:** the five-vertical table (v6.0's list is clinics/dental, childcare, insurance brokerage, mortgage brokerage, restoration — Canada first).
> **v6.0 wins on every disagreement.** Read [MASTER-PLAN.md](MASTER-PLAN.md) first; treat anything here that contradicts it as stale.


Two questions drove this: what is HubSpot actually capturing on its Context page now that Code Ninjas has partnered with them, and what would we have to capture to make autonomous action *accurate* rather than merely fluent. The answer to the second one reframes vertical selection, so that section comes first.

---

## 1. The selection criterion, restated

The plan currently says we pick "structured verticals" because they have standardized workflows. That is true and it is not the operative reason. The operative reason is sharper, and it is a technical claim, not a market one:

> **Pick verticals where a counterparty has already written the specification, enforces it, and tells you whether you got it right.**

Three properties follow, in descending order of importance.

**1. The spec is externally authored and externally maintained.** Insurance brokers exchange data on ACORD forms, and in Canada on CSIO standards (the CSIO XML standard is licensed from ACORD; CSIO governs eDocs, My Proof of Insurance and the API specs between broker management systems and carrier back offices). Real estate runs on the RESO Data Dictionary — 1,700+ fields and 3,100+ lookups, implemented by 500+ MLSs in the US and Canada, with local extensions handled in a standardized way. Restoration runs on Xactimate, the carrier-accepted estimating platform, plus the program rules of the assigning networks (Contractor Connection, Alacrity, Code Blue). Canadian daycares run on CWELCC funding guidelines with prescribed enrolment and attendance reporting, monthly submissions verified by a regional Children's Services Representative before funding is released, and a two-year document retention rule in BC. Franchises run on a manual the franchisor wrote and contractually enforces.

In every one of those, the hardest and most expensive part of agent context — *what is the correct procedure* — is a document someone else maintains at their cost, and updates without asking us. Our context-acquisition cost is close to zero and our context stays current for free.

**2. Correctness is externally adjudicated.** This is the property almost nobody talks about and it is the reason these verticals are buildable now. A claim binds or it doesn't. A supplement is approved or denied. A funding submission is released or held. A submission passes carrier validation or bounces. **That is a ground-truth signal on every transaction**, arriving from outside our system, unfakeable by us and unfakeable by the customer.

Compare the café. If the agent orders six cartons of oat milk instead of four, nothing external tells us it was wrong. The only signal is whether the owner tapped approve, which — as the cold-read panel said about our ≥95% gate — measures agreement, not correctness. In the structured verticals we get the real thing. **The accuracy gate stops being a proxy and starts being a fact**, and that changes what we can honestly promise a buyer and an investor.

**3. The spec is identical across every customer in the vertical.** ACORD form 125 is the same form for broker #1 and broker #200. RESO field names are the same across 500 MLSs. The CWELCC attendance rules are the same for every centre in the region. This is the real answer to the generalizability objection currently answered in §4 with "the platform generalizes": in these verticals **the workflow layer generalizes too**, because an industry body already forced it to.

**The unstructured tail fails all three.** A restaurant's procedure is in the owner's head, nobody adjudicates whether it was followed, and the next restaurant's version is different. That is not a market-size judgment; it is a statement about how much context we would have to capture per customer and whether we could ever measure whether the agent was right. It stays last for that reason, and now we can say why in one sentence.

### The five, scored

| Vertical | Who authored the spec | Adjudication event (ground truth) | Systems we'd operate |
|---|---|---|---|
| **Insurance brokers** (US/CA) | ACORD forms; CSIO standards + eDocs in Canada | Carrier binds, declines, or bounces the submission | Applied Epic / EZLynx / Power Broker, carrier portals, IVANS |
| **Restoration** (e.g. Phoenix-type) | Xactimate line items + carrier program rules (Contractor Connection, Alacrity, Code Blue) | Estimate approved; **supplement approved or denied** | Xactimate, program portals, job management, moisture/photo documentation |
| **Daycares** (Canada) | CWELCC funding guidelines; provincial enrolment reporting rules | Monthly submission verified and **funding released or held** | Lillio/Brightwheel-class, provincial portals, payroll |
| **Real estate** | RESO Data Dictionary; provincial/board standard forms | Listing accepted by MLS; transaction file passes brokerage compliance review | MLS/RESO API, Dotloop/SkySlope/Lone Wolf, brokerage back office |
| **Franchises** | The franchisor's operating manual, contractually enforced | Franchisor audit / KPI review; system compliance | Franchisor stack (for us: HubSpot), local POS/billing, ad accounts |

Restoration deserves a note: it is the strongest of the five on adjudication, because the supplement is a *money* decision made by a third party on a documented scope, repeatedly, on every job. It is also the most defensible against the incumbent assistants in §3, because no single platform spans the intake-scope-estimate-approve-document-invoice-supplement loop.

Daycare is the one to sequence carefully. Government funding is excellent ground truth, and children's data plus public money is the heaviest regulatory load on the list. It is also the vertical where §3's matrix says Brightwheel has no public developer program — which now matters less than it did, because in this vertical the *counterparty* systems (provincial portals, funding submissions) carry more of the workflow than the childcare app does.

---

## 2. What HubSpot's Context page actually captures

Code Ninjas has moved onto HubSpot, and HubSpot's Context page is how the franchisor gives Breeze an understanding of the business. Its structure, from HubSpot's own documentation:

**Business tab** — Identity and classification · Location and scale · Business profile · Market and ecosystem context · Technology stack · Brand kit (voice, tone, brand guidelines) · Products and services.
**Customers tab** — Ideal Customer Profiles · Personas.
**Team & Processes tab** — User profile · Email personality (tone, style, voice for email).
**Custom tab** — free-form text or uploaded files with visibility settings.
**Knowledge vaults** — the retrieval layer beneath it. Accepts documents (pdf, md, html, pptx, txt, docx, xlsx, csv, json, xml — 50 MB each), images (10 MB), HubSpot content (KB articles, blog, landing/website pages, calls), and CRM segments filtered by object type. Assigned per project or per agent, four permission tiers, **50 vaults per account**. A default vault is generated from the Context page itself.

**The diagnosis, stated plainly: this is context for generation, not context for action.** Read the field list again. Every one of them answers *how should we sound* or *who do we sell to*. Brand kit, email personality, ICPs, personas, market context. It will make Breeze write a more on-brand follow-up email.

It will not make an agent *correct*. Nothing in that taxonomy answers the questions that determine whether an autonomous action is right or wrong:

- Which record does "the Johnson file" refer to, out of four Johnsons?
- What is the required order of steps, and what must exist before step 3?
- What rule does *this* business apply when choosing between two options, and who is allowed to approve it?
- What conditions mean stop and ask a human?
- What is true *right now* — is that invoice already paid, is that child already withdrawn, was that supplement already submitted?
- What happened the last forty times we did this, and what did the human change?

That gap is not HubSpot being careless. It is a structural consequence of where they sit: they can only capture what they can see, and they can see marketing and CRM. **The context that makes agents accurate lives across systems, in the owner's head, and in the correction history — and no single-vendor context page can reach any of the three.** That is the most concrete form of our §3 argument, and it is worth putting in the deck exactly this way, using their own field list as the exhibit.

One strategic read on the Code Ninjas partnership: the franchisor is now doing L0 context capture on behalf of the whole system. That is genuinely useful to us — brand, products, positioning, arriving pre-written and identical across every location. It is also the beachhead FranConnect and HubSpot would extend from. What they are not capturing, and structurally cannot, is everything below.

---

## 3. The context ladder — what autonomous accuracy actually requires

Seven layers. The ordering is by contribution to correctness, not by ease of capture. HubSpot's entire Context page is L0.

| | Layer | What it is | Source | Decays | Failure mode if missing |
|---|---|---|---|---|---|
| **L0** | Identity & voice | Brand, tone, products, ICP, positioning | Website, franchisor, owner | Years | Sounds wrong. Embarrassing, not dangerous. |
| **L1** | **Entity & schema** | The vertical's data dictionary plus this business's local deviations; identity resolution across systems | ACORD/CSIO, RESO, Xactimate items, CWELCC categories, franchisor object model + per-tenant mapping | Quarters | **Acts on the wrong record.** The single largest source of wrong autonomous action, and it is not a model-quality problem. |
| **L2** | Procedure | The ordered steps, preconditions, artifacts and deadlines per workflow | The counterparty's rulebook, plus observed traces | Months | Right action, wrong order or wrong time. Submission rejected. |
| **L3** | **Decision policy** | The thresholds and rules *this* business applies: which carrier for which risk, when to supplement, discount authority, escalation ladder | Owner interview, then mined from historical decisions | Months | Plausible, confident, unauthorized decisions. Highest value per token of anything on this list, and the layer nobody writes down. |
| **L4** | Exception boundary | The enumerated conditions under which the agent must stop and ask | Derived from override history + the counterparty's penalty structure | Months | This is where trust dies. Already named in plan §7 as the 5%. |
| **L5** | **Live state** | What is true right now: case status, shift roster, outstanding items, deadlines, balances | Connectors + our own gap tools, **queried at act-time** | Minutes | Confidently stale action. The most damaging class, because it looks correct. |
| **L6** | Feedback trace | Every suggestion, approval, edit, override and outcome, with the counterparty's adjudication attached | Us, automatically, as a byproduct | Never (it is the asset) | No learning, no measurable accuracy, no honest gate. |

### Four engineering rules that fall out of this

**1. Retrieval context and authoritative context are different systems, and conflating them is the main hallucination vector.** L0–L2 and L4 are semantic: retrieval over documents is fine, noise is tolerable, approximate is useful. L1 identifiers, L5 state, and every number, date, amount, status and entitlement are authoritative: they must be fetched as typed values at the moment of action, never summarized into prose and never retrieved from an embedding. **Rule: no identifier, amount, date or status ever reaches the model as retrieved text.** A knowledge-vault architecture that stores a CRM segment as retrievable content has already broken this, which is worth knowing about the tool the franchisor is standardizing on.

**2. Context is assembled per workflow, not per business.** The correct unit is "what this workflow's action set needs to be correct," not "everything we know about this customer." Over-broad context degrades accuracy as reliably as missing context, and it is the reason a general assistant plateaus where a workflow agent doesn't. Each workflow gets a declared context manifest: which layers, which slices, which TTL.

**3. Every layer needs a freshness budget and a staleness action.** L5 measured in minutes, L1 in quarters. When a layer is beyond its TTL the agent degrades to suggest-only rather than proceeding on stale state. This is a cheap, testable, demoable safety property, and it is the honest engineering behind the approval ladder already in the corpus.

**4. L6 is the moat, and it is the only layer no incumbent can assemble.** The platforms have L0 and part of L1 and L5 for their own silo. Nobody but us has the record of what this owner approved, edited, overrode and rejected — across systems — with the counterparty's verdict attached to each one. That corpus is what makes autonomy earnable rather than asserted, it compounds weekly, and it is the thing an owner would have to re-teach from scratch elsewhere. It also, per the export commitment in plan §6, belongs to them. Both things are true and we should keep saying both.

### What this does to the accuracy gate

The revised gate in plan §7 splits by blast radius and defines the denominator, which fixed the un-failable problem. The structured verticals let us go one better. **Approval rate is a proxy; adjudication is truth.** In these five verticals we can report: of N submissions the agent prepared, X were accepted by the counterparty on first pass, Y required correction, Z were rejected — measured by someone with no incentive to flatter us. That is a materially stronger claim than any approval statistic, it is the number a broker or a restoration owner actually cares about, and it is available from the first pilot. It should become the headline metric for the structured verticals.

---

## 4. Sapiom Studio — buy the runtime, own the context

**What it is.** Three products: **Router** (routes each request to the most efficient allowed model through an OpenAI-compatible interface), **agent.studio** (build agents via Canvas, Steps, or Code, with every generated step inspectable), and **Runtime** (managed execution of **typed step graphs with explicit retries, signals, schedules, and per-attempt traces**). Agents are ordinary TypeScript on `@sapiom/agent`, held in your own git repo, deployable in one command, scaffoldable **from agent templates**, runnable locally against stubbed capabilities. Integrations are **capabilities** (`identity.query`, `crm.query`, `hris.lookup`, `web.search`, email, models). Before a run, teams define the agent's **mandate**: what it can use, what it can spend, and where it needs approval; budgets and permissions are enforced pre-execution and every action is metered into an audit trail. Cases route to a human with the **full decision trail**. Roughly $50M raised.

**Why it matters to us.** That list maps almost one-to-one onto things this corpus already committed to build: a declared, typed, allowlisted action space; approval points on the ladder; an audit log of every action; per-attempt traces; templates as the vertical pack's spine. And plan §7 now names the no-code wall as *roughly one engineer, permanently* — per-tenant credentials, retries, reconciliation, schedules, traces. **A large share of that engineer is exactly what Sapiom's Runtime sells.**

**Recommended posture: use it for the agent runtime in Phase 0; do not let it become the context layer or the system of record.**

Concretely, the split:

| Build on Sapiom | Keep ours, always |
|---|---|
| Step-graph execution, retries, schedules, signals | **L1–L6 context** — the manifest, the store, the per-workflow assembly |
| Per-attempt traces and the audit trail | The **L6 feedback corpus** and everything derived from it |
| Approval routing and mandate/budget enforcement | The definition of the approval ladder and the exception boundaries |
| Agent templates as pack scaffolding | The vertical packs themselves, and the SOP/policy content inside them |
| Model routing | Customer relationship, data ownership, export guarantee |

**Three risks, named before we adopt.** (a) *Supplier concentration on a young company*: our runtime becomes someone else's roadmap, so the agents must stay ordinary TypeScript we can lift out — which their own positioning explicitly supports, and we should verify by actually running one locally. (b) *Metered capabilities put our COGS under their pricing control*, and plan §6 claims bounded, predictable per-customer cost; if a capability call is a metered line item, that claim now depends on someone else's price list. Model that before it goes in a pitch. (c) **The connector question is strategic, not technical.** Owning the connectors is not a moat — central patching is how every hosted product works — but it is **operational control**. If their capabilities *are* our connectors, then when a carrier or a provincial portal changes its API we are waiting in someone else's queue, on their priorities, for a fix our customers need that day. So: use their runtime for execution, and own the connector layer for the systems that define our verticals (carrier portals, Xactimate, MLS/RESO, provincial funding portals, the franchisor stack).

The general principle, and it is the strategic point of this whole document: **the runtime is commoditizing — a company just raised $50M to commoditize it — and the context is not.** Every hour we spend building step-graph orchestration is an hour not spent on L3–L6, which is where the defensibility actually is.

---

## 5. What to do next

1. **Pull the real HubSpot Context page** (`app.hubspot.com/context-home/…`) once a browser session is available and diff the live field list against §2 above. If the franchisor has populated it, that is L0 for the whole system handed to us, and it is also evidence for how far the incumbent's context model reaches.
2. **Write one context manifest, for one workflow, in one vertical** — the restoration supplement is the best candidate: highest adjudication density, clearest money outcome. Declare which layers it needs, where each comes from, its TTL, and its staleness behaviour. This is the artifact that proves the architecture, and it is a day's work.
3. **Run a Sapiom agent locally against stubbed capabilities** to test the exit claim in risk (a), and model a metered-capability COGS line against the pricing in plan §6 before either goes in front of an investor.
4. **Re-derive the accuracy gate for the structured verticals** around first-pass acceptance by the counterparty, and make it the headline metric where it is available.
5. **Regulatory pass per vertical before selling**, unchanged from plan §7, and now more specific: E&O and licensing for brokerage, credential handling for portal submission, children's data plus public-funds audit exposure for CWELCC, and program-compliance terms for restoration network work.

**Sources:** [CSIO standards & forms](https://csio.com/standards-forms/industry-forms) · [CSIO 2026 connectivity agenda](https://www.insurancebusinessmag.com/ca/news/breaking-news/csio-sets-next-digital-connectivity-agenda-for-canadas-pandc-broker-channel-573715.aspx) · [RESO Data Dictionary](https://www.reso.org/data-dictionary/) · [CWELCC attendance handbook](https://www.york.ca/media/116886/download?attachment=) · [BC monthly enrolment reporting](https://www2.gov.bc.ca/gov/content/family-social-supports/caring-for-young-children/childcarebc-programs/child-care-operating-funding/enrolment-reporting) · [Manage Breeze context](https://knowledge.hubspot.com/ai/manage-breeze-context) · [Knowledge vaults](https://knowledge.hubspot.com/ai/manage-breeze-context-with-knowledge-vaults) · [Sapiom](https://www.sapiom.ai/) · [agent.studio](https://www.sapiom.ai/products/studio/)
