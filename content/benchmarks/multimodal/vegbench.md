---
id: "vegbench"
title: "VegBench"
entry_type: benchmark
category: multimodal
modality:
  - vision
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "How well geospatial and remote-sensing models recover hierarchical vegetation categories, from coarse ecosystem groups down to 359 fine-grained vegetation alliances, using expert field surveys across California."
metrics:
  - name: "accuracy"
    direction: higher
    notes: "Share of held-out surveys assigned to the correct vegetation class."
  - name: "balanced accuracy"
    direction: higher
    notes: "Class-balanced accuracy for vegetation categories with very different survey counts."
  - name: "hierarchical accuracy"
    direction: higher
    notes: "Credit for predictions at coarse and fine levels of the vegetation hierarchy."
protocol:
  dataset: "VegBench: 43,227 expert vegetation surveys covering 359 vegetation alliances in California, with hierarchical labels and a fixed benchmark split."
  dataset_url: "https://huggingface.co/datasets/elenagsierra/VegBench"
  evaluation_setup: "Preserve the supplied survey IDs and benchmark split. Models may use remote-sensing imagery, time series, coordinates, or environmental features; predictions are scored at the survey level with accuracy, balanced accuracy, and hierarchical accuracy across three seeds."
  version: "VegBench benchmark release described in arXiv:2612.40122 (ICLR 2027)"
leaderboards:
  - name: "VegBench results explorer (official project site)"
    url: "https://vegbench.csail.mit.edu/"
    last_checked: "2026-12-28"
known_issues:
  - "Aggregate accuracy hides ecological resolution: a model can separate forest from desert while failing on fine vegetation alliances that conservation and wildfire work need."
  - "The surveys span decades of field work across California, so site and time correlation can leak across splits if the supplied split and survey IDs are changed."
  - "The project site compares 33 model and data combinations that use different imagery, features, and training budgets, so its rows are not a controlled model-only ranking."
  - "The benchmark, labels, and imagery are public; future geospatial models may train on them, so report the evaluation date and check for overlap with pretraining data."
recommended_usage:
  - "Keep the supplied survey IDs and split unchanged, and report accuracy, balanced accuracy, and hierarchical accuracy for each taxonomic level."
  - "Compare a new geospatial foundation model against the remote-sensing and environmental-covariate baselines reported on the project site."
  - "Use VegBench to test whether a model has fine ecological resolution, not as a general measure of geospatial reasoning."
  - "Record which imagery sources, dates, and feature sets were used, because those inputs explain more variance than model family in several comparisons."
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: []
last_reviewed: "2026-12-28"
enrichment_status: draft
enrichment_notes: "Reviewed 2026-12-28. Official: vegbench.csail.mit.edu, GitHub elenagsierra/VegBench, HF dataset elenagsierra/VegBench, arXiv:2612.40122 (posted 2026-12-24; 43,227 surveys, 359 alliances). README commands and project results fetched. No hands-on run."
tags:
  - multimodal
  - vision
  - benchmark
  - evaluation
  - data
---

## Overview

VegBench is a geospatial classification benchmark posted on 2026-12-24 and accepted to ICLR 2027. It standardises expert vegetation-classification and accuracy-assessment surveys from California so that geospatial foundation models can be tested on their ability to recover a hierarchy of ecosystem categories rather than broad land-cover labels. Its headline result is that current models capture coarse structure but lose resolution at fine vegetation alliances.

## What it Measures (and what it doesn’t)

- **Measures:** hierarchical ecosystem classification from field-survey records, using accuracy, balanced accuracy, and hierarchical accuracy at both coarse and fine levels.
- **Does not measure:** species detection, biomass or carbon estimation, segmentation quality, causal effects of climate or management, or performance outside the California vegetation and survey distribution.

## Dataset & Protocol

The released benchmark contains 43,227 expert surveys and 359 vegetation alliances with a fixed split. The authors evaluate probe-based and supervised approaches over remote-sensing imagery, time series, coordinates, and environmental covariates; the site reports scores as mean ± standard deviation across three seeds. The benchmark package is installed locally and accepts prediction files keyed by survey ID, which keeps the official split reproducible.

- **Dataset:** VegBench: 43,227 expert vegetation surveys covering 359 vegetation alliances in California, with hierarchical labels and a fixed benchmark split.
- **Dataset URL:** https://huggingface.co/datasets/elenagsierra/VegBench
- **Evaluation setup:** Preserve the supplied survey IDs and benchmark split. Models may use remote-sensing imagery, time series, coordinates, or environmental features; predictions are scored at the survey level with accuracy, balanced accuracy, and hierarchical accuracy across three seeds.
- **Version:** VegBench benchmark release described in arXiv:2612.40122 (ICLR 2027)

