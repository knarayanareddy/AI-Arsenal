---
id: musique
title: "MuSiQue"
entry_type: benchmark
category: retrieval-rag
modality: [text]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Multi-hop question answering over Wikipedia with 2-4 hop questions composed from single-hop questions, measuring answer correctness, supporting paragraphs, and answerability."
metrics:
  - name: "answer F1"
    direction: higher
    notes: "Token-level F1 against gold answers and answer aliases"
  - name: "support F1"
    direction: higher
    notes: "Paragraph-level F1 over the supporting paragraphs"
  - name: "group sufficiency F1 / An+Sf / Sp+Sf"
    direction: higher
    notes: "MuSiQue-Full metrics that pair each answerable question with an unanswerable twin"
protocol:
  dataset: "MuSiQue-Ans and MuSiQue-Full: about 25K answerable multi-hop questions (2-4 hops) over 20-paragraph Wikipedia contexts, plus paired unanswerable variants in the Full release"
  dataset_url: "https://github.com/StonyBrookNLP/musique"
  evaluation_setup: "Given a question and 20 paragraphs, answer the question and identify the supporting paragraphs. Use the official evaluate_v1.0.py script. For MuSiQue-Ans, report answer F1 and support F1; for MuSiQue-Full, score answerable/unanswerable pairs with the group-sufficiency and combined metrics."
  version: "v1.0 (TACL 2022 release); MuSiQue-Ans and MuSiQue-Full variants"
leaderboards:
  - name: "MuSiQue repository and evaluation instructions"
    url: "https://github.com/StonyBrookNLP/musique"
    last_checked: "2026-12-26"
  - name: "MuSiQue paper (arXiv:2108.00573)"
    url: "https://arxiv.org/abs/2108.00573"
    last_checked: "2026-12-26"
known_issues:
  - "The standard protocol supplies 20 paragraphs, including distractors. That tests multi-hop reasoning with fixed context, not open-corpus retrieval; report the setting explicitly."
  - "MuSiQue-Ans and MuSiQue-Full are different tasks. The Full variant couples answerable and unanswerable twins, and a wrong sufficiency call zeroes the pair."
  - "Supporting evidence is paragraph-level and answer F1 uses token overlap over aliases; a system can score partial credit with a correct-looking but unsupported answer."
  - "The questions are built by composing single-hop questions from SQuAD, Natural Questions, and other datasets, so some component content overlaps common training data."
recommended_usage:
  - "Use MuSiQue when evaluating multi-hop QA and evidence selection beyond single-hop search."
  - "Report answer F1, support F1, and the MuSiQue variant; for Full, report the paired sufficiency metrics."
  - "State whether the context was fixed at 20 paragraphs or retrieved by your own pipeline."
  - "Pair with HotpotQA for classic distractor/fullwiki evaluation and MultiHop-RAG for retrieval over a document corpus."
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [hotpotqa, multihop-rag, frames, natural-questions]
enrichment_status: reviewed
enrichment_notes: "Verified 2026-12-26 against the MuSiQue GitHub README and evaluation script, TACL 2022 metadata, arXiv:2108.00573, and evaluation command examples. Checked repository, paper, and dataset-packaging URLs; no hands-on run. Independent: Benchmark Almanac profile (https://www.benchmarkalmanac.com/benchmarks/musique)."
tags: [evaluation, rag, retrieval, llm, benchmark]
---

## Overview

MuSiQue is a multi-hop question answering benchmark published in TACL 2022. Its authors built questions bottom-up by composing existing single-hop questions, keeping only compositions where each hop genuinely depends on the previous answer. The resulting questions require 2 to 4 reasoning steps over Wikipedia paragraphs.

MuSiQue comes in two variants. MuSiQue-Ans contains answerable questions with 20 paragraphs of context and paragraph-level supporting annotations. MuSiQue-Full pairs each answerable question with an unanswerable twin whose context is missing one hop, forcing a system to detect when the evidence is insufficient.

## What it Measures (and what it doesn’t)

Measures: multi-hop reasoning, evidence selection over a fixed set of paragraphs, and in MuSiQue-Full the ability to recognize when the context does not support an answer.

