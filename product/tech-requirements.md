# Technical requirements

**v0.1 · 2026-08-11 · Living document — updated every QA session**
> ✅ **Conforms to MASTER-PLAN v6.0** and [DESIGN-BRIEF](../DESIGN-BRIEF.md) v1.3. Written as CTO/tech lead. What must be true of the system, independent of what the screens look like.
>
> **Sync rule:** these three documents move together — [tech](tech-requirements.md) · [product & UX](product-requirements.md) · [interview guide](interview-guide.md). Every requirement carries an ID and a source. If one changes, check the other two in the same edit.

**Source key:** `M1.1` = Module 1 item 1 (case state) · `QA` = founder QA session · `RAF` = interview 01, Rise Above Finance

---

## A. Identity and the entity model

> **The layered identity problem, stated once.** There are three levels and conflating any two of them causes the "wrong client" critical miss. **Entity** = the client, centre or property that persists over years. **Case** = one unit of work with one adjudicated outcome. **Artefact** = a document. An entity has many identifiers, many cases, and many artefacts; a case has one entity and many requirements pointing at artefacts.

| ID | Requirement | Source |
|---|---|---|
| **T-01** | Entity registry is a separate table from cases. One entity → many cases over time (Ivan's client applies for life *and* critical illness; a centre submits twelve times a year) | M1.1, QA |
| **T-02** | An entity carries **many typed external identifiers** — email, phone, policy number, ministry/practice number, counterparty account ref — each with `source`, `confidence`, `verified_at`. Many-to-one, and none of them is *the* identity | QA |
| **T-03** | **Internal IDs are opaque.** No meaning encoded in the identifier — not the product, not the path, not the year. State lives in fields. Encoded IDs always break when the process changes | QA |
| **T-04** | **One case = one adjudication event.** If the counterparty renders a separate verdict, it is a separate case. Related cases link through typed relationships (`parent_of`, `supersedes`, `related_to`) — a restoration supplement is a child case, not a state | QA |
| **T-05** | **Artefacts attach to the entity; case requirements *reference* them.** One medical satisfies both the life and the critical-illness case. Collect once, satisfy many | QA, RAF |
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
