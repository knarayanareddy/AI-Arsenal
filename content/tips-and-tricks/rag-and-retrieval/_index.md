---
title: "RAG and Retrieval Tips & Tricks"
section: "tips-and-tricks/rag-and-retrieval"
auto_generated: false
---

# RAG and Retrieval Tips & Tricks

## What belongs here

Interventions for the retrieval pipeline itself — chunking strategy, chunk overlap, embedding model selection, reranking, hybrid search, query rewriting, metadata filtering, and chunk-level provenance metadata. Each tip changes one controllable parameter of an existing retrieval pipeline and can be measured against a recall or answer-quality eval set.

## What does NOT belong here

Choosing between naive RAG and agentic RAG, or designing a new retrieval architecture from scratch, is a disguised architecture decision and belongs in `build-examples/` or `architectures/`, not here. A tip about how retrieved context is formatted inside the prompt (delimiters, instruction placement) belongs in `prompting/` unless the failure mode is RAG-specific (e.g. prompt injection via retrieved documents), in which case it stays here.

## Quick-start: highest impact tips in this phase

- [Choose Chunk Size by Expected Answer Span Length, Not a Default](./choose-chunk-size-by-answer-span-length.md) — size chunks against measured answer-span length instead of a copied default
- [Add a Reranker Before Changing Your Chunking Strategy](./prefer-reranking-before-rechunking.md) — try a two-stage reranker before more expensive rechunking work
- [Use Parent-Child Chunking to Balance Precision and Context](./use-parent-child-chunking-for-long-documents.md) — decouple embedding precision from generation context via a parent/child mapping

## Tips in this phase

<!-- AUTO-GENERATED REGISTRY BELOW — do not edit -->

## Rag And Retrieval in This Phase

### Recently Added

- [Increase the Candidate Pool When Memory Retrieval Underfills the Budget](./increase-candidate-pool-when-memory-retrieval-underfills-the-budget.md)
- [Keep Edge Memory Writes LLM-Free and Resolve Dates With Rules](./keep-edge-memory-writes-llm-free.md)
- [Store Graph Triplets in a Separate Search Index](./store-graph-triplets-in-a-separate-search-index.md)
- [Add Recursive Summaries for Broad Questions](./add-recursive-summaries-for-broad-questions.md)
- [Apply Embedding Model Query and Passage Prefixes](./apply-embedding-model-query-and-passage-prefixes.md)
- [Drop HTML Boilerplate Before Chunking](./drop-html-boilerplate-before-chunking.md)
- [Filter Chunks by Validity Date at Query Time](./filter-chunks-by-validity-date-at-query-time.md)
- [Flag Low-Confidence OCR Pages Before Indexing](./flag-low-confidence-ocr-pages-before-indexing.md)
- [Merge Multi-Query Results With Reciprocal Rank Fusion](./merge-multi-query-results-with-reciprocal-rank-fusion.md)
- [Prepend LLM-Written Document Context to Chunks](./prepend-llm-written-document-context-to-chunks.md)

### Most Popular

_No star-tracked entries yet._

### Browse All

