# Libraries

Use the library the project already has. Otherwise the first column is the usual choice per language; the others are the features the strategies in specifying.md lean on.

| Language | Library | Generators | Shrinking | Labels / statistics | Stateful (model state machine) |
|---|---|---|---|---|---|
| Python | Hypothesis | `@given`, `st.*`, `st.builds` | integrated | `event`, `target`, `--hypothesis-show-statistics` | `RuleBasedStateMachine` |
| JavaScript / TypeScript | fast-check | `fc.*`, `fc.letrec` | integrated | `fc.statistics` | `fc.commands` + `fc.modelRun` |
| Rust | proptest | `Strategy`, `prop_compose!` | automatic | manual | none built in; `proptest-state-machine` |
| Go | rapid | `rapid.*`, `rapid.Custom` | integrated | manual | `rapid.StateMachine` |
| Java / Kotlin | jqwik | `@Provide`, `Arbitraries` | automatic | `Statistics.collect` | `@StateSpec` actions |
| Kotlin | kotest | `Arb` | automatic | `collect` | none |
| Haskell | QuickCheck | `Arbitrary`, `Gen` | `shrink` | `label`, `collect`, `classify` | quickcheck-state-machine |
| Erlang / Elixir | PropEr, StreamData | `proper_types`, `StreamData` | automatic | `collect`, `aggregate` | PropEr state machines |
| Scala | ScalaCheck | `Gen` | `Shrink` | `collect`, `classify` | `Commands` |
| F# / .NET | FsCheck | `Arb`, `Gen` | `Shrink` | `classify`, `collect` | none built in |
| Swift | SwiftCheck | `Arbitrary` | `shrink` | `classify` | none |
| Clojure | test.check | `gen/*` | integrated | manual | none |
| C / C++ | RapidCheck | `gen::*` | automatic | `RC_TAG`, `RC_CLASSIFY` | `state::check` |
| Solidity | Echidna, Medusa, Foundry invariant tests | sequences of calls | automatic | coverage reports | the contract is the state machine |

Things that look like property testing but are not covered by this skill: coverage-guided fuzzing (libFuzzer, AFL, cargo-fuzz) explores for crashes rather than checking a stated property; mutation testing (Stryker, mutmut) scores the suite rather than the code; both pair well with a property suite and are different tools.

## Stateful systems

When the thing under test keeps state (a store, a cache, a service client, a UI), the model-based strategy becomes a state machine: a model state, a set of commands each with a precondition on the model and a postcondition relating the real result to the model's, and a generator of command sequences. Every library in the last column above runs that loop and shrinks to the shortest failing sequence. The advice from the pure case carries over unchanged: build state through the API, label which commands actually ran, write out both branches instead of a precondition, and keep the model unlike the implementation.

## Run counts

Hypothesis defaults to 100 examples, fast-check to 100 runs, proptest to 256 cases. Raise to 1000 during development on anything with a labeled interesting case under 20%, and keep CI at a count where the suite stays within the project's time budget; the point of a property is the input space it explores per run, not the run count. Record the seed on failure (every library prints it) and pin it in the regression test.
