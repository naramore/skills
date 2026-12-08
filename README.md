# skills

[pstack](https://github.com/cursor/plugins/tree/main/pstack), unmodified, plus a few skills of our own and the adapter that lets a [Pi](https://github.com/badlogic/pi-mono) agent follow pstack's Cursor-named skills. The split follows pstack's own Claude Code support: skills stay as upstream wrote them, and a per-harness doc maps Cursor names once per session.

```
vendor/cursor-plugins/        git submodule, sparse: pstack/ and harness/pstack/ only
skills/pstack  ->             symlink into the submodule (pristine)
skills/slop-manifesto/        routes Slop Manifesto resolutions to pstack skills
skills/property-based-testing/
skills/impatient-programming/ IMP primer and rules (vendored, CC BY 4.0); references/pstack.md for the IMP-on-pstack deltas
skills/imp-mode/              mode over poteto-mode: its playbooks, IMP's merge rules; worker.md chains to poteto-mode's
skills/setup-imp/             setup-pstack, then contract-* skill, AGENTS.md hook and rule table, labels, freshness
skills/ledger/                issue-tracker verbs at poteto-mode's seams; ledgers/beads.md, ledgers/linear.md
skills/create-contract-skill/ generates a project contract-<app> skill; references/tools/ is the IMP directory, one file per section
skills/verdict/               advisory five-stage review -> structured verdict object; references/finding-standard.md is the precision bar
harness/pi.md                 adapter for stock Pi
harness/claude-code ->        upstream's generated Claude Code tree, for reference
harness/pstack/               generated: pstack with the Pi adapter line (gitignored)
scripts/bootstrap.sh          submodule checkout + the generated tree
scripts/generate-harness.mjs  one host tree from the pristine pstack and an adapter doc
scripts/fetch-imp.py          refresh the IMP primer, rules and tools directory from impatientprogramming.org
```

## Install

```sh
scripts/bootstrap.sh
```

Then make `skills/*` and `harness/pstack/skills/*` visible to your agent. The simplest form is symlinks into `~/.agents/skills/` (or `~/.pi/agent/skills/`); everything stays a link into this checkout, so `git pull` plus `scripts/bootstrap.sh` updates installed skills in place. Use `skills/pstack/skills/*` instead of `harness/pstack/skills/*` for a host that reads Cursor names natively.

## Update pstack

```sh
git -C vendor/cursor-plugins fetch --depth 1 origin main && git -C vendor/cursor-plugins checkout FETCH_HEAD
scripts/bootstrap.sh
git add vendor/cursor-plugins && git commit -m "chore: pstack <sha>"
```

Then diff `vendor/cursor-plugins/pstack/docs/harness/claude-code.md` against the previous pin: a new row there usually means a new row in `pi.md`. The generator prints a warning for every Cursor term the adapter does not mention.

## IMP

`/setup-imp` once per repo. It runs `/setup-pstack`, offers `/create-contract-skill` when the repo has no `contract-*` skill, and adds the `AGENTS.md` hook ("This repo follows Impatient Programming. Read the imp-mode skill once per session…") plus the rule table pairing each gate with the IMP rule it enforces. Then `/imp-mode` on each task. The project's `contract-<app>` skill holds the Contract format and gate commands; nothing here does.

## Rules

- Never edit under `vendor/`. A change pstack needs goes upstream or into an adapter row.
- A skill that pstack already carries is not re-added here; `slop-manifesto` shows the pattern: route to the pstack skill, carry only what pstack lacks as `references/`.
