---
name: slop-manifesto
description: "Use for \"slop\", \"AI slop\", \"the slop manifesto\", \"is this slop\", \"unreviewed AI output\", or when asked how pstack guards against slop. Maps each resolution of the Slop Manifesto (slopmanifesto.com) to the pstack principle or skill that carries it, and names which ones have no equivalent, so you can route the request to the right skill instead of restating the manifesto."
---

# Slop Manifesto

Slop is AI output that undermines the outcome: a product nobody can use, a system nobody can maintain, a message that costs the reader more than it gave. Unreviewed output is not slop by itself. The manifesto (https://www.slopmanifesto.com/, written at AIE Code Summit 2026) is twelve resolutions by people who work with agents. pstack carries most of them already. This table says where, so a request about slop goes to the skill that acts on it.

| Resolution (paraphrased) | Where pstack carries it |
|---|---|
| 1. Human attention is the scarce input; spend it wisely. | [own-the-output](references/own-the-output.md), **principle-never-block-on-the-human**, the `bro` voice in replies, the one-minute PR briefing in the opening-a-pr playbook |
| 2. Fight slop so AI makes work better, not only easier. | The whole of `/poteto-mode`. No single leaf. |
| 3. Build for efficient elicitation of intent and efficient human understanding. | `/in-your-own-words`, `/sharpen`, `/reframe` for intent; **principle-minimize-reader-load** and `/show-me-your-work` for understanding |
| 4. Do your own thinking; read the code and prior art before the work starts. | `/how`, `/why`, `/figure-it-out`, **principle-attack-the-premise**; the human side is [own-the-output](references/own-the-output.md) |
| 5. Own the intent, taste, and consequences of what ships. | [own-the-output](references/own-the-output.md) |
| 6. Say when an agent wrote what you send; check the parts that matter. | [own-the-output](references/own-the-output.md) for the disclosure, **principle-prove-it-works** for the check |
| 7. Tell people, kindly, when they send you slop, and ask them to review it. | The ai-reviewer-triage reference in `poteto-mode` (`bugbot-triage.md`) treats bot comments this way. For people, nothing; this one is a human habit, not an agent rule. |
| 8. Reviewing keeps its value: a plan, a design, or a result, even if not every line of code. | pstack's shape: the human writes the finish condition first and reviews the result; [independent-judgment](references/independent-judgment.md) for who may judge |
| 9. Agent reviews, linters, and verifiers help but do not suffice; a human still reads a stakes-weighted subset. | [independent-judgment](references/independent-judgment.md) (a bot approval is not a verdict), `/blast-radius`, [own-the-output](references/own-the-output.md) (name the parts a human must read) |
| 10. What shipped and who it helps matters more than lines, PRs, tokens, or agents in parallel. | [own-the-output](references/own-the-output.md); **principle-experience-first** for who the user is |
| 11. Slop is bad when it undermines the outcome, not because it was unreviewed. | The definition above; `/unslop` for prose tells, a documentation skill's slop check for published docs, when one is installed |
| 12. A mistake seen twice means fix the system; let a linter or check catch what it can. | **principle-encode-lessons-in-structure**, **principle-build-the-lever**, `/reflect` |

Resolutions 5, 6 and 10 have no pstack home; `references/own-the-output.md` carries them here. Resolution 8 and 9's judge rule is `references/independent-judgment.md`. Resolution 7 still has none for the human-to-human case. Resolution 2 is a stance, not a rule, and stays here.

## Reply

Point at the row, then run the skill it names. Do not quote the manifesto back; link it.
