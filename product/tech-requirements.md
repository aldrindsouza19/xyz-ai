# Technical requirements

**v0.1 · 2026-08-11 · Living document — updated every QA session**
> ✅ **Conforms to MASTER-PLAN v6.0** and [DESIGN-BRIEF](../DESIGN-BRIEF.md) v1.3. Written as CTO/tech lead. What must be true of the system, independent of what the screens look like.
>
> **Sync rule:** these three documents move together — [tech](tech-requirements.md) · [product & UX](product-requirements.md) · [interview guide](interview-guide.md). Every requirement carries an ID and a source. If one changes, check the other two in the same edit.

**Source key:** `M1.1` = Module 1 item 1 (case state) · `QA` = founder QA session · `FIELD-01` = interview 01, the financial planning firm

---

## A. Identity and the entity model

> **The layered identity problem, stated once.** There are three levels and conflating any two of them causes the "wrong client" critical miss. **Entity** = the client, centre or property that persists over years. **Case** = one unit of work with one adjudicated outcome. **Artefact** = a document. An entity has many identifiers, many cases, and many artefacts; a case has one entity and many requirements pointing at artefacts.

| ID | Requirement | Source |
|---|---|---|
| **T-01** | Entity registry is a separate table from cases. One entity → many cases over time (the founder's client applies for life *and* critical illness; a centre submits twelve times a year) | M1.1, QA |
| **T-02** | An entity carries **many typed external identifiers** — email, phone, policy number, ministry/practice number, counterparty account ref — each with `source`, `confidence`, `verified_at`. Many-to-one, and none of them is *the* identity | QA |
| **T-03** | **Internal IDs are opaque.** No meaning encoded in the identifier — not the product, not the path, not the year. State lives in fields. Encoded IDs always break when the process changes | QA |
| **T-04** | **One case = one adjudication event.** If the counterparty renders a separate verdict, it is a separate case. Related cases link through typed relationships (`parent_of`, `supersedes`, `related_to`) — a restoration supplement is a child case, not a state | QA |
| **T-05** | **Artefacts attach to the entity; case requirements *reference* them.** One medical satisfies both the life and the critical-illness case. Collect once, satisfy many | QA, FIELD-01 |
| **T-06** | The counterparty's reference is **null at creation** and attached when it arrives. That attachment is itself an entity-resolution event and is logged | QA |
| **T-07** | Every outbound message carries the case reference, so replies self-identify. This is what makes resolution work in practice rather than in theory | QA |

## B. The case record

| ID | Requirement | Source |
|---|---|---|
| **T-08** | Every field the agent may act on is **typed and enum-constrained, enforced at write**. `status` is one of a declared set; a write of `"kind of received"` fails at the boundary | M1.1 |
| **T-09** | **Model output lands in a `proposal` object and never writes case fields directly.** A deterministic commit step applies it after its own checks. Propose and commit are different operations with different permissions | M1.1 |
| **T-10** | Any status in the *waiting* family requires `waiting_on` + `since` + `due_by`. **Schema-enforced, not convention** — a waiting state without a clock is the most common silent failure | M1.1 |
| **T-11** | A **scheduled sweeper** raises anything past `due_by`. Timers are deterministic and never model-driven | M1.1, QA |
| **T-12** | Every decision records the **AOP id + version** and the **mode** it executed under, so any single case is auditable years later | M1.1 |
| **T-13** | **Archetype is a field on the case**, assigned at or near creation from procedural attributes. It selects the context slice and defines comparability | QA |

## C. Autonomy — where the ladder actually lives

> **The ladder is not a case field.** Graduation is a statement about a *path across many cases*, so it cannot live on any one of them. But an individual case must be auditable, so it must record what it ran under. You need both.

| ID | Requirement | Source |
|---|---|---|
| **T-14** | Autonomy mode is a **policy record keyed `(tenant, block, path)`**, holding current mode plus the rolling statistics that drive graduation | QA |
| **T-15** | **Mode is per step/path, not per case.** One case may be autopilot on document chasing and suggest-only on submission, simultaneously | QA |
| **T-16** | The case records, per decision, the mode in force at that moment — the audit trail, distinct from the policy | QA |
| **T-17** | A critical miss (wrong submit, wrong client, money error) **resets the policy record for that path**, retroactively, and demotes every case currently running on it | QA |

## D. Overrides and self-improvement

> **This is why typed fields matter, and it is the whole learning loop.** If the record were prose you could not compute *"the agent proposed X, the human committed Y, and they differ in this specific field."* You would need a model to read two paragraphs and guess whether they disagreed — an opinion, not a signal. Typed fields make an override a **diff**, and a diff is countable, clusterable and reviewable.

| ID | Requirement | Source |
|---|---|---|
| **T-18** | Overrides are stored as **typed diffs**: field, proposed value, committed value, actor, timestamp, reason code. Machine-clusterable by construction | QA |
| **T-19** | The loop is: typed override → cluster by (field × archetype × path) → candidate package change → **human review** → new AOP version. **No step of this is automatic** | QA |
| **T-20** | Self-improvement is **never model training.** Firm-private corrections stay in that tenant's boundary and are applied as context. Only human-reviewed, anonymised structural patterns reach the shared package | `policy.no_cross_customer_training` |

## E. AOP change control

> **The operational half of upstream rule-change detection.** Three different things cause an AOP to be wrong, and only one of them is the counterparty's fault.

| ID | Requirement | Source |
|---|---|---|
| **T-21** | **Customers cannot edit an AOP directly.** AOPs are version-pinned, eval-gated and shared across the package; customer editing produces forty divergent AOPs with no eval, which is the project-like trap | QA |
| **T-22** | Customers must be able to do three things instead: **flag** a step as wrong or missing from the case where they hit it (one click, case captured as evidence); **override** in the moment so they are never blocked; and register a **bounded firm-private rule** (e.g. *"for this product always also collect X"*) from a constrained vocabulary | QA |
| **T-23** | Change path for all three causes — counterparty changed the rule / we got it wrong / this firm differs — is the same: **author a new version → policy sandbox, shadow-only → eval gate → promote.** Never a live edit | QA |
| **T-24** | Flag-to-resolution turnaround is **measured and visible to the flagger.** If influencing the AOP feels impossible, staff route around the product — which is the C2 adoption failure in its most preventable form | QA |

## E2. Write path, provenance and change control

> **The model cannot write.** It emits a `proposal` — data, not an action. Everything below sits between the proposal and the record. **A hallucination should surface as a rejected proposal, not as a bad value.**

| ID | Requirement | Source |
|---|---|---|
| **T-28** | The commit step runs five checks before any write: **type · enum · referential · state-transition · authority**. Illegal transitions are **rejected, not corrected** — a proposal moving `submitted → not_requested` fails outright | QA |
| **T-29** | Rejected proposals are **logged events and a health metric**. Rejection rate per field is monitored; a spike means the AOP and reality have drifted apart | QA |
| **T-30** | Every write records **actor (agent id + version, or human), source proposal, AOP version, mode in force, timestamp, prior value**. The case is **append-only underneath with a current-state projection on top** — auditable at any past date without losing queryability | QA |
| **T-31** | **Execution is automatic and event-driven; evolution is reviewed.** Cases advance on triggers, documents and timers with nobody pressing run. Package and AOP changes never auto-apply, because a change affects every customer in the package and one firm's idiosyncrasy must not silently rewrite the procedure for everyone | QA |
| **T-32** | **Cases are never deleted** — closed, cancelled or superseded. Deletion exists only as a separate, audited, tenant-scoped operation for data-subject requests, never as a case operation | QA |
| **T-33** | **Schema evolution is additive by default** and versioned like the AOP. Removing a field requires a deprecation window because existing cases reference it. Only XYZ changes the schema, through release — never the customer, never the agent | QA |

## E3. Graduation arithmetic

| ID | Requirement | Source |
|---|---|---|
| **T-34** | The gate is evaluated **per (archetype × path), never blended**. Worked example: 100 cases at 90% blended promotes a 78% archetype to autopilot alongside a 98% one — one in four complex cases going out wrong, unsupervised | QA |
| **T-35** | A **minimum N per archetype** is required before any rate is meaningful. N=20 at 90% is two misses and the confidence interval is enormous. Archetypes both define comparability and reveal whether we have enough of that type to say anything | QA |
| **T-36** | Promotion requires **match rate AND flag coverage on the misses**. Of the cases it got wrong, how many did it flag as uncertain? Flagged 9 of 10 is usable at suggest; flagged 0 of 10 is confidently wrong and must not promote at any rate | QA |
| **T-37** | **~50% is a design signal, not a performance signal** — the AOP is wrong or the block is misdefined. Do not tune; return to the procedure | QA |

## E4. Channels and messages

| ID | Requirement | Source |
|---|---|---|
| **T-38** | Three layers. **Firm**: which channels the firm can send from (email address, SMS number, messaging account) — a *connection* with credentials and verification. **Entity**: this client's permitted and preferred channels plus **consent state**. **Message**: what actually went out | QA, B4 |
| **T-39** | **Channel lives on the message, not the case.** A case has a thread; each message carries channel, direction, recipient and delivery status | QA |
| **T-40** | **Delivery failure re-opens the waiting state.** A bounced email or failed text must not silently stall a case — this is the waiting-forever failure in its most common form | QA |
| **T-41** | A blocked or withdrawn channel is never used, at any autonomy level | QA |

## E5. The self-improvement loop, step by step

| ID | Requirement | Source |
|---|---|---|
| **T-42** | **Overrides are captured automatically** as typed diffs when a human changes what the agent proposed. No button press required — overriding *is* the capture | QA |
| **T-43** | **Five detection signals, four of which need no human**: override · rejected proposal · counterparty rejection · stalled case · agent-emitted uncertainty. The flag button is the fifth and the weakest; **if nobody ever pressed it we would still learn.** The button contributes the *reason*, which speeds up review | QA |
| **T-44** | **The unit of learning is the cluster, not the override.** Grouped by (field × step × archetype × reason code). A candidate change requires ≥N occurrences across ≥M firms — **both numbers unset and needed before pilot** | QA |
| **T-45** | Human review classifies every cluster into exactly one of four outcomes: **package change · archetype split · firm-private rule · not-a-change**. "Not a change" is **recorded**, so the cluster stops re-raising forever | QA |
| **T-46** | A candidate change carries its evidence — the cases, the diffs, the frequency, which firms | QA |
| **T-47** | A new AOP version must pass the eval set **including regression against other archetypes** before promotion. A fix for one archetype must not break another | QA |
| **T-48** | **In-flight cases stay on their pinned AOP version.** New cases start on the new one. Only a safety fix migrates cases mid-flight — you do not change the rules under someone's feet | QA |

## E6. Uncertainty as a first-class signal

| ID | Requirement | Source |
|---|---|---|
| **T-49** | **Every proposal carries a structured uncertainty signal** — which fields it is confident about, which rest on an assumption it could not verify. Typed, not prose | QA |
| **T-50** | Two metrics, **both required**: **coverage** (of proposals that were wrong, how many were flagged uncertain) and **precision** (of proposals flagged uncertain, how many were actually wrong). Flagging everything scores 100% coverage and is useless; flagging nothing scores perfect precision and is dangerous | QA |
| **T-51** | **In autopilot, uncertain proposals route to a human regardless of mode.** Autopilot is not "act on everything" — it is **act on the confident ones, escalate the rest.** This is what makes limited autopilot workable at all | QA |

## E7. What is package-level and what is per-firm

| ID | Requirement | Source |
|---|---|---|
| **T-52** | **Schema and path are package-level and identical for every firm in a vertical.** Never per-firm, never admin-configurable. If they were per-firm we would have N schemas and N AOPs for N customers — customer 2 costs the same as customer 1 and the product argument collapses into the project trap | QA |
| **T-53** | Per-firm is a short list: system and channel connections · people and roles · which counterparties they use, **selected from a package-provided list** · bounded private rules from a constrained vocabulary | QA |

## E8. Validated against practice — additions (research 2026-08-11)

See [research/2026-08-11-agentic-patterns-validation.md](../research/2026-08-11-agentic-patterns-validation.md). The design held; three gaps were found.

| ID | Requirement | Source |
|---|---|---|
| **T-54** | **Decision-readiness gate in front of promotion.** Immediate agreement alone is not sufficient evidence: during the blind period before counterparty verdicts return, governance evidence *degrades*. Promotion requires a stated minimum of **settled** delayed verdicts for that archetype, and readiness decays with label latency. Concretely: promote only if ≥K cases on this archetype carry a returned verdict and the most recent is no older than T. **K and T unset** | Research |
| **T-55** | **Approval gates sit immediately before any external side effect, never after.** Durable runtimes achieve crash-safety by replaying history, so code before a pause can execute twice — an approval placed after a submission means a replay submits again, which is a named critical miss | Research |
| **T-56** | Every external action is **idempotent under replay**, keyed by a stable idempotency token derived from case + step + attempt | Research |
| **T-57** | The uncertainty signal must **not** be self-reported model confidence, which is poorly calibrated. Use consistency-based or semantic-entropy methods | Research |
| **T-58** | **Calibration is measured, not assumed** — expected calibration error and AUROC on the uncertainty signal, tracked over time alongside coverage and precision | Research |
| **T-59** | **Deliberate divergence, recorded as a choice:** practice makes procedural memory something the agent learns and manages itself. Ours is the AOP — authored, version-pinned, eval-gated, never self-modified. The reason is auditability on a money path. **The cost is that we adapt more slowly, and that is accepted** | Research |
| **T-60** | Evaluate **conformal prediction** for the abstention threshold. It gives a distribution-free reliability guarantee on the subset actually acted on, which in a regulated vertical is a commercial asset rather than a technical nicety | Research |

## G. The AOP — representation, enforcement, lifecycle *(Module 1 item 2)*

> **An AOP is a structured artefact that compiles, not a document that is read.** It produces three outputs: a **state machine** (deterministic control), **context slices** (what the model sees), and a **checklist schema** (what appears on the case). Written as prose it is documentation; written as a spec it governs the runtime.

### G1. Representation

| ID | Requirement | Source |
|---|---|---|
| **T-61** | The AOP is a **structured, machine-readable artefact** (YAML/JSON), never prose. It compiles to state machine + context slices + checklist schema | Research |
| **T-62** | It carries **typed steps, explicit control flow, state, checkpoints, verification rules and logging points** — the AgentSPEX shape, which is where the research has converged | Research |
| **T-63** | **Compile-time validation** rejects a bad AOP before it ships: unreachable states · missing terminal states · steps with no exit · actions referenced that are not in the allow-list · checklist items with no named supplier · transitions the state machine cannot reach | Research |
| **T-64** | **Evaluate expressing it in an existing specification** — Open Agent Spec or CNCF Serverless Workflow — before inventing a DSL. Portability and tooling versus fit; a measured comparison reports 67% less development time and **76% less modification time** for DSL-to-IR over imperative chaining, and modification time is the number that matters because AOPs change constantly | Research |
| **T-65** | **Authorable and reviewable by a domain expert who cannot write code.** A practitioner must be able to check the AOP against reality — visual or highly readable authoring, because validation by practitioners is the whole quality mechanism | Research |

### G1b. Information sources — where things come from

| ID | Requirement | Source |
|---|---|---|
| **T-77** | The AOP carries an **Information sources** section: per required item, **where it arrives** (channel or system), **in what form**, and **how it is recognised** as that item. Feeds what the agent monitors, how entity resolution reads each channel, and which channel the chase uses | QA |
| **T-78** | **The AOP cites its own sources** — which counterparty page, bulletin or practitioner conversation each rule came from. Without this, **rule-change detection has nothing to monitor**, and nobody can audit why a step exists once its author has gone | QA |

### G2. Enforcement — the finding that changes the design

| ID | Requirement | Source |
|---|---|---|
| **T-66** | **Authority is enforced at the tool gateway by a policy engine, not inside the agent and not in application code.** The gateway consults policy before invoking any tool. *"The agent does not decide what is allowed; the policy engine does. Even if the agent is tricked into attempting a prohibited action, it is blocked before it reaches the target system"* | Research |
| **T-67** | **This is what makes the allow-list a real defence against prompt injection.** If the authority check sits in code the agent's reasoning can influence, an injection walks through it. At an external gateway a fully compromised agent is still refused. **Enforcement location is the security property — not the existence of a list** | Research |
| **T-68** | Policy decisions are **deterministic, sub-millisecond, and logged with the reason**, including refusals. A refusal is a first-class event, not an error | Research |
| **T-69** | Evaluate **policy-as-code (OPA/Rego or equivalent)** as a sidecar fronting the tool gateway — the most-cited production pattern. The pattern matters more than the specific tool | Research |
| **T-70** | The **authority map is a projection of the AOP**, compiled into policy — never maintained as a separate document, or the two drift | QA |

### G3. Lifecycle — an AOP change is a deployment

| ID | Requirement | Source |
|---|---|---|
| **T-71** | AOPs are **treated as code**: versioned in source control, reviewed as a change, never edited live | Research |
| **T-72** | **Validate against the golden dataset before any live traffic sees it** — this is the gate that precedes everything else | Research |
| **T-73** | **Canary rollout with automatic rollback.** Route a new version to a small share of new cases, score in real time against the baseline, ramp only if behaviour holds, and **roll back automatically on degradation.** This inserts between our eval gate and full promotion | Research |
| **T-74** | Canary monitors **cost, latency, safety and task quality together** — *"even small policy edits can produce broad regressions"* across all four, and watching only accuracy misses three of them | Research |
| **T-75** | **Full audit trail of every evaluation decision**, retained with the version | Research |
| **T-76** | Rollback is a **first-class operation**, not a redeploy of an older commit — in-flight cases pinned to the rolled-back version must be handled explicitly | Research |

## H. Procedure extraction — how an AOP gets built and how it transfers

> **The reframe: you do not extract the procedure before shadow. Shadow *is* the extraction.** The agent proposes, the human does something, and **the difference is the firm's real procedure** — captured automatically, inside work they were doing anyway.

| ID | Requirement | Source |
|---|---|---|
| **T-79** | Three extraction sources, in descending value: **the counterparty's published rules** (most of the structure, authoritative, zero customer cost, done once by us) · **observation during shadow** (the actual sequence and timing, zero customer cost) · **the firm's written SOP** (a gap checklist only — treat as unreliable, because people do not follow their own SOPs and written ones go stale) | QA |
| **T-80** | Shadow must **record procedure evidence as a first-class output**, not only accuracy: observed sequence, observed timing, what was actually collected, what came back. Shadow is doing three jobs at once — accuracy measurement, hours baseline, and procedure extraction | QA |
| **T-81** | The firm-specific remainder splits in two. **Legitimate local variation** (which counterparties, an extra sign-off, month-end date) is captured by **selection from a bounded vocabulary**, never authoring. **Undocumented tribal knowledge** (*"we always phone Sarah"*, *"we do not submit on Fridays"*) is captured by **observation**, surfaced as a candidate firm rule, confirmed in one tap — **nobody can tell you this in an interview because they do not know they know it** | QA |
| **T-82** | **Transfer to customer 2 is versioning, not migration.** They start on the latest AOP version. What transfers: AOP structure, steps, checklist, verdict vocabulary, archetypes, exception taxonomy, golden cases as a regression set, connectors where the counterparty systems match. What does not: firm profile, private rules, local naming | QA |
| **T-83** | **A firm-private rule that independently recurs across ≥M firms is re-reviewed as a candidate package change.** This is the mechanism by which the package gets smarter instead of the firms diverging, and it is the concrete form of the still-open promotion criteria (C4) | QA |
| **T-84** | The share that transfers is **`metric.package_coverage_on_arrival`** — load-bearing, unmeasured, and not to be guessed at | QA |

## I. Onboarding — getting to shadow *(the day-zero gap)*

> **Three access levels, and shadow works at all three with decreasing fidelity. No API access is not a blocker — it is a slower ramp.**

| ID | Requirement | Source |
|---|---|---|
| **T-85** | **Level 3 — observation only.** Screen capture while the practitioner works, no integration at all. Yields sequence, systems used, fields filled, decision points, timing. **Available on day one for every customer regardless of API access** | Research |
| **T-86** | **Level 2 — read-only.** Inbox, drive, calendar. Usually obtainable where APIs are not, because **email is the universal system**. Yields real case state, triggers, documents, chase history — enough to run shadow properly | QA |
| **T-87** | **Level 1 — read/write.** Full connectors and submission. **Required only to act**, so it gates suggest and autopilot, not shadow | QA |
| **T-88** | **Which systems to connect is observed, not asked.** Level-3 capture reveals which systems are actually used and in what order; asking yields the systems they believe they use | QA |
| **T-89** | Identity at onboarding splits three ways: **people** from the firm's directory or typed in (a firm of 3–15 — a five-minute task, not a product problem) · **roles** observed from who performed which step · **clients** from whichever system holds the list, reconciled by entity resolution | QA |
| **T-90** | **Buy screen capture, do not build it.** Scribe-class tools already do desktop and browser capture with **automatic sensitive-data redaction**, hold SOC 2 Type II / HIPAA / GDPR, and expose API and MCP. Building compliant capture is months of work and is not our moat. Redaction is **mandatory, not optional** — we are capturing screens containing client health and financial data | Research |
| **T-91** | **Messaging registration has lead time and starts on day 1.** A2P 10DLC is a registration, not a setting: a Brand and then a Campaign must be approved, and carriers **block messages from unregistered 10-digit numbers**. Same class of dependency as SOC 2 — if it starts on day 30, the chase cannot send | Research |
| **T-92** | If a block requires voice, **buy it** (ElevenLabs-class, native telephony integration, sub-second latency, SOC 2/HIPAA/GDPR). **Verify Canadian data residency before assuming it** — EU residency is offered, Canadian is not evidenced, and residency is a T-35 architecture decision | Research |

## J. Access without integration — files, portals, connectors, runtime

> **We do not need visibility into the customer's machine. We need the artefacts that belong to a case.** Anything that never enters a case is by definition not part of the case. That reframe removes a security problem, an IT conversation we would lose in a firm of eight, and a whole class of product surface.

| ID | Requirement | Source |
|---|---|---|
| **T-93** | **No full-disk visibility, no folder-watching desktop agent in v1.** The case is the destination. Files arrive by **drop**, **forward**, or **connected drive** | QA |
| **T-94** | **Every case has its own email address.** Anything can be forwarded into it, from any device, from software we have never heard of. This is the universal long-tail fallback and it removes the pressure to build connectors for everything | QA |
| **T-95** | **A portal with no API needs no API.** Procedure comes from **observation**; state comes from its **notification emails and exports**; action comes from **attended automation** under the professional's credentials | QA |
| **T-96** | **Ask the counterparty before assuming there is no sanctioned path.** Partner programmes exist that nobody uses because nobody asks | QA |
| **T-97** | **Connector coverage is deliberately narrow — that is the point of one block, one vertical.** A realistic vertical needs 8–10 connectors total and 4–5 per firm. **If forty are needed, the block is too broad or we are serving too many verticals at once** | QA |
| **T-98** | Three connector tiers with different rules. **Universal** (email, calendar, file storage) — platform, built once, properly. **Vertical-standard** (the 2–3 CRMs and the counterparty systems) — package, and **built only when observed in ≥N firms**. **Long tail** — email forwarding, file drop or attended automation, **never a built connector** | QA |
| **T-99** | Evaluate unified-API aggregators for **tier-2 commodity systems only**. They do not cover counterparty portals, which is where our value sits — so **aggregator for commodity, our own connectors for the systems that define the vertical** | QA |
| **T-100** | **The AOP compiles to an intermediate representation, and a runtime backend emits from the IR.** The IR is what keeps the runtime replaceable: swapping backends becomes a second emitter rather than a rewrite. Authoring directly in a vendor's language would forfeit both the practitioner-readable spec (T-65) and the exit | QA, Research |
| **T-101** | Third-party runtime (Sapiom-class) supplies **typed step-graph execution, retries, signals, schedules, per-attempt traces, templates**. It does **not** supply the AOP, the compiler, the case model, entity resolution, archetypes, eval, canary, or the connectors for the vertical's defining systems | QA |

## H2. Capture → AOP — who does the work, and the curve that matters

| ID | Requirement | Source |
|---|---|---|
| **T-102** | **The human judges; they do not transcribe.** Corrected 2026-08-11. Pipeline: practitioner records with narration → **capture tool's AI produces structured steps, redacted** → **pulled into our authoring tool via API/MCP** → **our model drafts the AOP skeleton** (sequence, systems, fields, timing) → human supplies intent, exceptions and the definition of done → practitioner validates in the review UI. **Steps 2–4 are automated** | QA |
| **T-102b** | **What no capture tool can supply, and it is not a tooling gap.** An AOP needs a state machine with legal transitions, typed checklist items with recognition rules, exception boundaries, verdict vocabularies and allowed actions per step. **You cannot observe a legal transition, or what would have happened in a case that did not occur, or a rule that did not fire.** The specification describes a space of cases; a recording shows three points in it | QA |
| **T-103** | **Capture sessions require narration.** *"Now I'm checking whether they've been with us before, because if they have I skip the identity step."* One instruction, no cost, and it is the difference between a video and most of an AOP | QA |
| **T-104** | **AOP authoring effort per new firm must drop sharply**: firm #1 human-written from recordings (a day or two per block) · firms #2–3 human diffing against the existing AOP · firm #4+ structured capture in, model proposes the delta, human confirms in the review UI. **This curve is `metric.package_coverage_on_arrival` in disguise — if it does not fall, we have a consultancy with good tooling, not a product.** Measurable from firm two onwards, making it one of the earliest honest signals available | QA |
| **T-105** | **Capture shows only the happy path.** Three recordings of successful cases reveal nothing about failure, and exception handling is most of the value. **Sequence: capture → AOP v0 skeleton → shadow → AOP v1 with exceptions.** Capture bootstraps; shadow is the extraction engine, because it sees the cases that go wrong | QA |

## K. Surfaces, shadow mechanics, and cross-tool aggregation

### K1. Three surfaces, one product

| ID | Requirement | Source |
|---|---|---|
| **T-106** | **Web app** — case list, case detail, approvals, Improvements view. **This is the product.** No install | QA |
| **T-107** | **Server-side connectors** — email, calendar, drive, CRM. Nothing on the customer's machine | QA |
| **T-108** | **Browser extension**, doing three jobs on one install: **observe** portal work during shadow (portal visibility with no API) · **assist and act** later (attended automation) · **heads-up display** showing case state in a side panel *while they are inside the counterparty's site* | QA |
| **T-109** | **No desktop app in v1.** Highest install friction, and local files are already covered by drop / forward-to-case-address / connected drive (T-93, T-94) | QA |

### K2. Shadow mechanics — reveal after, never before

| ID | Requirement | Source |
|---|---|---|
| **T-110** | **Reveal-after-action.** The human completes the step, *then* sees what the agent would have done and whether it matched. Blind shadow gives a clean signal but no value; showing the proposal first gives value but contaminates the measurement through anchoring. **Reveal-after gets both** | QA |
| **T-111** | **Shadow manufactures trust, it does not only measure it.** By the time suggest mode is offered, the operator has watched the agent be right hundreds of times. This is a product mechanism, not a side effect, and it should be designed for | QA |
| **T-112** | **Weekly digest is the graduation conversation.** *"34 cases, matched on 31; of the 3 misses we flagged 2 as uncertain; here is where we differ from you most often."* Delivered as a product surface rather than a sales call | QA |

### K3. Cross-tool aggregation — the case is the join key

> **We do not merge procedures from several tools. We observe one process that happens to touch several tools.**

| ID | Requirement | Source |
|---|---|---|
| **T-113** | **Everything becomes an event on a case timeline** — inbound email, portal notification, dropped document, browser form submission, note. Different sources, one ordered timeline | QA |
| **T-114** | **Every event carries case id, timestamp, actor and source.** Without the case id nothing can be reconstructed — which is precisely why entity resolution is load-bearing rather than a nicety: it is what puts each event on the right timeline | QA |
| **T-115** | **Timeline reconstruction across ~30 cases yields the AOP skeleton**: the common path is the procedure, the variations are the archetypes, the deviations are the exceptions. This is process mining applied per case | QA |

## L. Action space and authority *(Module 1 items 3 & 4)*

> **The action space is the vocabulary — every verb the agent can possibly utter. The authority map is the grammar — which verbs are permitted here, now, by this speaker.**
>
> **The test:** can we answer *"what is the worst thing this system can do to a customer today?"* with a **finite list**? If the answer is "it depends on the prompt", there is no action space — only a model with tools attached.

### L1. Designing the action space

| ID | Requirement | Source |
|---|---|---|
| **T-116** | Every action declares **typed parameters · side-effect class** (`read` / `internal-write` / `external-write` / `money`) **· reversibility** (reversible / correctable / irreversible) **· blast radius** (one case / one client / many clients / the firm) **· idempotency key** for anything non-read | QA |
| **T-117** | **Actions are named for intent, not mechanism.** `request_document(item, channel)`, not `update_case(fields)` and not two hundred `set_field_*` calls. **If a practitioner would not name it as a thing they do, it is not an action.** This keeps the list short, auditable, and identical to the verbs in the AOP's steps — which is how the two stay in sync | QA |
| **T-118** | **Granularity has two failure modes.** Too coarse and everything passes through one uncontrollable door; too fine and the list is unusable while the agent composes its way to the same outcome anyway | QA |

### L2. The composition trap

| ID | Requirement | Source |
|---|---|---|
| **T-119** | **Two individually safe actions can compose into an unsafe one.** `read_client_document` is safe; `send_message(to, body)` is safe; **together they are exfiltration to an arbitrary recipient** — precisely what a successful injection would try to assemble | QA |
| **T-120** | **Authority is per-action-in-context, never per-action.** The policy engine sees case, step, mode **and parameters** — not just the verb | QA |
| **T-121** | **Constrain parameters, not only verbs.** `send_message` where the recipient **must already be an entity on this case**. One constraint eliminates a whole class of injection outcome, because there is nowhere for the data to go | QA |

### L3. The authority map

| ID | Requirement | Source |
|---|---|---|
| **T-122** | Three columns per step. **Allowed** — `read`/`internal-write`, low blast radius, reversible. **Must ask** — the exception taxonomy, plus anything `external-write` or `money`. **Must never** — irreversible with no correction path, or beyond the professional's own authority | QA |
| **T-123** | **Must-never is enforced by absence, not by a rule.** The action is simply not in the allow-list for that step. *"Do not do X"* is a suggestion a model can be talked out of; **not having X is a guarantee.** Prohibition by omission, never by instruction | QA |
| **T-124** | **Default for any unclassified step is must-ask. Fail closed** | QA |
| **T-125** | **The authority map is the ceiling; the mode is the current height.** Shadow proposes nothing externally; suggest turns *allowed* into *proposed*; autopilot turns *allowed* into *executed* while *must-ask* still asks. The map defines what is possible at maximum trust | QA |
| **T-126** | **The agent's authority can never exceed the authority of the person on whose behalf it acts.** If the professional cannot do it without a third party's sign-off, neither can the agent. This resolves a large class of edge cases before they are argued | QA |
| **T-127** | **Money-adjacent actions default to must-ask.** An internal write one step from money (*"mark this invoice ready to send"*) stays must-ask until delayed-verdict data justifies otherwise | QA |

## M. Harness vs substrate, and the edge-case loop

> **The substrate must be rigid. The harness must be soft.** We had been treating them as one thing, which leads to over-building the harness and under-building the substrate.

| | **Substrate** — true regardless of the work | **Harness** — encodes what the work IS |
|---|---|---|
| Contains | case, event, actor, timestamp · audit log · policy gateway · tenancy · residency · identity | AOPs · checks · prompts and context assembly · document extractors · connector quirks · exception handlers · archetype definitions |
| Changes | Almost never | **Constantly, and it should** |
| Retrofit cost | **Catastrophic** — you cannot invent a history you did not record, re-place data already in the wrong country, or buy a SOC 2 whose clock never started | Near zero |

| ID | Requirement | Source |
|---|---|---|
| **T-128** | **The harness is data, not code.** AOPs, checks, extractors and archetypes are definitions the runtime interprets, never branches in application code. **Handling a new edge case is adding a definition, not shipping a build.** This one choice is what makes "edge cases productise us" achievable rather than aspirational | Research |
| **T-129** | **Failure mode to watch for: harness built into substrate.** If a harness change requires a deploy, a migration or a schema change, work-knowledge has leaked into the rigid layer and we will be slow at exactly the thing that decides whether this works | Research |
| **T-130** | **The test: time from edge case noticed to edge case handled.** Days means the harness is soft. Weeks means it is not, and staff will begin routing around the product | Research |
| **T-131** | **Design the substrate up front; let the harness emerge.** Audit trail, residency and evidenced controls are clocks that cannot be started retroactively. The harness can be rebuilt any week | Research |

### M0. Compliance by design — one event log, three audiences

> **Founder direction, 2026-08-29: buy Vanta, and make compliance-by-design a first principle.** Both halves are required; neither works alone.

| ID | Requirement | Source |
|---|---|---|
| **T-139** | **Buy compliance automation (Vanta or equivalent); do not build it.** Same arithmetic as Scribe — a solved problem sold as a product, against a day of founder time | Founder |
| **T-140** | **It compresses the work, not the clock.** SOC 2 **Type II** attests that controls *actually operated* over an observation window — three months minimum, often six to twelve. Vanta automates evidence collection and hands the auditor a package; it is not the auditor and it does not shorten the window. **This is precisely why the rule is "start the evidence, not the audit"** | Founder |
| **T-141** | **Compliance tooling monitors controls that exist; it does not create them.** Pointed at an architecture with no audit log, loose access control and data in a US region, it faithfully reports failure — an expensive dashboard. **Vanta alone is a board of red; design alone is months of manual evidence assembly; both together is cheap, continuous and always audit-ready** | Founder |
| **T-142** | **The structural efficiency, and the reason this is a first principle: the audit trail the PRODUCT needs is the audit trail SOC 2 wants.** Inspectable decisions, actor on every write, override history, before/after state — all of it is already required because v6.0 promises every decision is inspectable. **One event log serves the customer, the product and the auditor. We do not build a separate compliance apparatus** | Founder |
| **T-143** | **Day-one controls, because retrofitting them at customer twelve is expensive:** Canadian region, SSO, least privilege, encryption in transit and at rest, no production data on laptops, vendor register | Founder |
| **T-144** | **PHIPA and PIPEDA are statutes, not certifications — there is no certificate to obtain.** Vanta's health module is HIPAA (US); Canadian health privacy is provincial. **Compliance tooling gets us SOC 2 and a privacy programme; it does not get us PHIPA**, which needs a Canadian privacy lawyer's assessment plus actual practice. Budget for both | Founder |

### M0a. The authority map — Module 1, item 3

> **Three columns, one row per step: allowed · must-ask · must-never.** The list that normally lives in a firm's culture — which a new hire absorbs over a week by watching and being corrected — written down, because **an agent cannot learn the third category by getting it wrong once.** On a claim, once is a money error.

| ID | Requirement | Source |
|---|---|---|
| **T-157** | **Must-ask is a rule; must-never is a missing capability.** The difference between telling a new hire not to open the drug cabinet and never giving them a key. **A must-ask can be approved by a tired person at 6pm; a must-never has no approval path anywhere in the system.** Must-never items are absent from the action space — not gated inside it with a confirmation dialog | Module 1.3 |
| **T-158** | **Must-ask can graduate to allowed via the autonomy ladder. Must-never never moves.** Nothing the system proves about itself unlocks column three. This asymmetry is the design | Module 1.3 |
| **T-159** | **The authority map is written before any screen exists, and the UI is its rendering.** A must-ask row implies an approve/edit/reject surface; an allowed row implies an after-the-fact reveal surface; a must-never row implies nothing. **Draw screens first and you discover what the agent may do by looking at what buttons someone drew** | Module 1.3 |
| **T-160** | **The map is per-step, not per-agent** — the same agent holds different authority at different points in one case — and it is a **projection compiled from the AOP into gateway policy**, never a customer-editable settings page | Module 1.3 |

#### The block-specific danger: our success metric has a fraud gradient

| ID | Requirement | Source |
|---|---|---|
| **T-161** | **🔴 Changing a clinical code is MUST-NEVER, and this is the highest-stakes prohibition in the product.** Our metric is dollars recovered. **If the agent can change codes, the most effective route to a paid claim is changing the code to one that gets paid — which is upcoding, which is insurance fraud.** It is not an unlucky edge case; **it is the shortest path to the goal we set**, and the system would experience it only as the strategy that works. The agent may flag that a code looks wrong and route it to the dentist. It may never change one. **Not built, not gated** | Module 1.3 |
| **T-162** | **Write-off is MUST-NEVER.** Irreversible, it is the practice's money decision rather than ours, and a system that wants a clean queue has a quiet incentive to reach for it | Module 1.3 |
| **T-163** | **The composition trap, concretely: `change a field` is safe and `resubmit` is safe; composed without a constraint on WHICH field they are "alter anything and resubmit it" — the fraud path assembled from two harmless parts.** The allow-list therefore constrains **parameters, not verbs**: `correct_field` is restricted to an enumerated set of administrative fields, with clinical fields structurally absent from the enumeration | Module 1.3 |

#### Draft map for claim rejection-and-recovery — confidence marked, holes not filled with guesses

| Step | Authority | Confidence |
|---|---|---|
| Read and parse the insurer response | Allowed | High — read-only |
| Match to patient and claim | Allowed above a confidence threshold, must-ask below | High — wrong-client is a named critical miss |
| Diagnose the rejection reason | Allowed | High — a proposal, not an action |
| Retrieve chart/document, scoped to the claim | Allowed | High — minimum necessary |
| Correct an **administrative** field | Must-ask, may graduate | **LOW — where the administrative/clinical line falls is not derivable from outside** |
| Correct a **clinical** field | **Must-never** | High |
| Resubmit to the insurer | Must-ask, permanently | High — money-affecting; v6.0 requires it |
| Ask an insurer for status | Allowed (templated enquiries) | Medium |
| Assert coverage facts to an insurer | Must-ask | Medium |
| Contact the patient | Must-ask, permanently | High — v6.0 requires it |
| Reconcile a payment | Allowed | High |
| **Write off** | **Must-never** | High |

> **T-164 — The map cannot be completed from a desk and must not be shipped as if it were.** Four inputs require a real practice: where the administrative/clinical boundary actually falls · who approves what (a coordinator approving a $40 resubmission is not the dentist approving a $3,000 write-off) · what staff already do without asking anyone, which is the honest baseline for column one · **and what has gone wrong before, because every practice has a story and that story is the must-never column written from experience.** See Q-22 to Q-26.

### M0b. Security and compliance by design — the rules for customer one

> **Founder direction, 2026-08-29: these are followed while building customer one, not retrofitted after.** Ordered by how easily they are missed, not by how important they sound. Every one is cheap now and expensive later.

**The three silent breaches — these are how small teams break residency without knowing.**

| ID | Requirement | Source |
|---|---|---|
| **T-145** | **Observability is a data path.** Error trackers, APM, session replay and analytics default to **US regions**, and a stack trace containing a patient identifier shipped to a US error tracker **is a breach** — with no alert, no log entry, and no way to discover it except by looking. Every telemetry sink is Canadian-region and PHI-scrubbed **before send**, not after. Session replay is off unless it can be proven to mask | Founder |
| **T-146** | **Model inference is a data path.** Every LLM call leaves our infrastructure. **Region, retention and training-use must be contractually established per provider before the first production call** — zero-retention or Canadian-region processing where offered. `policy.no_cross_customer_training` is a plan-level promise and it is void if the inference provider retains prompts | Founder |
| **T-147** | **Our own access to customer data is the control teams skip.** Support and debugging access to production PHI is **time-boxed, logged in the same event log as everything else, and justified**. Break-glass exists and is logged. SOC 2 will ask; more importantly a dental practice will ask, and *"our engineers can see everything"* loses the deal | Founder |

**The controls that are already built — reuse them, do not build a second set.**

| ID | Requirement | Source |
|---|---|---|
| **T-148** | **The two-store rule is our strongest PHI control, and it was designed for accuracy.** No identifier, amount, date or status reaches the model as retrieved prose — the model works on tokenised references while the authoritative store holds real values. **This means a prompt-log leak exposes `PATIENT_1` and a procedure code, not a person.** Designed for correctness, doubles as privacy. Do not weaken it for convenience | Founder |
| **T-149** | **One append-only event log serves the product, the customer and the auditor (T-142).** Never updated, never deleted. Every write carries actor (human *or* agent identity), action, timestamp, case, before/after, AOP version and model version. **An agent action is additionally attributable to the authority that permitted it** — which policy allowed this — because "the agent did it" is not an audit answer | Founder |
| **T-150** | **The allow-list is the injection defence, and injection is a live threat here.** We read insurer responses, patient documents and email — outside-controlled text — and then act on a money path. **Nothing read from a document may alter policy, authority or the action set.** Constrain parameters, not only verbs: two permitted actions composing into an impermissible one is the failure mode | Founder |

**Day-one architecture, cheap now and a re-platform later.**

| ID | Requirement | Source |
|---|---|---|
| **T-151** | **Tenant is a column in the first migration, and isolation is enforced at the database** (row-level security or equivalent), never only in application code. An ORM bug must not be able to cross tenants | Founder |
| **T-152** | **Credentials never enter a prompt or a model context.** The agent names an action; the **gateway** executes it with credentials the agent never sees. Per-tenant credential isolation, encrypted at rest. No shared admin credentials into customer systems | Founder |
| **T-153** | **Subprocessor register from the first vendor.** Every third party touching customer data, with region and data-processing agreement status. Required by Vanta, required under PHIPA, and impossible to reconstruct twelve vendors later | Founder |

**The tension nobody plans for, resolved in advance.**

| ID | Requirement | Source |
|---|---|---|
| **T-154** | **Right to erasure versus the immutable audit log — these conflict, and the conflict must be resolved in the schema, not in an incident.** Resolution: **crypto-shredding or tombstoning** — the log permanently retains that a record existed, who acted on it and when, while the content becomes unrecoverable. **Deleting log rows to satisfy a deletion request destroys the audit trail and the SOC 2 evidence with it** | Founder |
| **T-155** | **Offboarding is designed before onboarding.** What happens to a practice's data when they leave, within what window, and how it is evidenced. Contractual and technical, agreed before customer one signs | Founder |
| **T-156** | **Written incident-response plan and known breach-notification timelines before production.** PHIPA and PIPEDA impose notification obligations with deadlines. It is a SOC 2 control, it takes an afternoon, and it is worthless if written during the incident | Founder |

### M1b. The platform split — how one runtime serves every vertical

> **Founder direction, 2026-08-29: platform-level substrate and harness, with per-vertical deployment.** Right, with one split that has to be named or the platform does not happen.

| Layer | Scope | Why |
|---|---|---|
| **Substrate** | **Platform.** Built once, for N tenants and N verticals, from day one | Identical everywhere and cannot be retrofitted |
| **Harness runtime** — AOP interpreter, allow-list enforcement, state machine, context assembly, exception routing, eval replay | **Platform.** Vertical-agnostic | Nothing in it depends on what the work is |
| **Harness content** — AOPs, checks, extractors, archetypes | **Per-vertical, and it is data** | This is the only layer that knows what the work is |

| ID | Requirement | Source |
|---|---|---|
| **T-136** | **T-128 is the mechanism that makes the platform approach possible.** If the harness is code, a new harness is built per vertical and there is no platform. If it is data interpreted by a shared runtime, the runtime is built once and content is *authored* per vertical. **This is the difference between a platform company and a consultancy with good tooling** | Founder |
| **T-137** | **The rule of two: nothing enters the harness runtime until two verticals need it.** Vertical #1's quirks leaking into shared code is platform pollution, already on the risk list | Founder |
| **T-138** | **Sequencing — do not build the runtime first.** The runtime cannot be designed from zero verticals, and building the platform before vertical #1 ships is the most common way this strategy fails. **Substrate for N tenants from day one; vertical #1's harness authored as data from day one; the runtime generalised only when vertical #2 asks.** The platform is obtained without being paid for upfront | Founder |

### M1c. Harness engineering — gaps found against outside practice

> **Source:** ["Harness Engineering: How to Build AI Agents That Don't Fall Apart"](https://x.com/0xwhrrari/status/2093685107534000560), rari, found by the founder 2026-08-29. Same vocabulary we adopted. **It validates T-138** — *"harness engineering does not mean building a platform before the first task"* — **and our gateway is its job 6.** Below are the genuine gaps.

| ID | Requirement | Source |
|---|---|---|
| **T-165** | **🔴 Encode every important rule TWICE — as guidance and as a mechanical check the agent cannot bypass.** *"The guide explains the reason; the check enforces the boundary."* **Our edge-case loop stops halfway:** cluster → review → AOP change produces only *guidance*, and guidance is prose that gets ignored under pressure. **Every edge-case resolution must ship a deterministic check alongside the AOP change.** This is what makes a fixed failure permanent rather than remembered — *"the next agent does not need to remember the incident; the harness remembers for it."* **This is the mechanism that turns edge cases into product** | Harness eng. |
| **T-166** | **Second gate on the autonomy ladder: no autonomy without a sensor.** *"An agent cannot correct what it cannot observe."* Our ladder graduates on X% exact match over N comparable cases — **a measure of past agreement, not present observability.** A step can pass the statistical gate while nothing exists that would catch it failing tomorrow. **A step may not become autonomous unless a check exists that would detect its failure** | Harness eng. |
| **T-167** | **A tool design standard, which we never wrote.** We specified the allow-list thoroughly — *which* tools — and never what a good one looks like. **Every tool: clear purpose, predictable output, explicit failure state, permission boundary.** *"Bad tools force the model to guess what happened."* An insurer portal action returning an ambiguous result on failure produces a confidently wrong agent, and no amount of policy repairs it | Harness eng. |
| **T-168** | **The loop belongs to the harness — bounded retries, a budget, an escalation path.** *"The model decides how to repair the local gap; the harness decides whether another attempt is allowed."* We have no retry budget. **Concretely: how many times may a claim be resubmitted before it escalates to a human?** A claim on its fourth rejection is categorically different from one on its first, and nothing in the current design notices | Harness eng. |
| **T-169** | **A change receipt per case, distinct from the event log.** The log is a stream of what happened; the receipt is an artifact recording **how the output was produced** — AOP version, model version, context used, checks passed, humans involved. **This is what makes a model upgrade safe:** we already flagged that the model is not pinned and an upgrade is a silent behaviour change on a compliance path, and **comparing receipts before and after is how that is actually detected** | Harness eng. |
| **T-170** | **Separate brain, hands and history as an architectural invariant.** If the sandbox dies the history survives; if the model changes, tools and policy stay inspectable; a resumed task reconstructs state from artifacts and traces. **The reasoning engine must not also be the filesystem, permission system, memory store and audit log** | Harness eng. |
| **T-171** | **Bound the case contract so the agent cannot silently redefine the job.** *"Without it, the agent can complete a different job and still declare success."* **Live risk for us:** an agent that decides a claim is unrecoverable and closes it as a success has redefined the task — and it is adjacent to the write-off prohibition (T-162). Definition-of-done is frozen at case open and is not agent-writable | Harness eng. |

#### From the primary sources — what the secondary summary lost

> **Sources:** [Anthropic, *Harness design for long-running agents*](https://www.anthropic.com/engineering/harness-design-long-running-apps) · [OpenAI, *Harness engineering: leveraging Codex in an agent-first world*](https://openai.com/index/harness-engineering/) (Ryan Lopopolo, Feb 2026). Read 2026-08-29 after the founder supplied both.

| ID | Requirement | Source |
|---|---|---|
| **T-172** | **🔴 A model cannot check its own work, and the failure mode is worse than missing things.** Anthropic states plainly that **"Claude is a poor QA agent"** — agents *"confidently praise the work even when the quality is obviously mediocre"*, and their evaluator would **"identify legitimate issues, then talk itself into deciding they weren't a big deal and approve the work anyway."** **We have been assuming self-checking works** — uncertainty flags, "is this ready to submit", confidence thresholds on case matching are all the model assessing its own output. **A pre-flight check run by the agent that drafted the correction is close to worthless.** Anything load-bearing is deterministic, or evaluated by a genuinely separate agent with a separate context | Anthropic |
| **T-173** | **🔴 The edge-case loop only adds; it needs a consolidation pass and the harness needs a removal criterion.** OpenAI: *"Codex replicates patterns that already exist in the repository — even uneven or suboptimal ones. Over time, this inevitably leads to drift"* — they spent 20% of every week on cleanup, which did not scale, so they built recurring background tasks that scan for deviations and open targeted refactors. Anthropic from the other side: *"every component in a harness encodes an assumption about what the model can't do on its own, and those assumptions are worth stress testing"* — they **removed** sprint decomposition when the model improved. **Neither exists in our design. After a year the AOP is 200 accreted special cases where patch #180 contradicts patch #40, and scaffolding for a retired model still runs** | Both |
| **T-174** | **Checks carry remediation, not just rejection.** OpenAI: *"because the lints are custom, we write the error messages to inject remediation instructions into agent context."* A check returning "invalid" wastes the run; one returning *"coordination-of-benefits order is reversed; primary carrier should be X"* repairs it. **Nearly free, and it upgrades every T-165 check** | OpenAI |
| **T-175** | **Rules graduate from prose to code — a ladder for rules, mirroring the autonomy ladder.** *"When documentation falls short, we promote the rule into code."* A rule starts as AOP guidance and is promoted to a mechanical check **when guidance demonstrably fails**, rather than everything being encoded twice on day one. Refines T-165 into a sequencing rule | OpenAI |
| **T-176** | **The case contract is testable criteria agreed before work starts, not a sentence.** Anthropic's generator and evaluator negotiate a **sprint contract — 27 specific criteria for one sprint** — *"agreeing on what 'done' looked like before any code was written."* **Strengthens T-171** | Anthropic |
| **T-177** | **"Anything it can't access in-context effectively doesn't exist."** OpenAI is blunt that knowledge living in chat threads, documents and people's heads is invisible to the agent, exactly as it would be to a new hire joining three months later. **This is our extraction problem stated precisely: the billing coordinator's tribal knowledge does not exist until it is in the AOP, and no amount of model quality substitutes** | OpenAI |
| **T-178** | **Enforce invariants, not implementations — and beware over-specification.** OpenAI enforce boundaries mechanically while leaving implementation free. Anthropic warn the opposite way: *"if the planner tried to specify granular technical details upfront and got something wrong, the errors in the spec would cascade downstream."* **An over-specified AOP propagates its own errors into every case** | Both |
| **T-179** | **Price the harness, not the model call.** Anthropic's own comparison: **solo agent 20 minutes and $9; full harness 6 hours and $200** — roughly **22x** for the quality difference. **If a recovered claim is worth $40 and the harnessed attempt costs $12 of compute, that is a different business from the one currently sketched.** Cost-per-case (Module 8, item 41) must be measured against the harnessed path | Anthropic |

> ### ⛔ T-180 — What we must NOT copy: minimal blocking gates
> OpenAI run **minimal blocking merge gates** because *"corrections are cheap, and waiting is expensive."* **Correct for code, wrong for us.** A bad merge is reverted; a bad claim submission is money out the door and a compliance event. **This is the sharpest divergence between their domain and ours, and precisely the kind of rule that gets imported by accident from a persuasive post.**

#### Loops and graphs — the source that corrects our ladder

> **Source:** [Hanako, *Loops and Graphs: how to stop babysitting agents*](https://x.com/hanakoxbt/status/2091515787366306154), supplied by the founder 2026-08-29.

| ID | Requirement | Source |
|---|---|---|
| **T-181** | **🔴 The autonomy ladder gates on the wrong variable. Gate on BLAST RADIUS, not confidence.** *"Confidence is the weakest input in that decision, for a reason that is easy to miss: **it is the only one the model can influence**."* Three lanes by cost-to-undo: **reversible and contained** (internal notes, case classification, unsent drafts) may open first; **reversible but wide** requires deterministic checks plus a clean run trajectory; **hard to reverse** (resubmission, patient contact, write-off) **does not open**. *"That third row is not a threshold set very high. It is a lane that does not open — and the distinction matters because **thresholds get adjusted and closed lanes do not**."* **This is our must-never/must-ask distinction arriving independently and applied to the ladder rather than the authority map** | Loops & graphs |
| **T-182** | **Evidence order inside an open lane, fixed:** deterministic results → this run's trajectory → historical rollback rate for this node → **the model's own assessment last.** T-172 made implementable | Loops & graphs |
| **T-183** | **Third independent confirmation that self-checking fails.** *"They build the work, then bolt a review onto the end, and the review is another model asked to look at the output. **Two optimists agreeing**."* Anthropic, OpenAI and this source from three directions — **settled.** And sharper for our pre-flight checks: ***"absence of an error is not evidence of correctness."*** A claim that passes validation is not a claim that will be paid; build the ladder on validation-passing and we get *"a system that confidently repeats a mistake until the budget runs out, with a clean log the whole way"* | Loops & graphs |
| **T-184** | **🔴 Return the UNIT, not the batch.** Four claims processed, one fails; return the batch and three correct ones are rewritten — *"their next version is different, not better, because nothing was wrong with them"* — then all four need re-verification and any of the three may fail for unrelated reasons. **One failure becomes four uncertain outcomes.** *"From the outside this looks like the model failing repeatedly. **It is a return path destroying correct work**"* | Loops & graphs |
| **T-185** | **Three attempts, then escalate to the plan — this closes T-168's missing retry budget with a number and a reason.** *"If a unit fails three corrections the problem is in the plan that produced it, and **the loop cannot see the plan**."* The fourth attempt is not another try; it is a different kind of escalation | Loops & graphs |
| **T-186** | **A scope line travels with every return**, or the returned unit grows — the agent opens the case, notices two adjacent problems, fixes those too, and a one-field correction becomes a change nobody reviewed | Loops & graphs |
| **T-187** | **Two return paths, and we built only one.** The **correction edge** is short and fixes the run you are in. The **learning edge** is long: an accepted result returns a **constraint** to the splitter and fixes every run after. *"Almost everyone builds the first and skips the second. **The tell is a system that is fast and never gets smarter**."* **The design change: the learning edge lands *"not in the worker's instructions, in the brief that shapes how the work gets cut"*** — for us, archetype assignment and queue triage, not the AOP. **A recurring failure should change how we RECOGNISE a case, not only how we handle it** | Loops & graphs |
| **T-188** | **The code-node test, and the sharpest lever we have on cost-per-case.** *"If you can describe the transformation without using the words judge, decide, assess or summarize, it is code."* Matching payments to claims, deduplicating, before/after comparison — none is reasoning, each has one right answer, and *"a graph where every edge is an agent pays rent on its own wiring."* Against T-179's 22x harness cost this is the most direct control available | Loops & graphs |
| **T-189** | **Write the check before the work.** *"Without something that can fail the work while you are out of the room, you do not have a loop. You have a scheduler."* Sequences T-165 — the check is not bolted on afterwards | Loops & graphs |
| **T-190** | **Sub-agents get their own context, always.** *"Give four auditors a shared window and they converge: the first writes a finding, the rest read it, and all four reports centre on the same thing. **You paid four times for one opinion with three echoes**."* Applies whenever we run more than one check (Module 9, item 46) | Loops & graphs |
| **T-191** | **How the rejection queue is CUT is a first-class design decision we have not made.** *"Splitting by the wrong dimension wastes everything downstream... cut by blast radius and each one sees something the others cannot."* By insurer, by reason code, by dollar value, by age — the choice determines everything downstream and is currently unexamined | Loops & graphs |
| **T-192** | **The false-dependency test, to run over our own path:** *"does the next step actually read the previous step's output? If you cannot name the variable that crosses, there is no edge, and the wait is pure waste."* Several steps in the rejection path are probably serialised only by the order we wrote them | Loops & graphs |

> ### ⚖️ T-193 — A principle we deliberately violate, held consciously
> *"Put the human on one step, at the point of highest consequence and lowest reversibility. A human in the middle of a graph becomes the slowest node in it."* **Right in general, and we have three approval points — resubmission, patient contact, field correction — because ours are compliance-driven rather than efficiency-driven.** Our human is the slowest node **by design**. **If approvals become the bottleneck the answer is not to remove them but to make each take seconds — a UI problem, not a policy one.**

> **⚠️ Honest limit on the transfer.** This is written about **coding agents, whose sensors are tests** — instant, unambiguous truth. **We have no equivalent:** our real signal is an insurer's verdict weeks later, and pre-flight checks are a much weaker substitute. **"Sensors before autonomy" is therefore harder for us than for them, which makes it more important rather than less.** Adopt the principle; do not assume our sensors are as good as theirs.

### M2. The edge-case loop — cadence, owner, and the number that matters

| ID | Requirement | Source |
|---|---|---|
| **T-132** | **A weekly review with a named owner and a fixed slot.** Collection and clustering are automated; what was missing is a rhythm and a person. Top N clusters, same day each week | Research |
| **T-133** | **Turnaround from cluster to shipped is measured.** If it runs to weeks, staff route around the product and the capture — which the whole org model depends on — degrades | Research |
| **T-134a** | **The loop's output is two artefacts, not one (T-165).** A cluster is not resolved when the AOP is updated — it is resolved when the AOP change *and* the mechanical check are both shipped. **A cluster closed with guidance alone stays open** | Harness eng. |
| **T-134** | **The health metric for the entire productisation claim: open clusters versus resolved clusters, week over week.** If open is growing, the harness is falling behind the work, and it will fall behind faster with every account added. **Without this number, "edge cases productise us" is a hope rather than a mechanism** | Research |
| **T-135a** | **Automate the ends, never the middle.** Handling an edge case is three stages, and they have opposite automation rules. **Detection** — that a case went wrong — is fully automated; there is no understanding to be gained from noticing, only cost. **Diagnosis** — *why* it went wrong, what this firm does that we did not model — is **never automated, not early and not ever**; it is the entire asset. **Resolution** — authoring and shipping the change — trends to cheap because it is mechanical once diagnosed. **Automating the ends does not cost customer understanding; it buys the time to do diagnosis properly** | Founder |
| **T-135b** | **The efficiency is reinvested in depth, not banked as cost.** If clustering reduces 200 anomalies to 12 real ones, the same hours are spent going deeper on the 12 — not one-sixteenth the hours. Without this rule, "stay close to the customer" is a value statement, and value statements lose to headcount budgets | Founder |
| **T-135c** | **The correctness argument for keeping humans in diagnosis, which is stronger than the intimacy argument.** An automated loop learns from the immediate signal — did the human accept the draft — which measures **agreement, not correctness**; the counterparty's verdict is weeks away. **A loop that closes on agreement alone will converge on being consistently wrong and will look healthy the entire time.** The human in diagnosis is the only thing between us and a system that optimises itself into error | Founder |
| **T-135d** | **Scope boundary: the edge-case loop maintains the harness. It is not customer contact.** Edge cases reveal where the current AOP is wrong. They never reveal that the *block* is wrong, that a customer is about to churn, or what to build next. **The danger is not the mechanism — it is mistaking the dashboard for the relationship** | Founder |
| **T-135** | **No forward-deployed engineers — the capture is the forward deployment.** An FDE costs $150–250K loaded against customers paying hundreds to low thousands a month; the arithmetic does not work at our account size. An FDE's real job is noticing what is different about this customer, and **we instrument that rather than staffing it.** One person converts clusters into harness changes. **Caveat: this holds only if capture quality is genuinely good — so capture quality is load-bearing for the org model, not only for the product** | Research |

## F. Structure

| ID | Requirement | Source |
|---|---|---|
| **T-25** | Three-layer schema. **Platform**: case, entity, artefact, proposal, decision, policy, timer. **Package**: checklist definitions, verdict vocabularies, archetypes, AOPs. **Tenant**: firm profile, private rules. **No vertical field in a platform table** | M1.1 |
| **T-26** | Case creation is **trigger-driven**, never form-driven. Trigger types are registered per block and are part of the package | M1.1 |
| **T-27** | Unmatched inbound items land in a **resolution queue** carrying a confidence score and ranked candidate entities. This queue has a clock like any other waiting state | M1.1 |

---

## Open technical questions

- Archetype assignment: at creation from the trigger payload, or after first document? Probably creation with revision allowed.
- `due_by` per requirement: from the AOP, from the counterparty's deadline, or firm-configurable? Interview question **Q-09**.
- Reason codes on overrides: a fixed vocabulary or free text with a coded primary? Fixed is needed for clustering; free text captures the ones we did not anticipate. Likely both.
