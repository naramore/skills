# Reviewing property tests

The question for each property is the one **principle-test-behavior-not-implementation** asks of any test: imagine the code wrong, does this fail; imagine the internals rewritten with the same behavior, does this still pass. For property tests there are specific ways to get the first answer wrong.

## Does the suite run real cases?

- Read the library's statistics output, or add labels and run once. A property whose interesting case appears in under 10% of runs is nearly untested. A property with an `assume`/precondition that rejects most inputs is the same thing in disguise.
- Look for preconditions that exclude the collision, the duplicate, the empty case, the boundary. Each one is a bug the suite has agreed not to find. The fix is to write both branches in the property.
- Count metamorphic properties whose modifier is the empty value (`union(nil, t)`, `insert into empty`). These are base cases, worth one line, and nearly worthless alone.

## Does each property say anything?

- A property that computes the expected value with the same algorithm as the code (copied, or imported from the same module) only tests that the copy was faithful. Ask for a relation or a model that is structurally different.
- A property that only asserts "no exception" or "returns the right type" is the weakest form of validity. Acceptable as a smoke test; not acceptable as the suite's claim about correctness.
- A property that compares with `==` on a type with more than one representation per value (trees, sets as lists, floats after arithmetic, normalized strings) either fails spuriously or has been loosened until it passes. Ask which equality was meant.
- `f(x) == f(x)` is a tautology for pure `f`, and a real determinism property when `f` reads a clock, iterates a hash map, or touches the filesystem. Check which.

## Is the generator trusted for a reason?

- Is there a generator-validity property, and does it run first?
- Are values built through the public API or assembled from internals? The latter needs its own invariant check and tends to miss the constructors' edge cases.
- Custom shrinkers: do they preserve validity, and is that tested?

## Does the suite cover the API?

For each operation, which strategy covers it? A model-based property per operation is a complete spec. Postconditions and metamorphic properties cover an operation only in the relations written; list what is missing. Validity alone covers nothing behavioral.

## Has it ever failed?

Ask for, or do, the mutation check: break each operation once (off-by-one, swapped branch, dropped case) and record which property fails. A property that catches none of the mutants is dead weight. This is the cheapest way to settle an argument about whether a suite is strong, and it is the step most suites skip.

## Report

For each finding: the property, which of the above it trips, and the rewrite. Lead with vacuous properties and missing generator validity, since those make the rest of the suite's green meaningless.
