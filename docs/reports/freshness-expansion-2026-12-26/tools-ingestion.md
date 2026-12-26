# Tools slice report — data-ingestion and model-layer

Run date: 2026-12-26. Slice: `tools-ingestion`. Target: 25 new entries. Actual: **25**
(15 in `content/tools/data-ingestion/`, 10 in `content/tools/model-layer/`).

All entries were written as `enrichment_status: draft`, `added_date: 2026-12-26`,
`last_reviewed: 2026-12-26`, `added_by: repo-maintainer`. No commit, push, generation,
or existing-entry edit was made. No live API calls or hands-on tool runs were performed:
verification covers official pages fetched on 2026-12-26, plus GitHub metadata from
ungh.cc and raw licence files for open-source candidates.

## Entries written

| # | ID | Path | Primary URL | Verification note |
|---:|---|---|---|---|
| 1 | `scrapingbee` | `content/tools/data-ingestion/scrapingbee.md` | https://www.scrapingbee.com/ | Pricing, credit multipliers, free allowance, curl/Python docs fetched. |
| 2 | `bright-data` | `content/tools/data-ingestion/bright-data.md` | https://brightdata.com/ | Pricing; docs MCP overview and remote quickstart; 5,000 credits/month and endpoints fetched. |
| 3 | `oxylabs` | `content/tools/data-ingestion/oxylabs.md` | https://oxylabs.io/ | Pricing; introduction and Web API quickstart (`/v1/search`, `/v1/scrape`) fetched. |
| 4 | `zyte` | `content/tools/data-ingestion/zyte.md` | https://www.zyte.com/zyte-api/ | Pricing, get-started, usage and API reference pages fetched; `$5` trial and extract endpoint verified. |
| 5 | `scrapfly` | `content/tools/data-ingestion/scrapfly.md` | https://scrapfly.io/ | Pricing, docs home, scrape API getting-started fetched; five APIs and 1,000 free credits/month. |
| 6 | `browserless` | `content/tools/data-ingestion/browserless.md` | https://www.browserless.io/ | Pricing; REST quickstart; GitHub licence raw file read (SSPL or commercial dual licence). |
| 7 | `steel` | `content/tools/data-ingestion/steel.md` | https://steel.dev/ | Pricing; docs quickstart; ungh.cc metadata (8,154 stars, push 2026-12-22); Apache-2.0 licence file. |
| 8 | `hyperbrowser` | `content/tools/data-ingestion/hyperbrowser.md` | https://www.hyperbrowser.ai/ | Pricing; quickstart and docs index fetched; credit rates, limits, SDK and curl examples. |
| 9 | `searxng` | `content/tools/data-ingestion/searxng.md` | https://searxng.org/ | Docs overview/search API; Docker install page; GitHub metadata (40,850 stars, push 2026-12-26) and AGPL-3.0 licence. |
| 10 | `spider` | `content/tools/data-ingestion/spider.md` | https://spider.cloud/ | Pricing and docs fetched; scrape/crawl/search endpoints, pricing rules, keyless access. |
| 11 | `fiftyone` | `content/tools/data-ingestion/fiftyone.md` | https://voxel51.com/fiftyone/ | Pricing; docs; GitHub metadata (11,441 stars, push 2026-12-25) and Apache-2.0 licence. |
| 12 | `meltano` | `content/tools/data-ingestion/meltano.md` | https://meltano.com/ | Pricing and docs; GitHub metadata (2,707 stars, push 2026-12-25) and MIT licence. |
| 13 | `valyu` | `content/tools/data-ingestion/valyu.md` | https://www.valyu.ai/ | Pricing; docs home and quickstart fetched; Search/Contents/DeepResearch and credit plans. |
| 14 | `mixedbread` | `content/tools/data-ingestion/mixedbread.md` | https://www.mixedbread.com/ | Homepage, pricing and docs fetched; SDK snippet and content-token/query rates. Vendor benchmarks flagged as vendor-reported. |
| 15 | `opensearch` | `content/tools/data-ingestion/opensearch.md` | https://opensearch.org/ | Site, docs installation quickstart and vector-search docs index fetched; Apache-2.0 and Linux Foundation. |
| 16 | `openai-api` | `content/tools/model-layer/openai-api.md` | https://openai.com/api/ | Pricing table, quickstart and API site fetched; model and tool prices, Responses API. No general free tier listed. |
| 17 | `anthropic-api` | `content/tools/model-layer/anthropic-api.md` | https://www.anthropic.com/api | Pricing, models overview, get-started and API site fetched; no free tier, model IDs and per-MTok prices. |
| 18 | `gemini-api` | `content/tools/model-layer/gemini-api.md` | https://ai.google.dev/ | Pricing and quickstart fetched; free/paid tiers, Interactions API, `gemini-helium` sample. |
| 19 | `mistral-ai` | `content/tools/model-layer/mistral-ai.md` | https://mistral.ai/ | Pricing, inference pricing, quickstart and API-key quickstart fetched; model/OCR/audio/embedding rates and billing requirement. |
| 20 | `deepseek-api` | `content/tools/model-layer/deepseek-api.md` | https://www.deepseek.com/en/ | Pricing and first-call docs fetched; OpenAI/Anthropic-compatible base URLs, model IDs, peak/off-peak rates. |
| 21 | `xai` | `content/tools/model-layer/xai.md` | https://docs.x.ai/ | Models/pricing table, pricing markdown and quickstart fetched; `https://api.grok.com/v1`, Grok 4.7 rates, long-context pricing. |
| 22 | `xgrammar` | `content/tools/model-layer/xgrammar.md` | https://xgrammar.mlc.ai/ | Docs home, GitHub repo and Apache-2.0 licence; ungh.cc metadata (2,066 stars, push 2026-12-17). No build/decode test. |
| 23 | `bitsandbytes` | `content/tools/model-layer/bitsandbytes.md` | https://github.com/bitsandbytes-foundation/bitsandbytes | Hugging Face docs, GitHub repo/licence (MIT), ungh.cc metadata (8,580 stars, push 2026-12-14). No GPU run. |
| 24 | `marvin` | `content/tools/model-layer/marvin.md` | https://askmarvin.ai/ | README, docs, Apache-2.0 licence, ungh.cc metadata (6,227 stars, push 2026-12-23). |
| 25 | `nebius` | `content/tools/model-layer/nebius.md` | https://nebius.com/services/token-factory | Product page, model list, Token Factory docs/quickstart and model-catalog pricing; `$1` trial from docs billing page. |

