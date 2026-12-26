# Tips slice report — debugging/observability and cost/performance

**Agent:** tips-debug
**Date:** 2026-12-26
**Target:** 25 new tips (13 debugging-and-observability, 12 cost-and-performance)
**Actual:** 25 new tips (13 debugging-and-observability, 12 cost-and-performance)

All entries are `enrichment_status: draft`, `added_date: 2026-12-26`, `last_reviewed: 2026-12-26`,
`added_by: repo-maintainer`, `verification_status: community-reported`, and have `source_url`
set only where the cited page was fetched. No entry claims production or lab verification.

## Entries written

| # | ID | Path | Source URL | Verification note |
|---|---|---|---|---|
| 1 | `record-provider-request-ids-in-llm-spans` | `content/tips-and-tricks/debugging-and-observability/record-provider-request-ids-in-llm-spans.md` | https://platform.claude.com/docs/en/api/errors | fetched 2026-12-26; page confirms request IDs and SDK `request_id`; no hands-on call test |
| 2 | `attach-online-eval-scores-to-traces` | `content/tips-and-tricks/debugging-and-observability/attach-online-eval-scores-to-traces.md` | https://langfuse.com/docs/evaluation/evaluation-methods/scores-via-sdk | fetched 2026-12-26; docs show scores linked by `trace_id`; no SDK integration test |
| 3 | `trace-query-rewrites-filters-and-reranker-scores` | `content/tips-and-tricks/debugging-and-observability/trace-query-rewrites-filters-and-reranker-scores.md` | — | community-reported retrieval instrumentation pattern; no external source; no test run |
| 4 | `record-available-tools-and-selected-tool` | `content/tips-and-tricks/debugging-and-observability/record-available-tools-and-selected-tool.md` | https://platform.openai.com/docs/guides/function-calling | fetched 2026-12-26; docs cover tool definitions and calls; no hands-on tool-choice test |
| 5 | `log-stream-abort-reason-and-partial-output` | `content/tips-and-tricks/debugging-and-observability/log-stream-abort-reason-and-partial-output.md` | https://platform.claude.com/docs/en/build-with-claude/streaming | fetched 2026-12-26; streaming docs show terminal stop reason and streaming events; no hands-on test |
| 6 | `wrap-each-retry-in-a-child-attempt-span` | `content/tips-and-tricks/debugging-and-observability/wrap-each-retry-in-a-child-attempt-span.md` | https://opentelemetry.io/docs/concepts/signals/traces/ | fetched 2026-12-26; OTel traces page explains span tree; no retry test run |
| 7 | `record-agent-loop-exit-reason-and-iteration-count` | `content/tips-and-tricks/debugging-and-observability/record-agent-loop-exit-reason-and-iteration-count.md` | https://openai.github.io/openai-agents-python/running_agents/ | fetched 2026-12-26; docs confirm `max_turns` and `MaxTurnsExceeded`; no hands-on test |
| 8 | `exclude-synthetic-traffic-from-user-metrics` | `content/tips-and-tricks/debugging-and-observability/exclude-synthetic-traffic-from-user-metrics.md` | https://opentelemetry.io/docs/specs/semconv/resource/deployment-environment/ | fetched 2026-12-26; docs define `deployment.environment.name`; no deployment test |
| 9 | `version-the-judge-prompt-and-rubric-in-scores` | `content/tips-and-tricks/debugging-and-observability/version-the-judge-prompt-and-rubric-in-scores.md` | https://langfuse.com/docs/evaluation/evaluation-methods/llm-as-a-judge | fetched 2026-12-26; docs describe rubric-guided LLM-as-a-judge; no judge calibration run |
| 10 | `log-context-compaction-events-and-dropped-ids` | `content/tips-and-tricks/debugging-and-observability/log-context-compaction-events-and-dropped-ids.md` | https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents | fetched 2026-12-26; post covers compaction and tool-result clearing; no hands-on agent test |
| 11 | `use-genai-semantic-conventions-for-model-spans` | `content/tips-and-tricks/debugging-and-observability/use-genai-semantic-conventions-for-model-spans.md` | https://github.com/open-telemetry/semantic-conventions-genai | fetched 2026-12-26; repo and client-inference docs show `gen_ai.client.inference` span/metrics and Development status; no collector test |
| 12 | `log-cache-lookup-score-and-outcome` | `content/tips-and-tricks/debugging-and-observability/log-cache-lookup-score-and-outcome.md` | https://gptcache.readthedocs.io/en/latest/configure_it.html | fetched 2026-12-26; docs cover L1/L2 hit/miss and similarity thresholds; no cache test |
| 13 | `record-structured-output-validation-errors-and-repairs` | `content/tips-and-tricks/debugging-and-observability/record-structured-output-validation-errors-and-repairs.md` | https://platform.openai.com/docs/guides/structured-outputs | fetched 2026-12-26; docs note refusals, incomplete responses, and business-rule validation remain application work; no test |
| 14 | `record-cached-and-uncached-input-tokens-separately` | `content/tips-and-tricks/cost-and-performance/record-cached-and-uncached-input-tokens-separately.md` | https://platform.openai.com/docs/guides/prompt-caching | fetched 2026-12-26; docs show `cached_tokens` and `cache_write_tokens` under input-token details; no invoice reconciliation |
| 15 | `deduplicate-retrieved-chunks-before-building-prompt` | `content/tips-and-tricks/cost-and-performance/deduplicate-retrieved-chunks-before-building-prompt.md` | — | community-reported RAG hygiene pattern; no external source; no test run |
| 16 | `summarize-older-turns-with-a-cheaper-model` | `content/tips-and-tricks/cost-and-performance/summarize-older-turns-with-a-cheaper-model.md` | https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents | fetched 2026-12-26; post describes compaction; no hands-on test |
| 17 | `wrap-model-streams-with-client-disconnect-abort` | `content/tips-and-tricks/cost-and-performance/wrap-model-streams-with-client-disconnect-abort.md` | https://developer.mozilla.org/en-US/docs/Web/API/AbortController | fetched 2026-12-26; MDN documents AbortController/AbortSignal; no provider billing test |
| 18 | `cache-document-parsing-output-by-file-hash` | `content/tips-and-tricks/cost-and-performance/cache-document-parsing-output-by-file-hash.md` | — | community-reported ingestion caching pattern; no external source; no test run |
| 19 | `cap-tool-result-size-before-appending-to-context` | `content/tips-and-tricks/cost-and-performance/cap-tool-result-size-before-appending-to-context.md` | https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents | fetched 2026-12-26; post describes tool-result clearing; no agent test |
| 20 | `order-prompt-sections-static-first-for-cache-reuse` | `content/tips-and-tricks/cost-and-performance/order-prompt-sections-static-first-for-cache-reuse.md` | https://platform.openai.com/docs/guides/prompt-caching | fetched 2026-12-26; docs explain prefix matching and static-before-dynamic examples; no provider test |
| 21 | `enforce-per-tenant-spend-limits-at-the-gateway` | `content/tips-and-tricks/cost-and-performance/enforce-per-tenant-spend-limits-at-the-gateway.md` | https://docs.litellm.ai/docs/proxy/budgets | fetched 2026-12-26; docs show `/key/generate` with `max_budget`, `budget_duration`, and 422 `budget_exceeded`; no proxy test |
| 22 | `cap-retries-and-add-jitter-to-prevent-duplicate-spend` | `content/tips-and-tricks/cost-and-performance/cap-retries-and-add-jitter-to-prevent-duplicate-spend.md` | https://platform.openai.com/docs/guides/rate-limits | fetched 2026-12-26; docs cover exponential backoff, `max_retries`, Retry-After and `x-should-retry`; no live rate-limit test |
| 23 | `truncate-matryoshka-embeddings-and-renormalize` | `content/tips-and-tricks/cost-and-performance/truncate-matryoshka-embeddings-and-renormalize.md` | https://platform.openai.com/docs/guides/embeddings | fetched 2026-12-26; docs describe `dimensions`, shortening and renormalizing; no retrieval benchmark run |
| 24 | `backtest-a-cheaper-model-on-sampled-traces` | `content/tips-and-tricks/cost-and-performance/backtest-a-cheaper-model-on-sampled-traces.md` | https://langfuse.com/docs/evaluation/experiments/datasets | fetched 2026-12-26; docs describe datasets/experiments; no routing experiment run |
| 25 | `cache-deterministic-tool-results-by-arguments` | `content/tips-and-tricks/cost-and-performance/cache-deterministic-tool-results-by-arguments.md` | — | community-reported tool caching pattern; no external source; no test run |

