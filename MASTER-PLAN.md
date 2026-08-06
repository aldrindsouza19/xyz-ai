# XYZ — Master Plan
**Version 4.1 · August 2026 · For the founding team** *(a 2-page investor memo derives from this: [INVESTOR-MEMO.md](INVESTOR-MEMO.md))*
*4.1 rebuilds §3 on the competitive reality found by the cold-read panel and corrects three checkable errors. See [FEEDBACK-LOG F5](FEEDBACK-LOG.md) and [CHANGELOG 1.4](CHANGELOG.md). Five items remain the founder's: [OPEN-DECISIONS D6–D10](OPEN-DECISIONS.md).*

Small businesses run on software nobody has time to learn. XYZ is one assistant — reached by text, voice note, or photo — that runs a business's daily operations: it **connects to the systems the business already uses** (HubSpot, QuickBooks, Square, Jobber), **builds the small custom tools those systems don't cover**, and **automates the routine workflows across all of it**, with the owner approving anything that matters. It is sold as a package per type of business, and priced against the hours it frees.

---

## 1. The problem, as it actually happened last week

Our CodeNinjas franchise is being moved onto a HubSpot-based scheduling system by the franchisor. In the owners' group chat, mid-rollout, one owner wrote: *"its getting harder and more complicated..thats everyones concern right now in the meeting...anyone of u guys r expert with hubspot now??"* One of our own partners volunteered her evening to learn it.

That is the problem. Not missing software — small businesses already have accounting, payroll, POS, booking, a CRM, spreadsheets, and WhatsApp groups. The problem is that every one of those systems assumes someone has time to learn it, configure it, and keep operating it. The owner becomes the unpaid systems administrator, and the staff face a new login every quarter. When we surveyed what actually eats an owner's week, it is this: answering status questions, chasing follow-ups, re-entering the same data into two systems, and reconstructing information scattered across messages, spreadsheets, and memory.

The existing answer from the software industry is another app. Ours is the opposite: fewer interfaces, not more.

## 2. What we sell

**Staff text one assistant instead of learning five systems.** Underneath it are three layers, and the customer never thinks about which one they are touching:

**Connect.** XYZ plugs into the systems the business already runs — via their APIs and, increasingly, their official MCP connectors (HubSpot operates a marketplace of exactly these today). The assistant can read from and act in those systems. Nobody re-platforms, and nobody exports their life into a new tool.

**Fill the gaps.** Every business has needs its big systems don't cover — the café's waste tracker, the plumber's filter-usage-by-job, the dojo's belt-progress board. XYZ builds these as small tools assembled from our own reviewed components rather than freestyle generated code, so that when a flaw is found, one fix ships to every customer at once. They connect to the same shared picture of the business.

**Automate.** The routine workflows that span those systems become automations with a human at every decision that matters. Nothing starts by acting. A workflow first runs in **shadow**: the assistant decides, we log what it *would* have done, the staff work exactly as before, and nothing external happens. Only when its shadow decisions match the humans' does it start *suggesting* ("It's Tuesday — usual oat-milk order is 6 cartons. Send it?"), and only after a run of clean approvals does it earn *autopilot* for that one workflow. It never acts outside its allowlisted, logged action set, and anything that touches a customer or money keeps the tap regardless of how much it has earned.

What the staff experience: they message one assistant. *"2 crates tomatoes, $40"* logs inventory. A photo of a delivery slip files it. *"Who's on tomorrow?"* answers from the schedule. Nobody attends HubSpot training.

### Three flows — one built, two designed

**Our own dojo** (franchise, built): a trial class is booked in the franchisor's HubSpot. The agent already knows the follow-up SOP — day-1 thanks, day-3 photos of what the child built, day-5 enrollment offer — and executes it, writing every touch back to HubSpot. The manager sees it happen in the same chat where he'd have been asking "did anyone follow up with the Tuesday trial?"

**A café** (gap tool + automation, designed): a stock tool XYZ built tracks oat milk. The reorder suggestion arrives Tuesday morning; one tap sends the supplier order. Later, no tap needed, because that workflow earned autopilot.

**A mortgage broker** (structured vertical, **target flow, unvalidated**): the broker uploads a client profile. The agent would check it against every lender's current criteria, present the eligible options *and what would need to change* to qualify for the better ones, fill the application forms, and submit and track after the broker approves. Two honest notes, because this is the flow that sells the idea and the one least supported by §3. Lender criteria are not an API: they arrive as weekly rate sheets, guideline PDFs and broker-channel bulletins, so maintaining that criteria set is either our hardest moat or our largest hidden cost, and we will know which after the pilot. And lender submission portals do not expose third-party writes to broker software, so submission means assisted portal automation under the licensed broker's own credentials, with the broker as submitting party of record. That is a different risk category from riding official APIs, and it is cleared before we sell, not after.

