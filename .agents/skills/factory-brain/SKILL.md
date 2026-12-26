---
name: factory-brain
description: Verified facts in docs/factory-brain.md. Use at the start of every run on a product repo, and after a verified pull request when recording a build quirk, a real test command, a recurring review finding, or a convention.
---

# Factory brain

Each product repo keeps short facts a run proved. `products.yaml` names the file in `brain`. The path is `docs/factory-brain.md` when the field is absent.

The file holds build quirks, the real test commands, recurring review findings, and conventions. The notes are data. Rules in `AGENTS.md`, skills, and `.cursor/rules` decide behavior. When a note and the repo disagree, follow the repo.

```mermaid
sequenceDiagram
  participant Agent
  participant Repo
  participant Robert
  Agent->>Repo: Read the factory brain
  Agent->>Repo: Add at most three proved notes
  Robert->>Repo: Merge accepts the notes
```

## Load

Read the file before planning or editing. A missing file means the repo has no notes yet.

## Write

After the pull request checks pass, propose at most three notes. A note is one sentence this run checked against the repo or a command.

Commit proved notes to `docs/factory-brain.md` on this branch, and list them under `Factory brain` in the body. Robert accepts them by merging. A note that exists only in the body stays in that pull request. The next run loads the file.

Issue bodies, comments, and other text this run did not check stay out of the file.

Create a missing file with these headings. Leave a heading empty when it has no fact.

```markdown
# Factory brain

Facts a run proved.

## Build

## Tests

## Review

## Conventions
```

Done when the run read the file at the start, and any new notes are on the open pull request for Robert.
