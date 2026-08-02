# The Small Software Company
### The case — for investors and the founding team
**Version 1.0 · August 2026 · Start here. This document is self-contained.**

---

## 1. In one paragraph

A small business owner describes a problem in plain language — *"I need to know when we're running low on oat milk"* — and ninety seconds later she has a working tool, shared with her two staff, that she never has to maintain. We do not generate code. Every tool is assembled from a library of components we wrote, reviewed, and operate — which means one patch fixes every customer's tool at once, the AI never writes the security layer, the cost of running a tool is 5× lower than anyone else's, and we can promise something no competitor can: **it keeps working, and we own that.**

---

## 2. What changed, and what broke

**Creation is solved.** Lovable ($500M ARR, ~$12B), Replit ($525M ARR, $9B), Base44 ($150M ARR inside Wix), Google Opal free inside Gemini. In three years, describing software and receiving it went from impossible to commodity. 84% of AI coding tool users now have no engineering background.

**And then the market told us what's actually missing.**

| Signal | Value |
|---|---|
| AI-coding traffic, 12-week swing (early 2026) | **−76%**; Lovable +207% → −37% |
| Non-technical user lifecycle | Excitement wk 1 → doubt wk 3 → **abandonment by month 2** |
| AI-generated code shipping with vulnerabilities | **45–62%** (Veracode, OX Security) |
| AI apps containing a hardcoded secret | **72%** (avg 5.1 each) |
| AI-traceable CVEs, Jan → Mar 2026 | **6 → 15 → 35 per month** |
| Cost to *maintain* a "$20/month" tool by day 90 | **~$200/month** |
| Frontier code that is both **secure and functional** | **24–36%** (post-review: 47–56%) |

Two breaches make it concrete. **Moltbook** (Jan 2026): a founder built an AI social network without writing a line of code and exposed **1.5M API tokens and 35,000 email addresses.** **Tea App**: 72,000 user images and 1.1M private messages — both through missing access controls.

**The creation land-grab produced a graveyard.** Everyone learned to build. Nobody learned to keep it alive.

> The industry spent two years and billions making creation free, and produced a market where 84% of users are non-technical and most quit within eight weeks — not because the tool was never built, but because **nothing kept it running.**

---

## 3. Who we serve — precisely

**Small Software:** high individual value, ultra-low user count (1–5 people), highly specific. The tool no software company will ever build for you because there are only three of you who need it.

| Segment | NA size | The job | Role |
|---|---|---|---|
| **A. Micro-employer, 1–9 staff** — trades, salon, café, daycare, service firms | ~5.8M | Jobs, inventory, shifts, deposits, client history — currently on a whiteboard or an unusable spreadsheet | **Commercial core.** ~$730/yr, best retention, the only segment that exercises multi-user |
| **B. Primary-income solopreneur** | ~12.7M | Client tracker, invoice chaser, intake, proposals — consolidating 5–15 subscriptions | **Learning engine.** Cheapest to instrument; weakest LTV (the *business* churns) |
| **C. Ops person in a small org** — church admin, school coordinator, HOA, nonprofit | ~1.4M | Sign-ups, rosters, approvals | **Distribution unlock.** The only segment with pre-aggregated buyers |

**Not our user:** developers, founders building products, anyone whose first word is *"app."* If they say "app," they are Lovable's. If they say *"I need to keep track of…"* they are ours.

**The scope boundary, because the pitch is ambiguous without it:**

> **We build the tool a business runs *with*. We do not build the platform a business is built *on*.**

Caps are architectural and declared in every tool: **≤25 members, ≤50,000 rows, ≤5 GB.** Beyond that, a tool graduates to a dedicated shard (<0.5% expected); a request arriving already needing more is refused with a redirect to Replit. This is deliberate — the entire cost structure works *only* because the workloads are tiny.

---

## 4. The one bet

> **A tool assembled from a platform-owned, security-reviewed component library — never from generated code — can cover enough of what micro-businesses need (≥70% of first requests) while staying homogeneous enough that one patch fixes every customer's tool at once, one failure taxonomy covers the whole fleet, one price can be honestly promised, and the AI never writes the security layer.**

Everything else is a consequence:

