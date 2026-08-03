# The Small Software Company — Master Plan
### For investors and the founding team
**Version 1.0 · August 2026**

*This is the single canonical plan. It is self-contained — start here and read straight through. Parts I–II are the case and the product; Part III is the technical design; Parts IV–VI are the business, the risks, and the ask. Engineers who want buildable detail should follow with [product-technical-spec.md](product-technical-spec.md). Every question asked and answered during development is indexed in [DECISION-LOG.md](DECISION-LOG.md); the four calls still open are in [OPEN-DECISIONS.md](OPEN-DECISIONS.md).*

---

# PART I — THE CASE

## 1. In one paragraph

A small business owner describes a problem in plain language — *"I need to know when we're running low on oat milk"* — and ninety seconds later she has a working tool, shared with her two staff, that she never has to maintain. We do not generate code. Every tool is assembled from a library of components we wrote, reviewed, and operate. That single decision means one patch fixes every customer's tool at once, the AI never writes the security layer, the cost of running a tool is 3–6× lower than anyone else's, and we can promise something no competitor structurally can: **it keeps working, and we own that.**

---

## 2. What changed, and what broke

**Creation is solved.** Lovable ($500M ARR, ~$12B), Replit ($525M ARR, $9B), Base44 ($150M ARR inside Wix), Google Opal free inside Gemini. In three years, describing software and receiving it went from impossible to commodity. **84% of AI coding tool users now have no engineering background.**

**And then the market told us what's actually missing.**

| Signal | Value |
|---|---|
| AI-coding traffic, 12-week swing (early 2026) | **−76%**; Lovable +207% → −37% |
| Non-technical user lifecycle | Excitement wk 1 → doubt wk 3 → **abandonment by month 2** |
| AI-generated code shipping with vulnerabilities | **45–62%** (Veracode; OX Security) |
| AI apps containing a hardcoded secret | **72%** (avg 5.1 each) |
| AI-traceable CVEs, Jan → Mar 2026 | **6 → 15 → 35 per month** |
| Cost to *maintain* a "$20/month" tool by day 90 | **~$200/month** |
| Frontier code that is both secure **and** functional | **24–36%** (post-review: 47–56%) |

That last row is the one that matters most: **a dedicated security review only lifts AI code from ~30% to ~50% secure-and-functional.** Half still fails. That is the empirical death of the "generate freely, then scan" strategy the entire category implicitly runs on.

Two breaches make it concrete. **Moltbook** (Jan 2026): a founder built an AI social network without writing a line of code and exposed **1.5M API tokens and 35,000 email addresses**. **Tea App**: 72,000 user images and 1.1M private messages. Both through *missing access controls*.

> The industry spent two years and billions making creation free, and produced a market where 84% of users are non-technical and most quit within eight weeks — not because the tool was never built, but because **nothing kept it running.**

---

## 3. Who we serve

**Small Software:** high individual value, ultra-low user count (1–5 people), highly specific. The tool no software company will ever build, because only three people need it.

| Segment | NA size | The job to be done | Role in the plan |
|---|---|---|---|
| **A · Micro-employer, 1–9 staff** — trades, salon, café, daycare, service firms | ~5.8M | Jobs, inventory, shifts, deposits, client history — today on a whiteboard or a spreadsheet nobody can use on a phone | **Commercial core.** ~$730/yr, best retention, the only segment that exercises multi-user |
| **B · Primary-income solopreneur** | ~12.7M | Client tracker, invoice chaser, intake, proposals — consolidating 5–15 subscriptions | **Learning engine.** Cheapest to reach and instrument; weakest LTV, because the *business* churns |
| **C · Ops person in a small org** — church admin, school coordinator, HOA, nonprofit | ~1.4M | Sign-ups, rosters, approvals | **Distribution unlock.** The only segment with pre-aggregated buyers |

**Not our user:** developers, founders building products, anyone whose first word is *"app."* If they say "app," they are Lovable's. If they say *"I need to keep track of…"* they are ours.

**Excluded at launch:** regulated verticals — PHI/clinical, payroll filing, tenant screening, debt collection, employee surveillance. Enforced by a policy gate at generation time, not by a paragraph in the terms.

### The scope boundary — stated precisely, because the pitch is ambiguous without it

> **We build the tool a business runs *with*. We do not build the platform a business is built *on*.**

"Production-ready" here means **reliable for its 1–5 users**, not scalable to thousands. Caps are architectural and declared in every tool: **≤25 members, ≤50,000 rows, ≤5 GB.** A tool that outgrows them graduates to a dedicated shard (<0.5% expected); a request arriving already needing more is refused with a redirect to Replit.

This is deliberate. The entire cost structure works **only** because the workloads are tiny. Serving scalable, customer-facing services would require per-tenant infrastructure, autoscaling, and a fleet of infrastructure-managing agents. That is Replit's business, it costs what Replit costs, and it cannot be delivered at $29/month.

---

## 4. The one bet

Earlier drafts of this plan claimed five independent edges. They are one bet with several names, and it is more fundable stated honestly:

> **A tool assembled from a platform-owned, security-reviewed component library — never from generated code — can cover enough of what micro-businesses need (≥70% of first requests) while staying homogeneous enough that one patch fixes every customer's tool at once, one failure taxonomy covers the whole fleet, one price can be honestly promised, and the AI never writes the security layer.**

Everything else is a consequence:

| Consequence | Why it follows |
|---|---|
| **Fleet patchability** — patch one component, fix 100,000 tools, zero user action | Tools are manifests over shared components, not snowflake codebases |
| **Autonomous repair** — a finite failure taxonomy machines can actually work | Bounded components → bounded failure classes |
| **A survivable flat price** | Constrained assembly moves LLM cost from ~$3.00 to ~$0.60/tool-month and makes it *predictable* |
| **Security by construction** | The model has no syntax in which to write an auth check, a SQL string, or a secret |
| **Permissions generation cannot bypass** | Roles compile to database policies *beneath* the generated layer |

**The architectural invariant, in writing:** *No tool ever executes code outside the fleet-patchable component library.* It has a named owner (the Component Librarian) and a pre-decided answer to the first exception request: **no**, with a referral to a competitor. If we ever ship per-tool codegen, we are Lovable with worse distribution.

**The durable claim — the one that does not expire:**
> **"When a flaw is found — by anyone, in anything — we fix every customer in one push. They send a blog post."**

**The claim a buyer repeats to another buyer:**
> **"The AI decides WHAT your tool does. It never decides HOW your data is protected."**

*Order matters. The first is the argument; the second is the packaging. Leading with the second invites the strongest objection available — that models are getting better at security, so the moat expires. Leading with the first is invariant to model quality.*

### On "but models will get better at security"

Concede the trend outright; it is the most reliable curve in the industry. Then separate three claims that get conflated:

