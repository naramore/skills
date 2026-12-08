# Specifying: the five strategies

Source: John Hughes, "How to Specify It! A Guide to Writing Properties of Pure Functions" (2020). The running example is a binary search tree mapping keys to values with `nil`, `insert k v t`, `delete k t`, `union t1 t2`, `find k t`, and the observers `to_list t` (sorted key-value pairs) and `keys t`. Pseudocode below; `==` is structural equality, `~` is equivalence (`to_list a == to_list b`).

## 1. Validity

The invariant holds on every value the API can produce.

```
forall k v t:    valid(insert(k, v, t))
forall k t:      valid(delete(k, t))
forall t1 t2:    valid(union(t1, t2))
forall t:        valid(t)                 -- the generator itself
```

The last line comes first in any suite. The generator builds trees by folding `insert` over random pairs, so a bug in `insert` corrupts every generated tree and every other property fails for the wrong reason. Validity catches structural corruption and nothing else: a `delete` that removes the wrong key returns a perfectly valid tree.

## 2. Postconditions

A relation between one call's arguments and its result. The trap is that the obvious postcondition for `find` ("returns the value if the key is present") needs to know whether the key is present, which is `find` again. Escape it by building the input so the answer is known before the call:

```
forall k v t:  find(k, insert(k, v, t)) == Some(v)     -- just inserted, must be there
forall k t:    find(k, delete(k, t))    == None        -- just deleted, must be gone
forall k v t:  keys(insert(k, v, t))    == sorted(dedupe(keys(t) + [k]))
```

Then check that these constructed inputs are not a special case: every tree is either `insert(k, v, t')` for a key it contains or `delete(k, t')` for a key it does not, so the two `find` properties between them cover every tree.

Postconditions catch wrong answers, but each run probes one random key, so a bug in one corner of the structure takes many runs to hit.

## 3. Metamorphic

Two related calls, and a relation between the results, with no prediction of either result. Modifying the input through one API operation and watching how another operation's output changes:

```
forall k v k' v' t:
  insert(k, v, insert(k', v', t)) ~ if k == k' then insert(k, v, t)
                                    else insert(k', v', insert(k, v, t))
forall k v k' t:
  insert(k, v, delete(k', t))     ~ if k == k' then insert(k, v, t)
                                    else delete(k', insert(k, v, t))
forall k t1 t2:
  find(k, union(t1, t2)) == first_some(find(k, t1), find(k, t2))
```

Note the `if`. The lazy version adds a precondition `k != k'` and only tests the commuting case. That version is weaker in exactly the place the implementation is most likely to be wrong: the collision. Write out both branches.

Metamorphic properties use `~`, not `==`, because the two sides build different tree shapes with the same contents. That commits you to showing the operations respect `~`:

```
forall t1 ~ t2, k v:   insert(k, v, t1) ~ insert(k, v, t2)
forall t1 ~ t2, k:     delete(k, t1)    ~ delete(k, t2)
forall t1 ~ t2, k:     find(k, t1)      == find(k, t2)
```

Two independently generated trees are almost never equivalent, so a precondition `t1 ~ t2` would discard nearly every run. Generate equivalent pairs directly: one deduplicated list of pairs, shuffled twice, folded into two trees (see generators.md).

With n operations and each usable as the modifier for any other, there are roughly n² candidate metamorphic properties. Most are worth writing; the ones with `nil` as the modified input are the weakest and catch little.

## 4. Inductive

Properties that relate a call to calls on smaller arguments, in the shape of an inductive proof: a base case and a step.

```
forall t:         union(nil, t)                 == t
forall t t' k v:  union(insert(k, v, t), t')    ~  insert(k, v, union(t, t'))
```

If every tree can be built from `nil` by `insert` alone, these two lines characterize `union` completely. That "if" is a property too:

```
forall t:        t == fold(insert, nil, insertions(t))     -- insertions: pairs in pre-order
```

It cannot fail on generated trees, because the generator builds them that way. It can fail on the output of `delete` or `union`, which may produce shapes `insert` never would, so test completeness on those outputs, and use structural `==`, not `~`: a shape `insert` cannot reach is exactly where an untested bug hides.

## 5. Model-based

Map the concrete value to a simpler one with an abstraction function, and require every operation to commute with its counterpart on the model. Hoare's commuting diagram. Here the model is a sorted association list and the abstraction is `to_list`.

```
to_list(nil)              == []
to_list(insert(k, v, t))  == list_insert((k, v), remove_key(k, to_list(t)))
to_list(delete(k, t))     == remove_key(k, to_list(t))
to_list(union(t1, t2))    == sort(union_by_key(to_list(t1), to_list(t2)))
find(k, t)                == lookup(k, to_list(t))
```

One property per operation, and the set is a complete specification: if each operation commutes with the model, any sequence of operations does. Each run compares the entire result, not one probe of it, which is why planted bugs fall in a few runs.

The costs: you must have a model simple enough to trust, and a model that mirrors the implementation's structure shares its bugs. The sorted list is a good model for a tree precisely because it is nothing like a tree.

## What the measurements said

Hughes planted eight bugs in the tree and ran each property family against them.

- Model-based properties failed on average after 5.8 tests and caught every bug in the operation they covered.
- Postconditions caught the bugs in their operation but needed around 77 tests, because one random lookup often misses the damaged part.
- Metamorphic properties needed around 56 tests, and the weakened (precondition) variants and the `nil`-modifier variants missed bugs the strengthened ones caught.
- Validity properties missed five of eight bugs. The generator-validity property is still mandatory, for the reason in section 1.

The order of the table in SKILL.md follows from this. Write validity for the generator first because everything depends on it, then the strongest behavioral strategy the code admits.

## Beyond pure functions

The same five shapes apply to stateful systems once you make the state explicit: a model-based property becomes a model state machine stepped alongside the real system, with a postcondition after each command. Hypothesis `RuleBasedStateMachine`, fast-check `commands`, rapid `StateMachine`, and QuickCheck's state-machine libraries do this. The generator now produces command sequences, and shrinking produces the shortest failing sequence.
