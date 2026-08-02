# Changelog

Every change to a canonical fact. Newest first. See [CLAUDE.md](CLAUDE.md) for the procedure.

## [1.0] — 2026-08-02 · Governance established

### Added
- **MASTER-PLAN.md** — self-contained first-read document for investors and founding team.
- **Connectors** (`product-technical-spec §6.15`) — P0 catalog incl. **Microsoft 365 / Outlook mail + calendar**, which Base44 has no native connector for. Platform-authored components under the invariant: secrets never in a ToolSpec, egress proxy-enforced, OAuth brokered centrally. F4 (auth expiry) treated as the top cause of silent tool death.
- **Workspace layer** (`§6.14`) — shared account-level entities, referenced not copied. Month-1 irreversible. Split-arm tested in E2.
- **The constrained-vs-open cost argument** (`MASTER-PLAN §2b`, `THE-CASE §5`).
- **Scope boundary** — "the tool a business runs *with*, not the platform it's built *on*." Caps: ≤25 members / ≤50k rows / ≤5GB.
- **Autopsy category (e)** — *"maintaining it cost more than it saved"* — plus a causal arm (proactive-maintenance vs break-fix cohorts).
- Governance: `canonical-facts.yaml`, `tools/check_consistency.py`, `CLAUDE.md`, this file, `DECISION-LOG.md`.

### Changed
- `price.first_tool` $19 flat → **$29 / $19 / $12 ladder** with a 20-change allowance. ⚠️ **`propagates_to` NOT yet discharged** — SAM, SOM, LTV, max CAC, ARPU and the path to $100M ARR are still computed at $19. See OPEN-DECISIONS D4.
- `metric.north_star` Net Living **Tools** → Net Living **Accounts**, non-owner session required. Targets added.
- `gate.e0_autopsy` — `(a)+(d) < 40%` → **`(a) < 30%`**, reported separately. Summing a maintenance signal with a coverage signal made the gate un-failable.
- `arch.rollback` — flow script (v) corrected from auto-rollback on a stateful tool to forward-fix.
- Mitigation scorecard corrected in place: **claimed 14 structural → 6 verified.**

### Removed
- `semi-open generation` from spec Phase 4 → **library expansion only**.
- The `below 50% coverage, pull the escape hatch to M5` contingency — a pre-committed date to breach the invariant.
- Tier-1 renamed from *"custom expression escape hatch"* to **performance tier, platform-authored code only**.
- Refuted pricing copy *"Building is free. Fixing is free. Changing is free."*

### Known open (blocked on decisions, not edits)
`econ.gross_margin` (4 conflicting figures) · `econ.max_cac` (recompute at $29) · `arch.invariant` (D1) · `price.allowance` (D2) · `library.coverage_forecast` (62% forecast vs ≥70% gate) · Phase 0 dating (D3).
