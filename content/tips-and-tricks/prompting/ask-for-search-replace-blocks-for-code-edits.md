---
id: "ask-for-search-replace-blocks-for-code-edits"
title: "Ask for SEARCH/REPLACE Blocks for Code Edits"
category: "prompting"
tags:
  - llm
  - code-gen
  - tool-use
difficulty: "beginner"
impact: "medium"
time_to_implement: "30 minutes"
phase: prompting
effort: minutes
estimated_time: "~30-60 minutes"
reversible: true
verification_status: "community-reported"
verified_by: "official documentation checked 2026-12-26"
applies_to:
  - coding-agents
  - llm-file-editing
gotchas:
  - "The SEARCH block must match the current file character for character, including whitespace; a stale file snapshot or reformatted code makes the edit fail to apply"
  - "Smaller or weaker models often emit broken SEARCH/REPLACE blocks, so fall back to whole-file edits or a line-addressed patch when apply failures repeat"
metrics: []
related_tips:
  - "start-coding-agent-sessions-with-test-command-and-red-green-tdd"
  - "use-json-schema-for-outputs"
source_url: "https://aider.chat/docs/more/edit-formats.html"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
enrichment_notes: "Checked 2026-12-26: Aider edit formats docs (diff uses SEARCH/REPLACE; whole returns full file) and Codetycoon review (https://codetycoon.dev/blog/aider-review): model fit varies by format and failed matches fail loudly. No edit-apply test run."
---

## What & Why

Asking a model to return a whole file for a one-line change wastes output tokens and raises the chance of accidental rewrites. Aider's `diff` edit format asks for the file path plus a `SEARCH` block containing existing lines and a `REPLACE` block containing the new lines. This gives the application a small, checkable edit instruction that fails loudly when the source does not match instead of overwriting unrelated code.

## Before / After

**Before:**

```text
Edit my module. Return the complete updated file.
```

**After:**

```text
Return only edit blocks in this form (file path, then markers):

mathweb/flask/app.py
<<<<<<< SEARCH
from flask import Flask
=======
import math
from flask import Flask
>>>>>>> REPLACE

Copy the SEARCH text exactly from the current file. For a new file,
use an empty SEARCH block. Do not return unchanged files.
```

## Implementation

Give the model the current file contents in the prompt and require the file path before each edit block. In your apply function, locate the exact SEARCH text, replace only that span, and reject zero matches or multiple matches. Re-read the file after each applied block and return the error text to the model when a block fails to match. For large files or models that cannot follow the format, switch that model to the `whole` format or a structured patch tool.

## Gotchas

- SEARCH text must match the current file exactly, including whitespace and line endings; a stale snapshot or a formatter running between calls makes the match fail.
- Small or weak models often malform the markers or omit context; repeated apply failures mean the model-format pair is wrong, not that the file is broken.
- Overlapping edits to the same lines within one response can conflict; apply blocks in order and reject a block whose SEARCH span was already changed.
- Whole-file edits are easier to apply but can silently drop content; use them only for small files or when the model cannot produce diff blocks.

## When NOT to Apply

- Skip SEARCH/REPLACE blocks for creating a new file from scratch; a full file with an explicit path is clearer and has no search step.
- Do not use them when your editor integration has a real structured patch tool with line numbers and conflict detection; that tool gives stronger guarantees than a text search.

## Verification

Community-reported: run a small test suite of edits, including one matching block, one stale block, and one block that matches twice. Apply should succeed once, fail cleanly on the stale case, and refuse the ambiguous match without changing the file.
