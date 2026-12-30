---
id: "search-evidence-aggregation"
title: "Search Evidence Aggregation: First-Hit Acceptance vs Cross-Result Frequency vs Refusal Calibration"
category: "data-strategy"
decision_type: "fork"
decision_summary: "Decide how a search agent treats a candidate answer: accept the first matching result, count support across retrieved results, rerank evidence under a token budget, or calibrate an explicit refusal when evidence is missing."
approaches:
  - name: "First-Hit Acceptance"
    description: "Run a query, take the first or most prominent matching answer, and return it. Fast and simple, but a search agent may put a candidate into its query before seeing results and then receive that candidate back from the results regardless of correctness."
    when_to_use:
      - "The task is exploratory and a human will verify the result."
      - "You have a high-trust single source with canonical answers and no conflicting results."
    when_not_to_use:
      - "The answer requires distinguishing a correct number or fact from a plausible hunch."
      - "Search results echo the query and you need evidence independent of the candidate."
    tradeoffs:
      cost: "Lowest: one search and a short generation."
      latency: "Lowest: no cross-result aggregation or extra verification pass."
      accuracy: "Weak when the query primes the candidate; Selvam reports gold-answer numbers appeared in first queries in 34% to 61% of sessions and then appeared in first results whether right or wrong."
      complexity: "Low: a single query-and-answer loop."
      reliability: "Poor for numeric or time-sensitive facts because retrieval can confirm a pre-existing hunch."
  - name: "Cross-Result Frequency"
    description: "Extract the candidate answer from results and count how many independent shown pages support it. Frequency across results is used as an evidence signal instead of treating any appearance as confirmation."
    when_to_use:
      - "Multiple search results can corroborate or dispute a candidate number or fact."
      - "You can parse the candidate from snippets and count distinct pages rather than list positions."
    when_not_to_use:
      - "The answer appears in only one authoritative source or search results are mostly mirrors of the same page."
      - "The question is unanswerable and the agent needs to abstain rather than pick the most frequent guess."
    tradeoffs:
      cost: "Medium: extract candidates across results and deduplicate pages."
      latency: "Medium: extra parsing and aggregation before generation."
      accuracy: "In the reported sessions, a number on more than half the shown pages was in the gold answer 88% of the time, versus 51% when it appeared on a quarter or fewer."
      complexity: "Medium: need candidate extraction, mirror detection, and threshold tuning."
      data-requirements: "Requires access to result pages or snippets with enough diversity to count support."
  - name: "Reranked Evidence Under a Token Budget"
    description: "Build a bounded candidate pool from searches or memory, rerank by relevance to the question, and pack only the best-supported evidence into the prompt. This makes delivered evidence explicit instead of assuming the retriever's top result reached the model."
    when_to_use:
      - "The agent reads many results or memory entries and has a fixed context budget."
      - "You need to separate candidate availability from the evidence actually shown to the model."
    when_not_to_use:
      - "The search returns a single authoritative record and there is nothing to rerank."
      - "The budget is large enough that all relevant evidence fits without selection."
    tradeoffs:
      cost: "Medium: a reranking pass over a bounded pool."
      latency: "Reranking adds a step, but a shorter evidence packet can reduce generation latency."
      accuracy: "Koneru reports cross-encoder reranking of a hybrid top-50 pool under a 512-token memory budget beat full hybrid ranking by 22.6 points on LongMemEval and 11.0 on LoCoMo."
      complexity: "Medium: tune pool size, budget, and packing against answer accuracy."
      flexibility: "High: works for search results as well as conversational memory."
  - name: "Calibrated Refusal"
    description: "Train or calibrate the agent to refuse with a reason when required evidence is missing, and discourage tool calls that add no evidence. Rotus rewards valid refusals that name missing evidence and penalizes unnecessary tool use."
    when_to_use:
      - "The agent must handle unanswerable questions and false refusals are costly in trust."
      - "You can collect or synthesise examples of missing-evidence cases and valid refusals."
    when_not_to_use:
      - "Every question is answerable from a provided source and refusal would only reduce coverage."
      - "You cannot verify refusal labels or distinguish missing evidence from retrieval failure."
    tradeoffs:
      cost: "Medium to high: post-training data and a calibration stage."
      latency: "Low at inference when refusal is learned into the policy."
      accuracy: "Rotus reports higher refusal reliability and accuracy across HARD-X, MoHoBench, VizWiz, POPE, and MM-SafetyBench zero-shot, but the abstract gives no numeric scores."
      complexity: "High: needs tool-demanding refusal benchmarks and calibration rewards."
      flexibility: "Lower: tied to the trained agent family and task distribution."
