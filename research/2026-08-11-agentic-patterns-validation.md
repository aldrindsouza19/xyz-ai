# Validation — item 1 against current practice

**2026-08-11 · Desk research against published practice and credible sources**
> ✅ **Conforms to MASTER-PLAN v6.0.** Checks the case model and mechanisms from Module 1 item 1 against what production agent teams and the research literature actually do. **Verdict: the design holds. Three real gaps found, one of them significant.**

---

## What validates

| Our design | What practice says |
|---|---|
| **Append-only case record with a current-state projection** | This is **event sourcing**, and it is the pattern durable-execution runtimes use to make workflows crash-safe. Every step checkpointed; if the process dies, the runtime replays history and resumes |
| **Approval gates that pause and wait** | The **interrupt pattern**: pause before a nominated step, persist state, wait for external input **without consuming a thread**, resume from the exact point — whether the human answers in seconds or hours. Stabilised in LangGraph 1.0 (Oct 2025) alongside durable execution and memory management |
| **AOP-driven planning, model fills inside it** | Directly endorsed. Anthropic's distinction: *workflows* have predefined control flow with LLM calls at specific steps and are predictable, testable and cheaper; *agents* let the LLM decide dynamically. The prevailing conclusion — **"most production AI systems do not need another autonomous agent; they need a workflow with clear steps, tight tools, and measurable outcomes."** That is our planning policy, written by someone else |
| **Uncertainty routing / escalate when unsure** | **Abstention is now recognised as a positive capability, not a failure mode.** The standard shape is confidence-gating: estimate uncertainty, compare to a threshold, withhold or flag above it |
| **Learn from corrections without retraining** | Established and in production. Systems maintain a dynamic memory of past corrections rather than retraining; "coactive learning" studies learning from *implicit* feedback such as user edits. Our silent-override capture is exactly this |
| **Two-layer runtime** | The emerging production standard is **macro-orchestration (Temporal / Restate / DBOS) plus micro agent logic (LangGraph)** — *"not LangGraph alone for an agent that runs longer than a coffee break."* Sharpens our build-vs-buy question: the durable layer is a buy |

---

## Gap 1 — the blind period, and this one matters

**Delayed ground truth is a formally studied problem in exactly our shape.** Fraud detection, credit scoring and clinical risk all operate where *"outcome labels arrive days to months after the decision they evaluate."* The finding we did not have:

> **During the blind period, governance evidence degrades** — and neither drift detection nor standard governance frameworks address it.

The published framework models **evidence sufficiency across four dimensions — completeness, freshness, reliability, representativeness** — and puts a **decision-readiness gate** on top: a quantified answer to *"given how stale my labels are, do I have enough evidence to act?"*

**What we are missing.** Our two-signal design treats the immediate signal (human approve/edit/reject) as always available and always sufficient to promote. It is neither. If the counterparty's verdict lags by thirty days, then for thirty days we are promoting on agreement alone — and agreement is the weaker signal, by our own argument.

**What to add:** a **decision-readiness gate** in front of promotion. Do not promote on immediate agreement alone; require a stated minimum of *settled* delayed verdicts for that archetype, and treat readiness as decaying with label latency. Concretely: *"promote only if ≥K cases on this archetype have a returned counterparty verdict, and the most recent is no older than T."*

**One genuine advantage we have:** the same literature notes online evaluation is expensive because *"LLM-as-judge is too slow and too expensive to run on every turn."* Our immediate signal is a human accepting or editing a proposal — **free, instant, and generated as a byproduct of the work.** Most agent products have to manufacture an eval signal. We get ours for nothing.

## Gap 2 — where the approval gate sits, precisely

A concrete engineering hazard, stated plainly in the practice literature:

> *"Code before an interrupt may run again, so approval boundaries must be placed carefully."*

Durable runtimes achieve crash-safety by **replaying** history. Anything before the pause can therefore execute twice. If an approval gate sits *after* a side-effecting step, a replay re-runs the side effect — **submitting the same claim twice, which is one of our three named critical misses.**

**Rule to add:** an approval gate is placed **immediately before** any external side effect, never after. Every external action is idempotent under replay, keyed by a stable idempotency token derived from the case and step.

## Gap 3 — procedural memory: our divergence, named deliberately

Practice converged on three memory scopes — **episodic** (past interactions), **semantic** (facts, preferences), **procedural** (learned behaviours and rules). Stateful-agent platforms make the agent an *active participant in its own memory management*, explicitly moving information between tiers and learning its own procedures.

**We deliberately do the opposite for procedural memory.** Our procedure is the AOP: authored by us, version-pinned, eval-gated, promoted through a sandbox. The agent does not learn or edit it.

**This is a divergence, not an omission, and the reason is the compliance path.** An agent that rewrites its own procedure cannot be audited, cannot be version-pinned per case, and cannot be regression-tested against other archetypes. On a path that decides whether money moves, that trade is not close.

**But name the cost honestly:** we adapt more slowly than a self-improving agent would, and our loop has a human in it by design. That is the price of being auditable, and it should be stated as a choice.

## Refinements worth taking

- **Do not use self-reported confidence.** It is known to be poorly calibrated. Consistency-based and semantic-entropy methods perform materially better for the uncertainty signal.
- **Measure calibration, don't assume it.** Expected calibration error and AUROC are the standard measures. Our coverage/precision pair is right and incomplete.
- **Consider conformal prediction for the abstention threshold.** It gives distribution-free guarantees on the subset actually returned — *"a user-specified reliability guarantee for the answers that are actually returned."* In a regulated vertical, being able to state a guarantee rather than an average is a commercial asset, not just a technical nicety.

## Sources

[Anthropic — Building Effective Agents](https://www.anthropic.com/engineering/building-effective-agents) · [Anthropic — Effective context engineering](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) · [Evidence Sufficiency Under Delayed Ground Truth](https://arxiv.org/abs/2604.15740) · [Uncertainty-Aware Abstention with Provable Alignment Guarantees](https://arxiv.org/html/2607.04430v1) · [UQ and confidence calibration survey, ACM SIGKDD](https://dl.acm.org/doi/abs/10.1145/3711896.3736569) · [Durable execution for agent runtimes](https://zylos.ai/research/2026-04-24-durable-execution-agent-runtimes/) · [Durable AI agents: Temporal, Inngest, DBOS, Restate](https://www.reactify-solutions.com/articles/durable-ai-agents-2026) · [Graph-based agent orchestration in production](https://zylos.ai/research/2026-04-14-graph-based-agent-workflow-orchestration-production/) · [AI agent memory architectures](https://zylos.ai/research/2026-04-05-ai-agent-memory-architectures-persistent-knowledge/)
