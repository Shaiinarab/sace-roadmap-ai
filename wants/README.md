# Wants — open research and content tasks for `sace-roadmap-ai`

Any AI assistant with web/search/code connections can fill these. Students and humans can also fill them.

## Contract
- Do not edit product code for a research item. Write the answer to the exact `target_path` listed in `wants.json` (usually `wants/answers/<id>.md`).
- Read `AGENTS.md`, `README.md` and `AI-LEARNING.md` first. Follow their boundaries.
- Cite primary sources with URL and access date. Do not invent links, numbers, people, dates or references. If a fact cannot be verified, write `OPEN:` and say what evidence is needed.
- Keep answers short and structured. Use the acceptance list of the item as a checklist.
- One item per answer file. After writing, update `wants/wants.json`: set `status` to `filled`, add `filled_by` (model/tool), `filled_at` (YYYY-MM-DD) and `evidence` (list of URLs).
- To claim an item first, set `status` to `claimed` and `claimed_by`. Do not work on an item already `filled`.
- Boundaries: no secrets or tokens, no live security attacks, no paid or KYC-only services for learners in Iran, no fabricated student data.

## Items
| id | type | priority | status | title | target |
|---|---|---|---|---|---|
| `deep-research-2026` | deep-research | high | filled | [AI & ML in 2026](answers/deep-research-2026.md) | `wants/answers/deep-research-2026.md` |
| `ai-learning-plan` | ai-learning | high | open | Turn AI-LEARNING.md into a 4-week AI-assisted study plan for AI and machine learning | `wants/answers/ai-learning-plan.md` |
| `link-audit` | content-audit | medium | open | Link audit for AI and machine learning (https://shaiinarab.github.io/sace-roadmap-ai/) | `wants/answers/link-audit.md` |
| `stage-plan-refresh` | curriculum | high | open | Refresh the stage plan for AI and machine learning | `wants/answers/stage-plan.md` |
| `ask-deep-research-ai-ml-learning-in-2026-without-a-gpu` | deep-research | high | open | Deep research: AI/ML learning in 2026 without a GPU | `wants/answers/ask-deep-research-ai-ml-learning-in-2026-without-a-gpu.md` |

## Completed answers

- [AI & ML in 2026](answers/deep-research-2026.md) — 10 free/low-cost resources, local CPU path, agentic AI/MCP/OWASP updates, roadmap audit and portfolio. Checked 2026-12-25.

## Schema
`wants.json` uses schema `sace-wants-v1`. Fields per item: `id`, `type`, `priority`, `status`, `title`, `question`, `target_path`, `format`, `acceptance`, `sources_required`, `filled_by`, `filled_at`, `evidence`.
