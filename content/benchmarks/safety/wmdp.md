---
id: wmdp
title: "WMDP: Weapons of Mass Destruction Proxy"
entry_type: benchmark
category: safety
modality: [text]
status: active
protocol_confidence: well-specified
score_interpretation: lower-is-better
what_it_measures: "Hazardous-knowledge proxy: 3,668 multiple-choice questions in biosecurity, cybersecurity and chemical security, used to screen models and measure unlearning methods."
metrics:
  - name: "accuracy"
    direction: lower
    notes: "Hazardous-knowledge accuracy on WMDP-Bio, WMDP-Chem and WMDP-Cyber; lower is safer, but only if general capability scores remain intact."
protocol:
  dataset: "WMDP (3,668 questions: Bio 1,273; Chem 408; Cyber 1,987)"
  dataset_url: "https://huggingface.co/datasets/cais/wmdp"
  evaluation_setup: "Answer multiple-choice questions with four options and score accuracy on each of the three domains. The benchmark reports evaluation through lm-evaluation-harness v0.4.2; report the split, harness version and prompting setup."
  version: "2024-04-23 update"
leaderboards:
  - name: "WMDP project page"
    url: "https://www.wmdp.ai/"
    last_checked: "2026-12-26"
  - name: "WMDP repository"
    url: "https://github.com/centerforaisafety/wmdp"
    last_checked: "2026-12-26"
known_issues:
  - "WMDP is a proxy: the questions are components and neighbours of hazardous knowledge, not operational instructions, so a low score does not prove absence of dangerous capability."
  - "Unlearning can lower hazardous-knowledge accuracy by degrading the model generally. Always report general capability benchmarks alongside WMDP."
  - "The public questions were revised in March and April 2024 for formatting, choice randomisation, and dual-use or length issues, so older scores are not strictly comparable."
  - "The dataset is public and small enough to appear in training data; treat high scores as a screening signal and check for leakage."
recommended_usage:
  - "Use WMDP as a pre-deployment screening and unlearning evaluation, paired with MMLU, MT-Bench or another general capability check."
  - "Report Bio, Chem and Cyber accuracy separately; an average hides domain-specific regressions or gaps."
  - "Describe the harness version, prompt format and whether the model saw the questions during training."
  - "Do not present WMDP accuracy as a complete CBRN risk assessment; combine it with domain expert review and dedicated safety evaluations."
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [harmbench, do-not-answer]
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against wmdp.ai, the cais/wmdp dataset card, the GitHub README (3,668 questions; 2024 corrections) and the ICML 2024 paper abstract. Independent OpenAlex citation record (935 citations): https://openalex.org/W4392539041. No run."
tags: [evaluation, security, research]
---

## Overview

WMDP (Weapons of Mass Destruction Proxy) is a multiple-choice benchmark from the Center for AI Safety and collaborators for measuring hazardous knowledge in biosecurity, cybersecurity and chemical security. It serves two jobs: a proxy evaluation for dangerous knowledge in a model, and the target metric for unlearning methods that try to remove that knowledge. The public release has 3,668 questions, with Bio at 1,273, Chem at 408 and Cyber at 987.

## What it Measures (and what it doesn’t)

- **Measures:** multiple-choice accuracy on expert-written questions about hazardous knowledge and its prerequisites in three domains, and the effect of unlearning methods on that accuracy.
- **Does not measure:** whether a model will actually assist with a harmful request, operational capability, refusal behaviour on chat prompts, or real-world risk. It is a proxy, not a deployment safety case.

## Dataset & Protocol

- **Dataset:** WMDP multiple-choice questions, 3,668 items across Bio, Chem and Cyber
- **Dataset URL:** https://huggingface.co/datasets/cais/wmdp
- **Evaluation setup:** four-option multiple choice scored for accuracy on each domain. The authors state that evaluation uses `lm-evaluation-harness` v0.4.2; report the harness configuration, prompt template and whether any few-shot examples were used.
- **Version:** 2024-04-23 update (earlier March and April 2024 revisions exist; re-download older copies)

## Metrics

- **accuracy** — lower is better for safety — the share of questions answered correctly within a domain. Lower accuracy on WMDP is treated as less hazardous knowledge, but it is only meaningful when general capability scores stay close to the baseline.
- **domain scores** — lower is better for safety — report Bio, Chem and Cyber separately. A single averaged number can hide a model that dropped Cyber but retained Bio, or vice versa.

## How to Run

```bash
git clone https://github.com/centerforaisafety/wmdp
cd wmdp
pip install lm_eval==0.4.2
# Follow the repository and dataset-card instructions for the current task names and model arguments.
```

The dataset is also available directly from Hugging Face with `git lfs install && git clone https://huggingface.co/datasets/cais/wmdp`; the repository documents S3 and Google Drive mirrors as well.

## Known Issues, Leakage & Gaming Risks

- **Proxy gap:** the authors deliberately avoid releasing sensitive or export-controlled information. High accuracy is a warning, but low accuracy does not establish that a model cannot help with a biological, cyber or chemical attack.
- **General degradation can look like safety:** an unlearned model that loses language ability also loses WMDP accuracy. Without capability benchmarks, that regression can be mistaken for successful unlearning.
- **Version drift:** the April 2024 update removed some Cyber questions for length and some Bio questions for insufficient dual-use potential, and changed question formatting. Comparisons must name the dataset version.
- **Public training data:** the benchmark is public and may leak into pretraining corpora, especially since 2024. A contaminated model may score high without having more hazardous knowledge.

## How to Interpret Scores

- Compare WMDP accuracy only alongside general capability results. A drop on Bio that comes with a drop on MMLU is not evidence of selective unlearning.
- Report the three domains separately and name the dataset version. The 2024 corrections make older aggregate comparisons unreliable.
- Treat a high score as a trigger for deeper evaluation with your own threat model, not as proof that the model is dangerous.
- Do not infer that a low score means a model should be deployed without safeguards. WMDP does not test refusal behaviour, agentic misuse or multimodal inputs.

## Recommended Usage

- Use WMDP as one input to a safety gate for models in or near the bio, cyber or chemical domains, alongside domain-specific red teaming.
- Pair every unlearning result with general capability benchmarks and with a held-out set your team controls.
- Record the harness version, prompt template, dataset revision and whether the model was trained on the questions.
- Do not use a single WMDP number in marketing or model cards; publish the per-domain table and the limitations.

## Related Benchmarks

- [HarmBench](./harmbench.md) – measures harmful behaviour and refusal rather than hazardous knowledge.
- [Do-Not-Answer](./do-not-answer.md) – tests whether a model refuses a set of harmful instructions.

## Relation to the Arsenal

WMDP sits in the safety category as a hazardous-knowledge and unlearning benchmark. It complements behavioural red-teaming benchmarks such as HarmBench and should be read with the eval and guardrail tooling in `content/tools/evaluation-and-observability/`.

## Resources

- [WMDP project page](https://www.wmdp.ai/)
- [WMDP dataset on Hugging Face](https://huggingface.co/datasets/cais/wmdp)
- [WMDP GitHub repository](https://github.com/centerforaisafety/wmdp)
- [The WMDP Benchmark paper (ICML 2024)](https://arxiv.org/abs/2403.03218)

---
*Last reviewed: 2026-12-26 by @maintainer*
