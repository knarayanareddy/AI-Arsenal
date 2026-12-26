# Tips slice report — prompting + rag-and-retrieval

Date: 2026-12-26. Target: 25 new entries in `content/tips-and-tricks/prompting/` and
`content/tips-and-tricks/rag-and-retrieval/` only. Actual: **25** (13 prompting, 12
rag-and-retrieval). All entries used `added_date: 2026-12-26`, `last_reviewed: 2026-12-26`,
`added_by: repo-maintainer`, `enrichment_status: draft`.

All cited `source_url` pages were fetched on 2026-12-26 and returned HTTP 200. Entries
describe documentation or paper mechanisms; no live model, embedding, retrieval, or OCR
experiment was run for this slice. Where a paper or vendor reports a result, the entry
labels it as reported by that source.

## Entries written

| ID | Path | Primary source | Verification note |
|---|---|---|---|
| `put-stable-prompt-prefix-first-for-cache-hits` | `content/tips-and-tricks/prompting/put-stable-prompt-prefix-first-for-cache-hits.md` | https://platform.claude.com/docs/en/build-with-claude/prompt-caching | Docs: tools -> system -> messages prefix order, byte-exact invalidation, TTL. |
| `avoid-assistant-prefill-on-newer-claude-models` | `content/tips-and-tricks/prompting/avoid-assistant-prefill-on-newer-claude-models.md` | https://platform.claude.com/docs/en/build-with-claude/working-with-messages | Docs: prefill accepted on Claude 4.5 and earlier, 400 on Claude 4.6+. |
| `ask-the-model-to-critique-and-rewrite-your-prompt` | `content/tips-and-tricks/prompting/ask-the-model-to-critique-and-rewrite-your-prompt.md` | https://platform.claude.com/cookbook/misc-metaprompt | Cookbook: metaprompt draft template; page notes limits and single-turn scope. |
| `write-prompt-templates-that-do-not-crash-on-json-braces` | `content/tips-and-tricks/prompting/write-prompt-templates-that-do-not-crash-on-json-braces.md` | https://docs.python.org/3/library/string.html#format-string-syntax | Python docs: brace field syntax and doubled literal braces. |
| `set-strict-undefined-variables-in-prompt-templates` | `content/tips-and-tricks/prompting/set-strict-undefined-variables-in-prompt-templates.md` | https://jinja.palletsprojects.com/en/stable/api/#undefined-types | Jinja docs: default `Undefined` empty output vs `StrictUndefined` errors. |
| `split-long-tasks-into-chained-prompts-with-validation-gates` | `content/tips-and-tricks/prompting/split-long-tasks-into-chained-prompts-with-validation-gates.md` | https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices | Docs: prompt chaining, self-correction stages, inspecting intermediate outputs. |
| `require-an-explicit-abstention-branch-with-evidence` | `content/tips-and-tricks/prompting/require-an-explicit-abstention-branch-with-evidence.md` | https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations | Docs: allow uncertainty, restrict to supplied docs, citations and checks. |
| `use-three-to-five-diverse-few-shot-examples` | `content/tips-and-tricks/prompting/use-three-to-five-diverse-few-shot-examples.md` | https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices | Docs: 3-5 relevant, diverse examples in example tags. |
| `keep-real-role-messages-instead-of-flattening-the-transcript` | `content/tips-and-tricks/prompting/keep-real-role-messages-instead-of-flattening-the-transcript.md` | https://platform.claude.com/docs/en/build-with-claude/working-with-messages | Docs: typed messages and content blocks; system is a top-level field. |
| `ask-for-search-replace-blocks-for-code-edits` | `content/tips-and-tricks/prompting/ask-for-search-replace-blocks-for-code-edits.md` | https://aider.chat/docs/more/edit-formats.html | Aider docs: diff SEARCH/REPLACE blocks versus whole-file edits. |
| `do-not-request-step-by-step-reasoning-from-reasoning-models` | `content/tips-and-tricks/prompting/do-not-request-step-by-step-reasoning-from-reasoning-models.md` | https://developers.openai.com/api/docs/guides/reasoning-best-practices | OpenAI docs: avoid chain-of-thought prompts for reasoning models. |
| `keep-provider-reasoning-items-instead-of-pasting-visible-cot` | `content/tips-and-tricks/prompting/keep-provider-reasoning-items-instead-of-pasting-visible-cot.md` | https://developers.openai.com/api/docs/guides/reasoning | OpenAI docs: opaque reasoning items, same-model-family reuse, prefix edits drop them. |
| `wrap-prompt-data-in-xml-tags-after-escaping-markup` | `content/tips-and-tricks/prompting/wrap-prompt-data-in-xml-tags-after-escaping-markup.md` | https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/use-xml-tags | Docs: XML section tags; escaping is a markup-hygiene addition. |
| `use-hyde-for-short-queries-without-relevance-labels` | `content/tips-and-tricks/rag-and-retrieval/use-hyde-for-short-queries-without-relevance-labels.md` | https://arxiv.org/abs/2212.10496 | HyDE abstract and ACL record checked; paper warns generated text can contain false details. |
| `merge-multi-query-results-with-reciprocal-rank-fusion` | `content/tips-and-tricks/rag-and-retrieval/merge-multi-query-results-with-reciprocal-rank-fusion.md` | https://docs.langchain.com/oss/python/langchain/retrieval-optimization | Docs show RRF `1/(smoothing + rank)` with `smoothing=60`. |
| `prepend-llm-written-document-context-to-chunks` | `content/tips-and-tricks/rag-and-retrieval/prepend-llm-written-document-context-to-chunks.md` | https://www.anthropic.com/engineering/contextual-retrieval | Anthropic post checked; 49%/67% figures labeled vendor-reported. |
| `use-late-chunking-with-long-context-embedding-models` | `content/tips-and-tricks/rag-and-retrieval/use-late-chunking-with-long-context-embedding-models.md` | https://arxiv.org/abs/2409.04701 | Paper checked; Jina chunked-pooling function signature checked in repo. |
| `rank-chunks-with-maximal-marginal-relevance-for-diversity` | `content/tips-and-tricks/rag-and-retrieval/rank-chunks-with-maximal-marginal-relevance-for-diversity.md` | https://docs.langchain.com/oss/python/langchain/retrieval-optimization | Docs: `k`, `fetch_k=20`, `lambda_mult=0.5`; not all stores implement MMR. |
| `apply-embedding-model-query-and-passage-prefixes` | `content/tips-and-tricks/rag-and-retrieval/apply-embedding-model-query-and-passage-prefixes.md` | https://huggingface.co/intfloat/multilingual-e5-small | Model card: `query: ` and `passage: ` prefixes required, including non-English text. |
| `return-structured-citations-from-retrieved-chunks` | `content/tips-and-tricks/rag-and-retrieval/return-structured-citations-from-retrieved-chunks.md` | https://platform.claude.com/docs/en/build-with-claude/citations | Docs: document blocks, `citations.enabled`, cited text and location fields. |
| `validate-retrieval-quality-before-generating-an-answer` | `content/tips-and-tricks/rag-and-retrieval/validate-retrieval-quality-before-generating-an-answer.md` | https://arxiv.org/abs/2401.15884 | CRAG abstract checked: evaluator, Correct/Incorrect/Ambiguous actions, web fallback. Implementation is a simplified gate. |
| `filter-chunks-by-validity-date-at-query-time` | `content/tips-and-tricks/rag-and-retrieval/filter-chunks-by-validity-date-at-query-time.md` | null | Design pattern; no external source fetched; `verification_status: community-reported`. |
| `drop-html-boilerplate-before-chunking` | `content/tips-and-tricks/rag-and-retrieval/drop-html-boilerplate-before-chunking.md` | https://trafilatura.readthedocs.io/en/stable/extraction-overview.html | Docs: strips script/style/nav/footer; article tuning can under-extract product/listing pages. |
| `add-recursive-summaries-for-broad-questions` | `content/tips-and-tricks/rag-and-retrieval/add-recursive-summaries-for-broad-questions.md` | https://arxiv.org/abs/2401.18059 | RAPTOR abstract checked; 20% absolute QuALITY gain labeled as the paper's reported result. |
| `flag-low-confidence-ocr-pages-before-indexing` | `content/tips-and-tricks/rag-and-retrieval/flag-low-confidence-ocr-pages-before-indexing.md` | https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/concept/accuracy-confidence | Microsoft docs: confidence 0-1, read confidence separate from field confidence, review thresholds. |

