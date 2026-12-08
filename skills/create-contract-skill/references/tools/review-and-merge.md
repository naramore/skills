<!-- source: https://impatientprogramming.org/tools/review-and-merge/ · fetched: 2026-12-04 · license: CC BY 4.0, Obie Fernandez -->

# Review and merge

Serves rules 3, 23, 27.


## AI review

- **qualm** · any · Start here · Ours — No pull request merges while a reviewer would ask for the change to be simplified. [source](https://github.com/tools4imps/qualm)
- **CodeRabbit** · any · Start here — AI reviewer that comments on pull requests on GitHub and GitLab. Covers GitHub and GitLab, so one reviewer serves teams with repos on both.
- **Amazon Q Developer code review** · any — AWS's assistant that reviews code for bugs, secrets and vulnerable dependencies. The AWS-recommended replacement for CodeGuru Reviewer.
- **Bito** · any — AI pull request reviewer and coding assistant for IDEs and git hosts. Reviews with codebase context and can run in a team's own cloud account.
- **Claude Code GitHub Action** · any — Anthropic's GitHub Action that reviews pull requests and makes changes when someone mentions @claude. It runs on your own runners, so the agent that writes code can also review and fix it.
- **cubic** · any — AI review platform that learns team conventions and reviews pull requests. Learns from past review comments, so team standards stay in force on every pull request.
- **Cursor Bugbot** · any — Reviewer from Cursor that hunts for bugs in pull requests and skips style nitpicks. Low noise means a finding is worth stopping an automated merge for.
- **Danger JS** · JS/TS — Runs code in CI that comments on pull requests about rules you write. Team process rules such as changelog or test requirements become code that checks every PR, human or agent. [source](https://github.com/danger/danger-js)
- **Danger Kotlin** · JVM, Android — Danger rules written in Kotlin scripts. An Android team can keep PR checks in its own language.
- **Danger Ruby** · Ruby — The Ruby version of Danger, with PR rules written in a Dangerfile. A Rails team can enforce PR conventions on pull requests that agents open. [source](https://github.com/danger/danger)
- **Danger Swift** · Swift — Danger rules written in Swift. An iOS team can keep PR checks in its own language.
- **Ellipsis** · any — Managed cloud agents that review pull requests on GitHub. Free for individuals, so a solo developer can try an extra reviewer on agent output.
- **Gemini Code Assist code review** · any — Google's GitHub app that reviews pull requests with Gemini. A free tier makes it a cheap second reviewer beside another tool.
- **GitHub Copilot code review** · any — Copilot reviews pull requests and leaves inline suggestions inside GitHub. Teams already on Copilot need no extra install, so review starts on the next pull request.
- **Graphite Agent (formerly Diamond)** · any — AI reviewer built into Graphite's stacked pull request workflow. Reviews small stacked changes, which fits agents that ship in many small steps.
- **Greptile** · any — Indexes the whole codebase, then reviews each pull request with that context. Catches breakage three modules away from the diff, where an agent changed code it never read.
- **Kodus** · any — Open source review engine that pairs AST rules with an LLM and runs on your infrastructure. Self-hostable with your own model key and no markup on model cost.
- **OpenAI Codex code review** · any — Codex reviews pull requests automatically or when someone comments @codex review. It reads the nearest AGENTS.md, so review rules live in the repo beside the code.
- **PR-Agent** · any — Open source pull request reviewer you run yourself with your own model key. Self-hostable with no vendor, so agent-written diffs stay on your own infrastructure. [source](https://github.com/The-PR-Agent/pr-agent)
- **Qodo** · any — Commercial AI code review platform from the makers of PR-Agent. Reviews against team rules and checks test coverage on each pull request.
- **Sourcery** · Python, JS/TS — AI code review and refactoring suggestions on pull requests and in the editor. Strong on Python cleanup, which suits teams that want simpler agent output.

## Merge queues and auto-merge

- **GitHub merge queue** · any · Start here — Built-in queue that tests each pull request on top of the ones ahead of it. Keeps main green when several agents merge at once.
- **GitLab merge trains** · any · Start here — Queues merge requests and tests each against the ones ahead. Keeps main green under heavy merge volume on GitLab.
- **Aviator MergeQueue** · any — Merge queue with parallel validation, batching and stacked pull request support. Parallel validation and batching absorb the merge volume that many agents create.
- **Bulldozer** · any — GitHub app that auto-merges pull requests once configured conditions are met. Pairs with policy-bot as a small self-hosted auto-merger.
- **Dependabot auto-merge** · any — GitHub's dependency updater, with green updates merged by gh pr merge --auto. Green dependency bumps merge themselves and stay off the human review queue.
- **Gerrit submit rules** · any — Configurable rules for when a Gerrit change may be submitted. Fine-grained gating for teams already on Gerrit. [source](https://gerrit.googlesource.com/gerrit)
- **GitHub auto-merge** · any — Merges a pull request on its own once required checks and reviews pass. The smallest working version of green merges itself.
- **Graphite merge queue and stacking** · any — Stacked pull requests with a gt CLI and a queue that merges stacks. Small stacked changes suit agents that commit in many small steps.
- **Kodiak** · any — GitHub app that keeps pull requests up to date and merges them when checks pass. A free, label-driven auto-merge bot that works alongside Dependabot.
- **Mergify** · any — Merge queue and rule engine that merges pull requests once their conditions pass. Lets green merge itself with no one clicking the button.
- **policy-bot** · any — GitHub app that enforces approval rules by path, author or branch and can auto-approve. Writes down which changes need human eyes and which can pass untouched.
- **Renovate** · any — Opens dependency update pull requests and can merge them when tests pass. Automerge rules keep dependency churn off the human review queue.
- **Trunk Merge Queue** · any — Merge queue with parallel testing and flaky test detection. Flaky test detection keeps unreliable tests from stalling the queue.
- **Zuul** · any — Gating CI that tests changes together before any of them merge. Proven at OpenStack scale for never merging a change that breaks main. [source](https://opendev.org/zuul/zuul)

## Feature flags and releases

- **OpenFeature** · any · Start here — Vendor-neutral API and SDKs for feature flags, a CNCF project. Agent code that calls OpenFeature stays free to switch flag vendors. [source](https://github.com/open-feature)
- **Argo CD** · Infra — GitOps controller that syncs Kubernetes clusters to what is in git. A merge to main becomes a deploy with no extra step. [source](https://github.com/argoproj/argo-cd)
- **Argo Rollouts** · Infra — Kubernetes controller for canary and blue-green deploys with automated analysis. Rolls a bad release back on its own when metrics worsen. [source](https://github.com/argoproj/argo-rollouts)
- **Changesets** · JS/TS — Records version bumps in files that travel with each pull request. Version bumps and release notes sit in the pull request where reviewers can read them.
- **Flagger** · Infra — Progressive delivery operator that shifts traffic and checks metrics. Automated canaries for teams on Flux. [source](https://github.com/fluxcd/flagger)
- **Flagsmith** · any — Open source feature flags and remote config, hosted or on-premises. Self-hostable flags for teams with data residency limits. [source](https://github.com/Flagsmith/flagsmith)
- **Flipper** · Ruby — Feature flags for Ruby and Rails apps with a web UI. The natural flag tool for Rails teams that ship every merge.
- **Flipt** · any — Open source feature flags stored in git, with a UI and SDKs. Flags live in git, so an agent changes one with a pull request. [source](https://github.com/flipt-io/flipt)
- **GrowthBook** · any — Feature flags and A/B testing that read results from your own data warehouse. Shows whether a shipped change helped the numbers you care about. [source](https://github.com/growthbook/growthbook)
- **Kamal** · Ruby, Infra — Deploys containerized web apps to your own servers with zero downtime. Scriptable deploys make releasing every merge routine. [source](https://github.com/basecamp/kamal)
- **LaunchDarkly** · any — Hosted feature flag and release management service. Mature targeting, rollouts and audit trails for when compliance asks who changed what.
- **PostHog feature flags** · any — Feature flags bundled with product analytics and experiments. Flags and the metrics that judge them sit in one product. [source](https://github.com/PostHog/posthog)
- **release-please** · any — Maintains a release pull request from conventional commits. Keeps a human click on release for teams that want one.
- **semantic-release** · JS/TS — Cuts versions and changelogs from commit messages automatically. A merge becomes a release with no human choosing the version.
- **Statsig** · any — Feature flags, experiments and analytics in one hosted product. Rollouts gate on measured metrics.
- **Unleash** · any — Open source feature flag server with gradual rollouts and many SDKs. Ship every green merge dark, then turn it on gradually. [source](https://github.com/Unleash/unleash)

## Gone quiet

- **Amazon CodeGuru Reviewer** · any — AWS's older ML-based code reviewer, now in maintenance mode. New teams cannot adopt it, and existing ones should plan a move to a current reviewer.
- **bors-ng** · any — Merge bot that batch-tests pull requests and bisects failures. The ancestor of merge queues, kept here for history.