Does not measure: open-corpus retrieval, generative answer style, or long-context behavior beyond 20 paragraphs. It also does not measure whether a model avoids shortcuts beyond the paired design of the Full variant.

## Dataset & Protocol

- **Dataset:** MuSiQue-Ans and MuSiQue-Full; multi-hop questions with 2-4 hops, 20-paragraph contexts, answers, and supporting paragraphs.
- **Dataset URL:** https://github.com/StonyBrookNLP/musique
- **Evaluation setup:** download the official data with `download_data.sh`; answer each question and output supporting paragraph indices. Score with `evaluate_v1.0.py`; report answer F1, support F1, and for Full the sufficiency-aware combined scores.
- **Version:** v1.0 (TACL 2022). MuSiQue-Ans and MuSiQue-Full are separate evaluation files.

## Metrics

- **answer F1:** higher is better; token-level F1 after normalization, taking the best score over the answer and its aliases.
- **support F1:** higher is better; paragraph-level precision and recall over the gold supporting paragraphs.
- **group sufficiency F1 and combined pair scores:** higher is better; MuSiQue-Full metrics that require the system to distinguish answerable and unanswerable twins.

## How to Run

The repository includes the data download script and the official evaluator. Replace the sample prediction path with your own output.

```bash
git clone https://github.com/StonyBrookNLP/musique
cd musique
bash download_data.sh
python evaluate_v1.0.py predictions/musique_ans_v1.0_dev_end2end_model_predictions.jsonl data/musique_ans_v1.0_dev.jsonl
```

## Known Issues, Leakage & Gaming Risks

- **Fixed context:** providing 20 candidate paragraphs is not the same as retrieving from Wikipedia. Results measure reading and reasoning more than end-to-end retrieval.
- **Variant confusion:** MuSiQue-Ans and MuSiQue-Full use different scoring. Mixing them or reporting only answer F1 hides sufficiency failures.
- **Shortcut risk:** some multi-hop questions can be guessed from surface cues or single-hop familiarity. The paired design of Full reduces this risk, but simple patterns persist.
- **Component overlap:** questions are composed from several source datasets, so parts of the corpus may appear in model training data.

## How to Interpret Scores

- Report answer F1 and support F1 together; a correct answer with wrong support is not reliable multi-hop reasoning.
- For MuSiQue-Full, examine the paired sufficiency scores. A system that always answers and never refuses will lose on pairs.
- State the context condition (fixed 20 paragraphs or own retrieval) and the split.
- Compare only runs using the official evaluator and the same normalization.

## Recommended Usage

- Use MuSiQue to test multi-hop QA and evidence selection in a reader or RAG pipeline.
- Use MuSiQue-Full when you need the model to recognize insufficient or missing evidence.
- Report the variant, answer F1, support F1, and sufficiency metrics.
- Pair with [HotpotQA](./hotpotqa.md) for standard distractor/fullwiki evaluation and [MultiHop-RAG](./multihop-rag.md) for retrieval over a larger document corpus.

## Related Benchmarks

- [HotpotQA](./hotpotqa.md) — classic multi-hop QA with distractor and fullwiki settings
- [MultiHop-RAG](./multihop-rag.md) — multi-hop retrieval over a news corpus
- [FRAMES](./frames.md) — multi-hop retrieval and reasoning over factual corpora
- [Natural Questions](./natural-questions.md) — open-domain single-hop retrieval and QA

## Relation to the Arsenal

MuSiQue is the composed multi-hop benchmark in the retrieval set. It extends the HotpotQA line by requiring genuinely dependent reasoning hops and by adding a paired sufficiency variant. Use it to test whether a multi-hop RAG system reasons across evidence and knows when it lacks a step.

## Resources

- [MuSiQue GitHub repository](https://github.com/StonyBrookNLP/musique)
- [MuSiQue paper (arXiv:2108.00573)](https://arxiv.org/abs/2108.00573)
- [Official evaluation script](https://github.com/StonyBrookNLP/musique/blob/main/evaluate_v1.0.py)
- [Data download script](https://github.com/StonyBrookNLP/musique/blob/main/download_data.sh)
