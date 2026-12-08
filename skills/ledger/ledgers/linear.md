# Linear

Linear is reached through whatever the session offers: an MCP server, a CLI, or the GraphQL API with a token. This file names capabilities, not calls. Find the tool once (search the session's tool list for "linear" or "issue") and use its names for the rest of the session; if nothing is connected, say so and fall back to pstack's local decision trail rather than inventing a write.

Issue keys look like `TEAM-123`. The team key, default project, and label conventions come from the repo's `AGENTS.md` or the user; never guess a team.

| Verb | Capability |
| --- | --- |
| `find` | Get the issue by key from the branch (`team-123-slug`), the prompt, or `AGENTS.md`. Read its blockers ("blocked by" relations) and parent. No key anywhere → ask once, then work unledgered. |
| `claim` | Set state to the team's In Progress state and assignee to the current user. Read the team's workflow states first; names differ per team. |
| `note` | Add a comment. Comments can be edited, so a repeated seam edits its earlier comment instead of adding one. Keep the "Decision" comment and the "Blocked" comment distinct. |
| `link` | Linear's GitHub integration attaches a PR whose branch contains the issue key, or whose title or body mentions it. Prefer that: put the key in the branch and the body. Attach by URL only when the integration is off. |
| `split` | Create a sub-issue under the current one, same team and project, then `block`. A parked idea gets a Backlog issue with the user's words verbatim as the description; scoped work gets a title, a description, and the blocking edge. |
| `block` | Add a "blocked by" relation from the current issue to the new one. |
| `unblock` | Remove the relation, or close the blocker. |
| `ready` | The current cycle's or project's issues with no open blockers, assigned to you or unassigned, sorted by priority. |
| `close` | Set state to the team's Done state. Check first: with the GitHub integration on, a merged PR usually moves the issue itself, and a second transition is noise in the activity feed. The merge `note` still gets written. |

## States

Teams define their own workflow; read the states before the first `claim`. The usual shape is Backlog → Todo → In Progress → In Review → Done, with Canceled and Duplicate as terminal. Open PR → In Review when the team uses it; ask on the first `link` if the states list has one and `AGENTS.md` says nothing.

## Types and labels

Linear has labels, not issue types. An IMP `fix:` is the team's bug label; `refine:` is whatever the team uses for improvement work. Do not invent labels; use ones that exist on the team.

## Workers

A worker brief carries the issue key. The worker moves its own sub-issue (`claim`, `note`, `close`) and leaves the parent to the root agent. The root closes the parent after every sub-issue is Done or Canceled.
