---
id: screenspot-pro
title: "ScreenSpot-Pro"
entry_type: benchmark
category: multimodal
modality: [text, vision]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "GUI grounding for professional high-resolution computer use: can a model locate the correct interface element from a natural-language instruction and a screenshot?"
metrics:
  - name: "click accuracy"
    direction: higher
    notes: "Share of instructions where the predicted point falls inside the target element, micro-averaged"
  - name: "per-domain accuracy"
    direction: higher
    notes: "Breakdown across industries and applications, where high-resolution layouts differ sharply"
protocol:
  dataset: "ScreenSpot-Pro: high-resolution professional software screenshots with expert annotations across 23 applications, 5 industries, and 3 operating systems"
  dataset_url: "https://huggingface.co/datasets/likaixin/ScreenSpot-Pro"
  evaluation_setup: "Give the model a screenshot and an instruction, have it predict a click point or bounding box, and check whether the prediction lands on the target element. Report micro-average click accuracy and per-domain results."
  version: "ACM Multimedia 2025 release"
leaderboards:
  - name: "ScreenSpot-Pro leaderboard"
    url: "https://gui-agent.github.io/grounding-leaderboard"
    last_checked: '2026-12-25'
known_issues:
  - "Grounding accuracy is not end-to-end computer-use success; a correct click can still fail in the next step"
  - "High-resolution screenshots are often downscaled for models, which can erase small targets and change the task difficulty"
  - "Professional software domains differ from consumer apps and may be rare in model training data"
  - "The benchmark reports micro-average accuracy; application and industry breakdowns are needed to see imbalance"
recommended_usage:
  - "Use ScreenSpot-Pro to evaluate GUI grounding models on high-resolution professional interfaces before running full computer-use benchmarks"
  - "Report click accuracy, screenshot resolution/preprocessing, and whether coordinates are normalized"
  - "Pair with OSWorld or a browser benchmark when the decision depends on end-to-end task completion"
last_reviewed: '2026-12-25'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [osworld, mind2web, workarena, blink]
enrichment_status: reviewed
enrichment_notes: "Verified against the ScreenSpot-Pro leaderboard, the likaixin/ScreenSpot-Pro Hugging Face dataset, the GitHub repository, and the ACM MM 2025 paper on 2026-12-25. No hands-on run; 23 applications, 5 industries, and 3 operating systems come from the paper abstract."
tags: [evaluation, multimodal, vision, tool-use, benchmark]
---

## Overview

ScreenSpot-Pro evaluates GUI grounding on professional, high-resolution screenshots. It contains expert-annotated targets across 23 applications and five industries on three operating systems, with tasks that require clicking small controls in dense interfaces.

The paper showed that existing grounding models struggled badly, with the strongest model in the 2025 paper reaching only 18.9% click accuracy. That gap makes ScreenSpot-Pro a useful stress test for computer-use agents and vision-language models that must operate professional software.

## What it Measures (and what it doesn’t)

Measures whether a model can map a natural-language instruction to the right screen location in a dense, high-resolution interface.

Does not measure full task completion, action planning, keyboard use, or error recovery. It also does not capture accessibility-tree navigation, because the input is primarily the screenshot and the expected output is a grounding location.

## Dataset & Protocol

- **Dataset:** professional high-resolution screenshots across 23 applications, five industries, and three operating systems, with expert annotations.
- **Dataset URL:** https://huggingface.co/datasets/likaixin/ScreenSpot-Pro
- **Evaluation setup:** supply the instruction and screenshot, predict a click point, and check whether it falls on the target. Report micro-average click accuracy and domain breakdowns.
- **Version:** ACM Multimedia 2025 release.

## Metrics

- **click accuracy:** micro-averaged hit rate on target elements.
- **domain accuracy:** per-application and per-industry breakdowns.

## How to Run

Use the ScreenSpot-Pro repository and Hugging Face dataset. Standardize screenshot resolution and coordinate normalization before comparing models.

```bash
git clone https://github.com/likaixin2000/ScreenSpot-Pro-GUI-Grounding
cd ScreenSpot-Pro-GUI-Grounding
# Follow the README to load likaixin/ScreenSpot-Pro and evaluate click predictions.
```

## Known Issues, Leakage & Gaming Risks

- High-resolution images may be resized by the model pipeline, making small targets invisible; report preprocessing.
- Grounding accuracy can be inflated by coarse predictions on large controls; inspect per-size and per-domain results.
- The benchmark is static and small relative to the space of professional software.
- Several leaderboard submissions are self-reported; check for verified submission markers.

## How to Interpret Scores

Read the per-domain table and the image-resolution details. A strong average could hide failure on small icons or a specific industry. Compare only runs with the same screenshot preprocessing and coordinate convention; then pair the result with a full computer-use benchmark before claiming an agent can operate real software.

## Recommended Usage

Use ScreenSpot-Pro as a grounding diagnostic for computer-use models. Pair it with OSWorld for end-to-end desktop task success and with WorkArena or WebArena for browser workflows. For general visual perception, use BLINK.

## Related Benchmarks

- [OSWorld](../agents/osworld.md) — end-to-end desktop computer-use tasks
- [Mind2Web](../agents/mind2web.md) — web agent navigation benchmark
- [WorkArena](../agents/workarena.md) — enterprise browser tasks
- [BLINK](../multimodal/blink.md) — visual perception tasks

## Relation to the Arsenal

ScreenSpot-Pro is the GUI-grounding benchmark in the catalog. It complements computer-use projects, screenshot-processing tips, and evaluation guidance on separating grounding from task success.

## Resources

- [ScreenSpot-Pro leaderboard](https://gui-agent.github.io/grounding-leaderboard)
- [Dataset (Hugging Face)](https://huggingface.co/datasets/likaixin/ScreenSpot-Pro)
- [GitHub repository](https://github.com/likaixin2000/ScreenSpot-Pro-GUI-Grounding)
- [Paper (ACM MM 2025)](https://likaixin2000.github.io/papers/ScreenSpot_Pro.pdf)
