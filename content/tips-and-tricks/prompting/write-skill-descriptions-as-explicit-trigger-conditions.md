---
id: write-skill-descriptions-as-explicit-trigger-conditions
title: Write Skill Descriptions as Explicit Trigger Conditions
category: agent-reliability
tags:
  - agents
  - llm
  - evaluation
difficulty: beginner
impact: high
time_to_implement: 30 minutes
phase: prompting
effort: minutes
estimated_time: ~30 minutes
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - agent-skills
  - tool-selection
gotchas:
  - Skill descriptions consume context in every session, so a long description adds cost even when the skill is not loaded
  - Overlapping trigger conditions across skills create ambiguous selection, and the model may pick the wrong one
  - A description that promises more than the skill body delivers causes the model to invoke it for unsupported tasks
source_url: https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the linked third-party source; guidance and gotchas checked against its text. No independent reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## What & Why

A skill's description is the selection signal the model uses to decide when to load the full instructions. Anthropic's skill authoring guide treats the description as a trigger: it should say what the skill does and the specific conditions under which to use it. A short label such as "Document skill" leaves the model guessing.

## Before / After

**Before:** The skill description reads "Helps with documents." The model loads it for contract review, PDF parsing, and spreadsheet cleanup, where the procedure does not fit.

**After:** The description reads: "Use when extracting tables, footnotes, or section structure from scanned PDFs into structured Markdown. Do not use for image-only charts or free-form summarization." The model selects it only for the covered tasks.

## Implementation

State the task the skill covers, the observable trigger conditions, and any clear exclusions. Use vocabulary users and the model already apply to the task. Keep the description concise, and put detailed steps, examples, and schemas in the skill body that loads on demand. Check that each skill has a distinct trigger from its neighbors.

## Gotchas

- Long descriptions consume context even when the skill body never loads.
- Two skills with overlapping triggers produce unstable selection.
- The body must deliver the behavior the description promises; test the pair together.

## When NOT to Apply

- The skill is always loaded because the whole agent exists to run that one procedure; selection wording matters less.
- The platform does not use descriptions for skill selection.

## Verification

Collect 20 user requests, half in scope and half out of scope. Log which skill the model loads and compare it with the expected choice. Adjust wording where it misses in-scope requests or loads on out-of-scope ones.
Source: https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices
