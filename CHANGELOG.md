# Changelog

Every change to a canonical fact. Newest first. See [CLAUDE.md](CLAUDE.md) for the procedure.

## [3.2] — 2026-12-28 · Sanitised for public release

### Confidentiality
No canonical fact changed. This pass removes material that belongs to third parties or is private business data, so the repository can be public.

- **Interview 01 anonymised.** The subject, their co-founder, a named member of staff and the firm are no longer identified; the firm's tagline, founding year, provinces served, client count, team size and the subject's employer history are removed. Quote attributions changed to `> Founder:`. The file is renamed `interviews/2026-08-06-financial-planning-firm.md`. Every finding, quote and verdict is preserved — only the identity is gone.
- **Raw interview notes deleted** (`...-RAW-notes.docx`). A binary cannot be reliably redacted, and the sanitised markdown carries the content that mattered.
- **Private business metrics removed** from `dojo-os.md` and the v5 archive: monthly revenue, network ranking, conversion percentiles, a salary band, and exact record counts. The architecture and the argument are unchanged.
- **Franchisor material de-identified**: the named curriculum and the playbook and handover file counts are now described generically.

**Second pass.** A full scan found material the first pass missed:

- **Three further real people de-attributed** in `FEEDBACK-LOG.md` — a cold reader, another franchise owner and a contact are now described by role. A verbatim message quoted from a private owners' channel is replaced by a paraphrase; the channel is no longer identified.
- **A verbatim customer quote removed** from `DESIGN-BRIEF.md` §233 and replaced by its substance.
- **Vendor and terms-of-service material rewritten** in `dojo-os.md`: three named vendors and the description of how their systems were being read are gone, as is a line characterising the integration's terms position.
- **A third party's authenticated console path removed** from the v5 archive.
- **Fact IDs renamed** `evidence.raf_*` → `evidence.field01_*`, and the `RAF` source key → `FIELD-01`, across the registry, the changelog and all three `product/` documents. The initials identified the firm.
- **Owner's legal name removed** from generated-document metadata (`tools/make_docx.js`); local filesystem paths that exposed the OS username genericised.
- **Binaries untracked and the `.gitignore` rules that force-committed them deleted.** No `.docx` or `.pdf` is tracked, which README §109 already claimed.
- The v5 cold-read file is renamed; its previous name carried a real person's name.

Both linters pass. **Prior commits still contain the original text; history has not been rewritten.**

## [3.1] — 2026-08-06 · Repo cleaned; review absorbed; the block-decision sheet

### Cleanup
- **All generated `.docx` and `.pdf` removed** and gitignored. Markdown is the deliverable; rendered files on request only (CLAUDE.md §4a). The two source documents kept — the raw interview notes and the original master plan.
- **`agent-architecture.md`, `context-architecture.md` and the v5 review archived** to `archive/v5-era/`. They were written against v5.0 and are superseded by DESIGN-BRIEF v1.3. **Two things were ported out before archiving**, because they are still true and lived nowhere else: the **two-store rule** (semantic vs authoritative context — no identifier, amount, date or status ever reaches the model as retrieved prose) into the brief, and the **runtime build-vs-buy question** with its three acceptance criteria into the research agenda.
- `customer-interviews.md` re-targeted to v6.0's verticals. `policies/` and `reviews/` folded away. Registry document lists, conformance checker and both role tables updated. Root is now 14 markdown files and four directories.

### Review absorbed (external review of the three-document set)
The review's central point is accepted: **the intellectual work is ahead of the commercial commitment**, and further mechanism refinement is polish on a plan for an unchosen product.

- **`gate.exception_ownership_pilot`** — a provisional rule instead of a philosophy: for the pilot, **the customer's staff own exceptions**, we measure minutes per case and build the taxonomy from what they handle. The conservative side of the fork, deliberately. Without it the margin arithmetic is fiction. Consequence stated plainly: during the pilot **we own the completion, they still own the exceptions** — softer than v6.0's "we own the outcome," and not to be oversold.
- **`principle.adoption_mechanisms`** — C2 was correctly identified in the gaps file and then left thin in the brief. *"If staff need training, the design failed"* is necessary and not sufficient. Three pilot rules added: **owner-champion requirement (no champion, no pilot)**, staff-visible value during shadow (*fewer repeat chases, less rework* — never *"the assistant is learning how you work"*), and a kill switch they can reach without asking us. New weekly risk row: **staff route around the case view.**
- **Research scoped to the chosen block**, not all five verticals — a general programme contradicts the plan's own posture.
- **Study plan reframed**: only Module 1 plus exception ownership are mandatory before code. The rest is just-in-time. 47 items is an inventory, not a curriculum, and treating it as one is how a syllabus becomes a substitute for freezing a block.

### Added
- **BLOCK-DECISION.md** — the one page the review called highest-leverage. Six unfilled lines, all decisions and no research, plus a published kill-list. `process.block_decision_gates_build` records that **nothing in the build starts before it is signed.**

## [3.0] — 2026-08-06 · MASTER-PLAN v6.0 — founder redraft, canonical

The founder rewrote the plan and confirmed it. **v6.0 supersedes v5.0 entirely and wins every disagreement with any other document.** 1,620 words.

### What v6.0 changes
| | v5.0 | **v6.0** |
|---|---|---|
| Verticals | insurance, restoration, daycare, real estate, franchises | **clinics/dental, childcare, insurance brokerage, mortgage brokerage, restoration — Canada first** |
| Franchises | vertical #1 | **a practical entry point, not a vertical** |
| Real estate | in | **out** |
| Pricing | "we will not publish a price we haven't charged" | **~20% of average annual hours saved, as a package price** |
| Interface | one messaging thread | **a simple web app** |
| Proof | backtest against history, then shadow | **shadow → suggestions → limited autopilot** |
| DojoOS | cited as evidence | **not cited** |
| Structure | 9 sections, 4,442 words | **7 sections, 1,620 words** |

### Registry
- **Added** `market.verticals_v6`, `econ.v6_pricing`, `arch.interface_web_app`, `policy.no_cross_customer_training`, `arch.three_non_negotiables`, `fact.competitors_v6_UNVERIFIED`.
- **Superseded** `econ.v4_pricing_position`. **Flagged** `arch.backtest_first` as no longer a plan commitment (which also retires the exposure in `risk.backtest_data_availability`).
- Stale patterns added for the retired messaging-first phrasing and the old vertical list.