- [Add Hybrid Search for Exact-Match Terms](./add-hybrid-search-for-exact-terms.md) — 
- [Add Recursive Summaries for Broad Questions](./add-recursive-summaries-for-broad-questions.md) — 
- [Add a Reranker Only After First-Stage Recall Is Acceptable](./add-reranking-after-recall-is-acceptable.md) — 
- [Apply Embedding Model Query and Passage Prefixes](./apply-embedding-model-query-and-passage-prefixes.md) — 
- [Cache Embeddings Keyed by a Content Hash](./cache-embeddings-keyed-by-content-hash.md) — 
- [Choose Chunk Size by Expected Answer Span Length, Not a Default](./choose-chunk-size-by-answer-span-length.md) — 
- [Chunk by Document Structure So Clauses Keep Their Exceptions](./chunk-by-document-structure-so-clauses-keep-their-exceptions.md) — 
- [Chunk Code by Symbol Boundaries and Keep the Repository Path](./chunk-code-by-symbol-boundaries-and-repo-path.md) — 
- [Deduplicate Near-Duplicate Chunks Before Indexing](./deduplicate-near-duplicate-chunks-before-indexing.md) — 
- [Classify Multi-Hop Questions Before Relying on Single-Pass Retrieval](./detect-multi-hop-questions-explicitly.md) — 
- [Drop HTML Boilerplate Before Chunking](./drop-html-boilerplate-before-chunking.md) — 
- [Drop Low-Similarity Chunks With a Score Threshold](./drop-low-similarity-chunks-with-a-score-threshold.md) — 
- [Drop Stale Chunks and Re-Embed Changed Sources](./drop-stale-chunks-and-re-embed-changed-sources.md) — 
- [Compare Embedding Models Before Changing Your Chunking Strategy](./evaluate-embedding-models-before-rechunking.md) — 
- [Filter Chunks by Validity Date at Query Time](./filter-chunks-by-validity-date-at-query-time.md) — 
- [Flag Low-Confidence OCR Pages Before Indexing](./flag-low-confidence-ocr-pages-before-indexing.md) — 
- [Report Citation Precision and Coverage in RAG Evals](./include-citation-precision-and-coverage-in-rag-evals.md) — 
- [Increase the Candidate Pool When Memory Retrieval Underfills the Budget](./increase-candidate-pool-when-memory-retrieval-underfills-the-budget.md) — 
- [Instruct the Model to Answer Only From Retrieved Context, With a No-Answer Escape Hatch](./instruct-the-model-to-answer-only-from-retrieved-context.md) — 
- [Keep Edge Memory Writes LLM-Free and Resolve Dates With Rules](./keep-edge-memory-writes-llm-free.md) — 
- [Keep Instructions Outside Retrieved Context](./keep-instructions-outside-retrieved-context.md) — 
- [Store Source Page and Section Metadata With Every Chunk](./keep-source-page-and-section-metadata.md) — 
- [Keep Table Headers and Row Context Inside Every Table Chunk](./keep-table-headers-and-row-context-in-chunks.md) — 
- [Match the Vector Distance Metric to Your Embedding Model](./match-the-distance-metric-to-your-embedding-model.md) — 
- [Measure Retrieval Recall Before Blaming Answer Quality](./measure-retrieval-recall-before-answer-quality.md) — 
- [Merge Multi-Query Results With Reciprocal Rank Fusion](./merge-multi-query-results-with-reciprocal-rank-fusion.md) — 
- [Add a Reranker Before Changing Your Chunking Strategy](./prefer-reranking-before-rechunking.md) — 
- [Prepend the Document Title and Section Heading to Each Chunk](./prepend-document-title-and-section-to-each-chunk.md) — 
- [Prepend LLM-Written Document Context to Chunks](./prepend-llm-written-document-context-to-chunks.md) — 
- [Tune Chunk Overlap Only After Chunk Size Is Set](./rag-chunk-overlap-tuning.md) — 
- [Rank Chunks With Maximal Marginal Relevance for Diversity](./rank-chunks-with-maximal-marginal-relevance-for-diversity.md) — 
- [Return Structured Citations From Retrieved Chunks](./return-structured-citations-from-retrieved-chunks.md) — 
- [Start With Zero Chunk Overlap, Then Add It Where Needed](./start-with-zero-chunk-overlap.md) — 
- [Store ACL and Tenant Metadata on Every Chunk](./store-acl-and-tenant-metadata-on-every-chunk.md) — 
- [Store Graph Triplets in a Separate Search Index](./store-graph-triplets-in-a-separate-search-index.md) — 
- [Store Parser and Chunker Version With Every Chunk](./store-parser-version-with-every-chunk.md) — 
- [Test RAG Filters and Unanswerable Queries as Part of Eval](./test-rag-filters-and-unanswerable-queries-as-part-of-eval.md) — 
- [Treat Retrieved Text as Untrusted Input](./treat-retrieved-text-as-untrusted.md) — 
- [Use HyDE for Short Queries Without Relevance Labels](./use-hyde-for-short-queries-without-relevance-labels.md) — 
- [Use Late Chunking With Long-Context Embedding Models](./use-late-chunking-with-long-context-embedding-models.md) — 
- [Apply Metadata Filters Before Similarity Search](./use-metadata-filters-before-similarity-search.md) — 
- [Use Parent-Child Chunking to Balance Precision and Context](./use-parent-child-chunking-for-long-documents.md) — 
- [Rewrite Vague Queries Before Embedding Them](./use-query-rewriting-for-vague-questions.md) — 
- [Return Sentence Windows for Dense Manuals and Policy Docs](./use-sentence-windows-for-dense-manuals.md) — 
- [Validate Retrieval Quality Before Generating an Answer](./validate-retrieval-quality-before-generating-an-answer.md) — 
- [Version the Embedding Model With Every Index](./version-the-embedding-model-with-every-index.md) — 
