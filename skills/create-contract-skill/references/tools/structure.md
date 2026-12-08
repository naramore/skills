<!-- source: https://impatientprogramming.org/tools/structure/ · fetched: 2026-12-04 · license: CC BY 4.0, Obie Fernandez -->

# Structure

Serves rule 19.


## Architecture and boundaries

- **ArchSpec** · Ruby · Start here — Declares Ruby and Rails components and boundaries in one file, and checks every change against them. Built for code agents write, and the check is plain static analysis, so a pass means the same thing every run. [source](https://github.com/crmne/archspec)
- **ArchUnit** · JVM · Start here — Writes Java architecture rules as unit tests covering layers, slices, cycles and naming. A change that breaks a layer fails the build with a clear message, so the rule holds without a reviewer. [source](https://github.com/TNG/ArchUnit)
- **ArchUnitNET** · .NET · Start here — C# port of ArchUnit that runs architecture rules inside your .NET test framework. The same test-based boundary checks for .NET, so a stray reference fails the build. [source](https://github.com/TNG/ArchUnitNET)
- **Boundary** · Elixir · Start here — Mix compiler that limits which Elixir modules may call each other and which libraries they may use. Violations show up as compile warnings, so every build tells an agent where it crossed a line.
- **cargo-deny** · Rust · Start here — Checks Rust dependencies for banned crates, duplicate versions, advisories and license rules. A ban list stops a second HTTP client or an unwanted crate from slipping in unnoticed. [source](https://github.com/EmbarkStudios/cargo-deny)
- **dependency-cruiser** · JS/TS · Start here — Checks JavaScript and TypeScript imports against dependency rules and flags circular imports. An import across a line you drew fails the build, and the tool draws the graph so the damage is visible.
- **Deptrac** · PHP · Start here — Defines architectural layers in PHP and fails when code depends across them in forbidden ways. Layer rules live in a YAML file and run in CI, so agent-written PHP stays inside its layers. [source](https://github.com/deptrac/deptrac)
- **go-arch-lint** · Go · Start here — Maps Go packages to components in a YAML file and fails when dependencies break the declared layers. One YAML file describes the layers, and CI checks every import against it.
- **Harmonize** · Swift · Start here — Swift architecture and convention rules written as unit tests, in the style of Konsist. Swift has few architecture-test options, and this one keeps layer rules in the test suite.
- **import-linter** · Python · Start here — Lets you declare allowed imports between Python packages and fails CI on violations. Contracts live in config and fail CI the moment an agent adds a forbidden import. [source](https://github.com/seddonym/import-linter)
- **depguard** · Go — Go linter that allows or denies imports per package using lists and file globs. Banning a package or blocking one layer from importing another takes a few lines of golangci-lint config.
- **eslint-plugin-boundaries** · JS/TS — ESLint plugin that classifies files into elements and checks which elements may import which. Boundary breaks appear as lint errors in the editor and in CI, right where the agent is working. [source](https://github.com/javierbrea/eslint-plugin-boundaries)
- **Konsist** · JVM — Kotlin static analyzer where architecture and convention rules are written as JUnit or Kotest tests. Naming and layer rules for Kotlin and Android code get checked on every test run. [source](https://github.com/LemonAppDev/konsist)
- **lintel** · Python, JS/TS, Go — One arch.yaml for dependency rules across Go, TypeScript and Python. A repo with several languages can keep all its dependency rules in a single file. [source](https://github.com/yasomaru/lintel)
- **Nx module boundaries** · JS/TS — Nx's enforce-module-boundaries ESLint rule limits which workspace projects may depend on which, using tags. Inside an Nx monorepo this check already exists, so agents meet it on every lint run. [source](https://github.com/nrwl/nx)
- **Packwerk** · Ruby — Shopify's Ruby tool that enforces package boundaries and privacy in Rails apps. A violation shows up the moment an agent reaches into another package's internals in a modular monolith.
- **PHPArkitect** · PHP — Architecture rules for PHP written as plain PHP: namespaces, naming, inheritance and types. Rules read like code, and baselines let a legacy project adopt them a step at a time.
- **PHPat** · PHP — PHPStan extension for architecture tests, written in readable rule objects. It runs inside PHPStan, so the pipeline gains no extra step. [source](https://github.com/carlosas/phpat)
- **pks** · Ruby — Rust implementation of Packwerk from the Ruby at Scale toolchain. A compiled checker stays cheap enough to run after every agent edit.
- **PyTestArch** · Python — ArchUnit-style architecture rules for Python, written as pytest tests. Rules sit beside the other tests, so the team has one place to look.
- **Sheriff** · JS/TS — Enforces module boundaries in TypeScript projects through barrel files and tag-based dependency rules. A small set of tag rules covers Angular and plain TypeScript, with CLI and ESLint modes. [source](https://github.com/sheriff-arch/sheriff)
- **Sonargraph** · Python, JVM, .NET, C/C++ — Architecture checker with a rule language for layers and cycles, plus a free build tool for quality gates. The rule file lives in version control and can fail the build.
- **Spring Modulith** · JVM — Spring Boot library that verifies module structure and generates module documentation. One verify call fails the tests when a module reaches into another module's internals. [source](https://github.com/spring-projects/spring-modulith)
- **Tach** · Python — Rust-based tool that enforces module boundaries and public interfaces in Python projects. It runs fast enough for pre-commit and adds public-interface checks to the import rules. [source](https://github.com/tach-org/tach)

## Gone quiet

- **JDepend** · JVM — Old Java package metrics tool for coupling, stability and cycles. It still turns up in older Java builds, and ArchUnit now covers the same ground with tests.
- **madge** · JS/TS — Draws module dependency graphs and finds circular dependencies and orphan modules in JavaScript. Its circular check works as a quick CI gate against the tangles agents create.
- **NetArchTest** · .NET — Fluent .NET library for enforcing architecture rules inside unit tests. Older .NET suites still use it for layer checks written as plain tests.
- **Structure101** · JVM, .NET, C/C++ — Commercial tool that shows code structure as a map and checks architecture rules against it. Large legacy codebases can see their tangles here before anyone sets rules.