The 18 unique cited URLs all returned HTTP 200 on 2026-12-26. For cited sources, the relevant
documentation text was read via HTTP fetch; the entries remain community-reported because no
production or lab test was run.

## Rejected and deferred candidates

| Candidate | Reason |
|---|---|
| Add request IDs to LLM trace spans | Duplicate of existing `correlate-llm-traces-with-request-ids`; the new tip records the provider-side request ID instead. |
| Record retry count and error class on failed calls | Overlaps existing `separate-model-errors-from-app-errors`; folded retry visibility into the child-attempt-span tip. |
| Log token counts and cost per request | Duplicate of existing `log-token-counts-and-cost-per-request`; added only the cached/uncached/cache-write split. |
| Alert on per-feature cost spikes or token budgets | Duplicate of existing `track-cost-per-feature` and `set-token-budgets-per-feature`. |
| Use prompt caching for long system prompts / choose cache TTL | Duplicate of existing `cache-stable-system-prompts` and `choose-prompt-cache-ttl-by-reuse-interval`; added ordering and cache-write accounting instead. |
| Sample production traces into a replay dataset | Overlaps existing `capture-starting-state-and-tool-fixtures-for-replay`; retained the cheaper-model backtest angle. |
| Cache parsed documents by path only | Rejected during design: path keys miss renames and modified files; switched to file content hash plus parser version. |
| Log raw judge prompts and full structured-output payloads | Rejected as a duplicate of existing raw-output logging guidance and as a data-exposure risk under the trace retention policy. |

