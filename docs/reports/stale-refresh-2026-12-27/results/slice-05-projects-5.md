# slice-05-projects-5 — stale refresh result

Summary: 25 entries total, 25 checked and refreshed, 0 source-unreachable, 5 notable corrections (1 deleted repo, 1 archived flag/health signal fix, 1 body star-count correction, 1 body maintenance-date correction, 1 archived health-signal removal).

Method: `node /tmp/stale-refresh/probe-repos.mjs /tmp/stale-refresh/slices/slice-05-projects-5.json` (ungh.cc + GitHub pages) for repo metadata and archived/license signals; all 53 non-repo URLs in the slice checked live. Every entry has `last_reviewed: "2026-12-27"`, `reviewed_by: ai-assisted`, updated `github_stars` and `last_commit`, and a new `enrichment_notes` record (under 400 chars).

| Path | What changed |
|---|---|
| content/projects/benchmarks-and-evals/vllm-project-guidellm.md | stars 1844→1878; last_commit 2026-12-12→2026-12-26; notes; buzz_sources updated; body footer updated (stars/commit/date) |
| content/projects/benchmarks-and-evals/vulnclaw.md | stars 4078→4120; notes; last_commit unchanged (2026-10-30); docs site live |
| content/projects/data-and-retrieval/allenai-dolma.md | stars 1571→1578; notes; buzz_sources updated; footer updated |
| content/projects/data-and-retrieval/anysearch-mcp-server.md | stars 2078→2050; last_commit 2026-12-04→2026-12-25; notes |
| content/projects/data-and-retrieval/anything-llm.md | stars 69150→69665; last_commit 2026-12-11→2026-12-24; notes; buzz_sources updated; body "roughly sixty-five thousand stars"→"roughly seventy thousand stars" |
| content/projects/data-and-retrieval/apache-arrow.md | stars 17494→17475; last_commit 2026-12-11→2026-12-25; notes |
| content/projects/data-and-retrieval/butterbase.md | stars 2976→2706; last_commit 2026-12-12→2026-12-18; notes |
| content/projects/data-and-retrieval/chandra-ocr.md | stars 12839→12905; last_commit 2026-12-11→2026-12-23; notes |
| content/projects/data-and-retrieval/chroma.md | stars 29868→29945; last_commit 2026-12-11→2026-12-25; notes |
| content/projects/data-and-retrieval/clickhouse-clickhouse.md | stars 51525→51786; last_commit 2026-12-12→2026-12-26; notes; buzz_sources updated; footer updated |
| content/projects/data-and-retrieval/codeseek.md | stars 764→726; last_commit 2026-11-16 unchanged; notes (npm URL returns 403 to automated client) |
| content/projects/data-and-retrieval/cognee.md | stars 33972→34213; last_commit 2026-12-12→2026-12-27; notes; buzz_sources updated; body "31k stars…September 2026 commit"→"34k stars…December 2026 commit" |
| content/projects/data-and-retrieval/cognita.md | archived confirmed; notes; removed `actively-maintained` from health_signals (now `org-backed` only); stars/last_commit unchanged |
| content/projects/data-and-retrieval/crawl4ai.md | stars 88912→89474; last_commit 2026-11-30→2026-12-25; notes |
| content/projects/data-and-retrieval/cvat-ai-cvat.md | stars 17294→17365; last_commit 2026-12-12→2026-12-25; notes; buzz_sources updated; footer updated |
| content/projects/data-and-retrieval/d4vinci-scrapling.md | stars 109170→110691; last_commit 2026-12-12→2026-12-26; notes; buzz_sources updated; footer updated |
| content/projects/data-and-retrieval/deep-searcher.md | stars 8422→8425; last_commit 2026-09-22 unchanged; notes |
| content/projects/data-and-retrieval/docling.md | stars 71884→72473; last_commit 2026-12-12→2026-12-26; notes |
| content/projects/data-and-retrieval/duckdb.md | stars 43942→44491; last_commit 2026-12-11→2026-12-24; notes |
| content/projects/data-and-retrieval/easyocr.md | stars 30212→30249; last_commit 2026-11-13 unchanged; notes |
| content/projects/data-and-retrieval/eosphoros-ai-db-gpt.md | stars 20406→20454; last_commit 2026-12-12→2026-12-23; notes; buzz_sources updated; footer updated |
| content/projects/data-and-retrieval/feast-dev-feast.md | stars 7393→7415; last_commit 2026-12-12→2026-12-26; notes; buzz_sources updated; footer updated |
| content/projects/data-and-retrieval/finsight-ai.md | repo returns 404; status active→deprecated; health_signals→[experimental]; notes; Limitations + Getting Started + Resources updated; dead body links removed |
| content/projects/data-and-retrieval/firecrawl.md | stars 219728→224332; last_commit 2026-12-12→2026-12-26; notes |
| content/projects/data-and-retrieval/graphiti.md | stars 33506→33951; last_commit 2026-12-11→2026-12-25; notes; buzz_sources updated |

## Notable corrections

- **FinSight-AI deleted upstream:** `github.com/juanjuandog/FinSight-AI` returns 404 from the GitHub API, page, raw host and ungh.cc; the author account exists but has no replacement repo. Set `status: deprecated`, documented the deletion in Limitations and notes, and removed the dead Resources links and clone URL. The required `github_url` field still holds the dead URL (schema requires a URL); the coordinator's changed-link check may flag it if `github.com` URLs are sampled.
- **Cognita:** repo is a confirmed GitHub public archive; `last_reviewed` bumped, notes record the archival check, and `health_signals` no longer claims `actively-maintained`.
- **AnythingLLM:** body claimed "roughly sixty-five thousand stars"; live count is 69,665, so the prose now says "roughly seventy thousand".
- **Cognee:** body cited "31k stars with a September 2026 commit"; now 34,213 stars and pushed 2026-12-27, so the prose and buzz source were updated.
- **FinSight-AI health signal:** schema has no "deprecated/unmaintained" enum value, so `health_signals` was set to `[experimental]` as the least contradictory allowed value; flagged for coordinator review.

## Sources unreachable

- None at the entry level. `https://www.npmjs.com/package/codeseek` returned 403 to the automated client (bot block, not treated as broken). `https://api.anysearch.com/v1/auth/email/register` returned 404 to GET (POST-only endpoint, expected). All docs/project sites returned 200.
