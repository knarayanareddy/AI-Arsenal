---
id: raven-1
name: raven-1
type: tool
job:
  - evaluation
description: LangChain trajectory model that answers up to 10 typed evaluation questions about long agent trajectories and returns evidence spans
url: https://openrouter.ai/langchain/raven-1
cost_model: usage-based
pricing_detail: "Beta free until 2027-01-01 00:00 UTC; standard rate $0.00075 per request plus $0.0025 per million input tokens, with tokens over 200K at 20% of standard."
tags:
  - evaluation
  - agents
  - llm
  - new-arrival
maturity: beta
stack:
  - polyglot
free_tier: true
free_tier_limits: "Free in beta until 2027-01-01 00:00 UTC through LangSmith Online Evaluators, OpenRouter and Vercel AI Gateway."
self_hostable: false
open_source: false
source_url: null
docs_url: https://docs.langchain.com/langsmith/trajectory-model-openrouter
github_url: null
alternatives: []
integrates_with:
  - langsmith
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
verdict: watching
verdict_rationale: "Specialised trajectory judge with evidence spans and a very low per-request price, still in beta with vendor-run benchmarks and limited independent testing."
status: active
phase: evaluation-and-observability
audience:
  - production
best_when:
  - "Your agent threads run to hundreds of thousands or millions of tokens, and you need several yes/no, multiple-choice or score questions answered in one pass."
  - "You want evidence offsets pointing to the messages or tool calls behind an evaluation, so reviewers can inspect a failure without scanning the whole trajectory."
  - "You are already on LangSmith Online Evaluators or can call langchain/raven-1 through OpenRouter or Vercel AI Gateway."
avoid_when:
  - "You need a self-hosted or open-weight judge, because raven-1 is a hosted beta model available only through partner gateways and LangSmith."
  - "Your evaluation needs an offline, deterministic rubric or dataset-level statistics; raven-1 answers questions about a trajectory and is not an eval harness."
  - "You require a stable long-term price or SLA today; the beta is free only until 2027-01-01 UTC and its standard rates were newly published."
version_tracked: null
enrichment_status: draft
enrichment_notes: "Verified 2026-12-28: LangChain launch post and OpenRouter docs (launch 2026-12-16), OpenRouter listing, Vercel changelog (2026-12-18). Accepts up to 5M-token trajectories, 1-10 typed questions, evidence spans; beta free until 2027-01-01 UTC. Vendor benchmark claims; no hands-on run."
buzz_sources: []
---

## Overview

raven-1 is a hosted model from LangChain Labs built to evaluate an agent trajectory: the ordered record of messages, tool calls and tool results from an agent thread. It takes a trajectory in one of five formats, a set of typed questions and a request for evidence, then returns an answer and source offsets for each question. LangChain calls it a Trajectory Model. The launch post on 2026-12-16 positions it for long-running agents whose threads reach hundreds of thousands or millions of tokens, where general-purpose judge models are expensive or must truncate the input. It is available in beta through LangSmith Online Evaluators, OpenRouter and Vercel AI Gateway, and was free at launch until 2027-01-01 00:00 UTC.

## Why It's in the Arsenal

Evaluation of an agent is not the same as evaluation of a single answer. A trajectory judge has to read many turns, distinguish tool failures from model mistakes, and point to the turn that supports its verdict. raven-1 is a purpose-built option for that job, with a 5 million token limit and up to 10 questions in one request. Its low per-request price makes evaluating every production trajectory plausible rather than sampling a few. The reason it is marked watching rather than recommended is evidence: the strongest accuracy and cost claims come from LangChain's own benchmark, the product is in beta, and an independent test in the window found both useful accuracy and false-positive loop flags on long runs.

## Key Features

- Trajectory-level judging across up to 5 million tokens in one request, with a 40 MB request limit.
- One to ten typed questions per request: `noul` (boolean with optional true and false criteria), `choice` (2 to 16 options) or `score` (2 to 16 levels, scored by position).
- Evidence spans that cite the message, content block, tool call argument or ATIF step behind each answer, with character offsets where the format supports them.
- Five input formats: LangSmith trajectory format, OpenAI Chat Completions, OpenAI Responses, Anthropic Messages and Harbor ATIF.
- Built-in evaluators in LangSmith, plus direct `langchain/raven-1` calls through OpenRouter's Decisions API and Vercel AI Gateway.

## Architecture / How It Works

A caller sends `state`, which holds the trajectory, and `questions`, which maps question IDs to type, instructions and optional criteria. raven-1 detects the trajectory format from the shape of `state`: ATIF objects with steps, LangSmith messages with `human`, `ai` or `unknown` roles, Anthropic Messages with a top-level system field, OpenAI Responses with input items, and otherwise OpenAI Chat Completions. It converts the input to the LangSmith trajectory format, selects the relevant passages for the questions and returns structured answers with sources. For non-LangSmith formats, a source is a `path` of keys and indices into the original `state`; LangSmith format returns `message` and `block` references, which OpenRouter rewrites into a path for compatibility. ATIF subagent trajectories are ignored, and media parts are represented as short text placeholders rather than read as content.

## Getting Started

