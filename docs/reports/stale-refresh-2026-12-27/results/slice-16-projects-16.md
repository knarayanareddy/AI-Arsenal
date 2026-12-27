# Slice 16 — projects-16 (training-and-alignment)

Refreshed 2026-12-27. 23 entries total: 23 refreshed, 0 source-unreachable, 5 notable corrections.

All 23 repos were verified live via `ungh.cc` and the GitHub pages; all 23 now carry `last_reviewed: "2026-12-27"`, `reviewed_by: ai-assisted`, updated `github_stars`/`last_commit`, and a dated `enrichment_notes` record (source-based checks, no hands-on runs). Docs URLs and every HTTP link in the 23 files were checked; 57 of 58 unique URLs returned 200 (the one 404 is listed below).

## Per-entry changes

| Path | What changed |
|---|---|
| `content/projects/training-and-alignment/colossalai.md` | Stars 41,427→41,426; last commit 2026-12-12→2026-12-26; notes, buzz source, dates refreshed. |
| `content/projects/training-and-alignment/gpt-neox.md` | Stars 7,472→7,484; last commit verified 2026-12-12; notes and dates refreshed. |
| `content/projects/training-and-alignment/h2o-llmstudio.md` | Last commit 2026-12-12→2026-12-25; stars verified 5,199; notes and dates refreshed. |
| `content/projects/training-and-alignment/hiyouga-llamafactory.md` | Stars 76,528→76,723; last commit 2026-12-11→2026-12-25; notes, buzz source and footer star counts refreshed. |
| `content/projects/training-and-alignment/huggingface-lerobot.md` | Stars 29,418→29,692; last commit 2026-12-12→2026-12-25; notes, buzz source and footer refreshed. |
| `content/projects/training-and-alignment/jingyaogong-minimind.md` | Stars 76,708→77,907; last commit 2026-11-26→2026-12-17; notes, buzz source and footer refreshed. |
| `content/projects/training-and-alignment/karpathy-nanochat.md` | Stars 61,281→61,586; removed `actively-maintained` (last push 2026-09-07); notes, buzz source and footer refreshed. |
| `content/projects/training-and-alignment/litgpt.md` | Stars 13,787→13,803; last commit verified 2026-12-09; notes, buzz source and footer refreshed; README model list re-checked (limitation still accurate); replaced stale "317 open issues" with a qualitative backlog statement. |
| `content/projects/training-and-alignment/lora-diffusion.md` | Stars 7,556→7,553; confirmed still dormant and deprecated; notes and dates refreshed. |
| `content/projects/training-and-alignment/maestro.md` | Stars 2,697→2,696; last commit 2026-11-23→2026-12-21; notes and dates refreshed; docs and PyPI resolved. |
| `content/projects/training-and-alignment/ms-swift.md` | Stars 16,305→16,371; last commit 2026-12-12→2026-12-26; notes, buzz source and footer refreshed. |
| `content/projects/training-and-alignment/nanogpt.md` | Stars 65,538→65,954; notes and dates refreshed (still frozen since 2025-11-12); replaced stale "353 open issues" with a qualitative backlog statement. |
| `content/projects/training-and-alignment/nvidia-nemo-speech.md` | Stars 18,832→18,867; last commit 2026-12-12→2026-12-24; notes, buzz source and footer refreshed. |
| `content/projects/training-and-alignment/open-r1.md` | Stars 26,496→26,498; last commit verified 2026-10-26; notes, buzz source and dates refreshed. |
| `content/projects/training-and-alignment/openrlhf.md` | Stars 10,219→10,241; last commit 2026-11-27→2026-12-17; notes, buzz source and footer refreshed. |
| `content/projects/training-and-alignment/optuna-optuna.md` | Stars 15,171→15,292; last commit verified 2026-12-11; notes, buzz source and footer refreshed. |
| `content/projects/training-and-alignment/oumi.md` | Stars 9,443→9,456; last commit 2026-12-12→2026-12-24; notes and dates refreshed. |
| `content/projects/training-and-alignment/qwen-vl-series-finetune.md` | Stars 1,986→1,987; removed `actively-maintained` (last push 2026-09-09), set `community-driven`; notes and dates refreshed. |
| `content/projects/training-and-alignment/s3prl-s3prl.md` | Stars verified 2,573; last commit 2026-03-12; notes, buzz source and footer refreshed. |
| `content/projects/training-and-alignment/torchtitan.md` | Stars 6,082→6,131; last commit 2026-12-12→2026-12-27; overview star figure, notes, buzz source and footer refreshed (removed stale "draft" footer); fixed dead Extension documentation link. |
| `content/projects/training-and-alignment/transformerlab.md` | Status `active`→`archived`; archived notice added to overview and description; health signal `actively-maintained` removed; docs URL pointed at archived repo README; stars 5,204→5,195; last commit 2026-11-05→2026-12-13; notes refreshed. |
| `content/projects/training-and-alignment/verl.md` | Stars 24,543→24,668; last commit 2026-12-12→2026-12-26; notes and dates refreshed; replaced stale "1,394 open issues" with a qualitative backlog statement. |
| `content/projects/training-and-alignment/vlm-r1.md` | Stars 6,046→6,041; removed `actively-maintained` (last push 2026-07-07); notes and dates refreshed. |

## Notable corrections

- `transformerlab`: upstream repo `transformerlab/transformerlab-app` is a public archive since 2026-12-13 and is marked "no longer maintained"; `lab.cloud/docs/` now documents "Transformer Lab Primus", a different product. Entry marked `archived`, dead/redirected docs link replaced, notice added to the body.
- `torchtitan`: Resources link `docs/extension.md` returned 404; replaced with the current model-extension docs at `torchtitan/models/README.md`. Footer claiming `enrichment_status: draft` was stale (frontmatter is `reviewed`) and was corrected.
- `karpathy-nanochat`, `qwen-vl-series-finetune`, `vlm-r1`: `actively-maintained` was not supported by last-push dates older than 30 days; replaced with accurate signals.
- Several entries carried old star counts, last-commit dates, and old "open issues" counts inside prose and footers; refreshed from the live GitHub data or made qualitative where the count could not be re-verified (GitHub API was rate-limited during the run).
- All repo metadata came from `ungh.cc` plus the GitHub HTML pages; `github_stars_last_30d` and `trending_score` were left unchanged because the star-refresh script owns those delta fields.

## Sources unreachable

- None at the repo/docs level. The unauthenticated GitHub REST API was rate-limited (HTTP 403) from this shared IP, so open-issue counts could not be re-verified; `ungh.cc` and GitHub HTML pages were used instead.
- `https://github.com/pytorch/torchtitan/blob/main/docs/extension.md` returned 404 and was replaced (see above).
