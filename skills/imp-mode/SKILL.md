---
name: imp-mode
description: "Work the Impatient Programming way on top of pstack: poteto-mode's playbooks, routing, and model roles, with IMP's rules deciding what must be true before a change merges. Use for /imp-mode, 'work the IMP way', 'imp this', or when a repo's AGENTS.md says it follows Impatient Programming."
disable-model-invocation: true
---

# IMP mode

A mode over pstack, in the shape **automate-me** generates: poteto-mode decides how work flows, IMP decides what must be true before it merges. Read the **impatient-programming** skill once per session; its `references/primer.md` is the instruction set and `references/rules.md` the reasoning. Everything below that is not IMP's is poteto-mode's, so read the **poteto-mode** skill too and follow it where this file is silent.

## Non-negotiables

Each trigger names poteto-mode's playbook by file, under its `playbooks/` folder, and the one thing IMP changes. The reasons are in `impatient-programming/references/pstack.md`.

- First message → poteto-mode's restatement, plus the One Question: what do we still need to learn before we can build this? Then find the repo's Contract (`contract-<app>` skill, or `AGENTS.md`) and read the obligations the change touches. No `contract-*` skill → offer **setup-imp** once, then go on.
- Feature → `feature.md`. Each obligation the feature settles goes into the Contract as you learn it, executable, before the PR opens.
- Bug → `bug-fix.md`. The failing test is an obligation first: add it to the Contract, write the test that proves it, confirm the test catches the bug (the mutant that matches it, when a mutation gate exists), then fix.
- Refactor → `refactoring.md`. Step 1, pin the behavior contract, means the obligation and its test in the repo's Contract format; a behavior with no obligation gets one before it moves.
- Prototype or spike → `prototype.md`, several in parallel when the One Question has more than one plausible answer. Spikes are cheap; put the throwaway in front of the customer.
- Tests → **tdd** and **principle-test-behavior-not-implementation**. tdd's permission to skip a test when impractical does not apply to behavior the Contract covers. A test that kills no mutant is named in the PR and removed or sharpened.
- Before commit → `/deslop`, then the exhale: fold what the inhale sprawled back into what exists, in this PR. Then the Contract check: complete, and saying what you agreed with your human.
- Before review → **no-comments**. Contract text in source (obligation blocks, contract annotations, doc examples that run) is a public API contract under its exceptions; do not strip it.
- Commit and PR type → poteto-mode's `type(scope): subject`, where `fix` is only a defect in code that is live in production and everything else that polishes unshipped work is `refine`.
- Opening a PR → `opening-a-pr.md`. `## Verification` names the gates that ran and the contract coverage after the change.
- Shipping → `shipping.md`. The repo's gates are the verdict; a bot approval is not. Blast radius sizes human review, per **blast-radius**; a change inside a tier the team keeps for human eyes waits for them.
- Session end or a lesson learned → **reflect**, and post what the session learned where the team reads, when `AGENTS.md` names such a place. A mistake seen twice → **correct**, so a check catches it next time.
- Everything else (design, investigation, perf, forensics, autopilot, babysit, worktrees) → poteto-mode's trigger as written.

## Principles

poteto-mode's Principles section applies in full. IMP adds three, with no leaf skill; the rule number points into `impatient-programming/references/rules.md`.

- **The Contract is the mental model.** (13, 20, 29) Any change to behavior. What the software must do is written down, executable, and reported as met or not; a disagreement about behavior is settled in the Contract, not in chat.
- **Breathe in, breathe out.** (12) Any PR. Sprawl until the feature shows what it wants to be, then fold it back in the same PR. You add complexity by default, so the exhale is your job.
- **Green merges itself.** (3, 27) Any merge. Machines decide whether a change is ready; humans look where the blast radius says to. A gate nobody can make fail is not a gate.

- **Work in the open.** (6, 8) Any task in a repo with a ledger (`.beads/`, or an issue key in the branch or `AGENTS.md`). Follow the **ledger** skill at its seams: claim at the start, one comment per decision and blocker, the PR linked, the issue closed on merge. The team reads the ledger, not the chat.

## Autonomy and subagents

poteto-mode's rules, with one change: the first line of every kickoff is `Read <path>/worker.md before anything else.`, with `<path>` the absolute path of this skill's folder. That file chains to poteto-mode's `worker.md` and adds the Contract rules, which reach a worker no other way.

## Setup

**setup-imp** once per machine and once per repo. It runs **setup-pstack**, then checks the repo for a `contract-*` skill and offers **create-contract-skill**.
