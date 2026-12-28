# XYZ

**Software that performs a defined block of work, not another system of record.**

XYZ takes over one high-volume, high-friction block of administrative work in a small business — the path that controls getting paid or staying compliant — and runs it end to end across the systems that business already uses. Canada first. Priced as a package per vertical, at about 20% of the annual hours that block consumes.

**Stage:** pre-seed. One prototype built against our own Code Ninjas centre. One customer interview done. Nothing sold.
**Plan status:** **MASTER-PLAN v6.0** (founder redraft, 2026-08-06) is canonical.

> ### Status, December 2026
>
> **Deliberately held, not abandoned.** Design work is complete through [BLOCK-DECISION.md](BLOCK-DECISION.md), the sheet that gates the build. Five of its six lines are filled. The sixth, whether we have permission to submit on the customer's behalf in the chosen vertical, is unverified, and the product's core action depends on it. Building past an unverified permission question was the expensive mistake available here, so the build is held at that gate rather than started on the assumption.
>
> What exists: the plan, the design brief and its ten non-negotiables, the three synced build documents in [product/](product/), a verified eight-competitor landscape, one prototype against the founder's own Code Ninjas centre, and one structured customer interview that falsified the primary hypothesis.
>
> What does not: a shipped product, a customer, or revenue. **The honest gap is interview volume.** One conversation is not enough to decide on, and round two of that conversation, plus interviews in the remaining verticals, is the next move whenever this resumes.

> ## ⚠️ How to not get misled by this repository
>
> This corpus has been through **three products**: a fleet of self-serve tools sold at $29/$19/$12 (v1–v3), a cross-system assistant sold on labour hours (v4–v5), and the current one (v6.0). Older documents are kept because their *reasoning* is often still good, but their product, prices, verticals and competitors are not.
>
> **The rule: MASTER-PLAN v6.0 wins every disagreement.** Every other document now carries a header saying which plan version it was written against:
>
> | Header | Meaning |
> |---|---|
> | ✅ **Conforms to v6.0** | Safe to quote |
> | ⚠️ **Written against v4.1–v5.0** | Parts still valid, parts stale — the header says which |
> | 📄 **Record** | Evidence or a teardown; does not go stale, but may reference dead mechanisms |
> | 🗄️ **Historical** | Superseded. Read for reasoning only, never quote |
> | `archive/` | Dead. Do not cite at all |
>
> **If a document has no header, treat it as unverified.**

---

## Start here

| # | Document | Time | Read it for |
|---|---|---|---|
| **0** | **[BLOCK-DECISION.md](BLOCK-DECISION.md)** | ~5 min | 🟡 **DRAFTED 2026-08-29, awaiting your signature.** Block chosen: **dental practices and clinics, Canada — the claim rejection-and-recovery queue.** Five of six lines are filled; **§5 submission permission needs an afternoon of verification** before it can be signed |
| **1** | **[MASTER-PLAN.md](MASTER-PLAN.md)** | ~10 min | ✅ **The plan.** Thesis, problem, what we do, why it works, who we serve, competition, money, what we must prove |
| **2** | [INVESTOR-MEMO.md](INVESTOR-MEMO.md) | ~5 min | ✅ The 2-page derivative. Note the `[ask]` placeholder — that is D6 |
| **3** | [interviews/](interviews/) | ~15 min | 📄 The only real outside evidence we have. One conversation, no numbers yet |
| **4** | [OPEN-DECISIONS.md](OPEN-DECISIONS.md) | ~10 min | The calls only the founder can make |
| **5** | [DESIGN-BRIEF.md](DESIGN-BRIEF.md) | ~15 min | ✅ **Product and technical principles.** Ten non-negotiables, authority-before-UI, platform/package boundary, the engineering topics in order, first 90 days |
| **5b** | **[product/](product/)** | ~20 min | ✅ **The build documents, kept in sync**: [tech requirements](product/tech-requirements.md) · [product & UX](product/product-requirements.md) · [interview guide](product/interview-guide.md). These grow with every QA session |
| **6** | [study-plan.md](study-plan.md) | ~5 min | ✅ **47 concepts from the brief, in learning order**, nine modules. The syllabus before building |
| **7** | [design-gaps.md](design-gaps.md) | ~10 min | ✅ **What the brief does not cover yet** — 16 gaps in three tiers, and the research agenda |
| **8** | [competitors/landscape.md](competitors/landscape.md) | ~10 min | ✅ All eight competitors verified, with what verification changed |
| **10** | [CHANGELOG.md](CHANGELOG.md) | — | What changed and why. **Entry 3.0 is the v6.0 redraft** |

