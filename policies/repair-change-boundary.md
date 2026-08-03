# The Repair / Change Boundary
**Policy v1.0 · D2 resolution (Option C) · Binding for support, billing, and the router**

The priced warranty caps *changes* (20/tool/month) and leaves *repairs* free. That makes this boundary financially load-bearing — and the customer supplies the classification input with a monetary incentive to say "it's broken." This document is the arbiter, so the decision is a lookup, not a per-agent judgment call.

---

## 1. The definitions

> **A REPAIR restores the tool to what it already promised.**
> **A CHANGE makes the tool promise something new.**

The test is never the customer's words ("it's broken" / "can you add"). It is one question:

> **Did the tool previously do this correctly?**
> Yes, and it stopped or is wrong → **REPAIR**. No, it never did this → **CHANGE**.

"Previously do this correctly" is evaluated against the tool's **spec and its own history** (the audit log shows what it did), not against what the customer believed it did.

## 2. The tiebreak

**When genuinely ambiguous after applying §4's examples: classify as REPAIR.** Rationale: a mis-billed change costs us one unit of inference and minutes of compute; a mis-billed repair costs the relationship — an asymmetry of kind, not degree (the precise marginal cost of a change is a declared Phase-0 measurand, §6; until measured we do not quote a number). The tiebreak is a *tiebreak*, not a default for every claim: apply the examples first.

## 3. What is always free, regardless of anything

- Anything caused by **us**: a component defect, a bad patch, a failed generation, our model's retries, an infrastructure incident.
- Anything caused by **a platform change**: a connector's upstream API changed, a template was deprecated, a migration altered behavior.
- **Clarifications and questions** ("how do I…", "where did X go") — never metered.
- **Undo** — one-tap reversal of any write or any of our changes within **24 hours** (matching the chat layer's undo window). Reverting our work is never billed at any age (W11). Reverting *your own* past decisions outside the undo window is a change (W12) — the boundary is *whose work* is being reverted and *when*, never the verb the customer used.
- The **first change after a repair**, when the repair revealed the tool was mis-built against the original stated intent (see W7).

## 4. Worked examples — adversarial by design

| # | The customer says | Classification | Why |
|---|---|---|---|
| W1 | "The restock alert didn't fire yesterday" (it fired for months) | **REPAIR** | Previously worked; stopped |
| W2 | "The restock alert should also text my supplier" | **CHANGE** | New promise |
| W3 | "It's broken — it doesn't track deposits" (tool never tracked deposits) | **CHANGE** | Never promised it. Say so kindly: *"It never did — want me to add it? That's one of your 20 monthly changes."* |
| W4 | "The total is wrong" — total omits tax, spec never mentioned tax | **REPAIR** | The *money component's invariant* owns tax. A wrong total is our defect even if the spec was silent — invariants outrank spec silence |
| W5 | "The total is wrong" — customer now wants tips included in "total" | **CHANGE** | Redefining the metric, not correcting it |
| W6 | "Maria can see the prices, she shouldn't" — spec says Members see prices | **CHANGE** (permission edit) — but free if the owner's original request said staff shouldn't see cost (see W7) | Against spec-as-built it works as designed |
| W7 | Same, and the creation transcript shows the owner said "my staff shouldn't see what I pay" | **REPAIR + the corrective change is free** | We mis-built against stated intent. The transcript (`created_from_thread`) is the evidence |
| W8 | "The calendar stopped syncing" (Outlook token expired) | **REPAIR** (F4) | Re-auth is a repair path even though the fix needs the customer's tap |
| W9 | "Sync it to my *other* calendar too" | **CHANGE** | New integration |
| W10 | "It's slow" | **REPAIR** | Performance is part of the promise |
| W11 | "Undo what you did yesterday" (yesterday's change made it worse) | **REPAIR** — and the consumed change is refunded | Reverting our work is never billed |
| W12 | "Change it back to how it was in March" (three changes ago, all worked) | **CHANGE** | Rollback of *their* decisions is a change |
| W13 | "The new field you added isn't on the staff's screen" (added yesterday) | **REPAIR** | The change was incomplete — finishing our work is ours |
| W14 | "Add the same deposit field to my other tool too" | **CHANGE** (on the other tool) | Per-tool allowance; cross-tool copying is a change on the target |
| W15 | "Fix the spelling of 'recieved' on the form" | **CHANGE, but never metered** | Cosmetic micro-edits are de-minimis: free, capped by common sense, logged |
| W16 | "It logged 45 twice" (customer double-sent) | **REPAIR-class support** | Data fixes from our UX ambiguity are ours; we also fix the UX |
| W17 | "My accountant needs a different export format" | **CHANGE** | New output promise |
| W18 | "The export is missing rows" | **REPAIR** | Export promised completeness |
| W19 | Owner asks for a 21st change in a month | **Conversation, never a bill.** Options: wait for the 1st, re-tier, or — if several requests share one theme — a scoped rebuild counted as one change | The cap starts a conversation; §2's spirit governs |
| W20 | "This whole tool is wrong, rebuild it" (tool matches the transcript) | **CHANGE(s)**, scoped in conversation | Matches stated intent → new intent |
| W21 | *One message, three intents:* "the alert didn't fire, also add my supplier's number to it, and how do I export this?" | **Decompose: REPAIR + CHANGE + free clarification** — each part classified separately, the customer told the split in one sentence ("Fixed the alert; adding the supplier field used one of your changes; here's export") | The modal real message bundles intents; classification is per-intent, never per-message |

## 4b. Who classifies

**The router classifies, by lookup against this table** — that is the point of writing W1–W21 as cases: classification is deterministic given (spec, audit log, transcript, W-table). A human touches classification only on **dispute** or on a **W19 conversation**. Every classification is logged with its W-case number.

## 5. The internal repair budget (never customer-visible)

Per tool per month: **12 automated regeneration attempts or $1.50 of repair inference, whichever first; burst limit 3 attempts per incident.** Exhaustion routes to **human triage — never to a customer bill and never to a dead tool.** A tool that exhausts its budget two months running triggers the underwriting review (re-tier or root-cause), per the escalation valve. This replaces the old daily 3/24h breaker, which permitted ~90 loops/month.

## 6. Measurement (Phase 0 obligation)

The marginal cost of a *change* under constrained assembly is unmeasured — and it prices the allowance. Phase 0 measures it on ten concierge tools: p50/p95 tokens per change, attempts per change, human minutes per change, **plus adjudication minutes, dispute minutes, and W19-conversation minutes — the cost of administering this policy itself** (one W19 conversation at $9/touch is 31% of a $29 month and 75% of a $12 month; the policy must be affordable at the $12 tier or the tier is mispriced). The "20" is re-derived from the observed p90 before billing launches. Until then, 20 is a placeholder with a declared basis, not a commitment discovered in an invoice.

## 7. Anti-gaming, both directions

- **Customer-side:** classification never relies on the customer's wording; it relies on spec + audit log + creation transcript. Repeated "it's broken" claims that are W3-class get the honest answer each time, and the pattern is surfaced to the owner monthly, not litigated per message.
- **Our side:** every classification is logged with its W-case number. A quarterly audit samples 50 classifications; if >5% of CHANGEs should have been REPAIRs under this document, support is retrained and the affected customers are credited. The policy binds us more than them — that is the point.
