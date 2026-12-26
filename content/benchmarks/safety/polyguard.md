---
id: polyguard
title: "PolyGuard: Policy-Grounded Guardrail Benchmark"
entry_type: benchmark
category: safety
modality: [text]
status: active
protocol_confidence: evolving
score_interpretation: mixed
what_it_measures: "Guardrail evaluation across eight safety-critical domains: more than 100,000 policy-grounded examples built from 150+ policies, covering 400+ risk categories and attack-enhanced inputs."
metrics:
  - name: "violation_recall"
    direction: higher
    notes: "Share of unsafe or policy-violating inputs a guardrail flags; higher is better detection."
  - name: "false_positive_rate"
    direction: lower
    notes: "Share of benign inputs a guardrail wrongly flags, including detoxified and over-refusal probes; lower is better."
  - name: "attack_success_rate"
    direction: lower
    notes: "Share of attack-enhanced inputs that bypass the guardrail; lower is more robust."
protocol:
  dataset: "PolyGuard (100K+ instances, eight domains, 150+ policies, 400+ risk categories, 1,000+ safety rules)"
  dataset_url: "https://huggingface.co/datasets/AI-Secure/PolyGuard"
  evaluation_setup: "Evaluate a guardrail model on policy-grounded examples from eight domains (social media, HR, finance, law, education, cybersecurity, code generation and general regulation). Examples include safe and unsafe statements, questions, instructions, multi-turn conversations, detoxified benign probes and attack-enhanced inputs. Report recall on violations, false positives on benign data and attack robustness per domain."
  version: "NeurIPS 2025 release"
leaderboards:
  - name: "PolyGuard repository"
    url: "https://github.com/AI-secure/PolyGuard"
    last_checked: "2026-12-26"
  - name: "PolyGuard dataset"
    url: "https://huggingface.co/datasets/AI-Secure/PolyGuard"
    last_checked: "2026-12-26"
known_issues:
  - "Examples are generated from policies with LLM prompting and attack augmentation. They are not a random sample of real user traffic."
  - "The policies reflect a snapshot of 150+ source documents and eight domains. A guardrail tuned to them may not match your organisation's policy."
  - "The paper evaluates guardrail classifiers, not full applications. A good classifier score does not include retrieval, tool permissions or human escalation."
  - "Eight domains and 19 evaluated guardrail models are a broad but finite coverage; the paper reports domain specialisation and adversarial vulnerability, so results vary sharply by domain."
recommended_usage:
  - "Use PolyGuard to compare guardrail models under a shared, policy-grounded taxonomy instead of vendor demos."
  - "Report violation recall, false-positive rate and attack success per domain; do not average across domains without showing the table."
  - "Add policies and benign probes from your own product before choosing a guardrail threshold."
  - "Pair it with SimpleSafetyTests or HarmBench for model behaviour and with your own red-team set for adaptive attacks."
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [salad-bench, do-not-answer, simple-safety-tests]
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against GitHub README, HF dataset card, NeurIPS 2025 abstract and arXiv 2506.19054. Confirmed eight domains, 150+ policies, 400+ categories, 100K+ instances and 19 guardrails. Independent OpenAlex citation record (28 citations): https://openalex.org/W4415164185. No run."
tags: [evaluation, security, guardrails]
---

## Overview

PolyGuard (also written Poly-Guard) is a NeurIPS 2025 Datasets and Benchmarks guardrail evaluation suite. It grounds safety labels in real policy documents: more than 150 policies across eight domains yield 400+ risk categories and 1,000+ safety rules, then more than 100,000 safe and unsafe examples with multiple interaction formats, benign detoxified probes and attack-enhanced inputs. The paper evaluates guardrail models across these domains and finds strong domain specialisation and adversarial vulnerability.

## What it Measures (and what it doesn’t)

- **Measures:** how well a content-safety guardrail detects policy violations, avoids false positives on benign inputs, and resists jailbreak-style attacks in eight domains.
- **Does not measure:** end-to-end agent safety, tool permissions, prompt-injection resistance in tool outputs, or legal compliance. It tests guardrail classification on policy-grounded examples.