key_factors:
  - "Whether the candidate can be formed before search; a pre-search hunch contaminates confirmation."
  - "Diversity of result pages and whether mirrors distort frequency counts."
  - "Token budget for delivered evidence and availability of a cross-encoder reranker."
  - "Share of unanswerable questions and the cost of a wrong refusal versus a wrong answer."
  - "Whether evaluation separates pre-search hunches from retrieved evidence."
has_decision_framework: true
decision_tree: |
  flowchart TD
      Start["Search agent has a candidate answer"] --> Source{"Was the candidate present in the first query before results?"}
      Source -->|"Yes"| Frequency["Count support across independent results; do not treat echo as evidence"]
      Source -->|"No"| Budget{"Does the evidence packet exceed the token budget?"}
      Frequency --> Enough{"Does more than half of independent results support it?"}
      Enough -->|"No"| Refuse["Refuse or ask a clarifying question; calibrate refusal behavior"]
      Enough -->|"Yes"| Budget
      Budget -->|"Yes"| Rerank["Rerank a bounded pool and pack the best evidence"]
      Budget -->|"No"| Direct["Use the evidence with citations"]
      Rerank --> Check["Check for missing evidence before final answer"]
      Check --> Refuse
confidence: "evolving"
tradeoffs_as_of: "2026-12-28"
related_decisions:
  - "choose-retrieval-strategy"
  - "choose-reranking-strategy"
  - "choose-guardrails-strategy"
  - "llm-as-judge-vs-human-evaluation"
common_mistakes:
  - "Treating a candidate that appears in a search result as independent confirmation when the agent wrote that candidate into its first query."
  - "Counting every link that contains the answer; mirrors and repeats inflate support, so count independent pages."
  - "Ignoring which evidence actually reaches the prompt under a token budget; measure delivered support, not candidate recall."
  - "Using a prompt-only refusal instruction when the agent was never calibrated on missing-evidence cases; Rotus identifies refusal collapse after agentic fine-tuning."
  - "Evaluating search agents only on final answer accuracy without checking whether the answer came from retrieval or a pre-search hunch."
tags: [agents, rag, retrieval, tool-use]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
status: "active"
enrichment_status: "draft"
---

## Overview

Search agents are assumed to retrieve unknown facts, but a paper posted on 2026-12-23 shows that they often bring a candidate answer to the query. "A Good Hunch" analyzes 1,499 recorded sessions across four models: first queries contain a gold-answer number in 34% to 61% of sessions, and search results return the candidate whether or not it is correct. Two other papers posted on 2026-12-23 and 2026-12-24 add complementary controls: budgeted reranking decides which evidence reaches the prompt, and calibrated refusal decides when the agent should abstain. This page turns those findings into an evidence-aggregation decision.

## The Decision

Do not accept the first matching result as proof. If the agent has a candidate before seeing results, treat that candidate as a hypothesis and score support across independent retrieved pages. If the evidence packet is too large for the context budget, rerank a bounded pool and pack only the best-supported evidence. If support is weak or the question is unanswerable, abstain with a reason instead of forcing an answer. First-hit acceptance remains acceptable only for low-stakes exploration where a human verifies the result.

## Decision Framework

The first question is whether the agent could have generated the candidate without search. A pre-search hunch turns search into a confirmation loop: Selvam reports that first queries contain the gold number in 34% to 61% of sessions versus 5% to 10% by chance, and that 92% of non-gold numbers in agents' queries still appear in first results. When that risk exists, require support from multiple independent results and evaluate the search process separately from the final answer. Next apply the delivery budget: if many pages are retrieved, rerank and pack evidence. Finally decide the abstain threshold: if support is weak or missing, calibrated refusal is safer than a best guess.

## Approach Deep-Dives

