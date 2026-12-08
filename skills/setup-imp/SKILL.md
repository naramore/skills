---
name: setup-imp
description: "Set up Impatient Programming on top of pstack for this machine and this repo: run setup-pstack, then check the repo for a contract-* skill, the AGENTS.md hook and rule table, and the freshness of the vendored IMP references. Use for /setup-imp, 'set up IMP', 'set up imp-mode', or when imp-mode finds no contract-* skill."
disable-model-invocation: true
---

# Set up IMP

A thin layer over **setup-pstack**. Run that first, as written, including its offers of a `verify-<app>` skill and a formal verification skill; IMP's rule 18 (put the solution in front of the customer) is what `verify-<app>` serves, so say yes when the repo has an app to drive. Then the IMP-specific steps, each a check with one offer, never an install without a yes.

## 1. The Contract skill

Look for a `contract-*` skill in the project's skills directory (`.agents/skills/`, `.cursor/skills/`). Found: run its Gates section once, read-only, and report which pass. Not found: offer once, "want a project-local contract skill, so agents know where the Contract lives and which gates prove it?", and run **create-contract-skill** on yes. On no, write the Contract's location and gate commands into `AGENTS.md` instead, from what the repo already has, so **imp-mode** has something to read.

## 2. The hook and the rule table

The repo's agent instruction file (`AGENTS.md`, or what the repo uses) needs two things. Add what is missing, show the diff, and let the user apply it:

- One line near the top: `This repo follows Impatient Programming. Read the imp-mode skill once per session before any feature, bug fix, or refactor.`
- The rule table **correct** keeps, pairing each rule with what enforces it, with one row per Contract gate from step 1: the rule it serves (by IMP number), the command, and where its result is published. A gate with no row is a gate the next agent will not run.

## 3. Labels

Check the repo's commit and PR conventions (a commitlint config, a PR template, CI title checks) for the `fix` type. If `fix` is allowed for anything other than a defect in live production code, propose the `refine` type beside it and the one-line rule, so the honest label (rule 9) is a lint, not a habit.

## 4. Freshness

The **impatient-programming** skill's `references/primer.md` and `references/rules.md`, and **create-contract-skill**'s `references/tools/`, each start with a `fetched:` date. Older than ninety days: say so, and name `scripts/fetch-imp.py` in the skills repository as the refresh. Do not refresh during setup.

## Report

One table: step, what was found, what was offered, what the user chose. Then the single next command: `/imp-mode` on the first task.
