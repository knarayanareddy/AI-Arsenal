---
id: chunk-code-by-symbol-boundaries-and-repo-path
title: Chunk Code by Symbol Boundaries and Keep the Repository Path
category: rag-tuning
tags:
  - rag
  - retrieval
  - code-gen
  - chunking
difficulty: intermediate
impact: high
time_to_implement: 4 hours
phase: rag-and-retrieval
effort: hours
estimated_time: ~4 hours
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - code-search
  - codebase-rag
gotchas:
  - A parser update can change symbol boundaries, so record parser and chunker versions with each chunk
  - A function alone can omit imports and type definitions that the answer needs; include a short signature header or link to dependencies
  - Generated files and vendored dependencies can flood the index with low-value chunks
source_url: https://www.tencentcloud.com/techpedia/148026?lang=en
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the linked third-party source; guidance and gotchas checked against its text. No independent reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## What & Why

Code structures differ from prose. Tencent Cloud's enterprise search guide notes that code requires the repository path and symbol boundaries, while parsing should preserve headings, paths, and code structure. Fixed token windows split functions and classes at arbitrary points, leaving chunks that start mid-statement and lose the file path needed to cite them.

## Before / After

**Before:** A 500-token chunk starts in the middle of a switch statement. It has no file path, no function name, and no imports. The model answers a question about the function by guessing its behavior.

**After:** Each chunk contains one function or class, its file path, symbol name, signature, docstring, and relevant imports. Long functions split by logical block with the signature repeated at the top.

## Implementation

Use a syntax-aware parser for the languages in the repository. Emit chunks at symbol boundaries with repository, branch or commit, file path, symbol name, and line numbers. Include the signature and imports compactly. Exclude generated and vendored paths unless a user asks for them. Store the parser version with the chunk. For cross-file questions, allow retrieval to follow imports or include a symbol index.

## Gotchas

- Syntax trees change with language versions and parser releases; version the parser.
- Cross-file calls are not captured by a single symbol chunk; store references or retrieve related symbols.
- Huge functions still exceed the limit and need logical sub-chunks that repeat the signature.

## When NOT to Apply

- The corpus is documentation and prose only.
- Questions target isolated code snippets shorter than a symbol where fixed windows are adequate.

## Verification

Ask for a specific function's behavior, error handling, and callers. Check that retrieved chunks include the full function and correct file path. Measure recall on a set of symbol questions compared with fixed-size chunking.
Source: https://www.tencentcloud.com/techpedia/148026?lang=en
