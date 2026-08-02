# Change protocol for this document set
**Read this before editing any file in this directory. It applies to humans and to AI sessions.**

This corpus contradicted itself in ~20 places once, because edits were applied to headlines and not propagated into the operational documents. This file exists to stop that recurring.

---

## 1. The rule

> **No number, gate, date, price, or load-bearing claim may be edited in a document. Edit it in [`canonical-facts.yaml`](canonical-facts.yaml) first, then propagate.**

Documents are *renderings* of the facts registry. If the two disagree, the registry wins.

---

## 2. The change procedure — follow every step

1. **Find the fact** in `canonical-facts.yaml`. If it doesn't exist and it's load-bearing, **add it** (id, value, note, stale, propagates_to).
2. **Update `value`.**
3. **Add the old value to `stale`** as a regex. This is what makes the old value detectable everywhere else.
4. **Follow `propagates_to`.** Every listed fact is downstream and must be re-derived, not just re-worded. If you change `price.first_tool`, you owe a recomputed SAM, SOM, LTV, max CAC, ARPU, and gross margin — *this is exactly the step that was skipped last time.*
5. **Run the linter:** `python3 tools/check_consistency.py`
6. **Fix every hit** in the live documents.
7. **Re-run until clean**, then `--strict` should exit 0.
8. **Add a CHANGELOG.md entry**: what changed, why, which facts, which documents.
9. **Update DECISION-LOG.md** if the change answers or reopens a question.

```bash
python3 tools/check_consistency.py                      # report
python3 tools/check_consistency.py --strict             # CI mode, exit 1 on hits
python3 tools/check_consistency.py --unresolved         # what's blocked on a decision
python3 tools/check_consistency.py --fact price.first_tool
python3 tools/check_consistency.py --all                # include meta docs
```

---

## 3. Document roles — know which you're editing

| Document | Role | Stale values here are… |
|---|---|---|
| **MASTER-PLAN.md** | The single canonical plan. First-read narrative for investors and founding team, self-contained, covering case + product + technical design | **errors** |
| **product-technical-spec.md** | Buildable spec. Assembled from modules — **highest contradiction risk** | **errors** |
| **investor-panel-verdict.md** | Adversarial review + mitigation register | *legitimate* — its job is to quote them |
| **OPEN-DECISIONS.md** | The four calls that are the founder's | *legitimate* |
| **DECISION-LOG.md** | Every question, answer, and status | *legitimate* |
| **consistency-audit.md** | Raw audit output | *legitimate* |
| **canonical-facts.yaml** | **Source of truth** | n/a |

The first two are `documents:` in the registry (scanned). The rest are `meta_documents:` (skipped unless `--all`).

**Retired:** `archive/THE-CASE.md` and `archive/master-plan-v3.md` were consolidated into MASTER-PLAN.md on 2026-08-02. Do not edit or cite them; they exist only for provenance.

---

## 4. Rules that outrank a request to change them

These are load-bearing. If a change would violate one, **stop and say so** rather than making the edit.

1. **The architectural invariant** — *no tool ever executes code outside the fleet-patchable component library.* Everything else (fleet patching, the priced warranty, the compliance claim, the answer to "models will get better") is downstream. It has already been silently violated once, in three places. If someone asks for an escape hatch, that is OPEN-DECISION D1, not an edit.
2. **Never claim a mitigation that the operational document contradicts.** A fix in the narrative that isn't in the spec is not a fix. This produced a claimed 14 structural mitigations of which 6 survived verification.
3. **Never sum a maintenance signal with a coverage signal** in the E0 gate. It makes the gate un-failable.
4. **Rollback is spec-rollback with data preservation, never data-rollback.** Stateful tools are forward-fix only.
5. **Don't lead the pitch with "AI writes insecure code."** It has an expiry date. Lead with *"when a flaw is found, we fix every customer in one push."*
6. **Type mitigations honestly** — A (structural) / B (sequenced) / C (disclosed). Mislabeling a B as an A is the credibility risk, not the open problem.

---

## 5. When adding a new claim

Ask, in order:
- **Is it a number?** → registry first.
- **Does it depend on a number?** → add `depends_on`, and add this fact to the upstream fact's `propagates_to`.
- **Does it contradict anything?** → run the linter *before* writing, not after.
- **Is it a fix for a panel objection?** → update the mitigation register in `investor-panel-verdict.md §5` with mechanism, location, residual risk, and reopen condition. Not just "fixed."
- **Is it actually a decision the founder must make?** → OPEN-DECISIONS.md, don't decide it silently.

---

## 6. Avoiding false positives

The linter suppresses a hit when the line contains an exemption marker (`SUPERSEDED`, `retained for the record`, `~~`, a competitor name, `Claimed:`, …), sits in a fenced code block, or lives in a meta document.

**When you deliberately quote a superseded value in a live document**, mark it:

```markdown
(Superseded text, retained for the record: *"...old value..."*)
```

**Do not** add a marker just to silence a hit you don't want to fix. If the value is genuinely stale, fix it; if it's genuinely a quote, mark it. A registry that lies is worse than no registry.

---

## 7. Currently unresolved — do not "fix" these silently

Four facts are `UNRESOLVED` / `BLOCKING` and are gated on founder decisions in **OPEN-DECISIONS.md**:

- `econ.gross_margin` — four conflicting figures (86/88/85/**60**%); the 60% drives every LTV and GTM conclusion
- `econ.max_cac` — must be recomputed at the $29 ladder; may invalidate "paid acquisition is unaffordable"
- `arch.invariant` — D1, escape hatch or no escape hatch
- `price.allowance` — D2, is the repair side capped
- `library.coverage_forecast` — the forecast (62%) sits below its own gate (≥70%)

If asked to make the documents "consistent," these cannot be resolved by editing. They need a decision.
