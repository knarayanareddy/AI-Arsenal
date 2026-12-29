---
id: "mopd-bench"
title: "MOPD-Bench"
entry_type: benchmark
category: evaluation-methods
modality:
  - text
  - code
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "How well multi-teacher on-policy distillation methods consolidate six domain-specialized teachers into one student across 14 benchmarks, three Qwen3.5 model sizes, and 450 checkpoint evaluations."
metrics:
  - name: "14-benchmark equal-weight average"
    direction: higher
    notes: "Mean final score across the 14 evaluation benchmarks, with math competition tasks seeded separately."
  - name: "checkpoint AUC"
    direction: higher
    notes: "Mean score across all 15 checkpoints from step 20 to step 300, capturing convergence as well as final accuracy."
  - name: "recorded TPU-hours"
    direction: lower
    notes: "Training and evaluation compute cost; the full study recorded 12,915.4 TPU-hours."
protocol:
  dataset: "MOPD-Bench study assets: six training domains, 14 evaluation benchmarks, three Qwen3.5 model sizes, ten methods, and 30 multi-domain training runs."
  dataset_url: "https://huggingface.co/mopdEvaluation"
  evaluation_setup: "Prepare the six training domains and 14 evaluation benchmarks, then evaluate a trained checkpoint with scripts/eval_gpu.sh or scripts/eval_tpu.sh across all benchmarks or a subset. Default settings use 32 seeds for AIME24, AIME25, and HMMT25 and 4 seeds elsewhere at temperature 0.4; report cross-seed mean, standard deviation, AUC across 15 checkpoints, and recorded compute cost."
  version: "MOPD-Bench release (arXiv:2612.36522, posted 2026-12-22)"
leaderboards:
  - name: "MOPD-Bench project page results"
    url: "https://aim-uofa.github.io/MOPD-Bench/"
    last_checked: "2026-12-28"
known_issues:
  - "The study covers only Qwen3.5 2B, 4B, and 9B students with six frozen GRPO teachers; rankings may not transfer to other base models, teacher sets, or domain mixes."
  - "The full asset download requires about 180 GiB and the paper reports 12,915.4 TPU-hours, so reproducing all 450 checkpoint evaluations is compute-heavy."
  - "Single-turn average scores mask sharp divergence on multi-turn agentic tasks such as ALFWorld, WebShop, and Search-QA; a single headline can hide degradation."
  - "The evaluation benchmarks are public and several are widely used, so training-data overlap and benchmark contamination can affect comparisons unless model cutoffs and data pipelines are documented."
recommended_usage:
  - "Compare methods within the same model size and teacher set; do not pool 2B, 4B, and 9B results into one ranking."
  - "Report converged average, AUC across checkpoints, and TPU-hours together; the paper shows similar final scores can hide differences in stability and compute."
  - "Keep single-turn and multi-turn agentic results separate, and inspect the agentic tasks for severe degradation."
  - "Use the lightweight single-turn asset group when you do not need the full agentic suite, and record every benchmark version."
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: []
last_reviewed: "2026-12-28"
enrichment_status: draft
enrichment_notes: "Reviewed 2026-12-28. Official: project page aim-uofa.github.io/MOPD-Bench, GitHub aim-uofa/MOPD-Bench, HF org mopdEvaluation, arXiv:2612.36522 (posted 2026-12-22; 10 methods, 6 domains, 14 benchmarks, 450 evaluations). README commands and results fetched. No run."
tags:
  - evaluation
  - benchmark
  - training
  - distillation
  - llm
  - reasoning
---

## Overview

MOPD-Bench is a controlled benchmark for multi-teacher on-policy distillation, the post-training pattern that consolidates several domain-specialist teachers into one student. Posted on 2026-12-22, the study compares ten methods across three Qwen3.5 model sizes, six training domains, and 14 evaluation benchmarks, recording 450 checkpoint evaluations and 12,915.4 TPU-hours. Its central finding is that final accuracy alone hides large differences in convergence speed, stability, compute cost, and multi-turn agentic behaviour.

## What it Measures (and what it doesn’t)

- **Measures:** how well distillation methods consolidate capability across domains and model sizes, measured by final benchmark average, checkpoint AUC, compute cost, and single-turn versus multi-turn task performance.
- **Does not measure:** general post-training quality outside Qwen3.5, inference latency after training, alignment or safety, or performance on proprietary teacher models; it is a controlled study rather than a universal leaderboard.

## Dataset & Protocol

The six training domains are mathematics, code generation, instruction following, ALFWorld, WebShop, and Search-QA. The evaluation suite spans GSM8K, MATH500, AIME24, AIME25, HMMT25, HumanEval+, MBPP+, LiveCodeBench v5/v6, IFEval, IFBench, ALFWorld, WebShop, and Search-QA. The release includes unified GPU and TPU scripts, all 18 domain-specialized GRPO teachers, and data pipelines; evaluation reports per-benchmark means, a 14-benchmark average, and checkpoint AUC.

- **Dataset:** MOPD-Bench study assets: six training domains, 14 evaluation benchmarks, three Qwen3.5 model sizes, ten methods, and 30 multi-domain training runs.
- **Dataset URL:** https://huggingface.co/mopdEvaluation
- **Evaluation setup:** Prepare the six training domains and 14 evaluation benchmarks, then evaluate a trained checkpoint with scripts/eval_gpu.sh or scripts/eval_tpu.sh across all benchmarks or a subset. Default settings use 32 seeds for AIME24, AIME25, and HMMT25 and 4 seeds elsewhere at temperature 0.4; report cross-seed mean, standard deviation, AUC across 15 checkpoints, and recorded compute cost.
- **Version:** MOPD-Bench release (arXiv:2612.36522, posted 2026-12-22)

