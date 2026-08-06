# XYZ — Master Plan
**Version 4.0 · August 2026 · For the founding team** *(a 2-page investor memo derives from this: [INVESTOR-MEMO.md](INVESTOR-MEMO.md))*

Small businesses run on software nobody has time to learn. XYZ is one assistant — reached by text, voice note, or photo — that runs a business's daily operations: it **connects to the systems the business already uses** (HubSpot, QuickBooks, Square, Jobber), **builds the small custom tools those systems don't cover**, and **automates the routine workflows across all of it**, with the owner approving anything that matters. It is sold as a package per type of business, and priced against the hours it frees.

---

## 1. The problem, as it actually happened last week

Our CodeNinjas franchise is being moved onto a HubSpot-based scheduling system by the franchisor. In the owners' group chat, mid-rollout, one owner wrote: *"its getting harder and more complicated..thats everyones concern right now in the meeting...anyone of u guys r expert with hubspot now??"* One of our own partners volunteered her evening to learn it.

That is the problem. Not missing software — small businesses already have accounting, payroll, POS, booking, a CRM, spreadsheets, and WhatsApp groups. The problem is that every one of those systems assumes someone has time to learn it, configure it, and keep operating it. The owner becomes the unpaid systems administrator, and the staff face a new login every quarter. When we surveyed what actually eats an owner's week, it is this: answering status questions, chasing follow-ups, re-entering the same data into two systems, and reconstructing information scattered across messages, spreadsheets, and memory.

The existing answer from the software industry is another app. Ours is the opposite: fewer interfaces, not more.

## 2. What we sell

One sentence: **data consolidation + intelligence + tools + agents that take action — through one interface.**

In practice, three layers, and the customer never thinks about which one they are touching:

**Connect.** XYZ plugs into the systems the business already runs — via their APIs and, increasingly, their official MCP connectors (HubSpot operates a marketplace of exactly these today). The assistant can read from and act in those systems. Nobody re-platforms, and nobody exports their life into a new tool.

**Fill the gaps.** Every business has needs its big systems don't cover — the café's waste tracker, the plumber's filter-usage-by-job, the dojo's belt-progress board. XYZ builds these as small tools assembled from our own reviewed components (never freestyle generated code — that is how AI apps leak data), connected to the same shared picture of the business.

**Automate.** The routine workflows that span those systems become automations with a human at every decision that matters. The assistant starts by *suggesting* ("It's Tuesday — usual oat-milk order is 6 cartons. Send it?"), earns *autopilot* per workflow only after weeks of clean approvals, and never acts outside its allowlisted, logged action set.

What the staff experience: they message one assistant. *"2 crates tomatoes, 40"* logs inventory. A photo of a delivery slip files it. *"Who's on tomorrow?"* answers from the schedule. Nobody attends HubSpot training.

### Three concrete flows

**A mortgage broker** (structured vertical): uploads a client profile. The agent checks it against every lender's current criteria, presents the eligible options *and what would need to change* to qualify for the better ones. The broker picks. The agent fills the application forms. The broker reviews and taps approve. The agent submits and tracks. Hours per file drop from several to under one; the broker made every judgment call.

**Our own dojo** (franchise): a trial class is booked in the franchisor's HubSpot. The agent already knows the follow-up SOP — day-1 thanks, day-3 photos of what the child built, day-5 enrollment offer — and executes it, writing every touch back to HubSpot. The manager sees it happen in the same chat where he'd have been asking "did anyone follow up with the Tuesday trial?"

**A café** (gap tool + automation): a stock tool XYZ built tracks oat milk. The reorder suggestion arrives Tuesday morning; one tap sends the supplier order. Later, no tap needed — that workflow earned autopilot.

## 3. Integrate, don't compete

Salons run Vagaro or Boulevard. Cafés run Toast or Square. Trades run Jobber or Housecall Pro. Daycares run Brightwheel. Those products took large engineering teams a decade to build, they hold the data, and the businesses are not leaving them. **We do not compete with any of them. We operate them for the customer.** They are rails; the assistant is the operator; our own tools exist only for the space between the rails.

So who do we actually compete with?

- **The status quo** — the owner's evenings, the whiteboard, the group chat where things get lost. This is the real incumbent in every deal.
- **DIY automation** (Zapier-class) — powerful, but it makes the owner the programmer. Our customer's defining trait is having no time to become one.
- **The incumbents' own AI** (HubSpot's Breeze agents, and equivalents to come) — real, but each is locked to its own silo. A business's day crosses five systems; single-silo assistants can't run a day.
- **Single-workflow vertical agents** (Lassie in dental billing — $10M ARR in two years; Probook in home-services dispatch) — excellent, and they validate the model. Each automates one deep workflow. We run the connective layer across systems and workflows, and we build the long-tail tools they never will.

