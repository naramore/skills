<!-- source: https://impatientprogramming.org/tools/measurement/ · fetched: 2026-12-04 · license: CC BY 4.0, Obie Fernandez -->

# Measurement

Serves rule 9.


## Delivery metrics and attribution

- **git-ai** · any · Start here — Git extension that records which lines AI wrote, with agent and model, in git notes. Rule 9 gets real numbers: the share of agent-written code per commit, tracked through rebases. [source](https://github.com/git-ai-project/git-ai)
- **Agent Trace** · any — Open spec for recording which code ranges AI or humans wrote. A shared format keeps attribution intact when a team changes agent vendor. [source](https://github.com/cursor/agent-trace)
- **Apache DevLake** · any — Pulls data from dev tools into one database and serves DORA dashboards. Self-hosted metrics where the team can add its own AI-authored field. [source](https://github.com/apache/devlake)
- **Assisted-by trailer (Linux kernel policy)** · any — Kernel rule that AI-helped patches carry Assisted-by: AGENT:MODEL and a human sign-off. A precedent from a major project: label the tool and keep a human accountable.
- **Co-Authored-By trailers** · any — A commit message trailer that names a co-author, which some agents use to mark AI work. The cheapest honest label, and GitHub already shows it on commits.
- **DX** · any — Developer productivity platform that combines surveys and system data, with AI impact reports. Delivery numbers sit beside what developers say about working with the agents.
- **Faros AI** · any — Engineering data platform with a community edition and AI adoption reports. Ties AI tool usage to delivery outcomes in one place. [source](https://github.com/faros-ai/faros-community-edition)
- **GitHub Copilot metrics and Claude Code analytics** · any — Vendor dashboards showing how much accepted code came from the assistant. First-party numbers for labeling agent share honestly, with the vendor's blind spots attached.
- **Grafana Git AI dashboard** · any — Community Grafana dashboard that charts git-ai attribution data. The share of AI-written code lands on a graph next to delivery metrics.
- **Jellyfish** · any — Engineering management platform that measures output, investment and AI tool impact. Compares work done with and without AI assistance across the whole org.
- **LinearB** · any — Delivery metrics plus automations that route and approve pull requests. Its automations can auto-approve small changes, which maps to rule 27.
- **Middleware** · any — Open source DORA metrics dashboard deployed with Docker. A team gets DORA numbers on its own servers with no vendor contract.
- **Sleuth** · any — Tracks deploys and DORA metrics and links them to changes. Every deploy ties back to the change that caused it.
- **Swarmia** · any — Engineering metrics and working agreements for delivery teams, with AI adoption and cost tracking. Working agreements put a number on how fast reviews and merges happen.

## Gone quiet

- **DORA Four Keys** · any — Reference dashboard for the four DORA delivery metrics on BigQuery and Grafana. It shows the shape of the metrics and makes a frozen starting point.
