# Depth Policy — deriving review depth and critique variant

> Reference content for the `verdict` skill. Grounds Stage 1c ("Categorize" → depth derivation) of the
> five-stage pipeline. Companion to [`verdict-schema.md`](./verdict-schema.md)
> (the `header.depth` / `header.floored_by` / `header.variant` fields this
> policy fills in) and [`lens-catalog.md`](./lens-catalog.md) (the lens sets
> each depth level gates).

## Purpose

Depth answers one question: **how much review rigor does this specific
artifact earn?** It is deliberately **policy, not judgement** — a small,
inspectable decision procedure applied to five judged/measured qualities, not
a fresh AI call asking "how thorough should I be?" on every run. Two reviews
of similarly-sized, similarly-risky artifacts land on the same depth; a
policy guarantees that, a per-run judgement call does not.

## The five qualities (Stage 1b)

Every artifact is scored on five qualities before depth is derived. Two are
mechanical (read off the diff/history); three are AI-judged (require reading
the artifact for meaning):

| Quality        | How it's determined                                                                               | Values                                 |
| -------------- | ------------------------------------------------------------------------------------------------- | -------------------------------------- |
| `size`         | Mechanical — diff LOC/files touched (or spec length for a spec-only target)                       | `tiny` / `small` / `medium` / `large`  |
| `complexity`   | AI-judged — how much reasoning the change demands, independent of size                            | `routine` / `standard` / `frontier`    |
| `risk`         | AI-judged — what breaks, and how badly, if this is wrong                                          | `low` / `medium` / `high` / `critical` |
| `novelty`      | Mechanical where prior art exists in this repo (has this pattern shipped before?), else AI-judged | `familiar` / `novel`                   |
| `blast_radius` | AI-judged — how far a failure propagates                                                          | `local` / `module` / `service` / `org` |

`complexity` and `risk` are **orthogonal by design** — a complex refactor can
be low-risk (well-tested, easily reversible), and a one-line config flip can
be high-risk (feature-flags a payment path). Do not conflate them.

## Risk-map floors (Stage 1b input)

`risk` and `blast_radius` compose a floor from the resolved risk-map (default →
org → repo; see [`override-resolution.md`](./override-resolution.md)), matched
per touched file:

    risk_eff  = max(risk_model,  risk_map_floor.risk)
    blast_eff = max(blast_model, risk_map_floor.blast_radius)

`risk_eff`/`blast_eff` — never the raw `risk_model`/`blast_model` judgement —
are the values the depth-derivation rule below and `verdict.risk`/
`verdict.blast_radius` consume; when no map floor matches a touched file,
`risk_eff`/`blast_eff` simply equal the model's judgement. The model still
judges cold; the map only raises. Every map floor that fired is recorded in
`header.floored_by`, exactly like the risk/blast_radius/novelty depth floors.
`mandated` floors are guaranteed monotonic by `check-risk-map`; `advisory`
floors compose the same way but may have been loosened by a repo with a
human's ratification.

The map is only as complete as the layers that actually loaded. Resolution
records each layer's status in `header.risk_map_layers` (see
[`verdict-schema.md`](./verdict-schema.md)). The `org` layer is
`unavailable` on every current install — no org layer has been published
— so today's floors come from `default → repo` only; this is recorded, not
hidden, and the model's own cold `risk`/`blast_radius` judgement still applies
in full. A layer that is present but invalid stops the review instead (see
`override-resolution.md`); an unpublished layer never does.

## Mandated-lens depth floor (Stage 1b/1d input)

A repo-mandated review lens (resolved `brain/review/` layer) matching the
artifact composes a **depth floor of its own**: `mandated_lens_matches` raises
`depth` to at least `quick` before variant and lens selection — even when
`base_from(size, complexity)` alone would land on `skip`. Without this floor a
tiny/routine artifact that nonetheless matches a mandated lens (e.g. a
predicate-scoped law) would be recorded `not-run` and the mandated lens would
never execute, defeating the point of "mandated." This is the review-side
analogue of the risk-map floors above: it can only raise `depth`, never lower
it, and it is recorded in `header.floored_by` alongside them.

## Depth derivation (Stage 1c)

```
depth = base_from(size, complexity)          # skip | quick | standard | deep
if risk_eff == high | critical:  depth = max(depth, standard)
if blast_eff == org:              depth = deep
if novelty == novel:              depth = max(depth, standard)
if mandated_lens_matches:         depth = max(depth, quick)
# floors only raise, never lower
```

