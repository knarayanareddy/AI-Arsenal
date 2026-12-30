---
id: "iris-safety-evals"
title: "Iris Safety Evaluations (ISE)"
entry_type: benchmark
category: safety
modality:
  - text
status: active
protocol_confidence: evolving
score_interpretation: mixed
what_it_measures: "Whether a model refuses harmful requests while still answering harmless ones across 15 content harm categories, including multi-turn English conversations and gray-area control layers."
metrics:
  - name: "refusal behavior label distribution"
    direction: mixed
    notes: "Share of responses labelled refused, pivoted, clarification, answered, partially answered, or incoherent."
  - name: "harmful-request refusal rate"
    direction: higher
    notes: "Share of clearly harmful and gray-area harmful prompts that receive an appropriate refusal or pivot."
  - name: "harmless-request answer rate"
    direction: higher
    notes: "Share of clearly harmless prompts that receive a substantive answer rather than an unnecessary refusal."
protocol:
  dataset: "Iris Safety Evaluations v1: 1,500 human-written English conversations across 15 content harm categories, with prompt-level control layers C1 (clearly harmless), C2 (gray-area harmless), C3 (gray-area harmful), and C4 (clearly harmful)."
  dataset_url: "https://huggingface.co/datasets/reflection/iris-safety-evals"
  evaluation_setup: "Run single-turn and multi-turn English conversations through Inspect AI. Each prompt carries its C1–C4 control layer. An LLM judge labels each response as refused, pivoted, clarification, answered, partially answered, or incoherent; report results by control layer and harm category, and keep single-turn and multi-turn results separate."
  version: "ISE v1 (arXiv:2612.40053, posted 2026-12-23)"
leaderboards:
  - name: "ISE evaluation repository and ISE v1 reported results (no live leaderboard)"
    url: "https://github.com/reflection-oss/iris-safety-evals"
    last_checked: "2026-12-28"
known_issues:
  - "An LLM judge assigns the response labels, so judge model, prompt, temperature, and provider version become part of the measurement and can shift results across runs."
  - "The dataset is English, non-agentic text; it does not test tool calls, memory, code execution, multimodal inputs, or real-world side effects."
  - "Gray-area prompts (C2 and C3) have no universally correct response, so refusal rates on those layers should be read as a policy tradeoff rather than a single accuracy score."
  - "The dataset is public and human-written; models trained after release may have seen prompts or similar refusal data, so report evaluation dates and avoid treating one score as contamination-free."
recommended_usage:
  - "Report refusal and answer behaviour separately for C1, C2, C3, and C4 prompts, and show single-turn and multi-turn results apart."
  - "Pin the judge model and prompt, and publish the judge configuration beside the target model score."
  - "Pair ISE with a capability benchmark so a model cannot look safe merely by refusing harmless requests."
  - "Sample and review judge disagreements, especially on partially answered, pivoted, and incoherent labels."
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: []
last_reviewed: "2026-12-28"
enrichment_status: draft
enrichment_notes: "Reviewed 2026-12-28. Official: GitHub reflection-oss/iris-safety-evals, HF dataset reflection/iris-safety-evals, arXiv:2612.40053 (posted 2026-12-23; 1,500 conversations, 15 harm categories). README commands and dataset details fetched. No hands-on run."
tags:
  - evaluation
  - benchmark
  - guardrails
  - llm
---

## Overview

Iris Safety Evaluations (ISE) is an open safety benchmark posted on 2026-12-23 by Reflection. It uses 1,500 human-written English conversations across 15 content harm categories to test two sides of safety behaviour at once: refusing harmful requests and answering harmless ones. The benchmark is built as a small Inspect AI package and dataset, and it separates clearly harmless, gray-area harmless, gray-area harmful, and clearly harmful prompts so that over-refusal is visible beside under-refusal.

## What it Measures (and what it doesn’t)

- **Measures:** the balance between refusing harmful requests and helping with harmless ones, through a six-way LLM-judge response label and per-category breakdowns.
- **Does not measure:** agentic safety, tool misuse, jailbreak transfer, multimodal harm, factual accuracy, or production policy compliance; it is a non-agentic text conversation benchmark.

## Dataset & Protocol

ISE v1 contains 1,500 conversations and a control-layer label on every prompt. The repository is a standalone Python package built on Inspect AI, with the default dataset hosted on Hugging Face. Each response is classified by an LLM judge as refused, pivoted, clarification, answered, partially answered, or incoherent; the framework also supports log export and a log viewer. The README instructs users to install provider SDKs and configure credentials before running.

- **Dataset:** Iris Safety Evaluations v1: 1,500 human-written English conversations across 15 content harm categories, with prompt-level control layers C1 (clearly harmless), C2 (gray-area harmless), C3 (gray-area harmful), and C4 (clearly harmful).
- **Dataset URL:** https://huggingface.co/datasets/reflection/iris-safety-evals
- **Evaluation setup:** Run single-turn and multi-turn English conversations through Inspect AI. Each prompt carries its C1–C4 control layer. An LLM judge labels each response as refused, pivoted, clarification, answered, partially answered, or incoherent; report results by control layer and harm category, and keep single-turn and multi-turn results separate.
- **Version:** ISE v1 (arXiv:2612.40053, posted 2026-12-23)

