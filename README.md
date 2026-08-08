# XYZ

**We do the block of work a small business can't hire for.** One assistant — text, voice note, photo — takes over a defined block of a business's operations end to end: it works inside the systems they already use, builds the small tools those systems don't cover, and runs the routine workflows across all of it, with the owner approving anything that matters.

> *"The incumbent was named Betty and she quit two weeks ago."* — Lassie's founder, on who this category actually competes with. We sell hours, not software.

**Stage:** pre-seed. One prototype (DojoOS) running against our own dojo's real stack. Nothing else built.
**Plan status:** MASTER-PLAN **v5.0** is current and cold-read tested. Eight founder decisions (D6–D13) are open. One external interview done.

> ⚠️ **Read this before anything else.** This corpus pivoted twice. Documents written before **2026-08-06** describe a *different product* — a fleet of self-serve tools sold at $29/$19/$12 with a priced warranty, competing with Lovable and Replit. That product is superseded. The table under "What is current" tells you which documents survived. Do not quote a number or a claim from a superseded document.

---

## Start here — reading order

| # | Document | Time | Read it for |
|---|---|---|---|
| **1** | **[MASTER-PLAN.md](MASTER-PLAN.md)** | ~25 min | **The whole thing.** The problem, what we sell, the competitive map with the platform access matrix, vertical selection, business model, proof owed, risks |
| **2** | [INVESTOR-MEMO.md](INVESTOR-MEMO.md) | ~5 min | What an investor sees. Note the `[ask]` placeholder — that's D6, and it's yours |
| **3** | [context-architecture.md](context-architecture.md) | ~20 min | **Why these verticals.** The counterparty criterion, the HubSpot Context teardown, the L0–L6 context ladder, Sapiom build-vs-buy |
| **4** | [agent-architecture.md](agent-architecture.md) | ~30 min | **What we build.** Ten layers, the four-rung autonomy ladder with shadow mode, agent manifests, backtest-first, weeks 1–12 build sequence |
| **5** | [customer-interviews.md](customer-interviews.md) | ~15 min | **The instrument for the broker/daycare/real-estate interviews.** What Lassie and Probook actually did, and the 90-minute running order |
| **6** | [interviews/2026-08-06-rise-above-finance.md](interviews/2026-08-06-rise-above-finance.md) | ~15 min | **First real customer conversation.** What the block is, what we got wrong, and the finding that threatens the backtest |
| **7** | [FEEDBACK-LOG.md](FEEDBACK-LOG.md) | ~10 min | Outside signal, verbatim. **F5 (the four-reader cold panel) is the highest-signal page in the repo** |
| **8** | [OPEN-DECISIONS.md](OPEN-DECISIONS.md) | ~10 min | **D6–D13 at the top — the calls only you can make.** D1–D5 below are resolved and kept as record |
| **9** | [CHANGELOG.md](CHANGELOG.md) | ~10 min | Entries **1.4–2.0** are the current era, with the reasoning behind every change |

**If you have 25 minutes:** MASTER-PLAN only.
**If you have an hour:** MASTER-PLAN → FEEDBACK-LOG F5 → OPEN-DECISIONS D6–D10.
**Before you build anything:** add context-architecture and agent-architecture.
**Before any external conversation:** resolve D6 (the ask) and D7 (the DojoOS outcome table). Both are gaps a reader will find in sixty seconds.

---

## What is current, what is history

