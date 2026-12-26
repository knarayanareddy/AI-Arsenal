---
id: jolicoeur-martineau-2026-sliding-window-beats-linear-attention
title: 'Sliding-window beats linear attention'
phase: architectures
venue: arxiv-preprint
year: 2026
authors:
  - Jolicoeur-Martineau, A.
  - Sukthanker, R. S.
  - Cameron, P.
  - Gervais, E.
arxiv_id: '2608.28444'
arxiv_url: https://arxiv.org/abs/2608.28444
pdf_url: https://arxiv.org/pdf/2608.28444
code_url: null
venue_url: null
practical_applicability: high
reproduction_status: no-code
result_status: current
has_code: false
tldr: 'Compares sliding-window attention with attention sinks against retrofitted linear-attention models; SWA matches or beats them across tasks and scores 2–10x higher on long-context reasoning, with no extra training.'
key_contribution: 'Shows that simple SWA with sinks is a stronger low-cost memory-reduction baseline than retrofitted linear attention, and that long-context reasoning exposes large gaps that average task scores hide.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - attention
  - inference
  - efficiency
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: checked arXiv:2608.28444 metadata and abstract via arXiv API; abs page HTTP 200. Abstract and metadata checked; no full paper or hands-on test. No code repository linked in the arXiv metadata. Independent: OpenAlex record https://openalex.org/W7204843739 lists 10 citations; title matched."
---

## Overview

This paper challenges the assumption that retrofitting a dense Transformer to linear attention is the best way to cut KV-cache memory. It compares retrofitted linear-attention models with sliding-window attention (SWA) plus attention sinks. The authors report that SWA with sinks is as good or better on most tasks, far better on long-context reasoning benchmarks, and requires no additional training.

## Why it's in the Arsenal

- It provides a cheap, strong baseline that many linear-attention evaluations omit: the simplest form of KV-cache eviction is sliding-window attention with attention sinks.
- The results matter for teams deciding how to spend limited compute: using SWA is presented as a more effective way to cut inference memory than retrofitting linear attention when training budget is tight.
- It is a useful counterweight to architecture papers such as `guo-2025-log-linear-attention` and `lu-2025-regla`, which position linear attention as the path to low-cost long context.

## Core Contribution

The paper's main contribution is an empirical comparison, not a new layer. It evaluates SWA with attention sinks against several retrofitted linear-attention models across multiple language models and downstream tasks. The comparison reports especially large gaps on long-context reasoning tasks (Needle-in-a-Haystack and BABILong), where SWA is said to be 2 to 10 times higher than linear attention. The engineering claim is that SWA is training-free, fast, and memory-light, while retrofitted linear attention needs from-scratch training or extensive retrofitting to realize its architectural benefits.

## Key Results

- SWA with sinks performs as well as or better than most retrofitted linear-attention models across multiple LLMs and downstream tasks, with the largest gains on long-context and generative tasks.
- On Needle-in-a-Haystack and BABILong, the paper reports performance 2 to 10 times higher than linear attention.
- SWA needs no additional training, is described as extremely fast, and requires little memory compared with full attention.
- When the training budget is limited, the paper concludes that switching to SWA is more effective for reducing inference memory cost than retrofitting linear attention.

## Methodology

SWA keeps only a fixed window of recent keys and values instead of the full context. Attention sinks reserve a small set of early tokens so the softmax can still place mass on stable anchors when the window slides forward. The study compares this recipe with retrofitted linear-attention models across several model families and tasks, giving special attention to long-context reasoning benchmarks where a fixed-size recurrent state loses fine-grained retrieval. The paper is a measurement and analysis study; it does not introduce a new trained model or kernel in the abstract.

## Practical Applicability

If your goal is to cut KV-cache memory on an existing dense model and you cannot retrain, SWA with attention sinks should be your first baseline before trying a linear-attention retrofit. It is simple to implement in an inference engine and costs no training run. If you are planning a new long-context architecture and considering linear attention for its constant-state decoding, benchmark a window-plus-sink baseline on retrieval and long-context reasoning first; otherwise average scores can hide large failures. Use the paper's benchmark names in your own validation plan.

## Limitations & Critiques

The abstract does not name the specific models, parameter counts, window sizes, or the exact linear-attention retrofit methods compared, and it reports ratios (2–10x) without raw benchmark scores; those details are needed to judge whether the comparison applies to your model. No code repository is linked in the arXiv metadata, and no independent reproduction was identified as of 2026-12-26. The comparison appears to focus on retrofitted linear attention, so it does not refute training from scratch with a native linear-attention or hybrid architecture, which may close part of the gap with enough training. SWA also has known limits on tasks that require recalling arbitrary details beyond the window, so it is not a universal replacement for long-context attention.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-26, and the arXiv record lists no code repository. The paper is a benchmark-style comparison rather than a new model release. Its conclusion should be read alongside the line of linear-attention architecture work represented in this catalog by `guo-2025-log-linear-attention` and `lu-2025-regla`, and alongside cache-eviction methods in `inference-and-efficiency`.

## Relation to the Arsenal

This entry sits in architectures and relates closely to `guo-2025-log-linear-attention`, which also studies the capacity cost of a fixed recurrent state, and to `lu-2025-regla`, which refines gated linear attention. In the efficiency phase, it connects to KV-cache compression and eviction papers such as `cai-2025-r-kv` and `feng-2025-evicpress`; SWA is the simplest eviction policy those systems often compare against. It also provides context for serving systems that manage KV memory across requests, including `kwon-2023-pagedattention` and `xiao-2023-streamingllm`.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2608.28444)
- [arXiv](https://arxiv.org/abs/2608.28444) — abstract and metadata checked 2026-12-26.
