---
name: create-contract-skill
description: "Generate a project-local contract-<app> skill that tells agents where this repo's Contract lives, how to write an obligation, and which machine gates prove it, choosing tooling per stack from the Impatient Programming directory. Use for /create-contract-skill, 'set up IMP tooling', 'make the Contract executable here', 'what gates does this repo need', or when setup-imp finds no contract-* skill."
disable-model-invocation: true
---

# Create a contract skill

An IMP repo needs one place that says what the Contract is here and what proves it: the format, where it lives, how an obligation is written and tagged, the exact gate commands, and how coverage is published. This skill generates that as a project-local skill, `contract-<app>`, the way **create-verification-skill** generates `verify-<app>`. It installs nothing itself; it proposes the diffs and the user applies them.

## 1. Interview the repo, not the user

Answer these from the codebase and only ask the user what you cannot observe:

- **Stacks:** every language with a manifest (`mix.exs`, `package.json`, `go.mod`, `Cargo.toml`, `Gemfile`, `pyproject.toml`, …). A repo can have several; the skill covers each.
- **Contract-shaped things already here:** a `contracts/` directory, Gherkin `features/`, OpenAPI or proto schemas, doc tests, tests tagged with requirement ids, a `CONTRACTS` file, ADRs. Existing format wins. Never add a second format beside one that works.
- **Gates already in CI:** mutation, duplication or complexity, lint, schema diff, secrets scan, review bots. Read the CI config, not the README.
- **Test output:** how the suite runs and what it emits (JUnit XML, Cucumber JSON, a runner's own report). A coverage gate joins that to the obligation list.
- **Ask only:** whether LLM-backed gates are acceptable (they send diffs to a provider and need a key), and which components have a blast radius that keeps human review.

## 2. Cover the rules in priority order

The gates serve IMP rules, so pick by rule, highest first, and stop where the repo's appetite stops. Record the result as a coverage table in the generated skill, before and after:

| Priority | Rule | Gate | Directory section |
| --- | --- | --- | --- |
| 1 | 13, 20, 29 executable Contract, every active obligation has a passing test, coverage published | obligation-to-test binding plus a check that fails on an unproven obligation | `contract.md` |
| 2 | 26 every test proves it's worth keeping | mutation testing, kills credited to obligations when the tool can | `tests-that-bite.md` |
| 3 | 12 breathe out: no copies or complexity left behind | duplication and complexity gate, exceptions declared with a reason | `breathing-out.md` |
| 4 | 19 standards enforced by machines | the stack's linter, architecture boundaries, house rules as LLM reviewers | `standards.md`, `structure.md` |
| 5 | 27 green merges itself | a second-opinion review gate, merge queue | `review-and-merge.md` |
| 6 | 24 guardrails fire on every change | secrets, vulnerable dependencies, CI config | `safety.md` (often already present) |

A repo with nothing gets priority 1 only, and the rest listed as backlog with the pick per stack. Priority 1 is never skipped: without it the other gates have nothing to credit.

## 3. Pick tools from the directory

[references/tools/README.md](references/tools/README.md) indexes the Impatient Programming tools directory, one file per section, fetched from impatientprogramming.org with the date in each file's first line. Read only the sections the priorities above name. For each stack, prefer in order: a tool already in the repo, a `Start here` or `Ours` entry for that stack, an `Any language` entry, then anything else listed. Skip entries under `Gone quiet` unless the repo already uses one, and say so. When a section has nothing for the stack, write "no tool for <stack>" in the coverage table rather than inventing one.

An obligation-coverage gate (priority 1) usually has no off-the-shelf tool outside Elixir (covenant) and Go (flinch): propose a small check in the repo's own language that reads the Contract and the test report and fails while an active obligation has no passing tagged test. Keep it under a hundred lines and name it in Helpers.

## 4. Generate the skill

Create `contract-<app>/SKILL.md` in the project's skills directory (`.agents/skills/`, or `.cursor/skills/` in a Cursor repo), in the user's voice, with these sections in this order:

- **Where:** the Contract's location and format, with one real obligation from this repo as the example. If none exists yet, the first one you write together.
- **Obligations:** how to write one (scope, must, why, kind, status, or the format's equivalents), how to tag the test that proves it, how to retire one.
- **Gates:** every command, local then CI, with what each exit code means and the rule it serves. Fast checks in the edit loop, slower at task end, slowest in CI.
- **Coverage:** where contract coverage and mutation results are published, and how to read them.
- **Exceptions:** how a kept duplication, a known gap, or a skipped mutant is declared, with its reason and expiry, and what removes it.
- **Helpers:** any script the skill ships is executable and its invocation is shown in the body.
- **Coverage table:** the rules table from step 2 with this repo's gate in each row, `backlog` where none, `no tool for <stack>` where the directory had nothing.

Then propose, as diffs the user applies: dependency additions, CI steps, and rows for the agent instruction file's rule table that pair each gate with the rule it enforces (**correct** keeps that table).

## 5. Prove the generated skill before handing it over

Break one obligation on purpose: change the code so the obligation's test should fail, run the priority-1 gate, confirm it fails and names the obligation. Restore and confirm it passes. For a mutation gate, run one component and confirm the report credits kills to obligations or names a test that killed nothing. A gate that cannot be made to fail is not a gate; fix or drop it before the skill ships.

## 6. Offer the update

Say once: rerun `/create-contract-skill update` when a stack is added, a gate is swapped, or the directory changes. Update mode re-interviews the repo, keeps every gate that still runs, and proposes only the delta.
