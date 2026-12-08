<!-- source: https://impatientprogramming.org/tools/generated-inputs/ · fetched: 2026-12-04 · license: CC BY 4.0, Obie Fernandez -->

# Generated inputs

Serves rules 20, 28.


## Property-based testing

- **Bombadil** · Web · Start here — Property-based testing for web and terminal UIs that explores the interface and checks stated properties. State rules a UI must always hold, then let it hunt for click paths that break them with no scripted flows. [source](https://github.com/antithesishq/bombadil)
- **Eris** · PHP · Start here — Property-based testing for PHP that plugs into PHPUnit with generators and shrinking. The one credible property library for PHP, and it runs inside PHPUnit so the existing gate picks it up.
- **fast-check** · JS/TS · Start here — Property-based testing for JavaScript and TypeScript with shrinking, model-based and race-condition testing. Works inside Jest and Vitest, so properties join an existing suite and the CI gate runs them unchanged. [source](https://github.com/dubzzz/fast-check)
- **FsCheck** · .NET · Start here — QuickCheck for .NET with generators, shrinking and integration with xUnit, NUnit and Expecto. The long-standing default for .NET properties, usable from both F# and C#. [source](https://github.com/fscheck/FsCheck)
- **Hedgehog** · Haskell/OCaml · Start here — Property testing with integrated shrinking that keeps the shrink rules inside each generator. Hand-written shrinkers disappear, so generators an agent writes still give clean minimal failures. [source](https://github.com/hedgehogqa/haskell-hedgehog)
- **Hypothesis** · Python · Start here — Generates inputs from a description of valid data and shrinks failures to the smallest case. A property states a rule for all inputs, which makes a stronger Contract than the few examples an agent picked. [source](https://github.com/HypothesisWorks/hypothesis)
- **jqwik** · JVM · Start here — A JUnit Platform engine for property-based tests with shrinking, stateful testing and edge-case injection. Runs under the JUnit runner the build already uses, so properties join the gate with no new pipeline. [source](https://github.com/jqwik-team/jqwik)
- **prop_check** · Ruby · Start here — Hypothesis-style property testing for Ruby with generators, shrinking and RSpec and Minitest hooks. Shrinking and composable generators suit properties on Rails domain logic.
- **PropEr** · Elixir · Start here — QuickCheck-inspired property testing for Erlang with type-based generators and stateful testing. Stateful testing finds ordering bugs in processes and servers that example tests rarely reach. [source](https://github.com/proper-testing/proper)
- **proptest** · Rust · Start here — Hypothesis-style property testing for Rust with strategies, shrinking and saved failure cases. Saved regression seeds turn every failure into a permanent test, which feeds bugs back into the Contract. [source](https://github.com/proptest-rs/proptest)
- **rapid** · Go · Start here — Property-based testing for Go with generators, automatic shrinking and stateful model tests. State machine tests check a whole API against a simple model, which pins behavior better than examples do. [source](https://github.com/flyingmutant/rapid)
- **ScalaCheck** · JVM · Start here — Property-based testing for Scala and Java with generators, shrinking and commands for stateful systems. Integrates with ScalaTest, specs2 and munit, so properties run in the existing Scala CI. [source](https://github.com/typelevel/scalacheck)
- **StreamData** · Elixir · Start here — Data generation and property-based testing for Elixir, built on lazy streams. Works with ExUnit, so properties sit next to ordinary tests. [source](https://github.com/whatyouhide/stream_data)
- **test.check** · JVM · Start here — QuickCheck-style generative testing for Clojure with shrinking, maintained as a core contrib library. Clojure's data-first style makes generators easy to compose, and spec can derive them automatically.
- **CsCheck** · .NET — Random testing library for C# with fast shrinking and model-based tests. A failure reproduces from one short seed string that can go straight into a regression test.
- **Hegel** · JS/TS, Go, Rust, C/C++, Haskell/OCaml — Property-based testing libraries for many languages that use Hypothesis as the generation engine. Brings Hypothesis-quality generation and shrinking to other stacks, and plugs into Antithesis for deeper exploration. [source](https://github.com/hegeldev/hegel-rust (also hegel-go, hegel-typescript, hegel-cpp, hegel-ocaml, hegel-java under github.com/hegeldev))
- **Kotest property testing** · JVM — Generators, shrinking and property checks built into the Kotest framework. Kotlin syntax matches the rest of the suite, so agent-written properties look familiar to reviewers. [source](https://github.com/kotest/kotest)
- **quickcheck (Rust)** · Rust — A small Rust port of Haskell's QuickCheck that checks properties on random inputs. Quick to adopt for simple properties, with weaker shrinking than proptest. [source](https://github.com/BurntSushi/quickcheck)
- **Rantly** · Ruby — A Ruby generator library for random test data with a simple property check helper. Easy to start with. It shrinks less well than prop_check, so failures come back larger.
- **RapidCheck** · C/C++ — QuickCheck-style property testing for C++ with shrinking and integration with Google Test and Catch. Stateful tests of C++ classes against a model prove behavior in code where bugs are expensive.

## Fuzzing

- **AFL++** · C/C++ · Start here — Community fork of AFL with better scheduling and mutators for coverage-guided fuzzing. The default fuzzer for native code. An agent can add a harness and let it run in CI. [source](https://github.com/AFLplusplus/AFLplusplus)
- **Echidna** · any · Start here — Property-based fuzzer for smart contracts that checks invariants written in Solidity. Invariants written as code give money-moving contract logic a hard bar that agent changes must clear.
- **Atheris** · Python — Coverage-guided fuzzer for Python code and native extensions, built on libFuzzer. Finds crashes in parsers and C extensions, and Hypothesis can drive it for structured inputs.
- **cargo-fuzz** · Rust — Cargo subcommand that runs libFuzzer against Rust fuzz targets. One command adds and runs a target, so a parser change can ship with its own fuzz run. [source](https://github.com/rust-fuzz/cargo-fuzz)
- **ClusterFuzzLite** · Python, Go, Rust, JVM, C/C++ — Runs fuzzers on pull requests inside CI such as GitHub Actions. It fires on every change, which turns fuzzing into a gate. [source](https://github.com/google/clusterfuzzlite)
- **Code Intelligence (CI Fuzz)** · JS/TS, Go, JVM, C/C++ — Commercial continuous fuzzing platform built around the open source Jazzer and Jazzer.js. Adds triage and CI reporting to fuzz tests that live in the codebase. [source](https://github.com/CodeIntelligenceTesting)
- **EvoMaster** · JS/TS, JVM, .NET — Evolutionary fuzzer that writes system-level tests for web service APIs. Produces runnable regression tests from a service's API, a starting suite for legacy endpoints an agent will touch. [source](https://github.com/WebFuzzing/EvoMaster)
- **Fuzzilli** · JS/TS — Mutation-based fuzzer for JavaScript engines that works on an intermediate language. Niche. It suits teams building engines or interpreters.
- **Go native fuzzing** · Go — Coverage-guided fuzzing built into go test through FuzzXxx functions and a saved corpus. Needs no extra tool, and failing inputs land in testdata as regression tests the agent must keep green. [source](https://github.com/golang/go)
- **honggfuzz** · C/C++ — Multi-process, feedback-driven fuzzer with hardware-based coverage on some platforms. A second engine to run beside AFL++ on the same harness, finding different bugs.
- **Jazzer** · JVM — Coverage-guided fuzzer for the JVM built on libFuzzer, with JUnit integration. Fuzz tests run as ordinary JUnit tests, so the Java build's gate runs them.
- **Jazzer.js** · JS/TS — Coverage-guided fuzzer for Node.js with Jest integration. Fuzz targets sit in the Jest suite, next to the tests agents already write.
- **JQF + Zest** · JVM — Feedback-guided fuzzing for Java that mixes QuickCheck-style generators with coverage guidance. The generator knows the input structure and coverage steers it into deep branches.
- **LibAFL** · Rust, C/C++ — A Rust library for building custom fuzzers with swappable parts. Build a structure-aware fuzzer for an unusual target when stock engines do not fit.
- **libFuzzer** · Rust, Swift, C/C++ — In-process, coverage-guided fuzzing engine built into LLVM. Harness functions are small enough for an agent to write quickly. It also powers cargo-fuzz, Jazzer and OSS-Fuzz. [source](https://github.com/llvm/llvm-project)
- **Mayhem** · Go, Rust, JVM, C/C++ — Commercial fuzzing and API testing platform that combines fuzzing with symbolic execution. Managed fuzzing with CI hooks for teams that want no part in running engines.
- **OSS-Fuzz** · Python, JS/TS, Go, Rust, JVM, C/C++ — Free continuous fuzzing service from Google for qualifying open source projects. Always-on fuzzing for open source code, with harnesses an agent can help write and keep current. [source](https://github.com/google/oss-fuzz)
- **PHP-Fuzzer** · PHP — Coverage-guided fuzzer for PHP libraries, written in PHP. A rare option for PHP, good for parsers and validators.
- **RESTler** · any — Stateful REST API fuzzer from Microsoft that infers request sequences from an OpenAPI spec. Finds bugs that need several calls in order, which single-request checks miss.
- **Ruzzy** · Ruby — Coverage-guided fuzzer for pure Ruby code and Ruby C extensions, from Trail of Bits. The one serious Ruby fuzzer, handy for parsers and gems with native code.
- **SharpFuzz** · .NET — AFL and libFuzzer instrumentation for .NET assemblies. Points standard fuzz engines at C# parsers.
- **syzkaller** · C/C++ — Coverage-guided kernel fuzzer that generates system call programs. Matters to the few teams where agents write kernel or driver code.

## Deterministic simulation

- **Antithesis** · any · Start here — Runs your whole system in a deterministic simulator with fault injection and replayable bug reports. Exposes the rare timing bugs that agent-written distributed code produces, and every failure replays exactly so the agent can fix it.
- **FoundationDB simulation** · C/C++ — The deterministic simulation framework behind FoundationDB, which popularized the method. The proof that simulation catches bugs unit tests cannot, and the design reference for the other tools here. [source](https://github.com/apple/foundationdb)
- **Fray** · JVM — Controlled concurrency testing for the JVM that explores thread schedules and replays failures. Found real bugs in Kafka, Lucene and Guava, and it fits JVM tests with no rewrite.
- **gosim** · Go — Simulation testing for Go that controls goroutines, time, network and disk deterministically. The closest Go equivalent of FoundationDB-style simulation, though development has stalled.
- **Hermit** · any — Runs Linux programs in a deterministic sandbox and can explore thread schedules to find races. Makes a flaky test reproducible with no code changes, so an agent can chase down intermittent failures.
- **Jepsen** · JVM — Framework for testing distributed databases under partitions and clock faults, then checking histories for consistency. The standard for finding out what consistency a store delivers, which an agent's own tests cannot show. [source](https://github.com/jepsen-io/jepsen)
- **loom** · Rust — Exhaustive permutation testing of concurrent Rust code under the C11 memory model. Checks every legal ordering for small concurrent pieces, a proof-like result for lock-free code.
- **madsim** · Rust — Deterministic simulator for Rust async code that replaces tokio's runtime, network and clock. Distributed Rust code gets tested against injected failures with a seed that always replays.
- **Maelstrom** · any — A workbench for toy distributed systems in any language that talk over JSON on stdin and stdout. A quick way to check an agent's protocol implementation against a checker before building anything bigger.
- **Microsoft Coyote** · .NET — Systematic testing of .NET async code that explores task interleavings and injects failures. The main option for deterministic testing of C# services written with async and tasks. [source](https://github.com/microsoft/coyote)
- **Shadow** · any — Runs real unmodified Linux programs in a simulated network and clock. Tests unchanged binaries under controlled network conditions, useful when agents write networked services in any language. [source](https://github.com/shadow/shadow)
- **Shuttle** · Rust — Randomized scheduler testing for concurrent Rust code from AWS. Explores thread interleavings at scale, which suits concurrent code that agents tend to get subtly wrong.
- **TigerBeetle VOPR** · any — The simulator inside TigerBeetle that replays a whole cluster with injected faults from a seed. A model for how a spec-first system tests itself, worth copying when agents write storage or consensus code. [source](https://github.com/tigerbeetle/tigerbeetle)
- **turmoil** · Rust — Tokio's test framework that simulates hosts and a faulty network inside one process. Network partitions and message loss become ordinary unit tests an agent can write and rerun.

## Gone quiet

- **go-fuzz** · Go — Early coverage-guided fuzzer for Go that predates the built-in one. Only matters on old Go versions.
- **SwiftCheck** · Swift — QuickCheck for Swift with generators, shrinking and XCTest integration. The only established property library for Swift. Check that it builds with current toolchains.