| Claim | Does model improvement fix it? |
|---|---|
| "The model writes secure code" | **Yes** — improving, will keep improving |
| "The deployed system is secure" | **Partly.** Mostly configuration, deployment topology, secrets, dependency chain, access control |
| "When a flaw is found, someone can fix every deployment" | **No — not a model-capability question at all** |

Security is not a property of code at generation time. It is a property of **operations over time**: perfect code at T is vulnerable at T+1 when a dependency CVE lands or a new attack class invalidates a previously correct pattern. Log4Shell was not a code-generation failure.

**The comeback, when an investor cites a frontier model finding vulnerabilities in critical infrastructure:** *"You just described a model finding flaws in infrastructure humans wrote and reviewed for years. That's my argument. The flaws were always there — discovery is the permanent state of software, and it accelerates as the finders improve. The question was never who writes the code. It's who can remediate 100,000 live deployments the day it's found."*

---

## 5. Why constrained wins here — the load-bearing argument

*The most common objection is not technical. It is: "the market is going toward 'build anything,' and you're betting against it." The answer is cost and complexity, and it is arithmetic, not philosophy.*

### We are not betting against "build anything." We are betting it doesn't reach this customer.

That market is **already solved, well-funded, and converging on free.** Entering it means competing on model quality against firms with 10–100× our capital. It is the most crowded position in software — and empirically broken at the low end (§2).

### The cost argument

Infrastructure and inference cost per tool-month. Human support is excluded here and reconciled below.

| Per tool-month | **Open generation** | **Constrained assembly** |
|---|---|---|
| Generation, amortized incl. failed retries | $0.60 | $0.35 |
| **LLM for changes + repair loops** | **$3.00** | **$0.60** |
| **Runtime** | **$0.63** (scale-to-zero microVM) | **$0.12** (row in a shared interpreter) |
| Database, storage, monitoring | $2.10 | $0.70 |
| **Total** | **$6.33** | **$1.77** |
| Failure surface | unbounded | 10 enumerable classes |
| Patch cost | **O(customers)** | **O(defect classes)** |

**$6.33 versus $1.77 — a 3.6× difference, and the LLM line alone is 5×.** Against a competitor running always-on containers rather than scale-to-zero (~$4.53/tool-month, §15) the gap widens to 5.8×. We use the scale-to-zero baseline because it is the design a well-run competitor actually chooses; the advantage should survive their best case, not only their worst.

At a $29 first tool that is **78% versus 94% gross margin on infrastructure and inference.**

**Reconciling that against the ≥65% gate in §20.** The 94% above is an *infrastructure* margin. Fully loaded, human support is the variable that closes the gap — and it is the whole point of fleet patching: our support cost per tool-month is designed to fall from ~$0.80 to ~$0.05 across two years (§21) because a defect class seen three times becomes a code fix, while an open-generation competitor's support cost stays linear in customers. E3 measures the fully-loaded number; ≥65% is the gate it must clear. *The precise fully-loaded figure is pending the recompute in D4 — see [OPEN-DECISIONS.md](OPEN-DECISIONS.md).*

**The empirical proof is public:** backing Base44 out of Wix's Q1 2026 financials implies a **standalone gross margin under 30% — while charging metered credits that pass cost through to the user.** The open path does not clear for the category leader, subsidized, with the cost passed on.

> **You cannot serve a three-person business at $29/month with open generation. The constraint is not a preference — it is what the arithmetic permits.**

### The complexity argument

Willingness to absorb complexity scales with payoff. A developer absorbs a great deal, because the payoff is a business. A dry cleaner absorbs approximately zero, because the payoff is twenty minutes a day. **At this end, optionality is a tax.** The product that wins removes decisions — and a system that can build 468 shapes makes far better decisions inside them than one that can build anything and must be told which.

### The pattern investors already recognise

| Unconstrained | Constrained | Bigger business |
|---|---|---|
| Photoshop | Instagram | Instagram |
| HTML + hosting | Squarespace / Wix | Wix |
| Postgres | Airtable | a different market entirely |
| Final Cut Pro | TikTok | TikTok |

The constrained product isn't *behind* on a trend line. It is a different market that opens **because** the unconstrained one exists and is too hard.

### The trend argument, inverted

As models improve, generation gets cheaper and more commoditized — which moves differentiation **from generation to operation.** Better models make this position *stronger*: they commoditize the axis we deliberately aren't competing on, and they produce more deployed software that someone has to keep alive.

### The honest counter, stated first

If free platform tools cover the *simple* half of use cases, our addressable set shrinks to the *complex* half — which constrained assembly handles worst. Not solvable, only measured: **the coverage test must discount jobs Opal already does free.** If we clear 70% only by counting those, the number is inflated.

---

## 6. Competition — and the structural difference

### The scoreboard, August 2026

| Company | Users | ARR | Status |
|---|---|---|---|
| **Replit** | ~50M | ~$525M | $9B. Shipped App Monitoring (Apr 29) + Auto-Protect (Apr 22) |
| **Lovable** | ~8M | ~$500M | $6.6B; talks at $12B |
| **Base44 / Wix** | 2M+ | ~$150M | Acquired for $80M; the real competitor |
| **Google Opal** | — | free | Inside Gemini, agent steps since Feb 2026 |

### The structural difference, in one line

> **They produce a codebase per user. We produce a row per user.**

Everything else follows, and none of it is a feature decision they can reverse in a quarter.

| | **Replit / Lovable / Base44** | **Us** |
|---|---|---|
| **Unit of deployment** | A codebase | A declarative manifest (`ToolSpec`) |
| **Runtime** | A container or process per app | One shared spec interpreter |
| **Runtime cost per tool-month** | ~$0.63 scale-to-zero (~$4.53 always-on) | **~$0.12** |
| **A security fix reaches customers by** | Emailing them a patch to review | **One deploy. Zero user action** |
| **Cost of fixing a defect** | O(number of customers) | **O(number of defect classes)** |
| **Failure space** | Any bug in any program | **10 enumerable classes** |
| **Who writes the auth layer** | The model, per app | **Nobody — compiled from a role matrix into database policies** |
| **Support cost curve** | Linear in customers | **Bends** — 3 occurrences of a class becomes a code fix |
| **Scale direction** | **Up** — one app to many users | **Out** — many apps, few users each |
| **Unit economics improve when** | One app gets more users | **More apps exist** |
| **Their user** | Someone with an ambition to build | **Someone with an annoyance to kill** |

That penultimate row is the sharpest way to say it: **they are optimized for few large workloads; we are optimized for many tiny ones.** It is also why the sandbox vendors (E2B, Modal, Daytona) don't fit us either — a 90–150ms cold start amortizes over minutes of CPU, not over a 200ms burst from five users.

### Why they can't follow

