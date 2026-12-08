<!-- source: https://impatientprogramming.org/tools/tests-that-bite/ · fetched: 2026-12-04 · license: CC BY 4.0, Obie Fernandez -->

# Tests that bite

Serves rules 20, 26.


## Mutation testing

- **flinch** · Go · Start here · Ours — No pull request merges while code the Contract covers can break unnoticed. [source](https://github.com/tools4imps/flinch)
- **Bats-core** · Infra · Start here — Test framework for Bash scripts and Unix programs. Shell scripts that agents write get a harness with TAP and JUnit output. [source](https://github.com/bats-core/bats-core)
- **cargo-mutants** · Rust · Start here — Breaks Rust code in small ways and reports which breaks the test suite missed. Shows which agent-written Rust tests pass whatever the code does. [source](https://github.com/sourcefrog/cargo-mutants)
- **Infection** · PHP · Start here — PHP mutation testing for PHPUnit and Pest, with minimum-score thresholds. The clear PHP choice, and its MSI threshold makes a merge gate easy. [source](https://github.com/infection/infection)
- **Mull** · C/C++ · Start here — LLVM-based mutation testing for C and C++. Native-code suites get the same escaped-mutant check other stacks have. [source](https://github.com/mull-project/mull)
- **mutaml** · Haskell/OCaml · Start here — Mutation testing for OCaml through a ppx rewriter. Fills the OCaml gap in mutation tooling.
- **Muter** · Swift · Start here — Mutation testing for Swift and Xcode projects. One of the few ways to check whether agent-written iOS tests would notice a break.
- **Mutineer** · Ruby · Start here — Mutation testing for Ruby on Prism, with Minitest and RSpec support and no runtime dependencies. Scores only the lines a pull request changed, and its kill matrix names the tests that never catch anything. [source](https://github.com/davidteren/mutineer)
- **mutmut** · Python · Start here — Python mutation testing with incremental runs and a terminal UI. Easy to run on pytest suites that agents grow quickly.
- **PIT (pitest)** · JVM · Start here — Bytecode mutation testing for the JVM with Maven, Gradle and Ant plugins. The default check for whether agent-written JUnit tests catch real breaks. [source](https://github.com/hcoles/pitest)
- **Stryker.NET** · .NET · Start here — Mutation testing for C# projects, run through dotnet test. Shows which C# tests pass whatever the code does, a common trait of tests written just to go green. [source](https://github.com/stryker-mutator/stryker-net)
- **Stryker4s** · JVM · Start here — Mutation testing for Scala through sbt and Maven. Brings a mutation score to Scala suites that agents extend. [source](https://github.com/stryker-mutator/stryker4s)
- **StrykerJS** · JS/TS · Start here — Mutation testing for JavaScript and TypeScript with runners for Jest, Vitest, Mocha and Karma. Gives agent-written JS tests a mutation score to gate on in CI. [source](https://github.com/stryker-mutator/stryker-js)
- **Arcmutate** · JVM — Commercial PIT extensions for Kotlin and Spring, plus pull request analysis. Mutation runs only on the changed lines of a PR, which keeps merges quick when agents push often.
- **Cosmic Ray** · Python — Python mutation testing that can spread work across many machines. Suits large Python suites where one machine takes too long. [source](https://github.com/sixty-north/cosmic-ray)
- **Dextool** · C/C++ — libclang tool suite with a mutation testing plugin for C and C++. An option beside Mull for embedded and safety-critical C code.
- **go-mutesting** · Go — Go mutation testing maintained by Avito as a fork of the original zimmski tool. A long-standing Go option with a different engine from flinch.
- **gremlins** · Go — Go mutation testing for small modules and microservices, with CI-friendly output. Thresholds let you fail a build on a weak mutation score. [source](https://github.com/go-gremlins/gremlins)
- **Major** · JVM — Research mutation framework that hooks into the Java compiler. Mostly used in studies. It gives a mutation score that is independent of PIT.
- **Mutahunter** · any — Asks an LLM to write realistic mutants for any language, then runs your tests. LLM mutants can reach bugs that operator-swap mutation misses.
- **mutant** · Ruby — Ruby mutation testing that works with RSpec and Minitest. The mature Ruby option for proving agent-written specs fail when behavior changes.
- **ooze** · Go — Go mutation testing that runs as an ordinary go test. Slots into the existing test command, so there is no new tooling to learn.
- **PIT Descartes** · JVM — PIT engine that replaces whole method bodies, giving fewer and faster mutants. A cheaper pass for large Java suites where full runs take too long.
- **Stryker Dashboard** · any — Hosts mutation reports and score badges for any tool that emits the shared report schema. Publishes mutation scores per branch, which backs rule 29. [source](https://github.com/stryker-mutator/stryker-dashboard)
- **universalmutator** · any — Regex-based mutation generator that works on nearly any source language. A fallback when no mutation tool exists for your stack.

## Approval and snapshot tests

- **insta** · Rust · Start here — Snapshot testing for Rust with inline snapshots and a review CLI. Snapshots pin current behavior, and a reviewer has to read each diff because an agent can accept a bad one. [source](https://github.com/mitsuhiko/insta)
- **Mneme** · Elixir · Start here — Snapshot-style auto assertions for ExUnit that write the expected value into the test. Brings an inline approval workflow to Elixir tests.
- **tasty-golden** · Haskell/OCaml · Start here — Golden test support for the Tasty framework in Haskell. The usual way to pin output in Haskell tests.
- **Approval Tests (ApprovalTests.Java)** · JVM — Approval testing for Java that compares output against a stored approved file. Pins what legacy code does today, so a change an agent makes by accident shows up as a diff. [source](https://github.com/approvals/ApprovalTests.Java)
- **Approvals.NodeJS** · JS/TS — Approval testing for Node with adapters for the common test runners. Approved files sit in plain view, which suits reviewers who find snapshot files too hidden. [source](https://github.com/approvals/Approvals.NodeJS)
- **ApprovalTests.cpp** · C/C++ — Approval testing for C++ that works with the major C++ test frameworks. Gives C++ code with no tests a characterization suite before an agent starts changing it. [source](https://github.com/approvals/ApprovalTests.cpp)
- **ApprovalTests.Python** · Python — Approval testing for Python with scrubbers and a pytest-friendly API. Freeze the output of code an agent is about to refactor, then see exactly what moved. [source](https://github.com/approvals/ApprovalTests.Python)
- **expect-test (Rust)** · Rust — Inline expected-output assertions for Rust that update themselves when you set an environment variable. Expected values live in the source file, so reviewers see them in the diff.
- **go-snaps** · Go — Jest-style snapshot testing for Go. Gives Go tests a stored-output check with an update flag.
- **goldie** · Go — Golden file testing for Go with an update flag. Suits CLI and template output where one file per case reads best.
- **inline-snapshot** · Python — Python snapshots written into the test source, with commands to fix or create them. Expected values land in the diff, so a changed snapshot gets seen in code review. [source](https://github.com/15r10nk/inline-snapshot)
- **Jest snapshots** · JS/TS — Built-in snapshot assertions in Jest, stored as files or inline. An agent can accept a snapshot update that nobody reads, so these need a review rule. [source](https://github.com/jestjs/jest)
- **ppx_expect** · Haskell/OCaml — Inline expect tests for OCaml that promote new output into the source file. Jane Street's way to keep expected output visible in review.
- **Smoke** · any — Runs commands and compares stdout, stderr and exit code to expected files. Golden-master tests for any CLI, whatever language it is written in.
- **spatie/phpunit-snapshot-assertions** · PHP — Snapshot assertions for PHPUnit. Pins output in PHP tests with files a reviewer can read.
- **syrupy** · Python — pytest snapshot plugin with pluggable serializers and file-per-snapshot output. Pins structured output in pytest with no hand-written expected values.
- **Verify** · .NET — Snapshot testing for .NET that stores verified files next to the tests. Diffs of agent changes become plain files a reviewer can open.

## Test suite health

- **diff-cover** · any · Start here — Reports coverage on only the lines a diff changed, from any XML coverage report. Lets you require coverage on new lines with no demand on the whole repo.
- **Trunk Flaky Tests** · any · Start here — Detects flaky tests from CI results and quarantines them so they stop blocking merges. When green merges itself, quarantine keeps flakes from draining the meaning of green.
- **BuildPulse** · any — Finds and quarantines flaky tests from CI runs, with an MCP server for AI assistants. An agent can read flake data through the MCP server before it touches a test.
- **cargo-llvm-cov** · Rust — Rust coverage using LLVM, with region and branch coverage options. Goes past line coverage for Rust.
- **cargo-nextest** · Rust — Faster Rust test runner that retries failures and marks tests as flaky. Separates flaky from broken so agents stop chasing noise. [source](https://github.com/nextest-rs/nextest)
- **CloudBees Smart Tests** · any — Machine-learning test selection and flaky detection, formerly sold as Launchable. Cuts test time on big suites while keeping the tests most likely to fail.
- **Codecov** · any — Hosted coverage with patch coverage checks on each pull request. Patch coverage is the diff-level gate for rule 29.
- **Codecov Test Analytics** · any — Tracks test run time and failure rates from JUnit XML and flags tests known to be flaky on main. Tells a PR author whether a red test is a known flake.
- **Datadog Test Optimization** · Ruby, Python, JS/TS, Go, JVM, .NET, Swift — CI test monitoring with flaky test management, early flake detection and test impact analysis. Retries new tests on first appearance, so agent-added tests get a flake check at once.
- **Develocity Predictive Test Selection** · JVM — Learns from build history to run only the tests relevant to a change. Keeps suites fast as agents add tests, and flaky or recently failed tests always run.
- **gotestsum** · Go — Go test runner wrapper that reruns failed tests and prints a failure summary. Its rerun-fails mode records which tests flake.
- **JNose** · JVM — Detects 21 test smells in JUnit tests and collects JaCoCo coverage. Flags weak patterns such as empty tests and missing assertions that agents tend to produce.
- **Knapsack Pro** · Ruby, JS/TS — Splits test suites across CI nodes by recorded run time. Speed matters when agents push many small changes.
- **pytest-randomly** · Python — Shuffles test order and reseeds random generators on every run. Exposes hidden order dependence in tests that were written one at a time.
- **pytest-testmon** · Python — Runs only the tests affected by your code changes, tracked per test and method. Keeps the local loop quick as agent-written suites grow. [source](https://github.com/tarpas/pytest-testmon)
- **test-prof** · Ruby — Profilers and factory tools that find slow and wasteful tests in RSpec and Minitest. Agents add tests fast, and this shows which ones cost the most time. [source](https://github.com/test-prof/test-prof)
- **undercover** · Ruby — Warns when changed methods lack test coverage, using git diff and a coverage report. Fails a PR whose new code has no tests, which is rule 29 at the diff level.

## Gone quiet

- **cupaloy** · Go — Go snapshot testing library with custom differs. A smaller option than go-snaps, though it has been quiet since 2023.
- **Exavier** · Elixir — Open source mutation testing library for Elixir. The permissively licensed Elixir option next to Muzak.
- **mutagen** · Rust — Earlier Rust mutation tester built on compiler plugins. Listed so Rust users know to pick cargo-mutants.
- **mutatest** · Python — Small Python mutation tester that changes operators and runs your tests. Quiet since 2023, so mutmut is the safer pick.
- **Muzak** · Elixir — Mutation testing for Elixir run through mix. The best-known Elixir option, though its last release came in 2022. [source](https://github.com/devonestes/muzak)
- **pytest-flakefinder** · Python — Runs each test many times to surface flaky ones. A quick flake check for a new agent-written test.
