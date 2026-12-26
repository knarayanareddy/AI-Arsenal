---
id: vbench
title: "VBench"
entry_type: benchmark
category: multimodal
modality: [vision, text, multimodal]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Video generation quality and semantic alignment across 16 hierarchical dimensions, using dimension-specific prompts, automatic metrics, and human preference annotations."
metrics:
  - name: "dimension score"
    direction: higher
    notes: "Per-dimension score across 16 quality and semantic dimensions"
  - name: "quality score"
    direction: higher
    notes: "Aggregate of visual quality dimensions such as subject consistency, motion smoothness, and aesthetic quality"
  - name: "semantic score"
    direction: higher
    notes: "Aggregate of prompt-alignment dimensions such as object class, spatial relationship, color, and count"
protocol:
  dataset: "VBench prompt suite and generated-video evaluation sets across 16 dimensions; human preference annotations are included for alignment validation"
  dataset_url: "https://github.com/Vchitect/VBench"
  evaluation_setup: "Generate videos for the VBench prompts (or submit sampled videos), then run the official per-dimension evaluation scripts. Report the 16 dimension scores, the quality and semantic aggregates, and the total score. For leaderboard comparison, follow the submission route that states who sampled and evaluated the videos."
  version: "VBench (CVPR 2024); VBench-2.0 is a separate release with its own 18-dimension protocol"
leaderboards:
  - name: "VBench leaderboard (Hugging Face Space)"
    url: "https://huggingface.co/spaces/Vchitect/VBench_Leaderboard"
    last_checked: "2026-12-26"
  - name: "VBench paper (CVPR 2024)"
    url: "https://arxiv.org/abs/2311.17982"
    last_checked: "2026-12-26"
known_issues:
  - "VBench and VBench-2.0 use different dimension sets and protocols; do not combine their scores or treat the leaderboards as one ranking."
  - "Leaderboard entries disclose who sampled and evaluated the videos. Self-sampled, self-evaluated, and team-evaluated results are not identical evidence."
  - "Automatic dimension metrics are proxies: subject consistency, motion smoothness, and aesthetic scores can disagree with human judgment on specific models or styles."
  - "The prompt suite is curated and dimension-specific, not a sample of real user requests. A model can score well on the suite and still fail on domain-specific prompts."
recommended_usage:
  - "Use VBench when comparing text-to-video or image-to-video generators on controllable quality dimensions."
  - "Report all 16 dimension scores plus the quality and semantic aggregates; inspect the dimensions that matter to your product."
  - "State the VBench version, the sampling procedure, and who ran the evaluation."
  - "Validate the shortlisted models on a small private prompt set from your own domain before deployment."
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [video-mme, video-mmmu, longvideobench, liveav-bench]
enrichment_status: reviewed
enrichment_notes: "Verified 2026-12-26 against the VBench GitHub README, Hugging Face leaderboard Space and sampled-video dataset, CVPR 2024 paper, arXiv:2311.17982, and PyPI package page. Checked code, dataset, and leaderboard URLs; no hands-on run. Independent: Benchmark Almanac profile (https://www.benchmarkalmanac.com/benchmarks/vbench)."
tags: [evaluation, multimodal, vision, benchmark]
---

## Overview

VBench is a benchmark suite for video generative models, published at CVPR 2024 as a Highlight paper. It decomposes "video generation quality" into 16 hierarchical dimensions, each with its own prompts and evaluation method. The dimensions cover visual quality and semantic alignment, including subject consistency, motion smoothness, temporal flickering, spatial relationship, object class, color, and count.

VBench also publishes human preference annotations to check how well each automatic metric aligns with human perception. The suite includes generated videos, prompts, and evaluation scripts, and its leaderboard supports text-to-video, image-to-video, and long-video settings. The team later released VBench-2.0 with a separate 18-dimension protocol.

## What it Measures (and what it doesn’t)

Measures: the quality and prompt alignment of generated videos along specific, separable dimensions; temporal consistency and motion; visual fidelity; and semantic adherence to the prompt's objects, attributes, relationships, and counts.