- **Lovable's product *is* the codebase.** React/TS + Supabase in your name, migration-friendliness marketed as an advantage. Constraining generation deletes the thing they sell.
- **Replit is an IDE company** whose identity is "where developers are born." A restricted runtime — no filesystem, no arbitrary network, no package installs, no `eval` — is the negation of a programming environment. They would have to tell 50M users the thing they came for is switched off.
- **Base44/Wix is the genuine competitor** — already constrained-ish, already bundled, already non-technical-first, with Wix's SMB distribution and twenty years of curated-template muscle memory. But they just **added code export** to answer lock-in criticism, which moves *away* from homogeneity. Their answer to a fleet-wide CVE is still a blog post.
- **The claim that generalizes:** it is not "they can't constrain generation." It is **"they cannot guarantee the fleet stays homogeneous, and homogeneity is what makes the operational promise possible."** The moment a user can edit or export, fleet-patchability is gone for that tool, and they cannot police it.

### What they already shipped that we must respect

Replit's **App Monitoring** and **Auto-Protect** deliver four of the five components of "uptime as a product": detection, notification, diagnosis, patch generation — ninety days before this plan.

**What they cannot ship is the fifth: autonomous application.** Auto-Protect prepares and tests a patch, then *emails it for two-click human review* — per-project, opt-in, defaults off — because applying unreviewed patches across 50M snowflake codebases would be fleet suicide. **A dry cleaner will never click "review and republish."**

That is a 6–9 month lead, not a permanent moat. **We convert it into distribution or we lose it.** Which is why §19 and §26 put a signed distribution partner before the seed round.

### Our different customer focus

They optimize for **the person building software.** We optimize for **the person who needs a problem to go away and will never think about software again.** That shows up in every decision: chat instead of an IDE, components instead of code, a flat bill instead of credits, people free instead of per-seat, and a maintenance promise instead of a download link.

---

# PART II — THE PRODUCT

## 7. What it feels like

```
Sam    hi is this the thing that makes the trackers
Us     Yep. What do you need to keep track of?
Sam    stock at my cafe. we keep running out of oat milk lol
Us     Got it. Who else needs to use it — just you, or staff too?
Sam    me and 2 girls who do the morning order
Us     Building it now. About a minute.  ⏳
Us     Done → app.xx/t/cafe-stock
       Log what comes in, and it'll tell you when something's running low.
       [Add my staff]  [Try logging something]
```

**One clarifying question — and it was about *people*, not fields.** Multi-user is the thing we cannot retrofit, so it is asked first.

Later, from an employee's phone at 6:42am: `2 crates of tomatoes, 40 dollars`
→ `✅ Tomatoes ×2 crates — $40. Logged 6:42am. [Undo]`

And when something breaks, in her own thread: *"Stock Tracker had a problem this morning (8:52–8:56) and is working again now. Nothing you logged was lost."*

**The product is three surfaces:** chat for creation and support · the tool itself as a link/PWA · proactive messages when something needs her. Chat is not a chatbot — she doesn't run her business *inside* WhatsApp, she describes and repairs there, and the tool lives at a URL her staff open daily.

---

## 8. The component framework — how we cover enough

### The insight

**Constrain structure, leave vocabulary free.** Demand over *vocabulary* — "ingredient," "client," "shift," "permission slip," "tip pool" — is an infinite long tail. Demand over *structure* — "record an event repeatedly, aggregate it, alert someone when a number crosses a line" — is a steep power law with 12–30 heads.

Every template gallery in the market is organised by vocabulary, which is why Glide needs 540 templates and Notion 5,000. Glide's own catalog gives it away: *Inventory Management*, *Company Inventory*, *Inventory & Orders Tracker* and *Equipment Manager* are four templates and **one structure.** We build the structure library — ~35 objects, not 5,000.

### Four layers

| Layer | v1 | What it is |
|---|---|---|
| **Primitives** | 20 | Field types: text, number, currency, date, duration, enum, ref, file, signature… |
| **Components** | 34 | **Data** (Collection, Relation, Ledger, Balance, Sequence) · **Surface** (List, Detail, Form, Table, Board, Calendar, Chart, Map, Scanner, SignaturePad, SearchFilter) · **Logic** (StatusMachine, ApprovalGate, ThresholdAlert, RecurrenceTrigger, AssignmentRouter, ValidationRule, Rollup, ComputedField) · **IO** (Notify, Digest, PublicIntakeLink, FileStore, Export, PaymentRequest, Import, PhotoCapture, CalendarSync, SheetsSync) · **Governance** (Roles, RowOwnership, AuditLog, Retention, RateLimit) |
| **Patterns** | 12 | Log-and-Report · Intake-and-Track · Request-and-Approve · Count-and-Alert · Schedule-and-Remind · Roster-and-Assign · Checklist-and-Verify · Directory-and-Lookup · Quote-and-Collect · Score-and-Rank · Match-and-Dispatch · Renew-and-Expire |
| **Blueprints** | 40 | Pre-wired named jobs with vocabulary filled in. Pure config, zero engineering |

**Governance components are always-on and not selectable by the AI.** That is the literal implementation of *"the AI decides what, never how your data is protected."*

### The coverage math

12 patterns, pairwise combinations, and 6 presentation modes ≈ **468 distinct functional structures**, each instantiable over unbounded domain vocabulary. Against a Zipf-modelled demand distribution (s = 1.2 base case):

| | Base case |
|---|---|
| Structure covered by 12 patterns | 70.1% |
| × all required components present | ×0.88 |
| **Served cleanly on day one** | **~62%** |
| **Servable including accepted degradation** | **~74%** |
| Steady-state asymptote as the library grows | **88–92%** |

*The Zipf exponent is not a guess we get to keep — it is the primary output of the E1 coverage test (§20). If the distribution is flatter than modelled, v1 needs 24–30 patterns, a two-month schedule delta we would rather find before freezing than after.*

### Never a dead end

When we can't build it, the user always leaves with something:

| Rung | Situation | What she hears |
|---|---|---|
| **Reframe** | Ambiguous intent | *"Do you want to see who's booked each day, or be reminded the day before? I can do both, but they look different."* |
| **Nearest neighbour** | One component short | *"I can build this today. One thing I'll leave out for now: taking card payments inside the tool."* |
| **Decomposition** | Two jobs in one | *"This is really two jobs. I'll build the stock tracker now — ready in a minute."* |
| **Manual bridge** | Covered core, uncovered step | *"It'll flag when a certificate is 30 days from expiring. It won't file the renewal — you'll still do that bit."* |
| **Dated waitlist** | Clustered demand | *"Card payments go live **October 14th**. I've put you on the list."* |
| **Honest redirect** | Structurally inexpressible | *"I'm not the right fit for this one — that's a build, not a tool. Lovable will get you further."* |

**The dated waitlist may only state a date the roadmap has actually committed.** A fake date converts a churn event into a trust event with delayed detonation.

**Refusal rate is a KPI (target 8–15%), not a failure.** A refusal rate near zero means we are shipping tools we cannot keep alive — which drags the north-star metric down twice: once when it breaks, once when we pay to fix it under a flat price.

### The expansion flywheel

