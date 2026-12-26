---
id: liveav-bench
title: "LiveAV-Bench"
entry_type: benchmark
category: multimodal
modality: [text, vision, audio]
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "Real-time audio-visual full-duplex assistants: whether a model can watch video, listen, and speak at the same time while handling pauses, interruptions, side talk, and on-screen changes."
metrics:
  - name: "overall LiveAV index"
    direction: higher
    notes: "Composite score across naturalness, visual responsiveness, and speed"
  - name: "Natural, Smart, and Fast scores"
    direction: higher
    notes: "Separate scores for conversational flow, visual content and proactivity, and responsiveness"
protocol:
  dataset: "LiveAV-Bench: 861 tapes (16.4 hours) with 1,944 scored moments across 13 scenarios; 15 tapes are released as a public showcase, while the rest are held out"
  dataset_url: "https://huggingface.co/datasets/google/liveav-bench"
  evaluation_setup: "Stream a camera or screen recording with continuous user audio to a live model and score scripted moments with code-based timing and turn-taking checks plus an LLM judge. The paper reports results on the full 861-tape set; the public showcase supports client verification."
  version: "LiveAV-Bench v1 (December 2026)"
leaderboards:
  - name: "LiveAV-Bench paper results tables"
    url: "https://storage.googleapis.com/gweb-uniblog-publish-prod/documents/liveav-bench__evaluating_real-time_audio-visual_full-duplex_assistants.pdf"
    last_checked: '2026-12-25'
known_issues:
  - "Only 15 tapes (about 19 minutes; 41 scored expectations) are public; the full 861-tape benchmark is private to limit contamination"
  - "Scoring combines code checks with an LLM judge whose agreement with humans was reported below inter-rater agreement"
  - "The benchmark measures simulated real-time streaming; results depend on network latency, model serving, and turn-detection settings"
  - "A hosted private leaderboard was announced as planned, not yet public at the time of this entry; paper tables are the current comparison path"
  - "The authors work at Google DeepMind, which also released Gemini Live Duplex 1, the top-scoring model in the paper; treat vendor-reported rankings with that conflict in mind"
recommended_usage:
  - "Use LiveAV-Bench to evaluate live audio-visual assistants and full-duplex conversation systems, not static video QA models"
  - "Report Natural, Smart, and Fast scores separately, plus latency, interruption handling, and serving configuration"
  - "Use the 15-tape public showcase for client integration checks; use the paper's full-set tables for model comparison"
last_reviewed: '2026-12-25'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [video-mme, mmmu-pro, longvideobench, gaia2]
enrichment_status: reviewed
enrichment_notes: "Verified against the LiveAV-Bench paper PDF, the google/liveav-bench Hugging Face showcase, and the google-deepmind/liveav_bench repository on 2026-12-25. No hands-on run; counts and scoring details come from the paper."
tags: [evaluation, multimodal, voice, streaming, benchmark]
---

## Overview

LiveAV-Bench evaluates assistants that see, listen, and speak at the same time. Each test streams a camera or screen recording together with continuous user audio and checks scripted moments where the right behaviour depends on what is seen, heard, or both.

The benchmark has 861 tapes, 16.4 hours of content, and 1,944 scored moments across 13 scenarios. It covers interruptions, pauses, backchannels, side talk, and reactions to changes on screen or camera, which static video QA benchmarks do not test.

## What it Measures (and what it doesn’t)

Measures real-time multimodal responsiveness, turn-taking, visual proactivity, and conversational naturalness in a full-duplex setting.

Does not measure offline video understanding, long-horizon actions, or open-ended task completion. It also does not isolate model quality from streaming transport, turn detection, and latency.

## Dataset & Protocol

- **Dataset:** 861 tapes (16.4 hours) with 1,944 scored moments across 13 scenarios; a 15-tape public showcase is released for client verification.
- **Dataset URL:** https://huggingface.co/datasets/google/liveav-bench
- **Evaluation setup:** stream the visual and audio input to the live model, record its responses, and score scripted timing and content expectations with code checks plus an LLM judge.
- **Version:** LiveAV-Bench v1 (December 2026).

## Metrics

- **LiveAV index:** composite score across the three dimensions.
- **Natural:** conversational flow and turn-taking.
- **Smart:** visual content understanding and timely proactivity.
- **Fast:** responsiveness and latency-sensitive behaviour.

## How to Run

Use the google-deepmind/liveav_bench harness with the public showcase to verify your streaming client. Full-set evaluation requires the private tapes and is coordinated by the benchmark authors.

```bash
git clone https://github.com/google-deepmind/liveav_bench
cd liveav_bench
# Follow the README to run the 15-tape public showcase and verify streaming I/O.
```

## Known Issues, Leakage & Gaming Risks

- The held-out tapes are private; outside teams cannot independently validate full-set scores.
- LLM-judge scoring introduces model-dependent variance; code checks cover timing and partial content but not every behaviour.
- Public showcase results are not comparable to full-set results because the subset is small and curated.
- Streaming latency depends on infrastructure, so a model that looks weak may be limited by the serving stack.
- The authors work at Google DeepMind, which also released Gemini Live Duplex 1, the top-scoring model in the paper; treat the paper rankings with that conflict in mind.

## How to Interpret Scores

Read Natural, Smart, and Fast separately. A system with high Smart but low Fast is not ready for live conversation; high Natural with low Smart may be responding smoothly without using the video. Check whether a score is from the public showcase or the full private set, and record serving latency.

## Recommended Usage

Use LiveAV-Bench when designing real-time assistants for video calls, camera assistants, or on-screen guidance. Pair it with static video benchmarks for content understanding and with observability guidance for latency and streaming traces. Do not compare static video QA scores with full-duplex scores.

## Related Benchmarks

- [Video-MME](../multimodal/video-mme.md) — static general video evaluation
- [MMMU-Pro](../multimodal/mmmu-pro.md) — multimodal academic reasoning
- [LongVideoBench](../multimodal/longvideobench.md) — long-context video QA
- [GAIA2](../agents/gaia2.md) — dynamic agent environments with time pressure

## Relation to the Arsenal

LiveAV-Bench is the real-time audio-visual benchmark in the catalog. It complements realtime voice projects, streaming architecture guidance, and observability tips for latency and turn-taking.

## Resources

- [Dataset showcase (Hugging Face)](https://huggingface.co/datasets/google/liveav-bench)
- [Evaluation harness](https://github.com/google-deepmind/liveav_bench)
- [Paper (PDF)](https://storage.googleapis.com/gweb-uniblog-publish-prod/documents/liveav-bench__evaluating_real-time_audio-visual_full-duplex_assistants.pdf)
