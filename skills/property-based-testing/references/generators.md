# Generators, distributions, shrinkers

The generator decides what the property can see. A property over inputs the generator never makes is a property over nothing.

## Build values through the API

Construct a tree by folding `insert` over random pairs, a document by applying random edits to an empty one, a queue by random pushes and pops. Values built this way satisfy the invariant by construction, and the generator exercises the same code the user does. Building the internal representation directly (random node shapes, hand-assembled buffers) needs its own validity logic and drifts from the real constructors.

The cost is that a bug in the constructor poisons every test. That is why the first property in any suite is `forall x: valid(x)` over the generator's own output, and why it runs before anything else when a suite goes red all at once.

## Measure before you trust a pass

Random inputs cluster around the easy cases. Independent random keys rarely collide, random lists are rarely empty, random strings rarely contain the delimiter. A property that is about collisions, emptiness, or delimiters then runs almost no meaningful cases and passes.

Every library can label a run (`label`, `collect`, `event`, `fc.statistics`). Label the case each run falls into and read the table once:

```
forall k t:  label(if k in keys(t) then "present" else "absent"); true
```

If "present" is 3%, shrink the key range (Hughes scales the key generator down to force collisions) or generate the key from the tree's own keys half the time. Aim for the interesting case in a third to a half of runs. Measuring is a development step, not a permanent test; keep the labels if they are cheap.

## Generate the relation, not the precondition

When a property needs two inputs in a relation (two equivalent trees, a key that is in the structure, a sorted list), generate the relation directly instead of generating independently and filtering. A filter that rejects 99% of inputs makes the library give up or quietly run a handful of cases. Equivalent trees: one deduplicated list of pairs, two shuffles, two folds. A present key: pick from `keys(t)`. A sorted list: sort a random one.

## Shrinking

The library shrinks a failing input to a smaller one that still fails. Three things to check when you write a custom shrinker or combine generators in a way the library cannot shrink by itself:

1. Shrunk values stay valid. A generic structural shrinker on a tree produces non-trees; filter its output through `valid`, or shrink the list of pairs the tree was built from and rebuild.
2. Shrunk values are strictly smaller by some measure, or shrinking never ends.
3. The shrinker is itself tested: `forall valid x: all(valid, shrink(x))`.

Shrinking through the API (shrink the edit list, rebuild) gets all three for free and produces counterexamples that read as a short sequence of user actions, which is what you want in the bug report.

## Run counts

A hundred runs finds the bugs a small input exposes. Development runs of a thousand and CI runs of a few thousand are cheap for pure code. For a property over a large or stateful input, set the count by measuring how often the labeled interesting case occurs, so that it occurs at least a few dozen times per run of the suite.
