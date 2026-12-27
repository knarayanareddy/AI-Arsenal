# Slice 06 — projects 6 (data-and-retrieval)

Summary: 25 entries, 25 refreshed, 0 source-unreachable, 5 notable corrections. Every repo resolved live on GitHub and via ungh.cc on 2026-12-27. All entries got stars, `last_commit`, `last_reviewed: 2026-12-27`, `reviewed_by: ai-assisted`, a dated `enrichment_notes`, and updated body footers where present.

## Per-entry changes

| Entry | Changes |
|---|---|
| graphrag | Stars 37,019 → 37,520; last_commit → 2026-12-21; dates/notes. Docs and arXiv links resolve. |
| hf-tokenizers | Stars 11,453 → 11,454; last_commit → 2026-12-24; dates/notes. |
| huggingface-datasets | Stars 22,236 → 22,295; last_commit → 2026-12-23; footer updated. |
| huggingface-huggingface-hub | Stars 4,128 → 4,170; last_commit → 2026-12-23; footer updated. |
| illuin-tech-colpali | Stars 2,867 → 2,872; dead `docs.colpali.ai` replaced; Resources link fixed; notes/date/footer. See notable. |
| infiniflow-infinity | Stars 4,794 → 4,806; last_commit → 2026-12-25; footer updated. |
| ktx | Stars 1,653 → 1,665; last_commit → 2026-12-08; dates/notes. |
| lancedb | Stars 12,077 → 12,151; last_commit → 2026-12-27; dates/notes. |
| latex-ocr | Stars 16,652 → 16,654; last_commit stays 2025-01-18 (dormant); dates/notes. |
| leann | Stars 13,870 → 13,878; last_commit → 2026-12-26; dates/notes. |
| lightrag | Stars 41,135 → 41,334; last_commit → 2026-12-25; dates/notes. |
| liteparse | Stars 13,706 → 13,798; last_commit → 2026-12-26; dates/notes. |
| llamaparse | Stars 4,268 → 4,269; last_commit 2026-11-10 unchanged; archived status confirmed; deadline prose updated. See notable. |
| marker | Stars 41,244 → 41,357; last_commit → 2026-12-23; footer updated. |
| microsoft-diskann | Stars 1,985 → 1,986; last_commit → 2026-12-19; footer updated. |
| milvus | Stars 46,856 → 46,958; last_commit → 2026-12-27; dates/notes. |
| nmslib-hnswlib | Stars 5,379 → 5,384; last_commit 2026-09-15 unchanged; footer updated. |
| ocrmypdf | Stars 35,558 → 35,624; last_commit → 2026-12-27; `docs_url` upgraded to HTTPS. |
| onyx | Stars 33,764 → 33,945; last_commit → 2026-12-26; license split confirmed. |
| open-connector | Stars 6,382 → 6,460; last_commit → 2026-12-27; license terms clarified in notes. |
| opendataloader-project-opendataloader-pdf | Stars 30,448 → 30,805; last_commit → 2026-12-23; footer updated. |
| orama | Stars 10,635 → 10,639; last_commit 2026-10-18 unchanged; license corrected to Apache-2.0; Limitations text updated. |
| paddleocr | Stars 94,275 → 95,033; last_commit → 2026-12-03; body "91k stars" → "95k stars"; footer updated. |
| pgvector | Stars 24,013 → 24,127; last_commit → 2026-12-26; PostgreSQL license confirmed in LICENSE. |
| pinecone-vector-db | Stars 457 → 458; last_commit → 2026-12-18; dates/notes. |

## Notable corrections

- **colpali**: `https://docs.colpali.ai` no longer resolves (DNS failure). `docs_url` now points to `https://github.com/illuin-tech/colpali#readme`. The README notes that Sentence Transformers v6 provides first-class multi-vector support for ColPali-style models, with a migration guide from `colpali-engine`; the dead documentation link in Resources was replaced with the Sentence Transformers multi-vector guide.
- **llamaparse**: `run-llama/llama_cloud_services` is archived on GitHub. The entry already had `status: archived`; the body and `avoid_if` now state that the May 1, 2026 maintenance deadline is past and the repository is archived. Successor packages are unchanged.
- **orama**: `license` was `NOASSERTION` (GitHub metadata), but the repository `LICENSE.md` is Apache License 2.0. Field set to `Apache-2.0` and the Limitations sentence corrected.
- **open-connector**: `LICENSE.txt` is a modified Apache 2.0 with extra conditions; the `license` field stays `Apache-2.0` and the note names the modification.
- **latex-ocr**: repository remains public but dormant (last push 2025-01-18); `status: watching` and the maintenance caveat stand. **onyx**: license is a split MIT core plus `ee` directory, so `NOASSERTION` stays with a note.

## Sources unreachable

None for the primary repository. `docs.colpali.ai` was unreachable (DNS) and was replaced.