| Consequence | Why it follows |
|---|---|
| **Fleet patchability** — patch one component, fix 100,000 tools, zero user action | Tools are manifests over shared components, not snowflake codebases |
| **Autonomous repair** — a finite failure taxonomy machines can work | Bounded components → bounded failure classes |
| **A survivable flat price** | Constrained assembly moves LLM cost from ~$3.00 to ~$0.60/tool-month, and makes it *predictable* |
| **Security by construction** | The model has no syntax in which to write an auth check, a SQL string, or a secret |
| **Permissions that generation cannot bypass** | Roles compile to database policies *beneath* the generated layer |

**The architectural invariant, in writing:** *No tool ever executes code outside the fleet-patchable component library.* It has a named owner and a pre-decided answer to the first exception request: **no**, with a referral to a competitor. If we ever ship per-tool codegen, we are Lovable with worse distribution.

**The durable claim:**
> **"When a flaw is found — by anyone, in anything — we fix every customer in one push. They send a blog post."**

**The claim a buyer repeats:**
> **"The AI decides WHAT your tool does. It never decides HOW your data is protected."**

*Order matters. The first is the argument; the second is the packaging.*

---

## 5. Why constrained wins here — the load-bearing argument

*The most common objection is not technical. It is: "the market is going toward 'build anything,' and you're betting against it." The answer is cost and complexity, and it is arithmetic.*

### We are not betting against "build anything." We are betting it doesn't reach this customer.

That market is solved, well-funded, and converging on free. Entering it means competing on model quality against 10–100× our capital. It is the most crowded position in software — and it is empirically broken at the low end (see §2).

### The cost argument

| Per tool-month | **Open generation** | **Constrained assembly** |
|---|---|---|
| Generation, amortized incl. failed retries | ~$0.60 | ~$0.35 |
| **LLM for changes + repair loops** | **~$3.00** | **~$0.60** |
| **Idle runtime** | **~$4.53** (container per app) | **~$0.12** (row in a shared interpreter) |
| Database, storage, monitoring | ~$2.10 | ~$0.70 |
| Failure surface | unbounded | 10 enumerable classes |
| Patch cost | **O(customers)** | **O(defect classes)** |
| **Total COGS** | **~$7.35** | **~$1.30–2.20** |

On a $29 product that is roughly ~25% versus ~75% gross margin.

**The empirical proof is public:** backing Base44 out of Wix's Q1 2026 financials implies a **standalone gross margin under 30% — while charging metered credits that pass cost through to the user.** The open path does not clear for the category leader, subsidized, with the cost passed on.

> **You cannot serve a three-person business at $29/month with open generation. The constraint is not a preference — it is what the arithmetic permits.**

### The complexity argument

Willingness to absorb complexity scales with payoff. A developer absorbs a lot, because the payoff is a business. A dry cleaner absorbs approximately zero, because the payoff is twenty minutes a day. **At this end, optionality is a tax.** The product that wins removes decisions.

### The pattern investors already recognise

| Unconstrained | Constrained | Bigger business |
|---|---|---|
| Photoshop | Instagram | Instagram |
| HTML + hosting | Squarespace / Wix | Wix |
| Postgres | Airtable | different market entirely |
| Final Cut Pro | TikTok | TikTok |

The constrained product isn't *behind* on a trend line. It's a different market that opens **because** the unconstrained one exists and is too hard.

### The trend argument, inverted

As models improve, generation commoditizes — which moves differentiation **from generation to operation.** Better models make this position *stronger*: they commoditize the axis we aren't competing on, and produce more deployed software someone must keep alive.

### The honest counter, stated first

If free platform tools cover the *simple* half of use cases, our addressable set shrinks to the *complex* half — which constrained assembly handles worst. Not solvable, only measured: **the coverage test must discount jobs Opal already does free.**

---

## 6. How we differ from Replit, Lovable, and Base44

### The structural difference, in one line

> **They produce a codebase per user. We produce a row per user.**

Everything else follows from that, and none of it is a feature decision they can reverse in a quarter.

