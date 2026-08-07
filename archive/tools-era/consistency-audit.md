> **RESOLVED — HISTORICAL ARTIFACT (2026-08-03).** Every finding in this audit has been repaired across three fix passes (see CHANGELOG 1.1–2.2 and EXECUTIVE-REVIEW.md §6); the linter now passes `--strict` clean with span-scoped exemptions and registry self-checks. File paths below reference the pre-repo location (`Personal/research/small-software-platform/`) and section numbers reference superseded document versions. Retained for provenance; do not fix from this list.


> ⚠️ **AS OF 2026-08-06: HISTORICAL (tools era, Aug 2026).** This document is the raw contradiction sweep of the **tools-era** corpus. Historical output — it quotes superseded values by design.
> Current documents: [MASTER-PLAN.md](../../MASTER-PLAN.md) (v4.1), [context-architecture.md](../../context-architecture.md), [agent-architecture.md](../../agent-architecture.md). See [README.md](../../README.md) for what is current and what is history.

# Internal Consistency Audit — Three-Document Cross-Check

Files audited (all read in full):
- `/Users/aldrindsouza/Personal/research/small-software-platform/master-plan-v3.md` (283 lines)
- `/Users/aldrindsouza/Personal/research/small-software-platform/product-technical-spec.md` (1,764 lines)
- `/Users/aldrindsouza/Personal/research/small-software-platform/investor-panel-verdict.md` (284 lines)

Section references below use the spec's **document-level section** (1–6) plus its **in-section subsection**, written as `Sec1 §7.2`, because the spec reuses subsection numbers across all six sections — which is itself finding #14.

---

## TIER 1 — Would end the meeting

### 1. The spec's roadmap still ships open generation — the exact thing objection #10 says was deleted

**Location:** spec Sec4 §3, "Phase 4 — Widen the Aperture (Jul 2028 →)", line 1352.
> "**Ships:** semi-open generation gated by an automated guarantee check (a generated component enters the fleet only if it passes the same review bar); India/WhatsApp-native launch; localized pricing."

**Contradicts:** master plan §2 — *"The previous plan's Phase 3 ('progressively open generation') is **deleted**. Widening means **library expansion** … never open codegen."* And verdict №10 (Critical, 4 lenses, status "Fixed"): *"Old Phase 3 is **deleted**; widening means library expansion only."* And the spec's own header line 11: *"No tool ever executes code outside the fleet-patchable component library."*

**Why it's the worst finding:** the panel's single most-supported architectural correction is stated as closed in the verdict, restated as an invariant in the master plan header AND the spec header — and the spec's roadmap still schedules it. It reads as the founder renaming Phase 3 to Phase 4 rather than deleting it.

**Fix:** delete the "semi-open generation" clause from spec Phase 4; replace with "library expansion (components/patterns) only — the invariant does not relax."

---

### 2. The "Tier-1 custom expression escape hatch" violates the written architectural invariant

**Location:** spec Sec1 §5.2 (line 361) and Sec1 §10 (line 563) and Sec1 §11 risk 1 (line 574).
> "| **1 — Custom expression** | ~5% | **Cloudflare Workers for Platforms** — V8 isolates …"
> "| 10–11 | **Tier-1 escape hatch** (Workers for Platforms), second region (IN or EU) |"
> "Below 50%, **pull the tier-1 escape hatch to M5** and reprice the moat thesis"

**Contradicts:** master plan §2 — *"No tool ever executes code outside the fleet-patchable component library … the pre-decided answer to the first exception request is **no**."* And spec Sec1 §2.1 — *"`ToolSpec` is a **closed language** … There is **no `code` field**."*

Also contradicts verdict №10's residual-risk framing, which assumes no such hatch exists.

**Fix:** either (a) state explicitly that Tier-1 isolates run only *platform-authored* component code (never tenant/model-authored expressions), and rename "escape hatch" to "performance tier"; or (b) admit the invariant has a documented exception and say who owns it. Today the two documents assert opposite things about the load-bearing wall.

---

### 3. Three mutually incompatible price ladders, in three documents

| Doc | Location | Ladder |
|---|---|---|
| Master plan | §8, line 158 | **$29 first / $19 additional / $12 at 5+**; example "3 tools — **$67**/month" |
| Spec Sec5 §5 | line 1546, 1552 | "**Recommendation: $19/month per living tool**"; "Volume taper: tools 1–2 at **$19**, tools 3–5 at **$15**, tools 6+ at **$12**"; example "3 living tools — **$57**/month" |
| Spec Sec1 §5.1 / §7.2 | lines 350, 466 | "**Fatal against a $9 price point**"; "vs. **$9/tool-month** → ~86% GM pre-overhead" |

The `$9` figure is from a draft older than either surviving price and appears nowhere else in the corpus. The spec's headline gross margin (86%) is **computed against $9**.

**Fix:** one ladder, restated everywhere. Recompute the §7.2 GM line against the blended realized price (~$22.85/tool at 2.6 tools) → ~94% GM, not 86%. Delete "$9" entirely. Reconcile "tools 5+" (master plan) vs "tools 6+" (spec taper).

---

### 4. The refuted flat-unlimited pricing copy survives verbatim in the spec

**Location:** spec Sec5 §5, line 1549.
> "'Each tool you keep costs $19/month. **Building is free. Fixing is free. Changing is free.** Delete it and you stop paying.'"

**Contradicts:** verdict §3, which names this sentence as **the weakest part of the entire plan** — *"an unlimited-claims insurance contract … FATAL … All 5 [lenses]"* — and master plan §8, which opens by striking it: *"The previous 'flat price per living tool: building free, fixing free, changing free' was an unlimited-claims insurance contract…"*

The DECISION UPDATE at spec line 1433 supersedes the *number* but not the *copy*, and this is customer-facing packaging language a reader will quote back.

**Fix:** replace with the master plan §8 offer text ("20 changes/month, repairs always free and always ours, annual default"). Also add the 20-change allowance to spec Sec1 §2.1 `limits` (which today has only `max_rows`, `max_members`, `ai_calls_per_day` — the pricing primitive has no representation in the IR or in the cost model).

---

### 5. "E1", "E2", "E3" each mean two different things — inside the same documents

Three parallel namespaces collide:

| Token | Meaning A (edges) | Meaning B (experiments) |
|---|---|---|
| **E1** | spec Sec1 §0 line 46: "E1 **Uptime as product**"; spec Sec5 §7 line 1595: "it proves **E1 (uptime as the product)**"; MP §2 line 49: "the old E1" | MP §10 line 197: "**E1. Coverage test**"; verdict §8: "The coverage number (**E1**, Oct 2026)" |
| **E2** | spec line 47 "E2 Constrained generation as trust"; spec line 1542 "**This quantifies E2**"; spec line 1050 "the constrained-generation choice (E2)" | MP §10 line 198: "**E2. Third tool**"; spec §6.14 line 1756: "the **E2 cohort** is split" |
| **E3** | spec line 354 "makes **E3 (flat price)** survivable"; line 477 "the entire point of E3"; line 1050 "argument for **E3 flat pricing**" | MP §10 line 199: "**E3. Cost & touch reality**" |

Verdict №5 is titled *"**E1** was overtaken 90 days before the plan"* (edge) while verdict §8 item 2 says *"The coverage number (**E1**, Oct 2026)"* (experiment) — 200 lines apart in one document.

Plus a fourth scheme: spec Sec4 §2 uses **V1–V5** for the same experiments, and spec Sec1 §11 uses **risks 1–10** for overlapping questions.