### The anti-hallucination work (the founder's third ask)
The real risk was not the prose, it was **`CLAUDE.md`, which every future session in this directory loads automatically** — and whose rules 1–4, 6 and §7 all governed the dead $29-per-tool product (the fleet invariant, the Workshop tier, the E0 coverage gate, ToolSpec rollback). A future session would have read those as live.

- **`CLAUDE.md` §3, §4 and §7 rewritten for v6.0.** The tools-era rules are explicitly retired with a note saying so.
- **Conformance headers on every document**, stating which plan version it was written against and, for the ⚠️ ones, exactly what survived and what is stale. Vocabulary: ✅ conforms · ⚠️ older version · 📄 record · 🗄️ historical · `archive/` dead. **A document with no header is unverified.**
- **`policies/repair-change-boundary.md` archived** — it defined the repair/change boundary for the $29 warranty.
- **README rewritten** around a single instruction: *MASTER-PLAN v6.0 wins every disagreement*, with the header vocabulary and a v5→v6 diff table.
- **INVESTOR-MEMO rewritten from v6.0** rather than patched.
- **OPEN-DECISIONS re-based**: D11 and D13 superseded, D8 downgraded, D7 now optional, two new items added.

### Dropped by the redraft — flagged, not restored
The founder removed these deliberately, and they are **not** being argued back in: the backtest-against-history mechanism, DojoOS as evidence, Code Ninjas unit counts and the FDD citation, real estate, franchises-as-vertical, the messaging-first interface, and the "why us" / founder-market-fit section, which has no equivalent in v6.0.

### Owed
Five of the eight competitors v6.0 names — **Pace, Strala, Anterior, Tali, TaxGPT** — have never been checked by us. Lassie, Probook and Focal are verified. The 20% pricing rule and the average-hours figure beneath it are both unvalidated.

## [2.0] — 2026-08-06 · MASTER-PLAN v5.0: restructured

Founder, reading it end to end: *"content is all over the place, there is no steady flow from section to section, new concepts or verticals are introduced per session."* Correct — the document had accreted a patch per session for two days and nobody had rebuilt the argument.

### What was actually wrong (measured, not asserted)
- **Inverted balance.** §3 (1,144 words) and §4 (1,075) were 44% of the document; **§5 "Why us" — carrying the only real edge — was 105 words.**
- **The example cast changed every section.** Opening used insurance/daycare/plumbing/franchise; §2's worked examples were café, oat milk, tomatoes, mortgage broker, plumber; §4 committed to insurance/restoration/daycare/real estate/franchises. **None of §2's examples were among the five.**
- **A direct contradiction.** §4 excluded cafés and restaurants ("they fail all three tests") while §2 used a café as a flagship worked example.
- **The document argued against itself.** §2 sold three layers; §4 said *"a package that opens with four capabilities sells none of them."*
- **Everything said twice.** Opening re-told §1; Lassie/Probook in §3 *and* §4; "one block not a suite" in §2 *and* §4; DojoOS in §4 *and* §5; backtest in opening *and* §7; shadow in §2 *and* §7.
- **No spine.** The core idea — *pick businesses where a counterparty writes the spec and grades the work* — was asserted in the opening, re-derived on page four, with a competitive-and-engineering section wedged between.

### The restructure
Opening kept **verbatim** (approved line by line over the preceding session). Everything after it rebuilt into nine sections that only move forward: problem → what we do → **why it works** (the counterparty insight, promoted from page four to its own section) → who we serve and in what order → why us → who else is here → how we make money → what we must prove and what could kill it → where this goes.

- **One cast of examples throughout: the five trades only.** Café, oat milk, tomatoes, dry cleaner and the mortgage-broker flow are gone; the plumbing example survives as a *restoration contractor*, which is on the list and does that exact work. Cafés and restaurants now appear only where they belong — as the excluded category, and as businesses running incumbent software.
- **The platform access matrix moved to [agent-architecture.md §3](agent-architecture.md).** It is engineering detail and was sitting in the middle of a narrative document. §6 now refers to it in one sentence.
- **§5 "Why us" rewritten and tripled (105 → 301 words)**, and made honest: *"In franchises, we are not a vendor. We are a member… Outside franchises we do not have that, and we should stop implying we do."* Plus the two candidate edges named as untested — building for firms with **no system of record at all**, and the accumulated record of what each owner approved and overruled.
- **§4 states D13 openly** rather than presuming insurance is second: the choice between insurance brokerage and restoration is made after the second interview round, with the tradeoff named.
- **Three-layer pitch removed** from §2. The capabilities are now described as *how* the one block gets done, not as three things we sell.

### Result
**4,991 → 4,233 words** with **every load-bearing fact verified present** (mechanically checked: 245 units/FDD, the Lassie and Probook figures, Focal, FranConnect, the incumbent assistants, ACORD/CSIO/RESO/Xactimate/CWELCC, 11x, Slack/Glean, SOC 2, the split gate and flagging test, the five-paying-account wall, export stance, the unmeasured coverage number, the D8 caveat). Section balance now runs 245–709 words with no section dominating. Linter strict-clean.

## [1.12] — 2026-08-06 · Fleet patching retired as a competitive claim

Founder: *"this is old from v3."* Correct, and it was still doing work in five live places — including an explicit instruction in CLAUDE.md to **lead the pitch with it**.

- `pitch.fleet_patching_not_a_moat` — "fleet patching", "O(defect classes) vs O(customers)", *"when a flaw is found we fix every customer in one push"* and *"a codebase per user vs a row per user"* were the moat of the superseded $29-per-tool product, where each customer genuinely owned a separate generated artefact. In a connector-based agentic product, **central patching is how every hosted product works** — Focal, Lassie, Probook and every SaaS incumbent patch once and ship to everyone. All now linted stale patterns.
- **CLAUDE.md rule 5 rewritten.** It previously said *"Lead with 'when a flaw is found, we fix every customer in one push.'"* Now: don't lead with that or with "AI writes insecure code" — both are tools-era residue. Lead with labour and with the one block of work we take over.
- **MASTER-PLAN §2** — reviewed components reframed from differentiator to safety property: *"nothing unreviewed ever runs against a customer's data… That is a safety property we think a buyer is right to ask about; it is not a reason to choose us over anyone else."*
- **agent-architecture.md** — central patching restated as an engineering requirement, explicitly "table stakes rather than a differentiator". The Sapiom connector risk reworded from losing an *advantage* to losing **operational control**: if a third party owns the connector, an upstream API change puts our customers in someone else's fix queue.
- **context-architecture.md** — same correction to the build-vs-buy section.
- **OPEN-DECISIONS D5.2** — dated correction appended rather than rewriting the record.

