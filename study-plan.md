# Study plan — everything in the design brief, in learning order

**2026-08-06 · For the founder, before building**
> ✅ **Conforms to MASTER-PLAN v6.0.** Inventory of every concept in [DESIGN-BRIEF.md](DESIGN-BRIEF.md) v1.2, grouped into nine modules and ordered so each one only depends on what came before. **41 items.** Nothing is explained here — this is the syllabus. We work through it one at a time.

**How to read the columns.** *Type* — **C** concept to understand · **D** decision you will have to make · **B** thing to build. *Why* — why it matters specifically to us, not in general.

---

## Module 1 — The objects the system is made of
*Nothing else makes sense until these five do. Start here.*

| # | Item | Type | Why it matters to us |
|---|---|---|---|
| 1 | **Case / case state** | C B | v6.0 says the working picture of every case *is* the product. Everything hangs off this one object |
| 2 | **AOP — Agent Operating Procedure** | C B | The plain-English executable playbook. Pace built a $46M company on this primitive |
| 3 | **Authority map** | C D | Allowed / must-ask / must-never per step. The brief says write this *before any screen exists* |
| 4 | **Allow-list (action space)** | C B | The agent can only call declared actions. This is simultaneously the cost control, the trust boundary and the main defence against prompt injection |
| 5 | **Platform vs package boundary** | C D | What makes vertical #2 possible without a rewrite. "Platform pollution" is on the weekly risk list |

## Module 2 — How the agent actually runs
*The loop, and what it knows when it runs.*

| # | Item | Type | Why it matters to us |
|---|---|---|---|
| 6 | **The runtime loop** (7 steps) | C B | Load context → propose from allow-list → enforce mode → execute → log → update notes → handle override |
| 7 | **Context engineering: the four levers** | C B | Write, Select, Compress, Isolate. A case lives for days across systems; this is what stops it losing the thread |
| 8 | **Context rot and compaction** | C | Why long cases degrade — and why **policy must be re-asserted after compaction, never summarised** |
| 9 | **Planning policy** — AOP-driven vs model-planned | C D | Who decides the next step. Our default: the AOP decides, the model fills and drafts inside it |
| 10 | **Entity resolution** | C B | Which case does this email belong to. The defence behind the "wrong client" critical miss |
| 11 | **Case archetypes** | C B | Non-personal case patterns. Also the definition of "comparable" the graduation gate depends on |
| 12 | **Structured notes / case memory** | C B | The agent's own scratchpad outside the context window |

## Module 3 — Trust and autonomy
*How the thing earns the right to act.*

| # | Item | Type | Why it matters to us |
|---|---|---|---|
| 13 | **Shadow mode** | C B | Agent decides, nothing happens, we compare. Where exceptions get discovered and where the hours baseline gets captured |
| 14 | **Suggest mode** | C B | One tap to accept, edit or reject |
| 15 | **Limited autopilot** | C D | Named sub-steps only, never whole blocks. Customer can force shadow |
| 16 | **Graduation math** — X and N | D | *"≥X% exact match on the last N comparable cases."* **Both numbers are still unset** |
| 17 | **Critical miss and ladder reset** | C D | Wrong submit, wrong client, money error. Which errors reset which paths |
| 18 | **Two-signal eval** — immediate vs delayed | C B | Human approval is same-day; the counterparty's verdict is weeks away. Agreement ≠ correctness |
| 19 | **Force-shadow kill switch** | B | Per block. The thing you reach for at 2am |

## Module 4 — Proving it works
*Eval is a product surface, not a script.*

| # | Item | Type | Why it matters to us |
|---|---|---|---|
| 20 | **Eval harness and golden cases** | C B | 20–50 real historical cases. Item 3 of the 30-day sequence |
| 21 | **Failure clustering** | C | Turning 40 failures into 4 fixable causes |
| 22 | **Machine self-verification (pre-flight)** | C B | Deterministic checks before a human ever sees it. Kills the obviously-incomplete submission |
| 23 | **Shadow replay** | B | Re-run history against a new AOP or model version |
| 24 | **Reproducibility and model version pinning** | C B | The AOP is pinned per case. **The model is not, and a model upgrade is a silent behaviour change on a compliance path** |

## Module 5 — The outside world
*Where this product actually lives, and where it will break.*