**Fix:** retire E-numbering for edges entirely (the master plan already renumbered them 1–5 in §7 without the "E" prefix — finish the job in the spec). Keep E0–E3 for experiments, and delete or explicitly map V1–V5 to E0–E3.

---

### 6. "Five edges" is asserted, denied, and enumerated with four rows

- Master plan §2: *"The previous plan claimed five edges. The investor review demonstrated they are **one bet** with several names."*
- Master plan §7 is nevertheless titled **"The Edges — Restated and Ranked"** and lists five.
- Master plan §7 item 5 is self-cancelling: *"**Channel-native creation** *(a per-market decision, **no longer an edge**)*"* — an entry in the edge list labeled "not an edge."
- Spec Sec1 §0 table lists only **E1–E4**. No E5 exists in the spec at all.

**Fix:** rename master plan §7 to "Consequences of the One Bet, Ranked," drop item 5 to a footnote in §10 Phase 4, and update the spec's Sec1 §0 table to the master plan's §2 consequences table.

---

### 7. The spec's north star is still per-TOOL, two pages after the DECISION UPDATE says per-ACCOUNT

**Location:** spec Sec4 §1.2 metric tree, line 1257.
> "| **North Star (business)** | **Net Living Tools** | Tools aged ≥30 days with ≥1 Qualifying Use Event in trailing 7 days. **Equals the revenue base under flat-per-tool pricing.** Growth × survival in one number. |"

**Contradicts:** the DECISION UPDATE 38 lines above it (line 1219): *"**North star denominates per ACCOUNT** (Net Living Accounts), and 'alive' requires a **non-owner** human session."* And master plan §11. And verdict №15, which calls the tool-denominated version *"a churn rate in disguise, denominated in a unit the vendor defines."*

Three compounding defects in this one row: (a) wrong denominator; (b) no non-owner requirement — the Qualifying Use Event definition in Sec4 §1.1 excludes staff/cron but explicitly **permits owner-only sessions**, which is exactly the gaming vector №15 named; (c) "flat-per-tool pricing" is the retired price model.

**Also:** the spec's targets table (line 1284) and both Phase exits are denominated **"Net Living Tools"**; **"Net Living Accounts" has no target anywhere in either document.** The declared north star is never measured.

**Fix:** rename the row, add the non-owner clause, add a Net Living Accounts row to the M6/M12/M24 target table, and retire "Equals the revenue base."

Related: spec Sec4 §1.1 edge case row (line 1246) — *"Owner churned, employees still use: **Alive.** Aliveness is **tool-level, not account-level**."* — reads as a direct rebuttal of the account-level north star. It's defensible (D90AR *is* tool-level) but needs one clause saying so, or a reader scores it as a contradiction.

---

### 8. Every LTV, CAC-ceiling, and $100M-ARR number in both documents is computed at $19 and 60% gross margin — while the same documents claim 85–88% GM

**The chain:**

| Location | Stale figure | Basis |
|---|---|---|
| spec Sec5 §7 line 1587 | "LTV (2.6 tools × **$19** × **60% GM** = $29.64/mo GP)" | $19, 60% |
| spec Sec5 §7 line 1592 | LTV $420 @ D=0.70; **Max CAC $140** | ↑ |
| **MP §5 line 121** | "LTV swings 9.4× (**$107 → $1,011**) … **CAC ceiling $75–140** vs. $200–500 market rates — which is why distribution is partner-led (§9), not paid" | imports ↑ |
| spec Sec5 §6 line 1561–1566 | "Revenue/customer/yr @ **$19** | $684 / $479"; "Customers needed for $100M ARR | **146,000** / **209,000**" | $19 |
| **MP §5 line 114** | "Customers for $100M ARR | ~146K | ~209K" | imports ↑ |
| spec Sec5 §8 lines 1608–1612 | Path to $100M ARR — **all five rows priced at $19** | $19 |
| spec Sec5 §4 line 1512 | "Revenue/customer/yr @ **$19** | **$730** / $456 / $684" | $19 |
| **MP §4 line 80** | "Highest revenue/customer (**$730/yr**)" | imports ↑ |
| spec Sec5 §2 line 1473–1474 | "Price per living tool/month | $15 | **$19** | $29" → NA SAM **$1.19B** | $19 |
| **MP §5 line 102/105** | "NA SAM ~**$1.2B**" … "*(Base case shown at the blended realized price of ~$19/tool-month)*" | imports ↑ |
| spec Sec4 §1.4 line 1290 | "**CM/LT @ $19 price** | −$4.10 | +$6.40 (34%) | +$13.10 (69%)" | $19 |
| **MP §11 line 228** | "contribution margin/tool **−$4 → +$6 → +$13**" | imports ↑ |
| spec Sec4 §5 line 1395 | "**% of $19 price**" column: $7.20 = 38% | $19 |
| spec Sec5 §5 line 1540 | "At **$19**: gross margin 88% efficient / 61% heavy" | $19 |
| spec Sec5 §9 line 1630 | "the **$19 point** compresses toward $0" | $19 |
| spec Sec5 §1 line 1443 | "At **$19/tool/month** our ARPU is roughly 1/10th of the incumbent SaaS basket" | $19 |
| spec Sec5 §3 line 1494 | "Our base case = 2.6 tools × **$19** = **$49.40**/month" | $19 |
| **MP §5 line 107** | "Our base case (~**$49–57**/mo per customer)" | imports ↑ |

**Corrected arithmetic under §8 pricing (2.6 tools = 1×$29 + 1.6×$19 = $59.40/mo, +20.2%):**
- Base-case ARPU: **$59.40/mo**, not $49–57.
- Segment A (3.2 tools): **$850/yr**, not $730.
- NA SAM base: **~$1.43B**, not $1.19B/$1.2B.
- $100M ARR: **~140K customers** (World 1: ~124K; World 2: ~167K), not 169K/146K/209K.

**Two documents disagree about the size of their own uplift:** master plan §5 line 105 says the new pricing *"lifts these numbers **~15–25%***"; spec line 1433 says *"realized blended price rises **~20–30%**."* Actual is ~20%. Pick one and apply it, rather than caveating and leaving the stale table.

**The gross-margin contradiction is worse than the price staleness.** Four incompatible GM figures for the same product:

