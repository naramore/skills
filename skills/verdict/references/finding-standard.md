# Finding Standard — what survives Synthesize

> Reference content for the `verdict` skill. Applied in Synthesize's
> ground-down step (SKILL.md § 3). Critique legs stay max-recall and keep
> over-reporting; this standard is where precision comes from. Companion to
> [`verdict-schema.md`](./verdict-schema.md) (the `fix`, `check` and `origin`
> fields it fills) and [`report-format.md`](./report-format.md) (how they
> render).

## Drop test

A candidate survives only if the verifier can do all three:

1. **Point at the exact location.**
2. **State the concrete failure** — the inputs or state that lead to a wrong
   outcome — after checking that the callers, guards, types and tests reaching
   that code do not already rule it out.
3. **Say what would fix it, or name the exact check that would settle it.**

A candidate that fails 1 or 2 is dropped. A candidate that fails only 3 is too
vague: sharpen it until it carries a fix or a check, or drop it. Consequence:
every emitted finding carries `fix`, `check`, or both. Two lenses whose
candidates are usually vague have their survivors spelled out in
[lens-catalog §1.8](./lens-catalog.md).

The reading method that feeds this test runs in Critique, for every lens at
every depth: read the whole function and its callers, not only the changed
lines; ask what should have changed but did not — callers, tests, config,
docs. That is the recall half. It does not change what a leg may report.

## Not findings

Applied in the same step. Drop a candidate that is **only**:

- A framework idiom or an established project convention.
- A style preference where reasonable engineers disagree, unless the code is
  genuinely confusing.
- A "possible" issue with no concrete failure.
- A trade-off the spec or PR description explicitly accepts, unless it is a
  correctness or security risk.

"Only" matters. A concrete correctness bug in code that follows a project
convention is still a finding: this list never drops a candidate that passes
the drop test's step 2.

Zero findings is a valid result. The coverage manifest keeps it honest.

## Honest evidence claims

Applies when the change touches testing, deployment or production
configuration.

- A reported result is not a verified one. The review says which it relies on.
- Tests the author says were skipped or compile-only are not evidence, and the
  review never says they passed.
- The review never asserts what it cannot observe (CI, live data,
  deployments). Silence about CI is not a finding.
- A finding that depends on another environment names the dependency the
  change touches, the failure, and the check that settles it (in `check`).
  Missing visibility alone is not a finding.
- An author accepting a trade-off never closes an evidence gap.

These rules constrain the text of `failure_scenario`, `check` and
`human_review_recommendation.reason`. They add no field.

## Origin

Each finding located in code, on a target that has a base to compare against
(PR, branch, worktree diff), is labelled:

- `introduced` — the failure does not occur on the base. This includes old,
  untouched code that the change made wrong.
- `pre-existing` — the failure occurs on the base as well.

The verifier decides by reading the base side of the diff. When the base side
is not in view (path-only targets) or the finding is in a spec or design,
`origin` is omitted, never guessed.

`pre-existing` is the low value of the existing "in-scope" triage factor, so
such findings sort lower. No new ranking rule. `verdict.severity` is unchanged:
still the worst severity present, pre-existing findings included; a consumer
that wants "severity of what this change introduced" filters on `origin`.
