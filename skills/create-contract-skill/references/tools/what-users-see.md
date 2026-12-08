<!-- source: https://impatientprogramming.org/tools/what-users-see/ · fetched: 2026-12-04 · license: CC BY 4.0, Obie Fernandez -->

# What users see

Serves rules 18, 24.


## End-to-end and UI exploration

- **Capybara** · Ruby · Start here — Writes browser tests in Ruby as user actions like click and fill in, on Rack or Selenium. The default system-test layer for Rails gives agent-written features a user-level check in the same language. [source](https://github.com/teamcapybara/capybara)
- **Detox** · JS/TS, Swift, Android · Start here — Gray-box end-to-end tests for React Native that sync with the app to avoid flaky waits. Flaky waits hurt most when a gate runs on every agent change, and syncing with the app cuts them. [source](https://github.com/wix/Detox)
- **Espresso** · JVM, Android · Start here — Google's in-process UI test framework for Android that waits for the UI thread to go idle. Fast, stable instrumented tests run in CI against emulators for every agent-written Android change. [source](https://github.com/android/android-test)
- **Flutter integration_test** · Dart · Start here — Runs full-app tests of a Flutter app on a device or emulator, written in Dart. The built-in path for Flutter UI gates, with widget tests as a cheaper first layer. [source](https://github.com/flutter/flutter)
- **Playwright** · Python, JS/TS, JVM, .NET, Web · Start here — Drives Chromium, Firefox and WebKit from code, with a test runner, tracing and screenshot assertions. Most coding agents already use it as their browser layer, and its tests are plain code a machine can rerun. [source](https://github.com/microsoft/playwright)
- **XCUITest** · Swift · Start here — Apple's built-in UI testing framework for iOS, macOS and other Apple platforms. The native gate for Swift apps, and it runs in Xcode Cloud or on any macOS CI runner.
- **Android UI/Application Exerciser Monkey** · Android — Sends pseudo-random taps and key events to an Android app to look for crashes. A crash smoke test that needs no setup for any Android build in CI.
- **Appium** · Swift, Android — Automates native, hybrid and desktop apps through the WebDriver protocol with pluggable drivers. One protocol spans many platforms, and agent-based test tools often sit on top of it. [source](https://github.com/appium/appium)
- **Cypress** · JS/TS, Web — Runs end-to-end and component tests inside the browser, with time-travel debugging. Teams with a large Cypress suite give agents a base of tests to extend and a CI gate to satisfy. [source](https://github.com/cypress-io/cypress)
- **Fastbot** · Swift, Android — ByteDance's model-based random UI exploration tool for mobile apps. It reaches deeper screens in agent-built apps than plain monkey testing does.
- **Katalon Studio** · Swift, Android, Web — An all-in-one test authoring and execution suite for web, mobile, API and desktop. One commercial tool for teams that want non-coders to author the gates, with AI test generation and self-healing.
- **mabl** · Swift, Android, Web — A cloud platform for low-code and agent-assisted end-to-end, API and accessibility testing. One service covers UI, API and accessibility gates for teams with no in-house test engineers.
- **Maestro** · JS/TS, Swift, Android, Dart, Web — Runs mobile and web UI flows written as short YAML files, with no driver setup. YAML flows are easy for an agent to write and read, and the Maestro MCP lets agents run them directly. [source](https://github.com/mobile-dev-inc/Maestro)
- **Magnitude** · JS/TS, Web — Open source AI test runner that plans test steps and runs them in a live browser. Plain-language tests let an agent state the expected behavior and have it checked on every change. [source](https://github.com/magnitudedev/magnitude)
- **Meticulous** · JS/TS, Web — Records real user sessions and replays them against each pull request to catch UI regressions. Tests come from actual customer behavior, so nobody has to guess what users do.
- **Midscene.js** · Swift, Android, Web — Vision-driven agent SDK that drives and asserts on web, mobile and desktop UIs with multimodal models. It works from screenshots, so canvas, native and desktop surfaces that accessibility trees miss get tested too. [source](https://github.com/web-infra-dev/midscene)
- **Momentic** · Swift, Android, Web — AI-assisted test platform where tests are written in plain English and heal themselves. Plain-language tests keep up with the UI churn that agent-generated changes bring.
- **Patrol** · Swift, Android, Dart — Extends Flutter tests to reach native UI like permission dialogs and notifications. Flutter features that hit native prompts need it, since plain integration_test cannot touch them. [source](https://github.com/leancodepl/patrol)
- **Playwright MCP and Test Agents** · Web — Lets an AI agent drive a real browser through accessibility snapshots, with agents that plan, write and repair tests. An agent can explore the running app, write the test and fix it when the UI shifts.
- **QA Wolf** · Swift, Android, Web — A managed service that writes, runs and maintains Playwright end-to-end tests for you. A vendor owns coverage and upkeep, so test growth keeps pace with agent velocity.
- **Selenium** · Ruby, Python, JS/TS, JVM, .NET, Web — The original browser automation standard, with bindings in most languages. Large legacy suites already run on it, and agents can keep extending them in the team's own language. [source](https://github.com/SeleniumHQ/selenium)
- **Stagehand** · Python, JS/TS, Go, Web — An SDK that adds act, observe and extract commands in natural language to Playwright-style browser control. An agent drives the UI with plain instructions and recovers when the layout changes. [source](https://github.com/browserbase/stagehand)
- **TestCafe** · JS/TS, Web — A Node.js end-to-end test framework that needs no WebDriver. Existing TestCafe suites stay useful as agent gates, though Playwright has taken most new use. [source](https://github.com/DevExpress/testcafe)
- **Testim** · Swift, Android, Web — Low-code UI test authoring with AI-based locators that adapt when pages change. Self-healing locators cut suite upkeep when agents rework markup.
- **WebdriverIO** · JS/TS, Swift, Android, Web — Automates browsers and mobile apps from Node.js using WebDriver and WebDriver BiDi. One JavaScript suite covers web and native mobile, and an MCP server is available for agents. [source](https://github.com/webdriverio/webdriverio)

## Accessibility

- **axe-core** · JS/TS, Web · Start here — The rules engine that finds WCAG violations in rendered HTML. Most other accessibility gates run on it, so a failing axe check is a dependable build breaker. [source](https://github.com/dequelabs/axe-core)
- **eslint-plugin-jsx-a11y** · JS/TS, Web · Start here — Lints JSX for accessibility mistakes like missing alt text and bad ARIA roles. It fires at edit time, so an agent hears about the mistake in seconds and needs no browser.
- **@axe-core/playwright** · JS/TS, Web — Runs axe-core inside Playwright tests so accessibility violations fail the test. The team gets an accessibility gate inside the end-to-end tests that already run on every agent change.
- **Accessibility Insights** · Android, Web — Microsoft's accessibility tools, with automated checks, guided manual tests and a CI scanner. Covers the manual checks automation misses, and its CI action can fail a build on agent-written pages. [source](https://github.com/microsoft/accessibility-insights-web)
- **AccessibilitySnapshot** · Swift — Snapshots how VoiceOver reads an iOS view and diffs it against a saved reference. Accessibility labels on agent-written iOS screens become a diff a reviewer can read.
- **Deque axe DevTools** · Swift, Android, Web — Deque's paid suite for automated and guided accessibility testing on web and mobile. Adds mobile coverage, issue tracking and reports on top of free axe-core, plus an MCP server for agents.
- **Evinced** · Swift, Android, Web — A commercial accessibility testing platform with SDKs for CI and developer tools. Its IDE and agent integrations can flag issues while the code is still being generated.
- **IBM Equal Access Accessibility Checker** · JS/TS, Web — IBM's rule engine and browser extension, with Node and Playwright integrations for CI. A second rule set that can catch issues axe misses, usable as its own build gate. [source](https://github.com/IBMa/equal-access)
- **jest-axe / vitest-axe** · JS/TS, Web — Test matchers that run axe against rendered components in unit tests. Accessibility errors surface at component level, long before a browser is involved. [source](https://github.com/NickColley/jest-axe)
- **Lighthouse CI** · Web — Runs Lighthouse on each commit and fails the build when category scores such as accessibility drop. One threshold covers accessibility, performance and SEO on every pull request.
- **Pa11y** · Web — A command-line accessibility runner that tests pages with axe or HTML CodeSniffer. One CI command exits nonzero on violations, and Pa11y CI scans whole lists of URLs. [source](https://github.com/pa11y/pa11y)
- **Storybook a11y addon** · JS/TS, Web — Runs axe on every Storybook story, in the UI and in the test runner. Every component state gets checked with no extra test files for an agent to write. [source](https://github.com/storybookjs/storybook)

## Visual regression

- **Chromatic** · JS/TS, Web · Start here — Cloud visual testing from the Storybook team, with a review workflow and turbo snapshots. Agent-generated UI changes reach merge with a visual baseline a human has approved. [source](https://github.com/chromaui/chromatic-cli)
- **Roborazzi** · JVM, Android · Start here — Screenshot testing for Android built on Robolectric, with image diffs and optional AI descriptions. It runs on the JVM and supports Compose, so wiring it into every Android pull request is easy.
- **swift-snapshot-testing** · Swift · Start here — Snapshot assertions for Swift values, including images of views and text dumps. SwiftUI and UIKit output gets pinned, so any agent change to it shows up as a diff.
- **Applitools Eyes** · Swift, Android, Web — AI-based visual comparison that ignores rendering noise and flags real layout changes. Fewer false diffs help when agents produce many small UI changes a day. [source](https://github.com/applitools)
- **Argos** · JS/TS, Web — Open source visual review platform that works with Playwright, Cypress and Storybook. A self-hostable option beside Percy and Chromatic, with pull request status checks. [source](https://github.com/argos-ci/argos)
- **BackstopJS** · Web — Config-driven screenshot comparison across viewports using Puppeteer or Playwright. A self-hosted visual gate with no vendor attached.
- **Happo** · JS/TS, Web — Cross-browser screenshot testing for components and pages, reviewed in pull requests. A hosted baseline manager with strong Storybook and Cypress support. [source](https://github.com/happo)
- **Loki** · JS/TS, Swift, Android, Web — Visual regression for Storybook on Chrome, iOS simulators and Android emulators. React Native stories get covered along with web ones in a single config.
- **Paparazzi** · JVM, Android — Renders Android screens on the JVM with no emulator and compares them to golden images. Fast screenshot tests in plain CI, with no device farm.
- **Percy** · Swift, Android, Web — BrowserStack's cloud visual review that snapshots pages across browsers and widths. Cross-browser baseline approval lives inside the pull request. [source](https://github.com/percy/cli)
- **reg-suit** · JS/TS, Web — Compares screenshot sets, stores baselines in cloud storage and posts a report to the pull request. It accepts screenshots from any source and keeps baselines out of the repo.
- **Vitest visual regression** · JS/TS, Web — Screenshot assertions in Vitest browser mode for component tests. Visual checks run fast, inside the same loop as unit tests. [source](https://github.com/vitest-dev/vitest)

## Performance budgets

- **k6** · any · Start here — Load tests written in JavaScript, with thresholds that fail the run when latency or errors pass a limit. Thresholds turn performance into a pass or fail check on every deploy candidate. [source](https://github.com/grafana/k6)
- **pytest-benchmark** · Python · Start here — Benchmarks Python code inside pytest and compares runs, failing on regressions. An easy performance gate for a Python suite. Pair it with CodSpeed for steadier numbers. [source](https://github.com/ionelmc/pytest-benchmark)
- **Artillery** · any — Load tests from YAML, with ensure checks that fail CI on latency or error limits. A k6 alternative that also runs Playwright-based browser load tests. [source](https://github.com/artilleryio/artillery)
- **Bencher** · any — Tracks benchmark results over time and fails CI on statistical regressions. It reads output from many benchmark harnesses and can be self-hosted. [source](https://github.com/bencherdev/bencher)
- **Benchmark.js / mitata / tinybench** · JS/TS — Micro-benchmark libraries for JavaScript. Vitest bench runs on tinybench. They produce the numbers that Bencher or CodSpeed then track for regressions.
- **bundlewatch** · JS/TS — Checks file sizes against limits and reports the change on each pull request. A plain size budget with pull request status checks. [source](https://github.com/bundlewatch/bundlewatch)
- **CodSpeed** · Python, JS/TS, Go, Rust, C/C++ — Runs benchmarks in CI with stable measurements, flame graphs and pull request comments. Low-noise numbers and merge protection catch speed regressions that an agent's change introduces. [source](https://github.com/CodSpeedHQ/codspeed)
- **criterion.rs** · Rust — Statistical benchmarking for Rust that compares each run with a saved baseline. The common Rust harness, and CodSpeed or Bencher can pick up its results in CI.
- **Gatling** · JS/TS, JVM — Load testing framework with assertions that fail a run on slow or failing requests. JVM teams get a performance gate in CI from assertions they write in code. [source](https://github.com/gatling/gatling)
- **github-action-benchmark** · any — Stores benchmark output from many tools and comments or fails when results regress. A free way to wire any benchmark harness into pull request checks.
- **hyperfine** · any — Times command-line programs with warmups, statistics and JSON export. Any CLI gets a benchmark number that a script can compare between commits.
- **iai-callgrind** · Rust — Counts instructions with Valgrind so benchmarks stay stable on noisy CI machines. Deterministic counts allow tight regression thresholds on shared runners. [source](https://github.com/gungraun/gungraun)
- **Locust** · Python — Load tests written as Python code, with exit codes driven by failure thresholds. Python teams keep load tests in the same language as the app. [source](https://github.com/locustio/locust)
- **size-limit** · JS/TS — Fails the build when a JavaScript bundle grows past a limit you set. Heavy dependencies that an agent adds without comment show up as a red build.
- **SpeedCurve** · Web — Synthetic and real-user web performance monitoring with budgets and CI integration. Hosted budget tracking for teams that have outgrown Lighthouse CI.
- **Web Vitals (web-vitals + CrUX)** · Web — Measures Core Web Vitals in real browsers for budgets and monitoring. Real-user numbers check the lab budgets that CI enforces.

## Gone quiet

- **Google Accessibility Test Framework for Android** · Android — Checks Android views for accessibility problems and powers the checks inside Espresso. Turns on accessibility checks in Android UI tests you already have.
- **gremlins.js** · JS/TS, Web — A monkey tester that clicks, types and scrolls at random to see whether your web UI crashes. Cheap random abuse finds crashes in agent-written screens that no script covered.
- **Lost Pixel** · Web — Open source visual regression for Storybook, Ladle, Histoire and custom pages. Listed as a caution about tools whose teams move on.
- **Octomind** · Web — Was an AI platform that found, generated and auto-fixed Playwright tests for web apps. Listed as a warning: a hosted test service can vanish, and exported tests keep working because they are plain Playwright. [source](https://github.com/OctoMind-dev)