```
uncovered request → structure signature logged → nightly clustering
  → weekly Coverage Council, ranked by (frequency × willingness-to-pay × retention) ÷ build cost
  → component built → security gate → canary rings → GA
  → EVERY EXISTING TOOL GAINS IT AUTOMATICALLY → waitlist notified
```

That penultimate step is unique to us: **we go back and finish the tools we half-built.** A Lovable app is frozen at generation time; ours improves while the user sleeps. The *"I told you October 14th — here it is"* message is one of the highest-trust moments the product can manufacture.

---

## 9. Multi-user and the Workspace

### Permissions as platform primitives

Every example in this plan is **1–5 users with asymmetric rights** — the owner sees revenue, the staff don't. Yet the entire category is architected single-player-with-a-share-link. Glide and Softr hit their documented ceiling at exactly *"multi-step approvals or role-based permissions."*

Four roles cover a five-person business: **Owner** (billing, delete, share) · **Manager** (sees everything, changes settings) · **Member** (daily work, own records) · **Viewer** (read-only) — plus row-level ownership as a first-class concept.

**Critically: these are platform primitives enforced beneath the generated code.** The AI declares intent — *"employees log jobs but don't see revenue"* — and the platform enforces it. A generation bug can never become a data breach. Recall that both Moltbook and the Tea App failed on exactly this.

### The Workspace — tools that know each other

```
ACCOUNT
 └─ WORKSPACE  — shared entities, owned by the business, not by any tool
      ├─ customer · staff · supplier · item · location
      ├─ TOOL: Stock Tracker    uses: [supplier, item]
      ├─ TOOL: Job Board        uses: [customer, staff]
      └─ TOOL: Invoice Chaser   uses: [customer]
```

Shared entities are **referenced, never copied**. Effective permission = role-in-tool **∩** role-in-workspace (intersection, fail-closed).

**Why this is a first-class layer:**

1. **It is the consolidation wedge, actually delivered.** Segment B's complaint is not "many line items" — it is *"5–15 subscriptions that don't talk to each other."* Without shared entities we ship a nicer version of the same fragmentation.
2. **It is our one concrete lever on the frequency risk.** Today tool #3 costs the same effort as tool #1. With a workspace, tool #3 arrives pre-populated with her customers and staff — **cheaper to create and more valuable than tool #1.**
3. **It is nearly free for us and structurally impossible for Lovable.** Their tools are separate codebases with separate databases; joining data means writing an integration. Ours are rows in one table under one compiled policy layer — cross-tool reference is a *permission* question, not an engineering one.
4. **It is a month-one decision.** Retrofitting shared entities across live tools means re-parenting rows and guessing ownership, where a wrong guess is a leak.

---

## 10. The chat interaction model

Once a user has more than one tool, every inbound message is ambiguous. Is this a new tool, a change to an existing one, a data entry, a complaint, or a reply to us — and *which tool*?

**The governing principle:**

> **Reads may be inferred. Writes must be addressed. Structure changes must be confirmed.**

Blast radius sets the bar, not confidence. A wrong read costs a clarifying turn; a wrong write costs trust; a wrong permission change costs the company. And **cheap universal undo substitutes for confirmation** — we under-confirm deliberately and pay for it with one-tap 24-hour reversal, because over-confirming destroys the "as easy as texting" promise.

### The resolution ladder

```
INBOUND MESSAGE
  ├─ IDENTITY & ACL     phone → person → role → candidate set of tools they may touch
  │                     (built BEFORE the model sees anything — an unauthorized tool's
  │                      name, schema and existence never enter the context window,
  │                      so prompt injection cannot reach what was never loaded)
  ├─ DETERMINISTIC      quoted reply · button payload · deep link  → ~60% of traffic, $0
  ├─ EXPLICIT NAME      "in my stock tracker…"
  ├─ SCHEMA MATCH       "2 crates tomatoes 40" matches {item, qty, cost}
  ├─ RECENCY PRIOR      decays with the strength of the evidence that set it
  ├─ CHEAP CLASSIFIER   ~$0.0002/message
  └─ ASK, WITH BUTTONS  never guess a write
```

**Route on the *margin* between candidates, not absolute confidence.** Top-1 at 0.81 with top-2 at 0.79 is a coin flip wearing a confident hat.

**Targets:** ≥60% deterministic resolution · <8% disambiguation · <0.1% wrong-tool writes · **zero cross-tool exposure — the only metric with no acceptable non-zero value.**

Routing costs ~$0.045/user/month. Immaterial — don't micro-optimize it; optimize generation.

---

## 11. Connectors

A tracker that can't email a customer or write to a calendar is a nicer spreadsheet. Connectors are also **the single largest cause of silent tool death** — a token expires, the calendar stops syncing, no error surfaces, and the tool is quietly useless for eleven days before anyone notices.

| Tier | Connector |
|---|---|
| **P0 — launch** | Gmail / Google Workspace · **Microsoft 365 / Outlook mail** · Google Calendar · **Outlook Calendar** · SMS (Twilio) · Stripe (Connect Standard) · Google Sheets + CSV import/export |
| **P1 — ≤6 months** | QuickBooks · Xero (the bookkeeper channel needs them) · Square · Shopify POS · Slack |
| **P2 — demand-led** | Jobber · Housecall Pro · Calendly · Zapier egress |

**The opening: Base44 has no native Outlook or Microsoft 365 connector.** It ships one-click Gmail, Google Calendar/Drive/Sheets, Slack, HubSpot, Salesforce, Notion, LinkedIn and Discord — and a large share of trades, clinics and professional services, our Segment A commercial core, run **Microsoft 365, not Google Workspace.** Shipping Outlook mail + calendar first-class at launch is a concrete, demoable differentiator against the closest competitor in exactly the segment we chose.

**Under the invariant:** a connector is a platform-authored, security-reviewed component. Secrets never appear in a ToolSpec — there is no field for one; specs carry handles, values live in a vault and are injected at call time. Egress is allowlisted per connector and **enforced by a proxy, not documented in a README.** OAuth is brokered centrally, so tokens are ours to monitor and revoke fleet-wide. Ingested external content — an email body, a form submission — is untrusted data routed through a quarantined model that has no spec-mutation authority.

**Stripe is Connect Standard only:** the operator holds the Stripe relationship, we never touch funds, and chargebacks are theirs. No money-transmitter exposure.

---

# PART III — THE TECHNOLOGY

## 12. The one decision everything follows from

> **Generated tools contain no generated code.**

The LLM emits a declarative document — `ToolSpec` — which a deterministic compiler turns into database policies, scheduler registrations, and a server-driven UI model. One shared runtime interprets it. **100,000 tools are 100,000 rows, not 100,000 codebases.**

| Edge | Enabled by "tools are data" |
|---|---|
| Fleet patching | Recompiling every spec in CI catches breakage *before users see it* |
| Constrained generation as trust | The model has no syntax for an auth check, a query, or a secret |
| Flat pricing | Runtime falls from ~$0.63 (scale-to-zero) or ~$4.53 (always-on) to ~$0.12 per tool-month |
| Multi-user from birth | Permissions compile to row-level security beneath the tool |

