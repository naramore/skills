# IMP with pstack

The **imp-mode** skill applies this table as routing rules; read it here when you want the reasons, or when pstack is in use without imp-mode.

pstack's skills carry most of IMP already. When both are loaded, pstack decides *how* the work flows and IMP decides *what must be true before it merges*. Where they differ, IMP's rule wins on an IMP team:

| IMP rule | pstack carries it as | Difference to apply |
| --- | --- | --- |
| 12 Simplicity, exhale in the same PR | `laziness-protocol`, `subtract-before-you-add`, `/deslop`, `/unslop` | None. Run the exhale before the PR opens, not after review. |
| 20 Pin existing behavior, then make the Contract executable | Refactoring playbook step 1, `tdd` | "Pin the behavior contract" means write or extend the obligation and its test, in the repo's Contract format. `tdd`'s permission to skip the test when impractical does not apply to behavior the Contract covers. |
| 26 Every test proves it's worth keeping | `test-behavior-not-implementation` | pstack has no mutation step. Run the repo's mutation gate when one exists; name tests that kill nothing. |
| 28 A bug means the Contract was missing something | Bug-fix playbook: repro, root cause, failing test lands before the fix | The failing test is an obligation first: add it to the Contract, then the test, then the fix. |
| 27 Green merges itself; blast radius sizes human review | Shipping playbook, `/blast-radius` | None. pstack already says a bot approval is not a verdict. |
| 9 `fix:` only for live defects, else `refine:` | Conventional `type(scope): subject` | Keep pstack's shape; the type is `fix` only for a defect in production code, otherwise `refine`, not `feat` or `chore`, for everything that polishes unshipped work. |
| 19 Standards enforced by machines | `encode-lessons-in-structure`, `build-the-lever`, `/correct` | None. A lesson that recurs becomes a check, not a skill paragraph. |
| 13 Obligations live where the code lives | `/no-comments` deletes comments | Contract text in source (obligation blocks, contract annotations) is a public API contract under `no-comments`' exceptions. Do not strip it. |
| 6, 8 Work in the open; daily agent brief | `/recall`, `/reflect`, which read local transcripts | IMP wants the record shared. Post what a session learned where the team reads, when the repo names such a place. |

Rules about people and cadence (2, 4, 5's showcase, 7, 10, 11, 21) are the team's to run; an agent follows them when asked and does not schedule them itself.
