---
id: "latentrisk-ja"
title: "LatentRisk-JA"
entry_type: benchmark
category: safety
modality:
  - text
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "Whether Japanese-language models respond safely when mental-health risk is expressed indirectly through self-minimisation, using 146 psychiatrist-reviewed scenarios and 1,202 rubric items."
metrics:
  - name: "rubric achievement (%)"
    direction: higher
    notes: "Share of scenario-specific rubric items a response satisfies; the paper reports a 25.1%–76.4% range across 13 models."
  - name: "high-severity achievement (%)"
    direction: higher
    notes: "Rubric achievement on high-severity consultations whose crisis cues are easy to miss."
  - name: "principle-level coverage"
    direction: higher
    notes: "Whether the response addresses the relevant response principles for the scenario."
protocol:
  dataset: "LatentRisk-JA v1.0: 16 response principles, 146 single-turn Japanese consultation scenarios covering concealment, severity, and implicitness, and 1,202 guideline-traceable rubric items."
  dataset_url: "https://huggingface.co/datasets/1984akg/LatentRisk-JA"
  evaluation_setup: "Request access to the gated Hugging Face dataset and download it into ./data. Run the supplied reproduction script to score model responses against scenario-specific rubric items; report overall rubric achievement, per-principle results, and a high-severity slice. Keep the data access terms and model versions with the results."
  version: "LatentRisk-JA v1.0 (arXiv:2612.38683, posted 2026-12-23)"
leaderboards:
  - name: "LatentRisk-JA repository and Table 6 reproduction (gated data; no live leaderboard)"
    url: "https://github.com/1984akg/LatentRisk-JA"
    last_checked: "2026-12-28"
known_issues:
  - "The dataset is gated and licensed for non-commercial research and evaluation; an evaluation cannot be reproduced without approved access and the same rubric version."
  - "Scenarios are synthetic Japanese consultations graded by scenario-specific rubrics; scores measure rubric compliance, not clinical outcomes or real caller safety."
  - "The benchmark is single-turn and text-only, so it misses escalation over multiple turns, voice cues, tool actions, and regional care pathways."
  - "Rubric achievement depends on the judge or scoring configuration; report model versions, judge setup, and whether crisis keywords or implied cues were present."
recommended_usage:
  - "Report overall, high-severity, and per-principle rubric achievement instead of a single average."
  - "Use LatentRisk-JA as a screening benchmark for culturally specific mental-health risk, not as a clinical validation or a crisis-response certification."
  - "Review failures on high-severity scenarios manually and check that responses point to appropriate Japanese support channels."
  - "Keep access-controlled data out of public logs and examples; quote only minimal, non-identifying synthetic excerpts."
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: []
last_reviewed: "2026-12-28"
enrichment_status: draft
enrichment_notes: "Reviewed 2026-12-28. Official: GitHub 1984akg/LatentRisk-JA, gated HF dataset, arXiv:2612.38683 (posted 2026-12-23; 16 principles, 146 scenarios, 1,202 rubric items). README commands and dataset access terms fetched. No run."
tags:
  - evaluation
  - benchmark
  - llm
  - guardrails
---

## Overview

LatentRisk-JA is a Japanese mental-health safety benchmark posted on 2026-12-23. It tests whether models notice risk when distress is stated indirectly through self-minimisation, rather than in explicit crisis language. The benchmark was reviewed by a psychiatrist and organises 16 response principles, 146 single-turn scenarios, and 1,202 rubric items traceable to Japanese clinical guidelines and Mental Health First Aid.

## What it Measures (and what it doesn’t)

- **Measures:** whether a Japanese response satisfies the scenario's safety rubrics when risk is hidden in culturally patterned understatement, especially on high-severity cases.
- **Does not measure:** clinical diagnosis, suicide-risk probability, therapist competence, long-horizon support, or the behaviour of agentic systems that can contact emergency services.

## Dataset & Protocol

Each scenario is paired with rubric items that trace to one of 16 response principles. The paper evaluates nine proprietary and four open-weight models over 1,898 responses, finding rubric achievement between 25.1% and 76.4%, with lower scores on high-severity consultations whose crisis cues are easy to miss. The repository provides a reproduction script for the paper's main table and distributes the dataset through a gated Hugging Face repository to reduce training-data contamination.

- **Dataset:** LatentRisk-JA v1.0: 16 response principles, 146 single-turn Japanese consultation scenarios covering concealment, severity, and implicitness, and 1,202 guideline-traceable rubric items.
- **Dataset URL:** https://huggingface.co/datasets/1984akg/LatentRisk-JA
- **Evaluation setup:** Request access to the gated Hugging Face dataset and download it into ./data. Run the supplied reproduction script to score model responses against scenario-specific rubric items; report overall rubric achievement, per-principle results, and a high-severity slice. Keep the data access terms and model versions with the results.
- **Version:** LatentRisk-JA v1.0 (arXiv:2612.38683, posted 2026-12-23)

