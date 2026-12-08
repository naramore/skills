# Report Format — rendering the verdict object

> Reference content for the `verdict` skill. Edit
> there and re-vendor here. Companion to
> [`verdict-schema.md`](./verdict-schema.md), which defines the object this
> renders.

## Purpose

The human-readable report is a **pure function of the verdict object**:

```
report = render(verdict_object)
```

The object defined in [`verdict-schema.md`](./verdict-schema.md) is the source
of truth; the report is a projection of it into markdown. This is the hard
constraint that keeps the machine interface and the human interface from ever
drifting:

- **Nothing appears in the report that is not a field of the object.** No
  re-judging, no re-ranking, no new severities, no summarizing that adds
  information. The renderer formats; it does not think.
- **Every field of the object appears in exactly one section of the report.**
  The report is _total_ over the object — see the
  [field-coverage map](#field-coverage-map-totality-check).
- **The report is derived, never authoritative.** Consumers that need a value
  read it from the object (see the schema's consumption contract), never by
  scraping this markdown.

The report is **advisory**. It states a recommendation; it does not act on one.

## The four sections

The report is exactly four sections, in this order, each mapped to object
fields:

```
1. HEADER            ← header.*
2. VERDICT           ← verdict.*
3. FINDINGS          ← findings[]  (in array order = rank order)
4. COVERAGE MANIFEST ← coverage_manifest[]
```

### 1. HEADER ← `header`

Renders the resolved facts and the policy-derived depth. Field mapping:

| Report element               | Object field(s)                                                                          |
| ---------------------------- | ---------------------------------------------------------------------------------------- |
| Target                       | `header.target_ref`                                                                      |
| Present: code / spec / tests | `header.code_present`, `header.spec_present`, `header.spec_kind`, `header.tests_present` |
| Software type                | `header.software_type`                                                                   |
| Depth (+ what floored it)    | `header.depth`, `header.floored_by`                                                      |
| Variant run                  | `header.variant`                                                                         |
| Risk-map layers loaded       | `header.risk_map_layers`                                                                 |

Rendering rules:

- Booleans render as present/absent (e.g. `code ✓ · spec ✓ · tests ✗`).
- When `spec_present` is true, append `header.spec_kind` in parentheses after
  the spec mark, e.g. `code ✓ · spec ✓ (issue) · tests ✓` or
  `spec ✓ (design)`; when `spec_present` is false, `spec_kind` is `none` and
  is not separately rendered (the `✗` already says everything).
- When `floored_by` is empty, render depth alone; when non-empty, append the
  floor(s), e.g. `standard (floored by: risk)`.
- `software_type: unknown` renders as `unknown` — never omitted.
- `risk_map_layers` renders every layer with its status, e.g.
  `default ✓ · org ✗ (unavailable — org policy not loaded) · repo ✗ (absent)`.
  `org: unavailable` is **always** spelled out as "org policy not
  loaded" — never collapsed into a bare ✗ and never omitted when the layer
  didn't load, so a reader can't mistake "no org floor fired" for "the
  org policy was consulted".

### 2. VERDICT ← `verdict`

The judgement line(s). Field mapping:

| Report element                 | Object field(s)                                                                                                                         |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| Severity                       | `verdict.severity`                                                                                                                      |
| Confidence (in the severity)   | `verdict.confidence`                                                                                                                    |
| Risk · blast radius            | `verdict.risk`, `verdict.blast_radius`                                                                                                  |
| Human-review recommendation    | `verdict.human_review_recommendation.tier`                                                                                              |
| — its confidence               | `verdict.human_review_recommendation.confidence`                                                                                        |
| — its reason                   | `verdict.human_review_recommendation.reason`                                                                                            |
| Conformance / coverage / scope | `verdict.cross_artifact.conformance` / `.coverage` / `.scope`                                                                           |
| — or                           | `verdict.cross_artifact.not_evaluated` (renders as `not evaluated: <reason>`, e.g. `not evaluated: no spec` / `not evaluated: no code`) |

Rendering rules:

- **The recommendation is a field, never an action.** The report _displays_ the
  tier (`optional` / `advisable` / `important` / `mandatory`) with its own
  confidence and reason. It does not proceed, block, request, or perform
  anything. A reader may act on it; the report does not.
- Show **both** confidences distinctly and labelled, because they mean different
  things (see the schema's "Confidence appears twice"): the severity confidence
  sits with severity; the recommendation confidence sits with the
  recommendation. Do not collapse them into one number.
- When `cross_artifact` carries `not_evaluated`, render that single line (with
  its reason) in place of the three dimensions — never render blank or `pass` for
  an unevaluated dimension.
- `conformance`'s source lens depends on `header.spec_kind` (spec→code
  `conformance` lens for `issue`, design→code `architectural-conformance`
  lens for `design`), but the report renders the same `conformance` field
  either way — never branch the rendering on `spec_kind`.

### 3. FINDINGS ← `findings[]`

Ranked, grounded findings **in array order** — the object is already sorted
most-important-first; the renderer preserves that order and never re-sorts.

Per finding, field mapping:

| Report element      | Object field                   |
| ------------------- | ------------------------------ |
| Lens                | `findings[i].lens`             |
| Location            | `findings[i].location`         |
| Origin (if present) | `findings[i].origin`           |
| Failure scenario    | `findings[i].failure_scenario` |
| Severity            | `findings[i].severity`         |
| Fix (if present)    | `findings[i].fix`              |
| Check (if present)  | `findings[i].check`            |

Rendering rules:

- Preserve order exactly; do not group, re-rank, or filter.
- `fix`, `check` and `origin` are optional — render each only when the field is
  present. `origin` renders inline after the location (`— pre-existing`);
  `introduced` may be rendered or omitted, since it is the default reading.
- An empty `findings` array renders as an explicit "No findings" line (paired
  with `verdict.severity: clean`), never an empty section.

### 4. COVERAGE MANIFEST ← `coverage_manifest[]`

One line per lens — the honesty guarantee that "no findings" is never confused
with "not checked."

| Report element | Object field                  |
| -------------- | ----------------------------- |
| Lens           | `coverage_manifest[i].lens`   |
| State          | `coverage_manifest[i].state`  |
| Reason (skips) | `coverage_manifest[i].reason` |

Rendering rules:

- Render every entry — this section is never truncated.
- `ran-clean` and `ran-with-findings` render without a reason; `skipped` always
  renders with its `reason` (`no spec`, `no code`, `no tests`, `unknown type`,
  `depth-gated (…)`).

## Field-coverage map (totality check)

Every field of the verdict object lands in exactly one report section. This table
_is_ the anti-drift proof: if a field exists in the schema, it has a home here;
if the report shows something, it traces to a field.

| Object field                                                                      | Report section    |
| --------------------------------------------------------------------------------- | ----------------- |
| `header.target_ref`                                                               | HEADER            |
| `header.code_present` / `spec_present` / `spec_kind` / `tests_present`            | HEADER            |
| `header.software_type`                                                            | HEADER            |
| `header.depth` / `header.floored_by`                                              | HEADER            |
| `header.variant`                                                                  | HEADER            |
| `header.risk_map_layers`                                                          | HEADER            |
| `verdict.severity`                                                                | VERDICT           |
| `verdict.confidence`                                                              | VERDICT           |
| `verdict.risk` / `verdict.blast_radius`                                           | VERDICT           |
| `verdict.human_review_recommendation.tier`                                        | VERDICT           |
| `verdict.human_review_recommendation.reason`                                      | VERDICT           |
| `verdict.human_review_recommendation.confidence`                                  | VERDICT           |
| `verdict.cross_artifact.*`                                                        | VERDICT           |
| `findings[].lens / location / origin / failure_scenario / severity / fix / check` | FINDINGS          |
| `coverage_manifest[].lens / state / reason`                                       | COVERAGE MANIFEST |

## Worked example

Rendering the schema's first worked example (code + spec, standard depth). This
report contains no value not present in that object:

```
verdict — advisory verdict

HEADER
  Target:    PR #482 (owner/repo@a1b2c3d)
  Present:   code ✓ · spec ✓ (issue) · tests ✓
  Type:      service
  Depth:     standard (floored by: risk)
  Variant:   parallel-fan-out

VERDICT
  Severity:        major   (confidence: high)
  Risk · blast:    high · service
  Human review:    important   (confidence: med)
    reason: Touches the auth trust boundary; one confirmed authz gap on a
            service-wide path.
  Cross-artifact:  conformance: concerns · coverage: pass · scope: pass

FINDINGS (2, ranked)
  1. [major] security — src/auth/session.ts:88
       Expired refresh token is accepted because expiry is compared as strings;
       a stale token grants a live session.
       fix: Compare parsed timestamps, not raw strings; add a boundary test at
            exactly expiry.
  2. [minor] conformance — AC #4
       Acceptance criterion 4 (rate-limit on refresh) is claimed done but no
       limiter is wired on the refresh path.
       check: grep the refresh handler and its middleware chain for a limiter;
              if none, AC #4 is unmet.

COVERAGE MANIFEST
  correctness                ran-clean
  clarity                    ran-clean
  edge-cases                 ran-with-findings
  security                   ran-with-findings
  conformance                ran-with-findings
  coverage                   ran-clean
  scope                      ran-clean
  acceptance-test-coverage   ran-clean
  rolling-deploy-compat      ran-clean
  operability-rollback       ran-clean
```

The exact glyphs, column widths, and labels are presentation details a renderer
may vary; what is fixed is the four-section structure, the field mapping, and the
rule that no content originates outside the object.

## Two delivery interfaces, same content

The rendered report has two delivery surfaces. Both project the **same object**;
neither adds authority.

1. **Operator report** — the four-section report above, shown to whoever ran the
   review.
2. **PR posting (optional)** — the **complete four-section `render(object)`**
   posted as the summary comment, so a PR reader recovers the same content as the
   operator report (HEADER facts and the COVERAGE MANIFEST included — the "same
   content" and totality guarantees hold on both surfaces). An implementation
   **may additionally** mirror `findings[]` as inline comments at each finding's
   `location` when that location maps to a line in the diff; the inline comments
   are a convenience mirror, never a replacement for the full render. This is
   **optional** and is **never an approval**: posting a comment is not a review
   sign-off, not a merge, and not a gate. It records the advisory verdict where
   the code lives; it changes no PR state and grants no permission.

## Neutral actionability seam

`verdict` documents only the **seam** — the point at which a downstream
program _may_ read the verdict — not any particular consumer.

- A consumer **may** read `verdict.human_review_recommendation` (its `tier` and
  its own `confidence`) to decide how to allocate **discretionary,
  non-required** human attention — e.g. whether a low-tier, high-recommendation-
  confidence change warrants an optional courtesy glance.
- The seam reads the **recommendation's** confidence
  (`human_review_recommendation.confidence`), **not** `verdict.confidence` —
  because that is the value calibrated to "is a human needed?" (see the schema's
  "Confidence appears twice").
- A consumer **must never** use the verdict to bypass, skip, downgrade, or
  shortcut a **required** governance review. The verdict is advisory and confers
  no authority. Any review a repository, org policy, or code-ownership rule
  _requires_ stays mandatory regardless of tier or confidence. The seam only
  ever _adds_ optional scrutiny; it never _removes_ mandated scrutiny.
- Building an actual consumer is a separate, later decision outside this
  reference; here we specify only that the seam exists and what reading it may
  and may not justify.