## Metrics

- **14-benchmark equal-weight average** — higher is better — Mean final score across the 14 evaluation benchmarks, with math competition tasks seeded separately.
- **checkpoint AUC** — higher is better — Mean score across all 15 checkpoints from step 20 to step 300, capturing convergence as well as final accuracy.
- **recorded TPU-hours** — lower is better — Training and evaluation compute cost; the full study recorded 12,915.4 TPU-hours.

The equal-weight 14-benchmark average is the final capability-consolidation number. AUC averages performance over 15 checkpoints from step 20 to step 300, so a method that converges earlier or collapses later is visible even when final scores match. TPU-hours measure recorded compute. Because competition math uses 32 seeds and other benchmarks use 4, the reported standard errors reflect different sampling budgets.

## How to Run

Clone the repository and prepare the assets and model weights. The full agentic suite needs about 180 GiB of disk space; the single-turn group is lighter. The evaluation command below matches the README pattern for a trained checkpoint.

```bash
git clone https://github.com/aim-uofa/MOPD-Bench.git
cd MOPD-Bench
bash scripts/prepare_assets.sh --groups data --finalize
bash scripts/download_models.sh --size 2b --teacher-org mopdEvaluation
GPU_ID=0,1,2,3,4,5,6,7 bash scripts/eval_gpu.sh \
  --model ../checkpoints/mopd_gpu_2b_vanilla/global_step_300 \
  --benchmarks all --num-seeds 4 --comp-math-seeds 32 \
  --run-name eval_2b_vanilla_step300
```

For a smaller run, use `bash scripts/prepare_assets.sh --groups single-turn,evalplus,nltk --finalize` and select only math, code, or instruction-following benchmarks. Cross-seed means and standard deviations are written under results_eval/<run-name>/ in table.csv and report.json.

## Known Issues, Leakage & Gaming Risks

- The study covers only Qwen3.5 2B, 4B, and 9B students with six frozen GRPO teachers; rankings may not transfer to other base models, teacher sets, or domain mixes.
- The full asset download requires about 180 GiB and the paper reports 12,915.4 TPU-hours, so reproducing all 450 checkpoint evaluations is compute-heavy.
- Single-turn average scores mask sharp divergence on multi-turn agentic tasks such as ALFWorld, WebShop, and Search-QA; a single headline can hide degradation.
- The evaluation benchmarks are public and several are widely used, so training-data overlap and benchmark contamination can affect comparisons unless model cutoffs and data pipelines are documented.

The benchmark's strongest warning is that near-identical single-turn averages can sit on top of very different trajectories and agentic behaviour. Teams that compare only final accuracy may pick a method that is unstable or much more expensive. Conversely, AUC and compute are less meaningful across model sizes with different baselines. The fixed teacher pool is necessary for control but limits external validity; a production distillation pipeline should build its own controlled comparison with its own teachers and domains.

## How to Interpret Scores

- A method with equal final accuracy but lower AUC is slower to converge or less stable across training; inspect the checkpoint trajectory.
- Report compute cost alongside quality; a small accuracy gain that costs many extra TPU-hours may not be justified.
- Keep the three model sizes separate; a method that wins at 2B may not win at 9B.
- Look at multi-turn ALFWorld, WebShop, and Search-QA results before claiming capability consolidation; single-turn averages can hide agentic degradation.

## Recommended Usage

- Compare methods within the same model size and teacher set; do not pool 2B, 4B, and 9B results into one ranking.
- Report converged average, AUC across checkpoints, and TPU-hours together; the paper shows similar final scores can hide differences in stability and compute.
- Keep single-turn and multi-turn agentic results separate, and inspect the agentic tasks for severe degradation.
- Use the lightweight single-turn asset group when you do not need the full agentic suite, and record every benchmark version.

Use MOPD-Bench when selecting a distillation objective or reproducing multi-teacher consolidation experiments. Reuse its evaluation protocol with your own teacher pool and data mixture, and add an agentic task slice if your product depends on tool use. Treat the published table as a controlled research snapshot, not a guarantee for a different student model.

## Related Benchmarks

Existing evaluation-methods benchmarks such as RewardBench and RM-Bench judge reward models, while MOPD-Bench evaluates the students produced by distillation. General benchmarks like MMLU and HumanEval appear as component tasks here, so read MOPD-Bench as a training-method comparison rather than another single-capability benchmark.

## Relation to the Arsenal

MOPD-Bench belongs in the training-method evaluation lane. It connects to the catalog's fine-tuning and distillation entries, and it adds a reproducible protocol for comparing post-training recipes on quality, convergence, cost, and agentic retention. Use it with training-cost instrumentation and held-out domain evaluations.

## Resources

- [Project page and results](https://aim-uofa.github.io/MOPD-Bench/)
- [GitHub repository](https://github.com/aim-uofa/MOPD-Bench)
- [Hugging Face models and teachers](https://huggingface.co/mopdEvaluation)
- [Paper (arXiv:2612.36522)](https://arxiv.org/abs/2612.36522)

---
*Last reviewed: 2026-12-28 by repo-maintainer*