## Metrics

- **accuracy** — higher is better — Share of held-out surveys assigned to the correct vegetation class.
- **balanced accuracy** — higher is better — Class-balanced accuracy for vegetation categories with very different survey counts.
- **hierarchical accuracy** — higher is better — Credit for predictions at coarse and fine levels of the vegetation hierarchy.

Accuracy rewards the right fine-grained label on each survey. Balanced accuracy prevents the most common vegetation classes from dominating the headline number. Hierarchical accuracy gives credit when a prediction is correct at a coarser level of the vegetation hierarchy, which helps separate a model that knows the broad ecosystem from one that resolves local alliances.

## How to Run

Clone the repository, install the package in a Python 3.12 environment, download the benchmark data from Hugging Face, and score a prediction file against the supplied split. The commands below are the inference path documented in the official README.

```bash
git clone https://github.com/elenagsierra/VegBench.git
cd VegBench
python3 -m pip install .
# Download the benchmark from https://huggingface.co/datasets/elenagsierra/VegBench
vegbench evaluate --benchmark reproducibility/a_make_benchmark/ii_split/benchmark.csv \
  --predictions predictions.csv --target alliance
```

Use the `embeddings` extra and `vegbench embeddings` when the model exposes saved representations instead of class predictions. The project README documents the required prediction columns and the hierarchy target names.

## Known Issues, Leakage & Gaming Risks

- Aggregate accuracy hides ecological resolution: a model can separate forest from desert while failing on fine vegetation alliances that conservation and wildfire work need.
- The surveys span decades of field work across California, so site and time correlation can leak across splits if the supplied split and survey IDs are changed.
- The project site compares 33 model and data combinations that use different imagery, features, and training budgets, so its rows are not a controlled model-only ranking.
- The benchmark, labels, and imagery are public; future geospatial models may train on them, so report the evaluation date and check for overlap with pretraining data.

Two failure modes matter most in practice. First, a model can look strong on overall accuracy yet miss the fine alliances that motivate the benchmark; always read the fine and hierarchical breakdowns. Second, changing the split or dropping survey IDs creates a different benchmark, especially when nearby sites share imagery and survey crews. The public data allow contamination checks only against the model's training cutoff, not against undisclosed pretraining corpora.

## How to Interpret Scores

- A high coarse-level score with a weak fine-level score means the model captures regional climate and land-cover structure, not the local vegetation distinctions the benchmark targets.
- Balanced accuracy is the more honest aggregate when survey counts vary sharply across the 359 alliances; report it beside plain accuracy.
- Treat the project-site results as a dated snapshot of heterogeneous model and data combinations, not as a permanent ranking of model families.
- Compare rows only when they use the same imagery sources, feature sets, and training budget; otherwise attribute the difference to the input pipeline.

## Recommended Usage

- Keep the supplied survey IDs and split unchanged, and report accuracy, balanced accuracy, and hierarchical accuracy for each taxonomic level.
- Compare a new geospatial foundation model against the remote-sensing and environmental-covariate baselines reported on the project site.
- Use VegBench to test whether a model has fine ecological resolution, not as a general measure of geospatial reasoning.
- Record which imagery sources, dates, and feature sets were used, because those inputs explain more variance than model family in several comparisons.

For ecological or conservation decisions, pair VegBench with a local field-validation set from the target region. The benchmark's survey records are expert-collected but still observational; a strong score does not certify that a prediction will hold for a new site or a different vegetation classification scheme.

## Related Benchmarks

Existing general vision and multimodal benchmarks such as MMMU and BLINK test broad image reasoning, while this entry isolates hierarchical geospatial classification. No other benchmark in the Arsenal uses the California vegetation survey hierarchy, so it should be read beside domain-specific vision benchmarks rather than as a replacement for them.

## Relation to the Arsenal

VegBench belongs in the multimodal evaluation set for remote-sensing and vision foundation models. It is useful to teams building land-cover classification, conservation screening, or geospatial question-answering pipelines because it separates coarse ecosystem recognition from the fine resolution those systems need. Combine it with dataset-provenance checks and the catalog's evaluation-design guidance on balanced accuracy and split integrity.

## Resources

- [Official project site and results](https://vegbench.csail.mit.edu/)
- [GitHub repository](https://github.com/elenagsierra/VegBench)
- [Hugging Face dataset](https://huggingface.co/datasets/elenagsierra/VegBench)
- [Paper (arXiv:2612.40122)](https://arxiv.org/abs/2612.40122)

---
*Last reviewed: 2026-12-28 by repo-maintainer*
