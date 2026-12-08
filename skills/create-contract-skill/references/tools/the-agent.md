<!-- source: https://impatientprogramming.org/tools/the-agent/ · fetched: 2026-12-04 · license: CC BY 4.0, Obie Fernandez -->

# The agent itself

Serves rules 6, 15, 21.


## Guardrails for coding agents

- **Anthropic sandbox-runtime (srt)** · Swift · Start here — Restricts which files and network hosts a process can reach, with no container needed. The OS blocks anything outside the allow list, so an agent can run bash freely. [source](https://github.com/anthropics/sandbox-runtime)
- **Claude Code hooks** · any · Start here — Shell commands that run before or after Claude Code uses a tool, and can block it. A rule like no destructive commands becomes something the machine enforces on every agent run.
- **promptfoo** · Infra · Start here — Runs declarative evals and red-team scans on prompts and LLM apps in CI. A failing eval blocks the merge when the product itself is an LLM app.
- **AGENTS.md** · any — A plain markdown file at the repo root that tells coding agents how to work there. Every agent reads the same instructions, so the team keeps one file current. [source](https://github.com/agentsmd/agents.md)
- **Aguara** · any — Scans AI agent skills and MCP servers for prompt injection, exfiltration and supply-chain attacks. Third-party skills and MCP servers get screened before an agent loads them.
- **Braintrust** · Python, JS/TS, Infra — Hosted platform for LLM evals, traces and CI checks on prompt changes. A pull request fails when its prompt change makes outputs worse, before a reviewer has to notice.
- **Claude Squad** · any — Terminal app that runs several coding agents in isolated git worktrees and tmux sessions. The cheapest way to try parallel spikes from a terminal, with each agent on its own branch.
- **Conductor** · Swift — Mac app that runs many Claude Code and Codex agents in separate git worktrees. Shows diffs from parallel agents side by side, so a person looks only at what matters.
- **container-use** · any — MCP server that gives each coding agent its own container and git branch. Each agent gets a private container and branch, so a bad run never touches your machine or another agent's work.
- **Cursor rules and hooks** · any — Project rule files and lifecycle hooks that steer and gate what Cursor's agent does. Rules live in the repo, and a hook can veto an action before the agent takes it.
- **DeepEval** · Python — Pytest-style framework for testing LLM outputs with metrics like faithfulness. LLM quality checks run like ordinary unit tests, so a regression fails CI.
- **Dev Containers** · any — A spec for describing a repo's development container in a devcontainer.json file. The agent works in the same locked, reproducible environment on every run. [source](https://github.com/devcontainers/spec)
- **E2B** · any — Cloud microVM sandboxes where agents run code. A bad command costs a disposable VM and leaves the laptop alone. [source](https://github.com/e2b-dev/E2B)
- **Fly.io Sprites** · any — Full Linux computers for agents with environment checkpointing and restore. It provides secure, disposable environments for agents to run in, with full environment checkpointing and restore.
- **Inspect (UK AISI)** · Python — Open source framework for evaluating models and agents, from the UK AI Security Institute. A free, rigorous framework for turning agent evals into a merge gate. [source](https://github.com/UKGovernmentBEIS/inspect_ai)
- **Modal Sandboxes** · Python, JS/TS, Go — Programmable cloud sandboxes for untrusted code, with GPU support. A sandbox host with GPU support, useful when agents change ML code.
- **Nimbalyst** · Swift — Open source successor to Crystal for running agent sessions in git worktrees. Adds more agents and a workspace for notes and diffs to the parallel-session idea. [source](https://github.com/Nimbalyst/nimbalyst)
- **Sculptor** · Swift — Imbue's app that runs coding agents in isolated containers and helps merge their work. Containers per agent plus a pairing mode for testing an agent's changes locally.
- **vibe-kanban** · any — Kanban board that dispatches coding agents to worktrees and collects their diffs. A task board becomes the control surface for many agents at once.

## Gone quiet

- **Crystal** · Swift — Desktop app for parallel Claude Code sessions in git worktrees. Now deprecated. Teams still running it should move to Nimbalyst, which carries the same idea forward.
- **Daytona** · any — Fast sandbox environments for running agent-generated code. Quick start times make a fresh sandbox per task practical for parallel spikes. [source](https://github.com/daytonaio/daytona)
