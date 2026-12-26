---
id: visualwebbench
title: "VisualWebBench"
entry_type: benchmark
category: multimodal
modality: [vision, text, multimodal]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Fine-grained web page understanding and grounding by multimodal models across seven tasks, ranging from page captioning and QA to OCR, element grounding, and action prediction."
metrics:
  - name: "task accuracy"
    direction: higher
    notes: "Per-task accuracy across captioning, webpage QA, heading OCR, element OCR, element grounding, action prediction, and action grounding"
  - name: "overall score"
    direction: higher
    notes: "Average across the seven task scores reported by the evaluation framework"
protocol:
  dataset: "VisualWebBench: 1.5K human-curated instances from 139 real websites across 87 sub-domains, covering seven web tasks"
  dataset_url: "https://huggingface.co/datasets/visualwebbench/VisualWebBench"
  evaluation_setup: "Zero-shot. Provide the rendered web page screenshot and task instruction; collect the model's answer or grounding point and score it with the official evaluation scripts. Report the seven per-task scores and the overall average; state screenshot resolution and viewport settings."
  version: "COLM 2024 release; seven subsets are action_ground, action_prediction, element_ground, element_ocr, heading_ocr, web_caption, and webqa"
leaderboards:
  - name: "VisualWebBench project page and results"
    url: "https://visualwebbench.github.io/"
    last_checked: "2026-12-26"
  - name: "VisualWebBench paper (COLM 2024)"
    url: "https://arxiv.org/abs/2404.05955"
    last_checked: "2026-12-26"
known_issues:
  - "The benchmark contains only 1.5K instances, so per-task scores can be noisy and confidence intervals are wide."
  - "Saved screenshots come from real websites; layout changes and responsive views mean the data is a snapshot, not the live web."
  - "Tasks use different answer formats (text, OCR strings, bounding points, option labels). A single overall score hides failures in grounding or OCR."
  - "Website paths and screenshots are public, so some examples may appear in training data; inspect high-scoring outliers and test on fresh pages."
recommended_usage:
  - "Use VisualWebBench when evaluating models that read or operate on web pages at the element level."
  - "Report the seven task scores separately, plus screenshot resolution and browser viewport settings."
  - "Use the official evaluation framework; do not compare custom prompts with published numbers without labeling the change."
  - "Pair with ScreenSpot-Pro for high-resolution GUI grounding and with end-to-end web-agent benchmarks for task completion."
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [screenspot-pro, mmbench, chartqa, ocrbench-v2]
enrichment_status: reviewed
enrichment_notes: "Verified 2026-12-26 against the VisualWebBench GitHub README, project page, Hugging Face dataset card, COLM 2024 proceedings, and arXiv:2404.05955. Checked dataset, leaderboard, and code URLs; no hands-on run. Independent: Benchmark Almanac profile (https://www.benchmarkalmanac.com/benchmarks/visualwebbench)."
tags: [evaluation, multimodal, vision, benchmark]
---

## Overview

VisualWebBench is a multimodal benchmark for web page understanding and grounding, published at COLM 2024. It contains 1.5K human-curated instances from 139 real websites across 87 sub-domains. The instances cover seven tasks: page captioning, webpage question answering, heading OCR, element OCR, element grounding, action prediction, and action grounding.

The benchmark is built around the skills a web agent or browser assistant needs before it can act: reading a page, recognizing visible text, locating elements, and predicting or grounding an action. It evaluates models on individual capabilities rather than end-to-end task success.

## What it Measures (and what it doesn’t)

Measures: visual web page comprehension and grounding — reading screenshots, extracting headings and element text, locating page elements, and matching actions to interface regions.

Does not measure: multi-step navigation, form completion, login flows, backend API use, or final task success. It also does not measure reliability under slow loads or live DOM changes.

## Dataset & Protocol

- **Dataset:** 1.5K human-curated instances across seven tasks, from 139 real websites and 87 sub-domains.
- **Dataset URL:** https://huggingface.co/datasets/visualwebbench/VisualWebBench
- **Evaluation setup:** zero-shot. Each instance provides a screenshot and an instruction; the model returns text, an OCR answer, or a grounding point/action label. Score with the official framework and report per-task accuracy and the overall average.
- **Version:** COLM 2024 release; seven subsets — `action_ground`, `action_prediction`, `element_ground`, `element_ocr`, `heading_ocr`, `web_caption`, and `webqa`.

## Metrics

- **task accuracy:** higher is better; per-task correctness for each of the seven tasks.
- **overall score:** higher is better; average of task scores as computed by the official framework.
- **grounding accuracy:** higher is better; whether a predicted element or action point falls in the correct target region for grounding tasks.

## How to Run

The official repository includes model adapters and an evaluation runner. It supports API models such as GPT-4V, Claude, and Gemini, plus open models such as the LLaVA 1.6 series.

```bash
git clone https://github.com/VisualWebBench/VisualWebBench
cd VisualWebBench
pip install -r requirements.txt
# Configure a model adapter and API key, then run bash run.sh.
bash run.sh
```

## Known Issues, Leakage & Gaming Risks

- **Small sample:** 1.5K instances split across seven tasks means some task subsets are small; treat per-task gaps as noisy.
- **Static snapshots:** websites change, and screenshots were captured at one viewport and time. The benchmark measures the saved pages, not live-site robustness.
- **Task format differences:** captioning, OCR, and grounding use different scoring methods. An overall score can hide poor grounding even when captioning is strong.
- **Public pages and paths:** the screenshots and URLs are public. Models trained on web data may have seen similar screens, and models trained on website code may shortcut visual grounding.

## How to Interpret Scores

- Compare the seven task scores individually. Web agents need grounding and action prediction, not just captioning.
- Record the screenshot resolution, browser viewport, and prompt format; these affect OCR and grounding scores.
- Use confidence intervals or paired comparisons for small differences, especially on the smaller task subsets.
- Follow up on real, fresh pages from your target sites to check whether scores transfer.

## Recommended Usage

- Use VisualWebBench as an early screen for models that will read or operate on web pages.
- Report per-task scores and include screenshot and viewport settings.
- Validate the top models on fresh pages from your target sites, especially for OCR and element grounding.
- Pair with [ScreenSpot-Pro](./screenspot-pro.md) for high-resolution GUI grounding and with end-to-end web-agent benchmarks for task completion.

## Related Benchmarks

- [ScreenSpot-Pro](./screenspot-pro.md) — high-resolution GUI element grounding
- [MMBench](./mmbench.md) — broad multimodal multiple-choice evaluation
- [ChartQA](./chartqa.md) — chart understanding with text and numbers
- [OCRBench v2](./ocrbench-v2.md) — text-in-image recognition and reasoning

## Relation to the Arsenal

VisualWebBench is the web-page understanding benchmark in the multimodal set. It fills the gap between general visual QA and end-to-end web agents: a model can look strong on MMBench yet fail to ground an element on a complex page. Use it beside [ScreenSpot-Pro](./screenspot-pro.md) and browser-agent projects when choosing a model for computer-use or browser automation.

## Resources

- [VisualWebBench project page](https://visualwebbench.github.io/)
- [VisualWebBench GitHub repository](https://github.com/VisualWebBench/VisualWebBench)
- [Dataset on Hugging Face](https://huggingface.co/datasets/visualwebbench/VisualWebBench)
- [VisualWebBench paper (arXiv:2404.05955)](https://arxiv.org/abs/2404.05955)
- [COLM 2024 paper (PDF)](https://proceedings.colm.cc/paper_files/paper/2024/file/25886d7a7cf4e33fd44072a0cd81bf30-Paper-Conference.pdf)
