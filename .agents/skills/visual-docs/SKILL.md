---
name: visual-docs
description: Write Linear specs, grill notes, and design docs as visual documents. Use when writing or revising a spec or design doc, or when adding a flow, sequence, or architecture diagram.
---

# Visual docs

Humans lose interest in a wall of text. Break the page with diagrams and tables. Keep sections short.

Use this skill with `spec-c4` for the design doc, `to-spec` for the product spec, and `grilling` for grill notes. Load `mermaid-diagrams` for Mermaid syntax. Run `technical-writing` and `unslop` on the prose before asking for approval.

## Shape

1. Lead each flow or architecture section with a fenced Mermaid block, then a few sentences.
2. Use `sequenceDiagram` for requests, events, and queues across deployables.
3. Use `flowchart` for decisions, and for system context or containers when C4 Mermaid syntax is unsafe.
4. Use a table for inventories, comparisons, and permission or lifetime matrices.
5. One idea per short section. If a section is still a long prose walkthrough, turn it into a diagram.

## Linear Mermaid

Linear renders an older Mermaid, so a diagram that works in Mermaid 11 can fail there.

- Quote every label that contains `@`, `/`, parentheses, spaces, or punctuation, for example `A["apps/api"]`. Edge labels use `-->|"label"|`.
- Prefer `sequenceDiagram` and `flowchart`. Those parse on Mermaid 8 and 9.
- Don't use `C4Context`, `C4Container`, `architecture-beta`, ELK layout, or diagram frontmatter. C4 still structures the doc; the picture can be a flowchart with subgraphs.
- No decorative emoji in diagrams.

Validate every diagram before writing it to Linear: render it with `npx -y @mermaid-js/mermaid-cli@9.4.0`, not only with the latest version. After saving, fetch the doc again and validate the stored blocks too, because Linear may escape characters. A parse error is a defect, so fix it before asking for review.

Done when a tired reader can follow the flows from the diagrams and tables alone, and every diagram parses.