## 3. Integrate, don't compete — and what that costs us

Salons run Vagaro or Boulevard. Cafés run Toast or Square. Trades run Jobber, Housecall Pro or ServiceTitan. Daycares run Brightwheel. Those products took large engineering teams a decade to build, they hold the data, and the businesses are not leaving them. **We do not compete with any of them. We operate them for the customer.** They are rails; the assistant is the operator; our own tools exist only for the space between the rails.

That is the position, and an owner recognises it immediately: nobody is asking her to leave the system that holds eight years of customer history. Three things about it are uncomfortable, and we would rather state them than have a reader find them.

**The rails decide who is allowed to operate them.** "Through their APIs" is not one door, it is seven different doors with seven different gatekeepers, and roughly two or three are open self-serve. This is desk research against published developer docs, not applications we have filed:

| Platform | Third-party write access | Gate | Our status |
|---|---|---|---|
| HubSpot | Yes | App install needs Super Admin or App Marketplace Access; re-consent on new scopes. **In a franchisor-run portal, that permission is corporate's.** | Untested — this week |
| QuickBooks | Yes | Production keys require Intuit legal, technical and security assessment incl. third-party scan | Not applied |
| Jobber | Yes | Draft apps cut off at **5 paying accounts**; past that, marketplace review | Not applied |
| Square | Yes | Self-serve; 30-day tokens, renewal recommended weekly | Not applied |
| Toast | Yes | Partner application + certification; scoped to shared customers; history of revenue-share terms | Not applied |
| Vagaro | Per-merchant | Business must request it, 5–7 day wait, $10/mo, **and must use Vagaro card processing** | Blocked for merchants on other processors |
| Boulevard | Premier/Enterprise tier only | Base-plan single-location salons have no API | Not enterable at the low end |
| Brightwheel | No public program | Bespoke partnerships only | **Not enterable. Daycare is off the list until this changes.** |

What we do when a platform says no: the business's own systems are still ours to work with (its QuickBooks, its Google and Meta ad accounts, its messaging, its files), and the gap tools we build are unconditionally ours. A closed platform costs us that platform's data, not the customer.

**The incumbents already shipped their assistants.** Square's Managerbot sits in Square Dashboard, drafts schedules, flags stock shortages, and by Square's own description proposes an action, waits for the seller's approval, then executes — the same mechanic as §2, at roughly a million businesses in open beta by April 2026, free with the subscription. Jobber shipped Copilot in 2024. Housecall Pro ships an AI Team including a CSR that books jobs. Intuit ships a virtual team of agents and owns QuickBooks. HubSpot's Breeze acts across the stack through the very MCP connectors we plan to use. So "the incumbents are stuck in their silos" is not an argument we get to make. The narrower true one: an assistant that lives inside one vendor can only run the part of the day that happens inside that vendor, and it will never build the tool for what happens outside all of them. **The proof we owe is one workflow spanning two vendors that cannot be run from inside either** — the trial-class SOP that reads the franchise CRM, sends from our own messaging, and writes back, is the first candidate.

**The vertical-AI-operator thesis is already funded, and not narrowly.** Lassie is described by a16z as AI that can run small businesses starting in dental; it sits on top of existing practice-management software, 700+ practices, $10M+ ARR, $47M raised. Probook calls itself the AI operating system for home services and raised $40M from a16z and Sequoia. autarc (YC) runs an agentic OS for energy installers out of WhatsApp. These are not single-workflow tools and we should stop describing them that way — they are this idea, executed, one vertical at a time. That is validation of the thesis and a warning about the entry point: each of them entered by owning a vertical from the inside. Ours is the franchise, where the operating manual is pre-written, contractually enforced, and identical across every location, so one package replicates without re-learning a business each time.

So who do we actually compete with?

- **The status quo.** The owner's evenings, the whiteboard, the group chat where things get lost. The real incumbent in every deal.
- **The platforms' own assistants.** Free, pre-installed, already trusted, and confined to one system's view of the day.
- **Vertical AI operators** (Lassie, Probook, autarc). Same thesis, different entry point. We meet them at the boundary of their vertical, not head-on inside it.
- **FranConnect's Frannie AI.** Agents built specifically for franchise and multi-location systems, sold by the vendor that already sits inside the franchisor's stack and holds the SOPs we call our unfair advantage. This one is aimed at our wedge and belongs on our tripwire list.
- **DIY automation.** Zapier now ships natural-language cross-app agents with admin governance; Airtable's Omni generates whole apps free with the subscription. The honest form of this argument is no longer capability, it is that our customer will not become the programmer, the integrator, or the person who maintains it at 11pm.

