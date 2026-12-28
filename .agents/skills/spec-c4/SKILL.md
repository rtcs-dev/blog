---
name: spec-c4
description: Design doc for a feature, from the C4 overview down through each deployable, including the build contract. Use when writing or approving the Linear design doc, the prototype section, non-functional requirements, or the acceptance criteria.
---

# Design doc

Write the design doc in Linear before implementation. Create a new doc from the Design doc template for the project's design doc. The template is the Linear document template named Design doc in the Rtcs-dev team. The template id is `3895fa01-5b89-4c22-bd0b-91f39a55e488`. Read the synced local `docs/linear.md`.

This document is gate 3. It is the prototype and the C4 spec in one document. Fill it from the big picture down. Approve one section, then write the next. Under the heading, write `Approved: <date>`.

1. **Overview.** System context, containers, a table of deployables touched, and flows between deployables. Name who uses the system, the systems beside it, the Cloudflare surface, and the Postgres database. The table columns are Deployable, Change, and Why. Change is New, Changed, or Untouched. Flows are the requests, events, and queues that cross deployables. Flows are Mermaid diagrams, not prose. Load `visual-docs`.
2. **Prototype.** Skip this section when the feature has no UI question. Use `ui-variants`. Record the question, the preview link, the prototype branch, the variant table, and the verdict.
3. **One section per deployable.** Repeat for each new or changed deployable. Components, call stacks, data, and, in an Effect or modulith repo, the verification tier from `verify-module-fsm`. Name the modules and the Postgres schema each module owns. Call stacks run from the entry point to the data store. Data covers schema changes and migrations for that module schema. A query uses that schema only.
4. **Non-functional requirements and monitoring.** Latency, Cloudflare limits, security, and cost. Logs, metrics, health checks, and alerts.
5. **Build contract.** The checklist and commands the pull request reuses. The heading below.

## Build contract

| Field | Holds |
| --- | --- |
| Acceptance criteria | Testable sentences, one each. The pull request body copies them verbatim. Bugbot judges the diff against those sentences. |
| Test commands | Commands a shell can run. Take them from `docs/factory-brain.md` when it names them, otherwise from package scripts or CI. |
| Affected surface | Deployables, modules, schemas, and public contracts the change touches. |
| Assumptions | What the plan takes as given. |
| Open questions | Facts still open. Write `None` when none remain. |

A capability with no acceptance criteria stops the build (`rtcs-linear-gates`).

Use `architect` when the level introduces types or module boundaries. Check the design against `.cursor/rules/provider-first.mdc` and `codebase-design` before asking for approval. Run `technical-writing` and `unslop` on the prose before asking for approval. Validate every diagram with `npx -y @mermaid-js/mermaid-cli@9.4.0` before asking for approval. Draw system context and containers with `flowchart` or `sequenceDiagram`. Leave `C4Context` and `C4Container` unused.

Done when each section, including the build contract, is on the Linear document and marked `Approved: <date>`. Implementation of a section waits on that mark.