## Validation

Run from the repo root after the final edits. Counts include other agents' new files present in the shared tree.

| Command | Exit | Result |
|---|---:|---|
| `node scripts/validate-schema.js` | 0 | Passed. Checked 2052 content entries; 55 pre-existing warnings, none on this slice's files. |
| `node scripts/validate-taxonomy.js` | 0 | Passed. Checked 2052 content entries. |
| `node scripts/validate-structure.js` | 0 | Passed. Checked 2052 content entries; no warnings on this slice's files after retitling three entries. |
| `node scripts/validate-internal-links.js` | 0 | Passed. Checked 2148 files and 10049 relative links. |
| `node scripts/validate-editorial-quality.js --all` | 0 | 454 findings, all suppressed by the baseline; no new findings. |
| `node scripts/check-duplicates.js` | 0 | Passed. Checked 2052 content entries. |

Earlier runs found one invalid tip category (`evaluation`), one banned word (`just`), and three
title-verb warnings on my files. I fixed all of them before the final runs. The final validation
runs reported no findings naming my files.

## Notes for the coordinator

- The tip category enum has no `evaluation` value, although the debugging vertical carries
  evaluation-content tips. I set `category: debugging-llm-apps` on the judge-versioning tip
  and did not change `TAXONOMY.md`.
- OpenTelemetry moved its GenAI semantic conventions out of the core semantic-conventions repo
  into `open-telemetry/semantic-conventions-genai`; the docs remain marked Development and
  v0.1.0 shipped on 2026-11-21. The related tip pins a conventions-version attribute.
- `https://opentelemetry.io/docs/specs/semconv/gen-ai/` now reads "Moved"; the GenAI
  conventions tip cites the new `semantic-conventions-genai` repository instead.
- `source_url` is null on four entries because they are general instrumented patterns with no
  single primary documentation page; all four are explicitly `community-reported`.
