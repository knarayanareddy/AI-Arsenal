---
id: operating-rag-in-production
title: "Operating RAG in Production: Eval Gates, Traces, and Cost Controls"
entry_type: guide
section: skills
description: "Run a retrieval-augmented generation service with a golden-set CI gate, canary checks, queryable invocation logs, feedback triage, and cost controls"
tags:
  - rag
  - evaluation
  - observability
  - efficiency
related_entries:
  - evals-in-production
  - building-rag-systems
  - llm-observability
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
status: active
enrichment_status: draft
enrichment_notes: "Draft 2026-12-28. Primary source: AWS Builder Center, Operating RAG in Production (published 2026-12-25, URL in Resources). Read the full article; no AWS account test. The article is a vendor walkthrough, so platform features and the 2-point threshold are reported as its example, not as independently verified limits."
---

## Overview

A RAG service is rarely wrong because the first answer failed. It is wrong when a prompt, chunking, reranker, or model change silently lowers answer quality. The AWS Builder Center walkthrough published on 2026-12-25 frames production RAG as three loops around the service: a change pipeline that evaluates the golden set before deployment, an observability loop over invocation logs, and a feedback loop that turns failures into new tests. The useful lesson is the operating model; Amazon Bedrock is the example implementation, not a requirement.

## Why It's in the Arsenal

[Building RAG Systems](./building-rag-systems.md) explains how to retrieve and generate with context. [Evals in Production](./evals-in-production.md) explains the general case for offline gates and online sampling. This guide connects those pieces to RAG-specific signals: separate retrieval quality from generation quality, inspect faithfulness on the golden set, and join production logs to the prompt and knowledge-base configuration that produced them.

## Key Features

- A golden set of 50–150 real questions with reference answers approved by domain experts, including common questions, hard cases such as exact codes or date-sensitive policies, and questions the system should refuse.
- Retrieval-only and retrieve-and-generate evaluation jobs. The article lists correctness, completeness, faithfulness, context relevance, coverage, and responsible-AI metrics such as harmfulness.
- A CI gate that compares the new report with a stored baseline and fails the stage when faithfulness or correctness drops by more than the configured tolerance; the walkthrough uses 2 points as its example.
- A canary release around 10% of traffic with latency, time-to-first-token, thumbs-down rate, guardrail intervention rate, refusal rate, and cost per answered question.
- Structured per-request logs with conversation ID, prompt version, knowledge-base config hash, top retrieval score, and latency.
- A weekly triage table that maps thumbs-down cases to a content gap, chunking or reranking problem, prompt or model problem, or missing refusal.

## Architecture / How It Works

The change loop runs on every pull request that changes a prompt, retrieval setting, or model: deploy the candidate configuration to a test knowledge base, run the evaluation job on the golden JSONL, compare the report with the stored baseline, and block the stage on a regression. The online loop uses a weighted alias or feature flag to send a slice of traffic to the candidate while the baseline serves the rest. Invocation logging writes to object storage; an Athena table makes token counts, model IDs, and per-day call volume queryable, and alarms watch invocation throttles, p95 latency, daily spend, and guardrail interventions. Joining structured request records to rating records makes it possible to move from a score drop to a specific configuration.

## Getting Started

Start with the article's JSONL shape and keep the first gate small:

```json
{"conversationTurns": [{"prompt": {"content": [{"text": "How long are nightly backups retained on Pro?"}]}, "referenceResponses": [{"content": [{"text": "35 days on the Pro plan."}]}]}]}
```

Then wire the flow in this order:

1. Approve 50–150 golden questions and store the file under version control or object storage.
2. Run the evaluation job manually on the current configuration and save that report as the first baseline.
3. Add the CI stage: deploy candidate config, run the job, compare scores, and fail on a regression beyond tolerance.
4. Enable invocation logging and enrich each request with conversation ID, prompt version, config hash, top score, and latency.
5. Add a weighted canary and review online signals before promotion.
6. Route thumbs-down and guardrail interventions into weekly triage, and add representative cases to the golden set.

## Use Cases

1. **Chunking or reranker change:** run the retrieval-only evaluation first so a recall problem is not misdiagnosed as a generation prompt problem.
2. **Prompt or model upgrade:** compare correctness and faithfulness against the stored baseline before moving a canary from 10% to full traffic.
3. **Growing golden set:** convert support escalations and guardrail refusals into dated regression cases so the test set reflects real failures.
4. **Cost review:** pair per-answer cost with faithfulness so a cheaper configuration is rejected when it saves tokens by dropping evidence.

## Strengths

The design separates retrieval and generation failures, which makes the fix target clear. Offline gates catch configuration regressions before users see them, while the canary and structured logs cover effects that the golden set misses. The feedback table gives a concrete destination for each failure type instead of a generic review meeting.

## Limitations / When NOT to Use

The walkthrough is tied to Amazon Bedrock, Athena, CloudWatch, and QuickSight, so the exact commands do not transfer to another stack without mapping each service. LLM-as-a-judge scores have variance and can favour the judge model; the 2-point threshold is an example, not a universal limit. A 50–150-question set cannot cover every domain edge case, and a short canary may miss rare failures. The article does not report measured savings from its cost list, so treat prompt caching and reranking reductions as hypotheses to measure on your own traffic.

## Integration Patterns

Use the golden set with the practices in [Evals in Production](./evals-in-production.md), and send online traces to a tracing backend described in [LLM Observability](./llm-observability.md). Retrieval decisions belong with [Choosing a Retrieval Strategy](../../architectures/data-strategy/choose-retrieval-strategy.md); stack-level tradeoffs are collected in the [Production RAG Stack](../../architectures/reference-stacks/production-rag.md). Keep prompt and knowledge-base versions in the same deployment manifest so logs, canaries, and baselines refer to identical configurations.

## Resources

- [Operating RAG in Production: Evaluation, Observability and Cost Optimisation on Amazon Bedrock](https://builder.aws.com/content/3Nx4wl4CtVHGE300kDBZlAh8EDU/operating-rag-in-production-evaluation-observability-and-cost-optimisation-on-amazon-bedrock) — published 2026-12-25.
- [Building RAG Systems](./building-rag-systems.md)
- [Evals in Production](./evals-in-production.md)
- [LLM Observability](./llm-observability.md)
- [Choosing a Retrieval Strategy](../../architectures/data-strategy/choose-retrieval-strategy.md)
- [Production RAG Stack](../../architectures/reference-stacks/production-rag.md)

## Buzz & Reception

The source is part five of an AWS Builder Center series on production RAG, published 2026-12-25. The page displayed 25 likes and 6 comments when fetched on 2026-12-28. No independent reproduction of the walkthrough or controlled cost study was identified.

---
*Last reviewed: 2026-12-28 by @repo-maintainer*