**What survives:** the architectural invariant (no unreviewed generated code touching customer data) as *reassurance*, never as an edge; and owning our connectors as *operational control*, not a moat.

## [1.11] — 2026-08-06 · Focal teardown: the compliance bar is the entry ticket, and it is uncosted

the co-founder sent us Focal himself. Full feature and security teardown in **[competitors/focal.md](competitors/focal.md)** (new `competitors/` directory).

### The finding that matters most is not a feature
- `risk.compliance_bar_regulated_verticals` — Focal's published posture is the standard we would be measured against: **SOC 2 Type II** (continuously monitored via Vanta), SEC/FINRA/OPC/PIPEDA alignment, AES-256 + TLS 1.2+, Azure, **a dedicated data centre in Toronto** for Canadian data residency, a published commitment that **no customer data is ever used to train or fine-tune models**, **no meeting audio or video ever stored**, and a **visible** meeting bot designed so consent is implied under PIPEDA — which they then turn offensively on botless competitors.
- **What that costs us, and none of it is in the plan.** SOC 2 Type II is a *clock*, not a document: months of evidenced operating controls, so it cannot be acquired in the quarter it is needed. Data residency is an architecture decision taken before building. Our no-training commitment must exist in writing before any proposal (D9). Consent design is a product surface, not a legal appendix.
- **The on-ramp is real but short.** Two weeks of doing the work by hand under the firm's supervision, and a metadata-only backtest, are service arrangements under an agreement with the firm rather than a platform certification. That ends the moment we hold client data at any scale.

### Traction and message — both uncomfortable
Advisors at **Manulife, IPC, Financial Horizons, IA Private Wealth, Designed Wealth Management, WorldSource and CI Financial.** In Canadian advice the dealer often approves the advisor's stack — the D8 gatekeeper problem, with a competitor already inside it. And their founder's line is ours, said first: ***"They didn't need another tool, they needed their time back."*** We do not get to out-message that.

### Feature overlap, honestly
Real: follow-up email drafting, intake forms, **application auto-fill**, KYC/onboarding, data extraction, CRM write-back, **Zoho** integration, *"form-filling and data entry on autopilot"* with *"human-in-the-loop guardrails"*, and **400+ fields auto-populated in Conquest from a conversation**. Possibly distinct, recorded as hypotheses rather than differentiators: their centre of gravity is the *meeting* while the founder's block runs over the following *days* (document chase across email/text/WhatsApp, then per-carrier portals); the renewal loop; the autonomy ladder; adjudication measurement; gap tools.

### Added
- **D13 — is insurance/financial planning still vertical #1?** We chose it on the counterparty criterion before knowing what was in it. **Restoration** is on our own list with the strongest adjudication signal of the five (the supplement is a third-party money decision on every job), **no equivalent competitor found**, and none of the PIPEDA-grade data burden. Options: insurance anyway and start the compliance clock now; restoration first with **the founder as design partner #1 rather than customer #1**; or franchise first as originally sequenced. Decide after round 2.
- **MASTER-PLAN §7** — the security bar added to the risk paragraph, with the clock stated: SOC 2 Type II cannot be bought in the quarter it is needed, and which vertical we lead with determines when that clock starts.

### Round-2 item 8 is partly pre-answered
the founder is **aware**. That kills "distribution here is untouched." The open question, now first on the round-2 agenda: is he *flagging* it, *evaluating* it, or *already using* it.

## [1.10] — 2026-08-06 · Focal found: the closest competitor yet, in vertical #1