The trap we are explicitly avoiding: rebuilding the systems of record. Every "all-in-one SMB OS" that tried has spent years reaching feature parity with products the customer already trusted. Riding their APIs, we ship value in weeks and their improvements make us better.

## 4. Who first, and why this order

**Franchises first.** A franchise is a small business whose operating manual is already written and contractually enforced — the context an AI needs, pre-documented and identical across hundreds of locations. We own a CodeNinjas franchise (~800 locations in the system). We have already built the prototype: **DojoOS**, ~17,000 lines running against our own dojo's real stack — franchise CRM, billing, Google and Meta ads — with the SOPs, 51 months of KPIs, and 1,450 student records loaded, built when our center director resigned and we decided a $65/month system beat a $65K/year replacement. Customer #0 is us. Cohort #1 is franchisee peers who are, this week, asking the group chat for a HubSpot expert. Then the franchisor. Then the next franchise system.

**Structured verticals second.** Mortgage brokers, insurance brokers, bookkeeping practices: everyone in the vertical uses the same few systems, files the same forms with the same counterparties, and bills by the hour — so hours freed convert to dollars in the buyer's own arithmetic, and one vertical's package sells to the next firm nearly unchanged. (Each carries regulatory homework — licensing, client-data rules — which we clear per vertical before selling into it.)

**The unstructured long tail last.** The café and the dry cleaner are real customers, but every sale is a fresh explanation and every business is different. They get served by the same platform later, through the gap-tools layer, once the packaged verticals fund it.

One shared platform underneath; a package per vertical on top: the vertical's connectors, its workflow templates, its role-specific agents, and its vocabulary. Jason's generalizability objection — "the oat-milk problem is nothing like insurance billing" — is correct, and this is the answer: nothing generalizes at the workflow level; the *platform* generalizes, the packaging doesn't pretend to.

## 5. Why us

Not the architecture — this: **we run a small business, we use these tools, and we already built the thing once.** We lived the HubSpot rollout from the receiving end. We processed the enrollment follow-ups by hand. When our director quit, we built DojoOS instead of hiring, and learned exactly which recommendations owners approve, which they override, and what they refuse to hand to software at all. The founders of the best company in the adjacent space (Probook, $40M from Sequoia and a16z) lead with "our team came up in the trades." Ours is: we came up running one of these businesses.

## 6. Business model

**A suite per vertical, priced against hours freed — never credits, never per-seat.** A broker package that saves ten hours a week is priced against what those hours bill for, not against a software line item. Inside a package: the connected assistant, the vertical's workflow automations, unlimited staff (people are free — seats are how incumbents punish growth), and the gap tools. Where a vertical's norms allow it, payment flows can carry a pass-through admin fee; where customers would resent it, we don't. Exact price points get set in the first pilot with real invoices — we will not publish numbers we haven't charged.

Costs are engineered, not hoped: the assistant's actions are templated and allowlisted rather than open-ended agent loops (the failure mode that made 11x's AI SDRs collapse on 70–80% churn), which keeps per-customer AI cost bounded and predictable.

**On lock-in:** the business's data and its accumulated operating context are exportable, always. It's their business know-how. We keep customers with freshness and polish, not hostages — the moat in this market, as a friend put it while tearing our last draft apart, is *relationships, customers, taste, and execution speed.* Technology moats got thin for everyone; ours is that the context deepens weekly, the workflows are tuned to each business, and switching means re-teaching someone else a year of learned judgment they can take with them but nobody else can yet use.

## 7. Proof we owe, and real risks

**Prove first (own dojo + one broker pilot):** a workflow runs at ≥95% clean-approval rate before it ships to a second customer; measured hours freed per week per business; the cost to replicate a package into the second business, then the second vertical. The first two verticals are chosen; the pilot infrastructure (DojoOS) exists; the scrappy version of everything above can run on current no-code rails plus our agent layer — we validate with customers before we harden the platform.

**Risks, honestly:** incumbents extend their own AI beyond their silo (HubSpot is closest — we stay ahead by being cross-system and by living in the verticals' whole stack, not one vendor's); API and platform dependence (terms, rate limits, partner programs — we build on official APIs and marketplaces, and the same marketplaces are a distribution channel); the exception problem — the 5% of cases where standard workflow is wrong is where trust dies, so the agent's core skill is *knowing when to stop and ask*, and every vertical package ships with its escalation boundaries defined before its automations; and vertical regulatory load (children's data in childcare, KYC in brokerage) cleared per vertical, before selling, not after.

## 8. Where this goes

Dojo → CodeNinjas franchisees → franchisor → second franchise system, in parallel with the first structured vertical through warm broker networks, then the succession channel: an acquaintance maintains a database of small businesses changing hands from retiring owners — the single best moment to re-tool a business is the week someone new takes it over. Each vertical package compounds the platform; each business deepens its own context; the destination is the operations layer for Main Street — every system a small business already uses, run through one assistant that knows the business.
