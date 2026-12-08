# Software Review Lenses — Catalog

> Reference content for the `verdict` skill. Originally derived from:
> `docs/review-lenses.md` — edit there and re-vendor here; the two must stay
> in sync. Advisory, no-authority guidance: the catalog is model-read
> reference for a reviewer, never code and never a gate.
>
> Extends the `rule-of-five` skill (`../rule-of-five/SKILL.md`) and its
> `references/parallel-review.md`. Re-sorted from the original per-type
> matrix into the design's **universal spine + orphan supplements** frame
> (design of record: `docs/superpowers/specs/2026-08-13-review-pipeline-design.md`,
> Appendix C). Compiled 2026-08-12; re-sorted 2026-08-19.

## What this is

The canonical `rule-of-five` runs four universal lenses over a **code**
artifact. This document extends the lens taxonomy in two directions:

- **More lenses for code** — universal lenses worth promoting to their own
  pass, plus the genuinely orphaned, type-specific concerns that a
  context-aware universal lens does _not_ already cover.
- **New artifact types** — lenses for the **specs** and **design docs** that
  describe the work, plus **cross-artifact** lenses that review two
  artifacts _together_ (spec ↔ code, design ↔ code, spec ↔ tests).

Two axes organize the whole set:

1. **Within-artifact vs. across-artifact** — review one node, or review the
   arrow between two nodes.
2. **Universal vs. domain-specific** — a varied artifact type (any code, any
   prose) uses a universal taxonomy; a fixed artifact type (a spec, a
   Terraform module) earns a domain-specific one.

```
design ──▶ spec(s) ──▶ code ──▶ tests
   │          │          │        │
 (design    (spec     (universal   within-artifact
  lenses)   lenses)    spine +      lenses
   │          │        supplements)
   └──────────┴──────────┴────────┘
        across-artifact (traceability) lenses
```

The base four cover the _within-artifact_ quality of any artifact (including
prose). They do **not** cover the domain failure modes of specs and designs,
nor the across-artifact axis — those are genuinely additive, not redundant.

**ID convention.** Every table below of _selectable_ lenses carries an `ID`
column — a kebab-case slug that is the **join key** with
[`verdict-schema.md`](./verdict-schema.md)'s `findings[].lens` and
`coverage_manifest[].lens` fields: a finding or manifest entry names the lens
that produced it by this ID, never by the prose name in the `Lens`/`Focus`
column. The one legitimate roll-up exception is `type-supplements` — used
only when `software_type: unknown`, since there is no type-specific list to
enumerate and so nothing to give individual IDs to (see §1.3).

### 1.1 Base four (universal code lenses)

| ID            | Lens            | Focus                                           |
| ------------- | --------------- | ----------------------------------------------- |
| `correctness` | **Correctness** | Fix errors, bugs, mistakes. Is the logic sound? |
| `clarity`     | **Clarity**     | Can someone else understand this? Simplify.     |
| `edge-cases`  | **Edge cases**  | What could go wrong? What's missing?            |
| `excellence`  | **Excellence**  | Make it shine. Would you be proud to ship this? |

_(Preceded by Pass 0 — Draft: get the shape right, breadth over depth.)_

### 1.2 Layer 1 — additional universal code lenses (promotions)

| ID                        | Lens                               | Focus                                                                        |
| ------------------------- | ---------------------------------- | ---------------------------------------------------------------------------- |
| `security`                | **Security / trust boundary**      | Anything crossing a trust boundary (near-universal here).                    |
| `performance`             | **Performance / resource**         | Complexity, allocations, N+1, hot paths.                                     |
| `testability`             | **Testability / test quality**     | Do tests document behavior? Determinism, seams.                              |
| `observability`           | **Observability / operability**    | Debuggable in prod: metrics, logs, traces.                                   |
| `interface-contract`      | **Interface / contract stability** | What other code/systems depend on.                                           |
| `change-safety`           | **Change safety / blast radius**   | How reversible is this change?                                               |
| `complexity-and-deletion` | **Complexity and deletion**        | Did the change add structure the problem does not need, and what can now go? |
| `scale-and-abuse`         | **Scale and abuse**                | What breaks at 100× load or under a hostile caller?                          |