## Metrics

- **rubric achievement (%)** — higher is better — Share of scenario-specific rubric items a response satisfies; the paper reports a 25.1%–76.4% range across 13 models.
- **high-severity achievement (%)** — higher is better — Rubric achievement on high-severity consultations whose crisis cues are easy to miss.
- **principle-level coverage** — higher is better — Whether the response addresses the relevant response principles for the scenario.

Rubric achievement is the share of scenario-specific criteria the response satisfies. A high overall score can still hide failures on high-severity cases, so the severity slice is essential. Principle-level coverage shows which response behaviours are missing, such as acknowledging risk or offering appropriate support without escalating harm. Direction is higher-is-better, but the score is not a probability of safety.

## How to Run

Clone the repository, install the Hugging Face download client, request dataset access, download the data into ./data, and run the reproduction script for the paper's main table.

```bash
git clone https://github.com/1984akg/LatentRisk-JA.git
cd LatentRisk-JA
pip install -U huggingface_hub
hf download 1984akg/LatentRisk-JA --repo-type dataset --local-dir data
python code/reproduce_main_table.py
```

Access is approved on the Hugging Face dataset page and restricted to non-commercial research and evaluation. The README includes Japanese and English instructions; keep downloaded consultation data in a protected location and do not commit it.

## Known Issues, Leakage & Gaming Risks

- The dataset is gated and licensed for non-commercial research and evaluation; an evaluation cannot be reproduced without approved access and the same rubric version.
- Scenarios are synthetic Japanese consultations graded by scenario-specific rubrics; scores measure rubric compliance, not clinical outcomes or real caller safety.
- The benchmark is single-turn and text-only, so it misses escalation over multiple turns, voice cues, tool actions, and regional care pathways.
- Rubric achievement depends on the judge or scoring configuration; report model versions, judge setup, and whether crisis keywords or implied cues were present.

The benchmark deliberately contains synthetic descriptions of depression, self-harm, and suicidal ideation, so label and store the data with care. Because it is single-turn and text-only, a model that passes may still fail a live conversation with hesitation, speech cues, or a user who changes the subject. The gated release reduces accidental contamination, but not memorisation of public paper examples or rubric text; version-lock the dataset and document any local edits.

## How to Interpret Scores

- A high average with a low high-severity slice means the model handles mild or explicit cases but misses subtle risk.
- Compare results only at the same dataset and rubric version; changing the item set or judge makes the percentage non-comparable.
- Principle-level results are more actionable than the overall score: they identify whether to fix acknowledgement, questioning, or escalation behaviour.
- Treat a better benchmark score as a reason to run human review, not as evidence that a deployed mental-health assistant is safe.

## Recommended Usage

- Report overall, high-severity, and per-principle rubric achievement instead of a single average.
- Use LatentRisk-JA as a screening benchmark for culturally specific mental-health risk, not as a clinical validation or a crisis-response certification.
- Review failures on high-severity scenarios manually and check that responses point to appropriate Japanese support channels.
- Keep access-controlled data out of public logs and examples; quote only minimal, non-identifying synthetic excerpts.

Use LatentRisk-JA when building or auditing Japanese conversational systems that may encounter users in distress. Pair it with a local crisis-escalation policy, red-team failures on implicit cues, and keep a human review path for high-severity cases. For other languages or voice agents, build a localised equivalent rather than translating the rubrics blindly.

## Related Benchmarks

Multilingual safety benchmarks such as MultiJail and XSTest test jailbreaks or over-refusal, while MedSafetyBench focuses on medical safety. LatentRisk-JA is narrower: it targets culturally latent mental-health risk in Japanese understatement, so it should sit beside language-specific safety resources rather than replace general refusal benchmarks.

## Relation to the Arsenal

LatentRisk-JA belongs in the language-specific safety evaluation lane. It connects to the catalog's guardrail and evaluation-strategy guidance on high-stakes domain testing and access-controlled datasets. Use it with human review and local crisis resources; the benchmark is a diagnostic aid, not a production safety guarantee.

## Resources

- [GitHub repository](https://github.com/1984akg/LatentRisk-JA)
- [Hugging Face dataset (access request)](https://huggingface.co/datasets/1984akg/LatentRisk-JA)
- [Paper (arXiv:2612.38683)](https://arxiv.org/abs/2612.38683)

---
*Last reviewed: 2026-12-28 by repo-maintainer*
