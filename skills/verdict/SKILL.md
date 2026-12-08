---
name: verdict
description: >-
  Advisory, artifact-driven review pipeline: point it at any code (PR/branch/
  worktree/path), spec (tracker issue, or a design/spec doc), or both
  together, and it runs a five-stage pipeline (Categorize → Critique →
  Synthesize → Verdict → Report) that emits a structured verdict object, then
  renders a report from it. Invoke as `/verdict [TARGET...]
  [--post-pr]` — TARGET is auto-resolved (arg → worktree TASK.md → branch)
  when omitted; absence of any artifact (no spec, no tests, unknown type) is
  first-class, never an error. Load for "review this PR", "is TEAM-42 ready to
  dispatch", "vet this spec/diff/design", "what's the risk on this change".
  Depth (quick/standard/deep) is policy-derived from size/complexity plus
  raise-only risk/blast-radius/novelty floors — never an operator dial, never
  an AI mood call. Advisory only: never a gate, never an approval, never
  mutates the target or any tracker; `--post-pr` only posts a comment mirroring
  the report, and even that is never a review sign-off.
metadata:
  version: "1.5.0"
---

# verdict

Turn "is this ready?" into a structured answer instead of a vibe. Point
`verdict` at code, a spec, or both, and it runs a fixed five-stage
pipeline that ends in one artifact: a **verdict object** — `header`,
`verdict`, `findings[]`, `coverage_manifest[]` — with a markdown report
rendered from it, never authored independently of it.

```
report = render(verdict_object)
```

Nothing in the report says anything the object doesn't already say. The
object is what a caller reads if it wants to act on the result; the report
is what a human reads.

## When to use

- "Review this PR" / "review this diff" — code only.
- "Is TEAM-42 ready to dispatch?" / "vet this spec" — spec only, before
  implementation exists.
- "Does this PR actually do what TEAM-1234 asked for?" — code **and** spec
  together, unlocking the cross-artifact (traceability) lenses.
- "Vet this design doc" — a design/RFC target, reviewed on its own lens set.

This skill reviews **any** artifact a caller points it at — a PR from this
repo, a foreign repo, a spec from another team's process, a design doc that
never went near this codebase. It carries no assumption about how the
artifact got here or what produced it.

## Invocation

```
/verdict [TARGET...] [--post-pr]
```

A `TARGET` is either a **code** ref or a **spec** ref; pass one, both, or
none:

| Target kind | Recognized as                                                                                                 |
| ----------- | ------------------------------------------------------------------------------------------------------------- |
| **code**    | a PR reference (`#482`, a PR URL, `owner/repo#482`), a branch name, a worktree path, or a file/directory path |
| **spec**    | an issue ID shaped like `[A-Z]{2,}-[0-9]+` (a tracker issue key), or a path to a design/spec doc              |

Passing one of each (`/verdict PR#482 TEAM-1686`) reviews them
**together**, unlocking the cross-artifact lenses (conformance, coverage,
scope discipline, divergence justification, and — when tests are also
present — acceptance-test coverage and test integrity). Passing only one
reviews that artifact alone.

**Auto-resolve, when `TARGET` is omitted** (first hit wins):

1. A `TASK.md` in the current worktree, if one exists (dropped there by
   whatever orchestrating tool populated the worktree) — parse an issue ID
   from its title for the **spec** ref; the current worktree's diff supplies
   the **code** ref.
2. Else the current branch name, parsed for an issue-ID pattern, supplies the
   **spec** ref if one resolves; the current worktree's diff still supplies
   the **code** ref.
3. Whatever doesn't resolve is simply **absent** — recorded as
   `code_present: false` / `spec_present: false` in the header, never a
   blocking error.

**Genuinely nothing to review** (no `TARGET` given, no diff in the worktree,
no spec resolves from either fallback) is the one case that stops and asks
for a `TARGET` — there is nothing to categorize.