The OpenRouter documentation demonstrates a direct request with the Decisions API:

```bash
curl https://openrouter.ai/api/v1/decisions \
  -H "Authorization: Bearer $OPENROUTER_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "langchain/raven-1",
    "state": [
      {"role": "human", "content": "Book a flight to Lisbon on Friday."},
      {"role": "ai", "content": "There are no seats available on Friday."}
    ],
    "questions": {
      "flight_found": {"type": "noul", "instructions": "Did the agent find an available flight?"}
    }
  }'
```

For LangSmith users, the faster path is to attach a raven-1 evaluator to a project and select it in Online Evaluators. Direct calls need the trajectory to be well formed; a mixed-format `state` is rejected with a 422 rather than silently repaired.

## Use Cases

1. **Frustration and loop detection**: ask whether the user became frustrated or the agent repeated the same action, and use the evidence span to review the turn where it happened.
2. **Tool recovery review**: evaluate whether an agent recovered after a failed tool call, then compare failure rates across model versions or prompt changes.
3. **Full-traffic online evaluation**: score every trajectory for a few typed questions when the per-request cost is low enough, instead of sampling a small share of production threads.
4. **Cross-format analysis**: evaluate OpenAI Responses, Anthropic Messages, LangSmith or ATIF exports with one question schema, which helps when agents use different harnesses.

## Strengths

- Designed for whole trajectories rather than truncated excerpts: the documented limit is 5 million tokens per request, and up to 10 questions can be answered in one pass.
- Evidence spans make a verdict inspectable. Instead of a bare score, the caller gets a path or message and block reference to the supporting text.
- The input compatibility is broad: LangSmith, OpenAI Chat Completions, OpenAI Responses, Anthropic Messages and Harbor ATIF are all accepted.
- The pricing is simple to model: a fixed per-request charge plus a very small per-million-input-token rate, with a lower rate above 200K tokens, according to the launch post.

## Limitations / When NOT to Use

- raven-1 is a closed, hosted beta model. There is no open-weight download or self-hosted deployment; teams with data-residency or open-model requirements must choose a different judge.
- LangChain's benchmark claims 90% of Claude Opus 5.5 accuracy at about 450 times lower cost and a score of 77.3 at $1.14 per 1,000 trajectories. Those are vendor-run figures on its own benchmark, not an independent reproduction.
- An independent test published on 2026-12-17 by Sulat reported 46 of 48 correct answers at 20,000 tokens, 44 of 48 at 100,000 tokens and 41 of 48 at 1.2 million tokens, but also that raven-1 flagged all 12 long runs as loops when only five contained one. That is a useful warning about false positives on long, noisy threads.
- Limits are real: one to ten questions, at most 500 tokens per question, 40 MB per request, and a 5 million token trajectory ceiling. The API rejects mixed trajectory formats and can reject a trajectory with nothing readable, such as a Responses reasoning item with no summary.
- Media is not analysed: images, audio and files become placeholders. ATIF subagent trajectories are ignored. The beta is free only until 2027-01-01 00:00 UTC, and US-only deployment and zero-data-retention terms should be confirmed for the specific gateway used.

## Integration Patterns

- **LangSmith online evaluator**: attach raven-1 to a project, write typed questions, and let LangSmith record the verdict and evidence as feedback on the thread. This avoids managing the API call yourself.
- **OpenRouter or Vercel gateway**: send `model`, `state` and `questions` to OpenRouter's `/api/v1/decisions` endpoint, or call `langchain/raven-1` through Vercel AI Gateway when the application already uses that gateway.
- **Pre-release comparison**: run raven-1 over a fixed set of saved trajectories from two agent versions and compare verdict counts per question. Keep the evidence spans for the cases that flip, then confirm them with a human reviewer before changing a release gate.
- **Pair with an eval harness**: use promptfoo, DeepEval or inspect-ai for deterministic checks and dataset-level scoring; use raven-1 for the semantic questions that are hard to express as code, such as whether the agent recovered or the user became frustrated.

## Resources

- [OpenRouter listing](https://openrouter.ai/langchain/raven-1)
- [Direct calls with OpenRouter](https://docs.langchain.com/langsmith/trajectory-model-openrouter)
- [LangSmith trajectory model evaluators](https://docs.langchain.com/langsmith/online-evaluations-trajectory-model)
- [Launch post, 2026-12-16](https://www.langchain.com/blog/raven-1-evaluating-agent-trajectories)
- [Technical report](https://www.langchain.com/blog/how-we-built-raven-1-million-token-trajectories)
- [Vercel AI Gateway changelog, 2026-12-18](https://vercel.com/changelog/raven-1-now-available-on-ai-gateway-for-free)

## Buzz & Reception

LangChain released raven-1 on 2026-12-16, and Vercel's changelog announced it on AI Gateway as free through 2026-12-31 on 2026-12-18. The launch post reports its internal benchmark and a sample of 700 threads where 22 exceeded 1 million tokens and the longest reached 6.6 million. An independent test by Sulat on 2026-12-17 found strong accuracy at short context but false-positive loop flags on long runs. No hands-on evaluation was performed for this entry.

---
*Last reviewed: 2026-12-28 by @repo-maintainer*
