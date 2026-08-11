# DojoOS — The Real One
**Updated 2026-08-04 after locating the original at `~/Code Ninjas/DojoOS/` (built March–April 2026 — four months BEFORE the xyz-ai master plan existed). This supersedes the reconstructed brief; the reconstruction is in git history.**

> 📄 **Record of the prototype, not a plan document.** v6.0 does not cite DojoOS as evidence. Kept as the description of what was built.

## What actually exists

A working system, not a document: **~17,300 lines of Python** (FastAPI backend), a 6-page Command Center frontend (Vite/TS), a Discord bot for instructor input, and a 113KB product strategy plus a 30KB business strategy. Built to replace a departing center director ($55–75K/yr) at Code Ninjas Coquitlam (#15 of 67 nationally; $32K/mo revenue; the diagnosed problem: 91st-percentile lead generation, 34th-percentile conversion — "the best marketer and worst closer in the network").

**Architecture as built:** 8 planned agents (Sales, Student Experience, Marketing, KPI, Operations, Communications, Research, Finance Orchestrator — five implemented in code), running on a Mac Mini at ~$65/mo opex. Three knowledge layers: **5,200+ ChromaDB passages from 15 franchise playbooks + IMPACT curriculum + 20 CD knowledge-transfer files** (the SOP layer); a structured data cache (51 months of KPIs, 1,450 student records, 963 attrition records with causes, ads history); and per-agent memory. Governance that independently converges on xyz-ai's instincts: **every factual claim must cite a playbook page; every recommendation carries a confidence score; every action is logged; owner approval gates output; a conflict hierarchy (Finance wins) resolves inter-agent disputes.** Learning: corrections become permanent rules; overrides and quick-approvals are implicit signals; insights propagate cross-agent; weekly self-review.

## Why this matters to xyz-ai — the two projects converge from opposite directions

**DojoOS built the agent layer over OTHER PEOPLE'S substrates — and its own "Data Quality Gaps" table is the empirical case for the xyz-ai substrate thesis.** Every gap it documents exists because the system of record is someone else's: MyStudio = manual weekly CSV export, no real-time events; LineLeader = **email-notification parsing** (no API), polled via MS Graph every 60s; Grasshopper phones = no API at all; attribution = blank; NPS = quarterly manual. DojoOS pays the integration tax that Lassie pays (Dentrix agents) and that xyz-ai tools eliminate by construction: on the tool substrate, those same events are **typed, real-time, permissioned, native**.

| DojoOS (Mar 2026, empirical) | xyz-ai (Aug 2026, derived) | Verdict |
|---|---|---|
| SOP layer: 15 playbooks → 5,200 passages, citations mandatory | "The franchise ops manual IS the pre-written context" | Same claim — one built, one argued |
| Corrections → permanent rules; override/approval signals | The context flywheel; W-table corrections; trust-boundary log | Same mechanism |
| Recommendations gated on owner approval | Graduated autonomy L1 ("suggest; nothing external without the tap") | DojoOS is L1 in production design |
| Confidence scores, audit trail, conflict hierarchy | Invariants, audit log, deterministic gates | Convergent governance |
| CSV parsing, email scraping, no-API workarounds | Tools as native substrate: typed events, real-time | **The gap table = the substrate thesis, proven by pain** |
| Bespoke to one location — configs, prompts, pipelines hand-fit | Fleet homogeneity: pack once, deploy per location | **The productization gap DojoOS cannot cross alone** |

**The synthesis — DojoOS v2:** the eight agents re-grounded on the xyz-ai tool substrate. The dojo's tools (enrollment tracker, trial-lead chaser, class scheduler, belt progress, inventory, parent comms) become the typed action space; the playbook layer + per-location memory becomes the context; the approval ladder becomes graduated autonomy; and the fleet makes it deployable to franchisee #2 without hand-porting — the exact O(customers)→O(classes) move. **DojoOS proved the demand and the mechanism at n=1; xyz-ai is the architecture that makes it a product.**

## What DojoOS adds to the evidence base (things no deck can fake)

- **Customer #0 already exists and predates the strategy** — the founder built and specced this for his own P&L before the master plan was written. Phase 0 is not a plan; it partially already happened.
- **Real context corpus:** the Knowledge-Extraction Questionnaire + 20 CD-transfer files = the manual trust-boundary/SOP capture the tools would automate; 963 attrition records with causes = a native E0-adjacent dataset for THIS business.
- **The ROI frame franchisees understand:** $780/yr system vs $55–75K/yr director-replacement — the wages anchor, stated in a franchisee's own language.
- **PII discipline already present** (.pii-vault, anonymized data symlink) — the posture xyz-ai's DPA requires.

## Honest tensions to resolve before DojoOS v2 ships beyond the founder's dojo

1. **The framing:** DojoOS says "replaces the center director." xyz-ai's line is "tool the operator, not replace her." Owner-automating-a-vacancy is fine at n=1; productized, the frame must be *"fill the vacancy, augment the owner"* — or it drifts onto the Polsia axis the strategy explicitly rejected.
2. **Franchisor + vendor ToS:** email-parsing LineLeader and automating MyStudio flows live in ToS gray zones, and system-wide deployment crosses approved-vendor rules. Own dojo → peers → blessing, unchanged.
3. **Agent-heaviness vs the ladder:** 8 agents + orchestrator is ahead of the L1-first discipline; v2 should re-enter through the ladder (suggest → earned autopilot per workflow), not port the full orchestra.
4. **Deployment status unknown:** the repo's activity ends April 7, 2026. Whether DojoOS ran in production April→August — approval rates, corrections, KPI movement, what the owners overrode — is the single most valuable unharvested dataset in the company. **Open question for the founder.**

## Status
Feeds D5 as its strongest evidence. Not yet merged into the master plan (pending the D5 call). The original strategy docs remain canonical at `~/Code Ninjas/DojoOS/{DojoOS-Product-Strategy.md, BUSINESS-STRATEGY.md}`.
