# XYZ — Master Plan

**Version 6.0 · August 2026 · Founder redraft — confirmed and canonical**
*This version was written by the founder and supersedes v5.0 entirely. Where any other document in this repository disagrees with it, this document wins and the other document is stale. See [README](README.md) for what is current, [CHANGELOG 3.0](CHANGELOG.md) for what changed and what was dropped.*
> ✅ **CANONICAL — this document IS MASTER-PLAN v6.0.** Every other document in the repository is measured against it.


---

## Thesis

Two curves are converging. Models can now run multi-step operational work when the job is well-defined. Token costs are falling fast. Together, they make a new category viable: software that performs a defined block of work, not another system of record.

Most attempts to automate multi-step work across small-business systems stayed project-like. Process knowledge and the definition of "done" were often local to each firm, so reuse stayed low. In a specific class of business that constraint is weaker. The critical operational blocks are already documented for the category, standardized across firms, and verifiable in outcome: funding released or held, applications accepted or returned, claims approved or denied.

XYZ is built for those blocks. We take over one high-volume, high-friction path that most directly controls getting paid or staying compliant, run it end to end across the systems the business already uses, and expand only after that first block is trusted. Work starts in shadow, moves to suggestions, then limited autopilot. Anything that touches a client or money keeps human approval.

The value is labour hours returned and faster movement on the cash or compliance path. We sell a ready-made package per vertical, priced at about 20% of the average annual hours that block consumes. The remaining hard problems are reliability in real conditions, packaging, and distribution.

## The problem

Small businesses in these categories are not short of software. They are short of a coherent way to run work across the systems they already have. The pain has three forms.

**Fragmented information.** Nothing holds the full state of the business. Cancellations arrive by text, staff changes by WhatsApp, attendance or job status in one system, and billing or claims in another. In our Code Ninjas centre this showed up when head office rolled out a new platform: owners in the group chat asked who had become the HubSpot expert, because the work had become harder to see and finish. The same pattern appears in clinics, brokerages, restoration firms, and childcare centres.

**Critical path to get paid or stay compliant.** The highest-stakes work is consolidating information and submitting it to an external party that controls payment or compliance. Childcare centres submit government funding claims. Insurance and mortgage brokers file applications into carrier or lender portals. Restoration companies submit insurance claims. These processes are rules-based, verifiable, and tied to cash. When they stall, revenue stalls.

**Daily operational load.** Inbound calls, emails, messages, and documents must be turned into completed work. This is interrupt-driven, easy to drop, and grows with volume. It lands on the same few people.

These compound. Fragmentation slows both the critical path and the daily load. Hiring rarely fixes it for long. Another tool usually adds another system to operate. The least replaceable person spends evenings on necessary work that still has no single system owning it end to end.

## What we do

**XYZ takes over one high-volume, high-friction block of administrative work and runs it end to end.**

We start with a single standardized block per vertical: the hardest, most central path that controls getting paid or staying compliant.

| Vertical | The block |
|---|---|
| Childcare | CWELCC monthly funding submission |
| Insurance brokerage | Carrier application completion and document chase |
| Mortgage brokerage | Lender application completion and follow-up |
| Restoration | Insurance claim preparation and submission |

The same core package is reused across similar firms. We expand only after that block is trusted.

For that block we own the outcome. We connect to existing systems of record, execute the structured work, fill small gaps those systems leave, and run the follow-ups needed to collect required details and documents. At the centre is a single working picture of every case: what is collected, missing, submitted, returned, and next. Over time this becomes a coherent operational view of the business.

Once the critical block works, the same approach extends to high-volume inbound requests that currently land on the manager — a membership cancellation, for example: take the request, collect missing information, complete the structured work. Same progression and approval rules.

The agent starts with static context from shared external procedures and the firm's live systems. Firm-specific corrections can be retained over time and stay inside that customer's boundary. **Customer data is never used to train models or improve another customer's agent.** Only human-reviewed, anonymised structural patterns strengthen the shared package.

New work starts in **shadow**, then **suggestions**, then limited **autopilot** for that block only. Client or money actions keep permanent human approval. Every decision is inspectable.

Primary interface: a simple web app. Where useful, the system also works inside tools the business already uses.

Value: labour hours returned and faster movement on the cash and compliance path. Sold as a ready-made package per vertical.

## Why this works

Automating multi-step work across small-business systems of record usually stayed project-like. When the process and "done correctly" had to be extracted from each firm, every new customer needed heavy configuration. Reuse stayed low.

