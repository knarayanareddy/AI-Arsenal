---
id: swe-bench-multimodal
title: "SWE-bench Multimodal"
entry_type: benchmark
category: code
modality: [text, code, vision]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Issue resolution in visual JavaScript and TypeScript repositories, where the problem statement or tests include screenshots, recordings, diagrams, or rendered UI output."
metrics:
  - name: "resolved rate"
    direction: higher
    notes: "Share of visual issue instances whose tests pass after the agent's patch"
protocol:
  dataset: "SWE-bench Multimodal: issue-PR pairs from JavaScript/TypeScript repositories with visual assets; Multimodal v2 retains 480 tasks after removing flaky or ungradeable items, down from 517 in the original release"
  dataset_url: "https://huggingface.co/datasets/SWE-bench/SWE-bench_Multimodal"
  evaluation_setup: "Give the agent a repository snapshot and an issue that includes visual content; the agent writes a patch and the harness runs the task tests. Use the official v2 split for current reproducibility."
  version: "Multimodal v2 (September 1, 2026), 480 test tasks; original release had 517 test tasks"
leaderboards:
  - name: "SWE-bench Multimodal leaderboard"
    url: "https://www.swebench.com/multimodal.html"
    last_checked: '2026-12-25'
known_issues:
  - "The benchmark covers JavaScript and TypeScript visual applications, not Python or backend systems; results do not generalize to all software work"
  - "Screenshots, recordings, and UI assets are hard for text-only agents and require multimodal handling or OCR tooling"
  - "Flaky or ungradeable tests required a v2 cleanup; older scores may not be directly comparable"
  - "Harness differences, image downscaling, and how images are described to the model can change results"
recommended_usage:
  - "Use SWE-bench Multimodal to test coding agents that work on frontend, UI, or other visually specified issues"
  - "Report the v2 split, resolved rate, harness, and image-handling policy"
  - "Pair with SWE-bench or SWE-bench Pro to see whether visual issues expose a separate weakness"
last_reviewed: '2026-12-25'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [swe-bench, swe-bench-pro, swe-bench-multilingual, blink]
enrichment_status: reviewed
enrichment_notes: "Verified against swebench.com/multimodal.html, the SWE-bench Multimodal Hugging Face dataset, and arXiv:2410.03859 on 2026-12-25. No hands-on run; v2 count comes from the SWE-bench Multimodal page.\n\nPromoted draft→reviewed on 2026-12-25 by scripts/promote-drafts.js (review record complete, third-party signal present, coupling rules passed). Batch report: docs/reports/draft-promotion-2026-12-25.md"
tags: [evaluation, code-gen, multimodal, agents, benchmark]
---

## Overview

SWE-bench Multimodal adapts the SWE-bench issue-resolution task to repositories where the bug or feature is described with images. Issues come from JavaScript and TypeScript projects and include screenshots, screen recordings, diagrams, or renders of incorrect output.

The benchmark tests a different skill from text-only code repair: the agent must extract the requirement from visual evidence, locate the relevant UI code, and produce a patch that passes tests. The September 1, 2026 v2 release cleaned the set to 480 reproducible test tasks, down from 517 in the original release.

## What it Measures (and what it doesn’t)

Measures visual issue interpretation, cross-file code editing in JS/TS, and test-verified patch generation when the specification contains images.

Does not measure Python or systems programming, open-ended design quality, or production UI polish. It also does not control for whether an agent reads the image directly or relies on an OCR/description tool.

## Dataset & Protocol

- **Dataset:** visual issue-PR pairs from JavaScript/TypeScript repositories, with at least one image asset per instance; v2 has 480 tasks.
- **Dataset URL:** https://huggingface.co/datasets/SWE-bench/SWE-bench_Multimodal
- **Evaluation setup:** provide the repository and issue to the agent, collect a patch, apply it, and run the task tests. Use the v2 split and official harness for comparable results.
- **Version:** Multimodal v2 (September 1, 2026); 480 test tasks, down from 517.

## Metrics

- **resolved rate:** share of instances whose tests pass after the patch.
- **per-repository breakdown:** useful because the visual frontend tasks vary by framework and tooling.

## How to Run

Use the SWE-bench repository harness with the multimodal dataset and the image-aware agent loop. Remember that an agent needs a way to inspect images, not only text.

```bash
git clone https://github.com/SWE-bench/SWE-bench
cd SWE-bench
# Follow the multimodal evaluation instructions and load SWE-bench_Multimodal.
```

## Known Issues, Leakage & Gaming Risks

- The visual assets are public, so multimodal models may have seen some issues or renders during training.
- Image resizing or missing image context can make a task unsolvable; record how the harness presents images.
- The set is limited to JavaScript/TypeScript web projects, which skews toward frontend and visualization work.
- Some original tests were flaky or ungradeable; v2 removed those, so compare v2 scores with v2 scores.

## How to Interpret Scores

Compare only v2 resolved rates under the same image-handling policy. A model with strong text-only SWE-bench scores but weak multimodal scores may lack visual grounding or image-tool use. Inspect failures to see whether the agent missed the visual requirement or could not edit the right files.

## Recommended Usage

Use SWE-bench Multimodal for frontend and UI coding agents, and include it in a suite with text-only SWE-bench so visual failure modes are visible. Pair it with BLINK or ScreenSpot-Pro when the issue is GUI perception rather than code repair.

## Related Benchmarks

- [SWE-bench](./swe-bench.md) — original repository issue resolution
- [SWE-bench Pro](./swe-bench-pro.md) — harder repository-scale tasks
- [SWE-bench Multilingual](./swe-bench-multilingual.md) — cross-language repository tasks
- [BLINK](../multimodal/blink.md) — visual perception tasks

## Relation to the Arsenal

SWE-bench Multimodal is the visual code-repair benchmark in the catalog. It links code-generation projects with multimodal models, screenshot tools, and tips about feeding images to coding agents.

## Resources

- [SWE-bench Multimodal leaderboard and page](https://www.swebench.com/multimodal.html)
- [Dataset (Hugging Face)](https://huggingface.co/datasets/SWE-bench/SWE-bench_Multimodal)
- [SWE-bench repository](https://github.com/SWE-bench/SWE-bench)
- [Paper](https://arxiv.org/abs/2410.03859)