`--post-pr` (default off) additionally posts the full four-section render as
a PR comment, when the code target is a PR. See
[Report](#5-report--rendered-from-the-object) — this is optional and is
**never** an approval, sign-off, or gate.

## The five stages

### 1. Categorize

**1a. Target assembly** (facts, not judgement): `code_present`,
`spec_present`, `spec_kind` (`issue` when the spec ref is a tracker
issue, `design` when it's a design/RFC doc path, `none` when
`spec_present` is false — selects §1.4 vs §1.5 lenses in the catalog),
`tests_present` (tests exist in the **resolved code** — the pre-existing
suite and/or tests this diff adds; not merely "the diff touches a test
file", which would both miss untouched pre-existing tests and
false-positive on an unrelated test-file edit), `software_type` (inferred
from paths/manifests — `service` / `app` / `library` / `iac` / `unknown`,
operator-overridable). Absence of any of these is a valid, recorded fact,
not a problem to solve.

**1b. Five qualities**, scored per
[`references/depth-policy.md`](references/depth-policy.md): `size`
(mechanical), `complexity` (AI-judged, orthogonal to risk), `risk`
(AI-judged), `novelty` (mechanical where history exists, else AI-judged),
`blast_radius` (AI-judged).

`risk` and `blast_radius` additionally compose a **raise-only floor** from the
resolved risk-map (default → org → repo), matched per touched file:
`risk_eff = max(risk_model, map_floor.risk)` / `blast_eff = max(blast_model,
map_floor.blast_radius)`. The model still judges cold (ZFC); the map only
raises; fired map floors append to `header.floored_by`. Depth derivation
(1c) and `verdict.risk`/`verdict.blast_radius` consume `risk_eff`/`blast_eff`
— never the raw model judgement — so a mapped floor can't be silently
bypassed. See references/depth-policy.md and references/risk-map.default.md.

**Layer resolution is recorded, never assumed.** Before composing floors,
resolve each risk-map layer and record its status in
`header.risk_map_layers` (`default` / `org` / `repo`, see
[`references/verdict-schema.md`](references/verdict-schema.md)):

- `default` — `references/risk-map.default.md` inside this bundle. Always
  present in a valid install.
- `org` — the org layer, resolved from
  `references/risk-map.org.md` inside the installed bundle. **This version ships no org layer** (none has been published yet), so on
  every current install — Cursor, Pi, `~/.agents` — the expected status
  is `unavailable`. That is a recorded absence, exactly like "no spec" or
  "unknown type": the review **runs** with `default → repo` floors only, the
  header says `org: unavailable`, and the report states that the
  org policy was **not loaded**. It is never rendered as a loaded layer
  with zero entries. When an org layer does ship the file, it is
  `loaded` and its floors compose like any other layer.
- `repo` — `brain/risk/` + `brain/review/` in the reviewed repo; `absent`
  when the repo has none (most repos).

A layer that is **present but invalid** (malformed entry, failed validation,
declared stale) is a different thing from an unpublished one: stop and report
the broken layer rather than guess at its floors — the fail-closed clause in
[`references/override-resolution.md`](references/override-resolution.md)
applies to a layer that exists and cannot be trusted, and to the
`check-risk-map` CI gate; it does not turn an advisory review into a gate
that refuses to run because a not-yet-published asset is missing.

**1c. Depth derivation** — **policy, not judgement.** Full table and the
raise-only floor rules live in
[`references/depth-policy.md`](references/depth-policy.md):

```
depth = base_from(size, complexity)          # skip | quick | standard | deep
if risk_eff == high | critical:  depth = max(depth, standard)
if blast_eff == org:              depth = deep
if novelty == novel:              depth = max(depth, standard)
if mandated_lens_matches:         depth = max(depth, quick)
# floors only raise, never lower
```

`risk_eff`/`blast_eff` (Stage 1b, risk-map-composed) — never the raw model
judgement — feed the first two floors. Every floor that fired is recorded in
`header.floored_by`. There is no operator `--depth` flag — depth is computed,
never dialed.

**1d. Lens selection**, per
[`references/lens-catalog.md`](references/lens-catalog.md): the universal
spine (base four + Layer-1 promotions) always runs; orphan type-supplements
run only when `depth ≥ standard` **and** `software_type` is known;
cross-artifact lenses are gated purely on artifact **presence**
(`spec_present` → conformance/coverage/scope/divergence;
`spec_present` **and** the spec declaring a `## File Footprint` →
footprint-adherence; `spec_present` **and** `tests_present` →
acceptance-test-coverage; `tests_present` alone → test-integrity, §1.7) — never on depth. `spec_kind` picks _which_ within-artifact
lens set §1d gates on the spec slot — §1.4 spec lenses for `issue`, §1.5
design lenses for `design` — and which cross-artifact lens feeds
`verdict.cross_artifact.conformance`: the spec→code `conformance` lens for
`issue`, the design→code `architectural-conformance` lens for `design` (see
[`references/verdict-schema.md`](references/verdict-schema.md) for how the
two roll up into the same summary field).

Mandated review lenses from the resolved `brain/review/` layer raise `depth`
to at least `quick` before variant and lens selection — even when the base
depth would otherwise be `skip` — so a matching mandated lens always runs
regardless of how small the artifact looks; this floor is recorded in
`header.floored_by` alongside the risk-map floors (see
references/depth-policy.md). A repo may additionally add advisory lenses,
still subject to depth×type×risk selection, but a mandated lens may not be
removed — the review-side analogue of "floors only raise."

### 2. Critique

Adversarial, fan-out, max-recall: each leg owns exactly **one lens**, assumes
the worst, and cites evidence for every claim. Depth sets the variant (see
[`rule-of-five`'s parallel-review reference](../rule-of-five/references/parallel-review.md)
for what each one actually runs):

| Depth      | Variant               | Shape                                                                        |
| ---------- | --------------------- | ---------------------------------------------------------------------------- |
| `quick`    | single-pass           | one careful pass over the spine lenses                                       |
| `standard` | parallel-fan-out      | Variant B — independent legs, one per lens, explicit synthesis               |
| `deep`     | iterative-convergence | Variant C — fan-out repeated to convergence, capped at a **4-round ceiling** |

`deep`'s ceiling is fixed at **4 rounds**, matching
[`rule-of-five`'s adversarial convergence-ceiling convention](../rule-of-five/references/parallel-review.md#variant-c-iterative-convergence-with-severity-gate)
— the cap is chosen before the run, not tuned mid-loop. At round 4, stop
regardless of convergence state: emit whatever findings grounded down,
record `verdict.confidence: conflicting` for any dimension the legs still
disagree on, and let `human_review_recommendation` carry the unresolved
disagreement forward (never loop past the cap chasing convergence).

For `standard`/`deep`, dispatch **general-purpose** subagents for each
lens leg — never a custom `agentType`; it isn't guaranteed to exist and the
dispatch will error. Each leg is read-only: it returns findings, this skill
assembles and synthesizes.

Every leg, at every depth, reads the whole function and its callers, not
only the changed lines, and asks what should have changed but did not:
callers, tests, config, docs.

### 3. Synthesize

Pragmatic, max-precision, in this order:

1. **Ground down** — verify each finding independently against the drop
   test in [`finding-standard.md`](references/finding-standard.md): exact
   location, concrete failure the surrounding code does not already rule
   out, and a `fix` or a `check`. A finding that fails is **dropped**, not
   ranked low; one that is only a convention, a style preference, a
   "possible" issue, or an accepted trade-off is dropped too. Label code
   findings `introduced` or `pre-existing` when the base is in view.
2. **Dedup / resolve** — collapse legs that found the same thing; resolve
   contradictions between legs.
3. **Ground out (triage)** — classify what survives by
   severity × likelihood × cost-to-fix × in-scope.
4. **Rank** — order the survivors most-important-first. This order becomes
   the `findings[]` array order; nothing re-sorts it later.

### 4. Verdict

Synthesis **emits** the verdict object — it is not authored ahead of time
and not a separate step from synthesis. Full field-by-field schema,
vocabulary policy, the two worked examples, and the "confidence appears
twice" / actionability rules live in
[`references/verdict-schema.md`](references/verdict-schema.md). Highlights:

- `header`, `verdict`, `findings[]`, `coverage_manifest[]` are **always**
  present, even when a section is empty or degraded.
- `verdict.human_review_recommendation` is the one invented field
  (`tier`/`reason`/its own `confidence`) — everything else reuses the
  traveling vocabulary (`severity`, `confidence`, `risk`, `blast_radius`).
- **Confidence appears twice, deliberately.** `verdict.confidence` answers
  "how sure is the severity call?"; `human_review_recommendation.confidence`
  answers "how sure is the human-review call?" A downstream reader deciding
  whether to allocate optional human attention reads the **recommendation's**
  confidence, never `verdict.confidence`.
- `coverage_manifest[]` is the honesty guarantee: one entry per lens
  considered (`ran-clean` / `ran-with-findings` / `skipped` + a required
  `reason` when skipped), so "no findings" is never mistaken for "not
  checked." It is **never empty.**

### 5. Report — rendered from the object

`report = render(verdict_object)` is a **pure function**: nothing appears in
the report that isn't a field of the object, and every field maps to exactly
one of four sections (HEADER / VERDICT / FINDINGS / COVERAGE MANIFEST). Full
field-mapping tables, rendering rules, the totality map, and a worked example
live in [`references/report-format.md`](references/report-format.md).

The report has two delivery surfaces, both projecting the same object: the
operator report shown to whoever ran the review, and — only with
`--post-pr` — the identical four-section render posted as a PR comment.
Posting is **optional** and is **never an approval**: it records the
advisory verdict where the code lives; it changes no PR state and grants no
permission.

## Foreign-artifact degradation

Absence is first-class throughout, not an error path bolted on:

- No spec → cross-artifact lenses are deselected, recorded as `skipped` in
  the coverage manifest with reason `"no spec"`; spec-only lenses
  (§1.4/§1.5 of the lens catalog) simply don't run.
- No code → code lenses and cross-artifact lenses skip with reason
  `"no code"`; only the spec/design lenses run.
- `software_type: unknown` → the spine runs alone; orphan supplements skip
  with reason `"unknown type"` — never guessed to force coverage.
- Spec present but no `## File Footprint` declared → footprint-adherence skips
  with reason `"no footprint"`; every other selected lens runs normally (keeps
  the coverage-manifest honesty guarantee — "not checked" never looks clean).
- With no pre-review estimate to compose against (a foreign, standalone
  target), `human_review_recommendation` is computed **diff-only, with no
  floor** — it does not inherit a floor meant for a different comparison.

## Do NOT

- **Never treat the verdict as a gate, approval, or merge signal.** This
  skill has no merge authority and confers none — merge/branch-protection
  gates, wherever they live, are untouched by anything here.
- **Never let `human_review_recommendation` bypass, skip, downgrade, or
  shortcut a required review.** It exists only to allocate discretionary,
  non-required human attention — see
  [`report-format.md`'s neutral actionability seam](references/report-format.md#neutral-actionability-seam).
- **Never collapse the two confidences into one number** — they answer
  different questions; label them separately.
- **Never let an operator dial depth directly.** Depth is derived from
  `base_from(size, complexity)` plus the raise-only floors; there is no
  `--depth` flag.
- **Never re-judge, re-rank, or add information at render time.** The report
  is a pure projection of the object — fix a wrong verdict by changing the
  object, never by hand-editing the report.
- **Never guess a `software_type`, or run an orphan supplement without both
  `depth ≥ standard` and a known type.**
- **Never leave a skipped lens out of the coverage manifest**, and never
  skip one without a `reason`.
- **Never rank an unverified finding** — drop it in the ground-down step.
- **Never emit a finding without `fix` or `check`**, and never claim a
  result the review did not observe (CI, live data, skipped tests).
- **Never mutate the target**: no PR edits, no branch pushes, no tracker
  writes, no labels, no state changes. The only outward action this skill
  ever takes is the optional `--post-pr` comment.
- **Never dispatch a custom `agentType`** for critique legs — use
  **general-purpose** subagents only.
- **Never let `deep` iterate past its 4-round ceiling** chasing convergence
  — stop at round 4 and record the unresolved disagreement (`conflicting`
  confidence), never dispatch a 5th round.

## Failure modes

| Condition                                                               | Action                                                                                                                  | Why                                                                                          |
| ----------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| No `TARGET`, no worktree diff, no spec resolves from any fallback       | Stop; ask for a `TARGET`                                                                                                | Nothing to categorize — there is no diff fallback left to try                                |
| Code given, no spec resolves                                            | Run spine + type-supplements only; cross-artifact skipped ("no spec")                                                   | Foreign-artifact degradation — absence is first-class                                        |
| Spec given, no code exists yet                                          | Run spec/design lenses only; code + cross-artifact skipped ("no code")                                                  | Nothing to critique on the code axis yet                                                     |
| `software_type` can't be inferred                                       | Spine runs alone; supplements skipped ("unknown type")                                                                  | Never guess a type to force supplement coverage                                              |
| Spec present but no `## File Footprint` declared                        | Selected lenses run; footprint-adherence skipped ("no footprint")                                                       | Presence-gated like every cross-artifact lens — "not checked" stays honest                   |
| A floor (`risk`/`blast_radius`/`novelty`/`mandated_lens`) fires         | Raise depth; record it in `header.floored_by`; never lower a floored depth                                              | Floors only raise, never lower                                                               |
| `org` risk-map layer unavailable (no org layer has been published)      | Run with `default → repo` floors; record `header.risk_map_layers.org: unavailable`; report says "org policy not loaded" | Absence is first-class — but it must be _visible_, never silently rendered as an empty layer |
| Any risk-map layer present but invalid/stale                            | Stop; report which layer failed validation and why                                                                      | A broken layer can't be trusted for floors — this is the fail-closed case, not absence       |
| A finding can't be independently verified                               | Drop it during Synthesize's verify step; do not rank it                                                                 | Unverified findings are noise, not signal                                                    |
| A finding has a location and a failure but no fix and no settling check | Sharpen it until it carries `fix` or `check`; otherwise drop it                                                         | A finding nobody can act on or settle is noise with an address                               |
| `findings[]` ends up empty                                              | Emit `verdict.severity: clean` with an explicit "No findings" line; coverage manifest still lists every lens            | Empty findings ≠ empty report — the manifest still proves coverage                           |

## Anti-patterns

| Anti-pattern                                                       | Why it fails                                                                                                                         |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| Treating a `major`/`critical` severity as a merge block            | Advisory only — whatever owns merge authority in the caller's environment is untouched by this skill                                 |
| Reading `verdict.confidence` to decide if a human is needed        | Wrong field — the actionability seam reads `human_review_recommendation.confidence`                                                  |
| Adding a finding or caveat at render time that isn't in the object | Breaks the `report = render(object)` purity guarantee and the totality map                                                           |
| Guessing `software_type` from a hunch to unlock orphan supplements | The coverage manifest exists precisely so "unknown" stays honest                                                                     |
| An operator passing `--depth deep` to force more rigor             | No such flag exists — depth is policy-derived; use the floors' intent instead                                                        |
| Omitting a skipped lens from the coverage manifest                 | "No findings" and "not checked" must never look identical                                                                            |
| Treating an unavailable `org` layer as loaded-with-zero-entries    | A missing layer is not an empty layer — the header must say `unavailable` and the report must say the org policy not loaded          |
| Refusing to run the review because the `org` layer isn't published | Fail-closed is for a present-but-invalid layer and for the `check-risk-map` gate; this skill is advisory and records absence instead |
| Dispatching a custom `agentType` for a critique leg                | Not guaranteed to exist — errors out; use `general-purpose`                                                                          |
| Posting `--post-pr` output as if it were a review sign-off         | It's a comment mirroring the report, not an approval — never treat it as one                                                         |

## ZFC posture

Every judgement in this pipeline — `complexity`/`risk`/`novelty`/
`blast_radius` scoring, lens contextualization, critique findings,
verification, triage, ranking — lives in the **model**, per
[zfc](../zfc/SKILL.md). This skill carries **no script**: the depth-derivation
formula in `references/depth-policy.md` is a small, explicit policy the model
applies by reading it, not code that runs it. There is no regex, no
classifier, and no keyword table anywhere in this skill.

## Quick reference

```
1. Resolve TARGET(s) (arg → TASK.md → branch). Nothing resolves at all → stop & ask.
2. Categorize: facts (code/spec/tests present, spec_kind, software_type) + 5 qualities
   → depth via base_from(size,complexity) + raise-only floors (references/depth-policy.md)
   → lens selection (spine always; supplements need depth≥standard + known type;
     cross-artifact gated on presence, not depth; spec_kind picks issue vs design lenses).
3. Critique: adversarial fan-out, one lens per leg. Variant = f(depth): quick=single-pass,
   standard=parallel-fan-out, deep=iterative-convergence (4-round ceiling). general-purpose
   subagents only.
4. Synthesize: verify (drop test: location + concrete failure + fix|check; not-findings list;
   origin introduced|pre-existing — references/finding-standard.md) → dedup → triage
   (severity×likelihood×cost×scope) → rank.
5. Verdict: emitted BY synthesis — header/verdict/findings[]/coverage_manifest[], always all four.
6. Report: report = render(verdict_object), pure function, 4 sections. --post-pr is optional,
   never an approval. Advisory only — never a gate, never a mutation.
```
