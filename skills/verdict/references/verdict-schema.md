# Verdict Schema — the canonical structured verdict object

> Reference content for the `verdict` skill. Edit here and
> re-vendor here. Companion to [`report-format.md`](./report-format.md),
> which specifies how this object is rendered into the human report.

## Purpose

`verdict` reviews any developer's work — a PR/diff, a spec/issue, a
design doc, or a cross-artifact pair — and emits a single **structured verdict
object**. That object is the **source of truth**. The human-readable markdown
report is a _pure render_ of it (see [`report-format.md`](./report-format.md)),
so the two can never drift: everything a reader sees in the report comes from a
field defined here, and nothing here is invented at render time.

The verdict is **advisory and carries no authority**. It is a critique with a
recommendation attached — never a gate, never an enforcement action, and **never
an approval**. Emitting a verdict does not permit, block, or merge anything;
approval always requires a human and whatever governance a repository already
runs. A downstream program _may_ read this object (that is the whole point of
making it machine-consumable), but the object grants it no power it did not
already have — see [Actionability](#actionability-what-a-consumer-may-and-may-not-do).

## Consumption contract (why this is an object, not prose)

The object is designed to be consumed **without parsing markdown**. Downstream
consumers — notably `factory-ingest` — read the fields directly:

- **Serialization is structured data**, not prose. JSON and YAML are both
  canonical and interchangeable; every example below is shown in YAML for
  readability and has an exact JSON equivalent. A consumer reads
  `verdict.human_review_recommendation.tier`, not a sentence in a report.
- **The report is derived, never the input.** No consumer should scrape the
  rendered report to recover a field; if a value matters to a machine, it lives
  in this object.
- **Enums list the known values for this contract version.** Every enumerated
  field below lists its complete set of values _for this version_. A consumer may
  handle those exhaustively, but **must tolerate an unknown future member with a
  safe default** rather than rejecting the object. Evolution is strictly
  **additive** (new optional fields, new enum members appended); existing field
  names, nesting, and enum members are never renamed or removed, so a consumer
  pinned to this contract keeps working. Enum additions are the reason unknown
  values must degrade safely rather than be switched on as if closed forever.
- **Absence is first-class, not an error.** A missing spec, missing tests, or
  unknown software type produces explicit values (`spec_present: false`,
  `not_evaluated`, `software_type: unknown`), never a crash and never a silent
  omission.

## Top-level shape

```yaml
header: { … } # what was reviewed and how (resolved facts + policy-derived depth)
verdict: { … } # the judgement: severity, confidence, recommendation, cross-artifact
findings: […] # ranked, grounded findings (may be empty)
coverage_manifest: […] # every lens's disposition: ran / skipped (+ why)
```

All four keys are always present. `findings` may be an empty array (a `clean`
verdict). `coverage_manifest` is never empty — it always accounts for every lens
the pipeline knows about.

---

## `header` — what was reviewed, and how

Resolved facts about the target plus the **policy-derived** depth. Depth is
derived by a deterministic rule from judged qualities (it is not itself
re-judged here); the header records the outcome and what raised it.

| Field             | Type                   | Values / shape                                                                                             | Meaning                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ----------------- | ---------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `target_ref`      | string                 | e.g. `PR #482`, `owner/repo@sha`, `TEAM-1686`, `path/to/`                                                  | Human-and-machine-readable handle for the reviewed artifact(s).                                                                                                                                                                                                                                                                                                                                                              |
| `code_present`    | boolean                | `true` / `false`                                                                                           | A code artifact (PR / branch / worktree / path) was resolved.                                                                                                                                                                                                                                                                                                                                                                |
| `spec_present`    | boolean                | `true` / `false`                                                                                           | A spec/issue artifact was resolved. Gates the cross-artifact lenses.                                                                                                                                                                                                                                                                                                                                                         |
| `spec_kind`       | enum                   | `none` \| `issue` \| `design`                                                                              | `none` when `spec_present` is false; `issue` when the spec ref is a tracker issue; `design` when it's a design/RFC doc. Selects §1.4 vs §1.5 of the lens catalog, and which lens feeds `verdict.cross_artifact.conformance` (see [below](#verdictcross_artifact)).                                                                                                                                                           |
| `tests_present`   | boolean                | `true` / `false`                                                                                           | Tests were present in the resolved code. Gates acceptance-test / test-integrity lenses.                                                                                                                                                                                                                                                                                                                                      |
| `software_type`   | enum                   | `service` \| `app` \| `library` \| `iac` \| `unknown`                                                      | Type of the code artifact; drives orphan-supplement lens selection. `unknown` selects the spine only.                                                                                                                                                                                                                                                                                                                        |
| `depth`           | enum                   | `skip` \| `quick` \| `standard` \| `deep`                                                                  | The review depth actually run, from the depth policy.                                                                                                                                                                                                                                                                                                                                                                        |
| `floored_by`      | array of enum, or `[]` | any of `risk` \| `blast_radius` \| `novelty` \| `mandated_lens`                                            | Which raise-only floor(s) lifted `depth` above its size×complexity base. `risk`/`blast_radius` are risk-map-composed (`risk_eff`/`blast_eff`, see [`depth-policy.md`](./depth-policy.md)); `mandated_lens` means a repo-mandated review lens matched the artifact and forced `depth` to at least `quick`, even from a `skip` base. Empty when none fired.                                                                    |
| `risk_map_layers` | object                 | `{ default: loaded \| invalid, org: loaded \| unavailable \| invalid, repo: loaded \| absent \| invalid }` | Which risk-map layers actually loaded before floors were composed (see [`override-resolution.md`](./override-resolution.md)). `org: unavailable` means no org bundle shipped the layer — the review ran on `default → repo` only and the report must say the org policy was **not loaded**. `unavailable`/`absent` are recorded facts, never an "empty layer"; any `invalid` stops the review before this object is emitted. |
| `variant`         | enum                   | `not-run` \| `single-pass` \| `parallel-fan-out` \| `iterative-convergence`                                | The critique variant depth selected: `skip`→`not-run`, `quick`→`single-pass`, `standard`→`parallel-fan-out`, `deep`→`iterative-convergence`.                                                                                                                                                                                                                                                                                 |

Notes:

- `depth` and `floored_by` are the outcome of a deterministic gated-floor rule
  over the judged qualities (`size`, `complexity`, `risk`, `blast_radius`,
  `novelty`) plus mandated-lens matching. Floors **only ever raise** depth.
  `floored_by` names which floors fired so the reader can see _why_ a small
  change still got a deep review (e.g. `blast_radius: org`) or still got a
  mandated lens run at all (`mandated_lens`).
- `variant` is fully determined by `depth`; it is recorded so the report can
  state which critique shape ran. `depth: skip` (the change was judged not worth
  a review pass) still emits a well-formed object — `variant: not-run`, no
  findings, and a coverage manifest whose entries are all `skipped`.
- `risk_map_layers` exists so a reader can never mistake "no org floor
  fired" for "the org policy was consulted". As of this version the
  `org` layer is `unavailable` on every install (no org bundle is
  published); when one ships, the field flips to `loaded` and nothing else in
  the schema changes.

---

## `verdict` — the judgement

Emitted **by synthesis** (it is the output of grounding + triage, not authored
ahead of time).

| Field                         | Type   | Values / shape                              | Meaning                                                                                                             |
| ----------------------------- | ------ | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `severity`                    | enum   | `clean` \| `minor` \| `major` \| `critical` | Worst severity among **confirmed** findings. `clean` ⇔ `findings` is empty.                                         |
| `confidence`                  | enum   | `low` \| `med` \| `high` \| `conflicting`   | Confidence in the **severity / findings** call. `conflicting` when parallel legs disagreed and were not reconciled. |
| `risk`                        | enum   | `low` \| `med` \| `high` \| `critical`      | Carried from categorize, optionally refined by the diff. Reused vocabulary.                                         |
| `blast_radius`                | enum   | `local` \| `module` \| `service` \| `org`   | Carried from categorize, optionally refined by the diff. Reused vocabulary.                                         |
| `human_review_recommendation` | object | see below                                   | The **only invented, neutral** field. How much human review this work warrants — a recommendation, not an action.   |
| `cross_artifact`              | object | see below                                   | Cross-artifact outcomes (`conformance` / `coverage` / `scope`), or a `not_evaluated` marker when no spec.           |

### `verdict.human_review_recommendation`

The neutral human-review gauge. Named `human_review_recommendation` (not
`review_importance` or any product-specific term) precisely so it carries no
governance framing — it is a _read_, not a _rule_.

| Field        | Type   | Values / shape                                          | Meaning                                                                                                                                 |
| ------------ | ------ | ------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `tier`       | enum   | `optional` \| `advisable` \| `important` \| `mandatory` | Ordinal recommendation for how much human attention this warrants.                                                                      |
| `reason`     | string | free text                                               | Why this tier — the worst dimension that set it (see below).                                                                            |
| `confidence` | enum   | `low` \| `med` \| `high`                                | Confidence in **this recommendation** (distinct from `verdict.confidence` — see [Confidence appears twice](#confidence-appears-twice)). |

- **Coarse action gloss** (for the reader only — the object never performs it):
  `optional`→"proceed", `advisable`/`important`→"eyeball", `mandatory`→"needs a
  human before proceeding".
- **Set by the worst dimension** across: reversibility & blast radius; spec
  fidelity & ambiguity; security & governance surface; change shape &
  verification.
- **Fail-safe.** When in doubt, the tier goes _higher_ and the recommendation
  `confidence` goes _lower_. A recommendation is never optimistic by default.
- On a foreign target with no pre-review estimate, the recommendation is
  computed diff-only with **no floor** (nothing to compose against).

### `verdict.cross_artifact`

Present in one of two mutually exclusive shapes. The cross-artifact dimensions
are **spec → code** judgements, so they require _both_ a spec and code to be
present; either absent produces the not-evaluated shape.

**Evaluated** (both spec and code were present — `header.spec_present: true` AND
`header.code_present: true`):

| Field         | Type | Values                         | Meaning (from the traceability lenses)                                |
| ------------- | ---- | ------------------------------ | --------------------------------------------------------------------- |
| `conformance` | enum | `pass` \| `concerns` \| `fail` | spec → code fidelity: are the acceptance criteria actually met?       |
| `coverage`    | enum | `pass` \| `concerns` \| `fail` | spec → code fidelity: was any part of the spec silently dropped?      |
| `scope`       | enum | `pass` \| `concerns` \| `fail` | spec → code discipline: was more smuggled in than the spec asked for? |

`conformance`'s source lens depends on `header.spec_kind`, without a third
schema shape: for `spec_kind: issue` it summarizes the spec→code
`conformance` lens (lens-catalog `ID: conformance`); for `spec_kind: design`
it instead summarizes the design→code `architectural-conformance` lens
(`ID: architectural-conformance`) — did the design's key decisions survive
into the code? Both cases still populate the same `conformance` field with
the same `pass`/`concerns`/`fail` tri-state; a consumer never needs to branch
on `spec_kind` to read this field. `coverage` and `scope` are unaffected —
they are always the spec→code lenses and only apply when `spec_kind: issue`
(a `design` spec has no acceptance-criteria list to check coverage/scope
against, so those two entries are recorded `skipped` with reason
`"spec_kind: design"` in the coverage manifest for a design-only pairing).

**Not evaluated** (a spec/code pair could not be formed):

| Field           | Type   | Values                 | Meaning                                                                                                                                                                                                                      |
| --------------- | ------ | ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `not_evaluated` | string | `no spec` \| `no code` | Why the spec → code dimensions could not be judged: `no spec` when `spec_present: false`; `no code` when a spec is present but `code_present: false` (a spec-only review). When both are absent, `no spec` takes precedence. |

The tri-state is uniform on purpose so a consumer can switch on it identically
across all three dimensions: `pass` = no cross-artifact concern found;
`concerns` = a non-blocking gap/addition worth a look (details in `findings`);
`fail` = a confirmed conformance/coverage/scope violation. Specific loci always
also appear as entries in `findings` under the matching lens.

---

## `findings[]` — ranked, grounded findings

Zero or more findings, already **verified** (unverifiable candidates are
dropped, never ranked) and **ordered** most-important first (by severity ×
likelihood × cost-to-fix × in-scope). The array order _is_ the ranking; the
renderer does not re-sort.

| Field              | Type              | Values / shape                         | Meaning                                                                                                                                                                                                           |
| ------------------ | ----------------- | -------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `lens`             | string            | an `ID` from the lens catalog          | Which single-focus lens surfaced this — the `ID` column value from [`lens-catalog.md`](./lens-catalog.md) (e.g. `correctness`, `security`, `conformance`), never the prose lens name.                             |
| `location`         | string            | e.g. `src/pay.ts:214`, `AC #3`, `§2.1` | Precise locus in the reviewed artifact.                                                                                                                                                                           |
| `failure_scenario` | string            | free text                              | The concrete way this goes wrong — inputs/state → wrong outcome. Not a vague concern.                                                                                                                             |
| `severity`         | enum              | `minor` \| `major` \| `critical`       | This finding's severity. (`clean` is not a finding severity — a clean review has none.)                                                                                                                           |
| `fix`              | string (optional) | free text                              | Suggested remediation, when one is clear. Omit when there is no confident fix to suggest.                                                                                                                         |
| `check`            | string (optional) | free text                              | The exact check that would settle the finding: a command, a test to write, a query, a thing to inspect. Used when there is no confident fix, or the finding depends on an environment the review cannot observe.  |
| `origin`           | enum (optional)   | `introduced` \| `pre-existing`         | Whether the failure occurs on the base too. Present only when `location` is in code and the target has a base (PR, branch, worktree diff); omitted for spec/design findings and path-only targets. Never guessed. |

`verdict.severity` equals the worst `severity` present here (or `clean` when the
array is empty), `pre-existing` findings included. Every finding carries `fix`,
`check`, or both (see [`finding-standard.md`](./finding-standard.md)).

---

## `coverage_manifest[]` — every lens's disposition

The **honesty guarantee**: one entry per lens the pipeline considered, so "no
findings" can never be mistaken for "not checked." Always non-empty.

| Field    | Type              | Values / shape                                                               | Meaning                                                                                                                                    |
| -------- | ----------------- | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `lens`   | string            | an `ID` from the lens catalog                                                | The lens this entry accounts for — the `ID` column value from [`lens-catalog.md`](./lens-catalog.md), the join key with `findings[].lens`. |
| `state`  | enum              | `ran-clean` \| `ran-with-findings` \| `skipped`                              | Whether the lens ran and what it produced.                                                                                                 |
| `reason` | string (optional) | e.g. `no spec`, `no code`, `no tests`, `unknown type`, `depth-gated (quick)` | **Required when `state: skipped`**; omit otherwise. Why it was skipped.                                                                    |

`ran-with-findings` entries correspond to one or more `findings[]` under the
same `lens`. `skipped` always carries a `reason`.

---

## Vocabulary policy

Names that travel across review tools are **reused** so the object reads the same
as the rest of the ecosystem; the one place a neutral name is **invented** is the
human-review gauge, to keep any product/governance framing out of the interface.

| Name                          | Origin       | Where it appears                                                   |
| ----------------------------- | ------------ | ------------------------------------------------------------------ |
| `severity`                    | reused       | `verdict.severity`, `findings[].severity`                          |
| `confidence`                  | reused       | `verdict.confidence`, `human_review_recommendation.confidence`     |
| `risk`                        | reused       | `verdict.risk` (floor input via `header.floored_by`)               |
| `blast_radius`                | reused       | `verdict.blast_radius` (floor input via `header.floored_by`)       |
| `complexity`                  | reused       | categorize quality → feeds `header.depth` (base of the depth rule) |
| `size`                        | reused       | categorize quality → feeds `header.depth` (base of the depth rule) |
| `mandated_lens`               | **invented** | `header.floored_by` — repo-mandated lens match, depth floor        |
| `risk_map_layers`             | **invented** | `header.risk_map_layers` — which risk-map layers actually loaded   |
| `human_review_recommendation` | **invented** | `verdict.human_review_recommendation` — the neutral gauge          |
| `check`                       | **invented** | `findings[].check` — the check that settles a finding              |
| `origin`                      | **invented** | `findings[].origin` — `introduced` vs `pre-existing` on the base   |

`complexity` and `size` are the two effort qualities that form the base of the
depth rule (`base_from(size, complexity)`); they are reused vocabulary and are
reflected in the object through `header.depth`. `risk`, `blast_radius`,
`novelty`, and `mandated_lens` are the raise-only floors named in
`header.floored_by`; `risk` and `blast_radius` also surface directly in
`verdict` (as their risk-map-composed effective values).

## Confidence appears twice

`confidence` is deliberately present in **two** places with **two** different
meanings — this is a designed feature, not duplication:

1. `verdict.confidence` — "how sure is the **severity / findings** call?"
   (includes `conflicting` when legs disagreed).
2. `verdict.human_review_recommendation.confidence` — "how sure is the
   **recommendation** that a human is / isn't needed?"

They diverge routinely: a review can be _highly_ confident about a set of minor
findings yet _not_ confident about whether a human must look
(`verdict.confidence: high`, `human_review_recommendation.confidence: low`).

**The [actionability seam](#actionability-what-a-consumer-may-and-may-not-do)
reads the _recommendation's_ confidence** —
`human_review_recommendation.confidence`, **not** `verdict.confidence`. A
consumer weighing whether to spend a discretionary human glance must attach to
the confidence _of the recommendation_, because that is the value calibrated to
the "is a human needed?" question. Reading `verdict.confidence` there is a bug.

## Actionability: what a consumer may and may not do

A downstream program may read `human_review_recommendation` (its `tier` and its
own `confidence`) to decide how to spend **discretionary, non-required** human
attention — for example, whether to route a low-tier, high-recommendation-
confidence change past an _optional_ courtesy glance.

It **must never** use this object to bypass, skip, downgrade, or shortcut a
**required** governance review. The verdict is advisory; it confers no authority.
Any review that a repository, org policy, or code-ownership rule _requires_ is
outside this object's reach and stays mandatory regardless of what tier or
confidence this object reports. The seam is a place to _add_ optional scrutiny,
never to _remove_ mandated scrutiny.

---

## Worked example — code + spec, standard depth

```yaml
header:
  target_ref: "PR #482 (owner/repo@a1b2c3d)"
  code_present: true
  spec_present: true
  spec_kind: issue
  tests_present: true
  software_type: service
  depth: standard
  floored_by: [risk]
  risk_map_layers: { default: loaded, org: unavailable, repo: absent }
  variant: parallel-fan-out
verdict:
  severity: major
  confidence: high
  risk: high
  blast_radius: service
  human_review_recommendation:
    tier: important
    reason: "Touches the auth trust boundary; one confirmed authz gap on a service-wide path."
    confidence: med
  cross_artifact:
    conformance: concerns
    coverage: pass
    scope: pass
findings:
  - lens: security
    location: "src/auth/session.ts:88"
    failure_scenario: "Expired refresh token is accepted because expiry is compared as strings; a stale token grants a live session."
    severity: major
    fix: "Compare parsed timestamps, not raw strings; add a boundary test at exactly expiry."
    origin: introduced
  - lens: conformance
    location: "AC #4"
    failure_scenario: "Acceptance criterion 4 (rate-limit on refresh) is claimed done but no limiter is wired on the refresh path."
    severity: minor
    check: "grep the refresh handler and its middleware chain for a limiter; if none, AC #4 is unmet."
coverage_manifest:
  - lens: correctness
    state: ran-clean
  - lens: clarity
    state: ran-clean
  - lens: edge-cases
    state: ran-with-findings
  - lens: security
    state: ran-with-findings
  - lens: complexity-and-deletion
    state: ran-clean
  - lens: scale-and-abuse
    state: ran-clean
  - lens: test-integrity
    state: ran-clean
  - lens: conformance
    state: ran-with-findings
  - lens: coverage
    state: ran-clean
  - lens: scope
    state: ran-clean
  - lens: acceptance-test-coverage
    state: ran-clean
  - lens: rolling-deploy-compat
    state: ran-clean
  - lens: operability-rollback
    state: ran-clean
```

## Worked example — foreign code, no spec, degraded

```yaml
header:
  target_ref: "otherteam/service@9f0e1d2"
  code_present: true
  spec_present: false
  spec_kind: none
  tests_present: false
  software_type: unknown
  depth: quick
  floored_by: []
  risk_map_layers: { default: loaded, org: unavailable, repo: absent }
  variant: single-pass
verdict:
  severity: minor
  confidence: med
  risk: low
  blast_radius: module
  human_review_recommendation:
    tier: advisable
    reason: "Diff-only read (no spec, no tests); one clarity concern, low familiarity with the code."
    confidence: low
  cross_artifact:
    not_evaluated: "no spec"
findings:
  - lens: clarity
    location: "handlers/webhook.go:132"
    failure_scenario: "Nested error handling silently swallows a downstream 5xx; a failed delivery looks successful in logs."
    severity: minor
    fix: "Return/annotate the downstream error instead of discarding it."
    origin: pre-existing
coverage_manifest:
  - lens: correctness
    state: ran-clean
  - lens: clarity
    state: ran-with-findings
  - lens: edge-cases
    state: ran-clean
  - lens: security
    state: ran-clean
  - lens: complexity-and-deletion
    state: ran-with-findings
  - lens: scale-and-abuse
    state: ran-clean
  - lens: test-integrity
    state: skipped
    reason: "no tests"
  - lens: conformance
    state: skipped
    reason: "no spec"
  - lens: coverage
    state: skipped
    reason: "no spec"
  - lens: scope
    state: skipped
    reason: "no spec"
  - lens: acceptance-test-coverage
    state: skipped
    reason: "no tests"
  - lens: type-supplements
    state: skipped
    reason: "unknown type"
```

## JSON equivalence

YAML and JSON are interchangeable serializations of the same object. The first
worked example, as JSON:

```json
{
  "header": {
    "target_ref": "PR #482 (owner/repo@a1b2c3d)",
    "code_present": true,
    "spec_present": true,
    "spec_kind": "issue",
    "tests_present": true,
    "software_type": "service",
    "depth": "standard",
    "floored_by": ["risk"],
    "risk_map_layers": {
      "default": "loaded",
      "org": "unavailable",
      "repo": "absent"
    },
    "variant": "parallel-fan-out"
  },
  "verdict": {
    "severity": "major",
    "confidence": "high",
    "risk": "high",
    "blast_radius": "service",
    "human_review_recommendation": {
      "tier": "important",
      "reason": "Touches the auth trust boundary; one confirmed authz gap on a service-wide path.",
      "confidence": "med"
    },
    "cross_artifact": {
      "conformance": "concerns",
      "coverage": "pass",
      "scope": "pass"
    }
  },
  "findings": [
    {
      "lens": "security",
      "location": "src/auth/session.ts:88",
      "failure_scenario": "Expired refresh token is accepted because expiry is compared as strings; a stale token grants a live session.",
      "severity": "major",
      "fix": "Compare parsed timestamps, not raw strings; add a boundary test at exactly expiry.",
      "origin": "introduced"
    },
    {
      "lens": "conformance",
      "location": "AC #4",
      "failure_scenario": "Acceptance criterion 4 (rate-limit on refresh) is claimed done but no limiter is wired on the refresh path.",
      "severity": "minor",
      "check": "grep the refresh handler and its middleware chain for a limiter; if none, AC #4 is unmet."
    }
  ],
  "coverage_manifest": [
    { "lens": "correctness", "state": "ran-clean" },
    { "lens": "clarity", "state": "ran-clean" },
    { "lens": "edge-cases", "state": "ran-with-findings" },
    { "lens": "security", "state": "ran-with-findings" },
    { "lens": "conformance", "state": "ran-with-findings" },
    { "lens": "coverage", "state": "ran-clean" },
    { "lens": "scope", "state": "ran-clean" },
    { "lens": "acceptance-test-coverage", "state": "ran-clean" },
    { "lens": "rolling-deploy-compat", "state": "ran-clean" },
    { "lens": "operability-rollback", "state": "ran-clean" }
  ]
}
```
