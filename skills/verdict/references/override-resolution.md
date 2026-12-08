# Three-Layer Override Resolution

> Derived from a shared override-resolution contract. An
> installed/published skill cannot read a sibling `knowledge-kit/` directory
> outside its own bundle, so this contract is copied here rather than
> referenced externally — keep the two in sync by hand until a formal sync
> mechanism exists (see `make sync-shared` for the analogous pattern used by
> the ready-issue contract).

Every risk/review rule resolves across three layers, by increasing specificity
(= authority to specialize):

1. **default (generic)** — ships in the skill's references (e.g.
   verdict/references/risk-map.default.md). Least specific.
2. **org (org)** — a validated, versioned artifact the org publishes. Holds
   org mandated floors. It is never treated as an empty layer: a consumer must
   always know, and say, whether it was actually loaded.
   - In the **`check-risk-map` gate**, and whenever the layer is **present but
     stale or invalid**, resolution fails closed.
   - When the layer is **not published / not shipped** in the consumer's
     bundle (its current state — no org layer exists yet), an
     **advisory** consumer such as `verdict` runs with the remaining
     layers and records `org: unavailable` in its output; it must never
     report the org policy as loaded.
3. **repo** — brain/risk/ + brain/review/. Most specific.

## Ordinal scales (shared contract)

- risk: low < medium < high < critical
- blast_radius: local < module < service < org
- depth: skip < quick < standard < deep

## Matching — per concrete file

A file matches an entry if it matches ANY glob in the entry's `scope[]`.
Resolution enumerates concrete files (`git ls-files` at check time; the diff's
touched files at review time) — never glob-set intersection.

If multiple entries in one layer match a file, mandated ordinal fields are
composed by max, lenses are unioned, and overlapping advisory values must have
an explicit priority or fail validation; declaration order is never significant.

## Composition

For a given file, compute the mandated floor independently of advisory values:

- **mandated**: max over every matching mandated entry across all layers. This
  floor cannot be lowered by an advisory entry; a lower value is a VIOLATION
  (see check-risk-map).
- **advisory**: most-specific matching advisory value (repo > org >
  default), but only where no mandated floor applies; loosening below a
  mandated floor is never allowed, even via the ratify gate.

## Review side (symmetric)

A repo may add lenses and raise depth floors; a `mandated` lens may not be
removed and a mandated depth floor may not be lowered.

## Scope-kinds

- Path-scoped (globs) → brain/risk/ + review requirements. Deterministically
  checkable → check-risk-map.
- Predicate-scoped (prose "what must hold") → brain/laws/ + a review lens marked
  mandated for coverage. The lens remains advisory and follows the review
  pipeline's depth rules, including `skip`; any future mechanical gate is a
  separate, explicitly approved integration (fenced). NOT a risk-map entry.