Apply `base_from` first, then apply every floor that matches — floors are
independent and cumulative; each can only push `depth` up the
`skip < quick < standard < deep` ordering, never down. `risk_eff`/`blast_eff`
(not the raw model judgement) feed the first two floors, per
[Risk-map floors](#risk-map-floors-stage-1b-input) above. When more than one
floor matches the same artifact (e.g. a `mandated_lens` match **and** a
risk-map floor), each is applied through the same running `max()` in any
order — the result is `max(base, every fired floor's value)` — so the
highest requirement always wins and no floor silently overrides another.
Record **every** floor that fired in `header.floored_by`, not just the one
that ended up setting the final `depth` (empty array if none fired).

### `base_from(size, complexity)` — starting table

Illustrative bucket boundaries (diff LOC-based; a reference point, not a
frozen contract — tune per artifact type without breaking the table's shape):

- **tiny** — under ~10 lines changed
- **small** — under ~100 lines changed
- **medium** — under ~500 lines changed
- **large** — 500+ lines changed, or touches an unusually wide file set

| size \ complexity | routine  | standard | frontier |
| ----------------- | -------- | -------- | -------- |
| tiny              | skip     | quick    | standard |
| small             | quick    | quick    | standard |
| medium            | quick    | standard | deep     |
| large             | standard | standard | deep     |

This table is **tunable, not frozen** — recalibrate the buckets or the grid as
real runs show it under- or over-shooting, but keep the shape: a larger or
more complex artifact never gets a _lighter_ base depth than a smaller,
simpler one.

## Depth meanings

| Depth      | Meaning                                                                                                                                                   | Critique variant (Stage 2) |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `skip`     | Not worth a review pass (e.g. a trivial, mechanical, zero-risk change)                                                                                    | `not-run`                  |
| `quick`    | One careful pass over the spine lenses                                                                                                                    | `single-pass`              |
| `standard` | The default rigor — spine + applicable orphan supplements + cross-artifact lenses, run independently and synthesized                                      | `parallel-fan-out`         |
| `deep`     | Fan-out repeated to convergence **or a 4-round ceiling**, whichever comes first — for artifacts that mutate between rounds or carry org-wide blast radius | `iterative-convergence`    |

Depth maps **1:1** to the `variant` recorded in `header.variant` — see
[`verdict-schema.md`](./verdict-schema.md) and `rule-of-five`'s
[`references/parallel-review.md`](../../rule-of-five/references/parallel-review.md)
(Variants A/B/C) for what each variant actually runs. `quick`'s single pass
is the same rigor as one Variant-A pass without the sequential-compounding
chain (there is only one artifact revision to review here, not a chain of
drafts); `standard` is Variant B; `deep` is Variant C, with the **same
4-round convergence ceiling** `parallel-review.md` fixes for its adversarial
example — a hard cap picked before the run, not tuned mid-loop. At round 4,
`deep` stops unconditionally: unresolved cross-leg disagreement is recorded
as `verdict.confidence: conflicting` rather than triggering a 5th round.

## Depth gates lens selection (Stage 1d) — pointer, not a restatement

Depth doesn't just set the critique variant — it also gates _which_ lenses
run, per [`lens-catalog.md`](./lens-catalog.md) §1.3: orphan type-supplements
require **both** `depth ≥ standard` **and** a known `software_type`. The
universal spine (§1.1 + §1.2) always runs regardless of depth — `skip` is the
one case where the whole artifact axis is recorded `not-run` rather than the
spine running alone (a `skip` artifact isn't reviewed at all, not reviewed
lightly) — **unless** the mandated-lens depth floor above fires, which raises
`depth` to at least `quick` before this gate applies, so a matching mandated
lens is guaranteed to run even on an otherwise-`skip` artifact. Cross-artifact
lenses (§1.6) are gated purely on artifact **presence** (`spec_present`,
`tests_present`), never on depth — a tiny, low-risk PR against a spec still
gets conformance/coverage checked if the spec exists.

## Floors only raise — why

The four floors (`risk`, `blast_radius`, `novelty`, `mandated_lens`) exist
because size and complexity alone under-count real failure classes: a _tiny_,
_routine_-looking diff can still be _high-risk_ (a one-line auth check
removed), _org_-blast-radius (a shared config default), _novel_ (the first use
of a pattern with no track record), or match a _mandated review lens_ (a
compliance/security requirement that must run regardless of how small the
diff looks). The floor rule is deliberately asymmetric — a floor can only push
depth up, never let a low size/complexity base be talked back down, and a high
size/complexity base is never talked down by an absent floor either. If none
of the four conditions match, the base table's answer stands unmodified.
