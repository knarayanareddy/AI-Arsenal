---
id: wang-2026-selective-post-training
title: 'Deconstructing Selective Full-Parameter LLM Post-Training: ZeRO-2 State Integrity, Prefix Cost Laws, and When Static Masks Suffice'
phase: training-and-alignment
venue: arxiv-preprint
year: 2026
authors:
  - 'Wang, H.'
  - 'Ding, J.'
arxiv_id: '2612.40610'
arxiv_url: https://arxiv.org/abs/2612.40610
pdf_url: https://arxiv.org/pdf/2612.40610
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: 'Freezing transformer blocks during full-parameter post-training can corrupt ZeRO-2 AdamW state and has uneven backward costs, so verify optimizer recovery and mask placement before trusting the speedup.'
key_contribution: 'Diagnoses a multi-group AdamW recovery bug in selective post-training, measures prefix-block backward cost laws on 14B models, and compares static and adaptive block selection with a controlled DeepSpeed ZeRO-2 and vLLM harness.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - training
  - fine-tuning
  - efficiency
added_date: '2026-12-28'
last_reviewed: '2026-12-28'
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: 'Fetched https://arxiv.org/abs/2612.40610 (submitted 2026-12-24) and arXiv metadata on 2026-12-28. Abstract-level check; no code link on the abs page; no hands-on run.'
---

## Overview

Selective full-parameter post-training freezes some transformer blocks to cut training time without changing the architecture or inference path. This paper argues that the speedup hides two engineering problems: frozen weights can conceal corrupted optimizer state, and masks of equal width can have very different backward costs. Using a controlled harness named FREELUNCH on stock DeepSpeed ZeRO-2 and vLLM, the authors diagnose an AdamW recovery bug, measure prefix-block cost laws on 14B models, and test when static block masks are sufficient.

## Why it's in the Arsenal

- It studies full-parameter post-training infrastructure rather than another parameter-efficient adapter, filling a thin area beside the LoRA and PEFT entries.
- The reported failure mode is concrete and dangerous: frozen weights can look correct while no-decay moments drift, so validation that only checks weights misses the bug.
- It compares static and adaptive block selection with matched schedules and reports where the adaptive machinery spends most of its runtime.

## Core Contribution

The paper contributes a deconstruction of selective post-training with three parts: an AdamW recovery diagnosis for frozen blocks under ZeRO-2, empirical cost laws for backward passes through frozen prefix blocks, and a comparison of static and adaptive mask selection across matched 14B SFT schedules. The authors introduce fail-closed flat-partition inversion to repair optimizer-state reactivation, profile 14B runs at two freeze ratios, and test whether common profilers or scoring hooks distort the measured speedup. They also examine cooldown and pre-EMA scoring effects in a 14B GRPO run. The reported results cover a 14B checkpoint recovery comparison, backward-pass profiling, and five matched SFT schedules.

## Key Results

In the 2026 technical report, fail-closed flat-partition inversion cuts reactivation error by 18,884x while adding 8.60 GiB peak memory at 14B. Profiling shows backward time falls by 42.92 ms per frozen prefix block at 14B with R2=0.9993, independent of contiguity; forced input gradients erase 94.0% of the inter-mask gap, and scoring hooks add 457.8 ms per step. Across five matched 14B SFT schedules (n=5), one-shot selection saves 18.7% active time, while periodic updates and scoring already cause 98.4% of adaptive selection's runtime tax with swaps disabled. In the GRPO experiments, cooldown cut the forked tail backward time by 27.3% but only 6.25% of the full step, which the authors mark as not significant, and RL spikes distorted post-EMA scores until pre-EMA L1 mitigation was applied offline. All figures are author-reported on their harness and have not been independently reproduced.

## Methodology

The experiments run on stock DeepSpeed ZeRO-2 and vLLM through the FREELUNCH harness. The authors freeze selected transformer blocks, keep the surrounding weights trainable, and inspect AdamW state after reactivation to detect drift in no-decay moments. They profile 14B models at freeze counts K=25 and K=40, vary mask contiguity, and force input gradients to separate cost differences caused by layout from those caused by graph structure. Five matched 14B SFT schedules compare one-shot masks, periodic updates, and adaptive scoring. A separate 14B GRPO run tests cooldown and post-EMA score contamination. The abstract does not name the base model family, training dataset, or exact SFT corpus.

## Practical Applicability

If you freeze blocks in a DeepSpeed ZeRO-2 post-training job, do not validate only the frozen weights. Check that no-decay AdamW moments survive freeze and reactivation, and compare a fail-closed partition inversion or the lighter view-repair option before trusting the run. Measure the actual backward cost of your chosen mask because equal-width masks are not equivalent. The results also suggest that one-shot static block selection may capture most of the active-time saving without the runtime tax of periodic scoring; test that on your own schedule before building an adaptive controller.

## Limitations & Critiques

The study is a harness-specific deconstruction on 14B models using stock DeepSpeed ZeRO-2 and vLLM, so the cost coefficients and the 18.7% active-time saving may not transfer to other parallel strategies, model families, or sequence lengths. The GRPO tail result is explicitly not significant, and the abstract gives no base-model name, dataset composition, or full training wall-clock cost. The AdamW recovery fix adds 8.60 GiB peak memory at 14B, which may be unacceptable on tight GPU budgets. Live-CodeBench fence mismatches are named as a confound in one SFT comparison, showing how benchmark harness details can flip conclusions. No code link is listed on the arXiv page, and no independent reproduction was identified as of 2026-12-28.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-28, and no public code repository was linked from the arXiv abstract page. A reproduction would need the FREELUNCH harness, the exact DeepSpeed ZeRO-2 configuration, frozen-block masks, and logging of both weights and no-decay optimizer moments across reactivation. Follow-up work should test the recovery fix under other sharding strategies and check whether the prefix cost law holds for longer sequences and different model families.

## Relation to the Arsenal

This entry is aimed at teams running full-parameter post-training or SFT rather than adapter methods such as LoRA and QLoRA. It complements the RL post-training papers in the training shelf because optimizer-state integrity and backward-cost measurement apply before any GRPO or preference-optimisation stage starts. It is also a warning for anyone who treats a frozen-block speedup as a free change.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.40610)
- [arXiv](https://arxiv.org/abs/2612.40610)
