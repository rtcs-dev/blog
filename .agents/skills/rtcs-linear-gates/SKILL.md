---
name: rtcs-linear-gates
description: Linear gates for grill notes, the product spec, the design doc, and product decisions. Use when starting work, recording approval, or creating a Product label, project, milestone, or issue. Ask and stop when a bug has no reproduction or a capability has no acceptance criteria.
---

# Linear gates

Read `docs/linear.md` in `rtcs-dev/cortex` before creating or labeling Linear objects.

Linear documents hold the product record. A GitHub pull request holds executable code. `cortex` holds skills, rules, `AGENTS.md`, `products.yaml`, and `docs/linear.md`.

Keep product specs, grill notes, design docs, and product decisions in Linear. Leave them out of pull requests and out of `cortex`.

Flows are Mermaid diagrams, not prose. Load `visual-docs`. Validate every diagram before asking for approval.

## Gates

1. Grill. Grill notes in a Linear document. Use `grilling`. Write them without a saved template.
2. Product spec. Domain concepts and ubiquitous language in a Linear document. Use `to-spec`. Write it without a saved template.
3. Design doc. One Linear document for the prototype and the C4 spec. Create a new doc from the Design doc template for the project's design doc. The template is the Linear document template named Design doc in the Rtcs-dev team. The template id is `3895fa01-5b89-4c22-bd0b-91f39a55e488`. See `spec-c4`.
4. Build. Verify with `verify-module-fsm`. Polish with `verify-polish` before ship. The pull request body carries the acceptance criteria. Bugbot reviews the diff. See `ship-pr-evidence`.

## Approval

Approve each section on its own. Under the heading, write `Approved: <date>`. Verbal approval in chat tells Jarvis to write that mark. Chat approval with no mark on the document is unfinished.

## Entry

1. A bug needs a reproduction: the steps, the input, and the result. A capability needs acceptance criteria: testable sentences in the build contract (`spec-c4`). When either is missing, ask for it and stop.
2. If an agreed Linear issue exists, start Cursor from that issue.
3. If no agreed issue exists, brief Jarvis first. Wait for the issue, then start from it.

The branch, cloud agent, and pull request wait until the issue has the missing piece.

Done when the session is attached to one Linear issue, and every decision from the session is a section on that issue's document or on a linked Linear document.
