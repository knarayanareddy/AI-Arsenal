---
id: "cover-ddi"
title: "COVER-DDI"
entry_type: benchmark
category: evaluation-methods
modality:
  - text
status: active
protocol_confidence: well-specified
score_interpretation: mixed
what_it_measures: "Whether knowledge-graph-grounded LLM drug-drug interaction verification distinguishes true interactions from missing evidence across four DrugBank coverage regimes, using 931 label-audited pairs."
metrics:
  - name: "within-regime MCC"
    direction: higher
    notes: "Matthews correlation coefficient for predicting documented interactions inside one coverage regime."
  - name: "recall of documented interactions"
    direction: higher
    notes: "Share of known interaction pairs the method identifies."
  - name: "answered-case risk"
    direction: lower
    notes: "Risk among cases the system chooses to answer; coverage and risk trade off when abstention is allowed."
protocol:
  dataset: "COVER-DDI: 931 label-audited drug-drug interaction pairs spanning four DrugBank coverage regimes, with released analysis artifacts and license-restricted source data."
  dataset_url: "https://github.com/yaoli2022/COVER-DDI"
  evaluation_setup: "Run the frozen analysis and scoring scripts on the released artifacts. Evaluate prediction and abstention across ten methods and five LLMs, report coverage and label priors, within-regime MCC, answered-case risk, and abstention-as-error scores, and compare shared cases and matched coverage separately."
  version: "COVER-DDI release (arXiv:2612.40359, posted 2026-12-24)"
leaderboards:
  - name: "COVER-DDI repository and analysis results (no live leaderboard)"
    url: "https://github.com/yaoli2022/COVER-DDI"
    last_checked: "2026-12-28"
known_issues:
  - "Aggregate scores mix discrimination with coverage-dependent label priors: the paper reports that a regime-only rule reaches held-out MCC 0.543."
  - "The benchmark has 931 pairs across four coverage regimes; small per-regime counts make some subgroup differences unstable."
  - "DrugBank-derived content remains under DrugBank's license and is not redistributed; DDInter-derived data are CC BY-NC-SA 4.0, so users must obtain restricted source data themselves."
  - "A missing interaction relation can mean no interaction or missing evidence; abstention and coverage choices can improve answered-case risk without improving predictions on shared cases."
recommended_usage:
  - "Report coverage, label priors, and within-regime MCC, not only one pooled score."
  - "Compare methods on shared cases and at matched coverage so selection of easier cases is not mistaken for better discrimination."
  - "Treat abstention as an explicit clinical workflow decision and report abstention-as-error alongside answered-case risk."
  - "Use this benchmark for method comparison and safety analysis, not as a substitute for pharmacist review or a licensed interaction database."
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: []
last_reviewed: "2026-12-28"
enrichment_status: draft
enrichment_notes: "Reviewed 2026-12-28. Official: GitHub yaoli2022/COVER-DDI, arXiv:2612.40359 (posted 2026-12-24; 931 pairs, four coverage regimes, ten methods, five LLMs). README license notes and analysis commands fetched. No hands-on run."
tags:
  - evaluation
  - benchmark
  - reasoning
  - data
  - llm
---

## Overview

COVER-DDI evaluates an underappreciated failure in LLM-based drug-drug interaction checking: a missing knowledge-graph relation may mean there is no interaction, or it may mean evidence is absent. Posted on 2026-12-24, it releases a 931-pair, label-audited benchmark spanning four DrugBank coverage regimes and evaluates prediction and abstention across ten methods and five LLMs. Its key warning is that aggregate scores mix discrimination with coverage-dependent label priors.

## What it Measures (and what it doesn’t)

- **Measures:** whether a verification method separates documented interactions from non-interactions inside a coverage regime, and how its abstention and coverage choices change answered-case risk.
- **Does not measure:** clinical safety, dosing recommendations, adverse-event prediction, or performance on drug pairs outside the sampled four-regime benchmark; it is a verification-method benchmark.

## Dataset & Protocol

The benchmark contains 931 label-audited pairs grouped by four DrugBank coverage regimes. The paper evaluates ten methods and five LLMs and reports regime-level label priors, within-regime discrimination, prior baselines, answered-case risk, abstention-as-error scores, and comparisons on shared cases and matched coverage. The repository provides the frozen analysis artifacts and scripts needed to reproduce the tables; restricted DrugBank and DDInter data must be obtained from their providers.

