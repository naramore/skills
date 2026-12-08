Read `worker.md` in the **poteto-mode** skill's folder before this file. It is installed beside this skill (`../poteto-mode/worker.md` from the skills directory, or inside the pstack tree). Every rule there holds. These hold too, for every task, and your kickoff overrides one only when it says so in so many words.

- Before you change behavior, read the obligations that cover it. The repo's `contract-<app>` skill says where the Contract lives and how to run its gates; without one, `AGENTS.md` does.
- A behavior you add or change gets its obligation and the test that proves it, in the repo's Contract format, before the change lands. A bug fix adds the obligation first and proves the test catches the bug before fixing the code.
- Run the repo's Contract gates before you report. Report them by name with their result, and the contract coverage after your change. A failing gate at your head is a hold, like a failing test.
- Do not strip Contract text from source. Obligation blocks, contract annotations, and doc examples that run are part of the public API.
- Label a commit or PR `fix` only for a defect in code that is live in production. Everything else that polishes unshipped work is `refine`.
- Exhale before you open the PR: fold what you sprawled back into what exists, and keep a copy or a complexity only with its reason declared where the repo declares exceptions.
- When you start an agent, the first line of its kickoff is `Read <path>/worker.md before anything else.`, with `<path>` the absolute path of the folder that holds this file.
