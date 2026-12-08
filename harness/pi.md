# pstack in Pi

pstack skills use Cursor names. In Pi, read this file once per session, then map each Cursor name in a skill with the tables below. `<pstack>` means the folder that holds `skills/` and `docs/`. If a Cursor field has no row, drop it and say so. Never pass a field or value the tool schema rejects.

This file covers stock Pi: the built-in tools and nothing else. A Pi distribution that adds extensions (subagents, a question tool, a PR tracker) gets its own adapter that starts from this one and adds rows; use that one when it exists.

## Tools

| Cursor | Pi |
| --- | --- |
| `Task` | No subagent tool in stock Pi. Do the subagent's work inline, one candidate at a time, in the order the skill gives. For a step that needs several agents to run at once (an arena, a swarm, a cross-judge from another vendor), do the candidates serially and say so with the skip line. If the session has a `subagent` tool from an extension, follow that distribution's adapter instead. |
| `AskQuestion` | Ask in plain text and wait for the reply. In a non-interactive run (`-p`, RPC, JSON mode) there is no one to answer, so take the skill's default and name it. |
| Open a todolist, or copy steps into the todolist tool | Keep the list in your reply and update it at each phase. |
| Run another pstack skill (`/name` or "the **name** skill") | `read` `<pstack>/skills/<name>/SKILL.md` and follow it. When you tell the user to type it, write `/skill:<name>`. |
| `Grep`, `Glob` | `grep`, `find`, `ls` when the session enables them (`defaultTools` in settings); otherwise `bash` with `rg`. |
| `Read`, `Write`, `Edit`, `Bash` | `read`, `write`, `edit`, `bash`. |

## Subagent fields

Stock Pi has no subagent tool, so every field in this table is dropped. The one that changes what you do:

| Cursor | Pi |
| --- | --- |
| `subagent_type: generalPurpose`, `poteto-agent`, `comment-sicko` | You, inline. For `poteto-agent`, read `poteto-mode/worker.md` and the skill step yourself; for `comment-sicko`, follow `<pstack>/agents/comment-sicko.md` yourself. |
| `readonly: true` | You are the reader. Do not edit files during that phase, and check `git status` afterward. |
| `environment: "cloud"`, `cloud_base_branch` | Work in a git worktree off the named branch (`git worktree add`). |
| `run_in_background: true`, `resume`, `file_attachments` | Drop. |

## Models

| Cursor | Pi |
| --- | --- |
| `claude-<family>-<version>-<effort>[-fast]`, `gemini-*`, `grok-*`, `gpt-*` slugs | Pi names models `<provider>/<model-id>` (`/model` lists them). Stay on the session model unless the skill's role needs a different one; then switch with `/model` or name the Pi id when a tool accepts one. Effort is Pi's thinking level, set with `/thinking` (`Shift+Tab` cycles it). Drop `-fast`. |
| `auto` or `inherit-parent` | The session model. |
| The `pstack-models.mdc` rule, `~/.cursor/rules/pstack-models.mdc` | `~/.agents/pstack-models.md`. Pi does not load it by itself. Read it when a skill asks for a role's model, and use the skill's default when the file or the role's line is missing. |
| A role value `<model> <effort>`, such as `opus high` | Pi id plus thinking level, such as `anthropic/claude-opus-4` at `high`. |

## setup-pstack

- Detect. The models are the ids `/model` lists. Write a real model as `<provider>/<model-id> <thinking>`, such as `anthropic/claude-opus-4 high`. The thinking level is the last token, so the budget step works as written.
- Defaults. Map each default slug to the nearest id `/model` offers from the same family; when a family is absent, write `inherit-parent`.
- Write. Write `~/.agents/pstack-models.md` with no frontmatter, then the comment lines, the `# budget` line, and one line per role. Overwrite the whole file. Never put the role lines in `AGENTS.md`.

## Paths

| Cursor | Pi |
| --- | --- |
| `.cursor/skills/`, `~/.cursor/skills/` | `.agents/skills/`, `~/.agents/skills/` (also Pi's own `.pi/skills/` and `~/.pi/agent/skills/`). Directories holding a `SKILL.md` are discovered recursively. |
| `~/.cursor/plugins/`, `.cursor-plugin/plugin.json` | No plugin folder. Skills install as directories in a skills location above. |
| `.cursor/rules/*.mdc`, always-applied rules | `AGENTS.md` in the project root (user-level `~/.pi/agent/AGENTS.md`). Pi never reads `.mdc` files. |
| `https://github.com/cursor/plugins/blob/main/pstack/<path>` | `<pstack>/<path>` when that file exists. Read the local copy and never fetch it. Give the user the URL when they need a link. |
| Transcripts in `~/.cursor/projects/<slug>/agent-transcripts/` | `~/.pi/agent/sessions/<cwd-slug>/<session>.jsonl`, grouped by working directory, unless `--session-dir`, `PI_CODING_AGENT_SESSION_DIR` or the `sessionDir` setting moved them. The newest `.jsonl` in the folder is the current session. Read only this working directory's folder. |

## Cursor-only features

Stock Pi has no Cursor Automations, Bugbot, Cursor cloud agents, subagents, or built-in PR tool. When a step needs one, put one line in your reply, `Skipped in Pi: <step>. <reason>.`, then go on to the next step. Do not stop, ask, or retry. When a later step needs what the skipped step made, such as a URL or a key, leave a placeholder and name it in the line.

| Cursor | Pi |
| --- | --- |
| Cursor Automations: routines, `update_state` routine calls, `api2.cursor.sh/automations` webhooks, routine wakes, and `SendToUser` secret requests | Skip with the line. |
| Bugbot | Bugbot comments on a GitHub PR are ordinary review threads, so triage them with the forge command that the step gives. Skip a step that starts, waits for, or configures Bugbot when the PR has no Bugbot check or comment. |
| Cursor cloud agents | Skip with the line; do the work in a local worktree when the step allows it. |
| A built-in PR tool | Use the forge command that the step gives, such as `gh pr create`. That is not a skip, so write no line. |
| Parallel subagents (arena, swarm, verifier, comment-sicko) | Serial, inline, with the line. The verifier and judge roles lose their independence when the author plays them; say so in the verdict. |