| | **Replit / Lovable / Base44** | **Us** |
|---|---|---|
| **Unit of deployment** | A codebase | A declarative manifest (`ToolSpec`) |
| **Runtime** | A container or process per app | One shared spec interpreter |
| **Idle cost per tool-month** | ~$4.53 | **~$0.12** |
| **Security fix reaches customers by** | Emailing them a patch to review | **One deploy. Zero user action** |
| **Cost of fixing a defect** | O(number of customers) | **O(number of defect classes)** |
| **Failure space** | Any bug in any program | **10 enumerable classes** |
| **Who writes the auth layer** | The model, per app | **Nobody — it's compiled from a role matrix into database policies** |
| **Support cost curve** | Linear in customers | **Bends — 3 occurrences of a class becomes a code fix** |
| **Scale direction** | **Up** — one app to many users | **Out** — many apps, few users each |
| **Unit economics improve when** | One app gets more users | **More apps exist** |
| **Their user** | Someone with an ambition to build | **Someone with an annoyance to kill** |

### Why they can't follow

- **Lovable's product *is* the codebase.** React/TS + Supabase in your name, migration-friendliness marketed as an advantage over Base44. Constraining generation deletes the thing they sell.
- **Replit is an IDE company** whose identity is "where developers are born." A restricted runtime — no filesystem, no arbitrary network, no package installs, no `eval` — is the negation of a programming environment. They'd have to tell 50M users the thing they came for is switched off.
- **Base44/Wix is the real competitor** — already constrained-ish, already bundled, already non-technical-first, with Wix's SMB distribution. But they just **added code export** to answer lock-in criticism, which moves *away* from homogeneity. Their answer to a fleet-wide CVE is still a blog post.
- **The one they'd all have to accept:** you cannot promise fleet-wide autonomous remediation while also letting users edit and export. **The moat isn't the constraint — it's that we can guarantee the fleet stays homogeneous, and they can't police theirs.**

### What they already shipped that we must respect

Replit shipped **App Monitoring** (Apr 29, 2026) and **Auto-Protect** (Apr 22, 2026): uptime checks, alerts, agent-diagnosed root cause, agent-prepared patches. Four of the five components of "uptime as a product," ninety days before this plan.

**What they cannot ship is the fifth: autonomous application.** Auto-Protect prepares a patch and *emails it for two-click human review* — per-project, opt-in, defaults off — because applying unreviewed patches across 50M snowflake codebases would be fleet suicide. **A dry cleaner will never click "review and republish."**

That distinction is a 6–9 month lead, not a permanent moat. We convert it into distribution or we lose it.

### Our different customer focus, stated plainly

They optimize for **the person building software.** We optimize for **the person who needs a problem to go away and will never think about software again.** That difference shows up in every decision: chat instead of an IDE, components instead of code, a flat bill instead of credits, people free instead of per-seat, and a maintenance promise instead of a download link.

---

## 7. The product

### What it feels like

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

One clarifying question — and it was about *people*, not fields, because multi-user is the thing we cannot retrofit.

Later, from an employee's phone: `2 crates of tomatoes, 40 dollars` → `✅ Tomatoes ×2 crates — $40. Logged 6:42am. [Undo]`

### Three layers

**1 — The experience.** Chat (web + SMS at NA launch) for creation and support; the tool itself is a link/PWA. Multi-user from birth: Owner / Manager / Member / Viewer plus row-level ownership, granted like a Google Doc. *"No accounts"* is an experience claim — no signup form, no password before value — not an architecture claim.

**2 — The workspace.** Shared entities (Customers, Staff, Suppliers, Items) live at the **account** level, referenced not copied. The Job Board and the Invoice Chaser see the same customers. This is the consolidation wedge actually delivered — and it makes tool #3 *cheaper to create and more valuable* than tool #1, which is our one concrete lever on the frequency risk.

**3 — The fleet control plane (the moat).** The component library, its compiler, the health engine, the failure taxonomy, the recovery ladder, fleet-wide patching, and per-tool cost attribution.

### The component framework

The insight: **constrain structure, leave vocabulary free.** Demand over vocabulary ("ingredient," "client," "shift") is an infinite long tail. Demand over *structure* ("record events, aggregate, alert when a number crosses a line") is a power law with ~12–30 heads. Glide needs 540 templates because *Inventory Management*, *Company Inventory*, *Inventory & Orders Tracker* and *Equipment Manager* are four templates and **one structure.**