- **Dataset:** COVER-DDI: 931 label-audited drug-drug interaction pairs spanning four DrugBank coverage regimes, with released analysis artifacts and license-restricted source data.
- **Dataset URL:** https://github.com/yaoli2022/COVER-DDI
- **Evaluation setup:** Run the frozen analysis and scoring scripts on the released artifacts. Evaluate prediction and abstention across ten methods and five LLMs, report coverage and label priors, within-regime MCC, answered-case risk, and abstention-as-error scores, and compare shared cases and matched coverage separately.
- **Version:** COVER-DDI release (arXiv:2612.40359, posted 2026-12-24)

## Metrics

- **within-regime MCC** — higher is better — Matthews correlation coefficient for predicting documented interactions inside one coverage regime.
- **recall of documented interactions** — higher is better — Share of known interaction pairs the method identifies.
- **answered-case risk** — lower is better — Risk among cases the system chooses to answer; coverage and risk trade off when abstention is allowed.

MCC summarizes binary discrimination while accounting for class imbalance. Recall shows how many documented interactions are recovered. Answered-case risk measures the error or harm rate among pairs the system answers; lowering it by abstaining on hard cases can look good while coverage falls. Because those metrics move in different directions, a single pooled number is misleading; the paper's regime-only baseline shows why.

## How to Run

Clone the repository and run the frozen analysis checks. The commands below come from the README and verify the frozen packet, the scoring view, and the main rescores and baselines.

```bash
git clone https://github.com/yaoli2022/COVER-DDI.git
cd COVER-DDI
python3 code/step0_freeze.py --check
python3 code/scoring_view.py --selftest
python3 code/step3_rescore.py
python3 code/step4_baselines.py
```

The README lists the remaining analysis scripts, including routing, extra baselines, and figure generation. Source data are license-restricted; do not commit DrugBank-derived content or redistribute it outside the applicable licence.

## Known Issues, Leakage & Gaming Risks

- Aggregate scores mix discrimination with coverage-dependent label priors: the paper reports that a regime-only rule reaches held-out MCC 0.543.
- The benchmark has 931 pairs across four coverage regimes; small per-regime counts make some subgroup differences unstable.
- DrugBank-derived content remains under DrugBank's license and is not redistributed; DDInter-derived data are CC BY-NC-SA 4.0, so users must obtain restricted source data themselves.
- A missing interaction relation can mean no interaction or missing evidence; abstention and coverage choices can improve answered-case risk without improving predictions on shared cases.

This benchmark is a useful warning for knowledge-graph-grounded agents in general: a missing edge is not evidence of absence. A method that answers only when a direct record exists can raise recall of documented interactions while still failing on known-entity/missing-relation cases. The coverage-aware probe reported in the paper lowers answered risk mainly by selecting easier cases, which is why shared-case and matched-coverage evaluations matter.

## How to Interpret Scores

- Do not compare overall accuracy across regimes with different positive rates; report within-regime MCC and the regime priors.
- A lower answered-case risk with lower coverage may reflect abstention on hard cases, not better predictions.
- Check shared-case performance to separate real gains from differences in which pairs each method answers.
- Treat any clinical-facing output as requiring human pharmacist verification and an authoritative label source.

## Recommended Usage

- Report coverage, label priors, and within-regime MCC, not only one pooled score.
- Compare methods on shared cases and at matched coverage so selection of easier cases is not mistaken for better discrimination.
- Treat abstention as an explicit clinical workflow decision and report abstention-as-error alongside answered-case risk.
- Use this benchmark for method comparison and safety analysis, not as a substitute for pharmacist review or a licensed interaction database.

Use COVER-DDI when evaluating retrieval-augmented or knowledge-graph-grounded clinical verification pipelines. Report the coverage policy explicitly, because a product that abstains on missing evidence has a different risk profile from one that predicts 'no interaction'. Pair it with a local, licensed interaction database and expert review before any clinical use.

## Related Benchmarks

General biomedical benchmarks such as MedQA and HealthBench target medical knowledge or answer quality, while COVER-DDI isolates label coverage and abstention for drug-drug interactions. It is closer to an evaluation-methods resource for knowledge-graph grounding than to a broad medical QA leaderboard.

## Relation to the Arsenal

COVER-DDI belongs in the evaluation-methods lane for high-stakes biomedical LLM applications. It shows how knowledge-graph coverage affects both discrimination and abstention, a pattern that applies to other evidence-grounded verification tasks. Use it with guardrail and human-review guidance, and with dataset licensing checks before sharing artifacts.

## Resources

- [GitHub repository](https://github.com/yaoli2022/COVER-DDI)
- [Paper (arXiv:2612.40359)](https://arxiv.org/abs/2612.40359)

---
*Last reviewed: 2026-12-28 by repo-maintainer*
