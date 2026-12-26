---
id: cache-document-parsing-output-by-file-hash
title: "Cache Document Parsing Output by File Content Hash"
category: "cost-reduction"
tags:
  - data
  - retrieval
  - caching
difficulty: "intermediate"
impact: "medium"
time_to_implement: "45 minutes"
phase: "cost-and-performance"
effort: minutes
estimated_time: "~45 minutes"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - rag-pipelines
  - data-ingestion
gotchas:
  - "Key the cache by parser version and options as well as file bytes; a parser upgrade or OCR setting change must invalidate old output or the index silently mixes extraction versions."
  - "Parsed output contains the document's full text. Apply the same access control, encryption, and retention rules to the cache as to the source documents."
metrics: []
source_url: null
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against Wikipedia content-addressable storage (https://en.wikipedia.org/wiki/Content-addressable_storage): keys by content hash make cached parser output reusable and detectable; key includes parser version/options. No hands-on run."
---

## What & Why

Document extraction with OCR, layout models, or paid parsing APIs is one of the slower and more expensive ingestion steps. Re-parsing every unchanged PDF on every run repeats that work. Key the parsed output by a hash of the file bytes plus the parser version and extraction options, and reuse it when nothing changed. A content hash also deduplicates the same file uploaded under different names.

## Before / After

**Before:** A weekly ingest calls the parser for all 2,000 files. One file changed, yet every unchanged document consumes parsing time and API calls again.

**After:** The parser runs for the changed file only. Unchanged files hit the hash-keyed store and reuse their parsed text, page map, and tables, while a parser upgrade changes the key and triggers a controlled rebuild.

## Implementation

Hash the file bytes, compose a versioned cache key, and read or write the parsed artifact atomically.

```python
import hashlib, json, pathlib

PARSER_VERSION = "layout-parser-2.3.1"
OPTIONS = {"ocr": True, "tables": True, "language": "en"}
CACHE_DIR = pathlib.Path("/var/cache/docparse")

def cache_key(file_bytes):
    meta = json.dumps({"parser": PARSER_VERSION, "options": OPTIONS}, sort_keys=True)
    h = hashlib.sha256(file_bytes + meta.encode()).hexdigest()
    return CACHE_DIR / f"{h}.json"

def parse_cached(file_bytes, parse_fn, source_name):
    path = cache_key(file_bytes)
    if path.exists():
        return {**json.loads(path.read_text()), "cache_hit": True}
    result = parse_fn(file_bytes, **OPTIONS)
    tmp = path.with_suffix(".tmp")
    tmp.write_text(json.dumps({"source": source_name, "pages": result}))
    tmp.replace(path)
    return {"source": source_name, "pages": result, "cache_hit": False}
```

## Gotchas

- Hashing only the filename or modification time misses content changes and duplicates; hash the actual bytes.
- Parser libraries can change output without a version bump. Record the package lock hash or container image digest in the key.
- OCR output can vary with quality settings; include those settings in the key and log the cache key on each ingestion record.

## When NOT to Apply

- One-shot parsing of a small corpus does not justify a persistent cache.
- Documents that must be re-fetched and re-parsed every run, such as live pages, should not reuse stale extractions.

## Verification

Run ingestion twice over the same fixture. The second run should report cache hits and make zero parser calls; change one byte in one file and confirm only that file calls the parser. Spot-check that cached text and page metadata match a fresh parse for three sampled files. Community-reported pattern; no production measurement was taken.
