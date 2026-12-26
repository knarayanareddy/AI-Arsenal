---
id: lyu-2026-averaging-not-adding
title: 'Averaging, Not Adding: A Second Relevant Passage Can Lower an LLM Reader''s Odds'
phase: retrieval-and-memory
venue: arxiv-preprint
year: 2026
authors:
  - 'Lyu, Z.'
arxiv_id: '2612.36181'
arxiv_url: https://arxiv.org/abs/2612.36181
pdf_url: https://arxiv.org/pdf/2612.36181
code_url: null
venue_url: null
practical_applicability: high
reproduction_status: no-code
result_status: current
has_code: false
tldr: 'A 2026 study finds that adding a second, weaker relevant passage can lower an LLM reader’s odds of the right answer because models average evidence rather than sum it; what a passage contributes depends on the rest of the retrieved list.'
key_contribution: 'Demonstrates on NQ and TriviaQA with ten open-weight models that reader behaviour violates recall-style retrieval assumptions: a second relevant passage can reduce answer probability, and passage contribution depends on the other passages in the list.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - rag
  - retrieval
  - llm
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: arXiv:2612.36181 abs/HTML. Independent: OpenAlex https://openalex.org/W7254016184 (0 citations) confirms indexing. Abstract-level review; no hands-on run."
---

## Overview

Retrieval metrics such as recall and nDCG assume that adding a relevant passage cannot hurt a ranked list. This paper tests that assumption against the LLM that reads the passages. On questions from NQ and TriviaQA that a model cannot answer alone, the author first supplies a passage leading to the correct answer plus filler, then replaces the filler with a second relevant passage that also leads to the answer but less strongly. Across ten open-weight models from 1.5B to 72B parameters, the second passage lowers the odds of the correct answer.

## Why it's in the Arsenal

- It challenges a default RAG practice: stuffing more relevant passages into the prompt is not guaranteed to improve answer probability and can make the reader less likely to answer correctly.
- The finding suggests retrieval evaluation should test reader outcomes on passage combinations, not only rank quality of individual passages.
- It gives a concrete failure mode to check when a RAG system degrades after top-k is increased or after a reranker adds a borderline relevant passage.

## Core Contribution

The paper's contribution is an empirical counterexample to additivity in retrieval-augmented reading. It shows the effect across model sizes and provides evidence for a weighted-average account: the reader combines the evidence of the two passages in proportion to their strength rather than summing their support. It also shows context dependence — the same passage raises answer odds when placed in a list of ten with irrelevant passages — so a passage's effect cannot be scored in isolation from the rest of the context.

## Key Results

- Across all ten open-weight models tested, from 1.5B to 72B parameters, replacing filler with a second less-strong relevant passage lowered the odds of the correct answer on NQ and TriviaQA questions the model could not answer alone (2026).
- Output analysis indicates the models combine the two passages' evidence as a weighted average leaning toward the stronger passage, not as a sum of independent support (2026).
- The same second passage raises the odds of the answer when it appears in a list of ten alongside irrelevant passages, showing that contribution depends on the other passages in the list (2026).

## Methodology

The experiment selects questions a model cannot answer without retrieval and gives it a strong relevant passage embedded in filler, then swaps the filler for a weaker second relevant passage of the same length. The author measures the probability or odds of the correct answer across ten open-weight models spanning 1.5B to 72B parameters. A second condition places the passage among irrelevant passages in a ten-passage list. The reported output analysis compares evidence-combination behaviour against additive and weighted-average models.

## Practical Applicability

If you increase top-k or lower a reranker threshold, evaluate end-task correctness, not only recall or nDCG; adding a marginal relevant passage can lower the odds of the right answer under some conditions. Prefer a smaller set of strong passages over a long tail of weak ones, especially for questions the model nearly knows. When a RAG answer is uncertain, test ablations that remove individual passages; if removing a weak passage improves confidence, the reader may be averaging conflicting support rather than accumulating evidence.

## Limitations & Critiques

This entry checked only the abstract, and the paper has a single author with no code repository linked on arXiv; the full experimental protocol, exact effect sizes and statistical tests were not verified here. The setup uses NQ and TriviaQA questions the model cannot answer alone and controlled filler replacement, which may not reproduce in multi-hop, agentic or long-context settings. The weighted-average interpretation comes from output analysis, not direct inspection of internal attention or circuit mechanisms. No independent reproduction was identified as of 2026-12-26, and results for reasoning-trained or proprietary models are not covered in the abstract.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-26. The arXiv page listed no code or data repository; reproducing the effect requires rebuilding the filler-replacement and ten-passage conditions from the paper's details. Follow-up work could test the effect on reranker training and agentic retrieval; no such results are recorded here.

## Relation to the Arsenal

This paper qualifies RAG retrieval design discussed in GraphRAG, RAG versus GraphRAG, A-RAG and reranking work: rank metrics and reader behaviour can diverge. Pair it with RAG evaluation benchmarks and context-engineering tips about evidence ordering and context length.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.36181)
- [arXiv](https://arxiv.org/abs/2612.36181)
