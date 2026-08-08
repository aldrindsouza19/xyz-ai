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
| **agent-architecture.md** | Buildable spec for V4.1 — layers, autonomy ladder, build sequence | **errors** |
| **context-architecture.md** | Vertical criterion + the L0–L6 context ladder | **errors** |
| **archive/tools-era/product-technical-spec.md** | ⚠️ Tools-era. §1–3 survive as substrate; §4–5 dead. Carried forward, not maintained | **errors** (still linted) |
| **interviews/** | Field evidence, one file per conversation. Verbatim customer words | *legitimate* |
| **archive/tools-era/investor-panel-verdict.md** | ⚠️ Historical. Adversarial review + mitigation register | *legitimate* — its job is to quote them |
| **OPEN-DECISIONS.md** | The open founder calls (now D6–D11) | *legitimate* |
| **DECISION-LOG.md** | Every question, answer, and status | *legitimate* |
| **archive/tools-era/consistency-audit.md** | ⚠️ Historical. Raw audit output | *legitimate* |
| **canonical-facts.yaml** | **Source of truth** | n/a |

The first two are `documents:` in the registry (scanned). The rest are `meta_documents:` (skipped unless `--all`).

**Archived 2026-08-06:** everything under `archive/tools-era/` describes the superseded $29-per-tool product. Read `README.md` for what is current before citing anything there.

**Retired:** `archive/THE-CASE.md` and `archive/master-plan-v3.md` were consolidated into MASTER-PLAN.md on 2026-08-02. Do not edit or cite them; they exist only for provenance.

---

## 4. Rules that outrank a request to change them

These are load-bearing. If a change would violate one, **stop and say so** rather than making the edit.

1. **The architectural invariant** — *no tool in the **guaranteed fleet** ever executes code outside the fleet-patchable component library.* (Scope matters: D1 resolved as referral-first with a gated Workshop contingency; the unqualified phrasing is now itself a stale pattern.) Everything else — fleet patching, the priced warranty, the compliance claim, the answer to "models will get better" — is downstream. It has been silently violated twice now: once in the original Phase 3/escape-hatch text, once when D1's first recording contradicted the spec header. Any change to Workshop status goes through the 5-condition gate in `arch.invariant`, not an edit.
2. **Never claim a mitigation that the operational document contradicts.** A fix in the narrative that isn't in the spec is not a fix. This produced a claimed 14 structural mitigations of which 6 survived verification.
3. **Never sum a maintenance signal with a coverage signal** in the E0 gate. It makes the gate un-failable.
4. **Rollback is spec-rollback with data preservation, never data-rollback.** Stateful tools are forward-fix only.
5. **Don't lead the pitch with "AI writes insecure code," and don't lead with fleet patching either.** Both are tools-era residue. "AI writes insecure code" has an expiry date; *"when a flaw is found we fix every customer in one push"* describes how every SaaS product already works and differentiates against nothing. **Lead with labour** (`pitch.sell_labour`), and with the one block of work we take over (`pitch.one_block_first`). Central patching is an engineering property we should have; it is not a claim we should make.
6. **Type mitigations honestly** — A (structural) / B (sequenced) / C (disclosed). Mislabeling a B as an A is the credibility risk, not the open problem.

---

## 4b. Write for a reader with zero context

Every outward-facing document (MASTER-PLAN, INVESTOR-MEMO, and anything sent to a customer or investor) is read by someone who knows nothing about this business, this industry, or these conversations. Four rules, all learned the hard way from the cold-read panel:

1. **Gloss every acronym and industry term on first use**, in the sentence, in plain words. ACORD, CSIO, RESO, CWELCC, Xactimate, FDD, E&O, KYC, MLS, MCP, SOP and DojoOS were all undefined on first use in v4.1 until 2026-08-06. A reader who has to look something up has already stopped reading.
2. **No internal vocabulary.** "Dojo" is Code Ninjas' word for a centre; "the dojo manager" told a stranger nothing. Say what the business *is*.
3. **No unearned specifics.** "Spread across five systems" invented a number a reader can count. Either earn it or drop it.
4. **No named internal critics and no arguments with people the reader cannot see.** Keep the objection, drop the attribution.

Cheap check before shipping any document: search it for capital-letter acronyms and for words only we use, and confirm each is explained where it first appears.

---

## 4c. Simulated reviews are not evidence

`FEEDBACK-LOG.md` holds **outside signal only** — things a real person outside this project actually said. `reviews/` holds internal adversarial reads, including ones written in a named person's voice.

**Never put a simulated review in FEEDBACK-LOG, and never cite one as something that person said.** A review written by the author of the document, in a critic's voice, is the weakest form of review that exists: it can only find problems the author was already capable of seeing. It is useful for triage and worthless as validation. When one is written, it carries a banner saying so, and the next step is always to send the document to the real reader.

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

## 7. Decision status (updated 2026-08-03)

All four founder decisions (D1–D4) are **resolved** — see OPEN-DECISIONS.md status header and DECISION-LOG §F. Standing constraints that outrank edits:

- `arch.invariant` — D1 is referral-first; the Workshop is a **gated contingency** with a 5-condition opening gate. Do not add Workshop language to customer-facing copy or roadmaps without that gate passing.
- `econ.cogs_decomposition` — ONE canonical COGS build; the $9 and $19-flat derivations are superseded. Render, never re-derive locally.
- `metric.support_cost` — support is **$7.20 → $0.45/tool-month** (touches 0.80 → 0.05). The touches-as-dollars transcription error is a named stale pattern.
- `gate.dates_relative` — all gates are T+N from funding close; calendar dates from Aug-2026 drafts are void.
- Three questions remain evidence-gated (Phase 0): Workshop demand sizing, repair/change adjudication cost at the $12 tier, and the change-frequency basis for the "20" allowance.