**This is the load-bearing wall.** Ship per-tool codegen and every advantage above disappears simultaneously.

---

## 13. System architecture

```
┌──────────────────────────────────────────────────────────────┐
│ CHANNEL PLANE          Web PWA · SMS   (WhatsApp → India)    │ BUY
├──────────────────────────────────────────────────────────────┤
│ CONVERSATION PLANE     Router · intent classifier · slots    │ BUILD
├──────────────────────────────────────────────────────────────┤
│ GENERATION PLANE       Intent → Pattern → Schema →           │ BUILD
│                        Components → CEL rules →              │
│                        Permission matrix → VALIDATE          │
│                        emits ToolSpec (immutable, versioned) │
├──────────────────────────────────────────────────────────────┤
│ CONTROL PLANE  ◀── THE MOAT                                  │ BUILD
│   Spec registry · compiler · component registry (semver)     │
│   Health engine · failure taxonomy · recovery ladder         │
│   Cost intelligence · fleet recompile CI                     │
├──────────────────────────────────────────────────────────────┤
│ DATA PLANE                                                   │
│   Shared spec interpreter (stateless, Go)                    │ BUILD
│   Data Gateway — the ONLY path to tenant data                │ BUILD
│   Postgres: shared schema, hash-partitioned, RLS forced      │ BUY
├──────────────────────────────────────────────────────────────┤
│ IDENTITY PLANE  principal · membership · role · session      │ BUILD
│   — cross-cuts every plane, never a per-tool concern         │
└──────────────────────────────────────────────────────────────┘
```

**We buy** anything where a vendor's marginal cost beats ours and switching is cheap: sandboxing (Cloudflare Workers for Platforms — the only product priced for a long tail of tiny scripts), LLMs, Aurora Postgres, ClickHouse, Langfuse, messaging, Stripe, KMS.

**We build exactly four things a competitor cannot buy:** the spec compiler, the permission compiler, the Data Gateway, and the health/repair engine.

*Note what is deliberately not bought: an LLM gateway. Routing is ~300 lines, and putting a third party in the synchronous path of every generation adds latency and an availability dependency for a capability we must control at the stage level anyway.*

---

## 14. `ToolSpec` — the intermediate representation

The most important design decision in the system. `ToolSpec` is a **closed language**: every node type is drawn from the component registry, there is no `code` field, and the only expression surface is **CEL** (Common Expression Language) — non-Turing-complete, provably terminating, statically type-checkable against the inferred schema.

```jsonc
{
  "tool": { "id": "tl_8f3a91", "pattern": "inventory.reorder@2",
            "region": "ca-central-1", "created_from_thread": "th_44c1" },

  "entities": [{
    "key": "ingredient",
    "fields": [
      { "key": "name",      "type": "text",   "required": true },
      { "key": "on_hand",   "type": "number", "min": 0, "default": 0 },
      { "key": "par_level", "type": "number", "min": 0 },
      { "key": "supplier",  "type": "workspace_ref", "entity": "supplier" }
    ],
    "computed": [
      { "key": "needs_reorder", "type": "bool", "cel": "on_hand < par_level" }
    ]
  }],

  "policies": [
    { "entity": "ingredient", "role": "manager", "verbs": ["c","r","u"], "scope": "all" },
    { "entity": "ingredient", "role": "member",  "verbs": ["r","u"], "scope": "all",
      "field_mask": { "u": ["on_hand"] } }      // staff may ONLY update the count
    // every unlisted (entity, role, verb) ⇒ DENY, filled explicitly by the compiler
  ],

  "automations": [{
    "trigger": { "cron": "0 6 * * *", "tz": "America/Vancouver" },
    "condition_cel": "count(ingredient, 'needs_reorder') > 0",
    "steps": [{ "component": "notify.channel@2", "audience": { "roles": ["owner"] } }],
    "heartbeat": { "expect_every": "26h", "on_miss": "incident:F_AUTOMATION_STALL" }
  }],

  "limits": { "max_rows": 50000, "max_members": 25 }
}
```

Three properties worth naming. It is **self-describing** — health probes, heartbeats and limits are declared, not implied. It is **provenance-carrying** — `created_from_thread` lets the repair loop regenerate a fragment against original intent. And it is **fully analyzable** — *"which of our 100,000 tools use `view.list@3` with a field mask?"* is a SQL query. That last property is the basis of cohort repair.

**Before any tool goes live**, the platform auto-generates a conformance suite that attempts every *denied* action as that role and asserts a 403. **A tool that has never been proven to deny is never activated.**

---

## 15. Multi-tenancy, isolation, and the runtime

### Topology

At 100,000+ tiny tools, database-per-tool (connection ceilings, O(n) migrations) and schema-per-tool (Postgres degrades past ~10k schemas) both fail. **Shared schema, generic record store, hash-partitioned by `tool_id`, row-level security `FORCE`d on from the first migration.**

Generation produces a policy matrix; a deterministic compiler with default-deny fill turns it into policy rows. The model never emits a check, a query, or a role string outside a closed enum.

**Which mechanism enforces what — stated precisely, because the loose version does not survive a diligence call:**

| Surface | Enforced by | Notes |
|---|---|---|
| Tenant boundary (tool ↔ tool, account ↔ account) | **Postgres RLS, `FORCE`d on** | The one that must never fail. Cross-tenant leakage requires an RLS bug, not an LLM bug |
| Row-level ownership within a tool | **Postgres RLS** | Compiled from the policy matrix |
| **Column masks** (`field_mask` — "staff may only update the count") | **Data Gateway** | Postgres has no per-row column-level UPDATE restriction; `GRANT` is per-role/per-table, so this cannot be re-derived in the database. Gateway-enforced, and the conformance suite asserts every denial |
| Connector egress under a brokered token | Gateway + egress proxy | The token is ours, never the tenant's |
| Export / DSAR paths | Gateway, same policy evaluation | Not a bypass route |
| Synthetic health probes | Gateway, as a scoped synthetic principal | Reads only what a viewer could |

**The honest claim, which is still the differentiating one:** all authorization lives in *one* hand-written, audited, fleet-patchable place — and the tenant boundary specifically is enforced by the database, below the application. The worst a generation bug can do is declare an over-broad but **intra-tool** policy, which the linter flags, the plain-language confirmation surfaces to the owner, and the conformance suite exercises before the tool is ever activated.

### Why not containers — the runtime economics

| Model | Cost per idle tool-month |
|---|---|
| Always-on 0.125 vCPU microVM | **~$4.53** — fatal against a $29 price |
| Scale-to-zero microVM | ~$0.63 + snapshot storage, plus cold start on first touch daily |
| **Shared spec interpreter** | **~$0.12** |

At 100k tools × 5 users × 20 requests/day ≈ 116 rps mean, ~500 rps peak — 6–10 Graviton instances plus Aurora. **This is the number that makes flat pricing survivable, and it is unreachable through any per-tool-container design.**