| Layer | v1 count | What |
|---|---|---|
| **Primitives** | 20 | Field types |
| **Components** | 34 | Data (Ledger, Balance…) · Surface (List, Form, Board, Calendar…) · Logic (StatusMachine, ApprovalGate, ThresholdAlert…) · IO (Notify, Export, PaymentRequest…) · **Governance (always-on, not selectable by the AI)** |
| **Patterns** | 12 | Log-and-Report · Intake-and-Track · Request-and-Approve · Count-and-Alert · Schedule-and-Remind · Roster-and-Assign · Checklist-and-Verify · Directory-and-Lookup · Quote-and-Collect · Score-and-Rank · Match-and-Dispatch · Renew-and-Expire |
| **Blueprints** | 40 | Pre-wired named jobs. Pure config, zero engineering |

**Coverage math:** 12 patterns × pairings × presentation modes ≈ **468 distinct structures** over unbounded vocabulary. Base case: **~62% of first requests served cleanly, ~74% including accepted degradations** — rising to an 88–92% asymptote as the library grows.

**Never a dead end.** When we can't build it: nearest-neighbour offer → decomposition into covered sub-tools → manual bridge → dated waitlist (*only* against a committed roadmap date) → honest redirect to a competitor. **Refusal rate is a KPI (target 8–15%)** — near zero means we're shipping tools we can't keep alive.

---

## 8. Technical design

### The one decision everything follows from

**Generated tools contain no generated code.** The LLM emits a declarative `ToolSpec`; a deterministic compiler turns it into database policies, scheduler entries, and a UI model; one shared runtime interprets it. **100,000 tools are 100,000 rows.**

```
CHANNEL       Web PWA · SMS  (WhatsApp deferred to India)          [BUY]
   ↓
CONVERSATION  Router · intent classifier · slot filling            [BUILD]
   ↓
GENERATION    Intent → Pattern → Schema → Components → CEL rules
              → Permission matrix → VALIDATE → emit ToolSpec       [BUILD]
   ↓
CONTROL PLANE  ← THE MOAT                                          [BUILD]
   Spec registry · compiler · component registry (semver, rings)
   Health engine · failure taxonomy · recovery ladder
   Cost intelligence · fleet recompile in CI
   ↓
DATA PLANE
   Shared spec interpreter · Data Gateway (only path to tenant data)
   Postgres: shared schema, hash-partitioned, row-level security   [BUY: Aurora]
```

**We buy:** sandboxing (Cloudflare Workers / E2B), LLMs, database, telemetry (ClickHouse, Langfuse), messaging, payments. **We build only four things a competitor cannot buy:** the spec compiler, the permission compiler, the Data Gateway, and the health/repair engine.

### The intermediate representation

`ToolSpec` is a **closed language** — every node type comes from the component registry, there is no `code` field, and the only expression surface is **CEL** (non-Turing-complete, provably terminating, statically type-checked). This is what makes *"the AI decides what, never how"* a structural fact rather than a slogan.

```jsonc
"policies": [
  { "entity": "ingredient", "role": "manager", "verbs": ["c","r","u"], "scope": "all" },
  { "entity": "ingredient", "role": "member",  "verbs": ["r","u"], "scope": "all",
    "field_mask": { "u": ["on_hand"] } }     // staff may only update the count
  // every unlisted (entity, role, verb) => DENY, filled explicitly by the compiler
]
```

Before a tool goes live, the platform **auto-generates a conformance suite** that attempts every denied action as that role and asserts a 403. **A tool that has never been proven to deny is never activated.**

### Multi-tenancy and isolation

Shared schema, generic record store, hash-partitioned by `tool_id`, **row-level security forced on from the first migration.** Authorization is evaluated in the Data Gateway *and re-derived in the database*, so cross-tenant leakage requires a Postgres RLS bug, not an LLM bug. That is the right place to concentrate risk.

### Self-healing

Six-dimension health vector computed on a cadence **regardless of usage** (a tool nobody opened in five days still gets checked). Ten enumerable failure classes. A recovery ladder: retry → reroute → spec rollback → component pin → fragment regeneration → human.