- spec Sec1 §7.2 line 466: **86%** (against $9)
- spec Sec5 §5 line 1540: **88%** (against $19, COGS $2.20)
- master plan §8 line 167: **~85%** (COGS $1.30–2.20 — note $1.30 excludes the spec's own $1.27 total)
- spec Sec5 §7 line 1587: **60%** — the number used for every LTV and CAC-ceiling decision

At 85% GM, LTV @ D=0.70 = **$596** and the CAC ceiling is **~$199**, not $140 — which lands inside the $150–250 PLG band and materially weakens the conclusion *"paid acquisition is unaffordable below D90AR 0.70."* That conclusion is load-bearing for master plan §9 (partner-first GTM) and for verdict №3. An investor who spots the 60%-vs-85% gap will ask whether the GTM strategy was reverse-engineered from a wrong margin.

Separately, **CM/LT is unexplainable from the document's own cost tables**: +$6.40 at M12 on a $19 price implies COGS of **$12.60/tool-month**, versus $1.27 (Sec1 §7.2) + $2.25 support (Sec4 §5) = $3.52. Off by 3.6×.

**Fix:** one COGS build, one GM figure, and a full recompute of Sec5 §§6–8 and Sec4 §1.4 at the new ladder. Then re-derive whether the paid-acquisition conclusion still holds.

---

### 9. The "5.4% → 0.6% payment processing" claim is arithmetic from the dead $12 price and is impossible under the stated processor

**Location:** master plan §8 line 158.
> "Annual default (2 months free) — takes payment processing from **5.4% to 0.6%** on a micro-ticket"

- 5.4% is exactly `(0.029 × 12 + 0.30) / 12` — i.e. computed on a **$12 monthly ticket**, the old floor price. On a $29 first tool the all-in rate is **3.9%**, on $19 it is 4.5%.
- 0.6% is **arithmetically unreachable** with the processor named in spec Sec1 §9 (*"Payments | Stripe Billing | **2.9% + $0.30**"*) — the variable rate alone is 2.9%. Annual $120 billing gives ~3.15%.

**Fix:** either restate as "5.4% → 3.2% on annual" (correct for Stripe cards), or state that annual invoices move to ACH/bank debit (0.8%, capped) — and say so.

---

## TIER 2 — Substantive contradictions a diligence reader will find

### 10. The plan's own base case fails its own coverage gate

**Location:** spec Sec2 §3 line 694–697.
> "| **Day-one servable** | | **~73.8%** | / | **Day-one served *well*** (no degradation) | | **~62%** |"
> "**Answer to 'what % of first requests can we serve on day one': 62% cleanly, ~74% including accepted degradations**"

**Contradicts:** the gate definition in the very next subsection, spec Sec2 §4: *"**Covered** — expressible with **zero new components, zero manual glue**, and the resulting tool does the ***whole*** job"* — i.e. the 62% number — against a gate of *"**≥70% covered**, κ≥0.75 → Freeze architecture."* Master plan §10 E1 and §12 K2 use the same ≥70%/<55% gate.

So the modeled base case (62% clean) sits in the **"55–70% → do not freeze, expansion cycle"** band. The plan predicts it will fail its own architecture-freeze gate and does not say so.

**Fix:** state explicitly which definition the ≥70% gate is measured against (clean-covered or servable-including-degradation). If servable (73.8%), say it; if clean (62%), the plan's own base case triggers the expansion cycle and the schedule must carry the "two-month schedule delta we should plan for now" that line 697 already warns about.

### 11. Two incompatible coverage trajectories inside the spec

- spec Sec2 §7 flywheel (line 794–800): Month 0 = **62%** → Month 1 = **71%** → Month 3 = **~81%** → Month 6 = **~88%**.
- spec Sec4 §1.4 targets (line 1286): Coverage Rate M6 = **60%**, M12 = **75%**, M24 = **88%**.

The flywheel reaches 88% at month 6; the target table reaches it at month 24. An **18-month discrepancy on the single metric the panel called "the company's single point of failure."**

**Fix:** reconcile denominators (flywheel counts *served* requests; the metric tree counts *"intents served by reviewed components with no escalation"*) or delete one table.

### 12. The third-tool target trajectory fails the third-tool kill gate two months before the gate fires

- Kill gate K4 / E2 / V1: **≥30% build a 3rd tool by Dec 15 2026**; **<15% AND D90AR <45% → kill.**
- spec Sec4 §1.4 line 1289: "| **Third-Tool Rate (90d)** | **22%** (M6 = Feb 27) | 32% (M12) | 40% (M24) | ≥30% is the habit gate. |"

The target table says the company expects 22% at Feb 2027 — i.e. **below the ≥30% gate that must be cleared in Dec 2026**, and inside the "mandated pivot to World 2" band. The plan's own forecast triggers its own pivot.

**Fix:** either raise the M6 target to ≥30% or state that the pivot is the expected case (which master plan §5 already concedes — *"On current evidence **World 2 is more likely**"* — making the pricing/GTM in §8/§9 the wrong ones to lead with).

### 13. Living-tool counts contradict between the two roadmaps

| Milestone | Master plan §10 | Spec Sec4 §1.4 targets | Spec Sec4 §3 phase exits |
|---|---|---|---|
| M6 (Feb 2027) | — | **800** | — |
| M12 (Aug 2027) | Phase 1 exit: **2,000** | **12,000** | Phase 1 (Jun 2027) exit: **2,000** |
| M18 (Feb 2028) | Phase 2 exit: **12,000** | — | Phase 2 (Dec 2027) exit: **12,000** |
| M24 (Aug 2028) | Phase 3 exit: **40,000** | **60,000** | Phase 3 (Jun 2028) exit: **40,000** |

12,000 at M12 vs 2,000 at M12 is a **6× contradiction inside the spec itself** (its §1.4 target table vs its §3 phase exits). Add: spec Sec5 §8 says Y1 = **4,000 paying customers × 2.0 tools = 8,000 tools**, while §1.4 says **12,000 tools / ~5,700 owners** at the same date.

### 14. Four other targets disagree between master plan §11 and master plan §10

Inside a single document:

| Metric | §11 target (M6→M12→M24) | §10 phase exits |
|---|---|---|
| D90AR | 45 → **55** → 65% | Phase 1 (M12) **≥50%**; Phase 2 (M18) ≥55% |
| Auto-heal | 40 → **70** → **85%** | Phase 1 (M12) **≥65%**; Phase 3 (M24) **≥80%** |
| Touches/tool-month | 0.8 → **0.25** → **0.05** | Phase 1 (M12) **≤0.30**; Phase 3 (M24) **≤0.06** |

And master plan §8 adds a fourth number for touches — *"human touches **< 0.10**/tool-month"* — presented as a gate that keeps the 85% GM true, tighter than the M12 target (0.25) and the Phase 1 exit (0.30).

Worse: master plan §10 **E3's Phase-0 gate is "touches <0.20/tool-month at concierge"** — a *stricter* bar during the hand-built concierge phase than the **0.80** target for M6 with a platform. The concierge gate is 4× stricter than the automated target. As written, E3 kills the company in Dec 2026 on a number the plan doesn't expect to hit until ~M12.

### 15. Two kill gates cannot fire on the plan's own trajectory; a third barely can

| Gate | Precondition | Date | Roadmap position at that date |
|---|---|---|---|
| **K1** | D90AR <35% at **≥2,000 living tools** | Jun 30 2027 | MP: 2,000 reached at **Aug 2027** (Phase 1 exit, M12) → gate cannot evaluate |
| **K2** | **Live** coverage <55% | Mar 31 2027 | Platform starts Jan 2027; V2 requires **≥1,500 live tools** — unreachable |
| **K7** | No arm with CAC payback <18mo at **≥5,000 tools** | Jun 30 2027 | 5,000 reached ~Nov 2027 → gate cannot evaluate |
| **K5** | CM negative at **≥10,000 tools** | Dec 31 2027 | MP: 12,000 at Feb 2028 → misses by 2 months (spec dates: Dec 2027, just clears) |

Also **V4** ("≥1,500 living tools, **3 consecutive months**", gate Mar 31 2027) and **V3** ("≥2,000 living tools, 60-day window", gate Jun 30 2027) are both unreachable — V3's sample size equals Phase 1's *exit* criterion, so the measurement window would have to start after Phase 1 ends.

This is the failure mode the verdict itself flags: *"Strong **if** the gate is pre-committed and dated. **Worthless if the gate moves**."* Unreachable dates are functionally the same as moved gates.

**Fix:** re-date K1/K2/K5/K7 and V3/V4 against a single reconciled roadmap (see #16), or restate their preconditions in terms of elapsed cohort time rather than fleet size.

### 16. Phase dates drift 2–3 months between the two documents, and "Month 1" is dangerously ambiguous

| Phase | Master plan §10 (months from t₀) | Spec Sec4 §3 (calendar) | Implied conflict |
|---|---|---|---|
| Phase 0 | Months **0–4** | **Aug–Dec 2026** | ✅ consistent (t₀ = Aug 2026) |
| Phase 1 | Months **5–12** = Jan–**Aug 2027** | **Jan–Jun 2027** | 2 months |
| Phase 2 | Months **13–18** = Sep 2027–**Feb 2028** | **Jul–Dec 2027** | 2 months |
| Phase 3 | Months **19–24** = Mar–**Aug 2028** | **Jan–Jun 2028** | 2 months |
| Phase 4 | Month **25+** = Sep 2028+ | **Jul 2028 →** | 2 months |

**The ambiguity is dangerous, and here is the proof.** Spec Sec1 §10 ("The 12-Month Build Sequence") opens with *"**Month 1** — decisions that are brutal to retrofit (must land before any external user)"* and *"**Team shape. M1:** 1 platform/infra, 2 backend, 1 generation, 1 full-stack"* — five engineers.

If "Month 1" = company month 1 (Aug 2026), the sequence directly violates master plan Phase 0 (*"**No platform.** … tools hand-assembled behind the curtain"*), staffs five engineers against a $350–500K pre-seed, and puts *"Alpha: 10 hand-held users"* (months 2–3) and *"WhatsApp channel + BSP … 50 users"* (months 3–4) inside the concierge window. It also triggers verdict №1's **reopen condition**: *"Reopens if: **any platform engineering starts before E0 and E1 report**."*

If "Month 1" = platform month 1 (Jan 2027), then Sec1 §10's "Month 11–12" = Dec 2027 — but Sec4 §1.4's "Month 12" = Aug 2027. The same document uses two baselines for the word "month."

Concrete downstream break: Sec1 §10 ships **Self-healing v1 at build-months 5–6** and **v2 at 9–10**; Sec4 §1.4 targets **Auto-Heal 70% at M12 (Aug 27)**. Under the platform baseline, auto-heal v2 doesn't exist until Sep–Oct 2027 — two months *after* the 70% target date.

**Fix (mandatory, one line):** add to spec Sec1 §10 — *"Month numbers in this section are **platform-build months, indexed from the Phase 1 start (Jan 2027)**, not company months. Company-month references appear only in Sec4."* Then re-date Sec1 §10 explicitly (P+1 … P+12) and align the two phase calendars.

### 17. Phase 0's stated infrastructure contradicts the spec's own rejected topology

**Location:** spec Sec4 §3 Phase 0, line 1325.
> "**Ships:** WhatsApp number + web PWA; human-in-the-loop build against a thin (12–18 component) library; real auth, real per-tool data isolation (**schema-per-tool on pooled Postgres**), real permissions"

**Contradicts:**
- spec Sec1 §4.1, which **rejects** exactly this: *"| Schema per tool | 100k schemas × ~5 tables = 500k relations … Postgres degrades badly past roughly 10k schemas. **Reject.** |"*
- master plan §10 Phase 0, which says the concierge runs on *"rented infrastructure (**Airtable/Softr/retool-class + scripts**)"* — not Postgres at all.
- The component count: **12–18** here, vs **34** in spec Sec2 §2 and in the E1 freeze gate ("12-pattern/**34-component** architecture"), vs **40–60** in Phase 1, vs **"~10–12 components at launch"** in verdict №16. Four numbers. (Verdict №16 has almost certainly confused *patterns* (12) with *components* (34) — it says "~10–12 components at launch" as a claimed cut line.)

### 18. Autonomous rollback on a stateful tool is demonstrated in a flow script, after being banned

**Location:** spec Sec3 §8 flow (v), line 1148.
> "→ 06:12 health check fails on cafe-stock. **Auto-rollback to last good build.**"

**Contradicts:** spec Sec1 DECISION UPDATE line 30 — *"**No autonomous rollback on stateful tools** until the migration algebra … is proven — **forward-fix only**."* A stock tracker is the canonical stateful tool. It also contradicts verdict №11 (*"you can roll back code, not six days of double-counted inventory"*) and verdict №16 (*"remediation limited to restart/forward-fix/human escalation with **no autonomous rollback on stateful tools**"*).

Also note "last good **build**" — there are no builds; spec Sec1 §2 stage 10 says *"**No build step.**"*

**Related, same class:** verdict №16 claims remediation is limited to "restart / forward-fix / human escalation" — i.e. rungs 1, 2, 6 — while spec Sec1 §6.3 ships a **six-rung ladder including rung 3 (spec rollback) and rung 4 (component rollback)**, and master plan §10 Phase 1 explicitly ships *"recovery ladder **through component rollback**."* The verdict's claimed cut line was never applied.

### 19. Four different canary/ring specifications, one of which is declared "binding"

| Location | Spec |
|---|---|
| spec Sec1 DECISION UPDATE line 31 | "**Rollout rings are numeric and binding:** internal → **1% for 72h** → 10% → 50% → GA" |
| master plan §14 | "internal → **1%@72h** → 10% → 50% → GA" ✅ |
| spec Sec2 §6 line 761 | "Canary (**2% of new tools, 7 days**)" |
| spec Sec4 §5 line 1389 | "Any change touching >5% of the fleet is canaried at **1% for 60 min**" (10K) / "Canary **0.5%, 24h**" (100K) |

A "binding" numeric commitment contradicted twice in the same document is the kind of thing a technical diligence lens tests deliberately.

**Also:** spec Sec2 §6 line 769 says security patches *"**Yes, immediately, no user action**"* while Sec1 §3 says *"Patch and minor propagate automatically **through rings**."* "Immediately" and "1%@72h→10%→50%→GA" cannot both be true — and this matters because the public proof event (master plan §10 Phase 1: *"one real vulnerability … remediated across 100% of live tools **in a single push**"*) depends on which one governs. Under the binding rings, "a single push" takes days.

### 20. κ threshold: 0.75 in three places, 0.7 in the validation program

- master plan §10 E1: *"two independent raters vs. the draft library, **κ ≥ 0.75**"*
- spec Sec2 §4: *"**Cohen's κ ≥ 0.75** is a precondition for the result being admissible"*
- verdict №7: *"**Cohen's κ ≥ 0.75** as a precondition for the result being admissible at all"*
- **spec Sec4 §2 V2: *"two independent coders classify against a draft component library, **κ≥0.7 required**"***

V2 also disagrees on the sample composition: *"500 verbatim intents harvested from **concierge sessions, paid panel of 60 operators, and public forums**"* (3 streams) vs the **five weighted streams with N targets** in master plan E1 and spec Sec2 §4 (concierge 150 / gig postings 120 / field intercepts 80 / forums 100 / partners 50). And V2 introduces a gate that exists nowhere else: *"≥85% covered with ≤1 new component."*

### 21. V3's success bar is quoted at two different numbers, by the same document

- spec Sec1 DECISION UPDATE line 30: *"Rung-5 fragment regeneration ships as 'propose-then-apply' until **V3 proves ≥85%** unattended success."*
- spec Sec4 §2 **V3 gate**: *"**≥80%** of incidents (frequency-weighted) resolved with zero human touch … by Jun 30 2027."*
- spec Sec1 §11 risk 3 gate: *"**≥85%** auto-resolution for F1–F3, F5, F8."*
- spec Sec1 §6.4 SLO: *"Incidents resolved with zero human contact | **≥ 90%**."*
- master plan §10 Phase 1 exit: auto-heal **≥65%**; Phase 3 exit **≥80%**; K3 kill at **<55%**.

Five thresholds for one capability.

### 22. Coverage-failure branch: three different pre-committed responses to the same outcome

| Location | If coverage < 55% (or < 50%) |
|---|---|
| master plan §10 E1 | "**constrained thesis dead; re-plan as vertical template business**" |
| spec Sec2 §4 gates | "<55% with s≥1.2 → **beachhead is wrong, re-segment**"; "<55% with s≤1.0 → **escalate to hybrid-tier decision**" |
| verdict №7 | "<55% flat → thesis-level miss, **escalate to the hybrid decision** (constrained core with the guarantee; **open generation without it** as a separate tier)" |
| spec Sec1 §11 risk 1 | "Below **50%**, **pull the tier-1 escape hatch to M5** and reprice the moat thesis" |

The verdict's and spec's hybrid branch (ship open generation for the tail) is **flatly incompatible** with master plan §2's invariant and with the §10 E1 branch. A pre-committed gate with three incompatible pre-committed responses is not pre-committed.

Also in spec Sec1 §11 risk 1: *"≥70% of first requests servable by **8 patterns** at M4"* — **8**, where every other statement says **12 patterns**.

---

## TIER 3 — Channel contradictions (WhatsApp survives as the NA primary in ~25 places)

The DECISION UPDATEs (spec lines 29, 33, 839) declare NA = web PWA + SMS and claim the affected tables "stand with substitutions." **The substitutions were never made.** Every item below still assumes WhatsApp is the NA primary.

**Architecture & build:**
1. Sec1 §1 diagram line 59–60: `CHANNEL PLANE [BUY: BSP] / WhatsApp Cloud API (360dialog) │ SMS/iMessage (Twilio) │ Web PWA` — WhatsApp listed first, BSP as a buy-line. (Also: **iMessage** survives, which verdict №12 specifically kills — *"iMessage business-initiated messaging effectively unavailable to a pre-seed company."*)
2. Sec1 §9 buy table line 529: *"Messaging | **360dialog (WhatsApp BSP …)** behind our own channel abstraction; **Twilio for SMS fallback**"* — inverted. SMS is the NA primary; WhatsApp is deferred.
3. Sec1 §10 build sequence line 557: *"| **3–4 | WhatsApp channel + BSP, utility template library**, invite flow …"* — the one table the DECISION UPDATE said would be substituted.
4. Sec1 §6.1 line 383: health check *"Integration liveness | … **WhatsApp template still approved** | Hourly"*.
5. Sec1 §6.2 line 400: *"| F9 | External platform (**Meta outage, template rejected**) | Fallback channel (PWA push / SMS) |"* — the fallback is now the primary.
6. Sec1 §8 line 495: *"Region-pinned shards (US, EU, IN — **India matters for the WhatsApp beachhead**)"* — India is not the beachhead; NA is.
7. Sec1 §7.1 line 445: `cost_event` resource enum example `'wa.utility.IN'`.
8. Sec1 §11 risk 4 line 577: entire risk is *"**WhatsApp economics and template approval** … Get 3 utility templates approved in **US + IN by M3** … Above it, **PWA push becomes primary and WhatsApp the fallback**"* — the outcome has already been decided by the DECISION UPDATE, so the experiment is moot and its gate ($0.40/tool-month) is orphaned.
9. Sec1 §11 risk 10 line 583: gate *"No single channel >70% of active tools by M12"* — with only web PWA + SMS in NA, this gate is near-unsatisfiable and meaningless.

**Cost models (two incompatible messaging numbers, both WhatsApp-based):**
10. Sec1 §7.2 line 462: *"| Messaging (**WhatsApp utility conversations**) | **0.25** | ~4 proactive/mo, **blended US+IN** |"*
11. Sec3 §6 line 1046: *"US: utility ≈ $0.006 + BSP markup ≈ $0.005 → ~$0.011/message. Realistic mix of 4 business-initiated messages ≈ **$0.05/user/month**"* — 5× lower than #10, same line item, same document. India row (₹0.20/message) is priced for a market not launching.
12. Sec5 §5(b) line 1535: *"| Messaging (**WhatsApp utility templates**; service-window replies free since Nov 2024) | **$0.05** | $0.15 |"* — a third figure.
13. Sec3 §6 line 1050 conclusion: *"**messaging is ~1–3% of per-user COGS**"* — derived entirely from WhatsApp utility rates. US A2P SMS (Twilio ~$0.0079/segment + carrier surcharges + 10DLC registration/campaign fees) is materially more expensive per message than WhatsApp utility, so **deferring WhatsApp likely raises NA messaging COGS, not lowers it.** Neither document acknowledges this. The DECISION UPDATE claims the deferral saves an engineer-quarter and is *"at zero cost to the North American thesis"* (verdict №12) — unsupported.

**Routing cost & correctness model (the deepest problem):**
14. Sec3 §1.1 line 860: *"**Quoted reply** (`context.message_id`) | Exact | Free | **Best mechanism in the channel and the most underused**"* — SMS has no quoted reply.
15. Sec3 §1.1 line 861: interactive reply buttons / list messages — **do not exist on SMS**.
16. Sec3 §1.2 line 880–882: *"**L1 DETERMINISTIC BINDING** … quoted reply? button payload? deep-link token? flow response? **≈55–65% of real traffic. Zero LLM cost.**"*
17. Sec3 §2.3 line 938–944: cost table assumes *"L1/L2 deterministic | **60%** (24 msgs) | $0"* → *"**Routing ≈ $0.045/user/month**"*.
18. Sec3 Success Metrics line 1204: *"**Deterministic-resolution rate ≥ 60% of inbound**"*.

Items 14–18 form a chain: **the 60% deterministic-resolution target, the $0.045/user routing cost, and the <8% disambiguation target all depend on WhatsApp-only mechanisms (quoted reply, buttons, `wa.me` deep links).** On SMS, L1 collapses to deep-link tokens only, L5 classifier share rises toward 80–90%, routing cost rises several-fold, and disambiguation rate rises. The DECISION UPDATE's claim that *"intent routing … is channel-agnostic and binding now"* is false as written. This is the single most substantive channel finding.

**Identity & security (the safeguards don't transfer):**
19. Sec3 §5 line 1019: *"**Identity = the verified `wa_id` from the webhook**, never a name the message claims."* SMS sender IDs are spoofable and carrier-mediated; there is no equivalent verified-identity guarantee. Yet Sec3 §5 line 1017 calls the ACL-filtering-upstream-of-the-prompt design *"the single most important structural decision in the document"* — and it is rooted in `wa_id`.
20. Sec3 §9 **F5** line 1195: *"**WhatsApp flags `forwarded` / `frequently_forwarded`.** Never execute a write, create, or admin action from a forwarded message without explicit confirmation."* SMS has no forwarded flag. **The F5 safeguard evaporates on the launch channel** and nothing replaces it.
21. Sec3 §9 **F6** line 1196: *"Idempotency key = **WhatsApp message id**."*
22. Sec3 §7 line 1058, 1060: *"the link only works on the **`wa_id`** it was minted for"*; *"Each opens **`wa.me/<biz>?text=`** prefilled"* — the tool→chat surface is WhatsApp deep links.
23. Sec3 §3 line 951: `person_channel (permanent) **wa_id** ⇄ person_id`. Sec3 §1.2 line 877 and §4 line 983 likewise.

**Flow scripts (all six):** Sec3 §8 lines 1074–1183 — flow (iv) line 1137: *"Sam is outside the **24h window** → **utility template**, ~$0.011"*; flow (v) line 1152 same. These are the scripts a product engineer will build from.

**GTM, metrics, hiring, kill gates:**
24. Sec2 §1 line 612: Phase-0 concierge intake is *"a **WhatsApp number** and a one-field landing page"* — contradicts master plan §10 Phase 0 (*"A chat number (**SMS/web**) + PWA"*). Repeated at Sec2 §4 line 711 (*"Concierge **WhatsApp**/landing intake | 150"*) and Sec4 §3 Phase 0 line 1325 (*"**Ships:** WhatsApp number + web PWA"*).
25. Sec2 §5 line 744: degradation ladder table header *"What the user sees (**WhatsApp**)"*.
26. Sec2 §2 line 644: component family *"Notify (**WhatsApp**/SMS/email)"*.
27. Sec4 §1.2 line 1264: **Guardrail metric** *"**WhatsApp template rejection rate**"* — a guardrail for a channel not shipping in year one.
28. Sec4 §2 **V5** line 1315: acquisition arm 1 is *"**paid social → WhatsApp deep link**"* — doubly stale: WhatsApp is deferred, **and** master plan §9 says *"**Paid acquisition is not in the year-one plan at all**."*
29. Sec4 §3 Phase 2 risk line 1342: *"**Meta platform dependency** on business-initiated maintenance messages."*
30. Sec4 §4 hire #3 line 1365: hiring rationale is *"**WhatsApp is a specialist domain** (24-hour window, template approval, BSP economics) … can explain **template rejection and per-conversation pricing** unprompted"* — a hiring bar for a deferred channel, and it contradicts master plan §13's neutral "Conversational-surface product engineer."
31. Sec4 §6 **K9** line 1425: *"**WhatsApp policy blocks proactive maintenance messaging** and PWA/SMS fallback cohort retention <60%"* — a kill criterion keyed entirely to a deferred channel, **and it does not exist in master plan §12's K-list at all** (see #24 below).

---

## TIER 4 — "Before you notice" / uptime language that was explicitly dropped

Master plan §2 strikes both claims: *"~~'Uptime as the product'~~"* and *"~~'We fix it before you notice'~~ — **unhonest** for semantic failures."* Verdict №5 confirms: *"'We fix it before you notice' is **deleted**."* Surviving instances:

**In the master plan itself (worst — same document that deletes it):**
1. §10 Phase 3 exit criteria, line 213: *"*Exit:* 40,000 living tools; auto-heal ≥80%; **fixed-before-noticed ≥80%**; touches ≤0.06."* — the deleted claim as a **binding phase exit gate**.
2. §10 Phase 0 heading, line 189: *"**Phase 0 — Concierge Uptime**"* — the phase is named after the retired positioning (mirrored in spec Sec4 §3).
3. §8 line 165: *"**We price on uptime**, not hostage-taking."*

**In the spec:**
4. Sec4 §1.4 targets line 1292: *"| **Fixed-Before-Noticed** | 35% | 65% | 85% | **This *is* the product promise, quantified.** |"* — re-asserts the deleted claim as *the* product promise.
5. Sec4 §1.2 metric tree line 1262: *"| **Trust** | **Fixed-Before-Noticed Rate** |"*.
6. Sec4 §3 Phase 3 exit line 1347: *"Fixed-Before-Noticed ≥80%."*
7. Sec1 §6.4 SLO line 427: *"| **We notify before the user reports** | ≥ 80% of incidents |"*.
8. Sec1 §6.1 line 386: *"we detect that a tool is broken **before the user touches it**."*
9. Sec1 §0 line 46: *"| **E1 Uptime as product** | Fleet-wide recompile … catches breakage **before users see it**. |"*
10. Sec5 §7 line 1595: *"it proves **E1 (uptime as the product)** is not a positioning choice, it is the valuation."*
11. Sec3 §6 line 1029: *"the 'we fixed your tool' message that is **the core of the E1 promise**."*
12. Sec2 §3 line 699: *"open generation ***without* the uptime guarantee** … Selling an **uptime promise** over open-generated code is how the company dies."*

**Fix:** rename the metric to **Repaired-Without-User-Report Rate**, scope it explicitly to Class A/B (availability and structural) failures, and add the caveat verdict №11 demands: *"per class, explicitly marking which classes are only detectable **after** the user notices."* Keep the metric; kill the promise framing. Rename Phase 0.

---

## TIER 5 — Broken and ambiguous cross-references

### 23. Master plan → spec references point at the wrong sections

| Master plan | Points to | Actual content there | Correct target |
|---|---|---|---|
| §10 line 204: *"the constrained generator (**ToolSpec pipeline, spec §5**)"* | Spec Sec5 = **The Market Model Behind Pricing**; Sec1 §5 = Runtime and Isolation | Neither | **Sec1 §2 / §2.1** |
| §11 line 224: *"audit-proof definition (**spec §6**)"* | Spec Sec6 = **The Gaps Register**; Sec1 §6 = Self-Healing | Neither | **Sec4 §1.1** |
| §8 line 167: *"The gates that keep it true (**§11**)"* | MP §11 (Metrics) contains no p95/p99 cost gates | — | **spec Sec4 §2 V4** |
| §7 line 148: *"The chat interaction model (**spec §3**)"* | ✅ correct | | |

### 24. The spec's own numbering is ambiguous by construction

The spec reuses `§1`–`§11` inside every one of its six top-level sections, then makes bare `§N` references:
- Sec1 §3 line 260: *"the taxonomy in **§6** finite"* → means Sec1 §6, reads as Sec6 (Gaps Register).
- Sec2 §8 line 826: *"Read this alongside the **§7 risk in the master plan** (the third-tool gate)"* → **broken**. MP §7 is "The Edges — Restated and Ranked." The third-tool gate is MP §10 (E2) and §12 (K4).
- Sec4 §2 line 1311: *"→ kill (**§6**)"* → means Sec4 §6, reads as Sec6.
- Sec6 §14 line 1747: *"Same enforcement point (**§4.2**)"* → means Sec1 §4.2; Sec4 §2 is the Validation Program.
- Sec6 §14 line 1754: *"the migration class **§4.3** says is impossible"* → means Sec1 §4.3; Sec4 §3 is the Phased Roadmap.
- Sec5 §5 line 1551: *"against a $140 CAC ceiling (**§7**)"* → means Sec5 §7 ✅ but reads as Sec7 (doesn't exist).
- Sec4 §1.4 line 1291: *"See **§5**."* → means Sec4 §5 (Operating Model); reads as Sec5 (Market Model).
- Sec4 §6 K5 line 1421: *"no pricing fix that survives **V2/V3**"* → V2 = coverage, V3 = self-healing. The pricing-tail experiment is **V4**. Almost certainly a typo; as written the kill criterion is conditioned on the wrong experiments.
- Sec3 §2.3 line 942: *"**L7** frontier escalation"* → **the ladder is L0–L6. There is no L7.** (The same table's shares sum to 60 messages out of a stated 40.)

**Fix:** prefix every subsection with its parent (`§1.6.2`, `§4.1.1`, `§6.14`) throughout, and repair the six broken pointers above.

### 25. Two incompatible `F1–F10` failure taxonomies in one spec

- **Sec1 §6.2:** F1 = *"Transient infra (DB timeout, 5xx, rate limit) — Retry with backoff"* … F10 = abuse.
- **Sec3 §9:** F1 = *"**Cross-tool / cross-role data exposure** — **Company-ending**"* … F8 = disambiguation fatigue.

The Sec1 DECISION UPDATE line 32 and Sec6 §14 line 1708 both reference *"threat **F1** (data exposure)"* — i.e. the Sec3 scheme — while master plan §10 Phase 1 references *"failure taxonomy **F1–F10**"* — the Sec1 scheme. A reader who looks up F1 gets either "retry with backoff" or "company-ending," depending on which page they open.

**Fix:** rename the Sec3 set to `C1–C8` (conversation-layer failures) and leave `F1–F10` for the runtime taxonomy.

### 26. Kill-criterion lists don't match between documents

- Master plan §12: **K0–K8** (9 criteria). K0 = maintenance thesis false.
- Spec Sec4 §6: **K1–K9** (9 criteria). No K0; adds **K9 = channel deplatforming (WhatsApp)**.

**K0 — the single most important gate in the plan** (fires Sep 2026, before any platform code, decides the co-founder) — **does not exist in the spec.** K9 exists only in the spec and is keyed to a deferred channel. K1–K8 thresholds and dates otherwise agree.

**Fix:** add K0 to the spec; delete or re-key K9 to "channel deplatforming (any primary channel)".

### 27. "Phase 3 is deleted" while a Phase 3 exists

Master plan §2: *"The previous plan's **Phase 3** ('progressively open generation') **is deleted**."* Master plan §10 then has *"**Phase 3 — Trust as Product** (Months 19–24)."* Verdict №10 repeats *"Old Phase 3 is deleted."* A reader who doesn't catch "previous plan's" will think §10's Phase 3 was deleted.

**Fix:** say *"the previous plan's **fourth phase** ('progressively open generation') is deleted"* or refer to it by name only.

---

## TIER 6 — Verdict-document self-inconsistencies

### 28. The mitigation scorecard doesn't add up

**Location:** verdict §5 line 102.
> "**Scorecard: 21 objections — 14 structural, 4 sequenced, 3 disclosed.**"

Counting the Type labels actually assigned in §5:
- **Type A (structural):** №1, 2, 5, 6, 9, 10, 11, 12, 13, 15, 16, 17, 18, 19, 21 = **15** (plus №8, labelled "A + B")
- **Type B (sequenced):** №3, 4, 7 = **3** (plus №8 and №20 partial)
- **Type C (disclosed):** №14 = **1** (plus №20, labelled "C + B")

Actual: **15 A / 3 B / 1 C, with 2 hybrids** — not 14/4/3. This is the one table the document tells the founder to *"hold in your hand in a diligence meeting."* An investor who counts will find it wrong in 30 seconds.

### 29. "Five remain genuinely open" vs §8's list of four — with different membership

- §5 line 102: *"**Five remain genuinely open** (nos. **3, 4, 7, 20**, and the **K4 frequency question**)."*
- §8 heading: *"**Four things** only evidence can close"* — lists autopsy (№4), coverage (№7), third-tool/K4, signed LOI (№3).

**№20 (platform owners price the top of funnel at zero) is missing from §8's list.** Also "the K4 frequency question" is a kill criterion, not an objection number — so the "21 objections, five open" framing mixes units.

### 30. The verdict claims mitigations that exist nowhere in the other two documents

| Verdict claim | Reality |
|---|---|
| №20: *"the coverage test must **discount jobs Opal already does free**"* | **No such rule exists.** Spec Sec2 §4 methodology has no Opal-discount step; master plan §10 E1 has none; master plan §6's Opal row doesn't mention it. The stated mitigation is unimplemented. |
| №8: *"**The CAC model no longer assumes any loop.**"* | Spec Sec5 §7 line 1599 still models it: *"if 5% of exposed viewers become owners, **k ≈ 0.13–0.20, cutting blended CAC by 12–17%**."* Also Sec5 §5 line 1550 (*"directly powers the E4 growth loop"*), Sec5 §4 line 1519 (*"zero-CAC exposure"*), Sec4 §1.4 line 1288 (*"below 30% there is **no zero-CAC engine**"*), Sec1 §11 risk 6 (*"else E4 and the **zero-CAC loop** are unfounded"*), Sec4 §2 V5 gate (*"**invite K ≥0.35**"*), Sec4 §3 Phase 2 exit (*"**K ≥0.35**"*). |
| №16: *"**~10–12 components at launch**"* | Confuses patterns with components. Everywhere else: 34 components / 12 patterns (E1 freeze gate), 12–18 (Phase 0), 40–60 (Phase 1). |
| №16: remediation *"limited to restart / forward-fix / human escalation"* | Spec Sec1 §6.3 ships a 6-rung ladder including spec rollback and component rollback; master plan Phase 1 ships *"recovery ladder through component rollback."* |

### 31. The E4 gate ladder is internally incoherent

Verdict №8: *"non-owner recipients who create their own first tool within 60 days (**gate ≥15%**) and convert to their own paying account (**gate ≥5%**). **Below 8%**, E4 is deleted from the growth model."* Master plan §7 edge 4 carries only the first: *"gate **≥15%** by day 60."*

"Below 8%" sits between the two gates and it is not stated which metric it applies to. Meanwhile the spec's own gate for the same question (Sec1 §11 risk 6) is a **completely different metric**: *"% of tools with ≥2 active subjects at day 30 | **≥45%**"*, and V5's is a third: *"invite **K ≥0.35**"*.

### 32. Two irreconcilable cost figures for Phase 0

- Verdict §1: *"Four numbers decide whether this is a company … They cost **$3K–$40K and 90 days**."* Verdict №1: *"a concierge cohort produces every number for **~$40K**."*
- Master plan §15: *"**$350–500K** (angel/pre-seed) funds Phase 0 in full."*

Not strictly contradictory (the $40K is experiments-only; the $500K includes the cohort, legal perimeter, identity design), but an investor holding the verdict will ask why the ask is 12× the panel's own estimate. It needs one reconciling sentence.

### 33. "Seven months" vs a five-month Phase 0

- Master plan §15 and verdict §5 №1: *"maximum loss on a dead thesis is ~$500K and **seven months**."*
- Master plan §10: **Phase 0 = Months 0–4**; spec Sec4 §3: **Phase 0 = Aug–Dec 2026** (5 months); K4 fires **Dec 15 2026**.
- Spec Sec4 §6 K4 reasoning: *"Fastest, cheapest kill in the plan — **five months in**."*

Three durations (4, 5, 7) for the same envelope.

---

## TIER 7 — Substantive numeric contradictions worth fixing before the deck

### 34. "Category baseline" is 0.35 in the LTV model and 10–15% in the metrics

- Master plan §5 line 121: *"as Day-90 Alive Rate moves from **the category baseline (0.35)**"* — mirrored in spec Sec5 §7 line 1589: *"| **0.35** *(category baseline)* |"*.
- Master plan §11 line 224: *"**Category baseline we attack: 10–15%**"* — mirrored in spec Sec4 §1.4 line 1279.

The same phrase, two values, 2.3–3.5× apart, in the same document. If the true baseline is 10–15%, the LTV table's floor case ($107 LTV) is **optimistic by more than 2×** and the "9.4× swing" understates the range.

### 35. The upside case exceeds the plan's own declared impossibility ceiling

- Master plan §11 / spec Sec4 §1.1: *"**Natural ceiling estimate: 70–75%.** … **Any published number above ~78% should be assumed to be measuring something else.**"*
- Spec Sec5 §7 best case: **D = 0.85** → LTV $1,011; spec Sec5 §8: *"at **D=0.85** gross adds fall to ~79,000"*; spec Sec5 §9: *"World 1, **Day-90 Alive ≥0.75**"*; master plan §5: *"to best case (**0.85**)"*.

The headline "9.4× LTV swing" — *"the single most important table in the deck"* — has its top row at a value the same plan says is definitionally impossible.

**Fix:** cap the LTV table at 0.75 and restate the swing (0.35 → 0.75 ≈ 5–6×, or 0.125 → 0.75 if the 10–15% baseline governs).

### 36. The spec's own WTP derivation argues against the adopted price

**Location:** spec Sec5 §5(a) line 1526.
> "The '**no-think' threshold** for a micro-operator is **~$25/month per line item**; **above $30 it becomes a decision requiring justification.**"

And §5(c) line 1544: *"**Glide charges $19/month for one published app** — the closest structural analog in existence, and **it validates both the per-unit mental model and the number**."*

The adopted first-tool price is **$29** — above the stated no-think threshold and 53% above the "validating" comparable. The master plan's justification (the $75–150 WordPress care plan comparable) appears only in the verdict and the spec's DECISION UPDATE box, **never in the WTP derivation itself.**

**Fix:** rewrite §5(a) and §5(c) around the care-plan comparable, or state plainly that $29 is a deliberate bet above the no-think threshold, justified by the warranty, and that E2/V1 measures the conversion cost of that bet.

### 37. Orphan "Segment D"

**Location:** spec Sec5 §9 line 1630.
> "the $19 point compresses toward $0 in **segments B and D** and survives only in A and C"

There is no Segment D anywhere in either document. Segments are A (micro-employer), B (solo), C (ops in small org).

### 38. Master plan §2 "one bet" vs spec Sec1 §0 "four edges"

Master plan §2 replaces the edge framing with a single bet plus a five-row consequences table. Spec Sec1 §0 still opens with *"Every strategic edge collapses into this decision"* and a four-row E1–E4 table using the retired labels. The spec's very first substantive page presents the framing the master plan spends its second section repudiating.

### 39. Identity: "phone-rooted" survives as a Month-1 irreversible decision

Verdict №9 (Critical, 3 lenses): *"phone-as-primary-key is **the least reversible mistake available**"* — status *"Fixed in design — **internal principal ID**; phone as entry only."* Master plan §14: *"**Internal principal ID as primary key**; phone/channel as entry point only."*

Surviving in the spec:
- Sec1 §1 diagram line 99: *"IDENTITY PLANE [BUILD]: subject (**phone-rooted**)"*
- Sec1 §4.3 line 332: *"`subject` is the identity primitive (**phone-number-rooted**, channel-independent)"*
- **Sec1 §10 Month 1 item 1 line 544: *"**Subject identity model — phone-rooted `subject`**, tool-scoped `membership`, four base roles. Retrofitting identity is a rewrite."*** — the named-irreversible decision list still specifies the design the panel called the least reversible mistake.
- Sec3 §5 line 1019: *"**The number *is* the identity**, so a shared number is one identity."*

**Fix:** three word-level edits in the spec, but they are the three that matter most, because §10 Month 1 is the list an engineer implements from.

Related naming drift: Sec1 §4.3 mandates *"`subject` … **never `user`**"*, while Sec3 §3–§4 uses `person_id` / `person_channel` / *"wa_id → **person** → memberships"* throughout. Two identity nouns.

### 40. Workspace layer is declared Month-1 mandatory but absent from the IR and the primitive list

- Sec1 DECISION UPDATE line 32 and Sec6 §14 make `uses: [workspace.customer]` and type `workspace_ref` a **Month-1 irreversible** commitment.
- **Sec1 §2.1's canonical `ToolSpec` example (lines 129–231) has no `uses` block** — and Sec1 §2.1 asserts *"`ToolSpec` is a **closed language**. Every node type is drawn from the component registry."*
- **Sec2 §2's L0 primitive list (20 types, line 632) contains `member_ref` and `entity_ref` but no `workspace_ref`.**
- Sec1 §10 Month 1's six-item list does **not** include the workspace layer, despite the DECISION UPDATE saying *"the WORKSPACE layer is added to the month-1 irreversible-decisions list (§10, Month 1)."* The addition was announced but never made.
- Sec4 §2 **V1's design has no split-arm**, while master plan §10 **E2 makes the split-arm the headline design** (*"half the cohort gets tools 2 and 3 built on shared workspace entities"*). Sec6 §14 line 1756 calls it *"the **E2** cohort"* — cross-document naming leak inside the spec.

### 41. Miscellaneous

- **Team size vs capital:** spec Sec1 §10 *"Team shape. **M1:** 1 platform/infra, 2 backend, 1 generation, 1 full-stack"* = 5 engineers, against master plan §15's $350–500K Phase 0 and *"**solo founder** … full-time upon funding."* Master plan §13's post-E0 hire list is 8 roles; spec Sec4 §4 lists 10; master plan §15 sizes the seed at *"8–10 people."*
- **Founder-engineer:** spec Sec4 §4 role #9 — *"Humane rotation requires three, **counting the founder-engineer**"* — assumes a technical founder; master plan §13 says *"solo founder; **Head of Product** day job."*
- **Time-to-tool:** master plan §3 promises *"a working, shareable tool **in about a minute**"* (echoed in flow scripts). Spec Sec4 §1.4 targets **TTFRU median 25 min at M6**, 12 at M12, 6 at M24. Different metrics, but the gap invites the question.
- **Guardrail metric "p95 cold start"** (Sec4 §1.2) contradicts Sec1 §5 — *"**Because tools are data, there is nothing to sandbox in the steady state**"*; cold start applies only to Tier-1/2 (≤5.5% of tools).
- **COGS floor:** master plan §8 states *"~$1.30–2.20 COGS"*; spec Sec1 §7.2 totals **$1.27** — below the stated floor. Neither COGS build includes payment processing, which master plan §8 makes a headline (5.4%).
- **V4's fallback contradicts the launch offer:** V4's fail action is *"add a fair-use ceiling **on rebuild frequency**"* as a remedy *if* the tail breaches. Master plan §8 ships the 20-change allowance **from launch**, not as a contingency.

---

## Recommended order of repair

1. **One-hour fixes that remove the worst exposure:** delete "semi-open generation" from spec Phase 4 (#1); delete "Building/Fixing/Changing is free" (#4); fix the scorecard arithmetic (#28); change "phone-rooted" → "principal-rooted" in spec Sec1 §10 Month 1, §4.3, §1 diagram (#39); delete "$9" (#3).
2. **One-day fix:** global find-and-replace on the price ladder and a full recompute of spec Sec5 §§2–8 and Sec4 §1.4 at $29/$19/$12, **including choosing one gross margin** and re-testing whether "paid acquisition is unaffordable" survives it (#3, #8, #9).
3. **One-day fix:** apply the channel substitution the DECISION UPDATEs promised but never made — all 31 items in Tier 3, with special attention to the routing-cost/deterministic-resolution chain (#14–18) and the F5/wa_id security safeguards (#19–20), which do **not** transfer to SMS.
4. **Half-day fix:** collapse the E/V/K/F/risk numbering into one scheme (#5, #24, #25, #26), and add the "Month N means platform month N" sentence (#16).
5. **Half-day fix:** reconcile the two roadmaps and re-date K1/K2/K5/K7 and V3/V4 so every gate can actually fire (#13, #14, #15, #16).