## Rejected, deferred, or merged candidates

- **Duplicate of existing tips (not added):** prompt caching prefix stability was kept as one
  tip; XML delimiters in RAG prompts (`use-delimiters-around-retrieved-context`), JSON schema
  output (`use-json-schema-for-outputs`), versioning prompts (`version-system-prompts-like-code`),
  metadata filters (`use-metadata-filters-before-similarity-search`), hybrid search
  (`add-hybrid-search-for-exact-terms`), parent-child chunking
  (`use-parent-child-chunking-for-long-documents`), and sentence windows
  (`use-sentence-windows-for-dense-manuals`) already cover those topics.
- **Deferred (close to an existing tip or lower signal):** retrieval-result caching keyed by
  index version (no source fetched); Unicode NFKC normalization before embedding; title-aware
  truncation at the embedding limit (close to `prepend-document-title-and-section-to-each-chunk`);
  separate query-decomposition tip (close to `detect-multi-hop-questions-explicitly`);
  separate prompt-prefix cache breakpoint placement (combined into the caching tip);
  separate "quote first" prompting tip (already exists as
  `ask-for-quotes-before-answers-in-rag-prompts`).
- **No candidate was admitted from a dead URL.** All cited source pages returned HTTP 200 on
  2026-12-26. The temporal-validity tip has no source URL and is labeled community-reported.

## Validation run

Run from `/workspace/chats/3fdd487fb7c4365b2f483222/AI-Arsenal` on the shared
`content-expansion-2026-12-26` tree after all 25 files were written and fixes applied:

- `node scripts/validate-schema.js` — **exit 0**; passed for 2,052 content entries. No findings on this slice.
- `node scripts/validate-taxonomy.js` — **exit 0**; passed for 2,052 entries. No findings on this slice.
- `node scripts/validate-structure.js` — **exit 0**; passed for 2,052 entries. No findings on this slice.
- `node scripts/validate-internal-links.js` — **exit 0**; checked 2,148 files and 10,049 relative links.
- `node scripts/validate-editorial-quality.js --all` — **exit 0**; 454 baseline findings, no new findings.
- `node scripts/check-duplicates.js` — **exit 0**; checked 2,052 content entries.

Fixed before the final pass: one gotcha containing the word "None" tripped the Rule T-4
"none" check; two `related_tips` references pointed at nonexistent IDs; one nested code
fence in the SEARCH/REPLACE tip was flattened. Body word counts for all 25 entries are
under the 400-word ceiling.

## Notes for the coordinator

- All entries are `draft`; none have been promoted or reviewed by a human.
- Total per-folder counts after this slice: 41 prompting tips and 43 rag-and-retrieval tips
  before generated index files are refreshed.
- No generated files, schemas, scripts, tests, or other verticals were touched. Other agents'
  files were present in the shared validators; all six validators exit 0 at the time of the
  final run.
