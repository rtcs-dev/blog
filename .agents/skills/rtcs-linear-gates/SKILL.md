---
name: rtcs-linear-gates
description: Linear gates for grill notes, the product spec, the design doc, and product decisions. Use when starting work, recording approval, or creating a Product label, project, milestone, or issue. Ask and stop when a bug has no reproduction or a capability has no acceptance criteria.
---

# Linear gates

Read `docs/linear.md` before you create Linear objects or write planning docs.

Linear Documents hold the product record. A GitHub pull request holds executable code. `cortex` holds skills, rules, `AGENTS.md`, `products.yaml`, and `docs/linear.md`.

Write specs, grill notes, design docs, and product decisions only as Linear Documents in team Rtcs-dev (`RTC`). Keep those docs out of Canvas Pages, chat markdown, repo files, and pull requests.

Write planning docs in English ASD-STE100 prose. Flows are Mermaid diagrams, not prose. Load `visual-docs`. Validate every diagram with `@mermaid-js/mermaid-cli@9.4.0` before asking for approval. Do not use `C4Context` or `C4Container`.

## Gates

1. Grill. Write grill notes in a Linear Document. Use `grilling`. Write them without a saved template.
2. Product spec. Write domain concepts and ubiquitous language in a Linear Document. Use `to-spec`. Write it without a saved template.
3. Design doc. Create one Linear Document from the Design doc template. The template name is Design doc. The template id is `3895fa01-5b89-4c22-bd0b-91f39a55e488`. Include the prototype, the C4 spec, and the Build contract. See `spec-c4`.
4. Build. In an Effect or modulith repo, verify with `verify-module-fsm`. Polish with `verify-polish` before ship. The pull request body carries the acceptance criteria. Bugbot reviews the diff. See `ship-pr-evidence`.

## Approval

Approve each section on its own. Under the heading, write `Approved: <date>`. Verbal approval in chat tells Jarvis to write that mark. Chat approval with no mark on the document is unfinished.

## Entry

1. A bug needs a reproduction: the steps, the input, and the result. A capability needs acceptance criteria: testable sentences in the build contract (`spec-c4`). When either is missing, ask for it and stop.
2. If an agreed Linear issue exists, start Cursor from that issue.
3. If no agreed issue exists, brief Jarvis first. Wait for the issue, then start from it.

The branch, cloud agent, and pull request wait until the issue has the missing piece.

Done when the session is attached to one Linear issue, and every decision from the session is a section on that issue's document or on a linked Linear Document.