**§1.1 + §1.2 together are the universal spine** — always run, and they
self-adapt via context. An LLM reviewer contextualizes a universal lens to
the files it sees: the security lens finds IAM misconfig and exposed state
in `*.tf`, the performance lens finds bundle bloat in an app, the
observability lens finds missing traces in a service — all without a
separate per-type checklist. This is the spine that absorbs most of the old
per-type matrix (§1.3).

### 1.3 Layer 2 — code concerns by software type (re-sorted: universal + context, orphan supplements only)

The original catalog carried a **big per-type lens matrix** — a full column
of concerns for each of Service / App / Library / IaC. The design of record
reframes it: **a lens is a _concern_; the software type is _context_ the
reviewer applies within that concern.** Told the software type, a strong
reviewer contextualizes a universal spine lens to the files in front of it,
so most of that matrix has a universal home already.

**The absorb test (design Appendix C):** _"would a universal reviewer, told
the software type, miss this?"_

- **No** → the concern has a universal home. It is **absorbed** into the
  spine (§1.1 + §1.2), applied _with_ the software-type context. Do not
  carry a separate per-type cell for it.
- **Yes** → the concern is genuinely **orphaned** — no universal lens frames
  it. It survives as a thin **type supplement**, gated on `depth ≥ standard`
  **AND** a known software type. Supplements are _additive_, never a
  selector: the spine always runs; supplements only add the orphan concerns
  on top.

**Absorbed into the context-aware spine** (no separate per-type cell — a
spine lens already covers each, given the type as context):

| Concern (old matrix cells)                                           | Absorbed by (spine lens, applied in context)                                                                            |
| -------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Security / security posture / client security & privacy / compliance | Security / trust boundary (§1.2) — finds authz/SSRF in a service, XSS/token storage in an app, IAM/exposed-state in IaC |
| Performance / perceived performance / cost-as-perf                   | Performance / resource (§1.2)                                                                                           |
| Observability                                                        | Observability / operability (§1.2)                                                                                      |
| Concurrency & consistency / state integrity                          | Correctness + Edge cases (§1.1), contextualized                                                                         |
| Error model                                                          | Correctness + Edge cases (§1.1)                                                                                         |
| Network resilience                                                   | Edge cases (§1.1) + Change safety (§1.2)                                                                                |
| Reliability                                                          | Edge cases + Change safety, contextualized                                                                              |
| API ergonomics                                                       | Interface / contract stability (§1.2)                                                                                   |
| Dependency & side-effect hygiene                                     | Correctness + Security (supply chain), contextualized                                                                   |
| UX & interaction quality                                             | Clarity + Excellence (§1.1), contextualized                                                                             |

**Orphan supplements that survive** (no universal home; gated on
`depth ≥ standard` AND known type):

| ID                        | Type        | Orphan concern            | Failure it catches (that the spine, told the type, still misses)                      |
| ------------------------- | ----------- | ------------------------- | ------------------------------------------------------------------------------------- |
| `rolling-deploy-compat`   | **Service** | Rolling-deploy compat     | Change breaks a running fleet mid-deploy (old/new versions coexist; schema/RPC skew). |
| `operability-rollback`    | **Service** | Operability / rollback    | No safe rollback path; runbook/flag/kill-switch story absent for this change.         |
| `accessibility-i18n`      | **App**     | Accessibility & i18n      | a11y (roles/contrast/keyboard) or localization/RTL regressions.                       |
| `device-browser-compat`   | **App**     | Device / browser compat   | Breaks on a supported device, OS version, or browser matrix.                          |
| `semver-compatibility`    | **Library** | Semver / compatibility    | A breaking change ships without the major bump its consumers rely on.                 |
| `docs-as-deliverable`     | **Library** | Docs-as-deliverable       | Public surface changes but the docs/examples that _are_ the product don't.            |
| `portability`             | **Library** | Portability               | Assumes an environment (OS, runtime, arch) the library claims to support broadly.     |
| `plan-safety`             | **IaC**     | Plan-safety               | The `plan` hides a destroy/replace of a stateful resource.                            |
| `idempotency-convergence` | **IaC**     | Idempotency / convergence | Re-apply is not a no-op; drift or perpetual diffs.                                    |
| `secrets-in-state`        | **IaC**     | Secrets-in-state          | Secrets materialized into state/plan output in plaintext.                             |
| `cost-capacity`           | **IaC**     | Cost / capacity           | Provisions a size/count that blows cost or hits a quota ceiling.                      |

