---
name: ship-pr-evidence
description: Gate 4 pull request contract. Use when opening or updating a pull request, answering Bugbot, or classifying a red check.
---

# Gate 4 pull request

A pull request contains executable code. Code ADRs go in `docs/decisions/` in that repo. Specs stay in the Linear Document.

Keep specs, grill notes, and design docs out of Canvas Pages and out of standalone repo markdown.

Load `docs/factory-brain.md` first (`factory-brain`). Run `verify-polish` before this skill when the change has UI.

## Body

The body carries the build contract from `spec-c4`.

| Section | Content |
| --- | --- |
| Acceptance criteria | The design-doc sentences, verbatim. Each line is pass or fail, with the evidence. |
| Deviations | Where the change left the plan, and why. `None` when the plan held. |
| Commands | Each command run, and the result. Include typecheck when the repo has one. |
| Preview | The Cloudflare preview URL when the change deploys, and screenshots when the change has UI. |
| Factory brain | At most three notes a run proved (`factory-brain`). |

Checklist line shape:

```markdown
- [x] Criterion sentence from the design doc. Evidence: what showed it.
- [ ] Criterion sentence from the design doc. Evidence: why it failed.
```

Bugbot reads pull request comments. Post the same checklist as a top-level comment so the review has it. The description stays the record.

Run `unslop` on the body before publishing.

## Bugbot

Bugbot reviews the diff after the implementer opens the pull request. Enable it per repository in the Cursor dashboard, under Bugbot in Automations. The doc is [Bugbot](https://cursor.com/docs/bugbot).

`.cursor/rules` do not apply on their own. Bugbot reads `.cursor/BUGBOT.md`, and nested `.cursor/BUGBOT.md` files for the directories it reviews. `node scripts/sync-cortex.mjs --repo <name> --target <repo>` copies `templates/BUGBOT.md` to `.cursor/BUGBOT.md` when the repo has no file there.

```mermaid
sequenceDiagram
  participant Agent
  participant Bugbot
  Agent->>Bugbot: Open the pull request
  Bugbot->>Agent: Comment on the diff
  Agent->>Bugbot: Fix or answer then push
```

1. Open the pull request ready for review, with the acceptance criteria in the body and in a top-level comment. Automatic review runs on each update. A draft is skipped unless that author's Bugbot setting includes drafts.
2. Read every Bugbot comment. Fix the finding, or reply on that comment with why it stands.
3. Push, then wait for the next review. That push is one cycle. Two cycles is the cap. The next review covers changes since the previous one. Answer earlier comments even when the new review is quiet.
4. Report every finding still open. Name the comment and the answer.

A person triggers a review by commenting `bugbot run` or `cursor review`. Bugbot ignores that comment when a bot account or a GitHub App posts it. `bugbot run verbose=true` lists the rules that ran. Bugbot caps reviews on pull requests a bot opened. When the next review does not start, report the open findings and that the review did not run.

The default summary mode writes into the pull request description. After a review, restore the acceptance criteria if the description lost them. An Autofix commit counts as a cycle. Read that diff before editing again. When Bugbot is off for the repo, write that in the pull request and skip the cycles.

## Red checks

When a check on this pull request is red, classify it before editing. Classify each red check.

```mermaid
flowchart TD
  check["Red check"] --> log["Read the log"]
  log --> kind{"Class"}
  kind -->|code| fix["Fix on this branch"]
  kind -->|flake| report["Report and stop"]
  kind -->|infra| report
  kind -->|unknown| halt["Name the check and stop"]
```

| Class | When | Action |
| --- | --- | --- |
| code | The diff caused the failure | Fix it on this branch |
| flake | The log shows a timeout or race the diff does not cause | Report it |
| infra | The runner, install, network, or workflow failed outside the diff | Report it |
| unknown | The log cannot be read | Name the check and the link |

A `code` failure is the only class this branch changes. On `unknown`, leave the branch unchanged.

## Merge

Check the diff against `.cursor/rules/provider-first.mdc` and `codebase-design` before asking Robert to merge.

An agent merges a pull request only after Robert asks for that specific pull request.

A merge to `main` runs checks, database migrations, the Cloudflare deploy, and health checks.

Done when the body holds the sections above, Bugbot findings are answered or reported, red checks are classified, `unslop` has been applied, and the pull request is open for Robert.
