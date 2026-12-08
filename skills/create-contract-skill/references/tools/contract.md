<!-- source: https://impatientprogramming.org/tools/contract/ · fetched: 2026-12-04 · license: CC BY 4.0, Obie Fernandez -->

# The Contract

Serves rules 13, 20, 29.


## Specs that run

- **covenant** · Elixir · Start here · Ours — No pull request merges while the Contract has an obligation no passing test proves. [source](https://github.com/tools4imps/covenant)
- **Behat** · PHP · Start here — Gherkin BDD framework for PHP with Symfony and Laravel extensions. Feature files pin PHP behavior, and the agent has to keep them green. [source](https://github.com/Behat/Behat)
- **Behave** · Python · Start here — Gherkin feature files with Python step definitions. CI runs a plain-language contract on every agent change in a Python project. [source](https://github.com/behave/behave)
- **Cucumber** · Ruby, JS/TS · Start here — Plain-language Given/When/Then scenarios in Gherkin that run as tests against the app. A Gherkin contract reads cleanly to people and runs on every change, so agent output gets judged against it. [source](https://github.com/cucumber)
- **Cucumber-JVM** · JVM · Start here — Cucumber for Java and other JVM languages, with JUnit Platform integration. JVM teams run Gherkin contracts in the same build as their unit tests. [source](https://github.com/cucumber/cucumber-jvm)
- **cucumber-rs** · Rust · Start here — A native Rust implementation of Cucumber with async step functions. Feature files stay executable beside cargo test in Rust projects. [source](https://github.com/cucumber-rs/cucumber)
- **Godog** · Go · Start here — The official Cucumber implementation for Go, run through go test. Go services state their contract in Gherkin and fail the build when an agent drifts from it.
- **Pact** · any · Start here — Consumer-driven contract tests: consumers record expectations and providers verify them. When different agents change each side of a service boundary, the contracts get enforced mechanically. [source](https://github.com/pact-foundation)
- **Quick** · Swift · Start here — Describe/it style behavior specs for Swift and Objective-C, paired with Nimble matchers. Behavior-style specs give iOS agents a shape to satisfy.
- **Reqnroll** · .NET · Start here — Open-source Gherkin BDD framework for .NET, the community successor to SpecFlow. Executable Given/When/Then contracts that an agent has to satisfy before a change merges. [source](https://github.com/reqnroll/Reqnroll)
- **Schemathesis** · any · Start here — Reads an OpenAPI or GraphQL schema and generates requests that find crashes and spec violations. The API schema becomes an executable Contract, and the tool tests a server written in any language. [source](https://github.com/schemathesis/schemathesis)
- **byexample** · any — Runs code examples in Markdown and text files as regression tests. Docs in many languages turn into tests, so prose cannot claim behavior the code lost. [source](https://github.com/byexamples/byexample)
- **Cabbage** · Elixir — Compiles Gherkin feature files into ExUnit tests for Elixir. Elixir teams run feature-file contracts through the test runner they already use.
- **Concordion** · Ruby, Python, JVM, .NET — Specification by example in Markdown or HTML, with instrumented prose that runs as tests. The spec is an ordinary document with checks embedded, so prose and proof share one file. [source](https://github.com/concordion/concordion)
- **Cucumber-CPP** · C/C++ — Lets Cucumber run step definitions written in C++ over a wire protocol. Native code gets Gherkin-level acceptance checks without a rewrite in another language.
- **Elixir ExUnit doctests** · Elixir — Runs iex-style examples in @doc strings as tests. Module documentation doubles as a checked specification. [source](https://github.com/elixir-lang/elixir)
- **FitNesse** · JVM — A wiki where acceptance tests are tables that run against the system. Non-programmers write expected values in wiki tables and the machine checks them. [source](https://github.com/unclebob/fitnesse)
- **Gauge** · Ruby, Python, JS/TS, JVM, .NET — Markdown specifications that run as tests, with plugins for many languages. Specs live as plain Markdown, which agents and reviewers can both read and edit. [source](https://github.com/getgauge/gauge)
- **Hurl** · any — HTTP requests and assertions written in plain text files and run from a single binary. An API contract in a readable text file that CI runs and reports on. [source](https://github.com/Orange-OpenSource/hurl)
- **Karate** · JVM — Gherkin-style API, mock, performance and UI tests in one framework. API behavior is specified once and reused for functional and load checks. [source](https://github.com/karatelabs/karate)
- **Prysk** · Python — A maintained fork of cram for testing command-line tools via shell transcripts. Keeps CLI transcript tests alive now that cram has stalled. [source](https://github.com/prysk/prysk)
- **pytest-bdd** · Python — Gherkin scenarios run inside pytest, sharing fixtures with the rest of the suite. Feature-file contracts sit beside ordinary pytest tests, so one runner and one coverage report cover both. [source](https://github.com/pytest-dev/pytest-bdd)
- **Python doctest** · Python — Runs interactive examples embedded in docstrings and text files and checks their output. Doc examples fail the build when the code changes, which keeps agent-written docs honest. [source](https://github.com/python/cpython)
- **Robot Framework** · Python — Keyword-driven acceptance testing with tabular and Gherkin-style test files. Keyword libraries turn acceptance criteria into checks that run against web, API and embedded targets. [source](https://github.com/robotframework/robotframework)
- **Rust doc tests** · Rust — Code blocks in doc comments compile and run as part of cargo test. Every documented example is checked on each change, so API docs cannot drift unnoticed. [source](https://github.com/rust-lang/rust)
- **Specmatic** · any — Turns OpenAPI, AsyncAPI, GraphQL and gRPC specs into executable contract tests and stubs. The API spec is the contract, so agent code is tested against it and dependencies are stubbed from it. [source](https://github.com/specmatic/specmatic)
- **Spock** · JVM — Groovy test framework whose given/when/then blocks read as specifications. Data-driven where-blocks give agents a compact table of expected behavior to meet. [source](https://github.com/spockframework/spock)
- **testscript (go-internal)** · Go — Shell-like test scripts with txtar archives, extracted from the Go toolchain's own tests. CLI behavior becomes a plain script with fixtures inline, easy for agents to read and extend. [source](https://github.com/rogpeppe/go-internal)
- **Varar** · Ruby, Python, JS/TS, Go, Rust, JVM, .NET — Turns plain Markdown examples into tests so documentation fails when behavior drifts. Docs written for agents double as the contract, with one conformance corpus across eight languages. [source](https://github.com/varar-dev/varar)

## Spec-driven agent tools

- **GitHub Spec Kit** · any · Start here — CLI and templates that move agents from spec to plan to tasks to code. The spec files and task files sit in version control and give the agent a written contract to build from.
- **Agent OS** · any — Extracts coding standards from a codebase and injects them into agent specs. Standards become written inputs that shape every spec an agent works from. [source](https://github.com/buildermethods/agent-os)
- **Augment Cosmos** · any — Cloud agent platform with living specs and shared memory for team-scale delivery. Keeps specs updated as agents change code, which suits teams spread across many repos.
- **BMAD-METHOD** · any — Role-based agent workflow from idea through PRD, architecture and stories to code. Heavy up-front documents give agents detailed intent and cost the team some ceremony.
- **cc-sdd** · any — Spec-driven harness that turns approved specs into long-running implementation runs with independent review. An independent review step and auto-debug check each spec-driven run, across eight different agents.
- **Claude Task Master** · any — Parses a PRD into dependency-ordered tasks that agents work through, via CLI and MCP. A written requirements doc becomes a task graph an agent can walk in order.
- **CodeMySpec** · any — Enforces a behavioral spec as a gate, then verifies the running app. A failing behavioral spec blocks the merge, which makes the spec a gate.
- **GSD (Get Shit Done)** · any — Context-engineering and spec-driven workflow for Claude Code and other agents. Work splits into fresh-context phases that follow written plans.
- **Kiro** · any — AWS agentic IDE and CLI that turns prompts into requirements, design and tasks, with property-based checks. Specs in EARS notation and property-based tests give a checkable contract inside one product.
- **OpenSpec** · any — Lightweight spec framework: propose a change, write spec deltas, apply, then archive. Delta-style specs fit existing codebases, where the contract grows one change at a time. [source](https://github.com/Fission-AI/OpenSpec)
- **Pimzino claude-code-spec-workflow** · any — Claude Code commands for requirements, design, tasks and implementation, plus a bug-fix flow. A small example of the spec-first loop built only on Claude Code commands.
- **Tessl** · any — Platform for agent skills, policy checks and review loops, started as a spec-centric framework. A skills registry plus governance tools lets a team enforce shared standards on agent output. [source](https://github.com/tesslio)

## API contracts

- **buf** · any · Start here — Lints Protobuf files and detects breaking changes against an earlier version. A breaking proto change fails the check, so an agent cannot quietly ship an incompatible schema. [source](https://github.com/bufbuild/buf)
- **GraphQL Inspector** · any · Start here — Diffs GraphQL schemas, finds breaking changes and validates documents against a schema. Fails the build when a schema edit would break queries that clients already send. [source](https://github.com/graphql-hive/graphql-inspector)
- **oasdiff** · any · Start here — Compares two OpenAPI specs and lists changes that would break existing clients. One command fails the pull request when an agent changes the public API in an incompatible way. [source](https://github.com/oasdiff/oasdiff)
- **Ajv** · JS/TS — Validates JSON against JSON Schema in tests and at runtime. Schemas checked in CI catch a payload shape change before an agent's edit reaches production. [source](https://github.com/ajv-validator/ajv)
- **Apollo GraphOS schema checks** · any — Checks proposed GraphQL schema changes against real client traffic before they ship. Real usage data tells you whether a change breaks a client, which an agent has no way to guess.
- **AsyncAPI tooling** · any — Spec, CLI, validator and code generators for event-driven APIs described in AsyncAPI. Gives message-based services a written contract that tests and generators can both use. [source](https://github.com/asyncapi)
- **Microcks** · any — Mocks and contract-tests APIs from OpenAPI, AsyncAPI, gRPC and GraphQL specs. One spec feeds consumer mocks and provider tests, so both sides of a change get checked. [source](https://github.com/microcks/microcks)
- **openapi-diff** · JVM — Compares two OpenAPI specs and reports incompatible changes. A JVM-friendly option for the same breaking-change gate that oasdiff provides.
- **PactFlow** · any — A hosted Pact broker with can-i-deploy checks and bi-directional contract testing against OpenAPI. Shows each service's contract status in one place, so a deploy gate can block an incompatible release.
- **Postman CLI / Newman** · any — Runs Postman collections and tests from the command line in CI. Teams with collections already built get an API regression gate without writing new tests. [source](https://github.com/postmanlabs/newman)
- **Prism** · any — Mocks an API from its OpenAPI file and validates requests and responses against it. Frontend agents can build against the spec before any backend exists. [source](https://github.com/stoplightio/prism)
- **Spectral** · any — Lints OpenAPI, AsyncAPI and JSON documents against custom rulesets. House API style becomes rules that fail the build, so agent output stays inside the standard. [source](https://github.com/stoplightio/spectral)
- **Spring Cloud Contract** · JVM — Generates provider tests and consumer stubs from contracts written in Groovy, YAML or Kotlin. Contracts generate the provider tests, so an agent changing either Spring service faces the same check. [source](https://github.com/stubborn-sh/stubborn-contract)
- **Vacuum** · any — A fast OpenAPI linter that reads Spectral rulesets and adds its own rules. Large specs lint quickly in CI, and existing Spectral rulesets carry over. [source](https://github.com/daveshanley/vacuum)
- **WireMock** · JVM — Mocks HTTP APIs with stubs and verifies the requests it receives. Pins third-party API behavior so agent-written code is tested against a fixed response. [source](https://github.com/wiremock/wiremock)

## Traceability and contract coverage

- **Allure TestOps** · any — Test management platform that maps requirements to automated tests and reports. Publishes coverage per requirement from the test runs a team already has.
- **Doorstop** · Python — Requirements as YAML files in git, linked by ID, with checks for broken links. Requirements live beside the code and diff cleanly, so an agent can edit them in a pull request. [source](https://github.com/doorstop-dev/doorstop)
- **Jama Connect** · any — Commercial requirements management with live traceability and impact analysis. Regulated teams need audited links from requirement to test, whoever wrote the code.
- **OpenFastTrace** · JVM — Traces requirements from Markdown or RST specs to code and tests, and reports gaps. The build fails when a requirement has no covering test or code, which gives you contract coverage you can publish.
- **Reqflow** · any — Checks coverage between requirement documents and design or test documents. A light coverage check for document-based requirement chains. [source](https://github.com/goeb/reqflow)
- **sphinx-needs** · Python — Sphinx extension that defines requirements, specs and tests as linked objects with filters and charts. Builds traceability tables and coverage charts straight from the docs in the repo. [source](https://github.com/useblocks/sphinx-needs)
- **StrictDoc** · Python — Requirements and docs in a plain-text format, with a web editor and source-code traceability. Links requirements to source files and tests, and exports reports for audits. [source](https://github.com/strictdoc-project/strictdoc)
- **Tracey** · Rust — Spec coverage tool that links annotated rules in markdown specs to code references. Reports which spec rules have an implementation and a test.
- **ubCode** · Python — Language server and indexer from useblocks for needs-based documentation. Checks across large requirement sets run fast and come with editor support.
- **Xray (Jira)** · any — Jira test management that links requirements to tests, with Cucumber import and coverage reports. Shows requirement coverage inside the Jira tracker where the specs already live.

## Gone quiet

- **cram** · any — Tests for command-line programs written as shell transcripts in text files. A transcript is the plainest contract for a CLI, and a diff shows drift at once. [source](https://github.com/aiiie/cram)
- **Dredd** · any — Checks a running API against its API Blueprint or OpenAPI description. Older pipelines still run it, and Schemathesis or Specmatic cover the same job with active maintenance. [source](https://github.com/apiaryio/dredd)
- **Optic** · any — Diffed OpenAPI specs in pull requests and flagged breaking changes. Existing users should plan a move to a maintained diff tool such as oasdiff.
- **SpecFlow** · .NET — The original Gherkin BDD framework for .NET, now superseded by Reqnroll. Many .NET codebases still carry SpecFlow feature files that can move to Reqnroll with few changes.
- **Step CI** · any — Tests REST, GraphQL, gRPC and other APIs from YAML workflows. Declarative API checks run in CI without a test framework. [source](https://github.com/stepci/stepci)
- **Testing Steps** · JS/TS — Acceptance tests written as ordered lists of steps with expectations. A lighter spec format that reads like manual test steps and still runs. [source](https://github.com/jonathanconway/testing-steps)