| # | Item | Type | Why it matters to us |
|---|---|---|---|
| 25 | **Connectors and reconciliation** | C B | Events are incomplete and sometimes never arrive. Every process needs a polling reconciliation |
| 26 | **Idempotency** | C B | Safe retries. Submitting the same claim twice is a critical miss |
| 27 | **Submission model and permission** | C D | Terms, party of record, sanctioned path. **We never defeat bot detection** |
| 28 | **Upstream rule-change detection** | C B | The counterparty changes the form and doesn't tell you. Without this, every case fails at once |
| 29 | **Document intelligence** | C B | For these blocks documents *are* the input, so extraction accuracy is the completion rate |
| 30 | **Communication design (the chase)** | D B | Channel, sender identity, replies, opt-out, retention. The chase runs on email, text and WhatsApp |

## Module 6 — Safety and isolation
*The things that are boring until they aren't.*

| # | Item | Type | Why it matters to us |
|---|---|---|---|
| 31 | **Input trust boundary / indirect prompt injection** | C B | The agent reads outside-controlled documents then acts on a cash path. Our allow-list is already the strongest defence — but it needs designing, not assuming |
| 32 | **The three sandboxes** | C B | Execution, browser/portal, policy. Secrets never in prompts |
| 33 | **Multi-tenant isolation** | C B | Data, memory, logs, credentials. One leak ends the company in a regulated vertical |
| 34 | **Memory policy** — case / firm / package | C D | Three scopes with different rules. The package scope is the only one that crosses firms |
| 35 | **Compliance architecture** — residency and SOC 2 | D | A clock, not a document. Decided in days 1–21 or it costs a re-platform |

## Module 7 — Humans in the system
*Where the margin and the trust both live.*

| # | Item | Type | Why it matters to us |
|---|---|---|---|
| 36 | **Exception queue: discovery vs ownership** | C D | Shadow finds them. **Whose staff handles them is still open, and it decides software margin vs services margin** |
| 37 | **Exception taxonomy** | C B | Every way a case can go wrong, per block. This is what fills the authority map's must-ask column |
| 38 | **Blast radius, undo, and withdrawal** | C D | External submissions usually cannot be undone. What exists instead is the counterparty's correction procedure |
| 39 | **Escalation timing** | B | Owner, age, breach alert. A queue with no clock is a silently broken product |
| 40 | **Roles and permissions** | D B | Who may approve, who may only view. A one-person firm and an eight-person firm are different products |

## Module 8 — The economics
*What makes it a business rather than a demo.*

| # | Item | Type | Why it matters to us |
|---|---|---|---|
| 41 | **Cost per case** | C B | Model + tools + exception labour. First-class metric, and what makes a fixed package price possible |
| 42 | **Hours-saved baseline capture** | D B | The price is 20% of it. **Shadow is the only moment a clean baseline exists** |
| 43 | **Exception ownership economics** | C D | The arithmetic behind item 36, and the difference between an 80% and a 40% gross margin |

## Module 9 — What compounds
*Why customer 2 is cheaper than customer 1.*

| # | Item | Type | Why it matters to us |
|---|---|---|---|
| 44 | **Firm-private corrections** | C B | An override is stored inside that customer's boundary |
| 45 | **Package promotion criteria** | D | What qualifies a private correction to become a shared package change. **Currently undefined, and it is condition (b) of the stated moat** |
| 46 | **Sub-agents under one case manager** | C | Tier 3. Isolate as a context lever, not as an architecture fashion |
| 47 | **The moat, stated conditionally** | C | Traces linked to external outcomes + customer 2 stronger than customer 1 + ladder enforced in software. Any one missing and it is documentation, not a moat |

---

## Mandatory before code vs just-in-time

**This is an inventory, not a curriculum, and 47 items is not a two-week path.** Treating all of it as pre-build reading is how a syllabus becomes a substitute for freezing a block.

**Mandatory before writing code — six items:** Module 1 in full (1–5), plus item 36 (exception ownership). That is it. Everything else is **just-in-time against the chosen block**: you learn document intelligence when you see the block's documents, communication design when you know who gets chased, withdrawal procedure when you know the counterparty.

The rest of this list exists so that when you hit one of these problems you recognise it and know it was expected, rather than discovering it as a surprise at customer six.

## Suggested order

**If you want to be able to make the two blocking decisions:** Module 1, then items 36 and 43 (exception ownership), then 27 (submission permission). That is roughly six items and it unblocks the whole 30-day sequence.

**If you want to understand the product end to end:** Modules 1 → 2 → 3 → 4, in order. That is the spine; 5 through 9 hang off it.

**If you want to know what will break first:** 25, 28, 31, 10 — connectors, rule changes, injection, entity resolution. Those are the four that fail quietly.

**My recommendation:** Module 1 in one sitting, because the other eight modules all use its vocabulary. Then decide whether to go deep on trust (Module 3) or on the outside world (Module 5), depending on which block you pick.