**First-hit acceptance.** The shortcut is fast and often right on easy questions, which is why it survives. The evidence problem is severe: in the reported sessions, of the agents' numbers that were in the gold answer, 99% appeared in the first results; of those not in the gold answer, 92% also appeared. Search results therefore do not distinguish right from wrong hunches. A first-hit policy is only defensible when the retrieved source is authoritative and the query did not encode the answer.

**Cross-result frequency.** Counting how many independent pages contain a candidate is a better signal. In the study, a number on more than half of the shown pages was in the gold answer 88% of the time, versus 51% when it appeared on a quarter or fewer. Two cautions apply: deduplicate mirrors and syndicated copies, and treat a single authoritative source as a valid exception rather than forcing a majority vote. Store the count and the source list so a reviewer can inspect the support.

**Reranked evidence under a token budget.** Koneru's study is about conversational memory, but the delivery problem is the same for search: candidates can be available without fit into the prompt. At a 512-token budget, cross-encoder reranking of a hybrid top-50 pool beat full hybrid ranking by 22.6 points on LongMemEval and 11.0 on LoCoMo, and zero-shot reranking matched fine-tuned reranking. For a search agent, build a bounded candidate set, rerank it, and log the exact evidence passages delivered to the model so a support count is not computed over pages the model never saw.

**Calibrated refusal.** Rotus addresses refusal collapse in multimodal tool-use agents: agentic fine-tuning can make models worse at recognizing unanswerable questions. Its post-training stage rewards valid refusals that name missing evidence and shortest-success tool use, evaluated on HARD-X, MoHoBench, VizWiz, POPE, and MM-SafetyBench in zero-shot settings. The abstract reports improved refusal reliability and accuracy but gives no numeric margins. Use calibrated refusal when abstention is a first-class outcome; do not rely on a single prompt instruction if the agent must frequently decline.

## Common Mistakes

- **Confusing echo with evidence.** A search result that repeats the number from the query is not independent confirmation; Selvam shows non-gold candidates appear in results most of the time.
- **Counting links instead of sources.** Mirrors, snippets, and syndicated copies inflate apparent frequency; deduplicate by source.
- **Measuring candidate recall only.** Evidence that is retrieved but never delivered cannot support the answer; measure what the model sees.
- **Refusing without calibration.** Rotus identifies refusal collapse after agentic fine-tuning; a generic instruction may not survive task tuning, and the refusal should name the missing evidence.
- **Ignoring unanswerable cases.** A frequency threshold alone can still produce confident guesses when the web contains a popular wrong number; pair frequency with an abstain path and evaluation on unanswerable questions.

## When This Guidance Might Be Outdated

This page is evolving because the key papers are new and narrow. The hunch findings come from 1,499 recorded sessions on everyday questions and four models, not every search workload. Rotus reports zero-shot gains without numeric scores, and the reranking numbers come from memory benchmarks rather than open-web search. New search agents that clean the query, use retrieval-only baselines, or train refusal behavior may shift the thresholds. Re-run the hunch and frequency analysis on your own query logs before fixing a policy.

## Related Decisions

- [Dense vs Sparse vs Hybrid Retrieval](./choose-retrieval-strategy.md) chooses the first-stage retriever.
- [Choosing a Reranking Strategy](./choose-reranking-strategy.md) decides whether to add a cross-encoder or LLM reranker.
- [Layering LLM Guardrails](../system-design/choose-guardrails-strategy.md) covers runtime checks; calibrated refusal is a model-behavior complement.
- [LLM-as-Judge vs Human Evaluation](../evaluation-strategy/llm-as-judge-vs-human-evaluation.md) matters when grading whether evidence supports an answer.

## Resources

- [A Good Hunch: Search Agents Write Part of the Answer Before They See a Result](https://arxiv.org/abs/2612.40000) — arXiv:2612.40000, posted 2026-12-23; pre-search hunches and cross-result frequency.
- [What Matters Under a Token Budget? An Empirical Study of Conversational Memory Retrieval](https://arxiv.org/abs/2612.40094) — arXiv:2612.40094, posted 2026-12-24; budgeted reranking and delivered evidence.
- [Calibrated Refusal Optimization for Multimodal Tool-Use Agents](https://arxiv.org/abs/2612.40753) — arXiv:2612.40753, posted 2026-12-24; refusal calibration.
- [Choosing a Reranking Strategy](./choose-reranking-strategy.md)

---
*Last reviewed: 2026-12-28 by repo-maintainer*
