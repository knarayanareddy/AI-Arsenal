# Slice 14 — projects-14 (inference-engines)

Summary: 25 entries, 25 refreshed, 0 source-unreachable, 6 notable corrections.

Method: live-checked every repo with `ungh.cc` plus the GitHub page (redirects, archive flag, license), checked each `docs_url` with HTTP status (all 200), and updated metadata, notes, footers, and stale prose where the live source supported it.

| Entry | Change |
|---|---|
| `content/projects/inference-engines/airllm.md` | Metadata + date/notes only (44,630 stars, pushed 2026-12-25) |
| `content/projects/inference-engines/apache-tvm.md` | Metadata + footer/buzz star figures updated to 13,995 / 2026-12-22 |
| `content/projects/inference-engines/candle.md` | Metadata + buzz description updated (21,605 stars) |
| `content/projects/inference-engines/cjpais-handy.md` | Metadata + footer/buzz star figures updated to 43,992 / 2026-12-22 |
| `content/projects/inference-engines/dao-ailab-flash-attention.md` | Metadata + footer/buzz star figures updated to 25,477 / 2026-12-23 |
| `content/projects/inference-engines/exllamav2.md` | Archive wording corrected (see below); metadata + notes updated |
| `content/projects/inference-engines/exo.md` | Metadata + buzz description updated (48,975 stars) |
| `content/projects/inference-engines/faster-whisper.md` | Metadata + cadence bullet corrected to 2026-12-21; buzz updated |
| `content/projects/inference-engines/fastvideo.md` | Metadata + notes/date; block-scalar promotion paragraph removed with old notes |
| `content/projects/inference-engines/flashinfer-ai-flashinfer.md` | Metadata + footer/buzz updated to 7,183 / 2026-12-26 |
| `content/projects/inference-engines/ggml-org-ggml.md` | Metadata + footer/buzz updated to 16,453 / 2026-12-24 |
| `content/projects/inference-engines/gllm.md` | Metadata + date/notes only (76 stars, pushed 2026-12-24) |
| `content/projects/inference-engines/google-ai-edge-mediapipe.md` | Metadata + footer/buzz updated to 38,357 / 2026-12-25 |
| `content/projects/inference-engines/google-deepmind-alphafold3.md` | Metadata + footer/buzz updated to 8,921 / 2026-12-21 |
| `content/projects/inference-engines/gptcache.md` | Metadata + date/notes only (8,244 stars, pushed 2026-12-18) |
| `content/projects/inference-engines/hf-optimum.md` | Metadata + notes/date; block-scalar promotion paragraph removed with old notes |
| `content/projects/inference-engines/huggingface-transformers-js.md` | Metadata + footer/buzz updated to 16,534 / 2026-12-23 |
| `content/projects/inference-engines/ktransformers.md` | Metadata + buzz description updated (19,824 stars) |
| `content/projects/inference-engines/lightllm.md` | Metadata + date/notes only (4,397 stars, pushed 2026-12-26) |
| `content/projects/inference-engines/litserve.md` | Metadata + buzz description updated (4,039 stars) |
| `content/projects/inference-engines/llama-cpp.md` | Metadata + prose fixed (see below); buzz/notes updated |
| `content/projects/inference-engines/llamafile.md` | Metadata + license confirmed from LICENSE; issue bullet softened; buzz updated |
| `content/projects/inference-engines/lm-sys-fastchat.md` | Metadata + footer/buzz updated to 39,551 (pushed 2026-05-01) |
| `content/projects/inference-engines/localai.md` | Metadata + buzz description updated (51,156 stars) |
| `content/projects/inference-engines/mindee-doctr.md` | Metadata + footer/buzz updated to 6,481 / 2026-12-23 |

## Notable corrections

- **exllamav2**: the README still says "This project is archived for now" and points to ExLlamaV3, but the GitHub page reports `isArchived:false` (checked 2026-12-27) with last push 2026-03-04. Notes, footer, `avoid_if`, and both Limitations bullets now say upstream declares it archived for now without claiming GitHub flags it as archived. `status: archived` kept.
- **llama-cpp**: star prose changed from 132,000 to 140,000 (140,827 live); "Two thousand five hundred open issues" changed to "Thousands of open issues" because the live issue count could not be verified (API rate-limited).
- **faster-whisper**: stale "last push 2025-11" cadence bullet updated to 2026-12-21.
- **llamafile**: GitHub reports `NOASSERTION`, but the LICENSE file is Apache 2.0 ("The Apache 2.0 License", Mozilla Foundation), so `license: Apache-2.0` stays. "Six-hundred-plus open issues" softened to "Hundreds of open issues".
- **fastvideo / hf-optimum**: old `enrichment_notes` block scalars also held a 2026-12-13 promotion paragraph; new notes replace the block and the stray paragraph is removed so the YAML parses.
- **lm-sys-fastchat**: still dormant (last push 2026-05-01); notes record this and `health_signals` stays `community-driven`.

## Sources unreachable

None. All 25 repos and all 22 unique `docs_url` targets returned HTTP 200. GitHub REST API was rate-limited from the shared IP, so archive status was read from the GitHub page's embedded `isArchived` flag and license/license file checks instead.
