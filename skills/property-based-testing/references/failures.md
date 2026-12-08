# When a property fails

A shrunk counterexample is a small input and a false assertion. One of four things is wrong, and the order to check them is the order of how often each turns out to be the cause.

## 1. The generator made an invalid input

Do this before anything else, every time, even when the failing property looks unrelated to the generator. If the generator-validity property is also failing, stop here: fix the constructor the generator uses, rerun everything. If it is not, run `valid` on the counterexample by hand anyway; a custom shrinker can produce an invalid value the generator never would, and a generator with a filter or a hand-built branch can produce one the validity property never happened to draw. A property whose generator is suspect has no information in its failure, and the most expensive debugging sessions in property testing are the ones that skipped this step and went looking for the bug in the code.

## 2. The property is wrong

Read the property as a sentence and ask whether the specification really says that. The common ways a property overclaims:

- It used `==` where the type has several representations of one value. The counterexample shows two shapes with the same contents.
- It assumed an order, a uniqueness, or a precondition the API does not promise. The counterexample is a duplicate key, an unsorted input, an empty structure.
- It assumed the model behaves as the implementation does on an edge the model handles differently (the list `insert` keeps duplicates; the tree `insert` overwrites). Fix the model's side of the equation, then ask whether the implementation's behavior on that edge is the intended one; sometimes the model was right.
- A metamorphic property with two branches put the wrong behavior in the collision branch. Check what "last write wins" means for this API.

When the property is wrong, fix it and keep the counterexample as a comment or an example test; it documents a real edge.

## 3. The code is wrong

The counterexample is valid input and the property reads as a true statement of the spec. Reproduce by hand with the shrunk input, then follow **principle-fix-root-causes**: the first place the code did the wrong thing, not the place the assertion noticed it. Add the counterexample as an example test before fixing, so the fix is visible as red to green. Keep the property; it will find the next one.

## 4. The failure is flaky

The same input passes on rerun. Then `f` is not pure over the inputs the property controls: it reads a clock, a random seed, hash-map iteration order, the filesystem, or shared mutable state. Either bring the hidden input under the generator's control (pass the seed, inject the clock) or lower the claim to what is true (`sort(f(x)) == sort(g(x))` when order is unspecified). Do not raise the run count and move on; the flake is the finding.

## Reading the shrunk input

Shrinking minimizes by the library's notion of size, which is usually "fewer elements, smaller numbers, shorter strings". The minimal counterexample therefore shows the smallest structure that triggers the bug, which often names the bug directly: a two-element list says "the pairwise step", a tree of depth two says "the rebalance", a key equal to another says "the collision". If the shrunk input is large, the shrinker is not shrinking through the API; see generators.md.
