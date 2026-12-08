---
name: ledger
description: Keep a repo's issue tracker (its ledger) current while pstack works, so the team can follow the work from the tracker instead of the chat. Resolves the ledger once per session (beads when `.beads/` exists, otherwise Linear when the repo or branch names an issue), then maps nine verbs onto it at the moments poteto-mode's playbooks already stop to record something. Use when the repo tracks work in beads or Linear, when the prompt or branch carries an issue key, or for "update the ticket", "what's ready", "split this into an issue", "close it out".
---

# Ledger

pstack keeps its own record of a program in the root agent's store and the decision trail (the **show-me-your-work** skill). Your team reads the issue tracker, not that store. This skill mirrors the parts they need into the tracker at the seams where a playbook already pauses, so the ledger stays current without a separate reporting step.

## Resolve the ledger once

At the first message of a session, in this order. State the result in one line and do not re-resolve.

1. `.beads/` exists in the repo → **beads**. Read `ledgers/beads.md`.
2. Otherwise, the branch name, the prompt, `AGENTS.md`, or a `TASK.md` carries a Linear issue key (`ABC-123`) or names a team → **Linear**. Read `ledgers/linear.md`.
3. Neither → no ledger. pstack's store is the record; this skill does nothing else.

An explicit instruction ("use Linear here") overrides the order. Both present with no instruction → beads.

## Verbs

Every ledger supports these. The ledger file maps each to its commands or capabilities.

| Verb | Meaning |
| --- | --- |
| `find` | The issue this work belongs to, from the branch key, the prompt, or the ready queue. Never create one just to have one; ask when the work matches nothing. |
| `claim` | State → in progress, assignee → you. |
| `note` | One comment at a seam. What was decided, what was dropped, what blocks. Not a step log. |
| `link` | Attach the PR to the issue, or the issue to the PR. |
| `split` | New issue for scope found mid-task, with a dependency edge to the current one. Instead of widening the current issue. |
| `block` / `unblock` | Dependency edges. The ready queue is whatever has no open blocker. |
| `ready` | Issues with no open blocker, ordered for the next pick. |
| `close` | State → done, with the PR or the reason. |

## Seams

Where poteto-mode's playbooks already stop. Add the verb there; do not add new stops.

| Playbook moment | Verbs |
| --- | --- |
| First message, after you restate the goal | `find`, read its blockers and notes, `claim` |
| `architect`, `interrogate`, or `arena` reaches a verdict | `note` the decision and the dropped alternatives |
| Scope appears that the issue did not cover | `split`, then `block` the new issue on this one or this one on it, whichever is true |
| Opening a PR | `link`; state → in review if the ledger has that state |
| Babysit finds a conflict or a failing check that needs a human | `note` the blocker. No state change. |
| Shipping: merged | `close` with the PR |
| Session pickup | read the issue's notes as the trail, newest first, before pstack's local store |
| Autopilot and multi-phase plan queue | `ready` orders the queue; one owner per issue |
| Reflect or correct produces follow-up work | `split` into an issue, not a list in the reply |

## Rules

- **Check automation before writing a state.** Linear's GitHub integration and beads' git hooks can move state on PR open or merge. Read the current state first; writing a transition that already happened is noise in the activity feed.
- **Workers transition state too.** A worker that finishes its sub-issue closes it. The root agent owns the parent. Put the issue id in every worker brief.
- **One `note` per seam.** Edit the existing comment when a seam repeats and the ledger supports editing; otherwise one more line, never a re-post.
- **Keep the capsule in the ledger, not the chat.** A `note` is the paragraph a teammate needs to pick the issue up cold. If it would not help them, do not write it.
- **Local-only ledgers still count.** A beads repo with no remote is still the record for the next session on this machine; write to it the same way.
- **Never delete or reassign someone else's issue.** `find` returns what exists; a mismatch is a question for the user, not a new issue.

## With imp-mode

When the **imp-mode** skill is active, the `note`s are rules 6 and 8 (work in the open, the daily brief) and the `fix:`/`refine:` commit prefix (rule 9) becomes the issue's type or label. The backlog that **create-contract-skill** produces is `split` issues with `block` edges, not a markdown list.