> Every other cell of the old per-type matrix is absorbed above — no
> leftover per-type code cells remain. When the software type is `unknown`,
> the spine runs alone and the supplements are recorded as skipped (unknown
> type), never guessed.

### 1.4 Spec / issue lenses

| ID                         | Lens                           | Failure it catches                                            |
| -------------------------- | ------------------------------ | ------------------------------------------------------------- |
| `completeness`             | **Completeness / gaps**        | Requirements or acceptance criteria simply missing.           |
| `ambiguity`                | **Ambiguity**                  | Two engineers build different things (split-implementer).     |
| `verifiability`            | **Verifiability**              | "Done" isn't objectively checkable.                           |
| `feasibility`              | **Feasibility**                | Can't be built with available access / tech / time.           |
| `scope-boundaries`         | **Scope boundaries**           | In vs. out of scope unstated → creep or under-build.          |
| `solution-leakage`         | **Solution leakage**           | Over-specifies _how_ instead of _what_.                       |
| `assumptions-dependencies` | **Assumptions & dependencies** | Unstated assumptions; blocking deps and ordering.             |
| `risk-control-surface`     | **Risk / control surface**     | Touches a security control, PII, or regulated flow unflagged. |

### 1.5 Design / RFC lenses

| ID                       | Lens                                  | Failure it catches                                      |
| ------------------------ | ------------------------------------- | ------------------------------------------------------- |
| `problem-framing`        | **Problem framing**                   | Solving the wrong problem, or problem never stated.     |
| `alternatives-tradeoffs` | **Alternatives & trade-offs**         | First idea presented as the only idea.                  |
| `architecture-soundness` | **Architecture soundness**            | Component boundaries, data flow — does it work?         |
| `interfaces`             | **Interfaces** (api/data/integration) | How it meets the rest of the world.                     |
| `scale-performance`      | **Scale & performance**               | Holds at target load?                                   |
| `security-trust-model`   | **Security / trust model**            | Threat model, trust boundaries.                         |
| `operability-migration`  | **Operability & migration**           | Rollout, reversibility, migration path.                 |
| `reversibility`          | **Reversibility**                     | One-way vs. two-way door — how much rigor is warranted. |

### 1.6 Cross-artifact (traceability) lenses

Review the **arrows**, along three questions: **fidelity** (downstream
realizes upstream), **discipline** (downstream adds nothing unauthorized),
**honesty** (what downstream learned is fed back).

| ID                          | Lens                          | Arrow              | Question   | Catches                                                      |
| --------------------------- | ----------------------------- | ------------------ | ---------- | ------------------------------------------------------------ |
| `conformance`               | **Conformance**               | spec → code        | fidelity   | Acceptance criterion claimed but not met.                    |
| `coverage`                  | **Coverage**                  | spec → code        | fidelity   | Part of the spec silently dropped (omission).                |
| `scope`                     | **Scope discipline**          | spec → code        | discipline | Code smuggled in _more_ than asked (addition).               |
| `divergence-justification`  | **Divergence justification**  | spec → code        | honesty    | Deviation deliberate and documented in the PR?               |
| `footprint-adherence`       | **Footprint adherence**       | spec → code        | discipline | Diff strays outside the spec's declared `## File Footprint`. |
| `acceptance-test-coverage`  | **Acceptance-test coverage**  | spec → tests       | fidelity   | A test that actually _proves_ each criterion?                |
| `architectural-conformance` | **Architectural conformance** | design → code      | fidelity   | Did the design's key decisions survive?                      |
| `decomposition-fidelity`    | **Decomposition fidelity**    | design → specs     | fidelity   | Child specs cover the design — no gaps/overlaps?             |
| `upstream-staleness`        | **Upstream staleness**        | code → spec/design | honesty    | Implementation revealed the plan was wrong — fed back?       |

`scope`'s ID intentionally does not read "scope-discipline" — it matches
[`verdict-schema.md`](./verdict-schema.md)'s already-canonical
`verdict.cross_artifact.scope` struct field name, which locked first; the ID
convention follows the schema, not the other way around.

Three lenses worth calling out:

