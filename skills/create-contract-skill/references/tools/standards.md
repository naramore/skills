<!-- source: https://impatientprogramming.org/tools/standards/ · fetched: 2026-12-04 · license: CC BY 4.0, Obie Fernandez -->

# Standards

Serves rule 19.


## Rules you write yourself

- **Praxis** · any · Ours — No pull request merges while a file breaks a convention your team wrote down. [source](https://github.com/zarpay/praxis-cli)
- **ast-grep** · any · Start here — Searches and rewrites code by syntax tree patterns, and lints with the same rules. A review comment becomes a YAML rule that fails the build the next time an agent repeats the mistake. [source](https://github.com/ast-grep/ast-grep)
- **CodeQL** · any — Treats code as a queryable database so teams can write semantic security and quality queries. Dataflow queries catch cross-file problems that pattern tools miss, and an agent can draft a new query from a bug report. [source](https://github.com/github/codeql)
- **Comby** · any — Structural search and replace with lightweight templates for most languages. The template syntax is short enough for an agent to write a bulk rewrite in one line. [source](https://github.com/comby-tools/comby)
- **Dylint** · Rust — Runs custom Clippy-style lints loaded from dynamic libraries. A Rust team gets project-specific lints without forking Clippy, so a repeated agent habit can become a build failure.
- **GritQL** · any — A query language for searching and rewriting code, used for custom lint rules and migrations. Rules are written as code snippets, which makes them easy for an agent to author and for a human to review. [source](https://github.com/biomejs/gritql)
- **Open Policy Agent (Conftest)** · Infra — Tests config files against policies written in Rego. A policy the machine checks covers infrastructure changes an agent proposes, with no one reading every line. [source](https://github.com/open-policy-agent/conftest)
- **Opengrep** · any — A community fork of Semgrep's engine that keeps taint analysis and other features open. Semgrep-style rules keep working with no dependence on one vendor's license terms. [source](https://github.com/opengrep/opengrep)
- **OpenRewrite** · JVM — Automated refactoring and lint-style recipes for JVM code, runnable from Maven and Gradle. Recipes apply framework upgrades and fixes the same way every time, which saves agent tokens and cuts risk. [source](https://github.com/openrewrite/rewrite)
- **Rector** · PHP — Automated refactoring and upgrades for PHP code, with custom rules written in PHP. Version upgrades and house rules roll across a PHP codebase with predictable results. [source](https://github.com/rectorphp/rector)
- **Roslyn custom analyzers** · .NET — Write your own analyzers and code fixes against the C# compiler's syntax and semantic model. An analyzer with a code fix lets an agent encode a convention and repair every existing violation. [source](https://github.com/dotnet/roslyn)
- **ruleguard** · Go — Define Go lint rules in a small DSL of code patterns. It runs inside golangci-lint through gocritic, so project rules ride the same CI step.
- **Semgrep** · any — Pattern matching for 30+ languages that finds bugs and enforces your own YAML rules. Rules look like the code they match, so an agent can write one straight from a review comment. [source](https://github.com/semgrep/semgrep)

## Linters and type checkers

- **actionlint** · Infra · Start here — Lints GitHub Actions workflow files, including expression types and embedded shell. Workflow YAML can't run locally, so an agent edits it blind. This catches the mistakes before the push.
- **Biome** · JS/TS, Web · Start here — One fast Rust tool that formats and lints JavaScript, TypeScript, CSS and JSON. One binary and one config file leave an agent a single command to run and little to misconfigure. [source](https://github.com/biomejs/biome)
- **Clippy** · Rust · Start here — The official Rust linter, with hundreds of lints for correctness, speed and idiom. Agent-written Rust compiles often enough. Clippy flags the clones, unwraps and odd idioms that slip past the compiler. [source](https://github.com/rust-lang/rust-clippy)
- **cppcheck** · C/C++ · Start here — A static analyzer for C and C++ that finds bugs without needing a build. Runs on code that doesn't build yet, so it can check an agent's work in progress. [source](https://github.com/cppcheck-opensource/cppcheck)
- **Dart analyzer and dart format** · Dart · Start here — The Dart SDK's built-in analyzer, lint rules and formatter, set in analysis_options.yaml. Strict-casts and strict-inference flags give hard feedback with nothing extra to install. [source](https://github.com/dart-lang/sdk)
- **Dialyzer and Dialyxir** · Elixir · Start here — Success typing analysis for BEAM languages, with Mix tasks from Dialyxir. It finds type discrepancies in code that has no annotations, which suits agent-written Elixir.
- **Error Prone** · JVM · Start here — A Google compiler plugin that turns common Java mistakes into compile errors. Bugs fail at compile time, and the plugin API lets a team add checks for its own conventions. [source](https://github.com/google/error-prone)
- **golangci-lint** · Go · Start here — Runs dozens of Go linters in parallel, including dupl, gocyclo, gocognit, unused and depguard. One config turns on duplication, complexity, dead-code and import rules for every change. [source](https://github.com/golangci/golangci-lint)
- **hadolint** · Infra · Start here — Lints Dockerfiles against best practices and runs ShellCheck on RUN lines. Unpinned base images and root users are old tutorial habits that agents copy, and this flags both.
- **ktlint** · JVM · Start here — A Kotlin linter and formatter with autocorrect. Autocorrect keeps agent-written Kotlin on the official style with no manual fixes. [source](https://github.com/ktlint/ktlint)
- **markdownlint** · any · Start here — Checks Markdown files for structure and style issues. Agent-written docs and instruction files stay consistent. Run it through markdownlint-cli2.
- **PHPStan** · PHP · Start here — A PHP static analyzer that finds bugs without running the code. Higher levels demand precise types, which stops loosely typed PHP from reaching review. [source](https://github.com/phpstan/phpstan)
- **Roslyn analyzers and .NET code analysis** · .NET · Start here — Built-in compiler analyzers for .NET, configured through .editorconfig and warnings-as-errors. TreatWarningsAsErrors with AnalysisMode set to All makes the compiler the first reviewer of agent code. [source](https://github.com/dotnet/roslyn-analyzers)
- **Ruff** · Python · Start here — A fast Python linter and formatter that replaces Flake8, isort and Black. It runs in milliseconds, so an agent can lint after every edit and fix what it finds before anyone looks. [source](https://github.com/astral-sh/ruff)
- **Scalafmt** · JVM · Start here — The standard code formatter for Scala. Layout gets settled by the tool, so agents and humans produce identical diffs. [source](https://github.com/scalameta/scalafmt)
- **ShellCheck** · Infra · Start here — Finds bugs and pitfalls in shell scripts. Agents write a lot of bash, and quoting mistakes are the classic failure ShellCheck catches. [source](https://github.com/koalaman/shellcheck)
- **SQLFluff** · Infra · Start here — A SQL linter and formatter that supports many dialects and dbt templates. Agents write SQL fast and unevenly. This fixes layout and flags ambiguous constructs. [source](https://github.com/sqlfluff/sqlfluff)
- **Standard Ruby** · Ruby · Start here — A RuboCop configuration with fixed rules and no options to argue about. With nothing to configure, agents and humans share one style and the config can't drift.
- **swift-format** · Swift · Start here — Apple's official Swift formatter and linter, bundled with the toolchain. It ships with Xcode toolchains, so agents running in CI have nothing extra to install.
- **TFLint** · Infra · Start here — Lints Terraform for provider-specific errors and deprecated syntax. Invalid instance types and bad arguments get caught before an agent's plan reaches a cloud account.
- **Vale** · any · Start here — A prose linter that checks writing against style rules you define. Bans house-style tics in docs and release notes, which counters the stock phrasing of model output. [source](https://github.com/vale-cli/vale)
- **yamllint** · Infra · Start here — Lints YAML for syntax errors and style problems. A cheap check on the config files that agents edit most often.
- **Checkstyle** · JVM — Java style checker, with checks that cap cyclomatic complexity and method nesting. Maven and Gradle builds fail on oversized methods and style slips, whoever wrote them. [source](https://github.com/checkstyle/checkstyle)
- **Credo** · Elixir — Elixir static analysis with checks for cyclomatic complexity, ABC size, nesting and more. Strict mode turns its findings into CI failures.
- **detekt** · JVM — Kotlin static analyzer with complexity and unused-code rules and a baseline file for old code. Complexity and unused-code limits live in one config, and the baseline holds new code to them. [source](https://github.com/detekt/detekt)
- **EditorConfig** · any — A shared file for indentation and line endings that editors and agents both read. One file sets baseline whitespace for every editor and agent that touches the repo. [source](https://github.com/editorconfig)
- **ESLint** · JS/TS — The pluggable JavaScript and TypeScript linter, with thousands of rules from plugins. Most JavaScript projects already run it, so a new rule an agent writes lands where every pull request will hit it. [source](https://github.com/eslint/eslint)
- **Laravel Pint** · PHP — An opinionated PHP formatter built on PHP-CS-Fixer for Laravel projects. Zero-config formatting lets an agent run one command with no rules to choose. [source](https://github.com/laravel/pint)
- **mypy** · Python — The original static type checker for Python. Strict mode turns the type hints an agent writes into checks that fail the build when they are wrong. [source](https://github.com/python/mypy)
- **oxlint** · JS/TS — A very fast Rust linter for JavaScript and TypeScript with ESLint-compatible rules, plus oxfmt for formatting. It finishes in milliseconds, so an agent can lint after every edit and skip the wait for CI. [source](https://github.com/oxc-project/oxc)
- **PHP-CS-Fixer** · PHP — Fixes PHP code to match PSR and Symfony style. Autofixing holds agent output to PSR style and spares the review thread a round of nitpicks. [source](https://github.com/PHP-CS-Fixer/PHP-CS-Fixer)
- **Prettier** · JS/TS, Web — An opinionated code formatter for web languages, Markdown, YAML and more. Formatting drops out of review because every file gets rewritten the same way. [source](https://github.com/prettier/prettier)
- **Psalm** · PHP — A PHP static analyzer with taint analysis for security flaws. Taint tracking finds the injection paths that appear when an agent concatenates user input into a query. [source](https://github.com/vimeo/psalm)
- **Pyrefly** · Python — Meta's Rust type checker for Python, successor to Pyre. It infers types even in unannotated code, which helps when agents write loosely typed Python. [source](https://github.com/facebook/pyrefly)
- **Pyright** · Python — Microsoft's fast Python type checker, also the engine behind Pylance. Strict inference catches agent mistakes even in lightly annotated code. [source](https://github.com/microsoft/pyright)
- **RBS and Steep** · Ruby — Steep type checks Ruby against RBS signature files that ship with Ruby itself. RBS is the official signature format, so an agent can generate and check signatures with no third-party DSL.
- **RuboCop** · Ruby — Checks Ruby style and common bugs, and fixes many of them on its own. Custom cops are plain Ruby, so a team convention an agent keeps breaking can become a cop in an afternoon. [source](https://github.com/rubocop/rubocop)
- **rustfmt** · Rust — The official Rust code formatter. Formatting leaves the review conversation entirely. [source](https://github.com/rust-lang/rustfmt)
- **shfmt** · Infra — Formats shell scripts. Agent-written scripts come out uniform, which keeps diffs small.
- **Sorbet** · Ruby — A fast gradual type checker for Ruby, built by Stripe. A type error gives an agent a quick, hard signal that a change broke a method contract. [source](https://github.com/sorbet/sorbet)
- **SpotBugs** · JVM — Finds bug patterns in JVM bytecode, successor to FindBugs. It reads compiled output, so it catches the null and concurrency bugs that hide in plausible-looking agent code. [source](https://github.com/spotbugs/spotbugs)
- **Spotless** · JVM — A Gradle and Maven plugin that applies formatters across many languages. A single spotlessCheck task enforces formatting across a JVM monorepo.
- **staticcheck** · Go — A Go analyzer that finds bugs, deprecated calls, unused code and needless complexity. Catches the subtle Go mistakes that compile and pass tests, which is where agent-written code tends to hide them. [source](https://github.com/dominikh/go-tools)
- **StyleCop Analyzers** · .NET — Roslyn analyzers that enforce C# layout and documentation style. Style rules in the build keep agent-written C# in the house layout.
- **stylelint** · Web — Lints CSS and its dialects for errors and convention violations. Stylesheet mistakes are hard to spot in a diff, and an agent won't see them by reading it. [source](https://github.com/stylelint/stylelint)
- **SwiftLint** · Swift — Swift linter with rules for cyclomatic complexity and for function and type body length. The standard Swift linter keeps all its limits in one YAML file.
- **ty** · Python — Astral's Rust type checker and language server for Python. It comes from the makers of Ruff and uv and is built for speed, so type checks fit in an agent's edit loop. [source](https://github.com/astral-sh/ty)
- **TypeScript strict mode** · JS/TS — The compiler's strict flag turns on the checks that catch null, any and unsafe assignment. A strict tsc run is the cheapest correctness check in the stack, and it rejects plausible but wrong code. [source](https://github.com/microsoft/TypeScript)
- **typos** · any — A fast source code spell checker with low false positives. A misspelled identifier gets copied through the codebase by the next agent that reads it.
- **Zuban** · Python — A Rust Python type checker and language server aiming to match mypy behavior. Teams with configs tuned to mypy semantics get a faster drop-in. [source](https://github.com/zubanls/zuban)

## Hook runners and linter bundles

- **pre-commit** · any · Start here — A framework for managing git hooks from a shared YAML file of linters. Hooks run before every commit, the earliest point to stop an agent's bad change. [source](https://github.com/pre-commit/pre-commit)
- **Husky** · JS/TS — Runs scripts on git hooks in npm projects. It is the usual hook setup in JavaScript repos, and it pairs with lint-staged. [source](https://github.com/typicode/husky)
- **Lefthook** · any — A fast Go git hooks manager with parallel runs and no runtime dependency. One binary and parallel jobs keep commit hooks quick enough that agents run them every time. [source](https://github.com/evilmartians/lefthook)
- **MegaLinter** · any — Runs linters for 50 languages and many formats in one CI step. One config and one container give every stack a full lint pass, with fixes pushed back as a PR. [source](https://github.com/oxsecurity/megalinter)
- **pre-commit.ci** · any — A hosted service that runs pre-commit on pull requests and pushes autofixes. Formatting on an agent's PR gets fixed with no CI config to write. [source](https://github.com/pre-commit-ci)
- **reviewdog** · any — Posts linter output as inline pull request review comments. Lint failures land on the exact lines of an agent's PR, where the agent will read them.
- **Super-Linter** · any — A GitHub Action that bundles many linters into one container. A repo with mixed languages gets drop-in coverage with no tool installs.
- **Trunk Check** · any — Installs and runs 100+ linters, formatters and security tools with hold-the-line checks on new changes. Hold-the-line lets an old codebase enforce rules only on the lines an agent touched. [source](https://github.com/trunk-io/plugins)