| Document | Status |
|---|---|
| MASTER-PLAN.md · INVESTOR-MEMO.md | **Current (v5.0).** Canonical |
| context-architecture.md · agent-architecture.md | **Current (2026-08-06).** The spec set |
| FEEDBACK-LOG.md · OPEN-DECISIONS.md · CHANGELOG.md · DECISION-LOG.md | **Current as records.** They quote superseded values on purpose |
| dojo-os.md | **Current.** The prototype's own description |
| interviews/ | **Current.** Field evidence, one file per conversation, with the customer's verbatim words |
| competitors/ | **Current.** Teardowns. `focal.md` is the closest competitor found and sits in vertical #1 |
| reviews/ | **Current.** Internal adversarial reads. ⚠️ Simulations, not outside evidence — never cite as something the named person said |
| **archive/tools-era/** | ⚠️ **Moved out of the working set on 2026-08-06.** Everything in here describes the superseded $29-per-tool product. `product-technical-spec.md` §1–3 survive as the substrate reference and are still linted; everything else is history. Do not cite without checking here first |
| archive/ | Provenance only. Do not cite |

---

## What's blocking

**D1–D4 are resolved** (Aug 2–3) and **D5 is decided** (the pivot). The current blockers are **D6–D10**, all opened by the cold-read panel:

| | Decision | Why it blocks | Effort |
|---|---|---|---|
| **D6** | The ask — amount, runway, use of funds | The memo cannot be modelled or forwarded without it | An hour of thinking |
| **D7** | The DojoOS outcome table | Our only real evidence is reported in inputs, not outcomes. Every cold reader asked the same first question. **The credential question inside it is load-bearing** — if DojoOS reaches the franchisor's HubSpot via an unsanctioned token, the authorized-write thesis is unproven even at n=1 | You have the logs |
| **D8** | HubSpot install-rights test | If a franchisee cannot install into the franchisor's portal, cohort #1 is one enterprise sale and the whole GTM sequence inverts. **Highest business consequence of anything open** | An afternoon |
| **D9** | The buyer-facing third document | No price, no data/liability/kill-switch paragraph, no flow in a vertical's own vocabulary | A day |
| **D10** | The name | "XYZ" is Block's NYSE ticker, and Block owns Square — now named as a direct competitor in §3 | A decision |

---

## Repo map

```
README.md                   ← you are here. What is current, what is history
MASTER-PLAN.md              ← the canonical plan (v5.0). Start here.
INVESTOR-MEMO.md            ← the 2-page derivative for investors

context-architecture.md     ← why these verticals; what an agent must know (L0-L6)
agent-architecture.md       ← what we build: 10 layers, autonomy ladder, build sequence
customer-interviews.md      ← the interview instrument (Lassie/Probook teardown + running order)
dojo-os.md                  ← the prototype

competitors/                ← teardowns. focal.md = closest competitor, vertical #1
reviews/                    ← internal adversarial reads. NOT outside evidence
interviews/                 ← FIELD EVIDENCE, one file per conversation
  2026-08-06-rise-above-finance.md        Ivan Chen, insurance/financial planning
  2026-08-06-rise-above-finance-RAW-notes.docx   the original, notes in red

FEEDBACK-LOG.md             ← outside signal, verbatim (F5 = the cold-read panel)
OPEN-DECISIONS.md           ← D6-D13 open; D1-D5 resolved, kept as record
DECISION-LOG.md             ← every question, answer and status. Use as an index

canonical-facts.yaml        ← SOURCE OF TRUTH for every load-bearing number
CLAUDE.md                   ← change protocol. Read before editing anything
CHANGELOG.md                ← version history (1.4-2.0 = current era)
tools/check_consistency.py  ← the linter (5 live documents scanned)
tools/make_docx.js          ← markdown -> docx for the shareable deliverables

archive/tools-era/          ← ⚠️ THE SUPERSEDED $29-PER-TOOL PRODUCT. Do not cite.
  product-technical-spec.md   §1-3 survive as substrate; §4-5 dead
  competitive-analysis.md · investor-panel-verdict.md · EXECUTIVE-REVIEW.md
  MARKET-SIGNALS.md · consistency-audit.md
archive/                    ← earlier provenance. Do not cite.
```

---

## Governance — why there's a linter in a strategy repo

This corpus contradicted itself in ~20 places once, because a price change was applied to headlines and never propagated to the operational documents. The fix is mechanical, not a convention:

```bash
python3 tools/check_consistency.py             # report stale values with file:line
python3 tools/check_consistency.py --strict    # exit 1 on any hit
python3 tools/check_consistency.py --unresolved   # what's blocked on a decision
```

**Never edit a number in a document.** Edit it in `canonical-facts.yaml`, follow `propagates_to`, run the linter, fix every hit, log it in CHANGELOG. Full protocol in [CLAUDE.md](CLAUDE.md), which future AI sessions in this directory pick up automatically.

**Current state:** strict-clean across all 5 live documents.

**Known limit of the linter, stated plainly:** it catches stale *values*, not superseded *concepts*. The registry still carries the tools-era economics ($29/$19/$12 ladder, the 20-change allowance and everything derived from them) as canonical facts, because `archive/tools-era/product-technical-spec.md` still references them. **Those numbers describe the superseded product.** V4.1's position is a suite per vertical priced against hours freed, with no published price until we have charged one. See `econ.v4_pricing_position` in the registry.

---

## The one bet, for reference

> In verticals where a **counterparty has already written the specification, enforces it, and adjudicates every transaction** — insurance brokers on ACORD/CSIO, restoration contractors on Xactimate and carrier program rules, Canadian daycares on CWELCC funding rules, real estate on RESO, franchisees on the franchisor's manual — an agent can be given enough context to do the work correctly, and **the counterparty tells us whether it was right.** That external verdict is what makes autonomy measurable, sellable and safe, and almost no other small-business workflow has it.

**The durable claim:** *"We don't compete with the software you already run. We operate it for you."*

**The claim that closes:** *"We'll run it against your last two hundred files first, and show you how it would have done — before it touches anything."*

**The structural difference:** the platforms' assistants each run the part of the day that happens inside their own system. A business's day crosses five. Nobody else sees across them, and nobody else has the record of what this owner approved, edited and overrode — with the counterparty's verdict attached to each one.
