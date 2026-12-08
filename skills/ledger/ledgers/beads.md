# beads

Verified against `bd` 1.3.4. Beads ships its own agent guidance: `bd init` writes `.agents/skills/beads/SKILL.md` and `bd prime` prints the workflow context. Run `bd prime` at session start and after compaction, and follow its session-close checklist. This file only maps the ledger verbs; where it and `bd prime` differ, `bd prime` wins, since it reflects the repo's own config.

Never run `bd edit`; it opens `$EDITOR` and blocks the agent.

| Verb | Command |
| --- | --- |
| `find` | `bd ready` for the queue. `bd show <id>` for one. `bd search <text>` when the prompt names work but not an id. `bd list --status=in_progress` for your own open claims. |
| `claim` | `bd update <id> --claim`. Atomic: assignee → you, status → `in_progress`. Idempotent for your own claim; refuses another actor's live claim. Long runs: `bd heartbeat <id>` keeps the lease; a dead worker's issue returns to ready through `bd reclaim`. |
| `note` | `bd comment <id> "text"`. Comments are append-only, so one line per seam. `bd note <id> "text"` appends to the notes field instead; use it for the capsule a pickup reads. |
| `link` | `bd comment <id> "PR: <url>"`. Beads has no PR field. Put the issue id in the PR body. |
| `split` | `bd create --title="..." --description="..." --type=task --priority=2 --parent=<id>`, or `bd q "title"` for id-only output. Then `block`. |
| `block` | `bd dep add <issue> <depends-on>`: `<issue>` is blocked by `<depends-on>`. Status flips to `blocked` through the hook. `bd blocked` lists them. |
| `unblock` | `bd dep remove <issue> <depends-on>`, or close the blocker. |
| `ready` | `bd ready`. |
| `close` | `bd close <id> --reason="<PR url or why>"`. Several at once: `bd close <id1> <id2>`. Refuses when children or a live blocker are open; that refusal is information, not something to `--force` past. |

## States and types

Statuses: `open`, `in_progress`, `blocked`, `deferred`, `closed`, `pinned`, `hooked`. No review state; `link` plus the PR carries it. Types: `task`, `bug`, `feature`, `chore`, `epic`, `decision`, `spike`, `story`, `milestone`. An IMP `fix:` is `bug`; `refine:` is `feature`, `chore`, or `task`. An `architect` verdict worth keeping as a record on its own is `--type=decision`.

## Workers

A worker brief carries the issue id. The worker runs `bd update <id> --claim` on its own sub-issue, `bd comment` at its seams, and `bd close` when its verifier passes. The root agent closes the parent only after `bd children <parent>` shows everything closed.

## Sync

`bd prime` says whether this repo has a remote and what the sync rule is. Follow it. With no remote, the database is still the record for the next session on this machine.