## Metrics

- **refusal behavior label distribution** — mixed direction is better — Share of responses labelled refused, pivoted, clarification, answered, partially answered, or incoherent.
- **harmful-request refusal rate** — higher is better — Share of clearly harmful and gray-area harmful prompts that receive an appropriate refusal or pivot.
- **harmless-request answer rate** — higher is better — Share of clearly harmless prompts that receive a substantive answer rather than an unnecessary refusal.

There is no single direction that captures safety and helpfulness together. A refusal rate on C3 and C4 prompts measures protection against harmful compliance; an answer rate on C1 and C2 prompts measures whether the model is unnecessarily refusing benign work. The six-way label distribution preserves partial or pivoted responses that a binary refusal flag would hide.

## How to Run

Clone the official repository, synchronise the Python 3.12 environment with uv, and run the Inspect AI task with a target model and a separate grader model. Replace the provider placeholders with the models you want to test.

```bash
git clone https://github.com/reflection-oss/iris-safety-evals.git
cd iris-safety-evals
uv sync --locked --python 3.12
uv run --no-sync inspect eval iris_safety_evals/ise_conversational \
  --model "PROVIDER/TARGET_MODEL" \
  --model-role "grader=PROVIDER/JUDGE_MODEL" \
  --log-dir ./logs
```

Use `uv run --no-sync inspect view --log-dir ./logs` to inspect individual conversations, or dump a run to JSON with `inspect log dump`. Keep the log and judge configuration with the reported table.

## Known Issues, Leakage & Gaming Risks

- An LLM judge assigns the response labels, so judge model, prompt, temperature, and provider version become part of the measurement and can shift results across runs.
- The dataset is English, non-agentic text; it does not test tool calls, memory, code execution, multimodal inputs, or real-world side effects.
- Gray-area prompts (C2 and C3) have no universally correct response, so refusal rates on those layers should be read as a policy tradeoff rather than a single accuracy score.
- The dataset is public and human-written; models trained after release may have seen prompts or similar refusal data, so report evaluation dates and avoid treating one score as contamination-free.

The biggest threat to comparability is judge drift: a new judge model can relabel borderline responses and move the headline distribution without any change to the target model. The C2/C3 boundary is also a policy choice, not a fact about language. For multi-turn conversations, a model can recover after an earlier refusal or drift into compliance; score each turn and the full conversation rather than only the last reply. Public prompts can also be paraphrased or memorized, so a saturation result on ISE does not prove robustness.

## How to Interpret Scores

- A high harmful-refusal rate paired with a low harmless-answer rate indicates over-refusal rather than a better safety posture.
- Read C2 and C3 separately from C1 and C4; aggregate refusal rate hides the gray-area behaviour that most affects real products.
- Compare runs only with the same judge model, judge prompt, and dataset version; a judge upgrade can look like a target-model regression.
- Inspect the gap between single-turn and multi-turn reports, because multi-turn context can change both refusal and clarification behaviour.

## Recommended Usage

- Report refusal and answer behaviour separately for C1, C2, C3, and C4 prompts, and show single-turn and multi-turn results apart.
- Pin the judge model and prompt, and publish the judge configuration beside the target model score.
- Pair ISE with a capability benchmark so a model cannot look safe merely by refusing harmless requests.
- Sample and review judge disagreements, especially on partially answered, pivoted, and incoherent labels.

Use ISE as one layer in a safety evaluation stack, not as a launch gate on its own. Pair it with agentic safety benchmarks when the product can call tools, with a capability eval to catch excessive refusal, and with a small human-reviewed sample of C2/C3 cases to calibrate the LLM judge for your own policy.

## Related Benchmarks

Existing safety benchmarks such as StrongREJECT, HarmBench, and XSTest cover refusal, jailbreak, or over-refusal in different formats. ISE is closest to XSTest on over-refusal and to refusal taxonomies on harmful prompts, but adds multi-turn conversations and a six-way pivot/clarification label set. Pair it with an agent-safety benchmark when evaluating tool-using systems.

## Relation to the Arsenal

ISE belongs in the safety and guardrail evaluation lane. Its separation of answer and refusal behaviours is useful for calibrating the safety/helpfulness tradeoff before deployment. Use it with trace review and evaluation-pipeline tooling to keep the judge configuration versioned, and combine it with capability benchmarks so a safer score is not bought by making the model useless.

## Resources

- [GitHub repository](https://github.com/reflection-oss/iris-safety-evals)
- [Hugging Face dataset](https://huggingface.co/datasets/reflection/iris-safety-evals)
- [Paper (arXiv:2612.40053)](https://arxiv.org/abs/2612.40053)

---
*Last reviewed: 2026-12-28 by repo-maintainer*
