# slice-27-mixed-4 — 2026-12-27

22 entries checked (19 tips, 3 trending entries), 22 refreshed, 0 source-unreachable, 2 notable corrections.

All 22 files now have `last_reviewed: "2026-12-27"`. Tips have a dated `enrichment_notes` record (≤400 chars). Trend entries have updated `as_of`, `sources[].last_checked`, and body `last_checked` dates. Local Ajv schema checks (tip, trend) and YAML parsing pass for all 22 files.

## Per-entry results

### Tips (19)

All are evergreen practice tips with no external source URLs. Each was re-read, its `related_tips` targets were verified present in the catalogue, and it now has `last_reviewed: "2026-12-27"` plus a dated `enrichment_notes` note (no hands-on run).

- `content/tips-and-tricks/agents-and-orchestration/validate-tool-arguments-before-execution.md` — date/notes; corrected the build-example reference from `multi-tool-agent` to `intermediate-multi-tool-agent`; related tips verified.
- `content/tips-and-tricks/cost-and-performance/route-simple-tasks-to-smaller-models.md` — date/notes only.
- `content/tips-and-tricks/cost-and-performance/track-cost-per-successful-outcome.md` — date/notes only.
- `content/tips-and-tricks/cost-and-performance/use-semantic-cache-for-repeated-questions.md` — date/notes only.
- `content/tips-and-tricks/debugging-and-observability/add-a-minimal-reproduction-prompt.md` — date/notes only.
- `content/tips-and-tricks/debugging-and-observability/log-raw-and-parsed-model-outputs.md` — date/notes only.
- `content/tips-and-tricks/debugging-and-observability/redact-secrets-before-tracing.md` — date/notes only.
- `content/tips-and-tricks/evaluation/add-evals-before-refactors.md` — date/notes only.
- `content/tips-and-tricks/evaluation/use-golden-questions-for-every-bug-fix.md` — date/notes only.
- `content/tips-and-tricks/evaluation/version-your-eval-datasets.md` — date/notes only.
- `content/tips-and-tricks/inference-and-serving/stream-user-facing-responses.md` — date/notes only.
- `content/tips-and-tricks/inference-and-serving/tune-batch-size-against-tail-latency.md` — date/notes only.
- `content/tips-and-tricks/inference-and-serving/use-speculative-decoding-for-latency-critical-paths.md` — date/notes; verified `leviathan-2022-speculative-decoding` exists (reviewed 2026-07-01).
- `content/tips-and-tricks/prompting/add-output-examples-for-edge-cases.md` — date/notes only.
- `content/tips-and-tricks/prompting/separate-system-and-task-prompts.md` — date/notes only.
- `content/tips-and-tricks/prompting/use-json-schema-for-outputs.md` — date/notes only.
- `content/tips-and-tricks/rag-and-retrieval/choose-chunk-size-by-answer-span-length.md` — date/notes only.
- `content/tips-and-tricks/rag-and-retrieval/prefer-reranking-before-rechunking.md` — date/notes only.
- `content/tips-and-tricks/rag-and-retrieval/use-parent-child-chunking-for-long-documents.md` — date/notes only.

### Trending (3)

- `content/trending/hall-of-fame.md` — verified ranked entries (`pinecone`, `langfuse`, `choose-llm`), watchlist (`qdrant`), and relative links resolve; updated `as_of`, `sources[].last_checked`, `last_reviewed`, and body checked date to 2026-12-27; verified `https://github.com/trending` returns HTTP 200.
- `content/trending/by-source/github-trending.md` — verified `https://github.com/trending` returns HTTP 200; updated `as_of`, `sources[].last_checked`, `last_reviewed`, and body checked date to 2026-12-27.
- `content/trending/by-source/toolradar-techpresso.md` — verified `https://toolradar.com/featured/techpresso` returns HTTP 200 (title "Featured in Techpresso | Top AI & Tech Tools | Toolradar"); removed the stale reference to the non-existent `scripts/populate-from-toolradar.js` (kept `scripts/enrich-with-buzz-sources.js`, which exists); updated `as_of`, `sources[].last_checked`, `last_reviewed`, and body checked date to 2026-12-27.

## Notable corrections

1. `validate-tool-arguments-before-execution`: the Verification section cited a `multi-tool-agent` build example that does not exist under that id; the catalogue's entry is `intermediate-multi-tool-agent`. Reference corrected.
2. `toolradar-techpresso`: the body said signals are consumed by `scripts/populate-from-toolradar.js` and `scripts/enrich-with-buzz-sources.js`; the first script does not exist in the repository, so the sentence now names only the existing consumer script.

## Sources unreachable

None. All 3 trend source URLs returned HTTP 200. Tips contain no external URLs; their internal related-tip/entry references all resolve.
