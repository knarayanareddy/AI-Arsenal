# slice-11-projects-11

Summary: 25 entries, 25 refreshed, 0 source-unreachable, 8 notable corrections. All 25 repos and their docs URLs resolved live; all files parse via `readMarkdown`, carry `last_reviewed: 2026-12-27` and `reviewed_by: ai-assisted`, and have `enrichment_notes` under 400 characters.

All entries also received live `github_stars` and `last_commit` from ungh.cc plus the GitHub page, a dated `enrichment_notes` record, and footer/buzz-source date and figure updates where present.

| path | what changed |
|---|---|
| content/projects/frameworks/flyte.md | Metadata/date/notes refresh; description and Limitations updated for Flyte 2 GA with in-repo OSS backend; stale open-issue count removed; stars 7.8k |
| content/projects/frameworks/funasr.md | Metadata/date/notes refresh |
| content/projects/frameworks/google-brax.md | Metadata/date/notes refresh; footer and buzz source updated |
| content/projects/frameworks/google-flax.md | Metadata/date/notes refresh; footer and buzz source updated |
| content/projects/frameworks/google-research-scenic.md | Metadata/date/notes refresh; footer and buzz source updated |
| content/projects/frameworks/h2oai-h2o-3.md | Metadata/date/notes refresh; `docs_url` reset to https://github.com/h2oai/h2o-3 after the docs site failed the PR link check; `actively-maintained` removed (last push 2026-11-11); stale "no alternative catalogued" bullet corrected; footer and buzz source updated |
| content/projects/frameworks/haystack.md | Metadata/date/notes refresh |
| content/projects/frameworks/hf-diffusers.md | Metadata/date/notes refresh |
| content/projects/frameworks/huggingface-pytorch-image-models.md | Metadata/date/notes refresh; footer and buzz source updated |
| content/projects/frameworks/huggingface-transformers.md | Metadata/date/notes refresh; footer and buzz source updated |
| content/projects/frameworks/jax-ml-jax.md | Metadata/date/notes refresh; footer and buzz source updated |
| content/projects/frameworks/jina-serve.md | Metadata/date/notes refresh; status set to `archived` (repo is a public archive, last push 2025-03-24); description, Overview, avoid_if and Limitations updated |
| content/projects/frameworks/karpathy-micrograd.md | Metadata/date/notes refresh; footer and buzz source updated |
| content/projects/frameworks/kedro.md | Metadata/date/notes refresh |
| content/projects/frameworks/kestra-io-kestra.md | Metadata/date/notes refresh; footer and buzz source updated |
| content/projects/frameworks/kiln.md | Metadata/date/notes refresh; split licensing documented (MIT core/server libraries, Kiln AI Desktop EULA for the app) in Limitations, avoid_if and notes |
| content/projects/frameworks/kornia-kornia.md | Metadata/date/notes refresh; footer and buzz source updated |
| content/projects/frameworks/langchain.md | Metadata/date/notes refresh; body star counts updated to 151,000; unverified open-issue count replaced with a qualitative statement |
| content/projects/frameworks/langchain4j.md | Metadata/date/notes refresh |
| content/projects/frameworks/langgraph.md | Metadata/date/notes refresh |
| content/projects/frameworks/learn-claude-code.md | Metadata/date/notes refresh; `actively-maintained` replaced with `org-backed` (last push 2026-11-15) |
| content/projects/frameworks/lightagent.md | Metadata/date/notes refresh; `actively-maintained` replaced with `org-backed` (last push 2026-11-15) |
| content/projects/frameworks/lightgbm-org-lightgbm.md | Metadata/date/notes refresh; footer and buzz source updated |
| content/projects/frameworks/livekit-agents.md | Metadata/date/notes refresh; `docs_url` reset to the GitHub repository (https://github.com/livekit/agents); stale draft footer replaced |
| content/projects/frameworks/llamaindex.md | Metadata/date/notes refresh |

## Notable corrections

- **flyte**: README now states Flyte 2 is generally available and the open-source Kubernetes backend ships in the repo. The old "backend not released yet" limitation and description were corrected; unverified open-issue count removed.
- **jina-serve**: GitHub repo is archived by its owner (last push 2025-03-24). Status changed from `watching` to `archived` and the body now says so.
- **kiln**: license metadata is `NOASSERTION`; repo LICENSE.txt confirms split licensing (MIT for `/libs/core` and `/libs/server`, Kiln AI Desktop EULA for the desktop app). Entry now states this.
- **h2oai-h2o-3**: `docs_url` pointed at `http://h2o.ai`; reset to the GitHub repository (https://github.com/h2oai/h2o-3) after the docs site failed the PR link check. Removed `actively-maintained` (last push 2026-11-11). Fixed a Limitations bullet that claimed no alternative was catalogued when the frontmatter lists LightGBM, onnxruntime and vLLM.
- **langchain**: body quoted 148,000 stars and 677 open issues; updated stars to 151,000 and replaced the unverified issue count with a qualitative statement (GitHub API was rate-limited).
- **livekit-agents**: `docs_url` pointed at the repo README; changed to the GitHub repository (https://github.com/livekit/agents); the docs site URL failed the PR link check with a redirect. Replaced the stale `enrichment_status: draft` footer.
- **learn-claude-code** and **lightagent**: last push 2026-11-15, so `actively-maintained` (defined as commits in the last 30 days) was replaced with `org-backed`.
- **kedro / kiln**: GitHub page license parser reports NOASSERTION, but Kedro's LICENSE.md is Apache-2.0 (entry already correct, no change); Kiln's split license documented above.

## Sources unreachable

None. All 25 GitHub repos returned 200 and all non-null docs URLs returned 200. `karpathy-micrograd` has `docs_url: null` (upstream declares no homepage).