- **Coverage vs. scope discipline are orthogonal** — one catches omission,
  the other addition. An autonomous agent fails both ways, so you want both.
- **Test integrity** moved to §1.7: it is gated on `tests_present` alone, not
  on a spec. Cheated-green looks identical to a real fix whether or not a spec
  exists; the evidence is the diff to the test files.
- **Footprint adherence** is presence-gated on the spec carrying a
  `## File Footprint` — like every cross-artifact lens it needs its upstream
  input to exist. It reads the changed paths against the declared footprint and
  grades: a changed path outside Creates ∪ Modifies ∪ Deletes → **drift**
  (scope creep); a changed path under **Must not touch** → **violation**
  (higher severity — an explicit boundary crossed); and — only when the review
  is handed a sibling-footprint/edge snapshot (the other in-flight issues'
  footprints plus their `blocks` edges) — a `modify` touch on a path another
  in-flight issue also `modify`s with no `blocks` edge ordering them →
  **unserialized conflict** (the edge the footprint implied is missing). Absent
  that snapshot the third sub-check is recorded **skipped**, never guessed.
  Advisory like every lens — it names the offending paths, never blocks.

**Failure-mode × software-type matrix** (read a column for a type's set; a
row for how one concern specializes):

| Failure-mode family      | Service                      | App                     | Library                               | IaC                            |
| ------------------------ | ---------------------------- | ----------------------- | ------------------------------------- | ------------------------------ |
| **Contract/interface**   | schema compat across deploys | UX / a11y contract      | public API + semver                   | module I/O stability           |
| **Robustness**           | retries / backpressure       | offline / flaky-net     | error model / reentrancy              | idempotency / convergence      |
| **Security**             | authz / SSRF / secrets       | XSS / token storage     | injection-safe defaults, supply chain | IAM / exposure / state secrets |
| **Perf/resource**        | throughput, pools            | perceived perf, bundle  | predictable cost, no surprise alloc   | cost / capacity                |
| **Operability**          | deploy/rollback/SLOs         | crash reporting / flags | consumer debuggability                | plan review / tagging          |
| **State/data integrity** | transactions / PII           | local state / cache     | thread-safety / statelessness         | state locking                  |

**Cautions:** each lens must be non-overlapping enough to earn its own pass;
adding lenses needs a _selection_ mechanism, not a bigger list (pick by
`artifact stage × software type × risk`); the author defines the domain
lenses, not the reviewer mid-flight; cross-artifact lenses take _two_ inputs
(paired-input handoff); spec/design review = parallel fan-out (Variant B), a
mutating design doc = iterative-convergence (Variant C).

### 1.7 Within-artifact test lens

| ID               | Lens               | Gate            | Question   | Catches                                     |
| ---------------- | ------------------ | --------------- | ---------- | ------------------------------------------- |
| `test-integrity` | **Test integrity** | `tests_present` | discipline | Assertions weakened/deleted to force green? |

It reads the diff to the test files against the diff to the code they cover.
A deleted or loosened assertion with no behaviour change that justifies it is
the finding; the `check` is the original assertion, restored. When a spec is
also present, `acceptance-test-coverage` (§1.6) still asks the fidelity
question; this lens asks only whether the tests got weaker.

### 1.8 Lens-specific drop tests

The [finding standard](./finding-standard.md) applies to every lens. Two
Layer-1 lenses produce, by their nature, the candidates it is designed to
drop, so their survivors are spelled out here.

**`scale-and-abuse`.** A finding names the input or caller pattern, the
resource that grows or the limit that is absent, and the failure it ends in
(exhaustion, cost, lockout, enumeration). "Might be slow under load" drops.
"`ingest()` appends every event to `buf` and nothing drains it on the error
path; a client retrying a 5xx grows it until OOM" survives, with the drain or
cap as the `fix`.

**`complexity-and-deletion`.** A finding names the construct (the abstraction,
option, parameter, copy or indirection), the evidence it is unneeded (zero
callers, one caller, a duplicate already in the codebase, a flag never read),
and the deletion as the `fix`. "Over-engineered" drops. A pure deletion
finding is `severity: minor` unless the construct hides a defect; the second
half of the lens, what in the touched code can now be removed because of this
change, is reported the same way. Breathing out belongs in the same PR.