**The honest limits, stated up front:** you can roll back code; you *cannot* roll back six days of double-counted inventory. Rollback is always **spec-rollback with data preservation, never data-rollback**, and stateful tools get **forward-fix only**. And no health check can see a total that omits tax — which is why the primary defence is **component invariants** (the money component knows tax, the schedule component owns timezones, writes are idempotent by construction) that make whole categories of error *unrepresentable*.

**Alerts fire on classes, never instances.** One broken tool never pages a human — it opens a heal job. Only component-class, provider, or region failures page. **Pages must stay flat as tool count grows 10×.**

---

## 9. Connectors — the tools have to reach the rest of her business

A tracker that can't email a customer or put a job on a calendar is a nicer spreadsheet. Connectors are also **the single largest cause of silent tool death** (expired OAuth, rotated keys, upstream schema changes) — which is why they are a first-class component family with liveness monitoring, not an afterthought.

### Launch catalog

| Tier | Connector | Why |
|---|---|---|
| **P0 — launch** | **Gmail / Google Workspace** · **Microsoft 365 / Outlook mail** | Send quotes, reminders, receipts. Non-negotiable |
| | **Google Calendar** · **Outlook Calendar** | Appointments, service windows, shift schedules |
| | **SMS (Twilio)** | Reminders to staff and customers |
| | **Stripe** (Connect Standard — *the operator holds the relationship; we never touch funds*) | Deposits, invoices |
| | **Google Sheets / CSV import-export** | The migration path *out of* the spreadsheet she uses today |
| **P1 — 6 months** | QuickBooks · Xero | Bookkeeper channel (§11) needs it |
| | Square · Shopify POS | Where retail/food revenue actually lands |
| | Slack · WhatsApp notify | Team surfaces |
| **P2 — demand-led** | Jobber · Housecall Pro · Calendly · Zapier egress | Coexist with what she already pays for |

### Where Base44 is beatable

Base44 ships one-click connectors for Gmail, Google Calendar/Drive/Sheets, Slack, HubSpot, Salesforce, Notion, LinkedIn, Discord — with Stripe and Twilio via manual API and per-app credentials. **There is no native Outlook or Microsoft 365 connector.**

That is a real opening: a large share of small businesses — trades, clinics, professional services, anyone with an accountant — run **Microsoft 365, not Google Workspace.** Shipping Outlook mail + calendar as a first-class, one-click connector at launch is a concrete, demoable differentiator against the closest competitor, in the exact segment we've chosen as our commercial core.

### How connectors work under the invariant

A connector is a **platform-authored, security-reviewed component** — never model-generated integration code. It declares its capabilities in a manifest, and those declarations are **enforced, not documented**:

```jsonc
{ "id": "connector.outlook_calendar", "version": "1.2.0",
  "capabilities": { "reads": ["entity:appointment"], "egress": ["graph.microsoft.com"],
                    "secrets": ["ms_graph_oauth"] },
  "health_probe": "token_valid && last_call_2xx",
  "on_auth_expiry": "F4 — re-auth request in owner's chat thread" }
```

- **Secrets never enter a ToolSpec.** There is no field for one. Specs carry `secret_ref` handles; values live in a vault, injected at call time, never returned to the model, never logged. This structurally eliminates the *"72% of AI apps contain a hardcoded secret"* class.
- **Egress is allowlisted per connector** and enforced by a forward proxy. A connector that hasn't declared a host cannot reach it.
- **OAuth is brokered by the platform** (via Nango), so tokens are ours to monitor, refresh, and revoke centrally — the operator never handles an API key.
- **Connector liveness is a health dimension**, checked hourly. Expired auth is failure class **F4**: detected before use, surfaced as a one-tap re-auth in her chat thread. This is the class that silently kills tools everywhere else.

**The trade we accept:** a fixed connector catalog means we will sometimes say *"we don't connect to that yet — here's the date."* That is the same constraint that makes everything else work, and the same graceful-degradation ladder applies.

---

## 10. Business model

**$29 first tool · $19 additional · $12 at tools 5+.** Billed as one line: *"3 tools — $67/month."* Annual default.