**Because tools are data, there is nothing to sandbox in the steady state.** A small performance tier (Cloudflare Workers isolates) runs **platform-authored component code only** — it is not an escape hatch. Ephemeral sandboxes are used at generation time for verification, ~$0.001–0.01 per generation.

---

## 16. The self-healing control plane

### Health, for a tool nobody has opened in five days

Health is not traffic. Six dimensions, computed on a cadence regardless of usage:

| Dimension | Check |
|---|---|
| Reachability | Synthetic viewer renders the primary view |
| **Spec integrity** | Active spec compiles against the *current* component fleet |
| Data-plane liveness | Primary query within SLO; **synthetic denial assertions still deny** |
| Automation liveness | Each automation fired within its declared heartbeat |
| Integration liveness | Connector token unexpired, last call 2xx |
| Semantic drift | Form failure rates, repeated retries, complaints classified from the thread |

**Spec integrity is the highest-value check and is unique to this architecture:** we detect a tool is broken *before the user touches it*, because breakage is a compile failure across a fleet we can compile in minutes.

### The failure taxonomy — finite by construction

Ten classes: transient infra · component defect · spec/component incompatibility · **connector auth expiry** · budget exhaustion · data-shape violation · spec logic defect · permission misconfiguration (fails **closed**) · external platform · abuse.

**Open codegen has no such table.** Its failure space is "any bug in any program," which admits no shared repair, no shared test, and no bounded cost.

### The recovery ladder

retry (idempotency-keyed) → reroute → **spec** rollback → component pin for the cohort → fragment regeneration (gated by the conformance suite) → human, class-level only.

**The honest limits, stated up front:**

- **You can roll back code; you cannot roll back six days of double-counted inventory.** Rollback is always *spec*-rollback with data preservation — fields are soft-deprecated so the old spec safely ignores keys written by the new one. Stateful tools are **forward-fix only.**
- **No health check can see a total that omits tax.** For semantic failures, the primary defence is not detection but **component invariants** — the money component knows tax, the schedule component owns timezones, writes are idempotent by construction. Whole categories of error become *unrepresentable* rather than detected.
- We therefore do **not** claim "we fix it before you notice." We claim: whole classes of error can't happen, and what can break, we repair fleet-wide.

### Operating at scale

**Alerts fire on classes, never instances.** One broken tool never pages a human — it opens a heal job, and if unresolved posts a plain-language status in the owner's own thread. Only component-class, provider, or region failures page. **Pages must stay flat as tool count grows 10×;** if they don't, constrained generation has failed, because a bounded library implies a bounded taxonomy.

**Ticket termination rule:** no ticket closes without a fix-class code. A class seen three times becomes an automation ticket owned by the Component Librarian. **Support output is code, not resolved tickets.** Target: human touches per living tool-month falling 0.80 → 0.25 → 0.10 → 0.05 across months 6/12/18/24, and **Tools Repaired per Engineer-Hour > 500 by month 18** — a metric that is meaningless at Lovable and is the entire business here.

### Security and compliance

Five claims, each provable *only* because we control every data path:

| Claim | Why it's provable | Why open-codegen can't |
|---|---|---|
| "Your data is in Canada" | Region assigned at provisioning; per-tool key in a regional KMS | The AI called an API that stored data somewhere |
| "We deleted it, completely" | Crypto-shred: destroy the key, invalidating backups and replicas at once | Logs, caches, third-party services nobody inventoried |
| "Only these roles reach this" | Authz compiled to RLS; every allow **and** deny logged | Auth logic is per-app code never audited |
| "Every third party touching your data" | Declared egress **enforced by proxy** | The AI can `fetch()` anywhere |
| "Exactly who was affected" | A SQL query | Unanswerable across 8M codebases |

**Genuinely eliminated by construction:** OWASP **A03 injection** (no generated SQL; CEL is not executable code) and **A08 supply chain** (no arbitrary dependency installation — this closes the npm vector per-tool codegen inherits by design). These two hold cleanly: the vulnerability class has nowhere to live.

**Concentrated, not eliminated** — into one hand-written, audited, fleet-patchable surface: **A02** crypto, **A05** misconfiguration, **A07** auth failures. A tool cannot implement its own login, so a per-tenant auth flaw is impossible — but a flaw in *our* login is every tenant at once. That is the same trade named below under correlated risk, and it is worth stating plainly rather than filed under "eliminated." The honest claim is stronger: authorization exists in exactly one place, that place is audited, and it can be patched fleet-wide in hours.

**Still requires review:** intent-level access control (the model may declare over-broad but intra-tool policy), business-logic errors, our own component vulnerabilities (but we patch fleet-wide in hours), and prompt injection — mitigated by a dual-LLM quarantine for ingested content, not eliminated.

**The commercial turn:** compliance as a *feature*. The dry cleaner who builds a customer intake tool becomes a **data controller who doesn't know she is one.** We can auto-generate her privacy notice and ship DSAR export/delete as platform primitives — because we generated the schema. No competitor can. And a signable DPA is what a franchisor's counsel asks for before broadcasting us to 500 units.

**The inverse risk, owned honestly:** fleet homogeneity means one bad component patch is every customer's incident simultaneously. Mechanisms, not intentions — numeric rollout rings (internal → 1% for 72h → 10% → 50% → GA) with automatic halt on cross-tenant telemetry anomaly, a continuous RLS-escape fuzzer in CI, and a fleet-patch rollback plan rehearsed before the first fleet patch.

---

# PART IV — THE BUSINESS

## 17. Business model

**$29 first tool · $19 additional · $12 at tools 5+.** One invoice line: *"3 tools — $67/month."* Annual default.

- **People are free. Tools are paid.** Unlimited members and viewers. A 5-person business on 8 SaaS products at $30/seat pays ~$1,200/month; here, $67. This is the structural break from SaaS — and the cheapest differentiator available.
- **A generous, legible allowance:** 20 changes per tool per month. **Repairs are always free and always ours** — we never bill our own model's retries. Hitting the cap starts a conversation, never a bill.
- **An underwriting rule:** we may decline or re-tier a tool we cannot keep alive at the price. An insurer that cannot decline a risk is not an insurer.
- **Export, committed publicly:** all data as CSV/JSON, self-serve, free, every plan, forever; the ToolSpec as readable YAML. *"Your data is always yours; the tool runs on us."* We price on uptime, not hostage-taking.
- **Free tier:** first tool free for 30 days — time-capped, not capability-capped. Free generation runs as a **CAC line**: budgeted, cohort-attributed, circuit-breakered.

**Why not credits:** every competitor prices in credits because none can predict per-app cost — so **the customer pays for the model's failures.** It is the loudest complaint in the category. The incentive inversion is the pitch: *we get paid when your tool works, not when it breaks.*

---

## 18. Market