Does not measure: narrative coherence over long durations, audio quality, generation latency, or cost per second of video. It also does not measure safety or copyright compliance, and the automatic scores are proxies rather than a complete model of viewer preference.

## Dataset & Protocol

- **Dataset:** VBench prompt suite, sampled videos, evaluation results, and human preference annotations across 16 dimensions.
- **Dataset URL:** https://github.com/Vchitect/VBench
- **Evaluation setup:** generate videos for the benchmark prompts or supply sampled videos, then run the official per-dimension evaluators. Report dimension scores, quality and semantic aggregates, and the total score; disclose who sampled and evaluated the videos.
- **Version:** VBench (CVPR 2024). VBench-2.0 is a later, separate suite; do not mix scores across versions.

## Metrics

- **dimension score:** higher is better; each of the 16 dimensions has its own scoring method and scale.
- **quality score:** higher is better; aggregate of visual quality dimensions such as subject consistency, motion smoothness, and aesthetic quality.
- **semantic score:** higher is better; aggregate of prompt-following dimensions such as object class, spatial relationship, color, and count.
- **total score:** higher is better; the overall VBench summary that combines the quality and semantic sides.

## How to Run

The official Python package exposes the evaluation scripts. Install it and follow the repository README to sample videos and run the dimension evaluators.

```bash
pip install vbench
git clone https://github.com/Vchitect/VBench
cd VBench
# Follow the README to prepare prompts and run the dimension evaluation scripts.
```

## Known Issues, Leakage & Gaming Risks

- **Version drift:** VBench and VBench-2.0 have different dimensions and leaderboards. Always state which suite and version a score belongs to.
- **Sampling and evaluation provenance:** the leaderboard records whether the VBench team or the submitting team sampled and evaluated the videos. Self-reported results with self-sampling are weaker evidence than a standardized evaluation.
- **Proxy metrics:** automatic dimensions such as subject consistency or aesthetic quality correlate with human preference on average but can misrank individual models. Check the human-alignment evidence and your own samples.
- **Prompt distribution:** the suite is curated to cover dimensions, not to represent production traffic. Test on prompts from your own users before committing to a generator.

## How to Interpret Scores

- Compare the 16 dimension scores, not just the total. A model can lead on quality while losing on prompt adherence, or vice versa.
- Confirm the VBench version and leaderboard tab (text-to-video, image-to-video, long video) before comparing numbers.
- Treat small differences as noise unless they appear across dimensions and in human or pairwise evaluations.
- Check the human preference annotations for the dimensions that matter to your product and inspect generated samples directly.

## Recommended Usage

- Use VBench as a multi-dimensional screen when selecting a video generation model.
- Report dimension scores, quality and semantic aggregates, version, and sampling provenance.
- Validate finalists on a private prompt set and with human review of motion and prompt adherence.
- Pair with [Video-MME](./video-mme.md) or [LongVideoBench](./longvideobench.md) when evaluating models that also understand video, not only generate it.

## Related Benchmarks

- [Video-MME](./video-mme.md) — video understanding evaluation for multimodal models
- [Video-MMMU](./video-mmmu.md) — expert-level video reasoning and knowledge
- [LongVideoBench](./longvideobench.md) — long-video understanding and retrieval
- [LiveAV-Bench](./liveav-bench.md) — live audio-visual understanding benchmark

## Relation to the Arsenal

VBench is the video-generation benchmark in the multimodal set. It fills the generation side beside video-understanding benchmarks such as Video-MME. Use it when selecting a video generator, and use the quality-versus-semantics breakdown to decide whether a model needs better visual fidelity or stronger prompt following.

## Resources

- [VBench leaderboard on Hugging Face Spaces](https://huggingface.co/spaces/Vchitect/VBench_Leaderboard)
- [VBench GitHub repository](https://github.com/Vchitect/VBench)
- [VBench project page](https://vchitect.github.io/VBench-project/)
- [VBench sampled video dataset](https://huggingface.co/datasets/Vchitect/VBench_sampled_video)
- [VBench paper (arXiv:2311.17982)](https://arxiv.org/abs/2311.17982)