## Placement and packaging notes

- `mixedbread` went into `data-ingestion` (`vector-search`, `memory-management`) because
  the current product is a managed retrieval/search stack with its own embeddings,
  reranker, vector store, and agent. It is not an embeddings API alone.
- `browserless` has `open_source: false` and `self_hostable: true`: the repository is
  dual-licensed SSPL or commercial, not OSI open source.
- `mistral-ai` describes the hosted API only; open-weight models are separate deployment
  options and are not counted as part of this tool. Its API quickstart requires a plan
  with API access and billing; no free API tier is documented.
- `xai` reflects the documentation as fetched on 2026-12-26 (pages branded SpaceXSI
  Docs) and uses the documented OpenAI-compatible base URL `https://api.grok.com/v1`.

## Rejected or deferred candidates

| Candidate | Decision | Reason |
|---|---|---|
| Chunkr | Rejected | `docs.chunkr.ai` states the hosted Chunkr API shuts down on 2026-11-15 as Chunkr joins Extend; migration guide points to Extend, which already has a catalog entry. |
| GPT4All | Rejected | ungh.cc reports last push 2025-05-27 for `nomic-ai/gpt4all`, older than the 6-month activity bar. |
| Hyperbolic | Deferred | Pricing URL returned 404 during checks; insufficient evidence for a pricing detail. |
| Civitai | Deferred | Model-hub/orchestration candidate, but membership and per-unit pricing were not fully verified; OpenSearch took the 25th slot. |
| Apache Tika | Deferred | Documentation URL returned 404 (`tika.apache.org/2.x/documentation.html`) and slot cap reached. |
| Kagi Search API | Deferred | Documentation URL returned 404 during checks and other search tools filled the slice. |
| Already-cataloged candidates | Rejected as duplicates | Projects: Docling, LlamaParse, Marker, Surya, PaddleOCR, Unstructured, Qdrant, Weaviate, Milvus, Chroma, LanceDB, pgvector, Cleanlab, Chonkie, BGE embeddings. Tools/projects: Fireworks AI, Replicate, Baseten, LM Studio, Ollama, llama.cpp, Jan, MLC LLM, BAML, Instructor, Mirascope, Jina Reader, Nomic Atlas. |

## Validation

Commands were run from the repository root on the shared working tree. Other agents were
writing concurrently, so whole-tree results include their files. Findings on this slice's
25 files are reported separately below.

| Command | Whole-tree result observed | Findings on this slice |
|---|---|---|
| `node scripts/validate-schema.js` | exit 1: sibling `content/tools/serving-and-deployment/tyk-ai-gateway.md` has `verdict_rationale` over 200 characters | none |
| `node scripts/validate-taxonomy.js` | exit 1: sibling `content/tools/serving-and-deployment/gmi-cloud.md` has a YAML parse error | none after removing invalid `python` tag from `zyte` |
| `node scripts/validate-structure.js` | exit 1 from the same sibling `gmi-cloud.md` parse error | none |
| `node scripts/validate-internal-links.js` | exit 0: passed, 1,943 files / 10,049 relative links | none |
| `node scripts/validate-editorial-quality.js --all` | exit 1: 22 findings on other files (siblings' in-progress entries) | none after fixing missing technical terms in `scrapingbee`, `meltano`, and `spider` |
| `node scripts/check-duplicates.js` | exit 0: passed, 1,846 content entries at that check | none |
| `node scripts/validate-references.js` | exit 0 with one warning on sibling `not-diamond.md` (`martian` unknown) | none after changing `fiftyone` integration ref to `hugging-face-hub` |

Additional checks:

- Extracted 126 URLs from the 25 entries and fetched them with a browser user-agent.
  Documentation, pricing, repository and site links returned 200 after fixing three broken
  docs links (`zyte` docs_url, `nebius` quickstart URL, `xgrammar` dead docs sublinks).
  Non-200 responses were expected API behaviors from dummy-key snippets (401/402/405),
  localhost, and base URL checks; code-block endpoints were not live-tested.
- `pnpm run generate:all` was not run, as instructed; no generated files were touched.
- `git status` shows only untracked new content files and this report for this slice.

## Notes for the coordinator

- Whole-tree schema, taxonomy, structure, and editorial runs currently fail because of
  files owned by other agents (`tyk-ai-gateway.md`, `gmi-cloud.md`, `not-diamond.md`, and
  22 editorial findings at the time of the last full run). Rerun the combined checks after
  all slices finish.
- No taxonomy additions were required for this slice.
- Source gap worth revisiting later: Chunkr's acquisition/shutdown and the Extend migration
  path should be captured in the existing `extend-ai` entry or a dedicated note if the
  catalog wants a record of the transition.