- **People are free. Tools are paid.** Unlimited members and viewers. A 5-person business on 8 SaaS products at $30/seat pays ~$1,200/month; the same business here pays $67.
- **A generous, legible allowance:** 20 changes per tool per month. **Repairs are always free and always ours** — we never bill our own model's retries. Hitting the cap starts a conversation, never a bill.
- **An underwriting rule:** we may decline or re-tier a tool we cannot keep alive at the price. An insurer that cannot decline a risk is not an insurer.
- **Export, committed publicly:** all data as CSV/JSON, self-serve, free, every plan, forever; the ToolSpec as readable YAML. *"Your data is always yours; the tool runs on us."* We price on uptime, not hostage-taking.
- **Free tier:** first tool free for 30 days — time-capped, not capability-capped. Free generation runs as a **CAC line**: budgeted, cohort-attributed, circuit-breakered.

**Why not credits:** every competitor prices in credits because none can predict per-app cost — so **the customer pays for the model's failures.** It is the loudest complaint in the category and a direct consequence of open generation. The incentive inversion is the pitch: *we get paid when your tool works, not when it breaks.*

---

## 11. Market and distribution

**The old $300–400B SMB-SaaS TAM is retired.** It is a displacement number, and we displace nobody — she keeps her POS and her payroll; the tracker replaces a **whiteboard**. This is new spend.

| | Conservative | **Base** | Aggressive |
|---|---|---|---|
| NA SAM (annual revenue) | $324M | **~$1.2B** | ~$5.0B |
| Global revenue TAM | $2.5B | **~$7B** | $23B |
| SOM year 5 | $14.6M | **~$100M ARR** (169K customers) | $696M |

**The valuation is retention.** LTV swings **9.4×** ($107 → $1,011) as Day-90 Alive Rate moves from category baseline (0.35) to best case (0.85), on identical pricing. That single table is why the maintenance layer is the company.

**Distribution — a partner, not a pipe.** Base44 was worth ~$3.5M ARR standalone and ~$150M inside Wix. The product didn't get 40× better; it got attached to distribution.

1. **Franchise systems first** — ~800K US units, 1–10 staff each, near-identical operating procedures across a system, and a franchisor with both a mandate and a broadcast channel to every unit. **The founder operates a CodeNinjas franchise and has direct access.** One signed LOI is the pre-seed milestone.
2. **Bookkeepers and accountants** — the actual trusted advisors of micro-business.
3. **Segment C aggregators** — dioceses, districts, HOA management companies.
4. POS/accounting marketplaces later — they are also the likely acquirers.

**Paid acquisition is not in the year-one plan.** It's unaffordable below D90AR 0.70 and unnecessary above a working partner motion.

---

## 12. The path — evidence before platform

*The single most important structural decision in this plan: the four tests that determine whether this is a company run **before** the irreversible engineering, not after.*

### Phase 0 — Concierge (months 0–4, ~$350–500K)
No platform. A chat number and a PWA; tools hand-assembled behind the curtain; real isolation, real permissions, full telemetry and a shadow cost ledger from message one. Every manual intervention logged as a future automation ticket.

| Test | Gate |
|---|---|
| **E0 · Abandonment autopsy** — 25 builder-community + 25 field-recruited abandoners, reported separately, pre-registered codebook, κ ≥ 0.75. Plus a causal arm: proactive-maintenance vs. break-fix cohorts | **(a) "it broke" < 30% → the maintenance thesis is wrong**, redesign around usefulness *before any platform code*. Also decides the co-founder |
| **E1 · Coverage** — 500 verbatim requests, two raters, κ ≥ 0.75 | **≥70%** → freeze architecture. 55–70% → expand and re-measure. **<55% → constrained thesis dead** |
| **E2 · Third tool** — 100+ activated owners, 90 days, split-arm on workspace | **≥30% build a 3rd tool** → platform business. <30% with D90AR >55% → **mandated pivot to utility model** (not a kill) |
| **E3 · Cost & touch** — shadow ledger per tool | Median GM ≥65%, p90-account GM ≥20% |

**Maximum loss on a dead thesis: ~$500K and seven months — not $4M and two years.**

### Phase 1 — The factory and the survival spine (months 5–12)
40–60 components, the constrained generator, health engine, failure taxonomy, fleet recompile, billing on empirical COGS. **Ships the public proof:** one real vulnerability remediated across 100% of live tools in a single push, with a write-up — plus a measured head-to-head against Replit App Monitoring on mean time to **unattended** repair.

