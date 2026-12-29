---
id: "expose-a-symbol-index-to-coding-agents-before-text-search"
title: "Add Symbol Index Navigation to Coding Agents Before Text Search"
category: "cost-reduction"
tags:
  - code-gen
  - agents
  - tool-use
  - efficiency
difficulty: "advanced"
impact: "high"
time_to_implement: "1 day"
phase: cost-and-performance
effort: day
estimated_time: "~1 day"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - coding-agents
  - repository-navigation
  - token-cost
gotchas:
  - "A symbol index that is not refreshed after edits returns stale line ranges and sends the agent to the wrong definition."
  - "Injected symbol IDs can overwhelm short outputs; annotate definitions and references rather than every token in a long file listing."
  - "Language-server startup and indexing failures must fall back to plain text search instead of silently returning no results."
source_url: https://arxiv.org/abs/2612.29124
related_tips: []
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Read arXiv:2612.29124 (SWELSP, posted 2026-12-17) on 2026-12-28: abs page and abstract checked. Cost reductions are paper-reported; no hands-on agent run."
---
## What & Why

Coding agents often explore a repository by running text searches and reading windowed code fragments. The SWELSP paper (arXiv:2612.29124, posted 2026-12-17) says these line-based results force extra queries to find complete definitions and follow symbol relationships. It connects a Language Server Protocol index to the agent's existing bash workflow, annotating outputs with symbol identifiers the agent can use to fetch definitions and references. The paper reports 10.1–21.3% lower API cost on SWE-bench Multilingual and 19.8–29.6% lower cost on SWE-QA, while maintaining task performance.

## Before / After

**Before:**

```text
$ rg "parse_config"
src/config.py:41: def parse_config(path):
# Agent reads 200 lines around the match, then searches for callers.
```

**After:**

```text
$ rg "parse_config"
src/config.py:41: def parse_config(path): [sym:py:repo:cfg.parse_config]
# Agent calls definition/references for that symbol id instead of re-searching.
```

## Implementation

Run a language server for each supported language and build a symbol table keyed by repository, file revision, and symbol. Wrap `rg` or another search command so definitions and references include symbol IDs. Add two agent tools: `definition(symbol_id)` and `references(symbol_id)`. Refresh changed files after writes or test runs, and fall back to plain search when the server is unavailable or the file type is unsupported.

## Gotchas

- Stale symbol tables after a patch are the main failure mode; key results by file content hash or re-index changed files before returning locations.
- Dynamic languages and generated code may have incomplete symbol graphs; keep text search as a fallback and label uncertain results.
- Symbol annotations can add noise to broad listings, so annotate only matches the agent is likely to follow.

## When NOT to Apply

- Small single-file repositories where a few text searches are cheaper than starting a language server.
- Languages or generated trees with no working language server; the fallback is the whole workflow.

## Verification

Run a fixed coding-task set with and without the symbol tools. Compare API cost per resolved task, number of search and read calls per task, and resolved-task rate. Log stale-index fallbacks and syntax-server errors so cost gains are not hiding failed navigation.

---
*Last reviewed: 2026-12-28 by repo-maintainer*