**If you have ten minutes:** MASTER-PLAN only. It is now short enough to read in one sitting.

---

## What v6.0 changed

| | v5.0 | **v6.0** |
|---|---|---|
| Verticals | Insurance, restoration, daycare, real estate, franchises | **Clinics/dental, childcare, insurance brokerage, mortgage brokerage, restoration — Canada first** |
| Franchises | Vertical #1 | **A practical entry point, not a vertical** |
| Real estate | In | **Out** |
| Pricing | "We will not publish a price we haven't charged" | **~20% of average annual hours saved, as a package price** |
| Interface | One messaging thread | **A simple web app** |
| Proof mechanism | Backtest against history, then shadow | **Shadow → suggestions → limited autopilot** |
| DojoOS | Cited as evidence | **Not cited** |

---

## Open, and owed

- **D6** the ask · **D7** DojoOS outcomes (still unpublished) · **D9** buyer-facing document · **D10** the name — "XYZ" is Block's NYSE ticker, and Block owns Square
- ~~Verify the five new competitors~~ **Done.** All eight are real and accurately described ([landscape](competitors/landscape.md)). Two findings came out of it: **Tali AI sits in our first-listed vertical**, in Canada, with SOC 2 Type II and Canadian data residency already in place — the Focal situation repeating — and **Pace owns the AOP mechanism** at $46M and 250,000+ completed workflows.
- **Validate the 20% pricing rule** and the average-hours figure it multiplies. Neither is established.
- **Round 2 with the financial planning firm** — round 1 produced no hours, no dollars, and no answer to the two-week ask.

---

## Repo map

```
MASTER-PLAN.md              ← ✅ canonical (v6.0). Start here.
DESIGN-BRIEF.md             ← ✅ product + technical principles (CPO/CTO)
design-gaps.md              ← ✅ what the brief does not cover; research agenda
study-plan.md               ← ✅ the 47-concept syllabus, in learning order
product/                    ← ✅ tech reqs · product+UX reqs · interview guide (kept in sync)
INVESTOR-MEMO.md            ← ✅ the 2-page derivative

BLOCK-DECISION.md           ← 🟡 dental/clinics, claim rejection-and-recovery. §5 open
customer-interviews.md      ← 📄 the interview instrument, re-targeted to v6.0's verticals
dojo-os.md                  ← 📄 record of the prototype

interviews/                 ← 📄 field evidence. Does not go stale
competitors/                ← 📄 teardowns (focal.md verified)

FEEDBACK-LOG.md             ← 📄 outside signal, verbatim
OPEN-DECISIONS.md           ← the founder's calls
DECISION-LOG.md             ← every question, answer and status
CHANGELOG.md                ← version history (3.0 = the v6.0 redraft)

canonical-facts.yaml        ← source of truth for load-bearing claims
CLAUDE.md                   ← change protocol. Read before editing anything
tools/check_consistency.py  ← the linter

archive/v5-era/             ← 🗄️ v5.0 specs + the v5 review. Superseded by DESIGN-BRIEF.
archive/tools-era/          ← 🗄️ the $29-per-tool product. Do not cite.
archive/                    ← 🗄️ earlier provenance. Do not cite.

No .docx or .pdf is committed — markdown is the deliverable, rendered on request only.
```

---

## Governance

```bash
python3 tools/check_conformance.py --strict    # stale IDEAS  — headers + retired strategies
python3 tools/check_consistency.py --strict    # stale VALUES — numbers that changed
```

Two checkers because there are two failure modes. A number goes stale when it changes; an **idea** goes stale when a plan version retires it, and that one is what makes an AI session confidently rebuild a dead strategy. The conformance checker enforces that every document declares which plan version it was written against, and that no canonical document carries a retired idea.

**Never edit a load-bearing claim in a document.** Edit `canonical-facts.yaml`, follow `propagates_to`, run the linter, log it in CHANGELOG. Protocol in [CLAUDE.md](CLAUDE.md), which future AI sessions in this directory load automatically.

**Both are clean as of 2026-08-06.**