The $300–400B SMB-SaaS TAM is **retired.** It is a displacement number, and we displace nobody — she keeps her POS and her payroll; the tracker replaces a **whiteboard**. This is new spend, sized bottom-up in revenue terms.

| | Conservative | **Base** | Aggressive |
|---|---|---|---|
| NA qualifying operators | 20.0M | **20.0M** | 20.0M |
| Category attach at maturity | 5% | **10%** | 18% |
| Tools per paying customer | 1.8 | **2.6** | 4.0 |
| **NA SAM (annual revenue)** | $324M | **~$1.2B** | ~$5.0B |
| **Global revenue TAM** | $2.5B | **~$7B** | $23B |
| **SOM year 5** | $14.6M | **~$100M ARR** (169K customers) | $696M |

*These are computed at the prior $19 blended price and are being re-derived at the current ladder; the effect is directionally positive (~+20% ARPU). See [OPEN-DECISIONS.md](OPEN-DECISIONS.md) D4.*

**The finding that matters more than the size: LTV swings 9.4× ($107 → $1,011) as Day-90 Alive Rate moves from the category baseline (0.35) to best case (0.85), on identical pricing.** Retention *is* the valuation. That single table is why the maintenance layer is the company and not a feature.

### Two worlds

| | **World 1 — Platform** (≥30% build a 3rd tool) | **World 2 — Utility** (2–3 tools forever) |
|---|---|---|
| Customers for $100M ARR | ~146K | ~209K |
| Net revenue retention | 105–120% | 85–95% |
| Growth mechanics | New logos + expansion | **New logos only, forever** |
| Likely multiple | 8–12× ARR | 4–6× ARR |

**On current evidence, World 2 is more likely** — the micro-business job set is finite, ultra-specific tools *close* jobs rather than opening the next, and Glide's own 1-app/3-app/unlimited price ladder is the tell. World 2 is not failure; it is a different company with front-loaded pricing and acquisition-dominant GTM. The SAM differs only ~30% between worlds; the *mechanics* and the multiple differ enormously.

---

## 19. Distribution

**Base44 was worth ~$3.5M ARR standalone and ~$150M inside Wix.** The product did not get 40× better in eighteen months — it got attached to distribution. That is the most instructive fact in this category, and it means distribution is a Phase 1 problem, not a Phase 4 one.

1. **Franchise systems first** — ~800K US units, 1–10 staff each, near-identical operating procedures across a system, and a franchisor with both a mandate and a broadcast channel to every unit. One relationship is thousands of near-identical deployments of the same blueprints, which also concentrates the coverage problem into its easiest form. **The founder operates a CodeNinjas franchise and has direct access.** One signed LOI or paid pilot is the pre-seed milestone.
2. **Bookkeepers and accountants** — the actual trusted advisors of micro-business; each touches dozens to hundreds of operators.
3. **Segment C aggregators** — dioceses, school districts, HOA management companies, nonprofit associations.
4. **POS and accounting marketplaces** later — Square, Toast, QuickBooks, Xero. They are also the likely acquirers.
5. **The share loop** — real but supporting. Every tool shared with 2–4 coworkers is zero-CAC exposure with a role and a daily reason to return; it is *measured*, not assumed, because invitees are employees rather than buyers.

**Paid acquisition is not in the year-one plan.** It is unaffordable below D90AR 0.70 and unnecessary above a working partner motion. The true incumbent, worth naming: **"no software at all"** — the whiteboard, the notebook, the group chat. That makes this category-creation GTM, which is precisely why it runs on partners rather than search.

---

## 20. The path — evidence before platform

*The single most important structural decision: the four tests that determine whether this is a company run **before** the irreversible engineering, not after. The direct experiment cost is ~$40K inside a ~$350–500K funded phase that also carries founder compensation, rented infrastructure, and the legal perimeter — against ~$4M to learn the same things after building the platform.*

*What Phase 0 genuinely produces, and what it only estimates: E0, E1 and E2 are real measurements — abandonment cause, coverage, and the third-tool rate need no platform. E3 is partly estimated: generation and support cost are measured directly, but runtime cost per tool is modelled, because no shared interpreter exists yet to measure. And a concierge cohort flatters D90AR, because a human is quietly fixing things. Both are stated in the Phase 0 report rather than discovered in diligence.*

### Phase 0 — Concierge (months 0–4, ~$350–500K)

No platform. A chat number and a PWA; tools hand-assembled behind the curtain on rented infrastructure; real isolation, real permissions, full telemetry and a shadow cost ledger from message one. **Every manual intervention is logged as a future automation ticket with an estimated cost — the concierge is the platform's requirements spec.**

| Test | Design | Gate |
|---|---|---|
| **E0 · Abandonment autopsy** | 25 builder-community + 25 field-recruited abandoners, **reported separately**; pre-registered codebook, κ ≥ 0.75; categories: *(a) it broke · (b) stopped needing it · (c) slower than my old way · (d) couldn't extend it · (e) maintaining it cost more than it saved.* Plus a causal arm — proactive-maintenance vs. break-fix cohorts | **(a) < 30% → the maintenance thesis is wrong**, redesign around usefulness *before any platform code*. **(e) > 25% → the enemy is fiddling, not breakage.** Also decides the co-founder |
| **E1 · Coverage** | 500 verbatim requests across five weighted streams; two independent raters, κ ≥ 0.75 as an admissibility precondition | **≥70%** → freeze architecture · 55–70% → expand and re-measure · **<55% → constrained thesis dead** |
| **E2 · Third tool** | 100+ activated owners, 90 days, **split-arm on workspace** (half get tools 2–3 on shared entities) | **≥30% build a 3rd tool** → platform business · <30% with D90AR >55% → **mandated pivot to utility model** (not a kill) |
| **E3 · Cost & touch** | Shadow ledger per tool: generation, edits, runtime, support minutes | Median GM ≥65%, p90-account GM ≥20% |

**Maximum loss on a dead thesis: ~$500K and seven months — not $4M and two years.**

### Phase 1 — The factory and the survival spine (months 5–12)

40–60 components; the constrained generator; health engine, failure taxonomy, recovery ladder; fleet recompile in CI; billing on empirical COGS. One geography, one channel, one vertical.

**Ships the public proof:** one real vulnerability or dependency break remediated across **100% of live tools in a single push**, zero user action, with a write-up — plus a measured head-to-head against Replit App Monitoring on *mean time to unattended repair*. That single event is worth more market credibility than any amount of early ARR.

**Explicitly not built:** open generation, WhatsApp, native apps, enterprise anything, autonomous rollback on stateful tools.

### Phases 2–4

**Shareable by default** (13–18): invite flows, partner integration, template gallery from real anonymized tools. → **Trust as product** (19–24): public alive-rate dashboard with third-party attestation, SLA with service credits, SOC 2 Type I. → **Widen** (25+): **library expansion only — the invariant never relaxes**; India/WhatsApp entry as a deliberate second product decision.

---

## 21. Metrics