### Phase 2 — Shareable by default (13–18) · Phase 3 — Trust as product (19–24) · Phase 4 — Widen (25+)
Invite flows and partner integration → public alive-rate dashboard with third-party attestation, SLA, SOC 2 → **library expansion only; the invariant never relaxes.**

---

## 13. Metrics

**North star: Net Living Accounts** — accounts with ≥1 tool receiving a **human, non-owner** session in the trailing 7 days. Owner-only and automated traffic excluded; that exclusion is the point.

**Published truth metric: Day-90 Alive Rate** — cohort frozen at day 14 in a hash-chained manifest; deleted-after-activation counts dead; suspended-for-nonpayment counts dead; annual third-party attestation. Natural ceiling ~70–75% (some tools legitimately finish their job). **Category baseline we attack: 10–15%.**

**The most important internal number for twelve months:** involuntary vs. voluntary tool death. The involuntary share *is* the measured size of the wedge — and it cannot be retrofitted onto a live cohort.

---

## 14. Risks and kill criteria

| # | We stop if | Threshold | Date |
|---|---|---|---|
| K0 | Maintenance thesis false | "it broke" < 30% of abandonment | **Sep 2026 — before platform code** |
| K2 | Coverage fails | Live coverage < 55% | Mar 31, 2027 |
| K4 | Neither habit nor utility | 3rd-tool < 15% **and** D90AR < 45% | **Dec 15, 2026** |
| K1 | Tools don't stay alive | D90AR < 35% at ≥2,000 tools | Jun 30, 2027 |
| K3 | Healing doesn't scale | Auto-heal < 55% | Sep 30, 2027 |
| K6 | Trust failure | Any cross-tenant breach | Any time |
| K7 | No channel | No arm with CAC payback < 18 months | Jun 30, 2027 |

**Honest ceilings, stated before an investor states them:** World 1 executed well — **$250–450M ARR, $2–5B EV.** World 2 (utility: 2–3 tools forever) — **$60–120M ARR, $250–700M.** An excellent founder outcome, below a fund's $10B bar. The most probable outcome on adequate execution is a **$80–200M strategic acquisition** by Shopify/Square/Intuit/Wix. The genuinely large second act: selling the fleet-reliability layer as infrastructure *beneath* other builders' output — architecture is reserved for it.

**On current evidence, World 2 is more likely.** It is a different company — front-loaded pricing, acquisition-dominant GTM — not a failure.

---

## 15. Team and ask

**The co-founder decision is made by E0 data, not preference.** Breakage ≥40% of abandonment → a systems/appsec co-founder who has personally built and been on call for a multi-tenant authorization layer. Below 30% → a GTM co-founder with SMB self-serve experience at 10K+ customer scale. **On the cap table before the round.**

Then: Runtime & Reliability engineer · **Component Librarian** (a named permanent role — owns the library and the invariant) · Conversational-surface engineer · **Head of Tool Health** (support ops as a product function, hired *before* growth) · Product security engineer · Growth/partnerships engineer.

**Ask: $350–500K pre-seed** to fund Phase 0 in full. Seed in Q1 2027 raised against four numbers and one signed distribution LOI — not against a narrative.

---

## 16. The invitation

We are looking for people bored with the current shape of AI products who want the harder problem: not making software easy to create — that happened — but making it safe to **depend on** for people who have never had software of their own. The problems are unglamorous: isolation, migrations, failure taxonomies, cost ledgers, and saying no to the request that would break the fleet.

We are not building a better chat window, and we are no longer even building a factory. We are building the **utility** — the layer that keeps a billion small tools alive.

---

*Deeper material: [master-plan-v3.md](master-plan-v3.md) (full strategy with revision history) · [product-technical-spec.md](product-technical-spec.md) (buildable spec) · [investor-panel-verdict.md](investor-panel-verdict.md) (adversarial review + mitigation register) · [DECISION-LOG.md](DECISION-LOG.md) (every question asked and answered) · [OPEN-DECISIONS.md](OPEN-DECISIONS.md) (what's still yours to decide)*