The blocks we target improve the odds. Core process and standard of correctness are already defined for the category. That removes much of the discovery cost that blocked leverage. Edge cases remain, but the foundation can be shared across firms instead of rebuilt each time.

What changed is practical. Models handle longer tool sequences. Context management is good enough that an agent can keep a usable picture of a case across days and systems instead of losing the thread. Almost no one packaged this as standardized products for the exact SMB critical paths that control cash and compliance. **The capability and packaging gap arrived together.**

Reliability is still not free. Multi-day follow-ups, state across email, portals, spreadsheets and CRMs, and partial information remain hard. Context techniques make this manageable, not solved. Three requirements are non-negotiable:

- **Specialization.** A general agent will not be reliable; the system must be built around the vertical's concrete process.
- **Consumer-grade experience.** If it feels like enterprise software, adoption fails.
- **Explicit, inspectable process.** Clear steps, visible state, recorded decisions, approval gates.

When those hold, encoding the process does not have to be repeated in full for every new customer. That is the condition for a product instead of a series of projects.

## Who we serve

We only serve businesses where the critical block is standardized in the category and the outcome is verifiable.

**Initial verticals (Canada first):**

- **Clinics and dental practices** — billing, claims, related admin submissions
- **Childcare centres** — CWELCC monthly funding submissions
- **Insurance brokerages** — carrier application completion and document chase
- **Mortgage brokerages** — lender application completion and follow-up
- **Restoration companies** — insurance claim preparation and submission

Sequencing is empirical: start where we can get closest to the real work fastest. Franchises, including our Code Ninjas centre, are a practical entry point because rules are written and the peer network is accessible. We do not start with businesses where the core process lives mainly in the owner's head and no external standard defines correct completion.

## Competitive landscape

We do not replace systems of record. We operate across them. **That is necessary positioning, not differentiation.**

Vertical agentic players already exist, mostly at different altitudes or on different central blocks:

- **Pace** — insurance operations for large carriers and enterprise brokers
- **Strala** — AI-native claims for carriers, captives, MGAs
- **Anterior** — prior authorization for health plans
- **Tali** — Canadian clinical documentation and EMR-adjacent workflow
- **Lassie** — high-volume dental admin labour
- **Probook** — dispatch in the trades
- **Focal** — Canadian financial advisors, meeting and CRM, strong compliance posture
- **TaxGPT** — specialized tax and professional agents in Canada

These validate the category.

The exact packages we are building for Canadian SMBs — the full multi-day critical path to a verifiable external outcome — are not clearly defined today. Adjacent tools can expand; enterprise platforms can move downmarket. That is a real risk, not a reason to delay.

Other pressures: platform assistants only run inside their own product; DIY agent builders leave the customer as integrator; Canadian healthcare and financial advice already demand strong compliance posture; onboarding and exception handling will decide SMB deals.

The real incumbent is the status quo: the owner or scarce admin absorbing the work, and a preference for a controllable mess over a system that must be trusted with cash or compliance. **A product that adds software without removing labour loses.** The durable position is to take a defined block off their plate and return measurable hours and faster movement on the cash and compliance path.

## How we make money

Ready-made package per vertical for the defined critical block.

**Pricing.** Standardized package price, set at about **20% of the average annual hours saved** for that block in the vertical, at a realistic labour rate for the role that does the work today. Package price, not a custom ROI deal per business. Pilots establish the average; that sets the price for the package.

No per-seat. No per-credit or per-action.

**Included.** Assistant for the block, core automations, working picture of cases, unlimited staff access, and small tools that fill gaps in systems of record.

**Cost discipline.** Allowed actions are defined in advance — what the agent can read, send, update and submit, and when it must escalate. The agent stays inside that list. Predictable cost per case makes a fixed package price viable; unbounded agents destroy margin. It is also a trust boundary.

**Lock-in.** Customer data and firm-specific learning remain exportable. We keep customers by being worth keeping.

**Expansion.** Additional blocks only after the first is trusted. Cross-sell is earned.

## What we must prove

- The second customer in a vertical costs a fraction of the first.
- Average hours saved on the chosen block is real enough to support the 20% package price.
- Shadow → suggest → autopilot reaches trust on cash- and compliance-critical work.
- Staff adopt the product without heavy training.
- The specific Canadian SMB packages remain sufficiently open after the interview and product checks.
- Onboarding is short enough for SMB buyers, with no forward-deployed army.
- Exception handling is clear when the agent is wrong.