Founder surfaced [Focal](https://meetwithfocal.com/). It matters more than anything in the earlier competitor sweep because it is in **our first vertical and our own country**.

### Added
- `fact.focal_insurance` — *"The AI Assistant for Canadian Financial Advisors."* $5M raised (Oct 2025). Promises *"10+ hours every week"*; customers report 12–15. It captures the client meeting, extracts structured fields, **completes intake forms, auto-fills applications**, drafts client emails, runs KYC/onboarding, and syncs into the advisor's AMS and CRM. 130+ integrations **including Zoho CRM — which is exactly what interview 01's brokerage runs.** SOC 2 Type II, PIPEDA-aligned. Its investors are named Canadian and US advisors (the cold reader Pereira/Woodgate, Jamie Hopkins, Michael Batnick/Ritholtz), which is **industry distribution we do not have.**

### What it means, stated honestly
**The overlap with our wedge is partial and real.** Follow-up drafting, intake forms and application fill sit inside the block the founder named. The claim that nobody occupies this space in Canadian financial advice is gone.

**The difference we think we have is unverified and must not be assumed.** Focal's primitive is the *meeting* — it hands the advisor a prepared file. The block interview 01 described runs over the following *days*: chasing documents out of a client across email, text and WhatsApp, then the carrier-portal work. We also see no evidence of an autonomy ladder, shadow mode, backtesting against adjudicated history, or first-pass-acceptance measurement. That is a hypothesis about a competitor's roadmap, which is the weakest kind of differentiation until tested.

**It is also a positive signal.** Someone raised $5M for exactly this buyer, which validates the vertical the same way Lassie and Probook validate the thesis.

### Changed
- **MASTER-PLAN §3** — Focal added to the competitive map with the overlap stated plainly and the hypothesised gap explicitly flagged as unverified, rather than asserted as a differentiator.
- **interviews/2026-08-06-financial-planning-firm.md** — round-2 agenda item 8: *ask the founder about Focal directly.* His answer is a free competitive read. Never heard of it → distribution is still open. Tried and dropped it → the reason is our specification. Using it → the block we picked is already partly served and we need a different entry point.
- **OPEN-DECISIONS D12** — competitive caveat added. Focal does not disqualify the account; it raises the bar on what we must do that Focal does not, and makes round 2 more urgent.

## [1.9] — 2026-08-06 · Repo reorganised; first customer interview recorded

### Changed — the working set is now clean
Everything describing the superseded $29-per-tool product moved to **`archive/tools-era/`**: `product-technical-spec.md`, `competitive-analysis.md`, `investor-panel-verdict.md`, `EXECUTIVE-REVIEW.md`, `MARKET-SIGNALS.md`, `consistency-audit.md`, plus the tools-era spec docx/pdf. All inbound links rewritten; internal links inside the moved files re-pointed; registry `documents:`/`meta_documents:` paths updated; CLAUDE.md document-roles table rebuilt around the current set. Linter strict-clean across 5 live documents. **The root directory now contains only documents that describe the current product.**

New `interviews/` directory for field evidence, one file per conversation.

### Added — interview 01: the financial planning firm (the co-founder), insurance / financial planning
- `evidence.field01_labour_block` — **the block, named and confirmed three ways: client follow-up and document collection.** Free-question answer was *"client follow up"*; the week goes to *"follow-up with the client, and collecting necessary information to fill in the insurance portal"*; the data chase is *"the most tedious part."*
- **Our primary hypothesis is partly falsified, and the reason is product-shaping.** We predicted multi-carrier *packaging*. the founder: *"when he enters the numbers into the system, he understands the client — whether they can afford this or not… this is where they tweak the numbers."* **Quoting is where the judgment lives**, so the persona/affordability model is L3 guidance only and the act stays with the broker — a customer stating our trust boundary for us, unprompted. Second candidate workflow: the **renewal loop** (carrier email → advisor explains → client challenges → advisor queries carrier → **one week** to respond), all drafts, low blast radius.
- `evidence.field01_systems` — one portal per carrier entered manually; **no system of record** (Zoho CRM is leads only, documents on Google Drive, follow-up across email/WhatsApp/text); **Gmail, not Microsoft 365 — our O365 prior for professional services was wrong, so ask, never assume**; Zoho Sign/DocuSign, QuickBooks; SOPs exist keyed to product × client age/setup; and **the founder owns every credential**, which is the opposite of the D8 franchise-portal blocker.
- `risk.backtest_data_availability` — ⚠️ **an open risk against `arch.backtest_first`.** The firm believes it is *"legally not allowed to keep information on the system once the insurance is done."* If true, the backtest-against-history mechanism — our strongest pre-sale proof and a written commitment in MASTER-PLAN §7 — may not exist in this vertical. **Explicitly recorded as unverified**: advisor record-keeping rules usually *require* multi-year retention, so this may be a carrier-portal restriction, a dealer policy or a practice rather than a legal purge. Three checks before concluding: the actual rule and who issued it; whether a metadata-only backtest suffices; whether R1 shadow substitutes as the pre-trust evidence path.
- **D12** — is this firm the first external design partner? Recommendation: round 2 with the other partner present first; treat them as co-development partner and context source before revenue customer.

### Noted honestly
Round 1 produced no hours, no wages, no rejection frequency, no willingness-to-pay and **no recorded answer to the two-week ask**; the adjudication section never ran, so `market.vertical_criterion` is unverified for this account. The pain also has **no external deadline** — *"there is no urgency for the client"* — which makes it a soft cost that converts to purchase less reliably than a hard one. Round 2 agenda is in the interview file.

## [1.8] — 2026-08-06 · The pitch leads with labour, not integration; interview instrument written

Founder correction: *"the pitch is more focused on integrating with tools, but we also need to focus on SMB — the customer is different from an enterprise."* Correct, and both proof-point companies confirm it. Teardown of [Lassie](https://www.lassie.ai/) and [Probook](https://www.probook.ai/) from their own materials, founder interviews and investor write-ups.

### The finding
**Neither company sells software.** Lassie's message is *"tens of hours of labor you can't find"*; their competitive framing is *"the incumbent was named Betty and she quit two weeks ago"*; their numbers are labour numbers (~200 admin hrs/practice/month, 80–100 of them insurance reconciliation, ~$200K/yr admin labour per practice, ~160K US practices, 70% still paid by paper check). Probook's are the same from the other side: Del-Air 22 dispatchers → 10 on 15,000+ calls/month; Anthony 16 → 8 with +20% average ticket; 10 → 22 techs per dispatcher; *"operators add points to their EBITDA."*

### Added
- `pitch.sell_labour` — we sell labour hours. Integration is plumbing the buyer never sees and never pays for; leading with it is an **enterprise** pitch aimed at a buyer who owns a systems budget, and ours is the operator. *Integrate-don't-compete stays as an objection handler* — it kills the fear of being made to leave Jobber — **and must not be the lead.**
- `pitch.one_block_first` — **each package leads with one block of work, not a suite.** a16z's thesis for Probook, quoted: vertical AI wins by *"owning the hardest, most central decision in the business and building outward from it."* Probook took dispatch, which everyone skipped for three years because it is hard; Lassie took reconciliation, not "dental admin." Our §2 connect/fill-gaps/automate was a *surface*, not a decision.
- `gtm.do_the_job_first` — Lassie's founders asked their first customer *"we need to come work for you 9-to-5 to actually do the job"*, then flew to ~100 practices in person. Probook's founder came up in the trades. **We have that for the dojo and nowhere else**, so every new-vertical interview ends with a two-week by-hand ask. Also captured: resistance is *behavioural* (staff often prefer the paper workflow, *"simpler and more controllable"*), onboarding is where the business dies (1–2 weeks electronic, **up to 8 weeks** converting from paper), and distribution is associations and study clubs, not LinkedIn.
- **customer-interviews.md** — the instrument for this week's insurance broker, daycare and real estate conversations: the three-move sequence that converts the founder's *"if it were free, what would you outsource?"* into evidence; a 90-minute running order that forbids pitching until the last ten minutes; **the adjudication section, which is our own instrument and directly tests `market.vertical_criterion`** (a vertical whose owner cannot name a rejection event fails our criterion, and that is a valuable negative); the trust-boundary and system-ownership sections (D8 in every vertical); the two-week ask; a one-page walk-out sheet; and a falsifiable prior per vertical.

### Changed
- **MASTER-PLAN opening** — was *"software nobody has time to learn."* Now leads with the block of work nobody wants and nobody can hire for, named concretely in all three interview verticals, and with the consequence stated: the work does not pause when the seat empties, the owner absorbs it or the business does less.
- **MASTER-PLAN §1** — reframed from a learning-burden problem to a **labour** problem, with Lassie's numbers and the Betty line as outside corroboration.
- **MASTER-PLAN §2** — *"We take over a block of work, not a category of software."*
- **MASTER-PLAN §4** — the one-block-first commitment added, with the a16z thesis and both companies' wedges named, and the choice of leading block flagged as empirical, pending the interviews.

## [1.7] — 2026-08-06 · Corpus staleness audit: the V3 residue found and quarantined

Prompted by the founder's read that "we have stale specs and docs from V3." Measured rather than assumed: counted tools-era markers ($29, the 20-change allowance, Lovable/Base44/Replit, the Workshop tier, D90AR/living-tools) across every document.

**Result: the four V4-era documents are clean (zero markers). Everything else is tools-era.**

### The real finding — the registry, not the documents
`price.first_tool` was correctly marked SUPERSEDED at the D5.2 pivot on 2026-08-05. **Its `propagates_to` was never discharged.** Thirteen facts still stood as canonical while describing the superseded $29-per-tool product: `price.ladder`, `price.allowance`, `econ.cogs_constrained`, `econ.cogs_open`, `econ.cogs_decomposition`, `econ.gross_margin`, `econ.arpu_customer_month`, `econ.max_cac`, `econ.ltv_swing`, `econ.cost_ratio`, `econ.margin_basis`, `econ.runtime_parity`, `metric.north_star`, `metric.d90ar`, `market.na_sam`, `market.som_y5`, `market.qualifying_pool`.

This is precisely the failure [CLAUDE.md](CLAUDE.md) §2 step 4 was written to stop — *"you owe a recomputed SAM, SOM, LTV, max CAC, ARPU and gross margin; this is exactly the step that was skipped last time"* — repeated at the **pivot** rather than at a price change. **The linter could not catch it**: it detects stale *values* in prose, not superseded *concepts* in the registry. That limit is now stated in the README.

### Added
- `econ.v4_pricing_position` — the current canonical answer: suite per vertical priced against hours freed, points set in the first pilot, *"we will not publish numbers we haven't charged."* States explicitly that **no ARPU, LTV, max-CAC, SAM or gross-margin figure exists for this product yet** and that the tools-era numbers are not substitutes.
- A quarantine banner in `canonical-facts.yaml` over the whole tools-era economics block, naming every quarantined id.
- **D11** in OPEN-DECISIONS: leave the economics unquantified until pilot invoices exist (default, defensible, and consistent with what §6 already promises), or build a clearly-labelled assumption model because D6's ask needs arithmetic. What is not acceptable is the silent status quo.

### Changed
- **README.md rewritten.** It was entirely V3: wrong product description ("tools assembled from a component library… ninety seconds later"), wrong reading order, and it still listed D1–D4 as blocking four days after they were resolved. It is the front door and the first thing any new reader or AI session hits. Now carries a **what-is-current-vs-history table**, the D6–D10 blockers, the new reading order, and the linter's known limit.
- **As-of banners** added to `archive/tools-era/EXECUTIVE-REVIEW.md`, `archive/tools-era/MARKET-SIGNALS.md`, `archive/tools-era/investor-panel-verdict.md`, `archive/tools-era/consistency-audit.md` — each stating what still applies (method, criticisms, mitigation-typing discipline, the D5/Lassie/context-flywheel reasoning) and what does not (product, prices, AI-builder competitors, Workshop tier).

### Net position
Current: MASTER-PLAN v4.1 · INVESTOR-MEMO · context-architecture · agent-architecture · the logs. Partly superseded: product-technical-spec §1–3 survive as substrate, §4–5 dead. Historical: five documents, all bannered. Linter strict-clean across 5 live documents.

## [1.6] — 2026-08-06 · Agent architecture spec; shadow mode; backtest-first

The product spec is rewritten for the agentic product in [agent-architecture.md](agent-architecture.md). Design references: **Oscilar** (agentic risk platform for financial institutions) and **Sapiom agent.studio** (runtime).

### Why Oscilar is the right reference
Banking has exactly the three properties `market.vertical_criterion` selects for — externally authored spec, external adjudication per transaction, identical across institutions — and Oscilar built this architecture there: **Agent Hub, 30+ narrow specialized agents on a unified data layer, "trained on your SOPs and risk context"**, 100+ institutions incl. SoFi/MoneyGram/Nuvei, tens of billions of decisions/yr. Their design position is ours (*the architecture is the problem, not the UI*) and their autonomy posture is the one this corpus already committed to: **"partial autonomy"** inside **"established parameters, data sources, and governance rules"**, with **"recommended change packages"** that are **"never enforced automatically."** They are the existence proof for our vertical criterion in the most regulated market there is.

### Added
- `arch.autonomy_ladder` — **FOUR rungs, not three.** R0 record → **R1 SHADOW** → R2 suggest → R3 autopilot. Shadow was the missing rung and it is the most valuable one: the agent decides, we log what it *would* have done, staff work normally, **zero external effect** — so we get real accuracy numbers on the customer's real work at zero risk to them, at customer #1 rather than after customer #10. Plus: the **flagging test** (of the cases a human overrode, what share did the agent flag first) as the gate that can actually fail; change packages never auto-enforced; auto-demotion on drift; a decision record on every autonomous action (inputs, resolved entities, policy version, manifest version, model, confidence, action taken, alternative not taken, undo handle) — which is what a CWELCC audit, an E&O question or a supplement dispute is answered with.
- `arch.agent_hub` — **one surface, many bounded agents.** "Staff message one assistant" is true of the surface and false of the architecture. An agent is a manifest (id, vertical, workflow, mandate, context manifest version, escalation boundary, eval set, autonomy rung), not a personality. Named agent sets specified for restoration and for the dojo.
- `arch.backtest_first` — the customer already has history with **known adjudicated outcomes**. Run the agent against it before it touches live work. Strongest available pre-sale demo, costs only compute, and for a new vertical it is the cheapest falsification of the thesis — which is why the week 9–12 sequence runs the restoration backtest **before** building the connector.
- **agent-architecture.md** — the full spec: 10 layers (connectors → unified record → context → action space → runtime → agent hub → governance → case desk → evaluation → surface), the two-store rule (semantic vs authoritative), the connector data-class boundary (`owned` vs `mirrored`), assisted portal automation quarantined as its own connector class, build-vs-buy, a **weeks 1–12 build sequence**, and five open technical questions.
- `agent-architecture.md` and `context-architecture.md` added to the linted `documents:` set (5 documents now scanned, strict-clean).

### Changed
- **MASTER-PLAN §2** — the automation ladder now leads with shadow: *"Nothing starts by acting."* And the standing rule made explicit: anything touching a customer or money keeps the tap regardless of how much autonomy a workflow has earned.
- **MASTER-PLAN §7** — backtest-before-go-live added as a *proof* commitment, in the buyer's language.
- **INVESTOR-MEMO** — the backtest → shadow → suggest → autopilot sequence stated as the defensible claim, with the reason it is only available in adjudicated verticals.

### Note on the old spec
`archive/tools-era/product-technical-spec.md` sections 1–3 (component library, compiler/IR, multi-tenancy, permissions, healing) **survive intact and remain the substrate reference.** Sections 4–5 are superseded. The architectural invariant is unchanged and now covers more surface: agents call declared, typed, allowlisted actions — tool actions *and* connector actions — and there is no path from an agent to a raw HTTP call.

## [1.5] — 2026-08-06 · Vertical selection given a technical criterion; context architecture written

Founder input (structured vs unstructured segmentation; the Code Ninjas–HubSpot context page; Sapiom Studio) turned into [context-architecture.md](context-architecture.md).

### Added
- `market.vertical_criterion` — **"structured" now has a testable definition**: a counterparty has already (1) authored and maintained the spec, (2) adjudicates correctness transaction by transaction, and (3) imposes the same spec on every firm in the vertical. Verified externally-authored specs behind the five: ACORD forms and CSIO standards (brokers), Xactimate plus Contractor Connection/Alacrity/Code Blue program rules (restoration), CWELCC funding guidelines with verified monthly enrolment submissions (Canadian daycares), the RESO Data Dictionary — 1,700+ fields, 500+ certified MLSs (real estate), and the franchisor manual (franchises).
- `metric.first_pass_acceptance` — in these verticals the headline accuracy metric becomes **first-pass acceptance by the counterparty**, not approval rate. Approval rate measures the owner's agreement; adjudication measures correctness and comes from a party with no incentive to flatter us. This is strictly stronger than `gate.clean_approval`, which stays where no adjudicator exists.
- `arch.context_ladder` — seven layers ordered by contribution to correctness (L0 identity/voice → L1 entity & schema → L2 procedure → L3 decision policy → L4 exception boundary → L5 live state → L6 feedback trace), plus three engineering rules: retrieval context and authoritative context are separate systems and **no identifier, amount, date or status may reach the model as retrieved text**; context is assembled per *workflow* via a declared manifest, never per business; every layer carries a TTL and degrades to suggest-only when stale.
- **context-architecture.md** — the full derivation, the per-vertical context-source table, the HubSpot Context page teardown, and the Sapiom Studio build-vs-buy split.

### Changed
- **MASTER-PLAN §4** — the structured-verticals paragraph replaced. Mortgage/bookkeeping as illustrative examples give way to the five that score against the criterion (insurance brokers, restoration, Canadian daycares, real estate, franchises), each with its externally-authored spec named. The unstructured tail's deferral is now justified technically (context cost and unmeasurability) rather than as a vague "every business is different."

### Findings recorded, not yet decided
- **HubSpot's Context page is L0 only.** Its taxonomy (Business: identity/classification, location/scale, business profile, market and ecosystem, tech stack, brand kit, products and services · Customers: ICPs, personas · Team & Processes: user profile, email personality · Custom · plus knowledge vaults, 50/account) answers *how should we sound* and *who do we sell to*. Nothing in it answers which record, what order, what rule, when to stop, what is true right now, or what the human changed last time. **Their own field list is the cleanest available exhibit for the §3 argument**, and the franchisor populating it hands us L0 for the whole system free.
- **Sapiom Studio: buy the runtime, own the context.** Router + agent.studio + Runtime (typed step graphs, retries, signals, schedules, per-attempt traces, mandate-and-budget enforcement, decision trails; TypeScript on `@sapiom/agent` in our own repo; ~$50M raised) maps onto a large share of the "one engineer, permanently" wall named in §7. Three risks named before adoption: supplier concentration, metered capabilities putting our COGS under their price list while §6 claims bounded predictable cost, and — the strategic one — **if their capabilities are our connectors, the fleet-patchable O(defect-classes) advantage moves to their side of the line.** The runtime is commoditizing; the context is not.

## [1.4] — 2026-08-06 · Cold-read panel: the competitive section rebuilt on what is actually shipping

Source: the "the cold reader test on V4" workflow — four zero-context cold readers (skeptical developer, seed investor, 12-person HVAC owner on Jobber, integration engineer who checked every named platform's developer docs), plus a fact-check pass and a competitor sweep. Verdict: **V4 passed the restatement test decisively** (four readers with nothing in common produced materially identical restatements, which V3 could not survive) and **failed on three checkable errors sitting exactly where a reader verifies first.**

### Added
- `fact.franchise_system_size` — Code Ninjas is **245 units (2026 FDD; 238 franchised)**, Entrepreneur lists 348 at −11%, and the system has contracted since 2021. The plan claimed **~800 locations**: wrong by 2–3×, and the one fact about our own business a stranger checks in a single search.
- `fact.vertical_os_incumbents` — Lassie and Probook are **not** single-workflow agents. Lassie: "AI that can run small businesses, starting in dental," on top of existing practice-management software, 700+ practices, $10M+ ARR, $47M raised. Probook: "the AI operating system for home services," $40M from a16z and Sequoia. Plus autarc (YC), an agentic OS for energy installers run from WhatsApp. Our memo named a16z and Sequoia, so the reader's first click landed on a page contradicting our sentence.
- `fact.incumbent_ai_shipped` — Square Managerbot (propose → approve → execute, ~1M businesses in open beta by Apr 2026, free with the subscription), Jobber Copilot (2024), Housecall Pro AI Team, Intuit's agent suite, HubSpot Breeze acting cross-stack via MCP, and **FranConnect "Frannie AI"** — franchise-specific agents inside the system that already holds franchisor SOPs, the most dangerous competitor to our specific wedge and absent from every prior draft.
- `fact.platform_api_gating` — the per-platform access matrix. Brightwheel has no public developer program (**daycare is not enterable**); Boulevard is Premier/Enterprise-tier only; Vagaro requires per-merchant request, $10/mo and Vagaro card processing; Toast requires partner certification; **Jobber cuts draft apps off at 5 paying accounts**; QuickBooks requires an Intuit security assessment; HubSpot app installs need Super Admin — **which in a franchisor-run portal belongs to corporate.**
- `fact.platform_tos_risk` — the Slack/Glean precedent (May 2025 Salesforce ToS revision barring persistent copies, indexes and LLM use). Context is now split into what is ours (SOPs, approval history, our own tool data) and what is a revocable mirror (contacts, appointments, transactions).
- `fact.11x` and `fact.dojoos_evidence` — see Changed.
- `gate.clean_approval` — the ≥95% gate, redefined so it can fail.
- **MASTER-PLAN §3 platform access matrix** (8 platforms × write access / gate / our status) and a stated answer to "what happens when a platform says no."

### Changed
- **MASTER-PLAN §3 rebuilt.** "The incumbents' own AI is locked to its own silo" is deleted: it was refuted four lines earlier by our own §2 and by five shipped products. Replaced with the narrower true claim (an assistant inside one vendor runs only the part of the day inside that vendor) plus **the proof we owe: one workflow spanning two vendors that cannot be run from inside either.** Lassie/Probook reframed from "narrow, they validate us" to "the thesis is funded at $40M+ per vertical; what is open is the entry point." ServiceTitan and FranConnect added; Zapier rebuttal updated (Zapier Agents/Central and Airtable Omni exist now, so the argument is the owner's time, not capability).
- `fact.11x` — "collapse on 70–80% churn" → **alleged**, first-quarter-specific, TechCrunch Mar 2025, **disputed by the company**, still operating (~86 employees), and the causal link to open-ended agent loops **dropped entirely** (it appears in no reporting). The COGS argument now stands on its own.
- `fact.dojoos_evidence` — **"~17,000 lines" deleted.** LOC is a fortnight of agent output in 2026 and all four readers asked the same first question. Replaced with the capability-and-outcome table we owe (read vs write per system, auth mechanism, months in production, actions executed, actions overridden, hours freed and how measured), explicitly marked as not yet published rather than implied.
- `gate.clean_approval` — split by blast radius. Internal actions ≥95% approved-with-no-edit over the last 20 executions; customer-visible and money-touching actions held higher with a stated blast radius and undo; standing promise that nothing texts a customer or sends an invoice without a tap. New opposing gate that can actually fail: **of the cases a human overrode, what share did the agent flag first.** A flat 95% gate passed by ignoring precisely the 5% §7 calls the place trust dies.
- **§2 "One sentence: data consolidation + intelligence + tools + agents…" deleted** — unanimously nominated by all four readers as the worst line in either file and the same defect that got V3 called AI slop. Replaced with "Staff text one assistant instead of learning five systems."
- **§2 mortgage flow** relabelled *target flow, unvalidated*, with the two things it exposes stated: lender criteria are weekly PDFs, not an API, and submission means assisted portal automation under the broker's credentials — which is why §7's old "we build on official APIs" claim had to go.
- **§2 security line** — "never freestyle generated code, that is how AI apps leak data" was technically wrong (apps leak through bad auth, tenant isolation and secrets in logs) and cost a technical reader's trust. Replaced with the claim CLAUDE.md §4.5 already mandates: one fix ships to every customer at once.
- **§4/§6 named internal critics stripped** ("the cold reader's generalizability objection", "as a friend put it while tearing our last draft apart"). The objections stay, the attributions go — three readers called it inside baseball, and one of them credited our sharpest business-model line to someone else.
- **§4 $65/month recast as COGS, not price** — it was anchoring us at $65 while we argue value-based pricing, and it was where the HVAC owner stopped trusting the document.
- **§4 sequence caveated** — if franchisee peers cannot install into the franchisor's HubSpot portal, cohort #1 is one enterprise sale and the order flips. Test scheduled in our own dojo.
- **§7 no-code wall named** (per-tenant OAuth across 5–6 vendors, 30-day Square tokens, shared call quotas, at-least-once webhooks needing reconciliation, six independent deprecation clocks ≈ one permanent engineer) — the answer to "why not Airtable," which both prior drafts conceded and never closed.
- **INVESTOR-MEMO** — same corrections, plus pilots recounted honestly (one internal deployment we own + two external pilots, not "two pilots"), and an explicit **[ask] placeholder**: the memo had no raise amount, runway, use of funds, price or market size, and two readers said it could not be modelled or forwarded.
- Style: em-dash density halved (1.9 → 1.0 per 100 words in the master plan).

### Not changed, deliberately
- **"We do not compete with any of them. We operate them for the customer"** is retained verbatim. The HVAC owner named it the strongest line in either document: his first fear was being asked to leave Jobber after eight years of customer history, and nine words killed it. Only the universal "through their APIs" clause was removed. `fact.platform_api_gating`'s stale pattern was narrowed accordingly rather than the sentence being weakened.

### Still owed (blocking, in OPEN-DECISIONS)
D6 raise amount + runway + use of funds · D7 DojoOS outcome table from our own logs · D8 HubSpot install-rights test · D9 the third document (for the buyer: price range, one flow in the vertical's vocabulary, data/liability/kill-switch) · D10 the "XYZ" working name (it is Block's NYSE ticker, and Block owns Square).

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

## [1.1] — 2026-08-02 · Cold-read fixes

Four-persona cold read of MASTER-PLAN.md (investor, founding engineer, product lead, SMB operator), forbidden from consulting other files, to test the self-contained claim. It found a real arithmetic error in the load-bearing table.

### Fixed
- **§5 cost table did not sum.** Open column showed rows totalling $10.23 against a stated $7.35 — the $7.35 came from a different table with different line items. Rebuilt; both columns now sum to the totals shown.
- **§5 margin sentence compared a column against itself.** "~25% versus ~75%" was COGS-as-%-of-revenue and gross margin *of the same column*. Now stated on one basis for both: 78% vs 94% on infrastructure + inference, with the fully-loaded ≥65% E3 gate reconciled explicitly.
- **Competitor runtime baseline was a strawman.** $4.53 always-on container used in headline position (§1, §6, §12) while §15 documented $0.63 scale-to-zero — the design a competitor actually runs. Now uses $0.63 throughout; ratio restated 3.6× (5.8× against always-on). §1 changed from "5×" to "3–6×".
- **§15 security claim was technically wrong.** "Cross-tenant leakage requires a Postgres RLS bug" could not cover §14's `field_mask`, which RLS cannot express (no per-row column-level UPDATE). Replaced with a per-surface enforcement table naming what is DB-enforced vs Gateway-enforced.
- **§16 OWASP overclaim.** A02/A05/A07 were listed as "eliminated by construction" while the document conceded 15 lines later that one platform flaw is every tenant at once. Split into genuinely eliminated (A03, A08) vs concentrated into one audited fleet-patchable surface.
- **Two broken cross-references** (§16→§19/§26, §17→§20) and the **$40K vs $350–500K discrepancy** in §20, plus an explicit statement of which Phase 0 numbers are measured and which are estimated.

### Still open (see OPEN-DECISIONS.md)
Coverage-gate reconciliation (62% forecast vs ≥70% gate, stated five ways) · kill-gate dates that assume a cohort activated before the round closes (D3) · team/ask under-specified · market section stale pending D4.

## [2.0] — 2026-08-02 · Shareable 5-page master plan

- **MASTER-PLAN.md rewritten at 4–5 page length** (~3,300 words; long form archived as `archive/MASTER-PLAN-long-v1.md`). Dropped per user direction: ask, risks, team, invitation. Kept at decision level: tech design choices, market position vs build-anything, cost argument.
- **D4 executed:** economics recomputed at $29/$19/$12 — NA SAM $1.43B base ($0.53B/$3.72B), global ~$8.3B, $100M ARR ≈ 140K customers @ ~$713/yr, max CAC $183–219. Verdict: paid acquisition viable-but-thin; partner-first stands as preference, not necessity.
- **D3 executed:** all gate dates re-based to funding close (T+0). Calendar dates retired.
- **Coverage honesty:** the 62%-forecast-vs-70%-gate gap is now stated openly in §7 as the expand-and-remeasure branch.
- All cold-read fixes carried: corrected cost table ($6.33 vs $1.77, 3.6×), scale-to-zero baseline, split OWASP claims, enforcement-layer split, sourced stats table, terms defined at first use.
- `make_docx.js --compact`: no cover/TOC, tighter typography, 0.75" margins → 5 pages US Letter, schema-validated.

## [2.1] — 2026-08-03 · CTO/CPO/investor review — all findings fixed

Full review under an anti-confirmation-bias protocol (three executive lenses + Workshop red team + external fact-check; ~26/30 refutations confirmed, 4 discarded as reviewer error). Findings and fixes: [EXECUTIVE-REVIEW.md](archive/tools-era/EXECUTIVE-REVIEW.md).

### Decided
- **D1 revised → referral-first; Workshop = 5-condition gated contingency** (isolation model · K6 any-tier · unit economics · staffed owner · Phase-0 demand count). Of five claimed carried assets, one survived review. F1 rewritten; №16 annotated; customer copy stripped.
- **D2 hardened:** undo time-boxed 24h (W11/W12 reconciled); W21 multi-intent decomposition; §4b router-classifies-by-lookup; adjudication minutes added to Phase-0 ledger; unmeasured tiebreak cost de-quantified.

### Fixed
- Invariant re-unified ("guaranteed fleet") across spec header + CLAUDE.md; unqualified phrasing now a stale pattern.
- D3/D4 fully propagated (21 linter hits → 0): all gates T+N from funding close; market module at the $29/$19/$12 ladder ($713/yr base case); one canonical COGS decomposition; canary rings unified; Fixed-Before-Noticed → **Unattended Repair Rate (detectable classes)**; κ=0.75 everywhere.
- Support cost transcription error: $0.80→$0.05 were touches; correct dollars **$7.20 → $0.45/tool-month**.
- Runtime strawman removed: scale-to-zero is parity ($0.03–0.63 vs $0.12); moat restated as LLM line + patch topology; totals $5.73–6.33 vs $1.77 (~3.3–3.6×).
- Security: SET LOCAL semantics + pooling mode + GUC non-persistence CI test; honest RLS scope; conformance suite extended to workspace grants; scope-statement-at-delivery added.
- Correlated repair: defect-signature dedupe, global daily repair-spend breaker, surge-sized triage.
- Fact-check propagated: Base44 Outlook claim (WRONG → packaging angle), 72%-secrets (misattributed → ShipSafe/GitGuardian), 24–36% (→ BaxBench ~38%), 84% (→ 63–80%), −76% re-dated H2 2025 + counter-trend, Base44 GM proof→evidence, Tea App repositioned, Replit 3-releases update, Base44 constraint-move counter-finding added.
- CAC honesty: $183–219 is steady-state only; $67–98 at projected retention before month 24 → partner-first is a necessity.

Linter: `--strict` CLEAN.

## [2.2] — 2026-08-03 · Vetting pass: fork repaired, linter hardened

The CTO+investor vet of the fixes found 4 of 12 PARTIAL — the narrative-vs-spec disease recurring inside the fix record itself. Repaired:
- Spec market chapter re-derived at the ladder/65% loaded (two-worlds, LTV/CAC $67–98→$183–219 curve, path to $100M at ~140K customers); "unchanged and binding" banner deleted; "paid unaffordable" verdict restated per `econ.max_cac`.
- Base44/Outlook falsehood removed from spec §6.15 (packaging framing); DECISION-LOG B8/B1/B2/A5/D4 annotated.
- **Linter hardened:** competitor exemptions span-scoped (corrections about competitors are now lintable); startup self-check for unmatchable stale patterns; registry self-consistency check. Registry reconciled ($5.73–6.33 canonical open-COGS; ratio ~3.3–3.6×).
- Workshop sizing count added to the spec validation program as **V6** with open/close thresholds; canonical COGS table now rendered in the spec's price-derivation section; strategic edges de-numbered.
- MARKET-SIGNALS.md added (8090/Chamath research; five bets STRONGLY ALIGNED, zero contradicted; 8090 reframed as segment-disjoint control group; operation-layer competitors + tripwires added to competitive-analysis.md).

Linter: `--strict` CLEAN under the hardened linter.
