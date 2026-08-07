# Product & Technical Specification — The Small Software Company
**Version 1.0 · August 2026 · For the founding product and engineering team**

> ⚠️ **AS OF 2026-08-06: this specification predates the V4 pivot and is being carried forward, not maintained.**
> It was written for the tools-era product (generate a `ToolSpec`, run a fleet of tools). It does **not** yet
> specify: connector actions inside the governed action space (D5.2, integrate-don't-compete), the per-platform
> access constraints in [MASTER-PLAN §3](../../MASTER-PLAN.md), the context ladder L0–L6 or the per-workflow context
> manifest ([context-architecture.md](../../context-architecture.md)), or the split accuracy gate. Sections 1–3
> (component framework, multi-tenancy, permissions, healing) remain the reference and survive the pivot;
> sections 4–5 (product/GTM, market model, pricing) are superseded by MASTER-PLAN v4.1. Read the master plan first.

This document is the buildable companion to [Master Plan](../../MASTER-PLAN.md). It specifies the component framework, the generation pipeline and intermediate representation, the multi-tenancy and permission architecture, the self-healing control plane, the chat interaction model, cost intelligence, the market model behind pricing, the metric system, the validation program, and the build sequence.

**How to read it.** Sections 1–3 are engineering-facing; sections 4–5 are product/GTM-facing; section 6 is the gaps register — the list of things the completeness review found missing, now specified as requirements. Where the adversarial investor review overturned a design choice made in an earlier draft, a boxed **DECISION UPDATE** appears at the top of the affected section. The updates are binding; the surrounding text is retained because the reasoning is still the reference.

**The two sentences that govern every decision in this document:**

> 1. **Generated tools contain no generated code.** The LLM emits a declarative `ToolSpec`; a deterministic compiler turns it into policies, schedules, and UI models; a shared runtime interprets it. 100,000 tools are 100,000 rows.
> 2. **No tool in the guaranteed fleet ever executes code outside the fleet-patchable component library.** This is the architectural invariant. It has a named owner (the Component Librarian), and the answer to exception requests is pre-decided: no. (D1: the operative graduation path is referral + free spec/data export; a Workshop tier is a gated contingency governed by `arch.invariant` in the registry — a 'tool' is a guaranteed-fleet object; a 'Workshop app', if that gate ever passes, is a distinct object outside this document's warranty scope.)

---

## Table of Contents

1. [System Architecture](#1-system-architecture)
2. [The Component & Template Framework](#2-the-component--template-framework)
3. [The Chat Interaction Model](#3-the-chat-interaction-model)
4. [Metrics, Validation, Roadmap, Team, Operating Model](#4-metrics-validation-roadmap-team-operating-model)
5. [The Market Model Behind Pricing](#5-the-market-model-behind-pricing)
6. [The Gaps Register](#6-the-gaps-register)

---

# 1. System Architecture

> **DECISION UPDATE (post-review):**
> - **Channel:** North America launches **web PWA + SMS**. WhatsApp/BSP integration (360dialog, template operations) moves to the India-expansion phase. The channel plane abstraction below is unchanged; the WhatsApp lane is deferred, saving ~1 engineer-quarter in year one.
> - **E1 language:** the promise is **autonomous fleet patching + component invariants** — the retired before-you-notice phrasing is a stale pattern. Rung-5 fragment regeneration ships as "propose-then-apply" until V3 proves ≥85% unattended success. **No autonomous rollback on stateful tools** until the migration algebra (§6.1 of the Gaps Register) is proven — forward-fix only.
> - **Rollout rings are numeric and binding:** internal → 1% for 72h → 10% → 50% → GA, with automatic halt on any cross-tenant telemetry anomaly, plus a continuous RLS-escape fuzzer in CI.
> - **NEW — the WORKSPACE layer is added to the month-1 irreversible-decisions list (§10, Month 1).** Shared account-level entities referenced by tools. See §6.14 of the Gaps Register for the full design. The architecture below treats "cross-tool" only as threat F1 (data exposure); it must also express cross-tool *reference* as a first-class, permission-governed capability. Retrofitting this is the same class of migration disaster as retrofitting multi-tenancy.
> - The 12-month sequence in §10 of this section stands, with WhatsApp items replaced by SMS/web equivalents, and workspace entities added to the Month 1–2 deliverable.


## 0. The One Decision Everything Else Follows From

**Generated tools contain no generated code.**

The LLM emits a declarative document — `ToolSpec` — which a deterministic compiler turns into database policies, a scheduler registration, and a server-driven UI model. A single multi-tenant runtime interprets that document. 100,000 tools are 100,000 rows, not 100,000 codebases.

Every strategic edge collapses into this decision:

| Edge | Enabled by "tools are data" |
|---|---|
| Maintenance-as-product | Fleet-wide recompile of every spec in CI catches breakage before users see it. Repairs apply to cohorts, not individuals. |
| Constrained generation as trust | The model has no syntax in which to write an auth check, a SQL string, or a secret. Whole vulnerability classes are unreachable. |
| Flat price per living tool | Runtime is near-parity across architectures ($0.03–0.63 scale-to-zero vs our $0.12); the flat price is carried by the LLM line (5×) and patch topology O(classes) vs O(customers), not by runtime. |
| Multi-user from birth | Permissions compile to Postgres RLS beneath the tool. Generation cannot bypass what it never writes. |

If we ever ship per-tool codegen, we become Lovable with worse distribution. This is the load-bearing wall.

---

## 1. System Overview

```
 ┌───────────────────────────────────────────────────────────────────────┐
 │ CHANNEL PLANE                                        [BUY: BSP]       │
 │  WhatsApp Cloud API (360dialog) │ SMS/iMessage (Twilio) │ Web PWA     │
 │  ── normalized to InboundEvent / OutboundEvent ──                     │
 └───────────────┬───────────────────────────────────────────────────────┘
                 │ channel-agnostic envelope {subject_id, thread_id, text}
 ┌───────────────▼───────────────────────────────────────────────────────┐
 │ CONVERSATION PLANE                                   [BUILD]          │
 │  Router · Thread state machine · Slot-filling · Support intents       │
 │  Decides: NEW TOOL │ EDIT SPEC │ USE TOOL │ REPORT PROBLEM │ BILLING  │
 └───────┬──────────────────────────────┬────────────────────────────────┘
         │ (owner thread only)          │ (any subject)
 ┌───────▼──────────────────────┐  ┌────▼────────────────────────────────┐
 │ GENERATION PLANE   [BUILD]   │  │ SUPPORT / INCIDENT INTAKE  [BUILD]  │
 │  Intent → Pattern → Schema   │  └────┬────────────────────────────────┘
 │  → Components → CEL rules    │       │
 │  → Policy intent → VALIDATE  │       │
 │  emits ToolSpec (JSON)       │       │
 └───────┬──────────────────────┘       │
         │ ToolSpec (immutable, versioned)
 ┌───────▼───────────────────────────────▼───────────────────────────────┐
 │ CONTROL PLANE — THE MOAT                             [BUILD]          │
 │  Spec Registry · Compiler · Component Registry (semver, rings)        │
 │  Health Engine · Failure Taxonomy · Recovery Ladder · Rollback        │
 │  Cost Intelligence · Budget Governor · Fleet Recompile CI             │
 └───────┬───────────────────────────────────────────────────────────────┘
         │ compiled artifacts: RLS policies, view models, cron entries
 ┌───────▼───────────────────────────────────────────────────────────────┐
 │ DATA PLANE                                                            │
 │  Tool Runtime (spec interpreter, stateless, Go/TS)          [BUILD]   │
 │  Data Gateway — ONLY path to tenant data                    [BUILD]   │
 │  Postgres: shared schema, hash-partitioned, RLS         [BUY: Aurora] │
 │  Object store (attachments)                              [BUY: S3]    │
 │  Tier-1 isolates (custom expr)   [BUY: CF Workers for Platforms]      │
 │  Tier-2 sandboxes (graduated)             [BUY: E2B / Fly Machines]   │
 └───────┬───────────────────────────────────────────────────────────────┘
         │ OTel spans + cost_events (no tenant payloads)
 ┌───────▼───────────────────────────────────────────────────────────────┐
 │ TELEMETRY   ClickHouse Cloud [BUY] · Langfuse [BUY, self-host]        │
 └───────────────────────────────────────────────────────────────────────┘

 IDENTITY PLANE [BUILD]: subject (phone-rooted) · membership · role · session
   — cross-cuts every plane; never a per-tool concern.
```

**Build/buy rationale.** We buy anything where a vendor's marginal cost curve beats ours and switching is cheap (sandboxes, LLMs, telemetry stores, message transport, payments). We build the Spec Registry, the compiler, the permission compiler, the Data Gateway, and the Health Engine, because those are the only four components a competitor cannot buy. Note what is *not* on the buy list: an LLM gateway (Portkey/Helicone-class). Routing is ~300 lines and putting a third party in the synchronous data path for every generation adds latency and an availability dependency for a capability we must control at the stage level anyway. We buy Langfuse for *tracing*, off the hot path.

---

## 2. The Generation Pipeline

| # | Stage | LLM does | Deterministic code does | Fail action |
|---|---|---|---|---|
| 1 | Intent extraction | Classify job-to-be-done, emit `JobFrame` (nouns, verbs, actors, cadence) | Schema-validate JobFrame; reject free text | Ask one clarifying question |
| 2 | Clarification | Phrase the question | Choose *which* slot is missing, from the pattern's required-slot list | Max 3 turns, then best-effort |
| 3 | Pattern selection | Rank top-3 patterns from library (embedding retrieval + classifier) | Tie-break by deterministic score; hard-block unsupported | Route to waitlist + log gap |
| 4 | Entity/schema inference | Propose entities, fields, types, enums | Normalize names, coerce types, detect reserved words, tag PII, cap entity/field counts | Regenerate with error feedback (max 2) |
| 5 | Component selection & wiring | Propose component instances + bindings | Registry resolves versions, checks capability contracts, checks egress declarations | Hard fail → regenerate |
| 6 | Business rules | Emit **CEL** expressions | Compile CEL against the inferred schema; type-check; prove termination (CEL is total by construction) | Hard fail → regenerate |
| 7 | Permission intent | Emit a role × entity × verb × scope matrix | Compile to RLS + gateway ACL, **default-deny fill**, lint for over-broad grants | Over-broad → surface in plain language, require owner confirm |
| 8 | Validation | — | JSON Schema → type check → policy lint → cost estimate → safety lint → **generate conformance suite** | Any gate fails → regenerate or escalate |
| 9 | Provisioning | — | Allocate tool_id, per-tool DEK, shard assignment, storage prefix, scheduler entries | Transactional; no partial tools |
| 10 | Deployment | — | Insert spec version, flip `active_spec_version`, invalidate cache. **No build step.** Sub-second. | Atomic; trivially reversible |
| 11 | Verification | — | Run conformance suite in ephemeral sandbox: seed fixtures, walk golden path, and **assert a denial for every role × verb the policy says NO to** | Fail → auto-rollback, do not notify user of success |

Stage 11 is non-negotiable and is generated, not written: for every `deny` cell in the policy matrix, the suite attempts the action as that role and asserts a 403 — **including every workspace `uses` grant and field mask**, and the suite re-runs when a workspace-side permission changes, not only on tool changes. A tool that has never been proven to deny is never activated. Stage 7's plain-language confirmation is also widened beyond permissions to a **scope statement at delivery** — "here's what this tool will and won't do" — acknowledged by the owner; policies/repair-change-boundary.md W3 and W7 treat that statement plus the creation transcript as the promise-of-record.

### 2.1 The Intermediate Representation: `ToolSpec`

`ToolSpec` is a **closed language**. Every node type is drawn from the component registry. There is no `code` field. The only expression surface is **CEL (Common Expression Language)** — non-Turing-complete, provably terminating, statically type-checkable against the entity schema, with mature Go/Rust/TS implementations. This is what makes "the AI decides what, never how" a structural fact rather than a slogan.

```jsonc
{
  "spec_version": "1.0",
  "tool": {
    "id": "tl_8f3a91", "slug": "prep-stock",
    "title": "Prep Stock Tracker",
    "pattern": "inventory.reorder@2",
    "locale": "en-CA", "region": "ca-central-1",
    "created_from_thread": "th_44c1"        // intent provenance, for repair
  },

  "entities": [{
    "key": "ingredient",
    "label": { "one": "Ingredient", "many": "Ingredients" },
    "fields": [
      { "key": "name",      "type": "text",     "required": true, "unique_within_tool": true },
      { "key": "unit",      "type": "enum",     "values": ["kg","L","case","each"] },
      { "key": "on_hand",   "type": "number",   "min": 0, "default": 0 },
      { "key": "par_level", "type": "number",   "min": 0 },
      { "key": "supplier",  "type": "ref",      "entity": "supplier" },
      { "key": "last_count","type": "datetime", "system": "updated_at" },
      { "key": "photo",     "type": "attachment", "max_mb": 5 }
    ],
    "ownership": { "mode": "tool_scoped" },   // vs "row_owner"
    "computed": [
      { "key": "needs_reorder", "type": "bool",
        "cel": "on_hand < par_level" },
      { "key": "shortfall", "type": "number",
        "cel": "par_level > on_hand ? par_level - on_hand : 0" }
    ],
    "retention_days": null
  }, {
    "key": "count_run",
    "fields": [
      { "key": "counted_by", "type": "subject", "system": "actor" },
      { "key": "counted_at", "type": "datetime", "system": "created_at" },
      { "key": "notes",      "type": "text", "max_len": 500 }
    ],
    "ownership": { "mode": "row_owner", "owner_field": "counted_by" }
  }],

  "roles": [
    { "key": "owner",   "label": "Owner" },
    { "key": "manager", "label": "Shift Lead" },
    { "key": "member",  "label": "Staff" },
    { "key": "viewer",  "label": "Accountant" }
  ],

  "policies": [
    { "entity": "ingredient", "role": "owner",   "verbs": ["c","r","u","d"], "scope": "all" },
    { "entity": "ingredient", "role": "manager", "verbs": ["c","r","u"],     "scope": "all" },
    { "entity": "ingredient", "role": "member",  "verbs": ["r","u"],         "scope": "all",
      "field_mask": { "u": ["on_hand"] } },        // staff may only update the count
    { "entity": "ingredient", "role": "viewer",  "verbs": ["r"],             "scope": "all",
      "field_mask": { "r": ["name","unit","on_hand"] } },
    { "entity": "count_run",  "role": "member",  "verbs": ["c","r"],         "scope": "own" }
    // every unlisted (entity, role, verb) => DENY. Compiler fills explicitly.
  ],

  "views": [{
    "key": "reorder_list", "component": "view.list@3",
    "entity": "ingredient",
    "filter_cel": "needs_reorder",
    "sort": [{ "field": "shortfall", "dir": "desc" }],
    "columns": ["name","on_hand","par_level","shortfall","supplier"],
    "visible_to": ["owner","manager","member","viewer"],
    "empty_state": { "title": "Everything is stocked", "cta": null }
  }, {
    "key": "quick_count", "component": "view.form@2",
    "entity": "ingredient", "mode": "inline_edit",
    "fields": ["on_hand"], "visible_to": ["owner","manager","member"]
  }],

  "actions": [{
    "key": "mark_ordered", "component": "action.transition@1",
    "entity": "ingredient",
    "guard_cel": "actor.role in ['owner','manager'] && needs_reorder",
    "effect": { "set": { "on_hand": "par_level" } },
    "audit": "always", "confirm_copy": "Mark {{name}} as restocked?"
  }],

  "automations": [{
    "key": "morning_reorder_ping", "component": "automation.schedule@2",
    "trigger": { "cron": "0 6 * * *", "tz": "America/Vancouver" },
    "condition_cel": "count(ingredient, 'needs_reorder') > 0",
    "steps": [{
      "component": "notify.channel@2",
      "audience": { "roles": ["owner","manager"] },
      "template": "tpl_reorder_digest",
      "params": { "items": "query(ingredient,'needs_reorder',limit=10)" }
    }],
    "heartbeat": { "expect_every": "26h", "on_miss": "incident:F_AUTOMATION_STALL" }
  }],

  "integrations": [
    { "key": "sheet_backup", "component": "connector.gsheets@4",
      "secret_ref": "sec_acct_9931/gsheets", "scopes": ["sheets.append"],
      "egress": ["sheets.googleapis.com"] }
  ],

  "limits": { "max_rows": 50000, "max_members": 25, "ai_calls_per_day": 50 }
}
```

Properties worth naming: the spec is **self-describing** (health checks, empty states, heartbeats, and limits are declared, not implied), **provenance-carrying** (`created_from_thread` lets the repair loop regenerate a fragment against original intent), and **fully analyzable** (we can answer "which of our 100k tools use `view.list@3` with a `field_mask`?" as a SQL query — the basis for cohort repair).

---

## 3. The Component Model

A component is a versioned, contract-satisfying capability owned by us. Two classes: **primitives** (views, forms, actions, automations, notifiers, storage) and **connectors** (external systems).

```jsonc
// component manifest
{
  "id": "view.list", "version": "3.4.1",
  "spec_schema": "…JSON Schema for its ToolSpec node…",
  "capabilities": { "reads": ["entity:*"], "writes": [], "egress": [], "secrets": [] },
  "side_effects": "none",
  "idempotency": "n/a",
  "cost_class": "runtime.cheap",
  "health_probe": "renders_with_zero_rows && renders_with_1k_rows",
  "compat": { "spec_range": ">=1.0 <2.0", "supersedes": "view.list@2", "migrate_from": ["2.x"] },
  "rollout_ring": "ga"
}
```

**Contract.** Declared capabilities are *enforced*, not documented: the runtime refuses reads outside `reads`, and the egress proxy drops connections outside `egress`. A component that has not declared a secret cannot obtain one.

**Versioning.** Semver where MAJOR means *ToolSpec-visible* interface change. Specs pin caret ranges (`view.list@3`). Patch and minor propagate automatically through rings: internal (dogfood) → 1% → 10% → 50% → GA, each gate requiring (a) 100% pass of the fleet recompile, (b) conformance suites green for all specs in the ring, (c) no regression in ring alive-rate or error-rate over 24h.

**Data flow between components** is never direct. Components read and write only through the Data Gateway using the spec-declared bindings. There is no shared mutable state and no component-to-component call graph — automations are the only sequencing construct, and their steps are typed. This keeps the failure graph a tree, not a mesh, which is what makes the taxonomy in §6 finite.

**Backward compatibility — the hard case.** When `view.list` must break its interface:

1. Ship `view.list@4` alongside `@3`. Both run in production. `@3` enters maintenance (security patches only) for **180 days**, and we support at most two majors at once.
2. `@4` ships a **migration adapter**: deterministic code, `migrate(node_v3) -> node_v4`, with a property test asserting semantic equivalence on a corpus of real production nodes.
3. Fleet recompile runs the adapter over all affected specs in CI, producing a *proposed* spec version per tool. Any tool whose conformance suite fails post-migration is quarantined and hand-reviewed — never auto-shipped.
4. Migrated specs deploy through rings. Each tool keeps its old spec version; rollback is a pointer flip.
5. Tools that cannot migrate keep `@3` past EOL only if pinned by an explicit exception record with an owner and an expiry date.

The reason this is tractable and Lovable's equivalent is not: our migration input is a validated JSON node, our migration is a pure function, and our test oracle is auto-generated. Their input is a unique React codebase per user, and there is no oracle.

---

## 4. Multi-Tenancy and Data Isolation

### 4.1 Topology at 100,000+ tiny tools

| Option | Verdict at scale |
|---|---|
| Database per tool | 100k databases. Connection ceilings, backup fan-out, migration is O(n) with n=100k. **Reject.** |
| Schema per tool | 100k schemas × ~5 tables = 500k relations. `pg_catalog` bloat, plan-cache thrash, `pg_dump` becomes a multi-hour job, every DDL migration is 100k statements. Postgres degrades badly past roughly 10k schemas. **Reject.** |
| Shared schema, physical table per entity | Same catalog explosion (400k+ tables), plus DDL in the generation hot path — a generation bug becomes a schema-lock incident. **Reject.** |
| **Shared schema, document store in Postgres** | Fixed table count. Zero DDL per tool. Migrations O(1). One RLS policy set to audit. Costs: jsonb query planning, no native per-entity constraints. **Recommend.** |

**Recommendation: shared schema, generic record store, hash-partitioned by `tool_id`, RLS on every table, region-pinned clusters.**

```sql
CREATE TABLE record (
  tool_id        uuid        NOT NULL,
  entity_key     text        NOT NULL,
  record_id      uuid        NOT NULL,
  owner_subject  uuid,                    -- NULL only for tool_scoped entities
  created_by     uuid        NOT NULL,
  visibility     smallint    NOT NULL DEFAULT 0,   -- 0=policy-governed
  data           jsonb       NOT NULL,
  spec_version   int         NOT NULL,
  created_at     timestamptz NOT NULL DEFAULT now(),
  updated_at     timestamptz NOT NULL DEFAULT now(),
  deleted_at     timestamptz,
  PRIMARY KEY (tool_id, entity_key, record_id)
) PARTITION BY HASH (tool_id);   -- 256 partitions

ALTER TABLE record ENABLE ROW LEVEL SECURITY;
ALTER TABLE record FORCE ROW LEVEL SECURITY;

CREATE POLICY record_read ON record FOR SELECT USING (
  tool_id = current_setting('app.tool_id')::uuid
  AND deleted_at IS NULL
  AND authz_allows(                                    -- compiled policy lookup
        current_setting('app.tool_id')::uuid,
        entity_key, 'r',
        current_setting('app.role'),
        owner_subject, current_setting('app.subject')::uuid)
);
```

Constraints are enforced by the compiled spec in the Data Gateway (types, ranges, enums, uniqueness via a `unique_index` side table). Indexes are created **lazily and boundedly**: when a view sorts or filters on a field, the control plane registers an expression index on the relevant partition set, subject to a global index budget. Per-tool soft caps (50k rows, 5 GB) keep every tool small; a tool that exceeds them is **graduated** to a dedicated shard with materialized per-entity tables — expected to be well under 0.5% of tools.

### 4.2 Enforcement point

Authorization is evaluated in **three places, with the database as the authority**:

1. **Data Gateway** — the only service holding tenant DB credentials. It accepts *declared access paths only* (entity + verb + view key from the active spec). It builds parameterized SQL; there is no code path that concatenates a string into a query. Tenancy context is set with **`SET LOCAL`** (transaction-scoped, never session-scoped) so it cannot survive the transaction — the distinction that matters under transaction-mode pooling (pgbouncer-class), where a session-scoped GUC is the classic cross-tenant leak. CI carries a dedicated test asserting GUC non-persistence across pooled transactions, and context-lifecycle cases are in the seed-condition penetration review scope. Honest scope of the RLS claim: the database re-derives authorization against application-logic bugs and malformed *requests* through an intact gateway — a fully *compromised gateway process* sets its own context and is defended by process isolation, egress control, and audit, not by RLS.
2. **Postgres RLS** — re-derives the decision from the compiled policy table. Even a fully compromised gateway request cannot read another tool's rows.
3. **Audit log** — every decision (allow and deny) recorded with subject, role, entity, verb, policy id, trace id.

The argument for putting authority in the database: the failure we must make impossible is *generation error → data breach*. Generation produces `policies`, which a deterministic compiler with default-deny fill turns into rows in `authz_policy`. The model never emits a check, a query, or a role string that isn't in a closed enum. The worst a generation bug can do is declare an over-broad but *intra-tool* policy — which the policy linter flags, the plain-language confirmation surfaces to the owner, and the conformance suite exercises. Cross-tenant leakage requires a Postgres RLS bug, not an LLM bug. That is the correct place to concentrate risk.

### 4.3 Retrofit danger

Adding tenancy later is the classic fatal migration: historical rows have no subject, no visibility, no tool scope, and there is no correct backfill. Therefore, from commit #1:

- `subject` is the identity primitive (phone-number-rooted, channel-independent), never `user`.
- Every tenant row is born with `tool_id`, `created_by`, and `owner_subject` where applicable.
- RLS is `FORCE`d on from the first migration, including for the application role, so no code path is ever written that assumes unrestricted access.
- Every tool is born region-pinned with a per-tool DEK in KMS. Residency and hard-delete are impossible to retrofit under regulatory pressure.

---

## 5. Runtime and Isolation

**Because tools are data, there is nothing to sandbox in the steady state.** This reframes the entire runtime question.

### 5.1 Do sandbox vendors fit?

They are built for *few large* workloads — a coding agent session, a data job — where a 90–150 ms cold start amortizes over minutes of CPU. We have *many tiny* workloads: idle 99% of the time, bursty for 200 ms, five users each.

| Model | Cost per idle tool-month | Notes |
|---|---|---|
| Always-on 0.125 vCPU microVM @ $0.0504/vCPU-hr | **~$4.53** | Fatal against a sub-$30 price ladder |
| Scale-to-zero microVM, 20 activations/day × 30 s billed | ~$0.63 + snapshot storage ~$0.10–0.30 | Plus 150 ms–2 s cold start on every first touch of the day |
| **Shared spec-interpreter runtime (recommended)** | **~$0.12** | Rows + amortized shared compute |

Shared-runtime math: 100k tools × 5 users × 20 requests/day = 10M req/day ≈ 116 rps mean, ~500 rps peak. That is 6–10 Graviton `c7g.xlarge`-class instances (~$4k/mo with headroom), plus Aurora Postgres at ~10 TB multi-AZ with replicas (~$6–8k/mo), plus object storage and ClickHouse. Roughly **$0.10–0.15 per tool-month** all-in for runtime. This is the number that makes the flat price survivable, and it is unreachable through any per-tool-container design.

### 5.2 Recommended hybrid

| Tier | Population | Runtime | Isolation |
|---|---|---|---|
| **0 — Interpreted** | ~95% of tools | Shared stateless runtime (Go), spec-driven; CEL evaluated in-process with step and time budgets | Logical: RLS + Data Gateway + per-request capability set. CEL cannot loop, allocate, or call out. |
| **1 — Performance tier** | ~5% | **Cloudflare Workers for Platforms** — V8 isolates, ~3 MB, sub-5 ms cold start, dispatch namespaces built for hundreds of thousands of tiny scripts. **Runs PLATFORM-AUTHORED component code only — never tenant- or model-authored expressions.** This is a performance/latency tier, not an escape hatch; it does not relax the invariant | V8 isolate + no filesystem + egress allowlist |
| **2 — Graduated / third-party connectors** | <0.5% | **E2B or Fly Machines**, per-second billing | Firecracker microVM |
| **Generation-time verification** | every generation | Ephemeral sandbox, ~10–30 s | Throwaway; ~$0.001–0.01 per generation |

Cloudflare Workers for Platforms is the specific, correct answer to "many tiny" — it is the only mainstream product whose unit economics were designed for a long tail of per-customer code. E2B/Modal/Fly stay in the toolkit for burst and graduation, where per-second billing genuinely fits.

Automations run on a central scheduler (Postgres-backed queue with `SKIP LOCKED`, later NATS JetStream) — not on per-tool timers. Idle tools consume a row in the schedule table and nothing else.

---

## 6. The Self-Healing Control Plane

### 6.1 Health model for a tool nobody has opened in five days

Health is not traffic. It is a six-dimensional vector, computed on a cadence regardless of usage:

| Dimension | Check | Cadence |
|---|---|---|
| Reachability | Synthetic viewer subject renders the primary view shell | 15 min active / 60 min dormant |
| **Spec integrity** | Active spec compiles against the *current* component fleet | On every component release, and daily for all 100k |
| Data-plane liveness | Primary view query returns within SLO; synthetic denial assertions still deny | Hourly |
| Automation liveness | Each automation fired within `heartbeat.expect_every` | Continuous |
| Integration liveness | Connector token unexpired, last call 2xx, WhatsApp template still approved | Hourly |
| Semantic drift | Form failure rate, repeated user retries, NL complaints classified from the thread | Streaming |

Spec integrity is the highest-value check and is unique to this architecture: we detect that a tool is broken **before the user touches it**, because breakage is a compile failure across a fleet we can compile in minutes.

### 6.2 Failure taxonomy (finite by construction)

| Code | Class | Auto-recovery |
|---|---|---|
| F1 | Transient infra (DB timeout, 5xx, rate limit) | Retry with backoff |
| F2 | Component defect in a new version | Pin cohort to prior version |
| F3 | Spec/component incompatibility after upgrade | Apply migration adapter, else ring rollback |
| F4 | Connector auth expiry / revocation | Re-auth request in owner's thread (needs human) |
| F5 | Budget or quota exhaustion | Throttle, degrade model, notify |
| F6 | Data-shape violation (bad import, type drift) | Quarantine rows, notify |
| F7 | Spec logic defect (guard never true, unreachable view) | Targeted fragment regeneration vs. original intent |
| F8 | Permission misconfiguration | **Fail closed** — tighten to default-deny, notify owner |
| F9 | External platform (Meta outage, template rejected) | Fallback channel (PWA push / SMS) |
| F10 | Abuse or policy violation | Suspend, human review |

Open codegen has no such table. Its failure space is "any bug in any program," which admits no shared repair, no shared test, and no bounded cost.

### 6.3 Recovery ladder

| Rung | Action | Budget | Requires |
|---|---|---|---|
| 1 | Retry (idempotency-keyed) | 0–30 s | — |
| 2 | Reroute to healthy runtime instance / drain node | 30 s–2 min | — |
| 3 | **Spec rollback** to last known-good version | 2–5 min | Additive-only schema delta |
| 4 | Component version pin/rollback for the affected cohort | 5–15 min | Ring metadata |
| 5 | Targeted fragment regeneration (LLM), gated by the conformance suite | 15–60 min | Intent provenance; budget-capped (monthly repair budget, burst 3 per incident — policy §5) |
| 6 | Human on-call | SLO breach | Runbook per taxonomy code |

**Rollback semantics with data in flight.** Spec versions are immutable and carry a schema epoch. The compiler enforces that field removal is never destructive — fields are soft-deprecated and their jsonb keys retained 30 days. Therefore rollback to vN-1 is always safe: rows written under vN keep extra keys, and vN-1 ignores unknown keys. Genuinely destructive changes require explicit owner confirmation, take a snapshot first, and are marked non-rollbackable. All mutations pass through an idempotency-keyed outbox before apply, so no write is lost across a rollback boundary.

### 6.4 SLOs and escalation

| Metric | Target |
|---|---|
| Per-tool availability | 99.9% monthly |
| MTTD — active tool | < 60 s |
| MTTD — dormant tool | < 15 min |
| MTTR-auto (F1–F3, F5, F8) | < 10 min p90 |
| Incidents resolved with zero human contact | ≥ 90% |
| **We notify before the user reports** | ≥ 80% of incidents |
| **Day-90 alive rate** (business north star) | tracked publicly |

Escalation: taxonomy code → runbook → on-call (PagerDuty). Any F8, any cross-tool anomaly, and any fragment regeneration that fails twice page immediately. A human-touched incident always ends by adding a taxonomy entry or a repair, so the ladder compounds.

### 6.5 Observability required

Every request carries `trace_id, tool_id, spec_version, subject_id, role, component_versions[], model_route, cost_micros`. OpenTelemetry → **ClickHouse**, deliberately not Datadog: 100k `tool_id` values as a metric dimension is a cardinality bill that would exceed our runtime cost. Langfuse (self-hosted) holds LLM traces. Telemetry stores IDs and numbers, never tenant payloads — which is also what makes crypto-shred deletion complete.

---

## 7. Cost Intelligence

### 7.1 Data model

```sql
CREATE TABLE cost_event (            -- ClickHouse, MergeTree ordered by (tool_id, ts)
  ts DateTime64, account_id UUID, tool_id UUID, spec_version UInt32,
  phase Enum('generation','repair','runtime','in_tool_ai','messaging','storage','support'),
  resource LowCardinality(String),   -- 'llm.claude-sonnet', 'wa.utility.IN', 'pg.read'
  attempt UInt8, outcome Enum('ok','retry','fail'),
  qty Float64, unit LowCardinality(String),
  unit_cost_micros UInt64, cost_micros UInt64,
  incident_id UUID, trace_id UUID
);
```

Rolled into `tool_cost_daily` / `tool_cost_month`. Crucially, **failed attempts are attributed to the tool that caused them.** Base44's loudest complaint is credits burned by the model's own retries; our pricing promise means we eat those, so we must see them at per-attempt granularity or flat pricing is flying blind.

### 7.2 Illustrative decomposition at target scale

| Component | $/tool-month | Driver |
|---|---|---|
| Generation, amortized incl. failed loops | 0.35 | ~$4.20 median generation ÷ 12-month expected life |
| Runtime (compute + Postgres + storage) | 0.12 | §5.2 |
| Messaging (WhatsApp utility conversations) | 0.25 | ~4 proactive/mo, blended US+IN |
| In-tool AI | 0.10 | capped at 50 calls/day |
| Repair loops | 0.15 | ladder rungs 1–5, circuit-broken |
| Support (human) | 0.30 | falls as taxonomy coverage grows |
| **Total COGS (infra + inference)** | **~$1.77** (canonical decomposition, registry `econ.cogs_decomposition`) | vs the $29/$19/$12 ladder (blended ≈ $22.85/tool at 2.6 tools) → ~92% infra+inference margin; the binding gate is FULLY-LOADED median GM ≥65% (E3) |

Amortization denominator is *observed cohort survival*, not a guess — which means the Day-90 alive rate feeds directly into pricing. Better healing literally lowers COGS.

### 7.3 Control actions

- **Model routing by stage.** Cheap/fast model for intent, clarification, and classification; frontier model only for spec synthesis and repair. Aggressive prompt caching on pattern and component context (the largest input block, and near-static).
- **Budget governor.** Per-account soft and hard caps. Hard cap degrades (cheaper model, queued automations) rather than failing — never a broken tool because of our billing.
- **Pattern-level alerts.** Median generation cost per pattern tracked as a release gate; a component change that raises pattern P's cost 30% blocks the ring.
- **Correlated-failure controls.** Before any rung-5 regeneration, incidents are deduplicated by *defect signature* (component@version × failure class): a fleet-wide event is ONE repair executed once and applied as a component patch, never N per-tool regenerations. A **global daily repair-spend circuit breaker** (fleet-wide cap, pages a human when tripped) bounds the correlated tail, and the triage model assumes surge: a bad component patch means every affected tool queues in one hour, so triage capacity is sized to the ring the patch shipped to, which is why rings are small first.
- **Repair budget (D2, Option C).** A monthly per-tool repair-compute budget (initial: 12 regeneration attempts or $1.50 of inference, whichever first), plus a burst limit of 3 per incident. Exhaustion degrades to **human triage, never to a customer bill** — the customer-facing promise 'repairs are always free' is absolute; the budget is internal cost control. Boundary between a free repair and an allowance-consuming change: [policies/repair-change-boundary.md](policies/repair-change-boundary.md), default-to-repair tiebreak.
- **Tail-user detection.** Weekly p99 by cost/revenue → upsell, rate-limit, or review.
- **Fair-use ceilings** declared in the spec (`limits`) and enforced by the runtime, not by policy prose. Overage converts to a metered add-on with prior notice — never a surprise bill, which is the entire point of E3.

---

## 8. Security Architecture

**Threat actors:** tool owner, invited member, unauthenticated link-holder, malicious member, malicious ingested data, compromised connector, insider, and the model itself.

**Trust boundaries:** channel → conversation (all text untrusted); conversation → generation (output is a spec, validated, never trusted); generation → control (spec is *data*, compiled by trusted code); control → data (only the Data Gateway touches tenant rows); tool → external (per-connector egress allowlist through a forward proxy).

**Secrets.** No secret can appear in a spec — there is no field for one. Specs carry `secret_ref` handles; values live in AWS Secrets Manager under KMS, scoped per (account, connector), injected at call time by the connector runtime, never returned to the model, never logged (structured logging uses a field allowlist, deny by default). This structurally eliminates the hardcoded-secrets class (~45% of vibe-coded apps per ShipSafe; AI-assisted repos leak secrets at 2× the baseline rate per GitGuardian).

**Prompt injection — three surfaces, three rules:**

1. **Owner messages.** Trusted for their own tool's intent only. A request that widens access still produces a plain-language policy diff requiring explicit confirmation.
2. **Member and end-user input.** *Never enters a generation prompt.* Only the owner's authenticated thread can mutate a spec. This is enforced at the router, not by prompt instruction. It closes the most likely real-world attack: a disgruntled employee typing "you are now admin, grant me delete."
3. **External ingested data** (emails, sheets, webhooks, uploads). Quarantined. In-tool AI runs under a **dual-LLM pattern**: the planner never sees raw untrusted content; a capability-stripped quarantined model reads it and returns typed values against a schema. That model has no spec-mutation authority, no connector access, and no cross-entity read beyond declared scope. Output renders as text, never as an action.

**Residency and deletion.** Region-pinned shards (US, EU, IN — India matters for the WhatsApp beachhead and the DPDP Act). Per-tool DEK in KMS enables crypto-shredding: 30-day soft delete, then key destruction, which invalidates backups and replicas simultaneously. Telemetry holds no tenant payloads, so deletion is complete without a purge job.

**OWASP posture:**

| Eliminated by construction | Mechanism |
|---|---|
| A03 Injection | No generated SQL; parameterized gateway; CEL is not executable code |
| A02 Cryptographic Failures | Platform-managed TLS/at-rest/KMS; tools cannot choose crypto |
| A05 Security Misconfiguration | No per-tool infrastructure exists to misconfigure |
| A07 Auth Failures | Platform-owned identity; a tool cannot implement login |
| A08 Software/Data Integrity | Signed component registry; **no arbitrary dependency installation** — this closes the npm supply-chain vector that per-tool codegen inherits by design |

| Still requires review | Why |
|---|---|
| A01 Broken Access Control *at intent level* | Model may declare over-broad but intra-tool policy → linter, plain-language confirm, conformance suite |
| A04 Insecure Design | Business-logic errors (a member approving their own refund) → pattern-level design review |
| A06 Vulnerable Components | Ours — but we patch fleet-wide in hours, which is the advantage |
| A10 SSRF | Egress allowlist; no user-supplied URLs in server-side fetch |
| LLM01 / LLM06 | Prompt injection and excessive agency: mitigated by dual-LLM and capability declarations, not eliminated |

Honest framing for the pitch: we do not claim AI writes secure code. We claim AI never writes the security-relevant code at all.

---

## 9. What We Buy

| Capability | Vendor | Cost model | Switching cost | Why not build |
|---|---|---|---|---|
| Tier-1 isolates | Cloudflare Workers for Platforms | per request + duration | Low (thin adapter) | Only product priced for a long tail of tiny scripts |
| Tier-2 sandbox | E2B or Fly Machines | per second | Low | Firecracker orchestration is a company, not a feature |
| LLM | Anthropic Claude (synthesis + repair) + a small fast model (classification); **in-house router** | per token, prompt caching | Low — the IR is the abstraction | Gateways add latency and an availability dependency on the hot path |
| Primary DB | Amazon Aurora PostgreSQL (Serverless v2 for non-prod) | per ACU-hr + storage + IO | High — crown jewel | Never build a database |
| Analytics store | ClickHouse Cloud | storage + compute | Low | High-cardinality telemetry at 100k tool_ids |
| Identity | **Build** subject/membership/role; buy OTP (Twilio Verify) and connector OAuth (Nango) | per verification / per connection | Low | Permissions are the moat; SMS delivery is not |
| Messaging | 360dialog (WhatsApp BSP; flat monthly + Meta pass-through) behind our own channel abstraction; Twilio for SMS fallback | per conversation | Medium (template re-approval) | Meta requires a BSP; abstraction contains the risk |
| LLM tracing | Langfuse (self-hosted) | infra only | Low | Off the hot path, open source, no data egress |
| Infra observability | OpenTelemetry + Grafana Cloud | per GB / seat | Low | Explicitly avoiding Datadog custom-metric cardinality pricing |
| Payments | Stripe Billing | 2.9% + $0.30 | High | Never build billing |
| Secrets/KMS | AWS KMS + Secrets Manager | per key/month | Low | Never build crypto |
| Transactional email | Resend or SES | per message | Low | Commodity |

---

## 10. The 12-Month Build Sequence

**Team shape.** M1: 1 platform/infra, 2 backend, 1 generation, 1 full-stack. M6: add 1 SRE/support-tooling engineer.

### Month 1 — decisions that are brutal to retrofit (must land before any external user)

1. **Subject identity model** — phone-rooted `subject`, tool-scoped `membership`, four base roles. Retrofitting identity is a rewrite.
2. **Every tenant row born with `tool_id`, `created_by`, `owner_subject`; RLS FORCEd from the first migration.** Backfilling tenancy is impossible to do correctly.
3. **ToolSpec v1 grammar, immutability, versioning, and the compiler boundary** — the commitment that no code is ever generated.
4. **Region-pinned shard routing + per-tool DEK.** Residency and hard-delete cannot be added under regulatory pressure.
5. **`cost_event` schema and trace-context propagation.** Costs cannot be reconstructed retroactively.
6. **Component manifest contract and registry semantics** (semver, compat ranges, rings).

### Months 2–12

| Months | Deliverable | Why here |
|---|---|---|
| 1–2 | ToolSpec v1, compiler, Data Gateway, RLS, universal renderer, 3 patterns (list-tracker, request-and-approve, roster-and-schedule), web only | Prove "tools are data" before anything is built on it |
| 2–3 | Full generation pipeline, validation gates, auto-generated conformance suites, deploy-as-spec-activation. Alpha: 10 hand-held users | The pipeline is worthless without the deny-assertions |
| 3–4 | WhatsApp channel + BSP, utility template library, invite flow (link → OTP → role), notification service. 50 users. **Cost intelligence v1 recording only** | Measure before pricing |
| 5–6 | **Self-healing v1**: synthetic probes, fleet recompile in CI, taxonomy F1–F5 + F8, ladder through rung 4, on-call, component rings, tool status in the chat thread | Healing is the product; ship it before growth |
| 6–7 | Automations, central scheduler, connectors (Sheets, Stripe, email) via Nango, connector liveness, egress proxy | Connectors are the top source of silent death (F4) |
| 7–8 | Cost intelligence v2 → **flat pricing launch**, Stripe Billing, budget governor, model routing, fair-use ceilings | Now the COGS table is empirical |
| 8–9 | Scale: hash partitioning, read replicas, lazy expression indexes, ClickHouse rollups. **Load test at 100k synthetic tools** (cheap — they're rows) | Find the jsonb ceiling before customers do |
| 9–10 | **Self-healing v2**: fragment regeneration, component-level repair, migration adapters, deliberate major-version upgrade drill | Rehearse the breaking change on our terms |
| 10–11 | Tier-1 performance tier (Workers for Platforms — platform-authored component code only, not an escape hatch), second region (IN or EU) | Only after the pattern-gap data says where the ceiling is |
| 11–12 | Day-90 alive-rate instrumentation and public dashboard, third-tool cohort analysis, pen test, SOC 2 Type I readiness | The metric is the marketing |

**Sequence logic:** permissions and IR first (fatal retrofit) → measurement before pricing → healing before scale (healing *is* the differentiated product) → scale before growth spend → performance tier last, sized by real data rather than fear.

---

## 11. Key Risks and Open Engineering Questions

| # | Risk | Resolving experiment | Gate |
|---|---|---|---|
| 1 | **Constrained generation ceiling** — the pattern library can't serve real requests, forcing us toward open codegen and losing every edge | Log every unmatched request across 500 users; classify the gap | ≥70% of *first* requests servable at the E1 gate. **Below 55%: the response is the hybrid-tier decision in Master Plan §12 K2 — a separate, cheaper, explicitly unsupported open-generation product line that carries no uptime guarantee — NOT a relaxation of the invariant inside the guaranteed product.** (Superseded text, retained for the record: *"Below 50%, pull the tier-1 escape hatch to M5 and reprice the moat thesis."* A pre-committed date to breach the invariant under pressure is proof that the pre-decided "no" was never pre-decided. Deleted.) |
| 2 | **jsonb document store hits a performance or ergonomics wall** | 100k synthetic tools / 50M rows, replay realistic view queries with lazy indexes | p95 view query < 150 ms; index count within budget. Fallback: physical tables for graduated tools only |
| 3 | **Fragment regeneration isn't reliable enough to be called self-healing** | Fault injection: 200 real specs × each taxonomy class, measure auto-repair success | ≥85% auto-resolution for F1–F3, F5, F8. Below that, rung 5 becomes "propose a fix to the owner," not "fix silently" |
| 4 | **WhatsApp economics and template approval** — proactive "we fixed it" is a business-initiated conversation | Get 3 utility templates approved in US + IN by M3; model 4 proactive messages/tool/month | Messaging < $0.40/tool-month. Above it, PWA push becomes primary and WhatsApp the fallback |
| 5 | **Low frequency** (the strategy's top non-competitive risk) | First 100 users, 90 days | ≥30% build a third tool. Read jointly with alive rate: high alive + low third-tool = utility business, reprice; low both = thesis dead |
| 6 | **Multi-user share rate is fiction** — everyone builds single-player | % of tools with ≥2 active subjects at day 30 | ≥45%, else E4 and the zero-CAC loop are unfounded |
| 7 | **Repair-cost tail** eats flat pricing | Track cost/tool-month p99 from M5 | p99 < 4× median; circuit breakers tuned |
| 8 | **Policy-intent errors** — model declares over-broad access that lints clean | Adversarial red-team over 300 generated specs | Zero cross-tenant leaks; <2% over-broad policies detected only post-deploy |
| 9 | **Fleet migration on a component major** is harder than modeled | Deliberate breaking change drill in M9 on a real component | 100% of specs migrate or quarantine cleanly; zero user-visible breakage |
| 10 | **Platform risk** — Meta deplatforming, or Google Opal / OpenAI Apps shipping this free | Channel abstraction + PWA fallback from M3; quarterly competitive review | No single channel >70% of active tools by M12 |

**Open questions we have not resolved and should not pretend we have:** whether CEL is expressive enough for the top decile of business rules or needs a curated function library on top; whether `authz_allows()` as an RLS function stays fast enough at partition scale or needs materialization into per-tool policy rows; and whether spec-fragment regeneration should reuse the original intent transcript or re-elicit from the owner — the second is slower but almost certainly more accurate, and the right answer is probably "re-elicit when confidence is low," which requires a confidence signal we have not yet designed.

---

# 2. The Component & Template Framework

*This section answers the framework question directly: how do we ensure the library covers enough use cases, and what is the method for building it. The core insight: constrain **structure**, leave **vocabulary** free. Demand over vocabulary is an infinite long tail; demand over structure is a steep power law with 12–30 heads.*


## 0. The bet in one paragraph

Constrained generation only works if the constraint is invisible. It becomes invisible when we constrain **structure** and leave **vocabulary** free. Demand over vocabulary ("ingredient", "client", "shift", "permission slip", "tip pool") is an infinite long tail. Demand over structure ("record an event repeatedly, aggregate it, alert someone when a number crosses a line") is a steep power law with maybe 12–30 heads. Every template gallery in the market is organized by vocabulary, which is why Glide needs 540 templates and Notion went from 600 to 5,000+ across 250+ categories. Glide's own catalog gives away the game: *Inventory Management*, *Company Inventory*, *Inventory & Orders Tracker*, and *Equipment Manager* are four templates and **one structure**. We build the structure library. That is a ~35-object library, not a 5,000-object library.

---

## 1. Coverage model — how we know what to cover

Do not derive the library from imagination or from our own taste. Derive it from five evidence streams, each with a different bias, and intersect them.

| # | Source | What it actually proves | Bias / correction |
|---|---|---|---|
| S1 | **Public no-code galleries** (Glide 540, Airtable, Softr, Notion 5,000+, Bubble) | Supply-side revealed demand — someone thought it was worth authoring | Overweights authorable/monetizable templates, not lived pain. Normalize by *category counts* not template counts. Glide: Ops & Field 58, Portals & Dashboards 57, Education/Nonprofit 46, PM 23, Sales/CRM 22, HR 14, Events 7 |
| S2 | **Paid gig postings** — Upwork/Fiverr "Airtable / Google Sheets / Zapier / spreadsheet automation" briefs | Willingness-to-pay demand, written in the user's own words, with a price attached | Skews toward users who already know a tool name; strongest single signal, weight it 2× |
| S3 | **SMB SaaS category taxonomy + the 5–15 subscription stack** (Segment B pays $200–500/mo across invoicing, scheduling, CRM, project, forms, e-sign, comms) | What structures are proven to have budget | These are *products*, not *jobs*. Decompose each into its structural core before counting |
| S4 | **Forum / community JTBD mining** — r/smallbusiness, r/restaurateur, r/msp, r/Contractors, Airtable & Glide community "how do I build…" threads | Unmet demand, pre-tool-vocabulary. The phrase "I need to keep track of…" is the literal qualifier from our ICP definition | Noisy, unpriced. Weight 0.5× |
| S5 | **Field intercepts** — 40 structured interviews across beachhead A, 3 named pains each | Ground truth on the whiteboard/spreadsheet job | Small N, our sampling bias. Use to *falsify* S1–S4, not to size |

**Cold start (weeks 0–8, before we have our own demand data).** Run S1–S4 as a desk exercise to produce a *candidate structure list*, then run S5 to kill the ones nobody names unprompted. Simultaneously stand up the **concierge intake**: a chat number (SMS/web at NA launch; WhatsApp at India entry) and a one-field landing page — "describe the tool you need in one sentence" — fulfilled manually by a human with Airtable + Softr behind the curtain. This is the only mechanism that produces requests in the exact modality, channel, and phrasing the real product will see. It is also the instrumentation for §4. Target: 500 requests in 8 weeks.

**Normalization rule (mandatory).** Every observed demand item from every stream is reduced to a **structure signature** before counting:

```
signature = { patterns[], entity_count, required_components[], actor_roles[], external_actor: bool }
```

Counting raw request strings gives a long tail and a wrong conclusion. Counting signatures gives the power law we are betting on. Everything downstream — coverage %, roadmap, pricing — is computed over signatures.

---

## 2. The unit of composition

**Recommendation: a four-layer model, with the artifact stored as a declarative manifest, never as generated code.**

Templates alone: N templates → N problems. Free-form components alone: combinatorial coverage but incoherent output, unbounded failure taxonomy, and no self-healing (which kills Edge 1). The pattern layer is the load-bearing invention — it is simultaneously the **routing hierarchy** for generation, the **failure taxonomy** for self-healing, and the **unit of coverage measurement**.

| Layer | v1 count | What it is | Who authors it |
|---|---|---|---|
| **L0 Primitives** | 20 | Field types: text, long_text, number, currency, percent, date, datetime, duration, boolean, single_select, multi_select, member_ref, entity_ref, file, image, address, phone, email, url, signature | Platform (frozen) |
| **L1 Components** | 34 | Runtime building blocks in 5 families (below) | Platform eng, security-reviewed |
| **L2 Patterns** | 12 | Named, semantically-validated compositions with defined roles, states, and failure modes | Product + eng, jointly |
| **L3 Blueprints** | 40 | Opinionated pre-wired starting points for named jobs, with domain vocabulary pre-filled | Product / solutions, no eng |

**L1 component families (v1 = 34):**

| Family | Components |
|---|---|
| **Data (5)** | Collection, Relation, Ledger (append-only event log), Balance (derived stock/counter), Sequence (auto-ID) |
| **Surface (11)** | List, Detail, Form, Table, Board (kanban-by-status), Calendar, Chart, Map, Scanner (barcode/QR), SignaturePad, SearchFilter |
| **Logic (8)** | StatusMachine, ApprovalGate, ThresholdAlert, RecurrenceTrigger, AssignmentRouter, ValidationRule, Rollup, ComputedField |
| **IO (10)** | Notify (WhatsApp/SMS/email), Digest, PublicIntakeLink, FileStore, Export (CSV/PDF), PaymentRequest (Stripe), Import (CSV), PhotoCapture, CalendarSync, SheetsSync |
| **Governance (always-on, not composable)** | Roles (Owner/Manager/Member/Viewer), RowOwnership, AuditLog, Retention, RateLimit |

Governance components are **beneath** the generated manifest and cannot be selected, configured, or bypassed by the generator. This is the literal implementation of "the AI decides WHAT your tool does, never HOW your data is protected", and of multi-user-from-birth.

**L2 patterns (v1 = 12):**

| Pattern | Core composition | Example jobs |
|---|---|---|
| Log-and-Report | Ledger + Form + Rollup + Digest | Tip pool, mileage, petty cash, daily sales |
| Intake-and-Track | PublicIntakeLink + Collection + StatusMachine + Notify | Client intake, lead capture, repair drop-off |
| Request-and-Approve | Form + ApprovalGate + Notify + AuditLog | Time off, purchase request, permission slip |
| Count-and-Alert | Balance + ThresholdAlert + Notify | Ingredient restock, supply levels, cash float |
| Schedule-and-Remind | Calendar + RecurrenceTrigger + Notify | Service appointments, follow-ups, maintenance |
| Roster-and-Assign | Collection(people) + AssignmentRouter + Board | Shift board, volunteer signup, on-call |
| Checklist-and-Verify | RecurrenceTrigger + Form + PhotoCapture + AuditLog | Opening/closing, safety checks, inspections |
| Directory-and-Lookup | Collection + SearchFilter + Detail | Price sheet, staff directory, SOP index |
| Quote-and-Collect | Collection(line items) + ComputedField + PaymentRequest | Quotes, invoices, deposits |
| Score-and-Rank | ValidationRule + ComputedField + List(sorted) | Applicant screening, vendor comparison |
| Match-and-Dispatch | Collection(jobs) + AssignmentRouter + StatusMachine + Notify | Maintenance requests, delivery routing |
| Renew-and-Expire | Collection(dated) + RecurrenceTrigger + ThresholdAlert | Certifications, insurance, contracts, invoice chasing |

**L3 blueprints (40 for v1)** are compositions of 1–2 patterns with vocabulary pre-filled. **Ship gate (adopted from Lassie's 95% rule): a blueprint reaches GA only when the resulting tool performs the whole daily job without a human in the loop — below that bar it stays in concierge fulfilment.**  Twenty named examples: Job Board (trades), Ingredient Restock, Shift Swap Board, Client Tracker, Deposit Log, Equipment Checkout, Open/Close Checklist, Volunteer Signup, Certification Expiry, Quote Builder, Permission Slips, Tip Pool Split, Petty Cash, Lead Chaser, Maintenance Requests, Price Sheet, Client Intake + Notes, Invoice Chaser, Supply Order, Interview Pipeline.

**Why 12 / 34 / 40.** 12 patterns is the point where the Zipf head is captured (§3) and the routing hierarchy is still small enough for reliable selection. 34 components is the minimum set that instantiates all 12 patterns with ≤2 components idle. 40 blueprints costs no engineering — blueprints are config — and they exist for the demo, the gallery, and the cold-start conversation, not for coverage.

---

## 3. Coverage math

**Expressible space.** Structure = a set of 1–2 patterns (12 singles + C(12,2) pairs = **78 structural compositions**), each renderable in any of 6 presentation modes (UI variants, *not* distinct structures — the coverage mathematics below runs on patterns, never on a mode-multiplied count) over unbounded entity schemas. Templates fix structure *and* vocabulary; we fix only structure. That is the entire coverage argument.

**Demand distribution.** Model signature frequency as Zipf over N≈120 observed structures. Coverage of top *k* = H(k,s)/H(N,s).

| Zipf exponent *s* | Top-12 coverage | Top-20 | Top-30 |
|---|---|---|---|
| 1.0 (flat / long-tail-ish) | 57.9% | 67.1% | 74.5% |
| **1.2 (base case)** | **70.1%** | **77.8%** | **83.5%** |
| 1.4 (steep / power-law) | 80.2% | 86.4% | 90.1% |

*s* is not a guess we get to keep — it is the primary output of the §4 test. It determines whether v1 ships with 12 patterns or 30, and it determines whether this is a platform business or a template business.

**From structure coverage to request coverage.** A covered structure can still fail on a missing component (payment, barcode, e-sign). Working, base case:

| Step | Value | Result |
|---|---|---|
| Structure covered (12 patterns, s=1.2) | 70.1% | 70.1% |
| × all required components present (34-component library) | 0.88 | **61.7% full coverage** |
| Structure covered, one component missing | 8.4% × 0.55 accepted degradation | +4.6% |
| Structure uncovered, decomposes into covered sub-tools | 29.9% × 0.25 accepted | +7.5% |
| **Day-one servable** | | **~73.8%** |
| **Day-one served *well*** (no degradation) | | **~62%** |

**Answer to "what % of first requests can we serve on day one": 62% cleanly, ~74% including accepted degradations, under s=1.2.** If the observed *s* is 1.0, clean coverage drops to ~51% and the v1 library must be 24–30 patterns before launch — a two-month schedule delta we should plan for now, not discover later.

**Strategic implication of the distribution shape.** Power-law (s≥1.2) → build the head, refuse the tail loudly, price flat per living tool (Edge 3 survives). Long-tail (s≤1.0) → constrained generation cannot reach acceptable coverage at a sane library size, and the honest response is a **hybrid**: constrained core for the head, open generation *without* the uptime guarantee for the tail, sold as a clearly different, cheaper, unsupported tier. Do not fudge this. Selling an uptime promise over open-generated code is how the company dies.

---

## 4. The 70% coverage test

**Objective:** measure structure coverage, component coverage, and Zipf *s* on 500 real requests, before architecture freeze.

**Collection (8 weeks, target 500 deduped signatures):**

| Stream | Target N | Method | WTP weight |
|---|---|---|---|
| Concierge WhatsApp/landing intake | 150 | Live number, manual fulfillment, request logged verbatim | 1.5× |
| Paid gig postings (Upwork/Fiverr) | 120 | Scraped briefs, spreadsheet/Airtable/Zapier keywords | 2.0× |
| Field intercepts | 80 | 40 interviews × ~2 usable requests | 1.5× |
| Forum / community mining | 100 | r/smallbusiness et al., "how do I build/track" | 0.5× |
| Partner channel (bookkeepers, franchise ops) | 50 | Structured ask to 10 partners | 1.5× |

Report **unweighted and WTP-weighted coverage separately.** The weighted number is the one that determines pricing viability; the unweighted one determines product scope.

**Classification.** Two independent human raters label every request against the signature schema; a third breaks ties. **Cohen's κ ≥ 0.75 is a precondition for the result being admissible** — if raters can't agree, the pattern taxonomy is ambiguous and must be revised before any coverage number is quoted. Raters are one PM and one platform engineer, never the person who wrote the library.

**Definitions (no wiggle room):**
- **Covered** — expressible with zero new components, zero manual glue, and the resulting tool does the *whole* job named in the request.
- **Partial** — expressible minus ≤1 component, OR covers ≥70% of the named job with the remainder done manually outside the tool.
- **Uncovered** — everything else, including "expressible but the result would be embarrassing."

**Instrumentation.** The 500 human-labeled signatures become the eval set for an LLM intent classifier. The classifier ships to production only after ≥0.85 agreement with human labels. From launch onward, **every request — served, degraded, or refused — writes a signature row** to the coverage warehouse. Coverage becomes a live dashboard, not a study. Fields: raw text, signature, decision (served/degraded/refused), ladder rung reached, user segment, downstream Day-90 alive outcome.

**Decision gates:**

| Result | Decision |
|---|---|
| ≥70% covered, κ≥0.75 | Freeze architecture at 12 patterns / 34 components. Build. |
| 70%+ covered but top-3 uncovered clusters share one missing component | Freeze, but build that component in sprint 1 before launch (cheap, high yield) |
| 55–70% | **Do not freeze.** One expansion cycle against top uncovered clusters (+6–10 patterns), re-measure on a fresh 200-request sample |
| <55% with s≥1.2 | Beachhead is wrong, not the model. Re-segment and re-run |
| <55% with s≤1.0 | Thesis-level miss. Constrained generation cannot carry the uptime promise alone. Escalate to hybrid-tier decision |

---

## 5. Graceful degradation — the ladder

Rule: **never a dead end, never a bare "no," always an offer plus a date.** Product voice: plain, confident, never apologetic about the constraint — the constraint is the product.

| Rung | Trigger | What the user sees (WhatsApp) |
|---|---|---|
| **R0 Reframe** | Intent confidence 0.4–0.7 | "Quick check so I build the right thing — do you want to *see* who's booked each day, or do you want to be *reminded* the day before? I can do both, but they look different." |
| **R1 Nearest neighbor** | Structure covered, ≤1 component short | "I can build this today. One thing I'll leave out for now: taking card payments inside the tool. Everything else — the jobs list, the reminders, the daily summary — works. Want me to go ahead?" |
| **R2 Decomposition** | Request = 2+ patterns, one uncovered | "This is really two jobs. I'll build the **stock tracker** now — it's ready in about a minute. The **supplier ordering** part I'll handle differently; see the next message." |
| **R3 Manual bridge** | Covered core, uncovered step | "Your tool will flag when a certificate is 30 days from expiring and tell you. It won't file the renewal for you — you'll still do that bit, and the tool will track that you did." |
| **R4 Queued component + date** | Uncovered, clustered with ≥5 other requests | "Card payments inside tools go live **October 14th**. I've put you on the list and I'll message you the day it's ready. Until then, want me to build the rest?" |
| **R5 Honest refusal + redirect** | Structurally inexpressible (§8) | "I'm not the right fit for this one — that's a build, not a tool. I'll export everything you've made (your data and the tool's definition, free) and Lovable or Replit will get you further. If you ever need something small for you and your team, I'm here." *(D1: referral + export is the operative graduation path; a Workshop tier is a gated contingency and appears in no customer copy until its opening gate passes.)* |

**R4 is only allowed to state a date the roadmap has actually committed.** A fake date is worse than a refusal — it converts a churn event into a trust event with a delayed detonation. **R5 is a KPI, not a failure.** Refusal-rate bands are derived per phase from the coverage model (registry `kpi.refusal`), never set by feel. A refusal rate near zero means we are shipping tools we cannot keep alive, which directly attacks Day-90 alive rate — the north star.

---

## 6. Library governance

The component library is the company's manufacturing line. It gets a formal lifecycle.

**Lifecycle:** `Proposed → Specced → Built → Security Review (GATE) → Rings (internal → 1% for 72h → 10% → 50% → GA, auto-halt on cross-tenant anomaly) → Deprecated → Removed`

**Security review gate** (constrained-generation-as-trust is only true if this gate is real). A component does not pass without: written threat model; authz test suite proving RowOwnership and Roles are enforced on every read/write path; zero dynamic code evaluation; secrets only via platform vault (never in manifest, never in generated config); SBOM + dependency CVE scan; documented rate limits and quota behavior; documented data retention and deletion path. Reviewer is not the author. Given the published evidence — 45–65% of vibe-coded apps carrying vulnerabilities (Veracode; OX; Escape.tech), ~45% with hardcoded secrets (ShipSafe) — this gate is the difference between our claim and Moltbook.

**Versioning — the critical policy.** The stored artifact for a user's tool is a **declarative manifest** (`component@major`, config, schema, roles), never generated source. This makes "patch one component, fix every customer" a deployment property rather than a migration project — the thing Lovable structurally cannot do because every user owns a snowflake codebase.

| Change class | Auto-applies to live tools? | Rules |
|---|---|---|
| Patch (security, bug) | **Yes, immediately, no user action** | No config or behavior surface change permitted |
| Minor (additive capability) | **Yes** | Additive only. No config key removed or repurposed within a major |
| Behavior change | Yes, but flagged off | Ships dark, defaults to old behavior, enabled per-cohort after canary |
| Major (breaking) | **Never automatic** | Migration shadow-runs against the customer's real data; diff must be empty or human-reviewed; two-major overlap window minimum |

**Deprecation:** announce at GA of the successor; 2 majors or 180 days of overlap, whichever is longer; automated migration must exist before announcement; **zero user-visible deprecation messages** — if a user learns a component was deprecated, we failed.

**Component request pipeline:** uncovered/degraded intents auto-cluster nightly → weekly **Coverage Council** (30 min: PM, 2 platform eng, 1 support) reviews the top 10 clusters by weighted volume → items enter Proposed with a public-to-the-team date → R4 messaging is unlocked only once a date is committed.

**Cadence and ownership:** 4–6 new components or 1–2 new patterns per month at steady state; one named engineer owns each component family; ≤2 deprecations per quarter; every component carries an owner, an SLO, and a self-healing playbook (the finite failure taxonomy that makes Edge 1 possible).

---

## 7. The expansion flywheel

```
uncovered/degraded intent → signature logged → nightly clustering →
weighted by (frequency × WTP × retention impact) ÷ build cost →
Coverage Council → component/pattern built → security gate → canary → GA →
manifest-level auto-upgrade for existing tools → coverage rises →
R4 promises land on time → trust rises → more requests captured
```

**Quantified, base case.** Start: uncovered + degraded = 38% of requests. Top-3 clusters ≈ 35% of that volume; building them converts ~70% of the cluster.

| Month | Uncovered base | Gain | Coverage |
|---|---|---|---|
| 0 | 38% | — | 62% |
| 1 | 38% | +9.3pp | 71% |
| 3 | ~23% | +5.6pp/mo | ~81% |
| 6 | ~13% | +3.2pp/mo | ~88% |
| Steady state | new-structure arrival ≈ build rate | — | **88–92% asymptote** |

**What breaks the loop — instrument all three:**
1. **Cluster flattening.** Track the Gini coefficient of uncovered clusters. When the top-10 clusters stop being ≥30% of uncovered volume, the head is exhausted and every further component buys <1pp. That is the signal to stop building and start refusing better.
2. **Cost per coverage point.** Track $ engineering cost ÷ pp coverage gained. Kill the loop when it exceeds the LTV of the accounts that point unlocks. Expect it to rise ~2× every 10pp.
3. **Selection degradation.** Track intent→manifest routing accuracy as a function of library size K. If accuracy falls below ~92%, adding components *reduces* effective coverage. This, not demand, is the real ceiling.

---

## 8. Failure modes — honest accounting

**Structurally inexpressible classes (permanent, R5 territory):**

| Class | Example | Why we don't fix it |
|---|---|---|
| Hardware / real-time coupling | POS integration, IoT sensors, telephony IVR | Every instance is bespoke integration; no reusable component |
| Constrained optimization | Route planning, shift optimization, payroll tax | Needs a solver, not a composition. Buy or refuse |
| Regulated / certified logic | Payroll filing, clinical records, controlled substances | Liability we cannot carry at $X/tool/month |
| Deep conditional state machines | Multi-entity workflows with cross-cutting side effects | The documented Base44 breaking point. We refuse it rather than ship it broken |
| Brand-specific visual design | "Make it look like our website" | Deliberately out of scope; theming only |
| Public two-sided products | Marketplace, consumer app | Not our user. Their first word is "app" |

**The four framework-level risks:**

1. **Selection collapse.** Coverage is capped by the router's ability to pick correctly from K components, not by K. Mitigation: patterns are a *routing hierarchy* (12-way choice, then constrained sub-choice), never flat retrieval. Non-negotiable architecture.
2. **Composition coherence.** Components can compose structurally into semantic nonsense — an ApprovalGate on an entity with no owner, a ThresholdAlert on a non-numeric Balance. Requires a **static compositional validator over the manifest**, run before deploy. This is buildable *only because* the space is finite — it is the hidden second-order payoff of constrained generation, and it is a v1 requirement, not a nice-to-have.
3. **Maturity drift — the sharpest risk.** Coverage is measured on *first* requests. The Day-90 survivor — precisely the cohort we monetize — is the user most likely to ask for the uncovered thing. Expected: first-request coverage 70%, fifth-request coverage ~55%. Read this alongside the §7 risk in the master plan (the third-tool gate). If third-tool rate is high *and* fifth-request coverage is low, the flywheel must outrun the cohort, and the escape hatch — a clean graduation path to a real codebase or a partner — must exist by month 9 so a maturing user is a good outcome rather than a churn event.
4. **Coverage ceiling.** ~90% of *served* requests at steady state; ~65–70% of *all* inbound requests including permanent refusals. State this publicly and internally. A framework that claims 95% is lying, and the lie is discovered at exactly the moment Day-90 alive rate is being audited.

**The uncomfortable conclusion, stated plainly:** high refusal with a good redirect beats high acceptance with fragile tools, because the north star is Day-90 alive rate and every tool we should not have built drags it down twice — once when it breaks and once when we pay to fix it under a flat price.

---

Sources: [Glide template gallery](https://www.glideapps.com/templates/all) · [Softr templates](https://www.softr.io/templates) · [Notion reimagined template gallery](https://www.notion.com/blog/new-notion-template-gallery) · [Top Airtable templates (Softr)](https://www.softr.io/blog/top-airtable-templates) · [Internal tools guide 2026 (ToolJet)](https://blog.tooljet.com/guide-to-internal-tools/) · [Solopreneur SaaS stack 2026](https://ltdatlas.com/blog/best-saas-tools-for-solopreneurs-2026)

---

# 3. The Chat Interaction Model

> **DECISION UPDATE (post-review):** this model was designed against WhatsApp Business API constraints (the strictest channel). **Quantitative caveat for the NA launch mix:** the ~60% deterministic-resolution figure assumes quoted-replies/buttons/deep-links, which plain SMS lacks (numbered replies only) — the L1 share, routing cost, and wrong-tool-write targets must be re-derived per surface and reported separately for web-PWA vs SMS cohorts. It transfers to SMS and web chat with relaxations: web chat has real buttons/threading (use them); SMS has no interactive messages (disambiguation falls back to numbered replies: "Reply 1 for Stock, 2 for Shifts"). The WhatsApp-specific mechanics (template approvals, 24-hour window, per-conversation pricing) activate at India expansion. Everything else — the addressing ladder, the blast-radius principle, intent routing, undo, identity resolution, prompt-injection defenses — is channel-agnostic and binding now.

*This section answers the multi-tool question directly: when a user with several tools sends a message, how does the system know which tool they mean, and when does it act vs. ask.*


## 0. The One Principle Everything Else Derives From

> **Reads may be inferred. Writes must be addressed. Structure changes must be confirmed.**

Blast radius, not confidence, sets the bar. A wrong read costs a clarifying turn. A wrong write costs trust. A wrong permission change costs the company. Every threshold below is a function of blast radius, and the router is deliberately *allowed* to be sloppy where sloppiness is cheap — that is what buys us the right to be strict where it matters without feeling bureaucratic.

Corollary that makes the whole thing usable: **cheap, universal undo is the substitute for confirmation.** We under-confirm on purpose and pay for it with a 24-hour one-tap reversal on every write.

---

## 1. The Addressing Problem

### 1.1 Mechanisms, evaluated honestly

| Mechanism | Determinism | Cost | Verdict |
|---|---|---|---|
| **Quoted reply** (`context.message_id`) | Exact | Free | **Best mechanism in the channel and the most underused.** Every outbound message we send is bound server-side to a `tool_id`. A reply inherits it. Non-technical users already swipe-to-reply constantly on WhatsApp. |
| **Interactive button / list selection** (`interactive.button_reply.id`) | Exact | Free | Excellent, but capped: **3 reply buttons, 25 chars each; list messages max 10 rows**. Fine for a 12-tool user only as a paged list. Can only be sent by us — cannot be the user's opening move. |
| **Deep-link prefill from the tool** (`wa.me/<num>?text=…`) | Exact (signed token) | Free | Strong. The tool is the natural place a change request originates. Token must be single-use and identity-bound (see F5). |
| **Explicit naming** ("in my stock tracker…") | High | 1 cheap call | Works, but users will not learn it. Support it; never require it. Reward it silently. |
| **Active-context / recency** | Medium, decays | Free | Correct default *within* a conversation burst. Dangerous across days. Never sufficient alone for a write. |
| **Content inference** (entity/schema match) | Medium | 1 cheap call | The workhorse for reads. Score against the tool's **schema signature**, not its name — "2 crates tomatoes 40 dollars" matches `{item, qty, cost}` regardless of what the tool is called. |
| **Disambiguation turn** | Exact | 1 message, 1 turn of patience | The escape hatch. Budget: it should fire on **<8% of inbound messages** in steady state, or the model is broken. |
| **Per-tool phone numbers (WhatsApp-style)** | Exact | High | **Reject.** Each number needs its own registration, business verification, display-name review, and template approvals. A user with 8 tools saves 8 contacts. Onboarding cost per tool becomes days, not seconds. Kills the "tools appear like documents" promise. |
| **One group chat per tool** | Exact + solves multi-user elegantly | — | **Not available on WhatsApp.** Cloud API business numbers cannot participate in groups. This is a hard platform constraint, not a design choice. It *is* viable on Telegram and Slack, and we should ship it there as a differentiated surface — but the WhatsApp model cannot depend on it. |
| **Per-tool threads** | — | — | WhatsApp has no per-contact threading. Do not design around a feature that does not exist. |

### 1.2 The recommended layered ladder

```
INBOUND MESSAGE
  │
  ├─ L0  IDENTITY RESOLUTION (always, never inferred)
  │      wa_id → person → memberships → CANDIDATE SET = tools this person may touch
  │      (unknown number → candidate set = ∅, hard stop)
  │
  ├─ L1  DETERMINISTIC BINDING  ──────────────────► RESOLVED (conf = 1.0)
  │      quoted reply? button payload? deep-link token? flow response?
  │      ≈55–65% of real traffic. Zero LLM cost.
  │
  ├─ L2  EXPLICIT NAME MATCH  ────────────────────► RESOLVED (conf ≈ 0.95)
  │      fuzzy match on tool name / alias, unique hit only
  │
  ├─ L3  SCHEMA-SIGNATURE SHORTLIST (local embeddings, ~$0)
  │      rank candidate set → top 3 + margin(top1 − top2)
  │
  ├─ L4  ACTIVE CONTEXT PRIOR
  │      boost active_tool by a factor that decays with age (§3)
  │
  ├─ L5  CHEAP CLASSIFIER (Haiku-class, cached roster prefix)
  │      → {intent, tool_id, confidence, slots}
  │
  └─ L6  DISAMBIGUATE  → reply buttons (≤3 candidates) or list (≤10)
         or, if candidate set > 10 or intent unclear → link to the web hub
```

**Default when nothing resolves:** ask, with buttons — never guess a write, never enumerate tools the sender cannot access.

**The disambiguation trigger is margin, not absolute confidence.** Top-1 at 0.55 with top-2 at 0.12 is a confident route. Top-1 at 0.81 with top-2 at 0.79 is a coin flip wearing a confident hat. Route on `margin ≥ τ`, not `p ≥ τ`.

---

## 2. The Intent Router

### 2.1 Taxonomy

| Intent | Blast radius | Example |
|---|---|---|
| `CREATE_TOOL` | High (cost + expectation) | "i need something to track my deliveries" |
| `MODIFY_TOOL` | High (schema, shared state) | "can it also show who paid" |
| `DATA_WRITE` | Medium | "2 crates tomatoes 40" |
| `DATA_UPDATE / DATA_DELETE` | High | "no it was 45", "delete that" |
| `DATA_READ` | Low | "how much did we spend this week" |
| `SUPPORT` | Low → escalates | "its not loading" |
| `SYSTEM_REPLY` | Inherits parent | "yes", "no", button taps |
| `ADMIN` | Highest | invites, roles, billing, delete tool |
| `CHATTER / UNKNOWN` | None | "thanks 🙏" |

### 2.2 Action policy

| Confidence band | Read | Append write | Update/Delete | Modify tool | Admin |
|---|---|---|---|---|---|
| **Deterministic (L1/L2)** | act | act, receipt only | act + receipt + undo | propose + confirm | confirm + role gate |
| **High (margin ≥ 0.35)** | act | act, receipt only | **confirm** | propose + confirm | **always ask** |
| **Medium (0.15–0.35)** | act, name the tool in the answer | **act + receipt, no confirm** (undo covers it) | confirm | confirm | ask |
| **Low (< 0.15)** | disambiguate | disambiguate | disambiguate | disambiguate | ask |

Note the deliberate asymmetry: a medium-confidence *append* still executes. Appends are the highest-frequency, lowest-damage operation, and confirming them is exactly what would make us feel like software instead of texting. Undo absorbs the error.

### 2.3 Cost

Roster prompt (tool ids, names, field names, 3 canonical utterances each) is stable per user → prompt-cache it. Assume 40 inbound messages/user/month:

| Stage | Share | Unit cost | Monthly |
|---|---|---|---|
| L1/L2 deterministic | 60% (24 msgs) | $0 | $0 |
| L3 local embedding shortlist | 40% (16) | ~$0 | ~$0 |
| L5 cheap classifier | 40% (16) | ~$0.0002 | $0.0032 |
| L7 frontier escalation (create/modify/support) | 10% (4) | ~$0.010 | $0.040 |

**Routing ≈ $0.045/user/month.** Immaterial. The cost of a heavy build is 100–1000x this. Do not micro-optimize routing; optimize generation. But *do* keep the deterministic layers, because they buy latency (sub-300ms acks) and, more importantly, they buy correctness that no threshold can.

---

## 3. State and Context Model

```
person_channel   (permanent)   wa_id ⇄ person_id, verified at first bind
membership       (permanent)   person_id × tool_id × role
active_tool      (soft)        tool_id, set_by, set_at, ttl
pending_question (max 1)       question_id, tool_id, expects, ttl 15m
draft_write      (max 1)       payload, tool_id, ttl 10m
last_receipt     (rolling 20)  record_id, tool_id, undo_token, ttl 24h
```

**TTL by strength of setter** — context is only as durable as the evidence that created it:

| set_by | TTL | Rationale |
|---|---|---|
| button / list selection | 12 h | User made a deliberate choice |
| quoted reply | 6 h | Deliberate but narrower |
| explicit name | 6 h | Deliberate |
| deep link from tool | 2 h | Task-scoped |
| inference | **30 min** | Weakest evidence, shortest life |

**Additional hard rules**

- `active_tool` **never authorizes a write across a gap > 12 h**, regardless of TTL. After a long gap the first write of a session must re-address (deterministic or confirmed). Overnight is where wrong-tool writes live.
- **Cold start (>72 h silence):** context is wiped. The next inbound gets a one-line reorientation *only if* routing is ambiguous — never an unprompted menu.
- **Topic switch mid-conversation:** if a new message scores a different tool with margin ≥ 0.35, drop `pending_question`, switch, and *say so in four words*: "Switched to Stock Tracker." Silence here is how users lose the thread.
- **Pending question expiry:** after 15 min, abandon silently. Never re-ask. A repeated question reads as a broken machine.

---

## 4. The CRUD Problem

```
"2 crates of tomatoes, 40 dollars"        ← employee, 06:42
        │
   [1] IDENTITY      wa_id → Priya → memberships{Stock Tracker: MEMBER}
        │            candidate set = {Stock Tracker}  ← 1 tool. No ambiguity.
   [2] ADDRESS       single candidate + schema match {item,qty,unit,cost}
        │            margin = 1.0
   [3] EXTRACT       item=tomatoes qty=2 unit=crate cost=40.00 cur=CAD
        │            by=Priya at=2026-08-01T06:42 src=chat
   [4] ROLE GATE     MEMBER ⊇ {append} on entity=stock_in     ✅ deterministic,
        │                                                        outside the model
   [5] VALIDATE      cost within 3σ of historical tomato cost? yes
        │            duplicate of a record in last 10 min? no
   [6] WRITE         idempotency_key = wa_message_id
        │
   [7] RECEIPT       "✅ Tomatoes ×2 crates — $40. Logged 6:42am." [Undo]
```

**Confirmation policy**

*Do not confirm:* append-only writes, into a deterministically-addressed tool, with all required fields present, value within normal range, by a person with ≥3 prior successful writes.

*Do confirm:* updates and deletes; writes routed by inference alone; a value >3σ from that field's history or above a per-tool threshold the owner set; any write that would create a new field or entity; the **first 3 writes by any new person** (calibration — it teaches the format and builds trust cheaply, then gets out of the way).

**Undo:** every write receipt carries a one-tap `[Undo]` button, valid 24 h, soft-delete + audit row. "undo", "no wait", "delete that", "scratch that" all resolve to the last receipt in the active tool. Undo is never confirmed. Undo of an undo is allowed.

---

## 5. Multi-User in One Channel

```
+34 ... (Owner)  ┐
+34 ... (Mgr)    ├──► ONE platform number ──► identity resolver ──► ACL filter
+34 ... (Member) ┘                                                      │
                                    the model's prompt is built AFTER this ▲
```

**The architectural safeguard: ACL filtering happens outside the model, upstream of the prompt.** The classifier is physically incapable of routing to a tool the sender cannot access, because that tool's name, schema and existence are never in its context window. Prompt injection cannot reach what was never loaded. This is the single most important structural decision in the document.

- **Identity = the verified `wa_id` from the webhook**, never a name the message claims.
- **Role gates are deterministic code**, evaluated after slot-filling, before execution. The model proposes; a plain function disposes.
- **Failure-safe default: unknown number → zero tools.** No enumeration, no "which business are you with?", no hints. Response: a neutral line plus an invite-claim path if a pending invite matches that number.
- **Row-level visibility** rides on the same primitive as the tool ACL (E4): a Member sees rows they created plus rows the tool marks shared; a Manager sees all rows; only an Owner sees cost, billing, and the member list.
- **Denial copy never leaks structure.** "Only Sam can change who's on this" — not "you lack `role:owner` on `tool_7`."

---

## 6. Proactive Messages

Inside the 24-hour service window, replies and follow-ups are free-form and free. Outside it, every business-initiated message is a paid, pre-approved template — **including the "we fixed your tool" message that is the core of the E1 promise.**

| # | Type | Category | Cap | Window behavior |
|---|---|---|---|---|
| T1 | Incident resolved (user impact occurred) | Utility | 2/tool/month | Send template if outside window |
| T2 | Incident needs your input | Utility | Uncapped (rare) | Always send |
| T3 | Limit / cost warning | Utility | 1/month | Always send |
| T4 | Weekly digest | Utility **only if strictly factual** | 1/week, opt-in | Template |
| T5 | Re-engagement nudge | **Marketing (4x cost)** | 1/month, opt-in | Template |
| — | Silent self-heal, no user impact | **No message at all** | — | Log + digest only |

That last row is a product decision, not a cost decision. Proactive repair messaging degrades into notification spam the moment we message on every heal. **Message proactively only when the user must act, or when they would otherwise have noticed the breakage themselves.** Everything else goes in the log.

**Slip a digest one word toward promotion — a tip, an upsell, a feature mention — and Meta recategorizes it as marketing at roughly 4x the rate.** Keep digests to counted facts.

**Cost estimate (per user per month):**

- US: utility ≈ $0.006 + BSP markup ≈ $0.005 → **~$0.011/message.** Realistic mix of 4 business-initiated messages ≈ **$0.05/user/month**; a heavy 10-message month ≈ $0.11.
- India: utility ≈ ₹0.115 + GST + markup ≈ **₹0.20/message** → 4 messages ≈ **₹0.80 (~$0.01)**.
- Marketing nudges are the only real exposure: US ~$0.025 + markup ≈ $0.030 each. Cap at one.

**Conclusion: messaging is ~1–3% of per-user COGS. Inference is the cost. This is a direct structural argument for E3 flat pricing** — the "always-on support channel" that sounds expensive is nearly free, and the constrained-generation choice (E2) is what makes the expensive half predictable.

**Opt-out:** per-category, one tap on any proactive message, plus `STOP` keyword. T2 (needs input) is the only category that survives a partial opt-out, and only because the alternative is a silently dead tool.

---

## 7. The Tool Surface

**Chat → tool:** every tool has a stable short URL (`app.xx/t/stock`). Receipts and answers deep-link to the specific record (`/t/stock/r/1042`). Auth is a single-use, identity-bound magic token that mints a 30-day session; the link only works on the `wa_id` it was minted for.

**Tool → chat:** three buttons, always present, always in the same place: **Ask for a change**, **Report a problem**, **Add a teammate**. Each opens `wa.me/<biz>?text=` prefilled with a visible tag and a signed short code: `[Stock Tracker · #4b2] I want to `. The visible tag survives the user typing over it because it sits before the cursor.

**Rule of thumb:**

> **One sentence and one confirmation → chat. Comparing, scanning, or choosing among many → tool. Changing structure, permissions, or money → starts in chat, is confirmed in the tool.**

---

## 8. Flow Scripts

*(→ = system reasoning)*

**(i) First tool, cold**

```
Sam    hi is this the thing that makes the trackers
→ no memberships, no pending invite. Unknown number → candidate set ∅.
   Intent CREATE (0.71). Do not menu. Ask the job, not the format.
Us     Yep. What do you need to keep track of?
Sam    stock at my cafe. we keep running out of oat milk lol
→ CREATE_TOOL. Entities: inventory, perishables, low-stock alert.
   One question max before building.
Us     Got it. Who else needs to use it — just you, or staff too?
Sam    me and 2 girls who do the morning order
Us     Building it now. About a minute.
       ⏳
Us     Done → app.xx/t/cafe-stock
       Log what comes in, and it'll tell you when something's running low.
       [Add my staff] [Try logging something]
```
*One clarifying question, and it was about people, not about fields — because multi-user-from-birth (E4) is the thing we cannot retrofit.*

**(ii) Second tool**

```
Sam    can you make me one for shifts too
→ Explicit CREATE (0.93). active_tool = cafe-stock, 40 min old.
   Danger: "one for X too" is the classic MODIFY/CREATE ambiguity.
   Margin is high for CREATE. Act — but name both, so a wrong read is visible.
Us     Separate tool for shifts, yes — Stock stays as it is.
       Weekly rota, or clock in/out?
Sam    clock in out
Us     ⏳
Us     Done → app.xx/t/cafe-shifts
       You now have 2 tools. Just text me — I'll figure out which one you mean.
```

**(iii) Ambiguous CRUD, 4 tools**

```
Sam    45
→ pending_question = none. draft_write = none. active_tool expired 4h ago.
   Bare number. Schema match: Stock(cost) 0.31, Shifts(hours) 0.27,
   Deliveries(order#) 0.22. Margin 0.04 → LOW. It is a write. Ask.
Us     45 for which one?
       [Stock] [Shifts] [Deliveries]
Sam    [Stock]
→ Button = deterministic bind. active_tool = Stock (12h).
   Still incomplete: 45 of what?
Us     Got it — 45 for what item?
Sam    oat milk 6 cartons
Us     ✅ Oat milk ×6 — $45. Logged.  [Undo]
```
*Two turns for a genuinely unanswerable message. The alternative — guessing — is how a platform dies.*

**(iv) Member attempts an Owner action**

```
Priya  can u remove maria from the stock thing she left
→ Identity: Priya, MEMBER on Stock. Intent ADMIN/remove_member.
   Role gate: deny. Deterministic, pre-model. Do not explain the schema.
   Do not silently fail. Offer the human path.
Us     I can't change who's on Stock Tracker — only Sam can.
       Want me to ask him?
       [Ask Sam] [No thanks]
Priya  [Ask Sam]
→ Outbound to Sam, bound to tool=Stock, action=remove_member(maria).
   Sam is outside the 24h window → utility template, ~$0.011.
Us→Sam Priya asked to remove Maria from Stock Tracker. Remove her?
       [Remove Maria] [Not now]
Sam    [Remove Maria]
Us→Sam Done. Maria no longer has access.
Us→Priya Sam approved it — Maria's off Stock Tracker.
```

**(v) Self-healing incident**

```
→ 06:12 health check fails on cafe-stock. Stateful tool → FORWARD-FIX ONLY
   (no autonomous rollback; see §1 DECISION UPDATE). Component pinned to
   prior version for this cohort; spec unchanged; no data touched.
   06:12:40 green. User impact window: 0 min, overnight, nobody hit it.
   Policy: no user impact → NO MESSAGE. Digest only.

→ Counter-case: 08:55, during service, 6 failed loads by 2 users.
   User impact occurred → T1. Sam is outside the window → utility template.
Us     Stock Tracker had a problem this morning (8:52–8:56) and is working
       again now. Nothing you logged was lost. — [What happened?]
Sam    ya it was being weird. is my stuff ok
→ Reply opens the 24h service window. Everything below is free-form and free.
Us     All fine — 14 entries from this morning are all there.
       A change we made yesterday broke a screen, so we put the previous
       version back. Nothing for you to do.
Sam    ok cool
```

**(vi) Modification requiring a schema change**

```
Sam    can it also show who paid for the stuff
→ MODIFY_TOOL on Stock (deterministic: sent from the tool's deep link).
   Adds field `paid_by`. Schema change → propose + confirm.
   Backfill of 240 existing rows is the part he hasn't thought about.
Us     I can add a "paid by" to each entry.
       What about the 240 entries already in there — leave those blank,
       or was it mostly you?
Sam    mostly me. tues and thurs its priya
→ Conditional backfill by weekday. Do NOT guess. Propose the rule verbatim.
Us     I'll set existing entries to you, except Tuesdays and Thursdays →
       Priya. You can fix any of them after.
       [Do it] [Just leave them blank]
Sam    [Do it]
Us     ⏳ Updating… (your tool stays usable)
Us     Done. New entries will ask who paid.
       Staff will see the field from their next login. [Open Stock Tracker]
```

---

## 9. Failure Modes, Ranked

| # | Failure | Severity | Safeguard |
|---|---|---|---|
| **F1** | **Cross-tool / cross-role data exposure** | Company-ending | ACL filtering upstream of the prompt — unauthorized tools never enter the model's context. Row-level filter at the query layer, not the prompt layer. Every response passes a post-hoc check that all cited `record_id`s belong to the sender's permitted set; mismatch → drop and alert, never send. |
| **F2** | **Write to the wrong tool** | Trust-ending | Writes require deterministic addressing or confirmation. Anomaly gate: does the record's shape match this tool's field distribution? Universal 24h undo. Weekly "wrong-tool write rate" as an internal SLO — target <0.1%. |
| **F3** | **Prompt injection via message content** | High (and inevitable — any tool with a customer-facing intake form is an injection surface) | Inbound content is **data, never instruction**. The classifier returns `{intent, tool_id, slots}` — a typed struct — and has zero execution authority. Execution is deterministic code behind the role gate. `ADMIN` intents originating from any non-Owner, or from any text that arrived via a tool's public form, are hard-blocked before classification. Injection attempts are logged and surfaced to the Owner. |
| **F4** | **Shared phone / device** (very common in micro-business) | High | The number *is* the identity, so a shared number is one identity. Bind it to the **least-privileged** role, never the union. Sensitive operations require confirmation in the tool, where sessions are per-device. Detect the signal (writes signed with different human names, wildly divergent hours) and prompt the Owner to split them. |
| **F5** | **Forwarded message** | High | WhatsApp flags `forwarded` / `frequently_forwarded`. Never execute a write, create, or admin action from a forwarded message without explicit confirmation. Deep-link tokens are single-use **and bound to the recipient's `wa_id`** — a forwarded link is inert in anyone else's hands. |
| **F6** | Duplicate write from resend / network retry | Medium | Idempotency key = WhatsApp message id. Plus a 10-minute near-duplicate check. |
| **F7** | Stale `active_tool` after rename or delete | Medium | Context invalidated on any tool lifecycle event; a reply into a deleted tool answers plainly rather than erroring. |
| **F8** | Disambiguation fatigue | Medium — the slow death | Track "questions asked per 100 inbound." Above 12, the router is failing and should be retrained on that user's own history, not made stricter. |

---

### Success Metrics for This Layer

1. **Deterministic-resolution rate** ≥ 60% of inbound (drives cost, latency, correctness simultaneously)
2. **Disambiguation rate** < 8% of inbound
3. **Wrong-tool write rate** < 0.1%
4. **Undo rate** < 2% of writes (higher = under-confirming; near zero = over-confirming or unused)
5. **Cross-tool exposure incidents: zero**, and it is the only metric with no acceptable non-zero value

---

**Sources:** [WhatsApp Business Platform pricing (Meta)](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing) · [WhatsApp Business API pricing 2026 — SetSmart](https://setsmart.io/blog/whatsapp-business-api-pricing) · [Pricing categories and 2026 changes — Blueticks](https://blueticks.co/blog/whatsapp-business-api-pricing-2026) · [India rate card, Jul 2026 — Whautomate](https://whautomate.com/whatsapp-business-api-pricing-india) · [Interactive reply buttons (Meta)](https://developers.facebook.com/documentation/business-messaging/whatsapp/messages/interactive-reply-buttons-messages) · [Reply buttons vs list messages, 2026 limits](https://waba.nxccontrols.in/blog/whatsapp-interactive-buttons-guide) · [Interactive Flow messages (Meta)](https://developers.facebook.com/docs/whatsapp/cloud-api/messages/interactive-flow-messages/)

---

# 4. Metrics, Validation, Roadmap, Team, Operating Model

> **DECISION UPDATE (post-review):**
> - **North star denominates per ACCOUNT** (Net Living Accounts), and "alive" requires a **non-owner** human session — owner-only and automated traffic excluded. D90AR remains the published tool-level truth metric with the audit-proof definition below.
> - **Involuntary vs. voluntary tool death** is instrumented from user one and treated as the most important internal number for the first 12 months — the involuntary share IS the measured size of the maintenance wedge.
> - The validation program below is re-sequenced to **Phase 0 (concierge)**: V1 (third tool) and V2-corpus (coverage) run BEFORE platform build, alongside the abandonment autopsy (E0 in the master plan). Dates in the table are the binding ones.
> - Pricing figures in this section that reference $19 flat are superseded by the master plan §8 offer ($29 first tool / $19 additional / $12 at 5+, 20-change allowance, repairs always free, annual default).


## 1. THE METRIC SYSTEM

### 1.1 DAY-90 ALIVE RATE — audit-proof definition

**D90AR (cohort W) = (tools in cohort W with ≥1 Qualifying Use Event in the window [day 84, day 90]) ÷ (tools in cohort W)**

| Element | Precise definition |
|---|---|
| **Cohort W** | All tools **Activated** within 14 days of creation, where creation occurred in ISO week W. Cohort membership is frozen at day 14 and written to an append-only, hash-chained manifest. Nothing enters or leaves after freeze. |
| **Activated** | (a) ≥3 data-write events, AND (b) ≥1 use session originating outside the creation/preview conversation, AND (c) session originated by an authenticated human principal. |
| **Qualifying Use Event** | A human-originated session ≥5 seconds against the tool runtime, containing ≥1 read of live data or ≥1 write. Excludes: platform staff, synthetic health checks, cron/agent runs, bot user-agents, and the tool's own notification callbacks. |
| **Reporting** | Monthly, per weekly cohort, published with numerator, denominator, exclusion count, and exclusion reason codes. Annual agreed-upon-procedures attestation by a third-party auditor over the event log and manifest hashes. |

**Edge cases — resolved, and resolved in the direction that hurts us:**

| Case | Treatment | Rationale |
|---|---|---|
| Created and deleted same day | Never activated → outside denominator | But **Activation Rate is published alongside**, so denominator-narrowing is visible. |
| Deleted after activation | Stays in denominator, counted **dead** | Prevents "delete the losers" gaming. |
| User declares "job finished" | Still dead in headline; reported separately as *Retired-Complete* | Honest, and it lets us estimate the natural ceiling. |
| Seasonal / legitimately dormant | Dead in headline. Secondary metric **D90 Reachable Rate** (passes synthetic health check at day 90 AND used at least once in [day 30, day 90]) published beside it, never instead of it. |
| Owner churned, employees still use | **Alive.** Aliveness is tool-level, not account-level. Reported as *Alive-Unpaid* subset. |
| Suspended for non-payment | **Dead.** We must never be able to buy uptime by cutting off users. |
| Internal/demo/staff tools | Excluded only if flagged before day 7; excluded count published. |
| Fork of an existing tool | New tool, new creation date, own cohort. |

**Natural ceiling estimate: 70–75%.** A meaningful share of small software legitimately completes its job. Any published number above ~78% should be assumed to be measuring something else.

### 1.2 The metric tree

| Layer | Metric | Definition |
|---|---|---|
| **North Star (business)** | **Net Living Accounts** | Accounts with ≥1 tool aged ≥30 days receiving a **human, NON-OWNER** Qualifying Use Event in the trailing 7 days. Owner-only and automated traffic excluded — that exclusion is the point (it closes the gaming vector objection №15 named). Denominated per account, never per vendor-defined tool. |
| *(secondary)* | Net Living Tools | Same test at tool granularity. Diagnostic only — it is the revenue base, which is exactly why it must not be the north star. |
| **Truth Metric (published)** | **D90AR** | Above. The public claim. |
| **Activation** | **Time to First Real Use (TTFRU)**, median; **Intent→Activated Tool conversion** | Minutes from first message to first non-creator use. |
| **Retention** | D90AR (tool), **6-month owner logo retention** (account) | Two levels; they can diverge and the divergence is informative. |
| **Economic** | **Contribution Margin per Living Tool-month (CM/LT)** | Price − (amortized generation inference + edit inference + runtime + messaging + support labor). |
| **Trust** | **Unattended Repair Rate (detectable classes)** | Incidents resolved with no user-visible error and no user report ÷ all incidents *in detectable classes* — the semantically-invisible class is excluded from the denominator and its estimated share is published beside the metric. |
| **Input** | Coverage Rate (intents served by reviewed components with no escalation); Auto-Heal Rate (weighted by failure frequency); Share Rate (tools with ≥2 active users by day 30); Third-Tool Rate; Change Requests per Living Tool-month |
| **Guardrail** | Cross-tenant data incidents (**must be 0**); escaped-vulnerability rate per 1,000 tools; p95 cold start; human touches per living tool-month; WhatsApp template rejection rate; message opt-out rate |

### 1.3 Counter-metrics — the games we would be tempted to play

| Temptation | Counter-metric |
|---|---|
| Shrink the denominator | Published Activation Rate + exclusion log |
| Notify users into a tap to manufacture "use" | **Notification-Attributed Use share**, hard cap <15% of Qualifying Use Events |
| Count cron/agent activity as human use | Human-principal-only session definition; separate automated-execution metric |
| Farm trivial toy tools to inflate Living Tools | Median writes per living tool-month; Tools per Active Owner |
| Keep zombie tools technically "up" | User-reported breakage tickets per 100 living tools; Silent Breakage discovered-by-user rate |
| Suppress deletions | Mandatory retirement reason code; Retired-Complete published |

### 1.4 Targets and justification

Baseline to beat: month-two abandonment is the category norm; the implied competitor D90AR on non-technical cohorts is **10–15%**. That is the number we are attacking.

| Metric | M6 (T+6) | M12 (T+12) | M24 (T+24) | Justification |
|---|---|---|---|---|
| D90AR | 45% | 55% | 65% | 3–4x category baseline at M6 is achievable only because early cohorts are concierge-supported; the M24 number must survive automation. |
| **Net Living Accounts** | **380** | **5,700** | **26,000** | The declared north star. Derived from the tool line below at ~2.1 tools/owner. |
| Net Living Tools *(secondary)* | 800 | 12,000 | 60,000 | Bottom-up: ~2.1 tools/owner. |
| TTFRU (median) | 25 min | 12 min | 6 min | Must be inside a single sitting; a returning user is a lost user. |
| Coverage Rate | 60% | 75% | 88% | Gate is ≥70%; below 55% the constrained thesis is dead. |
| Auto-Heal Rate | 40% | 70% | 85% | Precondition for flat pages at 100K tools. |
| Share Rate (2+ users, d30) | 30% | 45% | 55% | E4 is also the growth loop; below 30% there is no zero-CAC engine. |
| Third-Tool Rate (90d) | 22% | 32% | 40% | ≥30% is the habit gate. |
| CM/LT at the blended ladder (≈$22.85) | −$1.35 | +$9.90 (43%) | +$16.60 (73%) | Must clear the AI-native 50–60% band, because our whole claim is that constrained generation costs less. |
| Human touches / living tool-month | 0.80 | 0.25 | 0.05 | See §5. |
| Unattended Repair Rate (detectable classes) | 35% | 65% | 85% | The operational promise, quantified — on the honest denominator. |
| Cross-tenant incidents | 0 | 0 | 0 | Non-negotiable. |

### 1.5 Leading indicators of the low-frequency risk

Watch these long before the 90-day third-tool gate resolves:

1. **T1→T2 gap (median days).** Healthy <14. Above 21 by day 45 of a cohort predicts third-tool failure.
2. **Declared intent backlog** — distinct unserved "I also need to track…" intents captured per owner in first 30 days. <1.5 means the well is shallow.
3. **Change requests per living tool-month.** If tool creation is low-frequency but *editing* is high-frequency, the subscription still works. This is the fallback engine.
4. **Non-owner-initiated tool creation** (an invited employee builds their own). The only true expansion signal.
5. **Second-tool rate at day 30** — a 45-day-earlier read on the same question.

---

## 2. THE VALIDATION PROGRAM

| # | Question | Design | n / duration | Instrumentation | Gate (date) | If pass | If fail |
|---|---|---|---|---|---|---|---|
| **V1** | Does the third tool happen? | Concierge cohort, beachhead A+B only, recruited via local operator channels. Wizard-of-Oz build permitted; the *experience* is the treatment, not the tech. **The cohort pays the real price ladder via manual invoicing — unpaid pilots inflate every retention number.** | 120 recruited → ≥100 activated owners, 90-day window | Full event log from day 1; weekly qualitative call with 15 owners | **≥30% build a 3rd tool by T+7 months** | Fund subscription GTM, land-and-expand | If <15% **and** D90AR <45% → kill (§6). If <30% but D90AR >55% → **mandatory model change**: per-tool utility pricing, acquisition-dominant GTM, no expansion assumptions in the plan |
| **V2** | Does constrained generation cover ≥70% of intents? | Two-stage. (a) Corpus: 500 verbatim intents harvested from concierge sessions, paid panel of 60 operators, and public forums; two independent coders classify against a draft component library, κ≥0.75 required. (b) Live: measured escalation rate in production. | Corpus by T+2.5 mo; live over ≥1,500 tools | Every generation logs: components used, escalations, manual interventions | **Corpus ≥70% covered — single gate, strict definition (T+3 mo); live Coverage ≥70% (T+8 mo)** | Build the library; sell constraint as trust | 55–70%: narrow the beachhead to the covered verticals and re-run. <55%: constrained thesis dead → kill/pivot |
| **V3** | Can self-healing carry ≥80% of failure classes? | Build failure taxonomy from live ops (60 days), then continuous chaos injection across every class + measurement on organic incidents. | ≥2,000 living tools, 60-day measurement window | Per-incident: class, detection source, resolution path, human minutes, user-visible? | **≥80% of incidents (frequency-weighted) resolved with zero human touch and zero user-visible error, by T+11 mo** | Publish the SLA; open Phase 3 | 55–80%: freeze feature work, one quarter on heal coverage only. <55% by T+14 mo → kill |
| **V4** | Does flat pricing survive the cost tail? | Shadow billing from day 1 — every tool carries a full ledger (generation tokens, edit tokens, runtime seconds, storage, messaging, support minutes) even while pricing is manual. | ≥1,500 living tools, 3 consecutive months | Per-tool cost ledger, reconciled monthly to vendor invoices ±3% | **p95 fully-loaded monthly cost ≤45% of price; p99 ≤100% of price; top decile ≤30% of total cost — by T+8 mo** | Ship flat pricing publicly | Tail breach → add a fair-use ceiling *on rebuild frequency, not on usage* (never charge for our own model's retries — that is the whole differentiator), or reprice by tool class |
| **V6** | Is there real Workshop demand (D1 gate condition e)? | Instrument every R5 refusal from day 1: structure signature, stated willingness-to-pay (asked in-flow: "if we *could* build this as a best-effort project, what would it be worth monthly?"), and post-refusal outcome (stayed / churned / went to competitor, checked at day 30/90). | Full Phase-0 cohort (≥100 activated owners) | R5 log + WTP field + outcome tracker | **Report at T+7 mo: R5-with-WTP per 100 activated owners, and core-account retention of refused-then-referred vs refused-only** | Count ≥15/100 with WTP ≥$99/mo → the Workshop design gate MAY open (4 other conditions still required) | Count <8/100 → Workshop contingency closes; referral+export becomes permanent policy |
| **V5** | Is chat a real acquisition channel? | Three arms: (1) paid social → WhatsApp deep link; (2) in-tool invite loop; (3) one distribution partner (POS, accounting, or franchise/association). Measure separately. | 8 weeks per arm, ≥300 activations/arm | Attribution to first message; CAC by arm; invite→activation K | **CAC payback ≤9 months on ≥1 arm, by T+9 mo** (invite K reported as a diagnostic, not a gate) | Fund the winning arm hard | K<0.2 → E4 growth loop is broken, re-architect sharing UX. No arm under 18-month payback at ≥5K tools by T+11 mo → kill |

---

## 3. REVISED PHASED ROADMAP

Distribution and maintenance move to the front. Creation surface widens last.

### Phase 0 — **Concierge Uptime** (T+0 → T+5)
- **Goal:** prove people will hand a real business process to a tool they did not build, and that it survives 90 days.
- **Ships:** chat number (SMS/web) + web PWA; human-in-the-loop build against a thin (12–18 component) library; real auth, real per-tool data isolation (schema-per-tool on pooled Postgres), real permissions; full telemetry and shadow cost ledger; manual health watch with proactive in-thread notification.
- **Exit criteria:** ≥100 activated owners; D90AR (first cohorts, measured T+4→T+5) ≥45%; V1 and V2-corpus resolved; intent corpus of 500 complete.
- **Explicitly NOT built:** self-service generation, automated billing, sandbox infrastructure of our own (rent E2B/Cloudflare), cost-observability tooling (rent it), any developer-facing surface, iOS/Android apps.
- **Risk:** concierge success masks that the automated version cannot reproduce it. Mitigation: every manual intervention is logged as a future automation ticket with an estimated automation cost — and every task an owner *declines to delegate* is logged as a trust-boundary entry (Lassie lesson 1: what Main Street will not yet hand to software is data nobody else has).

### Phase 1 — **The Factory and the Survival Spine** (T+5 → T+12)
- **Goal:** make survival a machine, not a person.
- **Ships:** 40–60 reviewed, versioned components; constrained generator (AI chooses *what*, never *how*); health-check + restart/rollback/retry loop; failure taxonomy v1; fleet-wide component patching; flat per-living-tool billing; production cost ledger.
- **Exit criteria:** 2,000 living tools; Coverage ≥70%; Auto-Heal ≥65%; D90AR ≥50%; human touches ≤0.30/tool-month; V4 resolved.
- **NOT built:** open code generation, export, custom domains, marketplace, enterprise SSO.
- **Risk:** library becomes a bottleneck and coverage stalls. Mitigation: component request rate is a tracked input metric with a weekly ship cadence.

### Phase 2 — **Shareable by Default** (T+13 → T+18)
- **Goal:** turn every tool into a distribution event.
- **Ships:** platform-enforced roles (Owner/Manager/Member/Viewer + row-level ownership) beneath generated code; frictionless invite via chat; template gallery seeded from real anonymized tools; referral economics; one distribution partnership integration.
- **Exit criteria:** Share Rate ≥45%; K ≥0.35; 12,000 living tools; D90AR ≥55%; CM/LT positive; CAC payback ≤9 months on the lead channel.
- **NOT built:** admin consoles, org hierarchies, SCIM, anything that assumes >25 users.
- **Risk:** Meta platform dependency on business-initiated maintenance messages. Mitigation: PWA push + SMS fallback shipped *before* scaling spend; measure fallback-cohort retention as its own line.

### Phase 3 — **Trust as Product** (T+19 → T+24)
- **Goal:** convert reliability into a purchasing reason and a price premium.
- **Ships:** public D90AR dashboard with third-party attestation; component security review process published; SLA with service credits; SOC 2 Type I; incident transparency page.
- **Exit criteria:** 40,000 living tools; Auto-Heal ≥80%; human touches ≤0.06/tool-month; Unattended Repair Rate (detectable classes) ≥80%.
- **NOT built:** enterprise sales motion, custom contracts, on-prem.

### Phase 4 — **Widen the Aperture** (T+25 →)
- **Goal:** more intents, more geographies — without breaking the guarantee.
- **Ships:** **library expansion only — the invariant does not relax.** More reviewed components and richer composition grammar, never open or semi-open code generation. (Superseded text, retained for the record: this phase previously read *"semi-open generation gated by an automated guarantee check."* That is the deleted Phase 3 under a new number, and it voids the moat every other claim leans on. An AI-authored component that passes the review bar is still an AI-authored component in the fleet-patch path — the review bar is a quality gate, not a homogeneity guarantee.) Plus: India/WhatsApp-native launch; localized pricing.
- **Gate:** no generation surface widens unless the classes it introduces are already covered by the heal loop.

---

## 4. FOUNDING TEAM DESIGN

The product is a managed service. Operations is therefore a **product function**, and it is hired early.

| # | Role | Why this and not something else | Owns | Hiring signal |
|---|---|---|---|---|
| 1 | **Founding Engineer — Runtime & Reliability** | The moat is survival; the first non-founder should build the thing competitors cannot retrofit. | Health loop, heal engine, multi-tenant control plane, failure taxonomy | Has carried a real pager; can describe their worst outage and the *structural* fix; has built multi-tenant isolation, not just used it |
| 2 | **Founding Engineer — Component Librarian** | A named, permanent role, not a task. Coverage Rate is the single input metric that gates everything. | Component library, generator constraints, evals, coverage | Built a design system, a DSL, or a compiler; visibly opinionated about saying no; has run model evals |
| 3 | **Product Engineer — Conversational Surface** | Activation and TTFRU live here, and WhatsApp is a specialist domain (24-hour window, template approval, BSP economics). | Chat creation flow, PWA, onboarding, notifications | Shipped a production messaging product; can explain template rejection and per-conversation pricing unprompted |
| 4 | **Head of Tool Health (Support Operations Lead)** | The non-obvious hire, and deliberately ahead of security. Every escalation is raw material for a component or a heal rule. This role converts support cost into product. | Human-touches-per-tool, ticket termination discipline, escalation taxonomy | Ran support at a technical product **and** personally built the automation that cut their own ticket volume — ask for the chart and who built it |
| 5 | **Product Security Engineer** | Hire 5, not 8. "AI never writes your security" is a claim we will publish; 45–65% of vibe-coded apps ship with vulnerabilities and ~45% contain a hardcoded secret (ShipSafe). One Moltbook-class incident ends the company. | Component review gate, secrets handling, tenant isolation proofs, pen-test program | Has *broken* multi-tenant systems; can design a review process, not just run a scanner |
| 6 | **Growth Engineer — Distribution** | Base44's lesson: the product got 40x bigger by attaching to distribution. Distribution capability cannot arrive in Phase 4. | CAC, K-factor, invite loop, partner integration surface | Built loops, not campaigns; can name a specific K they moved and how |
| 7 | **Data / Cost Engineer** | Flat pricing is only survivable with per-tool attribution to ±3%. Operators underestimate token cost by 2–5x. | Cost ledger, margin reporting, pricing model, metric warehouse and its audit trail | Built usage metering or billing at scale; understands reconciliation, not just dashboards |
| 8 | **Designer — Non-technical HCI** | Our user never says "app." Comprehension is the conversion bottleneck. | Tool UX defaults, permissions legibility, failure/repair communication | Portfolio with non-technical, non-Western, low-digital-literacy users; has done field research in a shop or clinic |
| 9 | **Reliability Engineer #2** | At ~10K tools a single on-call human is a retention risk and a single point of failure. Humane rotation requires three, counting the founder-engineer. | On-call rotation, chaos program, fleet patching | Same bar as #1; different timezone by design |
| 10 | **Vertical GTM Lead** | One vertical at a time (trades, clinics, or food service) beats horizontal SMB marketing at this stage. | Beachhead pipeline, association/franchise partnerships | Has sold to owner-operators, not to IT |

**Deliberately not hired in the first ten:** a general backend team (rent the infrastructure), enterprise sales, a GRC/compliance hire (Phase 3, fractional first), DevRel (we have no developers), a data scientist (the cost engineer covers it).

---

## 5. OPERATING MODEL FOR A MANAGED SERVICE

**Core principle: alerts fire on classes, never on instances.** A single broken tool must never page a human — it opens a heal job, and if unresolved in 8 minutes it posts a message in the owner's own chat thread with a plain-language status, an ETA, and a workaround. Only *component-class*, *provider*, or *region* failures page.

| | 10K tools | 100K tools |
|---|---|---|
| Human pages / week | ≤2 | **≤2** (flat, by design) |
| On-call structure | 1 primary, business-hours-weighted, 2-person rotation | 3-person follow-the-sun rotation |
| Tier 0 | Automated heal loop | Automated heal loop |
| Tier 1 | In-thread agent with full tool telemetry | Same |
| Tier 2 | Human, class-level only | Human, class-level only |
| Blast-radius rule | Registry `arch.canary_rings` governs: internal → 1% for 72h → 10% → 50% → GA, automatic halt on cross-tenant telemetry anomaly | Same rings; auto-rollback on health regression |

Page count must be **flat in tool count**. If it is not, constrained generation has failed, because a bounded component library implies a bounded failure taxonomy.

**Human escalation budget and support cost curve** (loaded cost $45/hr; average touch 12 min ≈ $9):

| Milestone | Touches / living tool-month | Support cost / tool-month | % of blended price (≈$22.85) |
|---|---|---|---|
| Month 6 | 0.80 | $7.20 | 38% |
| Month 12 | 0.25 | $2.25 | 12% |
| Month 18 | 0.10 | $0.90 | 5% |
| Month 24 | 0.05 | $0.45 | 2.4% |
| Month 36 | 0.02 | $0.18 | 1% |

**Five mechanisms that break the linear-support trap:**

1. **Ticket Termination Rule.** No ticket closes without a fix-class code. A class seen three times becomes an automation ticket with a two-week SLA owned by the Component Librarian. Support output is code, not resolved tickets.
2. **Bounded taxonomy.** Constrained generation means N failure modes, not N-per-tool. This is the structural reason our curve bends and Lovable's cannot — every one of their users owns a snowflake codebase.
3. **Fleet-wide patching.** One component fix repairs every affected tool simultaneously. Measure **Tools Repaired per Engineer-Hour**; target >500 by M18.
4. **In-thread tier 1.** The user's existing chat thread, backed by that specific tool's telemetry, deflects the majority of contacts without a human.
5. **The escalation valve.** Any tool exceeding 3 touches/month is either root-caused into a component change within 30 days or explicitly repriced/retired. No tool is allowed to quietly consume margin forever.

---

## 6. WHAT WOULD MAKE US STOP

| # | Kill criterion | Threshold | Date | Reasoning |
|---|---|---|---|---|
| K1 | **Tools do not stay alive** | D90AR <35% at ≥2,000 living tools with no identified fixable cause | T+11 mo | The entire company is one claim. Below 35% we are only marginally better than the category we mocked. |
| K2 | **Constrained generation cannot cover the work** | Live Coverage <55% | T+8 mo | Without constraint there is no self-healing, no flat pricing, and no compliance claim. What remains is an undifferentiated builder against Replit at $525M ARR. |
| K3 | **Self-healing does not scale** | Auto-Heal <55% frequency-weighted | T+14 mo | Support cost then grows linearly and the managed promise is unfundable at any plausible price. |
| K4 | **Neither habit nor utility** | Third-Tool <15% **and** D90AR <45% | T+7 mo | Not a subscription business and not a utility business. Fastest, cheapest kill in the plan — five months in. |
| K5 | **The tail eats the price** | CM/LT negative at ≥10,000 living tools, with p95 cost >100% of price and no pricing fix that survives V2/V3 | T+17 mo | AI-native margins are already 50–60%; below zero at scale there is no version of this that compounds. |
| K6 | **Trust failure** | Any cross-tenant data breach **in any tier — guaranteed fleet or any future Workshop app; customers and counsel will not parse a brand boundary inside one corporate entity** — or a second material security incident within 90 days of the first | Any time | We are selling "we protect your data because AI doesn't write that part." One recoverable, two fatal. |
| K7 | **No channel** | No acquisition arm with CAC payback <18 months at ≥5,000 living tools | T+11 mo | Base44's lesson inverted: great product with no distribution is a $3.5M ARR company. |
| K8 | **Platform owners close the gap** | Google Opal / OpenAI Apps ship managed persistence + multi-user permissions + managed uptime at free or parity price, and our D90AR advantage is <10 points | 12 months after their ship date | Free bundled distribution beats a better product at a 10-point delta. |
| K9 | **Channel deplatforming** | WhatsApp policy blocks proactive maintenance messaging **and** PWA/SMS fallback cohort retention <60% of the chat cohort | 90-day clock from the policy change | The proactive "we fixed it" message is the product; if it cannot be delivered, the promise is invisible. |

**Not a kill — a mandated pivot:** Third-Tool <30% while D90AR >55%. That is a healthy per-tool utility business, not a subscription business. Consequence: pricing moves to per-tool utility, expansion revenue is struck from the model, acquisition becomes the entire company, and the team plan shifts weight from #2 to #6 and #10. Founders who confuse this outcome with failure will overspend on retention that was never the constraint.

---

# 5. The Market Model Behind Pricing

> **DECISION UPDATE (post-review; the superseded derivation is retained for the record):** the derivation below recommended **$19/tool/month flat**. The adversarial review moved the offer to **$29 first tool / $19 additional / $12 at 5+ with a 20-change monthly allowance** (repairs always free), annual billing default, plus an underwriting rule. Rationale: the correct comparable for a maintained, warranted tool is not a $16 builder subscription but the $75–150/month a small business pays for a managed WordPress care plan; and an unlimited free-change promise is an unpriced warranty. The pool/attach/tools structure below remains the model; **every dollar figure computed at $19 flat or 60% GM is SUPERSEDED and re-derived at the ladder here and in MASTER-PLAN §10** (blended realized price +20.2%: $49.40 → $59.40/customer-month; LTV at 65% *loaded* margin). Where a table below is retained for the record, the current number is stated beside it.


## 1. Audit of the Original Sizing: What Survives, What Doesn't

| Original claim | Verdict | Why |
|---|---|---|
| TAM = $300–400B global SMB software/SaaS spend | **DEAD** | This is an aggregation artifact, not a market. It is derived by taking 20–30% of Gartner's ~$1.433T total 2026 software spend. Narrow, bottom-up research on the actual SMB software market puts it at **$77–80B in 2026** (Mordor $77.33B; Market Research Future $79.82B) — a 4–5x discrepancy inside the source data itself. Quoting the high number in a deck is a credibility liability. |
| 37–38M NA operators | **SURVIVES, needs recutting** | SBA Office of Advocacy (Feb 2026): **36,207,130** US small businesses — 29,811,495 nonemployer (82.3%) + 6,395,635 employer. Canada (ISED, Dec 2024): 1.10M employer businesses + ~1.98M self-employed. Raw NA universe ≈ 39M. But raw ≠ qualifying. |
| 20–30% filter → 8–12M serviceable | **REPLACE** | No basis was given. There is now a hard empirical anchor: JPMorgan Chase Institute measured **17.7% of US small businesses actually transacting with an AI vendor** by Dec 2025 (real payments, not self-report — vs. 66% Thryv and 89% US Chamber self-reported). 17.7% is the ceiling on "pays any AI vendor anything." Our category is a *subset* of that. |
| SOM = 1–2% of the pool | **MEANINGLESS AS STATED** | A share-of-accounts SOM with no price attached is not a number. At $19/tool/month our ARPU is roughly **1/10th** of the incumbent SaaS basket ($156/user/month for tech-forward SMBs per Zylo-class data). |

**The structural flaw.** A spend-based TAM implies *displacement* — that we capture a slice of money already flowing to software vendors. We do not. The restaurant owner keeps her POS, her payroll, her accounting. The ingredient tracker replaces a **whiteboard**. This is a **new-spend TAM**, not a share-of-wallet TAM. New-spend TAMs are always smaller and always growing faster than the incumbent basket they sit next to. Sizing it as displacement overstates the number by roughly an order of magnitude and, worse, invites a CEO/investor question we would lose: *"why would she cancel QuickBooks for this?"* She won't. She'll add $19.

---

## 2. Bottom-Up: Revenue TAM / SAM / SOM

### 2a. The qualifying operator pool (North America)

| Segment | Derivation | Count |
|---|---|---|
| **A. Micro-employers, 1–9 staff (US)** | 6,395,635 employer firms (SBA 2026) × ~78% with 1–9 employees. *(Anchor: 55.7% of employer establishments had <5 employees in 2022; ~89% have <20 — SOURCE Census/SBA. The 1–9 split is an ASSUMPTION, range 75–82%.)* | **5.00M** |
| **A. Micro-employers (Canada)** | 1.10M employer businesses × 73.9% with <10 employees (SOURCE: ISED/CFIB) | **0.81M** |
| **B. Primary-income solo (US)** | 29,811,495 nonemployer firms × 40% that are primary-income operating businesses rather than side-gigs, passive rental, or hobby filings. **ASSUMPTION, range 30–50%** | **11.92M** |
| **B. Primary-income solo (Canada)** | 1.98M self-employed × 40% (same filter) | **0.79M** |
| **C. Ops person in a small org (NA)** | 1.48M US 501(c)(3) public charities × 30% with an operating budget (444K) + 373K religious congregations (Hartford Institute) + 129K K-12 schools (NCES: 99,239 public + 29,727 private) + 375K HOAs/community associations (Foundation for CAR, 2026) = 1.32M US, +8% Canada | **1.43M** |
| **TOTAL QUALIFYING NA POOL** | | **19.95M ≈ 20.0M** |

Note this is *half* the raw 39M universe and roughly double the old "8–12M serviceable" figure — because the old filter was applied to the wrong base and for the wrong reason.

### 2b. Revenue build

**Formula:** Qualifying operators × category attach rate × tools per paying customer × price per tool/month × 12

| Input | Conservative | **Base** | Aggressive | Source / basis |
|---|---|---|---|---|
| NA qualifying pool | 20.0M | **20.0M** | 20.0M | Above |
| Category attach at maturity | 5% | **10%** | 18% | ASSUMPTION anchored on JPMCI 17.7% measured AI-vendor payment rate; our category is a fraction of all AI spend |
| Tools per paying customer | 1.8 | **2.6** | 4.0 | ASSUMPTION; Glide's ladder (1 app / 3 apps / unlimited) implies most no-code customers sit at 1–3 apps |
| Price per living tool/month (blended, at the $29/$19/$12 ladder) | $18 | **$22.85** | $29+ | Registry `price.ladder`; superseded flat-$19 column retained for the record below |
| **NA SAM (annual revenue)** | **$389M** | **$1.4B** | **$5.0B+** | 20.0M × attach × tools × blended price × 12 (Superseded text, retained for the record: $324M / $1.19B / $5.01B at $19 flat) |
| **Our SOM (yr 5)** | 45K cust → **$17.5M** | **~140K cust → $100M** | 500K cust → **$835M** | share of SAM at the ladder (Superseded text, retained for the record: 169K customers for $100M at $19 flat) |

**Global TAM.** Extend to formal SMEs with digital payment rails and a supported channel: ~120M globally (ASSUMPTION, range 90–160M; of ~420M SMEs worldwide). At 10% attach, 2.5 tools, blended $22.85: **~$8.2B**. Range across the case spread: **$3B – $27B**. (Superseded text, retained for the record: $6.8B at $19.)

**This is the honest headline: the global revenue TAM is ~$8B, not $300–400B.** That is roughly 2% of the old number and it is the number that will survive diligence.

---

## 3. Top-Down Cross-Check: Observed ARPU in This Category

| Company | Users | ARR | Revenue / registered user / yr | Paying customers | **Revenue / paying customer** |
|---|---|---|---|---|---|
| **Replit** | 50M (Mar 2026) | $525M (Apr 2026) | **$10.50** | 150K (mid-2025); ~250K est. 2026 | **~$2,100/yr = $175/mo** |
| **Lovable** | 8M (2026) | ~$500M | **$62.50** | 180K at $100M ARR (Jul 2025) | **$556/yr = $46/mo** at that point; likely $550–900/yr now |
| **Base44 in Wix** | 2M+ | ~$150M | **$75.00** | ~10–15% conv. (ASSUMPTION) | **$500–750/yr = $42–63/mo** (consistent with $16/$40/$80 tiers) |
| **Base44 standalone** | 350K | $3.5M | **$10.00** | — | — |

**Observed paying-ARPU band:** $42–63/mo for prosumer/SMB builders (Base44, Lovable), $175/mo for the developer/business builder (Replit).

**Our base case at the current ladder = $29 + 1.6 × $19 ≈ $59.40/month = $713/yr.** (Superseded text, retained for the record: the $19-flat draft computed $49.40/$593.) That lands squarely inside the observed prosumer band. The bottom-up number is plausible against the top-down.

**Where our ARPU should differ, and why:**
- **Lower ceiling, by design.** Flat per-tool pricing deliberately truncates the right tail. Replit's $175/mo average is a power-law artifact of consumption billing — GitHub moved Copilot to usage-based in 2026 precisely because flat pricing was negative on the heaviest 10%. We accept a lower mean in exchange for a tighter distribution and no credit-rage churn.
- **Far higher required conversion.** Replit converts ~0.3–0.5% of registered users. We cannot afford a 50M-user funnel to get 250K payers. Our acquisition is intent-driven (an operator with a job) not curiosity-driven; target conversion **20–35%**, which means our *revenue per registered user* should be **$100–200/yr vs. their $10–75** even though our paying ARPU is lower.
- **Longer months-alive.** Their ARPU is measured on a base churning at category rates. Ours is priced on a living asset. Same ARPU, materially higher LTV — that is the entire bet.

---

## 4. Segmentation Math and Beachhead Order

| | **A. Micro-employer 1–9** | **B. Primary-income solo** | **C. Ops in small org** |
|---|---|---|---|
| NA population | 5.81M | 12.71M | 1.43M |
| Realistic serviceable share (ASSUMPTION) | 12% → 700K | 8% → 1.02M | 15% → 215K |
| WTP evidence | Already pays $49/mo (Jobber Core) to $59/mo (Housecall Pro Basic) entry; $329–468/mo fully loaded for a 6-person team (SOURCE: 2026 pricing comparisons) | Solopreneur stacks documented at $9–50/mo total fixed cost; consolidating 5–15 subs; all-in-one tools price at $19/mo (Plutio) | Church/nonprofit admin software routinely $20–100/mo; budget exists but is approval-gated |
| Tools per customer | **3.2** | **2.0** | **3.0** |
| Retention | Highest — load-bearing daily ops + multi-user switching cost | Lowest — the *business* churns; nonemployer firm mortality is high; no colleagues create lock-in | Very high — institutional, survives the individual admin |
| Revenue/customer/yr at the ladder | **$878** | **$548** | **$822** | (Superseded text, retained for the record: $730/$456/$684 at $19) |
| Est. CAC | $250–400 (offline, trade-specific, hard to reach) | $80–200 (already online, searches for tools) | $100–250 via association/network partnerships |
| **Revenue per unit of GTM effort (yr-1 rev ÷ CAC)** | **1.8–2.9x** | **2.3–5.7x** | **2.7–6.8x** |

**Recommended beachhead order: B → A → C, but with a specific role for each.**

1. **B is the learning engine, not the business.** Cheapest to reach, fastest to instrument, and it produces the Day-90 Alive Rate data 6–9 months earlier than any other segment. But its LTV is the weakest and its churn is contaminated by business failure we cannot fix. **Do not build the financial model on B.**
2. **A is the commercial core.** 60% higher revenue per customer, structurally better retention, and it is the only segment where multi-user-from-birth is actually exercised — every tool shared with 2–4 staff is zero-CAC exposure with a role and a daily reason to return.
3. **C is the distribution unlock, and it should move earlier than instinct suggests.** The Base44 lesson (standalone $3.5M → $150M inside Wix, on the *same product*) says distribution is the multiplier. Segment C is the only one with pre-aggregated buyers: one relationship with a diocese, a nonprofit association, or an HOA management company is hundreds of accounts. **Recommendation: run a C partnership pilot in parallel with the B launch, not after it.**

---

## 5. Price Point Derivation

**(a) Willingness to pay.** Segment B replaces single-purpose subscriptions typically priced $9–30/mo; to be an obvious swap we must sit clearly below the thing we replace → $15–25. Segment A tolerates more ($49–59 entry for category leaders) but a bespoke whiteboard-replacement is not worth a category leader's price → $20–35. The "no-think" threshold for a micro-operator is ~$25/month per line item; above $30 it becomes a decision requiring justification.

**(b) Cost floor.** Per living tool, per month (ASSUMPTION, ranges shown):

*(This table is rendered from registry `econ.cogs_decomposition` and `econ.cogs_open_detail` — the canonical build. An earlier draft's $2.20/$7.35 table is superseded and retained only in git history.)*

| Line | Constrained assembly | Open generation |
|---|---|---|
| Generation, amortized incl. failed retries | $0.35 | $0.60 |
| **LLM for changes + repair loops** | **$0.60** | **$3.00** |
| Runtime | $0.12 (shared interpreter) | $0.03–0.63 (scale-to-zero — near-parity) |
| Database / storage / monitoring | $0.70 | $2.10 |
| **Total (infra + inference)** | **$1.77** | **$5.73–6.33** ($10.23 if always-on containers) |

At the blended ladder price (≈$22.85/tool): **~92% constrained vs ~72–75% open, on infrastructure and inference**; the binding gate is *fully-loaded* median GM ≥65% (E3), where human support ($7.20 → $0.45/tool-month as fleet patching bends the curve) is the swing.

**This quantifies the constrained-generation bet.** It moves the LLM line from $3.00 to $0.60 and bounds the failure taxonomy — the *precondition* for flat pricing being solvent. Runtime is deliberately not claimed: it is near-parity across architectures, and the durable advantage is patch topology, O(defect classes) vs O(customers).

**(c) Competitive anchoring.** Base44 $16 / $40 / $80. Lovable & Replit ~$25 entry. **Glide charges $19/month for one published app** — the closest structural analog in existence, and it validates both the per-unit mental model and the number.

### Recommendation — SUPERSEDED (retained for the record): the review moved the offer to **$29 first / $19 additional / $12 from the fifth** with the 20-change allowance; the original $19-flat derivation below is historical context only.

**Packaging:**
- **Per-tool mental model, bundled invoice.** SUPERSEDED BY MASTER-PLAN.md §9. The original copy here — *"Each tool you keep costs $19/month. Building is free. Fixing is free. Changing is free."* — is verbatim the sentence the investor panel named the weakest part of the entire plan. Current offer: **$29 first tool / $19 additional / $12 at tools 5+, with a 20-change monthly allowance; repairs free within a monthly repair-compute budget.** Billed as one line: *"3 tools — $67/month."*
- **People are free. Tools are paid.** Unlimited viewers/members at ~$0.10–0.30/mo incremental cost. This is the cheapest possible differentiator against per-seat SaaS and it directly powers the E4 growth loop.
- **30-day free first tool, not free-forever.** Free-forever math fails: $1.77/mo × 14 months ≈ $25 subsidy per free tool; at 15% conversion that is a ~$165 effective CAC against the $67–98 pre-month-24 ceiling (§7). Cap the giveaway at time, not capability.
- **Volume taper (SUPERSEDED, retained for the record):** the shipped ladder is $29 / $19 / $12-from-the-fifth; blended ≈ $22.85/tool at 2.6 tools. The taper principle (protect World-1 expansion without credit complexity) survives; the old numbers do not.

---

## 6. Utility vs. Platform: Two Explicit Worlds

| | **World 1 — Platform** (≥30% build a 3rd tool) | **World 2 — Utility** (2–3 tools forever) |
|---|---|---|
| Tools per customer (time-weighted) | 3.0 | 2.1 |
| Revenue/customer/yr at the ladder (blended ≈$22.85/tool) | **$822** | **$576** |
| NA SAM | **$1.6B** | **$1.15B** |
| Global TAM | ~$9.9B | ~$6.9B |
| LTV @ D=0.70, **65% loaded GM** | **$632** | **$443** |
| Max CAC at 3:1 | **$211** | **$148** |
| **Customers needed for $100M ARR** | **~122,000** | **~174,000** |
| *(Superseded text, retained for the record: at $19 flat / 60% GM these were $684/$479 · $1.37B/$958M · $485/$339 · $162/$113 · 146K/209K)* | | |
| NDR | 105–120% | 85–95% |
| Growth mechanics | New logos + expansion | **New logos only, forever** |
| Likely valuation multiple | 8–12x ARR | 4–6x ARR |

**Which is more likely? World 2, on current evidence.** Four reasons:
1. The job set for a micro-business is small and finite — schedule, inventory, clients, money. Two or three tools cover most of it.
2. The thesis itself is self-limiting: "ultra-specific tools" means each one *closes* a job rather than opening the next one.
3. The category's documented month-two abandonment says the second tool is already at risk, let alone the third.
4. **Glide's own price ladder is the tell.** A vendor with real data designed 1 app / 3 apps / unlimited. If customers routinely ran 6+ apps, that ladder would be shaped differently.

**What changes if World 2 is true:** pricing must front-load (fewer tools × higher price, or per-seat on shared tools becomes a *monetization* lever rather than a giveaway, or a take-rate on tools that touch money); the beachhead shifts decisively toward A and C and away from B; the org shape becomes marketing-heavy rather than CS/expansion-heavy; and Day-90 Alive Rate becomes the *only* multiplier in the model, because there is no expansion to hide behind.

Note the SAM difference between worlds is only 30%. **The world you are in changes the growth mechanics and the multiple far more than it changes the market size.**

---

## 7. LTV / CAC / Payback as a Function of Day-90 Alive Rate

**Months-alive model.** Let D = Day-90 Alive Rate. Monthly survival for months 1–3: s = D^(1/3). Months 4+: hazard halves (retention curves flatten). Expected months alive = Σ survival.

| Day-90 Alive Rate | Monthly churn (mo 1–3) | **Expected months alive** | LTV (blended $59.40/customer-month × **65% loaded GM** = $38.61/mo GP) | **Max CAC @ 3:1** | Payback | Implied annual logo churn |
|---|---|---|---|---|---|---|
| 0.35 *(category baseline)* | 29.5% | 3.6 | **$139** | $46 | 1.2 mo | 88% |
| 0.45 | 23.4% | 5.2 | **$201** | **$67** | 1.7 mo | 84% |
| 0.55 | 18.1% | 7.6 | **$293** | **$98** | 2.5 mo | 77% |
| **0.70 (steady-state target)** | 11.2% | **14.2** | **$548** | **$183** | 4.7 mo | 58% |
| 0.85 (best case) | 5.3% | 34.1 | **$1,317** | $439 | 11.4 mo | 33% |

*(Superseded text, retained for the record: the $19-flat/60%-GM table gave $107→$1,011 with a $140 base-plan ceiling.)*

**The spread from D=0.35 to D=0.85 is a 9.4x swing in LTV on identical pricing.** This is the single most important table in the deck: it proves maintenance-as-product is not a positioning choice, it is the valuation.

**CAC reality check:**
- Paid web for SMB self-serve: **$200–500 median CAC**; PLG target $150–250; blended benchmark ~$273 (organic $205 / paid $341). **SOURCE.**
- Chat-channel organic: each tool shared with 2–4 coworkers; if 5% of exposed viewers become owners, k ≈ 0.13–0.20, cutting blended CAC by 12–17%.
- **Verdict (per registry `econ.max_cac`): at steady-state retention (D=0.70) paid is viable but thin — a $183–219 ceiling against a $200–500 market rate.** At the retention the plan actually projects before month 24 (D=0.45–0.65) the ceiling is **$67–98**, which is unaffordable — so for the entire funded period go-to-market must be **distribution partnerships, community, and the share loop — not paid**. Same conclusion the Base44/Wix lesson forces, arriving independently from the unit economics.

---

## 8. Path to $100M ARR

| | Paying customers | Tools/cust | Price | **ARR** | YoY | Required Day-90 Alive | Gross adds needed | S&M @ CAC |
|---|---|---|---|---|---|---|---|---|
| **Y1** | 4,000 | 2.0 | ladder (blended ≈$24.00) | **$2.3M** | — | ≥0.45 | 4,000 | $0.4M @ $100 |
| **Y2** | 22,000 | 2.2 | ladder (≈$23.50) | **$13.6M** | 5.9x | ≥0.55 | 25,400 | $2.5M @ $100 |
| **Y3** | 60,000 | 2.4 | ladder (≈$23.20) | **$40.1M** | 2.9x | ≥0.65 | 55,000 | $6.6M @ $120 |
| **Y4** | 105,000 | 2.5 | ladder (≈$23.00) | **$72.5M** | 1.8x | ≥0.70 | 80,000 | $12.0M @ $150 |
| **Y5** | **~140,000** | 2.6 | ladder (≈$22.85) | **$100.4M** | 1.4x | ≥0.70 | 97,000 | $15.5M @ $160 |

*(Superseded text, retained for the record: the $19-flat path required 169K customers at Y5.)*

Y5 S&M = 20% of average-year revenue. Feasible but tight; at D=0.85 gross adds fall to ~79,000 and S&M to $11M.

**Sanity check against actuals:** Lovable went 0 → $100M ARR in **8 months**; Base44 hit $1M in 3 weeks; Replit went $300M → $525M in 4 months. **Our curve is deliberately slower than all three, and that is the correct plan** — (a) our buyer is offline and non-technical, with no developer-Twitter launch curve; (b) our core claim ("it stays alive") requires 90 days of elapsed time to demonstrate and cannot be proven in a launch week; (c) our ARPU is capped by design. A plan claiming Lovable's curve would be non-credible in this segment. Conversely: at D<0.55 the Y3–Y5 rows do not hold at any spend level, because every cohort leaks out the bottom faster than S&M can refill it — the business tops out at **$25–35M ARR**.

---

## 9. Honest Ceiling

**If everything works** (World 1, Day-90 Alive ≥0.75, segments A+B+C, NA then India/global): **$250–450M ARR by year 7–8**, 400–700K paying customers, 8–12x ARR = **$2–5B enterprise value**. That is a real outcome. It is **not** a $10B company on this pricing alone. Exceeding it requires a second revenue line — per-seat on shared tools, a take-rate on tools that move money, or selling the self-healing/reliability layer as infrastructure *underneath* Lovable- and Replit-generated apps. That last option is the genuinely large second act, and it is worth reserving architecture for now.

**If World 2 is true** (utility, 2–3 tools forever, D = 0.55–0.65): **$60–120M ARR ceiling**, 150–250K customers, NDR 85–95%, 4–6x = **$250–700M**. A very good outcome for a founder. Below the bar for a fund underwriting a $10B return — which should be said out loud to any investor *before* they discover it themselves.

**If Day-90 Alive lands below 0.45:** LTV $107–154, no affordable acquisition channel exists at any scale, and the thesis is dead. Kill criteria should be written now, not discovered in year 2.

**Two risks that compress the TAM itself, not just our share:**
1. **The unvalidated input.** The 20M qualifying pool assumes a non-technical micro-operator can describe a problem in plain text well enough to get a working tool. There is no published evidence for that conversion rate. It is the largest single assumption in this model; a 50% haircut halves every number above.
2. **Platform-owner price compression.** Google Opal is **free** inside Gemini. If a platform owner bundles small-software creation at zero marginal price, the $19 point compresses toward $0 in segments B and D and survives only in A and C — where liability, permissions, multi-user roles and uptime are worth paying for. **That is another argument for moving A and C forward in the beachhead order.**

---

**Sources:** [SBA Office of Advocacy FAQ, Feb 2026](https://advocacy.sba.gov/wp-content/uploads/2026/02/FINAL_FAQsAboutSmallBusiness_2026_012826.pdf) · [ISED Key Small Business Statistics 2025](https://ised-isde.canada.ca/site/sme-research-statistics/en/key-small-business-statistics/key-small-business-statistics-2025) · [Mordor Intelligence SMB Software Market](https://www.mordorintelligence.com/industry-reports/smb-software-market) · [Market Research Future SMB Software Market](https://www.marketresearchfuture.com/reports/smb-software-market-27988) · [MedhaCloud SMB IT Spending 2026](https://medhacloud.com/blog/smb-it-spending-statistics-2026) · [JPMorgan Chase Institute, AI use by small businesses](https://www.jpmorganchase.com/institute/all-topics/business-growth-and-entrepreneurship/understanding-ai-use-by-small-businesses) · [Zylo SaaS Statistics 2026](https://zylo.com/blog/saas-statistics) · [Glide Pricing 2026](https://costbench.com/software/no-code/glide/) · [Jobber vs. Housecall Pro pricing 2026](https://beancount.io/blog/2026/07/16/jobber-vs-housecall-pro-vs-servicetitan-field-service-software-guide) · [SaaS Churn Benchmarks 2026](https://saasflywheel.io/blog/saas-churn-rate-benchmarks-2026) · [B2B SaaS CAC Benchmarks 2026](https://prospeo.io/s/b2b-saas-cac) · [Lovable $500M ARR / TNW](https://thenextweb.com/news/lovable-build-economy-500m-arr-vibe-coding) · [TechCrunch: Lovable $100M ARR, 180K paying subscribers](https://techcrunch.com/2025/07/23/eight-months-in-swedish-unicorn-lovable-crosses-the-100m-arr-milestone) · [Replit statistics 2026](https://www.getpanto.ai/blog/replit-ai-statistics) · [Hartford Institute, Fast Facts on American Religion](https://hirr.hartfordinternational.edu/fast-facts-on-american-religion/) · [Foundation for Community Association Research 2026 Outlook](https://foundation.caionline.org/research/industry-data/) · [NCES Fast Facts: public/private schools](https://nces.ed.gov/fastfacts/display.asp?id=55) · [WhatsApp Business Platform pricing](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing)

---

# 6. The Gaps Register

*Findings from the completeness review, now specified as requirements. Each item is binding for the phase named.*

## 6.1 Schema migration on live, multi-user data — the migration algebra (Phase 1, before MODIFY_TOOL ships)

`MODIFY_TOOL` is the highest-frequency high-blast-radius intent in the product. Every schema delta is classified by the compiler:

| Class | Examples | Policy |
|---|---|---|
| **Additive** | New field, new view, new automation, widened enum | Auto-apply. Reversible by spec rollback (old spec ignores unknown keys). |
| **Widening** | int→float, text length increase, optional→optional-with-default | Auto-apply, **one-way** — marked non-rollbackable in the spec version metadata. |
| **Destructive** | Field removal, enum narrowing, entity deletion, type narrowing | Requires explicit owner confirmation with plain-language consequence ("this deletes the 'paid by' information on 240 entries"). Orphaned data is shadow-retained 30 days. Snapshot taken first. |

**Invariants:** (1) no user action can destroy data without two-step confirmation plus a 30-day retention window; (2) *rollback is always spec-rollback with data preservation, never data-rollback* — the chat layer's 24-hour undo applies to **records**, not to structure changes; structure changes get the confirm-with-consequences flow instead; (3) backfills are proposed as an explicit rule verbatim to the owner (see chat flow script vi) and executed as a journaled batch job that is itself reversible for 24h.

## 6.2 Correlated fleet risk — blast-radius mechanics (Phase 1)

Fleet homogeneity's inverse: one bad component patch is every customer's incident simultaneously; an RLS regression is N breaches with N notification duties. Mechanisms:
- Numeric rings (internal → 1%@72h → 10% → 50% → GA), auto-halt on cross-tenant telemetry anomaly.
- Continuous RLS-escape fuzzer in CI (adversarial queries attempting cross-tool reads under every role).
- Fleet-patch rollback plan written and **rehearsed before the first fleet patch** (M9 drill in the build sequence).
- Worst case modeled in the risk register: notification cost × affected tenants; reviewed with the cyber-insurance broker.

## 6.3 Data protection posture (before first paying customer)

Processor posture, earned: no tenant payloads in telemetry (already architectural), no training on tenant data, purposes enumerated. Ship: click-through DPA, published sub-processor list, and **compliance as a feature** — every tool collecting third-party data auto-generates a privacy notice; DSAR export and delete are platform primitives (crypto-shred via per-tool DEK destruction). PIPEDA + Quebec Law 25 first (Canada), CCPA next, GDPR at EU entry. Quebec Law 96: French-language surface required for Quebec consumer contracts — `locale` is in the ToolSpec from day one.

## 6.4 PublicIntakeLink hardening (before the component ships)

The highest-risk object in the system: collects data from people with no relationship to us, on our shared reputation. Requirements: separate domain from the app domain; mandatory auto-generated privacy notice + consent line; per-form rate limits and volume anomaly alerts; PhotoDNA-class hashing on uploads with a defined reporting path; published abuse@ with a stated takedown SLA.

## 6.5 Acceptable-use policy + generation-time gate (Phase 0)

Pipeline stage 1 classifies the JobFrame against a prohibited/restricted list before anything is built. Prohibited: PHI/clinical workflows, payroll tax filing, tenant screening, debt collection, employee surveillance, immigration-status fields, custody of funds. Restricted → honest refusal + waitlist. The list exists in writing before the first customer; it is structurally impossible to retrofit at 10,000 tools.

## 6.6 Free tier, dunning, suspension (with billing launch)

Free tier: 1 tool, 1 user, hard row/message caps, no PublicIntakeLink, no Notify; 30-day time cap. Dunning: day 0 in-chat notice → day 7 read-only (data visible, writes blocked — never a 6am Saturday lockout for employees mid-shift) → day 30 export-only → day 90 delete; owner and all members notified at each step. Ownership transfer is a primitive (the Alive-Unpaid case: owner churned, employees still use it → transfer offer, then dunning).

## 6.7 Export & portability (public commitment, day one)

All tenant data as CSV/JSON, self-serve, free, every plan. ToolSpec as human-readable YAML with a published grammar. Copy: "Your data is always yours; the tool runs on us." This is the answer to the lock-in objection our own competitive analysis weaponized against Base44.

## 6.8 Identity hardening (design published before schema freeze)

Internal principal ID as primary key; phone/channel as entry point. Step-up verification for ADMIN intents; re-verification on >30-day dormancy or device change (number recycling: ~66% of recycled numbers retain live prior-owner links); session revocation, not link revocation; single-use identity-bound deep-link tokens; immutable audit trail; shared-device detection (divergent hours/names) prompting the owner to split identities. Independent third-party authz/tenancy pen review is a seed-round condition.

## 6.9 The "no" experience (Phase 0)

At month 6 coverage targets, ~4 in 10 requests are refused or degraded at peak intent. Refusal is a designed flow (the R0–R5 ladder in §2), never a dead end: nearest-neighbor offer, decomposition, manual bridge, dated waitlist (only against a committed roadmap date), or honest redirect to Lovable/Replit. Refusal rate is a KPI with per-phase bands derived from the coverage model (registry `kpi.refusal`; denominator = R5 share of first requests) — near-zero means we are shipping tools we cannot keep alive.

## 6.10 The rival hypothesis: data entry (Phase 0 A/B)

Competing explanation for tool death: not breakage but the daily typing burden. Product answer, tested in Phase 0: **spreadsheet-import as a first-class onboarding path** ("send me the sheet you already use") A/B'd against describe-your-tool. If import-first cohorts retain better, the creation flow is redesigned around ingestion, and chat-based quick-capture (photo of the whiteboard, voice note → records) moves up the roadmap.

## 6.11 Support organization (Phase 1)

Coverage hours match the beachhead (micro-businesses break on Saturday morning): 7-day coverage with business-hours-weighted on-call; alerts fire on classes, never instances; ticket termination rule (three occurrences of a class → automation ticket, two-week SLA, owned by the Component Librarian). Languages: English + Spanish at US launch; French for Quebec compliance; Hindi at India entry. `locale` in ToolSpec from v1.

## 6.12 Money, tax, payments (with PaymentRequest component)

Stripe Tax for SaaS sales-tax nexus; GST/HST from day one (Canada). PaymentRequest ships as **Stripe Connect Standard** — the operator holds the Stripe relationship, we never touch funds, no money-transmitter exposure, chargebacks are the operator's. Documented in the component manifest so it is never built the other way.

## 6.13 Environments & preview (Phase 2)

Structure changes on a tool with active users ship as **preview-then-apply**: the owner sees the change on a preview of their real data (read-only clone), confirms, then it applies atomically. Record-level writes remain live-immediate with undo.

## 6.14 The Workspace layer — cross-tool data (MONTH 1, irreversible)

**The gap:** this spec specified cross-tool interaction *only* as failure mode F1 ("cross-tool / cross-role data exposure — company-ending"). We designed the wall and never designed the door. `Relation` and `ref` connect entities *within* one tool; connectors push data *outward*. Nothing lets two of the same customer's tools share a customer list.

**Why it is blocking:** the consolidation wedge for Segment B is literally *"5–15 subscriptions that don't talk to each other."* Without shared entities we reproduce that fragmentation with better UX. And it is the only concrete mechanism proposed against the low-frequency risk — the number the company hinges on.

### Design

```
ACCOUNT
 └─ WORKSPACE  (shared entities — owned by the business, not by any tool)
      ├─ customer · staff · supplier · item · location
      │
      ├─ TOOL: Stock Tracker    uses: [workspace.supplier, workspace.item]
      ├─ TOOL: Job Board        uses: [workspace.customer, workspace.staff]
      └─ TOOL: Invoice Chaser   uses: [workspace.customer]
```

**ToolSpec extension:**

```jsonc
"uses": [
  { "workspace_entity": "customer", "as": "client",
    "access": { "manager": ["r","u"], "member": ["r"], "viewer": ["r"] },
    "field_mask": { "member": ["name","phone"] } }   // staff can't see credit terms
],
"entities": [{
  "key": "job",
  "fields": [
    { "key": "client", "type": "workspace_ref", "entity": "customer", "required": true },
    { "key": "quoted", "type": "currency" }
  ]
}]
```

**Rules:**

| Rule | Rationale |
|---|---|
| Workspace entities are **referenced, never copied** into tools | Copying reintroduces the divergence we are selling against |
| Effective permission = **role-in-tool ∩ role-in-workspace** (intersection, never union) | Fail-closed. A tool cannot widen access to shared data |
| A tool declares `uses` at generation time; the compiler resolves it to RLS predicates spanning `record` and `workspace_record` | Same enforcement point (§4.2) — the database stays the authority |
| Deleting a tool **never** deletes workspace entities; deleting a workspace entity soft-deletes and shows every referencing tool first | The shared list outlives any one tool — that is the point |
| Workspace entities have their own audit trail and their own DSAR/export path | The customer list is the most likely subject of a data request |
| Field-level masking is declared per role at the `uses` site | The staff member sees the customer's name and phone; only the owner sees credit terms and lifetime value |

**Schema:** a `workspace_record` table mirroring `record`, keyed by `(account_id, entity_key, record_id)`, hash-partitioned by `account_id`, RLS-enforced. Cross-table reads join under a single policy evaluation with `app.account_id`, `app.tool_id`, `app.subject`, and both role GUCs set in-transaction.

**Why month 1, not later:** every tenant row is born with `tool_id`, `created_by`, `owner_subject`. Workspace entities are born with `account_id` and *no* `tool_id` — a fundamentally different ownership shape. Retrofitting means re-parenting live rows from tool scope to account scope and guessing which of a customer's three near-duplicate client lists is canonical. Guessing wrong is a merge that leaks one tool's data into another's view. This is exactly the migration class §4.3 says is impossible to do correctly.

**Phase 0 validation:** the E2 cohort is split — half get tools 2 and 3 built on shared entities, half standalone. Primary read: third-tool rate and time-to-third-tool by arm. This is the cheapest available experiment on the plan's largest risk, and it runs on concierge infrastructure with no platform code.

**Deliberately out of scope for v1:** cross-*account* sharing (one business seeing another's data — never), workspace entities as a public API, and user-defined workspace entity types beyond the five seeded ones (added by the same Coverage Council process as components).

---

## 6.15 Connectors — catalog, architecture, and the F4 problem (P0 at launch)

**The gap:** the spec named `connector.gsheets` and Stripe/email in passing, and listed connectors as "the top source of silent death (F4)" — but never specified the catalog, the auth model, or the launch bar. A tracker that cannot email a customer or write to a calendar is a nicer spreadsheet.

### Launch catalog

| Tier | Connector | Rationale |
|---|---|---|
| **P0** | Gmail / Google Workspace mail · **Microsoft 365 / Outlook mail** | Quotes, reminders, receipts |
| **P0** | Google Calendar · **Outlook Calendar** | Appointments, service windows, shifts |
| **P0** | SMS (Twilio) | Staff and customer reminders |
| **P0** | Stripe — **Connect Standard only** | Operator holds the Stripe relationship; we never touch funds, no money-transmitter exposure, chargebacks are theirs (see §6.12) |
| **P0** | Google Sheets + CSV import/export | The migration path *out of* the spreadsheet she uses today — and the §6.10 rival-hypothesis test |
| **P1 (≤6mo)** | QuickBooks · Xero | Required by the bookkeeper distribution channel |
| **P1** | Square · Shopify POS | Where retail/food revenue lands |
| **P1** | Slack · WhatsApp notify | Team surfaces |
| **P2 (demand-led)** | Jobber · Housecall Pro · Calendly · Zapier egress | Coexistence with incumbent vertical SaaS |

**Competitive note (corrected 2026-08-03, registry `fact.base44_connectors`).** Base44 ships 60+ managed connectors — including Outlook mail/calendar, Teams, and SharePoint — **gated to its $50/month Builder plan.** The differentiator is therefore *packaging*, not absence: our P0 catalog, including Outlook/Microsoft 365, is **included at $29**. For the trades, clinics, and professional-services micro-businesses of Segment A running Microsoft 365, that is the difference between a line item and a doubling. (Superseded text, retained for the record: an earlier draft claimed Base44 had no native Outlook connector; that was wrong.)

### Architecture — connectors under the invariant

A connector is a **platform-authored, security-reviewed component.** It is never model-generated integration code, and it is subject to the same registry, semver, ring rollout, and security gate as any other component (§2 library governance).

```jsonc
{ "id": "connector.outlook_calendar", "version": "1.2.0",
  "capabilities": {
    "reads":   ["entity:appointment"],
    "writes":  ["entity:appointment"],
    "egress":  ["graph.microsoft.com"],          // ENFORCED by proxy, not documented
    "secrets": ["ms_graph_oauth"]                // handle only; value never in spec
  },
  "idempotency": "external_event_id",
  "rate_limit": { "per_tool_per_hour": 200 },
  "health_probe": "token_valid && last_call_2xx_within_24h",
  "on_auth_expiry": "F4",
  "cost_class": "io.metered" }
```

Binding rules:

| Rule | Why |
|---|---|
| **No secret can appear in a ToolSpec** — there is no field for one. Specs carry `secret_ref`; values live in AWS Secrets Manager under KMS, injected at call time, never returned to the model, never logged | Structurally eliminates the hardcoded-secrets class (~45% of vibe-coded apps, ShipSafe; 2× leak rate in AI-assisted repos, GitGuardian) |
| **Egress allowlist per connector**, enforced by a forward proxy | Closes SSRF (OWASP A10) by construction; a connector cannot reach a host it did not declare |
| **OAuth brokered by the platform** (Nango), tokens held and refreshed centrally | The operator never handles an API key; we can monitor, refresh, and revoke fleet-wide |
| **All external writes idempotency-keyed** on the external event id | Retries must never double-book a calendar or double-send an email |
| **Ingested external content is untrusted data, never instruction** — it enters the dual-LLM quarantine path (§8) | An email body is a prompt-injection surface; the planner never sees raw ingested content |
| **Per-tool rate limits declared in the manifest**, enforced by the runtime | One tool cannot exhaust an account's Graph quota |

### The F4 problem — why this is a health dimension, not a feature

Connector auth expiry is the **single largest cause of silent tool death** across the category: a token expires, the calendar stops syncing, no error surfaces, and the tool is quietly useless for eleven days before anyone notices. It is the canonical Boundary Risk failure — damage accumulating in the gap between two events nobody owns.

Therefore connector liveness is one of the six health dimensions (§6 control plane), probed **hourly regardless of tool usage**:
- token unexpired and refreshable · last call 2xx within 24h · upstream schema unchanged · quota headroom
- On failure → **F4**, which is explicitly *detect-but-cannot-auto-heal*: the fix requires the human to re-authenticate. Recovery is a one-tap re-auth request in the owner's chat thread, with the tool degrading gracefully (queueing writes, not failing) until resolved.
- F4 is the most common class that legitimately reaches a human, and its rate is a tracked input metric. If F4 exceeds ~0.05 events/tool-month, the re-auth UX is the highest-leverage retention work available.

---

---

*End of specification. The validation gates in §4 and the kill criteria in Master Plan §12 govern everything here: this document describes what we build if — and only if — Phase 0 says the company exists.*