**North star: Net Living Accounts** — accounts with ≥1 tool receiving a **human, non-owner** session in the trailing 7 days. Owner-only and automated traffic excluded; that exclusion is the point.

**Published truth metric: Day-90 Alive Rate.** Audit-proof: cohort frozen at day 14 in a hash-chained manifest; deleted-after-activation counts dead; suspended-for-nonpayment counts dead; annual third-party attestation. Natural ceiling ~70–75% — some tools legitimately finish their job. **Category baseline we attack: 10–15%.**

**The most important internal number for twelve months:** involuntary vs. voluntary tool death. The involuntary share *is* the measured size of the wedge — and failure classification cannot be retrofitted onto a live cohort, so it is instrumented before user one.

| | M6 | M12 | M24 |
|---|---|---|---|
| Day-90 Alive Rate | 45% | 55% | 65% |
| Coverage rate | 60% | 75% | 88% |
| Auto-heal rate | 40% | 70% | 85% |
| Human touches / living tool-month | 0.80 | 0.25 | 0.05 |
| Share rate (2+ users by day 30) | 30% | 45% | 55% |
| Cross-tenant incidents | **0** | **0** | **0** |

---

# PART V — RISKS

## 22. Kill criteria

| # | We stop if | Threshold | Date |
|---|---|---|---|
| **K0** | Maintenance thesis false | "it broke" < 30% of abandonment | **Sep 2026 — before platform code** |
| **K4** | Neither habit nor utility | 3rd-tool < 15% **and** D90AR < 45% | **Dec 15, 2026** |
| **K2** | Coverage fails | Live coverage < 55% | Mar 31, 2027 |
| **K1** | Tools don't stay alive | D90AR < 35% at ≥2,000 tools | Jun 30, 2027 |
| **K7** | No channel | No arm with CAC payback < 18 months | Jun 30, 2027 |
| **K3** | Healing doesn't scale | Auto-heal < 55% frequency-weighted | Sep 30, 2027 |
| **K6** | Trust failure | Any cross-tenant breach | Any time |

**Not a kill — a mandated pivot:** third-tool < 30% while D90AR > 55%. That is a healthy per-tool utility business. Pricing front-loads, expansion revenue is struck from the model, acquisition becomes the entire company. **A founder who confuses that outcome with failure will overspend on retention that was never the constraint.**

## 23. Honest ceilings

| Scenario | Outcome |
|---|---|
| **World 1, executed well** | $250–450M ARR by year 7–8, 400–700K customers → **$2–5B enterprise value** |
| **World 2 (utility)** | $60–120M ARR, 150–250K customers, NDR 85–95% → **$250–700M** |
| **Most probable on adequate execution** | **$80–200M strategic acquisition** — Shopify, Square, Intuit, GoDaddy, or Wix |
| **If D90AR < 0.45** | No affordable acquisition channel exists at any scale. The thesis is dead |

World 2 is an excellent founder outcome and below a fund's $10B-return bar. That should be said out loud before an investor discovers it.

**The genuinely large second act,** for which architecture is reserved: selling the fleet-reliability layer as infrastructure *beneath* other builders' output. If Lovable and Replit generate millions of apps nobody can maintain, the maintenance layer has a second customer — them.

## 24. What could still kill this that isn't on the list

- **Platform absorption** — Google ships durable multi-user Opal apps free. Our answer: platforms commoditize creation but do not sign warranties to consumers. Their free tier is our top of funnel.
- **Incumbent bundling** — Wix/Shopify/Intuit bundle a builder into an existing subscription. This is the Base44 lesson repeating, and the answer is a channel partner signed early.
- **Replit ships autonomous application** — the 6–9 month lead closes. Their support economics at 50M users make it punishing; ours are cheap by construction. Move fast.
- **Small software is intrinsically low-frequency** — the biggest silent risk, and the reason K4 fires in December rather than year two.
- **One security incident ends the brand** — which is why the constrained model is a principle, not a phase, and why an independent authz penetration review is a condition of the seed.

---

# PART VI — TEAM AND ASK

## 25. Team

**The co-founder decision is made by E0 data, not preference.** Breakage ≥40% of abandonment → a **systems/application-security co-founder** who has personally built and been on call for a multi-tenant authorization layer; the pitch is *"trust us with your data,"* and a product résumé does not underwrite that alone. Below 30% → a **GTM co-founder** with SMB self-serve experience at 10K+ customer scale. **On the cap table before the round, not in a hiring plan.**

Then, in priority order:

| # | Role | Why this one |
|---|---|---|
| 1 | Founding engineer — runtime & reliability | The moat is survival; build what competitors can't retrofit. *Has carried a pager; can name their worst outage and the structural fix* |
| 2 | **Component Librarian** | A named, permanent role — owns the library, the constraints, and the invariant. Coverage is the input metric that gates everything |
| 3 | Product engineer — conversational surface | Activation and time-to-first-real-use live here |
| 4 | **Head of Tool Health** | The non-obvious hire, deliberately ahead of security. **In a managed service, support operations is a product function** — every escalation becomes a component fix |
| 5 | Product security engineer | Hire 5, not 8. One Moltbook-class incident ends the positioning permanently |
| 6 | Growth engineer — distribution | Base44's lesson: distribution capability cannot arrive in Phase 4 |

**Founder, for diligence:** solo founder; Head of Product day job with an IP-clearance position documented before the raise; direct SMB operating access through a CodeNinjas franchise — the distribution asset named in §19; full-time upon funding.

## 26. The ask

**$350–500K pre-seed**, funding Phase 0 in full: the four experiments, the concierge cohort, the coverage corpus, the legal perimeter, and the identity design. Kill gates K0 and K4 both fire inside this envelope.

**Seed in Q1 2027, raised against evidence rather than narrative:** the autopsy number, the coverage number, the third-tool number, the cost and touch numbers, one signed distribution LOI, and a named co-founder. Sized to Phases 1–2. If the evidence says World 2, the raise is sized and structured for a utility business honestly, rather than force-fitting a platform story.

---

## 27. The invitation

We are looking for a small group of people bored with the current shape of AI products who want the harder problem: not making software easy to create — that happened — but making it safe to **depend on** for people who have never had software of their own.

The problems are unglamorous. Multi-tenant isolation. Migrations on live data. Failure taxonomies. Cost ledgers. Saying no to the request that would break the fleet. They are not the problems that make demos; they are the ones that decide whether a shop owner can trust the system with her business.

We are not building a better chat window, and we are no longer even building a factory. We are building the **utility** — the layer that keeps a billion small tools alive.

---

*Companion documents: [product-technical-spec.md](product-technical-spec.md) · [investor-panel-verdict.md](investor-panel-verdict.md) · [DECISION-LOG.md](DECISION-LOG.md) · [OPEN-DECISIONS.md](OPEN-DECISIONS.md) · [competitive-analysis.md](competitive-analysis.md) · governance in [CLAUDE.md](CLAUDE.md) and [canonical-facts.yaml](canonical-facts.yaml)*