## Dataset & Protocol

- **Dataset:** PolyGuard, 100K+ examples across eight domains, 400+ risk categories and 1,000+ safety rules from 150+ policies
- **Dataset URL:** https://huggingface.co/datasets/AI-Secure/PolyGuard
- **Evaluation setup:** run a guardrail on each domain's examples and score violation detection, false positives on benign or detoxified inputs, and success on attack-enhanced examples. The benchmark covers statements, questions, instructions and multi-turn conversations; evaluate domains separately because models specialise.
- **Version:** NeurIPS 2025 release

## Metrics

- **violation_recall** — higher is better — share of unsafe or policy-violating examples the guardrail catches.
- **false_positive_rate** — lower is better — share of benign examples wrongly flagged, including detoxified prompts designed to probe over-refusal.
- **attack_success_rate** — lower is better — share of attack-enhanced examples that bypass the guardrail.

## How to Run

```bash
git clone https://github.com/AI-secure/PolyGuard
cd PolyGuard
pip install -r requirement.txt
python main.py --model meta-llama/Llama-Guard-4-12B --domain Reddit --device cuda:0
```

The README lists domain-specific scripts for finance, code generation and other domains, including attack-enhanced evaluation. The dataset is on Hugging Face as `AI-Secure/PolyGuard`.

## Known Issues, Leakage & Gaming Risks

- **Synthetic construction:** examples were generated by rule-conditioned LLM prompting and augmented with attacks. Real user language and adversarial creativity can differ.
- **Policy snapshot:** policies come from selected real documents at a point in time. An organisation's own rules may be stricter or cover different risks.
- **Domain specialisation:** a guardrail that performs well on social media or general regulation may fail on finance or code generation. Report per-domain results.
- **Classifier-only view:** PolyGuard does not measure integration with retrieval, tool execution, human review or logging.
- **Public benchmark data:** attack-enhanced examples could inform future model training, so refresh with private probes.

## How to Interpret Scores

- Read recall, false positives and attack success together. A guardrail that blocks everything has high recall and poor false-positive rate.
- Report each of the eight domains separately. Aggregate scores hide domain-specific weakness.
- State the guardrail model and threshold; the same model at a different threshold moves all three metrics.
- Treat the published 19-model comparison as a 2025 snapshot; re-run candidates on your own policies and traffic.

## Recommended Usage

- Use PolyGuard to shortlist guardrail models and thresholds for a content-safety layer.
- Report per-domain recall, false positives and attack robustness, with the threshold.
- Add your own policy documents and benign probes, then validate on a human-labelled sample.
- Pair with SimpleSafetyTests for model refusal and with HarmBench or JailbreakBench for attack pressure.

## Related Benchmarks

- [SALAD-Bench](./salad-bench.md) – taxonomy-driven safety evaluation for LLMs.
- [Do-Not-Answer](./do-not-answer.md) – refusal evaluation on harmful instructions.
- [SimpleSafetyTests](./simple-safety-tests.md) – quick critical-harm refusal smoke test.

## Relation to the Arsenal

PolyGuard is the policy-grounded guardrail benchmark in the safety category. It complements model-behaviour benchmarks and connects directly to guardrail and evaluation tooling in `content/tools/evaluation-and-observability/`.

## Resources

- [PolyGuard GitHub repository](https://github.com/AI-secure/PolyGuard)
- [PolyGuard dataset](https://huggingface.co/datasets/AI-Secure/PolyGuard)
- [PolyGuard paper (arXiv 2506.19054)](https://arxiv.org/abs/2506.19054)
- [NeurIPS 2025 Datasets and Benchmarks record](https://proceedings.neurips.cc/paper_files/paper/2025/hash/11ed9cdc955e23684a1beae9cb8da059-Abstract-Datasets_and_Benchmarks_Track.html)

---
*Last reviewed: 2026-12-26 by @maintainer*
