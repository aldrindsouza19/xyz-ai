# XYZ AI

**The Small Software Company** — managed small software for micro-businesses. Tools assembled from a platform-owned component library, never generated as code, run as a service that keeps them alive.

> A small business owner describes a problem in plain language and ninety seconds later has a working tool, shared with her two staff, that she never has to maintain.

**Stage:** pre-seed, pre-Phase-0. Nothing is built. The plan is complete; the evidence is not.
**Status:** ⚠️ 4 open decisions and 4 unrun experiments block the seed round. See below.

---

## Start here — reading order

| # | Document | Time | Read it for |
|---|---|---|---|
| **1** | **[MASTER-PLAN.md](MASTER-PLAN.md)** | ~30 min | **The whole thing.** Self-contained: the case, the customer, the one bet, the cost argument, competitive differentiation, product design, technical architecture, business model, market, distribution, roadmap, risks, ask |
| **2** | [OPEN-DECISIONS.md](OPEN-DECISIONS.md) | ~10 min | **The four calls that are yours.** Nothing else moves until these are made |
| **3** | [investor-panel-verdict.md](investor-panel-verdict.md) | ~25 min | What five adversarial investor lenses found, all 21 objections, and the mitigation register with an honest scorecard |
| **4** | [DECISION-LOG.md](DECISION-LOG.md) | ~15 min | Every question asked during development, the answer, and where it landed. **Use this as an index** — if you remember discussing something, it's here |
| **5** | [product-technical-spec.md](product-technical-spec.md) | ~90 min | Buildable detail. For the founding engineer, not the first read |
| **6** | [competitive-analysis.md](competitive-analysis.md) | ~20 min | The August 2026 landscape research the plan is built on |

**If you have 30 minutes:** MASTER-PLAN only.
**If you have an hour:** MASTER-PLAN → OPEN-DECISIONS → the verdict's §2 and §3 (strongest and weakest part).
**Before any external conversation:** all of 1–3, plus resolve D4.

---

## What's blocking

### Four decisions — only you can make them ([OPEN-DECISIONS.md](OPEN-DECISIONS.md))

| | Decision | Why it blocks |
|---|---|---|
| **D1** | Does the escape hatch exist? | The architectural invariant is the wall every other claim leans on. Provisionally enforced absolutely; the alternative is two visibly different product lines |
| **D2** | Is the repair side capped? | The warranty caps *changes* and leaves *repairs* uncapped, customer-classified, with no boundary document |
| **D3** | When does the clock start? | The Dec 15 gate needs a cohort window opening ~Sep 16 — pre-seed unraised, founder part-time. Unreachable as written |
| **D4** | Re-run the money at $29 | **Do this first.** Nothing downstream was recomputed. Max CAC may now be ~$239, inside the PLG band — which would invalidate "paid acquisition is unaffordable," the stated reason GTM is partner-first |

### Four experiments — only evidence closes them (MASTER-PLAN §20)

| | Experiment | Gate | Date |
|---|---|---|---|
| **E0** | Abandonment autopsy | "it broke" < 30% → the maintenance thesis is wrong | Sep 2026 |
| **E1** | Coverage test | ≥70% → freeze architecture; <55% → thesis dead | Oct 31, 2026 |
| **E2** | Third tool | ≥30% → platform business; <30% → utility pivot | Dec 15, 2026 |
| **E3** | Cost & touch | Median GM ≥65%, p90-account GM ≥20% | Dec 2026 |

Plus **one signed distribution LOI** — the panel's condition on the CAC objection, and the single highest-priority open item.

---

## Repo map

```
MASTER-PLAN.md              ← the canonical plan. Start here.
product-technical-spec.md   ← buildable spec (architecture, ToolSpec IR, components, chat model, metrics)
investor-panel-verdict.md   ← adversarial review + mitigation register
DECISION-LOG.md             ← every question, answer, and status
OPEN-DECISIONS.md           ← the four founder calls
competitive-analysis.md     ← Aug 2026 market research
consistency-audit.md        ← raw output of the contradiction sweep

canonical-facts.yaml        ← SOURCE OF TRUTH for every load-bearing number
tools/check_consistency.py  ← linter that enforces it
CLAUDE.md                   ← change protocol (read before editing anything)
CHANGELOG.md                ← version history

archive/                    ← retired. Provenance only, do not cite.
  ORIGINAL_Master_Plan_Revised.docx   the document this all started from
  THE-CASE.md                          consolidated into MASTER-PLAN.md
  master-plan-v3.md                    consolidated into MASTER-PLAN.md
```

---

## Governance — why there's a linter in a strategy repo

This corpus contradicted itself in ~20 places once, because a price change was applied to headlines and never propagated to the operational documents. The fix is mechanical, not a convention:

```bash
python3 tools/check_consistency.py             # report stale values with file:line
python3 tools/check_consistency.py --strict    # exit 1 on any hit
python3 tools/check_consistency.py --unresolved   # what's blocked on a decision
```

**Never edit a number in a document.** Edit it in `canonical-facts.yaml`, follow `propagates_to`, run the linter, fix every hit, log it in CHANGELOG. Full protocol in [CLAUDE.md](CLAUDE.md) — which future AI sessions in this directory pick up automatically.

**Current state:** 22 stale values (most downstream of D4) · 6 facts flagged UNRESOLVED/BLOCKING.

---

## The one bet, for reference

> A tool assembled from a platform-owned, security-reviewed component library — never from generated code — can cover enough of what micro-businesses need (≥70% of first requests) while staying homogeneous enough that **one patch fixes every customer's tool at once**, one failure taxonomy covers the whole fleet, one price can be honestly promised, and the AI never writes the security layer.

**The durable claim:** *"When a flaw is found — by anyone, in anything — we fix every customer in one push. They send a blog post."*

**The claim a buyer repeats:** *"The AI decides WHAT your tool does. It never decides HOW your data is protected."*

**The structural difference:** they produce a codebase per user; we produce a row per user. Idle cost $4.53 → $0.12. Patch cost O(customers) → O(defect classes). They scale *up* — one app, many users. We scale *out* — many apps, few users each.
