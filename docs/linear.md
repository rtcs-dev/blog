# Linear

How the Rtcs-dev workspace tracks work. Product decisions stay in Linear.

Sync copies this file into each repo listed in `repos.json`. It does not copy this file into every org repo.

## Team

The workspace uses one team, Rtcs-dev. The team key is RTC. The EFM team is unused.

## Products

Products use the workspace Product label group. The group is single select. The labels are Cortex, Blog, Template, Tudor Center, Padogrup, Sourcelock, e-vite, and Carte.

A product is a label. Every issue gets one Product label. Every project gets one Product label. Match the labels to `linear_label` in `products.yaml`.

## Initiative

An initiative is optional. It is a cross-product theme that lasts weeks.

## Project

A project is one feature push under one Product label.

## Milestone

A milestone is a working end-to-end slice the user can try. A milestone holds a few issues. A milestone is not a phase or a gate.

The first milestone of every project is Planning. Planning holds the grill notes, the product spec, and the design doc. Finishing Planning unblocks the slice milestones.

## Issue

An issue is one capability a person can follow as a whole, such as Workout CRUD. An issue can ship in several pull requests.

Endpoints, functions, files, and steps of that capability stay on that issue. Two items that would land in the same pull request are one issue at most.

## Documents

Write specs, grill notes, and design docs only as Linear Documents in team Rtcs-dev (`RTC`). Keep those docs out of Canvas Pages, chat markdown, repo files, and pull requests.

The product spec says what and why. Shape it with `to-spec`. Grill notes come from `grilling`. Write both without a saved template.

Write planning docs in English ASD-STE100 prose. Flows are Mermaid diagrams, not prose. Load `visual-docs`. Validate every diagram with `@mermaid-js/mermaid-cli@9.4.0` before asking for approval. Do not use `C4Context` or `C4Container`.

The design doc is the document agents build from. It is the prototype gate and the C4 tech spec in one document. On the external product track it is gate 3.

Create a new doc from the Design doc template for the project's design doc. The template is the Linear document template named Design doc in the Rtcs-dev team. The template id is `3895fa01-5b89-4c22-bd0b-91f39a55e488`. Approve each section on its own. Verbal approval in chat tells Jarvis to write `Approved: <date>` under the heading.

## Design doc

The design doc follows C4 from the big picture down. Write and approve it with `spec-c4`.

1. Overview. System context, containers, a table of deployables touched, and flows between deployables. Flows are Mermaid diagrams, not prose.
2. Prototype. Skip this section when the feature has no UI question. Use `ui-variants`.
3. One section per deployable. Components, call stacks, data, and, in an Effect or modulith repo, the verification tier from `verify-module-fsm`.
4. Non-functional requirements and monitoring. Latency, Cloudflare limits, security, and cost. Logs, metrics, health checks, and alerts.
5. Build contract. Acceptance criteria, test commands, affected surface, assumptions, and open questions. See `spec-c4`.