The trap we are explicitly avoiding: rebuilding the systems of record. Every "all-in-one SMB OS" that tried has spent years reaching feature parity with products the customer already trusted. Riding their APIs, we ship value in weeks and their improvements make us better.

## 4. Who first, and why this order

**Franchises first.** A franchise is a small business whose operating manual is already written and contractually enforced — the context an AI needs, pre-documented and identical across every location. We own a Code Ninjas franchise. The system runs ~250–350 locations (245 units in the 2026 FDD, 238 of them franchised; Entrepreneur's directory lists 348 at −11% growth), and it has been contracting for three years. That is not a footnote we hide: a contracting system is a system full of owners who are cost- and time-sensitive right now, which is exactly the buyer we want and exactly why the group chat sounds the way it does.

We have already built the prototype: **DojoOS**, running against our own dojo's real stack — franchise CRM, billing, Google and Meta ads — with the SOPs, 51 months of KPIs and 1,450 student records loaded. It was built when our center director resigned, and it runs on roughly $65/month of model and infrastructure spend against a role that costs ~$65K/year, though the software absorbed part of that job and the rest was redistributed to people. **What we owe every reader, and do not yet publish: which of those systems we write to versus read from, under what credential, how many months it has been in production, how many actions it executed, how many a human overrode, and hours freed per week with the measurement stated.** We have the logs. The table lands before this document goes to anyone outside the team, and "loaded" is not "used" until it does.

Customer #0 is us. Cohort #1 is franchisee peers who are, this week, asking the group chat for a HubSpot expert. Then the franchisor, then the next franchise system — with one caveat that could reverse the order: installing an app in the franchisor's HubSpot portal may require corporate's permission rather than the franchisee's (§3). If it does, cohort #1 is one enterprise sale to the franchisor and the sequence flips. We test that in our own dojo this week, before the plan depends on it.

**Structured verticals second — and "structured" has a precise, testable meaning.** We are not looking for businesses that merely feel organized. We are looking for businesses where **a counterparty already wrote the specification, enforces it, and tells you whether you got it right.** Three properties follow, and all three are technical advantages before they are commercial ones:

1. *The procedure is authored and maintained by someone else.* Insurance brokers exchange data on ACORD forms and, in Canada, CSIO standards. Real estate runs on the RESO Data Dictionary — over 1,700 standard fields, implemented by 500+ MLSs across North America. Restoration contractors scope in Xactimate under the program rules of the networks that assign the work. Canadian daycares report enrolment and attendance under CWELCC funding guidelines. Franchises run a manual the franchisor enforces. The most expensive part of teaching an agent a business is already written down, and it stays current without us.
2. *Correctness is adjudicated from outside.* A claim binds or bounces. A supplement is approved or denied. A funding submission is released or held. **That is a ground-truth signal on every transaction, from a party with no incentive to flatter anyone**, which is what lets us report first-pass acceptance rather than the softer "the owner approved it."
3. *The specification is identical for firm #1 and firm #200.* Here the workflow layer generalizes too, not only the platform, because an industry body already forced it to.

The five that score: **insurance brokers · restoration contractors · daycares (Canada) · real estate brokerages · franchises.** Each carries regulatory homework (licensing and E&O in brokerage, credential handling in portal submission, children's data and public-funds audit exposure in childcare, program-compliance terms in restoration) which we clear per vertical before selling into it, not after. The reasoning, the per-vertical context sources, and what an agent must know to act correctly are in [context-architecture.md](context-architecture.md).

**The unstructured long tail last.** The café, the restaurant, the dry cleaner are real customers, and they fail all three tests: the procedure lives in the owner's head, nobody outside adjudicates whether it was followed, and the next one's version is different. That is a statement about how much context we would have to capture per customer and whether we could ever prove the agent was right, not a judgment about the businesses. They get served by the same platform later, through the gap-tools layer, once the packaged verticals fund it.

One shared platform underneath; a package per vertical on top: the vertical's connectors, its workflow templates, its role-specific agents, and its vocabulary. The obvious objection is that the oat-milk problem has nothing to do with insurance billing. It is correct, and this is the answer: nothing generalizes at the workflow level. The platform generalizes, and it is a specific list — per-tenant credential storage and rotation across five or six vendors, the approval queue and action log, the shared business-context store, the reviewed component library, and the connector layer we patch once for everyone. The packaging does not pretend to generalize.

## 5. Why us

Not the architecture — this: **we run a small business, we use these tools, and we already built the thing once.** We lived the HubSpot rollout from the receiving end. We processed the enrollment follow-ups by hand. When our director quit, we built DojoOS instead of hiring, and learned exactly which recommendations owners approve, which they override, and what they refuse to hand to software at all. The founders of the best company in the adjacent space (Probook, $40M from Sequoia and a16z) lead with "our team came up in the trades." Ours is: we came up running one of these businesses.

## 6. Business model

**A suite per vertical, priced against hours freed — never credits, never per-seat.** A broker package that saves ten hours a week is priced against what those hours bill for, not against a software line item. Inside a package: the connected assistant, the vertical's workflow automations, unlimited staff (people are free — seats are how incumbents punish growth), and the gap tools. Where a vertical's norms allow it, payment flows can carry a pass-through admin fee; where customers would resent it, we don't. Exact price points get set in the first pilot with real invoices — we will not publish numbers we haven't charged.

Costs are engineered, not hoped: the assistant's actions are templated and allowlisted rather than open-ended agent loops, which bounds per-customer AI cost to a predictable figure we can quote against a price. (The cautionary case usually cited here is 11x, whose alleged 70–80% first-quarter churn was reported by TechCrunch in March 2025 and disputed by the company. We do not claim to know it was caused by unbounded agents; we bound ours because the COGS argument stands on its own.)

**On lock-in:** the business's data and its accumulated operating context are exportable, always. It's their business know-how. We keep customers with freshness and polish, not hostages. Technology moats got thin for everyone in this market, and what is left is relationships, customers, taste and execution speed: the context deepens weekly, the workflows are tuned to each business, and switching means re-teaching someone else a year of learned judgment the owner can take with them but nobody else can yet use.

## 7. Proof we owe, and real risks

**Prove first (own dojo + one broker pilot):** measured hours freed per week per business, and the cost to replicate a package into the second business and then the second vertical.

**And prove it before we touch anything.** In these verticals the customer already has history with known outcomes: the last two hundred supplements and whether each was approved, twelve months of funding submissions and which were held. We run the agent against that history first, on paper, and show the buyer how it would have done on their own past work. Then shadow mode on live work, still touching nothing. A customer sees real numbers on their real business before they are asked to trust anything — and for a new vertical, a failed backtest is the cheapest possible way to find out we are wrong.

**The quality gate, defined so it can actually fail.** An approval rate measures agreement, not correctness — an owner who taps approve every Tuesday morning scores 100% and teaches us nothing. So the gate is split by blast radius. *Internal* actions (writing notes, moving data between systems) ship at ≥95% approved-with-no-edit, per workflow type, over its last 20 executions. *Customer-visible or money-touching* actions carry a higher bar plus a stated blast radius and an undo, and the standing promise to the buyer is that the assistant can never text a customer or send an invoice without a tap, in any mode. And the gate that can genuinely fail: of the cases a human overrode, what share did the agent flag as uncertain first. A workflow that is confidently wrong 5% of the time fails, at any approval rate.

**Where the scrappy version stops working.** Everything above can run on today's no-code rails plus our agent layer, and we validate with paying customers before hardening the platform. The wall is specific and arrives early: per-tenant OAuth credentials and rotation across five or six vendors (Square tokens expire in 30 days, refresh tokens are single-use, and a missed refresh means emailing an owner for re-consent), call quotas shared with every other app installed in the customer's account, webhooks that must be assumed at-least-once and sometimes never — so every workflow needs reconciliation polling — and six vendors deprecating API versions on independent clocks. That is roughly one engineer, permanently, and it is the difference between a demo and a company. Jobber's 5-paying-account cap on draft apps means we hit the first version of this wall at customer #6, not customer #100.

**Risks, honestly:** the incumbents' own assistants are already shipped and already cross-system (§3), so our answer has to be earned per workflow rather than asserted; platform terms are the sharpest risk we carry, and the precedent is Salesforce rewriting Slack's API terms in May 2025 to bar persistent copies, indexes and LLM use, which removed Glean's ability to index Slack overnight — so we separate what is ours (owner-authored SOPs, approval history, our own gap-tool data) from what is a revocable mirror (contacts, appointments, transactions) and never build a promise on the mirror; the exception problem, where the 5% of cases the standard workflow gets wrong is where trust dies, so the agent's core skill is *knowing when to stop and ask* and every package ships escalation boundaries before automations; and vertical regulatory load (children's data in childcare, KYC in brokerage, credential handling in portal submission) cleared per vertical before selling, not after.

## 8. Where this goes

Dojo → CodeNinjas franchisees → franchisor → second franchise system, in parallel with the first structured vertical through warm broker networks, then the succession channel: an acquaintance maintains a database of small businesses changing hands from retiring owners — the single best moment to re-tool a business is the week someone new takes it over. Each vertical package compounds the platform; each business deepens its own context; the destination is the operations layer for Main Street — every system a small business already uses, run through one assistant that knows the business.
