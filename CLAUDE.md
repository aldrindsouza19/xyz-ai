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
python3 tools/check_conformance.py --strict             # stale IDEAS: headers + retired ideas
python3 tools/check_consistency.py                      # stale VALUES: report
python3 tools/check_consistency.py --strict             # CI mode, exit 1 on hits
python3 tools/check_consistency.py --unresolved         # what's blocked on a decision
python3 tools/check_consistency.py --fact price.first_tool
python3 tools/check_consistency.py --all                # include meta docs
```

---

## 3. Document roles, and the conformance header

**Every document in this repository declares which plan version it was written against, in a header on line 3.** A document without one is unverified. The vocabulary is in [README](README.md): ✅ conforms to v6.0 · ⚠️ written against an older version · 📄 record · 🗄️ historical · `archive/` dead.

| Document | Role | Stale content here is… |
|---|---|---|
| **MASTER-PLAN.md** | ✅ The canonical plan (v6.0, founder-written) | **an error** |
| **INVESTOR-MEMO.md** | ✅ 2-page derivative. May never contradict the plan | **an error** |
| **DESIGN-BRIEF.md** | ✅ Product and technical principles. The engineering constitution | **an error** |
| **BLOCK-DECISION.md** | 🔴 The unfilled sheet that gates the build | n/a |
| **design-gaps.md** · **study-plan.md** | ✅ Open questions and the syllabus | **an error** |
| **product/** | ✅ tech · product+UX · interview guide. **Three documents that move together** — every requirement has an ID and a source; if one changes, check the other two in the same edit | **an error** |
| **interviews/** · **competitors/** · **FEEDBACK-LOG.md** | 📄 Evidence and teardowns | *legitimate* — they record what was true when observed |
| **OPEN-DECISIONS.md** · **DECISION-LOG.md** · **CHANGELOG.md** | Records of decisions and changes | *legitimate* |
| **canonical-facts.yaml** | **Source of truth** | n/a |
| **archive/** | 🗄️ Dead products. Do not cite | n/a |

**Two checkers, and they catch different things.** `check_consistency.py` catches stale **values** (a number that changed). `check_conformance.py` catches stale **ideas** (a strategy that was retired) by verifying every document declares a plan version and that no canonical document carries a retired idea. **Run both.**

**When a plan version changes:** bump `PLAN` and `RETIRED` in `tools/check_conformance.py`, re-header every document, archive what cannot be brought forward, mark superseded facts in the registry with the replacement's id, and record the drops in CHANGELOG. Do not leave a document unlabelled — an unlabelled stale document is how a future session hallucinates a dead strategy back into the plan.

## 4. Rules that outrank a request to change them

> **Rewritten 2026-08-06.** The previous rules 1–4 and 6 governed the superseded $29-per-tool product — the fleet invariant, the Workshop tier, the E0 coverage gate, ToolSpec rollback, mitigation typing. They are preserved in `archive/tools-era/` and **must not be applied to the current product.** A future session reading them as live is exactly the failure this file exists to prevent.

1. **MASTER-PLAN v6.0 is canonical.** It was written by the founder and is confirmed. Where any other document disagrees with it, v6.0 wins and the other document is stale. Do not "improve" v6.0's positioning without being asked.
2. **One block per vertical, never a suite.** v6.0 enters each vertical through one named block that controls getting paid or staying compliant. Do not reintroduce breadth into the pitch.
3. **Trust is staged and the last rung is bounded.** Shadow → suggestions → limited autopilot, for that block only. Anything touching a client or money keeps permanent human approval. Every decision inspectable.
4. **Never soften the data commitment.** Customer data is never used to train models or improve another customer's agent; only human-reviewed anonymised structural patterns strengthen the shared package. This is a plan-level promise, not an implementation detail.
5. **Lead with labour.** Not with architecture, not with integration, not with central patching. A product that adds software without removing labour loses.
6. **Unvalidated numbers are labelled.** The 20% pricing rule and the hours figure it multiplies are hypotheses. So are the five competitors v6.0 names that we have not checked. Label them, or do not use them.

## 4a. Deliverables — markdown by default

**Do not generate .docx or .pdf for every change.** Markdown in the repo is the deliverable. Rendered files are produced **only when asked**, and only for the document actually being shared.

`tools/make_docx.js` and the PDF step exist for when a document is going to someone outside the working session. Running them on every edit produces a folder full of stale binaries and buries the change that mattered.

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

## 7. Decision status

**MASTER-PLAN v6.0 (2026-08-06) is canonical and confirmed by the founder.** D1–D5 belong to superseded products and are closed; see `archive/tools-era/` for their reasoning. The live calls are in [OPEN-DECISIONS.md](OPEN-DECISIONS.md).

Standing items that outrank an edit:
- `econ.v6_pricing` — ~20% of average annual hours saved, as a package price. **Unvalidated. Label it.**
- `market.verticals_v6` — clinics/dental, childcare, insurance brokerage, mortgage brokerage, restoration. Canada first. Real estate is out; franchises are an entry point, not a vertical.
- `arch.interface_web_app` — the primary interface is a simple web app. The messaging-first framing of v4.1–v5.0 is retired.
- `policy.no_cross_customer_training` — plan-level commitment.
- `fact.competitors_v6_UNVERIFIED` — five of the eight competitors named in v6.0 have not been checked.
