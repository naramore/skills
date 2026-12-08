---
name: impatient-programming
description: "How an Impatient Programming (IMP) team works, for agents on such a team: read the Contract first, make every obligation executable, breathe in then out in the same PR, label fix: only for live defects, let green merge itself. Use for IMP, impatient programming, 'the Contract', obligations, contract coverage, imps, or when a repo's AGENTS.md says it follows IMP."
---

# Impatient Programming

Read [references/primer.md](references/primer.md) once per session. It is the canonical agent primer from impatientprogramming.org, vendored verbatim, and it is the instruction set; this file only says when to read it, where the rules' reasoning lives, and how IMP combines with a workflow skill set. When a rule's one-line form in the primer is not enough to decide a case, the elaboration is in [references/rules.md](references/rules.md) under the same rule number.

Both files carry a `fetched:` date in their first line. `scripts/fetch-imp.py` in this repository refreshes them.

## The Contract in a repo

IMP does not prescribe a Contract format. Find the repo's own before you write one: a `contracts/` directory, Gherkin features, API schemas, tagged tests, or a convention named in `AGENTS.md`. The repo's `AGENTS.md` also names the gates that enforce the Contract (coverage, mutation, review). Follow those; do not add a second format beside one that exists.

## With other skill sets

IMP says what must be true before work merges; a workflow skill set says how the work flows. When both are loaded, follow the workflow and apply IMP's rule where they differ. For pstack, the differences are listed in [references/pstack.md](references/pstack.md); read it only when pstack is in use.
