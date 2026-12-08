---
name: property-based-testing
description: "Write, review, and debug property-based tests (Hypothesis, fast-check, proptest, jqwik, rapid, QuickCheck). Use when a test should hold over a whole input space rather than a list of examples: data structures with invariants, encoders and parsers, normalizers, numeric and money types, comparators, caches, anything with a simpler reference model. Also use to judge whether an existing property suite asserts anything, to pick a property strategy, to tune a generator, or to read a shrunk counterexample. Not for coverage-guided fuzzing, mutation testing, benchmarks, or end-to-end UI tests."
---

# Property-based testing

A unit test checks one input you thought of. A property checks a rule over every input a generator can build, and the library searches for the one that breaks it, then shrinks it to the smallest failing case. The trade pays when the code has a rule worth stating: a model it should agree with, a relation between two calls, an answer you can construct in advance. Code with no such rule gets example tests, and saying so is a finished answer, not a failure.

Properties are specifications. The question to ask of any property is "if the implementation were wrong, would this fail?", and the question to ask of the suite is "which strategy below am I using, and is a stronger one available?"

## Five strategies, strongest first

From Hughes, *How to Specify It!* (2020). Each is a different way to state what `f` must do without writing `f` again. Details, the binary-search-tree worked example, and the measurements are in [references/specifying.md](references/specifying.md).

| Strategy | Shape | Reach for it when |
|---|---|---|
| Model-based | `abstract(f(x)) == f_model(abstract(x))` | A simpler reference exists: a sorted list for a tree, a dict for a cache, the slow algorithm for the fast one. One property per operation specifies the whole API, and it finds planted bugs in a handful of runs. |
| Postcondition | `relation(x, f(x))` | You can build an input whose answer you already know: look up a key right after inserting it, find nothing right after deleting it. |
| Metamorphic | `f(modify(x)) ~ modify'(f(x))` | No model, but many operations on one type. Each pair of operations is a candidate property, so n operations give on the order of n² of them. |
| Inductive | base case plus `f(build(x)) ~ build'(f(x))` | The type has constructors and you can show every value is reachable through them. Then the inductive set is a complete spec. |
| Validity | `valid(f(x))` | Always, for the generator itself, and once per operation. It catches corruption, not wrong answers; on its own it missed most of the paper's planted bugs. |

Pick the strongest you can state. A model-based property that takes an hour to write usually beats five metamorphic ones that take ten minutes each, because it checks the whole result instead of one random probe of it.

## Common property shapes, placed in the five strategies

The shapes below are the ones that come up in most codebases. Most are metamorphic, which is why a catalog alone under-rates model-based testing: the catalog is a menu of shapes, the strategy table above says which to prefer when more than one fits.

| Shape | Formula | Strategy | Typical home |
|---|---|---|---|
| Agrees with a reference | `fast(x) == simple(x)` | Model-based (identity abstraction) | Optimizations, rewrites, ports, caches against a dict |
| Agrees with a model through an abstraction | `view(f(x)) == f_model(view(x))` | Model-based | Data structures, stores, anything with a `to_list` |
| Constructed answer | `find(k, insert(k, v, s)) == v` | Postcondition | Containers, registries, any lookup after a write |
| Checkable output | `is_sorted(sort(xs)) and same_elements(sort(xs), xs)` | Postcondition | Algorithms whose output is cheap to check and expensive to produce |
| Size or count relation | `len(f(xs)) == len(xs)` | Postcondition | Maps, permutations, filters with a known count |
| Round trip | `decode(encode(x)) == x` | Metamorphic (modifier is the inverse) | Serializers, codecs, parsers with a printer, unit conversions |
| Idempotence | `f(f(x)) == f(x)` | Metamorphic (modifier is `f`) | Normalizers, formatters, deduplication, migrations that must be rerunnable |
| Commutativity, associativity | `f(a, b) == f(b, a)`; `f(f(a, b), c) == f(a, f(b, c))` | Metamorphic | Merges, set operations, money and unit arithmetic |
| Homomorphism | `f(a + b) == f(a) + f(b)` | Metamorphic (modifier is concatenation) | Streaming encoders, hashes over chunks, incremental parsers |
| Monotonicity | `a <= b` implies `f(a) <= f(b)` | Metamorphic | Scoring, pricing tiers, rate limits, ranking |
| Determinism | `f(x) == f(x)` | Metamorphic, and only when `f` touches a clock, a hash order, or I/O | Serializers over maps and sets, anything reading the environment |
| Identity element | `f(x, e) == x` | Inductive base case | The empty structure, zero, the unit of a merge |
| Structural recursion | `size(cons(a, xs)) == 1 + size(xs)` | Inductive step | Anything defined over constructors |
| Invariant preserved | `valid(x)` implies `valid(f(x))` | Validity | Every operation on a structured type, and the generator itself |

When two shapes fit, take the row higher in the strategy table: a sort with a reference sort is a model, not an idempotence check; a codec with a round trip and a reference decoder has both, and the reference catches more.

## Two ways a property says nothing

- **It restates the implementation.** `assert f(x) == <the same algorithm again>` fails only when the copy diverges from the original. State a relation the code must satisfy instead of recomputing the answer; when the only relation you can find is a second implementation, make it a genuinely different one (the obvious slow version) and call it a model.
- **It throws away the hard inputs.** A precondition such as `k != k'`, or an `assume` that rejects most of what the generator makes, removes exactly the cases where bugs live (the key collision, the empty structure, the duplicate). Handle both branches in the property instead: `if k == k' then <last write wins> else <order does not matter>`. A test that passes while running almost no cases is a test that passed vacuously; the library's statistics will show it, so look.

## Equality is a choice

Two trees can hold the same keys in different shapes. Decide, per property, whether you mean structural equality (same representation) or observational equivalence (same `to_list`, same answers to every query). Behavioral properties almost always want equivalence, and then the operations must preserve it: `t1 ~ t2` implies `insert(k, v, t1) ~ insert(k, v, t2)`. Completeness properties (can every value be built by the API?) want structural equality, or they prove nothing about unreachable shapes.

## Order of work

1. Generators built through the public API, so they can only produce valid values. Then the first property, named so it sorts first in the suite: every generated value is valid. A broken generator fails every other property at once, and every one of those failures looks like a bug in the code under test. Hours go into the wrong file this way.
2. Measure what the generator makes. Label each run (key present or absent, empty or not) and read the distribution before trusting a pass. A property about collisions that sees a collision in 3% of runs is barely running.
3. Properties, strongest strategy first.
4. Equivalence and completeness properties when the data type has more than one representation of the same value.
5. Prove the suite: break the code on purpose, once per operation, and watch which properties catch it.

When any property fails, rerun the generator-validity property and check `valid` on the shrunk counterexample before reading a line of the code under test. [references/failures.md](references/failures.md) starts there.

## References

| When | Read |
|---|---|
| Choosing and writing properties; the worked example | [references/specifying.md](references/specifying.md) |
| Generators, distributions, shrinkers | [references/generators.md](references/generators.md) |
| Reviewing someone else's property tests | [references/reviewing.md](references/reviewing.md) |
| A property just failed | [references/failures.md](references/failures.md) |
| Library per language, stateful testing, run counts | [references/libraries.md](references/libraries.md) |

## Adding the library

If the project already has a property-testing library, use it. If not, adding one is a dependency decision, so state the first property you would write and let the user decide. A project with no code of algebraic shape should not take the dependency.

Structure inspired by the Trail of Bits `property-based-testing` skill; the text here is independent and the strategies are Hughes'.
